//! The window's skeleton, after the Electron app (`index.html`, `style.css`): a 44 px top bar, the 60 px rail, an optional
//! side panel, an optional code column, the viewer with the history strip under it, and the agent column on the right.
//! Child module of `app` so it can use `SomaApp`'s private state.

use super::{SomaApp, panels};
use crate::i18n::tr;
use crate::icons::icon;
use crate::theme::{
    ACC, ACC_TX, AGENT_W, BG, EDITOR_W, ERR, LINE, LINE2, OK, RAIL_W, S1, S2, S3, SIDE_W, TERM,
    TOP_H, TX, TX2, TX3, VIO, WARN, acc_line, c, ca,
};
use gpui::{
    AnyElement, ClickEvent, Context, FontWeight, InteractiveElement as _, IntoElement, MouseButton,
    ParentElement, Stateful, StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use gpui_component::tooltip::Tooltip;

/// What the side panel (next to the rail) shows.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Side {
    Params,
    Files,
    Analysis,
    Anim,
    Try,
    Make,
    Skills,
    Components,
}

/// What the column next to the side panel shows: the code of the open file, or the drawings document.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum CodeView {
    Code,
    Drawings,
}

/// A drop-down from the top bar. The viewer is a native webview that draws over GPUI, so while one is open the viewer is
/// hidden (see `overlay_open`).
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum TopMenu {
    Doc,
    Export,
    /// A question of `import.rs` (replace an exported file, insert a model as a component).
    Files,
}

/// Save shortcut as shown on the button.
const SAVE_KEYS: &str = if cfg!(target_os = "macos") {
    "\u{2318}S"
} else {
    "Ctrl S"
};

pub(super) fn ext_icon(name: &str) -> &'static str {
    let ext = name.rsplit_once('.').map(|(_, e)| e.to_ascii_lowercase());
    match ext.as_deref() {
        Some("py") => "f-py",
        Some("md" | "txt" | "log") => "f-text",
        Some("csv" | "tsv") => "f-table",
        Some("json" | "toml" | "yaml" | "yml") => "f-data",
        Some("step" | "stp") => "f-cad",
        Some("stl" | "3mf" | "obj" | "amf" | "glb" | "gltf") => "f-mesh",
        Some("png" | "jpg" | "jpeg" | "webp" | "gif" | "svg") => "f-image",
        Some("pdf") => "f-pdf",
        Some("zip" | "soma") => "f-zip",
        Some("mp4" | "webm" | "mov") => "f-video",
        Some("dxf" | "dwg") => "f-draw",
        _ => "file",
    }
}

/// A square icon button of the bars (`.ibtn`).
fn ibtn(id: impl Into<gpui::ElementId>, name: &str, size: f32, on: bool) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .w(px(30.))
        .h(px(26.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(5.))
        .cursor_pointer()
        .text_color(if on { c(TX) } else { c(TX3) })
        .when(on, |d| d.bg(c(S3)))
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .child(icon(name, size))
}

/// A header button of the side panels (`.ibtn.s`).
fn small_ibtn(id: impl Into<gpui::ElementId>, name: &str) -> Stateful<gpui::Div> {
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

/// The width of the agent column when it shares `room` with the 3D view: it gives way before the view gets too small to work in.
fn agent_width(room: f32) -> f32 {
    const VIEW: f32 = 320.;
    const LEAST: f32 = 300.;
    (room - VIEW).clamp(LEAST, AGENT_W)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_agent_column_gives_way_to_the_view() {
        assert_eq!(agent_width(1200.), AGENT_W);
        assert_eq!(agent_width(AGENT_W + 320.), AGENT_W);
        assert_eq!(agent_width(660.), 340.);
        assert_eq!(agent_width(488.), 300.);
    }
}

impl SomaApp {
    /// The 3D view is on screen: its area is shown (a narrow window shows one area at a time) and nothing is drawn over it.
    pub(super) fn viewer_shown(&self, window: &Window) -> bool {
        let compact = window.viewport_size().width < px(800.);
        (!compact || self.compact_tab == 2) && !self.overlay_open()
    }

    /// Something draws over the viewer area, so the native webview must not (it would cover it).
    pub(super) fn overlay_open(&self) -> bool {
        self.menu.is_some()
            || self.settings_open
            || self.page.is_some()
            || self.keys.show_start
            || self.start_covers()
    }

    pub(super) fn toggle_side(&mut self, s: Side, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = None;
        self.side = if self.side == Some(s) { None } else { Some(s) };
        if matches!(
            self.side,
            Some(Side::Anim | Side::Skills | Side::Components)
        ) {
            self.refresh_lists();
        }
        if self.side == Some(Side::Analysis) {
            self.analysis_refresh();
        }
        if self.side == Some(Side::Anim) {
            self.anim_refresh();
        }
        self.make_opened();
        cx.notify();
    }

    /// The quick switches at the right end of the top bar: dark or light, English or Vietnamese. Each one applies at once and is
    /// saved like the same choice in Settings (`set_appearance`).
    pub(super) fn appearance_switches(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let light = crate::theme::light();
        let vi = crate::i18n::vi();
        div()
            .flex_none()
            .flex()
            .items_center()
            .gap(px(2.))
            .child(
                ibtn(
                    "quick-theme",
                    if light { "moon" } else { "sun" },
                    16.,
                    false,
                )
                .tooltip(move |window, cx| {
                    Tooltip::new(if light {
                        tr("Switch to dark mode")
                    } else {
                        tr("Switch to light mode")
                    })
                    .build(window, cx)
                })
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.set_appearance(Some(if light { "dark" } else { "light" }), None, cx)
                })),
            )
            .child(
                div()
                    .id("quick-lang")
                    .h(px(26.))
                    .px(px(7.))
                    .flex()
                    .items_center()
                    .rounded(px(5.))
                    .cursor_pointer()
                    .text_size(px(12.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .text_color(c(TX2))
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                    .child(if vi { "VI" } else { "EN" })
                    .tooltip(move |window, cx| {
                        Tooltip::new(if vi {
                            crate::i18n::tr("Switch to English")
                        } else {
                            crate::i18n::tr("Chuyển sang tiếng Việt")
                        })
                        .build(window, cx)
                    })
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.set_appearance(None, Some(if vi { "en" } else { "vi" }), cx)
                    })),
            )
            .into_any_element()
    }

    /// It is also the window's title bar (titlebar.rs): its controls are wrapped in `control`, the rest moves the window. What
    /// does not fit a narrow window is left out (`Fit`).
    pub(super) fn top_bar(&mut self, window: &Window, cx: &mut Context<Self>) -> AnyElement {
        use super::titlebar::control;
        let has_model = self.model.is_some();
        let (left, right) = super::titlebar::insets(window);
        let fit = super::titlebar::Fit::of(window);
        let mut bar = div()
            .h(px(TOP_H))
            .flex_none()
            .flex()
            .items_center()
            .gap(px(if fit.auto { 10. } else { 5. }))
            .pl(px(left))
            .pr(px(12. + right))
            .relative()
            .overflow_hidden()
            .bg(c(S1))
            .border_b_1()
            .border_color(c(LINE))
            .children(self.title_drag_area(window, cx))
            .child(super::tour::track("topbar"))
            .child(control(
                div()
                    .id("home")
                    .w(px(RAIL_W))
                    .h(px(TOP_H))
                    .flex_none()
                    .flex()
                    .items_center()
                    .justify_center()
                    .cursor_pointer()
                    .text_color(c(ACC))
                    .child(icon("logo", 22.))
                    // the start page over the open model: it keeps its terminals; Esc or "Back to the model" returns
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.show_start_page(window, cx)
                    })),
            ));
        let Some(m) = &self.model else {
            return bar
                .child(
                    div()
                        .text_size(px(14.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .child(crate::i18n::tr("LazyCAD")),
                )
                .child(div().flex_1())
                .child(control(self.appearance_switches(cx)))
                .into_any_element();
        };
        // Save state: a message of the last few seconds wins, then unsaved changes, else when the newest version was made
        let dirty =
            m.file.is_some() && m.base.as_deref() != Some(self.editor.read(cx).value().as_ref());
        let (state_dot, state_text) = if self.status_shown {
            (TX3, self.status.to_string())
        } else if dirty {
            (WARN, crate::i18n::tr("Unsaved changes").to_string())
        } else {
            let when = m
                .versions
                .first()
                .and_then(|v| crate::timefmt::when_text(&v.date, crate::timefmt::now_unix()));
            (
                OK,
                when.map_or_else(
                    || crate::i18n::tr("Saved").to_string(),
                    |w| crate::tf!("Saved \u{b7} {}", w),
                ),
            )
        };
        let save_state = div()
            .flex()
            .items_center()
            .gap(px(7.))
            .min_w_0()
            .max_w(px(420.))
            .text_size(px(12.))
            .text_color(c(TX2))
            .child(
                div()
                    .size(px(7.))
                    .flex_none()
                    .rounded_full()
                    .bg(c(state_dot)),
            )
            .when(fit.all || self.status_shown, |d| {
                d.child(div().truncate().child(state_text))
            });
        bar = bar
            .child(
                div().min_w(px(40.)).occlude().child(
                    div()
                        .id("docname")
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .h(px(30.))
                        .px(px(8.))
                        .ml(px(-8.))
                        .rounded(px(6.))
                        .cursor_pointer()
                        .text_color(c(TX2))
                        .when(self.menu == Some(TopMenu::Doc), |d| d.bg(c(S3)))
                        .hover(|d| d.bg(c(S3)))
                        .child(
                            div()
                                .max_w(px(280.))
                                .truncate()
                                .text_size(px(14.))
                                .font_weight(FontWeight::SEMIBOLD)
                                .text_color(c(TX))
                                .child(m.name.clone()),
                        )
                        .child(icon("down", 14.))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.menu = (this.menu != Some(TopMenu::Doc)).then_some(TopMenu::Doc);
                            cx.notify();
                        })),
                ),
            )
            .when(fit.auto, |d| d.child(save_state))
            .children(self.problems_badge(cx).map(control))
            .child(div().flex_1());

        // The build pill with Cancel / Build now and its menu (project_ops.rs)
        bar = bar
            .child(control(self.build_pill(fit, cx)))
            .child(div().flex_1());

        // Column switches: sidebar, code, agent
        let toggles = div()
            .flex_none()
            .flex()
            .items_center()
            .gap(px(2.))
            .p(px(2.))
            .border_1()
            .border_color(c(LINE2))
            .rounded(px(8.))
            .child(
                ibtn("lay-side", "sidel", 17., self.side.is_some()).on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        let next = if this.side.is_some() {
                            None
                        } else {
                            Some(Side::Files)
                        };
                        this.side = next;
                        cx.notify();
                    },
                )),
            )
            .child(
                ibtn("lay-code", "code", 16., self.code_open).on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        this.code_open = !this.code_open;
                        this.code_view = CodeView::Code;
                        cx.notify();
                    },
                )),
            )
            .child(
                ibtn("lay-agent", "panel", 17., self.agent_open).on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        this.agent_open = !this.agent_open;
                        cx.notify();
                    },
                )),
            );
        bar = bar
            .when(fit.columns, |d| d.child(control(toggles)))
            .when(fit.switches, |d| {
                d.child(control(self.appearance_switches(cx)))
            });

        let btn = |id: &'static str| {
            div()
                .id(id)
                .flex_none()
                .flex()
                .items_center()
                .gap(px(7.))
                .h(px(30.))
                .px(px(10.))
                .border_1()
                .border_color(c(LINE2))
                .rounded(px(6.))
                .cursor_pointer()
                .text_size(px(13.))
                .hover(|d| d.bg(c(S3)))
        };
        bar = bar
            .when(fit.files, |d| {
                d.child(control(
                    btn("import")
                        .child(icon("import", 15.))
                        .when(fit.words, |d| d.child(crate::i18n::tr("Import")))
                        .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                            this.import_clicked(window, cx)
                        })),
                ))
                .child(control(
                    btn("export")
                        .when(self.menu == Some(TopMenu::Export), |d| d.bg(c(S3)))
                        .child(icon("export", 15.))
                        .when(fit.words, |d| d.child(crate::i18n::tr("Export")))
                        .child(icon("down", 13.))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.menu =
                                (this.menu != Some(TopMenu::Export)).then_some(TopMenu::Export);
                            cx.notify();
                        })),
                ))
            })
            .child(control(
                div()
                    .id("save")
                    .flex_none()
                    .flex()
                    .items_center()
                    .gap(px(10.))
                    .h(px(30.))
                    .px(px(12.))
                    .rounded(px(6.))
                    .bg(c(ACC))
                    .text_color(c(0x1b1206))
                    .text_size(px(13.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .cursor_pointer()
                    .hover(|d| d.bg(c(0xf5a84f)))
                    .child(crate::i18n::tr("Save"))
                    .when(fit.all, |d| {
                        d.child(
                            div()
                                .text_size(px(11.))
                                .font_weight(FontWeight::MEDIUM)
                                .text_color(c(0x5a3a12))
                                .child(SAVE_KEYS),
                        )
                    })
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.save_model_clicked(false, window, cx)
                    })),
            ));
        let _ = has_model;
        bar.into_any_element()
    }

    /// The rail: work on the model, results of the agent, rules for the agent; help and settings at the bottom.
    fn rail(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div()
            .w(px(RAIL_W))
            .flex_none()
            .h_full()
            .flex()
            .flex_col()
            .items_center()
            .gap(px(4.))
            .py(px(8.))
            .bg(c(S1))
            .border_r_1()
            .border_color(c(LINE));
        let sep = || {
            div()
                .w(px(32.))
                .h(px(1.))
                .bg(c(0x3d444e))
                .my(px(8.))
                .flex_none()
        };
        let item = |id: &'static str, name: &'static str, label: &'static str, on: bool| {
            div()
                .id(id)
                .w(px(50.))
                .h(px(52.))
                .flex_none()
                .flex()
                .flex_col()
                .items_center()
                .justify_center()
                .gap(px(4.))
                .rounded(px(8.))
                .cursor_pointer()
                .text_color(if on { c(ACC_TX) } else { c(TX2) })
                .when(on, |d| d.bg(c(S3)))
                .hover(|d| d.bg(c(S2)).text_color(if on { c(ACC_TX) } else { c(TX) }))
                .child(icon(name, 20.))
                .child(div().text_size(px(10.)).whitespace_nowrap().child(label))
        };
        let on_side = |s: Side, this: &Self| {
            this.side == Some(s) && !this.settings_open && this.page.is_none()
        };
        let drawings_on = self.code_open && self.code_view == CodeView::Drawings;
        col = col
            .child(
                item(
                    "r-params",
                    "sliders",
                    crate::i18n::tr("Parameters"),
                    on_side(Side::Params, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Params, cx)),
                ),
            )
            .child(
                item(
                    "r-files",
                    "folder",
                    crate::i18n::tr("Files"),
                    on_side(Side::Files, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Files, cx)),
                ),
            )
            .child(sep())
            .child(
                item(
                    "r-analysis",
                    "gauge",
                    crate::i18n::tr("Analysis"),
                    on_side(Side::Analysis, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Analysis, cx)),
                ),
            )
            .child(
                item(
                    "r-anim",
                    "anim",
                    crate::i18n::tr("Animation"),
                    on_side(Side::Anim, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Anim, cx)),
                ),
            )
            .child(
                item(
                    "r-try",
                    "tryit",
                    crate::i18n::tr("Try it"),
                    on_side(Side::Try, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Try, cx)),
                ),
            )
            .child(
                item(
                    "r-make",
                    "make",
                    crate::i18n::tr("Make"),
                    on_side(Side::Make, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Make, cx)),
                ),
            )
            .child(
                item(
                    "r-drawings",
                    "drawing",
                    crate::i18n::tr("Drawings"),
                    drawings_on,
                )
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.settings_open = false;
                    this.page = None;
                    if this.code_open && this.code_view == CodeView::Drawings {
                        this.code_open = false;
                    } else {
                        this.code_open = true;
                        this.code_view = CodeView::Drawings;
                        this.refresh_lists();
                    }
                    cx.notify();
                })),
            )
            .child(sep())
            .child(
                item(
                    "r-skills",
                    "book",
                    crate::i18n::tr("Skills"),
                    on_side(Side::Skills, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Skills, cx)),
                ),
            )
            .child(div().flex_1())
            .child(
                item(
                    "r-help",
                    "help",
                    crate::i18n::tr("Help"),
                    self.page == Some(panels::Page::Help),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.show_page(panels::Page::Help, cx)
                    }),
                ),
            )
            .child(
                item(
                    "r-settings",
                    "cog",
                    crate::i18n::tr("Settings"),
                    self.settings_open,
                )
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.settings_open = !this.settings_open;
                    this.page = None;
                    cx.notify();
                })),
            );
        col.into_any_element()
    }

    /// Header of a side panel: bold title, optional count, and the close button.
    pub(super) fn side_header(&self, title: &str, cx: &mut Context<Self>) -> gpui::Div {
        div()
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
                    .child(title.to_string()),
            )
            .child(div().flex_1())
            .child(small_ibtn("side-close", "x").on_click(cx.listener(
                |this, _: &ClickEvent, _, cx| {
                    this.side = None;
                    cx.notify();
                },
            )))
    }

    pub(super) fn placeholder_panel(
        &self,
        title: &str,
        text: &str,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.side_header(title, cx))
            .child(
                div()
                    .p(px(14.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(text.to_string()),
            )
            .into_any_element()
    }

    /// The content of a side panel without its fixed-width frame (the compact layout gives it the whole window).
    pub(super) fn side_inner(
        &mut self,
        side: Side,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        match side {
            Side::Files => self.tree_side(window, cx),
            Side::Params => self.params_panel(window, cx),
            Side::Analysis => self.analysis_panel(cx),
            Side::Make => self.make_panel(window, cx),
            Side::Try => self.try_panel(cx),
            Side::Anim => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header(crate::i18n::tr("Animations"), cx))
                .child(self.anim_player(cx))
                .child(
                    div()
                        .id("anim-scroll")
                        .flex_1()
                        .overflow_y_scroll()
                        .child(self.anim_panel(cx)),
                )
                .into_any_element(),
            Side::Skills => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header(crate::i18n::tr("Skills"), cx))
                .child(
                    div()
                        .id("skills-scroll")
                        .flex_1()
                        .overflow_y_scroll()
                        .child(self.skills_side(window, cx)),
                )
                .into_any_element(),
            Side::Components => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header(crate::i18n::tr("Components"), cx))
                .child(
                    div()
                        .id("components-scroll")
                        .flex_1()
                        .overflow_y_scroll()
                        .child(self.components_side(window, cx)),
                )
                .into_any_element(),
        }
    }

    pub(super) fn side_panel(
        &mut self,
        side: Side,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let inner = self.side_inner(side, window, cx);
        div()
            .w(px(SIDE_W))
            .flex_none()
            .h_full()
            .bg(c(S1))
            .border_r_1()
            .border_color(c(LINE))
            .overflow_hidden()
            .child(inner)
            .child(super::tour::track("side"))
            .into_any_element()
    }

    /// The code column (Ctrl 2 in the Electron app): code, terminal, or the drawings document.
    fn code_column(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let inner = match self.code_view {
            CodeView::Code => self.center_panel(window, cx),
            CodeView::Drawings => self.drawings_view(window, cx),
        };
        div()
            .w(px(EDITOR_W))
            .flex_none()
            .h_full()
            .bg(c(TERM))
            .border_r_1()
            .border_color(c(LINE))
            .overflow_hidden()
            .child(inner)
            .child(super::tour::track("code"))
            .into_any_element()
    }

    /// Version strip under the viewer: a dot per saved version, the newest at the right ("Now").
    pub(super) fn history_strip(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let strip = div()
            .h(px(44.))
            .flex_none()
            .flex()
            .items_center()
            .gap(px(14.))
            .px(px(18.))
            .bg(c(S1))
            .border_t_1()
            .border_color(c(LINE))
            .child(super::tour::track("history"));
        let Some(m) = &self.model else {
            return strip.into_any_element();
        };
        let n = m.versions.len();
        let mut dots = div().flex_1().h(px(20.)).flex().items_center().relative();
        dots = dots.child(
            div()
                .absolute()
                .left_0()
                .right_0()
                .top(px(9.))
                .h(px(2.))
                .rounded_full()
                .bg(c(LINE2)),
        );
        // oldest first (GitRepo::log order), evenly spread, then the live "Now" dot; the line is the time axis.
        // The violet dot is the version being previewed, the orange "Now" dot is the model itself (as `versions.ts`).
        let shown = super::viewer_ext::showing_version();
        let mut row = div()
            .w_full()
            .flex()
            .items_center()
            .justify_between()
            .relative();
        for (i, v) in m.versions.iter().enumerate() {
            let hash = v.hash.clone();
            let cur = shown.as_deref() == Some(v.hash.as_str());
            // date and subject on hover, as the dots of `versions.ts` have a title
            let tip = format!(
                "{}\n{}",
                crate::timefmt::when_text(&v.date, crate::timefmt::now_unix())
                    .unwrap_or_else(|| v.date.clone()),
                v.subject
            );
            row = row.child(
                div()
                    .id(("version", i))
                    .size(px(14.))
                    .flex()
                    .items_center()
                    .justify_center()
                    .cursor_pointer()
                    .tooltip(move |window, cx| Tooltip::new(tip.clone()).build(window, cx))
                    .child(
                        div()
                            .size(px(if cur { 12. } else { 8. }))
                            .rounded_full()
                            .bg(c(if cur { VIO } else { TX2 }))
                            .when(cur, |d| d.border_2().border_color(ca(VIO, 0.35)))
                            .when(!cur, |d| d.hover(|d| d.bg(c(VIO)))),
                    )
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        let _ = window;
                        this.preview_version(hash.clone(), cx)
                    })),
            );
        }
        let now_cur = shown.is_none();
        row = row.child(
            div()
                .id("version-now")
                .h(px(18.))
                .flex()
                .items_center()
                .gap(px(8.))
                .cursor_pointer()
                .child(
                    div()
                        .size(px(14.))
                        .rounded_full()
                        .bg(c(BG))
                        .border_2()
                        .border_color(c(if now_cur { ACC } else { TX3 }))
                        .flex()
                        .items_center()
                        .justify_center()
                        .child(div().size(px(5.)).rounded_full().bg(c(if now_cur {
                            ACC
                        } else {
                            TX3
                        }))),
                )
                .child(
                    div()
                        .text_size(px(12.))
                        .font_weight(FontWeight::MEDIUM)
                        .text_color(c(if now_cur { ACC_TX } else { TX2 }))
                        .child(crate::i18n::tr("Now")),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.viewer_back_to_model(cx))),
        );
        dots = dots.child(row);
        strip
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_color(c(TX2))
                    .child(icon("history", 16.))
                    .child(
                        div()
                            .font_weight(FontWeight::MEDIUM)
                            .child(crate::i18n::tr("History")),
                    ),
            )
            .child(dots)
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(10.))
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    // a version preview or file conversion is running: the same Cancel as the busy card, Esc works too
                    .when(super::viewer_ext::loading(), |d| {
                        d.child(
                            div()
                                .id("history-cancel")
                                .h(px(22.))
                                .px(px(8.))
                                .flex()
                                .items_center()
                                .rounded(px(5.))
                                .cursor_pointer()
                                .text_color(c(ACC_TX))
                                .border_1()
                                .border_color(acc_line())
                                .tooltip(|window, cx| {
                                    Tooltip::new(crate::i18n::tr("Cancel loading (Esc)"))
                                        .build(window, cx)
                                })
                                .child(crate::i18n::tr("Cancel loading"))
                                .on_click(
                                    cx.listener(|this, _: &ClickEvent, _, cx| this.cancel_load(cx)),
                                ),
                        )
                    })
                    .child(if n == 0 {
                        String::new()
                    } else {
                        crate::tf!("{} versions", n + 1)
                    }),
            )
            .into_any_element()
    }

    /// The start page, when no model is open or the logo was clicked (start_ui.rs).
    pub(super) fn start_page(&mut self, cx: &mut Context<Self>) -> AnyElement {
        // The start page carries its own focus and key context: the Esc binding ("StartPage",
        // shortcuts.rs) goes back to the model from here, and the focus makes the context reach
        // the key dispatch (seen broken 2026-12-14: Esc did nothing on the start page).
        div()
            .key_context("StartPage")
            .track_focus(&self.keys.start_focus)
            .child(self.start_page_ui(cx))
            .into_any_element()
    }

    /// The agent column: the LazyCAD AI chat of the open model.
    fn agent_column(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let chat = self.agent_area(window, cx);
        let mut taken = RAIL_W;
        if self.side.is_some() {
            taken += SIDE_W;
        }
        if self.code_open && self.model.is_some() {
            taken += EDITOR_W;
        }
        let width = agent_width(f32::from(window.viewport_size().width) - taken);
        div()
            .w(px(width))
            .flex_none()
            .h_full()
            .bg(c(S1))
            .border_l_1()
            .border_color(c(LINE))
            .overflow_hidden()
            .child(chat)
            .child(super::tour::track("agent"))
            .into_any_element()
    }

    /// Drop-down of the top bar, drawn over everything with a backdrop that closes it.
    fn menu_overlay(&mut self, window: &Window, cx: &mut Context<Self>) -> Option<AnyElement> {
        let (left, right) = super::titlebar::insets(window);
        let fit = super::titlebar::Fit::of(window);
        let menu = self.menu?;
        let entry = |id: gpui::ElementId, label: &str| {
            div()
                .id(id)
                .h(px(30.))
                .px(px(12.))
                .flex()
                .items_center()
                .rounded(px(5.))
                .cursor_pointer()
                .hover(|d| d.bg(c(S3)))
                .child(label.to_string())
        };
        let mut panel = div()
            .absolute()
            .top(px(TOP_H - 4.))
            .w(px(260.))
            .p(px(6.))
            .flex()
            .flex_col()
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2))
            .shadow_lg()
            .text_size(px(13.))
            .occlude();
        match menu {
            TopMenu::Doc => {
                panel = panel
                    .left(px(left + RAIL_W))
                    .child(
                        entry("m-new".into(), crate::i18n::tr("New model")).on_click(cx.listener(
                            |this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.new_model(window, cx)
                            },
                        )),
                    )
                    .child(
                        entry("m-open".into(), crate::i18n::tr("Open file ...")).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.open_file_dialog(window, cx)
                            }),
                        ),
                    )
                    .child(
                        entry("m-folder".into(), crate::i18n::tr("Open folder ...")).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.open_folder_dialog(window, cx)
                            }),
                        ),
                    )
                    .child(
                        entry("m-cq".into(), crate::i18n::tr("From CadQuery script ...")).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.new_from_cadquery(window, cx)
                            }),
                        ),
                    )
                    .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
                    .when(!fit.files, |d| {
                        d.child(
                            entry("m-import".into(), crate::i18n::tr("Import")).on_click(
                                cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.menu = None;
                                    this.import_clicked(window, cx)
                                }),
                            ),
                        )
                        .child(
                            entry("m-export".into(), crate::i18n::tr("Export")).on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.menu = Some(TopMenu::Export);
                                    cx.notify();
                                }),
                            ),
                        )
                    })
                    .child(
                        entry("m-saveas".into(), crate::i18n::tr("Save as ...")).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.save_model_clicked(true, window, cx)
                            }),
                        ),
                    );
                let current = self.model.as_ref().map(|m| m.id.clone());
                let mut recents = Vec::new();
                for (i, p) in self.projects.iter().enumerate().take(8) {
                    if Some(&p.id) == current.as_ref() {
                        continue;
                    }
                    let id = p.id.clone();
                    recents.push(
                        entry(("m-recent", i).into(), &p.name)
                            .text_color(c(TX2))
                            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.open_model(&id, window, cx)
                            })),
                    );
                }
                if !recents.is_empty() {
                    panel = panel
                        .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
                        .child(
                            div()
                                .px(px(12.))
                                .py(px(4.))
                                .text_size(px(11.))
                                .text_color(c(TX3))
                                .child(crate::i18n::tr("Recent")),
                        )
                        .children(recents);
                }
            }
            TopMenu::Export => {
                // taller than a small window: it scrolls
                let room = window.viewport_size().height - px(TOP_H + 24.);
                let menu = self.export_menu(div().flex().flex_col(), cx);
                panel = panel
                    .right(px(right + if fit.all { 130. } else { 96. }))
                    .w(px(340.))
                    .child(
                        div()
                            .id("export-scroll")
                            .max_h(room)
                            .overflow_y_scroll()
                            .child(menu),
                    );
            }
            TopMenu::Files => {
                panel = self.files_dialog(panel.left(px(RAIL_W + 40.)), cx);
            }
        }
        Some(
            div()
                .absolute()
                .inset_0()
                .on_mouse_down(
                    MouseButton::Left,
                    cx.listener(|this, _, _, cx| {
                        this.menu = None;
                        cx.notify();
                    }),
                )
                .child(panel)
                .into_any_element(),
        )
    }

    /// The whole window body below the top bar (the non-compact layout).
    pub(super) fn body(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let top = self.top_bar(window, cx);
        if (self.model.is_none() || self.keys.show_start)
            && !self.settings_open
            && self.page.is_none()
        {
            return div()
                .size_full()
                .flex()
                .flex_col()
                .child(top)
                .child(div().flex_1().min_h_0().child(self.start_page(cx)))
                .into_any_element();
        }
        let rail = self.rail(cx);
        let mut row = div().flex_1().min_h_0().flex().child(rail);
        if let Some(side) = self.side {
            row = row.child(self.side_panel(side, window, cx));
        }
        if self.code_open && self.model.is_some() {
            row = row.child(self.code_column(window, cx));
        }
        let main: AnyElement = if self.settings_open {
            div()
                .size_full()
                .overflow_hidden()
                .child(self.settings_panel(false, cx))
                .into_any_element()
        } else if let Some(p) = self.page {
            let panel = match p {
                panels::Page::Help => self.help_panel(window, cx),
                panels::Page::Components => self.components_side(window, cx),
                panels::Page::Skills => self.skills_side(window, cx),
                panels::Page::Animations => self.anim_panel(cx),
                panels::Page::Drawings => self.drawings_view(window, cx),
            };
            div()
                .size_full()
                .overflow_hidden()
                .child(panel)
                .into_any_element()
        } else {
            match &self.viewer {
                Some(v) => {
                    let app = cx.entity();
                    div()
                        .size_full()
                        .child(v.element())
                        // measures where the 3D view is: the tools' panels stand at its bottom left until they are dragged
                        .child(
                            gpui::canvas(
                                move |b, _, cx| {
                                    let r = super::floating::Rect {
                                        x: f32::from(b.origin.x),
                                        y: f32::from(b.origin.y),
                                        w: f32::from(b.size.width),
                                        h: f32::from(b.size.height),
                                    };
                                    app.update(cx, |this, cx| this.set_viewer_area(r, cx));
                                },
                                |_, _, _, _| {},
                            )
                            .absolute()
                            // without an offset an absolute child stands where the flow would put it: below the view
                            .top_0()
                            .left_0()
                            .size_full(),
                        )
                        .into_any_element()
                }
                None => div()
                    .child(crate::i18n::tr(
                        "The viewer could not start on this system.",
                    ))
                    .into_any_element(),
            }
        };
        let history = self.history_strip(cx);
        row = row.child(
            div()
                .flex_1()
                .min_w_0()
                .h_full()
                .flex()
                .flex_col()
                .child(
                    div()
                        .w_full()
                        .flex_1()
                        .min_h_0()
                        .bg(c(BG))
                        .child(main)
                        .child(super::tour::track("viewer")),
                )
                .child(history),
        );
        if self.agent_open {
            row = row.child(self.agent_column(window, cx));
        }
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(top)
            .child(row)
            .into_any_element()
    }

    /// The overlay drawn over the window (drop-down menus).
    pub(super) fn overlays(
        &mut self,
        window: &Window,
        cx: &mut Context<Self>,
    ) -> Option<AnyElement> {
        self.menu_overlay(window, cx)
    }
}

#[allow(dead_code)]
fn _colors(_: &Context<SomaApp>) -> (gpui::Hsla, gpui::Hsla, gpui::Hsla, gpui::Hsla) {
    (acc_line(), ca(ACC, 0.1), c(ERR), c(WARN))
}
