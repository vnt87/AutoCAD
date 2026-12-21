"""Cloud storage of the build server (soma/store.py, /v1/designs, /v1/export). Run:
python -m unittest discover -s python/tests   (needs CadQuery, like soma build)"""
import io
import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
import uuid
import zipfile
from http.server import ThreadingHTTPServer

from soma import server, store

TOKEN = "t" * 24
BOX = 'import cadquery as cq\nfrom soma import add_part\nadd_part("Box", cq.Workplane("XY").box(40, 30, 10))\n'
TWO = ('import cadquery as cq\nfrom soma import add_part\n'
       'add_part("Base", cq.Workplane("XY").box(40, 30, 10))\n'
       'add_part("Lid", cq.Workplane("XY").box(40, 30, 5).translate((0, 0, 20)))\n')


def new_id():
    return str(uuid.uuid4())


class CloudTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.work = tempfile.mkdtemp(prefix="soma-server-test-")
        cls.data = tempfile.mkdtemp(prefix="soma-data-test-")
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), server.make_handler(TOKEN, cls.work, None, store.Store(cls.data)))
        cls.base = f"http://127.0.0.1:{cls.srv.server_address[1]}"
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def call(self, method, path, body=None, token=TOKEN, raw=None):
        data = raw if raw is not None else (None if body is None else json.dumps(body).encode())
        req = urllib.request.Request(self.base + path, data=data, method=method, headers={"Authorization": f"Bearer {token}"} if token else {})
        try:
            with urllib.request.urlopen(req, timeout=240) as r:
                return r.status, r.read(), dict(r.headers)
        except urllib.error.HTTPError as e:
            return e.code, e.read(), dict(e.headers)

    def js(self, *a, **k):
        code, body, _ = self.call(*a, **k)
        return code, json.loads(body)

    def design(self, **extra):
        return {**dict(title="A box", updated=1, turns=[{"prompt": "a box", "summary": "A box."}], code=BOX, parts=["Box"]), **extra}

    def build(self, code=BOX):
        _, res = self.js("POST", "/v1/build", {"files": {"model.py": code}})
        self.assertTrue(res["ok"], res)
        return res["id"]

    def test_needs_the_token(self):
        self.assertEqual(self.call("GET", "/v1/designs", token=None)[0], 401)
        self.assertEqual(self.call("GET", "/v1/designs", token="x")[0], 401)
        self.assertEqual(self.call("PUT", f"/v1/designs/{new_id()}", {"baseRev": 0, "design": {}}, token=None)[0], 401)
        self.assertEqual(self.call("POST", "/v1/export", {"files": {"model.py": BOX}, "format": "step"}, token=None)[0], 401)

    def test_save_load_list_delete(self):
        did = new_id()
        code, res = self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})
        self.assertEqual((code, res["rev"]), (200, 1))
        code, d = self.js("GET", f"/v1/designs/{did}")
        self.assertEqual((code, d["title"], d["rev"], d["hasModel"], d["photos"]), (200, "A box", 1, False, []))
        self.assertIn(did, [x["id"] for x in self.js("GET", "/v1/designs")[1]])
        self.assertEqual(self.js("PUT", f"/v1/designs/{did}", {"baseRev": 1, "design": self.design(title="Renamed")})[1]["rev"], 2)
        self.assertEqual(self.js("GET", f"/v1/designs/{did}")[1]["title"], "Renamed")
        self.assertEqual(self.call("DELETE", f"/v1/designs/{did}")[0], 200)
        self.assertEqual(self.call("GET", f"/v1/designs/{did}")[0], 404)
        self.assertEqual(self.call("DELETE", f"/v1/designs/{did}")[0], 404)

    def test_stale_write_is_a_conflict_with_the_server_copy(self):
        did = new_id()
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 1, "design": self.design(title="From phone A")})
        code, res = self.js("PUT", f"/v1/designs/{did}", {"baseRev": 1, "design": self.design(title="From phone B")})
        self.assertEqual(code, 409)
        self.assertEqual((res["rev"], res["design"]["title"]), (2, "From phone A"))
        self.assertEqual(self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})[0], 409)  # "new" over an existing one

    def test_rejects_unsafe_ids_and_names(self):
        for bad in ("..", "x", "../../etc", "ABC" + "0" * 33, "g" * 36):
            self.assertIn(self.call("GET", f"/v1/designs/{bad}")[0], (400, 404), bad)
        did = new_id()
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})
        for name in ("../design.json", "model.glb", "photo-1.png", "photo-9999.jpg", "x.jpg"):
            self.assertIn(self.call("PUT", f"/v1/designs/{did}/files/{name}", raw=b"\xff\xd8x")[0], (400, 404), name)
        self.assertEqual(self.call("GET", f"/v1/designs/{did}/files/design.json")[0], 404)

    def test_photos_round_trip(self):
        did = new_id()
        self.assertEqual(self.call("PUT", f"/v1/designs/{did}/files/photo-1.jpg", raw=b"\xff\xd8x")[0], 404)  # no design yet
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})
        self.assertEqual(self.call("PUT", f"/v1/designs/{did}/files/photo-1.jpg", raw=b"\xff\xd8abc")[0], 200)
        code, body, headers = self.call("GET", f"/v1/designs/{did}/files/photo-1.jpg")
        self.assertEqual((code, body, headers["Content-Type"]), (200, b"\xff\xd8abc", "image/jpeg"))
        self.assertEqual(self.js("GET", f"/v1/designs/{did}")[1]["photos"], ["photo-1.jpg"])

    def test_commit_copies_the_build_and_versions_snapshot(self):
        did = new_id()
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 0, "design": self.design()})
        self.assertEqual(self.js("POST", f"/v1/designs/{did}/commit", {"buildId": "0" * 32})[0], 404)
        self.assertEqual(self.js("POST", f"/v1/designs/{did}/commit", {"buildId": "nope"})[0], 400)
        bid = self.build()
        self.assertEqual(self.js("POST", f"/v1/designs/{did}/commit", {"buildId": bid})[0], 200)
        self.assertEqual(self.call("GET", f"/v1/designs/{did}/files/model.glb")[1][:4], b"glTF")
        step = self.call("GET", f"/v1/designs/{did}/files/model.step")[1]
        self.assertIn(b"ISO-10303-21", step[:40])
        self.assertTrue(self.js("GET", f"/v1/designs/{did}")[1]["hasModel"])
        # a version is a snapshot of the design json; later edits do not change it
        v = self.js("POST", f"/v1/designs/{did}/versions", {"label": "first"})[1]
        self.assertEqual((v["n"], v["label"]), (1, "first"))
        self.js("PUT", f"/v1/designs/{did}", {"baseRev": 1, "design": self.design(title="Later")})
        self.assertEqual(self.js("GET", f"/v1/designs/{did}/versions")[1][0]["label"], "first")
        snap = self.js("GET", f"/v1/designs/{did}/versions/1")[1]
        self.assertEqual((snap["design"]["title"], snap["design"]["code"]), ("A box", BOX))
        self.assertEqual(self.call("GET", f"/v1/designs/{did}/versions/9")[0], 404)

    def test_export_formats(self):
        files = {"model.py": TWO}
        code, body, headers = self.call("POST", "/v1/export", {"files": files, "format": "step"})
        self.assertEqual(code, 200, body[:300])
        self.assertIn(b"ISO-10303-21", body[:40])
        self.assertIn(".step", headers["Content-Disposition"])
        for fmt in ("stl", "3mf", "obj"):
            code, body, headers = self.call("POST", "/v1/export", {"files": files, "format": fmt})
            self.assertEqual(code, 200, (fmt, body[:300]))
            names = zipfile.ZipFile(io.BytesIO(body)).namelist()
            self.assertEqual(sorted(n.rsplit(".", 1)[0] for n in names), ["Base", "Lid"], (fmt, names))
        code, body, _ = self.call("POST", "/v1/export", {"files": files, "format": "glb"})
        self.assertEqual((code, body[:4]), (200, b"glTF"))

    def test_export_rejects_bad_requests_and_reports_failures(self):
        self.assertEqual(self.call("POST", "/v1/export", {"files": {"model.py": BOX}, "format": "exe"})[0], 400)
        self.assertEqual(self.call("POST", "/v1/export", {"files": {"model.py": BOX}, "format": "stl", "units": "furlong"})[0], 400)
        self.assertEqual(self.call("POST", "/v1/export", {"files": {"../x.py": BOX}, "format": "step"})[0], 400)
        code, body, _ = self.call("POST", "/v1/export", {"files": {"model.py": "raise ValueError('boom')\n"}, "format": "step"})
        self.assertEqual(code, 422)
        self.assertIn("boom", json.loads(body)["error"])


class DisabledTest(unittest.TestCase):
    def test_off_without_a_data_dir(self):
        work = tempfile.mkdtemp(prefix="soma-server-test-")
        srv = ThreadingHTTPServer(("127.0.0.1", 0), server.make_handler(TOKEN, work))
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        self.addCleanup(srv.shutdown)
        req = urllib.request.Request(f"http://127.0.0.1:{srv.server_address[1]}/v1/designs", headers={"Authorization": f"Bearer {TOKEN}"})
        with self.assertRaises(urllib.error.HTTPError) as cm:
            urllib.request.urlopen(req, timeout=30)
        self.assertEqual(cm.exception.code, 404)


class StoreTest(unittest.TestCase):
    def test_full_storage_is_refused(self):
        s = store.Store(tempfile.mkdtemp(prefix="soma-data-test-"), max_bytes=10)
        with self.assertRaises(store.StoreError) as cm:
            s.put(new_id(), 0, {"title": "x" * 100})
        self.assertEqual(cm.exception.code, 507)

    def test_design_limit(self):
        s = store.Store(tempfile.mkdtemp(prefix="soma-data-test-"), max_designs=2)
        s.put(new_id(), 0, {})
        s.put(new_id(), 0, {})
        with self.assertRaises(store.StoreError) as cm:
            s.put(new_id(), 0, {})
        self.assertEqual(cm.exception.code, 507)


if __name__ == "__main__":
    unittest.main()
