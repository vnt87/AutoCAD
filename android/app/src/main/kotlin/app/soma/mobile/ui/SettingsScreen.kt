package app.soma.mobile.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.BuildConfig
import app.soma.mobile.SignIn
import app.soma.mobile.ai.BuildClient
import app.soma.mobile.ai.OpenAiCompatLlm
import app.soma.mobile.data.AppSettings
import app.soma.mobile.data.CHATGPT_MODELS
import app.soma.mobile.data.Endpoints
import kotlinx.coroutines.launch


/**
 * The language model (the local one or ChatGPT) and the reasoning effort. The two servers are fixed in [Endpoints]:
 * this screen only shows them and can check that they answer. Saved when the person leaves.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SettingsScreen(
    initial: AppSettings,
    onSave: (AppSettings) -> Unit,
    onBack: () -> Unit,
    signIn: SignIn,
    onSignIn: () -> Unit,
    onPasteAddress: (String) -> Unit,
    onCancelSignIn: () -> Unit,
    onSignOut: () -> Unit,
) {
    var s by remember { mutableStateOf(initial) }
    var modelStatus by remember { mutableStateOf<Pair<Boolean, String>?>(null) }
    var serverStatus by remember { mutableStateOf<Pair<Boolean, String>?>(null) }
    var testing by remember { mutableStateOf(false) }
    var pasted by remember { mutableStateOf("") }
    var spikeText by remember { mutableStateOf<String?>(null) }
    var spikeRunning by remember { mutableStateOf(false) }
    val context = androidx.compose.ui.platform.LocalContext.current
    val scope = rememberCoroutineScope()
    val leave = { onSave(s); onBack() }
    // The sign-in finishes outside this screen's own state: the view model's settings tell whether it worked
    val signedIn = initial.chatgptSignedIn

    Column(Modifier.fillMaxSize().background(Palette.Bg).statusBarsPadding().imePadding()) {
        Row(Modifier.padding(horizontal = 8.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = leave, Modifier.size(48.dp)) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") }
            Text("Settings", fontSize = 20.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(horizontal = 4.dp))
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 16.dp).navigationBarsPadding(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Info("Build", "${BuildConfig.BUILD_ID}  ·  version ${BuildConfig.VERSION_NAME}")
            Section("Language model", "Writes the CadQuery code of your design. It has to accept images to work from photos.")
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Chip("Local model", !s.chatgpt) { s = s.copy(provider = "compat") }
                Chip("ChatGPT", s.chatgpt) { s = s.copy(provider = "chatgpt") }
            }

            if (s.chatgpt) {
                Text("Use your ChatGPT Plus or Pro plan. No API key is needed.", fontSize = 13.sp, color = Palette.Text2, lineHeight = 18.sp)
                when {
                    signedIn -> Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface1).padding(16.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        Icon(Icons.Default.CheckCircle, null, tint = Palette.Green)
                        Text("Signed in with ChatGPT", Modifier.weight(1f), fontWeight = FontWeight.Medium)
                        SecondaryButton("Sign out", onSignOut)
                    }
                    signIn is SignIn.Waiting -> Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Palette.Surface1).padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Text("Finish signing in in the browser", fontWeight = FontWeight.SemiBold)
                        Text("Then come back to LazyCAD. If the browser says it cannot connect to 127.0.0.1, copy the address from its address bar and paste it here.", fontSize = 13.sp, color = Palette.Text2, lineHeight = 18.sp)
                        Field("Address from the browser", pasted, { pasted = it }, "http://127.0.0.1:1455/auth/callback?…", KeyboardType.Uri)
                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            PrimaryButton("Use address", { onPasteAddress(pasted) }, enabled = pasted.isNotBlank())
                            SecondaryButton("Cancel", onCancelSignIn)
                        }
                    }
                    signIn is SignIn.Exchanging -> Row(Modifier.fillMaxWidth().padding(vertical = 8.dp), horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        CircularProgressIndicator(Modifier.size(22.dp), color = Palette.Accent, strokeWidth = 2.dp)
                        Text("Finishing the sign-in…")
                    }
                    else -> {
                        if (signIn is SignIn.Failed) Status(false to signIn.message)
                        PrimaryButton("Sign in with ChatGPT", onSignIn, Modifier.fillMaxWidth())
                    }
                }
                Field("Model", s.chatgptModel, { s = s.copy(chatgptModel = it) }, "gpt-6.2-astra")
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    CHATGPT_MODELS.forEach { m -> Chip(m, m == s.chatgptModel) { s = s.copy(chatgptModel = m) } }
                }
            } else {
                Info("Model", Endpoints.LLM_MODEL)
                Info("Server", Endpoints.LLM_BASE_URL)
                Text("It runs on your PC: the PC has to be on, with the model loaded, and this phone on Tailscale.", fontSize = 13.sp, color = Palette.Text2, lineHeight = 18.sp)
                SecondaryButton(if (testing) "Testing…" else "Test connection", {
                    testing = true; modelStatus = null
                    scope.launch {
                        modelStatus = try {
                            val ids = OpenAiCompatLlm.listModels(Endpoints.LLM_BASE_URL, Endpoints.LLM_API_KEY)
                            if (Endpoints.LLM_MODEL in ids) true to "Connected. The model is loaded."
                            else false to "Connected, but the model is not loaded. The server offers: ${ids.joinToString().ifEmpty { "nothing" }}."
                        } catch (e: Exception) { false to (e.message ?: "Failed") }
                        testing = false
                    }
                }, Modifier.fillMaxWidth(), enabled = !testing)
                modelStatus?.let { Status(it) }
            }

            Text("Reasoning effort (only for models that support it)", fontSize = 12.sp, color = Palette.Text2)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("" to "Default", "none" to "None", "low" to "Low", "medium" to "Medium", "high" to "High").forEach { (v, label) ->
                    Chip(label, s.effort == v) { s = s.copy(effort = v) }
                }
            }

            Section("Build server", "Turns the model's CadQuery code into a 3D model. Photos and your keys never go there, only the code.")
            Info("Server", Endpoints.BUILD_SERVER_URL)
            SecondaryButton(if (testing) "Testing…" else "Test server", {
                testing = true; serverStatus = null
                scope.launch {
                    serverStatus = try { true to BuildClient(Endpoints.BUILD_SERVER_URL, Endpoints.BUILD_TOKEN).check() } catch (e: Exception) { false to (e.message ?: "Failed") }
                    testing = false
                }
            }, Modifier.fillMaxWidth(), enabled = !testing)
            serverStatus?.let { Status(it) }
            Section("On-device build (experimental)", "Runs the build on this phone with no server, to find out whether that is possible. Takes up to a minute the first time.")
            SecondaryButton(if (spikeRunning) "Building on this phone…" else "Run on-device build test", {
                spikeRunning = true; spikeText = null
                scope.launch {
                    spikeText = kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Default) { app.soma.mobile.spike.OnDeviceSpike.run(context) }
                    spikeRunning = false
                }
            }, Modifier.fillMaxWidth(), enabled = !spikeRunning)
            spikeText?.let {
                androidx.compose.foundation.text.selection.SelectionContainer {
                    Text(it, fontSize = 12.sp, lineHeight = 17.sp, fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace,
                        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(Palette.Surface1).padding(12.dp))
                }
            }
            Text("", Modifier.padding(bottom = 24.dp))
        }
    }
}

@Composable
fun Chip(label: String, selected: Boolean, onClick: () -> Unit) = FilterChip(
    selected = selected, onClick = onClick, label = { Text(label, maxLines = 1) },
    colors = FilterChipDefaults.filterChipColors(selectedContainerColor = Palette.AccentBg, selectedLabelColor = Palette.Accent),
)

@Composable
private fun Section(title: String, hint: String) = Column(Modifier.padding(top = 12.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
    Text(title, fontSize = 18.sp, fontWeight = FontWeight.SemiBold)
    Text(hint, fontSize = 13.sp, color = Palette.Text2, lineHeight = 18.sp)
}

/** A fixed value, shown but not editable. */
@Composable
private fun Info(label: String, value: String) = Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(Palette.Surface1).padding(horizontal = 14.dp, vertical = 10.dp)) {
    Text(label, fontSize = 12.sp, color = Palette.Text2)
    Text(value, fontSize = 15.sp)
}

@Composable
private fun Field(label: String, value: String, onChange: (String) -> Unit, placeholder: String = "", type: KeyboardType = KeyboardType.Text) = OutlinedTextField(
    value = value, onValueChange = onChange, label = { Text(label) }, placeholder = { Text(placeholder) }, singleLine = true, colors = fieldColors(),
    modifier = Modifier.fillMaxWidth(), keyboardOptions = KeyboardOptions(keyboardType = type, autoCorrectEnabled = false),
)

@Composable
private fun Status(result: Pair<Boolean, String>) = Text(result.second, fontSize = 13.sp, color = if (result.first) Palette.Green else Palette.Red)
