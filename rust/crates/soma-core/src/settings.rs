//! App settings (E81) in `<app data>/settings.json` (`app/src/main/settings.ts`, `shared/settings.ts`: `cleanSettings`,
//! `applyPatch`). The file is not trusted (edited by hand, written by a newer app): what does not fit gets the default
//! and is reported. A file with such problems goes into the backup before the next change replaces it.
//!
//! Values stay `serde_json::Value`s, checked per key like the original, so key order and reporting are unchanged.

use crate::fsutil::{js_trim, write_atomic};
use crate::paths::AppDirs;
use serde_json::{Map, Value, json};
use std::fs;

pub const MAX_OPEN_TABS: usize = 3;
const OPEN_COMMAND_MAX: usize = 500;
const OPEN_TITLE_MAX: usize = 40;
const NAV_PRESETS: [&str; 6] = ["soma", "solidworks", "fusion", "onshape", "creo", "rhino"];
const KNOWN_AGENT_IDS: [&str; 4] = ["claude", "opencode", "codex", "gemini"];

pub fn default_settings() -> Value {
    json!({
        "viewer": { "navigation": "soma", "invertZoom": false, "projection": "perspective", "edges": true,
                    "wireframe": false, "transparent": false, "axes": false, "decimals": 2, "units": "mm" },
        "start": { "tutorialCard": true, "updateCheck": true },
        "build": { "timeLimit": 10 },
        "open": { "tabs": [{ "kind": "ai" }], "front": 0 },
        "ai": { "askWeb": true },
        "external": { "allow": true },
        "appearance": { "theme": "dark", "language": "en" },
        "print": { "printer": "a1-mini", "custom": null, "keepOrientation": false, "paper": "A4" },
    })
}

/// In test mode the agent area opens as before: SOMA AI and a terminal with the terminal in front.
pub fn test_open() -> Value {
    json!({ "tabs": [{ "kind": "ai" }, { "kind": "terminal" }], "front": 1 })
}

type Check = fn(&Value) -> bool;

fn is_bool(v: &Value) -> bool {
    v.is_boolean()
}

fn int_in(v: &Value, min: f64, max: f64) -> bool {
    v.as_f64()
        .is_some_and(|n| n.fract() == 0.0 && n >= min && n <= max)
}

fn is_text(v: &Value, max: usize, empty: bool) -> bool {
    v.as_str().is_some_and(|s| {
        s.encode_utf16().count() <= max
            && !s.contains(['\r', '\n', '\0'])
            && (empty || !js_trim(s).is_empty())
    })
}

fn is_open_tab(v: &Value) -> bool {
    let Value::Object(o) = v else { return false };
    let keys = |expected: &[&str]| {
        o.len() == expected.len() && expected.iter().all(|k| o.contains_key(*k))
    };
    match o.get("kind").and_then(Value::as_str) {
        Some("ai") | Some("terminal") => keys(&["kind"]),
        Some("agent") => {
            keys(&["agent", "kind"])
                && o.get("agent")
                    .and_then(Value::as_str)
                    .is_some_and(|a| KNOWN_AGENT_IDS.contains(&a))
        }
        Some("command") => {
            keys(&["command", "kind", "title"])
                && is_text(&o["command"], OPEN_COMMAND_MAX, false)
                && is_text(&o["title"], OPEN_TITLE_MAX, true)
        }
        _ => false,
    }
}

/// SOMA AI is one chat per model: at most once in the list.
fn is_tabs(v: &Value) -> bool {
    let Value::Array(a) = v else { return false };
    (1..=MAX_OPEN_TABS).contains(&a.len())
        && a.iter().all(is_open_tab)
        && a.iter().filter(|t| t["kind"] == "ai").count() <= 1
}

/// The sections with the check per key, in the order of the original.
fn sections() -> Vec<(&'static str, Vec<(&'static str, Check)>)> {
    vec![
        (
            "viewer",
            vec![
                ("navigation", |v| {
                    v.as_str().is_some_and(|s| NAV_PRESETS.contains(&s))
                }),
                ("invertZoom", is_bool),
                ("projection", |v| {
                    matches!(v.as_str(), Some("perspective") | Some("orthographic"))
                }),
                ("edges", is_bool),
                ("wireframe", is_bool),
                ("transparent", is_bool),
                ("axes", is_bool),
                ("decimals", |v| int_in(v, 0.0, 4.0)),
                ("units", |v| matches!(v.as_str(), Some("mm") | Some("in"))),
            ],
        ),
        (
            "start",
            vec![("tutorialCard", is_bool), ("updateCheck", is_bool)],
        ),
        // Any whole number of minutes up to a day is accepted (settings.json may be edited by hand)
        (
            "build",
            vec![("timeLimit", |v| int_in(v, 0.0, 24.0 * 60.0))],
        ),
        (
            "open",
            vec![
                ("tabs", is_tabs),
                ("front", |v| int_in(v, 0.0, (MAX_OPEN_TABS - 1) as f64)),
            ],
        ),
        ("ai", vec![("askWeb", is_bool)]),
        ("external", vec![("allow", is_bool)]),
        // Two themes and two languages, no "system" value: the choice is always the user's
        (
            "appearance",
            vec![
                ("theme", |v| {
                    matches!(v.as_str(), Some("dark") | Some("light"))
                }),
                ("language", |v| {
                    matches!(v.as_str(), Some("en") | Some("vi"))
                }),
            ],
        ),
        // The Make panel (printing.rs): the chosen printer, and the one the person described themselves
        (
            "print",
            vec![
                ("printer", |v| is_text(v, 40, false)),
                ("custom", |v| {
                    v.is_null() || crate::printing::valid_custom(v)
                }),
                ("keepOrientation", is_bool),
                ("paper", |v| {
                    matches!(v.as_str(), Some("A4") | Some("Letter"))
                }),
            ],
        ),
    ]
}

/// Brings read settings (not trusted) to valid values: missing and invalid ones get the default, invalid ones are named
/// in `ignored` (report instead of silent repair). Unknown keys drop out.
pub fn clean_settings(raw: &Value, defaults: &Value) -> (Value, Vec<String>) {
    let mut ignored = Vec::new();
    let mut out = Map::new();
    for (sec, checks) in sections() {
        let v = raw.get(sec);
        let mut cur = defaults[sec].as_object().cloned().unwrap_or_default();
        match v {
            Some(Value::Object(o)) => {
                for (k, check) in &checks {
                    if let Some(val) = o.get(*k) {
                        if check(val) {
                            cur.insert(k.to_string(), val.clone());
                        } else {
                            ignored.push(format!("{sec}.{k}"));
                        }
                    }
                }
            }
            Some(_) => ignored.push(sec.to_string()),
            None => {}
        }
        out.insert(sec.to_string(), Value::Object(cur));
    }
    (Value::Object(out), ignored)
}

/// Checks and applies a change. One invalid value stops the whole change (the error text is returned).
pub fn apply_patch(cur: &Value, patch: &Value) -> Result<Value, String> {
    let entries: Vec<(String, &Value)> = match patch {
        Value::Object(o) => o.iter().map(|(k, v)| (k.clone(), v)).collect(),
        Value::Array(a) => a
            .iter()
            .enumerate()
            .map(|(i, v)| (i.to_string(), v))
            .collect(),
        _ => return Err("No settings to change.".into()),
    };
    let secs = sections();
    if let Some((k, _)) = entries
        .iter()
        .find(|(k, _)| !secs.iter().any(|(s, _)| s == k))
    {
        return Err(format!("Unknown setting “{k}”."));
    }
    let mut next = cur.clone();
    for (sec, v) in entries {
        let Value::Object(vals_in) = v else {
            return Err(format!("Invalid {sec} settings."));
        };
        let checks = &secs
            .iter()
            .find(|(s, _)| *s == sec)
            .expect("checked above")
            .1;
        let mut vals = next[&sec].as_object().cloned().unwrap_or_default();
        for (k, val) in vals_in {
            let Some((_, check)) = checks.iter().find(|(name, _)| name == k) else {
                return Err(format!("Unknown setting “{sec}.{k}”."));
            };
            if !check(val) {
                return Err(format!(
                    "Invalid value for “{sec}.{k}”: {}.",
                    serde_json::to_string(val).unwrap_or_default()
                ));
            }
            vals.insert(k.clone(), val.clone());
        }
        next[&sec] = Value::Object(vals);
    }
    Ok(next)
}

#[derive(Debug, Clone)]
pub struct SettingsState {
    pub settings: Value,
    pub problem: Option<String>,
}

#[derive(Debug, Clone)]
pub struct SettingsResult {
    pub ok: bool,
    pub error: Option<String>,
    pub state: SettingsState,
    pub backup: Option<std::path::PathBuf>,
}

fn test_mode() -> bool {
    std::env::var("SOMA_TEST").is_ok_and(|v| v == "1")
}

fn defaults() -> Value {
    let mut d = default_settings();
    if test_mode() {
        d["open"] = test_open();
    }
    d
}

pub fn read_settings(dirs: &AppDirs) -> SettingsState {
    let defaults = defaults();
    let text = match fs::read_to_string(dirs.settings_file()) {
        Ok(t) => t,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => {
            return SettingsState {
                settings: defaults,
                problem: None,
            };
        }
        Err(e) => {
            return SettingsState {
                settings: defaults,
                problem: Some(format!(
                    "settings.json cannot be read ({e}). The defaults apply."
                )),
            };
        }
    };
    let Ok(raw) = serde_json::from_str::<Value>(&text) else {
        return SettingsState {
            settings: defaults,
            problem: Some("settings.json is not valid JSON. The defaults apply. Changing a setting writes a new file, the old one goes into the backup.".into()),
        };
    };
    let (mut settings, ignored) = clean_settings(&raw, &defaults);
    if test_mode() && !raw.as_object().is_some_and(|o| o.contains_key("open")) {
        settings["open"] = test_open();
    }
    let problem = (!ignored.is_empty()).then(|| {
        format!(
            "settings.json contains values this app does not know ({}). The defaults apply for them. Changing a setting writes a new file, the old one goes into the backup.",
            ignored.join(", ")
        )
    });
    SettingsState { settings, problem }
}

/// Changes settings (only the values named). Invalid values are refused, nothing is written.
pub fn write_settings(dirs: &AppDirs, patch: &Value) -> SettingsResult {
    let cur = read_settings(dirs);
    let next = match apply_patch(&cur.settings, patch) {
        Ok(n) => n,
        Err(e) => {
            return SettingsResult {
                ok: false,
                error: Some(e),
                state: cur,
                backup: None,
            };
        }
    };
    let file = dirs.settings_file();
    let mut backup = None;
    if cur.problem.is_some() && file.exists() {
        let _ = fs::create_dir_all(dirs.backups());
        let stamp = crate::fsutil::iso_stamp();
        let b = dirs.backups().join(format!("settings-{stamp}.json"));
        if fs::copy(&file, &b).is_ok() {
            backup = Some(b);
        }
    }
    let text = format!(
        "{}\n",
        serde_json::to_string_pretty(&next).unwrap_or_default()
    );
    if let Err(e) = write_atomic(&file, &text) {
        return SettingsResult {
            ok: false,
            error: Some(format!("settings.json could not be written: {e}")),
            state: cur,
            backup,
        };
    }
    SettingsResult {
        ok: true,
        error: None,
        state: SettingsState {
            settings: next,
            problem: None,
        },
        backup,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn missing_file_gives_defaults() {
        let d = tempfile::tempdir().unwrap();
        let s = read_settings(&AppDirs::new(d.path()));
        assert_eq!(s.settings["viewer"]["decimals"], 2);
        assert!(s.problem.is_none());
    }

    #[test]
    fn invalid_values_fall_back_and_are_reported() {
        let raw = json!({"viewer": {"decimals": 9, "units": "in", "bogus": 1}, "start": 5, "build": {"timeLimit": 1440}});
        let (s, ignored) = clean_settings(&raw, &default_settings());
        assert_eq!(s["viewer"]["decimals"], 2);
        assert_eq!(s["viewer"]["units"], "in");
        assert!(s["viewer"].get("bogus").is_none());
        assert_eq!(
            s["start"],
            json!({"tutorialCard": true, "updateCheck": true})
        );
        assert_eq!(s["build"]["timeLimit"], 1440);
        assert_eq!(ignored, ["viewer.decimals", "start"]);
    }

    #[test]
    fn appearance_has_two_themes_two_languages_and_no_system() {
        let d = default_settings();
        assert_eq!(d["appearance"], json!({"theme": "dark", "language": "en"}));
        let patched = apply_patch(
            &d,
            &json!({"appearance": {"theme": "light", "language": "vi"}}),
        )
        .unwrap();
        assert_eq!(patched["appearance"]["theme"], "light");
        assert_eq!(patched["appearance"]["language"], "vi");
        assert!(apply_patch(&d, &json!({"appearance": {"theme": "system"}})).is_err());
        assert!(apply_patch(&d, &json!({"appearance": {"language": "fr"}})).is_err());
        // An old settings.json without the section gets the defaults
        let (s, ignored) = clean_settings(&json!({"viewer": {}}), &d);
        assert_eq!(s["appearance"]["theme"], "dark");
        assert!(ignored.is_empty());
    }

    #[test]
    fn open_tabs_rules() {
        let ok = |tabs: Value| is_tabs(&tabs);
        assert!(ok(
            json!([{"kind": "ai"}, {"kind": "agent", "agent": "claude"}])
        ));
        assert!(!ok(json!([])));
        assert!(!ok(json!([{"kind": "ai"}, {"kind": "ai"}])));
        assert!(!ok(json!([{"kind": "agent", "agent": "nope"}])));
        assert!(!ok(json!([{"kind": "ai", "extra": 1}])));
        assert!(ok(
            json!([{"kind": "command", "command": "ls", "title": ""}])
        ));
        assert!(!ok(
            json!([{"kind": "command", "command": "  ", "title": "x"}])
        ));
        assert!(!ok(
            json!([{"kind": "command", "command": "a\nb", "title": "x"}])
        ));
        assert!(!ok(Value::Array(vec![json!({"kind": "terminal"}); 4])));
    }

    #[test]
    fn patch_applies_or_refuses_wholly() {
        let cur = default_settings();
        let next = apply_patch(
            &cur,
            &json!({"viewer": {"wireframe": true}, "build": {"timeLimit": 30}}),
        )
        .unwrap();
        assert_eq!(next["viewer"]["wireframe"], true);
        assert_eq!(next["build"]["timeLimit"], 30);
        assert_eq!(
            apply_patch(&cur, &json!({"nope": {}})).unwrap_err(),
            "Unknown setting “nope”."
        );
        assert_eq!(
            apply_patch(&cur, &json!({"viewer": 1})).unwrap_err(),
            "Invalid viewer settings."
        );
        assert_eq!(
            apply_patch(&cur, &json!({"viewer": {"x": 1}})).unwrap_err(),
            "Unknown setting “viewer.x”."
        );
        assert_eq!(
            apply_patch(&cur, &json!({"viewer": {"decimals": 7}})).unwrap_err(),
            "Invalid value for “viewer.decimals”: 7."
        );
        assert_eq!(
            apply_patch(&cur, &Value::Null).unwrap_err(),
            "No settings to change."
        );
    }

    #[test]
    fn write_backs_up_a_file_with_problems() {
        let d = tempfile::tempdir().unwrap();
        let dirs = AppDirs::new(d.path());
        fs::write(dirs.settings_file(), r#"{"viewer": {"decimals": 99}}"#).unwrap();
        let r = write_settings(&dirs, &json!({"viewer": {"axes": true}}));
        assert!(r.ok);
        let b = r.backup.expect("a file with problems is backed up first");
        assert!(fs::read_to_string(b).unwrap().contains("99"));
        let again = read_settings(&dirs);
        assert!(again.problem.is_none());
        assert_eq!(again.settings["viewer"]["axes"], true);
        let refused = write_settings(&dirs, &json!({"viewer": {"axes": "yes"}}));
        assert!(!refused.ok && refused.error.is_some());
    }
}
