package app.soma.mobile

import androidx.compose.material3.Surface
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.test.platform.app.InstrumentationRegistry
import app.soma.mobile.ai.PrintIssue
import app.soma.mobile.ai.PrintPart
import app.soma.mobile.ai.PrintReport
import app.soma.mobile.ui.LazyCadTheme
import app.soma.mobile.ui.Palette
import app.soma.mobile.ui.PrintReportCard
import org.junit.Rule
import org.junit.Test
import java.io.File

/** The print check as the Export sheet shows it. */
class PrintReportCardTest {
    @get:Rule val rule = createComposeRule()

    private fun show(r: PrintReport) = rule.setContent { LazyCadTheme { Surface(color = Palette.Bg, contentColor = Palette.Text) { PrintReportCard(r) } } }

    @Test fun showsTheProblemsWithTheirParts() {
        show(PrintReport(
            "Bambu Lab A1 mini", false, 1, 1,
            listOf(
                PrintIssue("error", "Bar", "too_big", "200.0 x 10.0 x 5.0 mm does not fit the 180 x 180 x 180 mm bed of the Bambu Lab A1 mini. Split it into parts or scale it down."),
                PrintIssue("warn", "Foil", "thin_wall", "Walls around 0.55 mm are thin for a 0.4 mm nozzle (two lines need 0.8 mm). Thicken them if the part carries load."),
            ),
            listOf(PrintPart("Plate", listOf(40.0, 30.0, 4.0), true, true), PrintPart("Bar", listOf(200.0, 10.0, 5.0), false, false)),
        ))
        rule.onNodeWithText("1 problem to fix before printing").assertIsDisplayed()
        rule.onNodeWithText("Bar").assertIsDisplayed()
        rule.onNodeWithText("Foil").assertIsDisplayed()
        rule.onNodeWithText("2 parts on one plate, 1 turned to print better. Estimates from the model's surface, not a slice.").assertIsDisplayed()
        shot("print-report")
    }

    @Test fun saysReadyWhenThereIsNothingToFix() {
        show(PrintReport("Bambu Lab A1 mini", true, 0, 0, emptyList(), listOf(PrintPart("Cube", listOf(20.0, 20.0, 20.0), false, true))))
        rule.onNodeWithText("Ready for the Bambu Lab A1 mini").assertIsDisplayed()
    }

    private fun shot(name: String) {
        val bmp = rule.onRoot().captureToImage().asAndroidBitmap()
        val out = File(InstrumentationRegistry.getInstrumentation().targetContext.cacheDir, "$name.png")
        out.outputStream().use { bmp.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
    }
}
