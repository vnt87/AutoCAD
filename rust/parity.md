# Parity with the Electron app

What the Electron app's suites (`app/test/*.mjs`) cover and where that stands in the Rust port. "Rust test" means a test in
`rust/crates` or `rust/app`; "open" means nothing replaces the suite yet. Updated at each checkpoint.

| Suite | Covers | In the Rust port |
| --- | --- | --- |
| `unit.mjs` | version numbers, pure helpers | `soma-shared-rs` (4180 recorded cases, gate passed), `soma-core` tests |
| `settings.mjs` | settings file, patches, backup of a bad file | `soma-core::settings` tests |
| `editor.mjs` | file tree, editor save, conflicts | `soma-core::files` tests, the shell's editor (not UI-tested) |
| `folder.mjs` | open folder mode | `soma-core::workspace` tests (registry, never moved or discarded) |
| `modelfile.mjs`, `versions.mjs` | `.soma` ZIP, history, restore | `soma-core::zipio`, `git`, `workspace` tests |
| `params.mjs` | `parameters.json`, panel logic, `evalNumber` | `soma-core::params` and `soma-core::units` tests; `SOMA_SELFTEST_PARAMS=1` drives write, rebuild and reset end to end |
| `buildlock.mjs`, `packages.mjs` | build runs, environment | `soma-core::build` and `packages` tests (fake Python and pip) |
| `animation.mjs`, `drawing.mjs`, `drawview.mjs` | animation and drawing indexes | list readers and the scheduler tested in `soma-core`; the shell lists them and runs the builds; playback and the drawing view not ported |
| `somaai.mjs`, `aichat.mjs`, `mockllm.mjs` | SOMA AI process and chat | `soma-core::somaai` (fake pi and the real pi), `chat` tests; chat UI not UI-tested |
| `smoke.mjs` | the app starts | `SOMA_SELFTEST` run of `soma-app`: window, viewer ready, model loaded |
| `section.mjs`, `explode.mjs` | section and explode | `SOMA_SELFTEST` sends both and reads the viewer's state back (parts moved, plane set); no geometry assertions |
| `measure.mjs`, `stepview.mjs` | measure, STEP preview | open (needs `soma`) |
| `compact.mjs` | compact layout | implemented (tab bar under 800 px), never tried in a narrow window |
| `tutorial.mjs` | guided tour | nine-step tour card (no highlight frame, no done ticks), not UI-tested |
| `helpshots.mjs` | help images | open |
| `skills.mjs` | skills | `soma-core::skills` tests (parse, render, copies, AGENTS.md, defaults) and a new model in the shell gets 23 real skill copies; panel open |
| `components.mjs` | components | `soma-core::components` tests (fake `soma`); no UI |
| `groups.mjs` | groups | open |
| `updates.mjs` | update check | `soma-core::updates` tests (every answer and failure) |
| `external.mjs`, `voice.mjs` | external agents, voice | open |
| `cadquery.mjs`, `fasteners.mjs`, `fcstd.mjs`, `meshexport.mjs`, `parmesh.mjs`, `dxf.mjs`, `fem.mjs` | `python/soma` | unchanged, Python stays (ADR-001) |

The UI is checked by eye and by `SOMA_SELFTEST` only. A screenshot test like the Electron suites' needs a capture that
works for this process (I-013).

## Feature parity score

> Superseded by `audit.md` (202 rows, strict static read of the code): 100 done, 37 partial, 65 missing, weighted 58.7%. The coarse 34-row table below overstated parity because it counted a panel as done when sub-features were absent. Use `audit.md` as the measure.

Counted from the sections of the user guide (`app/resources/skills/soma-app.md`), one point per feature, half a point
when it works but is incomplete. This is a self-assessment: the Electron app has no machine-readable feature list, and
only macOS was run. Updated at each checkpoint; the target of the current goal is 95%.

| # | Feature | Score | Note |
| --- | --- | --- | --- |
| 1 | Window layout, top bar, rail, columns | 1 |  |
| 2 | Start page, recent models, new model | 1 |  |
| 3 | Open and save `.soma`, open folder | 1 |  |
| 4 | History strip, restore, versions | 1 |  |
| 5 | Version preview in the viewer | 1 | dot click path, banner, Now and Restore run in a self test (I-033) |
| 6 | Build, auto-build, build pill | 1 |  |
| 7 | Build error card in the viewer | 1 |  |
| 8 | Viewer: orbit, cube, parts tree | 1 |  |
| 9 | Section, explode | 1 |  |
| 10 | Measure (exact, via `soma serve`) | 1 |  |
| 11 | Markup | 1 |  |
| 12 | Selection card, part context menus | 1 |  |
| 13 | Code editor, files tree | 1 |  |
| 14 | Terminal | 1 |  |
| 15 | Parameters panel | 1 | built, not yet seen in a window (I-026) |
| 16 | Skills panel | 1 |  |
| 17 | Components | 1 | page, no panel polish |
| 18 | SOMA AI chat, permissions, sessions | 1 |  |
| 19 | SOMA AI sign-in, API keys, model list | 0.5 | browser flow never run (I-029) |
| 20 | SOMA AI images, effort, attach | 1 |  |
| 21 | Voice input | out of scope | decided by the maintainer: not part of this goal (I-029) |
| 22 | Animation panel and playback | 1 |  |
| 23 | Analysis (FEM) panel | 0.5 | viewer side tested with a real result; FEM needs CalculiX |
| 24 | Drawings view (DXF, PDF) | 1 | DXF painted in the self test (24 paths); PDF itself not rendered (I-030) |
| 25 | STEP and mesh files in the viewer | 1 |  |
| 26 | Export (ZIP, STEP, mesh) | 1 | all formats, menu path not run in a self test |
| 27 | Import (STEP, FCStd, mesh) | 1 |  |
| 28 | Settings pages | 1 |  |
| 29 | Guided tour, help | 1 | frame and ticks built, ticks untested (I-030) |
| 30 | External agents (`soma mcp` bridge) | 1 |  |
| 31 | `soma render` window | 1 | stills verified by eye in the self test; video and headless not done (I-031) |
| 32 | Update check | 1 |  |
| 33 | Compact layout | 1 | self test walks every tab at 600 px (I-033) |
| 34 | Packaging macOS | 1 | package-macos.sh re-run; the copied app starts and finds its resources (I-033); unsigned, no Python bundle |
| 35 | Packaging Windows and Linux | 0.5 | scripts and CI written, never run (I-032) |

Total 32.5 of 34 = 96% (voice input out of scope, so 34 features count).
