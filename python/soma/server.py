"""`soma serve-http`: a small build service for the mobile app (android/).

The phone writes a CadQuery model with an LLM and sends the files here; this runs `soma build` on them and returns the
GLB for the viewer. It executes Python that a language model wrote, so run it in a container without network access and
with limited CPU and memory (python/Dockerfile), never on a machine with data you care about.

  POST /v1/build        {"files": {"model.py": "..."}}  ->  {ok, id, parts, warnings, error?, log?}
  GET  /v1/build/<id>/model.glb | model.map.json
  POST /v1/jobs         a whole design job (write the model, build, fix errors) that the server finishes on its own, even
                        when the phone goes to sleep: {designId, request, history, code, images, systemPrompt, llm} -> {jobId}
  GET  /v1/jobs/<id>    its progress and, when done, the outcome (a build id or the model's questions)
  POST /v1/jobs/<id>/ack  the phone has the result;  DELETE /v1/jobs/<id>  stop it
  GET  /v1/health
  GET  /dl, /dl/lazycad-mobile.apk   download page for the app (only with --apk-dir / SOMA_APK_DIR)

With --data-dir / SOMA_DATA_DIR the server is also the app's cloud (store.py): designs, their model files, photos and
versions under /v1/designs, and exports of a model.py under POST /v1/export {files, format: step|stl|3mf|obj|glb},
and POST /v1/print {files, printer?} (a model ready for a slicer: parts turned to stand well and laid out on one plate as print.3mf,
with a report of walls, overhangs and bed fit; the file is GET /v1/build/<id>/print.3mf).

What can be done with a finished model, each a `soma` command on the files that are sent:
  GET  /v1/printers     the known printers {printers: [{id, name, bed, nozzle}]}
  POST /v1/analyze      {files, kind: "stress", test: {hold, load, amount, unit, dir, material, safety}} (stressform.py) -> {ok, id, result},
                        with the colored model as result.glb; {files, kind: "stability"} -> {ok, id, result}
  POST /v1/plan         {files, title?} -> {ok, id, plan}, and the plan as plan.pdf
  POST /v1/scene        {files} -> {ok, id, scene}, and the scene for the physics as scene.json

Every request except /v1/health and /dl needs `Authorization: Bearer <token>` (SOMA_SERVER_TOKEN). /dl hands out the newest
.apk of the folder to anyone who can reach the server, so keep the port on a private network (Tailscale) and the folder
free of anything but the app.
"""
import base64
import gzip
import hmac
import html
import http.server
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import uuid
import zipfile
from pathlib import Path

from . import jobs as jobmod
from . import store as storage
from . import stressform

MAX_BODY = 2 * 1024 * 1024          # request: the model's source files
MAX_JOB_BODY = 24 * 1024 * 1024     # a job carries the reference photos (base64)
MAX_FILES = 40
BUILD_SECONDS = 180                 # one build, then the process is killed
PACK_FROM = 64 * 1024               # answers above this size are sent compressed when the client can read that
PACK_TYPES = ("application/octet-stream", "application/json")
TOOL_SECONDS = 600                  # a stress test or a scene of a large model
KEEP_SECONDS = 30 * 60              # how long a finished build stays downloadable
KEEP_COUNT = 20
SAFE_NAME = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_.\-]*(/[A-Za-z0-9_][A-Za-z0-9_.\-]*)*$")
ALLOWED_SUFFIX = {".py", ".json", ".txt", ".md"}
RESULT_FILES = {"model.glb": "application/octet-stream", "model.map.json": "application/json",
                "print.3mf": "model/3mf", "print.json": "application/json", "print.glb": "application/octet-stream",
                "result.glb": "application/octet-stream", "plan.pdf": "application/pdf", "scene.json": "application/json", "share.html": "text/html; charset=utf-8"}
# What this server can do, for the app to show only what works (GET /v1/health)
FEATURES = ["params", "print", "checks", "printers", "analyze", "plan", "scene", "share"]

_build_lock = threading.Lock()      # one build at a time: OCCT and the mesher already use all cores
_state_lock = threading.Lock()
_results: dict[str, dict] = {}      # id -> {dir, time}
_pinned: set[str] = set()            # builds of finished jobs the phone has not collected yet: not pruned


def _clean_name(name):
    if not isinstance(name, str) or len(name) > 120 or not SAFE_NAME.match(name):
        return None
    if ".." in name.split("/") or Path(name).suffix.lower() not in ALLOWED_SUFFIX:
        return None
    return name


def _prune(root_dir):
    now = time.time()
    with _state_lock:
        old = [i for i, r in _results.items() if now - r["time"] > KEEP_SECONDS]
        extra = sorted(_results, key=lambda i: _results[i]["time"])[:max(0, len(_results) - KEEP_COUNT)]
        for i in (set(old) | set(extra)) - _pinned:
            shutil.rmtree(_results.pop(i)["dir"], ignore_errors=True)


def _make_project(files, work_root):
    project = Path(tempfile.mkdtemp(prefix="b-", dir=work_root))
    for name, text in files.items():
        target = project / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8", newline="\n")
    return project


def run_build(files, work_root):
    """Writes the files into a new project folder and builds it in a child process (timeout, no shared state).
    Returns (response dict, project dir or None)."""
    project = _make_project(files, work_root)
    cmd = [sys.executable, "-m", "soma", "build", "--project", str(project), "--json", "--force"]
    try:
        with _build_lock:
            p = subprocess.run(cmd, capture_output=True, text=True, timeout=BUILD_SECONDS, cwd=str(project))
    except subprocess.TimeoutExpired:
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=dict(kind="Timeout", message=f"The build took longer than {BUILD_SECONDS} s and was stopped.", traceback="")), None
    res = None
    for line in reversed(p.stdout.splitlines()):  # the JSON result is the last line, models may print before it
        if line.startswith("{"):
            try:
                res = json.loads(line)
                break
            except ValueError:
                pass
    if res is None:
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=dict(kind="BuildCrash", message="The build process ended without a result.",
                                          traceback=(p.stderr or p.stdout)[-4000:])), None
    if res.get("status") != "ok":
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=res.get("error") or {"kind": "Error", "message": "Build failed", "traceback": ""},
                    warnings=res.get("warnings", [])), None
    checked = _run_checks(project) if res.get("checks") else None
    bid = uuid.uuid4().hex
    with _state_lock:
        _results[bid] = dict(dir=project, time=time.time())
    return dict(ok=True, id=bid, parts=res.get("parts", []), warnings=res.get("warnings", []),
                params=res.get("params", []), glb_bytes=res.get("glb_bytes"), **({"checks": checked} if checked else {})), project


def _run_checks(project):
    """The model's own checks (soma check) after a build that worked, or None: a check never costs the build."""
    try:
        with _build_lock:
            p = subprocess.run([sys.executable, "-m", "soma", "check", "--project", str(project), "--json"],
                               capture_output=True, text=True, timeout=BUILD_SECONDS, cwd=str(project))
    except subprocess.TimeoutExpired:
        return None
    for line in reversed(p.stdout.splitlines()):
        if line.startswith("{"):
            try:
                res = json.loads(line)
                return res if res.get("status") == "ok" else None
            except ValueError:
                pass
    return None


def pin_build(bid):
    with _state_lock:
        _pinned.add(bid)


def unpin_build(bid):
    """The phone has the job's result: the build stays 30 more minutes (the phone commits it to the cloud copy next)."""
    with _state_lock:
        _pinned.discard(bid)
        if bid in _results:
            _results[bid]["time"] = time.time()


def _result_file(bid, name):
    with _state_lock:
        r = _results.get(bid)
    if not r or name not in RESULT_FILES:
        return None
    p = Path(r["dir"]) / ".soma" / name
    return p if p.is_file() else None


def run_print(files, printer, work_root, keep_orientation=False):
    """Builds the files, turns the parts so they print well, lays them out on one plate and checks them for a printer
    (soma print). Returns (response dict, project dir or None); the 3MF is served as /v1/build/<id>/print.3mf."""
    project = _make_project(files, work_root)
    cmd = [sys.executable, "-m", "soma", "print", "--project", str(project), "--printer", json.dumps(printer)]
    if keep_orientation:
        cmd.append("--keep-orientation")
    try:
        with _build_lock:
            p = subprocess.run(cmd, capture_output=True, text=True, timeout=BUILD_SECONDS, cwd=str(project))
    except subprocess.TimeoutExpired:
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=dict(kind="Timeout", message=f"Preparing the print took longer than {BUILD_SECONDS} s and was stopped.")), None
    report = None
    for line in reversed(p.stdout.splitlines()):  # the report is the last JSON line, models may print before it
        if line.startswith("{"):
            try:
                report = json.loads(line)
                break
            except ValueError:
                pass
    if p.returncode != 0 or report is None or not (project / ".soma" / "print.3mf").is_file():
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=dict(kind="PrintFailed", message=(p.stderr or p.stdout).strip()[-1500:] or "Nothing was prepared.")), None
    pid = uuid.uuid4().hex
    with _state_lock:
        _results[pid] = dict(dir=project, time=time.time())
    return dict(ok=True, id=pid, report=report), project


def _last_json(text):
    """The answer of a `soma ... --json` call: the last line that is an object (a model may print before it)."""
    for line in reversed(text.splitlines()):
        if line.startswith("{"):
            try:
                return json.loads(line)
            except ValueError:
                pass
    return None


class ToolError(Exception):
    pass


def _soma(project, *args):
    """Runs one `soma` command in the project and returns its JSON answer, or ToolError with what it said."""
    cmd = [sys.executable, "-m", "soma", *args, "--project", str(project), "--json"]
    try:
        with _build_lock:
            p = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=TOOL_SECONDS, cwd=str(project),
                               env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    except subprocess.TimeoutExpired:
        raise ToolError(f"This took longer than {TOOL_SECONDS // 60} minutes and was stopped.") from None
    res = _last_json(p.stdout)
    if p.returncode != 0 or res is None:
        raise ToolError("\n".join((p.stderr.strip() or p.stdout.strip()).splitlines()[-3:])[-1500:] or "It ended without a result.")
    return res


def _analyze(project, body):
    if body.get("kind") == "stability":
        return dict(result=_soma(project, "analyze", "stability"))
    study = project / "analyses" / "stress-test.py"
    study.parent.mkdir(exist_ok=True)
    study.write_text(stressform.study(body.get("test")), encoding="utf-8", newline="\n")
    meta = _soma(project, "analyze", "fem", "analyses/stress-test.py")
    shutil.copyfile(project / meta["file"], project / ".soma" / "result.glb")
    return dict(result=meta)


def _plan(project, body):
    res = _soma(project, "plan", "build")
    title = body.get("title")
    title = title[:80] if isinstance(title, str) and title.strip() else "Build plan"
    try:
        _soma(project, "plan", "pdf", "--out", str(project / ".soma" / "plan.pdf"), "--title", title)
    except ToolError as e:  # the plan itself is there: a page that cannot be drawn does not cost it
        return dict(plan=res, pdf_error=str(e))
    return dict(plan=res)


def _scene(project, body):
    res = _soma(project, "scene", "build")
    if not res.get("scenes"):
        raise ToolError("There is nothing in this model that physics could move.")
    first = res["scenes"][0]
    shutil.copyfile(project / ".soma" / "scenes" / f"{first['id']}.json", project / ".soma" / "scene.json")
    return dict(scene=first)


def _share(project, body):
    """The page to look at (share.py). With `link` the server also keeps it and answers where (the handler does that)."""
    title = body.get("title")
    title = title[:120] if isinstance(title, str) and title.strip() else "Model"
    _soma(project, "share", "--out", str(project / ".soma" / "share.html"), "--title", title, *(["--source"] if body.get("source") is True else []))
    return dict(size=(project / ".soma" / "share.html").stat().st_size, title=title)


TOOLS = {"/v1/analyze": _analyze, "/v1/plan": _plan, "/v1/scene": _scene, "/v1/share": _share}


def run_tool(path, files, body, work_root):
    """One of TOOLS on the files of a model. The answer has the id its files are served under, like a build."""
    project = _make_project(files, work_root)
    try:
        (project / ".soma").mkdir(exist_ok=True)
        res = TOOLS[path](project, body)
    except (ToolError, stressform.FormError) as e:
        shutil.rmtree(project, ignore_errors=True)
        return dict(ok=False, error=dict(kind="Failed", message=str(e)))
    except Exception:  # noqa: BLE001 the server goes on; the folder must not stay behind
        shutil.rmtree(project, ignore_errors=True)
        raise
    bid = uuid.uuid4().hex
    with _state_lock:
        _results[bid] = dict(dir=project, time=time.time())
    return dict(ok=True, id=bid, **res)


def _result_step(bid):
    """The STEP assembly of a finished build (output/model.step), or None."""
    with _state_lock:
        r = _results.get(bid)
    p = Path(r["dir"]) / "output" / "model.step" if r else None
    return p if p and p.is_file() else None


EXPORT_FORMATS = {"step": "application/step", "stl": "application/zip", "3mf": "application/zip", "obj": "application/zip",
                  "glb": "model/gltf-binary"}
EXPORT_CHOICES = {"units": {"mm", "cm", "m", "in"}, "up": {"z", "y"}, "detail": {"coarse", "normal", "fine"}}


def run_export(files, fmt, work_root, options=None):
    """Builds the files and writes them in `fmt`. STEP: the whole model as one assembly. Meshes: one file per part
    (slicers want closed bodies), zipped. GLB: the viewer's model. Returns (error dict, None) or (None, (bytes, name))."""
    if fmt == "glb":
        res, project = run_build(files, work_root)
        if not res.get("ok"):
            return res.get("error") or {"kind": "Error", "message": "Build failed"}, None
        return None, ((Path(project) / ".soma" / "model.glb").read_bytes(), "model.glb")
    project = _make_project(files, work_root)
    try:
        cmd = [sys.executable, "-m", "soma", "export", "--project", str(project), "--format", fmt,
               "--assembly" if fmt == "step" else "--all", "--out", "exports"]
        for k, v in (options or {}).items():
            cmd += [f"--{k}", v]
        try:
            with _build_lock:
                p = subprocess.run(cmd, capture_output=True, text=True, timeout=BUILD_SECONDS, cwd=str(project))
        except subprocess.TimeoutExpired:
            return dict(kind="Timeout", message=f"The export took longer than {BUILD_SECONDS} s and was stopped."), None
        out = sorted((project / "exports").glob("*")) if (project / "exports").is_dir() else []
        if p.returncode != 0 or not out:
            return dict(kind="ExportFailed", message=(p.stderr or p.stdout).strip()[-1500:] or "Nothing was exported."), None
        if fmt == "step":
            return None, (out[0].read_bytes(), out[0].name)
        buf = tempfile.SpooledTemporaryFile()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
            for f in out:
                z.write(f, f.name)
        buf.seek(0)
        return None, (buf.read(), f"model-{fmt}.zip")
    finally:
        shutil.rmtree(project, ignore_errors=True)


APK_NAME = "lazycad-mobile.apk"     # the name the phone sees, whatever the file in the folder is called
APK_TYPE = "application/vnd.android.package-archive"
_HOST_OK = re.compile(r"^[A-Za-z0-9.\-]+(:\d{1,5})?$")


def _latest_apk(apk_dir):
    """The newest .apk in the folder, or None."""
    if not apk_dir:
        return None
    try:
        files = [p for p in Path(apk_dir).glob("*.apk") if p.is_file()]
        return max(files, key=lambda p: p.stat().st_mtime) if files else None
    except OSError:
        return None


def _apk_build_id(apk):
    """The build number the app shows in Settings: `assets/buildinfo.txt` inside the APK (a zip). None when it is not there."""
    try:
        with zipfile.ZipFile(apk) as z:
            text = z.read("assets/buildinfo.txt")[:64].decode("ascii", "replace").strip()
    except (OSError, KeyError, zipfile.BadZipFile):
        return None
    return text if re.fullmatch(r"[0-9A-Za-z._-]{1,40}", text) else None


def _landing_page(apk, host):
    """The page behind /dl: one big button and the install steps. Everything dynamic is escaped."""
    if apk:
        st = apk.stat()
        # Hanoi time: UTC+7 all year (no daylight saving), so a fixed offset needs no timezone database in the container
        built = time.strftime("%Y-%m-%d %H:%M Hanoi time", time.gmtime(st.st_mtime + 7 * 3600))
        build = _apk_build_id(apk)
        build_html = f" &middot; build <b>{html.escape(build)}</b>" if build else ""
        button = (f'<a class="btn" href="/dl/{APK_NAME}">Download the app</a>'
                  f'<p class="meta">{st.st_size / 1048576:.1f} MB &middot; built {built}{build_html}</p>')
    else:
        button = '<p class="none">No app has been uploaded to this server yet.</p>'
    server_url = f"http://{host}" if _HOST_OK.match(host or "") else ""
    url_hint = (f'<li>In Settings, set the build server to <code>{html.escape(server_url)}</code> and paste your access token, '
                f'then press Test server.</li>') if server_url else ""
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>LazyCAD Mobile</title>
<style>
:root {{ color-scheme: dark; }}
body {{ margin: 0; padding: 32px 20px; background: #16181c; color: #e6e8eb; font: 16px/1.5 system-ui, sans-serif; }}
main {{ max-width: 480px; margin: 0 auto; }}
h1 {{ font-size: 26px; margin: 0 0 4px; }}
.sub {{ color: #9aa3ad; margin: 0 0 28px; }}
.btn {{ display: block; text-align: center; background: #f0a23a; color: #16181c; font-weight: 600; font-size: 18px;
  padding: 16px; border-radius: 28px; text-decoration: none; }}
.meta, .none {{ color: #9aa3ad; text-align: center; font-size: 14px; margin: 10px 0 0; }}
h2 {{ font-size: 17px; margin: 32px 0 8px; }}
ol {{ padding-left: 22px; color: #c9ced4; }} li {{ margin: 8px 0; }}
code {{ background: #2a2f36; padding: 1px 6px; border-radius: 6px; word-break: break-all; }}
</style></head><body><main>
<h1>LazyCAD Mobile</h1>
<p class="sub">Design 3D parts from a prompt or photos. Debug build.</p>
{button}
<h2>Install</h2>
<ol>
<li>Tap Download. If Chrome warns that this kind of file can be harmful, choose Download anyway.</li>
<li>Open the file. Android asks once to allow Chrome to install apps: allow it, go back and tap Install.</li>
<li>If Play Protect does not know the app, choose Install anyway.</li>
{url_hint}
</ol>
<p class="meta">Installing a newer build over this one keeps your settings.</p>
</main></body></html>""".encode("utf-8")


DESIGN_RE = re.compile(r"^/v1/designs(?:/([0-9a-f-]{1,40}))?(?:/(files|versions|commit)(?:/([A-Za-z0-9_.\-]{1,40}))?)?$")
BUILD_ID_RE = re.compile(r"^[0-9a-f]{32}$")


JOB_RE = re.compile(r"^/v1/jobs(?:/([0-9a-f]{32})(/ack)?)?$")


# What a shared page may do in the browser of whoever opens the link: run its own script and nothing else. The sandbox gives it an origin
# of its own, so that it cannot reach this server in the name of the person who looks at it
SHARE_HEADERS = {"Content-Security-Policy": "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:",
                 "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer"}


def make_handler(token, work_root, apk_dir=None, store=None, jobs=None, shares=None):
    class Handler(http.server.BaseHTTPRequestHandler):
        server_version = "soma-server"

        def log_message(self, fmt, *args):  # no request bodies or tokens in the log, one line per request
            sys.stderr.write("%s %s\n" % (self.address_string(), fmt % args))

        def _send(self, code, body, ctype="application/json", headers=None):
            data = body if isinstance(body, bytes) else json.dumps(body).encode("utf-8")
            # models and results shrink to about a quarter, which counts over a phone's connection; print.3mf and PDF are packed already
            packed = len(data) > PACK_FROM and ctype in PACK_TYPES and "gzip" in self.headers.get("Accept-Encoding", "")
            if packed:
                data = gzip.compress(data, 5)
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            for k, v in (headers or {}).items():
                self.send_header(k, v)
            if packed:
                self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Connection", "close")  # HTTP/1.0 closes anyway; say so, so no client waits to reuse the connection
            self.end_headers()
            self.wfile.write(data)
            self.wfile.flush()
            self._linger(0.5 + min(len(data) / 500_000, 30))

        def _linger(self, seconds):
            """Waits (half a second, longer after a large answer that may still be on its way) for the client to close first. Closing right behind the last byte lost that byte
            between the Android emulator's network and this server, and the app saw "unexpected end of stream"; clients
            that send Connection: close hang up as soon as they have read the answer, so this costs nothing."""
            try:
                self.connection.settimeout(seconds)
                while self.connection.recv(4096):
                    pass
            except OSError:
                pass

        def _authorized(self):
            got = self.headers.get("Authorization", "")
            return bool(token) and hmac.compare_digest(got.encode(), f"Bearer {token}".encode())

        def _body(self, limit):
            try:
                n = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                n = -1
            if n <= 0 or n > limit:
                raise storage.StoreError(413, f"Body must be 1 to {limit} bytes")
            return self.rfile.read(n)

        def _shares(self, method):
            """/v1/shares: the links of the owner. POST takes the page itself (soma share --server) or {"build": id} of a /v1/share."""
            if not shares:
                return self._send(404, dict(error="This server keeps no pages: start it with --data-dir"))
            sid = self.path.removeprefix("/v1/shares").strip("/")
            try:
                if method == "GET" and not sid:
                    return self._send(200, dict(shares=shares.list()))
                if method == "DELETE" and sid:
                    shares.remove(sid)
                    return self._send(200, dict(ok=True))
                if method == "POST" and not sid:
                    data = self._body(storage.MAX_SHARE)
                    try:
                        title = base64.b64decode(self.headers.get("X-Title", "")).decode("utf-8")
                    except ValueError:
                        title = ""
                    if self.headers.get("Content-Type", "").startswith("application/json"):
                        b = json.loads(data)
                        f = _result_file(str(b.get("build")), "share.html") if BUILD_ID_RE.match(str(b.get("build"))) else None
                        if not f:
                            raise storage.StoreError(404, "That page is gone (results are kept for 30 minutes)")
                        data, title = f.read_bytes(), str(b.get("title") or "")
                    sid = shares.add(data, title)
                    return self._send(200, dict(id=sid, path=f"/s/{sid}"))
                self._send(404, dict(error="Not found"))
            except storage.StoreError as e:
                self._send(e.code, dict(error=e.message))
            except (ValueError, AttributeError):
                self._send(400, dict(error="Expected a page, or {build, title}"))

        def _cloud(self, method):
            """/v1/designs...: the app's cloud storage (store.py). The caller has checked the token."""
            if store is None:
                return self._send(404, dict(error="Cloud storage is not enabled on this server (--data-dir)"))
            m = DESIGN_RE.match(self.path.split("?", 1)[0])
            try:
                if not m:
                    raise storage.StoreError(404, "Not found")
                did, sub, arg = m.groups()
                if did is None:
                    if method == "GET":
                        return self._send(200, store.list())
                elif sub is None:
                    if method == "GET":
                        return self._send(200, store.get(did))
                    if method == "PUT":
                        b = json.loads(self._body(storage.MAX_JSON))
                        rev = store.put(did, b.get("baseRev"), b.get("design"))
                        return self._send(200, dict(rev=rev, photos=store.photo_names(did)))
                    if method == "DELETE":
                        store.delete(did)
                        return self._send(200, dict(ok=True))
                elif sub == "files" and arg:
                    if method == "GET":
                        f = store.file(did, arg)
                        if not f:
                            raise storage.StoreError(404, "Not found")
                        return self._send(200, f.read_bytes(), storage.file_kind(arg))
                    if method == "PUT":
                        store.put_file(did, arg, self._body(storage.MAX_PHOTO))
                        return self._send(200, dict(ok=True))
                elif sub == "commit" and method == "POST":
                    bid = json.loads(self._body(4096)).get("buildId")
                    if not isinstance(bid, str) or not BUILD_ID_RE.match(bid):
                        raise storage.StoreError(400, "Expected {buildId}")
                    store.commit(did, _result_file(bid, "model.glb"), _result_step(bid))
                    return self._send(200, dict(ok=True))
                elif sub == "versions":
                    if method == "POST" and not arg:
                        b = json.loads(self._body(4096))
                        return self._send(200, store.snapshot(did, b.get("label")))
                    if method == "GET" and not arg:
                        return self._send(200, store.versions(did))
                    if method == "GET" and arg.isdigit():
                        return self._send(200, store.version(did, arg))
                raise storage.StoreError(404, "Not found")
            except storage.StoreError as e:
                self._send(e.code, dict(error=e.message, **e.extra))
            except (ValueError, AttributeError, TypeError):
                self._send(400, dict(error="Malformed request"))

        def _jobs(self, method):
            """/v1/jobs...: design jobs (jobs.py). The caller has checked the token."""
            m = JOB_RE.match(self.path.split("?", 1)[0])
            if jobs is None or not m:
                return self._send(404, dict(error="Not found"))
            jid, ack = m.groups()
            try:
                if jid is None and method == "POST":
                    return self._send(200, dict(jobId=jobs.submit(json.loads(self._body(MAX_JOB_BODY)))))
                if jid and not ack and method == "GET":
                    job = jobs.get(jid)
                    return self._send(200, job) if job else self._send(404, dict(error="Unknown job"))
                if jid and ack and method == "POST":
                    return self._send(200, dict(ok=True)) if jobs.ack(jid) else self._send(404, dict(error="Unknown job"))
                if jid and not ack and method == "DELETE":
                    return self._send(200, dict(ok=True)) if jobs.cancel(jid) else self._send(404, dict(error="Unknown job"))
                self._send(404, dict(error="Not found"))
            except jobmod.JobError as e:
                self._send(e.code, dict(error=e.message))
            except storage.StoreError as e:
                self._send(e.code, dict(error=e.message))
            except ValueError:
                self._send(400, dict(error="Malformed request"))

        def _export(self):
            try:
                b = json.loads(self._body(MAX_BODY))
                fmt = b["format"]
                assert fmt in EXPORT_FORMATS
                clean = {}
                for k, v in b["files"].items():
                    k2 = _clean_name(k)
                    assert k2 and isinstance(v, str)
                    clean[k2] = v
                assert "model.py" in clean and len(clean) <= MAX_FILES
                opts = {k: b[k] for k in EXPORT_CHOICES if b.get(k)}
                assert all(v in EXPORT_CHOICES[k] for k, v in opts.items())
            except storage.StoreError as e:
                return self._send(e.code, dict(error=e.message))
            except Exception:  # noqa: BLE001
                return self._send(400, dict(error=f'Expected {{"files": {{"model.py": "..."}}, "format": one of {sorted(EXPORT_FORMATS)}}}'))
            err, out = run_export(clean, fmt, work_root, opts if fmt in ("stl", "3mf", "obj") else None)
            if err:
                return self._send(422, dict(error=err.get("message", "Export failed"), kind=err.get("kind", "Error")))
            data, name = out
            self._send(200, data, EXPORT_FORMATS[fmt], {"Content-Disposition": f'attachment; filename="{name}"'})

        def _print(self):
            """POST /v1/print {files, printer?: preset name or {name, bed, nozzle}, keepOrientation?} -> {ok, id, report} (printprep.py)."""
            try:
                b = json.loads(self._body(MAX_BODY))
                clean = {}
                for k, v in b["files"].items():
                    k2 = _clean_name(k)
                    assert k2 and isinstance(v, str)
                    clean[k2] = v
                assert "model.py" in clean and len(clean) <= MAX_FILES
            except storage.StoreError as e:
                return self._send(e.code, dict(error=e.message))
            except Exception:  # noqa: BLE001
                return self._send(400, dict(error='Expected {"files": {"model.py": "..."}, "printer": {"name", "bed", "nozzle"}}'))
            from . import printprep
            printer, err = printprep.check_printer(b["printer"]) if b.get("printer") else (printprep.A1_MINI, None)
            if err:
                return self._send(400, dict(error=err))
            _prune(work_root)
            res, _ = run_print(clean, printer, work_root, bool(b.get("keepOrientation")))
            self._send(200, res)

        def _tool(self):
            """POST /v1/analyze, /v1/plan, /v1/scene: the files of the model and what to do with them."""
            try:
                b = json.loads(self._body(MAX_BODY))
                clean = {}
                for k, v in b["files"].items():
                    k2 = _clean_name(k)
                    assert k2 and isinstance(v, str)
                    clean[k2] = v
                assert "model.py" in clean and len(clean) <= MAX_FILES
                assert self.path != "/v1/analyze" or b.get("kind") in ("stress", "stability")
            except storage.StoreError as e:
                return self._send(e.code, dict(error=e.message))
            except Exception:  # noqa: BLE001
                return self._send(400, dict(error='Expected {"files": {"model.py": "..."}, ...}, for /v1/analyze also "kind": "stress" or "stability"'))
            _prune(work_root)
            self._send(200, run_tool(self.path, clean, b, work_root))

        def _send_apk(self, apk):
            try:
                size = apk.stat().st_size
                f = apk.open("rb")
            except OSError:
                return self._send(404, dict(error="Not found"))
            with f:
                self.send_response(200)
                self.send_header("Content-Type", APK_TYPE)
                self.send_header("Content-Length", str(size))
                self.send_header("Content-Disposition", f'attachment; filename="{APK_NAME}"')
                self.send_header("Cache-Control", "no-store")
                self.send_header("Connection", "close")
                self.end_headers()
                try:
                    shutil.copyfileobj(f, self.wfile, 1024 * 1024)
                except (BrokenPipeError, ConnectionResetError):  # the phone gave up: nothing to report
                    pass

        def do_GET(self):
            if self.path == "/v1/health":
                return self._send(200, dict(ok=True, features=FEATURES + (["links"] if shares else [])))
            if self.path.startswith("/s/"):  # no token: the link is the secret
                page = shares.page(self.path[3:]) if shares else None
                return self._send(200, page, "text/html; charset=utf-8", SHARE_HEADERS) if page else self._send(404, b"This link does not exist or is no longer shared.", "text/plain; charset=utf-8")
            if apk_dir and self.path in ("/", "/dl", "/dl/"):  # no token: opened from a phone's browser
                return self._send(200, _landing_page(_latest_apk(apk_dir), self.headers.get("Host", "")), "text/html; charset=utf-8")
            if apk_dir and self.path == f"/dl/{APK_NAME}":
                apk = _latest_apk(apk_dir)
                return self._send_apk(apk) if apk else self._send(404, dict(error="No app has been uploaded yet"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
            if self.path == "/v1/printers":
                from . import printprep
                return self._send(200, dict(printers=[dict(id=k, **p) for k, p in printprep.PRINTERS.items()]))
            if self.path == "/v1/shares":
                return self._shares("GET")
            if self.path.startswith("/v1/designs"):
                return self._cloud("GET")
            if self.path.startswith("/v1/jobs"):
                return self._jobs("GET")
            m = re.fullmatch(r"/v1/build/([0-9a-f]{32})/([a-z0-9.]+)", self.path)
            f = _result_file(m.group(1), m.group(2)) if m else None
            if not f:
                return self._send(404, dict(error="Not found (results are kept for 30 minutes)"))
            self._send(200, f.read_bytes(), RESULT_FILES[f.name])

        def do_PUT(self):
            if not self.path.startswith("/v1/designs"):
                return self._send(404, dict(error="Not found"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
            self._cloud("PUT")

        def do_DELETE(self):
            if not self.path.startswith(("/v1/designs", "/v1/jobs", "/v1/shares/")):
                return self._send(404, dict(error="Not found"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
            if self.path.startswith("/v1/shares/"):
                return self._shares("DELETE")
            if self.path.startswith("/v1/jobs"):
                return self._jobs("DELETE")
            self._cloud("DELETE")

        def do_POST(self):
            if self.path not in ("/v1/build", "/v1/export", "/v1/print", "/v1/shares", *TOOLS) and not self.path.startswith(("/v1/designs", "/v1/jobs")):
                return self._send(404, dict(error="Not found"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
            if self.path == "/v1/shares":
                return self._shares("POST")
            if self.path.startswith("/v1/jobs"):
                return self._jobs("POST")
            if self.path.startswith("/v1/designs"):
                return self._cloud("POST")
            if self.path == "/v1/export":
                return self._export()
            if self.path == "/v1/print":
                return self._print()
            if self.path in TOOLS:
                return self._tool()
            try:
                n = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                n = -1
            if n <= 0 or n > MAX_BODY:
                return self._send(413, dict(error=f"Body must be 1 to {MAX_BODY} bytes"))
            try:
                files = json.loads(self.rfile.read(n))["files"]
                assert isinstance(files, dict) and 0 < len(files) <= MAX_FILES
                clean = {}
                for k, v in files.items():
                    k2 = _clean_name(k)
                    assert k2 and isinstance(v, str)
                    clean[k2] = v
                assert "model.py" in clean
            except Exception:  # noqa: BLE001
                return self._send(400, dict(error='Expected {"files": {"model.py": "..."}} with plain file names'))
            _prune(work_root)
            res, _ = run_build(clean, work_root)
            self._send(200, res)

    return Handler


def serve(host="127.0.0.1", port=8787, token=None, apk_dir=None, data_dir=None):
    token = token or os.environ.get("SOMA_SERVER_TOKEN", "")
    if len(token) < 16:
        print("Set SOMA_SERVER_TOKEN (at least 16 characters): the server runs the code it receives.", file=sys.stderr)
        return 2
    apk_dir = apk_dir or os.environ.get("SOMA_APK_DIR") or None
    data_dir = data_dir or os.environ.get("SOMA_DATA_DIR") or None
    store = storage.Store(data_dir) if data_dir else None
    work_root = tempfile.mkdtemp(prefix="soma-server-")
    def job_build(code):
        _prune(work_root)
        return run_build({"model.py": code}, work_root)[0]

    jobs = jobmod.JobManager(job_build, data_dir, pin_build, unpin_build)
    srv = http.server.ThreadingHTTPServer((host, port), make_handler(token, work_root, apk_dir, store, jobs, storage.Shares(data_dir) if data_dir else None))
    print(f"soma server on http://{host}:{port}  (work folder {work_root})", flush=True)
    if store:
        print(f"cloud storage for designs in {data_dir}", flush=True)
    if apk_dir:
        print(f"app download page on /dl (folder {apk_dir}, no token needed)", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        shutil.rmtree(work_root, ignore_errors=True)
    return 0
