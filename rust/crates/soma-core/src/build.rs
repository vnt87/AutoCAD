//! Running `soma` and reading the state of the last build (`app/src/main/build.ts`).
//!
//! Not ported yet: the prewarmed Python process (`soma warm`) that makes the first build start faster. Every call here
//! starts `python -m soma` cold.

use crate::paths::python_env;
use crate::shared::affects_build;
use serde_json::Value;
use std::fs;
use std::io::Read;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};

/// Version of the build output this app reads (`OUTPUT_FORMAT` in build.ts).
pub const OUTPUT_FORMAT: i64 = 1;
/// Top-level folders whose changes never start a build (`IGNORED_TOP` of the watcher).
pub const IGNORED_TOP: [&str; 9] = [
    ".git",
    ".soma",
    "output",
    "exports",
    "__pycache__",
    "node_modules",
    ".venv",
    "venv",
    "env",
];

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SomaRun {
    pub ok: bool,
    pub out: String,
    pub err: String,
}

/// Runs `<python> -m soma <args>` in `cwd`. Never panics: the result carries the error. `timeout` zero: no limit.
pub fn run_soma(python: &Path, args: &[&str], cwd: &Path, timeout: Duration) -> SomaRun {
    let mut all = vec!["-m", "soma"];
    all.extend_from_slice(args);
    run_python(python, &all, cwd, timeout, &[])
}

/// Runs `<python> <args>` in `cwd` with the app's Python environment (UTF-8, no `__pycache__`), minus the variables in
/// `unset`. Never panics: the result carries the error. `timeout` zero: no limit.
pub fn run_python(
    python: &Path,
    args: &[&str],
    cwd: &Path,
    timeout: Duration,
    unset: &[&str],
) -> SomaRun {
    let mut cmd = Command::new(python);
    cmd.args(args)
        .current_dir(cwd)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    for (k, v) in python_env() {
        cmd.env(k, v);
    }
    for k in unset {
        cmd.env_remove(k);
    }
    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            return SomaRun {
                ok: false,
                out: String::new(),
                err: format!("{} could not be started: {e}", python.display()),
            };
        }
    };
    // Read both pipes on threads, into shared buffers, so a chatty build cannot fill a pipe and stall, and a
    // grandchild that keeps a pipe open after the kill cannot hold us up
    type Buf = Arc<Mutex<Vec<u8>>>;
    let drain = |mut r: Box<dyn Read + Send>| -> (Buf, thread::JoinHandle<()>) {
        let buf: Buf = Arc::new(Mutex::new(Vec::new()));
        let b = buf.clone();
        let h = thread::spawn(move || {
            let mut chunk = [0u8; 8192];
            while let Ok(n) = r.read(&mut chunk) {
                if n == 0 {
                    break;
                }
                if let Ok(mut g) = b.lock() {
                    g.extend_from_slice(&chunk[..n]);
                }
            }
        });
        (buf, h)
    };
    let (out, out_h) = drain(Box::new(child.stdout.take().expect("piped")));
    let (err, err_h) = drain(Box::new(child.stderr.take().expect("piped")));
    let started = Instant::now();
    let status = loop {
        match child.try_wait() {
            Ok(Some(s)) => break Some(s),
            Ok(None) if !timeout.is_zero() && started.elapsed() > timeout => {
                let _ = child.kill();
                let _ = child.wait();
                break None;
            }
            Ok(None) => thread::sleep(Duration::from_millis(20)),
            Err(_) => break None,
        }
    };
    // Give the readers a moment to take the last bytes, then use what there is
    let grace = Instant::now();
    while !(out_h.is_finished() && err_h.is_finished())
        && grace.elapsed() < Duration::from_millis(300)
    {
        thread::sleep(Duration::from_millis(10));
    }
    let text = |b: &Buf| {
        String::from_utf8_lossy(&b.lock().map(|g| g.clone()).unwrap_or_default()).into_owned()
    };
    let (out, mut err) = (text(&out), text(&err));
    match status {
        Some(s) => SomaRun {
            ok: s.success(),
            out,
            err,
        },
        None => {
            err.push_str("\nThe build took too long and was stopped.");
            SomaRun {
                ok: false,
                out,
                err,
            }
        }
    }
}

/// Contents of `.soma/build.json` (`soma build` writes it on every run, also on errors).
pub fn read_last_build(dir: &Path) -> Option<Value> {
    let b: Value =
        serde_json::from_str(&fs::read_to_string(dir.join(".soma/build.json")).ok()?).ok()?;
    matches!(b["status"].as_str(), Some("ok") | Some("error")).then_some(b)
}

/// The newest change time (ms) of any file whose change starts a build (the same rule as the watcher). Too many
/// files: infinity, then the build counts as out of date (better one build too many).
pub fn newest_build_input(dir: &Path) -> f64 {
    fn walk(d: &Path, rel: &str, depth: usize, seen: &mut usize, newest: &mut f64) -> bool {
        if depth > 8 {
            return true;
        }
        let Ok(entries) = fs::read_dir(d) else {
            return true;
        };
        for e in entries.flatten() {
            *seen += 1;
            if *seen > 20000 {
                return false;
            }
            let Ok(ty) = e.file_type() else { continue };
            if ty.is_symlink() {
                continue;
            }
            let name = e.file_name().to_string_lossy().into_owned();
            let r = if rel.is_empty() {
                name.clone()
            } else {
                format!("{rel}/{name}")
            };
            if ty.is_dir() {
                if (rel.is_empty() && IGNORED_TOP.contains(&name.as_str())) || name == "__pycache__"
                {
                    continue;
                }
                if !walk(&e.path(), &r, depth + 1, seen, newest) {
                    return false;
                }
            } else if affects_build(r).unwrap_or(false) {
                if let Some(ms) = e
                    .metadata()
                    .ok()
                    .and_then(|m| m.modified().ok())
                    .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                {
                    *newest = newest.max(ms.as_secs_f64() * 1000.0);
                }
            }
        }
        true
    }
    let (mut newest, mut seen) = (0.0, 0);
    if walk(dir, "", 0, &mut seen, &mut newest) {
        newest
    } else {
        f64::INFINITY
    }
}

/// Is the source newer than the last build result (or is there none)? The start of the build counts: a change while
/// it ran may not be in it.
pub fn build_is_stale(dir: &Path) -> bool {
    let Some(last) = read_last_build(dir) else {
        return true;
    };
    let at = last["started"].as_f64().map(|s| s * 1000.0).or_else(|| {
        let t = fs::metadata(dir.join(".soma/build.json"))
            .ok()?
            .modified()
            .ok()?;
        Some(t.duration_since(SystemTime::UNIX_EPOCH).ok()?.as_secs_f64() * 1000.0)
    });
    at.is_none_or(|at| newest_build_input(dir) > at)
}

/// Id of the build in `.soma/model.map.json`: 32 hex digits, none without a valid one.
fn map_build_id(dir: &Path) -> Option<String> {
    let map: Value =
        serde_json::from_str(&fs::read_to_string(dir.join(".soma/model.map.json")).ok()?).ok()?;
    let id = map["build"].as_str()?;
    (id.len() == 32
        && id
            .bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b)))
    .then(|| id.to_string())
}

/// The last build if it is complete on disk: successful, in this app's output format, with everything the viewer and
/// measuring need (the geometry for measuring has the build id in its name; missing means a build was cut off).
pub fn valid_build(dir: &Path) -> Option<Value> {
    let last = read_last_build(dir)?;
    if last["status"] != "ok" || last["format"].as_i64() != Some(OUTPUT_FORMAT) {
        return None;
    }
    let id = map_build_id(dir)?;
    let soma = dir.join(".soma");
    (soma.join("model.glb").is_file() && soma.join("geometry").join(format!("{id}.brep")).is_file())
        .then_some(last)
}

/// The last build if it still holds: valid and no source newer than its start. Otherwise `None` and a build runs.
pub fn current_build(dir: &Path) -> Option<Value> {
    valid_build(dir).filter(|_| !build_is_stale(dir))
}

/// Where `soma` writes the viewer's model.
pub fn model_glb(dir: &Path) -> PathBuf {
    dir.join(".soma/model.glb")
}

// The tests drive fake `sh` and Python scripts, so they run on Unix only (I-017)
#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    /// A script that stands in for python: `python -m soma build` writes what the real one would.
    fn fake_python(dir: &Path, body: &str) -> PathBuf {
        let p = dir.join("fakepython");
        fs::write(&p, format!("#!/bin/sh\n{body}\n")).unwrap();
        fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    #[test]
    fn runs_and_reports() {
        let d = tempfile::tempdir().unwrap();
        let py = fake_python(
            d.path(),
            "echo \"args: $@ utf8=$PYTHONUTF8\"; echo oops >&2",
        );
        let r = run_soma(
            &py,
            &["build", "--project", "x"],
            d.path(),
            Duration::from_secs(10),
        );
        assert!(r.ok);
        assert_eq!(r.out.trim(), "args: -m soma build --project x utf8=1");
        assert_eq!(r.err.trim(), "oops");
        let bad = fake_python(d.path(), "exit 3");
        assert!(!run_soma(&bad, &[], d.path(), Duration::from_secs(10)).ok);
        assert!(
            run_soma(
                &d.path().join("missing"),
                &[],
                d.path(),
                Duration::from_secs(1)
            )
            .err
            .contains("could not be started")
        );
    }

    #[test]
    fn a_slow_build_is_stopped() {
        let d = tempfile::tempdir().unwrap();
        let py = fake_python(d.path(), "sleep 5");
        let t = Instant::now();
        let r = run_soma(&py, &[], d.path(), Duration::from_millis(300));
        assert!(!r.ok && r.err.contains("took too long") && t.elapsed() < Duration::from_secs(3));
    }

    fn finished_build(dir: &Path) {
        let id = "0123456789abcdef0123456789abcdef";
        fs::create_dir_all(dir.join(".soma/geometry")).unwrap();
        fs::write(dir.join(".soma/model.glb"), "glb").unwrap();
        fs::write(dir.join(format!(".soma/geometry/{id}.brep")), "brep").unwrap();
        fs::write(
            dir.join(".soma/model.map.json"),
            format!("{{\"build\":\"{id}\"}}"),
        )
        .unwrap();
        let started = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_secs_f64()
            + 1.0;
        fs::write(
            dir.join(".soma/build.json"),
            format!("{{\"status\":\"ok\",\"format\":1,\"started\":{started}}}"),
        )
        .unwrap();
    }

    #[test]
    fn a_current_build_needs_everything_and_fresh_sources() {
        let d = tempfile::tempdir().unwrap();
        fs::write(d.path().join("model.py"), "x").unwrap();
        assert!(read_last_build(d.path()).is_none() && build_is_stale(d.path()));
        finished_build(d.path());
        assert!(valid_build(d.path()).is_some());
        assert!(
            current_build(d.path()).is_some(),
            "the sources are older than the start of the build"
        );
        fs::remove_file(
            d.path()
                .join(".soma/geometry/0123456789abcdef0123456789abcdef.brep"),
        )
        .unwrap();
        assert!(
            valid_build(d.path()).is_none(),
            "a cut off build is not valid"
        );
        finished_build(d.path());
        // a source changed after the build started
        let f = fs::OpenOptions::new()
            .write(true)
            .open(d.path().join("model.py"))
            .unwrap();
        f.set_modified(SystemTime::now() + Duration::from_secs(60))
            .unwrap();
        assert!(build_is_stale(d.path()) && current_build(d.path()).is_none());
        // output/ and notes never make a build stale
        fs::remove_file(d.path().join("model.py")).unwrap();
        fs::create_dir_all(d.path().join("output")).unwrap();
        fs::write(d.path().join("output/m.step"), "x").unwrap();
        fs::write(d.path().join("NOTES.md"), "x").unwrap();
        assert!(!build_is_stale(d.path()));
    }
}

/// Newest change time (ms) of the entry point, `parts/`, `inputs/`, `components/`, `parameters.json` and `edits.json`: the model's
/// source. Animations and drawings are out of date when the model is newer than they are.
pub fn newest_source_mtime(dir: &Path) -> f64 {
    fn walk(d: &Path, depth: usize, newest: &mut f64) {
        if depth > 4 {
            return;
        }
        let Ok(entries) = fs::read_dir(d) else { return };
        for e in entries.flatten() {
            let Ok(ty) = e.file_type() else { continue };
            if ty.is_symlink() {
                continue;
            }
            if ty.is_dir() {
                walk(&e.path(), depth + 1, newest);
            } else {
                *newest = newest.max(mtime_ms(&e.path()));
            }
        }
    }
    let mut newest = 0.0;
    for top in ["parts", "inputs", "components"] {
        walk(&dir.join(top), 0, &mut newest);
    }
    if let Ok(entries) = fs::read_dir(dir) {
        for e in entries.flatten() {
            let name = e.file_name().to_string_lossy().into_owned();
            if name.ends_with(".py") || name == "parameters.json" || name == "edits.json" {
                newest = newest.max(mtime_ms(&e.path()));
            }
        }
    }
    newest
}

/// Modification time in ms, 0 when the file is missing.
pub fn mtime_ms(p: &Path) -> f64 {
    fs::metadata(p)
        .ok()
        .and_then(|m| m.modified().ok())
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map_or(0.0, |d| d.as_secs_f64() * 1000.0)
}
