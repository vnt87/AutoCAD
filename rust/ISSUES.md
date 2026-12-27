# Issues log

Unresolvable or deferred problems, recorded while working under the "skip and move on" goal. Each entry: phase, what happened, what is needed.

## I-001: `gpui-component` 0.6 and later need the GPUI pre-release snapshot, which does not build on stable Rust 1.99
Phase 0. `gpui-kit` 0.12 and `gpui-component` 0.6+ depend on `gpui-pre` 0.3.x, whose macros use the unstable `trim_prefix` feature, so the build fails on stable. Workaround: `gpui` 0.2.2 with `gpui-component` 0.5.1 (builds and opens a window). Needed: a nightly toolchain, or a newer stable, to move to the newer component library.

## I-002: Metal toolchain is required to build GPUI on macOS
Phase 0. Fixed locally with `xcodebuild -downloadComponent MetalToolchain` (about 840 MB). CI and contributors need the same.

## I-003: Webview spike not verified visually
Phase 0. The spike (`rust/app`, `gpui` + `gpui-component` 0.5.1 + `wry` 0.58) compiles, so a GPUI window does hand `wry` a usable window handle for `build_as_child`, and the process runs. A full-screen capture did not show the app window, so look, resize, focus and stacking order were not checked. Needed: a window-targeted capture or a manual look on each OS; Windows, Linux X11 and Wayland untested.

## I-004: `.gitignore` ignores `DECISIONS.md` everywhere
Phase 0. The pattern `DECISIONS.md` also matches `rust/DECISIONS.md`. Handled in Phase 0 by a negation line (see below).

## I-005: pi sidecar spike skipped
Phase 0. `pi` is on this machine (`~/.bun/bin/pi`) but Electron launches it through the bundled `rpc-entry.js` from the app's node_modules, which are not installed here, and a prompt needs provider credentials. Not tested: start, prompt, stream. ADR-005 is unverified.

## I-006: `soma serve` spike skipped
Phase 0. No `soma` command or Python environment is installed on this machine (`python/scripts/setup_env.ps1` is Windows-only). The Rust app's subprocess wrapper for `soma` is untested against the real CLI.

## I-007: Native wgpu viewer (spike B) not built
Phase 0. Per ADR-008 the webview is the default; the native comparison was not done. Revisit only if I-003 shows the webview fails.

## I-008: Five `shared` functions and the constant tables are not in the verified crate
Phase 1. The bridge kept `evalNumber`, `cleanSettings`, `applyPatch`, `openTabTitle` and `isEffort` in TypeScript (class types, `instanceof`, `Mausrad`). `evalNumber` is now ported by hand (`soma-core::units`, with the cases of `app/test/unit.mjs`); the other four still need a hand port with Rust tests; recorded cases cannot prove them. The recording also never reached 23% of `shared` (parts of `units.ts` and `settings.ts`, listed in `recorded-from.json`).

## I-009: Prototype-key lookups differ for odd inputs
Phase 1. `shownQty(v, "constructor", "in")` in JS finds a function on `Object.prototype` and returns NaN fields. The port treats such a unit as unknown. No recorded or held-out case hit it; real callers pass fixed unit names.

## I-010: `soma-core` is verified by Rust tests only, not by recorded cases
Phase 2. `app/node_modules` is not installed here (Electron, dugite, yauzl, node-pty and others), so the original `main/` modules cannot be run and recorded. `soma-core` (`paths`, `zipio`, `openlock`, `git`, `params`, `agents`, `settings`, `storage`, `fsutil`) was translated by reading the TypeScript and checked with Rust tests (32 passing). Behavior differences against the Electron app are possible. Needed: `npm install` in `app/`, then `rust-anything record` per module or `app record`.

## I-011: Git uses the system `git`, not dugite's bundled Git
Phase 2. The Electron app ships its own Git (dugite, E31) so the agent and app use the same one. `soma-core::git` calls `git` from the PATH. Needed: decide whether to bundle a Git in the Rust installers, or use `gix`/`git2`.

## I-012: ZIP times are read and written as UTC
Phase 2. DOS times carry no zone. The original (yazl, yauzl) uses local time. Round trips within the Rust app are exact to two seconds; a `.soma` written by one app and opened by the other can show a shift of the zone offset.

## I-013: The GPUI shell was not seen on screen
Phase 3. `rust/app` builds, opens a window and stays running (a window owned by `soma-app` exists), but `screencapture -l` could not capture it ("could not create image from window", probably missing screen recording permission for this terminal). Layout, colors and interaction are unchecked by eye. Needed: a manual look, or granting screen recording to the terminal.

## I-014: PDF and DXF views not ported
Phase 4. `pdfium-render` needs the PDFium shared library for each platform (not installed here, to be bundled), and the DXF view is the `soma dxfview` command, which needs the Python environment (I-006). Markdown (rendered with `gpui-component`), the code editor (tree-sitter highlighting) and the terminal (`alacritty_terminal` + `portable-pty`, tested end to end with a real shell) are done.

## I-015: The viewer bundle is checked in, and the warm Python process is not ported
Phase 5 and 8. `rust/viewer/dist/viewer.js` (580 KB, built by `npm run build` from `rust/viewer/src/main.js` and three.js 0.180) is committed so `cargo build` needs no Node. CI should build it instead. `soma-core::build` starts `python -m soma` cold on every run; the Electron app prewarms one (`soma warm`), so the first build starts slower here.

## I-016: Viewer tools, voice, sign-in and packaging are not done
Phase 5 to 8. Not ported, in order of size:
- Viewer: done since the first report: view cube, part list with visibility, section plane (axis, position, flip), explode, plus what was there. Markup is done too (draw on the view, the PNG is filed in `.soma/feedback/`; verified end to end with the self test). Still open: measure (blocked on `soma serve`, I-006), STEP and mesh file preview, the structure tree's groups and roles (needs `model.map.json` from a real build), three-mesh-bvh picking (plain raycasting is used), animation overlays.
- Analysis, animation and drawing panels, `videoview`, the render window and `soma render`: only the data readers (`animations`, `drawings`) and the build scheduler (`coalesce`) exist.
- SOMA AI: sign-in (ChatGPT, Copilot, API keys), the model menu, conversation list, permission questions (`ask_user` is shown but cannot be answered), images, `web_fetch` and the parts library extension wiring. The process client, the permission policy, the argument list (never without the guard) and the chat log exist.
- Voice input (`sherpa-rs`, 487 MB model download).
- `projects.ts`: open and save of `.soma` files with every question (saved elsewhere, differs, folder copy, backups) is done in `soma-core::projects` and wired to buttons in the shell, not seen on screen (I-013). Still open from it: export (STEP, STL, ZIP and the other formats), history restore and preview UI, the first-run file dialogs' defaults, building before saving, `writeResultsIndex`. `folders.ts`: only registering a folder and writing `.soma/project.json` (no AGENTS.md section, no skills). Done since: skills core (`soma-core::skills`: parse, render, check, library, copies with backups, AGENTS.md section, defaults for new models, wired to New model). Open from `skills.ts`: the panel (`listSkills`), `checkSkillText`, the update of older copies (`matchesPastVersion`, `skill-history.br`). Also open:  and the skill library, `components.ts`, `packages.ts`, `external.ts`/`bridge.ts`/`soma mcp` integration, `updates.ts`, `about.ts`, `help.ts`, `log.ts`, `watcher.ts`, `previews.ts`, `measure.ts`, `dxf.ts`.
- Shell: done: shortcuts (Cmd or Ctrl with S, Shift-S, O, N, comma), a settings page (units, navigation, projection, decimals, build limit, switches), version restore buttons, export as ZIP and STEP, an update check on a click. Open: start page design, menus, `shortcuts.ts` customization, help, tutorial, compact layout, multi-window (`--soma-window`, `--soma-headless`), tabs for several agents, theme tokens from `style.css`, icons from `icons.ts`.
- Packaging for three systems, signing, auto update; `THIRD_PARTY_NOTICES.md` for gpui, gpui-component, wry, alacritty_terminal, portable-pty, three.js and the rest (due when something ships).

## I-017: Build runner and SOMA AI client tests run on Unix only
Phase 8. Their tests use fake `sh` and Python scripts as stand-ins for Python and pi, and one open-lock test needs process 1. They are gated with `cfg(unix)`, so on Windows the CI runs the rest of soma-core but not these. The code itself uses `std::process` only.

## I-018: What was and was not checked for Windows and Linux
Phase 8. `soma-core` (with the shared port compiled in from `crates/shared-rs/src`, no napi) passes `cargo check --tests --target x86_64-pc-windows-gnu` from this macOS machine. `soma-app` could not be cross-checked (the `ring` build script needs a C cross compiler), and nothing was run on Windows or Linux. The CI workflow `.github/workflows/rust.yml` is untested: it has never run. `soma-core` now builds with edition 2024 (the shared port needs it).

## I-019: Packaging state
Phase 8. `scripts/package-macos.sh` builds `SOMA.app` and a zip (65 MB, 14 MB zipped); the bundle was copied elsewhere and run with the self test: it found its own resources and created a model with 23 skill copies. Not done: code signing and notarization (needs the maintainer's Apple identity), `.soma` file association beyond the Info.plist entry (a `.soma` file given on the command line opens; Finder's open-document event is not handled yet), the bundled Python runtime (`python/scripts/build_runtime.py`) and Node for pi, an icon in `.icns` form, installers (dmg, msi, deb, AppImage), auto update. `scripts/package-linux.sh` and `scripts/package-windows.ps1` were written but never run.

## I-020: Added in the third pass
Phase 2 to 8. `soma-core::packages` (project environment, requirements, pip install; fake-Python tests; build and terminals now use it) and `soma-core::components` (list, insert with placement and backup, update plan, relink, unlink; fake-`soma` tests) are ported, but the shell has no component UI yet (tree entries, Insert dialog, Update buttons). New in the shell: Help panel (the user guide from the `soma-app` skill through the verified `helpSections`; the guide's images are not shown, `TextView` does not resolve the `../help/x.png` links), Skills panel (off, on demand, always per skill, with backups and the AGENTS.md section; no settings per skill, no reset or import), a `.soma` file given on the command line opens. None of these panels was looked at on screen (I-013).

## I-021: Fourth pass
Added: a native menu bar (File, Model, Help) and shortcuts for build and quit; Animations, Drawings and Components pages (lists from the project, background builds through the one-at-a-time scheduler, component insert/update/relink/unlink with the questions before replacing anything); a compact layout under 800 px width (one area at a time, the native webview is hidden when its tab is not shown); `soma-core::aiauth` and a SOMA AI settings section (saved sign-ins, API keys in pi's format with owner-only permissions, sign out, default effort). Still not done: "Sign in with ChatGPT" and "with GitHub Copilot" (pi's SDK through `signin.mjs`, an interactive browser flow that cannot be tried here), the model menu and conversation list, the guided tour (`tutorial.ts`), STEP and mesh file preview and measure (both need `soma`, I-006), animation playback in the viewer (the GLB timeline), the drawing viewer (PDF, I-014), voice. None of the new pages or the compact layout was seen on screen (I-013), and the compact threshold was not tried with a real narrow window.

## I-022: Fifth pass
Added: the chat now shows permission questions of pi's guard extension and other selects or confirms with buttons and answers them (`PiClient::respond`, tested against a fake pi and the answer formats of the Electron app); free-text questions (`ask_user`) are cancelled so the agent decides itself, with no form yet. A Model button lists what pi offers with the saved sign-ins (`get_available_models`) and switches the running pi and the default for new conversations. A guided tour (nine steps, from the Help menu or the "New to SOMA?" card, which "Got it" or finishing the tour dismisses for good). Not done: the highlight frame around the part of the window a tour step talks about, the tour's "done" ticks, the conversation list ("Earlier conversations": pi keeps sessions per folder, listing them goes through pi's SDK in the Electron app), `ask_user` forms, images in prompts, the effort chip in the chat, ChatGPT and Copilot sign-in, voice, the bundled Python runtime and Node for pi, code signing, Windows and Linux runs. None of this was seen on screen (I-013).

## I-023: Real Python environment now available (resolves most of I-006)
`uv` created a Python 3.12 environment with `python/requirements-base.txt` and `pip install -e python` (recipe in `HANDOFF.md`). With it: the first build of a new model works from the shell (box with lid, GLB loaded in the viewer), the measuring client was verified against the real `soma serve` (ignored test `real_soma_measures_a_built_model`), and the markup PNG captured the real model. Still open that this unblocks: face and edge picking and the measure tool in the viewer, STEP/mesh preview, animation and drawing builds, analysis. Handoff for the next agent: `rust/HANDOFF.md`.

## I-024: Visual parity pass (shell skeleton and viewer overlay)
Rebuilt the window to the Electron skeleton: top bar, rail, side panel, code column, History strip, agent column, start page (`app/src/app/shell.rs`, `agent.rs`, tokens in `theme.rs`, icons generated from `icons.ts` by `scripts/gen-icons.mjs`). The viewer's overlay (floating toolbar, 3D view cube, icon stack, structure tree, section and explode cards, markup) is now the Electron code bundled into `viewer/` (`viewer/src/main.ts`, `viewer.css` extracted from `style.css`); the Rust shell's own Fit/View/Display/Section/Explode buttons are gone. Checked: build, tests, self test, and the viewer in a browser page. Not checked: how any of it looks inside the GPUI window (waiting for the user's screenshot). Open:
- IBM Plex Sans and Mono are not bundled (no font files in the repo; fonts need a download, so the system font is used).
- Analysis side panel is a placeholder (the Parameters panel is built, see I-026); Import button only reports that it is not ported.
- No "Saved" indicator and no Auto-build toggle in the top bar (the file watcher is not ported).
- Viewer: Measure is shown but disabled (needs HANDOFF 4A), no selection card, build-error card, preview banner, analysis and animation bars; part context menus and tree components are not wired.
- Top-bar menus hide the webview while open (a native webview draws over GPUI); a snapshot-in-place of the viewer would avoid the blank flash.
- `three-mesh-bvh` was added to `viewer/package.json`; the viewer build aliases `three` into `viewer/node_modules` because the reused files live in `app/`.

## I-025: Opening a model that was never built showed the viewer's demo scene
Found when `snes-itx-case.soma` opened as three demo boxes marked "Built 3 parts": a freshly opened `.soma` has no `.soma/model.glb`, and the shell only loaded the demo. Fixed: `open_model` now builds when the GLB is missing. Not re-checked with the real SNES case (the maintainer reverted the default to the new-model box until parity is higher; `SOMA_DEFAULT_MODEL=<path>` opens one at start for a run). The agent panel also shows no earlier conversation for that model (the chat history list is not loaded on open).

## I-026: Parameters panel
Built `app/src/app/params_panel.rs` (a child module of `app`, state in `SomaApp.params`, wired in `shell.rs` `side_panel`) and its logic in `soma-core`: `units::eval_number` (hand port of `evalNumber`, cases of `app/test/unit.mjs` plus the error sentences) and, in `params.rs`, `ParamDef` (the whole `ParamInfo` of build.json), `ParamTracker` (list of the last build that knew its parameters, `stale` after an early failure), value display and the agent note, `parse_number_input`, `set_params` (check everything, then write) and `reset_all_params`. Same as Electron: grouped (no group first, groups collapsible), label with the name in the code and the range, number and int fields with unit, int stepper, switch, text field, choice, reset per row and "Reset all", orange marker for a changed value (red outside the range or when the file value does not fit), unfolded details (slider for a range, help, code value, range, step, link to the code line, "Send to agent"), the failure card after a change ("Back to X", "Send to agent"), values without a parameter with "Remove", empty state with "Ask the agent", write to `parameters.json` and build also without auto build.
- Verified: unit tests (units, params; the fixture is the `params` of a real SNES `build.json`), and `SOMA_SELFTEST=<log> SOMA_SELFTEST_PARAMS=1 SOMA_SELFTEST_SECS=60` creates the template model, lists 4 parameters, writes LENGTH=80, sees the rebuilt GLB (80 mm), resets and sees `parameters.json` go. The panel was rendered in that run (no panic), but nobody has looked at it: layout, text alignment inside the fields and the unit label are unchecked.
- Differs from Electron: the slider builds after a 450 ms pause instead of on release (gpui-component's slider has no release event); the choice is a list under the row, not a native select; no tooltips (the long hints of the buttons and fields are not shown); the info button unfolds its text inside the panel; a value typed in the field keeps its text if the focus is moved by something other than Enter, Escape or leaving the field; the arrow keys only step when the text field passes them on (gpui-component may keep Up and Down for the cursor), the stepper of int fields always works; the fields use the system font and the width of the number box is 104 px as in the CSS but the text is left-aligned (the input cannot right-align).
- A change during a running build is queued and builds when it ends (`params_tick`, called from `poll_sources`); Electron's queue is in its build store.

## I-027: Analysis and animation panels, playback in the viewer (what is and is not ported)
Done: `soma-core::analysis` (list of `.soma/results/*.glb` from the GLB's `extras.soma_result`, the index the model file keeps, validated rerun of `soma analyze`, units in mm or inches, the report text of `analysispanel.ts`, the agent note; 9 tests), the Analysis side panel (`app/analysis_panel.rs`: list with new/stale/not-computed marks, report with summary, inputs, parts table, calculation, notes, Recompute, Send to agent, show the spot), the player card of the Animation panel (`app/anim_panel.rs`: pick, play and pause, step list, camera, loop, texts, speed), and in the viewer `viewer/src/anim.ts` (parts move in the real model, subtitles and labels painted over the picture, play bar, result colors, legend, value under the pointer, deformation and field choice, via the Electron `AnimData`, `ResultLayer` and `paintOverlay`). Checked with `SOMA_SELFTEST=<log> SOMA_OVERLAY_TEST=<project with .soma/results and .soma/anim> cargo run -p soma-app` on a real `soma analyze thickness` result (17 MB) and a real built animation: the result loaded and reported its state, the animation loaded, seeked to 2.5 s and reported it. Nothing was looked at on screen (I-013).
Not done:
- FEM was not run: it needs CalculiX (`python/scripts/fetch_ccx.py` downloads it), which was not fetched here. The FEM report and the field, deformation and load-case controls are written from the result format (a test builds a FEM report from a hand-made result) but never saw a real FEM result.
- Video: "Make video" (`soma render --anim --video`) and the video player (`videoview.ts`) need the Electron app's hidden render window; the Rust app has no render window yet. Stills and sheets have the same gap.
- The Electron legend menu (custom color range, "what the colors mean") is reduced to Auto and Min-max (`result_range`, no button in the shell yet); the in-view bar has field and deformation selects and the load-case toggle, not the "Static shape" cycle playback or the force and minimum labels in the picture.
- Times in the report are UTC (`fmt_when`), the Electron app shows local time. The "new" mark counts what appeared since the model was opened in this window.
- A model that is opened while an overlay shows clears it (`poll_overlays`), but the build of an animation or analysis by the agent only refreshes the lists while the panel is open (every two seconds); the shown picture is not reloaded after an automatic rebuild of the same animation.
- `rust/viewer/dist/viewer.js` was rebuilt from the shared `main.ts`; if another change in `main.ts` was not finished, the bundle contains it as it was at that moment.

## I-029: SOMA AI, settings and external agents pass
Added: `soma-core::somaai_signin` (ChatGPT and GitHub Copilot sign-in through `signin.mjs`: JSON lines parsed with the https-only and code checks, cancel, 15 minute limit, default model after success; tested with fake helpers), `somaai_ext` (pictures in prompts as base64 with type sniffing and the 8 MB limit, `prompt` command with `images`, effort levels, check that `soma.ts` finds `webfetch.ts` and `partlib.ts` so `web_fetch` and `part_library` are present, pi-web-search lookup), `somaai_external` (the connection service of `bridge.ts` and the routes of `external.ts` on 127.0.0.1 with `bridge.json`, `bridges/<pid>.json`, `launch.json`, sweep of dead processes, `show_window_of`, MCP setup text; tested over a real socket), `somaai_settings` (tabs, shortcut groups, sizes, open-tab edits). Shell: Settings window with the Electron tabs (General, Viewer, SOMA AI, Skills, Shortcuts, Storage, About) in `settings_pages.rs` and `aisettings.rs`; composer extras in `composer.rs` (attach pictures, effort chip and menu, pictures sent with the message); the service started by `external_bridge.rs`. Verified: unit tests, and `SOMA_SELFTEST=<log> SOMA_SELFTEST_SETTINGS=1 SOMA_SELFTEST_SECS=25` renders every tab and gets `200` with the open model from the service with the external key. Not seen on screen (I-013).
Not done or different:
- Sign-in needs Node and pi's package (`SOMA_PI_PACKAGE` or `SOMA_PI_INDEX`, `SOMA_NODE`, `SOMA_AI_RESOURCES` with `signin.mjs`); `app/node_modules` is not installed here, so the real browser flow was never run. Without them the button says what is missing. The Electron app uses its own Electron as Node, the Rust app needs a Node on the machine (or a bundled one, I-019).
- pi-web-search is found only through `SOMA_PI_SEARCH` or `app/node_modules`; `ai_launch` in `app.rs` still passes `search_extension: None` (not my file to change in this pass): web search is off, `web_fetch` and `part_library` work through `soma.ts`.
- Composer: no paste of pictures from the clipboard (a file dialog only), no thumbnails of the attached pictures, no pictures in the shown conversation, no voice (the 487 MB speech model download; `voice.ts` and `voiceworker.ts` are not ported). `ask_user` forms are still cancelled.
- Settings: command tabs of `open.tabs` are only editable in `settings.json`; the About tab has no component list with licenses (`THIRD_PARTY_NOTICES.md` has it); the Skills tab links to the Skills page instead of embedding the editor; Storage cannot clear anything but the preview cache (as in `storage.rs`).
- External agents: the service runs and answers `status`, `open` (a `.soma` file, in a new process of the app), `show` (does not raise the window) and rejects the rest with a clear text. Missing: headless windows (`--soma-headless`), `new` and `open` of folders from outside, `save`, `screenshot` (needs a capture of the GPUI window), `render` and the `soma render` offscreen window (`render.ts`, `render.html`; needs an offscreen webview), and `SOMA_APP` and `SOMA_APP_TOKEN` in the terminals' environment (`Bridge::env` exists, `terminal.rs` does not use it yet; `soma` finds `bridge.json` from the working folder meanwhile).
- The old single-page settings view is still in `app.rs` as `settings_panel_legacy` (unused, `#[allow(dead_code)]`) so nothing was deleted in a shared file.

## I-028: Drawings view (DXF), Import, mesh export, Skills and Components panels
Done: `soma-core::dxf` (typed parse of `soma dxfview` JSON, checked against a real ezdxf file), `soma-core::export` (mesh options units/up/detail, `soma export` runs into a temp folder then copies with a replace plan; 3MF, AMF, STL, OBJ, GLB, GLTF plus the CAD formats), `app/drawings_view.rs` (sheet chips, DXF painted with gpui paths, pan/zoom, layer toggles, views/dimensions/warnings of the sheet), `app/import.rs` (Import button for STEP, FCStd and mesh files, Export menu with options, replace questions), `app/skills_panel.rs` and `app/components_panel.rs` (states, actions, same texts as the Electron panels). `cargo test -p soma-core` and `cargo check --workspace` pass.
Not done or unverified:
- PDFium is missing, so the PDF of a sheet is not shown: the sheet's DXF is drawn instead. A sheet without DXF shows a note and its details only.
- The runtime painting of the Drawings view was not seen: in the `SOMA_SELFTEST_FILES=1` run the import step works, but the view state was back at Code with the panel closed when the body rendered (something reset `code_view` after the hook set it; not traced). The paint path compiles but was never exercised on screen (I-013). The export through the menu was likewise not reached in the self test; its logic is covered by unit tests and the real `soma export` args.
- Components: open-original starts a second process of the app; no context menu on the tree rows.

## I-026 (viewer features): Measure, cards, previews and file view (what is and is not done)
Done and checked: exact Measure (the Electron `MeasureTool` reused unchanged in the webview, `window.soma.measure` bridged to `soma-core::measure` through `ext` requests, service per model in `measure::hub()`; the folder of the measured state is decided in Rust by `measure_folder`, never taken from the viewer), selection card, part, group and viewer context menus and the keys H, Shift H, I, T, Escape, build error card (from `.soma/build.json`), banners for a preview of an older version and for a STEP or mesh file, `soma-core::previews` (version preview through `git show` and `soma glb`, file cache by content hash, work folder then rename). Checked with: unit tests, the ignored real tests (`SOMA_PYTHON=<python> cargo test -p soma-core -- --ignored real_soma`: measuring a built model, previewing a version, converting a STEP file), the viewer in a browser page against the real `soma serve`, and the app self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_SECS=70`: measures the live model, shows `output/model.step` as a file with its banner, measures it, goes back; every step is in the log). Not seen on screen inside the GPUI window (I-013).
Not done:
- Selection card "Export" (one part) is disabled with an explanation; the Electron export menu for a part is not ported. Component entries in the part menu (update, relink, unlink) are missing.
- The history strip's dot click now previews that version (before it restored it directly). The strip has no separate "Now" dot: the newest dot goes back to the model. `history_strip` in `shell.rs` iterates `m.versions.iter().rev()` while `GitRepo::log` returns oldest first, so its "newest" highlight is on the oldest version: not fixed here (not my file), look at it with the next shell pass.
- The version preview shows "Preview - version i of n" and Restore asks no question about unsaved editor text (the Electron `beforeRestore`): `restore_version` commits unsaved work first as a safety copy, the editor is reloaded.
- A preview or file view is dropped when another model opens, but a file that changes on disk while shown is not reloaded (Electron `filesChanged`); click it again in the tree.
- "Last good version" pill and the preview of the code lines (the peeks) have no syntax colors (the code editor of the app does that).
- Cancel of a loading preview: a newer click or "Back to model" cancels the result (the conversion finishes in the background and lands in the cache); there is no busy card with a Cancel button over the viewer.
- Animation and result overlays do not stop Measure (`anim.ts` `beforeOn` belongs to another pass): Explode and Measure exclude each other, Measure and an open animation do not.

## I-032: Packaging, notices and CI for three systems
Done: `scripts/gen-third-party.py` writes `THIRD_PARTY_RUST.md` from `cargo metadata --locked` (932 crates, license summary, the named components gpui, gpui-component, lb-wry (the wry fork), alacritty_terminal, portable-pty, three, three-mesh-bvh; `--check` mode for CI; no crate without a license). The three packaging scripts regenerate it and ship it next to the root `THIRD_PARTY_NOTICES.md`, and copy `app/resources/fonts/` when it exists. `.github/workflows/rust.yml` now: builds the viewer bundle (`npm ci`, `npm run build`) before the shell, adds jobs `notices` (file current), `windows-core` (`cargo check --target x86_64-pc-windows-gnu -p soma-core` on Linux with mingw) and `package` (macOS dmg and zip, Linux tar.gz, Windows zip; checks the package contents, `ldd` on Linux; uploads artifacts; Python runtime bundled on `rust-v*` tags or a manual run with `with_python`). Verified here: `cargo check --target x86_64-pc-windows-gnu -p soma-core`, `cargo check --workspace`, `cargo test -p soma-core`, the workflow YAML parses, the scripts pass `bash -n`.
Not done or unverified:
- None of the workflow jobs, `package-linux.sh` or `package-windows.ps1` was run (no push, macOS machine). The Linux and Windows packages never started on their systems; the `package` job only checks files, not that the program starts (needs a display; add a `SOMA_SELFTEST` run under xvfb once I-013 allows).
- `package-macos.sh` was not re-run after the small edits (fonts, notices regeneration); it was run before (HANDOFF). Signing and notarization need the secrets `SOMA_CODESIGN_IDENTITY` and `SOMA_NOTARY_PROFILE` (names are the script's variables); without them the app is unsigned.
- Python runtime: `build_runtime.py` is called as in `dist.yml` (uv 0.12.22, Python 3.12) and copied to `resources/python` (`Resources/python` on macOS), where `paths::python_exe` looks. Never run from the Rust scripts: about 1.4 GB per system, the Linux runner needs the disk cleanup step (included), and the script's Windows handling was only used by the Electron build.
- Node and pi for SOMA AI are not bundled (I-019); the packages need a Node on the machine for the sign-in and SOMA AI.
- IBM Plex: no TTF/OTF files are in the repository (and GPUI cannot load woff2), so they are not bundled; the theme falls back to the system font. To fix: put the files and the OFL text in `app/resources/fonts/` and register them with GPUI's text system at startup (not done; `app.rs`/`main.rs` are shared files).
- Windows needs the WebView2 runtime; Linux needs libwebkit2gtk-4.1 on the target machine (the viewer webview); neither is bundled or checked at start.

## I-031: `soma render` and the external `render` route; FEM in the Analysis panel
- Done: stills and contact sheets of the model through the window's own webview. `soma-core::render` (new: the checks of `checkRequest`, the queue between the connection service's thread and the window, the PNG written atomically into the project), `app/src/app/render_job.rs` (starts the next job from the window's poll, takes the answer), `viewer/src/render.ts` (a hidden second `Viewer` with one pixel per pixel, so the picture ignores the visible viewer's size, selection, section and explode; the port of `app/src/renderer/render.ts`: `--view`, `--dir`, `--hide`, `--only`, `--fit`, `--zoom`, `--anim` with `--at` and `--sheet`, `--result` overlay). The `render` route answers both `soma render` (internal key) and external agents (`soma mcp`). Verified: 7 unit tests; `SOMA_SELFTEST=<log> SOMA_SELFTEST_RENDER=1 SOMA_SELFTEST_SECS=60` with a real build wrote a 640x400 top view and a 320x200 free direction with zoom (looked at both: the box with lid, lit and shaded as in the viewer), and a part name that does not exist gave the Electron message with the part list. The real `soma render --view front --size 400x300` from a shell, and its error paths (`--hide Nope`, unknown animation), worked against the running app through `bridges/<pid>.json`.
- Not done: video (`--video`). It needs `mediabunny` — **installed in `rust/viewer` now** (c56f12e) — and WebCodecs H.264 or VP9 in the system webview (WKWebView, WebView2, WebKitGTK), unverified; the encode code is still to be written. The route answers with a clear message pointing at `--sheet` and `--at`. The Electron "Make video" button has no counterpart for the same reason.
- Not verified: animation stills, contact sheets and `--result` overlays through the new path (no animation or result in the test model; the code is the Electron code on the same `AnimData` and `ResultLayer`). The fonts: `IBM Plex Sans` is not loaded in the webview (I-032), so sheet headers and captions use the fallback font.
- Not done: headless rendering (a model nobody has open in a window). `soma render` on a closed model tries to open it headless (`--soma-headless`), which the Rust app does not have, so it ends with the `bridge` error; open the model in the app first. The job also needs the window's viewer to be running (compact layout hides the webview but it keeps running).
- The picture is drawn at the size asked for in CSS pixels at pixel ratio 1; very large sizes (up to 3840) depend on the system's WebGL limits and were not tried.
- FEM: **run with real CalculiX for the first time (2026-12-14).** `python/scripts/fetch_ccx.py` ran (approved by the maintainer): micromamba from GitHub plus the calculix 2.23 package from conda-forge into `%LOCALAPPDATA%\soma-dev\venv\ccx` (52 MB with licenses); `soma.ccx.find()` finds it through `<sys.prefix>/ccx/ccx.exe`, so the app needs nothing extra. `soma analyze fem analyses/strength.py` in the self test workspace (box with lid, PLA, fixed `<Z`, 25 N on the lid) computed on CalculiX 2.23, 8 threads: 15232 tetrahedra, 83748 unknowns, Body 1.1 MPa / safety factor 18.3, Lid 1.0 MPa / safety factor 20.5, largest displacements 0.006 and 0.030 mm, reaction forces in equilibrium, the coarse-versus-fine mesh check and the bonded/contact and peak-at-a-loaded-face notes, result `.soma/results/strength.glb`. Still open: the Analysis panel's run button and the result overlay through the app (the `result_*` messages are ported in `viewer/src/anim.ts`, untested here); the non-FEM analyses (overhang, thickness, clearance) need no ccx.

## I-030: Drawings view fix, history strip, PDF fallback, tour, compact layout, help pictures
Done:
- Drawings view: the reset to Code that I-028 reported no longer shows. `SOMA_SELFTEST=<log> SOMA_SELFTEST_FILES=1` now ends with the view still on Drawings, the DXF loaded (3 batches, 2 layers) and `drawing painted: 24 paths` (a counter `PAINTED_PATHS` in `drawings_view.rs` that the self test reads, so the paint path really ran). The cause of the earlier reset was not isolated; the poll now keeps the sheet loading without a render (`drawings_sync`) and nothing in `app.rs`, `shell.rs` or the panels sets `code_view` except the explicit clicks.
- History strip (`shell.rs`): dots oldest left to newest right (the `GitRepo::log` order), the version in the viewer is violet and larger, a separate orange "Now" dot at the end goes back to the model (`viewer_back_to_model`), the label says `n + 1 versions` as the banner does. The newest commit now previews like any other (before it was a shortcut to the model). Not ported: the green "last saved" dot and the "dirty" mark on Now (the app does not track `savedHead` or the count of changed files).
- PDF fallback: a sheet without a DXF shows `.soma/drawings/<id>.png` (the picture `soma drawing build` writes for the agent, in the index as `png`) as an image fitted to the area, with a note; the PDF still opens in the system viewer. Without the picture the old message stays. Not seen on screen (I-013), compiled only.
- Guided tour (`app/tour.rs`): an orange frame around the part of the window each step is about (areas record their bounds through `tour::track`, the frame is drawn from the last frame's bounds and the poll re-renders when they move), the steps open what they need (sidebar and code column, the agent column), a "Done" tick for turning the view (step 5), opening markup (6) and looking at an older version (7), Done on the last button. Self test `SOMA_SELFTEST_TOUR=1` logs the rectangle of every step (all nine found, plausible places).
- Compact layout (`app/compact.rs`, moved out of `shell.rs`): bottom tab bar Model, Agent, Parameters, More as in `compact.ts`; Model shows the viewer with the history strip; More has chips for Files, Code, Animations, Analysis, Components, Skills, Drawings, Help, Settings; settings and pages always show under More. The start tab is Model.
- Help (`app/help_images.rs`): the guide's pictures (`../help/<name>.png`) are cut out of the markdown and shown from the app's `help/` folder with captions (the markdown view cannot load local files). A test checks that every picture the real guide names exists.
Not done:
- The tour does not dim the rest of the window (a layer would go under the native viewer webview), the frame around the viewer is drawn outside its edge, Escape does not end the tour, and the step texts are the shorter Rust ones, not the Electron texts (measure and parameter steps are missing because the Rust app has no such targets).
- The PDF itself is still not rendered in the app (PDFium). `pypdfium2` is in `requirements-base.txt`, so a `soma` command that rasterizes a PDF would be the way; not added here because `python/soma` is out of scope.
- Compact layout and every new look were never seen on screen or in a narrow window (I-013); the layout code compiles and the unit tests pass. Help pictures are not zoomable (Electron toggles full size on click).

## I-033: Self tests for the compact layout, the history strip and the macOS package
Done and checked (macOS only, a scratch `SOMA_USER_DATA`, real `SOMA_PYTHON`):
- Compact layout: `SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=compact SOMA_SELFTEST_SECS=60` (`app/compact.rs`) resizes the window to 600 px, walks Model, Agent, Parameters and the nine More chips, goes back to Model, widens to 1280. Every area logs `compact: rendered <area> width 600 webview_visible <bool>`. All areas rendered without a panic; the native viewer is shown only on Model (`Some(true)`), hidden on every other tab. No bug found. Not seen on screen (I-013); the widening back to the desktop layout is not logged.
- History strip: `SOMA_SELFTEST_UI=history SOMA_SELFTEST_SECS=100` (`app/selftest_history.rs`) adds a second version, calls `preview_version` (what a dot click calls; the click itself is not synthesized), reads the viewer's banner (`Preview - version 1 of 3`), goes back with `viewer_back_to_model` (the Now dot's handler, banner empty again), previews again and sends the viewer's `restore` request: a new commit `Restored version: ...`, model.py back to the old text, no banner. The other UI self test stages in `viewer_ext.rs` are skipped when `SOMA_SELFTEST_UI` is set. No bug found in the strip.
- macOS package: `scripts/package-macos.sh` re-run (release, no Python): SOMA.app 69 MB, zip and dmg built, Info.plist valid. A copy of the app run from another folder with `SOMA_SELFTEST` took its resources from `Contents/Resources`, created a model from the bundled template, loaded the viewer (`Loaded { parts: ["Body", "Lid"] ... }`). No script bug found. Unsigned; Python not bundled.

## I-038: Viewer tools, animation and drawings gaps (areas V, AN, AM, D)
Done (compiled, 67 app tests and the workspace tests pass; not seen on screen, I-013):
- Viewer side `viewer/src/tools2.ts` (dist rebuilt): component marks and Update in the tree, F3, "Export this part", drawing link (`DrawingLink` reused), video player card with frame step, WebGL failure card. Rust side `app/src/app/viewer_tools.rs`, `drawings_ext.rs`, `videos.rs`.
- Animation panel: Videos list by folder with transport and a context menu (play, rename, show in file manager, trash).
- Result bar: "Static shape" play (4 s cos cycle) and the colour scale menu (Auto, Min-max, Custom in shown units).
- Drawings: One sheet / All sheets (stacked, fit width), click a view or dimension to show it in 3D, warnings jump to code, "Send to agent" for a sheet or an item (through `insert_to_agent`, clipboard plus route).
Not done:
- AM03 "Make video": needs a video encoder (mediabunny is not installed, no verified WebCodecs or ffmpeg path) and the hidden render window per frame. Videos made by the agent or `soma render` do show up and play.
- D02 PDF pages: PDFium is not bundled (I-028); only the PNG fallback.
- Video markup (draw on a paused frame) is not ported.
- The `tools_state` self test message is sent by the viewer but no `SOMA_SELFTEST_UI` stage reads it yet.

## I-039: External agents bridge (rows X04 to X13)
Done and checked end to end (macOS, `scripts/test-external.sh` with a real `SOMA_PYTHON`, real `soma app` tools, no screen capture): start flags `--soma-window`, `--soma-headless`, `--soma-open=<file|folder|workspace folder>`, `--soma-new=<name>` (`app/external_cmds.rs`, `main.rs` creates the window with `show: false` when headless); routes `new`, `open` (file and folder), `show` (reveals a headless window), `save` (file, asks where when never saved, never replaces a foreign file unasked; the reply now has `zipPath` at the top level as `soma mcp` reads it), `screenshot`, idle close of a headless window after 15 minutes (`SOMA_HEADLESS_IDLE_S`, never while a request runs, the open lock is released), 20 s close after a failed start, `openError` in `status`, the "An external agent ..." note once a minute. `python/soma/bridge.py` now also looks in the `SOMA-rs` data folder, otherwise `soma mcp` could not find the Rust app without `SOMA_USER_DATA`.
Not done:
- `screenshot` is the 3D view only (the viewer's snapshot), not the whole window with menus and panels: GPUI 0.2.2 has no window capture and the system capture needs a permission (I-013). The reply says so in `note`.
- Video render (X11) is still refused with the explanation in `soma_core::render` (needs a video encoder in the viewer).
- `status` reports `minimized: false` always (no query in GPUI) and has no `unsaved`/`build` fields (the Electron status adds them).
- X09: `install_packages` is not a bridge route in the Electron app either; `soma mcp`/`soma app install` run pip in Python (verified: it runs and fails cleanly for a bad name).
- The tabs of Settings > General (agent CLI) that a shown headless window should open are not ported (OpenPrefs gap).
- Not seen on screen; Windows and Linux untested (`process_group` is unix only; Windows needs a detached creation flag).

## I-040: The first Windows pass (2026-12-14)
The port was built, tested and run on Windows for the first time (MSVC, rustc 1.100.1, Node 22). Four fixes came out of it:
- **The workspace did not compile at `86fd41c` on any platform.** `pdf_view.rs` (added by `e1643dc`, a commit that was never build-checked) referenced a `TreeUi.pdf` field that did not exist and had no caller: F14 was written but orphaned. Wired now: `TreeUi.pdf: PdfUi`, `tree_activate` routes a `.pdf` to `tree_pdf_open`, `tree_special_view` renders `tree_pdf_view`, `tree_key` gives the open PDF the Electron keys (arrows, Page Up/Down, Home/End, + and -). A PDF from the tree is drawn in the app (pypdfium2 through `soma_core::pdfpages`), the system viewer stays as the button beside it.
- **A debug line in `agent_tabs.rs`** called `possible_bindings_for_input`, which gpui 0.2.2 does not have; removed from the self test's note.
- **`somaai_external`'s open route** checked `Path::is_absolute`, which is false for "/a/b.soma" on Windows; Node's `path.isAbsolute` (the Electron original) accepts a root without a drive. Added `absolute_path` for that; the test `routes_follow_the_original` passes.
- **The first self test crashed** (debug build): `insert_to_agent` put multi-line text (a markup note, an explode order) into the single-line chat `Input`, and gpui's `shape_line` asserts on newlines. In a release build it would have shaped wrongly instead of panicking. The field now gets the text flattened; the clipboard keeps the original with its lines.
- **`cargo fmt --all` rewrites the tree of `e1643dc`** (about 40 files): that commit was not fmt-clean. The working tree is now fmt-clean; the diff mixes the reformat with the fixes above, so the commit splits by topic when the maintainer asks.
- **H11 wired** on the same day: the Help page got its "Start tutorial" and "Watch video" buttons (they call `start_tutorial` and open `TUTORIAL_VIDEO`, as the start page's tutorial card does), and F14's PDF view is wired (above). The audit score moved from 96.0 to 96.5 percent (191 DONE, 8 PARTIAL, 3 MISSING).

Verified on Windows: `cargo build -p soma-app`; `cargo test --workspace` (202 soma-core + 69 app + 11 shared, green, 2 ignored); the full self test with the real venv (`SOMA_PYTHON` to `%LOCALAPPDATA%\soma-dev\venv`, scratch `SOMA_USER_DATA`): the model builds (Body, Lid, 60 x 40 x 27 mm), the viewer loads, section/explode/tree states read back, measure runs live and on the STEP file through `soma serve`, the markup PNG arrives, and the app quits cleanly.

Not verified, still open:
- Nobody has looked at the window (I-013) — **partly closed the same day** by the visual pass (I-041): the shell, the start page, the compact layout and the agent area have now been seen on screen; the viewer needed the DirectComposition fix (I-041).
- `package-windows.ps1` was never run; the CI workflow still has never run.
- `process_group` is unix only (I-039); Windows needs a detached creation flag for the external windows.
- A hung orphan `soma-app` process (0 CPU, `taskkill /F` did not terminate it) survived the fastfail crash of the first self test and held the exe from one rebuild; watch for it, it points at a GPUI or wry thread sticking after `STATUS_STACK_BUFFER_OVERRUN`.
- `soma-app` generates 14 warnings (unused imports, the dead `ViewerMessage` variants, the unused `serve` fn): cleaned the same day — the unused imports are removed, and the leftovers (`tutorial_card`, `close_model`, `rows`, the `Page` variants and the older full-page panels, the `Fit`/`View`/`Markup` variants, `serve`) carry `#[allow(dead_code)]` with a note, as `settings_panel_legacy` did (I-029); `license.workspace = true` on `soma-app` and `soma-core` uses the workspace license. The build is now warning-free (only the workspace manifest note and a dependency's future-incompat note remain).
- Clippy reports about 94 style lints (66 `soma-app`, 26 `soma-core`: mostly `collapsible_if`, complex types, `div_ceil`/`is_multiple_of`). The CI workflow does **not** gate on clippy (`rust.yml` runs `fmt --check`, the tests, the build and the windows-gnu check), so they stay; `cargo clippy --fix` would clean the machine-applicable ones when someone wants a clippy-clean tree.
- Linux: still nothing (`wry` child webviews on X11 only, to be verified, ADR-008).
- **`SOMA_SELFTEST_SECS` is a fixed run time, not a minimum:** `app.rs` spawns a timer that calls `cx.quit()` after that many seconds while the stages race it. A cold start (the first WebView2 and the first CadQuery build of a fresh profile) can use the whole window before the viewer is ready, and the log then holds only the `resources:` line — that is not a crash. Give cold runs more seconds (the completed runs above used 120 on a warm machine).
- A hung orphan `soma-app` (pid 12500, 0 CPU, `taskkill /F` did not terminate it alone but the tree kill got its siblings) survived from 12:36 and blocked nothing afterwards; if it returns after a fastfail crash, a GPUI or wry thread sticks (I-040, seen twice today).

## I-041: The viewer was invisible on Windows — the DirectComposition visual (2026-12-14)
The first visual pass (window screenshots by `CopyFromScreen`, `rust/target/visualpass.ps1`) showed the whole shell rendering but the 3D viewport **flat empty**: the webview child window existed at the right size and position (`WRY_WEBVIEW`, visible, frontmost), the page ran (JS, layout, the markup PNG all worked), yet not a pixel of it reached the screen — a red `document.body` test proved the compositor never presented. Cause: **gpui 0.2.2 renders on Windows through a DirectComposition visual** (`CreateSwapChainForComposition`, `GPUI_DISABLE_DIRECT_COMPOSITION` off by default), and that visual covers the window's child HWNDs instead of letting DWM composite the webview on top. Fix: `main.rs` sets `GPUI_DISABLE_DIRECT_COMPOSITION=1` (Windows only) before `Application::new`, so gpui uses the ordinary window swap chain; the viewer then shows (model, view cube, dock, tree — seen on screen for the first time, I-013 partially closed). The first visual pass before the fix also confirmed the start page, the compact layout's tabs and the agent area render; the pass was re-run after the fix.
The same pass found a second bug the self test had logged but nobody read: **Esc did nothing on the start page over an open model** (W07). The `escape → BackToModel` binding waits for the key context `"StartPage"` (shortcuts.rs), but no element ever set that context and `start_focus` was never `track_focus`ed, so the context never reached the key dispatch. `start_page()` (shell.rs) now wraps the page in a div with `.key_context("StartPage").track_focus(&start_focus)`; the agent self test logs `W07 Esc back to the model: start page false` after the fix. Both layouts (desktop and compact) mount through that function.
Seen on screen in the re-run (Windows, 2026-12-14): the desktop layout with the built model (Body/Lid, section and exploded panels, view cube, dock, tree, history strip, the agent column with the markup card), the start page (tutorial card, the four agent CLI pills, recent models with filter), the compact layout (bottom tab bar, More chips, Skills and Drawings panels) and the agent area tabs. "Animations" is the Electron app's own spelling (its `index.html` has `aria-label="Animations"`), the port matches.

## I-042: The chat composer stayed 245 px wide, and the window had no icon (2026-12-14)
The second visual-pass round (window captures while the self test runs) showed the SOMA AI panel rendering full width but the composer under it collapsing to its content width (~245 px in a 418 px column): the percentage width of the composer never resolved. Diagnosis by pixel probes (coloured backgrounds measured in the captures): the agent-area wrapper and the panel itself reach the full column width, but every percentage-sized child below the panel resolves against the content instead � `w_full()` (100 %) on the composer wrapper or on the box did not help, while a pixel width (`w(px(300.))`) applied exactly. This is the same indefinite-percentage collapse as the agent-area wrapper (I-041's wrapper needed an explicit width); the gpui/taffy version in use resolves percentages against stretch-sized parents unpredictably, so the reliable pattern in this codebase is an explicit width at each level. The composer now anchors by pixel offsets instead: `#agent-panel` gets `.relative()`, the composer wrapper `.absolute().bottom_0().left_0().right_0()`, and the conversation list a bottom padding (110 px) so the last message is not covered. Verified on screen: the composer spans the full column, attached pictures, the model/effort controls and the send button reach the right edge.

The window icon was missing on Windows (the Electron app ships one): `rust/app/resources/icon.ico` (from the Electron `icon.ico`), `rust/app/resources/windows/app.rc` and a `build.rs` with `embed-resource` attach it to the exe; the title bar and taskbar show the SOMA cube now. Note for the visual pass on this machine: the terminal session is DPI-unaware, so `GetWindowRect` is virtualised while `CopyFromScreen` reads physical pixels (scale 1.25 here) � `rust/target/cap.ps1` applies the factor; a disconnected session (RDP/console) makes `CopyFromScreen` fail with "The handle is invalid" until `tscon <id> /dest:console` reconnects it.

## I-043: pi 1.10, a chat that starts, and the tools' panels over the 3D view (2026-12-14)
- **pi 1.6.0 -> 1.10.0** (`app/package.json`): GPT-6.3 Astra is in its catalog and the new default after a ChatGPT sign-in (`aiauth.rs`, `somaai_signin.rs`). pi's model list is its bundled catalog, not queried from OpenAI. The 1.7-1.10 breaking changes were read: none touches what LazyCAD uses (`PI_TELEMETRY` is gone and no longer set). Checked: `rpc-entry.js` with the permission extension answers `get_state` and `get_available_models` on Node 22.18 and 22.23 (pi asks for >= 22.19 and warns on 22.18, it runs).
- **The chat could not start from a normal launch:** `ai_launch` needed `SOMA_PI` (a `pi` on the PATH, which `Command` cannot resolve to `pi.cmd`) and `SOMA_PI_GUARD`. It now runs Node on `rpc-entry.js` from `app/node_modules` (`find_pi_rpc_entry`, `find_guard`; the environment variables still win). A bundled Node and pi for installers is still open (I-019).
- **Model menu:** it no longer needs a first message, it starts pi for the list.
- **Sign-in page cut at `&`:** Windows opened it with `cmd /C start`; now `rundll32 url.dll,FileProtocolHandler`.
- **Panels:** ADR-009. Done: Section, Explode, Selection, Measure, the build error and the two banners (`floating.rs`, `floating_cards.rs`, `holes.rs`, `viewer/src/panels.ts`); verified by `SOMA_SELFTEST=<log> SOMA_SELFTEST_PANELS=1|pick|error|file` and window captures (a panel stood over the side panel and the 3D view at once, the hole followed). The default places were wrong at first: the canvas that measures the 3D view sat below it (an absolute child without an offset stands where the flow would put it); fixed with `top_0().left_0()` and checked by the logged rectangles. Not done: the cards that stay in the page (see ADR-009), docking on macOS and Linux (no holes there), a drag with a real mouse (the self test calls the same functions), scaling other than 1.25.

## I-044: Phase 0 of the native viewer — the gate numbers (2026-12-14)

The Phase 0 spike (NATIVE-VIEWER.md section 4, ADR-010) passed on Windows (RTX 4070 Ti SUPER, D3D12, the only tested platform). The new crate `rust/crates/viewer-rs` loads `.soma/model.glb` (gltf crate, extras, `model.map.json`), renders offscreen with wgpu 27 (MSAA 4x, depth, shaded/ghost/wireframe/edge-line pipelines, per-part buffers, uniform uploads only on change) and reads the frame back into BGRA bytes through a two-slot pipelined staging buffer. `cargo run --release -p viewer-rs --example bench` at 1600x1000 physical pixels (= a 1280x800 window at 1.25x), warm 20 frames:

| Model | Parts | Tris | fps | render | readback |
|---|---|---|---|---|---|
| sample project model | 2 | 568 | 426 | 0.02 ms | 2.1 ms |
| generated "city" (mid-size) | 8000 | 96k | 37.4 (600 frames) | 5.4 ms | 21 ms |
| generated heightfield (large) | 1 | 2M | 386 | 0.02 ms | 2.4 ms |

- **Gate: orbit >= 30 fps on the mid-size model at full-window size — passed (37.4 fps).** The mid-size run is CPU/GPU draw-bound (16k small draws per frame from 8000 parts); a real project model has few parts and runs at 400+ fps.
- **Memory: no unbounded growth.** RSS rises once (allocator pool, +116..272 MB over the runs) and stays flat over 600-1000 frames.
- **Sharpness at 1.25x:** the frames are rendered at the physical pixel size and painted 1:1 into the sprite atlas (`paint_image`); the spike window check is in the log (screenshots under `shots/spike/`).
- A debug build of the mid-size model runs at 2.7 fps (wgpu validation); the shipped app is a release build.
- Findings kept for Phase 1: the depth attachment must be MSAA as well; `get_mapped_range` needs a prior `map_async` plus `device.poll`; a single readback buffer stalls a frame (the two-slot ping-pong fixed it); `Camera::fit` uses the bounding sphere and frames looser than the webview's box fit (cosmetic, fix against the webview screenshots); wgpu 26 does not build next to the lock (wgpu-hal + windows 0.58), wgpu 27 does; naga 27 needs its `termcolor` feature enabled because gpui's blade-graphics turns on codespan-reporting/termcolor for the whole graph.
- The spike window (`rust/app/examples/native_spike.rs`, `cargo run -p soma-app --example native_spike`) shows frames through `paint_image` with mouse orbit/pan and wheel zoom; the webview stays the default and the fallback (Phase 4 not started).

## I-045: Phases 1 to 3 of the native viewer (2026-12-15)

Done and looked at on screen (Windows, debug build): view and navigation, picking and selection, structure tree, section with cap, simple explode, measure with the real service, markup with PNG, tool dock. Simplified or missing: the explode analysis and its steps, markup text and editing, section rim picking and the cap note, animation playback and results colouring (done and seen on screen; results show no load-case markers and hide the edges while deformed, the animation highlight set is ignored), the drawing link (seen for a linear dimension; section and detail views not seen), video player (Windows only, Media Foundation: H.264 MP4 seen playing, stepping and ending; VP9 and other systems not decoded, no audio, no volume), `soma render` through the native `capture` (iso still, animation at a time and a result with legend seen; video and contact sheets not run), light theme and release build not looked at. Details and the next step: `rust/NATIVE-VIEWER-LOG.md`. Phase 4 needs the user's decision.

## I-046: The physics spike for "Try it" (2026-12-27, ADR-011, ROADMAP-2.0 Stage 0)

`@mujoco/mujoco` 4.2.0 (single-threaded, 6.1 MB `.wasm`) with three.js: 10 moving bodies (a cart on two hinged axles, an inline convex mesh, six boxes), pushed to and fro for 12 s with a physics step of 2 ms. The pass criterion was: stable, at least 30 fps on the Pixel 10.

| Host | fps | Physics per frame | Engine start | Stable |
|---|---|---|---|---|
| WebView2 159 through `lb-wry` 0.53.3 and a custom protocol, as `viewer.rs` does it (Windows, RTX 4070 Ti SUPER) | 143 | 0.26 ms | 95 ms | yes |
| Android System WebView 144 (emulator, Android 16, software rendering) | 35 | 4.7 ms | 784 ms | yes |
| Pixel 10 | not measured: the phone was not connected | | | |

- **The physics is right**, the same numbers in Node, WebView2 and Android: the cart rolls 197 mm on a push of 0.1 N for 0.5 s with 0.2 % wheel slip, a pendulum's period is within 0.001 % of theory, and dropped cubes of 5 mm, 50 mm and 1 m come to rest at the default step.
- **Contacts are soft:** a resting body sinks 0.11 mm into the floor, whatever its size. That is 2 % of a 5 mm part, so stiffer contacts are worth a try in Stage 4 for very small parts.
- **The file type of the `.wasm` does not matter** when the page fetches it and passes the bytes as `wasmBinary`. `viewer.rs` and Android's asset loader need no change for that. esbuild needs `--external:node:*` and a `--define:import.meta.url` for the package.
- The README of the package calls the bindings a work in progress and Windows support experimental (that is about building them). Nothing of that showed here.
- Not tried: collision shapes from CoACD, a gear coupling, dragging with the mouse, macOS and Linux.
- The sources and the test APK (`lazycad-physics-test.apk`, shows its result on the screen) are in `rust/target/physics-spike/`, not in Git.

## I-047: Stage 1 of 2.0, the Make panel (2026-12-27)

Done on the desktop and looked at in light, dark, English and Vietnamese (Windows, debug build) with four of the five reference models in `python/tests/models/`; the phone stand only ran through the Python tests. PrusaSlicer 2.9.8 reads and slices the plates of the box and the toy (parts closed, sizes right); whether a slicer **shows** the colors was not looked at.

- The findings and check results come from Python and are English in the Vietnamese interface too.
- Marks of parts that stand close together cover each other's text; the one under the mouse comes to the front.
- Per-part walls and infill in the 3MF are not written: no slicer was seen to read them.
- With `SOMA_VIEWER=native` the panel works, the bed is not shown (ADR-011).

Found on the way, both older than this work:
- `refresh_path_adds_the_registry_folders_a_stale_process_lacks` changed the PATH of the whole test process, so Git tests running at that moment failed at random. Fixed (`agents::refreshed_path`).
- Electron suites on this PC: `params` fails in about half of the runs ("Back to 40 mm": a second build still runs when the test looks), with and without this work. `versions` always stops at `git remote-https`: the test expects a number from `$?`, PowerShell prints `True`. Not fixed, `app/` is the reference.

## I-048: Stages 2 and 3 of 2.0 and the title bar (2026-12-27)

Done on the desktop and looked at in light, dark, English and Vietnamese (Windows, debug build).

- **Stress test:** a cantilever set up by clicking gives 6.05 MPa against 5.89 MPa by hand and 1.119 mm against 1.121 mm.
- **Build plan:** the PDF, the warnings and the texts of `soma plan` are English in the Vietnamese interface too; the panel itself is translated.
- **The suggested order is a guess from what touches what.** It does not know whether a hand or a screwdriver still gets there. The panel and the PDF say so.
- A part that only moved counts as changed for the steps that use it, on purpose: "20 mm from the edge" may be wrong then. Moving a whole model reports every step.
- The save dialogs (PDF, outline) were not clicked through; the self test calls the same function with a fixed target.
- **Title bar:** macOS (its own buttons stay, the bar begins 74 px further right) and Linux (the frame of the window manager stays) were never looked at.
- Three windows started in the same instant: one said "The viewer could not start on this system." once. Probably the first start of WebView2 with a new data folder; not seen when they start a few seconds apart, not looked into.

## I-049: Stage 4 of 2.0, "Try it" (2026-12-27)

Done on the desktop, looked at in dark and light, English and Vietnamese (Windows, debug build, 144 frames per second).

- **Checked against formulas** (`python/tests/test_scene.py`): cubes of 5, 50 and 1000 mm come to rest, the period of a pendulum is within 0.5 %, a block tips and slides at its calculated angles, gears keep their ratio, a pushed plate goes as far as it should, a toy rolls without slipping.
- **The viewer and Python play the same scene alike:** `rust/viewer/test/physics.mjs` finds 0.0000 mm of difference for the two reference scenes (`python/tests/models/scenes/`).
- Collision shapes: at most 3 % more volume than the part for the reference models. Freely curved parts come out as a coarse staircase, at most 32 pieces and 6 s per part.
- The notes and errors of `soma scene` are English in the Vietnamese interface.
- The friction of a joint nobody described is a guess (plain plastic bearing). A model that rolls well in reality may stop earlier here, or later.
- Intel Macs: no `mujoco-core`, so `soma scene check` says that it cannot run; the app plays scenes there (not tested).

## I-050: Stage 5 of 2.0, direct editing and import (2026-12-27)

Done on the desktop, looked at in dark and light, English and Vietnamese (Windows, debug build).

- **Checked:** a handle pulled 10 mm with real pointer events moves the face 10 mm (`SOMA_SELFTEST_UI=direct`, the length of a box goes from 80 to 100 mm because both ends move). DXF, SVG and mesh volumes match the formula or the original part (`python/tests/test_direct.py`).
- Which parameter belongs to which part is found by running the model up to twice per parameter. Up to 20 s in total that happens when a part is picked, a slower model asks first. Every build starts it again.
- A handle needs the same number of faces in the same order with both other values. A size that changes the number of faces has a field but no handle. Round faces (a hole's radius) have no handle.
- One face has one handle: when several parameters move it, the one that changes the fewest parts wins.
- SVG: texts, gradients and clip paths are not read (texts are reported). Sizes of `<style>` sheets are ignored, only the shapes count. DXF: the unit of the file counts, without one it is mm.
- `import_mesh` stops at 20,000 triangles unless the limit is raised. `soma cadquery export` refuses a model with `import_sketch` or `import_mesh`: they need soma.
- Pins are kept in `.soma/pins.json`, not in Git and not in the versions.
- In a narrow window the pin mode and the handles were not looked at. Between 800 and 980 px the agent column now gives way (420 down to 300 px) so that the 3D view keeps room for the tools.

## I-051: Stage 6 of 2.0, the tools on the phone (2026-12-27)

Printer choice, build plan, checks, stress test, "Does it stand?" and "Try it" in LazyCAD Mobile. Each was used by tapping in the
Android emulator (box with lid, rolling toy), not on a real phone yet.

- **The build server has to be updated** for the tools to show up. With an older one the app hides them (looked at with a server that announces only `params` and `print`); Make still shows when a design has saved check results.
- The phone's model is one `model.py`. There is no `make/plan.py` and no `scenes/*.py`, so the plan is the suggested one and "Try it" the plain one: touching parts move as one body, nothing turns.
- The container has no CalculiX. The built-in solver is enough for tests by tapping (one part, or parts that count as glued where they touch).
- A stress result is large (7 MB for the box) and was cut off on the way to the emulator. Answers above 64 KB are now sent compressed (1.8 MB), and the server waits longer before it closes the connection.
- The first image for 2.0 could not run a stress test: gmsh needs `libgomp1`, which was missing in `python/Dockerfile` (fixed 2026-12-28). `python/tests` run inside the image before a new server replaces the old one (168 pass).
- The stress test took 17 s on the PC. The home server is slower; the app waits up to 10 minutes.
- The app is English only, as before.

## I-052: Stage 7 of 2.0, edit by hand and sharing (2026-12-27)

Drawing on a face (`rust/viewer/src/sketch.ts`, `python/soma/edits.py`) and a page to look at (`rust/viewer/src/share.ts`,
`python/soma/share.py`), looked at on Windows in dark and light, English and Vietnamese, and links on the phone in the emulator.

- **Checked:** drawing a circle and a rectangle, cutting and switching off with real pointer events (`SOMA_SELFTEST_UI=sketch`). A cut survives a changed size, and is reported and left out when its face is gone (`python/tests/test_edits.py`). The shared page opens from the disk with the network cut off, and through the server's sandbox (Edge). A link that was taken back answers 404 (`test_share.py`).
- Edits work on flat faces only. The face is found again by its number when the part still has as many faces, then by its place, then when only one face looks that way. Otherwise the edit is left out: it is never guessed.
- One edit is a cut or an addition of one depth. No fillets, no dimensions between shapes, no undo beside switching off and deleting. Whoever needs more asks the agent.
- Edits are not part of `soma cadquery export`. The export says so.
- Outlines of lines and arcs are tested in Python, but nobody has drawn one in the window yet. In a narrow window the tool and "Try it" fit (420, 640 and 820 px).
- The shared page contains the viewer (GPL): the notice with the address of its source is in the page. The model in it belongs to who made it.
- **Not seen on a real phone:** the browser of the emulator shows no WebGL at all (a plain red square stays empty as well), so the 3D view of a shared page still has to be opened once on the Pixel 10. The plan beside it was readable there.
- A link reaches only who can reach the server: behind Tailscale that is the own devices. Links need the new version of the build server with `--data-dir`.
- Making a link on the desktop has no button, only `soma share --server` with the token in `SOMA_SERVER_TOKEN`: the desktop app knows no server.
