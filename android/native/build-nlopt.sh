#!/usr/bin/env bash
# Spike (on-device builds): build the nlopt 2.11.0 Python extension for one ABI. Needs work/pybind11 and work/pytarget
# (build-ocp.sh and the Chaquopy Python headers). Usage: build-nlopt.sh <abi: x86_64|arm64-v8a>
set -euo pipefail
ABI="${1:?abi: x86_64 or arm64-v8a}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/work"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
NDK="${NDK:-$SDK/ndk/27.1.12297006}"
CMAKE="$SDK/cmake/3.22.1/bin/cmake.exe"
NINJA="$SDK/cmake/3.22.1/bin/ninja.exe"
case "$ABI" in x86_64) TRIPLE=x86_64-linux-android;; arm64-v8a) TRIPLE=aarch64-linux-android;; esac

mkdir -p "$WORK"
[ -d "$WORK/nlopt-src/.git" ] || git clone --depth 1 --branch v2.11.0 https://github.com/stevengj/nlopt.git "$WORK/nlopt-src"

"$CMAKE" -S "$HERE/nlopt" -B "$WORK/nlopt-build-$ABI" -G Ninja -DCMAKE_MAKE_PROGRAM="$NINJA" \
  -DCMAKE_TOOLCHAIN_FILE="$NDK/build/cmake/android.toolchain.cmake" \
  -DANDROID_ABI="$ABI" -DANDROID_PLATFORM=android-29 -DANDROID_STL=c++_shared -DCMAKE_BUILD_TYPE=Release \
  -DNLOPT_SRC="$WORK/nlopt-src" -DPYBIND11_SRC="$WORK/pybind11" \
  -DPYTHON_INCLUDE="$WORK/pytarget/$ABI/include/python3.13" -DPYTHON_LIB="$WORK/pytarget/$ABI/jniLibs/$ABI/libpython3.13.so" \
  -DPY_TRIPLE="$TRIPLE"
"$CMAKE" --build "$WORK/nlopt-build-$ABI" --target nlopt_module --parallel 14
ls -l "$WORK/nlopt-build-$ABI"/nlopt.cpython-*.so
