//! The Skills side panel (`renderer/skills.ts`, E17, E55): one row per skill with its level, and a card with the
//! description, the level, the settings and the actions. `soma-core::skills` has the parsing, rendering and copying; the
//! list with its warnings (`listSkills` of `main/skills.ts`) is built here, because it only exists for this panel.
//! Anything off is reported, not repaired (E28).

use super::import::chip;
use super::{SomaApp, shell};
use crate::icons::icon;
use crate::theme::{ACC, ACC_TX, LINE, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c};
use gpui::{
    AnyElement, ClickEvent, Context, Entity, FontWeight, InteractiveElement as _, IntoElement,
    ParentElement, StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use gpui_component::input::{Input, InputEvent, InputState};
use serde_json::{Map, Value, json};
use soma_core::skills::{
    self, LibSkill, OnMode, Parsed, SkillDirs, SkillMode, SkillModes, SkillSource, SkillValue,
    SkillValues, VarDef,
};
use soma_core::workspace::{current_skill_id, is_skill_id};
use std::collections::{BTreeMap, HashMap};
use std::path::Path;

/// What the panel knows about one skill.
#[derive(Debug, Clone, PartialEq)]
pub struct SkillInfo {
    pub id: String,
    pub title: String,
    pub summary: String,
    pub topics: Vec<String>,
    pub category: String,
    pub order: f64,
    /// `None`: only in the project (not in the library).
    pub source: Option<SkillSource>,
    pub mode: SkillMode,
    /// The copy in the project, relative, when it exists.
    pub file: Option<String>,
    /// The copy differs from what the app would write for the current level and settings.
    pub changed: bool,
    pub vars: Vec<(VarDef, SkillValue)>,
    pub problems: Vec<String>,
}

pub fn mode_label(m: SkillMode) -> &'static str {
    match m {
        SkillMode::Off => crate::i18n::tr("Off"),
        SkillMode::Demand => crate::i18n::tr("On demand"),
        SkillMode::Always => crate::i18n::tr("Always"),
    }
}

pub fn mode_hint(m: SkillMode) -> &'static str {
    match m {
        SkillMode::Off => crate::i18n::tr("The agent does not see this skill."),
        SkillMode::Demand => {
            crate::i18n::tr("The agent reads it when the conversation turns to the topic.")
        }
        SkillMode::Always => crate::i18n::tr("The agent follows it with every change."),
    }
}

/// A value for the interface: a point, no grouping, the unit, or the label of a choice.
pub fn show_value(v: &VarDef, x: &SkillValue) -> String {
    match x {
        SkillValue::Num(n) => {
            let s = format!("{n:.6}");
            let s = s.trim_end_matches('0').trim_end_matches('.');
            let s = if s == "-0" || s.is_empty() { "0" } else { s };
            let unit = match v.unit.as_str() {
                "" => String::new(),
                "\u{b0}" => "\u{b0}".into(),
                u => format!(" {u}"),
            };
            format!("{s}{unit}")
        }
        SkillValue::Text(t) => v
            .options
            .iter()
            .find(|(o, _)| o == t)
            .map_or_else(|| t.clone(), |(_, l)| l.clone()),
    }
}

/// `{{name}}` in a text put in with the shown values (`showText`).
fn show_text(s: &str, vars: &[(VarDef, SkillValue)]) -> String {
    let mut out = String::new();
    let mut rest = s;
    while let Some(i) = rest.find("{{") {
        let Some(j) = rest[i..].find("}}") else { break };
        let name = rest[i + 2..i + j].trim();
        out.push_str(&rest[..i]);
        match vars.iter().find(|(d, _)| d.name == name) {
            Some((d, v)) => {
                // the unit is not part of a sentence ("{{wall}} mm" has its own)
                let shown = match v {
                    SkillValue::Num(_) => show_value(
                        &VarDef {
                            unit: String::new(),
                            ..d.clone()
                        },
                        v,
                    ),
                    t => show_value(d, t),
                };
                out.push_str(&shown);
            }
            None => out.push_str(&rest[i..i + j + 2]),
        }
        rest = &rest[i + j + 2..];
    }
    out.push_str(rest);
    out
}

/// The two lists of the AGENTS.md section: before the "Read when relevant" heading "always", after it "on demand".
fn agents_sections(text: &str) -> (String, String) {
    let t = skills::norm(text);
    let list = match (t.find(skills::BEGIN), t.find(skills::END)) {
        (Some(a), Some(b)) if b > a => t[a..b].to_string(),
        _ => String::new(),
    };
    match list.find("### Read when relevant") {
        Some(i) => (list[..i].to_string(), list[i..].to_string()),
        None => (list, String::new()),
    }
}

/// All skills for the panel: the library's and those that only lie in the project. Mirrors `listSkills`.
pub fn list_info(
    root: &Path,
    dirs: &SkillDirs,
    modes: &SkillModes,
    settings: &Value,
) -> Vec<SkillInfo> {
    let lib: BTreeMap<String, LibSkill> = skills::library_skills(dirs);
    let files: Vec<String> = std::fs::read_dir(root.join(skills::SKILLS_DIR))
        .map(|rd| {
            rd.flatten()
                .filter_map(|e| {
                    e.file_name()
                        .to_string_lossy()
                        .strip_suffix(".md")
                        .map(String::from)
                })
                .filter(|id| is_skill_id(id))
                .collect()
        })
        .unwrap_or_default();
    let known: Vec<&String> = modes.always.iter().chain(&modes.demand).collect();
    let used: Vec<String> = known
        .iter()
        .map(|s| s.to_string())
        .chain(files)
        .filter(|id| is_skill_id(id))
        .collect();
    // A model with an old id shows the skill once, under that id
    let renamed: Vec<&str> = used
        .iter()
        .filter(|id| !lib.contains_key(*id) && lib.contains_key(current_skill_id(id)))
        .map(|id| current_skill_id(id))
        .collect();
    let mut ids: Vec<String> = lib
        .keys()
        .filter(|id| !renamed.contains(&id.as_str()) || used.contains(id))
        .cloned()
        .collect();
    for id in &used {
        if !ids.contains(id) {
            ids.push(id.clone());
        }
    }
    let agents = std::fs::read_to_string(root.join("AGENTS.md"))
        .ok()
        .map(|t| agents_sections(&t));
    let mut out: Vec<SkillInfo> = ids
        .into_iter()
        .map(|id| {
            let b = lib
                .get(&id)
                .or_else(|| lib.get(current_skill_id(&id)))
                .cloned();
            let copy = skills::project_copy(root, &id);
            let meta: Option<Parsed> = b
                .as_ref()
                .map(|b| b.skill.clone())
                .or_else(|| copy.as_ref().map(|c| skills::parse_skill(&id, c)));
            let mode = modes.mode_of(&id);
            let vars = b.as_ref().map(|b| b.skill.vars.clone()).unwrap_or_default();
            let values = skills::clean_values(&vars, &settings[&id]);
            let rendered = |m: OnMode| match (&b, &copy) {
                (Some(b), Some(c)) => skills::norm(c) == skills::render_skill(&b.skill.text, &values, m),
                _ => false,
            };
            let changed = b.is_some()
                && copy.is_some()
                && !(if mode == SkillMode::Off {
                    rendered(OnMode::Always) || rendered(OnMode::Demand)
                } else {
                    rendered(if mode == SkillMode::Always { OnMode::Always } else { OnMode::Demand })
                });
            let shown: Vec<(VarDef, SkillValue)> = vars
                .iter()
                .map(|v| (v.clone(), values.get(&v.name).cloned().unwrap_or_else(|| v.default.clone())))
                .collect();
            let rel = format!("{}/{id}.md", skills::SKILLS_DIR);
            let mut problems = Vec::new();
            if mode != SkillMode::Off && copy.is_none() {
                problems.push(crate::tf!("Set to \u{201c}{}\u{201d}, but {} is missing or unreadable. The agent does not find the rules.", mode_label(mode), rel));
            }
            if mode == SkillMode::Off && copy.is_some() {
                problems.push(crate::tf!("Off, but {} is still in the project.", rel));
            }
            if let (true, Some((always, demand))) = (mode != SkillMode::Off, &agents) {
                let (mine, other, other_mode) = if mode == SkillMode::Always {
                    (always, demand, SkillMode::Demand)
                } else {
                    (demand, always, SkillMode::Always)
                };
                if !mine.contains(&rel) {
                    problems.push(if other.contains(&rel) {
                        crate::tf!("AGENTS.md lists this skill under \u{201c}{}\u{201d}, but it is set to \u{201c}{}\u{201d}.", mode_label(other_mode), mode_label(mode))
                    } else {
                        crate::i18n::tr("AGENTS.md does not name this skill. An agent learns nothing about it.").into()
                    });
                }
            }
            if b.is_none() && mode != SkillMode::Off {
                problems.push(crate::i18n::tr("Neither this app nor your own skills include this skill. The copy in the project still applies.").into());
            }
            SkillInfo {
                title: meta.as_ref().map_or_else(|| id.clone(), |m| m.title.clone()),
                summary: show_text(meta.as_ref().map_or("", |m| m.summary.as_str()), &shown),
                topics: meta
                    .as_ref()
                    .map(|m| m.topics.iter().map(|t| show_text(t, &shown)).collect())
                    .unwrap_or_default(),
                category: meta.as_ref().map_or_else(String::new, |m| m.category.clone()),
                order: meta.as_ref().map_or(100.0, |m| m.order),
                source: b.as_ref().map(|b| b.source),
                mode,
                file: copy.is_some().then_some(rel),
                changed,
                vars: shown,
                problems,
                id,
            }
        })
        .collect();
    // the order of `sort_skills`: category order, then `order`, then title
    let mut parsed: Vec<Parsed> = out
        .iter()
        .map(|s| Parsed {
            id: s.id.clone(),
            title: s.title.clone(),
            name: String::new(),
            summary: String::new(),
            order: s.order,
            topics: vec![],
            vars: vec![],
            text: String::new(),
            when: String::new(),
            category: s.category.clone(),
            default_mode: SkillMode::Demand,
        })
        .collect();
    skills::sort_skills(&mut parsed);
    out.sort_by_key(|s| {
        parsed
            .iter()
            .position(|p| p.id == s.id)
            .unwrap_or(usize::MAX)
    });
    out
}

/// Text for the agent's input: the path and the settings that differ from the default (`skillNote`).
pub fn skill_note(s: &SkillInfo) -> String {
    let set: Vec<String> = s
        .vars
        .iter()
        .filter(|(d, v)| *v != d.default)
        .map(|(d, v)| {
            let val = match v {
                SkillValue::Num(n) => format!(
                    "{}{}",
                    trim_num(*n),
                    match d.unit.as_str() {
                        "" => String::new(),
                        "\u{b0}" => "\u{b0}".into(),
                        u => format!(" {u}"),
                    }
                ),
                t => show_value(d, t),
            };
            format!("{} = {val}", d.label)
        })
        .collect();
    format!(
        "[Skill: {}{}] ",
        s.file
            .clone()
            .unwrap_or_else(|| format!("{}/{}.md", skills::SKILLS_DIR, s.id)),
        if set.is_empty() {
            String::new()
        } else {
            format!(", settings: {}", set.join(", "))
        }
    )
}

fn trim_num(n: f64) -> String {
    let s = format!("{n:.6}");
    s.trim_end_matches('0').trim_end_matches('.').to_string()
}

/// The counts of the summary line.
pub fn level_counts(list: &[SkillInfo]) -> (usize, usize, usize) {
    let n = |m: SkillMode| list.iter().filter(|s| s.mode == m).count();
    (
        n(SkillMode::Always),
        n(SkillMode::Demand),
        n(SkillMode::Off),
    )
}

/// Panel state.
#[derive(Default)]
pub struct SkillsUi {
    /// The skill whose card is open.
    pub open: Option<String>,
    inputs: HashMap<String, Entity<InputState>>,
}

impl SomaApp {
    fn skill_info(&self) -> Option<Vec<SkillInfo>> {
        let m = self.model.as_ref()?;
        let (always, demand) = self.ws.read_skill_modes(&m.id)?;
        let settings = self
            .ws
            .read_project_json(&m.id)
            .and_then(|p| p.get("skill_settings").cloned())
            .unwrap_or(Value::Null);
        Some(list_info(
            &m.dir,
            &self.skill_dirs(),
            &SkillModes { always, demand },
            &settings,
        ))
    }

    /// Writes one or more settings of a skill (`configureSkill`): `None` resets to the default. The copy in the model is
    /// written again with the new values; a differing copy goes into the backup first (`copy_skill`).
    fn configure_skill(
        &mut self,
        id: &str,
        changes: Vec<(String, Option<SkillValue>)>,
        cx: &mut Context<Self>,
    ) {
        let Some(m) = &self.model else { return };
        let (mid, dir) = (m.id.clone(), m.dir.clone());
        let dirs = self.skill_dirs();
        let Some(b) = skills::library_skill(&dirs, id) else {
            return self.say(
                crate::i18n::tr("Neither the app nor your own skills include this skill, it cannot be configured."),
                cx,
            );
        };
        let Some(pj) = self.ws.read_project_json(&mid) else {
            return self.say(
                crate::i18n::tr(".soma/project.json is missing or unreadable. Without it nothing can be configured."),
                cx,
            );
        };
        let mut all: Map<String, Value> = pj
            .get("skill_settings")
            .and_then(Value::as_object)
            .cloned()
            .unwrap_or_default();
        let prev: SkillValues =
            skills::clean_values(&b.skill.vars, &all.get(id).cloned().unwrap_or(Value::Null));
        let mut next = prev.clone();
        for (name, value) in changes {
            let Some(v) = b.skill.vars.iter().find(|v| v.name == name) else {
                return self.say(
                    crate::tf!("The skill has no setting \u{201c}{}\u{201d}.", name),
                    cx,
                );
            };
            match value {
                None => {
                    next.remove(&name);
                }
                Some(raw) => match skills::check_value(v, &raw) {
                    Err(e) => return self.say(e, cx),
                    Ok(val) if val == v.default => {
                        next.remove(&name);
                    }
                    Ok(val) => {
                        next.insert(name, val);
                    }
                },
            }
        }
        let stored: Map<String, Value> = next
            .iter()
            .map(|(k, v)| {
                (
                    k.clone(),
                    match v {
                        SkillValue::Num(n) => json!(n),
                        SkillValue::Text(t) => json!(t),
                    },
                )
            })
            .collect();
        all.insert(id.to_string(), Value::Object(stored));
        if let Err(e) = self.ws.update_project_skills(&mid, None, Some(all), &[]) {
            return self.say(e, cx);
        }
        let modes = self.ws.read_skill_modes(&mid).map(|(a, d)| SkillModes {
            always: a,
            demand: d,
        });
        let mode = modes.as_ref().map_or(SkillMode::Off, |m| m.mode_of(id));
        let mut text = crate::i18n::tr("Setting saved.").to_string();
        if mode != SkillMode::Off {
            let on = if mode == SkillMode::Always {
                OnMode::Always
            } else {
                OnMode::Demand
            };
            let backups = self.ws.dirs.skill_backups(&mid);
            match skills::copy_skill(&dir, &dirs, id, &backups, &next, on, Some(&prev)) {
                Err(e) => return self.say(e, cx),
                Ok(backup) => {
                    let stamp = skills::project_copy(&dir, id).map(|c| skills::copy_stamp(&c));
                    if let Err(e) =
                        self.ws
                            .update_project_skills(&mid, None, None, &[(id, stamp.as_deref())])
                    {
                        return self.say(e, cx);
                    }
                    if let Some(b) = backup {
                        text.push_str(&crate::tf!(
                            " The copy that was in the model is kept: {}",
                            b.display()
                        ));
                    }
                }
            }
        }
        if let Some(m) = &mut self.model {
            m.tree = soma_core::files::list_files(&m.dir);
        }
        self.say(text, cx);
    }

    /// A changed copy takes over the library's version, on request. The changed copy goes into the backup.
    fn take_over_skill(&mut self, id: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let (mid, dir) = (m.id.clone(), m.dir.clone());
        let dirs = self.skill_dirs();
        let Some((always, demand)) = self.ws.read_skill_modes(&mid) else {
            return self.say(
                crate::i18n::tr(".soma/project.json is missing or unreadable. Without it no skill can be updated."),
                cx,
            );
        };
        let modes = SkillModes { always, demand };
        let mode = modes.mode_of(id);
        if mode == SkillMode::Off {
            return self.say(crate::i18n::tr("The skill is off in this model."), cx);
        }
        let settings = self
            .ws
            .read_project_json(&mid)
            .and_then(|p| p.get("skill_settings").cloned())
            .unwrap_or(Value::Null);
        let vars = skills::library_skill(&dirs, id)
            .map(|b| b.skill.vars)
            .unwrap_or_default();
        let values = skills::clean_values(&vars, &settings[id]);
        let on = if mode == SkillMode::Always {
            OnMode::Always
        } else {
            OnMode::Demand
        };
        let backups = self.ws.dirs.skill_backups(&mid);
        match skills::copy_skill(&dir, &dirs, id, &backups, &values, on, None) {
            Err(e) => self.say(e, cx),
            Ok(backup) => {
                let stamp = skills::project_copy(&dir, id).map(|c| skills::copy_stamp(&c));
                let _ = self
                    .ws
                    .update_project_skills(&mid, None, None, &[(id, stamp.as_deref())]);
                let warning =
                    skills::write_agents_list(&dir, &skills::agents_entries(&dir, &dirs, &modes));
                let mut t = crate::tf!("{} now has the current version.", id);
                if let Some(b) = backup {
                    t.push_str(&crate::tf!(" Your changed copy is kept: {}", b.display()));
                }
                if let Some(w) = warning {
                    t.push_str(&format!(" {w}"));
                }
                self.say(t, cx);
            }
        }
    }

    /// The field of a number setting, made when first needed. It shows the current value unless the person types in it.
    fn skill_input(
        &mut self,
        skill: &str,
        v: &VarDef,
        text: String,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> Entity<InputState> {
        let key = format!("{skill}/{}", v.name);
        let input = match self.files.skills.inputs.get(&key) {
            Some(i) => i.clone(),
            None => {
                let input = cx.new(|cx| InputState::new(window, cx));
                let (sid, name, field) = (skill.to_string(), v.name.clone(), input.clone());
                cx.subscribe_in(
                    &input,
                    window,
                    move |this, _, ev: &InputEvent, window, cx| {
                        let take = matches!(ev, InputEvent::PressEnter { .. } | InputEvent::Blur);
                        if take {
                            let typed = field.read(cx).value().to_string();
                            this.configure_skill(
                                &sid,
                                vec![(name.clone(), Some(SkillValue::Text(typed)))],
                                cx,
                            );
                        }
                        if matches!(ev, InputEvent::PressEnter { .. }) {
                            window.focus(&this.root_focus);
                        }
                    },
                )
                .detach();
                self.files.skills.inputs.insert(key, input.clone());
                input
            }
        };
        let focused = {
            use gpui::Focusable as _;
            input.read(cx).focus_handle(cx).is_focused(window)
        };
        if !focused && input.read(cx).value().as_ref() != text {
            input.update(cx, |s, cx| s.set_value(text, window, cx));
        }
        input
    }

    /// The body of the panel (the shell draws the header with the close button).
    pub(super) fn skills_side(
        &mut self,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut col = div()
            .id("skills-body")
            .size_full()
            .flex()
            .flex_col()
            .overflow_y_scroll()
            .pb(px(12.));
        let note = |t: String| {
            div()
                .px(px(14.))
                .py(px(8.))
                .text_size(px(12.))
                .text_color(c(TX3))
                .child(t)
        };
        if self.model.is_none() {
            return col
                .child(note(
                    crate::i18n::tr("Open a model to switch its skills on or off.").into(),
                ))
                .into_any_element();
        }
        let Some(list) = self.skill_info() else {
            return col
                .child(note(
                    crate::i18n::tr(
                        ".soma/project.json is missing or unreadable, so no skill can be recorded.",
                    )
                    .into(),
                ))
                .into_any_element();
        };
        if list.is_empty() {
            return col
                .child(note(
                    crate::i18n::tr("This app comes without skills.").into(),
                ))
                .into_any_element();
        }
        let (a, d, o) = level_counts(&list);
        col = col.child(note(crate::tf!(
            "{} always · {} on demand · {} off",
            a,
            d,
            o
        )));
        let mut last = String::from("\u{0}");
        for (i, s) in list.iter().enumerate() {
            if s.category != last {
                last = s.category.clone();
                col = col.child(
                    div()
                        .px(px(14.))
                        .pt(px(10.))
                        .pb(px(2.))
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .text_size(px(11.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .text_color(c(TX3))
                        .child(icon(category_icon(&s.category), 13.))
                        .child(if s.category.is_empty() {
                            crate::i18n::tr("Other").to_string()
                        } else {
                            s.category.clone()
                        }),
                );
            }
            let open = self.files.skills.open.as_deref() == Some(s.id.as_str());
            let sid = s.id.clone();
            let sub = if let Some(p) = s.problems.first() {
                (p.clone(), c(WARN))
            } else if s.changed {
                (
                    crate::i18n::tr("Changed in this model").to_string(),
                    c(WARN),
                )
            } else {
                let set: Vec<String> = s
                    .vars
                    .iter()
                    .filter(|(d, v)| *v != d.default)
                    .map(|(d, v)| show_value(d, v))
                    .collect();
                if set.is_empty() {
                    (s.summary.clone(), c(TX3))
                } else {
                    (
                        crate::tf!("{} \u{b7} customized", set.join(" \u{b7} ")),
                        c(ACC_TX),
                    )
                }
            };
            let always = s.mode == SkillMode::Always;
            let row = div()
                .id(("skill-row", i))
                .mx(px(6.))
                .px(px(8.))
                .py(px(6.))
                .rounded(px(6.))
                .flex()
                .items_center()
                .gap(px(8.))
                .cursor_pointer()
                .when(open, |d| d.bg(c(S2)))
                .hover(|d| d.bg(c(S3)))
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    let cur = &mut this.files.skills.open;
                    *cur = if cur.as_deref() == Some(sid.as_str()) {
                        None
                    } else {
                        Some(sid.clone())
                    };
                    cx.notify();
                }))
                .child(
                    div()
                        .flex_1()
                        .min_w_0()
                        .flex()
                        .flex_col()
                        .child(
                            div()
                                .font_weight(FontWeight::MEDIUM)
                                .text_color(c(TX))
                                .overflow_hidden()
                                .text_ellipsis()
                                .whitespace_nowrap()
                                .child(s.title.clone()),
                        )
                        .child(
                            div()
                                .text_size(px(11.))
                                .text_color(sub.1)
                                .overflow_hidden()
                                .text_ellipsis()
                                .whitespace_nowrap()
                                .child(sub.0),
                        ),
                )
                .child(
                    // orange stands for "Always" only
                    div()
                        .flex_none()
                        .px(px(8.))
                        .h(px(22.))
                        .flex()
                        .items_center()
                        .rounded(px(11.))
                        .border_1()
                        .border_color(if always { acc_line() } else { c(LINE) })
                        .text_size(px(11.))
                        .text_color(if always {
                            c(ACC_TX)
                        } else if s.mode == SkillMode::Off {
                            c(TX3)
                        } else {
                            c(TX2)
                        })
                        .when(always, |d| d.bg(acc_tint()))
                        .child(mode_label(s.mode)),
                );
            col = col.child(row);
            if open {
                col = col.child(self.skill_card(s, window, cx));
            }
        }
        col.into_any_element()
    }

    /// The card of an open skill.
    fn skill_card(
        &mut self,
        s: &SkillInfo,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut card = div()
            .mx(px(10.))
            .mb(px(6.))
            .p(px(10.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE))
            .bg(c(S2))
            .flex()
            .flex_col()
            .gap(px(8.));
        let src = match s.source {
            Some(SkillSource::Edited) => crate::i18n::tr(" \u{b7} edited by you"),
            Some(SkillSource::Own) => crate::i18n::tr(" \u{b7} your own skill"),
            _ => "",
        };
        card = card
            .child(div().text_size(px(11.)).text_color(c(TX3)).child(format!(
                "{}{src}",
                if s.category.is_empty() {
                    crate::i18n::tr("Other")
                } else {
                    &s.category
                }
            )))
            .child(
                div()
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(s.summary.clone()),
            );
        if s.changed {
            let id = s.id.clone();
            card = card.child(
                div()
                    .flex()
                    .flex_col()
                    .gap(px(4.))
                    .child(div().text_size(px(11.)).text_color(c(WARN)).child(
                        crate::i18n::tr("This copy was changed in the model. The app leaves it alone until you take over the current version; the changed copy goes into a backup."),
                    ))
                    .child(
                        chip("sk-take", crate::i18n::tr("Take over current version"), false).on_click(cx.listener(
                            move |this, _: &ClickEvent, _, cx| this.take_over_skill(&id, cx),
                        )),
                    ),
            );
        }
        for p in &s.problems {
            card = card.child(
                div()
                    .text_size(px(11.))
                    .text_color(c(WARN))
                    .child(p.clone()),
            );
        }
        // the level
        let mut seg = div().flex().gap(px(6.));
        for (k, m) in [SkillMode::Off, SkillMode::Demand, SkillMode::Always]
            .into_iter()
            .enumerate()
        {
            let id = s.id.clone();
            // a skill with no library entry and no copy cannot be switched on
            let possible = m == SkillMode::Off || s.source.is_some() || s.file.is_some();
            let ch = chip(("sk-mode", k), mode_label(m), s.mode == m);
            seg = seg.child(if possible {
                ch.on_click(
                    cx.listener(move |this, _: &ClickEvent, _, cx| this.set_skill_mode(&id, m, cx)),
                )
            } else {
                ch.opacity(0.4)
            });
        }
        card = card
            .child(
                div()
                    .text_size(px(11.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("FOR THIS MODEL")),
            )
            .child(seg)
            .child(
                div()
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(mode_hint(s.mode)),
            );
        // settings
        if !s.vars.is_empty() {
            let customized = s.vars.iter().filter(|(d, v)| *v != d.default).count();
            let id = s.id.clone();
            card = card.child(
                div()
                    .flex()
                    .items_center()
                    .child(
                        div()
                            .flex_1()
                            .text_size(px(11.))
                            .font_weight(FontWeight::SEMIBOLD)
                            .text_color(c(TX3))
                            .child(crate::i18n::tr("SETTINGS")),
                    )
                    .when(customized > 0, |d| {
                        d.child(
                            div()
                                .id("sk-reset-all")
                                .text_size(px(11.))
                                .text_color(c(ACC_TX))
                                .cursor_pointer()
                                .child(crate::tf!("{} customized · Reset", customized))
                                .on_click(cx.listener({
                                    let vars: Vec<String> =
                                        s.vars.iter().map(|(d, _)| d.name.clone()).collect();
                                    move |this, _: &ClickEvent, _, cx| {
                                        this.configure_skill(
                                            &id,
                                            vars.iter().map(|n| (n.clone(), None)).collect(),
                                            cx,
                                        )
                                    }
                                })),
                        )
                    }),
            );
            for (vi, (d, val)) in s.vars.iter().enumerate() {
                let is_default = *val == d.default;
                let mut line = div().flex().items_center().gap(px(6.)).child(
                    div()
                        .w(px(96.))
                        .flex_none()
                        .text_size(px(12.))
                        .text_color(if is_default { c(TX2) } else { c(ACC_TX) })
                        .child(d.label.clone()),
                );
                if d.is_choice() {
                    let mut opts = div().flex().flex_wrap().gap(px(4.));
                    for (oi, (ov, ol)) in d.options.iter().enumerate() {
                        let (sid, name, ovv) = (s.id.clone(), d.name.clone(), ov.clone());
                        let on = *val == SkillValue::Text(ov.clone());
                        opts = opts.child(chip(("sk-opt", vi * 20 + oi), ol, on).on_click(
                            cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.configure_skill(
                                    &sid,
                                    vec![(name.clone(), Some(SkillValue::Text(ovv.clone())))],
                                    cx,
                                )
                            }),
                        ));
                    }
                    line = line.child(opts);
                } else {
                    let text = match val {
                        SkillValue::Num(n) => trim_num(*n),
                        SkillValue::Text(t) => t.clone(),
                    };
                    let input = self.skill_input(&s.id, d, text, window, cx);
                    line = line
                        .child(
                            div()
                                .w(px(70.))
                                .h(px(26.))
                                .child(Input::new(&input).h_full()),
                        )
                        .child(
                            div()
                                .text_size(px(11.))
                                .text_color(c(TX3))
                                .child(d.unit.clone()),
                        );
                }
                if !is_default {
                    let (sid, name) = (s.id.clone(), d.name.clone());
                    line = line.child(
                        div()
                            .id(("sk-reset", vi))
                            .cursor_pointer()
                            .text_color(c(TX3))
                            .hover(|x| x.text_color(c(TX)))
                            .child(icon("undo", 13.))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.configure_skill(&sid, vec![(name.clone(), None)], cx)
                            })),
                    );
                }
                card = card.child(line);
                if let (Some(lo), Some(hi)) = (d.min, d.max) {
                    card = card.child(
                        div()
                            .pl(px(102.))
                            .text_size(px(10.))
                            .text_color(c(TX3))
                            .child(crate::tf!(
                                "{} to {}{}",
                                trim_num(lo),
                                trim_num(hi),
                                if d.unit.is_empty() {
                                    String::new()
                                } else {
                                    format!(" {}", d.unit)
                                }
                            )),
                    );
                }
            }
        }
        if !s.topics.is_empty() {
            card = card.child(
                div()
                    .text_size(px(11.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("WHAT THE AGENT WATCHES FOR")),
            );
            for t in &s.topics {
                card = card.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(format!("\u{2022} {t}")),
                );
            }
        }
        // actions
        let mut acts = div().flex().flex_wrap().gap(px(6.));
        if let Some(file) = s.file.clone() {
            acts = acts.child(
                chip("sk-view", crate::i18n::tr("View file"), false).on_click(cx.listener(
                    move |this, _: &ClickEvent, window, cx| {
                        this.open_file(&file, window, cx);
                        this.code_open = true;
                        this.code_view = shell::CodeView::Code;
                        cx.notify();
                    },
                )),
            );
        } else {
            card = card.child(div().text_size(px(11.)).text_color(c(TX3)).child(
                crate::i18n::tr("On \u{201c}On demand\u{201d} or \u{201c}Always\u{201d}, the skill is a Markdown file in the project and can be viewed."),
            ));
        }
        let text = skill_note(s);
        acts = acts.child(
            chip("sk-send", crate::i18n::tr("Send to agent"), true).on_click(cx.listener(
                move |this, _: &ClickEvent, _, cx| {
                    this.pending_insert = Some(text.clone());
                    this.agent_open = true;
                    cx.notify();
                },
            )),
        );
        let _ = ACC;
        card.child(acts).into_any_element()
    }
}

/// Symbol before a category: the list is long, so the groups are easier to find.
pub fn category_icon(cat: &str) -> &'static str {
    match cat {
        "Way of working" | "Arbeitsweise" => "route",
        "Manufacturing" | "Fertigungsverfahren" => "wrench",
        "Design knowledge" | "Konstruktionswissen" => "compass",
        "Check and present" | "Pr\u{fc}fen und Zeigen" => "gauge",
        _ => "book",
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    const SKILL: &str = "---\ntitle: Printing\nname: 3D printing\nsummary: Wall {{wall}} mm for the printer\ncategory: Manufacturing\nvar wall: 1.2 | mm | Wall | 0.4..5\nvar mat: PLA | | Material | PLA, PETG=Petg\n---\n# Printing\nWalls of {{wall}} mm, {{mat}}.\n";

    fn setup() -> (tempfile::TempDir, SkillDirs) {
        let d = tempfile::tempdir().unwrap();
        let bundled = d.path().join("lib");
        fs::create_dir_all(&bundled).unwrap();
        fs::write(bundled.join("printing.md"), SKILL).unwrap();
        let root = d.path().join("model");
        fs::create_dir_all(root.join(".soma/skills")).unwrap();
        let user = d.path().join("user");
        (d, SkillDirs { bundled, user })
    }

    #[test]
    fn lists_library_skills_with_values_and_levels() {
        let (d, dirs) = setup();
        let root = d.path().join("model");
        let modes = SkillModes::default();
        let l = list_info(&root, &dirs, &modes, &Value::Null);
        assert_eq!(l.len(), 1);
        assert_eq!(l[0].mode, SkillMode::Off);
        assert_eq!(l[0].summary, "Wall 1.2 mm for the printer");
        assert_eq!(l[0].vars.len(), 2);
        // a setting changes the shown text
        let l = list_info(&root, &dirs, &modes, &json!({"printing": {"wall": 2.0}}));
        assert_eq!(l[0].summary, "Wall 2 mm for the printer");
        assert_eq!(level_counts(&l), (0, 0, 1));
    }

    #[test]
    fn warns_about_missing_copy_and_agents_entry() {
        let (d, dirs) = setup();
        let root = d.path().join("model");
        let modes = SkillModes {
            always: vec!["printing".into()],
            demand: vec![],
        };
        let l = list_info(&root, &dirs, &modes, &Value::Null);
        assert!(
            l[0].problems
                .iter()
                .any(|p| p.contains("missing or unreadable"))
        );
        // with the copy written and AGENTS.md naming it, nothing is wrong
        let values = SkillValues::new();
        skills::copy_skill(
            &root,
            &dirs,
            "printing",
            &d.path().join("bk"),
            &values,
            OnMode::Always,
            None,
        )
        .unwrap();
        let entries = skills::agents_entries(&root, &dirs, &modes);
        fs::write(root.join("AGENTS.md"), "# A\n").unwrap();
        assert!(skills::write_agents_list(&root, &entries).is_none());
        let l = list_info(&root, &dirs, &modes, &Value::Null);
        assert!(l[0].problems.is_empty(), "{:?}", l[0].problems);
        assert!(!l[0].changed);
        // an edit of the copy is "changed"
        let f = root.join(".soma/skills/printing.md");
        fs::write(&f, fs::read_to_string(&f).unwrap() + "\nmy note\n").unwrap();
        assert!(list_info(&root, &dirs, &modes, &Value::Null)[0].changed);
        // listed under the other level in AGENTS.md
        let demand = SkillModes {
            always: vec![],
            demand: vec!["printing".into()],
        };
        let l = list_info(&root, &dirs, &demand, &Value::Null);
        assert!(
            l[0].problems
                .iter()
                .any(|p| p.contains("lists this skill under")),
            "{:?}",
            l[0].problems
        );
    }

    #[test]
    fn skill_only_in_the_project_is_listed_without_settings() {
        let (d, dirs) = setup();
        let root = d.path().join("model");
        fs::write(root.join(".soma/skills/other.md"), "# Other\n").unwrap();
        let modes = SkillModes {
            always: vec![],
            demand: vec!["other".into()],
        };
        let l = list_info(&root, &dirs, &modes, &Value::Null);
        let o = l.iter().find(|s| s.id == "other").unwrap();
        assert!(o.source.is_none());
        assert!(o.vars.is_empty());
        assert!(o.problems.iter().any(|p| p.contains("Neither this app")));
    }

    #[test]
    fn note_names_file_and_changed_settings() {
        let (d, dirs) = setup();
        let root = d.path().join("model");
        let modes = SkillModes {
            always: vec![],
            demand: vec!["printing".into()],
        };
        let l = list_info(
            &root,
            &dirs,
            &modes,
            &json!({"printing": {"wall": 2.5, "mat": "PETG"}}),
        );
        let n = skill_note(&l[0]);
        assert!(n.contains(".soma/skills/printing.md"));
        assert!(n.contains("Wall = 2.5 mm"), "{n}");
        assert!(n.contains("Material = Petg"), "{n}");
    }

    #[test]
    fn shows_values_with_units_and_choice_labels() {
        let v = VarDef {
            name: "a".into(),
            label: "A".into(),
            unit: "\u{b0}".into(),
            default: SkillValue::Num(45.0),
            options: vec![],
            min: None,
            max: None,
        };
        assert_eq!(show_value(&v, &SkillValue::Num(45.5)), "45.5\u{b0}");
        assert_eq!(show_text("x {{unknown}} y", &[]), "x {{unknown}} y");
    }

    #[test]
    fn agents_sections_split_at_the_demand_heading() {
        let t = format!(
            "{}\n- `a`\n### Read when relevant\n- `b`\n{}",
            skills::BEGIN,
            skills::END
        );
        let (a, d) = agents_sections(&t);
        assert!(a.contains("`a`") && !a.contains("`b`"));
        assert!(d.contains("`b`"));
    }
}
