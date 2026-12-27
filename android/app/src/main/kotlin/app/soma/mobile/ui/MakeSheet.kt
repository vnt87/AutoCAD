package app.soma.mobile.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Error
import androidx.compose.material.icons.filled.Help
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.BuildPlan
import app.soma.mobile.ai.MakePart
import app.soma.mobile.ai.ModelCheck
import app.soma.mobile.ai.PlanStep
import app.soma.mobile.ai.Stability
import app.soma.mobile.ai.StressResult
import app.soma.mobile.ai.StressTest
import app.soma.mobile.viewer.ViewerController
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import java.io.File
import java.util.Locale

/**
 * What the 3D view can ask the server about the model on screen. [features] is what this server knows: a tool it does not
 * have is not offered. The names of files are in the models folder, where the viewer page can fetch them.
 */
class ModelTools(
    val features: Set<String>,
    val stress: suspend (StressTest) -> Pair<StressResult, String>,
    val stability: suspend () -> Stability,
    val plan: suspend () -> BuildPlan,
    val planPdf: suspend (BuildPlan) -> File,
    val scene: suspend () -> String,
)

private enum class MakeTab(val label: String) { Parts("Parts"), Buy("Buy"), Steps("Steps"), Checks("Checks") }

/** How to make it: the parts, what to buy, the steps with their parts in 3D, and what the model promises. [model] is the build on screen. */
@Composable
fun MakeSheet(tools: ModelTools, controller: ViewerController, model: String?, checks: List<ModelCheck>, onClose: () -> Unit) {
    val scope = rememberCoroutineScope()
    val context = LocalContext.current
    val planned = "plan" in tools.features
    var tab by remember { mutableStateOf(if (planned) MakeTab.Parts else MakeTab.Checks) }
    var plan by remember(model) { mutableStateOf<BuildPlan?>(null) }
    var step by remember(model) { mutableIntStateOf(0) }
    var error by remember(model) { mutableStateOf<String?>(null) }
    var retry by remember { mutableIntStateOf(0) }
    var saving by remember { mutableStateOf(false) }

    LaunchedEffect(model, retry) {
        if (!planned) return@LaunchedEffect
        error = null
        try { plan = tools.plan() } catch (e: CancellationException) { throw e } catch (e: Exception) { error = e.message ?: "The plan could not be made." }
    }
    LaunchedEffect(tab, step, plan) {
        val p = plan
        if (tab == MakeTab.Steps && p != null && step in p.steps.indices) p.at(step).let { (show, now) -> controller.planStep(show, now) } else controller.planEnd()
    }
    DisposableEffect(Unit) { onDispose { controller.planEnd() } }

    Sheet("Make it", Icons.Default.Build, onClose) {
        Chips { for (t in MakeTab.entries) if (if (t == MakeTab.Checks) checks.isNotEmpty() else planned) ChoiceChip(t.label, tab == t) { tab = t } }
        val maxHeight = (LocalConfiguration.current.screenHeightDp * 0.38f).dp
        Column(Modifier.heightIn(max = maxHeight).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            val p = plan
            when {
                tab == MakeTab.Checks -> ChecksList(checks)
                error != null -> {
                    Text(error.orEmpty(), color = Palette.Red, fontSize = 13.sp)
                    SecondaryButton("Try again", { retry++ })
                }
                p == null -> {
                    LinearProgressIndicator(Modifier.fillMaxWidth(), color = Palette.Accent, trackColor = Palette.Surface2)
                    Text("Working out the plan on the server ...", fontSize = 13.sp, color = Palette.Text2)
                }
                tab == MakeTab.Parts -> if (p.make.isEmpty()) Hint("There is nothing to make.") else p.make.forEach { Item("${it.qty} \u00d7 ${it.name}", partLine(it), it.note) }
                tab == MakeTab.Buy ->
                    if (p.buy.isEmpty()) Hint("Nothing to buy is known. Screws and nuts of the model are listed here by themselves.")
                    else p.buy.forEach { Item("${it.qty} \u00d7 ${it.name}", null, it.note) }
                else -> StepView(p, step) { step = it }
            }
        }
        val p = plan
        if (p != null && tab != MakeTab.Checks) SecondaryButton(if (saving) "Making the PDF ..." else "Share the plan as PDF", {
            saving = true
            scope.launch {
                try { share(context, tools.planPdf(p)) } catch (e: CancellationException) { throw e } catch (e: Exception) { error = e.message ?: "The PDF could not be made." } finally { saving = false }
            }
        }, Modifier.fillMaxWidth(), enabled = !saving)
    }
}

@Composable
private fun Hint(text: String) = Text(text, fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp)

@Composable
private fun Item(title: String, line: String?, note: String?) = Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
    Text(title, fontSize = 15.sp, fontWeight = FontWeight.Medium)
    if (line != null) Text(line, fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp)
    if (note != null) Text(note, fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp)
}

@Composable
private fun StepView(p: BuildPlan, i: Int, onStep: (Int) -> Unit) {
    if (p.steps.isEmpty()) return Hint("There are no steps: the model is one part.")
    val s = p.steps[i.coerceIn(p.steps.indices)]
    Text("Step ${i + 1} of ${p.steps.size}", fontSize = 12.sp, color = Palette.Text2)
    Text(s.title ?: stepTitle(s), fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
    if (s.text.isNotEmpty()) Text(s.text, fontSize = 14.sp, lineHeight = 19.sp)
    if (s.tools.isNotEmpty()) Hint("Tools: ${s.tools.joinToString(", ")}")
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        SecondaryButton("Back", { onStep(i - 1) }, Modifier.weight(1f), enabled = i > 0)
        PrimaryButton("Next", { onStep(i + 1) }, Modifier.weight(1f), enabled = i < p.steps.size - 1)
    }
    if (!p.ownSteps) Hint("This order is a suggestion from what touches what.")
}

/** What the model promises, measured on the finished shape. A check that fails does not stop anything. */
@Composable
fun ChecksList(checks: List<ModelCheck>) {
    for (c in checks) Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        val (icon, color, word) = when (c.status) {
            "passed" -> Triple(Icons.Default.CheckCircle, Palette.Green, "Holds")
            "failed" -> Triple(Icons.Default.Error, Palette.Red, "Does not hold")
            else -> Triple(Icons.Default.Help, Palette.Yellow, "Could not be measured")
        }
        Icon(icon, word, Modifier.padding(top = 1.dp), tint = color)
        Column {
            Text(c.message, fontSize = 14.sp, lineHeight = 18.sp)
            if (c.required.isNotEmpty()) Text("Asked for: ${c.required}", fontSize = 12.sp, color = Palette.Text2)
        }
    }
}

private val HOW = mapOf("print" to "3D print", "laser" to "Laser cut", "cut" to "Cut to size", "mill" to "Mill", "turn" to "Turn on a lathe", "bend" to "Bend")

internal fun partLine(m: MakePart): String = listOfNotNull(
    (HOW[m.how] ?: "Make by hand") + if (m.suggested) " (suggested)" else "",
    m.size.joinToString(" \u00d7 ") { String.format(Locale.US, "%.1f", it).removeSuffix(".0") } + " mm",
    m.material,
    m.grams?.takeIf { it >= 0.5 }?.let { "about ${Math.round(it)} g" },
).joinToString(" \u00b7 ")

/** A step nobody has written says what goes where, in the words of the desktop app (plan_panel.rs). */
internal fun stepTitle(s: PlanStep): String {
    fun names(l: List<String>) = if (l.size > 3) l.take(3).joinToString(", ") + " and ${l.size - 3} more" else l.joinToString(", ")
    return when {
        s.kind == "base" -> "Start with ${names(s.parts)}"
        s.kind == "fasten" -> "Fasten with ${names(s.parts)}"
        s.kind == "add" && s.onto.isNotEmpty() -> "Add ${names(s.parts)} to ${names(s.onto)}"
        else -> "Place ${names(s.parts)}"
    }
}
