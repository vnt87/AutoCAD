//! Skills (`app/src/main/skills.ts`, E17, E46, E55, E78): rule sets for the agent, one Markdown file each. The library
//! holds the bundled ones and the user's own. A model holds the switched-on ones as copies in `.soma/skills/`, with the
//! chosen settings put in, and `AGENTS.md` lists them. Nothing is overwritten unasked: a differing copy goes into the
//! backup first.
//!
//! Not ported yet: `checkSkillText` (the settings page's hints), `listSkills` (the panel's cards), the past-version
//! matching that lets an older app's unchanged copy be updated (`matchesPastVersion`, needs `skill-history.br`).

use crate::files::backup_text;
use crate::fsutil::write_atomic;
use crate::paths::resolve_inside;
use crate::workspace::{current_skill_id, is_skill_id};
use regex::Regex;
use sha2::{Digest, Sha256};
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;

pub const SKILLS_DIR: &str = ".soma/skills";
pub const BEGIN: &str = "<!-- soma:skills -->";
pub const END: &str = "<!-- /soma:skills -->";
const DEMAND_HEAD: &str = "### Read when relevant";
pub const MAX_BYTES: u64 = 256 * 1024;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SkillMode {
    Off,
    Demand,
    Always,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum OnMode {
    Always,
    Demand,
}

const ON_MODES: [OnMode; 2] = [OnMode::Always, OnMode::Demand];

/// Levels of a model in `project.json`: `skills` (always) and `skills_on_demand`. What is in neither list is off.
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct SkillModes {
    pub always: Vec<String>,
    pub demand: Vec<String>,
}

impl SkillModes {
    pub fn mode_of(&self, id: &str) -> SkillMode {
        if self.always.iter().any(|x| x == id) {
            SkillMode::Always
        } else if self.demand.iter().any(|x| x == id) {
            SkillMode::Demand
        } else {
            SkillMode::Off
        }
    }

    /// Sets a level: out of both lists, appended to the right one.
    pub fn with_mode(&self, id: &str, mode: SkillMode) -> SkillModes {
        let mut always: Vec<String> = self.always.iter().filter(|x| *x != id).cloned().collect();
        let mut demand: Vec<String> = self.demand.iter().filter(|x| *x != id).cloned().collect();
        match mode {
            SkillMode::Always => always.push(id.into()),
            SkillMode::Demand => demand.push(id.into()),
            SkillMode::Off => {}
        }
        SkillModes { always, demand }
    }
}

/// The level from the header (`default:`). Without one: on demand (every skill nobody switches off is available).
pub fn parse_mode(s: Option<&str>) -> SkillMode {
    match s.unwrap_or("").trim().to_lowercase().as_str() {
        "always" | "immer" | "on" | "an" | "yes" | "ja" | "true" => SkillMode::Always,
        "off" | "aus" | "no" | "nein" | "false" => SkillMode::Off,
        _ => SkillMode::Demand,
    }
}

#[derive(Debug, Clone, PartialEq)]
pub enum SkillValue {
    Num(f64),
    Text(String),
}

impl SkillValue {
    /// For the agent: a point as the decimal sign, no rounding leftovers (`agentNum`), or the text.
    fn for_agent(&self) -> String {
        match self {
            SkillValue::Num(n) => agent_num(*n),
            SkillValue::Text(t) => t.clone(),
        }
    }
}

fn agent_num(v: f64) -> String {
    crate::js_number::to_string(format!("{v:.6}").parse::<f64>().unwrap_or(v))
}

/// For the interface: a point, no grouping, at most six decimals (`showNum`).
fn show_num(v: f64) -> String {
    let s = format!("{v:.6}");
    let s = s.trim_end_matches('0').trim_end_matches('.');
    if s == "-0" || s.is_empty() {
        "0".into()
    } else {
        s.to_string()
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct VarDef {
    pub name: String,
    pub label: String,
    pub unit: String,
    pub default: SkillValue,
    /// Choices (`value`, `label`); empty for a number.
    pub options: Vec<(String, String)>,
    pub min: Option<f64>,
    pub max: Option<f64>,
}

impl VarDef {
    pub fn is_choice(&self) -> bool {
        !self.options.is_empty()
    }
}

pub type SkillValues = BTreeMap<String, SkillValue>;

#[derive(Debug, Clone, PartialEq)]
pub struct Parsed {
    pub id: String,
    pub title: String,
    pub name: String,
    pub summary: String,
    pub order: f64,
    pub topics: Vec<String>,
    pub vars: Vec<VarDef>,
    pub text: String,
    /// The occasion for AGENTS.md (a clause after "Read when").
    pub when: String,
    pub category: String,
    pub default_mode: SkillMode,
}

/// Unify line endings: a copy with CRLF (after a Git checkout, say) does not count as changed.
pub fn norm(t: &str) -> String {
    t.replace("\r\n", "\n").replace('\r', "\n")
}

pub(crate) static VAR_LINE: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"^var\s+([a-z][a-z0-9_]{0,30}):\s*(.*)$").expect("VAR_LINE"));
static KV_LINE: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"^([a-z_]+):\s*(.*)$").expect("KV_LINE"));
pub(crate) static PLACEHOLDER: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"\{\{\s*([a-z][a-z0-9_]{0,30})\s*\}\}").expect("PLACEHOLDER"));
static RANGE: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"^(-?\d+(?:\.\d+)?)\s*\.\.\s*(-?\d+(?:\.\d+)?)$").expect("RANGE"));
static HEADING: LazyLock<Regex> = LazyLock::new(|| Regex::new(r"(?m)^#\s+(.+)$").expect("HEADING"));
static SUBHEADING: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"(?m)^##\s+(.+)$").expect("SUBHEADING"));
static HEAD_VAR: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"(?m)^(var\s+([a-z][a-z0-9_]*):\s*)([^|\n]*)").expect("HEAD_VAR"));

/// The header between two `---` lines: (its content, the length of the whole header with its lines). `^---\n([\s\S]*?)\n---\n?`
pub(crate) fn front(text: &str) -> Option<(&str, usize)> {
    let rest = text.strip_prefix("---\n")?;
    let at = rest.find("\n---")?;
    let end = 4 + at + 4;
    let end = if text[end..].starts_with('\n') {
        end + 1
    } else {
        end
    };
    Some((&rest[..at], end))
}

pub(crate) fn js_number(s: &str) -> Option<f64> {
    let t = s.trim();
    if t.is_empty() {
        return Some(0.0);
    }
    t.parse::<f64>().ok().filter(|f| f.is_finite())
}

/// A variable from the header: `default | unit | label | range or choices`. A range `20..80` makes a number, a list
/// `PLA, PETG` a choice; entries `value=Shown` show another name in the interface.
pub(crate) fn parse_var(name: &str, spec: &str) -> Option<VarDef> {
    let mut it = spec.split('|').map(str::trim);
    let (def, unit, label, rule) = (
        it.next().unwrap_or(""),
        it.next().unwrap_or(""),
        it.next().unwrap_or(""),
        it.next().unwrap_or(""),
    );
    if def.is_empty() {
        return None;
    }
    let range = RANGE.captures(rule);
    if rule.contains(',') || (range.is_none() && js_number(def).is_none()) {
        let src: Vec<&str> = if rule.is_empty() {
            vec![def]
        } else {
            rule.split(',').collect()
        };
        let mut options: Vec<(String, String)> = src
            .into_iter()
            .map(str::trim)
            .filter(|o| !o.is_empty())
            .map(|o| {
                let mut p = o.split('=').map(str::trim);
                let value = p.next().unwrap_or("").to_string();
                let shown = p.next().unwrap_or("");
                let label = if shown.is_empty() {
                    value.clone()
                } else {
                    shown.to_string()
                };
                (value, label)
            })
            .collect();
        if !options.iter().any(|(v, _)| v == def) {
            options.insert(0, (def.to_string(), def.to_string()));
        }
        return Some(VarDef {
            name: name.into(),
            label: if label.is_empty() {
                name.into()
            } else {
                label.into()
            },
            unit: unit.into(),
            default: SkillValue::Text(def.into()),
            options,
            min: None,
            max: None,
        });
    }
    let d = js_number(def)?;
    Some(VarDef {
        name: name.into(),
        label: if label.is_empty() {
            name.into()
        } else {
            label.into()
        },
        unit: unit.into(),
        default: SkillValue::Num(d),
        options: Vec::new(),
        min: range.as_ref().and_then(|r| r[1].parse().ok()),
        max: range.as_ref().and_then(|r| r[2].parse().ok()),
    })
}

/// Reads header and content. The header stands between two `---` lines as `key: value` (title, summary and topics for the
/// interface; name and when in English for AGENTS.md; var for settings). Without one, the first heading is the title.
pub fn parse_skill(id: &str, raw: &str) -> Parsed {
    let text = norm(raw);
    let mut meta: BTreeMap<String, String> = BTreeMap::new();
    let mut vars: Vec<VarDef> = Vec::new();
    let mut body = text.as_str();
    if let Some((head, len)) = front(&text) {
        for line in head.split('\n') {
            let line = line.trim();
            if let Some(v) = VAR_LINE.captures(line) {
                if let Some(d) = parse_var(&v[1], &v[2]) {
                    if !vars.iter().any(|x| x.name == d.name) {
                        vars.push(d);
                    }
                }
                continue;
            }
            if let Some(kv) = KV_LINE.captures(line) {
                meta.insert(kv[1].to_string(), kv[2].trim().to_string());
            }
        }
        body = &text[len..];
    }
    let heading = HEADING.captures(body).map(|c| c[1].trim().to_string());
    // Topics for the overview: from the header (separated by ";"), else the subheadings
    let topic_src: Vec<String> = match meta.get("topics").filter(|t| !t.is_empty()) {
        Some(t) => t.split(';').map(String::from).collect(),
        None => SUBHEADING
            .captures_iter(body)
            .map(|c| c[1].to_string())
            .collect(),
    };
    let topics = topic_src
        .iter()
        .map(|x| x.trim().to_string())
        .filter(|x| !x.is_empty())
        .take(12)
        .collect();
    let nonempty = |k: &str| meta.get(k).filter(|v| !v.is_empty()).cloned();
    let title = nonempty("title")
        .or_else(|| heading.clone())
        .unwrap_or_else(|| id.to_string());
    Parsed {
        id: id.into(),
        text: raw.into(),
        vars,
        name: nonempty("name")
            .or_else(|| heading.clone())
            .or_else(|| nonempty("title"))
            .unwrap_or_else(|| id.to_string()),
        title,
        summary: meta.get("summary").cloned().unwrap_or_default(),
        order: meta
            .get("order")
            .and_then(|o| js_number(o))
            .filter(|o| *o != 0.0)
            .unwrap_or(100.0),
        topics,
        when: meta
            .get("when")
            .map(|w| {
                w.trim_end_matches(|c: char| c == '.' || c.is_whitespace())
                    .to_string()
            })
            .unwrap_or_default(),
        category: meta.get("category").cloned().unwrap_or_default(),
        default_mode: parse_mode(meta.get("default").map(String::as_str)),
    }
}

/// Order in the panel: by category (a category stands where its first skill by `order` stands, no category last), then
/// by `order` and title.
pub fn sort_skills(list: &mut [Parsed]) {
    let mut first: BTreeMap<String, f64> = BTreeMap::new();
    for s in list.iter().filter(|s| !s.category.is_empty()) {
        let e = first.entry(s.category.clone()).or_insert(f64::INFINITY);
        *e = e.min(s.order);
    }
    let rank = |s: &Parsed| {
        if s.category.is_empty() {
            f64::INFINITY
        } else {
            first[&s.category]
        }
    };
    list.sort_by(|a, b| {
        rank(a)
            .partial_cmp(&rank(b))
            .unwrap_or(std::cmp::Ordering::Equal)
            .then_with(|| a.category.to_lowercase().cmp(&b.category.to_lowercase()))
            .then_with(|| {
                a.order
                    .partial_cmp(&b.order)
                    .unwrap_or(std::cmp::Ordering::Equal)
            })
            .then_with(|| a.title.to_lowercase().cmp(&b.title.to_lowercase()))
    });
}

/// Checks a value against its variable. Numbers may come as text with a comma. The clean value or an error text.
pub fn check_value(v: &VarDef, input: &SkillValue) -> Result<SkillValue, String> {
    if v.is_choice() {
        let s = match input {
            SkillValue::Text(t) => t.trim().to_string(),
            SkillValue::Num(_) => String::new(),
        };
        let shown = match input {
            SkillValue::Text(t) => t.clone(),
            SkillValue::Num(n) => crate::js_number::to_string(*n),
        };
        return if v.options.iter().any(|(o, _)| *o == s) {
            Ok(SkillValue::Text(s))
        } else {
            Err(format!(
                "{}: \u{201c}{shown}\u{201d} is not one of the choices.",
                v.label
            ))
        };
    }
    let n = match input {
        SkillValue::Num(n) => *n,
        SkillValue::Text(t) => {
            if t.trim().is_empty() {
                return Err(format!("{}: please enter a number.", v.label));
            }
            t.trim()
                .replace('\u{2212}', "-")
                .replacen(',', ".", 1)
                .parse::<f64>()
                .unwrap_or(f64::NAN)
        }
    };
    if !n.is_finite() {
        let shown = match input {
            SkillValue::Text(t) => t.clone(),
            SkillValue::Num(n) => crate::js_number::to_string(*n),
        };
        return Err(format!(
            "{}: \u{201c}{shown}\u{201d} is not a number.",
            v.label
        ));
    }
    let unit = if v.unit.is_empty() {
        String::new()
    } else if v.unit == "\u{b0}" {
        "\u{b0}".into()
    } else {
        format!(" {}", v.unit)
    };
    if v.min.is_some_and(|m| n < m) || v.max.is_some_and(|m| n > m) {
        let range = match (v.min, v.max) {
            (Some(a), Some(b)) => format!("between {} and {}", show_num(a), show_num(b)),
            (Some(a), None) => format!("at least {}", show_num(a)),
            (None, Some(b)) => format!("at most {}", show_num(b)),
            (None, None) => String::new(),
        };
        return Err(format!("{}: must be {range}{unit}.", v.label));
    }
    Ok(SkillValue::Num(format!("{n:.6}").parse().unwrap_or(n)))
}

/// Stored values (from `project.json`, not trusted) cut down to valid ones that differ from the default.
pub fn clean_values(vars: &[VarDef], stored: &serde_json::Value) -> SkillValues {
    let mut out = SkillValues::new();
    for v in vars {
        let Some(raw) = stored.get(&v.name) else {
            continue;
        };
        let input = match raw {
            serde_json::Value::Number(n) => SkillValue::Num(n.as_f64().unwrap_or(f64::NAN)),
            serde_json::Value::String(s) => SkillValue::Text(s.clone()),
            _ => continue,
        };
        if let Ok(val) = check_value(v, &input) {
            if val != v.default {
                out.insert(v.name.clone(), val);
            }
        }
    }
    out
}

fn effective(vars: &[VarDef], values: &SkillValues) -> BTreeMap<String, SkillValue> {
    vars.iter()
        .map(|v| {
            (
                v.name.clone(),
                values
                    .get(&v.name)
                    .cloned()
                    .unwrap_or_else(|| v.default.clone()),
            )
        })
        .collect()
}

/// The note in a copy of an "on demand" skill (E55). It is in the file itself because the agent reads the file exactly when
/// it decides for the skill. The values in it were mostly not chosen by the user: the agent should name them or ask.
fn demand_note(vars: &[VarDef], values: &SkillValues) -> String {
    let set: Vec<String> = vars
        .iter()
        .filter(|v| values.get(&v.name).is_some_and(|x| *x != v.default))
        .map(|v| format!("`{}`", v.name))
        .collect();
    let mut lines: Vec<String> = vec![
        "> **On demand:** the user has not switched this rule set on for every change. Follow it while the conversation is".into(),
        "> about its topic, and add one line to `NOTES.md` under `## Requirements` that names this file, so that a later".into(),
        "> session follows it too.".into(),
    ];
    if !vars.is_empty() {
        lines.push(if set.is_empty() {
            "> The values in this file are defaults of the app, the user has not".into()
        } else {
            format!("> The user set {} in the app. The other values in this file are defaults of the app, the user has not", set.join(", "))
        });
        lines.push("> chosen them: say which ones you rely on, or ask when one matters.".into());
    }
    lines.push(
        "> In the app, the user can switch this skill to \"Always\" and change its settings."
            .into(),
    );
    lines.join("\n")
}

/// Puts the note under the first heading, with exactly one blank line before and after.
fn after_heading(body: &str, note: &str) -> String {
    let Some(m) = HEADING.find(body) else {
        return format!("{note}\n\n{}", body.trim_start_matches('\n'));
    };
    let rest = &body[m.end()..];
    format!(
        "{}\n\n{note}\n\n{}",
        &body[..m.end()],
        rest.trim_start_matches('\n')
    )
}

/// The skill with its values put in, as it goes into the project: placeholders replaced in the text, the header holds
/// the values instead of the defaults. On demand with the note.
pub fn render_skill(raw: &str, values: &SkillValues, mode: OnMode) -> String {
    let text = norm(raw);
    let p = parse_skill("", &text);
    let map = effective(&p.vars, values);
    let put = |s: &str| {
        PLACEHOLDER
            .replace_all(s, |c: &regex::Captures| match map.get(&c[1]) {
                Some(v) => v.for_agent(),
                None => c[0].to_string(),
            })
            .into_owned()
    };
    let (head, body) = match front(&text) {
        Some((_, len)) => {
            let head =
                HEAD_VAR.replace_all(&text[..len], |c: &regex::Captures| match map.get(&c[2]) {
                    None => c[0].to_string(),
                    Some(v) => {
                        let cur = &c[3];
                        let trimmed = cur.trim();
                        let new = if trimmed.is_empty() {
                            format!("{}{cur}", v.for_agent())
                        } else {
                            cur.replacen(trimmed, &v.for_agent(), 1)
                        };
                        format!("{}{new}", &c[1])
                    }
                });
            (head.into_owned(), put(&text[len..]))
        }
        None => (String::new(), put(&text)),
    };
    let body = if mode == OnMode::Demand {
        after_heading(&body, &demand_note(&p.vars, values))
    } else {
        body
    };
    put(&head) + &body
}

// ---- the library -----------------------------------------------------------------------------

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SkillSource {
    Builtin,
    Edited,
    Own,
}

#[derive(Debug, Clone, PartialEq)]
pub struct LibSkill {
    pub skill: Parsed,
    pub source: SkillSource,
}

/// The two folders of the library: bundled (`resources/skills/`) and the user's own (app data).
#[derive(Debug, Clone)]
pub struct SkillDirs {
    pub bundled: PathBuf,
    pub user: PathBuf,
}

pub fn read_skill_file(file: &Path) -> Option<String> {
    if fs::metadata(file).ok()?.len() > MAX_BYTES {
        return None;
    }
    fs::read_to_string(file).ok()
}

/// Skills of a folder. Unreadable or wrongly named files drop out.
pub fn skills_in(dir: &Path) -> BTreeMap<String, Parsed> {
    let mut out = BTreeMap::new();
    let Ok(rd) = fs::read_dir(dir) else {
        return out;
    };
    let mut names: Vec<String> = rd
        .flatten()
        .map(|e| e.file_name().to_string_lossy().into_owned())
        .collect();
    names.sort();
    for n in names {
        let Some(id) = n.strip_suffix(".md").or_else(|| n.strip_suffix(".MD")) else {
            continue;
        };
        if !is_skill_id(id) {
            continue;
        }
        if let Some(raw) = read_skill_file(&dir.join(&n)) {
            out.insert(id.to_string(), parse_skill(id, &raw));
        }
    }
    out
}

/// All skills the app knows. The user's own replace bundled ones with the same id.
pub fn library_skills(dirs: &SkillDirs) -> BTreeMap<String, LibSkill> {
    let mut out: BTreeMap<String, LibSkill> = skills_in(&dirs.bundled)
        .into_iter()
        .map(|(id, s)| {
            (
                id,
                LibSkill {
                    skill: s,
                    source: SkillSource::Builtin,
                },
            )
        })
        .collect();
    for (id, s) in skills_in(&dirs.user) {
        let source = if out.contains_key(&id) {
            SkillSource::Edited
        } else {
            SkillSource::Own
        };
        out.insert(id, LibSkill { skill: s, source });
    }
    out
}

/// A skill by id; an old id without an entry of its own through its successor.
pub fn library_skill(dirs: &SkillDirs, id: &str) -> Option<LibSkill> {
    let lib = library_skills(dirs);
    lib.get(id)
        .or_else(|| lib.get(current_skill_id(id)))
        .cloned()
}

fn rel_of(id: &str) -> String {
    format!("{SKILLS_DIR}/{id}.md")
}

/// The copy in the project if readable. The path goes through `resolve_inside`: a link to the outside is not read.
pub fn project_copy(root: &Path, id: &str) -> Option<String> {
    read_skill_file(&resolve_inside(root, &rel_of(id)).ok()?)
}

/// Levels for a new model: the library's skills by the user's choice or the header's `default:`, in panel order.
pub fn default_modes(dirs: &SkillDirs, defaults: &BTreeMap<String, String>) -> SkillModes {
    let mut list: Vec<Parsed> = library_skills(dirs)
        .into_values()
        .map(|l| l.skill)
        .collect();
    sort_skills(&mut list);
    let mut out = SkillModes::default();
    for s in list {
        let m = match defaults.get(&s.id).map(String::as_str) {
            Some("always") => SkillMode::Always,
            Some("demand") => SkillMode::Demand,
            Some("off") => SkillMode::Off,
            _ => s.default_mode,
        };
        match m {
            SkillMode::Always => out.always.push(s.id),
            SkillMode::Demand => out.demand.push(s.id),
            SkillMode::Off => {}
        }
    }
    out
}

/// Writes a skill with the values `values` in level `mode` into the project. A differing copy already there (from the user,
/// the agent, an older app) goes into the backup first, except an unchanged copy with the earlier values `prev` in either
/// level (when a setting or the level is changed). Returns the backup's path if there was one.
pub fn copy_skill(
    root: &Path,
    dirs: &SkillDirs,
    id: &str,
    backup_dir: &Path,
    values: &SkillValues,
    mode: OnMode,
    prev: Option<&SkillValues>,
) -> Result<Option<PathBuf>, String> {
    let abs = resolve_inside(root, &rel_of(id))?;
    let old = project_copy(root, id);
    let Some(b) = library_skill(dirs, id) else {
        // Not in the library: only switch on what already is in the project
        return if old.is_some() {
            Ok(None)
        } else {
            Err(format!(
                "The skill \u{201c}{id}\u{201d} does not exist in this app."
            ))
        };
    };
    let next = render_skill(&b.skill.text, values, mode);
    if old.as_deref().is_some_and(|o| norm(o) == next) {
        return Ok(None);
    }
    let pristine = match (&old, prev) {
        (Some(o), Some(p)) => ON_MODES
            .iter()
            .any(|m| norm(o) == render_skill(&b.skill.text, p, *m)),
        _ => false,
    };
    let backup = match &old {
        Some(o) if !pristine => {
            Some(backup_text(backup_dir, &rel_of(id), o).map_err(|e| e.to_string())?)
        }
        _ => None,
    };
    write_atomic(&abs, &next).map_err(|e| e.to_string())?;
    Ok(backup)
}

/// Removes the copy from the project. An unchanged copy of a library skill (in either level) can be made again at any
/// time and is simply deleted; anything else goes into the backup first.
pub fn remove_skill(
    root: &Path,
    dirs: &SkillDirs,
    id: &str,
    backup_dir: &Path,
    values: &SkillValues,
) -> Result<Option<PathBuf>, String> {
    let abs = resolve_inside(root, &rel_of(id))?;
    let Some(old) = project_copy(root, id) else {
        let _ = fs::remove_file(&abs);
        return Ok(None);
    };
    let unchanged = library_skill(dirs, id).is_some_and(|b| {
        ON_MODES
            .iter()
            .any(|m| norm(&old) == render_skill(&b.skill.text, values, *m))
    });
    let backup = if unchanged {
        None
    } else {
        Some(backup_text(backup_dir, &rel_of(id), &old).map_err(|e| e.to_string())?)
    };
    fs::remove_file(&abs).map_err(|e| e.to_string())?;
    Ok(backup)
}

/// Fingerprint of a copy as the app wrote it (`skill_copies` in `project.json`): a copy that still has it was not changed
/// in the model since, so a newer version of the skill may replace it.
pub fn copy_stamp(text: &str) -> String {
    let digest = Sha256::digest(norm(text).as_bytes());
    digest.iter().take(8).map(|b| format!("{b:02x}")).collect()
}

/// Fingerprints of the copies in the project (ids without a readable copy are left out).
pub fn copy_stamps(root: &Path, ids: &[String]) -> BTreeMap<String, String> {
    ids.iter()
        .filter_map(|id| {
            project_copy(root, id)
                .map(|c| (id.clone(), copy_stamp(&c)))
                .filter(|_| true)
        })
        .collect()
}

// ---- AGENTS.md -------------------------------------------------------------------------------

#[derive(Debug, Clone, PartialEq)]
pub struct AgentsEntry {
    pub id: String,
    pub name: String,
    pub when: String,
    pub mode: OnMode,
}

/// The section of AGENTS.md with the switched-on skills (in English like the rest of the file): "always" with the duty to
/// read them before every change, "on demand" as a list with the occasion. The agent must know they exist and when they
/// fit, or it never looks into `.soma/skills/` (E55).
pub fn skills_block(entries: &[AgentsEntry]) -> String {
    let always: Vec<_> = entries
        .iter()
        .filter(|e| e.mode == OnMode::Always)
        .collect();
    let demand: Vec<_> = entries
        .iter()
        .filter(|e| e.mode == OnMode::Demand)
        .collect();
    let mut l: Vec<String> = vec![BEGIN.into(), "## Skills".into(), String::new()];
    if entries.is_empty() {
        l.push("No skills are switched on for this model. The user can switch on rule sets (for example 3D printing) in the app.".into());
    }
    if !always.is_empty() {
        l.push("### Always follow".into());
        l.push(String::new());
        l.push("The user switched these rule sets on for this model. **Read each file before you change the model and follow it.**".into());
        l.push("They take precedence over your general habits, but not over explicit wishes of the user. If a rule cannot be met, say so.".into());
        l.push(String::new());
        for e in &always {
            l.push(format!("- `{}`: {}", rel_of(&e.id), e.name));
        }
        if !demand.is_empty() {
            l.push(String::new());
        }
    }
    if !demand.is_empty() {
        l.push(DEMAND_HEAD.into());
        l.push(String::new());
        l.push("These rule sets are available, but not switched on for every change. **Read one as soon as the conversation turns to".into());
        l.push("its topic** (for example the user wants the part 3D printed), not all of them up front. Follow it while the topic applies.".into());
        l.push(String::new());
        for e in &demand {
            l.push(format!(
                "- `{}`: {}{}",
                rel_of(&e.id),
                e.name,
                if e.when.is_empty() {
                    String::new()
                } else {
                    format!(". Read when {}.", e.when)
                }
            ));
        }
    }
    l.push(END.into());
    l.join("\n")
}

/// Entries for AGENTS.md: "always" in the order of switching on, "on demand" as in the panel.
pub fn agents_entries(root: &Path, dirs: &SkillDirs, modes: &SkillModes) -> Vec<AgentsEntry> {
    let lib = library_skills(dirs);
    let meta = |id: &str| -> Option<Parsed> {
        lib.get(id)
            .or_else(|| lib.get(current_skill_id(id)))
            .map(|l| l.skill.clone())
            .or_else(|| project_copy(root, id).map(|c| parse_skill(id, &c)))
    };
    let entry = |id: &str| -> (Parsed, String) {
        let m = meta(id).unwrap_or_else(|| parse_skill(id, ""));
        (m, id.to_string())
    };
    let mut out: Vec<AgentsEntry> = modes
        .always
        .iter()
        .map(|id| {
            let (m, id) = entry(id);
            AgentsEntry {
                id,
                name: m.name,
                when: m.when,
                mode: OnMode::Always,
            }
        })
        .collect();
    let mut demand: Vec<Parsed> = modes
        .demand
        .iter()
        .filter(|id| !modes.always.contains(id))
        .map(|id| {
            let (mut m, id) = entry(id);
            m.id = id;
            m
        })
        .collect();
    sort_skills(&mut demand);
    out.extend(demand.into_iter().map(|m| AgentsEntry {
        id: m.id,
        name: m.name,
        when: m.when,
        mode: OnMode::Demand,
    }));
    out
}

/// Writes the switched-on skills into AGENTS.md: between the markers, at the end where an older project has none. If
/// AGENTS.md is missing the app does not create it (E28) but reports it. Returns a warning or `None`.
pub fn write_agents_list(root: &Path, entries: &[AgentsEntry]) -> Option<String> {
    let file = root.join("AGENTS.md");
    let Ok(cur) = fs::read_to_string(&file) else {
        return Some("AGENTS.md is missing. The skill is in the project, but an agent learns nothing about it.".into());
    };
    let eol = if cur.contains("\r\n") { "\r\n" } else { "\n" };
    let block = skills_block(entries).replace('\n', eol);
    let next = match (cur.find(BEGIN), cur.find(END)) {
        (Some(a), Some(z)) if z > a => format!("{}{block}{}", &cur[..a], &cur[z + END.len()..]),
        _ => format!("{}{eol}{eol}{block}{eol}", cur.trim_end()),
    };
    if next != cur {
        if let Err(e) = write_atomic(&file, &next) {
            return Some(format!("AGENTS.md could not be written: {e}"));
        }
    }
    None
}

/// Sets up the skills in a new project by the defaults: copy with the default values, section in AGENTS.md. A skill that
/// cannot be copied stays off (the rest goes on). Returns the levels; the caller writes `project.json`.
pub fn apply_default_skills(
    root: &Path,
    dirs: &SkillDirs,
    backup_dir: &Path,
    defaults: &BTreeMap<String, String>,
) -> SkillModes {
    let want = default_modes(dirs, defaults);
    let mut done = SkillModes::default();
    for mode in ON_MODES {
        let ids = if mode == OnMode::Always {
            &want.always
        } else {
            &want.demand
        };
        for id in ids {
            match copy_skill(root, dirs, id, backup_dir, &SkillValues::new(), mode, None) {
                Ok(_) => {
                    if mode == OnMode::Always {
                        done.always.push(id.clone())
                    } else {
                        done.demand.push(id.clone())
                    }
                }
                Err(e) => eprintln!("[soma] Could not switch on skill \u{201c}{id}\u{201d}: {e}"),
            }
        }
    }
    if !done.always.is_empty() || !done.demand.is_empty() {
        if let Some(w) = write_agents_list(root, &agents_entries(root, dirs, &done)) {
            eprintln!("[soma] {w}");
        }
    }
    done
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    const PRINT: &str = "---\ntitle: 3D-Druck\nname: 3D printing\nsummary: Rules for {{material}} prints\ncategory: Fertigung\ndefault: always\nwhen: the part is to be 3D printed.\norder: 10\nvar wall: 1.6 | mm | Wall | 0.8..4\nvar material: PLA | | Material | PLA=Standard, PETG\n---\n# 3D printing\n\nWalls at least {{wall}} mm, material {{material}}.\n\n## Overhangs\nKeep them under 45.\n";

    fn dirs() -> (tempfile::TempDir, SkillDirs) {
        let d = tempfile::tempdir().unwrap();
        let (b, u) = (d.path().join("bundled"), d.path().join("user"));
        fs::create_dir_all(&b).unwrap();
        fs::create_dir_all(&u).unwrap();
        fs::write(b.join("3d-printing.md"), PRINT).unwrap();
        fs::write(b.join("tolerances.md"), "# Tolerances\n\nUse fits.\n").unwrap();
        (
            d,
            SkillDirs {
                bundled: b,
                user: u,
            },
        )
    }

    #[test]
    fn modes() {
        assert_eq!(parse_mode(Some(" Immer ")), SkillMode::Always);
        assert_eq!(parse_mode(Some("aus")), SkillMode::Off);
        assert_eq!(parse_mode(None), SkillMode::Demand);
        assert_eq!(parse_mode(Some("whatever")), SkillMode::Demand);
        let m = SkillModes::default()
            .with_mode("a", SkillMode::Always)
            .with_mode("b", SkillMode::Demand)
            .with_mode("a", SkillMode::Demand);
        assert_eq!(
            (m.always.len(), m.demand.clone()),
            (0, vec!["b".to_string(), "a".to_string()])
        );
        assert_eq!(m.mode_of("a"), SkillMode::Demand);
        assert_eq!(
            m.with_mode("a", SkillMode::Off).mode_of("a"),
            SkillMode::Off
        );
    }

    #[test]
    fn parses_header_variables_and_topics() {
        let p = parse_skill("3d-printing", PRINT);
        assert_eq!(
            (
                p.title.as_str(),
                p.name.as_str(),
                p.order,
                p.default_mode,
                p.category.as_str()
            ),
            (
                "3D-Druck",
                "3D printing",
                10.0,
                SkillMode::Always,
                "Fertigung"
            )
        );
        assert_eq!(
            p.when, "the part is to be 3D printed",
            "trailing dots are cut"
        );
        assert_eq!(p.topics, ["Overhangs"]);
        assert_eq!(p.vars.len(), 2);
        let wall = &p.vars[0];
        assert_eq!(
            (wall.default.clone(), wall.min, wall.max, wall.unit.as_str()),
            (SkillValue::Num(1.6), Some(0.8), Some(4.0), "mm")
        );
        let mat = &p.vars[1];
        assert_eq!(
            mat.options,
            [
                ("PLA".to_string(), "Standard".to_string()),
                ("PETG".to_string(), "PETG".to_string())
            ]
        );
        // no header: the heading is the title and the name
        let q = parse_skill("tolerances", "# Tolerances\n\nUse fits.\n");
        assert_eq!(
            (q.title.as_str(), q.name.as_str(), q.order, q.default_mode),
            ("Tolerances", "Tolerances", 100.0, SkillMode::Demand)
        );
        assert_eq!(parse_skill("x", "").title, "x");
        // a default outside the choices is added; a variable without default is dropped
        let v = parse_var("m", "ABS | | | PLA, PETG").unwrap();
        assert_eq!(v.options[0].0, "ABS");
        assert!(parse_var("m", " | mm").is_none());
    }

    #[test]
    fn values_are_checked() {
        let p = parse_skill("3d-printing", PRINT);
        let (wall, mat) = (&p.vars[0], &p.vars[1]);
        assert_eq!(
            check_value(wall, &SkillValue::Text(" 1,25 ".into())),
            Ok(SkillValue::Num(1.25))
        );
        assert_eq!(
            check_value(wall, &SkillValue::Num(9.0)).unwrap_err(),
            "Wall: must be between 0.8 and 4 mm."
        );
        assert_eq!(
            check_value(wall, &SkillValue::Text("".into())).unwrap_err(),
            "Wall: please enter a number."
        );
        assert_eq!(
            check_value(wall, &SkillValue::Text("abc".into())).unwrap_err(),
            "Wall: \u{201c}abc\u{201d} is not a number."
        );
        assert_eq!(
            check_value(mat, &SkillValue::Text("PETG".into())),
            Ok(SkillValue::Text("PETG".into()))
        );
        assert!(
            check_value(mat, &SkillValue::Text("ABS".into()))
                .unwrap_err()
                .contains("is not one of the choices")
        );
        let clean = clean_values(
            &p.vars,
            &json!({"wall": 2.0, "material": "PLA", "bogus": 1}),
        );
        assert_eq!(
            clean.len(),
            1,
            "a value equal to the default and an unknown one drop out"
        );
        assert_eq!(clean["wall"], SkillValue::Num(2.0));
        assert!(clean_values(&p.vars, &json!("not an object")).is_empty());
    }

    #[test]
    fn rendering_puts_values_in_the_text_and_the_header() {
        let mut v = SkillValues::new();
        v.insert("wall".into(), SkillValue::Num(2.0));
        let always = render_skill(PRINT, &v, OnMode::Always);
        assert!(always.contains("Walls at least 2 mm, material PLA."));
        assert!(
            always.contains("var wall: 2 | mm | Wall | 0.8..4"),
            "{always}"
        );
        assert!(always.contains("Rules for PLA prints"));
        assert!(!always.contains("**On demand:**"));
        let demand = render_skill(PRINT, &v, OnMode::Demand);
        let at = demand.find("# 3D printing").unwrap();
        assert!(
            demand[at..].starts_with("# 3D printing\n\n> **On demand:**"),
            "{demand}"
        );
        assert!(demand.contains("> The user set `wall` in the app."));
        assert!(demand.contains("> In the app, the user can switch this skill to \"Always\""));
        // CRLF copies count as the same
        assert_eq!(
            render_skill(&PRINT.replace('\n', "\r\n"), &v, OnMode::Always),
            always
        );
        // an unknown placeholder stays
        assert!(
            render_skill("# T\n\n{{nope}}\n", &SkillValues::new(), OnMode::Always)
                .contains("{{nope}}")
        );
    }

    #[test]
    fn library_defaults_and_order() {
        let (_d, dirs) = dirs();
        fs::write(dirs.user.join("3d-printing.md"), "# My print rules\n").unwrap();
        fs::write(dirs.user.join("mine.md"), "# Mine\n").unwrap();
        fs::write(dirs.user.join("Bad_Id.md"), "# Bad\n").unwrap();
        let lib = library_skills(&dirs);
        assert_eq!(
            lib.keys().collect::<Vec<_>>(),
            ["3d-printing", "mine", "tolerances"]
        );
        assert_eq!(
            (
                lib["3d-printing"].source,
                lib["mine"].source,
                lib["tolerances"].source
            ),
            (SkillSource::Edited, SkillSource::Own, SkillSource::Builtin)
        );
        fs::remove_file(dirs.user.join("3d-printing.md")).unwrap();
        let m = default_modes(&dirs, &BTreeMap::new());
        assert_eq!(
            (m.always.as_slice(), m.demand.len()),
            (["3d-printing".to_string()].as_slice(), 2)
        );
        let mut defaults = BTreeMap::new();
        defaults.insert("3d-printing".to_string(), "off".to_string());
        defaults.insert("tolerances".to_string(), "always".to_string());
        let m = default_modes(&dirs, &defaults);
        assert_eq!(
            (m.always, m.demand),
            (vec!["tolerances".to_string()], vec!["mine".to_string()])
        );
        let mut list: Vec<Parsed> = ["b", "a", "c"]
            .iter()
            .enumerate()
            .map(|(i, id)| {
                let mut p = parse_skill(id, &format!("# {id}"));
                p.category = if i == 2 { String::new() } else { "K".into() };
                p.order = 50.0 - i as f64;
                p
            })
            .collect();
        sort_skills(&mut list);
        assert_eq!(
            list.iter().map(|p| p.id.as_str()).collect::<Vec<_>>(),
            ["a", "b", "c"],
            "a category stays together, none last"
        );
    }

    #[test]
    fn copies_are_never_overwritten_silently() {
        let (d, dirs) = dirs();
        let (root, backups) = (d.path().join("model"), d.path().join("backups"));
        fs::create_dir_all(&root).unwrap();
        let none = SkillValues::new();
        assert_eq!(
            copy_skill(
                &root,
                &dirs,
                "3d-printing",
                &backups,
                &none,
                OnMode::Always,
                None
            )
            .unwrap(),
            None
        );
        let copy = fs::read_to_string(root.join(".soma/skills/3d-printing.md")).unwrap();
        assert!(copy.contains("Walls at least 1.6 mm"));
        // the same again: nothing happens
        assert_eq!(
            copy_skill(
                &root,
                &dirs,
                "3d-printing",
                &backups,
                &none,
                OnMode::Always,
                None
            )
            .unwrap(),
            None
        );
        // the agent edited the copy: switching the level backs it up first
        fs::write(root.join(".soma/skills/3d-printing.md"), "my edit\n").unwrap();
        let b = copy_skill(
            &root,
            &dirs,
            "3d-printing",
            &backups,
            &none,
            OnMode::Demand,
            None,
        )
        .unwrap()
        .unwrap();
        assert_eq!(fs::read_to_string(b).unwrap(), "my edit\n");
        // an unchanged copy with the earlier values is replaced without a backup (a setting was changed)
        let mut v = SkillValues::new();
        v.insert("wall".into(), SkillValue::Num(2.0));
        assert_eq!(
            copy_skill(
                &root,
                &dirs,
                "3d-printing",
                &backups,
                &v,
                OnMode::Demand,
                Some(&none)
            )
            .unwrap(),
            None
        );
        assert!(
            fs::read_to_string(root.join(".soma/skills/3d-printing.md"))
                .unwrap()
                .contains("at least 2 mm")
        );
        assert_eq!(fs::read_dir(&backups).unwrap().count(), 1);
        // a skill nobody knows cannot be switched on; one that is only in the project can stay
        assert!(copy_skill(&root, &dirs, "ghost", &backups, &none, OnMode::Always, None).is_err());
        fs::write(root.join(".soma/skills/ghost.md"), "# Ghost\n").unwrap();
        assert_eq!(
            copy_skill(&root, &dirs, "ghost", &backups, &none, OnMode::Always, None).unwrap(),
            None
        );
        // removing: an unchanged copy just goes, an edited one is backed up
        assert_eq!(
            remove_skill(&root, &dirs, "3d-printing", &backups, &v).unwrap(),
            None
        );
        assert!(!root.join(".soma/skills/3d-printing.md").exists());
        let b = remove_skill(&root, &dirs, "ghost", &backups, &none)
            .unwrap()
            .unwrap();
        assert_eq!(fs::read_to_string(b).unwrap(), "# Ghost\n");
        // stamps follow the text, not the line endings
        assert_eq!(copy_stamp("a\r\nb"), copy_stamp("a\nb"));
        assert_ne!(copy_stamp("a"), copy_stamp("b"));
        assert_eq!(copy_stamp("a").len(), 16);
    }

    #[test]
    fn agents_md_lists_the_skills_between_markers() {
        let (d, dirs) = dirs();
        let root = d.path().join("model");
        fs::create_dir_all(&root).unwrap();
        // without AGENTS.md the app creates nothing and says so
        let modes = SkillModes {
            always: vec!["3d-printing".into()],
            demand: vec!["tolerances".into()],
        };
        assert!(
            write_agents_list(&root, &agents_entries(&root, &dirs, &modes))
                .unwrap()
                .starts_with("AGENTS.md is missing")
        );
        assert!(!root.join("AGENTS.md").exists());
        fs::write(root.join("AGENTS.md"), "# Model\n\nMy notes.\n").unwrap();
        assert!(write_agents_list(&root, &agents_entries(&root, &dirs, &modes)).is_none());
        let t = fs::read_to_string(root.join("AGENTS.md")).unwrap();
        assert!(t.starts_with("# Model\n\nMy notes.\n\n<!-- soma:skills -->\n## Skills"));
        assert!(t.contains("- `.soma/skills/3d-printing.md`: 3D printing"));
        assert!(t.contains("### Read when relevant"));
        assert!(
            t.contains("- `.soma/skills/tolerances.md`: Tolerances\n"),
            "{t}"
        );
        assert!(t.trim_end().ends_with(END));
        // the next write replaces the block and keeps the rest
        let only = SkillModes {
            always: vec![],
            demand: vec!["3d-printing".into()],
        };
        write_agents_list(&root, &agents_entries(&root, &dirs, &only));
        let t = fs::read_to_string(root.join("AGENTS.md")).unwrap();
        assert_eq!(t.matches(BEGIN).count(), 1);
        assert!(t.contains("Read when the part is to be 3D printed.") && t.contains("My notes."));
        assert!(!t.contains("### Always follow"));
        // an empty list says so
        assert!(skills_block(&[]).contains("No skills are switched on for this model."));
        // CRLF files keep their line endings
        fs::write(root.join("AGENTS.md"), "# M\r\n").unwrap();
        write_agents_list(&root, &[]);
        let t = fs::read_to_string(root.join("AGENTS.md")).unwrap();
        assert!(t.contains("\r\n## Skills\r\n") && !t.replace("\r\n", "").contains('\n'));
    }

    #[test]
    fn a_new_project_gets_the_defaults() {
        let (d, dirs) = dirs();
        let (root, backups) = (d.path().join("model"), d.path().join("backups"));
        fs::create_dir_all(&root).unwrap();
        fs::write(root.join("AGENTS.md"), "# Model\n").unwrap();
        let done = apply_default_skills(&root, &dirs, &backups, &BTreeMap::new());
        assert_eq!(
            (done.always, done.demand),
            (
                vec!["3d-printing".to_string()],
                vec!["tolerances".to_string()]
            )
        );
        assert!(
            root.join(".soma/skills/3d-printing.md").exists()
                && root.join(".soma/skills/tolerances.md").exists()
        );
        assert!(
            fs::read_to_string(root.join("AGENTS.md"))
                .unwrap()
                .contains(BEGIN)
        );
        assert_eq!(
            copy_stamps(&root, &["3d-printing".into(), "missing".into()]).len(),
            1
        );
    }
}
