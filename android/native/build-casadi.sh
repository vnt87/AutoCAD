#!/usr/bin/env bash
# Spike (on-device builds): compile check for casadi 3.8.1's C++ core for one ABI. Core only: Python front-end through SWIG (run on the host),
# no IPOPT/MUMPS (no Fortran in the NDK), no plugins that download sources. Usage: build-casadi.sh <abi> [configure-only]
set -euo pipefail
ABI="${1:?abi: x86_64 or arm64-v8a}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/work"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
NDK="${NDK:-$SDK/ndk/27.1.12297006}"
CMAKE="$SDK/cmake/3.22.1/bin/cmake.exe"
NINJA="$SDK/cmake/3.22.1/bin/ninja.exe"

[ -d "$WORK/casadi-src/.git" ] || git clone --depth 1 --branch 3.8.1 https://github.com/casadi/casadi.git "$WORK/casadi-src"

# Stock SWIG (from PyPI) does not know casadi's %stubcode directive. Two uses in casadi.i are not guarded by the
# SWIG_STUBS_ENABLED check the others have; they only declare type-stub text, so guard them (idempotent).
python -I - "$WORK/casadi-src/swig/casadi.i" <<'PY'
import sys
from pathlib import Path
p = Path(sys.argv[1]); s = p.read_text(encoding="utf8")
for old in ("%stubcode %{pi: float\ninf: float\n%}\n", "%stubcode %{    __array_priority__: float\n%}\n"):
    new = "#ifdef SWIG_STUBS_ENABLED\n" + old + "#endif\n"
    if new not in s:
        assert s.count(old) == 1, old
        s = s.replace(old, new)
p.write_text(s, encoding="utf8", newline="\n")
PY

"$CMAKE" -S "$WORK/casadi-src" -B "$WORK/casadi-build-$ABI" -G Ninja -DCMAKE_MAKE_PROGRAM="$NINJA" \
  -DCMAKE_TOOLCHAIN_FILE="$NDK/build/cmake/android.toolchain.cmake" \
  -DANDROID_ABI="$ABI" -DANDROID_PLATFORM=android-29 -DANDROID_STL=c++_shared -DCMAKE_BUILD_TYPE=Release \
  -DCMAKE_INSTALL_PREFIX="$WORK/casadi-install-$ABI" \
  -DWITH_PYTHON=ON -DSWIG_EXECUTABLE="$WORK/swigtool/swig/data/bin/swig.exe" -DSWIG_DIR="$WORK/swigtool/swig/data/share/swig/4.3.0" \
  -DPYTHON_INCLUDE_DIR="$WORK/pytarget/$ABI/include/python3.13" -DPYTHON_LIBRARY="$WORK/pytarget/$ABI/jniLibs/$ABI/libpython3.13.so" \
  -DCMAKE_CXX_FLAGS="-I$WORK/numpyinc" -DCMAKE_MODULE_LINKER_FLAGS="$WORK/pytarget/$ABI/jniLibs/$ABI/libpython3.13.so" -DWITH_MATLAB=OFF -DWITH_OCTAVE=OFF -DWITH_JSON=OFF \
  -DWITH_IPOPT=OFF -DWITH_MUMPS=OFF -DWITH_LAPACK=OFF -DWITH_BLASFEO=OFF -DWITH_OPENMP=OFF -DWITH_THREAD=OFF \
  -DWITH_SUNDIALS=OFF -DWITH_BUILD_SUNDIALS=OFF -DWITH_CSPARSE=OFF -DWITH_BUILD_CSPARSE=OFF \
  -DWITH_TINYXML=OFF -DWITH_BUILD_TINYXML=OFF -DWITH_FMI2=OFF -DWITH_FMI3=OFF -DWITH_DEEPBIND=OFF \
  -DWITH_DL=ON -DWITH_BUILD_REQUIRED=OFF -DWITH_EXAMPLES=OFF -DWITH_SELFCONTAINED=OFF
[ "${2:-}" = "configure-only" ] && exit 0
# the SWIG from the PyPI wheel does not find its library files on its own
export SWIG_LIB="$(cygpath -m "$WORK/swigtool/swig/data/share/swig/4.3.0")"
"$CMAKE" --build "$WORK/casadi-build-$ABI" --parallel 14 ${CASADI_TARGET:+--target $CASADI_TARGET}
