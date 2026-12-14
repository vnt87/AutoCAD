//! A build that can be cancelled (`Cancel` in the build pill, `btn-cancel` of the Electron app). `build::run_python` waits
//! for the process or the time limit only; this variant also looks at a flag every 20 ms and kills the process when it is set.
//! It is a copy of that loop on purpose: `build.rs` stays as it is, and the result tells "cancelled" from "failed".

use crate::build::SomaRun;
use crate::paths::python_env;
use std::io::Read;
use std::path::Path;
use std::process::{Command, Stdio};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};

/// How a cancellable run ended.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CancellableRun {
    pub run: SomaRun,
    pub cancelled: bool,
    pub timed_out: bool,
}

type Buf = Arc<Mutex<Vec<u8>>>;

fn drain(mut r: Box<dyn Read + Send>) -> (Buf, thread::JoinHandle<()>) {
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
}

/// Runs `<python> <args>` in `cwd` with the app's Python environment. `cancel` set: the process is killed and the result
/// says so. `timeout` zero: no limit. Never panics.
pub fn run_cancellable(
    python: &Path,
    args: &[&str],
    cwd: &Path,
    timeout: Duration,
    cancel: &AtomicBool,
) -> CancellableRun {
    let fail = |msg: String| CancellableRun {
        run: SomaRun {
            ok: false,
            out: String::new(),
            err: msg,
        },
        cancelled: false,
        timed_out: false,
    };
    if cancel.load(Ordering::Relaxed) {
        return CancellableRun {
            cancelled: true,
            ..fail("The build was cancelled.".into())
        };
    }
    let mut cmd = Command::new(python);
    cmd.args(args)
        .current_dir(cwd)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    for (k, v) in python_env() {
        cmd.env(k, v);
    }
    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => return fail(format!("{} could not be started: {e}", python.display())),
    };
    let (out, out_h) = drain(Box::new(child.stdout.take().expect("piped")));
    let (err, err_h) = drain(Box::new(child.stderr.take().expect("piped")));
    let started = Instant::now();
    let (mut cancelled, mut timed_out) = (false, false);
    let status = loop {
        if cancel.load(Ordering::Relaxed) {
            let _ = child.kill();
            let _ = child.wait();
            cancelled = true;
            break None;
        }
        match child.try_wait() {
            Ok(Some(s)) => break Some(s),
            Ok(None) if !timeout.is_zero() && started.elapsed() > timeout => {
                let _ = child.kill();
                let _ = child.wait();
                timed_out = true;
                break None;
            }
            Ok(None) => thread::sleep(Duration::from_millis(20)),
            Err(_) => break None,
        }
    };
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
    let ok = status.is_some_and(|s| s.success());
    if cancelled {
        err.push_str("\nThe build was cancelled.");
    } else if timed_out {
        err.push_str("\nThe build took too long and was stopped.");
    }
    CancellableRun {
        run: SomaRun { ok, out, err },
        cancelled,
        timed_out,
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    fn fake(dir: &Path, body: &str) -> std::path::PathBuf {
        let p = dir.join("python");
        std::fs::write(&p, format!("#!/bin/sh\n{body}\n")).unwrap();
        std::fs::set_permissions(&p, std::fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    #[test]
    fn a_normal_run_reports_its_output() {
        let d = tempfile::tempdir().unwrap();
        let py = fake(d.path(), "echo built; echo warn >&2");
        let r = run_cancellable(
            &py,
            &[],
            d.path(),
            Duration::from_secs(10),
            &AtomicBool::new(false),
        );
        assert!(r.run.ok && !r.cancelled && !r.timed_out);
        assert_eq!(r.run.out.trim(), "built");
        assert_eq!(r.run.err.trim(), "warn");
    }

    #[test]
    fn the_flag_kills_a_long_run_quickly() {
        let d = tempfile::tempdir().unwrap();
        let py = fake(d.path(), "sleep 30");
        let flag = Arc::new(AtomicBool::new(false));
        let f = flag.clone();
        let h = thread::spawn(move || {
            thread::sleep(Duration::from_millis(150));
            f.store(true, Ordering::Relaxed);
        });
        let t = Instant::now();
        let r = run_cancellable(&py, &[], d.path(), Duration::from_secs(60), &flag);
        h.join().unwrap();
        assert!(r.cancelled && !r.run.ok);
        assert!(r.run.err.contains("cancelled"));
        assert!(t.elapsed() < Duration::from_secs(5));
    }

    #[test]
    fn a_flag_set_before_the_start_runs_nothing() {
        let d = tempfile::tempdir().unwrap();
        let py = fake(d.path(), "touch ran");
        let r = run_cancellable(
            &py,
            &[],
            d.path(),
            Duration::from_secs(5),
            &AtomicBool::new(true),
        );
        assert!(r.cancelled);
        assert!(!d.path().join("ran").exists());
    }

    #[test]
    fn the_time_limit_still_works() {
        let d = tempfile::tempdir().unwrap();
        let py = fake(d.path(), "sleep 30");
        let r = run_cancellable(
            &py,
            &[],
            d.path(),
            Duration::from_millis(200),
            &AtomicBool::new(false),
        );
        assert!(r.timed_out && !r.cancelled && !r.run.ok);
    }
}
