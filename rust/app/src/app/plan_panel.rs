//! The tabs Parts, Buy and Steps of the Make panel (ROADMAP-2.0 Stage 3): the build plan of the model (`soma plan`), each step in
//! 3D, the plan as a PDF and flat parts as outlines at 1:1. The logic is in `soma_core::plan` with tests.
//!
//! The plan is worked out by itself when one of the tabs is open and the model or `make/plan.py` is newer than it.
//! Report instead of repair (E28): a step that is older than the model says so. The agent updates it when asked, or the person
//! says that it still holds.

use super::make_panel::{button, small};
use super::*;
use crate::icons::icon;
use crate::theme::{ACC_TX, ERR, LINE2, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c};
use gpui::{FontWeight, rgb};
use serde_json::json;
use soma_core::plan::{self, Paper, Plan, Size, Step};

#[derive(Default, Clone, Copy, PartialEq, Eq, Debug)]
pub enum Tab {
    #[default]
    Print,
    Parts,
    Buy,
    Steps,
}

/// What the viewer shows for the plan: a step, or the parts of one line of the list.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
enum Look {
    Step(usize),
    Part(usize),
}

#[derive(Default)]
pub struct PlanUi {
    pub tab: Tab,
    dir: Option<PathBuf>,
    plan: Option<Plan>,
    /// What the shown plan (or error) was made from. A different one now: work it out again.
    made_of: Option<(f64, f64)>,
    running: bool,
    saving: bool,
    error: Option<String>,
    look: Option<Look>,
    /// Counts runs: an answer about another model or an older state is dropped.
    run: u64,
    ticks: u32,
    selftest: u8,
}

/// "A, B, C and 2 more"
fn names(list: &[String], most: usize) -> String {
    if list.len() <= most {
        return list.join(", ");
    }
    crate::tf!("{} and {} more", list[..most].join(", "), list.len() - most)
}

fn step_title(s: &Step) -> String {
    if let Some(t) = s.title.as_ref().filter(|t| !t.is_empty()) {
        return t.clone();
    }
    let what = names(&s.parts, 6);
    match s.kind.as_str() {
        "base" => crate::tf!("Start with {}", what),
        "fasten" => crate::tf!("Fasten with {}", what),
        "add" if !s.onto.is_empty() => crate::tf!("Add {} to {}", what, names(&s.onto, 3)),
        _ => crate::tf!("Place {}", what),
    }
}

fn size_text(m: &plan::Make) -> String {
    match m.measures() {
        Size::Sheet { outline, thick } => crate::tf!("{} mm, {} mm thick", outline, thick),
        Size::Rod { diameter, length } => format!("\u{2300}{diameter} \u{d7} {length} mm"),
        Size::Box(b) => format!("{b} mm"),
    }
}

fn how_text(how: &str) -> &'static str {
    match how {
        "print" => crate::i18n::tr("3D print"),
        "laser" => crate::i18n::tr("Laser cut"),
        "cut" => crate::i18n::tr("Cut to size"),
        "mill" => crate::i18n::tr("Mill"),
        "turn" => crate::i18n::tr("Turn on a lathe"),
        "bend" => crate::i18n::tr("Bend"),
        _ => crate::i18n::tr("Make by hand"),
    }
}

fn number(v: f64) -> String {
    if v.fract() == 0.0 {
        format!("{v:.0}")
    } else {
        format!("{v}")
    }
}

/// Text that is a link: small actions in a list, where buttons would shout.
fn link(id: impl Into<gpui::ElementId>, text: &str) -> gpui::Stateful<gpui::Div> {
    div()
        .id(id)
        .text_size(px(11.5))
        .text_color(c(ACC_TX))
        .cursor_pointer()
        .hover(|d| d.underline())
        .child(text.to_string())
}

impl SomaApp {
    fn plan_send(&self, cx: &mut Context<Self>, msg: serde_json::Value) {
        self.ext_send(cx, viewer::ViewerMessage::Raw(msg));
    }

    /// The viewer shows the whole model again.
    pub(super) fn plan_look_end(&mut self, cx: &mut Context<Self>) {
        if self.plan.look.take().is_some() {
            self.plan_send(cx, json!({"type": "plan"}));
        }
    }

    /// The viewer ended it itself: an animation or the print bed took over.
    pub(super) fn plan_look_ended(&mut self, cx: &mut Context<Self>) {
        self.plan.look = None;
        cx.notify();
    }

    fn plan_look(&mut self, look: Look, cx: &mut Context<Self>) {
        let Some(p) = &self.plan.plan else { return };
        let msg = match look {
            Look::Step(i) if i < p.steps.len() => p.step_message(i),
            Look::Part(i) if i < p.make.len() => {
                json!({"type": "plan", "show": null, "now": p.make[i].names, "fit": false})
            }
            _ => return,
        };
        if self.viewer.as_ref().is_some_and(|v| v.is_native()) {
            return self.say(
                crate::i18n::tr("Steps are not in this view. Start LazyCAD without SOMA_VIEWER=native to see them in 3D."),
                cx,
            );
        }
        if self.viewer_shows_other() {
            self.viewer_back_to_model(cx);
        }
        self.plan.look = Some(look);
        self.plan_send(cx, msg);
        cx.notify();
    }

    fn plan_tab(&mut self, tab: Tab, cx: &mut Context<Self>) {
        if self.plan.tab != tab {
            self.plan_look_end(cx);
            self.plan.tab = tab;
        }
        self.plan_sync(cx);
        cx.notify();
    }

    /// Ten times a second (with the viewer's events): works the plan out again when it is looked at and something changed.
    pub(super) fn plan_tick(&mut self, cx: &mut Context<Self>) {
        self.plan.ticks = self.plan.ticks.wrapping_add(1);
        let open = self.side == Some(shell::Side::Make) && self.plan.tab != Tab::Print;
        if !open {
            self.plan_look_end(cx);
        } else if self.plan.ticks % 5 == 0 {
            self.plan_sync(cx);
        }
        self.plan_selftest(cx);
    }

    fn plan_sync(&mut self, cx: &mut Context<Self>) {
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        if dir != self.plan.dir {
            self.plan_look_end(cx);
            self.plan = PlanUi {
                tab: self.plan.tab,
                dir: dir.clone(),
                run: self.plan.run + 1,
                ticks: self.plan.ticks,
                selftest: self.plan.selftest,
                ..Default::default()
            };
        }
        let Some(dir) = dir else { return };
        // a model that is being built would only be computed twice; a build that failed has nothing to plan
        if self.building || self.plan.tab == Tab::Print {
            return;
        }
        self.make_opened();
        let now = plan::stamp(&dir, self.make_build_end());
        if self.plan.made_of == Some(now) {
            return;
        }
        if let Some(p) = plan::read(&dir, now) {
            self.plan.run += 1;
            self.plan.running = false;
            return self.plan_take(Ok(p), now, cx);
        }
        self.plan_run(false, cx);
    }

    fn plan_take(&mut self, r: Result<Plan, String>, of: (f64, f64), cx: &mut Context<Self>) {
        self.plan.made_of = Some(of);
        match r {
            Ok(p) => {
                self.plan.plan = Some(p);
                self.plan.error = None;
                // the same step of the new plan, when it still has one
                if let Some(l) = self.plan.look.take() {
                    self.plan_send(cx, json!({"type": "plan"}));
                    self.plan_look(l, cx);
                }
            }
            Err(e) => {
                self.plan_look_end(cx);
                self.plan.plan = None;
                self.plan.error = Some(e);
            }
        }
        cx.notify();
    }

    fn plan_run(&mut self, confirm: bool, cx: &mut Context<Self>) {
        let Some(dir) = self.plan.dir.clone() else {
            return;
        };
        let of = plan::stamp(&dir, self.make_build_end());
        self.plan.made_of = Some(of); // tried: a plan that fails is not tried ten times a second
        self.plan.run += 1;
        self.plan.running = true;
        let run = self.plan.run;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { plan::run(&python, &dir, confirm) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if this.plan.run == run {
                    this.plan.running = false;
                    this.plan_take(r, of, cx);
                }
            });
        })
        .detach();
        cx.notify();
    }

    fn plan_paper(&self) -> &'static str {
        if self.make_settings()["print"]["paper"] == "Letter" {
            "Letter"
        } else {
            "A4"
        }
    }

    /// The person picks the target; an existing file is only replaced after the dialog asked.
    pub(super) fn plan_save(&mut self, what: Paper, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let base = match &what {
            Paper::Plan { title } => format!("{title} - {}", crate::i18n::tr("Build plan")),
            Paper::Outline { part, .. } => part.clone(),
            Paper::Page { title, .. } => title.clone(),
        };
        let ext = what.extension();
        let file = format!("{}.{ext}", projects::safe_file_name(&base));
        let start = std::env::var_os("HOME")
            .or_else(|| std::env::var_os("USERPROFILE"))
            .map(PathBuf::from)
            .unwrap_or_default();
        let (python, size) = (soma_core::paths::python_exe(None), self.plan_paper());
        let rx = cx.prompt_for_new_path(&start, Some(&file));
        cx.spawn_in(window, async move |this, cx| {
            let Ok(Ok(Some(chosen))) = rx.await else {
                return;
            };
            let end = format!(".{ext}");
            let dest = if chosen.to_string_lossy().to_lowercase().ends_with(&end) {
                chosen.clone()
            } else {
                PathBuf::from(format!("{}{end}", chosen.display()))
            };
            if dest != chosen && dest.exists() {
                let _ = this.update(cx, |this, cx| {
                    this.say(
                        crate::tf!(
                            "{} already exists. Nothing was exported: choose another name.",
                            dest.display()
                        ),
                        cx,
                    )
                });
                return;
            }
            let _ = this.update(cx, |this, cx| {
                this.plan.saving = true;
                this.say(crate::tf!("Writing {} ...", dest.display()), cx);
                cx.notify();
            });
            let to = dest.clone();
            let r = cx
                .background_executor()
                .spawn(async move { plan::write(&python, &dir, &what, size, &to) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.plan.saving = false;
                match r {
                    Ok(Some(n)) if n > 1 => {
                        this.say(crate::tf!("Saved {} ({} pages)", dest.display(), n), cx)
                    }
                    Ok(_) => this.say(crate::tf!("Saved {}", dest.display()), cx),
                    Err(e) => this.say(crate::tf!("{} was not saved: {}", dest.display(), e), cx),
                }
                cx.notify();
            });
        })
        .detach();
    }

    // ---- drawing ----------------------------------------------------------------------------------------------------

    pub(super) fn plan_tabs(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let now = self.plan.tab;
        let tabs = [
            (Tab::Print, "plan-tab-print", crate::i18n::tr("Print")),
            (Tab::Parts, "plan-tab-parts", crate::i18n::tr("Parts")),
            (Tab::Buy, "plan-tab-buy", crate::i18n::tr("Buy")),
            (Tab::Steps, "plan-tab-steps", crate::i18n::tr("Steps")),
        ];
        let mut row = div()
            .flex()
            .gap(px(2.))
            .p(px(2.))
            .rounded(px(7.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2));
        for (tab, id, label) in tabs {
            let on = tab == now;
            row = row.child(
                div()
                    .id(id)
                    .flex_1()
                    .h(px(24.))
                    .flex()
                    .items_center()
                    .justify_center()
                    .rounded(px(5.))
                    .border_1()
                    .text_size(px(12.))
                    .cursor_pointer()
                    .whitespace_nowrap()
                    .when(on, |d| {
                        d.border_color(acc_line())
                            .bg(acc_tint())
                            .text_color(c(ACC_TX))
                    })
                    .when(!on, |d| {
                        d.border_color(gpui::transparent_black())
                            .text_color(c(TX2))
                            .hover(|d| d.bg(c(S3)))
                    })
                    .child(label)
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.plan_tab(tab, cx)),
                    ),
            );
        }
        row.into_any_element()
    }

    pub(super) fn plan_body(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div().flex().flex_col().gap(px(10.));
        if let Some(e) = self.plan.error.clone() {
            col = col
                .child(div().text_size(px(12.)).text_color(c(ERR)).child(e))
                .child(div().flex().child(
                    button("plan-retry", "refresh", crate::i18n::tr("Try again"), true).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.plan_run(false, cx)),
                    ),
                ));
        }
        let Some(p) = self.plan.plan.clone() else {
            if self.plan.running || self.plan.error.is_none() {
                col = col.child(small(crate::i18n::tr("Working out the plan ...")));
            }
            return col.into_any_element();
        };
        if self.plan.running {
            col = col.child(small(crate::i18n::tr("The model changed, updating ...")));
        }
        col = match self.plan.tab {
            Tab::Parts => self.plan_parts(col, &p, cx),
            Tab::Buy => self.plan_buy(col, &p),
            _ => self.plan_steps(col, &p, cx),
        };
        for w in &p.warnings {
            col = col.child(
                div()
                    .flex()
                    .gap(px(8.))
                    .text_size(px(12.))
                    .child(super::make_panel::dot(WARN))
                    .child(div().flex_1().min_w_0().text_color(c(TX2)).child(w.clone())),
            );
        }
        let title = self
            .model
            .as_ref()
            .map(|m| m.name.clone())
            .unwrap_or_default();
        col.child(
            div()
                .flex()
                .flex_wrap()
                .items_center()
                .gap(px(8.))
                .child(if self.plan.saving {
                    small(crate::i18n::tr("Saving ...")).into_any_element()
                } else {
                    button(
                        "plan-pdf",
                        "download",
                        crate::i18n::tr("Save the plan as PDF"),
                        false,
                    )
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        let what = Paper::Plan {
                            title: title.clone(),
                        };
                        this.plan_save(what, window, cx)
                    }))
                    .into_any_element()
                })
                .child(self.plan_paper_choice(cx)),
        )
        .into_any_element()
    }

    fn plan_paper_choice(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let now = self.plan_paper();
        let mut row = div()
            .flex()
            .gap(px(8.))
            .child(small(crate::i18n::tr("Paper")));
        for (id, size) in [("plan-a4", "A4"), ("plan-letter", "Letter")] {
            row = row.child(
                div()
                    .id(id)
                    .text_size(px(11.5))
                    .cursor_pointer()
                    .text_color(c(if size == now { ACC_TX } else { TX3 }))
                    .hover(|d| d.text_color(c(TX)))
                    .child(size)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.set_setting(json!({"print": {"paper": size}}), cx);
                        this.make_read_settings();
                        cx.notify();
                    })),
            );
        }
        row.into_any_element()
    }

    fn plan_parts(&mut self, mut col: gpui::Div, p: &Plan, cx: &mut Context<Self>) -> gpui::Div {
        if p.make.is_empty() {
            return col.child(small(crate::i18n::tr("There is nothing to make.")));
        }
        for (i, m) in p.make.iter().enumerate() {
            let on = self.plan.look == Some(Look::Part(i));
            let color =
                u32::from_str_radix(m.color.trim_start_matches('#'), 16).unwrap_or(0x888888);
            let mut how = how_text(&m.how).to_string();
            if m.suggested {
                how = crate::tf!("{} (suggested)", how);
            }
            for extra in [
                m.material.clone(),
                m.grams.map(|g| crate::tf!("about {} g", number(g))),
                m.mirror_of
                    .as_ref()
                    .map(|n| crate::tf!("mirror image of {}", n)),
            ]
            .into_iter()
            .flatten()
            {
                how.push_str(" \u{b7} ");
                how.push_str(&extra);
            }
            let mut body = div()
                .flex_1()
                .min_w_0()
                .child(
                    div()
                        .text_size(px(12.5))
                        .child(format!("{} \u{d7} {}", m.qty, m.name)),
                )
                .child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(size_text(m)),
                )
                .child(small(how));
            if m.names.len() > 1 {
                body = body.child(small(names(&m.names, 6)));
            }
            if let Some(n) = &m.note {
                body = body.child(div().text_size(px(12.)).text_color(c(TX2)).child(n.clone()));
            }
            if m.template && !self.plan.saving {
                let mut row = div()
                    .pt(px(2.))
                    .flex()
                    .gap(px(8.))
                    .child(small(crate::i18n::tr("Outline 1:1")));
                for (k, format) in ["pdf", "dxf", "svg"].into_iter().enumerate() {
                    let part = m.name.clone();
                    row = row.child(
                        link(("plan-outline", i * 3 + k), &format.to_uppercase()).on_click(
                            cx.listener(move |this, _: &ClickEvent, window, cx| {
                                cx.stop_propagation();
                                let part = part.clone();
                                this.plan_save(Paper::Outline { part, format }, window, cx)
                            }),
                        ),
                    );
                }
                body = body.child(row);
            }
            col = col.child(
                div()
                    .id(("plan-part", i))
                    .flex()
                    .gap(px(9.))
                    .px(px(8.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .border_1()
                    .cursor_pointer()
                    .when(on, |d| d.border_color(acc_line()).bg(acc_tint()))
                    .when(!on, |d| {
                        d.border_color(gpui::transparent_black())
                            .hover(|d| d.bg(c(S2)))
                    })
                    .child(
                        div()
                            .mt(px(3.))
                            .size(px(11.))
                            .flex_none()
                            .rounded(px(3.))
                            .border_1()
                            .border_color(c(LINE2))
                            .bg(rgb(color)),
                    )
                    .child(body)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if this.plan.look == Some(Look::Part(i)) {
                            this.plan_look_end(cx);
                            cx.notify();
                        } else {
                            this.plan_look(Look::Part(i), cx)
                        }
                    })),
            );
        }
        col
    }

    fn plan_buy(&mut self, mut col: gpui::Div, p: &Plan) -> gpui::Div {
        if p.buy.is_empty() {
            return col.child(small(crate::i18n::tr("Nothing to buy is known. Screws and nuts of the model are listed here by themselves; the agent can add the rest, for example glue.")));
        }
        for b in &p.buy {
            col = col.child(
                div()
                    .px(px(8.))
                    .child(div().text_size(px(12.5)).child(format!(
                        "{} \u{d7} {}",
                        number(b.qty),
                        b.name
                    )))
                    .when_some(b.note.clone(), |d, n| {
                        d.child(div().text_size(px(12.)).text_color(c(TX2)).child(n))
                    }),
            );
        }
        col
    }

    fn plan_steps(&mut self, mut col: gpui::Div, p: &Plan, cx: &mut Context<Self>) -> gpui::Div {
        let n = p.steps.len();
        if n == 0 {
            return col.child(small(crate::i18n::tr("This model has no parts yet.")));
        }
        let at = match self.plan.look {
            Some(Look::Step(i)) => Some(i),
            _ => None,
        };
        // the walk through the steps
        let arrow = |id: &'static str, name: &'static str, on: bool| {
            div()
                .id(id)
                .size(px(26.))
                .flex()
                .items_center()
                .justify_center()
                .rounded(px(6.))
                .text_color(c(if on { TX } else { TX3 }))
                .when(on, |d| d.cursor_pointer().hover(|d| d.bg(c(S3))))
                .child(icon(name, 16.))
        };
        let back = at.is_some_and(|i| i > 0);
        let next = at.is_none_or(|i| i + 1 < n);
        col = col.child(
            div()
                .flex()
                .items_center()
                .gap(px(4.))
                .child(arrow("plan-prev", "left", back).on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        if let (true, Some(i)) = (back, at) {
                            this.plan_look(Look::Step(i - 1), cx)
                        }
                    },
                )))
                .child(
                    div()
                        .flex_1()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .flex()
                        .justify_center()
                        .child(match at {
                            Some(i) => crate::tf!("Step {} of {}", i + 1, n),
                            None => crate::tf!("{} step{}", n, crate::i18n::s(n)),
                        }),
                )
                .child(arrow("plan-next", "right", next).on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        if next {
                            this.plan_look(Look::Step(at.map_or(0, |i| i + 1)), cx)
                        }
                    },
                ))),
        );
        let stale = p.stale().count();
        if stale > 0 {
            let note = p.update_note();
            col = col.child(
                div()
                    .flex()
                    .flex_col()
                    .gap(px(6.))
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(WARN))
                            .child(crate::tf!(
                                "{} step{} older than the model.",
                                stale,
                                crate::i18n::s(stale)
                            )),
                    )
                    .child(
                        div()
                            .flex()
                            .flex_wrap()
                            .gap(px(6.))
                            .child(
                                button(
                                    "plan-update",
                                    "chat",
                                    crate::i18n::tr("Ask the agent to update"),
                                    true,
                                )
                                .on_click(cx.listener(
                                    move |this, _: &ClickEvent, _, cx| {
                                        this.make_to_agent(note.clone(), cx)
                                    },
                                )),
                            )
                            .child(
                                button(
                                    "plan-confirm",
                                    "check",
                                    crate::i18n::tr("They still hold"),
                                    false,
                                )
                                .on_click(cx.listener(
                                    |this, _: &ClickEvent, _, cx| this.plan_run(true, cx),
                                )),
                            ),
                    ),
            );
        }
        for (i, s) in p.steps.iter().enumerate() {
            let on = at == Some(i);
            let mut body = div().flex_1().min_w_0().child(
                div()
                    .text_size(px(12.5))
                    .when(on, |d| d.font_weight(FontWeight::SEMIBOLD))
                    .child(step_title(s)),
            );
            if !s.text.is_empty() {
                body = body.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(s.text.clone()),
                );
            }
            if s.kind == "own" && !s.parts.is_empty() {
                body = body.child(small(names(&s.parts, 6)));
            }
            if !s.tools.is_empty() {
                body = body.child(small(crate::tf!("Tools: {}", s.tools.join(", "))));
            }
            if !s.stale.is_empty() {
                body = body.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(WARN))
                        .child(crate::tf!(
                            "Older than the model: {} changed or moved.",
                            names(&s.stale, 4)
                        )),
                );
            }
            col = col.child(
                div()
                    .id(("plan-step", i))
                    .flex()
                    .gap(px(9.))
                    .px(px(8.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .border_1()
                    .cursor_pointer()
                    .when(on, |d| d.border_color(acc_line()).bg(acc_tint()))
                    .when(!on, |d| {
                        d.border_color(gpui::transparent_black())
                            .hover(|d| d.bg(c(S2)))
                    })
                    .child(
                        div()
                            .w(px(18.))
                            .flex_none()
                            .text_size(px(12.5))
                            .text_color(c(if on { ACC_TX } else { TX3 }))
                            .child(format!("{}", i + 1)),
                    )
                    .child(body)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if this.plan.look == Some(Look::Step(i)) {
                            this.plan_look_end(cx);
                            cx.notify();
                        } else {
                            this.plan_look(Look::Step(i), cx)
                        }
                    })),
            );
        }
        if !p.own_steps {
            col = col
                .child(small(crate::i18n::tr("This order is a suggestion from what touches what. The agent can write real instructions.")))
                .child(
                    div().flex().child(
                        button(
                            "plan-write",
                            "chat",
                            crate::i18n::tr("Ask the agent to write them"),
                            false,
                        )
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.make_to_agent(plan::write_note(), cx)
                        })),
                    ),
                );
        }
        col
    }

    /// Development self test (`SOMA_SELFTEST_UI=plan`, with `SOMA_SELFTEST_MODEL`): opens the steps, walks to the third in 3D, writes the
    /// plan and an outline as PDF next to the log, then stays on the tab `SOMA_SELFTEST_TAB` (parts, buy or steps).
    fn plan_selftest(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if self.plan.selftest > 5 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("plan") {
            return;
        }
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        let path = log.clone();
        let note = move |t: String| {
            use std::io::Write as _;
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&path)
            {
                let _ = writeln!(f, "plan: {t}");
            }
        };
        let settled = self.plan.ticks % 15 == 0;
        match self.plan.selftest {
            0 if !self.building && !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                if let Some(make) = std::env::var_os("SOMA_SELFTEST_PLAN") {
                    let _ = std::fs::create_dir_all(dir.join("make"));
                    // plan.py, and plan.seen.json when it should be older than the model
                    for f in std::fs::read_dir(make).into_iter().flatten().flatten() {
                        let _ = std::fs::copy(f.path(), dir.join("make").join(f.file_name()));
                    }
                }
                note(format!(
                    "model {:?}",
                    std::fs::copy(from, dir.join("model.py"))
                ));
                self.side = Some(shell::Side::Make);
                self.plan_tab(Tab::Steps, cx);
                self.plan.selftest = 1;
            }
            // the plan of the model that was copied, not of the template
            1 if settled && !self.building && !self.plan.running => {
                let Some(p) = &self.plan.plan else {
                    if let Some(e) = &self.plan.error {
                        note(format!("error {e}"));
                    }
                    return;
                };
                let Some(want) = std::env::var("SOMA_SELFTEST_STEPS")
                    .ok()
                    .and_then(|s| s.parse::<usize>().ok())
                else {
                    return;
                };
                if p.steps.len() != want {
                    return;
                }
                for s in &p.steps {
                    note(format!("step {} {:?}", step_title(s), s.parts));
                }
                for m in &p.make {
                    note(format!("make {} x {}: {}", m.qty, m.name, size_text(m)));
                }
                self.plan.selftest = 2;
                self.plan_look(Look::Step(want.min(3) - 1), cx);
            }
            2 if settled => {
                self.plan.selftest = 3;
                self.plan_send(cx, json!({"type": "stats"}));
                let python = soma_core::paths::python_exe(None);
                let part = self.plan.plan.as_ref().map(|p| p.make[0].name.clone());
                let to = log.with_file_name("");
                cx.background_executor()
                    .spawn(async move {
                        let title = "Self test".to_string();
                        let a = plan::write(
                            &python,
                            &dir,
                            &Paper::Plan { title },
                            "A4",
                            &to.join("plan.pdf"),
                        );
                        note(format!("pdf {a:?}"));
                        let (part, format) = (part.unwrap_or_default(), "pdf");
                        let b = plan::write(
                            &python,
                            &dir,
                            &Paper::Outline { part, format },
                            "Letter",
                            &to.join("outline.pdf"),
                        );
                        note(format!("outline {b:?}"));
                        let page = Paper::Page {
                            title: "Self test".into(),
                            source: false,
                        };
                        let file = to.join("page.html");
                        let c = plan::write(&python, &dir, &page, "A4", &file);
                        let size = std::fs::metadata(&file).map(|m| m.len() / 1024);
                        note(format!("page {c:?}, {size:?} KB"));
                    })
                    .detach();
            }
            3 if settled => {
                self.plan.selftest = 6;
                match std::env::var("SOMA_SELFTEST_TAB").as_deref() {
                    Ok("parts") => {
                        self.plan_tab(Tab::Parts, cx);
                        self.plan_look(Look::Part(0), cx);
                    }
                    Ok("buy") => self.plan_tab(Tab::Buy, cx),
                    Ok("export") => self.menu = Some(shell::TopMenu::Export),
                    _ => {}
                }
            }
            _ => {}
        }
    }
}
