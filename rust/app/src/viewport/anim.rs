//! Animation playback in the native viewport (Phase 3): the port of `rust/viewer/src/anim.ts` (animation half). The app's
//! animation panel sends `anim_*` messages and reads back `anim_state`; the picture, the poses, the camera of the animation
//! and its texts (title, subtitle, labels) are made here.

use super::*;
use gpui::AnyElement;
use std::time::Instant;
use viewer_rs::anim::{AnimData, AnimFrame};
use viewer_rs::glam::Vec3;

pub(super) struct AnimUi {
    pub(super) data: Option<AnimData>,
    id: String,
    name: String,
    pub(super) active: bool,
    t: f32,
    playing: bool,
    last: Option<Instant>,
    follow: bool,
    looping: bool,
    texts: bool,
    speed: f32,
    last_post: Option<Instant>,
    /// What the person had before the animation took over: (visible, ghosted) per part.
    base: Vec<(bool, bool)>,
    /// The frame on screen, for the texts.
    pub(super) frame: Option<AnimFrame>,
}

impl Default for AnimUi {
    fn default() -> Self {
        Self {
            data: None,
            id: String::new(),
            name: String::new(),
            active: false,
            t: 0.0,
            playing: false,
            last: None,
            follow: true,
            looping: false,
            texts: true,
            speed: 1.0,
            last_post: None,
            base: Vec::new(),
            frame: None,
        }
    }
}

impl Viewport {
    fn anim_state_json(&self) -> Value {
        let a = &self.an;
        let steps: Vec<Value> = a.data.as_ref().map_or(Vec::new(), |d| {
            d.steps()
                .iter()
                .map(|s| json!({"start": s.start, "end": s.end, "text": s.text}))
                .collect()
        });
        let from_subtitles = a
            .data
            .as_ref()
            .is_some_and(|d| d.meta.captions.iter().any(|c| !c.text.is_empty()));
        json!({
            "type": "anim_state", "active": a.active, "id": if a.active { json!(a.id) } else { Value::Null },
            "name": if a.active { json!(a.name) } else { Value::Null },
            "t": (a.t * 1000.0).round() / 1000.0, "duration": a.data.as_ref().map_or(0.0, |d| d.duration()),
            "playing": a.playing, "follow": a.follow, "loop": a.looping, "texts": a.texts, "speed": a.speed,
            "steps": steps, "stepsFromSubtitles": from_subtitles,
        })
    }

    fn anim_post(&mut self, force: bool) {
        let now = Instant::now();
        if !force
            && self
                .an
                .last_post
                .is_some_and(|l| now.duration_since(l).as_millis() < 120)
        {
            return;
        }
        self.an.last_post = Some(now);
        self.post(self.anim_state_json());
    }

    /// The state at `t` into the scene: poses, hidden and ghosted parts, the camera when it follows.
    fn anim_apply(&mut self) {
        let Some(data) = &self.an.data else { return };
        let Some(scene) = &mut self.scene else { return };
        let f = data.frame(self.an.t);
        let mut poses = Vec::with_capacity(scene.model.parts.len());
        for (i, p) in scene.model.parts.iter_mut().enumerate() {
            let (vis, ghost) = self.an.base.get(i).copied().unwrap_or((true, false));
            p.visible = vis && !f.hidden.contains(&p.name);
            p.ghosted = ghost || f.ghost.contains(&p.name);
            poses.push(match f.poses.get(&p.name) {
                Some((t, q)) => viewer_rs::Pose {
                    t: *t,
                    q: q.to_array(),
                },
                None => viewer_rs::Pose {
                    t: Vec3::ZERO,
                    q: [0.0, 0.0, 0.0, 1.0],
                },
            });
        }
        scene.poses = poses;
        if self.an.follow {
            let (pos, target) = f.camera;
            let off = pos - target;
            let dist = off.length();
            scene.camera.target = target;
            if dist > 1e-6 {
                scene.camera.dist = dist;
                scene.camera.set_dir(off / dist);
            }
        }
        self.an.frame = Some(f);
        self.dirty = true;
    }

    fn anim_off(&mut self) {
        if !self.an.active {
            return;
        }
        if let Some(scene) = &mut self.scene {
            for (i, p) in scene.model.parts.iter_mut().enumerate() {
                if let Some((v, g)) = self.an.base.get(i) {
                    p.visible = *v;
                    p.ghosted = *g;
                }
            }
            scene.poses.clear();
        }
        self.an.active = false;
        self.an.playing = false;
        self.an.last = None;
        self.an.frame = None;
        self.dirty = true;
        self.anim_post(true);
    }

    fn anim_show(&mut self, url: &str, id: &str, name: &str, at: f32) {
        let Some(path) = self.file_of(url) else {
            return self
                .post(json!({"type": "anim_error", "message": format!("not found: {url}")}));
        };
        let parsed = std::fs::read(&path)
            .map_err(|e| format!("{}: {e}", path.display()))
            .and_then(|b| AnimData::parse(&b));
        let data = match parsed {
            Ok(d) => d,
            Err(e) => return self.post(json!({"type": "anim_error", "message": e})),
        };
        if self.scene.is_none() {
            return self
                .post(json!({"type": "anim_error", "message": "there is no model to show"}));
        }
        // an animation needs the parts assembled: explode ends
        if self.ex.active {
            self.ex.active = false;
            self.ex.anim = None;
            if let Some(s) = &mut self.scene {
                s.explode_amount = 0.0;
            }
            self.sync_explode();
        }
        if !self.an.active {
            if let Some(scene) = &self.scene {
                self.an.base = scene
                    .model
                    .parts
                    .iter()
                    .map(|p| (p.visible, p.ghosted))
                    .collect();
            }
        }
        self.an.id = id.to_string();
        self.an.name = if name.is_empty() {
            data.meta.name.clone()
        } else {
            name.to_string()
        };
        self.an.t = at.clamp(0.0, data.duration());
        self.an.data = Some(data);
        self.an.active = true;
        self.an.playing = false;
        self.anim_apply();
        self.anim_post(true);
    }

    fn anim_play(&mut self) {
        let Some(d) = &self.an.data else { return };
        if !self.an.active || self.an.playing {
            return;
        }
        if self.an.t >= d.duration() - 1e-6 {
            self.an.t = 0.0;
        }
        self.an.playing = true;
        self.an.last = Some(Instant::now());
        self.anim_post(true);
    }

    fn anim_pause(&mut self) {
        self.an.playing = false;
        self.an.last = None;
        self.anim_post(true);
    }

    pub(super) fn anim_busy(&self) -> bool {
        self.an.playing
    }

    /// One step of the clock; `true` while it goes on.
    pub(super) fn anim_tick(&mut self) -> bool {
        if !self.an.playing {
            return false;
        }
        let now = Instant::now();
        let dt = self
            .an
            .last
            .map_or(0.0, |l| now.duration_since(l).as_secs_f32());
        self.an.last = Some(now);
        let dur = self.an.data.as_ref().map_or(0.0, |d| d.duration());
        self.an.t += dt * self.an.speed;
        if self.an.t >= dur {
            if self.an.looping && dur > 1e-3 {
                self.an.t %= dur;
            } else {
                self.an.t = dur;
                self.an.playing = false;
                self.an.last = None;
                self.anim_apply();
                self.anim_post(true);
                return false;
            }
        }
        self.anim_apply();
        self.anim_post(false);
        true
    }

    /// The `anim_*` messages of the panel.
    pub(super) fn anim_message(&mut self, m: &Value) {
        let str_of = |k: &str| m.get(k).and_then(Value::as_str).unwrap_or("");
        let on = m.get("on").and_then(Value::as_bool).unwrap_or(false);
        match str_of("type") {
            "anim_show" => self.anim_show(
                str_of("url"),
                str_of("id"),
                str_of("name"),
                m.get("at").and_then(Value::as_f64).unwrap_or(0.0) as f32,
            ),
            "anim_hide" => self.anim_off(),
            "anim_play" => self.anim_play(),
            "anim_pause" => self.anim_pause(),
            "anim_toggle" => {
                if self.an.playing {
                    self.anim_pause();
                } else {
                    self.anim_play();
                }
            }
            "anim_seek" => {
                self.an.playing = false;
                let dur = self.an.data.as_ref().map_or(0.0, |d| d.duration());
                self.an.t =
                    (m.get("t").and_then(Value::as_f64).unwrap_or(0.0) as f32).clamp(0.0, dur);
                self.anim_apply();
                self.anim_post(true);
            }
            "anim_follow" => {
                self.an.follow = on;
                self.anim_apply();
                self.anim_post(true);
            }
            "anim_loop" => {
                self.an.looping = on;
                self.anim_post(true);
            }
            "anim_texts" => {
                self.an.texts = on;
                self.dirty = true;
                self.anim_post(true);
            }
            "anim_speed" => {
                self.an.speed = m.get("value").and_then(Value::as_f64).unwrap_or(1.0) as f32;
                self.an.last = self.an.last.map(|_| Instant::now());
                self.anim_post(true);
            }
            "anim_state_request" => self.anim_post(true),
            _ => {}
        }
    }

    /// Title, subtitle, caption and labels of the frame, drawn over the view (`paintOverlay`).
    pub(super) fn anim_texts_overlay(&self) -> Vec<AnyElement> {
        let mut out = Vec::new();
        let (true, true, Some(f), Some(scene)) =
            (self.an.active, self.an.texts, &self.an.frame, &self.scene)
        else {
            return out;
        };
        let (w, h) = self.view_px();
        let wide = px(w / self.scale);
        if let Some((title, sub)) = &f.title {
            out.push(
                div()
                    .absolute()
                    .top_0()
                    .left_0()
                    .w(wide)
                    .h(px(h / self.scale))
                    .flex()
                    .flex_col()
                    .items_center()
                    .justify_center()
                    .gap_2()
                    .child(
                        div()
                            .px_4()
                            .py_2()
                            .rounded_md()
                            .bg(gpui::rgba(0x000000a0))
                            .text_color(gpui::white())
                            .text_size(px(28.))
                            .child(title.clone()),
                    )
                    .children(sub.clone().map(|s| {
                        div()
                            .px_3()
                            .py_1()
                            .rounded_md()
                            .bg(gpui::rgba(0x000000a0))
                            .text_color(gpui::rgba(0xffffffd0))
                            .text_size(px(16.))
                            .child(s)
                    }))
                    .into_any_element(),
            );
        }
        for (text, at) in &f.labels {
            if let Some((sx, sy, _)) = scene.camera.project(*at, w, h) {
                out.push(
                    div()
                        .absolute()
                        .left(px(sx * w / self.scale + 8.))
                        .top(px(sy * h / self.scale - 10.))
                        .px_2()
                        .py_0p5()
                        .rounded_md()
                        .bg(gpui::rgba(0x000000b0))
                        .text_color(gpui::white())
                        .text_size(px(12.))
                        .child(text.clone())
                        .into_any_element(),
                );
            }
        }
        if let Some(cap) = &f.caption {
            out.push(
                div()
                    .absolute()
                    .left_0()
                    .bottom(px(24.))
                    .w(wide)
                    .flex()
                    .justify_center()
                    .child(
                        div()
                            .max_w(px(640.))
                            .px_3()
                            .py_1()
                            .rounded_md()
                            .bg(gpui::rgba(0x000000b8))
                            .text_color(gpui::white())
                            .text_size(px(15.))
                            .child(cap.clone()),
                    )
                    .into_any_element(),
            );
        }
        out
    }
}
