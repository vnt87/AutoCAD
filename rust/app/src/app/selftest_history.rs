//! Development self test of the history strip (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=history SOMA_SELFTEST_SECS=120`, with a
//! real `SOMA_PYTHON` and a scratch `SOMA_USER_DATA`): the new model gets a second version, then the app previews the older
//! one through `preview_version` (what a click on a dot calls), logs the banner, goes back to "Now" with `viewer_back_to_model`,
//! previews again and presses the banner's Restore (the viewer's `restore` request, the same queue the viewer's button uses).
//! Every step writes a `history:` line.

use super::viewer_ext::{self, version_banner};
use super::*;
use std::sync::atomic::{AtomicU32, Ordering};

static STAGE: AtomicU32 = AtomicU32::new(0);
static WAIT: AtomicU32 = AtomicU32::new(0);
static OLD: std::sync::Mutex<String> = std::sync::Mutex::new(String::new());
const MARK: &str = "# second version marker\n";

impl SomaApp {
    pub(super) fn history_selftest(&mut self, cx: &mut Context<Self>) {
        use std::io::Write as _;
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        if std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("history") {
            return;
        }
        let note = |t: String| {
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "history: {t}");
            }
        };
        let Some(m) = &mut self.model else { return };
        if self.building || self.parts.is_empty() {
            return;
        }
        let waited = WAIT.fetch_add(1, Ordering::Relaxed);
        let stage = STAGE.load(Ordering::Relaxed);
        let set = |s: u32| {
            STAGE.store(s, Ordering::Relaxed);
            WAIT.store(0, Ordering::Relaxed);
        };
        let mut ask = false;
        match stage {
            // a second version: change the code and snapshot it
            0 => {
                let py = m.dir.join("model.py");
                let old = std::fs::read_to_string(&py).unwrap_or_default();
                let _ = std::fs::write(&py, format!("{old}\n{MARK}"));
                let git = GitRepo::new(&m.dir);
                let r = git.snapshot("Second version");
                m.versions = git.log(100);
                *OLD.lock().unwrap() = m
                    .versions
                    .first()
                    .map(|c| c.hash.clone())
                    .unwrap_or_default();
                note(format!(
                    "second version {:?}; versions {} (oldest first: {:?})",
                    r.map(|h| h.map(|h| h[..7].to_string())),
                    m.versions.len(),
                    m.versions
                        .iter()
                        .map(|c| c.subject.clone())
                        .collect::<Vec<_>>()
                ));
                note(format!(
                    "strip before: showing {:?} (Now dot lit)",
                    viewer_ext::showing_version()
                ));
                cx.notify();
                set(1);
            }
            // look at the oldest version, as a click on the first dot does
            1 => {
                if waited == 0 {
                    let old = OLD.lock().unwrap().clone();
                    note(format!(
                        "click dot 1 -> preview_version {}",
                        &old[..old.len().min(7)]
                    ));
                    self.preview_version(old, cx);
                    return;
                }
                let old = OLD.lock().unwrap().clone();
                if viewer_ext::showing_version().as_deref() == Some(old.as_str()) {
                    let banner = version_banner(&m.versions, &old);
                    note(format!(
                        "preview shown; banner {banner:?}; status {:?}",
                        self.status
                    ));
                    set(2);
                } else if waited > 900 {
                    note(format!(
                        "preview did not show in 90 s; status {:?}",
                        self.status
                    ));
                    set(99);
                }
            }
            // give the viewer time to load the glb, then back to Now
            2 => {
                if waited == 30 {
                    note("asking the viewer for its banner state (event `selftest_state`, field previewBanner)".into());
                    ask = true;
                }
                if waited == 40 {
                    self.viewer_back_to_model(cx);
                    note(format!(
                        "Now clicked -> showing {:?}, banner {:?}",
                        viewer_ext::showing_version(),
                        None::<()>
                    ));
                    set(3);
                }
            }
            3 => {
                if waited == 15 && viewer_ext::showing_version().is_none() {
                    ask = true;
                }
                if waited == 20 {
                    let old = OLD.lock().unwrap().clone();
                    self.preview_version(old, cx);
                    return;
                }
                let old = OLD.lock().unwrap().clone();
                if viewer_ext::showing_version().as_deref() == Some(old.as_str()) {
                    note(format!(
                        "preview shown again; versions before restore {}",
                        m.versions.len()
                    ));
                    set(4);
                } else if waited > 300 {
                    note("second preview did not show".into());
                    set(99);
                }
            }
            4 => {
                if waited == 20 {
                    note("Restore pressed (viewer request `restore`)".into());
                    viewer_ext::queue(serde_json::json!({"op": "restore"}));
                    set(5);
                }
            }
            5 => {
                if waited == 20 {
                    ask = true;
                }
                if waited == 30 {
                    let code = std::fs::read_to_string(m.dir.join("model.py")).unwrap_or_default();
                    note(format!(
                        "after restore: versions {} (newest {:?}), showing {:?}, model.py has marker {}, status {:?}",
                        m.versions.len(),
                        m.versions.last().map(|c| c.subject.clone()),
                        viewer_ext::showing_version(),
                        code.contains(MARK.trim()),
                        self.status
                    ));
                    set(6);
                }
            }
            _ => {}
        }
        // sent here: the match above holds a borrow of the model
        if ask {
            self.ext_send(
                cx,
                crate::viewer::ViewerMessage::Raw(serde_json::json!({"type": "extras_state"})),
            );
        }
    }
}
