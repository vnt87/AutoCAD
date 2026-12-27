"""Edits by hand (`edits.json`): shapes drawn on a flat face of a part in the 3D view, then cut into it or added to it by a depth.

model.py stays as it is. `soma build` runs it and then applies the edits to the parts, in the order they were made. An edit remembers
its face: which one it was, its direction and its middle. After a change to the model the face is looked for again. Is it not
certain which one it is, the edit is left out and said so, never guessed. The agent can write an edit into model.py
(`soma edits code`) and take it off the list. ROADMAP-2.0 Stage 7.

    {"version": 1, "edits": [{
        "id": 1, "part": "Body", "what": "cut", "depth": 5,              # depth null: cut through everything
        "shapes": [{"kind": "rect", "at": [0, 10], "size": [20, 8]},     # mm on the face, from its middle
                   {"kind": "circle", "at": [15, 0], "d": 6},
                   {"kind": "path", "start": [0, 0], "to": [{"at": [10, 0]}, {"at": [10, 8], "via": [13, 4]}]}],
        "plane": {"origin": [0, 0, 20], "x": [1, 0, 0], "normal": [0, 0, 1]},
        "face": {"index": 4, "faces": 26, "alike": 1}, "off": false}]}
"""
import json
import math
from pathlib import Path

FILE = "edits.json"
MAX_EDITS, MAX_SHAPES, MAX_POINTS = 200, 50, 500
LIMIT = 1e5              # mm: nothing a person draws is larger
SAME = 1 - 1e-6          # cosine between two directions that count as the same
# What became of the edits in the last run_model(): [dict(id, part, text, ok, off, message)]
RESULTS = []
WARNINGS = []
SKIP = False             # run_model() gives the parts as model.py makes them, for code()


class EditError(Exception):
    """An edit that cannot be read or applied, in words for the person."""


# ---- reading -------------------------------------------------------------------------------------------------------------

def _numbers(v, n, what):
    if not isinstance(v, (list, tuple)) or len(v) != n or not all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in v):
        raise EditError(f"{what} needs {n} numbers")
    if not all(math.isfinite(x) and abs(x) <= LIMIT for x in v):
        raise EditError(f"{what} is out of range")
    return [float(x) for x in v]


def _length(v, what):
    x = _numbers([v], 1, what)[0]
    if x < 0.01:
        raise EditError(f"{what} must be at least 0.01 mm")
    return x


def _shape(s):
    if not isinstance(s, dict):
        raise EditError("a shape must be an object")
    kind = s.get("kind")
    if kind == "rect":
        size = _numbers(s.get("size"), 2, "size")
        return dict(kind=kind, at=_numbers(s.get("at"), 2, "at"), size=[_length(size[0], "The width"), _length(size[1], "The height")])
    if kind == "circle":
        return dict(kind=kind, at=_numbers(s.get("at"), 2, "at"), d=_length(s.get("d"), "The diameter"))
    if kind == "path":
        to = s.get("to")
        if not isinstance(to, list) or not 1 <= len(to) <= MAX_POINTS or not all(isinstance(t, dict) for t in to):
            raise EditError(f"an outline needs 1 to {MAX_POINTS} sections")
        out = []
        for t in to:
            seg = dict(at=_numbers(t.get("at"), 2, "at"))
            if t.get("via") is not None:
                seg["via"] = _numbers(t["via"], 2, "via")
            out.append(seg)
        return dict(kind=kind, start=_numbers(s.get("start"), 2, "start"), to=out)
    raise EditError(f"unknown shape {kind!r}")


def _unit(v, what):
    v = _numbers(v, 3, what)
    n = math.sqrt(sum(x * x for x in v))
    if n < 1e-9:
        raise EditError(f"{what} must not be zero")
    return [x / n for x in v]


def clean(e):
    """The checked form of one edit, only with what belongs into it. EditError says what is wrong."""
    if not isinstance(e, dict):
        raise EditError("an edit must be an object")
    if not isinstance(e.get("part"), str) or not e["part"].strip():
        raise EditError("the part is missing")
    if e.get("what") not in ("cut", "add"):
        raise EditError("what must be \"cut\" or \"add\"")
    depth = e.get("depth")
    if depth is None and e["what"] == "add":
        raise EditError("Type how far it should stand out")
    shapes = e.get("shapes")
    if not isinstance(shapes, list) or not 1 <= len(shapes) <= MAX_SHAPES:
        raise EditError(f"an edit needs 1 to {MAX_SHAPES} shapes")
    plane, face = e.get("plane"), e.get("face")
    if not isinstance(plane, dict) or not isinstance(face, dict):
        raise EditError("the face is missing")
    normal, x = _unit(plane.get("normal"), "normal"), _unit(plane.get("x"), "x")
    if abs(sum(a * b for a, b in zip(normal, x))) > 1e-4:
        raise EditError("x must lie in the plane of the face")
    index = face.get("index")
    if not isinstance(index, int) or isinstance(index, bool) or index < 0:
        raise EditError("the number of the face is missing")
    out = dict(part=e["part"], what=e["what"], depth=None if depth is None else _length(depth, "The depth"), shapes=[_shape(s) for s in shapes],
               plane=dict(origin=_numbers(plane.get("origin"), 3, "origin"), x=x, normal=normal), face=dict(index=index))
    for k in ("faces", "alike"):
        if isinstance(face.get(k), int) and not isinstance(face[k], bool):
            out["face"][k] = face[k]
    if e.get("off") is True:
        out["off"] = True
    return out


def read(root):
    """(edits, problem). Entries that cannot be read stay in the list as dict(id, bad=reason), so nobody loses them silently."""
    f = Path(root) / FILE
    try:
        data = json.loads(f.read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        return [], None
    except (OSError, ValueError) as e:
        return [], f"{FILE} cannot be read, the edits by hand are left out: {e}"
    items = data.get("edits") if isinstance(data, dict) else None
    if not isinstance(items, list):
        return [], f"{FILE} has no list \"edits\", the edits by hand are left out"
    out, used = [], set()
    for n, raw in enumerate(items[:MAX_EDITS], 1):
        i = raw.get("id") if isinstance(raw, dict) else None
        if not isinstance(i, int) or isinstance(i, bool) or i in used:
            i = max([*used, n - 1], default=0) + 1
        used.add(i)
        try:
            out.append(dict(clean(raw), id=i))
        except EditError as e:
            out.append(dict(id=i, bad=str(e), part=str(raw.get("part", "")) if isinstance(raw, dict) else ""))
    return out, f"{FILE} has more than {MAX_EDITS} edits, the rest is left out" if len(items) > MAX_EDITS else None


def describe(e):
    """One line in plain words, for warnings and the list in the app."""
    if "bad" in e:
        return f"Edit {e['id']}"
    names = dict(rect="rectangle", circle="circle", path="outline")
    kinds = [names[s["kind"]] for s in e["shapes"]]
    what = kinds[0] if len(kinds) == 1 else f"{len(kinds)} shapes"
    if len(kinds) == 1 and e["shapes"][0]["kind"] == "circle":
        what = f"circle {_n(e['shapes'][0]['d'])} mm"
    elif len(kinds) == 1 and e["shapes"][0]["kind"] == "rect":
        w, h = e["shapes"][0]["size"]
        what = f"rectangle {_n(w)} x {_n(h)} mm"
    if e["what"] == "add":
        return f"{what}, {_n(e['depth'])} mm added to {e['part']}"
    return f"{what} cut through {e['part']}" if e["depth"] is None else f"{what}, {_n(e['depth'])} mm cut into {e['part']}"


def _n(v):
    return f"{round(float(v), 4):g}" if abs(v) < 1e6 else str(v)


# ---- the face ------------------------------------------------------------------------------------------------------------

def _flat(face):
    """The outward normal of a flat face, None for others."""
    if face.geomType() != "PLANE":
        return None
    n = face.normalAt()
    return (n.x, n.y, n.z)


def _dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def _middle(face, x, normal):
    """The middle of the face's box in the directions of the sketch. Holes in the face do not move it."""
    import cadquery as cq
    local = cq.Plane(origin=(0, 0, 0), xDir=tuple(x), normal=tuple(normal))
    b = face.moved(cq.Location(local).inverse).BoundingBox()
    p = local.toWorldCoords(((b.xmin + b.xmax) / 2, (b.ymin + b.ymax) / 2, (b.zmin + b.zmax) / 2))
    return [p.x, p.y, p.z]


def _alike(faces, normal):
    out = []
    for i, f in enumerate(faces):
        n = _flat(f)
        if n is not None and _dot(n, normal) > SAME:
            out.append(i)
    return out


def _find(shape, e):
    """The face the edit was drawn on: its number when the part still has as many faces, else the face at the same place, else the
    only one that looks this way, if it was the only one before. EditError when none of this is certain."""
    faces, normal, face = shape.Faces(), e["plane"]["normal"], e["face"]
    same_way = _alike(faces, normal)
    if face.get("faces") == len(faces) and face["index"] in same_way:
        return faces[face["index"]]
    origin = e["plane"]["origin"]
    size = max(shape.BoundingBox().DiagonalLength, 1.0)
    here = [i for i in same_way if math.dist(_middle(faces[i], e["plane"]["x"], normal), origin) < 1e-5 * size]
    if len(here) == 1:
        return faces[here[0]]
    if len(same_way) == 1 and face.get("alike") == 1:
        return faces[same_way[0]]
    raise EditError("the face it was drawn on is not there any more, or it is not certain which one it is")


# ---- applying ------------------------------------------------------------------------------------------------------------

def _tool(cq, e, origin, reach):
    """The drawn shapes as one body, standing on the face or reaching into it."""
    plane = cq.Plane(origin=tuple(origin), xDir=tuple(e["plane"]["x"]), normal=tuple(e["plane"]["normal"]))
    far = e["depth"] if e["depth"] is not None else reach
    if e["what"] == "cut":
        far = -far
    tool = None
    for s in e["shapes"]:
        w = cq.Workplane(plane)
        if s["kind"] == "rect":
            w = w.center(*s["at"]).rect(*s["size"])
        elif s["kind"] == "circle":
            w = w.center(*s["at"]).circle(s["d"] / 2)
        else:
            w = w.moveTo(*s["start"])
            for t in s["to"]:
                w = w.threePointArc(tuple(t["via"]), tuple(t["at"])) if "via" in t else w.lineTo(*t["at"])
            w = w.close()
        try:
            body = w.extrude(far).val()
            good = body.isValid() and body.Volume() > 1e-9
        except Exception:  # noqa: BLE001 - OCCT names no reason a person could use
            good = False
        if not good:
            raise EditError("the outline crosses itself or encloses nothing" if s["kind"] == "path" else "the shape cannot be built")
        tool = body if tool is None else tool.fuse(body)
    return tool


def apply_one(shape, e):
    """The part with the edit. EditError when the face is gone or the edit would do nothing."""
    import cadquery as cq
    face = _find(shape, e)
    origin = _middle(face, e["plane"]["x"], e["plane"]["normal"])
    before, solids = shape.Volume(), len(shape.Solids())
    if not solids:
        raise EditError("the part is not a solid body")
    tool = _tool(cq, e, origin, shape.BoundingBox().DiagonalLength + 1)
    try:
        out = shape.cut(tool) if e["what"] == "cut" else shape.fuse(tool)
    except Exception as err:  # noqa: BLE001
        raise EditError(f"the shapes could not be joined ({type(err).__name__})") from None
    try:
        out = out.clean()
    except Exception:  # noqa: BLE001 - only merges faces, the shape is right without it
        pass
    after, eps = out.Volume(), 1e-7 * max(before, 1.0)
    if e["what"] == "cut":
        if after < eps:
            raise EditError("nothing of the part would be left")
        if before - after < eps:
            raise EditError("it does not reach the part, nothing would be cut away")
    else:
        if after - before < eps:
            raise EditError("the part is already there, nothing would be added")
        if len(out.Solids()) > solids:
            raise EditError("it does not touch the part and would float beside it")
    if not out.isValid():
        raise EditError("the result would not be a proper body")
    left = out.Solids()
    return left[0] if len(left) == 1 else out


def apply(parts, root):
    """Applies edits.json to the registered parts (their dicts are changed). What happened is in RESULTS and WARNINGS, which are
    returned too. An edit never fails a build."""
    RESULTS.clear()
    WARNINGS.clear()
    if SKIP:
        return WARNINGS
    items, problem = read(root)
    if problem:
        WARNINGS.append(problem)
    by_name = {p["name"]: p for p in parts}
    for e in items:
        r = dict(id=e["id"], part=e["part"], text=describe(e), ok=False, off=bool(e.get("off")), message=None)
        RESULTS.append(r)
        if r["off"]:
            continue
        try:
            if "bad" in e:
                raise EditError(e["bad"])
            p = by_name.get(e["part"])
            if p is None:
                raise EditError(f"there is no part {e['part']!r} any more")
            p["shape"] = apply_one(p["shape"], e)
            r["ok"] = True
        except EditError as err:
            r["message"] = str(err)
        except Exception as err:  # noqa: BLE001 - OCCT, with a shape nobody thought of
            r["message"] = f"it could not be applied ({type(err).__name__}: {err})"
        if r["message"]:
            WARNINGS.append(f"Edit by hand {e['id']} ({r['text']}) was left out: {r['message']}.")
    return WARNINGS


# ---- changing the list ---------------------------------------------------------------------------------------------------

def _write(root, items):
    from . import build as sbuild
    root = Path(root)
    (root / ".soma").mkdir(exist_ok=True)
    text = json.dumps(dict(version=1, edits=items), indent=1, ensure_ascii=False) + "\n"
    sbuild.write_atomic(root / FILE, lambda p: p.write_text(text, encoding="utf-8", newline="\n"), root / ".soma")


def _raw(root):
    """The entries as they are in the file, also those this version cannot read. A broken file is never overwritten."""
    f = Path(root) / FILE
    if not f.exists():
        return []
    try:
        items = json.loads(f.read_text(encoding="utf-8-sig"))["edits"]
        if isinstance(items, list) and all(isinstance(x, dict) for x in items):
            return items
    except (OSError, ValueError, KeyError, TypeError):
        pass
    raise EditError(f"{FILE} cannot be read. Repair or delete it first, nothing was changed")


def add(root, draft):
    """Checks a new edit on the model as it is now and writes it into edits.json. Returns it with its id.
    The viewer knows the face only as a mesh: the exact middle and what tells the face from the others are worked out here."""
    from . import build as sbuild
    root = Path(root).resolve()
    e = clean(draft)
    items = _raw(root)
    if len(items) >= MAX_EDITS:
        raise EditError(f"a model holds at most {MAX_EDITS} edits by hand. Let the agent write some of them into the model")
    parts = sbuild.run_model(root)
    p = next((x for x in parts if x["name"] == e["part"]), None)
    if p is None:
        raise EditError(f"there is no part {e['part']!r}")
    if p["role"] != "part":
        raise EditError(f"{e['part']} is a bought or reference part, it is not made here")
    faces = p["shape"].Faces()
    i, plane = e["face"]["index"], e["plane"]
    if i >= len(faces) or _flat(faces[i]) is None:
        raise EditError("only flat faces can be drawn on")
    n = _flat(faces[i])
    if _dot(n, plane["normal"]) < 1 - 1e-4 or abs(_dot(n, plane["origin"]) - _dot(n, (faces[i].Center().x, faces[i].Center().y, faces[i].Center().z))) > 0.05:
        raise EditError("the model has changed since you drew this. Draw it again")
    # exactly the direction of the face, and x exactly in it
    x = [a - _dot(plane["x"], n) * b for a, b in zip(plane["x"], n)]
    x = _unit([0.0 if abs(v) < 1e-9 else v for v in x], "x")
    middle = _middle(faces[i], x, n)
    y = (n[1] * x[2] - n[2] * x[1], n[2] * x[0] - n[0] * x[2], n[0] * x[1] - n[1] * x[0])
    off = [a - b for a, b in zip(plane["origin"], middle)]
    du, dv = _dot(off, x), _dot(off, y)
    if math.hypot(du, dv) > 0.05:  # below that it is the inaccuracy of the mesh, and typed numbers should stay as typed
        e["shapes"] = [_shifted(s, du, dv) for s in e["shapes"]]
    e["plane"] = dict(origin=[round(v, 6) for v in middle], x=[round(v, 9) for v in x], normal=[round(v, 9) for v in n])
    e["face"] = dict(index=i, faces=len(faces), alike=len(_alike(faces, n)))
    apply_one(p["shape"], e)
    e = dict(id=max([x.get("id", 0) for x in items if isinstance(x.get("id"), int)], default=0) + 1, **e)
    _write(root, items + [e])
    return e


def _shifted(s, du, dv):
    def m(p):
        return [round(p[0] + du, 6), round(p[1] + dv, 6)]
    if s["kind"] == "path":
        return dict(s, start=m(s["start"]), to=[dict(t, at=m(t["at"]), **({"via": m(t["via"])} if "via" in t else {})) for t in s["to"]])
    return dict(s, at=m(s["at"]))


def remove(root, edit_id):
    items = _raw(root)
    left = [x for x in items if x.get("id") != edit_id]
    if len(left) == len(items):
        raise EditError(f"there is no edit {edit_id}")
    _write(root, left)


def code(root):
    """The edits as CadQuery, for the agent to write into model.py. The places are those of the model as it is now."""
    from . import build as sbuild
    global SKIP
    items, problem = read(root)
    if problem:
        raise EditError(problem)
    if not items:
        return "# There are no edits by hand.\n"
    SKIP = True
    try:
        shapes = {p["name"]: p["shape"] for p in sbuild.run_model(Path(root).resolve())}
    finally:
        SKIP = False
    out = ["# Write these steps into the code of the part, then take them off the list: soma edits remove <number>"]
    for e in items:
        out.append(f"\n# Edit {e['id']}: {describe(e)}")
        if e.get("off"):
            out.append("# switched off, not part of the model")
            continue
        try:
            if "bad" in e:
                raise EditError(e["bad"])
            if e["part"] not in shapes:
                raise EditError(f"there is no part {e['part']!r}")
            shape = shapes[e["part"]]
            origin = _middle(_find(shape, e), e["plane"]["x"], e["plane"]["normal"])
            shapes[e["part"]] = apply_one(shape, e)
        except EditError as err:
            out.append(f"# left out: {err}")
            continue
        t = lambda v: "(" + ", ".join(_n(0.0 if abs(a) < 1e-9 else a) for a in v) + ")"  # noqa: E731
        far = e["depth"] if e["depth"] is not None else math.ceil(shape.BoundingBox().DiagonalLength + 1)
        out.append(f"plane = cq.Plane(origin={t(origin)}, xDir={t(e['plane']['x'])}, normal={t(e['plane']['normal'])})")
        for k, s in enumerate(e["shapes"]):
            if s["kind"] == "rect":
                w = f".center{t(s['at'])}.rect{t(s['size'])}"
            elif s["kind"] == "circle":
                w = f".center{t(s['at'])}.circle({_n(s['d'] / 2)})"
            else:
                w = f".moveTo{t(s['start'])}" + "".join(f".threePointArc({t(a['via'])}, {t(a['at'])})" if "via" in a else f".lineTo{t(a['at'])}" for a in s["to"]) + ".close()"
            out.append(f"{'tool = ' if k == 0 else 'tool = tool.union('}cq.Workplane(plane){w}.extrude({_n(far if e['what'] == 'add' else -far)}){'' if k == 0 else ')'}")
        out.append(f"part = part.{'cut' if e['what'] == 'cut' else 'union'}(tool)  # part: the variable of {e['part']!r}")
    return "\n".join(out) + "\n"
