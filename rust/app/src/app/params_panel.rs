//! The Parameters panel (side panel "Parameters"), after `app/src/renderer/params.ts` and design 2, image 6: the values the
//! agent released with `param()`, grouped as in the code. Changing one writes the person's value to `parameters.json` and
//! builds; the agent's value stays in the code, so a reset only removes the entry. Values outside the range the agent set
//! are reported and built anyway (E28): only what does not fit the type is refused.
//!
//! Child module of `app` so it can use `SomaApp`'s private state. The logic (reading the build's list, checking,
//! evaluating "20 - 2.5" or "1.5 in", writing the file) is in `soma_core::params` and `soma_core::units`, with tests;
//! this file only draws and wires.

use super::shell::CodeView;
use super::*;
use crate::icons::icon;
use crate::theme::{
    ACC, ACC_TX, ERR, LINE, LINE2, S1, S2, S3, TERM, TX, TX2, TX3, WARN, acc_line, acc_tint, c, ca,
};
use gpui::{ElementId, Focusable as _, FontWeight};
use gpui_component::input::Position;
use gpui_component::slider::{Slider, SliderEvent, SliderState};
use soma_core::params::{
    ParamDef, ParamKind, ParamTracker, ParamValue, nudge, num_text, outside, param_note,
    parse_number_input, range_short, range_text, read_user_params, reset_all_params, set_params,
    shown_value, slider_round, slider_step, usable,
};
use std::collections::{HashMap, HashSet};
use std::time::{Duration, Instant, SystemTime};

/// Arrow keys, the stepper and the slider are gathered for this long before they build (not every press starts a build).
const COMMIT_DELAY: Duration = Duration::from_millis(450);

/// The last change: when the build after it fails, the panel offers the value before it (`None`: the value from the code).
struct Last {
    name: String,
    before: Option<ParamValue>,
    after: Option<ParamValue>,
}

/// A value on its way: shown in the field, built when `COMMIT_DELAY` has passed without another one.
struct Pending {
    name: String,
    value: ParamValue,
    at: Instant,
}

/// What the panel keeps between frames. Reading the build and the file happens when one of them changed on disk.
#[derive(Default)]
pub struct ParamsUi {
    dir: Option<PathBuf>,
    seen: (Option<SystemTime>, Option<SystemTime>),
    loaded: bool,
    tracker: ParamTracker,
    /// The values of the person in `parameters.json` (also those that match no parameter).
    values: Vec<(String, ParamValue)>,
    /// The file is there but unreadable: nothing is written then (never overwrite silently).
    file_error: Option<String>,
    open: Option<String>,
    pub(super) choice_open: Option<String>,
    collapsed: HashSet<String>,
    info: bool,
    inputs: HashMap<String, Entity<InputState>>,
    slider: Option<(String, Entity<SliderState>)>,
    pending: Option<Pending>,
    last: Option<Last>,
    /// A change came while a build ran: build again when it is over.
    rebuild_queued: bool,
    /// Step of the development self test (`SOMA_SELFTEST_PARAMS`).
    selftest: u8,
}

fn mtime(p: &std::path::Path) -> Option<SystemTime> {
    std::fs::metadata(p).and_then(|m| m.modified()).ok()
}

/// A button of the panel (`.btn.sm`): `accent` for the main action.
fn chip(
    id: impl Into<ElementId>,
    name: &str,
    label: &str,
    accent: bool,
) -> gpui::Stateful<gpui::Div> {
    div()
        .id(id)
        .h(px(26.))
        .px(px(10.))
        .flex()
        .items_center()
        .gap(px(6.))
        .rounded(px(6.))
        .border_1()
        .text_size(px(12.))
        .cursor_pointer()
        .whitespace_nowrap()
        .when(accent, |d| {
            d.border_color(acc_line())
                .bg(acc_tint())
                .text_color(c(ACC_TX))
        })
        .when(!accent, |d| {
            d.border_color(c(LINE2))
                .bg(c(S2))
                .text_color(c(TX))
                .hover(|d| d.bg(c(S3)))
        })
        .child(icon(name, 14.))
        .child(label.to_string())
}

/// A small icon button without a frame (`.ibtn.s`).
fn ghost(
    id: impl Into<ElementId>,
    name: &str,
    size: f32,
    box_px: f32,
) -> gpui::Stateful<gpui::Div> {
    div()
        .id(id)
        .size(px(box_px))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(5.))
        .cursor_pointer()
        .text_color(c(TX3))
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .child(icon(name, size))
}

impl SomaApp {
    // ---- State ------------------------------------------------------------------------------------------------------

    /// Takes in what changed on disk: the list of the last build, the values of the person.
    pub(super) fn params_reload(&mut self) {
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            self.params = ParamsUi::default();
            return;
        };
        if self.params.dir.as_ref() != Some(&dir) {
            self.params = ParamsUi::default();
            self.params.dir = Some(dir.clone());
        }
        let key = (
            mtime(&dir.join(".soma/build.json")),
            mtime(&dir.join(soma_core::params::PARAMS_FILE)),
        );
        if self.params.loaded && self.params.seen == key {
            return;
        }
        self.params.seen = key;
        self.params.loaded = true;
        if let Some(b) = soma_core::build::read_last_build(&dir) {
            self.params.tracker.observe(&b);
        }
        let u = read_user_params(&dir);
        self.params.values = u.values;
        self.params.file_error = u.error;
    }

    pub(super) fn params_defs(&self) -> Vec<ParamDef> {
        self.params.tracker.params.clone().unwrap_or_default()
    }

    fn params_def(&self, name: &str) -> Option<ParamDef> {
        self.params
            .tracker
            .params
            .as_ref()?
            .iter()
            .find(|p| p.name == name)
            .cloned()
    }

    /// The value of the person if it fits the parameter (a value in the file that does not is ignored, as `soma build` does).
    pub(super) fn params_user_value(&self, p: &ParamDef) -> Option<ParamValue> {
        self.params
            .values
            .iter()
            .find(|(k, _)| k == &p.name)
            .map(|(_, v)| v.clone())
            .filter(|v| usable(p, v))
    }

    pub(super) fn params_current(&self, p: &ParamDef) -> ParamValue {
        self.params_user_value(p)
            .unwrap_or_else(|| p.default.clone())
    }

    /// What a field shows for the value: the number with a point and no thousands separator, so it reads back the same.
    fn params_field_text(&self, p: &ParamDef) -> String {
        match self.params_current(p) {
            ParamValue::Number(n) => num_text(n),
            ParamValue::Text(s) => s,
            ParamValue::Bool(b) => b.to_string(),
        }
    }

    // ---- Changing values ----------------------------------------------------------------------------------------------

    fn params_request_build(&mut self, cx: &mut Context<Self>) {
        if self.building {
            self.params.rebuild_queued = true;
        } else {
            self.build(cx);
        }
    }

    /// Writes (checks first, then writes) and builds, also without auto build: the person asked for the result.
    fn params_write(
        &mut self,
        changes: Vec<(String, Option<ParamValue>)>,
        last: Option<Last>,
        cx: &mut Context<Self>,
    ) {
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        if let Some(e) = &self.params.file_error {
            // the file is unreadable: set_params would say so too, this keeps the sentence short
            let e = crate::tf!("{} Nothing was changed.", e);
            return self.say(e, cx);
        }
        match set_params(&dir, &self.params_defs(), &changes) {
            Err(e) => self.say(e, cx),
            Ok(()) => {
                if last.is_some() {
                    self.params.last = last;
                }
                self.params.loaded = false;
                self.params_reload();
                self.params_request_build(cx);
            }
        }
        cx.notify();
    }

    /// Takes a value. Equal to the value in the code: the entry goes, and the parameter follows the code again.
    pub(super) fn params_commit(
        &mut self,
        name: &str,
        v: Option<ParamValue>,
        cx: &mut Context<Self>,
    ) {
        self.params.pending = None;
        let Some(p) = self.params_def(name) else {
            return;
        };
        let next = v.filter(|v| v != &p.default);
        let before = self.params_user_value(&p);
        let raw = self
            .params
            .values
            .iter()
            .find(|(k, _)| k == name)
            .map(|(_, v)| v.clone());
        if next == before && raw == before {
            return cx.notify();
        }
        let last = Last {
            name: name.to_string(),
            before,
            after: next.clone(),
        };
        self.params_write(vec![(name.to_string(), next)], Some(last), cx);
    }

    fn params_reset_all(&mut self, cx: &mut Context<Self>) {
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        match reset_all_params(&dir, &self.params_defs()) {
            Err(e) => self.say(e, cx),
            Ok(()) => {
                self.params.last = None;
                self.params.loaded = false;
                self.params_reload();
                self.params_request_build(cx);
                self.say(
                    crate::i18n::tr("All parameters are back at the values from the code."),
                    cx,
                );
            }
        }
        cx.notify();
    }

    /// The text of a field taken as the value (Enter or leaving the field). Unreadable: say why, show the old value.
    fn params_apply(&mut self, name: &str, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(p), Some(input)) = (self.params_def(name), self.params.inputs.get(name).cloned())
        else {
            return;
        };
        let text = input.read(cx).value().to_string();
        let shown = self.params_field_text(&p);
        if text.trim() == shown {
            return;
        }
        let v = if p.is_number() {
            match parse_number_input(&p, &text) {
                Ok(v) => v,
                Err(e) => {
                    input.update(cx, |s, cx| s.set_value(shown, window, cx));
                    return self.say(e, cx);
                }
            }
        } else {
            ParamValue::Text(text)
        };
        self.params_commit(name, Some(v), cx);
    }

    /// Escape in a field: the value as it is.
    fn params_revert(&mut self, name: &str, window: &mut Window, cx: &mut Context<Self>) {
        if let (Some(p), Some(input)) =
            (self.params_def(name), self.params.inputs.get(name).cloned())
        {
            let shown = self.params_field_text(&p);
            input.update(cx, |s, cx| s.set_value(shown, window, cx));
        }
        self.params.pending = None;
        window.focus(&self.root_focus);
    }

    /// Arrow keys and the stepper: the field shows the new value at once, the build follows after a short pause.
    fn params_nudge(&mut self, name: &str, dir: i32, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(p), Some(input)) = (self.params_def(name), self.params.inputs.get(name).cloned())
        else {
            return;
        };
        let text = input.read(cx).value().to_string();
        let cur = match parse_number_input(&p, &text) {
            Ok(ParamValue::Number(n)) => n,
            Ok(_) => return,
            Err(e) => return self.say(e, cx),
        };
        let next = nudge(&p, cur, dir);
        input.update(cx, |s, cx| s.set_value(num_text(next), window, cx));
        self.params.pending = Some(Pending {
            name: name.to_string(),
            value: ParamValue::Number(next),
            at: Instant::now(),
        });
        cx.notify();
    }

    fn params_slider_moved(
        &mut self,
        name: &str,
        v: f64,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let Some(p) = self.params_def(name) else {
            return;
        };
        let (Some(min), Some(max)) = (p.min, p.max) else {
            return;
        };
        let n = slider_round(&p, slider_step(&p, min, max), v);
        if let Some(input) = self.params.inputs.get(name).cloned() {
            input.update(cx, |s, cx| s.set_value(num_text(n), window, cx));
        }
        self.params.pending = Some(Pending {
            name: name.to_string(),
            value: ParamValue::Number(n),
            at: Instant::now(),
        });
        cx.notify();
    }

    /// Every 100 ms (from `poll_sources`): builds the value that has waited long enough, and a queued build when the
    /// running one is over.
    pub(super) fn params_tick(&mut self, cx: &mut Context<Self>) {
        if self.selftest_log.is_some() && std::env::var_os("SOMA_SELFTEST_PARAMS").is_some() {
            self.params_selftest(cx);
        }
        if self
            .params
            .pending
            .as_ref()
            .is_some_and(|p| p.at.elapsed() >= COMMIT_DELAY)
        {
            if let Some(p) = self.params.pending.take() {
                self.params_commit(&p.name, Some(p.value), cx);
            }
        }
        if self.params.rebuild_queued && !self.building {
            self.params.rebuild_queued = false;
            self.build(cx);
        }
    }

    /// Development self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_PARAMS=1`, with `SOMA_SELFTEST_SECS` long enough for two
    /// builds): the new model's panel lists the template's parameters, a change is written and built, a reset takes it
    /// back. Logged as "Params: ..." lines; nothing here draws, it drives the same functions the panel's controls call.
    fn params_selftest(&mut self, cx: &mut Context<Self>) {
        use std::io::Write as _;
        let log = |app: &Self, text: String| {
            if let Some(path) = &app.selftest_log {
                if let Ok(mut f) = std::fs::OpenOptions::new().append(true).open(path) {
                    let _ = writeln!(f, "Params: {text}");
                }
            }
        };
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        if self.building || self.params.rebuild_queued {
            return;
        }
        self.side = Some(super::shell::Side::Params);
        self.params.loaded = false;
        self.params_reload();
        let find = |app: &Self, n: &str| app.params_def(n);
        match self.params.selftest {
            0 => {
                let Some(l) = find(self, "LENGTH") else {
                    return;
                };
                let n = self.params_defs().len();
                log(
                    self,
                    format!(
                        "listed {n}, LENGTH={} source_user={}",
                        shown_value(&l, &l.value),
                        l.user
                    ),
                );
                let bad = parse_number_input(&l, "abc").err().unwrap_or_default();
                log(self, format!("bad input: {bad}"));
                let calc = parse_number_input(&l, "2 in + 30");
                log(self, format!("calc: {calc:?}"));
                self.params_commit("LENGTH", Some(ParamValue::Number(80.0)), cx);
                self.params.selftest = 1;
            }
            1 => {
                let Some(l) = find(self, "LENGTH") else {
                    return;
                };
                let file = std::fs::read_to_string(dir.join("parameters.json")).unwrap_or_default();
                log(
                    self,
                    format!(
                        "after change LENGTH={} source_user={} file_has_80={} default={}",
                        shown_value(&l, &l.value),
                        l.user,
                        file.contains("\"LENGTH\": 80"),
                        shown_value(&l, &l.default)
                    ),
                );
                self.params_reset_all(cx);
                self.params.selftest = 2;
            }
            2 => {
                let Some(l) = find(self, "LENGTH") else {
                    return;
                };
                log(
                    self,
                    format!(
                        "after reset LENGTH={} source_user={} file_exists={}",
                        shown_value(&l, &l.value),
                        l.user,
                        dir.join("parameters.json").exists()
                    ),
                );
                self.params.selftest = 3;
            }
            _ => {}
        }
    }

    fn params_open_code(
        &mut self,
        file: &str,
        line: u64,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        self.open_file(file, window, cx);
        self.code_open = true;
        self.code_view = CodeView::Code;
        let at = Position::new(line.saturating_sub(1) as u32, 0);
        self.editor
            .update(cx, |s, cx| s.set_cursor_position(at, window, cx));
    }

    /// Text for the agent's input field (E11); the agent column opens so it can be seen.
    pub(super) fn params_to_agent(&mut self, text: String, cx: &mut Context<Self>) {
        self.pending_insert = Some(text);
        self.agent_open = true;
        cx.notify();
    }

    // ---- Fields ---------------------------------------------------------------------------------------------------------

    /// The field of a parameter, made when it is first needed. It shows the current value unless the person is typing in it.
    pub(super) fn params_sync_input(
        &mut self,
        p: &ParamDef,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let text = self.params_field_text(p);
        let input = match self.params.inputs.get(&p.name) {
            Some(i) => i.clone(),
            None => {
                let input = cx.new(|cx| InputState::new(window, cx));
                let name = p.name.clone();
                cx.subscribe_in(
                    &input,
                    window,
                    move |this, _, ev: &InputEvent, window, cx| {
                        match ev {
                            InputEvent::PressEnter { .. } => {
                                this.params_apply(&name, window, cx);
                                window.focus(&this.root_focus);
                            }
                            // leaving the field takes the value, as the field's change event does in the Electron app
                            InputEvent::Blur => this.params_apply(&name, window, cx),
                            _ => {}
                        }
                    },
                )
                .detach();
                self.params.inputs.insert(p.name.clone(), input.clone());
                input
            }
        };
        let focused = input.read(cx).focus_handle(cx).is_focused(window);
        if !focused && input.read(cx).value().as_ref() != text {
            input.update(cx, |s, cx| s.set_value(text, window, cx));
        }
    }

    /// The slider of the open parameter, when it has a range.
    fn params_sync_slider(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let open = self.params.open.clone().and_then(|n| self.params_def(&n));
        let Some(p) = open.filter(|p| p.is_number() && p.min < p.max) else {
            self.params.slider = None;
            return;
        };
        let (Some(min), Some(max)) = (p.min, p.max) else {
            return;
        };
        let v = match self.params_current(&p) {
            ParamValue::Number(n) => n.clamp(min, max),
            _ => min,
        } as f32;
        if let Some((name, st)) = &self.params.slider {
            if name == &p.name {
                // not while it is being dragged: the value in the field is ahead of the file then
                if self.params.pending.is_none() && st.read(cx).value().start() != v {
                    st.update(cx, |s, cx| s.set_value(v, window, cx));
                }
                return;
            }
        }
        let step = slider_step(&p, min, max) as f32;
        let st = cx.new(|_| {
            SliderState::new()
                .min(min as f32)
                .max(max as f32)
                .step(step)
                .default_value(v)
        });
        let name = p.name.clone();
        cx.subscribe_in(&st, window, move |this, _, ev: &SliderEvent, window, cx| {
            let SliderEvent::Change(val) = ev;
            this.params_slider_moved(&name, val.start() as f64, window, cx);
        })
        .detach();
        self.params.slider = Some((p.name.clone(), st));
    }

    // ---- Drawing ------------------------------------------------------------------------------------------------------

    pub(super) fn params_panel(
        &mut self,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        self.params_reload();
        let defs = self.params_defs();
        // fields of parameters that are gone are dropped
        self.params
            .inputs
            .retain(|k, _| defs.iter().any(|p| &p.name == k));
        for p in &defs {
            if matches!(p.kind, ParamKind::Number | ParamKind::Int | ParamKind::Text) {
                self.params_sync_input(p, window, cx);
            }
        }
        self.params_sync_slider(window, cx);

        let count = self
            .params
            .tracker
            .params
            .as_ref()
            .filter(|l| !l.is_empty())
            .map(|l| l.len().to_string())
            .unwrap_or_default();
        let header = div()
            .h(px(40.))
            .flex_none()
            .flex()
            .items_center()
            .gap(px(4.))
            .pl(px(14.))
            .pr(px(6.))
            .border_b_1()
            .border_color(c(LINE))
            .bg(c(S1))
            .child(
                div()
                    .font_weight(FontWeight::SEMIBOLD)
                    .child(crate::i18n::tr("Parameters")),
            )
            .child(
                div()
                    .ml(px(6.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(count),
            )
            .child(div().flex_1())
            .child(
                ghost("pm-info", "info", 15., 26.)
                    .when(self.params.info, |d| d.text_color(c(ACC_TX)))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.params.info = !this.params.info;
                        cx.notify();
                    })),
            )
            .child(ghost("pm-close", "x", 15., 26.).on_click(cx.listener(
                |this, _: &ClickEvent, _, cx| {
                    this.side = None;
                    cx.notify();
                },
            )));

        let mut list = div()
            .id("pm-list")
            .flex_1()
            .overflow_y_scroll()
            .pt(px(2.))
            .pb(px(10.))
            .flex()
            .flex_col();
        if self.params.info {
            list = list.child(Self::params_note(
                crate::i18n::tr("Parameters are values of the model you can change here. The agent creates them in the code with param() and decides which ones. Your values are kept in parameters.json and take the place of the values in the code. Resetting brings back the agent’s value."),
            ));
        }
        if self.model.is_none() {
            list = list.child(Self::params_hint(crate::i18n::tr(
                "Open a model to see its parameters.",
            )));
        }
        if let Some(e) = self.params.file_error.clone() {
            list = list.child(Self::params_warn(e));
        }
        match &self.params.tracker.params {
            None if self.model.is_some() => {
                list = list.child(Self::params_hint(if self.building {
                    crate::i18n::tr("The parameters appear after the build …")
                } else {
                    crate::i18n::tr("The parameters appear after the first successful build.")
                }));
            }
            Some(l) if l.is_empty() => list = list.child(self.params_empty(cx)),
            _ => {}
        }
        if !defs.is_empty() {
            if self.params.tracker.stale {
                list = list.child(Self::params_note(
                    crate::i18n::tr("The last build failed before it reached the parameters. The list is from an earlier build."),
                ));
            }
            if let Some(f) = self.params_failed(&defs, cx) {
                list = list.child(f);
            }
            // Without a group first and without a heading, then the groups in the order of the code
            let mut groups: Vec<(String, Vec<&ParamDef>)> = vec![(String::new(), Vec::new())];
            for p in &defs {
                let g = p.group.clone().unwrap_or_default();
                match groups.iter_mut().find(|(k, _)| k == &g) {
                    Some((_, items)) => items.push(p),
                    None => groups.push((g, vec![p])),
                }
            }
            let mut idx = 0;
            for (gi, (g, items)) in groups.into_iter().enumerate() {
                if items.is_empty() {
                    continue;
                }
                if !g.is_empty() {
                    let closed = self.params.collapsed.contains(&g);
                    let changed = items
                        .iter()
                        .filter(|p| self.params.values.iter().any(|(k, _)| k == &p.name))
                        .count();
                    let key = g.clone();
                    list = list.child(
                        div()
                            .id(("pm-group", gi))
                            .flex()
                            .items_center()
                            .gap(px(6.))
                            .w_full()
                            .pt(px(12.))
                            .pb(px(4.))
                            .pl(px(10.))
                            .pr(px(14.))
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .cursor_pointer()
                            .hover(|d| d.text_color(c(TX2)))
                            .child(icon(if closed { "right" } else { "down" }, 12.))
                            .child(g.to_uppercase())
                            .when(closed, |d| {
                                d.child(div().text_size(px(11.5)).child(format!(
                                    "· {}{}",
                                    items.len(),
                                    if changed > 0 {
                                        crate::tf!(", {} changed", changed)
                                    } else {
                                        String::new()
                                    }
                                )))
                            })
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                if !this.params.collapsed.remove(&key) {
                                    this.params.collapsed.insert(key.clone());
                                }
                                cx.notify();
                            })),
                    );
                    if closed {
                        continue;
                    }
                }
                for p in items {
                    list = list.child(self.params_row(p, idx, cx));
                    idx += 1;
                }
            }
        }
        // Values without a parameter, also when the model has none (anymore). Not from an earlier list: it does not know the
        // new parameters of the failed build
        if self.params.tracker.params.is_some() && !self.params.tracker.stale {
            let orphans: Vec<_> = self
                .params
                .values
                .iter()
                .filter(|(k, _)| !defs.iter().any(|p| &p.name == k))
                .cloned()
                .collect();
            if !orphans.is_empty() {
                list = list.child(self.params_orphans(orphans, cx));
            }
        }

        let n = if self.params.tracker.params.is_some() {
            self.params.values.len()
        } else {
            0
        };
        let mut panel = div()
            .size_full()
            .flex()
            .flex_col()
            .child(header)
            .child(list);
        if n > 0 {
            panel =
                panel.child(
                    div()
                        .flex_none()
                        .flex()
                        .items_center()
                        .gap(px(8.))
                        .py(px(8.))
                        .pl(px(14.))
                        .pr(px(10.))
                        .border_t_1()
                        .border_color(c(LINE))
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(div().size(px(7.)).rounded_full().bg(c(ACC)))
                        .child(div().child(crate::tf!("{} changed", n)))
                        .child(div().flex_1())
                        .child(
                            chip("pm-reset-all", "reset", crate::i18n::tr("Reset all"), false)
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.params_reset_all(cx)
                                })),
                        ),
                );
        }
        panel.into_any_element()
    }

    fn params_note(text: &str) -> gpui::Div {
        div()
            .px(px(14.))
            .py(px(6.))
            .text_size(px(12.))
            .text_color(c(TX3))
            .child(text.to_string())
    }

    fn params_hint(text: &str) -> gpui::Div {
        div()
            .px(px(14.))
            .py(px(8.))
            .text_color(c(TX3))
            .child(text.to_string())
    }

    fn params_warn(text: String) -> gpui::Div {
        div()
            .flex()
            .gap(px(8.))
            .items_start()
            .mx(px(10.))
            .mt(px(8.))
            .mb(px(2.))
            .px(px(10.))
            .py(px(8.))
            .rounded(px(7.))
            .bg(ca(WARN, 0.1))
            .text_color(c(WARN))
            .text_size(px(12.))
            .child(div().mt(px(1.)).child(icon("alert", 14.)))
            .child(div().flex_1().child(text))
    }

    /// The empty state (design 2, image 7): what parameters are and how to get some.
    fn params_empty(&self, cx: &mut Context<Self>) -> gpui::Div {
        div()
            .mx(px(10.))
            .my(px(12.))
            .p(px(16.))
            .border_1()
            .border_color(c(LINE))
            .rounded(px(10.))
            .bg(c(S2))
            .flex()
            .flex_col()
            .gap(px(10.))
            .child(div().text_color(c(TX3)).child(icon("sliders", 22.)))
            .child(
                div()
                    .font_weight(FontWeight::SEMIBOLD)
                    .child(crate::i18n::tr("This model has no parameters yet")),
            )
            .child(
                div().text_size(px(12.)).text_color(c(TX2)).child(
                    crate::i18n::tr("Parameters are values of the model you can change here, such as a size, a count or an angle. The agent decides which ones, for example when you ask: “Make bore and stroke adjustable”."),
                ),
            )
            .child(
                div().child(
                    chip("pm-ask", "send", crate::i18n::tr("Ask the agent"), true).on_click(cx.listener(
                        |this, _: &ClickEvent, _, cx| {
                            this.params_to_agent(
                                crate::i18n::tr("Make the main dimensions of the model adjustable with param(), so I can change them in the Parameters panel. ").into(),
                                cx,
                            )
                        },
                    )),
                ),
            )
    }

    /// The build after the last change failed: offer the value before it (never taken back on its own, E28).
    fn params_failed(&self, defs: &[ParamDef], cx: &mut Context<Self>) -> Option<gpui::Div> {
        let l = self.params.last.as_ref()?;
        if !self.build_failed || self.building {
            return None;
        }
        let p = defs.iter().find(|x| x.name == l.name)?.clone();
        let after = l.after.clone().unwrap_or_else(|| p.default.clone());
        let before = l.before.clone();
        let back_to = shown_value(&p, before.as_ref().unwrap_or(&p.default));
        let note = format!(
            "{}The build fails with this value. ",
            param_note(&p, &after, l.after.is_some())
        );
        let name = p.name.clone();
        Some(
            div()
                .mx(px(10.))
                .mt(px(8.))
                .mb(px(4.))
                .p(px(10.))
                .border_1()
                .border_color(ca(ERR, 0.45))
                .rounded(px(8.))
                .bg(ca(ERR, 0.12))
                .child(
                    div()
                        .flex()
                        .gap(px(8.))
                        .items_start()
                        .text_color(c(0xffb8b3))
                        .text_size(px(12.5))
                        .child(div().mt(px(1.)).child(icon("alert", 15.)))
                        .child(div().flex_1().child(crate::tf!(
                            "The build failed after {} was set to {}.",
                            p.label,
                            shown_value(&p, &after)
                        ))),
                )
                .child(
                    div()
                        .flex()
                        .flex_wrap()
                        .gap(px(8.))
                        .mt(px(8.))
                        .child(
                            chip("pm-back", "undo", &crate::tf!("Back to {}", back_to), false)
                                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                    this.params_commit(&name, before.clone(), cx)
                                })),
                        )
                        .child(
                            chip(
                                "pm-fail-send",
                                "send",
                                crate::i18n::tr("Send to agent"),
                                true,
                            )
                            .on_click(cx.listener(
                                move |this, _: &ClickEvent, _, cx| {
                                    this.params_to_agent(note.clone(), cx)
                                },
                            )),
                        ),
                ),
        )
    }

    fn params_orphans(
        &self,
        entries: Vec<(String, ParamValue)>,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let mut box_ = div()
            .mt(px(6.))
            .flex()
            .flex_col()
            .child(
                div()
                    .pt(px(12.))
                    .pb(px(4.))
                    .px(px(14.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("NOT IN THE MODEL ANYMORE")),
            )
            .child(Self::params_note(
                crate::i18n::tr("You set these values, but the code has no parameter with this name (anymore). They are not used."),
            ));
        for (i, (name, v)) in entries.into_iter().enumerate() {
            let shown = match &v {
                ParamValue::Text(s) => format!("“{s}”"),
                ParamValue::Number(n) => num_text(*n),
                ParamValue::Bool(b) => b.to_string(),
            };
            let key = name.clone();
            box_ = box_.child(
                div()
                    .mx(px(6.))
                    .min_h(px(32.))
                    .pl(px(14.))
                    .pr(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_size(px(12.))
                    .child(div().font_family("IBM Plex Mono").child(name))
                    .child(div().text_color(c(TX3)).child(shown))
                    .child(div().flex_1())
                    .child(
                        chip(("pm-orphan", i), "x", crate::i18n::tr("Remove"), false).on_click(
                            cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.params_write(vec![(key.clone(), None)], None, cx)
                            }),
                        ),
                    ),
            );
        }
        box_
    }

    /// One parameter: marker for a changed value, label with the name in the code and the range, the control, reset.
    fn params_row(
        &mut self,
        p: &ParamDef,
        idx: usize,
        cx: &mut Context<Self>,
    ) -> gpui::Stateful<gpui::Div> {
        let raw = self
            .params
            .values
            .iter()
            .find(|(k, _)| k == &p.name)
            .map(|(_, v)| v.clone());
        let user = self.params_user_value(p);
        let v = user.clone().unwrap_or_else(|| p.default.clone());
        let changed = raw.is_some();
        let bad = raw.is_some() && user.is_none();
        let out = outside(p, &v);
        let open = self.params.open.as_deref() == Some(p.name.as_str());
        let range = range_short(p);
        let name = p.name.clone();

        let label = div()
            .id(("pm-label", idx))
            .flex_1()
            .min_w_0()
            .h_full()
            .flex()
            .flex_col()
            .justify_center()
            .gap(px(1.))
            .overflow_hidden()
            .whitespace_nowrap()
            .cursor_pointer()
            .child(
                div()
                    .overflow_hidden()
                    .text_ellipsis()
                    .child(p.label.clone()),
            )
            .child(
                div()
                    .flex()
                    .gap(px(7.))
                    .overflow_hidden()
                    .text_size(px(10.5))
                    .font_family("IBM Plex Mono")
                    .text_color(c(TX3))
                    .child(
                        div()
                            .overflow_hidden()
                            .text_ellipsis()
                            .child(p.name.clone()),
                    )
                    .when(!range.is_empty(), |d| {
                        d.child(
                            div()
                                .flex_none()
                                .text_color(if out || bad { c(0xffb8b3) } else { c(TX2) })
                                .child(range.clone()),
                        )
                    }),
            )
            .on_click(cx.listener({
                let name = name.clone();
                move |this, _: &ClickEvent, _, cx| {
                    this.params.choice_open = None;
                    this.params.open = if this.params.open.as_deref() == Some(name.as_str()) {
                        None
                    } else {
                        Some(name.clone())
                    };
                    cx.notify();
                }
            }));

        let reset = ghost(("pm-reset", idx), "reset", 13., 22.)
            .when(!changed, |d| d.opacity(0.))
            .when(changed, |d| {
                d.on_click(cx.listener({
                    let name = name.clone();
                    move |this, _: &ClickEvent, _, cx| this.params_commit(&name, None, cx)
                }))
            });
        let control = self.params_control(p, &v, idx, changed, out || bad, cx);

        let mut row = div()
            .id(("pm-row", idx))
            .relative()
            .mx(px(6.))
            .rounded(px(7.))
            .border_1()
            .border_color(gpui::transparent_black())
            .when(open, |d| d.bg(c(S2)).border_color(c(LINE2)))
            .when(!open, |d| d.hover(|d| d.bg(c(S2))))
            .child(
                div()
                    .h(px(42.))
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .pl(px(14.))
                    .pr(px(2.))
                    .child(label)
                    .child(control)
                    .child(reset),
            );
        if changed {
            row = row.child(
                div()
                    .absolute()
                    .left(px(4.))
                    .top(px(18.))
                    .size(px(6.))
                    .rounded_full()
                    .bg(if out || bad { c(ERR) } else { c(ACC) }),
            );
        }
        if open {
            row = row.child(self.params_details(p, &v, changed, out, bad, cx));
        }
        if self.params.choice_open.as_deref() == Some(p.name.as_str()) {
            row = row.child(self.params_choices(p, &v, cx));
        }
        row
    }

    /// The value box: a number or text field with its unit, a switch, or the current choice.
    pub(super) fn params_control(
        &mut self,
        p: &ParamDef,
        v: &ParamValue,
        idx: usize,
        changed: bool,
        err: bool,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let name = p.name.clone();
        let border = if err {
            ca(ERR, 0.6)
        } else if changed {
            acc_line()
        } else {
            c(LINE2)
        };
        let tx = if err {
            c(0xffb8b3)
        } else if changed {
            c(ACC_TX)
        } else {
            c(TX)
        };
        let slot = div().flex_none().flex().items_center().justify_end();
        match p.kind {
            ParamKind::Bool => {
                let on = *v == ParamValue::Bool(true);
                slot.w(px(104.)).child(
                    div()
                        .id(("pm-switch", idx))
                        .relative()
                        .w(px(32.))
                        .h(px(18.))
                        .rounded(px(9.))
                        .border_1()
                        .border_color(if on { acc_line() } else { c(LINE2) })
                        .bg(if on { acc_tint() } else { c(S3) })
                        .cursor_pointer()
                        .child(
                            div()
                                .absolute()
                                .top(px(2.))
                                .left(px(if on { 16. } else { 2. }))
                                .size(px(12.))
                                .rounded_full()
                                .bg(if on { c(ACC) } else { c(TX2) }),
                        )
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            let now = this
                                .params_def(&name)
                                .map(|p| this.params_current(&p) == ParamValue::Bool(true))
                                .unwrap_or(false);
                            this.params_commit(&name, Some(ParamValue::Bool(!now)), cx)
                        })),
                )
            }
            ParamKind::Choice => slot.w(px(104.)).child(
                div()
                    .id(("pm-choice", idx))
                    .w_full()
                    .h(px(26.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(4.))
                    .rounded(px(5.))
                    .border_1()
                    .border_color(border)
                    .bg(c(TERM))
                    .text_color(tx)
                    .text_size(px(12.))
                    .cursor_pointer()
                    .child(
                        div()
                            .flex_1()
                            .overflow_hidden()
                            .text_ellipsis()
                            .whitespace_nowrap()
                            .child(shown_value(p, v)),
                    )
                    .child(div().text_color(c(TX3)).child(icon("down", 12.)))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.params.choice_open =
                            if this.params.choice_open.as_deref() == Some(name.as_str()) {
                                None
                            } else {
                                Some(name.clone())
                            };
                        cx.notify();
                    })),
            ),
            _ => {
                let Some(input) = self.params.inputs.get(&p.name).cloned() else {
                    return slot;
                };
                let is_int = p.kind == ParamKind::Int;
                let is_text = p.kind == ParamKind::Text;
                let stepper = |dir: i32, n: String, label: &'static str, cx: &mut Context<Self>| {
                    ghost(
                        (label, idx),
                        if dir > 0 { "plus" } else { "minus" },
                        12.,
                        22.,
                    )
                    .rounded(px(0.))
                    .on_click(cx.listener(
                        move |this, _: &ClickEvent, window, cx| {
                            this.params_nudge(&n, dir, window, cx)
                        },
                    ))
                };
                let key_name = p.name.clone();
                let mut b = div()
                    .id(("pm-field", idx))
                    .w(px(if is_text { 124. } else { 104. }))
                    .h(px(26.))
                    .flex()
                    .items_center()
                    .gap(px(2.))
                    .when(!is_int, |d| d.px(px(6.)))
                    .rounded(px(5.))
                    .border_1()
                    .border_color(border)
                    .bg(c(TERM))
                    .text_color(tx)
                    .text_size(px(12.))
                    .when(!is_text, |d| d.font_family("IBM Plex Mono"))
                    // Escape takes the old value back, the arrow keys step (when the field leaves them to us)
                    .on_key_down(cx.listener(move |this, ev: &KeyDownEvent, window, cx| {
                        match ev.keystroke.key.as_str() {
                            "escape" => this.params_revert(&key_name, window, cx),
                            "up" if !is_text => this.params_nudge(&key_name, 1, window, cx),
                            "down" if !is_text => this.params_nudge(&key_name, -1, window, cx),
                            _ => {}
                        }
                    }));
                if is_int {
                    b = b.child(stepper(-1, name.clone(), "pm-minus", cx));
                }
                b = b.child(
                    div().flex_1().min_w_0().h_full().child(
                        Input::new(&input)
                            .appearance(false)
                            .bordered(false)
                            .h_full(),
                    ),
                );
                if is_int {
                    b = b.child(stepper(1, name.clone(), "pm-plus", cx));
                }
                if let (true, Some(u)) = (p.is_number(), &p.unit) {
                    b = b.child(
                        div()
                            .flex_none()
                            .when(is_int, |d| d.pr(px(6.)))
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .child(u.clone()),
                    );
                }
                slot.child(b)
            }
        }
    }

    /// The options of a choice, under its row.
    pub(super) fn params_choices(
        &self,
        p: &ParamDef,
        v: &ParamValue,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let mut box_ = div().flex().flex_col().px(px(8.)).pb(px(8.));
        for (i, (value, label)) in p
            .options
            .clone()
            .unwrap_or_default()
            .into_iter()
            .enumerate()
        {
            let on = &value == v;
            let name = p.name.clone();
            box_ = box_.child(
                div()
                    .id(("pm-option", i))
                    .h(px(26.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .rounded(px(5.))
                    .cursor_pointer()
                    .text_size(px(12.))
                    .text_color(if on { c(ACC_TX) } else { c(TX) })
                    .when(on, |d| d.bg(acc_tint()))
                    .when(!on, |d| d.hover(|d| d.bg(c(S3))))
                    .child(label)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.params.choice_open = None;
                        this.params_commit(&name, Some(value.clone()), cx)
                    })),
            );
        }
        box_
    }

    /// Unfolded: slider, explanation, the value in the code, notes, the place in the code, "Send to agent".
    fn params_details(
        &self,
        p: &ParamDef,
        v: &ParamValue,
        changed: bool,
        out: bool,
        bad: bool,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let mut x = div()
            .pt(px(2.))
            .pb(px(12.))
            .pl(px(14.))
            .pr(px(12.))
            .flex()
            .flex_col()
            .gap(px(9.))
            .text_size(px(12.));
        if let (Some((name, st)), Some(min), Some(max)) = (&self.params.slider, p.min, p.max) {
            if name == &p.name {
                let mono = |t: String| {
                    div()
                        .text_size(px(11.))
                        .font_family("IBM Plex Mono")
                        .text_color(c(TX3))
                        .child(t)
                };
                x = x.child(
                    div()
                        .flex()
                        .items_center()
                        .gap(px(8.))
                        .child(mono(num_text(min)))
                        .child(div().flex_1().child(Slider::new(st)))
                        .child(mono(num_text(max))),
                );
            }
        }
        if let Some(h) = &p.help {
            x = x.child(div().text_color(c(TX2)).child(h.clone()));
        }
        let mut facts = vec![crate::tf!("Code: {}", shown_value(p, &p.default))];
        if p.is_number() && (p.min.is_some() || p.max.is_some()) {
            facts.push(crate::tf!("range {}", range_text(p)));
        }
        if let Some(s) = p.step {
            facts.push(crate::tf!("step {}", num_text(s)));
        }
        x = x.child(div().text_color(c(TX3)).child(facts.join(" · ")));
        if out {
            x = x.child(div().text_color(c(0xffb8b3)).child(crate::tf!("{} lies outside the range from the code. It is used anyway, the agent chose the range so the model works within it.", shown_value(p, v))));
        }
        if bad {
            let stored = self
                .params
                .values
                .iter()
                .find(|(k, _)| k == &p.name)
                .map(|(_, v)| serde_json::to_string(v).unwrap_or_default())
                .unwrap_or_default();
            x = x.child(div().text_color(c(0xffb8b3)).child(crate::tf!("parameters.json holds {}, which does not fit this parameter. The value from the code applies.", stored)));
        }
        let (file, line) = (p.file.clone(), p.line);
        let note = param_note(p, v, changed);
        let link = |id: &'static str, name: &str, text: String| {
            div()
                .id((id, p.line as usize))
                .flex()
                .items_center()
                .gap(px(6.))
                .text_color(c(TX2))
                .cursor_pointer()
                .hover(|d| d.text_color(c(TX)))
                .child(icon(name, 13.))
                .child(text)
        };
        x.child(
            div()
                .flex()
                .items_center()
                .gap(px(12.))
                .child(
                    link("pm-code", "code", crate::tf!("{}, line {}", p.file, p.line)).on_click(
                        cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.params_open_code(&file, line, window, cx)
                        }),
                    ),
                )
                .child(div().flex_1())
                .child(
                    link("pm-send", "send", crate::i18n::tr("Send to agent").into()).on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.params_to_agent(note.clone(), cx)
                        }),
                    ),
                ),
        )
    }
}
