package app.soma.mobile.ai

import app.soma.mobile.data.Design
import app.soma.mobile.data.DesignJson
import app.soma.mobile.ui.numberText
import app.soma.mobile.ui.same
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

/** What the server's `params` list looks like (python/soma/params.py `export`), with a few entries the sheet cannot show. */
private val SERVER_PARAMS = """[
  {"name":"WIDTH","label":"Width","kind":"number","value":42.5,"default":40.0,"min":20.0,"max":80.0,"step":0.5,"unit":"mm","options":null,"group":"Body","help":null,"file":"model.py","line":3,"source":"user"},
  {"name":"TEETH","label":"Teeth","kind":"int","value":18,"default":18,"min":12,"max":30,"step":1,"unit":null,"options":null,"group":null,"help":"How many.","file":"model.py","line":4,"source":"code"},
  {"name":"LID","label":"Lid","kind":"bool","value":true,"default":true,"min":null,"max":null,"step":null,"unit":null,"options":null,"group":null,"help":null,"file":"model.py","line":5,"source":"code"},
  {"name":"BEARING","label":"Bearing","kind":"choice","value":"sleeve","default":"sleeve","options":[{"value":"sleeve","label":"sleeve"},{"value":"ball","label":"Ball"}],"group":null,"file":"model.py","line":6,"source":"code"},
  {"name":"NOTE","label":"Note","kind":"text","value":"hi","default":"hi","file":"model.py","line":7,"source":"code"},
  {"name":"BROKEN","kind":"choice","value":"a","default":"a","options":[],"file":"model.py","line":8},
  {"kind":"number","value":1.0},
  {"name":"ODD","kind":"matrix","value":1},
  "not an object"
]"""

class ParamsTest {
    @Test fun `the server's list becomes one spec per control and drops what cannot be shown`() {
        val specs = Params.parse(JSONArray(SERVER_PARAMS))
        assertEquals(listOf("WIDTH", "TEETH", "LID", "BEARING", "NOTE"), specs.map { it.name })
        val w = specs[0]
        assertEquals("number", w.kind)
        assertEquals(42.5, w.value as Double, 0.0)
        assertEquals(40.0, w.default as Double, 0.0)
        assertEquals(20.0, w.min!!, 0.0)
        assertEquals(0.5, w.step!!, 0.0)
        assertEquals("mm", w.unit)
        assertEquals("Body", w.group)
        assertNull(specs[1].unit)
        assertEquals("How many.", specs[1].help)
        assertEquals(listOf("sleeve", "Ball"), specs[3].options.map { it.label })
        assertEquals("ball", specs[3].options[1].value)
    }

    @Test fun `no list means no sliders`() {
        assertTrue(Params.parse(null).isEmpty())
        assertTrue(Params.parse(JSONArray("[]")).isEmpty())
    }

    @Test fun `the values go to the build as the parameters file the library reads`() {
        val file = JSONObject(Params.valuesFile(mapOf("WIDTH" to 42.5, "TEETH" to 20, "LID" to false, "NOTE" to "x")))
        val v = file.getJSONObject("values")
        assertEquals(42.5, v.getDouble("WIDTH"), 0.0)
        assertEquals(20, v.getInt("TEETH"))
        assertFalse(v.getBoolean("LID"))
        assertEquals("x", v.getString("NOTE"))
    }

    @Test fun `saved values survive the design file and keep their types`() {
        val specs = Params.parse(JSONArray(SERVER_PARAMS))
        val values = mapOf<String, Any>("WIDTH" to 42.5, "TEETH" to 20, "LID" to false, "BEARING" to "ball")
        val design = Design("d1", "Gear", 1L, params = specs, paramValues = values)
        for (local in listOf(true, false)) {  // the cloud copy keeps the sliders too: another phone opens the same design
            val back = DesignJson.parse(DesignJson.toJson(design, local))
            assertEquals(specs.map { it.name }, back.params.map { it.name })
            assertEquals(42.5, back.paramValues["WIDTH"] as Double, 0.0)
            assertEquals(20, (back.paramValues["TEETH"] as Number).toInt())
            assertEquals(false, back.paramValues["LID"])
            assertEquals("ball", back.paramValues["BEARING"])
            assertEquals(listOf("sleeve", "ball"), back.params[3].options.map { it.value })
        }
    }

    @Test fun `a design saved before the sliders existed opens with none`() {
        val back = DesignJson.parse(JSONObject("""{"id":"old","title":"Old","updated":5,"code":null,"parts":[],"ask":[],"turns":[]}"""))
        assertTrue(back.params.isEmpty())
        assertTrue(back.paramValues.isEmpty())
    }

    @Test fun `a build and a finished job both carry the sliders`() {
        val build = BuildClient.parse("""{"ok":true,"id":"abc","parts":[{"name":"Box"}],"warnings":[],"params":$SERVER_PARAMS}""") as BuildResult.Ok
        assertEquals(5, build.params.size)
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"done","outcome":{"kind":"built","summary":"s","code":"c","buildId":"abc","parts":["Box"],"warnings":[],"params":$SERVER_PARAMS}}"""))
        assertEquals(5, (st.outcome as JobOutcome.Built).params.size)
        // an older server sends no list
        val old = BuildClient.parse("""{"ok":true,"id":"abc","parts":[],"warnings":[]}""") as BuildResult.Ok
        assertTrue(old.params.isEmpty())
    }

    @Test fun `numbers read well on the sheet`() {
        assertEquals("40 mm", numberText(40.0, "mm"))
        assertEquals("2.5 mm", numberText(2.5, "mm"))
        assertEquals("0.35", numberText(0.35, null))
        assertEquals("18", numberText(18.0, ""))
    }

    @Test fun `choices match by value, not by type`() {
        assertTrue(same(8, 8.0))
        assertTrue(same("ball", "ball"))
        assertFalse(same("ball", "sleeve"))
        assertFalse(same(true, 1))
    }
}
