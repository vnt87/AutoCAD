package app.soma.mobile.ui

import android.text.format.DateUtils
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.DeleteOutline
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.ViewInAr
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.SyncState
import app.soma.mobile.data.CloudDesign
import app.soma.mobile.data.Design
import androidx.compose.material.icons.filled.Cloud
import androidx.compose.material.icons.filled.CloudDownload
import androidx.compose.material.icons.filled.Sync
import androidx.compose.material3.CircularProgressIndicator

@Composable
fun HomeScreen(
    designs: List<Design>, ready: Boolean, onNew: () -> Unit, onOpen: (Design) -> Unit, onDelete: (Design) -> Unit, onSettings: () -> Unit,
    cloudOnly: List<CloudDesign> = emptyList(), sync: SyncState = SyncState.Idle, opening: Boolean = false,
    onOpenCloud: (CloudDesign) -> Unit = {}, onSync: () -> Unit = {},
) {
    var deleting by remember { mutableStateOf<Design?>(null) }
    Box(Modifier.fillMaxSize().background(Palette.Bg)) {
        Column(Modifier.fillMaxSize().statusBarsPadding()) {
            Row(Modifier.padding(start = 20.dp, end = 8.dp, top = 12.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("LazyCAD", fontSize = 28.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                IconButton(onClick = onSync, Modifier.size(48.dp), enabled = sync !is SyncState.Syncing) {
                    if (sync is SyncState.Syncing) CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                    else Icon(Icons.Default.Sync, "Sync with the server", tint = if (sync is SyncState.Idle) Palette.Text else Palette.Red)
                }
                IconButton(onClick = onSettings, Modifier.size(48.dp)) { Icon(Icons.Default.Settings, "Settings") }
            }
            if (sync is SyncState.Offline) Text("The server is not reachable. Designs stay on this phone and sync later.", fontSize = 12.sp, color = Palette.Text2, modifier = Modifier.padding(horizontal = 20.dp))
            if (sync is SyncState.Failed) Text(sync.message, fontSize = 12.sp, color = Palette.Red, modifier = Modifier.padding(horizontal = 20.dp))
            if (!ready) {
                Row(
                    Modifier.padding(horizontal = 16.dp, vertical = 4.dp).fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.AccentBg).clickable(onClick = onSettings).padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text("One step left", fontWeight = FontWeight.SemiBold, color = Palette.Accent)
                        Text("Sign in with ChatGPT in Settings, or switch to the local model.", fontSize = 13.sp, color = Palette.Text2)
                    }
                }
            }
            if (designs.isEmpty() && cloudOnly.isEmpty()) {
                Column(Modifier.weight(1f).fillMaxWidth().padding(32.dp), verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(Icons.Default.ViewInAr, null, Modifier.size(56.dp), tint = Palette.Text2)
                    Text("No designs yet", fontSize = 18.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 16.dp))
                    Text("Describe a part, or show photos of an object, and get a 3D model you can cut open and pull apart.", color = Palette.Text2, fontSize = 14.sp, modifier = Modifier.padding(top = 6.dp))
                }
            } else {
                LazyColumn(Modifier.weight(1f), contentPadding = androidx.compose.foundation.layout.PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 96.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(cloudOnly, key = { "cloud-" + it.id }) { c ->
                        Row(
                            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Palette.Surface1).clickable(enabled = !opening) { onOpenCloud(c) }.padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp),
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text(c.title, fontSize = 16.sp, fontWeight = FontWeight.Medium, maxLines = 1)
                                Text("On your server · " + ago(c.updated), fontSize = 12.sp, color = Palette.Text2)
                            }
                            if (opening) CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                            else Icon(Icons.Default.CloudDownload, "Download", tint = Palette.Accent)
                        }
                    }
                    items(designs, key = { it.id }) { d ->
                        Row(
                            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Palette.Surface1).clickable { onOpen(d) }.padding(start = 16.dp, top = 8.dp, bottom = 8.dp, end = 4.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Column(Modifier.weight(1f).padding(vertical = 6.dp)) {
                                Text(d.title, fontSize = 16.sp, fontWeight = FontWeight.Medium, maxLines = 1)
                                val parts = if (d.parts.isEmpty()) "" else "${d.parts.size} part${if (d.parts.size == 1) "" else "s"} · "
                                Text(parts + ago(d.updated), fontSize = 12.sp, color = Palette.Text2)
                            }
                            Icon(Icons.Default.Cloud, if (d.dirty || d.rev == 0) "Waiting to sync" else "Saved on the server", Modifier.size(18.dp), tint = if (d.dirty || d.rev == 0) Palette.Text2.copy(alpha = 0.4f) else Palette.Green)
                            IconButton(onClick = { deleting = d }, Modifier.size(48.dp)) { Icon(Icons.Default.DeleteOutline, "Delete", tint = Palette.Text2) }
                        }
                    }
                }
            }
        }
        PrimaryButton("New design", onNew, Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(16.dp).fillMaxWidth())
    }
    deleting?.let { d ->
        AlertDialog(
            onDismissRequest = { deleting = null },
            title = { Text("Delete “${d.title}”?") },
            text = { Text("The conversation, the photos and the 3D model are removed from this phone and from your server.") },
            confirmButton = { TextButton(onClick = { onDelete(d); deleting = null }) { Text("Delete", color = Palette.Red) } },
            dismissButton = { TextButton(onClick = { deleting = null }) { Text("Cancel") } },
            containerColor = Palette.Surface1,
        )
    }
}
