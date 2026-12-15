//! The section plane (`Section` message: axis, offset 0..1 through the model bbox, flip).

/// Which axis cuts: "x", "y" or "z" as 0, 1, 2.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct SectionState {
    pub enabled: bool,
    pub axis: u8,
    pub offset: f32,
    pub flip: bool,
    /// A plane of the section tool (any normal, e.g. parallel to a picked face): `(n, d)` keeps `n.p >= d`. Wins over
    /// the axis form.
    pub free: Option<(glam::Vec3, f32)>,
}

impl Default for SectionState {
    fn default() -> Self {
        Self {
            enabled: false,
            axis: 2,
            offset: 0.5,
            flip: false,
            free: None,
        }
    }
}

impl SectionState {
    pub fn axis_name(&self) -> &'static str {
        match self.axis {
            0 => "x",
            1 => "y",
            _ => "z",
        }
    }

    /// The plane in model space: normal along the axis, through `min + offset * (max - min)`.
    /// `kept` is the side that stays (the other side is cut away; `flip` swaps them, like the webview).
    pub fn plane(&self, bbox: (glam::Vec3, glam::Vec3)) -> (glam::Vec3, f32) {
        if let Some(f) = self.free {
            return f;
        }
        let (min, max) = bbox;
        let span = max - min;
        let offset = self.offset.clamp(0.0, 1.0);
        let (normal, dist) = match self.axis {
            0 => (glam::Vec3::X, min.x + offset * span.x),
            1 => (glam::Vec3::Y, min.y + offset * span.y),
            _ => (glam::Vec3::Z, min.z + offset * span.z),
        };
        if self.flip {
            (normal * -1.0, -dist)
        } else {
            (normal, dist)
        }
    }
}

/// Which direction the tool's plane stands on: an axis of the model, or parallel to a face the person clicked.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum ToolAxis {
    X,
    Y,
    Z,
    Face,
}

/// The face a face-aligned section follows. `normal` points out of the material, `base` is its place along the normal.
#[derive(Debug, Clone, PartialEq)]
pub struct FaceRef {
    pub normal: glam::Vec3,
    pub point: glam::Vec3,
    pub name: String,
    pub base: f32,
    /// A section view of a drawing (E76): the plane comes from the sheet, not from a click.
    pub drawing: bool,
}

/// The section tool's state (`sectiontool.ts`): what is cut away, where the plane is, what the card shows.
/// Pure data and maths: the card itself is the app's.
#[derive(Debug, Clone)]
pub struct SectionTool {
    pub active: bool,
    pub axis: ToolAxis,
    /// The plane along its direction (`a.p = value`).
    pub value: f32,
    pub flipped: bool,
    pub face: Option<FaceRef>,
    pub range: (f32, f32),
    /// Waiting for a click on a planar face.
    pub picking: bool,
    /// A remark the person should see (the click was not a planar face).
    pub note: Option<&'static str>,
}

impl Default for SectionTool {
    fn default() -> Self {
        Self {
            active: false,
            axis: ToolAxis::X,
            value: 0.0,
            flipped: false,
            face: None,
            range: (-1.0, 1.0),
            picking: false,
            note: None,
        }
    }
}

/// 1, 2 or 5 times a power of ten, about a five hundredth of the range (the slider's step).
pub fn nice_step(span: f32) -> f32 {
    let raw = (span / 500.0).max(1e-4);
    let p = 10f32.powf(raw.log10().floor());
    [1.0, 2.0, 5.0, 10.0]
        .iter()
        .map(|k| k * p)
        .find(|s| *s >= raw)
        .unwrap_or(p * 10.0)
}

impl SectionTool {
    /// The direction `value` is measured along.
    pub fn dir(&self) -> glam::Vec3 {
        match self.axis {
            ToolAxis::X => glam::Vec3::X,
            ToolAxis::Y => glam::Vec3::Y,
            ToolAxis::Z => glam::Vec3::Z,
            ToolAxis::Face => self.face.as_ref().map_or(glam::Vec3::Z, |f| f.normal),
        }
    }

    /// The side that goes first is the one the standard view looks from (right, front, top): the cut is visible at once.
    pub fn removed_sign(&self) -> f32 {
        let s = match self.axis {
            ToolAxis::X | ToolAxis::Z | ToolAxis::Face => 1.0,
            ToolAxis::Y => -1.0,
        };
        if self.flipped { -s } else { s }
    }

    /// Towards the side that is cut away: from there one looks at the cut.
    pub fn removed_dir(&self) -> glam::Vec3 {
        self.dir() * self.removed_sign()
    }

    pub fn plane_point(&self) -> glam::Vec3 {
        let a = self.dir();
        match (&self.axis, &self.face) {
            (ToolAxis::Face, Some(f)) => f.point + a * (self.value - f.base),
            _ => a * self.value,
        }
    }

    /// What the slider and the field show: the coordinate, or the depth from the face (positive into the material).
    pub fn shown(&self) -> f32 {
        match (&self.axis, &self.face) {
            (ToolAxis::Face, Some(f)) => f.base - self.value,
            _ => self.value,
        }
    }

    pub fn set_shown(&mut self, u: f32) {
        if !u.is_finite() {
            return;
        }
        self.value = match (&self.axis, &self.face) {
            (ToolAxis::Face, Some(f)) => f.base - u,
            _ => u,
        };
    }

    /// The renderer's plane: `(n, d)` keeps `n.p >= d`.
    pub fn plane(&self) -> (glam::Vec3, f32) {
        let s = self.removed_sign();
        (self.dir() * -s, -s * self.value)
    }

    /// The slider's range in the shown measure.
    pub fn shown_range(&self) -> (f32, f32) {
        match (&self.axis, &self.face) {
            (ToolAxis::Face, Some(f)) => (f.base - self.range.1, f.base - self.range.0),
            _ => self.range,
        }
    }

    /// How far the visible parts reach along `dir` (the slider's range), optionally only one part.
    pub fn extent(
        model: &crate::model::Model,
        dir: glam::Vec3,
        only: Option<usize>,
    ) -> Option<(f32, f32)> {
        let mut lo = f32::MAX;
        let mut hi = f32::MIN;
        for (i, p) in model.parts.iter().enumerate() {
            if !p.visible || only.is_some_and(|o| o != i) {
                continue;
            }
            for k in 0..8 {
                let c = glam::Vec3::new(
                    if k & 1 == 0 { p.bbox.0.x } else { p.bbox.1.x },
                    if k & 2 == 0 { p.bbox.0.y } else { p.bbox.1.y },
                    if k & 4 == 0 { p.bbox.0.z } else { p.bbox.1.z },
                );
                let d = c.dot(dir);
                lo = lo.min(d);
                hi = hi.max(d);
            }
        }
        (lo <= hi).then_some((lo, hi))
    }

    pub fn update_range(&mut self, model: &crate::model::Model) {
        self.range = Self::extent(model, self.dir(), None).unwrap_or((-1.0, 1.0));
    }

    fn mid(&self) -> f32 {
        (self.range.0 + self.range.1) * 0.5
    }

    pub fn set_active(&mut self, on: bool, model: &crate::model::Model) {
        if on == self.active {
            return;
        }
        self.active = on;
        self.picking = false;
        self.note = None;
        if on {
            self.update_range(model);
            self.value = self.mid();
        }
    }

    pub fn set_axis(&mut self, a: ToolAxis, model: &crate::model::Model) {
        self.picking = false;
        self.note = None;
        if self.axis == a {
            return;
        }
        self.axis = a;
        self.flipped = false;
        self.update_range(model);
        self.value = self.mid();
    }

    /// The person clicked a planar face: the plane follows it, starting mid-way through the part the face belongs to.
    pub fn take_face(&mut self, face: FaceRef, part: usize, model: &crate::model::Model) {
        self.picking = false;
        self.note = None;
        self.axis = ToolAxis::Face;
        self.flipped = false;
        let normal = face.normal;
        self.face = Some(face);
        self.update_range(model);
        self.value = Self::extent(model, normal, Some(part))
            .map_or_else(|| self.mid(), |(a, b)| (a + b) * 0.5);
    }

    /// A section view of a drawing: the plane through `point`, the side towards `removed` is cut away.
    pub fn show_plane(
        &mut self,
        point: glam::Vec3,
        removed: glam::Vec3,
        name: &str,
        model: &crate::model::Model,
    ) {
        if removed.length() < 1e-9 {
            return;
        }
        let n = removed.normalize();
        self.picking = false;
        self.axis = ToolAxis::Face;
        self.flipped = false;
        self.note = None;
        self.face = Some(FaceRef {
            normal: n,
            point,
            name: name.to_string(),
            base: n.dot(point),
            drawing: true,
        });
        self.active = true;
        self.update_range(model);
        self.value = n.dot(point);
    }

    /// What the renderer takes the plane from.
    pub fn state(&self) -> SectionState {
        if !self.active {
            return SectionState::default();
        }
        SectionState {
            enabled: true,
            free: Some(self.plane()),
            ..SectionState::default()
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use glam::Vec3;

    #[test]
    fn the_plane_lands_on_the_offset_of_the_bbox() {
        let s = SectionState {
            enabled: true,
            axis: 2,
            offset: 0.5,
            flip: false,
            free: None,
        };
        let (n, d) = s.plane((Vec3::ZERO, Vec3::new(0.0, 0.0, 100.0)));
        assert_eq!(n, Vec3::Z);
        assert!((d - 50.0).abs() < 1e-4);
        let s = SectionState {
            enabled: true,
            axis: 0,
            offset: 0.25,
            flip: true,
            free: None,
        };
        let (n, d) = s.plane((Vec3::new(-20.0, 0.0, 0.0), Vec3::new(20.0, 0.0, 0.0)));
        assert_eq!(n, Vec3::X * -1.0);
        // The plane sits at x = -20 + 0.25 * 40 = -10; flipped keeps x <= -10, so the uniform is -(-10).
        assert!((d - 10.0).abs() < 1e-4);
        assert_eq!(s.axis_name(), "x");
    }

    #[test]
    fn the_tool_cuts_away_the_side_the_standard_view_looks_from() {
        let mut model = crate::model::demo_model();
        model.update_bbox();
        let mut t = SectionTool::default();
        t.set_active(true, &model);
        t.set_axis(ToolAxis::Z, &model);
        // the plane starts in the middle of the model's height; the top (z >) goes first, the bottom stays
        let (n, d) = t.plane();
        assert!(n.z < 0.0, "kept normal points down: {n:?}");
        let mid = (t.range.0 + t.range.1) * 0.5;
        assert!((t.value - mid).abs() < 1e-3);
        assert!(
            n.dot(Vec3::new(0.0, 0.0, t.range.0)) >= d,
            "the bottom is kept"
        );
        assert!(
            n.dot(Vec3::new(0.0, 0.0, t.range.1)) < d,
            "the top is cut away"
        );
        t.flipped = true;
        let (n, d) = t.plane();
        assert!(
            n.dot(Vec3::new(0.0, 0.0, t.range.1)) >= d,
            "flipped keeps the top"
        );
        // y goes the other way round: the front (y <) is removed first
        t.flipped = false;
        t.set_axis(ToolAxis::Y, &model);
        assert!(t.removed_dir().y < 0.0);
    }

    #[test]
    fn a_face_section_measures_the_depth_from_the_face() {
        let mut model = crate::model::demo_model();
        model.update_bbox();
        let mut t = SectionTool::default();
        t.set_active(true, &model);
        let top = model.bbox.1.z;
        let face = FaceRef {
            normal: Vec3::Z,
            point: Vec3::new(0.0, 0.0, top),
            name: "top".into(),
            base: top,
            drawing: false,
        };
        t.take_face(face, 0, &model);
        t.set_shown(3.0);
        assert!(
            (t.plane_point().z - (top - 3.0)).abs() < 1e-4,
            "{:?}",
            t.plane_point()
        );
        assert!((t.shown() - 3.0).abs() < 1e-4);
        assert!(nice_step(100.0) >= 0.2 && nice_step(100.0) <= 0.5);
    }
}
