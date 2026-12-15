//! The video player (Phase 3): the port of `videoview.ts` (the part that shows the picture). The Animation panel has the
//! controls and sends `video_show`, `video_hide`, `video_play`, `video_pause`, `video_step`, `video_seek` and
//! `video_state_request`; the viewport decodes the file (`mfvideo.rs`), shows the picture in a card and answers with
//! `{type: "ext", op: "video_state", state}`. Videos of `soma render` run at 30 frames a second.

use super::*;
use gpui::AnyElement;
use std::time::Instant;

const DEFAULT_FRAME: f64 = 1.0 / 30.0;

#[derive(Default)]
pub(super) struct VideoUi {
    dec: Option<mfvideo::Decoder>,
    open: bool,
    rel: String,
    name: String,
    err: Option<String>,
    playing: bool,
    /// Time of the picture on screen, and where the clock of playing started.
    t: f64,
    started: Option<(Instant, f64)>,
    duration: f64,
    image: Option<Arc<gpui::RenderImage>>,
    old_image: Option<Arc<gpui::RenderImage>>,
    size: (u32, u32),
    muted: bool,
}

impl VideoUi {
    pub(super) fn take_old_image(&mut self) -> Option<Arc<gpui::RenderImage>> {
        self.old_image.take()
    }
}

impl Viewport {
    pub(super) fn video_busy(&self) -> bool {
        self.vd.open && self.vd.playing
    }

    fn video_post(&mut self) {
        let v = &self.vd;
        let state = json!({
            "type": "video_state", "open": v.open, "rel": v.rel, "playing": v.playing,
            "t": (v.t * 1000.0).round() / 1000.0, "duration": (v.duration * 1000.0).round() / 1000.0,
            "muted": v.muted, "volume": 1.0, "frame": DEFAULT_FRAME,
        });
        self.post(json!({"type": "ext", "op": "video_state", "state": state}));
    }

    fn video_set_frame(&mut self, f: mfvideo::Frame) {
        self.vd.t = f.t;
        self.vd.size = (f.w, f.h);
        let Some(img) = image::RgbaImage::from_raw(f.w, f.h, f.bgra) else {
            return;
        };
        // gpui's RenderImage holds BGRA bytes, which is what the decoder gives
        self.vd.old_image = self.vd.image.take();
        self.vd.image = Some(Arc::new(gpui::RenderImage::new(vec![image::Frame::new(
            img,
        )])));
        self.dirty = true;
    }

    fn video_off(&mut self) {
        self.vd.dec = None;
        self.vd.open = false;
        self.vd.playing = false;
        self.vd.started = None;
        self.vd.err = None;
        self.vd.rel.clear();
        self.vd.old_image = self.vd.image.take();
        self.video_post();
        self.dirty = true;
    }

    fn video_show(&mut self, m: &Value) {
        let url = m.get("url").and_then(Value::as_str).unwrap_or("");
        let at = m.get("at").and_then(Value::as_f64).unwrap_or(0.0);
        // the player takes the picture: the other tools end
        if self.an.active {
            self.anim_message(&json!({"type": "anim_hide"}));
        }
        if self.rs.active {
            self.result_message(&json!({"type": "result_hide"}));
        }
        self.vd.rel = m
            .get("rel")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_string();
        self.vd.name = m
            .get("name")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_string();
        self.vd.open = true;
        self.vd.playing = false;
        self.vd.started = None;
        self.vd.err = None;
        self.vd.dec = None;
        let Some(path) = self.file_of(url) else {
            self.vd.err = Some(format!("Could not load the video: not found: {url}"));
            return self.video_post();
        };
        match mfvideo::Decoder::open(&path) {
            Ok(mut d) => {
                self.vd.duration = d.duration();
                if at > 0.0 {
                    let _ = d.seek(at);
                }
                let first = d.next_frame();
                self.vd.dec = Some(d);
                match first {
                    Ok(Some(f)) => self.video_set_frame(f),
                    Ok(None) => self.vd.err = Some("The video has no pictures.".into()),
                    Err(e) => self.vd.err = Some(e),
                }
            }
            Err(e) => self.vd.err = Some(e),
        }
        self.video_post();
    }

    fn video_play(&mut self) {
        if self.vd.dec.is_none() {
            return;
        }
        // at the end: from the start again
        if self.vd.duration > 0.0 && self.vd.t >= self.vd.duration - DEFAULT_FRAME * 1.5 {
            self.video_seek(0.0);
        }
        self.vd.playing = true;
        self.vd.started = Some((Instant::now(), self.vd.t));
        self.video_post();
    }

    fn video_pause(&mut self) {
        self.vd.playing = false;
        self.vd.started = None;
        self.video_post();
    }

    fn video_seek(&mut self, t: f64) {
        let t = t.clamp(0.0, self.vd.duration.max(0.0));
        let Some(d) = &mut self.vd.dec else { return };
        let _ = d.seek(t);
        match d.next_frame() {
            Ok(Some(mut f)) => {
                // after a seek the reader may give a picture a little before the time asked
                f.t = f.t.max(0.0);
                self.video_set_frame(f);
            }
            Ok(None) => {}
            Err(e) => self.vd.err = Some(e),
        }
        if self.vd.playing {
            self.vd.started = Some((Instant::now(), self.vd.t));
        }
    }

    fn video_step(&mut self, dir: i32) {
        self.vd.playing = false;
        self.vd.started = None;
        if dir < 0 {
            let to = (self.vd.t - DEFAULT_FRAME).max(0.0);
            self.video_seek(to);
        } else if let Some(d) = &mut self.vd.dec {
            match d.next_frame() {
                Ok(Some(f)) => self.video_set_frame(f),
                Ok(None) => {}
                Err(e) => self.vd.err = Some(e),
            }
        }
        self.video_post();
    }

    /// Playing: read pictures until the one the clock asks for.
    pub(super) fn video_tick(&mut self) {
        let Some((t0, from)) = self.vd.started else {
            return;
        };
        let target = from + t0.elapsed().as_secs_f64();
        if self.vd.duration > 0.0 && target >= self.vd.duration {
            self.vd.playing = false;
            self.vd.started = None;
            self.video_post();
            return;
        }
        let Some(d) = &mut self.vd.dec else { return };
        let mut last = None;
        // at most a few reads per tick: a slow decoder drops pictures instead of freezing the window
        for _ in 0..4 {
            if self.vd.t >= target && last.is_none() {
                break;
            }
            match d.next_frame() {
                Ok(Some(f)) => {
                    let done = f.t >= target;
                    self.vd.t = f.t;
                    last = Some(f);
                    if done {
                        break;
                    }
                }
                Ok(None) => {
                    self.vd.playing = false;
                    self.vd.started = None;
                    break;
                }
                Err(e) => {
                    self.vd.err = Some(e);
                    self.vd.playing = false;
                    self.vd.started = None;
                    break;
                }
            }
        }
        if let Some(f) = last {
            self.video_set_frame(f);
        }
        self.video_post();
    }

    pub(super) fn video_message(&mut self, m: &Value) {
        match m.get("type").and_then(Value::as_str).unwrap_or("") {
            "video_show" => self.video_show(m),
            "video_hide" => self.video_off(),
            "video_play" => self.video_play(),
            "video_pause" => self.video_pause(),
            "video_step" => {
                let dir = m.get("dir").and_then(Value::as_i64).unwrap_or(1);
                self.video_step(if dir < 0 { -1 } else { 1 });
            }
            "video_seek" => {
                let t = m.get("t").and_then(Value::as_f64).unwrap_or(0.0);
                self.video_seek(t);
                self.video_post();
            }
            "video_state_request" => self.video_post(),
            _ => {}
        }
    }

    /// The card over the view: the title and the picture (or why there is none).
    pub(super) fn video_overlay(&self) -> Vec<AnyElement> {
        let v = &self.vd;
        if !v.open {
            return Vec::new();
        }
        let (w, h) = self.view_px();
        let (vw, vh) = ((w / self.scale).max(1.0), (h / self.scale).max(1.0));
        let mut card = div()
            .flex()
            .flex_col()
            .gap_1()
            .p_2()
            .rounded_lg()
            .bg(gpui::rgba(0x121417f2))
            .text_color(gpui::rgb(0xe6e8eb))
            .text_size(px(12.))
            .child(if v.name.is_empty() {
                v.rel.clone()
            } else {
                v.name.clone()
            });
        if let (Some(err), true) = (&v.err, true) {
            card = card.child(
                div()
                    .max_w(px(360.))
                    .text_color(gpui::rgb(0xf0a0a0))
                    .child(err.clone()),
            );
        } else if let Some(img) = &v.image {
            // as wide as fits the view, the picture's own proportions
            let (iw, ih) = (v.size.0.max(1) as f32, v.size.1.max(1) as f32);
            let fit = ((vw - 48.0) / iw).min((vh - 100.0) / ih).clamp(0.05, 1.0);
            card = card.child(
                gpui::img(gpui::ImageSource::Render(img.clone()))
                    .w(px(iw * fit))
                    .h(px(ih * fit))
                    .rounded_md(),
            );
            let time = |t: f64| format!("{}:{:04.1}", (t / 60.0).floor() as i64, t % 60.0);
            card = card.child(div().text_color(gpui::rgb(0x9aa3ad)).child(format!(
                "{} / {}",
                time(v.t),
                time(v.duration)
            )));
        }
        vec![
            div()
                .absolute()
                .left_0()
                .top_0()
                .size_full()
                .flex()
                .items_center()
                .justify_center()
                .child(card)
                .into_any_element(),
        ]
    }
}
