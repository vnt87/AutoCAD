# Roadmap: SOMA on Rust and GPUI

Plan for the port in `DECISIONS.md` (ADR-001 to ADR-008). `MAP.md` tracks claims and state per unit. Sizes are relative effort (S, M, L, XL), not calendar time. Every phase ends at a checkpoint where work stops for the maintainer's go-ahead (ADR-007).

## Phase 0: Foundation and risk spikes (M)

Goal: prove the three risky assumptions before building on them.

1. Cargo workspace in `rust/` (`rust/app`, logic crates beside it), CI job on macOS, Windows and Linux (`cargo fmt`, `clippy -D warnings`, `cargo test`).
2. GPUI spike: a window with `gpui-component` (editor, tree, tabs, resizable panels). Confirm the pinned GPUI version builds on all three systems.
3. Viewer spike, A/B on the same `model.glb` from `soma build`: (A) the existing three.js viewer in a `wry` child webview inside the GPUI window, (B) a native wgpu element with orbit, pan and zoom. For A check resize and focus sync, keyboard shortcuts, message passing, stacking order against GPUI popups, and X11, Wayland, Windows and macOS behavior. Decides whether ADR-008 holds or a new ADR restores native wgpu.
4. Sidecar spike: start `pi` in RPC mode from Rust, send one prompt, stream the reply. Start `soma serve` and call it. Decides whether ADR-005 holds.
5. Pin versions in `rust/research/pins.md` (GPUI, gpui-component, wgpu, alacritty_terminal).

Exit: the spikes run and an ADR records the viewer choice, or supersedes any other decision a spike broke.

## Phase 1: `shared` logic crate (S)

`app/src/shared/` (849 lines): settings defaults and validation, units, editable, help, skillname, version, somaai and voice tables. Pure functions, first run of record, diff and gate. Risks: 25 non-`regex` patterns (`fancy-regex`), JS number formatting (`js::number_to_string`), ordered keys (`indexmap`).

Exit: `gate` passes, `rules` file started, glossary extended.

## Phase 2: `main` logic crates (XL)

Ported one unit at a time, lowest dependency first, each with `--end-state scaffold`.

| Order | Unit | Source | Size |
| --- | --- | --- | --- |
| 2.1 | Project format | `zip.ts`, `workspace.ts`, `folders.ts`, `openlock.ts`, `files.ts` | M |
| 2.2 | Git | `git.ts` (forward-only commits, `GitRepo` serialization, E35) | M |
| 2.3 | Projects | `projects.ts` (save, open, history, export) | L |
| 2.4 | Build and previews | `build.ts`, `previews.ts`, `measure.ts`, `dxf.ts` | L |
| 2.5 | Params, packages, components | `params.ts`, `packages.ts`, `components.ts` | M |
| 2.6 | Drawings and animations data | `drawings.ts`, `animations.ts` | M |
| 2.7 | Agents, terminals, skills | `agents.ts`, `terminals.ts`, `skills.ts`, `skilllibrary.ts` | L |
| 2.8 | External agents | `external.ts`, `bridge.ts`, `render.ts` | M |
| 2.9 | App services | `settings.ts`, `storage.ts`, `about.ts`, `updates.ts`, `help.ts`, `log.ts`, `watcher.ts` | M |

Behavior to hold: ZIP layout and Git trailers (including the old German forms), `output/` not counting as an unsaved change, ASCII STEP names, `resolveInside` for every file access, backups instead of silent overwrites (`workspace-backups/`).

Exit per unit: `diff` N/N, `gate` green, `MAP.md` updated. Exit for the phase: every logic unit done.

## Phase 3: GPUI shell (L)

Replaces `main.ts`, `ui.ts`, `style.css` and the HTML. Start page (Recent, New model, Open), window and multi-window handling (`--soma-window`, `--soma-headless`), menus and `shortcuts.ts`, file tree, versions panel, settings pages, help, tutorial, compact layout, colour tokens from `style.css` (orange action, violet preview, green/yellow/red status), icons from `icons.ts` as SVG assets (no emoji).

Exit: open, edit, save and history for a project work without the viewer. Screenshot checklist in `rust/parity.md` for each screen.

## Phase 4: Terminal, editor and document views (L)

- Terminal: `alacritty_terminal` plus `portable-pty`, agent launch from `agents.ts` logic.
- Code editor: `gpui-component` editor with Python highlighting, search, autocomplete (replaces CodeMirror).
- Markdown, PDF (`pdfium-render`) and DXF views.
- Parameter panel (done, I-026) and skills panel.

Exit: a user can run an agent in the terminal and edit `model.py` in the Rust app.

## Phase 5: 3D viewer (L with the webview, XL if native wgpu)

Default per ADR-008: the existing three.js viewer runs in a `wry` webview.

1. Webview host: embed, resize, focus and keyboard handoff, GLB loading from the project folder.
2. Message interface between Rust and the viewer: selection, tree, camera, measure requests to `soma serve`, section, explode, markup, animation overlays. Define it as typed messages shared with `rust/app`.
3. Strip the Electron-specific parts from the viewer code (preload bridge, IPC calls) and replace them with the message interface.
4. GPUI side: structure tree, panels and toolbars outside the viewer area, STEP preview and mesh file viewing.
5. Linux and Wayland verification, or a documented limitation.

Fallback if the spike fails: native wgpu in a GPUI element (GLB with `gltf`, BVH picking, then view cube, measure, section, explode, markup), back to XL.

Exit: every viewer tool in the parity list works on the sample models.

## Phase 6: Analysis, animation and drawings (XL)

`animtool`, `animpanel`, `animdata`, `overlay`, `resulttool`, `resultview`, `analysispanel`, `videoview` (media decode, replaces mediabunny). Viewer-side parts (`overlay`, animation tools) stay in the webview under ADR-008, the panels are GPUI, the render window and `soma render`, the Drawings document and its 3D link (`drawings.ts`, `drawlink.ts`).

Exit: animation and FEM suites' scenarios pass against the Rust app.

## Phase 7: SOMA AI and voice (L)

Chat UI (`chat.ts`, `aiparts.ts`, `aisettings.ts`), pi sidecar lifecycle (one process per open model), permission prompts, provider sign-in flows, model menu, voice input (`sherpa-rs`, model download on first use).

Exit: ask, tool call with permission, answer, and voice dictation work end to end.

## Phase 8: Hardening, packaging, cutover (L)

1. Port or replace the test suites: the 40 Electron suites map to Rust tests (logic crates), screenshot tests for the shell, and scripted scenarios for viewer and panels. Record the mapping in `rust/parity.md`.
2. Packaging for macOS, Windows and Linux replacing electron-builder; bundle Python runtime (`build_runtime.py`), Node for pi and the built viewer bundle; check each OS's webview runtime; code signing and the update check (`updates.ts`).
3. Update user guide images and `soma-app.md`, `CHANGELOG.md`, `README.md`, `app/README.md`, `CLAUDE.md` structure section, `THIRD_PARTY_NOTICES.md`.
4. Run both apps side by side on real projects, fix differences, then the maintainer decides cutover. The Electron app stays as reference until then. Write `rust/cutover.sh` for the steps only the maintainer can do.

## Cross-cutting rules

- Run `rust-anything rules` before each unit and add every correction with `rules --add`.
- A recorded case is never changed to make a port match.
- Faithful first, idiomatic after `diff` passes.
- Report outcomes honestly: this machine is macOS and Windows and Linux stay untested until someone runs them.
- Update `MAP.md` at each checkpoint and write `HANDOFF.md` for the next session.

## Main risks

| Risk | Phase | Mitigation |
| --- | --- | --- |
| `wry` webview limits: stacking order, focus, Linux Wayland | 0, 5 | A/B spike in Phase 0, all viewer chrome inside the webview, native wgpu as fallback |
| App is not pure Rust (viewer stays TypeScript) | 5, 8 | Message interface keeps a later native viewer possible |
| GPUI API churn | all | Pin versions, upgrade only at checkpoints |
| `gpui-component` editor lacks features (autocomplete, search) | 4 | Check at the Phase 0 spike, fall back to a smaller editor |
| Behavior drift in project format | 2 | Recorded cases on real `.soma` projects, round-trip tests |
| Bundle size and packaging with Python and Node sidecars | 8 | Measure early in Phase 0 |
| Windows and Linux unverified | all | CI builds, ask maintainer or contributors to test |
| Scope: UI is a rewrite, not a port | 3 to 7 | Parity checklist, one panel at a time, checkpoint after each phase |

## Status (2026-12-14)

| Phase | State |
| --- | --- |
| 0 Foundation and spikes | Done with gaps. Workspace and CI file exist. GPUI 0.2.2 + `gpui-component` 0.5.1 build and run (newer ones need nightly, I-001). The webview viewer works end to end (page, script and model files through a custom protocol, typed messages both ways, `SOMA_SELFTEST`). The real `pi` answers in RPC mode through the Rust client (ADR-005 holds). `soma serve` verified against the real CLI. The native wgpu comparison was not done (I-007) |
| 1 `shared` | Done: 23 functions, 4180/4180, gate passed. `evalNumber` hand-ported (`soma-core::units`); the rest per I-008 |
| 2 `main` logic | Largely done in `soma-core`: project format incl. `folders`, git, build (cancellable), previews, measure, dxf, drawings, animations, analysis, export, params, packages, components, skills + library, agents, somaai + sign-in + external agents + render jobs, settings, storage, updates, cqio, pdfpages, treeview, chatview, buildrun. Verified by Rust tests (202 + 69 + 11 green on Windows, 2026-12-14); recorded cases still open (I-010) |
| 3 GPUI shell | Built: shell after the Electron skeleton, start page (`start_ui.rs`), project ops, versions, settings pages, help with pictures and the tutorial buttons, tour (`tour.rs`), compact layout, agent area with terminals (`agent_tabs.rs`), file tree with tabs and live refresh (`filetree_ops.rs`). Audited 2026-12-14 at 96.5 percent (`audit.md`). Not seen on screen (I-013) |
| 4 Terminal, editor, documents | Terminal, code editor and Markdown done; the PDF view (`pdf_view.rs` via `soma_core::pdfpages`/pypdfium2) wired 2026-12-14 (I-040); a DXF from the tree opens in the Drawings view |
| 5 Viewer | Done: webview viewer with navigation presets, display toggles, standard views, view cube, structure tree with component marks, section, explode, exact measure via `soma serve`, markup, file previews, F3 and the draggable tool cards; verified by the self test (macOS and Windows) |
| 6 Analysis, animation, drawings | Panels, playback, result and animation overlays, the videos list and `soma render` stills done. Open: the video encode (AM03/X11), the FEM run (CalculiX never fetched, I-031) and the sheet PDF (D02, `pdfpages` could do it) |
| 7 SOMA AI and voice | Chat, permissions, ask_user forms, model menu, usage, sign-in flows, external agents and headless windows done. Voice out of scope (maintainer decision). The sign-in browser flow needs Node and was verified with fake helpers only (I-029) |
| 8 Hardening and cutover | CI workflow, `parity.md`, `cutover.sh`, packaging scripts, `THIRD_PARTY_RUST.md`. 2026-12-14: the first Windows build, the first full workspace test run on Windows (green) and the first Windows self test (green, I-040). Open: the CI run itself, the Linux and Windows packages on their systems, signing, the bundled runtimes, cutover |
