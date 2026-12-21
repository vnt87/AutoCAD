#!/usr/bin/env bash
# Spike (on-device builds, step 3): build the trimmed OCP module for one ABI. Run build-occt.sh and prepare_ocp.py first.
# Usage: build-ocp.sh <abi: x86_64|arm64-v8a> [jobs]
set -euo pipefail
ABI="${1:?abi: x86_64 or arm64-v8a}"
JOBS="${2:-8}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/work"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
NDK="${NDK:-$SDK/ndk/27.1.12297006}"
CMAKE="$SDK/cmake/3.22.1/bin/cmake.exe"
NINJA="$SDK/cmake/3.22.1/bin/ninja.exe"
case "$ABI" in x86_64) TRIPLE=x86_64-linux-android;; arm64-v8a) TRIPLE=aarch64-linux-android;; esac

[ -d "$WORK/pybind11" ] || git clone --depth 1 --branch v3.0.1 https://github.com/pybind/pybind11.git "$WORK/pybind11"
[ -d "$WORK/fmt" ] || git clone --depth 1 --branch 11.0.2 https://github.com/fmtlib/fmt.git "$WORK/fmt"

"$CMAKE" -S "$HERE" -B "$WORK/ocp-build-$ABI" -G Ninja -DCMAKE_MAKE_PROGRAM="$NINJA" \
  -DCMAKE_TOOLCHAIN_FILE="$NDK/build/cmake/android.toolchain.cmake" \
  -DANDROID_ABI="$ABI" -DANDROID_PLATFORM=android-29 -DANDROID_STL=c++_shared -DCMAKE_BUILD_TYPE=Release \
  -DWORK="$WORK" -DOCCT_INSTALL="$WORK/occt-install-$ABI" -DPYBIND11_SRC="$WORK/pybind11" -DFMT_SRC="$WORK/fmt" \
  -DPYTHON_INCLUDE="$WORK/pytarget/$ABI/include/python3.13" -DPYTHON_LIB="$WORK/pytarget/$ABI/jniLibs/$ABI/libpython3.13.so" \
  -DPY_TRIPLE="$TRIPLE"
# KEEP_GOING=1: do not stop at the first failing file, list all compile errors in one pass
"$CMAKE" --build "$WORK/ocp-build-$ABI" --parallel "$JOBS" ${KEEP_GOING:+-- -k 0}
ls -l "$WORK/ocp-build-$ABI"/OCP*.so
