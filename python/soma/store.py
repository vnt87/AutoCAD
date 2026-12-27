"""Design storage of the build server (`soma serve-http --data-dir`): the self-hosted cloud of the mobile app.

One folder per design under `<data>/designs/<id>/`:

    design.json       what the phone sends (title, turns, code, ...); `rev` is counted here, not by the phone
    model.glb         the viewer's model, copied out of a finished build (see `commit`)
    model.step        the same build as a STEP assembly, for export
    photos/photo-N.jpg  reference photos (annotated copies included)
    versions/N.json   pinned snapshots {n, label, time, design}

The phone is the only writer and every request has the token, so this stays simple: one lock, whole-file writes through a
temp file and `os.replace`, a revision number that turns a stale write into a 409 instead of a silent overwrite.
Names are checked against fixed patterns before they touch a path.
"""
import json
import os
import re
import secrets
import shutil
import tempfile
import threading
import time
from pathlib import Path

ID_RE = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")
PHOTO_RE = re.compile(r"^photo-\d{1,3}\.jpg$")
MODEL_FILES = {"model.glb": "model/gltf-binary", "model.step": "application/step"}
MAX_JSON = 2 * 1024 * 1024
MAX_PHOTO = 8 * 1024 * 1024
MAX_DESIGNS = 500
MAX_VERSIONS = 50
MAX_BYTES = 20 * 1024 ** 3


class StoreError(Exception):
    """An error the client should see: `code` is the HTTP status."""

    def __init__(self, code, message, **extra):
        super().__init__(message)
        self.code, self.message, self.extra = code, message, extra


def valid_id(design_id):
    return isinstance(design_id, str) and bool(ID_RE.match(design_id))


def file_kind(name):
    """The content type of a stored file name, or None when the name is not one the store keeps."""
    if name in MODEL_FILES:
        return MODEL_FILES[name]
    return "image/jpeg" if PHOTO_RE.match(name or "") else None


def _write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=".tmp-")
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def _read_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def _size(folder):
    return sum(p.stat().st_size for p in folder.rglob("*") if p.is_file())


SHARE_RE = re.compile(r"^[A-Za-z0-9_-]{22}$")
MAX_SHARES = 200
MAX_SHARE = 60 * 1024 * 1024


class Shares:
    """Pages that can be looked at with a link and without a token (soma share). The id is the secret: 128 random bits. A page is
    deleted to take the link back, nothing of it stays."""

    def __init__(self, root, max_shares=MAX_SHARES):
        self.root = Path(root) / "shares"
        self.root.mkdir(parents=True, exist_ok=True)
        self.max_shares = max_shares
        self._lock = threading.Lock()

    def add(self, page, title):
        if not 0 < len(page) <= MAX_SHARE:
            raise StoreError(413, f"A shared page must be 1 to {MAX_SHARE} bytes")
        with self._lock:
            if len(list(self.root.glob("*.html"))) >= self.max_shares:
                raise StoreError(507, f"At most {self.max_shares} shared pages. Stop sharing one of them first")
            sid = secrets.token_urlsafe(16)
            _write(self.root / f"{sid}.json", json.dumps(dict(id=sid, title=str(title or "Model")[:120], time=int(time.time() * 1000))).encode("utf-8"))
            _write(self.root / f"{sid}.html", page)
        return sid

    def page(self, sid):
        f = self.root / f"{sid}.html" if SHARE_RE.match(sid or "") else None
        try:
            return f.read_bytes() if f else None
        except OSError:
            return None

    def list(self):
        with self._lock:
            found = [_read_json(f.with_suffix(".json")) or dict(id=f.stem, title="Model", time=int(f.stat().st_mtime * 1000)) for f in self.root.glob("*.html")]
        return sorted(found, key=lambda s: s["time"])

    def remove(self, sid):
        if self.page(sid) is None:
            raise StoreError(404, "No such link")
        with self._lock:
            (self.root / f"{sid}.html").unlink(missing_ok=True)
            (self.root / f"{sid}.json").unlink(missing_ok=True)


class Store:
    def __init__(self, root, max_designs=MAX_DESIGNS, max_bytes=MAX_BYTES):
        self.root = Path(root) / "designs"
        self.root.mkdir(parents=True, exist_ok=True)
        self.max_designs, self.max_bytes = max_designs, max_bytes
        self._lock = threading.Lock()

    def _dir(self, design_id):
        if not valid_id(design_id):
            raise StoreError(400, "Bad design id")
        return self.root / design_id

    def _design(self, design_id):
        d = _read_json(self._dir(design_id) / "design.json")
        if not isinstance(d, dict):
            raise StoreError(404, "No such design")
        return d

    def _room(self, extra):
        if _size(self.root) + extra > self.max_bytes:
            raise StoreError(507, "The server's design storage is full")

    # --- designs -------------------------------------------------------------------------------------------------

    def list(self):
        out = []
        with self._lock:
            for d in sorted(self.root.iterdir()):
                j = _read_json(d / "design.json") if valid_id(d.name) else None
                if isinstance(j, dict):
                    out.append(dict(id=d.name, title=j.get("title", ""), updated=j.get("updated", 0), rev=j.get("rev", 0),
                                    parts=j.get("parts", []), hasModel=(d / "model.glb").is_file()))
        return out

    def get(self, design_id):
        with self._lock:
            d = self._design(design_id)
            d["hasModel"] = (self._dir(design_id) / "model.glb").is_file()
            d["photos"] = self._photos(design_id)
            return d

    def _photos(self, design_id):
        folder = self._dir(design_id) / "photos"
        return sorted(p.name for p in folder.glob("*.jpg")) if folder.is_dir() else []

    def photo_names(self, design_id):
        with self._lock:
            return self._photos(design_id)

    def put(self, design_id, base_rev, design):
        """Stores `design` when `base_rev` is the revision the client last saw (0 for a new design). Returns the new rev."""
        folder = self._dir(design_id)
        if not isinstance(design, dict) or not isinstance(base_rev, int):
            raise StoreError(400, "Expected {baseRev, design}")
        with self._lock:
            current = _read_json(folder / "design.json")
            rev = current.get("rev", 0) if isinstance(current, dict) else 0
            if rev != base_rev:
                raise StoreError(409, "The design changed on the server", rev=rev, design=current)
            if current is None and sum(1 for _ in self.root.iterdir()) >= self.max_designs:
                raise StoreError(507, "Too many designs on the server")
            body = dict(design, id=design_id, rev=rev + 1)
            data = json.dumps(body).encode("utf-8")
            if len(data) > MAX_JSON:
                raise StoreError(413, "Design too large")
            self._room(len(data))
            _write(folder / "design.json", data)
            return rev + 1

    def delete(self, design_id):
        with self._lock:
            folder = self._dir(design_id)
            if not folder.is_dir():
                raise StoreError(404, "No such design")
            shutil.rmtree(folder)

    # --- files ---------------------------------------------------------------------------------------------------

    def put_file(self, design_id, name, data):
        if not PHOTO_RE.match(name or ""):
            raise StoreError(400, "Only photo-N.jpg can be uploaded")
        if not 0 < len(data) <= MAX_PHOTO:
            raise StoreError(413, f"Photo must be 1 to {MAX_PHOTO} bytes")
        with self._lock:
            self._design(design_id)
            self._room(len(data))
            _write(self._dir(design_id) / "photos" / name, data)

    def file(self, design_id, name):
        """The path of a stored file, or None."""
        if file_kind(name) is None:
            return None
        base = self._dir(design_id)
        p = base / name if name in MODEL_FILES else base / "photos" / name
        return p if p.is_file() else None

    def commit(self, design_id, glb, step):
        """Copies the files of a finished build (paths on the server, or None) into the design."""
        with self._lock:
            self._design(design_id)
            if not glb or not Path(glb).is_file():
                raise StoreError(404, "That build is gone (results are kept for 30 minutes)")
            extra = Path(glb).stat().st_size + (Path(step).stat().st_size if step and Path(step).is_file() else 0)
            self._room(extra)
            folder = self._dir(design_id)
            _write(folder / "model.glb", Path(glb).read_bytes())
            if step and Path(step).is_file():
                _write(folder / "model.step", Path(step).read_bytes())
            else:
                (folder / "model.step").unlink(missing_ok=True)

    # --- versions ------------------------------------------------------------------------------------------------

    def snapshot(self, design_id, label):
        with self._lock:
            design = self._design(design_id)
            vdir = self._dir(design_id) / "versions"
            nums = [int(p.stem) for p in vdir.glob("*.json") if p.stem.isdigit()] if vdir.is_dir() else []
            if len(nums) >= MAX_VERSIONS:
                raise StoreError(507, f"At most {MAX_VERSIONS} versions per design")
            n = max(nums, default=0) + 1
            v = dict(n=n, label=str(label or "")[:80], time=int(time.time() * 1000), design=design)
            data = json.dumps(v).encode("utf-8")
            self._room(len(data))
            _write(vdir / f"{n}.json", data)
            return dict(n=n, label=v["label"], time=v["time"])

    def versions(self, design_id):
        with self._lock:
            self._design(design_id)
            vdir = self._dir(design_id) / "versions"
            out = []
            for p in (vdir.glob("*.json") if vdir.is_dir() else []):
                v = _read_json(p)
                if isinstance(v, dict) and "n" in v:
                    out.append(dict(n=v["n"], label=v.get("label", ""), time=v.get("time", 0)))
            return sorted(out, key=lambda v: v["n"])

    def version(self, design_id, n):
        with self._lock:
            self._design(design_id)
            v = _read_json(self._dir(design_id) / "versions" / f"{int(n)}.json")
            if not isinstance(v, dict):
                raise StoreError(404, "No such version")
            return v
