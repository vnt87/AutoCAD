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
Phase 1. The bridge kept `evalNumber`, `cleanSettings`, `applyPatch`, `openTabTitle` and `isEffort` in TypeScript (class types, `instanceof`, `Mausrad`). They need a hand port with Rust tests; recorded cases cannot prove them. The recording also never reached 23% of `shared` (parts of `units.ts` and `settings.ts`, listed in `recorded-from.json`).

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
- Parameters and Analysis side panels are placeholders; Import button only reports that it is not ported.
- No "Saved" indicator and no Auto-build toggle in the top bar (the file watcher is not ported).
- Viewer: Measure is shown but disabled (needs HANDOFF 4A), no selection card, build-error card, preview banner, analysis and animation bars; part context menus and tree components are not wired.
- Top-bar menus hide the webview while open (a native webview draws over GPUI); a snapshot-in-place of the viewer would avoid the blank flash.
- `three-mesh-bvh` was added to `viewer/package.json`; the viewer build aliases `three` into `viewer/node_modules` because the reused files live in `app/`.

## I-025: Opening a model that was never built showed the viewer's demo scene
Found when `snes-itx-case.soma` opened as three demo boxes marked "Built 3 parts": a freshly opened `.soma` has no `.soma/model.glb`, and the shell only loaded the demo. Fixed: `open_model` now builds when the GLB is missing. Not re-checked with the real SNES case (the maintainer reverted the default to the new-model box until parity is higher; `SOMA_DEFAULT_MODEL=<path>` opens one at start for a run). The agent panel also shows no earlier conversation for that model (the chat history list is not loaded on open).
