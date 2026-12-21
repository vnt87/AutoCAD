"""Language models for the design jobs of the build server (jobs.py): the OpenAI Responses API (the only one that "Sign in
with ChatGPT" tokens reach) and OpenAI-compatible `/chat/completions` endpoints. A port of the phone's
`ResponsesLlm.kt` and `Llm.kt`, so a job can finish while the phone sleeps. Standard library only."""
from __future__ import annotations

import json
import time
import urllib.error
import urllib.parse
import urllib.request

OPENAI_BASE = "https://api.openai.com/v1"
TOKEN_URL = "https://auth.openai.com/api/accounts/oauth/token"
RESOURCE = "https://api.openai.com/v1"
EXPIRY_MARGIN_S = 180
READ_TIMEOUT = 300  # reasoning models stay quiet for a long time


class LlmError(Exception):
    """Something to show the person as it is."""


class Cancelled(Exception):
    pass


class _Unauthorized(Exception):
    pass


def _error_text(code, body, kind):
    try:
        msg = json.loads(body).get("error", {}).get("message")
    except (ValueError, AttributeError):
        msg = None
    if kind == "chatgpt":
        hint = {403: " Your ChatGPT plan may not include this model.", 404: " Check the model name.",
                429: " You hit a usage limit. Try again later."}.get(code, "")
        return f"ChatGPT answered {code}{': ' + msg if msg else ''}.{hint}"
    hint = {401: " Check the API key.", 403: " Check the API key.", 404: " Check the base URL and the model name."}.get(code, "")
    return f"The model server answered {code}{': ' + msg if msg else ''}.{hint}"


def _sse_data(resp, cancelled):
    """The `data:` payloads of a server-sent event stream. The `event:` lines repeat the type that the data has too."""
    for raw in resp:
        if cancelled():
            raise Cancelled()
        line = raw.decode("utf-8", "replace").rstrip("\r\n")
        if line.startswith("data:"):
            yield line[5:].strip()


def _post(url, headers, body, timeout=READ_TIMEOUT):
    req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"), method="POST",
                                 headers={"Content-Type": "application/json", "User-Agent": "LazyCAD-Server", **headers})
    return urllib.request.urlopen(req, timeout=timeout)


# ---------------------------------------------------------------------------------------------------- Responses API

def responses_body(messages, model, effort=""):
    """messages: [{role, text, images: [base64 jpeg]}], roles system / user / assistant."""
    instructions = "\n\n".join(m["text"] for m in messages if m["role"] == "system")
    inputs = []
    for m in messages:
        if m["role"] == "system":
            continue
        if m["role"] == "assistant":
            content = [{"type": "output_text", "text": m["text"]}]
        else:
            content = [{"type": "input_text", "text": m["text"]}]
            content += [{"type": "input_image", "image_url": f"data:image/jpeg;base64,{img}"} for img in m.get("images", [])]
        inputs.append({"role": m["role"], "content": content})
    body = {"model": model, "stream": True, "store": False, "input": inputs}
    if instructions:
        body["instructions"] = instructions
    if effort:
        body["reasoning"] = {"effort": effort, "summary": "auto"}
    return body


def parse_responses_event(data):
    """('text', delta) | ('thought', delta) | ('failed', message) | ('done', None) | None."""
    try:
        o = json.loads(data)
    except ValueError:
        return None
    t = o.get("type", "")
    if t == "response.output_text.delta":
        return "text", o.get("delta", "")
    if t in ("response.reasoning_summary_text.delta", "response.reasoning_text.delta"):
        return "thought", o.get("delta", "")
    if t in ("response.completed", "response.incomplete"):  # incomplete: cut off at the token limit, the text so far is returned
        return "done", None
    if t == "response.failed":
        return "failed", ((o.get("response") or {}).get("error") or {}).get("message") or "The model could not answer."
    if t == "error":
        return "failed", o.get("message") or (o.get("error") or {}).get("message") or "The model server reported an error."
    return None


class ChatGptCredential:
    """What "Sign in with ChatGPT" gives the phone. `expires_at` is in seconds and already includes a safety margin."""

    def __init__(self, access, refresh, expires_at, client_id):
        self.access, self.refresh, self.expires_at, self.client_id = access, refresh, expires_at, client_id
        self.refreshed = False  # the phone must be given the new tokens, see jobs.py

    @classmethod
    def from_json(cls, d):
        return cls(d["access"], d["refresh"], float(d["expiresAt"]) / 1000.0, d["clientId"])  # the phone counts in milliseconds

    def to_json(self):
        return {"access": self.access, "refresh": self.refresh, "expiresAt": int(self.expires_at * 1000), "clientId": self.client_id}

    @property
    def expired(self):
        return time.time() >= self.expires_at

    def refresh_now(self, opener=urllib.request.urlopen):
        form = urllib.parse.urlencode({"grant_type": "refresh_token", "client_id": self.client_id,
                                       "refresh_token": self.refresh, "resource": RESOURCE}).encode()
        req = urllib.request.Request(TOKEN_URL, data=form, method="POST", headers={"Accept": "application/json"})
        try:
            with opener(req, timeout=30) as r:
                t = json.loads(r.read())
        except urllib.error.HTTPError as e:
            raise LlmError("ChatGPT did not accept the sign-in. Sign in again in Settings." if e.code in (400, 401)
                           else f"ChatGPT sign-in failed ({e.code}).")
        except OSError as e:
            raise LlmError(f"Cannot reach ChatGPT: {e}")
        access, refresh, expires_in = t.get("access_token"), t.get("refresh_token"), int(t.get("expires_in") or 0)
        if not access or not refresh or expires_in <= 0:
            raise LlmError("ChatGPT sent an incomplete sign-in answer. Sign in again in Settings.")
        self.access, self.refresh, self.expires_at = access, refresh, time.time() + expires_in - EXPIRY_MARGIN_S
        self.refreshed = True


class ResponsesLlm:
    def __init__(self, credential, model, effort="", base_url=OPENAI_BASE, opener=_post):
        self.cred, self.model, self.effort, self.base, self.post = credential, model, effort, base_url.rstrip("/"), opener

    def complete(self, messages, on_progress=lambda answer, thought: None, cancelled=lambda: False):
        if self.cred.expired:
            self.cred.refresh_now()
        try:
            return self._stream(messages, on_progress, cancelled)
        except _Unauthorized:
            pass  # revoked or expired early: one more try with a refreshed token
        self.cred.refresh_now()
        try:
            return self._stream(messages, on_progress, cancelled)
        except _Unauthorized:
            raise LlmError("ChatGPT did not accept the sign-in. Sign in again in Settings.")

    def _stream(self, messages, on_progress, cancelled):
        last = None
        for attempt in range(3):
            started = []
            try:
                return self._once(messages, lambda a, t: (started.append(1), on_progress(a, t)), cancelled)
            except (LlmError, Cancelled, _Unauthorized):
                raise
            except OSError as e:  # a reset, a timeout: asking twice does no harm while nothing arrived yet
                if started:
                    raise LlmError(f"The connection to ChatGPT dropped while it was answering ({e}). Try again.")
                last = e
                time.sleep(1 + attempt)
        raise LlmError(f"Cannot reach ChatGPT: {last}.")

    def _once(self, messages, on_progress, cancelled):
        try:
            resp = self.post(f"{self.base}/responses", {"Authorization": f"Bearer {self.cred.access}"},
                             responses_body(messages, self.model, self.effort))
        except urllib.error.HTTPError as e:
            if e.code == 401:
                raise _Unauthorized()
            raise LlmError(_error_text(e.code, e.read().decode("utf-8", "replace"), "chatgpt"))
        answer, thought = [], 0
        with resp:
            for data in _sse_data(resp, cancelled):
                ev = parse_responses_event(data)
                if ev is None:
                    continue
                kind, value = ev
                if kind == "failed":
                    raise LlmError(value)
                if kind == "done":
                    break
                if kind == "text":
                    answer.append(value)
                else:
                    thought += len(value)
                on_progress("".join(answer), thought)
        text = "".join(answer)
        if not text.strip():
            raise LlmError("The model sent no answer (it may have run out of tokens while thinking). Try a lower reasoning effort.")
        return text


# ------------------------------------------------------------------------------------ OpenAI-compatible /chat/completions

def chat_body(messages, model, effort=""):
    out = []
    for m in messages:
        if not m.get("images"):
            out.append({"role": m["role"], "content": m["text"]})
        else:
            parts = [{"type": "text", "text": m["text"]}]
            parts += [{"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{img}"}} for img in m["images"]]
            out.append({"role": m["role"], "content": parts})
    body = {"model": model, "stream": True, "messages": out}
    if effort:
        body["reasoning_effort"] = effort
    return body


def parse_chat_delta(data):
    """(content, reasoning) of one chunk, or None. Reasoning models send `reasoning_content` or `reasoning`."""
    try:
        d = ((json.loads(data).get("choices") or [{}])[0]).get("delta") or {}
    except (ValueError, AttributeError, IndexError):
        return None
    return d.get("content") or "", d.get("reasoning_content") or d.get("reasoning") or ""


class CompatLlm:
    def __init__(self, base_url, api_key, model, effort="", opener=_post):
        self.base, self.key, self.model, self.effort, self.post = base_url.rstrip("/"), api_key, model, effort, opener

    def complete(self, messages, on_progress=lambda answer, thought: None, cancelled=lambda: False):
        last = None
        for attempt in range(3):
            started = []
            try:
                return self._once(messages, lambda a, t: (started.append(1), on_progress(a, t)), cancelled)
            except (LlmError, Cancelled):
                raise
            except OSError as e:
                if started:
                    raise LlmError(f"The connection to the model server dropped while it was answering ({e}). Try again.")
                last = e
                time.sleep(1 + attempt)
        raise LlmError(f"Cannot reach the model server: {last}.")

    def _once(self, messages, on_progress, cancelled):
        try:
            resp = self.post(f"{self.base}/chat/completions", {"Authorization": f"Bearer {self.key}"},
                             chat_body(messages, self.model, self.effort))
        except urllib.error.HTTPError as e:
            raise LlmError(_error_text(e.code, e.read().decode("utf-8", "replace"), "compat"))
        answer, thought = [], 0
        with resp:
            for data in _sse_data(resp, cancelled):
                if data == "[DONE]":
                    break
                d = parse_chat_delta(data)
                if not d:
                    continue
                content, reasoning = d
                thought += len(reasoning)
                if content:
                    answer.append(content)
                if content or reasoning:
                    on_progress("".join(answer), thought)
        text = "".join(answer)
        if not text.strip():
            raise LlmError("The model sent no answer (it may have run out of tokens while thinking). Try a lower reasoning effort.")
        return text


def make_llm(spec):
    """spec: the `llm` object of a job request. Raises LlmError for a request that cannot work."""
    try:
        kind = spec["kind"]
        if kind == "chatgpt":
            return ResponsesLlm(ChatGptCredential.from_json(spec["credential"]), str(spec["model"]), str(spec.get("effort", "")))
        if kind == "compat":
            return CompatLlm(str(spec["baseUrl"]), str(spec["apiKey"]), str(spec["model"]), str(spec.get("effort", "")))
    except (KeyError, TypeError, ValueError):
        pass
    raise LlmError("The job did not say which language model to use.")
