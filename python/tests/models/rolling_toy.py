"""Reference model: a car with four wheels on two axles and a pair of gears, one of them on the front axle.
It stands on z = 0 and rolls along x."""
import math

import cadquery as cq
from soma import add_part, check, param

WHEEL = param(32.0, "Wheel diameter", min=28, max=40, unit="mm")
LENGTH = param(90.0, "Length", min=85, max=140, unit="mm")
AXLE, GAP = 6.0, 0.3
R = WHEEL / 2
BASE = LENGTH - 40


def cylinder(r, y0, y1, x, z):
    """A cylinder along y."""
    return cq.Workplane("XZ").center(x, z).circle(r).extrude(y0 - y1).translate((0, y0, 0))


def gear(teeth, module, width, x, y, z, turn=0.0):
    """A plain gear with straight flanks, for looks and for the ratio."""
    r, step, pts = teeth * module / 2, 2 * math.pi / teeth, []
    for i in range(teeth):
        for da, h in ((-0.30, -1.2), (-0.15, 0.9), (0.15, 0.9), (0.30, -1.2)):
            a = (i + turn + da) * step
            pts.append(((r + h * module) * math.cos(a), (r + h * module) * math.sin(a)))
    return cq.Workplane("XZ").polyline(pts).close().extrude(-width).translate((x, y, z))


body = cq.Workplane("XY").box(LENGTH, 30, 20, centered=(True, True, False)).translate((0, 0, R - 5)).edges("|Z").fillet(6)
gx = BASE / 2 - 22.0
body = body.cut(cq.Workplane("XY").box(50, 8.6, 60, centered=(True, True, True)).translate((BASE / 2 - 11, 0, R)))
for x in (-BASE / 2, BASE / 2):
    body = body.cut(cylinder(AXLE / 2 + GAP, -20, 20, x, R))
body = body.cut(cylinder(2, -12, 12, gx, R + 6))
add_part("Body", body, color=(0.3, 0.6, 0.85))
for name, x in (("Rear", -BASE / 2), ("Front", BASE / 2)):
    add_part(f"{name} axle", cylinder(AXLE / 2, -26, 26, x, R), color=(0.75, 0.75, 0.78), group=name)
    for side, y in (("left", -26), ("right", 18)):
        add_part(f"{name} wheel {side}", cylinder(R, y, y + 8, x, R).cut(cylinder(AXLE / 2, y - 1, y + 9, x, R)),
                 color=(0.2, 0.22, 0.25), group=name)
TEETH = 14
module = math.hypot(BASE / 2 - gx, 6) / TEETH
tilt = math.atan2(6, gx - BASE / 2) / (2 * math.pi / TEETH)   # the direction from one gear to the other, in teeth
add_part("Drive gear", gear(TEETH, module, 6, BASE / 2, -3, R, tilt).cut(cylinder(AXLE / 2, -4, 4, BASE / 2, R)),
         color=(0.95, 0.75, 0.2), group="Gears")
add_part("Idle gear", gear(TEETH, module, 6, gx, -3, R + 6, tilt + TEETH / 2 + 0.5).cut(cylinder(2 + GAP, -4, 4, gx, R + 6)),
         color=(0.9, 0.45, 0.2), group="Gears")
add_part("Idle pin", cylinder(2, -12, 12, gx, R + 6), color=(0.75, 0.75, 0.78), group="Gears")

check.clearance("Front axle", "Body", GAP)
check.clearance("Rear axle", "Body", GAP)
check.clearance("Idle gear", "Idle pin", GAP)
