//! One model in one window (`app/src/main/openlock.ts`). A window marks the model it has open with a file holding its
//! process id. A mark of a dead process, or one not renewed for three minutes, does not count (process ids are reused).

use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime};

pub const RENEW: Duration = Duration::from_secs(60);
pub const STALE: Duration = Duration::from_secs(3 * 60);
pub const OPEN_ELSEWHERE: &str = "This model is open in another SOMA window. Switch to that window, or close the model there first.";

pub struct OpenLock {
    dir: PathBuf,
    pid: u32,
}

fn alive(pid: u32) -> bool {
    if pid == 0 {
        return false;
    }
    #[cfg(unix)]
    {
        // EPERM means the process exists but belongs to someone else: alive, as in the original.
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

impl OpenLock {
    pub fn new(dir: impl Into<PathBuf>, pid: u32) -> Self {
        Self {
            dir: dir.into(),
            pid,
        }
    }

    fn file(&self, id: &str) -> PathBuf {
        self.dir.join(format!("{id}.pid"))
    }

    fn age(path: &Path) -> Option<Duration> {
        let modified = fs::metadata(path).ok()?.modified().ok()?;
        SystemTime::now()
            .duration_since(modified)
            .ok()
            .or(Some(Duration::ZERO))
    }

    /// The process that has the model open, other than this one.
    pub fn open_elsewhere(&self, id: &str) -> Option<u32> {
        let f = self.file(id);
        let pid: u32 = fs::read_to_string(&f).ok()?.trim().parse().ok()?;
        if pid == self.pid || !alive(pid) {
            return None;
        }
        (Self::age(&f)? < STALE).then_some(pid)
    }

    /// Takes the mark. False when another window holds it. Creation is exclusive, so two windows opening the same
    /// model at the same moment cannot both get it.
    pub fn claim(&self, id: &str) -> bool {
        let _ = fs::create_dir_all(&self.dir);
        match fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(self.file(id))
        {
            Ok(mut f) => {
                let _ = write!(f, "{}", self.pid);
                true
            }
            Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => {
                if self.open_elsewhere(id).is_some() {
                    return false;
                }
                self.mark_open(id); // a stale mark or our own
                true
            }
            Err(e) => {
                eprintln!("[soma] Could not mark the model as open: {e}");
                true
            }
        }
    }

    pub fn mark_open(&self, id: &str) {
        let _ = fs::create_dir_all(&self.dir);
        if let Err(e) = fs::write(self.file(id), self.pid.to_string()) {
            eprintln!("[soma] Could not mark the model as open: {e}");
        }
    }

    /// Renews a mark (the shell calls this every `RENEW` for each model it has open).
    pub fn renew(&self, id: &str) {
        if let Ok(f) = fs::OpenOptions::new().write(true).open(self.file(id)) {
            let _ = f.set_modified(SystemTime::now());
        }
    }

    /// Removes only our own mark: another window may have the model open by now.
    pub fn mark_closed(&self, id: &str) {
        let f = self.file(id);
        if fs::read_to_string(&f)
            .ok()
            .and_then(|t| t.trim().parse::<u32>().ok())
            == Some(self.pid)
        {
            let _ = fs::remove_file(f);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn claim_and_close() {
        let dir = tempfile::tempdir().unwrap();
        let me = OpenLock::new(dir.path(), std::process::id());
        assert!(me.claim("m"));
        assert_eq!(me.open_elsewhere("m"), None);
        me.mark_closed("m");
        assert!(!dir.path().join("m.pid").exists());
    }

    // process 1 is a live process owned by someone else on Unix only
    #[cfg(unix)]
    #[test]
    fn a_live_other_process_blocks() {
        let dir = tempfile::tempdir().unwrap();
        // The parent process (the test runner's shell) is alive and is not us.
        let other = OpenLock::new(dir.path(), 1);
        other.mark_open("m");
        let me = OpenLock::new(dir.path(), std::process::id());
        assert_eq!(me.open_elsewhere("m"), Some(1));
        assert!(!me.claim("m"));
        assert!(!OpenLock::new(dir.path(), std::process::id()).claim("m"));
    }

    #[test]
    fn a_dead_mark_is_taken_over() {
        let dir = tempfile::tempdir().unwrap();
        fs::write(dir.path().join("m.pid"), "4000000").unwrap();
        let me = OpenLock::new(dir.path(), std::process::id());
        assert!(me.claim("m"));
        assert_eq!(
            fs::read_to_string(dir.path().join("m.pid")).unwrap(),
            std::process::id().to_string()
        );
    }
}
