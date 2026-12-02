#!/usr/bin/env bash
# Builds a tar.gz of SOMA for Linux: the program and its resources side by side (the program finds `resources/` next to
# itself). UNTESTED: written on macOS. Needs the system libraries listed in .github/workflows/rust.yml.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$here/.." && pwd)"
out="${1:-$here/target/package}/soma-linux"
(cd "$here" && cargo build --release -p soma-app)
rm -rf "$out" && mkdir -p "$out/resources"
cp "$here/target/release/soma-app" "$out/soma"
for d in template skills somaai help; do cp -R "$repo/app/resources/$d" "$out/resources/$d"; done
cp "$repo/app/resources/skill-history.br" "$repo/app/resources/icon.png" "$out/resources/"
(cd "$(dirname "$out")" && tar -czf soma-linux.tar.gz soma-linux)
echo "Built $(dirname "$out")/soma-linux.tar.gz"
