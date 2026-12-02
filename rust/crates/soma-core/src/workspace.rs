//! Workspaces: the projects in the app data and the folders the user opened (`app/src/main/workspace.ts`).
//!
//! `project.json` and the app's copy of the state stay `serde_json` maps so fields this version does not know (a newer
//! app wrote them) survive a rewrite, like the original's object spread.

use crate::fsutil::{iso_now, iso_stamp, write_atomic};
use crate::git::GitRepo;
use crate::paths::AppDirs;
use crate::zipio::extract_zip;
use serde_json::{Map, Value, json};
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::thread::sleep;
use std::time::Duration;

pub const API_VERSION: i64 = 1;
pub const SKILLS_DIR: &str = ".soma/skills";

/// Skill ids up to 0.5.0 (German, E73) and their English successors (E87).
const OLD_SKILL_IDS: [(&str, &str); 12] = [
    ("3d-druck", "3d-printing"),
    ("analyse", "analysis"),
    ("baugruppen", "assemblies"),
    ("blech", "sheet-metal"),
    ("festigkeit", "strength"),
    ("harz-pulver", "resin-powder"),
    ("konstruktionsablauf", "design-workflow"),
    ("normteile", "standard-parts"),
    ("parametrik", "parametric"),
    ("toleranzen", "tolerances"),
    ("verbindungen", "joints"),
    ("zeichnung", "drawings"),
];

pub fn current_skill_id(id: &str) -> &str {
    OLD_SKILL_IDS
        .iter()
        .find(|(old, _)| *old == id)
        .map_or(id, |(_, new)| new)
}

/// A skill id is the file name without `.md`: lower case, digits and hyphens (it lands in paths and in AGENTS.md).
pub fn is_skill_id(id: &str) -> bool {
    let b = id.as_bytes();
    !b.is_empty()
        && b.len() <= 41
        && (b[0].is_ascii_lowercase() || b[0].is_ascii_digit())
        && b[1..]
            .iter()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || *c == b'-')
}

pub fn is_project_id(id: &str) -> bool {
    let parts: Vec<&str> = id.split('-').collect();
    parts.len() == 5
        && parts.iter().zip([8, 4, 4, 4, 12]).all(|(p, n)| {
            p.len() == n
                && p.bytes()
                    .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
        })
}

fn read_json(file: &Path) -> Option<Value> {
    serde_json::from_str(&fs::read_to_string(file).ok()?).ok()
}

/// Atomic: a crash while writing leaves the old state, not half a file.
fn write_json(file: &Path, value: &Value) -> std::io::Result<()> {
    write_atomic(
        file,
        &serde_json::to_string_pretty(value).unwrap_or_default(),
    )
}

fn retry_busy<T>(mut f: impl FnMut() -> std::io::Result<T>) -> std::io::Result<T> {
    let mut attempt = 0;
    loop {
        match f() {
            Ok(v) => return Ok(v),
            Err(e) if e.kind() == std::io::ErrorKind::PermissionDenied && attempt < 20 => {
                attempt += 1;
                sleep(Duration::from_millis(300));
            }
            Err(e) => return Err(e),
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct ProjectListEntry {
    pub id: String,
    pub name: String,
    pub modified: f64,
    pub saved: bool,
    pub folder: Option<PathBuf>,
    pub missing: bool,
}

/// Skills the new project gets (decided by the caller from the library, E46): ids per level and their fingerprints.
#[derive(Debug, Default, Clone)]
pub struct InitialSkills {
    pub always: Vec<String>,
    pub demand: Vec<String>,
    pub stamps: BTreeMap<String, String>,
}

pub struct Workspace {
    pub dirs: AppDirs,
    /// The version of this app (written to `project.json`).
    pub soma_version: String,
}

impl Workspace {
    pub fn new(dirs: AppDirs, soma_version: impl Into<String>) -> Self {
        Self {
            dirs,
            soma_version: soma_version.into(),
        }
    }

    // ---- folder mode ----

    /// Models in folders the user opened ("Open folder"). The folder is theirs: the app creates no Git there and
    /// never moves or deletes it, it only writes its own part (`.soma/`, the section in AGENTS.md).
    fn read_folders(&self) -> BTreeMap<String, PathBuf> {
        let Some(Value::Object(all)) = read_json(&self.dirs.folders_file()) else {
            return BTreeMap::new();
        };
        all.into_iter()
            .filter_map(|(id, v)| {
                let dir = PathBuf::from(v.as_str()?);
                (is_project_id(&id) && dir.is_absolute()).then_some((id, dir))
            })
            .collect()
    }

    pub fn folder_of(&self, id: &str) -> Option<PathBuf> {
        self.read_folders().remove(id)
    }

    pub fn is_folder_project(&self, id: &str) -> bool {
        self.folder_of(id).is_some()
    }

    /// The id an opened folder is already registered under (same folder, also by short name or other spelling).
    pub fn folder_id(&self, dir: &Path) -> Option<String> {
        let real = |p: &Path| {
            fs::canonicalize(p)
                .unwrap_or_else(|_| p.to_path_buf())
                .to_string_lossy()
                .to_lowercase()
        };
        let want = real(dir);
        self.read_folders()
            .into_iter()
            .find(|(_, d)| real(d) == want)
            .map(|(id, _)| id)
    }

    pub fn register_folder(&self, id: &str, dir: &Path) -> std::io::Result<()> {
        let mut all: Map<String, Value> = self
            .read_folders()
            .into_iter()
            .map(|(k, v)| (k, Value::String(v.to_string_lossy().into_owned())))
            .collect();
        all.insert(
            id.to_string(),
            Value::String(dir.to_string_lossy().into_owned()),
        );
        write_json(&self.dirs.folders_file(), &Value::Object(all))
    }

    fn unregister_folder(&self, id: &str) {
        let mut all = self.read_folders();
        if all.remove(id).is_some() {
            let map: Map<String, Value> = all
                .into_iter()
                .map(|(k, v)| (k, Value::String(v.to_string_lossy().into_owned())))
                .collect();
            let _ = write_json(&self.dirs.folders_file(), &Value::Object(map));
        }
    }

    pub fn project_dir(&self, id: &str) -> Result<PathBuf, String> {
        if !is_project_id(id) {
            return Err(format!("Invalid project ID: {id}"));
        }
        Ok(self
            .folder_of(id)
            .unwrap_or_else(|| self.dirs.workspaces().join(id)))
    }

    fn state_file(&self, id: &str) -> PathBuf {
        self.dirs.project_state().join(format!("{id}.json"))
    }

    fn project_json_file(&self, id: &str) -> Result<PathBuf, String> {
        Ok(self.project_dir(id)?.join(".soma/project.json"))
    }

    pub fn read_project_json(&self, id: &str) -> Option<Value> {
        read_json(&self.project_json_file(id).ok()?)
    }

    // ---- creating ----

    /// New model from the template: UUID folder in the app data (E21), copy the template, store the state twice
    /// (E27), create the Git history (E7). `prepare` runs before the first build and the start commit (importing a
    /// CadQuery script, E100); if it fails the half-created folder is removed. `build` runs the first build, so the
    /// first version already holds `output/model.step`; a failed build does not stop creating.
    pub fn create_project(
        &self,
        template: &Path,
        name: &str,
        prepare: impl FnOnce(&Path, &str) -> Result<(), String>,
        skills: impl FnOnce(&Path, &str) -> InitialSkills,
        build: impl FnOnce(&Path),
        mut step: impl FnMut(&str),
    ) -> Result<(String, PathBuf), String> {
        let id = uuid::Uuid::new_v4().to_string();
        let dir = self.project_dir(&id)?;
        copy_dir(template, &dir).map_err(|e| e.to_string())?;
        if let Err(e) = prepare(&dir, &id) {
            let _ = fs::remove_dir_all(&dir);
            return Err(e);
        }
        // Skills for new models (E46) before the first build and the start commit: the first version holds them
        let sk = skills(&dir, &id);
        let mut pj = Map::new();
        pj.insert("id".into(), json!(id));
        pj.insert("name".into(), json!(name));
        pj.insert("api_version".into(), json!(API_VERSION));
        pj.insert("app_version".into(), json!(self.soma_version));
        pj.insert("entry".into(), json!("model.py"));
        pj.insert("main_output".into(), json!("output/model.step"));
        pj.insert("created".into(), json!(iso_now()));
        if !sk.always.is_empty() {
            pj.insert("skills".into(), json!(sk.always));
        }
        if !sk.demand.is_empty() {
            pj.insert("skills_on_demand".into(), json!(sk.demand));
        }
        if !sk.stamps.is_empty() {
            pj.insert("skill_copies".into(), json!(sk.stamps));
        }
        let pj = Value::Object(pj);
        write_json(&dir.join(".soma/project.json"), &pj).map_err(|e| e.to_string())?;
        let mut state = pj.clone();
        state["app"] = json!({});
        write_json(&self.state_file(&id), &state).map_err(|e| e.to_string())?;
        step("Building the model for the first time");
        build(&dir);
        step("Starting the version history");
        if let Err(e) = GitRepo::new(&dir).init("New model created") {
            // Without Git the project stays usable. The timeline names the reason (project check), creating goes on.
            eprintln!("[soma] Could not create the Git history: {e}");
        }
        self.set_last_project(&id);
        Ok((id, dir))
    }

    // ---- state ----

    /// What only the app needs (path of the model file, last saved version).
    pub fn get_app_state(&self, id: &str) -> Map<String, Value> {
        match read_json(&self.state_file(id)).and_then(|s| s.get("app").cloned()) {
            Some(Value::Object(o)) => o,
            _ => Map::new(),
        }
    }

    pub fn patch_app_state(&self, id: &str, patch: &Map<String, Value>) {
        let Some(Value::Object(mut cur)) =
            read_json(&self.state_file(id)).or_else(|| self.read_project_json(id))
        else {
            return;
        };
        let mut app = match cur.remove("app") {
            Some(Value::Object(o)) => o,
            _ => Map::new(),
        };
        app.extend(patch.clone());
        cur.insert("app".into(), Value::Object(app));
        let _ = write_json(&self.state_file(id), &Value::Object(cur));
    }

    /// Renames the project (`project.json` and the app's copy). The change reaches the history with the next snapshot.
    pub fn rename_project(&self, id: &str, name: &str) {
        let Ok(file) = self.project_json_file(id) else {
            return;
        };
        let Some(mut pj) = read_json(&file) else {
            return;
        };
        if pj["name"] == name {
            return;
        }
        pj["name"] = json!(name);
        let _ = write_json(&file, &pj);
        if let Some(mut cur) = read_json(&self.state_file(id)) {
            cur["name"] = json!(name);
            let _ = write_json(&self.state_file(id), &cur);
        }
    }

    /// On saving: the version of this app into `project.json` and the app's copy (E68), if it differs there. An
    /// unreadable `project.json` stays as it is (the project check reports it).
    pub fn stamp_app_version(&self, id: &str) {
        let Ok(file) = self.project_json_file(id) else {
            return;
        };
        let Some(mut pj) = read_json(&file) else {
            return;
        };
        if pj["app_version"] == self.soma_version.as_str() {
            return;
        }
        pj["app_version"] = json!(self.soma_version);
        let _ = write_json(&file, &pj);
        if let Some(mut cur) = read_json(&self.state_file(id)) {
            cur["app_version"] = json!(self.soma_version);
            let _ = write_json(&self.state_file(id), &cur);
        }
    }

    /// Skill levels from `project.json` (E55); `None` if it is unreadable. A missing list is empty.
    pub fn read_skill_modes(&self, id: &str) -> Option<(Vec<String>, Vec<String>)> {
        let pj = self.read_project_json(id)?;
        let list = |k: &str| -> Vec<String> {
            pj.get(k)
                .and_then(Value::as_array)
                .map_or_else(Vec::new, |a| {
                    a.iter()
                        .filter_map(Value::as_str)
                        .filter(|s| is_skill_id(s))
                        .map(String::from)
                        .collect()
                })
        };
        let always = list("skills");
        let demand = list("skills_on_demand")
            .into_iter()
            .filter(|s| !always.contains(s))
            .collect();
        Some((always, demand))
    }

    /// Writes skills and their settings into the project, in `project.json` and the app's copy (E27). Errors if
    /// `project.json` is unreadable. `copies`: a `None` removes the fingerprint of a copy.
    pub fn update_project_skills(
        &self,
        id: &str,
        modes: Option<(&[String], &[String])>,
        settings: Option<Map<String, Value>>,
        copies: &[(&str, Option<&str>)],
    ) -> Result<(), String> {
        let file = self.project_json_file(id)?;
        let Some(Value::Object(pj)) = read_json(&file) else {
            return Err(
                ".soma/project.json is missing or unreadable. Without it no skill can be recorded."
                    .into(),
            );
        };
        let mut next = pj.clone();
        // Empty settings drop out so project.json stays the same without a change
        let settings: Map<String, Value> = settings
            .or_else(|| pj.get("skill_settings").and_then(Value::as_object).cloned())
            .unwrap_or_default()
            .into_iter()
            .filter(|(_, v)| v.as_object().is_some_and(|o| !o.is_empty()))
            .collect();
        if let Some((always, demand)) = modes {
            next.insert("skills".into(), json!(always));
            next.insert("skills_on_demand".into(), json!(demand));
        }
        if next
            .get("skills_on_demand")
            .and_then(Value::as_array)
            .is_none_or(Vec::is_empty)
        {
            next.remove("skills_on_demand");
        }
        if settings.is_empty() {
            next.remove("skill_settings");
        } else {
            next.insert("skill_settings".into(), Value::Object(settings));
        }
        let mut stamps: Map<String, Value> = pj
            .get("skill_copies")
            .and_then(Value::as_object)
            .cloned()
            .unwrap_or_default();
        for (k, v) in copies {
            match v {
                Some(v) => stamps.insert(k.to_string(), json!(v)),
                None => stamps.remove(*k),
            };
        }
        if stamps.is_empty() {
            next.remove("skill_copies");
        } else {
            next.insert("skill_copies".into(), Value::Object(stamps));
        }
        let next = Value::Object(next);
        write_json(&file, &next).map_err(|e| e.to_string())?;
        if let Some(Value::Object(mut cur)) = read_json(&self.state_file(id)) {
            for key in [
                "skills",
                "skills_on_demand",
                "skill_settings",
                "skill_copies",
            ] {
                match next.get(key) {
                    Some(v) => cur.insert(key.into(), v.clone()),
                    None => cur.remove(key),
                };
            }
            let _ = write_json(&self.state_file(id), &Value::Object(cur));
        }
        Ok(())
    }

    // ---- checking ----

    /// Checks a project and REPORTS oddities. Repairs nothing (E28).
    pub fn inspect_project(&self, id: &str) -> (String, Vec<String>) {
        let Ok(dir) = self.project_dir(id) else {
            return (id.to_string(), vec!["Invalid project ID.".into()]);
        };
        if !dir.exists() {
            return (
                id.to_string(),
                vec!["The working folder does not exist.".into()],
            );
        }
        let mut problems = Vec::new();
        let pj = read_json(&dir.join(".soma/project.json"));
        let backup = read_json(&self.state_file(id));
        match &pj {
            None => problems.push(
                if backup.is_some() {
                    ".soma/project.json is missing or unreadable. A copy is in the app data (not restored automatically)."
                } else {
                    ".soma/project.json is missing or unreadable, and there is no copy."
                }
                .to_string(),
            ),
            Some(p) if p["id"] != id => problems.push("The ID in .soma/project.json does not match the working folder.".into()),
            Some(p) if p["api_version"].as_f64().is_some_and(|v| v > API_VERSION as f64) => problems.push(format!(
                "The project uses api_version {}, this app only knows {API_VERSION}.",
                p["api_version"]
            )),
            Some(p) if is_newer(p["app_version"].as_str(), &self.soma_version) => problems.push(format!(
                "The model was last saved with SOMA {}, this app is {}. Newer features may be missing here.",
                p["app_version"].as_str().unwrap_or(""),
                self.soma_version
            )),
            _ => {}
        }
        let entry = pj
            .as_ref()
            .and_then(|p| p["entry"].as_str())
            .unwrap_or("model.py")
            .to_string();
        if !dir.join(&entry).exists() {
            problems.push(format!("Entry point {entry} is missing."));
        }
        for key in ["skills", "skills_on_demand"] {
            let list = pj.as_ref().and_then(|p| p[key].as_array());
            for s in list
                .into_iter()
                .flatten()
                .filter_map(Value::as_str)
                .filter(|s| is_skill_id(s))
            {
                if !dir.join(SKILLS_DIR).join(format!("{s}.md")).exists() {
                    problems.push(format!(
                        "The skill “{s}” is switched on, but {SKILLS_DIR}/{s}.md is missing."
                    ));
                }
            }
        }
        // An opened folder may have environments of its own, they are the user's
        if !self.is_folder_project(id) {
            for bad in [".venv", "venv", "env"] {
                if dir.join(bad).join("pyvenv.cfg").exists() {
                    problems.push(format!(
                        "The project contains its own Python environment ({bad}/). It is ignored and not packed into the saved file."
                    ));
                }
            }
        }
        let name = pj
            .as_ref()
            .and_then(|p| p["name"].as_str())
            .or_else(|| backup.as_ref().and_then(|b| b["name"].as_str()))
            .unwrap_or(id)
            .to_string();
        (name, problems)
    }

    pub fn list_projects(&self) -> Vec<ProjectListEntry> {
        let mtime_ms = |p: &Path| -> Option<f64> {
            let t = fs::metadata(p).ok()?.modified().ok()?;
            Some(t.duration_since(std::time::UNIX_EPOCH).ok()?.as_secs_f64() * 1000.0)
        };
        let folders = self.read_folders();
        let mut out = Vec::new();
        if let Ok(entries) = fs::read_dir(self.dirs.workspaces()) {
            for e in entries.flatten() {
                let id = e.file_name().to_string_lossy().into_owned();
                if !is_project_id(&id) || folders.contains_key(&id) {
                    continue;
                }
                let dir = e.path();
                let pj = read_json(&dir.join(".soma/project.json"));
                out.push(ProjectListEntry {
                    name: pj
                        .as_ref()
                        .and_then(|p| p["name"].as_str())
                        .map_or_else(|| id[..8].to_string(), String::from),
                    modified: mtime_ms(&dir).unwrap_or(0.0),
                    saved: self.get_app_state(&id).contains_key("zipPath"),
                    id,
                    folder: None,
                    missing: false,
                });
            }
        }
        // Opened folders: a missing one (moved, renamed, drive gone) stays in the list with a note (E28: report)
        for (id, dir) in folders {
            let pj = read_json(&dir.join(".soma/project.json"));
            out.push(ProjectListEntry {
                name: pj.as_ref().and_then(|p| p["name"].as_str()).map_or_else(
                    || {
                        dir.file_name()
                            .map_or_else(String::new, |n| n.to_string_lossy().into_owned())
                    },
                    String::from,
                ),
                modified: mtime_ms(&dir.join(".soma")).unwrap_or(0.0),
                saved: true,
                missing: !dir.exists(),
                folder: Some(dir),
                id,
            });
        }
        out.sort_by(|a, b| {
            b.modified
                .partial_cmp(&a.modified)
                .unwrap_or(std::cmp::Ordering::Equal)
        });
        out
    }

    pub fn get_last_project(&self) -> Option<String> {
        let s = read_json(&self.dirs.app_state_file())?;
        let id = s["lastProject"].as_str().filter(|id| is_project_id(id))?;
        self.project_dir(id)
            .ok()
            .filter(|d| d.exists())
            .map(|_| id.to_string())
    }

    pub fn set_last_project(&self, id: &str) {
        let mut s = self.read_app_state_file();
        s.insert("lastProject".into(), json!(id));
        let _ = write_json(&self.dirs.app_state_file(), &Value::Object(s));
    }

    fn read_app_state_file(&self) -> Map<String, Value> {
        match read_json(&self.dirs.app_state_file()) {
            Some(Value::Object(o)) => o,
            _ => Map::new(),
        }
    }

    /// Entries under old ids (up to 0.5.0, E87) apply to the successor unless it has one of its own.
    fn with_current_ids<T: Clone>(entries: &BTreeMap<String, T>) -> BTreeMap<String, T> {
        let mut out = BTreeMap::new();
        for (id, v) in entries {
            if current_skill_id(id) == id {
                out.insert(id.clone(), v.clone());
            }
        }
        for (id, v) in entries {
            let cur = current_skill_id(id);
            if cur != id && !out.contains_key(cur) {
                out.insert(cur.to_string(), v.clone());
            }
        }
        out
    }

    /// Levels for new models the user set differently from the skill's header (E46, E55). Entries from before E55
    /// were on/off: on counts as "always", off as "demand".
    pub fn get_skill_defaults(&self) -> BTreeMap<String, String> {
        let Some(Value::Object(raw)) = self.read_app_state_file().remove("skill_defaults") else {
            return BTreeMap::new();
        };
        let mut out = BTreeMap::new();
        for (id, v) in raw {
            if !is_skill_id(&id) {
                continue;
            }
            match v.as_str() {
                Some(m @ ("off" | "demand" | "always")) => {
                    out.insert(id, m.to_string());
                }
                _ => {
                    if let Some(b) = v.as_bool() {
                        out.insert(id, if b { "always" } else { "demand" }.to_string());
                    }
                }
            }
        }
        Self::with_current_ids(&out)
    }

    /// Sets the level for new models. If it equals the skill's header (`factory`) the entry goes.
    pub fn set_skill_default(&self, id: &str, mode: &str, factory: &str) {
        let mut s = self.read_app_state_file();
        let mut next = self.get_skill_defaults();
        if mode == factory {
            next.remove(id);
        } else {
            next.insert(id.to_string(), mode.to_string());
        }
        s.remove("skill_defaults");
        if !next.is_empty() {
            s.insert("skill_defaults".into(), json!(next));
        }
        let _ = write_json(&self.dirs.app_state_file(), &Value::Object(s));
    }

    /// Fingerprints of the bundled versions edited skills are based on (E78). A newer app with another version makes
    /// the settings say so instead of silently keeping or replacing the edit.
    pub fn get_skill_bases(&self) -> BTreeMap<String, String> {
        let Some(Value::Object(raw)) = self.read_app_state_file().remove("skill_bases") else {
            return BTreeMap::new();
        };
        let m: BTreeMap<String, String> = raw
            .into_iter()
            .filter(|(id, v)| is_skill_id(id) && v.is_string())
            .map(|(k, v)| (k, v.as_str().unwrap_or("").to_string()))
            .collect();
        Self::with_current_ids(&m)
    }

    pub fn set_skill_base(&self, id: &str, hash: Option<&str>) {
        let mut s = self.read_app_state_file();
        let mut next = self.get_skill_bases();
        match hash {
            Some(h) => next.insert(id.to_string(), h.to_string()),
            None => next.remove(id),
        };
        s.remove("skill_bases");
        if !next.is_empty() {
            s.insert("skill_bases".into(), json!(next));
        }
        let _ = write_json(&self.dirs.app_state_file(), &Value::Object(s));
    }

    // ---- moving away ----

    /// Moves a working folder into the backups instead of deleting it (nothing is lost silently). On Windows a just
    /// closed terminal still holds the folder as its current directory for a moment, hence several attempts.
    pub fn backup_workspace(&self, id: &str) -> Result<PathBuf, String> {
        if self.is_folder_project(id) {
            return Err("This model is a folder of yours. SOMA does not move it.".into());
        }
        let src = self.project_dir(id)?;
        let dst = self.dirs.backups().join(format!("{id}-{}", iso_stamp()));
        fs::create_dir_all(self.dirs.backups()).map_err(|e| e.to_string())?;
        retry_busy(|| fs::rename(&src, &dst)).map(|()| dst).map_err(|_| {
            "The working folder is still in use (a terminal or program is open in it). Close it and try again.".to_string()
        })
    }

    /// A new model that still equals the template exactly (E69): never saved, only the start commit in the history,
    /// nothing changed or added, also not where Git does not look, and no backups. If it disappears nothing is lost.
    /// When in doubt (Git unreadable, an error) it counts as changed and stays.
    pub fn is_untouched(&self, id: &str) -> bool {
        const UNTRACKED_CONTENT: [&str; 5] = [
            ".soma/feedback",
            "renders",
            ".soma/results",
            ".soma/anim",
            ".soma/drawings",
        ];
        let has_files = |d: &Path| fs::read_dir(d).is_ok_and(|mut r| r.next().is_some());
        (|| {
            if self.is_folder_project(id) {
                return false; // a folder of the user never disappears by itself
            }
            let Ok(dir) = self.project_dir(id) else {
                return false;
            };
            if !dir.exists() || self.get_app_state(id).contains_key("zipPath") {
                return false;
            }
            if UNTRACKED_CONTENT
                .iter()
                .any(|rel| has_files(&dir.join(rel)))
            {
                return false;
            }
            if has_files(&self.dirs.edit_backups(id)) || has_files(&self.dirs.skill_backups(id)) {
                return false;
            }
            let git = GitRepo::new(&dir);
            if !git.is_repo() {
                return false;
            }
            let count = git.run(&["rev-list", "--count", "HEAD"], false);
            count.ok && count.out.trim() == "1" && !git.status().dirty
        })()
    }

    /// Deletes the app's data of a model that no longer exists: the copy of the state, previews of old versions and
    /// the start page thumbnail. Backups in `workspace-backups/` stay (nothing is lost silently).
    pub fn forget_project(&self, id: &str) {
        if !is_project_id(id) {
            return;
        }
        self.unregister_folder(id);
        let _ = fs::remove_file(self.state_file(id));
        let _ = fs::remove_dir_all(self.dirs.previews().join(id));
        let _ = fs::remove_file(self.dirs.thumbnails().join(format!("{id}.jpg")));
    }

    /// Discards the working folder of an unchanged model (check `is_untouched` first). Rename first, then delete: if
    /// a just closed terminal still holds the folder, the rename fails as a whole instead of leaving a half-deleted
    /// folder. If it does not work the model stays. True when it is gone.
    pub fn discard_workspace(&self, id: &str) -> bool {
        if self.is_folder_project(id) {
            return false;
        }
        let Ok(src) = self.project_dir(id) else {
            return false;
        };
        let tmp = self
            .dirs
            .workspaces()
            .join(format!(".tmp-verworfen-{}", uuid::Uuid::new_v4()));
        if retry_busy(|| fs::rename(&src, &tmp)).is_err() {
            return false;
        }
        self.forget_project(id);
        // single files can stay locked for a moment: the rest is swept on the next start
        let _ = fs::remove_dir_all(&tmp);
        true
    }

    /// Leftovers of discarded models whose deletion did not fully work. On app start.
    pub fn sweep_discarded(&self) {
        let Ok(entries) = fs::read_dir(self.dirs.workspaces()) else {
            return;
        };
        for e in entries.flatten() {
            if e.file_name()
                .to_string_lossy()
                .starts_with(".tmp-verworfen-")
            {
                let _ = fs::remove_dir_all(e.path());
            }
        }
    }

    /// Unpacks a model file (`.soma` or `.zip`) as working folder `id`. Into a temp folder first, then rename: never a
    /// half-unpacked project.
    pub fn extract_project(&self, zip: &Path, id: &str) -> Result<PathBuf, String> {
        let dst = self.project_dir(id)?;
        if dst.exists() {
            return Err("The working folder already exists (back it up first).".into());
        }
        fs::create_dir_all(self.dirs.workspaces()).map_err(|e| e.to_string())?;
        let tmp = self
            .dirs
            .workspaces()
            .join(format!(".tmp-{}", uuid::Uuid::new_v4()));
        let done = extract_zip(zip, &tmp)
            .map_err(|e| e.to_string())
            .and_then(|_| {
                // The marker is only for opening. Left behind it would be an unversioned file for Git ("unsaved").
                let _ = fs::remove_file(tmp.join(".soma/zip-info.json"));
                fs::rename(&tmp, &dst).map_err(|e| e.to_string())
            });
        match done {
            Ok(()) => Ok(dst),
            Err(e) => {
                let _ = fs::remove_dir_all(&tmp);
                Err(e)
            }
        }
    }
}

/// Is `v` newer than this app? Unreadable numbers do not count as newer (`isNewerVersion`).
fn is_newer(v: Option<&str>, than: &str) -> bool {
    use crate::shared::is_newer_version;
    v.is_some_and(|v| is_newer_version(json!(v), Some(json!(than))).unwrap_or(false))
}

fn copy_dir(src: &Path, dst: &Path) -> std::io::Result<()> {
    fs::create_dir_all(dst)?;
    for e in fs::read_dir(src)? {
        let e = e?;
        let to = dst.join(e.file_name());
        if e.file_type()?.is_dir() {
            copy_dir(&e.path(), &to)?;
        } else {
            fs::copy(e.path(), to)?;
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn ws() -> (tempfile::TempDir, Workspace, PathBuf) {
        let d = tempfile::tempdir().unwrap();
        let template = d.path().join("template");
        fs::create_dir_all(template.join(".soma")).unwrap();
        fs::write(template.join("model.py"), "print(1)\n").unwrap();
        fs::write(template.join(".gitignore"), "output/\n").unwrap();
        let w = Workspace::new(AppDirs::new(d.path().join("data")), "1.1.0");
        (d, w, template)
    }

    fn make(w: &Workspace, template: &Path) -> (String, PathBuf) {
        w.create_project(
            template,
            "New model",
            |_, _| Ok(()),
            |_, _| InitialSkills {
                always: vec!["parametric".into()],
                ..Default::default()
            },
            |_| {},
            |_| {},
        )
        .unwrap()
    }

    #[test]
    fn ids_and_skill_ids() {
        assert!(is_project_id("0b8f5d7e-1a2b-4c3d-8e9f-0a1b2c3d4e5f"));
        assert!(!is_project_id("0B8F5D7E-1a2b-4c3d-8e9f-0a1b2c3d4e5f"));
        assert!(
            is_skill_id("3d-printing")
                && !is_skill_id("-x")
                && !is_skill_id("Abc")
                && !is_skill_id(&"a".repeat(42))
        );
        assert!(is_skill_id(&"a".repeat(41)));
        assert_eq!(current_skill_id("blech"), "sheet-metal");
        assert_eq!(current_skill_id("other"), "other");
    }

    #[test]
    fn create_lists_and_inspects() {
        let (_d, w, template) = ws();
        let mut steps = Vec::new();
        let (id, dir) = w
            .create_project(
                &template,
                "Bracket",
                |_, _| Ok(()),
                |_, _| InitialSkills::default(),
                |_| {},
                |s| steps.push(s.to_string()),
            )
            .unwrap();
        assert_eq!(
            steps,
            [
                "Building the model for the first time",
                "Starting the version history"
            ]
        );
        let pj = w.read_project_json(&id).unwrap();
        assert_eq!(
            (
                pj["name"].as_str(),
                pj["app_version"].as_str(),
                pj["api_version"].as_i64()
            ),
            (Some("Bracket"), Some("1.1.0"), Some(1))
        );
        assert!(GitRepo::new(&dir).is_repo());
        assert_eq!(w.get_last_project().as_deref(), Some(id.as_str()));
        let list = w.list_projects();
        assert_eq!(
            (list.len(), list[0].name.as_str(), list[0].saved),
            (1, "Bracket", false)
        );
        assert_eq!(w.inspect_project(&id), ("Bracket".to_string(), vec![]));
        assert!(w.is_untouched(&id), "a new model equals the template");
        fs::write(dir.join("model.py"), "print(2)\n").unwrap();
        assert!(!w.is_untouched(&id));
    }

    #[test]
    fn a_failing_prepare_removes_the_folder() {
        let (_d, w, template) = ws();
        let r = w.create_project(
            &template,
            "x",
            |_, _| Err("bad script".into()),
            |_, _| InitialSkills::default(),
            |_| {},
            |_| {},
        );
        assert_eq!(r.unwrap_err(), "bad script");
        assert_eq!(fs::read_dir(w.dirs.workspaces()).unwrap().count(), 0);
    }

    #[test]
    fn inspect_reports_and_never_repairs() {
        let (_d, w, template) = ws();
        let (id, dir) = make(&w, &template);
        // the skill is switched on but its copy is missing
        assert_eq!(
            w.inspect_project(&id).1,
            ["The skill “parametric” is switched on, but .soma/skills/parametric.md is missing."]
        );
        fs::remove_file(dir.join("model.py")).unwrap();
        w.stamp_app_version(&id);
        let mut pj = w.read_project_json(&id).unwrap();
        pj["app_version"] = json!("9.0.0");
        write_json(&dir.join(".soma/project.json"), &pj).unwrap();
        let problems = w.inspect_project(&id).1;
        assert!(
            problems
                .iter()
                .any(|p| p
                    .starts_with("The model was last saved with SOMA 9.0.0, this app is 1.1.0"))
        );
        assert!(problems.contains(&"Entry point model.py is missing.".to_string()));
        fs::remove_file(dir.join(".soma/project.json")).unwrap();
        assert!(w.inspect_project(&id).1[0].contains("A copy is in the app data"));
    }

    #[test]
    fn rename_stamp_and_state() {
        let (_d, w, template) = ws();
        let (id, _dir) = make(&w, &template);
        w.rename_project(&id, "Renamed");
        assert_eq!(w.read_project_json(&id).unwrap()["name"], "Renamed");
        assert_eq!(read_json(&w.state_file(&id)).unwrap()["name"], "Renamed");
        let mut patch = Map::new();
        patch.insert("zipPath".into(), json!("/x/m.soma"));
        w.patch_app_state(&id, &patch);
        assert_eq!(w.get_app_state(&id)["zipPath"], "/x/m.soma");
        assert!(w.list_projects()[0].saved);
        assert!(!w.is_untouched(&id), "a saved model is not untouched");
    }

    #[test]
    fn skills_in_project_json_keep_unknown_fields() {
        let (_d, w, template) = ws();
        let (id, dir) = make(&w, &template);
        let mut pj = w.read_project_json(&id).unwrap();
        pj["from_a_newer_app"] = json!({"x": 1});
        write_json(&dir.join(".soma/project.json"), &pj).unwrap();
        let (always, demand) = (vec!["a".to_string()], vec!["b".to_string()]);
        w.update_project_skills(&id, Some((&always, &demand)), None, &[("a", Some("h1"))])
            .unwrap();
        let pj = w.read_project_json(&id).unwrap();
        assert_eq!(pj["skills"], json!(["a"]));
        assert_eq!(pj["skills_on_demand"], json!(["b"]));
        assert_eq!(pj["skill_copies"], json!({"a": "h1"}));
        assert_eq!(pj["from_a_newer_app"], json!({"x": 1}));
        assert_eq!(
            w.read_skill_modes(&id),
            Some((always.clone(), demand.clone()))
        );
        w.update_project_skills(&id, Some((&always, &[])), None, &[("a", None)])
            .unwrap();
        let pj = w.read_project_json(&id).unwrap();
        assert!(pj.get("skills_on_demand").is_none() && pj.get("skill_copies").is_none());
        assert_eq!(pj["skills"], json!(["a"]));
    }

    #[test]
    fn skill_defaults_and_old_ids() {
        let (_d, w, _t) = ws();
        w.set_skill_default("blech", "always", "demand");
        w.set_skill_default("tolerances", "off", "demand");
        w.set_skill_default("strength", "demand", "demand"); // equals the header: no entry
        let d = w.get_skill_defaults();
        assert_eq!(
            d.get("sheet-metal").map(String::as_str),
            Some("always"),
            "an old id counts for its successor"
        );
        assert_eq!(d.get("tolerances").map(String::as_str), Some("off"));
        assert!(!d.contains_key("strength"));
        // like the original, an old id does not remove the entry of its successor (the entries are mapped on reading)
        w.set_skill_default("blech", "demand", "demand");
        assert!(w.get_skill_defaults().contains_key("sheet-metal"));
        w.set_skill_default("sheet-metal", "demand", "demand");
        w.set_skill_default("tolerances", "demand", "demand");
        assert!(
            read_json(&w.dirs.app_state_file())
                .unwrap()
                .get("skill_defaults")
                .is_none()
        );
        w.set_skill_base("blech", Some("abc"));
        assert_eq!(
            w.get_skill_bases().get("sheet-metal").map(String::as_str),
            Some("abc")
        );
    }

    #[test]
    fn folder_mode_is_never_moved_or_discarded() {
        let (d, w, _t) = ws();
        let folder = d.path().join("mine");
        fs::create_dir_all(folder.join(".soma")).unwrap();
        let id = uuid::Uuid::new_v4().to_string();
        w.register_folder(&id, &folder).unwrap();
        assert_eq!(w.folder_id(&folder).as_deref(), Some(id.as_str()));
        assert_eq!(w.project_dir(&id).unwrap(), folder);
        assert!(
            w.backup_workspace(&id)
                .unwrap_err()
                .contains("folder of yours")
        );
        assert!(!w.discard_workspace(&id) && !w.is_untouched(&id));
        let l = w.list_projects();
        assert_eq!(
            (l.len(), l[0].folder.as_deref(), l[0].missing),
            (1, Some(folder.as_path()), false)
        );
        fs::remove_dir_all(&folder).unwrap();
        assert!(
            w.list_projects()[0].missing,
            "a missing folder stays in the list"
        );
        w.forget_project(&id);
        assert!(w.list_projects().is_empty());
    }

    #[test]
    fn backup_discard_sweep_and_extract() {
        let (_d, w, template) = ws();
        let (id, dir) = make(&w, &template);
        let backup = w.backup_workspace(&id).unwrap();
        assert!(!dir.exists() && backup.join("model.py").exists());
        let (id2, dir2) = make(&w, &template);
        assert!(w.discard_workspace(&id2));
        assert!(!dir2.exists());
        fs::create_dir_all(w.dirs.workspaces().join(".tmp-verworfen-x")).unwrap();
        w.sweep_discarded();
        assert!(!w.dirs.workspaces().join(".tmp-verworfen-x").exists());
        // extract the backed up model as a new working folder through a ZIP
        let zip = w.dirs.user_data.join("m.soma");
        let info = crate::zipio::ZipInfo {
            saved_at: "t".into(),
            head: None,
            id: id.clone(),
            name: "n".into(),
            dirty: None,
        };
        crate::zipio::save_project_zip(&backup, &zip, &info, true).unwrap();
        let again = uuid::Uuid::new_v4().to_string();
        let out = w.extract_project(&zip, &again).unwrap();
        assert!(out.join("model.py").exists() && !out.join(".soma/zip-info.json").exists());
        assert!(
            w.extract_project(&zip, &again)
                .unwrap_err()
                .contains("already exists")
        );
        assert_eq!(
            fs::read_dir(w.dirs.workspaces())
                .unwrap()
                .filter(|e| e
                    .as_ref()
                    .unwrap()
                    .file_name()
                    .to_string_lossy()
                    .starts_with(".tmp"))
                .count(),
            0
        );
    }
}
