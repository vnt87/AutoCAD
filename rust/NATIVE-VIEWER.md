# Native Rust 3D viewport for LazyCAD: plan and implementation guide

Written so that another agent can pick it up cold. Status: proposed, nothing implemented yet (see ADR-010 in `DECISIONS.md`).
Start with Phase 0; it is a go/no-go gate. Written 2026-12-14.

## 0. Context and decision

LazyCAD (`rust/`, GPUI app, crate `soma-app`) shows the model in a three.js viewer inside a `wry` webview (ADR-008). The user
asked whether the 3D viewport can be written in Rust so the app no longer relies on the HTML webview. Reasons it hurts today:
the webview is a native child window that always paints over GPUI (menus hide it, `overlay_open()`; panels need the
Windows-only hole-punch of ADR-009: `rust/app/src/holes.rs`, `SetWindowRgn`), it needs a JS toolchain (`rust/viewer/`, esbuild)
and each OS's webview runtime, Linux support is limited, focus/keyboard/resize need glue.

**Verdict: viable, large.** About 9,000 lines of TypeScript behaviour (`app/src/renderer/viewer.ts` 2,321, `explodetool.ts` 893,
`markup.ts` 795, `resulttool.ts` 625 + `resultview.ts` 402, `measuretool.ts` 398, `tree.ts` 379, `animtool.ts` 351,
`sectiontool.ts` 318, `viewcube.ts` 203, plus `rust/viewer/src/*.ts` glue ~2,000) must be re-implemented in Rust, roughly 12-15k
lines. It is staged so the webview stays the default and fallback until the native viewer reaches parity. **Phase 0 is a hard
go/no-go gate** (section 4).

### Hard fact that decides the design
The vendored gpui 0.2.2 (`rust/vendor/gpui`, patched only for Vietnamese wrapping) cannot host a custom GPU surface on
Windows/Linux: `Window::paint_surface` is macOS-only (`CVPixelBuffer`). The only cross-platform way to put pixels into the scene is
`Window::paint_image(bounds, corner_radii, Arc<RenderImage>, frame_index, grayscale)` (`vendor/gpui/src/window.rs:3129`), a CPU
bitmap uploaded into gpui's sprite atlas. `RenderImage::new(SmallVec<[image::Frame; 1]>)` (`vendor/gpui/src/assets.rs:60`) takes
BGRA frames; each new image gets a fresh `ImageId`; free old ones with `Window::drop_image`. There is no wgpu in `Cargo.lock`
(gpui uses its own DirectX/blade renderers), `image 0.25.10` is already there.

**Chosen design: render offscreen with wgpu, read the frame back to CPU, show it through `paint_image` inside a normal GPUI
element.** Consequences (all desired): the viewport is an ordinary element, so menus, tooltips and the floating panels draw over
it natively on every OS; `holes.rs`, the webview hiding, `native_panels` and the JS toolchain can be deleted at the end.
Rejected: a second native child window with a wgpu swapchain (same overlap problem as the webview); a pure software rasterizer
(too slow); forking gpui to share a texture (deep, fragile, only as a last resort if Phase 0 fails on bandwidth).

## 1. What exists and must be reused (do not rewrite)

- **Interface to the app:** `rust/app/src/viewer.rs`. `ViewerMessage` (app -> viewer): `LoadModel(rel)`, `LoadPreview(rel)`,
  `Demo`, `Fit`, `Display(json)`, `Navigation{bindings, invert_zoom}`, `View(name)`, `Section{enabled, axis, offset(0..1), flip}`,
  `Explode(0..1)`, `Visibility{name, visible}`, `Stats`, `Markup(bool)`, `MarkupDemo`, `Title`, `Source{source, map_url}`,
  `Reply{rid, response}`, `BuildError`, `Banner`, `Raw(json)`, `Units{decimals, units}`, `Overlay(json)` (animation/analysis,
  messages `anim_*`, `result_*`), `Appearance{theme, lang}`. `ViewerEvent` (viewer -> app): `Ready`, `Loaded{parts, size}`,
  `Stats`, `MarkupPng`, `Pick(Option<name>)`, `Insert(text)`, `Ext(json)` (`{type:"ext", op, rid?, ...}`, handled in
  `app/src/app/viewer_ext.rs::ext_op`), `Overlay(json)`, `Error`. **Implement the native viewer behind exactly this interface**
  so `app.rs`, `viewer_ext.rs`, `viewer_tools.rs`, the tree, params, animation and analysis panels keep working.
- **Floating panels:** `rust/app/src/app/floating.rs` + `floating_cards.rs` render Section, Explode, Selection, Measure, build
  error and the two banners from `panel_state` JSON and send `panel_cmd`. The JSON shapes are produced today by
  `rust/viewer/src/panels.ts` reading hidden DOM. With a native viewer, produce the same JSON from Rust state (and apply
  `panel_cmd` directly), then delete `holes.rs` and the `native_panels` message. Their layout code, drag and tests are reusable.
- **Model data written by Python** (`python/soma/build.py`, `mesher.py::write_glb`): `.soma/model.glb` + `.soma/model.map.json`.
  GLB: node `soma-root` with one node per part; node name = `partId` (e.g. `0:Body`); `extras.soma` = `{partId, role, group?,
  faces:[{id, surface, triStart, triCount, area, ...direction}], edges:[{id, curve, length, segStart, segCount}], vertices:[...]}`;
  mesh with a TRIANGLES primitive (POSITION, NORMAL, u32 indices; material = base colour in *linear* sRGB, `alphaMode: BLEND`
  when alpha < 1, `doubleSided`) and an optional LINES primitive (mode 1, POSITION only, **feature edges already computed in
  Python**, material "edge" near-black). Face picking = triangle index -> `faces[].triStart/triCount`; edge picking = segment
  index -> `edges[].segStart/segCount`. `model.map.json`: `{version, build, parts:[{id, name, role, group, bbox, volume, file?,
  line?, end_line?}]}`. Units are mm, Z up.
- **Settings and navigation:** `app/src/shared/settings.ts` / `rust/crates/shared-rs/src/settings.rs`: `NAV_PRESETS` (soma,
  solidworks, fusion, onshape, creo, rhino; each a list of `button+modifier -> rotate|pan|zoom`), `invertZoom`, projection,
  display flags `edges`, `wireframe`, `transparent`, `axes`, decimals, units.
- **Measuring** stays in Python (`soma serve`, `soma-core::measure`); the viewer only sends `{type:"ext", op:"measure", ...}`
  with picked face/edge/vertex ids and shows the reply (see `app/src/renderer/measuretool.ts` for the exact request/response).
- **Reference behaviour:** the TypeScript files above are the spec. Read them before porting each feature; match their numbers
  (zoom factor, rotate speed, fit padding, FOV, colours, section cap colour, explode direction rules, trail rendering).

## 2. Architecture

New crate `rust/crates/viewer-rs` (library, no GPUI dependency, unit-testable) and a thin GPUI element in `rust/app`.

```
rust/crates/viewer-rs/
  src/lib.rs        Scene facade: load(glb, map) / camera / display / section / explode / pick / render(size) -> Frame
  src/model.rs      GLB -> Parts { id, name, role, color, alpha, tris(pos,nrm,idx), lines, faces, edges, bbox, visible, ghost }
  src/camera.rs     orbit camera (target, yaw, pitch, dist), perspective/orthographic, fit, standard views, nav presets -> actions
  src/gpu.rs        wgpu device (headless), offscreen colour+depth(+stencil) targets, MSAA 4x resolve, readback ring buffer
  src/pipelines.rs  shaded mesh, ghost/alpha pass, thick edge lines, selection/hover tint, section clip + cap, background, grid/axes
  src/pick.rs       BVH over triangles (+ line segments), ray from pixel -> PickResult{part, face?, edge?, vertex?, point}
  src/section.rs    plane from axis+offset in the model bbox; clip in shader; cap via stencil
  src/explode.rs    per-part offset vectors, steps, trails (port of explodetool.ts, pure functions with tests)
  src/viewcube.rs   cube geometry + hit regions (drawn by the app as a small second render or as GPUI paths)
  src/markup.rs     stroke layer (CPU) composited over the frame, PNG export
  shaders/*.wgsl
rust/app/src/viewport.rs   GPUI element: owns Scene, drives frames, converts Frame -> RenderImage, forwards input
```

**Frame pipeline.** The element's `prepaint` knows its bounds and `window.scale_factor()`. Render at physical pixel size
(bounds x scale). On demand only (a dirty flag set by input, messages, load, resize): render -> copy to a mapped buffer ->
convert RGBA to BGRA (or write BGRA directly from the shader target) -> `RenderImage::new` -> `paint_image`. Keep the previous
`Arc<RenderImage>` and call `window.drop_image` when replacing it (otherwise the atlas grows). Use `window.request_animation_frame()`
only while something animates (orbit inertia, explode animation, animation playback). Double-buffer the readback (map frame N while
drawing N+1) to avoid stalls; if a render is still in flight, coalesce input and render the latest state.

**Input.** The element handles `on_mouse_down/up/move`, `on_scroll_wheel`, key events and focus itself (no webview glue). Map
buttons+modifiers through `NAV_PRESETS` of the active preset. Wheel zoom toward the cursor like `viewer.ts`. Hover picking runs on
mouse move (throttled). Alt+drag = box select. Context menu = a GPUI popup menu (replaces `menu-ctx` HTML).

**Overlays** (labels, view cube, measure markers, dimension text, legend, animation bar) are drawn by GPUI on top of the image
(`div`/`canvas` with `paint_path`/text), using the projected screen positions the scene returns. This is why no text rendering is
needed in wgpu.

**Threading.** wgpu device/queue live on a worker thread owned by `viewer-rs`; the UI thread sends commands (camera, display,
resize, pick) and receives frames and pick results over channels, then calls `cx.notify()`. Picking is CPU (BVH) and may run on
the worker too.

**Selection of the implementation at run time.** A setting / env `SOMA_VIEWER=native|webview` (default `webview` until
parity). `viewer.rs::Viewer` becomes an enum-like facade (`WebViewer` today, `NativeViewer` new) exposing the same `send`/events.

## 3. Crates to add (check licenses; the user wants no license gate, but note them in `THIRD_PARTY_NOTICES.md`)
`wgpu` (with `naga` for WGSL), `pollster` or a tiny blocking helper, `gltf` (GLB import), `glam`, `bytemuck`, a BVH
(`bvh` or `parry3d`; or write a simple SAH BVH, it is ~200 lines and keeps the dependency tree small), `image` (already present,
PNG export for markup/screenshots). Pin wgpu to a version whose `raw-window-handle`/`windows` crates do not clash with gpui's
(`windows 0.61` is in the lock); the offscreen device does not need a window, so use `wgpu::Instance` with no surface.

## 4. Phases with acceptance criteria

### Phase 0 - spike (GATE). Goal: prove the readback path is fast enough and looks right.
1. `rust/crates/viewer-rs`: load `model.glb` (use the sample: build the template project, or the GLBs under
   `rust/target/selftest-data/previews/*/files/*/model.glb`), upload to wgpu, orbit camera, flat/Lambert shading, edges from the LINES
   primitive (start with 1 px lines), MSAA 4x, depth, offscreen target, readback.
2. A throwaway GPUI window/example (or `SOMA_VIEWER=native` behind a feature) that shows the frame via `paint_image` and rotates
   with the mouse.
3. Measure and write down in `rust/ISSUES.md`: frame time split (render / readback / convert / atlas upload) for the sample
   model and a large one (>= 1M triangles; generate one), at 1.0x, 1.25x and 1.5x display scale and a maximised window; input-to-photon
   feel while orbiting; whether the atlas upload stalls; memory growth over 2 minutes of orbiting (leaks from `ImageId`s).
4. **Go/no-go:** orbit >= 30 fps for the mid-size model at full-window size, no unbounded memory growth, image sharp at 1.25x. If it
   fails: stop, write ADR-010 "native viewer rejected, reason", keep ADR-008/009. If only bandwidth fails, evaluate a minimal gpui
   patch for a shared D3D11 texture (Windows) as a separate decision.

### Phase 1 - core viewport (replaces: load, camera, display)
GLB + `model.map.json` loading (`LoadModel`, `LoadPreview`, `Source`), `Loaded{parts, size}`/`Ready` events, orbit/pan/zoom with all
nav presets and `invertZoom`, perspective/orthographic, `Fit`, `View(name)` (front/back/left/right/top/bottom/iso), `Display`
(edges, wireframe, transparent/ghost, axes), per-part colour/alpha, `Visibility`, ghosted parts, background gradient and ground grid
matching `viewer.ts`, HiDPI/resize, `Stats` (same JSON keys as the webview's `stats()` so existing self tests pass), `Appearance`
(light/dark colours), `Units`.
Accept: side-by-side screenshots against the webview for 3 models; nav presets behave the same (script the events).

### Phase 2 - interaction
BVH picking (face/edge/vertex with `PickResult` like `viewer.ts`: `{partId, faceId, surface, area, point}`), hover highlight, selection
tint (multi-select with Shift/Ctrl, box select with Alt-drag), `Pick(name)` events, structure tree link (the tree is native already:
`app/src/app/tree*.rs`), context menus as GPUI popups, view cube (draw natively; click on face/edge/corner animates the camera to
that view), keyboard shortcuts currently handled inside the page.
Accept: picking returns the same ids as the webview on the same clicks (golden test: a list of pixel -> expected id for the sample
model, computed once from the webview).

### Phase 3 - tools (one at a time, each with parity screenshots and unit tests for the maths)
1. **Section**: clip plane from `axis/offset/flip` over the model bbox, cap with stencil (or a screen-space cap), "look at section"
   = camera to the plane normal, face-picked plane (`waiting` state). State JSON for `panel_state "section"` produced from Rust.
2. **Explode**: port `explodetool.ts` (direction heuristics, steps, speed, trails, send-to-agent text) as pure functions in
   `viewer-rs/src/explode.rs`; animation uses `request_animation_frame`.
3. **Measure overlay**: markers and leader lines drawn by GPUI from projected points; requests to the Python service via `Ext`.
4. **Markup**: freehand layer over the frame, tools/colours as native toolbar, PNG via the existing `MarkupPng` event.
5. **Animation** (`animtool.ts`, `animdata.ts`) and **Results/analysis** colouring (`resulttool.ts`, `resultview.ts`): vertex
   colours from FEM scalars with a legend drawn in GPUI; `Overlay(json)` messages keep their schema.
6. **Drawing link** (`drawlink.ts`), **video** (`videoview.ts`, needs a native video player or stays a separate window),
   `soma render` / external screenshot (`capture`): render offscreen at the requested size, no window needed (a plus of this design).
Accept for each: the existing self-test messages (`SOMA_SELFTEST*`, `panels_demo`) produce the same `panel_state` as before.

### Phase 4 - switch and retire
Default to native, keep `SOMA_VIEWER=webview` for one release, then delete `rust/viewer/`, `app/src/holes.rs`, the `native_panels`
path and the `wry`/`gpui-component` `webview` feature, drop `viewer.js` `include_str!`, update packaging (`rust/scripts`, CI
`rust.yml`), `THIRD_PARTY_NOTICES.md` (remove three.js, add wgpu et al.), `CHANGELOG.md`, `README.md`/`README.en.md` if they mention
the webview, `rust/MAP.md`, `rust/ROADMAP.md`, ADR-010 (supersedes ADR-008 and ADR-009).

## 5. Key technical notes and pitfalls

- **Colour:** GLB colours are linear; output is sRGB. Render to `Rgba8UnormSrgb` or convert in the shader; ensure the readback is
  premultiplied-correct for `paint_image` (opaque background, so alpha 255).
- **Thick edges:** wgpu has no wide lines; expand LINES to screen-space quads in the vertex shader (instanced, 1.5-2 px) or
  use a geometry-free technique; match the webview's `LineSegments2` look. Draw edges with a small depth bias so they win z-fights.
- **Transparency:** order independent enough for CAD: draw opaque parts first, then ghosted/alpha parts sorted by part centre
  distance, depth write off. Compare to `viewer.ts` ghost mode.
- **Section cap:** stencil increment/decrement on back/front faces, then a plane quad where stencil != 0 in the cap colour.
- **Picking precision:** pick in model space with a ray from the unprojected pixel; for edges/vertices use a pixel tolerance in
  screen space (see `viewer.ts` pick tolerance constants). Build BVHs per part, rebuild only when the model changes; explode offsets
  are applied to the ray (transform the ray into each part's local space) instead of rebuilding.
- **Resizing:** coalesce; recreate targets only when the size changes by more than a pixel; never allocate per frame.
- **DPI:** the element's bounds are logical; render at `bounds * scale_factor`, build the `RenderImage` with that pixel size, and
  paint it into the logical bounds (check `RenderImage.scale_factor` handling in gpui when it is exactly 1.25 so it stays sharp).
- **Memory:** every frame is a new `RenderImage` id. Always `drop_image` the previous one; add a soak test (2 min of synthetic
  orbit) asserting stable RSS.
- **GPU availability:** fall back to the software adapter (`wgpu` fallback / WARP on Windows) and to the webview viewer if no
  adapter is found; log which adapter was chosen (`logs/soma.log`).
- **Do not break the webview path** until Phase 4: all native work is behind the facade and `SOMA_VIEWER`.

## 6. Project rules the implementer must follow (from `CLAUDE.md`)
English for everything in the repo; UI strings via `crate::i18n::tr("...")`/`tf!` with Vietnamese entries in
`rust/app/src/i18n_vi.rs` (a test fails on a missing entry); commits only on request, English message, **no Co-Authored-By or any
AI attribution line**; update `rust/ISSUES.md`, `rust/MAP.md`, `rust/DECISIONS.md` (new ADR, never rewrite old rows),
`CHANGELOG.md` ("Unreleased"), `THIRD_PARTY_NOTICES.md` when crates are added; write files with `pathlib.write_text(...,
newline="\n")` or the Edit/Write tools (no backslash escapes via bash heredoc); only stop processes you started; Windows is the
only tested platform here, say so; long bash commands (over ~8k chars) fail on Windows, put scripts in files.
Note `rust/ISSUES.md` contains a non-UTF-8 byte (0x97): edit it as bytes.

## 7. Verification
- `cd rust && cargo fmt --all && cargo test --workspace` (add unit tests for camera maths, nav mapping, BVH picking, section plane,
  explode vectors, frame scheduling/coalescing, GLB parsing against the sample GLB).
- Window-capture self tests: `rust/target/visualpass.ps1` pattern (`SOMA_SELFTEST=<log>`, `SOMA_HIDDEN`-style capture with
  `CopyFromScreen`; scratch copies `panels.ps1`/`cards*.ps1` show the pattern: run the debug exe, wait, grab N screenshots under
  `D:\Git\AutoCAD\shots\<tag>\`). Compare native vs `SOMA_VIEWER=webview` for the same model and camera.
- Performance report from Phase 0 kept in `rust/ISSUES.md`; re-run at the end of each phase.
- Release check: `cargo build --release -p soma-app` needs the running LazyCAD closed (it locks the exe); the desktop shortcut
  `C:\Users\Public\Desktop\LazyCAD.lnk` targets `rust\target\release\soma-app.exe`.

## 8. Open decisions for the user (ask before Phase 4, not before Phase 0)
- Continue to full parity after the spike numbers, or keep webview + ADR-009?
- Video player (`videoview.ts`): native player crate, a separate OS window, or keep a small webview only for video?
- Minimum GPU target (D3D11/Vulkan/Metal) and whether a software fallback is acceptable.
