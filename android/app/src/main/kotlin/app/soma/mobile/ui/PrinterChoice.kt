package app.soma.mobile.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.PrinterProfile
import java.util.Locale

/** The person's 3D printer: one of the server's list, or their own with bed and nozzle. The list is empty with an older server. */
@Composable
fun PrinterChoice(printers: List<PrinterProfile>, chosen: PrinterProfile, onChoose: (PrinterProfile) -> Unit) {
    var own by remember { mutableStateOf(false) }
    if (printers.isEmpty()) return
    val known = printers.any { it.name == chosen.name }
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text("Your printer: ${describe(chosen)}", fontSize = 13.sp, color = Palette.Text2)
        Chips {
            // the chosen one first: the row scrolls, and nobody should have to look for it
            for (p in printers.sortedByDescending { it.name == chosen.name }) ChoiceChip(p.name, p.name == chosen.name) { onChoose(p) }
            ChoiceChip(if (known) "Another ..." else chosen.name, !known) { own = true }
        }
    }
    if (own) OwnPrinter(chosen, onClose = { own = false }) { own = false; onChoose(it) }
}

@Composable
private fun OwnPrinter(start: PrinterProfile, onClose: () -> Unit, onChoose: (PrinterProfile) -> Unit) {
    val fields = remember { listOf("Width X", "Depth Y", "Height Z", "Nozzle").zip(start.bed + start.nozzle).map { (label, v) -> label to mutableStateOf(numberText(v, null)) } }
    val printer = ownPrinter(fields.map { it.second.value })
    AlertDialog(
        onDismissRequest = onClose, containerColor = Palette.Surface1,
        title = { Text("Your printer") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("The size it can print and the width of its nozzle, in mm.", fontSize = 13.sp, color = Palette.Text2)
                for (row in fields.chunked(2)) Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for ((label, value) in row) OutlinedTextField(
                        value.value, { value.value = it.take(7) }, Modifier.weight(1f), singleLine = true, colors = fieldColors(), label = { Text(label) },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                    )
                }
                if (printer == null) Text("The bed is 30 to 2000 mm, the nozzle 0.1 to 2 mm.", Modifier.fillMaxWidth(), fontSize = 12.sp, color = Palette.Yellow)
            }
        },
        confirmButton = { TextButton({ printer?.let(onChoose) }, enabled = printer != null) { Text("Use it") } },
        dismissButton = { TextButton(onClose) { Text("Cancel") } },
    )
}

internal const val OWN_PRINTER = "My printer"

/** Bed x, y, z and nozzle as typed, or null when they cannot be a printer. The server has the last word (printprep.check_printer). */
internal fun ownPrinter(typed: List<String>): PrinterProfile? {
    val v = typed.map { number(it) ?: return null }
    if (v.size != 4 || v.take(3).any { it < 30 || it > 2000 } || v[3] < 0.1 || v[3] > 2) return null
    return PrinterProfile(OWN_PRINTER, v.take(3), v[3])
}

internal fun describe(p: PrinterProfile) =
    (if (p.name == OWN_PRINTER) "" else p.name + ", ") + p.bed.joinToString(" \u00d7 ") { numberText(it, null) } + " mm, nozzle " + String.format(Locale.US, "%.2f", p.nozzle).trimEnd('0').trimEnd('.') + " mm"
