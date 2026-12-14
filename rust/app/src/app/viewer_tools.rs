//! What the viewer's extra tools (`rust/viewer/src/tools2.ts`) ask of the app, and what the app tells them:
//!   - the structure tree's component marks: the list of components goes to the viewer after a load and whenever it
//!     changes; the tree's "Update" chip comes back as the `update_components` request (V06)
//!   - F3 opens and closes the tree (V05). The webview handles the key itself while it has focus; the `ToggleTree` action
//!     is for the moments GPUI has focus
//!   - "Export this part" of the selection card opens the Export menu scoped to that part (V12)
//!   - "Linked to selection": picking a part in the viewer shows its code (V14)
//!   - the message when WebGL is missing (V19)
//! The requests arrive through `viewer_ext::ext_op`, which asks `tools_op` before it reports an unknown request.

use super::*;
use crate::viewer::ViewerMessage;
use serde_json::{Value, json};
use soma_core::{components, measure};
use std::sync::Mutex;
use std::sync::atomic::{AtomicBool, Ordering};

gpui::actions!(soma_tools, [ToggleTree]);

/// Picking a part in the viewer jumps to its code (the Electron code panel's chain button, on by default).
pub(super) static CODE_LINK: AtomicBool = AtomicBool::new(true);

struct ToolsState {
    /// The components JSON the viewer has: a change is sent, the same is not sent again.
    sent: String,
    /// The last `video_state`, the last `tools_state` (self test) and the last hint of a drawing view.
    video: Option<Value>,
    tools: Option<Value>,
    webgl_error: Option<String>,
}

static STATE: Mutex<ToolsState> = Mutex::new(ToolsState {
    sent: String::new(),
    video: None,
    tools: None,
    webgl_error: None,
});

fn state() -> std::sync::MutexGuard<'static, ToolsState> {
    STATE.lock().unwrap_or_else(|e| e.into_inner())
}

/// The last `video_state` the viewer reported (the Animation panel's video rows read it).
pub(super) fn video_state() -> Option<Value> {
    state().video.clone()
}

/// The last `tools_state` the viewer reported (development self test).
#[allow(dead_code)]
pub(super) fn tools_state() -> Option<Value> {
    state().tools.clone()
}

/// What the viewer needs to mark components in the tree: the list as `soma component list` gives it.
pub fn components_message(list: &[Value]) -> Value {
    json!({"type": "components", "list": list})
}

/// Where a part is in the code, from the build's part facts: (file, line). A part the map does not know, or one
/// without a location (an imported file), has none.
pub fn code_target(parts: &[measure::PartFacts], name: &str) -> Option<(String, u64)> {
    let p = parts.iter().find(|p| p.name == name)?;
    let (file, line) = (p.file.clone()?, p.line?);
    (line > 0).then_some((file, line as u64))
}

impl SomaApp {
    /// F3 of the app (GPUI has focus): the viewer's tree opens or closes.
    pub(super) fn toggle_tree(&mut self, cx: &mut Context<Self>) {
        self.ext_send(cx, ViewerMessage::Raw(json!({"type": "tree_toggle"})));
    }

    /// The viewer loaded something: it has no components yet, send them again, and look at the components again (an
    /// original may have changed since the model was opened).
    pub(super) fn tools_sync(&self, cx: &mut Context<Self>) {
        state().sent.clear();
        let Some(m) = &self.model else { return };
        let dir = m.dir.clone();
        let python = soma_core::paths::python_exe(None);
        cx.spawn(async move |this, cx| {
            let (list, err) = cx
                .background_executor()
                .spawn(async move { components::list_or_error(&python, &dir) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.jobs.components = list;
                this.jobs.components_error = err;
                cx.notify();
            });
        })
        .detach();
    }

    /// Every poll: a changed list of components (an update, a new one) goes to the tree.
    pub(super) fn tools_tick(&mut self, cx: &mut Context<Self>) {
        if self.viewer.is_none() || self.model.is_none() {
            return;
        }
        let key = serde_json::to_string(&self.jobs.components).unwrap_or_default();
        {
            let mut st = state();
            if st.sent == key {
                return;
            }
            st.sent = key;
        }
        let msg = components_message(&self.jobs.components);
        self.ext_send(cx, ViewerMessage::Raw(msg));
    }

    /// A part was picked in the viewer: with the chain on, its code comes up (never while the person types in the
    /// editor, and only for the live model: a preview's parts are not in today's code).
    pub(super) fn tools_on_pick(&self, name: &str) {
        if !CODE_LINK.load(Ordering::Relaxed)
            || !self.code_open
            || self.code_view != shell::CodeView::Code
            || self.viewer_shows_other()
        {
            return;
        }
        let Some(m) = &self.model else { return };
        let parts = measure::read_parts(&m.dir.join(".soma"));
        let Some((file, line)) = code_target(&parts, name) else {
            return;
        };
        viewer_ext::queue(json!({"type": "ext", "op": "open_code", "file": file, "line": line}));
    }

    /// The chain button of the code column.
    pub(super) fn toggle_code_link(&mut self, cx: &mut Context<Self>) {
        let on = !CODE_LINK.load(Ordering::Relaxed);
        CODE_LINK.store(on, Ordering::Relaxed);
        self.say(
            if on {
                crate::i18n::tr("Linked to the selection: picking a part shows its code.")
            } else {
                crate::i18n::tr("Not linked: picking a part leaves the code alone.")
            },
            cx,
        );
    }

    /// Requests of the viewer's extra tools. False when the request is not one of theirs.
    pub(super) fn tools_op(&mut self, op: &str, msg: &Value, cx: &mut Context<Self>) -> bool {
        match op {
            "update_components" => {
                let name = msg["name"].as_str().map(String::from);
                self.update_components(name, cx);
            }
            "export_part" => {
                let Some(name) = msg["name"].as_str().map(String::from) else {
                    return true;
                };
                self.files.export_part = Some(name);
                self.menu = Some(shell::TopMenu::Export);
                cx.notify();
            }
            "drawing_hint" => {
                super::drawings_ext::set_hint(
                    msg["text"]
                        .as_str()
                        .filter(|t| !t.is_empty())
                        .map(String::from),
                );
                cx.notify();
            }
            "webgl_failed" => {
                let why = msg["message"]
                    .as_str()
                    .unwrap_or(crate::i18n::tr("no WebGL 2"))
                    .to_string();
                state().webgl_error = Some(why.clone());
                self.say(
                    crate::tf!(
                        "The 3D view is unavailable: this system gave no WebGL 2 context ({}).",
                        why
                    ),
                    cx,
                );
            }
            "video_state" => {
                state().video = Some(msg["state"].clone());
                cx.notify();
            }
            "tools_state" => {
                state().tools = Some(msg["state"].clone());
            }
            _ => return false,
        }
        true
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn part(name: &str, file: Option<&str>, line: Option<i64>) -> measure::PartFacts {
        measure::PartFacts {
            id: format!("0:{name}"),
            name: name.into(),
            bbox: None,
            volume: None,
            file: file.map(String::from),
            line,
        }
    }

    #[test]
    fn components_go_to_the_viewer_as_listed() {
        let list = vec![json!({"name": "bolt", "folder": "components/bolt", "state": "outdated"})];
        let m = components_message(&list);
        assert_eq!(m["type"], "components");
        assert_eq!(m["list"][0]["state"], "outdated");
    }

    #[test]
    fn a_picked_part_has_a_code_target_only_with_file_and_line() {
        let parts = vec![
            part("Lid", Some("model.py"), Some(12)),
            part("Imported", None, None),
            part("Zero", Some("model.py"), Some(0)),
        ];
        assert_eq!(code_target(&parts, "Lid"), Some(("model.py".into(), 12)));
        assert_eq!(code_target(&parts, "Imported"), None);
        assert_eq!(code_target(&parts, "Zero"), None);
        assert_eq!(code_target(&parts, "Missing"), None);
    }

    #[test]
    fn the_chain_is_on_until_the_person_turns_it_off() {
        // the Electron code panel starts linked (`linked = true`)
        assert!(CODE_LINK.load(Ordering::Relaxed));
    }
}
