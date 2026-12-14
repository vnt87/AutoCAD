//! The skill library of the Settings window (`app/src/main/skilllibrary.ts`, E78): create your own skills, edit built-in
//! ones, import files. Everything lands in the folder of the user's own skills; the bundled ones stay untouched. What is
//! replaced or removed goes into the backup first (nothing is lost silently). Models are only affected when a skill is
//! copied there again: their copies in `.soma/skills/` stay as they are.

use crate::files::backup_text;
use crate::fsutil::write_atomic;
use crate::skills::{
    self, LibSkill, MAX_BYTES, SkillDirs, SkillMode, SkillSource, norm, parse_mode, parse_var,
};
use crate::workspace::is_skill_id;
use serde_json::json;
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::{Path, PathBuf};

/// Fingerprint of a bundled version (line endings do not matter): `skill_bases` keeps it for edited skills.
pub fn text_hash(t: &str) -> String {
    let d = Sha256::digest(norm(t).as_bytes());
    d.iter().take(8).map(|b| format!("{b:02x}")).collect()
}

fn file_of(dirs: &SkillDirs, id: &str) -> PathBuf {
    dirs.user.join(format!("{id}.md"))
}

fn read_own(dirs: &SkillDirs, id: &str) -> Option<String> {
    skills::read_skill_file(&file_of(dirs, id))
}

fn bundled_text(dirs: &SkillDirs, id: &str) -> Option<String> {
    skills::skills_in(&dirs.bundled).remove(id).map(|p| p.text)
}

fn backup(dir: &Path, id: &str, text: &str) -> Result<PathBuf, String> {
    backup_text(dir, &format!("{id}.md"), text).map_err(|e| format!("The backup failed: {e}"))
}

/// Ids that are taken: the library's skills and every file of the own folder, readable or not.
fn taken_ids(dirs: &SkillDirs) -> BTreeSet<String> {
    let mut out: BTreeSet<String> = skills::library_skills(dirs).into_keys().collect();
    if let Ok(rd) = fs::read_dir(&dirs.user) {
        for e in rd.flatten() {
            let n = e.file_name().to_string_lossy().to_lowercase();
            out.insert(n.strip_suffix(".md").unwrap_or(&n).to_string());
        }
    }
    out
}

fn unique_id(base: &str, taken: &BTreeSet<String>) -> String {
    let v: Vec<&String> = taken.iter().collect();
    crate::shared::unique_skill_id(base.to_string(), json!({ "$set": v }))
        .unwrap_or_else(|_| format!("{base}-2"))
}

fn id_from(title: &str) -> String {
    crate::shared::skill_id_from(title.to_string()).unwrap_or_else(|_| "skill".into())
}

/// One row of the library list.
#[derive(Debug, Clone, PartialEq)]
pub struct LibRow {
    pub id: String,
    pub title: String,
    pub summary: String,
    pub category: String,
    pub order: f64,
    pub source: SkillSource,
    /// The level for new models: the user's choice, else the header's.
    pub default_mode: SkillMode,
    /// The header's own level (what "no entry" means).
    pub factory_mode: SkillMode,
    /// An edited skill rests on a bundled version that has changed since.
    pub newer_builtin: bool,
}

/// A file of the own folder the app does not read, with the reason (reported, not renamed, E28).
#[derive(Debug, Clone, PartialEq)]
pub struct IgnoredFile {
    pub name: String,
    pub reason: String,
}

pub fn ignored_files(dir: &Path) -> Vec<IgnoredFile> {
    let Ok(rd) = fs::read_dir(dir) else {
        return Vec::new();
    };
    let mut names: Vec<String> = rd
        .flatten()
        .map(|e| e.file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    let mut out = Vec::new();
    for name in names {
        let Some(id) = name
            .strip_suffix(".md")
            .or_else(|| name.strip_suffix(".MD"))
        else {
            continue;
        };
        if !is_skill_id(id) {
            out.push(IgnoredFile {
                name: name.clone(),
                reason: format!(
                    "File names may only contain lowercase letters, digits and \u{201c}-\u{201d}, for example {}.md.",
                    id_from(id)
                ),
            });
            continue;
        }
        let Ok(meta) = fs::metadata(dir.join(&name)) else {
            out.push(IgnoredFile {
                name,
                reason: "The file cannot be read.".into(),
            });
            continue;
        };
        if !meta.is_file() {
            continue;
        }
        if meta.len() > MAX_BYTES {
            out.push(IgnoredFile {
                name,
                reason: format!("Larger than {} KB.", MAX_BYTES / 1024),
            });
        } else if skills::read_skill_file(&dir.join(&name)).is_none() {
            out.push(IgnoredFile {
                name,
                reason: "The file cannot be read.".into(),
            });
        }
    }
    out
}

/// The library for the Settings, sorted like the panel. `defaults`: levels for new models (state.json), `bases`:
/// fingerprints of the bundled versions edited skills rest on.
pub fn library_rows(
    dirs: &SkillDirs,
    defaults: &BTreeMap<String, String>,
    bases: &BTreeMap<String, String>,
) -> Vec<LibRow> {
    let bundled = skills::skills_in(&dirs.bundled);
    let lib: Vec<LibSkill> = skills::library_skills(dirs).into_values().collect();
    let mut parsed: Vec<skills::Parsed> = lib.iter().map(|l| l.skill.clone()).collect();
    skills::sort_skills(&mut parsed);
    parsed
        .into_iter()
        .filter_map(|p| {
            let l = lib.iter().find(|l| l.skill.id == p.id)?;
            let b = bundled.get(&p.id);
            Some(LibRow {
                id: p.id.clone(),
                title: p.title.clone(),
                summary: p.summary.clone(),
                category: p.category.clone(),
                order: p.order,
                source: l.source,
                default_mode: defaults
                    .get(&p.id)
                    .map_or(p.default_mode, |m| parse_mode(Some(m))),
                factory_mode: p.default_mode,
                newer_builtin: l.source == SkillSource::Edited
                    && b.is_some_and(|b| {
                        bases.get(&p.id).is_some_and(|h| *h != text_hash(&b.text))
                    }),
            })
        })
        .collect()
}

/// What the editor loads: the text, where it comes from, and the bundled text to compare ("Reset").
#[derive(Debug, Clone, PartialEq)]
pub struct LibText {
    pub id: String,
    pub source: SkillSource,
    pub text: String,
    pub builtin: Option<String>,
}

pub fn read_library_skill(dirs: &SkillDirs, id: &str) -> Result<LibText, String> {
    let s = if is_skill_id(id) {
        skills::library_skills(dirs).remove(id)
    } else {
        None
    };
    let s =
        s.ok_or_else(|| format!("The skill \u{201c}{id}\u{201d} does not exist (any more)."))?;
    Ok(LibText {
        id: id.into(),
        source: s.source,
        text: s.skill.text,
        builtin: bundled_text(dirs, id),
    })
}

/// Checks of a skill text for the hints while typing. Errors stop saving, the rest are hints: the skill works, only
/// something is missing in the panel or in AGENTS.md (reported, not repaired).
#[derive(Debug, Clone, Default, PartialEq)]
pub struct SkillCheck {
    pub errors: Vec<String>,
    pub warnings: Vec<String>,
}

const KNOWN_KEYS: [&str; 8] = [
    "title", "name", "summary", "order", "category", "default", "when", "topics",
];
const MODE_WORDS: [&str; 15] = [
    "always",
    "immer",
    "on",
    "an",
    "yes",
    "ja",
    "true",
    "off",
    "aus",
    "no",
    "nein",
    "false",
    "on-demand",
    "demand",
    "on demand",
];

pub fn check_skill_text(raw: &str) -> SkillCheck {
    let mut out = SkillCheck::default();
    let text = norm(raw);
    if text.trim().is_empty() {
        out.errors.push("The skill is empty.".into());
    }
    if raw.len() as u64 > MAX_BYTES {
        out.errors.push(format!(
            "The skill is larger than {} KB. Agents read every word: keep it short.",
            MAX_BYTES / 1024
        ));
    }
    if !out.errors.is_empty() {
        return out;
    }
    let front = skills::front(&text);
    let mut meta: BTreeMap<String, String> = BTreeMap::new();
    let mut vars: Vec<String> = Vec::new();
    // Text in which placeholders work: the header without comments and settings, plus the content.
    let mut used = front.map_or_else(|| text.clone(), |(_, len)| text[len..].to_string());
    match front {
        None => out.warnings.push(
            if text.lines().next().is_some_and(|l| l.trim_end() == "---") {
                "The header starts with \u{201c}---\u{201d} but has no closing \u{201c}---\u{201d} line."
            } else {
                "No header between two \u{201c}---\u{201d} lines: no summary, category, level for new models or settings."
            }
            .into(),
        ),
        Some((head, _)) => {
            for (i, line0) in head.split('\n').enumerate() {
                let line = line0.trim();
                if line.is_empty() || line.starts_with('#') {
                    continue;
                }
                let at = format!("Header line {}", i + 2);
                if line.len() >= 3 && line[..3].eq_ignore_ascii_case("var") {
                    let Some(v) = skills::VAR_LINE.captures(line) else {
                        out.warnings.push(format!("{at}: \u{201c}{line}\u{201d} is not a setting. Write \u{201c}var name: default | unit | label | range or choices\u{201d}, the name in lowercase letters."));
                        continue;
                    };
                    let Some(d) = parse_var(&v[1], &v[2]) else {
                        out.warnings.push(format!(
                            "Setting \u{201c}{}\u{201d}: the default value is missing.",
                            &v[1]
                        ));
                        continue;
                    };
                    if vars.contains(&d.name) {
                        out.warnings.push(format!("Setting \u{201c}{}\u{201d} is declared twice. The app uses the first one.", d.name));
                        continue;
                    }
                    vars.push(d.name.clone());
                    if let (skills::SkillValue::Num(n), false) = (&d.default, d.is_choice()) {
                        if d.min.is_some_and(|m| *n < m) || d.max.is_some_and(|m| *n > m) {
                            out.warnings.push(format!(
                                "Setting \u{201c}{}\u{201d}: the default {n} is outside {}..{}.",
                                d.name,
                                d.min.unwrap_or(f64::NEG_INFINITY),
                                d.max.unwrap_or(f64::INFINITY)
                            ));
                        }
                    }
                    continue;
                }
                let Some((k, v)) = line.split_once(':').filter(|(k, _)| {
                    !k.is_empty()
                        && k.chars().next().is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
                        && k.chars().all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-')
                }) else {
                    out.warnings
                        .push(format!("{at}: \u{201c}{line}\u{201d} is not \u{201c}key: value\u{201d}."));
                    continue;
                };
                if !KNOWN_KEYS.contains(&k) {
                    out.warnings.push(format!("Unknown key \u{201c}{k}\u{201d} in the header. Known keys: {} and var.", KNOWN_KEYS.join(", ")));
                    continue;
                }
                meta.insert(k.to_string(), v.trim().to_string());
                if k != "default" {
                    used.push('\n');
                    used.push_str(v.trim_start());
                }
            }
            let has = |k: &str| meta.get(k).is_some_and(|v| !v.is_empty());
            if !has("summary") {
                out.warnings
                    .push("No \u{201c}summary:\u{201d}: the list shows nothing below the title.".into());
            }
            if !has("category") {
                out.warnings
                    .push("No \u{201c}category:\u{201d}: the skill is listed under \u{201c}Other\u{201d}.".into());
            }
            if !has("when") {
                out.warnings.push("No \u{201c}when:\u{201d}: on \u{201c}On demand\u{201d}, AGENTS.md does not tell the agent when to read the skill.".into());
            }
            if let Some(d) = meta.get("default").filter(|d| !d.is_empty()) {
                if !MODE_WORDS.contains(&d.to_lowercase().as_str()) {
                    out.warnings.push(format!("\u{201c}default: {d}\u{201d} is not a level (always, on-demand or off). New models get the skill \u{201c}On demand\u{201d}."));
                }
            }
            if let Some(o) = meta.get("order").filter(|o| !o.is_empty()) {
                if skills::js_number(o).is_none() {
                    out.warnings
                        .push(format!("\u{201c}order: {o}\u{201d} is not a number."));
                }
            }
        }
    }
    let body = front.map_or(text.as_str(), |(_, len)| &text[len..]);
    let has_heading = body
        .lines()
        .any(|l| l.strip_prefix("# ").is_some_and(|r| !r.trim().is_empty()));
    if !meta.get("title").is_some_and(|t| !t.is_empty()) && !has_heading {
        out.warnings.push("No title: neither \u{201c}title:\u{201d} in the header nor a heading \u{201c}# \u{2026}\u{201d}. The app shows the file name.".into());
    }
    if body.trim().is_empty() {
        out.warnings
            .push("There are no rules below the header.".into());
    }
    let mut placeholders: Vec<String> = Vec::new();
    for c in skills::PLACEHOLDER.captures_iter(&used) {
        if !placeholders.contains(&c[1].to_string()) {
            placeholders.push(c[1].to_string());
        }
    }
    for n in &placeholders {
        if !vars.contains(n) {
            out.warnings.push(format!("\u{201c}{{{{{n}}}}}\u{201d} has no setting (var {n}: \u{2026}). It stays in the text as it is."));
        }
    }
    for n in &vars {
        if !placeholders.contains(n) {
            out.warnings.push(format!("Setting \u{201c}{n}\u{201d} is not used. Write {{{{{n}}}}} where its value belongs."));
        }
    }
    out
}

/// What saving did.
#[derive(Debug, Clone, Default, PartialEq)]
pub struct Saved {
    pub backup: Option<PathBuf>,
    pub warnings: Vec<String>,
    /// New fingerprint for `skill_bases`: `Some(Some(h))` set, `Some(None)` remove, `None` unchanged.
    pub base: Option<Option<String>>,
}

/// Saves a text. `base` is the text the editor loaded: when the file changed since (edited in a file manager), that
/// version goes into the backup first. A text equal to the bundled version leaves no own file (the skill is the built-in
/// again), and the file that was there is kept in the backup.
pub fn save_library_skill(
    dirs: &SkillDirs,
    id: &str,
    text: &str,
    base: Option<&str>,
    backup_dir: &Path,
) -> Result<Saved, String> {
    if !is_skill_id(id) {
        return Err("File names of skills may only contain lowercase letters, digits and \u{201c}-\u{201d}.".into());
    }
    let check = check_skill_text(text);
    if !check.errors.is_empty() {
        return Err(check.errors.join(" "));
    }
    let cur = read_own(dirs, id);
    let builtin = bundled_text(dirs, id);
    let outside = matches!((&cur, base), (Some(c), Some(b)) if norm(c) != norm(b));
    if let Some(b) = &builtin {
        if norm(text) == norm(b) {
            let backed = match &cur {
                Some(c) if norm(c) != norm(b) => Some(backup(backup_dir, id, c)?),
                _ => None,
            };
            if cur.is_some() {
                let _ = fs::remove_file(file_of(dirs, id));
            }
            return Ok(Saved {
                backup: backed,
                warnings: check.warnings,
                base: Some(None),
            });
        }
    }
    let backed = match (&cur, outside) {
        (Some(c), true) => Some(backup(backup_dir, id, c)?),
        _ => None,
    };
    fs::create_dir_all(&dirs.user).map_err(|e| e.to_string())?;
    write_atomic(&file_of(dirs, id), text).map_err(|e| format!("Saving failed: {e}"))?;
    Ok(Saved {
        backup: backed,
        warnings: check.warnings,
        base: builtin.map(|b| Some(text_hash(&b))),
    })
}

/// A template for a new skill (English like all skills, E73). The comments in the header explain the keys.
fn template(title: &str) -> String {
    format!(
        "---\ntitle: {title}\nname: {title}\nsummary: One sentence for the list in the app.\norder: 100\ncategory: My skills\ndefault: on-demand\nwhen: the conversation turns to this topic\ntopics: First topic; Second topic\n# title and summary are shown in the app, name and when in AGENTS.md (\u{201c}Read when \u{2026}\u{201d}).\n# default is the level for new models: always, on-demand or off.\n# A setting the user can change in the app (number with range, or choices), used in the text as {{{{name}}}}:\n# var wall: 2 | mm | Minimum wall | 0.5..10\n# var material: PLA | | Material | PLA, PETG, ABS\n---\n\n# Skill: {title}\n\nRules for the agent. Short and concrete: agents follow short rules better than long explanations.\n\n## First topic\n\n- \u{2026}\n\n## Second topic\n\n- \u{2026}\n"
    )
}

/// A copy under a new name: title and name in the header and the first heading carry the new name.
fn retitle(text: &str, old_title: &str, title: &str) -> String {
    let src = norm(text);
    let (head, body): (String, String) = match skills::front(&src) {
        Some((h, len)) => (h.to_string(), src[len..].to_string()),
        None => (String::new(), format!("\n{src}")),
    };
    let mut head_lines: Vec<String> = head.split('\n').map(String::from).collect();
    for key in ["title", "name"] {
        let pre = format!("{key}:");
        if let Some(l) = head_lines.iter_mut().find(|l| l.starts_with(&pre)) {
            *l = format!("{key}: {title}");
        } else {
            head_lines.insert(0, format!("{key}: {title}"));
        }
    }
    let head = head_lines
        .into_iter()
        .filter(|l| !(l.is_empty() && head.is_empty()))
        .collect::<Vec<_>>()
        .join("\n");
    // Only in the content: the header has comment lines with "#" too
    let mut done = false;
    let body: String = body
        .split('\n')
        .map(|l| {
            if !done && l.starts_with("# ") {
                done = true;
                if l.contains(old_title) {
                    return l.replacen(old_title, title, 1);
                }
            }
            l.to_string()
        })
        .collect::<Vec<_>>()
        .join("\n");
    format!("---\n{head}\n---\n{body}")
}

/// A new skill of your own: from the template or as a copy of `from`. Returns its id.
pub fn create_library_skill(
    dirs: &SkillDirs,
    title: &str,
    from: Option<&str>,
) -> Result<String, String> {
    let name = title.split_whitespace().collect::<Vec<_>>().join(" ");
    if name.is_empty() {
        return Err("Please enter a name for the skill.".into());
    }
    if name.chars().count() > 80 {
        return Err("The name is too long (at most 80 characters).".into());
    }
    let src =
        match from {
            None => None,
            Some(f) => Some(skills::library_skills(dirs).remove(f).ok_or_else(|| {
                format!("The skill \u{201c}{f}\u{201d} does not exist (any more).")
            })?),
        };
    let id = unique_id(&id_from(&name), &taken_ids(dirs));
    let file = file_of(dirs, &id);
    if file.exists() {
        return Err(format!("{id}.md already exists."));
    }
    fs::create_dir_all(&dirs.user).map_err(|e| e.to_string())?;
    let text = match src {
        Some(s) => retitle(&s.skill.text, &s.skill.title, &name),
        None => template(&name),
    };
    write_atomic(&file, &text).map_err(|e| format!("Saving failed: {e}"))?;
    Ok(id)
}

/// Deletes an own skill or resets an edited one to the bundled version. The file goes into the backup. Bundled ones
/// cannot be deleted, only switched off for new models.
pub fn remove_library_skill(
    dirs: &SkillDirs,
    id: &str,
    backup_dir: &Path,
) -> Result<Option<PathBuf>, String> {
    let s = if is_skill_id(id) {
        skills::library_skills(dirs).remove(id)
    } else {
        None
    };
    let Some(s) = s else {
        return Err(format!(
            "The skill \u{201c}{id}\u{201d} does not exist (any more)."
        ));
    };
    if s.source == SkillSource::Builtin {
        return Err("Built-in skills cannot be deleted. Set them to \u{201c}Off\u{201d} for new models instead.".into());
    }
    let backed = match read_own(dirs, id) {
        Some(c) => Some(backup(backup_dir, id, &c)?),
        None => None,
    };
    let _ = fs::remove_file(file_of(dirs, id));
    Ok(backed)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ImportChoice {
    Replace,
    Copy,
    Skip,
}

/// A file whose id exists already: what to do with it is decided by the caller.
#[derive(Debug, Clone)]
pub struct ImportClash {
    pub file: String,
    pub id: String,
    pub title: String,
    pub source: SkillSource,
}

#[derive(Debug, Clone, Default, PartialEq)]
pub struct Imported {
    pub ids: Vec<String>,
    pub warnings: Vec<String>,
    pub backups: Vec<PathBuf>,
    pub bases: BTreeMap<String, String>,
}

/// Imports Markdown files as own skills. The id comes from the file name. When it exists, `ask` decides (replace: the
/// own version goes into the backup; copy: a new id; skip). Unreadable files are skipped and reported.
pub fn import_library_skills(
    dirs: &SkillDirs,
    files: &[PathBuf],
    backup_dir: &Path,
    ask: &mut dyn FnMut(&ImportClash) -> ImportChoice,
) -> Imported {
    let mut out = Imported::default();
    let bundled = skills::skills_in(&dirs.bundled);
    let _ = fs::create_dir_all(&dirs.user);
    for file in files {
        let name = file
            .file_name()
            .map(|n| n.to_string_lossy().into_owned())
            .unwrap_or_default();
        let text = match fs::metadata(file) {
            Ok(m) if m.len() > MAX_BYTES => {
                out.warnings.push(format!(
                    "{name}: larger than {} KB, not imported.",
                    MAX_BYTES / 1024
                ));
                continue;
            }
            Ok(_) => match fs::read_to_string(file) {
                Ok(t) => t,
                Err(e) => {
                    out.warnings.push(format!("{name}: {e}"));
                    continue;
                }
            },
            Err(e) => {
                out.warnings.push(format!("{name}: {e}"));
                continue;
            }
        };
        let check = check_skill_text(&text);
        if !check.errors.is_empty() {
            out.warnings
                .push(format!("{name}: {} Not imported.", check.errors.join(" ")));
            continue;
        }
        let stem = name
            .strip_suffix(".md")
            .or_else(|| name.strip_suffix(".MD"))
            .unwrap_or(&name);
        let mut id = id_from(stem);
        match skills::library_skills(dirs).remove(&id) {
            None => {
                // a file the app could not read (too large) is not replaced silently
                if let Ok(cur) = fs::read_to_string(file_of(dirs, &id)) {
                    match backup(backup_dir, &id, &cur) {
                        Ok(b) => out.backups.push(b),
                        Err(e) => {
                            out.warnings.push(format!("{name}: {e} Not imported."));
                            continue;
                        }
                    }
                }
            }
            Some(existing) => {
                if norm(&existing.skill.text) == norm(&text) {
                    out.warnings.push(format!(
                        "{name}: \u{201c}{}\u{201d} is already there with the same text.",
                        existing.skill.title
                    ));
                    continue;
                }
                let choice = ask(&ImportClash {
                    file: name.clone(),
                    id: id.clone(),
                    title: existing.skill.title.clone(),
                    source: existing.source,
                });
                match choice {
                    ImportChoice::Skip => continue,
                    ImportChoice::Copy => id = unique_id(&id, &taken_ids(dirs)),
                    ImportChoice::Replace => {
                        if let Some(cur) = read_own(dirs, &id) {
                            match backup(backup_dir, &id, &cur) {
                                Ok(b) => out.backups.push(b),
                                Err(e) => {
                                    out.warnings.push(format!("{name}: {e} Not imported."));
                                    continue;
                                }
                            }
                        }
                    }
                }
            }
        }
        if let Err(e) = write_atomic(&file_of(dirs, &id), &text) {
            out.warnings.push(format!("{name}: {e}"));
            continue;
        }
        if let Some(b) = bundled.get(&id) {
            out.bases.insert(id.clone(), text_hash(&b.text));
        }
        out.ids.push(id);
    }
    out
}

/// The own file of a skill, `None` when it is only built in.
pub fn own_file(dirs: &SkillDirs, id: &str) -> Option<PathBuf> {
    if !is_skill_id(id) {
        return None;
    }
    let f = file_of(dirs, id);
    f.exists().then_some(f)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn setup() -> (tempfile::TempDir, SkillDirs) {
        let t = tempfile::tempdir().unwrap();
        let d = SkillDirs {
            bundled: t.path().join("bundled"),
            user: t.path().join("user"),
        };
        fs::create_dir_all(&d.bundled).unwrap();
        fs::write(
            d.bundled.join("walls.md"),
            "---\ntitle: Walls\nsummary: Thin walls.\ncategory: Print\nwhen: walls matter\ndefault: always\n---\n\n# Walls\n\nKeep walls thick.\n",
        )
        .unwrap();
        (t, d)
    }

    #[test]
    fn create_save_reset_and_remove_keep_backups() {
        let (t, d) = setup();
        let bk = t.path().join("bk");
        let id = create_library_skill(&d, "Sheet   Tricks", None).unwrap();
        assert_eq!(id, "sheet-tricks");
        // same name twice: a second id, nothing overwritten
        assert_eq!(
            create_library_skill(&d, "Sheet Tricks", None).unwrap(),
            "sheet-tricks-2"
        );
        let rows = library_rows(&d, &BTreeMap::new(), &BTreeMap::new());
        assert_eq!(rows.len(), 3);
        let own = rows.iter().find(|r| r.id == "sheet-tricks").unwrap();
        assert_eq!(own.source, SkillSource::Own);
        // edit a built-in: an own file appears, the bundled one stays
        let b = read_library_skill(&d, "walls").unwrap();
        assert_eq!(b.source, SkillSource::Builtin);
        let edited = b.text.replace("thick", "thicker");
        let s = save_library_skill(&d, "walls", &edited, Some(&b.text), &bk).unwrap();
        assert!(matches!(s.base, Some(Some(_))));
        assert_eq!(
            read_library_skill(&d, "walls").unwrap().source,
            SkillSource::Edited
        );
        // typing the built-in text back removes the own file but keeps it in the backup
        let s = save_library_skill(&d, "walls", &b.text, Some(&edited), &bk).unwrap();
        assert_eq!(s.base, Some(None));
        assert!(s.backup.is_some_and(|p| p.exists()));
        assert!(own_file(&d, "walls").is_none());
        // delete an own skill: backup, file gone; built-ins refuse
        let back = remove_library_skill(&d, "sheet-tricks", &bk).unwrap();
        assert!(back.is_some_and(|p| p.exists()));
        assert!(remove_library_skill(&d, "walls", &bk).is_err());
        assert!(remove_library_skill(&d, "nope", &bk).is_err());
    }

    #[test]
    fn a_file_changed_outside_is_backed_up_before_saving() {
        let (t, d) = setup();
        let bk = t.path().join("bk");
        let id = create_library_skill(&d, "Mine", None).unwrap();
        let loaded = read_library_skill(&d, &id).unwrap().text;
        fs::write(file_of(&d, &id), format!("{loaded}\nedited elsewhere\n")).unwrap();
        let s = save_library_skill(
            &d,
            &id,
            &loaded.replace("Rules", "Hints"),
            Some(&loaded),
            &bk,
        )
        .unwrap();
        let kept = fs::read_to_string(s.backup.unwrap()).unwrap();
        assert!(kept.contains("edited elsewhere"));
    }

    #[test]
    fn checks_report_what_is_missing() {
        assert!(!check_skill_text("   ").errors.is_empty());
        let c = check_skill_text("no header\n\n# Title\ntext {{wall}}\n");
        assert!(c.warnings.iter().any(|w| w.contains("No header")));
        assert!(c.warnings.iter().any(|w| w.contains("{{wall}}")));
        let c = check_skill_text(
            "---\ntitle: T\nsummary: s\ncategory: c\nwhen: w\nbogus: 1\nvar wall: 2 | mm | Wall | 0.5..1\n---\n# T\nbody\n",
        );
        assert!(c.warnings.iter().any(|w| w.contains("Unknown key")));
        assert!(c.warnings.iter().any(|w| w.contains("outside")));
        assert!(c.warnings.iter().any(|w| w.contains("is not used")));
        // the generated template has hints only for the commented settings, no errors
        let t = check_skill_text(&template("X"));
        assert!(t.errors.is_empty());
    }

    #[test]
    fn import_asks_on_a_clash_and_reports_bad_files() {
        let (t, d) = setup();
        let bk = t.path().join("bk");
        let src = t.path().join("src");
        fs::create_dir_all(&src).unwrap();
        fs::write(src.join("walls.md"), "---\ntitle: Other\n---\n# Other\nx\n").unwrap();
        fs::write(src.join("fresh.md"), "# Fresh\nrules\n").unwrap();
        fs::write(src.join("empty.md"), " ").unwrap();
        let files = vec![
            src.join("walls.md"),
            src.join("fresh.md"),
            src.join("empty.md"),
        ];
        let mut asked = 0;
        let r = import_library_skills(&d, &files, &bk, &mut |c| {
            asked += 1;
            assert_eq!(c.source, SkillSource::Builtin);
            ImportChoice::Copy
        });
        assert_eq!(asked, 1);
        assert_eq!(r.ids, ["walls-2", "fresh"]);
        assert_eq!(r.warnings.len(), 1);
        assert!(r.warnings[0].starts_with("empty.md"));
        // the bundled walls skill is untouched
        assert!(
            fs::read_to_string(d.bundled.join("walls.md"))
                .unwrap()
                .contains("Thin walls")
        );
    }

    #[test]
    fn default_level_comes_from_the_user_else_the_header() {
        let (_t, d) = setup();
        let mut defaults = BTreeMap::new();
        let r = library_rows(&d, &defaults, &BTreeMap::new());
        assert_eq!(r[0].default_mode, SkillMode::Always);
        defaults.insert("walls".to_string(), "off".to_string());
        let r = library_rows(&d, &defaults, &BTreeMap::new());
        assert_eq!(r[0].default_mode, SkillMode::Off);
        assert_eq!(r[0].factory_mode, SkillMode::Always);
    }

    #[test]
    fn ignored_files_say_why() {
        let (_t, d) = setup();
        fs::create_dir_all(&d.user).unwrap();
        fs::write(d.user.join("Bad Name.md"), "x").unwrap();
        fs::write(d.user.join("ok.md"), "# ok\nx").unwrap();
        let ig = ignored_files(&d.user);
        assert_eq!(ig.len(), 1);
        assert!(ig[0].reason.contains("lowercase"));
    }
}
