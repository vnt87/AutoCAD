"""The design loop of the mobile app, run by the build server (jobs.py): ask the model for a model.py, build it, and when the
build fails show the model the error and let it fix its own code, up to `max_attempts` builds. A model that builds but breaks
one of its own checks (checks.py) goes back once with the measured values. A port of the phone's
`ai/Agent.kt` (`DesignAgent.step`), moved here so a job finishes while the phone sleeps."""
from __future__ import annotations

import json
import re

from . import checks
from .llm import LlmError

NO_TEXT = "Here is your model."
QUESTIONS_BLOCK = re.compile(r"```questions[ \t]*\r?\n(.*?)```", re.S)
CODE_BLOCK = re.compile(r"```(?:python|py)?[ \t]*\r?\n(.*?)```", re.S)


class AgentFailure(Exception):
    """Shown to the person as it is."""


def user_text(request, current_code):
    if current_code is None:
        return request
    return f"{request}\n\nThe current model.py:\n```python\n{current_code.strip()}\n```"


def extract_code(reply):
    """The last code block of a reply that looks like a model (the model may show a short snippet before it)."""
    blocks = [m.group(1).strip() for m in CODE_BLOCK.finditer(reply)]
    return next((b for b in reversed(blocks) if "add_part" in b), None)


def extract_questions(reply):
    """The questions of a ```questions block (a JSON list), at most 4. Empty when there is none or it is damaged."""
    m = QUESTIONS_BLOCK.search(reply)
    if not m:
        return []
    try:
        items = json.loads(m.group(1).strip())
    except ValueError:
        return []
    out = []
    for o in items[:4] if isinstance(items, list) else []:
        if not isinstance(o, dict) or not str(o.get("question", "")).strip():
            continue
        options = []
        for x in (o.get("options") or [])[:6] if isinstance(o.get("options"), list) else []:
            if isinstance(x, dict) and str(x.get("label", "")).strip():
                options.append({"label": str(x["label"]), "description": str(x.get("description", ""))})
            elif isinstance(x, str) and x.strip():
                options.append({"label": x, "description": ""})
        out.append({"question": str(o["question"]), "header": str(o.get("header", "")), "options": options,
                    "multi": bool(o.get("multi", o.get("multiSelect", False)))})
    return out


def describe(reply):
    """The reply without its code blocks."""
    text = re.sub(r"\n{3,}", "\n\n", CODE_BLOCK.sub("", reply)).strip()
    return text or NO_TEXT


def step(llm, build, system_prompt, request, history, current_code, images=(), on_event=lambda *a: None,
         cancelled=lambda: False, max_attempts=4):
    """Returns {"kind": "built", summary, code, build} or {"kind": "asked", intro, questions}.

    llm.complete(messages, on_progress, cancelled) -> reply text; build(code) -> the result dict of server.run_build.
    on_event(phase, attempt, thought_chars, answer_chars, error)."""
    convo = [{"role": "system", "text": system_prompt}]
    for u, a in history:
        convo.append({"role": "user", "text": u})
        convo.append({"role": "assistant", "text": a})
    convo.append({"role": "user", "text": user_text(request, current_code), "images": list(images)})

    good = None  # a model that builds although a check failed: the answer if the correction does not work out
    for attempt in range(1, max_attempts + 1):
        on_event("writing", attempt, 0, 0, None)
        try:
            reply = llm.complete(convo, lambda answer, thought: on_event("writing", attempt, thought, len(answer), None), cancelled)
        except LlmError:
            if good:
                return good
            raise
        code = extract_code(reply)
        if code is None and attempt == 1:
            qs = extract_questions(reply)
            if qs:
                intro = describe(QUESTIONS_BLOCK.sub("", reply))
                return {"kind": "asked", "intro": "" if intro == NO_TEXT else intro, "questions": qs}
        if code is None:
            convo.append({"role": "assistant", "text": reply})
            convo.append({"role": "user", "text": "I could not find a ```python code block with the complete model.py. "
                                                  "Send the complete model.py in one ```python block."})
            on_event("fixing", attempt, 0, 0, "The answer had no code block.")
            continue
        on_event("building", attempt, 0, 0, None)
        result = build(code)
        if result.get("ok"):
            out = {"kind": "built", "summary": describe(reply), "code": code, "build": result}
            broken = checks.failures_text(result.get("checks") or {})
            if not broken or good or attempt == max_attempts:
                # the correction counts only when it is not worse than what it corrects
                return good if good and _broken(result) > _broken(good["build"]) else out
            good = out
            on_event("fixing", attempt, 0, 0, "A check did not hold.")
            convo.append({"role": "assistant", "text": reply})
            convo.append({"role": "user", "text": f"The model builds, but these checks do not hold:\n{broken}\nCorrect the geometry, "
                                                  "or the check if it asks for the wrong thing, and send the complete corrected "
                                                  "model.py in one ```python block."})
            continue
        message = build_error_text(result)
        on_event("fixing", attempt, 0, 0, message)
        convo.append({"role": "assistant", "text": reply})
        convo.append({"role": "user", "text": f"The build failed:\n```\n{message}\n```\nFix the cause and send the complete "
                                              "corrected model.py in one ```python block."})
    if good:
        return good
    raise AgentFailure(f"The model did not produce a model that builds after {max_attempts} tries. "
                       "Try again, or describe the part more simply.")


def _broken(result):
    c = result.get("checks") or {}
    return c.get("failed", 0) + c.get("invalid", 0)


def build_error_text(result):
    """The failure of a build written for the language model: kind, file and line, the end of the traceback
    (the same text the phone made from the server's answer)."""
    e = result.get("error") or {}
    where = ":".join(str(x) for x in (e.get("file") if e.get("file") not in (None, "", "null") else None,
                                        e.get("line") if (e.get("line") or 0) > 0 else None) if x)
    tb = (e.get("traceback") or "").strip()[-2500:]
    text = f"{e.get('kind') or 'Error'}: {e.get('message') or ''}"
    if where:
        text += f" ({where})"
    if tb:
        text += "\n" + tb
    return text
