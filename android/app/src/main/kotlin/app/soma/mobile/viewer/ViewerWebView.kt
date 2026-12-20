package app.soma.mobile.viewer

import android.annotation.SuppressLint
import android.util.Log
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import androidx.webkit.WebViewAssetLoader
import java.io.File

/** Where the page fetches things from: bundled assets and the models the app saved (never `file://`). */
object ViewerUrls {
    private const val HOST = "https://appassets.androidplatform.net"
    const val PAGE = "$HOST/assets/index.html"
    fun asset(name: String) = "$HOST/assets/$name"
    fun model(name: String) = "$HOST/models/$name"
}

private class ViewerBridge(private val controller: ViewerController) {
    @JavascriptInterface
    fun postMessage(json: String) = controller.onMessage(json)
}

/** The three.js viewer page in a WebView. Touch: one finger orbits, two fingers pan and pinch (OrbitControls). */
@SuppressLint("SetJavaScriptEnabled")
@Composable
fun ViewerWebView(controller: ViewerController, modelsDir: File, modifier: Modifier = Modifier) {
    DisposableEffect(Unit) { onDispose { controller.detach() } }
    AndroidView(
        modifier = modifier,
        factory = { context ->
            modelsDir.mkdirs()
            val loader = WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(context))
                .addPathHandler("/models/", WebViewAssetLoader.InternalStoragePathHandler(context, modelsDir))
                .build()
            WebView(context).apply {
                setBackgroundColor(0xFF16181C.toInt())
                WebView.setWebContentsDebuggingEnabled(true)
                settings.javaScriptEnabled = true
                settings.allowFileAccess = false
                settings.allowContentAccess = false
                settings.domStorageEnabled = false
                webViewClient = object : WebViewClient() {
                    override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                        val r = loader.shouldInterceptRequest(request.url)
                        Log.d("LazyCadViewer", "request ${request.url} -> ${if (r == null) "NOT HANDLED" else "ok"}")
                        return r
                    }
                    override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                        Log.e("LazyCadViewer", "load error ${request.url}: ${error.description}")
                    }
                }
                // Page errors land in logcat (tag LazyCadViewer): the viewer fails quietly otherwise
                webChromeClient = object : WebChromeClient() {
                    override fun onConsoleMessage(m: ConsoleMessage): Boolean { Log.d("LazyCadViewer", "${m.messageLevel()}: ${m.message()} (${m.sourceId()}:${m.lineNumber()})"); return true }
                }
                addJavascriptInterface(ViewerBridge(controller), "Android")
                controller.attach(this)
                loadUrl(ViewerUrls.PAGE)
            }
        },
    )
}
