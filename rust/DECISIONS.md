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
