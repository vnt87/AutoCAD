//! The native 3D viewport (NATIVE-VIEWER.md, ADR-010): the `viewer-rs` scene shown in an ordinary GPUI element.
//!
//! The renderer draws offscreen with wgpu and hands back a BGRA frame; the element paints it with `paint_image`, so
//! menus, tooltips and the floating panels draw over it like over any other element (no webview window on top).
//!
//! It speaks the same protocol as the webview viewer (`viewer.rs`): `receive` takes the JSON of a `ViewerMessage`, and
//! what the viewer would post (`ready`, `loaded`, `stats`, `pick`, `ext`, ...) goes into `inbox` as JSON text, so the
//! app's `ViewerEvent::parse` and every handler after it stay as they are. Selected with `SOMA_VIEWER=native`.

use gpui::{
    Bounds, Context, Corners, CursorStyle, FocusHandle, InteractiveElement, IntoElement,
    KeyDownEvent, MouseButton, MouseDownEvent, MouseMoveEvent, MouseUpEvent, ParentElement, Pixels,
    Point, Render, ScrollDelta, ScrollWheelEvent, Styled, Window, canvas, div, px,
};
use serde_json::{Value, json};
use soma_core::paths::resolve_inside;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use viewer_rs::{Nav, NavAction, Scene};

mod anim;
mod chrome;
mod drawing;
mod explode;
mod markup;
mod measure;
mod mfvideo;
mod result;
mod select;
mod tools;
mod video;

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
    /// A press that may become a click (select) once it comes up without having travelled.
    click: Option<select::Click>,
    /// The frame of an Alt + drag selection (window positions).
    boxsel: Option<(Point<Pixels>, Point<Pixels>)>,
    /// The context menu, and whether the structure tree is open.
    ctx: Option<select::CtxMenu>,
    tree_open: bool,
    /// The model's name (the `title` message): the collapsed structure tree shows it, like the page.
    title: String,
    /// What the last click hit (the face and the point), for the selection card and the agent's text.
    last_pick: Option<viewer_rs::pick::Pick>,
    /// Numbers in inches (the `units` message).
    inch: bool,
    focus: FocusHandle,
    /// The section tool, and whether it has been on (so closing it hands the plane back).
    sec: viewer_rs::section::SectionTool,
    sec_was_active: bool,
    /// The explode tool (card, animation, trails).
    ex: explode::ExplodeUi,
    an: anim::AnimUi,
    rs: result::ResultUi,
    dw: drawing::DrawUi,
    vd: video::VideoUi,
    /// A framing asked while the view had no real size: done at the first real size (box to frame).
    pending_fit: Option<(viewer_rs::glam::Vec3, viewer_rs::glam::Vec3)>,
    /// The measure tool (picks, the service's answers, the card).
    ms: measure::MeasureUi,
    /// Markup (shapes drawn over the view).
    mk: markup::MarkupUi,
    /// Which model the measuring service is asked about (`source` message) and its build id (`model.map.json`).
    source: Value,
    build: Option<String>,
    /// Decimals of the lengths in the card (`units` message).
    decimals: usize,
}

impl Viewport {
    pub fn new(
        project: Arc<Mutex<Option<PathBuf>>>,
        previews: Arc<Mutex<Option<PathBuf>>>,
        inbox: Arc<Mutex<Vec<String>>>,
        focus: FocusHandle,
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
            click: None,
            boxsel: None,
            ctx: None,
            tree_open: false,
            title: String::new(),
            last_pick: None,
            inch: false,
            focus,
            sec: Default::default(),
            sec_was_active: false,
            ex: Default::default(),
            an: Default::default(),
            rs: Default::default(),
            dw: Default::default(),
            vd: Default::default(),
            pending_fit: None,
            ms: Default::default(),
            mk: Default::default(),
            source: json!("live"),
            build: None,
            decimals: 2,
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
        self.build = map
            .as_ref()
            .and_then(|m| m.get("build"))
            .filter(|b| !b.is_null())
            .map(|b| {
                b.as_str()
                    .map(String::from)
                    .unwrap_or_else(|| b.to_string())
            });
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
        if let Some(s) = &self.scene {
            if self.sec.active {
                self.sec.update_range(&s.model);
            }
        }
        self.sync_section();
        self.sync_explode();
        self.measure_reset_for_model();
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
                self.source = m.get("source").cloned().unwrap_or_else(|| json!("live"));
            }
            // `soma render` and the external screenshot: the view as it is, as a PNG (`capture_done` of the page)
            "capture" => {
                let rid = m.get("rid").and_then(Value::as_u64).unwrap_or(0);
                let (w, h) = (self.size_px.0.max(1), self.size_px.1.max(1));
                let png = match &mut self.scene {
                    Some(s) => s
                        .render(w, h)
                        .and_then(|(f, _)| viewer_rs::markup::png_with_shapes(&f, &[], 1.0)),
                    None => Err("there is no model to show".to_string()),
                };
                use base64::Engine as _;
                self.post(match png {
                    Ok(b) => json!({"type": "ext", "op": "capture_done", "rid": rid, "width": w, "height": h,
                        "data": format!("data:image/png;base64,{}", base64::engine::general_purpose::STANDARD.encode(b))}),
                    Err(e) => json!({"type": "ext", "op": "capture_done", "rid": rid, "error": e}),
                });
            }
            t if t.starts_with("anim_") => self.anim_message(m),
            t if t.starts_with("result_") => self.result_message(m),
            t if t.starts_with("drawing_") => self.drawing_message(m),
            t if t.starts_with("video_") => self.video_message(m),
            "ext_reply" => {
                let rid = m.get("rid").and_then(Value::as_u64).unwrap_or(0);
                if let Some(r) = m.get("response") {
                    self.measure_reply(rid, r, cx);
                }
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
            "title" => {
                self.title = str_of("name").to_string();
                cx.notify();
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
            "units" => {
                self.inch = str_of("units") == "in";
                self.decimals = m.get("decimals").and_then(Value::as_u64).unwrap_or(2) as usize;
                self.post_measure_card();
                self.post_selection_card();
                self.post_section_card();
                self.post_explode_card();
                self.post_measure_card();
            }
            "panel_cmd" => match str_of("id") {
                "selection" => self.selection_cmd(str_of("cmd"), cx),
                "section" => {
                    let v = m.get("value").cloned().unwrap_or(Value::Null);
                    self.section_cmd(str_of("cmd"), &v, cx);
                }
                "explode" => {
                    let v = m.get("value").cloned().unwrap_or(Value::Null);
                    self.explode_cmd(str_of("cmd"), &v, cx);
                }
                "measure" => self.measure_cmd(str_of("cmd"), cx),
                _ => {}
            },
            "stats" => {
                let mut stats = self.scene.as_ref().map_or(
                    json!({"parts": [], "meshes": 0, "projection": "perspective", "native": true}),
                    |s| s.stats(),
                );
                if let Some(s) = &self.scene {
                    let names: Vec<&str> = s
                        .selection
                        .iter()
                        .filter_map(|i| s.model.parts.get(*i))
                        .map(|p| p.id.as_str())
                        .collect();
                    stats["selection"] = json!(names.last());
                    stats["selectionIds"] = json!(names);
                }
                stats["markup"] = json!(self.mk.active);
                stats["markupStrokes"] = json!(self.mk.stroke_count());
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
        if w >= 200 && h >= 200 {
            if let Some(b) = self.pending_fit.take() {
                scene.camera.fit(b, w as f32, h as f32);
                self.dirty = true;
            }
        }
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

    fn press(
        &mut self,
        button: MouseButton,
        ev: &MouseDownEvent,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        self.menu_open = false;
        self.ctx = None;
        window.focus(&self.focus);
        // while marking up, the left button draws and the view stays as it is
        if self.mk.active {
            if button == MouseButton::Left {
                self.markup_press(ev.position, cx);
            }
            return;
        }
        // a double click sets the orbit pivot; the click that began it already selected
        if button == MouseButton::Left && ev.click_count >= 2 {
            self.pivot_at(ev.position, cx);
            return;
        }
        self.begin_click(ev);
        // Alt + left drag draws a frame and selects what it touches instead of turning the view
        if button == MouseButton::Left && ev.modifiers.alt {
            self.boxsel = Some((ev.position, ev.position));
            return;
        }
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
        if self.mk.active {
            if ev.dragging() {
                self.markup_drag(ev.position, cx);
            }
            return;
        }
        if ev.pressed_button.is_some() {
            self.track_click(ev.position);
        } else if self.ms.active && self.drag.is_none() {
            self.measure_hover(ev.position, cx);
            return;
        } else if self.rs.active && self.drag.is_none() {
            self.result_hover(ev.position, cx);
            return;
        }
        if let Some(b) = &mut self.boxsel {
            if ev.dragging() {
                b.1 = ev.position;
                cx.notify();
            } else {
                self.boxsel = None;
            }
            return;
        }
        let Some(mut d) = self.drag else { return };
        // any held button keeps the drag going: gpui's `dragging()` is true for the left button only,
        // which ended right and middle drags (pan) on their first move
        if ev.pressed_button.is_none() {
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
        if self.mk.active {
            return;
        }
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
        let tree = self.tree_panel(cx);
        let menu = self.context_menu(cx);
        let frame = self.box_frame();
        let dock = self.dock(cx);
        let marks = self.measure_overlay();
        let strokes = self.markup_strokes();
        let anim_texts = self.anim_texts_overlay();
        let result_cards = self.result_overlay();
        let drawing_cards = self.drawing_overlay();
        let video_cards = self.video_overlay();
        let mark_bar = self.markup_bar(cx);
        let this = cx.entity();
        let paint_this = this.clone();
        let down = |button: MouseButton| {
            cx.listener(move |this, ev: &MouseDownEvent, window, cx| {
                this.press(button, ev, window, cx)
            })
        };
        let up = |button: MouseButton, inside: bool| {
            cx.listener(move |this, ev: &MouseUpEvent, _, cx| this.release(button, ev, inside, cx))
        };
        div()
            .id("native-viewport")
            .relative()
            .size_full()
            // a squeezed view (a page beside it) must not paint its cards and marks outside its area
            .overflow_hidden()
            .cursor(CursorStyle::Arrow)
            .track_focus(&self.focus)
            .on_key_down(cx.listener(|this, ev: &KeyDownEvent, _, cx| {
                let k = ev.keystroke.key.to_lowercase();
                this.key(&k, ev.keystroke.modifiers.shift, cx);
            }))
            .on_mouse_down(MouseButton::Left, down(MouseButton::Left))
            .on_mouse_down(MouseButton::Middle, down(MouseButton::Middle))
            .on_mouse_down(MouseButton::Right, down(MouseButton::Right))
            .on_mouse_up(MouseButton::Left, up(MouseButton::Left, true))
            .on_mouse_up(MouseButton::Middle, up(MouseButton::Middle, true))
            .on_mouse_up(MouseButton::Right, up(MouseButton::Right, true))
            .on_mouse_up_out(MouseButton::Left, up(MouseButton::Left, false))
            .on_mouse_up_out(MouseButton::Middle, up(MouseButton::Middle, false))
            .on_mouse_up_out(MouseButton::Right, up(MouseButton::Right, false))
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
                            // an animation (the explode slider moving) asks for the next frame itself
                            if this.explode_busy() {
                                this.explode_tick();
                                window.request_animation_frame();
                            }
                            if this.anim_busy() {
                                this.anim_tick();
                                window.request_animation_frame();
                            }
                            if this.video_busy() {
                                this.video_tick();
                                window.request_animation_frame();
                            }
                            if this.result_busy() {
                                this.result_tick();
                                window.request_animation_frame();
                            }
                            this.refresh(w, h);
                        });
                    },
                    move |b: Bounds<Pixels>, _, window, cx| {
                        paint_this.update(cx, |this, _| {
                            // the pictures of a video that were replaced (every one is a new image)
                            if let Some(old) = this.vd.take_old_image() {
                                let _ = window.drop_image(old);
                            }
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
            .children(tree)
            .children(frame)
            .children(marks)
            .children(strokes)
            .children(anim_texts)
            .children(result_cards)
            .children(drawing_cards)
            .children(video_cards)
            .children(dock)
            .children(mark_bar)
            .children(menu)
    }
}
