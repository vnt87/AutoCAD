package app.soma.mobile.auth

import app.soma.mobile.ai.LlmException
import app.soma.mobile.ai.UnreachableException
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import kotlinx.coroutines.supervisorScope
import kotlinx.coroutines.withContext
import okhttp3.FormBody
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONObject
import java.net.InetAddress
import java.net.ServerSocket
import java.net.SocketTimeoutException
import java.net.URI
import java.net.URLDecoder
import java.net.URLEncoder
import java.security.MessageDigest
import java.security.SecureRandom
import java.util.Base64
import java.util.concurrent.TimeUnit
import kotlin.coroutines.coroutineContext

/**
 * "Sign in with ChatGPT": OpenAI's OAuth flow for agents of other makers, a port of pi's `openai-chatgpt.js` (the flow SOMA's
 * desktop app uses). A public client without a secret: OAuth with PKCE, a registered-on-the-fly client id that comes back in
 * the callback, and a redirect to a loopback address on this very device. The access token then goes to the Responses API
 * of api.openai.com as an API key and uses the person's ChatGPT plan.
 *
 * Nothing here needs Android classes, so the whole flow is unit-tested on the JVM.
 */
object ChatGptOAuth {
    const val CLIENT_ID = "dynamic_agent_client"
    const val AUTHORIZE_URL = "https://auth.openai.com/api/accounts/authorize"
    const val TOKEN_URL = "https://auth.openai.com/api/accounts/oauth/token"
    const val RESOURCE = "https://api.openai.com/v1"
    const val CALLBACK_PORT = 1455
    const val CALLBACK_PATH = "/auth/callback"
    const val REDIRECT_URI = "http://127.0.0.1:$CALLBACK_PORT$CALLBACK_PATH"
    const val DIRECT_TOKEN_SCOPE = "chatgpt.tokens.use.direct"
    const val SCOPE = "openid profile email offline_access resource.invoke $DIRECT_TOKEN_SCOPE"
    const val AGENT_NAME = "LazyCAD"

    /** A token is refreshed this long before it really expires, so that no request starts with one about to run out. */
    const val EXPIRY_MARGIN_MS = 3 * 60 * 1000L

    private val random = SecureRandom()
    private val b64 = Base64.getUrlEncoder().withoutPadding()

    fun randomValue(): String = b64.encodeToString(ByteArray(32).also { random.nextBytes(it) })

    /** PKCE (RFC 7636): the challenge is the SHA-256 of the verifier. */
    fun challengeFor(verifier: String): String = b64.encodeToString(MessageDigest.getInstance("SHA-256").digest(verifier.toByteArray(Charsets.US_ASCII)))

    /** [hostId] names this installation: `urn:uuid:` and a UUID that stays the same for as long as the app is installed. */
    fun authorizeUrl(hostId: String, state: String, challenge: String, nonce: String): String {
        val query = linkedMapOf(
            "client_id" to CLIENT_ID, "agent_name_hint" to AGENT_NAME, "ext_agent_host_id" to hostId,
            "response_type" to "code", "redirect_uri" to REDIRECT_URI, "resource" to RESOURCE, "scope" to SCOPE,
            "state" to state, "code_challenge" to challenge, "code_challenge_method" to "S256", "nonce" to nonce,
        )
        return AUTHORIZE_URL + "?" + query.entries.joinToString("&") { (k, v) -> "$k=${URLEncoder.encode(v, "UTF-8")}" }
    }

    fun hostId(deviceId: String) = "urn:uuid:${deviceId.lowercase()}"

    class Callback(val code: String, val clientId: String)

    /** The address the browser was sent to, from the loopback listener or pasted by the person. Throws [LlmException] with a message to show. */
    fun parseCallback(url: String, expectedState: String): Callback {
        val uri = try { URI(url.trim()) } catch (_: Exception) { throw LlmException("Paste the full address from the browser (it starts with $REDIRECT_URI).") }
        val expected = URI(REDIRECT_URI)
        if (uri.scheme != expected.scheme || uri.host != expected.host || uri.port != expected.port || uri.path != expected.path) {
            throw LlmException("The address must start with $REDIRECT_URI.")
        }
        val params = (uri.rawQuery ?: "").split("&").filter { it.isNotEmpty() }.associate {
            val i = it.indexOf('=')
            URLDecoder.decode(if (i < 0) it else it.substring(0, i), "UTF-8") to URLDecoder.decode(if (i < 0) "" else it.substring(i + 1), "UTF-8")
        }
        params["error"]?.let { throw LlmException("ChatGPT was not connected: $it") }
        val code = params["code"].orEmpty().ifEmpty { throw LlmException("The address has no authorization code.") }
        if (params["state"].isNullOrEmpty()) throw LlmException("The address has no state.")
        if (params["state"] != expectedState) throw LlmException("This sign-in was started again in the meantime. Start it once more.")
        val clientId = params["client_id"]?.trim().orEmpty().ifEmpty { throw LlmException("OpenAI did not send the issued client id.") }
        return Callback(code, clientId)
    }

    /** Waits for the browser's redirect on the loopback address and answers it with a small page. Returns the parsed callback. */
    suspend fun awaitCallback(expectedState: String, port: Int = CALLBACK_PORT, onListening: suspend () -> Unit = {}): Callback = withContext(Dispatchers.IO) {
        val server = try {
            ServerSocket(port, 8, InetAddress.getByName("127.0.0.1"))
        } catch (e: java.net.BindException) {
            throw LlmException("Port $port is busy. Close the other app that is signing in to ChatGPT and try again.")
        }
        val handle = coroutineContext[Job]!!.invokeOnCompletion { server.close() } // closing unblocks accept()
        try {
            onListening()
            val result = CompletableDeferred<Callback>()
            supervisorScope {
                launch(Dispatchers.IO) {
                    while (!result.isCompleted) {
                        // A browser may open a spare connection that never sends a request: every socket gets its own coroutine
                        val socket = try { server.accept() } catch (_: java.io.IOException) { break }
                        launch(Dispatchers.IO) { socket.use { handle(it, expectedState, result) } }
                    }
                }
                val callback = result.await()
                server.close() // ends the blocked accept(), so that the scope can finish
                callback
            }
        } finally { handle.dispose(); server.close() }
    }

    private fun handle(socket: java.net.Socket, expectedState: String, result: CompletableDeferred<Callback>) {
        socket.soTimeout = 5000
        val requestLine = try { socket.getInputStream().bufferedReader().readLine().orEmpty() } catch (_: SocketTimeoutException) { return }
        val target = requestLine.split(" ").getOrNull(1).orEmpty()
        val (status, html) = if (!target.startsWith(CALLBACK_PATH)) {
            "404 Not Found" to page("Not found", "This address is only used to sign in to LazyCAD.")
        } else try {
            result.complete(parseCallback("http://127.0.0.1:$CALLBACK_PORT$target", expectedState))
            "200 OK" to page("ChatGPT is connected", "You can close this tab and return to LazyCAD.")
        } catch (e: LlmException) {
            // A wrong state may come from an old tab: keep waiting for the right callback and tell the browser
            if (target.contains("error=")) result.completeExceptionally(e)
            "400 Bad Request" to page("Sign-in did not complete", e.message.orEmpty())
        }
        val body = html.toByteArray()
        socket.getOutputStream().apply {
            write("HTTP/1.1 $status\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: ${body.size}\r\nConnection: close\r\n\r\n".toByteArray())
            write(body); flush()
        }
    }

    private fun page(title: String, text: String) =
        "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style='font-family:sans-serif;background:#16181c;color:#e6e8eb;padding:32px'>" +
            "<h2>$title</h2><p>${text.replace("<", "&lt;")}</p>"
}

/** What the sign-in gives us. [expiresAt] already includes the safety margin. */
data class ChatGptCredential(val access: String, val refresh: String, val expiresAt: Long, val clientId: String) {
    fun toJson(): String = JSONObject().put("access", access).put("refresh", refresh).put("expiresAt", expiresAt).put("clientId", clientId).toString()

    val expired get() = System.currentTimeMillis() >= expiresAt

    companion object {
        fun fromJson(json: String): ChatGptCredential? = try {
            JSONObject(json).let { ChatGptCredential(it.getString("access"), it.getString("refresh"), it.getLong("expiresAt"), it.getString("clientId")) }
        } catch (_: Exception) { null }
    }
}

class ChatGptAuth(private val http: OkHttpClient = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(30, TimeUnit.SECONDS).build()) {

    suspend fun exchange(code: String, verifier: String, clientId: String): ChatGptCredential {
        val token = tokenRequest(
            "grant_type" to "authorization_code", "client_id" to clientId, "code" to code,
            "code_verifier" to verifier, "redirect_uri" to ChatGptOAuth.REDIRECT_URI, "resource" to ChatGptOAuth.RESOURCE,
        )
        if (token.optString("id_token").isBlank()) throw LlmException("OpenAI did not send an ID token.")
        return credentialFromToken(token, clientId)
    }

    suspend fun refresh(c: ChatGptCredential): ChatGptCredential = credentialFromToken(
        tokenRequest("grant_type" to "refresh_token", "client_id" to c.clientId, "refresh_token" to c.refresh, "resource" to ChatGptOAuth.RESOURCE),
        c.clientId,
    )

    private suspend fun tokenRequest(vararg form: Pair<String, String>): JSONObject = withContext(Dispatchers.IO) {
        val body = FormBody.Builder().apply { form.forEach { (k, v) -> add(k, v) } }.build()
        val req = Request.Builder().url(ChatGptOAuth.TOKEN_URL).header("Accept", "application/json").post(body).build()
        try {
            http.newCall(req).execute().use { resp ->
                val text = resp.body?.string().orEmpty()
                if (!resp.isSuccessful) throw LlmException(
                    if (resp.code == 400 || resp.code == 401) "ChatGPT did not accept the sign-in (${resp.code}). Sign in again." else "ChatGPT sign-in failed (${resp.code}).",
                )
                JSONObject(text)
            }
        } catch (e: LlmException) { throw e } catch (e: Exception) { throw UnreachableException("Cannot reach ChatGPT: ${e.message}") }
    }

    companion object {
        fun credentialFromToken(t: JSONObject, clientId: String, now: Long = System.currentTimeMillis()): ChatGptCredential {
            fun text(field: String) = t.optString(field).takeIf { it.isNotBlank() } ?: throw LlmException("ChatGPT sent no $field.")
            val access = text("access_token")
            val refresh = text("refresh_token")
            val scopes = text("scope").trim().split(Regex("\\s+"))
            if (ChatGptOAuth.DIRECT_TOKEN_SCOPE !in scopes) throw LlmException("This ChatGPT account did not allow other apps to use it (missing ${ChatGptOAuth.DIRECT_TOKEN_SCOPE}).")
            val expiresIn = t.optLong("expires_in", 0)
            if (expiresIn <= 0) throw LlmException("ChatGPT sent no valid expiry.")
            return ChatGptCredential(access, refresh, now + expiresIn * 1000 - ChatGptOAuth.EXPIRY_MARGIN_MS, clientId)
        }
    }
}
