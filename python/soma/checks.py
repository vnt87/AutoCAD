"""Checks a model promises to keep, written next to the parts in model.py and measured by `soma check`:

    from soma import check
    check.min_wall("Body", 2)                 # no wall thinner than 2 mm
    check.clearance("Lid", "Body", 0.3)       # at least 0.3 mm between the surfaces that face each other
    check.size("Body", x=80, z=25)            # outer size, or max=(180, 180, 180)
    check.mass("Body", max=60)                # grams, solid, density 1.24 g/cm3 (PLA) if not given

Declaring a check only writes it down: a build does not get slower and never fails because of one (E28). `soma check` runs
the model, measures and says what it found, passed or not. The numbers come from the geometry, not from the parameters, so
a check also finds what the code got wrong.
"""
import inspect
import json
import math
from pathlib import Path

DECLARED = []           # per run of the model, cleared by build.run_model
RESULT_FILE = "checks.json"

# What a mesh and the rounding of a STEP kernel may take away from a wall or a gap before it counts (mm)
TOLERANCE = 0.02
# Surfaces closer than this touch
CONTACT = 0.01
# A gap wider than this many times the required one is not what the check is about
REACH = 20.0
SAMPLES = 1500
PLA = 1.24              # g/cm3


def begin():
    DECLARED.clear()


def _declare(kind, parts, **values):
    """Writes a check down. A wrong argument is kept and reported by `soma check`, it never stops the build."""
    from . import registry
    if registry.IGNORE_ADD:  # an animation or a drawing imports the model a second time
        return
    where = inspect.currentframe().f_back.f_back
    DECLARED.append(dict(kind=kind, parts=list(parts), values=values, file=where.f_code.co_filename, line=where.f_lineno))


def min_wall(part, wall):
    """No wall of `part` is thinner than `wall` mm (measured straight through the material)."""
    _declare("min_wall", [part], wall=wall)


def clearance(a, b, gap):
    """At least `gap` mm between the surfaces of the two parts that face each other. Faces that rest on each other are
    left out, so a lid may lie on its box and still have to be loose at the sides. Parts that overlap fail."""
    _declare("clearance", [a, b], gap=gap)


def size(part, x=None, y=None, z=None, max=None, tol=0.1):  # noqa: A002
    """Outer size of `part` in mm along the axes, within `tol`, or a box (x, y, z) it must fit in."""
    _declare("size", [part], x=x, y=y, z=z, max=max, tol=tol)


def mass(part, max=None, min=None, density=PLA):  # noqa: A002
    """Mass of `part` in grams, as if solid. density in g/cm3 (PLA 1.24, PETG 1.27, aluminium 2.7, steel 7.85)."""
    _declare("mass", [part], max=max, min=min, density=density)


# ---- measuring ------------------------------------------------------------------------------------------------------

class _Invalid(Exception):
    """The check itself is wrong (a part that does not exist, a text instead of a number)."""


def _number(v, what, low=0.0):
    try:
        v = float(v)
    except (TypeError, ValueError):
        raise _Invalid(f"{what} must be a number, not {v!r}") from None
    if not math.isfinite(v) or v <= low:
        raise _Invalid(f"{what} must be above {low:g}, not {v:g}")
    return v


def _part(parts, name):
    for p in parts:
        if name in (p["name"], p["step_name"]):
            return p
    known = ", ".join(repr(p["name"]) for p in parts)
    raise _Invalid(f"There is no part {name!r}. Parts: {known}")


def _mesh(part, cache):
    """(points, triangles) of a part, finer than for a print: a facet of a round hole must not look like a tight gap."""
    import numpy as np
    from . import meshexport
    if part["name"] not in cache:
        bodies = meshexport.body_meshes(part["shape"], part["name"], 0.005, 0.1)
        if not bodies:
            raise _Invalid(f"{part['name']!r} has no surface to measure")
        pts, tris, off = [], [], 0
        for b in bodies:
            pts.append(b["positions"])
            tris.append(b["triangles"] + off)
            off += len(b["positions"])
        cache[part["name"]] = np.concatenate(pts), np.concatenate(tris)
    return cache[part["name"]]


def _facing_gap(mesh_a, mesh_b, reach):
    """The smallest gap in front of A's surface to B: (distance, point on A) or None. Points where the parts touch are left out."""
    import numpy as np
    from . import printcheck
    points, tris = mesh_a
    nn, ar = printcheck.normals_areas(points, tris)
    # only triangles near B matter: sampling the far side of a big part would miss a small pin
    lo, hi = mesh_b[0].min(axis=0) - reach, mesh_b[0].max(axis=0) + reach
    corners = points[tris]
    near = (corners.max(axis=1) >= lo).all(axis=1) & (corners.min(axis=1) <= hi).all(axis=1) & (ar > 1e-9)
    if not near.any():
        return None
    rng = np.random.default_rng(0)
    pick = rng.choice(len(tris), size=SAMPLES, replace=True, p=np.where(near, ar, 0) / ar[near].sum())
    r1, r2 = np.sqrt(rng.random(SAMPLES))[:, None], rng.random(SAMPLES)[:, None]
    a, b, c = corners[pick, 0], corners[pick, 1], corners[pick, 2]
    origin, direction = (1 - r1) * a + r1 * (1 - r2) * b + r1 * r2 * c, nn[pick]
    bp, bt = mesh_b
    bn, _ = printcheck.normals_areas(bp, bt)
    best = None
    step = max(1, 1_500_000 // max(len(bt), 1))
    for s in range(0, SAMPLES, step):
        o, d = origin[s:s + step], direction[s:s + step]
        t = printcheck.ray_distances(o, d, bp, bt, low=-CONTACT)     # (rays, triangles), inf where nothing is hit
        k = t.argmin(axis=1)
        dist = t[np.arange(len(o)), k]
        facing = (d * bn[k]).sum(axis=1) < 0                         # a hit from behind means the point is inside B
        ok = np.isfinite(dist) & facing & (dist > CONTACT) & (dist <= reach)
        if ok.any():
            i = int(np.where(ok, dist, np.inf).argmin())
            if best is None or dist[i] < best[0]:
                best = float(dist[i]), o[i]
    return best


def _min_wall(parts, c, cache):
    import numpy as np
    from . import printcheck
    want = _number(c["values"]["wall"], "The wall")
    p = _part(parts, c["parts"][0])
    points, tris = _mesh(p, cache)
    thick, spots = printcheck.wall_thickness(points, tris, samples=SAMPLES)
    if not len(thick):
        raise _Invalid(f"{p['name']!r} has no wall that could be measured")
    got = float(np.percentile(thick, printcheck.LOW_PERCENTILE))
    at = spots[int(np.abs(thick - got).argmin())]
    return got >= want - TOLERANCE, got, f"at least {want:g} mm", "mm", f"The thinnest wall of {p['name']} is {got:.2f} mm.", at


def _clearance(parts, c, cache):
    want = _number(c["values"]["gap"], "The gap")
    a, b = _part(parts, c["parts"][0]), _part(parts, c["parts"][1])
    if a is b:
        raise _Invalid("A clearance needs two different parts")
    need, names = f"at least {want:g} mm", f"{a['name']} and {b['name']}"
    apart = float(a["shape"].distance(b["shape"]))
    if apart > CONTACT:
        return apart >= want - TOLERANCE, apart, need, "mm", f"{names} are {apart:.2f} mm apart at the closest spot.", None
    try:
        common = a["shape"].intersect(b["shape"]).Volume()
    except Exception:  # noqa: BLE001 - the kernel gives up on some shapes, the gap below still tells something
        common = 0.0
    if common > 1e-3:
        return False, -common, need, "mm3", f"{names} overlap by {common:.2f} mm³.", None
    reach = max(want * REACH, 2.0)
    ma, mb = _mesh(a, cache), _mesh(b, cache)
    found = [g for g in (_facing_gap(ma, mb, reach), _facing_gap(mb, ma, reach)) if g]
    if not found:
        return False, 0.0, need, "mm", f"{names} touch, and there is no gap between them.", None
    gap, at = min(found, key=lambda g: g[0])
    return gap >= want - TOLERANCE, gap, need, "mm", f"{names} rest on each other, the smallest gap beside that is {gap:.2f} mm.", at


def _size(parts, c, cache):
    v = c["values"]
    tol = _number(v["tol"], "tol", low=-1e-12)
    p = _part(parts, c["parts"][0])
    bb = p["shape"].BoundingBox()
    got = (bb.xlen, bb.ylen, bb.zlen)
    want, ok = [], True
    for axis, g in zip("xyz", got):
        if v[axis] is not None:
            w = _number(v[axis], axis)
            want.append(f"{axis} {w:g} mm")
            ok = ok and abs(g - w) <= tol + 1e-6
    if v["max"] is not None:
        try:
            limit = [_number(m, "max") for m in v["max"]]
        except TypeError:
            limit = []
        if len(limit) != 3:
            raise _Invalid("max must be three sizes, e.g. max=(180, 180, 180)")
        want.append("at most " + " x ".join(f"{m:g}" for m in limit) + " mm")
        ok = ok and all(g <= m + 1e-6 for g, m in zip(got, limit))
    if not want:
        raise _Invalid("A size check needs x, y, z or max")
    text = " x ".join(f"{g:.2f}" for g in got)
    return ok, [round(g, 3) for g in got], ", ".join(want), "mm", f"{p['name']} is {text} mm.", None


def _mass(parts, c, cache):
    v = c["values"]
    p = _part(parts, c["parts"][0])
    grams = p["shape"].Volume() / 1000 * _number(v["density"], "density")
    want, ok = [], True
    if v["min"] is not None:
        low = _number(v["min"], "min")
        want.append(f"at least {low:g} g")
        ok = ok and grams >= low - 1e-9
    if v["max"] is not None:
        high = _number(v["max"], "max")
        want.append(f"at most {high:g} g")
        ok = ok and grams <= high + 1e-9
    if not want:
        raise _Invalid("A mass check needs max or min")
    return ok, grams, ", ".join(want), "g", f"{p['name']} weighs {grams:.1f} g if solid.", None


_RUN = dict(min_wall=_min_wall, clearance=_clearance, size=_size, mass=_mass)


def evaluate(parts, declared, rel=lambda f: f):
    """Measures the declared checks. One dict per check: kind, parts, status (passed, failed, invalid), measured, required,
    unit, message, at (a spot in model coordinates or None), file, line."""
    out, cache = [], {}
    for c in declared:
        r = dict(kind=c["kind"], parts=[str(p) for p in c["parts"]], file=rel(c["file"]), line=c["line"])
        try:
            ok, got, want, unit, message, at = _RUN[c["kind"]](parts, c, cache)
            r.update(status="passed" if ok else "failed", required=want, unit=unit, message=message,
                     measured=got if isinstance(got, list) else round(float(got), 3),
                     at=None if at is None else [round(float(x), 2) for x in at])
        except _Invalid as e:
            r.update(status="invalid", required=None, measured=None, unit=None, message=f"{e}.", at=None)
        except Exception as e:  # noqa: BLE001 - one check that cannot be measured must not hide the others
            r.update(status="invalid", required=None, measured=None, unit=None, at=None,
                     message=f"Could not be measured: {type(e).__name__}: {e}")
        out.append(r)
    return out


def run(root):
    """Runs the model in `root` and measures its checks. Writes .soma/checks.json and returns its content."""
    from . import build
    root = Path(root).resolve()
    parts = build.run_model(root)
    checks = evaluate(parts, list(DECLARED), lambda f: build._rel(f, root))
    count = {s: sum(c["status"] == s for c in checks) for s in ("passed", "failed", "invalid")}
    res = dict(status="ok", checks=checks, **count)
    out = root / ".soma"
    out.mkdir(exist_ok=True)
    text = json.dumps(res, indent=1, ensure_ascii=False)
    build.write_atomic(out / RESULT_FILE, lambda p: p.write_text(text, encoding="utf-8", newline="\n"), out)
    return res


def failures_text(res):
    """What did not hold, one line per check, for a person or a language model. Empty when everything passed."""
    lines = []
    for c in res.get("checks", []):
        if c["status"] == "passed":
            continue
        want = f" Required: {c['required']}." if c.get("required") else ""
        lines.append(f"- line {c['line']}, check.{c['kind']}({', '.join(c['parts'])}): {c['message']}{want}")
    return "\n".join(lines)
