//! Explode offsets, a first port of `explodetool.ts` (NATIVE-VIEWER.md Phase 3.2).
//!
//! The full port (direction heuristics, steps, speed, trails, send-to-agent text) comes with the
//! explode tool; this is the pure geometry the renderer needs: every part moves away from the
//! model centre along its centre direction, stacked by its index so parts do not overlap.

use crate::model::Model;
use glam::Vec3;

/// The translation of every part for an explode amount 0..1.
pub fn offsets(model: &Model, amount: f64) -> Vec<Vec3> {
    let amount = amount.clamp(0.0, 1.0) as f32;
    if amount <= 0.0 {
        return vec![Vec3::ZERO; model.parts.len()];
    }
    let (min, max) = model.bbox;
    let centre = (min + max) * 0.5;
    let span = ((max - min).length()).max(1e-6);
    model
        .parts
        .iter()
        .enumerate()
        .map(|(i, part)| {
            let pmin = part.bbox.0;
            let pmax = part.bbox.1;
            let pc = (pmin + pmax) * 0.5;
            let dir = pc - centre;
            // Parts at the centre still get a direction: push them up, staggered by index.
            let dir = if dir.length_squared() < 1e-9 {
                Vec3::Z
            } else {
                dir.normalize()
            };
            let step = span * 0.35 * amount * (1.0 + i as f32 * 0.06);
            dir * step
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{Part, PartMesh};

    fn part(id: &str, centre: Vec3) -> Part {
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
            bbox: (centre - Vec3::splat(5.0), centre + Vec3::splat(5.0)),
            visible: true,
            ghosted: false,
            file: None,
            line: None,
            end_line: None,
        }
    }

    #[test]
    fn zero_amount_moves_nothing_and_one_moves_outwards() {
        let mut model = Model {
            parts: vec![
                part("a", Vec3::new(-20.0, 0.0, 0.0)),
                part("b", Vec3::new(20.0, 0.0, 0.0)),
            ],
            bbox: (Vec3::ZERO, Vec3::ZERO),
        };
        model.update_bbox();
        assert_eq!(offsets(&model, 0.0), vec![Vec3::ZERO, Vec3::ZERO]);
        let o = offsets(&model, 1.0);
        assert!(
            o[0].x < -1.0 && o[1].x > 1.0,
            "left/right parts move apart: {o:?}"
        );
        // Every part with the same direction keeps its own step, so they do not collide.
        assert_ne!(o[0].length(), o[1].length());
    }

    #[test]
    fn a_part_at_the_centre_moves_up() {
        let mut model = Model {
            parts: vec![part("a", Vec3::ZERO)],
            bbox: (Vec3::ZERO, Vec3::ZERO),
        };
        model.update_bbox();
        let o = offsets(&model, 0.5);
        assert!(o[0].z > 0.0);
    }
}
