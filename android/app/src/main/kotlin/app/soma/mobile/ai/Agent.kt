package app.soma.mobile.ai

import java.io.File

/** What the agent tells the screen while it works. The screen turns these into the steps of the progress card. */
sealed interface AgentEvent {
    data class Writing(val attempt: Int, val thoughtChars: Int, val answerChars: Int) : AgentEvent
    data class Building(val attempt: Int) : AgentEvent
    data class Fixing(val attempt: Int, val error: String) : AgentEvent
}

data class AgentResult(
    /** What the person reads: the model's short description, without the code. */
    val summary: String,
    val code: String,
    val build: BuildResult.Ok,
)

class AgentFailure(message: String) : Exception(message)

/**
 * The design loop: ask the model for a `model.py`, build it, and when the build fails show the model the error and let it
 * fix its own code, up to [maxAttempts] builds. The phone owns this loop, the server only builds.
 */
class DesignAgent(
    private val llm: Llm,
    private val builder: Builder,
    private val systemPrompt: String,
    private val maxAttempts: Int = 4,
) {
    /**
     * @param history earlier turns of this design as (person's words, agent's summary), oldest first
     * @param currentCode the `model.py` of the design so far, when the person asks for a change to it
     * @param images the person's reference photos (JPEG as base64)
     */
    suspend fun run(
        request: String,
        history: List<Pair<String, String>>,
        currentCode: String?,
        images: List<String> = emptyList(),
        onEvent: (AgentEvent) -> Unit = {},
    ): AgentResult {
        val convo = mutableListOf(ChatMessage("system", systemPrompt))
        for ((u, a) in history) { convo += ChatMessage("user", u); convo += ChatMessage("assistant", a) }
        convo += ChatMessage("user", userText(request, currentCode), images)

        var lastReply = ""
        for (attempt in 1..maxAttempts) {
            onEvent(AgentEvent.Writing(attempt, 0, 0))
            lastReply = llm.complete(convo) { answer, thought -> onEvent(AgentEvent.Writing(attempt, thought, answer.length)) }
            val code = extractCode(lastReply)
            if (code == null) {
                convo += ChatMessage("assistant", lastReply)
                convo += ChatMessage("user", "I could not find a ```python code block with the complete model.py. Send the complete model.py in one ```python block.")
                onEvent(AgentEvent.Fixing(attempt, "The answer had no code block."))
                continue
            }
            onEvent(AgentEvent.Building(attempt))
            when (val result = builder.build(code)) {
                is BuildResult.Ok -> return AgentResult(describe(lastReply), code, result)
                is BuildResult.Failed -> {
                    onEvent(AgentEvent.Fixing(attempt, result.message))
                    convo += ChatMessage("assistant", lastReply)
                    convo += ChatMessage("user", "The build failed:\n```\n${result.message}\n```\nFix the cause and send the complete corrected model.py in one ```python block.")
                }
            }
        }
        throw AgentFailure("The model did not produce a model that builds after $maxAttempts tries. Try again, or describe the part more simply.")
    }

    companion object {
        private val CODE_BLOCK = Regex("```(?:python|py)?[ \\t]*\\r?\\n(.*?)```", setOf(RegexOption.DOT_MATCHES_ALL))

        fun userText(request: String, currentCode: String?): String =
            if (currentCode == null) request
            else "$request\n\nThe current model.py:\n```python\n${currentCode.trim()}\n```"

        /** The last code block of a reply that looks like a model (the model may show a short snippet before it). */
        fun extractCode(reply: String): String? =
            CODE_BLOCK.findAll(reply).map { it.groupValues[1].trim() }.lastOrNull { "add_part" in it }

        /** The reply without its code blocks. */
        fun describe(reply: String): String = CODE_BLOCK.replace(reply, "").replace(Regex("\\n{3,}"), "\n\n").trim().ifEmpty { "Here is your model." }
    }
}

/** Saves a finished build for the viewer under `<modelsDir>/<designId>.glb`. */
suspend fun Builder.save(result: BuildResult.Ok, modelsDir: File, designId: String): File =
    File(modelsDir, "$designId.glb").also { download(result, it) }
