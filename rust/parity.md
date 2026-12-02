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
| `params.mjs` | `parameters.json` | `soma-core::params` tests |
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
