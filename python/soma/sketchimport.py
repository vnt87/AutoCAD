"""Drawings and meshes as a start for a model: import_sketch() for DXF and SVG, import_mesh() for STL, 3MF, AMF and OBJ.

    plate = import_sketch("inputs/plate.dxf").extrude(4)
    logo = import_sketch("inputs/logo.svg", width=60, center=True).extrude(1.2)
    bracket = import_mesh("inputs/bracket.stl")          # flat triangles, but a real solid: cut, union and STEP work

A sketch comes as pending wires of a Workplane on XY: holes inside an outline stay holes when it is extruded.
"""
import math
import re
import xml.etree.ElementTree as ET
from pathlib import Path

import numpy as np

# $INSUNITS of a DXF file in mm. 0 (no unit) and everything unknown count as mm
_DXF_MM = {1: 25.4, 2: 304.8, 4: 1.0, 5: 10.0, 6: 1000.0, 8: 25.4e-6, 9: 0.0254, 10: 914.4, 13: 0.001, 14: 100.0}
_SVG_MM = {"": 25.4 / 96, "px": 25.4 / 96, "pt": 25.4 / 72, "pc": 25.4 / 6, "mm": 1.0, "cm": 10.0, "q": 0.25, "in": 25.4}
GAP = 0.01              # ends of lines closer than this (mm) belong together
MAX_TRIANGLES = 20000


def _note(path, text):
    from . import registry
    line = f"{path}: {text}"
    if line not in registry.IMPORT_WARNINGS:
        registry.IMPORT_WARNINGS.append(line)


def import_sketch(path, width=None, center=False, layers=None):
    """Imports the lines of a DXF or SVG file (e.g. from inputs/) as a sketch: import_sketch("inputs/plate.dxf").extrude(4).

    width    scales the drawing to this width in mm. Without it the units of the file count (DXF without a unit: mm)
    center   True puts its middle on the origin. Without it a DXF keeps its coordinates, an SVG has its lower left corner at 0, 0
    layers   DXF: only these layers, a name or a list
    Only closed outlines can be extruded. Texts are not imported: turn them into paths in the drawing program first.
    """
    import cadquery as cq
    p = Path(path)
    if not p.is_file():
        raise FileNotFoundError(f"import_sketch: there is no file {str(path)!r}")
    ext = p.suffix.lower()
    if ext == ".dxf":
        edges, left = _dxf_edges(p, layers)
    elif ext == ".svg":
        if layers is not None:
            raise ValueError("import_sketch: layers= only works with DXF files")
        edges, left = _svg_edges(p)
    else:
        raise ValueError(f"import_sketch reads DXF and SVG files, not {p.name!r}. For STEP files: import_step(), for meshes: import_mesh()")
    if left:
        _note(path, "not imported: " + ", ".join(f"{n} x {what}" for what, n in sorted(left.items())) + ".")
    wires = _wires(edges)
    closed = [w for w in wires if w.IsClosed()]
    if not closed:
        raise ValueError(f"import_sketch: {p.name} has no closed outline ({len(wires)} open line(s)). Close the gaps in the drawing.")
    if len(closed) < len(wires):
        _note(path, f"{len(wires) - len(closed)} open line(s) left out: only closed outlines can be extruded.")
    if width is not None:
        size = cq.Compound.makeCompound(closed).BoundingBox().xlen
        if not width > 0 or size < 1e-9:
            raise ValueError("import_sketch: width= must be greater than 0")
        closed = [w.scale(width / size) for w in closed]
    if center:
        b = cq.Compound.makeCompound(closed).BoundingBox()
        closed = [w.translate(cq.Vector(-(b.xmin + b.xmax) / 2, -(b.ymin + b.ymax) / 2, 0)) for w in closed]
    return cq.Workplane("XY").newObject(closed).toPending()


def _wires(edges):
    from OCP.ShapeAnalysis import ShapeAnalysis_FreeBounds
    from OCP.TopTools import TopTools_HSequenceOfShape
    from cadquery import Shape
    if not edges:
        return []
    given, out = TopTools_HSequenceOfShape(), TopTools_HSequenceOfShape()
    for e in edges:
        given.Append(e.wrapped)
    ShapeAnalysis_FreeBounds.ConnectEdgesToWires_s(given, GAP, False, out)
    return [Shape.cast(w) for w in out]


# ---- DXF ------------------------------------------------------------------------------------------------------------

def _dxf_edges(path, layers):
    import ezdxf
    from cadquery.occ_impl.importers import dxf as cqdxf
    try:
        doc = ezdxf.readfile(str(path))
    except (OSError, ezdxf.DXFError, UnicodeDecodeError) as e:
        raise ValueError(f"import_sketch: {path.name} cannot be read ({e})") from None
    want = None if layers is None else {n.lower() for n in ([layers] if isinstance(layers, str) else layers)}
    known = {la.dxf.name.lower() for la in doc.layers} | {e.dxf.layer.lower() for e in doc.modelspace()}
    if want is not None and not want & known:
        raise ValueError(f"import_sketch: {path.name} has no layer {', '.join(sorted(want))}. Layers: {', '.join(sorted(known))}")
    edges, left = [], {}

    def take(entities, depth=0):
        for e in entities:
            kind = e.dxftype()
            if kind == "INSERT":           # a block: what is in it, where it is placed
                if depth < 8:
                    take(e.virtual_entities(), depth + 1)
                continue
            if want is not None and e.dxf.layer.lower() not in want:
                continue
            fn = cqdxf.DXF_CONVERTERS.get(kind)
            got = list(fn(e)) if fn else []
            if got:
                edges.extend(got)
            elif kind not in ("POINT", "VIEWPORT"):
                left[kind.lower()] = left.get(kind.lower(), 0) + 1

    take(doc.modelspace())
    unit = _DXF_MM.get(int(doc.header.get("$INSUNITS", 0) or 0), 1.0)
    return ([e.scale(unit) for e in edges] if unit != 1.0 else edges), left


# ---- SVG ------------------------------------------------------------------------------------------------------------

_NUM = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
_TOKEN = re.compile(r"([MmLlHhVvCcSsQqTtAaZz])|([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)")
_ARGS = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, A=7, Z=0)


def _length(text, full=0.0):
    """A length of the file in its user units."""
    m = re.fullmatch(r"\s*([-+0-9.eE]+)\s*([a-zA-Z%]*)\s*", text or "")
    if not m:
        return 0.0
    v, unit = float(m[1]), m[2].lower()
    if unit == "%":
        return v / 100 * full
    return v * _SVG_MM.get(unit, _SVG_MM["px"]) / _SVG_MM["px"]


def _matrix(text):
    m = np.eye(3)
    for name, args in re.findall(r"(\w+)\s*\(([^)]*)\)", text or ""):
        a = [float(x) for x in _NUM.findall(args)]
        t = np.eye(3)
        if name == "matrix" and len(a) == 6:
            t[:2] = [[a[0], a[2], a[4]], [a[1], a[3], a[5]]]
        elif name == "translate" and a:
            t[:2, 2] = a[0], a[1] if len(a) > 1 else 0
        elif name == "scale" and a:
            t[0, 0], t[1, 1] = a[0], a[1] if len(a) > 1 else a[0]
        elif name == "rotate" and a:
            c, s = math.cos(math.radians(a[0])), math.sin(math.radians(a[0]))
            t[:2, :2] = [[c, -s], [s, c]]
            if len(a) == 3:
                to, fro = np.eye(3), np.eye(3)
                to[:2, 2], fro[:2, 2] = a[1:], [-a[1], -a[2]]
                t = to @ t @ fro
        elif name == "skewX" and a:
            t[0, 1] = math.tan(math.radians(a[0]))
        elif name == "skewY" and a:
            t[1, 0] = math.tan(math.radians(a[0]))
        m = m @ t
    return m


def _svg_edges(path):
    try:
        root = ET.fromstring(path.read_bytes())
    except (OSError, ET.ParseError) as e:
        raise ValueError(f"import_sketch: {path.name} cannot be read ({e})") from None
    if _tag(root) != "svg":
        raise ValueError(f"import_sketch: {path.name} is not an SVG drawing")
    box = [float(x) for x in _NUM.findall(root.get("viewBox") or "")]
    px = _SVG_MM["px"]
    w, h = _length(root.get("width"), 0), _length(root.get("height"), 0)
    if len(box) == 4 and box[2] > 0 and box[3] > 0:
        # the smaller scale fits the drawing into its frame (preserveAspectRatio), one of the two may be missing
        scale = min(([w / box[2]] if w else []) + ([h / box[3]] if h else []) or [1.0]) * px
    else:
        box, scale = [0.0, 0.0, 0.0, h], px
    # y points down in an SVG
    base = np.array([[scale, 0, -box[0] * scale], [0, -scale, (box[1] + box[3]) * scale], [0, 0, 1]])
    ids = {e.get("id"): e for e in root.iter() if e.get("id")}
    edges, left = [], {}

    def walk(e, m, depth=0):
        tag = _tag(e)
        style = (e.get("style") or "").replace(" ", "")
        if tag in ("defs", "clipPath", "mask", "symbol", "marker", "pattern", "metadata", "style", "title", "desc", "script") and depth:
            return
        if e.get("display") == "none" or "display:none" in style:
            return
        m = m @ _matrix(e.get("transform"))
        if tag in ("svg", "g", "a", "switch") or (tag == "symbol" and not depth):
            for c in e:
                walk(c, m, depth + 1)
        elif tag == "use":
            ref = ids.get((e.get("href") or e.get("{http://www.w3.org/1999/xlink}href") or "").lstrip("#"))
            if ref is not None and depth < 20:
                at = np.eye(3)
                at[:2, 2] = _length(e.get("x")), _length(e.get("y"))
                walk(ref, m @ at, depth + 1)
        elif tag in _SHAPES:
            edges.extend(_SHAPES[tag](e, m))
        elif isinstance(e.tag, str) and "}" in e.tag and "svg" not in e.tag:
            pass                          # editor data (Inkscape)
        else:
            left[tag] = left.get(tag, 0) + 1

    walk(root, base)
    return edges, left


def _tag(e):
    return e.tag.rsplit("}", 1)[-1] if isinstance(e.tag, str) else "comment"


def _at(m, x, y):
    import cadquery as cq
    v = m @ np.array([x, y, 1.0])
    return cq.Vector(float(v[0]), float(v[1]), 0)


def _line(m, a, b):
    import cadquery as cq
    p, q = _at(m, *a), _at(m, *b)
    return [cq.Edge.makeLine(p, q)] if (q - p).Length > 1e-6 else []


def _bezier(m, *pts):
    import cadquery as cq
    v = [_at(m, *p) for p in pts]
    if max((q - v[0]).Length for q in v[1:]) < 1e-6:
        return []
    return [cq.Edge.makeBezier(v)]


def _even(m):
    """The scale of a transformation that keeps circles round, otherwise None."""
    a = m[:2, :2]
    g = a.T @ a
    return math.sqrt(g[0, 0]) if abs(g[0, 1]) < 1e-9 * g[0, 0] and abs(g[0, 0] - g[1, 1]) < 1e-9 * g[0, 0] else None


def _ellipse(m, cx, cy, rx, ry):
    import cadquery as cq
    if rx <= 0 or ry <= 0:
        return []
    k = _even(m)
    if k and abs(rx - ry) < 1e-9 * rx:
        return [cq.Edge.makeCircle(rx * k, _at(m, cx, cy))]
    return _arcs(m, (cx, cy), rx, ry, 0.0, 0.0, 2 * math.pi)


def _arcs(m, c, rx, ry, turn, a0, sweep):
    """A piece of an ellipse in pieces of at most a quarter: round ones as arcs, others as cubic curves (0.03 % of the radius off)."""
    import cadquery as cq
    n = max(1, math.ceil(abs(sweep) / (math.pi / 2) - 1e-9))
    d = sweep / n
    ct, st = math.cos(turn), math.sin(turn)

    def at(x, y):
        return c[0] + ct * rx * x - st * ry * y, c[1] + st * rx * x + ct * ry * y

    out = []
    round_ = abs(rx - ry) < 1e-9 * rx and _even(m)
    for i in range(n):
        a, b = a0 + i * d, a0 + (i + 1) * d
        p, q = (math.cos(a), math.sin(a)), (math.cos(b), math.sin(b))
        if round_:
            h = (a + b) / 2
            out.append(cq.Edge.makeThreePointArc(_at(m, *at(*p)), _at(m, *at(math.cos(h), math.sin(h))), _at(m, *at(*q))))
        else:
            k = 4 / 3 * math.tan(d / 4)
            out += _bezier(m, at(*p), at(p[0] - k * p[1], p[1] + k * p[0]), at(q[0] + k * q[1], q[1] - k * q[0]), at(*q))
    return out


def _rect(e, m):
    x, y, w, h = (_length(e.get(k)) for k in ("x", "y", "width", "height"))
    if w <= 0 or h <= 0:
        return []
    rx, ry = e.get("rx"), e.get("ry")
    rx, ry = _length(rx if rx is not None else ry), _length(ry if ry is not None else rx)
    rx, ry = min(rx, w / 2), min(ry, h / 2)
    if rx <= 0 or ry <= 0:
        p = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
        return [s for i in range(4) for s in _line(m, p[i], p[(i + 1) % 4])]
    q, out = math.pi / 2, []
    for (cx, cy), a, (p0, p1) in (((x + w - rx, y + ry), -q, ((x + rx, y), (x + w - rx, y))),
                                  ((x + w - rx, y + h - ry), 0, ((x + w, y + ry), (x + w, y + h - ry))),
                                  ((x + rx, y + h - ry), q, ((x + w - rx, y + h), (x + rx, y + h))),
                                  ((x + rx, y + ry), 2 * q, ((x, y + h - ry), (x, y + ry)))):
        out += _line(m, p0, p1) + _arcs(m, (cx, cy), rx, ry, 0.0, a, q)
    return out


def _poly(e, m):
    v = [float(x) for x in _NUM.findall(e.get("points") or "")]
    p = list(zip(v[::2], v[1::2]))
    if _tag(e) == "polygon" and len(p) > 2:
        p.append(p[0])
    return [s for a, b in zip(p, p[1:]) for s in _line(m, a, b)]


def _path(e, m):
    out, args, cmd = [], [], None
    at = start = (0.0, 0.0)
    ctrl = None                           # the control point before, for S and T
    tokens = _path_tokens(e.get("d") or "")
    for cmd, args in tokens:
        c, rel = cmd.upper(), cmd.islower()
        ox, oy = at if rel else (0.0, 0.0)
        before, ctrl = ctrl, None
        if c == "M":
            at = start = (ox + args[0], oy + args[1])
        elif c == "Z":
            out += _line(m, at, start)
            at = start
        elif c in "LHV":
            to = (ox + args[0], oy + args[1]) if c == "L" else (ox + args[0], at[1]) if c == "H" else (at[0], oy + args[0])
            out += _line(m, at, to)
            at = to
        elif c in "CS":
            p = [(ox + args[i], oy + args[i + 1]) for i in range(0, len(args), 2)]
            if c == "S":
                p.insert(0, (2 * at[0] - before[1][0], 2 * at[1] - before[1][1]) if before and before[0] == "C" else at)
            out += _bezier(m, at, *p)
            ctrl, at = ("C", p[1]), p[2]
        elif c in "QT":
            p = [(ox + args[i], oy + args[i + 1]) for i in range(0, len(args), 2)]
            if c == "T":
                p.insert(0, (2 * at[0] - before[1][0], 2 * at[1] - before[1][1]) if before and before[0] == "Q" else at)
            out += _bezier(m, at, *p)
            ctrl, at = ("Q", p[0]), p[1]
        else:
            to = (ox + args[5], oy + args[6])
            out += _path_arc(m, at, to, abs(args[0]), abs(args[1]), math.radians(args[2]), args[3] != 0, args[4] != 0)
            at = to
    return out


def _path_tokens(d):
    """[(command, its numbers)]: repeated numbers repeat the command, the flags of an arc may stick together (a1 1 0 0110 10)."""
    out, pos, cmd = [], 0, None
    skip = re.compile(r"[\s,]*")
    while True:
        pos = skip.match(d, pos).end()
        if pos >= len(d):
            return out
        t = _TOKEN.match(d, pos)
        if not t:
            return out                    # as browsers do: what comes before the error is drawn
        if t[1]:
            cmd, pos = t[1], t.end()
            if cmd in "Zz":
                out.append((cmd, []))
                continue
        elif cmd is None or cmd in "Zz":
            return out
        args = []
        for i in range(_ARGS[cmd.upper()]):
            pos = skip.match(d, pos).end()
            n = re.compile(r"[01]").match(d, pos) if cmd in "Aa" and i in (3, 4) else _NUM.match(d, pos)
            if not n:
                return out
            args.append(float(n[0]))
            pos = n.end()
        out.append((cmd, args))
        cmd = {"M": "L", "m": "l"}.get(cmd, cmd)


def _path_arc(m, p, q, rx, ry, turn, large, sweep):
    """The arc of a path from its end points (SVG specification, appendix B.2.4)."""
    if p == q:
        return []
    if rx < 1e-12 or ry < 1e-12:
        return _line(m, p, q)
    c, s = math.cos(turn), math.sin(turn)
    dx, dy = (p[0] - q[0]) / 2, (p[1] - q[1]) / 2
    x, y = c * dx + s * dy, -s * dx + c * dy
    grow = (x / rx) ** 2 + (y / ry) ** 2
    if grow > 1:
        rx, ry = rx * math.sqrt(grow), ry * math.sqrt(grow)
    f = max((rx * ry) ** 2 - (rx * y) ** 2 - (ry * x) ** 2, 0) / ((rx * y) ** 2 + (ry * x) ** 2)
    f = math.sqrt(f) * (-1 if large == sweep else 1)
    cx, cy = f * rx * y / ry, -f * ry * x / rx
    mid = (c * cx - s * cy + (p[0] + q[0]) / 2, s * cx + c * cy + (p[1] + q[1]) / 2)
    a0 = math.atan2((y - cy) / ry, (x - cx) / rx)
    a1 = math.atan2((-y - cy) / ry, (-x - cx) / rx)
    d = (a1 - a0) % (2 * math.pi)
    return _arcs(m, mid, rx, ry, turn, a0, d if sweep else d - 2 * math.pi)


_SHAPES = dict(
    path=_path, rect=_rect, polygon=_poly, polyline=_poly,
    circle=lambda e, m: _ellipse(m, _length(e.get("cx")), _length(e.get("cy")), _length(e.get("r")), _length(e.get("r"))),
    ellipse=lambda e, m: _ellipse(m, _length(e.get("cx")), _length(e.get("cy")), _length(e.get("rx")), _length(e.get("ry"))),
    line=lambda e, m: _line(m, (_length(e.get("x1")), _length(e.get("y1"))), (_length(e.get("x2")), _length(e.get("y2")))))


# ---- meshes ---------------------------------------------------------------------------------------------------------

def import_mesh(path, scale=1.0, max_triangles=MAX_TRIANGLES):
    """Imports an STL, 3MF, AMF or OBJ file as a solid of flat faces: it can be cut, joined, printed and written as STEP.

    scale          STL and OBJ files have no unit and count as mm: scale=25.4 for inches, scale=10 for cm
    max_triangles  more would make every build slow. Reduce the mesh in a mesh editor first, or raise the limit knowingly
    Round shapes stay polygons and there are no dimensions to change: for a simple part it is better to measure the mesh and model it
    anew. Several objects in the file become one compound.
    """
    import cadquery as cq
    from . import meshview
    p = Path(path)
    if not p.is_file():
        raise FileNotFoundError(f"import_mesh: there is no file {str(path)!r}")
    readers = {".stl": meshview.read_stl, ".3mf": meshview.read_3mf, ".amf": meshview.read_amf, ".obj": meshview.read_obj}
    if p.suffix.lower() not in readers:
        raise ValueError(f"import_mesh reads STL, 3MF, AMF and OBJ files, not {p.name!r}. For STEP files: import_step()")
    if not scale > 0:
        raise ValueError("import_mesh: scale must be greater than 0")
    objects = readers[p.suffix.lower()](p)[0]
    count = sum(len(o[2]) for o in objects)
    if count > max_triangles:
        raise ValueError(f"import_mesh: {p.name} has {count} triangles, more than {max_triangles}. Reduce the mesh in a mesh editor "
                         f"(Blender, MeshLab), or pass max_triangles={count} and wait longer for every build.")
    solids = [s for o in objects for s in _solids(np.asarray(o[1], dtype=float) * scale, np.asarray(o[2]), p.name, o[0])]
    return solids[0] if len(solids) == 1 else cq.Compound.makeCompound(solids)


def _solids(points, tris, file, name):
    """The closed bodies of one object. Report instead of repair (E28): a mesh with holes is refused with their number."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    grid = max(float(np.ptp(points, axis=0).max()) * 1e-6, 1e-5) if len(points) else 1e-5
    _, first, inv = np.unique(np.round(points / grid).astype(np.int64), axis=0, return_index=True, return_inverse=True)
    pts, t = points[first], inv.reshape(-1)[tris]
    t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    if not len(t):
        raise ValueError(f"import_mesh: {file} has no triangles")
    e = np.vstack([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])
    _, n = np.unique(np.sort(e, axis=1), axis=0, return_counts=True)
    where = f"{file}, object {name!r}" if name else file
    if (n != 2).any():
        raise ValueError(f"import_mesh: {where} is not a closed body: {int((n == 1).sum())} open edges, {int((n > 2).sum())} edges with more than two "
                         "faces. Repair it in a mesh editor or in the slicer and save it again.")
    _, turned = np.unique(e, axis=0, return_counts=True)
    if (turned != 1).any():
        raise ValueError(f"import_mesh: in {where} some triangles face the wrong way. Repair it in a mesh editor or in the slicer and save it again.")
    _, label = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(pts), len(pts))), directed=False)
    out = []
    for k in np.unique(label[t[:, 0]]):
        own = t[label[t[:, 0]] == k]
        used, own = np.unique(own, return_inverse=True)
        out.append(_solid(pts[used], own.reshape(-1, 3), where))
    return _hollow(out)


def _solid(pts, t, where):
    from OCP.BRep import BRep_Builder
    from OCP.BRepBuilderAPI import BRepBuilderAPI_MakeShapeOnMesh, BRepBuilderAPI_MakeSolid
    from OCP.Poly import Poly_Triangle, Poly_Triangulation
    from OCP.ShapeUpgrade import ShapeUpgrade_UnifySameDomain
    from OCP.TopAbs import TopAbs_SHELL
    from OCP.TopExp import TopExp_Explorer
    from OCP.TopoDS import TopoDS, TopoDS_Shell
    from OCP.gp import gp_Pnt
    from cadquery import Shape
    mesh = Poly_Triangulation(len(pts), len(t), False)
    for i, p in enumerate(pts.tolist(), 1):
        mesh.SetNode(i, gp_Pnt(*p))
    for i, (a, b, c) in enumerate(t.tolist(), 1):
        mesh.SetTriangle(i, Poly_Triangle(a + 1, b + 1, c + 1))
    make = BRepBuilderAPI_MakeShapeOnMesh(mesh)
    make.Build()
    # OCCT gives a loose collection of faces, but neighbours share their edges: no sewing needed
    build, shell = BRep_Builder(), TopoDS_Shell()
    build.MakeShell(shell)
    for f in Shape.cast(make.Shape()).Faces():
        build.Add(shell, f.wrapped)
    shell.Closed(True)
    # flat areas become one face each: far fewer faces, faster cuts, and they can be picked and measured
    unify = ShapeUpgrade_UnifySameDomain(shell, True, True, False)
    unify.SetAngularTolerance(1e-4)
    unify.Build()
    shells = TopExp_Explorer(unify.Shape(), TopAbs_SHELL)
    if not shells.More():
        raise ValueError(f"import_mesh: {where} could not be turned into a solid")
    solid = Shape.cast(BRepBuilderAPI_MakeSolid(TopoDS.Shell_s(shells.Current())).Solid())
    if solid.Volume() < 0:
        # the body inside another one (a cavity) or a file that is inside out: _hollow tells them apart
        solid = Shape.cast(solid.wrapped.Reversed())
    return solid


def _hollow(solids):
    """A closed surface inside another one is a cavity."""
    if len(solids) < 2:
        return solids
    order = sorted(solids, key=lambda s: -s.Volume())
    out = []
    for s in order:
        b = s.BoundingBox()
        p = s.Vertices()[0].toTuple()
        for i, o in enumerate(out):
            a = o.BoundingBox()
            if a.xmin < b.xmin and a.xmax > b.xmax and a.ymin < b.ymin and a.ymax > b.ymax and a.zmin < b.zmin and a.zmax > b.zmax \
                    and hasattr(o, "isInside") and o.isInside(p):
                cut = o.cut(s)
                out[i] = cut.Solids()[0] if len(cut.Solids()) == 1 else cut
                break
        else:
            out.append(s)
    return out
