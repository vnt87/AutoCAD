//! The window: recent models and the file tree on the left, the editor in the middle, the viewer on the right, the
//! version history and a status line at the bottom.

use crate::terminal::TerminalSession;
use crate::{platform, viewer};
use gpui::{
    AnyElement, App, ClickEvent, Context, Entity, FocusHandle, IntoElement, KeyDownEvent,
    ParentElement, Render, SharedString, Styled, Window, div, prelude::*, px,
};
use gpui_component::{
    ActiveTheme as _, Disableable as _, Sizable as _,
    button::{Button, ButtonVariants as _},
    input::{Input, InputEvent, InputState},
    text::TextView,
};
mod agent;
mod analysis_panel;
mod anim_panel;
mod aisettings;
mod components_panel;
mod composer;
mod drawings_view;
mod external_bridge;
mod import;
mod panels;
mod params_panel;
mod settings_pages;
mod shell;
mod skills_panel;
mod viewer_ext;

use soma_core::chat::{ChatItem, ChatLog};
use soma_core::files::{FileNode, list_files, write_project_text};
use soma_core::git::{Commit, GitRepo};
use soma_core::openlock::{OPEN_ELSEWHERE, OpenLock};
use soma_core::paths::AppDirs;
use soma_core::projects::{self, OpenPlan, SaveCheck};
use soma_core::somaai::{PiClient, PiParts, pi_args, pi_process_env, prepare_ai_dir, units_prompt};
use soma_core::workspace::{InitialSkills, ProjectListEntry, Workspace};
use std::collections::HashSet;
use std::path::PathBuf;
use std::sync::Arc;

gpui::actions!(
    soma,
    [
        SaveFile,
        SaveModel,
        SaveModelAs,
        OpenFile,
        OpenFolder,
        NewModel,
        ToggleSettings,
        ExportZip,
        ExportStep,
        BuildModel,
        ShowHelp,
        StartTour,
        ShowSkills,
        Quit
    ]
);

/// A model opened at start while the port is developed; empty means the start page. `SOMA_DEFAULT_MODEL=<path>` sets one for a run.
const DEFAULT_MODEL: &str = "";

/// The version of SOMA this port follows (the Electron app's version number).
const SOMA_VERSION: &str = "1.1.0";

/// Questions the shell asks before it replaces or loads anything.
enum Decision {
    /// Replace a model file that was saved elsewhere, or cannot be read.
    ReplaceFile {
        id: String,
        zip: PathBuf,
        message: String,
        detail: String,
    },
    /// The working folder and the model file differ.
    OpenDiffers {
        id: String,
        zip: PathBuf,
        why: String,
        info_head: Option<String>,
    },
    /// The file is a copy of a folder the person opened: SOMA never replaces a folder with a file.
    FolderCopy { id: String, folder: PathBuf },
    /// Components changed in this model would be replaced by their originals.
    UpdateChanged { names: Vec<String> },
    /// A component of this name exists: insert a second instance under another name?
    InsertSecond {
        file: PathBuf,
        copy: bool,
        name: String,
    },
    /// Make a linked component an independent copy.
    Unlink { name: String },
}

struct OpenModel {
    id: String,
    name: String,
    dir: PathBuf,
    expanded: HashSet<String>,
    tree: Vec<FileNode>,
    file: Option<String>,
    /// The text of the file as the editor last read or wrote it (conflict detection).
    base: Option<String>,
    versions: Vec<Commit>,
}

pub struct SomaApp {
    ws: Workspace,
    projects: Vec<ProjectListEntry>,
    model: Option<OpenModel>,
    editor: Entity<InputState>,
    viewer: Option<viewer::Viewer>,
    /// Markdown files show rendered; "Edit" switches to the text.
    preview: bool,
    terminal: Option<TerminalSession>,
    terminal_focus: FocusHandle,
    status: SharedString,
    selftest_log: Option<PathBuf>,
    /// Parts of the loaded model and whether each is shown.
    parts: Vec<(String, bool)>,
    building: bool,
    chat: ChatLog,
    chat_input: Entity<InputState>,
    /// The models of the saved sign-ins while the model menu is open.
    models: Option<Vec<(String, String, String)>>,
    /// Earlier conversations of the open model while their list is open.
    sessions: Option<Vec<soma_core::somaai::SessionInfo>>,
    key_input: Entity<InputState>,
    key_provider: usize,
    /// A question the person has to answer before something is replaced (nothing is replaced unasked).
    decision: Option<Decision>,
    settings_open: bool,
    page: Option<panels::Page>,
    jobs: panels::Jobs,
    /// In a narrow window one area at a time: 0 files, 1 editor, 2 viewer and chat.
    compact_tab: usize,
    /// The guided tour: the step it is at, none when it is not running.
    tour: Option<usize>,
    help_section: usize,
    root_focus: FocusHandle,
    ai: Option<Arc<PiClient>>,
    ai_starting: bool,
    /// The side panel next to the rail, the code column, the agent column and an open top-bar menu (shell.rs).
    side: Option<shell::Side>,
    code_open: bool,
    code_view: shell::CodeView,
    agent_open: bool,
    /// Text from the viewer for the chat input; applied in `render`, which has the window.
    pending_insert: Option<String>,
    /// Build pill: automatic builds on source changes, how long the last build took, whether it failed.
    auto_build: bool,
    last_build_secs: Option<f32>,
    build_failed: bool,
    /// Newest build input already built (or seen at open) and the one a change is waiting on (debounce).
    watch_seen: f64,
    watch_pending: f64,
    watch_ticks: u32,
    /// A message shows in the top bar for a few seconds, then the save state comes back.
    status_at: std::time::Instant,
    status_shown: bool,
    menu: Option<shell::TopMenu>,
    /// The Parameters panel's own state (params_panel.rs).
    params: params_panel::ParamsUi,
    /// Import, export and the Drawings, Skills and Components panels (import.rs and its siblings).
    files: import::FilesUi,
    /// The Analysis panel's and the animation player's own state (analysis_panel.rs, anim_panel.rs).
    ana: analysis_panel::AnaUi,
    anim_ui: anim_panel::AnimUi,
    /// The chat composer's pictures and effort (composer.rs) and the Settings window's state (settings_pages.rs).
    composer: composer::ComposerUi,
    settings_ui: settings_pages::SettingsUi,
}

impl SomaApp {
    pub fn new(window: &mut Window, cx: &mut Context<Self>) -> Self {
        let ws = Workspace::new(AppDirs::new(platform::user_data_dir()), SOMA_VERSION);
        ws.sweep_discarded();
        let editor = cx.new(|cx| {
            InputState::new(window, cx)
                .code_editor("python")
                .line_number(true)
        });
        let viewer = viewer::Viewer::new(window, cx);
        let key_input = cx.new(|cx| {
            InputState::new(window, cx)
                .masked(true)
                .placeholder("Paste an API key")
        });
        let chat_input = cx.new(|cx| InputState::new(window, cx).placeholder("Ask SOMA AI ..."));
        cx.subscribe_in(
            &chat_input,
            window,
            |this, _, ev: &InputEvent, window, cx| {
                if matches!(ev, InputEvent::PressEnter { .. }) {
                    this.send_chat(window, cx);
                }
            },
        )
        .detach();
        let mut app = Self {
            projects: Vec::new(),
            model: None,
            editor,
            viewer,
            preview: false,
            terminal: None,
            terminal_focus: cx.focus_handle(),
            status: "Ready".into(),
            selftest_log: None,
            building: false,
            chat: ChatLog::default(),
            chat_input,
            models: None,
            sessions: None,
            key_input,
            key_provider: 0,
            decision: None,
            settings_open: false,
            page: None,
            jobs: panels::Jobs::default(),
            compact_tab: 1,
            tour: None,
            help_section: 0,
            root_focus: cx.focus_handle(),
            ai: None,
            ai_starting: false,
            side: Some(shell::Side::Files),
            code_open: false,
            code_view: shell::CodeView::Code,
            agent_open: true,
            pending_insert: None,
            auto_build: true,
            last_build_secs: None,
            build_failed: false,
            watch_seen: 0.0,
            watch_pending: 0.0,
            watch_ticks: 0,
            status_at: std::time::Instant::now(),
            status_shown: false,
            menu: None,
            params: Default::default(),
            files: Default::default(),
            ana: Default::default(),
            anim_ui: Default::default(),
            composer: Default::default(),
            settings_ui: Default::default(),
            parts: Vec::new(),
            ws,
        };
        app.projects = app.ws.list_projects();
        window.focus(&app.root_focus);
        // A model file given on the command line (double click or "open with"): open it like "Open file ..."
        if let Some(file) = std::env::args_os()
            .skip(1)
            .map(PathBuf::from)
            .find(|p| projects::is_model_file(&p.to_string_lossy()))
        {
            app.open_model_file(&file, window, cx);
        } else if std::env::var_os("SOMA_SELFTEST").is_none() {
            // Development default: open this model at start instead of showing the start page (`SOMA_DEFAULT_MODEL`
            // overrides the path, an empty value turns it off). Nothing is written to the file unless it is saved.
            let path = std::env::var_os("SOMA_DEFAULT_MODEL")
                .map(PathBuf::from)
                .unwrap_or_else(|| PathBuf::from(DEFAULT_MODEL));
            if !path.as_os_str().is_empty() && path.is_file() {
                app.open_model_file(&path, window, cx);
            }
        }
        // The viewer's answers arrive from another thread: look at them ten times a second
        cx.spawn(async move |this, cx| {
            loop {
                cx.background_executor()
                    .timer(std::time::Duration::from_millis(100))
                    .await;
                if this
                    .update(cx, |this, cx| {
                        this.poll_viewer(cx);
                        this.poll_ai(cx);
                        this.poll_sources(cx);
                        this.poll_overlays(cx);
                    })
                    .is_err()
                {
                    break;
                }
            }
        })
        .detach();
        // Self test for development and CI: SOMA_SELFTEST=<log file> creates a model, logs what the viewer reports, quits
        if let Some(log) = std::env::var_os("SOMA_SELFTEST") {
            let log = PathBuf::from(log);
            app.selftest_log = Some(log.clone());
            {
                use std::io::Write as _;
                if let Ok(mut f) = std::fs::OpenOptions::new()
                    .create(true)
                    .append(true)
                    .open(&log)
                {
                    let _ = writeln!(f, "resources: {}", platform::resources_dir().display());
                }
            }
            app.new_model(window, cx);
            cx.spawn(async move |_, cx| {
                cx.background_executor()
                    .timer(std::time::Duration::from_secs(
                        std::env::var("SOMA_SELFTEST_SECS")
                            .ok()
                            .and_then(|s| s.parse().ok())
                            .unwrap_or(8),
                    ))
                    .await;
                let _ = cx.update(|cx| cx.quit());
            })
            .detach();
        }
        app
    }

    /// Handles what the viewer reported (ready, loaded, picked, errors).
    fn poll_viewer(&mut self, cx: &mut Context<Self>) {
        self.viewer_ext_tick(cx);
        self.selftest_files(cx);
        if self.model.is_some() && self.code_open && self.code_view == shell::CodeView::Drawings {
            self.drawings_sync(cx);
        }
        let Some(v) = &self.viewer else { return };
        for ev in v.drain() {
            if let Some(log) = &self.selftest_log {
                use std::io::Write as _;
                if let Ok(mut f) = std::fs::OpenOptions::new()
                    .create(true)
                    .append(true)
                    .open(log)
                {
                    let _ = writeln!(f, "{ev:?}");
                }
            }
            match ev {
                viewer::ViewerEvent::Ready => {
                    let s = soma_core::settings::read_settings(&self.ws.dirs).settings;
                    let nav = soma_core::shared::nav_preset(
                        s["viewer"]["navigation"]
                            .as_str()
                            .unwrap_or("soma")
                            .to_string(),
                    )
                    .unwrap_or_default();
                    v.send(
                        cx,
                        &viewer::ViewerMessage::Navigation {
                            bindings: nav["bindings"].clone(),
                            invert_zoom: s["viewer"]["invertZoom"].as_bool().unwrap_or(false),
                        },
                    );
                    let mut d = s["viewer"].clone();
                    d["axes"] = s["viewer"]["axes"].clone();
                    v.send(cx, &viewer::ViewerMessage::Display(d));
                    if let Some(m) = &self.model {
                        v.open_model(cx, &m.dir);
                    }
                }
                viewer::ViewerEvent::Loaded { parts, size } => {
                    if let Some(m) = &self.model {
                        let name = m.name.clone();
                        v.send(cx, &viewer::ViewerMessage::Title(name));
                    }
                    self.status = format!(
                        "Viewer: {} part(s), {:.1} x {:.1} x {:.1} mm",
                        parts.len(),
                        size[0],
                        size[1],
                        size[2]
                    )
                    .into();
                    self.parts = parts.into_iter().map(|p| (p, true)).collect();
                    // Development self test: exercise the tools and ask for the viewer's state
                    if self.selftest_log.is_some() {
                        if let Some(first) = self.parts.first().map(|p| p.0.clone()) {
                            v.send(
                                cx,
                                &viewer::ViewerMessage::Visibility {
                                    name: first,
                                    visible: false,
                                },
                            );
                        }
                        v.send(
                            cx,
                            &viewer::ViewerMessage::Section {
                                enabled: true,
                                axis: "z".into(),
                                offset: 0.5,
                                flip: false,
                            },
                        );
                        v.send(cx, &viewer::ViewerMessage::Explode(0.5));
                        v.send(cx, &viewer::ViewerMessage::Stats);
                        v.send(cx, &viewer::ViewerMessage::MarkupDemo);
                    }
                    cx.notify();
                }
                viewer::ViewerEvent::Stats(_) => {}
                viewer::ViewerEvent::MarkupPng(png) => {
                    let Some(m) = &self.model else { continue };
                    let r = soma_core::files::save_feedback_image(
                        &m.dir,
                        &png,
                        soma_core::fsutil::now_parts_utc(),
                    );
                    self.status = match (r.path, r.error) {
                        (Some(p), _) => format!(
                            "Markup saved as {p}. Give it to your agent from the file tree."
                        ),
                        (_, e) => e.unwrap_or_else(|| "The markup could not be saved.".into()),
                    }
                    .into();
                    if let Some(m) = &mut self.model {
                        m.tree = list_files(&m.dir);
                    }
                    cx.notify();
                }
                viewer::ViewerEvent::Pick(Some(name)) => {
                    self.status = format!("Selected: {name}").into();
                    cx.notify();
                }
                viewer::ViewerEvent::Pick(None) => {}
                // "Send order to agent" of the explode card: put the text into the chat input
                viewer::ViewerEvent::Insert(text) => {
                    self.pending_insert = Some(text);
                    self.agent_open = true;
                    cx.notify();
                }
                // requests of the viewer's cards (measuring, code, banners): handled by viewer_ext.rs on the next tick
                viewer::ViewerEvent::Ext(msg) => viewer_ext::queue(msg),
                viewer::ViewerEvent::Overlay(v) => analysis_panel::queue(v),
                viewer::ViewerEvent::Error(e) => {
                    self.status = format!("Viewer: {e}").into();
                    cx.notify();
                }
            }
        }
    }

    /// Runs `soma build` for the open model in the background, then shows the result in the viewer.
    fn build(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        if self.building {
            return;
        }
        let (dir, id) = (m.dir.clone(), m.id.clone());
        // what this build sees of the sources: a change during the run is newer and builds again
        let seen_at_start = soma_core::build::newest_build_input(&dir);
        self.building = true;
        self.say("Building...", cx);
        let minutes =
            soma_core::settings::read_settings(&self.ws.dirs).settings["build"]["timeLimit"]
                .as_u64()
                .unwrap_or(10);
        cx.spawn(async move |this, cx| {
            let started = std::time::Instant::now();
            let run_dir = dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    // The project environment first (E67): bring it up to date and install what requirements.txt names
                    let warm =
                        soma_core::paths::AppDirs::new(crate::platform::user_data_dir()).warm();
                    if !soma_core::packages::env_is_current(&run_dir, &python) {
                        if let Some(e) = soma_core::packages::ensure_env(&run_dir, &python, &warm) {
                            eprintln!("[soma] {e}");
                        }
                    }
                    if let Some(e) = soma_core::packages::install_missing(&run_dir) {
                        eprintln!("[soma] {e}");
                    }
                    soma_core::build::run_soma(
                        &python,
                        &["build", "--project", &run_dir.to_string_lossy()],
                        &run_dir,
                        std::time::Duration::from_secs(minutes * 60),
                    )
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.building = false;
                let secs = started.elapsed().as_secs_f32();
                let ok = r.ok && soma_core::build::valid_build(&dir).is_some();
                this.build_failed = !ok;
                this.watch_seen = seen_at_start;
                if ok {
                    this.last_build_secs = Some(secs);
                }
                if ok {
                    // a preview or a file in the viewer stays until the person goes back (viewer_ext.rs)
                    if !this.viewer_shows_other() {
                        if let Some(v) = &this.viewer {
                            v.open_model(cx, &dir);
                        }
                    }
                    this.say(format!("Built in {secs:.1} s"), cx);
                } else {
                    let why = r
                        .err
                        .lines()
                        .rev()
                        .find(|l| !l.trim().is_empty())
                        .unwrap_or("no details")
                        .to_string();
                    this.say(format!("The build failed ({secs:.1} s): {why}"), cx);
                }
                let _ = &id;
                this.viewer_build_state(cx);
            });
        })
        .detach();
    }

    /// Once a second: a source file changed (the agent or the person) and auto build is on, build after it settled.
    /// Also lets a message in the top bar expire.
    fn poll_sources(&mut self, cx: &mut Context<Self>) {
        self.params_tick(cx);
        self.settings_tick(cx);
        self.composer_tick(cx);
        if self.status_shown && self.status_at.elapsed() > std::time::Duration::from_secs(6) {
            self.status_shown = false;
            cx.notify();
        }
        self.watch_ticks = self.watch_ticks.wrapping_add(1);
        if self.watch_ticks % 10 != 0 || !self.auto_build || self.building {
            return;
        }
        let Some(m) = &self.model else { return };
        let newest = soma_core::build::newest_build_input(&m.dir);
        if newest <= self.watch_seen {
            self.watch_pending = 0.0;
        } else if newest == self.watch_pending {
            self.watch_pending = 0.0;
            self.build(cx);
        } else {
            // changed since the last look: wait one more second, an agent often writes several files
            self.watch_pending = newest;
        }
    }

    /// Forgets the agent process, its conversation and open menus (the process stops when its last handle goes).
    fn drop_agent(&mut self) {
        self.ai = None;
        self.ai_starting = false;
        self.chat = ChatLog::default();
        self.sessions = None;
        self.models = None;
    }

    /// Opening a model brings back its last conversation, as the Electron app does. Quiet when SOMA AI cannot start here.
    fn resume_last_chat(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        if self.ai.is_some() || self.ai_launch(&dir).is_err() {
            return;
        }
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let newest = soma_core::somaai::list_sessions(&ai_dir, &dir)
            .into_iter()
            .max_by(|a, b| a.modified.total_cmp(&b.modified));
        if let Some(s) = newest {
            self.pick_session(s.path, cx);
        }
    }

    fn view(&mut self, msg: viewer::ViewerMessage, cx: &mut Context<Self>) {
        if let Some(v) = &self.viewer {
            v.send(cx, &msg);
        }
    }

    /// How SOMA AI starts for the open model, or why it cannot. pi and its permission extension come from the
    /// installation: `SOMA_PI` (default `pi` on the PATH) and `SOMA_PI_GUARD`. SOMA AI never starts without the guard.
    fn ai_launch(
        &self,
        dir: &std::path::Path,
    ) -> Result<(PathBuf, Vec<String>, Vec<(String, String)>, PathBuf), String> {
        let program = std::env::var_os("SOMA_PI")
            .map(PathBuf::from)
            .unwrap_or_else(|| PathBuf::from("pi"));
        let guard = std::env::var_os("SOMA_PI_GUARD")
            .map(PathBuf::from)
            .filter(|p| p.exists());
        let res = platform::ai_resources_dir();
        let (own, prompt) = (res.join("soma.ts"), res.join("system.md"));
        let settings = soma_core::settings::read_settings(&self.ws.dirs).settings;
        let units = settings["viewer"]["units"].as_str().and_then(units_prompt);
        let args = pi_args(&PiParts {
            guard: guard.as_deref(),
            own_extension: own.exists().then_some(own.as_path()),
            search_extension: None,
            system_prompt: prompt.exists().then_some(prompt.as_path()),
            units,
            continue_last: true,
        })?;
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        prepare_ai_dir(&ai_dir)
            .map_err(|e| format!("SOMA AI could not write its settings: {e}"))?;
        let mut env = pi_process_env(&ai_dir);
        env.push(("PI_OFFLINE".into(), "1".into()));
        env.push(("SOMA_VERSION".into(), SOMA_VERSION.into()));
        env.push((
            "SOMA_WEB_ASK".into(),
            if settings["ai"]["askWeb"].as_bool().unwrap_or(true) {
                "1"
            } else {
                "0"
            }
            .into(),
        ));
        let _ = dir;
        Ok((program, args, env, ai_dir))
    }

    /// Sends the text of the chat field to SOMA AI. pi starts on the first message and runs until the model is left.
    fn send_chat(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let text = self.chat_input.read(cx).value().trim().to_string();
        if text.is_empty() && self.composer.images.is_empty() {
            return;
        }
        self.chat_input
            .update(cx, |s, cx| s.set_value("", window, cx));
        let Some(m) = &self.model else {
            self.chat.items.push(ChatItem::Notice(
                "Open a model first: SOMA AI works in the folder of a model.".into(),
            ));
            return cx.notify();
        };
        // pictures travel with this message only (base64 inside the prompt command, never as paths)
        let images = std::mem::take(&mut self.composer.images);
        let shown = match (text.is_empty(), images.len()) {
            (_, 0) => text.clone(),
            (true, n) => format!("({n} picture{})", if n == 1 { "" } else { "s" }),
            (false, n) => format!("{text} ({n} picture{})", if n == 1 { "" } else { "s" }),
        };
        self.chat.push_user(&shown);
        let dir = m.dir.clone();
        let existing = self.ai.clone();
        if existing.is_none() && self.ai_starting {
            self.chat.items.push(ChatItem::Notice(
                "SOMA AI is still starting. Send the message again in a moment.".into(),
            ));
            return cx.notify();
        }
        let launch = if existing.is_none() {
            Some(self.ai_launch(&dir))
        } else {
            None
        };
        if let Some(Err(e)) = &launch {
            self.chat.items.push(ChatItem::Notice(e.clone()));
            return cx.notify();
        }
        self.ai_starting = existing.is_none();
        cx.notify();
        cx.spawn(async move |this, cx| {
            let msg = text.clone();
            let outcome = cx
                .background_executor()
                .spawn(async move {
                    let client = match (existing, launch) {
                        (Some(c), _) => c,
                        (None, Some(Ok((program, args, env, _)))) => {
                            Arc::new(PiClient::start(&program, &args, &dir, &env)?)
                        }
                        _ => return Err("SOMA AI is not available.".to_string()),
                    };
                    let cmd = soma_core::somaai_ext::prompt_command(&msg, &images)?;
                    let r = client.command(&cmd);
                    if r.ok {
                        Ok(client)
                    } else {
                        Err(r
                            .error
                            .unwrap_or_else(|| "SOMA AI refused the message.".into()))
                    }
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.ai_starting = false;
                match outcome {
                    Ok(client) => this.ai = Some(client),
                    Err(e) => this.chat.items.push(ChatItem::Notice(e)),
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// The records pi sent since the last look.
    fn poll_ai(&mut self, cx: &mut Context<Self>) {
        let Some(ai) = self.ai.clone() else { return };
        let records = ai.try_events();
        if records.is_empty() {
            return;
        }
        for r in &records {
            self.chat.apply(r);
        }
        // Free-text questions cannot be shown here yet: the agent decides itself
        for id in std::mem::take(&mut self.chat.auto_cancel) {
            ai.respond(&serde_json::json!({"id": id, "cancelled": true}));
        }
        cx.notify();
    }

    /// The person pressed a button of a question: the answer goes to pi, the question leaves the chat.
    fn answer_question(&mut self, id: &str, method: &str, label: &str, cx: &mut Context<Self>) {
        let Some(ai) = self.ai.clone() else { return };
        let res = if method == "confirm" {
            serde_json::json!({"id": id, "confirmed": label == "Yes"})
        } else {
            serde_json::json!({"id": id, "value": label})
        };
        ai.respond(&res);
        self.chat
            .items
            .retain(|i| !matches!(i, ChatItem::Question { id: q, .. } if q == id));
        cx.notify();
    }

    /// "Earlier conversations": the list comes from the files pi keeps for this model folder, read here.
    fn open_sessions(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let (ai_dir, dir) = (self.ws.dirs.user_data.join("somaai"), m.dir.clone());
        self.models = None;
        self.sessions = Some(soma_core::somaai::list_sessions(&ai_dir, &dir));
        cx.notify();
    }

    /// Back to an earlier conversation: pi switches, the chat shows its messages.
    fn pick_session(&mut self, path: std::path::PathBuf, cx: &mut Context<Self>) {
        self.sessions = None;
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let existing = self.ai.clone();
        let launch = if existing.is_none() {
            Some(self.ai_launch(&dir))
        } else {
            None
        };
        if let Some(Err(e)) = &launch {
            self.chat.items.push(ChatItem::Notice(e.clone()));
            return cx.notify();
        }
        self.ai_starting = existing.is_none();
        cx.notify();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    let client = match (existing, launch) {
                        (Some(c), _) => c,
                        (None, Some(Ok((program, args, env, _)))) => {
                            Arc::new(PiClient::start(&program, &args, &dir, &env)?)
                        }
                        _ => return Err("SOMA AI is not available.".to_string()),
                    };
                    client.switch_session(&path)?;
                    let messages = client.messages()?;
                    Ok((client, messages))
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.ai_starting = false;
                match r {
                    Ok((client, messages)) => {
                        this.ai = Some(client);
                        this.chat.load_messages(&messages);
                    }
                    Err(e) => this.chat.items.push(ChatItem::Notice(e)),
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// The model menu: asks pi which models the saved sign-ins offer and shows them in the chat.
    fn open_model_menu(&mut self, cx: &mut Context<Self>) {
        let Some(ai) = self.ai.clone() else {
            self.chat.items.push(ChatItem::Notice(
                "Send a message first: SOMA AI starts with it, then the models can be listed."
                    .into(),
            ));
            return cx.notify();
        };
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { ai.models() })
                .await;
            let _ = this.update(cx, |this, cx| {
                match r {
                    Ok(list) => this.models = Some(list),
                    Err(e) => this.chat.items.push(ChatItem::Notice(e)),
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// A model was chosen: for this conversation, and for new ones like in the settings.
    fn pick_model(&mut self, provider: &str, id: &str, cx: &mut Context<Self>) {
        self.models = None;
        let Some(ai) = self.ai.clone() else { return };
        let (p, i) = (provider.to_string(), id.to_string());
        let dir = self.ws.dirs.user_data.join("somaai");
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    ai.use_model(&p, &i)?;
                    soma_core::aiauth::set_default_model(&dir, &p, &i).map_err(|e| format!("The model is used in this conversation, but not saved for new ones: {e}"))?;
                    Ok::<String, String>(format!("Model: {p}/{i}"))
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.chat.items.push(ChatItem::Notice(r.unwrap_or_else(|e| e)));
                cx.notify();
            });
        })
        .detach();
    }

    fn lock(&self) -> OpenLock {
        OpenLock::new(self.ws.dirs.open_models(), std::process::id())
    }

    /// "Open file ...": a `.soma` or `.zip` model file.
    fn open_file_dialog(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: false,
            multiple: false,
            prompt: Some("Open".into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                if let Some(p) = paths.into_iter().next() {
                    let _ =
                        this.update_in(cx, |this, window, cx| this.open_model_file(&p, window, cx));
                }
            }
        })
        .detach();
    }

    /// Looks at a model file; unpacks it, opens it, or asks.
    fn open_model_file(
        &mut self,
        zip: &std::path::Path,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        match projects::plan_open(&self.ws, &self.lock(), zip) {
            Err(e) => self.say(e, cx),
            Ok(OpenPlan::OpenElsewhere) => self.say(OPEN_ELSEWHERE, cx),
            Ok(OpenPlan::Opened { id }) | Ok(OpenPlan::Identical { id }) => {
                self.open_model(&id, window, cx)
            }
            Ok(OpenPlan::FolderCopy { id, folder }) => {
                self.decision = Some(Decision::FolderCopy { id, folder });
                cx.notify();
            }
            Ok(OpenPlan::Differs { id, why, info_head }) => {
                self.decision = Some(Decision::OpenDiffers {
                    id,
                    zip: zip.to_path_buf(),
                    why,
                    info_head,
                });
                cx.notify();
            }
        }
    }

    /// "Open folder ...": a folder of the person becomes the model. The app never moves or deletes it.
    fn open_folder_dialog(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: false,
            directories: true,
            multiple: false,
            prompt: Some("Open folder".into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                if let Some(p) = paths.into_iter().next() {
                    let _ = this.update_in(cx, |this, window, cx| this.open_folder(&p, window, cx));
                }
            }
        })
        .detach();
    }

    fn open_folder(&mut self, dir: &std::path::Path, window: &mut Window, cx: &mut Context<Self>) {
        let id = match self.ws.folder_id(dir) {
            Some(id) => id,
            None => {
                let id = uuid::Uuid::new_v4().to_string();
                if let Err(e) = self.ws.register_folder(&id, dir) {
                    return self.say(format!("The folder could not be registered: {e}"), cx);
                }
                // The app writes only its own part: `.soma/project.json` (the section in AGENTS.md is not written yet)
                let file = dir.join(".soma/project.json");
                if !file.exists() {
                    let name = dir
                        .file_name()
                        .map_or_else(|| "Folder".into(), |n| n.to_string_lossy().into_owned());
                    let pj = serde_json::json!({"id": id, "name": name, "api_version": 1, "app_version": SOMA_VERSION,
                        "entry": "model.py", "main_output": "output/model.step", "created": soma_core::fsutil::iso_now()});
                    let _ = soma_core::fsutil::write_atomic(
                        &file,
                        &serde_json::to_string_pretty(&pj).unwrap_or_default(),
                    );
                }
                id
            }
        };
        self.open_model(&id, window, cx);
    }

    /// "Save model": to the file this model came from or went to; the first time (or "Save as") the person picks it.
    fn save_model_clicked(&mut self, save_as: bool, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        if self.ws.is_folder_project(&m.id) {
            return self.say("This model is a folder: its files are saved in place.", cx);
        }
        let known = self
            .ws
            .get_app_state(&m.id)
            .get("zipPath")
            .and_then(|v| v.as_str())
            .map(PathBuf::from);
        match known.filter(|p| {
            !save_as
                && p.parent().is_some_and(|d| d.exists())
                && projects::is_model_file(&p.to_string_lossy())
        }) {
            Some(zip) => self.save_checked(m.id.clone(), zip, cx),
            None => {
                let (id, name) = (
                    m.id.clone(),
                    format!(
                        "{}{}",
                        projects::safe_file_name(&m.name),
                        projects::MODEL_EXT
                    ),
                );
                let start = std::env::var_os("HOME")
                    .map(PathBuf::from)
                    .unwrap_or_default();
                let rx = cx.prompt_for_new_path(&start, Some(&name));
                cx.spawn_in(window, async move |this, cx| {
                    if let Ok(Ok(Some(chosen))) = rx.await {
                        let zip = PathBuf::from(projects::model_path(&chosen.to_string_lossy()));
                        let _ = this.update_in(cx, |this, _, cx| {
                            // The dialog did not see the name with .soma: an existing file is not replaced without asking
                            if zip != chosen && zip.exists() {
                                this.decision = Some(Decision::ReplaceFile {
                                    id: id.clone(),
                                    message: format!(
                                        "{} already exists. Replace it?",
                                        zip.file_name().map_or_else(String::new, |n| n
                                            .to_string_lossy()
                                            .into_owned())
                                    ),
                                    detail: zip.display().to_string(),
                                    zip,
                                });
                                cx.notify();
                            } else {
                                let stem = zip
                                    .file_stem()
                                    .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
                                this.ws.rename_project(&id, &stem);
                                this.save_checked(id.clone(), zip, cx);
                            }
                        });
                    }
                })
                .detach();
            }
        }
    }

    /// Checks the target, then saves or asks.
    fn save_checked(&mut self, id: String, zip: PathBuf, cx: &mut Context<Self>) {
        match projects::check_save_target(&self.ws, &id, &zip) {
            SaveCheck::Clear => self.run_save(id, zip, false, cx),
            SaveCheck::Confirm {
                message, detail, ..
            } => {
                self.decision = Some(Decision::ReplaceFile {
                    id,
                    zip,
                    message,
                    detail,
                });
                cx.notify();
            }
        }
    }

    /// Saves in the background (the snapshot and packing take a while).
    fn run_save(&mut self, id: String, zip: PathBuf, replace: bool, cx: &mut Context<Self>) {
        self.say("Saving ...", cx);
        let dirs = self.ws.dirs.clone();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    let ws = soma_core::workspace::Workspace::new(dirs, SOMA_VERSION);
                    projects::save_model(&ws, &id, &zip, replace).map(|r| (r, zip))
                })
                .await;
            let _ = this.update(cx, |this, cx| match r {
                Ok((r, zip)) => {
                    if let Some(m) = &mut this.model {
                        m.versions = GitRepo::new(&m.dir).log(100);
                    }
                    let mut text = format!(
                        "Saved {} ({} files, {:.1} MB)",
                        zip.display(),
                        r.files,
                        r.bytes as f64 / 1e6
                    );
                    for w in r.warnings {
                        text.push_str(&format!(". {w}"));
                    }
                    this.say(text, cx);
                }
                Err(e) => this.say(e, cx),
            });
        })
        .detach();
    }

    /// The buttons of the open question, if there is one.
    fn decision_bar(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let d = self.decision.as_ref()?;
        let (text, buttons): (String, Vec<(&'static str, u8)>) = match d {
            Decision::ReplaceFile {
                message, detail, ..
            } => (
                format!("{message} {detail}"),
                vec![("Replace", 0), ("Save as ...", 1), ("Cancel", 9)],
            ),
            Decision::OpenDiffers { why, .. } => (
                format!(
                    "Working folder and file differ. {why} Keep current work: the model opens as it is. Load file: the working folder is backed up, nothing is deleted."
                ),
                vec![("Keep current work", 0), ("Load file", 1), ("Cancel", 9)],
            ),
            Decision::UpdateChanged { names } => (
                format!(
                    "{} changed in this model. The update replaces those changes with the original; the changed copy is kept in .soma/component-backups/.",
                    names
                        .iter()
                        .map(|n| format!("\u{201c}{n}\u{201d}"))
                        .collect::<Vec<_>>()
                        .join(", ")
                ),
                vec![("Update", 0), ("Cancel", 9)],
            ),
            Decision::InsertSecond { name, .. } => (
                format!(
                    "This model has such a component already. Insert it a second time as \u{201c}{name}\u{201d}?"
                ),
                vec![("Insert", 0), ("Cancel", 9)],
            ),
            Decision::Unlink { name } => (
                format!(
                    "Make \u{201c}{name}\u{201d} an independent copy? It stays as it is, but no longer follows the original."
                ),
                vec![("Unlink", 0), ("Cancel", 9)],
            ),
            Decision::FolderCopy { folder, .. } => (
                format!(
                    "This file is a copy of a model you opened as a folder ({}). SOMA does not replace a folder of yours with a file.",
                    folder.display()
                ),
                vec![("Open the folder", 0), ("Cancel", 9)],
            ),
        };
        let mut row = div()
            .flex()
            .gap_2()
            .items_center()
            .flex_wrap()
            .child(div().text_xs().flex_1().child(text));
        for (i, (label, code)) in buttons.into_iter().enumerate() {
            row = row.child(Button::new(("decision", i)).small().label(label).on_click(
                cx.listener(move |this, _: &ClickEvent, window, cx| this.answer(code, window, cx)),
            ));
        }
        Some(
            div()
                .px_2()
                .py_1()
                .border_t_1()
                .border_color(cx.theme().border)
                .bg(cx.theme().accent)
                .child(row)
                .into_any_element(),
        )
    }

    fn answer(&mut self, code: u8, window: &mut Window, cx: &mut Context<Self>) {
        let Some(d) = self.decision.take() else {
            return;
        };
        match (d, code) {
            (_, 9) => self.say("Cancelled. Nothing was changed.", cx),
            (Decision::UpdateChanged { names }, _) => self.run_component_update(names, true, cx),
            (Decision::InsertSecond { file, copy, name }, _) => {
                self.insert_component(file, copy, Some(name), cx)
            }
            (Decision::Unlink { name }, _) => self.unlink_component(&name, cx),
            (Decision::ReplaceFile { id, zip, .. }, 0) => self.run_save(id, zip, true, cx),
            (Decision::ReplaceFile { .. }, _) => self.save_model_clicked(true, window, cx),
            (
                Decision::OpenDiffers {
                    id, zip, info_head, ..
                },
                0,
            ) => {
                projects::keep_current(&self.ws, &id, &zip, info_head.as_deref());
                self.open_model(&id, window, cx);
            }
            (Decision::OpenDiffers { id, zip, .. }, _) => {
                if self.model.as_ref().is_some_and(|m| m.id == id) {
                    self.model = None; // open handles would block the move
                    self.terminal = None;
                }
                match projects::load_file(&self.ws, &id, &zip) {
                    Ok(_) => self.open_model(&id, window, cx),
                    Err(e) => self.say(e, cx),
                }
            }
            (Decision::FolderCopy { id, .. }, _) => self.open_model(&id, window, cx),
        }
    }

    /// The steps of the tour, adapted to what this app has.
    const TOUR: [(&'static str, &'static str); 9] = [
        (
            "Welcome to SOMA",
            "SOMA is a place to design 3D models in CadQuery together with an AI agent. Left: your models and files. Middle: the code. Right: the 3D view and the agent. A model is a folder with code, results and history.",
        ),
        (
            "SOMA AI, your agent",
            "Under the 3D view is SOMA AI. Tell it in your own words what you want, for example \u{201c}Make the lid 5 mm thicker\u{201d}. The first time it needs a sign-in: an API key under Settings > SOMA AI.",
        ),
        (
            "Or your own agent",
            "Already working with Claude Code, Codex or another coding agent? Open a terminal under the editor and start it there. It works on the same folder.",
        ),
        (
            "The model is code",
            "The agent writes the model as CadQuery code in model.py. You do not have to read it, but you can change it here. Save file (Ctrl or Cmd S) keeps your edit and adds a version to the history.",
        ),
        (
            "The 3D view",
            "Rotate with the mouse, zoom with the wheel. The cube at the top right turns the view. Parts lists every part: click one to hide it. Section cuts the model open, Explode pulls it apart.",
        ),
        (
            "Mark up and send",
            "Markup freezes the view so you can draw on it. Send to the agent files the picture under .soma/feedback in the model.",
        ),
        (
            "History",
            "Every change the agent commits and every save adds a version at the bottom. Click one to bring it back as a new version, nothing is lost.",
        ),
        (
            "Save and export",
            "A model is one .soma file, like a CAD file. Save model asks for a place the first time. Export ZIP and Export STEP write copies.",
        ),
        (
            "Help is always here",
            "Help explains every part of the window. The agent knows the guide too, so you can just ask it. You can start this tour again from the Help menu.",
        ),
    ];

    /// "New to SOMA?" on the start page (E94): start the tour or dismiss the card for good.
    fn tutorial_card(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let show =
            soma_core::settings::read_settings(&self.ws.dirs).settings["start"]["tutorialCard"]
                .as_bool()
                .unwrap_or(true);
        if !show {
            return None;
        }
        Some(
            div()
                .flex()
                .flex_col()
                .gap_1()
                .p_2()
                .rounded_md()
                .border_1()
                .border_color(cx.theme().border)
                .child(div().text_sm().child("New to SOMA?"))
                .child(
                    div()
                        .text_xs()
                        .text_color(cx.theme().muted_foreground)
                        .child("A short tour of the window, two minutes."),
                )
                .child(
                    div()
                        .flex()
                        .gap_1()
                        .child(
                            Button::new("tour-start")
                                .small()
                                .primary()
                                .label("Start the tour")
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.tour = Some(0);
                                    cx.notify();
                                })),
                        )
                        .child(
                            Button::new("tour-dismiss")
                                .small()
                                .ghost()
                                .label("Got it")
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.set_setting(
                                        serde_json::json!({"start": {"tutorialCard": false}}),
                                        cx,
                                    );
                                })),
                        ),
                )
                .into_any_element(),
        )
    }

    /// One card of the tour: "Step n of m", title, text, Back, Skip, Next. (No frame around the part of the window yet.)
    fn tour_card(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let i = self.tour?;
        let (title, text) = Self::TOUR[i.min(Self::TOUR.len() - 1)];
        let last = i + 1 >= Self::TOUR.len();
        Some(
            div().flex().flex_col().gap_1().px_3().py_2().border_t_1().border_color(cx.theme().border).bg(cx.theme().accent)
                .child(div().text_xs().text_color(cx.theme().muted_foreground).child(format!("Step {} of {}", i + 1, Self::TOUR.len())))
                .child(div().text_sm().child(title))
                .child(div().text_xs().child(text))
                .child(
                    div().flex().gap_1()
                        .child(Button::new("tour-back").small().ghost().label("Back").when(i == 0, |b| b.disabled(true)).on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.tour = this.tour.map(|i| i.saturating_sub(1));
                            cx.notify();
                        })))
                        .child(Button::new("tour-skip").small().ghost().label("Skip").on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.tour = None;
                            cx.notify();
                        })))
                        .child(Button::new("tour-next").small().primary().label(if last { "Finish" } else { "Next" }).on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.tour = match this.tour {
                                Some(i) if i + 1 < Self::TOUR.len() => Some(i + 1),
                                _ => {
                                    // finished: the start card does not come back
                                    this.set_setting(serde_json::json!({"start": {"tutorialCard": false}}), cx);
                                    None
                                }
                            };
                            cx.notify();
                        }))),
                )
                .into_any_element(),
        )
    }

    fn say(&mut self, text: impl Into<SharedString>, cx: &mut Context<Self>) {
        self.status = text.into();
        self.status_at = std::time::Instant::now();
        self.status_shown = true;
        cx.notify();
    }

    fn new_model(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let result = self.ws.create_project(
            &platform::template_dir(),
            "New model",
            |_, _| Ok(()),
            |dir, id| {
                // Skills for new models (E46) before the first build and the start commit: the first version holds them
                let dirs = soma_core::skills::SkillDirs {
                    bundled: platform::skills_dir(),
                    user: self.ws.dirs.user_skills(),
                };
                let modes = soma_core::skills::apply_default_skills(
                    dir,
                    &dirs,
                    &self.ws.dirs.skill_backups(id),
                    &self.ws.get_skill_defaults(),
                );
                let all: Vec<String> = modes.always.iter().chain(&modes.demand).cloned().collect();
                InitialSkills {
                    stamps: soma_core::skills::copy_stamps(dir, &all),
                    always: modes.always,
                    demand: modes.demand,
                }
            },
            |dir| {
                // The first build, so the first version holds output/model.step. A failed build does not stop creating.
                let python = soma_core::paths::python_exe(None);
                let r = soma_core::build::run_soma(
                    &python,
                    &["build", "--project", &dir.to_string_lossy()],
                    dir,
                    std::time::Duration::from_secs(90),
                );
                if !r.ok {
                    eprintln!(
                        "[soma] The first build did not work: {}",
                        r.err.lines().last().unwrap_or("")
                    );
                }
            },
            |_| {},
        );
        match result {
            Ok((id, _)) => self.open_model(&id, window, cx),
            Err(e) => self.say(format!("Could not create the model: {e}"), cx),
        }
    }

    fn open_model(&mut self, id: &str, window: &mut Window, cx: &mut Context<Self>) {
        let Ok(dir) = self.ws.project_dir(id) else {
            return self.say("Invalid model.", cx);
        };
        if !dir.exists() {
            return self.say("The folder of this model is missing.", cx);
        }
        // SOMA AI works in the folder of the open model: the process of the previous model must not live on
        self.drop_agent();
        let git = GitRepo::new(&dir);
        git.ensure_ignored();
        let (name, problems) = self.ws.inspect_project(id);
        self.ws.set_last_project(id);
        self.model = Some(OpenModel {
            id: id.to_string(),
            name: name.clone(),
            tree: list_files(&dir),
            versions: git.log(100),
            dir,
            expanded: HashSet::new(),
            file: None,
            base: None,
        });
        self.say(
            if problems.is_empty() {
                format!("Opened {name}")
            } else {
                format!("Opened {name}. {}", problems.join(" "))
            },
            cx,
        );
        if let Some(v) = &self.viewer {
            if let Some(m) = &self.model {
                v.open_model(cx, &m.dir);
            }
        }
        self.open_file("model.py", window, cx);
        // A model that was never built here (a freshly opened .soma has no `.soma/model.glb`) would show the viewer's demo
        // cube as if it were the model: build it now.
        if self.model.as_ref().is_some_and(|m| {
            !m.dir.join(".soma/model.glb").exists() || soma_core::build::build_is_stale(&m.dir)
        }) {
            self.build(cx);
        } else if let Some(m) = &self.model {
            self.watch_seen = soma_core::build::newest_build_input(&m.dir);
        }
        self.resume_last_chat(cx);
    }

    fn open_file(&mut self, rel: &str, window: &mut Window, cx: &mut Context<Self>) {
        // STEP, FreeCAD and mesh files are looked at in the viewer, not read as text
        if soma_core::previews::is_viewable_file(rel) {
            return self.view_project_file(rel, cx);
        }
        let Some(m) = &mut self.model else { return };
        match std::fs::read_to_string(m.dir.join(rel)) {
            Ok(text) => {
                m.file = Some(rel.to_string());
                m.base = Some(text.clone());
                self.preview = rel.to_ascii_lowercase().ends_with(".md");
                self.editor
                    .update(cx, |s, cx| s.set_value(text, window, cx));
                cx.notify();
            }
            Err(_) => self.say(format!("{rel} cannot be shown here (not a text file)."), cx),
        }
    }

    fn save(&mut self, cx: &mut Context<Self>) {
        let text = self.editor.read(cx).value().to_string();
        let Some(m) = &mut self.model else { return };
        let Some(rel) = m.file.clone() else { return };
        let backups = self.ws.dirs.edit_backups(&m.id);
        let r = write_project_text(&m.dir, &rel, &text, m.base.as_deref(), false, &backups);
        if r.conflict {
            self.say(
                format!("{rel} changed on disk (an agent?). Nothing was saved."),
                cx,
            );
        } else if let Some(e) = r.error {
            self.say(e, cx);
        } else {
            m.base = Some(text);
            let git = GitRepo::new(&m.dir);
            self.ws.stamp_app_version(&m.id);
            let snap = git.snapshot("Automatic snapshot on save");
            m.versions = git.log(100);
            self.say(
                match snap {
                    Ok(Some(_)) => format!("Saved {rel}"),
                    Ok(None) => format!("Saved {rel} (no change to record)"),
                    Err(e) => format!("Saved {rel}, but the snapshot failed: {e}"),
                },
                cx,
            );
        }
    }

    fn toggle_dir(&mut self, path: &str, cx: &mut Context<Self>) {
        if let Some(m) = &mut self.model {
            if !m.expanded.remove(path) {
                m.expanded.insert(path.to_string());
            }
            cx.notify();
        }
    }

    /// Opens a terminal in the model folder. A redraw runs while it is open (about 30 times a second).
    fn open_terminal(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        // pip in a terminal installs into the project environment (E67)
        let pip_python = soma_core::packages::env_paths(&m.dir)
            .python
            .to_string_lossy()
            .into_owned();
        let env = [
            ("PYTHONUTF8", "1"),
            ("PYTHONDONTWRITEBYTECODE", "1"),
            ("PIP_PYTHON", pip_python.as_str()),
        ];
        match TerminalSession::start(&m.dir, &env) {
            Ok(t) => {
                self.terminal = Some(t);
                window.focus(&self.terminal_focus);
                cx.spawn(async move |this, cx| {
                    loop {
                        cx.background_executor()
                            .timer(std::time::Duration::from_millis(33))
                            .await;
                        if this
                            .update(cx, |this, cx| {
                                if this.terminal.is_some() {
                                    cx.notify()
                                }
                            })
                            .is_err()
                        {
                            break;
                        }
                    }
                })
                .detach();
                cx.notify();
            }
            Err(e) => self.say(format!("The terminal could not start: {e}"), cx),
        }
    }

    fn close_model(&mut self, cx: &mut Context<Self>) {
        self.terminal = None;
        self.model = None;
        self.drop_agent();
        self.projects = self.ws.list_projects();
        self.say("Ready", cx);
    }

    fn rows(
        nodes: &[FileNode],
        expanded: &HashSet<String>,
        depth: usize,
        out: &mut Vec<(usize, FileNode)>,
    ) {
        for n in nodes {
            out.push((depth, n.clone()));
            if n.dir && expanded.contains(&n.path) {
                Self::rows(&n.children, expanded, depth + 1, out);
            }
        }
    }

    fn center_panel(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        let Some(m) = &self.model else {
            return div()
                .flex()
                .size_full()
                .items_center()
                .justify_center()
                .text_color(cx.theme().muted_foreground)
                .child("Open a model or create a new one.")
                .into_any_element();
        };
        div()
            .flex()
            .flex_col()
            .size_full()
            .child(
                div()
                    .flex()
                    .items_center()
                    .justify_between()
                    .px_2()
                    .py_1()
                    .child(
                        div()
                            .text_sm()
                            .child(m.file.clone().unwrap_or_else(|| "No file open".into())),
                    )
                    .child(
                        div()
                            .flex()
                            .gap_1()
                            .when(
                                m.file
                                    .as_deref()
                                    .is_some_and(|f| f.to_ascii_lowercase().ends_with(".md")),
                                |d| {
                                    d.child(
                                        Button::new("preview")
                                            .ghost()
                                            .small()
                                            .label(if self.preview { "Edit" } else { "Preview" })
                                            .on_click(cx.listener(
                                                |this, _: &ClickEvent, _, cx| {
                                                    this.preview = !this.preview;
                                                    cx.notify();
                                                },
                                            )),
                                    )
                                },
                            )
                            .child(
                                Button::new("export-zip")
                                    .ghost()
                                    .small()
                                    .label("Export ZIP")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.export_clicked(true, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("export-step")
                                    .ghost()
                                    .small()
                                    .label("Export STEP")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.export_clicked(false, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("savemodel")
                                    .small()
                                    .label("Save model")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.save_model_clicked(false, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("saveas")
                                    .ghost()
                                    .small()
                                    .label("Save as ...")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.save_model_clicked(true, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("build")
                                    .small()
                                    .label(if self.building {
                                        "Building..."
                                    } else {
                                        "Build"
                                    })
                                    .on_click(
                                        cx.listener(|this, _: &ClickEvent, _, cx| this.build(cx)),
                                    ),
                            )
                            .child(
                                Button::new("save")
                                    .primary()
                                    .small()
                                    .label("Save")
                                    .on_click(
                                        cx.listener(|this, _: &ClickEvent, _, cx| this.save(cx)),
                                    ),
                            ),
                    ),
            )
            .child(if self.preview {
                let text = self.editor.read(cx).value();
                div()
                    .id("preview")
                    .flex_1()
                    .p_3()
                    .overflow_y_scroll()
                    .child(TextView::markdown("markdown-preview", text, window, cx))
            } else {
                div()
                    .id("editor")
                    .flex_1()
                    .child(Input::new(&self.editor).h_full())
            })
            .child(match &self.terminal {
                Some(t) => div()
                    .id("terminal")
                    .track_focus(&self.terminal_focus)
                    .on_key_down(cx.listener(|this, ev: &KeyDownEvent, _, cx| {
                        if let (Some(t), Some(bytes)) =
                            (&this.terminal, TerminalSession::key_bytes(&ev.keystroke))
                        {
                            t.send(&bytes);
                            cx.notify();
                        }
                    }))
                    .child(t.render(if cfg!(target_os = "macos") {
                        "Menlo"
                    } else if cfg!(windows) {
                        "Consolas"
                    } else {
                        "DejaVu Sans Mono"
                    }))
                    .into_any_element(),
                None => div()
                    .px_2()
                    .py_1()
                    .child(
                        Button::new("terminal")
                            .ghost()
                            .small()
                            .label("Open terminal")
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.open_terminal(window, cx)
                            })),
                    )
                    .into_any_element(),
            })
            .into_any_element()
    }

    /// Changes settings (`settings.json`, E81) and tells the viewer what it shows.
    fn set_setting(&mut self, patch: serde_json::Value, cx: &mut Context<Self>) {
        let r = soma_core::settings::write_settings(&self.ws.dirs, &patch);
        if let Some(e) = r.error {
            return self.say(e, cx);
        }
        let s = r.state.settings;
        let nav = soma_core::shared::nav_preset(
            s["viewer"]["navigation"]
                .as_str()
                .unwrap_or("soma")
                .to_string(),
        )
        .unwrap_or_default();
        let msgs = [
            viewer::ViewerMessage::Navigation {
                bindings: nav["bindings"].clone(),
                invert_zoom: s["viewer"]["invertZoom"].as_bool().unwrap_or(false),
            },
            viewer::ViewerMessage::Display(serde_json::json!({
                "projection": s["viewer"]["projection"], "edges": s["viewer"]["edges"], "wireframe": s["viewer"]["wireframe"],
                "transparent": s["viewer"]["transparent"], "axes": s["viewer"]["axes"],
            })),
        ];
        for m in msgs {
            self.view(m, cx);
        }
        cx.notify();
    }

    /// The first, single-page settings view; replaced by the tabs of `settings_pages.rs` and kept only for reference.
    #[allow(dead_code)]
    fn settings_panel_legacy(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let state = soma_core::settings::read_settings(&self.ws.dirs);
        let s = state.settings;
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .id("settings")
            .flex()
            .flex_col()
            .gap_2()
            .p_3()
            .size_full()
            .overflow_y_scroll()
            .text_sm();
        col = col.child(div().text_lg().child("Settings"));
        if let Some(p) = state.problem {
            col = col.child(div().text_xs().text_color(muted).child(p));
        }
        let row = |label: &str| {
            div()
                .flex()
                .flex_wrap()
                .gap_1()
                .items_center()
                .child(div().w(px(150.)).child(label.to_string()))
        };
        let choice = |id: &'static str,
                      i: usize,
                      label: String,
                      on: bool,
                      patch: serde_json::Value,
                      cx: &mut Context<Self>| {
            Button::new((id, i))
                .small()
                .label(label)
                .when(on, |b| b.primary())
                .when(!on, |b| b.ghost())
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.set_setting(patch.clone(), cx)
                }))
        };
        let mut units = row("Units");
        for (i, u) in ["mm", "in"].into_iter().enumerate() {
            units = units.child(choice(
                "units",
                i,
                u.into(),
                s["viewer"]["units"] == u,
                serde_json::json!({"viewer": {"units": u}}),
                cx,
            ));
        }
        let mut nav = row("Mouse navigation");
        for (i, p) in ["soma", "solidworks", "fusion", "onshape", "creo", "rhino"]
            .into_iter()
            .enumerate()
        {
            let label = soma_core::shared::nav_preset(p.to_string())
                .ok()
                .and_then(|v| v["label"].as_str().map(String::from))
                .unwrap_or_default();
            nav = nav.child(choice(
                "nav",
                i,
                label,
                s["viewer"]["navigation"] == p,
                serde_json::json!({"viewer": {"navigation": p}}),
                cx,
            ));
        }
        let mut proj = row("Projection");
        for (i, p) in ["perspective", "orthographic"].into_iter().enumerate() {
            proj = proj.child(choice(
                "proj",
                i,
                p.into(),
                s["viewer"]["projection"] == p,
                serde_json::json!({"viewer": {"projection": p}}),
                cx,
            ));
        }
        let mut decimals = row("Decimals");
        for d in 0..=4u64 {
            decimals = decimals.child(choice(
                "dec",
                d as usize,
                d.to_string(),
                s["viewer"]["decimals"] == d,
                serde_json::json!({"viewer": {"decimals": d}}),
                cx,
            ));
        }
        let mut limit = row("Build time limit");
        for (i, m) in [5u64, 10, 20, 30, 60, 120, 0].into_iter().enumerate() {
            let label = if m == 0 {
                "none".to_string()
            } else {
                format!("{m} min")
            };
            limit = limit.child(choice(
                "limit",
                i,
                label,
                s["build"]["timeLimit"] == m,
                serde_json::json!({"build": {"timeLimit": m}}),
                cx,
            ));
        }
        let flag = |label: &str,
                    id: &'static str,
                    sec: &'static str,
                    key: &'static str,
                    cx: &mut Context<Self>| {
            let on = s[sec][key].as_bool().unwrap_or(false);
            row(label)
                .child(choice(
                    id,
                    0,
                    "On".into(),
                    on,
                    serde_json::json!({ sec: { key: true } }),
                    cx,
                ))
                .child(choice(
                    id,
                    1,
                    "Off".into(),
                    !on,
                    serde_json::json!({ sec: { key: false } }),
                    cx,
                ))
        };
        col = col
            .child(units)
            .child(nav)
            .child(proj)
            .child(decimals)
            .child(limit)
            .child(flag("Invert zoom", "inv", "viewer", "invertZoom", cx))
            .child(flag("Edges", "edges-s", "viewer", "edges", cx))
            .child(flag("Axes", "axes-s", "viewer", "axes", cx))
            .child(flag("Ask before websites", "web", "ai", "askWeb", cx))
            .child(flag("External agents", "ext", "external", "allow", cx))
            .child(flag("Check for updates", "upd", "start", "updateCheck", cx))
            .child(
                div().child(
                    Button::new("check-now")
                        .small()
                        .label("Check now")
                        .on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| this.check_updates(cx)),
                        ),
                ),
            )
            .child(
                div()
                    .text_xs()
                    .text_color(muted)
                    .child(format!("File: {}", self.ws.dirs.settings_file().display())),
            );
        col = col.child(self.ai_settings(cx));
        col.into_any_element()
    }

    #[allow(dead_code)]
    /// SOMA AI: the saved sign-ins, an API key to save, the effort for new conversations.
    fn ai_settings(&mut self, cx: &mut Context<Self>) -> AnyElement {
        use soma_core::aiauth;
        let muted = cx.theme().muted_foreground;
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let mut col = div()
            .flex()
            .flex_col()
            .gap_2()
            .pt_3()
            .child(div().text_lg().child("SOMA AI"));
        let accounts = aiauth::accounts(&ai_dir);
        if accounts.is_empty() {
            col = col.child(div().text_xs().text_color(muted).child("No sign-in yet. Paste an API key below. Signing in with ChatGPT or GitHub Copilot is not in the Rust app yet."));
        }
        let default = aiauth::default_model(&ai_dir);
        for (i, a) in accounts.iter().enumerate() {
            let p = a.provider.clone();
            let is_default = default.as_ref().is_some_and(|d| d.0 == a.provider);
            col = col.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(150.)).child(a.provider.clone()))
                    .child(div().text_xs().text_color(muted).child(format!(
                        "{}{}",
                        if a.kind == "oauth" {
                            "account"
                        } else {
                            "API key"
                        },
                        if is_default {
                            ", used for new conversations"
                        } else {
                            ""
                        }
                    )))
                    .child(
                        Button::new(("ai-out", i))
                            .small()
                            .ghost()
                            .label("Sign out")
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let dir = this.ws.dirs.user_data.join("somaai");
                                let r = aiauth::sign_out(&dir, &p);
                                this.say(
                                    r.map_or_else(|e| e, |_| format!("Signed out of {p}.")),
                                    cx,
                                );
                            })),
                    ),
            );
        }
        let mut providers = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .items_center()
            .child(div().w(px(150.)).child("API key for"));
        for (i, (_, label)) in aiauth::KEY_PROVIDERS.iter().enumerate() {
            providers = providers.child(
                Button::new(("ai-prov", i))
                    .small()
                    .label(*label)
                    .when(self.key_provider == i, |b| b.primary())
                    .when(self.key_provider != i, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.key_provider = i;
                        cx.notify();
                    })),
            );
        }
        col = col.child(providers).child(
            div()
                .flex()
                .gap_2()
                .items_center()
                .child(div().w(px(300.)).child(Input::new(&self.key_input)))
                .child(
                    Button::new("ai-save-key")
                        .small()
                        .primary()
                        .label("Save key")
                        .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                            let key = this.key_input.read(cx).value().to_string();
                            let provider = aiauth::KEY_PROVIDERS[this.key_provider].0;
                            let dir = this.ws.dirs.user_data.join("somaai");
                            match aiauth::save_api_key(&dir, provider, &key) {
                                Ok(()) => {
                                    this.key_input
                                        .update(cx, |s, cx| s.set_value("", window, cx));
                                    // a running SOMA AI uses the new sign-in at its next start
                                    this.ai = None;
                                    this.say(format!("API key for {provider} saved."), cx);
                                }
                                Err(e) => this.say(e, cx),
                            }
                        })),
                ),
        );
        let effort = aiauth::default_effort(&ai_dir);
        let mut row = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .items_center()
            .child(div().w(px(150.)).child("Effort"));
        for (i, level) in ["off", "minimal", "low", "medium", "high", "xhigh", "max"]
            .into_iter()
            .enumerate()
        {
            row = row.child(
                Button::new(("ai-effort", i))
                    .small()
                    .label(level)
                    .when(effort.as_deref() == Some(level), |b| b.primary())
                    .when(effort.as_deref() != Some(level), |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        let dir = this.ws.dirs.user_data.join("somaai");
                        let r = aiauth::set_default_effort(&dir, level);
                        this.say(
                            r.map_or_else(
                                |e| e,
                                |_| format!("Effort for new conversations: {level}."),
                            ),
                            cx,
                        );
                    })),
            );
        }
        col.child(row).into_any_element()
    }

    /// "Export ZIP" and "Export STEP": the person picks the target; an existing file is only replaced after asking.
    fn export_clicked(&mut self, zip: bool, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let (id, name) = (m.id.clone(), projects::safe_file_name(&m.name));
        let (file, label) = if zip {
            (format!("{name}.zip"), "ZIP")
        } else {
            (format!("{name}.step"), "STEP file")
        };
        let start = std::env::var_os("HOME")
            .map(PathBuf::from)
            .unwrap_or_default();
        let rx = cx.prompt_for_new_path(&start, Some(&file));
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(chosen))) = rx.await {
                // the dialog has asked about an existing file with the name it saw
                let want = if zip { ".zip" } else { ".step" };
                let dest = if chosen.to_string_lossy().to_lowercase().ends_with(want) {
                    chosen.clone()
                } else {
                    PathBuf::from(format!("{}{want}", chosen.display()))
                };
                let _ = this.update_in(cx, |this, _, cx| {
                    if dest != chosen && dest.exists() {
                        return this.say(
                            format!(
                                "{} already exists. Nothing was exported: choose another name.",
                                dest.display()
                            ),
                            cx,
                        );
                    }
                    let r = if zip {
                        projects::export_zip(&this.ws, &id, &dest)
                            .map(|(n, b)| format!("{n} files, {:.1} MB", b as f64 / 1e6))
                    } else {
                        projects::export_main_output(&this.ws, &id, &dest, true)
                            .map(|_| "STEP file".to_string())
                    };
                    match r {
                        Ok(what) => this.say(
                            format!("Exported {label} to {} ({what})", dest.display()),
                            cx,
                        ),
                        Err(e) => this.say(e, cx),
                    }
                });
            }
        })
        .detach();
    }

    /// Asks GitHub for the newest release. Only on a click and only if `updateCheck` is on (nothing goes out otherwise).
    fn check_updates(&mut self, cx: &mut Context<Self>) {
        let enabled =
            soma_core::settings::read_settings(&self.ws.dirs).settings["start"]["updateCheck"]
                .as_bool()
                .unwrap_or(true);
        self.say("Checking for updates ...", cx);
        cx.spawn(async move |this, cx| {
            let info = cx
                .background_executor()
                .spawn(async move {
                    soma_core::updates::check_update(enabled, SOMA_VERSION, |url| {
                        let agent = ureq::AgentBuilder::new()
                            .timeout(std::time::Duration::from_secs(10))
                            .build();
                        match agent
                            .get(url)
                            .set("Accept", "application/vnd.github+json")
                            .set("User-Agent", &format!("SOMA/{SOMA_VERSION}"))
                            .call()
                        {
                            Ok(r) => {
                                let status = r.status();
                                soma_core::updates::Fetched::Answer {
                                    status,
                                    body: r.into_string().unwrap_or_default(),
                                }
                            }
                            Err(ureq::Error::Status(status, _)) => {
                                soma_core::updates::Fetched::Answer {
                                    status,
                                    body: String::new(),
                                }
                            }
                            Err(e) => soma_core::updates::Fetched::Failed(e.to_string()),
                        }
                    })
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                use soma_core::updates::UpdateState::*;
                let text = match info.state {
                    Skipped => "Update check is switched off in the settings.".to_string(),
                    Current => format!("SOMA {} is the newest version.", info.current),
                    Newer => format!(
                        "SOMA {} is available (you have {}): {}",
                        info.latest.unwrap_or_default(),
                        info.current,
                        info.url
                    ),
                    Error(e) => e,
                };
                this.say(text, cx);
            });
        })
        .detach();
    }

    /// Restores a version as a NEW commit (forward only, E35). Unsaved work is committed first as a safety copy.
    fn restore_version(&mut self, hash: String, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &mut self.model else { return };
        let git = GitRepo::new(&m.dir);
        match git.restore(&hash) {
            Ok((commit, safety)) => {
                m.versions = git.log(100);
                m.tree = list_files(&m.dir);
                let what = match (commit, safety) {
                    (Some(_), Some(_)) => {
                        "Restored. Your unsaved work was committed first as a backup."
                    }
                    (Some(_), None) => "Restored as a new version.",
                    (None, _) => "This version is already the current one.",
                };
                if let Some(rel) = m.file.clone() {
                    self.open_file(&rel, window, cx);
                }
                self.say(what, cx);
            }
            Err(e) => self.say(e, cx),
        }
    }
}

impl Render for SomaApp {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        if let Some(text) = self.pending_insert.take() {
            let cur = self.chat_input.read(cx).value().to_string();
            let next = if cur.is_empty() {
                text
            } else {
                format!("{cur}\n{text}")
            };
            self.chat_input
                .update(cx, |s, cx| s.set_value(next, window, cx));
        }
        let decision = self.decision_bar(cx);
        let tour = self.tour_card(cx);
        // Narrow windows (phones, split screens) show one area at a time with a tab bar
        let compact = window.viewport_size().width < px(800.);
        if let Some(v) = &self.viewer {
            // a native webview is not part of the element tree: hide it when its area is not shown or something is drawn over it
            let visible = (!compact || self.compact_tab == 2) && !self.overlay_open();
            v.view.update(cx, |wv, _| {
                if wv.visible() != visible {
                    if visible { wv.show() } else { wv.hide() }
                }
            });
        }
        let body = if compact {
            self.compact_body(window, cx)
        } else {
            self.body(window, cx)
        };
        let overlay = self.overlays(cx);
        div()
            .id("root")
            .track_focus(&self.root_focus)
            .on_action(cx.listener(|this, _: &SaveFile, _, cx| this.save(cx)))
            .on_action(cx.listener(|this, _: &SaveModel, window, cx| {
                this.save_model_clicked(false, window, cx)
            }))
            .on_action(
                cx.listener(|this, _: &OpenFile, window, cx| this.open_file_dialog(window, cx)),
            )
            .on_action(cx.listener(|this, _: &NewModel, window, cx| this.new_model(window, cx)))
            .on_action(cx.listener(|this, _: &SaveModelAs, window, cx| {
                this.save_model_clicked(true, window, cx)
            }))
            .on_action(
                cx.listener(|this, _: &OpenFolder, window, cx| this.open_folder_dialog(window, cx)),
            )
            .on_action(
                cx.listener(|this, _: &ExportZip, window, cx| {
                    this.export_clicked(true, window, cx)
                }),
            )
            .on_action(cx.listener(|this, _: &ExportStep, window, cx| {
                this.export_clicked(false, window, cx)
            }))
            .on_action(cx.listener(|this, _: &BuildModel, _, cx| this.build(cx)))
            .on_action(cx.listener(|this, _: &StartTour, _, cx| {
                this.tour = Some(0);
                cx.notify();
            }))
            .on_action(cx.listener(|this, _: &ShowHelp, _, cx| {
                this.settings_open = false;
                this.page = Some(panels::Page::Help);
                cx.notify();
            }))
            .on_action(cx.listener(|this, _: &ShowSkills, _, cx| {
                this.side = None;
                this.toggle_side(shell::Side::Skills, cx);
            }))
            .on_action(cx.listener(|this, _: &ToggleSettings, _, cx| {
                this.settings_open = !this.settings_open;
                cx.notify();
            }))
            .flex()
            .flex_col()
            .size_full()
            .bg(cx.theme().background)
            .text_color(cx.theme().foreground)
            .relative()
            .child(div().flex_1().min_h_0().overflow_hidden().child(body))
            .children(decision)
            .children(tour)
            .children(overlay)
    }
}

#[allow(dead_code)]
fn _unused(_: &App) {}
