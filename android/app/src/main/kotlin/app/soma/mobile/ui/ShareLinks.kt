package app.soma.mobile.ui

import android.content.Context
import android.content.Intent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.ai.ShareLink
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch

/** The view-only links on the person's own server (`/v1/shares`, python/soma/store.py). */
class LinkActions(val create: suspend () -> ShareLink, val list: suspend () -> List<ShareLink>, val stop: suspend (String) -> Unit)

/** Makes a link to this design and lists every link that is open, each with a way to take it back. */
@Composable
fun ShareLinks(actions: LinkActions, enabled: Boolean) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var links by remember { mutableStateOf<List<ShareLink>>(emptyList()) }
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    fun run(work: suspend () -> Unit) {
        if (busy) return
        busy = true; error = null
        scope.launch {
            try { work() } catch (e: CancellationException) { throw e } catch (e: Exception) { error = e.message ?: "That did not work." }
            busy = false
        }
    }
    LaunchedEffect(Unit) { try { links = actions.list() } catch (e: CancellationException) { throw e } catch (_: Exception) { /* the list comes with the next try */ } }

    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface2).padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text("Link to look at", fontSize = 16.sp, fontWeight = FontWeight.Medium)
        Text("Whoever has the link and can reach your server sees the 3D model and the build plan as they are now, not the code. The link works until you stop it.", fontSize = 12.sp, color = Palette.Text2, lineHeight = 16.sp)
        error?.let { Text(it, color = Palette.Red, fontSize = 13.sp) }
        SecondaryButton(if (busy) "One moment ..." else "Create a link", { run { val made = actions.create(); links = links + made; send(context, made) } }, enabled = enabled && !busy)
        links.asReversed().forEach { l ->
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Text(l.title, Modifier.weight(1f), fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                TextButton({ send(context, l) }) { Text("Send", color = Palette.Accent) }
                TextButton({ run { actions.stop(l.id); links = links.filter { it.id != l.id } } }, enabled = !busy) { Text("Stop", color = Palette.Red) }
            }
        }
    }
}

private fun send(context: Context, link: ShareLink) =
    context.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, link.url).putExtra(Intent.EXTRA_SUBJECT, link.title), "Share ${link.title}"))
