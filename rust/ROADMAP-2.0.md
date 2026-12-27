# Roadmap: LazyCAD 2.0

Closes the gaps to Claude 3D Builds. G1 to G11 are the gaps in [`docs/claude-3d-builds.md`](../docs/claude-3d-builds.md). Approved by
the maintainer on 2026-12-27 with three decisions: new 3D tools go into the three.js viewer only (ADR-011), every feature lands on
the desktop first and then on the phone, and all gaps are closed in stages. `ROADMAP.md` stays the plan of the port itself.

Sizes are relative effort (S, M, L), not calendar time. Work goes on from stage to stage and stops when there is
something for the maintainer to try (their decision of 2026-12-27, instead of a stop after every stage).

`web/` runs the renderer of the Electron app, not `rust/viewer/`, so it does not get these tools.

## Status

| Stage | State |
|---|---|
| 0 Foundation | Done 2026-12-27 except two points: the frame rate on the Pixel 10 (I-046; WebView2 and the Android emulator pass), and the Parameters and print work is tested but not committed |
| 1 Print and checks | Done 2026-12-27 on the desktop, not committed (I-047). PrusaSlicer reads and slices the 3MF; the colors in a slicer's window are still to be looked at |
| 2 Stress test | done: stress test by clicking, `soma analyze stability`. Beside the plan: the top bar is the window's title bar |
| 3 Build plan | done: build plan (`soma plan`, `make/plan.py`, tabs Parts, Buy and Steps), PDF, outlines at 1:1 (I-048) |
| 4 Try it | done: "Try it" (`soma scene`, `scenes/*.py`, `rust/viewer/src/tryit.ts`), 144 frames per second on the desktop (I-049) |
| 5 Direct editing and import | done on the desktop (2026-12-27), see I-050 |
| 6 Phone | done, looked at in the emulator only (2026-12-27), see I-051. The build server on the phone's network still has to be updated |
| 7 Edit by hand and sharing | done (2026-12-27), see I-052. The shared page was looked at in Edge on Windows, not on a real phone |
| 8 Release | guide, READMEs, changelog, licenses and CI done (2026-12-28). Not committed; version number and tag wait for the maintainer |

## Stages

### Stage 0: Foundation (S)
- Land the uncommitted Parameters and print work first (commits only when you ask).
- Add ADR-011 to `rust/DECISIONS.md`: new tools are three.js only, `SOMA_VIEWER=native` shows a "not in this view" note, and its Phase 4 waits until after 2.0.
- Write down the comparison (`docs/claude-3d-builds.md`) and these stages.
- Run `python/tests` on Windows and macOS in CI (`.github/workflows/python.yml`; `android.yml` runs them on Linux).
- **Physics spike, go/no-go for Stage 4:** `@mujoco/mujoco` 4.2.0 (Apache-2.0, 6.1 MB WASM) in WebView2 and in the Android WebView. Pass: 10 bodies with two hinges, stable, at least 30 fps on the Pixel 10.

### Stage 1: Print and checks (M) — G4, G11
- New **Make** side panel (`Side::Make` in `rust/app/src/app/shell.rs`, new `make_panel.rs`, new `soma-core/src/printing.rs`). A side panel, not the page first planned: the bed stays visible next to it. "Make" because "build" already means `soma build` here.
- Printer list in `python/soma/data/printers.json`, read by `printprep.py` and by the app (one source, also `soma print --list-printers`), plus a custom printer; the choice is remembered in settings.
- Bed view: `printprep.py` also writes a GLB of the plate; the viewer draws the bed and marks problem spots from `print.json`.
- Colors in `meshexport.write_3mf` (3MF base materials). Per-part walls and infill only if real slicers are seen to read them, otherwise listed on the card.
- `python/soma/checks.py`: `check.min_wall("Body", 3)`, `check.clearance("Lid", "Body", 0.3)`, `check.size`, `check.mass`. Run by `soma check`, reported with measured values, never blocking a build (E28). Reuses `printcheck.py` and `analysis.py`.
- The phone's job loop (`python/soma/agent.py`) sends failed checks back to the model once.

### Stage 2: Stress test by clicking (M) — G2
- Tool in the viewer: click what is held, click what is loaded, enter kg or N, choose the material, Run.
- It writes a readable `analyses/<name>.py` using the existing `near=(x, y, z)` face choice (`fem._select`), then runs the normal FEM and result overlay.
- `soma analyze stability`: center of mass against the footprint, tipping angle, and the push that tips it. Claude's stress test leaves tipping out.

### Stage 3: Build plan and templates (L) — G3, G5
- `python/soma/plan.py` and `soma plan build`, described by the agent in `make/plan.py`: `plan.make(...)`, `plan.buy(...)`, `plan.step(...)`.
- **Works without that file:** identical parts are counted by shape, screws come from `fasteners.py`, cut sizes from each part's box.
- Make page tabs: Parts, Buy, Print, Steps. A step shows its parts in 3D, starting from the Explode order. Export as PDF.
- When a part changes, affected steps say "older than the model"; **Update** asks the agent.
- Templates: flat outlines at 1:1 as PDF tiled on A4 or Letter with join marks and a 100 mm check line, plus DXF/SVG for laser cutting. Reuses `drawing.py`.
- New skill `making.md`.

### Stage 4: Try it (L) — G1
- `python/soma/scene.py`, described in `scenes/*.py`: ground, hinges and sliders with the same axis rules as `soma.anim`, motors, named actions ("Push", "Hang a coat").
- `soma scene build` writes the MuJoCo model with collision shapes: a box, rod or ball where the part is one, otherwise the part cut exactly along its own faces into convex pieces. (Planned was CoACD: it took up to 120 s for one part, the cuts take about 1 s and are closer to the shape.)
- `rust/viewer/src/tryit.ts`: loads MuJoCo only when opened. Grab and pull parts, action buttons, pause, slow motion, reset.
- **Without a scene file:** touching parts move as one body on a floor, so every model can be tried.
- `soma scene check` runs the same scene in Python (`mujoco-core`), so the agent can test that a toy rolls or a stand does not tip.
- Gears are coupled by ratio, not by tooth contact. Always labeled as an estimate.

### Stage 5: Direct editing and import (L) — G6, G8, G9
- **Sizes on the part:** a background run nudges each number parameter, compares the parts, and caches the link in `.soma/param-map.json`. The selection card then shows that part's fields. Models that build slowly do this only on request.
- **Drag handles** where a flat face follows a parameter in a straight line. Releasing it writes through `soma_core::params::set_params`.
- **Change pins:** click or circle a spot, type, send. The note to the agent carries part, face, point and code line; open pins stay visible until resolved.
- `import_sketch()` for DXF and SVG, and `import_mesh()` for STL, 3MF and OBJ. (Planned was a mesh part that STEP refuses. A closed mesh becomes a real solid of flat faces instead, so everything works with it; an open one is refused with the number of its gaps.)

### Stage 6: Phone (M)
- Printer choice, stress test, Try it, build plan and check results in LazyCAD Mobile.
- `server.py` gets `/v1/analyze`, `/v1/plan` and `/v1/scene`, announced in `/v1/health`, so older servers simply hide the features. `mobile.ts` reuses the Stage 2 to 4 modules.

### Stage 7: Edit by hand and sharing (L, may slip) — G7, G10
- **Edit by hand:** sketch on a flat face (line, rectangle, circle, arc, typed sizes), then add or cut by a depth. Stored in `edits.json` and applied by `soma build`; an edit whose face is gone is reported and skipped, never guessed. The agent can fold edits into `model.py`.
- **Share:** `soma share` writes one self-contained HTML file with the viewer and build plan, without source code unless you tick it. Optionally a revocable link on your own server.

### Stage 8: Release 2.0.0 (M)
- User guide `soma-app.md` and its images, Vietnamese texts, both READMEs, changelog, `THIRD_PARTY_NOTICES.md` (MuJoCo, CoACD), `CLAUDE.md` structure, agent template `AGENTS.md`.
- New packages pinned in `requirements-base.txt` and the bundled runtime. Version and tag only when you ask.

## Risks

| Risk | Answer |
|---|---|
| MuJoCo's web build calls itself a work in progress | Stage 0 spike decides; pin the version. If it fails, simulate in Python and play back the result |
| Small parts are unstable in physics | Convert to meters and kg, test on parts from 5 mm to 1 m |
| No Intel Mac packages for MuJoCo or CoACD (checked on PyPI) | Convex hulls, and Try it runs in the viewer without the Python check |
| Slicers ignore print settings in 3MF | Open real files in Bambu Studio and PrusaSlicer before promising it |
| Edits lose their face after a change | Report and skip |
| Users trust estimates | Same wording everywhere: estimate, test for real |

## Verification

**Five reference models**, taken from Claude's public examples and run through the whole flow at each checkpoint: wall hook, low bookshelf (48 x 28 in), wheeled toy with a gear, box with lid, phone stand.

- **Stage 1:** 3MF colors and positions read back in a test, then opened in a real slicer. A 2 mm wall fails `min_wall 3` and reports 2 mm.
- **Stage 2:** a cantilever built by clicking matches the beam formula within 10 %. A block's tipping angle matches the hand calculation.
- **Stage 3:** outline sizes in the PDF are correct to 0.1 mm (`pdfplumber`). Quantities match the model.
- **Stage 4:** a dropped cube settles, a pendulum's period matches theory within 5 %, and viewer and Python agree.
- **Stage 5:** changing a size on a clicked part changes that part. A handle dragged 10 mm moves the face 10 mm.
- **Stage 7:** a sketched hole survives a parameter change, or is reported. The shared file opens offline.

**Every stage:** independent suites start together in one call, each with its own log: `cargo test --workspace`, `cargo fmt --check`, `python -m unittest discover -s python/tests`, `npm run typecheck` in `app/`. Then `SOMA_SELFTEST` with a new step per tool, and a look at the window in light, dark, English and Vietnamese. Electron suites (`npm test`, including `animation fem`) run when `app/` or shared Python changes. Stage 6 adds `./gradlew testDebugUnitTest`, an emulator run, the Pixel 10, and publishing the APK. Only Windows and Android are tested locally; macOS and Linux rely on CI.
