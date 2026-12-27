//! The cards of the viewer's tools (Section, Explode) as native panels that float anywhere in the window.
//!
//! In the Electron app the cards are HTML inside the 3D view, so they cannot leave it. Here the tools still run in the
//! webview (`rust/viewer/src/panels.ts` reports what each card shows as `panel_state` and presses its hidden controls when
//! it receives `panel_cmd`), and these panels are drawn by the app, above everything: over the side panels, the code and the
//! chat. Over the 3D view they work because the webview's window has a hole under each panel (`holes.rs`, Windows). Without
//! holes the tools keep their own cards in the page (`native_panels` is sent only where `holes::supported()`).
//!
//! A panel sits in a stack at the bottom left of the 3D view until it is dragged by its header; a double-click on the header
//! puts it back. Positions are kept while the app runs.

use super::*;
use crate::holes::{self, Hole};
use crate::icons::icon;
use crate::theme::{ACC, ERR, LINE2, S2, S3, TX, TX2, TX3, VIO, WARN, acc_line, acc_tint, c, ca};
use gpui::{Bounds, CursorStyle, MouseButton, MouseDownEvent, Pixels, Point, canvas};
use gpui_component::Selectable as _;
use gpui_component::button::Button;
use gpui_component::input::{Input, InputEvent, InputState};
use gpui_component::slider::{Slider, SliderEvent, SliderState};
use serde_json::{Value, json};
use std::collections::HashMap;
use std::time::{Duration, Instant};

/// Width of a panel, the width of the HTML cards' stack.
const PANEL_W: f32 = 360.;
const GAP: f32 = 8.;
const MARGIN: f32 = 12.;
/// Until a panel has been measured.
const GUESS_H: f32 = 190.;
const RADIUS: f32 = 8.;
/// How much of a dragged panel stays inside the window, so its header can always be grabbed again.
const KEEP: f32 = 56.;
/// After the person moved a slider or typed, what the viewer reports is not put back into the controls for this long.
const SETTLE: Duration = Duration::from_millis(400);

/// The panels, bottom of the default stack first (the order of the cards in the Electron viewer's stack).
pub(super) const PANELS: [&str; 7] = [
    "selection",
    "measure",
    "explode",
    "section",
    "error",
    "preview",
    "fileview",
];

/// Where a panel stands until the person drags it.
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Anchor {
    /// In the column at the bottom left of the 3D view.
    Stack,
    /// The build error: top left, below the tree's heading.
    TopLeft,
    /// The banners of a version or file: centred at the bottom, the column stands above them.
    Bottom,
}

pub(super) fn anchor(id: &str) -> Anchor {
    match id {
        "error" => Anchor::TopLeft,
        "preview" | "fileview" => Anchor::Bottom,
        _ => Anchor::Stack,
    }
}

/// How wide a panel is in a 3D view `area` wide (the widths of the page's cards).
pub fn panel_width(id: &str, area: f32) -> f32 {
    match id {
        "error" => 560_f32.min(area - 170.).max(320.),
        "preview" | "fileview" => 860_f32.min(area - 24.).max(320.),
        _ => PANEL_W,
    }
}

const TOP_OFFSET: f32 = 64.;
const BANNER_GAP: f32 = 14.;

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Rect {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
}

/// Brings a panel's top left back inside the window: the header stays reachable, nothing gets lost off an edge.
pub fn clamp_into(window: (f32, f32), size: (f32, f32), pos: (f32, f32)) -> (f32, f32) {
    let keep_x = KEEP.min(size.0);
    let x = pos
        .0
        .clamp(keep_x - size.0, (window.0 - keep_x).max(keep_x - size.0));
    let y = pos.1.clamp(0., (window.1 - 32.).max(0.));
    (x, y)
}

/// Where the panels go. `items` are `(id, size, position the person dragged it to, where it stands until then)`, the stack
/// from the bottom up. Panels of the stack stand in a column on the bottom left of `viewer` (the window when there is none),
/// above a banner when one is shown; the others at their anchor. A dragged panel keeps its place. Everything is kept inside
/// `window`; the result is in the order of `items`.
pub fn layout(
    viewer: Option<Rect>,
    window: (f32, f32),
    items: &[(&'static str, (f32, f32), Option<(f32, f32)>, Anchor)],
) -> Vec<(&'static str, Rect)> {
    let area = viewer.unwrap_or(Rect {
        x: 0.,
        y: 0.,
        w: window.0,
        h: window.1,
    });
    let mut bottom = area.y + area.h - MARGIN;
    let mut spots: Vec<Option<(f32, f32)>> = Vec::new();
    for (_, size, dragged, anchor) in items {
        spots.push(match (dragged, anchor) {
            (Some(p), _) => Some(*p),
            (None, Anchor::TopLeft) => Some((area.x + MARGIN, area.y + TOP_OFFSET)),
            (None, Anchor::Bottom) => {
                let y = area.y + area.h - BANNER_GAP - size.1;
                // the column stands above the banner
                bottom = bottom.min(y - 10.);
                Some((area.x + (area.w - size.0) / 2., y))
            }
            (None, Anchor::Stack) => None,
        });
    }
    let mut out = Vec::new();
    for ((id, size, _, _), spot) in items.iter().zip(spots) {
        let pos = spot.unwrap_or_else(|| {
            let y = bottom - size.1;
            bottom = y - GAP;
            (area.x + MARGIN, y)
        });
        let (x, y) = clamp_into(window, *size, pos);
        out.push((
            *id,
            Rect {
                x,
                y,
                w: size.0,
                h: size.1,
            },
        ));
    }
    out
}

/// A slider with the range it was made for (a `SliderState` cannot change its range, so a new range is a new one).
type Slider1 = Option<((f32, f32, f32), Entity<SliderState>)>;

/// What surrounds a panel's body.
pub(super) enum Chrome {
    /// A header to drag by: what leads it, its title and an optional second line, the button on the right (icon, command).
    Header {
        lead: AnyElement,
        title: String,
        sub: Option<String>,
        action: (&'static str, &'static str),
        border: gpui::Hsla,
    },
    /// No header: a banner.
    Plain(gpui::Hsla),
}

impl Chrome {
    fn header(
        lead: AnyElement,
        title: String,
        sub: Option<String>,
        action: (&'static str, &'static str),
    ) -> Self {
        Chrome::Header {
            lead,
            title,
            sub,
            action,
            border: c(LINE2),
        }
    }

    /// The colour of the frame (red for an error, violet for a view of the past).
    fn border(self, color: gpui::Hsla) -> Self {
        match self {
            Chrome::Header {
                lead,
                title,
                sub,
                action,
                ..
            } => Chrome::Header {
                lead,
                title,
                sub,
                action,
                border: color,
            },
            Chrome::Plain(_) => Chrome::Plain(color),
        }
    }
}

struct Drag {
    id: &'static str,
    /// Where in the panel the pointer took hold.
    grab: (f32, f32),
}

#[derive(Default)]
pub(super) struct FloatUi {
    /// The last `panel_state` of each panel (what its card shows).
    states: HashMap<String, Value>,
    dragged: HashMap<&'static str, (f32, f32)>,
    /// Where each panel was drawn last frame, and how large it measured.
    rects: HashMap<&'static str, Rect>,
    sizes: HashMap<&'static str, (f32, f32)>,
    z: HashMap<&'static str, u64>,
    z_next: u64,
    drag: Option<Drag>,
    /// The 3D view's area, measured by `shell.rs`.
    pub viewer: Option<Rect>,
    section_slider: Slider1,
    section_input: Option<Entity<InputState>>,
    explode_slider: Slider1,
    touched: Option<Instant>,
    /// Ticks of the self test.
    selftest: u32,
}

impl FloatUi {
    pub(super) fn state(&self, id: &str) -> Option<&Value> {
        self.states.get(id)
    }

    fn visible(&self, id: &str) -> bool {
        self.states
            .get(id)
            .and_then(|s| s["visible"].as_bool())
            .unwrap_or(false)
    }

    fn settled(&self) -> bool {
        self.touched.is_none_or(|t| t.elapsed() > SETTLE)
    }
}

fn num(v: &Value) -> f32 {
    v.as_f64().unwrap_or(0.) as f32
}

impl SomaApp {
    /// A `panel_state` of the viewer.
    pub(super) fn floating_state(&mut self, id: &str, state: Value, cx: &mut Context<Self>) {
        // `SOMA_SELFTEST_PANELS`: the self test's window is taller than its screen, so the default place (the bottom of the 3D
        // view) is out of sight: stand the panels where a screenshot sees them, one over the 3D view, one over the side panel
        if std::env::var_os("SOMA_SELFTEST_PANELS").is_some()
            && std::env::var_os("SOMA_SELFTEST_PANELS_DEFAULT").is_none()
            && self.floating.dragged.is_empty()
        {
            self.floating.dragged.insert("section", (560., 330.));
            self.floating.dragged.insert("explode", (330., 560.));
            self.floating.dragged.insert("selection", (640., 90.));
            self.floating.dragged.insert("measure", (640., 90.));
            self.floating.dragged.insert("fileview", (300., 560.));
            self.floating.dragged.insert("preview", (300., 560.));
        }
        if self.floating.states.get(id) != Some(&state) {
            self.floating.states.insert(id.to_string(), state);
            cx.notify();
        }
    }

    /// What a panel's controls do: the viewer presses the matching hidden control.
    pub(super) fn panel_cmd(&mut self, id: &str, cmd: &str, value: Value, cx: &mut Context<Self>) {
        self.floating.touched = Some(Instant::now());
        self.ext_send(
            cx,
            crate::viewer::ViewerMessage::Raw(
                json!({"type": "panel_cmd", "id": id, "cmd": cmd, "value": value}),
            ),
        );
    }

    fn float_raise(&mut self, id: &'static str) {
        self.floating.z_next += 1;
        self.floating.z.insert(id, self.floating.z_next);
    }

    /// The pointer took hold of a header: a double-click puts the panel back in the stack, a press starts a drag.
    fn float_press(
        &mut self,
        id: &'static str,
        at: Point<Pixels>,
        clicks: usize,
        cx: &mut Context<Self>,
    ) {
        self.float_raise(id);
        if clicks >= 2 {
            self.floating.dragged.remove(id);
            self.floating.drag = None;
        } else if let Some(r) = self.floating.rects.get(id) {
            let (px_, py_) = (f32::from(at.x), f32::from(at.y));
            self.floating.dragged.insert(id, (r.x, r.y));
            self.floating.drag = Some(Drag {
                id,
                grab: (px_ - r.x, py_ - r.y),
            });
        }
        cx.notify();
    }

    pub(super) fn float_move(
        &mut self,
        at: Point<Pixels>,
        win: (f32, f32),
        cx: &mut Context<Self>,
    ) {
        let Some(d) = &self.floating.drag else { return };
        let size = self
            .floating
            .rects
            .get(d.id)
            .map_or((PANEL_W, GUESS_H), |r| (r.w, r.h));
        let pos = (f32::from(at.x) - d.grab.0, f32::from(at.y) - d.grab.1);
        let at = clamp_into(win, size, pos);
        self.floating.dragged.insert(d.id, at);
        cx.notify();
    }

    /// Where the 3D view is (measured while it is laid out).
    pub(super) fn set_viewer_area(&mut self, r: Rect, cx: &mut Context<Self>) {
        if self.floating.viewer != Some(r) {
            self.floating.viewer = Some(r);
            cx.notify();
        }
    }

    /// Development self test (`SOMA_SELFTEST_PANELS=1`, with `SOMA_SELFTEST=<log>`): the panels' own logic without a mouse. Drags
    /// the Section panel by its header, double-clicks it back, presses the axis and flip controls, moves the slider. Logged as
    /// "Panels: ..." lines; the viewer's `panel_state` reports in the same log show what the tools did with it.
    pub(super) fn floating_selftest(&mut self, cx: &mut Context<Self>) {
        use std::io::Write as _;
        if std::env::var_os("SOMA_SELFTEST_PANELS").is_none() || self.selftest_log.is_none() {
            return;
        }
        let log = |app: &Self, text: String| {
            if let Some(path) = &app.selftest_log {
                if let Ok(mut f) = std::fs::OpenOptions::new().append(true).open(path) {
                    let _ = writeln!(f, "Panels: {text}");
                }
            }
        };
        self.floating.selftest += 1;
        let n = self.floating.selftest;
        let at = |x: f32, y: f32| Point { x: px(x), y: px(y) };
        let place = |app: &Self| {
            app.floating
                .rects
                .get("section")
                .map(|r| (r.x.round(), r.y.round()))
        };
        match n {
            // the model has loaded and both panels are up by now
            120 if self.floating.visible("section") => {
                log(self, format!("section stands at {:?}", place(self)));
                self.float_press("section", at(600., 340.), 1, cx);
                self.float_move(at(700., 400.), (1400., 900.), cx);
                self.float_release();
                log(
                    self,
                    format!(
                        "after a drag of (+100, +60): {:?}",
                        self.floating.dragged.get("section")
                    ),
                );
                // far out of the window: it comes back
                self.float_press("section", at(700., 400.), 1, cx);
                self.float_move(at(9000., 9000.), (1400., 900.), cx);
                self.float_release();
                log(
                    self,
                    format!(
                        "dragged far out, kept at {:?}",
                        self.floating.dragged.get("section")
                    ),
                );
                self.float_press("section", at(700., 400.), 2, cx);
                log(
                    self,
                    format!(
                        "double-click puts it back: dragged = {:?}",
                        self.floating.dragged.get("section")
                    ),
                );
            }
            // `SOMA_SELFTEST_PANELS=error`: a failed build; `=file`: a file of the project in the viewer (the banner)
            60 if std::env::var("SOMA_SELFTEST_PANELS").as_deref() == Ok("error") => self.ext_send(
                cx,
                crate::viewer::ViewerMessage::BuildError(Some(json!({
                    "kind": "python", "message": "NameError: name 'bodyy' is not defined",
                    "file": "model.py", "line": 32,
                    "traceback": "Traceback (most recent call last):\n  File \"model.py\", line 32, in <module>\n    add_part(\"Body\", bodyy)\nNameError: name 'bodyy' is not defined",
                    "at": 1_765_000_000_000_i64,
                }))),
            ),
            60 if std::env::var("SOMA_SELFTEST_PANELS").as_deref() == Ok("file") => {
                self.view_project_file("output/model.step", cx)
            }
            // a pick shows the selection panel; the measure tool takes its place (the page hides the selection card then)
            60 => self.ext_send(
                cx,
                crate::viewer::ViewerMessage::Raw(json!({"type": "panels_demo", "what": "pick"})),
            ),
            90 if std::env::var("SOMA_SELFTEST_PANELS").as_deref() == Ok("1") => self.ext_send(
                cx,
                crate::viewer::ViewerMessage::Raw(
                    json!({"type": "panels_demo", "what": "measure"}),
                ),
            ),
            118 => log(
                self,
                format!(
                    "measure visible {}, selection visible {} (named {:?}), rows {}",
                    self.floating.visible("measure"),
                    self.floating.visible("selection"),
                    self.floating.state("selection").map(|s| s["name"].clone()),
                    self.floating
                        .state("measure")
                        .map_or(0, |s| s["rows"].as_array().map_or(0, |r| r.len()))
                ),
            ),
            119 => log(
                self,
                format!(
                    "where: viewer {:?}, rects {:?}, window {:?}",
                    self.floating.viewer,
                    self.floating.rects,
                    self.floating.sizes
                ),
            ),
            125 => self.panel_cmd("section", "axis", json!("x"), cx),
            135 => self.panel_cmd("section", "flip", Value::Null, cx),
            145 => self.panel_cmd("section", "range", json!(0.5), cx),
            155 => self.panel_cmd("explode", "range", json!(80), cx),
            165 => self.panel_cmd("explode", "close", Value::Null, cx),
            175 => self.panel_cmd("section", "close", Value::Null, cx),
            185 => log(
                self,
                format!(
                    "closed: section visible {}, explode visible {}",
                    self.floating.visible("section"),
                    self.floating.visible("explode")
                ),
            ),
            _ => {}
        }
    }

    pub(super) fn float_release(&mut self) {
        self.floating.drag = None;
    }

    /// Pointer events for the whole window: a drag goes on while the pointer is anywhere (GPUI holds the mouse for the
    /// window while a button is down, also over the 3D view).
    pub(super) fn floating_root_events(&self) -> bool {
        self.floating.drag.is_some()
    }

    /// The panels and the holes under them. `viewer_shown`: the 3D view is on screen (not covered by a page or a menu).
    pub(super) fn floating_layer(
        &mut self,
        window: &mut Window,
        viewer_shown: bool,
        cx: &mut Context<Self>,
    ) -> Vec<AnyElement> {
        let apply = |this: &Self, holes_: &[Hole], window: &Window, cx: &Context<Self>| {
            if let Some(v) = &this.viewer {
                if let Some(wv) = v.web(cx) {
                    holes::apply(wv, holes_, window.scale_factor());
                }
            }
        };
        if !holes::supported() || !viewer_shown || self.model.is_none() {
            apply(self, &[], window, cx);
            return vec![];
        }
        let win = window.viewport_size();
        let win = (f32::from(win.width), f32::from(win.height));
        let ids: Vec<&'static str> = PANELS
            .iter()
            .copied()
            .filter(|id| self.floating.visible(id))
            .collect();
        let items: Vec<_> = ids
            .iter()
            .map(|id| {
                let width = panel_width(id, self.floating.viewer.map_or(win.0, |v| v.w));
                (
                    *id,
                    (width, self.floating.sizes.get(id).map_or(GUESS_H, |s| s.1)),
                    self.floating.dragged.get(id).copied(),
                    anchor(id),
                )
            })
            .collect();
        let area = if win.0 < 800. {
            None
        } else {
            self.floating.viewer
        };
        let placed = layout(area, win, &items);
        self.floating.rects = placed.iter().cloned().collect();
        let holes_: Vec<Hole> = placed
            .iter()
            .map(|(_, r)| Hole {
                x: r.x,
                y: r.y,
                w: r.w,
                h: r.h,
                radius: RADIUS,
            })
            .collect();
        apply(self, &holes_, window, cx);
        // later raised = drawn later
        let mut order: Vec<(&'static str, Rect)> = placed;
        order.sort_by_key(|(id, _)| self.floating.z.get(id).copied().unwrap_or(0));
        let mut out = Vec::new();
        for (id, r) in order {
            let body = match id {
                "section" => self.section_body(window, cx),
                "measure" => self.measure_body(cx),
                "selection" => self.selection_body(window, cx),
                "error" => self.error_body(cx),
                "preview" => self.preview_body(cx),
                "fileview" => self.fileview_body(cx),
                _ => self.explode_body(window, cx),
            };
            let icon_lead = |name: &str| {
                div()
                    .text_color(c(ACC))
                    .child(icon(name, 16.))
                    .into_any_element()
            };
            let chrome = match id {
                "section" => Chrome::header(
                    icon_lead("section"),
                    crate::i18n::tr("Section").to_string(),
                    None,
                    ("x", "close"),
                ),
                "measure" => Chrome::header(
                    icon_lead("ruler"),
                    crate::i18n::tr("Measure").to_string(),
                    None,
                    ("x", "close"),
                ),
                // the name of the picked part, with its colour
                "selection" => {
                    let s = self.floating.state("selection");
                    let name = s.and_then(|s| s["name"].as_str()).unwrap_or("").to_string();
                    let swatch = s
                        .and_then(|s| s["swatch"].as_str())
                        .and_then(super::floating_cards::css_rgb);
                    let dot = div()
                        .size(px(12.))
                        .rounded(px(3.))
                        .bg(c(swatch.unwrap_or(ACC)))
                        .into_any_element();
                    Chrome::header(dot, name, None, ("x", "close"))
                }
                "error" => {
                    let s = self.floating.state("error");
                    let folded = s.is_some_and(|s| s["folded"].as_bool().unwrap_or(false));
                    let where_ = s
                        .and_then(|s| s["where"].as_str())
                        .unwrap_or("")
                        .to_string();
                    Chrome::header(
                        div()
                            .text_color(c(ERR))
                            .child(icon("alert", 18.))
                            .into_any_element(),
                        crate::i18n::tr("Build failed").to_string(),
                        Some(where_),
                        (if folded { "down" } else { "up" }, "fold"),
                    )
                    .border(ca(ERR, 0.45))
                }
                "preview" | "fileview" => Chrome::Plain(ca(VIO, 0.55)),
                _ => Chrome::header(
                    icon_lead("explode"),
                    crate::i18n::tr("Exploded view").to_string(),
                    None,
                    ("x", "close"),
                ),
            };
            out.push(self.panel_frame(id, r, chrome, body, cx));
        }
        if self.floating.drag.is_some() {
            // The panel follows the pointer, so it is always under it and its `occlude()` keeps the root element (and
            // everything else) from being hovered: the root's move and release handlers never fire. A drag therefore
            // listens at the window, which is not hit-tested, until the button goes up.
            let app = cx.entity();
            out.push(
                canvas(
                    |_, _, _| (),
                    move |_, _, window, _| {
                        let a = app.clone();
                        window.on_mouse_event(
                            move |ev: &gpui::MouseMoveEvent, phase, window, cx| {
                                if phase != gpui::DispatchPhase::Capture {
                                    return;
                                }
                                let w = window.viewport_size();
                                let win = (f32::from(w.width), f32::from(w.height));
                                a.update(cx, |this, cx| {
                                    if ev.pressed_button == Some(MouseButton::Left) {
                                        this.float_move(ev.position, win, cx);
                                    } else {
                                        // the button went up where nobody saw it
                                        this.float_release();
                                        cx.notify();
                                    }
                                });
                            },
                        );
                        let a = app.clone();
                        window.on_mouse_event(move |ev: &gpui::MouseUpEvent, phase, _, cx| {
                            if phase == gpui::DispatchPhase::Capture
                                && ev.button == MouseButton::Left
                            {
                                a.update(cx, |this, cx| {
                                    this.float_release();
                                    cx.notify();
                                });
                            }
                        });
                    },
                )
                .size_0()
                .into_any_element(),
            );
        }
        out
    }

    /// The common frame: a header to drag by with a button on the right (close, or fold for the build error), or none for the
    /// banners; and the measuring of the panel's size.
    fn panel_frame(
        &mut self,
        id: &'static str,
        r: Rect,
        chrome: Chrome,
        body: AnyElement,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let app = cx.entity();
        let (border, header) = match chrome {
            Chrome::Plain(border) => (border, None),
            Chrome::Header {
                lead,
                title,
                sub,
                action,
                border,
            } => {
                let (action_icon, action_cmd) = action;
                let header = div()
                    .id(gpui::SharedString::from(format!("{id}-hd")))
                    .flex()
                    .items_center()
                    .gap_2()
                    .min_h(px(28.))
                    .cursor(CursorStyle::OpenHand)
                    .on_mouse_down(
                        MouseButton::Left,
                        cx.listener(move |this, ev: &MouseDownEvent, _, cx| {
                            this.float_press(id, ev.position, ev.click_count, cx)
                        }),
                    )
                    .child(lead)
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .flex()
                            .flex_col()
                            .child(
                                div()
                                    .overflow_hidden()
                                    .whitespace_nowrap()
                                    .text_ellipsis()
                                    .font_weight(gpui::FontWeight::SEMIBOLD)
                                    .child(title),
                            )
                            .when_some(sub, |d, sub| {
                                d.child(
                                    div()
                                        .overflow_hidden()
                                        .whitespace_nowrap()
                                        .text_ellipsis()
                                        .text_size(px(12.))
                                        .text_color(c(TX2))
                                        .child(sub),
                                )
                            }),
                    )
                    .child(
                        div()
                            .id(gpui::SharedString::from(format!("{id}-x")))
                            .size(px(26.))
                            .flex_none()
                            .flex()
                            .items_center()
                            .justify_center()
                            .rounded(px(6.))
                            .cursor_pointer()
                            .text_color(c(TX2))
                            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                            .child(icon(action_icon, 14.))
                            // not a drag: the press must not reach the header
                            .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.panel_cmd(id, action_cmd, Value::Null, cx)
                            })),
                    );
                (border, Some(header))
            }
        };
        let plain = header.is_none();
        div()
            .id(gpui::SharedString::from(format!("{id}-panel")))
            .absolute()
            .left(px(r.x))
            .top(px(r.y))
            .w(px(r.w))
            .flex()
            .flex_col()
            .gap_2()
            .px_3()
            .pt_1()
            .pb_3()
            .when(plain, |d| d.px(px(16.)).py(px(14.)))
            .rounded(px(RADIUS))
            .bg(c(S2))
            .border_1()
            .border_color(border)
            .shadow_lg()
            .text_size(px(13.))
            .text_color(c(TX))
            // nothing under the panel gets its clicks
            .occlude()
            .on_mouse_down(
                MouseButton::Left,
                cx.listener(move |this, _: &MouseDownEvent, _, _| this.float_raise(id)),
            )
            .child(
                canvas(
                    move |b: Bounds<Pixels>, _, cx| {
                        let size = (f32::from(b.size.width), f32::from(b.size.height));
                        app.update(cx, |this, cx| {
                            let old = this.floating.sizes.get(id).copied();
                            if old.is_none_or(|o| {
                                (o.0 - size.0).abs() > 0.5 || (o.1 - size.1).abs() > 0.5
                            }) {
                                this.floating.sizes.insert(id, size);
                                cx.notify();
                            }
                        });
                    },
                    |_, _, _, _| {},
                )
                .absolute()
                .size_full(),
            )
            .children(header)
            .child(body)
            .into_any_element()
    }

    // ---- Controls ----------------------------------------------------------------------------------------------------------

    /// One of a few choices side by side; the chosen one is tinted (selection is orange).
    fn float_choice(
        id: (&'static str, usize),
        label: String,
        on: bool,
        cx: &mut Context<Self>,
        run: impl Fn(&mut Self, &mut Context<Self>) + 'static,
    ) -> gpui::Stateful<gpui::Div> {
        div()
            .id(id)
            .flex_1()
            .h(px(30.))
            .flex()
            .items_center()
            .justify_center()
            .rounded(px(6.))
            .border_1()
            .cursor_pointer()
            .when(on, |d| {
                d.bg(acc_tint()).border_color(acc_line()).text_color(c(ACC))
            })
            .when(!on, |d| {
                d.border_color(c(LINE2))
                    .text_color(c(TX2))
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
            })
            .child(label)
            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| run(this, cx)))
    }

    fn float_icon_button(
        id: (&'static str, usize),
        name: &str,
        tip: String,
        enabled: bool,
        on: bool,
        cx: &mut Context<Self>,
        run: impl Fn(&mut Self, &mut Context<Self>) + 'static,
    ) -> gpui::Stateful<gpui::Div> {
        div()
            .id(id)
            .size(px(28.))
            .flex()
            .items_center()
            .justify_center()
            .rounded(px(6.))
            .text_color(c(if on { ACC } else { TX2 }))
            .when(on, |d| d.bg(acc_tint()))
            .when(enabled, |d| {
                d.cursor_pointer()
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| run(this, cx)))
            })
            .when(!enabled, |d| d.opacity(0.4))
            .tooltip(move |window, cx| {
                gpui_component::tooltip::Tooltip::new(tip.clone()).build(window, cx)
            })
            .child(icon(name, 15.))
    }

    /// A slider that follows the viewer's range and sends what the person does with it.
    fn float_slider(
        &mut self,
        slot: fn(&mut FloatUi) -> &mut Slider1,
        id: &'static str,
        range: &Value,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> Entity<SliderState> {
        let (min, max, step, value) = (
            num(&range["min"]),
            num(&range["max"]),
            num(&range["step"]).max(f32::EPSILON),
            num(&range["value"]),
        );
        let key = (min, max, step);
        let current = slot(&mut self.floating).clone();
        let st = match current {
            Some((k, st)) if k == key => st,
            _ => {
                let st = cx.new(|_| {
                    SliderState::new()
                        .min(min)
                        .max(max)
                        .step(step)
                        .default_value(value)
                });
                cx.subscribe_in(&st, window, move |this, _, ev: &SliderEvent, _, cx| {
                    let SliderEvent::Change(v) = ev;
                    let now = v.start();
                    // the viewer's own value arriving back is not a move of the person's
                    let shown = this
                        .floating
                        .states
                        .get(id)
                        .map_or(f32::NAN, |s| num(&s["range"]["value"]));
                    if (now - shown).abs() > step / 2. {
                        this.panel_cmd(id, "range", json!(now), cx);
                    }
                })
                .detach();
                *slot(&mut self.floating) = Some((key, st.clone()));
                st
            }
        };
        // follow the viewer's value, unless the person is moving the slider
        if self.floating.settled() && st.read(cx).value().start() != value {
            st.update(cx, |s, cx| s.set_value(value, window, cx));
        }
        st
    }

    pub(super) fn float_mono(text: impl Into<gpui::SharedString>) -> gpui::Div {
        div()
            .text_size(px(11.))
            .font_family("IBM Plex Mono")
            .text_color(c(TX3))
            .child(text.into())
    }

    // ---- Section -----------------------------------------------------------------------------------------------------------

    fn section_body(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let s = self
            .floating
            .states
            .get("section")
            .cloned()
            .unwrap_or(Value::Null);
        let axis = s["axis"].as_str().unwrap_or("x").to_string();
        let waiting = s["waiting"].as_bool().unwrap_or(false);
        let mut seg = div().flex().gap_1();
        for (i, (a, label)) in [
            ("x", "X"),
            ("y", "Y"),
            ("z", "Z"),
            ("face", crate::i18n::tr("Face")),
        ]
        .into_iter()
        .enumerate()
        {
            let on = if waiting { a == "face" } else { axis == a };
            seg = seg.child(Self::float_choice(
                ("sec-axis", i),
                label.to_string(),
                on,
                cx,
                move |this, cx| this.panel_cmd("section", "axis", json!(a), cx),
            ));
        }
        let slider = self.float_slider(
            |f| &mut f.section_slider,
            "section",
            &s["range"],
            window,
            cx,
        );
        // the field: what the viewer shows, unless the person is typing in it
        let input = match self.floating.section_input.clone() {
            Some(i) => i,
            None => {
                let input = cx.new(|cx| InputState::new(window, cx));
                cx.subscribe_in(
                    &input,
                    window,
                    |this, input, ev: &InputEvent, window, cx| {
                        if matches!(ev, InputEvent::PressEnter { .. } | InputEvent::Blur) {
                            let text = input.read(cx).value().to_string();
                            let shown = this
                                .floating
                                .states
                                .get("section")
                                .and_then(|s| s["value"].as_str())
                                .unwrap_or("")
                                .to_string();
                            if text != shown {
                                this.panel_cmd("section", "value", json!(text), cx);
                            }
                            if matches!(ev, InputEvent::PressEnter { .. }) {
                                window.focus(&this.root_focus);
                            }
                        }
                    },
                )
                .detach();
                self.floating.section_input = Some(input.clone());
                input
            }
        };
        let shown = s["value"].as_str().unwrap_or("").to_string();
        let typing = gpui::Focusable::focus_handle(input.read(cx), cx).is_focused(window);
        if !typing && input.read(cx).value().as_ref() != shown {
            input.update(cx, |st, cx| st.set_value(shown, window, cx));
        }
        let off = s["range"]["disabled"].as_bool().unwrap_or(false);
        let flip_off = s["flip"]["disabled"].as_bool().unwrap_or(false);
        let look_off = s["look"]["disabled"].as_bool().unwrap_or(false);
        div()
            .flex()
            .flex_col()
            .gap_2()
            .child(seg)
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap_2()
                    .child(
                        div()
                            .w(px(44.))
                            .text_color(c(TX2))
                            .child(s["label"].as_str().unwrap_or("").to_string()),
                    )
                    .child(
                        div()
                            .flex_1()
                            .when(off, |d| d.opacity(0.4))
                            .child(Slider::new(&slider)),
                    )
                    .child(
                        div()
                            .w(px(84.))
                            .child(Input::new(&input).small().disabled(off)),
                    )
                    .child(Self::float_mono(
                        s["unit"].as_str().unwrap_or("").to_string(),
                    )),
            )
            .child(
                div()
                    .text_xs()
                    .text_color(c(TX3))
                    .child(s["hint"].as_str().unwrap_or("").to_string()),
            )
            .child(
                div()
                    .flex()
                    .gap_2()
                    .child(
                        Button::new("sec-flip")
                            .small()
                            .outline()
                            .flex_1()
                            .disabled(flip_off)
                            .label(crate::i18n::tr("Flip side"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("section", "flip", Value::Null, cx)
                            })),
                    )
                    .child(
                        Button::new("sec-look")
                            .small()
                            .outline()
                            .flex_1()
                            .disabled(look_off)
                            .label(crate::i18n::tr("Look at section"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("section", "look", Value::Null, cx)
                            })),
                    ),
            )
            .into_any_element()
    }

    // ---- Explode -----------------------------------------------------------------------------------------------------------

    fn explode_body(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let s = self
            .floating
            .states
            .get("explode")
            .cloned()
            .unwrap_or(Value::Null);
        let slider = self.float_slider(
            |f| &mut f.explode_slider,
            "explode",
            &s["range"],
            window,
            cx,
        );
        let flag = |k: &str, f: &str| s[k][f].as_bool().unwrap_or(false);
        let speed = s["speed"].as_str().unwrap_or("1").to_string();
        let mut speeds = div().flex().gap_1();
        for (i, (v, label)) in [("0.25", "0.25×"), ("0.5", "0.5×"), ("1", "1×"), ("2", "2×")]
            .into_iter()
            .enumerate()
        {
            let off = s["speedDisabled"].as_bool().unwrap_or(false);
            speeds = speeds.child(
                div()
                    .id(("ex-speed", i))
                    .px(px(6.))
                    .h(px(24.))
                    .flex()
                    .items_center()
                    .rounded(px(5.))
                    .text_size(px(12.))
                    .when(off, |d| d.opacity(0.4))
                    .when(!off, |d| {
                        d.cursor_pointer()
                            .hover(|d| d.bg(c(S3)))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("explode", "speed", json!(v), cx)
                            }))
                    })
                    .text_color(c(if speed == v { ACC } else { TX2 }))
                    .when(speed == v, |d| d.bg(acc_tint()))
                    .child(label),
            );
        }
        let step_btn = |i: usize,
                        ico: &str,
                        tip: &str,
                        key: &'static str,
                        on_key: &str,
                        cx: &mut Context<Self>| {
            Self::float_icon_button(
                ("ex-step", i),
                ico,
                tip.to_string(),
                !flag(key, "disabled"),
                flag(on_key, "on") && key != "back" && key != "next",
                cx,
                move |this, cx| this.panel_cmd("explode", key, Value::Null, cx),
            )
        };
        // the play buttons show a pause while they run
        let play_icon = |k: &str| if flag(k, "on") { "pause" } else { "play" };
        let hint = s["hint"].as_str().unwrap_or("").to_string();
        let names = s["names"].as_str().unwrap_or("").to_string();
        let warn = s["warn"].as_bool().unwrap_or(false);
        div()
            .flex()
            .flex_col()
            .gap_2()
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap_2()
                    .child(div().text_color(c(TX2)).child(crate::i18n::tr("Distance")))
                    .child(div().flex_1().child(Slider::new(&slider)))
                    .child(
                        div()
                            .w(px(48.))
                            .text_right()
                            .text_color(c(TX2))
                            .child(s["value"].as_str().unwrap_or("").to_string()),
                    ),
            )
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap_1()
                    .child(step_btn(
                        0,
                        "stepback",
                        crate::i18n::tr("One step back (assemble)"),
                        "back",
                        "back",
                        cx,
                    ))
                    .child(step_btn(
                        1,
                        play_icon("assemble"),
                        crate::i18n::tr("Play the assembly step by step"),
                        "assemble",
                        "assemble",
                        cx,
                    ))
                    .child(step_btn(
                        2,
                        play_icon("play"),
                        crate::i18n::tr("Play the disassembly step by step"),
                        "play",
                        "play",
                        cx,
                    ))
                    .child(step_btn(
                        3,
                        "stepfwd",
                        crate::i18n::tr("One step forward (disassemble)"),
                        "next",
                        "next",
                        cx,
                    ))
                    .child(
                        div()
                            .flex_1()
                            .px_1()
                            .text_xs()
                            .text_color(c(TX2))
                            .child(s["step"].as_str().unwrap_or("").to_string()),
                    )
                    .child(speeds)
                    .child(step_btn(
                        4,
                        "send",
                        crate::i18n::tr("Add the disassembly order to the agent's input"),
                        "send",
                        "send",
                        cx,
                    )),
            )
            .when(!names.is_empty(), |d| {
                d.child(div().text_xs().text_color(c(TX2)).child(names))
            })
            .when(!hint.is_empty(), |d| {
                d.child(
                    div()
                        .text_xs()
                        .text_color(c(if warn { WARN } else { TX3 }))
                        .child(hint),
                )
            })
            .child(
                div()
                    .flex()
                    .gap_2()
                    .child(
                        Button::new("ex-paths")
                            .small()
                            .outline()
                            .flex_1()
                            .selected(flag("trails", "on"))
                            .label(crate::i18n::tr("Paths"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("explode", "trails", Value::Null, cx)
                            })),
                    )
                    .child(
                        Button::new("ex-fit")
                            .small()
                            .outline()
                            .flex_1()
                            .label(crate::i18n::tr("Fit"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("explode", "fit", Value::Null, cx)
                            })),
                    ),
            )
            .into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn viewer() -> Rect {
        Rect {
            x: 300.,
            y: 50.,
            w: 800.,
            h: 600.,
        }
    }

    const S: Anchor = Anchor::Stack;

    #[test]
    fn undragged_panels_stack_up_from_the_bottom_left_of_the_viewer() {
        let items = [
            ("explode", (360., 200.), None, S),
            ("section", (360., 150.), None, S),
        ];
        let p = layout(Some(viewer()), (1400., 700.), &items);
        assert_eq!(
            p[0].1,
            Rect {
                x: 312.,
                y: 438.,
                w: 360.,
                h: 200.
            }
        );
        // the second stands above the first with a gap
        assert_eq!(
            p[1].1,
            Rect {
                x: 312.,
                y: 280.,
                w: 360.,
                h: 150.
            }
        );
    }

    #[test]
    fn a_dragged_panel_keeps_its_place_and_leaves_the_stack_to_the_others() {
        let items = [
            ("explode", (360., 200.), Some((20., 30.)), S),
            ("section", (360., 150.), None, S),
        ];
        let p = layout(Some(viewer()), (1400., 700.), &items);
        assert_eq!((p[0].1.x, p[0].1.y), (20., 30.));
        // the other one now stands at the bottom
        assert_eq!(p[1].1.y, 488.);
    }

    #[test]
    fn a_panel_cannot_be_lost_off_an_edge() {
        let win = (1000., 600.);
        // far right and far below: the header stays inside
        assert_eq!(clamp_into(win, (360., 200.), (5000., 5000.)), (944., 568.));
        // far left and above: a strip of the panel stays inside
        assert_eq!(clamp_into(win, (360., 200.), (-5000., -40.)), (-304., 0.));
        // inside is untouched
        assert_eq!(clamp_into(win, (360., 200.), (100., 100.)), (100., 100.));
    }

    #[test]
    fn without_a_viewer_the_window_is_the_area() {
        let p = layout(None, (1000., 600.), &[("section", (360., 150.), None, S)]);
        assert_eq!((p[0].1.x, p[0].1.y), (12., 438.));
    }

    #[test]
    fn the_error_card_stands_top_left_and_a_banner_centred_at_the_bottom() {
        let items = [
            ("error", (560., 120.), None, Anchor::TopLeft),
            ("preview", (700., 90.), None, Anchor::Bottom),
        ];
        let p = layout(Some(viewer()), (1400., 700.), &items);
        assert_eq!((p[0].1.x, p[0].1.y), (312., 114.));
        // centred in the viewer (300 + (800 - 700) / 2), 14 above its bottom
        assert_eq!((p[1].1.x, p[1].1.y), (350., 546.));
    }

    #[test]
    fn the_column_stands_above_a_banner() {
        let items = [
            ("preview", (700., 90.), None, Anchor::Bottom),
            ("section", (360., 150.), None, S),
        ];
        let p = layout(Some(viewer()), (1400., 700.), &items);
        // the banner's top is 546: 10 above it is 536, the panel's bottom
        assert_eq!(p[1].1.y, 536. - 150.);
    }

    #[test]
    fn a_dragged_banner_does_not_lift_the_column() {
        let items = [
            ("preview", (700., 90.), Some((100., 100.)), Anchor::Bottom),
            ("section", (360., 150.), None, S),
        ];
        let p = layout(Some(viewer()), (1400., 700.), &items);
        assert_eq!(p[1].1.y, 638. - 150.);
    }

    #[test]
    fn widths_follow_the_page_cards() {
        assert_eq!(panel_width("section", 900.), 360.);
        assert_eq!(panel_width("error", 900.), 560.);
        // a narrow view: the card gives way but stays readable
        assert_eq!(panel_width("error", 400.), 320.);
        assert_eq!(panel_width("preview", 1200.), 860.);
        assert_eq!(panel_width("preview", 500.), 476.);
    }

    #[test]
    fn only_a_visible_state_counts_as_visible() {
        let mut f = FloatUi::default();
        assert!(!f.visible("section"));
        f.states.insert("section".into(), json!({"visible": true}));
        assert!(f.visible("section"));
        f.states.insert("section".into(), json!({"visible": false}));
        assert!(!f.visible("section"));
    }
}
