//! The bodies of the selection and measure panels (the frame, dragging and holes are in `floating.rs`).
//!
//! Both only show what the viewer reports (`panel_state`) and send what the person presses (`panel_cmd`): the tools stay in the
//! 3D view. The measure rows arrive as a list of `{k: "row" | "main" | ...}` the same way the measure tool writes them.

use super::*;
use crate::i18n::tr;
use crate::icons::icon;
use crate::theme::{ACC, ERR, LINE, S1, S3, TX, TX2, TX3, VIO, WARN, acc_tint, c, ca};
use gpui_component::Selectable as _;
use gpui_component::button::Button;
use serde_json::Value;

/// `rgb(12, 34, 56)` or `rgba(12, 34, 56, 0.5)` (what a browser reports as a computed colour) as 0xRRGGBB. A fully
/// transparent colour is no colour.
pub fn css_rgb(text: &str) -> Option<u32> {
    let inner = text.trim().strip_prefix("rgb")?;
    let inner = inner.strip_prefix('a').unwrap_or(inner);
    let inner = inner.trim().strip_prefix('(')?.strip_suffix(')')?;
    let parts: Vec<f32> = inner
        .split([',', ' ', '/'])
        .filter(|p| !p.is_empty())
        .filter_map(|p| p.trim_end_matches('%').parse().ok())
        .collect();
    if parts.len() < 3 || parts.get(3).is_some_and(|a| *a <= 0.) {
        return None;
    }
    let ch = |v: f32| v.clamp(0., 255.).round() as u32;
    Some(ch(parts[0]) << 16 | ch(parts[1]) << 8 | ch(parts[2]))
}

fn str_of(v: &Value) -> String {
    v.as_str().unwrap_or("").to_string()
}

impl SomaApp {
    /// A line of text that gives way (ellipsis) instead of pushing the panel wider.
    fn card_line(text: String, color: u32, size: f32) -> gpui::Div {
        div()
            .min_w_0()
            .overflow_hidden()
            .whitespace_nowrap()
            .text_ellipsis()
            .text_size(px(size))
            .text_color(c(color))
            .child(text)
    }

    pub(super) fn selection_body(
        &mut self,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let s = self
            .floating
            .state("selection")
            .cloned()
            .unwrap_or(Value::Null);
        let code = Self::code_peek(&s["peek"]);
        let no_code = s["code"]["disabled"].as_bool().unwrap_or(true);
        let sizes = self.direct_card(&str_of(&s["name"]), window, cx);
        div()
            .flex()
            .flex_col()
            .gap_2()
            .child(Self::card_line(str_of(&s["info"]), TX2, 12.))
            .children(sizes)
            .children(code)
            .child(
                div()
                    .flex()
                    .gap_2()
                    .child(
                        Button::new("sel-code")
                            .small()
                            .outline()
                            .flex_1()
                            .disabled(no_code)
                            .label(tr("Code"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("selection", "code", Value::Null, cx)
                            })),
                    )
                    .child(
                        Button::new("sel-agent")
                            .small()
                            .primary()
                            .flex_1()
                            .label(tr("Send to agent"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("selection", "agent", Value::Null, cx)
                            })),
                    ),
            )
            .into_any_element()
    }

    /// A few lines of code with their numbers (the peek of a selection or of an error line), none when the viewer sends no
    /// lines and no text.
    fn code_peek(peek: &Value) -> Option<gpui::Div> {
        let rows: Vec<Value> = peek["rows"].as_array().cloned().unwrap_or_default();
        let (file, lines) = (str_of(&peek["file"]), str_of(&peek["lines"]));
        let (more, plain) = (str_of(&peek["more"]), str_of(&peek["plain"]));
        let mut code = div()
            .flex()
            .flex_col()
            .py(px(6.))
            .rounded(px(6.))
            .border_1()
            .border_color(c(LINE))
            .bg(c(S1))
            .overflow_hidden();
        let has_peek = !rows.is_empty() || !plain.is_empty();
        if !plain.is_empty() {
            code = code.child(Self::card_line(plain, TX3, 11.).px(px(10.)));
        }
        if !rows.is_empty() {
            // the header line (file, lines) is there for a selection, not for the lines of an error
            code = code.when(!file.is_empty(), |b| {
                b.child(
                    div()
                        .flex()
                        .justify_between()
                        .gap_2()
                        .px(px(10.))
                        .pb(px(3.))
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(Self::card_line(file, TX3, 11.))
                        .child(div().flex_none().child(lines)),
                )
            });
            for r in &rows {
                let hl = r["hl"].as_bool().unwrap_or(false);
                code = code.child(
                    div()
                        .flex()
                        .gap_2()
                        .px(px(10.))
                        .when(hl, |d| d.bg(acc_tint()))
                        .child(
                            Self::float_mono(str_of(&r["n"]))
                                .w(px(26.))
                                .flex_none()
                                .text_right(),
                        )
                        .child(
                            Self::card_line(str_of(&r["t"]), if hl { TX } else { TX2 }, 11.)
                                .font_family("IBM Plex Mono"),
                        ),
                );
            }
            if !more.is_empty() {
                code = code.child(Self::card_line(more, TX3, 11.).px(px(10.)).pt(px(3.)));
            }
        }
        has_peek.then_some(code)
    }

    /// A button of a card, outlined; `accent` for the one that sends something to the agent.
    fn card_button(
        id: &'static str,
        label: impl Into<String>,
        off: bool,
        accent: bool,
        cx: &mut Context<Self>,
        panel: &'static str,
        cmd: &'static str,
    ) -> Button {
        let b = Button::new(id)
            .small()
            .flex_1()
            .disabled(off)
            .label(label.into())
            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                this.panel_cmd(panel, cmd, Value::Null, cx)
            }));
        if accent { b.primary() } else { b.outline() }
    }

    pub(super) fn error_body(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let s = self.floating.state("error").cloned().unwrap_or(Value::Null);
        // folded: only the header shows
        if s["folded"].as_bool().unwrap_or(false) {
            return div().into_any_element();
        }
        let trace = str_of(&s["trace"]);
        let details_off = s["details"]["disabled"].as_bool().unwrap_or(true);
        div()
            .flex()
            .flex_col()
            .gap_2()
            .child(
                div()
                    .px(px(10.))
                    .py(px(8.))
                    .rounded(px(6.))
                    .bg(ca(ERR, 0.12))
                    .text_size(px(12.5))
                    .text_color(c(TX))
                    .child(str_of(&s["msg"])),
            )
            .children(Self::code_peek(&s["peek"]))
            .when(!trace.is_empty(), |d| {
                d.child(
                    div()
                        .max_h(px(180.))
                        .overflow_hidden()
                        .p(px(8.))
                        .rounded(px(6.))
                        .border_1()
                        .border_color(c(LINE))
                        .bg(c(S1))
                        .child(Self::float_mono(trace)),
                )
            })
            .child(
                div()
                    .flex()
                    .justify_end()
                    .gap_2()
                    .child(
                        Self::card_button(
                            "er-details",
                            tr("Details"),
                            details_off,
                            false,
                            cx,
                            "error",
                            "details",
                        )
                        .flex_none()
                        .selected(s["details"]["on"].as_bool().unwrap_or(false)),
                    )
                    .child(
                        Self::card_button(
                            "er-code",
                            tr("Open code"),
                            s["code"]["disabled"].as_bool().unwrap_or(true),
                            false,
                            cx,
                            "error",
                            "code",
                        )
                        .flex_none(),
                    )
                    .child(
                        Self::card_button(
                            "er-agent",
                            tr("Send to agent"),
                            false,
                            true,
                            cx,
                            "error",
                            "agent",
                        )
                        .flex_none(),
                    ),
            )
            .into_any_element()
    }

    /// A banner: an icon in a tinted box, two or three lines of text, and its buttons on the right.
    fn banner(
        icon_name: &str,
        title: String,
        lines: Vec<(String, u32)>,
        buttons: Vec<Button>,
    ) -> AnyElement {
        div()
            .flex()
            .items_center()
            .gap_3()
            .child(
                div()
                    .size(px(36.))
                    .flex_none()
                    .flex()
                    .items_center()
                    .justify_center()
                    .rounded(px(9.))
                    .bg(ca(VIO, 0.16))
                    .text_color(c(VIO))
                    .child(icon(icon_name, 18.)),
            )
            .child(
                div()
                    .flex_1()
                    .min_w_0()
                    .flex()
                    .flex_col()
                    .gap(px(2.))
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap_2()
                            .child(
                                Self::card_line(title, TX, 14.)
                                    .font_weight(gpui::FontWeight::SEMIBOLD),
                            )
                            .child(
                                div()
                                    .flex_none()
                                    .px(px(7.))
                                    .rounded_full()
                                    .bg(ca(VIO, 0.16))
                                    .text_size(px(11.))
                                    .text_color(c(VIO))
                                    .child(tr("view only")),
                            ),
                    )
                    .children(
                        lines
                            .into_iter()
                            .filter(|(t, _)| !t.is_empty())
                            .map(|(t, col)| div().text_size(px(12.)).text_color(c(col)).child(t)),
                    ),
            )
            .child(div().flex_none().flex().gap_2().children(buttons))
            .into_any_element()
    }

    pub(super) fn preview_body(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let s = self
            .floating
            .state("preview")
            .cloned()
            .unwrap_or(Value::Null);
        let mut buttons = vec![
            Self::card_button(
                "pv-live",
                tr("Back to now"),
                false,
                false,
                cx,
                "preview",
                "live",
            )
            .flex_none(),
        ];
        if s["restorable"].as_bool().unwrap_or(false) {
            buttons.push(
                Self::card_button(
                    "pv-restore",
                    tr("Restore"),
                    false,
                    true,
                    cx,
                    "preview",
                    "restore",
                )
                .flex_none(),
            );
        }
        Self::banner(
            "history",
            str_of(&s["title"]),
            vec![
                (str_of(&s["sub"]), TX2),
                (
                    tr(
                        "Your current work stays unchanged. Restore adds a new version, nothing is lost.",
                    )
                    .to_string(),
                    TX3,
                ),
            ],
            buttons,
        )
    }

    pub(super) fn fileview_body(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let s = self
            .floating
            .state("fileview")
            .cloned()
            .unwrap_or(Value::Null);
        Self::banner(
            "file",
            str_of(&s["title"]),
            vec![(str_of(&s["sub"]), TX2), (str_of(&s["hint"]), TX3)],
            vec![
                Self::card_button(
                    "fv-back",
                    tr("Back to model"),
                    false,
                    false,
                    cx,
                    "fileview",
                    "back",
                )
                .flex_none(),
            ],
        )
    }

    pub(super) fn measure_body(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let s = self
            .floating
            .state("measure")
            .cloned()
            .unwrap_or(Value::Null);
        let mut col = div().flex().flex_col().gap(px(3.));
        for r in s["rows"].as_array().cloned().unwrap_or_default() {
            let row = match r["k"].as_str().unwrap_or("") {
                "load" => div()
                    .flex()
                    .flex_col()
                    .gap_1()
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap_2()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(div().text_color(c(ACC)).child(icon("spin", 14.)))
                            .child(div().flex_1().child(str_of(&r["phase"])))
                            .child(div().text_color(c(TX3)).child(str_of(&r["time"]))),
                    )
                    // the indeterminate bar of the page, as a still segment
                    .child(
                        div()
                            .h(px(3.))
                            .rounded_full()
                            .bg(c(S3))
                            .child(div().h_full().w(px(90.)).rounded_full().bg(c(ACC))),
                    ),
                "err" => div()
                    .px(px(10.))
                    .py(px(8.))
                    .rounded(px(6.))
                    .bg(ca(ERR, 0.14))
                    .text_size(px(12.))
                    .text_color(c(ERR))
                    .child(str_of(&r["t"])),
                "hint" => div()
                    .text_size(px(12.))
                    .text_color(c(if r["warn"].as_bool().unwrap_or(false) {
                        WARN
                    } else {
                        TX3
                    }))
                    .child(str_of(&r["t"])),
                "main" => div()
                    .flex()
                    .items_baseline()
                    .justify_between()
                    .gap_3()
                    .pb_1()
                    .text_size(px(12.5))
                    .text_color(c(TX2))
                    .child(div().child(str_of(&r["label"])))
                    .child(
                        div()
                            .flex_none()
                            .text_size(px(20.))
                            .font_weight(gpui::FontWeight::SEMIBOLD)
                            .font_family("IBM Plex Mono")
                            .text_color(c(ACC))
                            .child(str_of(&r["value"])),
                    ),
                "sub" => Self::float_mono(str_of(&r["t"])).text_right(),
                "row" => div()
                    .flex()
                    .justify_between()
                    .gap_3()
                    .text_size(px(12.5))
                    .text_color(c(TX2))
                    .child(div().min_w_0().child(str_of(&r["label"])))
                    .child(
                        div()
                            .flex_none()
                            .text_size(px(12.))
                            .font_family("IBM Plex Mono")
                            .text_color(c(TX))
                            .child(str_of(&r["value"])),
                    ),
                "sep" => div().h(px(1.)).my(px(3.)).bg(c(LINE)),
                "ent" => div()
                    .flex()
                    .gap_2()
                    .min_w_0()
                    .child(
                        div()
                            .flex_none()
                            .text_size(px(12.))
                            .font_weight(gpui::FontWeight::SEMIBOLD)
                            .text_color(c(ACC))
                            .child(str_of(&r["tag"])),
                    )
                    .child(Self::card_line(str_of(&r["t"]), TX2, 12.).flex_1()),
                "title" => div()
                    .flex()
                    .items_baseline()
                    .gap_2()
                    .min_w_0()
                    .child(
                        div()
                            .flex_none()
                            .text_size(px(13.))
                            .font_weight(gpui::FontWeight::SEMIBOLD)
                            .child(str_of(&r["what"])),
                    )
                    .child(Self::card_line(str_of(&r["name"]), TX2, 12.).flex_1()),
                _ => continue,
            };
            col = col.child(row);
        }
        let again_off = s["again"]["disabled"].as_bool().unwrap_or(true);
        let agent_off = s["agent"]["disabled"].as_bool().unwrap_or(true);
        div()
            .flex()
            .flex_col()
            .gap_2()
            .child(col)
            .child(
                div()
                    .flex()
                    .gap_2()
                    .child(
                        Button::new("ms-again")
                            .small()
                            .outline()
                            .flex_1()
                            .disabled(again_off)
                            .label(tr("Measure again"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("measure", "again", Value::Null, cx)
                            })),
                    )
                    .child(
                        Button::new("ms-agent")
                            .small()
                            .primary()
                            .flex_1()
                            .disabled(agent_off)
                            .label(tr("Send to agent"))
                            .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.panel_cmd("measure", "agent", Value::Null, cx)
                            })),
                    ),
            )
            .into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::css_rgb;

    #[test]
    fn a_computed_colour_becomes_a_hex_number() {
        assert_eq!(css_rgb("rgb(255, 138, 0)"), Some(0xff8a00));
        assert_eq!(css_rgb("rgba(10, 20, 30, 0.5)"), Some(0x0a141e));
        assert_eq!(css_rgb("rgb(1 2 3 / 80%)"), Some(0x010203));
    }

    #[test]
    fn nothing_painted_is_no_colour() {
        assert_eq!(css_rgb("rgba(0, 0, 0, 0)"), None);
        assert_eq!(css_rgb(""), None);
        assert_eq!(css_rgb("var(--acc)"), None);
    }

    #[test]
    fn out_of_range_channels_are_clamped() {
        assert_eq!(css_rgb("rgb(300, -5, 0)"), Some(0xff0000));
    }
}
