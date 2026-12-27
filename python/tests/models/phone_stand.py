"""Reference model: a phone stand in one piece. The phone leans back, its screen looks to -y."""
import cadquery as cq
from soma import add_part, check, param

WIDTH = param(70.0, "Width", min=50, max=100, unit="mm")
ANGLE = param(65.0, "Angle", min=50, max=80, unit="deg")
T = param(5.0, "Thickness", min=4, max=8, unit="mm")
DEPTH, BACK = 80.0, 90.0

base = cq.Workplane("XY").box(WIDTH, DEPTH, T, centered=(True, True, False))
back = (cq.Workplane("XY").box(WIDTH, T, BACK, centered=(True, False, False))
        .rotate((0, 0, 0), (1, 0, 0), -(90 - ANGLE)).translate((0, -10, T / 2)))
lip = cq.Workplane("XY").box(WIDTH, T, 14, centered=(True, True, False)).translate((0, -28, 0))
stand = base.union(back).union(lip)
stand = stand.cut(cq.Workplane("XY").box(14, 14, 40, centered=(True, True, False)).translate((0, -28, T)))   # room for the cable
stand = stand.intersect(cq.Workplane("XY").box(300, 300, 300, centered=(True, True, False)))
add_part("Stand", stand, color=(0.55, 0.75, 0.45))

check.min_wall("Stand", 3)
check.size("Stand", x=WIDTH, max=(180, 180, 180))
