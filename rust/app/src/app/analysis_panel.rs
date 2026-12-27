//! The Analysis side panel (`analysispanel.ts`, `resulttool.ts`, E82): the list of results in `.soma/results/` and the quiet
//! report of the one shown: one big number that says whether it holds, the inputs as rows to unfold, the parts as a table,
//! the calculation and the notes. The picture (colors, legend, the value under the pointer, deformation) is the viewer's
//! (`rust/viewer/src/anim.ts`); this file sends it `result_*` messages and reads `result_state` back. All numbers and
//! texts come from `soma_core::analysis` (with tests); this file only draws and wires.
//!
//! Child module of `app`, so it can use `SomaApp`'s private state. Also here: the poll that keeps both overlay panels
//! (analysis and animation) in step with the open model, and the development self test `SOMA_OVERLAY_TEST`.

use super::*;
use crate::icons::icon;
use crate::theme::{ACC, ERR, LINE, OK, S1, S2, S3, TX, TX2, TX3, WARN, c};
use crate::viewer::{ViewerMessage, model_url};
use gpui::{FontWeight, Stateful};
use serde_json::{Value, json};
use soma_core::analysis::{self, Report, ResultEntry, Tone, Units};
use std::time::{Instant, SystemTime};

/// What the panel keeps between frames. The list is read when the panel opens, after a run and when the project's results
/// or build file changed on disk, never while drawing.
#[derive(Default)]
pub struct AnaUi {
    dir: Option<PathBuf>,
    list: Vec<ResultEntry>,
    listed: bool,
    /// The report (`true`) or the list is shown. The report belongs to the result in the picture.
    report: bool,
    /// Unfolded rows and sections of the report; they stay for one result, a new one starts closed.
    open_rows: HashSet<String>,
    open_for: String,
    /// Results the person has looked at; a result that appears later and is not in here is marked "new".
    seen: HashSet<String>,
    units: Units,
    /// The result being computed again.
    busy: Option<String>,
    error: Option<String>,
    stamp: (Option<SystemTime>, Option<SystemTime>),
    ticks: u32,
    /// The last `result_state` of the viewer: which result is in the picture, the shown quantity, deformation.
    view: Option<Value>,
    /// The spot the person clicked in the picture ("Send to agent" passes it along).
    probe: Option<(Value, String)>,
    test: Option<OverlayTest>,
}

/// Development self test (`SOMA_OVERLAY_TEST=<project folder with .soma/results and .soma/anim>`, with `SOMA_SELFTEST`): copies
/// those files into the new model, shows a result, then an animation, seeks, and logs what the viewer reports back.
struct OverlayTest {
    source: PathBuf,
    step: u8,
    since: Instant,
}

/// Events of the viewer's overlays wait here until the next tick (`poll_viewer` holds the viewer, so it cannot call `&mut self` methods).
static QUEUE: std::sync::Mutex<Vec<Value>> = std::sync::Mutex::new(Vec::new());

pub fn queue(v: Value) {
    if let Ok(mut q) = QUEUE.lock() {
        q.push(v);
    }
}

fn key(r: &ResultEntry) -> String {
    format!("{}@{}", r.id, r.created)
}

fn dot(color: gpui::Hsla) -> gpui::Div {
    div().size(px(7.)).flex_none().rounded_full().bg(color)
}

fn ibtn(id: impl Into<gpui::ElementId>, name: &str) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .size(px(26.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(6.))
        .cursor_pointer()
        .text_color(c(TX2))
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .child(icon(name, 15.))
}

fn tone_color(t: Tone) -> gpui::Hsla {
    match t {
        Tone::Plain => c(TX2),
        Tone::Good => c(OK),
        Tone::Warn => c(WARN),
    }
}

impl SomaApp {
    /// Sends a message to the animation and analysis overlays of the viewer.
    pub(super) fn overlay_send(&self, cx: &mut Context<Self>, msg: Value) {
        if let Some(v) = &self.viewer {
            v.send(cx, &ViewerMessage::Overlay(msg));
        }
    }

    fn ana_units(&self) -> Units {
        let s = soma_core::settings::read_settings(&self.ws.dirs).settings;
        Units::from_setting(s["viewer"]["units"].as_str().unwrap_or("mm"))
    }

    /// Reads the results of the open model again. The first read of a model marks what is there as seen.
    pub(super) fn analysis_refresh(&mut self) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let list = analysis::list_results(&dir);
        if !self.ana.listed {
            self.ana.seen = list.iter().map(key).collect();
        }
        self.ana.list = list;
        self.ana.listed = true;
        self.ana.units = self.ana_units();
        self.ana.stamp = disk_stamp(&dir);
    }

    /// What the self test of the stress test writes down: the numbers of the newest result.
    pub(super) fn analysis_selftest_text(&self) -> String {
        let r = self.ana.list.iter().max_by(|a, b| {
            a.created
                .partial_cmp(&b.created)
                .unwrap_or(std::cmp::Ordering::Equal)
        });
        format!(
            "result {:?}",
            r.map(|r| (&r.id, &r.title, &r.parts, &r.summary))
        )
    }

    fn ana_shown_id(&self) -> Option<String> {
        let v = self.ana.view.as_ref()?;
        if v["active"].as_bool() == Some(true) {
            v["id"].as_str().map(String::from)
        } else {
            None
        }
    }

    /// Puts a result into the picture and opens its report.
    pub(super) fn analysis_show(&mut self, id: &str, cx: &mut Context<Self>) {
        let Some(r) = self.ana.list.iter().find(|r| r.id == id).cloned() else {
            return;
        };
        if r.missing || r.file.is_empty() {
            return self.say(
                crate::i18n::tr("This analysis has no result file here. Compute it again first."),
                cx,
            );
        }
        self.ana.seen.insert(key(&r));
        self.ana.report = true;
        self.ana.probe = None;
        self.overlay_send(cx, json!({"type": "result_units", "units": if self.ana.units == Units::In { "in" } else { "mm" }}));
        self.overlay_send(
            cx,
            json!({"type": "result_show", "id": r.id, "url": model_url(&r.file)}),
        );
        cx.notify();
    }

    fn analysis_close(&mut self, cx: &mut Context<Self>) {
        self.overlay_send(cx, json!({"type": "result_hide"}));
        self.ana.probe = None;
        cx.notify();
    }

    /// Runs an analysis again in the background (FEM can take half an hour), then reads the list and reloads the picture.
    fn analysis_rerun(&mut self, id: String, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        if self.ana.busy.is_some() {
            return;
        }
        let dir = m.dir.clone();
        self.ana.busy = Some(id.clone());
        self.ana.error = None;
        let python = soma_core::paths::python_exe(None);
        let id2 = id.clone();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { analysis::rerun_result(&python, &dir, &id2) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.ana.busy = None;
                match r {
                    Ok(()) => {
                        this.analysis_refresh();
                        if this.ana_shown_id().as_deref() == Some(id.as_str()) {
                            this.analysis_show(&id, cx);
                        }
                    }
                    Err(e) => this.ana.error = Some(e),
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    /// "Send to agent": which analysis is shown, and the spot the person clicked, if any.
    fn analysis_to_agent(&mut self, r: &ResultEntry, cx: &mut Context<Self>) {
        let mut text = analysis::agent_note(r, self.ana.units);
        if let Some((p, shown)) = &self.ana.probe {
            let at: Vec<String> = p["point"]
                .as_array()
                .map(|a| {
                    a.iter()
                        .filter_map(Value::as_f64)
                        .map(|x| format!("{x:.2}"))
                        .collect()
                })
                .unwrap_or_default();
            text = format!(
                "{}[Spot in {} at ({}) mm: {}] ",
                text,
                p["name"].as_str().unwrap_or(crate::i18n::tr("the model")),
                at.join(", "),
                shown
            );
        }
        self.pending_insert = Some(text);
        self.agent_open = true;
        cx.notify();
    }

    /// What the viewer reported about results and animations.
    pub(super) fn on_overlay(&mut self, v: Value, cx: &mut Context<Self>) {
        match v["type"].as_str().unwrap_or("") {
            "result_state" => self.ana.view = Some(v),
            "result_probe" => {
                self.ana.probe = Some((
                    v["probe"].clone(),
                    v["text"].as_str().unwrap_or("").to_string(),
                ));
            }
            "result_error" => {
                self.ana.error = Some(crate::tf!(
                    "Could not load the result: {}",
                    v["message"]
                        .as_str()
                        .unwrap_or(crate::i18n::tr("unknown error"))
                ));
            }
            _ => self.anim_on_event(&v),
        }
        cx.notify();
    }

    /// Ten times a second with the viewer's other events: a new model clears both overlays, results and builds that changed
    /// on disk are read again while the Analysis panel is open, and the development self test advances.
    pub(super) fn poll_overlays(&mut self, cx: &mut Context<Self>) {
        let events: Vec<Value> = QUEUE
            .lock()
            .map(|mut q| std::mem::take(&mut *q))
            .unwrap_or_default();
        for v in events {
            self.on_overlay(v, cx);
        }
        let cur = self.model.as_ref().map(|m| m.dir.clone());
        if cur != self.ana.dir {
            let had_model = self.ana.dir.is_some();
            let test = self.ana.test.take();
            self.ana = AnaUi {
                dir: cur.clone(),
                test,
                ..Default::default()
            };
            self.anim_reset();
            if had_model {
                // The picture of the old model's result or animation must not stay over the new model
                self.overlay_send(cx, json!({"type": "result_hide"}));
                self.overlay_send(cx, json!({"type": "anim_hide"}));
            }
            cx.notify();
        }
        if matches!(self.side, Some(shell::Side::Anim)) {
            if let Some(dir) = self.ana.dir.clone() {
                self.anim_tick(&dir);
            }
        }
        if matches!(self.side, Some(shell::Side::Analysis)) {
            self.ana.ticks += 1;
            if let Some(dir) = cur {
                // Every two seconds a look at the two files a run or build changes
                if self.ana.ticks % 20 == 0 && disk_stamp(&dir) != self.ana.stamp {
                    self.analysis_refresh();
                    cx.notify();
                }
            }
        }
        self.overlay_selftest(cx);
    }

    fn overlay_selftest(&mut self, cx: &mut Context<Self>) {
        if self.ana.test.is_none() {
            let Some(src) = std::env::var_os("SOMA_OVERLAY_TEST") else {
                return;
            };
            if self.ana.dir.is_none() || self.selftest_log.is_none() {
                return;
            }
            self.ana.test = Some(OverlayTest {
                source: PathBuf::from(src),
                step: 0,
                since: Instant::now(),
            });
        }
        let (source, step, waited) = {
            let t = self.ana.test.as_ref().unwrap();
            (t.source.clone(), t.step, t.since.elapsed().as_secs_f32())
        };
        let log = |this: &Self, text: String| {
            if let Some(f) = &this.selftest_log {
                use std::io::Write as _;
                if let Ok(mut h) = std::fs::OpenOptions::new()
                    .create(true)
                    .append(true)
                    .open(f)
                {
                    let _ = writeln!(h, "overlay-test: {text}");
                }
            }
        };
        let advance = |this: &mut Self| {
            if let Some(t) = &mut this.ana.test {
                t.step += 1;
                t.since = Instant::now();
            }
        };
        let (Some(dir), true) = (self.ana.dir.clone(), self.parts.len() > 0) else {
            return;
        };
        match step {
            0 => {
                for rel in [".soma/results", ".soma/anim", "animations"] {
                    copy_tree(&source.join(rel), &dir.join(rel));
                }
                self.ana.listed = false;
                self.analysis_refresh();
                self.anim_refresh();
                log(
                    self,
                    format!(
                        "results {:?}, animations {}",
                        self.ana
                            .list
                            .iter()
                            .map(|r| r.id.clone())
                            .collect::<Vec<_>>(),
                        self.anim_ui.anims.animations.len()
                    ),
                );
                if let Some(r) = self.ana.list.iter().find(|r| !r.missing).cloned() {
                    let rep = analysis::build_report(&r, self.ana.units);
                    log(
                        self,
                        format!(
                            "report: {} {} / {}",
                            rep.summary.number, rep.summary.unit, rep.summary.status
                        ),
                    );
                    self.analysis_show(&r.id, cx);
                }
                advance(self);
            }
            1 => {
                if self.ana_shown_id().is_some() {
                    log(
                        self,
                        format!(
                            "result in the picture: {}",
                            self.ana
                                .view
                                .as_ref()
                                .map(Value::to_string)
                                .unwrap_or_default()
                        ),
                    );
                    self.overlay_send(cx, json!({"type": "result_hide"}));
                    advance(self);
                } else if waited > 15.0 {
                    log(self, "TIMEOUT: the result never showed".into());
                    advance(self);
                }
            }
            2 => {
                if let Some(a) = self.anim_ui.anims.animations.first().cloned() {
                    self.anim_show(&a.id, cx);
                } else {
                    log(self, "no animation to show".into());
                }
                advance(self);
            }
            3 => {
                if self.anim_active() {
                    self.overlay_send(cx, json!({"type": "anim_seek", "t": 2.5}));
                    advance(self);
                } else if waited > 15.0 {
                    log(self, "TIMEOUT: the animation never showed".into());
                    advance(self);
                }
            }
            4 => {
                if self.anim_time().is_some_and(|t| (t - 2.5).abs() < 0.01) || waited > 5.0 {
                    log(
                        self,
                        format!(
                            "animation at {:?} s: {}",
                            self.anim_time(),
                            self.anim_ui_json()
                        ),
                    );
                    self.overlay_send(cx, json!({"type": "anim_hide"}));
                    advance(self);
                }
            }
            _ => {
                if waited > 1.0 {
                    log(self, "done".into());
                    cx.quit();
                }
            }
        }
    }

    // ---- drawing --------------------------------------------------------------------------------------------------

    pub(super) fn analysis_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        if self.model.is_none() {
            return self.placeholder_panel(
                crate::i18n::tr("Analyses"),
                crate::i18n::tr("Open a model to see its analyses."),
                cx,
            );
        }
        if !self.ana.listed {
            self.analysis_refresh();
        }
        let shown = self.ana_shown_id();
        let current = shown
            .as_ref()
            .and_then(|id| self.ana.list.iter().find(|r| &r.id == id))
            .cloned();
        let body = match (&current, self.ana.report) {
            _ if self.stress.open => self.stress_form(cx),
            (Some(r), true) => self.analysis_report(r, cx),
            _ => self.analysis_list(shown.as_deref(), cx),
        };
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.side_header(crate::i18n::tr("Analyses"), cx))
            .child(
                div()
                    .id("an-scroll")
                    .flex_1()
                    .overflow_y_scroll()
                    .child(body),
            )
            .into_any_element()
    }

    fn analysis_list(&mut self, shown: Option<&str>, cx: &mut Context<Self>) -> AnyElement {
        let units = self.ana.units;
        let mut list = self.ana.list.clone();
        list.sort_by(|a, b| {
            b.created
                .partial_cmp(&a.created)
                .unwrap_or(std::cmp::Ordering::Equal)
        });
        let mut col = div()
            .flex()
            .flex_col()
            .pb(px(10.))
            .child(self.stress_head(cx));
        if let Some(e) = &self.ana.error {
            col = col.child(
                div()
                    .px(px(14.))
                    .py(px(6.))
                    .text_size(px(12.))
                    .text_color(c(ERR))
                    .child(e.clone()),
            );
        }
        if list.is_empty() {
            col = col.child(
                div()
                    .px(px(14.))
                    .py(px(10.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("No analyses yet.")),
            );
        }
        for (i, r) in list.iter().enumerate() {
            let w = analysis::worst_of(r);
            let bad = r.parts.iter().any(|p| p.critical > 0.0);
            let color = if r.stale || r.missing {
                c(TX3)
            } else if bad {
                c(ERR)
            } else {
                c(OK)
            };
            let value = match &w {
                Some(w) if r.is_fem() => analysis::safety(w.1),
                Some(w) => analysis::with_unit(w.1, &r.unit, units),
                None => "–".into(),
            };
            let limit = if r.is_fem() {
                crate::tf!("required {}", analysis::loc(r.threshold, 1))
            } else {
                crate::tf!("limit {}", analysis::with_unit(r.threshold, &r.unit, units))
            };
            let mut meta = format!(
                "{} · {}",
                if r.is_fem() {
                    crate::i18n::tr("FEM")
                } else {
                    crate::i18n::tr("Analysis")
                },
                analysis::fmt_when(r.created)
            );
            if r.stale {
                meta.push_str(" · older than the code");
            }
            if r.missing {
                meta.push_str(if self.ana.busy.as_deref() == Some(r.id.as_str()) {
                    crate::i18n::tr(" · computing …")
                } else {
                    crate::i18n::tr(" · not computed on this computer")
                });
            }
            let is_new = !self.ana.seen.contains(&key(r));
            let id = r.id.clone();
            let cur = shown == Some(r.id.as_str());
            let mut row = div()
                .id(("an-row", i))
                .flex()
                .items_center()
                .gap(px(9.))
                .px(px(14.))
                .py(px(8.))
                .cursor_pointer()
                .when(cur, |d| d.bg(c(S3)))
                .hover(|d| d.bg(c(S2)))
                .child(dot(color))
                .child(
                    div()
                        .flex_1()
                        .min_w_0()
                        .flex()
                        .flex_col()
                        .child(
                            div()
                                .text_size(px(13.))
                                .text_color(c(TX))
                                .overflow_hidden()
                                .child(r.title.clone()),
                        )
                        .child(div().text_size(px(11.)).text_color(c(TX3)).child(meta)),
                );
            if is_new {
                row = row.child(
                    div()
                        .text_size(px(10.))
                        .px(px(5.))
                        .rounded(px(4.))
                        .bg(crate::theme::acc_tint())
                        .text_color(c(crate::theme::ACC_TX))
                        .child("new"),
                );
            }
            row = row.child(
                div()
                    .flex_none()
                    .flex()
                    .flex_col()
                    .items_end()
                    .child(div().text_size(px(13.)).text_color(c(TX)).child(value))
                    .child(div().text_size(px(10.5)).text_color(c(TX3)).child(limit)),
            );
            if r.missing {
                let busy = self.ana.busy.is_some();
                let rid = r.id.clone();
                row = row.child(
                    Button::new(("an-compute", i))
                        .small()
                        .ghost()
                        .disabled(busy)
                        .label(crate::i18n::tr("Compute"))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.analysis_rerun(rid.clone(), cx)
                        })),
                );
            } else {
                row = row.on_click(
                    cx.listener(move |this, _: &ClickEvent, _, cx| this.analysis_show(&id, cx)),
                );
            }
            col = col.child(row);
        }
        col.child(
            div()
                .px(px(14.))
                .pt(px(12.))
                .text_size(px(11.5))
                .text_color(c(TX3))
                .child(crate::i18n::tr("The agent creates analyses with `soma analyze` (skill \"Analysis\"): strength with FEM, wall thickness, overhang, clearance. They are kept in .soma/results/.")),
        )
        .into_any_element()
    }

    fn analysis_report(&mut self, r: &ResultEntry, cx: &mut Context<Self>) -> AnyElement {
        if self.ana.open_for != r.id {
            self.ana.open_for = r.id.clone();
            self.ana.open_rows.clear();
        }
        let units = self.ana.units;
        let rep: Report = analysis::build_report(r, units);
        let busy = self.ana.busy.as_deref() == Some(r.id.as_str());
        let n = self.ana.list.len();
        let mut meta = [
            Some(if r.is_fem() {
                crate::i18n::tr("FEM").to_string()
            } else {
                crate::i18n::tr("Analysis").to_string()
            }),
            r.seconds.map(|s| format!("{} s", analysis::loc(s, 1))),
            r.fem
                .as_ref()
                .map(|f| crate::tf!("{} mesh", analysis::qty(f.mesh.size, "mm", units, 2))),
        ]
        .into_iter()
        .flatten()
        .collect::<Vec<_>>()
        .join(" · ");
        meta.push_str(" · ");
        meta.push_str(&if busy {
            crate::i18n::tr("recalculating …").to_string()
        } else if r.stale {
            crate::i18n::tr("older than the code").to_string()
        } else {
            analysis::fmt_when(r.created)
        });
        let rid = r.id.clone();
        let rid2 = r.id.clone();
        let rc = r.clone();
        let head =
            div()
                .flex()
                .items_center()
                .gap(px(4.))
                .px(px(8.))
                .pt(px(8.))
                .child(
                    div()
                        .id("an-back")
                        .flex()
                        .items_center()
                        .gap(px(4.))
                        .px(px(6.))
                        .h(px(26.))
                        .rounded(px(6.))
                        .cursor_pointer()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .hover(|d| d.bg(c(S3)))
                        .child(icon("left", 13.))
                        .child(crate::tf!("All analyses {}", n))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.ana.report = false;
                            cx.notify();
                        })),
                )
                .child(div().flex_1())
                .child(ibtn("an-rerun", "refresh").on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| this.analysis_rerun(rid.clone(), cx),
                )))
                .child(ibtn("an-agent", "send").on_click(
                    cx.listener(move |this, _: &ClickEvent, _, cx| this.analysis_to_agent(&rc, cx)),
                ))
                .child(ibtn("an-close", "x").on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        this.analysis_close(cx);
                        this.ana.report = false;
                    },
                )));
        let mut col = div().flex().flex_col().pb(px(16.)).child(head).child(
            div()
                .px(px(14.))
                .pt(px(6.))
                .pb(px(4.))
                .child(
                    div()
                        .text_size(px(15.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .text_color(c(TX))
                        .child(r.title.clone()),
                )
                .child(
                    div()
                        .text_size(px(11.5))
                        .text_color(c(if r.stale { WARN } else { TX3 }))
                        .child(meta),
                ),
        );
        // a test made by clicking can be changed the same way
        if let Some(study) = r
            .command
            .iter()
            .find(|s| r.is_fem() && s.starts_with("analyses/stress-test-"))
            .cloned()
        {
            col = col.child(
                div().px(px(14.)).py(px(4.)).flex().child(
                    super::make_panel::button(
                        "an-change",
                        "sliders",
                        crate::i18n::tr("Change this test"),
                        false,
                    )
                    .on_click(cx.listener(
                        move |this, _: &ClickEvent, window, cx| {
                            this.stress_change(&study, window, cx)
                        },
                    )),
                ),
            );
        }
        if let Some(e) = &self.ana.error {
            col = col.child(
                div()
                    .px(px(14.))
                    .py(px(4.))
                    .text_size(px(12.))
                    .text_color(c(ERR))
                    .child(e.clone()),
            );
        }
        if busy {
            col = col.child(
                div()
                    .mx(px(14.))
                    .my(px(4.))
                    .h(px(2.))
                    .rounded_full()
                    .bg(c(ACC)),
            );
        } else if r.stale {
            col = col.child(
                div()
                    .px(px(14.))
                    .py(px(4.))
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .text_size(px(12.))
                    .text_color(c(WARN))
                    .child(crate::tf!(
                        "Values belong to the model as it was at {}.",
                        analysis::fmt_when(r.created)
                    ))
                    .child(
                        Button::new("an-recalc")
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Recalculate"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.analysis_rerun(rid2.clone(), cx)
                            })),
                    ),
            );
        }
        col = col.child(self.report_summary(&rep, r, busy, cx));
        col = col.child(self.report_inputs(&rep, cx));
        col = col.child(self.report_parts(&rep));
        col = col.child(
            self.report_fold(
                "calc",
                crate::i18n::tr("CALCULATION"),
                rep.calc
                    .iter()
                    .map(|(k, v)| (k.clone(), v.clone(), Tone::Plain))
                    .collect(),
                cx,
            ),
        );
        if !rep.notes.is_empty() {
            col = col.child(self.report_notes(&rep, cx));
        }
        if let Some((p, text)) = &self.ana.probe {
            col = col.child(
                div()
                    .mx(px(14.))
                    .mt(px(10.))
                    .px(px(10.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .bg(c(S2))
                    .text_size(px(11.5))
                    .text_color(c(TX2))
                    .child(crate::tf!(
                        "Clicked in the model: {} · {}. \"Send to agent\" passes this spot along.",
                        p["name"].as_str().unwrap_or(""),
                        text
                    )),
            );
        }
        col.into_any_element()
    }

    fn report_summary(
        &self,
        rep: &Report,
        r: &ResultEntry,
        dim: bool,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let s = &rep.summary;
        let mut box_ = div()
            .mx(px(14.))
            .mt(px(8.))
            .p(px(12.))
            .rounded(px(8.))
            .bg(c(S2))
            .border_1()
            .border_color(c(LINE))
            .flex()
            .flex_col()
            .gap(px(6.))
            .when(dim, |d| d.opacity(0.5))
            .child(
                div()
                    .flex()
                    .items_end()
                    .gap(px(10.))
                    .child(
                        div()
                            .flex()
                            .items_end()
                            .gap(px(4.))
                            .child(
                                div()
                                    .text_size(px(30.))
                                    .font_weight(FontWeight::SEMIBOLD)
                                    .text_color(c(TX))
                                    .child(s.number.clone()),
                            )
                            .child(
                                div()
                                    .pb(px(5.))
                                    .text_size(px(12.))
                                    .text_color(c(TX3))
                                    .child(s.unit.clone()),
                            ),
                    )
                    .child(
                        div()
                            .pb(px(4.))
                            .flex()
                            .flex_col()
                            .text_size(px(11.5))
                            .text_color(c(TX2))
                            .child(s.what.clone())
                            .child(div().text_color(c(TX3)).child(s.req.clone())),
                    ),
            )
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .text_size(px(12.5))
                    .text_color(c(TX))
                    .child(dot(c(if s.ok { OK } else { ERR })))
                    .child(s.status.clone()),
            );
        for (i, p) in s.critical.iter().enumerate() {
            let part = p.part.clone();
            let at = r
                .parts
                .iter()
                .find(|x| x.name == p.part)
                .and_then(|x| x.worst.as_ref().map(|w| w.at.clone()));
            let mut row = div()
                .id(("an-crit", i))
                .flex()
                .items_center()
                .gap(px(8.))
                .px(px(6.))
                .py(px(3.))
                .rounded(px(5.))
                .text_size(px(12.))
                .text_color(c(TX2))
                .hover(|d| d.bg(c(S3)))
                .child(dot(c(ERR)))
                .child(div().flex_1().min_w_0().child(part.clone()))
                .child(div().text_color(c(TX3)).child(p.area.clone()))
                .child(div().text_color(c(TX)).child(p.value.clone()));
            if p.has_spot {
                row = row
                    .cursor_pointer()
                    .child(icon("target", 14.))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if let Some(at) = &at {
                            this.overlay_send(cx, json!({"type": "result_spot", "at": at}));
                        }
                    }));
            }
            box_ = box_.child(row);
        }
        if let Some(w) = &s.mesh_warning {
            box_ = box_.child(
                div()
                    .text_size(px(11.5))
                    .text_color(c(WARN))
                    .child(w.clone()),
            );
        }
        box_.into_any_element()
    }

    fn section_head(title: &str, right: String) -> gpui::Div {
        div()
            .flex()
            .items_center()
            .px(px(14.))
            .pt(px(14.))
            .pb(px(4.))
            .text_size(px(10.5))
            .font_weight(FontWeight::SEMIBOLD)
            .text_color(c(TX3))
            .child(title.to_string())
            .child(div().flex_1())
            .child(div().font_weight(FontWeight::NORMAL).child(right))
    }

    fn toggle_row(
        &mut self,
        key: &str,
        cx: &mut Context<Self>,
    ) -> impl Fn(&ClickEvent, &mut Window, &mut App) + 'static {
        let k = key.to_string();
        let this = cx.entity();
        move |_, _, cx| {
            this.update(cx, |this, cx| {
                if !this.ana.open_rows.remove(&k) {
                    this.ana.open_rows.insert(k.clone());
                }
                cx.notify();
            })
        }
    }

    fn details(rows: &[(String, String, Tone)]) -> gpui::Div {
        let mut d = div()
            .mx(px(14.))
            .mb(px(4.))
            .px(px(10.))
            .py(px(6.))
            .rounded(px(6.))
            .bg(c(S1))
            .flex()
            .flex_col()
            .gap(px(2.));
        for (k, v, t) in rows {
            d = d.child(
                div()
                    .flex()
                    .gap(px(10.))
                    .text_size(px(11.5))
                    .child(
                        div()
                            .w(px(88.))
                            .flex_none()
                            .text_color(c(TX3))
                            .child(k.clone()),
                    )
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .text_color(tone_color(*t))
                            .child(v.clone()),
                    ),
            );
        }
        d
    }

    fn report_inputs(&mut self, rep: &Report, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div()
            .flex()
            .flex_col()
            .child(Self::section_head(crate::i18n::tr("INPUTS"), String::new()));
        for (i, row) in rep.inputs.iter().enumerate() {
            let key = format!("in{i}");
            let open = self.ana.open_rows.contains(&key);
            let on = self.toggle_row(&key, cx);
            let mut value = div()
                .flex()
                .gap(px(4.))
                .text_size(px(12.5))
                .text_color(c(TX))
                .child(row.value.clone());
            if !row.sub.is_empty() {
                value = value.child(div().text_color(c(TX3)).child(format!("· {}", row.sub)));
            }
            col = col.child(
                div()
                    .id(("an-in", i))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .px(px(14.))
                    .py(px(5.))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S2)))
                    .on_click(on)
                    .child(
                        div()
                            .w(px(64.))
                            .flex_none()
                            .text_size(px(11.5))
                            .text_color(c(TX3))
                            .child(row.label.clone()),
                    )
                    .child(div().flex_1().min_w_0().child(value))
                    .child(icon(if open { "down" } else { "right" }, 13.)),
            );
            if open {
                col = col.child(Self::details(&row.details));
            }
        }
        col.into_any_element()
    }

    fn report_parts(&self, rep: &Report) -> AnyElement {
        let t = &rep.parts;
        let cell = |text: String, left: bool, color: gpui::Hsla| {
            let d = div().text_size(px(11.5)).text_color(color);
            if left {
                d.flex_1().min_w_0().overflow_hidden().child(text)
            } else {
                d.w(px(58.)).flex_none().text_right().child(text)
            }
        };
        let mut col = div().flex().flex_col().child(Self::section_head(
            &crate::tf!("PARTS {}", t.rows.len()),
            t.by.clone(),
        ));
        let mut head = div().flex().gap(px(6.)).px(px(14.)).py(px(2.));
        for (i, h) in t.head.iter().enumerate() {
            head = head.child(cell(h.clone(), i == 0, c(TX3)));
        }
        col = col.child(head);
        for (name, crit, cells) in &t.rows {
            let mut row = div()
                .flex()
                .items_center()
                .gap(px(6.))
                .px(px(14.))
                .py(px(2.))
                .child(
                    div()
                        .w(px(7.))
                        .flex_none()
                        .child(if *crit { dot(c(ERR)) } else { div() }),
                )
                .child(cell(name.clone(), true, c(TX)));
            for x in cells {
                row = row.child(cell(x.clone(), false, c(TX2)));
            }
            col = col.child(row);
        }
        col.into_any_element()
    }

    fn report_fold(
        &mut self,
        key: &str,
        title: &str,
        rows: Vec<(String, String, Tone)>,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let open = self.ana.open_rows.contains(key);
        let on = self.toggle_row(key, cx);
        let mut col = div().flex().flex_col().pt(px(10.)).child(
            div()
                .id(SharedString::from(format!("an-fold-{key}")))
                .flex()
                .items_center()
                .gap(px(6.))
                .px(px(14.))
                .py(px(4.))
                .cursor_pointer()
                .text_size(px(10.5))
                .font_weight(FontWeight::SEMIBOLD)
                .text_color(c(TX3))
                .hover(|d| d.bg(c(S2)))
                .on_click(on)
                .child(icon(if open { "down" } else { "right" }, 13.))
                .child(title.to_string()),
        );
        if open {
            col = col.child(Self::details(&rows));
        }
        col.into_any_element()
    }

    fn report_notes(&mut self, rep: &Report, cx: &mut Context<Self>) -> AnyElement {
        let open = self.ana.open_rows.contains("notes");
        let on = self.toggle_row("notes", cx);
        let mut col = div().flex().flex_col().pt(px(6.)).child(
            div()
                .id("an-fold-notes")
                .flex()
                .items_center()
                .gap(px(6.))
                .px(px(14.))
                .py(px(4.))
                .cursor_pointer()
                .text_size(px(10.5))
                .font_weight(FontWeight::SEMIBOLD)
                .text_color(c(TX3))
                .hover(|d| d.bg(c(S2)))
                .on_click(on)
                .child(icon(if open { "down" } else { "right" }, 13.))
                .child(crate::tf!("NOTES {}", rep.notes.len())),
        );
        if open {
            for (text, warn) in &rep.notes {
                col = col.child(
                    div()
                        .mx(px(14.))
                        .py(px(3.))
                        .text_size(px(11.5))
                        .text_color(c(if *warn { WARN } else { TX2 }))
                        .child(text.clone()),
                );
            }
        }
        col.into_any_element()
    }
}

/// The two files a run or a build changes: the results folder and the last build.
fn disk_stamp(dir: &std::path::Path) -> (Option<SystemTime>, Option<SystemTime>) {
    let m = |p: &str| {
        std::fs::metadata(dir.join(p))
            .and_then(|m| m.modified())
            .ok()
    };
    (m(".soma/results"), m(".soma/build.json"))
}

/// Copies a folder's files (development self test only). Nothing is overwritten: existing files stay.
fn copy_tree(from: &std::path::Path, to: &std::path::Path) {
    let Ok(rd) = std::fs::read_dir(from) else {
        return;
    };
    let _ = std::fs::create_dir_all(to);
    for e in rd.flatten() {
        let (src, dst) = (e.path(), to.join(e.file_name()));
        if src.is_dir() {
            copy_tree(&src, &dst);
        } else if !dst.exists() {
            let _ = std::fs::copy(&src, &dst);
        }
    }
}
