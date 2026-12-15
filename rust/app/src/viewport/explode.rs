//! The explode tool of the native view (NATIVE-VIEWER.md Phase 3.2): the card's state (`panels.ts` `explode.snap`), its
//! commands, the animation between two amounts and the trails. The geometry is `viewer_rs::explode`: a simplified port
//! (one axis, no disassembly order), so the step buttons stay off and the card says so.

use super::*;
use std::time::Instant;
use viewer_rs::LineSet;
use viewer_rs::explode::{self, OPEN_AMOUNT};
use viewer_rs::glam::Vec3;

/// A move of the slider from one amount to another.
#[derive(Clone, Copy)]
pub(super) struct Anim {
    from: f64,
    to: f64,
    start: Instant,
    ms: f64,
    /// Turn the tool off when it arrives (the close button: the parts slide home first).
    then_close: bool,
}

/// What the tool keeps between frames.
#[derive(Default)]
pub(super) struct ExplodeUi {
    pub active: bool,
    pub trails: bool,
    /// 0.25, 0.5, 1 or 2 (a multiple of the normal speed).
    pub speed: Option<f64>,
    pub anim: Option<Anim>,
}

/// The time a move takes at the normal speed (`MOVE_MS` of explodetool.ts).
const MOVE_MS: f64 = 450.0;
/// The time of playing the whole way from assembled to the far end.
const PLAY_MS: f64 = 1600.0;

impl Viewport {
    fn explode_speed(&self) -> f64 {
        self.ex.speed.unwrap_or(1.0)
    }

    fn explode_amount(&self) -> f64 {
        self.scene.as_ref().map_or(0.0, |s| s.explode_amount)
    }

    /// Puts the line sets into the scene: the trails of the explode tool (when on) and what the measure tool draws.
    pub(super) fn sync_lines(&mut self) {
        let measure = self.measure_line_sets();
        let drawing = self.drawing_line_sets();
        let Some(scene) = &mut self.scene else { return };
        scene.line_sets.clear();
        if self.ex.active && self.ex.trails && scene.explode_amount > 0.0 {
            let offsets = scene.explode_offsets();
            let points = explode::trails(&scene.model, &offsets);
            if !points.is_empty() {
                // the violet of previews (VIO), linear
                scene.line_sets.push(LineSet {
                    points,
                    color: [0.325, 0.381, 1.0, 1.0],
                });
            }
        }
        scene.line_sets.extend(measure);
        scene.line_sets.extend(drawing);
        self.dirty = true;
    }

    /// The explode state changed: the lines and the card.
    pub(super) fn sync_explode(&mut self) {
        self.sync_lines();
        self.post_explode_card();
    }

    /// Moves the slider to `to`, animated (the speed multiplies how fast).
    fn explode_to(&mut self, to: f64, ms: f64, then_close: bool) {
        let from = self.explode_amount();
        if (from - to).abs() < 1e-6 {
            self.ex.anim = None;
            if then_close {
                self.ex.active = false;
            }
            self.sync_explode();
            return;
        }
        self.ex.anim = Some(Anim {
            from,
            to,
            start: Instant::now(),
            ms: ms / self.explode_speed(),
            then_close,
        });
    }

    pub(super) fn toggle_explode(&mut self, cx: &mut Context<Self>) {
        if self.scene.is_none() {
            return;
        }
        if self.ex.active {
            self.explode_to(0.0, MOVE_MS, true);
        } else {
            self.ex.active = true;
            self.explode_to(OPEN_AMOUNT as f64, MOVE_MS, false);
        }
        self.sync_explode();
        cx.notify();
    }

    /// One animation step; true while there is more to come (the caller asks for another frame).
    pub(super) fn explode_tick(&mut self) -> bool {
        let Some(a) = self.ex.anim else { return false };
        let t = (a.start.elapsed().as_secs_f64() * 1000.0 / a.ms.max(1.0)).clamp(0.0, 1.0);
        // ease in and out
        let e = t * t * (3.0 - 2.0 * t);
        if let Some(s) = &mut self.scene {
            s.explode_amount = a.from + (a.to - a.from) * e;
        }
        if t >= 1.0 {
            self.ex.anim = None;
            if a.then_close {
                self.ex.active = false;
            }
        }
        self.sync_explode();
        self.ex.anim.is_some()
    }

    pub(super) fn explode_busy(&self) -> bool {
        self.ex.anim.is_some()
    }

    /// What the card shows.
    pub(super) fn explode_snap(&self) -> Value {
        if !self.ex.active {
            return json!({"visible": false});
        }
        let amount = self.explode_amount();
        let pct = (amount * 100.0).round();
        let moving = self.ex.anim.is_some();
        let axis = self
            .scene
            .as_ref()
            .map(|s| ["X", "Y", "Z"][explode::auto_axis(&s.model)])
            .unwrap_or("Z");
        let speed = self.explode_speed();
        let off = json!({"disabled": true, "on": false});
        json!({
            "visible": true,
            "range": {"min": 0, "max": 100, "step": 1, "value": pct, "disabled": false},
            "value": format!("{pct} %"),
            "step": "", "names": "",
            "hint": crate::tf!("The parts are pulled apart along {} for display only (a simple explode: no step-by-step order yet).", axis),
            "warn": false,
            "speed": if speed == speed.trunc() { format!("{}", speed as i64) } else { format!("{speed}") },
            "speedDisabled": false,
            "back": off, "next": off,
            "assemble": {"disabled": amount <= 0.0 && !moving, "on": false},
            "play": {"disabled": amount >= 1.0 && !moving, "on": moving},
            "send": {"disabled": amount <= 0.0, "on": false},
            "trails": {"disabled": false, "on": self.ex.trails},
        })
    }

    pub(super) fn post_explode_card(&self) {
        self.post(json!({
            "type": "ext", "op": "panel_state", "id": "explode", "state": self.explode_snap(),
        }));
    }

    /// The card's controls (`panels.ts` `explode.cmd`).
    pub(super) fn explode_cmd(&mut self, cmd: &str, value: &Value, cx: &mut Context<Self>) {
        match cmd {
            "range" => {
                if let (Some(v), Some(s)) = (value.as_f64(), &mut self.scene) {
                    self.ex.anim = None;
                    s.explode_amount = (v / 100.0).clamp(0.0, 1.0);
                }
            }
            "speed" => {
                self.ex.speed = value
                    .as_str()
                    .and_then(|t| t.parse::<f64>().ok())
                    .filter(|v| [0.25, 0.5, 1.0, 2.0].contains(v));
            }
            "play" => {
                if self.ex.anim.is_some() {
                    self.ex.anim = None;
                } else {
                    self.explode_to(1.0, PLAY_MS, false);
                }
            }
            "assemble" => {
                if self.ex.anim.is_some() {
                    self.ex.anim = None;
                } else {
                    self.explode_to(0.0, PLAY_MS, false);
                }
            }
            "trails" => self.ex.trails = !self.ex.trails,
            "fit" => {
                let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
                if let Some(s) = &mut self.scene {
                    let offsets = s.explode_offsets();
                    let (mut lo, mut hi) = (Vec3::splat(f32::MAX), Vec3::splat(f32::MIN));
                    for (i, p) in s.model.parts.iter().enumerate().filter(|(_, p)| p.visible) {
                        let o = offsets.get(i).copied().unwrap_or_default();
                        lo = lo.min(p.bbox.0 + o);
                        hi = hi.max(p.bbox.1 + o);
                    }
                    if lo.x <= hi.x {
                        s.camera.fit((lo, hi), w, h);
                    }
                }
            }
            "send" => {
                if let Some(t) = self.explode_agent_text() {
                    self.post(json!({"type": "insert", "text": t}));
                }
            }
            "close" => self.explode_to(0.0, MOVE_MS, true),
            _ => return,
        }
        self.sync_explode();
        cx.notify();
    }

    /// The text for the agent: an exploded view is only a way of looking (`ExplodeTool.agentText`).
    pub(super) fn explode_agent_text(&self) -> Option<String> {
        let a = self.explode_amount();
        if !self.ex.active || a <= 0.0 {
            return None;
        }
        Some(format!(
            "exploded view ({} %): the parts are only pulled apart for display, their position in the picture is not the assembled position",
            (a * 100.0).round()
        ))
    }

    /// The Explode button of the dock.
    pub(super) fn dock_explode(&mut self, cx: &mut Context<Self>) -> gpui::AnyElement {
        let on = self.ex.active;
        self.dock_button("dock-explode", "explode", "Explode", on, cx, |t, cx| {
            t.toggle_explode(cx)
        })
    }
}
