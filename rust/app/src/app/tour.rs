//! The guided tour (`renderer/tutorial.ts`, E94): the card with "Step n of m", an orange frame around the part of the window
//! the step talks about, and a "Done" tick when the person did what the step invites to.
//!
//! How the frame finds its place: GPUI has no `getBoundingClientRect`, so the areas the tour can point at carry a `track(id)`
//! canvas that stores its bounds while the window is laid out (`RECTS`). The frame is drawn from the bounds of the last
//! frame, and the poll (`tour_tick`) asks for a new render when they changed. The viewer is a native webview that lies over
//! GPUI, so a frame around it is drawn just outside its edge, and nothing dims the rest of the window (a dim layer would
//! go under the webview as well).
//!
//! The steps' texts stay in `SomaApp::TOUR` (app.rs); this file adds what each step points at, what it opens when it is
//! entered, and how to tell that it was done.

use super::*;
use crate::theme::{ACC, ACC_TX, OK, c, ca};
use gpui::{Bounds, FontWeight, Pixels, canvas, point, size};
use serde_json::Value;
use std::collections::HashMap;
use std::sync::Mutex;

/// Bounds of the tracked areas at the last layout, by id.
static RECTS: Mutex<Option<HashMap<&'static str, Bounds<Pixels>>>> = Mutex::new(None);
/// The newest answer of the viewer to a `stats` request (selection, markup, camera).
static STATS: Mutex<Option<Value>> = Mutex::new(None);
/// What the tour last did: the step it entered, the camera at that moment, and the frame it last drew.
static MARK: Mutex<TourMark> = Mutex::new(TourMark {
    entered: None,
    camera: None,
    frame: None,
});

struct TourMark {
    entered: Option<usize>,
    camera: Option<Value>,
    frame: Option<[i32; 4]>,
}

/// An invisible child that records the bounds of its parent under `id`. It does not take part in layout or clicks.
pub fn track(id: &'static str) -> impl IntoElement {
    canvas(
        move |bounds, _, _| {
            if let Ok(mut r) = RECTS.lock() {
                r.get_or_insert_with(HashMap::new).insert(id, bounds);
            }
        },
        |_, _, _, _| {},
    )
    .absolute()
    .inset_0()
}

/// The viewer's `stats` answer, kept for the "done" checks.
pub fn note_stats(v: &Value) {
    if let Ok(mut s) = STATS.lock() {
        *s = Some(v.clone());
    }
}

fn stat(key: &str) -> Option<Value> {
    STATS.lock().ok()?.as_ref()?.get(key).cloned()
}

/// What a step points at: the ids of the tracked areas (their common rectangle is framed).
const TARGETS: [&[&str]; 9] = [
    &["viewer"],
    &["agent"],
    &["agent"],
    &["side", "code"],
    &["viewer"],
    &["viewer"],
    &["history"],
    &["topbar"],
    &["topbar"],
];

/// The common rectangle of the tracked areas that are on screen now.
fn union_rect(ids: &[&str]) -> Option<Bounds<Pixels>> {
    let rects = RECTS.lock().ok()?;
    let map = rects.as_ref()?;
    let mut out: Option<Bounds<Pixels>> = None;
    for id in ids {
        let Some(b) = map.get(id).copied() else {
            continue;
        };
        if b.size.width <= px(0.) || b.size.height <= px(0.) {
            continue;
        }
        out = Some(match out {
            None => b,
            Some(a) => a.union(&b),
        });
    }
    out
}

/// A tracked area is only current when the part of the window is shown now: a closed side panel leaves its old bounds
/// behind, so `tour_tick` forgets what is not drawn (`forget`).
pub fn forget(id: &'static str) {
    if let Ok(mut r) = RECTS.lock() {
        if let Some(m) = r.as_mut() {
            m.remove(id);
        }
    }
}

impl SomaApp {
    /// Opens what the step at `i` talks about (the sidebar and the code column for "The model is code", and so on).
    fn tour_enter(&mut self, i: usize, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = None;
        match i {
            1 | 2 => self.agent_open = true,
            3 => {
                self.side = Some(shell::Side::Files);
                self.code_open = true;
                self.code_view = shell::CodeView::Code;
            }
            0 | 4 | 5 | 6 | 7 | 8 => {
                self.side = None;
                self.code_open = false;
            }
            _ => {}
        }
        if let Ok(mut m) = MARK.lock() {
            m.entered = Some(i);
            m.camera = stat("camera");
            m.frame = None;
        }
        cx.notify();
    }

    /// Called ten times a second from the viewer poll: enters a new step, asks the viewer for its state while a step waits
    /// for it, and asks for a new render when the framed part moved.
    pub(super) fn tour_tick(&mut self, cx: &mut Context<Self>) {
        self.tour_selftest();
        let Some(i) = self.tour else {
            if let Ok(mut m) = MARK.lock() {
                m.entered = None;
                m.frame = None;
            }
            return;
        };
        let i = i.min(TARGETS.len() - 1);
        let entered = MARK.lock().ok().and_then(|m| m.entered);
        if entered != Some(i) {
            self.tour_enter(i, cx);
        }
        if matches!(i, 4 | 5) {
            if let Some(v) = &self.viewer {
                v.send(cx, &viewer::ViewerMessage::Stats);
            }
        }
        // a closed panel must not keep its old frame
        if self.side.is_none() {
            forget("side");
        }
        if !self.code_open {
            forget("code");
        }
        if !self.agent_open {
            forget("agent");
        }
        let now = union_rect(TARGETS[i]).map(rect_key);
        let changed = MARK.lock().is_ok_and(|mut m| {
            let c = m.frame != now;
            m.frame = now;
            c
        });
        if changed || matches!(i, 4 | 5 | 6) {
            cx.notify(); // also keeps the "Done" tick of the waiting steps up to date
        }
    }

    /// Development self test (`SOMA_SELFTEST` with `SOMA_SELFTEST_TOUR=1`): walks the tour and logs the rectangle each
    /// step frames, so the places can be checked without looking at the screen.
    fn tour_selftest(&mut self) {
        use std::io::Write as _;
        static TICKS: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(0);
        let (Some(log), true) = (
            self.selftest_log.clone(),
            std::env::var_os("SOMA_SELFTEST_TOUR").is_some(),
        ) else {
            return;
        };
        if self.model.is_none() || self.parts.is_empty() {
            return;
        }
        let t = TICKS.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
        let (step, phase) = ((t / 12) as usize, t % 12);
        if step >= TARGETS.len() {
            return;
        }
        if phase == 0 {
            self.tour = Some(step);
        }
        if phase == 10 {
            let r = union_rect(TARGETS[step]).map(rect_key);
            let frame = self.tour_frame().is_some();
            if let Ok(mut f) = std::fs::OpenOptions::new().append(true).open(&log) {
                let _ = writeln!(
                    f,
                    "tour: step {} {:?} rect {:?} frame {} done {}",
                    step + 1,
                    TARGETS[step],
                    r,
                    frame,
                    self.tour_done(step)
                );
            }
        }
    }

    /// Did the person do what step `i` invites to? Only some steps ask for something.
    fn tour_done(&self, i: usize) -> bool {
        match i {
            // turned the view
            4 => {
                let now = stat("camera");
                let before = MARK.lock().ok().and_then(|m| m.camera.clone());
                now.is_some() && before.is_some() && now != before
            }
            // the markup is open
            5 => stat("markup").and_then(|v| v.as_bool()).unwrap_or(false),
            // looking at an earlier version
            6 => viewer_ext::showing_version().is_some(),
            _ => false,
        }
    }

    /// The orange frame around the part of the window the step is about (drawn over everything, takes no clicks).
    pub(super) fn tour_frame(&self) -> Option<AnyElement> {
        let i = self.tour?.min(TARGETS.len() - 1);
        if self.model.is_none() || self.settings_open || self.page.is_some() {
            return None;
        }
        let r = union_rect(TARGETS[i])?;
        let pad = px(4.);
        let bar = px(3.);
        // outside the edge: a native webview in the area would cover a frame drawn inside it
        let frame = Bounds::new(
            point(r.origin.x - pad - bar, r.origin.y - pad - bar),
            size(
                r.size.width + (pad + bar) * 2.,
                r.size.height + (pad + bar) * 2.,
            ),
        );
        Some(
            div()
                .absolute()
                .left(frame.origin.x)
                .top(frame.origin.y)
                .w(frame.size.width)
                .h(frame.size.height)
                .rounded(px(8.))
                .border(bar)
                .border_color(c(ACC))
                .bg(ca(ACC, 0.04))
                .into_any_element(),
        )
    }

    /// One card of the tour: "Step n of m" with the "Done" tick, title, text, Skip, Back and Next.
    pub(super) fn tour_card_ui(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let i = self.tour?;
        let (title, text) = Self::TOUR[i.min(Self::TOUR.len() - 1)];
        let (title, text) = (crate::i18n::tr(title), crate::i18n::tr(text));
        let last = i + 1 >= Self::TOUR.len();
        let done = self.tour_done(i);
        Some(
            div()
                .flex()
                .flex_col()
                .gap_1()
                .px_3()
                .py_2()
                .border_t_1()
                .border_color(cx.theme().border)
                .bg(cx.theme().accent)
                .child(
                    div()
                        .flex()
                        .items_center()
                        .gap_2()
                        .child(
                            div()
                                .text_xs()
                                .text_color(cx.theme().muted_foreground)
                                .child(crate::tf!("Step {} of {}", i + 1, Self::TOUR.len())),
                        )
                        .when(done, |d| {
                            d.child(
                                div()
                                    .text_xs()
                                    .font_weight(FontWeight::MEDIUM)
                                    .text_color(c(OK))
                                    .child(crate::i18n::tr("\u{2713} Done")),
                            )
                        }),
                )
                .child(
                    div()
                        .text_sm()
                        .font_weight(FontWeight::MEDIUM)
                        .text_color(c(ACC_TX))
                        .child(title),
                )
                .child(div().text_xs().child(text))
                .child(
                    div()
                        .flex()
                        .gap_1()
                        .child(
                            Button::new("tour-skip")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("Skip"))
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.tour = None;
                                    cx.notify();
                                })),
                        )
                        .child(div().flex_1())
                        .child(
                            Button::new("tour-back")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("Back"))
                                .when(i == 0, |b| b.disabled(true))
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.tour = this.tour.map(|i| i.saturating_sub(1));
                                    cx.notify();
                                })),
                        )
                        .child(
                            Button::new("tour-next")
                                .small()
                                .primary()
                                .label(if last { crate::i18n::tr("Done") } else { crate::i18n::tr("Next") })
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.tour = match this.tour {
                                        Some(i) if i + 1 < Self::TOUR.len() => Some(i + 1),
                                        _ => {
                                            // finished: the start card does not come back
                                            this.set_setting(
                                                serde_json::json!({"start": {"tutorialCard": false}}),
                                                cx,
                                            );
                                            None
                                        }
                                    };
                                    cx.notify();
                                })),
                        ),
                )
                .into_any_element(),
        )
    }
}

fn rect_key(b: Bounds<Pixels>) -> [i32; 4] {
    [
        f32::from(b.origin.x).round() as i32,
        f32::from(b.origin.y).round() as i32,
        f32::from(b.size.width).round() as i32,
        f32::from(b.size.height).round() as i32,
    ]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_step_points_at_something() {
        assert_eq!(TARGETS.len(), SomaApp::TOUR.len());
        assert!(TARGETS.iter().all(|t| !t.is_empty()));
    }

    #[test]
    fn union_of_two_areas_covers_both() {
        let a = Bounds::new(point(px(0.), px(0.)), size(px(10.), px(10.)));
        let b = Bounds::new(point(px(20.), px(5.)), size(px(10.), px(10.)));
        let u = a.union(&b);
        assert_eq!(rect_key(u), [0, 0, 30, 15]);
    }
}
