//! The chat composer's extras (`chat.ts`, `aiparts.ts`): pictures to send with a message and the effort chip. The logic
//! (picture checks, the `prompt` command with images, effort levels) is `soma_core::somaai_ext`; this file is the UI and
//! the calls to pi. Pasting a picture from the clipboard is not done (ISSUES I-029): "Attach" opens a file dialog.

use super::SomaApp;
use crate::icons::icon;
use crate::theme::{ACC, LINE, LINE2, S2, S3, TX, TX2, TX3, c};
use gpui::{
    AnyElement, ClickEvent, Context, InteractiveElement as _, IntoElement, ParentElement,
    StatefulInteractiveElement as _, Styled, Window, div, px,
};
use soma_core::somaai_ext::{self as ext, Attachment};
use std::sync::Arc;

#[derive(Default)]
pub struct ComposerUi {
    /// Pictures for the next message, as base64 (pi gets the bytes, never a path).
    pub images: Vec<Attachment>,
    /// The effort pi runs with and the ones its model offers (empty until pi was asked).
    pub effort: Option<String>,
    pub levels: Vec<String>,
    pub menu_open: bool,
    /// The pi process the effort was read from (its address), and whether a read is under way.
    read_for: usize,
    reading: bool,
}

impl SomaApp {
    /// Reads the effort from pi once per pi process (and again after a change).
    pub(super) fn composer_tick(&mut self, cx: &mut Context<Self>) {
        let Some(ai) = self.ai.clone() else {
            self.composer.read_for = 0;
            return;
        };
        let id = Arc::as_ptr(&ai) as usize;
        if self.composer.read_for == id || self.composer.reading {
            return;
        }
        self.composer.reading = true;
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    let st = ai.command(&serde_json::json!({"type": "get_state"}));
                    let av =
                        ai.command(&serde_json::json!({"type": "get_available_thinking_levels"}));
                    (st, av)
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.composer.reading = false;
                this.composer.read_for = id;
                let (cur, levels) = ext::read_effort(
                    r.0.data.as_ref().unwrap_or(&serde_json::Value::Null),
                    r.1.data.as_ref().unwrap_or(&serde_json::Value::Null),
                );
                this.composer.effort = cur;
                this.composer.levels = levels;
                cx.notify();
            });
        })
        .detach();
    }

    fn pick_images(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: false,
            multiple: true,
            prompt: Some(crate::i18n::tr("Attach").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                let _ = this.update(cx, |this, cx| {
                    for p in paths {
                        match ext::load_image(&p) {
                            Ok(a) => this.composer.images.push(a),
                            Err(e) => this.say(e, cx),
                        }
                    }
                    cx.notify();
                });
            }
        })
        .detach();
    }

    /// Another effort: at once when pi runs, otherwise saved for the next start (settings.json of pi's folder).
    pub(super) fn set_effort(&mut self, level: &str, cx: &mut Context<Self>) {
        self.composer.menu_open = false;
        let cmd = match ext::set_effort_command(level) {
            Ok(c) => c,
            Err(e) => return self.say(e, cx),
        };
        let Some(ai) = self.ai.clone() else {
            let dir = self.ws.dirs.user_data.join("somaai");
            match soma_core::aiauth::set_default_effort(&dir, level) {
                Ok(()) => {
                    self.composer.effort = Some(level.to_string());
                    self.say(
                        crate::tf!(
                            "Effort for new conversations: {}.",
                            ext::effort_label(level)
                        ),
                        cx,
                    );
                }
                Err(e) => self.say(e, cx),
            }
            return;
        };
        let level = level.to_string();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { ai.command(&cmd) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if r.ok {
                    this.composer.effort = Some(level);
                } else {
                    this.say(
                        r.error.unwrap_or_else(|| {
                            crate::i18n::tr("The effort could not be changed.").into()
                        }),
                        cx,
                    );
                }
                // read again: pi clamps the level to what its model supports
                this.composer.read_for = 0;
                cx.notify();
            });
        })
        .detach();
    }

    /// The pictures waiting to be sent, above the input, each with a remove button.
    pub(super) fn composer_images_row(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        if self.composer.images.is_empty() {
            return None;
        }
        let mut row = div().px(px(10.)).pt(px(8.)).flex().flex_wrap().gap(px(6.));
        for (i, m) in self.composer.images.iter().enumerate() {
            row = row.child(
                div()
                    .id(("ai-img", i))
                    .h(px(26.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .rounded(px(6.))
                    .bg(c(S3))
                    .border_1()
                    .border_color(c(LINE2))
                    .text_size(px(12.))
                    .text_color(c(TX2))
                    .child(icon("image", 13.))
                    .child(div().max_w(px(160.)).truncate().child(m.name.clone()))
                    .child(
                        div()
                            .id(("ai-img-x", i))
                            .cursor_pointer()
                            .hover(|d| d.text_color(c(TX)))
                            .child(icon("x", 12.))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                if i < this.composer.images.len() {
                                    this.composer.images.remove(i);
                                }
                                cx.notify();
                            })),
                    ),
            );
        }
        Some(row.into_any_element())
    }

    /// Attach button and effort chip for the composer's bottom row.
    pub(super) fn composer_buttons(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let shown =
            self.composer.effort.clone().or_else(|| {
                soma_core::aiauth::default_effort(&self.ws.dirs.user_data.join("somaai"))
            });
        let label = shown
            .as_deref()
            .map_or(crate::i18n::tr("Effort"), ext::effort_label);
        let chip = |id: &'static str| {
            div()
                .id(id)
                .h(px(28.))
                .px(px(8.))
                .flex()
                .items_center()
                .gap(px(6.))
                .rounded(px(6.))
                .cursor_pointer()
                .text_size(px(12.))
                .text_color(c(TX2))
                .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        };
        div()
            .flex()
            .items_center()
            .gap(px(2.))
            .child(chip("ai-attach").child(icon("clip", 14.)).on_click(
                cx.listener(|this, _: &ClickEvent, window, cx| this.pick_images(window, cx)),
            ))
            .child(
                chip("ai-effort")
                    .child(label)
                    .child(icon("down", 12.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.composer.menu_open = !this.composer.menu_open;
                        cx.notify();
                    })),
            )
            .into_any_element()
    }

    /// The effort menu: the levels the model offers (all of pi's when it was not asked yet), the recommended one marked.
    pub(super) fn composer_effort_menu(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        if !self.composer.menu_open {
            return None;
        }
        let levels: Vec<String> = if self.composer.levels.len() > 1 {
            self.composer.levels.clone()
        } else {
            ext::EFFORT_LEVELS.iter().map(|s| s.to_string()).collect()
        };
        let mut col = div()
            .mx(px(12.))
            .mb(px(6.))
            .p(px(6.))
            .flex()
            .flex_col()
            .gap(px(2.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2))
            .child(
                div()
                    .px(px(8.))
                    .py(px(4.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr(
                        "Effort: how long LazyCAD AI thinks before it answers",
                    )),
            );
        for (i, l) in levels.into_iter().enumerate() {
            let on = self.composer.effort.as_deref() == Some(l.as_str());
            let note = if l == ext::RECOMMENDED_EFFORT {
                " (recommended)"
            } else {
                ""
            };
            let lvl = l.clone();
            col = col.child(
                div()
                    .id(("ai-lvl", i))
                    .h(px(28.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .rounded(px(6.))
                    .cursor_pointer()
                    .text_size(px(12.5))
                    .text_color(c(if on { ACC } else { TX }))
                    .border_color(c(LINE))
                    .hover(|d| d.bg(c(S3)))
                    .child(format!("{}{note}", ext::effort_label(&l)))
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.set_effort(&lvl, cx)),
                    ),
            );
        }
        Some(col.into_any_element())
    }
}
