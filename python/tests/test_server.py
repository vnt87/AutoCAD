"""Build service (soma/server.py): builds a box, rejects bad requests, reports a failing model. Run:
python -m unittest discover -s python/tests   (needs CadQuery, like soma build)"""
import json
import os
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

from soma import server

TOKEN = "t" * 24
BOX = 'import cadquery as cq\nfrom soma import add_part\nadd_part("Box", cq.Workplane("XY").box(40, 30, 10))\n'


class ServerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.work = tempfile.mkdtemp(prefix="soma-server-test-")
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), server.make_handler(TOKEN, cls.work))
        cls.base = f"http://127.0.0.1:{cls.srv.server_address[1]}"
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def call(self, path, body=None, token=TOKEN):
        req = urllib.request.Request(self.base + path, data=None if body is None else json.dumps(body).encode(),
                                     headers={"Authorization": f"Bearer {token}"} if token else {})
        try:
            with urllib.request.urlopen(req, timeout=240) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.read()

    def test_health_needs_no_token(self):
        self.assertEqual(self.call("/v1/health", token=None)[0], 200)

    def test_rejects_missing_or_wrong_token(self):
        self.assertEqual(self.call("/v1/build", {"files": {"model.py": BOX}}, token=None)[0], 401)
        self.assertEqual(self.call("/v1/build", {"files": {"model.py": BOX}}, token="x")[0], 401)

    def test_rejects_unsafe_file_names(self):
        for name in ("../evil.py", "/etc/passwd", "a/../../b.py", "x.exe", "C:\\x.py"):
            code, _ = self.call("/v1/build", {"files": {"model.py": BOX, name: "x"}})
            self.assertEqual(code, 400, name)
        self.assertEqual(self.call("/v1/build", {"files": {"other.py": BOX}})[0], 400)

    def test_build_box_returns_glb(self):
        code, body = self.call("/v1/build", {"files": {"model.py": BOX}})
        res = json.loads(body)
        self.assertEqual(code, 200)
        self.assertTrue(res["ok"], res)
        self.assertEqual(res["parts"][0]["name"], "Box")
        code, glb = self.call(f"/v1/build/{res['id']}/model.glb")
        self.assertEqual((code, glb[:4]), (200, b"glTF"))
        code, m = self.call(f"/v1/build/{res['id']}/model.map.json")
        self.assertEqual(code, 200)
        json.loads(m)
        self.assertEqual(self.call(f"/v1/build/{'0' * 32}/model.glb")[0], 404)

    def test_parameters_json_changes_the_model(self):
        # The app's sliders send their values as parameters.json next to model.py (soma/params.py reads it)
        code = ('import cadquery as cq\nfrom soma import add_part, param\n'
                'W = param(40.0, "Width", min=20, max=80, unit="mm")\n'
                'add_part("Box", cq.Workplane("XY").box(W, 30, 10))\n')
        def build(files):
            status, body = self.call("/v1/build", {"files": files})
            res = json.loads(body)
            self.assertEqual(status, 200)
            self.assertTrue(res["ok"], res)
            return res
        def volume(res):
            return json.loads(self.call(f"/v1/build/{res['id']}/model.map.json")[1])["parts"][0]["volume"]
        res = build({"model.py": code})
        spec = next(p for p in res["params"] if p["name"] == "W")
        self.assertEqual((spec["kind"], spec["value"], spec["min"], spec["max"], spec["unit"]), ("number", 40.0, 20.0, 80.0, "mm"))
        res2 = build({"model.py": code, "parameters.json": json.dumps({"values": {"W": 60}})})
        self.assertEqual(next(p for p in res2["params"] if p["name"] == "W")["value"], 60.0)
        self.assertEqual(res2["warnings"], [])
        self.assertAlmostEqual(volume(res), 40 * 30 * 10, places=1)   # the geometry follows the value
        self.assertAlmostEqual(volume(res2), 60 * 30 * 10, places=1)

    def test_health_lists_what_the_server_can_do(self):
        code, body = self.call("/v1/health", token=None)
        self.assertEqual(code, 200)
        self.assertIn("print", json.loads(body)["features"])

    def test_large_answers_are_compressed_for_clients_that_can(self):
        """More bytes than PACK_FROM: the same file, smaller on the way. A client that does not ask gets it as it is."""
        import gzip
        ball = 'import cadquery as cq\nfrom soma import add_part\nfor i in range(6):\n    add_part(f"Ball {i}", cq.Workplane("XY").sphere(10 + i).translate((i * 40, 0, 0)))\n'
        res = json.loads(self.call("/v1/build", {"files": {"model.py": ball}})[1])
        path = f"/v1/build/{res['id']}/model.glb"
        plain = self.call(path)[1]
        self.assertGreater(len(plain), server.PACK_FROM)
        req = urllib.request.Request(self.base + path, headers={"Authorization": f"Bearer {TOKEN}", "Accept-Encoding": "gzip"})
        with urllib.request.urlopen(req, timeout=60) as r:
            packed = r.read()
            self.assertEqual((r.headers["Content-Encoding"], int(r.headers["Content-Length"])), ("gzip", len(packed)))
        self.assertLess(len(packed), len(plain))
        self.assertEqual(gzip.decompress(packed), plain)

    def test_printers_are_listed(self):
        code, body = self.call("/v1/printers")
        printers = json.loads(body)["printers"]
        self.assertEqual(code, 200)
        self.assertGreater(len(printers), 3)
        self.assertEqual(set(printers[0]) >= {"id", "name", "bed", "nozzle"}, True, printers[0])
        self.assertEqual(self.call("/v1/printers", token=None)[0], 401)

    def tool(self, path, model=BOX, **more):
        code, body = self.call(path, {"files": {"model.py": model}, **more})
        self.assertEqual(code, 200, body)
        return json.loads(body)

    def test_stress_test_matches_the_beam_formula(self):
        """A bar 100 x 10 x 10 mm of PLA, held at one end, 1 kg on the end face: stress and deflection by hand."""
        bar = 'import cadquery as cq\nfrom soma import add_part\nadd_part("Bar", cq.Workplane("XY").box(100, 10, 10, centered=(False, True, True)))\n'
        face = lambda x, n: dict(part="Bar", point=[x, 0, 0], normal=[n, 0, 0], area=100)  # noqa: E731
        test = dict(hold=[face(0, -1)], load=[face(100, 1)], amount=1, unit="kg", dir="down", material="PLA", safety=2)
        res = self.tool("/v1/analyze", bar, kind="stress", test=test)
        self.assertTrue(res["ok"], res)
        from soma import fem
        e = fem.MATERIALS["PLA"]["E"]
        want = 9.81 * 100 ** 3 / (3 * e * 10 ** 4 / 12)
        self.assertAlmostEqual(res["result"]["fem"]["maxDisp"], want, delta=want * 0.05)
        code, glb = self.call(f"/v1/build/{res['id']}/result.glb")
        self.assertEqual((code, glb[:4]), (200, b"glTF"))

    def test_stress_test_refuses_what_is_not_a_test(self):
        face = dict(part="Box", point=[0, 0, 5], normal=[0, 0, 1], area=1200)
        good = dict(hold=[face], load=[face], amount=1, unit="kg", dir="down", material="PLA", safety=2)
        for change in (dict(hold=[]), dict(amount=-1), dict(amount="1"), dict(unit="t"), dict(dir="up"), dict(material="Cheese"),
                       dict(load=[dict(face, point=[0, 0])]), dict(load=[dict(face, part="")])):
            res = self.tool("/v1/analyze", kind="stress", test={**good, **change})
            self.assertFalse(res["ok"], change)
            self.assertNotIn("Traceback", res["error"]["message"])
        self.assertEqual(self.call("/v1/analyze", {"files": {"model.py": BOX}, "kind": "magic"})[0], 400)

    def test_names_of_parts_cannot_leave_the_study(self):
        from soma import stressform
        name = 'x"); import os #\n\'\\'
        face = dict(part=name, point=[0, 0, 5], normal=[0, 0, 1], area=1)
        code = stressform.study(dict(hold=[face], load=[face], amount=1))
        import ast
        calls = [n for n in ast.walk(ast.parse(code)) if isinstance(n, ast.Call)]
        self.assertEqual(len(calls), 3)                          # Study, fix, force and nothing else
        self.assertEqual(calls[1].args[0].value, name)

    def test_stability_plan_and_scene(self):
        res = self.tool("/v1/analyze", kind="stability")
        self.assertEqual((res["ok"], res["result"]["status"]), (True, "stands"), res)

        res = self.tool("/v1/plan", title="A box")
        self.assertTrue(res["ok"], res)
        self.assertEqual(res["plan"]["make"][0]["name"], "Box")
        self.assertNotIn("pdf_error", res)
        code, pdf = self.call(f"/v1/build/{res['id']}/plan.pdf")
        self.assertEqual((code, pdf[:4]), (200, b"%PDF"))

        res = self.tool("/v1/scene")
        self.assertTrue(res["ok"], res)
        code, scene = self.call(f"/v1/build/{res['id']}/scene.json")
        self.assertEqual((code, json.loads(scene)["bodies"][0]["parts"]), (200, ["Box"]))

    def test_tools_report_a_model_that_does_not_build(self):
        for path, more in (("/v1/analyze", dict(kind="stability")), ("/v1/plan", {}), ("/v1/scene", {})):
            res = self.tool(path, "raise ValueError('nope')\n", **more)
            self.assertFalse(res["ok"])
            self.assertIn("nope", res["error"]["message"])
            self.assertEqual(self.call(path, {"files": {"model.py": BOX}, **more}, token=None)[0], 401)

    def test_build_measures_the_checks_of_the_model(self):
        model = ('import cadquery as cq\nfrom soma import add_part, check\n'
                 'add_part("Plate", cq.Workplane("XY").box(20, 20, 2))\ncheck.min_wall("Plate", 3)\n')
        code, body = self.call("/v1/build", {"files": {"model.py": model}})
        res = json.loads(body)
        self.assertEqual((code, res["ok"]), (200, True), res)
        self.assertEqual((res["checks"]["failed"], res["checks"]["checks"][0]["measured"]), (1, 2.0))

    def test_print_prepares_a_plate_and_reports_problems(self):
        model = ('import cadquery as cq\nfrom soma import add_part\n'
                 'add_part("Cube", cq.Workplane("XY").box(20, 20, 20))\n'
                 'add_part("Plate", cq.Workplane("XY").box(40, 4, 30))\n'      # modelled standing on its edge
                 'add_part("Bar", cq.Workplane("XY").box(200, 10, 5))\n')       # longer than the bed
        code, body = self.call("/v1/print", {"files": {"model.py": model}})
        res = json.loads(body)
        self.assertEqual(code, 200)
        self.assertTrue(res["ok"], res)
        rep = res["report"]
        self.assertEqual(rep["printer"]["name"], "Bambu Lab A1 mini")   # the default printer
        self.assertFalse(rep["ok"])
        self.assertEqual([i["code"] for i in rep["issues"]], ["too_big"])
        self.assertEqual(rep["issues"][0]["part"], "Bar")
        plate = next(p for p in rep["parts"] if p["name"] == "Plate")
        self.assertTrue(plate["turned"])
        self.assertAlmostEqual(plate["size"][2], 4.0, places=1)
        code, data = self.call(f"/v1/build/{res['id']}/print.3mf")
        self.assertEqual(code, 200)
        import io, re, zipfile
        xml = zipfile.ZipFile(io.BytesIO(data)).read("3D/3dmodel.model").decode()
        self.assertEqual(len(re.findall(r"<item ", xml)), 3)   # one item per part
        code, rj = self.call(f"/v1/build/{res['id']}/print.json")
        self.assertEqual(json.loads(rj)["errors"], 1)

    def test_print_takes_the_printer_and_can_keep_the_orientation(self):
        model = ('import cadquery as cq\nfrom soma import add_part\n'
                 'add_part("Plate", cq.Workplane("XY").box(40, 4, 30))\n')
        printer = {"name": "Small", "bed": [30, 30, 30], "nozzle": 0.6}
        code, body = self.call("/v1/print", {"files": {"model.py": model}, "printer": printer, "keepOrientation": True})
        res = json.loads(body)
        self.assertTrue(res["ok"], res)
        plate = res["report"]["parts"][0]
        self.assertFalse(plate["turned"])
        self.assertEqual(res["report"]["printer"]["nozzle"], 0.6)
        self.assertIn("too_big", [i["code"] for i in res["report"]["issues"]])   # 40 mm on a 30 mm bed

    def test_print_refuses_a_nonsense_printer_and_a_missing_token(self):
        files = {"model.py": BOX}
        self.assertEqual(self.call("/v1/print", {"files": files, "printer": {"bed": [1, 1, 1], "nozzle": 0.4}})[0], 400)
        self.assertEqual(self.call("/v1/print", {"files": files}, token=None)[0], 401)
        self.assertEqual(self.call("/v1/print", {"nofiles": 1})[0], 400)

    def test_print_reports_a_model_that_does_not_build(self):
        code, body = self.call("/v1/print", {"files": {"model.py": "raise ValueError('nope')\n"}})
        res = json.loads(body)
        self.assertEqual(code, 200)
        self.assertFalse(res["ok"])
        self.assertIn("does not build", res["error"]["message"])

    def test_failing_model_reports_error(self):
        code, body = self.call("/v1/build", {"files": {"model.py": "raise ValueError('boom')\n"}})
        res = json.loads(body)
        self.assertEqual(code, 200)
        self.assertFalse(res["ok"])
        self.assertIn("boom", json.dumps(res["error"]))


class DownloadPageTest(unittest.TestCase):
    """/dl: the page and the newest .apk of the folder, both without a token, only when a folder is given."""

    def start(self, apk_dir):
        work = tempfile.mkdtemp(prefix="soma-server-test-")
        srv = ThreadingHTTPServer(("127.0.0.1", 0), server.make_handler(TOKEN, work, apk_dir))
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        self.addCleanup(srv.shutdown)
        return f"http://127.0.0.1:{srv.server_address[1]}"

    def get(self, base, path):
        try:
            with urllib.request.urlopen(base + path, timeout=30) as r:
                return r.status, dict(r.headers), r.read()
        except urllib.error.HTTPError as e:
            return e.code, dict(e.headers), e.read()

    def test_page_and_download_without_a_token(self):
        folder = tempfile.mkdtemp(prefix="soma-apk-")
        (Path(folder) / "old-build.apk").write_bytes(b"old")
        newest = Path(folder) / "app-debug.apk"
        newest.write_bytes(b"PK\x03\x04 new build")
        os.utime(Path(folder) / "old-build.apk", (1, 1))
        base = self.start(folder)
        for path in ("/dl", "/dl/", "/"):
            code, headers, body = self.get(base, path)
            self.assertEqual(code, 200, path)
            self.assertIn("text/html", headers["Content-Type"])
            self.assertIn(b'href="/dl/lazycad-mobile.apk"', body)
            self.assertIn(f"http://127.0.0.1:{base.rsplit(':', 1)[1]}".encode(), body)  # the address for Settings, from the Host header
        code, headers, body = self.get(base, "/dl/lazycad-mobile.apk")
        self.assertEqual(code, 200)
        self.assertEqual(body, b"PK\x03\x04 new build")  # the newest file, under the fixed name
        self.assertEqual(headers["Content-Type"], "application/vnd.android.package-archive")
        self.assertIn("lazycad-mobile.apk", headers["Content-Disposition"])
        self.assertEqual(headers["Content-Length"], str(len(body)))

    def test_page_shows_the_build_number_and_hanoi_time(self):
        import zipfile
        folder = tempfile.mkdtemp(prefix="soma-apk-")
        apk = Path(folder) / "app.apk"
        with zipfile.ZipFile(apk, "w") as z:
            z.writestr("assets/buildinfo.txt", "20261221-212828")
        os.utime(apk, (1766322000, 1766322000))  # 2025-12-21 13:00 UTC, 20:00 in Hanoi
        body = self.get(self.start(folder), "/dl")[2]
        self.assertIn(b"build <b>20261221-212828</b>", body)
        self.assertIn(b"built 2025-12-21 20:00 Hanoi time", body)
        # an APK without the file, or one that is not a zip, still gets a page, just without a build number
        (Path(folder) / "app.apk").write_bytes(b"not a zip")
        body = self.get(self.start(folder), "/dl")[2]
        self.assertIn(b"Download the app", body)
        self.assertNotIn(b"build <b>", body)

    def test_empty_folder_says_so(self):
        base = self.start(tempfile.mkdtemp(prefix="soma-apk-"))
        code, _, body = self.get(base, "/dl")
        self.assertEqual(code, 200)
        self.assertIn(b"No app has been uploaded", body)
        self.assertNotIn(b"/dl/lazycad-mobile.apk", body)
        self.assertEqual(self.get(base, "/dl/lazycad-mobile.apk")[0], 404)

    def test_off_without_a_folder(self):
        base = self.start(None)
        self.assertEqual(self.get(base, "/dl")[0], 401)  # falls through to the token check like any other path
        self.assertEqual(self.get(base, "/dl/lazycad-mobile.apk")[0], 401)

    def test_other_files_of_the_folder_are_not_served(self):
        folder = tempfile.mkdtemp(prefix="soma-apk-")
        (Path(folder) / "secret.txt").write_text("x")
        base = self.start(folder)
        for path in ("/dl/secret.txt", "/dl/../secret.txt", "/dl/%2e%2e/secret.txt"):
            self.assertIn(self.get(base, path)[0], (401, 404), path)

    def test_odd_host_header_is_not_reflected(self):
        base = self.start(tempfile.mkdtemp(prefix="soma-apk-"))
        req = urllib.request.Request(base + "/dl", headers={"Host": '"><script>alert(1)</script>'})
        with urllib.request.urlopen(req, timeout=30) as r:
            self.assertNotIn(b"<script>alert", r.read())


if __name__ == "__main__":
    unittest.main()
