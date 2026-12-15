//! Analysis results in the native viewport (NATIVE-VIEWER.md Phase 3.5): the port of `resultview.ts`. A result is a GLB from
//! `soma analyze` (`.soma/results/<id>.glb`): per part a triangle mesh with one value per vertex (`_VALUE`, for FEM also
//! `_STRESS`, `_DISP` as a vector, `_PRESS`), feature edges, and the meta in `extras.soma_result`. It is shown instead of the
//! model: the meshes become the parts of a model whose colours are baked into the normal slot (shader mode 4), lit on the CPU
//! with the viewer's fixed light.

use crate::model::{Model, Part, PartMesh};
use glam::Vec3;
use serde::Deserialize;
use serde_json::Value;

#[derive(Debug, Clone, Deserialize, Default)]
pub struct Material {
    #[serde(default)]
    pub strength: f64,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct MetaPart {
    #[serde(default)]
    pub name: String,
    #[serde(default)]
    pub material: Option<Material>,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct Fem {
    #[serde(default, rename = "maxDisp")]
    pub max_disp: f64,
    #[serde(default)]
    pub diag: f64,
}

/// `extras.soma_result` (the part the viewer needs).
#[derive(Debug, Clone, Deserialize, Default)]
pub struct ResultMeta {
    #[serde(default)]
    pub id: String,
    #[serde(default)]
    pub title: String,
    #[serde(default)]
    pub quantity: String,
    #[serde(default)]
    pub unit: String,
    /// `low` or `high`: which end of the range is bad.
    #[serde(default)]
    pub bad: String,
    #[serde(default)]
    pub threshold: f64,
    pub range: [f64; 2],
    #[serde(default)]
    pub neutral: Option<[f64; 2]>,
    #[serde(default)]
    pub parts: Vec<MetaPart>,
    #[serde(default)]
    pub fem: Option<Fem>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Field {
    Value,
    Stress,
    Disp,
    Press,
}

impl Field {
    pub fn parse(s: &str) -> Self {
        match s {
            "stress" => Self::Stress,
            "disp" => Self::Disp,
            "press" => Self::Press,
            _ => Self::Value,
        }
    }

    pub fn name(self) -> &'static str {
        match self {
            Self::Value => "value",
            Self::Stress => "stress",
            Self::Disp => "disp",
            Self::Press => "press",
        }
    }
}

#[derive(Debug, Clone, Default)]
pub struct ResMesh {
    pub name: String,
    pub positions: Vec<[f32; 3]>,
    pub normals: Vec<[f32; 3]>,
    pub indices: Vec<u32>,
    pub lines: Vec<[f32; 3]>,
    pub value: Vec<f32>,
    pub stress: Option<Vec<f32>>,
    pub disp: Option<Vec<[f32; 3]>>,
    pub disp_mag: Option<Vec<f32>>,
    pub press: Option<Vec<f32>>,
}

/// What the legend and the colours use: the shown quantity with its range (`ResultLayer.view`).
#[derive(Debug, Clone)]
pub struct View {
    pub title: String,
    pub quantity: String,
    pub unit: String,
    pub bad_low: bool,
    pub threshold: f64,
    pub range: [f64; 2],
    pub ramp: bool,
    pub neutral: Option<[f64; 2]>,
}

const OK: [f32; 3] = [0x5c as f32, 0xc9 as f32, 0x8b as f32];
const WARN: [f32; 3] = [0xe8 as f32, 0xc5 as f32, 0x47 as f32];
const ERR: [f32; 3] = [0xf0 as f32, 0x74 as f32, 0x70 as f32];
const DEEP: [f32; 3] = [0xa8 as f32, 0x2c as f32, 0x2c as f32];
const FAR: [f32; 3] = [0x9a as f32, 0xa4 as f32, 0xae as f32];
const NEUTRAL: [f32; 3] = [0x6f as f32, 0x8f as f32, 0xb8 as f32];

fn mix(a: [f32; 3], b: [f32; 3], t: f32) -> [f32; 3] {
    let t = t.clamp(0.0, 1.0);
    [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
    ]
}

/// The colour of a value (RGB 0..255): critical red (deeper the farther), yellow at the transition, else green to grey; with
/// `ramp` evenly from grey (good side) to red (bad side) over the range (`resultColor` of overlay.ts).
pub fn result_color(v: f64, m: &View) -> [f32; 3] {
    if let Some(n) = m.neutral {
        if v >= n[0] && v <= n[1] {
            return NEUTRAL;
        }
    }
    let [lo, hi] = m.range;
    if m.ramp {
        let span = hi - lo;
        let t = (v - lo) / if span == 0.0 { 1.0 } else { span };
        let b = (if m.bad_low { 1.0 - t } else { t }) as f32;
        return if b < 1.0 / 3.0 {
            mix(FAR, OK, b * 3.0)
        } else if b < 2.0 / 3.0 {
            mix(OK, WARN, b * 3.0 - 1.0)
        } else {
            mix(WARN, ERR, b * 3.0 - 2.0)
        };
    }
    let good = if m.bad_low {
        v - m.threshold
    } else {
        m.threshold - v
    };
    let span_good = (if m.bad_low {
        hi - m.threshold
    } else {
        m.threshold - lo
    })
    .max(1e-9);
    let span_bad = (if m.bad_low {
        m.threshold - lo
    } else {
        hi - m.threshold
    })
    .max(1e-9);
    if good < 0.0 {
        return mix(ERR, DEEP, (-good / span_bad) as f32);
    }
    let f = (good / span_good) as f32;
    if f < 0.15 {
        mix(WARN, OK, f / 0.15)
    } else {
        mix(OK, FAR, (f - 0.15) / 0.85)
    }
}

/// A round exaggeration: 1, 2, 5, 10, 20, 50 ... (never below 1).
pub fn nice_scale(x: f64) -> f64 {
    if x <= 1.0 || x.is_nan() {
        return 1.0;
    }
    let e = 10f64.powf(x.log10().floor());
    let f = x / e;
    (if f < 2.0 {
        1.0
    } else if f < 5.0 {
        2.0
    } else {
        5.0
    }) * e
}

#[derive(Debug, Clone)]
pub struct ResultLayer {
    pub meta: ResultMeta,
    pub meshes: Vec<ResMesh>,
    pub field: Field,
    /// The person's own range (null: the result's).
    pub range: Option<[f64; 2]>,
    /// The exaggeration of the deformation (0: undeformed).
    pub scale: f64,
    pub auto_scale: f64,
    /// FEM: the allowed stress (strength divided by the required safety), the smallest of several materials.
    pub stress_limit: f64,
}

impl ResultLayer {
    pub fn parse(glb: &[u8]) -> Result<Self, String> {
        let gltf = gltf::Gltf::from_slice(glb).map_err(|e| format!("glb: {e}"))?;
        let blob = gltf.blob.clone().unwrap_or_default();
        let data = |_| Some(blob.as_slice());
        let meta: ResultMeta = gltf
            .document
            .as_json()
            .extras
            .as_ref()
            .and_then(|e| serde_json::from_str::<Value>(e.get()).ok())
            .and_then(|e| e.get("soma_result").cloned())
            .and_then(|m| serde_json::from_value(m).ok())
            .ok_or("Not a result from soma (extras.soma_result is missing)")?;
        let mut meshes = Vec::new();
        for node in gltf.nodes() {
            let Some(mesh) = node.mesh() else { continue };
            let soma = node
                .extras()
                .as_ref()
                .and_then(|r| serde_json::from_str::<Value>(r.get()).ok())
                .and_then(|v| v.get("soma").cloned());
            // the load case's markers (fixed and loaded faces) are not shown natively yet
            if soma.as_ref().and_then(|s| s.get("marker")).is_some() {
                continue;
            }
            let Some(name) = soma
                .as_ref()
                .and_then(|s| s.get("name"))
                .and_then(Value::as_str)
            else {
                continue;
            };
            let mut m = ResMesh {
                name: name.to_string(),
                ..Default::default()
            };
            for p in mesh.primitives() {
                let attr = |n: &str| {
                    p.get(&gltf::Semantic::Extras(n.to_string()))
                        .and_then(|a| gltf::accessor::Iter::<f32>::new(a, data))
                        .map(|i| i.collect::<Vec<f32>>())
                };
                if p.mode() == gltf::mesh::Mode::Triangles {
                    let Some(pos) = p.get(&gltf::Semantic::Positions) else {
                        continue;
                    };
                    m.positions = gltf::accessor::Iter::<[f32; 3]>::new(pos, data)
                        .map(|i| i.collect())
                        .unwrap_or_default();
                    m.normals = p
                        .get(&gltf::Semantic::Normals)
                        .and_then(|a| gltf::accessor::Iter::<[f32; 3]>::new(a, data))
                        .map(|i| i.collect())
                        .unwrap_or_default();
                    m.indices = match p.indices() {
                        Some(ix) if ix.data_type() == gltf::accessor::DataType::U16 => {
                            gltf::accessor::Iter::<u16>::new(ix, data)
                                .map(|i| i.map(u32::from).collect())
                                .unwrap_or_default()
                        }
                        Some(ix) => gltf::accessor::Iter::<u32>::new(ix, data)
                            .map(|i| i.collect())
                            .unwrap_or_default(),
                        None => (0..m.positions.len() as u32).collect(),
                    };
                    m.value = attr("VALUE").unwrap_or_default();
                    m.stress = attr("STRESS");
                    m.press = attr("PRESS");
                    m.disp = p
                        .get(&gltf::Semantic::Extras("DISP".into()))
                        .and_then(|a| gltf::accessor::Iter::<[f32; 3]>::new(a, data))
                        .map(|i| i.collect());
                    m.disp_mag = m.disp.as_ref().map(|d| {
                        d.iter()
                            .map(|v| (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]).sqrt())
                            .collect()
                    });
                    if m.normals.len() != m.positions.len() {
                        m.normals = vec![[0.0, 0.0, 1.0]; m.positions.len()];
                    }
                } else if let Some(pos) = p.get(&gltf::Semantic::Positions) {
                    m.lines = gltf::accessor::Iter::<[f32; 3]>::new(pos, data)
                        .map(|i| i.collect())
                        .unwrap_or_default();
                }
            }
            // a mesh without values is not a result
            if m.value.len() == m.positions.len() && !m.positions.is_empty() {
                meshes.push(m);
            }
        }
        if meshes.is_empty() {
            return Err("The result contains no values".into());
        }
        let mut layer = Self {
            meta,
            meshes,
            field: Field::Value,
            range: None,
            scale: 0.0,
            auto_scale: 0.0,
            stress_limit: 0.0,
        };
        if let Some(f) = &layer.meta.fem {
            if f.max_disp > 0.0 && f.diag > 0.0 {
                layer.auto_scale = nice_scale(0.05 * f.diag / f.max_disp);
            }
            let limits: Vec<f64> = layer
                .meta
                .parts
                .iter()
                .filter_map(|p| p.material.as_ref().map(|m| m.strength))
                .filter(|s| *s > 0.0)
                .map(|s| s / layer.meta.threshold)
                .collect();
            if layer.meta.threshold > 0.0 && !limits.is_empty() {
                layer.stress_limit = limits.iter().cloned().fold(f64::INFINITY, f64::min);
            }
        }
        Ok(layer)
    }

    pub fn is_fem(&self) -> bool {
        self.meta.fem.is_some()
    }

    pub fn can_stress(&self) -> bool {
        self.is_fem() && self.stress_limit > 0.0 && self.meshes.iter().all(|m| m.stress.is_some())
    }

    pub fn can_disp(&self) -> bool {
        self.is_fem() && self.meshes.iter().all(|m| m.disp_mag.is_some())
    }

    pub fn can_press(&self) -> bool {
        self.is_fem() && self.meshes.iter().all(|m| m.press.is_some())
    }

    pub fn available(&self, f: Field) -> bool {
        match f {
            Field::Value => true,
            Field::Stress => self.can_stress(),
            Field::Disp => self.can_disp(),
            Field::Press => self.can_press(),
        }
    }

    pub fn fields(&self) -> Vec<Field> {
        [Field::Value, Field::Stress, Field::Disp, Field::Press]
            .into_iter()
            .filter(|f| self.available(*f))
            .collect()
    }

    /// Values per vertex of a quantity (the result's value when the quantity is missing).
    fn attr<'a>(&self, m: &'a ResMesh, f: Field) -> &'a [f32] {
        match f {
            Field::Stress => m.stress.as_deref(),
            Field::Disp => m.disp_mag.as_deref(),
            Field::Press => m.press.as_deref(),
            Field::Value => None,
        }
        .unwrap_or(&m.value)
    }

    pub fn data_range(&self, f: Field) -> [f64; 2] {
        let (mut lo, mut hi) = (f64::INFINITY, f64::NEG_INFINITY);
        for m in &self.meshes {
            for v in self.attr(m, f) {
                lo = lo.min(f64::from(*v));
                hi = hi.max(f64::from(*v));
            }
        }
        if lo.is_finite() { [lo, hi] } else { [0.0, 1.0] }
    }

    fn precision3(x: f64) -> f64 {
        format!("{x:.2e}").parse().unwrap_or(x)
    }

    /// The range of the colour scale as the result suggests it.
    pub fn auto_range(&self, f: Field) -> [f64; 2] {
        match f {
            Field::Value => self.meta.range,
            Field::Disp | Field::Press => [0.0, Self::precision3(self.data_range(f)[1].max(1e-6))],
            Field::Stress => {
                let hi = self.data_range(Field::Stress)[1];
                [
                    0.0,
                    Self::precision3(
                        (2.0 * self.stress_limit).max(hi.min(4.0 * self.stress_limit)),
                    ),
                ]
            }
        }
    }

    /// What is shown: quantity, unit, limit and range of the colour scale.
    pub fn view(&self) -> View {
        let m = &self.meta;
        let mut v = View {
            title: m.title.clone(),
            quantity: m.quantity.clone(),
            unit: m.unit.clone(),
            bad_low: m.bad == "low",
            threshold: m.threshold,
            range: m.range,
            ramp: false,
            neutral: m.neutral,
        };
        match self.field {
            Field::Stress => {
                v.quantity = "von Mises stress".into();
                v.unit = "MPa".into();
                v.bad_low = false;
                v.threshold = self.stress_limit;
                v.range = self.auto_range(Field::Stress);
            }
            Field::Disp => {
                v.quantity = "Displacement".into();
                v.unit = "mm".into();
                v.bad_low = false;
                v.threshold = f64::NAN;
                v.range = self.auto_range(Field::Disp);
                v.ramp = true;
            }
            Field::Press => {
                v.quantity = "Contact pressure".into();
                v.unit = "MPa".into();
                v.bad_low = false;
                v.threshold = f64::NAN;
                v.range = self.auto_range(Field::Press);
                v.ramp = true;
            }
            Field::Value => {}
        }
        if let Some(r) = self.range {
            v.range = r;
            v.ramp = true;
        }
        v
    }

    /// The value shown for a probe: the stress, displacement or pressure when that is what is coloured.
    pub fn shown(&self, p: &Probe) -> f64 {
        match self.field {
            Field::Stress => p.stress.unwrap_or(p.value),
            Field::Disp => p.disp.unwrap_or(p.value),
            Field::Press => p.press.unwrap_or(p.value),
            Field::Value => p.value,
        }
    }

    /// The model the viewer shows: one part per mesh, deformed by `scale`, colours baked into the normal slot.
    /// `old` keeps what the person did to the parts (hidden, ghosted) by name.
    pub fn build_model(&self, old: Option<&Model>) -> Model {
        let view = self.view();
        let light = Vec3::new(0.42, -0.35, 0.84).normalize();
        let mut parts = Vec::new();
        for (i, m) in self.meshes.iter().enumerate() {
            let vals = self.attr(m, self.field);
            let mut pos = m.positions.clone();
            let mut lines = m.lines.clone();
            if self.scale > 0.0 {
                if let Some(d) = &m.disp {
                    let s = self.scale as f32;
                    for (p, d) in pos.iter_mut().zip(d) {
                        *p = [p[0] + s * d[0], p[1] + s * d[1], p[2] + s * d[2]];
                    }
                    // the edges sit on the surface: move each to the nearest displaced vertex is too slow for big
                    // meshes, so they keep their place and are hidden while deformed
                    lines.clear();
                }
            }
            let mut col = Vec::with_capacity(pos.len());
            for (k, v) in vals.iter().enumerate() {
                let rgb = result_color(f64::from(*v), &view);
                let n = Vec3::from(m.normals[k]).normalize_or(Vec3::Z);
                // the fragment shader's lighting: hemisphere + sun, then the sRGB bytes to linear
                let t = 0.5 + 0.5 * n.z;
                let hemi = Vec3::new(0.050, 0.078, 0.117).lerp(Vec3::splat(0.509), t);
                let sun = Vec3::splat(0.700) * n.dot(light).max(0.0);
                let lit = hemi + sun;
                let lin = |c: f32| {
                    let c = c / 255.0;
                    if c <= 0.04045 {
                        c / 12.92
                    } else {
                        ((c + 0.055) / 1.055).powf(2.4)
                    }
                };
                col.push([
                    lin(rgb[0]) * lit.x,
                    lin(rgb[1]) * lit.y,
                    lin(rgb[2]) * lit.z,
                ]);
            }
            let (mut lo, mut hi) = (Vec3::splat(f32::MAX), Vec3::splat(f32::MIN));
            for p in &pos {
                lo = lo.min(Vec3::from(*p));
                hi = hi.max(Vec3::from(*p));
            }
            let (visible, ghosted) = old
                .and_then(|o| o.parts.iter().find(|p| p.name == m.name))
                .map_or((true, false), |p| (p.visible, p.ghosted));
            parts.push(Part {
                id: format!("{i}:{}", m.name),
                name: m.name.clone(),
                role: "part".into(),
                group: None,
                color: [1.0, 1.0, 1.0, 1.0],
                mesh: PartMesh {
                    positions: pos,
                    normals: col,
                    indices: m.indices.clone(),
                    lines,
                },
                faces: Vec::new(),
                edges: Vec::new(),
                vertices: Vec::new(),
                bbox: (lo, hi),
                visible,
                ghosted,
                file: None,
                line: None,
                end_line: None,
            });
        }
        let mut model = Model {
            parts,
            bbox: (Vec3::ZERO, Vec3::ZERO),
        };
        model.update_bbox();
        model
    }
}

/// The value under the pointer: part, the values of the vertex of the triangle hit, the point in the undeformed position.
#[derive(Debug, Clone)]
pub struct Probe {
    pub name: String,
    pub value: f64,
    pub point: [f32; 3],
    pub stress: Option<f64>,
    pub disp: Option<f64>,
    pub press: Option<f64>,
}

impl ResultLayer {
    /// The probe for a hit on result part `part` (index into `meshes`), triangle `tri`, at `point` (as shown).
    pub fn probe(&self, part: usize, tri: u32, point: Vec3) -> Option<Probe> {
        let m = self.meshes.get(part)?;
        let i = *m.indices.get(tri as usize * 3)? as usize;
        let mut p = point;
        let mut disp = None;
        if let Some(d) = &m.disp {
            let dv = Vec3::from(*d.get(i)?);
            p -= dv * self.scale as f32;
            disp = Some(f64::from(dv.length()));
        }
        Some(Probe {
            name: m.name.clone(),
            value: f64::from(*m.value.get(i)?),
            point: [
                (p.x * 100.0).round() / 100.0,
                (p.y * 100.0).round() / 100.0,
                (p.z * 100.0).round() / 100.0,
            ],
            stress: m.stress.as_ref().map(|s| f64::from(s[i])),
            disp,
            press: m.press.as_ref().map(|s| f64::from(s[i])),
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn view(bad_low: bool) -> View {
        View {
            title: "t".into(),
            quantity: "q".into(),
            unit: "mm".into(),
            bad_low,
            threshold: 1.2,
            range: [0.0, 3.6],
            ramp: false,
            neutral: None,
        }
    }

    #[test]
    fn a_value_below_the_limit_is_red_and_far_above_it_fades_to_grey() {
        let v = view(true);
        assert_eq!(result_color(0.0, &v), DEEP);
        let bad = result_color(1.0, &v);
        assert!(bad[0] > bad[1], "red-ish: {bad:?}");
        assert_eq!(result_color(3.6, &v), FAR);
        assert_eq!(result_color(1.2, &v), WARN, "right at the limit is yellow");
    }

    #[test]
    fn a_ramp_runs_from_grey_over_green_and_yellow_to_red() {
        let mut v = view(false);
        v.ramp = true;
        assert_eq!(result_color(0.0, &v), FAR);
        assert_eq!(result_color(3.6, &v), ERR);
        v.bad_low = true;
        assert_eq!(result_color(0.0, &v), ERR);
    }

    #[test]
    fn the_exaggeration_is_a_round_number() {
        assert_eq!(nice_scale(0.3), 1.0);
        assert_eq!(nice_scale(1.9), 1.0);
        assert_eq!(nice_scale(3.0), 2.0);
        assert_eq!(nice_scale(7.0), 5.0);
        assert_eq!(nice_scale(130.0), 100.0);
    }
}
