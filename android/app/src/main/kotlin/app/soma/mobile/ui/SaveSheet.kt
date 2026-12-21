package app.soma.mobile.ui

import android.text.format.DateUtils
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.background
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CloudDone
import androidx.compose.material.icons.filled.CloudOff
import androidx.compose.material.icons.filled.CloudSync
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.SyncState
import app.soma.mobile.ai.VersionInfo
import app.soma.mobile.data.Design
import kotlinx.coroutines.launch
import java.text.DateFormat
import java.util.Date

/** What the Chat and Viewer screens need for Save: the sync state and the actions behind the Save sheet. */
class CloudActions(
    val sync: SyncState,
    val onRename: (String) -> Unit,
    val onSyncNow: () -> Unit,
    val loadVersions: suspend () -> List<VersionInfo>,
    val saveVersion: suspend (String) -> VersionInfo,
    val restore: suspend (Int) -> Unit,
    val onRebuild: () -> Unit,
)

/** What the person sees of a design's sync: the icon and the line under it. */
fun syncLine(design: Design, state: SyncState): Triple<ImageVector, String, Boolean> = when {
    state is SyncState.Syncing -> Triple(Icons.Default.CloudSync, "Syncing with the server…", false)
    state is SyncState.Offline -> Triple(Icons.Default.CloudOff, "The server is not reachable. Your changes are kept and sent as soon as it is.", true)
    state is SyncState.Failed -> Triple(Icons.Default.CloudOff, state.message.ifEmpty { "The sync failed." }, true)
    design.dirty || design.rev == 0 -> Triple(Icons.Default.CloudSync, "Waiting to be saved on the server.", false)
    else -> Triple(Icons.Default.CloudDone, "Saved on your server.", false)
}

/**
 * Save: rename, the sync status with "Sync now", pinned versions of the design and going back to one. Changes sync by
 * themselves; this is for naming a design and for keeping a state you may want to return to.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SaveSheet(
    design: Design,
    sync: SyncState,
    working: Boolean,
    onRename: (String) -> Unit,
    onSyncNow: () -> Unit,
    loadVersions: suspend () -> List<VersionInfo>,
    saveVersion: suspend (String) -> VersionInfo,
    restore: suspend (Int) -> Unit,
    onClose: () -> Unit,
) {
    val scope = rememberCoroutineScope()
    var title by remember { mutableStateOf(design.title) }
    var label by remember { mutableStateOf("") }
    var versions by remember { mutableStateOf<List<VersionInfo>?>(null) }
    var error by remember { mutableStateOf<String?>(null) }
    var busy by remember { mutableStateOf(false) }
    var confirm by remember { mutableStateOf<VersionInfo?>(null) }
    val (icon, line, bad) = syncLine(design, sync)

    fun load() { scope.launch { try { versions = loadVersions(); error = null } catch (e: Exception) { error = e.message ?: "Could not load the versions."; versions = emptyList() } } }
    LaunchedEffect(Unit) { load() }

    ModalBottomSheet(onDismissRequest = { if (title.isNotBlank() && title != design.title) onRename(title); onClose() }, containerColor = Palette.Surface1) {
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).navigationBarsPadding().padding(horizontal = 20.dp, vertical = 8.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            Text("Save", fontSize = 20.sp, fontWeight = FontWeight.SemiBold)
            OutlinedTextField(title, { title = it }, Modifier.fillMaxWidth(), label = { Text("Name") }, singleLine = true, colors = fieldColors(), shape = RoundedCornerShape(14.dp))

            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface2).padding(14.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                if (sync is SyncState.Syncing) CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                else Icon(icon, null, tint = if (bad) Palette.Red else Palette.Green)
                Text(line, Modifier.weight(1f), fontSize = 13.sp, color = if (bad) Palette.Text else Palette.Text2, lineHeight = 18.sp)
                SecondaryButton("Sync now", onSyncNow, enabled = sync !is SyncState.Syncing)
            }

            Text("Versions", fontSize = 16.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 4.dp))
            Text("Pin the design as it is now. You can go back to a version later; going back never deletes the current state.", fontSize = 13.sp, color = Palette.Text2, lineHeight = 18.sp)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(label, { label = it }, Modifier.weight(1f), placeholder = { Text("Label (optional)") }, singleLine = true, colors = fieldColors(), shape = RoundedCornerShape(14.dp))
                PrimaryButton("Save version", {
                    busy = true
                    scope.launch {
                        try { saveVersion(label.trim().ifEmpty { DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date()) }); label = ""; error = null; load() }
                        catch (e: Exception) { error = e.message ?: "Could not save the version." }
                        busy = false
                    }
                }, enabled = !busy && !working)
            }
            error?.let { Text(it, color = Palette.Red, fontSize = 13.sp) }
            when {
                versions == null -> CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                versions!!.isEmpty() && error == null -> Text("No versions yet.", fontSize = 13.sp, color = Palette.Text2)
                else -> versions!!.sortedByDescending { it.n }.forEach { v ->
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(v.label.ifEmpty { "Version ${v.n}" }, fontSize = 15.sp, maxLines = 1)
                            Text(ago(v.time), fontSize = 12.sp, color = Palette.Text2)
                        }
                        SecondaryButton("Restore", { confirm = v }, enabled = !busy && !working)
                    }
                }
            }
            Text("", Modifier.padding(bottom = 12.dp))
        }
    }
    confirm?.let { v ->
        AlertDialog(
            onDismissRequest = { confirm = null },
            title = { Text("Go back to “${v.label.ifEmpty { "Version ${v.n}" }}”?") },
            text = { Text("The design as it is now is pinned first, so you can come back to it. The model is built again from the old version.") },
            confirmButton = {
                TextButton(onClick = {
                    confirm = null; busy = true
                    scope.launch {
                        try { restore(v.n); onClose() } catch (e: Exception) { error = e.message ?: "Could not restore the version." }
                        busy = false
                    }
                }) { Text("Go back", color = Palette.Accent) }
            },
            dismissButton = { TextButton(onClick = { confirm = null }) { Text("Cancel") } },
            containerColor = Palette.Surface1,
        )
    }
}

/** "5 minutes ago"; the server stamps versions with its own clock, which can run a few seconds ahead of the phone's, so anything under a minute (or in the future) is "Just now". */
fun ago(time: Long): String {
    val now = System.currentTimeMillis()
    return if (now - time < DateUtils.MINUTE_IN_MILLIS) "Just now" else DateUtils.getRelativeTimeSpanString(time, now, DateUtils.MINUTE_IN_MILLIS).toString()
}
