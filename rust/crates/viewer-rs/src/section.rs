//! The section plane (`Section` message: axis, offset 0..1 through the model bbox, flip).

/// Which axis cuts: "x", "y" or "z" as 0, 1, 2.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct SectionState {
    pub enabled: bool,
    pub axis: u8,
    pub offset: f32,
    pub flip: bool,
}

impl Default for SectionState {
    fn default() -> Self {
        Self {
            enabled: false,
            axis: 2,
            offset: 0.5,
            flip: false,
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
        };
        let (n, d) = s.plane((Vec3::ZERO, Vec3::new(0.0, 0.0, 100.0)));
        assert_eq!(n, Vec3::Z);
        assert!((d - 50.0).abs() < 1e-4);
        let s = SectionState {
            enabled: true,
            axis: 0,
            offset: 0.25,
            flip: true,
        };
        let (n, d) = s.plane((Vec3::new(-20.0, 0.0, 0.0), Vec3::new(20.0, 0.0, 0.0)));
        assert_eq!(n, Vec3::X * -1.0);
        // The plane sits at x = -20 + 0.25 * 40 = -10; flipped keeps x <= -10, so the uniform is -(-10).
        assert!((d - 10.0).abs() < 1e-4);
        assert_eq!(s.axis_name(), "x");
    }
}
