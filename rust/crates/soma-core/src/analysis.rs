//! Analyses of the model (`soma analyze`, E58, E82): what `app/src/main/animations.ts` does for results (the list in
//! `.soma/results/`, the index the model file keeps, the repeat of a run) and what `analysispanel.ts` and `resulttool.ts` do
//! with the numbers (the report text, units, the worst value). Computing happens in Python; this module only reads the
//! result files, checks the command before it is run again, and turns the numbers into the lines the panel shows.
//! Nothing here draws: the shell renders `Report`, the viewer paints the result (`rust/viewer/src/anim.ts`).

use crate::animations::read_glb_json;
use crate::build::{mtime_ms, newest_source_mtime, run_soma};
use crate::fsutil::write_atomic;
use crate::paths::resolve_inside;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

/// Where the model file keeps the analyses without their (large) results.
pub const RESULTS_INDEX: &str = ".soma/results/index.json";
const KINDS: [&str; 4] = ["overhang", "thickness", "clearance", "fem"];
pub const MM_PER_INCH: f64 = 25.4;
/// Highest safety factor in a result file (`soma.fem` VALUE_CAP): there is hardly any stress, the value says nothing.
pub const SAFETY_CAP: f64 = 99.0;

// ---- result files -------------------------------------------------------------------------------------------------

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Probe {
    #[serde(default)]
    pub value: f64,
    #[serde(default)]
    pub at: Vec<f64>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Material {
    #[serde(default)]
    pub name: String,
    #[serde(default, rename = "E")]
    pub e: f64,
    #[serde(default)]
    pub strength: f64,
    pub nu: Option<f64>,
    pub density: Option<f64>,
    pub note: Option<String>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Coarse {
    #[serde(default)]
    pub stress: f64,
    #[serde(default)]
    pub change: f64,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct ResultPart {
    #[serde(default)]
    pub name: String,
    pub group: Option<String>,
    #[serde(default)]
    pub area: f64,
    #[serde(default)]
    pub critical: f64,
    pub min: Option<f64>,
    pub max: Option<f64>,
    pub worst: Option<Probe>,
    pub stress: Option<Probe>,
    pub displacement: Option<Probe>,
    pub material: Option<Material>,
    pub coarse: Option<Coarse>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemBc {
    #[serde(default)]
    pub kind: String,
    #[serde(default)]
    pub part: String,
    #[serde(default)]
    pub label: String,
    #[serde(default)]
    pub area: f64,
    pub axes: Option<String>,
    pub reaction: Option<Vec<f64>>,
    pub total: Option<Vec<f64>>,
    pub value: Option<f64>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemTouching {
    #[serde(default)]
    pub a: String,
    #[serde(default)]
    pub b: String,
    #[serde(default)]
    pub area: f64,
    #[serde(default)]
    pub joint: String,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemContact {
    #[serde(default)]
    pub a: String,
    #[serde(default)]
    pub b: String,
    #[serde(default)]
    pub friction: f64,
    #[serde(default)]
    pub area: f64,
    #[serde(default)]
    pub force: f64,
    #[serde(default, rename = "maxPressure")]
    pub max_pressure: Probe,
    #[serde(default, rename = "openArea")]
    pub open_area: f64,
    #[serde(default, rename = "maxGap")]
    pub max_gap: f64,
    #[serde(default, rename = "maxSlip")]
    pub max_slip: f64,
    #[serde(rename = "slideArea")]
    pub slide_area: Option<f64>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemBolt {
    #[serde(default)]
    pub part: String,
    #[serde(default)]
    pub designation: String,
    #[serde(default)]
    pub grade: String,
    #[serde(default)]
    pub preload: f64,
    #[serde(default)]
    pub auto: bool,
    pub limit: Option<String>,
    #[serde(default)]
    pub force: f64,
    #[serde(default)]
    pub shear: f64,
    #[serde(default)]
    pub utilization: f64,
    #[serde(default)]
    pub engaged: String,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemMesh {
    #[serde(default)]
    pub size: f64,
    #[serde(default)]
    pub elements: f64,
    #[serde(default)]
    pub dofs: f64,
    #[serde(default)]
    pub solver: String,
    pub nodes: Option<f64>,
    pub auto: Option<bool>,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemCoarse {
    #[serde(default)]
    pub size: f64,
    #[serde(default)]
    pub elements: f64,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct FemInfo {
    #[serde(default)]
    pub study: String,
    #[serde(default)]
    pub bcs: Vec<FemBc>,
    #[serde(default)]
    pub mesh: FemMesh,
    pub balance: Option<f64>,
    pub coarse: Option<FemCoarse>,
    pub gravity: Option<Vec<f64>>,
    #[serde(default)]
    pub touching: Vec<FemTouching>,
    #[serde(default)]
    pub contacts: Vec<FemContact>,
    #[serde(default)]
    pub bolts: Vec<FemBolt>,
}

/// One analysis as `soma analyze` wrote it (`extras.soma_result` of the GLB), plus what the app adds.
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct ResultEntry {
    pub id: String,
    #[serde(default)]
    pub kind: String,
    #[serde(default)]
    pub title: String,
    #[serde(default)]
    pub quantity: String,
    #[serde(default)]
    pub unit: String,
    /// Which side of the limit is critical: "high" or "low".
    #[serde(default)]
    pub bad: String,
    #[serde(default)]
    pub threshold: f64,
    #[serde(default)]
    pub range: Vec<f64>,
    pub neutral: Option<Vec<f64>>,
    #[serde(default)]
    pub parts: Vec<ResultPart>,
    #[serde(default)]
    pub summary: String,
    #[serde(default)]
    pub created: f64,
    #[serde(default)]
    pub command: Vec<String>,
    pub seconds: Option<f64>,
    #[serde(default)]
    pub notes: Vec<String>,
    pub fem: Option<FemInfo>,
    /// Added by the app, not in the file.
    #[serde(default, skip_serializing)]
    pub file: String,
    #[serde(default, skip_serializing)]
    pub stale: bool,
    /// Only listed (the model file keeps the analyses without their results): the values are known, the picture is not.
    #[serde(default, skip_serializing)]
    pub missing: bool,
}

impl ResultEntry {
    pub fn is_fem(&self) -> bool {
        self.fem.is_some()
    }
    pub fn low_is_bad(&self) -> bool {
        self.bad == "low"
    }
}

/// A FEM load case is a Python file in the project. It comes from the result file, so it is checked.
pub fn valid_study(s: &str) -> bool {
    let n = s.chars().count();
    (4..=203).contains(&n)
        && s.ends_with(".py")
        && !s.starts_with('-')
        && !s.contains("..")
        && s.chars()
            .all(|c| c.is_alphanumeric() || matches!(c, '_' | '.' | '/' | ' ' | '-'))
}

fn plausible(m: &ResultEntry) -> bool {
    !m.id.is_empty() && m.id.len() <= 200 && m.range.len() == 2
}

/// Results in `.soma/results/`. Out of date: the code is newer than the analysis.
pub fn list_results(dir: &Path) -> Vec<ResultEntry> {
    let mut out = Vec::new();
    let mut files: Vec<String> = fs::read_dir(dir.join(".soma/results"))
        .map(|rd| {
            rd.flatten()
                .map(|e| e.file_name().to_string_lossy().into_owned())
                .filter(|f| f.ends_with(".glb"))
                .collect()
        })
        .unwrap_or_default();
    files.sort();
    let model = newest_source_mtime(dir);
    for f in files {
        let path = dir.join(".soma/results").join(&f);
        let Some(json) = read_glb_json(&path) else {
            continue;
        };
        let Some(meta) = json
            .get("extras")
            .and_then(|e| e.get("soma_result"))
            .and_then(|m| serde_json::from_value::<ResultEntry>(m.clone()).ok())
        else {
            continue;
        };
        if !plausible(&meta) {
            continue;
        }
        // FEM: the file with the load case counts too (analyses/ is not part of the model's sources)
        let mut newest = model;
        if let Some(study) = meta.fem.as_ref().map(|f| f.study.as_str()) {
            if valid_study(study) {
                if let Ok(p) = resolve_inside(dir, study) {
                    newest = newest.max(mtime_ms(&p));
                }
            }
        }
        let stale = newest > meta.created * 1000.0;
        out.push(ResultEntry {
            file: format!(".soma/results/{f}"),
            stale,
            ..meta
        });
    }
    // Saved in the model file without their result (too large): listed with their values, computed again on request
    for meta in read_results_index(dir) {
        if out.iter().any(|r| r.id == meta.id) {
            continue;
        }
        out.push(ResultEntry {
            missing: true,
            ..meta
        });
    }
    out
}

/// From the model file, so not trusted: only entries the panel can show (the command is checked again before a rerun).
pub fn read_results_index(dir: &Path) -> Vec<ResultEntry> {
    let Some(raw) = fs::read_to_string(dir.join(RESULTS_INDEX))
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
    else {
        return Vec::new();
    };
    let mut seen: Vec<String> = Vec::new();
    raw["results"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|v| serde_json::from_value::<ResultEntry>(v.clone()).ok())
        .filter(|m| {
            plausible(m) && !m.command.is_empty() && !seen.contains(&m.id) && {
                seen.push(m.id.clone());
                true
            }
        })
        .collect()
}

/// Before saving the model file: the index of all analyses, including the ones only listed so far.
pub fn write_results_index(dir: &Path) -> std::io::Result<()> {
    let list = list_results(dir);
    let file = dir.join(RESULTS_INDEX);
    if list.is_empty() {
        // Nothing to keep: a stale index must not list analyses that are gone
        let _ = fs::remove_file(&file);
        return Ok(());
    }
    let text = serde_json::to_string(&serde_json::json!({"version": 1, "results": list}))?;
    write_atomic(&file, &text)
}

// ---- running an analysis again ---------------------------------------------------------------------------------

/// The `soma analyze` arguments to repeat a result. The command comes from a file in the project, so only the known
/// analyses and switches pass, as `--switch=value` (a value like `-z` is then no switch for argparse).
pub fn rerun_args(r: &ResultEntry, dir: &Path) -> Result<Vec<String>, String> {
    let cmd = &r.command;
    if cmd.first().map(String::as_str) != Some("analyze")
        || !cmd.get(1).is_some_and(|k| KINDS.contains(&k.as_str()))
    {
        return Err("Unknown analysis in the file.".into());
    }
    let mut args = vec!["analyze".to_string(), cmd[1].clone()];
    let mut rest = &cmd[2..];
    if cmd[1] == "fem" {
        let study = rest.first().map(String::as_str).unwrap_or("");
        if !valid_study(study) {
            let shown: String = study.chars().take(60).collect();
            return Err(format!("Unexpected study in the file: {shown}"));
        }
        if resolve_inside(dir, study).is_err() {
            return Err("The study is outside the project.".into());
        }
        args.push(study.to_string());
        rest = &rest[1..];
    }
    for a in rest {
        let ok = ["--parts=", "--threshold=", "--up=", "--name="]
            .iter()
            .any(|p| {
                a.strip_prefix(p)
                    .is_some_and(|v| (1..=400).contains(&v.chars().count()))
            });
        if !ok {
            let shown: String = a.chars().take(60).collect();
            return Err(format!("Unexpected argument in the file: {shown}"));
        }
        args.push(a.clone());
    }
    Ok(args)
}

/// Runs the analysis again (blocking: call it from a background thread). FEM on a large model takes half an hour.
pub fn rerun_result(python: &Path, dir: &Path, id: &str) -> Result<(), String> {
    let r = list_results(dir)
        .into_iter()
        .find(|x| x.id == id)
        .ok_or_else(|| format!("No result \u{201c}{id}\u{201d}."))?;
    let mut args = rerun_args(&r, dir)?;
    let project = dir.to_string_lossy().into_owned();
    args.extend(["--project".into(), project, "--json".into()]);
    let refs: Vec<&str> = args.iter().map(String::as_str).collect();
    let run = run_soma(python, &refs, dir, Duration::from_secs(60 * 60));
    if run.ok {
        return Ok(());
    }
    let text = if run.err.trim().is_empty() {
        &run.out
    } else {
        &run.err
    };
    let tail: Vec<&str> = text.trim().lines().rev().take(3).collect();
    let tail: Vec<&str> = tail.into_iter().rev().collect();
    Err(if tail.is_empty() {
        "Analysis failed".into()
    } else {
        tail.join("\n")
    })
}

/// Absolute path of a result file for the viewer (checked to lie inside the project).
pub fn result_path(dir: &Path, r: &ResultEntry) -> Option<PathBuf> {
    if r.file.is_empty() {
        return None;
    }
    resolve_inside(dir, &r.file).ok()
}

// ---- numbers in the user's units ----------------------------------------------------------------------------------

/// The units the user chose (Settings > Viewer > Units, E111).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Units {
    #[default]
    Mm,
    In,
}

impl Units {
    pub fn from_setting(s: &str) -> Self {
        if s == "in" { Units::In } else { Units::Mm }
    }
}

/// Value, unit and digits to show for a SOMA value (mm, mm², MPa, N). Angles and factors stay.
pub fn shown_qty(v: f64, unit: &str, units: Units, digits: i32) -> (f64, String, usize) {
    let conv = if units == Units::In {
        match unit {
            "mm" => Some(("in", 1.0 / MM_PER_INCH, 1)),
            "mm²" => Some(("in²", 1.0 / (MM_PER_INCH * MM_PER_INCH), 2)),
            "mm³" => Some(("in³", 1.0 / MM_PER_INCH.powi(3), 2)),
            "MPa" => Some(("psi", 145.0377377, -2)),
            "N" => Some(("lbf", 0.2248089431, 0)),
            _ => None,
        }
    } else {
        None
    };
    match conv {
        Some((u, k, d)) => (v * k, u.to_string(), (digits + d).clamp(0, 6) as usize),
        None => (v, unit.to_string(), digits.clamp(0, 6) as usize),
    }
}

/// `(+v.toFixed(d) + 0).toLocaleString('en-US', {maximumFractionDigits: d})`: grouped thousands, no trailing zeros, no "-0".
pub fn loc(v: f64, digits: usize) -> String {
    if !v.is_finite() {
        return "–".into();
    }
    let s = format!("{:.*}", digits, v);
    let (int, frac) = s.split_once('.').map_or((s.as_str(), ""), |(a, b)| (a, b));
    let neg = int.starts_with('-');
    let int = int.trim_start_matches('-');
    let mut grouped = String::new();
    for (i, c) in int.chars().enumerate() {
        if i > 0 && (int.len() - i) % 3 == 0 {
            grouped.push(',');
        }
        grouped.push(c);
    }
    let frac = frac.trim_end_matches('0');
    let zero = grouped.chars().all(|c| c == '0' || c == ',') && frac.is_empty();
    let mut out = String::new();
    if neg && !zero {
        out.push('-');
    }
    out.push_str(&grouped);
    if !frac.is_empty() {
        out.push('.');
        out.push_str(frac);
    }
    out
}

/// A value in SOMA's unit as text in the user's units with the unit: "0.0472 in", "2,900 psi".
pub fn qty(v: f64, unit: &str, units: Units, digits: i32) -> String {
    let (x, u, d) = shown_qty(v, unit, units, digits);
    match u.as_str() {
        "" => loc(x, d),
        "°" => format!("{}°", loc(x, d)),
        _ => format!("{} {u}", loc(x, d)),
    }
}

/// The number alone, in the user's units.
pub fn qty_num(v: f64, unit: &str, units: Units, digits: i32) -> String {
    let (x, _, d) = shown_qty(v, unit, units, digits);
    loc(x, d)
}

/// The unit label in the user's units.
pub fn qty_unit(unit: &str, units: Units) -> String {
    shown_qty(0.0, unit, units, 2).1
}

/// Analyses without a unit (the safety factor) show the number alone; angles get one digit.
pub fn with_unit(v: f64, unit: &str, units: Units) -> String {
    qty(v, unit, units, if unit == "°" { 1 } else { 2 })
}

pub fn safety(v: f64) -> String {
    if v >= SAFETY_CAP {
        format!("over {}", SAFETY_CAP as i64)
    } else {
        loc(v, 2)
    }
}

/// For the agent: SOMA's value with its unit, the user's in brackets when they differ. Dots, no grouping.
pub fn agent_qty(v: f64, unit: &str, units: Units, digits: usize) -> String {
    let v0 = if v.abs() < 10f64.powi(-(digits as i32)) / 2.0 {
        0.0
    } else {
        v
    };
    let own = match unit {
        "" => format!("{v0:.digits$}"),
        "°" => format!("{v0:.digits$}°"),
        _ => format!("{v0:.digits$} {unit}"),
    };
    let (x, u, d) = shown_qty(v, unit, units, digits as i32);
    if u == unit {
        own
    } else {
        format!("{own} ({x:.d$} {u})")
    }
}

/// Smallest value (critical below) or largest (critical above) over all parts, with the part.
pub fn worst_of(r: &ResultEntry) -> Option<(String, f64, Option<Vec<f64>>)> {
    let mut best: Option<(String, f64, Option<Vec<f64>>)> = None;
    for p in &r.parts {
        let v = if r.low_is_bad() { p.min } else { p.max };
        let Some(v) = v else { continue };
        let better = match &best {
            None => true,
            Some((_, b, _)) => {
                if r.low_is_bad() {
                    v < *b
                } else {
                    v > *b
                }
            }
        };
        if better {
            best = Some((p.name.clone(), v, p.worst.as_ref().map(|w| w.at.clone())));
        }
    }
    best
}

/// A direction in words when the vector points along an axis, else its components.
pub fn direction(v: &[f64]) -> String {
    if v.len() < 3 {
        return String::new();
    }
    let n = (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]).sqrt();
    if n < 1e-12 {
        return String::new();
    }
    for (i, pos, neg) in [
        (2, "upward", "downward"),
        (0, "in +X", "in -X"),
        (1, "in +Y", "in -Y"),
    ] {
        if v[i].abs() / n > 0.985 {
            return if v[i] > 0.0 { pos } else { neg }.to_string();
        }
    }
    let c: Vec<String> = v.iter().take(3).map(|x| loc(x / n, 2)).collect();
    format!("along ({})", c.join(", "))
}

fn norm(v: &[f64]) -> f64 {
    v.iter().map(|x| x * x).sum::<f64>().sqrt()
}

fn plural(n: usize, w: &str) -> String {
    format!("{n} {w}{}", if n == 1 { "" } else { "s" })
}

/// Young's modulus the way data sheets give it: GPa or MPa, in inches million psi.
pub fn modulus(e: f64, units: Units) -> String {
    if units == Units::In {
        format!("{} Msi", loc(e * 145.0377377 / 1e6, 1))
    } else if e >= 1000.0 {
        format!("{} GPa", loc(e / 1000.0, 1))
    } else {
        format!("{} MPa", loc(e, 0))
    }
}

// ---- the report (analysispanel.ts) -------------------------------------------------------------------------------

/// Tone of a line: only used for the status mark, the report itself stays quiet.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Tone {
    Plain,
    Good,
    Warn,
}

#[derive(Debug, Clone, PartialEq)]
pub struct CritRow {
    pub part: String,
    pub area: String,
    pub value: String,
    pub has_spot: bool,
}

#[derive(Debug, Clone, PartialEq)]
pub struct Summary {
    pub number: String,
    pub unit: String,
    pub what: String,
    pub req: String,
    pub ok: bool,
    pub status: String,
    pub critical: Vec<CritRow>,
    pub mesh_warning: Option<String>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct InputRow {
    pub label: String,
    pub value: String,
    pub sub: String,
    pub details: Vec<(String, String, Tone)>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct PartsTable {
    pub head: Vec<String>,
    pub rows: Vec<(String, bool, Vec<String>)>,
    pub by: String,
}

#[derive(Debug, Clone, PartialEq)]
pub struct Report {
    pub summary: Summary,
    pub inputs: Vec<InputRow>,
    pub parts: PartsTable,
    pub calc: Vec<(String, String)>,
    /// (text, is a warning)
    pub notes: Vec<(String, bool)>,
}

fn crit_area(a: f64, units: Units) -> String {
    if units == Units::In {
        qty(a, "mm²", units, 2)
    } else {
        format!("{} cm²", loc(a / 100.0, 2))
    }
}

fn summary(r: &ResultEntry, units: Units) -> Summary {
    let fem = r.is_fem();
    let w = worst_of(r);
    let mut crit: Vec<&ResultPart> = r.parts.iter().filter(|p| p.critical > 0.0).collect();
    let key = |p: &ResultPart| {
        if r.low_is_bad() {
            p.min.unwrap_or(0.0)
        } else {
            -p.max.unwrap_or(0.0)
        }
    };
    crit.sort_by(|a, b| {
        key(a)
            .partial_cmp(&key(b))
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    let value = |v: Option<f64>| match v {
        None => "–".to_string(),
        Some(v) if fem => safety(v),
        Some(v) => qty_num(v, &r.unit, units, if r.unit == "°" { 1 } else { 2 }),
    };
    let what = if fem {
        "lowest safety factor".to_string()
    } else {
        format!(
            "{} {}",
            if r.low_is_bad() {
                "smallest"
            } else {
                "largest"
            },
            r.quantity.to_lowercase()
        )
    };
    let req = if fem {
        format!("required {}", loc(r.threshold, 1))
    } else {
        format!("limit {}", with_unit(r.threshold, &r.unit, units))
    };
    let ok = crit.is_empty();
    let side = if r.low_is_bad() { "below" } else { "above" };
    let status = match (ok, fem) {
        (true, true) => "Holds the required safety".to_string(),
        (true, false) => format!("Nothing {side} the limit"),
        (false, true) => format!(
            "Below the required safety in {}",
            plural(crit.len(), "part")
        ),
        (false, false) => format!("{} {side} the limit", plural(crit.len(), "part")),
    };
    let meshy: Vec<&str> = r
        .parts
        .iter()
        .filter(|p| p.coarse.as_ref().is_some_and(|c| c.change.abs() > 0.15))
        .map(|p| p.name.as_str())
        .collect();
    Summary {
        number: w.as_ref().map_or("–".into(), |w| value(Some(w.1))),
        unit: if !fem && !r.unit.is_empty() {
            qty_unit(&r.unit, units)
        } else {
            String::new()
        },
        what,
        req: match (&w, ok) {
            (Some(w), true) => format!("{req} · {}", w.0),
            _ => req,
        },
        ok,
        status,
        critical: crit
            .iter()
            .map(|p| CritRow {
                part: p.name.clone(),
                area: if fem {
                    String::new()
                } else {
                    crit_area(p.critical, units)
                },
                value: value(if r.low_is_bad() { p.min } else { p.max }),
                has_spot: p.worst.as_ref().is_some_and(|w| w.at.len() >= 3),
            })
            .collect(),
        mesh_warning: (!meshy.is_empty())
            .then(|| format!("The peak in {} depends on the mesh.", meshy.join(" and "))),
    }
}

fn bc_row(b: &FemBc, balance: Option<f64>, units: Units) -> InputRow {
    let mut faces = vec![
        ("Faces".to_string(), b.label.clone(), Tone::Plain),
        (
            "Area".to_string(),
            qty(b.area, "mm²", units, 1),
            Tone::Plain,
        ),
    ];
    let newton = |v: &[f64]| qty(norm(v), "N", units, 1);
    if b.kind == "fix" {
        let axes = b
            .axes
            .as_deref()
            .filter(|a| *a != "xyz" && !a.is_empty())
            .map(|a| {
                a.to_uppercase()
                    .chars()
                    .map(String::from)
                    .collect::<Vec<_>>()
                    .join(", ")
            });
        let mut det = vec![(
            "Directions".to_string(),
            axes.as_ref().map_or("all".into(), |a| format!("{a} only")),
            Tone::Plain,
        )];
        det.append(&mut faces);
        if let Some(rc) = &b.reaction {
            det.push((
                "Reaction".into(),
                format!("{} {}", newton(rc), direction(rc)),
                Tone::Plain,
            ));
        }
        if let Some(bal) = balance {
            det.push((
                "Balance".into(),
                if bal < 0.01 {
                    "in equilibrium".into()
                } else {
                    format!("off by {} %", loc(bal * 100.0, 1))
                },
                if bal < 0.01 { Tone::Good } else { Tone::Warn },
            ));
        }
        return InputRow {
            label: "Support".into(),
            value: axes.map_or("Fixed".into(), |a| format!("Fixed in {a}")),
            sub: b.part.clone(),
            details: det,
        };
    }
    let total = b.total.clone().unwrap_or_else(|| vec![0.0; 3]);
    if b.kind == "pressure" {
        let mut det = vec![(
            "Total force".to_string(),
            format!("{} {}", newton(&total), direction(&total)),
            Tone::Plain,
        )];
        det.append(&mut faces);
        return InputRow {
            label: "Pressure".into(),
            value: qty(b.value.unwrap_or(0.0), "MPa", units, 3),
            sub: b.part.clone(),
            details: det,
        };
    }
    let comps: Vec<String> = total
        .iter()
        .take(3)
        .map(|x| qty_num(*x, "N", units, 1))
        .collect();
    let mut det = vec![(
        "Vector".to_string(),
        format!("({}) {}", comps.join(", "), qty_unit("N", units)),
        Tone::Plain,
    )];
    det.append(&mut faces);
    InputRow {
        label: "Force".into(),
        value: format!("{} {}", newton(&total), direction(&total))
            .trim()
            .to_string(),
        sub: b.part.clone(),
        details: det,
    }
}

fn inputs(r: &ResultEntry, units: Units) -> Vec<InputRow> {
    let mut rows = Vec::new();
    let Some(fem) = &r.fem else {
        let mut det = vec![
            (
                "Quantity".to_string(),
                if r.unit.is_empty() {
                    r.quantity.clone()
                } else {
                    format!("{} ({})", r.quantity, qty_unit(&r.unit, units))
                },
                Tone::Plain,
            ),
            (
                "Color scale".to_string(),
                format!(
                    "{} to {}",
                    with_unit(r.range[0], &r.unit, units),
                    with_unit(r.range[1], &r.unit, units)
                ),
                Tone::Plain,
            ),
        ];
        if let Some(n) = r.neutral.as_ref().filter(|n| n.len() == 2) {
            det.push((
                "Contact".into(),
                format!(
                    "{} to {}, not critical",
                    with_unit(n[0], &r.unit, units),
                    with_unit(n[1], &r.unit, units)
                ),
                Tone::Plain,
            ));
        }
        rows.push(InputRow {
            label: "Limit".into(),
            value: with_unit(r.threshold, &r.unit, units),
            sub: format!(
                "critical {}",
                if r.low_is_bad() { "below" } else { "above" }
            ),
            details: det,
        });
        rows.push(InputRow {
            label: "Parts".into(),
            value: plural(r.parts.len(), "part"),
            sub: String::new(),
            details: r
                .parts
                .iter()
                .map(|p| {
                    (
                        p.name.clone(),
                        p.group.clone().unwrap_or_default(),
                        Tone::Plain,
                    )
                })
                .collect(),
        });
        return rows;
    };
    for b in &fem.bcs {
        rows.push(bc_row(b, fem.balance, units));
    }
    if let Some(g) = fem.gravity.as_ref().filter(|g| norm(g) > 0.0) {
        let comps: Vec<String> = g.iter().take(3).map(|x| loc(*x, 2)).collect();
        rows.push(InputRow {
            label: "Gravity".into(),
            value: format!("{} m/s²", loc(norm(g), 2)),
            sub: direction(g),
            details: vec![
                (
                    "Vector".into(),
                    format!("({}) m/s²", comps.join(", ")),
                    Tone::Plain,
                ),
                (
                    "Mass".into(),
                    "from the density of each material".into(),
                    Tone::Plain,
                ),
            ],
        });
    }
    for c in &fem.contacts {
        let pct = |a: f64| format!("{} %", (100.0 * a / c.area.max(1e-12)).round() as i64);
        let mut det = vec![
            (
                "Faces".to_string(),
                qty(c.area, "mm²", units, 1),
                Tone::Plain,
            ),
            ("Carries".into(), qty(c.force, "N", units, 1), Tone::Plain),
            (
                "Highest pressure".into(),
                qty(c.max_pressure.value, "MPa", units, 2),
                Tone::Plain,
            ),
            (
                "Open".into(),
                if c.open_area > 0.0 {
                    format!(
                        "{} of the faces, gap up to {}",
                        pct(c.open_area),
                        qty(c.max_gap, "mm", units, 3)
                    )
                } else {
                    "closed everywhere".into()
                },
                Tone::Plain,
            ),
        ];
        if let Some(s) = c.slide_area {
            det.push((
                "Sliding".into(),
                if s > 0.0 {
                    format!("{} at the friction limit", pct(s))
                } else {
                    "sticks everywhere".into()
                },
                if s > 0.5 * c.area {
                    Tone::Warn
                } else {
                    Tone::Plain
                },
            ));
        }
        det.push((
            "Slip".into(),
            format!("up to {}", qty(c.max_slip, "mm", units, 3)),
            Tone::Plain,
        ));
        rows.push(InputRow {
            label: "Contact".into(),
            value: if c.friction != 0.0 {
                format!("Friction {}", loc(c.friction, 2))
            } else {
                "No friction".into()
            },
            sub: format!("{} – {}", c.a, c.b),
            details: det,
        });
    }
    for b in &fem.bolts {
        let limited = if b.auto {
            match b.limit.as_deref() {
                Some(l) if l != "screw" => format!(", limited by {l}"),
                _ => ", automatic".into(),
            }
        } else {
            String::new()
        };
        rows.push(InputRow {
            label: "Bolt".into(),
            value: qty(b.force, "N", units, 0),
            sub: b.part.clone(),
            details: vec![
                (
                    "Screw".into(),
                    format!("{}, {}", b.designation, b.grade),
                    Tone::Plain,
                ),
                ("Thread in".into(), b.engaged.clone(), Tone::Plain),
                (
                    "Preload".into(),
                    format!("{}{limited}", qty(b.preload, "N", units, 0)),
                    Tone::Plain,
                ),
                (
                    "In the end".into(),
                    format!(
                        "{} pull, {} across",
                        qty(b.force, "N", units, 0),
                        qty(b.shear, "N", units, 0)
                    ),
                    Tone::Plain,
                ),
                (
                    "Load".into(),
                    format!(
                        "{} % of the yield strength",
                        (100.0 * b.utilization).round() as i64
                    ),
                    if b.utilization > 0.9 {
                        Tone::Warn
                    } else {
                        Tone::Plain
                    },
                ),
            ],
        });
    }
    let bonded: Vec<&FemTouching> = fem
        .touching
        .iter()
        .filter(|t| t.joint == "bonded")
        .collect();
    if !bonded.is_empty() {
        let mut det: Vec<(String, String, Tone)> = bonded
            .iter()
            .map(|t| {
                (
                    format!("{} – {}", t.a, t.b),
                    qty(t.area, "mm²", units, 1),
                    Tone::Plain,
                )
            })
            .collect();
        det.push((
            "Joined".into(),
            "glued where they touch; study.contact() makes it a contact".into(),
            Tone::Plain,
        ));
        rows.push(InputRow {
            label: "Touching".into(),
            value: "Bonded".into(),
            sub: if bonded.len() == 1 {
                format!("{} – {}", bonded[0].a, bonded[0].b)
            } else {
                plural(bonded.len(), "pair")
            },
            details: det,
        });
    }
    // Materials: once each, with their parts
    let mut mats: Vec<(&Material, Vec<&str>)> = Vec::new();
    for p in &r.parts {
        if let Some(m) = &p.material {
            match mats.iter_mut().find(|(x, _)| x.name == m.name) {
                Some((_, ps)) => ps.push(&p.name),
                None => mats.push((m, vec![&p.name])),
            }
        }
    }
    if !mats.is_empty() {
        let mut det = Vec::new();
        for (m, parts) in &mats {
            det.push((
                m.name.clone(),
                if parts.len() > 3 {
                    plural(parts.len(), "part")
                } else {
                    parts.join(", ")
                },
                Tone::Plain,
            ));
            det.push(("E modulus".into(), modulus(m.e, units), Tone::Plain));
            det.push((
                "Strength".into(),
                format!(
                    "{}, allowable {}",
                    qty(m.strength, "MPa", units, 0),
                    qty(m.strength / r.threshold, "MPa", units, 1)
                ),
                Tone::Plain,
            ));
            if let Some(nu) = m.nu {
                det.push(("Poisson ν".into(), loc(nu, 2), Tone::Plain));
            }
            if let Some(d) = m.density {
                det.push((
                    "Density".into(),
                    format!("{} g/cm³", loc(d, 2)),
                    Tone::Plain,
                ));
            }
            if let Some(n) = &m.note {
                det.push(("Note".into(), n.clone(), Tone::Plain));
            }
        }
        rows.push(InputRow {
            label: "Material".into(),
            value: mats[0].0.name.clone(),
            sub: mats
                .iter()
                .skip(1)
                .map(|m| m.0.name.as_str())
                .collect::<Vec<_>>()
                .join(" · "),
            details: det,
        });
    }
    let mesh = &fem.mesh;
    let mut checked: Vec<&ResultPart> = r.parts.iter().filter(|p| p.coarse.is_some()).collect();
    let mut check = "not checked with a coarser mesh".to_string();
    let mut check_tone = Tone::Plain;
    if let (Some(c), false) = (&fem.coarse, checked.is_empty()) {
        checked.sort_by(|a, b| {
            let (x, y) = (
                a.coarse.as_ref().unwrap().change.abs(),
                b.coarse.as_ref().unwrap().change.abs(),
            );
            y.partial_cmp(&x).unwrap_or(std::cmp::Ordering::Equal)
        });
        let first = checked[0];
        let ch = first.coarse.as_ref().unwrap().change;
        let pct = format!(
            "{}{} %",
            if ch > 0.0 { "+" } else { "" },
            (ch * 100.0).round() as i64
        );
        check = format!(
            "coarser mesh {}: {} {pct}",
            qty(c.size, "mm", units, 2),
            first.name
        );
        if checked.len() > 1 {
            let m = checked[1..]
                .iter()
                .map(|p| p.coarse.as_ref().unwrap().change.abs())
                .fold(0.0, f64::max);
            check.push_str(&format!(", others ≤ {} %", (m * 100.0).round() as i64));
        }
        check_tone = if ch.abs() > 0.15 {
            Tone::Warn
        } else {
            Tone::Good
        };
    }
    let mut det = vec![(
        "Element size".to_string(),
        format!(
            "{}{}",
            qty(mesh.size, "mm", units, 2),
            match mesh.auto {
                None => "",
                Some(true) => ", automatic from the model size",
                Some(false) => ", set in the study",
            }
        ),
        Tone::Plain,
    )];
    det.push((
        "Elements".into(),
        format!("{} tetrahedra, 10 nodes", loc(mesh.elements, 0)),
        Tone::Plain,
    ));
    if let Some(n) = mesh.nodes.filter(|n| *n > 0.0) {
        det.push(("Nodes".into(), loc(n, 0), Tone::Plain));
    }
    det.push(("Solver".into(), mesh.solver.clone(), Tone::Plain));
    det.push(("Check".into(), check, check_tone));
    rows.push(InputRow {
        label: "Mesh".into(),
        value: qty(mesh.size, "mm", units, 2),
        sub: format!("{} elements", loc(mesh.elements, 0)),
        details: det,
    });
    rows
}

fn parts_table(r: &ResultEntry, units: Units) -> PartsTable {
    let fem = r.is_fem();
    let mut parts: Vec<&ResultPart> = r.parts.iter().collect();
    let key = |p: &ResultPart| {
        if r.low_is_bad() {
            p.min.unwrap_or(f64::INFINITY)
        } else {
            -p.max.unwrap_or(f64::NEG_INFINITY)
        }
    };
    parts.sort_by(|a, b| {
        key(a)
            .partial_cmp(&key(b))
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    let head = if fem {
        vec![
            "Part".into(),
            "Safety".into(),
            qty_unit("MPa", units),
            qty_unit("mm", units),
        ]
    } else {
        vec![
            "Part".into(),
            "Min".into(),
            "Max".into(),
            if units == Units::In {
                "in² crit.".into()
            } else {
                "cm² crit.".into()
            },
        ]
    };
    let dash = || "–".to_string();
    let rows = parts
        .iter()
        .map(|p| {
            let cells = if fem {
                vec![
                    p.min.map_or_else(dash, safety),
                    p.stress
                        .as_ref()
                        .map_or_else(dash, |s| qty_num(s.value, "MPa", units, 1)),
                    p.displacement
                        .as_ref()
                        .map_or_else(dash, |s| qty_num(s.value, "mm", units, 3)),
                ]
            } else {
                let d = if r.unit == "°" { 1 } else { 2 };
                vec![
                    p.min.map_or_else(dash, |v| qty_num(v, &r.unit, units, d)),
                    p.max.map_or_else(dash, |v| qty_num(v, &r.unit, units, d)),
                    if p.critical > 0.0 {
                        crit_area(p.critical, units)
                            .trim_end_matches(" cm²")
                            .trim_end_matches(" in²")
                            .to_string()
                    } else {
                        dash()
                    },
                ]
            };
            (p.name.clone(), p.critical > 0.0, cells)
        })
        .collect();
    PartsTable {
        head,
        rows,
        by: if fem {
            "by safety".into()
        } else {
            format!(
                "by {} value",
                if r.low_is_bad() {
                    "smallest"
                } else {
                    "largest"
                }
            )
        },
    }
}

/// `YYYY-MM-DD HH:MM` (UTC) of a Unix time in seconds. The Electron app shows local time; no time zone database here.
pub fn fmt_when(secs: f64) -> String {
    let s = secs.max(0.0) as i64;
    let (days, rem) = (s.div_euclid(86400), s.rem_euclid(86400));
    // civil_from_days (Howard Hinnant)
    let z = days + 719468;
    let era = z.div_euclid(146097);
    let doe = z.rem_euclid(146097);
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = if m <= 2 { y + 1 } else { y };
    format!(
        "{y:04}-{m:02}-{d:02} {:02}:{:02}",
        rem / 3600,
        rem % 3600 / 60
    )
}

pub fn build_report(r: &ResultEntry, units: Units) -> Report {
    let mut calc = Vec::new();
    match r.seconds {
        Some(s) => calc.push((
            "Duration".into(),
            format!("{} s, finished {}", loc(s, 1), fmt_when(r.created)),
        )),
        None => calc.push(("Finished".into(), fmt_when(r.created))),
    }
    if let Some(f) = &r.fem {
        calc.push(("Unknowns".into(), loc(f.mesh.dofs, 0)));
        calc.push(("Solver".into(), f.mesh.solver.clone()));
        if let Some(b) = f.balance {
            calc.push((
                "Equilibrium".into(),
                format!("deviation {} %", loc(b * 100.0, 2)),
            ));
        }
        calc.push((
            "Model".into(),
            "linear elastic, small deformations, parts bonded".into(),
        ));
        calc.push(("Study".into(), f.study.clone()));
    }
    calc.push(("Command".into(), format!("soma {}", r.command.join(" "))));
    calc.push(("Result".into(), r.file.clone()));
    let notes = r
        .notes
        .iter()
        .map(|t| {
            let l = t.to_lowercase();
            (
                t.clone(),
                l.contains("mesh") || l.contains("deformation is large") || l.contains("peak"),
            )
        })
        .collect();
    Report {
        summary: summary(r, units),
        inputs: inputs(r, units),
        parts: parts_table(r, units),
        calc,
        notes,
    }
}

/// The line the agent gets for "Send to agent": which analysis is shown and what it says.
pub fn agent_note(r: &ResultEntry, units: Units) -> String {
    let w = worst_of(r);
    let value = match (&w, r.is_fem()) {
        (Some(w), true) => format!("lowest safety factor {}", safety(w.1)),
        (Some(w), false) => format!(
            "{} {}",
            if r.low_is_bad() {
                "smallest"
            } else {
                "largest"
            },
            agent_qty(w.1, &r.unit, units, if r.unit == "°" { 1 } else { 2 })
        ),
        _ => "no values".into(),
    };
    let at = w.as_ref().map_or(String::new(), |w| format!(" in {}", w.0));
    format!("[Analysis: \"{}\" ({}): {value}{at}] ", r.title, r.file)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn glb(json: &str) -> Vec<u8> {
        let mut padded = json.as_bytes().to_vec();
        while padded.len() % 4 != 0 {
            padded.push(b' ');
        }
        let mut b = Vec::new();
        b.extend(0x46546c67u32.to_le_bytes());
        b.extend(2u32.to_le_bytes());
        b.extend((20 + padded.len() as u32).to_le_bytes());
        b.extend((padded.len() as u32).to_le_bytes());
        b.extend(0x4e4f534au32.to_le_bytes());
        b.extend(padded);
        b
    }

    fn thickness() -> Value {
        json!({
            "version": 1, "id": "thickness", "kind": "thickness", "title": "Wall thickness",
            "quantity": "Wall thickness", "unit": "mm", "bad": "low", "threshold": 1.2, "range": [0.0, 3.6],
            "parts": [
              {"name": "Body", "group": null, "area": 100.0, "critical": 0.0, "min": 1.99, "max": 67.9, "worst": {"value": 1.99, "at": [1.0, 2.0, 3.0]}},
              {"name": "Lid", "area": 50.0, "critical": 250.0, "min": 0.8, "max": 5.0}
            ],
            "summary": "ok", "created": 1796237860.0, "command": ["analyze", "thickness", "--parts=Body"], "seconds": 2.5
        })
    }

    fn project_with_result(meta: &Value) -> tempfile::TempDir {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join(".soma/results")).unwrap();
        let g = json!({"asset": {"version": "2.0"}, "extras": {"soma_result": meta}}).to_string();
        fs::write(d.path().join(".soma/results/thickness.glb"), glb(&g)).unwrap();
        d
    }

    #[test]
    fn lists_results_from_the_glb_and_marks_stale() {
        let d = project_with_result(&thickness());
        fs::write(d.path().join("model.py"), "x").unwrap(); // newer than `created` (year 2026 in the past of now)
        let list = list_results(d.path());
        assert_eq!(list.len(), 1);
        let r = &list[0];
        assert_eq!(r.file, ".soma/results/thickness.glb");
        assert!(r.stale, "the model file was written after the result");
        assert!(!r.missing);
        assert_eq!(r.parts[1].critical, 250.0);
    }

    #[test]
    fn skips_files_that_are_not_results() {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join(".soma/results")).unwrap();
        fs::write(
            d.path().join(".soma/results/a.glb"),
            b"nope nope nope nope nope",
        )
        .unwrap();
        let g = json!({"extras": {"soma_result": {"id": "x", "range": [1]}}}).to_string();
        fs::write(d.path().join(".soma/results/b.glb"), glb(&g)).unwrap();
        assert!(list_results(d.path()).is_empty());
    }

    #[test]
    fn index_keeps_results_without_their_file() {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join(".soma/results")).unwrap();
        let idx = json!({"version": 1, "results": [thickness(), thickness(), {"id": "bad"}, {"id": "nocmd", "range": [0, 1], "command": []}]});
        fs::write(d.path().join(RESULTS_INDEX), idx.to_string()).unwrap();
        let list = list_results(d.path());
        assert_eq!(
            list.len(),
            1,
            "duplicates, broken and command-less entries are dropped"
        );
        assert!(list[0].missing);
        assert!(!list[0].stale);
        // writing the index again keeps the listed analysis
        write_results_index(d.path()).unwrap();
        assert_eq!(read_results_index(d.path()).len(), 1);
    }

    #[test]
    fn writes_the_index_from_real_results_and_removes_it_when_empty() {
        let d = project_with_result(&thickness());
        write_results_index(d.path()).unwrap();
        let t = fs::read_to_string(d.path().join(RESULTS_INDEX)).unwrap();
        let v: Value = serde_json::from_str(&t).unwrap();
        assert_eq!(v["results"][0]["id"], "thickness");
        assert!(
            v["results"][0].get("file").is_none(),
            "app-only fields stay out of the model file"
        );
        fs::remove_file(d.path().join(".soma/results/thickness.glb")).unwrap();
        // the index alone still lists it, so it stays
        write_results_index(d.path()).unwrap();
        assert!(d.path().join(RESULTS_INDEX).exists());
        let e = tempfile::tempdir().unwrap();
        fs::create_dir_all(e.path().join(".soma/results")).unwrap();
        write_results_index(e.path()).unwrap();
        assert!(!e.path().join(RESULTS_INDEX).exists());
    }

    fn entry(cmd: &[&str]) -> ResultEntry {
        ResultEntry {
            id: "x".into(),
            command: cmd.iter().map(|s| s.to_string()).collect(),
            ..Default::default()
        }
    }

    #[test]
    fn rerun_accepts_only_known_commands_and_switches() {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join("analyses")).unwrap();
        let ok = rerun_args(
            &entry(&["analyze", "thickness", "--parts=Body", "--threshold=-0.5"]),
            d.path(),
        )
        .unwrap();
        assert_eq!(
            ok,
            ["analyze", "thickness", "--parts=Body", "--threshold=-0.5"]
        );
        let fem = rerun_args(
            &entry(&["analyze", "fem", "analyses/bracket.py", "--name=a b"]),
            d.path(),
        )
        .unwrap();
        assert_eq!(fem[2], "analyses/bracket.py");
        for bad in [
            vec!["build"],
            vec!["analyze", "list"],
            vec!["analyze", "thickness", "--project=/etc"],
            vec!["analyze", "thickness", "--parts"],
            vec!["analyze", "thickness", "-z"],
            vec!["analyze", "fem", "../evil.py"],
            vec!["analyze", "fem", "-x.py"],
            vec!["analyze", "fem", "study.txt"],
            vec!["analyze", "fem"],
        ] {
            assert!(rerun_args(&entry(&bad), d.path()).is_err(), "{bad:?}");
        }
    }

    #[test]
    fn numbers_follow_the_chosen_units() {
        assert_eq!(qty(1.2, "mm", Units::Mm, 2), "1.2 mm");
        assert_eq!(qty(25.4, "mm", Units::In, 2), "1 in");
        assert_eq!(qty(2.0, "mm", Units::In, 2), "0.079 in");
        assert_eq!(qty(100.0, "MPa", Units::In, 1), "14,504 psi");
        assert_eq!(qty(45.0, "°", Units::In, 1), "45°");
        assert_eq!(loc(-0.0001, 2), "0");
        assert_eq!(loc(1234567.891, 2), "1,234,567.89");
        assert_eq!(safety(120.0), "over 99");
        assert_eq!(safety(2.456), "2.46");
        assert_eq!(agent_qty(2.0, "mm", Units::In, 2), "2.00 mm (0.079 in)");
        assert_eq!(agent_qty(2.0, "mm", Units::Mm, 2), "2.00 mm");
        assert_eq!(modulus(70000.0, Units::Mm), "70 GPa");
        assert_eq!(modulus(500.0, Units::Mm), "500 MPa");
    }

    #[test]
    fn worst_value_and_report_of_a_thickness_analysis() {
        let mut r: ResultEntry = serde_json::from_value(thickness()).unwrap();
        r.file = ".soma/results/thickness.glb".into();
        let (part, v, at) = worst_of(&r).unwrap();
        assert_eq!((part.as_str(), v), ("Lid", 0.8));
        assert!(at.is_none());
        let rep = build_report(&r, Units::Mm);
        assert_eq!(rep.summary.number, "0.8");
        assert_eq!(rep.summary.unit, "mm");
        assert!(!rep.summary.ok);
        assert_eq!(rep.summary.status, "1 part below the limit");
        assert_eq!(rep.summary.critical[0].area, "2.5 cm²");
        assert!(!rep.summary.critical[0].has_spot);
        assert_eq!(rep.parts.rows[0].0, "Lid", "the smallest value first");
        assert_eq!(rep.parts.head, ["Part", "Min", "Max", "cm² crit."]);
        assert!(
            rep.calc
                .iter()
                .any(|(k, v)| k == "Command" && v == "soma analyze thickness --parts=Body")
        );
        assert_eq!(rep.inputs[0].label, "Limit");
        let inch = build_report(&r, Units::In);
        assert_eq!(inch.parts.head[3], "in² crit.");
        assert!(agent_note(&r, Units::Mm).contains("smallest 0.80 mm in Lid"));
    }

    #[test]
    fn report_of_a_fem_result() {
        let r: ResultEntry = serde_json::from_value(json!({
            "id": "fem", "kind": "fem", "title": "Bracket", "quantity": "Safety factor", "unit": "", "bad": "low",
            "threshold": 2.0, "range": [0, 5],
            "parts": [{"name": "Arm", "critical": 0.0, "min": 3.1, "max": 9.0, "stress": {"value": 80.0, "at": [0,0,0]},
                       "displacement": {"value": 0.123, "at": [0,0,0]},
                       "material": {"name": "Steel", "E": 210000.0, "strength": 250.0, "nu": 0.3, "density": 7.85},
                       "coarse": {"stress": 90.0, "change": 0.25}}],
            "command": ["analyze", "fem", "analyses/a.py"], "created": 1.0,
            "fem": {"study": "analyses/a.py", "mesh": {"size": 2.5, "elements": 12000, "dofs": 50000, "solver": "CalculiX, direct"},
                    "bcs": [{"kind": "fix", "part": "Arm", "label": "face 1", "area": 40.0, "reaction": [0, 0, 100]},
                            {"kind": "force", "part": "Arm", "label": "face 2", "area": 10.0, "total": [0, 0, -100]}],
                    "balance": 0.002, "coarse": {"size": 5.0, "elements": 1500}}
        }))
        .unwrap();
        let rep = build_report(&r, Units::Mm);
        assert_eq!(rep.summary.number, "3.1");
        assert!(rep.summary.ok);
        assert_eq!(rep.summary.status, "Holds the required safety");
        assert!(rep.summary.mesh_warning.as_deref().unwrap().contains("Arm"));
        let labels: Vec<&str> = rep.inputs.iter().map(|i| i.label.as_str()).collect();
        assert_eq!(labels, ["Support", "Force", "Material", "Mesh"]);
        assert_eq!(
            rep.inputs[0]
                .details
                .iter()
                .find(|d| d.0 == "Reaction")
                .unwrap()
                .1,
            "100 N upward"
        );
        assert_eq!(rep.inputs[1].value, "100 N downward");
        assert_eq!(rep.inputs[3].details.last().unwrap().2, Tone::Warn);
        assert_eq!(rep.parts.head, ["Part", "Safety", "MPa", "mm"]);
        assert_eq!(rep.parts.rows[0].2, ["3.1", "80", "0.123"]);
    }

    #[test]
    fn directions_and_dates() {
        assert_eq!(direction(&[0.0, 0.0, 5.0]), "upward");
        assert_eq!(direction(&[-3.0, 0.0, 0.0]), "in -X");
        assert_eq!(direction(&[1.0, 1.0, 0.0]), "along (0.71, 0.71, 0)");
        assert_eq!(direction(&[0.0, 0.0, 0.0]), "");
        assert_eq!(fmt_when(0.0), "1970-01-01 00:00");
        assert_eq!(fmt_when(1796237860.0), "2026-12-02 18:57");
    }
}
