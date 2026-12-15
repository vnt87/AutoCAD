//! What stands over the native view: the view cube, the buttons beside it (Fit all, Default view, Origin and axes,
//! Display) and the Display menu. The webview's page draws the same things (`rust/viewer/src/dom.ts`).

use super::*;
use crate::icons::icon;
use crate::theme::{ACC, LINE, LINE2, S1, S2, S3, TX, TX2, TX3, acc_tint, c, ca};
use gpui::{
    AnyElement, PathBuilder, SharedString, Stateful, StatefulInteractiveElement as _, TextRun,
    point,
};
use gpui_component::tooltip::Tooltip;
use viewer_rs::glam::{Vec2, Vec3};
use viewer_rs::viewcube;

/// The cube's square, and where it stands.
pub(super) const CUBE: f32 = 112.0;
const MARGIN: f32 = 14.0;
/// The cube is drawn a little smaller than its square so its corners keep clear of the edge.
const CUBE_DRAW: f32 = CUBE * 0.84;

fn tr(s: &str) -> String {
    crate::i18n::tr(s).to_string()
}

/// One square icon button of the column beside the cube.
fn vbtn(id: &'static str, name: &str, tip: String, on: bool) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .size(px(32.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(8.))
        .cursor_pointer()
        .text_color(if on { c(ACC) } else { c(TX2) })
        .bg(if on {
            acc_tint()
        } else {
            gpui::transparent_black()
        })
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .tooltip(move |window, cx| Tooltip::new(tip.clone()).build(window, cx))
        .child(icon(name, 18.))
}

impl Viewport {
    /// The cube, the buttons and the menu, absolutely placed in the view.
    pub(super) fn chrome(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let Some(scene) = &self.scene else {
            return div().into_any_element();
        };
        let axes_on = scene.display.axes;
        let cube = self.cube_element(cx);
        let column = div()
            .flex()
            .flex_col()
            .items_center()
            .gap_1()
            .p_1()
            .rounded(px(10.))
            .bg(ca(S1, 0.86))
            .border_1()
            .border_color(c(LINE))
            .child(
                vbtn("vb-fit", "fit", tr("Fit all"), false).on_click(cx.listener(
                    |this, _, _, cx| this.receive(&json!({"type": "view", "name": "fit"}), cx),
                )),
            )
            .child(
                vbtn("vb-iso", "home", tr("Default view (isometric)"), false).on_click(
                    cx.listener(|this, _, _, cx| {
                        this.receive(&json!({"type": "view", "name": "iso"}), cx)
                    }),
                ),
            )
            .child(
                vbtn("vb-axes", "axes", tr("Origin and axes"), axes_on).on_click(cx.listener(
                    move |this, _, _, cx| {
                        this.receive(
                            &json!({"type": "display", "display": {"axes": !axes_on}}),
                            cx,
                        )
                    },
                )),
            )
            .child(
                vbtn("vb-display", "layers", tr("Display"), self.menu_open).on_click(cx.listener(
                    |this, _, _, cx| {
                        this.menu_open = !this.menu_open;
                        cx.notify();
                    },
                )),
            );
        let mut root = div()
            .absolute()
            .top(px(MARGIN))
            .right(px(MARGIN))
            .flex()
            .flex_col()
            .items_end()
            .gap_3()
            .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
            .on_mouse_down(MouseButton::Right, |_, _, cx| cx.stop_propagation())
            .on_scroll_wheel(|_, _, cx| cx.stop_propagation())
            .child(cube)
            .child(column);
        if self.menu_open {
            root = root.child(self.display_menu(cx));
        }
        root.into_any_element()
    }

    fn cube_element(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let this = cx.entity();
        let Some(scene) = &self.scene else {
            return div().into_any_element();
        };
        let cells = viewcube::cells(&scene.camera, CUBE_DRAW);
        let axes = viewcube::axes(&scene.camera, CUBE_DRAW);
        let hover = self.cube_hover;
        let dark = scene.dark;
        div()
            .id("view-cube")
            .w(px(CUBE))
            .h(px(CUBE))
            .cursor(CursorStyle::PointingHand)
            .tooltip(|window, cx| {
                Tooltip::new(tr(
                    "Click a side, edge or corner: view from there. Drag to rotate the view.",
                ))
                .build(window, cx)
            })
            .on_mouse_down(
                MouseButton::Left,
                cx.listener(|this, ev: &MouseDownEvent, _, cx| {
                    this.cube_drag = Some((ev.position, false));
                    cx.stop_propagation();
                }),
            )
            .on_mouse_move(cx.listener(|this, ev: &MouseMoveEvent, _, cx| {
                this.cube_moved(ev, cx);
            }))
            .on_mouse_up(
                MouseButton::Left,
                cx.listener(|this, ev: &MouseUpEvent, _, cx| {
                    let drag = this.cube_drag.take();
                    if matches!(drag, Some((_, false))) {
                        if let Some(d) = this.cube_cell_at(ev.position) {
                            this.look_from(d, cx);
                        }
                    }
                    cx.stop_propagation();
                }),
            )
            .child(
                canvas(
                    move |b: Bounds<Pixels>, _, cx| {
                        this.update(cx, |this, _| this.cube_origin = b.origin);
                    },
                    move |b: Bounds<Pixels>, _, window, cx| {
                        paint_cube(b, &cells, &axes, hover, dark, window, cx);
                    },
                )
                .size_full(),
            )
            .into_any_element()
    }

    /// The cell of the cube under a window position.
    fn cube_cell_at(&self, position: Point<Pixels>) -> Option<Vec3> {
        let scene = self.scene.as_ref()?;
        let cells = viewcube::cells(&scene.camera, CUBE_DRAW);
        let centre = self.cube_origin + point(px(CUBE / 2.0), px(CUBE / 2.0));
        let p = Vec2::new(
            f32::from(position.x - centre.x),
            f32::from(position.y - centre.y),
        );
        viewcube::hit(&cells, p).map(|c| c.dir)
    }

    fn cube_moved(&mut self, ev: &MouseMoveEvent, cx: &mut Context<Self>) {
        if let Some((last, moved)) = self.cube_drag {
            if !ev.dragging() {
                self.cube_drag = None;
                return;
            }
            let dx = f32::from(ev.position.x - last.x);
            let dy = f32::from(ev.position.y - last.y);
            // a few pixels of wobble still count as a click
            if !moved && dx.abs() + dy.abs() < 4.0 {
                return;
            }
            self.cube_drag = Some((ev.position, true));
            let h = self.size_px.1 as f32 / self.scale;
            if let Some(s) = &mut self.scene {
                s.camera.orbit(dx, dy, 0.0, h, 1.0);
                self.dirty = true;
            }
            cx.notify();
            return;
        }
        let hovered = self.cube_cell_at(ev.position);
        if hovered != self.cube_hover {
            self.cube_hover = hovered;
            cx.notify();
        }
    }

    /// A click on the cube: look at the model from `dir`, framed.
    fn look_from(&mut self, dir: Vec3, cx: &mut Context<Self>) {
        let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
        if let Some(s) = &mut self.scene {
            s.camera.set_dir(snap_pole(dir));
            s.fit(w, h);
            self.dirty = true;
        }
        cx.notify();
    }

    fn display_menu(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let d = self.scene.as_ref().map(|s| s.display).unwrap_or_default();
        let check = |id: &'static str,
                     label: &'static str,
                     on: bool,
                     key: &'static str,
                     cx: &mut Context<Self>| {
            div()
                .id(id)
                .flex()
                .items_center()
                .gap_2()
                .h(px(28.))
                .px_2()
                .rounded(px(6.))
                .cursor_pointer()
                .hover(|d| d.bg(c(S3)))
                .on_click(cx.listener(move |this, _, _, cx| {
                    this.receive(&json!({"type": "display", "display": {key: !on}}), cx)
                }))
                .child(div().w(px(16.)).text_color(c(ACC)).child(if on {
                    icon("check", 14.).into_any_element()
                } else {
                    div().into_any_element()
                }))
                .child(tr(label))
        };
        let chip =
            |id: &'static str, label: &'static str, view: &'static str, cx: &mut Context<Self>| {
                div()
                    .id(id)
                    .h(px(26.))
                    .px_2()
                    .flex()
                    .items_center()
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(LINE2))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .on_click(cx.listener(move |this, _, _, cx| {
                        this.menu_open = false;
                        this.receive(&json!({"type": "view", "name": view}), cx)
                    }))
                    .child(tr(label))
            };
        let head = |t: String| {
            div()
                .px_2()
                .py_1()
                .text_xs()
                .text_color(c(TX3))
                .child(t.to_uppercase())
        };
        div()
            .w(px(216.))
            .p_1()
            .rounded(px(10.))
            .bg(c(S2))
            .border_1()
            .border_color(c(LINE2))
            .text_color(c(TX))
            .text_sm()
            .flex()
            .flex_col()
            .child(head(tr("Display")))
            .child(check("dm-edges", "Edges", d.edges, "edges", cx))
            .child(check("dm-wire", "Wireframe", d.wireframe, "wireframe", cx))
            .child(check(
                "dm-ghost",
                "Transparent",
                d.transparent,
                "transparent",
                cx,
            ))
            .child(check("dm-axes", "Origin and axes", d.axes, "axes", cx))
            .child(div().h(px(1.)).my_1().bg(c(LINE)))
            .child(head(tr("View")))
            .child(
                div()
                    .flex()
                    .flex_wrap()
                    .gap_1()
                    .px_2()
                    .pb_1()
                    .child(chip("dv-front", "Front", "front", cx))
                    .child(chip("dv-back", "Back", "back", cx))
                    .child(chip("dv-left", "Left", "left", cx))
                    .child(chip("dv-right", "Right", "right", cx))
                    .child(chip("dv-top", "Top", "top", cx))
                    .child(chip("dv-bottom", "Bottom", "bottom", cx)),
            )
            .into_any_element()
    }
}

/// A click on a pole cell (exactly up or down) tilts a hair, like the webview, so "up" stays defined.
fn snap_pole(d: Vec3) -> Vec3 {
    if d.x == 0.0 && d.y == 0.0 {
        Vec3::new(0.0, -0.0001, d.z)
    } else {
        d
    }
}

/// The cube's cells, far to near: a fill that follows how much each side faces the eye, thin lines, the side names, the
/// hovered cell in the accent colour.
fn paint_cube(
    b: Bounds<Pixels>,
    cells: &[viewcube::Cell],
    axes: &[viewcube::Axis],
    hover: Option<Vec3>,
    dark: bool,
    window: &mut Window,
    cx: &mut gpui::App,
) {
    let centre = b.origin + point(b.size.width / 2.0, b.size.height / 2.0);
    let pt = |p: Vec2| centre + point(px(p.x), px(p.y));
    for cell in cells {
        let mut fill = PathBuilder::fill();
        fill.move_to(pt(cell.poly[0]));
        for k in 1..4 {
            fill.line_to(pt(cell.poly[k]));
        }
        fill.close();
        let shade = 0.55 + 0.45 * cell.facing;
        let base = if hover == Some(cell.dir) {
            ca(ACC, 0.55)
        } else if dark {
            let l = if cell.kind == 1 { 0.26 } else { 0.16 };
            gpui::hsla(0.60, 0.12, l * shade + 0.04, 1.0)
        } else {
            let l = if cell.kind == 1 { 0.86 } else { 0.72 };
            gpui::hsla(0.60, 0.08, l - 0.18 * (1.0 - shade), 1.0)
        };
        if let Ok(path) = fill.build() {
            window.paint_path(path, base);
        }
        let mut line = PathBuilder::stroke(px(1.));
        line.move_to(pt(cell.poly[0]));
        for k in 1..4 {
            line.line_to(pt(cell.poly[k]));
        }
        line.close();
        if let Ok(path) = line.build() {
            window.paint_path(
                path,
                if dark {
                    ca(LINE2, 0.9)
                } else {
                    gpui::hsla(0.6, 0.1, 0.5, 0.5)
                },
            );
        }
    }
    // the side names, upright at the middle cell of the sides that face us
    for cell in cells
        .iter()
        .filter(|c| !c.label.is_empty() && c.facing > 0.35)
    {
        let mid = (cell.poly[0] + cell.poly[1] + cell.poly[2] + cell.poly[3]) / 4.0;
        let style = window.text_style();
        let run = TextRun {
            len: cell.label.len(),
            font: style.font(),
            color: if dark {
                c(TX2)
            } else {
                gpui::hsla(0.6, 0.1, 0.3, 1.0)
            },
            background_color: None,
            underline: None,
            strikethrough: None,
        };
        let line =
            window
                .text_system()
                .shape_line(SharedString::from(cell.label), px(9.), &[run], None);
        let origin = pt(mid) - point(line.width / 2.0, px(6.));
        let _ = line.paint(origin, px(12.), window, cx);
    }
    // the triad at the corner: X red, Y green, Z blue, like the page's cube
    for a in axes {
        let col =
            gpui::rgb(u32::from(a.rgb[0]) << 16 | u32::from(a.rgb[1]) << 8 | u32::from(a.rgb[2]));
        let mut line = PathBuilder::stroke(px(1.6));
        line.move_to(pt(a.from));
        line.line_to(pt(a.to));
        if let Ok(path) = line.build() {
            window.paint_path(path, col);
        }
        let style = window.text_style();
        let run = TextRun {
            len: a.name.len(),
            font: style.font(),
            color: col.into(),
            background_color: None,
            underline: None,
            strikethrough: None,
        };
        let text =
            window
                .text_system()
                .shape_line(SharedString::from(a.name), px(10.), &[run], None);
        let _ = text.paint(
            pt(a.label_at) - point(text.width / 2.0, px(6.)),
            px(12.),
            window,
            cx,
        );
    }
}
