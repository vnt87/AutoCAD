//! The Phase 0 spike window (NATIVE-VIEWER.md section 4): the native viewer behind `SOMA_VIEWER`,
//! shown through gpui's `paint_image`, orbiting with the mouse. Run it with
//! `cargo run -p soma-app --example native_spike -- [model.glb]`.
//!
//! Drag with the left button to orbit, middle or right to pan, the wheel to zoom. This is a
//! throwaway check for the gate (fps, memory, sharpness at the display scale), not the app's
//! viewer facade yet.

use gpui::{
    App, AppContext as _, Application, Bounds, Context, Corners, CursorStyle, InteractiveElement,
    IntoElement, MouseButton, MouseDownEvent, MouseMoveEvent, MouseUpEvent, ParentElement, Pixels,
    Point, Render, ScrollDelta, ScrollWheelEvent, Styled, Window, WindowBounds, WindowOptions,
    canvas, div, px, size,
};
use std::path::PathBuf;
use std::sync::Arc;
use viewer_rs::Scene;

/// The sample model of the self test data; the first existing path wins.
fn default_glb() -> PathBuf {
    let candidates = [
        "target/selftest-data/workspaces/11412cbc-1084-48b8-86dd-77ebe1daba48/.soma/model.glb",
        "target/selftest-data/workspaces/1bb8f89f-dfed-47db-aad4-45fae5f6159c/.soma/model.glb",
        "target/selftest-data/workspaces/e7884f9b-4e7d-4cb7-8896-2b2ffffeb8c2/.soma/model.glb",
    ];
    for c in candidates {
        let p = PathBuf::from(c);
        if p.exists() {
            return p;
        }
    }
    PathBuf::from(candidates[0])
}

struct Spike {
    scene: Option<Scene>,
    error: Option<String>,
    /// The frame to paint, and the previous one so the atlas can drop it.
    image: Option<Arc<gpui::RenderImage>>,
    old_image: Option<Arc<gpui::RenderImage>>,
    dirty: bool,
    /// The model was fitted into the first real viewport size.
    fitted: bool,
    /// The button held for a drag and the last pointer position.
    drag: Option<MouseButton>,
    last: Point<Pixels>,
}

impl Spike {
    fn new(glb: PathBuf) -> Self {
        let mut this = Self {
            scene: None,
            error: None,
            image: None,
            old_image: None,
            dirty: true,
            fitted: false,
            drag: None,
            last: Point::new(px(0.), px(0.)),
        };
        match std::fs::read(&glb) {
            Ok(bytes) => match Scene::new(&bytes, None) {
                Ok(scene) => {
                    let size = scene.model_size();
                    println!(
                        "spike: {} parts, size {:.1} x {:.1} x {:.1} mm, adapter {}",
                        scene.part_ids().len(),
                        size[0],
                        size[1],
                        size[2],
                        scene.gpu.adapter_name
                    );
                    this.scene = Some(scene);
                }
                Err(e) => this.error = Some(e),
            },
            Err(e) => this.error = Some(format!("{}: {e}", glb.display())),
        }
        this
    }

    /// Render the current state at the physical pixel size when something changed.
    fn refresh(&mut self, width: u32, height: u32) {
        let Some(scene) = &mut self.scene else { return };
        if width == 0 || height == 0 {
            return;
        }
        // The first frame knows the real viewport: fit the model into it, like the app does.
        if !self.fitted {
            scene.fit(width as f32, height as f32);
            self.fitted = true;
            self.dirty = true;
            let c = &scene.camera;
            println!(
                "spike camera after fit: target {:?} yaw {:.3} pitch {:.3} dist {:.1} radius {:.1} bbox {:?}",
                c.target, c.yaw, c.pitch, c.dist, c.radius, scene.model.bbox
            );
        }
        if !self.dirty {
            if let Some(img) = &self.image {
                let size = img.size(0);
                if size.width.0 == width as i32 && size.height.0 == height as i32 {
                    return;
                }
            }
        }
        match scene.render(width, height) {
            Ok((frame, t)) => {
                // gpui's RenderImage holds BGRA bytes (see vendor/gpui/src/assets.rs), and so does
                // the renderer: hand the frame over as it is.
                let rgba = frame.data;
                // SPIKE_DUMP writes the frame the renderer produced, to separate render bugs from
                // presentation bugs (the window screenshot showed an offset the frame may not have).
                if std::env::var("SPIKE_DUMP").is_ok() {
                    let _ = image::save_buffer(
                        std::env::var("SPIKE_DUMP").unwrap(),
                        &rgba,
                        frame.width,
                        frame.height,
                        image::ExtendedColorType::Rgba8,
                    );
                }
                match image::RgbaImage::from_raw(frame.width, frame.height, rgba) {
                    Some(buf) => {
                        self.image =
                            Some(Arc::new(gpui::RenderImage::new(vec![image::Frame::new(
                                buf,
                            )])));
                        self.dirty = false;
                        println!(
                            "spike frame: {}x{}, render {:.1} ms, readback {:.1} ms",
                            frame.width, frame.height, t.render_ms, t.readback_ms
                        );
                    }
                    None => self.error = Some("frame size mismatch".into()),
                }
            }
            Err(e) => self.error = Some(e),
        }
    }
}

impl Render for Spike {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let app = cx.entity();
        div()
            .id("spike-root")
            .size_full()
            .cursor(CursorStyle::Arrow)
            .on_mouse_down(
                MouseButton::Left,
                cx.listener(|this, ev: &MouseDownEvent, _, _| {
                    this.drag = Some(MouseButton::Left);
                    this.last = ev.position;
                }),
            )
            .on_mouse_down(
                MouseButton::Middle,
                cx.listener(|this, ev: &MouseDownEvent, _, _| {
                    this.drag = Some(MouseButton::Middle);
                    this.last = ev.position;
                }),
            )
            .on_mouse_down(
                MouseButton::Right,
                cx.listener(|this, ev: &MouseDownEvent, _, _| {
                    this.drag = Some(MouseButton::Right);
                    this.last = ev.position;
                }),
            )
            .on_mouse_up(MouseButton::Left, cx.listener(|this, _: &MouseUpEvent, _, _| this.drag = None))
            .on_mouse_move(cx.listener(|this, ev: &MouseMoveEvent, window, cx| {
                let Some(button) = this.drag else { return };
                let vp = window.viewport_size();
                let w = f32::from(vp.width);
                let h = f32::from(vp.height);
                let dx = f32::from(ev.position.x - this.last.x);
                let dy = f32::from(ev.position.y - this.last.y);
                this.last = ev.position;
                if let Some(scene) = &mut this.scene {
                    match button {
                        MouseButton::Left => scene.camera.orbit(dx, dy, w, h, 1.0),
                        _ => scene.camera.pan(dx, dy, w, h),
                    }
                    this.dirty = true;
                }
                cx.notify();
            }))
            .on_scroll_wheel(cx.listener(|this, ev: &ScrollWheelEvent, _, cx| {
                if let Some(scene) = &mut this.scene {
                    let zoom_in = match &ev.delta {
                        ScrollDelta::Pixels(d) => f32::from(d.y) > 0.0,
                        ScrollDelta::Lines(d) => d.y > 0.0,
                    };
                    scene.camera.zoom(if zoom_in { 1.1 } else { 1.0 / 1.1 });
                    this.dirty = true;
                    cx.notify();
                }
            }))
            .child({
                let app_paint = app.clone();
                canvas(
                    move |b: Bounds<Pixels>, window, cx| {
                        let scale = window.scale_factor();
                        let w = (f32::from(b.size.width) * scale).round() as u32;
                        let h = (f32::from(b.size.height) * scale).round() as u32;
                        // Once per run: the geometry of the paint path, for the gate screenshots.
                        if std::env::var("SPIKE_DEBUG").is_ok() {
                            static PRINTED: std::sync::atomic::AtomicBool = std::sync::atomic::AtomicBool::new(false);
                            if !PRINTED.swap(true, std::sync::atomic::Ordering::Relaxed) {
                                println!(
                                    "spike geometry: bounds {}x{} logical, scale {:.2}, viewport {}, render {}x{}",
                                    b.size.width,
                                    b.size.height,
                                    scale,
                                    window.viewport_size().width,
                                    w,
                                    h
                                );
                            }
                        }
                        app.update(cx, |this, _| this.refresh(w, h));
                    },
                    move |b: Bounds<Pixels>, _, window, cx| {
                        app_paint.update(cx, |this, _| {
                            let Some(img) = this.image.clone() else { return };
                            if std::env::var("SPIKE_DEBUG").is_ok() {
                                static PAINT_LOGGED: std::sync::atomic::AtomicBool =
                                    std::sync::atomic::AtomicBool::new(false);
                                if !PAINT_LOGGED.swap(true, std::sync::atomic::Ordering::Relaxed) {
                                    let s = img.size(0);
                                    println!(
                                        "spike paint: bounds {}x{} at {},{}, viewport {}, image {}x{}",
                                        b.size.width,
                                        b.size.height,
                                        b.origin.x,
                                        b.origin.y,
                                        window.viewport_size().width,
                                        s.width.0,
                                        s.height.0
                                    );
                                }
                            }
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
                .size_full()
            })
            .into_any_element()
    }
}

fn main() {
    // The same Windows fix as the app: the ordinary swap chain composites over the webview.
    #[cfg(windows)]
    // SAFETY: before any thread starts.
    unsafe {
        std::env::set_var("GPUI_DISABLE_DIRECT_COMPOSITION", "1")
    };
    let glb = std::env::args()
        .nth(1)
        .map(PathBuf::from)
        .unwrap_or_else(default_glb);
    Application::new().run(|cx: &mut App| {
        let bounds = Bounds::centered(None, size(px(1280.), px(800.)), cx);
        cx.open_window(
            WindowOptions {
                window_bounds: Some(WindowBounds::Windowed(bounds)),
                ..Default::default()
            },
            move |_window, cx| {
                let glb = glb.clone();
                cx.new(move |_| Spike::new(glb))
            },
        )
        .expect("open window");
        cx.activate(true);
    });
}
