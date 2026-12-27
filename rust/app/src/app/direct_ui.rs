//! Direct editing (ROADMAP-2.0 Stage 5): the sizes of the clicked part on the selection card, the handles in the 3D view and the change
//! pins. What belongs to a part comes from `soma_core::direct` (with tests), the fields are those of the Parameters panel
//! (`params_panel.rs`), handles and pins are drawn by `rust/viewer/src/direct.ts`.
//!
//! The model runs again with other values to find out what changes what. That happens in the background when a part is picked, once per
//! build, and for a slow model only when the person asks.

use super::*;
use crate::theme::{ACC_TX, ERR, S2, TX, TX2, TX3, c};
use gpui_component::button::Button;
use serde_json::{Value, json};
use soma_core::direct::{self, ParamMap, Pin};
use soma_core::params::{ParamDef, outside, shown_value};

/// Fields on the card. A part with more has the rest in the Parameters panel.
const ON_CARD: usize = 5;

#[derive(Default)]
pub struct DirectUi {
    dir: Option<PathBuf>,
    /// The end of the build everything here belongs to, `None`: the last one failed.
    built: Option<f64>,
    /// The picked part.
    part: Option<String>,
    map: Option<ParamMap>,
    looking: bool,
    /// This build was looked up already: what fails is not tried again and again.
    tried: bool,
    error: Option<String>,
    pins: Vec<Pin>,
    /// What the viewer has, to send only changes. `None`: it has nothing (a new model was loaded).
    sent_handles: Option<Value>,
    sent_pins: Option<Value>,
    run: u64,
    ticks: u32,
    selftest: u8,
}

impl DirectUi {
    /// Another part was picked, or none. The next tick does the rest.
    pub(super) fn picked(&mut self, name: Option<String>) {
        self.part = name;
        self.ticks = 4;
    }

    /// The viewer loaded a model: its handles and pins are gone.
    pub(super) fn loaded(&mut self) {
        self.sent_handles = None;
        self.sent_pins = None;
    }
}

impl SomaApp {
    fn direct_send(&self, cx: &mut Context<Self>, msg: Value) {
        self.ext_send(cx, viewer::ViewerMessage::Raw(msg));
    }

    /// Ten times a second (with the viewer's events).
    pub(super) fn direct_tick(&mut self, cx: &mut Context<Self>) {
        self.direct.ticks = self.direct.ticks.wrapping_add(1);
        if self.direct.ticks % 5 == 0 {
            self.direct_sync(cx);
        }
        self.direct_selftest(cx);
    }

    fn direct_sync(&mut self, cx: &mut Context<Self>) {
        if self.viewer.as_ref().is_none_or(|v| v.is_native()) {
            return; // ADR-011: only in the three.js viewer
        }
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        if dir != self.direct.dir {
            self.direct = DirectUi {
                dir: dir.clone(),
                run: self.direct.run + 1,
                ticks: self.direct.ticks,
                selftest: self.direct.selftest,
                ..Default::default()
            };
            if let Some(d) = &dir {
                match direct::pins(d) {
                    Ok(p) => self.direct.pins = p,
                    Err(e) => self.say(e, cx),
                }
            }
        }
        let Some(dir) = dir else { return };
        if self.building {
            return; // what was pulled stays violet until the new model is there
        }
        let built = direct::built(&dir);
        if built != self.direct.built {
            self.direct.built = built;
            self.direct.map = None;
            self.direct.tried = false;
            self.direct.error = None;
            self.direct.looking = false;
            self.direct.run += 1;
            self.direct.sent_handles = None;
        }
        let other = self.viewer_shows_other();
        if self.direct.part.is_some() && !other && !self.direct.tried {
            self.direct_look(false, cx);
        }
        let handles = match (&self.direct.part, &self.direct.map) {
            (Some(p), Some(m)) if !other => json!(m.handles(p, &self.params_defs())),
            _ => json!([]),
        };
        if self.direct.sent_handles.as_ref() != Some(&handles) {
            self.direct_send(
                cx,
                json!({"type": "direct", "op": "handles", "items": handles}),
            );
            self.direct.sent_handles = Some(handles);
        }
        let pins = if other {
            json!([]) // they belong to the model as it is now
        } else {
            json!(self.direct.pins)
        };
        if self.direct.sent_pins.as_ref() != Some(&pins) {
            self.direct_send(cx, json!({"type": "direct", "op": "pins", "pins": pins}));
            self.direct.sent_pins = Some(pins);
        }
    }

    /// Finds out which parameters belong to which part. `all`: also for a model that builds slowly.
    fn direct_look(&mut self, all: bool, cx: &mut Context<Self>) {
        let (Some(dir), Some(built)) = (self.direct.dir.clone(), self.direct.built) else {
            return;
        };
        self.params_reload();
        self.direct.tried = true;
        if self.params_defs().is_empty() || self.direct.looking {
            return;
        }
        if !all {
            if let Some(m) = direct::read(&dir, built) {
                self.direct.map = Some(m);
                return cx.notify();
            }
        }
        self.direct.looking = true;
        self.direct.error = None;
        self.direct.run += 1;
        let run = self.direct.run;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { direct::run(&python, &dir, all) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if this.direct.run != run {
                    return; // another model or another build meanwhile
                }
                this.direct.looking = false;
                match r {
                    Ok(m) => this.direct.map = Some(m),
                    Err(e) => this.direct.error = Some(e),
                }
                this.direct_sync(cx);
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    /// Answers of the viewer. `false`: not one of this module.
    pub(super) fn direct_op(&mut self, msg: &Value, cx: &mut Context<Self>) -> bool {
        match msg["op"].as_str().unwrap_or("") {
            "handle_set" => {
                let name = msg["param"].as_str().unwrap_or("").to_string();
                if let Some(v) = msg["value"].as_f64() {
                    self.params_reload();
                    self.params_commit(&name, Some(soma_core::params::ParamValue::Number(v)), cx);
                }
            }
            "pin_add" => {
                let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
                    return true;
                };
                let kept = serde_json::from_value::<Pin>(msg["pin"].clone())
                    .map_err(|e| e.to_string())
                    .and_then(|p| direct::add_pin(&dir, p));
                match kept {
                    Ok(p) => {
                        self.pin_to_agent(&p, cx);
                        self.direct.pins.push(p);
                        self.direct_sync(cx);
                    }
                    Err(e) => self.say(e, cx),
                }
            }
            "pin_send" => {
                let id = msg["id"].as_u64();
                if let Some(p) = self.direct.pins.iter().find(|p| Some(p.id) == id).cloned() {
                    self.pin_to_agent(&p, cx);
                }
            }
            "pin_done" => {
                let (Some(dir), Some(id)) = (self.direct.dir.clone(), msg["id"].as_u64()) else {
                    return true;
                };
                match direct::remove_pin(&dir, id) {
                    Ok(p) => {
                        self.direct.pins = p;
                        self.direct_sync(cx);
                    }
                    Err(e) => self.say(e, cx),
                }
            }
            _ => return false,
        }
        cx.notify();
        true
    }

    fn pin_to_agent(&mut self, p: &Pin, cx: &mut Context<Self>) {
        self.params_to_agent(direct::pin_note(p), cx);
    }

    // ---- the sizes on the selection card ----------------------------------------------------------------------------

    pub(super) fn direct_card(
        &mut self,
        part: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> Option<gpui::Div> {
        if self.viewer_shows_other() || self.direct.part.as_deref() != Some(part) {
            return None;
        }
        let col = div().flex().flex_col().gap(px(4.));
        let line = |t: String, color: u32| div().text_size(px(11.5)).text_color(c(color)).child(t);
        if self.direct.looking {
            return Some(col.child(line(
                crate::i18n::tr("Looking for the sizes of this part ...").to_string(),
                TX3,
            )));
        }
        if let Some(e) = &self.direct.error {
            return Some(col.child(line(
                crate::tf!("The sizes of this part could not be found: {}", e),
                ERR,
            )));
        }
        let map = self.direct.map.clone()?;
        self.params_reload();
        let defs = self.params_defs();
        let sizes: Vec<ParamDef> = map.sizes(part, &defs).into_iter().cloned().collect();
        let ask = (!map.complete).then(|| {
            div()
                .flex()
                .items_center()
                .gap(px(8.))
                .child(
                    line(
                        crate::tf!(
                            "This model builds slowly: finding all sizes takes about {} s.",
                            format!("{:.0}", map.run * f64::from(map.runs))
                        ),
                        TX3,
                    )
                    .flex_1(),
                )
                .child(
                    Button::new("direct-all")
                        .small()
                        .outline()
                        .label(crate::i18n::tr("Find sizes"))
                        .on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| this.direct_look(true, cx)),
                        ),
                )
        });
        if sizes.is_empty() {
            return ask.map(|a| col.child(a));
        }
        // a field can only stand in one place: with the panel open the card shows the values
        let panel = self.side == Some(shell::Side::Params);
        let mut col = col;
        for (i, p) in sizes.iter().take(ON_CARD).enumerate() {
            let user = self.params_user_value(p);
            let v = self.params_current(p);
            let bad = outside(p, &v);
            let control: AnyElement = if panel {
                div()
                    .text_size(px(12.))
                    .text_color(c(TX))
                    .child(shown_value(p, &v))
                    .into_any_element()
            } else {
                self.params_sync_input(p, window, cx);
                self.params_control(p, &v, 1000 + i, user.is_some(), bad, cx)
                    .into_any_element()
            };
            col = col.child(
                div()
                    .h(px(30.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .overflow_hidden()
                            .whitespace_nowrap()
                            .text_ellipsis()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(p.label.clone()),
                    )
                    .child(control),
            );
            if !panel && self.params.choice_open.as_deref() == Some(p.name.as_str()) {
                col = col.child(self.params_choices(p, &v, cx));
            }
        }
        if !panel {
            let more = sizes.len().saturating_sub(ON_CARD);
            let text = if more > 0 {
                crate::tf!("{} more in Parameters", more)
            } else {
                crate::i18n::tr("All parameters").to_string()
            };
            col = col.child(
                div()
                    .id("direct-more")
                    .py(px(2.))
                    .text_size(px(11.5))
                    .text_color(c(ACC_TX))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S2)))
                    .child(text)
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.side = Some(shell::Side::Params);
                        cx.notify();
                    })),
            );
        }
        Some(col.children(ask))
    }

    // ---- development self test (SOMA_SELFTEST_UI=direct) --------------------------------------------------------------

    /// Picks the part, pulls its length by 10 mm with real pointer events, then draws a circle and sends a pin.
    fn direct_selftest(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        let step = self.direct.selftest;
        if step > 8 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("direct") {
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
                let _ = writeln!(f, "direct: {t}");
            }
        };
        let param = std::env::var("SOMA_SELFTEST_PARAM").unwrap_or_else(|_| "LENGTH".into());
        let settled = self.direct.ticks % 15 == 0;
        let value = |this: &Self| {
            this.params_defs()
                .iter()
                .find(|d| d.name == param)
                .map(|d| d.value.clone())
        };
        let ready = self
            .direct
            .sent_handles
            .as_ref()
            .and_then(Value::as_array)
            .is_some_and(|a| a.iter().any(|h| h["param"] == param.as_str()));
        match step {
            0 if !self.building && !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                note(format!(
                    "model {:?}",
                    std::fs::copy(from, dir.join("model.py"))
                ));
                self.direct.selftest = 1;
            }
            1 if settled && self.parts.first().is_some_and(|p| p.0 == "Box") => {
                self.direct_send(cx, json!({"type": "fit"}));
                self.direct_send(cx, json!({"type": "panels_demo", "what": "pick"}));
                self.direct.selftest = 2;
            }
            2 if settled && ready => {
                note(format!(
                    "handles {}, {param} = {:?}",
                    self.direct
                        .sent_handles
                        .as_ref()
                        .map_or(0, |h| h.as_array().map_or(0, Vec::len)),
                    value(self)
                ));
                self.direct.selftest = 3;
                if std::env::var_os("SOMA_SELFTEST_HOLD").is_some() {
                    self.direct.selftest = 9; // for a picture of the handles
                }
            }
            3 if settled => {
                self.direct_send(
                    cx,
                    json!({"type": "direct", "op": "drag", "param": param, "by": 10}),
                );
                self.direct.selftest = 4;
            }
            4 if settled && !self.building && ready => {
                self.params_reload();
                let file = std::fs::read_to_string(dir.join("parameters.json"));
                note(format!("after pulling 10 mm: {:?}", value(self)));
                note(format!("file: {:?}", file.map(|t| t.replace('\n', " "))));
                self.direct.selftest = 5;
            }
            5 if settled => {
                self.direct_send(
                    cx,
                    json!({"type": "direct", "op": "circle", "at": [0, -20, 0], "text": "Round this side more"}),
                );
                self.direct.selftest = 6;
            }
            6 if !self.direct.pins.is_empty() => {
                note(format!("pin: {}", direct::pin_note(&self.direct.pins[0])));
                self.direct_send(cx, json!({"type": "direct", "op": "open", "id": 1}));
                self.direct.selftest = 9;
            }
            _ => {}
        }
    }
}
