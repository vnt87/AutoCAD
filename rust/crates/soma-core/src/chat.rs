//! The conversation of LazyCAD AI as the chat shows it: pi's records folded into items (`renderer/chat.ts`, `case` on the
//! record type). Text arrives in deltas and is replaced by the final text at its end; tools show as steps that run and
//! end; a question of an extension waits for the person. The words and shapes (steps in plain words, permission
//! questions, ask_user cards, problems) are in `chatview.rs`.

use crate::chatview::{
    ASK_MARK, AskQ, Stopped, ask_questions, duration, is_permission_title, stopped_by,
};
use serde_json::Value;
use std::time::Instant;

#[derive(Debug, Clone, PartialEq)]
pub enum ToolState {
    Running,
    Done,
    Failed,
    /// LazyCAD's rules stopped the call (the agent was told why and tries another way).
    Stopped,
    /// The person did not allow it.
    Denied,
}

#[derive(Debug, Clone, PartialEq)]
pub enum ChatItem {
    User(String),
    Assistant(String),
    Tool {
        id: String,
        name: String,
        state: ToolState,
        /// The result text of the call.
        detail: String,
        /// The arguments of the call (null until pi sends them): the words and "Show changes" come from them.
        args: Value,
    },
    /// A quiet note (summarizing, retrying, "Worked for 12 s").
    Notice(String),
    /// A question of an extension, waiting for an answer: `options` are the buttons (confirm: Yes and No).
    Question {
        id: String,
        method: String,
        title: String,
        options: Vec<String>,
    },
    /// A question of the permission extension: `title` carries its key/value lines, `options` are pi's answers.
    Permission {
        id: String,
        title: String,
        options: Vec<String>,
    },
    /// The questions of an `ask_user` call, all in one card.
    Ask {
        id: String,
        questions: Vec<AskQ>,
    },
    /// An answer the person gave (or skipped): what stays of a card.
    Answered {
        ok: bool,
        text: String,
    },
    /// A problem of the AI service in plain words (`crash`: pi itself ended).
    Problem {
        text: String,
        crash: bool,
    },
}

#[derive(Debug, Default, Clone)]
pub struct ChatLog {
    pub items: Vec<ChatItem>,
    pub running: bool,
    /// When the current run began (for "Working 12 s" and "Worked for 12 s").
    pub run_started: Option<Instant>,
    /// Questions the chat cannot show (free text): the app answers them with "cancelled" so the agent decides itself.
    pub auto_cancel: Vec<String>,
}

/// What a tool result says, as text: pi sends `{content: [{type: "text", text}]}` or a plain string.
fn result_text(r: &Value) -> String {
    match r {
        Value::String(s) => s.clone(),
        Value::Object(_) => r["content"]
            .as_array()
            .map(|a| {
                a.iter()
                    .filter_map(|c| c["text"].as_str())
                    .collect::<Vec<_>>()
                    .join("\n")
            })
            .unwrap_or_default(),
        _ => String::new(),
    }
}

impl ChatLog {
    /// The person's message goes in at once (pi echoes it later as a record; that one is skipped).
    pub fn push_user(&mut self, text: &str) {
        self.items.push(ChatItem::User(text.to_string()));
    }

    /// Seconds the current run has lasted.
    pub fn elapsed(&self) -> Option<f64> {
        self.run_started.map(|t| t.elapsed().as_secs_f64())
    }

    fn last_assistant(&mut self) -> Option<&mut String> {
        match self.items.last_mut() {
            Some(ChatItem::Assistant(t)) => Some(t),
            _ => None,
        }
    }

    fn tool(&mut self, id: &str) -> Option<&mut ChatItem> {
        self.items
            .iter_mut()
            .rev()
            .find(|i| matches!(i, ChatItem::Tool { id: x, .. } if x == id))
    }

    /// Shows an earlier conversation: pi's messages (`get_messages`) as user and assistant text. Tools and thinking are not
    /// shown. Replaces what the chat held.
    pub fn load_messages(&mut self, messages: &[Value]) {
        self.load_messages_timed(messages, &[]);
    }

    /// The same with "Worked for ..." after the answers whose run time is known (`durations` from `run_durations` of
    /// `somaai.rs`: the message's timestamp and the seconds the task took).
    pub fn load_messages_timed(&mut self, messages: &[Value], durations: &[(String, f64)]) {
        self.items.clear();
        self.running = false;
        self.run_started = None;
        for m in messages {
            let text = match &m["content"] {
                Value::String(s) => s.clone(),
                Value::Array(parts) => parts
                    .iter()
                    .filter(|p| p["type"] == "text")
                    .filter_map(|p| p["text"].as_str())
                    .collect::<Vec<_>>()
                    .join("\n"),
                _ => String::new(),
            };
            if text.trim().is_empty() {
                continue;
            }
            match m["role"].as_str() {
                Some("user") => self.items.push(ChatItem::User(text)),
                Some("assistant") => {
                    self.items.push(ChatItem::Assistant(text));
                    // keyed by the message's own timestamp, as `run_durations` writes it
                    let key =
                        crate::js_number::to_string(m["timestamp"].as_f64().unwrap_or(f64::NAN));
                    if let Some((_, d)) = durations.iter().find(|(k, d)| *k == key && *d >= 1.0) {
                        self.items
                            .push(ChatItem::Notice(format!("Worked for {}", duration(*d))));
                    }
                }
                _ => {}
            }
        }
    }

    /// The run ended (stopped, crashed) while a card was open: pi forgets its dialog without a record, so the card turns
    /// into a note and the input is free again.
    pub fn close_questions(&mut self) {
        let mut any = false;
        self.items.retain(|i| {
            let open = matches!(
                i,
                ChatItem::Question { .. } | ChatItem::Permission { .. } | ChatItem::Ask { .. }
            );
            any |= open;
            !open
        });
        if any {
            self.items.push(ChatItem::Answered {
                ok: false,
                text: "Not answered: LazyCAD AI stopped.".into(),
            });
        }
    }

    /// Whether a card waits for the person (the input stays locked then).
    pub fn asking(&self) -> bool {
        self.items.iter().any(|i| {
            matches!(
                i,
                ChatItem::Question { .. } | ChatItem::Permission { .. } | ChatItem::Ask { .. }
            )
        })
    }

    /// Applies one record of pi.
    pub fn apply(&mut self, r: &Value) {
        match r["type"].as_str().unwrap_or("") {
            "agent_start" => {
                self.running = true;
                self.run_started.get_or_insert_with(Instant::now);
            }
            "agent_settled" => {
                self.running = false;
                // steps that never ended are not running any more
                for i in &mut self.items {
                    if let ChatItem::Tool { state, .. } = i {
                        if *state == ToolState::Running {
                            *state = ToolState::Done;
                        }
                    }
                }
                self.close_questions();
                // how long it took, at the end of the turn (like Claude Code's "Worked for ...")
                if let Some(t) = self.run_started.take() {
                    let secs = t.elapsed().as_secs_f64();
                    if secs >= 1.0 {
                        self.items
                            .push(ChatItem::Notice(format!("Worked for {}", duration(secs))));
                    }
                }
            }
            "message_update" => self.assistant_event(&r["assistantMessageEvent"]),
            "message_end" => {
                // an answer that ended with an error or was stopped says so
                let m = &r["message"];
                if m["role"] == "assistant" && m["stopReason"] == "error" {
                    let why = m["errorMessage"]
                        .as_str()
                        .unwrap_or("The AI service reported an error.");
                    self.items.push(ChatItem::Problem {
                        text: why.to_string(),
                        crash: false,
                    });
                } else if m["role"] == "assistant" && m["stopReason"] == "aborted" {
                    self.items.push(ChatItem::Notice(
                        "You stopped LazyCAD AI. What it did up to here is kept and in the History.".into(),
                    ));
                }
            }
            "tool_execution_start" => {
                let (id, name) = (
                    r["toolCallId"].as_str().unwrap_or(""),
                    r["toolName"].as_str().unwrap_or(""),
                );
                if name != "ask_user" {
                    self.ensure_tool(id, name);
                    if let Some(ChatItem::Tool { args, .. }) = self.tool(id) {
                        if !r["args"].is_null() {
                            *args = r["args"].clone();
                        }
                    }
                }
            }
            "tool_execution_end" => {
                let failed = r["isError"].as_bool().unwrap_or(false);
                let text = result_text(&r["result"]);
                let stop = stopped_by(&text);
                if let Some(ChatItem::Tool { state, detail, .. }) =
                    self.tool(r["toolCallId"].as_str().unwrap_or(""))
                {
                    *state = match stop {
                        Some(Stopped::User) => ToolState::Denied,
                        Some(Stopped::Policy) => ToolState::Stopped,
                        None if failed => ToolState::Failed,
                        None => ToolState::Done,
                    };
                    *detail = text.chars().take(2000).collect();
                }
            }
            "extension_ui_request" => {
                let id = r["id"].as_str().unwrap_or("").to_string();
                let title = r["title"].as_str().unwrap_or("LazyCAD AI asks").to_string();
                match r["method"].as_str().unwrap_or("") {
                    "select" => {
                        let options: Vec<String> = r["options"].as_array().map_or_else(Vec::new, |a| {
                            a.iter().filter_map(|o| o.as_str().map(String::from)).collect()
                        });
                        if is_permission_title(&title) {
                            self.items.push(ChatItem::Permission { id, title, options });
                        } else {
                            self.items.push(ChatItem::Question { id, method: "select".into(), title, options });
                        }
                    }
                    "confirm" => {
                        let title = match r["message"].as_str().filter(|m| !m.is_empty()) {
                            Some(m) => format!("{title}\n{m}"),
                            None => title,
                        };
                        self.items.push(ChatItem::Question { id, method: "confirm".into(), title, options: vec!["Yes".into(), "No".into()] });
                    }
                    // ask_user: all its questions in one card; nothing sensible to show: the agent decides itself
                    "input" if title.starts_with(ASK_MARK) => {
                        let questions = ask_questions(&title[ASK_MARK.len()..]);
                        if questions.is_empty() {
                            self.auto_cancel.push(id);
                        } else {
                            self.items.push(ChatItem::Ask { id, questions });
                        }
                    }
                    // other free text: not shown, so the agent decides itself
                    "input" | "editor" => self.auto_cancel.push(id),
                    // notes of extensions are written for programmers: not in the chat
                    _ => {}
                }
            }
            "compaction_start" => self.items.push(ChatItem::Notice(
                "The conversation is getting long. LazyCAD AI is summarizing the older part to keep going.".into(),
            )),
            "auto_retry_start" => self.items.push(ChatItem::Notice("The AI service did not answer. LazyCAD AI tries again ...".into())),
            _ => {}
        }
    }

    fn ensure_tool(&mut self, id: &str, name: &str) {
        if self.tool(id).is_none() {
            self.items.push(ChatItem::Tool {
                id: id.into(),
                name: name.into(),
                state: ToolState::Running,
                detail: String::new(),
                args: Value::Null,
            });
        }
    }

    fn assistant_event(&mut self, ev: &Value) {
        match ev["type"].as_str().unwrap_or("") {
            "text_start" => self.items.push(ChatItem::Assistant(String::new())),
            "text_delta" => {
                if self.last_assistant().is_none() {
                    self.items.push(ChatItem::Assistant(String::new()));
                }
                if let Some(t) = self.last_assistant() {
                    t.push_str(ev["delta"].as_str().unwrap_or(""));
                }
            }
            // the final text replaces what the deltas built (the chat renders it as markdown then)
            "text_end" => {
                if let (Some(t), Some(full)) = (self.last_assistant(), ev["content"].as_str()) {
                    *t = full.to_string();
                }
            }
            "toolcall_start" if ev["toolName"] != "ask_user" => {
                self.ensure_tool(
                    ev["id"].as_str().unwrap_or(""),
                    ev["toolName"].as_str().unwrap_or(""),
                );
            }
            _ => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::time::Duration;

    fn feed(log: &mut ChatLog, recs: &[Value]) {
        for r in recs {
            log.apply(r);
        }
    }

    #[test]
    fn text_streams_and_the_final_text_replaces_it() {
        let mut l = ChatLog::default();
        l.push_user("make a box");
        feed(
            &mut l,
            &[
                json!({"type":"agent_start"}),
                json!({"type":"message_update","assistantMessageEvent":{"type":"text_start"}}),
                json!({"type":"message_update","assistantMessageEvent":{"type":"text_delta","delta":"Sure, "}}),
                json!({"type":"message_update","assistantMessageEvent":{"type":"text_delta","delta":"a bo"}}),
            ],
        );
        assert!(l.running);
        assert_eq!(
            l.items,
            [
                ChatItem::User("make a box".into()),
                ChatItem::Assistant("Sure, a bo".into())
            ]
        );
        feed(
            &mut l,
            &[
                json!({"type":"message_update","assistantMessageEvent":{"type":"text_end","content":"Sure, a box."}}),
                json!({"type":"agent_settled"}),
            ],
        );
        assert!(!l.running);
        assert_eq!(l.items[1], ChatItem::Assistant("Sure, a box.".into()));
    }

    #[test]
    fn tools_run_and_end_and_ask_user_is_a_question_not_a_step() {
        let mut l = ChatLog::default();
        feed(
            &mut l,
            &[
                json!({"type":"message_update","assistantMessageEvent":{"type":"toolcall_start","id":"t1","toolName":"bash"}}),
                json!({"type":"tool_execution_start","toolCallId":"t1","toolName":"bash"}),
                json!({"type":"message_update","assistantMessageEvent":{"type":"toolcall_start","id":"t2","toolName":"ask_user"}}),
                json!({"type":"tool_execution_end","toolCallId":"t1","result":{"content":[{"type":"text","text":"ok"},{"type":"text","text":"done"}]}}),
                json!({"type":"extension_ui_request","id":"q1","method":"confirm","title":"Run pip?"}),
            ],
        );
        assert_eq!(
            l.items.len(),
            2,
            "one step (no duplicate), one question; ask_user is no step"
        );
        assert_eq!(
            l.items[0],
            ChatItem::Tool {
                id: "t1".into(),
                name: "bash".into(),
                state: ToolState::Done,
                detail: "ok\ndone".into(),
                args: Value::Null
            }
        );
        assert_eq!(
            l.items[1],
            ChatItem::Question {
                id: "q1".into(),
                method: "confirm".into(),
                title: "Run pip?".into(),
                options: vec!["Yes".into(), "No".into()]
            }
        );
        feed(&mut l, &[json!({"type":"agent_settled"})]);
        assert_eq!(l.items.len(), 2, "an unanswered question ends with the run");
        assert!(matches!(&l.items[1], ChatItem::Answered { ok: false, .. }));
        l.items.truncate(1);
        feed(
            &mut l,
            &[
                json!({"type":"tool_execution_start","toolCallId":"t3","toolName":"read"}),
                json!({"type":"tool_execution_end","toolCallId":"t3","isError":true,"result":"no such file"}),
            ],
        );
        assert!(
            matches!(&l.items[1], ChatItem::Tool { state: ToolState::Failed, detail, .. } if detail == "no such file")
        );
    }

    #[test]
    fn select_questions_carry_their_buttons_and_free_text_is_cancelled() {
        let mut l = ChatLog::default();
        feed(
            &mut l,
            &[
                json!({"type":"extension_ui_request","id":"p1","method":"select","title":"Permission Required: bash","options":["Yes","Yes, allow for this session","No"]}),
                json!({"type":"extension_ui_request","id":"t1","method":"input","title":"What size?"}),
                json!({"type":"extension_ui_request","id":"n1","method":"notify","message":"project is not trusted"}),
            ],
        );
        assert_eq!(l.items.len(), 1);
        assert!(
            matches!(&l.items[0], ChatItem::Permission { id, options, .. } if id == "p1" && options.len() == 3)
        );
        assert_eq!(l.auto_cancel, ["t1"]);
    }

    #[test]
    fn an_earlier_conversation_shows_user_and_assistant_text() {
        let mut l = ChatLog::default();
        l.push_user("old");
        l.load_messages(&[
            json!({"role":"user","content":[{"type":"text","text":"make a box"}]}),
            json!({"role":"assistant","content":[{"type":"thinking","thinking":"hm"},{"type":"text","text":"Done."},{"type":"toolCall"}]}),
            json!({"role":"toolResult","content":[{"type":"text","text":"ok"}]}),
            json!({"role":"user","content":"plain string"}),
            json!({"role":"assistant","content":[]}),
        ]);
        assert_eq!(
            l.items,
            [
                ChatItem::User("make a box".into()),
                ChatItem::Assistant("Done.".into()),
                ChatItem::User("plain string".into())
            ]
        );
    }

    #[test]
    fn errors_and_notices_are_said() {
        let mut l = ChatLog::default();
        feed(
            &mut l,
            &[
                json!({"type":"auto_retry_start"}),
                json!({"type":"message_end","message":{"role":"assistant","stopReason":"error","errorMessage":"rate limited"}}),
                json!({"type":"message_end","message":{"role":"assistant","stopReason":"stop"}}),
                json!({"type":"unknown_record"}),
            ],
        );
        assert_eq!(
            l.items,
            [
                ChatItem::Notice(
                    "The AI service did not answer. LazyCAD AI tries again ...".into()
                ),
                ChatItem::Problem {
                    text: "rate limited".into(),
                    crash: false
                }
            ]
        );
        feed(
            &mut l,
            &[
                json!({"type":"tool_execution_start","toolCallId":"x","toolName":"bash"}),
                json!({"type":"agent_settled"}),
            ],
        );
        assert!(
            matches!(
                &l.items[2],
                ChatItem::Tool {
                    state: ToolState::Done,
                    ..
                }
            ),
            "a step that never ended is not running any more"
        );
    }

    #[test]
    fn a_run_says_how_long_it_took_and_a_stop_is_a_quiet_note() {
        let mut l = ChatLog::default();
        feed(&mut l, &[json!({"type":"agent_start"})]);
        assert!(l.running && l.elapsed().is_some());
        l.run_started = Some(Instant::now() - Duration::from_secs(12));
        feed(
            &mut l,
            &[
                json!({"type":"message_end","message":{"role":"assistant","stopReason":"aborted"}}),
                json!({"type":"agent_settled"}),
            ],
        );
        assert!(!l.running && l.run_started.is_none());
        assert!(
            matches!(&l.items[0], ChatItem::Notice(t) if t.starts_with("You stopped LazyCAD AI"))
        );
        assert!(matches!(&l.items[1], ChatItem::Notice(t) if t == "Worked for 12 s"));
    }

    #[test]
    fn ask_user_makes_one_card_and_tools_keep_their_arguments() {
        let mut l = ChatLog::default();
        let title = format!(
            "{}{}",
            ASK_MARK, r#"{"questions":[{"question":"Material?","options":[{"label":"PLA"}]}]}"#
        );
        feed(
            &mut l,
            &[
                json!({"type":"extension_ui_request","id":"a1","method":"input","title":title}),
                json!({"type":"extension_ui_request","id":"a2","method":"input","title":format!("{ASK_MARK}nonsense")}),
                json!({"type":"tool_execution_start","toolCallId":"t","toolName":"edit","args":{"path":"m.py"}}),
                json!({"type":"tool_execution_end","toolCallId":"t","isError":true,"result":"[pi-permission-system] User denied it"}),
            ],
        );
        assert!(l.asking());
        assert!(
            matches!(&l.items[0], ChatItem::Ask { id, questions } if id == "a1" && questions.len() == 1)
        );
        assert_eq!(
            l.auto_cancel,
            ["a2"],
            "a card without questions is skipped for the agent"
        );
        assert!(
            matches!(&l.items[1], ChatItem::Tool { state: ToolState::Denied, args, .. } if args["path"] == "m.py")
        );
    }

    #[test]
    fn earlier_conversations_show_worked_for() {
        let mut l = ChatLog::default();
        l.load_messages_timed(
            &[
                json!({"role":"user","content":"hi"}),
                json!({"role":"assistant","timestamp":1733000000000.0,"content":[{"type":"text","text":"Done."}]}),
            ],
            &[("1733000000000".to_string(), 75.0)],
        );
        assert_eq!(l.items[2], ChatItem::Notice("Worked for 1 min 15 s".into()));
    }
}
