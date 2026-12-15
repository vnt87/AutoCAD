//! `.soma/model.glb` and `model.map.json` in parts (NATIVE-VIEWER.md section 1).
//!
//! The Python mesher (`python/soma/mesher.py::write_glb`) writes one node per part named after the
//! partId, with `extras.soma = {partId, role, group, faces, edges, vertices}`, a TRIANGLES primitive
//! (POSITION, NORMAL, u32 indices) and an optional LINES primitive (POSITION only, feature edges).
//! Colours are linear sRGB with the alpha in the fourth component. Units are mm, Z up.

use glam::Vec3;
use serde_json::Value;

/// One face (B-rep face) of a part; picking maps a triangle index to a face by `tri_start`/`tri_count`.
#[derive(Debug, Clone)]
pub struct FaceMeta {
    pub id: i64,
    pub surface: String,
    pub tri_start: u32,
    pub tri_count: u32,
    pub area: f64,
}

/// One edge (B-rep edge) of a part; picking maps a line segment index by `seg_start`/`seg_count`.
#[derive(Debug, Clone)]
pub struct EdgeMeta {
    pub id: i64,
    pub curve: String,
    pub length: f64,
    pub seg_start: u32,
    pub seg_count: u32,
}

/// The mesh data of one part, all in model space (mm, Z up).
#[derive(Debug, Clone, Default)]
pub struct PartMesh {
    pub positions: Vec<[f32; 3]>,
    pub normals: Vec<[f32; 3]>,
    /// Triangle indices into `positions` (three per triangle).
    pub indices: Vec<u32>,
    /// Feature edge segments: two positions per segment, LINES primitive.
    pub lines: Vec<[f32; 3]>,
}

#[derive(Debug, Clone)]
pub struct Part {
    /// The partId from the GLB node name (e.g. `0:Body`), the key every message uses.
    pub id: String,
    /// The display name from `model.map.json`, falling back to the id.
    pub name: String,
    pub role: String,
    pub group: Option<String>,
    /// baseColorFactor: linear sRGB 0..1, the alpha of `alphaMode: BLEND` parts.
    pub color: [f32; 4],
    pub mesh: PartMesh,
    pub faces: Vec<FaceMeta>,
    pub edges: Vec<EdgeMeta>,
    /// Exact vertex coordinates for measuring, in `shape.Vertices()` order.
    pub vertices: Vec<[f32; 3]>,
    pub bbox: (Vec3, Vec3),
    pub visible: bool,
    /// Shown see-through by the person (the tree's ghost toggle); picking only counts it when nothing solid is behind.
    pub ghosted: bool,
    /// Where the part is made in the code (`model.map.json`), for the selection card and "Show code".
    pub file: Option<String>,
    pub line: Option<u32>,
    pub end_line: Option<u32>,
}

#[derive(Debug, Clone)]
pub struct Model {
    pub parts: Vec<Part>,
    /// Bounding box of the visible parts (recomputed by `update_bbox`).
    pub bbox: (Vec3, Vec3),
}

/// A part fact of `model.map.json`.
#[derive(Debug, Clone, Default)]
pub struct MapPart {
    pub id: String,
    pub name: String,
    pub role: String,
    pub group: Option<String>,
    pub volume: Option<f64>,
}

fn num(v: Option<&Value>) -> f64 {
    v.and_then(Value::as_f64).unwrap_or(0.0)
}

/// Parse the GLB bytes. Errors are strings for the app's status line, not a crash.
pub fn load_glb(bytes: &[u8]) -> Result<Model, String> {
    let gltf = gltf::Gltf::from_slice(bytes).map_err(|e| format!("glb: {e}"))?;
    // The GLB binary payload; every accessor of our GLBs lives in this one buffer.
    let blob = gltf.blob.clone().unwrap_or_default();
    let data = |_| Some(blob.as_slice());
    let mut parts = Vec::new();
    for node in gltf.nodes() {
        let Some(mesh) = node.mesh() else { continue };
        let id = node.name().unwrap_or_default().to_string();
        let soma: Option<Value> = node
            .extras()
            .as_ref()
            .and_then(|raw| serde_json::from_str::<Value>(raw.get()).ok())
            .and_then(|v| v.get("soma").cloned());
        let mut pm = PartMesh::default();
        let mut color = [1.0f32, 0.6, 0.2, 1.0];
        for primitive in mesh.primitives() {
            let triangles = primitive.mode() == gltf::mesh::Mode::Triangles;
            if triangles {
                let mat = primitive
                    .material()
                    .pbr_metallic_roughness()
                    .base_color_factor();
                color = [mat[0], mat[1], mat[2], mat[3]];
            }
            if let Some(pos) = primitive.get(&gltf::Semantic::Positions) {
                let sink = if triangles {
                    &mut pm.positions
                } else {
                    &mut pm.lines
                };
                if let Some(iter) = gltf::accessor::Iter::<[f32; 3]>::new(pos, data) {
                    for p in iter {
                        sink.push(p);
                    }
                }
            }
            if let Some(nrm) = primitive.get(&gltf::Semantic::Normals) {
                if let Some(iter) = gltf::accessor::Iter::<[f32; 3]>::new(nrm, data) {
                    for n in iter {
                        pm.normals.push(n);
                    }
                }
            }
            if let Some(idx) = primitive.indices() {
                if idx.data_type() == gltf::accessor::DataType::U16 {
                    if let Some(iter) = gltf::accessor::Iter::<u16>::new(idx, data) {
                        for i in iter {
                            pm.indices.push(u32::from(i));
                        }
                    }
                } else if let Some(iter) = gltf::accessor::Iter::<u32>::new(idx, data) {
                    for i in iter {
                        pm.indices.push(i);
                    }
                }
            }
        }
        let mut faces = Vec::new();
        if let Some(list) = soma
            .as_ref()
            .and_then(|s| s.get("faces"))
            .and_then(Value::as_array)
        {
            for f in list {
                faces.push(FaceMeta {
                    id: num(f.get("id")) as i64,
                    surface: str_of(f.get("surface")),
                    tri_start: num(f.get("triStart")) as u32,
                    tri_count: num(f.get("triCount")) as u32,
                    area: num(f.get("area")),
                });
            }
        }
        let mut edges = Vec::new();
        if let Some(list) = soma
            .as_ref()
            .and_then(|s| s.get("edges"))
            .and_then(Value::as_array)
        {
            for e in list {
                edges.push(EdgeMeta {
                    id: num(e.get("id")) as i64,
                    curve: str_of(e.get("curve")),
                    length: num(e.get("length")),
                    seg_start: num(e.get("segStart")) as u32,
                    seg_count: num(e.get("segCount")) as u32,
                });
            }
        }
        let vertices = soma
            .as_ref()
            .and_then(|s| s.get("vertices"))
            .and_then(Value::as_array)
            .map(|list| {
                list.iter()
                    .filter_map(|v| {
                        let p = v.get("p")?.as_array()?;
                        Some([
                            p.first().and_then(Value::as_f64).unwrap_or(0.0) as f32,
                            p.get(1).and_then(Value::as_f64).unwrap_or(0.0) as f32,
                            p.get(2).and_then(Value::as_f64).unwrap_or(0.0) as f32,
                        ])
                    })
                    .collect()
            })
            .unwrap_or_default();
        let bbox = mesh_bbox(&pm);
        parts.push(Part {
            id: id.clone(),
            name: id,
            role: str_of(soma.as_ref().and_then(|s| s.get("role"))),
            group: soma
                .as_ref()
                .and_then(|s| s.get("group"))
                .and_then(Value::as_str)
                .map(String::from),
            color,
            mesh: pm,
            faces,
            edges,
            vertices,
            bbox,
            visible: true,
            ghosted: false,
            file: None,
            line: None,
            end_line: None,
        });
    }
    if parts.is_empty() {
        return Err("glb has no part nodes".into());
    }
    let mut model = Model {
        parts,
        bbox: (Vec3::ZERO, Vec3::ZERO),
    };
    model.update_bbox();
    Ok(model)
}

fn str_of(v: Option<&Value>) -> String {
    v.and_then(Value::as_str).unwrap_or_default().to_string()
}

fn mesh_bbox(mesh: &PartMesh) -> (Vec3, Vec3) {
    let mut min = Vec3::splat(f32::MAX);
    let mut max = Vec3::splat(f32::MIN);
    for p in mesh.positions.iter().chain(mesh.lines.iter()) {
        let v = Vec3::from(*p);
        min = min.min(v);
        max = max.max(v);
    }
    if min.x > max.x {
        (Vec3::ZERO, Vec3::ZERO)
    } else {
        (min, max)
    }
}

/// A box as a part with real face and edge facts (six planar faces of two triangles, twelve edges of one
/// segment), so picking and the selection card work on the demo the way they do on a built model.
pub fn box_part(index: usize, name: &str, centre: Vec3, size: Vec3, color: [f32; 4]) -> Part {
    let h = size * 0.5;
    let corners = [
        centre + Vec3::new(-h.x, -h.y, -h.z),
        centre + Vec3::new(h.x, -h.y, -h.z),
        centre + Vec3::new(h.x, h.y, -h.z),
        centre + Vec3::new(-h.x, h.y, -h.z),
        centre + Vec3::new(-h.x, -h.y, h.z),
        centre + Vec3::new(h.x, -h.y, h.z),
        centre + Vec3::new(h.x, h.y, h.z),
        centre + Vec3::new(-h.x, h.y, h.z),
    ];
    let face_dirs = [
        (Vec3::Z, [4, 5, 6, 7], size.x * size.y),
        (Vec3::NEG_Z, [0, 3, 2, 1], size.x * size.y),
        (Vec3::Y, [3, 2, 6, 7], size.x * size.z),
        (Vec3::NEG_Y, [0, 4, 5, 1], size.x * size.z),
        (Vec3::X, [1, 5, 6, 2], size.y * size.z),
        (Vec3::NEG_X, [0, 3, 7, 4], size.y * size.z),
    ];
    let mut positions = Vec::with_capacity(24);
    let mut normals = Vec::with_capacity(24);
    let mut indices = Vec::with_capacity(36);
    let mut faces = Vec::new();
    for (i, (normal, quad, area)) in face_dirs.iter().enumerate() {
        let base = positions.len() as u32;
        for &c in quad {
            positions.push(corners[c].to_array());
            normals.push(normal.to_array());
        }
        faces.push(FaceMeta {
            id: i as i64,
            surface: "plane".into(),
            tri_start: (indices.len() / 3) as u32,
            tri_count: 2,
            area: f64::from(*area),
        });
        indices.extend_from_slice(&[base, base + 1, base + 2, base, base + 2, base + 3]);
    }
    let edge_pairs = [
        (0, 1),
        (1, 2),
        (2, 3),
        (3, 0),
        (4, 5),
        (5, 6),
        (6, 7),
        (7, 4),
        (0, 4),
        (1, 5),
        (2, 6),
        (3, 7),
    ];
    let mut lines = Vec::with_capacity(24);
    let mut edges = Vec::new();
    for (i, (a, b)) in edge_pairs.iter().enumerate() {
        edges.push(EdgeMeta {
            id: i as i64,
            curve: "line".into(),
            length: f64::from((corners[*a] - corners[*b]).length()),
            seg_start: i as u32,
            seg_count: 1,
        });
        lines.push(corners[*a].to_array());
        lines.push(corners[*b].to_array());
    }
    Part {
        id: format!("{index}:{name}"),
        name: name.to_string(),
        role: "part".into(),
        group: None,
        color,
        mesh: PartMesh {
            positions,
            normals,
            indices,
            lines,
        },
        faces,
        edges,
        vertices: corners.iter().map(|c| c.to_array()).collect(),
        bbox: (centre - h, centre + h),
        visible: true,
        ghosted: false,
        file: None,
        line: None,
        end_line: None,
    }
}

/// What an empty project shows (the webview's `demo()`): a base, a column and a cap.
pub fn demo_model() -> Model {
    let lin = |c: u32| {
        let ch = |shift: u32| {
            let v = ((c >> shift) & 0xff) as f32 / 255.0;
            if v <= 0.04045 {
                v / 12.92
            } else {
                ((v + 0.055) / 1.055).powf(2.4)
            }
        };
        [ch(16), ch(8), ch(0), 1.0]
    };
    let mut m = Model {
        parts: vec![
            box_part(
                0,
                "base",
                Vec3::new(0.0, 0.0, 5.0),
                Vec3::new(40.0, 30.0, 10.0),
                lin(0xb8bcc4),
            ),
            box_part(
                1,
                "column",
                Vec3::new(0.0, 0.0, 20.0),
                Vec3::new(10.0, 10.0, 20.0),
                lin(0x9aa6c8),
            ),
            box_part(
                2,
                "cap",
                Vec3::new(0.0, 0.0, 32.0),
                Vec3::new(40.0, 30.0, 4.0),
                lin(0xc9a56a),
            ),
        ],
        bbox: (Vec3::ZERO, Vec3::ZERO),
    };
    m.update_bbox();
    m
}

impl Model {
    /// Recompute the bounding box of the visible parts (the whole model when none is visible).
    pub fn update_bbox(&mut self) {
        let any_visible = self.parts.iter().any(|p| p.visible);
        let mut min = Vec3::splat(f32::MAX);
        let mut max = Vec3::splat(f32::MIN);
        for p in &self.parts {
            if !p.visible && any_visible {
                continue;
            }
            min = min.min(p.bbox.0);
            max = max.max(p.bbox.1);
        }
        if min.x > max.x {
            min = Vec3::ZERO;
        }
        self.bbox = (min, max);
    }

    pub fn part(&self, id: &str) -> Option<&Part> {
        self.parts.iter().find(|p| p.id == id)
    }

    pub fn part_mut(&mut self, id: &str) -> Option<&mut Part> {
        self.parts.iter_mut().find(|p| p.id == id)
    }

    /// Apply the display names and groups from `model.map.json` (the GLB only carries partIds).
    pub fn apply_map(&mut self, map: &Value) {
        let Some(list) = map.get("parts").and_then(Value::as_array) else {
            return;
        };
        for p in list {
            let id = str_of(p.get("id"));
            if let Some(part) = self.part_mut(&id) {
                let name = str_of(p.get("name"));
                if !name.is_empty() {
                    part.name = name;
                }
                if let Some(g) = p.get("group").and_then(Value::as_str) {
                    part.group = Some(g.to_string());
                }
                let role = str_of(p.get("role"));
                if !role.is_empty() {
                    part.role = role;
                }
                part.file = p.get("file").and_then(Value::as_str).map(String::from);
                part.line = p.get("line").and_then(Value::as_u64).map(|n| n as u32);
                part.end_line = p.get("end_line").and_then(Value::as_u64).map(|n| n as u32);
            }
        }
    }

    /// Triangle and line segment counts of all parts (the webview's `stats()` keys `tris` and `segs`).
    pub fn counts(&self) -> (u64, u64) {
        let mut tris = 0u64;
        let mut segs = 0u64;
        for p in &self.parts {
            tris += (p.mesh.indices.len() / 3) as u64;
            segs += (p.mesh.lines.len() / 2) as u64;
        }
        (tris, segs)
    }
}

/// The part facts of a `model.map.json`, for the structure tree and measuring.
pub fn parse_map(bytes: &[u8]) -> Result<Vec<MapPart>, String> {
    let v: Value = serde_json::from_slice(bytes).map_err(|e| format!("map json: {e}"))?;
    let Some(list) = v.get("parts").and_then(Value::as_array) else {
        return Ok(Vec::new());
    };
    Ok(list
        .iter()
        .map(|p| MapPart {
            id: str_of(p.get("id")),
            name: str_of(p.get("name")),
            role: str_of(p.get("role")),
            group: p.get("group").and_then(Value::as_str).map(String::from),
            volume: p.get("volume").and_then(Value::as_f64),
        })
        .collect())
}

#[cfg(test)]
mod tests {
    use super::*;

    /// A minimal GLB the way `mesher.py::write_glb` writes one: root + one part node.
    fn sample_glb() -> Vec<u8> {
        let tri = [0.0f32, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0];
        let nrm = [0.0f32, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 0.0, 1.0];
        let idx: [u32; 3] = [0, 1, 2];
        let line = [0.0f32, 0.0, 0.0, 1.0, 0.0, 0.0];
        let mut blob = Vec::new();
        let mut view = |bytes: &[u8]| -> usize {
            while blob.len() % 4 != 0 {
                blob.push(0);
            }
            let off = blob.len();
            blob.extend_from_slice(bytes);
            off
        };
        let pos_off = view(bytemuck::cast_slice(&tri));
        let nrm_off = view(bytemuck::cast_slice(&nrm));
        let idx_off = view(bytemuck::cast_slice(&idx));
        let line_off = view(bytemuck::cast_slice(&line));
        let gltf = serde_json::json!({
            "asset": {"version": "2.0"},
            "scene": 0,
            "scenes": [{"nodes": [0]}],
            "nodes": [
                {"name": "soma-root", "children": [1]},
                {"name": "0:Body", "mesh": 0,
                 "extras": {"soma": {
                    "partId": "0:Body", "role": "body",
                    "faces": [{"id": 0, "surface": "PLANE", "triStart": 0, "triCount": 1, "area": 0.5}],
                    "edges": [{"id": 0, "curve": "LINE", "length": 1.0, "segStart": 0, "segCount": 1}],
                    "vertices": [{"id": 0, "p": [0.0, 0.0, 0.0]}]}}},
            ],
            "meshes": [{"name": "0:Body", "primitives": [
                {"mode": 4, "material": 1, "attributes": {"POSITION": 0, "NORMAL": 1}, "indices": 2},
                {"mode": 1, "material": 0, "attributes": {"POSITION": 3}}]}],
            "materials": [
                {"name": "edge", "pbrMetallicRoughness": {"baseColorFactor": [0.05, 0.05, 0.05, 1.0]}},
                {"name": "0:Body", "pbrMetallicRoughness": {"baseColorFactor": [0.9, 0.6, 0.2, 1.0]}}],
            "accessors": [
                {"bufferView": 0, "componentType": 5126, "count": 3, "type": "VEC3", "min": [0.0, 0.0, 0.0], "max": [1.0, 1.0, 1.0]},
                {"bufferView": 1, "componentType": 5126, "count": 3, "type": "VEC3"},
                {"bufferView": 2, "componentType": 5125, "count": 3, "type": "SCALAR"},
                {"bufferView": 3, "componentType": 5126, "count": 2, "type": "VEC3", "min": [0.0, 0.0, 0.0], "max": [1.0, 0.0, 0.0]}],
            "bufferViews": [
                {"buffer": 0, "byteOffset": pos_off, "byteLength": 36, "target": 34962},
                {"buffer": 0, "byteOffset": nrm_off, "byteLength": 36, "target": 34962},
                {"buffer": 0, "byteOffset": idx_off, "byteLength": 12, "target": 34963},
                {"buffer": 0, "byteOffset": line_off, "byteLength": 24, "target": 34962}],
            "buffers": [{"byteLength": blob.len()}]
        });
        let js = serde_json::to_vec(&gltf).unwrap();
        let js_pad = js.len() + (4 - js.len() % 4) % 4;
        let mut out = Vec::new();
        // header: magic "glTF", version 2, total length (patched at the end)
        out.extend_from_slice(b"glTF");
        out.extend_from_slice(&2u32.to_le_bytes());
        out.extend_from_slice(&0u32.to_le_bytes());
        out.extend_from_slice(&(js_pad as u32).to_le_bytes());
        out.extend_from_slice(&0x4E4F534Au32.to_le_bytes());
        out.extend_from_slice(&js);
        out.extend(std::iter::repeat(b' ').take(js_pad - js.len()));
        while out.len() % 4 != 0 {
            out.push(0);
        }
        out.extend_from_slice(&(blob.len() as u32).to_le_bytes());
        out.extend_from_slice(&0x004E4942u32.to_le_bytes());
        out.extend_from_slice(&blob);
        let total = out.len() as u32;
        out[8..12].copy_from_slice(&total.to_le_bytes());
        out
    }

    #[test]
    fn loads_a_part_with_faces_edges_and_colour() {
        let bytes = sample_glb();
        let model = load_glb(&bytes).expect("sample glb loads");
        assert_eq!(model.parts.len(), 1);
        let p = &model.parts[0];
        assert_eq!(p.id, "0:Body");
        assert_eq!(p.role, "body");
        assert_eq!(p.mesh.positions.len(), 3);
        assert_eq!(p.mesh.normals.len(), 3);
        assert_eq!(p.mesh.indices, vec![0, 1, 2]);
        assert_eq!(p.mesh.lines.len(), 2);
        assert_eq!(p.faces.len(), 1);
        assert_eq!(p.faces[0].surface, "PLANE");
        assert_eq!(p.edges.len(), 1);
        assert_eq!(p.vertices.len(), 1);
        assert!((p.color[0] - 0.9).abs() < 1e-3);
        assert_eq!(model.counts(), (1, 1));
        assert!((p.bbox.1.x - 1.0).abs() < 1e-4);
    }

    #[test]
    fn map_json_sets_display_names() {
        let bytes = sample_glb();
        let mut model = load_glb(&bytes).unwrap();
        let map = serde_json::json!({"version": 1, "parts": [{"id": "0:Body", "name": "Bracket", "role": "body"}]});
        model.apply_map(&map);
        assert_eq!(model.parts[0].name, "Bracket");
        let parsed = parse_map(serde_json::to_vec(&map).unwrap().as_slice()).unwrap();
        assert_eq!(parsed[0].name, "Bracket");
        assert!(parse_map(b"not json").is_err());
    }

    #[test]
    fn visibility_changes_the_model_bbox() {
        let bytes = sample_glb();
        let mut model = load_glb(&bytes).unwrap();
        let full = model.bbox;
        model.parts[0].visible = false;
        model.update_bbox();
        // With nothing visible the box stays the union of all parts, so Fit keeps its frame.
        assert_eq!(model.bbox, full);
    }
}
