//! Development self test of the file tree (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=tree SOMA_SELFTEST_SECS=90`, scratch
//! `SOMA_USER_DATA`; a real `SOMA_PYTHON` only for the version-preview step). It drives the same methods the tree's buttons,
//! menu, keys and drop call, one step per frame (the stage runs from `render`, which has the window), and writes `tree:` lines.
//! Nothing of the user's is touched: it works in the new model the self test creates. The delete step puts one scratch file
//! into the system trash.

use super::filetree_ops::Line;
use super::*;
use std::sync::atomic::{AtomicU32, Ordering};

static STAGE: AtomicU32 = AtomicU32::new(0);
static WAIT: AtomicU32 = AtomicU32::new(0);

/// A 1 x 1 PNG.
const PNG: &[u8] = &[
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d, 0x49, 0x48, 0x44, 0x52, 0, 0, 0,
    1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 0x1f, 0x15, 0xc4, 0x89, 0, 0, 0, 0x0d, 0x49, 0x44, 0x41, 0x54,
    0x78, 0x9c, 0x63, 0xf8, 0xff, 0xff, 0x3f, 0, 5, 0xfe, 2, 0xfe, 0xa7, 0x35, 0x81, 0x84, 0, 0, 0,
    0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
];

impl SomaApp {
    /// Whether the stage runs at all (the tick wakes the window once a second so a quiet frame still advances it).
    pub(super) fn tree_selftest_on(&self) -> bool {
        self.selftest_log.is_some() && std::env::var("SOMA_SELFTEST_UI").as_deref() == Ok("tree")
    }

    /// Starts the stage loop (a window-bound task: it runs even when the window is not being painted).
    pub(super) fn tree_selftest_spawn(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        if std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("tree") {
            return;
        }
        cx.spawn_in(window, async move |this, cx| {
            loop {
                cx.background_executor()
                    .timer(std::time::Duration::from_millis(100))
                    .await;
                if this
                    .update_in(cx, |this, window, cx| {
                        this.tree_selftest(window, cx);
                        cx.notify(); // keeps frames coming so a name field gets made
                    })
                    .is_err()
                {
                    break;
                }
            }
        })
        .detach();
    }

    fn tree_selftest(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        use std::io::Write as _;
        if !self.tree_selftest_on() || self.model.is_none() {
            return;
        }
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        let note = |t: String| {
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "tree: {t}");
            }
        };
        let waited = WAIT.fetch_add(1, Ordering::Relaxed);
        let stage = STAGE.load(Ordering::Relaxed);
        let set = |s: u32| {
            STAGE.store(s, Ordering::Relaxed);
            WAIT.store(0, Ordering::Relaxed);
        };
        let dir = self.model.as_ref().map(|m| m.dir.clone()).unwrap();
        // a window that is not painted never runs `tree_side`, which is what makes the name field
        self.tree_make_edit_input(window, cx);
        // a name field needs one frame to exist; type into it and press Enter
        let type_and_enter =
            |this: &mut Self, text: &str, window: &mut Window, cx: &mut Context<Self>| -> bool {
                let Some(i) = this.files.tree.edit_input.clone() else {
                    return false;
                };
                i.update(cx, |s, cx| s.set_value(text.to_string(), window, cx));
                this.tree_commit_edit(window, cx);
                true
            };
        if waited == 40 && stage < 99 {
            note(format!(
                "waiting at stage {stage}: edit {:?}, input {}, side {:?}",
                self.files.tree.edit,
                self.files.tree.edit_input.is_some(),
                self.side
            ));
        }
        match stage {
            0 => {
                if self.building || self.model.as_ref().is_some_and(|m| m.tree.is_empty()) {
                    return;
                }
                let m = self.model.as_ref().unwrap();
                note(format!(
                    "start: {} top-level nodes, tabs {}",
                    m.tree.len(),
                    self.files.tree.tabs.len()
                ));
                self.tree_start_new("", false, window, cx);
                set(1);
            }
            1 => {
                if type_and_enter(self, "note.txt", window, cx) {
                    note(format!(
                        "new file note.txt on disk {}, open in tab {}, in the tree {}",
                        dir.join("note.txt").is_file(),
                        self.files.tree.tabs.iter().any(|t| t == "note.txt"),
                        self.model
                            .as_ref()
                            .unwrap()
                            .tree
                            .iter()
                            .any(|n| n.path == "note.txt")
                    ));
                    self.tree_start_new("", true, window, cx);
                    set(2);
                }
            }
            2 => {
                if type_and_enter(self, "docs", window, cx) {
                    note(format!(
                        "new folder docs on disk {}",
                        dir.join("docs").is_dir()
                    ));
                    // a bad name is refused and the field stays open
                    self.tree_start_new("", false, window, cx);
                    set(3);
                }
            }
            3 => {
                if type_and_enter(self, "a/b.txt", window, cx) {
                    note(format!(
                        "bad name refused: field still open {}, status {:?}",
                        self.files.tree.edit.is_some(),
                        self.status
                    ));
                    self.tree_cancel_edit(window, cx);
                    self.tree_start_rename("note.txt", window, cx);
                    // renaming onto a name that exists is refused (the template has notes.md); then a free name
                    note(format!(
                        "rename onto notes.md: field open {}",
                        self.files.tree.edit.is_some()
                    ));
                    set(4);
                }
            }
            4 => {
                if waited == 0 {
                    if type_and_enter(self, "notes.md", window, cx) {
                        note(format!(
                            "rename onto an existing name refused: field open {}, status {:?}",
                            self.files.tree.edit.is_some(),
                            self.status
                        ));
                    }
                    return;
                }
                if type_and_enter(self, "renamed.md", window, cx) {
                    note(format!(
                        "rename: renamed.md on disk {}, note.txt gone {}, tab renamed {}",
                        dir.join("renamed.md").is_file(),
                        !dir.join("note.txt").exists(),
                        self.files.tree.tabs.iter().any(|t| t == "renamed.md")
                    ));
                    set(5);
                }
            }
            5 => {
                self.files.tree.query = "notes".into();
                let lines = self.tree_lines().len();
                note(format!("search \"notes\": {lines} line(s)"));
                self.files.tree.query = "zzz-none".into();
                note(format!(
                    "search with no hit: {} line(s) (a hint)",
                    self.tree_lines().len()
                ));
                self.files.tree.query.clear();
                // managed group: AGENTS.md etc are in their own closed group
                let managed = self
                    .tree_lines()
                    .iter()
                    .any(|l| matches!(l, Line::Group { key, .. } if key == "#managed"));
                note(format!("managed group present {managed}"));
                set(6);
            }
            // a clean editor follows a change made outside
            6 => {
                if waited == 0 {
                    self.tree_activate("notes.md", window, cx);
                    return;
                }
                if waited == 3 {
                    let _ = std::fs::write(dir.join("notes.md"), "written by an agent\n");
                    note("external write to the open, clean notes.md".into());
                }
                if waited > 3 {
                    let text = self.editor.read(cx).value().to_string();
                    if text == "written by an agent\n" {
                        note(format!(
                            "editor followed the disk after {waited} frames, status {:?}",
                            self.status
                        ));
                        set(7);
                    } else if waited > 60 {
                        note(format!("editor did NOT follow the disk (editor {text:?})"));
                        set(7);
                    }
                }
            }
            // edits of its own plus an outside change: a banner, the edits stay
            7 => {
                if waited == 0 {
                    self.editor
                        .update(cx, |s, cx| s.set_value("my edit\n".to_string(), window, cx));
                    return;
                }
                if waited == 3 {
                    let _ = std::fs::write(dir.join("notes.md"), "agent again, longer text\n");
                }
                if waited > 3 {
                    let banner = self.files.tree.disk_changed.clone();
                    if banner.is_some() || waited > 60 {
                        note(format!(
                            "dirty editor + outside change: banner {banner:?}, editor still {:?}",
                            self.editor.read(cx).value()
                        ));
                        self.tree_load_disk(window, cx);
                        note(format!(
                            "Load from disk -> editor {:?}, banner {:?}",
                            self.editor.read(cx).value(),
                            self.files.tree.disk_changed
                        ));
                        set(8);
                    }
                }
            }
            // tabs keep unsaved text of the file that is left
            8 => {
                self.tree_activate("model.py", window, cx);
                self.editor.update(cx, |s, cx| {
                    s.set_value("# unsaved in model.py\n".to_string(), window, cx)
                });
                self.tree_activate("notes.md", window, cx);
                let kept = self.files.tree.drafts.contains_key("model.py");
                self.tree_activate("model.py", window, cx);
                note(format!(
                    "tabs {:?}; draft kept while away {kept}; back in model.py editor {:?}",
                    self.files.tree.tabs,
                    self.editor.read(cx).value()
                ));
                self.tree_close_tab("model.py", window, cx);
                note(format!(
                    "closing a tab with unsaved text asks first: still open {}, status {:?}",
                    self.files.tree.tabs.iter().any(|t| t == "model.py"),
                    self.status
                ));
                self.tree_close_tab("model.py", window, cx);
                note(format!(
                    "second click discards: still open {}",
                    self.files.tree.tabs.iter().any(|t| t == "model.py")
                ));
                set(9);
            }
            9 => {
                let _ = std::fs::create_dir_all(dir.join("inputs"));
                let _ = std::fs::write(dir.join("inputs").join("pic.png"), PNG);
                self.tree_refresh(cx);
                self.tree_activate("inputs/pic.png", window, cx);
                note(format!(
                    "image opened: special {:?}",
                    self.files.tree.special
                ));
                self.tree_activate("notes.md", window, cx);
                set(10);
            }
            // the tree and the history strip follow the folder without any app action
            10 => {
                if waited == 0 {
                    let _ = std::fs::write(dir.join("agent.txt"), "hi");
                    let git = GitRepo::new(&dir);
                    let _ = git.snapshot("Made by an agent");
                    note(format!(
                        "agent wrote agent.txt and committed; versions in the strip {}",
                        self.model.as_ref().unwrap().versions.len()
                    ));
                    return;
                }
                let m = self.model.as_ref().unwrap();
                let seen_file = m.tree.iter().any(|n| n.path == "agent.txt");
                let seen_commit = m.versions.iter().any(|v| v.subject == "Made by an agent");
                if (seen_file && seen_commit) || waited > 60 {
                    note(format!(
                        "live refresh after {waited} frames: tree has agent.txt {seen_file}, strip has the commit {seen_commit}"
                    ));
                    set(11);
                }
            }
            // drop: the window's handler calls import_paths
            11 => {
                let outside =
                    std::env::temp_dir().join(format!("soma-drop-{}.txt", std::process::id()));
                let _ = std::fs::write(&outside, "dropped");
                self.import_paths(vec![outside.clone()], cx);
                let name = outside.file_name().unwrap().to_string_lossy().into_owned();
                note(format!(
                    "drop -> inputs/{name} exists {}",
                    dir.join("inputs").join(&name).is_file()
                ));
                let _ = std::fs::remove_file(&outside);
                set(12);
            }
            // delete goes to the trash after a question
            12 => {
                let _ = std::fs::write(dir.join("junk-selftest.txt"), "x");
                self.tree_refresh(cx);
                self.tree_ask_delete("junk-selftest.txt", cx);
                note(format!(
                    "delete asked: {:?}",
                    self.files.tree.confirm_delete
                ));
                self.tree_delete_confirmed(window, cx);
                note(format!(
                    "after confirm: file gone {}, status {:?}",
                    !dir.join("junk-selftest.txt").exists(),
                    self.status
                ));
                // the project's own protected files cannot be deleted
                self.tree_ask_delete(".git", cx);
                note(format!(
                    "delete .git refused: question open {}",
                    self.files.tree.confirm_delete.is_some()
                ));
                self.files.tree.confirm_delete = None;
                set(13);
            }
            // cancel of a version preview
            13 => {
                if waited == 0 {
                    let first = self
                        .model
                        .as_ref()
                        .unwrap()
                        .versions
                        .first()
                        .map(|v| v.hash.clone());
                    let Some(h) = first else {
                        note("no version to preview".into());
                        return set(99);
                    };
                    self.preview_version(h, cx);
                    note(format!(
                        "preview started: loading {}",
                        viewer_ext::loading()
                    ));
                    return;
                }
                if waited == 1 {
                    // Esc, as the window's key handler gets it
                    self.cancel_load(cx);
                    note(format!(
                        "cancelled: loading {}, showing {:?}, status {:?}",
                        viewer_ext::loading(),
                        viewer_ext::showing_version(),
                        self.status
                    ));
                }
                if waited == 40 {
                    note(format!(
                        "40 frames later: showing {:?} (a cancelled load must not appear)",
                        viewer_ext::showing_version()
                    ));
                    set(14);
                }
            }
            14 => {
                note("done".into());
                set(99);
            }
            _ => {}
        }
    }
}
