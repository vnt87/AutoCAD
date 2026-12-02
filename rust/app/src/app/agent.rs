//! The agent column (SOMA AI), after the Electron app's `chat.ts`: a tab with the agent's state, the conversation as quiet
//! rows for tool calls and rendered text for answers, and a composer with the model and a send button.

use super::SomaApp;
use crate::icons::icon;
use crate::theme::{
    ACC, ACC_TX, ERR, LINE, LINE2, OK, S1, S2, S3, TERM, TX, TX2, TX3, acc_line, c,
};
use gpui::{
    AnyElement, ClickEvent, Context, FontWeight, InteractiveElement as _, IntoElement,
    ParentElement, SharedString, StatefulInteractiveElement as _, Styled, Window, div, px,
};
use gpui_component::{Sizable as _, button::Button, input::Input, text::TextView};
use soma_core::chat::{ChatItem, ToolState};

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
    pub(super) fn agent_panel(
        &mut self,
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
                    .child(div().font_weight(FontWeight::MEDIUM).child("SOMA AI")),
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
            .child("Works with your permissions")
            .child(div().flex_1())
            .child(if self.ai_starting {
                "Starting ..."
            } else if self.chat.running {
                "Working ..."
            } else {
                ""
            });

        let body: AnyElement = if let Some(list) = &self.sessions {
            let mut menu = div()
                .id("session-menu")
                .flex_1()
                .min_h_0()
                .overflow_y_scroll()
                .p(px(10.))
                .flex()
                .flex_col()
                .gap(px(4.));
            if list.is_empty() {
                menu = menu.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child("No earlier conversations in this model."),
                );
            }
            for (i, s) in list.iter().enumerate() {
                let path = s.path.clone();
                let label = format!(
                    "{} ({} messages)",
                    if s.title.is_empty() {
                        "Conversation"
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
                .gap(px(4.));
            if list.is_empty() {
                menu = menu.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child("No models: sign in first (Settings > SOMA AI)."),
                );
            }
            for (i, (p, id, name)) in list.iter().enumerate() {
                let (p2, id2) = (p.clone(), id.clone());
                menu = menu.child(
                    div()
                        .id(("model", i))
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
            menu.into_any_element()
        } else {
            self.conversation(window, cx)
        };

        let model_label: SharedString =
            soma_core::aiauth::default_model(&self.ws.dirs.user_data.join("somaai"))
                .map_or_else(|| "Model".to_string(), |(_, id)| id)
                .into();
        let images_row = self.composer_images_row(cx);
        let effort_menu = self.composer_effort_menu(cx);
        let composer_btns = self.composer_buttons(cx);
        let composer = div().flex_none().p(px(12.)).child(
            div()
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
                                .child(icon("arrowup", 16.))
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.send_chat(window, cx)
                                })),
                        ),
                ),
        );

        div()
            .size_full()
            .flex()
            .flex_col()
            .child(tab)
            .child(permissions)
            .child(body)
            .children(effort_menu)
            .child(composer)
            .into_any_element()
    }

    /// The conversation: rows for tool calls, rendered text for the agent's answers, bubbles for the person's.
    fn conversation(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let mut list = div()
            .id("chat-list")
            .flex_1()
            .min_h_0()
            .overflow_y_scroll()
            .px(px(14.))
            .py(px(8.))
            .flex()
            .flex_col()
            .gap(px(10.))
            .text_size(px(13.));
        if self.chat.items.is_empty() {
            list = list.child(
                div()
                    .text_color(c(TX3))
                    .child("SOMA AI works in the folder of the open model."),
            );
        }
        let items = self.chat.items.clone();
        for (i, item) in items.into_iter().enumerate() {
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
                ChatItem::Tool {
                    name,
                    state,
                    detail,
                    ..
                } => {
                    let (ic, col) = match state {
                        ToolState::Running => ("spin", ACC),
                        ToolState::Done => ("check", OK),
                        ToolState::Failed => ("alert", ERR),
                    };
                    let first = detail
                        .lines()
                        .next()
                        .unwrap_or("")
                        .chars()
                        .take(60)
                        .collect::<String>();
                    div()
                        .h(px(32.))
                        .px(px(12.))
                        .flex()
                        .items_center()
                        .gap(px(10.))
                        .rounded(px(6.))
                        .bg(c(S2))
                        .border_1()
                        .border_color(c(LINE))
                        .text_size(px(12.5))
                        .child(div().text_color(c(col)).child(icon(ic, 14.)))
                        .child(div().font_weight(FontWeight::MEDIUM).child(name))
                        .child(div().flex_1().truncate().text_color(c(TX3)).child(first))
                }
                ChatItem::Notice(t) => div().text_size(px(12.)).text_color(c(TX3)).child(t),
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
        }
        let _ = (ACC_TX, S1);
        list.into_any_element()
    }
}
