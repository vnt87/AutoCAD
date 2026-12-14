//! The videos of the project in the Animation panel (`animpanel.ts`, `videoview.ts` of the Electron app): every video file
//! of the project listed by folder (the agent often puts many single clips next to the main ones), a click plays it in
//! the viewer, a right click gives the file actions (play, rename, show in the file manager, move to the trash), and while
//! one plays the panel has the transport with frame stepping.
//!
//! The player itself is a card over the 3D view (`rust/viewer/src/tools2.ts`): it reads the file through the custom
//! protocol into a blob, so the web view needs no range requests. What the viewer reports about the video comes back as
//! `video_state` (see `viewer_tools.rs`).
//!
//! Not ported: "Make video" (MP4 written by `soma render --anim --video`) needs the hidden render window and a video
//! encoder; ISSUES.md I-038 says why. A video made by the agent or by `soma render` shows up here and plays.

use super::import::tool_btn;
use super::*;
use crate::icons::icon;
use crate::theme::{ACC_TX, S3, TX, TX2, TX3, c};
use crate::viewer::{ViewerMessage, model_url};
use gpui::FontWeight;
use gpui_component::menu::{ContextMenuExt as _, PopupMenu, PopupMenuItem};
use serde_json::{Value, json};
use soma_core::files::{FileNode, list_files};
use std::cell::RefCell;
use std::collections::{BTreeMap, HashSet};
use std::time::Instant;

/// How long a list of the project's files is trusted before the folder is looked at again.
const RESCAN: std::time::Duration = std::time::Duration::from_secs(3);

#[derive(Default)]
struct VideoUi {
    scanned: Option<Instant>,
    files: Vec<String>,
    /// Folders whose list is folded away.
    closed: HashSet<String>,
}

thread_local! {
    static UI: RefCell<VideoUi> = RefCell::new(VideoUi::default());
}

/// A video file by its name (the formats the web view of every system can play, as in the Electron file tree).
pub fn is_video(name: &str) -> bool {
    let n = name.to_ascii_lowercase();
    [".mp4", ".webm", ".m4v", ".mov"]
        .iter()
        .any(|e| n.ends_with(e))
}

/// The paths of the videos in a file tree. Folders that start with a dot are left out.
pub fn videos_in(nodes: &[FileNode], out: &mut Vec<String>) {
    for n in nodes {
        if n.dir {
            if !n.name.starts_with('.') {
                videos_in(&n.children, out);
            }
        } else if is_video(&n.name) {
            out.push(n.path.clone());
        }
    }
}

/// The folder of a path ("" for the project folder).
pub fn dir_of(rel: &str) -> &str {
    rel.rsplit_once('/').map_or("", |(d, _)| d)
}

/// The file name of a path.
pub fn base_of(rel: &str) -> &str {
    rel.rsplit_once('/').map_or(rel, |(_, b)| b)
}

/// The videos by folder, folders in name order, files in the order given. One folder only: the heads are left out by the
/// caller.
pub fn group_by_dir(videos: &[String]) -> Vec<(String, Vec<String>)> {
    let mut m: BTreeMap<String, Vec<String>> = BTreeMap::new();
    for v in videos {
        m.entry(dir_of(v).to_string()).or_default().push(v.clone());
    }
    m.into_iter().collect()
}

/// A project path as the viewer's address: spaces and the characters that end a path are escaped.
pub fn url_path(rel: &str) -> String {
    let mut s = String::with_capacity(rel.len());
    for ch in rel.chars() {
        match ch {
            ' ' => s.push_str("%20"),
            '#' => s.push_str("%23"),
            '?' => s.push_str("%3F"),
            '%' => s.push_str("%25"),
            c => s.push(c),
        }
    }
    s
}

/// `1:05.20`.
pub fn clock(t: f64) -> String {
    let t = if t.is_finite() && t > 0.0 { t } else { 0.0 };
    let m = (t / 60.0).floor();
    format!("{}:{:05.2}", m as u64, t - m * 60.0)
}

fn menu_for(
    app: gpui::Entity<SomaApp>,
    rel: String,
) -> impl Fn(PopupMenu, &mut Window, &mut Context<PopupMenu>) -> PopupMenu + 'static {
    move |menu, _w, _cx| {
        let item =
            |label: &'static str, f: fn(&mut SomaApp, &str, &mut Window, &mut Context<SomaApp>)| {
                let (app, p) = (app.clone(), rel.clone());
                PopupMenuItem::new(label).on_click(move |_, window, cx: &mut gpui::App| {
                    app.update(cx, |this, cx| f(this, &p, window, cx));
                })
            };
        menu.item(item(crate::i18n::tr("Play"), |t, p, _, cx| {
            t.video_play(p, cx)
        }))
        .item(PopupMenuItem::separator())
        .item(item(crate::i18n::tr("Rename"), |t, p, w, cx| {
            t.tree_start_rename(p, w, cx)
        }))
        .item(item(
            if cfg!(target_os = "macos") {
                crate::i18n::tr("Show in Finder")
            } else {
                crate::i18n::tr("Show in file manager")
            },
            |t, p, _, cx| t.tree_reveal(p, cx),
        ))
        .item(PopupMenuItem::separator())
        .item(item(crate::i18n::tr("Move to Trash"), |t, p, _, cx| {
            t.tree_ask_delete(p, cx)
        }))
    }
}

impl SomaApp {
    /// The project's videos (looked at again every few seconds, or at once with `force`).
    pub(super) fn video_list(&mut self, force: bool) -> Vec<String> {
        let Some(m) = &self.model else {
            return Vec::new();
        };
        let dir = m.dir.clone();
        UI.with(|u| {
            let mut u = u.borrow_mut();
            if force || u.scanned.is_none_or(|t| t.elapsed() > RESCAN) {
                let mut out = Vec::new();
                videos_in(&list_files(&dir), &mut out);
                u.files = out;
                u.scanned = Some(Instant::now());
            }
            u.files.clone()
        })
    }

    /// Plays a video of the project in the viewer.
    pub(super) fn video_play(&mut self, rel: &str, cx: &mut Context<Self>) {
        self.ext_send(
            cx,
            ViewerMessage::Raw(json!({
                "type": "video_show", "url": model_url(&url_path(rel)), "rel": rel, "name": base_of(rel),
            })),
        );
    }

    fn video_cmd(&mut self, msg: Value, cx: &mut Context<Self>) {
        self.ext_send(cx, ViewerMessage::Raw(msg));
    }

    /// The "Videos" section of the Animation panel: rows by folder, and the transport of the one that plays.
    pub(super) fn videos_section(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let videos = self.video_list(false);
        let mut col = div().flex().flex_col().gap(px(2.)).pt(px(8.));
        let state = super::viewer_tools::video_state().filter(|s| s["open"] == true);
        let playing_rel = state
            .as_ref()
            .and_then(|s| s["rel"].as_str())
            .unwrap_or("")
            .to_string();
        if videos.is_empty() {
            return col
                .child(div().text_size(px(11.)).text_color(c(TX3)).child(
                    crate::i18n::tr("No videos yet. The agent makes them with soma render (skill \"Animation and video\"); they appear here and play in the viewer."),
                ))
                .into_any_element();
        }
        let groups = group_by_dir(&videos);
        let one_dir = groups.len() == 1;
        col = col.child(
            div()
                .flex()
                .gap(px(6.))
                .text_size(px(10.5))
                .font_weight(FontWeight::SEMIBOLD)
                .text_color(c(TX3))
                .child(crate::tf!("VIDEOS {}", videos.len()))
                .child(if one_dir {
                    format!(
                        "{}/",
                        if groups[0].0.is_empty() {
                            "."
                        } else {
                            &groups[0].0
                        }
                    )
                } else {
                    String::new()
                }),
        );
        if let Some(s) = &state {
            let playing = s["playing"] == true;
            let t = s["t"].as_f64().unwrap_or(0.0);
            let dur = s["duration"].as_f64().unwrap_or(0.0);
            col = col.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(6.))
                    .px(px(6.))
                    .py(px(4.))
                    .rounded(px(6.))
                    .bg(c(S3))
                    .child(
                        tool_btn("vid-play", if playing { "pause" } else { "play" }).on_click(
                            cx.listener(move |this, _: &ClickEvent, _, cx| {
                                this.video_cmd(
                                json!({"type": if playing { "video_pause" } else { "video_play" }}),
                                cx,
                            )
                            }),
                        ),
                    )
                    .child(tool_btn("vid-back", "stepback").on_click(cx.listener(
                        |this, _: &ClickEvent, _, cx| {
                            this.video_cmd(json!({"type": "video_step", "dir": -1}), cx)
                        },
                    )))
                    .child(tool_btn("vid-fwd", "right").on_click(cx.listener(
                        |this, _: &ClickEvent, _, cx| {
                            this.video_cmd(json!({"type": "video_step", "dir": 1}), cx)
                        },
                    )))
                    .child(
                        div()
                            .flex_1()
                            .text_size(px(11.5))
                            .text_color(c(TX2))
                            .child(format!("{} / {}", clock(t), clock(dur))),
                    )
                    .child(tool_btn("vid-close", "x").on_click(cx.listener(
                        |this, _: &ClickEvent, _, cx| {
                            this.video_cmd(json!({"type": "video_hide"}), cx)
                        },
                    ))),
            );
            if let Some(e) = s["error"].as_str().filter(|e| !e.is_empty()) {
                col = col.child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(crate::theme::ERR))
                        .child(e.to_string()),
                );
            }
        }
        let app = cx.entity();
        let mut idx = 0usize;
        for (dir, list) in groups {
            if !one_dir {
                let open = UI.with(|u| !u.borrow().closed.contains(&dir));
                let d = dir.clone();
                col = col.child(
                    div()
                        .id(("vid-dir", idx))
                        .flex()
                        .items_center()
                        .gap(px(6.))
                        .px(px(4.))
                        .py(px(3.))
                        .rounded(px(5.))
                        .cursor_pointer()
                        .hover(|x| x.bg(c(S3)))
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(icon(if open { "down" } else { "right" }, 12.))
                        .child(icon("folder", 14.))
                        .child(format!("{}/", if dir.is_empty() { "." } else { &dir }))
                        .child(div().flex_1())
                        .child(
                            div()
                                .text_size(px(11.))
                                .text_color(c(TX3))
                                .child(list.len().to_string()),
                        )
                        .on_click(cx.listener(move |_, _: &ClickEvent, _, cx| {
                            UI.with(|u| {
                                let mut u = u.borrow_mut();
                                if !u.closed.remove(&d) {
                                    u.closed.insert(d.clone());
                                }
                            });
                            cx.notify();
                        })),
                );
                idx += 1;
                if !open {
                    continue;
                }
            }
            for rel in list {
                let on = rel == playing_rel;
                let r = rel.clone();
                let row = div()
                    .id(("vid-row", idx))
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .pl(px(if one_dir { 4. } else { 20. }))
                    .pr(px(4.))
                    .py(px(4.))
                    .rounded(px(5.))
                    .cursor_pointer()
                    .when(on, |x| x.bg(c(S3)))
                    .hover(|x| x.bg(c(S3)))
                    .text_size(px(12.5))
                    .text_color(if on { c(ACC_TX) } else { c(TX) })
                    .child(icon("f-video", 16.))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .child(div().child(base_of(&rel).to_string()))
                            .when(one_dir, |x| {
                                x.child(div().text_size(px(10.5)).text_color(c(TX3)).child(
                                    format!(
                                        "{}/",
                                        if dir_of(&rel).is_empty() {
                                            "."
                                        } else {
                                            dir_of(&rel)
                                        }
                                    ),
                                ))
                            }),
                    )
                    .on_click(
                        cx.listener(move |this, _: &ClickEvent, _, cx| this.video_play(&r, cx)),
                    )
                    .context_menu(menu_for(app.clone(), rel.clone()));
                col = col.child(row);
                idx += 1;
            }
        }
        col.into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn node(path: &str, dir: bool, kids: Vec<FileNode>) -> FileNode {
        FileNode {
            name: path.rsplit('/').next().unwrap().into(),
            path: path.into(),
            dir,
            children: kids,
        }
    }

    #[test]
    fn video_files_are_found_by_extension_in_visible_folders() {
        let tree = vec![
            node("model.py", false, vec![]),
            node(
                "renders",
                true,
                vec![
                    node("renders/a.MP4", false, vec![]),
                    node("renders/b.png", false, vec![]),
                ],
            ),
            node(".soma", true, vec![node(".soma/x.mp4", false, vec![])]),
            node("clip.webm", false, vec![]),
        ];
        let mut out = Vec::new();
        videos_in(&tree, &mut out);
        assert_eq!(out, vec!["renders/a.MP4", "clip.webm"]);
        assert!(is_video("x.mov") && is_video("x.m4v") && !is_video("x.mp3"));
    }

    #[test]
    fn videos_group_by_folder_in_name_order() {
        let v: Vec<String> = ["renders/b.mp4", "a.mp4", "renders/a.mp4", "anim/x.mp4"]
            .map(String::from)
            .to_vec();
        let g = group_by_dir(&v);
        assert_eq!(
            g,
            vec![
                ("".to_string(), vec!["a.mp4".to_string()]),
                ("anim".to_string(), vec!["anim/x.mp4".to_string()]),
                (
                    "renders".to_string(),
                    vec!["renders/b.mp4".to_string(), "renders/a.mp4".to_string()]
                ),
            ]
        );
        assert_eq!(dir_of("renders/a.mp4"), "renders");
        assert_eq!(base_of("renders/a.mp4"), "a.mp4");
        assert_eq!(dir_of("a.mp4"), "");
    }

    #[test]
    fn the_address_of_a_video_escapes_what_ends_a_path() {
        assert_eq!(
            url_path("renders/my clip #1.mp4"),
            "renders/my%20clip%20%231.mp4"
        );
        assert_eq!(url_path("a?b%.mp4"), "a%3Fb%25.mp4");
    }

    #[test]
    fn the_clock_runs_in_minutes_and_hundredths() {
        assert_eq!(clock(65.2), "1:05.20");
        assert_eq!(clock(0.0), "0:00.00");
        assert_eq!(clock(f64::NAN), "0:00.00");
    }
}
