//! What the viewer's own cards and tools ask of the app: exact measuring, "Show code" of the selection card, the build
//! error card, the preview of an older version and STEP or mesh files of the project in the viewer.
//!
//! The viewer (a webview, `viewer/src/extras.ts`) sends `{type: "ext", op, rid?, ...}` and gets answers as
//! `ViewerMessage::Reply`. `poll_viewer` only queues the requests (it holds a borrow of the viewer while it loops);
//! `viewer_ext_tick` handles them at the start of the next tick, with `&mut self`.
//!
//! The state that is not in `SomaApp` (what the viewer shows, a job counter) lives in one process-wide `STATE`: there is
//! one window with one open model, and it keeps this feature out of the big struct that other work edits.

use super::*;
use serde_json::{Value, json};
use soma_core::{build, measure, previews};
use std::path::Path;
use std::sync::Mutex;

/// What the viewer shows.
#[derive(Debug, Clone, PartialEq, Eq)]
enum Showing {
    /// The model itself (the newest build).
    Model,
    /// A preview of an older version of the history.
    Version(String),
    /// A STEP, FreeCAD or mesh file of the project: its path and its cache key.
    File { rel: String, key: String },
    /// The plate of the Make panel on the printer's bed (make_panel.rs), in this folder below the model's previews.
    Plate { rel: String },
}

struct ExtState {
    queue: Vec<Value>,
    showing: Showing,
    /// The model this state belongs to: another model resets it.
    model_id: Option<String>,
    /// Counts previews and file views that were started. A result only counts when it is still the newest request.
    job: u64,
    /// A version preview or a file conversion is running (the history strip offers Cancel, Esc does the same).
    loading: bool,
    /// Where the development self test is (SOMA_SELFTEST): 0 not started, then measure, file view, cards, done.
    selftest: u8,
}

static STATE: Mutex<ExtState> = Mutex::new(ExtState {
    queue: Vec::new(),
    showing: Showing::Model,
    model_id: None,
    job: 0,
    loading: false,
    selftest: 0,
});

fn state() -> std::sync::MutexGuard<'static, ExtState> {
    STATE.lock().unwrap_or_else(|e| e.into_inner())
}

/// The hash of the version the viewer previews right now, if any (the history strip highlights its dot).
pub(super) fn showing_version() -> Option<String> {
    match &state().showing {
        Showing::Version(h) => Some(h.clone()),
        _ => None,
    }
}

/// Whether a preview or file conversion is still running.
pub(super) fn loading() -> bool {
    state().loading
}

/// Called from `poll_viewer` for every `ViewerEvent::Ext`.
pub(super) fn queue(msg: Value) {
    state().queue.push(msg);
}

/// The error card's content from `.soma/build.json`: the failed build's message, where it happened, the traceback.
/// `None` when the last build worked (or there was none).
pub(super) fn build_error_json(dir: &Path) -> Option<Value> {
    let last = build::read_last_build(dir)?;
    if last["status"] != "error" {
        return None;
    }
    let e = &last["error"];
    Some(json!({
        "kind": e["kind"].as_str().unwrap_or(crate::i18n::tr("Error")),
        "message": e["message"].as_str().unwrap_or(crate::i18n::tr("The build failed.")),
        "file": e["file"].as_str(),
        "line": e["line"].as_i64(),
        "traceback": e["traceback"].as_str().unwrap_or(""),
        "at": last["finished"].as_f64().map(|s| (s * 1000.0) as i64),
    }))
}

/// "Preview of version 3 of 7": the banner's title and sub line.
pub(super) fn version_banner(versions: &[soma_core::git::Commit], hash: &str) -> Option<Value> {
    let i = versions.iter().position(|c| c.hash == hash)?;
    let c = &versions[i];
    let who = if c.by_app {
        "LazyCAD"
    } else {
        c.author.as_str()
    };
    // the date as the history gives it (ISO 8601): day and minute are enough
    let when = c.date.replace('T', " ");
    let when = when.get(..16).unwrap_or(&when);
    Some(json!({
        "title": crate::tf!("Preview \u{b7} version {} of {}", i + 1, versions.len() + 1),
        "sub": format!("{} \u{b7} {who} \u{b7} {when}", c.subject),
        "restorable": true,
    }))
}

/// The banner of a file in the viewer.
fn file_banner(rel: &str, parts: usize, mesh: bool, fcstd: bool) -> Value {
    let kind = if mesh {
        crate::tf!(
            "{} file",
            rel.rsplit('.').next().unwrap_or("").to_ascii_uppercase()
        )
    } else if fcstd {
        crate::i18n::tr("FreeCAD file").to_string()
    } else {
        crate::i18n::tr("STEP file").to_string()
    };
    let plural = crate::i18n::s(parts);
    let sub = if mesh {
        crate::tf!(
            "{} \u{b7} {} part{} \u{b7} mesh only, cannot be measured",
            kind,
            parts,
            plural
        )
    } else if fcstd {
        crate::tf!(
            "FreeCAD file \u{b7} {} part{} \u{b7} visible objects as geometry, without history and links to code",
            parts,
            plural
        )
    } else {
        crate::tf!(
            "STEP file \u{b7} {} part{} \u{b7} shown in basic mode, without links to code",
            parts,
            plural
        )
    };
    json!({
        "title": crate::tf!("Viewing {}", rel),
        "sub": sub,
        "hint": if mesh {
            crate::i18n::tr("Section and explode work as usual. Builds of your model wait until you go back.")
        } else {
            crate::i18n::tr("Measure, section and explode work as usual. Builds of your model wait until you go back.")
        },
    })
}

impl SomaApp {
    /// A preview or a file is in the viewer: builds must not replace it (the build finishing would otherwise reload the
    /// model under the banner).
    pub(super) fn viewer_shows_other(&self) -> bool {
        state().showing != Showing::Model
    }

    fn ext_previews_dir(&self) -> Option<PathBuf> {
        let m = self.model.as_ref()?;
        Some(previews::model_previews(&self.ws.dirs.previews(), &m.id))
    }

    pub(super) fn ext_send(&self, cx: &mut Context<Self>, msg: viewer::ViewerMessage) {
        if let Some(v) = &self.viewer {
            v.send(cx, &msg);
        }
    }

    fn ext_source(&self) -> (Value, String) {
        match state().showing.clone() {
            Showing::Model => ("live".into(), viewer::model_url(".soma/model.map.json")),
            Showing::Version(h) => (
                json!({"preview": h}),
                viewer::preview_url(&format!("{h}/model.map.json")),
            ),
            Showing::File { rel, key } => (
                json!({"file": rel, "key": key}),
                viewer::preview_url(&format!("files/{key}/model.map.json")),
            ),
            // no source to measure: the plate is a mesh, its map says so
            Showing::Plate { rel } => (
                json!({"file": "print.3mf", "key": rel}),
                viewer::preview_url(&format!("{rel}/print.map.json")),
            ),
        }
    }

    /// Everything the viewer's cards show that depends on the app: units, what is shown, the banner, the build error.
    fn ext_sync(&self, cx: &mut Context<Self>) {
        let s = soma_core::settings::read_settings(&self.ws.dirs).settings;
        let decimals = s["viewer"]["decimals"].as_u64().unwrap_or(2) as u32;
        let units = s["viewer"]["units"].as_str().unwrap_or("mm").to_string();
        self.ext_send(cx, viewer::ViewerMessage::Units { decimals, units });
        let (source, map_url) = self.ext_source();
        self.ext_send(cx, viewer::ViewerMessage::Source { source, map_url });
        self.ext_banners(cx);
        self.ext_build_error(cx);
        self.tools_sync(cx);
        self.ext_selftest_after_load(cx);
    }

    /// Development self test (`SOMA_SELFTEST`): after the model loaded, drag the section card by its header; then
    /// measure through the real service; then look at a STEP file of the project in the viewer and measure there;
    /// then read the cards and go back. Every step is logged by `poll_viewer` (it logs each event of the viewer).
    fn ext_selftest_after_load(&self, cx: &mut Context<Self>) {
        // the UI self tests (compact, history) drive the viewer themselves
        if self.selftest_log.is_none() || std::env::var_os("SOMA_SELFTEST_UI").is_some() {
            return;
        }
        // `SOMA_SELFTEST_PANELS=1`: leave the Section and Explode panels open for the screenshots (floating.rs)
        if std::env::var_os("SOMA_SELFTEST_PANELS").is_some() {
            self.ext_send(
                cx,
                viewer::ViewerMessage::Raw(
                    json!({"type": "section", "section": {"enabled": true, "axis": "z", "offset": 0.5, "flip": false}}),
                ),
            );
            self.ext_send(cx, viewer::ViewerMessage::Explode(0.5));
            return;
        }
        let (stage, showing) = {
            let st = state();
            (st.selftest, st.showing.clone())
        };
        let demo = viewer::ViewerMessage::Raw(json!({"type": "measure_demo"}));
        let cards = viewer::ViewerMessage::Raw(json!({"type": "cards_demo"}));
        match (stage, showing) {
            (0, Showing::Model) => {
                state().selftest = 1;
                self.ext_send(cx, cards);
            }
            (2, Showing::File { .. }) => {
                state().selftest = 3;
                self.ext_send(cx, demo);
            }
            _ => {}
        }
    }

    fn ext_selftest_op(&mut self, op: &str, cx: &mut Context<Self>) {
        let stage = state().selftest;
        match (op, stage) {
            ("cards_demo", 1) => {
                state().selftest = 2;
                self.ext_send(
                    cx,
                    viewer::ViewerMessage::Raw(json!({"type": "measure_demo"})),
                );
            }
            ("selftest_result", 2) => {
                state().selftest = 3;
                self.view_project_file("output/model.step", cx);
            }
            ("selftest_result", 4) => {
                state().selftest = 5;
                self.ext_send(
                    cx,
                    viewer::ViewerMessage::Raw(json!({"type": "extras_state"})),
                );
            }
            ("selftest_state", 5) => {
                state().selftest = 6;
                self.viewer_back_to_model(cx);
            }
            _ => {}
        }
    }

    fn ext_banners(&self, cx: &mut Context<Self>) {
        let showing = state().showing.clone();
        let (preview, file) = match (&showing, &self.model) {
            (Showing::Version(h), Some(m)) => (version_banner(&m.versions, h), None),
            (Showing::File { rel, .. }, Some(m)) => {
                let parts = measure::read_parts(
                    &self
                        .ext_previews_dir()
                        .map(|d| match &showing {
                            Showing::File { key, .. } => d.join("files").join(key),
                            _ => d,
                        })
                        .unwrap_or_default(),
                )
                .len();
                let _ = m;
                let mesh = previews::is_mesh_file(rel);
                (
                    None,
                    Some(file_banner(
                        rel,
                        parts,
                        mesh,
                        rel.to_ascii_lowercase().ends_with(".fcstd"),
                    )),
                )
            }
            (Showing::Plate { .. }, Some(_)) => (
                None,
                Some(json!({
                    "title": crate::i18n::tr("On the print bed"),
                    "sub": crate::i18n::tr("The parts as they would be printed. Your model is unchanged."),
                    "hint": crate::i18n::tr("Builds of your model wait until you go back."),
                })),
            ),
            _ => (None, None),
        };
        self.ext_send(
            cx,
            viewer::ViewerMessage::Banner {
                kind: "preview".into(),
                info: preview,
            },
        );
        self.ext_send(
            cx,
            viewer::ViewerMessage::Banner {
                kind: "file".into(),
                info: file,
            },
        );
    }

    fn ext_build_error(&self, cx: &mut Context<Self>) {
        let err = if self.viewer_shows_other() {
            None
        } else {
            self.model.as_ref().and_then(|m| build_error_json(&m.dir))
        };
        self.ext_send(cx, viewer::ViewerMessage::BuildError(err));
    }

    /// Called when a build ended: the error card follows the result.
    pub(super) fn viewer_build_state(&mut self, cx: &mut Context<Self>) {
        self.ext_build_error(cx);
    }

    /// Handles the queued requests of the viewer; also notices a change of the open model.
    pub(super) fn viewer_ext_tick(&mut self, cx: &mut Context<Self>) {
        let id = self.model.as_ref().map(|m| m.id.clone());
        let (queued, model_changed) = {
            let mut st = state();
            let changed = st.model_id != id;
            if changed {
                st.model_id = id;
                st.showing = Showing::Model;
                st.job += 1; // a conversion of the model before does not count
                st.loading = false;
            }
            (std::mem::take(&mut st.queue), changed)
        };
        if model_changed {
            if let Some(v) = &self.viewer {
                v.set_preview_root(self.ext_previews_dir());
            }
            self.ext_banners(cx);
        }
        for msg in queued {
            self.ext_op(&msg, cx);
        }
        self.render_tick(cx);
        self.tools_tick(cx);
    }

    fn ext_op(&mut self, msg: &Value, cx: &mut Context<Self>) {
        let rid = msg["rid"].as_u64();
        match msg["op"].as_str().unwrap_or("") {
            "sync" => self.ext_sync(cx),
            // what a tool's card shows, for its native panel (floating.rs)
            "panel_state" => {
                let id = msg["id"].as_str().unwrap_or("").to_string();
                self.floating_state(&id, msg["state"].clone(), cx);
            }
            // a shortcut pressed while the viewer's webview had the focus (shortcuts.rs)
            "key" => {
                let key = msg["key"].as_str().unwrap_or("").to_string();
                self.ext_with_window(cx, move |this, window, cx| {
                    this.key_from_viewer(&key, window, cx)
                });
            }
            "measure_start" | "measure_prepare" | "measure_query" => self.ext_measure(
                msg["op"].as_str().unwrap_or("").to_string(),
                msg,
                rid.unwrap_or(0),
                cx,
            ),
            "open_code" => {
                let file = msg["file"].as_str().unwrap_or("").to_string();
                let line = msg["line"].as_u64().unwrap_or(1);
                self.ext_with_window(cx, move |this, window, cx| {
                    this.ext_open_code(&file, line, window, cx)
                });
            }
            "stress_pick" => self.stress_picked(msg, cx),
            "stress_end" => self.stress_pick_ended(cx),
            "plan_end" => self.plan_look_ended(cx),
            "try_state" => self.try_state(msg, cx),
            "try_end" => self.try_ended(cx),
            "render_done" => self.render_done(msg),
            "capture_done" => self.capture_done(msg),
            "back_to_model" => self.viewer_back_to_model(cx),
            "restore" => {
                let showing = state().showing.clone();
                let Showing::Version(hash) = showing else {
                    return;
                };
                self.ext_with_window(cx, move |this, window, cx| {
                    this.viewer_back_to_model(cx);
                    this.restore_version(hash.clone(), window, cx)
                });
            }
            // the self test's steps: the measure result, the cards report, the cards state
            "selftest_result" | "selftest_state" | "cards_demo" => {
                self.ext_selftest_op(msg["op"].as_str().unwrap_or(""), cx)
            }
            "reload_model" => {
                if !self.viewer_shows_other() {
                    if let (Some(v), Some(m)) = (&self.viewer, &self.model) {
                        v.open_model(cx, &m.dir);
                    }
                }
            }
            other => {
                if !self.direct_op(msg, cx)
                    && !self.sketch_op(msg, cx)
                    && !self.tools_op(other, msg, cx)
                {
                    self.say(crate::tf!("Viewer: unknown request {}", other), cx)
                }
            }
        }
    }

    /// Runs `f` with the window (the editor and the restore need one; `poll_viewer` has none).
    pub(super) fn ext_with_window(
        &mut self,
        cx: &mut Context<Self>,
        f: impl FnOnce(&mut Self, &mut Window, &mut Context<Self>) + 'static,
    ) {
        let Some(handle) = cx.windows().first().copied() else {
            return;
        };
        let me = cx.entity();
        cx.defer(move |cx| {
            let _ = handle.update(cx, |_, window, cx| {
                me.update(cx, |this, cx| f(this, window, cx));
            });
        });
    }

    /// "Show code" of the selection card and the error card: the file in the editor at the line.
    fn ext_open_code(
        &mut self,
        file: &str,
        line: u64,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        self.open_file(file, window, cx);
        self.code_open = true;
        self.code_view = shell::CodeView::Code;
        let at = gpui_component::input::Position::new(line.saturating_sub(1) as u32, 0);
        self.editor
            .update(cx, |s, cx| s.set_cursor_position(at, window, cx));
    }

    // ---- Measuring ------------------------------------------------------------------------------------------------

    fn ext_measure(&mut self, op: String, msg: &Value, rid: u64, cx: &mut Context<Self>) {
        let Some(m) = &self.model else {
            return self.ext_reply(
                rid,
                json!({"ok": false, "error": crate::i18n::tr("No model is open.")}),
                cx,
            );
        };
        let dir = m.dir.clone();
        let previews_dir = previews::model_previews(&self.ws.dirs.previews(), &m.id);
        let python = soma_core::paths::python_exe(None);
        let msg = msg.clone();
        cx.spawn(async move |this, cx| {
            let response = cx
                .background_executor()
                .spawn(async move { run_measure(&op, &msg, &dir, &previews_dir, &python) })
                .await;
            let _ = this.update(cx, |this, cx| this.ext_reply(rid, response, cx));
        })
        .detach();
    }

    fn ext_reply(&mut self, rid: u64, response: Value, cx: &mut Context<Self>) {
        self.ext_send(cx, viewer::ViewerMessage::Reply { rid, response });
    }

    // ---- Preview of an older version ------------------------------------------------------------------------------

    /// A click on a dot of the history: look at that version (read only). The "Now" dot goes back to the model.
    pub(super) fn preview_version(&mut self, hash: String, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let (dir, id) = (m.dir.clone(), m.id.clone());
        let previews_dir = previews::model_previews(&self.ws.dirs.previews(), &id);
        let python = soma_core::paths::python_exe(None);
        let job = {
            let mut st = state();
            st.job += 1;
            st.loading = true;
            st.job
        };
        self.say(
            crate::i18n::tr(
                "Loading the preview ... a version is converted the first time you look at it.",
            ),
            cx,
        );
        let want = hash.clone();
        cx.spawn(async move |this, cx| {
            let pd = previews_dir.clone();
            let r = cx
                .background_executor()
                .spawn(async move {
                    let git = GitRepo::new(&dir);
                    previews::version_preview(&git, &want, &pd, &dir, &python, &|| {
                        state().job != job
                    })
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                if state().job != job {
                    return; // something newer was asked meanwhile
                }
                state().loading = false;
                match r {
                    Ok(_) => this.show_version(&hash, &previews_dir, cx),
                    Err(e) if e == "cancelled" => {}
                    Err(e) => this.say(e, cx),
                }
            });
        })
        .detach();
    }

    /// Stops waiting for a preview or conversion that is running: its result is dropped when it arrives (the job number
    /// moved on, and the conversion itself sees that through its `cancelled` callback and stops early). The viewer keeps
    /// showing what it showed before.
    pub(super) fn cancel_load(&mut self, cx: &mut Context<Self>) {
        {
            let mut st = state();
            if !st.loading {
                return;
            }
            st.job += 1;
            st.loading = false;
        }
        self.say(crate::i18n::tr("Cancelled. Nothing was changed."), cx);
    }

    fn show_version(&mut self, hash: &str, previews_dir: &Path, cx: &mut Context<Self>) {
        state().showing = Showing::Version(hash.to_string());
        if let Some(v) = &self.viewer {
            v.set_preview_root(Some(previews_dir.to_path_buf()));
        }
        let (source, map_url) = self.ext_source();
        self.ext_send(cx, viewer::ViewerMessage::Source { source, map_url });
        self.ext_send(
            cx,
            viewer::ViewerMessage::LoadPreview(format!("{hash}/model.glb")),
        );
        self.ext_banners(cx);
        self.ext_build_error(cx);
        self.say(
            crate::i18n::tr("Preview of an older version. Your current work stays unchanged."),
            cx,
        );
    }

    /// The plate of the Make panel in place of the model. `bed` is the viewer's message (`Plate::bed_message`).
    pub(super) fn show_plate(&mut self, rel: String, bed: Value, cx: &mut Context<Self>) {
        {
            let mut st = state();
            st.job += 1; // a preview that is still loading is no longer wanted
            st.loading = false;
            st.showing = Showing::Plate { rel };
        }
        if let Some(v) = &self.viewer {
            v.set_preview_root(self.ext_previews_dir());
        }
        let (source, map_url) = self.ext_source();
        self.ext_send(cx, viewer::ViewerMessage::Source { source, map_url });
        self.ext_send(cx, viewer::ViewerMessage::Raw(bed));
        self.ext_banners(cx);
        self.ext_build_error(cx);
    }

    /// Whether the viewer shows the plate right now.
    pub(super) fn plate_shown(&self) -> bool {
        matches!(state().showing, Showing::Plate { .. })
    }

    /// The previews folder of the open model (the plate lives there too).
    pub(super) fn make_previews_dir(&self) -> Option<PathBuf> {
        self.ext_previews_dir()
    }

    /// Back to the model: the newest build, no banner.
    pub(super) fn viewer_back_to_model(&mut self, cx: &mut Context<Self>) {
        let was = {
            let mut st = state();
            st.job += 1; // a conversion that is still running is no longer wanted
            st.loading = false;
            std::mem::replace(&mut st.showing, Showing::Model)
        };
        self.ext_banners(cx);
        let (source, map_url) = self.ext_source();
        self.ext_send(cx, viewer::ViewerMessage::Source { source, map_url });
        if was != Showing::Model {
            if let (Some(v), Some(m)) = (&self.viewer, &self.model) {
                v.open_model(cx, &m.dir);
            }
        }
        self.ext_build_error(cx);
    }

    // ---- STEP and mesh files of the project -----------------------------------------------------------------------

    /// A click on a STEP, FreeCAD or mesh file in the file tree: show it in the viewer (read only).
    pub(super) fn view_project_file(&mut self, rel: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let abs = match soma_core::paths::resolve_inside(&m.dir, rel) {
            Ok(p) => p,
            Err(_) => return self.say(crate::i18n::tr("The file is outside the project."), cx),
        };
        let (dir, id) = (m.dir.clone(), m.id.clone());
        let previews_dir = previews::model_previews(&self.ws.dirs.previews(), &id);
        let cache = previews::file_cache(&self.ws.dirs.previews(), &id);
        let python = soma_core::paths::python_exe(None);
        let job = {
            let mut st = state();
            st.job += 1;
            st.loading = true;
            st.job
        };
        let base = rel.rsplit('/').next().unwrap_or(rel).to_string();
        self.say(
            crate::tf!("Loading {} ... large files can take a while.", base),
            cx,
        );
        let rel = rel.to_string();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move {
                    previews::step_preview(&abs, &cache, &dir, &python, previews::STEP_VIEW_TIMEOUT)
                })
                .await;
            let _ = this.update(cx, |this, cx| {
                if state().job != job {
                    return;
                }
                state().loading = false;
                match r {
                    Ok(p) => {
                        state().showing = Showing::File {
                            rel: rel.clone(),
                            key: p.key.clone(),
                        };
                        if let Some(v) = &this.viewer {
                            v.set_preview_root(Some(previews_dir));
                        }
                        let (source, map_url) = this.ext_source();
                        this.ext_send(cx, viewer::ViewerMessage::Source { source, map_url });
                        this.ext_send(
                            cx,
                            viewer::ViewerMessage::LoadPreview(format!(
                                "files/{}/model.glb",
                                p.key
                            )),
                        );
                        this.ext_banners(cx);
                        this.ext_build_error(cx);
                        this.say(crate::tf!("Viewing {} (read only).", rel), cx);
                    }
                    Err(e) => this.say(crate::tf!("{} cannot be shown: {}", base, e), cx),
                }
            });
        })
        .detach();
    }
}

/// One measuring request, on a background thread. Never panics; errors are results the card shows.
fn run_measure(op: &str, msg: &Value, project: &Path, previews_dir: &Path, python: &Path) -> Value {
    let svc = measure::hub().service(project, python);
    if op == "measure_start" {
        return match svc.warm() {
            Ok(()) => json!({"ok": true}),
            Err(e) => json!({"ok": false, "error": e}),
        };
    }
    let Some(folder) = measure::measure_folder(project, previews_dir, &msg["source"]) else {
        return json!({"ok": false, "error": crate::i18n::tr("Unknown source for the measurement.")});
    };
    let m = if op == "measure_prepare" {
        match msg["build"].as_str() {
            Some(b) => svc.prepare(&folder, b),
            None => {
                return json!({"ok": false, "error": crate::i18n::tr("Invalid measurement request.")});
            }
        }
    } else {
        match measure::clean_request(&msg["req"]) {
            Ok(req) => svc.request(&folder, &req),
            Err(e) => return json!({"ok": false, "error": e}),
        }
    };
    measure::response_json(&m)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn commit(hash: &str, subject: &str, by_app: bool) -> soma_core::git::Commit {
        soma_core::git::Commit {
            hash: hash.into(),
            short: hash[..7].into(),
            author: "Nam".into(),
            date: "2026-12-03T10:15:42+01:00".into(),
            subject: subject.into(),
            by_app,
        }
    }

    #[test]
    fn the_banner_counts_from_the_oldest_and_includes_now() {
        let v = vec![
            commit("aaaaaaa1", "First", true),
            commit("bbbbbbb2", "Second", false),
        ];
        let b = version_banner(&v, "aaaaaaa1").unwrap();
        assert_eq!(b["title"], "Preview \u{b7} version 1 of 3");
        assert_eq!(b["sub"], "First \u{b7} LazyCAD \u{b7} 2026-12-03 10:15");
        assert!(version_banner(&v, "cccccc3").is_none());
        assert!(
            version_banner(&v, "bbbbbbb2").unwrap()["sub"]
                .as_str()
                .unwrap()
                .contains("Nam")
        );
    }

    #[test]
    fn file_banners_say_what_cannot_be_done() {
        assert!(
            file_banner("a.stl", 1, true, false)["sub"]
                .as_str()
                .unwrap()
                .contains("cannot be measured")
        );
        assert!(
            file_banner("a.step", 3, false, false)["sub"]
                .as_str()
                .unwrap()
                .contains("3 parts")
        );
        assert_eq!(
            file_banner("a.step", 1, false, false)["hint"],
            "Measure, section and explode work as usual. Builds of your model wait until you go back."
        );
        assert_eq!(
            file_banner("a.FCStd", 2, false, true)["sub"]
                .as_str()
                .unwrap()
                .split(" \u{b7} ")
                .next(),
            Some("FreeCAD file")
        );
    }

    #[test]
    fn the_error_card_reads_the_last_failed_build() {
        let d = tempfile::tempdir().unwrap();
        assert!(build_error_json(d.path()).is_none());
        std::fs::create_dir(d.path().join(".soma")).unwrap();
        std::fs::write(
            d.path().join(".soma/build.json"),
            r#"{"status":"error","finished":1700000000.5,"error":{"kind":"SyntaxError","message":"bad","file":"model.py","line":7,"traceback":"tb"}}"#,
        )
        .unwrap();
        let e = build_error_json(d.path()).unwrap();
        assert_eq!(
            (
                e["file"].as_str(),
                e["line"].as_i64(),
                e["message"].as_str()
            ),
            (Some("model.py"), Some(7), Some("bad"))
        );
        assert_eq!(e["at"], 1_700_000_000_500i64);
        std::fs::write(d.path().join(".soma/build.json"), r#"{"status":"ok"}"#).unwrap();
        assert!(build_error_json(d.path()).is_none());
    }

    #[test]
    fn measuring_refuses_unknown_sources_and_bad_requests_without_python() {
        let d = tempfile::tempdir().unwrap();
        let py = Path::new("/nonexistent/python");
        let r = run_measure(
            "measure_query",
            &json!({"source": "elsewhere", "req": {}}),
            d.path(),
            d.path(),
            py,
        );
        assert_eq!(r["error"], "Unknown source for the measurement.");
        let r = run_measure(
            "measure_query",
            &json!({"source": "live", "req": {"a": 1}}),
            d.path(),
            d.path(),
            py,
        );
        assert_eq!(r["error"], "Invalid measurement request.");
        let r = run_measure(
            "measure_prepare",
            &json!({"source": "live"}),
            d.path(),
            d.path(),
            py,
        );
        assert_eq!(r["error"], "Invalid measurement request.");
        // a python that cannot start is an answer, not a panic
        let r = run_measure("measure_start", &json!({}), d.path(), d.path(), py);
        assert_eq!(r["ok"], false);
        assert!(r["error"].as_str().unwrap().contains("measuring service"));
    }
}
