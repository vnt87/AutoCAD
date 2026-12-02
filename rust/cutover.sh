#!/usr/bin/env bash
# Cutover checklist for the Rust port. It runs every check a computer can do, then walks you through the steps only a
# person can do, one at a time, with the way back at each. Nothing here deletes or changes the Electron app in app/.
set -u
cd "$(dirname "$0")" || exit 1
fails=0
ask() { printf '\n== %s\n%s\n' "$1" "$2"; read -r -p "Press Enter when done, s to skip, Ctrl-C to stop (nothing has changed) " a; [ "${a:-}" = s ] && echo "skipped: $1" >> target/cutover-skipped.txt; }
check() { printf '\n-- %s ... ' "$1"; shift; if out=$("$@" 2>&1); then echo ok; else echo FAILED; printf '%s\n' "$out" | tail -8; fails=$((fails + 1)); fi; }
mkdir -p target; : > target/cutover-skipped.txt

echo "SOMA: Rust port cutover. The Electron app stays as it is."
echo "Part 1: automatic checks"
check "format"                    cargo fmt --all -- --check
check "logic crates and shell"    cargo test --workspace
check "release build"             cargo build --release -p soma-app
data="$(mktemp -d)"; log="$data/self.log"
check "app starts, viewer loads, tools answer" bash -c "SOMA_USER_DATA='$data' SOMA_SELFTEST='$log' target/release/soma-app >/dev/null 2>&1 && grep -q 'Loaded' '$log' && grep -q 'Stats' '$log' && grep -q 'MarkupPng' '$log'"
if [ "$(uname)" = Darwin ]; then
  check "macOS bundle"            ./scripts/package-macos.sh
  d2="$(mktemp -d)"; cp -R target/package/SOMA.app "$d2/"
  check "bundle runs from a copy and finds its resources" bash -c "SOMA_USER_DATA='$d2/data' SOMA_SELFTEST='$d2/log' '$d2/SOMA.app/Contents/MacOS/SOMA' >/dev/null 2>&1 && grep -q 'SOMA.app/Contents/MacOS/../Resources' '$d2/log' && ls '$d2'/data/workspaces/*/.soma/skills/*.md >/dev/null"
fi
if command -v pi >/dev/null; then check "real pi answers in RPC mode" env PI_BIN="$(command -v pi)" cargo test -p soma-core real_pi -- --ignored; else echo "-- real pi: skipped (pi is not installed)"; fi
if command -v python3 >/dev/null && python3 -c 'import soma' 2>/dev/null; then echo "-- soma is installed: also run: SOMA_PYTHON=$(command -v python3) and build a model in the app"; else echo "-- soma (Python) is not installed: builds, measuring, analysis, animation and drawings could not be checked"; fi
[ "$fails" -eq 0 ] || { echo; echo "$fails automatic check(s) failed. Fix them before the steps below."; exit 1; }

echo; echo "Part 2: steps for you"
ask "1. Look at the app" "Run target/release/soma-app (or open target/package/SOMA.app). Nobody has looked at it on screen yet (rust/ISSUES.md I-013): check layout, colors, text sizes, the viewer next to the panels, the menu bar, the narrow layout (make the window under 800 px wide)."
ask "2. Work on a real model" "Open a copy of a real .soma file (File > Open file). Edit, save, restore a version, switch a skill, insert a component, export a ZIP. Compare with the Electron app on the same file. Note every difference in rust/ISSUES.md."
ask "3. Python and builds" "Install the soma environment (python/scripts/setup_env.ps1 on Windows, or pip install -e python on macOS and Linux), then Build, Animations, Drawings, Section, Explode in a model that really builds."
ask "4. SOMA AI" "Set SOMA_PI to pi and SOMA_PI_GUARD to the permission extension, paste an API key under Settings > SOMA AI, ask something. Check that a command outside the folder asks first."
ask "5. Windows and Linux" "Run steps 1 to 4 on both. CI (.github/workflows/rust.yml) only builds them and has never run. scripts/package-linux.sh and scripts/package-windows.ps1 were never run."
ask "6. Signing and installers" "macOS: sign and notarize SOMA.app with your Apple identity. Windows: sign the exe. Not done by this script. Also open: the bundled Python runtime and Node for pi (rust/ISSUES.md I-019)."
ask "7. Decide" "Switch: tag a release, say so in CHANGELOG.md, keep app/ in the repository as reference. Do not switch: nothing to undo, the Rust port lives on in rust/."
echo; echo "Done. Skipped steps: $(wc -l < target/cutover-skipped.txt | tr -d ' ') (listed in rust/target/cutover-skipped.txt)."
echo "The way back at every step: keep using the Electron app in app/."
