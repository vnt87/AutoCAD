package app.soma.mobile.data

import android.content.Context
import app.soma.mobile.ai.ModelCheck
import app.soma.mobile.ai.ParamSpec
import app.soma.mobile.ai.Params
import app.soma.mobile.ai.Question
import app.soma.mobile.ai.QuestionOption
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.UUID

/**
 * One round of the conversation: what the person asked and what the agent answered (without the code).
 * [photos] are the file names of the reference photos kept with the design (`designs/<id>/photos/`); [images] is how many
 * there were, which is all that older turns (before photos were kept) know.
 */
data class Turn(val prompt: String, val summary: String, val images: Int = 0, val photos: List<String> = emptyList())

/** A design: its conversation, the current `model.py` and the last built model. All of it is saved, so a design reopens offline. */
data class Design(
    val id: String,
    val title: String,
    val updated: Long,
    val turns: List<Turn> = emptyList(),
    val code: String? = null,
    /** File name of the built GLB in the models folder, `null` before the first successful build. */
    val glb: String? = null,
    val parts: List<String> = emptyList(),
    /** Interview questions the model asked and the person has not answered yet. */
    val ask: List<Question> = emptyList(),
    /** The server's revision this copy is based on (0: never saved there). The server counts it, see store.py. */
    val rev: Int = 0,
    /** Changes the server has not seen yet. */
    val dirty: Boolean = false,
    /** A finished build the server has not been told to keep yet (it keeps build results for 30 minutes). */
    val pendingBuild: String? = null,
    /** The values the model exposed with `param()` (the sliders), as the last build reported them. */
    val params: List<ParamSpec> = emptyList(),
    /** What the person changed on the sliders (name -> value); the build gets them as `parameters.json`. Empty: the code's defaults. */
    val paramValues: Map<String, Any> = emptyMap(),
    /** What the model promises (`soma.check`), as the last build measured it. */
    val checks: List<ModelCheck> = emptyList(),
)

/** A design that only exists on the server (made on another device, or before a reinstall). */
data class CloudDesign(val id: String, val title: String, val updated: Long, val rev: Int, val parts: List<String>, val hasModel: Boolean)

/** The JSON of a design. The cloud copy leaves out what only means something on this phone. */
object DesignJson {
    fun toJson(d: Design, local: Boolean): JSONObject {
        val json = JSONObject()
            .put("id", d.id).put("title", d.title).put("updated", d.updated).put("code", d.code ?: JSONObject.NULL)
            .put("parts", JSONArray(d.parts))
            .put("params", Params.toJson(d.params)).put("paramValues", Params.valuesToJson(d.paramValues))
            .put("checks", ModelCheck.toJson(d.checks))
            .put("ask", JSONArray(d.ask.map { q -> JSONObject().put("question", q.question).put("header", q.header).put("multi", q.multi)
                .put("options", JSONArray(q.options.map { JSONObject().put("label", it.label).put("description", it.description) })) }))
            .put("turns", JSONArray(d.turns.map { JSONObject().put("prompt", it.prompt).put("summary", it.summary).put("images", it.images).put("photos", JSONArray(it.photos)) }))
        if (local) json.put("glb", d.glb ?: JSONObject.NULL).put("rev", d.rev).put("dirty", d.dirty).put("pendingBuild", d.pendingBuild ?: JSONObject.NULL)
        return json
    }

    fun parse(o: JSONObject): Design {
        val turns = o.optJSONArray("turns") ?: JSONArray()
        val parts = o.optJSONArray("parts") ?: JSONArray()
        return Design(
            id = o.getString("id"), title = o.optString("title", "Design"), updated = o.optLong("updated"),
            turns = (0 until turns.length()).map { turns.getJSONObject(it).let { t ->
                val ps = t.optJSONArray("photos")
                val names = if (ps == null) emptyList() else (0 until ps.length()).map { i -> ps.optString(i) }
                Turn(t.optString("prompt"), t.optString("summary"), maxOf(t.optInt("images"), names.size), names)
            } },
            code = if (o.isNull("code")) null else o.optString("code").ifEmpty { null },
            glb = if (o.isNull("glb")) null else o.optString("glb").ifEmpty { null },
            parts = (0 until parts.length()).map { parts.optString(it) },
            ask = o.optJSONArray("ask")?.let { a -> (0 until a.length()).map { i -> a.getJSONObject(i).let { q ->
                val os = q.optJSONArray("options") ?: JSONArray()
                Question(q.optString("question"), q.optString("header"), (0 until os.length()).map { j -> os.getJSONObject(j).let { QuestionOption(it.optString("label"), it.optString("description")) } }, q.optBoolean("multi"))
            } } }.orEmpty(),
            rev = o.optInt("rev"), dirty = o.optBoolean("dirty"),
            pendingBuild = if (o.isNull("pendingBuild")) null else o.optString("pendingBuild").ifEmpty { null },
            params = Params.parse(o.optJSONArray("params")), paramValues = Params.valuesFromJson(o.optJSONObject("paramValues")),
            checks = ModelCheck.parse(o.optJSONArray("checks")),
        )
    }
}

/**
 * Designs as files in the app's private storage: `designs/<id>.json`, the reference photos in `designs/<id>/photos/` and
 * the GLBs in `models/` (the viewer page reads those).
 */
class DesignStore(root: File) {
    constructor(context: Context) : this(context.filesDir)

    private val dir = File(root, "designs").apply { mkdirs() }
    val modelsDir = File(root, "models").apply { mkdirs() }

    fun list(): List<Design> = (dir.listFiles { f -> f.extension == "json" } ?: emptyArray())
        .mapNotNull { read(it) }.sortedByDescending { it.updated }

    fun get(id: String): Design? = read(File(dir, "$id.json"))

    fun create(): Design = Design(UUID.randomUUID().toString(), "New design", System.currentTimeMillis())

    /** Writes through a temp file, so a crash in the middle never leaves half a design. */
    fun save(d: Design) {
        val tmp = File(dir, "${d.id}.json.tmp")
        tmp.writeText(DesignJson.toJson(d, local = true).toString())
        if (!tmp.renameTo(File(dir, "${d.id}.json"))) { tmp.copyTo(File(dir, "${d.id}.json"), overwrite = true); tmp.delete() }
    }

    fun delete(id: String) {
        get(id)?.glb?.let { deleteModel(it) }
        File(dir, "$id.json").delete()
        File(dir, id).deleteRecursively()
    }

    /** A fresh file name per build, so the WebView never shows a cached older model. */
    fun newGlbName(id: String) = "$id-${System.currentTimeMillis()}.glb"

    fun glbFile(name: String) = File(modelsDir, name)

    /** A picture of the built model, taken by the viewer the first time it shows it. Named after the GLB, so a rebuild starts without one. */
    fun thumbFile(glb: String) = File(modelsDir, "$glb.png")

    /** The scene of "Try it" and the colored stress test of a built model. Named after the GLB: they are only right for this build. */
    fun sceneFile(glb: String) = File(modelsDir, "$glb.scene.json")
    fun newResultFile(glb: String): File {
        modelsDir.listFiles { f -> f.name.startsWith("$glb.result-") }?.forEach { it.delete() }
        return File(modelsDir, "$glb.result-${System.currentTimeMillis()}.glb") // a new name each time: the page caches by address
    }

    /** Removes a built model with everything that was made from it. */
    fun deleteModel(glb: String) {
        glbFile(glb).delete()
        modelsDir.listFiles { f -> f.name.startsWith("$glb.") }?.forEach { it.delete() }
    }

    fun photoFile(id: String, name: String) = File(File(dir, id), "photos/$name")

    /** Keeps the JPEG bytes of a reference photo with the design. */
    fun savePhoto(id: String, name: String, bytes: ByteArray) {
        val f = photoFile(id, name)
        f.parentFile?.mkdirs()
        f.writeBytes(bytes)
    }

    private fun read(f: File): Design? = try {
        DesignJson.parse(JSONObject(f.readText()))
    } catch (_: Exception) { null } // a damaged file is skipped, the other designs stay usable
}
