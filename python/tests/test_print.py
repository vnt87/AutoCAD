"""Print preparation (soma/printprep.py, soma/printcheck.py): turning parts flat, the plate layout, the 3MF, and the checks
with shapes whose answers are known. Run: python -m unittest discover -s python/tests   (needs CadQuery)"""
import json
import re
import tempfile
import unittest
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import cadquery as cq
import numpy as np

from soma import meshexport, printcheck, printprep

PRINTER = printprep.A1_MINI


def part(name, shape):
    return dict(name=name, bodies=meshexport.body_meshes(cq.Workplane("XY").add(shape).val() if hasattr(shape, "val") else shape, name))


def box(x, y, z):
    return cq.Workplane("XY").box(x, y, z).val()


def codes(placed, name=None):
    return sorted(i["code"] for it in placed for i in it["issues"] if name in (None, it["name"]))


class OrientTest(unittest.TestCase):
    def test_a_plate_standing_on_its_edge_is_laid_down(self):
        (it,) = printprep.prepare([part("Plate", box(40, 4, 30))], PRINTER)
        self.assertTrue(it["turned"])
        self.assertAlmostEqual(float(it["size"][2]), 4.0, places=2)  # the 4 mm side is the height now
        self.assertEqual(sorted(round(float(v)) for v in it["size"][:2]), [30, 40])

    def test_a_part_that_already_lies_flat_stays_as_modelled(self):
        (it,) = printprep.prepare([part("Plate", box(40, 30, 4))], PRINTER)
        self.assertFalse(it["turned"])
        self.assertAlmostEqual(float(it["size"][2]), 4.0, places=2)

    def test_keeping_the_orientation_leaves_a_standing_plate_standing(self):
        (it,) = printprep.prepare([part("Plate", box(40, 4, 30))], PRINTER, auto_orient=False)
        self.assertFalse(it["turned"])
        self.assertAlmostEqual(float(it["size"][2]), 30.0, places=2)

    def test_a_mushroom_goes_cap_down(self):
        m = cq.Workplane("XY").circle(3).extrude(20).faces(">Z").workplane().circle(18).extrude(4).val()
        (it,) = printprep.prepare([part("Mushroom", m)], PRINTER)
        self.assertTrue(it["turned"])
        self.assertAlmostEqual(float(it["size"][2]), 24.0, places=1)
        self.assertNotIn("overhang", codes([it]))   # cap down needs no support


class LayoutTest(unittest.TestCase):
    def test_parts_sit_on_the_bed_apart_from_each_other(self):
        placed = printprep.prepare([part(f"Cube {i}", box(40, 40, 40)) for i in range(6)], PRINTER)
        boxes = []
        for it in placed:
            pts = np.concatenate([b["positions"] for b in it["moved"]])
            lo, hi = pts.min(axis=0), pts.max(axis=0)
            self.assertAlmostEqual(float(lo[2]), 0.0, places=4)       # on the bed
            self.assertTrue(it["fits"], it["name"])
            self.assertTrue((lo[:2] >= 0).all() and (hi[:2] <= 180).all())
            boxes.append((lo, hi))
        for i, (a0, a1) in enumerate(boxes):
            for b0, b1 in boxes[i + 1:]:
                apart = (a1[0] <= b0[0]) or (b1[0] <= a0[0]) or (a1[1] <= b0[1]) or (b1[1] <= a0[1])
                self.assertTrue(apart, "two parts overlap on the plate")

    def test_too_many_parts_are_reported_instead_of_crammed(self):
        placed = printprep.prepare([part(f"Cube {i}", box(40, 40, 40)) for i in range(20)], PRINTER)
        rep = printprep.report(placed, PRINTER, [])
        self.assertFalse(all(it["fits"] for it in placed))
        self.assertIn("one_plate", [i["code"] for i in rep["issues"]])

    def test_a_long_part_is_turned_about_z_when_that_makes_it_fit(self):
        bed = dict(PRINTER, bed=[100.0, 180.0, 180.0])
        (it,) = printprep.prepare([part("Rail", box(150, 20, 10))], bed)
        self.assertTrue(it["turned"])
        self.assertTrue(it["fits"])


class CheckTest(unittest.TestCase):
    def check(self, shape, printer=PRINTER):
        return codes(printprep.prepare([part("P", shape)], printer))

    def test_a_solid_cube_raises_nothing(self):
        self.assertEqual(self.check(box(20, 20, 20)), [])

    def test_a_part_longer_than_the_bed_does_not_fit(self):
        self.assertIn("too_big", self.check(box(200, 10, 5)))

    def test_a_thin_foil_is_an_error(self):
        c = self.check(box(30, 30, 0.3))
        self.assertIn("thin_wall", c)
        self.assertIn("tiny", c)

    def test_wall_thickness_is_estimated_close_to_the_real_wall(self):
        for wall in (0.6, 1.5):
            shell = cq.Workplane("XY").box(30, 30, 30).faces(">Z").shell(-wall).val()
            (it,) = printprep.prepare([part("Cup", shell)], PRINTER, auto_orient=False)
            pts, tris, _ = printprep._stack(it["moved"])
            thick, _ = printcheck.wall_thickness(pts, tris)
            self.assertAlmostEqual(float(np.percentile(thick, 5)), wall, delta=0.1 * wall + 0.05, msg=f"wall {wall}")

    def test_a_thin_cup_wall_is_flagged_by_how_thin_it_is(self):
        thin = cq.Workplane("XY").box(30, 30, 30).faces(">Z").shell(-0.6).val()
        sturdy = cq.Workplane("XY").box(30, 30, 30).faces(">Z").shell(-2.0).val()
        paper = cq.Workplane("XY").box(30, 30, 30).faces(">Z").shell(-0.3).val()
        self.assertIn("thin_wall", self.check(thin))
        self.assertNotIn("thin_wall", self.check(sturdy))
        placed = printprep.prepare([part("Paper", paper)], PRINTER)
        self.assertEqual([i["severity"] for it in placed for i in it["issues"] if i["code"] == "thin_wall"], ["error"])

    def test_a_sphere_overhangs_and_barely_touches_the_bed(self):
        c = self.check(cq.Workplane("XY").sphere(15).val())
        self.assertIn("overhang", c)
        self.assertIn("small_contact", c)

    def test_the_spot_of_a_thin_wall_is_in_the_models_own_coordinates(self):
        # a plate 40 x 30 x 0.3 modelled standing on its long edge: it is turned flat, the report must point at the
        # model as it was modelled (y between -15 and 15 after the box's own centering, not the plate's coordinates)
        (it,) = printprep.prepare([part("Foil", box(40, 0.3, 30))], PRINTER)
        issue = next(i for i in it["issues"] if i["code"] == "thin_wall")
        x, y, z = issue["at"]
        self.assertLessEqual(abs(x), 20.01)
        self.assertLessEqual(abs(y), 0.16)   # on a face of the 0.3 mm wall
        self.assertLessEqual(abs(z), 15.01)


class SupportAndStabilityTest(unittest.TestCase):
    TEE = (cq.Workplane("XY").box(8, 20, 30, centered=(True, True, False))
           .union(cq.Workplane("XY").box(60, 20, 4, centered=(True, True, False)).translate((0, 0, 30))).val())

    def test_a_tee_is_turned_so_that_it_needs_no_support(self):
        (it,) = printprep.prepare([part("Tee", self.TEE)], PRINTER)
        self.assertTrue(it["turned"])
        pts, tris, _ = printprep._stack(it["moved"])
        self.assertLess(printcheck.support_volume(pts, tris), 1.0)

    def test_a_tee_left_standing_gets_a_bridge_and_a_tall_note_but_no_overhang(self):
        (it,) = printprep.prepare([part("Tee", self.TEE)], PRINTER, auto_orient=False)
        found = codes([it])
        self.assertIn("bridge", found)
        self.assertIn("tall", found)
        self.assertNotIn("overhang", found)

    def test_a_narrow_ceiling_is_not_worth_a_note(self):
        m = cq.Workplane("XY").box(30, 30, 20).cut(cq.Workplane("XY").box(8, 40, 8)).val()
        (it,) = printprep.prepare([part("Tunnel", m)], PRINTER, auto_orient=False)
        self.assertNotIn("bridge", codes([it]))

    def test_a_thin_pillar_is_laid_down(self):
        (it,) = printprep.prepare([part("Pillar", box(8, 8, 60))], PRINTER)
        self.assertTrue(it["turned"])
        self.assertAlmostEqual(float(it["size"][2]), 8.0, places=2)

    def test_a_stepped_shaft_stays_standing_because_lying_down_needs_support(self):
        shaft = cq.Workplane("XY").circle(8).extrude(30).faces(">Z").workplane().circle(5).extrude(25).val()
        (it,) = printprep.prepare([part("Shaft", shaft)], PRINTER)
        self.assertFalse(it["turned"])
        self.assertEqual(codes([it]), [])

    def test_the_weight_is_between_the_walls_and_the_solid(self):
        rep = printprep.report(printprep.prepare([part("Cube", box(20, 20, 20))], PRINTER), PRINTER, [])
        self.assertGreater(rep["grams"], 2.0)
        self.assertLess(rep["grams"], 8000 * printcheck.PLA_DENSITY)
        self.assertEqual(rep["grams"], rep["parts"][0]["grams"])


class ThinRibTest(unittest.TestCase):
    def test_a_thin_rib_on_a_thick_block_is_found(self):
        # a 0.3 mm rib is a few percent of the surface: sampling by area has to catch it
        rib = cq.Workplane("XY").box(30, 30, 10).union(cq.Workplane("XY").box(0.3, 30, 25).translate((0, 0, 17.5))).val()
        (it,) = printprep.prepare([part("Rib", rib)], PRINTER, auto_orient=False)
        self.assertIn("thin_wall", [i["code"] for i in it["issues"]])


class ThreeMfTest(unittest.TestCase):
    def read(self, path):
        with zipfile.ZipFile(path) as z:
            return z.read("3D/3dmodel.model").decode()

    def test_every_part_is_its_own_item_and_lies_on_the_bed(self):
        placed = printprep.prepare([part("A", box(20, 20, 20)), part("B", box(30, 10, 5)), part("C", box(10, 10, 10))], PRINTER)
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "p.3mf"
            printprep.write(path, placed, "test")
            xml = self.read(path)
        self.assertEqual(len(re.findall(r"<item ", xml)), 3)
        zs = [float(z) for z in re.findall(r'z="([-0-9.e]+)"', xml)]
        self.assertAlmostEqual(min(zs), 0.0, places=4)
        self.assertLessEqual(max(zs), 20.0001)
        for name in "ABC":
            self.assertIn(f'name="{name}"', xml)

    def test_the_plain_export_still_makes_one_item(self):
        one = meshexport.body_meshes(box(10, 10, 10), "one")
        two = one + meshexport.body_meshes(box(5, 5, 5), "two")
        with tempfile.TemporaryDirectory() as d:
            meshexport.write_3mf(Path(d) / "a.3mf", one, "part")
            meshexport.write_3mf(Path(d) / "b.3mf", two, "part")
            a, b = self.read(Path(d) / "a.3mf"), self.read(Path(d) / "b.3mf")
        self.assertEqual(re.findall(r"<item [^>]*>", a), ['<item objectid="1"/>'])
        self.assertEqual(re.findall(r"<item [^>]*>", b), ['<item objectid="3"/>'])   # the components object after the two bodies
        self.assertIn("<components>", b)


    def test_colors_are_base_materials_and_leave_the_object_numbers_alone(self):
        red, blue = (1.0, 0.0, 0.0, 1.0), (0.0, 0.2, 1.0)
        parts = [part("A", box(20, 20, 20)), part("B", box(30, 10, 5)), part("C", box(10, 10, 10)), part("D", box(9, 9, 9))]
        for p, color in zip(parts, (red, blue, red, None)):
            if color:
                p["bodies"] = [dict(b, color=color) for b in p["bodies"]]
        with tempfile.TemporaryDirectory() as d:
            printprep.write(Path(d) / "p.3mf", printprep.prepare(parts, PRINTER), "test")
            root = ET.fromstring(self.read(Path(d) / "p.3mf"))
        ns = {"m": "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"}
        (mats,) = root.findall(".//m:basematerials", ns)
        self.assertEqual([b.get("displaycolor") for b in mats], ["#FF0000", "#0033FF"])
        self.assertIs(root.find("m:resources", ns)[0], mats)   # defined before it is used
        objects = root.findall(".//m:object", ns)
        self.assertEqual([(o.get("id"), o.get("pid"), o.get("pindex")) for o in objects],
                         [("1", mats.get("id"), "0"), ("2", mats.get("id"), "1"), ("3", mats.get("id"), "0"), ("4", None, None)])
        self.assertNotIn(mats.get("id"), [o.get("id") for o in objects])

    def test_the_plate_for_the_viewer_has_the_parts_where_the_3mf_has_them(self):
        placed = printprep.prepare([part("Thin", box(30, 0.3, 20)), part("B", box(30, 10, 5))], PRINTER)
        with tempfile.TemporaryDirectory() as d:
            printprep.write_view(Path(d), placed)
            parts = json.loads((Path(d) / "print.map.json").read_text(encoding="utf-8"))["parts"]
            self.assertTrue((Path(d) / "print.glb").read_bytes().startswith(b"glTF"))
        self.assertEqual([p["name"] for p in parts], ["Thin", "B"])
        for p, it in zip(parts, placed):
            for got, want in zip(p["bbox"][0], (*it["xy"], 0)):
                self.assertAlmostEqual(got, float(want), places=2)
        (spot,) = [i["on_plate"] for i in placed[0]["issues"] if i["code"] == "thin_wall"]
        for v, lo, hi in zip(spot, *parts[0]["bbox"]):
            self.assertTrue(lo - 0.02 <= v <= hi + 0.02, (spot, parts[0]["bbox"]))


class PrinterTest(unittest.TestCase):
    def test_a_good_profile_is_accepted(self):
        p, err = printprep.check_printer(dict(name="X", bed=[100, 100, 100], nozzle=0.6))
        self.assertIsNone(err)
        self.assertEqual(p["nozzle"], 0.6)

    def test_a_preset_is_accepted_by_name(self):
        p, err = printprep.check_printer("mk4s")
        self.assertIsNone(err)
        self.assertEqual(p["bed"], [250.0, 210.0, 220.0])

    def test_nonsense_is_refused(self):
        for bad in (dict(bed=[1, 1, 1], nozzle=0.4), dict(bed=[100, 100], nozzle=0.4), dict(bed=[100, 100, 100], nozzle=0),
                    dict(name="x"), "text", dict(bed="abc", nozzle=0.4)):
            self.assertIsNotNone(printprep.check_printer(bad)[1], bad)


if __name__ == "__main__":
    unittest.main()
