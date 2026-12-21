#!/usr/bin/env bash
# Spike (on-device builds, step 2): cross-compile OCCT 7.9.3 with the Android NDK as static PIC libraries, which the OCP
# bindings (step 3) link into one shared module. Usage: build-occt.sh <abi: x86_64|arm64-v8a>
# Work happens in android/native/work/ (git-ignored). Output: work/occt-install-<abi>/
set -euo pipefail
ABI="${1:?abi: x86_64 or arm64-v8a}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/work"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
NDK="${NDK:-$SDK/ndk/27.1.12297006}"
CMAKE="$SDK/cmake/3.22.1/bin/cmake.exe"
NINJA="$SDK/cmake/3.22.1/bin/ninja.exe"
SRC="$WORK/occt"
BIN="$WORK/occt-build-$ABI"
INSTALL="$WORK/occt-install-$ABI"
FT="$WORK/freetype-install-$ABI" # build-freetype.sh first: text needs FreeType
[ -f "$FT/lib/libfreetype.a" ] || { echo "run build-freetype.sh $ABI first" >&2; exit 1; }

mkdir -p "$WORK"
# glTF export (RWGltf) writes JSON with rapidjson, a header-only library
[ -d "$WORK/rapidjson" ] || git clone --depth 1 --branch v1.1.0 https://github.com/Tencent/rapidjson.git "$WORK/rapidjson"
if [ ! -d "$SRC/.git" ]; then
  git clone --depth 1 --branch V7_9_3 https://github.com/Open-Cascade-SAS/OCCT.git "$SRC"
fi

# OCCT 7.9.x ships the Expr and ExprIntrp packages but lists them in no toolkit; the OCP bindings include their headers
# (the same fix as upstream OCP.wasm's patch_OpenCASCADE.cmake). Idempotent.
for p in Expr ExprIntrp; do
  grep -qx "$p" "$SRC/src/TKMath/PACKAGES" || printf '\n%s\n' "$p" >> "$SRC/src/TKMath/PACKAGES"
done

# Static libraries: the linker of the final module drops what the (trimmed) bindings never reach.
# No Draw, no DE tools, no documentation. FreeType on (text), the other optional libraries off.
"$CMAKE" -S "$SRC" -B "$BIN" -G Ninja -DCMAKE_MAKE_PROGRAM="$NINJA" \
  -DCMAKE_TOOLCHAIN_FILE="$NDK/build/cmake/android.toolchain.cmake" \
  -DANDROID_ABI="$ABI" -DANDROID_PLATFORM=android-29 -DANDROID_STL=c++_shared \
  -DCMAKE_BUILD_TYPE=Release -DCMAKE_POSITION_INDEPENDENT_CODE=ON \
  -DCMAKE_C_FLAGS="-fvisibility=hidden" -DCMAKE_CXX_FLAGS="-fvisibility=hidden -fvisibility-inlines-hidden" \
  -DBUILD_LIBRARY_TYPE=Static -DBUILD_MODULE_Draw=OFF -DBUILD_DOC_Overview=OFF \
  -DBUILD_MODULE_DETools=OFF -DBUILD_MODULE_Visualization=OFF \
  -DUSE_FREETYPE=ON -D3RDPARTY_FREETYPE_INCLUDE_DIR_ft2build="$FT/include/freetype2" -D3RDPARTY_FREETYPE_INCLUDE_DIR_freetype2="$FT/include/freetype2" -D3RDPARTY_FREETYPE_LIBRARY="$FT/lib/libfreetype.a" -DUSE_TBB=OFF -DUSE_FREEIMAGE=OFF -DUSE_RAPIDJSON=ON -D3RDPARTY_RAPIDJSON_DIR="$WORK/rapidjson" -D3RDPARTY_RAPIDJSON_INCLUDE_DIR="$WORK/rapidjson/include" -DUSE_OPENGL=OFF -DUSE_GLES2=OFF \
  -DUSE_VTK=OFF -DUSE_XLIB=OFF -DUSE_DRACO=OFF -DUSE_FFMPEG=OFF -DUSE_OPENVR=OFF \
  -DINSTALL_DIR="$INSTALL" -DCMAKE_INSTALL_PREFIX="$INSTALL"

"$CMAKE" --build "$BIN" --parallel 14
"$CMAKE" --install "$BIN"
echo "OCCT $ABI installed to $INSTALL"
