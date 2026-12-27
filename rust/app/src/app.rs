//! The window: recent models and the file tree on the left, the editor in the middle, the viewer on the right, the
//! version history and a status line at the bottom.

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
mod agent_tabs;
mod agent_x;
mod aisettings;
mod analysis_panel;
mod anim_panel;
mod compact;
mod components_panel;
mod composer;
mod drawings_ext;
mod drawings_view;
mod external_bridge;
mod external_cmds;
mod shortcuts;
mod videos;
pub use external_cmds::headless_start;
mod direct_ui;
mod filetree_ops;
mod floating;
mod floating_cards;
mod help_images;
mod import;
mod make_panel;
mod panels;
mod params_panel;
mod pdf_view;
mod plan_panel;
mod project_ops;
mod render_job;
mod selftest_aichat;
mod selftest_history;
mod selftest_tree;
mod settings_pages;
mod shell;
mod sketch_ui;
mod skills_lib;
mod skills_panel;
mod start_selftest;
mod start_ui;
mod stress_panel;
pub mod titlebar;
mod tour;
mod try_panel;
mod viewer_ext;
mod viewer_tools;
pub use viewer_tools::ToggleTree;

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

/// Binds the app's keyboard shortcuts (main.rs calls this once).
pub fn bind_keys(cx: &mut App) {
    shortcuts::bind(cx);
}

/// A model opened at start while the port is developed; empty means the start page. `SOMA_DEFAULT_MODEL=<path>` sets one for a run.
const DEFAULT_MODEL: &str = "";

/// The version of LazyCAD this port follows (the Electron app's version number).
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
    /// The file is a copy of a folder the person opened: LazyCAD never replaces a folder with a file.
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
    /// The agent area: LazyCAD AI and terminal tabs (agent_tabs.rs), and the window shortcuts' state (shortcuts.rs).
    agent_ui: agent_tabs::AgentTabsUi,
    keys: shortcuts::ShortcutsUi,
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
    /// The tools' cards as native panels (floating.rs).
    floating: floating::FloatUi,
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
    start_ui: start_ui::StartUi,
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
    /// The Make panel's own state (make_panel.rs).
    make: make_panel::MakeUi,
    /// The stress test by clicking and "Does it stand?" (stress_panel.rs).
    stress: stress_panel::StressUi,
    /// The build plan: the tabs Parts, Buy and Steps of the Make panel (plan_panel.rs).
    plan: plan_panel::PlanUi,
    /// The model with physics (try_panel.rs).
    tryit: try_panel::TryUi,
    direct: direct_ui::DirectUi,
    sketch: sketch_ui::SketchUi,
    /// The mouse went down in the empty part of the top bar (titlebar.rs, not on Windows).
    title_drag: bool,
    anim_ui: anim_panel::AnimUi,
    /// The chat composer's pictures and effort (composer.rs) and the Settings window's state (settings_pages.rs).
    composer: composer::ComposerUi,
    settings_ui: settings_pages::SettingsUi,
    /// The agent column's extras (agent_x.rs) and the skill library of the Settings (skills_lib.rs).
    aix: agent_x::AgentUi,
    sl: skills_lib::SkillsLibUi,
}

impl SomaApp {
    pub fn new(window: &mut Window, cx: &mut Context<Self>) -> Self {
        let user_data = platform::user_data_dir();
        let ws = Workspace::new(AppDirs::new(user_data.clone()), SOMA_VERSION);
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
                .placeholder(crate::i18n::tr("Paste an API key"))
        });
        let chat_input = cx.new(|cx| {
            InputState::new(window, cx).placeholder(crate::i18n::tr("Ask LazyCAD AI ..."))
        });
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
            agent_ui: agent_tabs::AgentTabsUi::new(cx),
            keys: shortcuts::ShortcutsUi::new(cx),
            status: crate::i18n::tr("Ready").into(),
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
            floating: Default::default(),
            page: None,
            jobs: panels::Jobs::default(),
            compact_tab: 2,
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
            start_ui: Default::default(),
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
            make: Default::default(),
            stress: Default::default(),
            plan: Default::default(),
            tryit: Default::default(),
            direct: Default::default(),
            sketch: Default::default(),
            title_drag: false,
            anim_ui: Default::default(),
            composer: Default::default(),
            settings_ui: Default::default(),
            aix: agent_x::AgentUi::new(window, cx, &user_data),
            sl: skills_lib::SkillsLibUi::new(window, cx),
            parts: Vec::new(),
            ws,
        };
        app.projects = app.ws.list_projects();
        window.focus(&app.root_focus);
        // A model file given on the command line (double click or "open with"): open it like "Open file ..."
        // A window an external agent asked for starts with `--soma-open=` or `--soma-new=` (external_cmds.rs)
        if app.external_startup(window, cx) {
        } else if let Some(file) = external_cmds::start_args().file.clone() {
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
                        this.tree_tick(cx);
                        this.poll_overlays(cx);
                        this.agent_tick(cx);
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
            app.tree_selftest_spawn(window, cx);
            app.aichat_selftest_spawn(window, cx);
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
        self.tour_tick(cx);
        self.selftest_files(cx);
        self.compact_selftest(cx);
        self.history_selftest(cx);
        self.make_selftest_tick(cx);
        self.stress_tick(cx);
        self.plan_tick(cx);
        self.try_tick(cx);
        self.direct_tick(cx);
        self.sketch_tick(cx);
        self.agent_selftest_tick(cx);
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
                    v.send(
                        cx,
                        &viewer::ViewerMessage::Appearance {
                            theme: s["appearance"]["theme"].as_str().unwrap_or("dark").into(),
                            lang: s["appearance"]["language"].as_str().unwrap_or("en").into(),
                        },
                    );
                    v.send(
                        cx,
                        &viewer::ViewerMessage::Raw(
                            serde_json::json!({"type": "native_panels", "on": crate::holes::supported()}),
                        ),
                    );
                    let mut d = s["viewer"].clone();
                    d["axes"] = s["viewer"]["axes"].clone();
                    v.send(cx, &viewer::ViewerMessage::Display(d));
                    if let Some(m) = &self.model {
                        v.open_model(cx, &m.dir);
                    }
                }
                viewer::ViewerEvent::Loaded { parts, size } => {
                    self.direct.loaded();
                    self.sketch.loaded();
                    if let Some(m) = &self.model {
                        let name = m.name.clone();
                        v.send(cx, &viewer::ViewerMessage::Title(name));
                    }
                    self.status = crate::tf!(
                        "Viewer: {} part(s), {} x {} x {} mm",
                        parts.len(),
                        format!("{:.1}", size[0]),
                        format!("{:.1}", size[1]),
                        format!("{:.1}", size[2])
                    )
                    .into();
                    self.parts = parts.into_iter().map(|p| (p, true)).collect();
                    // Development self test: exercise the tools and ask for the viewer's state
                    if self.selftest_log.is_some() && !make_panel::selftesting() {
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
                viewer::ViewerEvent::Stats(st) => tour::note_stats(&st),
                viewer::ViewerEvent::MarkupPng(png) => {
                    let Some(m) = &self.model else { continue };
                    let r = soma_core::files::save_feedback_image(
                        &m.dir,
                        &png,
                        soma_core::fsutil::now_parts_utc(),
                    );
                    self.status = match (r.path, r.error) {
                        (Some(p), _) => {
                            // the note for the agent: where the picture is, in its input line and on the clipboard (E11)
                            self.pending_insert = Some(format!("[Markup: {p}] "));
                            self.agent_open = true;
                            crate::tf!("Markup saved: {}", p)
                        }
                        (_, e) => e.unwrap_or_else(|| {
                            crate::i18n::tr("The markup could not be saved.").into()
                        }),
                    }
                    .into();
                    if let Some(m) = &mut self.model {
                        m.tree = list_files(&m.dir);
                    }
                    cx.notify();
                }
                viewer::ViewerEvent::Pick(Some(name)) => {
                    self.tools_on_pick(&name);
                    self.direct.picked(Some(name.clone()));
                    self.status = crate::tf!("Selected: {}", name).into();
                    cx.notify();
                }
                viewer::ViewerEvent::Pick(None) => self.direct.picked(None),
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
                    self.status = crate::tf!("Viewer: {}", e).into();
                    cx.notify();
                }
            }
        }
    }

    /// Runs `soma build` for the open model in the background, then shows the result in the viewer (project_ops.rs: a build
    /// that can be cancelled).
    fn build(&mut self, cx: &mut Context<Self>) {
        self.build_run(cx)
    }

    /// Once a second: a source file changed (the agent or the person) and auto build is on, build after it settled.
    /// Also lets a message in the top bar expire.
    fn poll_sources(&mut self, cx: &mut Context<Self>) {
        self.params_tick(cx);
        self.settings_tick(cx);
        self.floating_selftest(cx);
        self.composer_tick(cx);
        self.ai_extras_tick(cx);
        self.start_tick(cx);
        self.boot_tick(cx);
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

    /// Opening a model brings back its last conversation, as the Electron app does. Quiet when LazyCAD AI cannot start here.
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

    /// How LazyCAD AI starts for the open model, or why it cannot. pi and its permission extension come from the
    /// installation: `SOMA_PI` (default `pi` on the PATH) and `SOMA_PI_GUARD`. LazyCAD AI never starts without the guard.
    fn ai_launch(
        &self,
        dir: &std::path::Path,
    ) -> Result<(PathBuf, Vec<String>, Vec<(String, String)>, PathBuf), String> {
        let guard = soma_core::somaai_signin::find_guard();
        let res = platform::ai_resources_dir();
        let (own, prompt) = (res.join("soma.ts"), res.join("system.md"));
        let settings = soma_core::settings::read_settings(&self.ws.dirs).settings;
        let units = settings["viewer"]["units"].as_str().and_then(units_prompt);
        let mut args = pi_args(&PiParts {
            guard: guard.as_deref(),
            own_extension: own.exists().then_some(own.as_path()),
            search_extension: None,
            system_prompt: prompt.exists().then_some(prompt.as_path()),
            units,
            continue_last: true,
        })?;
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        prepare_ai_dir(&ai_dir)
            .map_err(|e| crate::tf!("LazyCAD AI could not write its settings: {}", e))?;
        // `SOMA_PI` names a pi program; without it Node runs pi's RPC entry from the installation (as the Electron app does).
        // pi started that way is not on the PATH, so nothing has to be installed next to LazyCAD
        let program = match std::env::var_os("SOMA_PI").map(PathBuf::from) {
            Some(p) => p,
            None => {
                let entry = soma_core::somaai_signin::find_pi_rpc_entry().ok_or_else(|| {
                    crate::i18n::tr("LazyCAD AI is missing from this installation (pi's package). Set SOMA_PI_PACKAGE, or reinstall LazyCAD.").to_string()
                })?;
                // rpc-entry.js adds `--mode rpc` itself
                args.drain(..2.min(args.len()));
                args.insert(0, entry.to_string_lossy().into_owned());
                soma_core::somaai_signin::node_program()
            }
        };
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

    /// Sends the text of the chat field to LazyCAD AI. pi starts on the first message and runs until the model is left.
    fn send_chat(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let text = self.chat_input.read(cx).value().trim().to_string();
        if text.is_empty() && self.composer.images.is_empty() {
            return;
        }
        // no sign-in, the note about risks not confirmed, or a question waiting: the text stays in the field
        if !self.agent_can_send(cx) {
            return;
        }
        self.chat_input
            .update(cx, |s, cx| s.set_value("", window, cx));
        let Some(m) = &self.model else {
            self.chat.items.push(ChatItem::Notice(
                crate::i18n::tr("Open a model first: LazyCAD AI works in the folder of a model.")
                    .into(),
            ));
            return cx.notify();
        };
        // pictures travel with this message only (base64 inside the prompt command, never as paths)
        let images = std::mem::take(&mut self.composer.images);
        let shown = match (text.is_empty(), images.len()) {
            (_, 0) => text.clone(),
            (true, n) => format!("({n} picture{})", crate::i18n::s(n)),
            (false, n) => crate::tf!("{} ({} picture{})", text, n, crate::i18n::s(n)),
        };
        self.chat.push_user(&shown);
        // typing while it works: pi reads it after the current step (it steers), and the chat says so
        let steer = self.chat.running;
        if steer {
            self.chat.items.push(ChatItem::Notice(
                crate::i18n::tr("LazyCAD AI reads this after its current step.").into(),
            ));
        }
        let dir = m.dir.clone();
        let existing = self.ai.clone();
        if existing.is_none() && self.ai_starting {
            self.chat.items.push(ChatItem::Notice(
                crate::i18n::tr(
                    "LazyCAD AI is still starting. Send the message again in a moment.",
                )
                .into(),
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
                        _ => {
                            return Err(crate::i18n::tr("LazyCAD AI is not available.").to_string());
                        }
                    };
                    let mut cmd = soma_core::somaai_ext::prompt_command(&msg, &images)?;
                    if steer {
                        cmd["streamingBehavior"] = serde_json::json!("steer");
                    }
                    let r = client.command(&cmd);
                    if r.ok {
                        Ok(client)
                    } else {
                        Err(r.error.unwrap_or_else(|| {
                            crate::i18n::tr("LazyCAD AI refused the message.").into()
                        }))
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
            serde_json::json!({"id": id, "confirmed": label == crate::i18n::tr("Yes")})
        } else {
            serde_json::json!({"id": id, "value": label})
        };
        ai.respond(&res);
        self.chat
            .items
            .retain(|i| !matches!(i, ChatItem::Question { id: q, .. } if q == id));
        self.chat.items.push(ChatItem::Answered {
            ok: true,
            text: crate::tf!("You answered: {}", label),
        });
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
                        _ => {
                            return Err(crate::i18n::tr("LazyCAD AI is not available.").to_string());
                        }
                    };
                    client.switch_session(&path)?;
                    let messages = client.messages()?;
                    let times = client.run_times();
                    Ok((client, messages, times))
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.ai_starting = false;
                match r {
                    Ok((client, messages, times)) => {
                        this.ai = Some(client);
                        this.chat.load_messages_timed(&messages, &times);
                        this.read_usage(cx);
                    }
                    Err(e) => this.chat.items.push(ChatItem::Notice(e)),
                }
                cx.notify();
            });
        })
        .detach();
    }

    /// The model menu: asks pi which models the saved sign-ins offer and shows them in the chat. pi is started for it when no
    /// message has started it yet, so the menu works before the first message.
    fn open_model_menu(&mut self, cx: &mut Context<Self>) {
        let existing = self.ai.clone();
        let notice = |this: &mut Self, text: &str, cx: &mut Context<Self>| {
            this.chat
                .items
                .push(ChatItem::Notice(crate::i18n::tr(text).into()));
            cx.notify();
        };
        let launch = if existing.is_none() {
            let Some(m) = &self.model else {
                return notice(
                    self,
                    "Open a model first: LazyCAD AI works in the folder of a model.",
                    cx,
                );
            };
            if self.ai_starting {
                return notice(
                    self,
                    "LazyCAD AI is still starting. Send the message again in a moment.",
                    cx,
                );
            }
            Some(self.ai_launch(&m.dir.clone()))
        } else {
            None
        };
        if let Some(Err(e)) = &launch {
            self.chat.items.push(ChatItem::Notice(e.clone()));
            return cx.notify();
        }
        let dir = self
            .model
            .as_ref()
            .map(|m| m.dir.clone())
            .unwrap_or_default();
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
                        _ => {
                            return Err(crate::i18n::tr("LazyCAD AI is not available.").to_string());
                        }
                    };
                    let list = client.models()?;
                    Ok((client, list))
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.ai_starting = false;
                match r {
                    Ok((client, list)) => {
                        this.ai = Some(client);
                        this.models = Some(list);
                    }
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
                    soma_core::aiauth::set_default_model(&dir, &p, &i).map_err(|e| crate::tf!("The model is used in this conversation, but not saved for new ones: {}", e))?;
                    Ok::<String, String>(crate::tf!("Model: {}/{}", p, i))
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
            prompt: Some(crate::i18n::tr("Open").into()),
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
            prompt: Some(crate::i18n::tr("Open folder").into()),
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
        self.open_folder_flow(dir, window, cx)
    }

    /// "Save model": to the file this model came from or went to; the first time (or "Save as") the person picks it.
    fn save_model_clicked(&mut self, save_as: bool, window: &mut Window, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        if self.ws.is_folder_project(&m.id) {
            return self.say(
                crate::i18n::tr("This model is a folder: its files are saved in place."),
                cx,
            );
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
                                    message: crate::tf!(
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
        self.say(crate::i18n::tr("Saving ..."), cx);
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
                    let mut text = crate::tf!(
                        "Saved {} ({} files, {} MB)",
                        zip.display(),
                        r.files,
                        format!("{:.1}", r.bytes as f64 / 1e6)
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
                vec![
                    (crate::i18n::tr("Replace"), 0),
                    (crate::i18n::tr("Save as ..."), 1),
                    (crate::i18n::tr("Cancel"), 9),
                ],
            ),
            Decision::OpenDiffers { why, .. } => (
                crate::tf!(
                    "Working folder and file differ. {} Keep current work: the model opens as it is. Load file: the working folder is backed up, nothing is deleted.",
                    why
                ),
                vec![
                    (crate::i18n::tr("Keep current work"), 0),
                    (crate::i18n::tr("Load file"), 1),
                    (crate::i18n::tr("Cancel"), 9),
                ],
            ),
            Decision::UpdateChanged { names } => (
                crate::tf!(
                    "{} changed in this model. The update replaces those changes with the original; the changed copy is kept in .soma/component-backups/.",
                    names
                        .iter()
                        .map(|n| format!("\u{201c}{n}\u{201d}"))
                        .collect::<Vec<_>>()
                        .join(", ")
                ),
                vec![
                    (crate::i18n::tr("Update"), 0),
                    (crate::i18n::tr("Cancel"), 9),
                ],
            ),
            Decision::InsertSecond { name, .. } => (
                crate::tf!(
                    "This model has such a component already. Insert it a second time as \u{201c}{}\u{201d}?",
                    name
                ),
                vec![
                    (crate::i18n::tr("Insert"), 0),
                    (crate::i18n::tr("Cancel"), 9),
                ],
            ),
            Decision::Unlink { name } => (
                crate::tf!(
                    "Make \u{201c}{}\u{201d} an independent copy? It stays as it is, but no longer follows the original.",
                    name
                ),
                vec![
                    (crate::i18n::tr("Unlink"), 0),
                    (crate::i18n::tr("Cancel"), 9),
                ],
            ),
            Decision::FolderCopy { folder, .. } => (
                crate::tf!(
                    "This file is a copy of a model you opened as a folder ({}). LazyCAD does not replace a folder of yours with a file.",
                    folder.display()
                ),
                vec![
                    (crate::i18n::tr("Open the folder"), 0),
                    (crate::i18n::tr("Cancel"), 9),
                ],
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
            (_, 9) => self.say(crate::i18n::tr("Cancelled. Nothing was changed."), cx),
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
                    self.agent_ui.close_all();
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
            "Welcome to LazyCAD",
            "LazyCAD is a place to design 3D models in CadQuery together with an AI agent. Left: your models and files. Middle: the code. Right: the 3D view and the agent. A model is a folder with code, results and history.",
        ),
        (
            "LazyCAD AI, your agent",
            "Under the 3D view is LazyCAD AI. Tell it in your own words what you want, for example \u{201c}Make the lid 5 mm thicker\u{201d}. The first time it needs a sign-in: an API key under Settings > LazyCAD AI.",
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

    /// "New to LazyCAD?" on the start page (E94): start the tour or dismiss the card for good. The start page
    /// lives in `start_ui.rs` and draws its own `tutorial_card_ui`; this older copy stays (I-029 kept
    /// `settings_panel_legacy` the same way, nothing is deleted in a shared file).
    #[allow(dead_code)]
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
                .child(div().text_sm().child(crate::i18n::tr("New to LazyCAD?")))
                .child(
                    div()
                        .text_xs()
                        .text_color(cx.theme().muted_foreground)
                        .child(crate::i18n::tr("A short tour of the window, two minutes.")),
                )
                .child(
                    div()
                        .flex()
                        .gap_1()
                        .child(
                            Button::new("tour-start")
                                .small()
                                .primary()
                                .label(crate::i18n::tr("Start the tour"))
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.tour = Some(0);
                                    cx.notify();
                                })),
                        )
                        .child(
                            Button::new("tour-dismiss")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("Got it"))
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

    /// One card of the tour, with its frame and "Done" tick (tour.rs).
    fn tour_card(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        self.tour_card_ui(cx)
    }

    fn say(&mut self, text: impl Into<SharedString>, cx: &mut Context<Self>) {
        self.status = text.into();
        self.status_at = std::time::Instant::now();
        self.status_shown = true;
        cx.notify();
    }

    fn new_model(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.create_model(project_ops::CreateKind::New, window, cx)
    }

    /// A new model with this name (`--soma-new=` from an external agent starts one with its own name).
    fn new_model_named(&mut self, name: &str, window: &mut Window, cx: &mut Context<Self>) {
        let result = self.ws.create_project(
            &platform::template_dir(),
            name,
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
            Err(e) => self.say(crate::tf!("Could not create the model: {}", e), cx),
        }
    }

    fn open_model(&mut self, id: &str, window: &mut Window, cx: &mut Context<Self>) {
        let Ok(dir) = self.ws.project_dir(id) else {
            return self.say(crate::i18n::tr("Invalid model."), cx);
        };
        if !dir.exists() {
            return self.say(crate::i18n::tr("The folder of this model is missing."), cx);
        }
        self.start_before_open(id, &self.ws.inspect_project(id).1);
        // LazyCAD AI works in the folder of the open model: the process of the previous model must not live on. The terminals
        // end with the model too (the Electron app kills them on a model change)
        self.agent_ui.close_all();
        self.keys.show_start = false;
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
                crate::tf!("Opened {}", name)
            } else {
                crate::tf!("Opened {}. {}", name, problems.join(" "))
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
        // the tabs of the settings (open.tabs): LazyCAD AI, terminals, agents, own commands
        self.open_agent_tabs(window, cx);
    }

    fn open_file(&mut self, rel: &str, window: &mut Window, cx: &mut Context<Self>) {
        // STEP, FreeCAD and mesh files are looked at in the viewer, not read as text
        if soma_core::previews::is_viewable_file(rel) {
            return self.view_project_file(rel, cx);
        }
        // the text of the file being left stays in its tab if it has unsaved edits
        self.tree_leave_file(rel, cx);
        let Some(m) = &mut self.model else { return };
        match std::fs::read_to_string(m.dir.join(rel)) {
            Ok(text) => {
                m.file = Some(rel.to_string());
                m.base = Some(text.clone());
                self.preview = rel.to_ascii_lowercase().ends_with(".md");
                self.editor
                    .update(cx, |s, cx| s.set_value(text, window, cx));
                self.tree_entered_file(rel, window, cx);
                cx.notify();
            }
            Err(_) => self.say(
                crate::tf!("{} cannot be shown here (not a text file).", rel),
                cx,
            ),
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
                crate::tf!("{} changed on disk (an agent?). Nothing was saved.", rel),
                cx,
            );
        } else if let Some(e) = r.error {
            self.say(e, cx);
        } else {
            m.base = Some(text);
            // A folder the person opened has its own Git history: LazyCAD never commits into it (folders.ts)
            if self.ws.is_folder_project(&m.id) {
                return self.say(crate::tf!("Saved {}", rel), cx);
            }
            let git = GitRepo::new(&m.dir);
            self.ws.stamp_app_version(&m.id);
            let snap = git.snapshot(crate::i18n::tr("Automatic snapshot on save"));
            m.versions = git.log(100);
            self.say(
                match snap {
                    Ok(Some(_)) => crate::tf!("Saved {}", rel),
                    Ok(None) => crate::tf!("Saved {} (no change to record)", rel),
                    Err(e) => crate::tf!("Saved {}, but the snapshot failed: {}", rel, e),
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

    /// Closes the model completely. The logo opens the start page and keeps the model open (W08), so nothing
    /// calls this yet; it stays (I-029) until a menu wants it.
    #[allow(dead_code)]
    fn close_model(&mut self, cx: &mut Context<Self>) {
        self.agent_ui.close_all();
        self.model = None;
        self.drop_agent();
        self.projects = self.ws.list_projects();
        self.say(crate::i18n::tr("Ready"), cx);
    }

    /// Flattens the tree with the expanded folders. The tree panel builds its rows from `soma_core::treeview`
    /// now (`filetree_ops.rs`); this stays (I-029).
    #[allow(dead_code)]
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
                .child(crate::i18n::tr("Open a model or create a new one."))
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
                        div().text_sm().child(
                            m.file
                                .clone()
                                .unwrap_or_else(|| crate::i18n::tr("No file open").into()),
                        ),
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
                                            .label(if self.preview {
                                                crate::i18n::tr("Edit")
                                            } else {
                                                crate::i18n::tr("Preview")
                                            })
                                            .on_click(cx.listener(
                                                |this, _: &ClickEvent, _, cx| {
                                                    this.preview = !this.preview;
                                                    cx.notify();
                                                },
                                            )),
                                    )
                                },
                            )
                            .child({
                                // "Linked to the selection": picking a part in the viewer shows its code
                                let linked = viewer_tools::CODE_LINK
                                    .load(std::sync::atomic::Ordering::Relaxed);
                                Button::new("codelink")
                                    .small()
                                    .label(if linked {
                                        crate::i18n::tr("Linked")
                                    } else {
                                        crate::i18n::tr("Link")
                                    })
                                    .when(linked, |b| b.primary())
                                    .when(!linked, |b| b.ghost())
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.toggle_code_link(cx)
                                    }))
                            })
                            .child(
                                Button::new("export-zip")
                                    .ghost()
                                    .small()
                                    .label(crate::i18n::tr("Export ZIP"))
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.export_clicked(true, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("export-step")
                                    .ghost()
                                    .small()
                                    .label(crate::i18n::tr("Export STEP"))
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.export_clicked(false, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("savemodel")
                                    .small()
                                    .label(crate::i18n::tr("Save model"))
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.save_model_clicked(false, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("saveas")
                                    .ghost()
                                    .small()
                                    .label(crate::i18n::tr("Save as ..."))
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.save_model_clicked(true, window, cx)
                                    })),
                            )
                            .child(
                                Button::new("build")
                                    .small()
                                    .label(if self.building {
                                        crate::i18n::tr("Building...")
                                    } else {
                                        crate::i18n::tr("Build")
                                    })
                                    .on_click(
                                        cx.listener(|this, _: &ClickEvent, _, cx| this.build(cx)),
                                    ),
                            )
                            .child(
                                Button::new("save")
                                    .primary()
                                    .small()
                                    .label(crate::i18n::tr("Save"))
                                    .on_click(
                                        cx.listener(|this, _: &ClickEvent, _, cx| this.save(cx)),
                                    ),
                            ),
                    ),
            )
            .child(self.code_tabs(cx))
            .child(if let Some(special) = self.tree_special_view(cx) {
                special
            } else if self.preview {
                let text = self.editor.read(cx).value();
                div()
                    .id("preview")
                    .flex_1()
                    .p_3()
                    .overflow_y_scroll()
                    .child(TextView::markdown("markdown-preview", text, window, cx))
                    .into_any_element()
            } else {
                div()
                    .id("editor")
                    .flex_1()
                    .child(Input::new(&self.editor).h_full())
                    .into_any_element()
            })
            .into_any_element()
    }

    /// Changes settings (`settings.json`, E81) and tells the viewer what it shows.
    /// Dark or light, English or Vietnamese: persists the choice and applies it at once everywhere (palette, menus, viewer,
    /// open windows). Settings and the quick toggles in the top bar both come here.
    pub(crate) fn set_appearance(
        &mut self,
        theme: Option<&str>,
        lang: Option<&str>,
        cx: &mut Context<Self>,
    ) {
        let mut a = serde_json::Map::new();
        if let Some(t) = theme {
            a.insert("theme".into(), t.into());
        }
        if let Some(l) = lang {
            a.insert("language".into(), l.into());
        }
        if a.is_empty() {
            return;
        }
        self.set_setting(serde_json::json!({ "appearance": a }), cx);
    }

    /// Puts the saved appearance in force: the palette, the language, the application menu and the viewer page.
    pub(crate) fn apply_appearance(&mut self, s: &serde_json::Value, cx: &mut Context<Self>) {
        let (light, vi) = (
            s["appearance"]["theme"] == "light",
            s["appearance"]["language"] == "vi",
        );
        crate::i18n::set_vi(vi);
        crate::theme::apply(cx, light);
        cx.set_menus(crate::menus::menus());
        self.view(
            viewer::ViewerMessage::Appearance {
                theme: if light { "light" } else { "dark" }.into(),
                lang: crate::i18n::code().into(),
            },
            cx,
        );
        cx.refresh_windows();
        cx.notify();
    }

    fn set_setting(&mut self, patch: serde_json::Value, cx: &mut Context<Self>) {
        let r = soma_core::settings::write_settings(&self.ws.dirs, &patch);
        if let Some(e) = r.error {
            return self.say(e, cx);
        }
        let s = r.state.settings;
        if patch.get("appearance").is_some() {
            self.apply_appearance(&s, cx);
        }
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
        col = col.child(div().text_lg().child(crate::i18n::tr("Settings")));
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
        let mut units = row(crate::i18n::tr("Units"));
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
        let mut nav = row(crate::i18n::tr("Mouse navigation"));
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
        let mut proj = row(crate::i18n::tr("Projection"));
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
        let mut decimals = row(crate::i18n::tr("Decimals"));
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
        let mut limit = row(crate::i18n::tr("Build time limit"));
        for (i, m) in [5u64, 10, 20, 30, 60, 120, 0].into_iter().enumerate() {
            let label = if m == 0 {
                crate::i18n::tr("none").to_string()
            } else {
                crate::tf!("{} min", m)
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
                    crate::i18n::tr("On").into(),
                    on,
                    serde_json::json!({ sec: { key: true } }),
                    cx,
                ))
                .child(choice(
                    id,
                    1,
                    crate::i18n::tr("Off").into(),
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
            .child(flag(
                crate::i18n::tr("Invert zoom"),
                "inv",
                "viewer",
                "invertZoom",
                cx,
            ))
            .child(flag(
                crate::i18n::tr("Edges"),
                "edges-s",
                "viewer",
                "edges",
                cx,
            ))
            .child(flag(
                crate::i18n::tr("Axes"),
                "axes-s",
                "viewer",
                "axes",
                cx,
            ))
            .child(flag(
                crate::i18n::tr("Ask before websites"),
                "web",
                "ai",
                "askWeb",
                cx,
            ))
            .child(flag(
                crate::i18n::tr("External agents"),
                "ext",
                "external",
                "allow",
                cx,
            ))
            .child(flag(
                crate::i18n::tr("Check for updates"),
                "upd",
                "start",
                "updateCheck",
                cx,
            ))
            .child(
                div().child(
                    Button::new("check-now")
                        .small()
                        .label(crate::i18n::tr("Check now"))
                        .on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| this.check_updates(cx)),
                        ),
                ),
            )
            .child(div().text_xs().text_color(muted).child(crate::tf!(
                "File: {}",
                self.ws.dirs.settings_file().display()
            )));
        col = col.child(self.ai_settings(cx));
        col.into_any_element()
    }

    #[allow(dead_code)]
    /// LazyCAD AI: the saved sign-ins, an API key to save, the effort for new conversations.
    fn ai_settings(&mut self, cx: &mut Context<Self>) -> AnyElement {
        use soma_core::aiauth;
        let muted = cx.theme().muted_foreground;
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let mut col = div()
            .flex()
            .flex_col()
            .gap_2()
            .pt_3()
            .child(div().text_lg().child(crate::i18n::tr("LazyCAD AI")));
        let accounts = aiauth::accounts(&ai_dir);
        if accounts.is_empty() {
            col = col.child(div().text_xs().text_color(muted).child(crate::i18n::tr("No sign-in yet. Paste an API key below. Signing in with ChatGPT or GitHub Copilot is not in the Rust app yet.")));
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
                            crate::i18n::tr("API key")
                        },
                        if is_default {
                            crate::i18n::tr(", used for new conversations")
                        } else {
                            ""
                        }
                    )))
                    .child(
                        Button::new(("ai-out", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Sign out"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let dir = this.ws.dirs.user_data.join("somaai");
                                let r = aiauth::sign_out(&dir, &p);
                                this.say(
                                    r.map_or_else(|e| e, |_| crate::tf!("Signed out of {}.", p)),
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
            .child(div().w(px(150.)).child(crate::i18n::tr("API key for")));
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
                        .label(crate::i18n::tr("Save key"))
                        .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                            let key = this.key_input.read(cx).value().to_string();
                            let provider = aiauth::KEY_PROVIDERS[this.key_provider].0;
                            let dir = this.ws.dirs.user_data.join("somaai");
                            match aiauth::save_api_key(&dir, provider, &key) {
                                Ok(()) => {
                                    this.key_input
                                        .update(cx, |s, cx| s.set_value("", window, cx));
                                    // a running LazyCAD AI uses the new sign-in at its next start
                                    this.ai = None;
                                    this.say(crate::tf!("API key for {} saved.", provider), cx);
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
            .child(div().w(px(150.)).child(crate::i18n::tr("Effort")));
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
                                |_| crate::tf!("Effort for new conversations: {}.", level),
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
            (format!("{name}.step"), crate::i18n::tr("STEP file"))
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
                            crate::tf!(
                                "{} already exists. Nothing was exported: choose another name.",
                                dest.display()
                            ),
                            cx,
                        );
                    }
                    let r = if zip {
                        projects::export_zip(&this.ws, &id, &dest).map(|(n, b)| {
                            crate::tf!("{} files, {} MB", n, format!("{:.1}", b as f64 / 1e6))
                        })
                    } else {
                        projects::export_main_output(&this.ws, &id, &dest, true)
                            .map(|_| crate::i18n::tr("STEP file").to_string())
                    };
                    match r {
                        Ok(what) => this.say(
                            crate::tf!("Exported {} to {} ({})", label, dest.display(), what),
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
        self.say(crate::i18n::tr("Checking for updates ..."), cx);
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
                            .set("User-Agent", &format!("SOMA/{}", SOMA_VERSION))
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
                    Skipped => {
                        crate::i18n::tr("Update check is switched off in the settings.").to_string()
                    }
                    Current => crate::tf!("LazyCAD {} is the newest version.", info.current),
                    Newer => crate::tf!(
                        "LazyCAD {} is available (you have {}): {}",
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
        if self.ws.is_folder_project(&m.id) {
            return self.say(
                crate::i18n::tr("LazyCAD does not restore versions in a folder you opened. Use Git or your agent for that."),
                cx,
            );
        }
        let git = GitRepo::new(&m.dir);
        match git.restore(&hash) {
            Ok((commit, safety)) => {
                m.versions = git.log(100);
                m.tree = list_files(&m.dir);
                let what = match (commit, safety) {
                    (Some(_), Some(_)) => crate::i18n::tr(
                        "Restored. Your unsaved work was committed first as a backup.",
                    ),
                    (Some(_), None) => crate::i18n::tr("Restored as a new version."),
                    (None, _) => crate::i18n::tr("This version is already the current one."),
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
        self.tree_apply_pending(window, cx);
        self.start_prepare(window, cx);
        // "Send to agent" from the viewer, the panels and the markup: one route (agent_tabs.rs) to a terminal or the chat,
        // and always the clipboard
        if let Some(text) = self.pending_insert.take() {
            self.insert_to_agent(text, window, cx);
        }
        let decision = self.decision_bar(cx);
        let tour = self.tour_card(cx);
        let tour_frame = self.tour_frame();
        // Narrow windows (phones, split screens) show one area at a time with a tab bar
        let compact = window.viewport_size().width < px(800.);
        if let Some(v) = &self.viewer {
            // a native webview is not part of the element tree: hide it when its area is not shown or something is drawn over it
            let visible = self.viewer_shown(window);
            v.set_shown(cx, visible);
        }
        let body = if compact {
            self.compact_body(window, cx)
        } else {
            self.body(window, cx)
        };
        let overlay = self.overlays(window, cx);
        let viewer_shown = self.viewer_shown(window);
        let floating = self.floating_layer(window, viewer_shown, cx);
        let start_over = self.start_overlay(cx);
        let boot_over = self.boot_overlay();
        let buttons = self.window_buttons(start_over.is_some() || boot_over.is_some(), window, cx);
        div()
            .id("root")
            // a key context at the root: a binding like "!Terminal" (shortcuts.rs) needs at least one context in the stack
            .key_context("Soma")
            .track_focus(&self.root_focus)
            // Esc ends a version or file load that is still running; files dropped anywhere on the window are imported
            .on_key_down(cx.listener(|this, ev: &KeyDownEvent, _, cx| this.tree_global_key(ev, cx)))
            .on_drop(cx.listener(|this, paths: &gpui::ExternalPaths, _, cx| {
                this.import_paths(paths.paths().to_vec(), cx)
            }))
            .on_mouse_move(cx.listener(|this, ev: &gpui::MouseMoveEvent, window, cx| {
                if this.floating_root_events() {
                    {
                        let w = window.viewport_size();
                        this.float_move(ev.position, (f32::from(w.width), f32::from(w.height)), cx)
                    }
                }
            }))
            .on_mouse_up(
                gpui::MouseButton::Left,
                cx.listener(|this, _: &gpui::MouseUpEvent, _, _| this.float_release()),
            )
            .on_action(cx.listener(|this, _: &ToggleTree, _, cx| this.toggle_tree(cx)))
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
            // window shortcuts (shortcuts.rs)
            .on_action(cx.listener(|this, _: &shortcuts::SaveCommand, window, cx| {
                this.save_command(window, cx)
            }))
            .on_action(
                cx.listener(|this, _: &shortcuts::ToggleSidebar, _, cx| this.toggle_sidebar(cx)),
            )
            .on_action(cx.listener(|this, _: &shortcuts::ToggleCode, _, cx| this.toggle_code(cx)))
            .on_action(cx.listener(|this, _: &shortcuts::ToggleAgent, _, cx| this.toggle_agent(cx)))
            .on_action(cx.listener(|this, _: &shortcuts::ToggleHelp, _, cx| this.toggle_help(cx)))
            .on_action(
                cx.listener(|this, _: &shortcuts::BackToModel, _, cx| this.back_to_model(cx)),
            )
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
            .children(tour_frame)
            .children(overlay)
            .children(floating)
            .children(start_over)
            .children(boot_over)
            .children(buttons)
    }
}

#[allow(dead_code)]
fn _unused(_: &App) {}
