//! LazyCAD AI: the agent built into SOMA is pi (`app/src/main/somaai.ts`, ADR-005). One pi process per open model, in RPC
//! mode: JSON lines over stdin and stdout. This module is the client: it starts the process, sends the commands the chat
//! may send, matches responses to requests, and hands every other record (the conversation) to the app.
//!
//! Not ported yet: the permission policy file for pi's permission extension (`guardPolicy`), the sign-in
//! (`somaaiauth.ts`), the list of conversations and models.

use serde_json::{Value, json};
use std::collections::HashMap;
use std::io::{BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::mpsc::{Receiver, Sender, channel};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

/// Commands the chat may send to pi. Everything else (bash, export_html, switch_session ...) stays out of reach.
pub const COMMANDS: [&str; 15] = [
    "prompt",
    "steer",
    "follow_up",
    "abort",
    "new_session",
    "get_state",
    "get_messages",
    "get_available_models",
    "set_model",
    "set_thinking_level",
    "get_available_thinking_levels",
    "get_session_stats",
    "get_last_assistant_text",
    "compact",
    "get_commands",
];
/// Images of a prompt travel as base64 in the command. Larger than this is a mistake, not a sketch photo.
pub const MAX_COMMAND: usize = 40_000_000;
pub const REQUEST_TIMEOUT: Duration = Duration::from_secs(60);

#[derive(Debug, Clone, PartialEq)]
pub struct AiResult {
    pub ok: bool,
    pub data: Option<Value>,
    pub error: Option<String>,
}

impl AiResult {
    fn ok(data: Option<Value>) -> Self {
        Self {
            ok: true,
            data,
            error: None,
        }
    }
    fn err(e: impl Into<String>) -> Self {
        Self {
            ok: false,
            data: None,
            error: Some(e.into()),
        }
    }
}

/// One line for pi's system prompt when the user works in inches (E111). In mm nothing is added.
pub fn units_prompt(units: &str) -> Option<&'static str> {
    (units == "in").then_some(
        "Units: the user works in inches (SOMA Settings > Viewer > Units). Dimensions they give without a unit are inches, and you answer with inches (mm in brackets where it helps). The model stays in mm: convert with 25.4. A parameter the user thinks of in inches gets unit=\"in\" and its value in inches, converted to mm in the code before CadQuery.",
    )
}

/// Environment for every pi process: pi's own folder, no telemetry, no version check.
pub fn pi_process_env(ai_dir: &Path) -> Vec<(String, String)> {
    vec![
        ("NODE_USE_ENV_PROXY".into(), "1".into()),
        (
            "PI_CODING_AGENT_DIR".into(),
            ai_dir.to_string_lossy().into_owned(),
        ),
        ("PI_SKIP_VERSION_CHECK".into(), "1".into()),
    ]
}

type Pending = Arc<Mutex<HashMap<String, Sender<AiResult>>>>;

pub struct PiClient {
    child: Child,
    stdin: Mutex<ChildStdin>,
    pending: Pending,
    next_id: AtomicU64,
    /// Everything pi says that is not an answer to a request: the conversation as it happens.
    events: Mutex<Receiver<Value>>,
    stderr_tail: Arc<Mutex<String>>,
    /// SOMA ends pi itself (model left, chat stopped): its exit is no error then.
    stopping: Arc<Mutex<bool>>,
    /// pi's output ended (the reader thread saw the pipe close): the process is gone.
    ended: Arc<Mutex<bool>>,
}

impl PiClient {
    /// Starts pi and waits until it answers `get_state`.
    pub fn start(
        program: &Path,
        args: &[String],
        cwd: &Path,
        env: &[(String, String)],
    ) -> Result<Self, String> {
        if !cwd.exists() {
            return Err("The folder of this model no longer exists.".into());
        }
        let mut cmd = Command::new(program);
        cmd.args(args)
            .current_dir(cwd)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::piped());
        for (k, v) in env {
            cmd.env(k, v);
        }
        let mut child = cmd
            .spawn()
            .map_err(|e| format!("LazyCAD AI could not start: {e}"))?;
        let stdin = child
            .stdin
            .take()
            .ok_or("LazyCAD AI could not start: no stdin.")?;
        let stdout = child
            .stdout
            .take()
            .ok_or("LazyCAD AI could not start: no stdout.")?;
        let stderr = child
            .stderr
            .take()
            .ok_or("LazyCAD AI could not start: no stderr.")?;
        let pending: Pending = Arc::new(Mutex::new(HashMap::new()));
        let (tx, events) = channel();
        let stderr_tail = Arc::new(Mutex::new(String::new()));
        let stopping = Arc::new(Mutex::new(false));
        let ended = Arc::new(Mutex::new(false));
        let ended_w = ended.clone();

        let p = pending.clone();
        thread::spawn(move || {
            // Strict JSON lines: split only at \n (BufRead does),   and   are valid inside JSON strings
            for line in BufReader::new(stdout).split(b'\n').map_while(Result::ok) {
                let text = String::from_utf8_lossy(&line);
                let text = text.trim_end_matches('\r');
                if text.is_empty() {
                    continue;
                }
                let Ok(rec) = serde_json::from_str::<Value>(text) else {
                    eprintln!(
                        "[somaai] not JSON: {}",
                        text.chars().take(200).collect::<String>()
                    );
                    continue;
                };
                if rec["type"] == "response" {
                    if let Some(sender) =
                        rec["id"].as_str().and_then(|id| p.lock().ok()?.remove(id))
                    {
                        let _ = sender.send(if rec["success"].as_bool().unwrap_or(false) {
                            AiResult::ok(rec.get("data").cloned())
                        } else {
                            AiResult::err(
                                rec["error"]
                                    .as_str()
                                    .unwrap_or("LazyCAD AI refused the request."),
                            )
                        });
                        continue;
                    }
                }
                if tx.send(rec).is_err() {
                    break;
                }
            }
            // pi ended: whoever still waits gets an answer
            if let Ok(mut e) = ended_w.lock() {
                *e = true;
            }
            if let Ok(mut map) = p.lock() {
                for (_, s) in map.drain() {
                    let _ = s.send(AiResult::err("LazyCAD AI has stopped."));
                }
            }
        });
        let tail = stderr_tail.clone();
        thread::spawn(move || {
            // Diagnostics of pi, never the conversation (that only travels on stdout)
            for line in BufReader::new(stderr).lines().map_while(Result::ok) {
                if let Ok(mut t) = tail.lock() {
                    t.push_str(&line);
                    t.push('\n');
                    let cut = t.len().saturating_sub(8000);
                    if cut > 0 {
                        let at = (cut..t.len())
                            .find(|i| t.is_char_boundary(*i))
                            .unwrap_or(t.len());
                        t.drain(..at);
                    }
                }
            }
        });

        let client = Self {
            child,
            stdin: Mutex::new(stdin),
            pending,
            next_id: AtomicU64::new(1),
            events: Mutex::new(events),
            stderr_tail,
            stopping,
            ended,
        };
        let ready = client.request(json!({"type": "get_state"}), REQUEST_TIMEOUT);
        if !ready.ok {
            let why = ready
                .error
                .unwrap_or_else(|| "LazyCAD AI did not answer.".into());
            return Err(client.explain(&why));
        }
        Ok(client)
    }

    /// The error with the last lines pi wrote to stderr.
    fn explain(&self, why: &str) -> String {
        let tail = self
            .stderr_tail
            .lock()
            .map(|t| {
                t.trim()
                    .lines()
                    .rev()
                    .take(3)
                    .collect::<Vec<_>>()
                    .into_iter()
                    .rev()
                    .collect::<Vec<_>>()
                    .join(" ")
            })
            .unwrap_or_default();
        if tail.is_empty() {
            why.to_string()
        } else {
            format!("{why} {}", tail.chars().take(600).collect::<String>())
        }
    }

    fn request(&self, cmd: Value, timeout: Duration) -> AiResult {
        let id = format!("soma-{}", self.next_id.fetch_add(1, Ordering::Relaxed));
        let (tx, rx) = channel();
        if let Ok(mut p) = self.pending.lock() {
            p.insert(id.clone(), tx);
        }
        let mut cmd = cmd;
        cmd["id"] = json!(id);
        let written = self.stdin.lock().map_err(|_| ()).and_then(|mut w| {
            writeln!(w, "{cmd}")
                .and_then(|()| w.flush())
                .map_err(|_| ())
        });
        if written.is_err() {
            self.pending.lock().ok().map(|mut p| p.remove(&id));
            return AiResult::err("LazyCAD AI is not running.");
        }
        match rx.recv_timeout(timeout) {
            Ok(r) => r,
            Err(_) => {
                self.pending.lock().ok().map(|mut p| p.remove(&id));
                AiResult::err("LazyCAD AI did not answer in time.")
            }
        }
    }

    /// A command from the chat. Only the commands in `COMMANDS`, with an id from SOMA.
    pub fn command(&self, cmd: &Value) -> AiResult {
        let Value::Object(o) = cmd else {
            return AiResult::err("Invalid request.");
        };
        let Some(kind) = o
            .get("type")
            .and_then(Value::as_str)
            .filter(|t| COMMANDS.contains(t))
        else {
            let shown = o.get("type").map_or_else(
                || "undefined".to_string(),
                |t| t.as_str().map_or_else(|| t.to_string(), String::from),
            );
            return AiResult::err(format!(
                "Unknown request: {}",
                shown.chars().take(40).collect::<String>()
            ));
        };
        let mut c = o.clone();
        c.remove("id");
        if Value::Object(c.clone()).to_string().len() > MAX_COMMAND {
            return AiResult::err("The message is too large (images included).");
        }
        let _ = kind;
        self.request(Value::Object(c), REQUEST_TIMEOUT)
    }

    /// The answer to a question of an extension (confirm, select, input). Only the fields pi knows: `cancelled`,
    /// `confirmed` or `value` (at most 100,000 characters); anything else cancels.
    pub fn respond(&self, res: &Value) {
        let Some(id) = res["id"].as_str().filter(|i| i.len() <= 200) else {
            return;
        };
        let mut out = json!({"type": "extension_ui_response", "id": id});
        if res["cancelled"] == true {
            out["cancelled"] = json!(true);
        } else if let Some(b) = res["confirmed"].as_bool() {
            out["confirmed"] = json!(b);
        } else if let Some(v) = res["value"].as_str() {
            out["value"] = json!(v.chars().take(100_000).collect::<String>());
        } else {
            out["cancelled"] = json!(true);
        }
        if let Ok(mut w) = self.stdin.lock() {
            let _ = writeln!(w, "{out}").and_then(|()| w.flush());
        }
    }

    /// The models pi offers with the saved sign-ins: `(provider, id, name)`.
    pub fn models(&self) -> Result<Vec<(String, String, String)>, String> {
        let r = self.command(&json!({"type": "get_available_models"}));
        if !r.ok {
            return Err(r
                .error
                .unwrap_or_else(|| "The models could not be listed.".into()));
        }
        let data = r.data.unwrap_or(Value::Null);
        Ok(data["models"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(|m| {
                let (p, id) = (m["provider"].as_str()?, m["id"].as_str()?);
                Some((
                    p.to_string(),
                    id.to_string(),
                    m["name"]
                        .as_str()
                        .filter(|n| !n.is_empty())
                        .unwrap_or(id)
                        .to_string(),
                ))
            })
            .collect())
    }

    /// Switches the running pi to a model. pi clamps the effort to what the model supports.
    pub fn use_model(&self, provider: &str, model_id: &str) -> Result<(), String> {
        let r =
            self.command(&json!({"type": "set_model", "provider": provider, "modelId": model_id}));
        if r.ok {
            Ok(())
        } else {
            Err(r
                .error
                .unwrap_or_else(|| "The model could not be changed.".into()))
        }
    }

    /// Back to an earlier conversation of this model. The file comes from `list_sessions`, never from the window.
    pub fn switch_session(&self, session_path: &Path) -> Result<(), String> {
        let r = self.request(
            json!({"type": "switch_session", "sessionPath": session_path.to_string_lossy()}),
            REQUEST_TIMEOUT,
        );
        if r.ok {
            Ok(())
        } else {
            Err(r
                .error
                .unwrap_or_else(|| "The conversation could not be opened.".into()))
        }
    }

    /// How long each finished task of the open conversation took ("Worked for" in a reopened one): pi keeps only the
    /// start of a message, the end is the time its session entry was written. `get_entries` is not a command of the
    /// chat (`COMMANDS`), SOMA asks it itself. Empty when pi cannot say.
    pub fn run_times(&self) -> Vec<(String, f64)> {
        let r = self.request(json!({"type": "get_entries"}), REQUEST_TIMEOUT);
        let Some(d) = r.data.filter(|_| r.ok) else {
            return Vec::new();
        };
        let entries = d["entries"].as_array().cloned().unwrap_or_default();
        run_durations(&entries, &d["leafId"])
    }

    /// The messages of the open conversation (`get_messages`), for showing an earlier one.
    pub fn messages(&self) -> Result<Vec<Value>, String> {
        let r = self.command(&json!({"type": "get_messages"}));
        if !r.ok {
            return Err(r
                .error
                .unwrap_or_else(|| "The conversation could not be read.".into()));
        }
        Ok(r.data
            .as_ref()
            .and_then(|d| d["messages"].as_array().or_else(|| d.as_array()))
            .cloned()
            .unwrap_or_default())
    }

    /// Waits up to `timeout` for the next record of the conversation.
    pub fn recv_event(&self, timeout: Duration) -> Option<Value> {
        self.events.lock().ok()?.recv_timeout(timeout).ok()
    }

    /// Everything that arrived so far, without waiting.
    pub fn try_events(&self) -> Vec<Value> {
        self.events
            .lock()
            .map(|r| r.try_iter().collect())
            .unwrap_or_default()
    }

    /// Ends pi. Its exit code is no error then.
    pub fn stop(&mut self) {
        if let Ok(mut s) = self.stopping.lock() {
            *s = true;
        }
        let _ = self.child.kill();
        let _ = self.child.wait();
    }

    /// pi's output ended without SOMA stopping it: the chat offers "Start LazyCAD AI again". Works on a shared handle
    /// (the app holds the client in an `Arc`), unlike `exited_unexpectedly`.
    pub fn crashed(&self) -> Option<String> {
        let stopping = self.stopping.lock().map(|s| *s).unwrap_or(false);
        let ended = self.ended.lock().map(|e| *e).unwrap_or(false);
        (ended && !stopping).then(|| self.explain("LazyCAD AI stopped unexpectedly."))
    }

    /// The process ended by itself (not stopped by SOMA)?
    pub fn exited_unexpectedly(&mut self) -> Option<String> {
        let stopping = self.stopping.lock().map(|s| *s).unwrap_or(false);
        match self.child.try_wait() {
            Ok(Some(status)) if !stopping && !status.success() => Some(self.explain(&format!(
                "LazyCAD AI stopped unexpectedly (code {}).",
                status.code().unwrap_or(-1)
            ))),
            _ => None,
        }
    }
}

impl Drop for PiClient {
    fn drop(&mut self) {
        self.stop();
    }
}

const FORWARD_ONLY: &str = "SOMA keeps the history of a model forward only (new commits, nothing undone). Make a new commit instead.";

/// Rules of the permission extension. Inside the model folder everything is allowed, the agent moves, renames and
/// analyzes files freely. Leaving the folder, the internet and installing software ask. Dangerous commands and secrets
/// are denied, the agent learns why. Patterns use forward slashes, the extension folds Windows separators.
pub fn guard_policy(agent_dir: &str) -> Value {
    let own = format!("{}/*", agent_dir.replace('\\', "/"));
    let deny = |reason: &str| json!({"action": "deny", "reason": reason});
    let mut path = serde_json::Map::new();
    for (k, v) in [
        ("*", json!("allow")),
        ("*.env", json!("deny")),
        ("~/.ssh/*", json!("deny")),
        ("~/.aws/*", json!("deny")),
        ("~/.gnupg/*", json!("deny")),
        ("~/.pi/*", json!("deny")),
    ] {
        path.insert(k.into(), v);
    }
    path.insert(
        own,
        deny("This is where SOMA keeps the sign-in of SOMA AI."),
    );
    let mut bash = serde_json::Map::new();
    bash.insert("*".into(), json!("allow"));
    for k in [
        "curl *",
        "wget *",
        "pip *",
        "pip3 *",
        "python -m pip *",
        "npm *",
        "npx *",
    ] {
        bash.insert(k.into(), json!("ask"));
    }
    for k in ["sudo *", "rm -rf /*", "rm -rf ~*", "shutdown *", "format *"] {
        bash.insert(k.into(), json!("deny"));
    }
    bash.insert("git push *".into(), deny("Publishing is up to the user."));
    for k in [
        "git reset *",
        "git checkout *",
        "git restore *",
        "git rebase *",
        "git branch *",
        "git clean *",
        "git stash *",
    ] {
        bash.insert(k.into(), deny(FORWARD_ONLY));
    }
    json!({"permission": {"*": "allow", "external_directory": {"*": "ask"}, "path": path, "bash": bash}})
}

/// Reads a JSON file of pi's folder. One that is not valid JSON is copied to `<file>.broken-<ms>` first and an empty
/// object is used (`readJson`): nothing is overwritten silently.
fn read_json_object(file: &Path) -> serde_json::Map<String, Value> {
    let Ok(text) = std::fs::read_to_string(file) else {
        return Default::default();
    };
    if let Ok(Value::Object(o)) = serde_json::from_str::<Value>(&text) {
        return o;
    }
    let ms = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0, |d| d.as_millis());
    let backup = format!("{}.broken-{ms}", file.display());
    let _ = std::fs::copy(file, &backup);
    eprintln!(
        "[somaai] {} was not valid JSON, kept as {backup}",
        file.file_name()
            .map_or_else(String::new, |n| n.to_string_lossy().into_owned())
    );
    Default::default()
}

/// Writes JSON into pi's folder, owner-only on Unix (it may hold the sign-in), and not again when nothing changed.
pub fn write_json_private(file: &Path, data: &Value) -> std::io::Result<()> {
    if let Some(parent) = file.parent() {
        std::fs::create_dir_all(parent)?;
    }
    let text = format!(
        "{}\n",
        serde_json::to_string_pretty(data).unwrap_or_default()
    );
    if std::fs::read_to_string(file).is_ok_and(|t| t == text) {
        return Ok(());
    }
    std::fs::write(file, text)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(file, std::fs::Permissions::from_mode(0o600))?;
    }
    Ok(())
}

/// Puts SOMA's part of pi's configuration in place before each start. Keys SOMA does not set (the user's model) stay.
pub fn prepare_ai_dir(ai_dir: &Path) -> std::io::Result<()> {
    let settings_file = ai_dir.join("settings.json");
    let mut settings = read_json_object(&settings_file);
    // A model folder can come from anywhere (Open folder, a .soma from someone else): never load extensions from it
    settings.insert("defaultProjectTrust".into(), json!("never"));
    settings.insert("quietStartup".into(), json!(true));
    write_json_private(&settings_file, &Value::Object(settings))?;
    write_json_private(
        &ai_dir.join("extensions/pi-permission-system/config.json"),
        &guard_policy(&ai_dir.to_string_lossy()),
    )
}

/// The files LazyCAD AI starts with: pi's RPC entry or binary and the extensions.
pub struct PiParts<'a> {
    /// The permission extension. LazyCAD AI never starts without it.
    pub guard: Option<&'a Path>,
    pub own_extension: Option<&'a Path>,
    pub search_extension: Option<&'a Path>,
    pub system_prompt: Option<&'a Path>,
    pub units: Option<&'a str>,
    /// Continue the last conversation of the model (false after "Load file").
    pub continue_last: bool,
}

/// The arguments of pi for one open model. Fails without the permission extension.
pub fn pi_args(parts: &PiParts<'_>) -> Result<Vec<String>, String> {
    let Some(guard) = parts.guard else {
        return Err("LazyCAD AI is missing from this installation. Please reinstall SOMA.".into());
    };
    let s = |p: &Path| p.to_string_lossy().into_owned();
    let mut args: Vec<String> = vec!["--mode".into(), "rpc".into()];
    if parts.continue_last {
        args.push("--continue".into());
    }
    args.extend(
        [
            "--no-approve",
            "--offline",
            "--no-mcp",
            "-ne",
            "-ns",
            "-np",
            "--no-themes",
            "-e",
        ]
        .map(String::from),
    );
    args.push(s(guard));
    for ext in [parts.own_extension, parts.search_extension]
        .into_iter()
        .flatten()
    {
        args.extend(["-e".into(), s(ext)]);
    }
    if let Some(p) = parts.system_prompt {
        args.extend(["--append-system-prompt".into(), s(p)]);
    }
    if let Some(u) = parts.units {
        args.extend(["--append-system-prompt".into(), u.into()]);
    }
    Ok(args)
}

#[derive(Debug, Clone, PartialEq)]
pub struct SessionInfo {
    pub id: String,
    /// The file pi keeps the conversation in.
    pub path: PathBuf,
    /// The name of the conversation, else its first message.
    pub title: String,
    /// Time of the last change in ms.
    pub modified: f64,
    pub messages: usize,
}

/// The conversations of a model folder with LazyCAD AI, newest first (`SessionManager.list` of pi's SDK in the Electron app).
/// pi keeps one JSON-lines file per conversation under `<ai_dir>/sessions/<folder>/`; the first line names the folder it
/// belongs to, so this reads the headers instead of trusting how the folder names are made. Conversations without a
/// message are not listed.
pub fn list_sessions(ai_dir: &Path, model_dir: &Path) -> Vec<SessionInfo> {
    let same = |a: &Path, b: &Path| {
        std::fs::canonicalize(a).ok() == std::fs::canonicalize(b).ok() || a == b
    };
    let mut out = Vec::new();
    let Ok(folders) = std::fs::read_dir(ai_dir.join("sessions")) else {
        return out;
    };
    for folder in folders.flatten() {
        let Ok(files) = std::fs::read_dir(folder.path()) else {
            continue;
        };
        for f in files.flatten() {
            let path = f.path();
            if path.extension().is_none_or(|e| e != "jsonl") {
                continue;
            }
            let Ok(file) = std::fs::File::open(&path) else {
                continue;
            };
            let mut lines = BufReader::new(file).lines().map_while(Result::ok);
            let Some(head) = lines
                .next()
                .and_then(|l| serde_json::from_str::<Value>(&l).ok())
            else {
                continue;
            };
            if head["type"] != "session"
                || !head["cwd"]
                    .as_str()
                    .is_some_and(|c| same(Path::new(c), model_dir))
            {
                continue;
            }
            let (mut messages, mut name, mut first) = (0, None::<String>, None::<String>);
            for l in lines {
                let Ok(e) = serde_json::from_str::<Value>(&l) else {
                    continue;
                };
                match e["type"].as_str() {
                    Some("message") => {
                        messages += 1;
                        if first.is_none() && e["message"]["role"] == "user" {
                            first = e["message"]["content"]
                                .as_array()
                                .and_then(|c| c.iter().find_map(|p| p["text"].as_str()))
                                .map(String::from);
                        }
                    }
                    Some("session_info") => {
                        name = e["name"]
                            .as_str()
                            .filter(|n| !n.trim().is_empty())
                            .map(|n| n.trim().to_string())
                    }
                    _ => {}
                }
            }
            if messages == 0 {
                continue;
            }
            let modified = f
                .metadata()
                .ok()
                .and_then(|m| m.modified().ok())
                .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                .map_or(0.0, |d| d.as_secs_f64() * 1000.0);
            let title = name
                .or(first)
                .map(|t| {
                    t.split_whitespace()
                        .collect::<Vec<_>>()
                        .join(" ")
                        .chars()
                        .take(80)
                        .collect()
                })
                .unwrap_or_default();
            out.push(SessionInfo {
                id: head["id"].as_str().unwrap_or("").to_string(),
                path,
                title,
                modified,
                messages,
            });
        }
    }
    out.sort_by(|a, b| {
        b.modified
            .partial_cmp(&a.modified)
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    out
}

/// Duration of each task on the active branch of a conversation, by the timestamp of the assistant message that ended
/// it (`runDurations`). A task starts with a message of the person after the previous task ended (a message sent while
/// it works steers it) and ends with the last answer that calls no tool.
pub fn run_durations(entries: &[Value], leaf_id: &Value) -> Vec<(String, f64)> {
    let by_id: HashMap<&str, &Value> = entries
        .iter()
        .filter_map(|e| Some((e["id"].as_str()?, e)))
        .collect();
    let mut branch = Vec::new();
    let mut seen = std::collections::HashSet::new();
    let mut id = leaf_id.as_str();
    while let Some(i) = id.filter(|i| by_id.contains_key(i) && !seen.contains(i)) {
        seen.insert(i);
        branch.push(by_id[i]);
        id = by_id[i]["parentId"].as_str();
    }
    branch.reverse();
    let mut out: Vec<(String, f64)> = Vec::new();
    let (mut start, mut key, mut ended) = (0.0, None::<String>, true);
    for e in branch {
        let m = &e["message"];
        if e["type"] != "message" || !m.is_object() {
            continue;
        }
        let at = e["timestamp"].as_str().and_then(parse_iso_ms);
        if m["role"] == "user" {
            if ended {
                start = m["timestamp"].as_f64().or(at).unwrap_or(f64::NAN);
                key = None;
                ended = false;
            }
        } else if m["role"] == "assistant"
            && start != 0.0
            && !start.is_nan()
            && m["stopReason"] != "toolUse"
        {
            if let (Some(ts), Some(at)) = (m["timestamp"].as_f64(), at) {
                if let Some(k) = key.take() {
                    out.retain(|(name, _)| *name != k);
                }
                let k = crate::js_number::to_string(ts);
                key = Some(k.clone());
                if at > start {
                    out.push((k, at - start));
                }
                ended = true;
            }
        }
    }
    out
}

/// `Date.parse` for the ISO times pi writes (`2026-12-03T10:20:30.123Z`), in ms.
fn parse_iso_ms(s: &str) -> Option<f64> {
    let (date, rest) = s.split_once('T')?;
    let mut d = date.split('-');
    let (y, m, day): (i64, i64, i64) = (
        d.next()?.parse().ok()?,
        d.next()?.parse().ok()?,
        d.next()?.parse().ok()?,
    );
    let time = rest.strip_suffix('Z')?;
    let (hms, frac) = time.split_once('.').unwrap_or((time, "0"));
    let mut t = hms.split(':');
    let (h, mi, sec): (i64, i64, i64) = (
        t.next()?.parse().ok()?,
        t.next()?.parse().ok()?,
        t.next()?.parse().ok()?,
    );
    let ms: f64 = format!("0.{frac}").parse::<f64>().ok()? * 1000.0;
    let days = crate::zipio::days_from_civil(y, m, day);
    Some(((days * 86400 + h * 3600 + mi * 60 + sec) as f64) * 1000.0 + ms.round())
}

// The tests drive fake `sh` and Python scripts, so they run on Unix only (I-017)
#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    /// A fake pi: a Python script that answers the RPC commands the way pi does.
    fn fake_pi(dir: &Path, body: &str) -> std::path::PathBuf {
        let p = dir.join("fakepi.py");
        std::fs::write(
            &p,
            format!("#!/usr/bin/env python3\nimport sys, json\n{body}\n"),
        )
        .unwrap();
        std::fs::set_permissions(&p, std::fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    const PI: &str = r#"
for line in sys.stdin:
    c = json.loads(line)
    def reply(ok=True, data=None, error=None):
        print(json.dumps({"type": "response", "id": c["id"], "success": ok, "data": data, "error": error}), flush=True)
    if c["type"] == "get_state":
        sys.stderr.write("pi started\n"); reply(data={"model": "m"})
    elif c["type"] == "prompt":
        print(json.dumps({"type": "agent_start"}), flush=True)
        print(json.dumps({"type": "message", "text": "hi   there"}), flush=True)
        reply(data={"echo": c["message"]})
        print(json.dumps({"type": "agent_settled"}), flush=True)
    elif c["type"] == "abort":
        reply(ok=False, error="nothing to abort")
    elif c["type"] == "die":
        sys.exit(3)
"#;

    #[test]
    fn talks_json_lines_and_streams_events() {
        let d = tempfile::tempdir().unwrap();
        let pi = fake_pi(d.path(), PI);
        let mut c = PiClient::start(&pi, &[], d.path(), &pi_process_env(d.path())).unwrap();
        let r = c.command(&json!({"type": "prompt", "message": "build a box", "id": "evil"}));
        assert_eq!(
            r,
            AiResult {
                ok: true,
                data: Some(json!({"echo": "build a box"})),
                error: None
            }
        );
        let evs: Vec<Value> = (0..3)
            .filter_map(|_| c.recv_event(Duration::from_secs(5)))
            .collect();
        assert_eq!(
            evs.iter()
                .map(|e| e["type"].as_str().unwrap())
                .collect::<Vec<_>>(),
            ["agent_start", "message", "agent_settled"]
        );
        assert_eq!(
            evs[1]["text"], "hi \u{2028} there",
            "a line separator inside a string does not split the record"
        );
        let a = c.command(&json!({"type": "abort"}));
        assert_eq!(a.error.as_deref(), Some("nothing to abort"));
        c.stop();
    }

    const PI_UI: &str = r#"
for line in sys.stdin:
    c = json.loads(line)
    def reply(ok=True, data=None, error=None):
        print(json.dumps({"type": "response", "id": c["id"], "success": ok, "data": data, "error": error}), flush=True)
    t = c["type"]
    if t == "get_state":
        reply(data={})
    elif t == "get_available_models":
        reply(data={"models": [{"provider": "anthropic", "id": "claude-opus-5-5", "name": "Claude Opus 5.5"}, {"provider": "openai", "id": "gpt-x"}, {"id": "no-provider"}]})
    elif t == "set_model":
        if c["modelId"] == "bad":
            reply(ok=False, error="model not offered")
        else:
            reply(data={"provider": c["provider"], "id": c["modelId"]})
    elif t == "extension_ui_response":
        print(json.dumps({"type": "echo", "got": c}), flush=True)
"#;

    #[test]
    fn models_are_listed_and_chosen_and_questions_answered() {
        let d = tempfile::tempdir().unwrap();
        let pi = fake_pi(d.path(), PI_UI);
        let mut c = PiClient::start(&pi, &[], d.path(), &[]).unwrap();
        let m = c.models().unwrap();
        assert_eq!(
            m,
            [
                (
                    "anthropic".to_string(),
                    "claude-opus-5-5".to_string(),
                    "Claude Opus 5.5".to_string()
                ),
                (
                    "openai".to_string(),
                    "gpt-x".to_string(),
                    "gpt-x".to_string()
                )
            ]
        );
        assert!(c.use_model("openai", "gpt-x").is_ok());
        assert_eq!(
            c.use_model("openai", "bad").unwrap_err(),
            "model not offered"
        );
        c.respond(&json!({"id": "q1", "confirmed": true, "junk": 1}));
        c.respond(&json!({"id": "q2", "value": "Yes, allow for this session"}));
        c.respond(&json!({"id": "q3", "cancelled": true}));
        c.respond(&json!({"id": "q4"}));
        c.respond(&json!({"no-id": 1}));
        let got: Vec<Value> = (0..4)
            .filter_map(|_| c.recv_event(Duration::from_secs(5)))
            .map(|e| e["got"].clone())
            .collect();
        assert_eq!(
            got[0],
            json!({"type": "extension_ui_response", "id": "q1", "confirmed": true})
        );
        assert_eq!(got[1]["value"], "Yes, allow for this session");
        assert_eq!(got[2]["cancelled"], true);
        assert_eq!(
            got[3]["cancelled"], true,
            "an answer with nothing in it cancels"
        );
        c.stop();
    }

    #[test]
    fn earlier_conversations_of_a_folder_newest_first() {
        let d = tempfile::tempdir().unwrap();
        let (ai, model, other) = (
            d.path().join("ai"),
            d.path().join("model"),
            d.path().join("other"),
        );
        for p in [&model, &other] {
            std::fs::create_dir_all(p).unwrap();
        }
        let write = |dir: &str, name: &str, cwd: &Path, lines: &[&str]| {
            let f = ai.join("sessions").join(dir);
            std::fs::create_dir_all(&f).unwrap();
            let head = format!(
                r#"{{"type":"session","version":3,"id":"{name}","timestamp":"t","cwd":"{}"}}"#,
                cwd.display()
            );
            std::fs::write(
                f.join(format!("{name}.jsonl")),
                format!("{head}\n{}\n", lines.join("\n")),
            )
            .unwrap();
        };
        let user = |t: &str| {
            format!(
                r#"{{"type":"message","id":"u","message":{{"role":"user","content":[{{"type":"text","text":"{t}"}}]}}}}"#
            )
        };
        write(
            "a",
            "first",
            &model,
            &[
                &user("make a   box\\nplease"),
                r#"{"type":"message","id":"x","message":{"role":"assistant","content":[]}}"#,
            ],
        );
        write(
            "b",
            "named",
            &model,
            &[
                &user("ignored"),
                r#"{"type":"session_info","name":"  The lid  "}"#,
            ],
        );
        write(
            "a",
            "empty",
            &model,
            &[r#"{"type":"model_change","provider":"x"}"#],
        );
        write("c", "elsewhere", &other, &[&user("not mine")]);
        std::fs::write(ai.join("sessions/a/notes.txt"), "x").unwrap();
        std::fs::write(ai.join("sessions/a/broken.jsonl"), "not json\n").unwrap();
        let old = std::time::SystemTime::now() - Duration::from_secs(3600);
        std::fs::OpenOptions::new()
            .write(true)
            .open(ai.join("sessions/a/first.jsonl"))
            .unwrap()
            .set_modified(old)
            .unwrap();
        let list = list_sessions(&ai, &model);
        assert_eq!(
            list.iter()
                .map(|s| (s.id.as_str(), s.title.as_str(), s.messages))
                .collect::<Vec<_>>(),
            [("named", "The lid", 1), ("first", "make a box please", 2)]
        );
        assert!(list_sessions(&ai, &d.path().join("nothing")).is_empty());
        assert!(list_sessions(&d.path().join("no-ai"), &model).is_empty());
    }

    const PI_SESSIONS: &str = r#"
for line in sys.stdin:
    c = json.loads(line)
    def reply(ok=True, data=None, error=None):
        print(json.dumps({"type": "response", "id": c["id"], "success": ok, "data": data, "error": error}), flush=True)
    t = c["type"]
    if t == "get_state":
        reply(data={})
    elif t == "switch_session":
        reply(ok=c["sessionPath"] == "/ok.jsonl", error="no such conversation")
    elif t == "get_messages":
        reply(data={"messages": [{"role": "user", "content": [{"type": "text", "text": "hi"}]}]})
"#;

    #[test]
    fn switching_and_reading_a_conversation() {
        let d = tempfile::tempdir().unwrap();
        let pi = fake_pi(d.path(), PI_SESSIONS);
        let mut c = PiClient::start(&pi, &[], d.path(), &[]).unwrap();
        assert!(c.switch_session(Path::new("/ok.jsonl")).is_ok());
        assert_eq!(
            c.switch_session(Path::new("/other.jsonl")).unwrap_err(),
            "no such conversation"
        );
        assert_eq!(c.messages().unwrap().len(), 1);
        c.stop();
    }

    #[test]
    fn only_the_chats_commands_pass() {
        let d = tempfile::tempdir().unwrap();
        let pi = fake_pi(d.path(), PI);
        let c = PiClient::start(&pi, &[], d.path(), &[]).unwrap();
        assert_eq!(
            c.command(&json!({"type": "bash", "command": "rm -rf /"}))
                .error
                .as_deref(),
            Some("Unknown request: bash")
        );
        assert_eq!(
            c.command(&json!({"nothing": 1})).error.as_deref(),
            Some("Unknown request: undefined")
        );
        assert_eq!(
            c.command(&json!([1])).error.as_deref(),
            Some("Invalid request.")
        );
        assert!(
            !COMMANDS.contains(&"bash")
                && !COMMANDS.contains(&"export_html")
                && !COMMANDS.contains(&"switch_session")
        );
    }

    #[test]
    fn a_pi_that_never_answers_or_cannot_start_is_reported() {
        let d = tempfile::tempdir().unwrap();
        let missing = PiClient::start(&d.path().join("nope"), &[], d.path(), &[]);
        assert!(
            missing
                .err()
                .unwrap()
                .starts_with("LazyCAD AI could not start")
        );
        let gone = PiClient::start(
            &fake_pi(d.path(), "sys.stderr.write('boom\\n'); sys.exit(2)"),
            &[],
            d.path(),
            &[],
        );
        let e = gone.err().unwrap();
        assert!(
            e.contains("LazyCAD AI has stopped") || e.contains("not running"),
            "{e}"
        );
        assert!(
            PiClient::start(Path::new("/bin/sh"), &[], &d.path().join("missing"), &[])
                .err()
                .unwrap()
                .contains("no longer exists")
        );
    }

    #[test]
    fn a_crash_is_noticed_but_stopping_is_not_an_error() {
        let d = tempfile::tempdir().unwrap();
        let pi = fake_pi(d.path(), PI);
        let mut c = PiClient::start(&pi, &[], d.path(), &[]).unwrap();
        let r = c.request(json!({"type": "die"}), Duration::from_secs(5));
        assert!(!r.ok);
        std::thread::sleep(Duration::from_millis(200));
        assert!(
            c.exited_unexpectedly()
                .unwrap()
                .contains("stopped unexpectedly (code 3)")
        );
        let mut ok = PiClient::start(&pi, &[], d.path(), &[]).unwrap();
        ok.stop();
        assert!(ok.exited_unexpectedly().is_none());
    }

    /// Against the real pi (`PI_BIN=/path/to/pi cargo test -p soma-core real_pi -- --ignored`): it starts in RPC mode in an
    /// isolated folder and answers `get_state` without any sign-in.
    #[test]
    #[ignore = "needs a pi installation"]
    fn real_pi_answers_get_state() {
        let pi = std::env::var("PI_BIN").expect("PI_BIN");
        let d = tempfile::tempdir().unwrap();
        let ai = d.path().join("somaai");
        std::fs::create_dir_all(&ai).unwrap();
        let args: Vec<String> = ["--mode", "rpc", "--no-approve", "--offline"]
            .iter()
            .map(|s| s.to_string())
            .collect();
        let mut c = PiClient::start(Path::new(&pi), &args, d.path(), &pi_process_env(&ai))
            .expect("pi starts");
        let r = c.command(&json!({"type": "get_state"}));
        assert!(r.ok, "{r:?}");
        assert!(r.data.is_some_and(|d| d.is_object()));
        assert_eq!(
            c.command(&json!({"type": "bash"})).error.as_deref(),
            Some("Unknown request: bash")
        );
        c.stop();
    }

    #[test]
    fn pi_never_starts_without_the_permission_extension() {
        let guard = Path::new("/x/guard");
        let none = PiParts {
            guard: None,
            own_extension: None,
            search_extension: None,
            system_prompt: None,
            units: None,
            continue_last: true,
        };
        assert!(
            pi_args(&none)
                .unwrap_err()
                .contains("missing from this installation")
        );
        let all = PiParts {
            guard: Some(guard),
            own_extension: Some(Path::new("/x/soma.ts")),
            search_extension: None,
            system_prompt: Some(Path::new("/x/system.md")),
            units: units_prompt("in"),
            continue_last: false,
        };
        let a = pi_args(&all).unwrap();
        assert_eq!(&a[..2], ["--mode", "rpc"]);
        assert!(
            !a.contains(&"--continue".to_string())
                && a.contains(&"--no-approve".to_string())
                && a.contains(&"--offline".to_string())
        );
        let e = a.iter().position(|x| x == "-e").unwrap();
        assert_eq!(a[e + 1], "/x/guard");
        assert!(
            a.windows(2).any(|w| w == ["-e", "/x/soma.ts"])
                && a.windows(2)
                    .any(|w| w == ["--append-system-prompt", "/x/system.md"])
        );
        assert_eq!(
            a.iter().filter(|x| *x == "--append-system-prompt").count(),
            2
        );
    }

    #[test]
    fn the_policy_denies_secrets_publishing_and_rewriting_history() {
        let p = guard_policy("C:\\Users\\me\\somaai");
        assert_eq!(p["permission"]["*"], "allow");
        assert_eq!(p["permission"]["external_directory"]["*"], "ask");
        assert_eq!(p["permission"]["path"]["*.env"], "deny");
        assert_eq!(
            p["permission"]["path"]["C:/Users/me/somaai/*"]["action"],
            "deny"
        );
        let bash = &p["permission"]["bash"];
        assert_eq!(
            (
                bash["curl *"].as_str(),
                bash["pip *"].as_str(),
                bash["sudo *"].as_str()
            ),
            (Some("ask"), Some("ask"), Some("deny"))
        );
        assert_eq!(
            bash["git push *"]["reason"],
            "Publishing is up to the user."
        );
        for g in [
            "reset", "checkout", "restore", "rebase", "branch", "clean", "stash",
        ] {
            assert_eq!(bash[format!("git {g} *")]["action"], "deny", "git {g}");
        }
    }

    #[test]
    fn the_ai_folder_is_prepared_without_losing_the_users_keys_or_a_broken_file() {
        let d = tempfile::tempdir().unwrap();
        std::fs::write(
            d.path().join("settings.json"),
            r#"{"defaultModel":"gpt","quietStartup":false}"#,
        )
        .unwrap();
        prepare_ai_dir(d.path()).unwrap();
        let s: Value =
            serde_json::from_str(&std::fs::read_to_string(d.path().join("settings.json")).unwrap())
                .unwrap();
        assert_eq!(
            (
                s["defaultModel"].as_str(),
                s["quietStartup"].as_bool(),
                s["defaultProjectTrust"].as_str()
            ),
            (Some("gpt"), Some(true), Some("never"))
        );
        assert!(
            d.path()
                .join("extensions/pi-permission-system/config.json")
                .exists()
        );
        std::fs::write(d.path().join("settings.json"), "{ broken").unwrap();
        prepare_ai_dir(d.path()).unwrap();
        let backups = std::fs::read_dir(d.path())
            .unwrap()
            .flatten()
            .filter(|e| {
                e.file_name()
                    .to_string_lossy()
                    .starts_with("settings.json.broken-")
            })
            .count();
        assert_eq!(
            backups, 1,
            "a broken file is kept, not overwritten silently"
        );
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            assert_eq!(
                std::fs::metadata(d.path().join("settings.json"))
                    .unwrap()
                    .permissions()
                    .mode()
                    & 0o777,
                0o600
            );
        }
    }

    #[test]
    fn units_and_durations() {
        assert!(units_prompt("in").unwrap().contains("25.4") && units_prompt("mm").is_none());
        let entries = vec![
            json!({"id":"a","type":"message","timestamp":"2026-12-03T10:00:00.000Z","message":{"role":"user","timestamp":1000.0}}),
            json!({"id":"b","parentId":"a","type":"message","timestamp":"2026-12-03T10:00:03.500Z","message":{"role":"assistant","timestamp":2000.0,"stopReason":"toolUse"}}),
            json!({"id":"c","parentId":"b","type":"message","timestamp":"2026-12-03T10:00:09.000Z","message":{"role":"assistant","timestamp":3000.0,"stopReason":"stop"}}),
        ];
        let start_ms = parse_iso_ms("2026-12-03T10:00:00.000Z").unwrap();
        assert_eq!(parse_iso_ms("1970-01-01T00:00:01.250Z"), Some(1250.0));
        // the task starts at the user's own timestamp (1000 ms), so the duration is the end time minus that
        let d = run_durations(&entries, &json!("c"));
        assert_eq!(
            d,
            vec![(
                "3000".to_string(),
                parse_iso_ms("2026-12-03T10:00:09.000Z").unwrap() - 1000.0
            )]
        );
        assert!(start_ms > 1e12);
        assert!(run_durations(&entries, &json!("missing")).is_empty());
    }
}
