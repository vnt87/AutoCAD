#!/usr/bin/env bash
# Builds a tar.gz of LazyCAD for Linux: the program and its resources side by side (the program finds `resources/` next to
# itself). UNTESTED: written on macOS; CI runs it (.github/workflows/rust.yml, job package). Needs the system libraries
# listed in that workflow.
#   SOMA_WITH_PYTHON=1 scripts/package-linux.sh    also bundles the standalone Python runtime in resources/python (needs uv)
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$here/.." && pwd)"
base="${1:-$here/target/package}"
out="$base/soma-linux"
arch="$(uname -m)"
if [ -d "$here/viewer/node_modules" ]; then (cd "$here/viewer" && npm run build >/dev/null); fi
(cd "$here" && cargo build --release -p soma-app)
python3 "$here/scripts/gen-third-party.py" >/dev/null 2>&1 || echo "THIRD_PARTY_RUST.md not regenerated"
rm -rf "$out" && mkdir -p "$out/resources"
cp "$here/target/release/soma-app" "$out/soma"
for d in template skills somaai help; do cp -R "$repo/app/resources/$d" "$out/resources/$d"; done
cp "$repo/app/resources/skill-history.br" "$repo/app/resources/icon.png" "$out/resources/"
cp "$repo/THIRD_PARTY_NOTICES.md" "$repo/LICENSE" "$out/"
[ -d "$repo/app/resources/fonts" ] && cp -R "$repo/app/resources/fonts" "$out/resources/fonts"
[ -f "$here/THIRD_PARTY_RUST.md" ] && cp "$here/THIRD_PARTY_RUST.md" "$out/"
if [ "${SOMA_WITH_PYTHON:-}" = "1" ]; then
  uv run --no-project --python 3.12 python "$repo/python/scripts/build_runtime.py" --target "$out/resources/python"
fi
# A desktop entry for users who unpack it somewhere permanent (Exec is made absolute by install-desktop-entry.sh)
cat > "$out/soma.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=LazyCAD
Comment=Solid Object Modeling with Agents
Exec=soma %F
Icon=resources/icon.png
Categories=Graphics;Engineering;
MimeType=application/x-soma;
DESKTOP
(cd "$base" && tar -czf "soma-linux-$arch.tar.gz" soma-linux)
echo "Built $base/soma-linux-$arch.tar.gz"
