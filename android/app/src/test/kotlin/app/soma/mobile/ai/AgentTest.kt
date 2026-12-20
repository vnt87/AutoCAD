package app.soma.mobile.ai

import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test
import java.io.File

private class FakeLlm(private val replies: List<String>) : Llm {
    val seen = mutableListOf<List<ChatMessage>>()
    override suspend fun complete(messages: List<ChatMessage>, onProgress: (String, Int) -> Unit): String {
        seen += messages.toList()
        return replies[minOf(seen.size - 1, replies.size - 1)].also { onProgress(it, 10) }
    }
}

private class FakeBuilder(private val results: List<BuildResult>) : Builder {
    val built = mutableListOf<String>()
    override suspend fun build(modelPy: String): BuildResult = results[minOf(built.size, results.size - 1)].also { built += modelPy }
    override suspend fun download(result: BuildResult.Ok, dest: File) {}
}

private fun reply(code: String, words: String = "A box.") = "$words\n\n```python\n$code\n```"
private val OK = BuildResult.Ok("id1", listOf("Box"), emptyList())

class AgentTest {
    private val code = "from soma import add_part\nadd_part('Box', None)"

    @Test fun `extracts the last code block that registers parts`() {
        val r = "Look:\n```python\nx = 1\n```\nand\n```python\n$code\n```\nDone."
        assertEquals(code, DesignAgent.extractCode(r))
        assertNull(DesignAgent.extractCode("no code here"))
        assertNull(DesignAgent.extractCode("```python\nx = 1\n```"))
    }

    @Test fun `description leaves out the code`() {
        assertEquals("A box.", DesignAgent.describe(reply(code)))
    }

    @Test fun `builds on the first try`() = runBlocking {
        val llm = FakeLlm(listOf(reply(code)))
        val b = FakeBuilder(listOf(OK))
        val events = mutableListOf<AgentEvent>()
        val res = DesignAgent(llm, b, "sys").run("a box", emptyList(), null) { events += it }
        assertEquals(code, res.code)
        assertEquals("A box.", res.summary)
        assertEquals(1, b.built.size)
        assertTrue(events.any { it is AgentEvent.Building })
    }

    @Test fun `feeds the build error back and builds the fixed code`() = runBlocking {
        val llm = FakeLlm(listOf(reply("add_part('bad')"), reply(code, "Fixed.")))
        val b = FakeBuilder(listOf(BuildResult.Failed("ValueError: boom (model.py:3)"), OK))
        val res = DesignAgent(llm, b, "sys").run("a box", emptyList(), null)
        assertEquals("Fixed.", res.summary)
        assertEquals(2, b.built.size)
        val second = llm.seen[1]
        assertTrue("error reaches the model", second.last().text.contains("boom"))
        assertEquals("assistant", second[second.size - 2].role)
    }

    @Test fun `asks again when the answer has no code`() = runBlocking {
        val llm = FakeLlm(listOf("Sure, I will.", reply(code)))
        val res = DesignAgent(llm, FakeBuilder(listOf(OK)), "sys").run("a box", emptyList(), null)
        assertEquals(code, res.code)
        assertEquals(2, llm.seen.size)
    }

    @Test fun `gives up after the maximum number of builds`() = runBlocking {
        val llm = FakeLlm(listOf(reply(code)))
        val b = FakeBuilder(listOf(BuildResult.Failed("nope")))
        try {
            DesignAgent(llm, b, "sys", maxAttempts = 3).run("a box", emptyList(), null)
            fail("should give up")
        } catch (e: AgentFailure) {
            assertEquals(3, b.built.size)
        }
    }

    @Test fun `a change request carries the current code and the history`() = runBlocking {
        val llm = FakeLlm(listOf(reply(code)))
        DesignAgent(llm, FakeBuilder(listOf(OK)), "sys").run("make it taller", listOf("a box" to "A box."), "OLD CODE add_part")
        val msgs = llm.seen[0]
        assertEquals(listOf("system", "user", "assistant", "user"), msgs.map { it.role })
        assertTrue(msgs.last().text.contains("OLD CODE add_part"))
    }

    @Test fun `parses the build server answer`() {
        val ok = BuildClient.parse("""{"ok": true, "id": "abc", "parts": [{"name": "Base"}, {"name": "Cap"}], "warnings": ["w"]}""")
        assertEquals(BuildResult.Ok("abc", listOf("Base", "Cap"), listOf("w")), ok)
        val bad = BuildClient.parse("""{"ok": false, "error": {"kind": "ValueError", "message": "boom", "file": "model.py", "line": 7, "traceback": "tb"}}""") as BuildResult.Failed
        assertTrue(bad.message.startsWith("ValueError: boom (model.py:7)"))
    }

    @Test fun `parses streamed deltas with reasoning`() {
        val llm = OpenAiCompatLlm(LlmConfig("http://x/v1", "k", "m"))
        assertEquals(OpenAiCompatLlm.Delta("", "Th"), llm.parseDelta("""{"choices":[{"delta":{"reasoning_content":"Th"}}]}"""))
        assertEquals(OpenAiCompatLlm.Delta("Hi", ""), llm.parseDelta("""{"choices":[{"delta":{"content":"Hi"}}]}"""))
        assertNull(llm.parseDelta("not json"))
    }
}
