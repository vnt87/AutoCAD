package app.soma.mobile.ai

import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class JobClientTest {
    @Test fun `a running job reports its progress`() {
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"running","phase":"fixing","attempt":2,"thoughtChars":1200,"answerChars":30,"lastError":"ValueError: x","outcome":null,"error":null,"credential":null}"""))
        assertFalse(st.finished)
        assertEquals("fixing", st.phase)
        assertEquals(2, st.attempt)
        assertEquals("ValueError: x", st.lastError)
        assertNull(st.outcome)
        assertNull(st.credential)
    }

    @Test fun `a built job carries the build and the code`() {
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"done","phase":"done","outcome":{"kind":"built","summary":"A box.","code":"x","buildId":"abc","parts":["Box","Lid"],"warnings":[]}}"""))
        assertTrue(st.finished)
        val o = st.outcome as JobOutcome.Built
        assertEquals(listOf("Box", "Lid"), o.parts)
        assertEquals("abc", o.buildId)
    }

    @Test fun `questions come back as the cards the chat shows`() {
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"done","outcome":{"kind":"asked","intro":"Hm.","questions":[{"question":"Size?","header":"Size","options":[{"label":"Small","description":"d"}],"multi":true}]}}"""))
        val o = st.outcome as JobOutcome.Asked
        assertEquals("Size?", o.questions[0].question)
        assertTrue(o.questions[0].multi)
        assertEquals("Small", o.questions[0].options[0].label)
    }

    @Test fun `a refreshed sign-in is handed back`() {
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"done","outcome":null,"credential":{"access":"a","refresh":"r","expiresAt":5,"clientId":"c"}}"""))
        assertEquals("a", st.credential?.access)
    }

    @Test fun `a failed job has its message`() {
        val st = JobClient.parseStatus(JSONObject("""{"id":"j","state":"failed","error":"ChatGPT answered 429."}"""))
        assertTrue(st.finished)
        assertEquals("ChatGPT answered 429.", st.error)
    }

    @Test fun `llm json names the model and its credentials`() {
        val compat = JobClient.llmJson(null, "m", "low", "http://x/v1", "k")
        assertEquals("compat", compat.getString("kind"))
        assertEquals("k", compat.getString("apiKey"))
        val chatgpt = JobClient.llmJson(app.soma.mobile.auth.ChatGptCredential("a", "r", 9, "c"), "gpt", "")
        assertEquals("chatgpt", chatgpt.getString("kind"))
        assertEquals("r", chatgpt.getJSONObject("credential").getString("refresh"))
    }
}
