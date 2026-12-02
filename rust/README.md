# SOMA on Rust and GPUI

A port of the Electron app to Rust (ADR-001 to ADR-008 in `DECISIONS.md`). It lives next to the Electron app, which stays
as reference. `python/soma` stays Python.

| Folder | What |
| --- | --- |
| `app/` | `soma-app`, the GPUI shell: models, file tree, editor, terminal, viewer, SOMA AI chat |
| `crates/shared-rs/` | `app/src/shared/` ported with rust-anything (diff 4180/4180, gate passed) |
| `crates/soma-core/` | `app/src/main/` logic: paths, ZIP, Git, workspaces, files, settings, params, build, animations, drawings, SOMA AI client |
| `viewer/` | the three.js viewer that runs in the webview (`npm install`, `npm run build`; `dist/viewer.js` is checked in) |

Start with `HANDOFF.md` (what exists, how to work, what to do next). Plans and state: `ROADMAP.md`, `MAP.md`, `DECISIONS.md`, `GLOSSARY.md`, `ISSUES.md` (what is open and why), `parity.md`.

```
cargo test --workspace                 # logic crates and shell
cargo run -p soma-app                  # the app (own data folder: SOMA-rs)
SOMA_SELFTEST=/tmp/log cargo run -p soma-app   # opens, shows the demo model, logs the viewer's events, quits
PI_BIN=$(command -v pi) cargo test -p soma-core real_pi -- --ignored   # the real pi in RPC mode
```

On macOS the Metal toolchain is needed (`xcodebuild -downloadComponent MetalToolchain`). SOMA AI needs `pi`
(`SOMA_PI`) and its permission extension (`SOMA_PI_GUARD`); without the extension it does not start.
