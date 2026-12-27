package app.soma.mobile

import androidx.compose.material3.Surface
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.performSemanticsAction
import androidx.test.platform.app.InstrumentationRegistry
import app.soma.mobile.ai.ParamOption
import app.soma.mobile.ai.ParamSpec
import app.soma.mobile.ui.LazyCadTheme
import app.soma.mobile.ui.Palette
import app.soma.mobile.ui.ParamsSheet
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import java.io.File

/** The Parameters sheet on a real screen: what it shows, and what it sends when a control changes. */
class ParamsSheetTest {
    @get:Rule val rule = createComposeRule()

    private val specs = listOf(
        ParamSpec("WIDTH", "Width", "number", 40.0, 40.0, 20.0, 80.0, 0.5, "mm", "Body"),
        ParamSpec("TEETH", "Teeth", "int", 18, 18, 12.0, 30.0, 1.0, null, "Body", "How many teeth the gear has."),
        ParamSpec("LID", "Lid", "bool", true, true),
        ParamSpec("BEARING", "Bearing", "choice", "sleeve", "sleeve", options = listOf(ParamOption("sleeve", "Sleeve"), ParamOption("ball", "Ball"))),
        ParamSpec("NOTE", "Note", "text", "hi", "hi"),
    )

    private fun show(sent: MutableList<Map<String, Any>>, busy: Boolean = false, error: String? = null) = rule.setContent {
        LazyCadTheme { Surface(color = Palette.Bg, contentColor = Palette.Text) { ParamsSheet(specs, emptyMap(), busy, error, { sent += it }, {}, {}) } }
    }

    @Test fun showsEveryParameterWithItsValue() {
        show(mutableListOf())
        shot("params-sheet")
        for (label in listOf("Width", "Teeth", "Lid", "Bearing")) rule.onNodeWithText(label).assertIsDisplayed()
        rule.onNodeWithText("40 mm").assertIsDisplayed()
        rule.onNodeWithText("18").assertIsDisplayed()
        rule.onNodeWithText("BODY").assertIsDisplayed()
        rule.onNodeWithText("How many teeth the gear has.").assertIsDisplayed()
        rule.onNodeWithText("Note").performScrollTo().assertIsDisplayed()   // the list scrolls: the last row is below the fold
    }

    @Test fun aChoiceSendsTheWholeSetOfValues() {
        val sent = mutableListOf<Map<String, Any>>()
        show(sent)
        rule.onNodeWithText("Ball").performClick()
        assertEquals(1, sent.size)
        assertEquals("ball", sent[0]["BEARING"])
        assertEquals(40.0, sent[0]["WIDTH"])   // untouched values travel along: the build gets the full set
        assertEquals(18, sent[0]["TEETH"])
    }

    @Test fun aSliderSendsAValueOnItsStepGrid() {
        val sent = mutableListOf<Map<String, Any>>()
        show(sent)
        val sliders = rule.onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsActions.SetProgress))
        sliders[0].performSemanticsAction(SemanticsActions.SetProgress) { it(52.3f) }   // Width: 20 to 80, step 0.5
        rule.waitForIdle()
        assertTrue("a change was sent: $sent", sent.isNotEmpty())
        assertEquals(52.5, sent.last()["WIDTH"] as Double, 0.0001)
        sliders[1].performSemanticsAction(SemanticsActions.SetProgress) { it(21.4f) }   // Teeth: a whole number
        rule.waitForIdle()
        assertEquals(21, sent.last()["TEETH"])
    }

    @Test fun aSwitchSendsTheNewState() {
        val sent = mutableListOf<Map<String, Any>>()
        show(sent)
        rule.onNode(SemanticsMatcher.keyIsDefined(SemanticsProperties.ToggleableState)).performClick()
        assertEquals(false, sent.single()["LID"])
    }

    @Test fun resetSendsNoValuesSoTheCodeDefaultsApply() {
        val sent = mutableListOf<Map<String, Any>>()
        show(sent)
        rule.onNodeWithText("Reset to defaults").performClick()
        assertEquals(listOf(emptyMap<String, Any>()), sent)
    }

    @Test fun showsAFailedRebuild() {
        show(mutableListOf(), busy = true, error = "ValueError: wall too thick (model.py:12)")
        rule.onNodeWithText("ValueError: wall too thick (model.py:12)").assertIsDisplayed()
        shot("params-sheet-error")
    }

    /** Saves a picture of the sheet to the app's cache, to look at it (adb pull). */
    private fun shot(name: String) {
        val bmp = rule.onRoot().captureToImage().asAndroidBitmap()
        val out = File(InstrumentationRegistry.getInstrumentation().targetContext.cacheDir, "$name.png")
        out.outputStream().use { bmp.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
    }
}
