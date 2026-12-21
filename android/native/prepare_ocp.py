"""Spike (on-device builds, step 3): fetch the generated OCP 7.9.3.1 sources and trim them to what CadQuery and soma use.

Run with the desktop environment's Python (it must import cadquery):
    "$LOCALAPPDATA/soma-dev/venv/Scripts/python.exe" prepare_ocp.py

Approach after yawkat/ocp-wasm-cadquery: every module keeps its phase-1 file (X_pre.cpp, registers the type names, so
base classes and signatures still resolve), and only kept modules keep their phase-2 file (X.cpp, the methods). Kept =
the OCP modules cadquery and soma import, plus the modules of their base classes (closure over the stubs). Dropped
modules lose X.cpp and their `register_X(m);` call; the linker then drops the OCCT code only they used.
Output: work/ocp/trimmed/ and work/ocp/keep_modules.txt
"""
import importlib.util
import os
import re
import shutil
import urllib.request
import zipfile
from pathlib import Path

OCP_VERSION = "7.9.3.1"
HERE = Path(__file__).resolve().parent
WORK = HERE / "work" / "ocp"
ZIP_URL = f"https://github.com/CadQuery/OCP/releases/download/{OCP_VERSION}/OCP_src_stubs_Linux.zip"
# Desktop/VTK-only modules: dropped completely, there is no Android build of what they wrap
DROP_ALL = {"IVtk", "IVtkOCC", "IVtkTools", "IVtkVTK", "OpenGl", "Xw", "Cocoa", "WNT", "MeshVS"}


def fetch():
    WORK.mkdir(parents=True, exist_ok=True)
    zp = WORK / "src.zip"
    if not zp.exists():
        urllib.request.urlretrieve(ZIP_URL, zp)
    src = WORK / "src"
    if not src.exists():
        zipfile.ZipFile(zp).extractall(src)
    return src / "OCP_src_stubs_Linux"


def direct_imports():
    pat = re.compile(r"(?:from|import)\s+OCP\.(\w+)")
    roots = [Path(importlib.util.find_spec("cadquery").origin).parent, HERE.parent.parent / "python" / "soma"]
    mods = set()
    for r in roots:
        for p in r.rglob("*.py"):
            mods |= set(pat.findall(p.read_text(encoding="utf8", errors="ignore")))
    return mods


def base_closure(src, start):
    stubs = src / "OCP-stubs"
    bases = {}
    for d in stubs.iterdir():
        f = d / "__init__.pyi"
        if not f.is_file():
            continue
        t = f.read_text(encoding="utf8")
        b = set()
        for cl in re.findall(r"^class \w+\((.*?)\):", t, re.M):
            b |= set(re.findall(r"OCP\.(\w+)\.", cl))
        bases[d.name] = b - {d.name}
    seen, todo = set(start), list(start)
    while todo:
        for n in bases.get(todo.pop(), ()):
            if n not in seen:
                seen.add(n)
                todo.append(n)
    return seen


def _edit(path, fn):
    t = path.read_text(encoding="utf8")
    n = fn(t)
    assert n != t, f"patch did not change {path.name}"
    path.write_text(n, encoding="utf8", newline="\n")


def android_patches(out):
    """What the Android NDK build cannot bind. Each is a class or function OCCT or bionic hides on Android."""
    # OCCT compiles NCollection_UtfStringTool out under __ANDROID__ (see NCollection_UtfString.hxx)
    _edit(out / "NCollection_pre.cpp",
          lambda t: "\n".join(l for l in t.split("\n") if "py::class_<NCollection_UtfStringTool" not in l))
    _edit(out / "NCollection.cpp",
          lambda t: re.sub(r"    // Class NCollection_UtfStringTool .*?(?=    // Class )", "", t, count=1, flags=re.S))
    # bionic keeps FILE incomplete, so pybind11 cannot bind FILE* (upstream OCP.wasm drops it for the same reason)
    _edit(out / "OSD.cpp",
          lambda t: re.sub(r'    m\.def\("OSD_OpenFile",.*?\n          \);\n', "", t, count=1, flags=re.S))


def main():
    src = fetch()
    modules = {f.name[:-4] for f in src.glob("*.cpp") if not f.name.endswith("_pre.cpp") and f.name != "OCP.cpp"}
    keep = (base_closure(src, direct_imports()) & modules) - DROP_ALL
    (WORK / "keep_modules.txt").write_text("\n".join(sorted(keep)))
    out = WORK / "trimmed"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir()
    for f in src.iterdir():
        if f.is_file() and f.suffix in (".cpp", ".hxx", ".h", ".inc"):
            shutil.copy2(f, out / f.name)
    for m in DROP_ALL & modules:
        for n in (f"{m}.cpp", f"{m}_pre.cpp", f"{m}_tmpl.hxx"):
            (out / n).unlink(missing_ok=True)
    for m in modules - keep - DROP_ALL:
        (out / f"{m}.cpp").unlink()
    text = (out / "OCP.cpp").read_text(encoding="utf8")
    lines = []
    for ln in text.split("\n"):
        mm = re.match(r"\s*register_(\w+?)(_enums)?\(m\);", ln)
        if mm and ((mm.group(1) in DROP_ALL) or (not mm.group(2) and mm.group(1) not in keep)):
            ln = "// dropped: " + ln.strip()
        lines.append(ln)
    (out / "OCP.cpp").write_text("\n".join(lines), encoding="utf8", newline="\n")
    android_patches(out)
    n_cpp = len(list(out.glob("*.cpp")))
    print(f"modules {len(modules)}, kept with methods {len(keep)}, dropped completely {len(DROP_ALL & modules)}; {n_cpp} .cpp files")


if __name__ == "__main__":
    main()
