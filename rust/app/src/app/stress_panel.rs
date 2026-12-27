//! The stress test by clicking and "Does it stand?" (ROADMAP-2.0 Stage 2), both at the top of the Analysis panel. The form
//! collects faces the person clicks in the 3D view (`rust/viewer/src/stress.ts`), a load and a material; the study it writes and
//! the runs are in `soma_core::stress`. The result is a normal FEM result and opens in the panel like one of the agent.

use super::make_panel::{button, dot, heading, small};
use super::*;
use crate::icons::icon;
use crate::theme::{
    ACC_TX, ERR, LINE, LINE2, OK, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c,
};
use gpui::Stateful;
use serde_json::{Value, json};
use soma_core::stress::{self, Face, LoadDir, LoadUnit, MATERIALS, Missing, Spec, Stability};

#[derive(Default)]
pub struct StressUi {
    /// The model and the end of the build the faces belong to: after another build their numbers mean other faces.
    dir: Option<PathBuf>,
    build: f64,
    pub(super) open: bool,
    /// "hold" or "load" while clicks in the 3D view choose faces.
    picking: Option<&'static str>,
    hold: Vec<Face>,
    load: Vec<Face>,
    amount: Option<Entity<InputState>>,
    unit: LoadUnit,
    dir_of_load: LoadDir,
    material: usize,
    choosing: bool,
    safety: f64,
    /// The study this form wrote, replaced by the next run while nobody changed it.
    study: Option<String>,
    running: bool,
    note: Option<String>,
    error: Option<String>,
    standing: Option<Stability>,
    standing_busy: bool,
    selftest: u8,
    ticks: u32,
}

const SAFETY: [f64; 4] = [1.5, 2.0, 3.0, 5.0];

fn chip(id: impl Into<gpui::ElementId>, label: &str, on: bool) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .h(px(26.))
        .px(px(9.))
        .flex()
        .items_center()
        .rounded(px(6.))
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
            d.border_color(c(LINE2))
                .text_color(c(TX2))
                .hover(|d| d.bg(c(S3)))
        })
        .child(label.to_string())
}

fn toward(word: &str) -> &'static str {
    match word {
        "front" => crate::i18n::tr("to the front"),
        "back" => crate::i18n::tr("to the back"),
        "left" => crate::i18n::tr("to the left"),
        "right" => crate::i18n::tr("to the right"),
        "front left" => crate::i18n::tr("to the front left"),
        "front right" => crate::i18n::tr("to the front right"),
        "back left" => crate::i18n::tr("to the back left"),
        "back right" => crate::i18n::tr("to the back right"),
        _ => crate::i18n::tr("to the side"),
    }
}

fn standing_text(s: &Stability) -> String {
    if s.status == "falls" {
        return crate::tf!(
            "It falls over {}: its center of mass is not above what it stands on.",
            toward(&s.toward)
        );
    }
    let first = if s.status == "wobbly" {
        crate::i18n::tr("It stands, but only just.")
    } else {
        crate::i18n::tr("It stands.")
    };
    let push = crate::tf!(
        "It tips {} when tilted more than {}°, or when something pushes at the top with {} N ({} g).",
        toward(&s.toward),
        format!("{:.0}", s.tilt),
        format!("{:.1}", s.push),
        format!("{:.0}", s.push / 9.81 * 1000.0)
    );
    format!("{first} {push}")
}

impl SomaApp {
    pub(super) fn stress_send(&self, cx: &mut Context<Self>, msg: Value) {
        self.ext_send(cx, viewer::ViewerMessage::Raw(msg));
    }

    /// Another model or another build: the clicked faces are gone, and the form says so instead of keeping wrong ones.
    fn stress_sync(&mut self, cx: &mut Context<Self>) {
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        let build = dir
            .as_ref()
            .map(|d| soma_core::printing::declared(d).1)
            .unwrap_or(0.0);
        if dir == self.stress.dir && build == self.stress.build {
            return;
        }
        let other = dir != self.stress.dir;
        let had = !(self.stress.hold.is_empty() && self.stress.load.is_empty());
        self.stress.dir = dir;
        self.stress.build = build;
        self.stress.picking = None;
        self.stress.hold.clear();
        self.stress.load.clear();
        self.stress.standing = None;
        if other {
            self.stress.open = false;
            self.stress.study = None;
            self.stress.note = None;
            self.stress.error = None;
        } else if had && self.stress.open {
            self.stress.note =
                Some(crate::i18n::tr("The model changed. Click the faces again.").to_string());
        }
        self.stress_send(cx, json!({"type": "stress", "op": "clear"}));
    }

    /// With every tick of the viewer's poll. Reading one small file twice a second is enough.
    pub(super) fn stress_tick(&mut self, cx: &mut Context<Self>) {
        self.stress.ticks = self.stress.ticks.wrapping_add(1);
        if self.stress.ticks % 5 == 0 && (self.stress.open || self.stress.standing.is_some()) {
            self.stress_sync(cx);
        }
        self.stress_selftest(cx);
    }

    fn stress_open(&mut self, spec: Option<Spec>, window: &mut Window, cx: &mut Context<Self>) {
        if self.viewer.as_ref().is_some_and(|v| v.is_native()) {
            return self.say(
                crate::i18n::tr("The stress test by clicking is not in this view. Start LazyCAD without SOMA_VIEWER=native to use it."),
                cx,
            );
        }
        self.stress_sync(cx);
        if self.viewer_shows_other() {
            self.viewer_back_to_model(cx);
        }
        self.overlay_send(cx, json!({"type": "result_hide"}));
        let amount = match &self.stress.amount {
            Some(a) => a.clone(),
            None => cx.new(|cx| InputState::new(window, cx)),
        };
        let value = spec
            .as_ref()
            .map(|s| s.amount.to_string())
            .unwrap_or_else(|| "1".into());
        amount.update(cx, |s, cx| s.set_value(value, window, cx));
        self.stress.amount = Some(amount);
        self.stress.open = true;
        self.stress.note = None;
        self.stress.error = None;
        self.stress.standing = None;
        self.stress.hold.clear();
        self.stress.load.clear();
        if self.stress.safety == 0.0 {
            self.stress.safety = 2.0;
        }
        if let Some(s) = spec {
            self.stress.unit = s.unit;
            self.stress.dir_of_load = s.dir;
            self.stress.material = MATERIALS.iter().position(|m| *m == s.material).unwrap_or(0);
            self.stress.safety = s.safety;
            self.stress.hold = s.hold;
            self.stress.load = s.load;
            self.stress_marks(cx);
        } else {
            self.stress.study = None;
            self.stress_pick_mode(Some("hold"), cx);
        }
        cx.notify();
    }

    fn stress_close(&mut self, cx: &mut Context<Self>) {
        self.stress.open = false;
        self.stress.picking = None;
        self.stress_send(cx, json!({"type": "stress", "op": "clear"}));
        cx.notify();
    }

    fn stress_pick_mode(&mut self, what: Option<&'static str>, cx: &mut Context<Self>) {
        self.stress.picking = what;
        self.stress_send(cx, json!({"type": "stress", "op": "pick", "what": what}));
        cx.notify();
    }

    fn stress_spec(&self, cx: &Context<Self>) -> Spec {
        let amount = self
            .stress
            .amount
            .as_ref()
            .map(|a| a.read(cx).value().trim().replace(',', "."))
            .and_then(|t| t.parse().ok())
            .unwrap_or(f64::NAN);
        let part = self.stress.load.first().map(|f| f.part.clone());
        Spec {
            title: match part {
                Some(p) => format!("{p}, {amount} {}", self.stress.unit.label()),
                None => "Stress test".into(),
            },
            hold: self.stress.hold.clone(),
            load: self.stress.load.clone(),
            amount,
            unit: self.stress.unit,
            dir: self.stress.dir_of_load,
            material: MATERIALS[self.stress.material.min(MATERIALS.len() - 1)].into(),
            safety: self.stress.safety,
        }
    }

    /// What is held and loaded, in the 3D view.
    fn stress_marks(&self, cx: &mut Context<Self>) {
        let spec = self.stress_spec(cx);
        let forces = spec.forces();
        let out = spec.dir == LoadDir::Out;
        let hold: Vec<Value> = self
            .stress
            .hold
            .iter()
            .map(|f| json!({"part_id": f.part_id, "face": f.face, "point": f.point, "text": crate::i18n::tr("Held")}))
            .collect();
        let load: Vec<Value> = self
            .stress
            .load
            .iter()
            .zip(forces)
            .map(|(f, n)| {
                let size = (n[0] * n[0] + n[1] * n[1] + n[2] * n[2]).sqrt();
                let text = if size.is_finite() { format!("{size:.1} N") } else { crate::i18n::tr("Loaded").to_string() };
                let dir = if size.is_finite() && size > 0.0 { n } else { [0.0, 0.0, -1.0] };
                json!({"part_id": f.part_id, "face": f.face, "point": f.point, "dir": dir, "out": out, "text": text})
            })
            .collect();
        self.stress_send(
            cx,
            json!({"type": "stress", "op": "marks", "hold": hold, "load": load}),
        );
    }

    /// A clicked face from the viewer. A second click on the same face takes it out again.
    pub(super) fn stress_picked(&mut self, msg: &Value, cx: &mut Context<Self>) {
        let Some(f) = Face::from_json(&msg["face"]) else {
            return;
        };
        if !self.stress.open {
            return;
        }
        let (list, other) = if msg["what"] == "hold" {
            (&mut self.stress.hold, &mut self.stress.load)
        } else {
            (&mut self.stress.load, &mut self.stress.hold)
        };
        match list.iter().position(|x| x.same(&f)) {
            Some(i) => {
                list.remove(i);
            }
            None => {
                other.retain(|x| !x.same(&f)); // it cannot be both: the last click counts
                list.push(f);
            }
        }
        self.stress.note = None;
        self.stress_marks(cx);
        cx.notify();
    }

    pub(super) fn stress_pick_ended(&mut self, cx: &mut Context<Self>) {
        self.stress.picking = None;
        cx.notify();
    }

    fn stress_run(&mut self, cx: &mut Context<Self>) {
        let spec = self.stress_spec(cx);
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        if self.stress.running || spec.missing().is_some() {
            return;
        }
        self.stress_pick_mode(None, cx);
        self.stress.error = None;
        let rel = match stress::write_study(&dir, &spec, self.stress.study.as_deref()) {
            Ok(r) => r,
            Err(e) => {
                self.stress.error = Some(e);
                return cx.notify();
            }
        };
        self.stress.study = Some(rel.clone());
        self.stress.running = true;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let d = dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move { stress::run_study(&python, &d, &rel) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.stress.running = false;
                if this.model.as_ref().map(|m| &m.dir) != Some(&dir) {
                    return cx.notify();
                }
                match r {
                    Ok(id) => {
                        this.stress_close(cx);
                        this.analysis_refresh();
                        this.analysis_show(&id, cx);
                    }
                    Err(e) => this.stress.error = Some(e),
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    /// "Change this test" in the report of a result this form made.
    pub(super) fn stress_change(
        &mut self,
        study: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let spec = self.model.as_ref().and_then(|m| {
            let p = soma_core::paths::resolve_inside(&m.dir, study).ok()?;
            Spec::from_code(&std::fs::read_to_string(p).ok()?)
        });
        let Some(s) = spec else {
            return self.say(
                crate::i18n::tr("This study was changed by hand. Edit it in the code, or make a new stress test."),
                cx,
            );
        };
        self.stress_open(Some(s), window, cx);
        self.stress.study = Some(study.to_string());
    }

    fn stress_stand(&mut self, cx: &mut Context<Self>) {
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        self.stress_sync(cx);
        self.stress.standing_busy = true;
        self.stress.error = None;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let d = dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move { stress::run_stability(&python, &d) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.stress.standing_busy = false;
                if this.model.as_ref().map(|m| &m.dir) != Some(&dir) {
                    return cx.notify();
                }
                match r {
                    Ok(s) => {
                        if this.viewer_shows_other() {
                            this.viewer_back_to_model(cx);
                        }
                        this.overlay_send(cx, json!({"type": "result_hide"}));
                        this.stress_send(
                            cx,
                            json!({"type": "stress", "op": "stability", "footprint": s.footprint,
                            "floor": s.floor, "com": s.com, "ok": s.status != "falls"}),
                        );
                        this.stress.standing = Some(s);
                    }
                    Err(e) => this.stress.error = Some(e),
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    // ---- drawing ----------------------------------------------------------------------------------------------------

    /// The two questions at the top of the list of analyses.
    pub(super) fn stress_head(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(8.))
            .px(px(14.))
            .py(px(10.))
            .border_b_1()
            .border_color(c(LINE))
            .child(
                div()
                    .flex()
                    .flex_wrap()
                    .gap(px(6.))
                    .child(
                        button("st-new", "force", crate::i18n::tr("New stress test"), true)
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.stress_open(None, window, cx)
                            })),
                    )
                    .child(
                        button(
                            "st-stand",
                            "gauge",
                            crate::i18n::tr("Does it stand?"),
                            false,
                        )
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.stress_stand(cx))),
                    ),
            );
        if self.stress.running {
            col = col.child(small(crate::i18n::tr(
                "The stress test is still computing ...",
            )));
        }
        if self.stress.standing_busy {
            col = col.child(small(crate::i18n::tr("Weighing the model ...")));
        } else if let Some(s) = &self.stress.standing {
            let color = match s.status.as_str() {
                "stands" => OK,
                "wobbly" => WARN,
                _ => ERR,
            };
            let note = format!(
                "[Stability: {} Weight {:.0} g, center of mass at ({:.1}, {:.1}, {:.1}) mm.] ",
                s.message, s.grams, s.com[0], s.com[1], s.com[2]
            );
            col = col
                .child(
                    div()
                        .flex()
                        .gap(px(8.))
                        .text_size(px(12.))
                        .child(dot(color))
                        .child(div().flex_1().min_w_0().child(standing_text(s))),
                )
                .child(small(crate::i18n::tr(
                    "Estimated as one solid piece on a level, hard floor.",
                )))
                .child(
                    div()
                        .flex()
                        .gap(px(6.))
                        .child(
                            button(
                                "st-stand-agent",
                                "chat",
                                crate::i18n::tr("Send to agent"),
                                false,
                            )
                            .on_click(cx.listener(
                                move |this, _: &ClickEvent, _, cx| {
                                    this.pending_insert = Some(note.clone());
                                    this.agent_open = true;
                                    cx.notify();
                                },
                            )),
                        )
                        .child(
                            button("st-stand-x", "x", crate::i18n::tr("Close"), false).on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.stress.standing = None;
                                    this.stress_send(cx, json!({"type": "stress", "op": "clear"}));
                                    cx.notify();
                                }),
                            ),
                        ),
                );
        }
        if let Some(e) = &self.stress.error {
            col = col.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.clone()));
        }
        col.into_any_element()
    }

    fn stress_faces(
        &mut self,
        what: &'static str,
        title: &'static str,
        hint: &'static str,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let on = self.stress.picking == Some(what);
        let faces = if what == "hold" {
            self.stress.hold.clone()
        } else {
            self.stress.load.clone()
        };
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(6.))
            .child(heading(title))
            .child(small(hint));
        for (i, f) in faces.into_iter().enumerate() {
            let info = if f.area > 0.0 {
                format!("{:.0} mm\u{b2}", f.area)
            } else {
                String::new()
            };
            col = col.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .px(px(9.))
                    .py(px(4.))
                    .rounded(px(6.))
                    .bg(c(S2))
                    .text_size(px(12.))
                    .child(icon(if what == "hold" { "lock" } else { "force" }, 13.))
                    .child(div().flex_1().min_w_0().overflow_hidden().child(f.part))
                    .child(small(info))
                    .child(
                        div()
                            .id((what, i))
                            .cursor_pointer()
                            .text_color(c(TX3))
                            .hover(|d| d.text_color(c(TX)))
                            .child(icon("x", 13.))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let l = if what == "hold" {
                                    &mut this.stress.hold
                                } else {
                                    &mut this.stress.load
                                };
                                if i < l.len() {
                                    l.remove(i);
                                }
                                this.stress_marks(cx);
                                cx.notify();
                            })),
                    ),
            );
        }
        col.child(
            div().flex().child(
                button(
                    if what == "hold" {
                        "st-pick-hold"
                    } else {
                        "st-pick-load"
                    },
                    if on { "check" } else { "target" },
                    if on {
                        crate::i18n::tr("Click faces in the 3D view, then here")
                    } else {
                        crate::i18n::tr("Choose faces")
                    },
                    on,
                )
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    let next = (this.stress.picking != Some(what)).then_some(what);
                    this.stress_pick_mode(next, cx)
                })),
            ),
        )
    }

    pub(super) fn stress_form(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let spec = self.stress_spec(cx);
        let missing = spec.missing();
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(12.))
            .px(px(14.))
            .py(px(12.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        div()
                            .id("st-back")
                            .cursor_pointer()
                            .child(icon("stepback", 14.))
                            .on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| this.stress_close(cx)),
                            ),
                    )
                    .child(
                        div()
                            .text_size(px(13.))
                            .child(crate::i18n::tr("Stress test")),
                    ),
            );
        if let Some(n) = &self.stress.note {
            col = col.child(
                div()
                    .text_size(px(12.))
                    .text_color(c(WARN))
                    .child(n.clone()),
            );
        }
        col = col
            .child(self.stress_faces(
                "hold",
                crate::i18n::tr("1  What holds it"),
                crate::i18n::tr(
                    "The faces that cannot move: screwed on, glued, standing on the table.",
                ),
                cx,
            ))
            .child(self.stress_faces(
                "load",
                crate::i18n::tr("2  Where the load acts"),
                crate::i18n::tr("The faces something hangs on, lies on or pushes against."),
                cx,
            ));
        let mut amount = div().flex().items_center().gap(px(6.));
        if let Some(a) = &self.stress.amount {
            amount = amount.child(div().w(px(76.)).child(Input::new(a).small()));
        }
        for (i, u) in LoadUnit::ALL.into_iter().enumerate() {
            amount = amount.child(
                chip(("st-unit", i), u.label(), self.stress.unit == u).on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        this.stress.unit = u;
                        this.stress_marks(cx);
                        cx.notify();
                    },
                )),
            );
        }
        let mut dirs = div().flex().flex_wrap().gap(px(6.));
        for (i, (d, label)) in [
            (LoadDir::Down, crate::i18n::tr("Weight, down")),
            (LoadDir::Into, crate::i18n::tr("Presses on it")),
            (LoadDir::Out, crate::i18n::tr("Pulls on it")),
        ]
        .into_iter()
        .enumerate()
        {
            dirs = dirs.child(
                chip(("st-dir", i), label, self.stress.dir_of_load == d).on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        this.stress.dir_of_load = d;
                        this.stress_marks(cx);
                        cx.notify();
                    },
                )),
            );
        }
        col = col.child(
            div()
                .flex()
                .flex_col()
                .gap(px(6.))
                .child(heading(crate::i18n::tr("3  How much")))
                .child(amount)
                .child(dirs),
        );
        let mut mat = div()
            .flex()
            .flex_col()
            .gap(px(4.))
            .child(heading(crate::i18n::tr("4  Material and safety")))
            .child(
                div()
                    .id("st-mat")
                    .flex()
                    .items_center()
                    .px(px(10.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(LINE2))
                    .bg(c(S2))
                    .text_size(px(12.5))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .child(div().flex_1().child(MATERIALS[self.stress.material]))
                    .child(icon("down", 14.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.stress.choosing = !this.stress.choosing;
                        cx.notify();
                    })),
            );
        if self.stress.choosing {
            let mut list = div()
                .flex()
                .flex_col()
                .py(px(4.))
                .rounded(px(6.))
                .border_1()
                .border_color(c(LINE2));
            for (i, m) in MATERIALS.iter().enumerate() {
                let on = i == self.stress.material;
                list = list.child(
                    div()
                        .id(("st-m", i))
                        .px(px(10.))
                        .py(px(4.))
                        .text_size(px(12.))
                        .cursor_pointer()
                        .when(on, |d| d.bg(acc_tint()).text_color(c(ACC_TX)))
                        .hover(|d| d.bg(c(S3)))
                        .child(*m)
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.stress.material = i;
                            this.stress.choosing = false;
                            cx.notify();
                        })),
                );
            }
            mat = mat.child(list);
        }
        let mut safe = div()
            .flex()
            .items_center()
            .gap(px(6.))
            .child(small(crate::i18n::tr("Safety factor")));
        for (i, s) in SAFETY.into_iter().enumerate() {
            safe = safe.child(
                chip(("st-safe", i), &format!("{s}"), self.stress.safety == s).on_click(
                    cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.stress.safety = s;
                        cx.notify();
                    }),
                ),
            );
        }
        col = col.child(mat.child(safe));
        if let Some(e) = &self.stress.error {
            col = col.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.clone()));
        }
        let hint = match missing {
            _ if self.stress.running => Some(crate::i18n::tr(
                "Computing. A small part takes some seconds, a large one minutes.",
            )),
            Some(Missing::Hold) => Some(crate::i18n::tr("Choose what holds it first.")),
            Some(Missing::Load) => Some(crate::i18n::tr("Now choose where the load acts.")),
            Some(Missing::Both) => Some(crate::i18n::tr("A face cannot be held and loaded.")),
            Some(Missing::Amount) => Some(crate::i18n::tr("The load must be a number above 0.")),
            None => None,
        };
        let ready = missing.is_none() && !self.stress.running;
        col = col.child(
            div().flex().child(
                button("st-run", "play", crate::i18n::tr("Run the test"), ready)
                    .when(!ready, |d| d.opacity(0.5))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.stress_run(cx))),
            ),
        );
        if let Some(h) = hint {
            col = col.child(small(h));
        }
        col.child(small(crate::i18n::tr("A calculation for a load that rests: no shock, no wear, no heat. Only the parts you click are tested, and where they touch they count as glued. Test for real before anything depends on it.")))
            .into_any_element()
    }

    /// Development self test (`SOMA_SELFTEST_UI=stress`, with `SOMA_SELFTEST_MODEL`, a beam along X): opens the form, clicks both end
    /// faces in the picture like a person, runs the test and logs the result, then asks whether it stands.
    fn stress_selftest(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if self.stress.selftest > 9 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("stress")
        {
            return;
        }
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        let note = |t: String| {
            use std::io::Write as _;
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "stress: {t}");
            }
        };
        let step = self.stress.selftest;
        // the camera flies to a view: give every step of the picture a second
        let settled = self.stress.ticks % 15 == 0;
        match step {
            0 if !self.building && !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                note(format!(
                    "model {:?}",
                    std::fs::copy(from, dir.join("model.py"))
                ));
                self.side = Some(shell::Side::Analysis);
                self.stress.selftest = 1;
            }
            1 if settled && self.parts.len() == 1 && self.parts[0].0 == "Beam" => {
                self.stress.selftest = 2;
                self.ext_with_window(cx, |this, window, cx| {
                    this.stress_open(None, window, cx);
                    this.stress_send(cx, json!({"type": "view", "name": "left"}));
                });
            }
            2 if settled => {
                self.stress_send(
                    cx,
                    json!({"type": "stress", "op": "click", "at": [0, 0, 5]}),
                );
                self.stress.selftest = 3;
            }
            3 if !self.stress.hold.is_empty() => {
                note(format!("held {:?}", self.stress.hold));
                self.stress_pick_mode(Some("load"), cx);
                self.stress_send(cx, json!({"type": "view", "name": "right"}));
                self.stress.selftest = 4;
            }
            4 if settled => {
                self.stress_send(
                    cx,
                    json!({"type": "stress", "op": "click", "at": [100, 0, 5]}),
                );
                self.stress.selftest = 5;
            }
            5 if !self.stress.load.is_empty() => {
                note(format!("loaded {:?}", self.stress.load));
                self.stress_send(cx, json!({"type": "view", "name": "iso"}));
                self.stress.selftest = 6;
                if std::env::var_os("SOMA_SELFTEST_HOLD").is_some() {
                    self.stress.selftest = 10; // stay in the form, for a picture of it
                }
            }
            6 if settled => {
                self.stress_run(cx);
                self.stress.selftest = 7;
            }
            7 if !self.stress.running => {
                note(format!(
                    "error {:?}, study {:?}",
                    self.stress.error, self.stress.study
                ));
                note(self.analysis_selftest_text());
                self.stress.selftest = 8;
                if std::env::var_os("SOMA_SELFTEST_RESULT").is_some() {
                    self.stress.selftest = 10;
                }
            }
            8 if settled => {
                self.stress_stand(cx);
                self.stress.selftest = 9;
            }
            9 if !self.stress.standing_busy => {
                note(format!("standing {:?}", self.stress.standing));
                self.stress.selftest = 10;
            }
            _ => {}
        }
    }
}
