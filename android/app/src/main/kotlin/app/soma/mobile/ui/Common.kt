package app.soma.mobile.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun fieldColors() = OutlinedTextFieldDefaults.colors(
    focusedBorderColor = Palette.Accent, unfocusedBorderColor = Palette.Line,
    focusedContainerColor = Palette.Surface1, unfocusedContainerColor = Palette.Surface1,
    cursorColor = Palette.Accent, focusedLabelColor = Palette.Accent, unfocusedLabelColor = Palette.Text2,
    focusedTextColor = Palette.Text, unfocusedTextColor = Palette.Text,
    focusedPlaceholderColor = Palette.Text2, unfocusedPlaceholderColor = Palette.Text2,
)

/** One of several choices in a row. */
@Composable
internal fun ChoiceChip(label: String, on: Boolean, onClick: () -> Unit) = androidx.compose.material3.Surface(
    onClick = onClick, color = if (on) Palette.AccentBg else Palette.Surface2, shape = androidx.compose.foundation.shape.CircleShape,
    border = if (on) BorderStroke(1.dp, Palette.Accent) else null,
) {
    Text(
        label, Modifier.padding(horizontal = 14.dp, vertical = 9.dp), color = if (on) Palette.Accent else Palette.Text,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Medium, fontSize = 14.sp, maxLines = 1,
    )
}

/** Touch targets are at least 48 dp tall. */
@Composable
fun PrimaryButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, enabled: Boolean = true) = Button(
    onClick, modifier.heightIn(min = 48.dp), enabled = enabled, shape = RoundedCornerShape(14.dp),
    colors = ButtonDefaults.buttonColors(containerColor = Palette.Accent, contentColor = Palette.OnAccent, disabledContainerColor = Palette.Surface2, disabledContentColor = Palette.Text2),
    contentPadding = PaddingValues(horizontal = 20.dp),
) { Text(text) }

@Composable
fun SecondaryButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, enabled: Boolean = true) = OutlinedButton(
    onClick, modifier.heightIn(min = 48.dp), enabled = enabled, shape = RoundedCornerShape(14.dp),
    border = BorderStroke(1.dp, Palette.Line),
    colors = ButtonDefaults.outlinedButtonColors(contentColor = Palette.Text, disabledContentColor = Palette.Text2),
    contentPadding = PaddingValues(horizontal = 20.dp),
) { Text(text) }
