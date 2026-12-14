//! What the agent column needs beyond the plain conversation (`renderer/chat.ts`): stop with a button or Esc, the working
//! indicator, the sign-in gate and the note about risks before the first message, the cards for permission questions and
//! for `ask_user` (all questions at once, own answers, Send answers, Skip), steps merged into one row with Details and
//! Show changes, a crash card with "Start LazyCAD AI again", usage of the conversation, pictures pasted or dropped into the
//! chat, and the search fields of the conversation and model menus. The logic is `soma_core::chatview`; this file keeps
//! the state and draws the cards.

use super::SomaApp;
use crate::icons::icon;
use crate::theme::{ACC, ERR, LINE, LINE2, OK, S2, S3, TX, TX2, TX3, WARN, c, ca};
use gpui::{
    AnyElement, AppContext as _, ClickEvent, ClipboardEntry, Context, Entity, FontWeight,
    InteractiveElement as _, IntoElement, ParentElement, SharedString,
    StatefulInteractiveElement as _, Styled, Window, div, px,
};
use gpui_component::{
    Disableable as _, Sizable as _,
    button::{Button, ButtonVariants as _},
    input::{Input, InputState},
};
use serde_json::{Value, json};
use soma_core::chat::{ChatItem, ToolState};
use soma_core::chatview::{
    self as view, AskAnswer, AskQ, DiffKind, PermissionButtons, ProblemAction,
};
use soma_core::somaai_ext as ext;
use std::collections::{BTreeSet, HashMap, HashSet};

/// State of the agent column that is not the conversation itself.
pub struct AgentUi {
    /// Step groups whose Details or Show changes are open, by the id of the group's first step.
    pub open_groups: HashSet<String>,
    /// Cards with their details open (permission ids, problem numbers).
    pub open_details: HashSet<String>,
    /// For each `ask_user` card, what is picked per question, and the fields for own answers.
    pub picks: HashMap<String, Vec<BTreeSet<String>>>,
    pub owns: HashMap<String, Vec<Entity<InputState>>>,
    /// Search fields of the "Earlier conversations" and the model menu.
    pub session_q: Entity<InputState>,
    pub model_q: Entity<InputState>,
    /// The note about risks was confirmed (a file in LazyCAD AI's folder), and whether the person asked to read it again.
    pub note_seen: bool,
    pub note_forced: bool,
    /// At least one sign-in exists (checked once a second).
    pub signed_in: bool,
    /// Usage of the open conversation ("12.3k tokens"), and the run state it was read for.
    pub usage: Option<String>,
    was_running: bool,
    usage_reading: bool,
    ticks: u32,
    /// How often a stop was requested (the self test counts them).
    pub stops: u32,
}

impl AgentUi {
    pub fn new(
        window: &mut Window,
        cx: &mut Context<SomaApp>,
        user_data: &std::path::Path,
    ) -> Self {
        Self {
            open_groups: HashSet::new(),
            open_details: HashSet::new(),
            picks: HashMap::new(),
            owns: HashMap::new(),
            session_q: cx.new(|cx| {
                InputState::new(window, cx).placeholder(crate::i18n::tr("Search conversations"))
            }),
            model_q: cx.new(|cx| {
                InputState::new(window, cx).placeholder(crate::i18n::tr("Search models"))
            }),
            note_seen: note_file(user_data).exists(),
            note_forced: false,
            signed_in: !soma_core::aiauth::accounts(&user_data.join("somaai")).is_empty(),
            usage: None,
            was_running: false,
            usage_reading: false,
            ticks: 0,
            stops: 0,
        }
    }
}

fn note_file(user_data: &std::path::Path) -> std::path::PathBuf {
    user_data.join("somaai").join("risk-note-seen")
}

fn tool_label(name: &str, state: &ToolState, args: &Value) -> (String, Option<String>) {
    let w = view::step_words(name, args);
    let plain = |t: &str| t.trim_end_matches(" \u{2026}").to_lowercase();
    match state {
        ToolState::Running => (
            if args.is_null() {
                crate::i18n::tr("Getting ready \u{2026}").into()
            } else {
                w.run
            },
            None,
        ),
        ToolState::Done => (w.done, w.meta),
        ToolState::Failed => (w.fail, None),
        ToolState::Denied => (
            crate::tf!("You did not allow this: {}", plain(&w.run)),
            None,
        ),
        ToolState::Stopped => (
            crate::tf!(
                "LazyCAD stopped this: {}. LazyCAD AI was told why and will do it another way.",
                plain(&w.run)
            ),
            None,
        ),
    }
}

impl SomaApp {
    // ---- stop, tick, gate ------------------------------------------------------------------------------------------

    /// "Stop LazyCAD AI": pi's `abort`. What it did up to here is kept; the run ends with `agent_settled`.
    pub(super) fn agent_stop(&mut self, cx: &mut Context<Self>) {
        self.aix.stops += 1;
        let Some(ai) = self.ai.clone() else { return };
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { ai.command(&json!({"type": "abort"})) })
                .await;
            let _ = this.update(cx, |this, cx| {
                if !r.ok {
                    // "nothing to abort": the run had ended already
                    this.chat.running = false;
                    this.chat.run_started = None;
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// Ten times a second with the other pollers; the heavier work once a second.
    pub(super) fn ai_extras_tick(&mut self, cx: &mut Context<Self>) {
        self.aix.ticks = self.aix.ticks.wrapping_add(1);
        if self.selftest_log.is_some()
            && std::env::var("SOMA_SELFTEST_UI").as_deref() == Ok("aichat")
        {
            cx.notify(); // the self test advances one step per frame
        }
        if self.chat.running && self.aix.ticks % 5 == 0 {
            cx.notify(); // the elapsed time in the status line
        }
        if self.aix.ticks % 10 != 0 {
            return;
        }
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let signed = !soma_core::aiauth::accounts(&ai_dir).is_empty();
        if signed != self.aix.signed_in {
            self.aix.signed_in = signed;
            cx.notify();
        }
        // pi ended by itself: a card with "Start LazyCAD AI again" instead of a dead chat
        if let Some(why) = self.ai.as_ref().and_then(|a| a.crashed()) {
            self.ai = None;
            self.ai_starting = false;
            self.chat.running = false;
            self.chat.run_started = None;
            for i in &mut self.chat.items {
                if let ChatItem::Tool { state, .. } = i {
                    if *state == ToolState::Running {
                        *state = ToolState::Failed;
                    }
                }
            }
            self.chat.close_questions();
            self.chat.items.push(ChatItem::Problem {
                text: why,
                crash: true,
            });
            cx.notify();
        }
        // usage of the conversation, read when a run ended
        let running = self.chat.running;
        if self.aix.was_running && !running {
            self.read_usage(cx);
        }
        self.aix.was_running = running;
    }

    /// pi's `get_session_stats`: tokens and cost of the open conversation (AI19).
    pub(super) fn read_usage(&mut self, cx: &mut Context<Self>) {
        let Some(ai) = self.ai.clone() else {
            self.aix.usage = None;
            return;
        };
        if self.aix.usage_reading {
            return;
        }
        self.aix.usage_reading = true;
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { ai.command(&json!({"type": "get_session_stats"})) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.aix.usage_reading = false;
                if r.ok {
                    this.aix.usage = r.data.as_ref().and_then(view::usage_line);
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// Whether a message may go out now. Says why not in the chat, in plain words.
    pub(super) fn agent_can_send(&mut self, cx: &mut Context<Self>) -> bool {
        let why = if !self.aix.signed_in {
            Some(crate::i18n::tr("Sign in first: Settings > LazyCAD AI."))
        } else if !self.aix.note_seen {
            Some(crate::i18n::tr(
                "Read the note above and press \u{201c}Got it\u{201d} first.",
            ))
        } else if self.chat.asking() {
            Some(crate::i18n::tr(
                "LazyCAD AI is waiting for your answer above.",
            ))
        } else {
            None
        };
        if let Some(w) = why {
            if !matches!(self.chat.items.last(), Some(ChatItem::Notice(t)) if t == w) {
                self.chat.items.push(ChatItem::Notice(w.into()));
            }
            cx.notify();
            return false;
        }
        true
    }

    pub(super) fn open_ai_settings(&mut self, cx: &mut Context<Self>) {
        self.settings_open = true;
        self.page = None;
        let at = soma_core::somaai_settings::TABS
            .iter()
            .position(|n| *n == crate::i18n::tr("LazyCAD AI"))
            .unwrap_or(0);
        self.select_settings_tab(at, cx);
    }

    fn ack_note(&mut self, cx: &mut Context<Self>) {
        let f = note_file(&self.ws.dirs.user_data);
        if let Some(d) = f.parent() {
            let _ = std::fs::create_dir_all(d);
        }
        // a failed write only means the note shows again next time
        let _ = std::fs::write(&f, "1");
        self.aix.note_seen = true;
        self.aix.note_forced = false;
        cx.notify();
    }

    // ---- pictures: paste and drop ----------------------------------------------------------------------------------

    /// A picture on the clipboard goes with the next message. Text on the clipboard stays text (the input pastes it).
    /// Returns whether a picture was taken.
    pub(super) fn paste_picture(&mut self, cx: &mut Context<Self>) -> bool {
        let Some(item) = cx.read_from_clipboard() else {
            return false;
        };
        if item.text().is_some_and(|t| !t.is_empty()) {
            return false;
        }
        for e in item.entries() {
            if let ClipboardEntry::Image(img) = e {
                match ext::attachment_from_bytes(crate::i18n::tr("Pasted picture"), &img.bytes) {
                    Ok(a) => self.composer.images.push(a),
                    Err(e) => self.say(e, cx),
                }
                cx.notify();
                return true;
            }
        }
        false
    }

    /// Files dropped on the chat: pictures go with the message, anything else is said to belong into the model.
    pub(super) fn drop_pictures(&mut self, paths: &[std::path::PathBuf], cx: &mut Context<Self>) {
        for p in paths {
            match ext::load_image(p) {
                Ok(a) => self.composer.images.push(a),
                Err(e) => self.say(e, cx),
            }
        }
        cx.notify();
    }

    // ---- questions ---------------------------------------------------------------------------------------------------

    /// The answer of a permission question: one of pi's options, or `None` for "no answer" (cancelled).
    pub(super) fn answer_permission(
        &mut self,
        id: &str,
        value: Option<String>,
        said: &str,
        cx: &mut Context<Self>,
    ) {
        if let Some(ai) = self.ai.clone() {
            ai.respond(&match &value {
                Some(v) => json!({"id": id, "value": v}),
                None => json!({"id": id, "cancelled": true}),
            });
        }
        self.chat
            .items
            .retain(|i| !matches!(i, ChatItem::Permission { id: q, .. } if q == id));
        self.chat.items.push(ChatItem::Answered {
            ok: value.is_some(),
            text: said.into(),
        });
        cx.notify();
    }

    fn ensure_ask_inputs(
        &mut self,
        id: &str,
        n: usize,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        if self.aix.owns.contains_key(id) {
            return;
        }
        let v = (0..n)
            .map(|_| {
                cx.new(|cx| {
                    InputState::new(window, cx)
                        .placeholder(crate::i18n::tr("Or in your own words ..."))
                })
            })
            .collect();
        self.aix.owns.insert(id.to_string(), v);
        self.aix
            .picks
            .insert(id.to_string(), vec![BTreeSet::new(); n]);
    }

    /// The answers of a card as they stand now.
    pub(super) fn ask_answers(&self, id: &str, cx: &Context<Self>) -> Vec<AskAnswer> {
        let (Some(p), Some(o)) = (self.aix.picks.get(id), self.aix.owns.get(id)) else {
            return Vec::new();
        };
        p.iter()
            .zip(o)
            .map(|(p, o)| AskAnswer {
                picked: p.iter().cloned().collect(),
                own: o.read(cx).value().trim().to_string(),
            })
            .collect()
    }

    /// Sends the answers (or skips): pi gets them in the order of the call, the card leaves lines saying what was answered.
    pub(super) fn finish_ask(
        &mut self,
        id: &str,
        sending: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let Some(qs) = self.chat.items.iter().find_map(|i| match i {
            ChatItem::Ask { id: x, questions } if x == id => Some(questions.clone()),
            _ => None,
        }) else {
            return;
        };
        let answers = self.ask_answers(id, cx);
        if let Some(ai) = self.ai.clone() {
            ai.respond(&view::ask_response(id, &qs, &answers, sending));
        }
        self.chat
            .items
            .retain(|i| !matches!(i, ChatItem::Ask { id: x, .. } if x == id));
        for (ok, text) in view::ask_summary(&qs, &answers, sending) {
            self.chat.items.push(ChatItem::Answered { ok, text });
        }
        if let Some(owns) = self.aix.owns.remove(id) {
            for o in owns {
                o.update(cx, |s, cx| s.set_value("", window, cx));
            }
        }
        self.aix.picks.remove(id);
        cx.notify();
    }

    /// A click on an answer: one question with one choice sends at once, otherwise it toggles (multi) or replaces.
    pub(super) fn pick_answer(
        &mut self,
        id: &str,
        qi: usize,
        label: &str,
        one: bool,
        multi: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let Some(set) = self.aix.picks.get_mut(id).and_then(|p| p.get_mut(qi)) else {
            return;
        };
        if multi {
            if !set.remove(label) {
                set.insert(label.to_string());
            }
        } else {
            *set = BTreeSet::from([label.to_string()]);
            if let Some(o) = self.aix.owns.get(id).and_then(|o| o.get(qi)).cloned() {
                o.update(cx, |s, cx| s.set_value("", window, cx));
            }
            if one {
                return self.finish_ask(id, true, window, cx);
            }
        }
        cx.notify();
    }

    // ---- drawing -----------------------------------------------------------------------------------------------------

    /// The sign-in gate: nothing works without a sign-in, so the chat says so and leads to the settings.
    pub(super) fn gate_card(&mut self, cx: &mut Context<Self>) -> AnyElement {
        div()
            .p(px(16.))
            .flex()
            .flex_col()
            .gap(px(10.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_size(px(15.))
                    .font_weight(FontWeight::MEDIUM)
                    .child(icon("user", 18.))
                    .child(crate::i18n::tr("Sign in to use LazyCAD AI")),
            )
            .child(div().text_color(c(TX2)).child(
                crate::i18n::tr("LazyCAD AI is the built-in agent. Sign in with ChatGPT or GitHub Copilot, or paste an API key. Nothing is sent until you do."),
            ))
            .child(
                div().child(
                    Button::new("ai-gate")
                        .primary()
                        .label(crate::i18n::tr("Choose a sign-in"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.open_ai_settings(cx))),
                ),
            )
            .into_any_element()
    }

    /// "Before you start": the risks in plain words, shown once before the first message (and again from "Details").
    pub(super) fn note_card(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let provider = soma_core::aiauth::accounts(&ai_dir)
            .iter()
            .map(|a| {
                soma_core::somaai_signin::ACCOUNT_PROVIDERS
                    .iter()
                    .find(|p| p.id == a.provider && a.kind == "oauth")
                    .map_or_else(|| a.provider.clone(), |p| p.label.to_string())
            })
            .collect::<Vec<_>>()
            .join(" or ");
        let provider = if provider.is_empty() {
            crate::i18n::tr("the AI service").to_string()
        } else {
            provider
        };
        let item = |ic: &'static str, b: &'static str, t: String| {
            div()
                .flex()
                .gap(px(8.))
                .child(div().pt(px(2.)).text_color(c(ACC)).child(icon(ic, 15.)))
                .child(
                    div()
                        .flex_1()
                        .child(div().font_weight(FontWeight::MEDIUM).child(b))
                        .child(div().text_color(c(TX2)).child(t)),
                )
        };
        div()
            .p(px(16.))
            .flex()
            .flex_col()
            .gap(px(10.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_size(px(15.))
                    .font_weight(FontWeight::MEDIUM)
                    .child(icon("shield", 18.))
                    .child(crate::i18n::tr("Before you start")),
            )
            .child(div().text_color(c(TX2)).child(
                crate::i18n::tr("LazyCAD AI works on your computer with your permissions. LazyCAD keeps it inside this model\u{2019}s folder and stops commands that are known to be dangerous, but it can\u{2019}t catch everything."),
            ))
            .child(item("history", crate::i18n::tr("It can make mistakes."), crate::i18n::tr("Every step is saved in the History, so you can go back. Files outside the model are not covered.").into()))
            .child(item("file", crate::i18n::tr("Files can contain hidden instructions."), crate::i18n::tr("Only give it downloads, STEP files or PDFs from sources you trust.").into()))
            .child(item("globe", crate::i18n::tr("Your data goes to the AI provider."), crate::tf!("What you type and the files it reads are sent to {}.", provider)))
            .child(item("gauge", crate::i18n::tr("It uses your plan or credit."), crate::i18n::tr("Every request counts toward your plan\u{2019}s limit or costs credit.").into()))
            .child(
                div().child(
                    Button::new("ai-note-ok")
                        .primary()
                        .label(crate::i18n::tr("Got it"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.ack_note(cx))),
                ),
            )
            .into_any_element()
    }

    fn mono(t: impl Into<SharedString>) -> gpui::Div {
        div()
            .font_family("IBM Plex Mono")
            .text_size(px(11.5))
            .child(t.into())
    }

    /// A block of consecutive steps: rows with a count, Details and Show changes.
    pub(super) fn steps_block(
        &mut self,
        steps: Vec<(usize, ChatItem)>,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        // label per step; running steps never merge (their key carries the id)
        struct S {
            id: String,
            name: String,
            state: ToolState,
            detail: String,
            args: Value,
            label: String,
            meta: Option<String>,
        }
        let list: Vec<S> = steps
            .iter()
            .filter_map(|(_, it)| match it {
                ChatItem::Tool {
                    id,
                    name,
                    state,
                    detail,
                    args,
                } => {
                    let (label, meta) = tool_label(name, state, args);
                    Some(S {
                        id: id.clone(),
                        name: name.clone(),
                        state: state.clone(),
                        detail: detail.clone(),
                        args: args.clone(),
                        label,
                        meta,
                    })
                }
                _ => None,
            })
            .collect();
        let keyed: Vec<(usize, String, Option<String>)> = list
            .iter()
            .enumerate()
            .map(|(i, s)| {
                let key = if s.state == ToolState::Running {
                    format!("{}\u{0}{}", s.label, s.id)
                } else {
                    format!("{:?}|{}", s.state, s.label)
                };
                (i, key, s.meta.clone())
            })
            .collect();
        let groups = view::merge_steps(&keyed);
        let mut col = div().flex().flex_col().gap(px(4.));
        for (gi, g) in groups.iter().enumerate() {
            let first = &list[g.members[0]];
            let (ic, color) = match first.state {
                ToolState::Running => ("spin", ACC),
                ToolState::Done => ("check", OK),
                ToolState::Failed => ("refresh", ERR),
                ToolState::Stopped | ToolState::Denied => ("shield", WARN),
            };
            let changes = g
                .members
                .iter()
                .all(|m| matches!(list[*m].name.as_str(), "write" | "edit"))
                && first.state == ToolState::Done;
            let key = first.id.clone();
            let open = self.aix.open_groups.contains(&key);
            let link = if changes {
                crate::i18n::tr("Show changes")
            } else {
                crate::i18n::tr("Details")
            };
            let mut body = div().flex().flex_col().gap(px(6.));
            if open {
                for m in &g.members {
                    let s = &list[*m];
                    if g.count > 1 {
                        body = body.child(
                            div()
                                .text_size(px(11.))
                                .text_color(c(TX3))
                                .child(s.label.clone()),
                        );
                    }
                    if matches!(s.name.as_str(), "write" | "edit") && s.state == ToolState::Done {
                        let mut d = div()
                            .p(px(8.))
                            .rounded(px(6.))
                            .bg(c(0x0f1114))
                            .flex()
                            .flex_col();
                        for (k, line) in view::diff_lines(&s.name, &s.args) {
                            let (mark, col, bg) = match k {
                                DiffKind::Path => ("", TX2, None),
                                DiffKind::Removed => ("- ", ERR, Some(ca(ERR, 0.10))),
                                DiffKind::Added => ("+ ", OK, Some(ca(OK, 0.10))),
                                DiffKind::Context => ("", TX3, None),
                            };
                            let row = Self::mono(format!("{mark}{line}")).text_color(c(col));
                            d = d.child(match bg {
                                Some(b) => row.bg(b),
                                None => row,
                            });
                        }
                        body = body.child(d);
                    } else {
                        body = body.child(
                            div()
                                .p(px(8.))
                                .rounded(px(6.))
                                .bg(c(0x0f1114))
                                .text_color(c(TX2))
                                .child(Self::mono(view::step_detail(&s.name, &s.args, &s.detail))),
                        );
                    }
                }
            }
            let shown_label = first.label.split('\u{0}').next().unwrap_or("").to_string();
            let mut head = div()
                .min_h(px(32.))
                .px(px(12.))
                .py(px(4.))
                .flex()
                .items_center()
                .gap(px(10.))
                .text_size(px(12.5))
                .child(div().text_color(c(color)).child(icon(ic, 14.)))
                .child(div().font_weight(FontWeight::MEDIUM).child(shown_label))
                .child(div().flex_1().truncate().text_color(c(TX3)).child(
                    match (&g.meta, g.count) {
                        (_, n) if n > 1 => format!("\u{d7}{n}"),
                        (Some(m), _) => format!("\u{b7} {m}"),
                        _ => String::new(),
                    },
                ));
            if first.state != ToolState::Running {
                let k2 = key.clone();
                head = head.child(
                    div()
                        .id(("step-link", gi * 1000 + g.members[0]))
                        .cursor_pointer()
                        .text_size(px(11.5))
                        .text_color(c(TX2))
                        .hover(|d| d.text_color(c(TX)))
                        .child(format!(
                            "{link} {}",
                            if open { "\u{25be}" } else { "\u{25b8}" }
                        ))
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            if !this.aix.open_groups.remove(&k2) {
                                this.aix.open_groups.insert(k2.clone());
                            }
                            cx.notify();
                        })),
                );
            }
            col = col.child(
                div()
                    .rounded(px(6.))
                    .bg(c(S2))
                    .border_1()
                    .border_color(c(LINE))
                    .child(head)
                    .child(
                        div()
                            .px(px(12.))
                            .pb(px(if open { 8. } else { 0. }))
                            .child(body),
                    ),
            );
        }
        col.into_any_element()
    }

    /// A question of the permission extension, in plain words with its three answers.
    pub(super) fn permission_card(
        &mut self,
        id: String,
        title: String,
        options: Vec<String>,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let facts = view::question_facts(&title);
        let q = view::plain_question(&facts);
        let b: PermissionButtons = view::permission_buttons(&options, &facts);
        let open = self.aix.open_details.contains(&id);
        let (i1, i2, i3) = (id.clone(), id.clone(), id.clone());
        let mut acts = div().flex().flex_wrap().gap(px(6.));
        let (deny, session, once) = (b.deny.clone(), b.session.clone(), b.once.clone());
        acts = acts.child(
            Button::new(SharedString::from(format!("perm-no-{id}")))
                .small()
                .label(crate::i18n::tr("Don\u{2019}t allow"))
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.answer_permission(
                        &i1,
                        deny.clone(),
                        crate::i18n::tr(
                            "Not allowed. LazyCAD AI was told and will try another way.",
                        ),
                        cx,
                    )
                })),
        );
        if session.is_some() {
            acts = acts.child(
                Button::new(SharedString::from(format!("perm-session-{id}")))
                    .small()
                    .label(b.session_label.clone())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.answer_permission(
                            &i2,
                            session.clone(),
                            crate::i18n::tr("Allowed until you close the model."),
                            cx,
                        )
                    })),
            );
        }
        acts = acts.child(
            Button::new(SharedString::from(format!("perm-yes-{id}")))
                .small()
                .primary()
                .label(crate::i18n::tr("Allow"))
                .disabled(once.is_none())
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.answer_permission(&i3, once.clone(), crate::i18n::tr("Allowed once."), cx)
                })),
        );
        let did = id.clone();
        div()
            .flex()
            .flex_col()
            .gap(px(8.))
            .p(px(12.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .font_weight(FontWeight::MEDIUM)
                    .child(icon(q.icon, 18.))
                    .child(q.title.clone()),
            )
            .child(
                div()
                    .px(px(8.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .bg(c(0x0f1114))
                    .child(Self::mono(q.what.clone()).text_color(c(TX))),
            )
            .child(acts)
            .child(
                div()
                    .id(SharedString::from(format!("perm-det-{id}")))
                    .cursor_pointer()
                    .text_size(px(11.5))
                    .text_color(c(TX2))
                    .child(crate::tf!(
                        "Details {}",
                        if open { "\u{25be}" } else { "\u{25b8}" }
                    ))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if !this.aix.open_details.remove(&did) {
                            this.aix.open_details.insert(did.clone());
                        }
                        cx.notify();
                    })),
            )
            .children(open.then(|| {
                div()
                    .p(px(8.))
                    .rounded(px(6.))
                    .bg(c(0x0f1114))
                    .child(Self::mono(title))
            }))
            .into_any_element()
    }

    /// The questions of an `ask_user` call, all in one card.
    pub(super) fn ask_card(
        &mut self,
        id: String,
        qs: Vec<AskQ>,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        self.ensure_ask_inputs(&id, qs.len(), window, cx);
        let one = qs.len() == 1;
        let answers = self.ask_answers(&id, cx);
        let any = answers.iter().any(|a| !a.is_empty());
        let mut blocks = div().flex().flex_col().gap(px(12.));
        for (qi, q) in qs.iter().enumerate() {
            let mut opts = div().flex().flex_wrap().gap(px(6.));
            for (k, o) in q.options.iter().enumerate() {
                let on = answers.get(qi).is_some_and(|a| a.picked.contains(&o.label));
                let (cid, label, multi) = (id.clone(), o.label.clone(), q.multi);
                opts = opts.child(
                    div()
                        .id((SharedString::from(format!("ask-{id}-{qi}")), k))
                        .px(px(10.))
                        .py(px(6.))
                        .rounded(px(6.))
                        .border_1()
                        .border_color(c(if on { ACC } else { LINE2 }))
                        .bg(if on { ca(ACC, 0.14) } else { c(S3) })
                        .cursor_pointer()
                        .hover(|d| d.border_color(c(ACC)))
                        .flex()
                        .flex_col()
                        .child(div().font_weight(FontWeight::MEDIUM).child(o.label.clone()))
                        .children((!o.description.is_empty()).then(|| {
                            div()
                                .text_size(px(11.5))
                                .text_color(c(TX2))
                                .child(o.description.clone())
                        }))
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.pick_answer(&cid, qi, &label, one, multi, window, cx)
                        })),
                );
            }
            let mut block = div().flex().flex_col().gap(px(6.));
            if !one {
                block = block.child(
                    div()
                        .flex()
                        .gap(px(6.))
                        .children((!q.header.is_empty()).then(|| {
                            div()
                                .text_size(px(11.))
                                .text_color(c(ACC))
                                .child(q.header.to_uppercase())
                        }))
                        .child(q.question.clone()),
                );
            }
            if q.multi {
                block = block.child(
                    div()
                        .text_size(px(11.5))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("Pick one or more.")),
                );
            }
            if let Some(own) = self.aix.owns.get(&id).and_then(|o| o.get(qi)) {
                block = block.child(opts).child(Input::new(own).small());
            }
            blocks = blocks.child(block);
        }
        let (sid, kid) = (id.clone(), id.clone());
        let send = Button::new(SharedString::from(format!("ask-send-{id}")))
            .small()
            .primary()
            .label(if one {
                crate::i18n::tr("Send")
            } else {
                crate::i18n::tr("Send answers")
            })
            .disabled(!any)
            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                this.finish_ask(&sid, true, window, cx)
            }));
        let skip = Button::new(SharedString::from(format!("ask-skip-{id}")))
            .small()
            .ghost()
            .label(crate::i18n::tr("Skip"))
            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                this.finish_ask(&kid, false, window, cx)
            }));
        div()
            .flex()
            .flex_col()
            .gap(px(10.))
            .p(px(12.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .font_weight(FontWeight::MEDIUM)
                    .child(icon("help", 18.))
                    .child(if one {
                        qs[0].question.clone()
                    } else {
                        crate::tf!("LazyCAD AI has {} questions", qs.len())
                    }),
            )
            .child(blocks)
            .child(div().flex().gap(px(6.)).child(send).child(skip))
            .into_any_element()
    }

    /// A problem of the AI service in plain words, with one way out.
    pub(super) fn problem_card(
        &mut self,
        n: usize,
        text: String,
        crash: bool,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let (icon_name, title, body, action, button) = if crash {
            (
                "xcirc",
                crate::i18n::tr("LazyCAD AI stopped unexpectedly"),
                crate::i18n::tr(
                    "Your conversation and your model are kept. Starting it again usually helps.",
                ),
                ProblemAction::Retry,
                None,
            )
        } else {
            let p = view::plain_problem(&text);
            (p.icon, p.title, p.text, p.action, p.button)
        };
        let key = format!("problem-{n}");
        let open = self.aix.open_details.contains(&key);
        let mut acts = div().flex().flex_wrap().items_center().gap(px(8.));
        if crash {
            acts = acts.child(
                Button::new(("prob-start", n))
                    .small()
                    .primary()
                    .label(crate::i18n::tr("Start LazyCAD AI again"))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.restart_agent(cx))),
            );
        } else {
            match action {
                ProblemAction::Setup => {
                    acts =
                        acts.child(
                            Button::new(("prob-setup", n))
                                .small()
                                .primary()
                                .label(button.unwrap_or(crate::i18n::tr("Choose a sign-in")))
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.open_ai_settings(cx)
                                })),
                        );
                }
                ProblemAction::Retry => {
                    acts = acts.child(
                        Button::new(("prob-retry", n))
                            .small()
                            .label(crate::i18n::tr("Try again"))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.chat_input.update(cx, |s, cx| {
                                    s.set_value(
                                        crate::i18n::tr("Please continue where you stopped."),
                                        window,
                                        cx,
                                    )
                                });
                                this.send_chat(window, cx);
                            })),
                    );
                }
                ProblemAction::None => {}
            }
        }
        if !text.is_empty() {
            let k2 = key.clone();
            acts = acts.child(
                div()
                    .id(("prob-det", n))
                    .cursor_pointer()
                    .text_size(px(11.5))
                    .text_color(c(TX2))
                    .child(crate::tf!(
                        "Details {}",
                        if open { "\u{25be}" } else { "\u{25b8}" }
                    ))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if !this.aix.open_details.remove(&k2) {
                            this.aix.open_details.insert(k2.clone());
                        }
                        cx.notify();
                    })),
            );
        }
        div()
            .flex()
            .flex_col()
            .gap(px(6.))
            .p(px(12.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(if crash { ERR } else { WARN }))
            .bg(c(S2))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .font_weight(FontWeight::MEDIUM)
                    .child(icon(icon_name, 18.))
                    .child(title),
            )
            .child(div().text_color(c(TX2)).child(body))
            .child(acts)
            .children(open.then(|| {
                div()
                    .p(px(8.))
                    .rounded(px(6.))
                    .bg(c(0x0f1114))
                    .child(Self::mono(text))
            }))
            .into_any_element()
    }

    /// "Start LazyCAD AI again": pi starts and the last conversation of the model comes back.
    pub(super) fn restart_agent(&mut self, cx: &mut Context<Self>) {
        self.chat
            .items
            .retain(|i| !matches!(i, ChatItem::Problem { crash: true, .. }));
        self.ai = None;
        self.resume_last_chat(cx);
        cx.notify();
    }

    /// The quiet line of the status strip: working time while a run lasts, else the usage.
    pub(super) fn agent_status_text(&self) -> String {
        if self.ai_starting {
            return crate::i18n::tr("Starting ...").into();
        }
        if self.chat.running {
            let t = view::duration(self.chat.elapsed().unwrap_or(0.0));
            return crate::tf!("Working {} \u{b7} Esc stops", t);
        }
        self.aix.usage.clone().unwrap_or_default()
    }

    /// Whether the send button is a stop button now: a run is on and nothing is typed.
    pub(super) fn send_is_stop(&self, cx: &Context<Self>) -> bool {
        self.chat.running
            && self.chat_input.read(cx).value().trim().is_empty()
            && self.composer.images.is_empty()
    }
}
