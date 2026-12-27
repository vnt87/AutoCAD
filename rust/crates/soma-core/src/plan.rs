//! The build plan of a model: what to make, what to buy, the steps (`soma plan`, `python/soma/plan.py`), and the outlines at 1:1
//! (`python/soma/templates.py`). ROADMAP-2.0 Stage 3. No counterpart in the Electron app.
//!
//! Every model has a plan without anybody writing one. `make/plan.py` in the project says it better; the agent writes it.

use crate::build::{SomaRun, mtime_ms, run_soma};
use serde::Deserialize;
use serde_json::{Value, json};
use std::fs;
use std::path::Path;
use std::time::Duration;

pub const FILE: &str = "make/plan.py";
const RESULT: &str = ".soma/plan.json";
const TIMEOUT: Duration = Duration::from_secs(600);

/// Parts of the same shape.
#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Make {
    pub name: String,
    pub names: Vec<String>,
    pub qty: u64,
    pub size: [f64; 3],
    /// "sheet", "rod" or empty
    pub stock: String,
    pub stock_size: f64,
    /// print, laser, cut, mill, turn, bend or other
    pub how: String,
    /// `how` is a guess: nobody said it
    pub suggested: bool,
    pub material: Option<String>,
    pub note: Option<String>,
    pub grams: Option<f64>,
    pub color: String,
    /// flat enough that an outline on paper helps
    pub template: bool,
    pub mirror_of: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Buy {
    pub name: String,
    pub qty: f64,
    pub note: Option<String>,
    pub parts: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Step {
    /// base, add, fasten, place, or own (from make/plan.py)
    pub kind: String,
    pub title: Option<String>,
    pub text: String,
    pub parts: Vec<String>,
    pub onto: Vec<String>,
    pub tools: Vec<String>,
    /// parts that changed since the step was written
    pub stale: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Plan {
    pub make: Vec<Make>,
    pub buy: Vec<Buy>,
    pub steps: Vec<Step>,
    pub own_steps: bool,
    pub warnings: Vec<String>,
}

impl Plan {
    /// What stands before step `i`, and what it adds.
    pub fn at(&self, i: usize) -> (Vec<&str>, Vec<&str>) {
        let before = self.steps.iter().take(i).flat_map(|s| &s.parts);
        let new = self.steps.get(i).into_iter().flat_map(|s| &s.parts);
        (
            before.map(String::as_str).collect(),
            new.map(String::as_str).collect(),
        )
    }

    /// For the viewer (rust/viewer/src/plan.ts): only what is there after step `i`, the new parts in color.
    pub fn step_message(&self, i: usize) -> Value {
        let (before, new) = self.at(i);
        let show: Vec<&str> = before.iter().chain(&new).copied().collect();
        json!({"type": "plan", "show": show, "now": new, "fit": true})
    }

    pub fn stale(&self) -> impl Iterator<Item = (usize, &Step)> {
        self.steps
            .iter()
            .enumerate()
            .filter(|(_, s)| !s.stale.is_empty())
    }

    /// The note to the agent when steps are older than the model.
    pub fn update_note(&self) -> String {
        let lines: Vec<String> = self
            .stale()
            .map(|(i, s)| {
                format!(
                    "- step {} \"{}\": changed since it was written: {}",
                    i + 1,
                    s.title.as_deref().unwrap_or(""),
                    s.stale.join(", ")
                )
            })
            .collect();
        format!(
            "[Build plan: these steps in {FILE} are older than the model:\n{}\nBring them up to date (skill making). For a step that still holds as it is, `soma plan build --confirm` says so.] ",
            lines.join("\n")
        )
    }
}

/// The note to the agent when nobody wrote steps yet.
pub fn write_note() -> String {
    format!(
        "[Write the build plan of this model in {FILE} (skill making): how each part is made and from what, what to buy, and the steps of the assembly in a sensible order.] "
    )
}

/// What a plan depends on: the end of the newest build, and `make/plan.py` (0 when there is none). Both in ms.
pub fn stamp(dir: &Path, build_finished: f64) -> (f64, f64) {
    let f = dir.join(FILE);
    let own = if f.is_file() { mtime_ms(&f) } else { 0.0 };
    (build_finished * 1000.0, own)
}

/// The plan of a run before, when it is newer than everything it depends on.
pub fn read(dir: &Path, stamp: (f64, f64)) -> Option<Plan> {
    let f = dir.join(RESULT);
    if !f.is_file() || mtime_ms(&f) < stamp.0.max(stamp.1) {
        return None;
    }
    // `make/plan.py` deleted since: its time is gone, its words are still in the result
    let p: Plan = serde_json::from_str(&fs::read_to_string(&f).ok()?).ok()?;
    (!p.own_steps || stamp.1 > 0.0).then_some(p)
}

fn answer(r: &SomaRun) -> Option<Value> {
    r.out
        .lines()
        .rev()
        .find(|l| l.starts_with('{'))
        .and_then(|l| serde_json::from_str(l).ok())
}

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

/// Runs the model and works the plan out (blocking, seconds). `confirm`: the steps still hold although parts changed.
pub fn run(python: &Path, dir: &Path, confirm: bool) -> Result<Plan, String> {
    let project = dir.to_string_lossy();
    let mut args = vec!["plan", "build", "--json", "--project", &project];
    if confirm {
        args.push("--confirm");
    }
    let r = run_soma(python, &args, dir, TIMEOUT);
    match answer(&r).map(serde_json::from_value::<Plan>) {
        Some(Ok(p)) if r.ok => Ok(p),
        Some(Err(e)) if r.ok => Err(format!("The plan could not be read: {e}")),
        _ => Err(failure(&r)),
    }
}

/// Something of the plan as a file.
#[derive(Debug, Clone, PartialEq)]
pub enum Paper {
    /// The whole plan with this heading
    Plan { title: String },
    /// The outline of a part at 1:1: pdf, dxf or svg
    Outline { part: String, format: &'static str },
    /// The model and its plan as one HTML file to look at (`soma share`). The source code only when asked for
    Page { title: String, source: bool },
}

impl Paper {
    pub fn extension(&self) -> &'static str {
        match self {
            Paper::Plan { .. } => "pdf",
            Paper::Outline { format, .. } => format,
            Paper::Page { .. } => "html",
        }
    }
}

/// Writes the file `out`. `size` is A4 or Letter. Returns the number of pages of a PDF.
pub fn write(
    python: &Path,
    dir: &Path,
    what: &Paper,
    size: &str,
    out: &Path,
) -> Result<Option<u64>, String> {
    let (project, out) = (dir.to_string_lossy(), out.to_string_lossy());
    let mut args = vec![if matches!(what, Paper::Page { .. }) {
        "share"
    } else {
        "plan"
    }];
    match what {
        Paper::Page { title, source } => {
            args.extend(["--title", title.as_str()]);
            if *source {
                args.push("--source");
            }
        }
        Paper::Plan { title } => args.extend(["pdf", "--title", title.as_str()]),
        Paper::Outline { part, format } => {
            args.extend(["template", "--part", part.as_str(), "--format", format])
        }
    }
    if !matches!(what, Paper::Page { .. }) {
        args.extend(["--paper", size]);
    }
    args.extend(["--json", "--out", &out, "--project", &project]);
    let r = run_soma(python, &args, dir, TIMEOUT);
    match answer(&r) {
        Some(v) if r.ok => Ok(v["pages"].as_u64().or(v["files"][0]["pages"].as_u64())),
        _ => Err(failure(&r)),
    }
}

/// A length without needless zeros: 18, 6.5
fn short(v: f64) -> String {
    let t = format!("{v:.1}");
    t.strip_suffix(".0").map(String::from).unwrap_or(t)
}

/// The numbers to cut or print by. For a sheet its outline and thickness apart, for a rod its diameter and length.
#[derive(Debug, PartialEq)]
pub enum Size {
    Sheet { outline: String, thick: String },
    Rod { diameter: String, length: String },
    Box(String),
}

impl Make {
    pub fn measures(&self) -> Size {
        let mut d = self.size;
        d.sort_by(|a, b| b.total_cmp(a));
        let off = |v: f64| (v - self.stock_size).abs();
        match self.stock.as_str() {
            "sheet" => {
                // the one closest to the thickness is the thickness
                let t = (0..3)
                    .min_by(|&a, &b| off(d[a]).total_cmp(&off(d[b])))
                    .unwrap_or(2);
                let o: Vec<f64> = (0..3).filter(|&i| i != t).map(|i| d[i]).collect();
                Size::Sheet {
                    outline: format!("{} \u{d7} {}", short(o[0]), short(o[1])),
                    thick: short(self.stock_size),
                }
            }
            "rod" => {
                let l = d
                    .iter()
                    .copied()
                    .max_by(|a, b| off(*a).total_cmp(&off(*b)))
                    .unwrap_or(d[0]);
                Size::Rod {
                    diameter: short(self.stock_size),
                    length: short(l),
                }
            }
            _ => Size::Box(self.size.map(short).join(" \u{d7} ")),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn part(size: [f64; 3], stock: &str, stock_size: f64) -> Make {
        serde_json::from_value(json!({"name": "A", "names": ["A"], "qty": 1, "size": size, "stock": stock, "stock_size": stock_size,
            "how": "cut", "suggested": true, "material": null, "note": null, "cm3": 1.0, "grams": null, "color": "#808080",
            "template": false, "mirror_of": null}))
        .unwrap()
    }

    fn step(parts: &[&str], stale: &[&str]) -> Step {
        Step {
            kind: "own".into(),
            title: Some(format!("Mount {}", parts[0])),
            text: String::new(),
            parts: parts.iter().map(|s| s.to_string()).collect(),
            onto: vec![],
            tools: vec![],
            stale: stale.iter().map(|s| s.to_string()).collect(),
        }
    }

    fn plan(steps: Vec<Step>) -> Plan {
        Plan {
            make: vec![],
            buy: vec![],
            steps,
            own_steps: true,
            warnings: vec![],
        }
    }

    #[test]
    fn sizes_say_what_to_cut() {
        assert_eq!(
            part([18.0, 279.4, 711.2], "sheet", 18.0).measures(),
            Size::Sheet {
                outline: "711.2 \u{d7} 279.4".into(),
                thick: "18".into()
            }
        );
        assert_eq!(
            part([6.0, 52.0, 6.0], "rod", 6.0).measures(),
            Size::Rod {
                diameter: "6".into(),
                length: "52".into()
            }
        );
        // a disc: the length is the thin direction
        assert_eq!(
            part([40.0, 40.0, 3.0], "rod", 40.0).measures(),
            Size::Rod {
                diameter: "40".into(),
                length: "3".into()
            }
        );
        assert_eq!(
            part([90.0, 30.04, 20.5], "", 0.0).measures(),
            Size::Box("90 \u{d7} 30 \u{d7} 20.5".into())
        );
    }

    #[test]
    fn a_step_shows_what_is_there_and_what_is_new() {
        let p = plan(vec![step(&["A"], &[]), step(&["B", "C"], &["B"])]);
        assert_eq!(p.at(0), (vec![], vec!["A"]));
        assert_eq!(p.at(1), (vec!["A"], vec!["B", "C"]));
        assert_eq!(
            p.step_message(1),
            json!({"type": "plan", "show": ["A", "B", "C"], "now": ["B", "C"], "fit": true})
        );
        assert_eq!(p.at(7).1, Vec::<&str>::new());
        let note = p.update_note();
        assert!(note.contains("step 2 \"Mount B\": changed since it was written: B"));
        assert!(!note.contains("step 1"));
    }

    #[test]
    fn an_old_result_does_not_count() {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join(".soma")).unwrap();
        assert_eq!(read(d.path(), (0.0, 0.0)), None);
        let v = json!({"version": 1, "make": [], "buy": [{"name": "Glue", "qty": 1.5, "note": null, "parts": [], "auto": false}],
            "steps": [], "own_steps": false, "warnings": []});
        fs::write(d.path().join(RESULT), v.to_string()).unwrap();
        let t = mtime_ms(&d.path().join(RESULT));
        assert_eq!(read(d.path(), (t - 1.0, 0.0)).unwrap().buy[0].qty, 1.5);
        assert_eq!(read(d.path(), (t + 1000.0, 0.0)), None);
        assert_eq!(read(d.path(), (0.0, t + 1000.0)), None);
        // steps somebody wrote, but the file is gone
        let mut own = v.clone();
        own["own_steps"] = json!(true);
        fs::write(d.path().join(RESULT), own.to_string()).unwrap();
        assert_eq!(read(d.path(), (0.0, 0.0)), None);
        fs::write(d.path().join(RESULT), "{broken").unwrap();
        assert_eq!(read(d.path(), (0.0, 1.0)), None);
    }

    #[test]
    #[ignore = "needs the Python environment with soma"]
    fn a_plan_from_the_real_library() {
        let py = crate::paths::python_exe(None);
        let py = py.as_path();
        let d = tempfile::tempdir().unwrap();
        fs::write(
            d.path().join("model.py"),
            "import cadquery as cq\nfrom soma import add_part\n\
             add_part('Base', cq.Workplane().box(200, 100, 6))\n\
             for i, x in enumerate((-50, 50)):\n    add_part(f'Wall {i + 1}', cq.Workplane().box(6, 100, 50).translate((x, 0, 28)))\n",
        )
        .unwrap();
        let p = run(py, d.path(), false).unwrap();
        assert_eq!(
            p.make.iter().map(|m| m.qty).collect::<Vec<_>>(),
            [1, 2],
            "{p:?}"
        );
        assert_eq!(p.steps.len(), 2);
        assert_eq!(read(d.path(), stamp(d.path(), 0.0)).as_ref(), Some(&p));
        let out = d.path().join("wall.pdf");
        let what = Paper::Outline {
            part: "Wall 2".into(),
            format: "pdf",
        };
        assert_eq!(write(py, d.path(), &what, "Letter", &out), Ok(Some(1)));
        assert!(out.is_file());
        let what = Paper::Outline {
            part: "Nobody".into(),
            format: "svg",
        };
        let e = write(py, d.path(), &what, "A4", &d.path().join("n.svg")).unwrap_err();
        assert!(e.contains("Nobody"), "{e}");
        fs::create_dir_all(d.path().join("make")).unwrap();
        fs::write(d.path().join(FILE), "from soma import plan\nplan.stp()\n").unwrap();
        let e = run(py, d.path(), false).unwrap_err();
        assert!(e.contains("make/plan.py (line 2)"), "{e}");
    }
}
