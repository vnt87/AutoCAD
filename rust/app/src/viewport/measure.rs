//! The measure tool of the native view (NATIVE-VIEWER.md Phase 3.3), a port of `measuretool.ts`: in measure mode a click picks a
//! vertex, an edge or a face (`viewer_rs::probe`), the exact numbers come from the Python measuring service through the app
//! (`ext` ops `measure_start`, `measure_prepare`, `measure_query`, answered by `ext_reply`), and the card (`panel_state
//! "measure"`) and the marks in the view show the result. The first click shows the element, the second the distance and angle
//! to the first, the third starts again.
//!
//! Not ported: a click on the cap of a section ("cannot be measured" note) and the pick of a rim of a section.

use super::*;
use crate::theme::{ACC, TX, c, ca};
use gpui::AnyElement;
use std::collections::HashMap;
use std::time::Instant;
use viewer_rs::glam::Vec3;
use viewer_rs::probe::{Probe, ProbeKind};
use viewer_rs::{FaceOverlay, LineSet};

/// A picked element, as the service wants it.
#[derive(Clone, Debug)]
pub(super) struct Hit {
    part: usize,
    part_id: String,
    kind: ProbeKind,
    id: i64,
    size: Option<f64>,
    point: Vec3,
}

impl Hit {
    fn same(&self, o: &Hit) -> bool {
        self.part == o.part && self.kind == o.kind && self.id == o.id
    }
}

/// What a request in flight is for (its sequence number says whether the answer is still wanted).
#[derive(Clone, Copy)]
enum Pending {
    Start(u64),
    Prepare(u64),
    Query(u64),
}

#[derive(Default)]
pub(super) struct MeasureUi {
    pub active: bool,
    a: Option<Hit>,
    b: Option<Hit>,
    result: Option<Value>,
    error: String,
    busy: bool,
    seq: u64,
    prep_seq: u64,
    warm: bool,
    note: String,
    /// What the preparation is doing, empty when ready.
    phase: String,
    prep_t0: Option<Instant>,
    /// A click is waiting for the preparation to end.
    query_wanted: bool,
    next_rid: u64,
    pending: HashMap<u64, Pending>,
    hover: Option<Hit>,
}

const ORANGE: [f32; 4] = [0.888, 0.323, 0.039, 1.0];
const SOFT: [f32; 4] = [0.78, 0.79, 0.8, 1.0];

/// 12345.6 as "12,345.60" (what `toLocaleString('en-US')` gives).
fn fix_to(v: f64, d: usize) -> String {
    let s = format!("{:.d$}", v.abs());
    let (int, frac) = s.split_once('.').map_or((s.as_str(), ""), |(a, b)| (a, b));
    let mut out = String::new();
    for (i, ch) in int.chars().enumerate() {
        if i > 0 && (int.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    if !frac.is_empty() {
        out.push('.');
        out.push_str(frac);
    }
    if v < 0.0 && out.chars().any(|c| c.is_ascii_digit() && c != '0') {
        out.insert(0, '-');
    }
    out
}

fn minus(s: String) -> String {
    s.replacen('-', "\u{2212}", 1)
}

fn f(v: &Value, k: &str) -> Option<f64> {
    v.get(k).and_then(Value::as_f64)
}

fn v3(v: &Value, k: &str) -> Option<[f64; 3]> {
    let a = v.get(k)?.as_array()?;
    Some([
        a.first()?.as_f64()?,
        a.get(1)?.as_f64()?,
        a.get(2)?.as_f64()?,
    ])
}

fn type_name(t: &str) -> String {
    match t {
        "BSPLINE" | "BEZIER" => "freeform".into(),
        "REVOLUTION" => "revolved".into(),
        "EXTRUSION" => "extruded".into(),
        "VERTEX" => "point".into(),
        other => other.to_lowercase(),
    }
}

/// "Face · plane" (inline: "face (plane)"), a vertex is only "Point".
fn what(i: &Value, inline: bool) -> String {
    let kind = i["kind"].as_str().unwrap_or("");
    let ty = type_name(i["type"].as_str().unwrap_or(""));
    match (kind, inline) {
        ("vertex", true) => "point".into(),
        ("vertex", false) => crate::i18n::tr("Point").to_string(),
        (_, true) => format!("{kind} ({ty})"),
        ("face", false) => format!("{} · {ty}", crate::i18n::tr("Face")),
        ("edge", false) => format!("{} · {ty}", crate::i18n::tr("Edge")),
        _ => ty,
    }
}

/// A direction in words: along an axis "+Z", else the components.
fn dir_text(d: [f64; 3]) -> String {
    let len = (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]).sqrt().max(1e-12);
    for i in 0..3 {
        if (d[i].abs() / len - 1.0).abs() < 1e-6 {
            return format!(
                "{}{}",
                if d[i] > 0.0 { '+' } else { '\u{2212}' },
                "XYZ".as_bytes()[i] as char
            );
        }
    }
    let t: Vec<String> = d
        .iter()
        .map(|x| {
            let s = format!("{:.3}", x / len);
            minus(s.trim_end_matches('0').trim_end_matches('.').to_string())
        })
        .collect();
    format!("({})", t.join(" · "))
}

fn f3(v: f64) -> String {
    format!("{:.3}", if v.abs() < 5e-4 { 0.0 } else { v })
}

fn vec_text(d: &[f64]) -> String {
    let t: Vec<String> = d
        .iter()
        .map(|x| {
            let x = if x.abs() < 5e-7 { 0.0 } else { *x };
            let s = format!("{x:.4}");
            s.trim_end_matches('0').trim_end_matches('.').to_string()
        })
        .collect();
    format!("({})", t.join(", "))
}

fn mid(a: [f64; 3], b: [f64; 3]) -> Vec3 {
    Vec3::new(
        ((a[0] + b[0]) / 2.0) as f32,
        ((a[1] + b[1]) / 2.0) as f32,
        ((a[2] + b[2]) / 2.0) as f32,
    )
}

impl Viewport {
    // ---- numbers in the units shown -------------------------------------------------------------------------------

    fn fix(&self, v: f64) -> String {
        if self.inch {
            fix_to(v / 25.4, (self.decimals + 2).min(6))
        } else {
            fix_to(v, self.decimals)
        }
    }

    fn mm(&self, v: f64) -> String {
        format!("{} {}", self.fix(v), if self.inch { "in" } else { "mm" })
    }

    fn mm2(&self, v: f64) -> String {
        if self.inch {
            format!(
                "{} in\u{b2}",
                fix_to(v / 645.16, (self.decimals + 2).min(6))
            )
        } else {
            format!("{} mm\u{b2}", fix_to(v, self.decimals))
        }
    }

    fn agent_len(&self, v: f64) -> String {
        if self.inch {
            format!("{} mm ({:.4} in)", f3(v), v / 25.4)
        } else {
            format!("{} mm", f3(v))
        }
    }

    fn agent_area(&self, v: f64) -> String {
        if self.inch {
            format!("{} mm\u{b2} ({:.4} in\u{b2})", f3(v), v / 645.16)
        } else {
            format!("{} mm\u{b2}", f3(v))
        }
    }

    fn coords(&self, p: [f64; 3]) -> String {
        (0..3)
            .map(|k| {
                let v = if p[k].abs() < 5e-4 { 0.0 } else { p[k] };
                format!("{} {}", "XYZ".as_bytes()[k] as char, minus(self.fix(v)))
            })
            .collect::<Vec<_>>()
            .join(" · ")
    }

    // ---- state ----------------------------------------------------------------------------------------------------

    pub(super) fn toggle_measure(&mut self, cx: &mut Context<Self>) {
        if self.scene.is_none() {
            return;
        }
        self.ms.active = !self.ms.active;
        self.measure_clear();
        if self.ms.active {
            self.measure_prepare();
        } else {
            self.measure_end_prepare();
        }
        self.sync_measure();
        self.post_selection_card();
        cx.notify();
    }

    pub(super) fn measure_clear(&mut self) {
        let m = &mut self.ms;
        m.a = None;
        m.b = None;
        m.result = None;
        m.error.clear();
        m.busy = false;
        m.seq += 1;
        m.hover = None;
        m.query_wanted = false;
    }

    pub(super) fn measure_end_prepare(&mut self) {
        self.ms.prep_seq += 1;
        self.ms.phase.clear();
        self.ms.prep_t0 = None;
    }

    fn measure_send(&mut self, op: &str, mut body: Value, pending: Pending) {
        self.ms.next_rid += 1;
        let rid = self.ms.next_rid;
        self.ms.pending.insert(rid, pending);
        body["type"] = json!("ext");
        body["op"] = json!(op);
        body["rid"] = json!(rid);
        body["source"] = self.source.clone();
        self.post(body);
    }

    /// Start the service and load the build (large assemblies take seconds); clicks can already be made.
    fn measure_prepare(&mut self) {
        self.measure_end_prepare();
        if self.build.is_none() {
            self.ms.error = crate::i18n::tr(
                "This version has no geometry to measure. Building it again helps.",
            )
            .to_string();
            return;
        }
        self.ms.phase = crate::i18n::tr("Starting the measuring service …").to_string();
        self.ms.prep_t0 = Some(Instant::now());
        let seq = self.ms.prep_seq;
        self.measure_send("measure_start", json!({}), Pending::Start(seq));
    }

    /// A new build or another version: the ids no longer hold.
    pub(super) fn measure_reset_for_model(&mut self) {
        if !self.ms.active {
            return;
        }
        self.measure_clear();
        self.measure_prepare();
        self.sync_measure();
    }

    fn measure_again(&mut self) {
        self.measure_clear();
        self.sync_measure();
    }

    // ---- clicks ---------------------------------------------------------------------------------------------------

    fn probe_hit(&mut self, pos: Point<Pixels>) -> Option<Hit> {
        let (x, y) = self.frame_px(pos);
        let (w, h) = self.view_px();
        let scene = self.scene.as_mut()?;
        let p: Probe = scene.probe(x, y, w, h)?;
        Some(Hit {
            part: p.part,
            part_id: scene.model.parts[p.part].id.clone(),
            kind: p.kind,
            id: p.id,
            size: p.size,
            point: p.point,
        })
    }

    pub(super) fn measure_click(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        self.ms.note.clear();
        let hit = self.probe_hit(pos);
        let Some(h) = hit else {
            // beside everything: from the start
            if self.ms.a.is_some() {
                self.measure_again();
            } else {
                self.post_measure_card();
            }
            return cx.notify();
        };
        let same_as_a = self
            .ms
            .a
            .as_ref()
            .is_some_and(|a| self.ms.b.is_none() && a.same(&h));
        if self.ms.a.is_none() || self.ms.b.is_some() || same_as_a {
            self.ms.a = Some(h);
            self.ms.b = None;
        } else {
            self.ms.b = Some(h);
        }
        self.ms.result = None;
        self.ms.error.clear();
        self.sync_measure();
        self.measure_query();
        cx.notify();
    }

    pub(super) fn measure_hover(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        let hit = self.probe_hit(pos);
        let same = match (&hit, &self.ms.hover) {
            (Some(a), Some(b)) => a.same(b),
            (None, None) => true,
            _ => false,
        };
        if same {
            return;
        }
        self.ms.hover = hit;
        self.sync_measure();
        cx.notify();
    }

    /// Escape: first drop the measurement, then leave the mode.
    pub(super) fn measure_escape(&mut self, cx: &mut Context<Self>) {
        if self.ms.a.is_some() {
            self.measure_again();
        } else {
            self.toggle_measure(cx);
        }
        cx.notify();
    }

    fn measure_query(&mut self) {
        if self.build.is_none() {
            self.ms.error = crate::i18n::tr(
                "This version has no geometry to measure. Building it again helps.",
            )
            .to_string();
            return self.post_measure_card();
        }
        self.ms.seq += 1;
        self.ms.busy = true;
        // the service may still be loading: the answer to the preparation sends the query
        if !self.ms.phase.is_empty() {
            self.ms.query_wanted = true;
            return self.post_measure_card();
        }
        self.measure_send_query();
        self.post_measure_card();
    }

    fn measure_send_query(&mut self) {
        let ent = |h: &Hit| {
            let mut e = json!({
                "part": h.part_id, "kind": h.kind.name(), "id": h.id,
                "point": [h.point.x, h.point.y, h.point.z],
            });
            if let Some(s) = h.size {
                e["check"] = json!(s);
            }
            e
        };
        let (Some(a), build) = (self.ms.a.clone(), self.build.clone()) else {
            return;
        };
        let mut req = json!({"build": build, "a": ent(&a)});
        if let Some(b) = &self.ms.b {
            req["b"] = ent(b);
        }
        let seq = self.ms.seq;
        self.measure_send("measure_query", json!({"req": req}), Pending::Query(seq));
    }

    /// An answer of the service (`ext_reply`).
    pub(super) fn measure_reply(&mut self, rid: u64, resp: &Value, cx: &mut Context<Self>) {
        let Some(p) = self.ms.pending.remove(&rid) else {
            return;
        };
        let ok = resp["ok"].as_bool().unwrap_or(false);
        let stale = resp["stale"].as_bool().unwrap_or(false);
        let rebuilt = resp["rebuilt"].as_bool().unwrap_or(false);
        let error = resp["error"].as_str().map(String::from);
        match p {
            Pending::Start(seq) => {
                if seq != self.ms.prep_seq {
                    return;
                }
                if ok {
                    self.ms.phase = crate::i18n::tr("Loading geometry …").to_string();
                    let build = self.build.clone();
                    self.measure_send(
                        "measure_prepare",
                        json!({"build": build}),
                        Pending::Prepare(seq),
                    );
                } else {
                    if !stale && self.ms.a.is_none() {
                        self.ms.error = error.unwrap_or_else(|| {
                            crate::i18n::tr("The measuring service could not be prepared.")
                                .to_string()
                        });
                    }
                    self.measure_end_prepare();
                    self.ms.query_wanted = false;
                    self.ms.busy = false;
                }
            }
            Pending::Prepare(seq) => {
                if seq != self.ms.prep_seq {
                    return;
                }
                if rebuilt {
                    self.ms.note = crate::i18n::tr(
                        "The model was rebuilt outside the app (for example by the agent). The new version is loaded now, please click again.",
                    )
                    .to_string();
                } else if ok {
                    self.ms.warm = true;
                } else if !stale && self.ms.a.is_none() {
                    self.ms.error = error.unwrap_or_else(|| {
                        crate::i18n::tr("The measuring service could not be prepared.").to_string()
                    });
                }
                self.measure_end_prepare();
                if std::mem::take(&mut self.ms.query_wanted) && ok {
                    self.measure_send_query();
                } else {
                    self.ms.busy = false;
                }
            }
            Pending::Query(seq) => {
                if seq != self.ms.seq {
                    return;
                }
                self.ms.busy = false;
                self.ms.warm = true;
                if ok && !resp["result"].is_null() {
                    self.ms.result = Some(resp["result"].clone());
                } else if rebuilt {
                    self.ms.a = None;
                    self.ms.b = None;
                    self.ms.note = crate::i18n::tr(
                        "The model was rebuilt outside the app (for example by the agent). The new version is loaded now, please click again.",
                    )
                    .to_string();
                } else {
                    self.ms.error = error
                        .unwrap_or_else(|| crate::i18n::tr("The measurement failed.").to_string());
                    if stale {
                        self.ms.a = None;
                        self.ms.b = None;
                    }
                }
            }
        }
        self.sync_measure();
        cx.notify();
    }

    // ---- what the result says -------------------------------------------------------------------------------------

    /// The main figure of a pair: the distance of parallel planes or axes, of a point to a plane, axis or line, between two
    /// points, else the shortest distance. Returns the label and which span of `pair` it is.
    fn primary(r: &Value) -> Option<(String, &'static str)> {
        let p = r.get("pair").filter(|p| !p.is_null())?;
        let has = |k: &str| p.get(k).is_some_and(|v| !v.is_null());
        let circles = r["a"]["type"] == "CIRCLE" && r["b"]["type"] == "CIRCLE";
        Some(if has("planes") {
            (
                crate::i18n::tr("Distance between planes").to_string(),
                "planes",
            )
        } else if has("axes") {
            (
                if circles {
                    crate::i18n::tr("Distance between centers").to_string()
                } else {
                    crate::i18n::tr("Distance between axes").to_string()
                },
                "axes",
            )
        } else if has("toPlane") {
            (crate::i18n::tr("Distance to plane").to_string(), "toPlane")
        } else if has("toAxis") {
            (crate::i18n::tr("Distance to axis").to_string(), "toAxis")
        } else if has("toLine") {
            (crate::i18n::tr("Distance to line").to_string(), "toLine")
        } else if r["a"]["kind"] == "vertex" && r["b"]["kind"] == "vertex" && has("points") {
            (
                crate::i18n::tr("Distance between points").to_string(),
                "points",
            )
        } else {
            (crate::i18n::tr("Shortest distance").to_string(), "min")
        })
    }

    /// The figure shown at a single element: a point's position, a hole's diameter, an edge's length, a face's area.
    fn headline(&self, i: &Value) -> Option<String> {
        let ty = i["type"].as_str().unwrap_or("");
        if i["kind"] == "vertex" {
            return v3(i, "point").map(|p| self.coords(p));
        }
        if let Some(r) = f(i, "radius").filter(|_| ["CYLINDER", "CIRCLE", "SPHERE"].contains(&ty)) {
            return Some(format!("Ø {}", self.mm(2.0 * r)));
        }
        if i["kind"] == "edge" {
            if let Some(l) = f(i, "length") {
                return Some(self.mm(l));
            }
        }
        f(i, "area").map(|a| self.mm2(a))
    }

    // ---- the card -------------------------------------------------------------------------------------------------

    fn row(label: String, value: String) -> Value {
        json!({"k": "row", "label": label, "value": value})
    }

    fn entity_rows(&self, i: &Value, with_part: bool) -> Vec<Value> {
        let name = i["name"].as_str().or(i["part"].as_str()).unwrap_or("");
        let mut rows = vec![json!({"k": "title", "what": what(i, false), "name": name})];
        if i["kind"] == "vertex" {
            if let Some(p) = v3(i, "point") {
                for k in 0..3 {
                    let v = if p[k].abs() < 5e-4 { 0.0 } else { p[k] };
                    rows.push(Self::row(["X", "Y", "Z"][k].to_string(), minus(self.mm(v))));
                }
            }
        }
        if let Some(r) = f(i, "radius") {
            rows.push(Self::row(
                crate::i18n::tr("Diameter").to_string(),
                format!("Ø {}", self.mm(2.0 * r)),
            ));
            rows.push(Self::row(crate::i18n::tr("Radius").to_string(), self.mm(r)));
        }
        if let (Some(a), Some(b)) = (f(i, "majorRadius"), f(i, "minorRadius")) {
            rows.push(Self::row(
                crate::i18n::tr("Radii").to_string(),
                format!("{} · {}", self.mm(a), self.mm(b)),
            ));
        }
        if let Some(a) = f(i, "semiAngle") {
            rows.push(Self::row(
                crate::i18n::tr("Half angle").to_string(),
                deg(a.abs()),
            ));
        }
        if let Some(d) = i.get("axis").and_then(|a| v3(a, "dir")) {
            rows.push(Self::row(crate::i18n::tr("Axis").to_string(), dir_text(d)));
        }
        if let Some(d) = v3(i, "normal") {
            rows.push(Self::row(
                crate::i18n::tr("Normal").to_string(),
                dir_text(d),
            ));
        }
        if let Some(d) = v3(i, "dir") {
            rows.push(Self::row(
                crate::i18n::tr("Direction").to_string(),
                dir_text(d),
            ));
        }
        if i["kind"] == "edge" {
            if let Some(l) = f(i, "length") {
                let arc = i["type"] == "CIRCLE" && i["closed"] == false;
                rows.push(Self::row(
                    if arc {
                        crate::i18n::tr("Arc length").to_string()
                    } else {
                        crate::i18n::tr("Length").to_string()
                    },
                    self.mm(l),
                ));
            }
        }
        if let Some(a) = f(i, "area") {
            rows.push(Self::row(crate::i18n::tr("Area").to_string(), self.mm2(a)));
        }
        if with_part {
            let size = self.scene.as_ref().and_then(|s| {
                let id = i["part"].as_str()?;
                let p = s.model.parts.iter().find(|p| p.id == id)?;
                let d = p.bbox.1 - p.bbox.0;
                Some([d.x as f64, d.y as f64, d.z as f64])
            });
            if let Some(d) = size {
                rows.push(json!({"k": "sep"}));
                rows.push(Self::row(
                    crate::i18n::tr("Part (X × Y × Z)").to_string(),
                    format!(
                        "{} {}",
                        d.iter()
                            .map(|v| self.fix(*v))
                            .collect::<Vec<_>>()
                            .join(" × "),
                        if self.inch { "in" } else { "mm" }
                    ),
                ));
            }
        }
        rows
    }

    fn entity_line(&self, tag: &str, i: &Value) -> Value {
        let name = i["name"].as_str().or(i["part"].as_str()).unwrap_or("");
        let value = self
            .headline(i)
            .map(|v| format!(" · {v}"))
            .unwrap_or_default();
        json!({"k": "ent", "tag": tag, "t": format!("{} · {name}{value}", what(i, true))})
    }

    pub(super) fn measure_snap(&self) -> Value {
        let m = &self.ms;
        if !m.active {
            return json!({"visible": false, "rows": [], "again": {"disabled": true}, "agent": {"disabled": true}});
        }
        let hint = |t: String| json!({"k": "hint", "t": t, "warn": false});
        let mut rows: Vec<Value> = Vec::new();
        if !m.phase.is_empty() {
            let secs = m.prep_t0.map_or(0, |t| t.elapsed().as_secs());
            rows.push(json!({"k": "load", "phase": m.phase, "time": if secs > 0 { format!("{secs} s") } else { String::new() }}));
        }
        if !m.error.is_empty() && !m.busy {
            rows.push(json!({"k": "err", "t": m.error}));
        } else if m.a.is_none() {
            rows.push(hint(crate::i18n::tr("Click a point, an edge or a face. A second click measures distance and angle to the first.").to_string()));
        } else if m.busy {
            rows.push(hint(if !m.phase.is_empty() {
                crate::i18n::tr("Measuring as soon as the geometry is loaded.").to_string()
            } else if m.warm {
                crate::i18n::tr("Measuring …").to_string()
            } else {
                crate::i18n::tr("Measuring … The first time, the measuring service starts, which takes a few seconds.").to_string()
            }));
        } else if let Some(r) = m.result.as_ref().filter(|r| r["b"].is_null()) {
            rows.extend(self.entity_rows(&r["a"], true));
            rows.push(hint(
                crate::i18n::tr("Click a second element for distance and angle.").to_string(),
            ));
        } else if let Some(r) = m
            .result
            .as_ref()
            .filter(|r| !r["b"].is_null() && !r["pair"].is_null())
        {
            let p = &r["pair"];
            let (label, key) = Self::primary(r).unwrap_or_default();
            let main = &p[key];
            let value = f(main, "value").unwrap_or(0.0);
            rows.push(json!({"k": "main", "label": label, "value": self.mm(value)}));
            let min = f(&p["min"], "value").unwrap_or(0.0);
            if key != "min" && (value - min).abs() > 5e-4 {
                rows.push(Self::row(
                    crate::i18n::tr("Shortest distance").to_string(),
                    self.mm(min),
                ));
            }
            if !p["points"].is_null() {
                if key != "points" {
                    rows.push(Self::row(
                        crate::i18n::tr("Point to point").to_string(),
                        self.mm(f(&p["points"], "value").unwrap_or(0.0)),
                    ));
                }
                let d = v3(&p["points"], "delta").unwrap_or([0.0; 3]);
                let t: Vec<String> = (0..3)
                    .map(|k| format!("Δ{} {}", "XYZ".as_bytes()[k] as char, minus(self.fix(d[k]))))
                    .collect();
                rows.push(json!({"k": "sub", "t": t.join(" · ")}));
            }
            if let Some(a) = f(p, "angle") {
                rows.push(Self::row(
                    crate::i18n::tr("Angle").to_string(),
                    if a < 1e-6 {
                        crate::i18n::tr("0° (parallel)").to_string()
                    } else {
                        deg(a)
                    },
                ));
            }
            rows.push(json!({"k": "sep"}));
            rows.push(self.entity_line("A", &r["a"]));
            rows.push(self.entity_line("B", &r["b"]));
        }
        if !m.note.is_empty() {
            rows.push(json!({"k": "hint", "t": m.note, "warn": true}));
        }
        json!({
            "visible": true, "rows": rows,
            "again": {"disabled": m.a.is_none()},
            "agent": {"disabled": m.result.is_none()},
        })
    }

    pub(super) fn post_measure_card(&self) {
        self.post(json!({
            "type": "ext", "op": "panel_state", "id": "measure", "state": self.measure_snap(),
        }));
    }

    /// The text for the agent's input (`MeasureTool.agentText`): numbers with a point and three decimals.
    pub(super) fn measure_agent_text(&self) -> Option<String> {
        let r = self.ms.result.as_ref()?;
        let desc = |i: &Value| {
            format!(
                "part \"{}\" {}",
                i["name"].as_str().or(i["part"].as_str()).unwrap_or(""),
                what(i, true)
            )
        };
        let facts = |i: &Value| -> Vec<String> {
            let mut out = Vec::new();
            if i["kind"] == "vertex" {
                if let Some(p) = v3(i, "point") {
                    let pt = vec_text(&p.map(|v| (v * 1000.0).round() / 1000.0));
                    return vec![if self.inch {
                        format!(
                            "position {pt} mm = {} in",
                            vec_text(&p.map(|v| (v / 25.4 * 1e4).round() / 1e4))
                        )
                    } else {
                        format!("position {pt}")
                    }];
                }
            }
            if let Some(r) = f(i, "radius") {
                out.push(format!("diameter {}", self.agent_len(2.0 * r)));
            }
            if let Some(a) = i.get("axis") {
                if let (Some(d), Some(p)) = (v3(a, "dir"), v3(a, "point")) {
                    out.push(format!("axis {} through {}", vec_text(&d), vec_text(&p)));
                }
            }
            if let Some(n) = v3(i, "normal") {
                out.push(format!("normal {}", vec_text(&n)));
            }
            if let Some(d) = v3(i, "dir") {
                out.push(format!("direction {}", vec_text(&d)));
            }
            if i["kind"] == "edge" {
                if let Some(l) = f(i, "length") {
                    out.push(format!("length {}", self.agent_len(l)));
                }
            }
            if let Some(a) = f(i, "area") {
                out.push(format!("area {}", self.agent_area(a)));
            }
            if let Some(p) = v3(i, "point") {
                out.push(format!(
                    "clicked at {}",
                    vec_text(&p.map(|v| (v * 1000.0).round() / 1000.0))
                ));
            }
            out
        };
        if r["b"].is_null() || r["pair"].is_null() {
            return Some(format!(
                "[Measurement: {}, {}] ",
                desc(&r["a"]),
                facts(&r["a"]).join(", ")
            ));
        }
        let p = &r["pair"];
        let (label, key) = Self::primary(r)?;
        let main = f(&p[key], "value").unwrap_or(0.0);
        let mut out = vec![format!("{label} {}", self.agent_len(main))];
        let min = f(&p["min"], "value").unwrap_or(0.0);
        if key != "min" && (main - min).abs() > 5e-4 {
            out.push(format!("shortest distance {}", self.agent_len(min)));
        }
        if !p["points"].is_null() {
            let d = v3(&p["points"], "delta").unwrap_or([0.0; 3]);
            let delta = format!("dX {}, dY {}, dZ {}", f3(d[0]), f3(d[1]), f3(d[2]));
            if key == "points" {
                out.push(delta);
            } else {
                out.push(format!(
                    "point to point {} ({delta})",
                    self.agent_len(f(&p["points"], "value").unwrap_or(0.0))
                ));
            }
        }
        if let Some(a) = f(p, "angle") {
            out.push(format!("angle {a:.1}°"));
        }
        Some(format!(
            "[Measurement: {} and {}: {}] ",
            desc(&r["a"]),
            desc(&r["b"]),
            out.join(", ")
        ))
    }

    /// The card's buttons.
    pub(super) fn measure_cmd(&mut self, cmd: &str, cx: &mut Context<Self>) {
        match cmd {
            "close" => self.toggle_measure(cx),
            "again" => self.measure_again(),
            "agent" => {
                if let Some(t) = self.measure_agent_text() {
                    self.post(json!({"type": "insert", "text": t}));
                }
            }
            _ => return,
        }
        cx.notify();
    }

    // ---- the marks in the view ------------------------------------------------------------------------------------

    /// The segments, vertices and label the result adds: `(primary line, secondary line)` pairs in model space, plus the
    /// label's place and text.
    fn marks(&self) -> (Vec<(Vec3, Vec3, bool)>, Option<(Vec3, String)>) {
        let mut lines = Vec::new();
        let Some(r) = &self.ms.result else {
            return (lines, None);
        };
        let p3 = |s: &Value| -> Option<[f64; 3]> {
            let a = s.as_array()?;
            Some([
                a.first()?.as_f64()?,
                a.get(1)?.as_f64()?,
                a.get(2)?.as_f64()?,
            ])
        };
        let to_v = |a: [f64; 3]| Vec3::new(a[0] as f32, a[1] as f32, a[2] as f32);
        if let Some((_, key)) = Self::primary(r) {
            let span = &r["pair"][key];
            if let (Some(a), Some(b)) = (p3(&span["p1"]), p3(&span["p2"])) {
                lines.push((to_v(a), to_v(b), true));
                let text = self.mm(f(span, "value").unwrap_or(0.0));
                let pts = &r["pair"]["points"];
                if let (Some(pa), Some(pb)) = (p3(&pts["p1"]), p3(&pts["p2"])) {
                    let same = |x: [f64; 3], y: [f64; 3]| {
                        ((x[0] - y[0]).powi(2) + (x[1] - y[1]).powi(2) + (x[2] - y[2]).powi(2))
                            .sqrt()
                            < 1e-3
                    };
                    if !(same(pa, a) && same(pb, b)) {
                        lines.push((to_v(pa), to_v(pb), false));
                    }
                }
                return (lines, Some((mid(a, b), text)));
            }
        }
        let text = self.headline(&r["a"]);
        let at = if r["a"]["type"] == "CIRCLE" {
            p3(&r["a"]["center"])
        } else {
            None
        }
        .or_else(|| p3(&r["a"]["point"]))
        .map(to_v)
        .or_else(|| self.ms.a.as_ref().map(|a| a.point));
        (lines, at.zip(text))
    }

    /// Puts the hover, the picked elements and the lines into the scene (and re-posts the card).
    pub(super) fn sync_measure(&mut self) {
        self.post_measure_card();
        let hover = self.ms.hover.clone();
        let picked: Vec<Hit> = [self.ms.a.clone(), self.ms.b.clone()]
            .into_iter()
            .flatten()
            .collect();
        let active = self.ms.active;
        if let Some(scene) = &mut self.scene {
            scene.extra_overlays.clear();
            if active {
                let mut add = |h: &Hit, color: [f32; 4]| {
                    if h.kind == ProbeKind::Face {
                        if let Some((s, n)) = scene.face_triangles(h.part, h.id) {
                            scene.extra_overlays.push(FaceOverlay {
                                part: h.part,
                                tri_start: s,
                                tri_count: n,
                                color,
                            });
                        }
                    }
                };
                if let Some(h) = &hover {
                    add(h, [1.0, 1.0, 1.0, 0.22]);
                }
                for h in &picked {
                    add(h, [ORANGE[0], ORANGE[1], ORANGE[2], 0.5]);
                }
            }
        }
        self.sync_lines();
    }

    /// The line sets the measure tool adds (picked and hovered edges, the distance lines).
    pub(super) fn measure_line_sets(&self) -> Vec<LineSet> {
        let mut out = Vec::new();
        if !self.ms.active {
            return out;
        }
        let Some(scene) = &self.scene else {
            return out;
        };
        let mut edge = |h: &Hit, color: [f32; 4]| {
            if h.kind == ProbeKind::Edge {
                let points = scene.edge_segments(h.part, h.id);
                if !points.is_empty() {
                    out.push(LineSet { points, color });
                }
            }
        };
        if let Some(h) = &self.ms.hover {
            edge(h, [1.0, 1.0, 1.0, 1.0]);
        }
        for h in [&self.ms.a, &self.ms.b].into_iter().flatten() {
            edge(h, ORANGE);
        }
        let (lines, _) = self.marks();
        for (a, b, primary) in lines {
            out.push(LineSet {
                points: vec![a, b],
                color: if primary { ORANGE } else { SOFT },
            });
        }
        out
    }

    /// Dots and the value, drawn by GPUI over the view.
    pub(super) fn measure_overlay(&self) -> Vec<AnyElement> {
        let mut out = Vec::new();
        if !self.ms.active {
            return out;
        }
        let Some(scene) = &self.scene else {
            return out;
        };
        let (w, h) = self.view_px();
        let to_screen = |p: Vec3| {
            scene
                .camera
                .project(p, w, h)
                .map(|(sx, sy, _)| (px(sx * w / self.scale), px(sy * h / self.scale)))
        };
        let dot = |at: (Pixels, Pixels), color: u32, size: f32| {
            div()
                .absolute()
                .left(at.0 - px(size / 2.))
                .top(at.1 - px(size / 2.))
                .size(px(size))
                .rounded_full()
                .bg(c(color))
                .border_1()
                .border_color(gpui::white())
                .into_any_element()
        };
        let mut dots: Vec<(Vec3, u32, f32)> = Vec::new();
        if let Some(hv) = &self.ms.hover {
            if hv.kind == ProbeKind::Vertex {
                if let Some(p) = scene.vertex_world(hv.part, hv.id) {
                    dots.push((p, TX, 9.0));
                }
            }
        }
        for hit in [&self.ms.a, &self.ms.b].into_iter().flatten() {
            if hit.kind == ProbeKind::Vertex {
                if let Some(p) = scene.vertex_world(hit.part, hit.id) {
                    dots.push((p, ACC, 11.0));
                }
            }
        }
        if let Some(r) = &self.ms.result {
            for k in ["a", "b"] {
                if let Some(p) = v3(&r[k], "point") {
                    dots.push((Vec3::new(p[0] as f32, p[1] as f32, p[2] as f32), ACC, 7.0));
                }
            }
        }
        for (p, color, size) in dots {
            if let Some(at) = to_screen(p) {
                out.push(dot(at, color, size));
            }
        }
        if let Some((at, text)) = self.marks().1 {
            if let Some((x, y)) = to_screen(at) {
                out.push(
                    div()
                        .absolute()
                        .left(x + px(8.))
                        .top(y - px(24.))
                        .px(px(8.))
                        .py(px(3.))
                        .rounded(px(6.))
                        .bg(ca(0x121417, 0.92))
                        .border_1()
                        .border_color(c(ACC))
                        .text_size(px(12.))
                        .text_color(c(TX))
                        .child(text)
                        .into_any_element(),
                );
            }
        }
        out
    }

    /// The Measure button of the dock.
    pub(super) fn dock_measure(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let on = self.ms.active;
        self.dock_button("dock-measure", "ruler", "Measure", on, cx, |t, cx| {
            t.toggle_measure(cx)
        })
    }
}

fn deg(v: f64) -> String {
    let s = format!("{v:.1}");
    format!("{}°", s.trim_end_matches('0').trim_end_matches('.'))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn numbers_are_grouped_and_a_negative_zero_loses_its_sign() {
        assert_eq!(fix_to(12345.6, 2), "12,345.60");
        assert_eq!(fix_to(-0.0001, 2), "0.00");
        assert_eq!(fix_to(-5.0, 1), "-5.0");
        assert_eq!(minus("-5.0".into()), "\u{2212}5.0");
    }

    #[test]
    fn directions_along_an_axis_are_named() {
        assert_eq!(dir_text([0.0, 0.0, 2.0]), "+Z");
        assert_eq!(dir_text([-3.0, 0.0, 0.0]), "\u{2212}X");
        assert_eq!(dir_text([1.0, 1.0, 0.0]), "(0.707 · 0.707 · 0)");
    }

    #[test]
    fn the_main_figure_of_a_pair_follows_the_page_order() {
        let r = json!({"a": {"kind": "face", "type": "PLANE"}, "b": {"kind": "face", "type": "PLANE"},
            "pair": {"planes": {"value": 3.0}, "min": {"value": 3.0}}});
        assert_eq!(
            Viewport::primary(&r),
            Some(("Distance between planes".to_string(), "planes"))
        );
        let r = json!({"a": {"kind": "vertex"}, "b": {"kind": "vertex"}, "pair": {"points": {"value": 1.0}, "min": {"value": 1.0}}});
        assert_eq!(Viewport::primary(&r).unwrap().1, "points");
        let r =
            json!({"a": {"kind": "edge"}, "b": {"kind": "face"}, "pair": {"min": {"value": 1.0}}});
        assert_eq!(Viewport::primary(&r).unwrap().1, "min");
        assert_eq!(
            Viewport::primary(&json!({"a": {}, "b": null, "pair": null})),
            None
        );
    }

    #[test]
    fn what_names_the_element() {
        let i = json!({"kind": "face", "type": "CYLINDER"});
        assert_eq!(what(&i, true), "face (cylinder)");
        assert_eq!(
            what(&json!({"kind": "vertex", "type": "VERTEX"}), true),
            "point"
        );
    }
}
