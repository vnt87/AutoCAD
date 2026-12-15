# Native viewer work log (append only)

One entry per milestone: what was done, numbers, decisions, open problems, exact next step.

## 2026-12-14 — start (session 1)

- Branch `native-viewer` created from `main` (31c931b). Windows only is tested here.
- Read CLAUDE.md, NATIVE-VIEWER.md, ADR-008/009/010, `app/src/viewer.rs`, mesher.py `write_glb`, gpui `paint_image`/`RenderImage`.
- Sample GLBs in `rust/target/selftest-data/workspaces/*/.soma/model.glb` are only 39 KB; the bench example generates
  mid-size (100k tris) and large (1M tris) models procedurally.
- Decisions made without the user:
  - Phase 0 gate artefacts: `viewer-rs` headless `bench` example for the numbers plus a GPUI spike window example in
    `soma-app` for the visual check (the plan allows "a throwaway GPUI window/example").
  - Hand-rolled GLB expectations kept loose: use the `gltf` crate as the plan says; fall back to a small own parser if
    versions clash.
- Next step: write `rust/crates/viewer-rs` (model, camera, gpu, pipelines) + bench example, run the gate measurements.

## 2026-12-14 — Phase 0: `viewer-rs` crate and the gate numbers

- `rust/crates/viewer-rs` written: `model.rs` (GLB via the `gltf` crate, extras, map.json),
  `camera.rs` (orbit, fit, standard views, nav presets), `section.rs`, `explode.rs` (first pass),
  `gpu.rs` (wgpu 27 offscreen device, MSAA 4x, shaded/ghost/wire/line pipelines, per-part
  buffers with change-only uniform uploads, pipelined two-slot readback), `lib.rs` (Scene facade,
  `stats()` with the webview's keys), shaders `mesh.wgsl`/`lines.wgsl`, example `bench`.
- Crate versions pinned: wgpu 27 (26 failed: wgpu-hal 26 + windows 0.58 D3D12 mismatch),
  gltf 1.4 (+`extras`), glam 0.30, bytemuck 1, serde, serde_json; dev: image 0.25 (png),
  windows 0.61 (RSS). `naga 27` with the `termcolor` feature is a direct dependency: gpui's
  blade-graphics pulls naga 25 which turns on codespan-reporting/termcolor for the whole graph,
  and naga 27 then needs the matching feature or `String: WriteColor` fails next to gpui.
- 15 unit tests (model, camera, section, explode) green; `cargo test -p viewer-rs` passes.
- Bench (`cargo run --release -p viewer-rs --example bench`), RTX 4070 Ti SUPER, D3D12,
  1600x1000 physical (= 1280x800 window at 1.25x), warm 20:
  - sample model (2 parts, 568 tris, 240 segs): 426 fps, render 0.02 ms, readback 2.1 ms.
  - mid city (8000 parts, 96k tris, 96k segs): 37.4 fps over 600 frames, render 5.4 ms,
    readback 21 ms (GPU-bound: 16k small draws per frame).
  - large heightfield (1 part, 2M tris): 386 fps, render 0.02 ms, readback 2.4 ms.
  - debug build of the mid city: 2.7 fps (validation overhead); the shipped app is release.
  - RSS plateaus: +116..272 MB over the runs and flat afterwards (no per-frame growth).
- Fixes found on the way: depth attachment must be MSAA too; `get_mapped_range` needs a prior
  `map_async` + `device.poll`; single-buffer readback cost a frame of stall (ping-pong slots).
- Known cosmetic gap: `Camera::fit` uses the bounding sphere, looser than the webview's box fit
  (the sample model sits small in frame). Fix in Phase 1 against the webview screenshots.
- Spike window example `rust/app/examples/native_spike.rs` (paint_image path, mouse orbit/pan,
  wheel zoom, drop_image of replaced frames) compiles; capture script `shots/spike.ps1`.
- Next step: run the spike capture, LOOK at the three screenshots (sharpness at the display
  scale, colour parity with the bench PNGs), then write the numbers into `rust/ISSUES.md`,
  ADR-010 status, CHANGELOG, MAP, THIRD_PARTY_NOTICES and commit Phase 0.

## 2026-12-15 — Spike window on screen; Phase 0 verified; committed

- The spike window runs: `cargo run -p soma-app --example native_spike` (debug) opens a 1280x800
  window at 1.25x, renders the frame at 1600x1000 and paints it through `paint_image`.
  Mouse drag orbits, middle/right pans, the wheel zooms. `shots/spike.ps1` captures the window
  rect plus a simulated drag and wheel (screenshots in `shots/spike/`).
- On screen: the model is centred and sharp at 1.25x, the colours match the bench PNG
  (white lid, blue body, dark background), orbit and zoom visibly work, edges render.
  This is verified on screen, not only by tests.
- Two capture bugs found and fixed on the way (both in the throwaway tooling, not the viewer):
  - the capture script picked the console window of the console-subsystem exe instead of the
    gpui window (fixed by enumerating the process's biggest visible window, `WinFind`);
  - the capture process was not DPI aware, so `GetWindowRect` returned the virtualised 1294x838
    rect while `CopyFromScreen` grabbed physical pixels — the model looked shifted to the
    bottom-right. `SetProcessDpiAwarenessContext(PER_MONITOR_AWARE_V2)` fixed it; the rect is
    now 1618x1047 physical for the 1280x800 logical window and the frame is centred.
- The `frame-dump.png` debug path (`SPIKE_DUMP`) proved the renderer itself was always centred:
  the offset was presentation/capture only.
- naga fix: `naga = { version = "27", features = ["termcolor"] }` as a direct dependency of
  viewer-rs — gpui's blade-graphics pulls naga 25 with codespan-reporting/termcolor for the
  whole graph, so naga 27 needs the matching feature or `String: WriteColor` fails to compile.
- `cargo fmt --all` + `cargo test --workspace` (CARGO_TARGET_DIR=target-nv): 86 soma-app,
  206 soma-core, 11 shared, 12 viewer-rs tests, all green.
- Docs written: I-044 in `rust/ISSUES.md`, ADR-010 accepted in `rust/DECISIONS.md`, CHANGELOG
  (Unreleased), `rust/MAP.md` Wave 4, THIRD_PARTY_NOTICES (new crate table).
- `.gitignore`: `rust/target-nv/` added; `rust/app/examples/native_spike.rs` force-added
  (the repo ignores `examples/`).
- Decisions made without the user: (1) the spike example is force-added to git although
  `examples/` is ignored, so the gate is reproducible; (2) `Camera::fit` stays sphere-based for
  Phase 0 and gets the webview's box fit in Phase 1; (3) the capture script's DPI fix lives in
  `shots/spike.ps1` rather than the exe, since the app itself is DPI aware through gpui.
- Windows only is tested (D3D12, RTX 4070 Ti SUPER); no Linux/macOS check.
- Next step: Phase 1 — the `SOMA_VIEWER=native` facade in the app (`rust/app/src/viewport.rs`
  wrapping viewer-rs in a gpui element), wire the model open path to `Scene`, and compare the
  native frame against the webview on the same model.

## 2026-12-15 — Phase 1: `SOMA_VIEWER=native` in the app (session 2)

- Found the previous session's uncommitted `bg.wgsl` never compiled (`@builtin_vertex_index`): fixed to `@builtin(vertex_index)`.
- `rust/app/src/viewport.rs` (+ `viewport/chrome.rs`): the GPUI element around `viewer-rs`. `Viewer` (viewer.rs) is now a
  facade over `Backend::{Web, Native}`: `element()`, `set_shown()`, `is_shown()`, `web()` (for the Windows hole-punch),
  `send()` (takes `&mut App`), so app.rs, shell.rs, compact.rs and floating.rs hold no webview type any more.
  `SOMA_VIEWER=native` selects it; the webview stays the default.
- The native viewport takes the JSON of every `ViewerMessage` (`receive`) and answers with the same JSON the page posts
  (`ready`, `loaded`, `stats`, `error`) through the existing inbox, so `ViewerEvent::parse` and all handlers are unchanged.
  Handled: load/demo/source/fit/view/appearance/display/navigation/section/explode/visibility/stats. Everything else (tool
  cards, overlays, build error, banners...) is ignored for now, not an error.
- Native chrome over the view: the view cube (cells = side/edge/corner, hover, click to look from there, drag to rotate;
  geometry in `viewer-rs/src/viewcube.rs` with tests), the button column (Fit all, Default view, Origin and axes, Display)
  and the Display menu (Edges, Wireframe, Transparent, Origin and axes, the six views). Vietnamese strings added.
- Camera parity fixed against the webview (`viewer.ts`): iso is (0.8,-1.2,0.9); standard views frame the whole model
  (`Camera::view`); fit pad 1.05; OrbitControls speeds (full height = 360 degrees); wheel = 0.95 per notch towards the cursor
  (`zoom_at`, tested). **Bug found by a new test:** pan moved the picture against the cursor since Phase 0; fixed with the
  camera basis (`Camera::basis`, tested).
- Verified on screen with `shots/nvpass.ps1` (window capture + scripted mouse; shots in `shots/nv1*`): model, cube, buttons,
  Display menu, drag orbit, cube click to TOP, menu click to Front. The debug build renders slowly (about 0.7 s per frame), the
  release build is what the gate numbers measure.
- Note: the webview showed "1 hidden" part on the same model; native honours the same `visibility` messages, so both show the
  lid only. Not a renderer bug.
- Not done in Phase 1 yet: the structure tree (it is in the webview page, NOT native as NATIVE-VIEWER.md assumed: the native
  tree is the file tree), the tool dock (Measure, Section, Explode, Mark up), `stats.selection`. They come with Phase 2/3.
- Next step: commit, then Phase 2: BVH picking, hover/selection tint, `pick` events and the native structure tree.

## 2026-12-15 — Phase 2: picking, selection, tree, context menu (session 2)

- `viewer-rs/src/pick.rs`: a BVH per part (median split, leaf of 4), ray/triangle tests, `Scene::pick_at/pick_ray` with the
  webview's rules (hidden parts and what the section cuts away do not count, ghosted parts only when nothing solid is behind,
  explode offsets applied to the ray), `face_of_triangle`, `parts_in_rect` for the Alt-drag frame. 4 new tests, one compares
  the BVH with a brute force search on 1,600 triangles. A box test found `box_part` had its top and bottom faces swapped in
  the face table: fixed.
- Rendering: selected parts glow (three.js emissive 0x5a2e00 equivalent, `offset.w` of the part uniform), the picked face is
  painted over the model in the accent orange (second pipeline `highlight`, depth bias, one uniform slot per overlay), ghosted
  parts use the ghost pass. `Gpu::pipelined` is off for the app, so a still picture after the last input is the newest state
  (the bench turns it on: its numbers stay comparable).
- `app/src/viewport/select.rs`: click = select (Shift/Ctrl add or remove, nothing clears), Alt+drag frame, double click = orbit
  pivot, right click = context menu (part, selection, or empty space; same items as `extras.ts`), keys H, Shift H, I, T, Esc,
  the structure tree panel (eye, ghost, colour swatch, groups, click/Shift/Ctrl select), `units`, `stats.selection`.
- The app is told like the page told it: a `pick` event, the selection card's `panel_state` (name, face and area, a peek at the
  code lines from `map.json` file/line/end_line, Code and Send buttons), and the agent's text (`selectionText` port) as an
  `insert` event. The native selection card (`floating.rs`) therefore works with the native viewer; `panel_cmd` close/code/agent
  is answered here.
- Verified on screen (debug build, Windows only, `shots/nv2a`, `shots/nv2b`): tree with both parts, click selects the Lid and
  paints its top face, the card shows "Face · plane · 2386.3 mm²" with the code peek, the context menu opens with the
  part's items. Not seen on screen: Shift/Ctrl multi select, Alt-drag frame, double-click pivot, keys.
- NATIVE-VIEWER.md's "the tree is native already" was wrong (that is the file tree): a native structure tree was needed and
  is done here.
- Next step: Phase 3, section cap + panel_state, explode port, measure overlay, markup, animation/results, capture.

## 2026-12-15 — Phase 3 (session 2): section, explode, measure, markup, capture

Committed in four steps (`dc68013` Phase 2 + section, `f96c839` explode, `06119b5` measure, markup commit after it). Windows only,
debug build, every picture below was looked at (`shots/nv3*`).

- **Section** (`viewer-rs/src/section.rs` `SectionTool`, `app/src/viewport/tools.rs`): axis X/Y/Z/Face, slider, typed value,
  Flip, Look at section, picking a planar face; a stencil cap (Depth24PlusStencil8, inc/dec per solid part, plate where the count
  is not zero). The card is the native floating card, driven by `panel_state "section"`. On screen: X and Z cuts with the card.
  An integration test (`tests/section_render.rs`) renders a Z cut of the demo model and of a real project model and checks the
  cap colour. The Z-cut that "vanished" in `nv3b/nv3d` was a 1 mm lid cut at 26 mm with the Body hidden: the picture is right
  (the lid shows its underside), not a bug.
- **Explode** (`viewer-rs/src/explode.rs`, `app/src/viewport/explode.rs`): a SIMPLIFIED port. One axis chosen like `autoAxis`
  (where boxes touch and footprints overlap), the biggest part stays, others move away nearest first past what is in their way;
  0.5 = gap 5 % of the diagonal, 1.0 = three times that. Animated slider, play/assemble, speed, trails (line sets over the
  model), Fit, send-to-agent text, `panel_state "explode"`. NOT ported: the disassembly analysis (ray tests, sub-assemblies,
  forced steps, slanted directions) and the step buttons (they are shown disabled). On screen: Lid and Body pulled apart.
- **Measure** (`viewer-rs/src/probe.rs`, `app/src/viewport/measure.rs`): vertex (9 px) / edge (7 px) / face probe with
  occlusion, section and ghost rules; the Python service through the app's `ext` ops (`measure_start`, `measure_prepare`,
  `measure_query`, answered as `ext_reply`); the card rows are a port of `measuretool.ts` `render`, the marks (orange face and
  edges, distance lines, dots, value label) are drawn in the scene (line sets) and by GPUI. On screen with the real service:
  face (plane, normal +Z, 2,386.27 mm²), edge (52.00 mm), face + edge (shortest 0, point to point 35.49, angle 90°). NOT
  ported: the click on the cap ("cannot be measured" note) and the pick of a section rim.
- **Markup** (`viewer-rs/src/markup.rs`, `app/src/viewport/markup.rs`): a REDUCED port: pen, line, arrow, rectangle, ellipse,
  six colours, undo, clear, cancel, send. The PNG is the view rendered at its size with the strokes rasterised over it, sent as
  `markup_png` (the app files it under `.soma/feedback` and puts the note in the agent's input; checked: file and note
  exist and the file shows the strokes). NOT ported: text, select/move/rotate/scale of shapes, the grid, the blank sheet, zoom.
- **Dock**: four icon buttons with tooltips (Measure, Section, Explode, Mark up) at the top of the view, left of the cube.
- **Capture** (`capture` message -> `ext capture_done`, for `soma render` and external screenshots): written, compiles, same
  code path as the markup PNG, NOT exercised through `soma render`.
- **Not done in Phase 3** (each is a port of 500 to 1,100 lines of TypeScript plus GPU work): animation playback
  (`anim_*` overlay messages: animdata, camera flights, captions, per-part transforms), results colouring (`result_*`: vertex
  colours, deformed shape, legend, spot), the drawing-in-3D link, the video player (no native counterpart), the build error and
  banner cards as `panel_state` from the native viewer (they are app-side cards today and the app already shows them), the
  light theme and release build were not looked at. The `anim_*` / `result_*` messages are ignored by the native viewport.
- Tests: `cargo test --workspace` (target-nv): 92 app, 206 core (2 ignored), 11 shared, 29 viewer-rs, 2 section render.
- Next step for whoever continues: port `animtool.ts`/`animdata.ts` (Overlay messages) and `resulttool.ts`/`resultview.ts`
  (needs a per-vertex colour pipeline and a legend), then Phase 4 only after the user decides (see NATIVE-VIEWER.md section 8).

## Phase 3 addendum (session 3): animation, results, drawing link (2026-12-15)

Done, built on `native-viewer`, tested on Windows only (debug build; `cargo test --workspace` passes: 92 app, 206 core, 11 shared, viewer-rs incl. the animation and FEM-result file tests):

- **Animation** (`d0a38d4`): `anim_*` messages, poses with rotation, camera follow, hidden/ghost states, title, captions, labels. Seen on screen: the lid lifts, caption and label follow, time counter stops at the end.
- **Results colouring**: `result_*` messages. Thickness (green, legend, limit, hover tip, click pins a spot) and a FEM result (deformed lid at true scale, safety legend, report panel) seen on screen. Not seen: stress/displacement field switching, custom range, the static-shape play cycle, inch units. Simplified: no load-case markers or arrows, edges hidden while deformed, the tree is hidden for a single-part result (not investigated), GPU buffers rebuilt on each scale change.
- **Drawing link**: `drawing_view`, `drawing_dim`, `drawing_clear` with `drawing_hint` back. Seen on screen: a linear dimension of the top view (camera turned to look down with the sheet's up pointing up, points and the label, the measured line, the card). Not seen: section views (section tool on the plane), detail circles, diameter/angle dimensions, ghosting of other parts for a multi-part view.
- Fixed on the way: a view squeezed beside a page has no real size, so framing waits for the first real size (`pending_fit`); the viewport clips its cards (`overflow_hidden`).

Video and capture (same session, after the Stop hook asked for them):

- **Video player**: `app/src/viewport/video.rs` + `mfvideo.rs`. Windows Media Foundation source reader decodes one BGRA picture at a time; the viewport shows it in a card and answers the Animation panel's `video_*` messages with `video_state`. Seen on screen with an ffmpeg H.264 MP4: the picture shows (a solid red file decodes as red, so no channel swap), play advances the clock, the panel's pause/step/close work, playing stops at the end with the play icon back. Limits: Windows only (other systems report that they have no decoder), no audio, no volume or mute, VP9 MP4s (the fallback of `soma render` when H.264 cannot be encoded) are not decoded, the files `soma render --video` makes were not tried (the Rust app cannot encode videos yet, I-031 area).
- **`soma render` through the native viewer**: with the native app running, `soma render --view iso --size 800x500`, `--anim open-the-lid --at 2` and `--result thickness` each produced a correct PNG (box, raised lid with caption and label, green thickness with legend). `--video` and `--sheet` were not run.
- **Acceptance of the earlier self-test `panel_state` messages** was only covered by the unit tests and the on-screen checks listed above, not by re-running the old self-test scripts.


Phase 4 was not started. Next step: your decision on Phase 4 (native as the default, deleting `holes.rs` and `rust/viewer/`); before that, look at section and detail drawing views, result field switching, VP9 video and `soma render --video`.

## Side-by-side fixes (session 4)

Found by putting the WebView and the native viewer next to each other on the same model.

- **Edges were wrong, not just faint.** `bind_part` always bound the triangle positions to vertex slot 0, also for the edge pass, so the
  "edges" were pairs of mesh vertices: chords across the corner arcs, a stray diagonal on the lid, the real seam lines missing. The edge
  pass now binds the part's own LINES buffer (`crates/viewer-rs/src/gpu.rs`). A depth bias on line pipelines is not applied by WebGPU, so the
  small pull towards the eye is done in `shaders/lines.wgsl` (clip-space z, scaled by w).
- Panels: a drag now ends reliably (window-level move and release listeners while a drag runs; the panel's `occlude()` hid the root from
  hit-testing before). Toolbar: names show when the view is wide enough, it is centred in the view, with the divider before Mark up and the
  page's camera icon. Structure tree starts collapsed and reads "<model name> - N hidden" like the page (`title` message handled).
  View cube: axes triad (X red, Y green, Z blue) at the left-front-bottom corner.
- Checked on screen (Windows, debug build): lid corner before/after, top view, narrow and maximised window. Tests: 92 + 206 + 11 + 34 + 2 + 2.
- Not done: face labels tilted with the cube faces (page does; gpui text rotation not tried), the page's cube face colours.

### Edge width and curved-wall shading

- **Edge width:** wgpu draws lines one pixel wide, so `shaders/lines.wgsl` now expands every segment to a screen-space quad
  (`EDGE_WIDTH_PX` = 1.6 physical px in `gpu.rs`, one instance per segment, the LINES buffer read with a stride of two vertices, ends extended
  by half the width so polyline corners close). The viewport size reaches the shader in `bg.zw`. The page's own edges are plain 1 px
  `LineBasicMaterial` lines, so 1.6 px is my estimate of the look from the side-by-side screenshot, not a measured match.
- **Curved wall:** the GLB normals are within 1 to 4 degrees of the true surface, so the bands were 8-bit steps of a very low-contrast dark
  gradient (the blue fillet), not geometry. `shaders/mesh.wgsl` adds a triangular dither of one sRGB step to the lit colour.
  The page's material also has a specular term (roughness 0.6) that this shader does not have.

