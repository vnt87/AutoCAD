package app.soma.mobile.data

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.UUID

/** One round of the conversation: what the person asked and what the agent answered (without the code). */
data class Turn(val prompt: String, val summary: String, val images: Int = 0)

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
)

/** Designs as files in the app's private storage: `designs/<id>.json` and the GLBs in `models/` (the viewer page reads those). */
class DesignStore(context: Context) {
    private val dir = File(context.filesDir, "designs").apply { mkdirs() }
    val modelsDir = File(context.filesDir, "models").apply { mkdirs() }

    fun list(): List<Design> = (dir.listFiles { f -> f.extension == "json" } ?: emptyArray())
        .mapNotNull { read(it) }.sortedByDescending { it.updated }

    fun get(id: String): Design? = read(File(dir, "$id.json"))

    fun create(): Design = Design(UUID.randomUUID().toString(), "New design", System.currentTimeMillis())

    /** Writes through a temp file, so a crash in the middle never leaves half a design. */
    fun save(d: Design) {
        val json = JSONObject()
            .put("id", d.id).put("title", d.title).put("updated", d.updated).put("code", d.code ?: JSONObject.NULL).put("glb", d.glb ?: JSONObject.NULL)
            .put("parts", JSONArray(d.parts))
            .put("turns", JSONArray(d.turns.map { JSONObject().put("prompt", it.prompt).put("summary", it.summary).put("images", it.images) }))
        val tmp = File(dir, "${d.id}.json.tmp")
        tmp.writeText(json.toString())
        if (!tmp.renameTo(File(dir, "${d.id}.json"))) { tmp.copyTo(File(dir, "${d.id}.json"), overwrite = true); tmp.delete() }
    }

    fun delete(id: String) {
        get(id)?.glb?.let { File(modelsDir, it).delete() }
        File(dir, "$id.json").delete()
    }

    /** A fresh file name per build, so the WebView never shows a cached older model. */
    fun newGlbName(id: String) = "$id-${System.currentTimeMillis()}.glb"

    fun glbFile(name: String) = File(modelsDir, name)

    private fun read(f: File): Design? = try {
        val o = JSONObject(f.readText())
        val turns = o.optJSONArray("turns") ?: JSONArray()
        val parts = o.optJSONArray("parts") ?: JSONArray()
        Design(
            id = o.getString("id"), title = o.optString("title", "Design"), updated = o.optLong("updated"),
            turns = (0 until turns.length()).map { turns.getJSONObject(it).let { t -> Turn(t.optString("prompt"), t.optString("summary"), t.optInt("images")) } },
            code = if (o.isNull("code")) null else o.getString("code"),
            glb = if (o.isNull("glb")) null else o.getString("glb"),
            parts = (0 until parts.length()).map { parts.optString(it) },
        )
    } catch (_: Exception) { null } // a damaged file is skipped, the other designs stay usable
}
