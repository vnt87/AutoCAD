#!/usr/bin/env bash
# Builds the debug APK and puts it on the build server, so http://<server>:8787/dl hands out the newest build.
#
#   android/scripts/publish-apk.sh              build the viewer bundle and the APK, run the unit tests, upload
#   android/scripts/publish-apk.sh --no-tests   skip the unit tests
#   android/scripts/publish-apk.sh --no-build   upload the APK that is already built
#
# SOMA_DEPLOY_HOST   ssh target of the server, user@host (or lazycad.deployHost in android/local.properties)
# SOMA_DEPLOY_DIR    the folder the server mounts as its APK folder (default soma-server/apk, relative to the ssh home)
# Needs ssh access to the server (key login, no prompt). The server picks up the file at once: it serves the newest .apk.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
host="${SOMA_DEPLOY_HOST:-}"
if [ -z "$host" ] && [ -f "$root/android/local.properties" ]; then
  host="$(grep '^lazycad.deployHost=' "$root/android/local.properties" | head -1 | cut -d= -f2- | tr -d '\r')"
fi
if [ -z "$host" ]; then
  echo "No server to upload to: set SOMA_DEPLOY_HOST=user@host or lazycad.deployHost in android/local.properties" >&2
  exit 2
fi
dir="${SOMA_DEPLOY_DIR:-soma-server/apk}"
tests=1
build=1
for a in "$@"; do
  case "$a" in
    --no-tests) tests=0 ;;
    --no-build) build=0 ;;
    *) echo "unknown option: $a" >&2; exit 2 ;;
  esac
done

apk="$root/android/app/build/outputs/apk/debug/app-debug.apk"

if [ "$build" = 1 ]; then
  if [ -z "${JAVA_HOME:-}" ]; then  # Gradle needs a JDK 17; on Windows pick the Microsoft one when there is no JAVA_HOME
    for j in "/c/Program Files/Microsoft"/jdk-17*; do [ -d "$j" ] && export JAVA_HOME="$j"; done
  fi
  echo "== viewer bundle"
  (cd "$root/rust/viewer" && { [ -d node_modules ] || npm install; } && npm run build:mobile)
  echo "== APK"
  tasks=(assembleDebug)
  [ "$tests" = 1 ] && tasks+=(testDebugUnitTest)
  (cd "$root/android" && ./gradlew "${tasks[@]}" --console=plain)
fi

[ -f "$apk" ] || { echo "no APK at $apk (run without --no-build)" >&2; exit 1; }

echo "== upload to $host:$dir ($(du -h "$apk" | cut -f1))"
# upload under a name the server does not serve, then rename: the page never offers a half-copied file
scp -q "$apk" "$host:$dir/.lazycad-mobile-debug.apk.part"
ssh -o BatchMode=yes "$host" "mv -f '$dir/.lazycad-mobile-debug.apk.part' '$dir/lazycad-mobile-debug.apk'"
echo "published: open http://${host#*@}:8787/dl on the phone"
