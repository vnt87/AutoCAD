package app.soma.mobile.ui

import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageCapture
import androidx.camera.core.ImageCaptureException
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.min
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.lifecycle.compose.LocalLifecycleOwner
import java.io.File

/**
 * Lets the activity hand the volume keys to the open camera (MainActivity.dispatchKeyEvent). [onPress] returns whether it took the key.
 * A plain holder instead of a focus handler: Compose only sees key events on the focused element, the activity sees all of them.
 */
object VolumeShutter {
    @Volatile var onPress: (() -> Boolean)? = null
}

/**
 * Takes several photos in a row: the camera stays open, every tap on the shutter adds a shot, "Done" hands them all back.
 * [max] is how many more the composer can take. The shots are files in the cache folder.
 */
@Composable
fun CameraScreen(max: Int, onDone: (List<Uri>) -> Unit, onCancel: () -> Unit) {
    val context = LocalContext.current
    val owner = LocalLifecycleOwner.current
    val shots = remember { mutableStateListOf<Uri>() }
    val capture = remember { ImageCapture.Builder().setCaptureMode(ImageCapture.CAPTURE_MODE_MINIMIZE_LATENCY).build() }
    var busy by remember { mutableStateOf(false) }
    BackHandler { onCancel() }

    // The framing aids are remembered between sessions
    val prefs = remember { context.getSharedPreferences("camera", Context.MODE_PRIVATE) }
    var grid by remember { mutableStateOf(prefs.getBoolean("grid", true)) }
    var center by remember { mutableStateOf(prefs.getBoolean("center", false)) }
    var level by remember { mutableStateOf(prefs.getBoolean("level", false)) }
    var square by remember { mutableStateOf(prefs.getBoolean("square", false)) }
    fun toggle(key: String, on: Boolean) { prefs.edit().putBoolean(key, on).apply() }

    val full = shots.size >= max
    fun takeShot() {
        if (full || busy) return
        busy = true
        val file = File.createTempFile("shot-", ".jpg", File(context.cacheDir, "camera").apply { mkdirs() })
        capture.takePicture(ImageCapture.OutputFileOptions.Builder(file).build(), ContextCompat.getMainExecutor(context), object : ImageCapture.OnImageSavedCallback {
            override fun onImageSaved(output: ImageCapture.OutputFileResults) { shots.add(Uri.fromFile(file)); busy = false }
            override fun onError(e: ImageCaptureException) { file.delete(); busy = false }
        })
    }
    // The key handler outlives recompositions, so it calls the newest takeShot
    val shoot by rememberUpdatedState(::takeShot)
    DisposableEffect(Unit) {
        VolumeShutter.onPress = { shoot(); true }
        onDispose { VolumeShutter.onPress = null }
    }
    val tilt = if (level) rememberTilt() else 0f

    Box(Modifier.fillMaxSize().background(Color.Black)) {
        AndroidView(
            modifier = Modifier.fillMaxSize(),
            factory = { ctx ->
                PreviewView(ctx).also { view ->
                    val future = ProcessCameraProvider.getInstance(ctx)
                    future.addListener({
                        val provider = future.get()
                        val preview = Preview.Builder().build().also { it.surfaceProvider = view.surfaceProvider }
                        provider.unbindAll()
                        provider.bindToLifecycle(owner, CameraSelector.DEFAULT_BACK_CAMERA, preview, capture)
                    }, ContextCompat.getMainExecutor(ctx))
                }
            },
        )
        if (grid || center || level || square) FramingGuides(grid, center, level, square, tilt, Modifier.fillMaxSize())
        IconButton(onClick = onCancel, Modifier.statusBarsPadding().padding(8.dp).size(48.dp).align(Alignment.TopStart).background(Color(0x66000000), CircleShape)) {
            Icon(Icons.Default.Close, "Close camera", tint = Color.White)
        }
        Row(Modifier.align(Alignment.TopEnd).statusBarsPadding().padding(8.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            GuideChip("Grid", grid) { grid = it; toggle("grid", it) }
            GuideChip("Center", center) { center = it; toggle("center", it) }
            GuideChip("Level", level) { level = it; toggle("level", it) }
            GuideChip("Square", square) { square = it; toggle("square", it) }
        }
        Column(Modifier.align(Alignment.BottomCenter).fillMaxWidth().background(Color(0x88000000)).navigationBarsPadding().padding(vertical = 12.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            if (shots.isEmpty()) Text("Volume keys also take a photo", color = Color(0xCCFFFFFF), fontSize = 12.sp, modifier = Modifier.align(Alignment.CenterHorizontally))
            if (shots.isNotEmpty()) LazyRow(Modifier.fillMaxWidth().padding(horizontal = 12.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(shots.toList(), key = { it.toString() }) { uri -> Thumb(uri, onRemove = { shots.remove(uri) }) }
            }
            Row(Modifier.fillMaxWidth().padding(horizontal = 24.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                Text("${shots.size} / $max", color = Color.White, fontSize = 14.sp, modifier = Modifier.size(width = 96.dp, height = 24.dp))
                Box(
                    Modifier.size(72.dp).clip(CircleShape).border(4.dp, Color.White, CircleShape).padding(6.dp).clip(CircleShape)
                        .background(if (full || busy) Color(0xFF777777) else Color.White)
                        .clickable(enabled = !full && !busy) { takeShot() },
                )
                PrimaryButton("Done", { onDone(shots.toList()) }, Modifier.size(width = 96.dp, height = 44.dp), enabled = shots.isNotEmpty())
            }
        }
    }
}

@Composable
private fun GuideChip(label: String, on: Boolean, onChange: (Boolean) -> Unit) {
    Text(
        label, fontSize = 12.sp, color = if (on) Color.Black else Color.White,
        modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (on) Color.White else Color(0x88000000)).clickable { onChange(!on) }.padding(horizontal = 10.dp, vertical = 6.dp),
    )
}

/** The phone's roll in degrees (0: level in the portrait or landscape the person holds it), from the gravity sensor. Only listens while shown. */
@Composable
private fun rememberTilt(): Float {
    val context = LocalContext.current
    val tilt = remember { mutableFloatStateOf(0f) }
    DisposableEffect(Unit) {
        val sm = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val sensor = sm.getDefaultSensor(Sensor.TYPE_GRAVITY) ?: sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
        val listener = object : SensorEventListener {
            override fun onSensorChanged(e: SensorEvent) {
                val x = e.values[0]; val y = e.values[1]
                // Roll around the viewing axis, folded so both portrait (gravity along y) and landscape (along x) read near 0 when level
                var deg = Math.toDegrees(atan2(x.toDouble(), y.toDouble())).toFloat()
                while (deg > 45f) deg -= 90f
                while (deg < -45f) deg += 90f
                tilt.floatValue = tilt.floatValue * 0.8f + deg * 0.2f // smoothed, the raw value jitters
            }
            override fun onAccuracyChanged(s: Sensor?, accuracy: Int) {}
        }
        if (sensor != null) sm.registerListener(listener, sensor, SensorManager.SENSOR_DELAY_UI)
        onDispose { sm.unregisterListener(listener) }
    }
    return tilt.floatValue
}

/** Lines over the preview only: they are not part of the saved photo. */
@Composable
private fun FramingGuides(grid: Boolean, center: Boolean, level: Boolean, square: Boolean, tilt: Float, modifier: Modifier) {
    Canvas(modifier) {
        val line = Color(0x99FFFFFF)
        val w = size.width; val h = size.height
        if (grid) for (i in 1..2) {
            drawLine(line, Offset(w * i / 3, 0f), Offset(w * i / 3, h), 1.dp.toPx())
            drawLine(line, Offset(0f, h * i / 3), Offset(w, h * i / 3), 1.dp.toPx())
        }
        if (square) {
            val side = min(w, h) * 0.8f
            drawRect(line, Offset((w - side) / 2, (h - side) / 2), Size(side, side), style = Stroke(2.dp.toPx(), pathEffect = PathEffect.dashPathEffect(floatArrayOf(18f, 12f))))
        }
        if (center) {
            val c = Offset(w / 2, h / 2); val r = 24.dp.toPx()
            drawLine(Color(0xCCFFD54F), Offset(c.x - r * 1.6f, c.y), Offset(c.x + r * 1.6f, c.y), 1.5.dp.toPx())
            drawLine(Color(0xCCFFD54F), Offset(c.x, c.y - r * 1.6f), Offset(c.x, c.y + r * 1.6f), 1.5.dp.toPx())
            drawCircle(Color(0xCCFFD54F), r, c, style = Stroke(1.5.dp.toPx()))
        }
        if (level) {
            // A line that stays level with the world while the phone rolls; green within one degree
            val ok = abs(tilt) < 1f
            val color = if (ok) Color(0xFF4CAF50) else Color(0xFFFFFFFF)
            val half = min(w, h) * 0.3f
            val rad = Math.toRadians((-tilt).toDouble())
            val dx = (half * kotlin.math.cos(rad)).toFloat(); val dy = (half * kotlin.math.sin(rad)).toFloat()
            drawLine(color, Offset(w / 2 - dx, h / 2 - dy), Offset(w / 2 + dx, h / 2 + dy), 3.dp.toPx())
            drawLine(color.copy(alpha = 0.5f), Offset(w / 2 - half, h / 2), Offset(w / 2 - half * 0.85f, h / 2), 3.dp.toPx())
            drawLine(color.copy(alpha = 0.5f), Offset(w / 2 + half * 0.85f, h / 2), Offset(w / 2 + half, h / 2), 3.dp.toPx())
        }
    }
}
