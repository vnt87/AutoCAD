//! The native 3D viewport's core (NATIVE-VIEWER.md, ADR-010): GLB in, an offscreen wgpu render
//! and a BGRA frame out. No GPUI here; `rust/app/src/viewport.rs` wraps this in an element.
//!
//! `Scene` owns the model, the camera and the display state; `Gpu` owns the device, the targets
//! and the per-part buffers. `render` is on demand only: the app calls it when something changed.

pub mod anim;
pub mod camera;
pub mod explode;
pub mod gpu;
pub mod markup;
pub mod model;
pub mod pick;
pub mod probe;
pub mod results;
pub mod section;
pub mod viewcube;

pub use camera::{Camera, Nav, NavAction};
pub use glam;
pub use gpu::Gpu;
pub use model::{EdgeMeta, FaceMeta, MapPart, Model, Part, PartMesh};

use serde_json::{Value, json};
use std::time::Instant;

/// Display flags, the same keys as the settings and the webview's `Display` message.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Display {
    pub edges: bool,
    pub wireframe: bool,
    pub transparent: bool,
    pub axes: bool,
}

impl Default for Display {
    fn default() -> Self {
        Self {
            edges: true,
            wireframe: false,
            transparent: false,
            axes: false,
        }
    }
}

/// A frame of the viewport in BGRA bytes (what gpui's `RenderImage` wants), with its size.
#[derive(Debug, Clone)]
pub struct Frame {
    pub width: u32,
    pub height: u32,
    pub data: Vec<u8>,
}

/// Where the time of one render went (Phase 0 numbers, `rust/ISSUES.md`).
#[derive(Debug, Clone, Copy, Default, serde::Serialize)]
pub struct Timings {
    pub render_ms: f64,
    pub readback_ms: f64,
    pub convert_ms: f64,
    pub total_ms: f64,
}

/// Everything one frame of the renderer needs; built by `Scene`, consumed by `Gpu`.
pub struct RenderRequest<'a> {
    pub model: &'a Model,
    pub camera: &'a Camera,
    pub display: &'a Display,
    pub section: &'a section::SectionState,
    /// One translation per part, in the order of `model.parts`.
    pub offsets: &'a [glam::Vec3],
    /// One rotation (quaternion x, y, z, w) per part for an animation pose; empty means none.
    pub rots: &'a [[f32; 4]],
    /// The parts carry baked colours (a result is shown).
    pub baked: bool,
    /// Which parts are selected (they glow), in the order of `model.parts`; shorter means "not selected".
    pub selected: &'a [bool],
    /// Faces to light up in a colour (the picked face): drawn over the model with a depth bias.
    pub overlays: &'a [FaceOverlay],
    /// Extra line sets over everything.
    pub line_sets: &'a [LineSet],
    pub dark: bool,
    pub width: u32,
    pub height: u32,
}

/// Line segments drawn over the model without a depth test (explode trails, measure leaders): `points` in pairs.
#[derive(Debug, Clone, PartialEq)]
pub struct LineSet {
    pub points: Vec<glam::Vec3>,
    /// Linear RGBA.
    pub color: [f32; 4],
}

/// The pose of one part in an animation: where its origin is moved to and how it is turned (quaternion x, y, z, w) about it.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Pose {
    pub t: glam::Vec3,
    pub q: [f32; 4],
}

/// A set of triangles of one part painted over the model: the picked face, a hovered face while measuring.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct FaceOverlay {
    pub part: usize,
    pub tri_start: u32,
    pub tri_count: u32,
    /// Linear RGBA, drawn unlit.
    pub color: [f32; 4],
}

/// The scene: model, camera, display state. One per viewport.
pub struct Scene {
    pub model: Model,
    pub camera: Camera,
    pub display: Display,
    pub section: section::SectionState,
    pub explode_amount: f64,
    pub dark: bool,
    pub gpu: Gpu,
    /// The selected parts (indices into `model.parts`), the primary one last.
    pub selection: Vec<usize>,
    /// The face the last click picked: part and face index into `Part::faces`.
    pub picked_face: Option<(usize, usize)>,
    /// Extra face overlays (hover while measuring, ...), besides the picked face.
    pub extra_overlays: Vec<FaceOverlay>,
    /// Line sets drawn over the model (the explode trails, the measure leaders).
    pub line_sets: Vec<LineSet>,
    /// An animation pose per part (moved and turned), empty when none plays.
    pub poses: Vec<Pose>,
    /// A result is shown: the parts' colours are baked (shader mode 4).
    pub baked: bool,
    /// The BVH of every part, built on the first pick.
    pub(crate) bvh: Vec<pick::Bvh>,
}

impl Scene {
    /// Load a GLB (and its `model.map.json`, optional) and open the wgpu device.
    pub fn new(glb: &[u8], map: Option<&Value>) -> Result<Self, String> {
        let mut model = model::load_glb(glb)?;
        if let Some(m) = map {
            model.apply_map(m);
        }
        Self::from_model(model)
    }

    /// A scene around an already built model (also what the bench example uses for generated models).
    pub fn from_model(model: Model) -> Result<Self, String> {
        let gpu = Gpu::headless()?;
        let mut camera = Camera::default();
        camera.fit(model.bbox, 1280.0, 720.0);
        Ok(Self {
            model,
            camera,
            display: Display::default(),
            section: section::SectionState::default(),
            explode_amount: 0.0,
            dark: true,
            gpu,
            selection: Vec::new(),
            picked_face: None,
            extra_overlays: Vec::new(),
            line_sets: Vec::new(),
            poses: Vec::new(),
            baked: false,
            bvh: Vec::new(),
        })
    }

    /// Swap the model (a new load) and keep the GPU device: tools and display state reset, the camera frames it.
    pub fn set_model(&mut self, model: Model, width: f32, height: f32) {
        self.model = model;
        self.model.update_bbox();
        self.gpu.mark_dirty();
        self.section = section::SectionState::default();
        self.explode_amount = 0.0;
        self.selection.clear();
        self.picked_face = None;
        self.extra_overlays.clear();
        self.bvh.clear();
        self.camera.view("iso", self.model.bbox, width, height);
    }

    /// Replace the model but keep camera, section and display (a result takes the model's place and gives it back).
    pub fn replace_model(&mut self, model: Model) {
        self.model = model;
        self.model.update_bbox();
        self.gpu.mark_dirty();
        self.selection.clear();
        self.picked_face = None;
        self.extra_overlays.clear();
        self.bvh.clear();
    }

    /// A standard view of the model, framed (`iso`, `front`, ..., or `fit`).
    pub fn view(&mut self, name: &str, width: f32, height: f32) {
        self.camera.view(name, self.model.bbox, width, height);
    }

    /// The part ids in file order (the `Loaded` event's `parts`).
    pub fn part_ids(&self) -> Vec<String> {
        self.model.parts.iter().map(|p| p.id.clone()).collect()
    }

    /// The part display names (the tree and the selection card use them).
    /// The outward normal of a triangle: the mean of its vertex normals, or its winding when those are missing.
    pub fn triangle_normal(&self, part: usize, tri: u32) -> glam::Vec3 {
        let Some(p) = self.model.parts.get(part) else {
            return glam::Vec3::Z;
        };
        let i = tri as usize * 3;
        let Some(ix) = p.mesh.indices.get(i..i + 3) else {
            return glam::Vec3::Z;
        };
        let pos = |k: u32| glam::Vec3::from(p.mesh.positions[k as usize]);
        let n = ix
            .iter()
            .filter_map(|k| p.mesh.normals.get(*k as usize))
            .fold(glam::Vec3::ZERO, |a, n| a + glam::Vec3::from(*n));
        if n.length() > 1e-6 {
            return n.normalize();
        }
        (pos(ix[1]) - pos(ix[0]))
            .cross(pos(ix[2]) - pos(ix[0]))
            .normalize_or(glam::Vec3::Z)
    }

    pub fn part_names(&self) -> Vec<String> {
        self.model.parts.iter().map(|p| p.name.clone()).collect()
    }

    /// The model size in mm (the `Loaded` event's `size`).
    pub fn model_size(&self) -> [f64; 3] {
        let (min, max) = self.model.bbox;
        let d = max - min;
        [d.x as f64, d.y as f64, d.z as f64]
    }

    /// Frame the model (`Fit`, and the first load).
    pub fn fit(&mut self, width: f32, height: f32) {
        self.camera.fit(self.model.bbox, width, height);
    }

    /// The per-part translation of the current explode amount.
    pub fn explode_offsets(&self) -> Vec<glam::Vec3> {
        explode::offsets(&self.model, self.explode_amount)
    }

    /// Render one frame at the given pixel size.
    pub fn render(&mut self, width: u32, height: u32) -> Result<(Frame, Timings), String> {
        let t0 = Instant::now();
        let mut offsets = self.explode_offsets();
        let mut rots: Vec<[f32; 4]> = Vec::new();
        if !self.poses.is_empty() {
            rots = vec![[0.0, 0.0, 0.0, 1.0]; self.model.parts.len()];
            for (i, p) in self.poses.iter().enumerate().take(offsets.len()) {
                offsets[i] += p.t;
                rots[i] = p.q;
            }
        }
        let mut selected = vec![false; self.model.parts.len()];
        for &i in &self.selection {
            if let Some(s) = selected.get_mut(i) {
                *s = true;
            }
        }
        let mut overlays = self.extra_overlays.clone();
        if let Some((part, face)) = self.picked_face {
            if let Some(f) = self.model.parts.get(part).and_then(|p| p.faces.get(face)) {
                // the accent orange 0xf29a38 at 85 % (viewer.ts highlightFace), linear
                overlays.push(FaceOverlay {
                    part,
                    tri_start: f.tri_start,
                    tri_count: f.tri_count,
                    color: [0.888, 0.323, 0.039, 0.85],
                });
            }
        }
        let req = RenderRequest {
            model: &self.model,
            camera: &self.camera,
            display: &self.display,
            section: &self.section,
            offsets: &offsets,
            rots: &rots,
            baked: self.baked,
            selected: &selected,
            overlays: &overlays,
            line_sets: &self.line_sets,
            dark: self.dark,
            width,
            height,
        };
        let frame = self.gpu.render(&req)?;
        let mut timings = self.gpu.last_timings;
        timings.total_ms = t0.elapsed().as_secs_f64() * 1e3;
        Ok((frame, timings))
    }

    /// The viewer's `stats()` with the webview's keys (`rust/viewer/src/main.ts::stats`), so the
    /// tour (`camera`, `markup`) and the panels read the same fields; `tris`, `segs` and `size`
    /// are native extras the webview does not have.
    pub fn stats(&self) -> Value {
        let (tris, segs) = self.model.counts();
        let offsets = self.explode_offsets();
        let names: Vec<&str> = self
            .model
            .parts
            .iter()
            .filter(|p| p.visible)
            .map(|p| p.id.as_str())
            .collect();
        let (min, max) = self.model.bbox;
        let size = max - min;
        let rows: Vec<Value> = self
            .model
            .parts
            .iter()
            .enumerate()
            .map(|(i, p)| {
                let o = offsets.get(i).copied().unwrap_or_default();
                json!([p.name, p.visible, [o.x, o.y, o.z]])
            })
            .collect();
        let eye = self.camera.eye();
        json!({
            "markup": false,
            "markupStrokes": 0,
            "section": {
                "enabled": self.section.enabled,
                "axis": self.section.axis_name(),
                "offset": if self.section.enabled { json!(self.section.offset) } else { Value::Null },
                "flip": self.section.flip,
            },
            "explode": self.explode_amount,
            "explodeShown": self.explode_amount,
            "explodeActive": self.explode_amount > 0.0,
            "parts": rows,
            "meshes": self.model.parts.len(),
            "camera": [eye.x, eye.y, eye.z],
            "edges": self.display.edges,
            "projection": if self.camera.orthographic { "orthographic" } else { "perspective" },
            "selection": [],
            "tree": self.model.parts.iter().map(|p| p.name.clone()).collect::<Vec<_>>(),
            "visible": names,
            "tris": tris,
            "segs": segs,
            "size": [size.x, size.y, size.z],
            "display": {
                "edges": self.display.edges,
                "wireframe": self.display.wireframe,
                "transparent": self.display.transparent,
                "axes": self.display.axes,
            },
        })
    }
}
