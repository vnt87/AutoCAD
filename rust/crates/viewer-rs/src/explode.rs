//! Explode (NATIVE-VIEWER.md Phase 3.2): the geometry of an exploded view, a simplified port of `explodetool.ts`.
//!
//! The webview's tool analyses how the parts come apart (ray tests for what blocks what, a disassembly order with
//! sub-assemblies, forced steps). **This port does not**: it pulls the parts apart along one axis, chosen like the page's
//! `autoAxis` (the direction along which parts lie on top of each other), keeping the slider's meaning (0 assembled, 0.5
//! the parts clear each other with a gap, 1 the gap is three times as large). What is missing is listed in
//! `NATIVE-VIEWER-LOG.md`: step-by-step playback, sub-assemblies and parts that go off in slanted directions.

use crate::model::Model;
use glam::Vec3;

/// The gap between parts at the slider's middle, as a share of the model's diagonal (`GAP` in explodetool.ts).
pub const GAP: f32 = 0.05;
/// How much larger the gap is at the end of the slider (`FAR`).
pub const FAR: f32 = 3.0;
/// Where the slider stands when the tool opens (`OPEN_AMOUNT`).
pub const OPEN_AMOUNT: f32 = 0.5;

/// The axis the parts are pulled apart along: where parts lie on top of each other (their boxes touch there and their
/// footprints overlap), weighted by the area; Z, up in CAD, when nothing decides (`autoAxis`).
pub fn auto_axis(model: &Model) -> usize {
    let own: Vec<usize> = (0..model.parts.len())
        .filter(|&i| model.parts[i].role != "reference" && model.parts[i].visible)
        .collect();
    if own.len() < 2 {
        return 2;
    }
    let diag = (model.bbox.1 - model.bbox.0).length().max(1e-6);
    let tol = diag * 1e-3;
    let mut touch = [0.0f32; 3];
    for (a, &i) in own.iter().enumerate() {
        for &j in &own[a + 1..] {
            let (p, q) = (&model.parts[i].bbox, &model.parts[j].bbox);
            for k in 0..3 {
                let (u, v) = ((k + 1) % 3, (k + 2) % 3);
                let ou = overlap(p.0[u], p.1[u], q.0[u], q.1[u]);
                let ov = overlap(p.0[v], p.1[v], q.0[v], q.1[v]);
                if ou <= tol || ov <= tol {
                    continue;
                }
                if (p.1[k] - q.0[k]).abs() <= tol || (q.1[k] - p.0[k]).abs() <= tol {
                    touch[k] += ou * ov;
                }
            }
        }
    }
    // a tie goes to Z, then X (the page's order)
    let mut best: Option<usize> = None;
    for k in [2usize, 0, 1] {
        if touch[k] > 0.0 && best.is_none_or(|b| touch[k] > touch[b]) {
            best = Some(k);
        }
    }
    best.unwrap_or(2)
}

fn overlap(a0: f32, a1: f32, b0: f32, b1: f32) -> f32 {
    a1.min(b1) - a0.max(b0)
}

fn volume(b: &(Vec3, Vec3)) -> f32 {
    let d = b.1 - b.0;
    d.x * d.y * d.z
}

/// The translation of every part when the parts clear each other with `gap` (mm) along the axis.
/// The biggest part stays; the others move away from it, nearest first, each past what lies in its way (footprints that
/// overlap in the other two directions). Reference parts and hidden parts stay where they are.
pub fn layout(model: &Model, axis: usize, gap: f32) -> Vec<Vec3> {
    let mut out = vec![Vec3::ZERO; model.parts.len()];
    let own: Vec<usize> = (0..model.parts.len())
        .filter(|&i| model.parts[i].role != "reference" && model.parts[i].visible)
        .collect();
    // the biggest part; the first one wins a tie
    let mut anchor: Option<usize> = None;
    for &i in &own {
        if anchor.is_none_or(|a| volume(&model.parts[i].bbox) > volume(&model.parts[a].bbox)) {
            anchor = Some(i);
        }
    }
    let Some(anchor) = anchor else {
        return out;
    };
    let (u, v) = ((axis + 1) % 3, (axis + 2) % 3);
    let footprints_meet = |a: usize, b: usize| {
        let (p, q) = (&model.parts[a].bbox, &model.parts[b].bbox);
        overlap(p.0[u], p.1[u], q.0[u], q.1[u]) > 1e-4
            && overlap(p.0[v], p.1[v], q.0[v], q.1[v]) > 1e-4
    };
    let centre = |i: usize| (model.parts[i].bbox.0[axis] + model.parts[i].bbox.1[axis]) * 0.5;
    let anchor_c = centre(anchor);
    for sign in [1.0f32, -1.0] {
        // the parts on this side of the anchor, nearest first
        let mut side: Vec<usize> = own
            .iter()
            .copied()
            .filter(|&i| {
                i != anchor
                    && (centre(i) - anchor_c) * sign >= 0.0
                    && (sign > 0.0 || centre(i) < anchor_c)
            })
            .collect();
        side.sort_by(|&a, &b| {
            ((centre(a) - anchor_c) * sign).total_cmp(&((centre(b) - anchor_c) * sign))
        });
        // how far each placed part reaches along `sign` (its displaced far face), the anchor first
        let mut placed: Vec<(usize, f32)> = vec![(
            anchor,
            model.parts[anchor].bbox.1[axis] * sign.max(0.0)
                + (-model.parts[anchor].bbox.0[axis]) * (-sign).max(0.0),
        )];
        for &i in &side {
            let b = &model.parts[i].bbox;
            // near face of this part and far face, in the direction of travel (positive numbers grow away from the anchor)
            let near = if sign > 0.0 { b.0[axis] } else { -b.1[axis] };
            let far = if sign > 0.0 { b.1[axis] } else { -b.0[axis] };
            let mut want = near;
            for &(j, reach) in &placed {
                if footprints_meet(i, j) {
                    want = want.max(reach + gap);
                }
            }
            // only the parts in its way push it; with none in the way it stays
            let shift = (want - near).max(0.0);
            out[i][axis] = shift * sign;
            placed.push((i, far + shift));
        }
    }
    out
}

/// The translation of every part for an explode amount 0..1: nothing at 0, the gap `GAP` at `OPEN_AMOUNT`, `FAR` times as
/// large at 1 (what the page interpolates between its two layouts).
pub fn offsets(model: &Model, amount: f64) -> Vec<Vec3> {
    let amount = amount.clamp(0.0, 1.0) as f32;
    if amount <= 0.0 {
        return vec![Vec3::ZERO; model.parts.len()];
    }
    let diag = (model.bbox.1 - model.bbox.0).length().max(1e-6);
    let axis = auto_axis(model);
    let near = layout(model, axis, GAP * diag);
    if amount <= OPEN_AMOUNT {
        let t = amount / OPEN_AMOUNT;
        return near.into_iter().map(|o| o * t).collect();
    }
    let far = layout(model, axis, GAP * FAR * diag);
    let t = (amount - OPEN_AMOUNT) / (1.0 - OPEN_AMOUNT);
    near.into_iter()
        .zip(far)
        .map(|(a, b)| a + (b - a) * t)
        .collect()
}

/// Lines from every moved part's assembled centre to where it is now (the "Trails" of the card), in pairs of points.
pub fn trails(model: &Model, offsets: &[Vec3]) -> Vec<Vec3> {
    let mut out = Vec::new();
    for (i, p) in model.parts.iter().enumerate() {
        let o = offsets.get(i).copied().unwrap_or_default();
        if !p.visible || o.length() < 1e-4 {
            continue;
        }
        let c = (p.bbox.0 + p.bbox.1) * 0.5;
        out.push(c);
        out.push(c + o);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{Part, PartMesh};

    fn part(id: &str, min: Vec3, max: Vec3) -> Part {
        Part {
            id: id.into(),
            name: id.into(),
            role: String::new(),
            group: None,
            color: [1.0, 1.0, 1.0, 1.0],
            mesh: PartMesh::default(),
            faces: vec![],
            edges: vec![],
            vertices: vec![],
            bbox: (min, max),
            visible: true,
            ghosted: false,
            file: None,
            line: None,
            end_line: None,
        }
    }

    /// A stack along Z: base 0..10, middle 10..20, lid 20..22, all the same footprint.
    fn stack() -> Model {
        let f =
            |z0: f32, z1: f32, n: &str| part(n, Vec3::new(0.0, 0.0, z0), Vec3::new(40.0, 40.0, z1));
        let mut m = Model {
            parts: vec![
                f(0.0, 10.0, "base"),
                f(10.0, 20.0, "middle"),
                f(20.0, 22.0, "lid"),
            ],
            bbox: (Vec3::ZERO, Vec3::ZERO),
        };
        m.update_bbox();
        m
    }

    #[test]
    fn parts_on_top_of_each_other_are_pulled_apart_along_z() {
        let m = stack();
        assert_eq!(auto_axis(&m), 2);
        let o = offsets(&m, 0.0);
        assert!(o.iter().all(|v| *v == Vec3::ZERO));
        let o = offsets(&m, OPEN_AMOUNT as f64);
        // the biggest part (the base, by volume ties the first) stays, the others rise with a gap between them
        assert_eq!(o[0], Vec3::ZERO);
        assert!(o[1].z > 0.0 && o[2].z > o[1].z, "{o:?}");
        let gap = GAP * m.bbox.1.distance(m.bbox.0);
        // after the move there is `gap` between the middle part and the lid, and between the base and the middle
        let lift = |i: usize| m.parts[i].bbox.0.z + o[i].z;
        let top = |i: usize| m.parts[i].bbox.1.z + o[i].z;
        assert!((lift(1) - top(0) - gap).abs() < 1e-3, "{o:?}");
        assert!((lift(2) - top(1) - gap).abs() < 1e-3, "{o:?}");
        // at the end of the slider the gaps are three times as large
        let far = offsets(&m, 1.0);
        assert!(
            (m.parts[1].bbox.0.z + far[1].z - top(0).min(m.parts[0].bbox.1.z) - gap * FAR).abs()
                < 1e-3,
            "{far:?}"
        );
    }

    #[test]
    fn parts_below_the_anchor_go_down_and_neighbours_side_by_side_stay() {
        let mut m = Model {
            parts: vec![
                part(
                    "anchor",
                    Vec3::new(0.0, 0.0, 10.0),
                    Vec3::new(60.0, 60.0, 30.0),
                ),
                part(
                    "below",
                    Vec3::new(0.0, 0.0, 0.0),
                    Vec3::new(60.0, 60.0, 10.0),
                ),
                // beside the anchor, not above or below anything: nothing is in its way
                part(
                    "beside",
                    Vec3::new(70.0, 0.0, 10.0),
                    Vec3::new(80.0, 10.0, 20.0),
                ),
            ],
            bbox: (Vec3::ZERO, Vec3::ZERO),
        };
        m.update_bbox();
        let o = offsets(&m, 0.5);
        assert!(o[1].z < 0.0, "the part under the anchor goes down: {o:?}");
        assert_eq!(o[2], Vec3::ZERO, "a part with nothing in its way stays");
    }

    #[test]
    fn reference_and_hidden_parts_do_not_move_and_trails_join_old_and_new_centres() {
        let mut m = stack();
        m.parts[2].role = "reference".into();
        let o = offsets(&m, 0.5);
        assert_eq!(o[2], Vec3::ZERO);
        let t = trails(&m, &o);
        assert_eq!(t.len(), 2, "one moved part, one line: {t:?}");
        assert!((t[1] - t[0] - o[1]).length() < 1e-4);
    }
}
