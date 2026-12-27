package app.soma.mobile.ai

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.util.concurrent.TimeUnit
import kotlin.coroutines.coroutineContext

/** Something the model promises (`check.min_wall` and so on), measured by the server after the build. [status] is `passed`, `failed` or `invalid`. */
data class ModelCheck(val status: String, val message: String, val required: String) {
    val passed get() = status == "passed"

    companion object {
        /** Reads the list of `soma check --json` as well as what [toJson] wrote. */
        fun parse(a: JSONArray?): List<ModelCheck> = objects(a).map { ModelCheck(it.optString("status"), it.optString("message"), it.text("required").orEmpty()) }
        fun toJson(checks: List<ModelCheck>) = JSONArray(checks.map { JSONObject().put("status", it.status).put("message", it.message).put("required", it.required) })
    }
}

/** A face the person tapped in the 3D view, in the model's own coordinates (mm). */
data class Face(val part: String, val partId: String, val id: Int, val area: Double, val point: List<Double>, val normal: List<Double>) {
    fun same(o: Face) = partId == o.partId && id == o.id
}

/** The stress test as the sheet collects it. The server turns it into a study (python/soma/stressform.py). */
data class StressTest(
    val hold: List<Face> = emptyList(), val load: List<Face> = emptyList(), val amount: Double = 1.0, val unit: String = "kg",
    /** `down` (a weight), `into` (a hand that presses) or `out` (a hand that pulls). */
    val dir: String = "down",
    val material: String = "PLA", val safety: Double = 2.0,
) {
    val ready get() = hold.isNotEmpty() && load.isNotEmpty() && amount > 0 && amount.isFinite()

    /** Tapping a face takes it, tapping it again gives it back. It cannot be held and loaded at once: the last tap counts. */
    fun tapped(what: String, f: Face): StressTest {
        val h = hold.filterNot { it.same(f) }
        val l = load.filterNot { it.same(f) }
        return if (what == "hold") copy(hold = if (hold.any { it.same(f) }) h else h + f, load = l)
        else copy(load = if (load.any { it.same(f) }) l else l + f, hold = h)
    }

    fun toJson(): JSONObject {
        fun faces(l: List<Face>) = JSONArray(l.map { JSONObject().put("part", it.part).put("point", JSONArray(it.point)).put("normal", JSONArray(it.normal)).put("area", it.area) })
        return JSONObject().put("hold", faces(hold)).put("load", faces(load)).put("amount", amount).put("unit", unit).put("dir", dir)
            .put("material", material).put("safety", safety)
    }

    companion object {
        /** The materials of python/soma/fem.py, in the order the desktop app offers them. */
        val MATERIALS = listOf("PLA", "PETG", "ABS", "ASA", "PA", "POM", "PMMA", "Plywood", "Aluminium 6082", "Steel S235", "Stainless 1.4301")
    }
}

/** [lowest] is the smallest safety factor anywhere, [wanted] the one that was asked for, [bend] the largest movement in mm. */
data class StressResult(val lowest: Double, val wanted: Double, val stress: Double, val bend: Double, val part: String, val notes: List<String>) {
    val holds get() = lowest >= wanted
}

data class Stability(
    /** `stands`, `wobbly` or `falls`. */
    val status: String,
    val toward: String, val tilt: Double, val push: Double,
    /** What the viewer needs to draw the footprint. */
    val footprint: JSONArray, val floor: Double, val com: JSONArray,
)

data class MakePart(val name: String, val qty: Int, val size: List<Double>, val how: String, val suggested: Boolean, val material: String?, val note: String?, val grams: Double?)
data class BuyItem(val name: String, val qty: String, val note: String?)
data class PlanStep(val kind: String, val parts: List<String>, val onto: List<String>, val title: String?, val text: String, val tools: List<String>)

data class BuildPlan(val id: String, val make: List<MakePart>, val buy: List<BuyItem>, val steps: List<PlanStep>, val ownSteps: Boolean) {
    /** What step [i] shows: everything that is there after it, and what it adds. */
    fun at(i: Int): Pair<List<String>, List<String>> = steps.take(i + 1).flatMap { it.parts }.distinct() to steps[i].parts
}

/** A page on the person's server that others can look at without a token. */
data class ShareLink(val id: String, val title: String, val url: String)

/**
 * What the build server can do with a finished model besides building it: `POST /v1/analyze`, `/v1/plan`, `/v1/scene` and
 * `GET /v1/printers` (python/soma/server.py). An older server does not list them in [features], and the app hides them.
 */
class ToolClient(baseUrl: String, private val token: String, private val http: OkHttpClient = client) {
    private val base = baseUrl.trimEnd('/')

    /** What the server says it can do. Empty when it cannot be reached. */
    suspend fun features(): Set<String> = try {
        val o = get("/v1/health") { JSONObject(it.decodeToString()) }
        strings(o.optJSONArray("features")).toSet()
    } catch (_: BuildException) { emptySet() } catch (_: org.json.JSONException) { emptySet() }

    suspend fun printers(): List<PrinterProfile> = objects(JSONObject(get("/v1/printers") { it.decodeToString() }).optJSONArray("printers")).map { PrinterProfile.parse(it) }

    /** Runs the test; [dest] gets the colored model for the viewer. */
    suspend fun stress(modelPy: String, parameters: Map<String, Any>, test: StressTest, dest: File): StressResult {
        val o = post("/v1/analyze", modelPy, parameters, JSONObject().put("kind", "stress").put("test", test.toJson()))
        save(o.getString("id"), "result.glb", dest)
        return parseStress(o.getJSONObject("result"))
    }

    suspend fun stability(modelPy: String, parameters: Map<String, Any>): Stability =
        parseStability(post("/v1/analyze", modelPy, parameters, JSONObject().put("kind", "stability")).getJSONObject("result"))

    suspend fun plan(modelPy: String, parameters: Map<String, Any>, title: String): BuildPlan {
        val o = post("/v1/plan", modelPy, parameters, JSONObject().put("title", title))
        return parsePlan(o.getString("id"), o.getJSONObject("plan"))
    }

    /** The scene for "Try it" goes to [dest]. */
    suspend fun scene(modelPy: String, parameters: Map<String, Any>, dest: File) {
        save(post("/v1/scene", modelPy, parameters, JSONObject()).getString("id"), "scene.json", dest)
    }

    /** The design as a page to look at (python/soma/share.py), without its code. Returns the id of the run, for [save] and [createLink]. */
    suspend fun sharePage(modelPy: String, parameters: Map<String, Any>, title: String): String =
        post("/v1/share", modelPy, parameters, JSONObject().put("title", title)).getString("id")

    /** Puts the page of a run behind a link. Asked once only: a second try could leave a link nobody knows of. */
    suspend fun createLink(run: String, title: String): ShareLink {
        val body = JSONObject().put("build", run).put("title", title).toString().toRequestBody("application/json".toMediaType())
        val o = call(request("/v1/shares").post(body).build(), tries = 1) { JSONObject(it.decodeToString()) }
        return ShareLink(o.getString("id"), title, "$base/s/${o.getString("id")}")
    }
    suspend fun links(): List<ShareLink> = parseLinks(JSONObject(get("/v1/shares") { it.decodeToString() }), base)
    suspend fun stopLink(id: String) = call(request("/v1/shares/$id").delete().build()) { }

    /** Saves a file of a finished run. The server keeps it for 30 minutes. */
    suspend fun save(id: String, name: String, dest: File) = get("/v1/build/$id/$name") { bytes ->
        dest.parentFile?.mkdirs()
        val tmp = File(dest.path + ".part")
        tmp.writeBytes(bytes)
        if (!tmp.renameTo(dest)) { tmp.copyTo(dest, overwrite = true); tmp.delete() }
    }

    private suspend fun post(path: String, modelPy: String, parameters: Map<String, Any>, more: JSONObject): JSONObject {
        val files = JSONObject().put("model.py", modelPy)
        if (parameters.isNotEmpty()) files.put("parameters.json", Params.valuesFile(parameters))
        val body = more.put("files", files).toString().toRequestBody("application/json".toMediaType())
        return call(request(path).post(body).build()) { answer(it.decodeToString()) }
    }

    private suspend fun <T> get(path: String, read: (ByteArray) -> T): T = call(request(path).build(), read = read)
    private fun request(path: String) = Request.Builder().url(base + path).header("Authorization", "Bearer $token").header("Connection", "close")

    /** A connection that breaks is worth a second try: nothing on the server changes by asking twice. */
    private suspend fun <T> call(req: Request, tries: Int = 2, read: (ByteArray) -> T): T = withContext(Dispatchers.IO) {
        var last: IOException? = null
        repeat(tries) {
            val call = http.newCall(req)
            val handle = coroutineContext[Job]!!.invokeOnCompletion { if (it != null) call.cancel() }
            try {
                return@withContext call.execute().use { resp ->
                    val bytes = resp.body?.bytes() ?: ByteArray(0)
                    when {
                        resp.code == 401 -> throw BuildException("The build server refused the access token.")
                        resp.code == 404 -> throw BuildException("The build server does not have this. It may need an update.")
                        !resp.isSuccessful -> throw BuildException(runCatching { JSONObject(bytes.decodeToString()).optString("error") }.getOrNull().orEmpty().ifEmpty { "The build server answered ${resp.code}." })
                    }
                    read(bytes)
                }
            } catch (e: IOException) {
                coroutineContext[Job]!!.let { j -> if (!j.isActive) throw e }
                last = e
            } finally { handle.dispose() }
        }
        throw BuildException("Cannot reach the build server: ${last?.message}")
    }

    companion object {
        // the server stops a tool after 10 minutes
        private val client: OkHttpClient by lazy { BuildClient.defaultClient().newBuilder().readTimeout(11, TimeUnit.MINUTES).build() }

        internal fun parseLinks(o: JSONObject, base: String) = objects(o.optJSONArray("shares")).map { ShareLink(it.getString("id"), it.optString("title").ifEmpty { "Model" }, "$base/s/${it.getString("id")}") }

        /** The answer of a tool, or a [BuildException] with the server's reason. */
        internal fun answer(text: String): JSONObject {
            val o = try { JSONObject(text) } catch (_: Exception) { throw BuildException("The build server sent something unexpected.") }
            if (o.optBoolean("ok")) return o
            throw BuildException(o.optJSONObject("error")?.optString("message").orEmpty().trim().take(400).ifEmpty { "The server could not do this." })
        }

        internal fun parseStress(r: JSONObject): StressResult {
            val worst = objects(r.optJSONArray("parts")).minByOrNull { it.optDouble("min", Double.MAX_VALUE) } ?: throw BuildException("The server sent no result.")
            return StressResult(
                lowest = worst.optDouble("min"), wanted = r.optDouble("threshold"),
                stress = objects(r.optJSONArray("parts")).maxOf { it.optJSONObject("stress")?.optDouble("value") ?: 0.0 },
                bend = r.optJSONObject("fem")?.optDouble("maxDisp") ?: 0.0, part = worst.optString("name"), notes = strings(r.optJSONArray("notes")),
            )
        }

        internal fun parseStability(r: JSONObject) = Stability(
            r.optString("status"), r.optString("toward"), r.optDouble("tilt"), r.optDouble("push"),
            r.optJSONArray("footprint") ?: JSONArray(), r.optDouble("floor"), r.optJSONArray("com") ?: JSONArray(),
        )

        internal fun parsePlan(id: String, p: JSONObject) = BuildPlan(
            id,
            objects(p.optJSONArray("make")).map { m ->
                val size = m.optJSONArray("size") ?: JSONArray()
                MakePart(
                    m.optString("name"), m.optInt("qty", 1), (0 until size.length()).map { size.optDouble(it) }, m.optString("how"), m.optBoolean("suggested"),
                    m.text("material"), m.text("note"), m.optDouble("grams").takeIf { !it.isNaN() },
                )
            },
            objects(p.optJSONArray("buy")).map { BuyItem(it.optString("name"), amount(it.optDouble("qty", 1.0)), it.text("note")) },
            objects(p.optJSONArray("steps")).map { s ->
                PlanStep(s.optString("kind"), strings(s.optJSONArray("parts")), strings(s.optJSONArray("onto")), s.text("title"), s.optString("text"), strings(s.optJSONArray("tools")))
            },
            p.optBoolean("own_steps"),
        )

        private fun amount(v: Double) = if (v == Math.rint(v)) v.toLong().toString() else v.toString()
    }
}

/** A text that is there and not empty: `optString` alone turns a JSON null into the word "null". */
private fun JSONObject.text(key: String): String? = if (isNull(key)) null else optString(key).ifEmpty { null }
private fun strings(a: JSONArray?) = (0 until (a?.length() ?: 0)).map { a!!.optString(it) }
private fun objects(a: JSONArray?) = (0 until (a?.length() ?: 0)).mapNotNull { a!!.optJSONObject(it) }
