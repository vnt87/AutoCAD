package app.soma.mobile.ai

import app.soma.mobile.ui.summary
import app.soma.mobile.ui.verdict
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test

/** What `POST /v1/print` answers (python/soma/printprep.py `report`). */
private val ANSWER = """{"ok":true,"id":"abc123","report":{
  "printer":{"name":"Bambu Lab A1 mini","bed":[180.0,180.0,180.0],"nozzle":0.4},"ok":false,"errors":1,"warnings":1,"grams":11.4,
  "issues":[
    {"severity":"error","part":"Bar","code":"too_big","message":"200.0 x 10.0 x 5.0 mm does not fit the bed.","value":200.0},
    {"severity":"warn","part":"Foil","code":"thin_wall","message":"Walls around 0.55 mm are thin.","value":0.55,"at":[-5.0,5.0,0.15]},
    {"severity":"warn","part":null,"code":"mesh","message":"mesh of 'X' is not closed."}
  ],
  "parts":[
    {"name":"Plate","size":[40.0,30.0,4.0],"turned":true,"position":[5.0,5.0],"fits":true},
    {"name":"Bar","size":[200.0,10.0,5.0],"turned":false,"position":[5.0,46.0],"fits":false}
  ]}}"""

class PrintClientTest {
    @Test fun `the report keeps the verdict, the problems and the parts`() {
        val (id, r) = PrintClient.parse(ANSWER)
        assertEquals("abc123", id)
        assertEquals("Bambu Lab A1 mini", r.printer)
        assertFalse(r.ok)
        assertEquals(1, r.errors)
        assertEquals(3, r.issues.size)
        assertTrue(r.issues[0].isError)
        assertEquals("Bar", r.issues[0].part)
        assertEquals(listOf(-5.0, 5.0, 0.15), r.issues[1].at)
        assertNull(r.issues[2].part)           // a note about the whole model
        assertNull(r.issues[2].at)
        assertEquals(listOf(40.0, 30.0, 4.0), r.parts[0].size)
        assertTrue(r.parts[0].turned)
        assertFalse(r.parts[1].fits)
        assertEquals(1, r.turned)
    }

    @Test fun `a model that does not build gives the server's reason`() {
        try {
            PrintClient.parse("""{"ok":false,"error":{"kind":"PrintFailed","message":"Cannot prepare the print, the model does not build: boom\nmore"}}""")
            fail("expected a BuildException")
        } catch (e: BuildException) {
            assertEquals("Cannot prepare the print, the model does not build: boom", e.message)
        }
    }

    @Test fun `the printer goes to the server as the profile it asks for`() {
        val j = PrinterProfile.A1_MINI.toJson()
        assertEquals("Bambu Lab A1 mini", j.getString("name"))
        assertEquals(3, j.getJSONArray("bed").length())
        assertEquals(180.0, j.getJSONArray("bed").getDouble(0), 0.0)
        assertEquals(0.4, j.getDouble("nozzle"), 0.0)
    }

    @Test fun `the verdict is plain about how bad it is`() {
        fun report(errors: Int, warnings: Int) = PrintReport("A1 mini", errors == 0, errors, warnings, emptyList(), emptyList())
        assertEquals("1 problem to fix before printing", verdict(report(1, 0)))
        assertEquals("2 problems to fix before printing", verdict(report(2, 5)))
        assertEquals("Printable, with 1 thing to look at", verdict(report(0, 1)))
        assertEquals("Ready for the A1 mini", verdict(report(0, 0)))
        assertEquals("Ready for your printer", verdict(report(0, 0).copy(printer = "My printer")))
    }

    @Test fun `the summary counts parts and turned parts`() {
        val (_, r) = PrintClient.parse(ANSWER)
        assertEquals("2 parts on one plate, 1 turned to print better, about 12 g of PLA. Estimates from the model's surface, not a slice.", summary(r))
        assertTrue(JSONObject(ANSWER).getJSONObject("report").getJSONArray("parts").length() == 2)
    }
}
