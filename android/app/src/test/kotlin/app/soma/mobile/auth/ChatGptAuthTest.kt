package app.soma.mobile.auth

import app.soma.mobile.ai.ChatMessage
import app.soma.mobile.ai.LlmException
import app.soma.mobile.ai.ResponsesLlm
import kotlinx.coroutines.async
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.withTimeout
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Test
import java.net.HttpURLConnection
import java.net.ServerSocket
import java.net.URL

class ChatGptAuthTest {

    @Test fun `pkce challenge matches the RFC 7636 example`() {
        assertEquals("E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM", ChatGptOAuth.challengeFor("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"))
    }

    @Test fun `random values are url safe and different`() {
        val a = ChatGptOAuth.randomValue(); val b = ChatGptOAuth.randomValue()
        assertTrue(a != b && a.length >= 43 && Regex("[A-Za-z0-9_-]+").matches(a))
    }

    @Test fun `authorize url carries what the flow needs`() {
        val url = ChatGptOAuth.authorizeUrl("urn:uuid:123e4567-e89b-12d3-a456-426614174000", "st", "ch", "no")
        assertTrue(url.startsWith("https://auth.openai.com/api/accounts/authorize?"))
        for (part in listOf(
            "client_id=dynamic_agent_client", "response_type=code", "code_challenge=ch", "code_challenge_method=S256", "state=st", "nonce=no",
            "redirect_uri=http%3A%2F%2F127.0.0.1%3A1455%2Fauth%2Fcallback", "resource=https%3A%2F%2Fapi.openai.com%2Fv1",
            "scope=openid+profile+email+offline_access+resource.invoke+chatgpt.tokens.use.direct", "ext_agent_host_id=urn%3Auuid%3A123e4567",
        )) assertTrue("missing $part in $url", part in url)
    }

    @Test fun `parses the callback`() {
        val cb = ChatGptOAuth.parseCallback("http://127.0.0.1:1455/auth/callback?code=c%2B1&state=s&client_id=cid", "s")
        assertEquals("c+1", cb.code)
        assertEquals("cid", cb.clientId)
    }

    @Test fun `rejects bad callbacks with a message`() {
        fun message(url: String) = try { ChatGptOAuth.parseCallback(url, "s"); "no error" } catch (e: LlmException) { e.message.orEmpty() }
        assertTrue(message("http://127.0.0.1:1455/auth/callback?code=c&state=other&client_id=x").contains("started again"))
        assertTrue(message("http://127.0.0.1:1455/auth/callback?state=s&client_id=x").contains("authorization code"))
        assertTrue(message("http://127.0.0.1:1455/auth/callback?code=c&state=s").contains("client id"))
        assertTrue(message("http://127.0.0.1:1455/auth/callback?error=access_denied&state=s").contains("access_denied"))
        assertTrue(message("https://evil.example/auth/callback?code=c&state=s&client_id=x").contains("must start with"))
        assertTrue(message("not an address").isNotEmpty())
    }

    @Test fun `loopback listener waits for the right callback`() = runBlocking {
        val port = ServerSocket(0).use { it.localPort }
        val waiting = async { ChatGptOAuth.awaitCallback("good", port) }
        delay(300)
        fun get(path: String) = (URL("http://127.0.0.1:$port$path").openConnection() as HttpURLConnection).run {
            val text = (if (responseCode < 400) inputStream else errorStream).bufferedReader().readText()
            responseCode to text
        }
        assertEquals(404, get("/favicon.ico").first)
        val wrong = get("/auth/callback?code=x&state=old&client_id=c")
        assertEquals(400, wrong.first)
        assertFalse("still waiting after a wrong state", waiting.isCompleted)
        val ok = get("/auth/callback?code=abc&state=good&client_id=cid")
        assertEquals(200, ok.first)
        assertTrue(ok.second.contains("connected"))
        val cb = withTimeout(5000) { waiting.await() }
        assertEquals("abc", cb.code)
        assertEquals("cid", cb.clientId)
    }

    @Test fun `a second listener on a busy port says so`() = runBlocking {
        ServerSocket(0, 1, java.net.InetAddress.getByName("127.0.0.1")).use { busy ->
            try { ChatGptOAuth.awaitCallback("s", busy.localPort); fail("should not bind") } catch (e: LlmException) { assertTrue(e.message!!.contains("busy")) }
        }
    }

    @Test fun `credential from a token response`() {
        val token = JSONObject("""{"access_token":"a","refresh_token":"r","scope":"openid chatgpt.tokens.use.direct","expires_in":3600}""")
        val c = ChatGptAuth.credentialFromToken(token, "cid", now = 1_000_000)
        assertEquals(1_000_000 + 3_600_000 - ChatGptOAuth.EXPIRY_MARGIN_MS, c.expiresAt)
        assertEquals(c, ChatGptCredential.fromJson(c.toJson()))
        assertNull(ChatGptCredential.fromJson("{broken"))
    }

    @Test fun `credential needs the direct token scope and a refresh token`() {
        fun fails(json: String) = try { ChatGptAuth.credentialFromToken(JSONObject(json), "c"); false } catch (_: LlmException) { true }
        assertTrue(fails("""{"access_token":"a","refresh_token":"r","scope":"openid","expires_in":3600}"""))
        assertTrue(fails("""{"access_token":"a","scope":"chatgpt.tokens.use.direct","expires_in":3600}"""))
        assertTrue(fails("""{"access_token":"a","refresh_token":"r","scope":"chatgpt.tokens.use.direct","expires_in":0}"""))
    }

    @Test fun `responses request has instructions, images and reasoning`() {
        val llm = ResponsesLlm({ "t" }, "gpt-x", "low")
        val b = llm.body(listOf(
            ChatMessage("system", "SYS"), ChatMessage("user", "hello", listOf("AAA")), ChatMessage("assistant", "hi"), ChatMessage("user", "more"),
        ))
        assertEquals("SYS", b.getString("instructions"))
        assertEquals(false, b.getBoolean("store"))
        assertEquals("low", b.getJSONObject("reasoning").getString("effort"))
        val input = b.getJSONArray("input")
        assertEquals(3, input.length())
        val first = input.getJSONObject(0).getJSONArray("content")
        assertEquals("input_text", first.getJSONObject(0).getString("type"))
        assertEquals("data:image/jpeg;base64,AAA", first.getJSONObject(1).getString("image_url"))
        assertEquals("output_text", input.getJSONObject(1).getJSONArray("content").getJSONObject(0).getString("type"))
        assertFalse(ResponsesLlm({ "t" }, "gpt-x").body(listOf(ChatMessage("user", "x"))).has("reasoning"))
    }

    @Test fun `parses responses events`() {
        val llm = ResponsesLlm({ "t" }, "m")
        assertEquals(ResponsesLlm.Event.Text("Hi"), llm.parseEvent("""{"type":"response.output_text.delta","delta":"Hi"}"""))
        assertEquals(ResponsesLlm.Event.Thought("hm"), llm.parseEvent("""{"type":"response.reasoning_summary_text.delta","delta":"hm"}"""))
        assertEquals(ResponsesLlm.Event.Done, llm.parseEvent("""{"type":"response.completed","response":{}}"""))
        assertEquals(ResponsesLlm.Event.Failed("nope"), llm.parseEvent("""{"type":"response.failed","response":{"error":{"message":"nope"}}}"""))
        assertNull(llm.parseEvent("""{"type":"response.created"}"""))
        assertNull(llm.parseEvent("garbage"))
    }
}
