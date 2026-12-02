# Port map

Goal: replace the Electron app in `app/` with a Rust app on GPUI. `python/soma` stays Python. See `DECISIONS.md` (ADR-001 to ADR-008). Measured state: `rust-anything map --write` generates `PORT_MAP.md`.

A session claims a unit here before starting (`claimed by <session> <date>`) and marks it `done` with its gate result.

## Wave 0: logic crates (rust-anything record, diff, gate)

| Unit | Source | State |
| --- | --- | --- |
| shared | `app/src/shared/` (settings, units, editable, help, skillname, version, somaai, voice) | done 2026-12-03: `rust/crates/shared-rs`, 23 functions, diff 4180/4180, gate passed. Kept in TS by the bridge; `evalNumber` is ported by hand in `soma-core::units`, still to port: `cleanSettings`, `applyPatch`, `openTabTitle`, `isEffort` and the constant tables |
| preload contract | `app/src/preload/`, `app/src/shared/types.ts` | open (becomes Rust types, no bridge) |

## Wave 1: main-process logic

| Unit | Source | State |
| --- | --- | --- |
| project format | `projects.ts`, `zip.ts`, `workspace.ts`, `folders.ts`, `openlock.ts` | partly: `zip.ts`, `openlock.ts`, `files.ts`, `workspace.ts` (without its skill-copy logic, which needs `skills.ts`) and the open/save part of `projects.ts` done in `crates/soma-core` (Rust tests only, I-010). Export and history UI, `folders.ts` (partly) open |
| git | `git.ts` | done in `crates/soma-core/src/git.rs` with the system `git` (I-011), Rust tests only |
| build and previews | `build.ts`, `previews.ts`, `measure.ts`, `dxf.ts`, `drawings.ts`, `animations.ts` | open |
| params, packages, components | `params.ts`, `packages.ts`, `components.ts` | `params.ts` done in soma-core; `packages.ts`, `components.ts` open |
| agents, terminals, skills | `agents.ts`, `terminals.ts`, `skills.ts`, `skilllibrary.ts` | `agents.ts` done in soma-core; the rest open |
| external agents | `external.ts`, `bridge.ts`, `render.ts` | open |
| app services | `settings.ts`, `storage.ts`, `about.ts`, `updates.ts`, `help.ts`, `log.ts`, `files.ts`, `watcher.ts` | `settings.ts` (with `cleanSettings`, `applyPatch`), `storage.ts`, `paths.ts` done in soma-core; the rest open |
| SOMA AI and voice | `somaai.ts`, `somaaiauth.ts`, `voice.ts`, `voiceworker.ts` | `somaai.ts` client, policy and chat log done in soma-core and the chat panel (ADR-005 verified with the real pi); sign-in and voice open |

## Wave 2: GPUI shell

Windows, start page, project and version panels, file tree, settings, help, tutorial, compact layout. State: started in `rust/app` (recent models, new model, file tree, editor, versions, status). Settings pages, help, tutorial, compact layout, menus, multi-window open.

## Wave 3: terminal and editor

`terminals.ts`, `code.ts`, `markdown.ts`, `pdfview.ts`, `dxfview.ts`. State: terminal, code editor and Markdown done in `rust/app`; PDF and DXF open (I-014).

## Wave 4: viewer

Viewer, view cube, section, explode, measure, markup stay three.js in a `wry` webview (ADR-008, supersedes ADR-003, pending the Phase 0 spike). GPUI side: `tree.ts`, `fileview.ts`, message interface. State: webview viewer and the typed message interface done (`rust/viewer`, `rust/app/src/viewer.rs`); tools open (I-016).

## Wave 5: analysis, animation, drawings

`animtool.ts`, `animpanel.ts`, `animdata.ts`, `overlay.ts`, `resulttool.ts`, `resultview.ts`, `analysispanel.ts`, `videoview.ts`, `drawings.ts`, `drawlink.ts`, render window. State: `animations.ts` and `drawings.ts` list readers and the build scheduler done in soma-core; panels open.

## Open questions

- Packaging and auto-update to replace electron-builder and `updates.ts`.
- Bundling Node for pi (ADR-005) and the Python runtime from `build_runtime.py`.
- How the 40 existing Electron test suites map to Rust tests and screenshot checks.

## Out of scope

`python/soma/` (ADR-001), `design/` drafts, the pi agent itself.
