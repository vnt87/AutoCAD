"""`soma share` (python/soma/share.py) and the links of the server: what is in the page, what is not, and that a link can be taken back."""
import base64
import contextlib
import gzip
import http.server
import io
import json
import os
import re
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from soma import share, store  # noqa: E402
from soma.server import make_handler  # noqa: E402

TOKEN = "a-token-only-for-these-tests"
MODEL = '''import cadquery as cq
from soma import add_part
SECRET_NOTE = "not for everybody"
add_part("</script><b>Plate", cq.Workplane().box(40, 20, 3), color=(1, 0, 0))
add_part("Post", cq.Workplane().circle(4).extrude(20).translate((0, 0, 1.5)))
'''


def part(text, name):
    return re.search(rf'<script type="[a-z/]+" id="{name}">(.*?)</script>', text, re.S).group(1)


class PageTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        cls.root = Path(cls.tmp.name)
        (cls.root / "model.py").write_text(MODEL, encoding="utf-8")
        (cls.root / "NOTES.md").write_text("private notes", encoding="utf-8")
        with contextlib.redirect_stdout(io.StringIO()):
            cls.html, cls.title = share.make(cls.root, "Shelf <1>")
            cls.with_source, _ = share.make(cls.root, "Shelf", source=True)

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_the_model_and_its_plan_are_in_the_page(self):
        glb = gzip.decompress(base64.b64decode(part(self.html, "glb")))
        self.assertEqual(glb[:4], b"glTF")
        d = json.loads(part(self.html, "design"))
        self.assertEqual((d["title"], d["parts"]), ("Shelf <1>", ["</script><b>Plate", "Post"]))
        self.assertEqual(sum(g["qty"] for g in d["plan"]["make"]), 2)
        self.assertGreaterEqual(len(d["plan"]["steps"]), 2)

    def test_the_source_only_when_asked_for(self):
        self.assertNotIn("SECRET_NOTE", self.html)
        self.assertEqual(json.loads(part(self.html, "design"))["files"], [])
        files = json.loads(part(self.with_source, "design"))["files"]
        self.assertEqual([f["name"] for f in files], ["model.py"])
        self.assertIn("SECRET_NOTE", files[0]["text"])

    def test_nothing_of_the_computer_is_in_the_page(self):
        for text in (self.html, self.with_source):
            self.assertNotIn(self.root.name, text)
            self.assertNotIn("private notes", text)

    def test_names_cannot_break_out_and_nothing_can_be_loaded(self):
        self.assertNotIn("<b>Plate", self.html)
        self.assertIn("<title>Shelf &lt;1&gt;</title>", self.html)
        self.assertEqual(self.html.count("<script"), 3 + share.BUNDLE.read_text(encoding="utf-8").count("<script"))
        policy = re.search(r'Content-Security-Policy" content="([^"]+)"', self.html).group(1)
        self.assertIn("default-src 'none'", policy)
        self.assertNotIn("http", policy)
        self.assertNotIn("script-src 'unsafe", policy)

    def test_a_model_that_does_not_build(self):
        with tempfile.TemporaryDirectory() as d:
            Path(d, "model.py").write_text("raise ValueError('no')", encoding="utf-8")
            with self.assertRaisesRegex(share.ShareError, "does not build"):
                share.make(d)


class LinkTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.addCleanup(self.tmp.cleanup)
        self.shares = store.Shares(self.tmp.name)
        self.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), make_handler(TOKEN, self.tmp.name, shares=self.shares))
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.addCleanup(self.srv.server_close)
        self.addCleanup(self.srv.shutdown)
        self.base = f"http://127.0.0.1:{self.srv.server_port}"
        old = os.environ.get("SOMA_SERVER_TOKEN")
        os.environ["SOMA_SERVER_TOKEN"] = TOKEN
        self.addCleanup(lambda: os.environ.pop("SOMA_SERVER_TOKEN") if old is None else os.environ.update(SOMA_SERVER_TOKEN=old))

    def status(self, url, **kw):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, **kw)) as r:
                return r.status, r.read(), r.headers
        except urllib.error.HTTPError as e:
            return e.code, e.read(), e.headers

    def test_a_link_works_without_a_token_until_it_is_taken_back(self):
        r = share.publish(self.base, "<!DOCTYPE html>page", "Kệ sách")
        code, body, headers = self.status(r["url"])
        self.assertEqual((code, body), (200, b"<!DOCTYPE html>page"))
        self.assertIn("sandbox allow-scripts", headers["Content-Security-Policy"])
        self.assertNotIn("allow-same-origin", headers["Content-Security-Policy"])
        self.assertEqual([s["title"] for s in share.listed(self.base)], ["Kệ sách"])
        share.stop(self.base, r["id"])
        self.assertEqual(self.status(r["url"])[0], 404)
        self.assertEqual(share.listed(self.base), [])
        with self.assertRaisesRegex(share.ShareError, "no such link|No such link"):
            share.stop(self.base, r["id"])

    def test_only_the_owner_makes_lists_and_stops_links(self):
        for method, path in (("POST", "/v1/shares"), ("GET", "/v1/shares"), ("DELETE", "/v1/shares/" + "a" * 22)):
            self.assertEqual(self.status(self.base + path, method=method, data=b"x" if method == "POST" else None)[0], 401)

    def test_ids_are_not_paths(self):
        for bad in ("..%2f..%2fdesigns", "../designs", "a", "a" * 22):
            self.assertEqual(self.status(f"{self.base}/s/{bad}")[0], 404)

    def test_the_folder_has_a_limit(self):
        small = store.Shares(self.tmp.name, max_shares=1)
        small.add(b"one", "one")
        with self.assertRaises(store.StoreError):
            small.add(b"two", "two")


if __name__ == "__main__":
    unittest.main()
