"""`soma share`: the model as one HTML file to look at (ROADMAP-2.0 Stage 7).

The file has the 3D model, the build plan and the viewer in it. It opens from the disk in any current browser, without LazyCAD and
without a connection. The source code is only in it when it was asked for (`--source`). The page can load nothing and send
nothing: its Content-Security-Policy allows the one script in it, by its hash, and no connection.

Optionally the page goes to one's own server (`soma serve-http` with a data folder, `store.py`) and gets a link that can be taken
back: `--server`, `--stop`. The token of the server comes from SOMA_SERVER_TOKEN, never from the command line.

The page is `rust/viewer/src/share.ts`, built with `npm run build:share` into `data/share.js`."""
import base64
import gzip
import hashlib
import html
import json
import os
import time
import urllib.error
import urllib.request
from pathlib import Path

BUNDLE = Path(__file__).with_name("data") / "share.js"
MAX_SOURCE = 2 * 1024 * 1024
# the viewer is part of LazyCAD: who gets the page also gets to know where its source is (GPL, section 6)
NOTICE = ("The model and the plan in this page belong to who made them. The viewer in it is part of LazyCAD, a fork of SOMA by Kai "
          "Jungsthoefel, GPL-3.0-or-later, source: https://github.com/vnt87/AutoCAD. It contains three.js (Copyright 2010-2025 "
          "three.js authors, MIT) and three-mesh-bvh (Copyright 2018 Garrett Johnson, MIT).")


class ShareError(Exception):
    pass


def _json(data):
    """JSON that nothing in it can end the script element of: names and notes come from the model."""
    return json.dumps(data, ensure_ascii=False).replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def page(design, glb):
    """The HTML of `design` (see `share.ts`) with the bytes of the viewer's GLB."""
    try:
        script = BUNDLE.read_text(encoding="utf-8")
    except OSError:
        raise ShareError("The viewer for shared pages is missing in this installation (soma/data/share.js).") from None
    script = script.replace("</script", "<\\/script").replace("<!--", "<\\!--")
    digest = base64.b64encode(hashlib.sha256(script.encode("utf-8")).digest()).decode("ascii")
    policy = f"default-src 'none'; script-src 'sha256-{digest}'; style-src 'unsafe-inline'; img-src data: blob:; form-action 'none'; base-uri 'none'"
    model = base64.b64encode(gzip.compress(glb, 9, mtime=0)).decode("ascii")
    return "".join((
        f"<!DOCTYPE html>\n<!-- {NOTICE} -->\n<html lang=\"en\"><head><meta charset=\"utf-8\">\n",
        f"<meta http-equiv=\"Content-Security-Policy\" content=\"{policy}\">\n",
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\"><meta name=\"referrer\" content=\"no-referrer\">\n",
        f"<title>{html.escape(design['title'])}</title></head><body>\n",
        f"<script type=\"application/json\" id=\"design\">{_json(design)}</script>\n",
        f"<script type=\"text/plain\" id=\"glb\">{model}</script>\n",
        f"<script>{script}</script>\n</body></html>\n"))


def _source(root):
    """What the model is written in: the entry file, parts/, the values and edits, make/plan.py. Nothing else of the folder."""
    from . import build
    try:
        entry = build.read_project_json(root).get("entry") or "model.py"
    except build.BuildError:
        entry = "model.py"
    files, total = [], 0
    for f in [root / entry, *sorted((root / "parts").rglob("*.py")), root / "parameters.json", root / "edits.json", root / "make" / "plan.py"]:
        if not f.is_file() or not f.resolve().is_relative_to(root):
            continue
        text = f.read_text(encoding="utf-8", errors="replace")
        total += len(text)
        if total > MAX_SOURCE:
            raise ShareError("The source code is too large for a page (more than 2 MB).")
        files.append(dict(name=f.relative_to(root).as_posix(), text=text))
    return files


def make(root, title=None, source=False):
    """Builds the model and returns (html, title)."""
    from . import build, plan, registry
    root = Path(root).resolve()
    res = build.run_build(root, reuse=False)
    if res["status"] != "ok":
        e = res["error"]
        raise ShareError(f"The model does not build: {e['message']}" + (f" ({e['file']}:{e['line']})" if e.get("file") and e.get("line") else ""))
    parts = list(registry.REGISTRY)
    title = " ".join((title or build.read_project_json(root).get("name") or root.name).split())[:120] or "Model"
    made = None
    try:
        plan._load(root)
        made = plan.analyse(root, parts)
        made = {k: made[k] for k in ("make", "buy", "steps", "own_steps")}
        for s in made["steps"]:
            s.pop("stale", None)  # for the person who works on the model
    except plan.PlanError:
        pass  # a plan with a mistake in it does not cost the page, the Make panel says what is wrong
    design = dict(title=title, created=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), parts=[p["name"] for p in parts], plan=made,
                  files=_source(root) if source else [])
    return page(design, (root / ".soma" / "model.glb").read_bytes()), title


# ---- a link on one's own server -------------------------------------------------------------------------------------

def _request(server, method, path, data=None, ctype="text/html; charset=utf-8", title=None):
    token = os.environ.get("SOMA_SERVER_TOKEN", "")
    if not token:
        raise ShareError("Set SOMA_SERVER_TOKEN to the token of the server.")
    if not server.startswith(("http://", "https://")):
        raise ShareError("The server is an address like https://example.org:8787.")
    headers = {"Authorization": f"Bearer {token}", "Content-Type": ctype}
    if title:
        headers["X-Title"] = base64.b64encode(title.encode("utf-8")).decode("ascii")
    try:
        with urllib.request.urlopen(urllib.request.Request(server.rstrip("/") + path, data=data, method=method, headers=headers), timeout=120) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        try:
            why = json.loads(e.read()).get("error")
        except ValueError:
            why = None
        raise ShareError(f"The server refused it: {why or e}") from None
    except (OSError, ValueError) as e:
        raise ShareError(f"The server did not answer: {e}") from None


def publish(server, text, title):
    r = _request(server, "POST", "/v1/shares", text.encode("utf-8"), title=title)
    return dict(id=r["id"], url=server.rstrip("/") + r["path"])


def stop(server, share_id):
    if not share_id.replace("-", "").replace("_", "").isalnum():
        raise ShareError("That is not the id of a link.")
    _request(server, "DELETE", f"/v1/shares/{share_id}")


def listed(server):
    return _request(server, "GET", "/v1/shares")["shares"]
