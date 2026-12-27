package app.soma.mobile.ai

import app.soma.mobile.data.Design
import app.soma.mobile.data.DesignJson
import app.soma.mobile.ui.ownPrinter
import app.soma.mobile.ui.partLine
import app.soma.mobile.ui.plainNotes
import app.soma.mobile.ui.standingText
import app.soma.mobile.ui.stepTitle
import app.soma.mobile.ui.stressDetails
import app.soma.mobile.ui.stressVerdict
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test

/** The answers are what python/soma/server.py really sent for the reference models. */
class ToolClientTest {
    private fun face(id: Int, part: String = "0:Bar") = Face("Bar", part, id, 100.0, listOf(id.toDouble(), 0.0, 0.0), listOf(1.0, 0.0, 0.0))

    @Test fun `a tapped face is taken, given back, and never held and loaded at once`() {
        var t = StressTest().tapped("hold", face(1)).tapped("hold", face(2)).tapped("load", face(3))
        assertEquals(listOf(1, 2), t.hold.map { it.id })
        assertTrue(t.ready)
        t = t.tapped("load", face(2))
        assertEquals(listOf(1) to listOf(3, 2), t.hold.map { it.id } to t.load.map { it.id })
        t = t.tapped("hold", face(1))
        assertFalse(t.ready)                              // nothing holds it any more
        t = t.tapped("hold", face(3, "1:Other"))          // the same number on another part is another face
        assertEquals(2, t.load.size)
    }

    @Test fun `the test goes to the server with everything stressform wants`() {
        val o = StressTest(listOf(face(1)), listOf(face(2)), 2.5, "lb", "out", "PETG", 3.0).toJson()
        assertEquals(setOf("hold", "load", "amount", "unit", "dir", "material", "safety"), o.keys().asSequence().toSet())
        assertEquals("Bar", o.getJSONArray("load").getJSONObject(0).getString("part"))
        assertEquals(2.0, o.getJSONArray("load").getJSONObject(0).getJSONArray("point").getDouble(0), 0.0)
    }

    @Test fun `a stress result says whether it holds`() {
        val r = ToolClient.parseStress(JSONObject("""{"threshold":2.0,"notes":["Bar: look here"],"fem":{"maxDisp":2.238},
            "parts":[{"name":"Bar","min":1.6776,"stress":{"value":11.922}},{"name":"Pin","min":8.0,"stress":{"value":3.0}}]}"""))
        assertEquals("Bar", r.part)
        assertFalse(r.holds)
        assertEquals("It holds, but with less safety than you asked for", stressVerdict(r))
        assertEquals("Weakest at Bar: safety factor 1.7, you asked for 2. It moves by up to 2.2 mm.", stressDetails(r))
        assertEquals("It would break or bend for good", stressVerdict(r.copy(lowest = 0.4)))
        assertEquals("It holds", stressVerdict(r.copy(lowest = 2.0)))
        // no advice about code: nobody edits a study on the phone
        assertEquals(
            listOf("Touching parts are bonded (glued) where they touch.", "Bar: look here"),
            plainNotes(listOf("Touching parts are bonded (glued) where they touch. If a part only rests on another, add study.contact(\"A\", \"B\").", "Bar: look here", "Use study.fix() more.")),
        )
    }

    @Test fun `links keep the address of the server they are on`() {
        val o = JSONObject("""{"shares":[{"id":"JWxFG0UHFkhrS0ZP3pppCQ","title":"Shelf","time":1},{"id":"Vb6AhTcprFiG8XdpqpHLRA","title":"","time":2}]}""")
        assertEquals(
            listOf(ShareLink("JWxFG0UHFkhrS0ZP3pppCQ", "Shelf", "https://cad.example/s/JWxFG0UHFkhrS0ZP3pppCQ"), ShareLink("Vb6AhTcprFiG8XdpqpHLRA", "Model", "https://cad.example/s/Vb6AhTcprFiG8XdpqpHLRA")),
            ToolClient.parseLinks(o, "https://cad.example"),
        )
        assertTrue(ToolClient.parseLinks(JSONObject("{}"), "x").isEmpty())
    }

    @Test fun `stability in words`() {
        val s = ToolClient.parseStability(JSONObject("""{"status":"stands","tilt":56.25,"toward":"front","push":0.301,"floor":0,"com":[0,0,16.7],"footprint":[[-40,-21]]}"""))
        assertEquals("It stands. It tips to the front when tilted more than 56\u00b0, or when something pushes at the top with 0.3 N (31 g).", standingText(s))
        assertTrue(standingText(s.copy(status = "falls")).startsWith("It falls over to the front"))
    }

    @Test fun `a plan with parts, purchases and the steps in 3D`() {
        val p = ToolClient.parsePlan("abc", JSONObject("""{"own_steps":false,
            "make":[{"name":"Lid","qty":2,"size":[80.0,50.0,6.5],"how":"print","suggested":true,"material":null,"note":null,"grams":12.2}],
            "buy":[{"name":"Glue","qty":1.5,"note":null},{"name":"M3 x 8","qty":4,"note":"steel"}],
            "steps":[{"kind":"base","parts":["Body"],"onto":[],"title":null,"text":"","tools":[]},{"kind":"add","parts":["Lid"],"onto":["Body"],"title":null,"text":"","tools":[]},
              {"kind":"own","parts":[],"onto":[],"title":"Let it dry","text":"An hour.","tools":["2 clamps"]}]}"""))
        assertEquals("3D print (suggested) \u00b7 80 \u00d7 50 \u00d7 6.5 mm \u00b7 about 12 g", partLine(p.make[0])) // no "null" for the material
        assertNull(p.make[0].note)
        assertEquals(listOf("1.5", "4"), p.buy.map { it.qty })
        assertEquals("Start with Body", stepTitle(p.steps[0]))
        assertEquals("Add Lid to Body", stepTitle(p.steps[1]))
        assertEquals("Let it dry", p.steps[2].title)
        assertEquals(listOf("Body", "Lid") to listOf("Lid"), p.at(1))
        assertEquals("Place A, B, C and 2 more", stepTitle(p.steps[0].copy(kind = "", parts = listOf("A", "B", "C", "D", "E"))))
    }

    @Test fun `a tool that fails gives the server's reason`() {
        try { ToolClient.answer("""{"ok":false,"error":{"kind":"Failed","message":"The model does not build: nope"}}"""); fail("expected a BuildException") }
        catch (e: BuildException) { assertEquals("The model does not build: nope", e.message) }
        try { ToolClient.answer("<html>"); fail("expected a BuildException") } catch (_: BuildException) {}
    }

    @Test fun `checks survive saving the design, and older designs have none`() {
        val checks = ModelCheck.parse(JSONArray("""[{"kind":"min_wall","status":"failed","required":"at least 3 mm","message":"The thinnest wall of Body is 2.00 mm."},{"kind":"size","status":"invalid","required":null,"message":"There is no part X."}]"""))
        assertEquals(listOf(false, false), checks.map { it.passed })
        assertEquals("", checks[1].required)
        val d = Design("id", "Box", 1L, checks = checks)
        assertEquals(checks, DesignJson.parse(JSONObject(DesignJson.toJson(d, local = false).toString())).checks)
        assertEquals(emptyList<ModelCheck>(), DesignJson.parse(JSONObject("""{"id":"x"}""")).checks)
    }

    @Test fun `a printer of one's own`() {
        assertEquals(PrinterProfile("My printer", listOf(220.0, 220.0, 250.5), 0.4), ownPrinter(listOf("220", " 220", "250,5", "0.4")))
        for (bad in listOf(listOf("", "220", "250", "0.4"), listOf("10", "220", "250", "0.4"), listOf("220", "220", "250", "4"))) assertNull(ownPrinter(bad))
        val p = PrinterProfile("X", listOf(1.0, 2.0, 3.0), 0.6)
        assertEquals(p, PrinterProfile.parse(JSONObject(p.toJson().toString())))
    }
}
