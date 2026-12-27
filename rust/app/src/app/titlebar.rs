//! The top bar is the window's title bar: no strip of the system above the app in colours of its own. Empty space in the bar
//! moves the window (a double click maximizes it), minimize, maximize and close sit at its right end in the app's style.
//!
//! Windows: the areas are reported to the system (`window_control_area`), so moving, snapping, the layout menu of the
//! maximize button and the close request work as with a normal title bar. macOS keeps its three buttons, the bar leaves room for
//! them. Linux: the window manager draws the frame; only where it leaves that to the app (Wayland without server side
//! decorations) the buttons are ours.

use super::*;
use crate::icons::icon;
use crate::theme::{BG, ERR, S1, S3, TOP_H, TX, TX2, c};
use gpui::{Decorations, MouseButton, MouseDownEvent, MouseMoveEvent, WindowControlArea};

const BUTTON_W: f32 = 42.;
/// The top edge of the window stays free for resizing: an area that moves the window would win over it.
const EDGE: f32 = 5.;
/// Room for the three buttons of macOS.
const MAC_BUTTONS: f32 = 74.;

/// What `main.rs` opens the window with.
pub fn options() -> gpui::TitlebarOptions {
    gpui::TitlebarOptions {
        title: Some("LazyCAD".into()),
        appears_transparent: true,
        traffic_light_position: Some(gpui::point(px(14.), px(15.))),
    }
}

/// Whether minimize, maximize and close are the app's to draw.
fn own_buttons(window: &Window) -> bool {
    if window.is_fullscreen() {
        return false;
    }
    cfg!(target_os = "windows")
        || (cfg!(target_os = "linux")
            && matches!(window.window_decorations(), Decorations::Client { .. }))
}

/// Free space the top bar keeps at its left and right end for the window's buttons.
pub fn insets(window: &Window) -> (f32, f32) {
    let left = if cfg!(target_os = "macos") && !window.is_fullscreen() {
        MAC_BUTTONS
    } else {
        0.
    };
    let right = if own_buttons(window) {
        3. * BUTTON_W
    } else {
        0.
    };
    (left, right)
}

/// What of the top bar fits. In a narrow window things go in the order of their worth: the save time, the numbers of the build,
/// words next to icons, the column switches, theme and language (also in Settings), import and export (then in the menu of the
/// model's name).
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Fit {
    pub all: bool,
    pub numbers: bool,
    pub words: bool,
    pub columns: bool,
    pub switches: bool,
    pub files: bool,
    pub auto: bool,
}

impl Fit {
    pub fn of(window: &Window) -> Self {
        let (left, right) = insets(window);
        Self::width(f32::from(window.viewport_size().width) - left - right)
    }

    fn width(w: f32) -> Self {
        Self {
            all: w >= 1080.,
            numbers: w >= 980.,
            words: w >= 900.,
            columns: w >= 720.,
            switches: w >= 610.,
            files: w >= 520.,
            auto: w >= 420.,
        }
    }
}

/// A control in the top bar: what is behind it (the area that moves the window) does not get its clicks.
pub fn control(child: impl IntoElement) -> gpui::Div {
    div().flex_none().occlude().child(child)
}

impl SomaApp {
    /// The area that moves the window. It lies behind the controls of the bar, or above a page that covers the whole window.
    fn drag_area(&self, id: &'static str, window: &Window, cx: &mut Context<Self>) -> AnyElement {
        let (left, right) = insets(window);
        let edge = if window.is_maximized() { 0. } else { EDGE };
        let area = div()
            .id(id)
            .absolute()
            .top(px(edge))
            .left(px(left))
            .right(px(right))
            .h(px(TOP_H - edge));
        if cfg!(target_os = "windows") {
            return area
                .window_control_area(WindowControlArea::Drag)
                .into_any_element();
        }
        area.on_mouse_down(
            MouseButton::Left,
            cx.listener(|this, ev: &MouseDownEvent, window, _| {
                this.title_drag = ev.click_count == 1;
                if ev.click_count == 2 {
                    if cfg!(target_os = "macos") {
                        window.titlebar_double_click();
                    } else {
                        window.zoom_window();
                    }
                }
            }),
        )
        .on_mouse_move(cx.listener(|this, ev: &MouseMoveEvent, window, _| {
            // only a press that began here: selecting text up into the bar must not move the window
            if std::mem::take(&mut this.title_drag) && ev.dragging() {
                window.start_window_move();
            }
        }))
        .into_any_element()
    }

    /// Behind the content of the top bar.
    pub(super) fn title_drag_area(
        &self,
        window: &Window,
        cx: &mut Context<Self>,
    ) -> Option<AnyElement> {
        // a frame of the window manager moves the window itself
        let own = !cfg!(target_os = "linux") || own_buttons(window);
        own.then(|| self.drag_area("title-drag", window, cx))
    }

    /// Drawn last, above every page and dialog: a window can always be moved, minimized and closed.
    pub(super) fn window_buttons(
        &self,
        covered: bool,
        window: &Window,
        cx: &mut Context<Self>,
    ) -> Vec<AnyElement> {
        let mut out = Vec::new();
        if covered && !cfg!(target_os = "linux") {
            out.push(self.drag_area("title-drag-top", window, cx));
        }
        if !own_buttons(window) {
            return out;
        }
        let active = window.is_window_active();
        let button = |id: &'static str, name: &'static str, size: f32, area: WindowControlArea| {
            let close = area == WindowControlArea::Close;
            div()
                .id(id)
                .w(px(BUTTON_W))
                .h_full()
                .flex_none()
                .flex()
                .items_center()
                .justify_center()
                .text_color(c(TX2))
                // like the system does it: a window in the background has quieter buttons
                .when(!active, |d| d.opacity(0.55))
                .hover(|d| {
                    if close {
                        d.bg(c(ERR)).text_color(c(BG)).opacity(1.)
                    } else {
                        d.bg(c(S3)).text_color(c(TX)).opacity(1.)
                    }
                })
                .occlude()
                .child(icon(name, size))
                .when(cfg!(target_os = "windows"), |d| d.window_control_area(area))
                .when(!cfg!(target_os = "windows"), |d| {
                    d.on_click(move |_: &ClickEvent, window, _| match area {
                        WindowControlArea::Min => window.minimize_window(),
                        WindowControlArea::Max => window.zoom_window(),
                        _ => window.remove_window(),
                    })
                })
        };
        let (max_icon, max_size) = if window.is_maximized() {
            ("winrestore", 14.)
        } else {
            ("square", 13.)
        };
        out.push(
            div()
                .id("window-buttons")
                .absolute()
                .top_0()
                .right_0()
                .when(!covered, |d| d.bg(c(S1)))
                .h(px(TOP_H - 1.))
                .flex()
                .child(button("win-min", "minus", 15., WindowControlArea::Min))
                .child(button(
                    "win-max",
                    max_icon,
                    max_size,
                    WindowControlArea::Max,
                ))
                .child(button("win-close", "x", 16., WindowControlArea::Close))
                .into_any_element(),
        );
        out
    }
}

#[cfg(test)]
mod tests {
    use super::Fit;

    #[test]
    fn a_narrower_window_never_shows_more() {
        let count = |w: f32| {
            let f = Fit::width(w);
            [
                f.all, f.numbers, f.words, f.columns, f.switches, f.files, f.auto,
            ]
            .iter()
            .filter(|x| **x)
            .count()
        };
        assert_eq!((count(1154.), count(300.)), (7, 0));
        for w in 300..1300 {
            assert!(count(w as f32) <= count(w as f32 + 1.));
        }
    }
}
