"""`soma print`: a model ready for a slicer. Each part is turned to stand steadily with little support, the parts are laid
out on one plate, and a report says what a printer will have trouble with (printcheck.py). The result is one 3MF with a
build item per part, plus the report as JSON.

Report instead of repair (E28): the parts are only moved and turned, never changed. A part whose modelled orientation is
about as good as the best one stays as modelled (see orient).
"""
import json
from pathlib import Path

import numpy as np

from . import meshexport, printcheck

# Build volumes as the makers state them; a nozzle of 0.4 mm is what they ship with. The desktop app reads the same file
# (rust/crates/soma-core/src/printing.rs)
PRINTERS = {p["id"]: dict(name=p["name"], bed=[float(v) for v in p["bed"]], nozzle=float(p["nozzle"]))
            for p in json.loads((Path(__file__).parent / "data" / "printers.json").read_text(encoding="utf-8"))}
A1_MINI = PRINTERS["a1-mini"]
# Space between parts and to the bed's edge (mm)
GAP = 5.0
# The modelled orientation stays when it needs about as little support and has at least this share of the best contact
KEEP_AS_MODELLED = 0.9
CANDIDATES = 12


def check_printer(p):
    """The printer profile of a request, or an error text. A key of PRINTERS, or {name, bed: [x, y, z] mm, nozzle: mm}."""
    if isinstance(p, str) and p in PRINTERS:
        return PRINTERS[p], None
    try:
        bed = [float(v) for v in p["bed"]]
        nozzle = float(p["nozzle"])
        if len(bed) != 3 or min(bed) < 10 or max(bed) > 2000 or not 0.1 <= nozzle <= 2:
            raise ValueError
        return dict(name=str(p.get("name") or "printer")[:60], bed=bed, nozzle=nozzle), None
    except (KeyError, TypeError, ValueError):
        return None, "printer needs name, bed [x, y, z] in mm (10 to 2000) and nozzle in mm (0.1 to 2)"


def _down(d):
    """Rotation that turns the direction d to straight down (0, 0, -1)."""
    d = d / np.linalg.norm(d)
    c = float(d[2] * -1.0)
    if c > 1 - 1e-9:
        return np.eye(3)
    if c < -1 + 1e-9:
        return np.diag([1.0, -1.0, -1.0])
    v = np.cross(d, [0.0, 0.0, -1.0])
    s2 = float(v @ v)
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k * ((1 - c) / s2)


def orient(points, tris, bed=A1_MINI["bed"]):
    """(rotation, rotated?) for a part. Candidates are the modelled orientation, the six axis directions and the largest
    flat sides turned down. In this order: it fits the bed and touches it, it needs little support, it stands steadily
    (never bought with support), it has much flat contact, it is low and compact. The modelled orientation wins when it is nearly as good, because the person may have
    modelled it standing the way it should print."""
    nn, ar = printcheck.normals_areas(points, tris)
    uniq, inv = np.unique(np.round(nn, 2), axis=0, return_inverse=True)
    area = np.bincount(inv.reshape(-1), weights=ar)
    downs = [uniq[i] for i in np.argsort(area)[::-1][:CANDIDATES] if area[i] > 0]
    downs += [s * axis for axis in np.eye(3) for s in (1.0, -1.0)]
    scored = []
    for r in [np.eye(3)] + [_down(d) for d in downs]:
        q = points @ r.T
        size = q.max(axis=0) - q.min(axis=0)
        fits = bool(size[2] <= bed[2] and min(size[:2]) <= min(bed[:2]) and max(size[:2]) <= max(bed[:2]))
        contact = printcheck.contact_area(q, tris)
        base = min(printcheck.footprint(q, tris))
        sticks = contact >= printcheck.MIN_CONTACT
        steady = sticks and size[2] <= printcheck.TALL_RATIO * base
        scored.append(dict(rot=r, ok=(fits, bool(sticks)), steady=bool(steady), support=printcheck.support_volume(q, tris),
                           contact=contact, height=float(size[2]), spread=float(size[0] * size[1])))
    top = max(s["ok"] for s in scored)
    pool = [s for s in scored if s["ok"] == top]
    # within 10 % (and a few mm³) two orientations need the same support
    enough = min(s["support"] for s in pool) * 1.1 + 50
    pool = [s for s in pool if s["support"] <= enough]
    best = max(pool, key=lambda s: (s["steady"], round(s["contact"]), -round(s["height"], 1), -s["spread"]))
    asis = scored[0]
    if (asis["ok"] == top and asis["support"] <= enough and asis["steady"] >= best["steady"]
            and asis["contact"] >= KEEP_AS_MODELLED * best["contact"]):
        return np.eye(3), False
    return best["rot"], True


def _stack(bodies):
    """All bodies of a part as one mesh: (points, triangles, [first point of each body])."""
    pts, tris, off, firsts = [], [], 0, []
    for b in bodies:
        firsts.append(off)
        pts.append(b["positions"])
        tris.append(b["triangles"] + off)
        off += len(b["positions"])
    return np.concatenate(pts), np.concatenate(tris), firsts


def prepare(parts, printer, auto_orient=True):
    """Turns the parts so they print well and lays them out. `parts` is [{name, bodies}] (meshexport.body_meshes).
    Returns one dict per part: name, moved (the bodies in their place on the plate), size, xy, fits, turned, issues."""
    bed = printer["bed"]
    placed = []
    for part in parts:
        points, tris, _ = _stack(part["bodies"])
        rot, turned = orient(points, tris, bed) if auto_orient else (np.eye(3), False)
        q = points @ rot.T
        # Turned 90 degrees about z when that is what makes a long part fit the bed
        size = q.max(axis=0) - q.min(axis=0)
        spin = bool(size[0] > bed[0] - 2 * GAP and size[1] <= bed[0] - 2 * GAP and size[0] <= bed[1] - 2 * GAP)
        if spin:
            z90 = np.array([[0.0, -1.0, 0.0], [1.0, 0.0, 0.0], [0.0, 0.0, 1.0]])
            rot = z90 @ rot
            q = points @ rot.T
            size = q.max(axis=0) - q.min(axis=0)
        placed.append(dict(name=part["name"], bodies=part["bodies"], rot=rot, turned=turned or spin, size=size, low=q.min(axis=0)))
    # Shelf layout, deepest parts first so a row wastes little
    x = y = GAP
    row = 0.0
    for it in sorted(placed, key=lambda i: -i["size"][1]):
        w, d = it["size"][0], it["size"][1]
        if x + w > bed[0] - GAP and x > GAP:
            x, y, row = GAP, y + row + GAP, 0.0
        it["xy"] = (x, y)
        x += w + GAP
        row = max(row, d)
    out = []
    for it in placed:
        shift = np.array([it["xy"][0], it["xy"][1], 0.0]) - it["low"]
        it["shift"] = shift
        it["fits"] = bool(it["xy"][0] + it["size"][0] <= bed[0] and it["xy"][1] + it["size"][1] <= bed[1] and it["size"][2] <= bed[2])
        moved = [dict(b, positions=b["positions"] @ it["rot"].T + shift) for b in it["bodies"]]
        it["moved"] = moved
        points, tris, _ = _stack(moved)
        rot, shift_ = it["rot"], shift
        it["grams"] = printcheck.weight_grams(points, tris, printer["nozzle"])
        # a spot on the part as it stands on the plate -> the model's own coordinates
        it["issues"] = printcheck.check_part(it["name"], points, tris, printer,
                                             to_model=lambda p, rot=rot, shift_=shift_: (np.asarray(p) - shift_) @ rot)
        for i in it["issues"]:  # the same spot on the plate, for the bed view
            if "at" in i:
                i["on_plate"] = [round(float(v), 2) for v in np.asarray(i["at"]) @ rot.T + shift_]
            else:  # about the whole part: above its middle
                lo, hi = points.min(axis=0), points.max(axis=0)
                i["on_plate"] = [round(float(v), 2) for v in ((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, hi[2])]
        out.append(it)
    return out


def write(path, placed, name):
    """The plate as one 3MF: every part its own item, in the position prepare() gave it."""
    bodies, groups = [], []
    for it in placed:
        first = len(bodies)
        bodies += it["moved"]
        groups.append((it["name"], list(range(first, len(bodies)))))
    meshexport.write_3mf(path, bodies, name, "mm", groups=groups)


def write_view(folder, placed):
    """The plate for the viewer: print.glb and its part list print.map.json, in bed coordinates (a corner of the bed is 0, 0)."""
    from . import mesher, meshview
    glb, parts = [], []
    for n, it in enumerate(placed):
        points, tris, _ = _stack(it["moved"])
        mesh, info = meshview._viewer_mesh(points, tris)
        if not info["triangles"]:
            continue
        pid = f"{n}:{it['name']}"
        lo, hi = points.min(axis=0), points.max(axis=0)
        parts.append(dict(id=pid, name=it["name"], role="basic", group=None, triangles=info["triangles"],
                          bbox=[[round(float(v), 3) for v in lo], [round(float(v), 3) for v in hi]]))
        glb.append(dict(meta=dict(partId=pid, name=it["name"], role="basic", group=None, solid=info["open_edges"] == 0),
                        mesh=mesh, color=it["bodies"][0].get("color") or meshview.DEFAULT_COLOR))
    mesher.write_glb(folder / "print.glb", glb)
    # mesh=true: there is no exact geometry on the plate to measure
    (folder / "print.map.json").write_text(json.dumps(dict(version=0, mesh=True, notes=[], parts=parts), ensure_ascii=False),
                                           encoding="utf-8", newline="\n")


def report(placed, printer, mesh_notes):
    issues = []
    for it in placed:
        issues += it["issues"]
    issues += [dict(severity="warn", part=None, code="mesh", message=m) for m in mesh_notes]
    errors = sum(i["severity"] == "error" for i in issues)
    warns = sum(i["severity"] == "warn" for i in issues)
    overflow = [it["name"] for it in placed if not it["fits"]]
    if overflow and not any(i["code"] == "too_big" for i in issues):
        issues.append(dict(severity="warn", part=None, code="one_plate", message=
                           f"{', '.join(overflow)} {'do' if len(overflow) > 1 else 'does'} not fit on one plate with the other "
                           "parts. Print them in separate rounds."))
        warns += 1
    return dict(
        printer=printer, ok=errors == 0, errors=errors, warnings=warns, issues=issues,
        grams=round(float(sum(it["grams"] for it in placed)), 1),
        parts=[dict(name=it["name"], size=[round(float(v), 2) for v in it["size"]], turned=bool(it["turned"]),
                    position=[round(float(it["xy"][0]), 2), round(float(it["xy"][1]), 2)], fits=it["fits"],
                    grams=round(float(it["grams"]), 1)) for it in placed],
    )


def run(root, printer, out_dir, auto_orient=True):
    """Builds the model in `root` and writes print.3mf and print.json to out_dir. Returns the report."""
    from . import build
    parts = build.run_model(root)
    chosen = [p for p in parts if p["role"] not in ("reference", "hardware")]
    meshes, notes = [], []
    for p in chosen:
        bodies = meshexport.body_meshes(p["shape"], p["name"])
        if bodies:
            color = tuple(float(v) for v in p["color"][:3]) + (1.0,)  # a print is opaque
            bodies = [dict(b, color=color) for b in bodies]
            meshes.append(dict(name=p["name"], bodies=bodies))
            notes += meshexport.problems(bodies)
    if not meshes:
        raise RuntimeError("Nothing to print: the model has no part with a solid shape (references and purchased parts are left out).")
    placed = prepare(meshes, printer, auto_orient)
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    write(out_dir / "print.3mf", placed, root.name)
    write_view(out_dir, placed)
    rep = report(placed, printer, notes)
    (out_dir / "print.json").write_text(json.dumps(rep), encoding="utf-8", newline="\n")
    return rep
