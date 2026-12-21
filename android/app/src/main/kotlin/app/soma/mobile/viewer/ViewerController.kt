package app.soma.mobile.viewer

import android.webkit.WebView
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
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

/**
 * The Kotlin side of the viewer page. The page speaks JSON: `window.soma.receive(message)` in, `Android.postMessage(json)`
 * out (rust/viewer/src/mobile.ts). Messages sent before the page says `ready` wait in a queue.
 */
class ViewerController {
    private val _state = MutableStateFlow(ViewerState())
    val state: StateFlow<ViewerState> = _state.asStateFlow()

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
