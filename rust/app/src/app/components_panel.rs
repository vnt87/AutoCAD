//! The Components side panel: other LazyCAD models inside this one (discussion #21). The Electron app shows them in the
//! structure tree (`tree.ts`) with a state chip per component and its context menu; here they also have a panel of their
//! own, with the same states and actions (insert linked or as a copy, update, relink, unlink, open the original).
//! The logic is `soma-core::components`; the questions before anything is replaced stay with the shell (`Decision`).

use super::import::{chip, tool_btn};
use super::{Decision, SomaApp};
use crate::icons::icon;
use crate::theme::{ACC_TX, ERR, LINE, OK, S2, S3, TX, TX2, TX3, WARN, c};
use gpui::{
    AnyElement, ClickEvent, Context, InteractiveElement as _, IntoElement, ParentElement,
    StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use serde_json::Value;

/// Panel state: the row whose actions are shown.
#[derive(Default)]
pub struct ComponentsUi {
    pub open: Option<String>,
}

/// What a component's state means, in the words of the Electron tree's tooltips.
pub fn state_text(state: &str) -> &'static str {
    match state {
        "current" => crate::i18n::tr("Linked to another model, up to date"),
        "outdated" => crate::i18n::tr("Linked, the original has changed"),
        "missing" => crate::i18n::tr("Linked, the original is not found"),
        _ => crate::i18n::tr("Independent copy of another model"),
    }
}

/// Colour of the state chip: green current, yellow outdated, red missing, grey copy.
pub fn state_color(state: &str) -> u32 {
    match state {
        "current" => OK,
        "outdated" => WARN,
        "missing" => ERR,
        _ => TX3,
    }
}

/// Counts for the summary line under the header: (linked, outdated, missing, copies).
pub fn summary(list: &[Value]) -> (usize, usize, usize, usize) {
    let n = |s: &str| list.iter().filter(|c| c["state"] == s).count();
    (
        n("current") + n("outdated") + n("missing"),
        n("outdated"),
        n("missing"),
        n("copy"),
    )
}

impl SomaApp {
    /// Opens the original of a component in a LazyCAD window of its own: a second process of this app, which finds out by
    /// itself whether the model is open elsewhere (`openlock`).
    fn open_original(&mut self, name: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let python = soma_core::paths::python_exe(None);
        let (path, _) = match soma_core::components::component_source(&python, &m.dir, name) {
            Ok(p) => p,
            Err(e) => return self.say(e, cx),
        };
        let exe = match std::env::current_exe() {
            Ok(e) => e,
            Err(e) => return self.say(crate::tf!("Cannot start a window: {}", e), cx),
        };
        let mut cmd = std::process::Command::new(exe);
        // the development self test must not run in the second window
        cmd.arg(&path).env_remove("SOMA_SELFTEST");
        match cmd.spawn() {
            Ok(_) => self.say(
                crate::tf!("Opening {} in a window of its own ...", path.display()),
                cx,
            ),
            Err(e) => self.say(crate::tf!("Could not open the original: {}", e), cx),
        }
    }

    /// The body of the panel (the shell draws the header with the close button).
    pub(super) fn components_side(
        &mut self,
        _window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut col = div()
            .id("components-body")
            .size_full()
            .flex()
            .flex_col()
            .overflow_y_scroll();
        if self.model.is_none() {
            return col
                .child(
                    div()
                        .p(px(14.))
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("Open a model to see its components.")),
                )
                .into_any_element();
        }
        col = col.child(
            div()
                .px(px(14.))
                .pt(px(10.))
                .text_size(px(12.))
                .text_color(c(TX3))
                .child(crate::i18n::tr("Other LazyCAD models inside this one. Linked: follows the original. Copy: independent.")),
        );
        col = col.child(
            div()
                .px(px(12.))
                .py(px(8.))
                .flex()
                .flex_wrap()
                .gap(px(6.))
                .child(
                    chip("comp-linked", crate::i18n::tr("Insert linked ..."), true).on_click(
                        cx.listener(|this, _: &ClickEvent, window, cx| {
                            this.insert_dialog(false, window, cx)
                        }),
                    ),
                )
                .child(
                    chip("comp-copy", crate::i18n::tr("Insert copy ..."), false).on_click(
                        cx.listener(|this, _: &ClickEvent, window, cx| {
                            this.insert_dialog(true, window, cx)
                        }),
                    ),
                )
                .child(
                    chip("comp-update-all", crate::i18n::tr("Update all"), false).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| this.update_components(None, cx)),
                    ),
                ),
        );
        if let Some(e) = &self.jobs.components_error {
            col = col.child(
                div()
                    .px(px(14.))
                    .py(px(4.))
                    .text_size(px(12.))
                    .text_color(c(ERR))
                    .child(crate::tf!("The components could not be checked: {}", e)),
            );
        }
        let list = self.jobs.components.clone();
        if list.is_empty() && self.jobs.components_error.is_none() {
            return col
                .child(
                    div()
                        .px(px(14.))
                        .py(px(6.))
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr(
                            "No components yet. Insert one, or drop a .soma file onto the model.",
                        )),
                )
                .into_any_element();
        }
        let (linked, outdated, missing, copies) = summary(&list);
        let mut parts = vec![
            crate::tf!("{} linked", linked),
            crate::tf!("{} copies", copies),
        ];
        if outdated > 0 {
            parts.push(crate::tf!("{} outdated", outdated));
        }
        if missing > 0 {
            parts.push(crate::tf!("{} missing", missing));
        }
        col = col.child(
            div()
                .px(px(14.))
                .pb(px(4.))
                .text_size(px(11.))
                .text_color(c(TX3))
                .child(parts.join(" \u{b7} ")),
        );
        let open = self.files.components.open.clone();
        for (i, comp) in list.iter().enumerate() {
            let name = comp["name"].as_str().unwrap_or("").to_string();
            let state = comp["state"].as_str().unwrap_or("copy").to_string();
            let is_link = comp["mode"] == "link" || comp["source"].as_str().is_some();
            let selected = open.as_deref() == Some(name.as_str());
            let n_row = name.clone();
            let mut row = div()
                .id(("comp-row", i))
                .mx(px(6.))
                .px(px(8.))
                .py(px(6.))
                .rounded(px(6.))
                .flex()
                .flex_col()
                .gap(px(4.))
                .cursor_pointer()
                .when(selected, |d| d.bg(c(S2)))
                .hover(|d| d.bg(c(S3)))
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    let cur = &mut this.files.components.open;
                    *cur = if cur.as_deref() == Some(n_row.as_str()) {
                        None
                    } else {
                        Some(n_row.clone())
                    };
                    cx.notify();
                }));
            row = row.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        div()
                            .text_color(c(state_color(&state)))
                            .child(icon(if is_link { "link" } else { "copy" }, 14.)),
                    )
                    .child(
                        div()
                            .flex_1()
                            .overflow_hidden()
                            .text_ellipsis()
                            .whitespace_nowrap()
                            .text_color(c(TX))
                            .child(name.clone()),
                    )
                    .child(
                        div()
                            .text_size(px(11.))
                            .text_color(if state == "outdated" {
                                c(ACC_TX)
                            } else {
                                c(TX3)
                            })
                            .child(match state.as_str() {
                                "outdated" => "outdated",
                                "missing" => crate::i18n::tr("not found"),
                                "current" => crate::i18n::tr("up to date"),
                                _ => "copy",
                            }),
                    ),
            );
            if comp["changed"] == true {
                row = row.child(
                    div()
                        .pl(px(22.))
                        .text_size(px(11.))
                        .text_color(c(WARN))
                        .child(crate::i18n::tr("Changed in this model")),
                );
            }
            if let Some(msg) = comp["message"].as_str().filter(|m| !m.is_empty()) {
                row = row.child(
                    div()
                        .pl(px(22.))
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(msg.to_string()),
                );
            }
            if selected {
                let (a, b, d, e) = (name.clone(), name.clone(), name.clone(), name.clone());
                let mut acts = div().pl(px(22.)).pt(px(2.)).flex().flex_wrap().gap(px(4.));
                acts = acts.child(
                    div()
                        .w_full()
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(state_text(&state)),
                );
                if state == "outdated" {
                    acts = acts.child(tool_btn(("comp-upd", i), "refresh").on_click(cx.listener(
                        move |this, _: &ClickEvent, _, cx| {
                            this.update_components(Some(a.clone()), cx)
                        },
                    )));
                }
                if is_link {
                    acts = acts
                        .child(tool_btn(("comp-open", i), "openext").on_click(cx.listener(
                            move |this, _: &ClickEvent, _, cx| this.open_original(&b, cx),
                        )))
                        .child(tool_btn(("comp-relink", i), "link").on_click(cx.listener(
                            move |this, _: &ClickEvent, window, cx| {
                                this.relink_dialog(&d, window, cx)
                            },
                        )))
                        .child(tool_btn(("comp-unlink", i), "copy").on_click(cx.listener(
                            move |this, _: &ClickEvent, _, cx| {
                                this.decision = Some(Decision::Unlink { name: e.clone() });
                                cx.notify();
                            },
                        )));
                    acts = acts.child(div().w_full().text_size(px(11.)).text_color(c(TX3)).child(
                        crate::i18n::tr(
                            "Open the original \u{b7} Relink \u{b7} Make an independent copy",
                        ),
                    ));
                }
                row = row.child(acts);
            }
            col = col.child(row);
            col = col.child(div().h(px(1.)).mx(px(14.)).bg(c(LINE)).opacity(0.0));
        }
        let _ = (TX2,);
        col.into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn summary_counts_states() {
        let l = vec![
            json!({"state": "current"}),
            json!({"state": "outdated"}),
            json!({"state": "missing"}),
            json!({"state": "copy"}),
            json!({"state": "copy"}),
        ];
        assert_eq!(summary(&l), (3, 1, 1, 2));
        assert_eq!(summary(&[]), (0, 0, 0, 0));
    }

    #[test]
    fn state_words() {
        assert!(state_text("outdated").contains("changed"));
        assert!(state_text("anything").contains("Independent"));
        assert_eq!(state_color("current"), OK);
    }
}
