"""Scenes with physics: who moves with whom, the model for MuJoCo, and the motion against what the formulas say.
Run: python -m unittest discover -s python/tests"""
import json
import math
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import cadquery as cq
import numpy as np

from soma import anim, scene
from soma.scene import Scene

MODELS = Path(__file__).parent / "models"
try:
    import mujoco  # noqa: F401
    HAS_MUJOCO = True
except ImportError:           # Intel Macs
    HAS_MUJOCO = False
needs_mujoco = unittest.skipUnless(HAS_MUJOCO, "mujoco-core is not installed")



def part(shape, name, role="part"):
    return dict(name=name, step_name=name, role=role, shape=shape.val(), color=(0.5, 0.5, 0.5, 1), group=(), fastener=None)


def box(x, y, z, at=(0, 0, 0)):
    return cq.Workplane("XY").box(x, y, z).translate(at)


class Base(unittest.TestCase):
    def model(self, *parts):
        from soma import animrun
        anim._PARTS = animrun._parts_info(list(parts))
        scene.SCENES.clear()
        self.parts = list(parts)

    def tearDown(self):
        anim._PARTS = None
        scene.SCENES.clear()

    def sim(self, s):
        self.data = scene.build(s, self.parts)
        return scene.Sim(self.data)


class BuildTest(Base):
    def test_what_touches_moves_as_one_and_joints_hang_on_what_they_touch(self):
        self.model(part(box(60, 40, 10), "Body"), part(box(10, 10, 10, (0, 0, 10)), "Knob"), part(box(20, 20, 20, (200, 0, 5)), "Other"),
                   part(box(40, 2, 30, (0, 21, 5)), "Flap"), part(box(500, 500, 1, (0, 0, -5.5)), "Table", "reference"))
        s = Scene("A")
        flap = s.hinge("Flap", (0, 20, -5), (1, 20, -5), limits=(-10, 90))
        d = scene.build(s, self.parts)
        self.assertEqual([(b["name"], b["parts"], b["root"]) for b in d["bodies"]],
                         [("Body", ["Body", "Knob"], 1), ("Flap", ["Flap"], 1), ("Other", ["Other"], 3)])
        self.assertEqual(d["joints"][0]["id"], 1)              # 0 is the free joint of the body
        self.assertAlmostEqual(d["joints"][0]["limits"][1], math.pi / 2)
        self.assertAlmostEqual(d["bodies"][0]["mass"], (24000 + 1000) * 1.24e-6, places=8)
        self.assertEqual(d["floor"], -10)
        self.assertEqual(flap.name, "Flap")

    def test_loose_join_and_fixed(self):
        self.model(part(box(60, 40, 10), "Box"), part(box(60, 40, 4, (0, 0, 7)), "Lid"), part(box(10, 10, 10, (0, 100, 0)), "Far"))
        s = Scene("A")
        s.loose("Lid")
        s.join(["Box", "Far"])
        s.fixed("Far")
        d = scene.build(s, self.parts)
        self.assertEqual([(b["parts"], b["fixed"]) for b in d["bodies"]], [(["Box", "Far"], True), (["Lid"], False)])

    def test_simple_bodies_stand_for_simple_shapes(self):
        ring = cq.Workplane("XY").circle(20).circle(15).extrude(5)
        cases = [(box(30, 20, 10).rotate((0, 0, 0), (1, 2, 3), 40), ["box"]), (cq.Workplane("XY").circle(16).circle(3).extrude(8), ["rod"]),
                 (cq.Workplane("XY").sphere(8), ["ball"]), (cq.Workplane("XY").polygon(3, 30).extrude(10), ["mesh"])]
        for w, want in cases:
            shapes, filled = scene._collision(w.val(), {})
            self.assertEqual(([g["t"] for g in shapes], filled), (want, False))
        shapes, filled = scene._collision(ring.val(), {})
        self.assertGreater(len(shapes), 4)
        self.assertFalse(filled)
        # nobody fills the hole: the middle is outside of every piece
        from scipy.spatial import Delaunay
        self.assertFalse(any(Delaunay(np.array(g["p"])).find_simplex([0, 0, 2.5]) >= 0 for g in shapes))

    def test_a_hollow_box_is_cut_exactly(self):
        w = box(80, 50, 30).cut(box(76, 46, 30, (0, 0, 2)))
        shapes, _ = scene._collision(w.val(), {})
        self.assertLessEqual(len(shapes), 6)
        self.assertAlmostEqual(sum(scene._hull(np.array(g["p"]))[1] for g in shapes) / w.val().Volume(), 1, delta=1e-3)

    def test_mistakes_are_explained(self):
        self.model(part(box(10, 10, 10), "Body"), part(box(10, 10, 10, (10, 0, 0)), "Arm"))
        s = Scene("A")
        arm = s.hinge("Arm", (5, 0, 0), (5, 1, 0))
        for f, text in [(lambda: s.hinge("Arm", (0, 0, 0), (0, 0, 1)), "two joints"), (lambda: s.fixed("Wall"), "does not exist"),
                        (lambda: s.fixed("W*"), "matches no part"), (lambda: s.hinge("Body", (0, 0, 0), (0, 0, 0)), "length 0"),
                        (lambda: s.action("Go"), "needs effects"), (lambda: s.expect("Go", moved="Body", min=1), "no action"),
                        (lambda: s.expect(moved="Body"), "min= or max="), (lambda: s.gear(arm, arm, ratio=1), "two joints"),
                        (lambda: s.prop("P", (0, 0, 0), 1), "one of box"), (lambda: s.material("Body", "Cheese"), "not known"),
                        (lambda: s.hinge("Body", (0, 0, 0), (0, 0, 1), limits=(5, 1)), "smaller"), (lambda: Scene("A"), "two scenes")]:
            with self.assertRaisesRegex((ValueError, RuntimeError), text):
                f()


@needs_mujoco
class MotionTest(Base):
    def test_a_dropped_cube_comes_to_rest(self):
        for size in (5, 50, 1000):
            self.model(part(box(size, size, size), "Cube"))
            s = Scene("A")
            s.floor(z=-size)                 # half its size above the floor
            sim = self.sim(s)
            sim.run(3)
            self.assertAlmostEqual(sim.place(1)[2], -size / 2, delta=max(0.03, size * 0.002), msg=str(size))
            self.assertLess(float(np.abs(sim.d.qvel).max()), 0.01)

    def test_a_pendulum_swings_as_calculated(self):
        self.model(part(box(10, 10, 200, (0, 0, -100)), "Rod"), part(box(20, 20, 10, (0, 0, 5)), "Mount"))
        s = Scene("A")
        s.fixed("Mount")
        s.floor(on=False)
        s.hinge("Rod", (0, 0, 0), (0, 1, 0), friction=0)
        sim = self.sim(s)
        sim.d.qpos[0] = math.radians(5)
        times, last = [], [sim.d.qpos[0]]

        def look(x):
            q = float(x.d.qpos[0])
            if last[0] > 0 >= q:
                times.append(x.d.time - x.m.opt.timestep * q / (q - last[0]))
            last[0] = q

        sim.run(8, look)
        period = (times[-1] - times[0]) / (len(times) - 1)
        inertia = (0.2 ** 2 + 0.01 ** 2) / 12 + 0.1 ** 2
        theory = 2 * math.pi * math.sqrt(inertia / (scene.G * 0.1)) * (1 + math.radians(5) ** 2 / 16)
        self.assertAlmostEqual(period / theory, 1, delta=0.005)

    def test_a_block_tips_at_its_angle_and_slides_at_its_friction(self):
        # 20 wide, 60 high: tips at atan(20 / 60) = 18.4 degrees when it does not slide before
        def run(friction, degrees):
            self.model(part(box(20, 20, 60), "Block"))
            s = Scene("A")
            s.floor(friction=friction)
            s.action("Tilt", s.tilt(degrees))
            return scene.measure(scene.build(s, self.parts), "Tilt", 3.0)["bodies"][1]
        self.assertLess(run(0.9, 16.5)[1], 3)
        self.assertGreater(run(0.9, 20.5)[1], 60)
        self.assertLess(run(0.2, 10)[0], 5)              # atan 0.2 = 11.3
        self.assertGreater(run(0.2, 13)[0], 50)

    def test_joints_move_as_told_and_gears_keep_their_ratio(self):
        disc = lambda r, x: cq.Workplane("XZ").circle(r).circle(2).extrude(5).translate((x, 2.5, 0))  # noqa: E731
        self.model(part(box(100, 4, 60, (15, 6, 0)), "Plate"), part(disc(10, 0), "Small"), part(disc(20, 30), "Big"),
                   part(box(10, 2, 10, (-25, 3, 0)), "Slide"))
        s = Scene("A")
        s.fixed("Plate")
        small = s.hinge("Small", (0, 0, 0), (0, 1, 0))
        big = s.hinge("Big", (30, 1, 0), (30, 0, 0))      # the other way round: the gear still turns against the small one
        slide = s.slider("Slide", (0, 0, 1), limits=(-5, 15))
        s.gear(small, big, teeth=(10, 20))
        s.action("Drive", small.turn(60))
        s.action("Up", slide.to(12, seconds=0.5))
        s.action("Far", slide.to(40, seconds=0.5))
        s.action("Drop", slide.to(0), slide.stop())
        data = scene.build(s, self.parts)
        r = scene.measure(data, "Drive", 2.0)["joints"]
        self.assertAlmostEqual(r[0], 360 * (2 - scene.SPIN_UP / 2), delta=15)
        self.assertAlmostEqual(r[1] / r[0], 0.5, delta=0.005)       # both axes point against each other
        # it fell onto its lower limit while settling, and goes to 12 from the position in the model
        self.assertAlmostEqual(scene.measure(data, "Up", 1.5)["joints"][2], 17, delta=0.7)
        self.assertAlmostEqual(scene.measure(data, "Far", 1.5)["joints"][2], 20, delta=1.0)
        self.assertAlmostEqual(scene.measure(data, "Drop", 1.5)["joints"][2], 0, delta=0.3)

    def test_a_push_a_weight_and_a_prop(self):
        self.model(part(box(100, 100, 20), "Plate"))
        s = Scene("A")
        s.floor(friction=0.0)
        s.action("Push", s.push("Plate", (0.5, 0, 0), seconds=0.4))
        s.action("Load", s.hang("Plate", 5, (49, 0, 10)))
        ball = s.prop("Ball", (0, 0, 40), 0.1, ball=20)
        s.action("Put", ball.place())
        data = scene.build(s, self.parts)
        m = 0.1 * 0.1 * 0.02 * 1240
        v = 0.5 * 0.4 / m
        r = scene.measure(data, "Push", 1.4)
        self.assertAlmostEqual(r["bodies"][1][0], v * (0.2 + 1.0) * 1000, delta=v * 25)
        self.assertLess(r["bodies"][2][0], 0.01)          # the ball is not there yet: it waits
        self.assertLess(scene.measure(data, "Load", 1.0)["bodies"][1][1], 1)     # inside the edge: it does not tip
        self.assertAlmostEqual(scene.measure(data, "Put", 0.6)["bodies"][2][0], 20, delta=1.0)   # from 30 above to lying on it

    def test_the_toy_rolls_and_the_file_says_so(self):
        with tempfile.TemporaryDirectory() as t:
            root = Path(t)
            shutil.copy(MODELS / "rolling_toy.py", root / "model.py")
            (root / "scenes").mkdir()
            from soma import build
            parts = {p["name"]: p["shape"] for p in build.run_model(root)}
            f, r, i = (parts[n].Center() for n in ("Front axle", "Rear axle", "Idle gear"))
            (root / "scenes" / "roll.py").write_text(f'''from soma.scene import Scene
s = Scene("Roll")
front = s.hinge(["Front axle", "Front wheel*", "Drive gear"], ({f.x}, 0, {f.z}), ({f.x}, 1, {f.z}), name="Front axle")
rear = s.hinge(["Rear axle", "Rear wheel*"], ({r.x}, 0, {r.z}), ({r.x}, 1, {r.z}), name="Rear axle")
idle = s.hinge("Idle gear", ({i.x}, 0, {i.z}), ({i.x}, 1, {i.z}))
s.gear(front, idle, teeth=(12, 12))
s.action("Push", s.push("Body", (0.5, 0, 0), seconds=0.3))
s.action("Drive", front.turn(60))
s.expect("Push", moved="Body", min=100)
s.expect("Push", turned=idle, min=90)
s.expect("Drive", tilt="Body", max=5)
s.expect("Drive", moved="Body", max=1)
''', encoding="utf-8")

            def soma(*a):
                r = subprocess.run([sys.executable, "-m", "soma", "scene", *a, "--json", "--project", t], capture_output=True, text=True, encoding="utf-8")
                return r.returncode, json.loads(r.stdout.strip().splitlines()[-1]) if r.stdout.strip() else r.stderr
            code, res = soma("check")
            self.assertEqual([c["status"] for c in res["scenes"][0]["checks"]], ["passed", "passed", "passed", "failed"], res)
            self.assertEqual((code, res["scenes"][0]["notes"], res["errors"]), (1, [], []))
            drive = next(x for x in res["scenes"][0]["report"] if x.startswith('After "Drive"'))
            wheel = 2 * math.pi * (f.z - min(s.BoundingBox().zmin for s in parts.values())) * (3 - scene.SPIN_UP / 2)     # 60 rpm without slip
            self.assertAlmostEqual(float(drive.split("Body moved ")[1].split(" ")[0]), wheel, delta=0.03 * wheel)
            # an error in one file leaves the others alone
            (root / "scenes" / "bad.py").write_text("from soma.scene import Scene\ns = Scene('B')\ns.fixed('Nobody')\n", encoding="utf-8")
            code, res = soma("build")
            self.assertEqual((code, [s["name"] for s in res["scenes"]]), (1, ["Roll"]))
            self.assertEqual((res["errors"][0]["file"], res["errors"][0]["line"]), ("scenes/bad.py", 3))
            shutil.rmtree(root / "scenes")
            code, res = soma("build")
            self.assertEqual((code, [(s["id"], s["default"]) for s in res["scenes"]]), (0, [("as-it-is", True)]))
            self.assertEqual({p.name for p in (root / scene.OUT).iterdir()}, {"as-it-is.json", "index.json", "shapes.json"})

    def test_every_reference_model_stands_still_as_it_is(self):
        from soma import animrun, build
        for f in sorted(MODELS.glob("*.py")):
            with tempfile.TemporaryDirectory() as t:
                shutil.copy(f, Path(t) / "model.py")
                parts = build.run_model(Path(t))
                anim._PARTS = animrun._parts_info(parts)
                scene.SCENES.clear()
                data = scene.build(Scene("A"), parts)
                self.assertEqual(data["notes"], [], f.stem)
                r = scene.measure(data, None, 2.0)
                for b in data["bodies"]:
                    if f.stem == "wall_hook":
                        continue             # made for a wall, it falls over
                    self.assertLess(r["settled"][b["id"]][0] + r["bodies"][b["id"]][0], 1.0, (f.stem, b["name"]))


if __name__ == "__main__":
    unittest.main()
