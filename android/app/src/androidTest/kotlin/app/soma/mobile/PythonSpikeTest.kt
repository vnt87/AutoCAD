package app.soma.mobile

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.chaquo.python.Python
import com.chaquo.python.android.AndroidPlatform
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

/** Spike (on-device builds), step 1: the interpreter starts, numpy and soma import. OCP/cadquery come later. */
@RunWith(AndroidJUnit4::class)
class PythonSpikeTest {
    @Before fun start() {
        if (!Python.isStarted()) Python.start(AndroidPlatform(InstrumentationRegistry.getInstrumentation().targetContext))
    }

    @Test fun numpyWorks() {
        val np = Python.getInstance().getModule("numpy")
        assertEquals(6, np.callAttr("arange", 4).callAttr("sum").toInt())
    }

    /** Step 3: the NDK-built OCP loads and OCCT computes: a 10 x 20 x 30 box has volume 6000. */
    @Test fun ocpBoxVolume() {
        val py = Python.getInstance()
        val mk = py.getModule("OCP.BRepPrimAPI").get("BRepPrimAPI_MakeBox")!!.call(10.0, 20.0, 30.0)
        val shape = mk.callAttr("Shape")
        val props = py.getModule("OCP.GProp").get("GProp_GProps")!!.call()
        py.getModule("OCP.BRepGProp").get("BRepGProp")!!.callAttr("VolumeProperties_s", shape, props)
        assertEquals(6000.0, props.callAttr("Mass").toDouble(), 1e-6)
    }

    /** Step 4: CadQuery itself, on the NDK-built OCP, with the stand-ins for vtk, numba, casadi and nlopt. */
    @Test fun cadqueryBox() {
        val py = Python.getInstance()
        py.getModule("lazycad_shim").callAttr("install")
        val cq = py.getModule("cadquery")
        val box = cq.get("Workplane")!!.call("XY").callAttr("box", 10.0, 20.0, 30.0)
        assertEquals(6000.0, box.callAttr("val").callAttr("Volume").toDouble(), 1e-6)
        // a boolean cut with a hole: 6000 - pi * 2^2 * 30
        val cut = box.callAttr("faces", ">Z").callAttr("workplane").callAttr("hole", 4.0)
        assertEquals(6000.0 - Math.PI * 4.0 * 30.0, cut.callAttr("val").callAttr("Volume").toDouble(), 1e-3)
    }

    /**
     * Step 5: the unchanged `soma build` on the phone. The expected numbers come from building the same model.py with the
     * desktop environment (cadquery-ocp 7.9.3.1.1): parts, volumes, bounding boxes, GLB size and tolerance.
     */
    @Test fun somaBuildMatchesDesktop() {
        val py = Python.getInstance()
        py.getModule("lazycad_shim").callAttr("install")
        py.getModule("os").get("environ")!!.callAttr("__setitem__", "SOMA_BUILD_WORKERS", "0") // no worker processes
        val project = java.io.File(InstrumentationRegistry.getInstrumentation().targetContext.cacheDir, "spike-build").apply {
            deleteRecursively(); mkdirs()
        }
        java.io.File(project, "model.py").writeText(
            """
            import cadquery as cq
            from soma import add_part

            # A mounting plate with four holes, and a chamfered post on top of it
            plate = (cq.Workplane("XY").box(60, 40, 8).edges("|Z").fillet(4)
                     .faces(">Z").workplane().rect(40, 20, forConstruction=True).vertices().hole(5))
            post = (cq.Workplane("XY").workplane(offset=8).circle(6).extrude(25)
                    .faces(">Z").edges().chamfer(1))
            add_part("Plate", plate)
            add_part("Post", post)
            """.trimIndent() + "\n")

        val t0 = System.nanoTime()
        val res = py.getModule("soma.build").callAttr("run_build", project.absolutePath, false)
        val seconds = (System.nanoTime() - t0) / 1e9
        val json = org.json.JSONObject(py.getModule("json").callAttr("dumps", res).toString())
        android.util.Log.i("SomaSpike", "run_build took $seconds s: $json")

        assertEquals("ok", json.getString("status"))
        val names = (0 until json.getJSONArray("parts").length()).map { json.getJSONArray("parts").getJSONObject(it).getString("name") }
        assertEquals(listOf("Plate", "Post"), names)

        val glb = java.io.File(project, ".soma/model.glb")
        assertTrue(glb.length() > 1000)
        assertEquals("glTF", String(glb.readBytes().copyOf(4)))
        assertTrue("STEP written", java.io.File(project, "output/model.step").length() > 1000)

        val map = org.json.JSONObject(java.io.File(project, ".soma/model.map.json").readText())
        val parts = map.getJSONArray("parts")
        assertEquals(18461.805, parts.getJSONObject(0).getDouble("volume"), 0.01)
        assertEquals(2809.631, parts.getJSONObject(1).getDouble("volume"), 0.01)
        val bb = parts.getJSONObject(1).getJSONArray("bbox")
        assertEquals(33.0, bb.getJSONArray(1).getDouble(2), 1e-6)
        // desktop: glb_bytes 62020, tolerance 0.029; meshing is the same code, allow a little numeric drift
        assertEquals(62020.0, json.getDouble("glb_bytes"), 62020 * 0.02)
        assertEquals(0.029, json.getDouble("tolerance"), 0.002)
    }

    /** The report behind the Settings button, exactly as the phone shows it. */
    @Test fun settingsButtonReport() {
        val report = app.soma.mobile.spike.OnDeviceSpike.run(InstrumentationRegistry.getInstrumentation().targetContext)
        android.util.Log.i("SomaSpike", "REPORT\n$report")
        assertTrue(report, !report.contains("FAILED"))
        assertTrue(report, report.contains("match the desktop"))
    }

    /** About 40 CadQuery features; one logcat line each, diffed against the desktop run by hand (see lazycad_smoke.py). */
    @Test fun cadqueryFeatureSweep() {
        val py = Python.getInstance()
        py.getModule("lazycad_shim").callAttr("install")
        val tmp = java.io.File(InstrumentationRegistry.getInstrumentation().targetContext.cacheDir, "smoke").apply { deleteRecursively(); mkdirs() }
        val lines = py.getModule("lazycad_smoke").callAttr("lines", tmp.absolutePath).asList().map { it.toString() }
        lines.forEach { android.util.Log.i("SomaSmoke", it) }
        assertTrue(lines.size > 25)
    }

    @Test fun casadiSolves() {
        val py = Python.getInstance()
        py.getModule("lazycad_shim").callAttr("install")
        val lines = py.getModule("lazycad_casadi_check").callAttr("run").asList().map { it.toString() }
        lines.forEach { android.util.Log.i("SomaCasadi", it) }
        assertEquals(
            listOf("ldl_solve=[0.090909, 0.636364]", "nlpsol_sqpmethod=[0.0, 1.0]", "opti_sqpmethod=[0.0, 1.0]"), lines,
        )
    }

    @Test fun somaImportsWithoutCadquery() {
        val soma = Python.getInstance().getModule("soma")
        assertTrue(soma.get("__version__").toString().isNotEmpty())
    }
}
