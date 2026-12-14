//! External agents, the part that needs the window (ISSUES I-039): start flags of a window an agent asked for
//! (`--soma-window`, `--soma-headless`, `--soma-open=`, `--soma-new=`), headless windows with their idle close, `show`,
//! `save` and `screenshot` from outside, and the note that an agent is working. `external_bridge.rs` is the connection
//! service on its own thread; it only queues commands here, and `SomaApp::ext_cmds_tick` (the UI thread, ten times a
//! second) carries them out and answers. Mirrors `app/src/main/external.ts` and the window parts of `main.ts`.

use super::{Decision, SomaApp};
use crate::viewer::{self, ViewerMessage};
use gpui::{Context, Window};
use serde_json::{Value, json};
use soma_core::projects;
use std::collections::{HashMap, VecDeque};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::mpsc::Sender;
use std::sync::{Mutex, OnceLock};
use std::time::{Duration, Instant};

// ---- Start flags -------------------------------------------------------------------------------------------------------

/// What the command line asks for. `bridge.py` starts a window as `[exe, --soma-window, (--soma-headless),
/// --soma-open=<path> | --soma-new=<name>]`; a model file as a plain argument is the system's "open with".
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct StartArgs {
    pub own_window: bool,
    /// Works without showing itself until `show` (only for a window of its own, as in the original).
    pub headless: bool,
    /// `--soma-open=`: a `.soma` file or a folder.
    pub open: Option<String>,
    /// `--soma-new=`: the name of a new model (only for a window of its own).
    pub new: Option<String>,
    /// A model file given as a plain argument.
    pub file: Option<PathBuf>,
}

pub fn parse_start_args<I: IntoIterator<Item = String>>(args: I) -> StartArgs {
    let mut a = StartArgs::default();
    for arg in args {
        if arg == "--soma-window" {
            a.own_window = true;
        } else if arg == "--soma-headless" {
            a.headless = true;
        } else if let Some(p) = arg.strip_prefix("--soma-open=") {
            if !p.is_empty() {
                a.open = Some(p.to_string());
            }
        } else if let Some(n) = arg.strip_prefix("--soma-new=") {
            a.new = Some(n.to_string());
        } else if !arg.starts_with('-') && projects::is_model_file(&arg) && a.file.is_none() {
            a.file = Some(PathBuf::from(arg));
        }
    }
    a.headless &= a.own_window;
    if !a.own_window {
        a.new = None;
    }
    a
}

/// The flags of this process, read once.
pub fn start_args() -> &'static StartArgs {
    static ARGS: OnceLock<StartArgs> = OnceLock::new();
    ARGS.get_or_init(|| parse_start_args(std::env::args().skip(1)))
}

/// Whether the first window is created without being shown. Used by `main.rs`.
pub fn headless_start() -> bool {
    start_args().headless
}

/// The command line that starts another LazyCAD window of this program: a model file or folder, or a new model.
pub fn spawn_args(target: &str, create: bool, headless: bool) -> Vec<String> {
    let mut v = vec!["--soma-window".to_string()];
    if headless {
        v.push("--soma-headless".into());
    }
    v.push(format!(
        "{}{target}",
        if create {
            "--soma-new="
        } else {
            "--soma-open="
        }
    ));
    v
}

// ---- Idle close of a headless window -----------------------------------------------------------------------------------

/// A headless window nobody asked anything of for a while ends. The time counts from the end of the last request and never
/// runs while one is busy (a video can take longer than the limit). Times are passed in so the rule is testable.
#[derive(Debug, Clone)]
pub struct Idle {
    limit: Duration,
    last: Instant,
    busy: u32,
}

impl Idle {
    pub fn new(limit: Duration, now: Instant) -> Self {
        Idle {
            limit,
            last: now,
            busy: 0,
        }
    }
    pub fn begin(&mut self, now: Instant) {
        self.busy += 1;
        self.last = now;
    }
    pub fn end(&mut self, now: Instant) {
        self.busy = self.busy.saturating_sub(1);
        self.last = now;
    }
    pub fn expired(&self, now: Instant) -> bool {
        self.busy == 0 && now.saturating_duration_since(self.last) >= self.limit
    }
}

/// 15 minutes, `SOMA_HEADLESS_IDLE_S` overrides it (the tests).
fn idle_limit() -> Duration {
    let s = std::env::var("SOMA_HEADLESS_IDLE_S")
        .ok()
        .and_then(|v| v.parse::<u64>().ok())
        .filter(|s| *s > 0)
        .unwrap_or(15 * 60);
    Duration::from_secs(s)
}

// ---- The note "an external agent is working" ---------------------------------------------------------------------------

/// What an agent's request is called in the note; other routes get the general text.
pub fn note_text(route: &str) -> String {
    let what = match route {
        "screenshot" => crate::i18n::tr("looks at this window"),
        "save" => crate::i18n::tr("saves the model"),
        "show" => crate::i18n::tr("shows you the model"),
        "open" => crate::i18n::tr("opens a model in a new window"),
        "new" => crate::i18n::tr("creates a new model in a new window"),
        _ => crate::i18n::tr("works with LazyCAD"),
    };
    crate::tf!(
        "An external agent {}. Settings \u{203a} General \u{203a} External agents turns this off.",
        what
    )
}

/// Once a minute at most: an agent takes many steps in a row. Renders have their own notice, status is no work.
#[derive(Debug, Default)]
pub struct NoteThrottle {
    shown: Option<Instant>,
}

impl NoteThrottle {
    pub fn allow(&mut self, route: &str, now: Instant) -> bool {
        if route == "render" || route == "status" {
            return false;
        }
        if self
            .shown
            .is_some_and(|s| now.saturating_duration_since(s) < Duration::from_secs(60))
        {
            return false;
        }
        self.shown = Some(now);
        true
    }
}

// ---- State shared with the connection service -------------------------------------------------------------------------

pub type ExtResult = Result<Value, String>;

pub enum Cmd {
    Reveal(Sender<ExtResult>),
    Save {
        target: Option<String>,
        reply: Sender<ExtResult>,
    },
    Screenshot {
        rid: u64,
        reply: Sender<ExtResult>,
    },
}

struct PendingSave {
    zip: PathBuf,
    started: std::time::SystemTime,
    answered_at: Option<Instant>,
    reply: Sender<ExtResult>,
}

pub struct Shared {
    pub headless: AtomicBool,
    pub focused: AtomicBool,
    pub idle: Mutex<Idle>,
    pub open_error: Mutex<Option<String>>,
    note: Mutex<(NoteThrottle, Option<String>)>,
    queue: Mutex<VecDeque<Cmd>>,
    screenshots: Mutex<HashMap<u64, Sender<ExtResult>>>,
    pending_save: Mutex<Option<PendingSave>>,
    next_rid: AtomicU64,
    started: Instant,
}

pub fn shared() -> &'static Shared {
    static S: OnceLock<Shared> = OnceLock::new();
    S.get_or_init(|| Shared {
        headless: AtomicBool::new(start_args().headless),
        focused: AtomicBool::new(false),
        idle: Mutex::new(Idle::new(idle_limit(), Instant::now())),
        open_error: Mutex::new(None),
        note: Mutex::new((NoteThrottle::default(), None)),
        queue: Mutex::new(VecDeque::new()),
        screenshots: Mutex::new(HashMap::new()),
        pending_save: Mutex::new(None),
        next_rid: AtomicU64::new(1),
        started: Instant::now(),
    })
}

impl Shared {
    pub fn push(&self, c: Cmd) {
        self.queue.lock().unwrap().push_back(c);
    }
    pub fn next_rid(&self) -> u64 {
        self.next_rid.fetch_add(1, Ordering::SeqCst)
    }
    /// An agent request arrived: keep the headless window alive, and maybe tell the person.
    pub fn request_begins(&self, route: &str, external: bool) {
        if route == "status" {
            return;
        }
        self.idle.lock().unwrap().begin(Instant::now());
        if external && !self.headless.load(Ordering::SeqCst) {
            let mut n = self.note.lock().unwrap();
            if n.0.allow(route, Instant::now()) {
                n.1 = Some(note_text(route));
            }
        }
    }
    pub fn request_ends(&self, route: &str) {
        if route != "status" {
            self.idle.lock().unwrap().end(Instant::now());
        }
    }
    pub fn set_open_error(&self, why: String) {
        eprintln!("[soma] The model this window was started for did not open: {why}");
        *self.open_error.lock().unwrap() = Some(why);
    }
}

/// Waits for the shell's answer to a queued command.
pub fn ask(c: impl FnOnce(Sender<ExtResult>) -> Cmd, wait: Duration) -> ExtResult {
    let (tx, rx) = std::sync::mpsc::channel();
    shared().push(c(tx));
    rx.recv_timeout(wait)
        .map_err(|_| crate::i18n::tr("The LazyCAD window did not answer in time.").to_string())?
}

/// The picture of the viewer as the `screenshot` route returns it: raw base64 PNG, at most 1600 pixels wide (a
/// high-resolution screen gives more than an agent needs, and it is slow to send).
pub fn screenshot_reply(png: &[u8], width: u64, height: u64, visible: bool) -> Value {
    use base64::Engine as _;
    json!({
        "ok": true,
        "png": base64::engine::general_purpose::STANDARD.encode(png),
        "width": width, "height": height, "visible": visible,
        "note": crate::i18n::tr("The 3D view of the LazyCAD window (the menus and panels are not part of the picture)."),
    })
}

// ---- The shell side ---------------------------------------------------------------------------------------------------

impl SomaApp {
    /// Starts what the command line asked for (`--soma-open=`, `--soma-new=`). False when nothing was asked.
    pub(super) fn external_startup(&mut self, window: &mut Window, cx: &mut Context<Self>) -> bool {
        let a = start_args();
        if let Some(target) = &a.open {
            self.ext_open_target(Path::new(target), window, cx);
            return true;
        }
        if let Some(name) = &a.new {
            self.new_model_named(&model_name(name), window, cx);
            if self.model.is_none() {
                shared().set_open_error(self.status.to_string());
            }
            return true;
        }
        false
    }

    /// A `.soma` file, a folder of the person, or a working folder of the app itself (an agent shows a model it worked on):
    /// that one is the known project, not a folder to register.
    fn ext_open_target(&mut self, target: &Path, window: &mut Window, cx: &mut Context<Self>) {
        if target.is_dir() {
            let id = target
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_default();
            let inside_workspaces = target
                .parent()
                .is_some_and(|p| soma_core::packages::same_path(p, &self.ws.dirs.workspaces()));
            if inside_workspaces && soma_core::workspace::is_project_id(&id) {
                self.open_model(&id, window, cx);
            } else {
                self.open_folder(target, window, cx);
            }
        } else if target.is_file() && projects::is_model_file(&target.to_string_lossy()) {
            self.open_model_file(target, window, cx);
        } else {
            self.say(crate::tf!("Not a LazyCAD model: {}", target.display()), cx);
        }
        if self.model.is_none() && self.decision.is_none() {
            shared().set_open_error(crate::tf!(
                "{} did not open: {}",
                target.display(),
                self.status
            ));
        }
    }

    /// The UI thread's half of the connection service, ten times a second (called from `bridge_tick`).
    pub(super) fn ext_cmds_tick(&mut self, cx: &mut Context<Self>) {
        let sh = shared();
        let now = Instant::now();
        let headless = sh.headless.load(Ordering::SeqCst);
        // Failed start of a window nobody sees: it ends after a while (the status route says why in the meantime)
        if headless
            && self.model.is_none()
            && self.decision.is_none()
            && sh.open_error.lock().unwrap().is_some()
            && now.saturating_duration_since(sh.started) > Duration::from_secs(20)
        {
            eprintln!("[soma] headless window without a model, closing");
            cx.quit();
            return;
        }
        // A question for the person (replace a file ...) in a window nobody sees: show it first
        let ask = headless && self.decision.is_some();
        let idle = headless && sh.idle.lock().unwrap().expired(now);
        let note = sh.note.lock().unwrap().1.take();
        let has_cmd = !sh.queue.lock().unwrap().is_empty();
        let pending = sh.pending_save.lock().unwrap().is_some();
        if let Some(n) = note {
            self.say(n, cx);
        }
        if !(ask || idle || has_cmd || pending) {
            return;
        }
        self.ext_with_window(cx, move |this, window, cx| {
            if idle {
                this.ext_idle_close(cx);
                return;
            }
            if ask {
                this.ext_reveal(window, cx);
            }
            this.ext_drain(window, cx);
            this.ext_pending_save_tick(cx);
        });
    }

    fn ext_idle_close(&mut self, cx: &mut Context<Self>) {
        eprintln!("[soma] headless window unused, closing");
        if let Some(m) = &self.model {
            // the open lock would otherwise stay until it goes stale; the model stays among the recent ones
            self.lock().mark_closed(&m.id);
        }
        cx.quit();
    }

    /// Shows the window and brings it to the front; a headless window becomes a normal one for good.
    fn ext_reveal(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let sh = shared();
        if sh.headless.swap(false, Ordering::SeqCst) {
            eprintln!("[soma] headless window shown");
        }
        window.activate_window();
        cx.activate(true);
        cx.notify();
    }

    fn ext_drain(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let sh = shared();
        sh.focused
            .store(window.is_window_active(), Ordering::SeqCst);
        loop {
            let Some(c) = sh.queue.lock().unwrap().pop_front() else {
                break;
            };
            match c {
                Cmd::Reveal(tx) => {
                    self.ext_reveal(window, cx);
                    let _ = tx.send(Ok(json!({})));
                }
                Cmd::Save { target, reply } => self.ext_save(target, reply, window, cx),
                Cmd::Screenshot { rid, reply } => {
                    let Some(v) = &self.viewer else {
                        let _ =
                            reply.send(Err(crate::i18n::tr("The viewer is not running.").into()));
                        continue;
                    };
                    sh.screenshots.lock().unwrap().insert(rid, reply);
                    v.send(
                        cx,
                        &ViewerMessage::Raw(json!({"type": "capture", "rid": rid})),
                    );
                }
            }
        }
    }

    /// The viewer's `capture_done`: `{rid, data (PNG data URL), width, height, error}`.
    pub(super) fn capture_done(&mut self, msg: &Value) {
        let rid = msg["rid"].as_u64().unwrap_or(0);
        let Some(tx) = shared().screenshots.lock().unwrap().remove(&rid) else {
            return;
        };
        let r = match (
            msg["data"].as_str().and_then(viewer::decode_data_url),
            msg["error"].as_str(),
        ) {
            (Some(png), _) if !png.is_empty() => Ok(screenshot_reply(
                &png,
                msg["width"].as_u64().unwrap_or(0),
                msg["height"].as_u64().unwrap_or(0),
                !shared().headless.load(Ordering::SeqCst),
            )),
            (_, Some(e)) => Err(e.to_string()),
            _ => Err(crate::i18n::tr("The viewer sent no picture.").into()),
        };
        let _ = tx.send(r);
    }

    // ---- save from outside --------------------------------------------------------------------------------------------

    /// The file this model came from or went to, if it is still there to save to.
    fn ext_known_zip(&self, id: &str) -> Option<PathBuf> {
        self.ws
            .get_app_state(id)
            .get("zipPath")
            .and_then(|v| v.as_str())
            .map(PathBuf::from)
            .filter(|p| {
                p.parent().is_some_and(|d| d.exists())
                    && projects::is_model_file(&p.to_string_lossy())
            })
    }

    fn ext_save(
        &mut self,
        target: Option<String>,
        reply: Sender<ExtResult>,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let Some(m) = &self.model else {
            let _ = reply.send(Err(crate::i18n::tr(
                "No model is open in this LazyCAD window.",
            )
            .into()));
            return;
        };
        let id = m.id.clone();
        if self.ws.is_folder_project(&id) {
            let _ = reply.send(Err(
                crate::i18n::tr("This model is a folder opened in LazyCAD: its files are the model and are saved in place, there is no file to save.").into(),
            ));
            return;
        }
        match target
            .map(|t| PathBuf::from(projects::model_path(&t)))
            .or_else(|| self.ext_known_zip(&id))
        {
            Some(zip) => self.ext_save_to(id, zip, reply, window, cx),
            None => {
                // Never saved: the person says where, in the window they now see
                self.ext_reveal(window, cx);
                let name = format!(
                    "{}{}",
                    projects::safe_file_name(
                        &self
                            .model
                            .as_ref()
                            .map_or_else(String::new, |m| m.name.clone())
                    ),
                    projects::MODEL_EXT
                );
                let start = std::env::var_os("HOME")
                    .map(PathBuf::from)
                    .unwrap_or_default();
                let rx = cx.prompt_for_new_path(&start, Some(&name));
                cx.spawn_in(window, async move |this, cx| match rx.await {
                    Ok(Ok(Some(chosen))) => {
                        let zip = PathBuf::from(projects::model_path(&chosen.to_string_lossy()));
                        let _ = this.update_in(cx, |this, window, cx| {
                            let stem = zip
                                .file_stem()
                                .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
                            this.ws.rename_project(&id, &stem);
                            this.ext_save_to(id.clone(), zip, reply, window, cx);
                        });
                    }
                    _ => {
                        let _ = reply.send(Ok(json!({"cancelled": true})));
                    }
                })
                .detach();
            }
        }
    }

    fn ext_save_to(
        &mut self,
        id: String,
        zip: PathBuf,
        reply: Sender<ExtResult>,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        match projects::check_save_target(&self.ws, &id, &zip) {
            projects::SaveCheck::Clear => self.ext_run_save(id, zip, reply, cx),
            projects::SaveCheck::Confirm {
                message, detail, ..
            } => {
                // A file that was saved elsewhere is never replaced unasked: the person answers in the window. The save
                // runs through the same buttons as a save they started; this side waits for the file to appear.
                self.ext_reveal(window, cx);
                *shared().pending_save.lock().unwrap() = Some(PendingSave {
                    zip: zip.clone(),
                    started: std::time::SystemTime::now(),
                    answered_at: None,
                    reply,
                });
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

    fn ext_run_save(
        &mut self,
        id: String,
        zip: PathBuf,
        reply: Sender<ExtResult>,
        cx: &mut Context<Self>,
    ) {
        self.say(crate::i18n::tr("Saving ..."), cx);
        let dirs = self.ws.dirs.clone();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    let ws = soma_core::workspace::Workspace::new(dirs, super::SOMA_VERSION);
                    projects::save_model(&ws, &id, &zip, false).map(|r| (r, zip))
                })
                .await;
            let _ = this.update(cx, |this, cx| match r {
                Ok((r, zip)) => {
                    if let Some(m) = &mut this.model {
                        m.versions = soma_core::git::GitRepo::new(&m.dir).log(100);
                    }
                    this.say(crate::tf!("Saved {}", zip.display()), cx);
                    let _ = reply.send(Ok(json!({
                        "zipPath": zip.to_string_lossy(), "warnings": r.warnings,
                        "files": r.files, "bytes": r.bytes,
                    })));
                }
                Err(e) => {
                    this.say(e.clone(), cx);
                    let _ = reply.send(Err(e));
                }
            });
        })
        .detach();
    }

    /// The person answered the "replace this file?" question of a save an agent asked for: yes shows as the file being
    /// written, no as nothing happening, which counts as cancelled after a short wait.
    fn ext_pending_save_tick(&mut self, _cx: &mut Context<Self>) {
        let mut g = shared().pending_save.lock().unwrap();
        let Some(p) = g.as_mut() else { return };
        if self.decision.is_some() {
            return;
        }
        let answered = *p.answered_at.get_or_insert_with(Instant::now);
        let written = std::fs::metadata(&p.zip)
            .and_then(|m| m.modified())
            .is_ok_and(|t| t >= p.started);
        if written {
            let p = g.take().unwrap();
            let _ = p.reply.send(Ok(
                json!({"zipPath": p.zip.to_string_lossy(), "warnings": []}),
            ));
        } else if answered.elapsed() > Duration::from_secs(20) {
            let p = g.take().unwrap();
            let _ = p.reply.send(Ok(json!({"cancelled": true})));
        }
    }
}

/// Model name for a new model: one line, at most 80 characters (`external.ts` modelName).
fn model_name(raw: &str) -> String {
    soma_core::somaai_external::model_name(&Value::String(raw.to_string()))
        .unwrap_or_else(|| crate::i18n::tr("New model").into())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn v(a: &[&str]) -> StartArgs {
        parse_start_args(a.iter().map(|s| s.to_string()))
    }

    #[test]
    fn start_flags_are_read_like_the_original() {
        assert_eq!(v(&[]), StartArgs::default());
        let a = v(&["--soma-window", "--soma-headless", "--soma-open=/m/x.soma"]);
        assert!(a.own_window && a.headless);
        assert_eq!(a.open.as_deref(), Some("/m/x.soma"));
        // the flag itself is not a model file even though it ends in .soma
        assert_eq!(a.file, None);
        let a = v(&["--soma-window", "--soma-new=Wall bracket"]);
        assert_eq!(a.new.as_deref(), Some("Wall bracket"));
        assert!(!a.headless);
        // headless and new only count for a window of its own
        let a = v(&["--soma-headless", "--soma-new=x"]);
        assert!(!a.headless && a.new.is_none());
        // the system's "open with"
        assert_eq!(v(&["/m/y.soma"]).file, Some(PathBuf::from("/m/y.soma")));
        assert_eq!(v(&["--soma-open="]).open, None);
    }

    #[test]
    fn spawn_args_round_trip_through_the_parser() {
        let a = parse_start_args(spawn_args("/m/a folder", false, true));
        assert!(a.own_window && a.headless);
        assert_eq!(a.open.as_deref(), Some("/m/a folder"));
        let a = parse_start_args(spawn_args("Bracket", true, false));
        assert_eq!(a.new.as_deref(), Some("Bracket"));
        assert!(!a.headless);
    }

    #[test]
    fn a_headless_window_ends_only_when_idle_and_not_busy() {
        let t0 = Instant::now();
        let mut i = Idle::new(Duration::from_secs(900), t0);
        assert!(!i.expired(t0 + Duration::from_secs(899)));
        assert!(i.expired(t0 + Duration::from_secs(900)));
        // a request keeps it alive however long it takes, and the limit counts from its end
        i.begin(t0 + Duration::from_secs(10));
        assert!(!i.expired(t0 + Duration::from_secs(5000)));
        i.end(t0 + Duration::from_secs(5000));
        assert!(!i.expired(t0 + Duration::from_secs(5899)));
        assert!(i.expired(t0 + Duration::from_secs(5900)));
    }

    #[test]
    fn the_agent_note_is_shown_once_a_minute_and_not_for_status_or_render() {
        let t0 = Instant::now();
        let mut n = NoteThrottle::default();
        assert!(!n.allow("status", t0));
        assert!(!n.allow("render", t0));
        assert!(n.allow("save", t0));
        assert!(!n.allow("show", t0 + Duration::from_secs(59)));
        assert!(n.allow("show", t0 + Duration::from_secs(60)));
        assert_eq!(
            note_text("save"),
            "An external agent saves the model. Settings \u{203a} General \u{203a} External agents turns this off."
        );
        assert!(note_text("other").contains("works with LazyCAD"));
    }

    #[test]
    fn the_screenshot_reply_has_the_shape_soma_mcp_reads() {
        let r = screenshot_reply(&[0x89, 0x50], 640, 400, true);
        assert_eq!(r["ok"], true);
        assert_eq!(r["png"], "iVA=");
        assert_eq!(
            (r["width"].as_u64(), r["height"].as_u64()),
            (Some(640), Some(400))
        );
        assert_eq!(r["visible"], true);
    }

    #[test]
    fn requests_keep_the_idle_clock_and_status_does_not() {
        let sh = shared();
        sh.request_begins("status", true);
        assert_eq!(sh.idle.lock().unwrap().busy, 0);
        sh.request_begins("render", true);
        assert_eq!(sh.idle.lock().unwrap().busy, 1);
        sh.request_ends("render");
        assert_eq!(sh.idle.lock().unwrap().busy, 0);
    }
}
