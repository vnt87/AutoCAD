"""Direct editing and import (ROADMAP-2.0 Stage 5): which parameter moves what, drawings and meshes as a start.
Run: python -m unittest discover -s python/tests"""
import json
import math
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import cadquery as cq

from soma import import_mesh, import_sketch, parammap, registry

MODEL = '''import cadquery as cq
from soma import add_part, param
LENGTH = param(80.0, "Length", min=40, max=160, unit="mm")
WALL = param(3.0, "Wall", min=2, max=6, unit="mm")
GAP = param(5.0, "Gap", min=0, max=30, unit="mm")
HOLES = param(3, "Holes", min=1, max=6)
ROUND = param(True, "Rounded")
NAME = param("abc", "Name")
box = cq.Workplane().box(LENGTH, 40, 20)
if ROUND:
    box = box.edges("|Z").fillet(5)
add_part("Box", box.faces(">Z").shell(-WALL))
lid = cq.Workplane().box(LENGTH, 40, 3)
add_part("Lid", lid.rarray(12, 1, HOLES, 1).hole(4).translate((0, 0, 11.5 + GAP)))
add_part("Foot", cq.Workplane().cylinder(4, 6).translate((0, 0, -12)))
'''


class Folder(unittest.TestCase):
    def setUp(self):
        self._t = tempfile.TemporaryDirectory()
        self.dir = Path(self._t.name)
        registry.IMPORT_WARNINGS.clear()

    def tearDown(self):
        self._t.cleanup()

    def write(self, name, text):
        p = self.dir / name
        p.write_text(text, encoding="utf-8")
        return p


class ParamMapTest(Folder):
    def test_who_changes_what_and_what_can_be_pulled(self):
        self.write("model.py", MODEL)
        r = subprocess.run([sys.executable, "-m", "soma", "params", "map", "--json", "--project", str(self.dir)], capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(r.returncode, 0, r.stderr)
        res = json.loads((self.dir / parammap.FILE).read_text(encoding="utf-8"))
        self.assertEqual(json.loads(r.stdout), res)
        p = res["params"]
        self.assertTrue(res["complete"])
        self.assertEqual({n: e["parts"] for n, e in p.items()}, {
            "LENGTH": {"Box": "shape", "Lid": "shape"}, "WALL": {"Box": "shape"}, "GAP": {"Lid": "moved"}, "HOLES": {"Lid": "shape"},
            "ROUND": {"Box": "shape"}, "NAME": {}})
        ends = [h for h in p["LENGTH"]["handles"] if h["part"] == "Box" and abs(h["point"][0]) == 40]
        self.assertEqual(sorted((h["normal"][0], h["rate"]) for h in ends), [(-1, 0.5), (1, 0.5)])      # both ends go out by half
        floor = [h for h in p["WALL"]["handles"] if h["normal"] == [0, 0, 1]]
        self.assertEqual([(h["rate"], h["point"][2]) for h in floor], [(1.0, -7.0)])                    # the inner floor rises with the wall
        top = [h for h in p["GAP"]["handles"] if h["normal"] == [0, 0, 1]]
        self.assertEqual((top[0]["part"], top[0]["rate"]), ("Lid", 1.0))
        self.assertFalse(p["HOLES"]["handles"])
        self.assertFalse((self.dir / "parameters.json").exists())

    def test_a_value_that_does_not_build_is_told_and_the_rest_is_mapped(self):
        self.write("model.py", 'import cadquery as cq\nfrom soma import add_part, param\nA = param(10.0, "A")\nB = param(5.0, "B")\n'
                               'assert A <= 10\nadd_part("X", cq.Workplane().box(A, B, 5))\n')
        res = parammap.build(self.dir)
        self.assertIn("A = 10.1", res["params"]["A"]["error"])
        self.assertEqual(res["params"]["A"]["parts"], {"X": "shape"})
        self.assertEqual(res["params"]["B"]["parts"], {"X": "shape"})

    def test_a_model_in_several_files(self):
        self.write("sizes.py", 'from soma import param\nA = param(10.0, "A")\nHALF = A / 2\n')
        self.write("model.py", 'import cadquery as cq\nfrom soma import add_part\nfrom sizes import HALF\nadd_part("X", cq.Workplane().box(HALF, 5, 5))\n')
        e = parammap.build(self.dir)["params"]["A"]
        self.assertEqual(e["parts"], {"X": "shape"})
        self.assertEqual({h["rate"] for h in e["handles"]}, {0.25})

    def test_a_slow_model_waits_until_it_is_asked(self):
        self.write("model.py", 'import cadquery as cq\nfrom soma import add_part, param\nA = param(10.0, "A")\nadd_part("X", cq.Workplane().box(A, 5, 5))\n')
        budget, parammap.BUDGET = parammap.BUDGET, 0.0
        try:
            res = parammap.build(self.dir)
            self.assertEqual((res["complete"], res["params"], res["runs"]), (False, {}, 2))
            self.assertTrue(parammap.build(self.dir, everything=True)["complete"])
        finally:
            parammap.BUDGET = budget


class SketchTest(Folder):
    def test_dxf_with_a_hole_a_block_inches_and_an_open_line(self):
        import ezdxf
        doc = ezdxf.new()
        doc.header["$INSUNITS"] = 1
        msp = doc.modelspace()
        msp.add_lwpolyline([(0, 0), (4, 0), (4, 2), (0, 2)], close=True)
        block = doc.blocks.new("HOLE")
        block.add_circle((0, 0), 0.25)
        msp.add_blockref("HOLE", (1, 1))
        msp.add_blockref("HOLE", (3, 1))
        msp.add_line((5, 0), (6, 0))
        msp.add_text("Plate")
        msp.add_lwpolyline([(0, 5), (1, 5), (1, 6)], close=True, dxfattribs=dict(layer="Notes"))
        doc.saveas(self.dir / "p.dxf")
        v = import_sketch(self.dir / "p.dxf", layers="0").extrude(1).val()
        self.assertAlmostEqual(v.Volume(), (8 - 2 * math.pi / 16) * 25.4 ** 2, delta=1e-3)
        self.assertAlmostEqual(v.BoundingBox().xmax, 101.6, places=4)
        self.assertTrue(any("1 open line" in w for w in registry.IMPORT_WARNINGS), registry.IMPORT_WARNINGS)
        self.assertTrue(any("1 x text" in w for w in registry.IMPORT_WARNINGS), registry.IMPORT_WARNINGS)
        with self.assertRaisesRegex(ValueError, "no layer cut. Layers: 0"):
            import_sketch(self.dir / "p.dxf", layers=["Cut"])

    def test_svg_shapes_transforms_and_size(self):
        p = self.write("a.svg", '''<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="50mm" viewBox="0 0 200 100">
          <defs><circle id="c" r="10"/></defs>
          <rect x="0" y="0" width="100" height="100" rx="10"/>
          <use href="#c" x="50" y="50"/>
          <g transform="translate(150 50) rotate(45)"><rect x="-20" y="-20" width="40" height="40"/><text>x</text></g></svg>''')
        w = import_sketch(p)
        v = w.extrude(1).val()
        want = (100 * 100 - (4 - math.pi) * 100 - math.pi * 100 + 1600) / 4
        self.assertAlmostEqual(v.Volume(), want, delta=want * 1e-5)
        b = v.BoundingBox()
        self.assertAlmostEqual(b.ymax, 50, places=3)
        self.assertAlmostEqual(b.xmax, 75 + 10 * math.sqrt(2), places=3)
        b = import_sketch(p, width=20, center=True).extrude(1).val().BoundingBox()
        self.assertAlmostEqual(b.xlen, 20, places=4)
        self.assertAlmostEqual(b.xmin, -10, places=4)

    def test_svg_paths(self):
        for d, want in [("M0 0h10v10h-10z", 100), ("m0,0 l10,0 0,10z", 50), ("M0 5A5 5 0 0110 5A5 5 0 010 5z", math.pi * 25),
                        ("M10 0a10 5 0 1 0 .0001 0z", math.pi * 50), ("M0 0Q5 10 10 0Z", 100 / 3), ("M0 0Q5 10 10 0T20 0V-20H0Z", 400),
                        ("M0 0C0 10 10 10 10 0S20-10 20 0V-20H0Z", 400), ("M0 0H20V20H0ZM5 5H15V15H5Z", 300)]:
            p = self.write("a.svg", f'<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="100mm" viewBox="0 0 100 100"><path d="{d}"/></svg>')
            self.assertAlmostEqual(import_sketch(p).extrude(1).val().Volume(), want, delta=want * 2e-3, msg=d)

    def test_what_cannot_be_read_says_why(self):
        for name, text, why in [("a.svg", "<svg", "cannot be read"), ("a.svg", "<html/>", "not an SVG"), ("a.dxf", "hello", "cannot be read"),
                                ("a.step", "", "import_step"), ("a.svg", '<svg><path d="M0 0L10 0L10 10"/></svg>', "no closed outline")]:
            with self.assertRaisesRegex(ValueError, why):
                import_sketch(self.write(name, text))
        with self.assertRaisesRegex(FileNotFoundError, "no file"):
            import_sketch(self.dir / "none.dxf")


class MeshTest(Folder):
    def stl(self, w, name="a.stl"):
        p = self.dir / name
        cq.exporters.export(w, str(p), tolerance=0.1, angularTolerance=0.3)
        return p

    def test_a_mesh_becomes_a_solid_that_can_be_cut(self):
        w = cq.Workplane().box(40, 30, 10).faces(">Z").workplane().hole(12)
        s = import_mesh(self.stl(w))
        self.assertTrue(s.isValid())
        self.assertAlmostEqual(s.Volume() / w.val().Volume(), 1, delta=0.003)
        flat = [f for f in s.Faces() if f.Area() > 200]
        self.assertEqual(len(flat), 6)               # each side is one face again, not triangles
        cut = cq.Workplane(obj=s).union(cq.Workplane().box(5, 5, 30).translate((15, 10, 0)))
        self.assertAlmostEqual(cut.val().Volume(), s.Volume() + 5 * 5 * 20, delta=0.5)
        self.assertAlmostEqual(import_mesh(self.dir / "a.stl", scale=2).Volume(), 8 * s.Volume(), delta=0.1)

    def test_two_bodies_and_a_cavity(self):
        w = cq.Workplane().box(20, 20, 20).cut(cq.Workplane().box(10, 10, 10)).add(cq.Workplane().box(5, 5, 5).translate((30, 0, 0)))
        s = import_mesh(self.stl(cq.Workplane(obj=w.combine(glue=True).val())))
        self.assertEqual(len(s.Solids()), 2)
        self.assertAlmostEqual(s.Volume(), 7000 + 125, delta=0.01)

    def test_meshes_that_are_no_body_are_refused(self):
        p = self.stl(cq.Workplane().box(10, 10, 10))
        data = p.read_bytes()
        if data[:5] == b"solid":
            facets = data.split(b"facet normal")
            p.write_bytes(b"facet normal".join(facets[:-1]) + b"endsolid\n")
        else:
            p.write_bytes(data[:80] + (11).to_bytes(4, "little") + data[84:84 + 550])
        with self.assertRaisesRegex(ValueError, "3 open edges"):
            import_mesh(p)
        with self.assertRaisesRegex(ValueError, "more than 5"):
            import_mesh(self.stl(cq.Workplane().box(10, 10, 10)), max_triangles=5)
        with self.assertRaisesRegex(ValueError, "import_step"):
            import_mesh(self.write("a.step", ""))


if __name__ == "__main__":
    unittest.main()
