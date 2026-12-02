# Port map: AutoCAD

1 of 10 units have a Rust port; no original changed since it was recorded.

## Ports

| Unit | Crate | In Rust | Kept in the original | Cases | Last diff | Original | Last change |
| --- | --- | --- | --- | ---: | ---: | --- | --- |
| `app/src/shared/` | `rust/crates/shared-rs` | `readOnlyReason`, `fileOpBlockReason`, `affectsBuild`, `affectsAnimation`, `helpSections`, `helpImages`, `navPreset`, `navAction`, `navLegend`, `skillIdFrom`, `uniqueSkillId`, `accountProvider`, `isRecommendedModel`, `chooseCopilotDefault`, `accountLabel`, `isDisplayUnits`, `lengthScale`, `inchDigits`, `shownQty`, `fromShownQty`, `parseVersion`, `isNewerVersion`, `isVoiceLanguage` | `openTabTitle`, `cleanSettings`, `applyPatch`, `isEffort`, `evalNumber` | 4180 | 4180/4180 | unchanged | none |

## Not ported yet

In the order `analyze` suggests.

| Unit | Status | Lines | Exports | Readiness |
| --- | --- | ---: | ---: | ---: |
| `app/src/renderer/` | caution | 15962 | 108 | 0 |
| `app/src/main/` | caution | 6901 | 249 | 0 |
| `app/scripts/` | caution | 56 | 1 | 95 |
| `rust/scripts/` | ready | 16 | 0 | 74 |
| `app/src/preload/` | ready | 219 | 0 | 85 |
| `rust/viewer/src/dom.ts` | ready | 143 | 0 | 95 |
| `rust/viewer/scripts/` | ready | 27 | 0 | 91 |
| `rust/viewer/src/main.ts` | ready | 250 | 0 | 58 |
| `app/resources/somaai/` | blocked | 697 | 23 | 0 |

1 of these unit has no port on purpose (1 blocked, 0 kept in the original), so 8 units are left to port:

- `app/resources/somaai/`: blocked, Uses dynamic code (eval, code built at runtime or computed imports)

Regenerate with `rust-anything map --write`. Commit this file: when the original changes upstream, the next map marks every port whose recording it outdated.
