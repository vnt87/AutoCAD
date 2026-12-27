package app.soma.mobile.data

import android.content.Context
import android.os.Bundle
import app.soma.mobile.ai.PrinterProfile
import app.soma.mobile.auth.ChatGptCredential
import org.json.JSONObject
import java.util.UUID

/**
 * What the app uses to make a design. The servers are fixed ([Endpoints]); the person only chooses the language model
 * (the local one or ChatGPT), the ChatGPT model and the reasoning effort. The sign-in secret is encrypted on the device.
 */
/** The models "Sign in with ChatGPT" can use that suit this app (they all take images). Settings and the chat's model menu offer them. */
val CHATGPT_MODELS = listOf("gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.3-astra", "gpt-5.5", "gpt-5.4-mini")

data class AppSettings(
    /** `compat` (the local OpenAI-compatible model) or `chatgpt` (Sign in with ChatGPT). */
    val provider: String = "compat",
    val chatgptModel: String = "gpt-6.2-astra",
    /** Whether a ChatGPT sign-in is saved. Not part of what the screen edits: it follows the sign-in and sign-out buttons. */
    val chatgptSignedIn: Boolean = false,
    /** Reasoning effort for models that support it (`low`, `high`...): empty sends nothing. */
    val effort: String = "low",
    val baseUrl: String = Endpoints.LLM_BASE_URL,
    val apiKey: String = Endpoints.LLM_API_KEY,
    val model: String = Endpoints.LLM_MODEL,
    val serverUrl: String = Endpoints.BUILD_SERVER_URL,
    val serverToken: String = Endpoints.BUILD_TOKEN,
) {
    val chatgpt get() = provider == "chatgpt"
    val modelReady get() = if (chatgpt) chatgptSignedIn && chatgptModel.isNotBlank() else apiKey.isNotBlank()
    val serverReady get() = serverToken.isNotBlank()
    val ready get() = modelReady && serverReady
}

class SettingsStore(context: Context) {
    private val prefs = context.getSharedPreferences("settings", Context.MODE_PRIVATE)
    private val secrets = SecretStore(prefs)

    fun load() = AppSettings(
        provider = prefs.getString("provider", "compat").orEmpty().ifEmpty { "compat" },
        chatgptModel = prefs.getString("chatgptModel", "gpt-6.2-astra").orEmpty(),
        chatgptSignedIn = chatgptCredential() != null,
        effort = prefs.getString("effort", "low").orEmpty(),
    )

    fun save(s: AppSettings) {
        prefs.edit().putString("provider", s.provider).putString("chatgptModel", s.chatgptModel.trim()).putString("effort", s.effort.trim()).apply()
    }

    fun chatgptCredential(): ChatGptCredential? = ChatGptCredential.fromJson(secrets.get("chatgpt"))

    /** `null` signs out. */
    fun saveChatgpt(c: ChatGptCredential?) = secrets.put("chatgpt", c?.toJson().orEmpty())

    /** The person's 3D printer, for "3MF for printing". */
    fun printer(): PrinterProfile = try { PrinterProfile.parse(JSONObject(prefs.getString("printer", "").orEmpty())) } catch (_: Exception) { PrinterProfile.A1_MINI }
    fun savePrinter(p: PrinterProfile) = prefs.edit().putString("printer", p.toJson().toString()).apply()

    /** Names this installation to OpenAI in the sign-in. Made once and kept for as long as the app is installed. */
    fun deviceId(): String = prefs.getString("deviceId", null) ?: UUID.randomUUID().toString().also { prefs.edit().putString("deviceId", it).apply() }

    /** Debug builds only: `adb shell am start -n ... --es provider chatgpt --es effort high` sets up an emulator without tapping. */
    fun applyDebugExtras(e: Bundle) {
        val s = load()
        save(s.copy(provider = e.getString("provider") ?: s.provider, effort = e.getString("effort") ?: s.effort))
    }
}
