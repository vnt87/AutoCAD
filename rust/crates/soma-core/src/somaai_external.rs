//! The connection between SOMA and programs outside it (`app/src/main/bridge.ts`, `external.ts`, E58 and E113).
//!
//! A small HTTP service on 127.0.0.1 with a random port and a key per start. `soma render` in a terminal and agents outside
//! SOMA (through `soma mcp`) find it in files of the app data, never in the project, so the key cannot get into Git or the
//! model file:
//! - `bridge.json`: address and key of the newest window (for `soma render` from a terminal),
//! - `bridges/<pid>.json`: address, keys and the open model of every window, written to a temporary file first so a reader
//!   never sees half a file; the external key is in it only while the setting allows external agents,
//! - `launch.json`: how to start SOMA when no window runs (`soma mcp` starts it, headless until `show`).
//!
//! The routes that only the app can do (state, opening models in new windows, showing the window, saving) are in
//! `handle_external`, behind the `ExternalHost` trait the shell implements. Not ported: `screenshot` (needs a capture of
//! the GPUI window) and `render` (an offscreen render window), both in ISSUES I-029.

use serde_json::{Value, json};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::{Shutdown, TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

const MAX_BODY: usize = 1024 * 1024;
const MAX_HEAD: usize = 64 * 1024;

/// What a handler answers: status and JSON body.
pub type Reply = (u16, Value);
/// `(route without /v1/, body, from an external agent)`.
pub type Handler = Arc<dyn Fn(&str, &Value, bool) -> Reply + Send + Sync>;

/// The open model of this window as external agents see it in `bridges/<pid>.json`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct BridgeModel {
    pub id: String,
    pub name: String,
    pub dir: String,
    pub folder: bool,
    pub file: Option<String>,
}

impl BridgeModel {
    fn to_json(&self) -> Value {
        json!({"id": self.id, "name": self.name, "dir": self.dir, "folder": self.folder, "file": self.file})
    }
}

struct State {
    external_allowed: bool,
    model: Option<BridgeModel>,
}

pub struct Bridge {
    user_data: PathBuf,
    port: u16,
    token: String,
    external_token: String,
    version: String,
    state: Arc<Mutex<State>>,
    stop: Arc<AtomicBool>,
}

fn random_key() -> String {
    format!(
        "{}{}",
        uuid::Uuid::new_v4().simple(),
        uuid::Uuid::new_v4().simple()
    )
}

fn same_key(given: &str, key: &str) -> bool {
    // constant time over the length, as `timingSafeEqual` of the original
    given.len() == key.len()
        && given
            .bytes()
            .zip(key.bytes())
            .fold(0u8, |a, (x, y)| a | (x ^ y))
            == 0
}

fn write_private(file: &Path, text: &str) -> std::io::Result<()> {
    if let Some(d) = file.parent() {
        std::fs::create_dir_all(d)?;
    }
    let tmp = file.with_extension("json.tmp");
    std::fs::write(&tmp, text)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&tmp, std::fs::Permissions::from_mode(0o600))?;
    }
    std::fs::rename(&tmp, file)
}

impl Bridge {
    /// Starts the service (once per app). `exe` and `args` go to `launch.json`. Fails when no port can be bound: the
    /// terminals then run without `SOMA_APP` and `soma render` explains that.
    pub fn start(
        user_data: &Path,
        version: &str,
        allow_external: bool,
        exe: &Path,
        args: &[String],
        handler: Handler,
    ) -> Result<Bridge, String> {
        let listener = TcpListener::bind("127.0.0.1:0")
            .map_err(|e| format!("Connection for soma render not available: {e}"))?;
        let port = listener.local_addr().map_err(|e| e.to_string())?.port();
        let b = Bridge {
            user_data: user_data.to_path_buf(),
            port,
            token: random_key(),
            external_token: random_key(),
            version: version.to_string(),
            state: Arc::new(Mutex::new(State {
                external_allowed: allow_external,
                model: None,
            })),
            stop: Arc::new(AtomicBool::new(false)),
        };
        let _ = write_private(
            &user_data.join("launch.json"),
            &json!({"exe": exe.to_string_lossy(), "args": args, "version": version}).to_string(),
        );
        sweep(user_data, std::process::id());
        let _ = write_private(
            &user_data.join("bridge.json"),
            &json!({"app": format!("127.0.0.1:{port}"), "token": b.token, "pid": std::process::id()}).to_string(),
        );
        b.write_process_file();
        let (token, ext, state, stop) = (
            b.token.clone(),
            b.external_token.clone(),
            b.state.clone(),
            b.stop.clone(),
        );
        thread::spawn(move || {
            for conn in listener.incoming() {
                if stop.load(Ordering::SeqCst) {
                    break;
                }
                let Ok(conn) = conn else { continue };
                let (token, ext, state, handler) =
                    (token.clone(), ext.clone(), state.clone(), handler.clone());
                thread::spawn(move || serve(conn, &token, &ext, &state, &handler));
            }
        });
        Ok(b)
    }

    pub fn address(&self) -> String {
        format!("127.0.0.1:{}", self.port)
    }

    /// Address and key for terminals (`SOMA_APP`, `SOMA_APP_TOKEN`).
    pub fn env(&self) -> Vec<(String, String)> {
        vec![
            ("SOMA_APP".into(), self.address()),
            ("SOMA_APP_TOKEN".into(), self.token.clone()),
        ]
    }

    fn process_file(&self) -> PathBuf {
        self.user_data
            .join("bridges")
            .join(format!("{}.json", std::process::id()))
    }

    fn write_process_file(&self) {
        let st = self.state.lock().unwrap();
        let mut data = json!({
            "app": self.address(), "token": self.token, "pid": std::process::id(), "version": self.version,
            "model": st.model.as_ref().map(BridgeModel::to_json),
        });
        if st.external_allowed {
            data["external"] = Value::String(self.external_token.clone());
        }
        let _ = write_private(&self.process_file(), &data.to_string());
    }

    /// The model this window has open, none on the start page. Written for external agents right away.
    pub fn set_model(&self, m: Option<BridgeModel>) {
        self.state.lock().unwrap().model = m;
        self.write_process_file();
    }

    /// Settings > General > External agents. Off, the external key is no longer offered nor accepted.
    pub fn set_external_allowed(&self, on: bool) {
        {
            let mut st = self.state.lock().unwrap();
            if st.external_allowed == on {
                return;
            }
            st.external_allowed = on;
        }
        self.write_process_file();
    }

    /// Ends the service and removes this window's files (and `bridge.json` when it is still ours).
    pub fn stop(&self) {
        self.stop.store(true, Ordering::SeqCst);
        let _ = TcpStream::connect(("127.0.0.1", self.port)); // wakes the accept loop
        let _ = std::fs::remove_file(self.process_file());
        let own = std::fs::read_to_string(self.user_data.join("bridge.json"))
            .ok()
            .and_then(|t| serde_json::from_str::<Value>(&t).ok())
            .is_some_and(|v| v["token"] == self.token.as_str());
        if own {
            let _ = std::fs::remove_file(self.user_data.join("bridge.json"));
        }
    }
}

impl Drop for Bridge {
    fn drop(&mut self) {
        self.stop();
    }
}

fn pid_alive(pid: u32) -> bool {
    if pid == 0 {
        return false;
    }
    #[cfg(unix)]
    {
        std::process::Command::new("kill")
            .args(["-0", &pid.to_string()])
            .output()
            .is_ok_and(|o| {
                o.status.success() || String::from_utf8_lossy(&o.stderr).contains("not permitted")
            })
    }
    #[cfg(windows)]
    {
        std::process::Command::new("tasklist")
            .args(["/FI", &format!("PID eq {pid}"), "/NH"])
            .output()
            .is_ok_and(|o| String::from_utf8_lossy(&o.stdout).contains(&pid.to_string()))
    }
}

/// Files of SOMA processes that ended without cleaning up (a crash). A reader checks the process id as well.
pub fn sweep(user_data: &Path, own_pid: u32) {
    let Ok(rd) = std::fs::read_dir(user_data.join("bridges")) else {
        return;
    };
    for e in rd.flatten() {
        let name = e.file_name().to_string_lossy().into_owned();
        let stem = name.trim_end_matches(".tmp").trim_end_matches(".json");
        let Ok(pid) = stem.parse::<u32>() else {
            continue;
        };
        if pid != own_pid && !pid_alive(pid) {
            let _ = std::fs::remove_file(e.path());
        }
    }
}

struct Request {
    method: String,
    path: String,
    headers: HashMap<String, String>,
    body: Vec<u8>,
}

enum ReadError {
    Closed,
    TooLarge,
}

fn read_request(conn: &mut TcpStream) -> Result<Request, ReadError> {
    let mut buf: Vec<u8> = Vec::new();
    let mut chunk = [0u8; 4096];
    let head_end = loop {
        if let Some(i) = buf.windows(4).position(|w| w == b"\r\n\r\n") {
            break i;
        }
        if buf.len() > MAX_HEAD {
            return Err(ReadError::TooLarge);
        }
        let n = conn.read(&mut chunk).map_err(|_| ReadError::Closed)?;
        if n == 0 {
            return Err(ReadError::Closed);
        }
        buf.extend_from_slice(&chunk[..n]);
    };
    let head = String::from_utf8_lossy(&buf[..head_end]).into_owned();
    let mut lines = head.lines();
    let first = lines.next().unwrap_or_default();
    let mut parts = first.split_whitespace();
    let (method, path) = (
        parts.next().unwrap_or("").to_string(),
        parts.next().unwrap_or("").to_string(),
    );
    let headers: HashMap<String, String> = lines
        .filter_map(|l| l.split_once(':'))
        .map(|(k, v)| (k.trim().to_ascii_lowercase(), v.trim().to_string()))
        .collect();
    let len: usize = headers
        .get("content-length")
        .and_then(|v| v.parse().ok())
        .unwrap_or(0);
    if len > MAX_BODY {
        return Err(ReadError::TooLarge);
    }
    let mut body = buf[head_end + 4..].to_vec();
    while body.len() < len {
        let n = conn.read(&mut chunk).map_err(|_| ReadError::Closed)?;
        if n == 0 {
            return Err(ReadError::Closed);
        }
        body.extend_from_slice(&chunk[..n]);
        if body.len() > MAX_BODY {
            return Err(ReadError::TooLarge);
        }
    }
    body.truncate(len);
    Ok(Request {
        method,
        path,
        headers,
        body,
    })
}

fn reply(conn: &mut TcpStream, status: u16, body: &Value) {
    let data = body.to_string();
    let text = match status {
        200 => "OK",
        400 => "Bad Request",
        403 => "Forbidden",
        404 => "Not Found",
        409 => "Conflict",
        413 => "Payload Too Large",
        501 => "Not Implemented",
        503 => "Service Unavailable",
        _ => "Error",
    };
    let head = format!(
        "HTTP/1.1 {status} {text}\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: {}\r\nConnection: close\r\n\r\n",
        data.len()
    );
    let _ = conn.write_all(head.as_bytes());
    let _ = conn.write_all(data.as_bytes());
    let _ = conn.shutdown(Shutdown::Both);
}

fn serve(
    mut conn: TcpStream,
    token: &str,
    ext_token: &str,
    state: &Mutex<State>,
    handler: &Handler,
) {
    let _ = conn.set_read_timeout(Some(Duration::from_secs(10)));
    let req = match read_request(&mut conn) {
        Ok(r) => r,
        Err(ReadError::TooLarge) => {
            return reply(
                &mut conn,
                413,
                &json!({"ok": false, "error": "Request too large"}),
            );
        }
        Err(ReadError::Closed) => return,
    };
    let given = req.headers.get("x-soma-token").map_or("", String::as_str);
    let allowed = state.lock().unwrap().external_allowed;
    let internal = same_key(given, token);
    let external = !internal && allowed && same_key(given, ext_token);
    if !internal && !external {
        let msg = if allowed || given.is_empty() {
            "Wrong key. Start again: soma finds the current key of the app."
        } else {
            "External agents are switched off in SOMA (Settings > General > External agents)."
        };
        return reply(&mut conn, 403, &json!({"ok": false, "error": msg}));
    }
    let Some(route) = req
        .path
        .strip_prefix("/v1/")
        .filter(|_| req.method == "POST")
    else {
        return reply(
            &mut conn,
            404,
            &json!({"ok": false, "error": "Unknown request"}),
        );
    };
    let Ok(body) = serde_json::from_slice::<Value>(&req.body) else {
        return reply(
            &mut conn,
            400,
            &json!({"ok": false, "error": "Not valid JSON"}),
        );
    };
    let (status, out) = handler(route, &body, external);
    reply(&mut conn, status, &out);
}

/// Asks another SOMA window to come to the front, through its own service: the person opens a model that window has open
/// (`openlock`), or a headless window of an external agent they want to see now. False if it does not answer.
pub fn show_window_of(user_data: &Path, pid: u32) -> bool {
    let Some(entry) =
        std::fs::read_to_string(user_data.join("bridges").join(format!("{pid}.json")))
            .ok()
            .and_then(|t| serde_json::from_str::<Value>(&t).ok())
    else {
        return false;
    };
    let (Some(app), Some(token)) = (entry["app"].as_str(), entry["token"].as_str()) else {
        return false;
    };
    let Some(port) = app
        .strip_prefix("127.0.0.1:")
        .and_then(|p| p.parse::<u16>().ok())
    else {
        return false;
    };
    let Ok(mut c) =
        TcpStream::connect_timeout(&([127, 0, 0, 1], port).into(), Duration::from_secs(3))
    else {
        return false;
    };
    let _ = c.set_read_timeout(Some(Duration::from_secs(3)));
    let req = format!(
        "POST /v1/show HTTP/1.1\r\nHost: {app}\r\nContent-Type: application/json\r\nX-Soma-Token: {token}\r\nContent-Length: 2\r\nConnection: close\r\n\r\n{{}}"
    );
    if c.write_all(req.as_bytes()).is_err() {
        return false;
    }
    let mut out = String::new();
    let _ = c.read_to_string(&mut out);
    out.starts_with("HTTP/1.1 200")
}

// ---- Requests of external agents (external.ts) -------------------------------------------------------------------------

/// What a new window opens.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum NewWindow {
    Open(String),
    Create(String),
}

/// What only the app can do, implemented by the shell.
pub trait ExternalHost {
    /// This window works without showing itself.
    fn headless(&self) -> bool;
    /// The folder of the model open in this window.
    fn model_dir(&self) -> Option<String>;
    /// The state for `status` (window, model, build), merged by `handle_external`.
    fn status(&self) -> Value;
    /// Starts another SOMA window. Returns its process id.
    fn new_window(&self, what: NewWindow, headless: bool) -> Option<u32>;
    /// Shows the window and brings it to the front; a headless window becomes a normal one.
    fn reveal(&self);
    /// Saves the model file (to `target`, a `.soma` path, or where it belongs).
    fn save(&self, target: Option<&str>) -> Result<Value, String>;
    /// A picture of what the person sees. `Err((status, text))`. The default is "not available".
    fn screenshot(&self) -> Result<Value, (u16, String)> {
        Err((501, "Screenshots are not available in this window.".into()))
    }
}

fn fail(status: u16, error: &str) -> Reply {
    (status, json!({"ok": false, "error": error}))
}

/// Model name for a new model: one line, at most 80 characters. None when it is not text.
pub fn model_name(v: &Value) -> Option<String> {
    match v {
        Value::Null => Some("New model".into()),
        Value::String(s) if s.is_empty() => Some("New model".into()),
        Value::String(s) => {
            let n: String = s
                .chars()
                .map(|c| if c.is_control() { ' ' } else { c })
                .collect::<String>()
                .trim()
                .chars()
                .take(80)
                .collect();
            Some(if n.is_empty() { "New model".into() } else { n })
        }
        _ => None,
    }
}

/// The request must name the model open in this window (`project`: its folder). None when it does.
pub fn same_model(host: &dyn ExternalHost, body: &Value) -> Option<String> {
    let Some(dir) = host.model_dir() else {
        return Some("No model is open in this SOMA window.".into());
    };
    let project = body["project"].as_str().unwrap_or("");
    if project.is_empty() {
        return Some("The request does not name the model folder (project).".into());
    }
    if crate::packages::same_path(Path::new(project), Path::new(&dir)) {
        None
    } else {
        Some(format!("This SOMA window has another model open ({dir})."))
    }
}

/// Like Node's `path.isAbsolute`: on Windows "/a/b" or "\\a\\b" has a root and counts as absolute even without a drive.
fn absolute_path(t: &str) -> bool {
    Path::new(t).is_absolute() || (cfg!(windows) && (t.starts_with('/') || t.starts_with('\\')))
}

/// The routes of external agents. None: not an external route (the caller may know more, `soma render` for instance).
pub fn handle_external(route: &str, body: &Value, host: &dyn ExternalHost) -> Option<Reply> {
    let headless = body["headless"] == true;
    match route {
        "status" => return Some((200, host.status())),
        "open" => {
            let target = body["target"].as_str().unwrap_or("");
            if target.is_empty() || !absolute_path(target) {
                return Some(fail(
                    400,
                    "open needs the full path of a .soma file or a folder (target).",
                ));
            }
            return Some(
                match host.new_window(NewWindow::Open(target.to_string()), headless) {
                    Some(pid) => (200, json!({"ok": true, "pid": pid})),
                    None => fail(500, "SOMA could not start a new window."),
                },
            );
        }
        "new" => {
            let Some(name) = model_name(&body["name"]) else {
                return Some(fail(400, "name must be text."));
            };
            return Some(match host.new_window(NewWindow::Create(name), headless) {
                Some(pid) => (200, json!({"ok": true, "pid": pid})),
                None => fail(500, "SOMA could not start a new window."),
            });
        }
        _ => {}
    }
    match route {
        "show" => {
            if body.get("project").is_some() {
                if let Some(e) = same_model(host, body) {
                    return Some(fail(409, &e));
                }
            }
            host.reveal();
            Some((200, host.status()))
        }
        "save" => {
            if let Some(e) = same_model(host, body) {
                return Some(fail(409, &e));
            }
            let target = match &body["target"] {
                Value::Null => None,
                Value::String(s) => Some(s.as_str()),
                _ => return Some(fail(400, "target must be a path.")),
            };
            if target.is_some_and(|t| !t.to_ascii_lowercase().ends_with(".soma")) {
                return Some(fail(400, "A SOMA model is saved as a .soma file."));
            }
            // `soma mcp` reads zipPath, warnings and cancelled at the top level (the original spreads the result)
            Some(match host.save(target.filter(|t| !t.is_empty())) {
                Ok(v) => {
                    let cancelled = v["cancelled"] == true;
                    let mut o = v.as_object().cloned().unwrap_or_default();
                    o.insert("ok".into(), json!(!cancelled));
                    (200, Value::Object(o))
                }
                Err(e) => (500, json!({"ok": false, "error": e})),
            })
        }
        "screenshot" => {
            if let Some(e) = same_model(host, body) {
                return Some(fail(409, &e));
            }
            if host.headless() {
                return Some(fail(
                    409,
                    "SOMA works on this model without a window (headless), so there is nothing to see. Use render for the model, or show to open the window for the user first.",
                ));
            }
            Some(match host.screenshot() {
                Ok(v) => (200, v),
                Err((status, e)) => fail(status, &e),
            })
        }
        _ => None,
    }
}

// ---- Settings > General > External agents -------------------------------------------------------------------------------

fn shell_arg(a: &str) -> String {
    if !a.is_empty()
        && a.chars()
            .all(|c| c.is_ascii_alphanumeric() || "-_./:=@+,".contains(c))
    {
        a.to_string()
    } else {
        format!("\"{}\"", a.replace('\\', "\\\\").replace('"', "\\\""))
    }
}

/// The command that starts `soma mcp` with SOMA's own Python. `-B`: no .pyc files (they would break the signature of a
/// bundled Python on macOS).
pub fn mcp_command(python: &Path) -> Vec<String> {
    vec![
        python.to_string_lossy().into_owned(),
        "-B".into(),
        "-m".into(),
        "soma".into(),
        "mcp".into(),
    ]
}

/// Setup of `soma mcp` for the common agents: `(id, label, text)`. JSON for apps that read a configuration file.
pub fn external_setup(cmd: &[String]) -> Vec<(&'static str, &'static str, String)> {
    let line = cmd
        .iter()
        .map(|a| shell_arg(a))
        .collect::<Vec<_>>()
        .join(" ");
    let q = |s: &str| serde_json::to_string(s).unwrap_or_default();
    let args = cmd[1..].iter().map(|a| q(a)).collect::<Vec<_>>().join(", ");
    vec![
        (
            "claude",
            "Claude Code",
            format!("claude mcp add --scope user soma -- {line}"),
        ),
        ("codex", "Codex", format!("codex mcp add soma -- {line}")),
        (
            "json",
            "Other (JSON)",
            format!(
                "{{\n  \"mcpServers\": {{\n    \"soma\": {{\n      \"command\": {},\n      \"args\": [{args}]\n    }}\n  }}\n}}",
                q(&cmd[0])
            ),
        ),
    ]
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::Mutex as M;

    struct Host {
        dir: Option<String>,
        log: M<Vec<String>>,
    }
    impl ExternalHost for Host {
        fn headless(&self) -> bool {
            false
        }
        fn model_dir(&self) -> Option<String> {
            self.dir.clone()
        }
        fn status(&self) -> Value {
            json!({"ok": true, "model": self.dir})
        }
        fn new_window(&self, what: NewWindow, headless: bool) -> Option<u32> {
            self.log
                .lock()
                .unwrap()
                .push(format!("{what:?} {headless}"));
            Some(4242)
        }
        fn reveal(&self) {
            self.log.lock().unwrap().push("reveal".into());
        }
        fn save(&self, target: Option<&str>) -> Result<Value, String> {
            self.log.lock().unwrap().push(format!("save {target:?}"));
            Ok(json!({"saved": true}))
        }
    }

    fn host(dir: Option<&str>) -> Host {
        Host {
            dir: dir.map(String::from),
            log: M::new(vec![]),
        }
    }

    fn post(addr: &str, token: &str, route: &str, body: &str) -> (u16, Value) {
        let mut c = TcpStream::connect(addr).unwrap();
        let req = format!(
            "POST /v1/{route} HTTP/1.1\r\nHost: x\r\nX-Soma-Token: {token}\r\nContent-Length: {}\r\n\r\n{body}",
            body.len()
        );
        c.write_all(req.as_bytes()).unwrap();
        let mut out = String::new();
        c.read_to_string(&mut out).unwrap();
        let status: u16 = out.split_whitespace().nth(1).unwrap().parse().unwrap();
        let json = out.split("\r\n\r\n").nth(1).unwrap_or("null");
        (status, serde_json::from_str(json).unwrap_or(Value::Null))
    }

    #[test]
    fn names_and_models_are_checked() {
        assert_eq!(model_name(&Value::Null).unwrap(), "New model");
        assert_eq!(model_name(&json!("  a\nb  ")).unwrap(), "a b");
        assert_eq!(model_name(&json!("x".repeat(100))).unwrap().len(), 80);
        assert!(model_name(&json!(5)).is_none());
        let h = host(Some("/m/one"));
        assert!(
            same_model(&h, &json!({}))
                .unwrap()
                .contains("does not name")
        );
        assert!(
            same_model(&h, &json!({"project": "/m/two"}))
                .unwrap()
                .contains("another model")
        );
        assert!(same_model(&h, &json!({"project": "/m/one"})).is_none());
        assert!(
            same_model(&host(None), &json!({"project": "/m/one"}))
                .unwrap()
                .contains("No model")
        );
    }

    #[test]
    fn routes_follow_the_original() {
        let h = host(Some("/m/one"));
        let r = handle_external("open", &json!({"target": "relative"}), &h).unwrap();
        assert_eq!(r.0, 400);
        let r = handle_external(
            "open",
            &json!({"target": "/a/b.soma", "headless": true}),
            &h,
        )
        .unwrap();
        assert_eq!(r, (200, json!({"ok": true, "pid": 4242})));
        assert_eq!(h.log.lock().unwrap()[0], "Open(\"/a/b.soma\") true");
        assert_eq!(
            handle_external("new", &json!({"name": 3}), &h).unwrap().0,
            400
        );
        assert_eq!(
            handle_external("save", &json!({"project": "/m/one", "target": "x.zip"}), &h)
                .unwrap()
                .0,
            400
        );
        assert_eq!(
            handle_external(
                "save",
                &json!({"project": "/m/one", "target": "/x/a.SOMA"}),
                &h
            )
            .unwrap()
            .0,
            200
        );
        assert_eq!(
            handle_external("show", &json!({"project": "/other"}), &h)
                .unwrap()
                .0,
            409
        );
        assert_eq!(handle_external("show", &json!({}), &h).unwrap().0, 200);
        // the default host cannot take pictures; the request must still name the model first
        assert_eq!(
            handle_external("screenshot", &json!({}), &h).unwrap().0,
            409
        );
        assert_eq!(
            handle_external("screenshot", &json!({"project": "/m/one"}), &h)
                .unwrap()
                .0,
            501
        );
        let r = handle_external("save", &json!({"project": "/m/one"}), &h).unwrap();
        assert_eq!(
            (r.0, r.1["ok"].clone(), r.1["saved"].clone()),
            (200, json!(true), json!(true))
        );
        assert!(handle_external("render", &json!({}), &h).is_none());
    }

    #[test]
    fn the_service_checks_keys_and_serves_routes() {
        let d = tempfile::tempdir().unwrap();
        let handler: Handler = Arc::new(|route, body, external| {
            (
                200,
                json!({"ok": true, "route": route, "external": external, "echo": body}),
            )
        });
        let b = Bridge::start(
            d.path(),
            "9.9.9",
            true,
            Path::new("/x/soma"),
            &["a".into()],
            handler,
        )
        .unwrap();
        let addr = b.address();
        let me = std::process::id();
        let file = d.path().join("bridges").join(format!("{me}.json"));
        let info: Value = serde_json::from_str(&std::fs::read_to_string(&file).unwrap()).unwrap();
        let (tok, ext) = (
            info["token"].as_str().unwrap(),
            info["external"].as_str().unwrap(),
        );
        assert_eq!(info["version"], "9.9.9");
        let launch: Value =
            serde_json::from_str(&std::fs::read_to_string(d.path().join("launch.json")).unwrap())
                .unwrap();
        assert_eq!(launch["exe"], "/x/soma");

        assert_eq!(post(&addr, "wrong", "status", "{}").0, 403);
        let (s, v) = post(&addr, tok, "build", r#"{"a":1}"#);
        assert_eq!(
            (s, v["route"].as_str(), v["external"].as_bool()),
            (200, Some("build"), Some(false))
        );
        let (s, v) = post(&addr, ext, "status", "{}");
        assert_eq!((s, v["external"].as_bool()), (200, Some(true)));
        assert_eq!(post(&addr, tok, "status", "not json").0, 400);

        // the open model appears in the file, and the switch withdraws the external key
        b.set_model(Some(BridgeModel {
            id: "m1".into(),
            name: "Box".into(),
            dir: "/w/m1".into(),
            folder: false,
            file: None,
        }));
        let info: Value = serde_json::from_str(&std::fs::read_to_string(&file).unwrap()).unwrap();
        assert_eq!(info["model"]["name"], "Box");
        b.set_external_allowed(false);
        let info: Value = serde_json::from_str(&std::fs::read_to_string(&file).unwrap()).unwrap();
        assert!(info.get("external").is_none());
        let (s, v) = post(&addr, ext, "status", "{}");
        assert_eq!(s, 403);
        assert!(v["error"].as_str().unwrap().contains("switched off"));

        // another window can be asked to show itself through its file
        assert!(show_window_of(d.path(), me));
        assert!(!show_window_of(d.path(), 1));

        b.stop();
        assert!(!file.exists());
        assert!(!d.path().join("bridge.json").exists());
    }

    #[test]
    fn leftover_files_of_dead_processes_are_swept() {
        let d = tempfile::tempdir().unwrap();
        let dir = d.path().join("bridges");
        std::fs::create_dir_all(&dir).unwrap();
        std::fs::write(dir.join("4000000.json"), "{}").unwrap();
        std::fs::write(dir.join("4000001.json.tmp"), "{}").unwrap();
        std::fs::write(dir.join(format!("{}.json", std::process::id())), "{}").unwrap();
        std::fs::write(dir.join("notes.txt"), "keep").unwrap();
        sweep(d.path(), std::process::id());
        let mut left: Vec<String> = std::fs::read_dir(&dir)
            .unwrap()
            .flatten()
            .map(|e| e.file_name().to_string_lossy().into_owned())
            .collect();
        left.sort();
        assert_eq!(
            left,
            [
                format!("{}.json", std::process::id()),
                "notes.txt".to_string()
            ]
        );
    }

    #[test]
    fn setup_text_for_agents() {
        let cmd = mcp_command(Path::new("/opt/py thon/bin/python"));
        let s = external_setup(&cmd);
        assert_eq!(
            s[0].2,
            "claude mcp add --scope user soma -- \"/opt/py thon/bin/python\" -B -m soma mcp"
        );
        assert!(
            s[2].2
                .contains("\"args\": [\"-B\", \"-m\", \"soma\", \"mcp\"]")
        );
        let v: Value = serde_json::from_str(&s[2].2).unwrap();
        assert_eq!(
            v["mcpServers"]["soma"]["command"],
            "/opt/py thon/bin/python"
        );
    }
}
