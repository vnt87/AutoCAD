#!/usr/bin/env bash
# Builds SOMA.app and a zip of it for macOS (a first packaging step of the Rust port). Run from anywhere.
# Not done here: code signing and notarization (needs the maintainer's Apple developer identity), the bundled Python
# runtime (python/scripts/build_runtime.py) and Node for pi. See rust/ISSUES.md.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$here/.." && pwd)"
version="$(sed -n 's/^const SOMA_VERSION: &str = "\(.*\)";/\1/p' "$here/app/src/app.rs")"
out="${1:-$here/target/package}"
app="$out/SOMA.app"

(cd "$here/viewer" && [ -d node_modules ] && npm run build >/dev/null || echo "viewer: using the checked in dist/viewer.js")
(cd "$here" && cargo build --release -p soma-app)

rm -rf "$app" && mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp "$here/target/release/soma-app" "$app/Contents/MacOS/SOMA"
for d in template skills somaai help; do cp -R "$repo/app/resources/$d" "$app/Contents/Resources/$d"; done
cp "$repo/app/resources/skill-history.br" "$app/Contents/Resources/"
[ -f "$repo/app/resources/icon.png" ] && cp "$repo/app/resources/icon.png" "$app/Contents/Resources/icon.png"
cat > "$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>SOMA</string>
  <key>CFBundleDisplayName</key><string>SOMA</string>
  <key>CFBundleIdentifier</key><string>org.soma.rust</string>
  <key>CFBundleExecutable</key><string>SOMA</string>
  <key>CFBundleShortVersionString</key><string>${version:-0.0.0}</string>
  <key>CFBundleVersion</key><string>${version:-0.0.0}</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>LSMinimumSystemVersion</key><string>11.0</string>
  <key>CFBundleDocumentTypes</key><array><dict>
    <key>CFBundleTypeName</key><string>SOMA model</string>
    <key>CFBundleTypeExtensions</key><array><string>soma</string></array>
    <key>CFBundleTypeRole</key><string>Editor</string>
  </dict></array>
</dict></plist>
PLIST
(cd "$out" && rm -f SOMA-macos.zip && ditto -c -k --keepParent SOMA.app SOMA-macos.zip)
echo "Built $app and $out/SOMA-macos.zip"
