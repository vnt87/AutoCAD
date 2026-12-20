package app.soma.mobile.ui

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.filled.AddAPhoto
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.PhotoLibrary
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.runtime.produceState
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import app.soma.mobile.capture.ImageUtils
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Stop
import androidx.compose.material.icons.filled.ViewInAr
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.PHOTO_ONLY_REQUEST
import app.soma.mobile.Phase
import app.soma.mobile.RunState
import app.soma.mobile.data.Design

private val SUGGESTIONS = listOf(
    "A 40 × 30 × 10 mm bracket with two M4 holes",
    "A small box with a snap-on lid, 60 × 40 × 25 mm",
    "A phone stand with a 70° angle and a cable slot",
)

/** Mockups 01 and 03: the conversation of one design, the composer, and the progress card while the agent works. */
@Composable
fun ChatScreen(
    design: Design?,
    run: RunState?,
    ready: Boolean,
    onBack: () -> Unit,
    attachments: List<Uri>,
    onPickedPhotos: (List<Uri>) -> Unit,
    onRemovePhoto: (Uri) -> Unit,
    newShotUri: () -> Uri,
    onShot: (Boolean) -> Unit,
    onSend: (String) -> Unit,
    onRetry: () -> Unit,
    onStop: () -> Unit,
    onOpen3d: () -> Unit,
    onSettings: () -> Unit,
    onDismissError: () -> Unit,
) {
    var text by rememberSaveable { mutableStateOf("") }
    var attachMenu by remember { mutableStateOf(false) }
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.PickMultipleVisualMedia(ImageUtils.MAX_PHOTOS)) { onPickedPhotos(it) }
    val camera = rememberLauncherForActivityResult(ActivityResultContracts.TakePicture()) { onShot(it) }
    val turns = design?.turns.orEmpty()
    val working = run != null && run.error == null
    val list = rememberLazyListState()
    LaunchedEffect(turns.size, run?.phase, run?.error) { list.animateScrollToItem(maxOf(0, list.layoutInfo.totalItemsCount - 1)) }

    Column(Modifier.fillMaxSize().background(Palette.Bg).statusBarsPadding().imePadding()) {
        Row(Modifier.padding(horizontal = 8.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack, Modifier.size(48.dp)) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") }
            Text(design?.title ?: "New design", fontSize = 20.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, modifier = Modifier.weight(1f).padding(horizontal = 4.dp))
        }

        LazyColumn(Modifier.weight(1f).fillMaxWidth(), contentPadding = androidx.compose.foundation.layout.PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            if (turns.isEmpty() && run == null) {
                item {
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("What do you want to make?", fontSize = 22.sp, fontWeight = FontWeight.SemiBold)
                        Text("Describe the part with its sizes. You can ask for changes afterwards.", color = Palette.Text2, fontSize = 14.sp)
                        Column(Modifier.padding(top = 8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            SUGGESTIONS.forEach { s ->
                                Text(
                                    s, fontSize = 14.sp,
                                    modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).border(1.dp, Palette.Line, RoundedCornerShape(14.dp)).clickable { text = s }.padding(14.dp),
                                )
                            }
                        }
                    }
                }
            }
            turns.forEachIndexed { i, t ->
                item(key = "u$i") { UserBubble(t.prompt, t.images) }
                item(key = "a$i") { AgentCard(t.summary, if (i == turns.lastIndex) design?.parts.orEmpty() else emptyList(), showOpen = i == turns.lastIndex && design?.glb != null, onOpen3d) }
            }
            if (run != null) {
                item(key = "ur") { UserBubble(run.request, run.photos.size) }
                item(key = "pr") { ProgressCard(run, onRetry = onRetry, onDismiss = onDismissError) }
            }
        }

        if (!ready) {
            Text(
                "Sign in with ChatGPT or switch to the local model in Settings →", color = Palette.Accent, fontSize = 13.sp,
                modifier = Modifier.fillMaxWidth().clickable(onClick = onSettings).padding(horizontal = 20.dp, vertical = 10.dp),
            )
        }
        if (attachments.isNotEmpty()) {
            LazyRow(Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(attachments, key = { it.toString() }) { uri -> Thumb(uri) { onRemovePhoto(uri) } }
            }
        }
        Row(Modifier.fillMaxWidth().navigationBarsPadding().padding(start = 4.dp, end = 12.dp, bottom = 10.dp), verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            Box {
                IconButton(onClick = { attachMenu = true }, Modifier.size(56.dp), enabled = !working && attachments.size < ImageUtils.MAX_PHOTOS) {
                    Icon(Icons.Default.AddAPhoto, "Add reference photos", tint = if (working) Palette.Text2 else Palette.Text)
                }
                DropdownMenu(attachMenu, { attachMenu = false }, containerColor = Palette.Surface2) {
                    DropdownMenuItem(
                        text = { Text("Take a photo") }, leadingIcon = { Icon(Icons.Default.PhotoCamera, null) },
                        onClick = { attachMenu = false; camera.launch(newShotUri()) },
                    )
                    DropdownMenuItem(
                        text = { Text("Choose from gallery") }, leadingIcon = { Icon(Icons.Default.PhotoLibrary, null) },
                        onClick = { attachMenu = false; picker.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) },
                    )
                }
            }
            OutlinedTextField(
                value = text, onValueChange = { text = it }, modifier = Modifier.weight(1f), colors = fieldColors(), shape = RoundedCornerShape(24.dp),
                placeholder = { Text(if (attachments.isNotEmpty()) "Add a note (optional)" else if (turns.isEmpty()) "Describe your part" else "Ask for a change") },
                maxLines = 5, enabled = !working,
            )
            val canSend = (text.isNotBlank() || attachments.isNotEmpty()) && ready && !working
            Box(
                Modifier.padding(start = 4.dp).size(56.dp).clip(CircleShape).background(if (working || canSend) Palette.Accent else Palette.Surface2)
                    .clickable(enabled = working || canSend) {
                        if (working) onStop()
                        else { onSend(text.trim().ifEmpty { PHOTO_ONLY_REQUEST }); text = "" }
                    },
                contentAlignment = Alignment.Center,
            ) {
                Icon(if (working) Icons.Default.Stop else Icons.AutoMirrored.Filled.Send, if (working) "Stop" else "Send", tint = if (working || canSend) Palette.OnAccent else Palette.Text2)
            }
        }
    }
}

/** A reference photo in the composer, with a remove button. */
@Composable
private fun Thumb(uri: Uri, onRemove: () -> Unit) {
    val context = LocalContext.current
    val bitmap by produceState<androidx.compose.ui.graphics.ImageBitmap?>(null, uri) {
        value = withContext(Dispatchers.IO) { try { ImageUtils.thumbnail(context, uri).asImageBitmap() } catch (_: Exception) { null } }
    }
    Box(Modifier.size(72.dp).clip(RoundedCornerShape(12.dp)).background(Palette.Surface2)) {
        bitmap?.let { Image(it, null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop) }
        Box(Modifier.align(Alignment.TopEnd).padding(4.dp).size(24.dp).clip(CircleShape).background(Color(0xCC000000)).clickable(onClick = onRemove), contentAlignment = Alignment.Center) {
            Icon(Icons.Default.Close, "Remove photo", Modifier.size(14.dp), tint = Color.White)
        }
    }
}

@Composable
private fun UserBubble(text: String, photos: Int = 0) = Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.CenterEnd) {
    Column(Modifier.fillMaxWidth(0.85f).clip(RoundedCornerShape(18.dp, 18.dp, 4.dp, 18.dp)).background(Palette.Surface2).padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(text, fontSize = 15.sp)
        if (photos > 0) Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            Icon(Icons.Default.PhotoCamera, null, Modifier.size(16.dp), tint = Palette.Text2)
            Text("$photos reference photo${if (photos == 1) "" else "s"}", fontSize = 12.sp, color = Palette.Text2)
        }
    }
}

@Composable
private fun AgentCard(summary: String, parts: List<String>, showOpen: Boolean, onOpen3d: () -> Unit) = Column(
    Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Palette.Surface1).padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp),
) {
    Text(summary, fontSize = 15.sp, lineHeight = 22.sp)
    if (parts.isNotEmpty()) Text(parts.joinToString(" · "), fontSize = 12.sp, color = Palette.Text2)
    if (showOpen) PrimaryButton("Open 3D view", onOpen3d, Modifier.fillMaxWidth())
}

/** Mockup 03: what the agent is doing now. The phone runs the loop: write, build, and fix errors up to four times. */
@Composable
private fun ProgressCard(run: RunState, onRetry: () -> Unit, onDismiss: () -> Unit) = Column(
    Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Palette.Surface1).padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp),
) {
    if (run.error != null) {
        Text("That did not work", fontWeight = FontWeight.SemiBold, color = Palette.Red)
        Text(run.error, fontSize = 14.sp, color = Palette.Text2)
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            PrimaryButton("Try again", onRetry)
            SecondaryButton("Dismiss", onDismiss)
        }
        return@Column
    }
    if (run.attempt > 1) Text("Attempt ${run.attempt} of 4", fontSize = 12.sp, color = Palette.Text2)
    Step("Writing the CadQuery model", if (run.phase == Phase.Writing) "active" else "done", if (run.phase == Phase.Writing && run.thoughtChars > 0) "thinking · ${run.thoughtChars / 1000}k characters" else null)
    Step("Building on the server", when (run.phase) { Phase.Building -> "active"; Phase.Fixing -> "done"; else -> "todo" })
    if (run.phase == Phase.Fixing || run.attempt > 1) Step("Fixing the build error", if (run.phase == Phase.Fixing) "active" else "done", run.lastError)
}

@Composable
private fun Step(title: String, state: String, detail: String? = null) = Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.Top) {
    Box(Modifier.size(24.dp), contentAlignment = Alignment.Center) {
        when (state) {
            "active" -> CircularProgressIndicator(Modifier.size(20.dp), color = Palette.Accent, strokeWidth = 2.dp)
            "done" -> Icon(Icons.Default.CheckCircle, null, tint = Palette.Green, modifier = Modifier.size(22.dp))
            else -> Box(Modifier.size(14.dp).border(2.dp, Palette.Line, CircleShape))
        }
    }
    Column {
        Text(title, fontSize = 15.sp, color = if (state == "todo") Palette.Text2 else Palette.Text)
        if (detail != null) Text(detail, fontSize = 12.sp, color = Palette.Text2, maxLines = 2)
    }
}
