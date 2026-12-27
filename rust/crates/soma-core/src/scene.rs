//! "Try it": the scenes with physics of a model (`soma scene build`, `python/soma/scene.py`). ROADMAP-2.0 Stage 4. No counterpart in
//! the Electron app. The viewer plays them (`rust/viewer/src/tryit.ts`), this module builds them and knows when they are out of date.
//!
//! A model without `scenes/*.py` gets one scene "As it is": what touches is one piece on a floor.

use crate::build::{SomaRun, mtime_ms, run_soma};
use serde::Deserialize;
use std::fs;
use std::path::Path;
use std::time::Duration;

pub const DIR: &str = "scenes";
const OUT: &str = ".soma/scenes";
const TIMEOUT: Duration = Duration::from_secs(600);

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Scene {
    pub id: String,
    pub name: String,
    pub file: Option<String>,
    #[serde(default)]
    pub notes: Vec<String>,
    /// Nobody described it: the model as one piece.
    #[serde(default)]
    pub default: Option<bool>,
    #[serde(default)]
    pub actions: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct SceneError {
    pub file: Option<String>,
    pub line: Option<u64>,
    pub message: String,
}

impl SceneError {
    pub fn text(&self) -> String {
        match (&self.file, self.line) {
            (Some(f), Some(l)) => format!("{f}, line {l}: {}", self.message),
            (Some(f), None) => format!("{f}: {}", self.message),
            _ => self.message.clone(),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Deserialize)]
pub struct Scenes {
    pub scenes: Vec<Scene>,
    #[serde(default)]
    pub errors: Vec<SceneError>,
    #[serde(default)]
    files: Vec<String>,
}

impl Scenes {
    /// Whether anybody wrote a scene, also one that does not run.
    pub fn described(&self) -> bool {
        !self.files.is_empty()
    }
}

/// The file of a scene for the viewer, relative to the model folder.
pub fn file(id: &str) -> String {
    format!("{OUT}/{id}.json")
}

/// The note to the agent when nobody described what moves.
pub fn write_note() -> String {
    format!(
        "[Describe in {DIR}/ how this model moves, so that it can be tried with physics (skill trying): what turns and slides, what is fixed, and actions worth trying. Check it with `soma scene check`.] "
    )
}

/// The note to the agent when scenes do not run.
pub fn error_note(errors: &[SceneError]) -> String {
    let lines: Vec<String> = errors.iter().map(|e| format!("- {}", e.text())).collect();
    format!(
        "[These scenes to try the model do not run:\n{}\nPlease fix them (skill trying) and check with `soma scene check`.] ",
        lines.join("\n")
    )
}

/// The scene files of the project and what they were made from: the end of the newest build and the newest scene file (ms).
#[derive(Debug, Clone, PartialEq, Default)]
pub struct Stamp {
    pub newest: f64,
    pub files: Vec<String>,
}

pub fn stamp(dir: &Path, build_finished: f64) -> Stamp {
    let mut files = vec![];
    let mut newest = build_finished * 1000.0;
    for e in fs::read_dir(dir.join(DIR)).into_iter().flatten().flatten() {
        let p = e.path();
        if p.extension().is_some_and(|x| x == "py") {
            newest = newest.max(mtime_ms(&p));
            let name = e.file_name().to_string_lossy().into_owned();
            if !name.starts_with('_') {
                files.push(format!("{DIR}/{name}")); // the others are helpers that scenes import
            }
        }
    }
    files.sort();
    Stamp { newest, files }
}

/// The scenes of a run before, when they are newer than everything they depend on.
pub fn read(dir: &Path, stamp: &Stamp) -> Option<Scenes> {
    let f = dir.join(OUT).join("index.json");
    if !f.is_file() || mtime_ms(&f) < stamp.newest {
        return None;
    }
    let mut s: Scenes = serde_json::from_str(&fs::read_to_string(&f).ok()?).ok()?;
    s.files.sort();
    let there = s
        .scenes
        .iter()
        .all(|x| dir.join(file(&x.id)).is_file() && !x.id.contains(['/', '\\', '.']));
    (s.files == stamp.files && there).then_some(s)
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

/// Runs the model and builds its scenes (blocking, seconds). A scene file with an error is in `errors`, the others still work.
pub fn run(python: &Path, dir: &Path) -> Result<Scenes, String> {
    let project = dir.to_string_lossy();
    let before = std::time::SystemTime::now();
    let r = run_soma(
        python,
        &["scene", "build", "--json", "--project", &project],
        dir,
        TIMEOUT,
    );
    let answered = r.out.lines().rev().any(|l| l.starts_with('{'));
    if !answered {
        return Err(failure(&r));
    }
    let f = dir.join(OUT).join("index.json");
    let fresh = fs::metadata(&f)
        .and_then(|m| m.modified())
        .is_ok_and(|t| t + Duration::from_secs(2) >= before);
    let text = fs::read_to_string(&f).map_err(|e| e.to_string())?;
    match serde_json::from_str(&text) {
        Ok(s) if fresh => Ok(s),
        Ok(_) => Err(failure(&r)),
        Err(e) => Err(format!("The scenes could not be read: {e}")),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn write(p: &Path, text: &str) {
        fs::create_dir_all(p.parent().unwrap()).unwrap();
        fs::write(p, text).unwrap();
    }

    const INDEX: &str = r#"{"version": 1, "created": 1.0, "files": ["scenes/roll.py"], "scenes": [
        {"id": "roll", "name": "Roll", "file": "scenes/roll.py", "notes": [], "default": null, "actions": ["Push"]}],
        "errors": [{"file": "scenes/roll.py", "line": 3, "message": "Part 'X' does not exist"}]}"#;

    #[test]
    fn scenes_are_read_while_nothing_changed() {
        let t = tempfile::tempdir().unwrap();
        let d = t.path();
        write(&d.join("scenes/roll.py"), "x");
        write(&d.join("scenes/notes.txt"), "x");
        write(&d.join(OUT).join("index.json"), INDEX);
        assert_eq!(read(d, &stamp(d, 0.0)), None, "the scene itself is missing");
        write(&d.join(file("roll")), "{}");
        let s = read(d, &stamp(d, 0.0)).unwrap();
        assert!(s.described());
        assert_eq!(s.scenes[0].actions, ["Push"]);
        assert_eq!(
            s.errors[0].text(),
            "scenes/roll.py, line 3: Part 'X' does not exist"
        );
        assert!(error_note(&s.errors).contains("line 3"));
        // a newer build, another file
        assert_eq!(read(d, &stamp(d, 9e12)), None);
        write(&d.join("scenes/lift.py"), "x");
        assert_eq!(read(d, &stamp(d, 0.0)), None);
        fs::remove_file(d.join("scenes/lift.py")).unwrap();
        fs::remove_file(d.join("scenes/roll.py")).unwrap();
        assert_eq!(read(d, &stamp(d, 0.0)), None, "deleted");
    }

    #[test]
    #[ignore = "needs the Python environment with soma"]
    fn scenes_from_the_real_library() {
        let t = tempfile::tempdir().unwrap();
        let d = t.path();
        write(
            &d.join("model.py"),
            "import cadquery as cq\nfrom soma import add_part\nadd_part('A', cq.Workplane().box(10, 10, 10))\n",
        );
        let python = crate::paths::python_exe(None);
        let s = run(&python, d).unwrap();
        assert_eq!((s.scenes[0].default, s.described()), (Some(true), false));
        assert_eq!(read(d, &stamp(d, 0.0)), Some(s));
        write(
            &d.join("scenes/a.py"),
            "from soma.scene import Scene\nScene('S').fixed('B')\n",
        );
        let s = run(&python, d).unwrap();
        assert!(s.described());
        assert_eq!(s.errors[0].line, Some(2));
        write(&d.join("model.py"), "import nothing_like_this\n");
        assert!(run(&python, d).unwrap_err().contains("nothing_like_this"));
    }
}
