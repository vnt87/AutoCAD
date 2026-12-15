//! The native 3D viewport (NATIVE-VIEWER.md, ADR-010): the `viewer-rs` scene shown in an ordinary GPUI element.
//!
//! The renderer draws offscreen with wgpu and hands back a BGRA frame; the element paints it with `paint_image`, so
//! menus, tooltips and the floating panels draw over it like over any other element (no webview window on top).
//!
//! It speaks the same protocol as the webview viewer (`viewer.rs`): `receive` takes the JSON of a `ViewerMessage`, and
//! what the viewer would post (`ready`, `loaded`, `stats`, `pick`, `ext`, ...) goes into `inbox` as JSON text, so the
//! app's `ViewerEvent::parse` and every handler after it stay as they are. Selected with `SOMA_VIEWER=native`.

use gpui::{
    Bounds, Context, Corners, CursorStyle, InteractiveElement, IntoElement, MouseButton,
    MouseDownEvent, MouseMoveEvent, MouseUpEvent, ParentElement, Pixels, Point, Render,
    ScrollDelta, ScrollWheelEvent, Styled, Window, canvas, div, px,
};
use serde_json::{Value, json};
use soma_core::paths::resolve_inside;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use viewer_rs::{Nav, NavAction, Scene};

mod chrome;

/// How a drag started: the button and the modifiers held at the press decide what it does for its whole length.
#[derive(Clone, Copy)]
struct Drag {
    action: NavAction,
    last: Point<Pixels>,
}

pub struct Viewport {
    scene: Option<Scene>,
    project: Arc<Mutex<Option<PathBuf>>>,
    previews: Arc<Mutex<Option<PathBuf>>>,
    inbox: Arc<Mutex<Vec<String>>>,
    /// The `model.map.json` of what is shown, from the last `source` message.
    map_path: Option<PathBuf>,
    nav: Nav,
    /// The last frame, and the one before it so the atlas can drop it.
    image: Option<Arc<gpui::RenderImage>>,
    old_image: Option<Arc<gpui::RenderImage>>,
    dirty: bool,
    /// The model has to be framed once the real size of the view is known.
    need_fit: bool,
    /// The view in physical pixels, from the last paint.
    size_px: (u32, u32),
    scale: f32,
    drag: Option<Drag>,
    error: Option<String>,
    /// The Display menu is open.
    menu_open: bool,
    /// Where the view cube stands (window pixels), the cell the pointer is over, and a drag that started on it.
    cube_origin: Point<Pixels>,
    /// Where the view stands in the window (logical pixels), from the last paint.
    origin: Point<Pixels>,
    cube_hover: Option<viewer_rs::glam::Vec3>,
    cube_drag: Option<(Point<Pixels>, bool)>,
}

impl Viewport {
    pub fn new(
        project: Arc<Mutex<Option<PathBuf>>>,
        previews: Arc<Mutex<Option<PathBuf>>>,
        inbox: Arc<Mutex<Vec<String>>>,
    ) -> Self {
        let this = Self {
            scene: None,
            project,
            previews,
            inbox,
            map_path: None,
            nav: Nav::default(),
            image: None,
            old_image: None,
            dirty: true,
            need_fit: false,
            size_px: (0, 0),
            scale: 1.0,
            drag: None,
            error: None,
            menu_open: false,
            cube_origin: Point::new(px(0.), px(0.)),
            origin: Point::new(px(0.), px(0.)),
            cube_hover: None,
            cube_drag: None,
        };
        this.post(json!({"type": "ready"}));
        this
    }

    fn post(&self, v: Value) {
        if let Ok(mut q) = self.inbox.lock() {
            q.push(v.to_string());
        }
    }

    fn fail(&mut self, message: String) {
        self.post(json!({"type": "error", "message": message}));
        self.error = Some(message);
    }

    /// The file a viewer address (`.../model/<rel>`, `.../preview/<rel>`) stands for, kept inside its root.
    fn file_of(&self, url: &str) -> Option<PathBuf> {
        let path = url
            .split_once("://")
            .map_or(url, |(_, rest)| rest.find('/').map_or("", |i| &rest[i..]));
        let path = path.split('?').next().unwrap_or(path);
        let (root, rel) = if let Some(rel) = path.strip_prefix("/model/") {
            (self.project.lock().ok()?.clone()?, rel)
        } else if let Some(rel) = path.strip_prefix("/preview/") {
            (self.previews.lock().ok()?.clone()?, rel)
        } else {
            return None;
        };
        resolve_inside(&root, &rel.replace("%20", " ")).ok()
    }

    /// Reads the GLB and its map and shows it (a `load` message).
    fn load(&mut self, url: &str) {
        let Some(glb) = self.file_of(url) else {
            return self.fail(format!("not found: {url}"));
        };
        let bytes = match std::fs::read(&glb) {
            Ok(b) => b,
            Err(e) => return self.fail(format!("{}: {e}", glb.display())),
        };
        let map = self
            .map_path
            .clone()
            .or_else(|| Some(glb.with_file_name("model.map.json")))
            .and_then(|p| std::fs::read(p).ok())
            .and_then(|b| serde_json::from_slice::<Value>(&b).ok());
        let mut model = match viewer_rs::model::load_glb(&bytes) {
            Ok(m) => m,
            Err(e) => return self.fail(e),
        };
        if let Some(m) = &map {
            model.apply_map(m);
        }
        self.show_model(model, url);
    }

    fn show_model(&mut self, model: viewer_rs::Model, label: &str) {
        let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
        match &mut self.scene {
            Some(scene) => scene.set_model(model, w, h),
            None => match Scene::from_model(model) {
                Ok(scene) => self.scene = Some(scene),
                Err(e) => return self.fail(format!("3D view: {e}")),
            },
        }
        self.error = None;
        self.need_fit = true;
        self.dirty = true;
        if let Some(scene) = &self.scene {
            self.post(json!({
                "type": "loaded", "label": label,
                "parts": scene.part_names(), "size": scene.model_size(),
            }));
        }
    }

    /// One message of the app (`ViewerMessage::to_json`).
    pub fn receive(&mut self, m: &Value, cx: &mut Context<Self>) {
        let str_of = |k: &str| m.get(k).and_then(Value::as_str).unwrap_or("");
        match str_of("type") {
            "load" => self.load(str_of("url")),
            "demo" => self.show_model(viewer_rs::model::demo_model(), "demo"),
            "source" => {
                self.map_path = self.file_of(str_of("mapUrl"));
            }
            "fit" => {
                if let Some(s) = &mut self.scene {
                    let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
                    s.fit(w, h);
                    self.dirty = true;
                }
            }
            "view" => {
                let name = str_of("name");
                if let Some(s) = &mut self.scene {
                    let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
                    s.view(name, w, h);
                    self.dirty = true;
                }
            }
            "appearance" => {
                if let Some(s) = &mut self.scene {
                    s.dark = str_of("theme") != "light";
                }
                self.dirty = true;
            }
            "display" => {
                if let (Some(s), Some(d)) = (&mut self.scene, m.get("display")) {
                    let flag = |k: &str, f: &mut bool| {
                        if let Some(v) = d.get(k).and_then(Value::as_bool) {
                            *f = v;
                        }
                    };
                    flag("edges", &mut s.display.edges);
                    flag("wireframe", &mut s.display.wireframe);
                    flag("transparent", &mut s.display.transparent);
                    flag("axes", &mut s.display.axes);
                    if let Some(p) = d.get("projection").and_then(Value::as_str) {
                        s.camera.orthographic = p == "orthographic";
                    }
                    self.dirty = true;
                }
            }
            "navigation" => {
                let invert = m
                    .get("invertZoom")
                    .and_then(Value::as_bool)
                    .unwrap_or(false);
                self.nav = Nav::from_json(m.get("bindings").unwrap_or(&Value::Null), invert);
            }
            "section" => {
                if let (Some(s), Some(sec)) = (&mut self.scene, m.get("section")) {
                    s.section.enabled =
                        sec.get("enabled").and_then(Value::as_bool).unwrap_or(false);
                    if let Some(a) = sec.get("axis").and_then(Value::as_str) {
                        s.section.axis = match a {
                            "x" => 0,
                            "y" => 1,
                            _ => 2,
                        };
                    }
                    if let Some(o) = sec.get("offset").and_then(Value::as_f64) {
                        s.section.offset = o.clamp(0.0, 1.0) as f32;
                    }
                    s.section.flip = sec.get("flip").and_then(Value::as_bool).unwrap_or(false);
                    self.dirty = true;
                }
            }
            "explode" => {
                if let Some(s) = &mut self.scene {
                    s.explode_amount = m
                        .get("amount")
                        .and_then(Value::as_f64)
                        .unwrap_or(0.0)
                        .clamp(0.0, 1.0);
                    self.dirty = true;
                }
            }
            "visibility" => {
                let name = str_of("name").to_string();
                let on = m.get("visible").and_then(Value::as_bool).unwrap_or(true);
                if let Some(s) = &mut self.scene {
                    for p in s.model.parts.iter_mut().filter(|p| p.name == name) {
                        p.visible = on;
                    }
                    self.dirty = true;
                }
            }
            "stats" => {
                let stats = self.scene.as_ref().map_or(
                    json!({"parts": [], "meshes": 0, "projection": "perspective", "native": true}),
                    |s| s.stats(),
                );
                self.post(json!({"type": "stats", "stats": stats}));
            }
            // The page's own tools, cards and menus have no native counterpart yet (NATIVE-VIEWER.md Phases 2 and 3):
            // everything else is ignored, not an error, so the app's panels keep working around the view.
            _ => {}
        }
        if self.dirty {
            cx.notify();
        }
    }

    /// Renders the frame for the view size when something changed.
    fn refresh(&mut self, w: u32, h: u32) {
        if w == 0 || h == 0 {
            return;
        }
        self.size_px = (w, h);
        let Some(scene) = &mut self.scene else { return };
        if self.need_fit {
            scene.fit(w as f32, h as f32);
            self.need_fit = false;
            self.dirty = true;
        }
        let same_size = self
            .image
            .as_ref()
            .is_some_and(|i| i.size(0).width.0 == w as i32 && i.size(0).height.0 == h as i32);
        if !self.dirty && same_size {
            return;
        }
        if std::env::var("SOMA_VIEWER_DEBUG").is_ok() {
            eprintln!(
                "native viewer: {w}x{h} px, target {:?}, dist {:.1}, bbox {:?}, yaw {:.3} pitch {:.3}",
                scene.camera.target,
                scene.camera.dist,
                scene.model.bbox,
                scene.camera.yaw,
                scene.camera.pitch
            );
        }
        match scene.render(w, h) {
            Ok((frame, _)) => {
                match image::RgbaImage::from_raw(frame.width, frame.height, frame.data) {
                    // gpui's RenderImage holds BGRA bytes and so does the renderer: the frame goes in as it is.
                    Some(buf) => {
                        self.image =
                            Some(Arc::new(gpui::RenderImage::new(vec![image::Frame::new(
                                buf,
                            )])));
                        self.dirty = false;
                    }
                    None => self.error = Some("frame size mismatch".into()),
                }
            }
            Err(e) => self.error = Some(e),
        }
    }

    fn press(&mut self, button: MouseButton, ev: &MouseDownEvent) {
        self.menu_open = false;
        let b = match button {
            MouseButton::Left => 0,
            MouseButton::Middle => 1,
            _ => 2,
        };
        let m = ev.modifiers;
        let action = self.nav.action_for((m.shift, m.control, m.alt), b);
        if action != NavAction::None {
            self.drag = Some(Drag {
                action,
                last: ev.position,
            });
        }
    }

    fn moved(&mut self, ev: &MouseMoveEvent, cx: &mut Context<Self>) {
        let Some(mut d) = self.drag else { return };
        if !ev.dragging() {
            self.drag = None;
            return;
        }
        let (w, h) = (
            self.size_px.0 as f32 / self.scale,
            self.size_px.1 as f32 / self.scale,
        );
        let dx = f32::from(ev.position.x - d.last.x);
        let dy = f32::from(ev.position.y - d.last.y);
        d.last = ev.position;
        self.drag = Some(d);
        if let Some(s) = &mut self.scene {
            match d.action {
                NavAction::Rotate => s.camera.orbit(dx, dy, w, h, 1.0),
                NavAction::Pan => s.camera.pan(dx, dy, w, h),
                NavAction::Zoom => s.camera.zoom(zoom_step(-dy / 8.0, self.nav.invert_zoom)),
                NavAction::None => {}
            }
            self.dirty = true;
            cx.notify();
        }
    }

    fn wheel(&mut self, ev: &ScrollWheelEvent, cx: &mut Context<Self>) {
        let notches = match &ev.delta {
            ScrollDelta::Pixels(d) => f32::from(d.y) / 100.0,
            ScrollDelta::Lines(d) => d.y,
        };
        // the wheel zooms towards the pointer, like the webview
        let (w, h) = (
            self.size_px.0 as f32 / self.scale,
            self.size_px.1 as f32 / self.scale,
        );
        let ndc = if w > 0.0 && h > 0.0 {
            (
                f32::from(ev.position.x - self.origin.x) / w * 2.0 - 1.0,
                1.0 - f32::from(ev.position.y - self.origin.y) / h * 2.0,
            )
        } else {
            (0.0, 0.0)
        };
        if let Some(s) = &mut self.scene {
            s.camera.zoom_at(
                zoom_step(notches, self.nav.invert_zoom),
                ndc,
                w / h.max(1.0),
            );
            self.dirty = true;
            cx.notify();
        }
    }
}

/// OrbitControls: one wheel notch scales the distance by 0.95; `invert_zoom` turns the direction around.
fn zoom_step(notches: f32, invert: bool) -> f32 {
    let n = if invert { -notches } else { notches };
    (1.0 / 0.95f32).powf(n)
}

impl Render for Viewport {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let chrome = self.chrome(cx);
        let this = cx.entity();
        let paint_this = this.clone();
        let down = |button: MouseButton| {
            cx.listener(move |this, ev: &MouseDownEvent, _, _| this.press(button, ev))
        };
        div()
            .id("native-viewport")
            .relative()
            .size_full()
            .cursor(CursorStyle::Arrow)
            .on_mouse_down(MouseButton::Left, down(MouseButton::Left))
            .on_mouse_down(MouseButton::Middle, down(MouseButton::Middle))
            .on_mouse_down(MouseButton::Right, down(MouseButton::Right))
            .on_mouse_up(
                MouseButton::Left,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_up(
                MouseButton::Middle,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_up(
                MouseButton::Right,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_up_out(
                MouseButton::Left,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_up_out(
                MouseButton::Middle,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_up_out(
                MouseButton::Right,
                cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None),
            )
            .on_mouse_move(cx.listener(|this, ev: &MouseMoveEvent, _, cx| this.moved(ev, cx)))
            .on_scroll_wheel(cx.listener(|this, ev: &ScrollWheelEvent, _, cx| this.wheel(ev, cx)))
            .child(
                canvas(
                    move |b: Bounds<Pixels>, window, cx| {
                        let scale = window.scale_factor();
                        let w = (f32::from(b.size.width) * scale).round() as u32;
                        let h = (f32::from(b.size.height) * scale).round() as u32;
                        this.update(cx, |this, _| {
                            this.scale = scale;
                            this.origin = b.origin;
                            this.refresh(w, h);
                        });
                    },
                    move |b: Bounds<Pixels>, _, window, cx| {
                        paint_this.update(cx, |this, _| {
                            let Some(img) = this.image.clone() else {
                                return;
                            };
                            // Keep the atlas from growing: drop the replaced image.
                            if let Some(old) = this.old_image.replace(img.clone()) {
                                if old.id != img.id {
                                    let _ = window.drop_image(old);
                                }
                            }
                            let _ = window.paint_image(b, Corners::all(px(0.)), img, 0, false);
                        });
                    },
                )
                .size_full(),
            )
            .child(chrome)
    }
}
