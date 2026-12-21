"""Spike (on-device builds): repack the CadQuery 2.8.0 wheel for Chaquopy's pip.

CadQuery lists dependencies that have no Android build (cadquery-ocp, casadi, nlopt, numba, scipy, trame*). The code is pure
Python and runs without them when the stand-ins of lazycad_shim.py are installed, so only the dependency list changes:
those entries go, `cadquery-ocp-android` (native/build-ocp.sh + make_wheel.py) and `nlopt-android` (native/build-nlopt.sh) come in, and the version becomes
2.8.0+android so pip never mixes it up with the PyPI wheel. Run with the desktop environment's Python.
    python make_cadquery_wheel.py <out dir>"""
import base64
import hashlib
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

OUT = Path(sys.argv[1])
VERSION = "2.8.0"
LOCAL = f"{VERSION}+android.3"
DROP = ("cadquery-ocp", "nlopt", "casadi", "trame", "trame-vtk", "trame-components", "trame-vuetify", "scipy", "numba")

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run([sys.executable, "-m", "pip", "download", f"cadquery=={VERSION}", "--no-deps", "-d", tmp,
                    "--only-binary=:all:"], check=True, capture_output=True)
    src = next(Path(tmp).glob("cadquery-*.whl"))
    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"cadquery-{LOCAL.replace('+', '+')}-py3-none-any.whl"
    old_di, new_di = f"cadquery-{VERSION}.dist-info/", f"cadquery-{LOCAL}.dist-info/"
    record = []
    with zipfile.ZipFile(src) as zi, zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as zo:
        for item in zi.infolist():
            data = zi.read(item.filename)
            name = item.filename
            if name.startswith(old_di):
                name = new_di + name[len(old_di):]
                if name.endswith("/METADATA"):
                    out = []
                    for line in data.decode("utf8").split("\n"):
                        m = re.match(r"Requires-Dist: ([A-Za-z0-9_.-]+)", line)
                        if m and m.group(1).lower().replace("_", "-") in DROP and "extra ==" not in line:
                            continue
                        out.append(f"Version: {LOCAL}" if line.startswith("Version: ") else line)
                    out.insert(next(i for i, l in enumerate(out) if l.startswith("Version:")) + 1,
                               "Requires-Dist: cadquery-ocp-android\nRequires-Dist: nlopt-android\nRequires-Dist: casadi-android")
                    data = "\n".join(out).encode("utf8")
                elif name.endswith("/RECORD"):
                    continue  # rewritten below, Chaquopy reads the sizes from it
            zo.writestr(name, data)
            record.append(f"{name},sha256={base64.urlsafe_b64encode(hashlib.sha256(data).digest()).rstrip(b'=').decode()},{len(data)}")
        record.append(f"{new_di}RECORD,,")
        zo.writestr(f"{new_di}RECORD", "\n".join(record) + "\n")
    print(dest, dest.stat().st_size)
