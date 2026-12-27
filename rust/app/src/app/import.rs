//! Import and export of files (`projects.ts` export flow, `main.ts` import flow, `files.ts` `importInputs`), plus the state
//! of the file-related panels of this child module (`FilesUi`). Child module of `app`, so it can use `SomaApp`'s fields.
//!
//! Import: files and folders are copied to `inputs/` (nothing is overwritten: `name (2).ext`); `.soma` files and model
//! folders can instead become components, and the person is asked for each one. Export: `soma export` writes into a temp
//! folder, the app copies from there, and an existing file is only replaced after asking.

use super::{SomaApp, components_panel, drawings_view, shell, skills_panel};
use crate::icons::icon;
use crate::theme::{ACC, ACC_TX, ERR, LINE2, S3, TX, TX2, TX3, acc_line, acc_tint, c};
use gpui::{
    ClickEvent, Context, Div, FontWeight, InteractiveElement as _, ParentElement, Stateful,
    StatefulInteractiveElement as _, Styled, Window, div, prelude::*, px,
};
use gpui_component::{
    Sizable as _,
    button::{Button, ButtonVariants as _},
};
use soma_core::components;
use soma_core::export::{self, EXPORT_GROUPS, Made, MeshOptions, Scope};
use soma_core::files::{ImportResult, import_inputs};
use std::path::{Path, PathBuf};

/// State of everything in this module family: the export menu, the question dialog, and the three panels.
#[derive(Default)]
pub struct FilesUi {
    pub mesh: MeshOptions,
    pub mesh_open: bool,
    /// One part to export instead of all parts (set from the parts shown in the menu).
    pub export_part: Option<String>,
    pub busy: bool,
    /// The shared page gets the source code of the model as well. Off again with every start of the app.
    pub share_source: bool,
    /// Progress of the development self test of this module (`selftest_files`).
    pub selftest: u8,
    pub dialog: Option<FilesDialog>,
    pub drawings: drawings_view::DrawingsUi,
    pub skills: skills_panel::SkillsUi,
    pub components: components_panel::ComponentsUi,
    pub tree: super::filetree_ops::TreeUi,
}

/// A question the person has to answer before something is replaced or inserted.
pub enum FilesDialog {
    /// Files of the export that exist already.
    ReplaceExport {
        made: Made,
        plan: Vec<(PathBuf, PathBuf)>,
        scope: Scope,
        label: String,
        target: PathBuf,
        names: Vec<String>,
        id: String,
    },
    /// A `.soma` file or model folder was imported: insert as a component, or put it in `inputs/` like any file?
    InsertModel {
        queue: Vec<PathBuf>,
        files: Vec<PathBuf>,
        errors: Vec<String>,
    },
}

/// How a name is shown in a sentence: only the file name.
fn base(p: &Path) -> String {
    p.file_name().map_or_else(
        || p.display().to_string(),
        |n| n.to_string_lossy().into_owned(),
    )
}

/// A small chip button (a format, a choice).
pub fn chip(id: impl Into<gpui::ElementId>, label: &str, on: bool) -> Stateful<Div> {
    div()
        .id(id)
        .h(px(26.))
        .px(px(10.))
        .flex()
        .items_center()
        .rounded(px(6.))
        .border_1()
        .border_color(if on { acc_line() } else { c(LINE2) })
        .when(on, |d| d.bg(acc_tint()).text_color(c(ACC_TX)))
        .cursor_pointer()
        .text_size(px(12.))
        .hover(|d| d.bg(c(S3)))
        .child(label.to_string())
}

/// A square icon button for headers.
pub fn tool_btn(id: impl Into<gpui::ElementId>, name: &str) -> Stateful<Div> {
    div()
        .id(id)
        .size(px(26.))
        .flex()
        .items_center()
        .justify_center()
        .rounded(px(6.))
        .cursor_pointer()
        .text_color(c(TX2))
        .hover(|d| d.bg(c(S3)).text_color(c(TX)))
        .child(icon(name, 15.))
}

/// The `Added to inputs/` text of Electron's `reportImport`, plus a hint for the file kinds the agent has a helper for.
pub fn import_report(r: &ImportResult) -> String {
    let mut lines: Vec<String> = Vec::new();
    if !r.files.is_empty() {
        let names: Vec<String> = r
            .files
            .iter()
            .map(|f| f.strip_prefix("inputs/").unwrap_or(f).to_string())
            .collect();
        lines.push(crate::tf!("Added to inputs/: {}.", names.join(", ")));
        let lower: Vec<String> = r.files.iter().map(|f| f.to_lowercase()).collect();
        let any = |exts: &[&str]| lower.iter().any(|f| exts.iter().any(|e| f.ends_with(e)));
        if any(&[".step", ".stp"]) {
            lines.push(
                crate::i18n::tr("STEP: the agent can bring it in with import_step().").into(),
            );
        } else if any(&[".fcstd"]) {
            lines.push(
                crate::i18n::tr("FreeCAD file: the agent can bring it in with import_assembly().")
                    .into(),
            );
        } else if any(&[".stl", ".3mf", ".amf", ".obj"]) {
            lines.push(
                crate::i18n::tr("Mesh file: the agent can bring it in with import_mesh().").into(),
            );
        } else if any(&[".dxf", ".svg"]) {
            lines.push(
                crate::i18n::tr(
                    "Drawing: the agent can bring its outlines in with import_sketch().",
                )
                .into(),
            );
        } else {
            lines.push(crate::i18n::tr("The agent can now use them in the script.").into());
        }
    }
    // a folder full of links should not flood the status line
    let shown: Vec<&String> = r.errors.iter().take(8).collect();
    if !r.errors.is_empty() {
        let mut e = crate::tf!(
            "Not added: {}",
            shown
                .iter()
                .map(|s| s.as_str())
                .collect::<Vec<_>>()
                .join("; ")
        );
        if r.errors.len() > shown.len() {
            e.push_str(&crate::tf!(
                " ... and {} more",
                r.errors.len() - shown.len()
            ));
        }
        lines.push(e);
    }
    lines.join(" ")
}

/// Splits dropped paths into models (`.soma` files, model folders) and everything else.
pub fn split_models(paths: &[PathBuf]) -> (Vec<PathBuf>, Vec<PathBuf>) {
    let (mut models, mut files) = (Vec::new(), Vec::new());
    for p in paths {
        let is_soma = p.is_file()
            && p.extension()
                .is_some_and(|e| e.to_string_lossy().eq_ignore_ascii_case("soma"));
        if is_soma || components::is_model_folder(p) {
            models.push(p.clone());
        } else {
            files.push(p.clone());
        }
    }
    (models, files)
}

impl SomaApp {
    /// Development self test (`SOMA_SELFTEST` with `SOMA_SELFTEST_FILES=1`, called from the viewer poll): imports a file,
    /// draws a DXF in the Drawings view, exports STL, and logs what happened. Never runs otherwise.
    pub(super) fn selftest_files(&mut self, cx: &mut Context<Self>) {
        use std::io::Write as _;
        let (Some(log), true) = (
            self.selftest_log.clone(),
            std::env::var_os("SOMA_SELFTEST_FILES").is_some(),
        ) else {
            return;
        };
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let note = |t: &str| {
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "files: {t}");
            }
        };
        match self.files.selftest {
            0 => {
                if self.building || self.parts.is_empty() {
                    return;
                }
                self.files.selftest = 1;
                // import: a STEP stand-in and a mesh file
                let tmp = std::env::temp_dir().join(format!("soma-st-{}", std::process::id()));
                let _ = std::fs::create_dir_all(&tmp);
                let (a, b) = (tmp.join("part.step"), tmp.join("mesh.stl"));
                let _ = std::fs::write(&a, "ISO-10303-21;");
                let _ = std::fs::write(&b, "solid x");
                self.import_paths(vec![a, b], cx);
                note(&format!("import: {}", self.status));
                // a DXF drawn by ezdxf, and an index entry that points at it
                let python = soma_core::paths::python_exe(None);
                let dxf = dir.join("output/drawings/t.dxf");
                let _ = std::fs::create_dir_all(dir.join("output/drawings"));
                let _ = std::fs::create_dir_all(dir.join(".soma/drawings"));
                let script = "import ezdxf,sys\ndoc=ezdxf.new('R2010',setup=True)\nm=doc.modelspace()\nm.add_line((0,0),(100,0))\nm.add_circle((50,30),20)\nm.add_text('SOMA',height=5).set_placement((10,60))\ndoc.layers.add('Dims')\nm.add_line((0,-10),(100,-10),dxfattribs={'layer':'Dims'})\ndoc.saveas(sys.argv[1])\n";
                let ok = std::process::Command::new(&python)
                    .args(["-c", script])
                    .arg(&dxf)
                    .status()
                    .is_ok_and(|s| s.success());
                let _ = std::fs::write(dir.join("output/drawings/t.pdf"), "%PDF-1.4");
                let idx = serde_json::json!({"version": 2, "drawings": [{"id": "t", "name": "Test sheet", "pdf": "output/drawings/t.pdf", "dxf": "output/drawings/t.dxf", "width": 297, "height": 210, "size": "A4", "units": "mm", "scale": "1:1", "views": [], "dims": [], "warnings": []}], "errors": []});
                let _ = std::fs::write(dir.join(".soma/drawings/index.json"), idx.to_string());
                note(&format!("dxf written: {ok}"));
                self.refresh_lists();
                self.code_open = true;
                self.code_view = shell::CodeView::Drawings;
                cx.notify();
            }
            1 => {
                let ui = &self.files.drawings;
                if std::env::var_os("SOMA_SELFTEST_DEBUG").is_some() {
                    note(&format!(
                        "debug: sheets={} selected={:?} loading={} code_open={} view={:?}",
                        self.jobs.drawing_list.drawings.len(),
                        ui.selected,
                        ui.loading_flag(),
                        self.code_open,
                        self.code_view
                    ));
                }
                let ui = &self.files.drawings;
                if let Some(Ok(d)) = ui.loaded_ref() {
                    note(&format!(
                        "drawing loaded: {} batches, {} layers, bbox {:?}",
                        d.batches.len(),
                        d.layers.len(),
                        d.bbox
                    ));
                    self.files.selftest = 2;
                    // export: STL of all parts into a temp folder, through the same path as the menu
                    let out =
                        std::env::temp_dir().join(format!("soma-st-out-{}", std::process::id()));
                    let _ = std::fs::create_dir_all(&out);
                    let id = self
                        .model
                        .as_ref()
                        .map(|m| m.id.clone())
                        .unwrap_or_default();
                    self.run_export_to(id, "stl", "STL", Scope::All, out, cx);
                } else if let Some(Err(e)) = ui.loaded_ref() {
                    note(&format!("drawing failed: {e}"));
                    self.files.selftest = 3;
                }
            }
            2 => {
                if !self.files.busy && self.status.contains("exported") {
                    note(&format!(
                        "drawing painted: {} paths, view {:?}, code_open {}",
                        super::drawings_view::PAINTED_PATHS
                            .load(std::sync::atomic::Ordering::Relaxed),
                        self.code_view,
                        self.code_open
                    ));
                    note(&format!("export: {}", self.status));
                    self.files.selftest = 3;
                } else if !self.files.busy && self.status.contains("failed") {
                    note(&format!("export: {}", self.status));
                    self.files.selftest = 3;
                }
            }
            _ => {}
        }
    }

    // ---- import ----

    /// The Import button: the same road as dropping files, with a file dialog.
    pub(super) fn import_clicked(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        if self.model.is_none() {
            return self.say(
                crate::i18n::tr("Open a model first, then import files into it."),
                cx,
            );
        }
        let rx = cx.prompt_for_paths(gpui::PathPromptOptions {
            files: true,
            directories: true,
            multiple: true,
            prompt: Some(crate::i18n::tr("Import").into()),
        });
        cx.spawn_in(window, async move |this, cx| {
            if let Ok(Ok(Some(paths))) = rx.await {
                let _ = this.update(cx, |this, cx| this.import_paths(paths, cx));
            }
        })
        .detach();
    }

    /// Copies `paths` into the open model. Models are asked about first.
    pub(super) fn import_paths(&mut self, paths: Vec<PathBuf>, cx: &mut Context<Self>) {
        if self.model.is_none() || paths.is_empty() {
            return;
        }
        let (models, files) = split_models(&paths);
        if models.is_empty() {
            return self.import_files(files, Vec::new(), cx);
        }
        self.files.dialog = Some(FilesDialog::InsertModel {
            queue: models,
            files,
            errors: Vec::new(),
        });
        self.menu = Some(shell::TopMenu::Files);
        cx.notify();
    }

    /// The copy to `inputs/`, then the message. `.FCStd` files get a summary of their visible parts (`soma fcstd info`).
    fn import_files(&mut self, files: Vec<PathBuf>, errors: Vec<String>, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let mut res = if files.is_empty() {
            ImportResult::default()
        } else {
            import_inputs(&dir, &files)
        };
        res.errors.extend(errors);
        if let Some(m) = &mut self.model {
            m.tree = soma_core::files::list_files(&m.dir);
        }
        self.side = Some(shell::Side::Files);
        let text = import_report(&res);
        self.say(
            if text.is_empty() {
                crate::i18n::tr("Nothing was added.").into()
            } else {
                text
            },
            cx,
        );
        let fc: Vec<String> = res
            .files
            .iter()
            .filter(|f| f.to_lowercase().ends_with(".fcstd"))
            .cloned()
            .collect();
        if fc.is_empty() {
            return;
        }
        cx.spawn(async move |this, cx| {
            let d = dir.clone();
            let lines: Vec<String> = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    fc.iter()
                        .flat_map(|f| {
                            let p = d.join(f).to_string_lossy().into_owned();
                            let r = soma_core::build::run_soma(
                                &python,
                                &["fcstd", "info", &p],
                                &d,
                                std::time::Duration::from_secs(120),
                            );
                            let text = if r.ok { r.out } else { r.err };
                            text.lines()
                                .map(|l| l.trim().to_string())
                                .filter(|l| !l.is_empty())
                                .take(6)
                                .collect::<Vec<_>>()
                        })
                        .collect()
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                if !lines.is_empty() {
                    let first = this.status.to_string();
                    this.say(format!("{first} {}", lines.join(" | ")), cx);
                }
            });
        })
        .detach();
    }

    /// Answer of the "insert as component?" question: 0 linked, 1 copy, 2 inputs/, 9 cancel.
    fn answer_insert_model(&mut self, code: u8, cx: &mut Context<Self>) {
        let Some(FilesDialog::InsertModel {
            mut queue,
            mut files,
            errors,
        }) = self.files.dialog.take()
        else {
            return;
        };
        if code == 9 {
            self.menu = None;
            return self.say(crate::i18n::tr("Cancelled. Nothing was imported."), cx);
        }
        let model = queue.remove(0);
        match code {
            2 => files.push(model),
            copy => {
                // `insert_component` says what it did itself; a name clash goes through the shell's question bar
                self.insert_component(model, copy == 1, None, cx);
            }
        }
        if queue.is_empty() {
            self.menu = None;
            if !files.is_empty() || !errors.is_empty() {
                self.import_files(files, errors, cx);
            }
        } else {
            self.files.dialog = Some(FilesDialog::InsertModel {
                queue,
                files,
                errors,
            });
        }
        cx.notify();
    }

    // ---- export ----

    /// One format of the Export menu: asks where to put it, runs `soma export` into a temp folder, copies from there.
    pub(super) fn export_format(
        &mut self,
        format: &'static str,
        label: &'static str,
        scope: Scope,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        self.menu = None;
        let Some(m) = &self.model else {
            return self.say(crate::i18n::tr("Open a model to export it."), cx);
        };
        if self.files.busy {
            return self.say(crate::i18n::tr("An export is still running."), cx);
        }
        let (id, name) = (m.id.clone(), soma_core::projects::safe_file_name(&m.name));
        let last = self
            .ws
            .get_app_state(&id)
            .get("exportDir")
            .and_then(|v| v.as_str())
            .map(PathBuf::from)
            .filter(|p| p.is_dir());
        let start = last
            .or_else(|| std::env::var_os("HOME").map(PathBuf::from))
            .unwrap_or_default();
        let single = scope != Scope::All;
        let file = match &scope {
            Scope::Part(p) => format!("{}.{format}", soma_core::projects::safe_file_name(p)),
            _ => format!("{name}.{format}"),
        };
        let new_rx = single.then(|| cx.prompt_for_new_path(&start, Some(&file)));
        let dir_rx = (!single).then(|| {
            cx.prompt_for_paths(gpui::PathPromptOptions {
                files: false,
                directories: true,
                multiple: false,
                prompt: Some(crate::i18n::tr("Export here").into()),
            })
        });
        cx.spawn_in(window, async move |this, cx| {
            let target: Option<PathBuf> = if let Some(rx) = new_rx {
                rx.await.ok().and_then(|r| r.ok()).flatten()
            } else if let Some(rx) = dir_rx {
                rx.await
                    .ok()
                    .and_then(|r| r.ok())
                    .flatten()
                    .and_then(|v| v.into_iter().next())
            } else {
                None
            };
            if let Some(target) = target {
                let _ = this.update(cx, |this, cx| {
                    this.run_export_to(id, format, label, scope, target, cx)
                });
            }
        })
        .detach();
    }

    fn run_export_to(
        &mut self,
        id: String,
        format: &'static str,
        label: &'static str,
        scope: Scope,
        target: PathBuf,
        cx: &mut Context<Self>,
    ) {
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let mesh = self.files.mesh.clone();
        self.files.busy = true;
        self.say(crate::tf!("Exporting {} ...", label), cx);
        let sc = scope.clone();
        cx.spawn(async move |this, cx| {
            let made = cx
                .background_executor()
                .spawn(async move {
                    let python = soma_core::paths::python_exe(None);
                    export::run_export(&python, &dir, format, &sc, &mesh)
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.files.busy = false;
                match made {
                    Err(e) => this.say(crate::tf!("Export failed: {}", e), cx),
                    Ok(made) => this.finish_export(made, id, label, scope, target, cx),
                }
            });
        })
        .detach();
    }

    fn finish_export(
        &mut self,
        made: Made,
        id: String,
        label: &str,
        scope: Scope,
        target: PathBuf,
        cx: &mut Context<Self>,
    ) {
        let format = made
            .files
            .iter()
            .filter_map(|f| f.extension())
            .next()
            .map(|e| e.to_string_lossy().to_lowercase())
            .unwrap_or_default();
        let plan = export::plan_copy(&made.files, &format, &scope, &target);
        let names = export::existing(&plan, &scope);
        if names.is_empty() {
            return self.apply_export(made, plan, scope, label.to_string(), target, id, cx);
        }
        // nothing is replaced unasked
        self.files.dialog = Some(FilesDialog::ReplaceExport {
            made,
            plan,
            scope,
            label: label.to_string(),
            target,
            names,
            id,
        });
        self.menu = Some(shell::TopMenu::Files);
        cx.notify();
    }

    #[allow(clippy::too_many_arguments)]
    fn apply_export(
        &mut self,
        made: Made,
        plan: Vec<(PathBuf, PathBuf)>,
        scope: Scope,
        label: String,
        target: PathBuf,
        id: String,
        cx: &mut Context<Self>,
    ) {
        match export::apply_plan(&plan) {
            Err(e) => self.say(e, cx),
            Ok(()) => {
                let keep = if scope == Scope::All {
                    target.clone()
                } else {
                    plan.first()
                        .and_then(|(_, d)| d.parent().map(Path::to_path_buf))
                        .unwrap_or_default()
                };
                let mut patch = serde_json::Map::new();
                patch.insert(
                    "exportDir".into(),
                    serde_json::json!(keep.to_string_lossy()),
                );
                self.ws.patch_app_state(&id, &patch);
                // soma's notes (an open mesh, with the faces) are part of the report: report instead of repair (E28)
                self.say(
                    export::report(&scope, &label, &plan, &target, &made.warnings)
                        .replace('\n', " "),
                    cx,
                );
            }
        }
    }

    fn answer_replace_export(&mut self, replace: bool, cx: &mut Context<Self>) {
        let Some(FilesDialog::ReplaceExport {
            made,
            plan,
            scope,
            label,
            target,
            id,
            ..
        }) = self.files.dialog.take()
        else {
            return;
        };
        self.menu = None;
        if !replace {
            return self.say(crate::i18n::tr("Cancelled. Nothing was exported."), cx);
        }
        self.apply_export(made, plan, scope, label, target, id, cx);
    }

    // ---- the Export menu and the dialog (drawn by `shell::menu_overlay`) ----

    /// Contents of the Export menu: scope, mesh settings, the formats by group, the whole-model entries.
    pub(super) fn export_menu(&mut self, panel: Div, cx: &mut Context<Self>) -> Div {
        let head = |t: &str| {
            div()
                .px(px(12.))
                .pt(px(8.))
                .pb(px(2.))
                .text_size(px(10.))
                .font_weight(FontWeight::SEMIBOLD)
                .text_color(c(TX3))
                .child(t.to_string())
        };
        let note = |t: &str| {
            div()
                .px(px(12.))
                .py(px(4.))
                .text_size(px(11.))
                .text_color(c(TX3))
                .child(t.to_string())
        };
        let entry = |id: &'static str, title: &str, sub: &str| {
            div()
                .id(id)
                .px(px(12.))
                .py(px(6.))
                .rounded(px(5.))
                .cursor_pointer()
                .hover(|d| d.bg(c(S3)))
                .child(div().child(title.to_string()))
                .child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(sub.to_string()),
                )
        };
        let mut p = panel;
        // scope: all parts, or one of the parts of the model
        let part = self.files.export_part.clone();
        let mut scope_row = div()
            .px(px(12.))
            .py(px(4.))
            .flex()
            .flex_wrap()
            .gap(px(6.))
            .child(
                chip("exp-all", crate::i18n::tr("All parts"), part.is_none()).on_click(
                    cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.files.export_part = None;
                        cx.notify();
                    }),
                ),
            );
        for (i, (name, _)) in self.parts.iter().enumerate().take(10) {
            let n = name.clone();
            scope_row = scope_row.child(
                chip(
                    ("exp-part", i),
                    name,
                    part.as_deref() == Some(name.as_str()),
                )
                .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    this.files.export_part = Some(n.clone());
                    cx.notify();
                })),
            );
        }
        p = p.child(head(crate::i18n::tr("SCOPE"))).child(scope_row);
        // mesh settings (issue #8): collapsed, the summary shows what differs from the normal case
        let open = self.files.mesh_open;
        p = p.child(
            div()
                .id("exp-mesh-toggle")
                .mx(px(6.))
                .px(px(6.))
                .h(px(28.))
                .flex()
                .items_center()
                .gap(px(6.))
                .rounded(px(5.))
                .cursor_pointer()
                .hover(|d| d.bg(c(S3)))
                .child(icon(if open { "down" } else { "right" }, 13.))
                .child(crate::i18n::tr("Mesh settings"))
                .child(div().flex_1())
                .child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(self.files.mesh.summary()),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                    this.files.mesh_open = !this.files.mesh_open;
                    cx.notify();
                })),
        );
        if open {
            let mesh = self.files.mesh.clone();
            let rows: [(&'static str, &str, &[(&str, &str)], String); 3] = [
                (
                    "units",
                    crate::i18n::tr("Units"),
                    &[("", crate::i18n::tr("Auto")), ("mm", "mm"), ("m", "m")],
                    mesh.units.clone().unwrap_or_default(),
                ),
                (
                    "up",
                    crate::i18n::tr("Up"),
                    &[("", crate::i18n::tr("Auto")), ("z", "Z"), ("y", "Y")],
                    mesh.up.clone().unwrap_or_default(),
                ),
                (
                    "detail",
                    crate::i18n::tr("Detail"),
                    &[
                        ("coarse", crate::i18n::tr("Coarse")),
                        ("normal", crate::i18n::tr("Normal")),
                        ("fine", crate::i18n::tr("Fine")),
                    ],
                    mesh.detail.clone().unwrap_or_else(|| "normal".into()),
                ),
            ];
            for (ri, (key, title, opts, cur)) in rows.into_iter().enumerate() {
                let mut row = div()
                    .px(px(12.))
                    .py(px(2.))
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .child(
                        div()
                            .w(px(48.))
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(title.to_string()),
                    );
                for (oi, (v, l)) in opts.iter().enumerate() {
                    let v = v.to_string();
                    row = row.child(chip(("exp-opt", ri * 10 + oi), l, *v == cur).on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.files.mesh.set(key, &v);
                            cx.notify();
                        }),
                    ));
                }
                p = p.child(row);
            }
            p = p.child(note(
                crate::i18n::tr("For STL, 3MF, AMF, OBJ, GLB and GLTF. Auto: GLB and GLTF in meters with Y up, the others in millimeters with Z up."),
            ));
        }
        // the formats
        let scope = match &part {
            Some(n) => Scope::Part(n.clone()),
            None => Scope::All,
        };
        for (gi, (title, formats)) in EXPORT_GROUPS.iter().enumerate() {
            if formats.is_empty() {
                continue;
            }
            let mut row = div().px(px(12.)).py(px(3.)).flex().flex_wrap().gap(px(6.));
            for (fi, (fmt, label, _tip)) in formats.iter().enumerate() {
                let (fmt, label, sc) = (*fmt, *label, scope.clone());
                row = row.child(
                    chip(("exp-fmt", gi * 10 + fi), crate::i18n::tr(label), false).on_click(
                        cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.export_format(fmt, label, sc.clone(), window, cx)
                        }),
                    ),
                );
            }
            p = p.child(head(crate::i18n::tr(title))).child(row);
        }
        p = p
            .child(note(
                crate::i18n::tr("One part: choose the location. All parts: choose a folder, each part becomes its own file. Reference and purchased parts are not included in \u{201c}All parts\u{201d}."),
            ))
            .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
            .child(head(crate::i18n::tr("SHARE")))
            .child(
                entry(
                    "exp-share",
                    crate::i18n::tr("As a page to look at ..."),
                    crate::i18n::tr("One HTML file with the 3D model and the build plan. Opens in any browser, also offline, and cannot be edited."),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                    this.menu = None;
                    let Some(m) = &this.model else { return };
                    let what = soma_core::plan::Paper::Page {
                        title: m.name.clone(),
                        source: this.files.share_source,
                    };
                    this.plan_save(what, window, cx)
                })),
            )
            .child(
                div().px(px(12.)).py(px(3.)).flex().child(
                    chip(
                        "exp-share-source",
                        if self.files.share_source {
                            crate::i18n::tr("Source code: included")
                        } else {
                            crate::i18n::tr("Source code: not included")
                        },
                        self.files.share_source,
                    )
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        this.files.share_source = !this.files.share_source;
                        cx.notify();
                    })),
                ),
            )
            .child(div().h(px(1.)).my(px(4.)).bg(c(LINE2)))
            .child(head(crate::i18n::tr("WHOLE MODEL")))
            .child(
                entry(
                    "exp-asm",
                    crate::i18n::tr("As one STEP file ..."),
                    crate::i18n::tr("All parts in one file with groups, names and colors, for other CAD programs."),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                    this.export_format("step", "STEP", Scope::Assembly, window, cx)
                })),
            )
            .child(
                entry(
                    "exp-zip",
                    crate::i18n::tr("Everything as ZIP ..."),
                    crate::i18n::tr("Code, results and history in one ZIP file. The .soma file stays as it is."),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                    this.menu = None;
                    this.export_clicked(true, window, cx)
                })),
            )
            .child(
                entry(
                    "exp-cq",
                    crate::i18n::tr("As CadQuery script ..."),
                    crate::i18n::tr("A plain script that runs in CadQuery without LazyCAD, a folder when the model has parts."),
                )
                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                    this.export_cadquery(window, cx)
                })),
            );
        p
    }

    /// The question dialog of this module, drawn in the menu overlay (the viewer is hidden while it is open).
    pub(super) fn files_dialog(&mut self, panel: Div, cx: &mut Context<Self>) -> Div {
        let mut p = panel.w(px(420.)).p(px(14.)).gap(px(10.));
        let text = |t: String| div().text_size(px(13.)).text_color(c(TX)).child(t);
        match &self.files.dialog {
            Some(FilesDialog::ReplaceExport { names, .. }) => {
                let list = names
                    .iter()
                    .take(10)
                    .cloned()
                    .collect::<Vec<_>>()
                    .join(", ");
                let more = names.len().saturating_sub(10);
                p = p
                    .child(text(if names.len() == 1 {
                        crate::i18n::tr("This file already exists in the folder:").into()
                    } else {
                        crate::tf!("These {} files already exist in the folder:", names.len())
                    }))
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(if more > 0 {
                                crate::tf!("{} ... and {} more", list, more)
                            } else {
                                list
                            }),
                    )
                    .child(
                        div()
                            .flex()
                            .gap(px(8.))
                            .child(
                                Button::new("exp-replace")
                                    .small()
                                    .primary()
                                    .label(crate::i18n::tr("Replace"))
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.answer_replace_export(true, cx)
                                    })),
                            )
                            .child(
                                Button::new("exp-cancel")
                                    .small()
                                    .ghost()
                                    .label(crate::i18n::tr("Cancel"))
                                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.answer_replace_export(false, cx)
                                    })),
                            ),
                    );
            }
            Some(FilesDialog::InsertModel { queue, .. }) => {
                let name = queue.first().map(|q| base(q)).unwrap_or_default();
                let b = |id: &'static str, label: &str, code: u8, primary: bool| {
                    let btn = Button::new(id).small().label(label.to_string());
                    let btn = if primary { btn.primary() } else { btn.ghost() };
                    btn.on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.answer_insert_model(code, cx)
                    }))
                };
                p = p
                    .child(text(crate::tf!("\u{201c}{}\u{201d} is a LazyCAD model. Insert it as a component of this model, or add the file to inputs/?", name)))
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(TX3))
                            .child(crate::i18n::tr("Linked: follows the original. Copy: independent.")),
                    )
                    .child(
                        div()
                            .flex()
                            .flex_wrap()
                            .gap(px(8.))
                            .child(b("ins-linked", crate::i18n::tr("Insert linked"), 0, true))
                            .child(b("ins-copy", crate::i18n::tr("Insert copy"), 1, false))
                            .child(b("ins-inputs", crate::i18n::tr("Add to inputs/"), 2, false))
                            .child(b("ins-cancel", crate::i18n::tr("Cancel"), 9, false)),
                    );
            }
            None => {
                p = p.child(
                    div()
                        .text_color(c(ERR))
                        .child(crate::i18n::tr("Nothing to ask.")),
                );
            }
        }
        let _ = ACC;
        p
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn report_names_files_and_hints() {
        let r = ImportResult {
            files: vec!["inputs/a.step".into(), "inputs/b.stl".into()],
            errors: vec![],
        };
        let t = import_report(&r);
        assert!(t.starts_with("Added to inputs/: a.step, b.stl."));
        assert!(t.contains("import_step()"));
        let r = ImportResult {
            files: vec!["inputs/x.FCStd".into()],
            errors: vec!["l: link, not copied.".into()],
        };
        let t = import_report(&r);
        assert!(t.contains("import_assembly()"));
        assert!(t.contains("Not added: l: link, not copied."));
        assert_eq!(import_report(&ImportResult::default()), "");
    }

    #[test]
    fn many_errors_are_cut() {
        let r = ImportResult {
            files: vec![],
            errors: (0..12).map(|i| format!("e{i}")).collect(),
        };
        assert!(import_report(&r).ends_with("... and 4 more"));
    }

    #[test]
    fn soma_files_split_from_the_rest() {
        let d = tempfile::tempdir().unwrap();
        let m = d.path().join("A.soma");
        let s = d.path().join("a.step");
        std::fs::write(&m, "zip").unwrap();
        std::fs::write(&s, "x").unwrap();
        let (models, files) = split_models(&[m.clone(), s.clone()]);
        assert_eq!(models, vec![m]);
        assert_eq!(files, vec![s]);
    }
}
