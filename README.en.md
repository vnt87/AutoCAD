<p align="center"><img src="docs/images/lazycad-icon.png" alt="LazyCAD icon" width="128"></p>

<h1 align="center">LazyCAD</h1>

**English** · [Tiếng Việt](README.md)

> The main README of this fork is the Vietnamese [README.md](README.md). This page is its English version.

**LazyCAD** is a desktop app for designing parametric 3D models together with an AI assistant. You describe the part, the assistant writes it as Python code with [CadQuery](https://github.com/CadQuery/cadquery), and LazyCAD builds it and shows the result in the window. You orbit, measure, point at what is wrong and ask the assistant to fix it. Your model is always real, editable source code, so changing one dimension updates the whole model.

LazyCAD is a renamed fork of [SOMA](https://github.com/Kai-Jungsthoefel/SOMA) (*Solid Object Modeling with Agents*) by Kai Jungsthoefel. **What sets this fork apart: the main app is a complete rewrite in Rust**, in [`rust/`](rust/). No Electron: one native program with an interface drawn by [GPUI](https://www.gpui.rs), faster to start and much lighter than a bundled browser. The original Electron app stays in [`app/`](app/) as a reference.

<table>
  <tr>
    <td width="50%"><img src="docs/images/rust-dark.png" alt="LazyCAD in dark mode, Vietnamese interface"></td>
    <td width="50%"><img src="docs/images/rust-light.png" alt="LazyCAD in light mode, Vietnamese interface"></td>
  </tr>
  <tr>
    <td align="center"><sub>Dark mode (native Rust 3D viewport)</sub></td>
    <td align="center"><sub>Light mode (native Rust 3D viewport)</sub></td>
  </tr>
</table>

## Why a rewrite in Rust

- **One native program.** No Chromium, no Node in the interface process. The window, file tree, code editor, terminal and panels are drawn directly by GPUI.
- **Separate, tested logic.** Project handling, Git, builds and settings live in the `soma-core` library, independent of the interface, with more than 200 tests.
- **Existing models keep working.** The `soma` library and CadQuery are still Python, run as a child process, so current `.soma` files and `model.py` need no changes.
- **Two 3D views.** The default is still three.js (view cube, section, explode, measure, markup) in a webview. There is also a **3D viewport written in Rust** (wgpu, rendered offscreen and shown in the window as an ordinary element), switched on with the environment variable `SOMA_VIEWER=native`. It runs section, explode, measure, markup, animation, analysis results, the drawing link and video playback, and because it is not a separate window, menus and floating panels can lie over it. Only tested on Windows so far, and not the default yet. Details in [rust/NATIVE-VIEWER.md](rust/NATIVE-VIEWER.md) and [rust/NATIVE-VIEWER-LOG.md](rust/NATIVE-VIEWER-LOG.md).

## Light and dark mode, and Vietnamese

- **Light / dark:** click the sun or moon icon in the top bar and the interface changes at once, including the 3D viewer, the terminal and the menus. There are only two modes, none that follows the system.
- **English / Vietnamese:** click the `EN` / `VI` button next to it to change the language instantly.
- Both are also under **Settings, General, Appearance**, and are remembered for the next start.
- The translation covers the app's menus, buttons, dialogs, hints and messages. Text sent to the agent and the skill documents stay English because the agent reads English.

## About the name

The interface, the documents and the installers say **LazyCAD**. Some technical names stay `soma` so that old models and tools keep working: the `.soma` file format, the `soma` library and command (`soma build`, `soma mcp`, ...), the `SOMA_*` environment variables, the crate names (`soma-app`, `soma-core`) and the data folder `SOMA-rs`. They can change gradually in later versions.

## Features

- Open and save `.soma` model files (Git inside), open a folder as a model, version history with restore, export to ZIP, STEP, STL, 3MF and more
- Builds with Python (`soma build`), rebuilds whenever the code changes, shows the result in the 3D viewer with a part tree
- A **Parameters** panel to change dimensions without editing code
- Measure, section, explode and markup tools to show the assistant what to fix
- **Edit directly**: click a part and change its sizes, pull a face by its handle, pin a note to a spot for the assistant, or draw a shape on a face and cut it in or add it on
- **Make**: choose your 3D printer, see the parts on its bed with the spots that may go wrong, save a colored 3MF, a list of parts to make and to buy, assembly steps in 3D, outlines at 1:1 on paper
- **Try it**: the model with weight and friction, pull its parts and tilt the floor. A **stress test** by clicking faces, and "Does it stand?"
- Start from a STEP, FreeCAD, DXF, SVG or mesh file, and share a model as one HTML page that opens offline in any browser
- Code editor with Python highlighting, Markdown, PDF and DXF previews, and an integrated terminal
- **LazyCAD AI**: the built-in assistant (runs through `pi`), asks permission before it works, or use your own agent such as Claude Code, Codex, OpenCode or Gemini CLI in the terminal
- Strength analysis (FEM with CalculiX), animation, technical drawings, skills for the agent, assembled components
- Lets external agents control LazyCAD through an MCP server (`soma mcp`)
- A layout for narrow windows

## Android app

[**LazyCAD Mobile**](android/README.md) (folder [`android/`](android/), Kotlin and Jetpack Compose) turns a text description or a few reference photos into a 3D model on your phone.

<table>
  <tr>
    <td width="25%"><img src="docs/images/android-camera.png" alt="Reference photo camera with a rule-of-thirds grid"></td>
    <td width="25%"><img src="docs/images/android-prompt.png" alt="New design screen with two photos and a prompt"></td>
    <td width="25%"><img src="docs/images/android-model.png" alt="The generated printer model in the 3D viewer"></td>
    <td width="25%"><img src="docs/images/android-explode.png" alt="The model in exploded view"></td>
  </tr>
  <tr>
    <td align="center"><sub>Reference photo camera</sub></td>
    <td align="center"><sub>Prompt with photos</sub></td>
    <td align="center"><sub>Model in 3D</sub></td>
    <td align="center"><sub>Exploded view</sub></td>
  </tr>
</table>

- **From photos or text to a model:** describe the part, or take and pick a few reference photos. The language model (sign in with ChatGPT, or any OpenAI-compatible endpoint such as OpenRouter, Ollama or vLLM) writes the CadQuery code, and can ask you questions when something is missing.
- **Reference camera:** a rule-of-thirds grid, a center mark, a sensor-based level and a 1:1 square frame help you take accurate photos. The volume keys take the picture.
- **Jobs run on the server:** the phone only sends the request. The build server ([`python/soma/server.py`](python/soma/server.py), run in a container) writes the code, builds and fixes errors until it is done, so a sleeping screen or another app in front does not interrupt it. A notification tells you when it is finished.
- **3D viewer:** the same three.js code as the desktop app, with **Section** and **Explode**, and a thumbnail of the model in the conversation.
- **Make, Try it, Stress:** parts and assembly steps, the model on a floor with physics, and a stress test by tapping faces. They need the current version of the build server.
- **Save, export and share:** designs, photos and versions sync to your own server, and export to STEP, STL, 3MF, OBJ or GLB. A design can also be shared as a page to look at, as a file or as a link on your server that you can stop.

There is no prebuilt APK to download: build, server and install steps are in [`android/README.md`](android/README.md). The app has been tried on a real Pixel 10 and a Windows emulator.

## Architecture

The diagram shows the parts of the project and how they talk to each other.

```mermaid
flowchart TB
    user(["User"])

    subgraph RUST["rust/ — the main app (Rust)"]
        direction TB

        subgraph APP["rust/app — GPUI shell (soma-app)"]
            direction LR
            shell["Window, top bar, menus<br/>(shell, menus)"]
            panels["Panels<br/>files · parameters · versions · analysis<br/>animation · drawings · skills · help"]
            settings["Settings<br/>theme.rs (light/dark)<br/>i18n.rs (EN/VI)"]
            term["Terminal<br/>alacritty_terminal + PTY"]
            chat["LazyCAD AI chat<br/>and agent tabs"]
        end

        subgraph VIEW["rust/viewer — 3D viewer"]
            three["three.js in a wry webview<br/>part tree · section · explode<br/>measure · markup · animation"]
        end

        subgraph CORE["rust/crates/soma-core — logic, independent of the UI"]
            direction LR
            proj["Projects<br/>projects · zipio · git<br/>workspace · folders"]
            build["Build<br/>build · buildrun · params<br/>previews · measure"]
            cfg["Settings and data<br/>settings · storage · paths"]
            ai["Agents<br/>agents · somaai · skills<br/>aiauth · updates"]
            eng["Analysis and documents<br/>analysis · drawings · dxf<br/>animations · render · export"]
        end

        shared["rust/crates/shared-rs<br/>shared code, ported from app/src/shared"]
    end

    subgraph PY["python/soma — library and CLI (child process)"]
        direction TB
        cq["CadQuery · OCCT<br/>add_part · param · component"]
        cli["soma build · export · render<br/>analyze · drawing · mcp"]
        fem["FEM with CalculiX"]
    end

    files[("Model file .soma<br/>model.py · Git · output/")]
    out[("STEP · GLB · model.map.json")]

    subgraph AGENTS["AI agents"]
        somaai["LazyCAD AI<br/>pi (Node, RPC)"]
        ext["Claude Code · Codex · OpenCode<br/>run in the terminal"]
        mcp["External agents<br/>through soma mcp"]
    end

    legacy["app/ — the original Electron app<br/>kept as a reference"]

    user --> APP
    APP <-->|"JSON messages"| VIEW
    APP --> CORE
    CORE --> shared
    CORE -->|"spawns process"| PY
    cq --> out
    cli --> out
    fem --> cli
    out -->|"GLB"| VIEW
    CORE <--> files
    PY <--> files
    chat <--> somaai
    term <--> ext
    mcp -->|"bridge bridges/pid.json"| APP
    ext -.->|"edits model.py"| files
    somaai -.->|"edits model.py"| files
    legacy -.->|"compare behavior"| RUST

    classDef main fill:#fff3e0,stroke:#e5800f,color:#1b2027
    classDef outer fill:#eef0fb,stroke:#5a67e0,color:#1b2027
    class APP,VIEW,CORE,shared main
    class PY,AGENTS outer
```

Folder structure:

```
rust/
  app/             GPUI shell: window, panels, theme.rs, i18n.rs, i18n_vi.rs, menus.rs, terminal.rs
  crates/
    soma-core/     logic: projects, Git, builds, settings, agents, analysis, drawings
    shared-rs/     code shared with the Electron app, checked against 4180 recorded cases
  crates/viewer-rs/ the 3D viewport in Rust (wgpu), optional with SOMA_VIEWER=native
  viewer/          default 3D viewer (three.js), bundled by esbuild into dist/viewer.js
  vendor/gpui/     GPUI 0.2.2 with one small patch so Vietnamese does not wrap mid-word
python/soma/       library and CLI: build, export, analysis, drawings, MCP
app/               the original Electron app (reference)
docs/              images for the README
```

Design decisions are in [`rust/DECISIONS.md`](rust/DECISIONS.md), the roadmap in [`rust/ROADMAP.md`](rust/ROADMAP.md), the state of each part in [`rust/MAP.md`](rust/MAP.md), open problems in [`rust/ISSUES.md`](rust/ISSUES.md).

## Status

Work in progress, not released. The Rust app opens, builds, shows and edits models, but it is not at feature parity with the Electron app everywhere.

- **Tested on Windows only.** The build, the tests and the interface walk-through all ran on Windows. macOS was used early on, Linux has not been run by anyone.
- No installer to download yet, run it from source (below).
- Open work is listed in [`rust/ISSUES.md`](rust/ISSUES.md), for example exact measuring in the viewer, signing in to LazyCAD AI with ChatGPT or GitHub Copilot, voice input, a bundled Python and Node, code signing.
- The Vietnamese translation was written by an AI. It was checked in the running interface but no native speaker has read every sentence. If something sounds unnatural, open an issue or fix it in `rust/app/src/i18n_vi.rs`.

## Run from source

You need a recent stable Rust, Node.js 22 (only to rebuild the viewer), Python 3.12 and, on Windows, the Visual Studio Build Tools.

**Windows**

```powershell
# Python environment with CadQuery, soma and CalculiX (once)
powershell -File python/scripts/setup_env.ps1

# run the app
cd rust
$env:SOMA_PYTHON = "$env:LOCALAPPDATA\soma-dev\venv\Scripts\python.exe"
cargo run -p soma-app
```

**macOS / Linux**

```
uv venv --python 3.12 ~/.venvs/soma
uv pip install --python ~/.venvs/soma/bin/python -r python/requirements-base.txt
uv pip install --python ~/.venvs/soma/bin/python -e python

cd rust
SOMA_PYTHON=~/.venvs/soma/bin/python cargo run -p soma-app
```

To try the Rust 3D viewport, also set `SOMA_VIEWER=native` (Windows PowerShell: `$env:SOMA_VIEWER='native'`).

The app keeps its data in its own folder (`SOMA-rs`), separate from the Electron app.

**Tests and rebuilding the viewer**

```
cd rust
cargo test --workspace      # logic and interface tests
cargo clippy --workspace
cargo fmt --check

# after changing rust/viewer/src
cd viewer && npm install && npm run build
```

The Electron app still runs as before, see [app/README.md](app/README.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). When you add text to the Rust interface, wrap it in `tr("English text")` or `tf!(...)` and add the translation to `rust/app/src/i18n_vi.rs`. A test fails if you forget.

## License

Free software under the [GNU General Public License v3.0](LICENSE) or any later version, like the original SOMA. The [Model Exception](MODEL-EXCEPTION.md) applies: what you design with LazyCAD is yours, and exported files such as STEP or STL are not bound by the GPL. SOMA is by Kai Jungsthoefel, see the [original repository](https://github.com/Kai-Jungsthoefel/SOMA) and [somacad.app](https://somacad.app). Third-party components keep their own licenses, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The GPUI copy in `rust/vendor/gpui` is under the Apache 2.0 license.
