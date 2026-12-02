//! Saving and opening model files (`app/src/main/projects.ts`, E21, E79). A model file (`.soma`) is a ZIP of the working
//! folder. Nothing is replaced unasked: this module returns what has to be asked (`SaveCheck`, `OpenPlan`) and does the
//! step the person chose. A replaced file or working folder is backed up first.

use crate::fsutil::{iso_now, iso_stamp};
use crate::git::GitRepo;
use crate::openlock::OpenLock;
use crate::workspace::{Workspace, is_project_id};
use crate::zipio::{ZIP_INFO_PATH, ZipInfo, extract_zip, read_zip_texts, save_project_zip};
use serde_json::{Map, Value, json};
use std::fs;
use std::path::{Path, PathBuf};

pub const MODEL_EXT: &str = ".soma";

pub fn is_model_file(p: &str) -> bool {
    p.to_lowercase().ends_with(MODEL_EXT)
}

/// A path with `.soma`: `x` and `x.zip` become `x.soma`.
pub fn model_path(p: &str) -> String {
    if is_model_file(p) {
        return p.to_string();
    }
    let base = if p.to_lowercase().ends_with(".zip") {
        &p[..p.len() - 4]
    } else {
        p
    };
    format!("{base}{MODEL_EXT}")
}

/// A file name for a model name: no characters the systems forbid.
pub fn safe_file_name(name: &str) -> String {
    let cleaned: String = name
        .chars()
        .map(|c| {
            if matches!(c, '\\' | '/' | ':' | '*' | '?' | '"' | '<' | '>' | '|')
                || (c as u32) < 0x20
            {
                '_'
            } else {
                c
            }
        })
        .collect();
    let t = cleaned.trim().trim_end_matches('.').to_string();
    if t.is_empty() {
        "Model".into()
    } else {
        t.chars().take(100).collect()
    }
}

/// The marker the app put into a model file when saving. `Err`: unreadable; `Ok(None)`: an older file without one.
pub fn zip_info_of(zip: &Path) -> Result<Option<ZipInfo>, String> {
    let texts = read_zip_texts(zip, &[ZIP_INFO_PATH]).map_err(|e| e.to_string())?;
    Ok(texts[0]
        .1
        .as_ref()
        .and_then(|t| serde_json::from_str(t).ok()))
}

/// Size and time of a file, to notice that someone else wrote it in the meantime.
pub fn file_stamp(p: &Path) -> Option<String> {
    let m = fs::metadata(p).ok()?;
    let t = m
        .modified()
        .ok()?
        .duration_since(std::time::UNIX_EPOCH)
        .ok()?
        .as_millis();
    Some(format!("{}:{t}", m.len()))
}

// ---- saving ----------------------------------------------------------------------------------

#[derive(Debug, Clone, PartialEq)]
pub enum SaveCheck {
    /// The target is free, or is the file this computer saved or loaded and nobody changed it.
    Clear,
    /// The file is there and differs from what this computer knows: ask before replacing it.
    Confirm {
        unreadable: bool,
        message: String,
        detail: String,
    },
}

/// Is it safe to replace `zip_path` with the model `id`? A file saved elsewhere since this computer saved or loaded it
/// (network folder, another computer) is never replaced unasked, nor is one that cannot be read right now (a share that
/// drops out, a file still syncing).
pub fn check_save_target(ws: &Workspace, id: &str, zip_path: &Path) -> SaveCheck {
    if !zip_path.exists() {
        return SaveCheck::Clear;
    }
    let name = zip_path
        .file_name()
        .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
    let known_head = ws
        .get_app_state(id)
        .get("savedHead")
        .and_then(Value::as_str)
        .map(String::from);
    match zip_info_of(zip_path) {
        Err(e) => SaveCheck::Confirm {
            unreadable: true,
            message: format!(
                "{name} cannot be read right now, so SOMA cannot check whether it was saved elsewhere. Replace it with your version?"
            ),
            detail: format!("{}\nReason: {e}", zip_path.display()),
        },
        Ok(Some(other)) if other.id != id || other.head != known_head => SaveCheck::Confirm {
            unreadable: false,
            message: format!(
                "{name} was saved elsewhere since you opened or saved it here (another computer?). Replace it with your version?"
            ),
            detail: format!(
                "{}\nThe other version was saved {}.",
                zip_path.display(),
                other.saved_at
            ),
        },
        _ => SaveCheck::Clear,
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct SaveResult {
    pub snapshot: Option<String>,
    pub files: usize,
    pub bytes: u64,
    pub warnings: Vec<String>,
}

/// Saves the model: a snapshot in the history, the objects packed (E75), then the file. With `replace` an existing file
/// is first copied to the backups. If the file changes while saving, nothing is replaced.
pub fn save_model(
    ws: &Workspace,
    id: &str,
    zip_path: &Path,
    replace: bool,
) -> Result<SaveResult, String> {
    if ws.is_folder_project(id) {
        return Err("This model is a folder: its files are saved in place. Export > Everything as ZIP makes a copy as a file.".into());
    }
    let dir = ws.project_dir(id)?;
    let mut warnings = Vec::new();
    if replace && zip_path.exists() {
        let b = ws.dirs.backups().join(format!("{id}-file-{}", iso_stamp()));
        fs::create_dir_all(&b).map_err(|e| e.to_string())?;
        let to = b.join(zip_path.file_name().unwrap_or_default());
        fs::copy(zip_path, &to).map_err(|e| {
            format!("The file there now could not be backed up, nothing was replaced: {e}")
        })?;
        warnings.push(format!(
            "The version that was in the file is kept as a backup: {}",
            to.display()
        ));
    }
    let seen = file_stamp(zip_path);
    ws.stamp_app_version(id); // which version saved last (E68), in the snapshot too
    let git = GitRepo::new(&dir);
    let mut snapshot = None;
    if git.is_repo() {
        match git.snapshot("Automatic snapshot on save") {
            Ok(s) => snapshot = s,
            Err(e) => warnings.push(format!("Could not add a snapshot to the history: {e}")),
        }
        if let Err(e) = git.pack() {
            warnings.push(format!(
                "Git could not pack the history, the file is larger than necessary: {e}"
            ));
        }
    } else {
        warnings.push("No Git history: no snapshot was created.".into());
    }
    let head = git.head();
    let name = ws
        .read_project_json(id)
        .and_then(|p| p["name"].as_str().map(String::from))
        .unwrap_or_else(|| id.to_string());
    let info = ZipInfo {
        saved_at: iso_now(),
        head: head.clone(),
        id: id.to_string(),
        name,
        dirty: None,
    };
    if seen.is_some() && file_stamp(zip_path) != seen {
        return Err(format!(
            "{} was changed by someone else while saving. Nothing was replaced: save again to compare.",
            zip_path
                .file_name()
                .map_or_else(String::new, |n| n.to_string_lossy().into_owned())
        ));
    }
    let (files, bytes) =
        save_project_zip(&dir, zip_path, &info, true).map_err(|e| format!("Saving failed: {e}"))?;
    let mut patch = Map::new();
    patch.insert("zipPath".into(), json!(zip_path.to_string_lossy()));
    patch.insert("savedHead".into(), json!(head));
    patch.insert("savedAt".into(), json!(now_ms()));
    ws.patch_app_state(id, &patch);
    Ok(SaveResult {
        snapshot,
        files,
        bytes,
        warnings,
    })
}

fn now_ms() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0, |d| d.as_millis() as u64)
}

// ---- exporting -------------------------------------------------------------------------------

/// Exports the whole model as a ZIP (E79), for someone without SOMA: the same content as the `.soma` file (code,
/// results, history). Unlike saving: no snapshot, and the model file is not touched. Changes since the last commit are
/// only in as files; the marker says so (`dirty`). SOMA opens the ZIP like a `.soma`.
pub fn export_zip(ws: &Workspace, id: &str, dest: &Path) -> Result<(usize, u64), String> {
    let known = ws
        .get_app_state(id)
        .get("zipPath")
        .and_then(Value::as_str)
        .map(PathBuf::from);
    if known.as_deref().is_some_and(|k| k == dest) {
        return Err("This is the model\u{2019}s own file. Choose another name for the ZIP.".into());
    }
    let dir = ws.project_dir(id)?;
    let folder = ws.is_folder_project(id);
    let git = GitRepo::new(&dir);
    let mut dirty = false;
    // A folder's own repository does not go along and is not repacked
    if !folder && git.is_repo() {
        let _ = git.pack(); // only larger without
        dirty = git.status().dirty;
    }
    let name = ws
        .read_project_json(id)
        .and_then(|p| p["name"].as_str().map(String::from))
        .unwrap_or_else(|| id.to_string());
    let info = ZipInfo {
        saved_at: iso_now(),
        head: if folder { None } else { git.head() },
        id: id.to_string(),
        name,
        dirty: dirty.then_some(true),
    };
    save_project_zip(&dir, dest, &info, !folder).map_err(|e| format!("Export failed: {e}"))
}

/// Copies the main output (the STEP file of the last build) to `dest`. Nothing is replaced unasked: the caller has
/// asked for an existing `dest` before (`replace`).
pub fn export_main_output(
    ws: &Workspace,
    id: &str,
    dest: &Path,
    replace: bool,
) -> Result<PathBuf, String> {
    let dir = ws.project_dir(id)?;
    let rel = ws
        .read_project_json(id)
        .and_then(|p| p["main_output"].as_str().map(String::from))
        .unwrap_or_else(|| "output/model.step".into());
    let src = crate::paths::resolve_inside(&dir, &rel)?;
    if !src.is_file() {
        return Err(format!("{rel} does not exist yet. Build the model first."));
    }
    if dest.exists() && !replace {
        return Err(format!("{} already exists.", dest.display()));
    }
    fs::copy(&src, dest).map_err(|e| format!("Export failed: {e}"))?;
    Ok(dest.to_path_buf())
}

// ---- opening ---------------------------------------------------------------------------------

#[derive(Debug, Clone, PartialEq)]
pub enum OpenPlan {
    /// Unpacked as a new working folder; open it.
    Opened { id: String },
    /// The working folder holds the same version: nothing to decide.
    Identical { id: String },
    /// The model is open in another window of SOMA.
    OpenElsewhere,
    /// The file is a copy of a model the person opened as a folder: SOMA never replaces a folder with a file.
    FolderCopy { id: String, folder: PathBuf },
    /// The working folder and the file differ: ask "Keep current work" or "Load file".
    Differs {
        id: String,
        why: String,
        info_head: Option<String>,
    },
}

fn texts_of(zip: &Path) -> Result<(Option<String>, Option<ZipInfo>), String> {
    let t = read_zip_texts(zip, &[".soma/project.json", ZIP_INFO_PATH])
        .map_err(|e| format!("Cannot read the file (not a .soma or ZIP file?): {e}"))?;
    let id = t[0]
        .1
        .as_ref()
        .and_then(|j| serde_json::from_str::<Value>(j).ok())
        .and_then(|v| v["id"].as_str().map(String::from));
    let info = t[1]
        .1
        .as_ref()
        .and_then(|j| serde_json::from_str::<ZipInfo>(j).ok());
    Ok((id, info))
}

/// Looks at a model file and the working folder and says what to do. Unpacks it when there is no working folder yet.
pub fn plan_open(ws: &Workspace, lock: &OpenLock, zip: &Path) -> Result<OpenPlan, String> {
    let (id, info) = texts_of(zip)?;
    let Some(id) = id.filter(|i| is_project_id(i)) else {
        return Err("This is not a SOMA file (.soma/project.json is missing or invalid).".into());
    };
    // Open in another SOMA window: nothing here may compare, replace or back up its working folder
    if lock.open_elsewhere(&id).is_some() {
        return Ok(OpenPlan::OpenElsewhere);
    }
    let remember = |info: &Option<ZipInfo>| {
        let mut p = Map::new();
        p.insert("zipPath".into(), json!(zip.to_string_lossy()));
        p.insert(
            "savedHead".into(),
            json!(info.as_ref().and_then(|i| i.head.clone())),
        );
        p.insert("savedAt".into(), json!(now_ms()));
        ws.patch_app_state(&id, &p);
    };
    let dir = ws.project_dir(&id)?;
    if let Some(folder) = ws.folder_of(&id) {
        return Ok(OpenPlan::FolderCopy { id, folder });
    }
    if !dir.exists() {
        ws.extract_project(zip, &id)
            .map_err(|e| format!("Unpacking failed: {e}"))?;
        remember(&info);
        return Ok(OpenPlan::Opened { id });
    }
    // The working folder exists: compare
    let git = GitRepo::new(&dir);
    let ws_head = if git.is_repo() { git.head() } else { None };
    let dirty = ws_head.is_some() && git.status().dirty;
    let info_head = info.as_ref().and_then(|i| i.head.clone());
    let info_dirty = info.as_ref().and_then(|i| i.dirty).unwrap_or(false);
    // The same: nothing to decide. An export with changes since the commit never is
    if info_head.is_some() && info_head == ws_head && !dirty && !info_dirty {
        remember(&info);
        return Ok(OpenPlan::Identical { id });
    }
    let why = if dirty {
        "The working folder has unsaved changes."
    } else if info_dirty {
        "The file has changes that are not in its history."
    } else if matches!((&info_head, &ws_head), (Some(i), Some(w)) if git.is_ancestor(i, w)) {
        "The working folder is newer than the file."
    } else if matches!((&info_head, &ws_head), (Some(i), Some(w)) if git.is_ancestor(w, i)) {
        "The file is newer than the working folder."
    } else {
        "The working folder and the file have different versions."
    };
    Ok(OpenPlan::Differs {
        id,
        why: why.into(),
        info_head,
    })
}

/// "Keep current work": the model opens as it is; the file counts as seen.
pub fn keep_current(ws: &Workspace, id: &str, zip: &Path, info_head: Option<&str>) {
    let mut p = Map::new();
    p.insert("zipPath".into(), json!(zip.to_string_lossy()));
    p.insert("seenHead".into(), json!(info_head));
    ws.patch_app_state(id, &p);
}

/// "Load file": the working folder is backed up (nothing is deleted), the file is unpacked in its place, and SOMA AI
/// starts a new conversation (the last one is about the state that was just backed up).
pub fn load_file(ws: &Workspace, id: &str, zip: &Path) -> Result<PathBuf, String> {
    let (_, info) = texts_of(zip)?;
    let backup = ws.backup_workspace(id)?;
    ws.extract_project(zip, id)
        .map_err(|e| format!("Loading the file failed: {e}"))?;
    let mut p = Map::new();
    p.insert("zipPath".into(), json!(zip.to_string_lossy()));
    p.insert(
        "savedHead".into(),
        json!(info.as_ref().and_then(|i| i.head.clone())),
    );
    p.insert("savedAt".into(), json!(now_ms()));
    p.insert("aiFresh".into(), json!(true));
    ws.patch_app_state(id, &p);
    Ok(backup)
}

/// Unpacks nothing; for tests and tools: the id a model file holds.
pub fn model_file_id(zip: &Path) -> Result<String, String> {
    texts_of(zip)?
        .0
        .filter(|i| is_project_id(i))
        .ok_or_else(|| "This is not a SOMA file (.soma/project.json is missing or invalid).".into())
}

#[allow(dead_code)]
fn _extract_is_used(zip: &Path, dest: &Path) -> Result<usize, String> {
    extract_zip(zip, dest).map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::paths::AppDirs;
    use crate::workspace::InitialSkills;

    fn setup() -> (tempfile::TempDir, Workspace, OpenLock, String, PathBuf) {
        let d = tempfile::tempdir().unwrap();
        let template = d.path().join("template");
        fs::create_dir_all(template.join(".soma")).unwrap();
        fs::write(template.join("model.py"), "print(1)\n").unwrap();
        let ws = Workspace::new(AppDirs::new(d.path().join("data")), "1.1.0");
        let (id, dir) = ws
            .create_project(
                &template,
                "Bracket",
                |_, _| Ok(()),
                |_, _| InitialSkills::default(),
                |_| {},
                |_| {},
            )
            .unwrap();
        let lock = OpenLock::new(ws.dirs.open_models(), std::process::id());
        (d, ws, lock, id, dir)
    }

    #[test]
    fn names() {
        assert_eq!(model_path("x"), "x.soma");
        assert_eq!(model_path("x.ZIP"), "x.soma");
        assert_eq!(model_path("x.soma"), "x.soma");
        assert_eq!(safe_file_name("a/b: c?."), "a_b_ c_");
        assert_eq!(safe_file_name("  "), "Model");
    }

    #[test]
    fn save_then_open_elsewhere_round_trip() {
        let (d, ws, lock, id, dir) = setup();
        fs::write(dir.join("model.py"), "print(2)\n").unwrap();
        let zip = d.path().join("out/Bracket.soma");
        fs::create_dir_all(zip.parent().unwrap()).unwrap();
        assert_eq!(check_save_target(&ws, &id, &zip), SaveCheck::Clear);
        let r = save_model(&ws, &id, &zip, false).unwrap();
        assert!(r.snapshot.is_some() && r.files > 3 && r.bytes > 0);
        assert!(
            ws.get_app_state(&id)["zipPath"]
                .as_str()
                .unwrap()
                .ends_with("Bracket.soma")
        );
        assert_eq!(
            check_save_target(&ws, &id, &zip),
            SaveCheck::Clear,
            "the file this computer saved"
        );
        assert_eq!(model_file_id(&zip).unwrap(), id);
        // Opening the same file: identical, nothing to decide
        assert_eq!(
            plan_open(&ws, &lock, &zip).unwrap(),
            OpenPlan::Identical { id: id.clone() }
        );
        // another computer: no working folder at all
        let other = Workspace::new(AppDirs::new(d.path().join("other")), "1.1.0");
        let other_lock = OpenLock::new(other.dirs.open_models(), 1);
        assert_eq!(
            plan_open(&other, &other_lock, &zip).unwrap(),
            OpenPlan::Opened { id: id.clone() }
        );
        let opened = other.project_dir(&id).unwrap();
        assert_eq!(
            fs::read_to_string(opened.join("model.py")).unwrap(),
            "print(2)\n"
        );
        assert!(!opened.join(".soma/zip-info.json").exists());
        assert_eq!(
            GitRepo::new(&opened).log(10).len(),
            2,
            "the history travelled with the file"
        );
    }

    #[test]
    fn a_file_saved_elsewhere_is_never_replaced_unasked() {
        let (d, ws, _lock, id, dir) = setup();
        let zip = d.path().join("m.soma");
        save_model(&ws, &id, &zip, false).unwrap();
        // someone else saves a newer version of the same model into the file
        let theirs = Workspace::new(AppDirs::new(d.path().join("theirs")), "1.1.0");
        let their_lock = OpenLock::new(theirs.dirs.open_models(), 1);
        plan_open(&theirs, &their_lock, &zip).unwrap();
        fs::write(
            theirs.project_dir(&id).unwrap().join("model.py"),
            "theirs\n",
        )
        .unwrap();
        save_model(&theirs, &id, &zip, false).unwrap();
        match check_save_target(&ws, &id, &zip) {
            SaveCheck::Confirm {
                unreadable: false,
                message,
                ..
            } => assert!(message.contains("saved elsewhere")),
            other => panic!("{other:?}"),
        }
        // replacing keeps the file there now as a backup
        fs::write(dir.join("model.py"), "mine\n").unwrap();
        let r = save_model(&ws, &id, &zip, true).unwrap();
        assert!(
            r.warnings[0].starts_with("The version that was in the file is kept as a backup: ")
        );
        let backups: Vec<_> = fs::read_dir(ws.dirs.backups()).unwrap().flatten().collect();
        assert_eq!(backups.len(), 1);
        // a file that cannot be read asks too
        fs::write(d.path().join("broken.soma"), "not a zip").unwrap();
        assert!(matches!(
            check_save_target(&ws, &id, &d.path().join("broken.soma")),
            SaveCheck::Confirm {
                unreadable: true,
                ..
            }
        ));
    }

    #[test]
    fn differing_working_folder_asks_and_loading_backs_up() {
        let (d, ws, lock, id, dir) = setup();
        let zip = d.path().join("m.soma");
        save_model(&ws, &id, &zip, false).unwrap();
        fs::write(dir.join("model.py"), "unsaved change\n").unwrap();
        let OpenPlan::Differs { why, info_head, .. } = plan_open(&ws, &lock, &zip).unwrap() else {
            panic!("must differ")
        };
        assert_eq!(why, "The working folder has unsaved changes.");
        keep_current(&ws, &id, &zip, info_head.as_deref());
        assert_eq!(
            ws.get_app_state(&id)["seenHead"].as_str(),
            info_head.as_deref()
        );
        assert_eq!(
            fs::read_to_string(dir.join("model.py")).unwrap(),
            "unsaved change\n"
        );
        // load the file: the working folder goes into the backups, nothing is deleted
        let backup = load_file(&ws, &id, &zip).unwrap();
        assert_eq!(
            fs::read_to_string(backup.join("model.py")).unwrap(),
            "unsaved change\n"
        );
        assert_eq!(
            fs::read_to_string(dir.join("model.py")).unwrap(),
            "print(1)\n"
        );
        assert_eq!(ws.get_app_state(&id)["aiFresh"], true);
    }

    #[test]
    fn refusals() {
        let (d, ws, lock, id, _dir) = setup();
        fs::write(d.path().join("x.soma"), "junk").unwrap();
        assert!(
            plan_open(&ws, &lock, &d.path().join("x.soma"))
                .unwrap_err()
                .starts_with("Cannot read the file")
        );
        let zip = d.path().join("m.soma");
        save_model(&ws, &id, &zip, false).unwrap();
        // open in another window
        let other = OpenLock::new(ws.dirs.open_models(), 1);
        other.mark_open(&id);
        if cfg!(unix) {
            assert_eq!(
                plan_open(&ws, &lock, &zip).unwrap(),
                OpenPlan::OpenElsewhere
            );
        }
        // a folder model is never replaced by a file
        let (id2, _) = (uuid::Uuid::new_v4().to_string(), ());
        let folder = d.path().join("mine");
        fs::create_dir_all(&folder).unwrap();
        ws.register_folder(&id2, &folder).unwrap();
        assert!(
            save_model(&ws, &id2, &zip, false)
                .unwrap_err()
                .contains("This model is a folder")
        );
    }

    #[test]
    fn exports() {
        let (d, ws, lock, id, dir) = setup();
        fs::write(dir.join("model.py"), "unsaved\n").unwrap();
        let zip = d.path().join("copy.zip");
        let (files, _) = export_zip(&ws, &id, &zip).unwrap();
        assert!(files > 3);
        let info = zip_info_of(&zip).unwrap().unwrap();
        assert_eq!(
            (info.id.as_str(), info.dirty),
            (id.as_str(), Some(true)),
            "changes since the last commit are marked"
        );
        assert!(
            ws.get_app_state(&id).get("zipPath").is_none(),
            "exporting does not make it the model file"
        );
        // the ZIP opens like a .soma, on another computer
        let other = Workspace::new(AppDirs::new(d.path().join("other")), "1.1.0");
        let other_lock = OpenLock::new(other.dirs.open_models(), 1);
        assert_eq!(
            plan_open(&other, &other_lock, &zip).unwrap(),
            OpenPlan::Opened { id: id.clone() }
        );
        let _ = lock;
        // the model's own file is refused
        let own = d.path().join("own.soma");
        save_model(&ws, &id, &own, false).unwrap();
        assert!(export_zip(&ws, &id, &own).unwrap_err().contains("own file"));
        // the STEP file
        let step = d.path().join("out.step");
        assert!(
            export_main_output(&ws, &id, &step, false)
                .unwrap_err()
                .contains("does not exist yet")
        );
        fs::create_dir_all(dir.join("output")).unwrap();
        fs::write(dir.join("output/model.step"), "STEP").unwrap();
        export_main_output(&ws, &id, &step, false).unwrap();
        assert_eq!(fs::read_to_string(&step).unwrap(), "STEP");
        assert!(
            export_main_output(&ws, &id, &step, false)
                .unwrap_err()
                .contains("already exists")
        );
        assert!(export_main_output(&ws, &id, &step, true).is_ok());
    }
}
