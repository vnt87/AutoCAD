//! Wires `soma_core::somaai_external` into the window: the connection service for `soma render` and external agents
//! (`bridge.ts`, `external.ts`). The service answers on its own thread, so it only sees a snapshot of the window
//! (`Snapshot`) that the shell refreshes. What only the window can do (show, save, screenshot, headless) is queued for
//! `external_cmds.rs` and answered by the UI thread (ISSUES I-039).

use super::SomaApp;
use super::external_cmds::{self, Cmd, shared};
use gpui::Context;
use serde_json::{Value, json};
use soma_core::somaai_external::{
    Bridge, BridgeModel, ExternalHost, Handler, NewWindow, handle_external,
};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};

#[derive(Clone, Default)]
pub struct Snapshot {
    pub model: Option<BridgeModel>,
}

#[derive(Default)]
pub struct BridgeUi {
    pub running: Option<Arc<Bridge>>,
    pub error: Option<String>,
    snapshot: Arc<Mutex<Snapshot>>,
    tried: bool,
    ticks: u32,
    published: Option<String>,
    allowed: Option<bool>,
}

struct AppHost {
    snapshot: Arc<Mutex<Snapshot>>,
    exe: PathBuf,
}

impl ExternalHost for AppHost {
    fn headless(&self) -> bool {
        shared().headless.load(std::sync::atomic::Ordering::SeqCst)
    }

    fn model_dir(&self) -> Option<String> {
        self.snapshot
            .lock()
            .unwrap()
            .model
            .as_ref()
            .map(|m| m.dir.clone())
    }

    fn status(&self) -> Value {
        let m = self.snapshot.lock().unwrap().model.clone();
        let sh = shared();
        let headless = self.headless();
        let mut v = json!({
            "ok": true, "pid": std::process::id(), "version": super::SOMA_VERSION,
            // A window cannot be minimized from here (GPUI has no query for it): reported as not minimized
            "window": {"visible": !headless, "minimized": false,
                       "focused": sh.focused.load(std::sync::atomic::Ordering::SeqCst), "headless": headless},
            "model": m.as_ref().map(|m| json!({"id": m.id, "name": m.name, "dir": m.dir, "folder": m.folder, "file": m.file})),
        });
        // Why the model this window was started for did not open: an agent waiting for it hears at once
        if m.is_none() {
            if let Some(e) = sh.open_error.lock().unwrap().clone() {
                v["openError"] = json!(e);
            }
        }
        v
    }

    /// Another LazyCAD window is another process of this program with `--soma-window` and the model (`.soma` file or folder)
    /// or the name of a new model; headless windows start without showing themselves.
    fn new_window(&self, what: NewWindow, headless: bool) -> Option<u32> {
        let (target, create) = match what {
            NewWindow::Open(t) => {
                let p = std::path::Path::new(&t);
                let ok = p.is_dir() || (p.is_file() && soma_core::projects::is_model_file(&t));
                if !ok {
                    return None;
                }
                (t, false)
            }
            NewWindow::Create(n) => (n, true),
        };
        let mut cmd = std::process::Command::new(&self.exe);
        cmd.args(external_cmds::spawn_args(&target, create, headless))
            .stdin(std::process::Stdio::null())
            .stdout(std::process::Stdio::null())
            .stderr(std::process::Stdio::null());
        // The new window must outlive this one (an agent may start it and this window close)
        #[cfg(unix)]
        {
            use std::os::unix::process::CommandExt as _;
            cmd.process_group(0);
        }
        eprintln!(
            "[soma] new{} window for {}{target}",
            if headless { " headless" } else { "" },
            if create { "a new model " } else { "" }
        );
        cmd.spawn().ok().map(|c| c.id())
    }

    fn reveal(&self) {
        let _ = external_cmds::ask(Cmd::Reveal, std::time::Duration::from_secs(5));
    }

    /// The person may have to answer a question in the window (where to save, replace a file): wait for them.
    fn save(&self, target: Option<&str>) -> Result<Value, String> {
        let target = target.map(String::from);
        external_cmds::ask(
            |reply| Cmd::Save { target, reply },
            std::time::Duration::from_secs(900),
        )
    }

    /// The 3D view as the person sees it now. The whole window cannot be captured (no capture API in GPUI, and the
    /// system's capture needs a permission this app should not ask for), see ISSUES I-039.
    fn screenshot(&self) -> Result<Value, (u16, String)> {
        let rid = shared().next_rid();
        external_cmds::ask(
            |reply| Cmd::Screenshot { rid, reply },
            std::time::Duration::from_secs(20),
        )
        .map_err(|e| (500, e))
    }
}

/// `soma render` and the render route of external agents: the picture is drawn by the window's viewer.
fn render_route(host: &AppHost, body: &Value) -> (u16, Value) {
    if let Some(e) = soma_core::somaai_external::same_model(host, body) {
        return (409, json!({"ok": false, "error": e}));
    }
    let Some(dir) = host.model_dir() else {
        return (
            409,
            json!({"ok": false, "error": crate::i18n::tr("No model is open in this LazyCAD window.")}),
        );
    };
    soma_core::render::submit(std::path::Path::new(&dir), body, true)
}

impl SomaApp {
    /// Starts the service once, keeps the open model and the external switch current. Quiet in the self test.
    pub(super) fn bridge_tick(&mut self, _cx: &mut Context<Self>) {
        if std::env::var_os("SOMA_SELFTEST").is_some()
            && std::env::var_os("SOMA_SELFTEST_SETTINGS").is_none()
        {
            return;
        }
        self.ext_cmds_tick(_cx);
        let ui = &mut self.settings_ui.bridge;
        ui.ticks = ui.ticks.wrapping_add(1);
        if !ui.tried {
            ui.tried = true;
            let allow =
                soma_core::settings::read_settings(&self.ws.dirs).settings["external"]["allow"]
                    .as_bool()
                    .unwrap_or(true);
            let exe = std::env::current_exe().unwrap_or_default();
            let host = Arc::new(AppHost {
                snapshot: ui.snapshot.clone(),
                exe: exe.clone(),
            });
            let handler: Handler = Arc::new(move |route, body, external| {
                // Every request but `status` keeps a headless window alive; the person is told who works on the model
                let sh = shared();
                sh.request_begins(route, external);
                let reply = if route == "render" {
                    render_route(host.as_ref(), body)
                } else {
                    handle_external(route, body, host.as_ref()).unwrap_or_else(|| {
                        (
                            404,
                            json!({"ok": false, "error": format!("Unknown request: {route}")}),
                        )
                    })
                };
                sh.request_ends(route);
                reply
            });
            match Bridge::start(
                &self.ws.dirs.user_data,
                super::SOMA_VERSION,
                allow,
                &exe,
                &[],
                handler,
            ) {
                Ok(b) => {
                    ui.running = Some(Arc::new(b));
                    ui.allowed = Some(allow);
                }
                Err(e) => ui.error = Some(e),
            }
        }
        let Some(b) = ui.running.clone() else { return };
        // the model: published when it changes
        let now = self.model.as_ref().map(|m| {
            let folder = self.ws.is_folder_project(&m.id);
            BridgeModel {
                id: m.id.clone(),
                name: m.name.clone(),
                dir: m.dir.to_string_lossy().into_owned(),
                folder,
                // the .soma file this model came from or went to: agents print it and `save` goes there
                file: if folder {
                    None
                } else {
                    self.ws
                        .get_app_state(&m.id)
                        .get("zipPath")
                        .and_then(|v| v.as_str())
                        .map(String::from)
                },
            }
        });
        let key = now
            .as_ref()
            .map(|m| format!("{}|{}|{:?}", m.id, m.name, m.file));
        if key != ui.published {
            ui.published = key;
            ui.snapshot.lock().unwrap().model = now.clone();
            b.set_model(now);
        }
        // the switch, once a second
        if ui.ticks % 10 == 0 {
            let allow =
                soma_core::settings::read_settings(&self.ws.dirs).settings["external"]["allow"]
                    .as_bool()
                    .unwrap_or(true);
            if ui.allowed != Some(allow) {
                ui.allowed = Some(allow);
                b.set_external_allowed(allow);
            }
        }
    }
}
