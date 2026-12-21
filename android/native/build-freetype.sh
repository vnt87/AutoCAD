#!/usr/bin/env bash
# Spike (on-device builds): cross-compile FreeType 2.13.3 for Android as a static PIC library, so OCCT can render text
# (Workplane.text()). Usage: build-freetype.sh <abi: x86_64|arm64-v8a>. Output: work/freetype-install-<abi>/
set -euo pipefail
ABI="${1:?abi: x86_64 or arm64-v8a}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/work"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
NDK="${NDK:-$SDK/ndk/27.1.12297006}"
CMAKE="$SDK/cmake/3.22.1/bin/cmake.exe"
NINJA="$SDK/cmake/3.22.1/bin/ninja.exe"
SRC="$WORK/freetype"
BIN="$WORK/freetype-build-$ABI"
INSTALL="$WORK/freetype-install-$ABI"

mkdir -p "$WORK"
[ -d "$SRC/.git" ] || git clone --depth 1 --branch VER-2-13-3 https://github.com/freetype/freetype.git "$SRC"

# Nothing optional: no zlib, bzip2, png, brotli or harfbuzz (the fonts of the phone are plain TrueType)
"$CMAKE" -S "$SRC" -B "$BIN" -G Ninja -DCMAKE_MAKE_PROGRAM="$NINJA" \
  -DCMAKE_TOOLCHAIN_FILE="$NDK/build/cmake/android.toolchain.cmake" \
  -DANDROID_ABI="$ABI" -DANDROID_PLATFORM=android-29 -DCMAKE_BUILD_TYPE=Release \
  -DBUILD_SHARED_LIBS=OFF -DCMAKE_POSITION_INDEPENDENT_CODE=ON -DCMAKE_C_FLAGS="-fvisibility=hidden" \
  -DFT_DISABLE_ZLIB=ON -DFT_DISABLE_BZIP2=ON -DFT_DISABLE_PNG=ON -DFT_DISABLE_HARFBUZZ=ON -DFT_DISABLE_BROTLI=ON \
  -DCMAKE_INSTALL_PREFIX="$INSTALL"
"$CMAKE" --build "$BIN" --parallel 14
"$CMAKE" --install "$BIN"
ls -l "$INSTALL/lib/libfreetype.a"
