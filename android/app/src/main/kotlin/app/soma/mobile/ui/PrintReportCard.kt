package app.soma.mobile.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.PrintReport

/** What the print check found, in words a person can act on: a verdict, then one row per problem with the part it is about. */
@Composable
fun PrintReportCard(report: PrintReport) {
    val color = when { report.errors > 0 -> Palette.Red; report.warnings > 0 -> Palette.Yellow; else -> Palette.Green }
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface2).padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Dot(color)
            Text(verdict(report), fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
        }
        Text(summary(report), fontSize = 12.sp, color = Palette.Text2, lineHeight = 16.sp)
        for (issue in report.issues) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Box(Modifier.padding(top = 5.dp)) { Dot(if (issue.isError) Palette.Red else Palette.Yellow) }
                Column {
                    if (issue.part != null) Text(issue.part, fontSize = 13.sp, fontWeight = FontWeight.Medium)
                    Text(issue.message, fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp)
                }
            }
        }
        if (report.issues.isEmpty()) Text("Nothing to fix that this check can see. It looks at size, walls and overhangs; the slicer still has the last word.", fontSize = 13.sp, color = Palette.Text2, lineHeight = 17.sp)
    }
}

@Composable
private fun Dot(color: androidx.compose.ui.graphics.Color) = Box(Modifier.size(10.dp).clip(CircleShape).background(color))

internal fun verdict(r: PrintReport): String = when {
    r.errors > 0 -> "${r.errors} ${if (r.errors == 1) "problem" else "problems"} to fix before printing"
    r.warnings > 0 -> "Printable, with ${r.warnings} ${if (r.warnings == 1) "thing" else "things"} to look at"
    else -> if (r.printer == OWN_PRINTER) "Ready for your printer" else "Ready for the ${r.printer}"
}

internal fun summary(r: PrintReport): String {
    val n = r.parts.size
    val turned = r.turned
    return buildString {
        append("$n ${if (n == 1) "part" else "parts"} on one plate")
        if (turned > 0) append(", $turned turned to print better")
        r.grams?.let { append(", about ${kotlin.math.ceil(it).toInt()} g of PLA") }
        append(". Estimates from the model's surface, not a slice.")
    }
}
