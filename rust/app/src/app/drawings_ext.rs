//! What the Drawings view adds to the sheet picture (`drawings.ts` and `drawlink.ts` of the Electron app):
//!   - hover and click on a view or a dimension of the sheet: the thing is marked on the sheet, the model shows it in 3D
//!     (`drawing_view` / `drawing_dim` messages to the viewer, `tools2.ts` runs the reused `DrawingLink`), and a card with
//!     "Code" and "Send to agent" sits under the picture (D04, D07)
//!   - the Views, Dimensions and Warnings lists are clickable the same way, a warning opens its line in the code (D03)
//!   - "Send sheet to agent": the sheet and its warnings as one line for the agent (D07)
//!   - "One sheet / All sheets" and "Fit width" (D01, D06)
//!
//! Sheet coordinates: the DXF a sheet is drawn from is in sheet millimetres (`Sheet` writes `units=4`), the picture's
//! points are relative to the drawing's `origin`, so a point of the sheet is `origin + relative`. The index's boxes
//! (`bbox` of a view, `textBox` of a dimension, `box` of a warning) are in the same millimetres.
//!
//! The state lives in a thread-local, not in `SomaApp`: the drawing views are drawn on the main thread only and the
//! pictures of other sheets are `Rc`s.

use super::drawings_view::{DxfView, paint_dxf};
use super::import::{chip, tool_btn};
use super::*;
use crate::theme::{ACC, ACC_TX, ERR, LINE, S2, S3, TX, TX2, TX3, WARN, c};
use gpui::{Bounds, FontWeight, PathBuilder, Pixels, canvas, div, point, px, rgb};
use serde_json::{Value, json};
use soma_core::dxf::{self, DxfDrawing, DxfResult};
use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

const MM_PER_INCH: f64 = 25.4;
/// How many sheets are read at once in the all-sheets view (each read is a Python process).
const MAX_LOADING: usize = 2;
const PAGE_H: f32 = 230.0;

/// A view or a dimension of a sheet, by its place in the index's lists.
#[derive(Debug, Clone, PartialEq)]
pub enum Hit {
    View(usize),
    Dim(usize),
}

/// The selection and hover on one sheet.
#[derive(Debug, Clone, PartialEq)]
pub struct Marked {
    pub sheet: String,
    pub hit: Hit,
}

/// One sheet's picture in the all-sheets view.
struct Page {
    /// The sheet's file and build time: a rebuilt sheet is read again.
    key: String,
    result: Option<Result<Rc<DxfDrawing>, String>>,
    loading: bool,
    view: Rc<RefCell<DxfView>>,
}

#[derive(Default)]
struct Ext {
    hover: Option<Marked>,
    sel: Option<Marked>,
    /// The viewer's remark about the shown view ("A stepped section cannot be shown as one plane").
    hint: Option<String>,
    all: bool,
    pages: HashMap<String, Page>,
}

thread_local! {
    static EXT: RefCell<Ext> = RefCell::new(Ext::default());
}

fn ext<R>(f: impl FnOnce(&mut Ext) -> R) -> R {
    EXT.with(|e| f(&mut e.borrow_mut()))
}

// ---- pure parts: geometry and the lines for the agent ----------------------------------------------------------------

fn boxed(v: &Value) -> Option<[f64; 4]> {
    let a = v.as_array()?;
    if a.len() < 4 {
        return None;
    }
    Some([
        a[0].as_f64()?,
        a[1].as_f64()?,
        a[2].as_f64()?,
        a[3].as_f64()?,
    ])
}

fn area(b: &[f64; 4]) -> f64 {
    (b[2] - b[0]).max(0.0) * (b[3] - b[1]).max(0.0)
}

fn inside(b: &[f64; 4], x: f64, y: f64, pad: f64) -> bool {
    x >= b[0] - pad && x <= b[2] + pad && y >= b[1] - pad && y <= b[3] + pad
}

/// The box a dimension answers to: only its text, because dimension and extension lines often run over other
/// dimensions and over the view.
fn dim_box(d: &Value) -> Option<[f64; 4]> {
    boxed(&d["textBox"]).or_else(|| boxed(&d["box"]))
}

/// What lies at a point of the sheet (mm): dimensions before views, the smaller before the larger.
pub fn hit_at(sheet: &Value, x: f64, y: f64) -> Option<Hit> {
    let mut best: Option<(Hit, f64)> = None;
    for (i, d) in sheet["dims"].as_array().into_iter().flatten().enumerate() {
        let Some(b) = dim_box(d) else { continue };
        if !inside(&b, x, y, 0.5) {
            continue;
        }
        if best.as_ref().is_none_or(|(_, a)| area(&b) < *a) {
            best = Some((Hit::Dim(i), area(&b)));
        }
    }
    if let Some((h, _)) = best {
        return Some(h);
    }
    for (i, v) in sheet["views"].as_array().into_iter().flatten().enumerate() {
        let Some(b) = boxed(&v["bbox"]) else { continue };
        if !inside(&b, x, y, 2.0) {
            continue;
        }
        if best.as_ref().is_none_or(|(_, a)| area(&b) < *a) {
            best = Some((Hit::View(i), area(&b)));
        }
    }
    best.map(|(h, _)| h)
}

/// The box of a hit on the sheet (mm), with a little air around it.
pub fn hit_box(sheet: &Value, hit: &Hit) -> Option<[f64; 4]> {
    let pad = 1.2;
    let b = match hit {
        Hit::Dim(i) => dim_box(&sheet["dims"][*i])?,
        Hit::View(i) => boxed(&sheet["views"][*i]["bbox"])?,
    };
    Some([b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad])
}

fn fmt3(v: f64) -> String {
    let v = if v.abs() < 5e-5 { 0.0 } else { v };
    let s = format!("{v:.3}");
    s.trim_end_matches('0').trim_end_matches('.').to_string()
}

fn inches(mm: f64) -> String {
    format!(
        "{:.3}",
        if mm.abs() < 5e-4 {
            0.0
        } else {
            mm / MM_PER_INCH
        }
    )
}

fn where_(file: Option<&str>, line: Option<i64>) -> String {
    match (file, line) {
        (Some(f), Some(l)) if l > 0 => crate::tf!("{} line {}", f, l),
        (Some(f), _) => f.to_string(),
        _ => String::new(),
    }
}

fn plural(n: usize, w: &str) -> String {
    format!("{n} {w}{}", if n == 1 { "" } else { "s" })
}

/// The measured value of a dimension in the units of its sheet (index values are mm, angles degrees).
pub fn measured(d: &Value, units: &str) -> String {
    let v = d["value"].as_f64().unwrap_or(0.0);
    if d["kind"] == "angle" {
        format!("{}\u{b0}", fmt3(v))
    } else if units == "in" {
        format!("{} in", inches(v))
    } else {
        format!("{} mm", fmt3(v))
    }
}

/// The line for the agent about a whole sheet: where it comes from, the PDF, whether it is old, the warnings.
pub fn sheet_note(e: &Value) -> String {
    let warns = e["warnings"].as_array().cloned().unwrap_or_default();
    let warn = if warns.is_empty() {
        String::new()
    } else {
        let texts: Vec<String> = warns
            .iter()
            .map(|w| {
                let line = w["line"]
                    .as_i64()
                    .map(|l| format!(" (line {l})"))
                    .unwrap_or_default();
                format!("{}{line}", w["message"].as_str().unwrap_or(""))
            })
            .collect();
        format!(", {}: {}", plural(warns.len(), "warning"), texts.join("; "))
    };
    let pdf = e["pdf"].as_str().unwrap_or("");
    let src = where_(e["file"].as_str(), e["line"].as_i64());
    format!(
        "[Drawing: \"{}\" ({}), {}{}{}] ",
        e["name"].as_str().unwrap_or(""),
        if src.is_empty() { pdf.to_string() } else { src },
        pdf,
        if e["stale"] == true {
            crate::i18n::tr(", older than the code")
        } else {
            ""
        },
        warn
    )
}

/// The line for the agent about a view or a dimension of a sheet.
pub fn hit_note(e: &Value, hit: &Hit) -> String {
    let name = e["name"].as_str().unwrap_or("");
    match hit {
        Hit::View(i) => {
            let v = &e["views"][*i];
            let kind = v["kind"].as_str().unwrap_or("view");
            let at = where_(
                v["file"].as_str().or(e["file"].as_str()),
                v["line"].as_i64(),
            );
            format!(
                "[Drawing \"{}\", {} \"{}\" ({}), scale {}] ",
                name,
                kind,
                v["name"].as_str().unwrap_or(""),
                at,
                v["scale"].as_str().unwrap_or("")
            )
        }
        Hit::Dim(i) => {
            let d = &e["dims"][*i];
            let v = d["value"].as_f64().unwrap_or(0.0);
            // Both units for the agent on an inch sheet: the model and the code are mm, the sheet shows inches
            let value = if d["kind"] == "angle" {
                format!("{}\u{b0}", fmt3(v))
            } else if e["units"] == "in" {
                crate::tf!("{} mm ({} in)", fmt3(v), inches(v))
            } else {
                format!("{} mm", fmt3(v))
            };
            let at = where_(
                d["file"].as_str().or(e["file"].as_str()),
                d["line"].as_i64(),
            );
            format!(
                "[Drawing \"{}\", dimension {} in view \"{}\" ({}), measured {}] ",
                name,
                d["label"].as_str().unwrap_or(""),
                d["view"].as_str().unwrap_or(""),
                at,
                value
            )
        }
    }
}

/// Title and second line of the card of a hit.
pub fn hit_title(e: &Value, hit: &Hit) -> (String, String) {
    let units = e["units"].as_str().unwrap_or("mm");
    match hit {
        Hit::View(i) => {
            let v = &e["views"][*i];
            let kind = v["kind"].as_str().unwrap_or("view");
            let name = v["name"].as_str().unwrap_or("");
            let title = match kind {
                "view" => crate::tf!("View {}", name),
                "section" => crate::tf!("Section {}", name),
                "detail" => crate::tf!("Detail {}", name),
                k => format!("{k} {name}"),
            };
            let parts: Vec<&str> = v["parts"]
                .as_array()
                .map(|a| a.iter().filter_map(Value::as_str).take(4).collect())
                .unwrap_or_default();
            let more = v["parts"].as_array().is_some_and(|a| a.len() > 4);
            let meta = [
                v["scale"].as_str().unwrap_or("").to_string(),
                if parts.is_empty() {
                    String::new()
                } else {
                    format!("{}{}", parts.join(", "), if more { " ..." } else { "" })
                },
            ]
            .into_iter()
            .filter(|s| !s.is_empty())
            .collect::<Vec<_>>()
            .join(" \u{b7} ");
            (title, meta)
        }
        Hit::Dim(i) => {
            let d = &e["dims"][*i];
            let kind = match d["kind"].as_str().unwrap_or("") {
                "linear" => crate::i18n::tr("Length"),
                "diameter" => crate::i18n::tr("Diameter"),
                "radius" => crate::i18n::tr("Radius"),
                "angle" => crate::i18n::tr("Angle"),
                k => k,
            };
            (
                d["label"].as_str().unwrap_or("").to_string(),
                crate::tf!(
                    "{} in {} \u{b7} measured {}",
                    kind,
                    d["view"].as_str().unwrap_or(""),
                    measured(d, units)
                ),
            )
        }
    }
}

/// Where a hit is in the code: (file, line).
pub fn hit_source(e: &Value, hit: &Hit) -> Option<(String, u64)> {
    let item = match hit {
        Hit::View(i) => &e["views"][*i],
        Hit::Dim(i) => &e["dims"][*i],
    };
    let file = item["file"].as_str().or(e["file"].as_str())?.to_string();
    let line = item["line"].as_u64().or(e["line"].as_u64()).unwrap_or(1);
    Some((file, line.max(1)))
}

/// Fits the whole width of the box into the area, the top of the box at the top (the sheet is read from the top).
pub fn fit_width(v: &mut DxfView, bbox: Option<[f64; 4]>) {
    let Some(b) = bbox else { return };
    let (w, h) = (
        f64::from(f32::from(v.bounds.size.width)),
        f64::from(f32::from(v.bounds.size.height)),
    );
    let bw = (b[2] - b[0]).max(1e-9);
    if w <= 0.0 || h <= 0.0 {
        return;
    }
    let scale = ((w - 32.0) / bw).max(1e-9);
    v.scale = scale;
    v.cx = (b[0] + b[2]) / 2.0;
    v.cy = b[3] - (h / 2.0 - 16.0) / scale;
    v.fitted = false;
}

// ---- painting the marks ------------------------------------------------------------------------------------------------

/// A thin outline of a box of the sheet over the picture (`bx` is in sheet mm, `origin` the drawing's).
pub fn paint_box(
    window: &mut Window,
    bounds: Bounds<Pixels>,
    v: &DxfView,
    origin: [f64; 2],
    bx: [f64; 4],
    color: u32,
) {
    let (ox, oy) = (
        f64::from(f32::from(bounds.center().x)),
        f64::from(f32::from(bounds.center().y)),
    );
    let to = |x: f64, y: f64| {
        point(
            px((ox + (x - origin[0] - v.cx) * v.scale) as f32),
            px((oy - (y - origin[1] - v.cy) * v.scale) as f32),
        )
    };
    let mut pb = PathBuilder::stroke(px(1.6));
    pb.move_to(to(bx[0], bx[1]));
    pb.line_to(to(bx[2], bx[1]));
    pb.line_to(to(bx[2], bx[3]));
    pb.line_to(to(bx[0], bx[3]));
    pb.close();
    if let Ok(path) = pb.build() {
        window.paint_path(path, rgb(color));
    }
}

// ---- state used by drawings_view ---------------------------------------------------------------------------------------

/// The marks of one sheet for the painter: (hover box, selection box) in sheet mm.
pub fn marks_for(sheet: &Value) -> (Option<[f64; 4]>, Option<[f64; 4]>) {
    let id = sheet["id"].as_str().unwrap_or("");
    ext(|x| {
        let b = |m: &Option<Marked>| {
            m.as_ref()
                .filter(|m| m.sheet == id)
                .and_then(|m| hit_box(sheet, &m.hit))
        };
        let sel = b(&x.sel);
        let hov = b(&x.hover).filter(|h| Some(*h) != sel);
        (hov, sel)
    })
}

pub fn all_sheets() -> bool {
    ext(|x| x.all)
}

pub fn set_hint(text: Option<String>) {
    ext(|x| x.hint = text);
}

/// The current selection (development self test).
pub fn selected() -> Option<Marked> {
    ext(|x| x.sel.clone())
}

impl SomaApp {
    /// The pointer is over the sheet at (x, y) mm: mark what is there. True when the marks changed.
    pub(super) fn drawing_hover(&mut self, sheet: &Value, x: f64, y: f64) -> bool {
        let id = sheet["id"].as_str().unwrap_or("").to_string();
        let hit = hit_at(sheet, x, y).map(|hit| Marked { sheet: id, hit });
        ext(|e| {
            if e.hover == hit {
                false
            } else {
                e.hover = hit;
                true
            }
        })
    }

    /// A click on the sheet at (x, y) mm: select what is there, or clear the selection.
    pub(super) fn drawing_click(&mut self, sheet: &Value, x: f64, y: f64, cx: &mut Context<Self>) {
        let id = sheet["id"].as_str().unwrap_or("").to_string();
        let hit = hit_at(sheet, x, y).map(|hit| Marked { sheet: id, hit });
        self.drawing_select(sheet, hit, cx);
    }

    /// Selects a view or dimension (None: clears): the sheet marks it and the viewer shows it in 3D.
    pub(super) fn drawing_select(
        &mut self,
        sheet: &Value,
        hit: Option<Marked>,
        cx: &mut Context<Self>,
    ) {
        ext(|e| {
            e.sel = hit.clone();
            e.hint = None;
        });
        let msg = match hit.as_ref().map(|m| &m.hit) {
            Some(Hit::View(i)) => json!({
                "type": "drawing_view", "entry": sheet,
                "name": sheet["views"][*i]["name"],
            }),
            Some(Hit::Dim(i)) => json!({"type": "drawing_dim", "entry": sheet, "index": i}),
            None => json!({"type": "drawing_clear"}),
        };
        self.ext_send(cx, crate::viewer::ViewerMessage::Raw(msg));
        cx.notify();
    }

    /// Opens a place of the project in the code column.
    pub(super) fn drawing_open_code(&mut self, file: String, line: u64, cx: &mut Context<Self>) {
        viewer_ext::queue(json!({"type": "ext", "op": "open_code", "file": file, "line": line}));
        cx.notify();
    }

    /// The "One sheet / All sheets" chips and "Fit width".
    pub(super) fn drawings_mode_chips(&mut self, cx: &mut Context<Self>) -> gpui::AnyElement {
        let all = all_sheets();
        div()
            .flex()
            .gap(px(4.))
            .child(
                chip("dw-one", crate::i18n::tr("One sheet"), !all).on_click(cx.listener(
                    |_, _: &ClickEvent, _, cx| {
                        ext(|e| e.all = false);
                        cx.notify();
                    },
                )),
            )
            .child(
                chip("dw-all-pages", crate::i18n::tr("All sheets"), all).on_click(cx.listener(
                    |_, _: &ClickEvent, _, cx| {
                        ext(|e| e.all = true);
                        cx.notify();
                    },
                )),
            )
            .into_any_element()
    }

    /// The card under the picture for the selected view or dimension.
    pub(super) fn drawing_card(
        &mut self,
        sheet: &Value,
        cx: &mut Context<Self>,
    ) -> Option<gpui::AnyElement> {
        let id = sheet["id"].as_str()?;
        let (sel, hint) = ext(|e| (e.sel.clone(), e.hint.clone()));
        let sel = sel.filter(|m| m.sheet == id)?;
        let (title, meta) = hit_title(sheet, &sel.hit);
        let src = hit_source(sheet, &sel.hit);
        let note = hit_note(sheet, &sel.hit);
        let mut lines: Vec<(String, u32)> = Vec::new();
        if sheet["linked"] == false {
            lines.push((crate::i18n::tr("Built with an older soma: only the direction is known. Rebuild the drawing to zoom to its parts, cut sections and click dimensions.").into(), WARN));
        }
        if sheet["stale"] == true {
            lines.push((
                crate::i18n::tr(
                    "The sheet is older than the code: in 3D it may not match the model.",
                )
                .into(),
                WARN,
            ));
        }
        if let Some(h) = hint {
            lines.push((h, TX2));
        }
        let mut card = div()
            .id("dw-card")
            .flex_none()
            .px(px(12.))
            .py(px(8.))
            .border_t_1()
            .border_color(c(LINE))
            .bg(c(S2))
            .flex()
            .flex_col()
            .gap(px(4.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(
                                div()
                                    .font_weight(FontWeight::SEMIBOLD)
                                    .text_color(c(TX))
                                    .child(title),
                            )
                            .child(div().text_size(px(11.)).text_color(c(TX3)).child(format!(
                                "{} \u{b7} {meta}",
                                sheet["name"].as_str().unwrap_or("")
                            ))),
                    )
                    .child({
                        let s = sheet.clone();
                        tool_btn("dw-card-x", "x").on_click(cx.listener(
                            move |this, _: &ClickEvent, _, cx| this.drawing_select(&s, None, cx),
                        ))
                    }),
            );
        for (t, col) in lines {
            card = card.child(div().text_size(px(11.)).text_color(c(col)).child(t));
        }
        let code = chip("dw-card-code", crate::i18n::tr("Code"), false).opacity(if src.is_some() {
            1.0
        } else {
            0.4
        });
        card = card.child(
            div()
                .flex()
                .items_center()
                .gap(px(6.))
                .child(
                    code.on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if let Some((f, l)) = src.clone() {
                            this.drawing_open_code(f, l, cx);
                        }
                    })),
                )
                .child(div().flex_1())
                .child(
                    chip("dw-card-agent", crate::i18n::tr("Send to agent"), true).on_click(
                        cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.insert_to_agent(note.clone(), window, cx)
                        }),
                    ),
                ),
        );
        Some(card.into_any_element())
    }

    /// "Send sheet to agent" and "Fit width" chips of one sheet.
    pub(super) fn drawing_sheet_actions(
        &mut self,
        sheet: &Value,
        cx: &mut Context<Self>,
    ) -> gpui::AnyElement {
        let note = sheet_note(sheet);
        div()
            .flex()
            .gap(px(4.))
            .child(
                chip(
                    "dw-sheet-agent",
                    crate::i18n::tr("Send sheet to agent"),
                    false,
                )
                .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                    this.insert_to_agent(note.clone(), window, cx)
                })),
            )
            .into_any_element()
    }

    // ---- the all-sheets view -------------------------------------------------------------------------------------------

    /// Starts the reading of sheets that are not on screen yet (two at a time).
    fn pages_ensure(&mut self, sheets: &[Value], cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let mut busy = ext(|e| e.pages.values().filter(|p| p.loading).count());
        for s in sheets {
            let (Some(id), Some(rel)) = (s["id"].as_str(), s["dxf"].as_str()) else {
                continue;
            };
            let key = format!("{rel}@{}", s["built"]);
            let need = ext(|e| e.pages.get(id).is_none_or(|p| p.key != key));
            if need {
                if busy >= MAX_LOADING {
                    break;
                }
                busy += 1;
                ext(|e| {
                    e.pages.insert(
                        id.to_string(),
                        Page {
                            key: key.clone(),
                            result: None,
                            loading: true,
                            view: Rc::new(RefCell::new(DxfView::default())),
                        },
                    );
                });
                let Ok(abs) = soma_core::paths::resolve_inside(&dir, rel) else {
                    continue;
                };
                let (id, rel, dir2) = (id.to_string(), rel.to_string(), dir.clone());
                cx.spawn(async move |this, cx| {
                    let rel2 = rel.clone();
                    let res = cx
                        .background_executor()
                        .spawn(async move {
                            let python = soma_core::paths::python_exe(None);
                            dxf::view_dxf_file(&python, &dir2, &abs, &rel2, None)
                        })
                        .await;
                    let _ = this.update(cx, |_, cx| {
                        ext(|e| {
                            let Some(p) = e.pages.get_mut(&id) else {
                                return;
                            };
                            p.loading = false;
                            p.result = Some(match res {
                                DxfResult::Ok { drawing, .. } => {
                                    let d = Rc::new(*drawing);
                                    p.view.borrow_mut().fit(d.bbox);
                                    Ok(d)
                                }
                                DxfResult::Failed { error, .. } | DxfResult::Gone { error } => {
                                    Err(error)
                                }
                                DxfResult::Unchanged { .. } => {
                                    Err(crate::i18n::tr("not drawn").into())
                                }
                            });
                        });
                        cx.notify();
                    });
                })
                .detach();
            }
        }
    }

    /// Every sheet, one under the other, each as a fitted picture: click one to open it alone.
    pub(super) fn drawings_all_pages(
        &mut self,
        sheets: &[Value],
        cx: &mut Context<Self>,
    ) -> gpui::AnyElement {
        self.pages_ensure(sheets, cx);
        let mut col = div()
            .id("dw-pages")
            .flex_1()
            .min_h(px(120.))
            .overflow_y_scroll()
            .flex()
            .flex_col()
            .gap(px(10.))
            .p(px(10.));
        for (i, s) in sheets.iter().enumerate() {
            let id = s["id"].as_str().unwrap_or("").to_string();
            let name = s["name"].as_str().unwrap_or("").to_string();
            let meta = crate::tf!(
                "{} \u{b7} scale {}{}",
                s["size"].as_str().unwrap_or(""),
                s["scale"].as_str().unwrap_or(""),
                if s["stale"] == true {
                    crate::i18n::tr(" \u{b7} older than the code")
                } else {
                    ""
                }
            );
            let page = ext(|e| {
                e.pages
                    .get(&id)
                    .map(|p| (p.result.clone(), p.view.clone(), p.loading))
            });
            let body: gpui::AnyElement = match page {
                Some((Some(Ok(d)), view, _)) => {
                    let vv = view.clone();
                    canvas(
                        move |b, _, _| b,
                        move |_, b, window, _| {
                            let mut v = vv.borrow_mut();
                            v.bounds = b;
                            v.fit(d.bbox);
                            paint_dxf(window, b, &d, &v);
                        },
                    )
                    .size_full()
                    .into_any_element()
                }
                Some((Some(Err(e)), _, _)) => div()
                    .p(px(10.))
                    .text_size(px(11.))
                    .text_color(c(ERR))
                    .child(e)
                    .into_any_element(),
                Some((None, _, _)) => div()
                    .p(px(10.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("Drawing the sheet ..."))
                    .into_any_element(),
                None if s["dxf"].as_str().is_none() => div()
                    .p(px(10.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr(
                        "No DXF for this sheet; open it alone to see its picture.",
                    ))
                    .into_any_element(),
                None => div()
                    .p(px(10.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("Waiting ..."))
                    .into_any_element(),
            };
            let pick = id.clone();
            col = col.child(
                div()
                    .id(("dw-page", i))
                    .flex_none()
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(LINE))
                    .cursor_pointer()
                    .hover(|d| d.border_color(c(ACC)))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.files.drawings.selected = Some(pick.clone());
                        ext(|e| e.all = false);
                        cx.notify();
                    }))
                    .child(
                        div()
                            .px(px(10.))
                            .py(px(5.))
                            .flex()
                            .gap(px(8.))
                            .child(
                                div()
                                    .font_weight(FontWeight::SEMIBOLD)
                                    .text_color(c(TX))
                                    .child(name),
                            )
                            .child(div().text_size(px(11.)).text_color(c(TX3)).child(meta))
                            .child(div().flex_1())
                            .child(
                                div()
                                    .text_size(px(11.))
                                    .text_color(c(ACC_TX))
                                    .child(crate::i18n::tr("Open")),
                            ),
                    )
                    .child(div().h(px(PAGE_H)).w_full().bg(c(S3)).child(body)),
            );
        }
        col.into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sheet() -> Value {
        json!({
            "id": "a", "name": "Plate", "file": "drawings/a.py", "line": 3, "units": "mm", "pdf": "output/a.pdf",
            "stale": false, "warnings": [{"message": "dimension overlaps", "line": 40}],
            "views": [
                {"name": "front", "kind": "view", "scale": "1:2", "bbox": [10.0, 10.0, 110.0, 80.0], "file": "drawings/a.py", "line": 11, "parts": ["Plate"]},
                {"name": "A-A", "kind": "section", "scale": "1:2", "bbox": [120.0, 10.0, 200.0, 80.0], "line": 20},
            ],
            "dims": [
                {"kind": "linear", "value": 100.0, "label": "100", "view": "front", "line": 14, "textBox": [50.0, 82.0, 70.0, 88.0]},
                {"kind": "angle", "value": 45.0, "label": "45", "view": "A-A", "box": [150.0, 20.0, 160.0, 26.0]},
            ],
        })
    }

    #[test]
    fn a_dimension_text_wins_over_the_view_under_it() {
        let s = sheet();
        assert_eq!(hit_at(&s, 60.0, 85.0), Some(Hit::Dim(0)));
        // inside the front view, away from any dimension text
        assert_eq!(hit_at(&s, 30.0, 40.0), Some(Hit::View(0)));
        assert_eq!(hit_at(&s, 150.0, 22.0), Some(Hit::Dim(1)));
        // outside everything (the view's 2 mm margin does not reach)
        assert_eq!(hit_at(&s, 300.0, 300.0), None);
        assert_eq!(hit_at(&s, 113.0, 40.0), None);
    }

    #[test]
    fn the_marked_box_has_air_around_it() {
        let s = sheet();
        assert_eq!(hit_box(&s, &Hit::Dim(0)), Some([48.8, 80.8, 71.2, 89.2]));
        assert_eq!(hit_box(&s, &Hit::View(9)), None);
    }

    #[test]
    fn the_notes_for_the_agent_read_like_the_electron_ones() {
        let s = sheet();
        assert_eq!(
            sheet_note(&s),
            "[Drawing: \"Plate\" (drawings/a.py line 3), output/a.pdf, 1 warning: dimension overlaps (line 40)] "
        );
        assert_eq!(
            hit_note(&s, &Hit::View(0)),
            "[Drawing \"Plate\", view \"front\" (drawings/a.py line 11), scale 1:2] "
        );
        // a section keeps its kind; its place falls back to the sheet's file
        assert_eq!(
            hit_note(&s, &Hit::View(1)),
            "[Drawing \"Plate\", section \"A-A\" (drawings/a.py line 20), scale 1:2] "
        );
        assert_eq!(
            hit_note(&s, &Hit::Dim(0)),
            "[Drawing \"Plate\", dimension 100 in view \"front\" (drawings/a.py line 14), measured 100 mm] "
        );
        assert!(hit_note(&s, &Hit::Dim(1)).ends_with("measured 45\u{b0}] "));
    }

    #[test]
    fn an_inch_sheet_gives_the_agent_both_units() {
        let mut s = sheet();
        s["units"] = json!("in");
        assert!(hit_note(&s, &Hit::Dim(0)).ends_with("measured 100 mm (3.937 in)] "));
        assert_eq!(measured(&s["dims"][0], "in"), "3.937 in");
        assert_eq!(measured(&s["dims"][0], "mm"), "100 mm");
    }

    #[test]
    fn the_card_names_the_thing_and_where_it_is_in_the_code() {
        let s = sheet();
        let (t, m) = hit_title(&s, &Hit::View(1));
        assert_eq!(t, "Section A-A");
        assert!(m.starts_with("1:2"));
        let (t, m) = hit_title(&s, &Hit::Dim(0));
        assert_eq!(t, "100");
        assert!(m.contains("Length in front") && m.contains("measured 100 mm"));
        assert_eq!(
            hit_source(&s, &Hit::Dim(0)),
            Some(("drawings/a.py".into(), 14))
        );
        // no line of its own: the sheet's
        let mut t = s.clone();
        t["views"][1]["line"] = Value::Null;
        assert_eq!(
            hit_source(&t, &Hit::View(1)),
            Some(("drawings/a.py".into(), 3))
        );
    }

    #[test]
    fn fit_width_puts_the_top_of_the_sheet_at_the_top() {
        let mut v = DxfView::default();
        v.bounds = Bounds::new(point(px(0.), px(0.)), gpui::size(px(432.), px(300.)));
        fit_width(&mut v, Some([-150.0, -100.0, 150.0, 100.0]));
        assert!((v.scale - 400.0 / 300.0).abs() < 1e-9);
        // the first screen row shows the sheet's top edge (minus the margin)
        let (_, top) = v.to_model(216.0, 16.0);
        assert!((top - 100.0).abs() < 1e-6);
        assert!(!v.fitted);
    }
}
