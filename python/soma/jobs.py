"""Design jobs of the mobile app: the server runs the whole loop (write the model, build, fix errors) on its own, so a job
finishes while the phone sleeps. The phone submits a job, polls it while it is open and picks the result up when it comes back.

The language model's credentials come with the job and live in memory only. The one thing kept on disk is a ChatGPT sign-in
the server had to refresh: refresh tokens can rotate, so the phone has to get the new ones (it fetches them with the job and
confirms with `ack`)."""
from __future__ import annotations

import json
import os
import re
import threading
import time
import uuid
from pathlib import Path

from . import agent as design_agent
from . import llm as llms

KEEP_FINISHED_SECONDS = 7 * 24 * 3600
JOB_ID_RE = re.compile(r"^[0-9a-f]{32}$")
MAX_IMAGES = 8
MAX_HISTORY = 60
# what the phone may read, everything else (the images, the model's credentials) stays server side
PUBLIC = ("id", "designId", "state", "phase", "attempt", "thoughtChars", "answerChars", "lastError", "outcome", "error",
          "credential", "created", "updated")


class JobError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code, self.message = code, message


class JobManager:
    def __init__(self, build, data_dir=None, pin=lambda bid: None, unpin=lambda bid: None, max_running=2):
        """build(code) -> result dict of server.run_build; pin / unpin keep a finished build downloadable until the phone has it."""
        self._build, self._pin, self._unpin = build, pin, unpin
        self._lock = threading.Lock()
        self._slots = threading.Semaphore(max_running)
        self._jobs: dict[str, dict] = {}
        self._cancel: dict[str, threading.Event] = {}
        self._dir = Path(data_dir) / "jobs" if data_dir else None
        if self._dir:
            self._dir.mkdir(parents=True, exist_ok=True)
            self._load()

    # ------------------------------------------------------------------------------------------------------ storage

    def _load(self):
        for f in self._dir.glob("*.json"):
            try:
                job = json.loads(f.read_text(encoding="utf-8"))
                if not JOB_ID_RE.match(job["id"]):
                    continue
            except (ValueError, KeyError, OSError):
                continue  # a damaged file is skipped
            if job["state"] in ("queued", "running"):
                job.update(state="failed", error="The server restarted while it was working on this. Try again.", updated=time.time())
                self._write(job)
            self._jobs[job["id"]] = job

    def _write(self, job):
        if not self._dir:
            return
        tmp = self._dir / f"{job['id']}.json.tmp"
        tmp.write_text(json.dumps(job), encoding="utf-8")
        os.replace(tmp, self._dir / f"{job['id']}.json")

    def _prune(self):
        now = time.time()
        for jid in [j for j, r in self._jobs.items() if r["state"] not in ("queued", "running") and now - r["updated"] > KEEP_FINISHED_SECONDS]:
            self._forget(jid)

    def _forget(self, jid):
        job = self._jobs.pop(jid, None)
        if job and (job.get("outcome") or {}).get("buildId"):
            self._unpin(job["outcome"]["buildId"])
        if self._dir:
            (self._dir / f"{jid}.json").unlink(missing_ok=True)

    def _update(self, job, **fields):
        with self._lock:
            job.update(fields, updated=time.time())
            self._write(job)

    # --------------------------------------------------------------------------------------------------------- api

    def submit(self, spec):
        """Validates the request and starts the job. Returns its id."""
        try:
            request = spec["request"]
            history = [(str(u), str(a)) for u, a in spec.get("history", [])][-MAX_HISTORY:]
            images = [str(i) for i in spec.get("images", [])]
            system_prompt = spec["systemPrompt"]
            code = spec.get("code")
            if not isinstance(request, str) or not request.strip() or not isinstance(system_prompt, str) or len(images) > MAX_IMAGES:
                raise ValueError
            if code is not None and not isinstance(code, str):
                raise ValueError
            model = llms.make_llm(spec["llm"])
        except llms.LlmError as e:
            raise JobError(400, e.args[0])
        except (KeyError, TypeError, ValueError):
            raise JobError(400, "Malformed job request")
        jid = uuid.uuid4().hex
        now = time.time()
        job = dict(id=jid, designId=str(spec.get("designId", ""))[:64], state="queued", phase="queued", attempt=0, thoughtChars=0,
                   answerChars=0, lastError=None, outcome=None, error=None, credential=None, created=now, updated=now)
        cancel = threading.Event()
        with self._lock:
            self._prune()
            self._jobs[jid] = job
            self._cancel[jid] = cancel
            self._write(job)
        threading.Thread(target=self._run, args=(job, model, system_prompt, request, history, code, images, cancel),
                         name=f"job-{jid[:8]}", daemon=True).start()
        return jid

    def get(self, jid):
        with self._lock:
            job = self._jobs.get(jid)
            return {k: job.get(k) for k in PUBLIC} if job else None

    def cancel(self, jid):
        with self._lock:
            job = self._jobs.get(jid)
            ev = self._cancel.get(jid)
        if not job:
            return False
        if ev:
            ev.set()
        return True

    def ack(self, jid):
        """The phone has the result (and any new sign-in): the job no longer has to keep them."""
        with self._lock:
            job = self._jobs.get(jid)
            if not job:
                return False
            bid = (job.get("outcome") or {}).get("buildId")
            job["credential"] = None
            job["updated"] = time.time()
            self._write(job)
        if bid:
            self._unpin(bid)
        return True

    # --------------------------------------------------------------------------------------------------------- run

    def _run(self, job, model, system_prompt, request, history, code, images, cancel):
        with self._slots:
            if cancel.is_set():
                return self._finish(job, "cancelled", model)
            self._update(job, state="running", phase="writing")

            def on_event(phase, attempt, thought, answer, error):
                fields = dict(phase=phase, attempt=attempt, thoughtChars=thought, answerChars=answer)
                if error is not None:
                    fields["lastError"] = error.splitlines()[0][:160] if error else None
                with self._lock:  # progress is for the screen: kept in memory, written with the next real change
                    job.update(fields, updated=time.time())

            try:
                out = design_agent.step(model, self._build, system_prompt, request, history, code, images, on_event, cancel.is_set)
            except llms.Cancelled:
                return self._finish(job, "cancelled", model)
            except (llms.LlmError, design_agent.AgentFailure) as e:
                return self._finish(job, "failed", model, error=str(e))
            except Exception as e:  # noqa: BLE001 - a job never takes the server down
                return self._finish(job, "failed", model, error=f"Something went wrong on the server: {type(e).__name__}: {e}")
            if cancel.is_set():
                return self._finish(job, "cancelled", model)
            if out["kind"] == "asked":
                outcome = dict(kind="asked", intro=out["intro"], questions=out["questions"])
            else:
                b = out["build"]
                self._pin(b["id"])
                outcome = dict(kind="built", summary=out["summary"], code=out["code"], buildId=b["id"],
                               parts=[p.get("name", "") if isinstance(p, dict) else str(p) for p in b.get("parts", [])],
                               warnings=[str(w) for w in b.get("warnings", [])],
                               params=[p for p in b.get("params", []) if isinstance(p, dict)])  # the app's sliders
                if b.get("checks"):
                    outcome["checks"] = b["checks"]
            self._finish(job, "done", model, outcome=outcome)

    def _finish(self, job, state, model, outcome=None, error=None):
        cred = getattr(model, "cred", None)
        fields = dict(state=state, phase=state, outcome=outcome, error=error)
        if cred is not None and cred.refreshed:
            fields["credential"] = cred.to_json()  # the phone's old refresh token may be dead by now
        self._update(job, **fields)
        with self._lock:
            self._cancel.pop(job["id"], None)
