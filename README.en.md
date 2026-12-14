# SOMA on Rust and GPUI

**English** · [Tiếng Việt](README.md)

> The main README of this fork is the Vietnamese [README.md](README.md). This page is the English version of the earlier text.

A port of **SOMA** (*Solid Object Modeling with Agents*) from Electron to a native Rust app on [GPUI](https://www.gpui.rs). SOMA is a desktop app for designing parametric 3D models together with an AI agent: you describe the part, the agent writes it as Python code with [CadQuery](https://github.com/CadQuery/cadquery), SOMA builds it and shows the result, you look, measure and point at what is wrong, and the agent changes the code.

This is a fork of [Kai-Jungsthoefel/SOMA](https://github.com/Kai-Jungsthoefel/SOMA). The original Electron app and its releases live there. This repository keeps that app in `app/` as the reference for the port and adds the Rust app in `rust/`.

![SOMA on GPUI showing a 14-part console case, the file tree and the agent panel](docs/images/rust-port.png)

## Status

Work in progress. The Rust app opens, builds and shows models, but it is not at feature parity with the Electron app yet, and nobody has released it.

- Developed and tested on macOS only. Windows and Linux have not run the app (the continuous integration workflow has never run either)
- No installer you can download. Run it from source (below)
- The window layout follows the Electron app: top bar, rail, file tree, code column, 3D viewer with history strip, agent column
- Not done yet, in rough order: exact measuring in the viewer, STEP and mesh preview, animation playback, the analysis and drawings views, sign-in to SOMA AI with ChatGPT or GitHub Copilot, voice input, a bundled Python and Node, code signing

`rust/ISSUES.md` lists every open problem, `rust/ROADMAP.md` the phases, `rust/parity.md` what replaces which Electron test.

## What works today

- Open and save `.soma` model files, open a folder as a model, history with restore, export as ZIP or STEP
- Build with the Python environment (`soma build`) and show the result in the 3D viewer, with automatic rebuilds when the code changes
- The viewer is the Electron app's three.js code in a webview: view cube, parts tree, section, explode, markup
- Code editor with Python highlighting, Markdown preview and a terminal
- SOMA AI chat through the `pi` agent: permission questions, model menu, earlier conversations
- Settings, skills for the agent, components, a guided tour, a layout for narrow windows

## How it is built

- `rust/crates/shared-rs`: the Electron app's `src/shared` code, ported with [rust-anything](https://crates.io/crates/rust-anything) and checked against 4180 recorded cases of the original
- `rust/crates/soma-core`: the logic of `app/src/main` (projects, Git, builds, settings, SOMA AI client) as plain Rust with tests
- `rust/app`: the GPUI window
- `rust/viewer`: the 3D viewer, bundled from the Electron renderer code and shown in a [wry](https://github.com/tauri-apps/wry) webview inside the window
- `python/soma` stays Python and runs as a subprocess, so existing models keep working

The decisions behind this are in `rust/DECISIONS.md`, a guide for the next person working on it in `rust/HANDOFF.md`.

## Run from source

Needs a recent stable Rust, Node.js 22 (only to rebuild the viewer), Python 3.12 with [uv](https://github.com/astral-sh/uv), and on macOS the Metal toolchain (`xcodebuild -downloadComponent MetalToolchain`).

```
# Python environment with CadQuery and soma
uv venv --python 3.12 ~/.venvs/soma
uv pip install --python ~/.venvs/soma/bin/python -r python/requirements-base.txt
uv pip install --python ~/.venvs/soma/bin/python -e python

# run the app
cd rust
SOMA_PYTHON=~/.venvs/soma/bin/python cargo run -p soma-app
```

The app keeps its data in its own folder (`SOMA-rs`), separate from the Electron app. Run the tests with `cargo test --workspace` in `rust/`. If you change `rust/viewer/src`, run `npm install` and `npm run build` in `rust/viewer` before `cargo build`. The Electron app still runs as before, see [app/README.md](app/README.md).

## License

Free software under the [GNU General Public License v3.0](LICENSE) or any later version, like the original. The [SOMA Model Exception](MODEL-EXCEPTION.md) applies: what you design with SOMA is yours, and exported files like STEP or STL are not affected by the GPL. SOMA is by Kai Jungsthoefel, see the [original repository](https://github.com/Kai-Jungsthoefel/SOMA) and [somacad.app](https://somacad.app). Third-party components keep their own licenses, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
