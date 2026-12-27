"""The build plan: what to make, what to buy, and how it goes together (`soma plan build`).

Every model has one without writing anything: identical parts are counted, screws and nuts come from soma.fasteners, sizes to
cut come from the shape of each part, and the order follows from what touches what. `make/plan.py` says it better:

    from soma import plan

    plan.make("Shelf*", how="cut", material="Plywood 18 mm", note="Grain along the long side")
    plan.buy("Wood glue", note="any white glue")
    plan.step("Glue the shelves to the left side", "Let it dry for an hour.", parts=["Left side", "Shelf*"], tools=["2 clamps"])
    plan.template("Bracket")     # a 1:1 outline to print on paper, also for a part that is not a flat sheet

The result is `.soma/plan.json`, read by the app. `make/plan.seen.json` remembers how the parts looked when a step was written: when
a part changes afterwards, its steps are reported as older than the model until their text changes or `--confirm` says they hold.
"""
import fnmatch
import hashlib
import json
import math
import os
import re
import runpy
import sys
import time
import traceback
from pathlib import Path

__all__ = ["make", "buy", "step", "template"]

FILE = "make/plan.py"
SEEN = "make/plan.seen.json"
RESULT = ".soma/plan.json"
HOW = ("print", "laser", "cut", "mill", "turn", "bend", "other")
DECLARED = dict(make=[], buy=[], step=[], template=[])
TOUCH = 0.6            # mm: parts this close belong together (a loose fit still counts)
MANY = 80              # more parts than this: neighbours by their boxes only
PRINTABLE = 300.0      # mm: longer parts are not suggested for a printer
REL = 2e-4             # two shapes are the same when their measures differ by less


class PlanError(Exception):
    pass


def _write(path, text):
    from . import build
    path.parent.mkdir(parents=True, exist_ok=True)
    build.write_atomic(path, lambda tmp: tmp.write_text(text, encoding="utf-8", newline="\n"), path.parent)


# ---- what make/plan.py says -----------------------------------------------------------------------------------------

def _names(parts):
    return [str(p) for p in ([parts] if isinstance(parts, str) else list(parts or ()))]


def make(parts, how=None, material=None, note=None):
    """How `parts` (a name, a list, or a pattern like "Shelf*") are made: how= print, laser, cut, mill, turn, bend or other."""
    DECLARED["make"].append(dict(parts=_names(parts), how=how, material=material, note=note))


def buy(name, qty=1, note=None, parts=()):
    """Something to buy. parts= names the parts of the model it stands for, so they are not listed a second time."""
    DECLARED["buy"].append(dict(name=str(name), qty=qty, note=note, parts=_names(parts)))


def step(title, text="", parts=(), tools=()):
    """One step of the assembly, in order. parts= are the parts that are added in it."""
    DECLARED["step"].append(dict(title=str(title), text=str(text or ""), parts=_names(parts), tools=_names(tools)))


def template(parts):
    """An outline at 1:1 on paper for `parts`: its largest flat face with all holes."""
    DECLARED["template"].append(dict(parts=_names(parts)))


def _load(root):
    """Runs make/plan.py. False when there is none."""
    from . import build
    for v in DECLARED.values():
        v.clear()
    path = root / FILE
    if not path.is_file():
        return False
    old = Path.cwd()
    sys.path.insert(0, str(root))
    os.chdir(root)
    try:
        with build.model_as_module(root):
            runpy.run_path(str(path), run_name="__soma_plan__")
    except Exception as e:  # noqa: BLE001 - an error in the agent's file: name the line
        tb = [f for f in traceback.extract_tb(e.__traceback__) if Path(f.filename).resolve() == path]
        line = getattr(e, "lineno", None) if isinstance(e, SyntaxError) else (tb[-1].lineno if tb else None)
        raise PlanError(f"{FILE}{f' (line {line})' if line else ''}: {type(e).__name__}: {e}") from None
    finally:
        os.chdir(old)
        if sys.path and sys.path[0] == str(root):
            sys.path.pop(0)
    return True


# ---- shapes ---------------------------------------------------------------------------------------------------------

def _props(shape):
    """Measures that do not depend on where a shape is or how it is turned, and `hand`: numbers that change their sign when the
    shape is mirrored (all zero when it equals its mirror image)."""
    import cadquery as cq
    import numpy as np
    from OCP.BRepGProp import BRepGProp
    from OCP.GProp import GProp_GProps
    g = GProp_GProps()
    BRepGProp.VolumeProperties_s(shape.wrapped, g)
    pr = g.PrincipalProperties()
    moments = sorted(abs(x) for x in pr.Moments())
    c = g.CentreOfMass()
    center = np.array([c.X(), c.Y(), c.Z()])

    def vectors(items):
        pts, w = [], []
        for it, size in items:
            pts.append(cq.Shape.centerOfMass(it).toTuple())
            w.append(size)
        if not pts:
            return np.zeros((3, 3))
        p, w = np.array(pts) - center, np.array(w)
        scale = max(float(np.abs(p).max()), 1e-9)
        q = p / scale
        r = (q * q).sum(axis=1)
        return np.array([(w[:, None] * r[:, None] ** k * q).sum(axis=0) / w.sum() for k in range(3)])

    faces = [(f, f.Area()) for f in shape.Faces()]
    edges = [(e, e.Length()) for e in shape.Edges() if e.Length() > 1e-6]
    vf, ve = vectors(faces), vectors(edges)
    hand = [float(np.linalg.det(np.array(m))) for m in (vf, ve, (vf[0], vf[1], ve[1]), (vf[0], ve[0], ve[1]), (vf[1], ve[1], ve[2]))]
    size = [abs(g.Mass()), sum(a for _, a in faces), sum(n for _, n in edges)]
    return dict(size=size, moments=moments, counts=(len(faces), len(edges)), hand=hand)


def _same(a, b):
    """0: different, 1: the same shape, -1: its mirror image."""
    if a["counts"] != b["counts"]:
        return 0
    for x, y in zip(a["size"] + a["moments"], b["size"] + b["moments"]):
        if abs(x - y) > REL * max(abs(x), abs(y), 1e-9):
            return 0
    big = max(range(len(a["hand"])), key=lambda i: abs(a["hand"][i]))
    x, y = a["hand"][big], b["hand"][big]
    if abs(x) < 1e-7 or abs(y) < 1e-7:
        return 1
    return -1 if x * y < 0 else 1


def _box(shape):
    """Length, width and height (falling) of the smallest box around the shape, however it is turned."""
    from OCP.Bnd import Bnd_OBB
    from OCP.BRepBndLib import BRepBndLib
    bb = shape.BoundingBox()
    plain = sorted((bb.xlen, bb.ylen, bb.zlen), reverse=True)
    obb = Bnd_OBB()
    try:
        BRepBndLib.AddOBB_s(shape.wrapped, obb, False, True, False)
        turned = sorted((2 * obb.XHSize(), 2 * obb.YHSize(), 2 * obb.ZHSize()), reverse=True)
    except Exception:  # noqa: BLE001 - the kernel gives up on odd shapes: the plain box is right for most parts
        return plain
    # a box along the axes is what people expect; the turned one only when it is really smaller
    return turned if math.prod(turned) < 0.97 * math.prod(plain) and min(turned) > 0 else plain


def flat_face(shape):
    """(face, thickness) when the shape is a flat sheet: one outline, the same thickness everywhere. Else None."""
    faces = [f for f in shape.Faces() if f.geomType() == "PLANE"]
    if not faces:
        return None
    f = max(faces, key=lambda x: x.Area())
    n = f.normalAt()
    t = [v.Center().dot(n) for v in shape.Vertices()] or [0.0]
    thick = max(t) - min(t)
    vol = abs(shape.Volume())
    if thick <= 0 or abs(f.Area() * thick - vol) > 0.02 * vol:
        return None
    size = _box(shape)
    return (f, thick) if thick <= 0.6 * size[1] else None


def _stock(shape, size):
    """"sheet", "rod" or "" and the text for the cutting list."""
    flat = flat_face(shape)
    if flat:
        return "sheet", flat[1]
    a, b, c = size
    vol = abs(shape.Volume())
    for length, d, e in ((a, b, c), (c, a, b)):
        if abs(d - e) < 0.01 * d and abs(math.pi / 4 * d * e * length - vol) < 0.02 * vol:
            return "rod", d
    return "", 0.0


def fingerprint(shape):
    """Numbers that change when the part changes its shape or its place."""
    bb = shape.BoundingBox()
    return [round(v, 3) for v in (abs(shape.Volume()), shape.Area(), bb.xmin, bb.ymin, bb.zmin, bb.xmax, bb.ymax, bb.zmax)]


def _changed(a, b):
    return len(a) != len(b) or any(abs(x - y) > max(0.02, 5e-5 * abs(x)) for x, y in zip(a, b))


# ---- the plan -------------------------------------------------------------------------------------------------------

def _density(material):
    from . import fem
    text = str(material or "").lower()
    for name, m in fem.MATERIALS.items():
        if name.lower() in text or name.lower().split()[0] in text.split():
            return m["density"]
    for word, name in fem.ALIASES.items():
        if word in text:
            return fem.MATERIALS[name]["density"]
    for word, d in (("mdf", 0.75), ("oak", 0.72), ("beech", 0.72), ("pine", 0.5), ("spruce", 0.45), ("birch", 0.68), ("wood", 0.6), ("brass", 8.5)):
        if word in text:
            return d
    return None


def _groups(items):
    """[(first, [all], mirrored_of)] of parts with the same shape."""
    out = []
    for p in items:
        pr = _props(p["shape"])
        for g in out:
            s = _same(g["props"], pr)
            if s == 1:
                g["parts"].append(p)
                break
        else:
            twin = next((i for i, g in enumerate(out) if _same(g["props"], pr) == -1), None)
            out.append(dict(props=pr, parts=[p], mirror=twin))
    return out


def _match(patterns, names, where, warnings):
    out = []
    for pat in patterns:
        hit = [n for n in names if n == pat] or [n for n in names if fnmatch.fnmatchcase(n, pat)]
        if not hit:
            warnings.append(f"{where}: there is no part {pat!r}")
        out += [n for n in hit if n not in out]
    return out


def _hex(color):
    return "#" + "".join(f"{round(max(0.0, min(1.0, float(v))) * 255):02x}" for v in color[:3])


def _parts_list(own, warnings):
    declared, wants = {}, set()
    names = [p["name"] for p in own]
    for d in DECLARED["make"]:
        how = d["how"]
        if how is not None and how not in HOW:
            warnings.append(f"plan.make({', '.join(d['parts'])}): how={how!r} is not one of {', '.join(HOW)}")
            how = "other"
        for n in _match(d["parts"], names, "plan.make", warnings):
            declared.setdefault(n, {}).update({k: v for k, v in dict(d, how=how).items() if v is not None and k != "parts"})
    for d in DECLARED["template"]:
        wants.update(_match(d["parts"], names, "plan.template", warnings))
    out = []
    for g in _groups(own):
        first = g["parts"][0]
        all_names = [p["name"] for p in g["parts"]]
        says = next((declared[n] for n in all_names if n in declared), {})
        size = _box(first["shape"])
        kind, stock = _stock(first["shape"], size)
        how = says.get("how") or ("print" if size[0] <= PRINTABLE else "cut" if kind == "sheet" else "other")
        material = says.get("material")
        density = _density(material) if material else (1.24 if how == "print" else None)
        cm3 = abs(first["shape"].Volume()) / 1000
        out.append(dict(
            name=all_names[0], names=all_names, qty=len(all_names), size=[round(v, 2) for v in size], stock=kind, stock_size=round(stock, 2),
            how=how, suggested="how" not in says, material=material, note=says.get("note"), cm3=round(cm3, 3),
            grams=round(cm3 * density, 1) if density else None, color=_hex(first["color"]),
            template=kind == "sheet" or any(n in wants for n in all_names),
            mirror_of=out[g["mirror"]]["name"] if g["mirror"] is not None else None))
    return out


def _common_name(names):
    """"Screw" for Screw 1 and Screw 2."""
    base = {re.sub(r"[\s_-]*\d+$", "", n) for n in names}
    return base.pop() if len(names) > 1 and len(base) == 1 and "" not in base else names[0]


def _buy_list(hardware, warnings):
    names = [p["name"] for p in hardware]
    out, covered = [], set()
    for d in DECLARED["buy"]:
        covered.update(hit := _match(d["parts"], names, "plan.buy", warnings))
        qty = d["qty"]
        if not isinstance(qty, (int, float)) or isinstance(qty, bool) or not qty > 0:
            warnings.append(f"plan.buy({d['name']!r}): qty must be a number above 0, not {qty!r}")
            qty = max(len(hit), 1)
        out.append(dict(name=d["name"], qty=qty, note=d["note"], parts=hit, auto=False))
    rest = [p for p in hardware if p["name"] not in covered]
    known, other = {}, []
    for p in rest:
        name = getattr(p.get("fastener"), "designation", None)
        if name:
            known.setdefault(str(name), []).append(p["name"])
        else:
            other.append(p)
    out += [dict(name=n, qty=len(v), note=None, parts=v, auto=True) for n, v in known.items()]
    out += [dict(name=_common_name([p["name"] for p in g["parts"]]), qty=len(g["parts"]), note=None, parts=[p["name"] for p in g["parts"]], auto=True)
            for g in _groups(other)]
    return out


def _neighbours(parts):
    """For every part the indices of those it touches."""
    boxes = [p["shape"].BoundingBox() for p in parts]
    out = [set() for _ in parts]
    exact = len(parts) <= MANY
    for i, a in enumerate(boxes):
        for j in range(i + 1, len(parts)):
            b = boxes[j]
            if (a.xmin - b.xmax > TOUCH or b.xmin - a.xmax > TOUCH or a.ymin - b.ymax > TOUCH or b.ymin - a.ymax > TOUCH
                    or a.zmin - b.zmax > TOUCH or b.zmin - a.zmax > TOUCH):
                continue
            if exact:
                try:
                    if parts[i]["shape"].distance(parts[j]["shape"]) > TOUCH:
                        continue
                except Exception:  # noqa: BLE001 - the boxes say they are close, that has to do
                    pass
            out[i].add(j)
            out[j].add(i)
    return out, boxes


def _auto_steps(parts, made):
    """An order from what touches what: something that stands on the floor first, then what touches it, screws once
    everything they hold is there. A suggestion, no more: it does not know what blocks the way of a tool."""
    if not parts:
        return []
    near, boxes = _neighbours(parts)
    kind = {n: g["name"] for g in made for n in g["names"]}
    screws = {i for i, p in enumerate(parts) if p["role"] == "hardware"}
    body = [i for i in range(len(parts)) if i not in screws]
    steps, placed = [], set()

    def add(what, idx, onto):
        steps.append(dict(kind=what, parts=[parts[i]["name"] for i in idx], onto=[parts[i]["name"] for i in onto]))
        placed.update(idx)

    def fasten():
        ready = sorted(i for i in screws - placed if near[i] and all(k in placed for k in near[i] - screws))
        # a nut belongs to the step of its screw
        if ready:
            add("fasten", ready, sorted({k for i in ready for k in near[i] - screws}))

    floor = min((boxes[i].zmin for i in body), default=0.0)
    while set(body) - placed:
        left = [i for i in body if i not in placed]
        touching = [i for i in left if near[i] & placed]
        if touching:
            last = parts[min(placed, key=lambda i: -i)] if not steps else next(p for p in parts if p["name"] == steps[-1]["parts"][-1])
            first = min(touching, key=lambda i: (parts[i]["group"] != last["group"], boxes[i].zmin, -abs(parts[i]["shape"].Volume()), i))
            idx = [i for i in touching if kind.get(parts[i]["name"]) == kind.get(parts[first]["name"])]
            add("add", idx, sorted({k for i in idx for k in near[i] & placed}))
        else:
            # something that stands on the floor, unless another part holds far more together (the body of a car, not a wheel)
            degree = {i: len(near[i] - screws) for i in left}
            most = max(degree.values())
            stands = [i for i in left if boxes[i].zmin <= floor + 1 and degree[i] >= 0.6 * most] or [i for i in left if degree[i] == most]
            first = max(stands, key=lambda i: (degree[i], abs(parts[i]["shape"].Volume()), -i))
            add("place" if steps else "base", [first], [])
        fasten()
    rest = sorted(screws - placed)
    if rest:
        add("fasten", rest, [])
    return steps


def _key(s):
    return hashlib.sha1(json.dumps([s["title"], s["text"], s["parts"]], ensure_ascii=False).encode()).hexdigest()[:16]


def _read_json(path):
    try:
        v = json.loads(path.read_text(encoding="utf-8"))
        return v if isinstance(v, dict) else {}
    except (OSError, ValueError):
        return {}


def _own_steps(root, parts, confirm, warnings):
    names = [p["name"] for p in parts]
    prints = {p["name"]: fingerprint(p["shape"]) for p in parts}
    seen = _read_json(root / SEEN).get("steps")
    seen = seen if isinstance(seen, dict) else {}
    out, keep = [], {}
    for i, d in enumerate(DECLARED["step"], 1):
        k = _key(d)
        hit = _match(d["parts"], names, f"plan.step {i}", warnings)
        now = {n: prints[n] for n in hit}
        before = seen.get(k)
        fresh = confirm or not isinstance(before, dict)
        changed = [] if fresh else sorted(n for n in set(now) | set(before)
                                          if n not in now or n not in before or not isinstance(before[n], list) or _changed(before[n], now[n]))
        keep[k] = now if fresh else before
        out.append(dict(kind="own", title=d["title"], text=d["text"], parts=hit, onto=[], tools=d["tools"], stale=changed))
    used = {n for s in out for n in s["parts"]}
    missing = [n for n in names if n not in used]
    if out and missing:
        some = ", ".join(missing[:8]) + (" ..." if len(missing) > 8 else "")
        warnings.append(f"No step uses {some}")
    text = json.dumps(dict(version=1, steps=keep), indent=1, sort_keys=True)
    path = root / SEEN
    if out and (not path.is_file() or path.read_text(encoding="utf-8") != text):
        _write(path, text)
    return out


def analyse(root, parts, confirm=False):
    """The plan of `parts` (as build.run_model gives them), with what make/plan.py declared."""
    warnings = []
    real = [p for p in parts if p["role"] != "reference"]
    own, hardware = [p for p in real if p["role"] != "hardware"], [p for p in real if p["role"] == "hardware"]
    made = _parts_list(own, warnings)
    steps = _own_steps(root, real, confirm, warnings) if DECLARED["step"] else _auto_steps(real, made)
    for s in steps:
        s.setdefault("title", None)
        s.setdefault("text", "")
        s.setdefault("tools", [])
        s.setdefault("stale", [])
    return dict(version=1, make=made, buy=_buy_list(hardware, warnings), steps=steps, own_steps=bool(DECLARED["step"]), warnings=warnings)


def run(root, confirm=False):
    from . import build
    root = Path(root).resolve()
    try:
        parts = build.run_model(root)
    except build.BuildError as e:
        raise PlanError(f"The model does not build: {e.message}" + (f" ({e.file}:{e.line})" if e.file and e.line else "")) from None
    has_file = _load(root)
    res = analyse(root, parts, confirm)
    res.update(file=FILE if has_file else None, created=time.time())
    (root / ".soma").mkdir(exist_ok=True)
    _write(root / RESULT, json.dumps(res, ensure_ascii=False))
    return res, parts


# ---- words ----------------------------------------------------------------------------------------------------------

def _list(names, most=6):
    names = list(names)
    return ", ".join(names[:most]) + (f" and {len(names) - most} more" if len(names) > most else "")


def step_title(s):
    if s["title"]:
        return s["title"]
    what = _list(s["parts"])
    if s["kind"] == "base":
        return f"Start with {what}"
    if s["kind"] == "fasten":
        return f"Fasten with {what}"
    if s["kind"] == "add" and s["onto"]:
        return f"Add {what} to {_list(s['onto'], 3)}"
    return f"Place {what}"


def size_text(g):
    a, b, c = (f"{v:g}" for v in (round(x, 1) for x in g["size"]))
    if g["stock"] == "sheet":
        dims = sorted(g["size"], reverse=True)
        others = sorted(dims, key=lambda v: abs(v - g["stock_size"]))[1:]
        return f"{max(others):.1f} x {min(others):.1f} mm, {g['stock_size']:g} mm thick"
    if g["stock"] == "rod":
        length = max(g["size"], key=lambda v: abs(v - g["stock_size"]))
        return f"\u2300{g['stock_size']:g} x {length:.1f} mm"
    return f"{a} x {b} x {c} mm"


def text(res):
    lines = ["Make:"]
    for g in res["make"]:
        extra = "; ".join(x for x in (g["material"], g["note"], f"mirror image of {g['mirror_of']}" if g["mirror_of"] else None) if x)
        lines.append(f"  {g['qty']} x {g['name']}: {size_text(g)}, {g['how']}{' (suggested)' if g['suggested'] else ''}{'; ' + extra if extra else ''}")
        if g["qty"] > 1:
            lines.append(f"      ({_list(g['names'])})")
    if res["buy"]:
        lines.append("Buy:")
        lines += [f"  {b['qty']:g} x {b['name']}{': ' + b['note'] if b['note'] else ''}" for b in res["buy"]]
    lines.append("Steps:" if res["own_steps"] else "Steps (suggested from what touches what; write make/plan.py for real ones):")
    for i, s in enumerate(res["steps"], 1):
        lines.append(f"  {i}. {step_title(s)}")
        if s["text"]:
            lines.append(f"     {s['text']}")
        if s["stale"]:
            lines.append(f"     OLDER THAN THE MODEL: {_list(s['stale'])} changed since this step was written")
    lines += [f"Warning: {w}" for w in res["warnings"]]
    return "\n".join(lines)
