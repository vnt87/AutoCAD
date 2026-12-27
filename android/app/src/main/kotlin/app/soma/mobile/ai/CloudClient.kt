package app.soma.mobile.ai

import android.util.Log
import app.soma.mobile.data.CloudDesign
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.IOException

/** The server refused or failed a request (not the network): its message is meant for the person. */
class CloudException(message: String, val code: Int = 0) : Exception(message)

sealed interface PutResult {
    /** Saved as revision [rev]; [photos] are the photo files the server already has. */
    data class Ok(val rev: Int, val photos: Set<String>) : PutResult
    /** Someone else saved a newer revision: [design] is the server's copy. */
    data class Conflict(val rev: Int, val design: JSONObject) : PutResult
}

data class VersionInfo(val n: Int, val label: String, val time: Long)

/** The server as the app's cloud (`/v1/designs`, python/soma/store.py). The sync code only knows this, so a test can use a fake. */
interface Cloud {
    suspend fun list(): List<CloudDesign>
    suspend fun get(id: String): JSONObject
    suspend fun put(id: String, baseRev: Int, design: JSONObject): PutResult
    suspend fun putPhoto(id: String, name: String, bytes: ByteArray)
    /** Saves a stored file to [dest]. False when the server has none. */
    suspend fun download(id: String, name: String, dest: File): Boolean
    /** Keeps the model files of a finished build with the design. False when the server no longer has that build. */
    suspend fun commit(id: String, buildId: String): Boolean
    suspend fun delete(id: String)
    suspend fun snapshot(id: String, label: String): VersionInfo
    suspend fun versions(id: String): List<VersionInfo>
    suspend fun version(id: String, n: Int): JSONObject
    /** The file name and bytes of [model.py] exported as [format] (`step`, `stl`, `3mf`, `obj`, `glb`). */
    suspend fun export(modelPy: String, format: String, parameters: Map<String, Any> = emptyMap()): Pair<String, ByteArray>
}

class CloudClient(baseUrl: String, private val token: String, private val http: OkHttpClient = BuildClient.defaultClient()) : Cloud {
    private val base = baseUrl.trimEnd('/')
    private val json = "application/json".toMediaType()

    /** One request, tried up to 3 times when the connection breaks (a flaky tunnel); the server's answers are never retried. */
    private suspend fun <T> call(method: String, path: String, body: ByteArray? = null, contentType: String = "application/json", attempts: Int = 3, read: (okhttp3.Response) -> T): T = withContext(Dispatchers.IO) {
        val req = Request.Builder().url(base + path).header("Authorization", "Bearer $token").header("Connection", "close")
            .method(method, body?.toRequestBody(contentType.toMediaType()) ?: if (method == "GET" || method == "DELETE") null else ByteArray(0).toRequestBody(null)).build()
        var last: IOException? = null
        repeat(attempts) { attempt ->
            try {
                return@withContext http.newCall(req).execute().use(read)
            } catch (e: IOException) {
                last = e
                Log.w("LazyCad", "cloud $method $path attempt ${attempt + 1} failed (${e.javaClass.simpleName})", e)
            }
        }
        throw IOException("Cannot reach the server: ${last?.message}")
    }

    private fun check(resp: okhttp3.Response): String {
        val text = resp.body?.string().orEmpty()
        if (resp.code == 401) throw CloudException("The server refused the access token.", 401)
        if (!resp.isSuccessful) {
            val msg = try { JSONObject(text).optString("error") } catch (_: Exception) { "" }
            throw CloudException(msg.ifEmpty { "The server answered ${resp.code}." }, resp.code)
        }
        return text
    }

    override suspend fun list(): List<CloudDesign> = call("GET", "/v1/designs") { r ->
        val a = JSONArray(check(r))
        (0 until a.length()).map { i ->
            val o = a.getJSONObject(i)
            val ps = o.optJSONArray("parts") ?: JSONArray()
            CloudDesign(o.getString("id"), o.optString("title"), o.optLong("updated"), o.optInt("rev"), (0 until ps.length()).map { ps.optString(it) }, o.optBoolean("hasModel"))
        }
    }

    override suspend fun get(id: String): JSONObject = call("GET", "/v1/designs/$id") { JSONObject(check(it)) }

    override suspend fun put(id: String, baseRev: Int, design: JSONObject): PutResult =
        call("PUT", "/v1/designs/$id", JSONObject().put("baseRev", baseRev).put("design", design).toString().toByteArray()) { r ->
            val text = r.body?.string().orEmpty()
            if (r.code == 409) {
                val o = JSONObject(text)
                return@call PutResult.Conflict(o.optInt("rev"), o.getJSONObject("design"))
            }
            if (r.code == 401) throw CloudException("The server refused the access token.", 401)
            if (!r.isSuccessful) throw CloudException(try { JSONObject(text).optString("error") } catch (_: Exception) { "" }.ifEmpty { "The server answered ${r.code}." }, r.code)
            val o = JSONObject(text)
            val ps = o.optJSONArray("photos") ?: JSONArray()
            PutResult.Ok(o.getInt("rev"), (0 until ps.length()).map { ps.optString(it) }.toSet())
        }

    override suspend fun putPhoto(id: String, name: String, bytes: ByteArray) {
        call("PUT", "/v1/designs/$id/files/$name", bytes, "image/jpeg") { check(it) }
    }

    override suspend fun download(id: String, name: String, dest: File): Boolean = call("GET", "/v1/designs/$id/files/$name") { r ->
        if (r.code == 404) return@call false
        if (!r.isSuccessful) { check(r); return@call false }
        dest.parentFile?.mkdirs()
        val tmp = File(dest.path + ".part")
        r.body!!.byteStream().use { input -> tmp.outputStream().use { input.copyTo(it) } }
        if (!tmp.renameTo(dest)) { tmp.copyTo(dest, overwrite = true); tmp.delete() }
        true
    }

    override suspend fun commit(id: String, buildId: String): Boolean = call("POST", "/v1/designs/$id/commit", JSONObject().put("buildId", buildId).toString().toByteArray()) { r ->
        if (r.code == 404) { r.body?.close(); return@call false }
        check(r)
        true
    }

    override suspend fun delete(id: String) {
        call("DELETE", "/v1/designs/$id") { r -> if (r.code != 404) check(r) else r.body?.close() }
    }

    override suspend fun snapshot(id: String, label: String): VersionInfo =
        // once: when the answer is lost the version exists, and asking again would pin a second one
        call("POST", "/v1/designs/$id/versions", JSONObject().put("label", label).toString().toByteArray(), attempts = 1) { r -> info(JSONObject(check(r))) }

    override suspend fun versions(id: String): List<VersionInfo> = call("GET", "/v1/designs/$id/versions") { r ->
        val a = JSONArray(check(r))
        (0 until a.length()).map { info(a.getJSONObject(it)) }
    }

    override suspend fun version(id: String, n: Int): JSONObject = call("GET", "/v1/designs/$id/versions/$n") { JSONObject(check(it)).getJSONObject("design") }

    override suspend fun export(modelPy: String, format: String, parameters: Map<String, Any>): Pair<String, ByteArray> {
        val files = JSONObject().put("model.py", modelPy)
        if (parameters.isNotEmpty()) files.put("parameters.json", Params.valuesFile(parameters))
        return call("POST", "/v1/export", JSONObject().put("files", files).put("format", format).toString().toByteArray()) { r ->
            if (!r.isSuccessful) check(r)
            val name = Regex("filename=\"([^\"]+)\"").find(r.header("Content-Disposition").orEmpty())?.groupValues?.get(1) ?: "model.$format"
            name to r.body!!.bytes()
        }
    }

    private fun info(o: JSONObject) = VersionInfo(o.getInt("n"), o.optString("label"), o.optLong("time"))
}
