//! Picking (NATIVE-VIEWER.md Phase 2): a bounding volume hierarchy per part over its triangles, and the ray tests the
//! viewport needs. The webview picks with three.js' raycaster (`viewer.ts::pickAt`); the rules here are the same: what
//! the section cuts away does not count, parts the person ghosted only count when nothing solid lies behind them, and a
//! click maps to a face of the B-rep through the part's `faces` table.

use crate::model::{Model, Part};
use crate::{Scene, section::SectionState};
use glam::Vec3;

/// A node of the tree: a leaf holds `count` triangles from `first` of the order table, an inner node has its left child
/// right behind it and its right child at `right`.
#[derive(Debug, Clone, Copy)]
struct Node {
    min: Vec3,
    max: Vec3,
    first: u32,
    count: u32,
    right: u32,
}

const LEAF: usize = 4;

/// The triangles of one part in a BVH (median split on the longest axis of the centroids).
#[derive(Debug, Clone, Default)]
pub struct Bvh {
    nodes: Vec<Node>,
    order: Vec<u32>,
}

fn tri_points(part: &Part, tri: u32) -> [Vec3; 3] {
    let i = tri as usize * 3;
    let idx = &part.mesh.indices;
    let p = &part.mesh.positions;
    [
        Vec3::from(p[idx[i] as usize]),
        Vec3::from(p[idx[i + 1] as usize]),
        Vec3::from(p[idx[i + 2] as usize]),
    ]
}

impl Bvh {
    pub fn build(part: &Part) -> Self {
        let n = part.mesh.indices.len() / 3;
        let mut order: Vec<u32> = (0..n as u32).collect();
        let mut bounds = Vec::with_capacity(n);
        let mut centroid = Vec::with_capacity(n);
        for t in 0..n as u32 {
            let [a, b, c] = tri_points(part, t);
            bounds.push((a.min(b).min(c), a.max(b).max(c)));
            centroid.push((a + b + c) / 3.0);
        }
        let mut nodes: Vec<Node> = Vec::with_capacity(n / 2 + 1);
        if n == 0 {
            return Self { nodes, order };
        }
        // (node index, range start, range end), depth first so the left child follows its parent
        let mut stack = vec![(usize::MAX, 0usize, n, false)];
        while let Some((parent, lo, hi, is_right)) = stack.pop() {
            let me = nodes.len();
            if parent != usize::MAX && is_right {
                nodes[parent].right = me as u32;
            }
            let mut min = Vec3::splat(f32::MAX);
            let mut max = Vec3::splat(f32::MIN);
            let mut cmin = Vec3::splat(f32::MAX);
            let mut cmax = Vec3::splat(f32::MIN);
            for &t in &order[lo..hi] {
                let (a, b) = bounds[t as usize];
                min = min.min(a);
                max = max.max(b);
                let c = centroid[t as usize];
                cmin = cmin.min(c);
                cmax = cmax.max(c);
            }
            if hi - lo <= LEAF || (cmax - cmin).max_element() <= 1e-9 {
                nodes.push(Node {
                    min,
                    max,
                    first: lo as u32,
                    count: (hi - lo) as u32,
                    right: 0,
                });
                continue;
            }
            let e = cmax - cmin;
            let axis = if e.x >= e.y && e.x >= e.z {
                0
            } else if e.y >= e.z {
                1
            } else {
                2
            };
            let mid = (lo + hi) / 2;
            order[lo..hi].select_nth_unstable_by(mid - lo, |a, b| {
                centroid[*a as usize][axis].total_cmp(&centroid[*b as usize][axis])
            });
            nodes.push(Node {
                min,
                max,
                first: 0,
                count: 0,
                right: 0,
            });
            // right first on the stack, so the left child is popped (and numbered) next
            stack.push((me, mid, hi, true));
            stack.push((me, lo, mid, false));
        }
        Self { nodes, order }
    }

    /// The nearest triangle the ray hits that `accept(t, tri)` lets through, with its distance along the ray.
    pub fn raycast(
        &self,
        part: &Part,
        origin: Vec3,
        dir: Vec3,
        tmax: f32,
        accept: &mut dyn FnMut(f32, u32) -> bool,
    ) -> Option<(f32, u32)> {
        if self.nodes.is_empty() {
            return None;
        }
        let inv = Vec3::new(1.0 / dir.x, 1.0 / dir.y, 1.0 / dir.z);
        let mut best: Option<(f32, u32)> = None;
        let mut limit = tmax;
        let mut stack = vec![0usize];
        while let Some(n) = stack.pop() {
            let node = &self.nodes[n];
            if !slab(node.min, node.max, origin, inv, limit) {
                continue;
            }
            if node.count > 0 {
                for k in node.first..node.first + node.count {
                    let tri = self.order[k as usize];
                    let [a, b, c] = tri_points(part, tri);
                    if let Some(t) = ray_triangle(origin, dir, a, b, c) {
                        if t < limit && accept(t, tri) {
                            limit = t;
                            best = Some((t, tri));
                        }
                    }
                }
            } else {
                stack.push(node.right as usize);
                stack.push(n + 1);
            }
        }
        best
    }
}

/// Ray against a box (slab test) within `0..tmax`.
fn slab(min: Vec3, max: Vec3, o: Vec3, inv: Vec3, tmax: f32) -> bool {
    let t1 = (min - o) * inv;
    let t2 = (max - o) * inv;
    let tn = t1.min(t2).max_element();
    let tf = t1.max(t2).min_element();
    tf >= tn.max(0.0) && tn <= tmax
}

/// Möller-Trumbore, both sides (CAD parts are double sided).
fn ray_triangle(o: Vec3, d: Vec3, a: Vec3, b: Vec3, c: Vec3) -> Option<f32> {
    let e1 = b - a;
    let e2 = c - a;
    let p = d.cross(e2);
    let det = e1.dot(p);
    if det.abs() < 1e-12 {
        return None;
    }
    let inv = 1.0 / det;
    let s = o - a;
    let u = s.dot(p) * inv;
    if !(0.0..=1.0).contains(&u) {
        return None;
    }
    let q = s.cross(e1);
    let v = d.dot(q) * inv;
    if v < 0.0 || u + v > 1.0 {
        return None;
    }
    let t = e2.dot(q) * inv;
    (t > 1e-5).then_some(t)
}

/// What a click found (`viewer.ts` `PickResult`).
#[derive(Debug, Clone, PartialEq)]
pub struct Pick {
    /// Index into `model.parts`.
    pub part: usize,
    pub tri: u32,
    /// Index into `Part::faces`, `None` for a part without a face table.
    pub face: Option<usize>,
    /// The hit in the assembled position (the explode offset taken off), what the agent is told.
    pub point: Vec3,
    /// The hit as drawn (with the explode offset), what overlays use.
    pub world: Vec3,
    pub distance: f32,
}

/// The face a triangle belongs to (the faces are sorted by `tri_start`).
pub fn face_of_triangle(part: &Part, tri: u32) -> Option<usize> {
    let faces = &part.faces;
    let k = faces.partition_point(|f| f.tri_start <= tri);
    // faces without triangles are skipped, like the webview
    (0..k)
        .rev()
        .find(|&i| tri < faces[i].tri_start + faces[i].tri_count)
}

/// Is the point on the cut-away side of the section plane?
pub fn clipped(section: &SectionState, bbox: (Vec3, Vec3), p: Vec3) -> bool {
    if !section.enabled {
        return false;
    }
    let (n, d) = section.plane(bbox);
    n.dot(p) - d < 0.0
}

impl Scene {
    /// Builds the BVH of every part that has none yet (a load drops them all).
    pub fn ensure_bvh(&mut self) {
        if self.bvh.len() != self.model.parts.len() {
            self.bvh = self.model.parts.iter().map(Bvh::build).collect();
        }
    }

    /// Nearest hit of a world ray: solid parts first, ghosted ones only when nothing solid is behind them.
    pub fn pick_ray(&mut self, origin: Vec3, dir: Vec3) -> Option<Pick> {
        self.ensure_bvh();
        let offsets = self.explode_offsets();
        let any_solid_hit = self.pick_among(origin, dir, &offsets, false);
        any_solid_hit.or_else(|| self.pick_among(origin, dir, &offsets, true))
    }

    pub(crate) fn pick_among(
        &self,
        origin: Vec3,
        dir: Vec3,
        offsets: &[Vec3],
        ghosts: bool,
    ) -> Option<Pick> {
        let mut best: Option<Pick> = None;
        for (i, part) in self.model.parts.iter().enumerate() {
            if !part.visible || part.ghosted != ghosts {
                continue;
            }
            let off = offsets.get(i).copied().unwrap_or_default();
            let tmax = best.as_ref().map_or(f32::MAX, |b| b.distance);
            let model_bbox = self.model.bbox;
            let section = &self.section;
            let mut accept = |t: f32, _tri: u32| !clipped(section, model_bbox, origin + dir * t);
            let Some((t, tri)) = self.bvh[i].raycast(part, origin - off, dir, tmax, &mut accept)
            else {
                continue;
            };
            let world = origin + dir * t;
            best = Some(Pick {
                part: i,
                tri,
                face: face_of_triangle(part, tri),
                point: world - off,
                world,
                distance: t,
            });
        }
        best
    }

    /// A click at pixel `(x, y)` of a `w` x `h` viewport.
    pub fn pick_at(&mut self, x: f32, y: f32, w: f32, h: f32) -> Option<Pick> {
        let (o, d) = self.camera.ray(x, y, w, h);
        self.pick_ray(o, d)
    }

    /// The parts whose box (as drawn) lies in the pixel rectangle, for the Alt-drag selection.
    pub fn parts_in_rect(&self, min: (f32, f32), max: (f32, f32), w: f32, h: f32) -> Vec<usize> {
        let offsets = self.explode_offsets();
        let mut out = Vec::new();
        for (i, part) in self.model.parts.iter().enumerate() {
            if !part.visible {
                continue;
            }
            let off = offsets.get(i).copied().unwrap_or_default();
            let (lo, hi) = (part.bbox.0 + off, part.bbox.1 + off);
            let mut sx = (f32::MAX, f32::MIN);
            let mut sy = (f32::MAX, f32::MIN);
            let mut any = false;
            for k in 0..8 {
                let c = Vec3::new(
                    if k & 1 == 0 { lo.x } else { hi.x },
                    if k & 2 == 0 { lo.y } else { hi.y },
                    if k & 4 == 0 { lo.z } else { hi.z },
                );
                if let Some((x, y, _)) = self.camera.project(c, w, h) {
                    any = true;
                    sx = (sx.0.min(x * w), sx.1.max(x * w));
                    sy = (sy.0.min(y * h), sy.1.max(y * h));
                }
            }
            // the box on screen overlaps the rectangle: the webview's box select takes what the frame touches
            if any && sx.1 >= min.0 && sx.0 <= max.0 && sy.1 >= min.1 && sy.0 <= max.1 {
                out.push(i);
            }
        }
        out
    }
}

/// The parts' triangle count, for tests and the stats.
pub fn triangles(model: &Model) -> usize {
    model.parts.iter().map(|p| p.mesh.indices.len() / 3).sum()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{box_part, demo_model};

    #[test]
    fn a_ray_down_the_middle_hits_the_top_of_the_box() {
        let part = box_part(0, "b", Vec3::ZERO, Vec3::splat(10.0), [1.0; 4]);
        let bvh = Bvh::build(&part);
        let hit = bvh
            .raycast(
                &part,
                Vec3::new(1.0, 2.0, 50.0),
                Vec3::NEG_Z,
                f32::MAX,
                &mut |_, _| true,
            )
            .expect("hit");
        assert!((hit.0 - 45.0).abs() < 1e-3, "{hit:?}");
        // the hit triangle belongs to the top face (the faces table puts the +Z face first)
        let face = face_of_triangle(&part, hit.1).expect("a face");
        assert_eq!(face, 0);
        assert!(part.faces[face].area > 99.0);
    }

    #[test]
    fn a_ray_beside_the_box_hits_nothing() {
        let part = box_part(0, "b", Vec3::ZERO, Vec3::splat(10.0), [1.0; 4]);
        let bvh = Bvh::build(&part);
        assert!(
            bvh.raycast(
                &part,
                Vec3::new(30.0, 0.0, 50.0),
                Vec3::NEG_Z,
                f32::MAX,
                &mut |_, _| true
            )
            .is_none()
        );
    }

    #[test]
    fn the_bvh_agrees_with_a_brute_force_search_on_many_triangles() {
        // a fan of small triangles on a grid, rays from random-ish origins
        let mut part = box_part(0, "grid", Vec3::ZERO, Vec3::splat(1.0), [1.0; 4]);
        part.mesh.positions.clear();
        part.mesh.normals.clear();
        part.mesh.indices.clear();
        for y in 0..40 {
            for x in 0..40 {
                let base = part.mesh.positions.len() as u32;
                let (fx, fy) = (x as f32, y as f32);
                let z = ((fx * 0.3).sin() + (fy * 0.2).cos()) * 2.0;
                part.mesh.positions.push([fx, fy, z]);
                part.mesh.positions.push([fx + 1.0, fy, z + 0.2]);
                part.mesh.positions.push([fx, fy + 1.0, z - 0.2]);
                for _ in 0..3 {
                    part.mesh.normals.push([0.0, 0.0, 1.0]);
                }
                part.mesh
                    .indices
                    .extend_from_slice(&[base, base + 1, base + 2]);
            }
        }
        let bvh = Bvh::build(&part);
        for k in 0..200 {
            let o = Vec3::new((k % 37) as f32 + 0.3, (k % 23) as f32 + 0.4, 20.0);
            let d = Vec3::new(
                ((k % 5) as f32 - 2.0) * 0.02,
                ((k % 3) as f32 - 1.0) * 0.02,
                -1.0,
            )
            .normalize();
            let fast = bvh
                .raycast(&part, o, d, f32::MAX, &mut |_, _| true)
                .map(|h| h.0);
            let mut brute: Option<f32> = None;
            for t in 0..(part.mesh.indices.len() / 3) as u32 {
                let [a, b, c] = tri_points(&part, t);
                if let Some(h) = ray_triangle(o, d, a, b, c) {
                    brute = Some(brute.map_or(h, |x: f32| x.min(h)));
                }
            }
            assert_eq!(fast.is_some(), brute.is_some(), "ray {k}");
            if let (Some(a), Some(b)) = (fast, brute) {
                assert!((a - b).abs() < 1e-3, "ray {k}: {a} vs {b}");
            }
        }
    }

    #[test]
    fn a_click_picks_the_part_in_front_and_honours_the_section_and_hidden_parts() {
        let mut scene = match Scene::from_model(demo_model()) {
            Ok(s) => s,
            Err(_) => return, // no adapter on this machine: the pure parts above still ran
        };
        scene.fit(800.0, 600.0);
        scene.camera.set_view("top");
        scene.fit(800.0, 600.0);
        let top = scene
            .pick_at(400.0, 300.0, 800.0, 600.0)
            .expect("something is under the middle");
        assert_eq!(
            scene.model.parts[top.part].name, "cap",
            "the cap lies on top"
        );
        // hide the cap: the column behind it is the next thing
        scene.model.parts[top.part].visible = false;
        let next = scene
            .pick_at(400.0, 300.0, 800.0, 600.0)
            .expect("the column");
        assert_eq!(scene.model.parts[next.part].name, "column");
        // a section that keeps only the lower part of the base: cap and column no longer count
        scene.model.parts[top.part].visible = true;
        scene.section.enabled = true;
        scene.section.axis = 2;
        scene.section.offset = 0.2;
        scene.section.flip = true; // keeps what lies below the plane, so the cap and the column are cut away
        let cut = scene.pick_at(400.0, 300.0, 800.0, 600.0);
        assert!(
            cut.as_ref()
                .is_some_and(|p| scene.model.parts[p.part].name == "base"),
            "{cut:?}"
        );
    }
}
