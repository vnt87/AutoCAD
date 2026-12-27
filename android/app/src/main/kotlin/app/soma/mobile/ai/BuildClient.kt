package app.soma.mobile.ai

import android.util.Log
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.util.concurrent.TimeUnit
import kotlin.coroutines.coroutineContext

sealed interface BuildResult {
    /** [id] names the result on the server, [parts] the registered part names, [params] the values the model exposed with `param()`. */
    data class Ok(val id: String, val parts: List<String>, val warnings: List<String>, val params: List<ParamSpec> = emptyList(), val checks: List<ModelCheck> = emptyList()) : BuildResult
    /** [message] is written for the language model: kind, file and line, the end of the traceback. */
    data class Failed(val message: String) : BuildResult
}

/** Turns CadQuery code into a model. The agent only knows this, so a test can use a fake. */
interface Builder {
    /** [parameters] are values for the model's `param()` constants (the sliders), sent as `parameters.json`. */
    suspend fun build(modelPy: String, parameters: Map<String, Any> = emptyMap()): BuildResult
    /** Saves the GLB of a finished build to [dest]. */
    suspend fun download(result: BuildResult.Ok, dest: File)
}

class BuildException(message: String) : Exception(message)

/** The build server (`soma serve-http`, python/soma/server.py). */
class BuildClient(baseUrl: String, private val token: String, private val http: OkHttpClient = defaultClient()) : Builder {
    private val base = baseUrl.trimEnd('/')

    override suspend fun build(modelPy: String, parameters: Map<String, Any>): BuildResult = withContext(Dispatchers.IO) {
        val files = JSONObject().put("model.py", modelPy)
        if (parameters.isNotEmpty()) files.put("parameters.json", Params.valuesFile(parameters))
        val body = JSONObject().put("files", files).toString()
        val req = Request.Builder().url("$base/v1/build").header("Authorization", "Bearer $token").header("Connection", "close")
            .post(body.toRequestBody("application/json".toMediaType())).build()
        // A response that is lost on the way (a tunnel or NAT that drops a connection the server has already answered on)
        // is worth another try: building the same code twice does no harm, the server keeps one build at a time.
        var last: Exception? = null
        repeat(3) { attempt ->
            val call = http.newCall(req)
            val handle = coroutineContext[Job]!!.invokeOnCompletion { if (it != null) call.cancel() }
            try {
                return@withContext call.execute().use { resp ->
                    val text = resp.body?.string().orEmpty()
                    if (resp.code == 401) throw BuildException("The build server refused the access token.")
                    if (!resp.isSuccessful) throw BuildException("The build server answered ${resp.code}.")
                    parse(text)
                }
            } catch (e: BuildException) { throw e } catch (e: Exception) {
                if (!coroutineContext[Job]!!.isActive) throw e
                last = e
                Log.w("LazyCad", "build request attempt ${attempt + 1} failed (${e.javaClass.simpleName})", e)
            } finally { handle.dispose() }
        }
        throw BuildException("Cannot reach the build server: ${last?.message}")
    }

    override suspend fun download(result: BuildResult.Ok, dest: File) = withContext(Dispatchers.IO) {
        val req = Request.Builder().url("$base/v1/build/${result.id}/model.glb").header("Authorization", "Bearer $token").build()
        // A body that ends early (a flaky Wi-Fi or tunnel) is worth another try: the build itself already succeeded
        var last: IOException? = null
        repeat(3) { attempt ->
            try {
                http.newCall(req).execute().use { resp ->
                    if (!resp.isSuccessful) throw BuildException("Could not download the model (${resp.code}).")
                    dest.parentFile?.mkdirs()
                    val tmp = File(dest.path + ".part")
                    try {
                        resp.body!!.byteStream().use { input -> tmp.outputStream().use { input.copyTo(it) } }
                    } catch (e: IOException) {
                        Log.w("LazyCad", "model body cut after ${tmp.length()} of ${resp.header("Content-Length")} bytes")
                        throw e
                    }
                    if (!tmp.renameTo(dest)) { tmp.copyTo(dest, overwrite = true); tmp.delete() }
                }
                return@withContext
            } catch (e: IOException) {
                last = e
                Log.w("LazyCad", "download attempt ${attempt + 1} failed", e)
            }
        }
        throw BuildException("Could not download the model: ${last?.message}")
    }

    /** Checks the address and the token without building: health first, then a lookup that needs the token. */
    suspend fun check(): String = withContext(Dispatchers.IO) {
        try {
            http.newCall(Request.Builder().url("$base/v1/health").build()).execute().use { if (!it.isSuccessful) throw BuildException("The server answered ${it.code}.") }
            http.newCall(Request.Builder().url("$base/v1/build/${"0".repeat(32)}/model.glb").header("Authorization", "Bearer $token").build()).execute().use {
                if (it.code == 401) throw BuildException("The server does not accept this access token.")
            }
            "Connected"
        } catch (e: BuildException) { throw e } catch (e: Exception) { throw BuildException("Cannot reach the server: ${e.message}") }
    }

    companion object {
        fun defaultClient(): OkHttpClient = OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(240, TimeUnit.SECONDS) // the server stops a build after 180 s
            .build()

        internal fun parse(json: String): BuildResult {
            val o = try { JSONObject(json) } catch (_: Exception) { throw BuildException("The build server sent something unexpected.") }
            if (o.optBoolean("ok")) {
                val parts = o.optJSONArray("parts")
                val warnings = o.optJSONArray("warnings")
                return BuildResult.Ok(
                    o.getString("id"),
                    (0 until (parts?.length() ?: 0)).map { parts!!.getJSONObject(it).optString("name") },
                    (0 until (warnings?.length() ?: 0)).map { warnings!!.optString(it) },
                    Params.parse(o.optJSONArray("params")),
                    ModelCheck.parse(o.optJSONObject("checks")?.optJSONArray("checks")),
                )
            }
            val e = o.optJSONObject("error")
            val where = listOfNotNull(e?.optString("file")?.takeIf { it.isNotEmpty() && it != "null" }, e?.optInt("line", 0)?.takeIf { it > 0 }?.toString()).joinToString(":")
            val tb = e?.optString("traceback").orEmpty().trim().takeLast(2500)
            return BuildResult.Failed(buildString {
                append(e?.optString("kind").orEmpty().ifEmpty { "Error" }).append(": ").append(e?.optString("message").orEmpty())
                if (where.isNotEmpty()) append(" (").append(where).append(")")
                if (tb.isNotEmpty()) append("\n").append(tb)
            })
        }
    }
}
