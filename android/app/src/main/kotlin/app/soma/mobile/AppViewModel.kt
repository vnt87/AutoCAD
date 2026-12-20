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
import app.soma.mobile.ai.AgentEvent
import app.soma.mobile.ai.AgentFailure
import app.soma.mobile.ai.BuildClient
import app.soma.mobile.ai.BuildException
import app.soma.mobile.ai.DesignAgent
import app.soma.mobile.ai.LlmConfig
import app.soma.mobile.ai.LlmException
import app.soma.mobile.ai.Llm
import app.soma.mobile.ai.OpenAiCompatLlm
import app.soma.mobile.ai.ResponsesLlm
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
)

class AppViewModel(app: Application) : AndroidViewModel(app) {
    val settingsStore = SettingsStore(app)
    val designStore = DesignStore(app)

    var settings by mutableStateOf(settingsStore.load()); private set
    var designs by mutableStateOf(designStore.list()); private set
    var run by mutableStateOf<RunState?>(null); private set

    /** Photos picked or taken for the next request, shown in the composer. A camera shot waits in [pendingShot] until the camera app returns. */
    val attachments = mutableStateListOf<Uri>()
    var pendingShot: Uri? = null

    fun addAttachments(uris: List<Uri>) { attachments.addAll(uris.take(ImageUtils.MAX_PHOTOS - attachments.size)) }
    fun removeAttachment(uri: Uri) { attachments.remove(uri) }

    /** Ids of designs that just finished building: the screen opens the 3D view for them. */
    private val finished = Channel<String>(Channel.BUFFERED)
    val finishedDesigns = finished.receiveAsFlow()

    private var job: Job? = null
    private val systemPrompt: String by lazy { app.assets.open("system_prompt.md").use { it.readBytes().decodeToString() } }

    fun saveSettings(s: AppSettings) { settingsStore.save(s); settings = settingsStore.load() }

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

    fun reloadSettings() { settings = settingsStore.load() }

    fun design(id: String): Design? = designs.firstOrNull { it.id == id } ?: designStore.get(id)

    /** A design only exists on disk once its first build worked: an abandoned empty chat leaves nothing behind. */
    fun newDesignId(): String = designStore.create().id

    fun deleteDesign(id: String) { designStore.delete(id); refresh() }

    fun stop() { job?.cancel() }

    fun clearError() { run = run?.takeIf { it.error == null } }

    fun retry() { run?.let { r -> run = null; generate(r.designId, r.request, r.photos) } }

    /** Sends [request] with the composer's photos. [photos] is only for [retry], which sends the same ones again. */
    fun generate(designId: String, request: String, photos: List<Uri> = attachments.toList().also { attachments.clear() }) {
        if (job?.isActive == true) return
        val s = settings
        run = RunState(designId, request, photos)
        job = viewModelScope.launch {
            try {
                val design = designStore.get(designId) ?: Design(designId, titleOf(request), System.currentTimeMillis())
                val builder = BuildClient(s.serverUrl, s.serverToken)
                val llm: Llm = if (s.chatgpt) ResponsesLlm(::chatgptToken, s.chatgptModel, s.effort) else OpenAiCompatLlm(LlmConfig(s.baseUrl, s.apiKey, s.model, s.effort))
                val agent = DesignAgent(llm, builder, systemPrompt)
                val images = withContext(Dispatchers.Default) {
                    try { photos.map { ImageUtils.toJpegBase64(getApplication<Application>(), it) } } catch (e: Exception) { throw LlmException("Could not read one of the photos: ${e.message}") }
                }
                val result = agent.run(request, design.turns.map { it.prompt to it.summary }, design.code, images) { e -> run = run?.let { apply(it, e) } }
                val glb = designStore.newGlbName(designId)
                builder.download(result.build, designStore.glbFile(glb))
                design.glb?.let { designStore.glbFile(it).delete() }
                designStore.save(design.copy(
                    title = if (design.turns.isEmpty()) titleOf(request) else design.title,
                    updated = System.currentTimeMillis(),
                    turns = design.turns + Turn(request, result.summary, photos.size),
                    code = result.code, glb = glb, parts = result.build.parts,
                ))
                refresh()
                run = null
                finished.trySend(designId)
            } catch (e: CancellationException) {
                run = null
                throw e
            } catch (e: Exception) {
                Log.e("LazyCad", "generation failed", e)
                run = run?.copy(error = when (e) {
                    is LlmException, is BuildException, is AgentFailure -> e.message
                    else -> "Something went wrong: ${e.message ?: e::class.simpleName}"
                })
            }
        }
    }

    private fun apply(r: RunState, e: AgentEvent) = when (e) {
        is AgentEvent.Writing -> r.copy(phase = Phase.Writing, attempt = e.attempt, thoughtChars = e.thoughtChars, answerChars = e.answerChars)
        is AgentEvent.Building -> r.copy(phase = Phase.Building, attempt = e.attempt)
        is AgentEvent.Fixing -> r.copy(phase = Phase.Fixing, attempt = e.attempt, lastError = e.error.lineSequence().first().take(160))
    }

    private fun refresh() { designs = designStore.list() }

    private fun titleOf(request: String): String {
        if (request == PHOTO_ONLY_REQUEST) return "Design from photos"
        val line = request.trim().lineSequence().first()
        return (if (line.length > 40) line.take(40).trimEnd() + "…" else line).ifEmpty { "New design" }
    }
}
