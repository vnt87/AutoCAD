# LazyCAD Mobile (Android)

A native Android app (Kotlin, Jetpack Compose) for the LazyCAD/SOMA fork. It does:

1. **Language model:** sign in with ChatGPT, or use any OpenAI-compatible endpoint (OpenAI, OpenRouter, Ollama, llama.cpp, vLLM).
2. **Generate a design** from a text prompt or from several reference photos (camera or gallery). The phone writes the CadQuery code, a build server turns it into a 3D model, and a build error goes back to the model to fix (up to 4 tries).
3. **View it in 3D** with Section and Explode. The viewer is the same three.js code as the desktop app (`rust/viewer/src/mobile.ts`), in a WebView.
4. **Change the numbers with sliders.** The model's `param()` values (width, hole size, wall thickness, ...) show up under Parameters in the viewer as sliders, switches, choices and text fields. A change builds the model again on the build server and swaps it in, keeping the camera. The values are saved with the design, sent as `parameters.json` (the file the desktop app's Parameters panel writes too) and used by every export. A design made before this version, or by a server that does not send them yet, shows no Parameters button until the next design job.
5. **Print it.** Export, "3MF for printing": the build server turns every part so it stands steadily and needs little support, lays the parts out on one plate for the Bambu Lab A1 mini (180 x 180 x 180 mm bed, 0.4 mm nozzle) and writes one 3MF with a build item per part. Next to the file the app shows what a printer will have trouble with: a part that does not fit the bed, walls thinner than the nozzle can print (or than two lines), overhangs steeper than 45 degrees, flat ceilings wider than 10 mm, a tall part on a narrow base, a part that barely touches the bed, a part that is only a fraction of a millimetre thick, and meshes that are not closed, plus a rough weight in PLA. These are estimates from the model's surface, not a slice, and nothing is repaired. Open the file in Bambu Studio. Sending it straight to the printer is not supported: since the 2025 firmware an A1 mini only accepts prints from Bambu's own apps in normal mode. A server without `/v1/print` answers with a message to update it.
6. **Make it.** The parts to make and to buy, the steps of the assembly with each step shown in 3D, the plan as a PDF, and the checks the model states with their measured values.
7. **Try it.** The model stands on a floor with weight and friction: hold a part and pull it, tilt the floor. MuJoCo runs in the viewer, on the phone; the server only prepares the scene.
8. **Stress test.** Tap what holds the part, tap where the load acts, type the load. The server works it out and the view shows safety, stress and movement in colors. "Does it stand?" tells when it tips over.
9. **Share it.** Export, "Page to look at": one HTML file with the 3D model and the plan that opens in any browser. When the server keeps designs it can also make a link that works without a password until you stop it. A link only reaches people who can reach your server.

Points 6 to 9 and the choice of the printer need a server that knows them. `GET /v1/health` lists what it can do, and the app hides the rest.

Out of scope for this version: `.soma` projects, Git history, drawings, animation, own analyses in code, measuring, markup, voice, iOS. Building on the phone, with no server, exists as an experiment (see "Building on the phone"); the app still uses the build server for design jobs. Why it is built this way: `DECISIONS.md`.

```
Phone (this app)                                      Build server (python/soma/server.py)
  Chat ── prompt + photos ──> ChatGPT / OpenAI-compatible endpoint
   │  model.py (CadQuery, soma API)
   └── POST /v1/build {files} ─────────────────────>  soma build in a temporary project
  Viewer <── model.glb + model.map.json ────────────  (CadQuery and OCCT have no Android build on PyPI)
```

Photos and your keys never leave the phone except to your own language-model provider. The build server only gets the generated code. The experimental path builds on the phone instead (see "Building on the phone").

## Build and install

Needs JDK 17 and the Android SDK (platform 36). From the repository root:

```
cd rust/viewer && npm install && npm run build:mobile     # the 3D viewer bundle, copied into the app by Gradle
cd ../../android
./gradlew assembleDebug                                   # app/build/outputs/apk/debug/app-debug.apk
./gradlew testDebugUnitTest                               # job client, build client, sign-in, Responses client
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Debug builds allow plain `http://` addresses (for a model or build server on your LAN or an emulator's `10.0.2.2`). A release build only talks HTTPS, so put the build server behind HTTPS (see below).

**Build number.** Every build gets a number, its time in Hanoi time as `yyyyMMdd-HHmmss` (`app/build.gradle.kts`: `BuildConfig.BUILD_ID` and `assets/buildinfo.txt` inside the APK). Settings shows it on the first line, and the build server's `/dl` page shows the number of the APK it serves, so you can tell whether the installed app is the newest.

## Build server

The server runs Python that a language model wrote. **Run it in a container**, ideally without outbound network, with CPU and memory limits (`python/Dockerfile` has the command; it has not been built in CI yet). It needs one secret:

```
docker build -f python/Dockerfile -t soma-server .
docker run --rm -p 8787:8787 -e SOMA_SERVER_TOKEN=<16+ random characters> \
  --read-only --tmpfs /tmp --cpus 4 --memory 4g --pids-limit 256 --cap-drop ALL soma-server
```

Without Docker, for development only: `SOMA_SERVER_TOKEN=... soma serve-http --host 127.0.0.1 --port 8787`. That runs the code unsandboxed, as you.

**Download page for the app.** Mount a folder with the APK and the server also serves `/dl`, a phone-friendly page with a download button, the install steps and the file's size, build time (Hanoi time) and build number (no token needed; it hands out the newest `.apk` of the folder to anyone who can reach the port, so keep the port on a private network). Add `-v ~/soma-server/apk:/apk:ro -e SOMA_APK_DIR=/apk` to the `docker run` above (without Docker: `--apk-dir`). To publish a new build run `android/scripts/publish-apk.sh` (builds the viewer bundle and the APK, runs the unit tests, uploads over ssh; `--no-tests` and `--no-build` skip steps, `SOMA_DEPLOY_HOST` and `SOMA_DEPLOY_DIR` name the server and folder). Or copy any `.apk` into that folder yourself. Then open `http://<server>:8787/dl` on the phone.

**Cloud save and export.** Add `-v ~/soma-server/data:/data -e SOMA_DATA_DIR=/data` (the folder must be writable by uid 10001: `sudo chown 10001 ~/soma-server/data`) and the server also keeps the app's designs: the conversation, `model.py`, the built GLB and STEP, the reference photos and pinned versions, under `/data/designs/<id>/`. Back that folder up like any other data. The links to look at are kept there too, under `/data/shares/`; without a data folder the server makes no links. The same server makes the export files (`POST /v1/export`: STEP, and STL, 3MF, OBJ as a zip with one file per part, GLB). Without `SOMA_DATA_DIR` the app still works and keeps everything on the phone; Save and sync then report that the server has no storage.

Reach it from the phone over Tailscale (`https://<machine>.<tailnet>.ts.net`, `tailscale serve` terminates HTTPS) or a reverse proxy with HTTPS. The token travels in an `Authorization` header, so do not expose the server over plain HTTP outside a network you trust. This build has the server's address and token compiled in (see "Personal build" below); Settings only has a Test server button.


## Building on the phone (experimental)

A spike that shows `soma build` can run on the phone with no build server. The unchanged `python/soma` package runs in the app through Chaquopy 17 (CPython 3.13), on top of OCCT 7.9.3, the OCP bindings, FreeType, `nlopt` and `casadi`, which are cross-compiled with the Android NDK 27.1 (`native/`). Settings, "On-device build (experimental)", has a button that builds a 2-part and a 30-part model on the phone, runs 34 CadQuery features (solids, booleans, STEP, STL, 3MF, AMF, SVG, DXF, glTF, text, sketch and assembly constraints) and prints the timings and the peak memory. The design job (the language model and its build-and-fix loop) still runs on the server, and the normal build path still uses it: this is not wired into the chat yet.

Measured on a Pixel 10 (arm64): Python starts in 0.27 s, the OCP module loads in 0.58 s, CadQuery imports in 0.44 s, a 2-part model builds in 0.27 s and a 30-part model in 5.0 s (about 3 times slower than the desktop's 1.58 s, with a byte-identical GLB), 34 of 34 features run, peak memory is 523 MB. Volumes match the desktop. An arm64-only debug APK is about 150 MB.

What differs from the desktop:

- `app/src/main/python/lazycad_shim.py` stands in for packages CadQuery imports but that have no Android build: VTK, `scipy`, `numba` and the `trame` packages (calling one raises, it never returns a wrong result).
- IPOPT, which CadQuery's assembly solver uses, needs MUMPS (Fortran), and the NDK has no Fortran compiler. The shim replaces that one call with a damped Newton iteration over `casadi`'s exact gradient and Hessian. It gives the desktop's poses on assemblies whose constraints can all be met, and can land in a different minimum when they contradict each other. `casadi`'s own `sqpmethod` failed on about half of a random set of assemblies, which is why it is not used.
- `Workplane.text()` uses the phone's font, so the text solid differs from the desktop's Arial one.
- Not working or not tried: `scipy` and NURBS (`Linsol("mumps")`), worker processes for large models (`SOMA_BUILD_WORKERS=0`, they mesh in one process), `components`, `import_step`, `soma export`.

**Building the native parts** (Windows with Git Bash, the only system tried). Everything is under `android/native/work/`, which Git ignores. Per ABI (`x86_64` for the emulator, `arm64-v8a` for phones), in this order:

```
bash build-freetype.sh <abi>        # FreeType 2.13.3, for text
bash build-occt.sh <abi>            # OCCT 7.9.3, static libraries
python prepare_ocp.py               # run with the desktop environment's Python: fetches and trims the OCP 7.9.3.1 sources
bash build-ocp.sh <abi>             # the OCP module (117 modules with methods)
bash build-nlopt.sh <abi>           # nlopt 2.11.0 and a small pybind11 wrapper (no SWIG)
bash build-casadi.sh <abi>          # casadi 3.8.1 and its Python bindings (SWIG 4.3.0 from PyPI, installed into work/swigtool)
```

`build-ocp.sh`, `build-nlopt.sh` and `build-casadi.sh` expect the Python headers and `libpython3.13.so` of the target in `work/pytarget/<abi>/` (`include/python3.13` and `jniLibs/<abi>`), which come from Chaquopy's `target-3.13.9-0-<abi>.zip` in the Gradle cache. Then strip the results with the NDK's `llvm-strip` and pack them into `work/wheels/`: `make_wheel.py` for OCP (label `ft`) and for nlopt (`WHEEL_DIST`, `WHEEL_MODULE` and `WHEEL_VERSION` in its header), `make_casadi_wheel.py` for casadi, and `make_cadquery_wheel.py` once for CadQuery 2.8.0 repacked without the dependencies that have no Android build. `libcasadi*.so` (`libcasadi.so` and its plugins) and `libc++_shared.so` go into `work/jnilibs/<abi>/`, because they are loaded by name from the app's native library folder. `./gradlew assembleDebug -Plazycad.abis=arm64-v8a` then makes a phone-only APK.

Without those wheels, a fresh clone or CI builds the app as before: the Python packages are declared only when `work/wheels` holds the CadQuery wheel, and the Settings test then reports what is missing.

## Personal build

The servers are fixed at build time and none of it is in Git. Put it in `android/local.properties` before building (Git ignores that file):

```
lazycad.buildServerUrl=http://<build server, e.g. its Tailscale address>:8787
lazycad.buildToken=<the build server's SOMA_SERVER_TOKEN>
lazycad.llmBaseUrl=http://<the PC running the model>:8080/v1
lazycad.llmModel=<the model's id as the server lists it>
lazycad.llmKey=<the model server's API key>
lazycad.deployHost=<user@host for publish-apk.sh>
```

A Gradle property wins over the file, e.g. `-Plazycad.buildServerUrl=http://10.0.2.2:8799 -Plazycad.buildToken=<token>` for an emulator build that talks to `soma serve-http` on this PC (debug builds allow plain HTTP).

Without the file the app builds but starts unconfigured (Gradle warns). The values are compiled into the APK, so anyone who can download the APK from `/dl` can read the token. Keep the server on a private network. The icon and the splash screen are vector drawables (`res/drawable/ic_launcher_foreground.xml`, `ic_launcher_monochrome.xml`) and the splash theme `Theme.LazyCad.Splash` in `res/values/themes.xml`.

## Sign in with ChatGPT

Settings, ChatGPT, Sign in. The app opens the ChatGPT sign-in page in a Custom Tab; the browser then redirects to `http://127.0.0.1:1455/auth/callback`, which the app listens on while the page is open. If the redirect cannot reach the app (another browser profile, port 1455 taken), paste the address from the browser's address bar into the box the app shows. Tokens are stored encrypted with an Android Keystore key and refreshed when they expire.

This uses the public sign-in that agent tools such as pi use (client `dynamic_agent_client`, see `app/node_modules/@earendil-works/pi-ai/dist/auth/oauth/openai-chatgpt.js`). It is not an official API for third-party apps: OpenAI can change or restrict it, and it needs a plan that includes it. The OpenAI-compatible endpoint path does not depend on it.

While you sign in the app is in the background, and Android can refuse it the network then. The app keeps the redirect and finishes the sign-in when you are back in it.

## Layout

| Path | What |
|---|---|
| `app/src/main/kotlin/app/soma/mobile/ai/` | `JobClient` (design jobs on the server), `JobWatcher` (notification when one finishes while the app is away), `Llm` and `ResponsesLlm` (only for the Settings tests), `BuildClient` |
| `.../auth/` | `ChatGptAuth.kt`: PKCE, loopback listener, token exchange and refresh |
| `.../capture/` | photo downscaling (1536 px, JPEG, EXIF and location removed) |
| `.../data/` | settings (encrypted keys), saved designs (`filesDir/designs`, GLBs in `filesDir/models`) |
| `.../ui/` | Home, Chat, Viewer, Settings (Compose) |
| `.../viewer/` | WebView host and the bridge to the viewer bundle |
| `app/src/main/assets/system_prompt.md` | what the model is told about the `soma` API |
| `.../spike/` | `OnDeviceSpike`: the report behind Settings, "On-device build (experimental)" |
| `app/src/main/python/` | what runs on the phone: `lazycad_shim.py` (stand-ins, assembly solver), `lazycad_smoke.py` (the 34-feature sweep), `lazycad_casadi_check.py` |
| `native/` | scripts that cross-compile OCCT, OCP, FreeType, nlopt and casadi with the NDK and pack them into wheels (see "Building on the phone"); `native/work/` is git-ignored |
| `app/src/androidTest/` | instrumented tests on an emulator: Python, OCP, CadQuery, `soma build` against the desktop's numbers, casadi, the build number, the Parameters sheet and the print report (`./gradlew connectedDebugAndroidTest`) |

## Tested

Windows, with an emulator (Pixel 9 image, software rendering) and unit tests, and by hand on a real Pixel 10 with a live ChatGPT Plus sign-in against the Docker image on a home server: reference camera, prompt with photos, build, 3D view, Section and Explode, and a job that finished while the screen was locked. Not confirmed yet: the finished-job notification. The on-device build was run by hand on the Pixel 10 (the numbers above) and in the emulator's instrumented tests (15 tests). The Parameters sliders were run on the emulator against a local `soma serve-http` (a slider drag, a switch and Reset to defaults each built once, and the server received the values), not yet on the Pixel 10 or against the home server. Windows is the only development system. See the changelog for the current state.
