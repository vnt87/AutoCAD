//! "Sign in with ChatGPT" and "with GitHub Copilot" (`app/src/main/somaaiauth.ts` `signIn`, `app/resources/somaai/signin.mjs`).
//!
//! pi's own login runs in pi's SDK, so SOMA starts `node signin.mjs <pi index.js> <auth.json> <provider> <device id>` and reads
//! JSON lines from it: `{url}`, `{url, code}` (device flow), `{info}`, `{ok}`, `{error}`. Closing its stdin cancels it. The
//! token ends up in pi's `auth.json`; SOMA never sees it and never passes one on. The module returns what the shell has to
//! show (the page to open, the code to type); opening the browser stays with the caller (not in tests).
//!
//! Needs Node and pi's package (`node_modules/@earendil-works/pi-coding-agent/dist/bundle/index.js`). Without them
//! `start_sign_in` says so instead of failing late (ISSUES I-029).

use crate::aiauth;
use serde_json::Value;
use std::io::{BufRead, BufReader};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::sync::mpsc::{Receiver, channel};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};

/// How long a sign-in may wait for the person (15 minutes, as in the Electron app).
pub const SIGN_IN_TIMEOUT: Duration = Duration::from_secs(15 * 60);

/// An account sign-in through pi's own login. `code`: GitHub's device flow, the person types a code on the page.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct AccountProvider {
    pub id: &'static str,
    pub label: &'static str,
    pub plan: &'static str,
    pub code: bool,
}

pub const ACCOUNT_PROVIDERS: [AccountProvider; 2] = [
    AccountProvider {
        id: "openai",
        label: "ChatGPT",
        plan: "your ChatGPT Plus or Pro plan",
        code: false,
    },
    AccountProvider {
        id: "github-copilot",
        label: "GitHub Copilot",
        plan: "your GitHub Copilot plan",
        code: true,
    },
];

pub fn account_provider(id: &str) -> Option<AccountProvider> {
    ACCOUNT_PROVIDERS.iter().copied().find(|p| p.id == id)
}

/// The page pi names, and for the device flow the code to type there.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SignInPage {
    pub url: String,
    pub code: Option<String>,
}

/// One line of the helper, checked: only web addresses reach the browser, only a short code of letters and digits the window.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SignInLine {
    Page(SignInPage),
    Info(String),
    Error(String),
}

pub fn parse_line(line: &str) -> Option<SignInLine> {
    let v: Value = serde_json::from_str(line.trim()).ok()?;
    if let Some(e) = v["error"].as_str() {
        return Some(SignInLine::Error(e.to_string()));
    }
    if let Some(url) = v["url"].as_str().filter(|u| u.starts_with("https://")) {
        let code = v["code"]
            .as_str()
            .filter(|c| (4..=24).contains(&c.len()))
            .filter(|c| c.chars().all(|x| x.is_ascii_alphanumeric() || x == '-'))
            .map(String::from);
        return Some(SignInLine::Page(SignInPage {
            url: url.to_string(),
            code,
        }));
    }
    v["info"].as_str().map(|m| SignInLine::Info(m.to_string()))
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SignInOutcome {
    Ok,
    Cancelled,
    Failed(String),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SignInEvent {
    Page(SignInPage),
    Info(String),
    Done(SignInOutcome),
}

/// A running sign-in. `try_events` is polled by the shell; `cancel` ends it.
pub struct SignInHandle {
    events: Mutex<Receiver<SignInEvent>>,
    child: Arc<Mutex<Option<Child>>>,
    cancelled: Arc<Mutex<bool>>,
}

impl SignInHandle {
    pub fn try_events(&self) -> Vec<SignInEvent> {
        let rx = self.events.lock().unwrap();
        std::iter::from_fn(|| rx.try_recv().ok()).collect()
    }

    /// Ends the helper. Its result is `Cancelled`, not an error.
    pub fn cancel(&self) {
        *self.cancelled.lock().unwrap() = true;
        if let Some(c) = self.child.lock().unwrap().as_mut() {
            let _ = c.kill();
        }
    }
}

/// pi's SDK bundle inside a pi package folder.
pub fn index_in(pi_package: &Path) -> Option<PathBuf> {
    let f = pi_package.join("dist").join("bundle").join("index.js");
    f.exists().then_some(f)
}

/// Where pi's SDK is: `SOMA_PI_INDEX` (the file), else `SOMA_PI_PACKAGE` (the package folder), else `app/node_modules` of the
/// repository the binary was built in (development).
pub fn find_pi_index() -> Option<PathBuf> {
    if let Some(f) = std::env::var_os("SOMA_PI_INDEX").map(PathBuf::from) {
        return f.exists().then_some(f);
    }
    if let Some(p) = std::env::var_os("SOMA_PI_PACKAGE").map(PathBuf::from) {
        return index_in(&p);
    }
    let repo = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../../../app/node_modules/@earendil-works/pi-coding-agent");
    index_in(&repo)
}

/// pi's RPC entry (`rpc-entry.js`, it adds `--mode rpc` itself), next to the SDK bundle `find_pi_index` finds.
pub fn find_pi_rpc_entry() -> Option<PathBuf> {
    let f = find_pi_index()?.with_file_name("rpc-entry.js");
    f.exists().then_some(f)
}

/// The permission extension LazyCAD AI never starts without: `SOMA_PI_GUARD`, else `app/node_modules` of the repository the
/// binary was built in (development), like the Electron app's `guardDir`.
pub fn find_guard() -> Option<PathBuf> {
    let dir = match std::env::var_os("SOMA_PI_GUARD") {
        Some(p) => PathBuf::from(p),
        None => Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../../app/node_modules/@gotgenes/pi-permission-system"),
    };
    dir.exists().then_some(dir)
}

/// The helper script next to LazyCAD AI's other files.
pub fn helper_in(ai_resources: &Path) -> Option<PathBuf> {
    let f = ai_resources.join("signin.mjs");
    f.exists().then_some(f)
}

/// `SOMA_NODE`, else `node` on the PATH.
pub fn node_program() -> PathBuf {
    std::env::var_os("SOMA_NODE")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("node"))
}

/// pi's device id (`settings.json` of pi's folder): OpenAI knows the installation by it. Created once.
pub fn device_id(ai_dir: &Path) -> Result<String, String> {
    let file = ai_dir.join("settings.json");
    let mut obj = match std::fs::read_to_string(&file) {
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => serde_json::Map::new(),
        Err(e) => return Err(e.to_string()),
        Ok(t) => match serde_json::from_str::<Value>(&t) {
            Ok(Value::Object(o)) => o,
            _ => {
                return Err(format!(
                    "{} is not valid JSON. Fix or remove it first.",
                    file.display()
                ));
            }
        },
    };
    if let Some(id) = obj
        .get("deviceId")
        .and_then(Value::as_str)
        .filter(|s| !s.is_empty())
    {
        return Ok(id.to_string());
    }
    let id = uuid::Uuid::new_v4().to_string();
    obj.insert("deviceId".into(), Value::String(id.clone()));
    std::fs::create_dir_all(ai_dir).map_err(|e| e.to_string())?;
    crate::somaai::write_json_private(&file, &Value::Object(obj)).map_err(|e| e.to_string())?;
    Ok(id)
}

/// The model SOMA chooses for a provider just signed in to. Copilot: only one the account's catalog confirms.
fn model_for(provider: &str, auth: &Value) -> Option<String> {
    if provider == "github-copilot" {
        let cred = &auth[provider];
        let ids: Vec<&str> = cred["availableModelIds"]
            .as_array()?
            .iter()
            .filter_map(Value::as_str)
            .collect();
        if cred["type"] != "oauth" {
            return None;
        }
        return ["claude-opus-5.5", "claude-sonnet-5.5", "claude-sonnet-5"]
            .into_iter()
            .find(|m| ids.contains(m))
            .map(String::from);
    }
    Some(
        match provider {
            "openai" => "gpt-6.3-astra",
            "anthropic" | "opencode" => "claude-opus-5-5",
            "openrouter" => "anthropic/claude-opus-5.5",
            _ => return None,
        }
        .to_string(),
    )
}

/// After a successful sign-in pi starts with the recommended model of that provider, or its own choice there (no default
/// model saved), as `selectProvider` of the original does.
pub fn use_provider(ai_dir: &Path, provider: &str) -> Result<(), String> {
    let read = |name: &str| -> Value {
        std::fs::read_to_string(ai_dir.join(name))
            .ok()
            .and_then(|t| serde_json::from_str(&t).ok())
            .unwrap_or(Value::Null)
    };
    let auth = read("auth.json");
    let mut settings = match read("settings.json") {
        Value::Object(o) => o,
        _ => serde_json::Map::new(),
    };
    settings.insert("defaultProvider".into(), Value::String(provider.into()));
    match model_for(provider, &auth) {
        Some(m) => settings.insert("defaultModel".into(), Value::String(m)),
        None => settings.remove("defaultModel"),
    };
    crate::somaai::write_json_private(&ai_dir.join("settings.json"), &Value::Object(settings))
        .map_err(|e| format!("The model could not be saved: {e}"))
}

/// Starts the sign-in. `node` runs `helper`; the pieces are passed in so tests can use a fake helper.
pub fn start_sign_in(
    ai_dir: &Path,
    provider: &str,
    node: &Path,
    helper: &Path,
    pi_index: &Path,
) -> Result<SignInHandle, String> {
    let p = account_provider(provider).ok_or("Unknown provider.")?;
    let id =
        device_id(ai_dir).map_err(|e| format!("LazyCAD AI could not write its settings: {e}"))?;
    let mut cmd = Command::new(node);
    cmd.arg(helper)
        .arg(pi_index)
        .arg(ai_dir.join("auth.json"))
        .arg(p.id)
        .arg(&id)
        .current_dir(ai_dir)
        .env("PI_CODING_AGENT_DIR", ai_dir)
        .env("NODE_USE_ENV_PROXY", "1")
        .env("PI_SKIP_VERSION_CHECK", "1")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    let mut child = cmd.spawn().map_err(|e| {
        format!(
            "Node could not be started ({e}). Signing in needs Node: install it or set SOMA_NODE."
        )
    })?;
    let stdout = child.stdout.take().ok_or("no stdout")?;
    let stderr = child.stderr.take().ok_or("no stderr")?;
    // Dropping stdin would cancel the helper at once: keep it open inside the child record until the end.
    let stdin = child.stdin.take();
    let child = Arc::new(Mutex::new(Some(child)));
    let cancelled = Arc::new(Mutex::new(false));
    let (tx, rx) = channel::<SignInEvent>();
    let error_line = Arc::new(Mutex::new(String::new()));
    let stderr_tail = Arc::new(Mutex::new(String::new()));

    {
        let (tx, error_line) = (tx.clone(), error_line.clone());
        thread::spawn(move || {
            for line in BufReader::new(stdout).lines().map_while(Result::ok) {
                match parse_line(&line) {
                    Some(SignInLine::Page(p)) => {
                        let _ = tx.send(SignInEvent::Page(p));
                    }
                    Some(SignInLine::Info(m)) => {
                        let _ = tx.send(SignInEvent::Info(m));
                    }
                    Some(SignInLine::Error(e)) => *error_line.lock().unwrap() = e,
                    None => {}
                }
            }
        });
    }
    {
        let tail = stderr_tail.clone();
        thread::spawn(move || {
            for line in BufReader::new(stderr).lines().map_while(Result::ok) {
                let mut t = tail.lock().unwrap();
                t.push_str(&line);
                t.push('\n');
                let n = t.len().saturating_sub(2000);
                if n > 0 {
                    *t = t.split_off(n);
                }
            }
        });
    }
    {
        let (child, cancelled, ai_dir, provider) = (
            child.clone(),
            cancelled.clone(),
            ai_dir.to_path_buf(),
            p.id.to_string(),
        );
        thread::spawn(move || {
            let _stdin = stdin;
            let start = Instant::now();
            let code = loop {
                let mut guard = child.lock().unwrap();
                let Some(c) = guard.as_mut() else { break None };
                match c.try_wait() {
                    Ok(Some(s)) => break Some(s.code()),
                    Ok(None) => {}
                    Err(_) => break None,
                }
                if start.elapsed() > SIGN_IN_TIMEOUT {
                    *cancelled.lock().unwrap() = true;
                    let _ = c.kill();
                }
                drop(guard);
                thread::sleep(Duration::from_millis(50));
            };
            // the readers may still hold the last lines
            thread::sleep(Duration::from_millis(100));
            let signed_in = aiauth::accounts(&ai_dir)
                .iter()
                .any(|a| a.provider == provider && a.kind == "oauth");
            let err = error_line.lock().unwrap().clone();
            let outcome = if code == Some(Some(0)) && signed_in {
                let _ = use_provider(&ai_dir, &provider);
                SignInOutcome::Ok
            } else if *cancelled.lock().unwrap() || err == "cancelled" {
                SignInOutcome::Cancelled
            } else {
                let tail = stderr_tail.lock().unwrap().clone();
                let why = if !err.is_empty() {
                    err
                } else {
                    let l: Vec<&str> = tail.trim().lines().collect();
                    let l = l[l.len().saturating_sub(2)..].join(" ");
                    if l.is_empty() {
                        "Signing in did not work.".to_string()
                    } else {
                        l
                    }
                };
                SignInOutcome::Failed(why.chars().take(400).collect())
            };
            let _ = tx.send(SignInEvent::Done(outcome));
        });
    }
    Ok(SignInHandle {
        events: Mutex::new(rx),
        child,
        cancelled,
    })
}

/// Why a sign-in cannot start here, or the pieces it needs. The shell says this text instead of failing later.
pub fn sign_in_parts(ai_resources: &Path) -> Result<(PathBuf, PathBuf), String> {
    let missing = "LazyCAD AI is missing from this installation (pi's package or signin.mjs). Set SOMA_PI_PACKAGE and SOMA_AI_RESOURCES, or reinstall SOMA.";
    let index = find_pi_index().ok_or(missing)?;
    let helper = helper_in(ai_resources).ok_or(missing)?;
    Ok((index, helper))
}

/// The program and arguments that open `url` in the browser. Windows must not go through `cmd /C start`: cmd takes every `&` of
/// the address (OpenAI's sign-in page has several) as the end of the command, so the browser got only `...authorize?client_id=...`
/// and OpenAI answered "Invalid authorize request". `rundll32` hands the address over untouched.
fn browser_command(url: &str) -> (&'static str, Vec<String>) {
    if cfg!(target_os = "macos") {
        ("open", vec![url.to_string()])
    } else if cfg!(windows) {
        (
            "rundll32",
            vec!["url.dll,FileProtocolHandler".to_string(), url.to_string()],
        )
    } else {
        ("xdg-open", vec![url.to_string()])
    }
}

/// Opens a page in the system browser. Only `https://` addresses.
pub fn open_in_browser(url: &str) -> Result<(), String> {
    if !url.starts_with("https://") {
        return Err("Only web addresses are opened.".into());
    }
    let (prog, args) = browser_command(url);
    Command::new(prog)
        .args(args)
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()
        .map(|_| ())
        .map_err(|e| format!("The browser could not be opened ({e}). Open the address by hand."))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn pi_rpc_entry_and_guard_are_found_in_the_development_tree() {
        // `npm install` in app/ puts both there; without it (a fresh clone) there is nothing to find, which is fine
        if find_pi_index().is_some() {
            let e = find_pi_rpc_entry().expect("rpc-entry.js lies next to index.js");
            assert_eq!(e.file_name().unwrap(), "rpc-entry.js");
        }
        if let Some(g) = find_guard() {
            assert!(g.join("package.json").exists());
        }
    }

    #[test]
    fn the_browser_gets_the_whole_address_with_all_its_parameters() {
        let url = "https://auth.openai.com/api/accounts/authorize?client_id=x&response_type=code&state=a b";
        let (prog, args) = browser_command(url);
        assert_ne!(prog, "cmd", "cmd cuts the address at the first &");
        assert_eq!(args.last().map(String::as_str), Some(url));
    }

    #[test]
    fn lines_are_checked() {
        assert_eq!(
            parse_line(r#"{"url":"https://auth.example/x"}"#),
            Some(SignInLine::Page(SignInPage {
                url: "https://auth.example/x".into(),
                code: None
            }))
        );
        // a code only when it is short letters and digits
        let p = parse_line(r#"{"url":"https://github.com/login/device","code":"AB12-CD34"}"#);
        assert!(
            matches!(p, Some(SignInLine::Page(SignInPage { code: Some(c), .. })) if c == "AB12-CD34")
        );
        let p = parse_line(r#"{"url":"https://github.com/login/device","code":"a b; rm"}"#);
        assert!(matches!(
            p,
            Some(SignInLine::Page(SignInPage { code: None, .. }))
        ));
        // no browser for anything but https
        assert_eq!(parse_line(r#"{"url":"file:///etc/passwd"}"#), None);
        assert_eq!(parse_line(r#"{"url":"javascript:alert(1)"}"#), None);
        assert_eq!(
            parse_line(r#"{"error":"cancelled"}"#),
            Some(SignInLine::Error("cancelled".into()))
        );
        assert_eq!(parse_line("not json"), None);
    }

    #[test]
    fn device_id_is_created_once_and_kept() {
        let d = tempfile::tempdir().unwrap();
        let a = device_id(d.path()).unwrap();
        assert_eq!(a, device_id(d.path()).unwrap());
        std::fs::write(d.path().join("settings.json"), "nope").unwrap();
        assert!(
            device_id(d.path()).is_err(),
            "a broken file is never overwritten"
        );
    }

    #[test]
    fn default_model_follows_the_sign_in() {
        let d = tempfile::tempdir().unwrap();
        use_provider(d.path(), "openai").unwrap();
        assert_eq!(
            aiauth::default_model(d.path()),
            Some(("openai".into(), "gpt-6.3-astra".into()))
        );
        // Copilot: only what the account's catalog confirms
        std::fs::write(
            d.path().join("auth.json"),
            r#"{"github-copilot":{"type":"oauth","availableModelIds":["claude-sonnet-5"]}}"#,
        )
        .unwrap();
        use_provider(d.path(), "github-copilot").unwrap();
        assert_eq!(
            aiauth::default_model(d.path()),
            Some(("github-copilot".into(), "claude-sonnet-5".into()))
        );
    }

    #[cfg(unix)]
    fn fake_helper(dir: &Path, body: &str) -> PathBuf {
        let f = dir.join("helper.sh");
        std::fs::write(&f, body).unwrap();
        f
    }

    #[cfg(unix)]
    fn wait(h: &SignInHandle) -> (Vec<SignInEvent>, SignInOutcome) {
        let mut all = vec![];
        for _ in 0..200 {
            for e in h.try_events() {
                if let SignInEvent::Done(o) = e {
                    return (all, o);
                }
                all.push(e);
            }
            thread::sleep(Duration::from_millis(50));
        }
        panic!("no result");
    }

    #[cfg(unix)]
    #[test]
    fn a_fake_helper_signs_in() {
        let d = tempfile::tempdir().unwrap();
        // $1 index, $2 auth.json, $3 provider, $4 device id
        let helper = fake_helper(
            d.path(),
            "echo '{\"url\":\"https://github.com/login/device\",\"code\":\"WXYZ-1234\"}'\n\
             echo \"{\\\"$3\\\":{\\\"type\\\":\\\"oauth\\\",\\\"availableModelIds\\\":[\\\"claude-opus-5.5\\\"]}}\" > \"$2\"\n\
             echo '{\"ok\":true}'\n",
        );
        let ai = d.path().join("ai");
        std::fs::create_dir_all(&ai).unwrap();
        let h = start_sign_in(
            &ai,
            "github-copilot",
            Path::new("/bin/sh"),
            &helper,
            Path::new("index.js"),
        )
        .unwrap();
        let (events, outcome) = wait(&h);
        assert_eq!(outcome, SignInOutcome::Ok);
        assert!(
            events.iter().any(
                |e| matches!(e, SignInEvent::Page(p) if p.code.as_deref() == Some("WXYZ-1234"))
            )
        );
        assert_eq!(
            aiauth::default_model(&ai),
            Some(("github-copilot".into(), "claude-opus-5.5".into()))
        );
    }

    #[cfg(unix)]
    #[test]
    fn a_failing_helper_reports_its_reason_and_cancel_is_not_an_error() {
        let d = tempfile::tempdir().unwrap();
        let ai = d.path().join("ai");
        std::fs::create_dir_all(&ai).unwrap();
        let bad = fake_helper(d.path(), "echo '{\"error\":\"fetch failed\"}'\nexit 1\n");
        let h =
            start_sign_in(&ai, "openai", Path::new("/bin/sh"), &bad, Path::new("i.js")).unwrap();
        assert_eq!(wait(&h).1, SignInOutcome::Failed("fetch failed".into()));

        let slow = fake_helper(d.path(), "sleep 30\n");
        let h = start_sign_in(
            &ai,
            "openai",
            Path::new("/bin/sh"),
            &slow,
            Path::new("i.js"),
        )
        .unwrap();
        thread::sleep(Duration::from_millis(200));
        h.cancel();
        assert_eq!(wait(&h).1, SignInOutcome::Cancelled);
    }

    #[test]
    fn missing_node_is_explained() {
        let d = tempfile::tempdir().unwrap();
        let e = start_sign_in(
            d.path(),
            "openai",
            Path::new("/no/such/node"),
            Path::new("h.mjs"),
            Path::new("i.js"),
        );
        assert!(e.err().unwrap().contains("Node could not be started"));
        assert!(
            start_sign_in(
                d.path(),
                "nope",
                Path::new("x"),
                Path::new("x"),
                Path::new("x")
            )
            .is_err()
        );
    }
}
