"""Checks a model declares (soma/checks.py), with shapes whose answers are known.
Run: python -m unittest discover -s python/tests   (needs CadQuery)"""
import json
import tempfile
import unittest
from pathlib import Path

import cadquery as cq

from soma import build, checks

HEAD = "import cadquery as cq\nfrom soma import add_part, check\n"


def box(x, y, z, at=(0, 0, 0)):
    return cq.Workplane("XY").box(x, y, z).translate(at).val()


def part(name, shape):
    return dict(name=name, step_name=name, shape=shape)


def one(parts, kind, names, **values):
    (r,) = checks.evaluate(parts, [dict(kind=kind, parts=names, values=values, file="model.py", line=3)])
    return r


def wall(p, mm):
    return one([p], "min_wall", [p["name"]], wall=mm)


def gap(a, b, mm):
    return one([a, b], "clearance", [a["name"], b["name"]], gap=mm)


class WallTest(unittest.TestCase):
    def setUp(self):
        self.box = part("Body", cq.Workplane("XY").box(40, 30, 20).faces(">Z").shell(-2).val())

    def test_a_2_mm_wall_fails_3_and_reports_2(self):
        r = wall(self.box, 3)
        self.assertEqual(r["status"], "failed")
        self.assertAlmostEqual(r["measured"], 2.0, places=2)
        self.assertEqual(len(r["at"]), 3)

    def test_a_2_mm_wall_passes_2(self):
        self.assertEqual(wall(self.box, 2)["status"], "passed")


class ClearanceTest(unittest.TestCase):
    def test_parts_that_stand_apart_are_measured_exactly(self):
        r = gap(part("A", box(10, 10, 10)), part("B", box(10, 10, 10, (10.4, 0, 0))), 0.5)
        self.assertEqual((r["status"], r["measured"]), ("failed", 0.4))

    def test_a_pin_in_a_hole(self):
        plate = part("Plate", cq.Workplane("XY").box(40, 40, 10).faces(">Z").workplane().hole(10.6).val())
        pin = part("Pin", cq.Workplane("XY").circle(5).extrude(30, both=True).val())
        self.assertAlmostEqual(gap(pin, plate, 0.3)["measured"], 0.3, places=2)
        self.assertEqual(gap(pin, plate, 0.3)["status"], "passed")
        self.assertEqual(gap(pin, plate, 0.4)["status"], "failed")

    def test_a_lid_that_rests_on_its_box_is_measured_at_the_sides(self):
        body = part("Body", cq.Workplane("XY").box(40, 30, 20).faces(">Z").shell(-2).val())   # 36 x 26 inside, top at z = 10
        for side, status in ((0.3, "passed"), (0.1, "failed")):
            lip = box(36 - 2 * side, 26 - 2 * side, 4, (0, 0, 8))
            lid = part("Lid", cq.Workplane("XY").add(box(40, 30, 2, (0, 0, 11))).union(cq.Workplane("XY").add(lip)).val())
            r = gap(lid, body, 0.3)
            self.assertEqual(r["status"], status, r)
            self.assertAlmostEqual(r["measured"], side, places=2)

    def test_overlap_and_plain_contact_fail(self):
        r = gap(part("A", box(10, 10, 10)), part("B", box(10, 10, 10, (9, 0, 0))), 0.3)
        self.assertEqual(r["status"], "failed")
        self.assertIn("overlap by 100.00", r["message"])
        r = gap(part("A", box(10, 10, 10)), part("B", box(10, 10, 10, (10, 0, 0))), 0.3)
        self.assertEqual((r["status"], r["measured"]), ("failed", 0.0))


class SizeAndMassTest(unittest.TestCase):
    def test_size(self):
        p = [part("A", box(80, 40, 25))]
        self.assertEqual(one(p, "size", ["A"], x=80, y=None, z=25, max=None, tol=0.1)["status"], "passed")
        r = one(p, "size", ["A"], x=81, y=None, z=None, max=None, tol=0.1)
        self.assertEqual((r["status"], r["measured"]), ("failed", [80.0, 40.0, 25.0]))
        self.assertEqual(one(p, "size", ["A"], x=None, y=None, z=None, max=(180, 180, 20), tol=0.1)["status"], "failed")

    def test_mass(self):
        p = [part("A", box(10, 10, 10))]   # 1 cm3
        r = one(p, "mass", ["A"], max=1.0, min=None, density=1.24)
        self.assertEqual((r["status"], r["measured"]), ("failed", 1.24))

    def test_a_wrong_check_is_reported_and_does_not_hide_the_others(self):
        parts = [part("A", box(10, 10, 10))]
        declared = [dict(kind="min_wall", parts=["Nope"], values=dict(wall=1), file="m", line=1),
                    dict(kind="min_wall", parts=["A"], values=dict(wall="thick"), file="m", line=2),
                    dict(kind="min_wall", parts=["A"], values=dict(wall=2), file="m", line=3)]
        self.assertEqual([r["status"] for r in checks.evaluate(parts, declared)], ["invalid", "invalid", "passed"])


class ProjectTest(unittest.TestCase):
    def project(self, code):
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        root = Path(d.name)
        (root / "model.py").write_text(HEAD + code, encoding="utf-8")
        return root

    def test_the_build_works_and_only_counts_a_check_that_fails(self):
        root = self.project('add_part("A", cq.Workplane().box(10, 10, 2))\ncheck.min_wall("A", 3)\ncheck.min_wall("A", None)\n')
        res = build.run_build(root)
        self.assertEqual((res["status"], res["checks"]), ("ok", 2))
        got = checks.run(root)
        self.assertEqual((got["passed"], got["failed"], got["invalid"]), (0, 1, 1))
        self.assertEqual((got["checks"][0]["file"], got["checks"][0]["line"]), ("model.py", 4))
        self.assertEqual(json.loads((root / ".soma" / "checks.json").read_text(encoding="utf-8")), got)
        self.assertIn("line 4, check.min_wall(A)", checks.failures_text(got))

    def test_a_model_without_checks_says_nothing_about_them(self):
        self.assertNotIn("checks", build.run_build(self.project('add_part("A", cq.Workplane().box(10, 10, 2))\n')))


if __name__ == "__main__":
    unittest.main()
