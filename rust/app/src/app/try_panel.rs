//! "Try it" (ROADMAP-2.0 Stage 4): the panel that builds the scenes of the model, starts one in the 3D view and asks the agent for
//! better ones. Playing, pulling and the bar with the actions are in the viewer (`rust/viewer/src/tryit.ts`), the logic of the files
//! in `soma_core::scene` with tests.
//!
//! The scenes are built by themselves while the panel is open and the model or a scene file is newer than them.

use super::make_panel::{button, heading, small};
use super::*;
use crate::icons::icon;
use crate::theme::{ACC_TX, ERR, LINE2, S2, TX, TX2, TX3, WARN, acc_line, acc_tint, c};
use serde_json::{Value, json};
use soma_core::scene::{self, Scenes, Stamp};

#[derive(Default)]
pub struct TryUi {
    dir: Option<PathBuf>,
    scenes: Option<Scenes>,
    /// What the shown scenes (or the error) were made from. A different one now: build them again.
    made_of: Option<Stamp>,
    building: bool,
    error: Option<String>,
    /// The scene in the 3D view, and whether it is still loading.
    playing: Option<String>,
    loading: bool,
    /// Counts runs: an answer about another model or an older state is dropped.
    run: u64,
    ticks: u32,
    selftest: u8,
}

impl SomaApp {
    fn try_send(&self, cx: &mut Context<Self>, msg: Value) {
        self.ext_send(cx, viewer::ViewerMessage::Raw(msg));
    }

    fn try_stop(&mut self, cx: &mut Context<Self>) {
        if self.tryit.playing.take().is_some() {
            self.tryit.loading = false;
            self.try_send(cx, json!({"type": "try", "op": "stop"}));
            cx.notify();
        }
    }

    /// The viewer ended it: closed in the bar, a new build, or another tool took over.
    pub(super) fn try_ended(&mut self, cx: &mut Context<Self>) {
        self.tryit.playing = None;
        self.tryit.loading = false;
        cx.notify();
    }

    pub(super) fn try_state(&mut self, msg: &Value, cx: &mut Context<Self>) {
        match msg["state"].as_str() {
            Some("running") => self.tryit.loading = false,
            Some("error") => {
                self.tryit.playing = None;
                self.tryit.loading = false;
                self.tryit.error = msg["error"].as_str().map(String::from);
            }
            _ => {}
        }
        cx.notify();
    }

    fn try_start(&mut self, id: &str, cx: &mut Context<Self>) {
        if self.viewer.as_ref().is_some_and(|v| v.is_native()) {
            return self.say(
                crate::i18n::tr("Trying the model is not in this view. Start LazyCAD without SOMA_VIEWER=native to use it."),
                cx,
            );
        }
        if self.viewer_shows_other() {
            self.viewer_back_to_model(cx);
        }
        self.tryit.error = None;
        self.tryit.playing = Some(id.to_string());
        self.tryit.loading = true;
        let url = viewer::model_url(&scene::file(id));
        self.try_send(cx, json!({"type": "try", "op": "start", "url": url}));
        self.compact_tab = compact::TAB_MODEL; // a narrow window shows one thing at a time: the view
        cx.notify();
    }

    /// Ten times a second (with the viewer's events). A scene keeps playing while the panel is closed: its bar is in the view.
    pub(super) fn try_tick(&mut self, cx: &mut Context<Self>) {
        self.tryit.ticks = self.tryit.ticks.wrapping_add(1);
        if self.tryit.ticks % 5 == 0 && self.side == Some(shell::Side::Try) {
            self.try_sync(cx);
        }
        self.try_selftest(cx);
    }

    fn try_sync(&mut self, cx: &mut Context<Self>) {
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        if dir != self.tryit.dir {
            self.try_stop(cx);
            self.tryit = TryUi {
                dir: dir.clone(),
                run: self.tryit.run + 1,
                ticks: self.tryit.ticks,
                selftest: self.tryit.selftest,
                ..Default::default()
            };
        }
        let Some(dir) = dir else { return };
        if self.building || self.tryit.building {
            return;
        }
        let now = scene::stamp(&dir, soma_core::printing::declared(&dir).1);
        if self.tryit.made_of.as_ref() == Some(&now) {
            return;
        }
        self.tryit.made_of = Some(now.clone()); // tried: what fails is not tried twice a second
        if let Some(s) = scene::read(&dir, &now) {
            self.tryit.error = None;
            self.tryit.scenes = Some(s);
            return cx.notify();
        }
        self.tryit.run += 1;
        self.tryit.building = true;
        let run = self.tryit.run;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { scene::run(&python, &dir) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if this.tryit.run != run {
                    return;
                }
                this.tryit.building = false;
                match r {
                    Ok(s) => {
                        this.tryit.error = None;
                        this.tryit.scenes = Some(s);
                    }
                    Err(e) => {
                        this.tryit.scenes = None;
                        this.tryit.error = Some(e);
                    }
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    // ---- drawing ----------------------------------------------------------------------------------------------------

    pub(super) fn try_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div().flex().flex_col().gap(px(10.)).px(px(14.)).py(px(12.));
        if self.model.is_none() {
            col = col.child(small(crate::i18n::tr("Open a model first.")));
        } else {
            col = col.child(
                div()
                    .text_size(px(12.5))
                    .text_color(c(TX2))
                    .child(crate::i18n::tr("The model with weight and friction: push it, pull its parts, tilt the floor.")),
            );
            if let Some(e) = &self.tryit.error {
                col = col.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.clone()));
            }
            if self.tryit.building {
                col = col.child(small(crate::i18n::tr("Weighing the parts ...")));
            }
            if let Some(s) = self.tryit.scenes.clone() {
                col = self.try_list(col, &s, cx);
            }
            col = col.child(small(crate::i18n::tr(
                "An estimate: rigid parts, one friction for everything, no play in the joints. Test for real before anything depends on it.",
            )));
        }
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.side_header(crate::i18n::tr("Try it"), cx))
            .child(
                div()
                    .id("try-scroll")
                    .flex_1()
                    .overflow_y_scroll()
                    .child(col),
            )
            .into_any_element()
    }

    fn try_list(&self, mut col: gpui::Div, s: &Scenes, cx: &mut Context<Self>) -> gpui::Div {
        for (i, x) in s.scenes.iter().enumerate() {
            let on = self.tryit.playing.as_deref() == Some(x.id.as_str());
            let id = x.id.clone();
            let title = if x.default == Some(true) {
                crate::i18n::tr("As it is").to_string()
            } else {
                x.name.clone()
            };
            let what = if x.default == Some(true) {
                crate::i18n::tr("In one piece on the floor").to_string()
            } else {
                x.actions.join(", ")
            };
            let state = match (on, self.tryit.loading) {
                (true, true) => crate::i18n::tr("Loading ..."),
                (true, false) => crate::i18n::tr("Stop"),
                _ => crate::i18n::tr("Try it"),
            };
            col = col.child(
                div()
                    .id(("try-scene", i))
                    .flex()
                    .items_center()
                    .gap(px(9.))
                    .px(px(10.))
                    .py(px(8.))
                    .rounded(px(7.))
                    .border_1()
                    .cursor_pointer()
                    .when(on, |d| d.border_color(acc_line()).bg(acc_tint()))
                    .when(!on, |d| d.border_color(c(LINE2)).hover(|d| d.bg(c(S2))))
                    .child(
                        div()
                            .flex_none()
                            .text_color(c(if on { ACC_TX } else { TX2 }))
                            .child(icon(if on { "stop" } else { "play" }, 15.)),
                    )
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(div().text_size(px(12.5)).text_color(c(TX)).child(title))
                            .when(!what.is_empty(), |d| d.child(small(what))),
                    )
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(if on { ACC_TX } else { TX3 }))
                            .child(state),
                    )
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if this.tryit.playing.as_deref() == Some(id.as_str()) {
                            this.try_stop(cx)
                        } else {
                            this.try_start(&id, cx)
                        }
                    })),
            );
            for n in &x.notes {
                col = col.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(WARN))
                        .child(n.clone()),
                );
            }
        }
        if !s.errors.is_empty() {
            col = col.child(heading(crate::i18n::tr("These do not run")));
            for e in &s.errors {
                col = col.child(div().text_size(px(12.)).text_color(c(ERR)).child(e.text()));
            }
            let note = scene::error_note(&s.errors);
            col = col.child(div().flex().child(
                button("try-fix", "chat", crate::i18n::tr("Send to agent"), false).on_click(
                    cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.make_to_agent(note.clone(), cx)
                    }),
                ),
            ));
        } else if !s.described() {
            col = col
                .child(small(crate::i18n::tr(
                    "Nobody said yet what turns or slides. The agent can describe hinges, wheels, gears and things worth trying.",
                )))
                .child(
                    div().flex().child(
                        button(
                            "try-write",
                            "chat",
                            crate::i18n::tr("Ask the agent to describe it"),
                            false,
                        )
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.make_to_agent(scene::write_note(), cx)
                        })),
                    ),
                );
        }
        col
    }

    /// Development self test (`SOMA_SELFTEST_UI=try`, with `SOMA_SELFTEST_MODEL` and `SOMA_SELFTEST_SCENE`, a scene file): starts the scene,
    /// presses its first action, pulls `SOMA_SELFTEST_PART` with real pointer events, and writes down where everything is.
    fn try_selftest(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if self.tryit.selftest > 5 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("try") {
            return;
        }
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        let note = move |t: String| {
            use std::io::Write as _;
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "try: {t}");
            }
        };
        if self.tryit.ticks % 15 != 0 {
            return;
        }
        let want = std::env::var_os("SOMA_SELFTEST_SCENE");
        match self.tryit.selftest {
            0 if !self.building && !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                if let Some(f) = &want {
                    let _ = std::fs::create_dir_all(dir.join("scenes"));
                    let _ = std::fs::copy(f, dir.join("scenes").join("selftest.py"));
                }
                note(format!(
                    "model {:?}",
                    std::fs::copy(from, dir.join("model.py"))
                ));
                self.side = Some(shell::Side::Try);
                self.tryit.selftest = 1;
            }
            // the model that was copied, not the template
            1 if !self.building && !self.tryit.building => {
                let Some(s) = &self.tryit.scenes else {
                    return;
                };
                for e in &s.errors {
                    note(format!("error {}", e.text()));
                }
                let first = s.scenes.first().map(|x| (x.id.clone(), x.actions.clone()));
                let part = std::env::var("SOMA_SELFTEST_PART").unwrap_or_default();
                let built = self.parts.iter().any(|p| p.0 == part);
                if let Some((id, actions)) =
                    first.filter(|(_, a)| built && a.is_empty() == want.is_none())
                {
                    note(format!("start {id} {actions:?}"));
                    self.tryit.selftest = 2;
                    self.try_start(&id, cx);
                }
            }
            2 if self.tryit.playing.is_some() && !self.tryit.loading => {
                self.tryit.selftest = 3;
                self.try_send(cx, json!({"type": "stats"}));
                self.try_send(
                    cx,
                    json!({"type": "try", "op": "press", "button": "action-0"}),
                );
            }
            3 => {
                self.tryit.selftest = 4;
                self.try_send(cx, json!({"type": "stats"}));
                let part = std::env::var("SOMA_SELFTEST_PART").unwrap_or_default();
                self.try_send(
                    cx,
                    json!({"type": "try", "op": "grab", "part": part, "by": [60, -90], "ms": 900}),
                );
            }
            4 => {
                self.tryit.selftest = 6;
                self.try_send(cx, json!({"type": "stats"}));
            }
            _ => {}
        }
    }
}
