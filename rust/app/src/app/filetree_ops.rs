//! The file tree panel and what hangs on it (`filetree.ts`, `code.ts` tabs, `watcher.ts`): search, new file or folder,
//! rename, delete to the trash, show in the file manager, F2 and Del, the "Managed by the app" group, drag and drop of files
//! into the window, open file tabs with their unsaved text, images, live refresh of tree, history and open file when
//! something changes on disk, and the load cancel of a version preview.
//!
//! Child module of `app`, so it can use `SomaApp`'s private state. The logic that needs no window (filter, groups, stamps)
//! is in `soma_core::treeview`; the file operations are `soma_core::files`.

use super::{SomaApp, pdf_view::PdfUi, shell};
use crate::icons::icon;
use crate::theme::{ACC, ACC_TX, ERR, LINE, S1, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c};
use gpui::{
    AnyElement, App, ClickEvent, Context, Entity, ExternalPaths, FocusHandle, FontWeight,
    InteractiveElement as _, KeyDownEvent, ParentElement, Stateful,
    StatefulInteractiveElement as _, Styled, Window, div, img, prelude::*, px,
};
use gpui_component::{
    Sizable as _,
    input::{Input, InputEvent, InputState},
    menu::{ContextMenuExt as _, PopupMenu, PopupMenuItem},
    tooltip::Tooltip,
};
use soma_core::files::{FileNode, create_entry, list_files, rename_entry, trash_entry};
use soma_core::git::GitRepo;
use soma_core::treeview::{self, Kind};
use std::collections::{HashMap, HashSet};

/// A name field that is open in the tree.
#[derive(Clone, PartialEq, Eq, Debug)]
pub enum Edit {
    Rename(String),
    New { parent: String, dir: bool },
}

/// A file shown in place of the editor.
#[derive(Clone, PartialEq, Eq, Debug)]
pub enum Special {
    /// Another kind of file the code column shows beside the editor: a video (the system's program opens it),
    /// a PDF (drawn in the app by `pdf_view.rs`).
    External(String, Kind),
    Image(String),
}

impl Special {
    pub fn rel(&self) -> &str {
        match self {
            Special::External(r, _) | Special::Image(r) => r,
        }
    }
}

/// Everything of the tree panel that is not the model itself.
#[derive(Default)]
pub struct TreeUi {
    pub query: String,
    pub(super) search: Option<Entity<InputState>>,
    pub(super) edit_input: Option<Entity<InputState>>,
    pub(super) edit: Option<Edit>,
    pub(super) focus_edit: bool,
    pub focus: Option<FocusHandle>,
    pub sel: Option<String>,
    pub(super) confirm_delete: Option<String>,
    /// Groups ("#managed", the two `.soma` folders) that are open; folders use the model's own `expanded`.
    pub(super) groups: HashSet<String>,
    pub tabs: Vec<String>,
    /// Unsaved text of tabs that are not the one in the editor.
    pub(super) drafts: HashMap<String, String>,
    pub(super) confirm_close: Option<String>,
    pub special: Option<Special>,
    /// The state of the PDF view (`pdf_view.rs`): which PDF, its page, zoom and the drawn page.
    pub pdf: PdfUi,
    // live refresh
    pub(super) ticks: u32,
    pub(super) tree_stamp: u128,
    pub(super) git_stamp: u128,
    pub(super) file_stamp: (u128, u64),
    /// The open file differs on disk from what the editor read, and the editor has edits of its own.
    pub disk_changed: Option<String>,
    pub(super) pending_reload: Option<String>,
}

/// One line of the tree.
pub(super) enum Line {
    Node(usize, FileNode),
    Group {
        key: String,
        icon: &'static str,
        label: &'static str,
        count: usize,
        tip: &'static str,
    },
    Gap,
    Hint(String),
    Input(usize, &'static str),
}

fn is_dirty(editor: &str, base: Option<&str>) -> bool {
    base.is_some_and(|b| b != editor)
}

/// The folder a new entry goes to for the selected path: itself when it is a folder, else its folder.
fn parent_of(tree: &[FileNode], sel: Option<&str>) -> String {
    fn find<'a>(nodes: &'a [FileNode], p: &str) -> Option<&'a FileNode> {
        nodes.iter().find_map(|n| {
            if n.path == p {
                Some(n)
            } else {
                find(&n.children, p)
            }
        })
    }
    let Some(sel) = sel else { return String::new() };
    match find(tree, sel) {
        Some(n) if n.dir => n.path.clone(),
        _ => sel
            .rsplit_once('/')
            .map(|(d, _)| d.to_string())
            .unwrap_or_default(),
    }
}

/// Paths below `from` get the prefix `to` (a renamed folder carries its open tabs along).
fn renamed_path(p: &str, from: &str, to: &str) -> Option<String> {
    if p == from {
        Some(to.to_string())
    } else {
        p.strip_prefix(&format!("{from}/"))
            .map(|rest| format!("{to}/{rest}"))
    }
}

fn hbtn(id: impl Into<gpui::ElementId>, name: &str, tip: &'static str) -> Stateful<gpui::Div> {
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
        .tooltip(move |window, cx| Tooltip::new(tip).build(window, cx))
        .child(icon(name, 15.))
}

fn text_btn(id: impl Into<gpui::ElementId>, label: &str, strong: bool) -> Stateful<gpui::Div> {
    div()
        .id(id)
        .h(px(24.))
        .px(px(10.))
        .flex()
        .items_center()
        .rounded(px(6.))
        .cursor_pointer()
        .text_size(px(12.))
        .text_color(if strong { c(ACC_TX) } else { c(TX2) })
        .border_1()
        .border_color(if strong { acc_line() } else { c(LINE) })
        .when(strong, |d| d.bg(acc_tint()))
        .hover(|d| d.bg(c(S3)))
        .child(label.to_string())
}

/// The system trash. On the Mac the NSFileManager method: the default one asks Finder through AppleScript, which needs an
/// automation permission and can hang on the first use.
fn move_to_trash(p: &std::path::Path) -> Result<(), String> {
    #[allow(unused_mut)]
    let mut ctx = trash::TrashContext::default();
    #[cfg(target_os = "macos")]
    {
        use trash::macos::{DeleteMethod, TrashContextExtMacos as _};
        ctx.set_delete_method(DeleteMethod::NsFileManager);
    }
    ctx.delete(p).map_err(|e| e.to_string())
}

type Act = fn(&mut SomaApp, &str, &mut Window, &mut Context<SomaApp>);

/// The right-click menu of a row. `path` is the row's path ("" for the empty area).
fn row_menu(
    app: Entity<SomaApp>,
    path: String,
    dir: bool,
    external_kind: bool,
) -> impl Fn(PopupMenu, &mut Window, &mut Context<PopupMenu>) -> PopupMenu + 'static {
    move |menu, _w, _cx| {
        let item = |label: &'static str, f: Act| {
            let (app, p) = (app.clone(), path.clone());
            PopupMenuItem::new(label).on_click(move |_, window, cx: &mut App| {
                app.update(cx, |this, cx| f(this, &p, window, cx));
            })
        };
        let mut m = menu
            .item(item(crate::i18n::tr("New file"), |t, p, w, cx| {
                t.tree_start_new(p, false, w, cx)
            }))
            .item(item(crate::i18n::tr("New folder"), |t, p, w, cx| {
                t.tree_start_new(p, true, w, cx)
            }));
        if !path.is_empty() {
            m = m
                .item(PopupMenuItem::separator())
                .item(item(crate::i18n::tr("Rename (F2)"), |t, p, w, cx| {
                    t.tree_start_rename(p, w, cx)
                }));
            if !dir && external_kind {
                m = m.item(item(
                    crate::i18n::tr("Open with the system"),
                    |t, p, _, cx| t.tree_open_system(p, cx),
                ));
            }
        }
        m = m.item(item(
            if cfg!(target_os = "macos") {
                crate::i18n::tr("Show in Finder")
            } else {
                crate::i18n::tr("Show in file manager")
            },
            |t, p, _, cx| t.tree_reveal(p, cx),
        ));
        if !path.is_empty() {
            m = m.item(PopupMenuItem::separator()).item(item(
                crate::i18n::tr("Move to Trash (Del)"),
                |t, p, _, cx| t.tree_ask_delete(p, cx),
            ));
        }
        m
    }
}

impl SomaApp {
    // ---- reading the model ------------------------------------------------------------------------------------------

    pub(super) fn tree_lines(&self) -> Vec<Line> {
        let Some(m) = &self.model else {
            return Vec::new();
        };
        let t = &self.tree_ui();
        let searching = !t.query.trim().is_empty();
        let shown = treeview::filter_nodes(&m.tree, &t.query);
        let g = treeview::split_groups(shown);
        let mut open = m.expanded.clone();
        if searching {
            // a hit inside a closed folder must be visible
            let mut all = Vec::new();
            treeview::dir_paths(&g.rest, &mut all);
            open.extend(all);
        }
        let mut lines = Vec::new();
        let new_here = match &t.edit {
            Some(Edit::New { parent, dir }) => Some((parent.clone(), *dir)),
            _ => None,
        };
        fn walk(
            nodes: &[FileNode],
            depth: usize,
            parent: &str,
            open: &HashSet<String>,
            edit: &Option<Edit>,
            new_here: &Option<(String, bool)>,
            out: &mut Vec<Line>,
        ) {
            if let Some((p, dir)) = new_here {
                if p == parent {
                    out.push(Line::Input(depth, if *dir { "folder" } else { "file" }));
                }
            }
            for n in nodes {
                if matches!(edit, Some(Edit::Rename(r)) if *r == n.path) {
                    out.push(Line::Input(depth, if n.dir { "folder" } else { "file" }));
                } else {
                    out.push(Line::Node(depth, n.clone()));
                }
                if n.dir && open.contains(&n.path) {
                    walk(&n.children, depth + 1, &n.path, open, edit, new_here, out);
                }
            }
        }
        walk(&g.rest, 0, "", &open, &t.edit, &new_here, &mut lines);
        if searching && g.rest.is_empty() && g.managed.is_empty() {
            lines.push(Line::Hint(crate::tf!(
                "No file name contains \u{201c}{}\u{201d}.",
                t.query.trim()
            )));
        } else if g.rest.is_empty() && t.edit.is_none() && !searching {
            lines.push(Line::Hint(crate::i18n::tr("No files yet.").into()));
        }
        let mut group = |key: &str,
                         ico: &'static str,
                         label: &'static str,
                         tip: &'static str,
                         nodes: Vec<FileNode>| {
            lines.push(Line::Gap);
            lines.push(Line::Group {
                key: key.to_string(),
                icon: ico,
                label,
                count: nodes.len(),
                tip,
            });
            if t.groups.contains(key) || searching {
                for n in nodes {
                    lines.push(Line::Node(1, n));
                }
            }
        };
        if let Some(f) = g.feedback.filter(|f| !f.children.is_empty()) {
            group(
                treeview::FEEDBACK,
                "image",
                crate::i18n::tr("Markups"),
                crate::i18n::tr("Images from \u{201c}Mark up\u{201d}, stored in .soma/feedback/."),
                f.children,
            );
        }
        if let Some(s) = g.skills.filter(|s| !s.children.is_empty()) {
            group(
                treeview::SKILLS,
                "book",
                crate::i18n::tr("Skills"),
                crate::i18n::tr("Copies of the skills this model uses, stored in .soma/skills/."),
                s.children,
            );
        }
        if !g.managed.is_empty() {
            group(
                "#managed",
                "lock",
                crate::i18n::tr("Managed by the app"),
                crate::i18n::tr(
                    "The app creates these files and renews them with updates. There is no need to change them.",
                ),
                g.managed,
            );
        }
        lines
    }

    fn tree_ui(&self) -> &TreeUi {
        &self.files.tree
    }

    fn tree_focus(&mut self, cx: &mut Context<Self>) -> FocusHandle {
        self.files
            .tree
            .focus
            .get_or_insert_with(|| cx.focus_handle())
            .clone()
    }

    // ---- the panel --------------------------------------------------------------------------------------------------

    /// The file tree of the open model (the Files side panel).
    pub(super) fn tree_side(&mut self, window: &mut Window, cx: &mut Context<Self>) -> AnyElement {
        if self.files.tree.search.is_none() {
            let s = cx
                .new(|cx| InputState::new(window, cx).placeholder(crate::i18n::tr("Search files")));
            cx.subscribe_in(&s, window, |this, st, ev: &InputEvent, _, cx| {
                if matches!(ev, InputEvent::Change) {
                    this.files.tree.query = st.read(cx).value().to_string();
                    cx.notify();
                }
            })
            .detach();
            self.files.tree.search = Some(s);
        }
        self.tree_make_edit_input(window, cx);
        let focus = self.tree_focus(cx);
        let app = cx.entity();
        let lines = self.tree_lines();
        let current = self.tree_current();
        let sel = self.files.tree.sel.clone();
        let mut list = div()
            .id("ftree")
            .flex_1()
            .overflow_y_scroll()
            .py(px(8.))
            .flex()
            .flex_col();
        for (i, line) in lines.into_iter().enumerate() {
            list = match line {
                Line::Gap => list.child(div().h(px(8.))),
                Line::Hint(t) => list.child(
                    div()
                        .px(px(14.))
                        .py(px(4.))
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(t),
                ),
                Line::Group {
                    key,
                    icon: ico,
                    label,
                    count,
                    tip,
                } => {
                    let open = self.files.tree.groups.contains(&key)
                        || !self.files.tree.query.trim().is_empty();
                    list.child(
                        div()
                            .id(("fgroup", i))
                            .h(px(26.))
                            .mx(px(6.))
                            .pl(px(8.))
                            .pr(px(8.))
                            .flex()
                            .items_center()
                            .gap(px(8.))
                            .rounded(px(6.))
                            .cursor_pointer()
                            .text_color(c(TX3))
                            .hover(|d| d.bg(c(S3)))
                            .tooltip(move |window, cx| Tooltip::new(tip).build(window, cx))
                            .child(
                                div()
                                    .w(px(12.))
                                    .child(icon(if open { "down" } else { "right" }, 12.)),
                            )
                            .child(icon(ico, 15.))
                            .child(div().flex_1().child(label))
                            .child(div().text_size(px(11.)).child(count.to_string()))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let g = &mut this.files.tree.groups;
                                if !g.remove(&key) {
                                    g.insert(key.clone());
                                }
                                cx.notify();
                            })),
                    )
                }
                Line::Input(depth, ico) => {
                    let Some(input) = self.files.tree.edit_input.clone() else {
                        continue;
                    };
                    list.child(
                        div()
                            .id(("fedit", i))
                            .h(px(28.))
                            .mx(px(6.))
                            .pl(px(8. + 14. * depth as f32 + 20.))
                            .pr(px(8.))
                            .flex()
                            .items_center()
                            .gap(px(8.))
                            .text_color(c(TX3))
                            .on_key_down(cx.listener(|this, ev: &KeyDownEvent, window, cx| {
                                if ev.keystroke.key == "escape" {
                                    this.tree_cancel_edit(window, cx);
                                    cx.stop_propagation();
                                }
                            }))
                            .child(icon(if ico == "folder" { "folder" } else { "file" }, 15.))
                            .child(div().flex_1().child(Input::new(&input).small())),
                    )
                }
                Line::Node(depth, n) => {
                    let path = n.path.clone();
                    let selected = current.as_deref() == Some(n.path.as_str());
                    let marked = sel.as_deref() == Some(n.path.as_str());
                    let open = self
                        .model
                        .as_ref()
                        .is_some_and(|m| m.expanded.contains(&n.path));
                    let is_dir = n.dir;
                    let ext = !is_dir && treeview::kind_of(&n.name) != Kind::Text;
                    let name = n.name.clone();
                    let click_path = path.clone();
                    let row = div()
                        .id(("file", i))
                        .h(px(26.))
                        .mx(px(6.))
                        .pl(px(8. + 14. * depth as f32))
                        .pr(px(8.))
                        .flex()
                        .items_center()
                        .gap(px(8.))
                        .rounded(px(6.))
                        .cursor_pointer()
                        .whitespace_nowrap()
                        .text_color(if selected { c(ACC_TX) } else { c(TX) })
                        .when(selected, |d| d.bg(acc_tint()))
                        .when(marked && !selected, |d| d.bg(c(S3)))
                        .hover(|d| if selected { d } else { d.bg(c(S3)) })
                        .child(
                            div()
                                .w(px(12.))
                                .flex_none()
                                .text_color(c(TX3))
                                .when(is_dir, |d| {
                                    d.child(icon(if open { "down" } else { "right" }, 12.))
                                }),
                        )
                        .child(
                            div()
                                .text_color(if is_dir { c(TX2) } else { c(TX3) })
                                .child(icon(
                                    if is_dir {
                                        "folder"
                                    } else {
                                        shell::ext_icon(&name)
                                    },
                                    15.,
                                )),
                        )
                        .child(div().overflow_hidden().text_ellipsis().child(name.clone()))
                        // a row dropped on a terminal names the file for the agent (agent_tabs.rs)
                        .on_drag(
                            super::agent_tabs::DraggedFile(path.clone()),
                            move |_, _, _, cx| {
                                cx.new(|_| super::agent_tabs::DragGhost(name.clone().into()))
                            },
                        )
                        .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                            this.files.tree.sel = Some(click_path.clone());
                            let f = this.tree_focus(cx);
                            window.focus(&f);
                            if is_dir {
                                this.toggle_dir(&click_path, cx)
                            } else {
                                this.tree_activate(&click_path, window, cx);
                            }
                        }));
                    list.child(row.context_menu(row_menu(app.clone(), path, is_dir, ext)))
                }
            };
        }
        // dropping files on the list or anywhere on the window copies them into inputs/
        let list = list
            .on_drop(cx.listener(|this, paths: &ExternalPaths, _, cx| {
                this.import_paths(paths.paths().to_vec(), cx);
            }))
            .drag_over::<ExternalPaths>(|d, _, _, _| d.bg(acc_tint()));
        let query_box = div()
            .px(px(10.))
            .py(px(6.))
            .flex_none()
            .when_some(self.files.tree.search.clone(), |d, s| {
                d.child(Input::new(&s).small().cleanable(true))
            });
        let mut col = div()
            .id("tree-panel")
            .size_full()
            .flex()
            .flex_col()
            .track_focus(&focus)
            .on_key_down(
                cx.listener(|this, ev: &KeyDownEvent, window, cx| this.tree_key(ev, window, cx)),
            )
            .child(
                div()
                    .h(px(40.))
                    .flex_none()
                    .flex()
                    .items_center()
                    .gap(px(2.))
                    .pl(px(14.))
                    .pr(px(6.))
                    .border_b_1()
                    .border_color(c(LINE))
                    .bg(c(S1))
                    .child(
                        div()
                            .font_weight(FontWeight::SEMIBOLD)
                            .child(crate::i18n::tr("Files")),
                    )
                    .child(div().flex_1())
                    .child(
                        hbtn("tree-new-file", "fileplus", crate::i18n::tr("New file")).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                let p = parent_of(
                                    this.model.as_ref().map_or(&[][..], |m| &m.tree),
                                    this.files.tree.sel.as_deref(),
                                );
                                this.tree_start_new(&p, false, window, cx)
                            }),
                        ),
                    )
                    .child(
                        hbtn(
                            "tree-new-folder",
                            "folderplus",
                            crate::i18n::tr("New folder"),
                        )
                        .on_click(cx.listener(
                            |this, _: &ClickEvent, window, cx| {
                                let p = parent_of(
                                    this.model.as_ref().map_or(&[][..], |m| &m.tree),
                                    this.files.tree.sel.as_deref(),
                                );
                                this.tree_start_new(&p, true, window, cx)
                            },
                        )),
                    )
                    .child(
                        hbtn(
                            "tree-reveal",
                            "openext",
                            if cfg!(target_os = "macos") {
                                crate::i18n::tr("Show in Finder")
                            } else {
                                crate::i18n::tr("Show in file manager")
                            },
                        )
                        .on_click(cx.listener(
                            |this, _: &ClickEvent, _, cx| {
                                let s = this.files.tree.sel.clone().unwrap_or_default();
                                this.tree_reveal(&s, cx)
                            },
                        )),
                    )
                    .child(
                        hbtn("files-components", "pkg", crate::i18n::tr("Components")).on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| {
                                this.toggle_side(shell::Side::Components, cx)
                            }),
                        ),
                    )
                    .child(hbtn("side-close", "x", crate::i18n::tr("Close")).on_click(
                        cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.side = None;
                            cx.notify();
                        }),
                    )),
            )
            .child(query_box);
        if let Some(p) = self.files.tree.confirm_delete.clone() {
            let name = p.rsplit('/').next().unwrap_or(&p).to_string();
            col = col.child(
                div()
                    .mx(px(10.))
                    .mb(px(6.))
                    .p(px(8.))
                    .flex_none()
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(ERR))
                    .flex()
                    .flex_col()
                    .gap(px(6.))
                    .text_size(px(12.))
                    .child(crate::tf!(
                        "Move \u{201c}{}\u{201d} to the Trash? It can be restored from there.",
                        name
                    ))
                    .child(
                        div()
                            .flex()
                            .gap(px(6.))
                            .child(
                                text_btn("del-yes", crate::i18n::tr("Move to Trash"), true)
                                    .on_click(cx.listener(
                                        move |this, _: &ClickEvent, window, cx| {
                                            this.tree_delete_confirmed(window, cx)
                                        },
                                    )),
                            )
                            .child(
                                text_btn("del-no", crate::i18n::tr("Cancel"), false).on_click(
                                    cx.listener(|this, _: &ClickEvent, _, cx| {
                                        this.files.tree.confirm_delete = None;
                                        cx.notify();
                                    }),
                                ),
                            ),
                    ),
            );
        }
        // the empty area has the same menu, without the entries for a file
        let area = div().flex_1().flex().flex_col().min_h(px(0.)).child(list);
        col.child(area.context_menu(row_menu(app, String::new(), true, false)))
            .into_any_element()
    }

    /// F2 renames and Del moves to the trash while the tree itself (not a text field in it) has the keyboard.
    fn tree_key(&mut self, ev: &KeyDownEvent, window: &mut Window, cx: &mut Context<Self>) {
        let Some(f) = self.files.tree.focus.clone() else {
            return;
        };
        if !f.is_focused(window) {
            return;
        }
        let Some(sel) = self.files.tree.sel.clone() else {
            return;
        };
        let k = ev.keystroke.key.as_str();
        // The open PDF gets the keys of the Electron PDF view (page and zoom) while the tree has the keyboard.
        if let Some(Special::External(rel, Kind::Pdf)) = &self.files.tree.special {
            if rel.as_str() == sel.as_str() && self.tree_pdf_key(ev, cx) {
                return;
            }
        }
        // the Mac's big delete key sends "backspace": only with Command, like Finder
        let del = k == "delete"
            || (cfg!(target_os = "macos") && k == "backspace" && ev.keystroke.modifiers.platform);
        if k == "f2" {
            self.tree_start_rename(&sel, window, cx);
        } else if del {
            self.tree_ask_delete(&sel, cx);
        }
    }

    // ---- name fields ------------------------------------------------------------------------------------------------

    pub(super) fn tree_make_edit_input(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let t = &self.files.tree;
        if t.edit.is_none() || t.edit_input.is_some() {
            return;
        }
        let initial = match &t.edit {
            Some(Edit::Rename(p)) => p.rsplit('/').next().unwrap_or(p).to_string(),
            _ => String::new(),
        };
        let input = cx.new(|cx| InputState::new(window, cx).default_value(initial));
        cx.subscribe_in(
            &input,
            window,
            |this, _, ev: &InputEvent, window, cx| match ev {
                InputEvent::PressEnter { .. } => this.tree_commit_edit(window, cx),
                InputEvent::Blur => {
                    // clicking elsewhere ends the field, as in the Electron app; a failed name stays open for a moment instead
                    if this.files.tree.edit.is_some() && !this.files.tree.focus_edit {
                        this.tree_cancel_edit(window, cx)
                    }
                }
                _ => {}
            },
        )
        .detach();
        input.update(cx, |s, cx| s.focus(window, cx));
        self.files.tree.focus_edit = true;
        self.files.tree.edit_input = Some(input);
        // the focus call above lands on the next frame; until then a blur does not count
        cx.spawn(async move |this, cx| {
            cx.background_executor()
                .timer(std::time::Duration::from_millis(300))
                .await;
            let _ = this.update(cx, |this, _| this.files.tree.focus_edit = false);
        })
        .detach();
    }

    pub(super) fn tree_start_new(
        &mut self,
        parent: &str,
        dir: bool,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        if self.model.is_none() {
            return;
        }
        let Ok(Some(why)) =
            soma_core::shared::file_op_block_reason(parent.to_string(), "create".into())
        else {
            return self.tree_begin(
                Edit::New {
                    parent: parent.to_string(),
                    dir,
                },
                window,
                cx,
            );
        };
        self.say(crate::tf!("Nothing can be created here. {}", why), cx);
    }

    pub(super) fn tree_start_rename(
        &mut self,
        path: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        if let Ok(Some(why)) =
            soma_core::shared::file_op_block_reason(path.to_string(), "rename".into())
        {
            return self.say(crate::tf!("{} cannot be renamed. {}", path, why), cx);
        }
        self.tree_begin(Edit::Rename(path.to_string()), window, cx)
    }

    fn tree_begin(&mut self, edit: Edit, window: &mut Window, cx: &mut Context<Self>) {
        // open the folder and clear the search so the field is in sight
        let parent = match &edit {
            Edit::New { parent, .. } => parent.clone(),
            Edit::Rename(p) => p
                .rsplit_once('/')
                .map(|(d, _)| d.to_string())
                .unwrap_or_default(),
        };
        if let Some(m) = &mut self.model {
            let mut acc = String::new();
            for part in parent.split('/').filter(|s| !s.is_empty()) {
                if !acc.is_empty() {
                    acc.push('/');
                }
                acc.push_str(part);
                m.expanded.insert(acc.clone());
            }
        }
        self.files.tree.query.clear();
        if let Some(s) = self.files.tree.search.clone() {
            s.update(cx, |st, cx| st.set_value("", window, cx));
        }
        self.files.tree.edit = Some(edit);
        self.files.tree.edit_input = None;
        self.side = Some(shell::Side::Files);
        cx.notify();
    }

    pub(super) fn tree_cancel_edit(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.files.tree.edit = None;
        self.files.tree.edit_input = None;
        let f = self.tree_focus(cx);
        window.focus(&f);
        cx.notify();
    }

    pub(super) fn tree_commit_edit(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let (Some(edit), Some(input)) = (
            self.files.tree.edit.clone(),
            self.files.tree.edit_input.clone(),
        ) else {
            return;
        };
        let name = input.read(cx).value().to_string();
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        if name.trim().is_empty() {
            return self.tree_cancel_edit(window, cx);
        }
        let r = match &edit {
            Edit::Rename(p) => rename_entry(&dir, p, &name),
            Edit::New { parent, dir: d } => create_entry(&dir, parent, &name, *d),
        };
        if !r.ok {
            // the field stays open with the typed name so it can be corrected
            return self.say(
                r.error
                    .unwrap_or_else(|| crate::i18n::tr("That did not work.").into()),
                cx,
            );
        }
        let new = r.path.unwrap_or_default();
        self.files.tree.edit = None;
        self.files.tree.edit_input = None;
        self.tree_refresh(cx);
        match edit {
            Edit::Rename(old) => {
                let t = &mut self.files.tree;
                for tab in t.tabs.iter_mut() {
                    if let Some(n) = renamed_path(tab, &old, &new) {
                        *tab = n;
                    }
                }
                let moved: Vec<(String, String)> = t
                    .drafts
                    .keys()
                    .filter_map(|k| renamed_path(k, &old, &new).map(|n| (k.clone(), n)))
                    .collect();
                for (a, b) in moved {
                    if let Some(v) = t.drafts.remove(&a) {
                        t.drafts.insert(b, v);
                    }
                }
                if let Some(s) = &mut t.sel {
                    if let Some(n) = renamed_path(s, &old, &new) {
                        *s = n;
                    }
                }
                if let Some(Special::Image(r) | Special::External(r, _)) = &mut t.special {
                    if let Some(n) = renamed_path(r, &old, &new) {
                        *r = n;
                    }
                }
                if let Some(m) = &mut self.model {
                    if let Some(f) = &m.file {
                        if let Some(n) = renamed_path(f, &old, &new) {
                            m.file = Some(n);
                        }
                    }
                    if m.expanded.remove(&old) {
                        m.expanded.insert(new.clone());
                    }
                }
                self.say(crate::tf!("Renamed to {}", name), cx);
            }
            Edit::New { dir: is_dir, .. } => {
                self.files.tree.sel = Some(new.clone());
                if is_dir {
                    if let Some(m) = &mut self.model {
                        m.expanded.insert(new.clone());
                    }
                    self.say(crate::tf!("Created folder {}", new), cx);
                } else {
                    self.tree_activate(&new, window, cx);
                    self.say(crate::tf!("Created {}", new), cx);
                }
            }
        }
        let f = self.tree_focus(cx);
        window.focus(&f);
        cx.notify();
    }

    // ---- delete, reveal, system open ----------------------------------------------------------------------------------

    pub(super) fn tree_ask_delete(&mut self, path: &str, cx: &mut Context<Self>) {
        if let Ok(Some(why)) =
            soma_core::shared::file_op_block_reason(path.to_string(), "delete".into())
        {
            return self.say(crate::tf!("{} cannot be deleted. {}", path, why), cx);
        }
        self.files.tree.confirm_delete = Some(path.to_string());
        self.side = Some(shell::Side::Files);
        cx.notify();
    }

    pub(super) fn tree_delete_confirmed(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let Some(path) = self.files.tree.confirm_delete.take() else {
            return;
        };
        let Some(dir) = self.model.as_ref().map(|m| m.dir.clone()) else {
            return;
        };
        let r = trash_entry(&dir, &path, move_to_trash);
        if let Some(e) = r.error {
            return self.say(e, cx);
        }
        let gone = |p: &str| renamed_path(p, &path, "").is_some();
        let t = &mut self.files.tree;
        t.tabs.retain(|x| !gone(x));
        t.drafts.retain(|k, _| !gone(k));
        if t.sel.as_deref().is_some_and(gone) {
            t.sel = None;
        }
        if t.special.as_ref().is_some_and(|s| gone(s.rel())) {
            t.special = None;
        }
        let was_open = self
            .model
            .as_ref()
            .and_then(|m| m.file.clone())
            .is_some_and(|f| gone(&f));
        self.tree_refresh(cx);
        if was_open {
            if let Some(m) = &mut self.model {
                m.file = None;
                m.base = None;
            }
            self.editor.update(cx, |s, cx| s.set_value("", window, cx));
            if let Some(next) = self.files.tree.tabs.last().cloned() {
                self.tree_activate(&next, window, cx);
            }
        }
        self.say(crate::tf!("Moved {} to the Trash.", path), cx);
    }

    pub(super) fn tree_reveal(&mut self, rel: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        match soma_core::files::entry_path(&m.dir, rel, false) {
            Ok(p) => cx.reveal_path(&p),
            Err(e) => self.say(e, cx),
        }
    }

    pub(super) fn tree_open_system(&mut self, rel: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        match soma_core::files::entry_path(&m.dir, rel, true) {
            Ok(p) => cx.open_with_system(&p),
            Err(e) => self.say(e, cx),
        }
    }

    /// Re-reads the tree and notes its stamp so the poll does not read it again for the same change.
    pub(super) fn tree_refresh(&mut self, cx: &mut Context<Self>) {
        if let Some(m) = &mut self.model {
            m.tree = list_files(&m.dir);
            self.files.tree.tree_stamp = treeview::tree_stamp(&m.dir, &m.tree);
        }
        cx.notify();
    }

    // ---- opening and tabs -------------------------------------------------------------------------------------------

    /// The file the center column shows: the special one, else the text file.
    fn tree_current(&self) -> Option<String> {
        self.files
            .tree
            .special
            .as_ref()
            .map(|s| s.rel().to_string())
            .or_else(|| self.model.as_ref().and_then(|m| m.file.clone()))
    }

    /// A click on a file: text goes to the editor, an image to the preview, a drawing to the Drawings view.
    pub(super) fn tree_activate(&mut self, rel: &str, window: &mut Window, cx: &mut Context<Self>) {
        if !self.files.tree.tabs.iter().any(|t| t == rel) {
            self.files.tree.tabs.push(rel.to_string());
        }
        self.files.tree.sel = Some(rel.to_string());
        self.files.tree.confirm_close = None;
        let kind = if soma_core::previews::is_viewable_file(rel) {
            Kind::Text
        } else {
            treeview::kind_of(rel)
        };
        let cur = self.model.as_ref().and_then(|m| m.file.clone());
        match kind {
            Kind::Image => {
                self.files.tree.special = Some(Special::Image(rel.to_string()));
                self.code_open = true;
                self.code_view = shell::CodeView::Code;
            }
            Kind::Pdf => {
                self.files.tree.special = Some(Special::External(rel.to_string(), kind));
                self.code_open = true;
                self.code_view = shell::CodeView::Code;
                // The PDF is drawn in the app (pdf_view.rs), one page at a time.
                self.tree_pdf_open(rel, cx);
            }
            Kind::Video => {
                self.files.tree.special = Some(Special::External(rel.to_string(), kind));
                self.code_open = true;
                self.code_view = shell::CodeView::Code;
            }
            Kind::Dxf => self.tree_open_dxf(rel),
            Kind::Text => {
                if cur.as_deref() == Some(rel) && self.files.tree.special.is_some() {
                    // back from an image to the text file that is still in the editor, with its unsaved edits
                    self.files.tree.special = None;
                } else {
                    // `open_file` stashes the draft of the file it leaves and brings back the one of this file
                    self.files.tree.special = None;
                    self.open_file(rel, window, cx);
                }
                self.code_open = true;
                self.code_view = shell::CodeView::Code;
            }
        }
        cx.notify();
    }

    /// Called by `open_file` before it reads `rel`: the text of the file being left is kept if it has edits.
    pub(super) fn tree_leave_file(&mut self, rel: &str, cx: &mut Context<Self>) {
        let Some(m) = &self.model else { return };
        let Some(cur) = m.file.clone() else { return };
        if cur == rel {
            // a reload of the same file drops its draft (the caller wants what is on disk)
            self.files.tree.drafts.remove(rel);
            return;
        }
        let text = self.editor.read(cx).value().to_string();
        if is_dirty(&text, m.base.as_deref()) {
            self.files.tree.drafts.insert(cur, text);
        } else {
            self.files.tree.drafts.remove(&cur);
        }
    }

    /// Called by `open_file` after it showed `rel`: it is a tab now, and its own unsaved text comes back.
    pub(super) fn tree_entered_file(
        &mut self,
        rel: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let t = &mut self.files.tree;
        if !t.tabs.iter().any(|x| x == rel) {
            t.tabs.push(rel.to_string());
        }
        t.special = None;
        t.disk_changed = None;
        t.pending_reload = None;
        if let Some(m) = &self.model {
            t.file_stamp = treeview::file_stamp(&m.dir.join(rel));
        }
        if let Some(d) = t.drafts.remove(rel) {
            self.editor.update(cx, |s, cx| s.set_value(d, window, cx));
        }
    }

    pub(super) fn tree_close_tab(
        &mut self,
        rel: &str,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) {
        let cur_text_file = self.model.as_ref().and_then(|m| m.file.clone());
        let dirty = if cur_text_file.as_deref() == Some(rel) {
            let text = self.editor.read(cx).value().to_string();
            is_dirty(&text, self.model.as_ref().and_then(|m| m.base.as_deref()))
        } else {
            self.files.tree.drafts.contains_key(rel)
        };
        // unsaved text is never dropped on the first click
        if dirty && self.files.tree.confirm_close.as_deref() != Some(rel) {
            self.files.tree.confirm_close = Some(rel.to_string());
            return self.say(
                crate::tf!(
                    "{} has unsaved changes. Save it first, or click the x again to discard them.",
                    rel
                ),
                cx,
            );
        }
        let was_current = self.tree_current().as_deref() == Some(rel);
        let t = &mut self.files.tree;
        t.confirm_close = None;
        t.drafts.remove(rel);
        let idx = t.tabs.iter().position(|x| x == rel);
        t.tabs.retain(|x| x != rel);
        if t.special.as_ref().is_some_and(|s| s.rel() == rel) {
            t.special = None;
        }
        if cur_text_file.as_deref() == Some(rel) {
            // the editor no longer holds a tab's file
            if let Some(m) = &mut self.model {
                m.file = None;
                m.base = None;
            }
            self.editor.update(cx, |s, cx| s.set_value("", window, cx));
        }
        if was_current {
            let t = &self.files.tree;
            let next = idx.and_then(|i| t.tabs.get(i.min(t.tabs.len().saturating_sub(1))).cloned());
            if let Some(n) = next {
                self.tree_activate(&n, window, cx);
            }
        }
        cx.notify();
    }

    /// The strip of open files above the editor, with the banner for a file that changed on disk.
    pub(super) fn code_tabs(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let current = self.tree_current();
        let cur_text = self.model.as_ref().and_then(|m| m.file.clone());
        let live_dirty = cur_text.as_ref().is_some_and(|_| {
            is_dirty(
                &self.editor.read(cx).value(),
                self.model.as_ref().and_then(|m| m.base.as_deref()),
            )
        });
        let mut strip = div()
            .id("code-tabs")
            .flex_none()
            .flex()
            .items_center()
            .gap(px(2.))
            .px(px(6.))
            .overflow_x_scroll();
        for (i, rel) in self.files.tree.tabs.clone().into_iter().enumerate() {
            let on = current.as_deref() == Some(rel.as_str());
            let dirty = if cur_text.as_deref() == Some(rel.as_str()) {
                live_dirty
            } else {
                self.files.tree.drafts.contains_key(&rel)
            };
            let name = rel.rsplit('/').next().unwrap_or(&rel).to_string();
            let (a, b) = (rel.clone(), rel.clone());
            strip = strip.child(
                div()
                    .id(("ctab", i))
                    .h(px(28.))
                    .pl(px(10.))
                    .pr(px(4.))
                    .flex()
                    .flex_none()
                    .items_center()
                    .gap(px(6.))
                    .rounded_t(px(6.))
                    .cursor_pointer()
                    .text_size(px(12.))
                    .text_color(if on { c(TX) } else { c(TX3) })
                    .when(on, |d| d.bg(c(S3)))
                    .hover(|d| d.text_color(c(TX)))
                    .tooltip({
                        let t = rel.clone();
                        move |window, cx| Tooltip::new(t.clone()).build(window, cx)
                    })
                    .child(name)
                    .when(dirty, |d| {
                        d.child(div().size(px(6.)).rounded_full().bg(c(ACC)))
                    })
                    .child(
                        div()
                            .id(("ctab-x", i))
                            .size(px(18.))
                            .flex()
                            .items_center()
                            .justify_center()
                            .rounded(px(4.))
                            .text_color(c(TX3))
                            .hover(|d| d.bg(c(LINE)).text_color(c(TX)))
                            .child(icon("x", 11.))
                            .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                                cx.stop_propagation();
                                this.tree_close_tab(&b, window, cx);
                            })),
                    )
                    .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                        this.tree_activate(&a, window, cx)
                    })),
            );
        }
        let mut col = div().flex().flex_col().flex_none().child(strip);
        if let Some(why) = self.files.tree.disk_changed.clone() {
            col = col.child(
                div()
                    .mx(px(8.))
                    .my(px(4.))
                    .px(px(10.))
                    .py(px(6.))
                    .rounded(px(6.))
                    .border_1()
                    .border_color(c(WARN))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_size(px(12.))
                    .child(div().flex_1().child(why))
                    .child(
                        text_btn("disk-load", crate::i18n::tr("Load from disk"), true).on_click(
                            cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.tree_load_disk(window, cx)
                            }),
                        ),
                    )
                    .child(
                        text_btn("disk-keep", crate::i18n::tr("Keep mine"), false).on_click(
                            cx.listener(|this, _: &ClickEvent, _, cx| this.tree_keep_mine(cx)),
                        ),
                    ),
            );
        }
        col.into_any_element()
    }

    /// Discards the editor's edits and shows what is on disk now.
    pub(super) fn tree_load_disk(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let Some(rel) = self.model.as_ref().and_then(|m| m.file.clone()) else {
            return;
        };
        self.files.tree.disk_changed = None;
        self.open_file(&rel, window, cx);
    }

    /// Keeps the editor's text and makes the disk text the base, so the next save replaces the other change (with a backup,
    /// `write_project_text`).
    fn tree_keep_mine(&mut self, cx: &mut Context<Self>) {
        let Some(m) = &mut self.model else { return };
        let Some(rel) = m.file.clone() else { return };
        if let Ok(t) = std::fs::read_to_string(m.dir.join(&rel)) {
            m.base = Some(t);
            self.files.tree.file_stamp = treeview::file_stamp(&m.dir.join(&rel));
        }
        self.files.tree.disk_changed = None;
        self.say(
            crate::i18n::tr(
                "Kept your text. Saving will replace the other change (a backup is made).",
            ),
            cx,
        );
    }

    /// What replaces the editor for an image or a file the system opens.
    pub(super) fn tree_special_view(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let sp = self.files.tree.special.clone()?;
        // A PDF is drawn in the app: pages, zoom and the keys (pdf_view.rs), drawn by the project's Python.
        if matches!(sp, Special::External(_, Kind::Pdf)) {
            return Some(self.tree_pdf_view(cx));
        }
        let m = self.model.as_ref()?;
        let abs = m.dir.join(sp.rel());
        let name = sp.rel().rsplit('/').next().unwrap_or(sp.rel()).to_string();
        let rel = sp.rel().to_string();
        let open_btn = |label: &'static str, cx: &mut Context<Self>, rel: String| {
            text_btn("special-open", label, true).on_click(
                cx.listener(move |this, _: &ClickEvent, _, cx| this.tree_open_system(&rel, cx)),
            )
        };
        Some(match sp {
            Special::Image(_) => {
                let size = std::fs::metadata(&abs).map(|m| m.len()).unwrap_or(0);
                div()
                    .id("image-view")
                    .flex_1()
                    .flex()
                    .flex_col()
                    .min_h(px(0.))
                    .child(
                        div()
                            .flex_1()
                            .min_h(px(0.))
                            .p(px(12.))
                            .flex()
                            .items_center()
                            .justify_center()
                            .child(
                                img(abs)
                                    .max_w_full()
                                    .max_h_full()
                                    .object_fit(gpui::ObjectFit::Contain),
                            ),
                    )
                    .child(
                        div()
                            .flex_none()
                            .px(px(12.))
                            .py(px(8.))
                            .flex()
                            .items_center()
                            .gap(px(10.))
                            .text_size(px(12.))
                            .text_color(c(TX3))
                            .child(div().flex_1().child(crate::tf!(
                                "{}, {} KB",
                                name,
                                (size + 1023) / 1024
                            )))
                            .child(open_btn(crate::i18n::tr("Open in image viewer"), cx, rel)),
                    )
                    .into_any_element()
            }
            Special::External(_, kind) => {
                let what = if kind == Kind::Pdf {
                    crate::i18n::tr("PDF")
                } else {
                    crate::i18n::tr("video")
                };
                div()
                    .id("external-view")
                    .flex_1()
                    .flex()
                    .flex_col()
                    .items_center()
                    .justify_center()
                    .gap(px(10.))
                    .text_color(c(TX2))
                    .child(icon(
                        if kind == Kind::Pdf {
                            "f-pdf"
                        } else {
                            "f-video"
                        },
                        32.,
                    ))
                    .child(
                        div()
                            .font_weight(FontWeight::MEDIUM)
                            .text_color(c(TX))
                            .child(name),
                    )
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(TX3))
                            .child(crate::tf!(
                                "LazyCAD does not draw a {} itself yet. Your system opens it.",
                                what
                            )),
                    )
                    .child(open_btn(
                        if kind == Kind::Pdf {
                            crate::i18n::tr("Open in the PDF viewer")
                        } else {
                            crate::i18n::tr("Open in the video player")
                        },
                        cx,
                        rel,
                    ))
                    .into_any_element()
            }
        })
    }

    /// A DXF from the tree is drawn by the Drawings view (the same reader and painter as a sheet's drawing).
    fn tree_open_dxf(&mut self, rel: &str) {
        self.files.drawings.free = Some(rel.to_string());
        self.files.drawings.loaded_reset();
        self.code_open = true;
        self.code_view = shell::CodeView::Drawings;
    }

    // ---- live refresh -----------------------------------------------------------------------------------------------

    /// Applied from `render` (it has the window): a clean editor takes the file's new text.
    pub(super) fn tree_apply_pending(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        let Some(text) = self.files.tree.pending_reload.take() else {
            return;
        };
        let Some(m) = &mut self.model else { return };
        m.base = Some(text.clone());
        self.editor
            .update(cx, |s, cx| s.set_value(text, window, cx));
        if let Some(rel) = m.file.clone() {
            self.files.tree.file_stamp = treeview::file_stamp(&m.dir.join(&rel));
            self.say(crate::tf!("{} changed on disk and was reloaded.", rel), cx);
        }
    }

    /// About once a second (called from the 100 ms poll): the tree, the history strip and the open file follow what an
    /// agent or another program does in the folder.
    pub(super) fn tree_tick(&mut self, cx: &mut Context<Self>) {
        self.files.tree.ticks = self.files.tree.ticks.wrapping_add(1);
        if self.files.tree.ticks % 10 != 0 {
            return;
        }
        let editor_text = self.editor.read(cx).value().to_string();
        let Some(m) = &mut self.model else { return };
        let t = &mut self.files.tree;
        let mut notify = false;
        // files and folders
        let ts = treeview::tree_stamp(&m.dir, &m.tree);
        if t.tree_stamp == 0 {
            t.tree_stamp = ts;
        } else if ts != t.tree_stamp {
            m.tree = list_files(&m.dir);
            t.tree_stamp = treeview::tree_stamp(&m.dir, &m.tree);
            notify = true;
        }
        // commits made by an agent or by the terminal
        let gs = treeview::git_stamp(&m.dir);
        if t.git_stamp == 0 {
            t.git_stamp = gs;
        } else if gs != t.git_stamp {
            t.git_stamp = gs;
            m.versions = GitRepo::new(&m.dir).log(100);
            notify = true;
        }
        // the open text file
        if let Some(rel) = m.file.clone() {
            let abs = m.dir.join(&rel);
            let fs_now = treeview::file_stamp(&abs);
            if t.file_stamp == (0, 0) {
                t.file_stamp = fs_now;
            } else if fs_now != t.file_stamp {
                t.file_stamp = fs_now;
                match std::fs::read_to_string(&abs) {
                    Ok(disk) if Some(disk.as_str()) == m.base.as_deref() => {}
                    Ok(disk) => {
                        if !is_dirty(&editor_text, m.base.as_deref()) {
                            t.pending_reload = Some(disk);
                        } else {
                            t.disk_changed = Some(crate::tf!(
                                "{} changed on disk (an agent?) and you have unsaved edits.",
                                rel
                            ));
                        }
                        notify = true;
                    }
                    Err(_) => {
                        t.disk_changed = Some(crate::tf!(
                            "{} was removed or renamed outside LazyCAD. Your text is still here.",
                            rel
                        ));
                        notify = true;
                    }
                }
            }
        }
        if notify {
            cx.notify();
        }
    }

    /// Esc cancels a preview or file load that is still running (the busy card's Cancel does the same).
    pub(super) fn tree_global_key(&mut self, ev: &KeyDownEvent, cx: &mut Context<Self>) {
        if ev.keystroke.key == "escape" && super::viewer_ext::loading() {
            self.cancel_load(cx);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn n(path: &str, dir: bool) -> FileNode {
        FileNode {
            name: path.rsplit('/').next().unwrap().into(),
            path: path.into(),
            dir,
            children: vec![],
        }
    }

    #[test]
    fn new_entries_go_into_the_selected_folder_or_next_to_the_selected_file() {
        let tree = vec![
            FileNode {
                children: vec![n("inputs/a.step", false)],
                ..n("inputs", true)
            },
            n("model.py", false),
        ];
        assert_eq!(parent_of(&tree, Some("inputs")), "inputs");
        assert_eq!(parent_of(&tree, Some("inputs/a.step")), "inputs");
        assert_eq!(parent_of(&tree, Some("model.py")), "");
        assert_eq!(parent_of(&tree, None), "");
    }

    #[test]
    fn a_renamed_folder_carries_its_files() {
        assert_eq!(renamed_path("a/b.py", "a", "c").as_deref(), Some("c/b.py"));
        assert_eq!(renamed_path("a", "a", "c").as_deref(), Some("c"));
        assert_eq!(renamed_path("ab/b.py", "a", "c"), None);
    }

    #[test]
    fn dirty_means_the_editor_differs_from_what_was_read() {
        assert!(is_dirty("x", Some("y")));
        assert!(!is_dirty("x", Some("x")));
        assert!(!is_dirty("x", None));
    }
}
