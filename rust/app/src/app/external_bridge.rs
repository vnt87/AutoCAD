//! Wires `soma_core::somaai_external` into the window: the connection service for `soma render` and external agents
//! (`bridge.ts`, `external.ts`). The service answers on its own thread, so it only sees a snapshot of the window
//! (`Snapshot`) that the shell refreshes; what only the shell can do is left out and said so in the reply (ISSUES I-029):
//! headless windows, `screenshot`, `render`, saving from outside, new models from outside.

use super::SomaApp;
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
        false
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
        json!({
            "ok": true, "pid": std::process::id(), "version": super::SOMA_VERSION,
            "window": {"visible": true, "minimized": false, "focused": false, "headless": false},
            "model": m.map(|m| json!({"id": m.id, "name": m.name, "dir": m.dir, "folder": m.folder, "file": m.file})),
        })
    }

    /// Another SOMA window is another process of this program with the model file on its command line.
    fn new_window(&self, what: NewWindow, _headless: bool) -> Option<u32> {
        match what {
            NewWindow::Open(target) if soma_core::projects::is_model_file(&target) => {
                std::process::Command::new(&self.exe)
                    .arg(target)
                    .spawn()
                    .ok()
                    .map(|c| c.id())
            }
            _ => None,
        }
    }

    fn reveal(&self) {}

    fn save(&self, _target: Option<&str>) -> Result<Value, String> {
        Err("Saving from outside is not available in the Rust app yet. Ask the person to save (Cmd or Ctrl S).".into())
    }
}

/// `soma render` and the render route of external agents: the picture is drawn by the window's viewer.
fn render_route(host: &AppHost, body: &Value) -> (u16, Value) {
    if let Some(e) = soma_core::somaai_external::same_model(host, body) {
        return (409, json!({"ok": false, "error": e}));
    }
    let Some(dir) = host.model_dir() else {
        return (409, json!({"ok": false, "error": "No model is open in this SOMA window."}));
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
            let handler: Handler = Arc::new(move |route, body, _external| {
                if route == "render" {
                    return render_route(host.as_ref(), body);
                }
                handle_external(route, body, host.as_ref()).unwrap_or_else(|| {
                    (
                        501,
                        json!({"ok": false, "error": format!("\"{route}\" is not available in the Rust app yet.")}),
                    )
                })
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
        let now = self.model.as_ref().map(|m| BridgeModel {
            id: m.id.clone(),
            name: m.name.clone(),
            dir: m.dir.to_string_lossy().into_owned(),
            folder: false,
            file: None,
        });
        let key = now.as_ref().map(|m| m.id.clone());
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
