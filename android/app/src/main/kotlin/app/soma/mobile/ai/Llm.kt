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
import java.io.IOException
import java.util.concurrent.TimeUnit
import kotlin.coroutines.coroutineContext

/** One message of a conversation. [images] are JPEG files as base64, sent with the message (photo references). */
data class ChatMessage(val role: String, val text: String, val images: List<String> = emptyList())

open class LlmException(message: String) : IOException(message)

/** The service could not be reached at all (no DNS, no route): worth trying again, unlike a refusal. */
class UnreachableException(message: String) : LlmException(message)

/** A language model that answers a conversation. The agent only knows this, so a test can use a fake. */
interface Llm {
    /**
     * Streams the answer. [onProgress] gets the answer text so far (reasoning is not part of it) and the number of
     * characters the model has thought so far, for a progress display. Returns the full answer.
     */
    suspend fun complete(messages: List<ChatMessage>, onProgress: (answer: String, thoughtChars: Int) -> Unit = { _, _ -> }): String
}

data class LlmConfig(val baseUrl: String, val apiKey: String, val model: String, val effort: String = "")

/** An OpenAI-compatible endpoint (`/chat/completions`, server-sent events), also Ollama, llama.cpp, vLLM, OpenRouter. */
class OpenAiCompatLlm(private val config: LlmConfig, private val http: OkHttpClient = defaultClient()) : Llm {

    override suspend fun complete(messages: List<ChatMessage>, onProgress: (String, Int) -> Unit): String = withContext(Dispatchers.IO) {
        val call = http.newCall(request(messages))
        // Cancelling the coroutine (the Stop button) closes the connection, which ends the blocking read below
        val handle = coroutineContext[Job]!!.invokeOnCompletion { if (it != null) call.cancel() }
        try {
            call.execute().use { resp ->
                if (!resp.isSuccessful) throw LlmException(errorText(resp.code, resp.body?.string().orEmpty()))
                val source = resp.body!!.source()
                val answer = StringBuilder()
                var thought = 0
                while (true) {
                    coroutineContext.ensureActive()
                    val line = source.readUtf8Line() ?: break
                    // ": keep-alive" comments and blank lines separate events: nothing to read in them
                    if (!line.startsWith("data:")) continue
                    val data = line.removePrefix("data:").trim()
                    if (data == "[DONE]") break
                    val delta = parseDelta(data) ?: continue
                    if (delta.reasoning.isNotEmpty()) thought += delta.reasoning.length
                    if (delta.content.isNotEmpty()) answer.append(delta.content)
                    if (delta.reasoning.isNotEmpty() || delta.content.isNotEmpty()) onProgress(answer.toString(), thought)
                }
                if (answer.isBlank()) throw LlmException("The model sent no answer (it may have run out of tokens while thinking). Try a lower reasoning effort.")
                answer.toString()
            }
        } finally {
            handle.dispose()
        }
    }

    internal fun request(messages: List<ChatMessage>): Request {
        val body = JSONObject().put("model", config.model).put("stream", true).put("messages", JSONArray(messages.map(::message)))
        if (config.effort.isNotBlank()) body.put("reasoning_effort", config.effort)
        return Request.Builder()
            .url(config.baseUrl.trimEnd('/') + "/chat/completions")
            .header("Authorization", "Bearer ${config.apiKey}")
            .post(body.toString().toRequestBody("application/json".toMediaType()))
            .build()
    }

    private fun message(m: ChatMessage): JSONObject {
        if (m.images.isEmpty()) return JSONObject().put("role", m.role).put("content", m.text)
        val parts = JSONArray().put(JSONObject().put("type", "text").put("text", m.text))
        for (img in m.images) {
            parts.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$img")))
        }
        return JSONObject().put("role", m.role).put("content", parts)
    }

    internal data class Delta(val content: String, val reasoning: String)

    internal fun parseDelta(data: String): Delta? = try {
        val d = JSONObject(data).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("delta")
        // Reasoning models send their thinking as `reasoning_content` (llama.cpp, vLLM, DeepSeek) or `reasoning` (OpenRouter)
        d?.let { Delta(it.optString("content", ""), it.optString("reasoning_content", it.optString("reasoning", ""))) }
    } catch (_: Exception) { null }

    private fun errorText(code: Int, body: String): String {
        val msg = try { JSONObject(body).optJSONObject("error")?.optString("message") } catch (_: Exception) { null }
        val hint = when (code) { 401, 403 -> " Check the API key." ; 404 -> " Check the base URL and the model name." ; else -> "" }
        return "The model server answered $code${if (!msg.isNullOrBlank()) ": $msg" else ""}.$hint"
    }

    companion object {
        fun defaultClient(): OkHttpClient = OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(300, TimeUnit.SECONDS) // reasoning models stay quiet for a long time; keep-alive lines also count
            .build()

        /** Lists the model ids of the endpoint: the "Test connection" button of the settings. Throws [LlmException] on failure. */
        suspend fun listModels(baseUrl: String, apiKey: String, http: OkHttpClient = defaultClient()): List<String> = withContext(Dispatchers.IO) {
            val req = Request.Builder().url(baseUrl.trimEnd('/') + "/models").header("Authorization", "Bearer $apiKey").build()
            try {
                http.newCall(req).execute().use { resp ->
                    val text = resp.body?.string().orEmpty()
                    if (!resp.isSuccessful) throw LlmException("The model server answered ${resp.code}." + if (resp.code == 401 || resp.code == 403) " Check the API key." else "")
                    val data = JSONObject(text).optJSONArray("data") ?: JSONArray()
                    (0 until data.length()).mapNotNull { data.optJSONObject(it)?.optString("id") }
                }
            } catch (e: LlmException) { throw e } catch (e: Exception) { throw LlmException("Cannot reach the model server: ${e.message}") }
        }
    }
}
