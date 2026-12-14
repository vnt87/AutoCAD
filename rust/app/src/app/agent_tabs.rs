//! The agent area (`renderer/terminals.ts`, the tabs part of `renderer/main.ts`): one tab strip with LazyCAD AI and the
//! terminals of the open model, a + menu (LazyCAD AI, a found agent, an empty terminal, the path for an agent app), the tabs that
//! `open.tabs` asks for when a model opens, and "Send to agent", which reaches a terminal and always the clipboard.
//!
//! The terminals are plain shells in the model folder (E19); an agent is a command typed into one. They live in `AgentTabsUi`
//! (one field of `SomaApp`) and end with the model: `close_all` is called from `drop_agent`.

use super::*;
use crate::icons::icon;
use crate::terminal::{PAD, ROW_H, TerminalSession};
use crate::theme::{ACC, LINE, OK, S1, S3, TX, TX2, TX3, WARN, c};
use gpui::{
    Bounds, ClipboardItem, ExternalPaths, FontWeight, KeyDownEvent, MouseButton, MouseDownEvent,
    MouseMoveEvent, Pixels, Render, ScrollWheelEvent, canvas,
};
use serde_json::Value;
use soma_core::agents::{KNOWN_AGENTS, KnownAgent};
use std::cell::Cell;
use std::rc::Rc;

/// What is in front in the agent area.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Front {
    Ai,
    Term(u64),
}

struct TermTab {
    id: u64,
    title: String,
    /// Started with a command (an agent): its dot shows what it does.
    agent: bool,
    session: TerminalSession,
}

/// A file dragged from the file tree: dropped on a terminal it names the file for the agent (`[File: rel] `).
#[derive(Clone)]
pub struct DraggedFile(pub String);

/// The picture that follows the pointer while a file is dragged.
pub struct DragGhost(pub SharedString);

impl Render for DragGhost {
    fn render(&mut self, _: &mut Window, _: &mut Context<Self>) -> impl IntoElement {
        div()
            .px(px(8.))
            .py(px(4.))
            .rounded(px(6.))
            .bg(c(S3))
            .text_size(px(12.))
            .text_color(c(TX))
            .child(self.0.clone())
    }
}

pub struct AgentTabsUi {
    tabs: Vec<TermTab>,
    /// LazyCAD AI has a tab (it can be closed; the + menu brings it back).
    ai_tab: bool,
    front: Front,
    /// Order of use, the newest last: "Send to agent" goes to the terminal used last that still runs.
    used: Vec<u64>,
    next_id: u64,
    menu: bool,
    /// Which known agents are on the PATH, looked up when the menu opens (four `which` calls, not in `render`).
    agents: Option<Vec<(KnownAgent, bool)>>,
    focus: FocusHandle,
    ticking: bool,
    /// The pane's bounds from the last paint, and the width of one character cell: the size of the screen and the cell under
    /// the pointer follow from them.
    bounds: Rc<Cell<Option<Bounds<Pixels>>>>,
    cell_w: f32,
    /// A mouse button is down in the pane at this cell (row, column, right half): the selection starts on the first move.
    press: Option<(usize, usize, bool)>,
    selecting: bool,
    /// For `agent_tick` (A10): what LazyCAD AI did at the last look.
    last_running: bool,
    last_questions: usize,
}

impl AgentTabsUi {
    pub fn new(cx: &mut App) -> Self {
        Self {
            tabs: Vec::new(),
            ai_tab: true,
            front: Front::Ai,
            used: Vec::new(),
            next_id: 1,
            menu: false,
            agents: None,
            focus: cx.focus_handle(),
            ticking: false,
            bounds: Rc::new(Cell::new(None)),
            cell_w: 7.2,
            press: None,
            selecting: false,
            last_running: false,
            last_questions: 0,
        }
    }

    /// Ends every terminal (the model changes or closes). LazyCAD AI's tab stays as it is.
    pub fn close_all(&mut self) {
        self.tabs.clear();
        self.used.clear();
        self.menu = false;
        self.press = None;
        if matches!(self.front, Front::Term(_)) {
            self.front = Front::Ai;
            self.ai_tab = true;
        }
    }

    /// The terminal that "Send to agent" reaches: the one in front, else the one used last, and only one that still runs.
    pub fn insert_target(&self) -> Option<u64> {
        let live = |id: &u64| {
            self.tabs
                .iter()
                .any(|t| t.id == *id && t.session.exit_code().is_none())
        };
        match self.front {
            Front::Term(id) if live(&id) => Some(id),
            _ => self.used.iter().rev().copied().find(live),
        }
    }

    pub fn terminal_count(&self) -> usize {
        self.tabs.len()
    }

    /// Text of a terminal (self test and tests).
    pub fn terminal_text(&self, id: u64) -> String {
        self.tabs
            .iter()
            .find(|t| t.id == id)
            .map_or_else(String::new, |t| t.session.text())
    }

    fn activate(&mut self, f: Front) {
        // a tab that was just closed (a click on its x also reaches the tab) cannot come to the front
        if let Front::Term(id) = f {
            if !self.tabs.iter().any(|t| t.id == id) {
                return;
            }
        }
        self.front = f;
        if let Front::Term(id) = f {
            self.used.retain(|x| *x != id);
            self.used.push(id);
        }
        self.menu = false;
    }

    fn tab_mut(&mut self, id: u64) -> Option<&mut TermTab> {
        self.tabs.iter_mut().find(|t| t.id == id)
    }
}

/// The where of one "Send to agent": the choice is pure so it can be tested without a window.
#[derive(Debug, PartialEq, Eq)]
pub enum InsertRoute {
    /// Into the LazyCAD AI input.
    Chat,
    /// Into this terminal (it comes to the front).
    Terminal(u64),
    /// Only the clipboard has it.
    ClipboardOnly,
}

/// Electron's `insertToAgent`: LazyCAD AI when it is in front; else the terminal in use that still runs; else LazyCAD AI when its
/// tab is open; else just the clipboard.
pub fn route_insert(front: Front, ai_tab: bool, terminal: Option<u64>) -> InsertRoute {
    if front == Front::Ai && ai_tab {
        return InsertRoute::Chat;
    }
    match terminal {
        Some(id) => InsertRoute::Terminal(id),
        None if ai_tab => InsertRoute::Chat,
        None => InsertRoute::ClipboardOnly,
    }
}

/// A tab's name as the strip shows it (`openTabTitle`).
pub fn open_tab_title(t: &Value) -> String {
    match t["kind"].as_str().unwrap_or("") {
        "ai" => crate::i18n::tr("LazyCAD AI").into(),
        "terminal" => "Terminal".into(),
        "agent" => KNOWN_AGENTS
            .iter()
            .find(|a| Some(a.id) == t["agent"].as_str())
            .map_or_else(
                || t["agent"].as_str().unwrap_or("").into(),
                |a| a.label.into(),
            ),
        _ => {
            let title = t["title"].as_str().unwrap_or("").trim();
            if !title.is_empty() {
                return title.into();
            }
            let cmd = t["command"].as_str().unwrap_or("").trim();
            let first = cmd
                .split_whitespace()
                .next()
                .and_then(|w| w.rsplit(['\\', '/']).next())
                .unwrap_or("");
            if first.is_empty() {
                crate::i18n::tr("Command").into()
            } else {
                first.into()
            }
        }
    }
}

/// The command a tab types into its shell: an agent's own, or the person's, none for a plain terminal.
pub fn open_tab_command(t: &Value) -> Option<String> {
    match t["kind"].as_str()? {
        "agent" => KNOWN_AGENTS
            .iter()
            .find(|a| Some(a.id) == t["agent"].as_str())
            .map(|a| a.command.to_string()),
        "command" => Some(t["command"].as_str()?.trim().to_string()).filter(|c| !c.is_empty()),
        _ => None,
    }
}

/// A card that waits for the person's answer (LazyCAD AI asks, or needs a permission).
fn is_question(i: &ChatItem) -> bool {
    matches!(
        i,
        ChatItem::Question { .. } | ChatItem::Permission { .. } | ChatItem::Ask { .. }
    )
}

fn mono_font() -> &'static str {
    if cfg!(target_os = "macos") {
        "Menlo"
    } else if cfg!(windows) {
        "Consolas"
    } else {
        "DejaVu Sans Mono"
    }
}

impl SomaApp {
    /// The environment of a terminal: pip installs into the project environment (E67), `python` there sees the base and the extra
    /// packages, and `soma` reads the person's units and settings.
    fn terminal_env(&self, dir: &std::path::Path) -> Vec<(String, String)> {
        let pe = soma_core::packages::env_paths(dir);
        let mut path_front = vec![pe.scripts.clone()];
        if let Some(py) = std::env::var_os("SOMA_PYTHON") {
            if let Some(bin) = std::path::Path::new(&py).parent() {
                path_front.push(bin.to_path_buf());
            }
        }
        let old = std::env::var_os("PATH").unwrap_or_default();
        let joined =
            std::env::join_paths(path_front.into_iter().chain(std::env::split_paths(&old)))
                .unwrap_or(old);
        let units = soma_core::settings::read_settings(&self.ws.dirs).settings["viewer"]["units"]
            .as_str()
            .unwrap_or("mm")
            .to_string();
        vec![
            ("PYTHONUTF8".into(), "1".into()),
            ("PYTHONDONTWRITEBYTECODE".into(), "1".into()),
            (
                "PIP_PYTHON".into(),
                pe.python.to_string_lossy().into_owned(),
            ),
            ("VIRTUAL_ENV".into(), pe.env.to_string_lossy().into_owned()),
            ("PATH".into(), joined.to_string_lossy().into_owned()),
            ("SOMA_PROJECT".into(), dir.to_string_lossy().into_owned()),
            ("SOMA_UNITS".into(), units),
            (
                "SOMA_SETTINGS".into(),
                self.ws
                    .dirs
                    .user_data
                    .join("settings.json")
                    .to_string_lossy()
                    .into_owned(),
            ),
        ]
    }

    /// A new terminal tab in the model folder, in front. `command` is typed into it (an agent or the person's own command).
    /// Returns its id; a shell that does not start is said in the top bar, not silently skipped.
    pub(super) fn add_terminal(
        &mut self,
        command: Option<String>,
        title: Option<String>,
        window: Option<&mut Window>,
        cx: &mut Context<Self>,
    ) -> Option<u64> {
        let dir = self.model.as_ref()?.dir.clone();
        let env = self.terminal_env(&dir);
        let refs: Vec<(&str, &str)> = env.iter().map(|(k, v)| (k.as_str(), v.as_str())).collect();
        match TerminalSession::start_with(&dir, &refs, command.as_deref()) {
            Ok(session) => {
                let ui = &mut self.agent_ui;
                let id = ui.next_id;
                ui.next_id += 1;
                let title = title.unwrap_or_else(|| {
                    if ui.tabs.is_empty() {
                        "Terminal".into()
                    } else {
                        crate::tf!("Terminal {}", ui.tabs.len() + 1)
                    }
                });
                if let Some(cmd) = &command {
                    if let Some(a) = soma_core::agents::agent_for(cmd) {
                        eprintln!("[agent] {} started (start button)", a.label);
                    }
                }
                ui.tabs.push(TermTab {
                    id,
                    title,
                    agent: command.is_some(),
                    session,
                });
                ui.activate(Front::Term(id));
                self.agent_open = true;
                if let Some(w) = window {
                    w.focus(&self.agent_ui.focus);
                }
                self.ensure_agent_ticker(cx);
                cx.notify();
                Some(id)
            }
            Err(e) => {
                self.say(crate::tf!("The terminal could not start: {}", e), cx);
                None
            }
        }
    }

    /// Redraws about 30 times a second while a terminal is open (its output comes from another thread). One loop for all tabs.
    fn ensure_agent_ticker(&mut self, cx: &mut Context<Self>) {
        if self.agent_ui.ticking {
            return;
        }
        self.agent_ui.ticking = true;
        cx.spawn(async move |this, cx| {
            loop {
                cx.background_executor()
                    .timer(std::time::Duration::from_millis(33))
                    .await;
                let go = this
                    .update(cx, |this, cx| {
                        if this.agent_ui.tabs.is_empty() {
                            this.agent_ui.ticking = false;
                            return false;
                        }
                        cx.notify();
                        true
                    })
                    .unwrap_or(false);
                if !go {
                    break;
                }
            }
        })
        .detach();
    }

    fn close_agent_tab(&mut self, f: Front, window: &mut Window, cx: &mut Context<Self>) {
        match f {
            Front::Ai => {
                // Closing ends LazyCAD AI of this model. The conversation stays on disk, the + menu brings it back
                self.drop_agent();
                self.agent_ui.ai_tab = false;
                if self.agent_ui.front == Front::Ai {
                    match self.agent_ui.used.last().copied() {
                        Some(id) => self.agent_ui.activate(Front::Term(id)),
                        None if self.agent_ui.tabs.is_empty() => {
                            self.add_terminal(None, Some("Terminal".into()), Some(window), cx);
                        }
                        None => {
                            let id = self.agent_ui.tabs[0].id;
                            self.agent_ui.activate(Front::Term(id));
                        }
                    }
                }
            }
            Front::Term(id) => {
                self.agent_ui.tabs.retain(|t| t.id != id);
                self.agent_ui.used.retain(|x| *x != id);
                if self.agent_ui.front == Front::Term(id) {
                    let next = match self.agent_ui.tabs.last() {
                        Some(t) => Front::Term(t.id),
                        None => {
                            self.agent_ui.ai_tab = true;
                            Front::Ai
                        }
                    };
                    self.agent_ui.activate(next);
                }
            }
        }
        cx.notify();
    }

    /// LazyCAD AI to the front, its tab shown (the + menu, a question, "Send to agent" with no terminal).
    pub(super) fn show_ai_tab(&mut self, cx: &mut Context<Self>) {
        self.agent_open = true;
        let was_closed = !self.agent_ui.ai_tab;
        self.agent_ui.ai_tab = true;
        self.agent_ui.activate(Front::Ai);
        if was_closed && self.ai.is_none() {
            self.resume_last_chat(cx);
        }
        cx.notify();
    }

    /// Opens the tabs `open.tabs` asks for, the one at `open.front` in front. Called when a model has opened.
    pub(super) fn open_agent_tabs(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let open = soma_core::settings::read_settings(&self.ws.dirs).settings["open"].clone();
        self.open_agent_tabs_from(&open, window, cx);
    }

    pub(super) fn open_agent_tabs_from(
        &mut self,
        open: &Value,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let mut tabs: Vec<Value> = open["tabs"].as_array().cloned().unwrap_or_default();
        if tabs.is_empty() {
            tabs.push(serde_json::json!({ "kind": "ai" }));
        }
        let front_ix = (open["front"].as_u64().unwrap_or(0) as usize).min(tabs.len() - 1);
        self.agent_ui.close_all();
        self.agent_ui.ai_tab = tabs.iter().any(|t| t["kind"] == "ai");
        let mut ids: Vec<Option<Front>> = Vec::new();
        for t in &tabs {
            if t["kind"] == "ai" {
                ids.push(Some(Front::Ai));
                continue;
            }
            let id = self.add_terminal(open_tab_command(t), Some(open_tab_title(t)), None, cx);
            ids.push(id.map(Front::Term));
        }
        let front = ids[front_ix].unwrap_or(if self.agent_ui.ai_tab {
            Front::Ai
        } else {
            Front::Ai
        });
        self.agent_ui.activate(front);
        self.agent_open = true;
        if matches!(front, Front::Term(_)) {
            window.focus(&self.agent_ui.focus);
        }
        cx.notify();
    }

    /// "Send to agent": the text goes into the input line of the agent (not sent, the person presses Enter) and always onto
    /// the clipboard, because an agent app outside LazyCAD is reached only that way (E11).
    pub(super) fn insert_to_agent(
        &mut self,
        text: String,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        if text.is_empty() {
            return;
        }
        cx.write_to_clipboard(ClipboardItem::new_string(text.clone()));
        self.agent_open = true;
        let route = route_insert(
            self.agent_ui.front,
            self.agent_ui.ai_tab,
            self.agent_ui.insert_target(),
        );
        match route {
            InsertRoute::Chat => {
                self.agent_ui.activate(Front::Ai);
                self.agent_ui.ai_tab = true;
                // The input line is a single line: gpui's shape_line asserts on newlines, so the text is
                // flattened for the field. The clipboard above keeps the original with its lines.
                let flat = |t: &str| t.replace('\n', " ");
                let cur = self.chat_input.read(cx).value().to_string();
                let next = if cur.is_empty() {
                    flat(&text)
                } else {
                    format!("{cur} {}", flat(&text))
                };
                self.chat_input
                    .update(cx, |s, cx| s.set_value(next, window, cx));
                self.say(
                    crate::i18n::tr("Added to the input of LazyCAD AI. Enter sends it. Also copied to the clipboard."),
                    cx,
                );
            }
            InsertRoute::Terminal(id) => {
                self.agent_ui.activate(Front::Term(id));
                let title = self.agent_ui.tab_mut(id).map(|t| {
                    t.session.paste(&text);
                    t.title.clone()
                });
                window.focus(&self.agent_ui.focus);
                self.say(
                    crate::tf!(
                        "Added to the input of {}. Enter sends it. Also copied to the clipboard.",
                        title.unwrap_or_default()
                    ),
                    cx,
                );
            }
            InsertRoute::ClipboardOnly => {
                self.say(
                    crate::i18n::tr(
                        "Copied to the clipboard. Paste it into your agent, or start one with +.",
                    ),
                    cx,
                );
            }
        }
        cx.notify();
    }

    /// The model's folder on the clipboard, for an agent app outside LazyCAD (Claude Desktop, the Codex app): it opens the folder
    /// there and LazyCAD shows what it changes.
    pub(super) fn copy_agent_path(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else {
            return self.say(crate::i18n::tr("No model is open."), cx);
        };
        cx.write_to_clipboard(ClipboardItem::new_string(
            m.dir.to_string_lossy().into_owned(),
        ));
        self.say(
            crate::i18n::tr("Path copied. Open it as the project folder in your agent app."),
            cx,
        );
    }

    /// A10: LazyCAD AI starting to work or asking something opens the agent area with its tab in front. Called every 100 ms.
    pub(super) fn agent_tick(&mut self, cx: &mut Context<Self>) {
        let running = self.chat.running || self.ai_starting;
        let questions = self.chat.items.iter().filter(|i| is_question(i)).count();
        let ui = &mut self.agent_ui;
        let rising = (running && !ui.last_running) || questions > ui.last_questions;
        ui.last_running = running;
        ui.last_questions = questions;
        if rising && self.model.is_some() {
            self.show_ai_tab_quiet(cx);
        }
    }

    /// Like `show_ai_tab` but never starts anything: only opens the area and brings the tab forward.
    fn show_ai_tab_quiet(&mut self, cx: &mut Context<Self>) {
        self.agent_open = true;
        self.agent_ui.ai_tab = true;
        self.agent_ui.activate(Front::Ai);
        cx.notify();
    }

    fn start_menu_detect(&mut self, cx: &mut Context<Self>) {
        cx.spawn(async move |this, cx| {
            let found = cx
                .background_executor()
                .spawn(async { soma_core::agents::detect_agents() })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.agent_ui.agents = Some(found);
                cx.notify();
            });
        })
        .detach();
    }

    /// The tab strip, the + menu and the pane of whatever is in front.
    pub(super) fn agent_area(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let ai_state = if self.chat.items.iter().any(is_question) && self.chat.running {
            WARN
        } else if self.chat.running || self.ai_starting {
            ACC
        } else if self.ai.is_some() {
            OK
        } else {
            TX3
        };
        let ui = &self.agent_ui;
        let mut strip = div()
            .id("agent-tabs")
            .h(px(44.))
            .flex_none()
            .flex()
            .items_end()
            .gap(px(2.))
            .px(px(10.))
            .border_b_1()
            .border_color(c(LINE))
            .child(super::tour::track("agent-tabs"));
        let tab_base = |id: gpui::ElementId, on: bool| {
            div()
                .id(id)
                .h(px(40.))
                .pl(px(12.))
                .pr(px(6.))
                .flex()
                .items_center()
                .gap(px(8.))
                .cursor_pointer()
                .border_b_2()
                .border_color(if on { c(ACC) } else { c(S1) })
                .text_color(if on { c(TX) } else { c(TX2) })
                .hover(|d| d.text_color(c(TX)))
        };
        let closer = |id: gpui::ElementId| {
            div()
                .id(id)
                .size(px(20.))
                .flex()
                .items_center()
                .justify_center()
                .rounded(px(4.))
                .text_color(c(TX3))
                .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                .child(icon("x", 12.))
        };
        if ui.ai_tab {
            let on = ui.front == Front::Ai;
            strip = strip.child(
                tab_base("tab-ai".into(), on)
                    .child(div().size(px(8.)).rounded_full().bg(c(ai_state)))
                    .child(
                        div()
                            .font_weight(FontWeight::MEDIUM)
                            .child(crate::i18n::tr("LazyCAD AI")),
                    )
                    .child(closer("tab-ai-x".into()).on_click(cx.listener(
                        |this, _: &ClickEvent, window, cx| {
                            cx.stop_propagation();
                            this.close_agent_tab(Front::Ai, window, cx)
                        },
                    )))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.agent_ui.activate(Front::Ai);
                        cx.notify();
                    })),
            );
        }
        for t in &ui.tabs {
            let on = ui.front == Front::Term(t.id);
            let id = t.id;
            let dot = if !t.agent {
                None
            } else if t.session.exit_code().is_some() {
                Some(TX3)
            } else if t.session.printed_within(1500) {
                Some(ACC)
            } else {
                Some(OK)
            };
            strip = strip.child(
                tab_base(("tab-term", id as usize).into(), on)
                    .child(match dot {
                        Some(col) => div()
                            .size(px(8.))
                            .rounded_full()
                            .bg(c(col))
                            .into_any_element(),
                        None => div()
                            .text_color(c(TX3))
                            .child(icon("term", 14.))
                            .into_any_element(),
                    })
                    .child(div().font_weight(FontWeight::MEDIUM).child(t.title.clone()))
                    .child(
                        closer(("tab-term-x", id as usize).into()).on_click(cx.listener(
                            move |this, _: &ClickEvent, window, cx| {
                                cx.stop_propagation();
                                this.close_agent_tab(Front::Term(id), window, cx)
                            },
                        )),
                    )
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        this.agent_ui.activate(Front::Term(id));
                        window.focus(&this.agent_ui.focus);
                        cx.notify();
                    })),
            );
        }
        strip = strip
            .child(
                div()
                    .id("tab-add")
                    .h(px(40.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(2.))
                    .cursor_pointer()
                    .text_color(c(TX2))
                    .hover(|d| d.text_color(c(TX)))
                    .child(icon("plus", 15.))
                    .child(icon("down", 12.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.agent_ui.menu = !this.agent_ui.menu;
                        if this.agent_ui.menu {
                            this.start_menu_detect(cx);
                        }
                        cx.notify();
                    })),
            )
            .child(div().flex_1());
        if ui.front == Front::Ai && ui.ai_tab {
            strip = strip.child(
                div()
                    .id("ai-history")
                    .size(px(28.))
                    .mb(px(6.))
                    .flex()
                    .items_center()
                    .justify_center()
                    .rounded(px(6.))
                    .cursor_pointer()
                    .text_color(c(TX2))
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                    .child(icon("history", 16.))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        if this.sessions.is_some() {
                            this.sessions = None;
                            cx.notify();
                        } else {
                            this.models = None;
                            this.open_sessions(cx);
                        }
                    })),
            );
        }
        let front = ui.front;
        let body: AnyElement = match front {
            Front::Ai => self.agent_panel_body(false, window, cx),
            Front::Term(id) => self.terminal_pane(id, window, cx),
        };
        let menu = self.agent_menu(cx);
        div()
            .size_full()
            .flex()
            .flex_col()
            .relative()
            .child(strip)
            // The width is explicit because the body sizes itself to 100% (agent_panel): a stretch-sized
            // wrapper leaves that percentage indefinite and the whole subtree collapses to its content
            // width (seen 2026-12-14: the chat input stayed 245 px in a 420 px column).
            .child(div().w_full().flex_1().min_h_0().child(body))
            .children(menu)
            .into_any_element()
    }

    /// The + menu: LazyCAD AI, the agents that are installed, an empty terminal, and the path for an agent app.
    fn agent_menu(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        if !self.agent_ui.menu {
            return None;
        }
        let head = |t: &'static str| {
            div()
                .px(px(10.))
                .pt(px(8.))
                .pb(px(2.))
                .text_size(px(10.5))
                .text_color(c(TX3))
                .font_weight(FontWeight::SEMIBOLD)
                .child(t)
        };
        let item = |id: &'static str| {
            div()
                .id(id)
                .mx(px(4.))
                .px(px(8.))
                .py(px(6.))
                .rounded(px(6.))
                .flex()
                .items_center()
                .gap(px(10.))
                .cursor_pointer()
                .hover(|d| d.bg(c(S3)))
        };
        let mut menu =
            div()
                .id("agent-menu")
                .occlude()
                .absolute()
                .top(px(42.))
                .left(px(10.))
                .w(px(300.))
                .pb(px(6.))
                .rounded(px(8.))
                .border_1()
                .border_color(c(crate::theme::LINE2))
                .bg(c(crate::theme::S2))
                .shadow_lg()
                .text_size(px(13.))
                .text_color(c(TX))
                .flex()
                .flex_col()
                .child(head(crate::i18n::tr("START")))
                .child(
                    item("agent-ai")
                        .child(icon("sparkle", 15.))
                        .child(
                            div()
                                .flex()
                                .flex_col()
                                .child(crate::i18n::tr("LazyCAD AI"))
                                .child(div().text_size(px(11.)).text_color(c(TX3)).child(
                                    crate::i18n::tr("Built in. A chat, no terminal needed."),
                                )),
                        )
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.agent_ui.menu = false;
                            this.show_ai_tab(cx);
                        })),
                )
                .child(head(crate::i18n::tr("IN A TERMINAL")));
        match &self.agent_ui.agents {
            None => {
                menu = menu.child(
                    div()
                        .px(px(14.))
                        .py(px(4.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("Looking for agents ...")),
                );
            }
            Some(list) => {
                for (i, (a, found)) in list.iter().enumerate() {
                    let (command, label, found) = (a.command, a.label, *found);
                    menu = menu.child(
                        item(["agent-0", "agent-1", "agent-2", "agent-3"][i.min(3)])
                            .when(!found, |d| d.opacity(0.55).cursor_default())
                            .child(div().size(px(8.)).rounded_full().map(|d| {
                                if found { d.bg(c(OK)) } else { d.border_1().border_color(c(TX3)) }
                            }))
                            .child(div().flex_1().child(label))
                            .when(!found, |d| d.child(div().text_size(px(11.)).text_color(c(TX3)).child(crate::i18n::tr("not installed"))))
                            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                                this.agent_ui.menu = false;
                                if found {
                                    this.add_terminal(Some(command.into()), Some(label.into()), Some(window), cx);
                                } else {
                                    this.say(crate::tf!("{} was not found in the PATH. Install the agent yourself, then it appears here.", command), cx);
                                }
                            })),
                    );
                }
            }
        }
        menu = menu
            .child(div().h(px(1.)).mx(px(8.)).my(px(4.)).bg(c(LINE)))
            .child(
                item("agent-plain")
                    .child(icon("term", 15.))
                    .child(crate::i18n::tr("Empty terminal"))
                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                        this.agent_ui.menu = false;
                        let n = this.agent_ui.tabs.len();
                        let title = if n == 0 { "Terminal".to_string() } else { crate::tf!("Terminal {}", n + 1) };
                        this.add_terminal(None, Some(title), Some(window), cx);
                    })),
            )
            .child(div().h(px(1.)).mx(px(8.)).my(px(4.)).bg(c(LINE)))
            .child(
                item("agent-path")
                    .child(icon("copy", 15.))
                    .child(
                        div()
                            .flex()
                            .flex_col()
                            .child(crate::i18n::tr("Copy path for agent app"))
                            .child(div().text_size(px(11.)).text_color(c(TX3)).child(crate::i18n::tr("For Claude Desktop, the Codex app and others: open this folder there. LazyCAD shows their changes."))),
                    )
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.agent_ui.menu = false;
                        this.copy_agent_path(cx);
                    })),
            );
        Some(menu.into_any_element())
    }

    /// One terminal: the screen, its keyboard, selection, scroll history, paste and file drops. Its size follows the pane.
    fn terminal_pane(
        &mut self,
        id: u64,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let font = mono_font();
        let ui = &mut self.agent_ui;
        // the width of one character cell, measured once the font is known
        let ts = window.text_system();
        let fid = ts.resolve_font(&gpui::font(font));
        if let Ok(adv) = ts.advance(fid, px(12.), 'm') {
            ui.cell_w = f32::from(adv.width).max(3.0);
        }
        let cell_w = ui.cell_w;
        let bounds = ui.bounds.clone();
        let Some(t) = ui.tabs.iter().find(|t| t.id == id) else {
            return div().into_any_element();
        };
        if let Some(b) = bounds.get() {
            let cols = ((f32::from(b.size.width) - 2.0 * PAD) / cell_w)
                .floor()
                .max(2.0) as usize;
            let rows = ((f32::from(b.size.height) - 2.0 * PAD) / ROW_H)
                .floor()
                .max(1.0) as usize;
            t.session.resize(cols, rows);
        }
        let screen = t.session.render(font);
        let to_cell = {
            let bounds = bounds.clone();
            move |p: gpui::Point<Pixels>| -> Option<(usize, usize, bool)> {
                let b = bounds.get()?;
                let x = (f32::from(p.x) - f32::from(b.origin.x) - PAD).max(0.0) / cell_w;
                let y = (f32::from(p.y) - f32::from(b.origin.y) - PAD).max(0.0) / ROW_H;
                Some((y.floor() as usize, x.floor() as usize, x.fract() >= 0.5))
            }
        };
        let paint_bounds = bounds.clone();
        div()
            .id("terminal-pane")
            .key_context("Terminal")
            .track_focus(&self.agent_ui.focus)
            .relative()
            .size_full()
            .overflow_hidden()
            .bg(c(crate::theme::TERM))
            .on_key_down(cx.listener(|this, ev: &KeyDownEvent, _, cx| this.terminal_key(ev, cx)))
            .on_mouse_down(MouseButton::Left, {
                let to_cell = to_cell.clone();
                cx.listener(move |this, ev: &MouseDownEvent, window, cx| {
                    window.focus(&this.agent_ui.focus);
                    this.agent_ui.press = to_cell(ev.position);
                    this.agent_ui.selecting = false;
                    if let Front::Term(id) = this.agent_ui.front {
                        if let Some(t) = this.agent_ui.tab_mut(id) {
                            t.session.select_clear();
                        }
                    }
                    cx.notify();
                })
            })
            .on_mouse_move({
                let to_cell = to_cell.clone();
                cx.listener(move |this, ev: &MouseMoveEvent, _, cx| {
                    if ev.pressed_button != Some(MouseButton::Left) {
                        return;
                    }
                    let (Some((r0, c0, h0)), Some((r, c, h))) =
                        (this.agent_ui.press, to_cell(ev.position))
                    else {
                        return;
                    };
                    let selecting = this.agent_ui.selecting;
                    if let Front::Term(id) = this.agent_ui.front {
                        if let Some(t) = this.agent_ui.tab_mut(id) {
                            if !selecting {
                                t.session.select_start(r0, c0, h0);
                            }
                            t.session.select_update(r, c, h);
                        }
                    }
                    this.agent_ui.selecting = true;
                    cx.notify();
                })
            })
            .on_mouse_up(
                MouseButton::Left,
                cx.listener(|this, _: &gpui::MouseUpEvent, _, _| {
                    this.agent_ui.press = None;
                }),
            )
            .on_scroll_wheel(cx.listener(|this, ev: &ScrollWheelEvent, _, cx| {
                let lines = (f32::from(ev.delta.pixel_delta(px(ROW_H)).y) / ROW_H).round() as i32;
                if let Front::Term(id) = this.agent_ui.front {
                    if let Some(t) = this.agent_ui.tab_mut(id) {
                        t.session.scroll(lines);
                    }
                }
                cx.notify();
            }))
            .on_drop(cx.listener(|this, f: &DraggedFile, window, cx| {
                this.insert_to_agent(format!("[File: {}] ", f.0), window, cx)
            }))
            .on_drop(cx.listener(|this, paths: &ExternalPaths, window, cx| {
                // a file from outside the app names itself by its path
                let text: String = paths
                    .paths()
                    .iter()
                    .map(|p| format!("{} ", p.display()))
                    .collect();
                cx.stop_propagation(); // the window's own drop would import these files into the model
                this.insert_to_agent(text, window, cx)
            }))
            .child(screen)
            .child(
                canvas(move |b, _, _| paint_bounds.set(Some(b)), |_, _, _, _| {})
                    .absolute()
                    .size_full(),
            )
            .into_any_element()
    }

    /// Keys of the front terminal. The app's shortcuts do not reach it (they are bound outside the `Terminal` context): there
    /// Ctrl+S and Ctrl+O belong to the program (Claude Code uses Ctrl+O itself).
    fn terminal_key(&mut self, ev: &KeyDownEvent, cx: &mut Context<Self>) {
        let Front::Term(id) = self.agent_ui.front else {
            return;
        };
        let k = &ev.keystroke;
        let m = &k.modifiers;
        let mac = cfg!(target_os = "macos");
        let paste = (mac && m.platform && k.key == "v") || (!mac && m.control && k.key == "v");
        let copy =
            (mac && m.platform && k.key == "c") || (!mac && m.control && m.shift && k.key == "c");
        if paste {
            // Ctrl+V pastes the text; with no text on the clipboard (a picture) the key goes on, the agent reads it itself
            let text = cx.read_from_clipboard().and_then(|i| i.text());
            if let Some(t) = self.agent_ui.tab_mut(id) {
                match text {
                    Some(text) if !text.is_empty() => t.session.paste(&text),
                    _ => t.session.send(b"\x16"),
                }
            }
        } else if copy {
            let sel = self
                .agent_ui
                .tab_mut(id)
                .and_then(|t| t.session.selected_text());
            if let Some(text) = sel {
                cx.write_to_clipboard(ClipboardItem::new_string(text));
            }
        } else if let Some(bytes) = TerminalSession::key_bytes(k) {
            if let Some(t) = self.agent_ui.tab_mut(id) {
                t.session.select_clear();
                t.session.send(&bytes);
            }
        }
        cx.notify();
    }

    /// Development self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=agent SOMA_SELFTEST_SECS=40`, scratch `SOMA_USER_DATA`): once
    /// the model has built it opens the tabs of a test `open.tabs`, sends text to the agent (terminal and clipboard), presses
    /// the shortcuts as key strokes (Ctrl 1/2/3, F1, Esc on the start page) and the + menu's detection, one `agent:` line each.
    pub(super) fn agent_selftest_tick(&mut self, cx: &mut Context<Self>) {
        use std::sync::atomic::{AtomicU32, Ordering};
        static TICK: AtomicU32 = AtomicU32::new(0);
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("agent") {
            return;
        }
        if self.model.is_none() || self.building || self.parts.is_empty() {
            return;
        }
        let n = TICK.fetch_add(1, Ordering::Relaxed);
        // Key strokes are dispatched from outside this update: their actions update the app themselves
        let m = if cfg!(target_os = "macos") {
            "cmd"
        } else {
            "ctrl"
        };
        let key = match n {
            16 | 19 => Some(format!("{m}-3")),
            20 | 23 => Some(format!("{m}-2")),
            26 => Some(format!("{m}-1")),
            29 => Some(format!("{m}-1")),
            31 | 34 => Some("f1".to_string()),
            40 => Some("escape".to_string()),
            _ => None,
        };
        if let (Some(k), Some(handle)) = (key, cx.windows().first().copied()) {
            cx.defer(move |cx| {
                let _ = handle.update(cx, |_, window, cx| {
                    if let Ok(ks) = gpui::Keystroke::parse(&k) {
                        window.dispatch_keystroke(ks, cx);
                    }
                });
            });
        }
        self.ext_with_window(cx, move |this, window, cx| {
            this.agent_selftest_step(n, &log, window, cx)
        });
    }

    fn agent_selftest_step(
        &mut self,
        n: u32,
        log: &std::path::Path,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        use std::io::Write as _;
        let note = |t: String| {
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(log)
            {
                let _ = writeln!(f, "agent: {t}");
            }
        };
        match n {
            0 => {
                let open = serde_json::json!({
                    "tabs": [{ "kind": "ai" }, { "kind": "terminal" },
                             { "kind": "command", "command": "echo own-command-tab", "title": "Mine" }],
                    "front": 1
                });
                self.open_agent_tabs_from(&open, window, cx);
                note(format!(
                    "A05 tabs opened: {} terminals, ai tab {}, front {}, titles {}",
                    self.agent_ui.tabs.len(),
                    self.agent_ui.ai_tab,
                    format!("{:?}", self.agent_ui.front),
                    format!(
                        "{:?}",
                        self.agent_ui
                            .tabs
                            .iter()
                            .map(|t| t.title.clone())
                            .collect::<Vec<_>>()
                    )
                ));
            }
            8 => {
                // the own-command tab typed its command into its shell (A02/A05)
                let mine = self
                    .agent_ui
                    .tabs
                    .iter()
                    .find(|t| t.title == "Mine")
                    .map(|t| t.id);
                note(format!(
                    "own-command tab ran its command: {}",
                    mine.is_some_and(|id| self
                        .agent_ui
                        .terminal_text(id)
                        .contains("own-command-tab"))
                ));
                self.agent_ui
                    .activate(Front::Term(self.agent_ui.tabs[0].id));
                self.insert_to_agent("[File: model.py] ".into(), window, cx);
            }
            14 => {
                let id = self.agent_ui.insert_target();
                let clip = cx
                    .read_from_clipboard()
                    .and_then(|i| i.text())
                    .unwrap_or_default();
                note(format!(
                    "A08 send to agent: target {}, terminal shows it: {}, clipboard {}",
                    format!("{:?}", id),
                    id.is_some_and(|i| self.agent_ui.terminal_text(i).contains("[File: model.py]")),
                    format!("{:?}", clip)
                ));
                self.copy_agent_path(cx);
                note(format!("A04 copy path: {}", self.status));
                window.focus(&self.root_focus);
            }
            17 => {
                use gpui::Action as _;
                note(format!(
                    "debug: bindings for ToggleAgent {}",
                    window
                        .bindings_for_action(&super::shortcuts::ToggleAgent)
                        .len()
                ));
                window.dispatch_action(super::shortcuts::ToggleAgent.boxed_clone(), cx);
            }
            15 => note(format!(
                "W03 before: agent {}, code {}, side {}; focus on the window {}, key contexts {}",
                self.agent_open,
                self.code_open,
                format!("{:?}", self.side),
                window.focused(cx).is_some(),
                format!(
                    "{:?}",
                    window
                        .context_stack()
                        .iter()
                        .map(|c| format!("{c:?}"))
                        .collect::<Vec<_>>()
                )
            )),
            18 => note(format!("W03 agent after Ctrl 3: {}", self.agent_open)),
            21 => note(format!(
                "W03 agent restored {}, code after Ctrl 2: {}",
                self.agent_open, self.code_open
            )),
            25 => note(format!("W03 code restored {}", self.code_open)),
            28 => note(format!(
                "W03 side after Ctrl 1: {}",
                format!("{:?}", self.side)
            )),
            30 => note(format!("W03 side restored: {}", format!("{:?}", self.side))),
            33 => note(format!(
                "W04 F1 opens help: {}",
                self.page == Some(panels::Page::Help)
            )),
            36 => {
                note(format!("W04 F1 closes help: {}", self.page.is_none()));
                self.show_start_page(window, cx);
            }
            38 => note(format!(
                "W07 logo: start page over the model {}, terminals kept {}",
                self.keys.show_start,
                self.agent_ui.terminal_count()
            )),
            42 => {
                note(format!(
                    "W07 Esc back to the model: start page {}, model open {}",
                    self.keys.show_start,
                    self.model.is_some()
                ));
                self.agent_ui.menu = true;
                self.start_menu_detect(cx);
            }
            50 => {
                note(format!(
                    "A02/A03 + menu agents: {}",
                    format!(
                        "{:?}",
                        self.agent_ui.agents.as_ref().map(|a| a
                            .iter()
                            .map(|(k, f)| format!("{}={}", k.id, f))
                            .collect::<Vec<_>>())
                    )
                ));
                self.agent_ui.menu = false;
                // closing: the front terminal goes, a neighbour or LazyCAD AI comes forward
                let id = self.agent_ui.tabs[0].id;
                self.close_agent_tab(Front::Term(id), window, cx);
                note(format!(
                    "A01 closed one tab: {} left, front {}",
                    self.agent_ui.tabs.len(),
                    format!("{:?}", self.agent_ui.front)
                ));
                self.close_agent_tab(Front::Ai, window, cx);
                note(format!(
                    "A01 closed LazyCAD AI: tab {}, front {}",
                    self.agent_ui.ai_tab,
                    format!("{:?}", self.agent_ui.front)
                ));
                self.show_ai_tab(cx);
                note(format!(
                    "A02 + menu LazyCAD AI: tab {}, front {}",
                    self.agent_ui.ai_tab,
                    format!("{:?}", self.agent_ui.front)
                ));
            }
            _ => {}
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn titles_and_commands_of_open_tabs() {
        assert_eq!(open_tab_title(&json!({"kind": "ai"})), "LazyCAD AI");
        assert_eq!(open_tab_title(&json!({"kind": "terminal"})), "Terminal");
        assert_eq!(
            open_tab_title(&json!({"kind": "agent", "agent": "claude"})),
            "Claude Code"
        );
        assert_eq!(
            open_tab_title(
                &json!({"kind": "command", "command": "/usr/bin/htop -d 5", "title": ""})
            ),
            "htop"
        );
        assert_eq!(
            open_tab_title(&json!({"kind": "command", "command": "  ", "title": " "})),
            "Command"
        );
        assert_eq!(
            open_tab_title(&json!({"kind": "command", "command": "x", "title": "Mine"})),
            "Mine"
        );
        assert_eq!(
            open_tab_command(&json!({"kind": "agent", "agent": "codex"})).as_deref(),
            Some("codex")
        );
        assert_eq!(
            open_tab_command(&json!({"kind": "command", "command": " ls "})).as_deref(),
            Some("ls")
        );
        assert_eq!(open_tab_command(&json!({"kind": "terminal"})), None);
    }

    #[test]
    fn insert_goes_where_electron_sends_it() {
        use InsertRoute::*;
        assert_eq!(route_insert(Front::Ai, true, Some(3)), Chat);
        assert_eq!(route_insert(Front::Term(3), true, Some(3)), Terminal(3));
        assert_eq!(
            route_insert(Front::Term(3), true, None),
            Chat,
            "all terminals ended: LazyCAD AI"
        );
        assert_eq!(route_insert(Front::Term(3), false, None), ClipboardOnly);
        assert_eq!(
            route_insert(Front::Ai, false, Some(2)),
            Terminal(2),
            "no AI tab: the terminal"
        );
    }
}
