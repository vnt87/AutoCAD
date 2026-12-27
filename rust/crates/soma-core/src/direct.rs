//! Direct editing (ROADMAP-2.0 Stage 5): which sizes belong to a part and which faces can be pulled (`.soma/param-map.json`, written
//! by `soma params map`, `python/soma/parammap.py`), and the change pins the person sticks on the model (`.soma/pins.json`). No
//! counterpart in the Electron app. The handles and pins are drawn by `rust/viewer/src/direct.ts`.

use crate::build::{SomaRun, mtime_ms, run_soma};
use crate::params::{ParamDef, ParamKind, ParamValue};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::path::Path;
use std::time::Duration;

const MAP: &str = ".soma/param-map.json";
const PINS: &str = ".soma/pins.json";
const TIMEOUT: Duration = Duration::from_secs(900);
/// More handles than this on one part hide what they belong to.
const MAX_HANDLES: usize = 8;

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Face {
    pub part: String,
    pub face: u64,
    /// How far the face moves along its normal when the value grows by 1.
    pub rate: f64,
    pub area: f64,
    pub normal: [f64; 3],
    pub point: [f64; 3],
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Effect {
    /// Part name -> "shape", "moved" or "gone".
    #[serde(default)]
    pub parts: HashMap<String, String>,
    #[serde(default)]
    pub handles: Vec<Face>,
    #[serde(default)]
    pub error: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct ParamMap {
    pub params: HashMap<String, Effect>,
    /// `false`: the model builds slowly, the rest is only looked up when the person asks.
    pub complete: bool,
    /// Seconds of one run and how many are needed.
    #[serde(default)]
    pub run: f64,
    #[serde(default)]
    pub runs: u32,
}

/// A face to pull, as the viewer gets it.
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Handle {
    pub param: String,
    pub label: String,
    pub unit: String,
    pub value: f64,
    pub min: Option<f64>,
    pub max: Option<f64>,
    pub step: f64,
    pub part: String,
    pub face: u64,
    pub rate: f64,
    pub normal: [f64; 3],
    pub point: [f64; 3],
}

impl ParamMap {
    /// The parameters that change this part: first those that change its shape, then those that only move it.
    pub fn sizes<'a>(&self, part: &str, defs: &'a [ParamDef]) -> Vec<&'a ParamDef> {
        let with = |moved: bool| {
            defs.iter().filter(move |d| {
                self.params
                    .get(&d.name)
                    .and_then(|e| e.parts.get(part))
                    .is_some_and(|how| (how == "moved") == moved)
            })
        };
        with(false).chain(with(true)).collect()
    }

    /// The faces of this part that can be pulled: one handle per face, for the parameter that belongs to it most (it changes the
    /// shape of few parts), and at most two per parameter (both ends of a length).
    pub fn handles(&self, part: &str, defs: &[ParamDef]) -> Vec<Handle> {
        let mut found: Vec<(&ParamDef, &Effect, &Face, f64)> = vec![];
        for d in defs.iter().filter(|d| d.is_number()) {
            let (Some(e), ParamValue::Number(v)) = (self.params.get(&d.name), &d.value) else {
                continue;
            };
            found.extend(
                e.handles
                    .iter()
                    .filter(|f| f.part == part && f.rate != 0.0)
                    .map(|f| (d, e, f, *v)),
            );
        }
        found.sort_by(|a, b| {
            let rank = |x: &(&ParamDef, &Effect, &Face, f64)| {
                let moves = x.1.parts.get(part).is_some_and(|how| how == "moved");
                (moves, x.1.parts.len())
            };
            rank(a).cmp(&rank(b)).then(b.2.area.total_cmp(&a.2.area))
        });
        let mut out: Vec<Handle> = vec![];
        // every size gets one handle before any gets its second
        for round in 0..2 {
            for (d, _, f, value) in &found {
                let taken = out.iter().any(|h| h.face == f.face);
                let same: Vec<&Handle> = out.iter().filter(|h| h.param == d.name).collect();
                let again = same.len() > round
                    || same
                        .iter()
                        .any(|h| dot(h.normal, f.normal) * (h.rate * f.rate).signum() > 0.9);
                if taken || again || out.len() >= MAX_HANDLES {
                    continue;
                }
                out.push(Handle {
                    param: d.name.clone(),
                    label: d.label.clone(),
                    unit: d.unit.clone().unwrap_or_default(),
                    value: *value,
                    min: d.min,
                    max: d.max,
                    step: handle_step(d, f.rate),
                    part: part.to_string(),
                    face: f.face,
                    rate: f.rate,
                    normal: f.normal,
                    point: f.point,
                });
            }
        }
        out
    }
}

fn dot(a: [f64; 3], b: [f64; 3]) -> f64 {
    a.iter().zip(b).map(|(x, y)| x * y).sum()
}

/// The steps while pulling: those of the parameter, otherwise what moves the face by about half a millimetre.
fn handle_step(d: &ParamDef, rate: f64) -> f64 {
    if let Some(s) = d.step.filter(|s| *s > 0.0) {
        return s;
    }
    if d.kind == ParamKind::Int {
        return 1.0;
    }
    let want = 0.5 / rate.abs();
    [100.0, 50.0, 10.0, 5.0, 1.0, 0.5, 0.1, 0.05, 0.01]
        .into_iter()
        .find(|s| *s <= want * 1.0001)
        .unwrap_or(0.01)
}

/// The end of the last build (seconds) when it worked.
pub fn built(dir: &Path) -> Option<f64> {
    let b = crate::build::read_last_build(dir)?;
    (b["status"] == "ok").then(|| b["finished"].as_f64())?
}

/// The map of the build that ended at `finished` (seconds), when there is one.
pub fn read(dir: &Path, finished: f64) -> Option<ParamMap> {
    let f = dir.join(MAP);
    if !f.is_file() || mtime_ms(&f) < finished * 1000.0 {
        return None;
    }
    serde_json::from_str(&fs::read_to_string(f).ok()?).ok()
}

/// Runs the model with other values and writes the map (blocking, seconds to minutes). `all`: also when the model builds slowly.
pub fn run(python: &Path, dir: &Path, all: bool) -> Result<ParamMap, String> {
    let project = dir.to_string_lossy();
    let mut args = vec!["params", "map", "--json", "--project", &project];
    if all {
        args.push("--all");
    }
    let r: SomaRun = run_soma(python, &args, dir, TIMEOUT);
    let line = r.out.lines().rev().find(|l| l.starts_with('{'));
    if let Some(m) = line.and_then(|l| serde_json::from_str(l).ok()) {
        return Ok(m);
    }
    let text = if r.err.trim().is_empty() {
        r.out
    } else {
        r.err
    };
    Err(text
        .trim()
        .lines()
        .next_back()
        .unwrap_or("soma ended without an answer.")
        .to_string())
}

// ---- change pins --------------------------------------------------------------------------------------------------------

/// What the person wants changed, at the spot where they clicked or drew a circle.
#[derive(Debug, Clone, PartialEq, Default, Serialize, Deserialize)]
pub struct Pin {
    #[serde(default)]
    pub id: u64,
    pub text: String,
    pub part: String,
    #[serde(default)]
    pub surface: Option<String>,
    #[serde(default)]
    pub area: Option<f64>,
    pub point: [f64; 3],
    /// Other parts inside the circle.
    #[serde(default)]
    pub around: Vec<String>,
    /// Width of the circle in mm, about.
    #[serde(default)]
    pub across: Option<f64>,
    #[serde(default)]
    pub file: Option<String>,
    #[serde(default)]
    pub line: Option<i64>,
}

#[derive(Debug, Default, Serialize, Deserialize)]
struct PinFile {
    version: u32,
    pins: Vec<Pin>,
}

fn load(dir: &Path) -> Result<PinFile, String> {
    let f = dir.join(PINS);
    if !f.exists() {
        return Ok(PinFile::default());
    }
    fs::read_to_string(&f)
        .map_err(|e| e.to_string())
        .and_then(|t| serde_json::from_str(&t).map_err(|e| e.to_string()))
        .map_err(|e| format!("{PINS} cannot be read ({e})."))
}

fn save(dir: &Path, mut file: PinFile) -> Result<Vec<Pin>, String> {
    file.version = 1;
    let text = serde_json::to_string_pretty(&file).map_err(|e| e.to_string())?;
    fs::create_dir_all(dir.join(".soma")).map_err(|e| e.to_string())?;
    crate::fsutil::write_atomic(&dir.join(PINS), &(text + "\n")).map_err(|e| e.to_string())?;
    Ok(file.pins)
}

/// The open pins. An unreadable file is an error: it is never replaced by an empty one.
pub fn pins(dir: &Path) -> Result<Vec<Pin>, String> {
    load(dir).map(|f| f.pins)
}

/// Keeps a new pin (with the place in the code its part comes from) and returns it.
pub fn add_pin(dir: &Path, mut pin: Pin) -> Result<Pin, String> {
    let mut file = load(dir)?;
    pin.text = pin.text.split_whitespace().collect::<Vec<_>>().join(" ");
    if pin.text.is_empty() {
        return Err("Write what should change.".into());
    }
    pin.id = file.pins.iter().map(|p| p.id).max().unwrap_or(0) + 1;
    if let Some(p) = crate::measure::read_parts(&dir.join(".soma"))
        .into_iter()
        .find(|p| p.name == pin.part)
    {
        pin.file = p.file;
        pin.line = p.line;
    }
    file.pins.push(pin.clone());
    save(dir, file)?;
    Ok(pin)
}

/// The change is made (or no longer wanted): the pin goes.
pub fn remove_pin(dir: &Path, id: u64) -> Result<Vec<Pin>, String> {
    let mut file = load(dir)?;
    file.pins.retain(|p| p.id != id);
    save(dir, file)
}

/// The pin as a note for the agent. The person's words come last and in full.
pub fn pin_note(p: &Pin) -> String {
    let mut at = format!("part \"{}\"", p.part);
    if let Some(f) = &p.file {
        at.push_str(&format!(" ({f}"));
        if let Some(l) = p.line {
            at.push_str(&format!(" line {l}"));
        }
        at.push(')');
    }
    if let Some(s) = &p.surface {
        at.push_str(&format!(", {} face", s.to_lowercase()));
        if let Some(a) = p.area {
            at.push_str(&format!(" of {a:.1} mm²"));
        }
    }
    let [x, y, z] = p.point;
    at.push_str(&format!(", point ({x:.1}, {y:.1}, {z:.1}) mm"));
    if let Some(w) = p.across {
        at.push_str(&format!(", circled about {w:.0} mm wide"));
    }
    if !p.around.is_empty() {
        let names: Vec<String> = p.around.iter().map(|n| format!("\"{n}\"")).collect();
        at.push_str(&format!(", also in the circle: {}", names.join(", ")));
    }
    format!("[Change pin {} at {at}] {} ", p.id, p.text)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn def(name: &str, kind: &str, value: serde_json::Value) -> ParamDef {
        ParamDef::from_json(&json!({"name": name, "kind": kind, "default": value, "value": value, "min": 1, "max": 200, "unit": "mm"})).unwrap()
    }

    fn map() -> ParamMap {
        let face = |part: &str, face: u64, rate: f64, area: f64, normal: [f64; 3]| json!({"part": part, "face": face, "rate": rate, "area": area, "normal": normal, "point": [0.0, 0.0, 0.0]});
        serde_json::from_value(json!({"version": 1, "complete": true, "params": {
            "LENGTH": {"parts": {"Box": "shape", "Lid": "shape"}, "handles": [
                face("Box", 0, 0.5, 90.0, [1.0, 0.0, 0.0]), face("Box", 1, 0.5, 90.0, [-1.0, 0.0, 0.0]),
                face("Box", 7, 0.5, 20.0, [1.0, 0.0, 0.0]), face("Lid", 0, 0.5, 9.0, [1.0, 0.0, 0.0])]},
            "WALL": {"parts": {"Box": "shape"}, "handles": [face("Box", 5, 1.0, 400.0, [0.0, 0.0, 1.0]), face("Box", 0, -1.0, 90.0, [1.0, 0.0, 0.0])]},
            "GAP": {"parts": {"Box": "moved"}, "handles": [face("Box", 5, 1.0, 400.0, [0.0, 0.0, 1.0]), face("Box", 6, 1.0, 300.0, [0.0, 0.0, 1.0])]},
            "ROUND": {"parts": {"Box": "shape"}, "handles": []}}}))
        .unwrap()
    }

    #[test]
    fn the_sizes_of_a_part_come_before_what_only_moves_it() {
        let defs = [
            def("GAP", "number", json!(5.0)),
            def("LENGTH", "number", json!(80.0)),
            def("ROUND", "bool", json!(true)),
            def("NEW", "number", json!(1.0)),
        ];
        let names = |part| {
            let m = map();
            m.sizes(part, &defs)
                .iter()
                .map(|d| d.name.clone())
                .collect::<Vec<_>>()
        };
        assert_eq!(names("Box"), ["LENGTH", "ROUND", "GAP"]);
        assert_eq!(names("Lid"), ["LENGTH"]);
        assert!(names("Foot").is_empty());
    }

    #[test]
    fn a_face_has_one_handle_and_a_size_at_most_two() {
        let defs = [
            def("GAP", "number", json!(5.0)),
            def("LENGTH", "number", json!(80.0)),
            def("WALL", "number", json!(3.0)),
        ];
        let got: Vec<(String, u64)> = map()
            .handles("Box", &defs)
            .into_iter()
            .map(|h| (h.param, h.face))
            .collect();
        // WALL belongs to the box alone: it gets face 5 before GAP. The second round adds the other end of LENGTH
        let want = [("WALL", 5), ("LENGTH", 0), ("GAP", 6), ("LENGTH", 1)];
        assert_eq!(got, want.map(|(n, f)| (n.to_string(), f)));
        let h = &map().handles("Lid", &defs)[0];
        assert_eq!((h.value, h.step, h.max), (80.0, 1.0, Some(200.0)));
    }

    #[test]
    fn a_map_counts_only_for_its_build() {
        let t = tempfile::tempdir().unwrap();
        fs::create_dir_all(t.path().join(".soma")).unwrap();
        fs::write(
            t.path().join(MAP),
            r#"{"version": 1, "params": {}, "complete": false, "run": 4.5, "runs": 12}"#,
        )
        .unwrap();
        let m = read(t.path(), 0.0).unwrap();
        assert_eq!((m.complete, m.run, m.runs), (false, 4.5, 12));
        let later = mtime_ms(&t.path().join(MAP)) / 1000.0 + 5.0;
        assert_eq!(read(t.path(), later), None);
    }

    #[test]
    fn pins_stay_until_they_are_done_and_tell_the_agent_where() {
        let t = tempfile::tempdir().unwrap();
        let d = t.path();
        fs::create_dir_all(d.join(".soma")).unwrap();
        fs::write(
            d.join(".soma/model.map.json"),
            r#"{"parts": [{"id": "0:Lid", "name": "Lid", "file": "model.py", "line": 12}]}"#,
        )
        .unwrap();
        let pin = Pin {
            text: " make this hole\nbigger ".into(),
            part: "Lid".into(),
            surface: Some("CYLINDER".into()),
            area: Some(50.27),
            point: [1.0, 2.04, -3.0],
            around: vec!["Box".into()],
            across: Some(14.2),
            ..Default::default()
        };
        let a = add_pin(d, pin.clone()).unwrap();
        let b = add_pin(d, pin.clone()).unwrap();
        assert_eq!((a.id, b.id), (1, 2));
        assert_eq!(
            pin_note(&a),
            "[Change pin 1 at part \"Lid\" (model.py line 12), cylinder face of 50.3 mm², point (1.0, 2.0, -3.0) mm, circled about 14 mm wide, also in the circle: \"Box\"] make this hole bigger "
        );
        assert_eq!(remove_pin(d, 1).unwrap(), [b.clone()]);
        assert_eq!(pins(d).unwrap(), [b]);
        assert!(
            add_pin(
                d,
                Pin {
                    text: " ".into(),
                    ..pin.clone()
                }
            )
            .is_err()
        );
        fs::write(d.join(PINS), "{broken").unwrap();
        assert!(add_pin(d, pin).is_err());
        assert_eq!(fs::read_to_string(d.join(PINS)).unwrap(), "{broken");
    }

    /// `cargo test -p soma-core direct -- --ignored`: with the installed library.
    #[test]
    #[ignore]
    fn the_map_from_the_real_library() {
        let t = tempfile::tempdir().unwrap();
        fs::write(
            t.path().join("model.py"),
            "import cadquery as cq\nfrom soma import add_part, param\nA = param(10.0, \"A\")\nadd_part(\"X\", cq.Workplane().box(A, 5, 5))\n",
        )
        .unwrap();
        let python = crate::paths::python_exe(None);
        let m = run(&python, t.path(), false).unwrap();
        assert!(m.complete);
        assert_eq!(m.params["A"].handles.len(), 2);
        assert_eq!(read(t.path(), 0.0), Some(m));
    }
}
