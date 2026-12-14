//! Development self test of the start page and the project flows
//! (`SOMA_SELFTEST=<log> SOMA_SELFTEST_UI=start SOMA_SELFTEST_SECS=120`, scratch `SOMA_USER_DATA`; a real `SOMA_PYTHON` for the
//! builds and the CadQuery steps). It calls the methods the buttons call, one step per frame (it runs from `render`, which has
//! the window), and writes `start:` lines. It works in scratch folders only. With this value of `SOMA_SELFTEST_UI` the new
//! model of the self test is made behind the loading card too, like a click would do.

use super::project_ops::CreateKind;
use super::start_ui::StartDialog;
use super::*;
use std::sync::Mutex;
use std::sync::atomic::{AtomicU32, Ordering};

static STAGE: AtomicU32 = AtomicU32::new(0);
static WAIT: AtomicU32 = AtomicU32::new(0);
static IDS: Mutex<Vec<String>> = Mutex::new(Vec::new());

/// Whether this stage runs.
pub fn on() -> bool {
    std::env::var("SOMA_SELFTEST_UI").as_deref() == Ok("start")
}

impl SomaApp {
    pub(super) fn start_selftest(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        use std::io::Write as _;
        if !on() {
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
                let _ = writeln!(f, "start: {t}");
            }
        };
        let waited = WAIT.fetch_add(1, Ordering::Relaxed);
        let stage = STAGE.load(Ordering::Relaxed);
        let set = |s: u32| {
            STAGE.store(s, Ordering::Relaxed);
            WAIT.store(0, Ordering::Relaxed);
        };
        self.start_ui.selftest = if stage >= 100 { 200 } else { stage as u8 + 1 };
        let scratch =
            std::env::temp_dir().join(format!("soma-start-selftest-{}", std::process::id()));
        let busy = self.start_ui.loading.is_some() || self.building;
        let model_id = self.model.as_ref().map(|m| m.id.clone());
        match stage {
            // the new model of the self test arrived through the loading card
            0 => {
                if busy || model_id.is_none() || waited < 3 {
                    return;
                }
                note(format!(
                    "S12 new model through the card: steps {:?}",
                    self.start_ui.last_steps
                ));
                IDS.lock().expect("ids").push(model_id.clone().unwrap());
                // the logo: the start page over the model, the viewer hidden, "Back to the model" returns
                self.show_start_page(window, cx);
                note(format!(
                    "S01 start page over the open model: shown {}, viewer hidden {}, filter field {}",
                    self.show_start(),
                    self.overlay_open(),
                    self.start_ui.filter.is_some()
                ));
                if let Some(f) = self.start_ui.filter.clone() {
                    f.update(cx, |s, cx| {
                        s.set_value("no such model".to_string(), window, cx)
                    });
                }
                set(1);
            }
            1 => {
                if waited < 2 {
                    return;
                }
                let q = self
                    .start_ui
                    .filter
                    .as_ref()
                    .map(|f| f.read(cx).value().to_string())
                    .unwrap_or_default();
                let shown = self
                    .projects
                    .iter()
                    .filter(|p| start_ui::matches_filter(&p.name, &q))
                    .count();
                note(format!(
                    "S02 filter {q:?}: {shown} of {} models match",
                    self.projects.len()
                ));
                if let Some(f) = self.start_ui.filter.clone() {
                    f.update(cx, |s, cx| s.set_value(String::new(), window, cx));
                }
                self.back_to_model(cx);
                note(format!(
                    "S01 back to the model: start page shown {}",
                    self.show_start()
                ));
                self.start_tutorial(window, cx);
                set(2);
            }
            // the tutorial's example model, then the tour; the previous untouched model is gone
            2 => {
                if busy
                    || waited < 3
                    || model_id.is_none()
                    || IDS
                        .lock()
                        .expect("ids")
                        .contains(model_id.as_ref().unwrap())
                {
                    return;
                }
                let first = IDS.lock().expect("ids")[0].clone();
                let id = model_id.clone().unwrap();
                let name = self
                    .model
                    .as_ref()
                    .map(|m| m.name.clone())
                    .unwrap_or_default();
                note(format!(
                    "TR02 tutorial model {name:?} opened, steps {:?}, tour step {:?}",
                    self.start_ui.last_steps, self.tour
                ));
                note(format!(
                    "S11 first untouched model dropped: {}",
                    !self
                        .ws
                        .project_dir(&first)
                        .map(|d| d.exists())
                        .unwrap_or(false)
                ));
                IDS.lock().expect("ids").push(id);
                self.tour = None;
                set(3);
            }
            // Open folder: two scripts and no model.py asks which one is the entry or whether to create one
            3 => {
                let dir = scratch.join("folder");
                let _ = std::fs::create_dir_all(&dir);
                let _ = std::fs::write(
                    dir.join("a.py"),
                    "import cadquery as cq\nresult = cq.Workplane('XY').box(1,1,1)\n",
                );
                let _ = std::fs::write(dir.join("b.py"), "x = 1\n");
                self.open_folder_flow(&dir, window, cx);
                note(format!(
                    "S04 open folder with two scripts asks for the entry file: {}",
                    matches!(self.start_ui.dialog, Some(StartDialog::FolderEntry { .. }))
                ));
                set(4);
            }
            4 => {
                self.answer_start_dialog(1, window, cx);
                let text = match &self.start_ui.dialog {
                    Some(StartDialog::FolderPlan { plan }) => format!(
                        "{} | {}",
                        plan.message(),
                        plan.detail().replace('\n', " / ")
                    ),
                    _ => "no plan dialog".into(),
                };
                note(format!("S04 plan dialog: {text}"));
                set(5);
            }
            5 => {
                let n = IDS.lock().expect("ids").len();
                self.answer_start_dialog(0, window, cx);
                let dir = scratch.join("folder");
                note(format!(
                    "S04 folder set up: model.py {}, AGENTS.md section {}, .soma/.gitignore {}, a.py untouched {}",
                    dir.join("model.py").is_file(),
                    std::fs::read_to_string(dir.join("AGENTS.md"))
                        .is_ok_and(|t| t.contains(soma_core::folders::FOLDER_BEGIN)),
                    dir.join(".soma/.gitignore").is_file(),
                    std::fs::read_to_string(dir.join("a.py"))
                        .is_ok_and(|t| t.contains("box(1,1,1)"))
                ));
                let _ = n;
                set(6);
            }
            // a build that is cancelled keeps the last version and does not start again by itself
            6 => {
                if waited < 3 || model_id.is_none() {
                    return;
                }
                if !self.building {
                    self.build(cx);
                    set(7);
                }
            }
            7 => {
                if !self.building && waited > 2 {
                    note("T05 the build finished before Cancel could be pressed".into());
                    set(9);
                } else if self.building
                    && !self.start_ui.installing.load(Ordering::Relaxed)
                    && waited > 1
                {
                    self.build_cancel(cx);
                    set(8);
                }
            }
            8 => {
                if self.building {
                    return;
                }
                note(format!(
                    "T05 build cancelled: pill state cancelled {}, failed {}",
                    self.start_ui.cancelled, self.build_failed
                ));
                set(9);
            }
            // a model from a CadQuery script (copied to inputs/)
            9 => {
                let file = scratch.join("bracket.py");
                let _ = std::fs::create_dir_all(&scratch);
                let _ = std::fs::write(
                    &file,
                    "import cadquery as cq\nresult = cq.Workplane('XY').box(10, 20, 5)\n",
                );
                self.create_model(CreateKind::CadQuery(file), window, cx);
                set(10);
            }
            10 => {
                if busy || waited < 3 {
                    return;
                }
                let name = self
                    .model
                    .as_ref()
                    .map(|m| m.name.clone())
                    .unwrap_or_default();
                let inputs = self
                    .model
                    .as_ref()
                    .map(|m| {
                        std::fs::read_dir(m.dir.join("inputs"))
                            .map(|d| d.count())
                            .unwrap_or(0)
                    })
                    .unwrap_or(0);
                note(format!(
                    "S06 CadQuery script model {name:?}: steps {:?}, files in inputs/ {inputs}, status {:?}",
                    self.start_ui.last_steps, self.status
                ));
                set(11);
            }
            // export as a CadQuery script, the part after the file dialog
            11 => {
                let (Some(m), true) = (self.model.as_ref(), waited > 2) else {
                    return;
                };
                let python = soma_core::paths::python_exe(None);
                match soma_core::cqio::export_script(&python, &m.dir, "bracket") {
                    Ok(made) => {
                        let out = scratch.join("export");
                        let _ = std::fs::create_dir_all(&out);
                        let id = m.id.clone();
                        let folder = made.folder;
                        self.cq_target(made, out.join("bracket.py"), id, cx);
                        note(format!(
                            "E06 export as CadQuery script: folder mode {folder}, written {}, message {:?}",
                            out.join("bracket.py").is_file() || out.join("bracket").is_dir(),
                            self.start_ui.selftest_note
                        ));
                    }
                    Err(e) => note(format!("E06 export failed: {e}")),
                }
                set(12);
            }
            // remove a model from the list: the tutorial one is not open any more
            12 => {
                let target = IDS.lock().expect("ids").get(1).cloned();
                let Some(t) = target else { return set(100) };
                self.projects = self.ws.list_projects();
                self.remove_model_clicked(&t, cx);
                let text = match &self.start_ui.dialog {
                    Some(StartDialog::Remove {
                        message, detail, ..
                    }) => format!("{message} | {}", detail.replace('\n', " / ")),
                    _ => "no dialog (untouched, removed at once)".into(),
                };
                note(format!("S07 remove asks: {text}"));
                set(13);
            }
            13 => {
                let t = IDS.lock().expect("ids").get(1).cloned().unwrap_or_default();
                self.answer_start_dialog(0, window, cx);
                self.projects = self.ws.list_projects();
                note(format!(
                    "S07 after Remove: still listed {}, backups folder entries {}",
                    self.projects.iter().any(|p| p.id == t),
                    std::fs::read_dir(self.ws.dirs.backups())
                        .map(|d| d.count())
                        .unwrap_or(0)
                ));
                set(100);
            }
            100 => {
                note("done".into());
                set(101);
            }
            _ => {}
        }
        cx.notify();
    }
}
