//! CadQuery in and out (E100, `app/src/main/projects.ts` `createFromCadQuery` and `exportCadQuery`): `soma cadquery import`
//! turns a script into a model (an export from SOMA is turned back, a foreign script builds in the compatibility mode), and
//! `soma cadquery export` writes the model as a plain script, or as a folder when it has `parts/`.

use crate::build::run_soma;
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};
use std::time::Duration;

/// The last line of `out` that is a JSON object (soma prints progress lines before its answer).
pub fn last_json(out: &str) -> Option<Value> {
    out.trim().lines().rev().find_map(|l| {
        let v: Value = serde_json::from_str(l.trim()).ok()?;
        v.is_object().then_some(v)
    })
}

/// The reason of a failed `soma cadquery` call: its own `error` field, else the last line of what it printed.
fn failure(res: Option<&Value>, err: &str, out: &str) -> String {
    if let Some(e) = res
        .and_then(|r| r["error"].as_str())
        .filter(|e| !e.is_empty())
    {
        return e.to_string();
    }
    let text = if err.trim().is_empty() { out } else { err };
    let lines: Vec<&str> = text.trim().lines().collect();
    if lines.is_empty() {
        "unknown error".into()
    } else {
        lines[lines.len().saturating_sub(1)..].join("\n")
    }
}

fn warnings_of(res: &Value) -> Vec<String> {
    res["warnings"]
        .as_array()
        .map(|a| {
            a.iter()
                .map(|w| {
                    w.as_str()
                        .map_or_else(|| w.to_string(), str::to_string)
                })
                .collect()
        })
        .unwrap_or_default()
}

/// Imports `script` into the project folder `dir` (before the first build and the start commit). Files the import
/// replaces (the template's `model.py`) go to `backup`. The original ends up in `inputs/`. Returns soma's notes.
pub fn import_script(
    python: &Path,
    dir: &Path,
    script: &Path,
    backup: &Path,
) -> Result<Vec<String>, String> {
    let r = run_soma(
        python,
        &[
            "cadquery",
            "import",
            &script.to_string_lossy(),
            "--project",
            &dir.to_string_lossy(),
            "--backup",
            &backup.to_string_lossy(),
            "--json",
        ],
        dir,
        Duration::from_secs(120),
    );
    let res = last_json(&r.out);
    if !r.ok || res.as_ref().and_then(|v| v["status"].as_str()) != Some("ok") {
        return Err(failure(res.as_ref(), &r.err, &r.out));
    }
    Ok(res.map(|v| warnings_of(&v)).unwrap_or_default())
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

/// What `soma cadquery export` wrote into its temp folder (removed on drop).
#[derive(Debug)]
pub struct CqMade {
    pub tmp: PathBuf,
    /// `parts/` in the model: a folder `<name>` with several files, else one `<name>.py`.
    pub folder: bool,
    pub name: String,
    pub warnings: Vec<String>,
}

impl Drop for CqMade {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.tmp);
    }
}

/// Runs the export into an empty temp folder: only then it is known whether the result is a file or a folder.
pub fn export_script(python: &Path, dir: &Path, name: &str) -> Result<CqMade, String> {
    let tmp = std::env::temp_dir().join(format!(
        "soma-cq-{}-{}",
        std::process::id(),
        COUNTER.fetch_add(1, Ordering::Relaxed)
    ));
    fs::create_dir_all(&tmp).map_err(|e| format!("Export failed: {e}"))?;
    let mut made = CqMade {
        tmp: tmp.clone(),
        folder: false,
        name: name.to_string(),
        warnings: Vec::new(),
    };
    let out = tmp.join(format!("{name}.py"));
    let r = run_soma(
        python,
        &[
            "cadquery",
            "export",
            "--project",
            &dir.to_string_lossy(),
            "--out",
            &out.to_string_lossy(),
            "--json",
        ],
        dir,
        Duration::from_secs(120),
    );
    let res = last_json(&r.out);
    if !r.ok || res.as_ref().and_then(|v| v["status"].as_str()) != Some("ok") {
        let e = failure(res.as_ref(), &r.err, &r.out);
        return Err(if e == "unknown error" {
            "Export failed".into()
        } else {
            e
        });
    }
    let res = res.unwrap_or(Value::Null);
    made.folder = res["mode"] == "folder";
    made.warnings = warnings_of(&res);
    Ok(made)
}

fn walk(dir: &Path) -> Vec<PathBuf> {
    let mut out = Vec::new();
    if let Ok(rd) = fs::read_dir(dir) {
        let mut entries: Vec<_> = rd.flatten().collect();
        entries.sort_by_key(|e| e.file_name());
        for e in entries {
            let p = e.path();
            if p.is_dir() {
                out.extend(walk(&p));
            } else {
                out.push(p);
            }
        }
    }
    out
}

/// Where each file goes: `(from, to)`, and the main target. A folder export goes to `<target>/<name>/`; a single script to
/// `target` (`.py` added), with the files it loads from `inputs/` next to it.
pub fn plan_export(made: &CqMade, target: &Path) -> (Vec<(PathBuf, PathBuf)>, PathBuf) {
    let mut plan = Vec::new();
    if made.folder {
        let src = made.tmp.join(&made.name);
        let dest = target.join(&made.name);
        for f in walk(&src) {
            let rel = f.strip_prefix(&src).unwrap_or(&f).to_path_buf();
            plan.push((f, dest.join(rel)));
        }
        return (plan, dest);
    }
    let dest = if target
        .extension()
        .is_some_and(|e| e.eq_ignore_ascii_case("py"))
    {
        target.to_path_buf()
    } else {
        PathBuf::from(format!("{}.py", target.display()))
    };
    plan.push((made.tmp.join(format!("{}.py", made.name)), dest.clone()));
    let inputs = made.tmp.join("inputs");
    let base = dest.parent().map(Path::to_path_buf).unwrap_or_default();
    for f in walk(&inputs) {
        let rel = f.strip_prefix(&made.tmp).unwrap_or(&f).to_path_buf();
        plan.push((f, base.join(rel)));
    }
    (plan, dest)
}

/// The destinations that exist already, relative to the folder of the main target. The save dialog has asked about the
/// main file of a single script already; everything else is asked by the app (nothing is replaced unasked).
pub fn existing(made: &CqMade, plan: &[(PathBuf, PathBuf)], dest: &Path) -> Vec<String> {
    let base = dest.parent().map(Path::to_path_buf).unwrap_or_default();
    plan.iter()
        .enumerate()
        .filter(|(i, (_, d))| !(!made.folder && *i == 0) && d.exists())
        .map(|(_, (_, d))| {
            d.strip_prefix(&base)
                .unwrap_or(d)
                .to_string_lossy()
                .into_owned()
        })
        .collect()
}

/// Copies the files. Parent folders are created.
pub fn apply(plan: &[(PathBuf, PathBuf)]) -> Result<(), String> {
    for (from, to) in plan {
        if let Some(p) = to.parent() {
            fs::create_dir_all(p).map_err(|e| format!("Export failed: {e}"))?;
        }
        fs::copy(from, to).map_err(|e| format!("Export failed: {e}"))?;
    }
    Ok(())
}

/// The message after an export.
pub fn report(dest: &Path, count: usize, warnings: &[String]) -> String {
    let mut s = if count > 1 {
        format!(
            "Exported {count} files for CadQuery: {}.",
            dest.display()
        )
    } else {
        format!("Exported as a CadQuery script: {}.", dest.display())
    };
    for w in warnings {
        s.push(' ');
        s.push_str(w);
    }
    s
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn last_json_skips_progress_lines() {
        let v = last_json("reading\n{\"status\":\"ok\",\"warnings\":[\"a\"]}\n").unwrap();
        assert_eq!(v["status"], "ok");
        assert!(last_json("no json here").is_none());
        // a bare number is JSON but not an object
        assert!(last_json("42").is_none());
    }

    #[test]
    fn failure_prefers_the_error_field() {
        let v = serde_json::json!({"status":"error","error":"bad script"});
        assert_eq!(failure(Some(&v), "trace\nlast", ""), "bad script");
        assert_eq!(failure(None, "trace\nlast line", ""), "last line");
        assert_eq!(failure(None, "", ""), "unknown error");
    }

    #[cfg(unix)]
    fn fake(dir: &Path, body: &str) -> PathBuf {
        use std::os::unix::fs::PermissionsExt;
        let p = dir.join("python");
        fs::write(&p, format!("#!/bin/sh\n{body}\n")).unwrap();
        fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    #[cfg(unix)]
    #[test]
    fn import_returns_the_warnings_or_the_error() {
        let d = tempfile::tempdir().unwrap();
        let ok = fake(
            d.path(),
            "echo '{\"status\":\"ok\",\"warnings\":[\"Plain CadQuery script\"]}'",
        );
        let w = import_script(&ok, d.path(), Path::new("a.py"), &d.path().join("b")).unwrap();
        assert_eq!(w, vec!["Plain CadQuery script".to_string()]);
        let bad = fake(
            d.path(),
            "echo '{\"status\":\"error\",\"error\":\"no such script\"}'; exit 1",
        );
        let e = import_script(&bad, d.path(), Path::new("a.py"), &d.path().join("b")).unwrap_err();
        assert_eq!(e, "no such script");
    }

    #[cfg(unix)]
    #[test]
    fn export_plans_a_file_with_its_inputs_or_a_folder() {
        let d = tempfile::tempdir().unwrap();
        let proj = tempfile::tempdir().unwrap();
        // a fake soma that writes what the real one would: the script and an input file
        let py = fake(
            d.path(),
            r#"out=""; while [ $# -gt 0 ]; do [ "$1" = "--out" ] && out="$2"; shift; done
mkdir -p "$(dirname "$out")/inputs"; echo 'x=1' > "$out"; echo data > "$(dirname "$out")/inputs/part.step"
echo '{"status":"ok","mode":"script","warnings":["note"]}'"#,
        );
        let made = export_script(&py, proj.path(), "Box").unwrap();
        assert!(!made.folder);
        assert_eq!(made.warnings, vec!["note".to_string()]);
        let target = d.path().join("out/Box");
        let (plan, dest) = plan_export(&made, &target);
        assert_eq!(dest, d.path().join("out/Box.py"));
        assert_eq!(plan.len(), 2);
        assert_eq!(plan[1].1, d.path().join("out/inputs/part.step"));
        fs::create_dir_all(d.path().join("out/inputs")).unwrap();
        fs::write(d.path().join("out/inputs/part.step"), "old").unwrap();
        // the main file is the save dialog's business, the input file is asked
        assert_eq!(
            existing(&made, &plan, &dest),
            vec!["inputs/part.step".to_string()]
        );
        apply(&plan).unwrap();
        assert_eq!(fs::read_to_string(&dest).unwrap(), "x=1\n");
        let tmp = made.tmp.clone();
        drop(made);
        assert!(!tmp.exists(), "the temp folder is removed");
        // folder mode
        let py = fake(
            d.path(),
            r#"out=""; while [ $# -gt 0 ]; do [ "$1" = "--out" ] && out="$2"; shift; done
dir="$(dirname "$out")/Box"; mkdir -p "$dir/parts"; echo m > "$dir/model.py"; echo p > "$dir/parts/a.py"
echo '{"status":"ok","mode":"folder","warnings":[]}'"#,
        );
        let made = export_script(&py, proj.path(), "Box").unwrap();
        assert!(made.folder);
        let (plan, dest) = plan_export(&made, d.path());
        assert_eq!(dest, d.path().join("Box"));
        assert_eq!(plan.len(), 2);
        assert!(plan.iter().any(|(_, t)| t.ends_with("Box/parts/a.py")));
    }
}
