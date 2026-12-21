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
