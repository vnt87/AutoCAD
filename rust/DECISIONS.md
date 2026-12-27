# Decisions for the Rust + GPUI port

Source of truth for the port. ADRs are numbered in order and never renumbered. A changed decision gets a new ADR that supersedes the old one.

## ADR-001: Scope is the Electron app only
Status: accepted (2026-12-02)
Context: `app/` (about 24.7k lines of TypeScript: `main`, `renderer`, `preload`, `shared`) is the Electron app. `python/soma/` is a separate library on CadQuery and OCCT, and users' `model.py` files depend on it.
Decision: Replace the Electron app with a Rust app. `python/soma` stays a Python subprocess, called the way the Electron app calls it today (`soma build`, `soma serve`, `soma mcp` and the other CLI commands).
Consequences: No port of CadQuery or OCCT. The Rust app needs a Python environment management story equal to today's `packages.ts` and `build.ts`.

## ADR-002: Hybrid method, no front door
Status: accepted (2026-12-02)
Context: rust-anything's front door, `app replay` and `app lift` assume a CLI or HTTP app. This is a GUI app.
Decision: Logic units (`shared`, and from `main`: project format, zip, git, params, units, DXF, previews and similar) are ported as Rust library crates in `rust/` through `record`, `diff`, `gate` with `--end-state scaffold`. The GPUI shell in `rust/app` is written by hand and checked against a feature-parity list and screenshots. No front door, no `app lift`.
Consequences: Behavior equivalence is proven for logic only. UI parity is a checklist, not recorded cases.

## ADR-003: Native wgpu 3D viewer
Status: accepted (2026-12-02)   (later: superseded by ADR-008)
Context: GPUI has no webview. The viewer is three.js with three-mesh-bvh, a view cube, section, explode, measure, markup and animation overlays.
Decision: Render natively with wgpu inside a GPUI element, load GLB with the `gltf` crate, use a BVH crate for picking.
Consequences: Largest single piece of work and the main schedule risk. Section, explode, measure, markup, view cube and animation overlays are rebuilt.

## ADR-004: Crates for editor, terminal, markdown, PDF, DXF
Status: accepted (2026-12-02)
Context: Zed's own `editor` and `terminal` crates are GPL. The user decided that no license check is wanted.
Decision: Use `gpui-component` for the editor and widgets, `alacritty_terminal` plus `portable-pty` for terminals, `comrak` or `pulldown-cmark` for markdown, `pdfium-render` for PDF. DXF gets a Rust reader or stays a `soma dxfview` call, decided when that unit starts.
Consequences: No license review is planned or done. Maturity and API fit are checked when each unit starts. `THIRD_PARTY_NOTICES.md` still has to be updated when a bundled component is added (CLAUDE.md rule).

## ADR-005: SOMA AI stays a sidecar, voice via sherpa-rs
Status: accepted (2026-12-02)
Context: SOMA AI is the pi agent in RPC mode with Node extensions (one is flagged blocked by rust-anything: dynamic code). Voice uses sherpa-onnx in a utility process.
Decision: Keep pi as a Node sidecar and talk to it over RPC from Rust. Use `sherpa-rs` for voice.
Consequences: The shipped app still bundles Node for pi. The permission extension and `resources/somaai/` stay TypeScript.

## ADR-006: Targets are macOS, Windows and Linux
Status: accepted (2026-12-02)
Context: Current CI builds all three. CLAUDE.md says only Windows is tested locally. Development in this session is on macOS.
Decision: Target all three. Develop and test on macOS here, and say so in every report.
Consequences: Windows and Linux are untested until someone runs them. Packaging replaces electron-builder.

## ADR-007: No scope trimming, checkpoints per wave, in-tree
Status: accepted (2026-12-02)
Context: The user wants the whole app.
Decision: Drop no features at first. Stop for the user's go-ahead after each wave. Everything lives in `rust/` next to the Electron app, which stays as reference until the user says otherwise. Wave order: `shared` and `main` logic crates; GPUI shell with project and version panels; terminal and editor; viewer; analysis, animation and drawing panels.
Consequences: Two apps live in the repo for a long time. `CHANGELOG.md`, `app/README.md` and the structure section of `CLAUDE.md` get updated when the Rust app becomes user-visible.

## ADR-008: Viewer is a wry webview running the existing three.js code, pending the Phase 0 spike
Status: accepted (2026-12-03), supersedes ADR-003
Context: A native wgpu viewer inside GPUI is the largest effort and the main schedule risk (section, explode, measure, markup, view cube and overlays all rebuilt). GPUI has no webview, but a `wry` webview can be embedded as a native child view of the window.
Decision: The 3D viewer and its tools stay TypeScript and three.js (`viewer.ts`, `viewcube.ts`, section, explode, measure, markup, `overlay.ts`) and run in a `wry` webview inside the GPUI window. Rust and the webview talk over a defined message interface. All viewer chrome lives inside the webview. The Phase 0 spike compares this against a native wgpu viewer on the same `model.glb`. If the webview fails the spike, a new ADR restores native wgpu.
Consequences: The app is no longer pure Rust: the viewer stays TypeScript and the build needs a JS toolchain for it. A native child webview draws above GPUI content, so GPUI menus, tooltips and dialogs cannot overlap the viewer area. Focus, keyboard shortcuts and resize need glue code. On Linux, `wry` child webviews are believed to be limited to X11 and GTK, to be verified in the spike. Packaging depends on each OS's webview runtime. A native viewer can still replace the webview later behind the same message interface.

## ADR-009: The tools' cards are native panels that float over a hole in the viewer's window
Status: accepted (2026-12-14), amends ADR-008 (the viewer's chrome no longer lives only inside the webview)
Context: ADR-008 put all viewer chrome in the webview, so the Section and Explode cards could not leave the 3D view (the user could not drag them over the chat). A native webview is a child window that draws over everything GPUI paints in its rectangle, so a GPUI panel over the 3D view would vanish behind it.
Decision: The tools (`SectionTool`, `ExplodeTool`, ...) keep running in the webview. `viewer/src/panels.ts` reports what each card shows (`panel_state`, polled at 10 Hz and sent on change) and presses the card's hidden controls when the app sends `panel_cmd`; `app/src/app/floating.rs` draws the panels above the whole window and lets the person drag them. On Windows `app/src/holes.rs` cuts a window region out of the webview's container window (`SetWindowRgn`, container found with `ICoreWebView2Controller::ParentWindow`) under every panel, so the app's pixels show through and the mouse reaches the panel. The page hides its own cards (`body.native-panels`) only where holes work.
Consequences: Section, Explode, Selection, Measure, the build error card and the banners of a version and of a project file are native (2026-12-14, checked on Windows by screenshots and a self test). Kept in the page on purpose: the video player (a `<video>` element), the markup toolbar and hint (they belong to the drawing canvas), the animation and analysis bars and the colour scale (docked along the bottom edge, not draggable cards), the drawing-in-3D card, and the menus anchored to a pick. Each of those can follow the same pattern if wanted. Elsewhere than Windows there is no hole: the tools keep their own cards in the page (a docked native strip is the plan, not built). Menus anchored to a pick (context menu, Display menu, markup colours) stay HTML on purpose.

## ADR-010: A native Rust 3D viewport (wgpu offscreen, shown through gpui's paint_image) - accepted
Status: accepted (2026-12-14), the Phase 0 gate passed; supersede ADR-008 and ADR-009 when Phase 4 switches the default. Result of the spike (I-044, `rust/ISSUES.md`): orbit 37.4 fps on the mid-size model at full-window size (gate: 30), 426 fps on a real project model, 386 fps on 2M triangles, no unbounded memory growth, frames sharp at 1.25x; the webview stays the default and the fallback until parity.
Context: The webview viewer (ADR-008) paints over GPUI, so menus must hide it and panels need a Windows-only window-region hole (ADR-009); it also needs a JS toolchain and each OS's webview runtime. The user asked whether the viewport can be Rust. gpui 0.2.2 has no shared-texture path outside macOS (`paint_surface` is macOS only); `Window::paint_image` with a CPU bitmap is the only cross-platform way to show pixels.
Decision: If the spike passes, render with wgpu offscreen in a new crate `crates/viewer-rs`, read frames back and show them in an ordinary GPUI element, behind the existing `ViewerMessage`/`ViewerEvent` interface, selected by `SOMA_VIEWER=native|webview` (webview stays the default and the fallback until parity). The plan, phases, acceptance criteria and pitfalls are in `NATIVE-VIEWER.md`. Phase 0 (orbit >= 30 fps on a mid-size model at full-window size, no memory growth, sharp at 1.25x) is a hard go/no-go gate; if it fails this ADR is closed as rejected.
Consequences: About 12-15k lines of Rust replace about 9k lines of TypeScript, tool by tool. On success `holes.rs`, the webview, `rust/viewer/` and the JS toolchain are deleted and panels float over everything on every OS. The video player has no native equivalent yet (open question in the guide).

## ADR-011: New 3D tools for LazyCAD 2.0 are three.js only, physics is MuJoCo in WebAssembly
Status: accepted (2026-12-27, the maintainer's decision), amends ADR-010 (its Phase 4 waits until after 2.0)
Context: LazyCAD 2.0 closes the gaps to Claude 3D Builds (`docs/claude-3d-builds.md`, `ROADMAP-2.0.md`): a print bed, a stress test by clicking, a physics view, handles on the model, comments and sketching. There are two viewers (three.js in the webview, native wgpu behind `SOMA_VIEWER=native`), and the phone uses the three.js one. Writing every tool twice doubles the viewer work, and only three.js reaches the phone.
Decision: New tools are written once, in `rust/viewer/src/`, as modules that both `main.ts` (desktop) and `mobile.ts` (phone) can load. The native viewport stays optional and keeps what it has; a tool it lacks says so in the view instead of doing nothing. Switching the default to the native viewport (NATIVE-VIEWER.md Phase 4) is not started before 2.0 is out. The physics engine is `@mujoco/mujoco` (Apache-2.0, single-threaded build, version pinned), loaded only when the physics view opens and handed over as bytes, so no host has to know the WASM file type. The same scene runs in Python through `mujoco-core` for the agent's checks.
Consequences: The JS toolchain, the webview and `holes.rs` stay for 2.0. The gap between the two viewers grows, so Phase 4 gets more expensive or is dropped later. `web/` runs the Electron renderer and does not get the tools. The spike's numbers are in I-046 (`ISSUES.md`).
