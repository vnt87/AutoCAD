"""The build plan as a PDF to take to the workshop (`soma plan pdf`): what to make and to buy with boxes to tick, then the steps, each
with a picture of what is there so far and the new parts in color."""
import math
import textwrap
from pathlib import Path

from . import plan
from .templates import PAPER, TemplateError

VIEW = (1.0, -1.0, 0.8)        # from the model to the eye, like the first view of the app
PIC = (840, 560)               # pixels of a picture
NEW = (0.95, 0.60, 0.22)       # the orange of the app: this is what the step is about
OLD = (0.80, 0.82, 0.85)


class Scene:
    """All parts seen from one side. Every part is drawn once into its own depth picture; a step is then a choice of parts."""

    def __init__(self, parts):
        import numpy as np
        from . import build, mesher
        shapes = [p["shape"] for p in parts]
        tol = max(build.auto_tolerance(shapes), 0.05)
        n = np.array(VIEW) / np.linalg.norm(VIEW)
        x = np.cross((0, 0, 1), n)
        x /= np.linalg.norm(x)
        self.basis = np.array([x, np.cross(n, x), n])
        meshes = [mesher.mesh_shape(s, tol, 0.5) for s in shapes]
        self.points = [m["positions"].astype(float) @ self.basis.T for m in meshes]
        self.tris = [np.asarray(m["indices"]).reshape(-1, 3) for m in meshes]
        self.names = [p["name"] for p in parts]
        self.cache = {}

    def picture(self, old, new):
        """RGB picture of the parts `old` in grey and `new` in orange, framed by what is shown."""
        import numpy as np
        shown = [i for i, n in enumerate(self.names) if n in old or n in new]
        img = np.ones((PIC[1], PIC[0], 3))
        if not shown:
            return img
        lo = np.min([self.points[i].min(axis=0) for i in shown], axis=0)[:2]
        hi = np.max([self.points[i].max(axis=0) for i in shown], axis=0)[:2]
        scale = min((PIC[0] - 40) / max(hi[0] - lo[0], 1e-6), (PIC[1] - 40) / max(hi[1] - lo[1], 1e-6))
        shift = np.array(PIC) / 2 - (lo + hi) / 2 * scale
        depth = np.full((PIC[1], PIC[0]), -np.inf)
        shade = np.zeros_like(depth)
        ident = np.full(depth.shape, -1, dtype=int)
        for i in shown:
            self._draw(i, scale, shift, depth, shade, ident)
        for i in shown:
            m = ident == i
            img[m] = np.array(NEW if self.names[i] in new else OLD) * shade[m][:, None]
        # lines where one part ends or a surface breaks off: without them grey on grey is mud
        edge = np.zeros_like(depth, dtype=bool)
        step = 0.02 * float(np.linalg.norm(hi - lo))
        d = np.where(np.isfinite(depth), depth, -1e9)
        for a, b in (((slice(1, None), slice(None)), (slice(None, -1), slice(None))), ((slice(None), slice(1, None)), (slice(None), slice(None, -1)))):
            e = (ident[a] != ident[b]) | (np.abs(d[a] - d[b]) > step) | (np.abs(shade[a] - shade[b]) > 0.07)
            edge[a] |= e
        img[edge] = 0.18
        return img[::-1]

    def _draw(self, i, scale, shift, depth, shade, ident):
        import numpy as np
        p = self.points[i]
        q = np.column_stack([p[:, :2] * scale + shift, p[:, 2]])[self.tris[i]]
        a, b, c = q[:, 0], q[:, 1], q[:, 2]
        area = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0])
        r = p[self.tris[i]]
        n = np.cross(r[:, 1] - r[:, 0], r[:, 2] - r[:, 0])
        n /= np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]
        light = np.array((-0.35, 0.65, 0.68))
        bright = 0.62 + 0.38 * np.clip(n @ (light / np.linalg.norm(light)), 0, 1)
        h, w = depth.shape
        x0 = np.clip(np.floor(q[:, :, 0].min(axis=1)).astype(int), 0, w - 1)
        x1 = np.clip(np.ceil(q[:, :, 0].max(axis=1)).astype(int), 0, w - 1)
        y0 = np.clip(np.floor(q[:, :, 1].min(axis=1)).astype(int), 0, h - 1)
        y1 = np.clip(np.ceil(q[:, :, 1].max(axis=1)).astype(int), 0, h - 1)
        for k in np.flatnonzero(area > 1e-9):          # facing away: hidden in a closed body
            ys, xs = np.mgrid[y0[k]:y1[k] + 1, x0[k]:x1[k] + 1]
            u = ((b[k, 0] - xs) * (c[k, 1] - ys) - (b[k, 1] - ys) * (c[k, 0] - xs)) / area[k]
            v = ((c[k, 0] - xs) * (a[k, 1] - ys) - (c[k, 1] - ys) * (a[k, 0] - xs)) / area[k]
            s = 1 - u - v
            z = u * a[k, 2] + v * b[k, 2] + s * c[k, 2]
            win = (slice(y0[k], y1[k] + 1), slice(x0[k], x1[k] + 1))
            hit = (u >= -1e-9) & (v >= -1e-9) & (s >= -1e-9) & (z > depth[win])
            depth[win][hit] = z[hit]
            shade[win][hit] = bright[k]
            ident[win][hit] = i


class _Pages:
    """Writes down the page, a new one when it is full. All numbers in mm from the top left."""

    def __init__(self, pdf, paper, title):
        self.pdf, self.title = pdf, title
        self.w, self.h = PAPER[paper]
        self.fig = None
        self.n = 0
        self.new()

    def new(self):
        from matplotlib.backends.backend_agg import FigureCanvasAgg
        from matplotlib.figure import Figure
        self.close()
        self.n += 1
        self.fig = Figure(figsize=(self.w / 25.4, self.h / 25.4))
        FigureCanvasAgg(self.fig)
        self.ax = self.fig.add_axes((0, 0, 1, 1))
        self.ax.set_axis_off()
        self.ax.set_xlim(0, self.w)
        self.ax.set_ylim(self.h, 0)
        self.ax.text(self.w - 15, self.h - 9, f"{self.title}, page {self.n}", fontsize=7, color="#777777", ha="right")
        self.y = 18.0

    def close(self):
        if self.fig is not None:
            self.pdf.savefig(self.fig, dpi=200)
            self.fig = None

    def need(self, h):
        if self.y + h > self.h - 16:
            self.new()

    def text(self, t, size=9.0, x=15.0, width=None, color="black", weight="normal"):
        chars = max(int((width or self.w - x - 15) / (size * 0.19)), 10)
        for line in [w for para in str(t).splitlines() or [""] for w in (textwrap.wrap(para, chars) or [""])]:
            self.need(size * 0.5)
            self.y += size * 0.47
            # a "$" in a name is a dollar sign, not the start of a formula
            self.ax.text(x, self.y, line, fontsize=size, color=color, weight=weight, parse_math=False)

    def tick(self, x=15.0, size=3.2):
        from matplotlib.patches import Rectangle
        self.ax.add_patch(Rectangle((x, self.y + 0.9), size, size, facecolor="none", edgecolor="black", linewidth=0.5))

    def image(self, img, x, w):
        h = w * img.shape[0] / img.shape[1]
        self.ax.imshow(img, extent=(x, x + w, self.y + h, self.y), aspect="auto", interpolation="none", zorder=1)
        self.ax.set_xlim(0, self.w)
        self.ax.set_ylim(self.h, 0)
        return h


def write(res, parts, path, title, paper="A4"):
    """`res`, `parts` from plan.run. Returns the number of pages."""
    from matplotlib.backends.backend_pdf import PdfPages
    from . import build, drawrun
    if paper not in PAPER:
        raise TemplateError(f"Paper {paper!r}: choose {' or '.join(PAPER)}")
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    real = [p for p in parts if p["role"] != "reference"]
    scene = Scene(real)
    count = []

    def save(tmp):
        with drawrun._pdf_fonts(), PdfPages(tmp, metadata={"CreationDate": None}) as pdf:
            pg = _Pages(pdf, paper, title)
            everything = {p["name"] for p in real}
            pg.text(title, 20, weight="bold")
            pg.y += 3
            pg.y += pg.image(scene.picture(everything, set()), pg.w / 2 - 60, 120) + 4
            _make(pg, res)
            _buy(pg, res)
            _steps(pg, res, scene)
            pg.y += 4
            pg.text("Sizes come from the 3D model. " + ("" if res["own_steps"] else "The order of the steps is a suggestion from what touches "
                    "what. ") + "Check the first part before making the rest.", 7.5, color="#555555")
            pg.close()
            count.append(pg.n)
    build.write_atomic(path, save, path.parent)
    return count[-1]


HOW = dict(print="print", laser="laser cut", cut="cut", mill="mill", turn="turn", bend="bend", other="make")


def _make(pg, res):
    pg.need(20)
    pg.text("Make", 13, weight="bold")
    for g in res["make"]:
        pg.need(11)
        pg.y += 1.5
        pg.tick()
        extra = ", ".join(x for x in (HOW.get(g["how"], g["how"]), g["material"], f"about {g['grams']:g} g" if g["grams"] else None,
                                      f"mirror image of {g['mirror_of']}" if g["mirror_of"] else None) if x)
        pg.text(f"{g['qty']} x {g['name']}", 10, x=21, weight="bold")
        pg.text(f"{plan.size_text(g)}; {extra}", 9, x=21)
        if g["qty"] > 1 and len(set(g["names"])) > 1:
            pg.text(", ".join(g["names"]), 7.5, x=21, color="#555555")
        if g["note"]:
            pg.text(g["note"], 9, x=21)


def _buy(pg, res):
    if not res["buy"]:
        return
    pg.y += 5
    pg.need(20)
    pg.text("Buy", 13, weight="bold")
    for b in res["buy"]:
        pg.need(8)
        pg.y += 1.5
        pg.tick()
        pg.text(f"{b['qty']:g} x {b['name']}", 10, x=21, weight="bold")
        if b["note"]:
            pg.text(b["note"], 9, x=21)


def _steps(pg, res, scene):
    if not res["steps"]:
        return
    pg.new()
    pg.text("Steps", 13, weight="bold")
    placed = set()
    for i, s in enumerate(res["steps"], 1):
        new = set(s["parts"])
        lines = sum(math.ceil(max(len(p), 1) / 60) for p in s["text"].splitlines())
        pg.need(62 + 4 * lines)
        pg.y += 4
        top = pg.y
        h = pg.image(scene.picture(placed, new), 15, 80)
        pg.text(f"{i}. {plan.step_title(s)}", 11, x=100, weight="bold")
        if s["text"]:
            pg.y += 1
            pg.text(s["text"], 9.5, x=100)
        if s["parts"] and s["title"]:
            pg.y += 1
            pg.text("Parts: " + ", ".join(s["parts"]), 8, x=100, color="#555555")
        if s["tools"]:
            pg.text("Tools: " + ", ".join(s["tools"]), 8, x=100, color="#555555")
        if s["stale"]:
            pg.text(f"Older than the model: {', '.join(s['stale'])} changed or moved since this was written.", 8, x=100, color="#b04a00")
        pg.y = max(pg.y, top + h)
        placed |= new
