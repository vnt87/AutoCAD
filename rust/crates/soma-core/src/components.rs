//! Components (GitHub discussion #21, `app/src/main/components.ts`): other SOMA models inside this one, in `components/`.
//! The work is done by `soma component` (`python/soma/components.py`), the same command the agent uses. This module lists
//! the components with their state and runs the steps the person chose; the questions (linked or copy, update a changed
//! one) are the caller's.

use crate::build::run_python;
use crate::fsutil::iso_stamp;
use crate::paths::resolve_inside;
use regex::Regex;
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;
use std::time::Duration;

/// `soma component <args> --json --project <dir>` in a process of its own (no cadquery needed, starts in half a second).
/// The last line that is JSON counts. `Err`: the reason.
fn soma(python: &Path, dir: &Path, args: &[&str]) -> Result<Value, String> {
    let project = dir.to_string_lossy();
    let mut all = vec!["-m", "soma", "component"];
    all.extend_from_slice(args);
    all.extend(["--json", "--project", &project]);
    let r = run_python(python, &all, dir, Duration::from_secs(60), &[]);
    let Some(line) = r.out.lines().rev().find(|l| l.trim().starts_with('{')) else {
        let text = [
            r.err.as_str(),
            r.out.as_str(),
            "soma component gave no answer",
        ]
        .into_iter()
        .find(|t| !t.trim().is_empty())
        .unwrap_or("");
        let tail: Vec<&str> = text
            .trim()
            .lines()
            .rev()
            .take(3)
            .collect::<Vec<_>>()
            .into_iter()
            .rev()
            .collect();
        return Err(tail.join("\n"));
    };
    let data: Value = serde_json::from_str(line)
        .map_err(|_| "soma component gave an unreadable answer".to_string())?;
    if data["status"] != "ok" {
        return Err(data["error"]
            .as_str()
            .map_or_else(|| "soma component failed".to_string(), String::from));
    }
    Ok(data)
}

/// Components of the model with their state, and the reason when listing failed. Empty without `components/` (no Python
/// is started then).
pub fn list_or_error(python: &Path, dir: &Path) -> (Vec<Value>, Option<String>) {
    if !dir.join("components").exists() {
        return (Vec::new(), None);
    }
    match soma(python, dir, &["list"]) {
        Ok(d) => (
            d["components"].as_array().cloned().unwrap_or_default(),
            None,
        ),
        Err(e) => {
            eprintln!("[components] {e}");
            (Vec::new(), Some(e))
        }
    }
}

pub fn list_components(python: &Path, dir: &Path) -> Vec<Value> {
    list_or_error(python, dir).0
}

/// A folder that is a SOMA model (it has `.soma/project.json`): Import offers it as a component like a `.soma` file.
pub fn is_model_folder(p: &Path) -> bool {
    p.is_dir() && p.join(".soma/project.json").is_file()
}

fn same(a: &Path, b: &Path) -> bool {
    match (fs::canonicalize(a), fs::canonicalize(b)) {
        (Ok(a), Ok(b)) => a.to_string_lossy().to_lowercase() == b.to_string_lossy().to_lowercase(),
        _ => false,
    }
}

#[derive(Debug, Clone, PartialEq)]
pub enum Insert {
    /// The component was added. `placed`: the entry file it was added to, if the model registers parts with `add_part`.
    Added {
        component: Value,
        placed: Option<String>,
    },
    /// A component of this name exists already: the caller asks about `suggested` and calls again with `name`.
    NameTaken { suggested: String },
}

/// A model file or folder is inserted as a component. `own_zip`: the model file of the open model, which must not go
/// into itself. `copy`: an independent copy instead of a link. `name`: an own name (a second instance).
pub fn insert_model(
    python: &Path,
    dir: &Path,
    file: &Path,
    own_zip: Option<&Path>,
    copy: bool,
    name: Option<&str>,
    backup_dir: &Path,
) -> Result<Insert, String> {
    let shown = file
        .file_name()
        .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
    if own_zip.is_some_and(|z| same(file, z)) || same(file, dir) {
        return Err(format!(
            "{shown} is this model itself, it cannot be inserted into itself."
        ));
    }
    let base_name = if is_model_folder(file) {
        shown.clone()
    } else {
        file.file_stem()
            .map_or_else(String::new, |n| n.to_string_lossy().into_owned())
    };
    let f = file.to_string_lossy();
    let mut args = vec!["add", f.as_ref()];
    if copy {
        args.push("--copy");
    }
    if let Some(n) = name {
        args.extend(["--name", n]);
    }
    match soma(python, dir, &args) {
        Ok(d) => {
            let component = d["component"].clone();
            let placed = place_in_model(dir, &component, backup_dir);
            Ok(Insert::Added { component, placed })
        }
        Err(e) if name.is_none() && e.contains("There is already a component") => {
            // Inserted before: a second component from the same model needs its own name
            let taken: Vec<String> = list_components(python, dir)
                .iter()
                .filter_map(|c| c["name"].as_str().map(str::to_lowercase))
                .collect();
            let mut i = 2;
            while taken.contains(&format!("{base_name} {i}").to_lowercase()) {
                i += 1;
            }
            Ok(Insert::NameTaken {
                suggested: format!("{base_name} {i}"),
            })
        }
        Err(e) => Err(e),
    }
}

static ADD_PART: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"\badd_part\s*\(").expect("ADD_PART"));
static IMPORTS_COMPONENT: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"\bimport\b[^\n]*\bcomponent\b").expect("IMPORTS_COMPONENT"));

/// Adds the component to the end of the entry file, so it shows up right away. Only for models that register parts with
/// `add_part` (plain CadQuery scripts would lose their `show_object` parts). Returns the file, or `None` if left alone.
fn place_in_model(dir: &Path, comp: &Value, backup_dir: &Path) -> Option<String> {
    let entry = fs::read_to_string(dir.join(".soma/project.json"))
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
        .and_then(|v| {
            v["entry"]
                .as_str()
                .filter(|e| !e.is_empty())
                .map(String::from)
        })
        .unwrap_or_else(|| "model.py".into());
    // project.json can be edited by the agent: the entry file must lie inside the model
    let file = resolve_inside(dir, &entry).ok()?;
    let text = fs::read_to_string(&file).ok()?;
    if !ADD_PART.is_match(&text) {
        return None;
    }
    let name = serde_json::to_string(comp["name"].as_str()?).ok()?;
    let folder = comp["folder"].as_str().unwrap_or("components");
    let mut lines = vec![
        String::new(),
        format!(
            "# Component {name} ({folder}/), inserted in the app. Place it with .loc = cq.Location((x, y, z))"
        ),
    ];
    if !IMPORTS_COMPONENT.is_match(&text) {
        lines.push("from soma import component  # noqa: E402".into());
    }
    lines.push(format!("add_part({name}, component({name}))"));
    lines.push(String::new());
    // The file as it was goes into the app's backups first (a folder of the user has no Git history to go back to)
    let backup = backup_dir
        .join(format!("component-insert-{}", iso_stamp()))
        .join(file.file_name()?);
    fs::create_dir_all(backup.parent()?).ok()?;
    fs::copy(&file, &backup).ok()?;
    fs::write(&file, format!("{}\n{}", text.trim_end(), lines.join("\n"))).ok()?;
    Some(entry)
}

/// What an update would touch: the components to update (`name`, or every out-of-date one) and those among them that
/// were changed in this model (the caller asks before replacing those).
pub fn plan_update(python: &Path, dir: &Path, name: Option<&str>) -> (Vec<String>, Vec<String>) {
    let all = list_components(python, dir);
    let todo: Vec<&Value> = all
        .iter()
        .filter(|c| match name {
            Some(n) => c["name"] == n,
            None => c["state"] == "outdated",
        })
        .collect();
    let names = |only_changed: bool| {
        todo.iter()
            .filter(|c| !only_changed || c["changed"] == true)
            .filter_map(|c| c["name"].as_str().map(String::from))
            .collect()
    };
    (names(false), names(true))
}

/// Updates the given components from their originals. `force` replaces a component changed in this model (the changed
/// copy goes into `.soma/component-backups/`). Stops at the first failure and says which were done.
pub fn update_components(
    python: &Path,
    dir: &Path,
    names: &[String],
    force: bool,
) -> Result<Vec<String>, (String, Vec<String>)> {
    let mut updated = Vec::new();
    for n in names {
        let mut args = vec!["update", n.as_str()];
        if force {
            args.push("--force");
        }
        soma(python, dir, &args).map_err(|e| (e, updated.clone()))?;
        updated.push(n.clone());
    }
    Ok(updated)
}

/// Where the original of a component is, to open it ("Open the original"): a `.soma` file or a model folder.
pub fn component_source(python: &Path, dir: &Path, name: &str) -> Result<(PathBuf, bool), String> {
    let list = list_components(python, dir);
    let Some(c) = list.iter().find(|c| c["name"] == name) else {
        return Err(format!(
            "There is no component \u{201c}{name}\u{201d} in this model."
        ));
    };
    let Some(src) = c["source"].as_str().filter(|s| !s.is_empty()) else {
        return Err(format!(
            "\u{201c}{name}\u{201d} does not know its original (it was copied in by hand)."
        ));
    };
    match fs::metadata(src) {
        Ok(m) => Ok((PathBuf::from(src), m.is_dir())),
        Err(_) => Err(format!(
            "The original of \u{201c}{name}\u{201d} is not found: {src}"
        )),
    }
}

/// The original was not found (moved, another computer): the person picked it, the component is linked to it again. Its
/// files stay; the state then shows whether an update is due.
pub fn relink_component(
    python: &Path,
    dir: &Path,
    name: &str,
    file: &Path,
) -> Result<Value, String> {
    Ok(soma(python, dir, &["relink", name, &file.to_string_lossy()])?["component"].clone())
}

/// Turns a linked component into an independent copy (the caller asked first).
pub fn unlink_component(python: &Path, dir: &Path, name: &str) -> Result<(), String> {
    soma(python, dir, &["unlink", name]).map(|_| ())
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    /// A fake `python -m soma component ...`: answers from the script, and records what it was asked.
    fn fake(dir: &Path, body: &str) -> PathBuf {
        let p = dir.join("fakepy");
        fs::write(
            &p,
            format!(
                "#!/bin/sh\necho \"$@\" >> \"{}/asked.txt\"\n{body}\n",
                dir.display()
            ),
        )
        .unwrap();
        fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    const LIST: &str = r#"echo 'noise before'; echo '{"status":"ok","components":[{"name":"Bolt","state":"outdated","changed":true,"source":"/x/bolt.soma"},{"name":"Nut","state":"current","changed":false},{"name":"Washer","state":"outdated","changed":false}]}'"#;

    #[test]
    fn lists_with_state_and_reports_a_failure() {
        let d = tempfile::tempdir().unwrap();
        let model = d.path().join("m");
        fs::create_dir_all(&model).unwrap();
        let py = fake(d.path(), LIST);
        // without components/ no Python starts
        assert_eq!(list_or_error(&py, &model), (vec![], None));
        assert!(!d.path().join("asked.txt").exists());
        fs::create_dir_all(model.join("components")).unwrap();
        let (list, err) = list_or_error(&py, &model);
        assert_eq!((list.len(), err), (3, None));
        assert!(
            fs::read_to_string(d.path().join("asked.txt"))
                .unwrap()
                .contains("-m soma component list --json --project")
        );
        let bad = fake(
            d.path(),
            r#"echo '{"status":"error","error":"components.json is broken"}'"#,
        );
        assert_eq!(
            list_or_error(&bad, &model).1.as_deref(),
            Some("components.json is broken")
        );
        let dead = fake(d.path(), "echo oops >&2; exit 1");
        assert_eq!(list_or_error(&dead, &model).1.as_deref(), Some("oops"));
    }

    #[test]
    fn an_update_asks_only_for_the_components_changed_here() {
        let d = tempfile::tempdir().unwrap();
        let model = d.path().join("m");
        fs::create_dir_all(model.join("components")).unwrap();
        let py = fake(d.path(), LIST);
        assert_eq!(
            plan_update(&py, &model, None),
            (
                vec!["Bolt".to_string(), "Washer".to_string()],
                vec!["Bolt".to_string()]
            )
        );
        assert_eq!(
            plan_update(&py, &model, Some("Nut")),
            (vec!["Nut".to_string()], vec![])
        );
        assert_eq!(plan_update(&py, &model, Some("Nope")), (vec![], vec![]));
        let ok = fake(d.path(), r#"echo '{"status":"ok"}'"#);
        assert_eq!(
            update_components(&ok, &model, &["Bolt".into(), "Washer".into()], true).unwrap(),
            ["Bolt", "Washer"]
        );
        assert!(
            fs::read_to_string(d.path().join("asked.txt"))
                .unwrap()
                .contains("update Bolt --force")
        );
        let fail = fake(
            d.path(),
            r#"if [ "$5" = Washer ]; then echo '{"status":"error","error":"gone"}'; else echo '{"status":"ok"}'; fi"#,
        );
        let (e, done) = update_components(
            &fail,
            &model,
            &["Bolt".into(), "Washer".into(), "Nut".into()],
            false,
        )
        .unwrap_err();
        assert_eq!((e.as_str(), done), ("gone", vec!["Bolt".to_string()]));
    }

    #[test]
    fn inserting_places_the_component_and_backs_up_the_entry_file() {
        let d = tempfile::tempdir().unwrap();
        let (model, backups) = (d.path().join("m"), d.path().join("backups"));
        fs::create_dir_all(model.join(".soma")).unwrap();
        fs::write(
            model.join("model.py"),
            "from soma import add_part\nadd_part('Box', box)\n",
        )
        .unwrap();
        fs::write(model.join(".soma/project.json"), r#"{"entry":"model.py"}"#).unwrap();
        let src = d.path().join("bolt.soma");
        fs::write(&src, "zip").unwrap();
        let py = fake(
            d.path(),
            r#"echo '{"status":"ok","component":{"name":"bolt","folder":"components/bolt"}}'"#,
        );
        let r = insert_model(&py, &model, &src, None, false, None, &backups).unwrap();
        assert!(matches!(&r, Insert::Added { placed: Some(p), .. } if p == "model.py"));
        let text = fs::read_to_string(model.join("model.py")).unwrap();
        assert!(text.ends_with("from soma import component  # noqa: E402\nadd_part(\"bolt\", component(\"bolt\"))\n"), "{text}");
        let saved: Vec<_> = fs::read_dir(&backups).unwrap().flatten().collect();
        assert_eq!(saved.len(), 1, "the file as it was is backed up first");
        assert!(
            fs::read_to_string(saved[0].path().join("model.py"))
                .unwrap()
                .ends_with("add_part('Box', box)\n")
        );
        // a plain CadQuery script is left alone
        fs::write(model.join("model.py"), "show_object(box)\n").unwrap();
        assert!(matches!(
            insert_model(&py, &model, &src, None, true, None, &backups).unwrap(),
            Insert::Added { placed: None, .. }
        ));
        assert!(
            fs::read_to_string(d.path().join("asked.txt"))
                .unwrap()
                .contains("add ")
        );
        assert_eq!(
            fs::read_to_string(model.join("model.py")).unwrap(),
            "show_object(box)\n"
        );
        // a model cannot go into itself
        assert!(
            insert_model(&py, &model, &model, None, false, None, &backups)
                .unwrap_err()
                .contains("cannot be inserted into itself")
        );
        assert!(insert_model(&py, &model, &src, Some(&src), false, None, &backups).is_err());
    }

    #[test]
    fn a_second_instance_needs_its_own_name() {
        let d = tempfile::tempdir().unwrap();
        let (model, backups) = (d.path().join("m"), d.path().join("backups"));
        fs::create_dir_all(model.join("components")).unwrap();
        let src = d.path().join("Bolt.soma");
        fs::write(&src, "zip").unwrap();
        let py = fake(
            d.path(),
            r#"case "$*" in *"component add"*) echo '{"status":"error","error":"There is already a component named Bolt."}';; *) echo '{"status":"ok","components":[{"name":"Bolt"},{"name":"bolt 2"}]}';; esac"#,
        );
        assert_eq!(
            insert_model(&py, &model, &src, None, false, None, &backups).unwrap(),
            Insert::NameTaken {
                suggested: "Bolt 3".into()
            }
        );
    }

    #[test]
    fn source_relink_and_unlink() {
        let d = tempfile::tempdir().unwrap();
        let model = d.path().join("m");
        fs::create_dir_all(model.join("components")).unwrap();
        let existing = d.path().join("there.soma");
        fs::write(&existing, "x").unwrap();
        let py = fake(
            d.path(),
            &format!(
                r#"echo '{{"status":"ok","component":{{"name":"x"}},"components":[{{"name":"A","source":"{}"}},{{"name":"B","source":"/gone/b.soma"}},{{"name":"C"}}]}}'"#,
                existing.display()
            ),
        );
        assert_eq!(
            component_source(&py, &model, "A").unwrap(),
            (existing, false)
        );
        assert!(
            component_source(&py, &model, "B")
                .unwrap_err()
                .starts_with("The original of \u{201c}B\u{201d} is not found")
        );
        assert!(
            component_source(&py, &model, "C")
                .unwrap_err()
                .contains("does not know its original")
        );
        assert!(
            component_source(&py, &model, "Z")
                .unwrap_err()
                .contains("There is no component")
        );
        assert_eq!(
            relink_component(&py, &model, "B", Path::new("/new/b.soma")).unwrap()["name"],
            "x"
        );
        assert!(unlink_component(&py, &model, "A").is_ok());
        let asked = fs::read_to_string(d.path().join("asked.txt")).unwrap();
        assert!(asked.contains("relink B /new/b.soma") && asked.contains("unlink A"));
        assert!(is_model_folder(&model) == false);
    }
}
