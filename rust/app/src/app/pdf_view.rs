//! The PDF view of the file tree (`pdfview.ts`): one page at a time as a picture drawn by the project's Python
//! (`soma_core::pdfpages`), with page and zoom buttons and the keys of the Electron viewer (arrows and Page Up/Down for the
//! page, + and - for the zoom). Child module of `app`.

use super::SomaApp;
use crate::icons::icon;
use crate::theme::{ACC_TX, LINE, S3, TX, TX2, TX3, acc_line, acc_tint, c};
use gpui::{
    AnyElement, ClickEvent, Context, InteractiveElement as _, KeyDownEvent, ParentElement,
    StatefulInteractiveElement as _, Styled, div, img, prelude::*, px,
};
use std::path::PathBuf;

pub const SCALES: [f32; 7] = [0.75, 1.0, 1.25, 1.5, 2.0, 3.0, 4.0];

pub struct PdfUi {
    pub rel: String,
    pub page: usize,
    pub pages: usize,
    /// Index into `SCALES`.
    pub zoom: usize,
    pub png: Option<PathBuf>,
    pub error: Option<String>,
    pub loading: bool,
    /// Counts requests: a picture that arrives for an older one is dropped.
    job: u64,
}

impl Default for PdfUi {
    fn default() -> Self {
        Self {
            rel: String::new(),
            page: 0,
            pages: 0,
            zoom: 3,
            png: None,
            error: None,
            loading: false,
            job: 0,
        }
    }
}

fn btn(id: &'static str, label: &str, on: bool) -> gpui::Stateful<gpui::Div> {
    div()
        .id(id)
        .h(px(24.))
        .min_w(px(26.))
        .px(px(8.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(6.))
        .text_size(px(12.))
        .border_1()
        .border_color(if on { acc_line() } else { c(LINE) })
        .text_color(if on { c(ACC_TX) } else { c(TX2) })
        .when(on, |d| d.cursor_pointer().hover(|d| d.bg(acc_tint())))
        .when(!on, |d| d.opacity(0.4))
        .child(label.to_string())
}

impl SomaApp {
    /// A PDF was picked in the tree: start at its first page.
    pub(super) fn tree_pdf_open(&mut self, rel: &str, cx: &mut Context<Self>) {
        let p = &mut self.files.tree.pdf;
        if p.rel != rel {
            let zoom = p.zoom;
            *p = PdfUi {
                rel: rel.to_string(),
                zoom,
                job: p.job,
                ..Default::default()
            };
        }
        self.tree_pdf_load(cx);
    }

    fn tree_pdf_load(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let p = &mut self.files.tree.pdf;
        let Ok(abs) = soma_core::paths::resolve_inside(&m.dir, &p.rel) else {
            return;
        };
        p.job += 1;
        p.loading = true;
        p.error = None;
        let (job, page, scale) = (p.job, p.page, SCALES[p.zoom]);
        let cache = self.ws.dirs.previews().join("pdf");
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    soma_core::pdfpages::render_page(&python, &abs, &cache, page, scale)
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                let p = &mut this.files.tree.pdf;
                if p.job != job {
                    return;
                }
                p.loading = false;
                match r {
                    Ok(pg) => {
                        p.png = Some(pg.png);
                        p.pages = pg.pages;
                        p.page = p.page.min(pg.pages.saturating_sub(1));
                    }
                    Err(e) => p.error = Some(e),
                }
                cx.notify();
            });
        })
        .detach();
        cx.notify();
    }

    pub(super) fn tree_pdf_step(&mut self, pages: isize, zoom: isize, cx: &mut Context<Self>) {
        let p = &mut self.files.tree.pdf;
        let page = (p.page as isize + pages).clamp(0, p.pages.max(1) as isize - 1) as usize;
        let z = (p.zoom as isize + zoom).clamp(0, SCALES.len() as isize - 1) as usize;
        if page == p.page && z == p.zoom {
            return;
        }
        p.page = page;
        p.zoom = z;
        self.tree_pdf_load(cx);
    }

    /// The keys of the PDF view; true when one was used.
    pub(super) fn tree_pdf_key(&mut self, ev: &KeyDownEvent, cx: &mut Context<Self>) -> bool {
        let (pages, zoom) = match ev.keystroke.key.as_str() {
            "right" | "pagedown" | "down" => (1, 0),
            "left" | "pageup" | "up" => (-1, 0),
            "home" => (-(self.files.tree.pdf.page as isize), 0),
            "end" => (self.files.tree.pdf.pages as isize, 0),
            "+" | "=" => (0, 1),
            "-" => (0, -1),
            _ => return false,
        };
        self.tree_pdf_step(pages, zoom, cx);
        true
    }

    pub(super) fn tree_pdf_view(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let p = &self.files.tree.pdf;
        let (page, pages, zoom, loading) = (p.page, p.pages, p.zoom, p.loading);
        let rel = p.rel.clone();
        let name = rel.rsplit('/').next().unwrap_or(&rel).to_string();
        let body: AnyElement = match (&p.png, &p.error) {
            (_, Some(e)) => div()
                .flex_1()
                .flex()
                .flex_col()
                .items_center()
                .justify_center()
                .gap(px(8.))
                .text_color(c(TX3))
                .child(icon("f-pdf", 32.))
                .child(div().text_size(px(12.)).child(e.clone()))
                .into_any_element(),
            (Some(png), None) => div()
                .id("pdf-scroll")
                .flex_1()
                .min_h(px(0.))
                .overflow_scroll()
                .bg(c(S3))
                .p(px(12.))
                .child(img(png.clone()))
                .into_any_element(),
            _ => div()
                .flex_1()
                .flex()
                .items_center()
                .justify_center()
                .text_color(c(TX3))
                .child(crate::i18n::tr("Drawing the page ..."))
                .into_any_element(),
        };
        let r = rel.clone();
        div()
            .id("pdf-view")
            .flex_1()
            .min_h(px(0.))
            .flex()
            .flex_col()
            .child(
                div()
                    .flex_none()
                    .px(px(12.))
                    .py(px(6.))
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(div().flex_1().truncate().text_color(c(TX)).child(name))
                    .child(btn("pdf-prev", "\u{2039}", page > 0).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.tree_pdf_step(-1, 0, cx)),
                    ))
                    .child(div().child(if pages == 0 {
                        "...".to_string()
                    } else {
                        format!("{} / {}", page + 1, pages)
                    }))
                    .child(btn("pdf-next", "\u{203a}", page + 1 < pages).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.tree_pdf_step(1, 0, cx)),
                    ))
                    .child(btn("pdf-zoom-out", "\u{2212}", zoom > 0).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.tree_pdf_step(0, -1, cx)),
                    ))
                    .child(div().w(px(40.)).flex().justify_center().child(format!(
                        "{}%",
                        (super::pdf_view::SCALES[zoom] * 100.0 / 1.5).round() as i64
                    )))
                    .child(btn("pdf-zoom-in", "+", zoom + 1 < SCALES.len()).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.tree_pdf_step(0, 1, cx)),
                    ))
                    .child(
                        btn(
                            "pdf-system",
                            crate::i18n::tr("Open in the PDF viewer"),
                            true,
                        )
                        .on_click(cx.listener(
                            move |this, _: &ClickEvent, _, cx| this.tree_open_system(&r, cx),
                        )),
                    )
                    .when(loading, |d| d.child(div().text_color(c(TX3)).child("...")))
                    .into_any_element(),
            )
            .child(body)
            .into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_default_zoom_is_a_listed_scale() {
        assert!(PdfUi::default().zoom < SCALES.len());
        assert!(SCALES.windows(2).all(|w| w[0] < w[1]));
    }
}
