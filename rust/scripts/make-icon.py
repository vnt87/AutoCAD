"""Generates the LazyCAD app icon: rust/app/resources/icon.svg (the master), icon.png (256 px) and icon.ico (16 to 256 px),
plus docs/images/lazycad-icon.png for the README.

The mark is an isometric cube in three orange tones (lit lid, two shaded sides) on a graphite tile, with a sleepy "z" next to
it: the lazy part. Small sizes (up to 32 px) drop the "z" and draw a larger cube, because the "z" turns to mush at 16 px.
Everything is drawn with Pillow at 16x and scaled down, so no browser or SVG renderer is needed. The SVG is written from the
same numbers, run from the repo root:  python rust/scripts/make-icon.py
"""
import pathlib
import struct

from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[2]
RES = ROOT / "rust" / "app" / "resources"
DOCS = ROOT / "docs" / "images"
SIZES = [256, 128, 64, 48, 40, 32, 24, 20, 16]

TILE, BORDER = (27, 30, 35), (45, 50, 58)
LID, LEFT, RIGHT, ZED = (242, 154, 56), (184, 101, 26), (122, 62, 14), (255, 217, 168)


def cube(small):
    """The six corners of the cube in the 64 grid: top, upper right, lower right, bottom, lower left, upper left, centre."""
    cx, cy, r = (32, 33, 25) if small else (32, 36, 20)
    dx, dy = r * 0.866, r * 0.5
    return {
        "top": (cx, cy - r), "ur": (cx + dx, cy - dy), "lr": (cx + dx, cy + dy),
        "bot": (cx, cy + r), "ll": (cx - dx, cy + dy), "ul": (cx - dx, cy - dy), "c": (cx, cy),
    }


def faces(k):
    return [
        ([k["top"], k["ur"], k["c"], k["ul"]], LID),
        ([k["ul"], k["c"], k["bot"], k["ll"]], LEFT),
        ([k["c"], k["ur"], k["lr"], k["bot"]], RIGHT),
    ]


# a "z" as the four points of its stroke, in the 64 grid: a big one and a smaller one above and to its left
ZS = [([(47, 8), (55, 8), (47, 17), (55, 17)], 2.6), ([(39, 3), (44, 3), (39, 9), (44, 9)], 1.9)]


def render(size):
    small = size <= 32
    big = size * 16 if size >= 64 else 1024
    img = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    u = big / 64
    d.rounded_rectangle([0.5 * u, 0.5 * u, 63.5 * u, 63.5 * u], radius=14 * u, fill=TILE, outline=BORDER, width=max(1, int(u)))
    k = cube(small)
    for pts, col in faces(k):
        d.polygon([(x * u, y * u) for x, y in pts], fill=col)
    if not small:
        for pts, w in ZS:
            d.line([(x * u, y * u) for x, y in pts], fill=ZED, width=int(w * u), joint="curve")
            for x, y in (pts[0], pts[-1]):
                d.ellipse([(x - w / 2) * u, (y - w / 2) * u, (x + w / 2) * u, (y + w / 2) * u], fill=ZED)
    return img.resize((size, size), Image.LANCZOS)


def svg():
    k = cube(False)
    poly = "".join(
        f'<polygon points="{" ".join(f"{x:.2f},{y:.2f}" for x, y in pts)}" fill="#{col[0]:02x}{col[1]:02x}{col[2]:02x}"/>'
        for pts, col in faces(k)
    )
    z = "".join(
        f'<polyline points="{" ".join(f"{x},{y}" for x, y in pts)}" fill="none" stroke="#ffd9a8" stroke-width="{w}" '
        f'stroke-linecap="round" stroke-linejoin="round"/>'
        for pts, w in ZS
    )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 64 64">'
        '<rect x="0.5" y="0.5" width="63" height="63" rx="14" fill="#1b1e23" stroke="#2d323a"/>'
        f"{poly}{z}</svg>\n"
    )


def ico(path, images):
    """An ICO of PNG-compressed entries, every size drawn on its own (Pillow would scale one image down)."""
    blobs = []
    for im in images:
        import io

        b = io.BytesIO()
        im.save(b, "PNG")
        blobs.append(b.getvalue())
    head = struct.pack("<HHH", 0, 1, len(images))
    offset = 6 + 16 * len(images)
    entries = b""
    for im, blob in zip(images, blobs):
        w = im.width % 256
        entries += struct.pack("<BBBBHHII", w, w, 0, 0, 1, 32, len(blob), offset)
        offset += len(blob)
    path.write_bytes(head + entries + b"".join(blobs))


if __name__ == "__main__":
    RES.mkdir(parents=True, exist_ok=True)
    (RES / "icon.svg").write_text(svg(), encoding="utf-8", newline="\n")
    render(256).save(RES / "icon.png")
    ico(RES / "icon.ico", [render(s) for s in SIZES])
    render(256).save(DOCS / "lazycad-icon.png")
    print("wrote", RES / "icon.ico")
