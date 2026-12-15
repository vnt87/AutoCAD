//! The open drawing in 3D (Phase 3): the port of `drawlink.ts`. A click on a view of the sheet turns the camera to its viewing
//! direction, a section view puts the section tool on its plane, a detail moves close to it; a click on a dimension shows its
//! points and the measured distance in the picture. Everything comes from the index of `soma drawing build`; the app sends
//! `drawing_view`, `drawing_dim` and `drawing_clear` and hears `drawing_hint` back.

use super::*;
use gpui::AnyElement;
use viewer_rs::LineSet;
use viewer_rs::glam::Vec3;

#[derive(Default)]
pub(super) struct DrawUi {
    /// What the card says ("View A", "Dimension 52").
    shown: Option<(String, String)>,
    own_section: bool,
    own_ghost: bool,
    /// The ghost flags the person had, to give back.
    ghost_base: Vec<bool>,
    lines: Vec<LineSet>,
    /// The measured points and the label with its anchor.
    points: Vec<Vec3>,
    label: Option<(Vec3, String)>,
}

fn v3(a: &Value) -> Option<Vec3> {
    let a = a.as_array()?;
    Some(Vec3::new(
        a.first()?.as_f64()? as f32,
        a.get(1)?.as_f64()? as f32,
        a.get(2)?.as_f64()? as f32,
    ))
}

/// Right and up on the sheet, the viewing direction; older indices without them: from the direction with Z (or Y) up.
fn axes_of(view: &Value) -> (Vec3, Vec3, Vec3) {
    let n = view
        .get("direction")
        .and_then(v3)
        .and_then(|d| (d.length() > 1e-9).then(|| d.normalize()))
        .unwrap_or(Vec3::NEG_Y);
    if let (Some(r), Some(u)) = (view.get("right").and_then(v3), view.get("up").and_then(v3)) {
        return (r, u, n);
    }
    let up0 = if n.z.abs() > 0.99 {
        Vec3::new(0.0, if n.z < 0.0 { -1.0 } else { 1.0 }, 0.0)
    } else {
        Vec3::Z
    };
    let right = up0.cross(n).normalize_or(Vec3::X);
    (right, n.cross(right), n)
}

/// Look along `n` with the sheet's up pointing up on screen. Straight above or below the camera has only the yaw to say which
/// way is up, so it is set from `up` there; other directions keep Z up like the standard views.
fn orient(cam: &mut viewer_rs::camera::Camera, n: Vec3, up: Vec3) {
    cam.set_dir(n);
    if n.z.abs() > 0.99 {
        let k = n.z.signum();
        cam.yaw = (-k * up.y).atan2(-k * up.x);
    }
}

fn circle(c: Vec3, r: f32, a: Vec3, b: Vec3) -> Vec<Vec3> {
    let segs = 48;
    let at = |i: usize| {
        let t = i as f32 / segs as f32 * std::f32::consts::TAU;
        c + a * (r * t.cos()) + b * (r * t.sin())
    };
    (0..segs).flat_map(|i| [at(i), at(i + 1)]).collect()
}

/// What a dimension shows: lines (the measured one is primary), its points and the label (`dimMarks`).
fn dim_marks(
    d: &Value,
    view: Option<&Value>,
) -> Option<(Vec<(Vec3, Vec3, bool)>, Vec<Vec3>, (Vec3, String))> {
    let pts: Vec<Vec3> = d.get("points")?.as_array()?.iter().filter_map(v3).collect();
    if pts.is_empty() {
        return None;
    }
    let (right, up, n) = view.map_or((Vec3::X, Vec3::Z, Vec3::NEG_Y), axes_of);
    let kind = d.get("kind").and_then(Value::as_str).unwrap_or("");
    let value = d.get("value").and_then(Value::as_f64).unwrap_or(0.0) as f32;
    let label = d
        .get("label")
        .and_then(Value::as_str)
        .unwrap_or("")
        .to_string();
    let mut lines: Vec<(Vec3, Vec3, bool)> = Vec::new();
    let mut at = pts[0];
    let radius = d.get("radius").and_then(Value::as_f64).map(|r| r as f32);
    if (kind == "diameter" || kind == "radius") && radius.is_some_and(|r| r > 0.0) {
        let (c, r) = (pts[0], radius.unwrap_or(0.0));
        for s in circle(c, r, right, up).chunks(2) {
            lines.push((s[0], s[1], true));
        }
        let diag = (right + up).normalize_or(right);
        let a = if kind == "diameter" { c - diag * r } else { c };
        lines.push((a, c + diag * r, true));
        at = c + diag * r;
    } else if kind == "angle" && pts.len() >= 3 {
        lines.push((pts[0], pts[1], true));
        lines.push((pts[0], pts[2], true));
    } else if pts.len() >= 2 {
        // a linear dimension: horizontal, vertical or slanted on the sheet; the measured value tells which
        let (p1, p2) = (pts[0], pts[1]);
        let delta = p2 - p1;
        let in_plane = delta - n * delta.dot(n);
        let cands = [
            (right, delta.dot(right).abs()),
            (up, delta.dot(up).abs()),
            (in_plane.normalize_or(right), in_plane.length()),
        ];
        let best = cands
            .iter()
            .copied()
            .min_by(|a, b| {
                (a.1 - value)
                    .abs()
                    .partial_cmp(&(b.1 - value).abs())
                    .unwrap_or(std::cmp::Ordering::Equal)
            })
            .map_or(right, |c| c.0);
        let end = p1 + best * delta.dot(best);
        lines.push((p1, end, true));
        if (end - p2).length() > 1e-6 {
            lines.push((end, p2, false));
        }
        at = p1 + (end - p1) * 0.5;
    }
    let keep = if kind == "angle" { 3 } else { 2 };
    Some((lines, pts.into_iter().take(keep).collect(), (at, label)))
}

impl Viewport {
    /// The size to frame for: the 3D view may be covered by a page (a hidden view has a sliver of a size), then a usual one.
    fn is_small(&self) -> bool {
        let (w, h) = self.view_px();
        w < 200.0 || h < 200.0
    }

    fn fit_px(&self) -> (f32, f32) {
        let (w, h) = self.view_px();
        if w < 200.0 || h < 200.0 {
            (1280.0, 720.0)
        } else {
            (w, h)
        }
    }

    /// The marks of the drawing as line sets (orange for the measured, grey for the others).
    pub(super) fn drawing_line_sets(&self) -> Vec<LineSet> {
        self.dw.lines.clone()
    }

    fn drawing_say(&mut self, hint: Option<String>, what: String) {
        let text = hint.clone().unwrap_or_else(|| what.clone());
        self.dw.shown = Some((what, text));
        self.post(json!({"type": "ext", "op": "drawing_hint", "text": hint.unwrap_or_default()}));
    }

    fn drawing_clear_marks(&mut self) {
        self.dw.lines.clear();
        self.dw.points.clear();
        self.dw.label = None;
        self.sync_lines();
    }

    fn drawing_drop_section(&mut self) {
        let mine = self.sec.face.as_ref().is_some_and(|f| f.drawing);
        if self.dw.own_section && mine {
            if let Some(scene) = &self.scene {
                self.sec.set_active(false, &scene.model);
            }
            self.sync_section();
        }
        self.dw.own_section = false;
    }

    /// The other parts see-through when the view shows only some (empty: back to what the person had).
    fn drawing_focus(&mut self, ids: &[usize]) {
        let Some(scene) = &mut self.scene else { return };
        let n = scene.model.parts.len();
        if !ids.is_empty() && ids.len() < n {
            if !self.dw.own_ghost {
                self.dw.ghost_base = scene.model.parts.iter().map(|p| p.ghosted).collect();
            }
            for (i, p) in scene.model.parts.iter_mut().enumerate() {
                p.ghosted = !ids.contains(&i);
            }
            self.dw.own_ghost = true;
        } else if self.dw.own_ghost {
            for (i, p) in scene.model.parts.iter_mut().enumerate() {
                p.ghosted = self.dw.ghost_base.get(i).copied().unwrap_or(false);
            }
            self.dw.own_ghost = false;
        }
        self.dirty = true;
    }

    /// Another tool takes the picture: end measuring, explode, the animation and a result.
    fn drawing_before_show(&mut self) {
        if self.an.active {
            self.anim_message(&json!({"type": "anim_hide"}));
        }
        if self.rs.active {
            self.result_message(&json!({"type": "result_hide"}));
        }
        if self.ms.active {
            self.ms.active = false;
            self.measure_clear();
            self.measure_end_prepare();
            self.sync_measure();
        }
        if self.ex.active {
            self.ex.active = false;
            self.ex.anim = None;
            if let Some(s) = &mut self.scene {
                s.explode_amount = 0.0;
            }
            self.sync_explode();
        }
    }

    fn drawing_part_ids(&self, view: &Value) -> Vec<usize> {
        let want: Vec<&str> = view
            .get("parts")
            .and_then(Value::as_array)
            .map(|a| a.iter().filter_map(Value::as_str).collect())
            .unwrap_or_default();
        self.scene.as_ref().map_or(Vec::new(), |s| {
            s.model
                .parts
                .iter()
                .enumerate()
                .filter(|(_, p)| want.contains(&p.name.as_str()) || want.contains(&p.id.as_str()))
                .map(|(i, _)| i)
                .collect()
        })
    }

    /// Look along `n` at some parts (all when `ids` is empty).
    fn drawing_view_from(&mut self, n: Vec3, up: Vec3, ids: &[usize]) {
        let small = self.is_small();
        let (w, h) = self.fit_px();
        let Some(scene) = &mut self.scene else { return };
        let mut lo = Vec3::splat(f32::MAX);
        let mut hi = Vec3::splat(f32::MIN);
        for (i, p) in scene.model.parts.iter().enumerate() {
            if (ids.is_empty() && p.visible) || ids.contains(&i) {
                lo = lo.min(p.bbox.0);
                hi = hi.max(p.bbox.1);
            }
        }
        if lo.x > hi.x {
            (lo, hi) = scene.model.bbox;
        }
        orient(&mut scene.camera, n, up);
        scene.camera.fit((lo, hi), w, h);
        self.pending_fit = small.then_some((lo, hi));
        self.dirty = true;
    }

    fn drawing_view_msg(&mut self, m: &Value) {
        let entry = m.get("entry").cloned().unwrap_or(Value::Null);
        let name = m.get("name").and_then(Value::as_str).unwrap_or("");
        let view = entry
            .get("views")
            .and_then(Value::as_array)
            .and_then(|v| {
                v.iter()
                    .find(|x| x.get("name").and_then(Value::as_str) == Some(name))
            })
            .cloned();
        let Some(view) = view else {
            return self.drawing_say(
                Some(crate::i18n::tr("This view is not in the sheet any more.").to_string()),
                name.to_string(),
            );
        };
        if self.scene.as_ref().is_none_or(|s| s.model.parts.is_empty()) {
            return self.drawing_say(
                Some(
                    crate::i18n::tr("The model is not loaded, so there is nothing to show in 3D.")
                        .to_string(),
                ),
                name.to_string(),
            );
        }
        self.drawing_before_show();
        self.drawing_clear_marks();
        let ids = self.drawing_part_ids(&view);
        self.drawing_focus(&ids);
        let (right, up, n) = axes_of(&view);
        let mut hint: Option<String> = None;
        let section = view.get("section");
        let plane = section.filter(|s| s.get("kind").and_then(Value::as_str) == Some("plane"));
        if let (Some(point), Some(normal)) = (
            plane.and_then(|s| s.get("point")).and_then(v3),
            plane.and_then(|s| s.get("normal")).and_then(v3),
        ) {
            let entry_name = entry.get("name").and_then(Value::as_str).unwrap_or("");
            if let Some(scene) = &self.scene {
                self.sec.show_plane(
                    point,
                    normal,
                    &format!("section {name} of “{entry_name}”"),
                    &scene.model,
                );
            }
            self.sync_section();
            self.dw.own_section = true;
            hint = Some(
                crate::i18n::tr("The section tool shows the same cut. Its slider moves the plane.")
                    .to_string(),
            );
        } else {
            self.drawing_drop_section();
            if view.get("kind").and_then(Value::as_str) == Some("section") {
                hint = Some(
                    crate::i18n::tr(
                        "A stepped section or break-out cannot be shown as one plane in 3D.",
                    )
                    .to_string(),
                );
            }
        }
        let detail = view.get("detail");
        if let (Some(c), Some(r)) = (
            detail.and_then(|d| d.get("center")).and_then(v3),
            detail.and_then(|d| d.get("radius")).and_then(Value::as_f64),
        ) {
            let r = r as f32;
            let pts = circle(c, r, right, up);
            self.dw.lines = vec![LineSet {
                points: pts,
                color: [0.65, 0.68, 0.74, 1.0],
            }];
            self.dw.label = Some((c + (right + up).normalize_or(right) * r, name.to_string()));
            let small = self.is_small();
            let (w, h) = self.fit_px();
            if let Some(scene) = &mut self.scene {
                let half = Vec3::splat(r * 1.5 / 3f32.sqrt());
                orient(&mut scene.camera, n, up);
                scene.camera.fit((c - half, c + half), w, h);
                self.pending_fit = small.then_some((c - half, c + half));
            }
            self.sync_lines();
        } else {
            self.drawing_view_from(n, up, &ids);
        }
        if hint.is_none()
            && view
                .get("parts")
                .and_then(Value::as_array)
                .is_some_and(|a| !a.is_empty())
            && ids.is_empty()
        {
            hint = Some(
                crate::i18n::tr("The parts of this view are not in the model any more.")
                    .to_string(),
            );
        }
        self.drawing_say(hint, crate::tf!("Drawing view {}", name));
    }

    fn drawing_dim_msg(&mut self, m: &Value) {
        let entry = m.get("entry").cloned().unwrap_or(Value::Null);
        let idx = m.get("index").and_then(Value::as_u64).unwrap_or(0) as usize;
        let Some(dim) = entry
            .get("dims")
            .and_then(Value::as_array)
            .and_then(|d| d.get(idx))
            .cloned()
        else {
            return;
        };
        let label = dim
            .get("label")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_string();
        if self.scene.as_ref().is_none_or(|s| s.model.parts.is_empty()) {
            return self.drawing_say(
                Some(
                    crate::i18n::tr("The model is not loaded, so there is nothing to show in 3D.")
                        .to_string(),
                ),
                label,
            );
        }
        let view = entry
            .get("views")
            .and_then(Value::as_array)
            .and_then(|v| v.iter().find(|x| x.get("name") == dim.get("view")))
            .cloned();
        let Some((lines, points, lab)) = dim_marks(&dim, view.as_ref()) else {
            return self.drawing_say(
                Some(
                    crate::i18n::tr("This sheet was built by an older soma without the points of its dimensions. Rebuild it.")
                        .to_string(),
                ),
                label,
            );
        };
        self.drawing_before_show();
        self.drawing_drop_section();
        let orange = [0.888, 0.323, 0.039, 1.0];
        let grey = [0.65, 0.68, 0.74, 1.0];
        let mut main = Vec::new();
        let mut rest = Vec::new();
        for (a, b, primary) in lines {
            let t = if primary { &mut main } else { &mut rest };
            t.extend([a, b]);
        }
        self.dw.lines = vec![
            LineSet {
                points: main,
                color: orange,
            },
            LineSet {
                points: rest,
                color: grey,
            },
        ];
        self.dw.points = points;
        self.dw.label = Some(lab);
        if let Some(v) = &view {
            let ids = self.drawing_part_ids(v);
            self.drawing_focus(&ids);
            let (_, up, n) = axes_of(v);
            let detail = v.get("detail");
            if let (Some(c), Some(r)) = (
                detail.and_then(|d| d.get("center")).and_then(v3),
                detail.and_then(|d| d.get("radius")).and_then(Value::as_f64),
            ) {
                let small = self.is_small();
                let (w, h) = self.fit_px();
                if let Some(scene) = &mut self.scene {
                    let half = Vec3::splat(r as f32 * 1.5 / 3f32.sqrt());
                    orient(&mut scene.camera, n, up);
                    scene.camera.fit((c - half, c + half), w, h);
                    self.pending_fit = small.then_some((c - half, c + half));
                }
            } else {
                self.drawing_view_from(n, up, &ids);
            }
        }
        self.sync_lines();
        self.drawing_say(None, crate::tf!("Dimension {}", label));
    }

    fn drawing_clear_msg(&mut self) {
        self.drawing_clear_marks();
        self.drawing_drop_section();
        self.drawing_focus(&[]);
        self.dw.shown = None;
        self.dirty = true;
    }

    /// The `drawing_*` messages of the drawings panel.
    pub(super) fn drawing_message(&mut self, m: &Value) {
        match m.get("type").and_then(Value::as_str).unwrap_or("") {
            "drawing_view" => self.drawing_view_msg(m),
            "drawing_dim" => self.drawing_dim_msg(m),
            "drawing_clear" => self.drawing_clear_msg(),
            _ => {}
        }
    }

    /// The card at the top and the marks (points, label) over the picture.
    pub(super) fn drawing_overlay(&self) -> Vec<AnyElement> {
        let mut out = Vec::new();
        let (Some((what, text)), Some(scene)) = (&self.dw.shown, &self.scene) else {
            return out;
        };
        let (w, h) = self.view_px();
        let to_screen = |p: Vec3| {
            scene
                .camera
                .project(p, w, h)
                .map(|(sx, sy, _)| (sx * w / self.scale, sy * h / self.scale))
        };
        for p in &self.dw.points {
            if let Some((x, y)) = to_screen(*p) {
                out.push(
                    div()
                        .absolute()
                        .left(px(x - 5.))
                        .top(px(y - 5.))
                        .size(px(10.))
                        .rounded_full()
                        .bg(gpui::rgb(0xf29a38))
                        .border_1()
                        .border_color(gpui::white())
                        .into_any_element(),
                );
            }
        }
        if let Some((at, label)) = &self.dw.label {
            if let Some((x, y)) = to_screen(*at) {
                out.push(
                    div()
                        .absolute()
                        .left(px(x + 8.))
                        .top(px(y - 22.))
                        .px_2()
                        .py_0p5()
                        .rounded_md()
                        .bg(gpui::rgba(0x121417ee))
                        .text_color(gpui::white())
                        .text_size(px(12.))
                        .child(label.clone())
                        .into_any_element(),
                );
            }
        }
        let _ = what;
        out.push(
            div()
                .absolute()
                .left_0()
                .top(px(14.))
                .w(px(w / self.scale))
                .flex()
                .justify_center()
                .child(
                    div()
                        .max_w(px(520.))
                        .px_3()
                        .py_1()
                        .rounded_md()
                        .bg(gpui::rgba(0x121417e0))
                        .text_color(gpui::rgb(0xe6e8eb))
                        .text_size(px(12.))
                        .child(text.clone()),
                )
                .into_any_element(),
        );
        out
    }
}
