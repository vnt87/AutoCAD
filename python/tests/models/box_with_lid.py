"""Reference model: a box with a lid that lifts off (ROADMAP-2.0, used by test_models.py and the app's self test)."""
import cadquery as cq
from soma import add_part, check, param

LENGTH = param(80.0, "Length", min=40, max=160, unit="mm")
WIDTH = param(50.0, "Width", min=30, max=120, unit="mm")
HEIGHT = param(30.0, "Height", min=15, max=80, unit="mm")
WALL = param(2.0, "Wall", min=1.2, max=3, step=0.1, unit="mm")
GAP = 0.3

body = cq.Workplane("XY").box(LENGTH, WIDTH, HEIGHT, centered=(True, True, False)).edges("|Z").fillet(4).faces(">Z").shell(-WALL)
lid = cq.Workplane("XY").workplane(offset=HEIGHT).box(LENGTH, WIDTH, WALL, centered=(True, True, False)).edges("|Z").fillet(4)
inset = 2 * (WALL + GAP)
lip = (cq.Workplane("XY").workplane(offset=HEIGHT - 4).box(LENGTH - inset, WIDTH - inset, 4, centered=(True, True, False))
       .edges("|Z").fillet(4 - WALL - GAP)
       .cut(cq.Workplane("XY").workplane(offset=HEIGHT - 4).box(LENGTH - inset - 4, WIDTH - inset - 4, 4, centered=(True, True, False))))
add_part("Body", body, color=(0.25, 0.45, 0.75))
add_part("Lid", lid.union(lip), color=(0.95, 0.6, 0.2))

check.min_wall("Body", WALL)
check.clearance("Lid", "Body", GAP)
check.size("Body", x=LENGTH, y=WIDTH, z=HEIGHT)
check.mass("Body", max=60)
