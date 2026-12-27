"""Templates at 1:1 (`soma plan template`): the outline of a flat part to print, stick on the material and cut along. PDF on A4 or
Letter over as many pages as it takes, or DXF and SVG for a laser cutter.

What is drawn is the largest flat face with its holes, seen from outside. Neighbouring pages overlap; the same marks are on both,
so they are laid on each other. Every page has a line of 100 mm: a printer that scales is found out before the wood is cut.
"""
import math
from pathlib import Path

PAPER = {"A4": (210.0, 297.0), "Letter": (215.9, 279.4)}
FORMATS = ("pdf", "dxf", "svg")
MARGIN = 10.0     # most printers cannot print closer to the edge
FOOT = 13.0       # check line and page name
OVERLAP = 12.0
MOST_PAGES = 100
DEFLECTION = 0.01


class TemplateError(Exception):
    pass


def outline(shape):
    """The largest flat face laid on XY, long side along X, lower left corner at the origin:
    dict(face (OCP), loops [N x 2, the outer one first], holes [(x, y, diameter)], size (w, h))."""
    import cadquery as cq
    import numpy as np
    from . import drawing
    faces = [f for f in shape.Faces() if f.geomType() == "PLANE"]
    if not faces:
        raise TemplateError("It has no flat face, so there is no outline to print.")
    f = max(faces, key=lambda x: x.Area())
    n = np.array(f.normalAt().toTuple())
    # the longest straight edge along the paper; without one, any direction in the plane
    lines = [e for e in f.outerWire().Edges() if e.geomType() == "LINE"]
    if lines:
        e = max(lines, key=lambda x: x.Length())
        x = np.array((e.endPoint() - e.startPoint()).normalized().toTuple())
    else:
        x = np.array([1.0, 0, 0]) if abs(n[0]) < 0.9 else np.array([0, 1.0, 0])
        x = x - n * float(x @ n)
        x /= np.linalg.norm(x)
    local = drawing._to_local(f.wrapped, n, x)
    face = cq.Shape.cast(local)
    bb = face.BoundingBox()
    face = face.translate(cq.Vector(-bb.xmin, -bb.ymin, -(bb.zmin + bb.zmax) / 2))
    if bb.ylen > bb.xlen + 1e-6:
        face = face.rotate(cq.Vector(0, 0, 0), cq.Vector(0, 0, 1), -90).translate(cq.Vector(0, bb.xlen, 0))
    holes = []
    for w in face.innerWires():
        es = w.Edges()
        if es and all(e.geomType() == "CIRCLE" for e in es):
            r = es[0].radius()
            c = es[0].arcCenter()
            if abs(sum(e.Length() for e in es) - 2 * math.pi * r) < 1e-3 * r:
                holes.append((c.x, c.y, 2 * r))
    bb = face.BoundingBox()
    return dict(face=face, loops=drawing._loops(face.wrapped, DEFLECTION), holes=holes, size=(bb.xlen, bb.ylen))


def pages(size, paper):
    """(paper width, height, columns, rows, usable width, usable height) in the orientation that takes fewer pages."""
    best = None
    for w, h in (PAPER[paper], PAPER[paper][::-1]):
        uw, uh = w - 2 * MARGIN, h - 2 * MARGIN - FOOT
        cols = 1 if size[0] <= uw else math.ceil((size[0] - OVERLAP) / (uw - OVERLAP) - 1e-9)
        rows = 1 if size[1] <= uh else math.ceil((size[1] - OVERLAP) / (uh - OVERLAP) - 1e-9)
        if best is None or cols * rows < best[2] * best[3]:
            best = (w, h, cols, rows, uw, uh)
    return best


def page_name(col, row):
    return f"{chr(65 + row % 26)}{'' if row < 26 else row // 26}{col + 1}"


def write_pdf(items, path, paper="A4"):
    """`items`: [(title, outline)]. Returns the number of pages."""
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    from matplotlib.backends.backend_pdf import PdfPages
    from matplotlib.figure import Figure
    from matplotlib.patches import PathPatch, Rectangle
    from matplotlib.path import Path as MPath
    from . import drawrun
    if paper not in PAPER:
        raise TemplateError(f"Paper {paper!r}: choose {' or '.join(PAPER)}")
    plans = [(t, o, pages(o["size"], paper)) for t, o in items]
    total = sum(p[2] * p[3] for _, _, p in plans)
    if total > MOST_PAGES:
        raise TemplateError(f"That would be {total} pages of {paper}. Export the outline as DXF instead and have it printed or cut from that.")
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)

    def write(tmp):
        with drawrun._pdf_fonts(), PdfPages(tmp, metadata={"CreationDate": None}) as pdf:
            for title, o, (w, h, cols, rows, uw, uh) in plans:
                for row in range(rows):
                    for col in range(cols):
                        fig = Figure(figsize=(w / 25.4, h / 25.4))
                        FigureCanvasAgg(fig)
                        ax = fig.add_axes((0, 0, 1, 1))
                        ax.set_axis_off()
                        ax.set_xlim(0, w)
                        ax.set_ylim(0, h)
                        _page(ax, title, o, (w, h, cols, rows, uw, uh), col, row, PathPatch, Rectangle, MPath)
                        pdf.savefig(fig)
    from . import build
    build.write_atomic(path, write, path.parent)
    return total


def _page(ax, title, o, layout, col, row, PathPatch, Rectangle, MPath):
    w, h, cols, rows, uw, uh = layout
    x0, y0 = MARGIN, MARGIN + FOOT
    # the outline sits in the middle of all pages together, never on the edge of one. Row A is the top one
    sx, sy = (cols * (uw - OVERLAP) + OVERLAP - o["size"][0]) / 2, (rows * (uh - OVERLAP) + OVERLAP - o["size"][1]) / 2
    ox, oy = col * (uw - OVERLAP) - sx, (rows - 1 - row) * (uh - OVERLAP) - sy
    dx, dy = x0 - ox, y0 - oy
    clip = Rectangle((x0, y0), uw, uh, facecolor="none", edgecolor="none")
    ax.add_patch(clip)

    def draw(artist):
        artist.set_clip_path(clip)
        return artist

    verts, codes = [], []
    for loop in o["loops"]:
        pts = [(x + dx, y + dy) for x, y in loop]
        verts += pts + [pts[0]]
        codes += [MPath.MOVETO] + [MPath.LINETO] * (len(pts) - 1) + [MPath.CLOSEPOLY]
    draw(ax.add_patch(PathPatch(MPath(verts, codes), facecolor="#f2f2f2", edgecolor="black", linewidth=0.7)))
    for x, y, d in o["holes"]:
        x, y, r = x + dx, y + dy, max(d / 2 + 1.5, 3)
        for a, b in (((x - r, x + r), (y, y)), ((x, x), (y - r, y + r))):
            draw(ax.plot(a, b, color="black", linewidth=0.3)[0])
        if x0 < x < x0 + uw and y0 < y < y0 + uh:
            draw(ax.text(x + r, y + 0.6, f"\u2300{d:.4g}", fontsize=6, va="bottom"))
    # marks in the middle of every overlap, the same on both pages
    for c in range(1, cols):
        for r in range(rows):
            for k in (0.25, 0.75):
                _mark(ax, draw, c * (uw - OVERLAP) + OVERLAP / 2 - sx + dx, r * (uh - OVERLAP) + uh * k - sy + dy)
    for r in range(1, rows):
        for c in range(cols):
            for k in (0.25, 0.75):
                _mark(ax, draw, c * (uw - OVERLAP) + uw * k - sx + dx, r * (uh - OVERLAP) + OVERLAP / 2 - sy + dy)
    if cols * rows > 1:
        ax.add_patch(Rectangle((x0, y0), uw, uh, facecolor="none", edgecolor="#999999", linewidth=0.3, linestyle=(0, (4, 4))))
    # the foot: check line, what this is, which page
    y = MARGIN + 2
    ax.plot((x0, x0 + 100), (y, y), color="black", linewidth=0.8)
    for x in (x0, x0 + 100):
        ax.plot((x, x), (y - 1.5, y + 1.5), color="black", linewidth=0.8)
    ax.text(x0, y + 2.4, "This line must measure 100 mm. Print at 100 %, not \"fit to page\".", fontsize=6.5)
    name = page_name(col, row)
    ax.text(w - MARGIN, y + 2.4, title if cols * rows == 1 else f"{title}, page {name} ({cols} x {rows})", fontsize=8, ha="right", weight="bold")
    ax.text(w - MARGIN, y - 1.6, f"{o['size'][0]:.1f} x {o['size'][1]:.1f} mm", fontsize=7, ha="right")
    if cols * rows > 1:
        s = min(8.0 / rows, 24.0 / cols, 4.0)
        gx, gy = x0 + 106, MARGIN
        for r in range(rows):
            for c in range(cols):
                here = (c, r) == (col, row)
                ax.add_patch(Rectangle((gx + c * s, gy + (rows - 1 - r) * s), s, s, facecolor="black" if here else "none", edgecolor="black", linewidth=0.3))


def _mark(ax, draw, x, y, r=3.0):
    draw(ax.plot((x - r, x + r), (y, y), color="black", linewidth=0.4)[0])
    draw(ax.plot((x, x), (y - r, y + r), color="black", linewidth=0.4)[0])
    t = [2 * math.pi * k / 24 for k in range(25)]
    draw(ax.plot([x + r * 0.55 * math.cos(a) for a in t], [y + r * 0.55 * math.sin(a) for a in t], color="black", linewidth=0.4)[0])


def write_dxf(o, path):
    """Lines, arcs and circles as such, in mm."""
    import cadquery as cq
    from . import build
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    wp = cq.Workplane("XY").newObject([o["face"]])
    build.write_atomic(path, lambda tmp: cq.exporters.exportDXF(wp, str(tmp)), path.parent)


def write_svg(o, path):
    from . import build
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    w, h = o["size"]
    d = " ".join("M" + " L".join(f"{x:.4f} {h - y:.4f}" for x, y in loop) + " Z" for loop in o["loops"])
    text = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.4f}mm" height="{h:.4f}mm" viewBox="0 0 {w:.4f} {h:.4f}">'
            f'<path d="{d}" fill="none" stroke="black" stroke-width="0.1" fill-rule="evenodd"/></svg>\n')
    build.write_atomic(path, lambda tmp: tmp.write_text(text, encoding="utf-8", newline="\n"), path.parent)
