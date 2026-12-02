//! The conversation of SOMA AI as the chat shows it: pi's records folded into items (`renderer/chat.ts`, `case` on the
//! record type). Text arrives in deltas and is replaced by the final text at its end; tools show as steps that run and
//! end; a question of an extension waits for the person.

use serde_json::Value;

#[derive(Debug, Clone, PartialEq)]
pub enum ToolState {
    Running,
    Done,
    Failed,
}

#[derive(Debug, Clone, PartialEq)]
pub enum ChatItem {
    User(String),
    Assistant(String),
    Tool {
        id: String,
        name: String,
        state: ToolState,
        detail: String,
    },
    /// A quiet note (summarizing, retrying).
    Notice(String),
    /// A question of an extension, waiting for an answer: `options` are the buttons (confirm: Yes and No).
    Question {
        id: String,
        method: String,
        title: String,
        options: Vec<String>,
    },
}

#[derive(Debug, Default, Clone)]
pub struct ChatLog {
    pub items: Vec<ChatItem>,
    pub running: bool,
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
        self.items.clear();
        self.running = false;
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
                Some("assistant") => self.items.push(ChatItem::Assistant(text)),
                _ => {}
            }
        }
    }

    /// Applies one record of pi.
    pub fn apply(&mut self, r: &Value) {
        match r["type"].as_str().unwrap_or("") {
            "agent_start" => self.running = true,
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
                self.items.retain(|i| !matches!(i, ChatItem::Question { .. }));
            }
            "message_update" => self.assistant_event(&r["assistantMessageEvent"]),
            "message_end" => {
                // an answer that ended with an error says so
                let m = &r["message"];
                if m["role"] == "assistant" && m["stopReason"] == "error" {
                    let why = m["errorMessage"].as_str().unwrap_or("The AI service reported an error.");
                    self.items.push(ChatItem::Notice(why.to_string()));
                }
            }
            "tool_execution_start" => {
                let (id, name) = (r["toolCallId"].as_str().unwrap_or(""), r["toolName"].as_str().unwrap_or(""));
                if name != "ask_user" {
                    self.ensure_tool(id, name);
                }
            }
            "tool_execution_end" => {
                let failed = r["isError"].as_bool().unwrap_or(false);
                let text = result_text(&r["result"]);
                if let Some(ChatItem::Tool { state, detail, .. }) = self.tool(r["toolCallId"].as_str().unwrap_or("")) {
                    *state = if failed { ToolState::Failed } else { ToolState::Done };
                    *detail = text.chars().take(2000).collect();
                }
            }
            "extension_ui_request" => {
                let id = r["id"].as_str().unwrap_or("").to_string();
                let title = r["title"].as_str().unwrap_or("SOMA AI asks").to_string();
                match r["method"].as_str().unwrap_or("") {
                    "select" => {
                        let options = r["options"].as_array().map_or_else(Vec::new, |a| a.iter().filter_map(|o| o.as_str().map(String::from)).collect());
                        self.items.push(ChatItem::Question { id, method: "select".into(), title, options });
                    }
                    "confirm" => {
                        let title = match r["message"].as_str().filter(|m| !m.is_empty()) {
                            Some(m) => format!("{title}\n{m}"),
                            None => title,
                        };
                        self.items.push(ChatItem::Question { id, method: "confirm".into(), title, options: vec!["Yes".into(), "No".into()] });
                    }
                    // free text: not shown here yet, so the agent decides itself
                    "input" | "editor" => self.auto_cancel.push(id),
                    // notes of extensions are written for programmers: not in the chat
                    _ => {}
                }
            }
            "compaction_start" => self.items.push(ChatItem::Notice(
                "The conversation is getting long. SOMA AI is summarizing the older part to keep going.".into(),
            )),
            "auto_retry_start" => self.items.push(ChatItem::Notice("The AI service did not answer. SOMA AI tries again ...".into())),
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
                detail: "ok\ndone".into()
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
        assert_eq!(l.items.len(), 1, "an unanswered question ends with the run");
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
            matches!(&l.items[0], ChatItem::Question { id, options, .. } if id == "p1" && options.len() == 3)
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
                ChatItem::Notice("The AI service did not answer. SOMA AI tries again ...".into()),
                ChatItem::Notice("rate limited".into())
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
}
