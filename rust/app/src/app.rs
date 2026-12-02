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
    resizable::{h_resizable, resizable_panel},
    text::TextView,
};
mod panels;

use soma_core::chat::{ChatItem, ChatLog, ToolState};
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
    display: serde_json::Value,
    /// Parts of the loaded model and whether each is shown.
    parts: Vec<(String, bool)>,
    /// Section: on, axis (0 x, 1 y, 2 z), position 0 to 1, flipped.
    section: (bool, usize, f64, bool),
    explode: f64,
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
            display: serde_json::json!({"edges": true, "wireframe": false, "transparent": false, "axes": false}),
            parts: Vec::new(),
            section: (false, 2, 0.5, false),
            explode: 0.0,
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
                    .timer(std::time::Duration::from_secs(8))
                    .await;
                let _ = cx.update(|cx| cx.quit());
            })
            .detach();
        }
        app
    }

    /// Handles what the viewer reported (ready, loaded, picked, errors).
    fn poll_viewer(&mut self, cx: &mut Context<Self>) {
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
                    self.status = format!(
                        "Viewer: {} part(s), {:.1} x {:.1} x {:.1} mm",
                        parts.len(),
                        size[0],
                        size[1],
                        size[2]
                    )
                    .into();
                    self.parts = parts.into_iter().map(|p| (p, true)).collect();
                    self.section = (false, 2, 0.5, false);
                    self.explode = 0.0;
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
                if ok {
                    if let Some(v) = &this.viewer {
                        v.open_model(cx, &dir);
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
            });
        })
        .detach();
    }

    fn view(&mut self, msg: viewer::ViewerMessage, cx: &mut Context<Self>) {
        if let Some(v) = &self.viewer {
            v.send(cx, &msg);
        }
    }

    fn toggle_display(&mut self, key: &str, cx: &mut Context<Self>) {
        let on = !self.display[key].as_bool().unwrap_or(false);
        self.display[key] = serde_json::Value::Bool(on);
        let change = serde_json::json!({ key: on });
        self.view(viewer::ViewerMessage::Display(change), cx);
        cx.notify();
    }

    fn send_section(&mut self, cx: &mut Context<Self>) {
        let (enabled, axis, offset, flip) = self.section;
        let axis = ["x", "y", "z"][axis].to_string();
        self.view(
            viewer::ViewerMessage::Section {
                enabled,
                axis,
                offset,
                flip,
            },
            cx,
        );
        cx.notify();
    }

    fn set_explode(&mut self, amount: f64, cx: &mut Context<Self>) {
        self.explode = amount.clamp(0.0, 1.0);
        self.view(viewer::ViewerMessage::Explode(self.explode), cx);
        cx.notify();
    }

    /// Parts to switch on and off, section plane, explode.
    fn tools_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div().flex().flex_col().gap_1().p_1().text_xs();
        let mut parts = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .child(div().text_color(muted).child("Parts"));
        for (i, (name, shown)) in self.parts.iter().cloned().enumerate() {
            parts = parts.child(
                Button::new(("part", i))
                    .small()
                    .label(name.clone())
                    .when(shown, |b| b.primary())
                    .when(!shown, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        if let Some(p) = this.parts.get_mut(i) {
                            p.1 = !p.1;
                            let msg = viewer::ViewerMessage::Visibility {
                                name: p.0.clone(),
                                visible: p.1,
                            };
                            this.view(msg, cx);
                            cx.notify();
                        }
                    })),
            );
        }
        let (on, axis, offset, flip) = self.section;
        let mut section = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .items_center()
            .child(div().text_color(muted).child("Section"));
        section = section.child(
            Button::new("section-on")
                .small()
                .label(if on { "On" } else { "Off" })
                .when(on, |b| b.primary())
                .when(!on, |b| b.ghost())
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.section.0 = !this.section.0;
                    this.send_section(cx);
                })),
        );
        for (i, name) in ["X", "Y", "Z"].into_iter().enumerate() {
            section = section.child(
                Button::new(("axis", i))
                    .small()
                    .label(name)
                    .when(axis == i, |b| b.primary())
                    .when(axis != i, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.section.1 = i;
                        this.send_section(cx);
                    })),
            );
        }
        section = section
            .child(
                Button::new("sec-minus")
                    .small()
                    .ghost()
                    .label("-")
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.section.2 = (this.section.2 - 0.1).clamp(0.0, 1.0);
                        this.send_section(cx);
                    })),
            )
            .child(div().child(format!("{:.0}%", offset * 100.0)))
            .child(
                Button::new("sec-plus")
                    .small()
                    .ghost()
                    .label("+")
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.section.2 = (this.section.2 + 0.1).clamp(0.0, 1.0);
                        this.send_section(cx);
                    })),
            )
            .child(
                Button::new("sec-flip")
                    .small()
                    .ghost()
                    .label(if flip { "Flipped" } else { "Flip" })
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.section.3 = !this.section.3;
                        this.send_section(cx);
                    })),
            );
        let mut explode = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .items_center()
            .child(div().text_color(muted).child("Explode"));
        for (i, a) in [0.0, 0.25, 0.5, 1.0].into_iter().enumerate() {
            let active = (self.explode - a).abs() < 1e-9;
            explode = explode.child(
                Button::new(("explode", i))
                    .small()
                    .label(format!("{:.0}%", a * 100.0))
                    .when(active, |b| b.primary())
                    .when(!active, |b| b.ghost())
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.set_explode(a, cx)),
                    ),
            );
        }
        col = col.child(parts).child(section).child(explode);
        col.into_any_element()
    }

    fn viewer_toolbar(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut bar = div().flex().flex_wrap().gap_1().p_1();
        for (i, (label, name)) in [
            ("Fit", ""),
            ("Front", "front"),
            ("Top", "top"),
            ("Right", "right"),
            ("Iso", "iso"),
        ]
        .into_iter()
        .enumerate()
        {
            bar = bar.child(
                Button::new(("view", i))
                    .ghost()
                    .small()
                    .label(label)
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        let msg = if name.is_empty() {
                            viewer::ViewerMessage::Fit
                        } else {
                            viewer::ViewerMessage::View(name.into())
                        };
                        this.view(msg, cx);
                    })),
            );
        }
        bar = bar.child(
            Button::new("markup")
                .small()
                .ghost()
                .label("Markup")
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.view(viewer::ViewerMessage::Markup(true), cx)
                })),
        );
        for (i, (label, key)) in [
            ("Edges", "edges"),
            ("Wire", "wireframe"),
            ("See-through", "transparent"),
            ("Axes", "axes"),
        ]
        .into_iter()
        .enumerate()
        {
            let on = self.display[key].as_bool().unwrap_or(false);
            bar =
                bar.child(
                    Button::new(("display", i))
                        .small()
                        .label(label)
                        .when(on, |b| b.primary())
                        .when(!on, |b| b.ghost())
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.toggle_display(key, cx)
                        })),
                );
        }
        bar.into_any_element()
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
        if text.is_empty() {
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
        self.chat.push_user(&text);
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
                    let r = client.command(&serde_json::json!({"type": "prompt", "message": msg}));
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

    fn chat_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut list = div()
            .id("chat-list")
            .flex()
            .flex_col()
            .gap_1()
            .flex_1()
            .overflow_y_scroll()
            .p_1()
            .text_sm();
        if self.chat.items.is_empty() {
            list = list.child(
                div()
                    .text_color(muted)
                    .child("SOMA AI works in the folder of the open model."),
            );
        }
        for item in &self.chat.items {
            list = list.child(match item {
                ChatItem::User(t) => div().flex().justify_end().child(
                    div()
                        .px_2()
                        .py_1()
                        .rounded_md()
                        .bg(cx.theme().accent)
                        .child(t.clone()),
                ),
                ChatItem::Assistant(t) => div().child(t.clone()),
                ChatItem::Tool {
                    name,
                    state,
                    detail,
                    ..
                } => div().text_xs().text_color(muted).child(format!(
                    "{} {name}{}",
                    match state {
                        ToolState::Running => "...",
                        ToolState::Done => "ok",
                        ToolState::Failed => "failed",
                    },
                    if detail.is_empty() {
                        String::new()
                    } else {
                        format!(
                            ": {}",
                            detail
                                .lines()
                                .next()
                                .unwrap_or("")
                                .chars()
                                .take(80)
                                .collect::<String>()
                        )
                    }
                )),
                ChatItem::Notice(t) => div().text_xs().text_color(muted).child(t.clone()),
                ChatItem::Question {
                    id,
                    method,
                    title,
                    options,
                } => {
                    let mut card = div()
                        .flex()
                        .flex_col()
                        .gap_1()
                        .px_2()
                        .py_1()
                        .rounded_md()
                        .border_1()
                        .border_color(cx.theme().border)
                        .child(title.clone());
                    let mut buttons = div().flex().flex_wrap().gap_1();
                    for (i, o) in options.iter().enumerate() {
                        let (id, method, label) = (id.clone(), method.clone(), o.clone());
                        buttons = buttons.child(
                            Button::new((SharedString::from(format!("q-{id}")), i))
                                .small()
                                .label(o.clone())
                                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                    this.answer_question(&id, &method, &label, cx)
                                })),
                        );
                    }
                    card.child(buttons)
                }
            });
        }
        let status = if self.ai_starting {
            "Starting ..."
        } else if self.chat.running {
            "Working ..."
        } else {
            ""
        };
        div()
            .flex()
            .flex_col()
            .h(px(260.))
            .border_t_1()
            .border_color(cx.theme().border)
            .child(
                div().px_2().py_1().text_xs().text_color(muted).child(
                    div()
                        .flex()
                        .justify_between()
                        .items_center()
                        .child(format!("SOMA AI {status}"))
                        .child(
                            Button::new("ai-history")
                                .ghost()
                                .small()
                                .label("Earlier")
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    if this.sessions.is_some() {
                                        this.sessions = None;
                                        cx.notify();
                                    } else {
                                        this.open_sessions(cx);
                                    }
                                })),
                        )
                        .child(
                            Button::new("ai-model")
                                .ghost()
                                .small()
                                .label("Model")
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    if this.models.is_some() {
                                        this.models = None;
                                        cx.notify();
                                    } else {
                                        this.open_model_menu(cx);
                                    }
                                })),
                        ),
                ),
            )
            .child(if let Some(list) = &self.sessions {
                let mut menu = div()
                    .id("session-menu")
                    .flex()
                    .flex_col()
                    .gap_1()
                    .flex_1()
                    .overflow_y_scroll()
                    .p_1();
                if list.is_empty() {
                    menu = menu.child(
                        div()
                            .text_xs()
                            .text_color(muted)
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
                        Button::new(("session", i))
                            .small()
                            .ghost()
                            .label(label)
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.pick_session(path.clone(), cx)
                            })),
                    );
                }
                menu.into_any_element()
            } else {
                match &self.models {
                    Some(list) => {
                        let mut menu = div()
                            .id("model-menu")
                            .flex()
                            .flex_col()
                            .gap_1()
                            .flex_1()
                            .overflow_y_scroll()
                            .p_1();
                        if list.is_empty() {
                            menu = menu.child(
                                div()
                                    .text_xs()
                                    .text_color(muted)
                                    .child("No models: sign in first (Settings > SOMA AI)."),
                            );
                        }
                        for (i, (p, id, name)) in list.iter().enumerate() {
                            let (p, id) = (p.clone(), id.clone());
                            menu = menu.child(
                                Button::new(("model", i))
                                    .small()
                                    .ghost()
                                    .label(format!("{name} ({p})"))
                                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                        this.pick_model(&p, &id, cx)
                                    })),
                            );
                        }
                        menu
                    }
                    None => list,
                }
                .into_any_element()
            })
            .child(div().p_1().child(Input::new(&self.chat_input)))
            .into_any_element()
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
    }

    fn open_file(&mut self, rel: &str, window: &mut Window, cx: &mut Context<Self>) {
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

    fn left_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut col = div()
            .flex()
            .flex_col()
            .size_full()
            .p_2()
            .gap_1()
            .overflow_hidden();
        match &self.model {
            None => {
                col = col
                    .child(
                        div().flex().gap_2().child(
                            Button::new("new")
                                .primary()
                                .small()
                                .label("New model")
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.new_model(window, cx)
                                })),
                        ),
                    )
                    .children(self.tutorial_card(cx))
                    .child(
                        div()
                            .flex()
                            .gap_2()
                            .child(
                                Button::new("openfile")
                                    .small()
                                    .label("Open file ...")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.open_file_dialog(window, cx)
                                    })),
                            )
                            .child(
                                Button::new("openfolder")
                                    .small()
                                    .label("Open folder ...")
                                    .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                        this.open_folder_dialog(window, cx)
                                    })),
                            ),
                    )
                    .child(div().text_color(muted).text_xs().child("Recent"));
                for (i, p) in self.projects.iter().enumerate() {
                    let id = p.id.clone();
                    col = col.child(
                        Button::new(("recent", i))
                            .ghost()
                            .small()
                            .label(if p.missing {
                                format!("{} (missing)", p.name)
                            } else {
                                p.name.clone()
                            })
                            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                                this.open_model(&id, window, cx)
                            })),
                    );
                }
            }
            Some(m) => {
                col = col.child(
                    div()
                        .flex()
                        .justify_between()
                        .items_center()
                        .child(div().child(m.name.clone()))
                        .child(
                            Button::new("close")
                                .ghost()
                                .small()
                                .label("Close")
                                .on_click(
                                    cx.listener(|this, _: &ClickEvent, _, cx| this.close_model(cx)),
                                ),
                        ),
                );
                let mut rows = Vec::new();
                Self::rows(&m.tree, &m.expanded, 0, &mut rows);
                let current = m.file.clone();
                for (i, (depth, n)) in rows.into_iter().enumerate() {
                    let path = n.path.clone();
                    let marker = if n.dir {
                        if m.expanded.contains(&n.path) {
                            "v "
                        } else {
                            "> "
                        }
                    } else {
                        "  "
                    };
                    let selected = current.as_deref() == Some(n.path.as_str());
                    let row = div()
                        .id(("file", i))
                        .pl(px(8. * depth as f32))
                        .px_1()
                        .rounded_sm()
                        .cursor_pointer()
                        .text_sm()
                        .when(selected, |d| d.bg(cx.theme().accent))
                        .child(format!("{marker}{}", n.name))
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            if n.dir {
                                this.toggle_dir(&path, cx)
                            } else {
                                this.open_file(&path, window, cx)
                            }
                        }));
                    col = col.child(row);
                }
            }
        }
        col.into_any_element()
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

    /// Settings page: the values of `settings.json`, changed one click at a time.
    fn settings_panel(&mut self, cx: &mut Context<Self>) -> AnyElement {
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

    fn bottom_bar(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = cx.theme().muted_foreground;
        let mut versions = div()
            .flex()
            .gap_3()
            .text_xs()
            .text_color(muted)
            .overflow_hidden();
        if let Some(m) = &self.model {
            versions = versions.child(div().child("Versions"));
            for (i, c) in m.versions.iter().rev().take(6).enumerate() {
                let hash = c.hash.clone();
                versions = versions.child(
                    Button::new(("version", i))
                        .ghost()
                        .small()
                        .label(format!("{} {}", c.short, c.subject))
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.restore_version(hash.clone(), window, cx)
                        })),
                );
            }
        }
        div()
            .flex()
            .flex_col()
            .px_2()
            .py_1()
            .gap_1()
            .border_t_1()
            .border_color(cx.theme().border)
            .child(versions)
            .child(
                div()
                    .flex()
                    .justify_between()
                    .items_center()
                    .child(div().text_xs().child(self.status.clone()))
                    .child(
                        div()
                            .flex()
                            .gap_1()
                            .child(
                                Button::new("page-anim")
                                    .ghost()
                                    .small()
                                    .label("Animations")
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.show_page(panels::Page::Animations, cx)
                                    })),
                            )
                            .child(
                                Button::new("page-drawings")
                                    .ghost()
                                    .small()
                                    .label("Drawings")
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.show_page(panels::Page::Drawings, cx)
                                    })),
                            )
                            .child(
                                Button::new("page-components")
                                    .ghost()
                                    .small()
                                    .label("Components")
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.show_page(panels::Page::Components, cx)
                                    })),
                            )
                            .child(
                                Button::new("page-skills")
                                    .ghost()
                                    .small()
                                    .label("Skills")
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.settings_open = false;
                                        this.page = if this.page == Some(panels::Page::Skills) {
                                            None
                                        } else {
                                            Some(panels::Page::Skills)
                                        };
                                        cx.notify();
                                    })),
                            )
                            .child(
                                Button::new("page-help")
                                    .ghost()
                                    .small()
                                    .label("Help")
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.settings_open = false;
                                        this.page = if this.page == Some(panels::Page::Help) {
                                            None
                                        } else {
                                            Some(panels::Page::Help)
                                        };
                                        cx.notify();
                                    })),
                            )
                            .child(
                                Button::new("settings")
                                    .ghost()
                                    .small()
                                    .label(if self.settings_open {
                                        "Close settings"
                                    } else {
                                        "Settings"
                                    })
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.settings_open = !this.settings_open;
                                        this.page = None;
                                        cx.notify();
                                    })),
                            ),
                    ),
            )
            .into_any_element()
    }
}

impl Render for SomaApp {
    fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let left = self.left_panel(cx);
        let center = if self.settings_open {
            self.settings_panel(cx)
        } else {
            match self.page {
                Some(panels::Page::Help) => self.help_panel(window, cx),
                Some(panels::Page::Skills) => self.skills_panel(cx),
                Some(panels::Page::Animations) => self.anim_panel(cx),
                Some(panels::Page::Drawings) => self.drawings_panel(cx),
                Some(panels::Page::Components) => self.components_panel(cx),
                None => self.center_panel(window, cx),
            }
        };
        let toolbar = self.viewer_toolbar(cx);
        let tools = self.tools_panel(cx);
        let chat = self.chat_panel(cx);
        let viewer = match &self.viewer {
            Some(v) => div()
                .size_full()
                .flex()
                .flex_col()
                .child(toolbar)
                .child(tools)
                .child(div().flex_1().child(v.view.clone()))
                .child(chat)
                .into_any_element(),
            None => div()
                .child("The viewer could not start on this system.")
                .into_any_element(),
        };
        let bottom = self.bottom_bar(cx);
        let decision = self.decision_bar(cx);
        let tour = self.tour_card(cx);
        // Narrow windows (phones, split screens) show one area at a time with a tab bar
        let compact = window.viewport_size().width < px(800.);
        if let Some(v) = &self.viewer {
            // a native webview is not part of the element tree: hide it when its tab is not shown
            let visible = !compact || self.compact_tab == 2;
            v.view.update(cx, |wv, _| {
                if wv.visible() != visible {
                    if visible { wv.show() } else { wv.hide() }
                }
            });
        }
        let body = if compact {
            let mut tabs = div()
                .flex()
                .gap_1()
                .p_1()
                .border_b_1()
                .border_color(cx.theme().border);
            for (i, label) in ["Files", "Editor", "Viewer and chat"]
                .into_iter()
                .enumerate()
            {
                tabs = tabs.child(
                    Button::new(("compact-tab", i))
                        .small()
                        .label(label)
                        .when(self.compact_tab == i, |b| b.primary())
                        .when(self.compact_tab != i, |b| b.ghost())
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.compact_tab = i;
                            cx.notify();
                        })),
                );
            }
            let shown = match self.compact_tab {
                0 => left,
                1 => center,
                _ => viewer,
            };
            div()
                .size_full()
                .flex()
                .flex_col()
                .child(tabs)
                .child(div().flex_1().overflow_hidden().child(shown))
                .into_any_element()
        } else {
            h_resizable("main")
                .child(resizable_panel().size(px(240.)).child(left))
                .child(resizable_panel().child(center))
                .child(resizable_panel().size(px(380.)).child(viewer))
                .into_any_element()
        };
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
                this.settings_open = false;
                this.page = Some(panels::Page::Skills);
                cx.notify();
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
            .child(div().flex_1().overflow_hidden().child(body))
            .children(decision)
            .children(tour)
            .child(bottom)
    }
}

#[allow(dead_code)]
fn _unused(_: &App) {}
