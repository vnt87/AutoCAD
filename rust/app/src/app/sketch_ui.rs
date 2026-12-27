//! Edit by hand (ROADMAP-2.0 Stage 7): the person draws on a face in the 3D view (`rust/viewer/src/sketch.ts`), `soma edits add` checks it
//! on the real shape, the build applies it. This module hands the drawing over and keeps the viewer's list of the edits up to date.

use super::*;
use serde_json::{Value, json};
use soma_core::edits;

#[derive(Default)]
pub struct SketchUi {
    dir: Option<PathBuf>,
    /// The list the viewer has. `None`: it has to be sent.
    sent: Option<Vec<Value>>,
    /// A drawing is being checked.
    adding: bool,
    /// The file could not be read: said once.
    problem: Option<String>,
    ticks: u32,
    selftest: u8,
}

impl SketchUi {
    /// The viewer started again or loaded a model.
    pub(super) fn loaded(&mut self) {
        self.sent = None;
    }
}

impl SomaApp {
    fn sketch_send(&self, cx: &mut Context<Self>, msg: Value) {
        self.ext_send(cx, viewer::ViewerMessage::Raw(msg));
    }

    /// Ten times a second (with the viewer's events).
    pub(super) fn sketch_tick(&mut self, cx: &mut Context<Self>) {
        self.sketch.ticks = self.sketch.ticks.wrapping_add(1);
        if self.sketch.ticks % 10 == 0 {
            self.sketch_sync(cx);
        }
        self.sketch_selftest(cx);
    }

    fn sketch_sync(&mut self, cx: &mut Context<Self>) {
        if self.viewer.as_ref().is_none_or(|v| v.is_native()) {
            return; // ADR-011: only in the three.js viewer
        }
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        if dir != self.sketch.dir {
            self.sketch.dir = dir.clone();
            self.sketch.sent = None;
            self.sketch.problem = None;
        }
        let Some(dir) = dir else { return };
        let items = match edits::list(&dir) {
            Ok(l) => {
                self.sketch.problem = None;
                l
            }
            Err(e) => {
                if self.sketch.problem.as_ref() != Some(&e) {
                    self.say(e.clone(), cx);
                    self.sketch.problem = Some(e);
                }
                vec![]
            }
        };
        if self.sketch.sent.as_ref() != Some(&items) {
            self.sketch_send(cx, json!({"type": "sketch", "op": "edits", "items": items}));
            self.sketch.sent = Some(items);
        }
    }

    /// Answers of the viewer. `false`: not one of this module.
    pub(super) fn sketch_op(&mut self, msg: &Value, cx: &mut Context<Self>) -> bool {
        let id = msg["id"].as_u64().unwrap_or(0);
        let dir = self.model.as_ref().map(|m| m.dir.clone());
        let done = match (msg["op"].as_str().unwrap_or(""), dir) {
            ("edit_add", Some(dir)) => {
                self.sketch_add(dir, msg["draft"].clone(), cx);
                Ok(())
            }
            ("edit_off", Some(dir)) => edits::set_off(&dir, id, msg["off"] == true),
            ("edit_remove", Some(dir)) => edits::remove(&dir, id),
            ("edit_add" | "edit_off" | "edit_remove", None) => Ok(()),
            _ => return false,
        };
        if let Err(e) = done {
            self.say(e, cx);
        }
        self.sketch_sync(cx); // the build starts by itself: the file belongs to the model
        true
    }

    fn sketch_add(&mut self, dir: PathBuf, draft: Value, cx: &mut Context<Self>) {
        if self.sketch.adding {
            return;
        }
        if self.viewer_shows_other() {
            let error = "This is not the model as it is now. Go back to it first";
            return self.sketch_send(cx, json!({"type": "sketch", "op": "done", "error": error}));
        }
        self.sketch.adding = true;
        let python = soma_core::paths::python_exe(None);
        let of = dir.clone();
        cx.spawn(async move |this, cx| {
            let r = cx
                .background_executor()
                .spawn(async move { edits::add(&python, &dir, &draft) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.sketch.adding = false;
                if this.model.as_ref().is_none_or(|m| m.dir != of) {
                    return; // another model was opened meanwhile
                }
                this.sketch_send(
                    cx,
                    json!({"type": "sketch", "op": "done", "error": r.err()}),
                );
                this.sketch_sync(cx);
                cx.notify();
            });
        })
        .detach();
    }

    // ---- development self test (SOMA_SELFTEST_UI=sketch) --------------------------------------------------------------

    /// Draws a circle and an outline with real pointer events, cuts them in, then tries something that cannot work.
    fn sketch_selftest(&mut self, cx: &mut Context<Self>) {
        let Some(log) = self.selftest_log.clone() else {
            return;
        };
        let step = self.sketch.selftest;
        if step > 6 || std::env::var("SOMA_SELFTEST_UI").as_deref() != Ok("sketch") {
            return;
        }
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        let note = |t: String| {
            use std::io::Write as _;
            if let Ok(mut f) = std::fs::OpenOptions::new()
                .create(true)
                .append(true)
                .open(&log)
            {
                let _ = writeln!(f, "sketch: {t}");
            }
        };
        if self.sketch.ticks % 15 != 0 || self.building || self.sketch.adding {
            return;
        }
        let hold = std::env::var_os("SOMA_SELFTEST_HOLD").is_some();
        let count = |this: &Self| this.sketch.sent.as_ref().map_or(0, Vec::len);
        match step {
            0 if !self.parts.is_empty() => {
                let from = std::env::var_os("SOMA_SELFTEST_MODEL").unwrap_or_default();
                note(format!(
                    "model {:?}",
                    std::fs::copy(from, dir.join("model.py"))
                ));
                self.sketch.selftest = 1;
            }
            1 if self.parts.first().is_some_and(|p| p.0 == "Box") => {
                self.sketch_send(
                    cx,
                    json!({"type": "sketch", "op": "draw", "part": "Box", "face": 5, "normal": [0, 0, 1], "what": "cut", "depth": 6, "apply": !hold,
                        "pulls": [{"tool": "circle", "from": [-10, 0], "to": [-5, 0]}, {"tool": "rect", "from": [8, -4], "to": [16, 4], "type": {"w": 9, "x": 14}}]}),
                );
                self.sketch.selftest = if hold { 9 } else { 2 };
            }
            2 if count(self) == 1 => {
                note(format!("after apply: {:?}", self.sketch.sent));
                self.sketch.selftest = 3;
            }
            3 => {
                let warnings = std::fs::read_to_string(dir.join(".soma/build.json"))
                    .ok()
                    .and_then(|t| serde_json::from_str::<Value>(&t).ok())
                    .map(|b| {
                        format!(
                            "{} edits {} warnings {}",
                            b["status"], b["edits"], b["warnings"]
                        )
                    });
                note(format!("built: {warnings:?}"));
                // far beside the part: refused, and nothing is written
                self.sketch_send(
                    cx,
                    json!({"type": "sketch", "op": "draw", "part": "Box", "face": 0, "normal": [-1, 0, 0], "what": "add", "depth": 3, "apply": true,
                        "pulls": [{"tool": "circle", "from": [0, 0], "to": [4, 0], "type": {"x": 500}}]}),
                );
                self.sketch.selftest = 4;
            }
            4 => {
                note(format!("after the refused one: {} edit(s)", count(self)));
                self.sketch_send(cx, json!({"type": "sketch", "op": "stop"}));
                self.sketch_send(cx, json!({"type": "sketch", "op": "start"}));
                self.sketch.selftest = 5;
            }
            5 => {
                self.sketch_op(&json!({"op": "edit_off", "id": 1, "off": true}), cx);
                note(format!("switched off: {:?}", self.sketch.sent));
                self.sketch.selftest = 7;
            }
            _ => {}
        }
    }
}
