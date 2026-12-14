#!/usr/bin/env bash
# Builds LazyCAD.app, a zip and a dmg for macOS (packaging of the Rust port, rust/ISSUES.md I-032). Run from anywhere.
#
#   scripts/package-macos.sh [output folder]          app without Python (needs python3 with soma on the machine)
#   SOMA_WITH_PYTHON=1 scripts/package-macos.sh       also bundles the standalone Python runtime (about 1.4 GB, needs uv)
#   SOMA_CODESIGN_IDENTITY="Developer ID Application: ..." scripts/package-macos.sh   signs the app (hardened runtime)
#   SOMA_NOTARY_PROFILE=<keychain profile> ...        also notarizes the dmg (needs the identity above)
#
# The viewer bundle (viewer/dist/viewer.js) is compiled into the program. It is built here when node_modules exist, else
# the checked in bundle is used; CI always builds it (.github/workflows/rust.yml).
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$here/.." && pwd)"
version="$(sed -n 's/^const SOMA_VERSION: &str = "\(.*\)";/\1/p' "$here/app/src/app.rs")"
out="${1:-$here/target/package}"
app="$out/LazyCAD.app"
arch="$(uname -m)"

if [ -d "$here/viewer/node_modules" ]; then
  (cd "$here/viewer" && npm run build >/dev/null)
else
  echo "viewer: node_modules missing, using the checked in dist/viewer.js"
fi
(cd "$here" && cargo build --release -p soma-app)
python3 "$here/scripts/gen-third-party.py" >/dev/null 2>&1 || echo "THIRD_PARTY_RUST.md not regenerated (python3 missing?)"

rm -rf "$app" && mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp "$here/target/release/soma-app" "$app/Contents/MacOS/LazyCAD"
for d in template skills somaai help; do cp -R "$repo/app/resources/$d" "$app/Contents/Resources/$d"; done
cp "$repo/app/resources/skill-history.br" "$app/Contents/Resources/"
cp "$repo/THIRD_PARTY_NOTICES.md" "$repo/LICENSE" "$app/Contents/Resources/"
# IBM Plex (TTF/OTF + OFL text) only if someone added them: the repository has none (THIRD_PARTY_RUST.md, Fonts)
[ -d "$repo/app/resources/fonts" ] && cp -R "$repo/app/resources/fonts" "$app/Contents/Resources/fonts"
[ -f "$here/THIRD_PARTY_RUST.md" ] && cp "$here/THIRD_PARTY_RUST.md" "$app/Contents/Resources/"

# icon.icns from the PNG (iconutil wants an iconset with the standard sizes)
icns_args=""
if [ -f "$repo/app/resources/icon.png" ]; then
  cp "$repo/app/resources/icon.png" "$app/Contents/Resources/icon.png"
  set_dir="$(mktemp -d)/LazyCAD.iconset"; mkdir -p "$set_dir"
  for s in 16 32 128 256 512; do
    sips -z $s $s "$repo/app/resources/icon.png" --out "$set_dir/icon_${s}x${s}.png" >/dev/null
    sips -z $((s * 2)) $((s * 2)) "$repo/app/resources/icon.png" --out "$set_dir/icon_${s}x${s}@2x.png" >/dev/null
  done
  iconutil -c icns "$set_dir" -o "$app/Contents/Resources/icon.icns" && icns_args="yes"
fi

if [ "${SOMA_WITH_PYTHON:-}" = "1" ]; then
  # build_runtime.py writes a standalone Python with soma and CalculiX; paths::python_exe looks for Resources/python
  rt="$out/python-runtime"
  rm -rf "$rt"
  uv run --no-project --python 3.12 python "$repo/python/scripts/build_runtime.py" --target "$rt"
  cp -R "$rt" "$app/Contents/Resources/python"
fi

cat > "$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>LazyCAD</string>
  <key>CFBundleDisplayName</key><string>LazyCAD</string>
  <key>CFBundleIdentifier</key><string>org.soma.rust</string>
  <key>CFBundleExecutable</key><string>LazyCAD</string>
  <key>CFBundleShortVersionString</key><string>${version:-0.0.0}</string>
  <key>CFBundleVersion</key><string>${version:-0.0.0}</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>LSMinimumSystemVersion</key><string>11.0</string>
  ${icns_args:+<key>CFBundleIconFile</key><string>icon</string>}
  <key>NSMicrophoneUsageDescription</key><string>LazyCAD AI uses the microphone for voice input.</string>
  <key>CFBundleDocumentTypes</key><array><dict>
    <key>CFBundleTypeName</key><string>LazyCAD model</string>
    <key>CFBundleTypeExtensions</key><array><string>soma</string></array>
    <key>CFBundleTypeRole</key><string>Editor</string>
  </dict></array>
</dict></plist>
PLIST

if [ -n "${SOMA_CODESIGN_IDENTITY:-}" ]; then
  # Inside-out: the bundled Python has many Mach-O files, each must be signed before the bundle.
  find "$app" -type f \( -perm -u+x -o -name '*.dylib' -o -name '*.so' \) -print0 |
    xargs -0 -n1 codesign --force --options runtime --timestamp --sign "$SOMA_CODESIGN_IDENTITY" 2>/dev/null || true
  codesign --force --options runtime --timestamp --sign "$SOMA_CODESIGN_IDENTITY" "$app"
  codesign --verify --deep --strict "$app"
else
  echo "not signed (set SOMA_CODESIGN_IDENTITY); Gatekeeper will ask the user to confirm the first start"
fi

zip="$out/LazyCAD-macos-$arch.zip"
dmg="$out/LazyCAD-macos-$arch.dmg"
rm -f "$zip" "$dmg"
ditto -c -k --keepParent "$app" "$zip"
stage="$(mktemp -d)"; cp -R "$app" "$stage/"; ln -s /Applications "$stage/Applications"
hdiutil create -volname LazyCAD -srcfolder "$stage" -ov -format UDZO "$dmg" >/dev/null
[ -n "${SOMA_CODESIGN_IDENTITY:-}" ] && codesign --force --sign "$SOMA_CODESIGN_IDENTITY" "$dmg"
if [ -n "${SOMA_NOTARY_PROFILE:-}" ]; then
  xcrun notarytool submit "$dmg" --keychain-profile "$SOMA_NOTARY_PROFILE" --wait
  xcrun stapler staple "$dmg"
fi
echo "Built $app, $zip and $dmg"
