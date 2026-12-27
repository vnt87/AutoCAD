//! Folder mode ("Open folder", `app/src/main/folders.ts`, E103): SOMA in a folder of the user, for example a repository.
//! The folder is theirs. The app writes only its own part (`.soma/` with its own `.gitignore`, `model.py` when asked), adds
//! a section between markers to `AGENTS.md` and a pointer to `CLAUDE.md`. Before anything is written the person is told
//! what is created and what is changed (`plan_folder`), and every changed file goes to the backups first. The app does not
//! touch Git here.
//!
//! The functions return what has to be asked (`EntryChoice`, `FolderPlan`) and leave the asking to the shell.

use crate::fsutil::write_atomic;
use crate::paths::resolve_inside;
use crate::skills::{self, SkillDirs};
use crate::workspace::{API_VERSION, Workspace, is_project_id};
use regex::Regex;
use serde_json::{Map, Value, json};
use std::fs;
use std::path::{Path, PathBuf};

pub const FOLDER_BEGIN: &str = "<!-- soma:folder -->";
pub const FOLDER_END: &str = "<!-- /soma:folder -->";
const CLAUDE_REF: &str = "@AGENTS.md";
/// Head of the `AGENTS.md` of a whole SOMA model (the template). Such a folder (a cloned model, say) stays as it is.
const TEMPLATE_HEAD: &str = "# Instructions for the coding agent (managed by the app";
/// The package list in folder mode: a `requirements.txt` in the folder belongs to the user.
const FOLDER_REQUIREMENTS: &str = ".soma/requirements.txt";

/// Intermediate results of the app in `.soma/`, relative to `.soma/` (like the `.gitignore` of the template).
/// `project.json` and the skills stay visible.
const SOMA_GITIGNORE: &str = "# Written by SOMA: intermediate results of the app, regenerated
model.glb
model.map.json
build.json
zip-info.json
feedback/
geometry/
anim/
results/
drawings/
env/
help/
checks.json
print.*
stability.json
plan.json
scenes/
param-map.json
edit-draft.json
pins.json
";

const FOLDER_GIT: &str = "## Version history (git)

SOMA does not manage Git in this folder. If the folder is a repository, the app shows its commits as a timeline under the 3D view, but it does not commit or restore anything here.

- Commit only when the user asks, and follow the conventions of this repository.
- Do not rewrite history unless the user asks for it explicitly.
";

fn read(file: &Path) -> Option<String> {
    fs::read_to_string(file).ok()
}

fn read_json(file: &Path) -> Option<Value> {
    serde_json::from_str(read(file)?.trim_start_matches('\u{feff}')).ok()
}

/// A whole SOMA model (the `AGENTS.md` of the template), for example a cloned repository of a model.
pub fn is_full_model(dir: &Path) -> bool {
    read(&dir.join("AGENTS.md")).is_some_and(|t| t.trim_start().starts_with(TEMPLATE_HEAD))
}

/// A plain CadQuery script (E100): without soma, with `show_object` or `result`. Then the compatibility mode builds it.
pub fn is_plain_script(file: &Path) -> bool {
    let text = read(file).unwrap_or_default();
    let uses_soma = Regex::new(r"(?m)^\s*(from\s+soma\b|import\s+soma\b)").expect("regex");
    let cq = Regex::new(r"(?m)\bshow_object\s*\(|^\s*result\s*=").expect("regex");
    !uses_soma.is_match(&text) && cq.is_match(&text)
}

/// The section for `AGENTS.md`, built from the template's `AGENTS.md`: from "Project layout" on, with its own head, without
/// the rules about committing (the app does not manage Git here), with the entry file instead of `model.py` and the package
/// list in `.soma/`. `skills`: the current list of skills (between its markers), else the empty one of the template.
pub fn folder_section(
    template: &Path,
    entry: &str,
    plain: bool,
    skills_block: Option<&str>,
) -> String {
    let tpl = read(&template.join("AGENTS.md"))
        .unwrap_or_default()
        .replace("\r\n", "\n");
    let mut body = match tpl.find("## Project layout") {
        Some(at) => tpl[at..].to_string(),
        None => tpl.clone(),
    };
    // the git section, up to the next "## " heading
    if let Some(a) = body.find("## Version history (git)\n") {
        let from = a + "## Version history (git)\n".len();
        if let Some(rel) = body[from..].find("\n## ") {
            body = format!("{}{}{}", &body[..a], FOLDER_GIT, &body[from + rel..]);
        }
    }
    body = body.replace("`requirements.txt`", &format!("`{FOLDER_REQUIREMENTS}`"));
    if entry != "model.py" {
        body = body.replace("model.py", entry);
    }
    if let Some(sk) = skills_block {
        if let (Some(a), Some(z)) = (body.find(skills::BEGIN), body.find(skills::END)) {
            if z > a {
                body = format!("{}{}{}", &body[..a], sk, &body[z + skills::END.len()..]);
            }
        }
    }
    let mut head = vec![
        FOLDER_BEGIN.to_string(),
        "# SOMA (written by the app, do not edit this section)".into(),
        String::new(),
        "The SOMA app writes and replaces everything between the two `soma:folder` markers. The rest of this file belongs to the folder.".into(),
        String::new(),
        format!("A person designs a 3D model with code in this folder, together with you. The model is written in Python with CadQuery, the entry point is `{entry}`. The SOMA app shows the result in a 3D viewer next to the terminal."),
        String::new(),
    ];
    if plain {
        head.push(format!("`{entry}` is a plain CadQuery script (`show_object` or `result`). SOMA builds it in a compatibility mode. Keep its style and leave rules 1, 2 and 9 aside unless the user asks to switch to `add_part`."));
        head.push(String::new());
    }
    format!("{}{}\n{FOLDER_END}", head.join("\n"), body.trim())
}

/// The current list of skills in the section, with its markers.
fn current_skills(section: &str) -> Option<String> {
    let (a, z) = (section.find(skills::BEGIN)?, section.find(skills::END)?);
    (z > a).then(|| section[a..z + skills::END.len()].to_string())
}

/// The text with the section: replaces an existing one, else appended (line endings as in the file).
fn with_section(cur: Option<&str>, section: impl Fn(Option<&str>) -> String) -> String {
    let Some(cur) = cur else {
        return format!("{}\n", section(None));
    };
    let eol = if cur.contains("\r\n") { "\r\n" } else { "\n" };
    let norm = cur.replace("\r\n", "\n");
    let next = match (norm.find(FOLDER_BEGIN), norm.find(FOLDER_END)) {
        (Some(a), Some(z)) if z > a => {
            let old = current_skills(&norm[a..z]);
            format!(
                "{}{}{}",
                &norm[..a],
                section(old.as_deref()),
                &norm[z + FOLDER_END.len()..]
            )
        }
        _ => format!("{}\n\n{}\n", norm.trim_end(), section(None)),
    };
    next.replace('\n', eol)
}

fn has_section(text: Option<&str>) -> bool {
    text.is_some_and(|t| t.contains(FOLDER_BEGIN) && t.contains(FOLDER_END))
}

fn has_claude_ref(text: Option<&str>) -> bool {
    text.is_some_and(|t| t.to_lowercase().contains(&CLAUDE_REF.to_lowercase()))
}

/// Python files directly in the folder, for the question about the entry file.
pub fn top_level_scripts(dir: &Path) -> Vec<String> {
    let mut out: Vec<String> = fs::read_dir(dir)
        .map(|r| {
            r.flatten()
                .filter(|e| e.file_type().is_ok_and(|t| t.is_file()))
                .map(|e| e.file_name().to_string_lossy().into_owned())
                .filter(|n| n.to_lowercase().ends_with(".py"))
                .collect()
        })
        .unwrap_or_default();
    out.sort();
    out
}

/// What the setup of a folder would do, as lines for the question. Both empty: the folder is set up already.
#[derive(Debug, Clone, PartialEq)]
pub struct FolderPlan {
    pub dir: PathBuf,
    /// The entry file relative to the folder (with `/`).
    pub entry: String,
    /// Create `model.py` from the template.
    pub create_model: bool,
    pub create: Vec<String>,
    pub change: Vec<String>,
}

impl FolderPlan {
    pub fn needs_question(&self) -> bool {
        !self.create.is_empty() || !self.change.is_empty()
    }

    /// The text under the question: what is created, what is changed, what stays.
    pub fn detail(&self) -> String {
        let mut lines: Vec<String> = Vec::new();
        if !self.create.is_empty() {
            lines.push("Creates:".into());
            lines.extend(self.create.iter().map(|l| format!("  {l}")));
        }
        if !self.change.is_empty() {
            if !lines.is_empty() {
                lines.push(String::new());
            }
            lines.push("Changes:".into());
            lines.extend(self.change.iter().map(|l| format!("  {l}")));
            lines.push(String::new());
            lines.push("Changed files are backed up first.".into());
        }
        lines.push(String::new());
        lines.push("Your other files stay as they are. SOMA does not create a Git repository or commit here.".into());
        lines.join("\n")
    }

    pub fn message(&self) -> String {
        let name = self
            .dir
            .file_name()
            .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
        if self.change.is_empty() {
            format!("LazyCAD creates files in {name}.")
        } else {
            format!("LazyCAD creates and changes files in {name}.")
        }
    }
}

/// What the setup writes must have the right kind: `.soma` and `.soma/skills` folders, the other paths files. Otherwise
/// say what is wrong before anything is written, instead of failing halfway.
pub fn preflight_folder(dir: &Path) -> Result<(), String> {
    let soma = resolve_inside(dir, ".soma")?;
    if fs::symlink_metadata(&soma).is_ok() && !soma.is_dir() {
        return Err(".soma exists but is not a folder.".into());
    }
    let skills_dir = resolve_inside(dir, ".soma/skills")?;
    if skills_dir.exists() && !skills_dir.is_dir() {
        return Err(".soma/skills exists but is not a folder.".into());
    }
    for rel in [
        ".soma/project.json",
        ".soma/.gitignore",
        "AGENTS.md",
        "CLAUDE.md",
    ] {
        let file = resolve_inside(dir, rel)?;
        if file.exists() && !file.is_file() {
            return Err(format!("{rel} exists but is not a file."));
        }
    }
    Ok(())
}

/// The folder must not be the app's data folder, inside it, or hold it.
pub fn check_location(dir: &Path, user_data: &Path) -> Result<(), String> {
    let real = |p: &Path| fs::canonicalize(p).unwrap_or_else(|_| p.to_path_buf());
    let (d, u) = (real(dir), real(user_data));
    if d.starts_with(&u) || u.starts_with(&d) {
        return Err("This folder holds the app data of LazyCAD. Choose another folder.".into());
    }
    Ok(())
}

/// How the entry file of a folder is found: known, or the person has to choose.
#[derive(Debug, Clone, PartialEq)]
pub enum EntryChoice {
    /// `create_model`: no file there, the template's `model.py` is created.
    Known { entry: String, create_model: bool },
    /// The folder has no `model.py` but other scripts: "Choose script ...", "Create model.py" or "Cancel".
    Ask { scripts: Vec<String> },
}

/// Is `rel` inside `dir`, also after following links?
pub fn within(dir: &Path, rel: &str) -> bool {
    resolve_inside(dir, rel).is_ok()
}

/// Looks for the entry file: the one in `.soma/project.json` if it is there, else `model.py`, else a question.
pub fn find_entry(dir: &Path) -> EntryChoice {
    let known = read_json(&dir.join(".soma/project.json"))
        .and_then(|p| p["entry"].as_str().map(String::from))
        .filter(|e| !e.is_empty() && within(dir, e) && dir.join(e).exists());
    if let Some(entry) = known {
        return EntryChoice::Known {
            entry,
            create_model: false,
        };
    }
    if dir.join("model.py").exists() {
        return EntryChoice::Known {
            entry: "model.py".into(),
            create_model: false,
        };
    }
    let scripts = top_level_scripts(dir);
    if scripts.is_empty() {
        EntryChoice::Known {
            entry: "model.py".into(),
            create_model: true,
        }
    } else {
        EntryChoice::Ask { scripts }
    }
}

/// The entry file the person chose with "Choose script ...", relative to the folder with `/`. It must be inside.
pub fn entry_from_pick(dir: &Path, file: &Path) -> Result<String, String> {
    let rel = file
        .strip_prefix(dir)
        .map_err(|_| "The script must be inside the folder.".to_string())?;
    let rel = rel
        .components()
        .map(|c| c.as_os_str().to_string_lossy().into_owned())
        .collect::<Vec<_>>()
        .join("/");
    if rel.is_empty() || !within(dir, &rel) {
        return Err("The script must be inside the folder.".into());
    }
    Ok(rel)
}

/// What "Open folder" would create and change in `dir`. Only reads. Errors for a folder that does not fit.
pub fn plan_folder(dir: &Path, entry: &str, create_model: bool) -> Result<FolderPlan, String> {
    preflight_folder(dir)?;
    let (mut create, mut change) = (Vec::new(), Vec::new());
    let pj_file = dir.join(".soma/project.json");
    let pj = read_json(&pj_file);
    if !dir.join(".soma").exists() {
        create.push(
            ".soma/  app data, cache and skills (intermediate results are ignored by Git)".into(),
        );
    } else if pj.is_none() && pj_file.exists() {
        change.push(".soma/project.json  replaces a file that cannot be read".to_string());
    } else if pj.is_none() {
        create.push(".soma/project.json  ID and settings of the model".to_string());
    } else if pj.as_ref().is_some_and(|p| p["entry"] != entry) {
        change.push(format!(".soma/project.json  entry point {entry}"));
    }
    if create_model {
        create.push("model.py  a model from the template with an example part".into());
    }
    if !is_full_model(dir) {
        let agents = read(&dir.join("AGENTS.md"));
        if agents.is_none() {
            create.push("AGENTS.md  instructions for the agent".into());
        } else if !has_section(agents.as_deref()) {
            change.push("AGENTS.md  adds a section for LazyCAD at the end".into());
        }
        let claude = read(&dir.join("CLAUDE.md"));
        if claude.is_none() {
            create.push("CLAUDE.md  points Claude Code to AGENTS.md".into());
        } else if !has_claude_ref(claude.as_deref()) {
            change.push("CLAUDE.md  adds a line that points to AGENTS.md".into());
        }
    }
    if (!create.is_empty() || !change.is_empty()) && !dir.join("output").exists() {
        create.push("output/  the result of each build (model.step)".into());
    }
    Ok(FolderPlan {
        dir: dir.to_path_buf(),
        entry: entry.to_string(),
        create_model,
        create,
        change,
    })
}

/// A copy of a file of the user in the backups, before the app changes it.
fn backup_file(file: &Path, backup_dir: &Path) -> std::io::Result<()> {
    fs::create_dir_all(backup_dir)?;
    fs::copy(file, backup_dir.join(file.file_name().unwrap_or_default()))?;
    Ok(())
}

/// Where the app finds what it copies into a folder.
pub struct FolderEnv<'a> {
    pub ws: &'a Workspace,
    pub template: &'a Path,
    pub skills: &'a SkillDirs,
}

fn same_dir(a: &Path, b: &Path) -> bool {
    let real = |p: &Path| {
        fs::canonicalize(p)
            .unwrap_or_else(|_| p.to_path_buf())
            .to_string_lossy()
            .to_lowercase()
    };
    real(a) == real(b)
}

/// Sets up the folder by `plan` and returns the id of the model and whether it is a new one. An id from
/// `.soma/project.json` stays, unless another folder or a working folder of the app has it already (a copied folder): then a
/// new one. Changed files go to the backups first.
pub fn apply_folder(env: &FolderEnv, plan: &FolderPlan) -> Result<(String, bool), String> {
    let dir = &plan.dir;
    let entry = &plan.entry;
    // Again: the folder may have changed while the question was open
    preflight_folder(dir)?;
    let pj_file = resolve_inside(dir, ".soma/project.json")?;
    let old = read_json(&pj_file).filter(Value::is_object);
    let taken = |id: &str| -> bool {
        match env.ws.folder_of(id) {
            Some(other) => other.exists() && !same_dir(&other, dir),
            None => env.ws.dirs.workspaces().join(id).exists(),
        }
    };
    let old_id = old
        .as_ref()
        .and_then(|o| o["id"].as_str())
        .filter(|id| is_project_id(id))
        .map(String::from);
    let keep = old_id.as_deref().filter(|id| !taken(id));
    let id = keep.map_or_else(|| uuid::Uuid::new_v4().to_string(), String::from);
    let backup_dir = env.ws.dirs.backups().join(format!(
        "{id}-folder-{}",
        crate::fsutil::iso_stamp().replace([':', '.'], "-")
    ));
    let full = is_full_model(dir);
    let io = |e: std::io::Error| e.to_string();

    // The user or the agent may have written a model.py while the question was open: that one stays
    if plan.create_model {
        let target = resolve_inside(dir, "model.py")?;
        if !target.exists() {
            fs::copy(env.template.join("model.py"), &target).map_err(io)?;
        }
    }
    fs::create_dir_all(dir.join(".soma")).map_err(io)?;
    let ignore = dir.join(".soma/.gitignore");
    if !full && !ignore.exists() {
        fs::write(&ignore, SOMA_GITIGNORE).map_err(io)?;
    }

    let mut pj: Map<String, Value> = match &old {
        Some(Value::Object(o)) => {
            let mut o = o.clone();
            o.insert("id".into(), json!(id));
            o.insert("entry".into(), json!(entry));
            o
        }
        _ => {
            let name = dir.file_name().map_or_else(
                || "Folder".to_string(),
                |n| n.to_string_lossy().into_owned(),
            );
            let mut o = Map::new();
            o.insert("id".into(), json!(id));
            o.insert("name".into(), json!(name));
            o.insert("api_version".into(), json!(API_VERSION));
            o.insert("app_version".into(), json!(env.ws.soma_version));
            o.insert("entry".into(), json!(entry));
            o.insert("main_output".into(), json!("output/model.step"));
            o.insert("created".into(), json!(crate::fsutil::iso_now()));
            o.insert("requirements".into(), json!(FOLDER_REQUIREMENTS));
            o
        }
    };
    let write_pj = match &old {
        None => true,
        Some(o) => o["id"] != json!(id) || o["entry"] != json!(entry),
    };
    // Like AGENTS.md: a project.json that gets replaced (also one that cannot be read) goes into the backups first
    if write_pj && pj_file.exists() {
        backup_file(&pj_file, &backup_dir).map_err(io)?;
    }

    if !full {
        write_folder_files(env, dir, entry, &backup_dir)?;
        // Skills by the defaults (E46), only at the first setup. Their list goes into the section of AGENTS.md
        if old.is_none() {
            let sk = skills::apply_default_skills(
                dir,
                env.skills,
                &env.ws.dirs.skill_backups(&id),
                &env.ws.get_skill_defaults(),
            );
            let all: Vec<String> = sk.always.iter().chain(&sk.demand).cloned().collect();
            let stamps = skills::copy_stamps(dir, &all);
            if !sk.always.is_empty() {
                pj.insert("skills".into(), json!(sk.always));
            }
            if !sk.demand.is_empty() {
                pj.insert("skills_on_demand".into(), json!(sk.demand));
            }
            if !stamps.is_empty() {
                pj.insert("skill_copies".into(), json!(stamps));
            }
        }
    }
    // Written once at the end, with the skills
    if write_pj {
        let text = serde_json::to_string_pretty(&Value::Object(pj)).map_err(|e| e.to_string())?;
        write_atomic(&pj_file, &text).map_err(io)?;
    }
    Ok((id.clone(), old.is_some() && keep.is_none()))
}

/// `AGENTS.md` with the section and `CLAUDE.md` with the pointer, as far as needed. Changed files are backed up first.
fn write_folder_files(
    env: &FolderEnv,
    dir: &Path,
    entry: &str,
    backup_dir: &Path,
) -> Result<(), String> {
    let io = |e: std::io::Error| e.to_string();
    let agents_file = dir.join("AGENTS.md");
    let plain = is_plain_script(&dir.join(entry));
    let cur = read(&agents_file);
    let next = with_section(cur.as_deref(), |sk| {
        folder_section(env.template, entry, plain, sk)
    });
    if cur.as_deref() != Some(next.as_str()) {
        if cur.is_some() {
            backup_file(&agents_file, backup_dir).map_err(io)?;
        }
        write_atomic(&agents_file, &next).map_err(io)?;
    }
    let claude_file = dir.join("CLAUDE.md");
    let claude = read(&claude_file);
    match claude {
        None => write_atomic(&claude_file, &format!("{CLAUDE_REF}\n")).map_err(io)?,
        Some(c) if !has_claude_ref(Some(&c)) => {
            backup_file(&claude_file, backup_dir).map_err(io)?;
            let eol = if c.contains("\r\n") { "\r\n" } else { "\n" };
            write_atomic(
                &claude_file,
                &format!(
                    "{}{eol}{eol}<!-- SOMA: instructions for the 3D model are in AGENTS.md -->{eol}{CLAUDE_REF}{eol}",
                    c.trim_end()
                ),
            )
            .map_err(io)?;
        }
        Some(_) => {}
    }
    Ok(())
}

/// On opening: bring the section in `AGENTS.md` up to this app (new template, other entry file). Only when it is there; the
/// list of skills stays. The old text goes to the backups. A removed section stays removed: "Open folder" asks again.
pub fn refresh_section(env: &FolderEnv, dir: &Path, entry: &str, id: &str) {
    let agents_file = dir.join("AGENTS.md");
    let cur = read(&agents_file);
    if !has_section(cur.as_deref()) {
        return;
    }
    let plain = is_plain_script(&dir.join(entry));
    let next = with_section(cur.as_deref(), |sk| {
        folder_section(env.template, entry, plain, sk)
    });
    if Some(next.as_str()) == cur.as_deref() {
        return;
    }
    let backup = env.ws.dirs.backups().join(format!(
        "{id}-folder-{}",
        crate::fsutil::iso_stamp().replace([':', '.'], "-")
    ));
    if backup_file(&agents_file, &backup).is_ok() {
        let _ = write_atomic(&agents_file, &next);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::paths::AppDirs;

    struct Rig {
        _root: tempfile::TempDir,
        ws: Workspace,
        template: PathBuf,
        skills: SkillDirs,
        folder: PathBuf,
    }

    fn rig() -> Rig {
        let root = tempfile::tempdir().unwrap();
        let p = root.path();
        let template = p.join("template");
        fs::create_dir_all(&template).unwrap();
        fs::write(template.join("model.py"), "# template model\n").unwrap();
        fs::write(
            template.join("AGENTS.md"),
            format!(
                "{TEMPLATE_HEAD} - do not edit)\n\nIntro.\n\n## Project layout\n\n- `model.py` builds it\n- `requirements.txt` lists packages\n\n## Version history (git)\n\nCommit often.\n\n## Skills\n\n{}\n{}\n\n## Last\n\nEnd.\n",
                skills::BEGIN,
                skills::END
            ),
        )
        .unwrap();
        let (b, u) = (p.join("bundled"), p.join("user"));
        fs::create_dir_all(&b).unwrap();
        fs::create_dir_all(&u).unwrap();
        let folder = p.join("repo");
        fs::create_dir_all(&folder).unwrap();
        Rig {
            ws: Workspace::new(AppDirs::new(p.join("data")), "9.9.9"),
            skills: SkillDirs {
                bundled: b,
                user: u,
            },
            template,
            folder,
            _root: root,
        }
    }

    fn env(r: &Rig) -> FolderEnv<'_> {
        FolderEnv {
            ws: &r.ws,
            template: &r.template,
            skills: &r.skills,
        }
    }

    #[test]
    fn empty_folder_plan_lists_everything_and_apply_writes_it() {
        let r = rig();
        let EntryChoice::Known {
            entry,
            create_model,
        } = find_entry(&r.folder)
        else {
            panic!("an empty folder has a known entry");
        };
        assert!(create_model);
        let plan = plan_folder(&r.folder, &entry, create_model).unwrap();
        assert!(plan.needs_question());
        assert!(plan.create.iter().any(|l| l.starts_with(".soma/ ")));
        assert!(plan.create.iter().any(|l| l.starts_with("model.py")));
        assert!(plan.create.iter().any(|l| l.starts_with("AGENTS.md")));
        assert!(plan.create.iter().any(|l| l.starts_with("CLAUDE.md")));
        assert!(plan.change.is_empty());
        let (id, new_id) = apply_folder(&env(&r), &plan).unwrap();
        assert!(!new_id);
        let agents = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        assert!(agents.contains(FOLDER_BEGIN) && agents.contains(FOLDER_END));
        assert!(agents.contains("`.soma/requirements.txt`"));
        assert!(
            !agents.contains("Commit often."),
            "the template's git rules are replaced"
        );
        assert!(agents.contains("does not manage Git"));
        assert_eq!(
            fs::read_to_string(r.folder.join("CLAUDE.md")).unwrap(),
            "@AGENTS.md\n"
        );
        assert!(
            fs::read_to_string(r.folder.join(".soma/.gitignore"))
                .unwrap()
                .contains("model.glb")
        );
        let pj = read_json(&r.folder.join(".soma/project.json")).unwrap();
        assert_eq!(pj["id"], json!(id));
        assert_eq!(pj["entry"], "model.py");
        assert_eq!(pj["requirements"], FOLDER_REQUIREMENTS);
        assert_eq!(
            fs::read_to_string(r.folder.join("model.py")).unwrap(),
            "# template model\n"
        );
        // set up now: the second plan asks nothing, apply keeps the id
        let again = plan_folder(&r.folder, "model.py", false).unwrap();
        assert!(!again.needs_question(), "{again:?}");
        let (id2, _) = apply_folder(&env(&r), &again).unwrap();
        assert_eq!(id2, id);
    }

    #[test]
    fn existing_agents_and_claude_files_are_backed_up_and_extended() {
        let r = rig();
        fs::write(r.folder.join("model.py"), "import cadquery as cq\n").unwrap();
        fs::write(r.folder.join("AGENTS.md"), "# My repo\n\nRules of mine.\n").unwrap();
        fs::write(r.folder.join("CLAUDE.md"), "Be brief.\n").unwrap();
        let plan = plan_folder(&r.folder, "model.py", false).unwrap();
        assert!(plan.change.iter().any(|l| l.starts_with("AGENTS.md")));
        assert!(plan.change.iter().any(|l| l.starts_with("CLAUDE.md")));
        assert!(plan.detail().contains("backed up first"));
        let (id, _) = apply_folder(&env(&r), &plan).unwrap();
        let agents = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        assert!(agents.starts_with("# My repo\n\nRules of mine.\n"));
        assert!(agents.contains(FOLDER_BEGIN));
        let claude = fs::read_to_string(r.folder.join("CLAUDE.md")).unwrap();
        assert!(claude.starts_with("Be brief.") && claude.trim_end().ends_with("@AGENTS.md"));
        // the originals are in the backups
        let backups: Vec<_> = fs::read_dir(r.ws.dirs.backups())
            .unwrap()
            .flatten()
            .filter(|e| e.file_name().to_string_lossy().starts_with(&id))
            .collect();
        assert_eq!(backups.len(), 1);
        let b = backups[0].path();
        assert_eq!(
            fs::read_to_string(b.join("AGENTS.md")).unwrap(),
            "# My repo\n\nRules of mine.\n"
        );
        assert_eq!(
            fs::read_to_string(b.join("CLAUDE.md")).unwrap(),
            "Be brief.\n"
        );
        // a second apply replaces the section instead of adding another
        let again = plan_folder(&r.folder, "model.py", false).unwrap();
        apply_folder(&env(&r), &again).unwrap();
        let agents = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        assert_eq!(agents.matches(FOLDER_BEGIN).count(), 1);
    }

    #[test]
    fn entry_choice_asks_when_there_are_other_scripts() {
        let r = rig();
        fs::write(r.folder.join("bracket.py"), "show_object(x)\n").unwrap();
        fs::write(r.folder.join("notes.txt"), "x").unwrap();
        assert_eq!(
            find_entry(&r.folder),
            EntryChoice::Ask {
                scripts: vec!["bracket.py".into()]
            }
        );
        let rel = entry_from_pick(&r.folder, &r.folder.join("bracket.py")).unwrap();
        assert_eq!(rel, "bracket.py");
        assert!(entry_from_pick(&r.folder, Path::new("/elsewhere/x.py")).is_err());
        // a plain script gets the compatibility note in the section
        let plan = plan_folder(&r.folder, &rel, false).unwrap();
        apply_folder(&env(&r), &plan).unwrap();
        let agents = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        assert!(agents.contains("`bracket.py` is a plain CadQuery script"));
        assert!(agents.contains("the entry point is `bracket.py`"));
        assert!(!agents.contains("model.py"));
    }

    #[test]
    fn full_models_keep_their_agents_file() {
        let r = rig();
        fs::copy(r.template.join("AGENTS.md"), r.folder.join("AGENTS.md")).unwrap();
        fs::write(r.folder.join("model.py"), "x=1\n").unwrap();
        let before = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        let plan = plan_folder(&r.folder, "model.py", false).unwrap();
        assert!(plan.change.is_empty());
        apply_folder(&env(&r), &plan).unwrap();
        assert_eq!(
            fs::read_to_string(r.folder.join("AGENTS.md")).unwrap(),
            before
        );
        assert!(!r.folder.join("CLAUDE.md").exists());
        assert!(!r.folder.join(".soma/.gitignore").exists());
    }

    #[test]
    fn copied_folder_with_a_taken_id_gets_a_new_one() {
        let r = rig();
        let first = rig();
        // the id of `r.folder` belongs to another folder that exists
        let id = uuid::Uuid::new_v4().to_string();
        let other = r.folder.parent().unwrap().join("other");
        fs::create_dir_all(&other).unwrap();
        r.ws.register_folder(&id, &other).unwrap();
        fs::create_dir_all(r.folder.join(".soma")).unwrap();
        fs::write(
            r.folder.join(".soma/project.json"),
            serde_json::to_string(&json!({"id": id, "name": "Copy", "entry": "model.py"})).unwrap(),
        )
        .unwrap();
        fs::write(r.folder.join("model.py"), "x=1\n").unwrap();
        let _ = first;
        let plan = plan_folder(&r.folder, "model.py", false).unwrap();
        let (new, changed) = apply_folder(&env(&r), &plan).unwrap();
        assert!(changed);
        assert_ne!(new, id);
        // the old project.json is in the backups
        assert!(
            fs::read_dir(r.ws.dirs.backups())
                .unwrap()
                .flatten()
                .any(|e| e.path().join("project.json").exists())
        );
    }

    #[test]
    fn preflight_names_the_wrong_kind() {
        let r = rig();
        fs::write(r.folder.join(".soma"), "a file").unwrap();
        assert_eq!(
            plan_folder(&r.folder, "model.py", false).unwrap_err(),
            ".soma exists but is not a folder."
        );
        fs::remove_file(r.folder.join(".soma")).unwrap();
        fs::create_dir_all(r.folder.join("AGENTS.md")).unwrap();
        assert_eq!(
            plan_folder(&r.folder, "model.py", false).unwrap_err(),
            "AGENTS.md exists but is not a file."
        );
    }

    #[test]
    fn app_data_folder_is_refused() {
        let r = rig();
        let data = r._root.path().join("data");
        fs::create_dir_all(data.join("sub")).unwrap();
        assert!(check_location(&data, &data).is_err());
        assert!(check_location(&data.join("sub"), &data).is_err());
        assert!(check_location(r._root.path(), &data).is_err());
        assert!(check_location(&r.folder, &data).is_ok());
    }

    #[test]
    fn refresh_updates_an_existing_section_only() {
        let r = rig();
        fs::write(r.folder.join("model.py"), "x=1\n").unwrap();
        // no section: nothing is written
        fs::write(r.folder.join("AGENTS.md"), "mine\n").unwrap();
        refresh_section(&env(&r), &r.folder, "model.py", "id1");
        assert_eq!(
            fs::read_to_string(r.folder.join("AGENTS.md")).unwrap(),
            "mine\n"
        );
        // an old section is replaced, the text around it stays
        fs::write(
            r.folder.join("AGENTS.md"),
            format!("top\n\n{FOLDER_BEGIN}\nold text\n{FOLDER_END}\n\nbottom\n"),
        )
        .unwrap();
        refresh_section(&env(&r), &r.folder, "model.py", "id1");
        let t = fs::read_to_string(r.folder.join("AGENTS.md")).unwrap();
        assert!(t.starts_with("top\n") && t.trim_end().ends_with("bottom"));
        assert!(!t.contains("old text") && t.contains("Project layout"));
    }
}
