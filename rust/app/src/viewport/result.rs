//! Analysis results in the native viewport (Phase 3): the port of the result half of `rust/viewer/src/anim.ts`. The panel of the
//! analysis tab sends `result_*` messages and reads `result_state`, `result_probe` and `result_error` back; the coloured
//! meshes, the legend, the value under the pointer and the static-shape cycle are made here.

use super::*;
use gpui::AnyElement;
use std::time::Instant;
use viewer_rs::glam::Vec3;
use viewer_rs::model::Model;
use viewer_rs::results::{Field, Probe, ResultLayer, View, result_color};

const MM_PER_INCH: f64 = 25.4;

#[derive(Default)]
pub(super) struct ResultUi {
    layer: Option<ResultLayer>,
    pub(super) active: bool,
    id: String,
    /// The model that was shown before the result took its place.
    orig: Option<Model>,
    /// `auto`, `minmax` or `custom`.
    range_mode: String,
    custom: Option<(String, [f64; 2])>,
    /// The static shape cycle: time into it and the exaggeration it runs up to.
    shape: Option<Instant>,
    shape_time: f64,
    shape_scale: f64,
    pinned: Option<Probe>,
    /// The value under the pointer and where (window pixels).
    hover: Option<(Probe, Point<Pixels>)>,
    inch: bool,
}

/// `1,234.5` like `toLocaleString('en-US')` after `toFixed`: trailing zeros dropped.
fn fmt_num(x: f64, digits: usize) -> String {
    let s = format!("{x:.digits$}");
    let s = if s.contains('.') {
        s.trim_end_matches('0').trim_end_matches('.').to_string()
    } else {
        s
    };
    let (sign, body) = s.strip_prefix('-').map_or(("", s.as_str()), |b| ("-", b));
    let (int, frac) = body.split_once('.').map_or((body, ""), |(a, b)| (a, b));
    let mut out = String::new();
    for (i, ch) in int.chars().enumerate() {
        if i > 0 && (int.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    if !frac.is_empty() {
        out.push('.');
        out.push_str(frac);
    }
    format!("{sign}{out}")
}

impl Viewport {
    fn res_to_shown(&self, v: f64, unit: &str) -> f64 {
        if !self.rs.inch {
            return v;
        }
        match unit {
            "mm" => v / MM_PER_INCH,
            "MPa" => v * 145.037_737_7,
            _ => v,
        }
    }

    fn res_from_shown(&self, v: f64, unit: &str) -> f64 {
        if !self.rs.inch {
            return v;
        }
        match unit {
            "mm" => v * MM_PER_INCH,
            "MPa" => v / 145.037_737_7,
            _ => v,
        }
    }

    fn res_unit(&self, unit: &str) -> String {
        if !self.rs.inch {
            return unit.to_string();
        }
        match unit {
            "mm" => "in".into(),
            "MPa" => "psi".into(),
            _ => unit.to_string(),
        }
    }

    /// A quantity in the units shown ("12.5 MPa").
    fn qty_text(&self, v: f64, unit: &str, digits: usize) -> String {
        let u = self.res_unit(unit);
        let n = fmt_num(self.res_to_shown(v, unit), digits);
        match u.as_str() {
            "°" => format!("{n}°"),
            "" => n,
            u => format!("{n} {u}"),
        }
    }

    /// What the tip and the report say about a spot (`probeText`).
    fn probe_text(&self, p: &Probe) -> String {
        let Some(layer) = &self.rs.layer else {
            return String::new();
        };
        let view = layer.view();
        if layer.is_fem() {
            let safety = if p.value >= 99.0 {
                "over 99".to_string()
            } else {
                fmt_num(p.value, 2)
            };
            let stress = p.stress.map(|s| self.qty_text(s, "MPa", 1));
            let disp = p.disp.map(|d| self.qty_text(d, "mm", 3));
            let mut parts: Vec<String> = Vec::new();
            if layer.field == Field::Stress {
                parts.extend(stress.clone());
            }
            if layer.field == Field::Disp {
                parts.extend(disp.clone());
            }
            parts.push(crate::tf!("Safety {}", safety));
            if layer.field != Field::Stress {
                parts.extend(stress);
            }
            if layer.field != Field::Disp {
                parts.extend(disp);
            }
            return parts.join(" · ");
        }
        self.qty_text(
            layer.shown(p),
            &view.unit,
            if view.unit == "°" { 1 } else { 2 },
        )
    }

    fn probe_json(p: &Probe) -> Value {
        let mut v = json!({"name": p.name, "value": p.value, "point": p.point});
        if let Some(s) = p.stress {
            v["stress"] = json!(s);
        }
        if let Some(d) = p.disp {
            v["disp"] = json!(d);
        }
        if let Some(x) = p.press {
            v["press"] = json!(x);
        }
        v
    }

    fn result_state_json(&self) -> Value {
        let r = &self.rs;
        let layer = r.layer.as_ref();
        let view = layer.map(|l| l.view());
        json!({
            "type": "result_state", "active": r.active, "id": if r.active { json!(r.id) } else { Value::Null },
            "field": layer.map_or("value", |l| l.field.name()),
            "fields": layer.map_or(Vec::new(), |l| l.fields().iter().map(|f| f.name()).collect()),
            "scale": layer.map_or(0.0, |l| l.scale), "autoScale": layer.map_or(0.0, |l| l.auto_scale),
            "bcs": true, "fem": layer.is_some_and(|l| l.is_fem()),
            "rangeMode": if r.range_mode.is_empty() { "auto" } else { r.range_mode.as_str() },
            "range": view.as_ref().map(|v| v.range),
            "custom": r.custom.as_ref().map(|c| c.1),
            "playing": r.shape.is_some(), "playScale": r.shape_scale, "playTime": (r.shape_time * 1000.0).round() / 1000.0,
            "probe": r.pinned.as_ref().map(Self::probe_json),
        })
    }

    fn result_post(&mut self) {
        self.post(self.result_state_json());
    }

    /// Rebuild the shown model from the layer (colours, range, deformation).
    fn result_rebuild(&mut self) {
        let Some(layer) = &self.rs.layer else { return };
        let Some(scene) = &mut self.scene else { return };
        let model = layer.build_model(Some(&scene.model));
        scene.replace_model(model);
        scene.baked = true;
        self.dirty = true;
    }

    fn result_apply_display(&mut self) {
        let mode = self.rs.range_mode.clone();
        let Some(layer) = &mut self.rs.layer else {
            return;
        };
        let f = layer.field;
        layer.range = match mode.as_str() {
            "minmax" => Some(layer.data_range(f)),
            "custom" => {
                let key = format!("{}/{}", self.rs.id, f.name());
                if self.rs.custom.as_ref().is_none_or(|c| c.0 != key) {
                    let r = layer.auto_range(f);
                    let round = |x: f64| format!("{x:.3e}").parse().unwrap_or(x);
                    self.rs.custom = Some((key, [round(r[0]), round(r[1])]));
                }
                self.rs.custom.as_ref().map(|c| c.1)
            }
            _ => None,
        };
        self.result_rebuild();
        self.result_post();
    }

    fn result_off(&mut self) {
        if !self.rs.active {
            return;
        }
        self.rs.active = false;
        self.rs.shape = None;
        self.rs.shape_time = 0.0;
        self.rs.shape_scale = 0.0;
        self.rs.pinned = None;
        self.rs.hover = None;
        self.rs.layer = None;
        if let (Some(scene), Some(orig)) = (&mut self.scene, self.rs.orig.take()) {
            scene.replace_model(orig);
            scene.baked = false;
        }
        self.dirty = true;
        self.result_post();
    }

    fn result_show(&mut self, url: &str, id: &str) {
        let Some(path) = self.file_of(url) else {
            return self
                .post(json!({"type": "result_error", "message": format!("not found: {url}")}));
        };
        let layer = std::fs::read(&path)
            .map_err(|e| format!("{}: {e}", path.display()))
            .and_then(|b| ResultLayer::parse(&b));
        let mut layer = match layer {
            Ok(l) => l,
            Err(e) => return self.post(json!({"type": "result_error", "message": e})),
        };
        if self.scene.is_none() {
            return self
                .post(json!({"type": "result_error", "message": "there is no model to show"}));
        }
        // a result needs the assembled model: an animation or the explode ends
        if self.an.active {
            self.anim_message(&json!({"type": "anim_hide"}));
        }
        if self.ex.active {
            self.ex.active = false;
            self.ex.anim = None;
            if let Some(s) = &mut self.scene {
                s.explode_amount = 0.0;
            }
            self.sync_explode();
        }
        if !self.rs.active {
            self.rs.orig = self.scene.as_ref().map(|s| s.model.clone());
        }
        // deformed right away when there is a deformation: loads and supports can be judged at once
        layer.scale = layer.auto_scale;
        self.rs.layer = Some(layer);
        self.rs.active = true;
        self.rs.id = id.to_string();
        self.rs.pinned = None;
        self.rs.shape = None;
        self.rs.shape_time = 0.0;
        self.rs.shape_scale = 0.0;
        self.rs.range_mode = "auto".into();
        self.result_apply_display();
    }

    fn result_shape_apply(&mut self) {
        let fraction = (1.0 + (std::f64::consts::PI * self.rs.shape_time / 2.0).cos()) / 2.0;
        if let Some(l) = &mut self.rs.layer {
            l.scale = self.rs.shape_scale * fraction;
        }
        self.rs.hover = None;
        self.result_rebuild();
    }

    fn result_shape_pause(&mut self) {
        if self.rs.shape.take().is_some() {
            self.result_post();
        }
    }

    pub(super) fn result_busy(&self) -> bool {
        self.rs.shape.is_some()
    }

    pub(super) fn result_tick(&mut self) {
        let Some(last) = self.rs.shape else { return };
        let now = Instant::now();
        self.rs.shape_time += now.duration_since(last).as_secs_f64();
        self.rs.shape = Some(now);
        self.result_shape_apply();
    }

    /// The `result_*` messages of the panel.
    pub(super) fn result_message(&mut self, m: &Value) {
        let str_of = |k: &str| m.get(k).and_then(Value::as_str).unwrap_or("");
        match str_of("type") {
            "result_show" => self.result_show(str_of("url"), str_of("id")),
            "result_hide" => self.result_off(),
            "result_field" => {
                if let Some(l) = &mut self.rs.layer {
                    let f = Field::parse(str_of("field"));
                    l.field = if l.available(f) { f } else { Field::Value };
                    l.range = None;
                }
                self.rs.range_mode = "auto".into();
                self.result_apply_display();
            }
            "result_range" => {
                let unit = self
                    .rs
                    .layer
                    .as_ref()
                    .map_or(String::new(), |l| l.view().unit);
                if str_of("mode") == "custom" {
                    self.rs.range_mode = "custom".into();
                    if let (Some(lo), Some(hi)) = (
                        m.get("lo").and_then(Value::as_f64),
                        m.get("hi").and_then(Value::as_f64),
                    ) {
                        let shown = m.get("shown").and_then(Value::as_bool) != Some(false);
                        let (a, b) = if shown {
                            (
                                self.res_from_shown(lo, &unit),
                                self.res_from_shown(hi, &unit),
                            )
                        } else {
                            (lo, hi)
                        };
                        if a.is_finite() && b.is_finite() && a < b {
                            let f = self.rs.layer.as_ref().map_or(Field::Value, |l| l.field);
                            self.rs.custom = Some((format!("{}/{}", self.rs.id, f.name()), [a, b]));
                        }
                    }
                } else {
                    self.rs.range_mode = if str_of("mode") == "minmax" {
                        "minmax".into()
                    } else {
                        "auto".into()
                    };
                }
                self.result_apply_display();
            }
            "result_play" => {
                if m.get("on").and_then(Value::as_bool) == Some(false) {
                    self.result_shape_pause();
                } else if self.rs.shape.is_none() {
                    let Some(l) = &self.rs.layer else { return };
                    if !l.is_fem() || l.auto_scale <= 0.0 {
                        return;
                    }
                    if self.rs.shape_scale == 0.0 {
                        self.rs.shape_scale = l.auto_scale;
                    }
                    self.rs.shape = Some(Instant::now());
                    self.rs.hover = None;
                    self.result_post();
                }
            }
            "result_play_at" => {
                if self.rs.shape.is_some() {
                    self.rs.shape_time = m.get("t").and_then(Value::as_f64).unwrap_or(0.0);
                    self.rs.shape = Some(Instant::now());
                    self.result_shape_apply();
                    self.result_post();
                }
            }
            "result_scale" => {
                self.result_shape_pause();
                self.rs.shape_time = 0.0;
                self.rs.shape_scale = m.get("scale").and_then(Value::as_f64).unwrap_or(0.0);
                if let Some(l) = &mut self.rs.layer {
                    l.scale = self.rs.shape_scale;
                }
                self.result_rebuild();
                self.result_post();
            }
            "result_units" => {
                self.rs.inch = str_of("units") == "in";
            }
            "result_spot" => {
                if let (Some(at), Some(scene)) =
                    (m.get("at").and_then(Value::as_array), &mut self.scene)
                {
                    let v: Vec<f32> = at
                        .iter()
                        .filter_map(|x| x.as_f64())
                        .map(|x| x as f32)
                        .collect();
                    if v.len() >= 3 {
                        let target = Vec3::new(v[0], v[1], v[2]);
                        let (_, _, dir) = scene.camera.basis();
                        scene.camera.target = target;
                        scene.camera.dist = (scene.camera.dist * 0.6).max(5.0);
                        scene.camera.set_dir(dir);
                        self.dirty = true;
                    }
                }
            }
            "result_state_request" => self.result_post(),
            // `result_scale_menu` and `result_bcs`: the menu is the panel's, the load case markers are not shown natively
            _ => {}
        }
    }

    /// The probe under a window position, if a result mesh is there.
    fn result_probe_at(&mut self, pos: Point<Pixels>) -> Option<Probe> {
        let (x, y) = self.frame_px(pos);
        let (w, h) = self.view_px();
        let layer = self.rs.layer.as_ref()?;
        let hit = self.scene.as_mut()?.pick_at(x, y, w, h)?;
        layer.probe(hit.part, hit.tri, hit.world)
    }

    pub(super) fn result_hover(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        if self.rs.shape.is_some() {
            return;
        }
        let p = self.result_probe_at(pos);
        let changed = match (&p, &self.rs.hover) {
            (Some(a), Some((b, at))) => a.name != b.name || a.point != b.point || *at != pos,
            (None, None) => false,
            _ => true,
        };
        if changed {
            self.rs.hover = p.map(|p| (p, pos));
            cx.notify();
        }
    }

    /// A click keeps the spot for "Send to agent".
    pub(super) fn result_click(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        if let Some(p) = self.result_probe_at(pos) {
            let text = self.probe_text(&p);
            self.rs.pinned = Some(p.clone());
            self.result_post();
            self.post(json!({"type": "result_probe", "probe": Self::probe_json(&p), "text": text}));
            cx.notify();
        }
    }

    /// The tip at the pointer and the legend at the bottom right.
    pub(super) fn result_overlay(&self) -> Vec<AnyElement> {
        let mut out = Vec::new();
        let Some(layer) = &self.rs.layer else {
            return out;
        };
        if !self.rs.active {
            return out;
        }
        let view = layer.view();
        let (w, h) = self.view_px();
        let (wl, hl) = (w / self.scale, h / self.scale);
        out.push(self.legend(&view, layer, wl, hl));
        if let Some((p, at)) = &self.rs.hover {
            let col = result_color(layer.shown(p), &view);
            let rgb = (u32::from(col[0].round() as u8) << 16)
                | (u32::from(col[1].round() as u8) << 8)
                | u32::from(col[2].round() as u8);
            let x = (f32::from(at.x - self.origin.x) + 14.0)
                .min(wl - 220.0)
                .max(4.0);
            let y = (f32::from(at.y - self.origin.y) - 46.0).max(4.0);
            out.push(
                div()
                    .absolute()
                    .left(px(x))
                    .top(px(y))
                    .px_2()
                    .py_1()
                    .rounded_md()
                    .bg(gpui::rgba(0x121417ee))
                    .text_color(gpui::rgb(0xe6e8eb))
                    .text_size(px(12.))
                    .flex()
                    .flex_col()
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap_2()
                            .child(div().size(px(10.)).rounded_full().bg(gpui::rgb(rgb)))
                            .child(self.probe_text(p)),
                    )
                    .child(
                        div()
                            .text_size(px(11.))
                            .text_color(gpui::rgb(0xa3acb6))
                            .child(p.name.clone()),
                    )
                    .into_any_element(),
            );
        }
        out
    }

    fn legend(&self, view: &View, layer: &ResultLayer, wl: f32, hl: f32) -> AnyElement {
        let unit = |s: &str| self.res_unit(s);
        let fmt = |v: f64| {
            let n = fmt_num(
                self.res_to_shown(v, &view.unit),
                if view.unit == "°" { 1 } else { 2 },
            );
            match unit(&view.unit).as_str() {
                "°" => format!("{n}°"),
                "" => n,
                u => format!("{n} {u}"),
            }
        };
        let bw = (wl * 0.36).min(300.0);
        let [lo, hi] = view.range;
        // one pixel wide slices: no seams between them
        let steps = (bw.round() as usize).max(2);
        let bw = steps as f32;
        let bar = (0..steps).map(|i| {
            let c = result_color(lo + (hi - lo) * (i as f64 / (steps - 1) as f64), view);
            let rgb = (u32::from(c[0].round() as u8) << 16)
                | (u32::from(c[1].round() as u8) << 8)
                | u32::from(c[2].round() as u8);
            div().flex_none().h_full().w(px(1.)).bg(gpui::rgb(rgb))
        });
        let tx = ((view.threshold - lo) / if hi == lo { 1.0 } else { hi - lo }) as f32 * bw;
        let title = if view.unit.is_empty() {
            format!("{}: {}", view.title, view.quantity)
        } else {
            format!("{} ({})", view.title, unit(&view.unit))
        };
        let note = if layer.is_fem() && layer.scale > 0.0 {
            Some(if layer.scale == 1.0 {
                crate::i18n::tr("Deformation at true scale").to_string()
            } else {
                crate::tf!("Deformation exaggerated {}×", fmt_num(layer.scale, 0))
            })
        } else {
            None
        };
        div()
            .absolute()
            .left(px(wl - bw - 24. - 14.))
            .top(px(hl - 118. - 14.))
            .w(px(bw + 24.))
            .px_3()
            .py_2()
            .rounded_md()
            .bg(gpui::rgba(0x121417e0))
            .text_color(gpui::rgb(0xe6e8eb))
            .text_size(px(12.))
            .flex()
            .flex_col()
            .gap_1()
            .child(div().font_weight(gpui::FontWeight::SEMIBOLD).child(title))
            .child(
                div()
                    .relative()
                    .h(px(12.))
                    .w(px(bw))
                    .flex()
                    .children(bar)
                    .children(view.threshold.is_finite().then(|| {
                        div()
                            .absolute()
                            .top(px(-3.))
                            .left(px(tx.clamp(0.0, bw) - 1.))
                            .w(px(2.))
                            .h(px(18.))
                            .bg(gpui::rgb(0xf4f5f6))
                    })),
            )
            .child(
                div()
                    .w(px(bw))
                    .flex()
                    .justify_between()
                    .text_color(gpui::rgb(0xa3acb6))
                    .child(fmt(lo))
                    .child(fmt(hi)),
            )
            .children(view.threshold.is_finite().then(|| {
                div()
                    .w(px(bw))
                    .flex()
                    .justify_center()
                    .child(crate::tf!("Limit {}", fmt(view.threshold)))
            }))
            .children(note.map(|n| div().text_color(gpui::rgb(0xa3acb6)).child(n)))
            .into_any_element()
    }
}
