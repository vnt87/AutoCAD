//! Markup in the native view (NATIVE-VIEWER.md Phase 3.4): draw over the view, send the picture to the agent. The shapes and
//! the PNG are `viewer_rs::markup`; this file is the toolbar, the mouse and the strokes painted over the view.
//! A reduced port: see that module for what is not there (text, selecting and moving shapes, grid, blank sheet).

use super::*;
use crate::theme::{ACC, LINE, S1, S3, TX, TX2, acc_tint, c, ca};
use gpui::{AnyElement, PathBuilder, StatefulInteractiveElement as _};
use viewer_rs::markup::{self, PALETTE, Shape, Tool};

#[derive(Default)]
pub(super) struct MarkupUi {
    pub active: bool,
    tool: Option<Tool>,
    color: usize,
    shapes: Vec<Shape>,
    /// The shape being drawn (the mouse is down).
    live: Option<Shape>,
}

impl MarkupUi {
    pub(super) fn stroke_count(&self) -> usize {
        self.shapes.len()
    }
}

fn tool_label(t: Tool) -> String {
    match t {
        Tool::Pen => crate::i18n::tr("Pen"),
        Tool::Line => crate::i18n::tr("Line"),
        Tool::Arrow => crate::i18n::tr("Arrow"),
        Tool::Rect => crate::i18n::tr("Rectangle"),
        Tool::Ellipse => crate::i18n::tr("Ellipse"),
    }
    .to_string()
}

impl Viewport {
    pub(super) fn toggle_markup(&mut self, cx: &mut Context<Self>) {
        if self.scene.is_none() {
            return;
        }
        self.mk.active = !self.mk.active;
        self.mk.shapes.clear();
        self.mk.live = None;
        self.mk.tool.get_or_insert(Tool::Pen);
        // the view is frozen while drawing: no orbit, no pick, no measuring
        self.drag = None;
        self.post_markup_state();
        cx.notify();
    }

    /// The stroke count and the mode are in `stats` (the tour and the self tests read them there); nothing to post.
    fn post_markup_state(&self) {}

    fn local(&self, p: Point<Pixels>) -> (f32, f32) {
        (
            f32::from(p.x - self.origin.x),
            f32::from(p.y - self.origin.y),
        )
    }

    pub(super) fn markup_press(&mut self, p: Point<Pixels>, cx: &mut Context<Self>) {
        let at = self.local(p);
        let tool = self.mk.tool.unwrap_or(Tool::Pen);
        self.mk.live = Some(Shape {
            tool,
            color: PALETTE[self.mk.color % PALETTE.len()],
            pts: vec![at, at],
        });
        cx.notify();
    }

    pub(super) fn markup_drag(&mut self, p: Point<Pixels>, cx: &mut Context<Self>) {
        let at = self.local(p);
        if let Some(s) = &mut self.mk.live {
            if s.tool == Tool::Pen {
                // one sample every couple of pixels keeps the path light
                if s.pts
                    .last()
                    .is_none_or(|l| ((l.0 - at.0).powi(2) + (l.1 - at.1).powi(2)).sqrt() >= 2.0)
                {
                    s.pts.push(at);
                }
            } else if let Some(end) = s.pts.get_mut(1) {
                *end = at;
            }
            cx.notify();
        }
    }

    pub(super) fn markup_release(&mut self, cx: &mut Context<Self>) {
        if let Some(s) = self.mk.live.take() {
            if !markup::polylines(&s).is_empty() {
                self.mk.shapes.push(s);
                self.post_markup_state();
            }
        }
        cx.notify();
    }

    fn markup_undo(&mut self) {
        self.mk.shapes.pop();
        self.post_markup_state();
    }

    /// Sends the picture: the view as it is now with the shapes over it, as a PNG (the page's `markup_png`).
    fn markup_send(&mut self, cx: &mut Context<Self>) {
        use base64::Engine as _;
        let (w, h) = (self.size_px.0.max(1), self.size_px.1.max(1));
        let scale = self.scale;
        let Some(scene) = &mut self.scene else { return };
        let png = scene
            .render(w, h)
            .and_then(|(frame, _)| markup::png_with_shapes(&frame, &self.mk.shapes, scale));
        match png {
            Ok(bytes) => {
                let b64 = base64::engine::general_purpose::STANDARD.encode(bytes);
                self.post(
                    json!({"type": "markup_png", "data": format!("data:image/png;base64,{b64}")}),
                );
                self.mk.active = false;
                self.mk.shapes.clear();
                self.mk.live = None;
                self.post_markup_state();
            }
            Err(e) => self.fail(format!("markup: {e}")),
        }
        cx.notify();
    }

    /// Escape leaves the mode without sending.
    pub(super) fn markup_escape(&mut self, cx: &mut Context<Self>) {
        self.mk.active = false;
        self.mk.shapes.clear();
        self.mk.live = None;
        self.post_markup_state();
        cx.notify();
    }

    // ---- what is drawn --------------------------------------------------------------------------------------------

    /// The shapes painted over the view.
    pub(super) fn markup_strokes(&self) -> Option<AnyElement> {
        if !self.mk.active {
            return None;
        }
        let shapes: Vec<Shape> = self
            .mk
            .shapes
            .iter()
            .chain(self.mk.live.iter())
            .cloned()
            .collect();
        Some(
            gpui::canvas(
                |b, _, _| b,
                move |b, _, window, _| {
                    for s in &shapes {
                        for line in markup::polylines(s) {
                            let mut pb = PathBuilder::stroke(px(markup::LINE));
                            let mut first = true;
                            for (x, y) in line {
                                let pt = gpui::point(b.origin.x + px(x), b.origin.y + px(y));
                                if first {
                                    pb.move_to(pt);
                                    first = false;
                                } else {
                                    pb.line_to(pt);
                                }
                            }
                            if let Ok(path) = pb.build() {
                                window.paint_path(path, gpui::rgb(s.color));
                            }
                        }
                    }
                },
            )
            // the corner must be given: an absolute child without it is placed after its siblings
            .absolute()
            .top_0()
            .left_0()
            .size_full()
            .into_any_element(),
        )
    }

    fn mk_button(
        &self,
        id: &'static str,
        label: String,
        on: bool,
        cx: &mut Context<Self>,
        run: impl Fn(&mut Self, &mut Context<Self>) + 'static,
    ) -> AnyElement {
        div()
            .id(id)
            .flex()
            .items_center()
            .h(px(28.))
            .px_3()
            .rounded(px(7.))
            .cursor_pointer()
            .text_size(px(12.5))
            .text_color(if on { c(ACC) } else { c(TX2) })
            .bg(if on {
                acc_tint()
            } else {
                gpui::transparent_black()
            })
            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
            .on_click(cx.listener(move |this, _, _, cx| run(this, cx)))
            .child(label)
            .into_any_element()
    }

    /// The bar with the tools, the colours and the buttons, at the bottom of the view.
    pub(super) fn markup_bar(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        if !self.mk.active {
            return None;
        }
        let cur = self.mk.tool.unwrap_or(Tool::Pen);
        let mut bar = div()
            .flex()
            .flex_wrap()
            .justify_center()
            .items_center()
            .gap_1()
            .max_w(px(560.))
            .p_1()
            .rounded(px(10.))
            .bg(c(S1))
            .border_1()
            .border_color(c(LINE));
        for (id, t) in [
            ("mk-pen", Tool::Pen),
            ("mk-line", Tool::Line),
            ("mk-arrow", Tool::Arrow),
            ("mk-rect", Tool::Rect),
            ("mk-ellipse", Tool::Ellipse),
        ] {
            bar = bar.child(
                self.mk_button(id, tool_label(t), cur == t, cx, move |this, cx| {
                    this.mk.tool = Some(t);
                    cx.notify();
                }),
            );
        }
        let mut sw = div().flex().items_center().gap(px(6.)).px_2();
        for (i, col) in PALETTE.iter().copied().enumerate() {
            let on = self.mk.color % PALETTE.len() == i;
            sw = sw.child(
                div()
                    .id(("mk-color", i))
                    .size(px(16.))
                    .rounded_full()
                    .bg(c(col))
                    .border_2()
                    .border_color(if on { c(TX) } else { ca(TX, 0.15) })
                    .cursor_pointer()
                    .on_click(cx.listener(move |this, _, _, cx| {
                        this.mk.color = i;
                        cx.notify();
                    })),
            );
        }
        bar = bar
            .child(sw)
            .child(self.mk_button(
                "mk-undo",
                crate::i18n::tr("Undo").to_string(),
                false,
                cx,
                |this, cx| {
                    this.markup_undo();
                    cx.notify();
                },
            ))
            .child(self.mk_button(
                "mk-clear",
                crate::i18n::tr("Clear").to_string(),
                false,
                cx,
                |this, cx| {
                    this.mk.shapes.clear();
                    this.post_markup_state();
                    cx.notify();
                },
            ))
            .child(self.mk_button(
                "mk-cancel",
                crate::i18n::tr("Cancel").to_string(),
                false,
                cx,
                |this, cx| this.markup_escape(cx),
            ))
            .child(self.mk_button(
                "mk-send",
                crate::i18n::tr("Send to agent").to_string(),
                true,
                cx,
                |this, cx| this.markup_send(cx),
            ));
        Some(
            div()
                .absolute()
                .bottom(px(16.))
                .left_0()
                .right_0()
                .flex()
                .justify_center()
                // a click on the bar is not a stroke
                .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
                .child(bar)
                .into_any_element(),
        )
    }

    /// The Mark up button of the dock.
    pub(super) fn dock_markup(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let on = self.mk.active;
        self.dock_button("dock-markup", "camera", "Mark up", on, cx, |t, cx| {
            t.toggle_markup(cx)
        })
    }
}
