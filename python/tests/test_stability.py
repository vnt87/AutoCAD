"""`soma analyze stability` against values worked out by hand. Run: python -m unittest discover -s python/tests"""
import json
import math
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import cadquery as cq

from soma import stability

MODELS = Path(__file__).parent / "models"


def part(shape, name="Block", role="part"):
    return dict(name=name, step_name=name, role=role, shape=shape.val())


def block(x, y, z, at=(0, 0, 0)):
    return cq.Workplane("XY").box(x, y, z, centered=(True, True, False)).translate(at)


class StabilityTest(unittest.TestCase):
    def test_a_block_tips_where_the_hand_calculation_says(self):
        r = stability.analyse([part(block(40, 80, 100))], density=1.0)
        # over the long edge: half the width against half the height
        self.assertAlmostEqual(r["tilt"], math.degrees(math.atan2(20, 50)), places=2)
        self.assertIn(r["toward"], ("left", "right"))
        self.assertEqual(r["status"], "stands")
        self.assertAlmostEqual(r["grams"], 320, places=1)
        # push at the top: m g * 20 mm / 100 mm
        self.assertAlmostEqual(r["push"], 0.320 * 9.81 * 0.2, places=3)
        self.assertEqual(len(r["footprint"]), 4)

    def test_a_thin_column_is_wobbly_and_a_far_overhang_falls(self):
        self.assertEqual(stability.analyse([part(block(10, 10, 200))])["status"], "wobbly")
        arm = block(20, 20, 60).union(block(120, 20, 10, (50, 0, 60)))
        r = stability.analyse([part(arm)])
        self.assertEqual((r["status"], r["toward"], r["push"]), ("falls", "right", 0.0))
        self.assertLess(r["tilt"], 0)

    def test_a_load_moves_the_center_of_mass(self):
        p = [part(block(60, 60, 20))]
        free = stability.analyse(p)
        hung = stability.analyse(p, loads=[stability.parse_load("0.5@0,-40,60")])
        self.assertEqual((free["status"], hung["status"], hung["toward"]), ("stands", "falls", "front"))
        self.assertAlmostEqual(hung["grams"] - hung["own_grams"], 500, places=1)

    def test_a_ball_and_a_lying_pipe_have_nothing_to_stand_on(self):
        for s in (cq.Workplane("XY").sphere(20), cq.Workplane("XZ").circle(10).extrude(80)):
            r = stability.analyse([part(s)])
            self.assertLess(r["tilt"], 6)          # only the tolerance to the floor
            self.assertNotEqual(r["status"], "stands")

    def test_references_do_not_count_and_hardware_is_steel(self):
        parts = [part(block(40, 40, 40)), part(block(400, 10, 400, (0, 30, -50)), "Wall", "reference"),
                 part(block(10, 10, 10, (0, 0, 40)), "Screw", "hardware")]
        r = stability.analyse(parts)
        self.assertAlmostEqual(r["grams"], 64 * 1.24 + 1 * 7.85, places=1)
        self.assertEqual(r["floor"], 0)
        with self.assertRaises(stability.StabilityError):
            stability.analyse([parts[1]])

    def test_a_wrong_load_is_explained(self):
        for bad in ("1", "x@1,2,3", "1@1,2", "-1@0,0,0", "nan@0,0,0"):
            with self.assertRaises(stability.StabilityError, msg=bad):
                stability.parse_load(bad)

    def test_the_command_on_the_reference_models(self):
        want = {"phone_stand": "stands", "rolling_toy": "stands", "bookshelf": "stands"}
        for name, status in want.items():
            with tempfile.TemporaryDirectory() as d:
                shutil.copy(MODELS / f"{name}.py", Path(d) / "model.py")
                r = subprocess.run([sys.executable, "-m", "soma", "analyze", "stability", "--json", "--project", d],
                                   capture_output=True, text=True, encoding="utf-8")
                self.assertEqual(r.returncode, 0, r.stderr)
                res = json.loads(r.stdout.strip().splitlines()[-1])
                self.assertEqual(res["status"], status, (name, res["message"]))
                self.assertEqual(json.loads((Path(d) / ".soma" / "stability.json").read_text(encoding="utf-8")), res)


if __name__ == "__main__":
    unittest.main()
