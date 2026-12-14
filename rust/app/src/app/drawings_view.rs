//! The Drawings view (`renderer/drawings.ts`, `dxfview.ts`, E76, E80): the technical drawings the agent builds, one sheet
//! at a time, with its views, dimensions and warnings.
//!
//! The Electron app shows the sheets' PDFs with pdf.js. A PDF renderer for GPUI would need PDFium (a native library for
//! each platform, not bundled here: ISSUES.md I-028), so the sheet is shown from its DXF instead: `soma dxfview` draws the
//! DXF with the same drawing module that makes the PDF, and the paths are painted here, with zoom, pan and layers. A
//! sheet without a DXF shows its facts and a button that opens the PDF in the system's viewer. The link between a view
//! in the drawing and the 3D model or the code (`drawlink.ts`) is not ported.

use super::SomaApp;
use super::import::{chip, tool_btn};
use crate::theme::{ACC_TX, ERR, LINE, S1, S2, S3, TX, TX2, TX3, WARN, c};
use gpui::{
    AnyElement, Bounds, ClickEvent, ContentMask, Context, FontWeight, InteractiveElement as _,
    IntoElement, MouseButton, MouseDownEvent, MouseMoveEvent, MouseUpEvent, ParentElement,
    PathBuilder, Pixels, Point, ScrollWheelEvent, StatefulInteractiveElement as _, Styled, Window,
    canvas, div, fill, point, prelude::FluentBuilder as _, px, rgb,
};
use gpui_component::{
    Sizable as _,
    button::{Button, ButtonVariants as _},
};
use soma_core::dxf::{self, BatchKind, DxfDrawing, DxfResult, Seg, fmt_step, hex_color};
use std::cell::RefCell;
use std::collections::HashSet;
use std::path::PathBuf;
use std::rc::Rc;
use std::time::{Duration, Instant};

const BG: u32 = 0x121417;
const PAD: f64 = 16.0;
const MAX_ZOOM: f64 = 20000.0;
const MIN_ZOOM: f64 = 0.05;
const STEP: f64 = 1.25;

/// The view onto a drawing: model coordinates are relative to the drawing's `origin`, y up.
#[derive(Debug, Clone)]
pub struct DxfView {
    /// Pixels per drawing unit.
    pub scale: f64,
    pub cx: f64,
    pub cy: f64,
    /// Fits to the area until the person zooms or pans.
    pub fitted: bool,
    /// Size and place of the area at the last paint.
    pub bounds: Bounds<Pixels>,
    pub hidden: HashSet<usize>,
    /// Drag: where it began (pixels) and the center at that time.
    pub drag: Option<(Point<Pixels>, f64, f64)>,
}

impl Default for DxfView {
    fn default() -> Self {
        Self {
            scale: 1.0,
            cx: 0.0,
            cy: 0.0,
            fitted: true,
            bounds: Bounds::default(),
            hidden: HashSet::new(),
            drag: None,
        }
    }
}

impl DxfView {
    fn size(&self) -> (f64, f64) {
        (
            f64::from(f32::from(self.bounds.size.width)),
            f64::from(f32::from(self.bounds.size.height)),
        )
    }

    /// The scale at which the whole box fits (`fitScale`).
    pub fn fit_scale(w: f64, h: f64, bbox: Option<[f64; 4]>) -> f64 {
        let Some(b) = bbox else { return 1.0 };
        if w <= 0.0 || h <= 0.0 {
            return 1.0;
        }
        let (bw, bh) = (b[2] - b[0], b[3] - b[1]);
        // a point or a line: do not magnify endlessly
        let floor = if bw.max(bh) * 0.01 > 0.0 {
            bw.max(bh) * 0.01
        } else {
            1.0
        };
        let s = ((w - 2.0 * PAD) / bw.max(floor)).min((h - 2.0 * PAD) / bh.max(floor));
        if s.is_finite() && s > 0.0 { s } else { 1.0 }
    }

    pub fn fit(&mut self, bbox: Option<[f64; 4]>) {
        self.fitted = true;
        if let Some(b) = bbox {
            let (w, h) = self.size();
            self.scale = Self::fit_scale(w, h, Some(b));
            self.cx = (b[0] + b[2]) / 2.0;
            self.cy = (b[1] + b[3]) / 2.0;
        }
    }

    /// Zoom by `f` about the pixel (x, y) of the area (default: the middle). The point under the pointer stays.
    pub fn zoom_by(&mut self, f: f64, at: Option<(f64, f64)>, bbox: Option<[f64; 4]>) {
        if bbox.is_none() {
            return;
        }
        let (w, h) = self.size();
        let (px_, py) = at.unwrap_or((w / 2.0, h / 2.0));
        let fs = Self::fit_scale(w, h, bbox);
        let next = (self.scale * f).clamp(fs * MIN_ZOOM, fs * MAX_ZOOM);
        let (wx, wy) = self.to_model(px_, py);
        self.scale = next;
        self.cx = wx - (px_ - w / 2.0) / next;
        self.cy = wy + (py - h / 2.0) / next;
        self.fitted = false;
    }

    pub fn to_model(&self, x: f64, y: f64) -> (f64, f64) {
        let (w, h) = self.size();
        (
            self.cx + (x - w / 2.0) / self.scale,
            self.cy - (y - h / 2.0) / self.scale,
        )
    }

    /// Zoom in percent of the fitted view.
    pub fn percent(&self, bbox: Option<[f64; 4]>) -> i64 {
        let (w, h) = self.size();
        (self.scale / Self::fit_scale(w, h, bbox) * 100.0).round() as i64
    }
}

/// Line width on screen: 3.2 px per mm of line weight, between 1 and 6 px.
pub fn line_px(lw_mm: f32) -> f32 {
    (lw_mm * 3.2).clamp(1.0, 6.0)
}

/// A drawing that is on screen, or the reason it is not.
struct Loaded {
    rel: String,
    sig: String,
    result: Result<Rc<DxfDrawing>, String>,
}

/// State of the view.
pub struct DrawingsUi {
    pub selected: Option<String>,
    /// A DXF opened from the file tree (relative path): drawn instead of the selected sheet's until a sheet is picked.
    pub free: Option<String>,
    loaded: Option<Loaded>,
    pub view: Rc<RefCell<DxfView>>,
    loading: bool,
    checked: Option<Instant>,
}

impl Default for DrawingsUi {
    fn default() -> Self {
        Self {
            selected: None,
            free: None,
            loaded: None,
            view: Rc::new(RefCell::new(DxfView::default())),
            loading: false,
            checked: None,
        }
    }
}

/// Paths handed to the painter so far (read by the development self test to prove the view was really drawn).
pub static PAINTED_PATHS: std::sync::atomic::AtomicUsize = std::sync::atomic::AtomicUsize::new(0);

/// Paints the drawing into `bounds`. Curves stay curves, so every zoom is smooth.
pub(super) fn paint_dxf(window: &mut Window, bounds: Bounds<Pixels>, d: &DxfDrawing, v: &DxfView) {
    window.paint_quad(fill(bounds, rgb(BG)));
    let mask = ContentMask { bounds };
    window.with_content_mask(Some(mask), |window| {
        let (ox, oy) = (
            f64::from(f32::from(bounds.center().x)),
            f64::from(f32::from(bounds.center().y)),
        );
        let s = v.scale;
        let to = |p: [f32; 2]| -> Point<Pixels> {
            point(
                px((ox + (p[0] as f64 - v.cx) * s) as f32),
                // y up in the drawing, down on the screen
                px((oy - (p[1] as f64 - v.cy) * s) as f32),
            )
        };
        for b in &d.batches {
            if v.hidden.contains(&b.layer) {
                continue;
            }
            let color = rgb(hex_color(&b.color));
            if b.kind == BatchKind::Point {
                for p in &b.points {
                    let q = to(*p);
                    window.paint_quad(fill(
                        Bounds::new(
                            point(q.x - px(1.5), q.y - px(1.5)),
                            gpui::size(px(3.), px(3.)),
                        ),
                        color,
                    ));
                }
                continue;
            }
            let mut pb = if b.kind == BatchKind::Line {
                PathBuilder::stroke(px(line_px(b.lw)))
            } else {
                PathBuilder::fill()
            };
            let mut any = false;
            for seg in &b.segs {
                match *seg {
                    Seg::Move(p) => pb.move_to(to(p)),
                    Seg::Line(p) => {
                        pb.line_to(to(p));
                        any = true;
                    }
                    Seg::Quad(c1, e) => {
                        pb.curve_to(to(e), to(c1));
                        any = true;
                    }
                    Seg::Cubic(c1, c2, e) => {
                        pb.cubic_bezier_to(to(e), to(c1), to(c2));
                        any = true;
                    }
                    Seg::Close => pb.close(),
                }
            }
            if any {
                // a path that cannot be tessellated is left out, as the Electron view leaves out broken commands
                if let Ok(path) = pb.build() {
                    window.paint_path(path, color);
                    PAINTED_PATHS.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                }
            }
        }
    });
}

impl DrawingsUi {
    /// Forgets the drawing on screen so the next sync reads the (new) `free` file.
    pub fn loaded_reset(&mut self) {
        self.loaded = None;
    }

    /// What is on screen: the drawing, or the reason there is none (`None`: not loaded yet).
    pub fn loading_flag(&self) -> bool {
        self.loading
    }

    pub fn loaded_ref(&self) -> Option<Result<&Rc<DxfDrawing>, &String>> {
        self.loaded.as_ref().map(|l| l.result.as_ref())
    }
}

impl SomaApp {
    /// The drawing file of the selected sheet: (relative path, absolute path).
    fn selected_dxf(&self) -> Option<(String, PathBuf)> {
        let m = self.model.as_ref()?;
        if let Some(rel) = &self.files.drawings.free {
            let abs = soma_core::paths::resolve_inside(&m.dir, rel).ok()?;
            return Some((rel.clone(), abs));
        }
        let id = self.files.drawings.selected.as_ref()?;
        let d = self
            .jobs
            .drawing_list
            .drawings
            .iter()
            .find(|d| d["id"].as_str() == Some(id.as_str()))?;
        let rel = d["dxf"].as_str()?.to_string();
        let abs = soma_core::paths::resolve_inside(&m.dir, &rel).ok()?;
        Some((rel, abs))
    }

    /// Keeps the selected sheet valid and starts the DXF read. Called from render and from the viewer poll: a window that
    /// is occluded or not painted (the self test) never renders, and the drawing must still load.
    pub(super) fn drawings_sync(&mut self, cx: &mut Context<Self>) {
        let ids: Vec<String> = self
            .jobs
            .drawing_list
            .drawings
            .iter()
            .filter_map(|d| d["id"].as_str().map(String::from))
            .collect();
        let ui = &mut self.files.drawings;
        if ui.selected.as_ref().is_none_or(|s| !ids.contains(s)) {
            ui.selected = ids.first().cloned();
            ui.loaded = None;
        }
        self.dxf_ensure(cx);
    }

    /// Reads the DXF in the background when the selected sheet has none on screen yet, or its file changed.
    fn dxf_ensure(&mut self, cx: &mut Context<Self>) {
        let ui = &mut self.files.drawings;
        if ui.loading {
            return;
        }
        let Some((rel, abs)) = self.selected_dxf() else {
            self.files.drawings.loaded = None;
            return;
        };
        let ui = &mut self.files.drawings;
        let known = ui
            .loaded
            .as_ref()
            .filter(|l| l.rel == rel)
            .map(|l| l.sig.clone());
        // look at the file at most twice a second: a render runs often
        if known.is_some() {
            if ui
                .checked
                .is_some_and(|t| t.elapsed() < Duration::from_millis(500))
            {
                return;
            }
            ui.checked = Some(Instant::now());
            if dxf::signature(&abs) == known {
                return;
            }
        }
        ui.loading = true;
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        cx.spawn(async move |this, cx| {
            let (rel2, known2) = (rel.clone(), known.clone());
            let res = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    dxf::view_dxf_file(&python, &dir, &abs, &rel2, known2.as_deref())
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                let ui = &mut this.files.drawings;
                ui.loading = false;
                match res {
                    DxfResult::Ok { sig, drawing } => {
                        let mut v = ui.view.borrow_mut();
                        // layers that are off in the file start hidden
                        v.hidden = drawing
                            .layers
                            .iter()
                            .enumerate()
                            .filter(|(_, l)| l.off)
                            .map(|(i, _)| i)
                            .collect();
                        v.fit(drawing.bbox);
                        drop(v);
                        ui.loaded = Some(Loaded {
                            rel,
                            sig,
                            result: Ok(Rc::new(*drawing)),
                        });
                    }
                    DxfResult::Unchanged { .. } => {}
                    DxfResult::Gone { error } => {
                        ui.loaded = Some(Loaded {
                            rel,
                            sig: String::new(),
                            result: Err(error),
                        })
                    }
                    DxfResult::Failed { sig, error } => {
                        ui.loaded = Some(Loaded {
                            rel,
                            sig: sig.unwrap_or_default(),
                            result: Err(error),
                        })
                    }
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// Opens a file of the project with the system's program (a PDF in the PDF viewer). Only files inside the project.
    fn open_project_file(&mut self, rel: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        match soma_core::paths::resolve_inside(&m.dir, rel) {
            Ok(p) if p.is_file() => cx.open_url(&format!(
                "file://{}",
                p.to_string_lossy().replace(' ', "%20")
            )),
            Ok(_) => self.say(crate::tf!("{} does not exist.", rel), cx),
            Err(e) => self.say(e, cx),
        }
    }

    /// Copies the selected sheet's DXF or PDF into a folder the person picks. Nothing is replaced: a taken name gets
    /// `(2)`, like the files of an import.
    fn drawing_export(&mut self, pdf: bool, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(m), Some(id)) = (&self.model, self.files.drawings.selected.clone()) else {
            return;
        };
        let Some(d) = self
            .jobs
            .drawing_list
            .drawings
            .iter()
            .find(|d| d["id"].as_str() == Some(id.as_str()))
        else {
            return;
        };
        let Some(rel) = d[if pdf { "pdf" } else { "dxf" }].as_str() else {
            return self.say(crate::i18n::tr("This sheet has no DXF."), cx);
        };
        let Ok(src) = soma_core::paths::resolve_inside(&m.dir, rel) else {
            return;
        };
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: false,
            directories: true,
            multiple: false,
            prompt: Some(crate::i18n::tr("Export here").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(dirs))) = rx.await {
                if let Some(dir) = dirs.into_iter().next() {
                    let _ = this.update(cx, |this, cx| {
                        let text = match copy_unique(&src, &dir) {
                            Ok(p) => crate::tf!("Sheet exported to {}", p.display()),
                            Err(e) => crate::tf!("Export failed: {}", e),
                        };
                        this.say(text, cx);
                    });
                }
            }
        })
        .detach();
    }

    /// The whole view: sheets on top, the drawing, the layers and zoom, the sheet's views and warnings.
    pub(super) fn drawings_view(
        &mut self,
        _window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut root = div().size_full().flex().flex_col().bg(c(S1));
        if self.model.is_none() {
            return root
                .child(
                    div()
                        .p(px(14.))
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("Open a model to see its drawings.")),
                )
                .into_any_element();
        }
        self.drawings_sync(cx);
        let busy = self.jobs.drawings.busy();
        let list = self.jobs.drawing_list.clone();
        let note = self.jobs.notes.get("drawing").cloned();
        let sel = self.files.drawings.selected.clone();

        // top bar
        let mut bar = div()
            .flex_none()
            .px(px(12.))
            .py(px(8.))
            .flex()
            .flex_wrap()
            .items_center()
            .gap(px(8.))
            .border_b_1()
            .border_color(c(LINE))
            .child(
                div()
                    .font_weight(FontWeight::SEMIBOLD)
                    .text_color(c(TX))
                    .child(crate::i18n::tr("Drawings")),
            )
            .child(div().flex_1())
            .child(
                Button::new("dw-all")
                    .small()
                    .primary()
                    .label(if busy {
                        crate::i18n::tr("Building ...")
                    } else {
                        crate::i18n::tr("Build all")
                    })
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.request_build(super::panels::Kind::Drawing, None, cx)
                    })),
            )
            .child(
                Button::new("dw-refresh")
                    .small()
                    .ghost()
                    .label(crate::i18n::tr("Refresh"))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.refresh_lists();
                        this.files.drawings.loaded = None;
                        cx.notify();
                    })),
            )
            .child(self.drawings_mode_chips(cx));
        let sheet = sel
            .as_ref()
            .and_then(|s| {
                list.drawings
                    .iter()
                    .find(|d| d["id"].as_str() == Some(s.as_str()))
            })
            .cloned();
        if let Some(d) = &sheet {
            let has_dxf = d["dxf"].as_str().is_some();
            bar = bar.child(self.drawing_sheet_actions(d, cx));
            bar = bar
                .child(
                    chip("dw-exp-dxf", crate::i18n::tr("DXF ..."), false)
                        .opacity(if has_dxf { 1.0 } else { 0.4 })
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            if has_dxf {
                                this.drawing_export(false, window, cx)
                            }
                        })),
                )
                .child(
                    chip("dw-exp-pdf", crate::i18n::tr("PDF ..."), false).on_click(cx.listener(
                        |this, _: &ClickEvent, window, cx| this.drawing_export(true, window, cx),
                    )),
                );
        }
        root = root.child(bar);
        if let Some(n) = note {
            root = root.child(
                div()
                    .px(px(12.))
                    .py(px(4.))
                    .text_size(px(11.))
                    .text_color(c(ERR))
                    .child(n),
            );
        }

        // empty states
        if list.drawings.is_empty() {
            let mut empty = div()
                .p(px(14.))
                .flex()
                .flex_col()
                .gap(px(6.))
                .text_size(px(12.))
                .text_color(c(TX3));
            empty = empty.child(if list.errors.is_empty() && list.unbuilt.is_empty() {
                crate::i18n::tr(
                    "No drawings. Put a Python file in drawings/ (the agent can write one).",
                )
                .to_string()
            } else {
                crate::i18n::tr("No sheet is built yet.").to_string()
            });
            root = root.child(empty);
        } else {
            // sheet chips
            let mut chips = div()
                .flex_none()
                .px(px(12.))
                .py(px(6.))
                .flex()
                .flex_wrap()
                .gap(px(6.));
            for (i, d) in list.drawings.iter().enumerate() {
                let id = d["id"].as_str().unwrap_or("").to_string();
                let name = d["name"].as_str().unwrap_or("");
                let stale = d["stale"] == true;
                chips = chips.child(
                    chip(
                        ("dw-sheet", i),
                        &crate::tf!("{}{}", name, if stale { " \u{b7} old" } else { "" }),
                        sel.as_deref() == Some(id.as_str()),
                    )
                    .on_click(cx.listener(
                        move |this, _: &ClickEvent, _, cx| {
                            this.files.drawings.selected = Some(id.clone());
                            this.files.drawings.free = None;
                            this.files.drawings.loaded = None;
                            cx.notify();
                        },
                    )),
                );
            }
            root = root.child(chips);
            if let Some(d) = &sheet {
                let views = d["views"].as_array().map_or(0, Vec::len);
                let dims = d["dims"].as_array().map_or(0, Vec::len);
                let mut meta = crate::tf!(
                    "{} {} x {} {} \u{b7} scale {} \u{b7} {} views \u{b7} {} dimensions",
                    d["size"].as_str().unwrap_or(""),
                    d["width"],
                    d["height"],
                    d["units"].as_str().unwrap_or("mm"),
                    d["scale"].as_str().unwrap_or(""),
                    views,
                    dims
                );
                if d["stale"] == true {
                    meta.push_str(" \u{b7} older than the code");
                }
                root = root.child(
                    div()
                        .flex_none()
                        .px(px(12.))
                        .pb(px(6.))
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(meta),
                );
            }
            if super::drawings_ext::all_sheets() {
                root = root.child(self.drawings_all_pages(&list.drawings, cx));
            } else {
                root = root.child(self.drawing_area(sheet.as_ref(), cx));
                if let Some(d) = &sheet {
                    if let Some(card) = self.drawing_card(d, cx) {
                        root = root.child(card);
                    }
                    root = root.child(self.drawing_details(d, cx));
                }
            }
        }
        // sheets that did not build
        for e in &list.errors {
            root = root.child(
                div()
                    .flex_none()
                    .px(px(12.))
                    .py(px(3.))
                    .text_size(px(11.))
                    .text_color(c(ERR))
                    .child(format!(
                        "{}: {}",
                        e["file"].as_str().unwrap_or(""),
                        e["message"].as_str().unwrap_or("")
                    )),
            );
        }
        for (i, f) in list.unbuilt.iter().enumerate() {
            let file = f.clone();
            root = root.child(
                div()
                    .flex_none()
                    .px(px(12.))
                    .py(px(3.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        div()
                            .flex_1()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(f.clone()),
                    )
                    .child(
                        div()
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .child(crate::i18n::tr("not built yet")),
                    )
                    .child(
                        Button::new(("dw-build", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Build"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.request_build(
                                    super::panels::Kind::Drawing,
                                    Some(file.clone()),
                                    cx,
                                )
                            })),
                    ),
            );
        }
        root.into_any_element()
    }

    /// The drawing itself (or why there is none), with the layer chips and the zoom buttons under it.
    fn drawing_area(
        &mut self,
        sheet: Option<&serde_json::Value>,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut col = div().flex_1().min_h(px(120.)).flex().flex_col();
        let Some(sheet) = sheet else {
            return col.into_any_element();
        };
        let pdf = sheet["pdf"].as_str().unwrap_or("").to_string();
        let message = |t: String, with_pdf: bool, cx: &mut Context<Self>| {
            let mut m = div()
                .flex_1()
                .flex()
                .flex_col()
                .items_center()
                .justify_center()
                .gap(px(8.))
                .px(px(20.))
                .bg(c(BG))
                .text_size(px(12.))
                .text_color(c(TX3))
                .child(div().text_center().child(t));
            if with_pdf {
                let rel = pdf.clone();
                m = m.child(
                    chip("dw-open-pdf", crate::i18n::tr("Open PDF"), true).on_click(cx.listener(
                        move |this, _: &ClickEvent, _, cx| this.open_project_file(&rel, cx),
                    )),
                );
            }
            m
        };
        // The build also writes a picture of the sheet (`.soma/drawings/<id>.png`, the one the agent looks at). Without PDFium
        // that is the PDF fallback: the same page as a still image, fitted to the area (no zoom or layers).
        let picture = sheet["png"].as_str().and_then(|rel| {
            let m = self.model.as_ref()?;
            soma_core::paths::resolve_inside(&m.dir, rel)
                .ok()
                .filter(|p| p.is_file())
        });
        if sheet["dxf"].as_str().is_none() {
            if let Some(path) = picture {
                return col
                    .child(
                        div()
                            .flex_1()
                            .min_h_0()
                            .bg(rgb(0xffffff))
                            .p(px(8.))
                            .child(gpui::StyledImage::object_fit(gpui::img(path).size_full(), gpui::ObjectFit::Contain)),
                    )
                    .child(
                        div()
                            .px(px(12.))
                            .py(px(4.))
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .child(crate::i18n::tr("Picture of the sheet (no DXF to draw). The PDF opens from the sheet's actions.")),
                    )
                    .into_any_element();
            }
            return col
                .child(message(
                    crate::i18n::tr("This sheet has no DXF to draw here. The PDF view needs PDFium, which this build does not ship, so the PDF opens in your PDF viewer.").into(),
                    true,
                    cx,
                ))
                .into_any_element();
        }
        let ui = &self.files.drawings;
        let loaded = ui.loaded.as_ref().map(|l| l.result.clone());
        match loaded {
            None => col
                .child(message(
                    crate::i18n::tr("Drawing the sheet ...").into(),
                    false,
                    cx,
                ))
                .into_any_element(),
            Some(Err(e)) => col.child(message(e, true, cx)).into_any_element(),
            Some(Ok(d)) => {
                let view = ui.view.clone();
                let bbox = d.bbox;
                let dd = d.clone();
                let vv = view.clone();
                // the hovered and the selected view or dimension of the sheet, in sheet mm (drawings_ext)
                let (hov_box, sel_box) = super::drawings_ext::marks_for(sheet);
                let origin = d.origin;
                let area = canvas(
                    move |bounds, _, _| bounds,
                    move |_, bounds, window, _| {
                        let mut v = vv.borrow_mut();
                        v.bounds = bounds;
                        if v.fitted {
                            v.fit(dd.bbox);
                        }
                        paint_dxf(window, bounds, &dd, &v);
                        if let Some(b) = hov_box {
                            super::drawings_ext::paint_box(window, bounds, &v, origin, b, 0x9d7cf0);
                        }
                        if let Some(b) = sel_box {
                            super::drawings_ext::paint_box(window, bounds, &v, origin, b, 0xf59f3a);
                        }
                    },
                )
                .size_full();
                let (v1, v2, v3, v4) = (view.clone(), view.clone(), view.clone(), view.clone());
                // where on the sheet (mm) a pixel of the area is: the drawing's origin plus its relative point
                let sheet_json = Some(sheet.clone());
                let (sh_move, sh_up) = (sheet_json.clone(), sheet_json);
                let (vm, vu) = (view.clone(), view.clone());
                let at_sheet = move |v: &DxfView, pos: Point<Pixels>| {
                    let o = v.bounds.origin;
                    let (x, y) = v.to_model(
                        f64::from(f32::from(pos.x - o.x)),
                        f64::from(f32::from(pos.y - o.y)),
                    );
                    (x + origin[0], y + origin[1])
                };
                let (at_move, at_up) = (at_sheet.clone(), at_sheet);
                let surface = div()
                    .id("dw-surface")
                    .flex_1()
                    .overflow_hidden()
                    .cursor_grab()
                    .child(area)
                    .on_scroll_wheel(cx.listener(move |_, ev: &ScrollWheelEvent, _, cx| {
                        let mut v = v1.borrow_mut();
                        let dy = f64::from(f32::from(ev.delta.pixel_delta(px(33.)).y));
                        let o = v.bounds.origin;
                        let at = (
                            f64::from(f32::from(ev.position.x - o.x)),
                            f64::from(f32::from(ev.position.y - o.y)),
                        );
                        v.zoom_by(1.0015f64.powf(dy), Some(at), bbox);
                        cx.notify();
                    }))
                    .on_mouse_down(
                        MouseButton::Left,
                        cx.listener(move |_, ev: &MouseDownEvent, _, _| {
                            let mut v = v2.borrow_mut();
                            let (cx0, cy0) = (v.cx, v.cy);
                            v.drag = Some((ev.position, cx0, cy0));
                        }),
                    )
                    .on_mouse_move(cx.listener(move |this, ev: &MouseMoveEvent, _, cx| {
                        let mut v = v3.borrow_mut();
                        if let (Some((from, cx0, cy0)), Some(_)) = (v.drag, ev.pressed_button) {
                            let s = v.scale;
                            v.cx = cx0 - f64::from(f32::from(ev.position.x - from.x)) / s;
                            v.cy = cy0 + f64::from(f32::from(ev.position.y - from.y)) / s;
                            v.fitted = false;
                            cx.notify();
                        } else if let Some(sh) = &sh_move {
                            // hover: mark the view or dimension under the pointer
                            let (x, y) = at_move(&vm.borrow(), ev.position);
                            if this.drawing_hover(sh, x, y) {
                                cx.notify();
                            }
                        }
                    }))
                    .on_mouse_up(
                        MouseButton::Left,
                        cx.listener(move |this, ev: &MouseUpEvent, _, cx| {
                            // a click (the pointer did not travel) selects, a drag only pans
                            let moved = v4.borrow().drag.is_some_and(|(from, _, _)| {
                                let (dx, dy) = (ev.position.x - from.x, ev.position.y - from.y);
                                f32::from(dx).hypot(f32::from(dy)) > 4.0
                            });
                            v4.borrow_mut().drag = None;
                            if !moved {
                                if let Some(sh) = &sh_up {
                                    let (x, y) = at_up(&vu.borrow(), ev.position);
                                    this.drawing_click(sh, x, y, cx);
                                }
                            }
                        }),
                    );
                col = col.child(surface);
                // layers and zoom
                let (hidden, pct) = {
                    let v = view.borrow();
                    (v.hidden.clone(), v.percent(bbox))
                };
                let mut bar = div()
                    .flex_none()
                    .px(px(10.))
                    .py(px(6.))
                    .flex()
                    .flex_wrap()
                    .items_center()
                    .gap(px(6.))
                    .border_t_1()
                    .border_color(c(LINE))
                    .child(tool_btn("dw-zout", "minus").on_click({
                        let v = view.clone();
                        cx.listener(move |_, _: &ClickEvent, _, cx| {
                            v.borrow_mut().zoom_by(1.0 / STEP, None, bbox);
                            cx.notify();
                        })
                    }))
                    .child(
                        div()
                            .w(px(44.))
                            .text_center()
                            .text_size(px(11.))
                            .text_color(c(TX2))
                            .child(format!("{pct}%")),
                    )
                    .child(tool_btn("dw-zin", "plus").on_click({
                        let v = view.clone();
                        cx.listener(move |_, _: &ClickEvent, _, cx| {
                            v.borrow_mut().zoom_by(STEP, None, bbox);
                            cx.notify();
                        })
                    }))
                    .child(tool_btn("dw-fit", "fit").on_click({
                        let v = view.clone();
                        cx.listener(move |_, _: &ClickEvent, _, cx| {
                            v.borrow_mut().fit(bbox);
                            cx.notify();
                        })
                    }))
                    .child(tool_btn("dw-fitw", "fitw").on_click({
                        let v = view.clone();
                        cx.listener(move |_, _: &ClickEvent, _, cx| {
                            super::drawings_ext::fit_width(&mut v.borrow_mut(), bbox);
                            cx.notify();
                        })
                    }));
                if let Some(b) = bbox {
                    let (w, h) = (b[2] - b[0], b[3] - b[1]);
                    let span = w.max(h) / 1000.0;
                    bar = bar.child(div().text_size(px(11.)).text_color(c(TX3)).child(format!(
                        "{} x {}{}",
                        fmt_step(w, span),
                        fmt_step(h, span),
                        d.units.as_ref().map(|u| format!(" {u}")).unwrap_or_default()
                    )));
                }
                if d.layers.len() > 1 {
                    for (i, l) in d.layers.iter().enumerate().take(24) {
                        let on = !hidden.contains(&i);
                        let v = view.clone();
                        bar = bar.child(
                            div()
                                .id(("dw-layer", i))
                                .flex()
                                .items_center()
                                .gap(px(4.))
                                .px(px(6.))
                                .h(px(22.))
                                .rounded(px(5.))
                                .cursor_pointer()
                                .text_size(px(11.))
                                .text_color(if on { c(TX2) } else { c(TX3) })
                                .opacity(if on { 1.0 } else { 0.55 })
                                .hover(|x| x.bg(c(S3)))
                                .child(
                                    div()
                                        .size(px(8.))
                                        .rounded(px(4.))
                                        .bg(rgb(hex_color(&l.color))),
                                )
                                .child(l.name.clone())
                                .on_click(cx.listener(move |_, _: &ClickEvent, _, cx| {
                                    let mut v = v.borrow_mut();
                                    if !v.hidden.remove(&i) {
                                        v.hidden.insert(i);
                                    }
                                    cx.notify();
                                })),
                        );
                    }
                }
                let mut notes: Vec<String> = Vec::new();
                if d.truncated {
                    notes.push(
                        crate::i18n::tr("A very large drawing: only a part is shown.").into(),
                    );
                }
                if d.issues > 0 {
                    notes.push(crate::tf!(
                        "{} problem(s) in the file were worked around; the file is unchanged.",
                        d.issues
                    ));
                }
                if !d.skipped.is_empty() {
                    notes.push(crate::tf!(
                        "Not drawn: {}.",
                        d.skipped
                            .iter()
                            .map(|(k, n)| format!("{n} {k}"))
                            .collect::<Vec<_>>()
                            .join(", ")
                    ));
                }
                col = col.child(bar);
                if !notes.is_empty() {
                    col = col.child(
                        div()
                            .flex_none()
                            .px(px(12.))
                            .py(px(3.))
                            .text_size(px(11.))
                            .text_color(c(WARN))
                            .child(notes.join(" ")),
                    );
                }
                col.into_any_element()
            }
        }
    }

    /// Views, dimensions and warnings of the sheet (the card of the Electron view), as short lists.
    fn drawing_details(&mut self, d: &serde_json::Value, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div()
            .id("dw-details")
            .flex_none()
            .max_h(px(150.))
            .overflow_y_scroll()
            .px(px(12.))
            .py(px(6.))
            .border_t_1()
            .border_color(c(LINE))
            .bg(c(S2))
            .flex()
            .flex_col()
            .gap(px(2.));
        let head = |t: &str| {
            div()
                .pt(px(4.))
                .text_size(px(10.))
                .font_weight(FontWeight::SEMIBOLD)
                .text_color(c(TX3))
                .child(t.to_string())
        };
        let views = d["views"].as_array().cloned().unwrap_or_default();
        if !views.is_empty() {
            col = col.child(head(crate::i18n::tr("VIEWS")));
            for (vi, v) in views.iter().enumerate() {
                let at = match (v["file"].as_str(), v["line"].as_i64()) {
                    (Some(f), Some(l)) => format!(" \u{b7} {f}:{l}"),
                    (Some(f), None) => format!(" \u{b7} {f}"),
                    _ => String::new(),
                };
                // a click marks the view on the sheet and shows it in 3D (drawlink)
                let sheet = d.clone();
                let on = super::drawings_ext::selected().is_some_and(|m| {
                    m.hit == super::drawings_ext::Hit::View(vi)
                        && Some(m.sheet.as_str()) == d["id"].as_str()
                });
                col = col.child(
                    div()
                        .id(("dw-view-row", vi))
                        .px(px(4.))
                        .rounded(px(4.))
                        .cursor_pointer()
                        .hover(|x| x.bg(c(S3)))
                        .when(on, |x| x.bg(c(S3)))
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(format!(
                            "{} \u{b7} {} \u{b7} {}{at}",
                            v["name"].as_str().unwrap_or(""),
                            v["kind"].as_str().unwrap_or("view"),
                            v["scale"].as_str().unwrap_or("")
                        ))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            let m = super::drawings_ext::Marked {
                                sheet: sheet["id"].as_str().unwrap_or("").to_string(),
                                hit: super::drawings_ext::Hit::View(vi),
                            };
                            this.drawing_select(&sheet, Some(m), cx)
                        })),
                );
            }
        }
        let dims = d["dims"].as_array().cloned().unwrap_or_default();
        if !dims.is_empty() {
            col = col.child(head(crate::i18n::tr("DIMENSIONS")));
            for (di, dm) in dims.iter().enumerate().take(30) {
                let sheet = d.clone();
                col = col.child(
                    div()
                        .id(("dw-dim-row", di))
                        .px(px(4.))
                        .rounded(px(4.))
                        .cursor_pointer()
                        .hover(|x| x.bg(c(S3)))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            let m = super::drawings_ext::Marked {
                                sheet: sheet["id"].as_str().unwrap_or("").to_string(),
                                hit: super::drawings_ext::Hit::Dim(di),
                            };
                            this.drawing_select(&sheet, Some(m), cx)
                        }))
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(format!(
                            "{}{}",
                            dm["text"]
                                .as_str()
                                .or(dm["label"].as_str())
                                .or(dm["name"].as_str())
                                .unwrap_or("dimension"),
                            dm["value"]
                                .as_f64()
                                .map(|v| format!(" = {v}"))
                                .unwrap_or_default()
                        )),
                );
            }
        }
        let warns = d["warnings"].as_array().cloned().unwrap_or_default();
        if !warns.is_empty() {
            col = col.child(head(crate::i18n::tr("WARNINGS")));
            for (wi, w) in warns.iter().enumerate() {
                // a warning with a place in the code opens it there
                let at = w["file"]
                    .as_str()
                    .map(|f| (f.to_string(), w["line"].as_u64().unwrap_or(1).max(1)));
                let has = at.is_some();
                col = col.child(
                    div()
                        .id(("dw-warn-row", wi))
                        .px(px(4.))
                        .rounded(px(4.))
                        .when(has, |x| x.cursor_pointer().hover(|x| x.bg(c(S3))))
                        .text_size(px(12.))
                        .text_color(c(ACC_TX))
                        .child(w["message"].as_str().unwrap_or("").to_string())
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            if let Some((f, l)) = at.clone() {
                                this.drawing_open_code(f, l, cx);
                            }
                        })),
                );
            }
        }
        let _ = TX;
        col.into_any_element()
    }
}

/// Copies `src` into `dir` without replacing anything: a taken name becomes `name (2).ext`.
pub fn copy_unique(src: &std::path::Path, dir: &std::path::Path) -> Result<PathBuf, String> {
    let name = src
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .ok_or(crate::i18n::tr("no file name"))?;
    let (stem, ext) = match name.rsplit_once('.') {
        Some((s, e)) => (s.to_string(), format!(".{e}")),
        None => (name.clone(), String::new()),
    };
    let mut dest = dir.join(&name);
    let mut i = 2;
    while dest.exists() {
        dest = dir.join(format!("{stem} ({i}){ext}"));
        i += 1;
    }
    // create_new: should the name appear between the check and the copy, the copy fails instead of overwriting
    let mut out = std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&dest)
        .map_err(|e| e.to_string())?;
    let mut input = std::fs::File::open(src).map_err(|e| e.to_string())?;
    std::io::copy(&mut input, &mut out).map_err(|e| e.to_string())?;
    Ok(dest)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn view_800x600() -> DxfView {
        DxfView {
            bounds: Bounds::new(point(px(0.), px(0.)), gpui::size(px(800.), px(600.))),
            ..Default::default()
        }
    }

    #[test]
    fn fit_centers_and_leaves_a_margin() {
        let mut v = view_800x600();
        let b = Some([-50.0, -25.0, 50.0, 25.0]);
        v.fit(b);
        assert!(v.fitted);
        // 100 wide in 800 - 32: the width decides
        assert!((v.scale - 7.68).abs() < 1e-9, "{}", v.scale);
        assert_eq!((v.cx, v.cy), (0.0, 0.0));
        assert_eq!(v.percent(b), 100);
    }

    #[test]
    fn a_point_does_not_magnify_endlessly() {
        let s = DxfView::fit_scale(800.0, 600.0, Some([0.0, 0.0, 0.0, 0.0]));
        assert!(s.is_finite() && s > 0.0);
        assert_eq!(DxfView::fit_scale(800.0, 600.0, None), 1.0);
        assert_eq!(
            DxfView::fit_scale(0.0, 0.0, Some([0.0, 0.0, 1.0, 1.0])),
            1.0
        );
    }

    #[test]
    fn zoom_keeps_the_point_under_the_pointer() {
        let mut v = view_800x600();
        let b = Some([-50.0, -25.0, 50.0, 25.0]);
        v.fit(b);
        let before = v.to_model(600.0, 200.0);
        v.zoom_by(2.0, Some((600.0, 200.0)), b);
        let after = v.to_model(600.0, 200.0);
        assert!((before.0 - after.0).abs() < 1e-9 && (before.1 - after.1).abs() < 1e-9);
        assert!(!v.fitted);
        assert_eq!(v.percent(b), 200);
        // limits
        v.zoom_by(1e12, None, b);
        assert!(v.percent(b) as f64 <= MAX_ZOOM * 100.0);
        v.zoom_by(1e-12, None, b);
        assert!(v.percent(b) >= 5);
    }

    #[test]
    fn line_width_is_clamped() {
        assert_eq!(line_px(0.0), 1.0);
        assert!((line_px(1.0) - 3.2).abs() < 1e-6);
        assert_eq!(line_px(10.0), 6.0);
    }

    #[test]
    fn copy_never_replaces() {
        let d = tempfile::tempdir().unwrap();
        let src = d.path().join("a.dxf");
        std::fs::write(&src, "new").unwrap();
        let out = d.path().join("out");
        std::fs::create_dir(&out).unwrap();
        std::fs::write(out.join("a.dxf"), "old").unwrap();
        let p = copy_unique(&src, &out).unwrap();
        assert_eq!(p, out.join("a (2).dxf"));
        assert_eq!(std::fs::read_to_string(out.join("a.dxf")).unwrap(), "old");
        let p = copy_unique(&src, &out).unwrap();
        assert_eq!(p, out.join("a (3).dxf"));
    }
}
