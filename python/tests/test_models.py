"""The five reference models of ROADMAP-2.0 through the whole way: build, their own checks, the plate for a printer.
Run: python -m unittest discover -s python/tests   (needs CadQuery)"""
import json
import shutil
import tempfile
import unittest
from pathlib import Path

from soma import build, checks, printprep

MODELS = Path(__file__).parent / "models"


class ReferenceModelTest(unittest.TestCase):
    def way(self, name, parts, issues=()):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            shutil.copy(MODELS / f"{name}.py", root / "model.py")
            res = build.run_build(root)
            self.assertEqual(res["status"], "ok", res.get("error"))
            self.assertEqual(res["warnings"], [])
            self.assertEqual(len(res["parts"]), parts)
            got = checks.run(root)
            self.assertEqual((got["failed"], got["invalid"]), (0, 0), checks.failures_text(got))
            self.assertEqual(got["passed"], res["checks"])
            rep = printprep.run(root, printprep.PRINTERS["a1"], root / "plate")
            self.assertEqual(json.loads((root / "plate" / "print.json").read_text(encoding="utf-8")), rep)
            for i in rep["issues"]:   # every finding has a place on the plate, so the bed view can mark it
                x, y, z = i["on_plate"]
                self.assertTrue(z >= 0 and (not rep["ok"] or 0 <= x <= 256 and 0 <= y <= 256), i)
            self.assertEqual(sorted({i["code"] for i in rep["issues"]}), sorted(issues), rep["issues"])
            return rep

    def test_box_with_lid(self):
        self.way("box_with_lid", 2)

    def test_wall_hook(self):
        rep = self.way("wall_hook", 3)
        self.assertEqual([p["name"] for p in rep["parts"]], ["Hook"])   # the screws are bought

    def test_bookshelf_is_too_big_for_a_printer(self):
        self.assertFalse(self.way("bookshelf", 6, ["too_big"])["ok"])

    def test_rolling_toy(self):
        self.way("rolling_toy", 10, ["overhang", "small_contact", "tall"])   # the thin axles, standing or lying

    def test_phone_stand(self):
        self.way("phone_stand", 1)


if __name__ == "__main__":
    unittest.main()
