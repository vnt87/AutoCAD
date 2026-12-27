package app.soma.mobile.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.FitnessCenter
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.Stability
import app.soma.mobile.ai.StressResult
import app.soma.mobile.ai.StressTest
import app.soma.mobile.viewer.ViewerController
import app.soma.mobile.viewer.ViewerEvent
import app.soma.mobile.viewer.ViewerUrls
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.util.Locale

/**
 * The stress test by tapping, and "Does it stand?". The faces come from taps in the 3D view ([ViewerEvent.Picked]), the server
 * runs the analysis, the view then shows the colored model. [model] is the build on screen: with another one the faces are gone.
 */
@Composable
fun StressSheet(tools: ModelTools, controller: ViewerController, model: String?, onClose: () -> Unit) {
    val scope = rememberCoroutineScope()
    val keyboard = LocalSoftwareKeyboardController.current
    var test by remember(model) { mutableStateOf(StressTest()) }
    var amount by remember { mutableStateOf("1") }
    var picking by remember(model) { mutableStateOf<String?>("hold") }
    // first the faces, with a small sheet: they have to be hit with a finger. Then the load
    var loading by remember(model) { mutableStateOf(false) }
    var result by remember(model) { mutableStateOf<StressResult?>(null) }
    var standing by remember(model) { mutableStateOf<Stability?>(null) }
    var fields by remember { mutableStateOf<Pair<String, List<String>>>("value" to emptyList()) }
    var working by remember { mutableStateOf<String?>(null) }
    var details by remember { mutableStateOf(false) }
    var error by remember(model) { mutableStateOf<String?>(null) }

    LaunchedEffect(model) { controller.stressClear(); controller.stressPick("hold") }
    LaunchedEffect(Unit) {
        controller.events.collect { e ->
            when (e) {
                is ViewerEvent.Picked -> if (working == null) {
                    test = test.tapped(e.what, e.face)
                    standing = null
                    controller.stressMarks(test)
                }
                is ViewerEvent.ResultShown -> fields = e.field to e.fields
                else -> Unit
            }
        }
    }

    // each stage needs another height: the model should fill what is left
    LaunchedEffect(loading, result != null, working != null) { delay(350); controller.fit() }

    fun pick(what: String?) { picking = what; controller.stressPick(what) }
    fun change(t: StressTest) { test = t; if (t.hold.isNotEmpty() || t.load.isNotEmpty()) controller.stressMarks(t) }
    fun work(text: String, block: suspend () -> Unit) {
        if (working != null) return
        keyboard?.hide()
        working = text
        error = null
        pick(null)
        scope.launch {
            try { block() } catch (e: CancellationException) { throw e } catch (e: Exception) { error = e.message ?: "This did not work." } finally { working = null }
            // back to choosing faces: a tap that does nothing looks broken
            if (!loading) pick("hold")
        }
    }

    Sheet("Stress test", Icons.Default.FitnessCenter, onClose) {
        val done = result
        // the model stays in view: the sheet takes up to 45 percent of the screen and scrolls inside
        val maxHeight = (LocalConfiguration.current.screenHeightDp * 0.45f).dp
        Column(Modifier.heightIn(max = maxHeight).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            working?.let {
                LinearProgressIndicator(Modifier.fillMaxWidth(), color = Palette.Accent, trackColor = Palette.Surface2)
                Text(it, fontSize = 13.sp, color = Palette.Text2)
            }
            error?.let { Text(it, fontSize = 13.sp, color = Palette.Red) }
            if (working != null) Unit // the form has nothing to say now, and the model gets its place
            else if (done != null) {
                StressVerdict(done)
                Chips {
                    listOf("value" to "Safety", "stress" to "Stress", "disp" to "Movement").filter { it.first in fields.second }
                        .forEach { (id, label) -> ChoiceChip(label, fields.first == id) { controller.resultField(id) } }
                }
                Text("${colorsText(fields.first)} The bending is drawn larger than it is. $ESTIMATE", fontSize = 12.sp, color = Palette.Text2, lineHeight = 16.sp)
                val notes = plainNotes(done.notes)
                if (notes.isNotEmpty()) Text(
                    if (details) "Hide the notes" else "Notes on this result (${notes.size})",
                    Modifier.clickable { details = !details }.padding(vertical = 6.dp), fontSize = 13.sp, fontWeight = FontWeight.Medium, color = Palette.Accent,
                )
                if (details) for (n in notes) Text(n, fontSize = 12.sp, color = Palette.Text2, lineHeight = 16.sp)
                PrimaryButton("Change the test", { result = null; controller.hideResult(); controller.stressMarks(test) }, Modifier.fillMaxWidth())
            } else if (!loading) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    ChoiceChip("Held: ${faces(test.hold.size)}", picking == "hold") { pick("hold") }
                    ChoiceChip("Loaded: ${faces(test.load.size)}", picking == "load") { pick("load") }
                }
                Text(
                    when (picking) {
                        "hold" -> "Tap the faces that hold the part: where it is screwed on, glued or stands. Tap again to take one back."
                        "load" -> "Tap the faces the load acts on."
                        else -> "Choose Held or Loaded to tap faces."
                    },
                    fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp,
                )
                standing?.let { StandingCard(it) }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SecondaryButton("Does it stand?", {
                        work("Working out whether it stands ...") {
                            controller.stressClear()
                            test = test.copy(hold = emptyList(), load = emptyList())
                            standing = tools.stability().also { controller.stability(it) }
                        }
                    }, Modifier.weight(1f), enabled = working == null)
                    PrimaryButton("Next", { loading = true; pick(null) }, Modifier.weight(1f), enabled = test.hold.isNotEmpty() && test.load.isNotEmpty() && working == null)
                }
            } else {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        amount, { amount = it.take(9) }, Modifier.width(110.dp), singleLine = true, colors = fieldColors(), label = { Text("Load") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal, imeAction = ImeAction.Done), keyboardActions = KeyboardActions(onDone = { keyboard?.hide() }),
                    )
                    for (u in listOf("kg", "N", "lb")) ChoiceChip(u, test.unit == u) { change(test.copy(unit = u)) }
                }
                Chips { for ((id, label) in listOf("down" to "Weight, down", "into" to "Pressing", "out" to "Pulling")) ChoiceChip(label, test.dir == id) { change(test.copy(dir = id)) } }
                Chips { for (m in StressTest.MATERIALS) ChoiceChip(m, test.material == m) { change(test.copy(material = m)) } }
                Chips { for (s in listOf(1.5, 2.0, 3.0, 5.0)) ChoiceChip("Safety ${short(s)}\u00d7", test.safety == s) { change(test.copy(safety = s)) } }
                val ready = test.copy(amount = number(amount) ?: 0.0)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SecondaryButton("Back", { loading = false; pick("hold") }, Modifier.weight(1f), enabled = working == null)
                    PrimaryButton("Run", {
                        work("Working out the stress on the server. This takes from a few seconds to a few minutes.") {
                            val (r, file) = tools.stress(ready)
                            controller.showResult(ViewerUrls.model(file))
                            result = r
                        }
                    }, Modifier.weight(1f), enabled = ready.ready && working == null)
                }
            }
        }
    }
}

private const val ESTIMATE = "An estimate: test for real before you rely on it."

@Composable
private fun StressVerdict(r: StressResult) {
    Text(stressVerdict(r), fontSize = 16.sp, fontWeight = FontWeight.SemiBold, color = if (r.holds) Palette.Green else Palette.Red)
    Text(stressDetails(r), fontSize = 13.sp, color = Palette.Text, lineHeight = 18.sp)
}

@Composable
private fun StandingCard(s: Stability) {
    Text(standingText(s), fontSize = 14.sp, lineHeight = 19.sp, color = when (s.status) { "falls" -> Palette.Red; "wobbly" -> Palette.Yellow; else -> Palette.Green })
}

@Composable
internal fun Chips(content: @Composable () -> Unit) = Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) { content() }

private fun faces(n: Int) = if (n == 1) "1 face" else "$n faces"
private fun short(v: Double) = if (v == Math.rint(v)) v.toLong().toString() else v.toString()

/** "1,5" is how much of the world types it. */
internal fun number(text: String): Double? = text.trim().replace(',', '.').toDoubleOrNull()?.takeIf { it.isFinite() }

private fun colorsText(field: String) = when (field) {
    "stress" -> "Red carries more than the material should."
    "disp" -> "Red moves the most."
    else -> "Red is too weak, grey has plenty of reserve."
}

/** The server's notes without the advice for people who edit the study: here nobody can. */
internal fun plainNotes(notes: List<String>) = notes.mapNotNull { n -> n.substringBefore("study.").let { if (it == n) n else it.substringBeforeLast(". ", "").ifEmpty { null }?.plus(".") } }

internal fun stressVerdict(r: StressResult): String = when {
    r.holds -> "It holds"
    r.lowest >= 1 -> "It holds, but with less safety than you asked for"
    else -> "It would break or bend for good"
}

internal fun stressDetails(r: StressResult): String {
    val factor = if (r.lowest >= 20) "more than 20" else String.format(Locale.US, "%.1f", r.lowest)
    return "Weakest at ${r.part}: safety factor $factor, you asked for ${short(r.wanted)}. " +
        String.format(Locale.US, if (r.bend < 0.1) "It moves by up to %.3f mm." else "It moves by up to %.1f mm.", r.bend)
}

/** The words of the desktop app (stress_panel.rs, `standing_text`). */
internal fun standingText(s: Stability): String {
    if (s.status == "falls") return "It falls over to the ${s.toward}: its center of mass is not above what it stands on."
    val first = if (s.status == "wobbly") "It stands, but only just." else "It stands."
    return first + String.format(
        Locale.US, " It tips to the %s when tilted more than %.0f\u00b0, or when something pushes at the top with %.1f N (%.0f g).",
        s.toward, s.tilt, s.push, s.push / 9.81 * 1000,
    )
}
