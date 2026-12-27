"""Reference model: a low bookshelf of 18 mm board, 48 x 28 inches. Two sides, three shelves, a back."""
import cadquery as cq
from soma import add_part, check, param

IN = 25.4
WIDTH = param(48.0, "Width", min=24, max=60, unit="in")
HEIGHT = param(28.0, "Height", min=20, max=48, unit="in")
DEPTH = param(11.0, "Depth", min=8, max=16, unit="in")
T = 18.0
W, H, D = WIDTH * IN, HEIGHT * IN, DEPTH * IN
WOOD, LIGHT = (0.72, 0.53, 0.33), (0.82, 0.66, 0.46)


def board(x, y, z, at):
    return cq.Workplane("XY").box(x, y, z, centered=(True, True, False)).translate(at)


for name, side in (("Left side", -1), ("Right side", 1)):
    add_part(name, board(T, D, H, (side * (W - T) / 2, 0, 0)), color=WOOD, group="Sides")
for name, z in (("Bottom shelf", 60.0), ("Middle shelf", (H + 60 - T) / 2), ("Top shelf", H - T)):
    add_part(name, board(W - 2 * T, D, T, (0, 0, z)), color=LIGHT, group="Shelves")
add_part("Back", board(W, 6.0, H - 60, (0, D / 2 + 3, 60)), color=WOOD)

check.size("Left side", x=T, y=D, z=H)
check.size("Top shelf", x=W - 2 * T, z=T)
check.mass("Back", max=8000, density=0.7)
