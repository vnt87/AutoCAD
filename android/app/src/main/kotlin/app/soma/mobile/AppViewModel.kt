package app.soma.mobile

import android.app.Application
import android.net.Uri
import android.util.Log
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import app.soma.mobile.ai.JobClient
import app.soma.mobile.ai.JobException
import app.soma.mobile.ai.JobOutcome
import app.soma.mobile.ai.JobRequest
import app.soma.mobile.ai.JobStatus
import app.soma.mobile.ai.JobWatcher
import app.soma.mobile.ai.Jobs
import app.soma.mobile.ai.BuildClient
import app.soma.mobile.ai.BuildResult
import app.soma.mobile.ai.CloudClient
import app.soma.mobile.ai.CloudException
import app.soma.mobile.ai.VersionInfo
import app.soma.mobile.data.CloudDesign
import app.soma.mobile.data.DesignJson
import app.soma.mobile.data.PrefsPendingDeletes
import app.soma.mobile.data.SyncManager
import java.io.File
import java.io.IOException
import app.soma.mobile.ai.BuildException
import app.soma.mobile.ai.LlmException
import app.soma.mobile.ai.UnreachableException
import app.soma.mobile.auth.ChatGptAuth
import app.soma.mobile.auth.ChatGptOAuth
import app.soma.mobile.capture.ImageUtils
import app.soma.mobile.data.AppSettings
import app.soma.mobile.data.Design
import app.soma.mobile.data.DesignStore
import app.soma.mobile.data.SettingsStore
import app.soma.mobile.data.Turn
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.flow.receiveAsFlow
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

enum class Phase { Writing, Building, Fixing }

/** What is asked when the person sends photos without writing anything. Also tells the design title apart. */
const val PHOTO_ONLY_REQUEST = "Model the object shown in the photos."

/** Where "Sign in with ChatGPT" stands. [Waiting] carries the address that was opened in the browser. */
sealed interface SignIn {
    data object Idle : SignIn
    data class Waiting(val url: String) : SignIn
    data object Exchanging : SignIn
    data class Failed(val message: String) : SignIn
}

/** What the progress card shows while the agent works on a design. */
data class RunState(
    val designId: String,
    val request: String,
    /** The reference photos of this request, kept so that "Try again" sends them again. */
    val photos: List<Uri> = emptyList(),
    val phase: Phase = Phase.Writing,
    val attempt: Int = 1,
    val thoughtChars: Int = 0,
    val answerChars: Int = 0,
    /** The first line of the last build error, shown while the model fixes its code. */
    val lastError: String? = null,
    val error: String? = null,
    /** Rebuilding the saved code (no model request): "Try again" builds again instead of asking the model. */
    val rebuild: Boolean = false,
)

/** Where the sync with the server stands, for the small status in the Save sheet and on Home. */
sealed interface SyncState {
    data object Idle : SyncState
    data object Syncing : SyncState
    data object Offline : SyncState
    data class Failed(val message: String) : SyncState
}

class AppViewModel(app: Application) : AndroidViewModel(app) {
    val settingsStore = SettingsStore(app)
    val designStore = DesignStore(app)

    var settings by mutableStateOf(settingsStore.load()); private set
    var designs by mutableStateOf(designStore.list()); private set
    var run by mutableStateOf<RunState?>(null); private set

    /** Photos picked or taken for the next request, shown in the composer. */
    val attachments = mutableStateListOf<Uri>()

    fun addAttachments(uris: List<Uri>) { attachments.addAll(uris.take(ImageUtils.MAX_PHOTOS - attachments.size)) }
    fun removeAttachment(uri: Uri) { attachments.remove(uri) }
    /** An annotated copy takes the place of its original. */
    fun replaceAttachment(old: Uri, new: Uri) { val i = attachments.indexOf(old); if (i >= 0) attachments[i] = new }

    /** Ids of designs that just finished building: the screen opens the 3D view for them. */
    private val finished = Channel<String>(Channel.BUFFERED)
    val finishedDesigns = finished.receiveAsFlow()

    private var job: Job? = null

    private val cloud by lazy { CloudClient(settings.serverUrl, settings.serverToken) }
    private val sync by lazy { SyncManager(designStore, cloud, PrefsPendingDeletes(app.getSharedPreferences("sync", android.content.Context.MODE_PRIVATE))) }
    /** Designs that are only on the server, shown on Home with a cloud icon. */
    var cloudOnly by mutableStateOf<List<CloudDesign>>(emptyList()); private set
    var syncState by mutableStateOf<SyncState>(SyncState.Idle); private set
    var opening by mutableStateOf(false); private set

    /** Sends what is waiting and fetches what changed on the server. Called on start, when the app comes back, and by "Sync now". */
    fun syncNow() {
        if (!settings.serverReady || syncState == SyncState.Syncing) return
        viewModelScope.launch { runSync { cloudOnly = sync.syncAll() } }
    }

    private suspend fun runSync(block: suspend () -> Unit) {
        syncState = SyncState.Syncing
        syncState = try { block(); SyncState.Idle } catch (e: CancellationException) { throw e }
        catch (e: IOException) { Log.w("LazyCad", "sync: server not reachable", e); SyncState.Offline }
        catch (e: CloudException) { Log.w("LazyCad", "sync failed", e); SyncState.Failed(e.message.orEmpty()) }
        catch (e: Exception) { Log.e("LazyCad", "sync failed", e); SyncState.Failed(e.message ?: e::class.simpleName.orEmpty()) }
        refresh()
    }

    private fun pushInBackground(id: String) {
        if (!settings.serverReady) return
        viewModelScope.launch { runSync { sync.push(id) } }
    }

    /** Fetches a design that is only on the server, then [onReady] opens it. */
    fun openCloud(id: String, onReady: (String) -> Unit) {
        if (opening) return
        opening = true
        viewModelScope.launch {
            try { sync.download(id); cloudOnly = cloudOnly.filter { it.id != id }; refresh(); onReady(id) }
            catch (e: CancellationException) { throw e }
            catch (e: Exception) { Log.w("LazyCad", "download failed", e); syncState = if (e is IOException) SyncState.Offline else SyncState.Failed(e.message.orEmpty()) }
            finally { opening = false }
        }
    }

    fun rename(id: String, title: String) {
        val d = designStore.get(id) ?: return
        val t = title.trim().take(80).ifEmpty { return }
        if (t == d.title) return
        designStore.save(d.copy(title = t, updated = System.currentTimeMillis(), dirty = true))
        refresh()
        pushInBackground(id)
    }

    /** Pins the current state on the server as a named version. */
    suspend fun saveVersion(id: String, label: String): VersionInfo {
        sync.push(id)
        return cloud.snapshot(id, label)
    }

    suspend fun versions(id: String): List<VersionInfo> { sync.push(id); return cloud.versions(id) }

    /** Goes back to a version: the current state is pinned first, so nothing is lost; the model is rebuilt from the old code. */
    suspend fun restoreVersion(id: String, n: Int) {
        sync.push(id)
        cloud.snapshot(id, "Before restoring version $n")
        val snap = DesignJson.parse(cloud.version(id, n))
        val d = designStore.get(id) ?: return
        d.glb?.let { designStore.deleteModel(it) }
        designStore.save(d.copy(turns = snap.turns, code = snap.code, parts = snap.parts, ask = snap.ask, glb = null, updated = System.currentTimeMillis(), dirty = true))
        refresh()
        rebuild(id)
    }

    /** Builds the saved code again (a design that came from the server without its model, or a restored version). */
    fun rebuild(designId: String) {
        if (job?.isActive == true) return
        val code = designStore.get(designId)?.code ?: return
        run = RunState(designId, "Rebuild", phase = Phase.Building, rebuild = true)
        job = viewModelScope.launch {
            try {
                val builder = BuildClient(settings.serverUrl, settings.serverToken)
                val result = builder.build(code)
                if (result !is BuildResult.Ok) throw BuildException((result as BuildResult.Failed).message.lineSequence().first().take(200))
                val glb = designStore.newGlbName(designId)
                builder.download(result, designStore.glbFile(glb))
                val d = designStore.get(designId) ?: return@launch
                d.glb?.let { designStore.deleteModel(it) }
                designStore.save(d.copy(glb = glb, parts = result.parts, dirty = true, pendingBuild = result.id))
                refresh()
                run = null
                pushInBackground(designId)
                finished.trySend(designId)
            } catch (e: CancellationException) { run = null; throw e }
            catch (e: Exception) {
                Log.e("LazyCad", "rebuild failed", e)
                run = run?.copy(error = if (e is BuildException) e.message else "Something went wrong: ${e.message ?: e::class.simpleName}")
            }
        }
    }

    /**
     * Writes the model in [format] (`step`, `stl`, `3mf`, `obj`, `glb`, `py`) to the cache folder and returns the file, ready to
     * share. `py` and `glb` come from the phone, the others from the server (which builds the code again).
     */
    suspend fun exportFile(designId: String, format: String): File = withContext(Dispatchers.IO) {
        val d = designStore.get(designId) ?: throw BuildException("The design is gone.")
        val code = d.code ?: throw BuildException("This design has no model yet.")
        val dir = File(getApplication<Application>().cacheDir, "exports").apply { deleteRecursively(); mkdirs() }
        val base = d.title.replace(Regex("[^A-Za-z0-9_-]+"), "_").trim('_').take(40).ifEmpty { "design" }
        when (format) {
            "py" -> File(dir, "$base.py").also { it.writeText(code) }
            "glb" -> File(dir, "$base.glb").also { out -> (d.glb ?: throw BuildException("The model is not built yet.")).let { designStore.glbFile(it).copyTo(out) } }
            else -> {
                val (name, bytes) = cloud.export(code, format)
                File(dir, if (name.endsWith(".zip")) "$base-$format.zip" else "$base.$format").also { it.writeBytes(bytes) }
            }
        }
    }
    private val systemPrompt: String by lazy { app.assets.open("system_prompt.md").use { it.readBytes().decodeToString() } }

    fun saveSettings(s: AppSettings) { settingsStore.save(s); settings = settingsStore.load() }

    /** The model menu of the chat: [model] is a ChatGPT model id, or null for the local model. */
    fun selectModel(model: String?) =
        saveSettings(if (model == null) settings.copy(provider = "compat") else settings.copy(provider = "chatgpt", chatgptModel = model))

    var signIn by mutableStateOf<SignIn>(SignIn.Idle); private set
    private var signInJob: Job? = null
    private class Pending(val verifier: String, val state: String)
    private var pending: Pending? = null
    private val chatgptAuth = ChatGptAuth()
    private val tokenLock = Mutex()

    /** Starts the sign-in: listens on the loopback address, then [openBrowser] shows the ChatGPT page, and the callback finishes it. */
    fun startChatGptSignIn(openBrowser: (String) -> Unit) {
        signInJob?.cancel()
        val verifier = ChatGptOAuth.randomValue()
        val state = ChatGptOAuth.randomValue()
        val url = ChatGptOAuth.authorizeUrl(ChatGptOAuth.hostId(settingsStore.deviceId()), state, ChatGptOAuth.challengeFor(verifier), ChatGptOAuth.randomValue())
        pending = Pending(verifier, state)
        signIn = SignIn.Waiting(url)
        if (BuildConfig.DEBUG) Log.d("LazyCad", "authorize url: $url") // lets a test aim a fake redirect at the listener
        signInJob = viewModelScope.launch {
            try {
                val callback = ChatGptOAuth.awaitCallback(state, onListening = { withContext(Dispatchers.Main) { openBrowser(url) } })
                finishSignIn(callback, verifier)
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                Log.e("LazyCad", "sign-in failed", e)
                signIn = SignIn.Failed(e.message ?: "Sign-in failed.")
            }
        }
    }

    /** When the redirect cannot reach the app (the browser is another profile, a VPN, port taken): the person pastes the address. */
    fun submitPastedAddress(text: String) {
        val p = pending ?: return
        val callback = try { ChatGptOAuth.parseCallback(text, p.state) } catch (e: LlmException) { signIn = SignIn.Failed(e.message.orEmpty()); return }
        signInJob?.cancel()
        signInJob = viewModelScope.launch { finishSignIn(callback, p.verifier) }
    }

    // While the sign-in page is open in the browser this app is in the background, and Android may refuse it the network then
    // (name lookups fail). The callback is kept and the exchange tried again as soon as the person is back in the app.
    private var inForeground = false
    private var held: Pair<ChatGptOAuth.Callback, String>? = null

    fun onForeground() {
        inForeground = true
        syncNow()
        resumeActive()
        val (callback, verifier) = held ?: return
        held = null
        signInJob = viewModelScope.launch { finishSignIn(callback, verifier) }
    }

    fun onBackground() { inForeground = false }

    private suspend fun finishSignIn(callback: ChatGptOAuth.Callback, verifier: String) {
        signIn = SignIn.Exchanging
        try {
            settingsStore.saveChatgpt(chatgptAuth.exchange(callback.code, verifier, callback.clientId))
            settings = settingsStore.load()
            pending = null
            signIn = SignIn.Idle
        } catch (e: CancellationException) {
            throw e
        } catch (e: UnreachableException) {
            Log.w("LazyCad", "sign-in exchange could not reach ChatGPT (foreground=$inForeground)", e)
            if (inForeground) signIn = SignIn.Failed(e.message.orEmpty()) else held = callback to verifier // stays "Exchanging"
        } catch (e: Exception) {
            Log.e("LazyCad", "sign-in exchange failed", e)
            signIn = SignIn.Failed(e.message ?: "Sign-in failed.")
        }
    }

    fun cancelSignIn() { signInJob?.cancel(); pending = null; held = null; signIn = SignIn.Idle }

    fun signOutChatGpt() { settingsStore.saveChatgpt(null); settings = settingsStore.load() }

    /** The access token for a request, refreshed first when it is about to expire (or when the server just refused it). */
    private suspend fun chatgptToken(force: Boolean): String = tokenLock.withLock {
        var c = settingsStore.chatgptCredential() ?: throw LlmException("Sign in with ChatGPT in Settings first.")
        if (force || c.expired) {
            c = chatgptAuth.refresh(c)
            settingsStore.saveChatgpt(c)
        }
        c.access
    }

    /** The sign-in for a job, refreshed first when it is about to expire (the server refreshes it itself later if it has to). */
    private suspend fun chatgptCredential(): app.soma.mobile.auth.ChatGptCredential {
        chatgptToken(false)
        return settingsStore.chatgptCredential() ?: throw LlmException("Sign in with ChatGPT in Settings first.")
    }

    fun reloadSettings() { settings = settingsStore.load() }

    fun design(id: String): Design? = designs.firstOrNull { it.id == id } ?: designStore.get(id)

    /** A design only exists on disk once its first build worked: an abandoned empty chat leaves nothing behind. */
    fun newDesignId(): String = designStore.create().id

    fun deleteDesign(id: String) {
        designStore.delete(id)
        refresh()
        if (settings.serverReady) viewModelScope.launch { try { sync.deleteRemote(id) } catch (e: Exception) { Log.w("LazyCad", "delete on the server failed", e) } }
    }

    fun stop() {
        job?.cancel()
        val a = activeJob() ?: return
        clearActive()
        // The server stops writing too: nobody waits for the answer any more
        viewModelScope.launch { try { jobClient().cancel(a.jobId) } catch (e: Exception) { Log.w("LazyCad", "cancel on the server failed", e) } }
    }

    fun clearError() { run = run?.takeIf { it.error == null } }

    fun retry() {
        val r = run ?: return
        // A job the server finished is collected again instead of asked for again (the download may be all that failed)
        if (activeJob() != null) { resumeActive(); return }
        run = null
        if (r.rebuild) rebuild(r.designId) else generate(r.designId, r.request, r.photos)
    }

    /** The server's job part. Tests can replace it. */
    internal var jobsOverride: Jobs? = null
    private fun jobClient(): Jobs = jobsOverride ?: JobClient(settings.serverUrl, settings.serverToken)

    /**
     * Sends [request] with the composer's photos as a job to the server, which writes the model, builds it and fixes build errors
     * on its own: it keeps going when the phone sleeps or the app is closed. The phone follows the job ([follow]) and picks up the
     * result when it is there. [photos] is only for [retry], which sends the same ones again.
     */
    fun generate(designId: String, request: String, photos: List<Uri> = attachments.toList().also { attachments.clear() }) {
        if (job?.isActive == true) return
        val s = settings
        run = RunState(designId, request, photos)
        job = viewModelScope.launch {
            try {
                val design = designStore.get(designId) ?: Design(designId, titleOf(request), System.currentTimeMillis())
                val jpegs = withContext(Dispatchers.Default) {
                    try { photos.map { ImageUtils.toJpegBytes(getApplication<Application>(), it) } } catch (e: Exception) { throw LlmException("Could not read one of the photos: ${e.message}") }
                }
                val images = jpegs.map { android.util.Base64.encodeToString(it, android.util.Base64.NO_WRAP) }
                // The photos are kept with the design (and go to the server with it), under names that stay unique
                val firstPhoto = design.turns.sumOf { maxOf(it.images, it.photos.size) }
                val photoNames = jpegs.indices.map { "photo-${firstPhoto + it + 1}.jpg" }
                jpegs.forEachIndexed { i, b -> designStore.savePhoto(designId, photoNames[i], b) }
                val llm = if (s.chatgpt) JobClient.llmJson(chatgptCredential(), s.chatgptModel, s.effort)
                else JobClient.llmJson(null, s.model, s.effort, s.baseUrl, s.apiKey)
                val jobId = jobClient().submit(JobRequest(designId, request, design.turns.map { it.prompt to it.summary }, design.code, images, systemPrompt, llm))
                val active = ActiveJob(designId, jobId, request, photoNames)
                saveActive(active)
                JobWatcher.watch(getApplication(), jobId, designId)
                follow(active)
            } catch (e: CancellationException) {
                run = null
                throw e
            } catch (e: Exception) {
                reportFailure(e)
            }
        }
    }

    private fun reportFailure(e: Exception) {
        Log.e("LazyCad", "generation failed", e)
        if (e is JobException && (e.gone || e.code == 401)) clearActive()
        run = run?.copy(error = when (e) {
            is LlmException, is BuildException, is JobException -> e.message
            is IOException -> "Cannot reach the server: ${e.message}. The job keeps running there: tap Try again to pick it up."
            else -> "Something went wrong: ${e.message ?: e::class.simpleName}"
        })
    }

    // ---- the job that is running on the server. It outlives the screen, the app process and the phone's standby.

    /** What the phone has to remember about a job the server runs, so that a restarted app can pick the result up. */
    data class ActiveJob(val designId: String, val jobId: String, val request: String, val photoNames: List<String>)

    private val activePrefs = app.getSharedPreferences("activeJob", android.content.Context.MODE_PRIVATE)

    fun activeJob(): ActiveJob? {
        val id = activePrefs.getString("jobId", null) ?: return null
        val photos = activePrefs.getString("photos", "").orEmpty().split("\n").filter { it.isNotEmpty() }
        return ActiveJob(activePrefs.getString("designId", "").orEmpty(), id, activePrefs.getString("request", "").orEmpty(), photos)
    }

    private fun saveActive(a: ActiveJob) {
        activePrefs.edit().putString("designId", a.designId).putString("jobId", a.jobId).putString("request", a.request)
            .putString("photos", a.photoNames.joinToString("\n")).apply()
    }

    private fun clearActive() { activePrefs.edit().clear().apply() }

    /** A job is waiting for its result (the app was closed, or the phone slept): follow it again. */
    private fun resumeActive() {
        val a = activeJob() ?: return
        if (job?.isActive == true) return
        run = RunState(a.designId, a.request)
        job = viewModelScope.launch {
            try { follow(a) } catch (e: CancellationException) { run = null; throw e } catch (e: Exception) { reportFailure(e) }
        }
    }

    private val finalizeLock = Mutex()

    /**
     * Polls the job every two seconds for the progress card until it is over. A lost connection never ends the job (standby,
     * a tunnel, a train): the poll just waits and asks again. Only the server saying "failed" does.
     */
    private suspend fun follow(a: ActiveJob) {
        val jobs = jobClient()
        var misses = 0
        while (true) {
            val st = try { jobs.status(a.jobId).also { misses = 0 } }
            catch (e: CancellationException) { throw e }
            catch (e: IOException) { misses++; delay(minOf(2000L * misses, 15000L)); continue }
            run = run?.let { apply(it, st) }
            when (st.state) {
                "done" -> { finish(a, st, jobs); return }
                "failed" -> { clearActive(); throw BuildException(st.error ?: "The job failed.") }
                "cancelled" -> { clearActive(); run = null; return }
                else -> delay(2000)
            }
        }
    }

    /** Saves what a finished job made. Safe to call twice for the same job: the second time finds nothing to do. */
    private suspend fun finish(a: ActiveJob, st: JobStatus, jobs: Jobs) = finalizeLock.withLock {
        if (activeJob()?.jobId != a.jobId) return@withLock
        // Keep the sign-in the server refreshed: the one on the phone may not work any more
        st.credential?.let { settingsStore.saveChatgpt(it); settings = settingsStore.load() }
        val design = designStore.get(a.designId) ?: Design(a.designId, titleOf(a.request), System.currentTimeMillis())
        val turnPhotos = a.photoNames
        val title = if (design.turns.isEmpty()) titleOf(a.request) else design.title
        when (val o = st.outcome ?: throw BuildException("The server finished without a result. Try again.")) {
            is JobOutcome.Asked -> {
                // The model wants answers first: keep the questions with the design, the chat shows them as a card
                designStore.save(design.copy(
                    title = title, updated = System.currentTimeMillis(),
                    turns = design.turns + Turn(a.request, o.intro.ifBlank { "A few questions before I start:" }, turnPhotos.size, turnPhotos),
                    ask = o.questions, dirty = true,
                ))
                done(a, jobs)
                pushInBackground(a.designId)
            }
            is JobOutcome.Built -> {
                val glb = designStore.newGlbName(a.designId)
                BuildClient(settings.serverUrl, settings.serverToken).download(BuildResult.Ok(o.buildId, o.parts, o.warnings), designStore.glbFile(glb))
                design.glb?.let { designStore.deleteModel(it) }
                designStore.save(design.copy(
                    title = title, updated = System.currentTimeMillis(),
                    turns = design.turns + Turn(a.request, o.summary, turnPhotos.size, turnPhotos),
                    code = o.code, glb = glb, parts = o.parts, ask = emptyList(), dirty = true, pendingBuild = o.buildId,
                ))
                done(a, jobs)
                pushInBackground(a.designId)
                finished.trySend(a.designId)
            }
        }
    }

    private suspend fun done(a: ActiveJob, jobs: Jobs) {
        clearActive()
        refresh()
        run = null
        try { jobs.ack(a.jobId) } catch (e: Exception) { Log.w("LazyCad", "ack failed", e) } // the server cleans up by itself later
    }

    private fun apply(r: RunState, st: JobStatus) = r.copy(
        phase = when (st.phase) { "building" -> Phase.Building; "fixing" -> Phase.Fixing; else -> Phase.Writing },
        attempt = maxOf(st.attempt, 1), thoughtChars = st.thoughtChars, answerChars = st.answerChars, lastError = st.lastError ?: r.lastError,
    )

    private fun refresh() { designs = designStore.list() }

    private fun titleOf(request: String): String {
        if (request == PHOTO_ONLY_REQUEST) return "Design from photos"
        val line = request.trim().lineSequence().first()
        return (if (line.length > 40) line.take(40).trimEnd() + "…" else line).ifEmpty { "New design" }
    }
}
