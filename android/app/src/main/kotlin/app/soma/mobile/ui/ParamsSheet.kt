package app.soma.mobile.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.RestartAlt
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.ParamOption
import app.soma.mobile.ai.ParamSpec
import java.util.Locale
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * The model's `param()` values as controls: a slider for numbers, a switch, chips for a choice, a text field. A change is
 * sent as the full set of values ([onChange]) when the finger lifts; the screen then builds the model again.
 * [saved] are the values the last build used. [busy] and [error] describe the rebuild that a change started.
 */
@Composable
fun ParamsSheet(
    specs: List<ParamSpec>, saved: Map<String, Any>, busy: Boolean, error: String?,
    onChange: (Map<String, Any>) -> Unit, onDismissError: () -> Unit, onClose: () -> Unit,
) {
    // What the controls show. Keyed by the names, so a rebuild that returns the same parameters does not reset a drag in progress.
    val values = remember(specs.map { it.name }) { mutableStateMapOf<String, Any>().apply { specs.forEach { put(it.name, saved[it.name] ?: it.value) } } }
    fun commit() = onChange(values.toMap())

    Sheet("Parameters", Icons.Default.Tune, onClose) {
        if (busy) LinearProgressIndicator(Modifier.fillMaxWidth(), color = Palette.Accent, trackColor = Palette.Surface2)
        if (error != null) Text(error, Modifier.fillMaxWidth().clickable(onClick = onDismissError), color = Palette.Red, fontSize = 13.sp)
        // the list scrolls inside the sheet; it takes up to 45 percent of the screen, so the model stays in view
        val maxHeight = (LocalConfiguration.current.screenHeightDp * 0.45f).dp
        Column(Modifier.heightIn(max = maxHeight).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(16.dp)) {
            for ((group, members) in specs.groupBy { it.group }) {
                if (group != null) Text(group.uppercase(Locale.ROOT), color = Palette.Text2, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                for (p in members) {
                    val current = values[p.name] ?: p.value
                    when (p.kind) {
                        "number", "int" -> NumberRow(p, (current as? Number)?.toDouble() ?: 0.0, { values[p.name] = it }, ::commit)
                        "bool" -> BoolRow(p, current == true) { values[p.name] = it; commit() }
                        "choice" -> ChoiceRow(p, current) { values[p.name] = it; commit() }
                        else -> TextRow(p, current as? String ?: "") { values[p.name] = it; commit() }
                    }
                }
            }
        }
        SheetButton("Reset to defaults", Icons.Default.RestartAlt, Modifier.fillMaxWidth()) {
            specs.forEach { values[it.name] = it.default }
            onChange(emptyMap())
        }
    }
}

@Composable
private fun Label(p: ParamSpec, shown: String) {
    Column {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(p.label, Modifier.weight(1f), color = Palette.Text2, fontWeight = FontWeight.Medium)
            if (shown.isNotEmpty()) Text(shown, fontWeight = FontWeight.Medium)
        }
        p.help?.let { Text(it, color = Palette.Text2, fontSize = 12.sp) }
    }
}

@Composable
private fun NumberRow(p: ParamSpec, value: Double, onValue: (Any) -> Unit, onDone: () -> Unit) {
    val (lo, hi) = bounds(p)
    Column {
        Label(p, numberText(value, p.unit))
        Slider(
            value = value.toFloat().coerceIn(lo.toFloat(), hi.toFloat()),
            onValueChange = { onValue(snap(p, it.toDouble(), lo)) },
            onValueChangeFinished = onDone,
            valueRange = lo.toFloat()..hi.toFloat(),
            steps = steps(p, lo, hi),
            colors = sliderColors(),
        )
    }
}

@Composable
private fun BoolRow(p: ParamSpec, on: Boolean, onValue: (Boolean) -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) { Label(p, "") }
        Switch(
            on, onValue,
            colors = SwitchDefaults.colors(checkedThumbColor = Palette.Accent, checkedTrackColor = Palette.AccentBg, checkedBorderColor = Palette.Accent),
        )
    }
}

@Composable
private fun ChoiceRow(p: ParamSpec, current: Any, onValue: (Any) -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Label(p, "")
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            for (o in p.options) Chip(o, same(o.value, current)) { onValue(o.value) }
        }
    }
}

@Composable
private fun Chip(o: ParamOption, on: Boolean, onClick: () -> Unit) {
    val tint = if (on) Palette.Accent else Palette.Text
    Surface(onClick = onClick, color = if (on) Palette.AccentBg else Palette.Surface2, shape = CircleShape, border = if (on) BorderStroke(1.dp, Palette.Accent) else null) {
        Text(o.label.ifEmpty { o.value.toString() }, Modifier.padding(horizontal = 16.dp, vertical = 9.dp), color = tint, fontWeight = FontWeight.Medium, fontSize = 14.sp)
    }
}

@Composable
private fun TextRow(p: ParamSpec, value: String, onDone: (String) -> Unit) {
    var text by remember(value) { mutableStateOf(value) }
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Label(p, "")
        OutlinedTextField(
            text, { text = it }, Modifier.fillMaxWidth(), singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Text, imeAction = ImeAction.Done),
            keyboardActions = KeyboardActions(onDone = { onDone(text) }),
        )
    }
}

/** The slider's range. The model may leave min or max out: then half to double of the default (or -10 to 10 around zero). */
private fun bounds(p: ParamSpec): Pair<Double, Double> {
    val d = (p.default as? Number)?.toDouble() ?: 0.0
    val lo = p.min ?: if (d == 0.0) -10.0 else min(d / 2, d * 2)
    val hi = p.max ?: if (d == 0.0) 10.0 else max(d / 2, d * 2)
    return if (hi > lo) lo to hi else lo to lo + 1
}

/** Stops on the slider: the model's step, whole numbers for an int, free for a number without a step. */
private fun steps(p: ParamSpec, lo: Double, hi: Double): Int {
    val step = p.step ?: if (p.kind == "int") 1.0 else return 0
    if (step <= 0) return 0
    val n = ((hi - lo) / step).roundToInt() - 1
    return if (n in 1..250) n else 0
}

/** A value from the slider as the model wants it: whole for an int, on its step grid, otherwise two decimals. */
private fun snap(p: ParamSpec, raw: Double, lo: Double): Any {
    if (p.kind == "int") return raw.roundToInt()
    val step = p.step
    val v = if (step != null && step > 0) lo + ((raw - lo) / step).roundToInt() * step else raw
    return (v * 100).roundToInt() / 100.0
}

internal fun numberText(v: Double, unit: String?): String {
    val s = String.format(Locale.US, "%.2f", v).trimEnd('0').trimEnd('.')
    return if (unit.isNullOrEmpty()) s else "$s $unit"
}

/** Two option values are the same choice: numbers compare by value (8 and 8.0), everything else as written. */
internal fun same(a: Any, b: Any): Boolean =
    if (a is Number && b is Number) a.toDouble() == b.toDouble() else a == b
