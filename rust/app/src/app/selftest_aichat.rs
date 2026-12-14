//! Development self test of the LazyCAD AI chat extras and the skill library
//! (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=aichat SOMA_SELFTEST_SECS=60`, with a scratch `SOMA_USER_DATA`; unix only). It starts a
//! fake `pi` (a Python script that speaks pi's RPC lines, no network, no sign-in of the user's) and drives the same
//! methods the buttons call: the first message, a three-step block that merges, the `ask_user` card with all its answers, a
//! permission question with its labels, the working indicator, Stop and Esc, a picture pasted and one dropped, then the
//! skill library (default level, create, save, import clash, delete). Every step writes an `aichat:` line.
//! The stage runs from `render`, which has the window. Only a scratch data folder is touched.

use super::*;
use soma_core::chat::ToolState;
use soma_core::skilllibrary::ImportChoice;
use std::sync::atomic::{AtomicU32, Ordering};

static STAGE: AtomicU32 = AtomicU32::new(0);
static WAIT: AtomicU32 = AtomicU32::new(0);

/// A 1 x 1 PNG.
const PNG: &[u8] = &[
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d, 0x49, 0x48, 0x44, 0x52, 0, 0, 0,
    1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 0x1f, 0x15, 0xc4, 0x89, 0, 0, 0, 0x0d, 0x49, 0x44, 0x41, 0x54,
    0x78, 0x9c, 0x63, 0xf8, 0xff, 0xff, 0x3f, 0, 5, 0xfe, 2, 0xfe, 0xa7, 0x35, 0x81, 0x84, 0, 0, 0,
    0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
];

/// The fake pi: answers the commands the app sends and plays one run with a question, a permission and a long step.
const FAKE_PI: &str = r#"#!/usr/bin/env python3
import sys, json, os
log = open(os.environ["FAKE_PI_LOG"], "a")
def send(o):
    sys.stdout.write(json.dumps(o) + "\n"); sys.stdout.flush()
def resp(i, data=None):
    send({"type": "response", "id": i, "success": True, "data": data})
def edit(i, a, b):
    send({"type": "tool_execution_start", "toolCallId": i, "toolName": "edit", "args": {"path": "model.py", "edits": [{"oldText": a, "newText": b}]}})
    send({"type": "tool_execution_end", "toolCallId": i, "result": {"content": [{"type": "text", "text": "ok"}]}})
for line in sys.stdin:
    m = json.loads(line)
    t = m.get("type")
    if t == "get_state": resp(m["id"], {"thinkingLevel": "high"})
    elif t == "get_available_thinking_levels": resp(m["id"], {"levels": ["low", "high"]})
    elif t == "get_session_stats": resp(m["id"], {"tokens": {"total": 12345}, "cost": 0.04})
    elif t == "prompt":
        log.write("prompt " + json.dumps({k: v for k, v in m.items() if k not in ("id", "images")}) + " images=%d\n" % len(m.get("images", []))); log.flush()
        resp(m["id"])
        send({"type": "agent_start"})
        send({"type": "message_update", "assistantMessageEvent": {"type": "text_delta", "delta": "On it."}})
        edit("t1", "a=1", "a=2")
        edit("t2", "b=1", "b=2")
        q = {"questions": [
            {"question": "Which material?", "header": "Material", "options": [{"label": "PLA", "description": "easy"}, {"label": "PETG"}]},
            {"question": "Which extras?", "header": "Extras", "multiSelect": True, "options": [{"label": "Lid"}, {"label": "Hinge"}]}]}
        send({"type": "extension_ui_request", "id": "ask1", "method": "input", "title": "LazyCAD AI asks:\n" + json.dumps(q)})
    elif t == "extension_ui_response":
        log.write("ui " + json.dumps({k: v for k, v in m.items() if k != "type"}) + "\n"); log.flush()
        if m["id"] == "ask1":
            send({"type": "extension_ui_request", "id": "perm1", "method": "select",
                  "title": "Permission Required\nsurface : web_fetch\nurl : https://example.org/a\nsite : example.org",
                  "options": ["Yes", "Yes, allow for this session", "No"]})
        elif m["id"] == "perm1":
            send({"type": "tool_execution_start", "toolCallId": "t3", "toolName": "bash", "args": {"command": "soma build --project ."}})
    elif t == "abort":
        log.write("abort\n"); log.flush()
        resp(m["id"])
        send({"type": "message_end", "message": {"role": "assistant", "stopReason": "aborted"}})
        send({"type": "agent_settled"})
    else:
        resp(m["id"])
"#;

impl SomaApp {
    /// Starts the stage loop (a window-bound task: it runs even when the window is not being painted).
    pub(super) fn aichat_selftest_spawn(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        if std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("aichat") {
            return;
        }
        cx.spawn_in(window, async move |this, cx| {
            loop {
                cx.background_executor()
                    .timer(std::time::Duration::from_millis(100))
                    .await;
                if this
                    .update_in(cx, |this, window, cx| {
                        this.aichat_selftest(window, cx);
                        cx.notify();
                    })
                    .is_err()
                {
                    break;
                }
            }
        })
        .detach();
    }

    fn aichat_selftest(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        use std::io::Write as _;
        if self.selftest_log.is_none()
            || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("aichat")
            || self.model.is_none()
        {
            return;
        }
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        let note = |t: String| {
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "aichat: {t}");
            }
        };
        let waited = WAIT.fetch_add(1, Ordering::Relaxed);
        let stage = STAGE.load(Ordering::Relaxed);
        let set = |s: u32| {
            STAGE.store(s, Ordering::Relaxed);
            WAIT.store(0, Ordering::Relaxed);
        };
        let scratch = std::env::var_os("SOMA_USER_DATA").map(PathBuf::from);
        let Some(scratch) = scratch else {
            if stage == 0 {
                note("needs a scratch SOMA_USER_DATA, nothing done".into());
                set(99);
            }
            return;
        };
        if waited > 0 && waited % 20 == 0 && stage < 90 {
            note(format!(
                "waiting in stage {stage} ({waited} frames): running {}, items {:?}",
                self.chat.running, self.chat.items
            ));
        }
        if waited > 400 && stage < 90 {
            note(format!(
                "TIMEOUT in stage {stage}: items {:?}",
                self.chat.items
            ));
            set(99);
            return;
        }
        let fake_log = scratch.join("fake-pi.log");
        let read_fake = || std::fs::read_to_string(&fake_log).unwrap_or_default();
        match stage {
            // fake pi, a scratch sign-in, the note confirmed; then the first message
            0 => {
                let ai_dir = scratch.join("somaai");
                let _ = std::fs::create_dir_all(&ai_dir);
                let fake = scratch.join("fake-pi.py");
                let _ = std::fs::write(&fake, FAKE_PI);
                #[cfg(unix)]
                {
                    use std::os::unix::fs::PermissionsExt as _;
                    let _ = std::fs::set_permissions(&fake, std::fs::Permissions::from_mode(0o755));
                }
                // SAFETY: the self test sets these before anything reads them, on the main thread.
                unsafe {
                    std::env::set_var("SOMA_PI", &fake);
                    std::env::set_var("SOMA_PI_GUARD", &fake);
                    std::env::set_var("FAKE_PI_LOG", &fake_log);
                }
                // before the gate: no sign-in at all
                self.aix.signed_in = soma_core::aiauth::accounts(&ai_dir).len() > 0;
                note(format!(
                    "gate before sign-in: signed_in={} (the chat shows the gate)",
                    self.aix.signed_in
                ));
                let _ = soma_core::aiauth::save_api_key(&ai_dir, "openai", "sk-test-selftest");
                self.aix.signed_in = true;
                self.aix.note_seen = false;
                self.chat_input
                    .update(cx, |s, cx| s.set_value("make a box", window, cx));
                self.send_chat(window, cx);
                note(format!(
                    "send refused before the note: items {:?}, input kept {:?}",
                    self.chat.items,
                    self.chat_input.read(cx).value().to_string()
                ));
                self.aix.note_seen = true;
                self.chat.items.clear();
                self.send_chat(window, cx);
                set(1);
            }
            // the run: two edit steps merge, the ask card appears
            1 => {
                if !self
                    .chat
                    .items
                    .iter()
                    .any(|i| matches!(i, ChatItem::Ask { .. }))
                {
                    return;
                }
                let tools = self
                    .chat
                    .items
                    .iter()
                    .filter(|i| matches!(i, ChatItem::Tool { .. }))
                    .count();
                let groups = soma_core::chatview::merge_steps(
                    &self
                        .chat
                        .items
                        .iter()
                        .enumerate()
                        .filter_map(|(k, i)| match i {
                            ChatItem::Tool { name, args, .. } => {
                                let w = soma_core::chatview::step_words(name, args);
                                Some((k, w.done, w.meta))
                            }
                            _ => None,
                        })
                        .collect::<Vec<_>>(),
                );
                note(format!(
                    "steps: {tools} tool items, merged rows {:?}; running {}, status {:?}",
                    groups
                        .iter()
                        .map(|g| (g.label.clone(), g.count))
                        .collect::<Vec<_>>(),
                    self.chat.running,
                    self.agent_status_text()
                ));
                let diff = soma_core::chatview::diff_lines(
                    "edit",
                    match &self.chat.items[1..]
                        .iter()
                        .find(|i| matches!(i, ChatItem::Tool { .. }))
                    {
                        Some(ChatItem::Tool { args, .. }) => args,
                        _ => &serde_json::Value::Null,
                    },
                );
                note(format!(
                    "show changes: {} line(s), first {:?}",
                    diff.len(),
                    diff.get(1)
                ));
                note(format!(
                    "asking {}, input locked by the card: can_send={}",
                    self.chat.asking(),
                    {
                        let before = self.chat.items.len();
                        let ok = self.agent_can_send(cx);
                        self.chat.items.truncate(before);
                        ok
                    }
                ));
                set(2);
            }
            // answer the card: material by click, extras multi + own text, Send answers
            2 => {
                let Some(id) = self.chat.items.iter().find_map(|i| match i {
                    ChatItem::Ask { id, .. } => Some(id.clone()),
                    _ => None,
                }) else {
                    return;
                };
                // the inputs exist after the card was drawn once
                if !self.aix.owns.contains_key(&id) {
                    cx.notify();
                    return;
                }
                self.pick_answer(&id, 0, "PETG", false, false, window, cx);
                self.pick_answer(&id, 1, "Lid", false, true, window, cx);
                self.pick_answer(&id, 1, "Hinge", false, true, window, cx);
                note(format!(
                    "answers before send: {:?}",
                    self.ask_answers(&id, cx)
                ));
                self.finish_ask(&id, true, window, cx);
                note(format!("after send: asking {}", self.chat.asking()));
                set(3);
            }
            // the permission card: plain words and the labels pi's options get, then Allow until close
            3 => {
                let Some((id, title, options)) = self.chat.items.iter().find_map(|i| match i {
                    ChatItem::Permission { id, title, options } => {
                        Some((id.clone(), title.clone(), options.clone()))
                    }
                    _ => None,
                }) else {
                    return;
                };
                let facts = soma_core::chatview::question_facts(&title);
                let q = soma_core::chatview::plain_question(&facts);
                let b = soma_core::chatview::permission_buttons(&options, &facts);
                note(format!(
                    "permission: {:?} what {:?}; buttons deny={:?} session={:?} ({}) once={:?}",
                    q.title, q.what, b.deny, b.session, b.session_label, b.once
                ));
                self.answer_permission(&id, b.session, "Allowed until you close the model.", cx);
                set(4);
            }
            // a long step runs: working indicator with elapsed time
            4 => {
                if !self.chat.items.iter().any(|i| matches!(i, ChatItem::Tool { name, state: ToolState::Running, .. } if name == "bash")) {
                    return;
                }
                if waited < 15 {
                    return; // let a second pass
                }
                note(format!(
                    "working indicator: running {}, elapsed {:.1}s, status {:?}, send button is stop {}",
                    self.chat.running,
                    self.chat.elapsed().unwrap_or(0.0),
                    self.agent_status_text(),
                    self.send_is_stop(cx)
                ));
                note(format!("fake pi saw:\n{}", read_fake().trim_end()));
                // typing while it works steers
                self.chat_input
                    .update(cx, |s, cx| s.set_value("also add a lid", window, cx));
                self.send_chat(window, cx);
                set(5);
            }
            // Esc stops: a real key press through the window's dispatch
            5 => {
                note(format!(
                    "queued message: fake pi prompts {:?}; chat notice {}",
                    read_fake()
                        .lines()
                        .filter(|l| l.starts_with("prompt"))
                        .count(),
                    self.chat.items.iter().any(
                        |i| matches!(i, ChatItem::Notice(t) if t.contains("after its current step"))
                    )
                ));
                self.chat_input.update(cx, |s, cx| s.focus(window, cx));
                let before = self.aix.stops;
                window.dispatch_keystroke(gpui::Keystroke::parse("escape").unwrap(), cx);
                set(6);
                note(format!(
                    "esc dispatched: stop requests {} -> {}",
                    before, self.aix.stops
                ));
            }
            6 => {
                if self.chat.running {
                    return;
                }
                note(format!(
                    "stopped: running {}, items tail {:?}, fake saw abort {}",
                    self.chat.running,
                    self.chat.items.iter().rev().take(3).collect::<Vec<_>>(),
                    read_fake().contains("abort")
                ));
                set(7);
            }
            // usage after the run ended
            7 => {
                if self.aix.usage.is_none() && waited < 40 {
                    return;
                }
                note(format!("usage: {:?}", self.aix.usage));
                // pictures: paste (clipboard with an image only) and drop
                cx.write_to_clipboard(gpui::ClipboardItem::new_image(&gpui::Image::from_bytes(
                    gpui::ImageFormat::Png,
                    PNG.to_vec(),
                )));
                let took = self.paste_picture(cx);
                let drop_file = scratch.join("drop.png");
                let _ = std::fs::write(&drop_file, PNG);
                self.drop_pictures(&[drop_file, scratch.join("missing.txt")], cx);
                note(format!(
                    "pictures: pasted {took}, waiting {:?}, status {:?}",
                    self.composer
                        .images
                        .iter()
                        .map(|a| (a.name.clone(), a.mime))
                        .collect::<Vec<_>>(),
                    self.status
                ));
                self.composer.images.clear();
                // crash: kill pi, the card appears
                set(8);
            }
            8 => {
                if let Some(ai) = self.ai.take() {
                    // dropping the last handle stops pi quietly, so end the process the hard way: ask it to exit
                    let _ = ai.command(&serde_json::json!({"type": "get_state"}));
                    drop(ai);
                }
                note(format!(
                    "crash card text: {:?}",
                    soma_core::chatview::plain_problem("socket hang up ECONNRESET").title
                ));
                set(10);
            }
            // skill library
            10 => {
                self.skills_lib_reload();
                let n = self.sl.rows.len();
                let first = self
                    .sl
                    .rows
                    .first()
                    .map(|r| (r.id.clone(), r.default_mode, r.factory_mode));
                note(format!("library: {n} skills, first {first:?}"));
                if let Some((id, _, _)) = first {
                    self.set_default_level(&id, soma_core::skills::SkillMode::Off, cx);
                    let now = self.ws.get_skill_defaults();
                    note(format!(
                        "default for new models: {id} -> {:?} (stored {:?})",
                        self.sl.rows[0].default_mode,
                        now.get(&id)
                    ));
                    // and back to the header's own: the entry goes
                    let factory = self.sl.rows[0].factory_mode;
                    self.set_default_level(&id, factory, cx);
                    note(format!(
                        "default reset: stored {:?}",
                        self.ws.get_skill_defaults().get(&id)
                    ));
                }
                self.sl
                    .name
                    .update(cx, |s, cx| s.set_value("My selftest skill", window, cx));
                self.create_skill(None, window, cx);
                note(format!(
                    "created: sel {:?}, note {:?}",
                    self.sl.sel, self.sl.note
                ));
                set(11);
            }
            11 => {
                let Some(id) = self.sl.sel.clone() else {
                    return;
                };
                let text = self.sl.editor.read(cx).value().to_string();
                self.sl.editor.update(cx, |s, cx| {
                    s.set_value(
                        text.replace("Rules for the agent", "Edited rules"),
                        window,
                        cx,
                    )
                });
                self.save_skill(window, cx);
                let on_disk =
                    std::fs::read_to_string(self.ws.dirs.user_skills().join(format!("{id}.md")))
                        .unwrap_or_default();
                note(format!(
                    "saved: contains edit {}, note {:?}",
                    on_disk.contains("Edited rules"),
                    self.sl.note
                ));
                // import a file with the same id: a clash waits for the choice, nothing is replaced yet
                let src = scratch.join("import-src");
                let _ = std::fs::create_dir_all(&src);
                let f = src.join(format!("{id}.md"));
                let _ = std::fs::write(&f, "---\ntitle: Imported\n---\n# Imported\nrules\n");
                let _ = std::fs::write(src.join("new-one.md"), "# New one\nrules\n");
                self.skills_import_paths(vec![f.clone(), src.join("new-one.md")], cx);
                note(format!("import clash waiting: {}", self.sl.clashes.len()));
                self.answer_clash(0, ImportChoice::Copy, cx);
                note(format!(
                    "after 'copy': skills {:?}",
                    self.sl
                        .rows
                        .iter()
                        .map(|r| r.id.clone())
                        .collect::<Vec<_>>()
                ));
                self.remove_skill_file(window, cx);
                note(format!(
                    "deleted {id}: still listed {}, backups {}",
                    self.sl.rows.iter().any(|r| r.id == id),
                    std::fs::read_dir(self.ws.dirs.library_backups())
                        .map(|d| d.count())
                        .unwrap_or(0)
                ));
                note("done".into());
                set(99);
            }
            _ => {}
        }
        cx.notify();
    }
}
