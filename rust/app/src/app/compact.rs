//! The compact layout (`renderer/compact.ts`): windows narrower than 800 px (phones, split screens) show one area at a
//! time. Like in the Electron app the tab bar sits at the bottom with Model, Agent, Parameters and More; More holds the
//! rest (files, code, animations, analysis, components, skills, drawings, help, settings) as a row of chips above its content.
//! The columns keep their own state, so widening the window brings the desktop layout back as it was.
//!
//! `compact_tab` values: 0 More, 2 Model (the viewer, which `app.rs` needs to know to show the native webview), 3 Agent,
//! 4 Parameters.

use super::shell::{CodeView, Side};
use super::*;
use crate::icons::icon;
use crate::theme::{ACC, ACC_TX, LINE, S1, S2, TX2, TX3, acc_tint, c};
use gpui::FontWeight;

pub const TAB_MORE: usize = 0;
pub const TAB_MODEL: usize = 2;
pub const TAB_AGENT: usize = 3;
pub const TAB_PARAMS: usize = 4;

/// What More shows, read from the state the desktop layout uses too.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
enum More {
    Settings,
    Help,
    Drawings,
    Code,
    Side(Side),
}

impl SomaApp {
    /// The tab that is lit: settings and pages always live under More.
    fn compact_effective_tab(&self) -> usize {
        if self.settings_open || self.page.is_some() {
            TAB_MORE
        } else if matches!(
            self.compact_tab,
            TAB_MODEL | TAB_AGENT | TAB_PARAMS | TAB_MORE
        ) {
            self.compact_tab
        } else {
            TAB_MODEL
        }
    }

    fn more_current(&self) -> More {
        if self.settings_open {
            More::Settings
        } else if self.page == Some(panels::Page::Help) {
            More::Help
        } else if self.code_open && self.code_view == CodeView::Drawings {
            More::Drawings
        } else if self.code_open {
            More::Code
        } else {
            More::Side(match self.side {
                Some(Side::Params) | None => Side::Files,
                Some(s) => s,
            })
        }
    }

    /// Chooses what More shows. The columns of the desktop layout use the same fields, so nothing is lost.
    fn more_set(&mut self, m: More, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = None;
        match m {
            More::Settings => self.settings_open = true,
            More::Help => self.page = Some(panels::Page::Help),
            More::Drawings => {
                self.code_open = true;
                self.code_view = CodeView::Drawings;
                self.refresh_lists();
            }
            More::Code => {
                self.code_open = true;
                self.code_view = CodeView::Code;
            }
            More::Side(s) => {
                self.code_open = false;
                self.side = Some(s);
                if matches!(s, Side::Anim | Side::Skills | Side::Components) {
                    self.refresh_lists();
                }
                if s == Side::Analysis {
                    self.analysis_refresh();
                }
                if s == Side::Anim {
                    self.anim_refresh();
                }
                self.make_opened();
            }
        }
        cx.notify();
    }

    /// Compact windows: one area at a time, chosen with the tab bar at the bottom.
    pub(super) fn compact_body(
        &mut self,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        if (self.model.is_none() || self.keys.show_start)
            && !self.settings_open
            && self.page.is_none()
        {
            return div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.top_bar(window, cx))
                .child(div().flex_1().min_h_0().child(self.start_page(cx)))
                .into_any_element();
        }
        let tab = self.compact_effective_tab();
        let has_model = self.model.is_some();
        let shown: AnyElement = match tab {
            TAB_AGENT => self.agent_panel(window, cx),
            TAB_PARAMS => self.side_inner(Side::Params, window, cx),
            TAB_MORE => self.more_view(window, cx),
            _ => {
                let viewer = match &self.viewer {
                    Some(v) => div().size_full().child(v.element()).into_any_element(),
                    None => div()
                        .p_3()
                        .child(crate::i18n::tr(
                            "The viewer could not start on this system.",
                        ))
                        .into_any_element(),
                };
                let history = self.history_strip(cx);
                div()
                    .size_full()
                    .flex()
                    .flex_col()
                    .child(div().flex_1().min_h_0().child(viewer))
                    .child(history)
                    .into_any_element()
            }
        };
        self.compact_log_render(tab, window, cx);
        let mut bar = div()
            .h(px(52.))
            .flex_none()
            .flex()
            .bg(c(S1))
            .border_t_1()
            .border_color(c(LINE));
        let tabs: [(usize, &'static str, &'static str); 4] = [
            (TAB_MODEL, crate::i18n::tr("Model"), "cube"),
            (TAB_AGENT, crate::i18n::tr("Agent"), "panel"),
            (TAB_PARAMS, crate::i18n::tr("Parameters"), "sliders"),
            (TAB_MORE, crate::i18n::tr("More"), "folder"),
        ];
        for (id, label, ic) in tabs {
            let on = tab == id;
            bar = bar.child(
                div()
                    .id(("compact-tab", id))
                    .flex_1()
                    .flex()
                    .flex_col()
                    .items_center()
                    .justify_center()
                    .gap(px(2.))
                    .cursor_pointer()
                    .text_size(px(11.))
                    .text_color(if on { c(ACC_TX) } else { c(TX2) })
                    .when(on, |d| d.bg(acc_tint()))
                    .when(!has_model && id != TAB_MORE, |d| d.opacity(0.4))
                    .child(icon(ic, 18.))
                    .child(label)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        // a tab leaves settings and pages (they live under More)
                        if id != TAB_MORE {
                            this.settings_open = false;
                            this.page = None;
                        }
                        this.compact_tab = id;
                        cx.notify();
                    })),
            );
        }
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.top_bar(window, cx))
            // Explicit width: the shown areas size themselves to 100%, and a stretch-sized wrapper
            // leaves that percentage indefinite (the same collapse as the desktop agent column, I-041).
            .child(
                div()
                    .w_full()
                    .flex_1()
                    .min_h_0()
                    .overflow_hidden()
                    .child(shown),
            )
            .child(bar)
            .into_any_element()
    }

    /// The More tab: a row of chips, the chosen area below.
    fn more_view(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let cur = self.more_current();
        let items: [(&'static str, More); 11] = [
            (crate::i18n::tr("Files"), More::Side(Side::Files)),
            (crate::i18n::tr("Code"), More::Code),
            (crate::i18n::tr("Animations"), More::Side(Side::Anim)),
            (crate::i18n::tr("Analysis"), More::Side(Side::Analysis)),
            (crate::i18n::tr("Try it"), More::Side(Side::Try)),
            (crate::i18n::tr("Make"), More::Side(Side::Make)),
            (crate::i18n::tr("Components"), More::Side(Side::Components)),
            (crate::i18n::tr("Skills"), More::Side(Side::Skills)),
            (crate::i18n::tr("Drawings"), More::Drawings),
            (crate::i18n::tr("Help"), More::Help),
            (crate::i18n::tr("Settings"), More::Settings),
        ];
        let mut chips = div()
            .flex()
            .flex_wrap()
            .gap(px(6.))
            .p(px(8.))
            .border_b_1()
            .border_color(c(LINE));
        for (i, (label, m)) in items.into_iter().enumerate() {
            let on = cur == m;
            chips = chips.child(
                div()
                    .id(("more-chip", i))
                    .h(px(26.))
                    .px(px(10.))
                    .flex()
                    .items_center()
                    .rounded_full()
                    .cursor_pointer()
                    .text_size(px(12.))
                    .font_weight(FontWeight::MEDIUM)
                    .text_color(if on { c(ACC_TX) } else { c(TX2) })
                    .border_1()
                    .border_color(if on { c(ACC) } else { c(LINE) })
                    .bg(if on { acc_tint() } else { c(S2) })
                    .when(
                        self.model.is_none() && !matches!(m, More::Help | More::Settings),
                        |d| d.opacity(0.4),
                    )
                    .child(label)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if this.model.is_none() && !matches!(m, More::Help | More::Settings) {
                            return;
                        }
                        this.more_set(m, cx)
                    })),
            );
        }
        let content: AnyElement = match cur {
            More::Settings => self.settings_panel(true, cx),
            More::Help => self.help_panel(window, cx),
            More::Drawings => self.drawings_view(window, cx),
            More::Code => self.center_panel(window, cx),
            More::Side(s) => self.side_inner(s, window, cx),
        };
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(chips)
            .child(
                div()
                    .flex_1()
                    .min_h_0()
                    .overflow_hidden()
                    .text_color(c(TX3))
                    .child(div().size_full().text_color(c(TX2)).child(content)),
            )
            .into_any_element()
    }
}

/// Development self test of the compact layout (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=compact`, with
/// `SOMA_SELFTEST_SECS` of 40 or more): narrows the window to 600 px, walks Model, Agent, Parameters and every chip of More,
/// goes back to Model and widens the window again. The render of each area logs a `compact:` line, so a panic or a wrong
/// tab shows as a missing or wrong line.
#[derive(Clone, Copy, Debug)]
enum Step {
    Resize(f32),
    Tab(usize),
    More(More),
}

static LAST_RENDER: std::sync::Mutex<String> = std::sync::Mutex::new(String::new());
static TICKS: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(0);

const STEPS: [Step; 18] = [
    Step::Resize(600.),
    Step::Tab(TAB_MODEL),
    Step::Tab(TAB_AGENT),
    Step::Tab(TAB_PARAMS),
    Step::Tab(TAB_MORE),
    Step::More(More::Side(Side::Files)),
    Step::More(More::Code),
    Step::More(More::Side(Side::Anim)),
    Step::More(More::Side(Side::Analysis)),
    Step::More(More::Side(Side::Try)),
    Step::More(More::Side(Side::Make)),
    Step::More(More::Side(Side::Components)),
    Step::More(More::Side(Side::Skills)),
    Step::More(More::Drawings),
    Step::More(More::Help),
    Step::More(More::Settings),
    Step::Tab(TAB_MODEL),
    Step::Resize(1280.),
];

fn selftest_note(log: &Option<PathBuf>, text: &str) {
    use std::io::Write as _;
    if let Some(log) = log
        && let Ok(mut f) = std::fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(log)
    {
        let _ = writeln!(f, "compact: {text}");
    }
}

impl SomaApp {
    /// Logs which area the compact layout rendered (once per change), and whether the native viewer is shown.
    fn compact_log_render(&self, tab: usize, window: &Window, cx: &mut Context<Self>) {
        if self.selftest_log.is_none() || std::env::var_os("SOMA_SELFTEST_UI").is_none() {
            return;
        }
        let name = match tab {
            TAB_MODEL => crate::i18n::tr("Model").to_string(),
            TAB_AGENT => crate::i18n::tr("Agent").to_string(),
            TAB_PARAMS => crate::i18n::tr("Parameters").to_string(),
            _ => crate::tf!("More/{}", format!("{:?}", self.more_current())),
        };
        let viewer_visible = self.viewer.as_ref().map(|v| v.is_shown(cx));
        let text = format!(
            "rendered {} width {} webview_visible {}",
            name,
            format!("{:.0}", f32::from(window.viewport_size().width)),
            format!("{:?}", viewer_visible)
        );
        if let Ok(mut last) = LAST_RENDER.lock() {
            if *last == text {
                return;
            }
            *last = text.clone();
        }
        selftest_note(&self.selftest_log, &text);
    }

    pub(super) fn compact_selftest(&mut self, cx: &mut Context<Self>) {
        if self.selftest_log.is_none()
            || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("compact")
            || self.model.is_none()
            || self.parts.is_empty()
        {
            return;
        }
        let t = TICKS.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
        let (i, phase) = ((t / 8) as usize, t % 8);
        if i >= STEPS.len() {
            if i == STEPS.len() && phase == 0 {
                selftest_note(&self.selftest_log, "done");
            }
            return;
        }
        if phase != 0 {
            return;
        }
        let log = self.selftest_log.clone();
        let step = STEPS[i];
        selftest_note(&log, &format!("step {} {step:?}", i + 1));
        match step {
            Step::Resize(w) => {
                self.ext_with_window(cx, move |_, window, cx| {
                    window.resize(gpui::size(px(w), px(800.)));
                    let now = f32::from(window.viewport_size().width);
                    let _ = now;
                    cx.notify();
                });
            }
            Step::Tab(id) => {
                self.settings_open = false;
                self.page = None;
                self.compact_tab = id;
                cx.notify();
            }
            Step::More(m) => {
                self.compact_tab = TAB_MORE;
                self.more_set(m, cx);
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tab_ids_stay_distinct_and_the_viewer_tab_is_two() {
        // app.rs shows the native webview only for tab 2
        assert_eq!(TAB_MODEL, 2);
        let ids = [TAB_MORE, TAB_MODEL, TAB_AGENT, TAB_PARAMS];
        for (i, a) in ids.iter().enumerate() {
            for b in &ids[i + 1..] {
                assert_ne!(a, b);
            }
        }
    }
}
