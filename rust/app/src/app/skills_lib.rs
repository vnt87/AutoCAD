//! Settings > Skills (`renderer/settings.ts`, E78): the skill library outside any model. A list with the level each skill
//! gets in new models (SK04), and an editor to create your own skills, edit built-in ones, import files, check the text,
//! reset or delete (SK05). The logic is `soma_core::skilllibrary`; nothing is replaced or removed without a backup.

use super::SomaApp;
use super::skills_panel::mode_label;
use crate::theme::{ACC, ERR, LINE, LINE2, S2, S3, TERM, TX, TX2, TX3, WARN, c};
use gpui::{
    AnyElement, ClickEvent, Context, Entity, InteractiveElement as _, IntoElement, ParentElement,
    SharedString, StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use gpui_component::{
    Disableable as _, Sizable as _,
    button::{Button, ButtonVariants as _},
    input::{Input, InputState},
};
use soma_core::skilllibrary::{
    self as lib, ImportChoice, ImportClash, LibRow, LibText, SkillCheck, check_skill_text,
};
use soma_core::skills::{SkillMode, SkillSource};
use std::path::PathBuf;

/// State of the tab: the editor with the open skill, the list and what the last action said.
pub struct SkillsLibUi {
    pub editor: Entity<InputState>,
    pub name: Entity<InputState>,
    pub sel: Option<String>,
    /// What the editor loaded (its "base": a file changed outside is backed up before saving).
    pub loaded: Option<LibText>,
    pub rows: Vec<LibRow>,
    pub ignored: Vec<lib::IgnoredFile>,
    pub note: Option<String>,
    /// Files whose id exists already, waiting for Replace, Import as a copy or Skip.
    pub clashes: Vec<(PathBuf, ImportClash)>,
    /// The rows were read once.
    fresh: bool,
}

impl SkillsLibUi {
    pub fn new(window: &mut Window, cx: &mut Context<SomaApp>) -> Self {
        Self {
            editor: cx.new(|cx| InputState::new(window, cx).multi_line(true).rows(24)),
            name: cx.new(|cx| {
                InputState::new(window, cx).placeholder(crate::i18n::tr("Name of a new skill"))
            }),
            sel: None,
            loaded: None,
            rows: Vec::new(),
            ignored: Vec::new(),
            note: None,
            clashes: Vec::new(),
            fresh: false,
        }
    }
}

fn source_label(s: SkillSource) -> &'static str {
    match s {
        SkillSource::Builtin => crate::i18n::tr("Built in"),
        SkillSource::Edited => crate::i18n::tr("Edited"),
        SkillSource::Own => crate::i18n::tr("Your own"),
    }
}

fn mode_word(m: SkillMode) -> &'static str {
    match m {
        SkillMode::Off => "off",
        SkillMode::Demand => "demand",
        SkillMode::Always => "always",
    }
}

impl SomaApp {
    /// Reads the library again (after every action, and when the tab opens).
    pub(super) fn skills_lib_reload(&mut self) {
        let dirs = self.skill_dirs();
        let defaults = self.ws.get_skill_defaults();
        let bases = self.ws.get_skill_bases();
        self.sl.rows = lib::library_rows(&dirs, &defaults, &bases);
        self.sl.ignored = lib::ignored_files(&dirs.user);
        self.sl.fresh = true;
    }

    /// The level new models get for one skill (SK04): the entry goes when it equals the skill's header.
    pub(super) fn set_default_level(&mut self, id: &str, mode: SkillMode, cx: &mut Context<Self>) {
        let Some(row) = self.sl.rows.iter().find(|r| r.id == id).cloned() else {
            return;
        };
        self.ws
            .set_skill_default(id, mode_word(mode), mode_word(row.factory_mode));
        self.skills_lib_reload();
        self.sl.note = Some(crate::tf!(
            "\u{201c}{}\u{201d}: new models get it {}.",
            row.title,
            mode_label(mode).to_lowercase()
        ));
        cx.notify();
    }

    fn open_in_editor(&mut self, id: &str, window: &mut Window, cx: &mut Context<Self>) {
        match lib::read_library_skill(&self.skill_dirs(), id) {
            Ok(t) => {
                let text = t.text.clone();
                self.sl
                    .editor
                    .update(cx, |s, cx| s.set_value(text, window, cx));
                self.sl.sel = Some(id.to_string());
                self.sl.loaded = Some(t);
            }
            Err(e) => self.sl.note = Some(e),
        }
        cx.notify();
    }

    pub(super) fn create_skill(
        &mut self,
        from: Option<String>,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let title = self.sl.name.read(cx).value().to_string();
        match lib::create_library_skill(&self.skill_dirs(), &title, from.as_deref()) {
            Ok(id) => {
                self.sl.name.update(cx, |s, cx| s.set_value("", window, cx));
                self.skills_lib_reload();
                self.open_in_editor(&id, window, cx);
                self.sl.note = Some(crate::tf!(
                    "\u{201c}{}\u{201d} created as {}.md. Write the rules and save. In a model, switch it on under Skills.",
                    title.trim(),
                    id
                ));
            }
            Err(e) => self.sl.note = Some(e),
        }
        cx.notify();
    }

    pub(super) fn save_skill(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(id), Some(loaded)) = (self.sl.sel.clone(), self.sl.loaded.clone()) else {
            return;
        };
        let text = self.sl.editor.read(cx).value().to_string();
        let dirs = self.skill_dirs();
        let bk = self.ws.dirs.library_backups();
        match lib::save_library_skill(&dirs, &id, &text, Some(&loaded.text), &bk) {
            Ok(saved) => {
                match &saved.base {
                    Some(Some(h)) => self.ws.set_skill_base(&id, Some(h)),
                    Some(None) => self.ws.set_skill_base(&id, None),
                    None => {}
                }
                let mut said = crate::i18n::tr(
                    "Saved. A model keeps its own copy: Take over under Skills replaces it.",
                )
                .to_string();
                if let Some(b) = &saved.backup {
                    said.push_str(&crate::tf!(" The earlier file is kept: {}", b.display()));
                }
                if !saved.warnings.is_empty() {
                    said.push_str(&crate::tf!(" {} hint(s) below.", saved.warnings.len()));
                }
                self.skills_lib_reload();
                self.open_in_editor(&id, window, cx);
                self.sl.note = Some(said);
            }
            Err(e) => self.sl.note = Some(e),
        }
        cx.notify();
    }

    /// Delete (own skills) or reset to the built-in version (edited ones); the file goes into the backup.
    pub(super) fn remove_skill_file(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let Some(id) = self.sl.sel.clone() else {
            return;
        };
        let bk = self.ws.dirs.library_backups();
        match lib::remove_library_skill(&self.skill_dirs(), &id, &bk) {
            Ok(backup) => {
                self.ws.set_skill_base(&id, None);
                self.skills_lib_reload();
                let mut said = crate::i18n::tr("Removed.").to_string();
                if let Some(b) = backup {
                    said.push_str(&crate::tf!(" The file is kept: {}", b.display()));
                }
                // an edited skill is still there (as the built-in), an own one is gone
                if self.sl.rows.iter().any(|r| r.id == id) {
                    self.open_in_editor(&id, window, cx);
                } else {
                    self.sl.sel = None;
                    self.sl.loaded = None;
                    self.sl
                        .editor
                        .update(cx, |s, cx| s.set_value("", window, cx));
                }
                self.sl.note = Some(said);
            }
            Err(e) => self.sl.note = Some(e),
        }
        cx.notify();
    }

    fn skills_import_pick(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: false,
            multiple: true,
            prompt: Some(crate::i18n::tr("Import skills").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                let _ = this.update(cx, |this, cx| this.skills_import_paths(paths, cx));
            }
        })
        .detach();
    }

    /// First pass: everything without a clash is imported, files with a clash wait for the person's choice.
    pub(super) fn skills_import_paths(&mut self, paths: Vec<PathBuf>, cx: &mut Context<Self>) {
        let dirs = self.skill_dirs();
        let bk = self.ws.dirs.library_backups();
        let mut clashes: Vec<(PathBuf, ImportClash)> = Vec::new();
        let mut seen: Vec<PathBuf> = Vec::new();
        let r = lib::import_library_skills(&dirs, &paths, &bk, &mut |c| {
            clashes.push((PathBuf::new(), c.clone()));
            ImportChoice::Skip
        });
        // the clash list is in file order; tie each to its file by name
        for (path, c) in clashes.iter_mut() {
            if let Some(p) = paths.iter().find(|p| {
                p.file_name().is_some_and(|n| n.to_string_lossy() == c.file) && !seen.contains(p)
            }) {
                seen.push(p.clone());
                *path = p.clone();
            }
        }
        self.apply_import(&r);
        self.sl.clashes.extend(clashes);
        cx.notify();
    }

    fn apply_import(&mut self, r: &lib::Imported) {
        for (id, h) in &r.bases {
            self.ws.set_skill_base(id, Some(h));
        }
        self.skills_lib_reload();
        let mut said = match r.ids.len() {
            0 => String::new(),
            1 => crate::tf!(
                "\u{201c}{}\u{201d} imported. In a model, switch it on under Skills.",
                r.ids[0]
            ),
            n => crate::tf!(
                "{} skills imported. In a model, switch them on under Skills.",
                n
            ),
        };
        for b in &r.backups {
            said.push_str(&crate::tf!(" Kept: {}", b.display()));
        }
        for w in &r.warnings {
            said.push_str(&format!(" {w}"));
        }
        if !said.is_empty() {
            self.sl.note = Some(said.trim().to_string());
        }
    }

    pub(super) fn answer_clash(&mut self, i: usize, choice: ImportChoice, cx: &mut Context<Self>) {
        if i >= self.sl.clashes.len() {
            return;
        }
        let (path, _) = self.sl.clashes.remove(i);
        let dirs = self.skill_dirs();
        let bk = self.ws.dirs.library_backups();
        let r = lib::import_library_skills(&dirs, &[path], &bk, &mut |_| choice);
        self.apply_import(&r);
        cx.notify();
    }

    fn reveal_skills_folder(&mut self, cx: &mut Context<Self>) {
        let dir = self.ws.dirs.user_skills();
        let _ = std::fs::create_dir_all(&dir);
        cx.reveal_path(&dir);
    }

    /// The tab's content.
    pub(super) fn skills_tab_lib(&mut self, cx: &mut Context<Self>) -> AnyElement {
        if !self.sl.fresh {
            self.skills_lib_reload();
        }
        let sel = self.sl.sel.clone();
        let rows = self.sl.rows.clone();
        let text_now = self.sl.editor.read(cx).value().to_string();
        let dirty = self.sl.loaded.as_ref().is_some_and(|l| l.text != text_now);
        let check: SkillCheck = if sel.is_some() {
            check_skill_text(&text_now)
        } else {
            SkillCheck::default()
        };

        // left: the list, with the level for new models on each row
        let mut list = div()
            .id("skills-lib-list")
            .w(px(330.))
            .flex_none()
            .min_h_0()
            .overflow_y_scroll()
            .flex()
            .flex_col()
            .gap(px(4.));
        let mut last_cat: Option<String> = None;
        for (i, r) in rows.iter().enumerate() {
            if last_cat.as_deref() != Some(r.category.as_str()) {
                last_cat = Some(r.category.clone());
                list = list.child(
                    div()
                        .pt(px(8.))
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(if r.category.is_empty() {
                            crate::i18n::tr("Other").to_string()
                        } else {
                            r.category.to_uppercase()
                        }),
                );
            }
            let id = r.id.clone();
            let on = sel.as_deref() == Some(r.id.as_str());
            let mut levels = div().flex().gap(px(2.));
            for (k, m) in [SkillMode::Off, SkillMode::Demand, SkillMode::Always]
                .into_iter()
                .enumerate()
            {
                let (id2, picked) = (r.id.clone(), r.default_mode == m);
                levels = levels.child(
                    div()
                        .id((SharedString::from(format!("sk-def-{i}")), k))
                        .h(px(22.))
                        .px(px(7.))
                        .flex()
                        .items_center()
                        .rounded(px(5.))
                        .cursor_pointer()
                        .text_size(px(11.))
                        .border_1()
                        .border_color(c(if picked { ACC } else { LINE }))
                        .text_color(c(if picked { ACC } else { TX2 }))
                        .hover(|d| d.bg(c(S3)))
                        .child(mode_label(m))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.set_default_level(&id2, m, cx)
                        })),
                );
            }
            list = list.child(
                div()
                    .id(("skill-lib-row", i))
                    .p(px(8.))
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(if on { ACC } else { LINE }))
                    .bg(c(if on { S3 } else { S2 }))
                    .cursor_pointer()
                    .flex()
                    .flex_col()
                    .gap(px(4.))
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        this.open_in_editor(&id, window, cx)
                    }))
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap(px(6.))
                            .child(div().text_color(c(TX)).child(r.title.clone()))
                            .child(
                                div()
                                    .text_size(px(10.5))
                                    .text_color(c(if r.newer_builtin { WARN } else { TX3 }))
                                    .child(if r.newer_builtin {
                                        crate::i18n::tr("Built-in version is newer").to_string()
                                    } else {
                                        source_label(r.source).to_string()
                                    }),
                            ),
                    )
                    .child(
                        div()
                            .text_size(px(11.5))
                            .text_color(c(TX2))
                            .child(r.summary.clone()),
                    )
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap(px(6.))
                            .child(
                                div()
                                    .text_size(px(11.))
                                    .text_color(c(TX3))
                                    .child(crate::i18n::tr("New models:")),
                            )
                            .child(levels),
                    ),
            );
        }
        if rows.is_empty() {
            list = list.child(
                div()
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("No skills yet.")),
            );
        }
        if !self.sl.ignored.is_empty() {
            let mut ig = div().pt(px(8.)).flex().flex_col().gap(px(2.)).child(
                div()
                    .text_size(px(11.))
                    .text_color(c(WARN))
                    .child(crate::i18n::tr("Files the app does not read")),
            );
            for f in &self.sl.ignored {
                ig = ig.child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(TX2))
                        .child(format!("{}: {}", f.name, f.reason)),
                );
            }
            list = list.child(ig);
        }

        // right: toolbar, note, clashes, editor, hints
        let sel_row = sel
            .as_ref()
            .and_then(|s| rows.iter().find(|r| r.id == *s))
            .cloned();
        let mut bar = div()
            .flex()
            .flex_wrap()
            .items_center()
            .gap(px(6.))
            .child(div().w(px(220.)).child(Input::new(&self.sl.name).small()));
        bar = bar
            .child(
                Button::new("sk-new")
                    .small()
                    .primary()
                    .label(crate::i18n::tr("New skill"))
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.create_skill(None, window, cx)
                    })),
            )
            .child({
                let from = sel.clone();
                Button::new("sk-copy")
                    .small()
                    .label(crate::i18n::tr("Copy selected"))
                    .disabled(sel.is_none())
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        this.create_skill(from.clone(), window, cx)
                    }))
            })
            .child(
                Button::new("sk-import")
                    .small()
                    .label(crate::i18n::tr("Import files ..."))
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.skills_import_pick(window, cx)
                    })),
            )
            .child(
                Button::new("sk-folder")
                    .small()
                    .ghost()
                    .label(crate::i18n::tr("Open folder"))
                    .on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.reveal_skills_folder(cx)),
                    ),
            );

        let mut right = div()
            .id("skills-lib-right")
            .flex_1()
            .min_w_0()
            .min_h_0()
            .overflow_y_scroll()
            .flex()
            .flex_col()
            .gap(px(8.))
            .child(bar);
        if let Some(n) = &self.sl.note {
            right = right.child(
                div()
                    .p(px(8.))
                    .rounded(px(6.))
                    .bg(c(S2))
                    .border_1()
                    .border_color(c(LINE2))
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(n.clone()),
            );
        }
        for (i, (_, cl)) in self.sl.clashes.iter().enumerate() {
            let detail = if cl.source == SkillSource::Own {
                crate::i18n::tr(
                    "Replace: your current version goes into the backup. Import as a copy: the file gets its own name.",
                )
            } else {
                crate::i18n::tr(
                    "Replace: the file takes the place of the built-in skill (an edited version goes into the backup). Import as a copy: the file gets its own name.",
                )
            };
            right = right.child(
                div()
                    .p(px(10.))
                    .rounded(px(8.))
                    .border_1()
                    .border_color(c(ACC))
                    .bg(c(S2))
                    .flex()
                    .flex_col()
                    .gap(px(6.))
                    .child(crate::tf!(
                        "\u{201c}{}\u{201d} ({}.md) already exists. Importing {}.",
                        cl.title,
                        cl.id,
                        cl.file
                    ))
                    .child(div().text_size(px(11.5)).text_color(c(TX2)).child(detail))
                    .child(
                        div()
                            .flex()
                            .gap(px(6.))
                            .child(
                                Button::new(("clash-replace", i))
                                    .small()
                                    .label(crate::i18n::tr("Replace"))
                                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                        this.answer_clash(i, ImportChoice::Replace, cx)
                                    })),
                            )
                            .child(
                                Button::new(("clash-copy", i))
                                    .small()
                                    .label(crate::i18n::tr("Import as a copy"))
                                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                        this.answer_clash(i, ImportChoice::Copy, cx)
                                    })),
                            )
                            .child(
                                Button::new(("clash-skip", i))
                                    .small()
                                    .ghost()
                                    .label(crate::i18n::tr("Skip"))
                                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                        this.answer_clash(i, ImportChoice::Skip, cx)
                                    })),
                            ),
                    ),
            );
        }
        if let Some(r) = sel_row {
            let removable = r.source != SkillSource::Builtin;
            let remove_label = if r.source == SkillSource::Own {
                crate::i18n::tr("Delete")
            } else {
                crate::i18n::tr("Reset to built-in")
            };
            right = right
                .child(
                    div()
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .child(
                            div()
                                .font_weight(gpui::FontWeight::MEDIUM)
                                .child(crate::tf!("{} ({}.md)", r.title, r.id)),
                        )
                        .child(div().text_color(c(TX3)).child(source_label(r.source)))
                        .child(div().flex_1())
                        .child(
                            Button::new("sk-save")
                                .small()
                                .primary()
                                .label(crate::i18n::tr("Save"))
                                .disabled(!dirty || !check.errors.is_empty())
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.save_skill(window, cx)
                                })),
                        )
                        .child(
                            Button::new("sk-revert")
                                .small()
                                .label(crate::i18n::tr("Revert"))
                                .disabled(!dirty)
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    if let Some(id) = this.sl.sel.clone() {
                                        this.open_in_editor(&id, window, cx)
                                    }
                                })),
                        )
                        .child(
                            Button::new("sk-remove")
                                .small()
                                .ghost()
                                .label(remove_label)
                                .disabled(!removable)
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.remove_skill_file(window, cx)
                                })),
                        ),
                )
                .child(
                    div()
                        .h(px(380.))
                        .flex_none()
                        .rounded(px(6.))
                        .border_1()
                        .border_color(c(LINE2))
                        .bg(c(TERM))
                        .child(Input::new(&self.sl.editor).h_full().bordered(false)),
                );
            for e in &check.errors {
                right = right.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.clone()));
            }
            for w in &check.warnings {
                right = right.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(WARN))
                        .child(w.clone()),
                );
            }
        } else {
            right = right.child(
                div().text_color(c(TX2)).child(
                    crate::i18n::tr("Skills are rules and know-how the agent reads in every model. Pick one to edit it, or create your own. The level on each row is what new models get; models you already have keep theirs (change them under Skills)."),
                ),
            );
        }
        div()
            .flex()
            .gap(px(14.))
            .h(px(640.))
            .child(list)
            .child(right)
            .into_any_element()
    }
}
