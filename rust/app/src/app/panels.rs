//! The Help and Skills panels. They are views of the middle area, like the settings page.

use super::*;
use soma_core::animations::{AnimList, read_anim_list, unbuilt_anim_files};
use soma_core::coalesce::{Coalescer, Files};
use soma_core::components;
use soma_core::drawings::{DrawingList, read_drawing_list};
use soma_core::skills::{self, OnMode, SkillDirs, SkillMode, SkillValues};

/// Which page the middle area shows instead of the editor. The rail navigates with `shell::Side` and the
/// panels with their own modules; only `Help` is set today. The other variants stay for the page match in
/// `shell.rs` and the older full-page panels below (kept like `settings_panel_legacy`, I-029).
#[derive(Clone, Copy, PartialEq, Eq)]
#[allow(dead_code)]
pub enum Page {
    Help,
    Skills,
    Animations,
    Drawings,
    Components,
}

/// The two background builders (animations, drawings): one run at a time, one follow-up for everything asked meanwhile.
#[derive(Default)]
pub struct Jobs {
    anim: Coalescer,
    pub(super) drawings: Coalescer,
    /// The lists as the last look at the project found them (rendering must not read files every frame).
    anims: AnimList,
    pub(super) drawing_list: DrawingList,
    pub(super) components: Vec<serde_json::Value>,
    pub(super) components_error: Option<String>,
    pub(super) notes: std::collections::BTreeMap<&'static str, String>,
}

#[derive(Clone, Copy, PartialEq, Eq)]
pub(super) enum Kind {
    Anim,
    Drawing,
}

impl Kind {
    fn word(self) -> &'static str {
        match self {
            Kind::Anim => "anim",
            Kind::Drawing => "drawing",
        }
    }
}

impl SomaApp {
    pub(super) fn skill_dirs(&self) -> SkillDirs {
        SkillDirs {
            bundled: platform::skills_dir(),
            user: self.ws.dirs.user_skills(),
        }
    }

    /// The user guide: the bundled skill `soma-app`, one section per `##` heading, without the parts meant for the agent.
    pub(super) fn help_panel(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let raw = std::fs::read_to_string(platform::skills_dir().join("soma-app.md")).ok();
        let Some(raw) = raw else {
            return div()
                .p_3()
                .text_color(muted)
                .child(crate::i18n::tr(
                    "The user guide is missing from this installation.",
                ))
                .into_any_element();
        };
        let sections = soma_core::shared::help_sections(raw).unwrap_or_default();
        let shown = self.help_section.min(sections.len().saturating_sub(1));
        let mut nav = div().flex().flex_wrap().gap_1().p_2();
        for (i, s) in sections.iter().enumerate() {
            nav = nav.child(
                Button::new(("help-section", i))
                    .small()
                    .label(s["title"].as_str().unwrap_or("").to_string())
                    .when(i == shown, |b| b.primary())
                    .when(i != shown, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.help_section = i;
                        cx.notify();
                    })),
            );
        }
        let text = sections
            .get(shown)
            .map(|s| s["text"].as_str().unwrap_or("").to_string())
            .unwrap_or_default();
        div()
            .id("help")
            .flex()
            .flex_col()
            .size_full()
            .child(
                div()
                    .px_3()
                    .pt_2()
                    .flex()
                    .items_center()
                    .gap_1()
                    .child(div().flex_1().text_lg().child(crate::i18n::tr("Help")))
                    // H11, as in the Electron help: the tour and the video from the top of the page
                    .child(
                        Button::new("help-tour")
                            .small()
                            .label(crate::i18n::tr("Start tutorial"))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.start_tutorial(window, cx)
                            })),
                    )
                    .child(
                        Button::new("help-video")
                            .small()
                            .label(crate::i18n::tr("Watch video"))
                            .on_click(cx.listener(|_, _: &ClickEvent, _, cx| {
                                cx.open_url(super::start_ui::TUTORIAL_VIDEO)
                            })),
                    ),
            )
            .child(nav)
            .child(
                div()
                    .id("help-text")
                    .flex_1()
                    .overflow_y_scroll()
                    .p_3()
                    .child(self.help_body(shown, text, window, cx)),
            )
            .into_any_element()
    }

    /// The skills of the library with their level for the open model. The Skills panel in the side is
    /// `skills_side` now; this older full-page version stays (I-029).
    #[allow(dead_code)]
    pub(super) fn skills_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .id("skills")
            .flex()
            .flex_col()
            .gap_2()
            .p_3()
            .size_full()
            .overflow_y_scroll()
            .text_sm();
        col = col.child(div().text_lg().child(crate::i18n::tr("Skills")));
        let Some(m) = &self.model else {
            return col
                .child(div().text_color(muted).child(crate::i18n::tr(
                    "Open a model to switch its skills on or off.",
                )))
                .into_any_element();
        };
        let modes = self
            .ws
            .read_skill_modes(&m.id)
            .map(|(a, d)| skills::SkillModes {
                always: a,
                demand: d,
            });
        let Some(modes) = modes else {
            return col
                .child(div().text_color(muted).child(crate::i18n::tr(
                    ".soma/project.json is missing or unreadable, so no skill can be recorded.",
                )))
                .into_any_element();
        };
        let mut list: Vec<skills::Parsed> = skills::library_skills(&self.skill_dirs())
            .into_values()
            .map(|l| l.skill)
            .collect();
        skills::sort_skills(&mut list);
        col = col.child(div().text_xs().text_color(muted).child(
            crate::i18n::tr("Always: the agent reads it before every change. On demand: when the topic comes up. Off: not in the model."),
        ));
        let mut last_category = String::new();
        for (i, s) in list.into_iter().enumerate() {
            if s.category != last_category {
                last_category = s.category.clone();
                col = col.child(
                    div()
                        .pt_2()
                        .text_color(muted)
                        .child(if s.category.is_empty() {
                            crate::i18n::tr("Other").to_string()
                        } else {
                            s.category.clone()
                        }),
                );
            }
            let current = modes.mode_of(&s.id);
            let id = s.id.clone();
            let mut row = div()
                .flex()
                .flex_wrap()
                .gap_1()
                .items_center()
                .child(div().w(px(180.)).child(s.title.clone()));
            for (j, (label, mode)) in [
                (crate::i18n::tr("Off"), SkillMode::Off),
                (crate::i18n::tr("On demand"), SkillMode::Demand),
                (crate::i18n::tr("Always"), SkillMode::Always),
            ]
            .into_iter()
            .enumerate()
            {
                let id = id.clone();
                row = row.child(
                    Button::new(("skill", i * 3 + j))
                        .small()
                        .label(label)
                        .when(current == mode, |b| b.primary())
                        .when(current != mode, |b| b.ghost())
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.set_skill_mode(&id, mode, cx)
                        })),
                );
            }
            col = col.child(row);
            if !s.summary.is_empty() {
                col = col.child(div().text_xs().text_color(muted).child(s.summary.clone()));
            }
        }
        col.into_any_element()
    }

    /// Switches a skill of the open model to another level: the copy in `.soma/skills/` (a differing copy goes into the
    /// backup first), `project.json`, and the section in AGENTS.md.
    pub(super) fn set_skill_mode(&mut self, id: &str, mode: SkillMode, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let (mid, dir) = (m.id.clone(), m.dir.clone());
        let dirs = self.skill_dirs();
        let Some((always, demand)) = self.ws.read_skill_modes(&mid) else {
            return self.say(
                crate::i18n::tr(
                    ".soma/project.json is missing or unreadable, so no skill can be recorded.",
                ),
                cx,
            );
        };
        let before = skills::SkillModes { always, demand };
        let after = before.with_mode(id, mode);
        let backups = self.ws.dirs.skill_backups(&mid);
        let values = SkillValues::new();
        let result: Result<Option<std::path::PathBuf>, String> = match mode {
            SkillMode::Off => skills::remove_skill(&dir, &dirs, id, &backups, &values),
            SkillMode::Always => skills::copy_skill(
                &dir,
                &dirs,
                id,
                &backups,
                &values,
                OnMode::Always,
                Some(&values),
            ),
            SkillMode::Demand => skills::copy_skill(
                &dir,
                &dirs,
                id,
                &backups,
                &values,
                OnMode::Demand,
                Some(&values),
            ),
        };
        let backup = match result {
            Ok(b) => b,
            Err(e) => return self.say(e, cx),
        };
        let stamp = skills::project_copy(&dir, id).map(|c| skills::copy_stamp(&c));
        if let Err(e) = self.ws.update_project_skills(
            &mid,
            Some((&after.always, &after.demand)),
            None,
            &[(id, stamp.as_deref())],
        ) {
            return self.say(e, cx);
        }
        let warning = skills::write_agents_list(&dir, &skills::agents_entries(&dir, &dirs, &after));
        let mut text = crate::tf!(
            "Skill {}: {}",
            id,
            match mode {
                SkillMode::Off => "off",
                SkillMode::Demand => crate::i18n::tr("on demand"),
                SkillMode::Always => "always",
            }
        );
        if let Some(b) = backup {
            text.push_str(&crate::tf!(
                ". The copy that was in the model is kept: {}",
                b.display()
            ));
        }
        if let Some(w) = warning {
            text.push_str(&format!(". {w}"));
        }
        if let Some(m) = &mut self.model {
            m.tree = list_files(&m.dir);
        }
        self.say(text, cx);
    }

    pub(super) fn show_page(&mut self, page: Page, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = if self.page == Some(page) {
            None
        } else {
            Some(page)
        };
        self.refresh_lists();
        cx.notify();
    }

    /// Looks at the project again: animations, drawings and components.
    pub(super) fn refresh_lists(&mut self) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        self.jobs.anims = read_anim_list(&dir, self.jobs.anim.busy());
        self.jobs.drawing_list = read_drawing_list(&dir, self.jobs.drawings.busy());
        let (list, err) = components::list_or_error(&soma_core::paths::python_exe(None), &dir);
        self.jobs.components = list;
        self.jobs.components_error = err;
    }

    // ---- animations and drawings: the same machinery ----

    pub(super) fn request_build(
        &mut self,
        kind: Kind,
        file: Option<String>,
        cx: &mut Context<Self>,
    ) {
        let co = if kind == Kind::Anim {
            &mut self.jobs.anim
        } else {
            &mut self.jobs.drawings
        };
        match co.request(file.as_deref()) {
            Some(files) => self.run_build(kind, files, cx),
            None => cx.notify(), // a run is going; one more follows
        }
    }

    fn run_build(&mut self, kind: Kind, files: Files, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        self.refresh_lists();
        self.say(crate::tf!("Building {}s ...", kind.word()), cx);
        cx.spawn(async move |this, cx| {
            let d = dir.clone();
            let errors: Vec<String> = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    let project = d.to_string_lossy().into_owned();
                    let mut errors = Vec::new();
                    // `None`: everything, one run without a file
                    for f in files.map_or_else(|| vec![None], |v| v.into_iter().map(Some).collect())
                    {
                        let mut args = vec![kind.word(), "build"];
                        if let Some(f) = &f {
                            args.push(f.as_str());
                        }
                        args.extend(["--project", &project, "--json"]);
                        let r = soma_core::build::run_soma(
                            &python,
                            &args,
                            &d,
                            std::time::Duration::from_secs(600),
                        );
                        // Errors of single files are in the index. Without a JSON answer nothing worked at all.
                        if !r.out.trim().starts_with('{') {
                            let text = if r.err.trim().is_empty() {
                                &r.out
                            } else {
                                &r.err
                            };
                            let tail: Vec<&str> = text
                                .trim()
                                .lines()
                                .rev()
                                .take(3)
                                .collect::<Vec<_>>()
                                .into_iter()
                                .rev()
                                .collect();
                            errors.push(if tail.is_empty() {
                                crate::tf!("soma {} build returned no result", kind.word())
                            } else {
                                tail.join("\n")
                            });
                        }
                    }
                    errors
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                let co = if kind == Kind::Anim {
                    &mut this.jobs.anim
                } else {
                    &mut this.jobs.drawings
                };
                let next = co.finished(false);
                if let Some(e) = errors.first() {
                    this.jobs.notes.insert(kind.word(), e.clone());
                } else {
                    this.jobs.notes.remove(kind.word());
                }
                match next {
                    Some(files) => this.run_build(kind, files, cx),
                    None => {
                        this.refresh_lists();
                        let text = errors
                            .first()
                            .cloned()
                            .unwrap_or_else(|| crate::tf!("{}s are built", kind.word()));
                        this.say(text, cx);
                    }
                }
            });
        })
        .detach();
    }

    pub(super) fn anim_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .id("anims")
            .flex()
            .flex_col()
            .gap_2()
            .p_3()
            .size_full()
            .overflow_y_scroll()
            .text_sm();
        col = col.child(div().text_lg().child(crate::i18n::tr("Animations")));
        let Some(m) = &self.model else {
            return col
                .child(
                    div()
                        .text_color(muted)
                        .child(crate::i18n::tr("Open a model to see its animations.")),
                )
                .into_any_element();
        };
        let list = &self.jobs.anims;
        let unbuilt = unbuilt_anim_files(&m.dir, list);
        col = col.child(
            div()
                .flex()
                .gap_2()
                .items_center()
                .child(
                    Button::new("anim-all")
                        .small()
                        .primary()
                        .label(if self.jobs.anim.busy() {
                            crate::i18n::tr("Building ...")
                        } else {
                            crate::i18n::tr("Build all")
                        })
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.request_build(Kind::Anim, None, cx)
                        })),
                )
                .child(
                    Button::new("anim-refresh")
                        .small()
                        .ghost()
                        .label(crate::i18n::tr("Refresh"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.refresh_lists();
                            cx.notify();
                        })),
                ),
        );
        if let Some(n) = self.jobs.notes.get("anim") {
            col = col.child(div().text_xs().text_color(muted).child(n.clone()));
        }
        if list.animations.is_empty() && list.errors.is_empty() && unbuilt.is_empty() {
            col = col.child(div().text_color(muted).child(crate::i18n::tr(
                "No animations. Put a Python file in animations/ (the agent can write one).",
            )));
        }
        for (i, a) in list.animations.iter().enumerate() {
            let file = a.file.clone();
            col = col.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(180.)).child(a.name.clone()))
                    .child(div().text_xs().text_color(muted).child(crate::tf!(
                        "{} s, {} parts{}",
                        format!("{:.1}", a.duration),
                        a.parts,
                        if a.stale {
                            crate::i18n::tr(", out of date")
                        } else {
                            ""
                        }
                    )))
                    .child(
                        Button::new(("anim-one", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Rebuild"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.request_build(Kind::Anim, Some(file.clone()), cx)
                            })),
                    ),
            );
        }
        for e in &list.errors {
            col = col.child(div().text_xs().child(format!(
                "{}{}: {}",
                e.file,
                e.line.map_or(String::new(), |l| format!(":{l}")),
                e.message
            )));
        }
        for (i, f) in unbuilt.into_iter().enumerate() {
            let file = f.clone();
            col = col.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(180.)).child(f))
                    .child(
                        div()
                            .text_xs()
                            .text_color(muted)
                            .child(crate::i18n::tr("not built yet")),
                    )
                    .child(
                        Button::new(("anim-new", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Build"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.request_build(Kind::Anim, Some(file.clone()), cx)
                            })),
                    ),
            );
        }
        let videos = self.videos_section(cx);
        col.child(videos).into_any_element()
    }

    /// The older full-page drawings panel; the Drawings document is `drawings_view.rs` now (kept, I-029).
    #[allow(dead_code)]
    pub(super) fn drawings_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .id("drawings")
            .flex()
            .flex_col()
            .gap_2()
            .p_3()
            .size_full()
            .overflow_y_scroll()
            .text_sm();
        col = col.child(div().text_lg().child(crate::i18n::tr("Drawings")));
        if self.model.is_none() {
            return col
                .child(
                    div()
                        .text_color(muted)
                        .child(crate::i18n::tr("Open a model to see its drawings.")),
                )
                .into_any_element();
        }
        let list = &self.jobs.drawing_list;
        col = col.child(
            div()
                .flex()
                .gap_2()
                .items_center()
                .child(
                    Button::new("draw-all")
                        .small()
                        .primary()
                        .label(if self.jobs.drawings.busy() {
                            crate::i18n::tr("Building ...")
                        } else {
                            crate::i18n::tr("Build all")
                        })
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.request_build(Kind::Drawing, None, cx)
                        })),
                )
                .child(
                    Button::new("draw-refresh")
                        .small()
                        .ghost()
                        .label(crate::i18n::tr("Refresh"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.refresh_lists();
                            cx.notify();
                        })),
                ),
        );
        if let Some(n) = self.jobs.notes.get("drawing") {
            col = col.child(div().text_xs().text_color(muted).child(n.clone()));
        }
        if list.drawings.is_empty() && list.errors.is_empty() && list.unbuilt.is_empty() {
            col = col.child(div().text_color(muted).child(crate::i18n::tr(
                "No drawings. Put a Python file in drawings/ (the agent can write one).",
            )));
        }
        for (i, d) in list.drawings.iter().enumerate() {
            let file = d["file"].as_str().map(String::from);
            let views = d["views"].as_array().map_or(0, Vec::len);
            let dims = d["dims"].as_array().map_or(0, Vec::len);
            let mut row = div()
                .flex()
                .gap_2()
                .items_center()
                .child(
                    div()
                        .w(px(180.))
                        .child(d["name"].as_str().unwrap_or("").to_string()),
                )
                .child(div().text_xs().text_color(muted).child(crate::tf!(
                    "{} {} x {} {}, {} views, {} dimensions{}",
                    d["size"].as_str().unwrap_or(""),
                    d["width"],
                    d["height"],
                    d["units"].as_str().unwrap_or("mm"),
                    views,
                    dims,
                    if d["stale"] == true {
                        crate::i18n::tr(", out of date")
                    } else {
                        ""
                    }
                )));
            if let Some(f) = file {
                row = row.child(
                    Button::new(("draw-one", i))
                        .small()
                        .ghost()
                        .label(crate::i18n::tr("Rebuild"))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.request_build(Kind::Drawing, Some(f.clone()), cx)
                        })),
                );
            }
            col = col.child(row);
            for w in d["warnings"].as_array().into_iter().flatten() {
                col = col.child(div().pl_3().text_xs().text_color(muted).child(crate::tf!(
                    "Warning: {}",
                    w["message"].as_str().unwrap_or("")
                )));
            }
        }
        for e in &list.errors {
            col = col.child(div().text_xs().child(format!(
                "{}: {}",
                e["file"].as_str().unwrap_or(""),
                e["message"].as_str().unwrap_or("")
            )));
        }
        for (i, f) in list.unbuilt.iter().enumerate() {
            let file = f.clone();
            col = col.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(180.)).child(f.clone()))
                    .child(
                        div()
                            .text_xs()
                            .text_color(muted)
                            .child(crate::i18n::tr("not built yet")),
                    )
                    .child(
                        Button::new(("draw-new", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Build"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.request_build(Kind::Drawing, Some(file.clone()), cx)
                            })),
                    ),
            );
        }
        col.into_any_element()
    }

    // ---- components ----

    /// The older full-page components panel; `components_panel.rs` is the live one (kept, I-029).
    #[allow(dead_code)]
    pub(super) fn components_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .id("components")
            .flex()
            .flex_col()
            .gap_2()
            .p_3()
            .size_full()
            .overflow_y_scroll()
            .text_sm();
        col = col.child(div().text_lg().child(crate::i18n::tr("Components")));
        if self.model.is_none() {
            return col
                .child(
                    div()
                        .text_color(muted)
                        .child(crate::i18n::tr("Open a model to see its components.")),
                )
                .into_any_element();
        }
        col = col
            .child(div().text_xs().text_color(muted).child(crate::i18n::tr("Other LazyCAD models inside this one. Linked: follows the original. Copy: independent.")))
            .child(
                div().flex().gap_2()
                    .child(Button::new("comp-linked").small().primary().label(crate::i18n::tr("Insert linked ...")).on_click(cx.listener(|this, _: &ClickEvent, window, cx| this.insert_dialog(false, window, cx))))
                    .child(Button::new("comp-copy").small().label(crate::i18n::tr("Insert copy ...")).on_click(cx.listener(|this, _: &ClickEvent, window, cx| this.insert_dialog(true, window, cx))))
                    .child(Button::new("comp-update-all").small().ghost().label(crate::i18n::tr("Update all")).on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.update_components(None, cx)))),
            );
        if let Some(e) = &self.jobs.components_error {
            col = col.child(
                div()
                    .text_xs()
                    .child(crate::tf!("The components could not be listed: {}", e)),
            );
        }
        if self.jobs.components.is_empty() && self.jobs.components_error.is_none() {
            col = col.child(
                div()
                    .text_color(muted)
                    .child(crate::i18n::tr("No components yet.")),
            );
        }
        for (i, c) in self.jobs.components.iter().enumerate() {
            let name = c["name"].as_str().unwrap_or("").to_string();
            let state = c["state"].as_str().unwrap_or("").to_string();
            let linked = c["source"].as_str().is_some();
            let (n1, n2, n3) = (name.clone(), name.clone(), name.clone());
            let mut row = div()
                .flex()
                .flex_wrap()
                .gap_2()
                .items_center()
                .child(div().w(px(160.)).child(name))
                .child(div().text_xs().text_color(muted).child(format!(
                    "{state}{}",
                    if c["changed"] == true {
                        crate::i18n::tr(", changed here")
                    } else {
                        ""
                    }
                )));
            if state == "outdated" {
                row = row.child(
                    Button::new(("comp-update", i))
                        .small()
                        .label(crate::i18n::tr("Update"))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.update_components(Some(n1.clone()), cx)
                        })),
                );
            }
            if linked {
                row = row
                    .child(
                        Button::new(("comp-relink", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Relink ..."))
                            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                                this.relink_dialog(&n2, window, cx)
                            })),
                    )
                    .child(
                        Button::new(("comp-unlink", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Unlink"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.decision = Some(super::Decision::Unlink { name: n3.clone() });
                                cx.notify();
                            })),
                    );
            }
            col = col.child(row);
        }
        col.into_any_element()
    }

    pub(super) fn insert_dialog(
        &mut self,
        copy: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: true,
            multiple: false,
            prompt: Some(crate::i18n::tr("Insert").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                if let Some(p) = paths.into_iter().next() {
                    let _ =
                        this.update_in(cx, |this, _, cx| this.insert_component(p, copy, None, cx));
                }
            }
        })
        .detach();
    }

    pub(super) fn insert_component(
        &mut self,
        file: std::path::PathBuf,
        copy: bool,
        name: Option<String>,
        cx: &mut Context<Self>,
    ) {
        let Some(m) = &self.model else { return };
        let (id, dir) = (m.id.clone(), m.dir.clone());
        let own = self
            .ws
            .get_app_state(&id)
            .get("zipPath")
            .and_then(|v| v.as_str())
            .map(std::path::PathBuf::from);
        let backups = self.ws.dirs.backups();
        let python = soma_core::paths::python_exe(None);
        match components::insert_model(
            &python,
            &dir,
            &file,
            own.as_deref(),
            copy,
            name.as_deref(),
            &backups,
        ) {
            Ok(components::Insert::Added { component, placed }) => {
                let n = component["name"]
                    .as_str()
                    .unwrap_or("component")
                    .to_string();
                self.refresh_lists();
                if let Some(m) = &mut self.model {
                    m.tree = list_files(&m.dir);
                }
                self.say(
                    match placed {
                        Some(f) => crate::tf!("Inserted {} and added it to {}.", n, f),
                        None => {
                            crate::tf!("Inserted {}. Place it in the code with add_part(...).", n)
                        }
                    },
                    cx,
                );
            }
            Ok(components::Insert::NameTaken { suggested }) => {
                self.decision = Some(super::Decision::InsertSecond {
                    file,
                    copy,
                    name: suggested,
                });
                cx.notify();
            }
            Err(e) => self.say(e, cx),
        }
    }

    pub(super) fn update_components(&mut self, name: Option<String>, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let python = soma_core::paths::python_exe(None);
        let (todo, changed) = components::plan_update(&python, &m.dir, name.as_deref());
        if todo.is_empty() {
            return self.say(crate::i18n::tr("Nothing to update."), cx);
        }
        if changed.is_empty() {
            self.run_component_update(todo, false, cx);
        } else {
            self.decision = Some(super::Decision::UpdateChanged { names: changed });
            // the whole plan is run after the answer
            self.jobs.notes.insert("update-todo", todo.join("\u{1f}"));
            cx.notify();
        }
    }

    pub(super) fn run_component_update(
        &mut self,
        names: Vec<String>,
        force: bool,
        cx: &mut Context<Self>,
    ) {
        let Some(m) = &self.model else { return };
        // after an answer to "changed here" the planned list is the one noted (all to update, not only the changed)
        let planned = self
            .jobs
            .notes
            .remove("update-todo")
            .map(|s| s.split('\u{1f}').map(String::from).collect::<Vec<_>>());
        let names = planned.unwrap_or(names);
        let python = soma_core::paths::python_exe(None);
        let text = match components::update_components(&python, &m.dir, &names, force) {
            Ok(done) => crate::tf!("Updated {}.", done.join(", ")),
            Err((e, done)) => format!(
                "{e}{}",
                if done.is_empty() {
                    String::new()
                } else {
                    crate::tf!(" (updated before: {})", done.join(", "))
                }
            ),
        };
        self.refresh_lists();
        self.say(text, cx);
    }

    pub(super) fn relink_dialog(
        &mut self,
        name: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: true,
            multiple: false,
            prompt: Some(crate::i18n::tr("Original").into()),
        });
        let name = name.to_string();
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                if let Some(p) = paths.into_iter().next() {
                    let _ = this.update_in(cx, |this, _, cx| {
                        let Some(m) = &this.model else { return };
                        let r = components::relink_component(
                            &soma_core::paths::python_exe(None),
                            &m.dir,
                            &name,
                            &p,
                        );
                        this.refresh_lists();
                        this.say(
                            r.map_or_else(
                                |e| e,
                                |_| crate::tf!("{} is linked to {} again.", name, p.display()),
                            ),
                            cx,
                        );
                    });
                }
            }
        })
        .detach();
    }

    pub(super) fn unlink_component(&mut self, name: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let r = components::unlink_component(&soma_core::paths::python_exe(None), &m.dir, name);
        self.refresh_lists();
        self.say(
            r.map_or_else(
                |e| e,
                |_| crate::tf!("{} is an independent copy now.", name),
            ),
            cx,
        );
    }
}
