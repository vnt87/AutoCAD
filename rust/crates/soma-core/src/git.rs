//! The Git repository of a project (`app/src/main/git.ts`). Uses the `git` command line. The agent commits independent
//! of the app (E7), so the app's own writes run one after another and retry on a locked index; reads take no locks.
//! Nothing here rewrites history (no reset, checkout, rebase or branch, E35).

use std::collections::HashSet;
use std::fs;
use std::io;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::Mutex;
use std::thread::sleep;
use std::time::Duration;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Commit {
    pub hash: String,
    pub short: String,
    pub author: String,
    pub date: String,
    pub subject: String,
    pub by_app: bool,
}

#[derive(Debug, Clone)]
pub struct RunResult {
    pub ok: bool,
    pub code: i32,
    pub out: String,
    pub err: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct GitStatus {
    pub dirty: bool,
    pub changed: usize,
    pub head: Option<String>,
}

/// Marks commits of the app so the timeline can tell them from the agent's (same Git identity).
const APP_TRAILER: [&str; 2] = ["--trailer", "Created-by: SOMA"];
/// Older projects have German subjects and the trailer `Erstellt-von` (before E73); both still count.
const APP_SUBJECTS: [&str; 8] = [
    "New model created",
    "Automatic snapshot on save",
    "Backup before restore",
    "Restored version: ",
    "Neues Modell angelegt",
    "Automatischer Snapshot beim Speichern",
    "Sicherung vor Wiederherstellung",
    "Stand wiederhergestellt: ",
];
/// Applies to every call: UTF-8 paths readable, no line ending conversion (ZIPs travel between systems).
const COMMON: [&str; 4] = ["-c", "core.quotepath=false", "-c", "core.autocrlf=false"];
/// Intermediate results that never belong in the history.
pub const APP_CACHES: [&str; 7] = [
    ".soma/geometry",
    ".soma/anim",
    ".soma/results",
    ".soma/drawings",
    ".soma/env",
    ".soma/help",
    "renders",
];
const APP_IGNORE_FILES: [&str; 14] = [
    ".soma/model.glb",
    ".soma/model.map.json",
    ".soma/build.json",
    ".soma/zip-info.json",
    ".soma/feedback/",
    ".soma/checks.json",
    ".soma/print.*",
    ".soma/stability.json",
    ".soma/plan.json",
    ".soma/scenes/",
    ".soma/param-map.json",
    ".soma/pins.json",
    ".soma/edit-draft.json",
    "output/*.html",
];

fn is_hash(h: &str) -> bool {
    (7..=40).contains(&h.len())
        && h.bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

fn is_app_subject(s: &str) -> bool {
    APP_SUBJECTS.iter().any(|p| s.starts_with(p))
}

fn lock_error(err: &str) -> bool {
    let e = err.to_lowercase();
    e.contains("index.lock")
        || e.contains("another git process")
        || e.find("unable to create ")
            .is_some_and(|i| e[i..].contains(".lock"))
}

pub struct GitRepo {
    pub dir: PathBuf,
    serial: Mutex<()>,
    last_log_error: Mutex<Option<String>>,
}

impl GitRepo {
    pub fn new(dir: impl Into<PathBuf>) -> Self {
        Self {
            dir: dir.into(),
            serial: Mutex::new(()),
            last_log_error: Mutex::new(None),
        }
    }

    /// One Git call. `write`: changes the repository (retried while the index is locked).
    pub fn run(&self, args: &[&str], write: bool) -> RunResult {
        let mut attempt = 0;
        loop {
            let mut cmd = Command::new("git");
            cmd.args(COMMON).args(args).current_dir(&self.dir);
            if !write {
                cmd.env("GIT_OPTIONAL_LOCKS", "0");
            }
            let res = match cmd.output() {
                Ok(o) => RunResult {
                    ok: o.status.success(),
                    code: o.status.code().unwrap_or(-1),
                    out: String::from_utf8_lossy(&o.stdout).into_owned(),
                    err: String::from_utf8_lossy(&o.stderr).into_owned(),
                },
                Err(e) => RunResult {
                    ok: false,
                    code: -1,
                    out: String::new(),
                    err: format!("git could not be started: {e}"),
                },
            };
            if res.ok || !lock_error(&res.err) || attempt >= 8 {
                return res;
            }
            attempt += 1;
            sleep(Duration::from_millis(250));
        }
    }

    fn must_run(&self, args: &[&str], write: bool) -> Result<String, String> {
        let r = self.run(args, write);
        if r.ok {
            Ok(r.out)
        } else {
            let text = if r.err.is_empty() { &r.out } else { &r.err };
            Err(format!(
                "git {} failed: {}",
                args[0],
                text.trim().chars().take(400).collect::<String>()
            ))
        }
    }

    fn serial<T>(&self, f: impl FnOnce() -> T) -> T {
        let _guard = self.serial.lock().unwrap_or_else(|e| e.into_inner());
        f()
    }

    /// Everything staged except the intermediate results. An exclude in the pathspec would make `git add` fail when
    /// the folder is in `.gitignore`, so what is in the index gets removed afterwards.
    fn add_all(&self) -> Result<(), String> {
        self.must_run(&["add", "-A"], true)?;
        let mut args = vec!["rm", "-r", "--cached", "--ignore-unmatch", "-q", "--"];
        args.extend(APP_CACHES);
        self.must_run(&args, true)?;
        Ok(())
    }

    /// Adds the intermediate results to `.git/info/exclude` where missing, so the agent's `git add -A` leaves them
    /// out too. Changes no file of the project. Only a convenience: errors are ignored.
    pub fn ensure_ignored(&self) {
        let _ = (|| -> io::Result<()> {
            if !self.is_repo() {
                return Ok(());
            }
            let file = self.dir.join(".git/info/exclude");
            let have = fs::read_to_string(&file).unwrap_or_default();
            let lines: HashSet<&str> = have.lines().map(str::trim).collect();
            let wanted: Vec<String> = APP_IGNORE_FILES
                .iter()
                .map(|s| s.to_string())
                .chain(APP_CACHES.iter().map(|p| format!("{p}/")))
                .collect();
            let missing: Vec<&String> = wanted
                .iter()
                .filter(|p| !lines.contains(p.as_str()))
                .collect();
            if missing.is_empty() {
                return Ok(());
            }
            fs::create_dir_all(file.parent().unwrap_or(&self.dir))?;
            let head = if !have.is_empty() && !have.ends_with('\n') {
                "\n"
            } else {
                ""
            };
            let body = missing
                .iter()
                .map(|s| s.as_str())
                .collect::<Vec<_>>()
                .join("\n");
            let mut text = have.clone();
            text.push_str(&format!(
                "{head}# SOMA: intermediate results of the app (new projects have them in .gitignore)\n{body}\n"
            ));
            fs::write(&file, text)
        })();
    }

    /// Is `dir` itself a repository (not just part of a parent one)? `rev-parse --git-dir` says ".git" then.
    pub fn is_repo(&self) -> bool {
        if !self.dir.join(".git").exists() {
            return false;
        }
        let r = self.run(&["rev-parse", "--git-dir"], false);
        r.ok && r.out.trim() == ".git"
    }

    /// New repository with a first commit. Only for new projects, never as a silent repair.
    pub fn init(&self, message: &str) -> Result<String, String> {
        self.serial(|| {
            self.must_run(&["init", "-b", "main"], true)?;
            self.must_run(&["config", "--local", "core.autocrlf", "false"], true)?;
            self.must_run(&["config", "--local", "core.longpaths", "true"], true)?;
            // Without an identity the agent's commits would fail too.
            if self
                .run(&["config", "user.name"], false)
                .out
                .trim()
                .is_empty()
            {
                self.must_run(&["config", "--local", "user.name", "SOMA"], true)?;
            }
            if self
                .run(&["config", "user.email"], false)
                .out
                .trim()
                .is_empty()
            {
                self.must_run(&["config", "--local", "user.email", "soma@localhost"], true)?;
            }
            self.add_all()?;
            let mut args = vec!["commit", "--allow-empty", "--no-verify", "-m", message];
            args.extend(APP_TRAILER);
            self.must_run(&args, true)?;
            Ok(self
                .must_run(&["rev-parse", "HEAD"], false)?
                .trim()
                .to_string())
        })
    }

    pub fn head(&self) -> Option<String> {
        let r = self.run(&["rev-parse", "--verify", "-q", "HEAD"], false);
        r.ok.then(|| r.out.trim().to_string())
    }

    /// `output/` does not count as a change: STEP files are not byte-stable.
    pub fn status(&self) -> GitStatus {
        let mut args = vec![
            "status",
            "--porcelain=v1",
            "-z",
            "--untracked-files=all",
            "--",
            ".",
            ":(exclude)output",
        ];
        let excludes: Vec<String> = APP_CACHES
            .iter()
            .map(|p| format!(":(exclude){p}"))
            .collect();
        args.extend(excludes.iter().map(String::as_str));
        let r = self.run(&args, false);
        let changed = if r.ok {
            r.out.split('\0').filter(|s| !s.is_empty()).count()
        } else {
            0
        };
        GitStatus {
            dirty: changed > 0,
            changed,
            head: self.head(),
        }
    }

    /// Auto-snapshot (E8): commits only when source, inputs or settings changed. Returns the new hash.
    pub fn snapshot(&self, message: &str) -> Result<Option<String>, String> {
        self.serial(|| {
            if !self.status().dirty {
                return Ok(None);
            }
            self.add_all()?;
            let mut args = vec!["commit", "--no-verify", "-m", message];
            args.extend(APP_TRAILER);
            self.must_run(&args, true)?;
            Ok(Some(
                self.must_run(&["rev-parse", "HEAD"], false)?
                    .trim()
                    .to_string(),
            ))
        })
    }

    /// Packs loose objects before saving as ZIP (E75). Commits and hashes stay as they are. `--keep-unreachable`
    /// deletes nothing. False when nothing was loose.
    pub fn pack(&self) -> Result<bool, String> {
        self.serial(|| {
            if self
                .must_run(&["count-objects", "-v"], false)?
                .lines()
                .any(|l| l == "count: 0")
            {
                return Ok(false);
            }
            self.must_run(
                &["repack", "-a", "-d", "--keep-unreachable", "-n", "-q"],
                true,
            )?;
            Ok(true)
        })
    }

    /// History, oldest first. A broken or empty repository gives an empty list.
    pub fn log(&self, limit: usize) -> Vec<Commit> {
        let fmt = "--format=%H%x1f%h%x1f%an%x1f%aI%x1f%s%x1f%(trailers:key=Created-by,key=Erstellt-von,valueonly,separator=%x2c)%x1e";
        let n = format!("-n{limit}");
        let r = self.run(&["log", &n, fmt, "HEAD"], false);
        let mut last = self
            .last_log_error
            .lock()
            .unwrap_or_else(|e| e.into_inner());
        if !r.ok {
            let why = if r.err.trim().is_empty() {
                format!("exit code {}", r.code)
            } else {
                r.err.trim().to_string()
            };
            let why = why.lines().next().unwrap_or("").to_string();
            if last.as_deref() != Some(why.as_str()) {
                eprintln!("[git] log failed in {}: {why}", self.dir.display());
            }
            *last = Some(why);
            return Vec::new();
        }
        *last = None;
        let mut commits: Vec<Commit> = r
            .out
            .split('\x1e')
            .map(str::trim)
            .filter(|e| !e.is_empty())
            .map(|e| {
                let mut f = e.split('\x1f');
                let mut next = || f.next().unwrap_or("").to_string();
                let (hash, short, author, date, subject, by) =
                    (next(), next(), next(), next(), next(), next());
                let by_app = by.contains("SOMA") || is_app_subject(&subject);
                Commit {
                    hash,
                    short,
                    author,
                    date,
                    subject,
                    by_app,
                }
            })
            .collect();
        commits.reverse();
        commits
    }

    /// Writes a file of a version to `out_file` (binary safe, the working folder stays untouched).
    pub fn export_file(&self, hash: &str, rel: &str, out_file: &Path) -> Result<(), String> {
        if !is_hash(hash) {
            return Err("Invalid commit".into());
        }
        if let Some(parent) = out_file.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        let spec = format!("{hash}:{rel}");
        let o = Command::new("git")
            .args(COMMON)
            .args(["show", &spec])
            .current_dir(&self.dir)
            .env("GIT_OPTIONAL_LOCKS", "0")
            .output()
            .map_err(|e| e.to_string())?;
        if !o.status.success() {
            let err = String::from_utf8_lossy(&o.stderr);
            return Err(if err.trim().is_empty() {
                format!("git show ended with code {}", o.status.code().unwrap_or(-1))
            } else {
                err.trim().to_string()
            });
        }
        fs::write(out_file, o.stdout).map_err(|e| e.to_string())
    }

    /// Restores a version (E35): copies the files of the chosen version into the working folder and commits them as a
    /// NEW commit. Unsaved work is committed first as a safety commit, so nothing is lost.
    pub fn restore(&self, hash: &str) -> Result<(Option<String>, Option<String>), String> {
        if !is_hash(hash) {
            return Err("Invalid commit".into());
        }
        self.serial(|| {
            let kind = self.run(&["cat-file", "-t", hash], false);
            if !kind.ok || kind.out.trim() != "commit" {
                return Err("This version no longer exists in the history.".to_string());
            }
            let subject = self
                .must_run(&["log", "-1", "--format=%s", hash], false)?
                .trim()
                .to_string();
            let short = self
                .must_run(&["rev-parse", "--short", hash], false)?
                .trim()
                .to_string();
            let mut safety = None;
            if self.status().dirty {
                self.add_all()?;
                let mut args = vec!["commit", "--no-verify", "-m", "Backup before restore"];
                args.extend(APP_TRAILER);
                self.must_run(&args, true)?;
                safety = Some(
                    self.must_run(&["rev-parse", "HEAD"], false)?
                        .trim()
                        .to_string(),
                );
            }
            let target: HashSet<String> = self
                .must_run(&["ls-tree", "-r", "-z", "--name-only", hash], false)?
                .split('\0')
                .filter(|s| !s.is_empty())
                .map(String::from)
                .collect();
            for f in self
                .must_run(&["ls-files", "-z"], false)?
                .split('\0')
                .filter(|s| !s.is_empty())
            {
                if !target.contains(f) {
                    let p = crate::paths::resolve_inside(&self.dir, f)?;
                    let _ = fs::remove_file(p);
                }
            }
            let source = format!("--source={hash}");
            self.must_run(
                &["restore", &source, "--staged", "--worktree", "--", "."],
                true,
            )?;
            self.add_all()?;
            if self.run(&["diff", "--cached", "--quiet"], false).ok {
                return Ok((None, safety)); // already identical
            }
            let msg = format!("Restored version: {subject} ({short})");
            let mut args = vec!["commit", "--no-verify", "-m", msg.as_str()];
            args.extend(APP_TRAILER);
            self.must_run(&args, true)?;
            Ok((
                Some(
                    self.must_run(&["rev-parse", "HEAD"], false)?
                        .trim()
                        .to_string(),
                ),
                safety,
            ))
        })
    }

    /// Oddities in the history. Only reported, nothing repaired (E28).
    pub fn problems(&self) -> Vec<String> {
        if !self.is_repo() {
            return vec!["No Git history found (.git is missing or unreadable). The history is not available, saving as ZIP still works.".into()];
        }
        let mut out = Vec::new();
        if self.head().is_none() {
            out.push("The Git history has no commit yet.".to_string());
        }
        let branch = self.run(&["symbolic-ref", "-q", "--short", "HEAD"], false);
        if !branch.ok {
            out.push(
                "Git is on a detached HEAD. New commits belong on the branch main.".to_string(),
            );
        } else if branch.out.trim() != "main" {
            out.push(format!(
                "Git is on the branch “{}” instead of main.",
                branch.out.trim()
            ));
        }
        out
    }

    /// For a folder of the user without its own repository (folder mode): why the timeline is empty.
    pub fn folder_hint(&self) -> String {
        if self.dir.join(".git").exists() {
            let r = self.run(&["rev-parse", "--git-dir"], false);
            let first = r.err.trim().lines().next().unwrap_or("");
            let why = first
                .strip_prefix("fatal:")
                .map(str::trim_start)
                .unwrap_or(first);
            let tail = if why.is_empty() {
                String::new()
            } else {
                format!(" ({why})")
            };
            return format!("No history: Git cannot read the repository in this folder{tail}.");
        }
        let top = self.run(&["rev-parse", "--show-toplevel"], false);
        if top.ok && !top.out.trim().is_empty() {
            format!(
                "No history: this folder belongs to the Git repository in {}. The timeline shows versions only for a folder with its own .git.",
                top.out.trim()
            )
        } else {
            "No history: this folder is not a Git repository. To get a timeline of versions, run git init in it and commit (your agent can do that).".into()
        }
    }

    /// The file in the working folder is byte for byte the one in commit `hash` (same blob).
    pub fn same_as_committed(&self, hash: &str, rel: &str) -> bool {
        if !is_hash(hash) {
            return false;
        }
        let spec = format!("{hash}:{rel}");
        let committed = self.run(&["rev-parse", "-q", "--verify", &spec], false);
        let on_disk = self.run(&["hash-object", "--", rel], false);
        committed.ok
            && on_disk.ok
            && !committed.out.trim().is_empty()
            && committed.out.trim() == on_disk.out.trim()
    }

    pub fn is_ancestor(&self, ancestor: &str, of: &str) -> bool {
        is_hash(ancestor)
            && is_hash(of)
            && self
                .run(&["merge-base", "--is-ancestor", ancestor, of], false)
                .ok
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn repo() -> (tempfile::TempDir, GitRepo) {
        let d = tempfile::tempdir().unwrap();
        fs::write(d.path().join("model.py"), "print(1)\n").unwrap();
        let g = GitRepo::new(d.path());
        g.init("New model created").unwrap();
        (d, g)
    }

    #[test]
    fn init_and_log() {
        let (_d, g) = repo();
        assert!(g.is_repo());
        let log = g.log(10);
        assert_eq!(log.len(), 1);
        assert!(log[0].by_app && log[0].subject == "New model created");
        assert!(g.problems().is_empty());
    }

    #[test]
    fn snapshot_only_when_dirty_and_output_is_ignored() {
        let (d, g) = repo();
        assert_eq!(g.snapshot("Automatic snapshot on save").unwrap(), None);
        fs::create_dir_all(d.path().join("output")).unwrap();
        fs::write(d.path().join("output/model.step"), "x").unwrap();
        assert!(!g.status().dirty, "output/ does not count");
        fs::write(d.path().join("model.py"), "print(2)\n").unwrap();
        assert!(g.status().dirty);
        let hash = g.snapshot("Automatic snapshot on save").unwrap().unwrap();
        assert_eq!(g.head().unwrap(), hash);
        assert_eq!(g.log(10).len(), 2);
    }

    #[test]
    fn restore_makes_a_new_commit_and_keeps_history() {
        let (d, g) = repo();
        let first = g.head().unwrap();
        fs::write(d.path().join("model.py"), "print(2)\n").unwrap();
        fs::write(d.path().join("extra.txt"), "x").unwrap();
        g.snapshot("Automatic snapshot on save").unwrap();
        fs::write(d.path().join("model.py"), "unsaved\n").unwrap();
        let (commit, safety) = g.restore(&first[..12]).unwrap();
        assert!(commit.is_some() && safety.is_some());
        assert_eq!(
            fs::read_to_string(d.path().join("model.py")).unwrap(),
            "print(1)\n"
        );
        assert!(!d.path().join("extra.txt").exists());
        let log = g.log(10);
        assert_eq!(
            log.len(),
            4,
            "init, snapshot, backup, restore: history only grows"
        );
        assert!(
            log[3]
                .subject
                .starts_with("Restored version: New model created (")
        );
        assert!(g.is_ancestor(&first, &g.head().unwrap()));
        assert!(g.restore("zzzzzzz").is_err());
    }

    #[test]
    fn export_and_compare() {
        let (d, g) = repo();
        let head = g.head().unwrap();
        let out = d.path().join("tmp/out.py");
        g.export_file(&head, "model.py", &out).unwrap();
        assert_eq!(fs::read_to_string(&out).unwrap(), "print(1)\n");
        assert!(g.same_as_committed(&head, "model.py"));
        fs::write(d.path().join("model.py"), "changed").unwrap();
        assert!(!g.same_as_committed(&head, "model.py"));
        assert!(g.export_file("nothex!", "model.py", &out).is_err());
    }

    #[test]
    fn ignore_file_is_written_once() {
        let (d, g) = repo();
        g.ensure_ignored();
        g.ensure_ignored();
        let t = fs::read_to_string(d.path().join(".git/info/exclude")).unwrap();
        assert_eq!(t.matches(".soma/geometry/").count(), 1);
    }

    #[test]
    fn folder_hints() {
        let d = tempfile::tempdir().unwrap();
        let g = GitRepo::new(d.path());
        assert!(!g.is_repo());
        assert!(g.folder_hint().starts_with("No history:"));
        assert_eq!(g.problems().len(), 1);
        assert!(g.log(5).is_empty());
    }

    #[test]
    fn recognizes_old_german_subjects_and_lock_errors() {
        assert!(is_app_subject("Neues Modell angelegt"));
        assert!(!is_app_subject("my own commit"));
        assert!(lock_error(
            "fatal: Unable to create '/x/.git/index.lock': File exists."
        ));
        assert!(!lock_error("fatal: not a git repository"));
    }
}
