"""Checks for a part that is about to be printed (FDM): does it fit the bed, are its walls thick enough, how much of it
overhangs, how much of it touches the bed. numpy only, run on the mesh a slicer would get (meshexport.body_meshes).

Everything here is an estimate from the surface mesh, not a slice: it says "look at this", never "this will fail".
Report instead of repair (E28): nothing is changed.
"""
import numpy as np

# A face steeper than this from vertical needs support (the usual FDM rule of thumb)
OVERHANG_DEG = 45.0
# Overhang is worth a note above this area (mm²) and share of the surface
OVERHANG_MIN_AREA = 25.0
OVERHANG_MIN_SHARE = 0.03
# Contact with the bed below this (mm²) may not stick
MIN_CONTACT = 20.0
# Parts smaller than this (mm) in any direction are probably a mistake or a speck
MIN_SIZE = 1.0
# Wall thickness: below one nozzle width nothing prints, below two lines the wall is weak
SAMPLES = 400
# The wall that counts is the thin one that covers at least this share of the surface
LOW_PERCENTILE = 2
CONTACT_TOL = 0.05
# A part taller than this many times the narrowest side of what it stands on can wobble or tip
# (4:1 is the point where a brim starts to matter on a bed that moves)
TALL_RATIO = 4.0
TALL_MIN_HEIGHT = 20.0
# A flat ceiling narrower than this (mm) prints without trouble
BRIDGE_SPAN = 10.0
# Rough weight: PLA, two walls, this infill. A slicer's own number will differ
PLA_DENSITY = 1.24e-3   # g/mm³
INFILL = 0.15


def normals_areas(points, tris):
    """Unit normals and areas of the triangles."""
    a, b, c = points[tris[:, 0]], points[tris[:, 1]], points[tris[:, 2]]
    n = np.cross(b - a, c - a)
    twice = np.linalg.norm(n, axis=1)
    return n / np.maximum(twice, 1e-12)[:, None], twice / 2


def contact_area(points, tris):
    """Area of the faces that lie flat on the lowest plane (the part standing on the bed, z up)."""
    nn, ar = normals_areas(points, tris)
    zc = points[tris][:, :, 2].mean(axis=1)
    on_bed = (nn[:, 2] < -0.995) & (zc - points[:, 2].min() < CONTACT_TOL)
    return float(ar[on_bed].sum())


def ray_distances(o, d, points, tris, low=1e-3):
    """Distance from each origin along its direction to each triangle, (rays, triangles), inf where it is not hit beyond `low`."""
    a, b, c = points[tris[:, 0]], points[tris[:, 1]], points[tris[:, 2]]
    e1, e2 = b - a, c - a
    n = np.cross(e1, e2)
    nn2 = (n * n).sum(axis=1)
    q2 = np.cross(e2, n)    # barycentric u = (P - a) . q2 / |n|²
    q1 = np.cross(n, e1)    # barycentric v = (P - a) . q1 / |n|²
    an, aq2, aq1 = (a * n).sum(axis=1), (a * q2).sum(axis=1), (a * q1).sum(axis=1)
    good = nn2 > 1e-18
    denom = d @ n.T
    with np.errstate(divide="ignore", invalid="ignore"):
        t = (an[None, :] - o @ n.T) / denom
        u = ((o @ q2.T) - aq2[None, :] + t * (d @ q2.T)) / nn2[None, :]
        v = ((o @ q1.T) - aq1[None, :] + t * (d @ q1.T)) / nn2[None, :]
        hit = good[None, :] & (np.abs(denom) > 1e-12) & (t > low) & (u >= 0) & (v >= 0) & (u + v <= 1)
    return np.where(hit, t, np.inf)


def wall_thickness(points, tris, samples=SAMPLES, seed=0):
    """Thickness at random points of the surface (SAMPLES of them): a ray goes from a point into the part (against the surface normal)
    and the distance to the next surface is the wall there. Returns (distances, points) of the rays that hit something."""
    nn, ar = normals_areas(points, tris)
    ok = ar > 1e-9
    if not ok.any():
        return np.zeros(0), np.zeros((0, 3))
    rng = np.random.default_rng(seed)
    # random points spread over the surface by area (not triangle centers: a box has a dozen triangles)
    pick = rng.choice(len(tris), size=samples, replace=True, p=np.where(ok, ar, 0) / ar[ok].sum())
    r1, r2 = np.sqrt(rng.random(samples))[:, None], rng.random(samples)[:, None]
    a, b, c = points[tris[:, 0]], points[tris[:, 1]], points[tris[:, 2]]
    origin = (1 - r1) * a[pick] + r1 * (1 - r2) * b[pick] + r1 * r2 * c[pick]
    direction = -nn[pick]
    step = max(1, 1_500_000 // max(len(tris), 1))
    found, where = [], []
    for s in range(0, len(pick), step):
        o, d = origin[s:s + step], direction[s:s + step]
        best = ray_distances(o, d, points, tris).min(axis=1)
        keep = np.isfinite(best)
        found.append(best[keep])
        where.append(o[keep])
    return np.concatenate(found), np.concatenate(where)


def down_faces(points, tris):
    """What faces downward in the air: (areas, normals, height above the bed, steep mask, flat ceiling mask). Steep means
    past OVERHANG_DEG; a flat ceiling is the part of that which is level. Faces resting on the bed are neither."""
    nn, ar = normals_areas(points, tris)
    height = points[tris][:, :, 2].mean(axis=1) - points[:, 2].min()
    steep = (nn[:, 2] < -np.cos(np.radians(OVERHANG_DEG))) & (height > CONTACT_TOL)
    return ar, nn, height, steep, steep & (nn[:, 2] < -0.995)


def support_volume(points, tris):
    """Roughly how much support the part needs as it stands (mm³): each steep face's shadow times its height."""
    ar, nn, height, steep, _ = down_faces(points, tris)
    return float((ar[steep] * -nn[steep, 2] * height[steep]).sum())


def footprint(points, tris):
    """(x, y) extent of what rests on the bed, or (0, 0) when nothing lies flat on it."""
    nn, _ = normals_areas(points, tris)
    height = points[tris][:, :, 2].mean(axis=1) - points[:, 2].min()
    on_bed = tris[(nn[:, 2] < -0.995) & (height < CONTACT_TOL)]
    if not len(on_bed):
        return 0.0, 0.0
    pts = points[on_bed.reshape(-1), :2]
    size = pts.max(axis=0) - pts.min(axis=0)
    return float(size[0]), float(size[1])


def _largest(points, tris, ar, mask):
    """The middle of the largest triangle among `mask`: a point on the surface to show the finding at."""
    i = np.flatnonzero(mask)[int(np.argmax(ar[mask]))]
    return points[tris[i]].mean(axis=0)


def ceiling_span(points, tris):
    """The widest flat ceiling: (span mm, area mm², a point on it or None). Triangles that share a corner are one ceiling; its span is the
    shorter side of its bounding box, the distance a bridge would have to cross."""
    ar, _, _, _, ceil = down_faces(points, tris)
    faces = np.flatnonzero(ceil)
    if not len(faces):
        return 0.0, 0.0, None
    # union-find over corners, by position: bodies and faces may not share vertex indices
    _, weld = np.unique(np.round(points[tris[faces]].reshape(-1, 3), 3), axis=0, return_inverse=True)
    weld = weld.reshape(-1, 3)
    parent = list(range(int(weld.max()) + 1))

    def root(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    for a, b, c in weld.tolist():
        parent[root(b)] = root(a)
        parent[root(c)] = root(a)
    groups = {}
    for n, (a, _, _) in enumerate(weld.tolist()):
        groups.setdefault(root(a), []).append(n)
    best = (0.0, 0.0, None)
    for members in groups.values():
        pts = points[tris[faces[members]].reshape(-1), :2]
        size = pts.max(axis=0) - pts.min(axis=0)
        found = (float(size.min()), float(ar[faces[members]].sum()))
        if found > best[:2]:
            mask = np.zeros(len(tris), bool)
            mask[faces[members]] = True
            best = (*found, _largest(points, tris, ar, mask))
    return best


def weight_grams(points, tris, nozzle):
    """Rough printed weight in grams of PLA: two walls all over, INFILL inside, never more than the solid part."""
    a, b, c = points[tris[:, 0]], points[tris[:, 1]], points[tris[:, 2]]
    volume = abs(float(np.einsum("ij,ij->i", a, np.cross(b, c)).sum())) / 6
    shell = min(volume, float(normals_areas(points, tris)[1].sum()) * 2 * nozzle)
    return (shell + INFILL * (volume - shell)) * PLA_DENSITY


def _issue(severity, part, code, message, value=None, at=None):
    out = dict(severity=severity, part=part, code=code, message=message)
    if value is not None:
        out["value"] = round(float(value), 3)
    if at is not None:
        out["at"] = [round(float(v), 2) for v in at]
    return out


def check_part(name, points, tris, printer, to_model=None):
    """Issues of one part, already standing on the bed (z up, lowest point at z = 0, any x and y). `to_model` maps a point
    of the standing part back to the model's own coordinates, so the app can point at the spot."""
    bed, nozzle = printer["bed"], printer["nozzle"]
    out = []
    spot = to_model or (lambda p: p)
    lo, hi = points.min(axis=0), points.max(axis=0)
    size = hi - lo
    dims = " x ".join(f"{v:.1f}" for v in size)
    bed_txt = " x ".join(f"{v:g}" for v in bed)
    flat = sorted(size[:2])
    if size[2] > bed[2] or flat[1] > max(bed[:2]) or flat[0] > min(bed[:2]):
        out.append(_issue("error", name, "too_big", f"{dims} mm does not fit the {bed_txt} mm bed of the {printer['name']}. "
                          "Split it into parts or scale it down.", max(size)))
    if min(size) < MIN_SIZE:
        out.append(_issue("warn", name, "tiny", f"The part is only {min(size):.2f} mm thick in one direction. "
                          "Is the size right (units, a missing scale)?", min(size)))
    area = contact_area(points, tris)
    if area < MIN_CONTACT and size[2] > 0.5:
        out.append(_issue("warn", name, "small_contact", f"Only {area:.1f} mm² of the part touches the bed. It may not stick: "
                          "add a brim, or lay it on a flatter side.", area))
    base = min(footprint(points, tris))
    if base > 0 and area >= MIN_CONTACT and size[2] >= TALL_MIN_HEIGHT and size[2] > TALL_RATIO * base:
        out.append(_issue("warn", name, "tall", f"{size[2]:.0f} mm tall on a base only {base:.1f} mm wide. It may wobble or "
                          "tip while printing: add a brim, or lay it down.", size[2] / base))
    ar, _, _, steep, ceil = down_faces(points, tris)
    span, ceil_area, ceil_at = ceiling_span(points, tris)
    if span > BRIDGE_SPAN:
        out.append(_issue("warn", name, "bridge", f"A flat ceiling {span:.0f} mm wide ({ceil_area:.0f} mm²) has nothing under "
                          "it. It bridges only if walls hold it on both sides; otherwise add supports or turn the part.", span,
                          spot(ceil_at)))
    # flat ceilings are the bridge note above, the rest is overhang
    ov_area = float(ar[steep & ~ceil].sum())
    ov_share = ov_area / float(ar.sum()) if ar.sum() else 0.0
    if ov_area >= OVERHANG_MIN_AREA and ov_share >= OVERHANG_MIN_SHARE:
        out.append(_issue("warn", name, "overhang", f"{ov_area:.0f} mm² ({ov_share * 100:.0f} % of the surface) hangs out steeper "
                          f"than {OVERHANG_DEG:.0f} degrees. Expect supports, or turn the part.", ov_area,
                          spot(_largest(points, tris, ar, steep & ~ceil))))
    thick, spots = wall_thickness(points, tris)
    if len(thick):
        i = int(np.argmin(thick))
        p5 = float(np.percentile(thick, LOW_PERCENTILE))
        at = spot(spots[i])
        if p5 < nozzle:
            out.append(_issue("error", name, "thin_wall", f"Walls around {p5:.2f} mm are thinner than the {nozzle:g} mm nozzle can print.", p5, at))
        elif p5 < 2 * nozzle:
            out.append(_issue("warn", name, "thin_wall", f"Walls around {p5:.2f} mm are thin for a {nozzle:g} mm nozzle "
                              f"(two lines need {2 * nozzle:.1f} mm). Thicken them if the part carries load.", p5, at))
    return out
