//! Getting a model onto a 3D printer: which printer is chosen, the prepared plate (`soma print`, `python/soma/printprep.py`)
//! and the checks the model declares (`soma check`, `python/soma/checks.py`). No counterpart in the Electron app.
//!
//! The printers are the ones of the Python library: both read `python/soma/data/printers.json`.

use crate::build::{SomaRun, run_soma};
use serde_json::{Value, json};
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

const PRINTERS: &str = include_str!("../../../../python/soma/data/printers.json");
pub const DEFAULT_PRINTER: &str = "a1-mini";
/// The id of the printer the person described themselves (`print.custom` in the settings).
pub const CUSTOM: &str = "custom";
/// The folder of the plate below the model's previews. No version preview has this name: those are commit hashes.
pub const PLATE_DIR: &str = "print";
const TIMEOUT: Duration = Duration::from_secs(600);

#[derive(Debug, Clone, PartialEq)]
pub struct Printer {
    pub id: String,
    pub name: String,
    pub bed: [f64; 3],
    pub nozzle: f64,
}

impl Printer {
    fn from_json(id: &str, v: &Value) -> Option<Self> {
        let bed = v["bed"].as_array()?;
        let n = |i: usize| bed.get(i).and_then(Value::as_f64);
        (bed.len() == 3).then_some(())?;
        Some(Self {
            id: id.into(),
            name: v["name"].as_str()?.into(),
            bed: [n(0)?, n(1)?, n(2)?],
            nozzle: v["nozzle"].as_f64()?,
        })
    }

    pub fn to_json(&self) -> Value {
        json!({"name": self.name, "bed": self.bed, "nozzle": self.nozzle})
    }

    /// "180 × 180 × 180 mm"
    pub fn bed_text(&self) -> String {
        let [x, y, z] = self.bed;
        format!("{x} \u{d7} {y} \u{d7} {z} mm")
    }
}

/// The printers the library knows, in the order of the file.
pub fn printers() -> Vec<Printer> {
    let v: Value = serde_json::from_str(PRINTERS).unwrap_or_default();
    v.as_array()
        .map(|a| {
            a.iter()
                .filter_map(|p| Printer::from_json(p["id"].as_str()?, p))
                .collect()
        })
        .unwrap_or_default()
}

/// Whether a value is a printer `soma print` accepts (`printprep.check_printer`).
pub fn valid_custom(v: &Value) -> bool {
    let Some(p) = Printer::from_json(CUSTOM, v) else {
        return false;
    };
    let name = p.name.trim();
    !name.is_empty()
        && name.chars().count() <= 60
        && !p.name.contains(['\r', '\n', '\0'])
        && p.bed.iter().all(|b| (10.0..=2000.0).contains(b))
        && (0.1..=2.0).contains(&p.nozzle)
}

/// The printer the settings name. An unknown one (from a newer app) falls back to the default.
pub fn chosen(settings: &Value) -> Printer {
    let id = settings["print"]["printer"]
        .as_str()
        .unwrap_or(DEFAULT_PRINTER);
    if id == CUSTOM {
        let v = &settings["print"]["custom"];
        if valid_custom(v) {
            if let Some(p) = Printer::from_json(CUSTOM, v) {
                return p;
            }
        }
    }
    let all = printers();
    all.iter()
        .find(|p| p.id == id)
        .or_else(|| all.iter().find(|p| p.id == DEFAULT_PRINTER))
        .cloned()
        .expect("printers.json has the default printer")
}

/// What `soma print` found, for the panel.
#[derive(Debug, Clone, Default, PartialEq)]
pub struct Plate {
    pub printer: String,
    pub errors: u64,
    pub warnings: u64,
    pub grams: f64,
    pub parts: Vec<PlatePart>,
    pub issues: Vec<Issue>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct PlatePart {
    pub name: String,
    pub size: [f64; 3],
    pub turned: bool,
    pub fits: bool,
    pub grams: f64,
}

#[derive(Debug, Clone, PartialEq)]
pub struct Issue {
    pub error: bool,
    pub part: Option<String>,
    pub code: String,
    pub message: String,
    /// The spot in bed coordinates, if the report names one.
    pub on_plate: Option<[f64; 3]>,
}

fn triple(v: &Value) -> Option<[f64; 3]> {
    let a = v.as_array().filter(|a| a.len() == 3)?;
    Some([a[0].as_f64()?, a[1].as_f64()?, a[2].as_f64()?])
}

impl Plate {
    pub fn from_json(v: &Value) -> Option<Self> {
        let parts = v["parts"].as_array()?;
        Some(Self {
            printer: v["printer"]["name"].as_str().unwrap_or("").into(),
            errors: v["errors"].as_u64().unwrap_or(0),
            warnings: v["warnings"].as_u64().unwrap_or(0),
            grams: v["grams"].as_f64().unwrap_or(0.0),
            parts: parts
                .iter()
                .filter_map(|p| {
                    Some(PlatePart {
                        name: p["name"].as_str()?.into(),
                        size: triple(&p["size"])?,
                        turned: p["turned"].as_bool().unwrap_or(false),
                        fits: p["fits"].as_bool().unwrap_or(true),
                        grams: p["grams"].as_f64().unwrap_or(0.0),
                    })
                })
                .collect(),
            issues: v["issues"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(|i| {
                    Some(Issue {
                        error: i["severity"] == "error",
                        part: i["part"].as_str().map(String::from),
                        code: i["code"].as_str().unwrap_or("").into(),
                        message: i["message"].as_str()?.into(),
                        on_plate: triple(&i["on_plate"]),
                    })
                })
                .collect(),
        })
    }

    /// What the viewer draws: the bed, and a mark with a short text at every spot the report names.
    pub fn bed_message(
        &self,
        printer: &Printer,
        url: &str,
        short: impl Fn(&Issue) -> String,
    ) -> Value {
        // One mark per place: findings about a whole part share the point above it
        let mut places: Vec<([f64; 3], bool, Vec<String>)> = Vec::new();
        for i in &self.issues {
            let Some(at) = i.on_plate else { continue };
            let text = short(i);
            match places.iter_mut().find(|p| p.0 == at) {
                Some(p) => {
                    p.1 |= i.error;
                    if !p.2.contains(&text) {
                        p.2.push(text);
                    }
                }
                None => places.push((at, i.error, vec![text])),
            }
        }
        let spots: Vec<Value> = places
            .into_iter()
            .map(|(at, error, text)| {
                json!({"at": at, "severity": if error { "error" } else { "warn" }, "text": text.join(", ")})
            })
            .collect();
        json!({"type": "bed", "url": url, "name": printer.name, "size": printer.bed, "spots": spots})
    }
}

fn last_json(out: &str) -> Option<Value> {
    out.lines()
        .rev()
        .find(|l| l.starts_with('{'))
        .and_then(|l| serde_json::from_str(l).ok())
}

/// The last lines of what a failed run said.
fn failure(r: &SomaRun) -> String {
    let text = if r.err.trim().is_empty() {
        &r.out
    } else {
        &r.err
    };
    let lines: Vec<&str> = text.trim().lines().collect();
    match lines[lines.len().saturating_sub(3)..].join("\n") {
        s if s.is_empty() => "soma ended without an answer.".into(),
        s => s,
    }
}

/// Prepares the plate in `out` (print.3mf, print.glb, print.map.json, print.json). A plate from before is gone first, so a
/// failure never leaves the old file looking like the new one.
pub fn prepare(
    python: &Path,
    project: &Path,
    out: &Path,
    printer: &Printer,
    keep_orientation: bool,
) -> Result<Plate, String> {
    if out.exists() {
        fs::remove_dir_all(out).map_err(|e| format!("The old plate cannot be replaced: {e}"))?;
    }
    fs::create_dir_all(out).map_err(|e| format!("{}: {e}", out.display()))?;
    let (dir, to, prn) = (
        project.to_string_lossy(),
        out.to_string_lossy(),
        printer.to_json().to_string(),
    );
    let mut args = vec!["print", "--project", &dir, "--out", &to, "--printer", &prn];
    if keep_orientation {
        args.push("--keep-orientation");
    }
    let r = run_soma(python, &args, project, TIMEOUT);
    let plate = last_json(&r.out).and_then(|v| Plate::from_json(&v));
    match plate {
        Some(p) if r.ok && out.join("print.3mf").is_file() => Ok(p),
        _ => Err(failure(&r)),
    }
}

/// One measured check.
#[derive(Debug, Clone, PartialEq)]
pub struct Check {
    /// passed, failed or invalid (could not be measured)
    pub status: String,
    pub kind: String,
    pub message: String,
    pub required: Option<String>,
    pub file: Option<String>,
    pub line: u64,
}

fn checks_from(v: &Value) -> Vec<Check> {
    v["checks"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|c| {
            Some(Check {
                status: c["status"].as_str()?.into(),
                kind: c["kind"].as_str()?.into(),
                message: c["message"].as_str().unwrap_or("").into(),
                required: c["required"].as_str().map(String::from),
                file: c["file"].as_str().map(String::from),
                line: c["line"].as_u64().unwrap_or(0),
            })
        })
        .collect()
}

/// Measures the checks of the model. A check that does not hold is a result, not an error.
pub fn run_checks(python: &Path, project: &Path) -> Result<Vec<Check>, String> {
    let dir = project.to_string_lossy();
    let r = run_soma(
        python,
        &["check", "--project", &dir, "--json"],
        project,
        TIMEOUT,
    );
    match last_json(&r.out) {
        Some(v) if v["status"] == "ok" => Ok(checks_from(&v)),
        Some(v) => Err(v["error"].as_str().unwrap_or("").to_string()),
        None => Err(failure(&r)),
    }
}

/// How many checks the newest build saw, and when that build ended (seconds).
pub fn declared(project: &Path) -> (u64, f64) {
    let b = crate::build::read_last_build(project).unwrap_or_default();
    (
        b["checks"].as_u64().unwrap_or(0),
        b["finished"].as_f64().unwrap_or(0.0),
    )
}

/// Where the plate of a model lives.
pub fn plate_dir(model_previews: &Path) -> PathBuf {
    model_previews.join(PLATE_DIR)
}

/// The note to the agent about what the report found, for the chat input.
pub fn agent_note(plate: &Plate) -> String {
    let lines: Vec<String> = plate
        .issues
        .iter()
        .map(|i| match &i.part {
            Some(p) => format!("- {p}: {}", i.message),
            None => format!("- {}", i.message),
        })
        .collect();
    format!(
        "[Print check for the {}, estimated from the shape:\n{}] ",
        plate.printer,
        lines.join("\n")
    )
}

/// The note to the agent about the checks that did not hold.
pub fn checks_note(checks: &[Check]) -> String {
    let lines: Vec<String> = checks
        .iter()
        .filter(|c| c.status != "passed")
        .map(|c| {
            let want = c
                .required
                .as_ref()
                .map(|r| format!(" Required: {r}."))
                .unwrap_or_default();
            let at = c
                .file
                .as_ref()
                .map(|f| format!(" ({f}:{})", c.line))
                .unwrap_or_default();
            format!("- check.{}: {}{want}{at}", c.kind, c.message)
        })
        .collect();
    format!("[Checks that do not hold:\n{}] ", lines.join("\n"))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn report() -> Value {
        json!({"printer": {"name": "P"}, "errors": 1, "warnings": 1, "grams": 12.5,
            "parts": [{"name": "Lid", "size": [40.0, 30.0, 4.0], "turned": true, "fits": true, "grams": 12.5, "position": [5, 5]}],
            "issues": [
                {"severity": "error", "part": "Lid", "code": "thin_wall", "message": "Too thin.", "at": [0, 0, 0], "on_plate": [6.0, 7.0, 1.0]},
                {"severity": "warn", "part": null, "code": "mesh", "message": "Open mesh."}]})
    }

    #[test]
    fn the_printers_come_from_the_python_library() {
        let all = printers();
        assert_eq!(all[0].id, DEFAULT_PRINTER);
        assert_eq!(all[0].bed_text(), "180 \u{d7} 180 \u{d7} 180 mm");
        assert!(all.iter().all(|p| valid_custom(&p.to_json())));
        let mut ids: Vec<_> = all.iter().map(|p| p.id.clone()).collect();
        ids.sort();
        ids.dedup();
        assert_eq!(ids.len(), all.len());
        assert!(!ids.contains(&CUSTOM.to_string()));
    }

    #[test]
    fn the_settings_choose_a_known_or_an_own_printer() {
        let custom = json!({"name": "Mine", "bed": [300, 300, 400], "nozzle": 0.6});
        let s = |id: &str, c: Value| json!({"print": {"printer": id, "custom": c}});
        assert_eq!(chosen(&s("mk4s", Value::Null)).name, "Prusa MK4S");
        assert_eq!(chosen(&s("custom", custom)).bed, [300.0, 300.0, 400.0]);
        // a damaged own printer or an unknown name: the default, never a panic
        assert_eq!(
            chosen(&s("custom", json!({"bed": [1]}))).id,
            DEFAULT_PRINTER
        );
        assert_eq!(chosen(&s("future", Value::Null)).id, DEFAULT_PRINTER);
        assert_eq!(chosen(&json!({})).id, DEFAULT_PRINTER);
    }

    #[test]
    fn an_own_printer_has_the_limits_of_soma_print() {
        let p = |bed: Value, nozzle: f64| json!({"name": "X", "bed": bed, "nozzle": nozzle});
        assert!(valid_custom(&p(json!([10, 2000, 100]), 0.4)));
        for bad in [
            p(json!([9, 100, 100]), 0.4),
            p(json!([100, 100]), 0.4),
            p(json!([100, 100, 100]), 0.0),
            json!({"name": " ", "bed": [100, 100, 100], "nozzle": 0.4}),
        ] {
            assert!(!valid_custom(&bad), "{bad}");
        }
    }

    #[test]
    fn the_report_becomes_marks_on_the_bed_and_a_note() {
        let plate = Plate::from_json(&report()).unwrap();
        assert_eq!((plate.errors, plate.parts[0].turned), (1, true));
        let bed = plate.bed_message(&printers()[0], "u", |i| i.code.clone());
        assert_eq!(
            bed["spots"],
            json!([{"at": [6.0, 7.0, 1.0], "severity": "error", "text": "thin_wall"}])
        );
        // two findings at one place are one mark, as serious as the worse one, and nothing is said twice
        let issue = |code: &str, error: bool| Issue {
            error,
            part: Some("Lid".into()),
            code: code.into(),
            message: String::new(),
            on_plate: Some([1.0, 2.0, 3.0]),
        };
        let two = Plate {
            issues: vec![
                issue("tall", false),
                issue("too_big", true),
                issue("tall", false),
            ],
            ..plate.clone()
        };
        assert_eq!(
            two.bed_message(&printers()[0], "u", |i| i.code.clone())["spots"],
            json!([{"at": [1.0, 2.0, 3.0], "severity": "error", "text": "tall, too_big"}])
        );
        let note = agent_note(&plate);
        assert!(note.contains("- Lid: Too thin.\n- Open mesh."), "{note}");
        assert!(Plate::from_json(&json!({"ok": true})).is_none());
    }

    #[test]
    fn checks_are_read_and_only_the_broken_ones_go_to_the_agent() {
        let v = json!({"status": "ok", "checks": [
            {"kind": "size", "status": "passed", "message": "Fine.", "required": "x 3 mm", "file": "model.py", "line": 3},
            {"kind": "min_wall", "status": "failed", "message": "It is 2.00 mm.", "required": "at least 3 mm", "file": "model.py", "line": 4},
            {"kind": "mass", "status": "invalid", "message": "No part.", "required": null, "file": null, "line": 0}]});
        let c = checks_from(&v);
        assert_eq!(c.len(), 3);
        let note = checks_note(&c);
        assert!(!note.contains("Fine"));
        assert!(note.contains(
            "- check.min_wall: It is 2.00 mm. Required: at least 3 mm. (model.py:4)\n- check.mass: No part."
        ));
    }

    #[test]
    fn a_python_that_does_not_start_is_an_answer_and_the_old_plate_is_gone() {
        let d = tempfile::tempdir().unwrap();
        let out = d.path().join("print");
        fs::create_dir(&out).unwrap();
        fs::write(out.join("print.3mf"), "old").unwrap();
        let py = Path::new("/nonexistent/python");
        assert!(prepare(py, d.path(), &out, &printers()[0], false).is_err());
        assert!(!out.join("print.3mf").exists());
        assert!(run_checks(py, d.path()).is_err());
    }
}
