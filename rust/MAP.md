# Port map

Goal: replace the Electron app in `app/` with a Rust app on GPUI. `python/soma` stays Python. See `DECISIONS.md` (ADR-001 to ADR-008). Measured state: `rust-anything map --write` generates `PORT_MAP.md`.

State re-checked 2026-12-14 against the code: `audit.md` is the measure (96.5 percent weighted, 191 DONE / 8 PARTIAL / 3 MISSING). The Windows build, the workspace tests and the self test ran here for the first time (I-040).

A session claims a unit here before starting (`claimed by <session> <date>`) and marks it `done` with its gate result.

## Wave 0: logic crates (rust-anything record, diff, gate)

| Unit | Source | State |
| --- | --- | --- |
| shared | `app/src/shared/` (settings, units, editable, help, skillname, version, somaai, voice) | done 2026-12-03: `rust/crates/shared-rs`, 23 functions, diff 4180/4180, gate passed. Kept in TS by the bridge; `evalNumber` is ported by hand in `soma-core::units`, still to port: `cleanSettings`, `applyPatch`, `openTabTitle`, `isEffort` and the constant tables |
| preload contract | `app/src/preload/`, `app/src/shared/types.ts` | open (becomes Rust types, no bridge) |

## Wave 1: main-process logic

| Unit | Source | State |
| --- | --- | --- |
| project format | `projects.ts`, `zip.ts`, `workspace.ts`, `folders.ts`, `openlock.ts` | done in `crates/soma-core` (`zipio`, `openlock`, `files`, `workspace` incl. the skill copies, `projects`, `folders`); the shell wires open, save, export and history (2026-12-14 re-check) |
| git | `git.ts` | done in `crates/soma-core/src/git.rs` with the system `git` (I-011), Rust tests only |
| build and previews | `build.ts`, `previews.ts`, `measure.ts`, `dxf.ts`, `drawings.ts`, `animations.ts` | done in soma-core (`build`, `buildrun`, `previews`, `measure`, `dxf`, `drawings`, `animations`, plus `analysis` and `export`); the viewer tools and the panels are wired in `rust/app` |
| params, packages, components | `params.ts`, `packages.ts`, `components.ts` | done in soma-core (`params`, `packages`, `components`, `units`); panels in `rust/app` (`params_panel.rs`, `components_panel.rs`) |
| tool cards (section, explode, selection, measure, build error, version and file banners) | `sectiontool.ts`, `explodetool.ts`, `measuretool.ts`, `extras.ts` | the tools stay in the webview (`rust/viewer/src/panels.ts` reports each card as `panel_state`, presses its hidden controls on `panel_cmd`); the panels are native in `rust/app` (`floating.rs`, `floating_cards.rs`) and float over the whole window; `holes.rs` cuts a hole in the webview's window under each panel (Windows only, ADR-009) |
| agents, terminals, skills | `agents.ts`, `terminals.ts`, `skills.ts`, `skilllibrary.ts` | done: `agents` in soma-core, the terminal in `rust/app` (`terminal.rs`, `agent_tabs.rs`), skills core plus `skills_panel.rs` and the library editor `skills_lib.rs` |
| external agents | `external.ts`, `bridge.ts`, `render.ts` | done: `somaai_external.rs` (routes), `external_cmds.rs` (start flags, headless, idle close), `render_job.rs` + `viewer/src/render.ts` (stills); video refused (I-031) |
| app services | `settings.ts`, `storage.ts`, `about.ts`, `updates.ts`, `help.ts`, `log.ts`, `files.ts`, `watcher.ts` | done: `settings` (with `cleanSettings`, `applyPatch`), `storage`, `paths`, `updates`, help with pictures (`help_images.rs`), about in the settings; the file watching is a stamp poll (`tree_tick`), no `notify` crate |
| SOMA AI and voice | `somaai.ts`, `somaaiauth.ts`, `voice.ts`, `voiceworker.ts` | done: client, policy, chat log, sign-in (`somaai_signin.rs`; the browser flow needs Node and was verified with fake helpers, I-029); voice out of scope (maintainer decision) |

## Wave 2: GPUI shell

Windows, start page, project and version panels, file tree, settings, help, tutorial, compact layout. State: built in `rust/app` (shell after the Electron skeleton, `start_ui.rs`, `project_ops.rs`, versions, `settings_pages.rs`, help, `tour.rs`, `compact.rs`, agent area `agent_tabs.rs`, file tree `filetree_ops.rs`); audited 2026-12-14 at 96.0 percent (`audit.md`). Not seen on screen (I-013).

Appearance (2026-12-14): `theme.rs` (light table, `set_light`), `i18n.rs` + `i18n_vi.rs` (about 820 Vietnamese texts), `menus.rs` (rebuilt on language change), `viewer/src/i18n.ts` (DOM translator in the viewer), settings key `appearance.theme|language` in `soma-core`, `vendor/gpui` (Vietnamese line wrapping).

## Wave 3: terminal and editor

`terminals.ts`, `code.ts`, `markdown.ts`, `pdfview.ts`, `dxfview.ts`. State: terminal, code editor and Markdown done in `rust/app`; the PDF view (`pdf_view.rs` via `soma_core::pdfpages`/pypdfium2) was wired 2026-12-14 (the `TreeUi` field it needs was missing before, I-040); a DXF from the tree opens in the Drawings view (`tree_open_dxf`).

## Wave 4: viewer

Viewer, view cube, section, explode, measure, markup stay three.js in a `wry` webview (ADR-008, supersedes ADR-003, pending the Phase 0 spike). GPUI side: `tree.ts`, `fileview.ts`, message interface. State: the webview viewer, the typed message interface and the tools are done (measure, markup, section, explode, view cube, part tree with component marks, F3, file previews); see `audit.md` and `ISSUES.md` I-024 to I-038.

Native viewport (ADR-010, 2026-12-14): `rust/crates/viewer-rs` (GLB load, orbit camera with the nav presets, fit, standard views, display flags, per-part colours and visibility, section clip plane, first explode offsets, wgpu offscreen render with MSAA and pipelined readback, `stats()` with the webview's keys) plus the spike window `rust/app/examples/native_spike.rs`. The Phase 0 gate passed (I-044); the webview stays the default and the fallback. Plan: `rust/NATIVE-VIEWER.md`, work log: `rust/NATIVE-VIEWER-LOG.md`. Phases 1 to 3 are in, behind `SOMA_VIEWER=native` (the webview stays the default): `app/src/viewport.rs` + `viewport/{chrome,select,tools,explode,measure,markup}.rs` (view, picking, tree, section, explode, measure, markup, tool dock), `viewer-rs/src/{pick,probe,section,explode,markup}.rs`. Simplified or missing: explode analysis and steps, markup text and editing, section rim picking, animation and results overlays, drawing link, video (see the log). Phase 4 (switch the default, delete `holes.rs` and `rust/viewer/`) is not started and needs the user's decision.

## Wave 5: analysis, animation, drawings

`animtool.ts`, `animpanel.ts`, `animdata.ts`, `overlay.ts`, `resulttool.ts`, `resultview.ts`, `analysispanel.ts`, `videoview.ts`, `drawings.ts`, `drawlink.ts`, render window. State: the panels, the playback, the result and animation overlays, the videos list and the `soma render` stills are done (`analysis_panel.rs`, `anim_panel.rs`, `videos.rs`, `drawings_view.rs`, `drawings_ext.rs`, `render_job.rs`); open: the video encode (AM03/X11), the FEM run (CalculiX never fetched, I-031) and the sheet PDF (D02, `soma_core::pdfpages` could do it).

## Open questions

- Packaging and auto-update to replace electron-builder and `updates.ts`.
- Bundling Node for pi (ADR-005) and the Python runtime from `build_runtime.py`.
- How the 40 existing Electron test suites map to Rust tests and screenshot checks.

## Out of scope

`python/soma/` (ADR-001), `design/` drafts, the pi agent itself.

Native viewport additions (Phase 3, `SOMA_VIEWER=native`): `crates/viewer-rs/src/anim.rs` (animation GLB: poses, camera, captions), `crates/viewer-rs/src/results.rs` (result GLB: per-vertex fields baked into the mesh, deformation, probes), `app/src/viewport/anim.rs`, `result.rs` and `drawing.rs` (the `anim_*`, `result_*` and `drawing_*` messages and their overlays).
