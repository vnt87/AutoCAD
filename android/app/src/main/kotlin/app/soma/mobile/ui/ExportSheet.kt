package app.soma.mobile.ui

import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.background
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.FileProvider
import app.soma.mobile.ai.PrintReport
import app.soma.mobile.ai.PrinterProfile
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File

private class Format(val id: String, val label: String, val hint: String)

private val FORMATS = listOf(
    Format("print", "3MF for printing", "Every part turned to print well, laid out on one plate for your printer, with a check of walls, overhangs and bed size. Opens in Bambu Studio, OrcaSlicer and PrusaSlicer."),
    Format("step", "STEP", "For CAD: Fusion, FreeCAD, SolidWorks. One assembly with the parts and colors."),
    Format("stl", "STL", "For 3D printing. One closed mesh per part, in a zip."),
    Format("3mf", "3MF", "For 3D printing, with units. One file per part, in a zip."),
    Format("obj", "OBJ", "For rendering and game engines. One file per part, in a zip."),
    Format("glb", "GLB", "The model as the viewer shows it, for viewers and the web."),
    Format("html", "Page to look at", "One HTML file with the 3D model and the build plan, without the code. Opens in any browser, also offline."),
    Format("py", "model.py", "The CadQuery source: open it in the SOMA desktop app or in CadQuery."),
)

/**
 * Export: pick a format, the file is made (on the server for the CAD and mesh formats), then it is handed to the share
 * sheet or saved to a place the person chooses.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ExportSheet(
    export: suspend (String) -> File, onClose: () -> Unit, printReport: PrintReport? = null,
    printers: List<PrinterProfile> = emptyList(), printer: PrinterProfile = PrinterProfile.A1_MINI, onPrinter: (PrinterProfile) -> Unit = {},
    page: Boolean = false, links: LinkActions? = null,
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var working by remember { mutableStateOf<String?>(null) }
    var result by remember { mutableStateOf<Pair<Format, File>?>(null) }
    var error by remember { mutableStateOf<String?>(null) }
    val saver = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("*/*")) { uri ->
        val file = result?.second
        if (uri != null && file != null) {
            scope.launch {
                try { withContext(Dispatchers.IO) { context.contentResolver.openOutputStream(uri)?.use { out -> file.inputStream().use { it.copyTo(out) } } } }
                catch (e: Exception) { error = "Could not save the file: ${e.message}" }
            }
        }
    }

    ModalBottomSheet(onDismissRequest = onClose, containerColor = Palette.Surface1) {
        Column(Modifier.fillMaxWidth().navigationBarsPadding().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp, vertical = 8.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Export", fontSize = 20.sp, fontWeight = FontWeight.SemiBold)
            // status and result come first: below the six formats they were off screen on a phone
            if (working != null && working != "py" && working != "glb") Text("Making the file on the server. Large models can take a minute.", fontSize = 12.sp, color = Palette.Text2)
            error?.let { Text(it, color = Palette.Red, fontSize = 13.sp) }
            result?.let { (f, file) ->
                if (f.id == "print" && printReport != null) PrintReportCard(printReport)
                Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.AccentBg).padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("${f.label} ready: ${file.name} (${sizeText(file.length())})", fontSize = 14.sp)
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        PrimaryButton("Share", { share(context, file) })
                        SecondaryButton("Save to Files", { saver.launch(file.name) })
                    }
                }
            }
            PrinterChoice(printers, printer) { onPrinter(it); if (result?.first?.id == "print") result = null } // the plate was made for the other bed
            FORMATS.filter { it.id != "html" || page }.forEach { f ->
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface2).clickable(enabled = working == null) {
                        working = f.id; error = null; result = null
                        scope.launch {
                            try { result = f to export(f.id) } catch (e: Exception) { error = e.message ?: "The export failed." }
                            working = null
                        }
                    }.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(f.label, fontSize = 16.sp, fontWeight = FontWeight.Medium)
                        Text(f.hint, fontSize = 12.sp, color = Palette.Text2, lineHeight = 16.sp)
                    }
                    if (working == f.id) CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                }
            }
            links?.let { ShareLinks(it, enabled = working == null) }
            Text("", Modifier.padding(bottom = 12.dp))
        }
    }
}

private fun sizeText(bytes: Long) = if (bytes >= 1 shl 20) "%.1f MB".format(bytes / 1048576.0) else "${maxOf(1, bytes / 1024)} KB"

internal fun share(context: android.content.Context, file: File) {
    val uri = FileProvider.getUriForFile(context, "${context.packageName}.files", file)
    val type = when (file.extension) { "zip" -> "application/zip"; "step" -> "application/step"; "glb" -> "model/gltf-binary"; "3mf" -> "model/3mf"; "py" -> "text/x-python"; "pdf" -> "application/pdf"; "html" -> "text/html"; else -> "application/octet-stream" }
    val send = Intent(Intent.ACTION_SEND).setType(type).putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    // the chooser reads the file name and size for its preview: the grant has to travel with the clip as well
    send.clipData = android.content.ClipData.newRawUri(file.name, uri)
    context.startActivity(Intent.createChooser(send, "Share ${file.name}"))
}
