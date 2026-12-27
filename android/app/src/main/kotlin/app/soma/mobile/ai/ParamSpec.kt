package app.soma.mobile.ai

import org.json.JSONArray
import org.json.JSONObject

/** One choice of a `choice` parameter. [value] is a number, a text or a boolean, the way the model wrote it. */
data class ParamOption(val value: Any, val label: String)

/**
 * A value the model exposed with `param()` (python/soma/params.py): what the Parameters sheet shows as a slider, a switch,
 * a choice or a text field. [value] is what the last build used, [default] what the code says.
 */
data class ParamSpec(
    val name: String,
    val label: String,
    /** `number`, `int`, `bool`, `choice` or `text`. */
    val kind: String,
    val value: Any,
    val default: Any,
    val min: Double? = null,
    val max: Double? = null,
    val step: Double? = null,
    val unit: String? = null,
    val group: String? = null,
    val help: String? = null,
    val options: List<ParamOption> = emptyList(),
)

object Params {
    private val KINDS = setOf("number", "int", "bool", "choice", "text")

    /** The `params` list of a build (`/v1/build`) or of a job's outcome. Entries the sheet cannot show are left out. */
    fun parse(a: JSONArray?): List<ParamSpec> = (0 until (a?.length() ?: 0)).mapNotNull { i ->
        val o = a!!.optJSONObject(i) ?: return@mapNotNull null
        val name = o.optString("name")
        val kind = o.optString("kind")
        if (name.isEmpty() || kind !in KINDS || o.isNull("value")) return@mapNotNull null
        val value = scalar(o.get("value")) ?: return@mapNotNull null
        val options = o.optJSONArray("options")?.let { arr ->
            (0 until arr.length()).mapNotNull { j ->
                val opt = arr.optJSONObject(j) ?: return@mapNotNull null
                scalar(opt.opt("value"))?.let { ParamOption(it, opt.optString("label")) }
            }
        }.orEmpty()
        if (kind == "choice" && options.isEmpty()) return@mapNotNull null
        ParamSpec(
            name, o.optString("label").ifBlank { name }, kind, value, scalar(o.opt("default")) ?: value,
            number(o, "min"), number(o, "max"), number(o, "step"), text(o, "unit"), text(o, "group"), text(o, "help"), options,
        )
    }

    fun toJson(list: List<ParamSpec>): JSONArray = JSONArray(list.map { p ->
        JSONObject().put("name", p.name).put("label", p.label).put("kind", p.kind).put("value", p.value).put("default", p.default)
            .put("min", p.min ?: JSONObject.NULL).put("max", p.max ?: JSONObject.NULL).put("step", p.step ?: JSONObject.NULL)
            .put("unit", p.unit ?: JSONObject.NULL).put("group", p.group ?: JSONObject.NULL).put("help", p.help ?: JSONObject.NULL)
            .put("options", JSONArray(p.options.map { JSONObject().put("value", it.value).put("label", it.label) }))
    })

    /** The values the person set, as the `parameters.json` the build reads: `{"values": {"WIDTH": 42.0, ...}}`. */
    fun valuesFile(values: Map<String, Any>): String =
        JSONObject().put("values", JSONObject().also { j -> values.forEach { (k, v) -> j.put(k, v) } }).toString()

    /** The saved values of a design (a flat object name -> value). Anything that is not a number, a boolean or a text is dropped. */
    fun valuesFromJson(o: JSONObject?): Map<String, Any> {
        if (o == null) return emptyMap()
        val out = LinkedHashMap<String, Any>()
        for (k in o.keys()) {
            scalar(o.opt(k))?.let { out[k] = it }
        }
        return out
    }

    fun valuesToJson(values: Map<String, Any>): JSONObject = JSONObject().also { j -> values.forEach { (k, v) -> j.put(k, v) } }

    /** A number, a boolean or a text. Whole numbers are Int and all other numbers Double, whatever the JSON library made of them. */
    private fun scalar(v: Any?): Any? = when (v) {
        is Boolean, is String -> v
        is Int -> v
        is Long -> v.toInt()
        is Number -> v.toDouble()
        else -> null
    }

    private fun number(o: JSONObject, key: String): Double? = if (o.isNull(key)) null else o.optDouble(key).takeIf { !it.isNaN() }
    private fun text(o: JSONObject, key: String): String? = if (o.isNull(key)) null else o.optString(key).takeIf { it.isNotBlank() }
}
