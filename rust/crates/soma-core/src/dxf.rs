//! DXF for the view (`app/src/main/dxf.ts`, E80). `soma dxfview` draws with ezdxf's drawing module and writes paths per
//! layer, color and line weight as JSON; this module turns that JSON into typed fields and a fingerprint check, so the
//! shell can skip redrawing a file that did not change.

use crate::build::run_soma;
use crate::paths::resolve_inside;
use serde_json::Value;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};
use std::time::Duration;

/// Larger files are read very slowly by ezdxf and the geometry would exhaust the view's memory.
pub const MAX_BYTES: u64 = 200 * 1024 * 1024;

/// Path commands written by `soma/dxfview.py`: M x y, L x y, Q (control, end), C (two controls, end), Z.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Seg {
    Move([f32; 2]),
    Line([f32; 2]),
    Quad([f32; 2], [f32; 2]),
    Cubic([f32; 2], [f32; 2], [f32; 2]),
    Close,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum BatchKind {
    Line,
    Fill,
    Text,
    Point,
}

/// Consecutive output with the same kind, layer, color and line weight. Coordinates are relative to `origin`.
#[derive(Debug, Clone, PartialEq)]
pub struct DxfBatch {
    pub kind: BatchKind,
    pub layer: usize,
    pub color: String,
    /// Line weight in mm.
    pub lw: f32,
    pub segs: Vec<Seg>,
    /// Points only: the points themselves (no commands).
    pub points: Vec<[f32; 2]>,
}

/// `off`: frozen or switched off in the file, the view hides it at first. `count`: objects on it in the shown area.
#[derive(Debug, Clone, PartialEq)]
pub struct DxfLayer {
    pub name: String,
    pub color: String,
    pub off: bool,
    pub count: u64,
}

#[derive(Debug, Clone, PartialEq)]
pub struct DxfDrawing {
    /// Unit from `$INSUNITS` (for example "mm"), `None` without one.
    pub units: Option<String>,
    /// Name of the paper space shown when the model space was empty.
    pub layout: Option<String>,
    pub origin: [f64; 2],
    /// Bounding box relative to `origin`, `None` when there is nothing to draw.
    pub bbox: Option<[f64; 4]>,
    pub layers: Vec<DxfLayer>,
    pub batches: Vec<DxfBatch>,
    /// Objects that were not drawn, by type (for example 3DSOLID).
    pub skipped: BTreeMap<String, u64>,
    /// Problems while reading that ezdxf worked around. The file stays as it is.
    pub issues: u64,
    /// Very large drawing, only a part is here.
    pub truncated: bool,
    pub entities: u64,
}

#[derive(Debug, Clone, PartialEq)]
pub enum DxfResult {
    Ok {
        sig: String,
        drawing: Box<DxfDrawing>,
    },
    /// Same fingerprint as the one the view already shows: nothing was drawn.
    Unchanged {
        sig: String,
    },
    /// The file is gone (or is not a file).
    Gone {
        error: String,
    },
    Failed {
        sig: Option<String>,
        error: String,
    },
}

fn f32s(v: &Value) -> Vec<f32> {
    v.as_array()
        .map(|a| a.iter().map(|x| x.as_f64().unwrap_or(0.0) as f32).collect())
        .unwrap_or_default()
}

/// Commands and coordinates to segments. What is missing or broken is dropped silently, as the Electron view does.
fn segs_of(ops: &[u8], xy: &[f32]) -> Vec<Seg> {
    let mut out = Vec::with_capacity(ops.len());
    let mut j = 0usize;
    let pt = |j: usize| xy.get(j..j + 2).map(|p| [p[0], p[1]]);
    for &op in ops {
        match op {
            0 => {
                if let Some(p) = pt(j) {
                    out.push(Seg::Move(p));
                }
                j += 2;
            }
            1 => {
                if let Some(p) = pt(j) {
                    out.push(Seg::Line(p));
                }
                j += 2;
            }
            2 => {
                if let (Some(a), Some(b)) = (pt(j), pt(j + 2)) {
                    out.push(Seg::Quad(a, b));
                }
                j += 4;
            }
            3 => {
                if let (Some(a), Some(b), Some(c)) = (pt(j), pt(j + 2), pt(j + 4)) {
                    out.push(Seg::Cubic(a, b, c));
                }
                j += 6;
            }
            4 => out.push(Seg::Close),
            _ => {}
        }
    }
    out
}

/// The JSON `soma dxfview` writes, as a drawing. `Err` is the message the script put there, or a description of what is wrong.
pub fn parse_drawing(raw: &Value) -> Result<DxfDrawing, String> {
    if raw["ok"] != Value::Bool(true) {
        return Err(raw["error"]
            .as_str()
            .unwrap_or("The DXF could not be read.")
            .to_string());
    }
    let pair =
        |v: &Value| -> [f64; 2] { [v[0].as_f64().unwrap_or(0.0), v[1].as_f64().unwrap_or(0.0)] };
    let bbox = raw["box"].as_array().filter(|a| a.len() == 4).map(|a| {
        [
            a[0].as_f64().unwrap_or(0.0),
            a[1].as_f64().unwrap_or(0.0),
            a[2].as_f64().unwrap_or(0.0),
            a[3].as_f64().unwrap_or(0.0),
        ]
    });
    let layers = raw["layers"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|l| DxfLayer {
            name: l["name"].as_str().unwrap_or("").to_string(),
            color: l["color"].as_str().unwrap_or("#ffffff").to_string(),
            off: l["off"].as_bool().unwrap_or(false),
            count: l["count"].as_u64().unwrap_or(0),
        })
        .collect();
    let batches = raw["batches"]
        .as_array()
        .into_iter()
        .flatten()
        .map(|b| {
            let kind = match b["kind"].as_str() {
                Some("fill") => BatchKind::Fill,
                Some("text") => BatchKind::Text,
                Some("point") => BatchKind::Point,
                _ => BatchKind::Line,
            };
            let xy = f32s(&b["xy"]);
            let ops: Vec<u8> = b["ops"]
                .as_array()
                .map(|a| a.iter().map(|x| x.as_u64().unwrap_or(9) as u8).collect())
                .unwrap_or_default();
            let (segs, points) = if kind == BatchKind::Point {
                (
                    Vec::new(),
                    xy.chunks_exact(2).map(|p| [p[0], p[1]]).collect(),
                )
            } else {
                (segs_of(&ops, &xy), Vec::new())
            };
            DxfBatch {
                kind,
                layer: b["layer"].as_u64().unwrap_or(0) as usize,
                color: b["color"].as_str().unwrap_or("#ffffff").to_string(),
                lw: b["lw"].as_f64().unwrap_or(0.0) as f32,
                segs,
                points,
            }
        })
        .collect();
    let skipped = raw["skipped"]
        .as_object()
        .map(|o| {
            o.iter()
                .map(|(k, v)| (k.clone(), v.as_u64().unwrap_or(0)))
                .collect()
        })
        .unwrap_or_default();
    Ok(DxfDrawing {
        units: raw["units"].as_str().map(String::from),
        layout: raw["layout"].as_str().map(String::from),
        origin: pair(&raw["origin"]),
        bbox,
        layers,
        batches,
        skipped,
        issues: raw["issues"].as_u64().unwrap_or(0),
        truncated: raw["truncated"].as_bool().unwrap_or(false),
        entities: raw["entities"].as_u64().unwrap_or(0),
    })
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

/// Fingerprint of a file (size and modification time), taken before drawing: if the file changes meanwhile, the next
/// comparison draws again.
pub fn signature(path: &Path) -> Option<String> {
    let md = fs::metadata(path).ok()?;
    let ms = md
        .modified()
        .ok()
        .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
        .map_or(0, |d| d.as_millis());
    Some(format!("{}:{ms}", md.len()))
}

/// Draws a DXF of the project with `soma dxfview`. `known` is the fingerprint of what the view shows already.
pub fn view_dxf(python: &Path, dir: &Path, rel: &str, known: Option<&str>) -> DxfResult {
    let file = match resolve_inside(dir, rel) {
        Ok(f) => f,
        Err(e) => {
            return DxfResult::Failed {
                sig: None,
                error: e,
            };
        }
    };
    view_dxf_file(python, dir, &file, rel, known)
}

/// Like `view_dxf` for a path that is already checked (the drawing's own DXF in `.soma/`).
pub fn view_dxf_file(
    python: &Path,
    cwd: &Path,
    file: &Path,
    shown: &str,
    known: Option<&str>,
) -> DxfResult {
    let md = match fs::metadata(file) {
        Ok(m) => m,
        Err(_) => {
            return DxfResult::Gone {
                error: format!("{shown} does not exist."),
            };
        }
    };
    if !md.is_file() {
        return DxfResult::Gone {
            error: format!("{shown} is not a file."),
        };
    }
    let Some(sig) = signature(file) else {
        return DxfResult::Gone {
            error: format!("{shown} does not exist."),
        };
    };
    if known == Some(sig.as_str()) {
        return DxfResult::Unchanged { sig };
    }
    if md.len() > MAX_BYTES {
        return DxfResult::Failed {
            sig: Some(sig),
            error: format!(
                "{shown} is too large for the view ({} MB, at most {} MB).",
                md.len() / 1_048_576,
                MAX_BYTES / 1_048_576
            ),
        };
    }
    let out: PathBuf = std::env::temp_dir().join(format!(
        "soma-dxf-{}-{}.json",
        std::process::id(),
        COUNTER.fetch_add(1, Ordering::Relaxed)
    ));
    let file_s = file.to_string_lossy().into_owned();
    let out_s = out.to_string_lossy().into_owned();
    let run = run_soma(
        python,
        &["dxfview", &file_s, "--out", &out_s],
        cwd,
        Duration::from_secs(180),
    );
    let text = fs::read_to_string(&out);
    let _ = fs::remove_file(&out);
    let raw: Value = match text.ok().and_then(|t| serde_json::from_str(&t).ok()) {
        Some(v) => v,
        None => {
            let why = run
                .err
                .lines()
                .rev()
                .find(|l| !l.trim().is_empty())
                .map(|l| format!(": {}", l.trim()))
                .unwrap_or_else(|| ". Python stopped without a message.".into());
            return DxfResult::Failed {
                sig: Some(sig),
                error: format!("The DXF could not be read{why}"),
            };
        }
    };
    match parse_drawing(&raw) {
        Ok(d) => DxfResult::Ok {
            sig,
            drawing: Box::new(d),
        },
        Err(error) => DxfResult::Failed {
            sig: Some(sig),
            error,
        },
    }
}

/// Number with the places that make sense for the step size, without trailing zeros: 115.38, 200.
pub fn fmt_step(v: f64, step: f64) -> String {
    let step = if step == 0.0 { 1.0 } else { step.abs() };
    let dec = (-step.log10().floor()).clamp(0.0, 6.0) as usize;
    let s = format!("{v:.dec$}");
    if s.parse::<f64>().is_ok_and(|n| n == 0.0) {
        return "0".into();
    }
    if dec > 0 {
        s.trim_end_matches('0').trim_end_matches('.').to_string()
    } else {
        s
    }
}

/// Parses `#rrggbb` into 0xRRGGBB, white when it is not that.
pub fn hex_color(s: &str) -> u32 {
    s.strip_prefix('#')
        .filter(|h| h.len() == 6)
        .and_then(|h| u32::from_str_radix(h, 16).ok())
        .unwrap_or(0xffffff)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn sample() -> Value {
        json!({
            "ok": true, "layout": null, "units": "mm", "origin": [10.0, 20.0], "box": [-5.0, -2.0, 5.0, 2.0],
            "layers": [{"name": "0", "color": "#ffffff", "off": false, "count": 3},
                       {"name": "HIDDEN", "color": "#ff0000", "off": true, "count": 1}],
            "batches": [
                {"kind": "line", "layer": 0, "color": "#ffffff", "lw": 0.25, "ops": [0, 1, 1, 4], "xy": [0, 0, 1, 0, 1, 1]},
                {"kind": "line", "layer": 1, "color": "#ff0000", "lw": 0.5, "ops": [0, 2, 3], "xy": [0, 0, 1, 1, 2, 0, 0, 0, 1, 1, 2, 2, 3, 3]},
                {"kind": "point", "layer": 0, "color": "#00ff00", "lw": 0, "xy": [1, 2, 3, 4]}
            ],
            "skipped": {"3DSOLID": 2}, "issues": 1, "truncated": false, "entities": 4
        })
    }

    #[test]
    fn parses_what_dxfview_writes() {
        let d = parse_drawing(&sample()).unwrap();
        assert_eq!(d.units.as_deref(), Some("mm"));
        assert_eq!(d.origin, [10.0, 20.0]);
        assert_eq!(d.bbox, Some([-5.0, -2.0, 5.0, 2.0]));
        assert_eq!(d.layers.len(), 2);
        assert!(d.layers[1].off);
        assert_eq!(d.batches.len(), 3);
        assert_eq!(
            d.batches[0].segs,
            vec![
                Seg::Move([0.0, 0.0]),
                Seg::Line([1.0, 0.0]),
                Seg::Line([1.0, 1.0]),
                Seg::Close
            ]
        );
        assert_eq!(
            d.batches[1].segs,
            vec![
                Seg::Move([0.0, 0.0]),
                Seg::Quad([1.0, 1.0], [2.0, 0.0]),
                Seg::Cubic([0.0, 0.0], [1.0, 1.0], [2.0, 2.0]),
            ]
        );
        assert_eq!(d.batches[2].points, vec![[1.0, 2.0], [3.0, 4.0]]);
        assert_eq!(d.skipped["3DSOLID"], 2);
        assert_eq!(d.issues, 1);
    }

    #[test]
    fn broken_commands_are_dropped_not_fatal() {
        // a cubic with too few coordinates and an unknown command
        let segs = segs_of(&[0, 3, 9, 1], &[0.0, 0.0, 1.0, 1.0, 2.0, 2.0]);
        assert_eq!(segs, vec![Seg::Move([0.0, 0.0])]);
    }

    #[test]
    fn error_result_carries_the_script_message() {
        let e = parse_drawing(&json!({"ok": false, "error": "Not a DXF"})).unwrap_err();
        assert_eq!(e, "Not a DXF");
        assert!(parse_drawing(&json!({})).is_err());
    }

    #[test]
    fn formats_numbers_for_the_step() {
        assert_eq!(fmt_step(115.38, 0.01), "115.38");
        assert_eq!(fmt_step(200.0, 0.01), "200");
        assert_eq!(fmt_step(0.001, 1.0), "0");
        assert_eq!(fmt_step(12.0, 10.0), "12");
    }

    #[test]
    fn colors_parse() {
        assert_eq!(hex_color("#ff8000"), 0xff8000);
        assert_eq!(hex_color("bad"), 0xffffff);
    }

    #[test]
    fn missing_file_is_gone_and_same_signature_is_unchanged() {
        let d = tempfile::tempdir().unwrap();
        let py = Path::new("/nonexistent-python");
        assert!(matches!(
            view_dxf(py, d.path(), "nope.dxf", None),
            DxfResult::Gone { .. }
        ));
        fs::write(d.path().join("a.dxf"), "0\nEOF\n").unwrap();
        let sig = signature(&d.path().join("a.dxf")).unwrap();
        assert_eq!(
            view_dxf(py, d.path(), "a.dxf", Some(&sig)),
            DxfResult::Unchanged { sig }
        );
        // an unreachable Python is reported, not a crash
        assert!(matches!(
            view_dxf(py, d.path(), "a.dxf", None),
            DxfResult::Failed { .. }
        ));
        assert!(matches!(
            view_dxf(py, d.path(), "../x.dxf", None),
            DxfResult::Failed { .. }
        ));
    }

    /// Real ezdxf: needs SOMA_PYTHON with soma installed (`cargo test -p soma-core real_dxf -- --ignored`).
    #[test]
    #[ignore]
    fn real_dxf_view() {
        let Some(py) = std::env::var_os("SOMA_PYTHON") else {
            return;
        };
        let d = tempfile::tempdir().unwrap();
        let script = "import ezdxf,sys\ndoc=ezdxf.new('R2010',setup=True)\nmsp=doc.modelspace()\nmsp.add_line((0,0),(10,0))\nmsp.add_circle((5,5),3)\ndoc.saveas(sys.argv[1])\n";
        let out = std::process::Command::new(&py)
            .args(["-c", script])
            .arg(d.path().join("t.dxf"))
            .output()
            .unwrap();
        assert!(out.status.success());
        match view_dxf(Path::new(&py), d.path(), "t.dxf", None) {
            DxfResult::Ok { drawing, .. } => {
                assert!(drawing.entities >= 2);
                assert!(!drawing.batches.is_empty());
                assert!(drawing.bbox.is_some());
            }
            other => panic!("{other:?}"),
        }
    }
}
