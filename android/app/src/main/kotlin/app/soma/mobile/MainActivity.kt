package app.soma.mobile

import android.os.Bundle
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.SystemBarStyle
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
import app.soma.mobile.ui.CloudActions
import app.soma.mobile.ui.HomeScreen
import app.soma.mobile.ui.LazyCadTheme
import app.soma.mobile.ui.Palette
import app.soma.mobile.ui.SettingsScreen
import app.soma.mobile.ui.ViewerScreen
import app.soma.mobile.viewer.ViewerUrls

class MainActivity : ComponentActivity() {
    private val vm: AppViewModel by viewModels()

    // The ChatGPT sign-in finishes when the person comes back from the browser (see AppViewModel.onForeground)
    override fun onStart() { super.onStart(); app.soma.mobile.ai.AppVisibility.foreground = true; vm.onForeground() }
    override fun onStop() { app.soma.mobile.ai.AppVisibility.foreground = false; vm.onBackground(); super.onStop() }

    // The volume keys take a photo while the reference camera is open, and keep their normal job everywhere else
    override fun dispatchKeyEvent(event: android.view.KeyEvent): Boolean {
        if (event.keyCode == android.view.KeyEvent.KEYCODE_VOLUME_UP || event.keyCode == android.view.KeyEvent.KEYCODE_VOLUME_DOWN) {
            val handler = app.soma.mobile.ui.VolumeShutter.onPress
            if (handler != null) {
                if (event.action == android.view.KeyEvent.ACTION_DOWN && event.repeatCount == 0) handler()
                return true
            }
        }
        return super.dispatchKeyEvent(event)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen() // before super.onCreate: swaps the launch theme for the normal one
        super.onCreate(savedInstanceState)
        // The app is dark whatever the phone's setting: light icons on the transparent bars (the default follows the phone and
        // draws black icons on our dark screens)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT),
        )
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

    // A design job can finish while the app is away: ask once (Android 13+) to be told about it
    val askNotifications = androidx.activity.compose.rememberLauncherForActivityResult(androidx.activity.result.contract.ActivityResultContracts.RequestPermission()) { }
    val context0 = LocalContext.current
    LaunchedEffect(vm.run != null) {
        if (vm.run != null && android.os.Build.VERSION.SDK_INT >= 33) {
            val prefs = context0.getSharedPreferences("settings", android.content.Context.MODE_PRIVATE)
            if (!prefs.getBoolean("askedNotifications", false)) {
                prefs.edit().putBoolean("askedNotifications", true).apply()
                askNotifications.launch(android.Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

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
                settings = vm.settings, onSelectModel = vm::selectModel, cloud = cloudActions(vm, designId),
                attachments = vm.attachments,
                onPickedPhotos = vm::addAttachments, onRemovePhoto = vm::removeAttachment,
                onReplacePhoto = vm::replaceAttachment,
                onBack = { screen = "home" }, onSend = { vm.generate(designId, it) }, onRetry = vm::retry, onStop = vm::stop,
                thumbnail = design?.glb?.let { vm.designStore.thumbFile(it) },
                onOpen3d = { screen = "viewer" }, onSettings = { screen = "settings" }, onDismissError = vm::clearError,
            )
        }
        "viewer" -> {
            BackHandler { screen = "chat" }
            val design = vm.design(designId)
            val glb = design?.glb
            if (design == null || glb == null) screen = "chat"
            else {
              LaunchedEffect(designId) { vm.loadFeatures() }
              ViewerScreen(
                design, ViewerUrls.model(glb), vm.designStore.modelsDir, cloudActions(vm, designId), export = { vm.exportFile(designId, it) },
                printReport = vm.printReport, paramBusy = vm.paramBusy, paramError = vm.paramError, onParams = { vm.setParams(designId, it) }, onDismissParamError = vm::clearParamError,
                tools = vm.modelTools(designId), printers = vm.printers, printer = vm.printer, onPrinter = vm::choosePrinter, links = vm.linkActions(designId),
                onBack = { screen = "chat" },
              )
            }
        }
        else -> HomeScreen(
            designs = vm.designs, ready = vm.settings.ready,
            onNew = { designId = vm.newDesignId(); screen = "chat" },
            onOpen = { designId = it.id; screen = "chat" },
            onDelete = { vm.deleteDesign(it.id) },
            onSettings = { screen = "settings" },
            cloudOnly = vm.cloudOnly, sync = vm.syncState, opening = vm.opening,
            onOpenCloud = { c -> vm.openCloud(c.id) { id -> designId = id; screen = "chat" } }, onSync = vm::syncNow,
        )
    }
}

private fun cloudActions(vm: AppViewModel, id: String) = CloudActions(
    sync = vm.syncState,
    onRename = { vm.rename(id, it) },
    onSyncNow = vm::syncNow,
    loadVersions = { vm.versions(id) },
    saveVersion = { vm.saveVersion(id, it) },
    restore = { vm.restoreVersion(id, it) },
    onRebuild = { vm.rebuild(id) },
)

/** A new empty file in the cache folder for the camera app to write a shot to (see res/xml/file_paths.xml). */
private fun newShotUri(context: android.content.Context): android.net.Uri {
    val dir = File(context.cacheDir, "camera").apply { mkdirs() }
    return FileProvider.getUriForFile(context, "${context.packageName}.files", File.createTempFile("shot-", ".jpg", dir))
}
