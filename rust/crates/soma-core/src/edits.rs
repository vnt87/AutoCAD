//! Edits by hand (ROADMAP-2.0 Stage 7): what the person drew on a face in the 3D view, in `edits.json`. `soma build` applies them after
//! model.py (`python/soma/edits.py`, where the format is described) and says in build.json what became of each. A new edit is checked
//! on the real shape by `soma edits add`; the list is read, switched off and shortened here. No counterpart in the Electron app.

use crate::build::{SomaRun, run_soma};
use serde_json::{Value, json};
use std::fs;
use std::path::Path;
use std::time::Duration;

pub const FILE: &str = "edits.json";
const DRAFT: &str = ".soma/edit-draft.json";
/// The model runs once for it, as in a build.
const TIMEOUT: Duration = Duration::from_secs(600);

fn load(dir: &Path) -> Result<Value, String> {
    let f = dir.join(FILE);
    if !f.exists() {
        return Ok(json!({"version": 1, "edits": []}));
    }
    let v: Value = fs::read_to_string(&f)
        .map_err(|e| e.to_string())
        .and_then(|t| {
            serde_json::from_str(t.trim_start_matches('\u{feff}')).map_err(|e| e.to_string())
        })
        .map_err(|e| format!("{FILE} cannot be read ({e})."))?;
    if !v["edits"].is_array() {
        return Err(format!("{FILE} cannot be read (it has no list \"edits\")."));
    }
    Ok(v)
}

fn save(dir: &Path, v: &Value) -> Result<(), String> {
    let text = serde_json::to_string_pretty(v).map_err(|e| e.to_string())?;
    crate::fsutil::write_atomic(&dir.join(FILE), &(text + "\n")).map_err(|e| e.to_string())
}

/// The edits for the list in the viewer: `{id, part, what, depth, off, ok, message}`. What became of them comes from the last build.
pub fn list(dir: &Path) -> Result<Vec<Value>, String> {
    let file = load(dir)?;
    let edits = file["edits"].as_array().cloned().unwrap_or_default();
    if edits.is_empty() {
        return Ok(vec![]);
    }
    let build: Value = fs::read_to_string(dir.join(".soma/build.json"))
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or(Value::Null);
    let done = build["edits"].as_array().cloned().unwrap_or_default();
    Ok(edits
        .iter()
        .filter(|e| e["id"].is_u64())
        .map(|e| {
            let r = done.iter().find(|r| r["id"] == e["id"]);
            json!({
                "id": e["id"], "part": e["part"], "what": e["what"], "depth": e["depth"], "off": e["off"] == true,
                "ok": r.is_none_or(|r| r["ok"] == true || r["off"] == true),
                "message": r.map_or(Value::Null, |r| r["message"].clone()),
            })
        })
        .collect())
}

/// Switches an edit off or on again. It stays in the file.
pub fn set_off(dir: &Path, id: u64, off: bool) -> Result<(), String> {
    let mut file = load(dir)?;
    let edits = file["edits"].as_array_mut().expect("checked in load");
    let Some(e) = edits
        .iter_mut()
        .find(|e| e["id"] == id)
        .and_then(Value::as_object_mut)
    else {
        return Err(format!("There is no edit {id}."));
    };
    if off {
        e.insert("off".into(), json!(true));
    } else {
        e.shift_remove("off");
    }
    save(dir, &file)
}

pub fn remove(dir: &Path, id: u64) -> Result<(), String> {
    let mut file = load(dir)?;
    let edits = file["edits"].as_array_mut().expect("checked in load");
    let n = edits.len();
    edits.retain(|e| e["id"] != id);
    if edits.len() == n {
        return Err(format!("There is no edit {id}."));
    }
    save(dir, &file)
}

/// Checks what was drawn on the model as it is now and adds it (blocking, as long as the model runs). An error is for the person:
/// nothing was written then.
pub fn add(python: &Path, dir: &Path, draft: &Value) -> Result<(), String> {
    let f = dir.join(DRAFT);
    fs::create_dir_all(dir.join(".soma")).map_err(|e| e.to_string())?;
    fs::write(&f, draft.to_string()).map_err(|e| e.to_string())?;
    let project = dir.to_string_lossy();
    let r: SomaRun = run_soma(
        python,
        &["edits", "add", DRAFT, "--json", "--project", &project],
        dir,
        TIMEOUT,
    );
    let _ = fs::remove_file(&f);
    if r.out.lines().any(|l| l.starts_with("{\"id\"")) {
        return Ok(());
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

#[cfg(test)]
mod tests {
    use super::*;

    fn model() -> tempfile::TempDir {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir_all(d.path().join(".soma")).unwrap();
        fs::write(
            d.path().join(FILE),
            r#"{"version":1,"edits":[{"id":1,"part":"Body","what":"cut","depth":5,"shapes":[]},{"id":3,"part":"Lid","what":"cut","depth":null}]}"#,
        )
        .unwrap();
        d
    }

    #[test]
    fn the_list_says_what_the_last_build_did() {
        let d = model();
        fs::write(
            d.path().join(".soma/build.json"),
            r#"{"edits":[{"id":1,"ok":true,"off":false,"message":null},{"id":3,"ok":false,"off":false,"message":"the face is gone"}]}"#,
        )
        .unwrap();
        let l = list(d.path()).unwrap();
        assert_eq!(
            (l[0]["ok"].clone(), l[0]["depth"].clone()),
            (json!(true), json!(5))
        );
        assert_eq!(
            (l[1]["ok"].clone(), l[1]["message"].clone()),
            (json!(false), json!("the face is gone"))
        );
        assert!(
            list(tempfile::tempdir().unwrap().path())
                .unwrap()
                .is_empty()
        );
    }

    #[test]
    fn off_and_remove_keep_the_rest() {
        let d = model();
        set_off(d.path(), 3, true).unwrap();
        assert_eq!(list(d.path()).unwrap()[1]["off"], json!(true));
        set_off(d.path(), 3, false).unwrap();
        assert!(
            !fs::read_to_string(d.path().join(FILE))
                .unwrap()
                .contains("off")
        );
        remove(d.path(), 1).unwrap();
        let l = list(d.path()).unwrap();
        assert_eq!((l.len(), l[0]["id"].clone()), (1, json!(3)));
        assert!(remove(d.path(), 1).is_err() && set_off(d.path(), 9, true).is_err());
    }

    #[test]
    fn a_broken_file_is_never_replaced() {
        let d = model();
        fs::write(d.path().join(FILE), "{ oops").unwrap();
        assert!(list(d.path()).is_err() && remove(d.path(), 1).is_err());
        assert_eq!(fs::read_to_string(d.path().join(FILE)).unwrap(), "{ oops");
    }
}
