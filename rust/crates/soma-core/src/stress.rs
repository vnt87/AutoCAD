//! The stress test by clicking (ROADMAP-2.0 Stage 2): the faces a person clicked in the 3D view, a load and a material become a
//! study in `analyses/`, the same kind of file the agent writes (`soma.fem.Study`), and the normal analysis runs it. The
//! file is plain and commented, so the agent and the person can go on from it. Also here: `soma analyze stability`.

use crate::build::run_soma;
use crate::fsutil::write_atomic;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::path::Path;
use std::time::Duration;

/// The materials of `python/soma/fem.py` (`MATERIALS`) in the order the panel offers them. A test compares both.
pub const MATERIALS: [&str; 11] = [
    "PLA",
    "PETG",
    "ABS",
    "ASA",
    "PA",
    "POM",
    "PMMA",
    "Plywood",
    "Aluminium 6082",
    "Steel S235",
    "Stainless 1.4301",
];

/// One clicked face, in the model's own coordinates (mm).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Face {
    pub part: String,
    #[serde(default)]
    pub part_id: String,
    #[serde(default)]
    pub face: i64,
    #[serde(default)]
    pub surface: String,
    #[serde(default)]
    pub area: f64,
    pub point: [f64; 3],
    #[serde(default)]
    pub normal: [f64; 3],
}

impl Face {
    pub fn from_json(v: &Value) -> Option<Self> {
        let f: Face = serde_json::from_value(v.clone()).ok()?;
        let sane = f.point.iter().chain(&f.normal).all(|x| x.is_finite());
        (sane && !f.part.is_empty()).then_some(f)
    }

    pub fn same(&self, o: &Face) -> bool {
        self.part_id == o.part_id && self.face == o.face
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
#[serde(rename_all = "lowercase")]
pub enum LoadUnit {
    #[default]
    Kg,
    N,
    Lb,
}

impl LoadUnit {
    pub const ALL: [LoadUnit; 3] = [LoadUnit::Kg, LoadUnit::N, LoadUnit::Lb];
    pub fn label(self) -> &'static str {
        match self {
            LoadUnit::Kg => "kg",
            LoadUnit::N => "N",
            LoadUnit::Lb => "lb",
        }
    }
    pub fn newtons(self, amount: f64) -> f64 {
        amount
            * match self {
                LoadUnit::Kg => 9.81,
                LoadUnit::N => 1.0,
                LoadUnit::Lb => 4.448_222,
            }
    }
}

/// Where the load pulls.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
#[serde(rename_all = "lowercase")]
pub enum LoadDir {
    /// A weight: straight down.
    #[default]
    Down,
    /// Against the face, a hand that presses.
    Into,
    /// Away from the face, a hand that pulls.
    Out,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Spec {
    pub title: String,
    pub hold: Vec<Face>,
    pub load: Vec<Face>,
    pub amount: f64,
    pub unit: LoadUnit,
    pub dir: LoadDir,
    pub material: String,
    pub safety: f64,
}

/// What is missing before the test can run, in the order the panel asks for it. None: ready.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Missing {
    Hold,
    Load,
    Amount,
    /// The same face is held and loaded: the load would go nowhere.
    Both,
}

impl Spec {
    pub fn missing(&self) -> Option<Missing> {
        if self.hold.is_empty() {
            Some(Missing::Hold)
        } else if self.load.is_empty() {
            Some(Missing::Load)
        } else if self
            .load
            .iter()
            .any(|l| self.hold.iter().any(|h| h.same(l)))
        {
            Some(Missing::Both)
        } else if !(self.amount.is_finite() && self.amount > 0.0) {
            Some(Missing::Amount)
        } else {
            None
        }
    }

    /// The force on each loaded face in N. Several faces share the load by their area.
    pub fn forces(&self) -> Vec<[f64; 3]> {
        let total = self.unit.newtons(self.amount);
        let sum: f64 = self.load.iter().map(|f| f.area.max(0.0)).sum();
        self.load
            .iter()
            .map(|f| {
                let share = if sum > 0.0 {
                    f.area.max(0.0) / sum
                } else {
                    1.0 / self.load.len() as f64
                };
                let n = f.normal;
                let len = (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]).sqrt();
                let d = match self.dir {
                    LoadDir::Down => [0.0, 0.0, -1.0],
                    _ if len < 1e-9 => [0.0, 0.0, -1.0],
                    LoadDir::Into => n.map(|x| -x / len),
                    LoadDir::Out => n.map(|x| x / len),
                };
                d.map(|x| x * share * total)
            })
            .collect()
    }

    /// The study as Python. `from_code` reads it back.
    pub fn code(&self) -> String {
        let amount = format!("{} {}", num(self.amount, 3), self.unit.label());
        let mut out = format!(
            "\"\"\"Stress test made by clicking in the app: {}.\nEdit it freely, or change it in the Analysis panel. Units: mm, N, MPa.\"\"\"\n",
            self.title
                .replace(['\\', '"'], "'")
                .replace(['\r', '\n'], " ")
        );
        out.push_str("from soma.fem import Study\n\n");
        out.push_str(&format!(
            "study = Study({}, material={}, safety={})\n",
            text(&self.title),
            text(&self.material),
            num(self.safety, 2)
        ));
        for f in &self.hold {
            out.push_str(&format!(
                "study.fix({}, near={})   # held\n",
                text(&f.part),
                tuple(f.point, 3)
            ));
        }
        let several = self.load.len() > 1;
        for (f, n) in self.load.iter().zip(self.forces()) {
            out.push_str(&format!(
                "study.force({}, N={}, near={})   # {}\n",
                text(&f.part),
                tuple(n, 3),
                tuple(f.point, 3),
                if several {
                    format!("its share of {amount}")
                } else {
                    amount.clone()
                }
            ));
        }
        out.push_str(&format!(
            "\n{MARK}{}\n",
            serde_json::to_string(self).unwrap_or_default()
        ));
        out
    }

    /// The test in a study the app wrote, to go on from it. None when the code around it was changed by hand: the form
    /// would then show something else than what runs.
    pub fn from_code(code: &str) -> Option<Spec> {
        let line = code.lines().find_map(|l| l.strip_prefix(MARK))?;
        let s: Spec = serde_json::from_str(line).ok()?;
        (s.code() == code.replace("\r\n", "\n")).then_some(s)
    }
}

const MARK: &str = "# the form in the app: ";

fn num(v: f64, digits: usize) -> String {
    let s = format!("{v:.digits$}");
    let s = if s.contains('.') {
        s.trim_end_matches('0').trim_end_matches('.').to_string()
    } else {
        s
    };
    if s == "-0" { "0".into() } else { s }
}

fn tuple(v: [f64; 3], digits: usize) -> String {
    format!(
        "({}, {}, {})",
        num(v[0], digits),
        num(v[1], digits),
        num(v[2], digits)
    )
}

/// A Python string literal. Names of parts come from the project: nothing in them may end the string.
fn text(s: &str) -> String {
    let mut out = String::from("\"");
    for ch in s.chars() {
        match ch {
            '\\' => out.push_str("\\\\"),
            '"' => out.push_str("\\\""),
            c if c.is_control() || matches!(c, '\u{2028}' | '\u{2029}') => {
                out.push_str(&format!("\\u{:04x}", c as u32))
            }
            c => out.push(c),
        }
    }
    out.push('"');
    out
}

/// Writes the study. `replace`: the file the panel wrote before, overwritten only while it still says what the panel wrote;
/// otherwise a new number is taken, so nothing written by hand is lost. Returns the path in the project.
pub fn write_study(dir: &Path, spec: &Spec, replace: Option<&str>) -> Result<String, String> {
    let folder = dir.join("analyses");
    std::fs::create_dir_all(&folder).map_err(|e| format!("analyses/: {e}"))?;
    let own = replace.filter(|r| {
        crate::analysis::valid_study(r)
            && std::fs::read_to_string(dir.join(r)).is_ok_and(|c| Spec::from_code(&c).is_some())
    });
    let rel = match own {
        Some(r) => r.to_string(),
        None => (1..1000)
            .map(|i| format!("analyses/stress-test-{i}.py"))
            .find(|r| !dir.join(r).exists())
            .ok_or("Too many stress tests in analyses/.")?,
    };
    write_atomic(&dir.join(&rel), &spec.code()).map_err(|e| format!("{rel}: {e}"))?;
    Ok(rel)
}

fn last_lines(r: &crate::build::SomaRun) -> String {
    let t = if r.err.trim().is_empty() {
        &r.out
    } else {
        &r.err
    };
    let lines: Vec<&str> = t.trim().lines().collect();
    let tail = lines[lines.len().saturating_sub(3)..].join("\n");
    if tail.is_empty() {
        "Analysis failed".into()
    } else {
        tail
    }
}

fn last_json(out: &str) -> Option<Value> {
    out.lines()
        .rev()
        .find(|l| l.starts_with('{'))
        .and_then(|l| serde_json::from_str(l).ok())
}

/// Runs a study (blocking, from seconds to many minutes). Returns the id of the result.
pub fn run_study(python: &Path, dir: &Path, rel: &str) -> Result<String, String> {
    let project = dir.to_string_lossy().into_owned();
    let r = run_soma(
        python,
        &["analyze", "fem", rel, "--project", &project, "--json"],
        dir,
        Duration::from_secs(60 * 60),
    );
    if !r.ok {
        return Err(last_lines(&r));
    }
    last_json(&r.out)
        .and_then(|v| v["id"].as_str().map(String::from))
        .ok_or_else(|| last_lines(&r))
}

/// What `soma analyze stability` found.
#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Stability {
    /// "stands", "wobbly" or "falls"
    pub status: String,
    pub tilt: f64,
    pub toward: String,
    pub push: f64,
    pub height: f64,
    pub grams: f64,
    pub com: [f64; 3],
    pub floor: f64,
    pub footprint: Vec<[f64; 2]>,
    pub message: String,
}

pub fn run_stability(python: &Path, dir: &Path) -> Result<Stability, String> {
    let project = dir.to_string_lossy().into_owned();
    let r = run_soma(
        python,
        &["analyze", "stability", "--project", &project, "--json"],
        dir,
        Duration::from_secs(10 * 60),
    );
    if !r.ok {
        return Err(last_lines(&r));
    }
    last_json(&r.out)
        .and_then(|v| serde_json::from_value(v).ok())
        .ok_or_else(|| last_lines(&r))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn face(part: &str, id: i64, area: f64, normal: [f64; 3]) -> Face {
        Face {
            part: part.into(),
            part_id: "0:x".into(),
            face: id,
            surface: "PLANE".into(),
            area,
            point: [1.0, -2.5, 3.0004],
            normal,
        }
    }

    fn spec() -> Spec {
        Spec {
            title: "Hook, 5 kg".into(),
            hold: vec![face("Hook", 1, 100.0, [0.0, 1.0, 0.0])],
            load: vec![face("Hook", 2, 50.0, [0.0, 0.0, 2.0])],
            amount: 5.0,
            unit: LoadUnit::Kg,
            dir: LoadDir::Down,
            material: "PETG".into(),
            safety: 2.0,
        }
    }

    #[test]
    fn the_materials_are_those_of_the_solver() {
        let py = include_str!("../../../../python/soma/fem.py");
        let block = &py[py.find("\nMATERIALS = {").unwrap()..];
        let block = &block[..block.find("\n}").unwrap()];
        for m in MATERIALS {
            assert!(block.contains(&format!("\n    \"{m}\": dict(")), "{m}");
        }
        assert_eq!(block.matches("\": dict(").count(), MATERIALS.len());
    }

    #[test]
    fn the_study_is_readable_python_and_reads_back() {
        let s = spec();
        let code = s.code();
        assert!(
            code.contains("study = Study(\"Hook, 5 kg\", material=\"PETG\", safety=2)"),
            "{code}"
        );
        assert!(code.contains("study.fix(\"Hook\", near=(1, -2.5, 3))   # held"));
        assert!(
            code.contains("study.force(\"Hook\", N=(0, 0, -49.05), near=(1, -2.5, 3))   # 5 kg"),
            "{code}"
        );
        assert_eq!(Spec::from_code(&code), Some(s));
        // changed by hand: the form no longer describes it
        assert_eq!(Spec::from_code(&code.replace("-49.05", "-60")), None);
        assert_eq!(Spec::from_code("study = 1"), None);
    }

    #[test]
    fn a_part_name_cannot_leave_its_string() {
        let mut s = spec();
        s.hold[0].part = "a\", near=0); import os #\n\\".into();
        s.title = "\"\"\"\nimport os".into();
        let code = s.code();
        assert!(
            code.contains("study.fix(\"a\\\", near=0); import os #\\u000a\\\\\", near="),
            "{code}"
        );
        assert!(
            !code
                .lines()
                .any(|l| l.trim_start().starts_with("import os"))
        );
        assert_eq!(Spec::from_code(&code), Some(s));
    }

    #[test]
    fn several_faces_share_the_load_by_area_and_keep_their_direction() {
        let mut s = spec();
        s.unit = LoadUnit::N;
        s.amount = 40.0;
        s.dir = LoadDir::Into;
        s.load.push(face("Hook", 3, 150.0, [1.0, 0.0, 0.0]));
        assert_eq!(s.forces(), vec![[-0.0, -0.0, -10.0], [-30.0, -0.0, -0.0]]);
        s.dir = LoadDir::Out;
        assert_eq!(s.forces()[1], [30.0, 0.0, 0.0]);
        assert!((LoadUnit::Lb.newtons(1.0) - 4.448).abs() < 0.001);
    }

    #[test]
    fn what_is_missing_is_named() {
        let mut s = spec();
        assert_eq!(s.missing(), None);
        s.amount = f64::NAN;
        assert_eq!(s.missing(), Some(Missing::Amount));
        s.load = s.hold.clone();
        assert_eq!(s.missing(), Some(Missing::Both));
        s.load.clear();
        assert_eq!(s.missing(), Some(Missing::Load));
        s.hold.clear();
        assert_eq!(s.missing(), Some(Missing::Hold));
    }

    #[test]
    fn a_study_changed_by_hand_is_not_overwritten() {
        let d = tempfile::tempdir().unwrap();
        let s = spec();
        let a = write_study(d.path(), &s, None).unwrap();
        assert_eq!(a, "analyses/stress-test-1.py");
        assert_eq!(write_study(d.path(), &s, Some(&a)).unwrap(), a);
        let own = "from soma.fem import Study\n";
        std::fs::write(d.path().join(&a), own).unwrap();
        assert_eq!(
            write_study(d.path(), &s, Some(&a)).unwrap(),
            "analyses/stress-test-2.py"
        );
        assert_eq!(std::fs::read_to_string(d.path().join(&a)).unwrap(), own);
        // a name from outside never leaves the project
        assert_eq!(
            write_study(d.path(), &s, Some("../x.py")).unwrap(),
            "analyses/stress-test-3.py"
        );
    }
}
