//! The window shortcuts of the Electron app's `main.ts`: Ctrl 1 / 2 / 3 (sidebar, code, agent area), F1 (user guide), F3
//! (structure tree), Esc on the start page (back to the open model), Ctrl+S (the code when the editor has the focus, else the
//! model file) and Ctrl+Shift+S (Save as).
//!
//! Every shortcut that is not a plain function key is bound outside the `Terminal` key context: in a terminal, Ctrl+S and
//! Ctrl+O belong to the program that runs there (Claude Code uses Ctrl+O itself). The viewer is a webview and gets the
//! keys itself when it has the focus, so it sends them here as `{type: "ext", op: "key", key}` (`key_from_viewer`).

use super::*;
use gpui::{Focusable as _, KeyBinding};

gpui::actions!(
    soma_keys,
    [
        SaveCommand,
        ToggleSidebar,
        ToggleCode,
        ToggleAgent,
        ToggleHelp,
        BackToModel
    ]
);

/// State that belongs to the shortcuts: the start page can be shown over an open model (the logo, then Esc or "Back to the
/// model"), and the sidebar remembers what it showed when Ctrl+1 hides it.
pub struct ShortcutsUi {
    pub show_start: bool,
    pub start_focus: FocusHandle,
    last_side: Option<shell::Side>,
}

impl ShortcutsUi {
    pub fn new(cx: &mut App) -> Self {
        Self {
            show_start: false,
            start_focus: cx.focus_handle(),
            last_side: None,
        }
    }
}

/// All key bindings of the app. `secondary` is Cmd on macOS and Ctrl elsewhere.
pub fn bind(cx: &mut App) {
    // "!Terminal": a focused terminal keeps its keys. "!Input" (the code editor and fields) keeps F3 for typing contexts.
    let out = Some("!Terminal");
    cx.bind_keys([
        KeyBinding::new("secondary-s", SaveCommand, out),
        KeyBinding::new("secondary-shift-s", super::SaveModelAs, out),
        KeyBinding::new("secondary-o", super::OpenFile, out),
        KeyBinding::new("secondary-n", super::NewModel, out),
        KeyBinding::new("secondary-b", super::BuildModel, out),
        KeyBinding::new("secondary-1", ToggleSidebar, out),
        KeyBinding::new("secondary-2", ToggleCode, out),
        KeyBinding::new("secondary-3", ToggleAgent, out),
        // F3 itself (the tree in the viewer) is handled in viewer_tools.rs; here it is bound outside terminals and fields
        KeyBinding::new("f3", super::ToggleTree, Some("!Terminal && !Input")),
        // F1 is global, as in the Electron app
        KeyBinding::new("f1", ToggleHelp, None),
        KeyBinding::new("escape", BackToModel, Some("StartPage")),
        // these two are not shadowed by a terminal on macOS (Cmd), and Settings and Quit must work from anywhere
        KeyBinding::new("secondary-,", super::ToggleSettings, None),
        KeyBinding::new("secondary-q", super::Quit, None),
    ]);
}

impl SomaApp {
    /// Ctrl+S: in the code editor it saves the file and builds when the file changes the build (Electron's `saveCode`); anywhere
    /// else it saves the model as a `.soma` file. (Ctrl+Shift+S is "Save as" and bound to its own action.)
    pub(super) fn save_command(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        if self.model.is_none() {
            return;
        }
        let in_editor = self.code_open
            && self
                .editor
                .read(cx)
                .focus_handle(cx)
                .contains_focused(window, cx);
        if in_editor {
            self.save_code(cx);
        } else {
            self.save_model_clicked(false, window, cx);
        }
    }

    /// Saves the open file, then builds when it was one that changes the build.
    pub(super) fn save_code(&mut self, cx: &mut Context<Self>) {
        let text = self.editor.read(cx).value().to_string();
        self.save(cx);
        let Some(m) = &self.model else { return };
        let saved = m.base.as_deref() == Some(text.as_str());
        if saved
            && m.file
                .as_deref()
                .is_some_and(|f| soma_core::shared::affects_build(f.to_string()).unwrap_or(false))
        {
            self.build(cx);
        }
    }

    pub(super) fn toggle_sidebar(&mut self, cx: &mut Context<Self>) {
        if self.model.is_none() {
            return;
        }
        match self.side {
            Some(s) => {
                self.keys.last_side = Some(s);
                self.side = None;
                cx.notify();
            }
            None => {
                let s = self.keys.last_side.unwrap_or(shell::Side::Files);
                self.toggle_side(s, cx);
            }
        }
    }

    pub(super) fn toggle_code(&mut self, cx: &mut Context<Self>) {
        if self.model.is_some() {
            self.code_open = !self.code_open;
            cx.notify();
        }
    }

    pub(super) fn toggle_agent(&mut self, cx: &mut Context<Self>) {
        if self.model.is_some() {
            self.agent_open = !self.agent_open;
            cx.notify();
        }
    }

    pub(super) fn toggle_help(&mut self, cx: &mut Context<Self>) {
        self.settings_open = false;
        self.page = if self.page == Some(panels::Page::Help) {
            None
        } else {
            Some(panels::Page::Help)
        };
        self.menu = None;
        cx.notify();
    }

    /// Esc on the start page, or its "Back to the model" button.
    pub(super) fn back_to_model(&mut self, cx: &mut Context<Self>) {
        if self.model.is_some() && self.keys.show_start {
            self.keys.show_start = false;
            cx.notify();
        }
    }

    /// The logo: the start page over the open model, which keeps its terminals and everything else.
    pub(super) fn show_start_page(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.menu = None;
        self.settings_open = false;
        self.page = None;
        if self.model.is_some() {
            self.keys.show_start = true;
            window.focus(&self.keys.start_focus);
        }
        cx.notify();
    }

    /// A key the viewer saw while it had the focus (`{type: "ext", op: "key", key}`): the same as pressing it in the window.
    pub(super) fn key_from_viewer(
        &mut self,
        key: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        match key {
            "f1" => self.toggle_help(cx),
            "mod-1" => self.toggle_sidebar(cx),
            "mod-2" => self.toggle_code(cx),
            "mod-3" => self.toggle_agent(cx),
            "mod-s" => self.save_command(window, cx),
            "mod-shift-s" => self.save_model_clicked(true, window, cx),
            _ => {}
        }
    }
}
