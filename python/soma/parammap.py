"""Which parameter changes which part, and which flat faces follow one in a straight line (`soma params map`).

The app shows the sizes of the part that was clicked, with a handle on every face that can be pulled. Nobody writes this down: the
model runs again with every value a little different, and the parts are compared. Nothing is meshed or written, except the result
in .soma/param-map.json. ROADMAP-2.0 Stage 5.
"""
import json
import math
import sys
import time
from pathlib import Path

from . import build as sbuild
from . import params

FILE = ".soma/param-map.json"
BUDGET = 20.0            # seconds: a slower model is only mapped when asked (--all)
MAX_HANDLES = 40         # per parameter


def _overrides(root, changes):
    """Runs the model with other values than parameters.json has, without touching the file."""
    real = params.read_user_values

    def patched(r):
        values, problem = real(r)
        return {**values, **changes}, problem

    params.read_user_values = patched
    _forget_modules(root)
    try:
        return sbuild.run_model(root)
    finally:
        params.read_user_values = real


def _forget_modules(root):
    """Files of the model that model.py imports run again: they may hold parameters, and sizes worked out from them."""
    for name, m in list(sys.modules.items()):
        f = getattr(m, "__file__", None)
        if f and name != "__main__" and Path(root) in Path(f).resolve().parents and ".soma" not in Path(f).parts:
            del sys.modules[name]


def _look(parts):
    """What is compared: per part the size and place, and its flat faces."""
    out = {}
    for p in parts:
        s = p["shape"]
        b = s.BoundingBox()
        faces = s.Faces()
        out[p["name"]] = dict(
            box=[b.xmin, b.ymin, b.zmin, b.xmax, b.ymax, b.zmax], volume=s.Volume(), area=s.Area(), count=len(faces), faces=faces)
    return out


def _flat(face):
    """(normal, distance from the origin along it) of a flat face, None for others."""
    if face.geomType() != "PLANE":
        return None
    c, n = face.Center(), face.normalAt()
    return (n.x, n.y, n.z), n.x * c.x + n.y * c.y + n.z * c.z


def _difference(a, b):
    """None, "moved" (the same shape somewhere else) or "shape"."""
    size = max(b["box"][i + 3] - b["box"][i] for i in range(3)) or 1.0
    eps = 1e-6 * size
    same = a["count"] == b["count"] and abs(a["volume"] - b["volume"]) < 1e-6 * max(abs(b["volume"]), 1e-9) and abs(a["area"] - b["area"]) < 1e-6 * max(b["area"], 1e-9)
    if not same:
        return "shape"
    return "moved" if any(abs(x - y) > eps for x, y in zip(a["box"], b["box"])) else None


def _tries(p):
    """Two other values for a number, one for a switch or a choice. The step is small, so that the shape keeps its faces."""
    v = p["value"]
    if p["kind"] == "bool":
        return [not v]
    if p["kind"] == "choice":
        return [o["value"] for o in p["options"] if o["value"] != v][:1]
    if p["kind"] not in ("number", "int"):
        return []
    lo = p["min"] if p["min"] is not None else -math.inf
    hi = p["max"] if p["max"] is not None else math.inf
    if p["kind"] == "int":
        d = max(int(p["step"] or 1), 1)
    else:
        d = max(abs(v) * 0.01, 0.05)
        if math.isfinite(hi - lo) and hi > lo:
            d = min(d, (hi - lo) / 4)
    for a, b in ((v + d, v - d), (v + d, v + 2 * d), (v - d, v - 2 * d)):
        if lo - 1e-9 <= min(a, b) and max(a, b) <= hi + 1e-9:
            return [a, b]
    return [x for x in (v + d, v - d) if lo <= x <= hi][:1]


def _handles(base, looks, values, value):
    """Flat faces that keep their direction and move in proportion to the value: [(part, face, rate, normal, point)]."""
    out = []
    for name, b in base.items():
        others = [look.get(name) for look in looks]
        # the same number of faces in the same order: OCCT builds the same steps the same way, so face 7 is still face 7
        if any(o is None or o["count"] != b["count"] for o in others):
            continue
        for i, f in enumerate(b["faces"]):
            flat = _flat(f)
            if flat is None:
                continue
            n, d = flat
            rates = []
            for o, v in zip(others, values):
                g = _flat(o["faces"][i])
                if g is None or sum(x * y for x, y in zip(n, g[0])) < 1 - 1e-9:
                    break
                rates.append((g[1] - d) / (v - value))
            if len(rates) != len(values) or abs(rates[0]) < 0.02 or abs(rates[-1] - rates[0]) > 1e-3 * abs(rates[0]):
                continue
            c = f.Center()
            out.append(dict(part=name, face=i, rate=round(sum(rates) / len(rates), 6), area=f.Area(), normal=[round(x, 6) for x in n],
                            point=[round(x, 4) for x in (c.x, c.y, c.z)]))
    # the largest faces are the easiest to grab
    out.sort(key=lambda h: -h["area"])
    for h in out:
        h["area"] = round(h["area"], 2)
    return out[:MAX_HANDLES]


def build(root, everything=False):
    """Maps the parameters and writes .soma/param-map.json. dict(params={NAME: dict(parts, handles, error)}, complete, seconds)."""
    root = Path(root).resolve()
    t0 = time.perf_counter()
    parts = sbuild.run_model(root)
    defs = [dict(p) for p in params.PARAMS]
    base = _look(parts)
    once = time.perf_counter() - t0
    out, complete = {}, True
    todo = [(p, _tries(p)) for p in defs]
    runs = sum(len(t) for _, t in todo)
    if not everything and once * runs > BUDGET:
        complete, todo = False, []
    for p, values in todo:
        if not everything and time.perf_counter() - t0 > 2 * BUDGET:
            complete = False
            break
        looks, error = [], None
        for v in values:
            try:
                looks.append(_look(_overrides(root, {p["name"]: v})))
            except sbuild.BuildError as e:
                error = f"{p['name']} = {params.fmt(p, v)}: {e.message}"
        entry = dict(parts={}, handles=[])
        for look in looks:
            for name, b in base.items():
                d = _difference(look[name], b) if name in look else "gone"
                if d and entry["parts"].get(name) != "shape":
                    entry["parts"][name] = d
        if error:
            entry["error"] = error
        elif p["kind"] in ("number", "int") and len(looks) == len(values) == 2:
            entry["handles"] = _handles(base, looks, values, p["value"])
        out[p["name"]] = entry
    res = dict(version=1, params=out, complete=complete, seconds=round(time.perf_counter() - t0, 2), run=round(once, 2), runs=runs)
    target = root / FILE
    target.parent.mkdir(exist_ok=True)
    text = json.dumps(res, ensure_ascii=False)
    sbuild.write_atomic(target, lambda tmp: tmp.write_text(text, encoding="utf-8", newline="\n"), target.parent)
    return res
