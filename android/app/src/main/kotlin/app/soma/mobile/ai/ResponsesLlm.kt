package app.soma.mobile.ai

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import kotlin.coroutines.coroutineContext

private class Unauthorized : Exception()

/**
 * The OpenAI Responses API (`POST /v1/responses`, server-sent events), the only API that "Sign in with ChatGPT" tokens reach.
 * [token] returns the access token, a fresh one when `force` is set (after the server refused the old one).
 */
class ResponsesLlm(
    private val token: suspend (force: Boolean) -> String,
    private val model: String,
    private val effort: String = "",
    private val http: OkHttpClient = OpenAiCompatLlm.defaultClient(),
    private val baseUrl: String = "https://api.openai.com/v1",
) : Llm {

    override suspend fun complete(messages: List<ChatMessage>, onProgress: (String, Int) -> Unit): String {
        try {
            return stream(token(false), messages, onProgress)
        } catch (_: Unauthorized) {
            // The token was revoked or expired early: one more try with a refreshed one
        }
        try {
            return stream(token(true), messages, onProgress)
        } catch (_: Unauthorized) {
            throw LlmException("ChatGPT did not accept the sign-in. Sign in again in Settings.")
        }
    }

    /**
     * One attempt, repeated when the connection dies before any text arrived ("Software caused connection abort", a reset):
     * Android drops sockets when the app is in the background or the network changes (Wi-Fi, VPN). Asking twice does no harm.
     */
    private suspend fun stream(accessToken: String, messages: List<ChatMessage>, onProgress: (String, Int) -> Unit): String {
        var last: java.io.IOException? = null
        repeat(3) { attempt ->
            var started = false
            try {
                return streamOnce(accessToken, messages) { a, t -> started = true; onProgress(a, t) }
            } catch (e: LlmException) { throw e } catch (e: java.io.IOException) {
                android.util.Log.w("LazyCad", "model request attempt ${attempt + 1} failed (${e.javaClass.simpleName}: ${e.message})", e)
                if (started) throw LlmException("The connection to ChatGPT dropped while it was answering (${e.message}). Try again.")
                last = e
                kotlinx.coroutines.delay(1000L * (attempt + 1))
            }
        }
        throw LlmException("Cannot reach ChatGPT: ${last?.message}. Check the connection (Wi-Fi, VPN) and keep the app open while it works.")
    }

    private suspend fun streamOnce(accessToken: String, messages: List<ChatMessage>, onProgress: (String, Int) -> Unit): String = withContext(Dispatchers.IO) {
        val req = Request.Builder().url("${baseUrl.trimEnd('/')}/responses")
            .header("Authorization", "Bearer $accessToken").header("User-Agent", "LazyCAD-Mobile")
            .post(body(messages).toString().toRequestBody("application/json".toMediaType())).build()
        val call = http.newCall(req)
        val handle = coroutineContext[Job]!!.invokeOnCompletion { if (it != null) call.cancel() }
        try {
            call.execute().use { resp ->
                if (resp.code == 401) throw Unauthorized()
                if (!resp.isSuccessful) throw LlmException(errorText(resp.code, resp.body?.string().orEmpty()))
                val source = resp.body!!.source()
                val answer = StringBuilder()
                var thought = 0
                while (true) {
                    coroutineContext.ensureActive()
                    val line = source.readUtf8Line() ?: break
                    if (!line.startsWith("data:")) continue // the `event:` lines repeat the type that the data has too
                    val event = parseEvent(line.removePrefix("data:").trim()) ?: continue
                    when (event) {
                        is Event.Text -> answer.append(event.delta)
                        is Event.Thought -> thought += event.delta.length
                        is Event.Failed -> throw LlmException(event.message)
                        Event.Done -> break
                    }
                    if (event is Event.Text || event is Event.Thought) onProgress(answer.toString(), thought)
                }
                if (answer.isBlank()) throw LlmException("The model sent no answer (it may have run out of tokens while thinking). Try a lower reasoning effort.")
                answer.toString()
            }
        } finally { handle.dispose() }
    }

    internal fun body(messages: List<ChatMessage>): JSONObject {
        val instructions = messages.filter { it.role == "system" }.joinToString("\n\n") { it.text }
        val input = JSONArray()
        for (m in messages.filter { it.role != "system" }) {
            val content = JSONArray()
            if (m.role == "assistant") content.put(JSONObject().put("type", "output_text").put("text", m.text))
            else {
                content.put(JSONObject().put("type", "input_text").put("text", m.text))
                for (img in m.images) content.put(JSONObject().put("type", "input_image").put("image_url", "data:image/jpeg;base64,$img"))
            }
            input.put(JSONObject().put("role", m.role).put("content", content))
        }
        val body = JSONObject().put("model", model).put("stream", true).put("store", false).put("input", input)
        if (instructions.isNotEmpty()) body.put("instructions", instructions)
        if (effort.isNotBlank()) body.put("reasoning", JSONObject().put("effort", effort).put("summary", "auto"))
        return body
    }

    internal sealed interface Event {
        data class Text(val delta: String) : Event
        data class Thought(val delta: String) : Event
        data class Failed(val message: String) : Event
        data object Done : Event
    }

    internal fun parseEvent(data: String): Event? = try {
        val o = JSONObject(data)
        when (o.optString("type")) {
            "response.output_text.delta" -> Event.Text(o.optString("delta"))
            "response.reasoning_summary_text.delta", "response.reasoning_text.delta" -> Event.Thought(o.optString("delta"))
            "response.completed" -> Event.Done
            "response.failed" -> Event.Failed(o.optJSONObject("response")?.optJSONObject("error")?.optString("message").orEmpty().ifEmpty { "The model could not answer." })
            "response.incomplete" -> Event.Done // cut off at the token limit: the text so far is still returned
            "error" -> Event.Failed(o.optString("message").ifEmpty { o.optJSONObject("error")?.optString("message").orEmpty() }.ifEmpty { "The model server reported an error." })
            else -> null
        }
    } catch (_: Exception) { null }

    private fun errorText(code: Int, body: String): String {
        val msg = try { JSONObject(body).optJSONObject("error")?.optString("message") } catch (_: Exception) { null }
        val hint = when (code) { 403 -> " Your ChatGPT plan may not include this model." ; 404 -> " Check the model name." ; 429 -> " You hit a usage limit. Try again later." ; else -> "" }
        return "ChatGPT answered $code${if (!msg.isNullOrBlank()) ": $msg" else ""}.$hint"
    }
}
