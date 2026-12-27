"""Try it: scenes with physics, described in scenes/*.py and played in the viewer (`soma scene build`, `soma scene check`).

Every model can be tried without a file: it stands on a floor as one piece and can be pulled about. A scene says what moves:

    from soma.scene import Scene

    s = Scene("Roll")
    front = s.hinge(["Front axle", "Front wheel*", "Drive gear"], (30, 0, 16), (30, 1, 16))   # axis through two points, as in soma.anim
    rear = s.hinge(["Rear axle", "Rear wheel*"], (-30, 0, 16), (-30, 1, 16))
    idle = s.hinge(["Idle gear"], (8, 0, 20), (8, 1, 20))
    s.gear(front, idle, teeth=(12, 12))
    s.action("Push", s.push("Body", (0.5, 0, 0), seconds=0.3))
    s.expect("Push", moved="Body", min=100)

Lengths in mm, angles in degrees, forces in N, weights in kg, times in seconds. Parts are named as in add_part(), "*" stands for
anything. What is not named in a joint stays together where it touches.

It is an estimate: rigid parts, one friction for everything, no play in the joints. Gears are coupled by their ratio, teeth do not touch.
"""
import fnmatch
import hashlib
import json
import math
import re
import time
from pathlib import Path

import numpy as np

from . import anim

__all__ = ["Scene"]

SCENES = []              # filled while a scene file runs (scenerun)
DIR = "scenes"
OUT = ".soma/scenes"
DEFAULT_DENSITY = 1.24   # PLA, g/cm3
G = 9.81
BEARING = 0.08          # friction of a joint nobody described, of the weight that turns: plastic on plastic, small radius
MM = 0.001


def _find(spec, what="Part"):
    """Part names for a name, a group, a pattern with "*" or a list of them."""
    names = [p["name"] for p in anim._parts()]
    out = []
    for s in [spec] if isinstance(spec, str) else list(spec or ()):
        if isinstance(s, str) and "*" in s and s not in names:
            hit = fnmatch.filter(names, s)
            if not hit:
                raise ValueError(f"{what} {s!r} matches no part. Parts: {', '.join(repr(n) for n in names[:30])}")
        else:
            hit = anim._resolve(s, what)
        out += [n for n in hit if n not in out]
    if not out:
        raise ValueError(f"{what}: name at least one part")
    return out


def _range(v, what):
    if v is None:
        return None
    try:
        lo, hi = (float(x) for x in v)
    except (TypeError, ValueError):
        raise ValueError(f"{what} needs two numbers, e.g. (0, 110), not {v!r}") from None
    if not lo < hi:
        raise ValueError(f"{what}: {lo:g} must be smaller than {hi:g}")
    return lo, hi


class Joint:
    """A joint of a scene. `to`, `turn`, `stop` are effects for an action."""

    def __init__(self, scene, kind, parts, point, axis, parent, limits, friction, name):
        self.scene, self.kind, self.parts, self.point, self.axis = scene, kind, parts, point, axis
        self.parent, self.limits, self.friction, self.name = parent, limits, friction, name or parts[0]

    def _unit(self, v):
        return math.radians(v) if self.kind == "hinge" else v * MM

    def to(self, value, seconds=1.0):
        """Moves to an angle (degrees) or a distance (mm) from how it is in the model, and holds it there."""
        return dict(k="to", joint=self, q=self._unit(anim._num(value, "to")), s=max(anim._num(seconds, "seconds"), 0.0))

    def turn(self, speed):
        """A motor: turns with `speed` revolutions per minute (a slider: mm per second) until another effect."""
        v = anim._num(speed, "turn")
        return dict(k="speed", joint=self, v=v * 2 * math.pi / 60 if self.kind == "hinge" else v * MM)

    def stop(self):
        """Lets go: no motor, nothing holds it."""
        return dict(k="free", joint=self)


class Prop:
    """A thing that is not part of the model: a phone, a ball, a book."""

    def __init__(self, name, shape, size, at, kg, turn):
        self.name, self.shape, self.size, self.at, self.kg, self.turn = name, shape, size, at, kg, turn

    def place(self):
        """Puts it there (again). A prop with such an action is not there before."""
        return dict(k="place", prop=self)


class Scene:
    def __init__(self, name):
        anim._parts()
        self.name = anim._text(name, "The name of the scene")
        self.joints, self.props, self.gears, self.actions, self.expects = [], [], [], [], []
        self._fixed, self._loose, self._join, self._material = [], [], [], []
        self._floor = dict(on=True, z=None, friction=0.5)
        self.file = None
        if any(s.name == self.name for s in SCENES):
            raise ValueError(f"There are two scenes with the name {self.name!r}")
        SCENES.append(self)

    # -- what there is --

    def floor(self, z=None, friction=0.5, on=True):
        """The floor: at the lowest point of the model, or at height z. on=False: none (something that hangs or is held)."""
        self._floor = dict(on=bool(on), z=None if z is None else anim._num(z, "z"), friction=anim._num(friction, "friction", 0.0))

    def fixed(self, parts):
        """These parts do not move: screwed to the wall, held in a vise."""
        self._fixed += _find(parts)

    def loose(self, parts):
        """These parts only lie there although they touch others (a lid on its box). Several in one call stay together."""
        self._loose.append(_find(parts))

    def join(self, parts):
        """These parts belong together although they do not touch."""
        self._join.append(_find(parts))

    def material(self, parts, material):
        """The weight of parts: a material of soma.fem ("Steel S235", "Plywood", ...) or a density in g/cm3. Default: PLA."""
        from . import fem
        if isinstance(material, str):
            key = fem.ALIASES.get(material.lower(), material)
            hit = next((m for n, m in fem.MATERIALS.items() if n.lower() == key.lower() or n.lower().split()[0] == key.lower()), None)
            if hit is None:
                raise ValueError(f"The material {material!r} is not known. Known: {', '.join(fem.MATERIALS)}, or a density in g/cm3")
            density = hit["density"]
        else:
            density = anim._num(material, "The density")
            if density <= 0:
                raise ValueError("The density must be larger than 0")
        self._material.append((_find(parts), density))

    def hinge(self, parts, p1, p2, parent=None, limits=None, friction=None, name=None):
        """parts turn about the axis through p1 and p2 (positions in the model, positive right-handed about p2 - p1).
        parent: the joint this one sits on; without it what the parts touch. limits: smallest and largest angle, 0 = as in the
        model. friction: torque that holds it, in N mm (0 = none); without it the joint turns easily and comes to rest by itself."""
        a, b = anim._vec(p1, "The first axis point"), anim._vec(p2, "The second axis point")
        return self._joint("hinge", parts, a, anim._unit(b - a, "The rotation axis (p2 - p1)"), parent, limits, friction, name)

    def slider(self, parts, direction, parent=None, limits=None, friction=None, name=None):
        """parts slide along direction. limits in mm, 0 = as in the model. friction: force that holds it, in N."""
        return self._joint("slide", parts, np.zeros(3), anim._unit(direction, "The direction"), parent, limits, friction, name)

    def _joint(self, kind, parts, point, axis, parent, limits, friction, name):
        parts = _find(parts)
        for j in self.joints:
            both = [n for n in parts if n in j.parts]
            if both:
                raise ValueError(f"{both[0]!r} is in two joints. A part that sits on a moving part gets its own joint with parent=")
        if parent is not None and parent not in self.joints:
            raise ValueError("parent= is a joint of the same scene")
        j = Joint(self, kind, parts, point, axis, parent, _range(limits, "limits"),
                  None if friction is None else anim._num(friction, "friction", 0.0), name)
        self.joints.append(j)
        return j

    def gear(self, a, b, teeth=None, ratio=None):
        """Couples two hinges: teeth=(teeth of a, teeth of b) for two gears that mesh, or ratio= turns of b per turn of a (negative:
        the other way round, seen along the same direction)."""
        if a not in self.joints or b not in self.joints or a is b:
            raise ValueError("gear() couples two joints of this scene")
        if teeth is not None:
            za, zb = (anim._num(z, "teeth", 1) for z in teeth)
            ratio = -za / zb
        elif ratio is None:
            raise ValueError("gear() needs teeth=(12, 24) or ratio=-0.5")
        ratio = anim._num(ratio, "ratio")
        if a.kind == b.kind == "hinge" and float(a.axis @ b.axis) < 0:
            ratio = -ratio
        self.gears.append((a, b, ratio))

    def prop(self, name, at, kg, box=None, ball=None, rod=None, turn=None):
        """A thing to try the model with, its middle at `at`: box=(x, y, z), ball=diameter or rod=(diameter, length) standing upright.
        turn=((x, y, z), degrees) turns it about an axis through its middle. It is there from the start unless an action places it."""
        given = [(k, v) for k, v in (("box", box), ("ball", ball), ("rod", rod)) if v is not None]
        if len(given) != 1:
            raise ValueError("A prop is one of box=(x, y, z), ball=diameter, rod=(diameter, length)")
        shape, size = given[0]
        size = [anim._num(v, shape, 0.01) for v in (size if isinstance(size, (list, tuple)) else [size])]
        if len(size) != dict(box=3, ball=1, rod=2)[shape]:
            raise ValueError(f"{shape}= has {len(size)} number(s)")
        t = None if turn is None else (anim._unit(turn[0], "The axis of turn"), anim._num(turn[1], "turn"))
        p = Prop(anim._text(name, "The name of the prop"), shape, size, anim._vec(at, "at"), anim._num(kg, "kg", 0.0001), t)
        self.props.append(p)
        return p

    # -- what can be done --

    def push(self, part, force, seconds=0.3, at=None):
        """Pushes with a force (x, y, z) in N for some time, at a point of the part in the model or at its center of mass."""
        return dict(k="push", part=_find(part)[0], f=list(anim._vec(force, "force")), at=None if at is None else list(anim._vec(at, "at") * MM),
                    s=anim._num(seconds, "seconds", 0.0))

    def hang(self, part, kg, at):
        """Hangs a weight at a point of the part. The same action again takes it away."""
        return dict(k="weight", part=_find(part)[0], kg=anim._num(kg, "kg", 0.0), at=list(anim._vec(at, "at") * MM))

    def tilt(self, degrees, toward=(1, 0, 0)):
        """Tilts the floor with everything on it: toward= is where it goes down. 0 makes it level."""
        a, d = math.radians(anim._num(degrees, "tilt")), anim._unit(toward, "toward")
        return dict(k="tilt", g=[float(v) for v in G * (math.sin(a) * np.array([d[0], d[1], 0]) - math.cos(a) * np.array([0, 0, 1]))])

    def action(self, name, *effects):
        """A button with this name. effects: s.push, s.hang, s.tilt, joint.to, joint.turn, joint.stop, prop.place."""
        name = anim._text(name, "The name of the action")
        if not effects or not all(isinstance(e, dict) and "k" in e for e in effects):
            raise ValueError(f"The action {name!r} needs effects, e.g. s.push(\"Body\", (1, 0, 0)) or lid.to(110)")
        if any(a["name"] == name for a in self.actions):
            raise ValueError(f"There are two actions with the name {name!r}")
        self.actions.append(dict(name=name, effects=list(effects)))

    def expect(self, action=None, moved=None, tilt=None, turned=None, min=None, max=None, seconds=3.0):  # noqa: A002 - reads well in a scene
        """What `soma scene check` measures, after an action or (None) when it is left alone: moved= a part, in mm; tilt= a part, the
        largest angle in degrees; turned= a joint, in degrees or mm. At least `min`, at most `max`."""
        given = [(k, v) for k, v in (("moved", moved), ("tilt", tilt), ("turned", turned)) if v is not None]
        if len(given) != 1:
            raise ValueError("expect() measures one of moved=, tilt=, turned=")
        if min is None and max is None:
            raise ValueError("expect() needs min= or max=")
        if action is not None and not any(a["name"] == action for a in self.actions):
            raise ValueError(f"expect(): there is no action {action!r} (define it before)")
        what, of = given[0]
        if what == "turned" and of not in self.joints:
            raise ValueError("turned= is a joint of this scene")
        if what != "turned" and not (isinstance(of, Prop) and of in self.props):
            of = _find(of)[0]
        self.expects.append(dict(action=action, what=what, of=of, min=None if min is None else anim._num(min, "min"),
                                 max=None if max is None else anim._num(max, "max"), seconds=anim._num(seconds, "seconds", 0.05)))


# ---- shapes for the collision ---------------------------------------------------------------------------------------

def _mass(shape):
    """Volume (mm3), center of mass, inertia about it for density 1 (mm5)."""
    from OCP.BRepGProp import BRepGProp
    from OCP.GProp import GProp_GProps
    g = GProp_GProps()
    BRepGProp.VolumeProperties_s(shape.wrapped, g)
    c, m = g.CentreOfMass(), g.MatrixOfInertia()
    sign = 1 if g.Mass() >= 0 else -1
    return abs(g.Mass()), np.array([c.X(), c.Y(), c.Z()]), sign * np.array([[m.Value(i, j) for j in (1, 2, 3)] for i in (1, 2, 3)])


def _simple(shape, volume, pts):
    """A box, a rod or a ball that stands for the shape, or None. They roll and stand better than meshes."""
    faces = shape.Faces()
    round_ = [f for f in faces if f.geomType() == "CYLINDER"]
    ball = [f for f in faces if f.geomType() == "SPHERE"]
    if ball and len(faces) <= 3:
        from OCP.BRepAdaptor import BRepAdaptor_Surface
        s = BRepAdaptor_Surface(ball[0].wrapped).Sphere()
        c, r = s.Location(), s.Radius()
        if volume > 0.95 * 4 / 3 * math.pi * r ** 3:
            return dict(t="ball", c=[c.X(), c.Y(), c.Z()], r=r)
    if round_:
        from OCP.BRepAdaptor import BRepAdaptor_Surface
        f = max(round_, key=lambda x: x.Area())
        ax = BRepAdaptor_Surface(f.wrapped).Cylinder().Axis()
        o, d = ax.Location(), ax.Direction()
        o, d = np.array([o.X(), o.Y(), o.Z()]), np.array([d.X(), d.Y(), d.Z()])
        q = pts - o
        h = q @ d
        r = float(np.linalg.norm(q - np.outer(h, d), axis=1).max())
        lo, hi = float(h.min()), float(h.max())
        # a wheel with a bore still rolls like a full one, a ring does not close its hole
        if volume > 0.85 * math.pi * r * r * (hi - lo):
            return dict(t="rod", a=list(o + d * lo), b=list(o + d * hi), r=r)
    flat = sorted((f for f in faces if f.geomType() == "PLANE"), key=lambda x: -x.Area())
    if flat:
        x = np.array(flat[0].normalAt().toTuple())
        other = next((n for n in (np.array(f.normalAt().toTuple()) for f in flat[1:]) if abs(n @ x) < 1e-3), None)
        if other is not None:
            y = other - x * (other @ x)
            y /= np.linalg.norm(y)
            m = np.array([x, y, np.cross(x, y)])
            q = pts @ m.T
            lo, hi = q.min(axis=0), q.max(axis=0)
            if volume > 0.97 * float(np.prod(hi - lo)):
                return dict(t="box", c=list(m.T @ ((lo + hi) / 2)), h=list((hi - lo) / 2), m=[list(v) for v in m.T])
    return None


def _hull(points):
    """Corner points and volume of the convex hull, None for something flat."""
    from scipy.spatial import ConvexHull, QhullError
    try:
        h = ConvexHull(points)
    except (QhullError, ValueError):
        return None
    return points[h.vertices], float(h.volume)


def _collision(shape, cache, full=False):
    """Simple bodies that together stand for the shape, in mm, and whether hollows were filled. full: the hull will do (gears)."""
    from . import mesher
    bb = shape.BoundingBox()
    size = max(bb.xlen, bb.ylen, bb.zlen)
    m = mesher.mesh_shape(shape, min(max(size / 400, 0.02), 1.0), 0.25)
    pts, tris = np.asarray(m["positions"], dtype=float).reshape(-1, 3), np.asarray(m["indices"]).reshape(-1, 3)
    if not len(tris):
        return [], False
    key = hashlib.sha1(np.round(pts, 3).tobytes() + (b"full" if full else b"")).hexdigest()[:20]
    if key in cache:
        return cache[key]["shapes"], cache[key]["filled"]
    volume = abs(shape.Volume())
    simple = _simple(shape, volume, pts)
    filled = False
    if simple:
        out = [simple]
    else:
        hull = _hull(pts)
        out = [dict(t="mesh", p=np.round(hull[0], 3).tolist())] if hull else []
        if hull and not full and volume < 0.95 * hull[1]:
            parts = _decompose(shape)
            if parts:
                out = parts
            else:
                filled = True
    cache[key] = dict(shapes=out, filled=filled, used=time.time())
    return out, filled


PIECES = 32              # convex pieces per part, more make the simulation slow
BUDGET = 6.0             # seconds to cut one part


def _mesh_points(shape):
    """Corner points and triangles of a shape, coarse: enough for its hull."""
    from . import mesher
    bb = shape.BoundingBox()
    m = mesher.mesh_shape(shape, min(max(max(bb.xlen, bb.ylen, bb.zlen) / 200, 0.02), 1.0), 0.35)
    return np.asarray(m["positions"], dtype=float).reshape(-1, 3), np.asarray(m["indices"]).reshape(-1, 3)


class _Piece:
    def __init__(self, shape):
        self.shape = shape
        self.pts, self.tris = _mesh_points(shape)
        self.volume = abs(shape.Volume())
        self.hull = _hull(self.pts)
        self.excess = self.hull[1] - self.volume if self.hull else 0.0
        self.done = False


def _planes(piece):
    """Planes along which a cut can help: those of the flat faces, through the axes of round ones, and through the middle."""
    from OCP.BRepAdaptor import BRepAdaptor_Surface
    out = {}

    def add(n, o):
        n = np.asarray(n, dtype=float) / np.linalg.norm(n)
        k = int(np.argmax(np.abs(n) > 0.3))
        n = n if n[k] > 0 else -n
        d = float(n @ o)
        out.setdefault((*np.round(n, 3), round(d, 2)), (n, d))

    for f in piece.shape.Faces():
        kind = f.geomType()
        if kind == "PLANE":
            add(f.normalAt().toTuple(), f.Center().toTuple())
        elif kind in ("CYLINDER", "CONE"):
            s = BRepAdaptor_Surface(f.wrapped)
            pos = (s.Cylinder() if kind == "CYLINDER" else s.Cone()).Position()
            o, x, y = ([v.X(), v.Y(), v.Z()] for v in (pos.Location(), pos.XDirection(), pos.YDirection()))
            for t in (0, 45, 90, 135):
                add(math.cos(math.radians(t)) * np.array(x) + math.sin(math.radians(t)) * np.array(y), o)
    lo, hi = piece.pts.min(axis=0), piece.pts.max(axis=0)
    for n in np.eye(3):
        add(n, (lo + hi) / 2)
    return list(out.values())


def _above(piece, n, d, h):
    """Volume of the piece on the upper side of a plane. Seen from a point on the plane the cut face itself has no volume, so the
    triangles of the surface say it all; a triangle that crosses the plane counts with the share of its tip."""
    q = (piece.pts - n * d)[piece.tris]
    v = np.einsum("ij,ij->i", q[:, 0], np.cross(q[:, 1], q[:, 2])) / 6
    t = h[piece.tris]
    up = t > 0
    count = up.sum(axis=1)
    out = float(v[count == 3].sum())
    for k, sign in ((1, 1), (2, -1)):
        m = count == k
        if not m.any():
            continue
        tip = np.argmax(up[m] == (k == 1), axis=1)
        rows = np.arange(len(tip))
        a, b, c = (t[m][rows, (tip + i) % 3] for i in range(3))
        share = a / (a - b) * a / (a - c) * v[m]
        out += float(share.sum() if sign > 0 else (v[m] - share).sum())
    return abs(out)


def _best_cut(piece):
    """The plane after which the hulls of both sides are smallest together, and better still, one side is finished. The hull of a side
    is that of its corners and of the points where the edges cross the plane, so nothing has to be cut to know it."""
    size = float(np.linalg.norm(piece.pts.max(axis=0) - piece.pts.min(axis=0)))
    edges = np.unique(np.sort(np.vstack([piece.tris[:, [0, 1]], piece.tris[:, [1, 2]], piece.tris[:, [2, 0]]]), axis=1), axis=0)
    best = None
    planes = _planes(piece)
    if len(planes) > 60:
        planes = planes[:: len(planes) // 60 + 1]
    for n, d in planes:
        h = piece.pts @ n - d
        if h.max() < 1e-3 * size or h.min() > -1e-3 * size:
            continue
        a, b = h[edges[:, 0]], h[edges[:, 1]]
        cross = a * b < 0
        t = (a[cross] / (a[cross] - b[cross]))[:, None]
        on = piece.pts[edges[cross, 0]] * (1 - t) + piece.pts[edges[cross, 1]] * t
        sides = [_hull(np.vstack([piece.pts[m], on])) for m in (h >= 0, h <= 0)]
        if None in sides:
            continue
        both = sides[0][1] + sides[1][1]
        upper = _above(piece, n, d, h)
        for hull, volume in ((sides[0][1], upper), (sides[1][1], piece.volume - upper)):
            if hull < 1.02 * volume and volume > 0.1 * piece.volume:
                both -= volume / piece.volume * piece.hull[1]      # a wall that comes off whole beats every halving
        if best is None or both < best[0] - 1e-6 * piece.volume:
            best = (both, n, d)
    return best


def _cut(shape, n, d):
    import cadquery as cq
    bb = shape.BoundingBox()
    size = 4 * bb.DiagonalLength
    # the point of the plane next to the shape: far from the origin a face around the foot of the plane would miss it
    c = np.array(bb.center.toTuple())
    face = cq.Face.makePlane(size, size, cq.Vector(*(c - n * float(n @ c - d))), cq.Vector(*n))
    return [s for s in shape.split(face).Solids() if abs(s.Volume()) > 0.05]     # slivers below 0.05 mm3 hold nothing


def _decompose(shape):
    """Convex pieces, exact for flat faces: the piece whose hull is most too large is cut along its best plane, until the rest does
    not matter. Shapes without flat faces come out as a coarse staircase. None: it cannot be cut."""
    pieces = [_Piece(s) for s in shape.Solids()]
    if not pieces:
        return None
    total, end = sum(p.volume for p in pieces), time.time() + BUDGET
    cuts = 0
    while len(pieces) < PIECES and time.time() < end:
        open_ = [p for p in pieces if not p.done and p.hull and p.excess > 0.004 * total and p.excess > 0.02 * p.volume]
        if not open_:
            break
        p = max(open_, key=lambda x: x.excess)
        cut = _best_cut(p)
        p.done = True
        if cut is None:
            continue
        try:
            new = [_Piece(s) for s in _cut(p.shape, cut[1], cut[2])]
        except Exception:  # noqa: BLE001 - OCCT refuses a cut now and then: this piece stays as its hull
            continue
        # nothing may be lost: a hole in the collision is worse than a bump
        if len(new) < 2 or abs(sum(x.volume for x in new) - p.volume) > 0.01 * p.volume:
            continue
        pieces.remove(p)
        pieces += new
        cuts += 1
    if not cuts and len(pieces) == 1:
        return None
    return [dict(t="mesh", p=np.round(p.hull[0], 3).tolist()) for p in pieces if p.hull and p.hull[1] > 0.05] or None


# ---- the model for MuJoCo -------------------------------------------------------------------------------------------

def _n(v):
    return " ".join(f"{float(x):.7g}" for x in v)


class _Body:
    def __init__(self, name, parts=(), prop=None, joint=None):
        self.name, self.parts, self.prop, self.joint = name, list(parts), prop, joint
        self.children, self.fixed, self.id = [], False, 0
        self.mass, self.com, self.inertia, self.geoms = 0.0, np.zeros(3), np.zeros((3, 3)), []

    def tree(self):
        yield self
        for c in self.children:
            yield from c.tree()


def _combine(items):
    """Mass (kg), center (m) and inertia (kg m2) of several: [(mass, center, inertia)]."""
    mass = sum(m for m, _, _ in items)
    com = sum(m * c for m, c, _ in items) / mass
    inertia = np.zeros((3, 3))
    for m, c, i in items:
        d = c - com
        inertia += i + m * (float(d @ d) * np.eye(3) - np.outer(d, d))
    return mass, com, inertia


def build(scene, parts, cache=None):
    """The scene as data for the viewer: dict(name, xml, bodies, joints, actions, expects, floor, notes, ...)."""
    from . import plan
    cache = {} if cache is None else cache
    notes = []
    named = set(scene._fixed) | {n for x in scene._loose + scene._join for n in x} | {n for j in scene.joints for n in j.parts}
    use = [p for p in parts if p["role"] != "reference" or p["name"] in named]
    if not use:
        raise ValueError("The model has no parts to try")
    near, _ = plan._neighbours(use)
    index = {p["name"]: i for i, p in enumerate(use)}

    # who belongs together
    taken, bodies = set(), []
    for j in scene.joints:
        j.body = _Body(j.name, j.parts, joint=j)
        taken |= {index[n] for n in j.parts}
    loose = [{index[n] for n in x} - taken for x in scene._loose]
    alone = set().union(*loose) if loose else set()
    rest = set(range(len(use))) - taken - alone
    links = {i: (near[i] & rest) for i in rest}
    for group in scene._join:
        g = [index[n] for n in group if index[n] in rest]
        for a in g:
            links[a] |= set(g) - {a}
    groups = []
    while rest:
        stack, group = [min(rest)], set()
        while stack:
            i = stack.pop()
            if i in rest:
                rest.discard(i)
                group.add(i)
                stack += list(links[i])
        groups.append(group)
    groups += [g for g in loose if g]
    for g in groups:
        b = _Body(use[min(g)]["name"], [use[i]["name"] for i in sorted(g)])
        b.fixed = any(n in scene._fixed for n in b.parts)
        bodies.append(b)

    where = {n: b for b in bodies + [j.body for j in scene.joints] for n in b.parts}
    for j in scene.joints:
        if j.parent is not None:
            j.parent.body.children.append(j.body)
            continue
        touch = {id(where[use[k]["name"]]): where[use[k]["name"]] for n in j.parts for k in near[index[n]]}
        base = [b for b in touch.values() if b in bodies]
        if not base and bodies:
            mine = [use[index[n]]["shape"] for n in j.parts]
            base = [min(bodies, key=lambda b: min(s.distance(use[index[n]]["shape"]) for s in mine for n in b.parts))]
        if len(base) > 1:
            base.sort(key=lambda b: -sum(abs(use[index[n]]["shape"].Volume()) for n in b.parts))
            notes.append(f"The joint {j.name!r} touches {', '.join(repr(b.name) for b in base[:4])}, which do not touch each other. It sits on "
                         f"{base[0].name!r}; s.join([...]) keeps them together.")
        if base:
            base[0].children.append(j.body)
        else:
            j.body.fixed_axis = True      # every part is in a joint: the axis stands in the room
            bodies.append(j.body)

    # weight and shape
    density = {p["name"]: DEFAULT_DENSITY for p in use}
    for names, d in scene._material:
        density.update({n: d for n in names})
    gears = {n for a, b, _ in scene.gears for j in (a, b) for n in j.parts}
    for b in where.values():
        if b.geoms or b.mass:
            continue
        items = []
        for n in b.parts:
            shape = use[index[n]]["shape"]
            v, c, i = _mass(shape)
            if v < 1e-6:
                notes.append(f"{n!r} has no volume and is left out.")
                continue
            k = density[n] * 1e-6                          # kg per mm3
            items.append((v * k, c * MM, i * k * 1e-6))
            shapes, filled = _collision(shape, cache, full=n in gears)
            b.geoms += shapes
            if filled:
                notes.append(f"The hollows of {n!r} count as filled: its shape could not be cut into convex pieces.")
        if not items:
            raise ValueError(f"{b.name!r} has no volume, so it cannot move")
        b.mass, b.com, b.inertia = _combine(items)
    for p in scene.props:
        bodies.append(_prop_body(p))

    # numbers for MuJoCo in the order it gives them: depth first
    order = [x for b in bodies for x in b.tree()]
    joints = 0
    for i, b in enumerate(order, 1):
        b.id = i
        if b.joint:
            b.joint.id = joints
        if b.joint or (b in bodies and not b.fixed):
            joints += 1
    total = sum(b.mass for b in order)
    pts = np.vstack([_points(g) for b in order if not b.prop for g in b.geoms])
    size = float(np.linalg.norm(pts.max(axis=0) - pts.min(axis=0)))
    z = scene._floor["z"] if scene._floor["z"] is not None else float(pts[:, 2].min())
    drives = [_drive(j, order, total) for j in scene.joints]
    touching = {(where[use[i]["name"]].id, where[use[k]["name"]].id) for i in range(len(use)) for k in near[i]}
    roots = {x.id: b.id for b in bodies for x in b.tree()}
    apart = {tuple(sorted(t)) for t in touching if t[0] != t[1] and roots[t[0]] == roots[t[1]]}
    apart |= {tuple(sorted((a.body.id, b.body.id))) for a, b, _ in scene.gears}
    small = size < 150
    dt = 0.001 if small else 0.002
    xml = _xml(scene, bodies, order, drives, apart, z, size, dt)
    xml, apart = _separate(xml, apart, roots, order, notes, lambda a: _xml(scene, bodies, order, drives, a, z, size, dt))

    def effect(e):
        e = dict(e)
        if "joint" in e:
            j = e.pop("joint")
            if j not in scene.joints:
                raise ValueError("An action uses a joint of another scene")
            e["j"] = scene.joints.index(j)
            if e["k"] == "to" and drives[e["j"]]["limits"]:
                lo, hi = drives[e["j"]]["limits"]      # a motor does not push through the end stop
                e["q"] = min(max(e["q"], lo), hi)
        if "part" in e:
            e["b"] = where[e.pop("part")].id
        if "prop" in e:
            e["b"] = next(b.id for b in order if b.prop is e["prop"])
            e.pop("prop")
        return e

    actions = [dict(name=a["name"], effects=[effect(e) for e in a["effects"]]) for a in scene.actions]
    waiting = sorted({e["b"] for a in actions for e in a["effects"] if e["k"] == "place"})
    expects = []
    for x in scene.expects:
        x = dict(x)
        of = x.pop("of")
        if x["what"] == "turned":
            x.update(j=scene.joints.index(of), name=of.name)
        else:
            b = next(b for b in order if b.prop is of) if isinstance(of, Prop) else where[of]
            x.update(b=b.id, name=of.name if isinstance(of, Prop) else of)
        expects.append(x)
    return dict(
        version=1, name=scene.name, file=scene.file, xml=xml, timestep=dt, size=round(size, 2), mass=round(total, 5), notes=notes,
        floor=round(z, 3) if scene._floor["on"] else None,
        bodies=[dict(id=b.id, name=b.name, parts=b.parts, mass=round(b.mass, 6), com=[round(float(v), 6) for v in b.com], root=roots[b.id],
                     fixed=b.fixed and not b.joint, prop=dict(shape=b.prop.shape, size=b.prop.size) if b.prop else None) for b in order],
        joints=drives, actions=actions, waiting=waiting, expects=expects)


def _points(g):
    if g["t"] == "mesh":
        return np.array(g["p"])
    if g["t"] == "ball":
        return np.array(g["c"]) + g["r"] * np.vstack([np.eye(3), -np.eye(3)])
    if g["t"] == "box":
        m, h = np.array(g["m"]), np.array(g["h"])
        return np.array([np.array(g["c"]) + m @ (h * s) for s in np.array(np.meshgrid([-1, 1], [-1, 1], [-1, 1])).T.reshape(-1, 3)])
    a, b = np.array(g["a"]), np.array(g["b"])
    d = (b - a) / np.linalg.norm(b - a)
    x = np.cross(d, np.eye(3)[int(np.argmin(np.abs(d)))])
    x /= np.linalg.norm(x)
    y = np.cross(d, x)
    ring = [g["r"] * (math.cos(t) * x + math.sin(t) * y) for t in np.linspace(0, 2 * math.pi, 48, endpoint=False)]
    return np.array([e + r for e in (a, b) for r in ring])


def _prop_body(p):
    b = _Body(p.name, prop=p)
    b.mass, b.com = p.kg, np.zeros(3)
    if p.shape == "box":
        h = np.array(p.size) / 2
        b.geoms = [dict(t="box", c=[0, 0, 0], h=list(h), m=np.eye(3).tolist())]
        s = h * MM
        b.inertia = p.kg / 3 * np.diag([s[1] ** 2 + s[2] ** 2, s[0] ** 2 + s[2] ** 2, s[0] ** 2 + s[1] ** 2])
    elif p.shape == "ball":
        r = p.size[0] / 2
        b.geoms = [dict(t="ball", c=[0, 0, 0], r=r)]
        b.inertia = 0.4 * p.kg * (r * MM) ** 2 * np.eye(3)
    else:
        r, h = p.size[0] / 2, p.size[1] / 2
        b.geoms = [dict(t="rod", a=[0, 0, -h], b=[0, 0, h], r=r)]
        r, h = r * MM, h * MM
        b.inertia = p.kg * np.diag([r * r / 4 + h * h / 3] * 2 + [r * r / 2])
    return b


def _drive(j, order, total):
    """What a motor or a hand needs to move this joint well: chosen from the weight and reach of what hangs on it."""
    below = list(j.body.tree())
    if j.kind == "hinge":
        inertia, reach = 0.0, 0.0
        o = j.point * MM
        for b in below:
            d = b.com - o
            d = d - j.axis * float(d @ j.axis)
            inertia += float(j.axis @ b.inertia @ j.axis) + b.mass * float(d @ d)
            for g in b.geoms:
                q = _points(g) * MM - o
                reach = max(reach, float(np.linalg.norm(q - np.outer(q @ j.axis, j.axis), axis=1).max()))
        eff = inertia + total * reach ** 2
        kp = 50 * total * G * max(reach, 1e-4)
        damping = 0.3 * inertia
        loss = BEARING * sum(b.mass for b in below) * G * reach
    else:
        inertia = sum(b.mass for b in below)
        eff, kp, damping = inertia + total, (inertia + total) * G / 0.0005, 0.5 * inertia
        loss = BEARING * inertia * G
    return dict(name=j.name, kind=j.kind, id=j.id, kp=kp, kd=2 * math.sqrt(kp * eff), kv=eff / 0.005, damping=0.0 if j.friction is not None else damping,
                loss=loss if j.friction is None else j.friction * (MM if j.kind == "hinge" else 1.0), body=j.body.id,
                limits=None if j.limits is None else [j._unit(v) for v in j.limits], coupled=any(j in (a, b) for a, b, _ in j.scene.gears))


def _xml(scene, bodies, order, drives, apart, z, size, dt):
    fr = scene._floor["friction"]
    out = [f'<mujoco model="scene"><compiler angle="radian" autolimits="true" balanceinertia="true"/>'
           f'<option timestep="{dt}" integrator="implicitfast" cone="elliptic" impratio="10" gravity="0 0 {-G}"/>'
           f'<default><geom friction="{fr:g} 0.002 0.00002" condim="4" solref="{4 * dt:g} 1" solimp="0.95 0.99 0.0002"/></default><asset>']
    for b in order:
        for k, g in enumerate(b.geoms):
            if g["t"] == "mesh":
                out.append(f'<mesh name="m{b.id}_{k}" vertex="{_n(np.array(g["p"]).ravel() * MM)}"/>')
    out.append("</asset><worldbody>")
    if scene._floor["on"]:
        w = max(size * MM * 40, 2)
        out.append(f'<geom name="floor" type="plane" pos="0 0 {z * MM:.7g}" size="{w:.4g} {w:.4g} 0.1"/>')

    def body(b, root):
        p = b.prop
        pos = f' pos="{_n(p.at * MM)}"' if p else ""
        if p and p.turn:
            a = math.radians(p.turn[1])
            pos += f' quat="{_n([math.cos(a / 2), *(math.sin(a / 2) * p.turn[0])])}"'
        out.append(f'<body name="b{b.id}"{pos}>')
        i = b.inertia
        out.append(f'<inertial pos="{_n(b.com)}" mass="{b.mass:.7g}" fullinertia="{_n([i[0, 0], i[1, 1], i[2, 2], i[0, 1], i[0, 2], i[1, 2]])}"/>')
        if b.joint:
            j = b.joint
            d = drives[scene.joints.index(j)]
            lim = f' range="{_n(d["limits"])}" solreflimit="{4 * dt:g} 1" solimplimit="0.99 0.999 0.001"' if d["limits"] else ""
            out.append(f'<joint name="j{j.id}" type="{j.kind}" pos="{_n(j.point * MM)}" axis="{_n(j.axis)}" damping="{d["damping"]:.4g}" '
                       f'frictionloss="{d["loss"]:.4g}"{lim}/>')
        elif root and not b.fixed:
            out.append("<freejoint/>")
        for k, g in enumerate(b.geoms):
            if g["t"] == "mesh":
                out.append(f'<geom type="mesh" mesh="m{b.id}_{k}"/>')
            elif g["t"] == "ball":
                out.append(f'<geom type="sphere" pos="{_n(np.array(g["c"]) * MM)}" size="{g["r"] * MM:.7g}"/>')
            elif g["t"] == "rod":
                out.append(f'<geom type="cylinder" fromto="{_n(np.array([*g["a"], *g["b"]]) * MM)}" size="{g["r"] * MM:.7g}"/>')
            else:
                m = np.array(g["m"])
                out.append(f'<geom type="box" pos="{_n(np.array(g["c"]) * MM)}" size="{_n(np.array(g["h"]) * MM)}" xyaxes="{_n([*m[:, 0], *m[:, 1]])}"/>')
        for c in b.children:
            body(c, False)
        out.append("</body>")

    for b in bodies:
        body(b, True)
    out.append("</worldbody>")
    if apart:
        out.append("<contact>" + "".join(f'<exclude body1="b{a}" body2="b{b}"/>' for a, b in sorted(apart)) + "</contact>")
    if scene.gears:
        out.append("<equality>" + "".join(f'<joint joint1="j{b.id}" joint2="j{a.id}" polycoef="0 {r:.7g} 0 0 0" solref="{4 * dt:g} 1"/>'
                                          for a, b, r in scene.gears) + "</equality>")
    if drives:
        # a motor per joint without any force. An action gives it its gains (Sim, and tryit.ts in the viewer)
        out.append("<actuator>" + "".join(f'<general joint="j{d["id"]}" gainprm="0" biastype="affine" biasprm="0 0 0"/>' for d in drives) + "</actuator>")
    out.append("</mujoco>")
    return "".join(out)


def _separate(xml, apart, roots, order, notes, again):
    """Parts of one mechanism whose simplified shapes overlap at the start would blow it apart: they do not collide. Two separate
    things that overlap are reported, that is an error of the model or the scene."""
    try:
        import mujoco
    except ImportError:
        return xml, apart
    m = mujoco.MjModel.from_xml_string(xml)
    d = mujoco.MjData(m)
    mujoco.mj_forward(m, d)
    more, told = set(), set()
    for k in range(d.ncon):
        c = d.contact[k]
        a, b = sorted(int(m.geom_bodyid[g]) for g in c.geom)
        if a == 0 or c.dist > -0.0002:
            continue
        if roots[a] == roots[b]:
            more.add((a, b))
        elif c.dist < -0.001 and (a, b) not in told:
            told.add((a, b))
            notes.append(f"{order[a - 1].name!r} and {order[b - 1].name!r} overlap by {-c.dist * 1000:.1f} mm at the start and push each other apart.")
    return (again(apart | more), apart | more) if more else (xml, apart)


# ---- running it without the viewer -----------------------------------------------------------------------------------

class Unavailable(Exception):
    pass


class Sim:
    """Plays a scene (the dict of `build`) with the same rules as rust/viewer/src/tryit.ts."""

    def __init__(self, data):
        try:
            import mujoco
        except ImportError:
            raise Unavailable("The package mujoco-core is not installed here (there is none for Intel Macs). The scene still runs in the app.") from None
        self.mj, self.data = mujoco, data
        self.m = mujoco.MjModel.from_xml_string(data["xml"])
        self.d = mujoco.MjData(self.m)
        self.pushes, self.weights, self.ramps, self.spins = [], {}, {}, {}
        self.waiting = set(data["waiting"])
        self.types = self.m.geom_contype.copy()
        for b in self.waiting:
            self._solid(b, False)
        mujoco.mj_forward(self.m, self.d)

    def _solid(self, body, on):
        for g in np.flatnonzero(self.m.geom_bodyid == body):
            self.m.geom_contype[g] = self.m.geom_conaffinity[g] = self.types[g] if on else 0

    def _adr(self, body):
        j = self.m.body_jntadr[body]
        return self.m.jnt_qposadr[j], self.m.jnt_dofadr[j]

    def do(self, name):
        a = next(i for i, a in enumerate(self.data["actions"]) if a["name"] == name)
        for k, e in enumerate(self.data["actions"][a]["effects"]):
            if e["k"] == "push":
                self.pushes.append(dict(e, until=self.d.time + e["s"]))
            elif e["k"] == "weight":
                self.weights.pop((a, k), None) or self.weights.__setitem__((a, k), e)
            elif e["k"] == "tilt":
                self.m.opt.gravity[:] = e["g"]
            elif e["k"] == "place":
                self.waiting.discard(e["b"])
                self._solid(e["b"], True)
                q, v = self._adr(e["b"])
                self.d.qpos[q:q + 7] = self.m.qpos0[q:q + 7]
                self.d.qvel[v:v + 6] = 0
            else:
                self._motor(e)

    def _motor(self, e):
        i, j = e["j"], self.data["joints"][e["j"]]
        q = self.d.qpos[self.m.jnt_qposadr[j["id"]]]
        self.ramps.pop(i, None)
        if e["k"] == "to":
            self.m.actuator_gainprm[i, 0], self.m.actuator_biasprm[i, 1:3] = j["kp"], (-j["kp"], -j["kd"])
            self.ramps[i] = (self.d.time, e["s"], q, e["q"])
        elif e["k"] == "speed":
            self.m.actuator_gainprm[i, 0], self.m.actuator_biasprm[i, 1:3] = j["kv"], (0, -j["kv"])
            # a motor needs a moment to get going
            self.ramps[i] = (self.d.time, SPIN_UP, self.d.qvel[self.m.jnt_dofadr[j["id"]]], e["v"])
        else:
            self.m.actuator_gainprm[i, 0], self.m.actuator_biasprm[i, 1:3] = 0, (0, 0)
            self.d.ctrl[i] = 0

    def _force(self, body, at, f):
        """A force at a point given in the model's coordinates that moves with the body."""
        r = self.d.xmat[body].reshape(3, 3)
        lever = self.d.xpos[body] + r @ np.array(at) - self.d.xipos[body]
        self.d.xfrc_applied[body, :3] += f
        self.d.xfrc_applied[body, 3:] += np.cross(lever, f)

    def step(self):
        d = self.d
        d.xfrc_applied[:] = 0
        self.pushes = [p for p in self.pushes if d.time < p["until"]]
        for p in self.pushes:
            if p["at"] is None:
                d.xfrc_applied[p["b"], :3] += p["f"]
            else:
                self._force(p["b"], p["at"], np.array(p["f"]))
        g = np.array(self.m.opt.gravity)
        for w in self.weights.values():
            self._force(w["b"], w["at"], w["kg"] * g)
        for i, (t0, s, a, b) in self.ramps.items():
            x = 1.0 if s <= 0 else min((d.time - t0) / s, 1.0)
            d.ctrl[i] = a + (b - a) * x * x * (3 - 2 * x)
        for b in self.waiting:
            q, v = self._adr(b)
            d.qpos[q:q + 7] = self.m.qpos0[q:q + 7]
            d.qvel[v:v + 6] = 0
        self.mj.mj_step(self.m, d)

    def run(self, seconds, each=None):
        for _ in range(round(seconds / self.m.opt.timestep)):
            self.step()
            if each:
                each(self)
        if not np.all(np.isfinite(self.d.qpos)) or float(np.abs(self.d.qvel).max(initial=0)) > 1e4 or self.d.warning[self.mj.mjtWarning.mjWARN_BADQACC].number:
            raise ArithmeticError("The simulation became unstable")

    # what is measured
    def place(self, body):
        return self.d.xipos[body].copy() * 1000

    def up(self, body):
        return self.d.xmat[body].reshape(3, 3).copy()

    def value(self, joint):
        j = self.data["joints"][joint]
        q = float(self.d.qpos[self.m.jnt_qposadr[j["id"]]])
        return math.degrees(q) if j["kind"] == "hinge" else q * 1000


def _tilt(a, b):
    """How far the upright of a body left where it was, in degrees. Turning about the upright does not count."""
    u, v = a[2], b[2]           # the third row: the world's up seen from the body
    return math.degrees(math.acos(max(-1.0, min(1.0, float(u @ v)))))


SETTLE = 1.0
SPIN_UP = 0.3


def measure(data, action, seconds):
    """Lets the scene settle, does the action, and says what moved: dict(bodies={id: (moved, tilt)}, joints=[...], settled=...)."""
    s = Sim(data)
    ids = [b["id"] for b in data["bodies"]]
    start = {b: (s.place(b), s.up(b)) for b in ids}
    s.run(SETTLE)
    before = {b: (s.place(b), s.up(b)) for b in ids}
    settled = {b: (float(np.linalg.norm(before[b][0] - start[b][0])), _tilt(start[b][1], before[b][1])) for b in ids}
    q0 = [s.value(j) for j in range(len(data["joints"]))]
    if action is not None:
        s.do(action)
        before.update({b: (s.d.xpos[b] * 1000 + s.d.xmat[b].reshape(3, 3) @ s.m.body_ipos[b] * 1000, s.up(b)) for b in ids})
    worst = dict.fromkeys(ids, 0.0)

    def look(sim):
        for b in ids:
            worst[b] = max(worst[b], _tilt(before[b][1], sim.up(b)))

    s.run(seconds, look)
    return dict(bodies={b: (float(np.linalg.norm(s.place(b) - before[b][0])), worst[b]) for b in ids}, settled=settled,
                joints=[s.value(j) - q0[j] for j in range(len(q0))])


def check(data):
    """Runs everything the scene expects; without expectations it says what happens. dict(checks=[...], report=[...])."""
    runs = {}

    def run(action, seconds):
        key = (action, seconds)
        if key not in runs:
            try:
                runs[key] = measure(data, action, seconds)
            except ArithmeticError as e:
                runs[key] = str(e)
        return runs[key]

    checks = []
    for x in data["expects"]:
        r = run(x["action"], x["seconds"])
        after = f"After \"{x['action']}\"" if x["action"] else "Left alone"
        unit, limit = "mm", " and ".join(t for t in (f"at least {x['min']:g}" if x["min"] is not None else "", f"at most {x['max']:g}" if x["max"] is not None else "") if t)
        if isinstance(r, str):
            checks.append(dict(status="invalid", value=None, message=f"{after}: {r}."))
            continue
        if x["what"] == "turned":
            value, verb = abs(r["joints"][x["j"]]), "turned"
            unit = "°" if data["joints"][x["j"]]["kind"] == "hinge" else "mm"
        elif x["what"] == "tilt":
            value, verb, unit = r["bodies"][x["b"]][1], "tilted by at most", "°"
        else:
            value, verb = r["bodies"][x["b"]][0], "moved"
        ok = (x["min"] is None or value >= x["min"]) and (x["max"] is None or value <= x["max"])
        gap = "" if unit == "°" else " "
        checks.append(dict(status="passed" if ok else "failed", value=round(value, 2),
                           message=f"{after}, {x['name']} {verb} {value:.1f}{gap}{unit} in {x['seconds']:g} s (expected {limit}{gap}{unit})."))
    report = []
    movable = [b for b in data["bodies"] if not b["fixed"]]
    for action in [None] + [a["name"] for a in data["actions"]]:
        r = run(action, 3.0)
        head = f"After \"{action}\", 3 s" if action else "Left alone, 3 s"
        if isinstance(r, str):
            report.append(f"{head}: {r}.")
            continue
        said = []
        for b in movable:
            moved, tilt = r["bodies"][b["id"]] if action else (max(r["bodies"][b["id"]][0], r["settled"][b["id"]][0]), max(r["bodies"][b["id"]][1], r["settled"][b["id"]][1]))
            if b["id"] == b["root"] and (moved > 1 or tilt > 1):
                said.append(f"{b['name']} moved {moved:.0f} mm, tilted up to {tilt:.0f}°")
        for j, v in zip(data["joints"], r["joints"]):
            if abs(v) > 1:
                said.append(f"{j['name']} turned {v:.0f}°" if j["kind"] == "hinge" else f"{j['name']} slid {v:.1f} mm")
        report.append(f"{head}: {'; '.join(said) if said else 'nothing moves'}.")
    return dict(checks=checks, report=report)


# ---- files ----------------------------------------------------------------------------------------------------------

def scene_files(root):
    """The scenes. A name with _ in front is a helper that others import."""
    return sorted(p for p in (Path(root) / DIR).glob("*.py") if not p.name.startswith("_"))


def _slug(name, used):
    base = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")[:40] or "scene"
    slug, n = base, 2
    while slug in used:
        slug, n = f"{base}-{n}", n + 1
    used.add(slug)
    return slug


def _run_file(root, path):
    from . import animrun, build as sbuild
    SCENES.clear()
    animrun.run_script(root, path)
    if not SCENES:
        rel = path.relative_to(root).as_posix()
        raise sbuild.BuildError(f"{rel} creates no scene. Start with s = Scene(\"Name\") (from soma.scene import Scene).", file=rel, kind="NoScene")
    return list(SCENES)


def build_all(root):
    """Runs the model and scenes/*.py, writes .soma/scenes/<id>.json and index.json. Returns dict(scenes, errors, data)."""
    from . import animrun, build as sbuild
    root = Path(root).resolve()
    parts = sbuild.run_model(root)
    anim._PARTS = animrun._parts_info(parts)
    out = root / OUT
    out.mkdir(parents=True, exist_ok=True)
    shapes_file = out / "shapes.json"
    try:
        cache = json.loads(shapes_file.read_text(encoding="utf-8"))
        cache = cache if isinstance(cache, dict) and all(isinstance(v, dict) and "shapes" in v and "filled" in v for v in cache.values()) else {}
    except (OSError, ValueError):
        cache = {}
    before = set(cache)
    scenes, errors = [], []
    for f in scene_files(root):
        rel = f.relative_to(root).as_posix()
        try:
            found = _run_file(root, f)
            for s in found:
                s.file = rel
                scenes.append(build(s, parts, cache))
        except sbuild.BuildError as e:
            errors.append(dict(file=e.file or rel, line=e.line, message=e.message))
        except Exception as e:  # noqa: BLE001 - also what MuJoCo refuses: named, the other scenes still work
            errors.append(dict(file=rel, line=None, message=str(e)))
    SCENES.clear()
    if not scenes:
        plain = Scene("As it is")
        try:
            scenes.append(dict(build(plain, parts, cache), default=True))
        except Exception as e:  # noqa: BLE001
            errors.append(dict(file=None, line=None, message=str(e)))
    SCENES.clear()
    used = set()
    old = {p.name for p in out.glob("*.json")} - {"shapes.json"}
    index = []
    for s in scenes:
        s["id"] = _slug(s["name"], used)
        _write(out / f"{s['id']}.json", s)
        index.append({k: s.get(k) for k in ("id", "name", "file", "notes", "default")} | dict(actions=[a["name"] for a in s["actions"]]))
    files = [f.relative_to(root).as_posix() for f in scene_files(root)]
    _write(out / "index.json", dict(version=1, created=time.time(), files=files, scenes=index, errors=errors))
    for name in old - {f"{s['id']}.json" for s in scenes} - {"index.json"}:
        (out / name).unlink(missing_ok=True)
    if set(cache) != before:
        # the shapes of parts that are long gone are not kept forever
        keep = sorted(cache.items(), key=lambda kv: -kv[1].get("used", 0))[:300]
        _write(shapes_file, dict(keep))
    return dict(scenes=scenes, errors=errors, index=index)


def _write(path, data):
    from . import build as sbuild
    text = json.dumps(data, ensure_ascii=False)
    sbuild.write_atomic(path, lambda tmp: tmp.write_text(text, encoding="utf-8", newline="\n"), path.parent)
