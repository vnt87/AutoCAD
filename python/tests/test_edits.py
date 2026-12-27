"""Edits by hand (edits.py): what is drawn on a face is cut or added, survives a change of the model or is reported, never guessed.

Needs CadQuery: python -m unittest discover -s python/tests
"""
import json
import math
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

try:
    import cadquery  # noqa: F401
    from soma import build, edits
except ImportError:
    build = None

BOX = ('import cadquery as cq\nfrom soma import add_part, param\n'
       'L = param(80, "Length", min=20, max=200)\nH = param(20, "Height", min=5, max=60)\n'
       'body = cq.Workplane("XY").box(L, 50, H, centered=(True, True, False))\nadd_part("Body", body)\n')
STEPPED = BOX.replace('add_part("Body", body)', 'if L > 100:\n    body = body.faces(">Z").workplane().rect(30, 50).cutBlind(-5)\nadd_part("Body", body)')


@unittest.skipIf(build is None, "CadQuery is not installed")
class EditsTest(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self._tmp.cleanup)
        self.root = Path(self._tmp.name)
        self.model(BOX)

    def model(self, text):
        (self.root / "model.py").write_text(text, encoding="utf-8")

    def part(self, name="Body"):
        return next(p for p in build.run_model(self.root) if p["name"] == name)["shape"]

    def draft(self, shapes, what="cut", depth=5.0, normal=(0, 0, 1), x=(1, 0, 0), part="Body"):
        """What the viewer sends for a flat face with this direction, with the middle of the face as origin."""
        faces = self.part(part).Faces()
        i = max((k for k, f in enumerate(faces) if f.geomType() == "PLANE" and f.normalAt().dot(cadquery.Vector(*normal)) > 0.999),
                key=lambda k: faces[k].Center().dot(cadquery.Vector(*normal)))
        c = faces[i].BoundingBox().center
        return dict(part=part, what=what, depth=depth, shapes=shapes, plane=dict(origin=[c.x, c.y, c.z], x=list(x), normal=list(normal)), face=dict(index=i))

    def params(self, **v):
        (self.root / "parameters.json").write_text(json.dumps(dict(version=1, values=v)), encoding="utf-8")

    def test_cut_and_add_have_the_volume_of_what_was_drawn(self):
        v0 = self.part().Volume()
        edits.add(self.root, self.draft([dict(kind="circle", at=[10, 5], d=8)]))
        v1 = self.part().Volume()
        self.assertAlmostEqual(v0 - v1, math.pi * 16 * 5, places=3)
        edits.add(self.root, self.draft([dict(kind="rect", at=[-20, 0], size=[10, 6])], what="add", depth=3))
        self.assertAlmostEqual(self.part().Volume() - v1, 180, places=3)
        self.assertAlmostEqual(self.part().BoundingBox().zmax, 23, places=6)
        self.assertEqual([r["ok"] for r in edits.RESULTS], [True, True])

    def test_through_and_an_outline_with_an_arc(self):
        v0 = self.part().Volume()
        half = dict(kind="path", start=[-10, 0], to=[dict(at=[10, 0]), dict(at=[-10, 0], via=[0, 10])])
        edits.add(self.root, self.draft([half], depth=None))
        self.assertAlmostEqual(v0 - self.part().Volume(), math.pi * 100 / 2 * 20, places=2)

    def test_on_a_side_x_is_x(self):
        """The place on the face counts from its middle, along the directions that were sent."""
        edits.add(self.root, self.draft([dict(kind="circle", at=[20, 4], d=6)], normal=(0, -1, 0), depth=10))
        hole = next(f for f in self.part().Faces() if f.geomType() == "CYLINDER")
        c = hole.Center()
        self.assertAlmostEqual(c.x, 20, places=6)
        self.assertAlmostEqual(hole.BoundingBox().center.z, 14, places=6)

    def test_a_hole_survives_a_change_of_the_size(self):
        """The top moves up and the box gets longer: the hole stays in the middle of the face and 5 mm deep."""
        edits.add(self.root, self.draft([dict(kind="circle", at=[0, 0], d=8)]))
        self.params(H=35, L=120)
        s = self.part()
        self.assertAlmostEqual(120 * 50 * 35 - s.Volume(), math.pi * 16 * 5, places=3)
        self.assertAlmostEqual(max(v.Z for v in s.Vertices() if abs(v.X) < 5 and abs(v.Y) < 5), 35, places=6)

    def test_a_face_that_is_gone_is_reported_and_the_model_still_builds(self):
        self.model(STEPPED)
        edits.add(self.root, self.draft([dict(kind="circle", at=[0, 0], d=8)]))
        self.params(L=120)  # the top is two strips and a floor now: nobody can say which one was meant
        res = build.run_build(self.root)
        self.assertEqual(res["status"], "ok")
        self.assertFalse(res["edits"][0]["ok"])
        self.assertTrue(any("Edit by hand 1" in w and "left out" in w for w in res["warnings"]), res["warnings"])
        self.assertAlmostEqual(self.part().Volume(), 120 * 50 * 20 - 30 * 50 * 5, places=3)
        self.params(L=80)
        self.assertTrue(build.run_build(self.root)["edits"][0]["ok"])

    def test_a_face_shown_as_a_mesh_a_little_off_keeps_the_typed_numbers(self):
        d = self.draft([dict(kind="rect", at=[12, 0], size=[4, 4])])
        d["plane"]["origin"][0] += 0.003
        self.assertEqual(edits.add(self.root, d)["shapes"][0]["at"], [12.0, 0.0])
        d = self.draft([dict(kind="rect", at=[-20, 0], size=[4, 4])])
        d["plane"]["origin"][0] += 10  # a real other origin is taken into account
        self.assertAlmostEqual(edits.add(self.root, d)["shapes"][0]["at"][0], -10, places=4)

    def test_what_makes_no_sense_is_refused_and_not_written(self):
        cross = dict(kind="path", start=[0, 0], to=[dict(at=[10, 10]), dict(at=[10, 0]), dict(at=[0, 10])])
        for draft, words in (
            (self.draft([dict(kind="circle", at=[500, 0], d=8)]), "does not reach"),
            (self.draft([dict(kind="circle", at=[500, 0], d=8)], what="add"), "does not touch"),
            (self.draft([dict(kind="rect", at=[0, 0], size=[500, 500])], depth=None), "nothing of the part"),
            (self.draft([cross]), "crosses itself"),
            (self.draft([dict(kind="circle", at=[0, 0], d=0)]), "diameter"),
            (self.draft([dict(kind="circle", at=[0, float("nan")], d=4)]), "out of range"),
            (self.draft([dict(kind="circle", at=[0, 0], d=4)], what="add", depth=None), "stand out"),
            (dict(self.draft([dict(kind="circle", at=[0, 0], d=4)]), part="Nope"), "no part"),
            ([], "object"),
        ):
            with self.assertRaises(edits.EditError) as e:
                edits.add(self.root, draft)
            self.assertIn(words, str(e.exception))
        self.assertFalse((self.root / "edits.json").exists())

    def test_a_broken_file_is_reported_and_never_overwritten(self):
        f = self.root / "edits.json"
        f.write_text("{ oops", encoding="utf-8")
        self.assertIn("cannot be read", build.run_build(self.root)["warnings"][0])
        with self.assertRaises(edits.EditError):
            edits.add(self.root, self.draft([dict(kind="circle", at=[0, 0], d=8)]))
        self.assertEqual(f.read_text(encoding="utf-8"), "{ oops")
        f.write_text('{"edits": [{"id": 7, "part": "Body", "what": "melt"}, 5]}', encoding="utf-8")
        res = build.run_build(self.root)
        self.assertEqual((res["status"], [r["ok"] for r in res["edits"]]), ("ok", [False, False]))

    def test_off_and_remove(self):
        v0 = self.part().Volume()
        for d in (8, 4):
            edits.add(self.root, self.draft([dict(kind="circle", at=[d, 0], d=d)], depth=None))
        data = json.loads((self.root / "edits.json").read_text(encoding="utf-8"))
        data["edits"][1]["off"] = True
        (self.root / "edits.json").write_text(json.dumps(data), encoding="utf-8")
        edits.remove(self.root, 1)
        self.assertAlmostEqual(self.part().Volume(), v0, places=6)
        self.assertEqual([(r["id"], r["off"]) for r in edits.RESULTS], [(2, True)])
        with self.assertRaises(edits.EditError):
            edits.remove(self.root, 1)

    def test_a_script_without_edits_has_none_of_this(self):
        self.assertNotIn("edits", build.run_build(self.root))

    def test_the_code_for_the_agent_makes_the_same_part(self):
        half = dict(kind="path", start=[-10, 0], to=[dict(at=[10, 0]), dict(at=[-10, 0], via=[0, 10])])
        edits.add(self.root, self.draft([half, dict(kind="circle", at=[25, 0], d=5.5)], depth=None))
        edits.add(self.root, self.draft([dict(kind="rect", at=[3, 1], size=[10, 6])], what="add", depth=3, normal=(1, 0, 0), x=(0, 1, 0)))
        wanted = self.part().Volume()
        ns = {"cq": cadquery, "part": cadquery.Workplane("XY").box(80, 50, 20, centered=(True, True, False))}
        exec(edits.code(self.root), ns)  # noqa: S102 - our own text
        self.assertAlmostEqual(ns["part"].val().Volume(), wanted, places=3)
        self.assertAlmostEqual(self.part().Volume(), wanted, places=6)  # code() leaves the edits switched on

    def test_a_component_brings_its_own_edits(self):
        edits.add(self.root, self.draft([dict(kind="circle", at=[0, 0], d=8)], depth=None))
        with tempfile.TemporaryDirectory() as tmp:
            outer = Path(tmp)
            inner = outer / "components" / "block"
            inner.mkdir(parents=True)
            for f in ("model.py", "edits.json"):
                (inner / f).write_text((self.root / f).read_text(encoding="utf-8"), encoding="utf-8")
            (outer / "model.py").write_text('from soma import add_part, component\nadd_part("Block", component("block"))\n', encoding="utf-8")
            v = build.run_model(outer)[0]["shape"].Volume()
        self.assertAlmostEqual(v, 80 * 50 * 20 - math.pi * 16 * 20, places=2)

    def test_command_line(self):
        def soma(*args, text=None):
            return subprocess.run([sys.executable, "-m", "soma", "edits", *args, "--project", str(self.root)], input=text, capture_output=True, text=True, encoding="utf-8")
        r = soma("add", "-", "--json", text=json.dumps(self.draft([dict(kind="circle", at=[0, 0], d=8)])))
        self.assertEqual((r.returncode, json.loads(r.stdout)["id"]), (0, 1), r.stderr)
        self.assertIn("1: circle 8 mm, 5 mm cut into Body", soma().stdout)
        bad = soma("add", "-", text=json.dumps(self.draft([dict(kind="circle", at=[900, 0], d=8)])))
        self.assertEqual(bad.returncode, 1)
        self.assertIn("does not reach the part", bad.stderr)
        self.assertEqual(soma("remove", "1").returncode, 0)
        self.assertIn("no edits by hand", soma("list").stdout)


if __name__ == "__main__":
    unittest.main()
