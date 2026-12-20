"""`soma serve-http`: a small build service for the mobile app (android/).

The phone writes a CadQuery model with an LLM and sends the files here; this runs `soma build` on them and returns the
GLB for the viewer. It executes Python that a language model wrote, so run it in a container without network access and
with limited CPU and memory (python/Dockerfile), never on a machine with data you care about.

  POST /v1/build        {"files": {"model.py": "..."}}  ->  {ok, id, parts, warnings, error?, log?}
  GET  /v1/build/<id>/model.glb | model.map.json
  GET  /v1/health
  GET  /dl, /dl/lazycad-mobile.apk   download page for the app (only with --apk-dir / SOMA_APK_DIR)

Every request except /v1/health and /dl needs `Authorization: Bearer <token>` (SOMA_SERVER_TOKEN). /dl hands out the newest
.apk of the folder to anyone who can reach the server, so keep the port on a private network (Tailscale) and the folder
free of anything but the app.
"""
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
from pathlib import Path

MAX_BODY = 2 * 1024 * 1024          # request: the model's source files
MAX_FILES = 40
BUILD_SECONDS = 180                 # one build, then the process is killed
KEEP_SECONDS = 30 * 60              # how long a finished build stays downloadable
KEEP_COUNT = 20
SAFE_NAME = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_.\-]*(/[A-Za-z0-9_][A-Za-z0-9_.\-]*)*$")
ALLOWED_SUFFIX = {".py", ".json", ".txt", ".md"}
RESULT_FILES = {"model.glb": "application/octet-stream", "model.map.json": "application/json"}

_build_lock = threading.Lock()      # one build at a time: OCCT and the mesher already use all cores
_state_lock = threading.Lock()
_results: dict[str, dict] = {}      # id -> {dir, time}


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
        for i in set(old) | set(extra):
            shutil.rmtree(_results.pop(i)["dir"], ignore_errors=True)


def run_build(files, work_root):
    """Writes the files into a new project folder and builds it in a child process (timeout, no shared state).
    Returns (response dict, project dir or None)."""
    project = Path(tempfile.mkdtemp(prefix="b-", dir=work_root))
    for name, text in files.items():
        target = project / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8", newline="\n")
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
    bid = uuid.uuid4().hex
    with _state_lock:
        _results[bid] = dict(dir=project, time=time.time())
    return dict(ok=True, id=bid, parts=res.get("parts", []), warnings=res.get("warnings", []),
                params=res.get("params", []), glb_bytes=res.get("glb_bytes")), project


def _result_file(bid, name):
    with _state_lock:
        r = _results.get(bid)
    if not r or name not in RESULT_FILES:
        return None
    p = Path(r["dir"]) / ".soma" / name
    return p if p.is_file() else None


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


def _landing_page(apk, host):
    """The page behind /dl: one big button and the install steps. Everything dynamic is escaped."""
    if apk:
        st = apk.stat()
        built = time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime(st.st_mtime))
        button = (f'<a class="btn" href="/dl/{APK_NAME}">Download the app</a>'
                  f'<p class="meta">{st.st_size / 1048576:.1f} MB &middot; built {built}</p>')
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


def make_handler(token, work_root, apk_dir=None):
    class Handler(http.server.BaseHTTPRequestHandler):
        server_version = "soma-server"

        def log_message(self, fmt, *args):  # no request bodies or tokens in the log, one line per request
            sys.stderr.write("%s %s\n" % (self.address_string(), fmt % args))

        def _send(self, code, body, ctype="application/json"):
            data = body if isinstance(body, bytes) else json.dumps(body).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Connection", "close")  # HTTP/1.0 closes anyway; say so, so no client waits to reuse the connection
            self.end_headers()
            self.wfile.write(data)
            self.wfile.flush()

        def _authorized(self):
            got = self.headers.get("Authorization", "")
            return bool(token) and hmac.compare_digest(got.encode(), f"Bearer {token}".encode())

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
                return self._send(200, dict(ok=True))
            if apk_dir and self.path in ("/", "/dl", "/dl/"):  # no token: opened from a phone's browser
                return self._send(200, _landing_page(_latest_apk(apk_dir), self.headers.get("Host", "")), "text/html; charset=utf-8")
            if apk_dir and self.path == f"/dl/{APK_NAME}":
                apk = _latest_apk(apk_dir)
                return self._send_apk(apk) if apk else self._send(404, dict(error="No app has been uploaded yet"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
            m = re.fullmatch(r"/v1/build/([0-9a-f]{32})/([a-z.]+)", self.path)
            f = _result_file(m.group(1), m.group(2)) if m else None
            if not f:
                return self._send(404, dict(error="Not found (results are kept for 30 minutes)"))
            self._send(200, f.read_bytes(), RESULT_FILES[f.name])

        def do_POST(self):
            if self.path != "/v1/build":
                return self._send(404, dict(error="Not found"))
            if not self._authorized():
                return self._send(401, dict(error="Unauthorized"))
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


def serve(host="127.0.0.1", port=8787, token=None, apk_dir=None):
    token = token or os.environ.get("SOMA_SERVER_TOKEN", "")
    if len(token) < 16:
        print("Set SOMA_SERVER_TOKEN (at least 16 characters): the server runs the code it receives.", file=sys.stderr)
        return 2
    apk_dir = apk_dir or os.environ.get("SOMA_APK_DIR") or None
    work_root = tempfile.mkdtemp(prefix="soma-server-")
    srv = http.server.ThreadingHTTPServer((host, port), make_handler(token, work_root, apk_dir))
    print(f"soma server on http://{host}:{port}  (work folder {work_root})", flush=True)
    if apk_dir:
        print(f"app download page on /dl (folder {apk_dir}, no token needed)", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        shutil.rmtree(work_root, ignore_errors=True)
    return 0
