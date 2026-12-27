package app.soma.mobile.ui

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

/** The palette of the mockups (Figma "LazyCAD Mobile – Android mockups") and of the desktop app: orange for action and selection. */
object Palette {
    val Bg = Color(0xFF16181C)
    val Stage = Color(0xFF1A1D23)
    val Surface1 = Color(0xFF1F2328)
    val Surface2 = Color(0xFF2A2F36)
    val Line = Color(0xFF343B45)
    val Text = Color(0xFFE6E8EB)
    val Text2 = Color(0xFF9AA3AD)
    val Accent = Color(0xFFF0A23A)
    val AccentBg = Color(0xFF3A2C17)
    val OnAccent = Color(0xFF1B1306)
    val Green = Color(0xFF4CC38A)
    val Red = Color(0xFFF0616D)
    val Yellow = Color(0xFFE5C65C)
}

private val Scheme = darkColorScheme(
    primary = Palette.Accent,
    onPrimary = Palette.OnAccent,
    background = Palette.Bg,
    onBackground = Palette.Text,
    surface = Palette.Surface1,
    onSurface = Palette.Text,
    surfaceVariant = Palette.Surface2,
    onSurfaceVariant = Palette.Text2,
    outline = Palette.Line,
    error = Palette.Red,
)

@Composable
fun LazyCadTheme(content: @Composable () -> Unit) = MaterialTheme(colorScheme = Scheme, content = content)
