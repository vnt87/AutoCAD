//! The player card at the top of the Animation side panel (`animpanel.ts`, `animtool.ts`, E58, E82): pick an animation, play
//! and pause, jump to a step, and the toggles for camera, loop, texts and speed. The playback itself is in the viewer
//! (`rust/viewer/src/anim.ts`: the parts move in the real model, subtitles and labels are painted over the picture, the
//! play bar sits in the view); this file sends `anim_*` messages and reads `anim_state` back. The list with build and
//! rebuild stays in `panels.rs` (`anim_panel`) below the card.
//!
//! Not ported: "Make video" (`soma render --anim --video`) needs the Electron app's hidden render window, see I-027.

use super::*;
use crate::icons::icon;
use crate::theme::{ACC, ACC_TX, ERR, LINE, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c};
use crate::viewer::model_url;
use gpui::FontWeight;
use serde_json::{Value, json};
use soma_core::animations::{AnimList, read_anim_list};

/// What the viewer last said about the animation in the picture.
#[derive(Default)]
pub struct AnimUi {
    state: Option<Value>,
    error: Option<String>,
    /// The built animations as the last look at `.soma/anim/index.json` found them (not read while drawing).
    pub(super) anims: AnimList,
    stamp: Option<std::time::SystemTime>,
    ticks: u32,
}

/// `12.3 s`: seconds with one digit, the way the play bar shows them.
fn secs(t: f64) -> String {
    format!("{t:.1} s")
}

impl SomaApp {
    /// Reads the list of built animations again.
    pub(super) fn anim_refresh(&mut self) {
        let Some(m) = &self.model else { return };
        self.anim_ui.anims = read_anim_list(&m.dir, false);
        self.anim_ui.stamp = std::fs::metadata(m.dir.join(".soma/anim/index.json"))
            .and_then(|m| m.modified())
            .ok();
    }

    /// Every two seconds: did a build change the index?
    pub(super) fn anim_tick(&mut self, dir: &std::path::Path) {
        self.anim_ui.ticks += 1;
        if self.anim_ui.ticks % 20 != 0 {
            return;
        }
        let now = std::fs::metadata(dir.join(".soma/anim/index.json"))
            .and_then(|m| m.modified())
            .ok();
        if now != self.anim_ui.stamp {
            self.anim_refresh();
        }
    }

    pub(super) fn anim_reset(&mut self) {
        self.anim_ui = AnimUi::default();
    }

    pub(super) fn anim_on_event(&mut self, v: &Value) {
        match v["type"].as_str().unwrap_or("") {
            "anim_state" => {
                self.anim_ui.error = None;
                self.anim_ui.state = Some(v.clone());
            }
            "anim_error" => {
                self.anim_ui.error = Some(crate::tf!(
                    "Could not load the animation: {}",
                    v["message"]
                        .as_str()
                        .unwrap_or(crate::i18n::tr("unknown error"))
                ));
            }
            _ => {}
        }
    }

    pub(super) fn anim_active(&self) -> bool {
        self.anim_ui
            .state
            .as_ref()
            .is_some_and(|s| s["active"].as_bool() == Some(true))
    }

    pub(super) fn anim_time(&self) -> Option<f64> {
        self.anim_ui.state.as_ref()?["t"].as_f64()
    }

    pub(super) fn anim_ui_json(&self) -> String {
        self.anim_ui
            .state
            .as_ref()
            .map(|s| {
                let mut s = s.clone();
                // The steps are long; the log wants the playback state
                s["steps"] = json!(s["steps"].as_array().map_or(0, Vec::len));
                s.to_string()
            })
            .unwrap_or_default()
    }

    /// Puts an animation into the picture (the list comes from `.soma/anim/index.json`).
    pub(super) fn anim_show(&mut self, id: &str, cx: &mut Context<Self>) {
        let Some(a) = self
            .anim_ui
            .anims
            .animations
            .iter()
            .find(|a| a.id == id)
            .cloned()
        else {
            return;
        };
        self.anim_ui.error = None;
        self.overlay_send(
            cx,
            json!({"type": "anim_show", "id": a.id, "name": a.name, "url": model_url(&a.glb)}),
        );
        cx.notify();
    }

    fn anim_toggle(&self, field: &str, cx: &mut Context<Self>) {
        let on = self
            .anim_ui
            .state
            .as_ref()
            .and_then(|s| s[field].as_bool())
            .unwrap_or(false);
        self.overlay_send(cx, json!({"type": format!("anim_{field}"), "on": !on}));
    }

    /// "Send to agent": the animation and the time the person is looking at.
    fn anim_to_agent(&mut self, cx: &mut Context<Self>) {
        let Some(s) = &self.anim_ui.state else { return };
        let (Some(name), Some(t)) = (s["name"].as_str(), s["t"].as_f64()) else {
            return;
        };
        let file = s["id"]
            .as_str()
            .and_then(|id| self.anim_ui.anims.animations.iter().find(|a| a.id == id))
            .map(|a| a.file.clone())
            .unwrap_or_default();
        self.pending_insert = Some(format!(
            "[Animation: \"{}\" ({}) at {} s] ",
            name,
            file,
            format!("{:.2}", t)
        ));
        self.agent_open = true;
        cx.notify();
    }

    pub(super) fn anim_player(&mut self, cx: &mut Context<Self>) -> AnyElement {
        if self.model.is_none() {
            return div().into_any_element();
        }
        let state = self
            .anim_ui
            .state
            .clone()
            .filter(|s| s["active"].as_bool() == Some(true));
        let current = state
            .as_ref()
            .and_then(|s| s["id"].as_str())
            .map(String::from);
        let mut card = div()
            .flex_none()
            .flex()
            .flex_col()
            .gap(px(6.))
            .p(px(12.))
            .border_b_1()
            .border_color(c(LINE));
        if let Some(e) = &self.anim_ui.error {
            card = card.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.clone()));
        }
        // Pick one: a row per built animation
        let list: Vec<_> = self.anim_ui.anims.animations.clone();
        if list.is_empty() {
            card = card.child(
                div()
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("Build an animation to play it here.")),
            );
        }
        for (i, a) in list.iter().enumerate() {
            let id = a.id.clone();
            let on = current.as_deref() == Some(a.id.as_str());
            card = card.child(
                div()
                    .id(("anim-pick", i))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .px(px(8.))
                    .py(px(5.))
                    .rounded(px(6.))
                    .cursor_pointer()
                    .text_size(px(12.5))
                    .when(on, |d| d.bg(acc_tint()).border_1().border_color(acc_line()))
                    .when(!on, |d| d.hover(|d| d.bg(c(S3))))
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.anim_show(&id, cx)),
                    )
                    .child(icon(if on { "pause" } else { "play" }, 14.))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .text_color(c(if on { ACC_TX } else { TX }))
                            .child(a.name.clone()),
                    )
                    .child(
                        div()
                            .text_size(px(11.))
                            .text_color(c(if a.stale { WARN } else { TX3 }))
                            .child(if a.stale {
                                crate::tf!("{} · out of date", secs(a.duration))
                            } else {
                                secs(a.duration)
                            }),
                    ),
            );
        }
        let Some(s) = state else {
            return card.into_any_element();
        };
        let playing = s["playing"].as_bool() == Some(true);
        let t = s["t"].as_f64().unwrap_or(0.0);
        let dur = s["duration"].as_f64().unwrap_or(0.0);
        let speed = s["speed"].as_f64().unwrap_or(1.0);
        let btn = |id: &'static str, name: &'static str| {
            div()
                .id(id)
                .size(px(28.))
                .flex()
                .items_center()
                .justify_center()
                .rounded(px(6.))
                .cursor_pointer()
                .bg(c(S3))
                .text_color(c(TX))
                .hover(|d| d.bg(c(S2)))
                .child(icon(name, 15.))
        };
        // Transport: back to the start, play or pause, a second back and forward
        card = card.child(
            div()
                .flex()
                .items_center()
                .gap(px(6.))
                .pt(px(4.))
                .child(btn("anim-start", "stepback").on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        this.overlay_send(cx, json!({"type": "anim_seek", "t": 0}));
                    },
                )))
                .child(
                    btn("anim-play", if playing { "pause" } else { "play" }).on_click(cx.listener(
                        |this, _: &ClickEvent, _, cx| {
                            this.overlay_send(cx, json!({"type": "anim_toggle"}))
                        },
                    )),
                )
                .child(btn("anim-back", "left").on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        this.overlay_send(
                            cx,
                            json!({"type": "anim_seek", "t": (t - 1.0).max(0.0)}),
                        );
                    },
                )))
                .child(btn("anim-fwd", "right").on_click(cx.listener(
                    move |this, _: &ClickEvent, _, cx| {
                        this.overlay_send(cx, json!({"type": "anim_seek", "t": t + 1.0}));
                    },
                )))
                .child(
                    div()
                        .flex_1()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(format!("{} / {}", secs(t), secs(dur))),
                )
                .child(
                    div()
                        .id("anim-agent")
                        .size(px(26.))
                        .flex()
                        .items_center()
                        .justify_center()
                        .rounded(px(6.))
                        .cursor_pointer()
                        .text_color(c(TX2))
                        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                        .child(icon("send", 15.))
                        .on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| this.anim_to_agent(cx)),
                        ),
                )
                .child(
                    div()
                        .id("anim-close")
                        .size(px(26.))
                        .flex()
                        .items_center()
                        .justify_center()
                        .rounded(px(6.))
                        .cursor_pointer()
                        .text_color(c(TX2))
                        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                        .child(icon("x", 15.))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.overlay_send(cx, json!({"type": "anim_hide"}))
                        })),
                ),
        );
        // Progress: a thin bar, the scrub bar is in the view
        let frac = if dur > 0.0 {
            (t / dur).clamp(0.0, 1.0)
        } else {
            0.0
        };
        card = card.child(
            div().h(px(3.)).rounded_full().bg(c(LINE)).child(
                div()
                    .h_full()
                    .rounded_full()
                    .bg(c(ACC))
                    .w(gpui::relative(frac as f32)),
            ),
        );
        let toggle =
            |id: &'static str, label: &'static str, field: &'static str, cx: &mut Context<Self>| {
                let on = s[field].as_bool() == Some(true);
                Button::new(id)
                    .small()
                    .label(label)
                    .when(on, |b| b.primary())
                    .when(!on, |b| b.ghost())
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.anim_toggle(field, cx)),
                    )
            };
        let mut opts = div()
            .flex()
            .flex_wrap()
            .gap(px(4.))
            .child(toggle(
                "anim-follow",
                crate::i18n::tr("Camera"),
                "follow",
                cx,
            ))
            .child(toggle("anim-loop", crate::i18n::tr("Loop"), "loop", cx))
            .child(toggle("anim-texts", crate::i18n::tr("Texts"), "texts", cx));
        for (i, v) in [0.25f64, 0.5, 1.0, 2.0].iter().enumerate() {
            let v = *v;
            let on = (speed - v).abs() < 1e-6;
            opts = opts.child(
                Button::new(("anim-speed", i))
                    .small()
                    .label(format!("{v}x"))
                    .when(on, |b| b.primary())
                    .when(!on, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.overlay_send(cx, json!({"type": "anim_speed", "value": v}))
                    })),
            );
        }
        card = card.child(opts);
        // Steps: the subtitles a person can read, else the flow from the file; the current one is marked
        let steps: Vec<Value> = s["steps"].as_array().cloned().unwrap_or_default();
        if !steps.is_empty() {
            card = card.child(
                div()
                    .pt(px(6.))
                    .text_size(px(10.5))
                    .font_weight(FontWeight::SEMIBOLD)
                    .text_color(c(TX3))
                    .child(crate::tf!(
                        "STEPS {}",
                        if s["stepsFromSubtitles"].as_bool() == Some(true) {
                            crate::i18n::tr("· from the subtitles")
                        } else {
                            crate::i18n::tr("· from the animation")
                        }
                    )),
            );
        }
        for (i, st) in steps.iter().enumerate() {
            let (a, b) = (
                st["start"].as_f64().unwrap_or(0.0),
                st["end"].as_f64().unwrap_or(0.0),
            );
            let now = t >= a && (t < b || (t - dur).abs() < 1e-6 && b >= dur);
            card = card.child(
                div()
                    .id(("anim-step", i))
                    .flex()
                    .gap(px(8.))
                    .px(px(6.))
                    .py(px(3.))
                    .rounded(px(5.))
                    .cursor_pointer()
                    .text_size(px(12.))
                    .text_color(c(if now { TX } else { TX2 }))
                    .when(now, |d| d.bg(acc_tint()))
                    .hover(|d| d.bg(c(S3)))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.overlay_send(cx, json!({"type": "anim_seek", "t": a}))
                    }))
                    .child(
                        div()
                            .w(px(40.))
                            .flex_none()
                            .text_color(c(TX3))
                            .child(secs(a)),
                    )
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(st["text"].as_str().unwrap_or("").to_string()),
                    ),
            );
        }
        card.into_any_element()
    }
}
