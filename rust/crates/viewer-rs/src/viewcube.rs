//! The view cube (`viewcube.ts`): a small cube that turns with the camera. A click on a side, an edge or a corner looks at
//! the model from there. The geometry is pure (no GPU): the app paints the polygons this returns and hit-tests with `hit`.
//!
//! Each of the six faces is cut into a 3 x 3 grid with a big middle cell: the middle is the side, the four cells at the
//! sides are edges, the four in the corners are corners. A cell's view direction is the face normal plus its offsets
//! along the two face axes, so one table covers all 26 views.

use crate::camera::Camera;
use glam::{Vec2, Vec3};

/// Where the grid lines of a face lie (cube half-size 1): the edge cells are 0.4 wide, the middle cell 1.2.
const CUTS: [f32; 4] = [-1.0, -0.6, 0.6, 1.0];

/// One cell of one visible face, in screen space (y down, pixels from the cube's centre).
#[derive(Debug, Clone)]
pub struct Cell {
    /// The four corners, in drawing order.
    pub poly: [Vec2; 4],
    /// The direction from the target to the eye when the cell is clicked (not normalised).
    pub dir: Vec3,
    /// The side's own name for the middle cell ("TOP", "FRONT", ...), empty for the others.
    pub label: &'static str,
    /// `1` side, `2` edge, `3` corner: how many axes the direction uses.
    pub kind: u8,
    /// Smaller is nearer; the cells of one face share it.
    pub depth: f32,
    /// How much the face looks at the eye, 0..1 (shading).
    pub facing: f32,
}

/// The six sides: normal, the two face axes, and the label.
const FACES: [(Vec3, Vec3, Vec3, &str); 6] = [
    (Vec3::Z, Vec3::X, Vec3::Y, "TOP"),
    (Vec3::NEG_Z, Vec3::X, Vec3::NEG_Y, "BOTTOM"),
    (Vec3::NEG_Y, Vec3::X, Vec3::Z, "FRONT"),
    (Vec3::Y, Vec3::NEG_X, Vec3::Z, "BACK"),
    (Vec3::X, Vec3::Y, Vec3::Z, "RIGHT"),
    (Vec3::NEG_X, Vec3::NEG_Y, Vec3::Z, "LEFT"),
];

/// Projects a point of the cube to the screen: `(right, up)` of the camera, `size` pixels for the cube's half-diagonal.
fn to_screen(p: Vec3, right: Vec3, up: Vec3, scale: f32) -> Vec2 {
    Vec2::new(p.dot(right) * scale, -p.dot(up) * scale)
}

/// One axis of the triad at the left-front-bottom corner: its line from the corner, the label's spot, the name and colour.
pub struct Axis {
    pub from: Vec2,
    pub to: Vec2,
    pub label_at: Vec2,
    pub name: &'static str,
    /// sRGB, as the page draws them: X red, Y green, Z blue.
    pub rgb: [u8; 3],
    /// Smaller is nearer, so the triad can be painted far to near.
    pub depth: f32,
}

/// The axes triad of the page's cube (`viewcube.ts`): from the corner (-1.02, -1.02, -1.02), 2.4 long, the names a little
/// beyond the tips. Screen positions relative to the cube's centre, like the cells.
pub fn axes(camera: &Camera, size: f32) -> Vec<Axis> {
    let (right, up, dir) = camera.basis();
    let scale = size / (2.0 * 3f32.sqrt());
    let o = Vec3::splat(-1.02);
    [
        (Vec3::X, "X", [0xe5, 0x53, 0x4b]),
        (Vec3::Y, "Y", [0x57, 0xab, 0x5a]),
        (Vec3::Z, "Z", [0x53, 0x9b, 0xf5]),
    ]
    .into_iter()
    .map(|(d, name, rgb)| Axis {
        from: to_screen(o, right, up, scale),
        to: to_screen(o + d * 2.4, right, up, scale),
        label_at: to_screen(o + d * 2.66, right, up, scale),
        name,
        rgb,
        depth: (o + d * 1.2).dot(dir) * -1.0,
    })
    .collect()
}

/// The visible cells of the cube for the camera, far to near, for a cube drawn `size` pixels wide at most.
pub fn cells(camera: &Camera, size: f32) -> Vec<Cell> {
    let (right, up, dir) = camera.basis();
    // The widest the cube gets is its space diagonal (sqrt 3 half-sizes... times 2), so the scale keeps it inside `size`.
    let scale = size / (2.0 * 3f32.sqrt());
    let mut out = Vec::new();
    for (normal, u, v, label) in FACES {
        let facing = normal.dot(dir);
        if facing <= 0.02 {
            continue; // the far sides are hidden behind the near ones
        }
        for (j, vw) in CUTS.windows(2).enumerate() {
            for (i, uw) in CUTS.windows(2).enumerate() {
                let corner = |a: f32, b: f32| to_screen(normal + u * a + v * b, right, up, scale);
                let poly = [
                    corner(uw[0], vw[0]),
                    corner(uw[1], vw[0]),
                    corner(uw[1], vw[1]),
                    corner(uw[0], vw[1]),
                ];
                // Cell (0, 1, 2) of the grid is (-, middle, +) on that axis.
                let (iu, jv) = (i as i32 - 1, j as i32 - 1);
                let d = normal + u * iu as f32 + v * jv as f32;
                let kind = 1 + u8::from(iu != 0) + u8::from(jv != 0);
                out.push(Cell {
                    poly,
                    dir: d,
                    label: if kind == 1 { label } else { "" },
                    kind,
                    depth: -facing,
                    facing,
                });
            }
        }
    }
    out.sort_by(|a, b| b.depth.total_cmp(&a.depth));
    out
}

/// The cell under `point` (pixels from the cube's centre), the nearest one when faces overlap.
pub fn hit(cells: &[Cell], point: Vec2) -> Option<&Cell> {
    cells
        .iter()
        .filter(|c| inside(&c.poly, point))
        .min_by(|a, b| a.depth.total_cmp(&b.depth))
}

/// Point in a convex quad, either winding.
fn inside(poly: &[Vec2; 4], p: Vec2) -> bool {
    let mut sign = 0.0f32;
    for k in 0..4 {
        let a = poly[k];
        let b = poly[(k + 1) % 4];
        let cross = (b - a).perp_dot(p - a);
        if cross.abs() < 1e-6 {
            continue;
        }
        if sign == 0.0 {
            sign = cross.signum();
        } else if cross.signum() != sign {
            return false;
        }
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_front_view_shows_the_front_side_in_the_middle() {
        let mut cam = Camera::default();
        cam.set_view("front");
        // exactly front-on, with the pitch the front view has (0): only the FRONT side faces us
        let list = cells(&cam, 100.0);
        assert!(list.iter().any(|c| c.label == "FRONT"));
        assert!(
            !list
                .iter()
                .any(|c| c.label == "BACK" || c.label == "BOTTOM")
        );
        let hit = hit(&list, Vec2::ZERO).expect("the middle is a cell");
        assert_eq!(hit.label, "FRONT");
        assert_eq!(hit.dir, Vec3::NEG_Y);
    }

    #[test]
    fn the_isometric_view_shows_three_sides_and_corners_name_three_axes() {
        let mut cam = Camera::default();
        cam.set_view("iso");
        let list = cells(&cam, 100.0);
        let sides: Vec<_> = list
            .iter()
            .filter(|c| c.kind == 1)
            .map(|c| c.label)
            .collect();
        assert_eq!(sides.len(), 3, "{sides:?}");
        assert!(sides.contains(&"TOP") && sides.contains(&"FRONT") && sides.contains(&"RIGHT"));
        // 3 sides x (1 middle + 4 edge + 4 corner) cells
        assert_eq!(list.len(), 27);
        let corner = list.iter().find(|c| c.kind == 3).unwrap();
        assert_eq!(corner.dir.abs(), Vec3::ONE);
        let edge = list.iter().find(|c| c.kind == 2).unwrap();
        assert_eq!(edge.dir.abs().element_sum(), 2.0);
    }

    #[test]
    fn clicking_the_centre_of_a_cell_finds_that_cell() {
        let mut cam = Camera::default();
        cam.set_view("iso");
        let list = cells(&cam, 100.0);
        for c in list.iter().filter(|c| c.kind == 3 || c.kind == 2) {
            let centre = (c.poly[0] + c.poly[1] + c.poly[2] + c.poly[3]) / 4.0;
            let found = hit(&list, centre).unwrap();
            assert_eq!(found.dir, c.dir);
        }
    }
}
