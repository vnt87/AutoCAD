"""Design jobs (soma/agent.py, llm.py, jobs.py and the /v1/jobs routes) with a fake language model and a fake builder, so no
network and no CadQuery is needed. Run: python -m unittest discover -s python/tests"""
import io
import json
import tempfile
import threading
import time
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

from soma import agent, jobs, llm, server

TOKEN = "t" * 24
CODE = 'from soma import add_part\nadd_part("Box", box)\n'
REPLY = f"A small box.\n```python\n{CODE}```"


class FakeLlm:
    """Answers from a list; a reply that is an Exception is raised."""

    def __init__(self, replies, delay=0.0):
        self.replies, self.delay, self.calls = list(replies), delay, []

    def complete(self, messages, on_progress=lambda a, t: None, cancelled=lambda: False):
        self.calls.append(messages)
        end = time.time() + self.delay
        while time.time() < end:
            if cancelled():
                raise llm.Cancelled()
            time.sleep(0.01)
        r = self.replies.pop(0)
        if isinstance(r, Exception):
            raise r
        on_progress(r, 5)
        return r


def ok_build(code):
    return dict(ok=True, id="a" * 32, parts=[dict(name="Box")], warnings=[], params=[dict(name="W", kind="number", value=40.0)])


def failing_build(code):
    return dict(ok=False, error=dict(kind="ValueError", message="bad", file="model.py", line=3, traceback="tb"))


class AgentTest(unittest.TestCase):
    def run_step(self, replies, build=ok_build, **kw):
        events = []
        out = agent.step(FakeLlm(replies), build, "SYS", "make a box", [], None, (), lambda *a: events.append(a), **kw)
        return out, events

    def test_builds_and_describes(self):
        out, events = self.run_step([REPLY])
        self.assertEqual(out["kind"], "built")
        self.assertEqual(out["summary"], "A small box.")
        self.assertEqual(out["code"], CODE.strip())
        self.assertEqual([e[0] for e in events], ["writing", "writing", "building"])

    def test_questions_on_first_attempt(self):
        q = '```questions\n[{"question": "Size?", "header": "Size", "options": ["Small", {"label": "Big", "description": "d"}], "multi": true}]\n```'
        out, _ = self.run_step(["One question." + "\n" + q])
        self.assertEqual(out["kind"], "asked")
        self.assertEqual(out["intro"], "One question.")
        self.assertEqual(out["questions"][0]["options"], [{"label": "Small", "description": ""}, {"label": "Big", "description": "d"}])
        self.assertTrue(out["questions"][0]["multi"])

    def test_failed_build_goes_back_to_the_model(self):
        fake = FakeLlm([REPLY, REPLY])
        results = [failing_build(None), ok_build(None)]
        out = agent.step(fake, lambda c: results.pop(0), "SYS", "box", [], None)
        self.assertEqual(out["kind"], "built")
        self.assertIn("The build failed:", fake.calls[1][-1]["text"])
        self.assertIn("ValueError: bad (model.py:3)", fake.calls[1][-1]["text"])

    def checked(self, *failed):
        """A build function whose results have that many failed checks, one after the other (None: the build fails)."""
        left = list(failed)

        def build(code):
            n = left.pop(0)
            if n is None:
                return failing_build(code)
            c = dict(kind="min_wall", parts=["Box"], status="failed", message="The thinnest wall of Box is 2.00 mm.",
                     required="at least 3 mm", line=4)
            return dict(ok_build(code), checks=dict(checks=[c] * n, passed=0, failed=n, invalid=0), nth=len(failed) - len(left))
        return build

    def test_a_failed_check_goes_back_once_with_the_measured_value(self):
        fake = FakeLlm([REPLY, REPLY])
        out = agent.step(fake, self.checked(1, 0), "SYS", "box", [], None)
        self.assertEqual(out["build"]["nth"], 2)
        self.assertIn("The thinnest wall of Box is 2.00 mm. Required: at least 3 mm.", fake.calls[1][-1]["text"])

    def test_a_check_that_fails_again_does_not_loop(self):
        fake = FakeLlm([REPLY] * 4)
        self.assertEqual(agent.step(fake, self.checked(1, 1), "SYS", "box", [], None)["build"]["nth"], 2)
        self.assertEqual(len(fake.replies), 2)

    def test_the_model_that_builds_is_kept_when_the_correction_is_worse_or_breaks(self):
        for replies, counts in (([REPLY] * 2, (1, 2)), ([REPLY] * 4, (1, None, None, None)), ([REPLY, llm.LlmError("gone")], (1,))):
            out = agent.step(FakeLlm(replies), self.checked(*counts), "SYS", "box", [], None)
            self.assertEqual(out["build"]["nth"], 1, counts)

    def test_gives_up_after_four_builds(self):
        with self.assertRaises(agent.AgentFailure):
            agent.step(FakeLlm([REPLY] * 4), failing_build, "SYS", "box", [], None)

    def test_history_and_current_code_reach_the_model(self):
        fake = FakeLlm([REPLY])
        agent.step(fake, ok_build, "SYS", "taller", [("first", "done")], "old code", ["IMG"])
        msgs = fake.calls[0]
        self.assertEqual([m["role"] for m in msgs], ["system", "user", "assistant", "user"])
        self.assertIn("old code", msgs[-1]["text"])
        self.assertEqual(msgs[-1]["images"], ["IMG"])


class LlmParsingTest(unittest.TestCase):
    def test_responses_events(self):
        p = llm.parse_responses_event
        self.assertEqual(p('{"type":"response.output_text.delta","delta":"hi"}'), ("text", "hi"))
        self.assertEqual(p('{"type":"response.reasoning_summary_text.delta","delta":"hm"}'), ("thought", "hm"))
        self.assertEqual(p('{"type":"response.completed"}'), ("done", None))
        self.assertEqual(p('{"type":"response.failed","response":{"error":{"message":"no"}}}'), ("failed", "no"))
        self.assertIsNone(p('{"type":"response.created"}'))
        self.assertIsNone(p("not json"))

    def test_chat_delta(self):
        self.assertEqual(llm.parse_chat_delta('{"choices":[{"delta":{"content":"a","reasoning":"b"}}]}'), ("a", "b"))
        self.assertIsNone(llm.parse_chat_delta("nope"))

    def test_responses_stream_and_refresh_on_401(self):
        sse = b'data: {"type":"response.output_text.delta","delta":"ok"}\n\ndata: {"type":"response.completed"}\n\n'
        calls = []

        def post(url, headers, body, timeout=0):
            calls.append(headers["Authorization"])
            if len(calls) == 1:
                raise urllib.error.HTTPError(url, 401, "no", {}, io.BytesIO(b"{}"))
            return io.BytesIO(sse)

        cred = llm.ChatGptCredential("old", "r", time.time() + 3600, "cid")
        cred.refresh_now = lambda opener=None: (setattr(cred, "access", "new"), setattr(cred, "refreshed", True))
        self.assertEqual(llm.ResponsesLlm(cred, "m", opener=post).complete([{"role": "user", "text": "x"}]), "ok")
        self.assertEqual(calls, ["Bearer old", "Bearer new"])
        self.assertTrue(cred.refreshed)

    def test_credential_json_uses_milliseconds(self):
        c = llm.ChatGptCredential.from_json({"access": "a", "refresh": "r", "expiresAt": 2_000_000_000_000, "clientId": "c"})
        self.assertEqual(c.expires_at, 2_000_000_000)
        self.assertEqual(c.to_json()["expiresAt"], 2_000_000_000_000)


def spec(**kw):
    s = dict(designId="d1", request="a box", history=[], code=None, images=[], systemPrompt="SYS",
             llm=dict(kind="compat", baseUrl="http://x", apiKey="k", model="m"))
    s.update(kw)
    return s


def wait_done(manager, jid, timeout=10):
    end = time.time() + timeout
    while time.time() < end:
        j = manager.get(jid)
        if j["state"] not in ("queued", "running"):
            return j
        time.sleep(0.02)
    raise AssertionError("job did not finish")


class JobManagerTest(unittest.TestCase):
    def manager(self, replies, data_dir=None, build=ok_build, delay=0.0, **kw):
        fake = FakeLlm(replies, delay)
        self.pinned, self.unpinned = [], []
        m = jobs.JobManager(build, data_dir, self.pinned.append, self.unpinned.append, **kw)
        orig = llm.make_llm
        llm.make_llm = lambda s: fake
        self.addCleanup(setattr, llm, "make_llm", orig)
        return m

    def test_job_builds_and_pins_the_build(self):
        m = self.manager([REPLY])
        j = wait_done(m, m.submit(spec()))
        self.assertEqual(j["state"], "done")
        self.assertEqual(j["outcome"]["kind"], "built")
        self.assertEqual(j["outcome"]["parts"], ["Box"])
        self.assertEqual([p["name"] for p in j["outcome"]["params"]], ["W"])  # the phone builds its sliders from these
        self.assertEqual(self.pinned, ["a" * 32])
        m.ack(j["id"])
        self.assertEqual(self.unpinned, ["a" * 32])

    def test_failure_is_reported(self):
        m = self.manager([llm.LlmError("ChatGPT answered 429.")])
        j = wait_done(m, m.submit(spec()))
        self.assertEqual((j["state"], j["error"]), ("failed", "ChatGPT answered 429."))

    def test_cancel(self):
        m = self.manager([REPLY], delay=5)
        jid = m.submit(spec())
        time.sleep(0.2)
        self.assertTrue(m.cancel(jid))
        self.assertEqual(wait_done(m, jid)["state"], "cancelled")

    def test_rejects_malformed_requests(self):
        m = self.manager([])
        for bad in ({}, spec(request=""), spec(images=["x"] * 9), spec(systemPrompt=3)):
            with self.assertRaises(jobs.JobError):
                m.submit(bad)

    def test_public_record_has_no_secrets(self):
        m = self.manager([REPLY])
        j = wait_done(m, m.submit(spec(images=["AAAA"])))
        self.assertNotIn("images", j)
        self.assertNotIn("llm", json.dumps(j))

    def test_result_survives_a_restart_and_running_jobs_fail(self):
        with tempfile.TemporaryDirectory() as d:
            m = self.manager([REPLY, REPLY], d, delay=0)
            done = wait_done(m, m.submit(spec()))
            slow = self.manager([REPLY], d, delay=5)
            running = slow.submit(spec())
            time.sleep(0.2)
            again = jobs.JobManager(ok_build, d)  # a new process finds the files
            self.assertEqual(again.get(done["id"])["outcome"]["kind"], "built")
            self.assertEqual(again.get(running)["state"], "failed")
            self.assertIn("restarted", again.get(running)["error"])
            slow.cancel(running)
            wait_done(slow, running)  # before the folder goes away

    def test_refreshed_credential_is_kept_until_ack(self):
        cred = llm.ChatGptCredential("a", "r", time.time() + 3600, "cid")

        class Refreshing(FakeLlm):
            def complete(self, *a, **k):
                cred.access, cred.refreshed = "new", True
                return super().complete(*a, **k)

        fake = Refreshing([REPLY])
        fake.cred = cred
        m = jobs.JobManager(ok_build)
        orig = llm.make_llm
        llm.make_llm = lambda s: fake
        self.addCleanup(setattr, llm, "make_llm", orig)
        j = wait_done(m, m.submit(spec()))
        self.assertEqual(j["credential"]["access"], "new")
        m.ack(j["id"])
        self.assertIsNone(m.get(j["id"])["credential"])


class JobRoutesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.fake = FakeLlm([REPLY])
        cls.orig = llm.make_llm
        llm.make_llm = lambda s: cls.fake
        cls.work = tempfile.mkdtemp(prefix="soma-jobs-test-")
        cls.manager = jobs.JobManager(ok_build)
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), server.make_handler(TOKEN, cls.work, jobs=cls.manager))
        cls.base = f"http://127.0.0.1:{cls.srv.server_address[1]}"
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        llm.make_llm = cls.orig

    def call(self, method, path, body=None, token=TOKEN):
        req = urllib.request.Request(self.base + path, method=method, data=None if body is None else json.dumps(body).encode(),
                                     headers={"Authorization": f"Bearer {token}"} if token else {})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.status, json.loads(r.read())
        except urllib.error.HTTPError as e:
            return e.code, json.loads(e.read() or b"{}")

    def test_needs_the_token(self):
        self.assertEqual(self.call("POST", "/v1/jobs", spec(), token=None)[0], 401)
        self.assertEqual(self.call("GET", "/v1/jobs/" + "0" * 32, token="x")[0], 401)

    def test_submit_poll_ack(self):
        code, body = self.call("POST", "/v1/jobs", spec())
        self.assertEqual(code, 200)
        jid = body["jobId"]
        wait_done(self.manager, jid)
        code, job = self.call("GET", f"/v1/jobs/{jid}")
        self.assertEqual((code, job["state"], job["outcome"]["kind"]), (200, "done", "built"))
        self.assertEqual(self.call("POST", f"/v1/jobs/{jid}/ack")[0], 200)
        self.assertEqual(self.call("GET", "/v1/jobs/" + "0" * 32)[0], 404)

    def test_bad_request_is_400(self):
        self.assertEqual(self.call("POST", "/v1/jobs", {"request": "x"})[0], 400)


if __name__ == "__main__":
    unittest.main()
