package app.soma.mobile.ai

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException

/** The printer a model is prepared for: the bed in mm and the nozzle width in mm. */
data class PrinterProfile(val name: String, val bed: List<Double>, val nozzle: Double) {
    fun toJson(): JSONObject = JSONObject().put("name", name).put("bed", JSONArray(bed)).put("nozzle", nozzle)

    companion object {
        /** A printer from the server's list, or the one [toJson] saved. */
        fun parse(o: JSONObject): PrinterProfile {
            val bed = o.getJSONArray("bed")
            return PrinterProfile(o.getString("name"), (0 until bed.length()).map { bed.getDouble(it) }, o.getDouble("nozzle"))
        }

        val A1_MINI = PrinterProfile("Bambu Lab A1 mini", listOf(180.0, 180.0, 180.0), 0.4)
    }
}

/** One thing the print check found. [severity] is `error` (will not print as is) or `warn` (look at it). [at] is a spot in the model's own coordinates. */
data class PrintIssue(val severity: String, val part: String?, val code: String, val message: String, val at: List<Double>? = null) {
    val isError get() = severity == "error"
}

/** A part on the plate: its size once it lies on the bed, and whether it was turned to get there. */
data class PrintPart(val name: String, val size: List<Double>, val turned: Boolean, val fits: Boolean)

data class PrintReport(
    val printer: String, val ok: Boolean, val errors: Int, val warnings: Int,
    val issues: List<PrintIssue>, val parts: List<PrintPart>,
    /** Rough weight of all parts in grams of PLA; null from a server that does not estimate it. */
    val grams: Double? = null,
) {
    val turned get() = parts.count { it.turned }
}

/** The print part of the build server (`POST /v1/print`, python/soma/printprep.py): a model ready for a slicer, and what may go wrong. */
class PrintClient(baseUrl: String, private val token: String, private val http: OkHttpClient = BuildClient.defaultClient()) {
    private val base = baseUrl.trimEnd('/')
    private val json = "application/json".toMediaType()

    /** The 3MF (every part turned to print well, laid out on one plate) and the report. Takes the model and the slider values. */
    suspend fun prepare(modelPy: String, parameters: Map<String, Any>, printer: PrinterProfile): Pair<PrintReport, ByteArray> = withContext(Dispatchers.IO) {
        val files = JSONObject().put("model.py", modelPy)
        if (parameters.isNotEmpty()) files.put("parameters.json", Params.valuesFile(parameters))
        val body = JSONObject().put("files", files).put("printer", printer.toJson()).toString()
        val post = Request.Builder().url("$base/v1/print").header("Authorization", "Bearer $token").header("Connection", "close")
            .post(body.toRequestBody(json)).build()
        try {
            val answer = http.newCall(post).execute().use { resp ->
                val text = resp.body?.string().orEmpty()
                when {
                    resp.code == 401 -> throw BuildException("The build server refused the access token.")
                    // an older server has no such address
                    resp.code == 404 -> throw BuildException("This build server cannot prepare prints yet. Update the server first.")
                    !resp.isSuccessful -> throw BuildException(runCatching { JSONObject(text).optString("error") }.getOrNull().orEmpty().ifEmpty { "The build server answered ${resp.code}." })
                }
                parse(text)
            }
            val file = Request.Builder().url("$base/v1/build/${answer.first}/print.3mf").header("Authorization", "Bearer $token").build()
            http.newCall(file).execute().use { resp ->
                if (!resp.isSuccessful) throw BuildException("Could not download the print file (${resp.code}).")
                answer.second to resp.body!!.bytes()
            }
        } catch (e: BuildException) { throw e } catch (e: IOException) {
            throw BuildException("Cannot reach the build server: ${e.message}")
        }
    }

    companion object {
        /** (result id, report) of an answer, or a [BuildException] with the server's reason when the model did not build. */
        internal fun parse(text: String): Pair<String, PrintReport> {
            val o = try { JSONObject(text) } catch (_: Exception) { throw BuildException("The build server sent something unexpected.") }
            if (!o.optBoolean("ok")) {
                val e = o.optJSONObject("error")
                throw BuildException(e?.optString("message").orEmpty().lineSequence().firstOrNull { it.isNotBlank() }?.take(300) ?: "The print could not be prepared.")
            }
            return o.getString("id") to report(o.getJSONObject("report"))
        }

        internal fun report(r: JSONObject): PrintReport {
            val issues = r.optJSONArray("issues") ?: JSONArray()
            val parts = r.optJSONArray("parts") ?: JSONArray()
            return PrintReport(
                printer = r.optJSONObject("printer")?.optString("name").orEmpty(),
                ok = r.optBoolean("ok"), errors = r.optInt("errors"), warnings = r.optInt("warnings"),
                issues = (0 until issues.length()).mapNotNull { i ->
                    val x = issues.optJSONObject(i) ?: return@mapNotNull null
                    PrintIssue(
                        x.optString("severity"), x.optString("part").takeIf { !x.isNull("part") && it.isNotEmpty() }, x.optString("code"), x.optString("message"),
                        x.optJSONArray("at")?.let { a -> (0 until a.length()).map { a.optDouble(it) } },
                    )
                },
                parts = (0 until parts.length()).mapNotNull { i ->
                    val x = parts.optJSONObject(i) ?: return@mapNotNull null
                    val size = x.optJSONArray("size")?.let { a -> (0 until a.length()).map { a.optDouble(it) } }.orEmpty()
                    PrintPart(x.optString("name"), size, x.optBoolean("turned"), x.optBoolean("fits", true))
                },
                grams = r.optDouble("grams").takeIf { !it.isNaN() },
            )
        }
    }
}
