package app.soma.mobile.spike

import android.content.Context
import android.os.Build
import com.chaquo.python.PyObject
import com.chaquo.python.Python
import com.chaquo.python.android.AndroidPlatform
import org.json.JSONObject
import java.io.File

/**
 * Spike (on-device builds): runs `soma build` inside this app, on the phone, with no build server, and reports what
 * happened. Bound to a button in Settings; nothing else in the app uses it. Remove with android/native when the spike ends.
 */
object OnDeviceSpike {
    private const val SIMPLE_MODEL = """
import cadquery as cq
from soma import add_part

# A mounting plate with four holes, and a chamfered post on top of it
plate = (cq.Workplane("XY").box(60, 40, 8).edges("|Z").fillet(4)
         .faces(">Z").workplane().rect(40, 20, forConstruction=True).vertices().hole(5))
post = (cq.Workplane("XY").workplane(offset=8).circle(6).extrude(25)
        .faces(">Z").edges().chamfer(1))
add_part("Plate", plate)
add_part("Post", post)
"""

    // 30 small filleted plates with four holes each: about 30 parts and 1000 faces, to see how build time grows
    private const val MANY_PARTS_MODEL = """
import cadquery as cq
from soma import add_part

for i in range(30):
    p = (cq.Workplane("XY").box(20, 20, 6).edges("|Z").fillet(2)
         .faces(">Z").workplane().rect(10, 10, forConstruction=True).vertices().hole(3)
         .translate(((i % 6) * 25, (i // 6) * 25, 0)))
    add_part("Part " + str(i + 1), p)
"""

    /** Blocking: call from a background thread. Never throws, a failure is part of the report. */
    fun run(context: Context): String {
        val out = StringBuilder()
        fun line(s: String) { out.append(s).append('\n') }
        line("Device: ${Build.MANUFACTURER} ${Build.MODEL}, Android ${Build.VERSION.RELEASE}")
        line("ABI: ${Build.SUPPORTED_ABIS.joinToString()}")
        try {
            var t = System.nanoTime()
            fun lap(): Double { val n = System.nanoTime(); val d = (n - t) / 1e9; t = n; return d }

            if (!Python.isStarted()) Python.start(AndroidPlatform(context))
            val py = Python.getInstance()
            line("Python started: %.2f s".format(lap()))
            py.getModule("os").get("environ")!!.callAttr("__setitem__", "SOMA_BUILD_WORKERS", "0") // no worker processes

            py.getModule("OCP.BRepPrimAPI")
            line("OCP module loaded: %.2f s".format(lap()))
            py.getModule("lazycad_shim").callAttr("install")
            py.getModule("cadquery")
            line("CadQuery imported: %.2f s".format(lap()))
            py.getModule("soma.build")
            line("soma.build imported: %.2f s".format(lap()))
            line("")

            line(build(py, context, "Simple model (2 parts)", SIMPLE_MODEL) { json, project ->
                val parts = JSONObject(File(project, ".soma/model.map.json").readText()).getJSONArray("parts")
                val v = (0 until parts.length()).map { parts.getJSONObject(it).getDouble("volume") }
                val ok = v.size == 2 && Math.abs(v[0] - 18461.805) < 0.01 && Math.abs(v[1] - 2809.631) < 0.01
                // The desktop build of the same model: GLB 62020 bytes, volumes 18461.805 and 2809.631
                "volumes ${v.joinToString { "%.3f".format(it) }} " + (if (ok) "(match the desktop)" else "(DIFFER from the desktop: 18461.805, 2809.631)") +
                    ", glb ${json.optInt("glb_bytes")} bytes (desktop 62020)"
            })
            line(build(py, context, "30 parts", MANY_PARTS_MODEL) { json, _ ->
                "glb ${json.optInt("glb_bytes")} bytes, ${json.getJSONArray("parts").length()} parts"
            })
            // The same model again: the first run pays for imports and caches
            line(build(py, context, "30 parts, second run", MANY_PARTS_MODEL) { json, _ -> "glb ${json.optInt("glb_bytes")} bytes" })
            // 32 CadQuery features (lazycad_smoke.py), 29 of them give the desktop's result in the emulator tests
            val sweepDir = File(context.cacheDir, "sweep-" + System.nanoTime()).apply { mkdirs() }
            val sweep = py.getModule("lazycad_smoke").callAttr("lines", sweepDir.absolutePath).asList().map { it.toString() }
            sweepDir.deleteRecursively()
            val failed = sweep.filter { it.substringAfter('=').startsWith("\"ERR") }
            line("CadQuery feature sweep: ${sweep.size - failed.size} of ${sweep.size} features ran (took %.1f s)".format(lap()))
            failed.forEach { line("  failed: " + it.take(170)) }
            line("Peak memory of this app: ${peakMemoryMb()} MB")
        } catch (e: Throwable) {
            line("FAILED: ${e.javaClass.simpleName}: ${e.message?.take(1500)}")
        }
        return out.toString().trimEnd()
    }

    private fun build(py: Python, context: Context, title: String, model: String, detail: (JSONObject, File) -> String): String {
        return try {
            val project = File(context.cacheDir, "spike-" + System.nanoTime()).apply { mkdirs() }
            File(project, "model.py").writeText(model.trimStart() + "\n")
            val t0 = System.nanoTime()
            val res: PyObject = py.getModule("soma.build").callAttr("run_build", project.absolutePath, false)
            val seconds = (System.nanoTime() - t0) / 1e9
            val json = JSONObject(py.getModule("json").callAttr("dumps", res).toString())
            val status = json.optString("status")
            val text = if (status == "ok") "ok in %.2f s, ".format(seconds) + detail(json, project)
            else "$status after %.2f s: ${json.optJSONObject("error")?.optString("message")}".format(seconds)
            project.deleteRecursively()
            "$title: $text"
        } catch (e: Throwable) {
            "$title: FAILED ${e.javaClass.simpleName}: ${e.message?.take(600)}"
        }
    }

    /** VmHWM: the highest resident memory this process has had. */
    private fun peakMemoryMb(): String = try {
        File("/proc/self/status").readLines().firstOrNull { it.startsWith("VmHWM:") }
            ?.filter { it.isDigit() }?.toLong()?.div(1024)?.toString() ?: "?"
    } catch (e: Exception) { "?" }
}
