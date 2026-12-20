package app.soma.mobile

import android.os.Bundle
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.browser.customtabs.CustomTabsIntent
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import androidx.core.content.FileProvider
import java.io.File
import app.soma.mobile.ui.ChatScreen
import app.soma.mobile.ui.HomeScreen
import app.soma.mobile.ui.LazyCadTheme
import app.soma.mobile.ui.Palette
import app.soma.mobile.ui.SettingsScreen
import app.soma.mobile.ui.ViewerScreen
import app.soma.mobile.viewer.ViewerUrls

class MainActivity : ComponentActivity() {
    private val vm: AppViewModel by viewModels()

    // The ChatGPT sign-in finishes when the person comes back from the browser (see AppViewModel.onForeground)
    override fun onStart() { super.onStart(); vm.onForeground() }
    override fun onStop() { vm.onBackground(); super.onStop() }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen() // before super.onCreate: swaps the launch theme for the normal one
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        if (BuildConfig.DEBUG) intent.extras?.let { vm.settingsStore.applyDebugExtras(it); vm.reloadSettings() }
        setContent {
            LazyCadTheme { Surface(color = Palette.Bg, contentColor = Palette.Text) { AppRoot(vm) } }
        }
    }
}

/** Where the person is: Home, the chat of one design, its 3D view, or Settings. Survives rotation through [rememberSaveable]. */
@Composable
private fun AppRoot(vm: AppViewModel) {
    var screen by rememberSaveable { mutableStateOf("home") }
    var designId by rememberSaveable { mutableStateOf("") }

    // A finished build opens the 3D view, even when the person went back to Home while it ran
    LaunchedEffect(Unit) { vm.finishedDesigns.collect { id -> designId = id; screen = "viewer" } }

    when (screen) {
        "settings" -> {
            BackHandler { screen = "home" }
            val context = LocalContext.current
            SettingsScreen(
                vm.settings, onSave = vm::saveSettings, onBack = { screen = "home" },
                signIn = vm.signIn,
                onSignIn = { vm.startChatGptSignIn { url -> CustomTabsIntent.Builder().build().launchUrl(context, android.net.Uri.parse(url)) } },
                onPasteAddress = vm::submitPastedAddress, onCancelSignIn = vm::cancelSignIn, onSignOut = vm::signOutChatGpt,
            )
        }
        "chat" -> {
            BackHandler { screen = "home" }
            val design = vm.design(designId)
            val context = LocalContext.current
            ChatScreen(
                design = design, run = vm.run?.takeIf { it.designId == designId }, ready = vm.settings.ready,
                attachments = vm.attachments,
                onPickedPhotos = vm::addAttachments, onRemovePhoto = vm::removeAttachment,
                newShotUri = { newShotUri(context).also { vm.pendingShot = it } },
                onShot = { ok -> vm.pendingShot?.let { if (ok) vm.addAttachments(listOf(it)) }; vm.pendingShot = null },
                onBack = { screen = "home" }, onSend = { vm.generate(designId, it) }, onRetry = vm::retry, onStop = vm::stop,
                onOpen3d = { screen = "viewer" }, onSettings = { screen = "settings" }, onDismissError = vm::clearError,
            )
        }
        "viewer" -> {
            BackHandler { screen = "chat" }
            val design = vm.design(designId)
            val glb = design?.glb
            if (design == null || glb == null) screen = "chat"
            else ViewerScreen(design.title, ViewerUrls.model(glb), vm.designStore.modelsDir, onBack = { screen = "chat" })
        }
        else -> HomeScreen(
            designs = vm.designs, ready = vm.settings.ready,
            onNew = { designId = vm.newDesignId(); screen = "chat" },
            onOpen = { designId = it.id; screen = "chat" },
            onDelete = { vm.deleteDesign(it.id) },
            onSettings = { screen = "settings" },
        )
    }
}

/** A new empty file in the cache folder for the camera app to write a shot to (see res/xml/file_paths.xml). */
private fun newShotUri(context: android.content.Context): android.net.Uri {
    val dir = File(context.cacheDir, "camera").apply { mkdirs() }
    return FileProvider.getUriForFile(context, "${context.packageName}.files", File.createTempFile("shot-", ".jpg", dir))
}
