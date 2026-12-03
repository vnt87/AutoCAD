//! The window's skeleton, after the Electron app (`index.html`, `style.css`): a 44 px top bar, the 60 px rail, an optional
//! side panel, an optional code column, the viewer with the history strip under it, and the agent column on the right.
//! Child module of `app` so it can use `SomaApp`'s private state.

use super::{SomaApp, panels};
use crate::icons::icon;
use crate::theme::{
    ACC, ACC_TX, AGENT_W, BG, EDITOR_W, ERR, LINE, LINE2, OK, RAIL_W, S1, S2, S3, SIDE_W, TERM,
    TOP_H, TX, TX2, TX3, VIO, WARN, acc_line, acc_tint, c, ca,
};
use gpui::{
    AnyElement, ClickEvent, Context, FontWeight, InteractiveElement as _, IntoElement, MouseButton,
    ParentElement, Stateful, StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use gpui_component::{
    Sizable as _,
    button::{Button, ButtonVariants as _},
};
use soma_core::files::FileNode;

/// What the side panel (next to the rail) shows.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Side {
    Params,
    Files,
    Analysis,
    Anim,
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

fn ext_icon(name: &str) -> &'static str {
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

impl SomaApp {
    /// Something draws over the viewer area, so the native webview must not (it would cover it).
    pub(super) fn overlay_open(&self) -> bool {
        self.menu.is_some() || self.settings_open || self.page.is_some()
    }

    pub(super) fn toggle_side(&mut self, s: Side, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = None;
        self.side = if self.side == Some(s) { None } else { Some(s) };
        if matches!(self.side, Some(Side::Anim | Side::Skills | Side::Components)) {
            self.refresh_lists();
        }
        if self.side == Some(Side::Analysis) {
            self.analysis_refresh();
        }
        if self.side == Some(Side::Anim) {
            self.anim_refresh();
        }
        cx.notify();
    }

    pub(super) fn top_bar(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let has_model = self.model.is_some();
        let mut bar = div()
            .h(px(TOP_H))
            .flex_none()
            .flex()
            .items_center()
            .gap(px(10.))
            .pr(px(12.))
            .bg(c(S1))
            .border_b_1()
            .border_color(c(LINE))
            .child(super::tour::track("topbar"))
            .child(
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
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.menu = None;
                        this.settings_open = false;
                        this.page = None;
                        if this.model.is_some() {
                            this.close_model(cx);
                        }
                        cx.notify();
                    })),
            );
        let Some(m) = &self.model else {
            return bar
                .child(
                    div()
                        .text_size(px(14.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .child("SOMA"),
                )
                .into_any_element();
        };
        // Save state: a message of the last few seconds wins, then unsaved changes, else when the newest version was made
        let dirty =
            m.file.is_some() && m.base.as_deref() != Some(self.editor.read(cx).value().as_ref());
        let (state_dot, state_text) = if self.status_shown {
            (TX3, self.status.to_string())
        } else if dirty {
            (WARN, "Unsaved changes".to_string())
        } else {
            let when = m
                .versions
                .first()
                .and_then(|v| crate::timefmt::when_text(&v.date, crate::timefmt::now_unix()));
            (
                OK,
                when.map_or_else(|| "Saved".to_string(), |w| format!("Saved \u{b7} {w}")),
            )
        };
        let save_state = div()
            .flex()
            .items_center()
            .gap(px(7.))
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
            .child(div().truncate().child(state_text));
        bar = bar
            .child(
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
            )
            .child(save_state)
            .child(div().flex_1());

        // The build pill: a dot for the state, what happened, and the number of parts
        let (dot, label, detail) = if self.building {
            (ACC, "Building", String::new())
        } else if self.build_failed {
            (ERR, "Build failed", String::new())
        } else if self.parts.is_empty() {
            (TX3, "Not built", String::new())
        } else {
            let mut d = format!(
                "{} part{}",
                self.parts.len(),
                if self.parts.len() == 1 { "" } else { "s" }
            );
            if let Some(s) = self.last_build_secs {
                d.push_str(&format!(" \u{b7} {s:.1} s"));
            }
            (OK, "Built", d)
        };
        let failed = self.build_failed && !self.building;
        let auto = self.auto_build;
        bar = bar
            .child(
                div()
                    .id("build-pill")
                    .flex_none()
                    .flex()
                    .items_center()
                    .h(px(30.))
                    .rounded(px(15.))
                    .border_1()
                    .border_color(if failed { ca(ERR, 0.5) } else { c(LINE2) })
                    .bg(if failed { ca(ERR, 0.08) } else { c(S2) })
                    .child(
                        div()
                            .id("build-main")
                            .flex()
                            .items_center()
                            .gap(px(8.))
                            .h(px(28.))
                            .px(px(12.))
                            .rounded(px(15.))
                            .cursor_pointer()
                            .hover(|d| d.bg(c(S3)))
                            .child(div().size(px(8.)).rounded_full().bg(c(dot)))
                            .child(
                                div()
                                    .text_size(px(13.))
                                    .font_weight(FontWeight::MEDIUM)
                                    .child(label),
                            )
                            .when(!detail.is_empty(), |d| {
                                d.child(div().text_size(px(13.)).text_color(c(TX2)).child(detail))
                            })
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.build(cx))),
                    )
                    .child(div().w(px(1.)).h(px(16.)).bg(c(LINE2)))
                    .child(
                        div()
                            .id("build-auto")
                            .flex()
                            .items_center()
                            .gap(px(6.))
                            .h(px(28.))
                            .pl(px(10.))
                            .pr(px(12.))
                            .rounded_r(px(15.))
                            .cursor_pointer()
                            .text_size(px(13.))
                            .text_color(c(TX2))
                            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                            .child(icon("refresh", 14.))
                            .child(if auto { "Auto on" } else { "Auto off" })
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.auto_build = !this.auto_build;
                                cx.notify();
                            })),
                    ),
            )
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
        bar = bar.child(toggles);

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
            .child(
                btn("import")
                    .child(icon("import", 15.))
                    .child("Import")
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.import_clicked(window, cx)
                    })),
            )
            .child(
                btn("export")
                    .when(self.menu == Some(TopMenu::Export), |d| d.bg(c(S3)))
                    .child(icon("export", 15.))
                    .child("Export")
                    .child(icon("down", 13.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.menu = (this.menu != Some(TopMenu::Export)).then_some(TopMenu::Export);
                        cx.notify();
                    })),
            )
            .child(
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
                    .child("Save")
                    .child(
                        div()
                            .text_size(px(11.))
                            .font_weight(FontWeight::MEDIUM)
                            .text_color(c(0x5a3a12))
                            .child(SAVE_KEYS),
                    )
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.save_model_clicked(false, window, cx)
                    })),
            );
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
                    "Parameters",
                    on_side(Side::Params, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Params, cx)),
                ),
            )
            .child(
                item("r-files", "folder", "Files", on_side(Side::Files, self)).on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Files, cx)),
                ),
            )
            .child(sep())
            .child(
                item(
                    "r-analysis",
                    "gauge",
                    "Analysis",
                    on_side(Side::Analysis, self),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Analysis, cx)),
                ),
            )
            .child(
                item("r-anim", "anim", "Animation", on_side(Side::Anim, self)).on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Anim, cx)),
                ),
            )
            .child(
                item("r-drawings", "drawing", "Drawings", drawings_on).on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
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
                    },
                )),
            )
            .child(sep())
            .child(
                item("r-skills", "book", "Skills", on_side(Side::Skills, self)).on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| this.toggle_side(Side::Skills, cx)),
                ),
            )
            .child(div().flex_1())
            .child(
                item(
                    "r-help",
                    "help",
                    "Help",
                    self.page == Some(panels::Page::Help),
                )
                .on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.show_page(panels::Page::Help, cx)
                    }),
                ),
            )
            .child(
                item("r-settings", "cog", "Settings", self.settings_open).on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        this.settings_open = !this.settings_open;
                        this.page = None;
                        cx.notify();
                    },
                )),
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

    pub(super) fn placeholder_panel(&self, title: &str, text: &str, cx: &mut Context<Self>) -> AnyElement {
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

    /// The file tree of the open model.
    fn files_side(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut list = div()
            .id("ftree")
            .flex_1()
            .overflow_y_scroll()
            .py(px(8.))
            .flex()
            .flex_col();
        if let Some(m) = &self.model {
            let mut rows: Vec<(usize, FileNode)> = Vec::new();
            Self::rows(&m.tree, &m.expanded, 0, &mut rows);
            let current = m.file.clone();
            for (i, (depth, n)) in rows.into_iter().enumerate() {
                let path = n.path.clone();
                let selected = current.as_deref() == Some(n.path.as_str());
                let open = m.expanded.contains(&n.path);
                let name = n.name.clone();
                let is_dir = n.dir;
                list = list.child(
                    div()
                        .id(("file", i))
                        .h(px(26.))
                        .mx(px(6.))
                        .pl(px(8. + 14. * depth as f32))
                        .pr(px(8.))
                        .flex()
                        .items_center()
                        .gap(px(8.))
                        .rounded(px(6.))
                        .cursor_pointer()
                        .whitespace_nowrap()
                        .text_color(if selected { c(ACC_TX) } else { c(TX) })
                        .when(selected, |d| d.bg(acc_tint()))
                        .hover(|d| if selected { d } else { d.bg(c(S3)) })
                        .child(
                            div()
                                .w(px(12.))
                                .flex_none()
                                .text_color(c(TX3))
                                .when(is_dir, |d| {
                                    d.child(icon(if open { "down" } else { "right" }, 12.))
                                }),
                        )
                        .child(
                            div()
                                .text_color(if is_dir { c(TX2) } else { c(TX3) })
                                .child(icon(if is_dir { "folder" } else { ext_icon(&name) }, 15.)),
                        )
                        .child(div().overflow_hidden().text_ellipsis().child(name))
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            if is_dir {
                                this.toggle_dir(&path, cx)
                            } else {
                                this.open_file(&path, window, cx);
                                this.code_open = true;
                                this.code_view = CodeView::Code;
                            }
                        })),
                );
            }
        }
        div()
            .size_full()
            .flex()
            .flex_col()
            .child(self.side_header("Files", cx).child(
                small_ibtn("files-components", "pkg").on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| this.toggle_side(Side::Components, cx),
                )),
            ))
            .child(list)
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
            Side::Files => self.files_side(cx),
            Side::Params => self.params_panel(window, cx),
            Side::Analysis => self.analysis_panel(cx),
            Side::Anim => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header("Animations", cx))
                .child(self.anim_player(cx))
                .child(div().id("anim-scroll").flex_1().overflow_y_scroll().child(self.anim_panel(cx)))
                .into_any_element(),
            Side::Skills => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header("Skills", cx))
                .child(div().id("skills-scroll").flex_1().overflow_y_scroll().child(self.skills_side(window, cx)))
                .into_any_element(),
            Side::Components => div()
                .size_full()
                .flex()
                .flex_col()
                .child(self.side_header("Components", cx))
                .child(div().id("components-scroll").flex_1().overflow_y_scroll().child(self.components_side(window, cx)))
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
            row = row.child(
                div()
                    .id(("version", i))
                    .size(px(14.))
                    .flex()
                    .items_center()
                    .justify_center()
                    .cursor_pointer()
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
                        .child(
                            div()
                                .size(px(5.))
                                .rounded_full()
                                .bg(c(if now_cur { ACC } else { TX3 })),
                        ),
                )
                .child(
                    div()
                        .text_size(px(12.))
                        .font_weight(FontWeight::MEDIUM)
                        .text_color(c(if now_cur { ACC_TX } else { TX2 }))
                        .child("Now"),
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
                    .child(div().font_weight(FontWeight::MEDIUM).child("History")),
            )
            .child(dots)
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(10.))
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(if n == 0 {
                        String::new()
                    } else {
                        format!("{} versions", n + 1)
                    }),
            )
            .into_any_element()
    }

    /// The start page, when no model is open.
    pub(super) fn start_page(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut recent = div().flex().flex_col().gap(px(2.)).w_full();
        for (i, p) in self.projects.iter().enumerate() {
            let id = p.id.clone();
            let missing = p.missing;
            recent = recent.child(
                div()
                    .id(("recent", i))
                    .h(px(34.))
                    .px(px(10.))
                    .flex()
                    .items_center()
                    .gap(px(10.))
                    .rounded(px(6.))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S2)))
                    .child(div().text_color(c(TX3)).child(icon("cube", 16.)))
                    .child(div().flex_1().truncate().child(p.name.clone()))
                    .when(missing, |d| {
                        d.child(
                            div()
                                .text_size(px(11.))
                                .text_color(c(WARN))
                                .child("missing"),
                        )
                    })
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        this.open_model(&id, window, cx)
                    })),
            );
        }
        let tutorial = self.tutorial_card(cx);
        div()
            .id("start")
            .size_full()
            .overflow_y_scroll()
            .bg(c(BG))
            .flex()
            .justify_center()
            .child(
                div()
                    .w(px(560.))
                    .py(px(64.))
                    .flex()
                    .flex_col()
                    .gap(px(18.))
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap(px(12.))
                            .child(div().text_color(c(ACC)).child(icon("logo", 30.)))
                            .child(
                                div()
                                    .text_size(px(22.))
                                    .font_weight(FontWeight::SEMIBOLD)
                                    .child("SOMA"),
                            ),
                    )
                    .child(
                        div()
                            .text_color(c(TX2))
                            .child("Design 3D models in CadQuery together with an agent."),
                    )
                    .child(
                        div()
                            .flex()
                            .gap(px(8.))
                            .child(Button::new("sp-new").primary().label("New model").on_click(
                                cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.new_model(window, cx)
                                }),
                            ))
                            .child(Button::new("sp-open").label("Open file ...").on_click(
                                cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.open_file_dialog(window, cx)
                                }),
                            ))
                            .child(Button::new("sp-folder").label("Open folder ...").on_click(
                                cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.open_folder_dialog(window, cx)
                                }),
                            )),
                    )
                    .children(tutorial)
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(TX3))
                            .font_weight(FontWeight::MEDIUM)
                            .child("Recent"),
                    )
                    .child(recent),
            )
            .into_any_element()
    }

    /// The agent column: the SOMA AI chat of the open model.
    fn agent_column(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let chat = self.agent_panel(window, cx);
        div()
            .w(px(AGENT_W))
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
    fn menu_overlay(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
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
                    .left(px(RAIL_W))
                    .child(entry("m-new".into(), "New model").on_click(cx.listener(
                        |this, _: &ClickEvent, window, cx| {
                            this.menu = None;
                            this.new_model(window, cx)
                        },
                    )))
                    .child(
                        entry("m-open".into(), "Open file ...").on_click(cx.listener(
                            |this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.open_file_dialog(window, cx)
                            },
                        )),
                    )
                    .child(
                        entry("m-folder".into(), "Open folder ...").on_click(cx.listener(
                            |this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.open_folder_dialog(window, cx)
                            },
                        )),
                    )
                    .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
                    .child(
                        entry("m-saveas".into(), "Save as ...").on_click(cx.listener(
                            |this, _: &ClickEvent, window, cx| {
                                this.menu = None;
                                this.save_model_clicked(true, window, cx)
                            },
                        )),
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
                                .child("Recent"),
                        )
                        .children(recents);
                }
            }
            TopMenu::Export => {
                panel = self.export_menu(panel.right(px(130.)), cx);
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
        let top = self.top_bar(cx);
        if self.model.is_none() && !self.settings_open && self.page.is_none() {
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
                .child(self.settings_panel(cx))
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
                Some(v) => div().size_full().child(v.view.clone()).into_any_element(),
                None => div()
                    .child("The viewer could not start on this system.")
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
                .child(div().flex_1().min_h_0().bg(c(BG)).child(main).child(super::tour::track("viewer")))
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
    pub(super) fn overlays(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        self.menu_overlay(cx)
    }
}

#[allow(dead_code)]
fn _colors(_: &Context<SomaApp>) -> (gpui::Hsla, gpui::Hsla, gpui::Hsla, gpui::Hsla) {
    (acc_line(), ca(ACC, 0.1), c(ERR), c(WARN))
}
