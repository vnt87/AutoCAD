//! The agent column (LazyCAD AI), after the Electron app's `chat.ts`: a tab with the agent's state, the conversation as quiet
//! rows for tool calls and rendered text for answers, and a composer with the model and a send button.

use super::SomaApp;
use crate::icons::icon;
use crate::theme::{ACC, LINE, LINE2, OK, S2, S3, TERM, TX, TX2, TX3, acc_line, c};
use gpui::{
    AnyElement, ClickEvent, Context, ExternalPaths, FontWeight, InteractiveElement as _,
    IntoElement, ParentElement, SharedString, StatefulInteractiveElement as _, Styled, Window, div,
    px,
};
use gpui_component::{
    Sizable as _,
    button::Button,
    input::{Escape, Input, Paste},
    text::TextView,
};
use soma_core::chat::ChatItem;
use soma_core::chatview as view;

fn header_btn(id: &'static str, name: &str) -> gpui::Stateful<gpui::Div> {
    div()
        .id(id)
        .size(px(28.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(6.))
        .cursor_pointer()
        .text_color(c(TX2))
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .child(icon(name, 16.))
}

impl SomaApp {
    /// LazyCAD AI with its own tab row (the compact layout shows it alone).
    pub(super) fn agent_panel(
        &mut self,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        self.agent_panel_body(true, window, cx)
    }

    /// LazyCAD AI's chat. `with_tab`: draw its own tab row; the agent area (agent_tabs.rs) draws the tabs itself.
    pub(super) fn agent_panel_body(
        &mut self,
        with_tab: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let state_color = if self.chat.running || self.ai_starting {
            ACC
        } else if self.ai.is_some() {
            OK
        } else {
            TX3
        };
        let tab = div()
            .h(px(44.))
            .flex_none()
            .flex()
            .items_end()
            .px(px(10.))
            .border_b_1()
            .border_color(c(LINE))
            .child(
                div()
                    .h(px(40.))
                    .px(px(12.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .border_b_2()
                    .border_color(c(ACC))
                    .child(div().size(px(8.)).rounded_full().bg(c(state_color)))
                    .child(
                        div()
                            .font_weight(FontWeight::MEDIUM)
                            .child(crate::i18n::tr("LazyCAD AI")),
                    ),
            )
            .child(div().flex_1())
            .child(div().h(px(40.)).flex().items_center().gap(px(2.)).child(
                header_btn("ai-history", "history").on_click(cx.listener(
                    |this, _: &ClickEvent, _, cx| {
                        if this.sessions.is_some() {
                            this.sessions = None;
                            cx.notify();
                        } else {
                            this.models = None;
                            this.open_sessions(cx);
                        }
                    },
                )),
            ));
        let permissions = div()
            .flex_none()
            .h(px(32.))
            .px(px(14.))
            .flex()
            .items_center()
            .gap(px(8.))
            .text_size(px(12.))
            .text_color(c(TX2))
            .child(icon("shield", 14.))
            .child(crate::i18n::tr("Works with your permissions \u{b7}"))
            .child(
                div()
                    .id("ai-note-details")
                    .cursor_pointer()
                    .text_color(c(TX2))
                    .hover(|d| d.text_color(c(TX)))
                    .child(crate::i18n::tr("Details"))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.aix.note_forced = true;
                        cx.notify();
                    })),
            )
            .child(div().flex_1())
            .children(
                self.chat
                    .running
                    .then(|| div().text_color(c(ACC)).child(icon("spin", 13.))),
            )
            .child(
                div()
                    .id("ai-status")
                    .text_color(c(if self.chat.running { ACC } else { TX3 }))
                    .child(self.agent_status_text()),
            );

        let session_q = self.aix.session_q.read(cx).value().to_string();
        let model_q = self.aix.model_q.read(cx).value().to_string();
        let body: AnyElement = if !self.aix.signed_in {
            self.gate_card(cx)
        } else if !self.aix.note_seen || self.aix.note_forced {
            self.note_card(cx)
        } else if let Some(list) = &self.sessions {
            let mut menu = div()
                .id("session-menu")
                .flex_1()
                .min_h_0()
                .overflow_y_scroll()
                .p(px(10.))
                .flex()
                .flex_col()
                .gap(px(4.))
                .child(Input::new(&self.aix.session_q).small());
            if list.is_empty() {
                menu = menu.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("No earlier conversations in this model.")),
                );
            }
            for (i, s) in list
                .iter()
                .enumerate()
                .filter(|(_, s)| view::matches_query(&session_q, &[&s.title]))
            {
                let path = s.path.clone();
                let label = crate::tf!(
                    "{} ({} messages)",
                    if s.title.is_empty() {
                        crate::i18n::tr("Conversation")
                    } else {
                        &s.title
                    },
                    s.messages
                );
                menu = menu.child(
                    div()
                        .id(("session", i))
                        .px(px(10.))
                        .py(px(8.))
                        .rounded(px(6.))
                        .cursor_pointer()
                        .hover(|d| d.bg(c(S3)))
                        .child(label)
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.pick_session(path.clone(), cx)
                        })),
                );
            }
            menu.into_any_element()
        } else if let Some(list) = &self.models {
            let mut menu = div()
                .id("model-menu")
                .flex_1()
                .min_h_0()
                .overflow_y_scroll()
                .p(px(10.))
                .flex()
                .flex_col()
                .gap(px(4.))
                .child(Input::new(&self.aix.model_q).small());
            if list.is_empty() {
                menu = menu.child(div().text_size(px(12.)).text_color(c(TX3)).child(
                    crate::i18n::tr("No models: sign in first (Settings > LazyCAD AI)."),
                ));
            }
            let mut k = 0usize;
            for (heading, entries) in view::model_groups(list, &model_q) {
                if !heading.is_empty() {
                    menu = menu.child(
                        div()
                            .pt(px(8.))
                            .px(px(10.))
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .child(heading),
                    );
                }
                for (p, id, name) in entries {
                    let (p2, id2) = (p.clone(), id.clone());
                    k += 1;
                    menu = menu.child(
                        div()
                            .id(("model", k))
                            .px(px(10.))
                            .py(px(8.))
                            .rounded(px(6.))
                            .cursor_pointer()
                            .hover(|d| d.bg(c(S3)))
                            .child(format!("{name} ({p})"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.pick_model(&p2, &id2, cx)
                            })),
                    );
                }
            }
            if k == 0 && !list.is_empty() {
                menu = menu.child(
                    div()
                        .px(px(10.))
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("No model matches the search.")),
                );
            }
            menu.into_any_element()
        } else {
            self.conversation(window, cx)
        };

        let model_label: SharedString =
            soma_core::aiauth::default_model(&self.ws.dirs.user_data.join("somaai"))
                .map_or_else(|| crate::i18n::tr("Model").to_string(), |(_, id)| id)
                .into();
        let images_row = self.composer_images_row(cx);
        let effort_menu = self.composer_effort_menu(cx);
        let composer_btns = self.composer_buttons(cx);
        let stop = self.send_is_stop(cx);
        let composer = div()
            .absolute()
            .bottom_0()
            .left_0()
            .right_0()
            .flex_col()
            .p(px(12.))
            .child(
                // Percent widths do not resolve inside this panel (the composer stayed 245 px in a 418 px
                // column however often w_full was set), so it anchors by pixel offsets instead.
                div()
                    .w_full()
                    .rounded(px(10.))
                    .border_1()
                    .border_color(acc_line())
                    .bg(c(TERM))
                    .flex()
                    .flex_col()
                    .children(images_row)
                    .child(
                        div().px(px(8.)).pt(px(6.)).child(
                            Input::new(&self.chat_input)
                                .appearance(false)
                                .bordered(false),
                        ),
                    )
                    .child(
                        div()
                            .h(px(40.))
                            .px(px(10.))
                            .flex()
                            .items_center()
                            .gap(px(4.))
                            .child(
                                div()
                                    .id("ai-model")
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
                                    .child(model_label)
                                    .child(icon("down", 12.))
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        if this.models.is_some() {
                                            this.models = None;
                                            cx.notify();
                                        } else {
                                            this.sessions = None;
                                            this.open_model_menu(cx);
                                        }
                                    })),
                            )
                            .child(composer_btns)
                            .child(div().flex_1())
                            .child(
                                div()
                                    .id("ai-send")
                                    .size(px(28.))
                                    .flex()
                                    .items_center()
                                    .justify_center()
                                    .rounded_full()
                                    .cursor_pointer()
                                    .bg(c(ACC))
                                    .text_color(c(0x1b1206))
                                    .child(icon(if stop { "stop" } else { "arrowup" }, 16.))
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        if this.send_is_stop(cx) {
                                            this.agent_stop(cx)
                                        } else {
                                            this.send_chat(window, cx)
                                        }
                                    })),
                            ),
                    ),
            );

        div()
            .id("agent-panel")
            .size_full()
            .relative()
            .flex()
            .flex_col()
            // Esc stops LazyCAD AI while it works (the input passes Escape on when it has nothing to close)
            .on_action(cx.listener(|this, _: &Escape, _, cx| {
                if this.chat.running {
                    this.agent_stop(cx);
                    cx.stop_propagation();
                }
            }))
            // a picture on the clipboard goes with the next message; text is pasted by the input itself
            .capture_action(cx.listener(|this, _: &Paste, _, cx| {
                if this.paste_picture(cx) {
                    cx.stop_propagation();
                }
            }))
            .on_drop(cx.listener(|this, paths: &ExternalPaths, _, cx| {
                this.drop_pictures(paths.paths(), cx)
            }))
            .children(with_tab.then_some(tab))
            .child(permissions)
            .child(body)
            .children(effort_menu)
            .child(composer)
            .into_any_element()
    }

    /// The conversation: steps merged into rows, cards for questions, rendered text for the agent's answers, bubbles for
    /// the person's.
    fn conversation(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let mut list = div()
            .id("chat-list")
            .flex_1()
            .min_h_0()
            .overflow_y_scroll()
            .px(px(14.))
            .py(px(8.))
            // room for the composer, which anchors over the bottom of the panel
            .pb(px(110.))
            .flex()
            .flex_col()
            .gap(px(10.))
            .text_size(px(13.));
        if self.chat.items.is_empty() {
            list = list.child(div().text_color(c(TX3)).child(crate::i18n::tr(
                "LazyCAD AI works in the folder of the open model.",
            )));
        }
        let items = self.chat.items.clone();
        let mut i = 0usize;
        while i < items.len() {
            // consecutive steps are one block (rows with a count, Details, Show changes)
            if matches!(items[i], ChatItem::Tool { .. }) {
                let mut j = i;
                while j < items.len() && matches!(items[j], ChatItem::Tool { .. }) {
                    j += 1;
                }
                let steps: Vec<(usize, ChatItem)> = (i..j).map(|k| (k, items[k].clone())).collect();
                list = list.child(self.steps_block(steps, cx));
                i = j;
                continue;
            }
            let item = items[i].clone();
            list = list.child(match item {
                ChatItem::User(t) => div().flex().justify_end().child(
                    div()
                        .max_w(px(340.))
                        .px(px(12.))
                        .py(px(8.))
                        .rounded(px(10.))
                        .bg(c(S3))
                        .child(t),
                ),
                ChatItem::Assistant(t) => div().child(TextView::markdown(
                    SharedString::from(format!("chat-md-{i}")),
                    t,
                    window,
                    cx,
                )),
                ChatItem::Tool { .. } => div(),
                ChatItem::Notice(t) => div()
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(icon(
                        if t.starts_with("Worked for") {
                            "clock"
                        } else if t.starts_with("You stopped") {
                            "stop"
                        } else {
                            "info"
                        },
                        13.,
                    ))
                    .child(t),
                ChatItem::Answered { ok, text } => div()
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .text_size(px(12.))
                    .text_color(c(if ok { OK } else { TX3 }))
                    .child(icon(if ok { "check" } else { "x" }, 13.))
                    .child(text),
                ChatItem::Permission { id, title, options } => {
                    div().child(self.permission_card(id, title, options, cx))
                }
                ChatItem::Ask { id, questions } => {
                    div().child(self.ask_card(id, questions, window, cx))
                }
                ChatItem::Problem { text, crash } => {
                    div().child(self.problem_card(i, text, crash, cx))
                }
                ChatItem::Question {
                    id,
                    method,
                    title,
                    options,
                } => {
                    let mut buttons = div().flex().flex_wrap().gap(px(6.));
                    for (k, o) in options.iter().enumerate() {
                        let (id, method, label) = (id.clone(), method.clone(), o.clone());
                        buttons = buttons.child(
                            Button::new((SharedString::from(format!("q-{id}")), k))
                                .small()
                                .label(o.clone())
                                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                    this.answer_question(&id, &method, &label, cx)
                                })),
                        );
                    }
                    div()
                        .flex()
                        .flex_col()
                        .gap(px(8.))
                        .p(px(12.))
                        .rounded(px(8.))
                        .border_1()
                        .border_color(c(LINE2))
                        .bg(c(S2))
                        .child(title)
                        .child(buttons)
                }
            });
            i += 1;
        }
        list.into_any_element()
    }
}
