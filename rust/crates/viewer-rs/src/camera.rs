//! The orbit camera and the navigation mapping (NATIVE-VIEWER.md section 1).
//!
//! The model is Z up, mm. The camera orbits a target with yaw (around Z), pitch (clamped) and a
//! distance; `Fit` frames the visible parts with the webview's rule (`viewer.ts` `viewFrom`/`fit`:
//! the tighter of the vertical and horizontal half angles, a sphere around the model). Standard
//! views and the navigation presets (`NAV_PRESETS` in `crates/shared-rs/src/settings.rs`) map
//! button+modifier drags to rotate, pan and zoom exactly like `settings.ts`.

use glam::{Mat4, Vec3};
use serde_json::Value;

/// Field of view of the perspective camera, the webview's 35 degrees (`viewer.ts` line 141).
pub const FOV_DEG: f32 = 35.0;
/// The padding of "Fit" (the model fills 1 - 2*PAD of the view, like the webview's fit margin).
pub const FIT_PAD: f32 = 0.08;
/// Pitch limits in degrees, so the up vector never flips.
pub const PITCH_MIN_DEG: f32 = -89.0;
pub const PITCH_MAX_DEG: f32 = 89.0;

#[derive(Debug, Clone, PartialEq)]
pub struct Camera {
    pub target: Vec3,
    /// Radians around Z; 0 looks from -Y (the webview's front view).
    pub yaw: f32,
    pub pitch: f32,
    pub dist: f32,
    /// The orbit sphere radius of the last `fit` (depth range and zoom limits).
    pub radius: f32,
    pub orthographic: bool,
}

impl Default for Camera {
    fn default() -> Self {
        Self {
            target: Vec3::ZERO,
            yaw: 0.0,
            pitch: 0.6155,
            dist: 100.0,
            radius: 50.0,
            orthographic: false,
        }
    }
}

/// What a drag does, resolved from the navigation settings.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum NavAction {
    Rotate,
    Pan,
    Zoom,
    None,
}

/// One entry of a navigation binding: `{"mod": "alt", "button": "left", "action": "rotate"}`.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Binding {
    pub shift: bool,
    pub ctrl: bool,
    pub alt: bool,
    pub button: u8,
    pub action: NavAction,
}

/// The navigation mapping of one preset; the app parses the settings JSON into it.
#[derive(Debug, Clone)]
pub struct Nav {
    pub bindings: Vec<Binding>,
    pub invert_zoom: bool,
}

impl Default for Nav {
    fn default() -> Self {
        // The "soma" preset (settings.ts): left rotate, middle pan, right pan, ctrl+left zoom.
        Self {
            bindings: vec![
                Binding {
                    shift: false,
                    ctrl: false,
                    alt: false,
                    button: 0,
                    action: NavAction::Rotate,
                },
                Binding {
                    shift: false,
                    ctrl: false,
                    alt: false,
                    button: 1,
                    action: NavAction::Pan,
                },
                Binding {
                    shift: false,
                    ctrl: false,
                    alt: false,
                    button: 2,
                    action: NavAction::Pan,
                },
                Binding {
                    shift: false,
                    ctrl: true,
                    alt: false,
                    button: 0,
                    action: NavAction::Zoom,
                },
            ],
            invert_zoom: false,
        }
    }
}

fn parse_mod(m: &str) -> (bool, bool, bool) {
    let mut shift = false;
    let mut ctrl = false;
    let mut alt = false;
    for token in m.split(['+', ' ']).map(str::trim) {
        match token.to_ascii_lowercase().as_str() {
            "shift" => shift = true,
            "ctrl" | "control" => ctrl = true,
            "alt" | "option" => alt = true,
            _ => {}
        }
    }
    (shift, ctrl, alt)
}

impl Nav {
    /// Read `bindings` (a list of `{mod, button, action}`) and `invert_zoom` from the settings JSON.
    pub fn from_json(bindings: &Value, invert_zoom: bool) -> Self {
        let mut nav = Self {
            bindings: Vec::new(),
            invert_zoom,
        };
        if let Some(list) = bindings.as_array() {
            for b in list {
                let action = match b.get("action").and_then(Value::as_str).unwrap_or("") {
                    "rotate" => NavAction::Rotate,
                    "pan" => NavAction::Pan,
                    "zoom" => NavAction::Zoom,
                    _ => NavAction::None,
                };
                if action == NavAction::None {
                    continue;
                }
                let (shift, ctrl, alt) =
                    parse_mod(b.get("mod").and_then(Value::as_str).unwrap_or(""));
                let button = match b.get("button").and_then(Value::as_str).unwrap_or("") {
                    "left" => 0,
                    "middle" => 1,
                    "right" => 2,
                    _ => 0,
                };
                nav.bindings.push(Binding {
                    shift,
                    ctrl,
                    alt,
                    button,
                    action,
                });
            }
        }
        if nav.bindings.is_empty() {
            nav = Self::default();
        }
        nav
    }

    /// The action of a drag with the given modifiers and button; the first matching binding wins.
    pub fn action_for(&self, mods: (bool, bool, bool), button: u8) -> NavAction {
        self.bindings
            .iter()
            .find(|b| {
                b.button == button && b.shift == mods.0 && b.ctrl == mods.1 && b.alt == mods.2
            })
            .map_or(NavAction::None, |b| b.action)
    }
}

impl Camera {
    /// The eye position for the current yaw, pitch and distance.
    pub fn eye(&self) -> Vec3 {
        let dir = Vec3::new(
            self.yaw.cos() * self.pitch.cos(),
            self.yaw.sin() * self.pitch.cos(),
            self.pitch.sin(),
        );
        self.target + dir * self.dist
    }

    /// The view-projection matrix for a `width` x `height` pixel viewport (aspect from it).
    pub fn view_proj(&self, width: f32, height: f32) -> Mat4 {
        let aspect = if height > 0.0 { width / height } else { 1.0 };
        let view = Mat4::look_at_rh(self.eye(), self.target, Vec3::Z);
        let radius = self.radius.max(0.5);
        // Depth range around the orbit sphere so nothing clips when zoomed to a detail.
        let near = ((self.dist - radius * 1.5).max(radius * 0.05)).max(0.05);
        let far = ((self.dist + radius * 2.0) * 1.5).max(near * 10.0);
        if self.orthographic {
            let half = self.dist * (FOV_DEG.to_radians() * 0.5).tan();
            Mat4::orthographic_rh(-half * aspect, half * aspect, -half, half, near, far) * view
        } else {
            Mat4::perspective_rh(FOV_DEG.to_radians(), aspect, near, far) * view
        }
    }

    /// Rotate by a drag in pixels; `speed` scales the webview's rotate speed (a full width turns 180 degrees).
    pub fn orbit(&mut self, dx: f32, dy: f32, width: f32, height: f32, speed: f32) {
        let w = width.max(1.0);
        let h = height.max(1.0);
        self.yaw -= dx / w * std::f32::consts::PI * speed;
        self.pitch += dy / h * std::f32::consts::PI * speed;
        self.pitch = self
            .pitch
            .clamp(PITCH_MIN_DEG.to_radians(), PITCH_MAX_DEG.to_radians());
    }

    /// Pan by a drag in pixels: move the target in the screen plane, scaled so the model follows the cursor.
    pub fn pan(&mut self, dx: f32, dy: f32, width: f32, height: f32) {
        let w = width.max(1.0);
        let h = height.max(1.0);
        let scale = 2.0 * self.dist * (FOV_DEG.to_radians() * 0.5).tan();
        let right = Vec3::new(self.yaw.sin(), -self.yaw.cos(), 0.0);
        self.target -= right * (dx / w * scale) + Vec3::Z * (dy / h * scale);
    }

    /// Zoom by a wheel step; `factor` > 1 moves closer. The clamps keep the model in reach.
    pub fn zoom(&mut self, factor: f32) {
        self.dist = (self.dist / factor.max(1e-4)).clamp(0.5, 200_000.0);
    }

    /// Aim at a model bounding box from the current direction ("Fit" keeps the direction, webview rule).
    pub fn fit(&mut self, bbox: (Vec3, Vec3), width: f32, height: f32) {
        let (min, max) = bbox;
        let center = (min + max) * 0.5;
        let radius = ((max - min) * 0.5).length().max(0.5);
        self.target = center;
        self.radius = radius;
        let aspect = if height > 0.0 { width / height } else { 1.0 };
        let half = (FOV_DEG.to_radians() * 0.5).min((FOV_DEG.to_radians() * 0.5 * aspect).atan());
        self.dist = radius / half.sin().max(1e-4) * (1.0 + FIT_PAD);
    }

    /// Set the camera to a standard view (`front`, `back`, `left`, `right`, `top`, `bottom`, `iso`)
    /// around the target, keeping the distance (the webview's `setView` rotates in place).
    pub fn set_view(&mut self, name: &str) {
        let dir = match name {
            "front" => Vec3::new(0.0, -1.0, 0.0),
            "back" => Vec3::new(0.0, 1.0, 0.0),
            "left" => Vec3::new(-1.0, 0.0, 0.0),
            "right" => Vec3::new(1.0, 0.0, 0.0),
            "top" => Vec3::new(0.0, 0.0, 1.0),
            "bottom" => Vec3::new(0.0, 0.0, -1.0),
            "iso" => Vec3::new(1.0, -1.0, 1.0).normalize(),
            _ => return,
        };
        if name == "top" || name == "bottom" {
            // The yaw is meaningless at the pole; keep the old one to avoid a spin.
            self.pitch = if name == "top" {
                PITCH_MAX_DEG.to_radians()
            } else {
                PITCH_MIN_DEG.to_radians()
            };
            return;
        }
        self.yaw = dir.y.atan2(dir.x);
        self.pitch = (dir.z / dir.length())
            .asin()
            .clamp(PITCH_MIN_DEG.to_radians(), PITCH_MAX_DEG.to_radians());
    }

    /// The screen position of a model point, for GPUI overlays (labels, measure markers):
    /// `(x, y)` in 0..1 of the viewport plus the depth 0..1, or `None` outside the depth range.
    pub fn project(&self, point: Vec3, width: f32, height: f32) -> Option<(f32, f32, f32)> {
        let m = self.view_proj(width, height);
        let clip = m.project_point3(point);
        if clip.z < 0.0 || clip.z > 1.0 {
            return None;
        }
        Some((clip.x * 0.5 + 0.5, 1.0 - (clip.y * 0.5 + 0.5), clip.z))
    }

    /// A ray from the pixel into the model (model space == world space here), for picking.
    pub fn ray(&self, px: f32, py: f32, width: f32, height: f32) -> (Vec3, Vec3) {
        let inv = self.view_proj(width, height).inverse();
        let ndc_x = px / width.max(1.0) * 2.0 - 1.0;
        let ndc_y = 1.0 - py / height.max(1.0) * 2.0;
        let a = inv.project_point3(Vec3::new(ndc_x, ndc_y, -1.0));
        let b = inv.project_point3(Vec3::new(ndc_x, ndc_y, 1.0));
        (a, (b - a).normalize())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn orbit_clamps_the_pitch_and_turns_with_the_drag() {
        let mut cam = Camera::default();
        cam.orbit(1000.0, 1000.0, 100.0, 100.0, 1.0);
        assert!(cam.pitch <= PITCH_MAX_DEG.to_radians() + 1e-4);
        cam.orbit(-1000.0, -1000.0, 100.0, 100.0, 1.0);
        assert!(cam.pitch >= PITCH_MIN_DEG.to_radians() - 1e-4);
        let before = cam.yaw;
        cam.orbit(50.0, 0.0, 100.0, 100.0, 1.0);
        assert!((cam.yaw - before).abs() > 0.1);
    }

    #[test]
    fn fit_frames_the_model_and_keeps_the_direction() {
        let mut cam = Camera::default();
        cam.set_view("iso");
        let yaw = cam.yaw;
        cam.fit((Vec3::ZERO, Vec3::new(100.0, 100.0, 50.0)), 800.0, 600.0);
        assert!((cam.yaw - yaw).abs() < 1e-4);
        let r = Vec3::new(50.0, 50.0, 25.0).length();
        assert!(
            cam.dist > r,
            "fit distance {} not larger than radius {r}",
            cam.dist
        );
        assert_eq!(cam.target, Vec3::new(50.0, 50.0, 25.0));
        assert!((cam.radius - r).abs() < 1e-3);
    }

    #[test]
    fn standard_views_point_where_their_name_says() {
        let mut cam = Camera::default();
        for (name, expect) in [
            ("front", Vec3::new(0.0, -1.0, 0.0)),
            ("back", Vec3::new(0.0, 1.0, 0.0)),
            ("left", Vec3::new(-1.0, 0.0, 0.0)),
            ("right", Vec3::new(1.0, 0.0, 0.0)),
        ] {
            cam.set_view(name);
            let dir = (cam.eye() - cam.target).normalize();
            assert!(dir.dot(expect) > 0.99, "{name} -> {dir:?}");
        }
        cam.set_view("top");
        assert!((cam.eye() - cam.target).normalize().z > 0.99);
        cam.set_view("iso");
        let dir = (cam.eye() - cam.target).normalize();
        assert!(dir.dot(Vec3::new(1.0, -1.0, 1.0).normalize()) > 0.99);
    }

    #[test]
    fn nav_mapping_prefers_exact_bindings_and_defaults_to_soma() {
        let nav = Nav::default();
        assert_eq!(nav.action_for((false, false, false), 0), NavAction::Rotate);
        assert_eq!(nav.action_for((false, false, false), 1), NavAction::Pan);
        assert_eq!(nav.action_for((false, false, false), 2), NavAction::Pan);
        assert_eq!(nav.action_for((false, true, false), 0), NavAction::Zoom);
        // Shift+left has no binding in the default preset: the drag does nothing.
        assert_eq!(nav.action_for((true, false, false), 0), NavAction::None);

        let json = serde_json::json!([
            {"mod": "alt", "button": "left", "action": "rotate"},
            {"mod": "", "button": "left", "action": "pan"}
        ]);
        let nav = Nav::from_json(&json, true);
        assert!(nav.invert_zoom);
        assert_eq!(nav.action_for((false, false, true), 0), NavAction::Rotate);
        assert_eq!(nav.action_for((false, false, false), 0), NavAction::Pan);
        // A broken list falls back to the default preset.
        let nav = Nav::from_json(&serde_json::json!("x"), false);
        assert_eq!(nav.action_for((false, false, false), 0), NavAction::Rotate);
    }

    #[test]
    fn zoom_moves_closer_and_clamps() {
        let mut cam = Camera::default();
        let d = cam.dist;
        cam.zoom(2.0);
        assert!(cam.dist < d);
        cam.zoom(0.5);
        assert!(cam.dist > d * 0.9);
        for _ in 0..100 {
            cam.zoom(2.0);
        }
        assert!(cam.dist >= 0.5);
        for _ in 0..200 {
            cam.zoom(0.5);
        }
        assert!(cam.dist <= 200_000.0);
    }

    #[test]
    fn projection_and_ray_round_trip_a_point() {
        let mut cam = Camera::default();
        cam.set_view("iso");
        cam.fit((Vec3::ZERO, Vec3::new(20.0, 40.0, 60.0)), 1280.0, 720.0);
        let p = Vec3::new(10.0, 20.0, 30.0);
        let (u, v, _) = cam.project(p, 1280.0, 720.0).expect("target is on screen");
        assert!(
            (u - 0.5).abs() < 0.01 && (v - 0.5).abs() < 0.01,
            "got {u},{v}"
        );
        let (origin, dir) = cam.ray(u * 1280.0, v * 720.0, 1280.0, 720.0);
        // The ray from the pixel must pass close to the target point.
        let t = (p - origin).dot(dir);
        let closest = origin + dir * t;
        assert!(
            (closest - p).length() < 1.0,
            "ray misses by {:?}",
            (closest - p).length()
        );
    }
}
