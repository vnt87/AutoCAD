"""The stress test by clicking, for the phone (server.py, POST /v1/analyze): what a person clicked becomes the same kind of study the
desktop app writes (rust/crates/soma-core/src/stress.rs), which `soma analyze fem` then runs.

    {"hold": [face, ...], "load": [face, ...], "amount": 2, "unit": "kg", "dir": "down", "material": "PLA", "safety": 2}

A face is what the 3D view knows of it: {"part", "point": [x, y, z] mm, "normal": [x, y, z], "area": mm2}. Everything is checked
here, since it comes over the network and ends up in Python source.
"""
import math

NEWTON = {"kg": 9.81, "n": 1.0, "lb": 4.448222}
DIRS = ("down", "into", "out")
MAX_FACES = 40


class FormError(Exception):
    pass


def _vector(v, what):
    ok = isinstance(v, (list, tuple)) and len(v) == 3 and all(isinstance(x, (int, float)) and not isinstance(x, bool) and math.isfinite(x) for x in v)
    if not ok:
        raise FormError(f"{what}: expected three numbers")
    return tuple(float(x) for x in v)


def _number(v, what, low, high):
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v) or not low < v <= high:
        raise FormError(f"{what}: expected a number above {low:g} and up to {high:g}")
    return float(v)


def _faces(v, what):
    if not isinstance(v, list) or not v:
        raise FormError(f"Choose at least one face that {what}")
    if len(v) > MAX_FACES:
        raise FormError(f"At most {MAX_FACES} faces")
    out = []
    for f in v:
        if not isinstance(f, dict) or not isinstance(f.get("part"), str) or not f["part"] or len(f["part"]) > 200:
            raise FormError("A face without the name of its part")
        area = f.get("area", 0)
        area = float(area) if isinstance(area, (int, float)) and math.isfinite(area) else 0.0
        out.append(dict(part=f["part"], point=_vector(f.get("point"), "point"), normal=_vector(f.get("normal", [0, 0, 0]), "normal"), area=max(area, 0.0)))
    return out


def forces(load, newtons, direction):
    """The force on each loaded face in N. Several faces share the load by their area."""
    total = sum(f["area"] for f in load)
    out = []
    for f in load:
        share = f["area"] / total if total > 0 else 1 / len(load)
        n = math.sqrt(sum(x * x for x in f["normal"]))
        if direction == "down" or n < 1e-9:
            d = (0.0, 0.0, -1.0)
        else:
            d = tuple((-x if direction == "into" else x) / n for x in f["normal"])
        out.append(tuple(round(x * share * newtons, 4) + 0.0 for x in d))
    return out


def study(form):
    """The source of the study for a form, or FormError with what is wrong in it."""
    from . import fem
    if not isinstance(form, dict):
        raise FormError("Expected the stress test as an object")
    hold, load = _faces(form.get("hold"), "is held"), _faces(form.get("load"), "carries the load")
    unit = str(form.get("unit", "kg")).lower()
    if unit not in NEWTON:
        raise FormError(f"unit: expected one of {', '.join(NEWTON)}")
    direction = form.get("dir", "down")
    if direction not in DIRS:
        raise FormError(f"dir: expected one of {', '.join(DIRS)}")
    material = form.get("material", "PLA")
    if material not in fem.MATERIALS:
        raise FormError(f"material: expected one of {', '.join(fem.MATERIALS)}")
    amount = _number(form.get("amount"), "amount", 0, 1e6)
    safety = _number(form.get("safety", 2), "safety", 0, 100)
    # repr of a str is a safe literal whatever a part is called
    lines = ["from soma.fem import Study", "", f"study = Study('Stress test', material={material!r}, safety={safety!r})"]
    for f in hold:
        lines.append(f"study.fix({f['part']!r}, near={tuple(round(x, 3) for x in f['point'])!r})")
    for f, n in zip(load, forces(load, amount * NEWTON[unit], direction)):
        lines.append(f"study.force({f['part']!r}, N={n!r}, near={tuple(round(x, 3) for x in f['point'])!r})")
    return "\n".join(lines) + "\n"
