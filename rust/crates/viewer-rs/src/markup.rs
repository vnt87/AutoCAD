//! Markup (NATIVE-VIEWER.md Phase 3.4): shapes drawn over the view and the PNG of the view with them.
//!
//! A reduced port of `markup.ts`: pen, line, arrow, rectangle and ellipse in a colour, with undo and clear. Not ported:
//! text, selecting and moving, rotating and scaling a shape, the grid, drawing on a blank sheet and the zoom of the picture.
//! The shapes live in pixels of the view (logical pixels); `polylines` turns one into the lines both the GPUI overlay
//! and the PNG rasteriser draw, so what is on screen is what is in the file.

use crate::Frame;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Tool {
    Pen,
    Line,
    Arrow,
    Rect,
    Ellipse,
}

/// The line width in logical pixels (`LINE` of markup.ts).
pub const LINE: f32 = 3.0;
/// The colours of the palette (sRGB, `0xRRGGBB`): orange (the accent), red, yellow, green, blue, white.
pub const PALETTE: [u32; 6] = [0xf29a38, 0xf07470, 0xe8c547, 0x5cc98b, 0x6aa8ff, 0xffffff];

#[derive(Debug, Clone, PartialEq)]
pub struct Shape {
    pub tool: Tool,
    pub color: u32,
    /// The points as drawn: all samples for the pen, the two corners (start, end) for the others.
    pub pts: Vec<(f32, f32)>,
}

/// The lines of a shape (each a list of points): the pen's path, a segment, an arrow (shaft and head), a rectangle's four
/// sides, an ellipse as a polygon. A shape of one point or two equal ones has no lines (it was a click, not a drag).
pub fn polylines(s: &Shape) -> Vec<Vec<(f32, f32)>> {
    let (Some(&a), Some(&b)) = (s.pts.first(), s.pts.last()) else {
        return Vec::new();
    };
    let long = ((b.0 - a.0).powi(2) + (b.1 - a.1).powi(2)).sqrt();
    match s.tool {
        Tool::Pen => {
            if s.pts.len() < 2 {
                Vec::new()
            } else {
                vec![s.pts.clone()]
            }
        }
        _ if long < 2.0 => Vec::new(),
        Tool::Line => vec![vec![a, b]],
        Tool::Arrow => {
            let (dx, dy) = ((b.0 - a.0) / long, (b.1 - a.1) / long);
            // the head: two strokes 25 degrees off the shaft, 14 px long or a third of the shaft
            let head = (14.0f32).min(long / 3.0);
            let wing = |sign: f32| {
                let (s_, c_) = (sign * 0.436f32).sin_cos();
                (
                    b.0 - head * (dx * c_ - dy * s_),
                    b.1 - head * (dx * s_ + dy * c_),
                )
            };
            vec![vec![a, b], vec![wing(1.0), b, wing(-1.0)]]
        }
        Tool::Rect => vec![vec![a, (b.0, a.1), b, (a.0, b.1), a]],
        Tool::Ellipse => {
            let (cx, cy) = ((a.0 + b.0) / 2.0, (a.1 + b.1) / 2.0);
            let (rx, ry) = ((b.0 - a.0).abs() / 2.0, (b.1 - a.1).abs() / 2.0);
            let n = 64;
            vec![
                (0..=n)
                    .map(|i| {
                        let t = i as f32 / n as f32 * std::f32::consts::TAU;
                        (cx + rx * t.cos(), cy + ry * t.sin())
                    })
                    .collect(),
            ]
        }
    }
}

/// Draws the shapes over a BGRA frame (`scale` physical pixels per logical one) and returns the PNG.
pub fn png_with_shapes(frame: &Frame, shapes: &[Shape], scale: f32) -> Result<Vec<u8>, String> {
    let (w, h) = (frame.width as usize, frame.height as usize);
    let mut rgba = frame.data.clone();
    for px in rgba.chunks_exact_mut(4) {
        px.swap(0, 2); // BGRA to RGBA
        px[3] = 255;
    }
    let half = LINE * scale / 2.0;
    for s in shapes {
        let col = [(s.color >> 16) as u8, (s.color >> 8) as u8, s.color as u8];
        for line in polylines(s) {
            for seg in line.windows(2) {
                let (a, b) = (
                    (seg[0].0 * scale, seg[0].1 * scale),
                    (seg[1].0 * scale, seg[1].1 * scale),
                );
                let pad = half + 1.0;
                let x0 = (a.0.min(b.0) - pad).floor().max(0.0) as usize;
                let x1 = ((a.0.max(b.0) + pad).ceil() as usize).min(w.saturating_sub(1));
                let y0 = (a.1.min(b.1) - pad).floor().max(0.0) as usize;
                let y1 = ((a.1.max(b.1) + pad).ceil() as usize).min(h.saturating_sub(1));
                let (dx, dy) = (b.0 - a.0, b.1 - a.1);
                let len2 = dx * dx + dy * dy;
                for y in y0..=y1 {
                    for x in x0..=x1 {
                        let (px, py) = (x as f32 + 0.5, y as f32 + 0.5);
                        let t = if len2 > 0.0 {
                            (((px - a.0) * dx + (py - a.1) * dy) / len2).clamp(0.0, 1.0)
                        } else {
                            0.0
                        };
                        let d = ((px - a.0 - t * dx).powi(2) + (py - a.1 - t * dy).powi(2)).sqrt();
                        // one pixel of soft edge
                        let cover = (half + 0.5 - d).clamp(0.0, 1.0);
                        if cover <= 0.0 {
                            continue;
                        }
                        let o = (y * w + x) * 4;
                        for k in 0..3 {
                            let old = rgba[o + k] as f32;
                            rgba[o + k] = (old + (col[k] as f32 - old) * cover).round() as u8;
                        }
                    }
                }
            }
        }
    }
    let img = image::RgbaImage::from_raw(frame.width, frame.height, rgba)
        .ok_or_else(|| "the frame has the wrong size".to_string())?;
    let mut out = Vec::new();
    img.write_to(&mut std::io::Cursor::new(&mut out), image::ImageFormat::Png)
        .map_err(|e| e.to_string())?;
    Ok(out)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn shape(tool: Tool, pts: &[(f32, f32)]) -> Shape {
        Shape {
            tool,
            color: 0xff0000,
            pts: pts.to_vec(),
        }
    }

    #[test]
    fn a_click_draws_nothing_and_a_drag_draws_its_lines() {
        assert!(polylines(&shape(Tool::Line, &[(5.0, 5.0), (5.5, 5.0)])).is_empty());
        assert!(polylines(&shape(Tool::Pen, &[(1.0, 1.0)])).is_empty());
        assert_eq!(
            polylines(&shape(Tool::Line, &[(0.0, 0.0), (10.0, 0.0)])).len(),
            1
        );
        // an arrow is the shaft and a two-wing head
        let arrow = polylines(&shape(Tool::Arrow, &[(0.0, 0.0), (100.0, 0.0)]));
        assert_eq!(arrow.len(), 2);
        assert_eq!(arrow[1].len(), 3);
        assert!(
            arrow[1][0].0 < 100.0 && arrow[1][0].1.abs() > 1.0,
            "the wings trail behind the tip"
        );
        // a rectangle is closed
        let rect = &polylines(&shape(Tool::Rect, &[(0.0, 0.0), (20.0, 10.0)]))[0];
        assert_eq!(rect.first(), rect.last());
        assert_eq!(rect.len(), 5);
        let ell = &polylines(&shape(Tool::Ellipse, &[(0.0, 0.0), (20.0, 10.0)]))[0];
        assert!(
            ell.iter()
                .all(|p| (0.0..=20.0).contains(&p.0) && (0.0..=10.0).contains(&p.1))
        );
    }

    #[test]
    fn the_png_has_the_shape_in_its_colour_and_the_picture_around_it() {
        // a grey 40x30 BGRA frame
        let frame = Frame {
            width: 40,
            height: 30,
            data: [80u8, 80, 80, 255].repeat(40 * 30),
        };
        let line = shape(Tool::Line, &[(5.0, 15.0), (35.0, 15.0)]);
        let png = png_with_shapes(&frame, &[line], 1.0).expect("png");
        let img = image::load_from_memory(&png).expect("decode").to_rgba8();
        assert_eq!(img.dimensions(), (40, 30));
        let on = img.get_pixel(20, 15).0;
        assert!(on[0] > 240 && on[1] < 30, "the line is red: {on:?}");
        let off = img.get_pixel(20, 5).0;
        assert_eq!(&off[..3], &[80, 80, 80], "the rest is the picture");
        // at twice the scale the same logical line is twice as thick and as long
        let big = Frame {
            width: 80,
            height: 60,
            data: [80u8, 80, 80, 255].repeat(80 * 60),
        };
        let png = png_with_shapes(
            &big,
            &[shape(Tool::Line, &[(5.0, 15.0), (35.0, 15.0)])],
            2.0,
        )
        .expect("png");
        let img = image::load_from_memory(&png).expect("decode").to_rgba8();
        assert!(img.get_pixel(40, 30).0[0] > 240);
        assert!(
            img.get_pixel(40, 32).0[0] > 240,
            "three px either side of the centre line at 2x"
        );
    }
}
