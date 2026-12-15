//! Probing for the measure tool (NATIVE-VIEWER.md Phase 3.3, `viewer.ts` `probe`): the vertex, edge or face under a screen
//! point, in that order. Vertices win within `VERTEX_PX` pixels, edges within `EDGE_PX`, else the face. Hidden parts, parts
//! cut away by the section and points behind a surface do not count; ghosted parts count only when nothing solid is there.
//!
//! Not ported: the contour of a section (a click near the rim picks the face that was cut) and the "section face itself
//! cannot be measured" note. A click on the cap measures what lies behind it instead.

use crate::Scene;
use crate::pick::clipped;
use glam::Vec3;

/// Snap radius for edges and vertices in pixels (a vertex a bit larger, or the edge would always win).
pub const EDGE_PX: f32 = 7.0;
pub const VERTEX_PX: f32 = 9.0;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ProbeKind {
    Face,
    Edge,
    Vertex,
}

impl ProbeKind {
    pub fn name(self) -> &'static str {
        match self {
            Self::Face => "face",
            Self::Edge => "edge",
            Self::Vertex => "vertex",
        }
    }
}

/// What a probe found (`ProbeHit` of the page).
#[derive(Debug, Clone, PartialEq)]
pub struct Probe {
    /// Index into `model.parts`.
    pub part: usize,
    pub kind: ProbeKind,
    /// The B-rep id of the face, edge or vertex (a vertex's id is its index in `Part::vertices`).
    pub id: i64,
    /// Surface or curve type from the mesher (PLANE, CYLINDER, LINE, CIRCLE ...), VERTEX for a vertex.
    pub kind_type: String,
    /// Area or length the mesher computed, to check the exact geometry against; `None` for a vertex.
    pub size: Option<f64>,
    /// The hit on the part in the assembled position (what the service gets).
    pub point: Vec3,
    /// The hit as drawn (explode offset applied), what overlays use.
    pub world: Vec3,
}

impl Scene {
    /// The vertex, edge or face under pixel `(x, y)` of a `w` x `h` viewport.
    pub fn probe(&mut self, x: f32, y: f32, w: f32, h: f32) -> Option<Probe> {
        self.ensure_bvh();
        self.probe_in(x, y, w, h, false)
            .or_else(|| self.probe_in(x, y, w, h, true))
    }

    fn screen(&self, p: Vec3, w: f32, h: f32) -> Option<(f32, f32)> {
        self.camera
            .project(p, w, h)
            .map(|(sx, sy, _)| (sx * w, sy * h))
    }

    /// Is the world point behind a surface of the same set of parts? A tolerance for the meshing, or a face would hide its
    /// own edges.
    fn occluded(&self, world: Vec3, w: f32, h: f32, ghosts: bool) -> bool {
        let Some((sx, sy)) = self.screen(world, w, h) else {
            return true;
        };
        let (o, d) = self.camera.ray(sx, sy, w, h);
        let dist = (world - o).dot(d);
        let offsets = self.explode_offsets();
        self.pick_among(o, d, &offsets, ghosts)
            .is_some_and(|hit| hit.distance < dist - (dist * 0.002).max(0.5))
    }

    fn probe_in(&mut self, x: f32, y: f32, w: f32, h: f32, ghosts: bool) -> Option<Probe> {
        let offsets = self.explode_offsets();
        let bbox = self.model.bbox;
        let edges_on = self.display.edges;
        // vertices
        let mut cands: Vec<(f32, usize, usize, Vec3)> = Vec::new();
        if edges_on {
            for (pi, part) in self.model.parts.iter().enumerate() {
                if !part.visible || part.ghosted != ghosts {
                    continue;
                }
                let off = offsets.get(pi).copied().unwrap_or_default();
                for (vi, v) in part.vertices.iter().enumerate() {
                    let world = Vec3::from(*v) + off;
                    if clipped(&self.section, bbox, world) {
                        continue;
                    }
                    let Some((sx, sy)) = self.screen(world, w, h) else {
                        continue;
                    };
                    let d = ((sx - x).powi(2) + (sy - y).powi(2)).sqrt();
                    if d <= VERTEX_PX {
                        cands.push((d, pi, vi, world));
                    }
                }
            }
        }
        cands.sort_by(|a, b| a.0.total_cmp(&b.0));
        for &(_, pi, vi, world) in cands.iter().take(8) {
            if self.occluded(world, w, h, ghosts) {
                continue;
            }
            let off = offsets.get(pi).copied().unwrap_or_default();
            return Some(Probe {
                part: pi,
                kind: ProbeKind::Vertex,
                id: vi as i64,
                kind_type: "VERTEX".into(),
                size: None,
                point: world - off,
                world,
            });
        }
        // edges
        let mut cands: Vec<(f32, usize, usize, Vec3)> = Vec::new();
        if edges_on {
            for (pi, part) in self.model.parts.iter().enumerate() {
                if !part.visible || part.ghosted != ghosts || part.edges.is_empty() {
                    continue;
                }
                let off = offsets.get(pi).copied().unwrap_or_default();
                for (si, seg) in part.mesh.lines.chunks_exact(2).enumerate() {
                    let (a, b) = (Vec3::from(seg[0]) + off, Vec3::from(seg[1]) + off);
                    let (Some((ax, ay)), Some((bx, by))) =
                        (self.screen(a, w, h), self.screen(b, w, h))
                    else {
                        continue;
                    };
                    let (dx, dy) = (bx - ax, by - ay);
                    let len = dx * dx + dy * dy;
                    let t = if len > 0.0 {
                        (((x - ax) * dx + (y - ay) * dy) / len).clamp(0.0, 1.0)
                    } else {
                        0.0
                    };
                    let d = ((x - ax - t * dx).powi(2) + (y - ay - t * dy).powi(2)).sqrt();
                    if d <= EDGE_PX {
                        cands.push((d, pi, si, a.lerp(b, t)));
                    }
                }
            }
        }
        cands.sort_by(|a, b| a.0.total_cmp(&b.0));
        for &(_, pi, si, world) in cands.iter().take(8) {
            if clipped(&self.section, bbox, world) || self.occluded(world, w, h, ghosts) {
                continue;
            }
            let part = &self.model.parts[pi];
            let Some(edge) = part
                .edges
                .iter()
                .find(|e| (si as u32) >= e.seg_start && (si as u32) < e.seg_start + e.seg_count)
            else {
                continue;
            };
            let off = offsets.get(pi).copied().unwrap_or_default();
            return Some(Probe {
                part: pi,
                kind: ProbeKind::Edge,
                id: edge.id,
                kind_type: edge.curve.clone(),
                size: Some(edge.length),
                point: world - off,
                world,
            });
        }
        // face
        let (o, d) = self.camera.ray(x, y, w, h);
        let hit = self.pick_among(o, d, &offsets, ghosts)?;
        let part = &self.model.parts[hit.part];
        let face = &part.faces[hit.face?];
        Some(Probe {
            part: hit.part,
            kind: ProbeKind::Face,
            id: face.id,
            kind_type: face.surface.clone(),
            size: Some(face.area),
            point: hit.point,
            world: hit.world,
        })
    }

    /// The overlay (triangles of the face) of a face entity, for the hover and the measure marks.
    pub fn face_triangles(&self, part: usize, face_id: i64) -> Option<(u32, u32)> {
        let f = self
            .model
            .parts
            .get(part)?
            .faces
            .iter()
            .find(|f| f.id == face_id)?;
        (f.tri_count > 0).then_some((f.tri_start, f.tri_count))
    }

    /// The drawn segments (pairs of points, explode offset applied) of an edge entity.
    pub fn edge_segments(&self, part: usize, edge_id: i64) -> Vec<Vec3> {
        let offsets = self.explode_offsets();
        let off = offsets.get(part).copied().unwrap_or_default();
        let Some(p) = self.model.parts.get(part) else {
            return Vec::new();
        };
        let Some(e) = p.edges.iter().find(|e| e.id == edge_id) else {
            return Vec::new();
        };
        let (a, n) = (e.seg_start as usize, e.seg_count as usize);
        p.mesh
            .lines
            .get(a * 2..(a + n) * 2)
            .map(|s| s.iter().map(|v| Vec3::from(*v) + off).collect())
            .unwrap_or_default()
    }

    /// Where a vertex entity is drawn.
    pub fn vertex_world(&self, part: usize, vertex_id: i64) -> Option<Vec3> {
        let offsets = self.explode_offsets();
        let off = offsets.get(part).copied().unwrap_or_default();
        let v = self
            .model
            .parts
            .get(part)?
            .vertices
            .get(vertex_id as usize)?;
        Some(Vec3::from(*v) + off)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::demo_model;

    fn scene() -> Scene {
        let mut s = Scene::from_model(demo_model()).expect("scene");
        s.fit(400.0, 300.0);
        s
    }

    #[test]
    fn a_click_on_a_corner_finds_the_vertex_and_one_on_a_flat_area_the_face() {
        let mut s = scene();
        // some corner of the demo model is in plain view: clicking next to it finds the vertex (the hidden ones do not)
        let mut found = 0;
        let corners: Vec<(usize, Vec3)> = s
            .model
            .parts
            .iter()
            .enumerate()
            .flat_map(|(i, p)| p.vertices.iter().map(move |v| (i, Vec3::from(*v))))
            .collect();
        for (pi, v) in corners {
            let Some((sx, sy)) = s.screen(v, 400.0, 300.0) else {
                continue;
            };
            if let Some(hit) = s.probe(sx + 2.0, sy + 1.0, 400.0, 300.0) {
                if hit.kind == ProbeKind::Vertex
                    && hit.part == pi
                    && (hit.point - v).length() < 1e-3
                {
                    found += 1;
                }
            }
        }
        assert!(found >= 4, "visible corners are found: {found}");
        // somewhere on a flat area (not near a corner or edge) the face is found
        let mut faces = 0;
        for gy in 0..15 {
            for gx in 0..20 {
                let hit = s.probe(
                    gx as f32 * 20.0 + 10.0,
                    gy as f32 * 20.0 + 10.0,
                    400.0,
                    300.0,
                );
                if let Some(hit) = hit.filter(|h| h.kind == ProbeKind::Face) {
                    assert!(hit.size.is_some());
                    faces += 1;
                }
            }
        }
        assert!(faces > 20, "faces are found over the shapes: {faces}");
        // nothing in a corner of the view
        assert!(s.probe(2.0, 2.0, 400.0, 300.0).is_none());
    }

    #[test]
    fn edges_off_means_no_vertices_or_edges() {
        let mut s = scene();
        s.display.edges = false;
        let v = Vec3::from(s.model.parts[0].vertices[0]);
        let (sx, sy) = s.screen(v, 400.0, 300.0).expect("on screen");
        let hit = s.probe(sx, sy, 400.0, 300.0).expect("a hit");
        assert_eq!(hit.kind, ProbeKind::Face, "{hit:?}");
    }
}
