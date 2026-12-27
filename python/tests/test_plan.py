"""The build plan and the templates: quantities, sizes, order, freshness, and outlines measured in the written PDF.
Run: python -m unittest discover -s python/tests"""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import cadquery as cq

from soma import plan, planpdf, templates

MODELS = Path(__file__).parent / "models"
PT = 72 / 25.4


def part(shape, name, role="part", group=(), fastener=None):
    return dict(name=name, step_name=name, role=role, shape=shape.val(), color=(0.5, 0.5, 0.5, 1), group=tuple(group), fastener=fastener)


def plate(w=300.0, h=200.0, t=6.0):
    return cq.Workplane("XY").box(w, h, t).faces(">Z").workplane().pushPoints([(-w / 2 + 20, 0), (w / 2 - 20, 30)]).hole(10)


def bracket(side=1):
    """An L with a hole off the middle: it differs from its mirror image."""
    s = cq.Workplane("XY").box(40, 20, 4).union(cq.Workplane("XY").box(4, 20, 30).translate((-18, 0, 15)))
    s = s.cut(cq.Workplane("XY").circle(3).extrude(10, both=True).translate((8, 5, 0)))
    return s if side > 0 else s.mirror("XZ")


class PlanTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        for v in plan.DECLARED.values():
            v.clear()

    def model(self, name, plan_py=None):
        shutil.copy(MODELS / f"{name}.py", self.root / "model.py")
        if plan_py is not None:
            (self.root / "make").mkdir(exist_ok=True)
            (self.root / "make" / "plan.py").write_text(plan_py, encoding="utf-8")

    def test_equal_parts_are_counted_however_they_are_turned(self):
        b = bracket()
        turned = b.rotate((0, 0, 0), (1, 2, 3), 77).translate((100, 5, 9))
        r = plan.analyse(self.root, [part(b, "A"), part(turned, "B"), part(bracket(-1), "C"), part(plate(), "P"), part(plate().mirror("YZ"), "Q")])
        self.assertEqual([(g["name"], g["qty"], g["mirror_of"]) for g in r["make"]], [("A", 2, None), ("C", 1, "A"), ("P", 2, None)])
        self.assertEqual([g["template"] for g in r["make"]], [False, False, True])

    def test_sizes_of_sheets_and_rods(self):
        board = cq.Workplane("XY").box(600, 200, 18).rotate((0, 0, 0), (0, 1, 0), 30)
        rod = cq.Workplane("XY").circle(4).extrude(120).rotate((0, 0, 0), (1, 1, 0), 40)
        r = plan.analyse(self.root, [part(board, "Board"), part(rod, "Rod")])
        self.assertEqual([plan.size_text(g) for g in r["make"]], ["600.0 x 200.0 mm, 18 mm thick", "\u23008 x 120.0 mm"])
        self.assertEqual([g["how"] for g in r["make"]], ["cut", "print"])
        self.assertTrue(all(g["suggested"] for g in r["make"]))

    def test_the_bookshelf_without_a_plan_file(self):
        self.model("bookshelf")
        r, _ = plan.run(self.root)
        self.assertEqual([(g["qty"], g["names"][0]) for g in r["make"]], [(2, "Left side"), (3, "Bottom shelf"), (1, "Back")])
        self.assertEqual(plan.size_text(r["make"][0]), "711.2 x 279.4 mm, 18 mm thick")
        steps = [s["parts"] for s in r["steps"]]
        self.assertEqual(steps, [["Left side"], ["Bottom shelf", "Middle shelf", "Top shelf"], ["Right side"], ["Back"]])
        self.assertFalse(r["own_steps"])
        self.assertFalse((self.root / plan.SEEN).exists())
        self.assertEqual(json.loads((self.root / plan.RESULT).read_text(encoding="utf-8"))["make"], r["make"])

    def test_every_part_of_every_reference_model_is_in_exactly_one_step(self):
        for f in sorted(MODELS.glob("*.py")):
            self.model(f.stem)
            r, parts = plan.run(self.root)
            want = sorted(p["name"] for p in parts if p["role"] != "reference")
            self.assertEqual(sorted(n for s in r["steps"] for n in s["parts"]), want, f.stem)
            self.assertEqual(sum(g["qty"] for g in r["make"]) + sum(b["qty"] for b in r["buy"]), len(want), f.stem)

    def test_screws_are_bought_and_come_after_what_they_hold(self):
        from soma.fasteners import Screw
        lower, upper = cq.Workplane("XY").box(40, 40, 10), cq.Workplane("XY").box(40, 40, 5).translate((0, 0, 7.5))
        screws = [Screw("ISO 4762", "M4x12", at=(x, 0, 10), direction="-Z") for x in (-10, 10)]
        parts = [part(cq.Workplane(obj=s.shape), f"M4 {i}", "hardware", fastener=s) for i, s in enumerate(screws)]
        r = plan.analyse(self.root, parts + [part(lower, "Lower"), part(upper, "Upper")])
        self.assertEqual([(b["qty"], b["name"]) for b in r["buy"]], [(2, screws[0].designation)])
        self.assertEqual([(s["kind"], len(s["parts"])) for s in r["steps"]], [("base", 1), ("add", 1), ("fasten", 2)])

    def test_the_plan_file_says_more_and_notices_a_changed_part(self):
        text = '''from soma import plan
plan.make("*side", how="cut", material="Plywood 18 mm", note="Grain upright")
plan.make("Nothing", how="cast")
plan.buy("Wood glue", note="white")
plan.step("Glue the shelves", "Let it dry.", parts=["Left side", "* shelf"], tools=["2 clamps"])
plan.step("Close it", parts=["Right side", "Back"])
'''
        self.model("bookshelf", text)
        r, _ = plan.run(self.root)
        side = r["make"][0]
        self.assertEqual((side["how"], side["material"], side["suggested"]), ("cut", "Plywood 18 mm", False))
        self.assertAlmostEqual(side["grams"], 711.2 * 279.4 * 18 / 1000 * 0.7, delta=1)
        self.assertEqual((r["buy"][0]["name"], r["buy"][0]["auto"]), ("Wood glue", False))
        self.assertTrue(any("'Nothing'" in w for w in r["warnings"]))
        self.assertEqual([s["stale"] for s in r["steps"]], [[], []])
        self.assertEqual([s["stale"] for s in plan.run(self.root)[0]["steps"]], [[], []])
        # the shelves get deeper: what was written about them is older than the model
        (self.root / "parameters.json").write_text(json.dumps({"Depth": 12}), encoding="utf-8")
        m = self.root / "model.py"
        m.write_text(m.read_text(encoding="utf-8").replace("param(11.0", "param(12.0"), encoding="utf-8")
        r, _ = plan.run(self.root)
        self.assertEqual(r["steps"][0]["stale"], ["Bottom shelf", "Left side", "Middle shelf", "Top shelf"])
        self.assertIn("OLDER THAN THE MODEL", plan.text(r))
        # new text counts as checked, and so does --confirm
        f = self.root / plan.FILE
        f.write_text(text.replace("Let it dry.", "Let it dry for a day."), encoding="utf-8")
        r, _ = plan.run(self.root)
        self.assertEqual([bool(s["stale"]) for s in r["steps"]], [False, True])
        self.assertEqual([bool(s["stale"]) for s in plan.run(self.root, confirm=True)[0]["steps"]], [False, False])
        self.assertEqual([bool(s["stale"]) for s in plan.run(self.root)[0]["steps"]], [False, False])

    def test_an_error_in_the_plan_file_names_its_line(self):
        self.model("wall_hook", "from soma import plan\nplan.step(\n    1 / 0)\n")
        with self.assertRaisesRegex(plan.PlanError, r"make/plan\.py \(line [23]\): ZeroDivisionError"):
            plan.run(self.root)

    def test_wrong_values_warn_and_do_not_stop(self):
        self.model("wall_hook", "from soma import plan\nplan.make('Hook', how='cast')\nplan.buy('Dowel', qty='two', parts='Screw*')\n")
        r, _ = plan.run(self.root)
        self.assertEqual(r["make"][0]["how"], "other")
        self.assertEqual([(b["name"], b["qty"]) for b in r["buy"]], [("Dowel", 2)])
        self.assertEqual(len(r["warnings"]), 2)


class TemplateTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.out = Path(self.tmp.name)

    def curves(self, page):
        import pdfplumber  # noqa: F401
        return [o for o in page.curves + page.rects + page.lines]

    def test_a_small_outline_is_exact_on_one_page(self):
        import pdfplumber
        o = templates.outline(plate(150, 80).rotate((0, 0, 0), (1, 0.3, 0.2), 50).val())
        self.assertAlmostEqual(o["size"][0], 150, places=3)
        self.assertAlmostEqual(o["size"][1], 80, places=3)
        self.assertEqual(sorted(round(d, 3) for *_, d in o["holes"]), [10, 10])
        f = self.out / "a.pdf"
        self.assertEqual(templates.write_pdf([("Plate", o)], f, "A4"), 1)
        with pdfplumber.open(f) as pdf:
            page = pdf.pages[0]
            self.assertAlmostEqual(float(page.width) / PT, 210, delta=0.05)
            wide = [(float(c["width"]) / PT, float(c["height"]) / PT) for c in self.curves(page)]
            self.assertTrue(any(abs(w - 150) < 0.1 and abs(h - 80) < 0.1 for w, h in wide), wide[:9])
            self.assertTrue(any(abs(w - 100) < 0.05 and h < 0.05 for w, h in wide), "the check line of 100 mm")
            self.assertIn("100 mm", page.extract_text())

    def test_a_large_outline_is_tiled_and_the_marks_meet(self):
        import pdfplumber
        o = templates.outline(plate(600, 250).val())
        for paper in templates.PAPER:
            w, h, cols, rows, uw, uh = templates.pages(o["size"], paper)
            self.assertGreaterEqual(cols * (uw - templates.OVERLAP) + templates.OVERLAP, 600)
            f = self.out / f"{paper}.pdf"
            self.assertEqual(templates.write_pdf([("Plate", o)], f, paper), cols * rows)
            with pdfplumber.open(f) as pdf:
                self.assertEqual(len(pdf.pages), cols * rows)
                self.assertIn("page A1", pdf.pages[0].extract_text())
                # the marks of the first seam: on page A1 near its right edge, on A2 near its left one, one step apart
                def marks(p):
                    x = [float(c["x0"] + c["x1"]) / 2 / PT for c in self.curves(p)
                         if abs(float(c["width"]) / PT - 6) < 0.05 and float(c["height"]) < 0.1]
                    return sorted({round(v, 1) for v in x})
                a, b = marks(pdf.pages[0]), marks(pdf.pages[1])
                self.assertTrue(any(abs((v - u) + (uw - templates.OVERLAP)) < 0.15 for u in a for v in b), (a, b))

    def test_too_many_pages_are_refused(self):
        o = templates.outline(cq.Workplane("XY").box(4000, 2000, 10).val())
        with self.assertRaisesRegex(templates.TemplateError, "DXF"):
            templates.write_pdf([("Wall", o)], self.out / "x.pdf")
        self.assertEqual(list(self.out.iterdir()), [])

    def test_a_ball_has_no_outline(self):
        with self.assertRaises(templates.TemplateError):
            templates.outline(cq.Workplane("XY").sphere(10).val())

    def test_dxf_and_svg_keep_circles_and_size(self):
        import ezdxf
        o = templates.outline(plate().val())
        templates.write_dxf(o, self.out / "p.dxf")
        msp = ezdxf.readfile(self.out / "p.dxf").modelspace()
        self.assertEqual(sorted(e.dxf.radius for e in msp.query("CIRCLE")), [5, 5])
        xs = [p[0] for e in msp.query("LINE") for p in (e.dxf.start, e.dxf.end)]
        self.assertAlmostEqual(max(xs) - min(xs), 300, places=4)
        templates.write_svg(o, self.out / "p.svg")
        self.assertIn('width="300.0000mm" height="200.0000mm"', (self.out / "p.svg").read_text())

    def test_the_command_and_the_pdf_of_the_plan(self):
        import pdfplumber
        shutil.copy(MODELS / "bookshelf.py", self.out / "model.py")

        def soma(*a):
            r = subprocess.run([sys.executable, "-m", "soma", "plan", *a, "--json", "--project", str(self.out)], capture_output=True, text=True, encoding="utf-8")
            self.assertEqual(r.returncode, 0, r.stderr)
            return json.loads(r.stdout.strip().splitlines()[-1])

        res = soma("pdf", "--title", "Low $shelf$")
        with pdfplumber.open(res["file"]) as pdf:
            text = "\n".join(p.extract_text() for p in pdf.pages)
        self.assertEqual(res["pages"], len(pdf.pages))
        for t in ("Low $shelf$", "2 x Left side", "711.2 x 279.4 mm", "1. Start with Left side", "4. Add Back to"):
            self.assertIn(t, text)
        files = soma("template", "--format", "dxf")["files"]
        self.assertEqual([f["part"] for f in files], ["Left side", "Bottom shelf", "Back"])
        self.assertTrue(all(Path(f["file"]).is_file() for f in files))
        one = soma("template", "--part", "Middle shelf", "--out", str(self.out / "m.svg"), "--format", "svg")["files"]
        self.assertEqual((one[0]["part"], Path(one[0]["file"]).name), ("Middle shelf", "m.svg"))


if __name__ == "__main__":
    unittest.main()
