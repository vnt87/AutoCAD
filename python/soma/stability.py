"""`soma analyze stability`: does the model stand, and what tips it?

The model stands on the floor (its lowest points, z up) as one rigid piece. It is stable as long as its center of mass is
above the footprint, the outline around everything that touches the floor. For every edge of the footprint two numbers
follow: how far the model may be tilted over that edge, and how hard a push at the top has to be. The weakest edge counts.

That is geometry and weight only: no soft feet, no sliding, no jolt. Solid parts of one density, purchased parts
(role "hardware") as steel. A load that rests on the model can be added: `--load 0.2@0,-20,60` is 0.2 kg at that point.
"""
import json
import math
from pathlib import Path

RESULT_FILE = "stability.json"
G = 9.81
PLA = 1.24          # g/cm3
STEEL = 7.85
# What lies this close to the lowest point stands on the floor (mm): a round wheel touches in a line, not in a facet
FLOOR = 0.05
# Below this tilt it is called wobbly. Ten degrees is what furniture is commonly tested with
WOBBLY_DEG = 10.0


class StabilityError(Exception):
    pass


def hull(points):
    """Convex outline of 2D points, counterclockwise (monotone chain). One or two points for a point or a line."""
    pts = sorted({(round(float(x), 4), round(float(y), 4)) for x, y in points})
    if len(pts) < 3:
        return pts

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and ((out[-1][0] - out[-2][0]) * (p[1] - out[-2][1])
                                    - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0])) <= 1e-9:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(pts) + half(reversed(pts))


def direction(x, y):
    """In words, as the views of the app name the sides: the front looks to -Y."""
    n = math.hypot(x, y) or 1.0
    fb = "back" if y / n > 0.38 else "front" if y / n < -0.38 else ""
    lr = "right" if x / n > 0.38 else "left" if x / n < -0.38 else ""
    return " ".join(w for w in (fb, lr) if w) or "side"


def weakest_edge(outline, com):
    """(tilt in degrees, distance to the edge in mm, outward direction) of the edge it tips over first. `com` is above the
    floor: (x, y, height). The tilt is negative when the center of mass is outside the outline."""
    x, y, h = com
    if len(outline) < 3:  # a point or a line: nothing holds it across
        if len(outline) == 2:
            (ax, ay), (bx, by) = outline
            n = math.hypot(bx - ax, by - ay) or 1.0
            nx, ny = (by - ay) / n, -(bx - ax) / n
            off = (x - ax) * nx + (y - ay) * ny
            s = 1.0 if off >= 0 else -1.0
            return -math.degrees(math.atan2(abs(off), h)), -abs(off), (nx * s, ny * s)
        ax, ay = outline[0]
        off = math.hypot(x - ax, y - ay)
        return -math.degrees(math.atan2(off, h)), -off, ((x - ax) / (off or 1.0), (y - ay) / (off or 1.0))
    best = None
    for (ax, ay), (bx, by) in zip(outline, outline[1:] + outline[:1]):
        n = math.hypot(bx - ax, by - ay)
        nx, ny = (by - ay) / n, -(bx - ax) / n       # outward for a counterclockwise outline
        d = (ax - x) * nx + (ay - y) * ny
        if best is None or d < best[1]:
            best = (math.degrees(math.atan2(d, h)), d, (nx, ny))
    return best


def parse_load(text):
    """"0.2@0,-20,60" -> (kg, (x, y, z))"""
    try:
        kg, at = str(text).split("@")
        kg, point = float(kg), tuple(float(v) for v in at.split(","))
        if len(point) != 3 or not (kg > 0 and math.isfinite(kg)) or not all(math.isfinite(v) for v in point):
            raise ValueError
    except ValueError:
        raise StabilityError(f"--load {text!r}: expected kilograms at a point in mm, e.g. 0.2@0,-20,60") from None
    return kg, point


def analyse(parts, density=PLA, loads=()):
    """`parts` as build.run_model gives them. References (a wall, a phone to try the fit) do not count."""
    import cadquery as cq
    from . import build, mesher
    if not (density > 0 and math.isfinite(density)):
        raise StabilityError("The density must be above 0 g/cm3")
    own = [p for p in parts if p["role"] != "reference"]
    if not own:
        raise StabilityError("The model has no parts of its own that could stand.")
    tol = min(build.auto_tolerance([p["shape"] for p in own]), FLOOR / 2)
    grams, moment, points = 0.0, [0.0, 0.0, 0.0], []
    for p in own:
        shape = p["shape"]
        volume = abs(float(shape.Volume()))
        if volume <= 1e-9:
            continue
        m = volume / 1000 * (STEEL if p["role"] == "hardware" else density)
        c = cq.Shape.centerOfMass(shape).toTuple()
        grams += m
        moment = [a + m * b for a, b in zip(moment, c)]
        points.append(mesher.mesh_shape(shape, tol, 0.2)["positions"].astype(float))
    if grams <= 0:
        raise StabilityError("The parts have no volume, so they have no weight.")
    floor = min(float(q[:, 2].min()) for q in points)
    top = max(float(q[:, 2].max()) for q in points)
    touching = [(x, y) for q in points for x, y, z in q[q[:, 2] <= floor + FLOOR]]
    own_grams = grams
    for kg, at in loads:
        grams += kg * 1000
        moment = [a + kg * 1000 * b for a, b in zip(moment, at)]
        top = max(top, at[2])
    com = [v / grams for v in moment]
    outline = hull(touching)
    height = max(com[2] - floor, 1e-6)
    tilt, dist, (nx, ny) = weakest_edge(outline, (com[0], com[1], height))
    stands = tilt > 0
    push = grams / 1000 * G * dist / max(top - floor, 1e-6) if stands else 0.0
    where = direction(nx, ny)
    status = "falls" if not stands else "wobbly" if tilt < WOBBLY_DEG else "stands"
    if not stands:
        text = f"It falls over to the {where}: the center of mass is {abs(dist):.1f} mm outside of what it stands on."
    else:
        text = (f"{'It stands, but only just' if status == 'wobbly' else 'It stands'}. It tips to the {where} when tilted more than {tilt:.1f} degrees, or "
                f"when something pushes at the top ({top - floor:.0f} mm high) with {push:.1f} N ({push / G * 1000:.0f} g).")
    return dict(version=1, status=status, tilt=round(tilt, 2), toward=where, direction=[round(nx, 4), round(ny, 4)],
                push=round(push, 3), height=round(top - floor, 2), grams=round(grams, 1), own_grams=round(own_grams, 1),
                com=[round(v, 3) for v in com], floor=round(floor, 3), footprint=[[round(a, 3), round(b, 3)] for a, b in outline],
                loads=[dict(kg=kg, at=list(at)) for kg, at in loads], density=density, message=text)


def run(root, density=PLA, loads=()):
    from . import build
    root = Path(root).resolve()
    try:
        parts = build.run_model(root)
    except build.BuildError as e:
        raise StabilityError(f"The model does not build: {e.message}" + (f" ({e.file}:{e.line})" if e.file and e.line else "")) from None
    res = analyse(parts, density, loads)
    out = root / ".soma"
    out.mkdir(exist_ok=True)
    (out / RESULT_FILE).write_text(json.dumps(res, ensure_ascii=False), encoding="utf-8")
    return res


def text(res):
    lines = [res["message"],
             f"Weight {res['grams']:g} g" + (f" (the model {res['own_grams']:g} g)" if res["loads"] else "")
             + ", center of mass at ({:.1f}, {:.1f}, {:.1f}) mm.".format(*res["com"]),
             "Estimated as one solid piece on a level, hard floor. Try it for real before anything depends on it."]
    return "\n".join(lines)
