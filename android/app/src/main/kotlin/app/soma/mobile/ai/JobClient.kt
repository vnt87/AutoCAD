package app.soma.mobile.ai

import android.util.Log
import app.soma.mobile.auth.ChatGptCredential
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException

/** The server refused a job request, or lost the job (not the network): the message is meant for the person. */
class JobException(message: String, val code: Int = 0) : Exception(message) {
    /** The server does not know this job (it restarted without storage, or the job was removed). */
    val gone get() = code == 404
}

sealed interface JobOutcome {
    data class Built(
        val summary: String, val code: String, val buildId: String, val parts: List<String>, val warnings: List<String>,
        val params: List<ParamSpec> = emptyList(), val checks: List<ModelCheck> = emptyList(),
    ) : JobOutcome
    data class Asked(val intro: String, val questions: List<Question>) : JobOutcome
}

/** One look at a job on the server. [state] is `queued`, `running`, `done`, `failed` or `cancelled`. */
data class JobStatus(
    val id: String,
    val state: String,
    val phase: String,
    val attempt: Int,
    val thoughtChars: Int,
    val answerChars: Int,
    val lastError: String?,
    val outcome: JobOutcome?,
    val error: String?,
    /** A ChatGPT sign-in the server had to refresh while it worked: the phone must keep this one. */
    val credential: ChatGptCredential?,
) {
    val finished get() = state != "queued" && state != "running"
}

/** What a job needs from the phone. [llm] says which model to use and carries its credentials (see [llmJson]). */
data class JobRequest(
    val designId: String,
    val request: String,
    val history: List<Pair<String, String>>,
    val code: String?,
    /** JPEG photos as base64. */
    val images: List<String>,
    val systemPrompt: String,
    val llm: JSONObject,
)

/** The job part of the build server (`/v1/jobs`, python/soma/jobs.py). The app only knows this, so a test can use a fake. */
interface Jobs {
    suspend fun submit(r: JobRequest): String
    suspend fun status(id: String): JobStatus
    suspend fun cancel(id: String)
    suspend fun ack(id: String)
}

class JobClient(baseUrl: String, private val token: String, private val http: OkHttpClient = BuildClient.defaultClient()) : Jobs {
    private val base = baseUrl.trimEnd('/')
    private val json = "application/json".toMediaType()

    private suspend fun <T> call(method: String, path: String, body: String? = null, attempts: Int = 3, read: (JSONObject) -> T): T = withContext(Dispatchers.IO) {
        val req = Request.Builder().url(base + path).header("Authorization", "Bearer $token").header("Connection", "close")
            .method(method, body?.toRequestBody(json) ?: if (method == "GET") null else ByteArray(0).toRequestBody(null)).build()
        var last: IOException? = null
        repeat(attempts) { attempt ->
            try {
                return@withContext http.newCall(req).execute().use { resp ->
                    val text = resp.body?.string().orEmpty()
                    val o = try { JSONObject(text) } catch (_: Exception) { JSONObject() }
                    if (resp.code == 401) throw JobException("The server does not accept this access token.", 401)
                    if (!resp.isSuccessful) throw JobException(o.optString("error").ifEmpty { "The server answered ${resp.code}." }, resp.code)
                    read(o)
                }
            } catch (e: IOException) {
                last = e
                Log.w("LazyCad", "job $method $path attempt ${attempt + 1} failed (${e.javaClass.simpleName})", e)
            }
        }
        throw last!!
    }

    override suspend fun submit(r: JobRequest): String {
        val body = JSONObject().put("designId", r.designId).put("request", r.request)
            .put("history", JSONArray(r.history.map { JSONArray().put(it.first).put(it.second) }))
            .put("code", r.code ?: JSONObject.NULL).put("images", JSONArray(r.images)).put("systemPrompt", r.systemPrompt).put("llm", r.llm)
        return call("POST", "/v1/jobs", body.toString()) { it.getString("jobId") }
    }

    override suspend fun status(id: String): JobStatus = call("GET", "/v1/jobs/$id") { parseStatus(it) }
    override suspend fun cancel(id: String) = call("DELETE", "/v1/jobs/$id") { }
    override suspend fun ack(id: String) = call("POST", "/v1/jobs/$id/ack") { }

    companion object {
        /** `llm` of a job: a ChatGPT sign-in, or an OpenAI-compatible endpoint. */
        fun llmJson(chatgpt: ChatGptCredential?, model: String, effort: String, baseUrl: String = "", apiKey: String = ""): JSONObject =
            if (chatgpt != null) JSONObject().put("kind", "chatgpt").put("model", model).put("effort", effort)
                .put("credential", JSONObject(chatgpt.toJson()))
            else JSONObject().put("kind", "compat").put("model", model).put("effort", effort).put("baseUrl", baseUrl).put("apiKey", apiKey)

        internal fun parseStatus(o: JSONObject): JobStatus {
            val out = o.optJSONObject("outcome")
            val outcome = when (out?.optString("kind")) {
                "built" -> JobOutcome.Built(
                    out.optString("summary"), out.optString("code"), out.getString("buildId"),
                    strings(out.optJSONArray("parts")), strings(out.optJSONArray("warnings")), Params.parse(out.optJSONArray("params")),
                    ModelCheck.parse(out.optJSONObject("checks")?.optJSONArray("checks")),
                )
                "asked" -> JobOutcome.Asked(out.optString("intro"), questions(out.optJSONArray("questions")))
                else -> null
            }
            return JobStatus(
                id = o.optString("id"), state = o.optString("state"), phase = o.optString("phase"), attempt = o.optInt("attempt", 1),
                thoughtChars = o.optInt("thoughtChars"), answerChars = o.optInt("answerChars"),
                lastError = o.optString("lastError").takeIf { it.isNotBlank() && it != "null" },
                outcome = outcome, error = o.optString("error").takeIf { it.isNotBlank() && it != "null" },
                credential = o.optJSONObject("credential")?.let { ChatGptCredential.fromJson(it.toString()) },
            )
        }

        private fun strings(a: JSONArray?) = (0 until (a?.length() ?: 0)).map { a!!.optString(it) }

        private fun questions(a: JSONArray?): List<Question> = (0 until (a?.length() ?: 0)).mapNotNull { i ->
            val q = a!!.optJSONObject(i) ?: return@mapNotNull null
            val os = q.optJSONArray("options") ?: JSONArray()
            Question(
                q.optString("question"), q.optString("header"),
                (0 until os.length()).mapNotNull { j -> os.optJSONObject(j)?.let { QuestionOption(it.optString("label"), it.optString("description")) } },
                q.optBoolean("multi"),
            )
        }
    }
}
