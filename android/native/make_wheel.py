"""Spike (on-device builds): pack a built OCP module into a wheel that Chaquopy's pip can install.
Environment: WHEEL_DIST (default cadquery_ocp_android), WHEEL_MODULE (default OCP), WHEEL_VERSION (default 7.9.3.1).
Usage: python make_wheel.py <abi> <path to stripped OCP .so> <out dir> [local version label, e.g. ft]
A label makes the version 7.9.3.1+<label>: pip prefers it, and Chaquopy's wheel cache cannot serve an older build."""
import base64, hashlib, os, sys, zipfile
from pathlib import Path

abi, so, out = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
plat = {"x86_64": "android_21_x86_64", "arm64-v8a": "android_21_arm64_v8a"}[abi]
triple = {"x86_64": "x86_64-linux-android", "arm64-v8a": "aarch64-linux-android"}[abi]
DIST = os.environ.get("WHEEL_DIST", "cadquery_ocp_android")
MODULE = os.environ.get("WHEEL_MODULE", "OCP")
ver = os.environ.get("WHEEL_VERSION", "7.9.3.1") + (f"+{sys.argv[4]}" if len(sys.argv) > 4 else "")
name = f"{DIST}-{ver}-cp313-cp313-{plat}.whl"
di = f"{DIST}-{ver}.dist-info"
files = {
    f"{MODULE}.cpython-313-{triple}.so": so.read_bytes(),
    f"{di}/METADATA": f"Metadata-Version: 2.1\nName: {DIST.replace("_", "-")}\nVersion: {ver}\n".encode(),
    f"{di}/WHEEL": f"Wheel-Version: 1.0\nGenerator: make_wheel.py\nRoot-Is-Purelib: false\nTag: cp313-cp313-{plat}\n".encode(),
}
rec = []
for n, b in files.items():
    h = base64.urlsafe_b64encode(hashlib.sha256(b).digest()).rstrip(b"=").decode()
    rec.append(f"{n},sha256={h},{len(b)}")
rec.append(f"{di}/RECORD,,")
files[f"{di}/RECORD"] = ("\n".join(rec) + "\n").encode()
out.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(out / name, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for n, b in files.items():
        z.writestr(n, b)
print(out / name, (out / name).stat().st_size)
