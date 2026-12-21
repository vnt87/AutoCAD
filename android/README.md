# LazyCAD Mobile (Android)

A native Android app (Kotlin, Jetpack Compose) for the LazyCAD/SOMA fork. The first version does three things:

1. **Language model:** sign in with ChatGPT, or use any OpenAI-compatible endpoint (OpenAI, OpenRouter, Ollama, llama.cpp, vLLM).
2. **Generate a design** from a text prompt or from several reference photos (camera or gallery). The phone writes the CadQuery code, a build server turns it into a 3D model, and a build error goes back to the model to fix (up to 4 tries).
3. **View it in 3D** with Section and Explode. The viewer is the same three.js code as the desktop app (`rust/viewer/src/mobile.ts`), in a WebView.

Out of scope for this version: `.soma` projects, Git history, parameters, drawings, animation, FEM, measuring, markup, voice, STEP/STL export, building on the phone, iOS. Why it is built this way: `DECISIONS.md`.

```
Phone (this app)                                      Build server (python/soma/server.py)
  Chat ── prompt + photos ──> ChatGPT / OpenAI-compatible endpoint
   │  model.py (CadQuery, soma API)
   └── POST /v1/build {files} ─────────────────────>  soma build in a temporary project
  Viewer <── model.glb + model.map.json ────────────  (CadQuery and OCCT have no Android build)
```

Photos and your keys never leave the phone except to your own language-model provider. The build server only gets the generated code.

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

## Build server

The server runs Python that a language model wrote. **Run it in a container**, ideally without outbound network, with CPU and memory limits (`python/Dockerfile` has the command; it has not been built in CI yet). It needs one secret:

```
docker build -f python/Dockerfile -t soma-server .
docker run --rm -p 8787:8787 -e SOMA_SERVER_TOKEN=<16+ random characters> \
  --read-only --tmpfs /tmp --cpus 4 --memory 4g --pids-limit 256 --cap-drop ALL soma-server
```

Without Docker, for development only: `SOMA_SERVER_TOKEN=... soma serve-http --host 127.0.0.1 --port 8787`. That runs the code unsandboxed, as you.

**Download page for the app.** Mount a folder with the APK and the server also serves `/dl`, a phone-friendly page with a download button and the install steps (no token needed; it hands out the newest `.apk` of the folder to anyone who can reach the port, so keep the port on a private network). Add `-v ~/soma-server/apk:/apk:ro -e SOMA_APK_DIR=/apk` to the `docker run` above (without Docker: `--apk-dir`). To publish a new build run `android/scripts/publish-apk.sh` (builds the viewer bundle and the APK, runs the unit tests, uploads over ssh; `--no-tests` and `--no-build` skip steps, `SOMA_DEPLOY_HOST` and `SOMA_DEPLOY_DIR` name the server and folder). Or copy any `.apk` into that folder yourself. Then open `http://<server>:8787/dl` on the phone.

**Cloud save and export.** Add `-v ~/soma-server/data:/data -e SOMA_DATA_DIR=/data` (the folder must be writable by uid 10001: `sudo chown 10001 ~/soma-server/data`) and the server also keeps the app's designs: the conversation, `model.py`, the built GLB and STEP, the reference photos and pinned versions, under `/data/designs/<id>/`. Back that folder up like any other data. The same server makes the export files (`POST /v1/export`: STEP, and STL, 3MF, OBJ as a zip with one file per part, GLB). Without `SOMA_DATA_DIR` the app still works and keeps everything on the phone; Save and sync then report that the server has no storage.

Reach it from the phone over Tailscale (`https://<machine>.<tailnet>.ts.net`, `tailscale serve` terminates HTTPS) or a reverse proxy with HTTPS. The token travels in an `Authorization` header, so do not expose the server over plain HTTP outside a network you trust. This build has the server's address and token compiled in (see "Personal build" below); Settings only has a Test server button.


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

## Tested

Windows, with an emulator (Pixel 9 image, software rendering) and unit tests, and by hand on a real Pixel 10 with a live ChatGPT Plus sign-in against the Docker image on a home server: reference camera, prompt with photos, build, 3D view, Section and Explode. Not confirmed yet: that a job finishes while the phone is in standby, and the finished-job notification. Windows is the only development system. See the changelog for the current state.
