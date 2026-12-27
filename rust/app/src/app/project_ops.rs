//! Making, opening, exporting and removing models, and the build pill (`projects.ts` and `main.ts` of the Electron app):
//! a new model, the tutorial's example model and a model from a CadQuery script behind a loading card; "Open folder" with
//! the entry-file question and the plan of what is created and changed; "Export as CadQuery script"; removing a model from the
//! list; a build that can be cancelled, the pill's menu and the badge with the project's problems.
//!
//! Creating runs on a background thread with a `Workspace` of its own (the first build takes seconds, and a card that counts
//! seconds must be redrawn meanwhile). The shared `LoadState` carries the steps to the card. The development self test
//! (`SOMA_SELFTEST` without `SOMA_SELFTEST_UI=start`) keeps the old blocking path so the stages of other modules still find a
//! model right after `new_model`.

use super::start_ui::{LoadState, StartDialog};
use super::*;
use crate::icons::icon;
use crate::theme::{ACC, BG, ERR, LINE2, OK, S2, S3, TX, TX2, TX3, WARN, c, ca};
use gpui::{FontWeight, MouseButton};
use soma_core::paths::AppDirs;
use soma_core::skills::SkillDirs;
use soma_core::updates::UpdateInfo;
use soma_core::{buildrun, cqio, folders};
use std::path::Path;
use std::sync::atomic::Ordering;

/// What is created behind the loading card.
#[derive(Clone, Debug, PartialEq)]
pub enum CreateKind {
    New,
    /// The example model of the tutorial (E94): the template under the name "Tutorial", then the tour starts.
    Tutorial,
    CadQuery(PathBuf),
}

impl CreateKind {
    fn name(&self) -> String {
        match self {
            Self::New => crate::i18n::tr("New model").into(),
            Self::Tutorial => crate::i18n::tr("Tutorial").into(),
            Self::CadQuery(f) => f
                .file_stem()
                .map(|s| s.to_string_lossy().trim().to_string())
                .filter(|s| !s.is_empty())
                .unwrap_or_else(|| crate::i18n::tr("New model").into()),
        }
    }

    /// Title, note and file shown on the loading card.
    fn card(&self) -> (&'static str, &'static str, String) {
        match self {
            Self::New => (
                crate::i18n::tr("Creating a new model"),
                crate::i18n::tr("Setting up a new model takes a few seconds."),
                String::new(),
            ),
            Self::Tutorial => (
                crate::i18n::tr("Creating the example model"),
                crate::i18n::tr("The tour starts when the model is loaded."),
                String::new(),
            ),
            Self::CadQuery(f) => (
                crate::i18n::tr("Loading CadQuery script"),
                crate::i18n::tr(
                    "The first build runs the script once. Large models can take a while.",
                ),
                f.file_name()
                    .map(|n| n.to_string_lossy().into_owned())
                    .unwrap_or_default(),
            ),
        }
    }
}

/// The result of creating: the id, and soma's notes about an imported script.
pub struct Created {
    pub id: String,
    pub warnings: Vec<String>,
}

/// Creates the model. Needs no window: the shell opens it afterwards. `step` reports what runs now.
pub fn create_core(kind: &CreateKind, step: &(dyn Fn(&str) + Sync)) -> Result<Created, String> {
    let ws = Workspace::new(AppDirs::new(platform::user_data_dir()), SOMA_VERSION);
    let warnings = std::sync::Mutex::new(Vec::<String>::new());
    let backups = ws.dirs.backups();
    let python = soma_core::paths::python_exe(None);
    step(crate::i18n::tr("Creating the model"));
    let limit = if matches!(kind, CreateKind::CadQuery(_)) {
        600
    } else {
        90
    };
    let result = ws.create_project(
        &platform::template_dir(),
        &kind.name(),
        |dir, pid| match kind {
            CreateKind::CadQuery(file) => {
                step(crate::i18n::tr("Reading the script"));
                cqio::import_script(&python, dir, file, &backups.join(format!("{pid}-import")))
                    .map(|w| *warnings.lock().expect("warnings") = w)
                    .map_err(|e| crate::tf!("The script could not be imported: {}", e))
            }
            _ => Ok(()),
        },
        |dir, id| {
            // Skills for new models (E46) before the first build and the start commit: the first version holds them
            let dirs = SkillDirs {
                bundled: platform::skills_dir(),
                user: ws.dirs.user_skills(),
            };
            let modes = soma_core::skills::apply_default_skills(
                dir,
                &dirs,
                &ws.dirs.skill_backups(id),
                &ws.get_skill_defaults(),
            );
            let all: Vec<String> = modes.always.iter().chain(&modes.demand).cloned().collect();
            InitialSkills {
                stamps: soma_core::skills::copy_stamps(dir, &all),
                always: modes.always,
                demand: modes.demand,
            }
        },
        |dir| {
            // The first build, so the first version holds output/model.step. A failed build does not stop creating.
            let r = soma_core::build::run_soma(
                &python,
                &["build", "--project", &dir.to_string_lossy()],
                dir,
                std::time::Duration::from_secs(limit),
            );
            if !r.ok {
                eprintln!(
                    "[soma] The first build did not work: {}",
                    r.err.lines().last().unwrap_or("")
                );
            }
        },
        |s| step(s),
    );
    step(crate::i18n::tr("Opening the model"));
    result.map(|(id, _)| Created {
        id,
        warnings: warnings.into_inner().unwrap_or_default(),
    })
}

/// The newest release, for the pill on the start page (`enabled` is the setting `updateCheck`).
pub fn fetch_update_info(enabled: bool) -> UpdateInfo {
    soma_core::updates::check_update(enabled, SOMA_VERSION, |url| {
        let agent = ureq::AgentBuilder::new()
            .timeout(std::time::Duration::from_secs(10))
            .build();
        match agent
            .get(url)
            .set("Accept", "application/vnd.github+json")
            .set("User-Agent", &format!("SOMA/{}", SOMA_VERSION))
            .call()
        {
            Ok(r) => {
                let status = r.status();
                soma_core::updates::Fetched::Answer {
                    status,
                    body: r.into_string().unwrap_or_default(),
                }
            }
            Err(ureq::Error::Status(status, _)) => soma_core::updates::Fetched::Answer {
                status,
                body: String::new(),
            },
            Err(e) => soma_core::updates::Fetched::Failed(e.to_string()),
        }
    })
}

impl SomaApp {
    // ---- creating ----

    /// "New model": behind the loading card.
    pub(super) fn create_model(
        &mut self,
        kind: CreateKind,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        // a second Ctrl+N while one is being created
        if self.start_ui.loading.is_some() {
            return;
        }
        let blocking = self.selftest_log.is_some() && !super::start_selftest::on();
        if blocking {
            let r = create_core(&kind, &|_| {});
            return self.created(&kind, r, window, cx);
        }
        let (title, note, file) = kind.card();
        let load = LoadState::new(title, note, &file);
        self.start_ui.loading = Some(load.clone());
        self.keys.show_start = false;
        cx.notify();
        cx.spawn_in(window, async move |this, cx| {
            let k = kind.clone();
            let r = cx
                .background_executor()
                .spawn(async move { create_core(&k, &|s| LoadState::push(&load, s)) })
                .await;
            let _ = this.update_in(cx, |this, window, cx| this.created(&kind, r, window, cx));
        })
        .detach();
    }

    /// The model exists: open it, close the card, say what happened.
    fn created(
        &mut self,
        kind: &CreateKind,
        r: Result<Created, String>,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let steps = |this: &mut Self| {
            if let Some(l) = this.start_ui.loading.take() {
                if let Ok(g) = l.lock() {
                    this.start_ui.last_steps = g.steps.clone();
                }
            }
        };
        match r {
            Err(e) => {
                steps(self);
                let text = match kind {
                    CreateKind::CadQuery(_) => e,
                    CreateKind::Tutorial => {
                        crate::tf!("The example model could not be created: {}", e)
                    }
                    CreateKind::New => crate::tf!("Could not create the model: {}", e),
                };
                self.say(text, cx);
            }
            Ok(c) => {
                self.open_model(&c.id, window, cx);
                steps(self);
                match kind {
                    CreateKind::Tutorial => {
                        self.tour = Some(0);
                        cx.notify();
                    }
                    CreateKind::CadQuery(_) => {
                        let mut text = vec![crate::i18n::tr("Model created from the CadQuery script. The original is kept in inputs/.").to_string()];
                        text.extend(c.warnings.iter().cloned());
                        self.start_ui.selftest_note = text.join(" ");
                        self.say(text.join(" "), cx);
                    }
                    CreateKind::New => {}
                }
            }
        }
    }

    /// "Start tutorial": a new example model, then the tour. The open model stays under Recent.
    pub(super) fn start_tutorial(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.tour = None;
        self.create_model(CreateKind::Tutorial, window, cx);
    }

    /// "New from CadQuery script ...": the person picks a `.py` file, soma imports it before the first build.
    pub(super) fn new_from_cadquery(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.menu = None;
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: false,
            multiple: false,
            prompt: Some(crate::i18n::tr("New model from CadQuery script").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                if let Some(p) = paths.into_iter().next() {
                    let _ = this.update_in(cx, |this, window, cx| {
                        if p.extension().is_some_and(|e| e.eq_ignore_ascii_case("py")) {
                            this.create_model(CreateKind::CadQuery(p), window, cx)
                        } else {
                            this.say(
                                crate::i18n::tr("Choose a CadQuery script (a .py file)."),
                                cx,
                            )
                        }
                    });
                }
            }
        })
        .detach();
    }

    /// Before the model `id` replaces the open one (called by `open_model`): the previous model that was never touched
    /// disappears like any new one (E69), this model's state is reset, and an opened folder's section in AGENTS.md is brought
    /// up to this app.
    pub(super) fn start_before_open(&mut self, id: &str, problems: &[String]) {
        self.keys.show_start = false;
        self.start_ui.build_menu = false;
        self.start_ui.cancelled = false;
        self.start_ui.stale = false;
        self.start_ui.last_error = None;
        self.start_ui.last_log.clear();
        self.start_ui.problems = problems.to_vec();
        // auto build is per session of a model in the Electron app: it is on again for every model
        self.auto_build = true;
        if let Some(prev) = self
            .model
            .as_ref()
            .map(|m| m.id.clone())
            .filter(|p| p != id)
        {
            if self.ws.is_untouched(&prev) {
                self.agent_ui.close_all();
                if self.ws.discard_workspace(&prev) {
                    self.start_ui.selftest_note = format!("discarded untouched {}", prev);
                }
            }
        }
        if self.ws.is_folder_project(id) {
            if let Ok(dir) = self.ws.project_dir(id) {
                let entry = std::fs::read_to_string(dir.join(".soma/project.json"))
                    .ok()
                    .and_then(|t| serde_json::from_str::<serde_json::Value>(&t).ok())
                    .and_then(|v| v["entry"].as_str().map(String::from))
                    .unwrap_or_else(|| "model.py".into());
                let tpl = platform::template_dir();
                let skills = SkillDirs {
                    bundled: platform::skills_dir(),
                    user: self.ws.dirs.user_skills(),
                };
                let env = folders::FolderEnv {
                    ws: &self.ws,
                    template: &tpl,
                    skills: &skills,
                };
                folders::refresh_section(&env, &dir, &entry, id);
            }
        }
    }

    // ---- Open folder ----

    /// "Open folder": the entry file first, then what is created and changed (with Cancel), then the model opens.
    pub(super) fn open_folder_flow(
        &mut self,
        dir: &Path,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        if !dir.is_dir() {
            return self.say(crate::tf!("Not a folder: {}", dir.display()), cx);
        }
        if let Err(e) = folders::check_location(dir, &self.ws.dirs.user_data) {
            return self.say(e, cx);
        }
        if let Err(e) = folders::preflight_folder(dir) {
            return self.say(crate::tf!("The folder could not be set up: {}", e), cx);
        }
        match folders::find_entry(dir) {
            folders::EntryChoice::Known {
                entry,
                create_model,
            } => self.folder_plan(dir, &entry, create_model, window, cx),
            folders::EntryChoice::Ask { scripts } => {
                self.start_ui.dialog = Some(StartDialog::FolderEntry {
                    dir: dir.to_path_buf(),
                    scripts,
                });
                cx.notify();
            }
        }
    }

    fn folder_plan(
        &mut self,
        dir: &Path,
        entry: &str,
        create_model: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        match folders::plan_folder(dir, entry, create_model) {
            Err(e) => self.say(crate::tf!("The folder could not be set up: {}", e), cx),
            Ok(plan) if plan.needs_question() => {
                self.start_ui.dialog = Some(StartDialog::FolderPlan { plan });
                cx.notify();
            }
            // set up already: opens without a question
            Ok(plan) => self.folder_apply(plan, window, cx),
        }
    }

    fn folder_apply(
        &mut self,
        plan: folders::FolderPlan,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let tpl = platform::template_dir();
        let skills = SkillDirs {
            bundled: platform::skills_dir(),
            user: self.ws.dirs.user_skills(),
        };
        let env = folders::FolderEnv {
            ws: &self.ws,
            template: &tpl,
            skills: &skills,
        };
        let id = match folders::apply_folder(&env, &plan) {
            Ok((id, _new)) => id,
            Err(e) => return self.say(crate::tf!("The folder could not be set up: {}", e), cx),
        };
        // the same folder under an old id (its project.json was replaced): the old entry goes
        if let Some(known) = self.ws.folder_id(&plan.dir).filter(|k| *k != id) {
            self.ws.forget_project(&known);
        }
        if let Err(e) = self.ws.register_folder(&id, &plan.dir) {
            return self.say(crate::tf!("The folder could not be registered: {}", e), cx);
        }
        // the second copy of the project state (E27)
        self.ws.patch_app_state(&id, &serde_json::Map::new());
        self.open_model(&id, window, cx);
    }

    // ---- remove ----

    /// The bin on a card: asks what is lost, then moves the working folder to the backups (never deletes it).
    pub(super) fn remove_model_clicked(&mut self, id: &str, cx: &mut Context<Self>) {
        if self.model.as_ref().is_some_and(|m| m.id == id) {
            return self.say(
                crate::i18n::tr("The open model cannot be removed. Open another one first."),
                cx,
            );
        }
        let Some(entry) = self.projects.iter().find(|p| p.id == id).cloned() else {
            return self.say(
                crate::i18n::tr("This model no longer exists on this computer."),
                cx,
            );
        };
        let name = entry.name.clone();
        if let Some(folder) = &entry.folder {
            self.start_ui.dialog = Some(StartDialog::Remove {
                id: id.to_string(),
                title: crate::i18n::tr("Remove model").into(),
                message: crate::tf!("Remove \u{201c}{}\u{201d} from the list?", name),
                detail: format!(
                    "The folder stays as it is: {}\n\u{201c}Open folder\u{201d} brings it back.",
                    folder.display()
                ),
                folder: true,
            });
            return cx.notify();
        }
        if self.ws.is_untouched(id) {
            // nothing of it is worth keeping: it goes without a question
            return self.do_remove(id, false, cx);
        }
        let app = self.ws.get_app_state(id);
        let zip = app
            .get("zipPath")
            .and_then(|v| v.as_str())
            .map(PathBuf::from)
            .filter(|p| p.exists());
        let git = self.ws.project_dir(id).ok().map(|d| GitRepo::new(&d));
        let st = git.as_ref().filter(|g| g.is_repo()).map(|g| g.status());
        let in_zip = zip.is_some()
            && st.as_ref().is_some_and(|s| {
                !s.dirty && s.head.as_deref() == app.get("savedHead").and_then(|v| v.as_str())
            });
        let where_ = crate::tf!(
            "The working folder on this computer moves to the backups folder ({}), nothing is deleted.",
            self.ws.dirs.backups().display()
        );
        let (message, detail) = match (&zip, in_zip) {
            (Some(z), true) => (
                crate::tf!("Remove \u{201c}{}\u{201d} from this computer?", name),
                crate::tf!(
                    "{} The model file stays ({}), opening it brings the model back.",
                    where_,
                    z.display()
                ),
            ),
            (Some(z), false) => (
                crate::tf!(
                    "\u{201c}{}\u{201d} has changes that are not in the saved file.",
                    name
                ),
                crate::tf!(
                    "{} The model file ({}) stays, but it lacks the changes since the last save.",
                    where_,
                    z.display()
                ),
            ),
            (None, _) => (
                crate::tf!("\u{201c}{}\u{201d} was never saved.", name),
                crate::tf!("{} Only the backup keeps it then.", where_),
            ),
        };
        self.start_ui.dialog = Some(StartDialog::Remove {
            id: id.to_string(),
            title: crate::i18n::tr("Remove model").into(),
            message,
            detail,
            folder: false,
        });
        cx.notify();
    }

    /// Does the removal after the question: a folder only leaves the list, a working folder goes to the backups first.
    pub(super) fn do_remove(&mut self, id: &str, folder: bool, cx: &mut Context<Self>) {
        let name = self
            .projects
            .iter()
            .find(|p| p.id == id)
            .map(|p| p.name.clone())
            .unwrap_or_else(|| id.chars().take(8).collect());
        if folder {
            self.ws.forget_project(id);
            self.say(
                crate::tf!(
                    "\u{201c}{}\u{201d} removed from the list. The folder stays as it is.",
                    name
                ),
                cx,
            );
        } else if self.ws.is_untouched(id) && self.ws.discard_workspace(id) {
            self.say(crate::tf!("\u{201c}{}\u{201d} removed.", name), cx);
        } else {
            match self.ws.backup_workspace(id) {
                Ok(to) => {
                    self.ws.forget_project(id);
                    self.say(
                        crate::tf!(
                            "\u{201c}{}\u{201d} removed. The working folder is in {}.",
                            name,
                            to.display()
                        ),
                        cx,
                    );
                }
                Err(e) => self.say(e, cx),
            }
        }
        self.projects = self.ws.list_projects();
        cx.notify();
    }

    /// A button of the open question.
    pub(super) fn answer_start_dialog(
        &mut self,
        code: u8,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let Some(d) = self.start_ui.dialog.take() else {
            return;
        };
        cx.notify();
        match d {
            StartDialog::FolderEntry { dir, .. } => match code {
                0 => {
                    let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
                        files: true,
                        directories: false,
                        multiple: false,
                        prompt: Some(
                            crate::i18n::tr("Choose the script that builds the model").into(),
                        ),
                    });
                    cx.spawn_in(window, async move |this, cx| {
                        if let Ok(Ok(Some(paths))) = rx.await {
                            if let Some(p) = paths.into_iter().next() {
                                let _ = this.update_in(cx, |this, window, cx| {
                                    match folders::entry_from_pick(&dir, &p) {
                                        Ok(entry) => {
                                            this.folder_plan(&dir, &entry, false, window, cx)
                                        }
                                        Err(e) => this.say(e, cx),
                                    }
                                });
                            }
                        }
                    })
                    .detach();
                }
                1 => self.folder_plan(&dir, "model.py", true, window, cx),
                _ => self.say(crate::i18n::tr("Cancelled. Nothing was changed."), cx),
            },
            StartDialog::FolderPlan { plan } => {
                if code == 0 {
                    self.folder_apply(plan, window, cx)
                } else {
                    self.say(crate::i18n::tr("Cancelled. Nothing was changed."), cx)
                }
            }
            StartDialog::Remove { id, folder, .. } => {
                if code == 0 {
                    self.do_remove(&id, folder, cx)
                }
            }
            StartDialog::CqReplace {
                made, plan, dest, ..
            } => {
                if code == 0 {
                    self.cq_apply(made, plan, dest, cx)
                } else {
                    self.say(crate::i18n::tr("Cancelled. Nothing was exported."), cx)
                }
            }
            StartDialog::Problems => {}
        }
    }

    // ---- Export as CadQuery ----

    /// "As CadQuery script ...": soma writes into a temp folder first, then the person says where it goes.
    pub(super) fn export_cadquery(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.menu = None;
        let Some(m) = &self.model else {
            return self.say(crate::i18n::tr("Open a model to export it."), cx);
        };
        if self.files.busy {
            return self.say(crate::i18n::tr("An export is still running."), cx);
        }
        let (dir, id) = (m.dir.clone(), m.id.clone());
        let name = soma_core::projects::safe_file_name(&m.name);
        self.files.busy = true;
        self.say(crate::i18n::tr("Exporting the CadQuery script ..."), cx);
        let start = self
            .ws
            .get_app_state(&id)
            .get("exportDir")
            .and_then(|v| v.as_str())
            .map(PathBuf::from)
            .filter(|p| p.is_dir())
            .or_else(|| std::env::var_os("HOME").map(PathBuf::from))
            .unwrap_or_default();
        cx.spawn_in(window, async move |this, cx| {
            let n = name.clone();
            let made =
                cx.background_executor()
                    .spawn(async move {
                        cqio::export_script(&soma_core::paths::python_exe(None), &dir, &n)
                    })
                    .await;
            let made = match made {
                Ok(m) => m,
                Err(e) => {
                    let _ = this.update(cx, |this, cx| {
                        this.files.busy = false;
                        this.say(crate::tf!("Export failed: {}", e), cx)
                    });
                    return;
                }
            };
            // a folder when the model has parts/, else one file: only now it is known what to ask for
            let rx = this.update(cx, |this, cx| {
                this.say(
                    crate::i18n::tr("Choose where to put the CadQuery script."),
                    cx,
                );
                if made.folder {
                    Err(cx.prompt_for_paths(gpui::PathPromptOptions {
                        files: false,
                        directories: true,
                        multiple: false,
                        prompt: Some(
                            crate::tf!("A folder \u{201c}{}\u{201d} is created in it", name).into(),
                        ),
                    }))
                } else {
                    Ok(cx.prompt_for_new_path(&start, Some(&format!("{name}.py"))))
                }
            });
            let target: Option<PathBuf> = match rx {
                Ok(Ok(r)) => r.await.ok().and_then(|r| r.ok()).flatten(),
                Ok(Err(r)) => r
                    .await
                    .ok()
                    .and_then(|r| r.ok())
                    .flatten()
                    .and_then(|v| v.into_iter().next()),
                Err(_) => None,
            };
            let _ = this.update(cx, |this, cx| {
                this.files.busy = false;
                match target {
                    Some(t) => this.cq_target(made, t, id, cx),
                    None => this.say(crate::i18n::tr("Cancelled. Nothing was exported."), cx),
                }
            });
        })
        .detach();
    }

    /// The person chose the target: copy, after asking about everything that exists already.
    pub(super) fn cq_target(
        &mut self,
        made: cqio::CqMade,
        target: PathBuf,
        id: String,
        cx: &mut Context<Self>,
    ) {
        let (plan, dest) = cqio::plan_export(&made, &target);
        let keep = if made.folder {
            target.clone()
        } else {
            dest.parent().map(Path::to_path_buf).unwrap_or_default()
        };
        let mut patch = serde_json::Map::new();
        patch.insert(
            "exportDir".into(),
            serde_json::json!(keep.to_string_lossy()),
        );
        self.ws.patch_app_state(&id, &patch);
        let names = cqio::existing(&made, &plan, &dest);
        if names.is_empty() {
            return self.cq_apply(made, plan, dest, cx);
        }
        // nothing is replaced unasked
        self.start_ui.dialog = Some(StartDialog::CqReplace {
            made,
            plan,
            dest,
            names,
        });
        cx.notify();
    }

    fn cq_apply(
        &mut self,
        made: cqio::CqMade,
        plan: Vec<(PathBuf, PathBuf)>,
        dest: PathBuf,
        cx: &mut Context<Self>,
    ) {
        match cqio::apply(&plan) {
            Err(e) => self.say(e, cx),
            Ok(()) => {
                let text = cqio::report(&dest, plan.len(), &made.warnings);
                self.start_ui.selftest_note = text.clone();
                self.say(text, cx);
            }
        }
    }

    // ---- the build ----

    /// A build that can be cancelled. The project environment comes first (E67), cancelling before that skips it.
    pub(super) fn build_run(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        if self.building {
            return;
        }
        let dir = m.dir.clone();
        // what this build sees of the sources: a change during the run is newer and builds again
        let seen_at_start = soma_core::build::newest_build_input(&dir);
        self.building = true;
        self.start_ui.cancelled = false;
        self.start_ui.stale = false;
        self.start_ui.build_menu = false;
        self.start_ui.cancel.store(false, Ordering::Relaxed);
        let cancel = self.start_ui.cancel.clone();
        let installing = self.start_ui.installing.clone();
        self.say(crate::i18n::tr("Building..."), cx);
        let minutes =
            soma_core::settings::read_settings(&self.ws.dirs).settings["build"]["timeLimit"]
                .as_u64()
                .unwrap_or(10);
        cx.spawn(async move |this, cx| {
            let started = std::time::Instant::now();
            let run_dir = dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    let warm = AppDirs::new(platform::user_data_dir()).warm();
                    installing.store(true, Ordering::Relaxed);
                    if !cancel.load(Ordering::Relaxed)
                        && !soma_core::packages::env_is_current(&run_dir, &python)
                    {
                        if let Some(e) = soma_core::packages::ensure_env(&run_dir, &python, &warm) {
                            eprintln!("[soma] {e}");
                        }
                    }
                    if !cancel.load(Ordering::Relaxed) {
                        if let Some(e) = soma_core::packages::install_missing(&run_dir) {
                            eprintln!("[soma] {e}");
                        }
                    }
                    installing.store(false, Ordering::Relaxed);
                    buildrun::run_cancellable(
                        &python,
                        &[
                            "-m",
                            "soma",
                            "build",
                            "--project",
                            &run_dir.to_string_lossy(),
                        ],
                        &run_dir,
                        std::time::Duration::from_secs(minutes * 60),
                        &cancel,
                    )
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.building = false;
                let secs = started.elapsed().as_secs_f32();
                this.watch_seen = seen_at_start;
                let log = format!("{}{}", r.run.out, r.run.err);
                this.start_ui.last_log = log
                    .chars()
                    .rev()
                    .take(4000)
                    .collect::<Vec<_>>()
                    .into_iter()
                    .rev()
                    .collect();
                if r.cancelled {
                    // not a failure: the last good version stays, and nothing builds again until the code changes
                    this.start_ui.cancelled = true;
                    this.say(crate::i18n::tr("Build cancelled."), cx);
                    return this.viewer_build_state(cx);
                }
                let ok = r.run.ok && soma_core::build::valid_build(&dir).is_some();
                this.build_failed = !ok;
                if ok {
                    this.last_build_secs = Some(secs);
                    this.start_ui.last_error = None;
                    // a preview or a file in the viewer stays until the person goes back (viewer_ext.rs)
                    if !this.viewer_shows_other() {
                        if let Some(v) = &this.viewer {
                            v.open_model(cx, &dir);
                        }
                    }
                    this.say(crate::tf!("Built in {} s", format!("{:.1}", secs)), cx);
                } else {
                    let why = r
                        .run
                        .err
                        .lines()
                        .rev()
                        .find(|l| !l.trim().is_empty())
                        .unwrap_or(crate::i18n::tr("no details"))
                        .to_string();
                    this.start_ui.last_error = Some(why.clone());
                    this.say(
                        crate::tf!("The build failed ({} s): {}", format!("{:.1}", secs), why),
                        cx,
                    );
                }
                this.viewer_build_state(cx);
            });
        })
        .detach();
    }

    /// "Cancel" in the pill: the build process is killed, the last good version stays.
    pub(super) fn build_cancel(&mut self, cx: &mut Context<Self>) {
        if self.building && !self.start_ui.installing.load(Ordering::Relaxed) {
            self.start_ui.cancel.store(true, Ordering::Relaxed);
            self.say(crate::i18n::tr("Cancelling the build ..."), cx);
        }
    }

    /// Switches auto build; switching it on while the code changed builds at once.
    pub(super) fn set_auto_build(&mut self, on: bool, cx: &mut Context<Self>) {
        self.auto_build = on;
        if on && self.start_ui.stale {
            self.build(cx);
        }
        cx.notify();
    }

    /// Once a second with auto build off: did the code change since the last build? Then the pill says so.
    pub(super) fn build_stale_tick(&mut self, cx: &mut Context<Self>) {
        if self.start_ui.ticks % 10 != 0 {
            return;
        }
        let stale = match &self.model {
            Some(m) if !self.auto_build && !self.building => {
                soma_core::build::build_is_stale(&m.dir)
            }
            _ => false,
        };
        if stale != self.start_ui.stale {
            self.start_ui.stale = stale;
            cx.notify();
        }
    }

    /// The pill: a dot for the state, what happened, and the number of parts. Cancel while building, Build now when the
    /// code changed with auto build off. A click on the label opens its menu.
    pub(super) fn build_pill(
        &mut self,
        fit: super::titlebar::Fit,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let installing = self.building && self.start_ui.installing.load(Ordering::Relaxed);
        let stale = self.start_ui.stale && !self.building;
        let (dot, label, detail) = if installing {
            (
                ACC,
                crate::i18n::tr("Installing packages ...").to_string(),
                String::new(),
            )
        } else if self.building {
            (
                ACC,
                crate::i18n::tr("Building ...").to_string(),
                String::new(),
            )
        } else if stale {
            (
                WARN,
                crate::i18n::tr("Code changed").to_string(),
                crate::i18n::tr("Auto build is off").to_string(),
            )
        } else if self.build_failed {
            let last = self
                .model
                .as_ref()
                .and_then(|m| soma_core::build::read_last_build(&m.dir));
            let place = last
                .as_ref()
                .map(|b| &b["error"])
                .and_then(|e| {
                    let f = e["file"].as_str()?;
                    Some(match e["line"].as_u64() {
                        Some(l) => crate::tf!("{}, line {}", f, l),
                        None => f.to_string(),
                    })
                })
                .unwrap_or_default();
            (ERR, crate::i18n::tr("Build failed").to_string(), place)
        } else if self.parts.is_empty() {
            (
                TX3,
                if self.start_ui.cancelled {
                    crate::i18n::tr("Cancelled")
                } else {
                    crate::i18n::tr("Not built")
                }
                .to_string(),
                String::new(),
            )
        } else {
            let mut d = crate::tf!(
                "{} part{}",
                self.parts.len(),
                crate::i18n::s(self.parts.len())
            );
            if let Some(s) = self.last_build_secs {
                d.push_str(&format!(" \u{b7} {s:.1} s"));
            }
            (OK, crate::i18n::tr("Built").to_string(), d)
        };
        let failed = self.build_failed && !self.building && !stale;
        let auto = self.auto_build;
        let open = self.start_ui.build_menu;
        div()
            .id("build-pill")
            .flex_none()
            .flex()
            .items_center()
            .h(px(30.))
            .rounded(px(15.))
            .border_1()
            .border_color(if failed { ca(ERR, 0.5) } else { c(LINE2) })
            .bg(if failed { ca(ERR, 0.08) } else { c(S2) })
            .child(
                div()
                    .id("build-main")
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .h(px(28.))
                    .px(px(12.))
                    .rounded(px(15.))
                    .cursor_pointer()
                    .when(open, |d| d.bg(c(S3)))
                    .hover(|d| d.bg(c(S3)))
                    .tooltip(super::start_ui::tip(crate::i18n::tr(
                        "Details of the last build",
                    )))
                    .child(if self.building {
                        div()
                            .text_color(c(ACC))
                            .child(icon("spin", 14.))
                            .into_any_element()
                    } else {
                        div()
                            .size(px(8.))
                            .rounded_full()
                            .bg(c(dot))
                            .into_any_element()
                    })
                    .child(
                        div()
                            .text_size(px(13.))
                            .font_weight(FontWeight::MEDIUM)
                            .child(label),
                    )
                    .when(fit.numbers && !detail.is_empty(), |d| {
                        d.child(div().text_size(px(13.)).text_color(c(TX2)).child(detail))
                    })
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.start_ui.build_menu = !this.start_ui.build_menu;
                        cx.notify();
                    })),
            )
            .when(self.building && !installing, |d| {
                d.child(div().w(px(1.)).h(px(16.)).bg(c(LINE2))).child(
                    div()
                        .id("build-cancel")
                        .flex()
                        .items_center()
                        .h(px(28.))
                        .px(px(12.))
                        .cursor_pointer()
                        .text_size(px(13.))
                        .text_color(c(TX2))
                        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                        .child(crate::i18n::tr("Cancel"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.build_cancel(cx))),
                )
            })
            .when(stale, |d| {
                d.child(div().w(px(1.)).h(px(16.)).bg(c(LINE2))).child(
                    div()
                        .id("build-now")
                        .flex()
                        .items_center()
                        .h(px(28.))
                        .px(px(12.))
                        .cursor_pointer()
                        .text_size(px(13.))
                        .font_weight(FontWeight::MEDIUM)
                        .text_color(c(ACC))
                        .hover(|d| d.bg(c(S3)))
                        .child(crate::i18n::tr("Build now"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| this.build(cx))),
                )
            })
            .when(fit.auto, |d| {
                d.child(div().w(px(1.)).h(px(16.)).bg(c(LINE2))).child(
                    div()
                        .id("build-auto")
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .h(px(28.))
                        .pl(px(10.))
                        .pr(px(12.))
                        .rounded_r(px(15.))
                        .cursor_pointer()
                        .text_size(px(13.))
                        .text_color(c(TX2))
                        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                        .tooltip(super::start_ui::tip(if auto {
                            crate::i18n::tr(
                                "Builds automatically when the code changes. Click to turn off.",
                            )
                        } else {
                            crate::i18n::tr("Auto build is off. Click to turn on.")
                        }))
                        .child(icon("refresh", 14.))
                        .when(fit.words, |d| {
                            d.child(if auto {
                                crate::i18n::tr("Auto on")
                            } else {
                                crate::i18n::tr("Auto off")
                            })
                        })
                        // without the words the colour says it
                        .when(!fit.words && auto, |d| {
                            d.text_color(c(crate::theme::ACC_TX))
                        })
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            let on = !this.auto_build;
                            this.set_auto_build(on, cx)
                        })),
                )
            })
            .into_any_element()
    }

    /// The pill's menu: when the last build ran, how it went, its warnings or its error, the auto switch, Build now.
    pub(super) fn build_menu_view(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let last = self
            .model
            .as_ref()
            .and_then(|m| soma_core::build::read_last_build(&m.dir));
        let warnings: Vec<String> = last
            .as_ref()
            .and_then(|b| b["warnings"].as_array())
            .map(|a| {
                a.iter()
                    .filter_map(|w| w.as_str().map(String::from))
                    .collect()
            })
            .unwrap_or_default();
        let error = last
            .as_ref()
            .filter(|b| b["status"] == "error")
            .and_then(|b| b["error"]["message"].as_str().map(String::from))
            .or_else(|| {
                self.start_ui
                    .last_error
                    .clone()
                    .filter(|_| self.build_failed)
            });
        let when = last
            .as_ref()
            .and_then(|b| b["started"].as_f64())
            .map(|s| start_ui::ago_text(s * 1000.0, now_ms_local()));
        let secs = self.last_build_secs.unwrap_or(0.0);
        let (title, sub) = if self.building {
            (crate::i18n::tr("Build running").to_string(), String::new())
        } else if self.build_failed {
            (
                crate::i18n::tr("Last build failed").to_string(),
                String::new(),
            )
        } else if let Some(w) = when.filter(|_| !self.parts.is_empty()) {
            (
                crate::tf!("Last built {}", w),
                crate::tf!(
                    "{} s \u{b7} {} part{} \u{b7} {}",
                    format!("{:.1}", secs),
                    self.parts.len(),
                    crate::i18n::s(self.parts.len()),
                    if warnings.is_empty() {
                        crate::i18n::tr("no warnings").to_string()
                    } else {
                        crate::tf!(
                            "{} warning{}",
                            warnings.len(),
                            crate::i18n::s(warnings.len())
                        )
                    }
                ),
            )
        } else if self.start_ui.cancelled {
            (
                crate::i18n::tr("Build cancelled").to_string(),
                crate::i18n::tr("The last good version stays.").to_string(),
            )
        } else {
            (crate::i18n::tr("Not built yet").to_string(), String::new())
        };
        let auto = self.auto_build;
        let mut panel = div()
            .w(px(320.))
            .p(px(8.))
            .flex()
            .flex_col()
            .gap(px(4.))
            .rounded(px(8.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S2))
            .shadow_lg()
            .text_size(px(13.))
            .occlude()
            .child(
                div()
                    .px(px(8.))
                    .pt(px(4.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .child(title),
            );
        if !sub.is_empty() {
            panel = panel.child(
                div()
                    .px(px(8.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(sub),
            );
        }
        if let Some(e) = error {
            let shown: String = e.chars().take(400).collect();
            panel = panel.child(
                div()
                    .mx(px(8.))
                    .p(px(8.))
                    .rounded(px(6.))
                    .bg(ca(ERR, 0.1))
                    .text_size(px(12.))
                    .text_color(c(ERR))
                    .child(shown),
            );
        }
        if !warnings.is_empty() {
            panel = panel.child(
                div()
                    .mx(px(8.))
                    .p(px(8.))
                    .rounded(px(6.))
                    .bg(ca(WARN, 0.1))
                    .max_h(px(160.))
                    .overflow_hidden()
                    .text_size(px(12.))
                    .text_color(c(WARN))
                    .child(warnings.join("\n")),
            );
        }
        panel = panel
            .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
            .child(
                div()
                    .id("bm-auto")
                    .h(px(30.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .rounded(px(5.))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .child(icon("refresh", 15.))
                    .child(div().flex_1().child(crate::i18n::tr("Build automatically")))
                    .child(
                        div()
                            .w(px(32.))
                            .h(px(18.))
                            .rounded_full()
                            .p(px(2.))
                            .flex()
                            .when(auto, |d| d.justify_end())
                            .bg(if auto { c(ACC) } else { c(LINE2) })
                            .child(div().size(px(14.)).rounded_full().bg(c(TX))),
                    )
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        let on = !this.auto_build;
                        this.set_auto_build(on, cx)
                    })),
            )
            .child(
                div()
                    .px(px(8.))
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr(
                        "Turn off for large models. Then the button or the agent builds.",
                    )),
            )
            .child(
                div()
                    .id("bm-build")
                    .h(px(30.))
                    .px(px(8.))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .rounded(px(5.))
                    .cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .child(icon("play", 15.))
                    .child(div().flex_1().child(crate::i18n::tr("Build now")))
                    .child(div().text_size(px(11.)).text_color(c(TX3)).child(
                        if cfg!(target_os = "macos") {
                            "\u{2318}B"
                        } else {
                            crate::i18n::tr("Ctrl B")
                        },
                    ))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.start_ui.build_menu = false;
                        this.build(cx);
                    })),
            );
        div()
            .id("build-menu")
            .absolute()
            .inset_0()
            .on_mouse_down(
                MouseButton::Left,
                cx.listener(|this, _, _, cx| {
                    this.start_ui.build_menu = false;
                    cx.notify();
                }),
            )
            .child(
                div()
                    .absolute()
                    .top(px(crate::theme::TOP_H - 4.))
                    .left_0()
                    .right_0()
                    .flex()
                    .justify_center()
                    .child(panel),
            )
            .into_any_element()
    }

    /// The badge next to the model's name: the problems the project check found, a click lists them.
    pub(super) fn problems_badge(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let n = self.start_ui.problems.len();
        if n == 0 {
            return None;
        }
        Some(
            div()
                .id("problems")
                .flex_none()
                .flex()
                .items_center()
                .gap(px(5.))
                .h(px(24.))
                .px(px(8.))
                .rounded(px(12.))
                .border_1()
                .border_color(ca(WARN, 0.5))
                .bg(ca(WARN, 0.1))
                .text_size(px(12.))
                .text_color(c(WARN))
                .cursor_pointer()
                .tooltip(super::start_ui::tip(self.start_ui.problems.join("\n")))
                .child(icon("alert", 14.))
                .child(crate::tf!("{} issue{}", n, crate::i18n::s(n)))
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.start_ui.dialog = Some(StartDialog::Problems);
                    cx.notify();
                }))
                .into_any_element(),
        )
    }

    /// The boot card: the logo and a spinner over the window until the first model has loaded (a model given at start).
    pub(super) fn boot_overlay(&self) -> Option<AnyElement> {
        if !self.start_ui.boot {
            return None;
        }
        Some(
            div()
                .id("boot")
                .absolute()
                .inset_0()
                .bg(c(BG))
                .flex()
                .flex_col()
                .items_center()
                .justify_center()
                .gap(px(18.))
                .occlude()
                .child(div().text_color(c(ACC)).child(icon("logo", 72.)))
                .child(
                    div()
                        .text_size(px(22.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .text_color(c(TX))
                        .child(crate::i18n::tr("LazyCAD")),
                )
                .child(div().text_color(c(ACC)).child(icon("spin", 22.)))
                .into_any_element(),
        )
    }

    /// Ten times a second: the boot card goes when the first model is loaded and built, or after 20 seconds at the latest.
    pub(super) fn boot_tick(&mut self, cx: &mut Context<Self>) {
        let ui = &mut self.start_ui;
        if ui.ticks == 1 && self.model.is_some() && self.selftest_log.is_none() {
            ui.boot = true;
            ui.boot_at = Some(std::time::Instant::now());
            cx.notify();
        }
        if !ui.boot {
            return;
        }
        let waited = ui.boot_at.map_or(0.0, |t| t.elapsed().as_secs_f32());
        let loaded = !self.parts.is_empty() && !self.building;
        if (waited > 0.5 && loaded) || self.build_failed || waited > 20.0 || self.model.is_none() {
            self.start_ui.boot = false;
            cx.notify();
        }
    }
}

fn now_ms_local() -> f64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0.0, |d| d.as_secs_f64() * 1000.0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_script_names_its_model() {
        assert_eq!(
            CreateKind::CadQuery(PathBuf::from("/x/bracket v2.py")).name(),
            "bracket v2"
        );
        assert_eq!(
            CreateKind::CadQuery(PathBuf::from("/x/ .py")).name(),
            "New model"
        );
        assert_eq!(CreateKind::Tutorial.name(), "Tutorial");
        assert_eq!(CreateKind::New.name(), "New model");
    }

    #[test]
    fn the_card_shows_the_script_file() {
        let (title, _, file) = CreateKind::CadQuery(PathBuf::from("/x/box.py")).card();
        assert_eq!(title, "Loading CadQuery script");
        assert_eq!(file, "box.py");
        assert_eq!(CreateKind::New.card().2, "");
    }
}
