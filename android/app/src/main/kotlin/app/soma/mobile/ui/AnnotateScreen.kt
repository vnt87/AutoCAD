package app.soma.mobile.ui

import android.graphics.Bitmap
import android.graphics.Paint
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Undo
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.capture.ImageUtils
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File

private val INK = listOf(Color(0xFFF0616D), Color(0xFFF0A23A), Color(0xFFFFE066), Color(0xFF4CC38A), Color.White)
private const val INK_WIDTH = 0.008f // of the image width: the same on screen and in the saved file

private class Ink(val color: Color) { val points = mutableStateListOf<Offset>() } // points are 0..1 of the image

/**
 * Draw on a photo with a finger before it goes to the model: circle the part that matters, mark a dimension, cross out what
 * to leave. "Done" saves a new JPEG with the marks and [onSave] gets it; the original stays untouched.
 */
@Composable
fun AnnotateScreen(uri: Uri, onSave: (Uri) -> Unit, onCancel: () -> Unit) {
    val context = LocalContext.current
    val bitmap by produceState<Bitmap?>(null, uri) { value = withContext(Dispatchers.IO) { try { ImageUtils.bitmap(context, uri) } catch (_: Exception) { null } } }
    val strokes = remember { mutableStateListOf<Ink>() }
    var color by remember { mutableStateOf(INK[0]) }
    var saving by remember { mutableStateOf(false) }
    BackHandler { onCancel() }
    LaunchedEffect(saving) {
        if (!saving) return@LaunchedEffect
        val bmp = bitmap
        val out = if (bmp == null || strokes.isEmpty()) uri else withContext(Dispatchers.IO) { render(context, bmp, strokes.toList()) }
        onSave(out)
    }

    Column(Modifier.fillMaxSize().background(Color.Black).statusBarsPadding().navigationBarsPadding()) {
        Row(Modifier.fillMaxWidth().padding(8.dp), verticalAlignment = Alignment.CenterVertically) {
            SecondaryButton("Cancel", onCancel)
            Text("Mark up the photo", Modifier.weight(1f).padding(horizontal = 12.dp), fontSize = 16.sp, fontWeight = FontWeight.SemiBold, color = Color.White)
            PrimaryButton("Done", { saving = true }, enabled = bitmap != null && !saving)
        }
        Box(Modifier.weight(1f).fillMaxWidth(), contentAlignment = Alignment.Center) {
            val bmp = bitmap
            if (bmp != null) {
                val image = remember(bmp) { bmp.asImageBitmap() }
                Canvas(
                    Modifier.fillMaxWidth().aspectRatio(bmp.width.toFloat() / bmp.height).pointerInput(Unit) {
                        var current: Ink? = null
                        detectDragGestures(
                            onDragStart = { p -> current = Ink(color).also { it.points.add(norm(p, size)); strokes.add(it) } },
                            onDrag = { change, _ -> change.consume(); current?.points?.add(norm(change.position, size)) },
                            onDragEnd = { current = null }, onDragCancel = { current = null },
                        )
                    },
                ) {
                    drawImage(image, dstSize = IntSize(size.width.toInt(), size.height.toInt()))
                    for (s in strokes) {
                        val path = Path().apply {
                            s.points.forEachIndexed { i, p -> val x = p.x * size.width; val y = p.y * size.height; if (i == 0) moveTo(x, y) else lineTo(x, y) }
                            if (s.points.size == 1) lineTo(s.points[0].x * size.width + 0.1f, s.points[0].y * size.height) // a tap leaves a dot
                        }
                        drawPath(path, s.color, style = Stroke(INK_WIDTH * size.width, cap = StrokeCap.Round, join = StrokeJoin.Round))
                    }
                }
            }
        }
        Row(Modifier.fillMaxWidth().padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            INK.forEach { c ->
                Box(Modifier.size(36.dp).background(c, CircleShape).border(if (c == color) 3.dp else 1.dp, if (c == color) Color.White else Palette.Line, CircleShape).clickable { color = c })
            }
            Box(Modifier.weight(1f))
            IconButton(onClick = { if (strokes.isNotEmpty()) strokes.removeAt(strokes.lastIndex) }, enabled = strokes.isNotEmpty()) {
                Icon(Icons.AutoMirrored.Filled.Undo, "Undo", tint = if (strokes.isNotEmpty()) Color.White else Palette.Text2)
            }
        }
    }
}

private fun norm(p: Offset, size: IntSize) = Offset((p.x / size.width).coerceIn(0f, 1f), (p.y / size.height).coerceIn(0f, 1f))

/** The photo with the marks burned in, as a JPEG in the cache folder. */
private fun render(context: android.content.Context, source: Bitmap, strokes: List<Ink>): Uri {
    val out = source.copy(Bitmap.Config.ARGB_8888, true)
    val canvas = android.graphics.Canvas(out)
    val w = out.width.toFloat(); val h = out.height.toFloat()
    for (s in strokes) {
        val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            this.color = s.color.toArgb(); style = Paint.Style.STROKE; strokeWidth = INK_WIDTH * w; strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND
        }
        val path = android.graphics.Path()
        s.points.forEachIndexed { i, p -> if (i == 0) path.moveTo(p.x * w, p.y * h) else path.lineTo(p.x * w, p.y * h) }
        if (s.points.size == 1) path.lineTo(s.points[0].x * w + 0.1f, s.points[0].y * h)
        canvas.drawPath(path, paint)
    }
    val file = File.createTempFile("marked-", ".jpg", File(context.cacheDir, "camera").apply { mkdirs() })
    file.outputStream().use { out.compress(Bitmap.CompressFormat.JPEG, 90, it) }
    out.recycle()
    return Uri.fromFile(file)
}
