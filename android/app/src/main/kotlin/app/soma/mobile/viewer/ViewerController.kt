package app.soma.mobile.viewer

import android.webkit.WebView
import app.soma.mobile.ai.Face
import app.soma.mobile.ai.Stability
import app.soma.mobile.ai.StressTest
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharedFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import org.json.JSONArray
import org.json.JSONObject

/** What the native sheets show, as the viewer page last reported it (mobile.ts, `state`). */
data class ViewerState(
    val ready: Boolean = false,
    val parts: Int = 0,
    val loadedLabel: String? = null,
    val error: String? = null,
    val sectionOn: Boolean = false,
    val axis: String = "x",
    val flip: Boolean = false,
    /** 0..1 along the section range. */
    val offset: Float = 0.5f,
    val sectionMm: Double? = null,
    val explodeOn: Boolean = false,
)

/** What happens in the 3D view while one of its tools is open. */
sealed interface ViewerEvent {
    /** A face was tapped for the stress test. [what] is `hold` or `load`. */
    data class Picked(val what: String, val face: Face) : ViewerEvent
    /** The physics: `loading`, `running` or `error`. */
    data class Trying(val state: String, val error: String?) : ViewerEvent
    /** The person closed "Try it" in the view, or a new model ended it. */
    data object TryEnded : ViewerEvent
    /** A result is on screen: which of its values, and which others there are. */
    data class ResultShown(val field: String, val fields: List<String>) : ViewerEvent
}

/**
 * The Kotlin side of the viewer page. The page speaks JSON: `window.soma.receive(message)` in, `Android.postMessage(json)`
 * out (rust/viewer/src/mobile.ts). Messages sent before the page says `ready` wait in a queue.
 */
class ViewerController {
    private val _state = MutableStateFlow(ViewerState())
    val state: StateFlow<ViewerState> = _state.asStateFlow()

    private val _events = MutableSharedFlow<ViewerEvent>(extraBufferCapacity = 32)
    val events: SharedFlow<ViewerEvent> = _events.asSharedFlow()

    private var web: WebView? = null
    private val pending = ArrayDeque<String>()

    fun attach(view: WebView) { web = view }
    fun detach() { web = null; _state.update { ViewerState() } }

    /** `url`: where the page can fetch the GLB (the asset loader's host, see ViewerWebView). */
    fun load(url: String) = send(JSONObject().put("type", "load").put("url", url))
    fun fit() = send(JSONObject().put("type", "fit"))
    fun section(enabled: Boolean? = null, axis: String? = null, offset: Float? = null, flip: Boolean? = null) {
        val s = JSONObject()
        enabled?.let { s.put("enabled", it) }
        axis?.let { s.put("axis", it) }
        offset?.let { s.put("offset", it.toDouble()) }
        flip?.let { s.put("flip", it) }
        send(JSONObject().put("type", "section").put("section", s))
    }
    fun lookAtSection() = send(JSONObject().put("type", "look"))
    fun explode(amount: Float) = send(JSONObject().put("type", "explode").put("amount", amount.toDouble()))
    fun explodeTrails() = send(JSONObject().put("type", "trails"))
    fun explodeFit() = send(JSONObject().put("type", "explodeFit"))

    // ---- the tools of ROADMAP-2.0 Stage 6; the messages are those of the desktop app (stress.ts, plan.ts, tryit.ts) ----

    private fun tool(type: String, op: String? = null) = JSONObject().put("type", type).apply { op?.let { put("op", it) } }

    /** Every tap on a face is reported for [what] (`hold` or `load`) until null. */
    fun stressPick(what: String?) = send(tool("stress", "pick").put("what", what ?: JSONObject.NULL))
    fun stressClear() = send(tool("stress", "clear"))
    fun stressMarks(t: StressTest) {
        fun marks(l: List<Face>, text: String) = JSONArray(l.map { f ->
            val m = JSONObject().put("part_id", f.partId).put("face", f.id).put("point", JSONArray(f.point)).put("text", text)
            val turned = t.dir != "down" && f.normal.any { it != 0.0 }
            m.put("dir", JSONArray(if (!turned) listOf(0.0, 0.0, -1.0) else f.normal.map { if (t.dir == "into") -it else it })).put("out", t.dir == "out")
        })
        send(tool("stress", "marks").put("hold", marks(t.hold, "Held")).put("load", marks(t.load, "Loaded")))
    }
    fun stability(s: Stability) = send(tool("stress", "stability").put("footprint", s.footprint).put("floor", s.floor).put("com", s.com).put("ok", s.status != "falls"))

    fun showResult(url: String) = send(tool("result").put("url", url))
    /** `value` (safety), `stress` or `disp`. */
    fun resultField(field: String) = send(tool("resultField").put("field", field))
    fun hideResult() = send(tool("resultHide"))

    fun planStep(show: List<String>, now: List<String>) = send(tool("plan").put("show", JSONArray(show)).put("now", JSONArray(now)).put("fit", false))
    fun planEnd() = send(tool("plan"))

    fun tryStart(url: String) = send(tool("try", "start").put("url", url))
    fun tryStop() = send(tool("try", "stop"))

    /**
     * Saves what the viewer shows as a PNG (about 480 px wide). The WebGL canvas is not part of the view's own drawing, so this
     * copies the pixels from the window. [done] gets whether it worked.
     */
    fun snapshot(file: java.io.File, done: (Boolean) -> Unit = {}) {
        val w = web
        val window = (w?.context as? android.app.Activity)?.window
        if (w == null || window == null || w.width == 0 || w.height == 0) { done(false); return }
        val at = IntArray(2).also { w.getLocationInWindow(it) }
        val shot = android.graphics.Bitmap.createBitmap(w.width, w.height, android.graphics.Bitmap.Config.ARGB_8888)
        val rect = android.graphics.Rect(at[0], at[1], at[0] + w.width, at[1] + w.height)
        try {
            android.view.PixelCopy.request(window, rect, shot, { result ->
                var ok = false
                if (result == android.view.PixelCopy.SUCCESS) try {
                    val scaled = android.graphics.Bitmap.createScaledBitmap(shot, 480, 480 * shot.height / shot.width, true)
                    val tmp = java.io.File(file.path + ".tmp")
                    tmp.outputStream().use { scaled.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
                    ok = tmp.renameTo(file)
                } catch (_: Exception) {}
                done(ok)
            }, android.os.Handler(android.os.Looper.getMainLooper()))
        } catch (_: IllegalArgumentException) { done(false) } // window not drawn yet
    }

    private fun send(message: JSONObject) {
        val js = "window.soma.receive($message)"
        val w = web
        if (w == null || !_state.value.ready) { pending.addLast(js); return }
        w.post { w.evaluateJavascript(js, null) }
    }

    private fun face(f: JSONObject?): Face? {
        fun vector(a: JSONArray?) = a?.takeIf { it.length() == 3 }?.let { v -> (0 until 3).map { v.optDouble(it) } }?.takeIf { v -> v.all { it.isFinite() } }
        val point = vector(f?.optJSONArray("point")) ?: return null
        return Face(f!!.optString("part"), f.optString("part_id"), f.optInt("face"), f.optDouble("area", 0.0), point, vector(f.optJSONArray("normal")) ?: listOf(0.0, 0.0, 0.0))
    }

    /** Called from the page through [ViewerBridge], on a WebView thread. */
    internal fun onMessage(json: String) {
        val m = try { JSONObject(json) } catch (_: Exception) { return }
        when (m.optString("type")) {
            "ready" -> {
                _state.update { it.copy(ready = true) }
                val w = web
                while (pending.isNotEmpty() && w != null) { val js = pending.removeFirst(); w.post { w.evaluateJavascript(js, null) } }
            }
            "loaded" -> _state.update { it.copy(parts = m.optJSONArray("parts")?.length() ?: 0, loadedLabel = m.optString("label"), error = null) }
            "error" -> _state.update { it.copy(error = m.optString("message")) }
            "result" -> m.optJSONArray("fields")?.let { f -> _events.tryEmit(ViewerEvent.ResultShown(m.optString("field"), (0 until f.length()).map { f.optString(it) })) }
            "ext" -> when (m.optString("op")) {
                "stress_pick" -> face(m.optJSONObject("face"))?.let { _events.tryEmit(ViewerEvent.Picked(m.optString("what"), it)) }
                "try_state" -> _events.tryEmit(ViewerEvent.Trying(m.optString("state"), if (m.isNull("error")) null else m.optString("error")))
                "try_end" -> _events.tryEmit(ViewerEvent.TryEnded)
            }
            "state" -> {
                val sec = m.optJSONObject("section")
                val ex = m.optJSONObject("explode")
                _state.update {
                    it.copy(
                        sectionOn = sec?.optBoolean("enabled") ?: it.sectionOn,
                        axis = sec?.optString("axis")?.takeIf { a -> a.isNotEmpty() } ?: it.axis,
                        flip = sec?.optBoolean("flip") ?: it.flip,
                        offset = sec?.optDouble("offset")?.takeIf { v -> !v.isNaN() }?.toFloat() ?: it.offset,
                        sectionMm = sec?.let { s -> if (s.isNull("shown")) null else s.optDouble("shown") },
                        explodeOn = ex?.optBoolean("enabled") ?: it.explodeOn,
                        parts = m.optInt("parts", it.parts),
                    )
                }
            }
        }
    }
}
