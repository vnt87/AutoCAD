"""Reference model: a coat hook held by two screws. The wall is at y = 0, the hook reaches to -y."""
import cadquery as cq
from soma import add_part, check, param
from soma.fasteners import Screw

REACH = param(45.0, "Reach", min=30, max=80, unit="mm")
WIDTH = param(24.0, "Width", min=16, max=40, unit="mm")
THICK = param(6.0, "Thickness", min=4, max=10, unit="mm")
HEIGHT = 90.0

plate = cq.Workplane("XZ").rect(WIDTH, HEIGHT).extrude(THICK).edges("|Y").fillet(5)
arm = (cq.Workplane("YZ")
       .polyline([(-THICK + 1, -10), (-THICK + 1, -34), (-REACH, -20), (-REACH, 4), (-REACH + THICK, 4), (-REACH + THICK, -10)])
       .close().extrude(WIDTH / 2, both=True))
hook = plate.union(arm)
for z in (15, 33):
    hook = hook.cut(cq.Workplane("XZ").center(0, z).circle(2.25).extrude(THICK))
add_part("Hook", hook, color=(0.85, 0.3, 0.25))
for i, z in enumerate((15, 33), start=1):
    screw = cq.Workplane("XY").add(Screw("ISO 7380", "M4", 16, at=(0, 0, 0)).__soma_shape__())
    add_part(f"Screw {i}", screw.rotate((0, 0, 0), (1, 0, 0), 90).translate((0, -THICK, z)), role="hardware")

check.min_wall("Hook", 4)
check.size("Hook", x=WIDTH, z=HEIGHT)
