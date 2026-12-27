//! The Make side panel (ROADMAP-2.0 Stage 1): from the model to the printer. Choose a printer, prepare the plate
//! (`soma print`: parts turned to stand well and laid out), look at it on the bed, read what may go wrong, save the 3MF; and
//! measure the checks the model declares (`soma check`). The viewer keeps showing the bed next to the panel, that is why
//! this is a side panel and not a page. The logic is in `soma_core::printing` with tests; this file only draws and wires.
//!
//! Report instead of repair (E28): nothing here changes the model. What the report finds can go to the agent as a note.

use super::*;
use crate::icons::icon;
use crate::theme::{
    ACC_TX, ERR, LINE, LINE2, OK, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c,
};
use gpui::{ElementId, Focusable as _, FontWeight, Stateful};
use soma_core::printing::{self, Check, Issue, Plate, Printer};

/// What the panel keeps between frames. It belongs to one model and starts empty for another.
#[derive(Default)]
pub struct MakeUi {
    dir: Option<PathBuf>,
    /// The app's settings as last read (drawing must not read files), and the build file `declared` comes from.
    settings: serde_json::Value,
    stamp: Option<std::time::SystemTime>,
    plate: Option<Plate>,
    /// The end of the build the plate was made from: a newer build makes it "older than the model".
    plate_build: f64,
    checks: Option<Vec<Check>>,
    checks_build: f64,
    /// How many checks the newest build saw, and when it ended.
    declared: (u64, f64),
    preparing: bool,
    checking: bool,
    error: Option<String>,
    choosing: bool,
    /// Name, X, Y, Z and nozzle of the person's own printer.
    inputs: Vec<Entity<InputState>>,
    editing: bool,
    /// Counts runs: an answer for a printer or model that is no longer chosen is dropped.
    run: u64,
    /// Runs that still write. Each has a folder of its own (`print/<run>`): two at once in one folder would mix the report of
    /// one plate with the shape of another.
    active: u32,
    /// The folder of the plate, below the model's previews.
    plate_rel: String,
    selftest: u8,
}

pub(super) fn button(
    id: impl Into<ElementId>,
    name: &str,
    label: &str,
    accent: bool,
) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .h(px(28.))
        .px(px(10.))
        .flex()
        .items_center()
        .justify_center()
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

pub(super) fn small(text: impl Into<SharedString>) -> gpui::Div {
    div()
        .text_size(px(11.5))
        .text_color(c(TX3))
        .child(text.into())
}

pub(super) fn heading(text: &str) -> gpui::Div {
    div()
        .pt(px(4.))
        .text_size(px(12.))
        .font_weight(FontWeight::SEMIBOLD)
        .text_color(c(TX2))
        .child(text.to_string())
}

pub(super) fn dot(color: u32) -> gpui::Div {
    div()
        .mt(px(5.))
        .size(px(7.))
        .flex_none()
        .rounded_full()
        .bg(c(color))
}

/// The short text of a mark on the bed.
fn mark(i: &Issue) -> String {
    match i.code.as_str() {
        "thin_wall" => crate::i18n::tr("Thin wall"),
        "overhang" => crate::i18n::tr("Overhang"),
        "bridge" => crate::i18n::tr("Wide ceiling"),
        "too_big" => crate::i18n::tr("Too large"),
        "tall" => crate::i18n::tr("May tip over"),
        "small_contact" => crate::i18n::tr("May come loose"),
        "tiny" => crate::i18n::tr("Very small"),
        _ => crate::i18n::tr("Look here"),
    }
    .to_string()
}

/// Whether the self test of this panel (or of the stress test) runs: the general one would cut and pull apart what it wants to look at.
pub(super) fn selftesting() -> bool {
    matches!(
        std::env::var("SOMA_SELFTEST_UI").as_deref(),
        Ok("make" | "stress" | "plan" | "try" | "direct" | "sketch")
    )
}

impl SomaApp {
    fn printer(&self) -> Printer {
        printing::chosen(&self.make.settings)
    }

    fn keep_orientation(&self) -> bool {
        self.make.settings["print"]["keepOrientation"]
            .as_bool()
            .unwrap_or(false)
    }

    pub(super) fn make_settings(&self) -> &serde_json::Value {
        &self.make.settings
    }

    /// When the newest build ended (seconds).
    pub(super) fn make_build_end(&self) -> f64 {
        self.make.declared.1
    }

    pub(super) fn make_read_settings(&mut self) {
        self.make.settings = soma_core::settings::read_settings(&self.ws.dirs).settings;
    }

    /// The panel was opened or is drawn: another model starts empty, a newer build is noticed. Cheap when nothing changed.
    pub(super) fn make_opened(&mut self) {
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        if dir != self.make.dir {
            self.make = MakeUi {
                dir: dir.clone(),
                run: self.make.run + 1, // what still runs is about the model before
                active: self.make.active,
                inputs: std::mem::take(&mut self.make.inputs),
                selftest: self.make.selftest,
                ..Default::default()
            };
        }
        if self.make.settings.is_null() {
            self.make_read_settings();
        }
        if let Some(d) = dir {
            let stamp = std::fs::metadata(d.join(".soma/build.json"))
                .and_then(|m| m.modified())
                .ok();
            if stamp != self.make.stamp || stamp.is_none() {
                self.make.stamp = stamp;
                self.make.declared = printing::declared(&d);
            }
        }
    }

    pub(super) fn make_prepare(&mut self, cx: &mut Context<Self>) {
        self.make_opened();
        let (Some(dir), Some(previews)) = (self.make.dir.clone(), self.make_previews_dir()) else {
            return;
        };
        self.make.run += 1;
        let run = self.make.run;
        self.make.preparing = true;
        self.make.error = None;
        let (printer, keep) = (self.printer(), self.keep_orientation());
        let build = self.make.declared.1;
        let all = printing::plate_dir(&previews);
        if self.make.active == 0 {
            let _ = std::fs::remove_dir_all(&all); // plates from before, all made from the model as it was then
        }
        self.make.active += 1;
        let rel = format!("{}/{run}", printing::PLATE_DIR);
        let out = all.join(run.to_string());
        let mine = out.clone();
        let python = soma_core::paths::python_exe(None);
        let shown = printer.clone();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { printing::prepare(&python, &dir, &out, &printer, keep) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.make.active = this.make.active.saturating_sub(1);
                if this.make.run != run {
                    let _ = std::fs::remove_dir_all(&mine);
                    return;
                }
                this.make.preparing = false;
                match r {
                    Ok(p) => {
                        this.make.plate = Some(p);
                        this.make.plate_build = build;
                        this.make.plate_rel = rel;
                        this.make_show_bed(&shown, cx);
                    }
                    Err(e) => {
                        this.make.plate = None;
                        this.make.error = Some(e);
                        if this.plate_shown() {
                            this.viewer_back_to_model(cx);
                        }
                    }
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    fn make_show_bed(&mut self, printer: &Printer, cx: &mut Context<Self>) {
        let Some(p) = &self.make.plate else { return };
        if self.viewer.as_ref().is_some_and(|v| v.is_native()) {
            return self.say(
                crate::i18n::tr("The print bed is not in this view. Start LazyCAD without SOMA_VIEWER=native to see it."),
                cx,
            );
        }
        let rel = self.make.plate_rel.clone();
        let url = viewer::preview_url(&format!("{rel}/print.glb"));
        self.show_plate(rel, p.bed_message(printer, &url, mark), cx);
    }

    fn make_check(&mut self, cx: &mut Context<Self>) {
        self.make_opened();
        let Some(dir) = self.make.dir.clone() else {
            return;
        };
        self.make.checking = true;
        let build = self.make.declared.1;
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let d = dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move { printing::run_checks(&python, &d) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if this.make.dir.as_ref() != Some(&dir) {
                    return;
                }
                this.make.checking = false;
                match r {
                    Ok(list) => {
                        this.make.checks = Some(list);
                        this.make.checks_build = build;
                    }
                    Err(e) => this.make.error = Some(e),
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    /// Another printer: remember it, and prepare again when there is a plate (it was laid out for the old bed).
    fn make_choose(&mut self, patch: serde_json::Value, cx: &mut Context<Self>) {
        self.set_setting(serde_json::json!({ "print": patch }), cx);
        self.make_read_settings();
        self.make.choosing = false;
        if self.make.plate.is_some() || self.make.preparing {
            self.make_prepare(cx);
        }
        cx.notify();
    }

    /// The person's own printer from the five fields. What `soma print` would refuse is said here.
    fn make_save_custom(&mut self, cx: &mut Context<Self>) {
        let text: Vec<String> = self
            .make
            .inputs
            .iter()
            .map(|i| i.read(cx).value().trim().replace(',', "."))
            .collect();
        let n = |i: usize| {
            text.get(i)
                .and_then(|t| t.parse::<f64>().ok())
                .unwrap_or(f64::NAN)
        };
        let v =
            serde_json::json!({"name": text.first(), "bed": [n(1), n(2), n(3)], "nozzle": n(4)});
        if !printing::valid_custom(&v) {
            self.make.error = Some(
                crate::i18n::tr("A printer needs a name, a bed of 10 to 2000 mm in each direction and a nozzle of 0.1 to 2 mm.")
                    .to_string(),
            );
            return cx.notify();
        }
        self.make.error = None;
        self.make.editing = false;
        self.make_choose(
            serde_json::json!({"printer": printing::CUSTOM, "custom": v}),
            cx,
        );
    }

    fn make_edit_custom(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let own = self.make.settings["print"]["custom"].clone();
        let from = self.printer();
        let num = |v: &serde_json::Value, d: f64| v.as_f64().unwrap_or(d).to_string();
        let texts = [
            own["name"]
                .as_str()
                .unwrap_or(crate::i18n::tr("My printer"))
                .to_string(),
            num(&own["bed"][0], from.bed[0]),
            num(&own["bed"][1], from.bed[1]),
            num(&own["bed"][2], from.bed[2]),
            num(&own["nozzle"], from.nozzle),
        ];
        if self.make.inputs.is_empty() {
            self.make.inputs = texts
                .iter()
                .map(|_| cx.new(|cx| InputState::new(window, cx)))
                .collect();
        }
        for (i, t) in self.make.inputs.iter().zip(texts) {
            i.update(cx, |s, cx| s.set_value(t, window, cx));
        }
        let first = self.make.inputs[0].read(cx).focus_handle(cx);
        window.focus(&first);
        self.make.editing = true;
        cx.notify();
    }

    /// "Save 3MF": the person picks the target; an existing file is only replaced after the dialog asked.
    fn make_save(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(m), Some(previews)) = (&self.model, self.make_previews_dir()) else {
            return;
        };
        let from = previews.join(&self.make.plate_rel).join("print.3mf");
        let file = format!("{}.3mf", projects::safe_file_name(&m.name));
        let start = std::env::var_os("HOME")
            .or_else(|| std::env::var_os("USERPROFILE"))
            .map(PathBuf::from)
            .unwrap_or_default();
        let rx = cx.prompt_for_new_path(&start, Some(&file));
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(chosen))) = rx.await {
                let dest = if chosen.to_string_lossy().to_lowercase().ends_with(".3mf") {
                    chosen.clone()
                } else {
                    PathBuf::from(format!("{}.3mf", chosen.display()))
                };
                let _ = this.update_in(cx, |this, _, cx| {
                    if dest != chosen && dest.exists() {
                        return this.say(
                            crate::tf!(
                                "{} already exists. Nothing was exported: choose another name.",
                                dest.display()
                            ),
                            cx,
                        );
                    }
                    match std::fs::copy(&from, &dest) {
                        Ok(_) => this.say(crate::tf!("Saved {}", dest.display()), cx),
                        Err(e) => {
                            this.say(crate::tf!("{} was not saved: {}", dest.display(), e), cx)
                        }
                    }
                });
            }
        })
        .detach();
    }

    pub(super) fn make_to_agent(&mut self, note: String, cx: &mut Context<Self>) {
        self.pending_insert = Some(note);
        self.agent_open = true;
        cx.notify();
    }

    // ---- drawing ----------------------------------------------------------------------------------------------------

    pub(super) fn make_panel(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        self.make_opened();
        let mut col = div().flex().flex_col().gap(px(10.)).px(px(14.)).py(px(12.));
        if self.make.dir.is_none() {
            col = col.child(small(crate::i18n::tr("Open a model first.")));
        } else if self.plan.tab != super::plan_panel::Tab::Print {
            col = col.child(self.plan_tabs(cx)).child(self.plan_body(cx));
        } else {
            col = col.child(self.plan_tabs(cx)).child(self.make_printer(cx));
            if self.make.editing {
                col = col.child(self.make_custom_form(cx));
            }
            if let Some(e) = self.make.error.clone() {
                col = col.child(div().text_size(px(12.)).text_color(c(ERR)).child(e));
            }
            col = col
                .child(self.make_plate(cx))
                .child(div().h(px(1.)).bg(c(LINE)))
                .child(self.make_checks(cx));
        }
        let _ = window;
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.side_header(crate::i18n::tr("Make"), cx))
            .child(
                div()
                    .id("make-scroll")
                    .flex_1()
                    .overflow_y_scroll()
                    .child(col),
            )
            .into_any_element()
    }

    fn make_printer(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let p = self.printer();
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(4.))
            .child(heading(crate::i18n::tr("Printer")))
            .child(
                div()
                    .id("make-printer")
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .px(px(10.))
                    .py(px(7.))
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(LINE2))
                    .bg(c(S2))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(div().text_size(px(12.5)).child(p.name.clone()))
                            .child(small(crate::tf!(
                                "{}, nozzle {} mm",
                                p.bed_text(),
                                p.nozzle
                            ))),
                    )
                    .child(icon("down", 14.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.make.choosing = !this.make.choosing;
                        cx.notify();
                    })),
            );
        if self.make.choosing {
            let mut list = div()
                .flex()
                .flex_col()
                .rounded(px(6.))
                .border_1()
                .border_color(c(LINE2))
                .py(px(4.));
            let mut all = printing::printers();
            let own = serde_json::json!({"print": {"printer": printing::CUSTOM, "custom": self.make.settings["print"]["custom"]}});
            let own = printing::chosen(&own);
            if own.id == printing::CUSTOM {
                all.push(own);
            }
            for (i, q) in all.into_iter().enumerate() {
                let on = q.id == p.id;
                let id = q.id.clone();
                list = list.child(
                    div()
                        .id(("make-pr", i))
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .px(px(10.))
                        .py(px(5.))
                        .text_size(px(12.))
                        .cursor_pointer()
                        .when(on, |d| d.bg(acc_tint()).text_color(c(ACC_TX)))
                        .hover(|d| d.bg(c(S3)))
                        .child(div().flex_1().child(q.name.clone()))
                        .child(small(format!("{} \u{d7} {}", q.bed[0], q.bed[1])))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.make_choose(serde_json::json!({ "printer": id }), cx)
                        })),
                );
            }
            col = col.child(
                list.child(
                    div()
                        .id("make-own")
                        .px(px(10.))
                        .py(px(5.))
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .cursor_pointer()
                        .hover(|d| d.bg(c(S3)))
                        .child(crate::i18n::tr("Another printer ..."))
                        .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                            this.make.choosing = false;
                            this.make_edit_custom(window, cx)
                        })),
                ),
            );
        }
        col.into_any_element()
    }

    fn make_custom_form(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let labels = [
            crate::i18n::tr("Name"),
            crate::i18n::tr("Bed X (mm)"),
            crate::i18n::tr("Bed Y (mm)"),
            crate::i18n::tr("Height Z (mm)"),
            crate::i18n::tr("Nozzle (mm)"),
        ];
        let mut col = div().flex().flex_col().gap(px(5.));
        for (l, i) in labels.into_iter().zip(self.make.inputs.clone()) {
            col = col.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        div()
                            .w(px(92.))
                            .flex_none()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(l),
                    )
                    .child(div().flex_1().min_w_0().child(Input::new(&i).small())),
            );
        }
        col.child(
            div()
                .flex()
                .gap(px(6.))
                .child(
                    button(
                        "make-own-ok",
                        "check",
                        crate::i18n::tr("Use this printer"),
                        true,
                    )
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.make_save_custom(cx))),
                )
                .child(
                    button("make-own-no", "x", crate::i18n::tr("Cancel"), false).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.make.editing = false;
                            this.make.error = None;
                            cx.notify();
                        }),
                    ),
                ),
        )
        .into_any_element()
    }

    fn make_plate(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let keep = self.keep_orientation();
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(8.))
            .child(heading(crate::i18n::tr("Print")))
            .child(
                div()
                    .id("make-keep")
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .cursor_pointer()
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(
                        div()
                            .size(px(14.))
                            .flex_none()
                            .flex()
                            .items_center()
                            .justify_center()
                            .rounded(px(3.))
                            .border_1()
                            .border_color(if keep { c(LINE2) } else { acc_line() })
                            .when(!keep, |d| {
                                d.bg(acc_tint())
                                    .text_color(c(ACC_TX))
                                    .child(icon("check", 11.))
                            }),
                    )
                    .child(crate::i18n::tr("Turn parts so they print well"))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.make_choose(serde_json::json!({ "keepOrientation": !keep }), cx)
                    })),
            );
        if self.make.preparing {
            return col
                .child(small(crate::i18n::tr("Preparing the plate ...")))
                .into_any_element();
        }
        let Some(p) = self.make.plate.clone() else {
            return col
                .child(
                    button("make-go", "make", crate::i18n::tr("Prepare the print"), true).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.make_prepare(cx)),
                    ),
                )
                .child(small(crate::i18n::tr("Turns the parts, lays them out on the bed and says what may go wrong. The model stays as it is.")))
                .into_any_element();
        };
        let old = self.make.declared.1 > self.make.plate_build;
        let shown = self.plate_shown();
        col = col
            .child(small(crate::tf!(
                "{} part{}, about {} g of PLA. Estimated from the shape, not sliced.",
                p.parts.len(),
                crate::i18n::s(p.parts.len()),
                format!("{:.0}", p.grams.max(1.0))
            )))
            .when(old, |d| {
                d.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(WARN))
                        .child(crate::i18n::tr("Older than the model.")),
                )
            })
            .child(
                div()
                    .flex()
                    .flex_wrap()
                    .gap(px(6.))
                    .child(
                        button("make-save", "download", crate::i18n::tr("Save 3MF"), !old)
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.make_save(window, cx)
                            })),
                    )
                    .child(
                        button("make-again", "make", crate::i18n::tr("Prepare again"), old)
                            .on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| this.make_prepare(cx)),
                            ),
                    )
                    .child(if shown {
                        button(
                            "make-back",
                            "cube",
                            crate::i18n::tr("Show the model"),
                            false,
                        )
                        .on_click(cx.listener(
                            |this, _: &ClickEvent, _, cx| {
                                this.viewer_back_to_model(cx);
                                cx.notify();
                            },
                        ))
                    } else {
                        button("make-bed", "eye", crate::i18n::tr("Show on the bed"), false)
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                let pr = this.printer();
                                this.make_show_bed(&pr, cx);
                                cx.notify();
                            }))
                    }),
            );
        if p.issues.is_empty() {
            col = col.child(
                div()
                    .flex()
                    .gap(px(8.))
                    .text_size(px(12.))
                    .child(dot(OK))
                    .child(crate::i18n::tr("Nothing stands out.")),
            );
        } else {
            for i in &p.issues {
                col = col.child(
                    div()
                        .flex()
                        .gap(px(8.))
                        .text_size(px(12.))
                        .child(dot(if i.error { ERR } else { WARN }))
                        .child(
                            div()
                                .flex_1()
                                .min_w_0()
                                .when_some(i.part.clone(), |d, n| {
                                    d.child(div().font_weight(FontWeight::SEMIBOLD).child(n))
                                })
                                .child(div().text_color(c(TX2)).child(i.message.clone())),
                        ),
                );
            }
            let note = printing::agent_note(&p);
            col = col.child(
                button(
                    "make-agent",
                    "chat",
                    crate::i18n::tr("Ask the agent to fix this"),
                    false,
                )
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.make_to_agent(note.clone(), cx)
                })),
            );
        }
        for part in &p.parts {
            let [x, y, z] = part.size;
            let mut info = format!("{x:.1} \u{d7} {y:.1} \u{d7} {z:.1} mm");
            if part.turned {
                info.push_str(" \u{b7} ");
                info.push_str(crate::i18n::tr("turned"));
            }
            if !part.fits {
                info.push_str(" \u{b7} ");
                info.push_str(crate::i18n::tr("does not fit on this plate"));
            }
            col = col.child(
                div()
                    .flex()
                    .flex_col()
                    .child(div().text_size(px(12.)).child(part.name.clone()))
                    .child(small(info)),
            );
        }
        col.into_any_element()
    }

    fn make_checks(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div()
            .flex()
            .flex_col()
            .gap(px(8.))
            .child(heading(crate::i18n::tr("Checks")));
        let (n, build) = self.make.declared;
        if n == 0 {
            return col
                .child(small(crate::i18n::tr("This model has no checks. Ask the agent for some, for example a smallest wall or the gap between two parts. They are measured on the finished shape.")))
                .into_any_element();
        }
        if self.make.checking {
            return col
                .child(small(crate::i18n::tr("Measuring ...")))
                .into_any_element();
        }
        let list = self.make.checks.clone();
        let old = build > self.make.checks_build;
        for k in list.iter().flatten() {
            let color = match k.status.as_str() {
                "passed" => OK,
                "failed" => ERR,
                _ => WARN,
            };
            col = col.child(
                div()
                    .flex()
                    .gap(px(8.))
                    .text_size(px(12.))
                    .child(dot(color))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(k.message.clone())
                            .when_some(k.required.clone(), |d, r| {
                                d.child(small(crate::tf!("Required: {}", r)))
                            }),
                    ),
            );
        }
        if list.is_some() && old {
            col = col.child(
                div()
                    .text_size(px(12.))
                    .text_color(c(WARN))
                    .child(crate::i18n::tr("Older than the model.")),
            );
        }
        let mut row = div().flex().flex_wrap().gap(px(6.)).child(
            button(
                "make-check",
                "check",
                &if list.is_some() {
                    crate::i18n::tr("Measure again").to_string()
                } else {
                    crate::tf!("Measure {} check{}", n, crate::i18n::s(n as usize))
                },
                list.is_none() || old,
            )
            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.make_check(cx))),
        );
        if let Some(l) = list.filter(|l| l.iter().any(|k| k.status != "passed")) {
            let note = printing::checks_note(&l);
            row = row.child(
                button(
                    "make-check-agent",
                    "chat",
                    crate::i18n::tr("Send to agent"),
                    false,
                )
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.make_to_agent(note.clone(), cx)
                })),
            );
        }
        col.child(row).into_any_element()
    }

    /// Development self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=make SOMA_SELFTEST_MODEL=<model.py>`): puts that model into
    /// the new project, waits for its build, prepares the plate on another printer than the default, measures the checks and
    /// asks the viewer what it shows. Every step is a line in the log.
    pub(super) fn make_selftest_tick(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if self.make.selftest > 3 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("make") {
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
                let _ = writeln!(f, "make: {t}");
            }
        };
        match self.make.selftest {
            0 if !self.building && !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                let r = std::fs::copy(&from, dir.join("model.py"));
                note(format!("model {}: {r:?}", from.to_string_lossy()));
                self.make.selftest = 1;
                self.side = Some(shell::Side::Make);
                self.make_opened();
                cx.notify();
            }
            1 => {
                self.make_opened();
                if self.make.declared.0 == 0 || self.building {
                    return;
                }
                note(format!("built, {} checks declared", self.make.declared.0));
                self.make.selftest = 2;
                self.make_prepare(cx);
                self.make_check(cx);
                // while that runs another printer is chosen: only the second plate may count
                self.make_choose(serde_json::json!({"printer": "mk4s"}), cx);
            }
            2 if !self.make.preparing && !self.make.checking => {
                note(format!("error {:?}", self.make.error));
                note(format!("plate {:?}", self.make.plate));
                note(format!("checks {:?}", self.make.checks));
                note(format!("plate shown {}", self.plate_shown()));
                self.make.selftest = 3;
            }
            3 => {
                self.make.selftest = 4;
                cx.spawn(async move |this, cx| {
                    cx.background_executor()
                        .timer(std::time::Duration::from_secs(2))
                        .await;
                    let _ = this.update(cx, |this, cx| {
                        this.ext_send(
                            cx,
                            viewer::ViewerMessage::Raw(serde_json::json!({"type": "stats"})),
                        );
                    });
                })
                .detach();
            }
            _ => {}
        }
    }
}
