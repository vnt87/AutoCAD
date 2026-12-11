#!/usr/bin/env bash
# End-to-end check of the external agents' bridge (ISSUES I-039) with the real `soma app` tools of python/soma and the real
# Rust app, no screen capture. It starts a headless window, then drives status, new, show, save, screenshot, open (a file and
# a folder), install_packages, and checks that an unused headless window ends by itself.
#
#   SOMA_PYTHON=<python with soma installed> rust/scripts/test-external.sh [path of soma-app]
#
# Needs a built app (`cargo build -p soma-app`). One window pops up for a moment (the `show` step).
set -u
here="$(cd "$(dirname "$0")/.." && pwd)"
BIN="${1:-$here/target/debug/soma-app}"
PY="${SOMA_PYTHON:?set SOMA_PYTHON to a Python with soma installed}"
D="$(mktemp -d)"
export SOMA_USER_DATA="$D/data" SOMA_HEADLESS_IDLE_S=45
unset SOMA_APP SOMA_APP_TOKEN
fail=0
ok() { echo "ok   $*"; }
bad() { echo "FAIL $*"; fail=1; }
soma() { "$PY" -m soma app "$@" 2>&1; }

"$BIN" --soma-window --soma-headless --soma-new=Base >"$D/base.log" 2>&1 &
BASE=$!
for _ in $(seq 1 120); do
  ls "$D"/data/bridges/*.json >/dev/null 2>&1 && grep -Eq '"model": ?\{' "$D"/data/bridges/*.json 2>/dev/null && break
  sleep 0.5
done
out="$(soma status)"; echo "$out" | head -8
echo "$out" | grep -q "headless" && ok "status says headless" || bad "status does not say headless"

out="$(soma new E2E)"; echo "$out" | head -4
F="$(echo "$out" | sed -n 's/^folder: //p' | head -1)"
[ -d "$F" ] && ok "new: folder $F" || bad "new did not give a folder"

out="$(soma screenshot --project "$F")"; echo "$out" | head -3
echo "$out" | grep -q "without a window (headless)" && ok "screenshot of a headless window is refused with the reason" || bad "screenshot headless text"

out="$(soma show --project "$F")"; echo "$out" | head -3
echo "$out" | grep -qi "front" && ok "show" || bad "show"
sleep 3
out="$(soma screenshot --project "$F" --out "$D/shot.png")"; echo "$out" | head -3
if [ -s "$D/shot.png" ] && head -c 4 "$D/shot.png" | grep -q PNG; then ok "screenshot wrote a PNG ($(wc -c <"$D/shot.png") bytes)"; else bad "screenshot gave no PNG"; fi

out="$(soma save --project "$F" --path "$D/e2e.soma")"; echo "$out" | head -3
[ -s "$D/e2e.soma" ] && ok "save wrote $D/e2e.soma" || bad "save"

mkdir -p "$D/plain" && printf 'from soma import add_part\n' >"$D/plain/model.py"
out="$(soma open "$D/plain")"; echo "$out" | head -4
echo "$out" | grep -q "opened as a folder" && ok "open a folder" || bad "open a folder"

out="$(soma open "$D/e2e.soma")"; echo "$out" | head -4
echo "$out" | grep -qi "open" && ok "open a .soma file" || bad "open a .soma file"

out="$(soma install --project "$F" nonexistent-package-name-for-soma-test 2>&1 | tail -2)"
echo "$out" | grep -qi "error\|no matching\|not find" && ok "install_packages runs pip in the model's environment (fails for a bad name)" || bad "install_packages: $out"

echo "waiting for the idle close of the headless Base window ..."
for _ in $(seq 1 120); do kill -0 "$BASE" 2>/dev/null || break; sleep 1; done
kill -0 "$BASE" 2>/dev/null && bad "headless window did not close when idle" || ok "headless window closed by itself"
# only windows of this test: their process ids are in its own bridge files
for f in "$D"/data/bridges/*.json; do
  [ -f "$f" ] && kill "$("$PY" -c 'import json,sys;print(json.load(open(sys.argv[1]))["pid"])' "$f")" 2>/dev/null
done
sleep 1
rm -rf "${D:?}"
exit $fail
