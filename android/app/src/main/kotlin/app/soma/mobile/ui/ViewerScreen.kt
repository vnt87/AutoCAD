package app.soma.mobile.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.FitnessCenter
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.IosShare
import androidx.compose.material.icons.filled.TouchApp
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material.icons.filled.SwapHoriz
import androidx.compose.material.icons.filled.Timeline
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.ViewInAr
import androidx.compose.material.icons.filled.ContentCut
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import app.soma.mobile.viewer.ViewerController
import app.soma.mobile.viewer.ViewerUrls
import app.soma.mobile.viewer.ViewerWebView
import java.io.File
import java.util.Locale

private enum class Tool { None, Params, Section, Explode, Make, Try, Stress }

/**
 * Mockups 06 to 08: the viewer with the Section and Explode sheets, and the Parameters sheet when the model has `param()` values.
 * [modelUrl] is where the page fetches the GLB. [onParams] gets the full set of slider values after each change and builds the
 * model again; [paramBusy] and [paramError] report that rebuild.
 */
@Composable
fun ViewerScreen(
    design: app.soma.mobile.data.Design, modelUrl: String, modelsDir: File, cloud: CloudActions, export: suspend (String) -> File,
    printReport: app.soma.mobile.ai.PrintReport? = null,
    paramBusy: Boolean = false, paramError: String? = null, onParams: (Map<String, Any>) -> Unit = {}, onDismissParamError: () -> Unit = {},
    tools: ModelTools? = null,
    printers: List<app.soma.mobile.ai.PrinterProfile> = emptyList(),
    printer: app.soma.mobile.ai.PrinterProfile = app.soma.mobile.ai.PrinterProfile.A1_MINI,
    onPrinter: (app.soma.mobile.ai.PrinterProfile) -> Unit = {},
    links: LinkActions? = null,
    onBack: () -> Unit,
    controller: ViewerController = remember { ViewerController() },
) {
    val title = design.title
    var showSave by remember { mutableStateOf(false) }
    var showExport by remember { mutableStateOf(false) }
    val state by controller.state.collectAsState()
    var tool by remember { mutableStateOf(Tool.None) }
    var explode by remember { mutableFloatStateOf(0.5f) }

    LaunchedEffect(state.ready, modelUrl) { if (state.ready) controller.load(modelUrl) }
    // The chat shows a picture of the model above "Open 3D view": take it once the model is on screen and fitted
    LaunchedEffect(state.loadedLabel, design.glb) {
        val glb = design.glb
        if (glb != null && state.loadedLabel != null) {
            val thumb = File(modelsDir, "$glb.png")
            if (!thumb.exists()) { kotlinx.coroutines.delay(900); controller.snapshot(thumb) }
        }
    }

    // "Try it": the scene comes from the server once per build, the page then plays it and has its own bar
    var tryBusy by remember { mutableStateOf(false) }
    var tryError by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(tool, design.glb, state.loadedLabel) {
        if (tool != Tool.Try || tools == null || state.loadedLabel != modelUrl) return@LaunchedEffect
        tryBusy = true
        tryError = null
        try { controller.tryStart(ViewerUrls.model(tools.scene())) }
        catch (e: kotlinx.coroutines.CancellationException) { throw e }
        catch (e: Exception) { tryBusy = false; tryError = e.message ?: "The physics could not be started." }
    }
    // these sheets take a part of the screen and the model is worked with next to them: show all of it in what is left
    LaunchedEffect(tool) { if (tool == Tool.Make) { kotlinx.coroutines.delay(350); controller.fit() } }
    LaunchedEffect(Unit) {
        controller.events.collect { e ->
            when (e) {
                is app.soma.mobile.viewer.ViewerEvent.Trying -> { tryBusy = e.state == "loading"; tryError = if (e.state == "error") e.error ?: "The physics could not be started." else null }
                // a new model ends the physics in the page; the effect above starts it again, only the close button closes it
                app.soma.mobile.viewer.ViewerEvent.TryEnded -> if (tool == Tool.Try && !tryBusy) tool = Tool.None
                else -> Unit
            }
        }
    }

    Column(Modifier.fillMaxSize().background(Palette.Stage).imePadding()) {
        Row(Modifier.statusBarsPadding().padding(horizontal = 8.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") }
            Column(Modifier.weight(1f).padding(horizontal = 4.dp)) {
                Text(title, fontSize = 20.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis)
                Text(if (state.parts > 0) "${state.parts} parts" else "Loading…", fontSize = 12.sp, color = Palette.Text2)
            }
            IconButton(onClick = { controller.fit() }) { Icon(Icons.Default.Fullscreen, "Fit all") }
            IconButton(onClick = { showSave = true }) { Icon(syncLine(design, cloud.sync).first, "Save and sync", tint = if (syncLine(design, cloud.sync).third) Palette.Red else Palette.Text) }
            IconButton(onClick = { showExport = true }) { Icon(Icons.Default.IosShare, "Export") }
        }
        Box(Modifier.weight(1f).fillMaxWidth()) {
            ViewerWebView(controller, modelsDir, Modifier.fillMaxSize())
            state.error?.let {
                Surface(Modifier.align(Alignment.Center).padding(24.dp), color = Palette.Surface1, shape = RoundedCornerShape(16.dp), border = BorderStroke(1.dp, Palette.Line)) {
                    Text(it, Modifier.padding(16.dp), color = Palette.Red)
                }
            }
        }
        when (tool) {
            Tool.Section -> SectionSheet(
                state.axis, state.offset, state.sectionMm, state.flip,
                onAxis = { controller.section(axis = it) },
                onOffset = { controller.section(offset = it) },
                onFlip = { controller.section(flip = !state.flip) },
                onLook = { controller.lookAtSection() },
                onClose = { tool = Tool.None; controller.section(enabled = false) },
            )
            Tool.Explode -> ExplodeSheet(
                explode,
                onChange = { explode = it; controller.explode(it) },
                onTrails = { controller.explodeTrails() },
                onFit = { controller.explodeFit() },
                onClose = { tool = Tool.None; controller.explode(0f) },
            )
            Tool.Params -> ParamsSheet(
                design.params, design.paramValues, paramBusy, paramError, onParams, onDismissParamError,
                onClose = { tool = Tool.None },
            )
            Tool.Make -> if (tools != null) MakeSheet(tools, controller, design.glb, design.checks, onClose = { tool = Tool.None })
            Tool.Stress -> if (tools != null) StressSheet(tools, controller, design.glb, onClose = { tool = Tool.None; controller.hideResult(); controller.stressClear() })
            Tool.Try -> tryError?.let { Sheet("Try it", Icons.Default.TouchApp, { tool = Tool.None; tryError = null }) { Text(it, color = Palette.Red, fontSize = 13.sp) } }
                ?: if (tryBusy) Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    androidx.compose.material3.LinearProgressIndicator(Modifier.fillMaxWidth(), color = Palette.Accent, trackColor = Palette.Surface2)
                    Text("Preparing the physics ...", fontSize = 13.sp, color = Palette.Text2)
                } else Unit
            Tool.None -> Unit
        }
        if (showSave) SaveSheet(design, cloud.sync, false, cloud.onRename, cloud.onSyncNow, cloud.loadVersions, cloud.saveVersion, cloud.restore, onClose = { showSave = false })
        if (showExport) ExportSheet(export, onClose = { showExport = false }, printReport = printReport, printers = printers, printer = printer, onPrinter = onPrinter, page = "share" in tools?.features.orEmpty(), links = links)
        val offered = buildList {
            if (design.params.isNotEmpty()) add(Tool.Params)
            add(Tool.Section)
            add(Tool.Explode)
            val can = tools?.features.orEmpty()
            if ("plan" in can || (tools != null && design.checks.isNotEmpty())) add(Tool.Make)
            if ("scene" in can) add(Tool.Try)
            if ("analyze" in can) add(Tool.Stress)
        }
        Dock(tool, offered) { picked ->
            // one tool at a time: the screen is small
            fun close(t: Tool) {
                when (t) {
                    Tool.Section -> controller.section(enabled = false)
                    Tool.Explode -> controller.explode(0f)
                    Tool.Make -> controller.planEnd()
                    Tool.Try -> { controller.tryStop(); tryBusy = false; tryError = null }
                    Tool.Stress -> { controller.hideResult(); controller.stressClear() }
                    else -> Unit
                }
            }
            if (picked == tool) {
                close(picked)
                tool = Tool.None
            } else {
                close(tool)
                tool = picked
                when (picked) { Tool.Section -> controller.section(enabled = true); Tool.Explode -> controller.explode(explode); else -> Unit }
            }
        }
    }
}

@Composable
private fun Dock(active: Tool, tools: List<Tool>, onPick: (Tool) -> Unit) {
    // up to six tools: the picture above its word, so all of them fit a narrow phone; larger fonts scroll
    Row(Modifier.fillMaxWidth().navigationBarsPadding().padding(vertical = 10.dp, horizontal = 8.dp), horizontalArrangement = Arrangement.Center) {
        Surface(color = Palette.Surface1, shape = RoundedCornerShape(20.dp), border = BorderStroke(1.dp, Palette.Line)) {
            Row(Modifier.horizontalScroll(androidx.compose.foundation.rememberScrollState()).padding(4.dp), horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                for (t in tools) {
                    val (icon, label) = when (t) {
                        Tool.Params -> Icons.Default.Tune to "Parameters"
                        Tool.Section -> Icons.Default.ContentCut to "Section"
                        Tool.Explode -> Icons.Default.ViewInAr to "Explode"
                        Tool.Make -> Icons.Default.Build to "Make"
                        Tool.Try -> Icons.Default.TouchApp to "Try it"
                        else -> Icons.Default.FitnessCenter to "Stress"
                    }
                    DockButton(icon, label, active == t) { onPick(t) }
                }
            }
        }
    }
}

@Composable
private fun DockButton(icon: ImageVector, label: String, on: Boolean, onClick: () -> Unit) {
    val tint = if (on) Palette.Accent else Palette.Text
    Surface(onClick = onClick, color = if (on) Palette.AccentBg else Palette.Surface1, shape = RoundedCornerShape(16.dp), border = if (on) BorderStroke(1.dp, Palette.Accent) else null) {
        Column(Modifier.widthIn(min = 58.dp).padding(horizontal = 6.dp, vertical = 7.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Icon(icon, null, tint = tint)
            Text(label, color = tint, fontWeight = FontWeight.Medium, fontSize = 11.sp, maxLines = 1)
        }
    }
}

@Composable
internal fun Sheet(title: String, icon: ImageVector, onClose: () -> Unit, content: @Composable () -> Unit) {
    Surface(Modifier.fillMaxWidth(), color = Palette.Surface1, shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp), border = BorderStroke(1.dp, Palette.Line)) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Icon(icon, null, tint = Palette.Accent)
                Text(title, Modifier.weight(1f), fontSize = 18.sp, fontWeight = FontWeight.SemiBold)
                IconButton(onClick = onClose, colors = androidx.compose.material3.IconButtonDefaults.iconButtonColors(containerColor = Palette.Surface2)) { Icon(Icons.Default.Close, "Close $title") }
            }
            content()
        }
    }
}

@Composable
private fun SectionSheet(axis: String, offset: Float, mm: Double?, flipped: Boolean, onAxis: (String) -> Unit, onOffset: (Float) -> Unit, onFlip: () -> Unit, onLook: () -> Unit, onClose: () -> Unit) {
    var local by remember(offset) { mutableFloatStateOf(offset) }
    Sheet("Section", Icons.Default.ContentCut, onClose) {
        val axes = listOf("x", "y", "z")
        SingleChoiceSegmentedButtonRow(Modifier.fillMaxWidth()) {
            axes.forEachIndexed { i, a ->
                SegmentedButton(
                    selected = a == axis, onClick = { onAxis(a) }, shape = SegmentedButtonDefaults.itemShape(i, axes.size),
                    colors = SegmentedButtonDefaults.colors(activeContainerColor = Palette.AccentBg, activeContentColor = Palette.Accent, activeBorderColor = Palette.Accent),
                ) { Text(a.uppercase(Locale.ROOT)) }
            }
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("${axis.uppercase(Locale.ROOT)} =", color = Palette.Text2, fontWeight = FontWeight.Medium)
            Slider(local, { local = it; onOffset(it) }, Modifier.weight(1f), colors = sliderColors())
            Text(mm?.let { String.format(Locale.US, "%.2f mm", it) } ?: "—", fontWeight = FontWeight.Medium)
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SheetButton("Flip side", Icons.Default.SwapHoriz, Modifier.weight(1f), onFlip)
            SheetButton("Look at section", Icons.Default.Visibility, Modifier.weight(1f), onLook)
        }
    }
}

@Composable
private fun ExplodeSheet(amount: Float, onChange: (Float) -> Unit, onTrails: () -> Unit, onFit: () -> Unit, onClose: () -> Unit) {
    Sheet("Exploded view", Icons.Default.ViewInAr, onClose) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Distance", color = Palette.Text2, fontWeight = FontWeight.Medium)
            Slider(amount, onChange, Modifier.weight(1f), colors = sliderColors())
            Text("${(amount * 100).toInt()} %", fontWeight = FontWeight.Medium)
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SheetButton("Paths", Icons.Default.Timeline, Modifier.weight(1f), onTrails)
            SheetButton("Fit", Icons.Default.Fullscreen, Modifier.weight(1f), onFit)
        }
    }
}

@Composable
internal fun SheetButton(label: String, icon: ImageVector, modifier: Modifier, onClick: () -> Unit) {
    Button(
        onClick, modifier, colors = ButtonDefaults.buttonColors(containerColor = Palette.Surface2, contentColor = Palette.Text),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(vertical = 13.dp),
    ) {
        Icon(icon, null, Modifier.padding(end = 8.dp))
        Text(label, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
    }
}

@Composable
internal fun sliderColors() = SliderDefaults.colors(
    thumbColor = Palette.Accent, activeTrackColor = Palette.Accent, inactiveTrackColor = Palette.Surface2,
    activeTickColor = Palette.Accent, inactiveTickColor = Palette.Surface2,
)
