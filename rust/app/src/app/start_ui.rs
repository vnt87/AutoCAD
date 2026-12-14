//! The start page and the questions around it (`renderer/main.ts` `showStart`, `index.html` `#start`): Recent with a filter,
//! badges, the bin and thumbnails; the agents found on this computer; two large cards when there is no model yet; the
//! tutorial card with its video; the update label; Help and Settings; a way back to the open model.
//!
//! The logo opens the start page while the model stays open (`keys.show_start`): nothing is closed, "Back to the model" and a click on
//! the card marked "Open" return to it. Everything this module draws over the viewer counts in `covers`, because the viewer
//! is a native webview that paints over GPUI (see `SomaApp::overlay_open`).
//!
//! The loading card, the questions of "Open folder", "Remove" and the CadQuery export, and the build pill's menus are drawn
//! here too, so one place decides what hides the viewer. The work behind them is in `project_ops.rs`.

use super::*;
use crate::icons::icon;
use crate::theme::{
    ACC, ACC_TX, BG, ERR, LINE, LINE2, OK, S1, S2, S3, TX, TX2, TX3, WARN, acc_line, acc_tint, c,
    ca,
};
use gpui::{FontWeight, MouseButton};
use soma_core::agents::{KnownAgent, detect_agents};
use soma_core::cqio::CqMade;
use soma_core::folders::FolderPlan;
use soma_core::updates::{UpdateInfo, UpdateState};
use std::sync::Mutex;
use std::sync::atomic::AtomicBool;

/// The video of the tutorial: only a link that opens in the browser (no embedded video: network and privacy).
pub const TUTORIAL_VIDEO: &str = "https://www.youtube.com/watch?v=9NlayaSF0Gc";

/// What the loading card shows. Shared with the thread that creates the model, which pushes the steps.
#[derive(Debug, Clone)]
pub struct LoadState {
    pub title: String,
    pub note: String,
    pub file: String,
    pub step: String,
    /// Every step since the start (the self test reads them: short steps pass between two redraws).
    pub steps: Vec<String>,
    pub started: std::time::Instant,
}

pub type SharedLoad = Arc<Mutex<LoadState>>;

impl LoadState {
    pub fn new(title: &str, note: &str, file: &str) -> SharedLoad {
        Arc::new(Mutex::new(Self {
            title: title.into(),
            note: note.into(),
            file: file.into(),
            step: String::new(),
            steps: Vec::new(),
            started: std::time::Instant::now(),
        }))
    }

    pub fn push(state: &SharedLoad, step: &str) {
        if let Ok(mut s) = state.lock() {
            s.step = step.into();
            s.steps.push(step.into());
        }
    }
}

/// A question the person answers before something is written, replaced or removed.
pub enum StartDialog {
    /// "Open folder": the folder has other scripts but no `model.py`.
    FolderEntry { dir: PathBuf, scripts: Vec<String> },
    /// "Open folder": what is created and what is changed, with Cancel.
    FolderPlan { plan: FolderPlan },
    /// Remove a model from the list.
    Remove {
        id: String,
        title: String,
        message: String,
        detail: String,
        folder: bool,
    },
    /// Export as CadQuery: files exist already.
    CqReplace {
        made: CqMade,
        plan: Vec<(PathBuf, PathBuf)>,
        dest: PathBuf,
        names: Vec<String>,
    },
    /// The list of project problems (the badge in the top bar).
    Problems,
}

#[derive(Default)]
pub struct StartUi {
    pub filter: Option<Entity<InputState>>,
    /// The agents found on this computer: `None` until the search ran (it runs once, in the background).
    pub agents: Option<Vec<(KnownAgent, bool)>>,
    pub agents_started: bool,
    pub update: Option<UpdateInfo>,
    pub update_started: bool,
    pub loading: Option<SharedLoad>,
    /// The steps of the last loading card (kept after it closed, for the self test).
    pub last_steps: Vec<String>,
    pub dialog: Option<StartDialog>,
    pub problems: Vec<String>,
    /// The build pill (project_ops.rs).
    pub build_menu: bool,
    pub cancel: Arc<AtomicBool>,
    pub stale: bool,
    pub last_log: String,
    pub last_error: Option<String>,
    /// A build went through the cancel path (the pill says so).
    pub cancelled: bool,
    pub installing: Arc<AtomicBool>,
    pub selftest: u8,
    pub selftest_started: bool,
    pub selftest_note: String,
    pub handle: Option<gpui::AnyWindowHandle>,
    pub ticks: u32,
    /// The boot card over the window while a model given at start loads (project_ops.rs).
    pub boot: bool,
    pub boot_at: Option<std::time::Instant>,
}

/// A tooltip with this text.
pub fn tip(
    text: impl Into<SharedString>,
) -> impl Fn(&mut Window, &mut App) -> gpui::AnyView + 'static {
    let t: SharedString = text.into();
    move |window, cx| gpui_component::tooltip::Tooltip::new(t.clone()).build(window, cx)
}

/// "3 min ago", "yesterday", "2 weeks ago": how long ago `modified_ms` was, for the cards.
pub fn ago_text(modified_ms: f64, now_ms: f64) -> String {
    let secs = ((now_ms - modified_ms) / 1000.0).max(0.0) as i64;
    let n = |d: i64| d;
    match secs {
        0..=59 => crate::i18n::tr("just now").into(),
        60..=3599 => crate::tf!("{} min ago", n(secs / 60)),
        3600..=86399 => match secs / 3600 {
            1 => crate::tf!("{} hour ago", 1),
            h => crate::tf!("{} hours ago", h),
        },
        86400..=172799 => crate::i18n::tr("yesterday").into(),
        172800..=1_209_599 => crate::tf!("{} days ago", secs / 86400),
        1_209_600..=5_183_999 => crate::tf!("{} weeks ago", secs / 604_800),
        _ => match secs / 2_592_000 {
            1 => crate::tf!("{} month ago", 1),
            m => crate::tf!("{} months ago", m),
        },
    }
}

/// Does `name` match what was typed in the filter? Case does not matter, an empty filter matches everything.
pub fn matches_filter(name: &str, query: &str) -> bool {
    let q = query.trim().to_lowercase();
    q.is_empty() || name.to_lowercase().contains(&q)
}

fn now_ms() -> f64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_or(0.0, |d| d.as_secs_f64() * 1000.0)
}

impl SomaApp {
    /// Is the start page shown: no model, or the logo was clicked.
    pub(super) fn show_start(&self) -> bool {
        self.model.is_none() || self.keys.show_start
    }

    /// Anything of this module that is drawn over the viewer area.
    pub(super) fn start_covers(&self) -> bool {
        self.start_ui.loading.is_some()
            || self.start_ui.boot
            || self.start_ui.dialog.is_some()
            || self.start_ui.build_menu
    }

    /// Back to the open model.
    pub(super) fn leave_home(&mut self, cx: &mut Context<Self>) {
        self.keys.show_start = false;
        cx.notify();
    }

    /// Called from `render` (it has the window): the filter field, and the development self test of this module.
    pub(super) fn start_prepare(&mut self, window: &mut Window, cx: &mut Context<Self>) {
        self.start_ui.handle = Some(window.window_handle());
        if self.start_ui.filter.is_none() {
            let input =
                cx.new(|cx| InputState::new(window, cx).placeholder(crate::i18n::tr("Filter ...")));
            cx.subscribe_in(&input, window, |_, _, ev: &InputEvent, _, cx| {
                if matches!(ev, InputEvent::Change) {
                    cx.notify();
                }
            })
            .detach();
            self.start_ui.filter = Some(input);
        }
        // the self test steps from a timer, not from the frames: an invisible window may not repaint
        if super::start_selftest::on() && !self.start_ui.selftest_started {
            self.start_ui.selftest_started = true;
            cx.spawn_in(window, async move |this, cx| {
                loop {
                    cx.background_executor()
                        .timer(std::time::Duration::from_millis(250))
                        .await;
                    if this
                        .update_in(cx, |this, window, cx| this.start_selftest(window, cx))
                        .is_err()
                    {
                        break;
                    }
                }
            })
            .detach();
        }
    }

    /// Ten times a second from the poll: the loading card counts seconds, the agents are searched once, the update check runs
    /// once (only when the setting allows it), the build pill learns that the code changed while auto build is off.
    pub(super) fn start_tick(&mut self, cx: &mut Context<Self>) {
        self.start_ui.ticks = self.start_ui.ticks.wrapping_add(1);
        if self.start_ui.loading.is_some() && self.start_ui.ticks % 5 == 0 {
            cx.notify();
        }
        if self.start_ui.selftest > 0
            && self.start_ui.selftest < 200
            && self.start_ui.ticks % 2 == 0
        {
            cx.notify();
        }
        self.build_stale_tick(cx);
        if !self.show_start() {
            return;
        }
        if !self.start_ui.agents_started {
            self.start_ui.agents_started = true;
            cx.spawn(async move |this, cx| {
                let found = cx
                    .background_executor()
                    .spawn(async { detect_agents() })
                    .await;
                let _ = this.update(cx, |this, cx| {
                    this.start_ui.agents = Some(found);
                    cx.notify();
                });
            })
            .detach();
        }
        if !self.start_ui.update_started {
            self.start_ui.update_started = true;
            self.start_check_update(cx);
        }
    }

    /// The update label: once per session, and only when `updateCheck` is on (nothing goes out otherwise).
    fn start_check_update(&mut self, cx: &mut Context<Self>) {
        let enabled =
            soma_core::settings::read_settings(&self.ws.dirs).settings["start"]["updateCheck"]
                .as_bool()
                .unwrap_or(true);
        if !enabled || std::env::var_os("SOMA_SELFTEST").is_some() {
            return;
        }
        cx.spawn(async move |this, cx| {
            let info = cx
                .background_executor()
                .spawn(async move { super::project_ops::fetch_update_info(true) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.start_ui.update = Some(info);
                cx.notify();
            });
        })
        .detach();
    }

    // ---- the page ----

    pub(super) fn start_page_ui(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let query = self
            .start_ui
            .filter
            .as_ref()
            .map(|f| f.read(cx).value().to_string())
            .unwrap_or_default();
        let current = self.model.as_ref().map(|m| m.id.clone());
        let now = now_ms();
        let total = self.projects.len();
        let mut recent = div().flex().flex_col().gap(px(6.)).w_full();
        let mut shown = 0;
        let thumbs = self.ws.dirs.thumbnails();
        for (i, p) in self.projects.iter().enumerate() {
            if !matches_filter(&p.name, &query) {
                continue;
            }
            shown += 1;
            let id = p.id.clone();
            let is_current = current.as_deref() == Some(p.id.as_str());
            let when = if p.folder.is_some() {
                if p.missing {
                    String::new()
                } else {
                    crate::tf!("changed {}", ago_text(p.modified, now))
                }
            } else if p.saved {
                crate::tf!("changed {}", ago_text(p.modified, now))
            } else {
                ago_text(p.modified, now)
            };
            let thumb_file = thumbs.join(format!("{}.jpg", p.id));
            let thumb = div()
                .flex_none()
                .w(px(64.))
                .h(px(48.))
                .rounded(px(5.))
                .bg(c(S2))
                .border_1()
                .border_color(c(LINE))
                .overflow_hidden()
                .flex()
                .items_center()
                .justify_center()
                .text_color(c(TX3))
                .child(if thumb_file.is_file() {
                    gpui::img(thumb_file)
                        .size_full()
                        .object_fit(gpui::ObjectFit::Cover)
                        .into_any_element()
                } else {
                    icon("cube", 24.).into_any_element()
                });
            let tag = |t: &str, color: u32| {
                div()
                    .px(px(6.))
                    .rounded(px(4.))
                    .text_size(px(11.))
                    .text_color(c(color))
                    .bg(ca(color, 0.14))
                    .child(t.to_string())
            };
            let mut sub = div()
                .flex()
                .items_center()
                .gap(px(8.))
                .text_size(px(12.))
                .text_color(c(TX3));
            if p.folder.is_some() {
                sub = sub.child(tag(crate::i18n::tr("Folder"), VIO_TAG));
            }
            if !when.is_empty() {
                sub = sub.child(div().child(when));
            }
            if !p.saved {
                sub = sub.child(
                    div()
                        .text_color(c(WARN))
                        .child(crate::i18n::tr("never saved")),
                );
            }
            if p.missing {
                sub = sub.child(
                    div()
                        .text_color(c(WARN))
                        .child(crate::i18n::tr("folder missing")),
                );
            }
            let rm_id = p.id.clone();
            let rm_title = match &p.folder {
                Some(_) => crate::tf!(
                    "Remove \u{201c}{}\u{201d} from the list. The folder stays.",
                    p.name
                ),
                None => crate::tf!("Remove \u{201c}{}\u{201d} from this computer", p.name),
            };
            let row = div()
                .id(("recent", i))
                .w_full()
                .p(px(8.))
                .flex()
                .items_center()
                .gap(px(12.))
                .rounded(px(8.))
                .border_1()
                .border_color(if is_current { acc_line() } else { c(LINE) })
                .bg(if is_current { acc_tint() } else { c(S1) })
                .cursor_pointer()
                .hover(|d| d.bg(c(S2)))
                .child(thumb)
                .child(
                    div()
                        .flex_1()
                        .min_w_0()
                        .flex()
                        .flex_col()
                        .gap(px(3.))
                        .child(
                            div()
                                .truncate()
                                .text_size(px(14.))
                                .font_weight(FontWeight::MEDIUM)
                                .child(p.name.clone()),
                        )
                        .child(sub),
                )
                .when(is_current, |d| d.child(tag(crate::i18n::tr("Open"), ACC)))
                .on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                    if current_is(this, &id) {
                        this.leave_home(cx);
                    } else {
                        this.open_model(&id, window, cx);
                    }
                }));
            let bin = (!is_current).then(|| {
                div()
                    .id(("recent-rm", i))
                    .flex_none()
                    .size(px(30.))
                    .flex()
                    .items_center()
                    .justify_center()
                    .rounded(px(6.))
                    .cursor_pointer()
                    .text_color(c(TX3))
                    .hover(|d| d.bg(c(S3)).text_color(c(ERR)))
                    .tooltip(super::start_ui::tip(rm_title))
                    .child(icon("trash", 15.))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.remove_model_clicked(&rm_id, cx)
                    }))
            });
            recent = recent.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(4.))
                    .child(div().flex_1().min_w_0().child(row))
                    .children(bin),
            );
        }
        if total > 0 && shown == 0 {
            recent = recent.child(
                div()
                    .py(px(8.))
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("No model matches the filter.")),
            );
        }

        let open_name = self.model.as_ref().map(|m| m.name.clone());
        let tutorial = self.tutorial_card_ui(cx);
        let agents = self.agents_strip(cx);
        let update = self.update_pill(cx);
        let has_models = total > 0;

        let big = |id: &'static str, ic: &str, title: &str, sub: &str| {
            div()
                .id(id)
                .flex_1()
                .p(px(18.))
                .flex()
                .flex_col()
                .gap(px(8.))
                .rounded(px(10.))
                .border_1()
                .border_color(c(LINE2))
                .bg(c(S1))
                .cursor_pointer()
                .hover(|d| d.bg(c(S2)).border_color(acc_line()))
                .child(div().text_color(c(ACC)).child(icon(ic, 26.)))
                .child(
                    div()
                        .text_size(px(15.))
                        .font_weight(FontWeight::SEMIBOLD)
                        .child(title.to_string()),
                )
                .child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(sub.to_string()),
                )
        };

        let mut col = div()
            .w(px(640.))
            .max_w_full()
            .px(px(16.))
            .py(px(48.))
            .flex()
            .flex_col()
            .gap(px(18.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(12.))
                    .child(div().text_color(c(ACC)).child(icon("logo", 30.)))
                    .child(
                        div()
                            .text_size(px(22.))
                            .font_weight(FontWeight::SEMIBOLD)
                            .child(crate::i18n::tr("LazyCAD")),
                    )
                    .child(
                        div()
                            .text_size(px(12.))
                            .text_color(c(TX3))
                            .child(SOMA_VERSION),
                    )
                    .children(update),
            )
            .child(div().text_color(c(TX2)).child(crate::i18n::tr(
                "Design 3D models in CadQuery together with an agent.",
            )));
        if let Some(name) = open_name {
            col = col.child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .child(
                        Button::new("sp-back")
                            .small()
                            .primary()
                            .label(crate::i18n::tr("Back to the model"))
                            .on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| this.leave_home(cx)),
                            ),
                    )
                    .child(div().text_size(px(12.)).text_color(c(TX3)).child(name)),
            );
        }
        if has_models {
            col = col.child(
                div()
                    .flex()
                    .flex_wrap()
                    .gap(px(8.))
                    .child(
                        Button::new("sp-new")
                            .primary()
                            .label(crate::i18n::tr("New model"))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.new_model(window, cx)
                            })),
                    )
                    .child(
                        Button::new("sp-cq")
                            .label(crate::i18n::tr("From CadQuery script ..."))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.new_from_cadquery(window, cx)
                            })),
                    )
                    .child(
                        Button::new("sp-open")
                            .label(crate::i18n::tr("Open file ..."))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.open_file_dialog(window, cx)
                            })),
                    )
                    .child(
                        Button::new("sp-folder")
                            .label(crate::i18n::tr("Open folder ..."))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                this.open_folder_dialog(window, cx)
                            })),
                    ),
            );
        } else {
            // Without models two large cards show the way, with models Recent is the main content
            col = col
                .child(
                    div()
                        .flex()
                        .gap(px(12.))
                        .child(
                            big(
                                "sp-empty-new",
                                "plus",
                                crate::i18n::tr("New model"),
                                crate::i18n::tr(
                                    "Start from a box with a lid. Tell the agent what to change.",
                                ),
                            )
                            .on_click(cx.listener(
                                |this, _: &ClickEvent, window, cx| this.new_model(window, cx),
                            )),
                        )
                        .child(
                            big(
                                "sp-empty-open",
                                "folder",
                                crate::i18n::tr("Open a model"),
                                crate::i18n::tr(
                                    "A .soma file, or a folder with your own CadQuery code.",
                                ),
                            )
                            .on_click(cx.listener(
                                |this, _: &ClickEvent, window, cx| {
                                    this.open_file_dialog(window, cx)
                                },
                            )),
                        ),
                )
                .child(
                    div()
                        .flex()
                        .flex_wrap()
                        .gap(px(8.))
                        .child(
                            Button::new("sp-empty-cq")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("New from a CadQuery script ..."))
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.new_from_cadquery(window, cx)
                                })),
                        )
                        .child(
                            Button::new("sp-empty-folder")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("Open folder ..."))
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.open_folder_dialog(window, cx)
                                })),
                        ),
                );
        }
        col = col.children(tutorial).child(agents);
        if has_models {
            let filter = self
                .start_ui
                .filter
                .as_ref()
                .map(|f| Input::new(f).small().w(px(200.)).into_any_element());
            col = col
                .child(
                    div()
                        .flex()
                        .items_center()
                        .gap(px(8.))
                        .child(
                            div()
                                .text_size(px(12.))
                                .text_color(c(TX3))
                                .font_weight(FontWeight::MEDIUM)
                                .child(crate::i18n::tr("Recent")),
                        )
                        .child(
                            div()
                                .text_size(px(12.))
                                .text_color(c(TX3))
                                .child(total.to_string()),
                        )
                        .child(div().flex_1())
                        .children(filter),
                )
                .child(recent);
        }
        col = col.child(
            div()
                .flex()
                .gap(px(8.))
                .pt(px(8.))
                .child(
                    Button::new("sp-help")
                        .small()
                        .ghost()
                        .label(crate::i18n::tr("Help"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.keys.show_start = false;
                            this.settings_open = false;
                            this.page = Some(panels::Page::Help);
                            cx.notify();
                        })),
                )
                .child(
                    Button::new("sp-settings")
                        .small()
                        .ghost()
                        .label(crate::i18n::tr("Settings"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            this.keys.show_start = false;
                            this.page = None;
                            this.settings_open = true;
                            cx.notify();
                        })),
                ),
        );
        div()
            .id("start")
            .size_full()
            .overflow_y_scroll()
            .bg(c(BG))
            .flex()
            .justify_center()
            .child(col)
            .into_any_element()
    }

    /// "New to LazyCAD?": the tutorial with its example model, the video, and "Got it" to hide the card for good.
    fn tutorial_card_ui(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let show =
            soma_core::settings::read_settings(&self.ws.dirs).settings["start"]["tutorialCard"]
                .as_bool()
                .unwrap_or(true);
        if !show {
            return None;
        }
        Some(
            div()
                .p(px(14.))
                .flex()
                .flex_col()
                .gap(px(8.))
                .rounded(px(10.))
                .border_1()
                .border_color(c(LINE2))
                .bg(c(S1))
                .child(div().font_weight(FontWeight::SEMIBOLD).child(crate::i18n::tr("New to LazyCAD?")))
                .child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX2))
                        .child(crate::i18n::tr("A short tutorial on an example model: the 3D view, the agent, the code, the history. About two minutes.")),
                )
                .child(
                    div()
                        .flex()
                        .gap(px(8.))
                        .child(
                            Button::new("tour-start")
                                .small()
                                .primary()
                                .label(crate::i18n::tr("Start tutorial"))
                                .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                    this.start_tutorial(window, cx)
                                })),
                        )
                        .child(
                            Button::new("tour-video")
                                .small()
                                .label(crate::i18n::tr("Watch video"))
                                .on_click(cx.listener(|_, _: &ClickEvent, _, cx| cx.open_url(TUTORIAL_VIDEO))),
                        )
                        .child(
                            Button::new("tour-dismiss")
                                .small()
                                .ghost()
                                .label(crate::i18n::tr("Got it"))
                                .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                                    this.set_setting(serde_json::json!({"start": {"tutorialCard": false}}), cx);
                                })),
                        ),
                )
                .into_any_element(),
        )
    }

    /// The agents found on this computer, found ones first (like the agent menu): a dot, the name, the command.
    fn agents_strip(&mut self, _cx: &mut Context<Self>) -> AnyElement {
        let mut head = div().flex().items_center().gap(px(8.)).child(
            div()
                .text_size(px(12.))
                .text_color(c(TX3))
                .font_weight(FontWeight::MEDIUM)
                .child(crate::i18n::tr("Agents")),
        );
        let mut row = div().flex().flex_wrap().gap(px(6.));
        match &self.start_ui.agents {
            None => {
                head = head.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("looking ...")),
                );
            }
            Some(list) => {
                let found = list.iter().filter(|(_, f)| *f).count();
                head = head.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(crate::tf!("{} of {} found", found, list.len())),
                );
                let mut sorted: Vec<&(KnownAgent, bool)> =
                    list.iter().filter(|(_, f)| *f).collect();
                sorted.extend(list.iter().filter(|(_, f)| !*f));
                for (a, f) in sorted {
                    row = row.child(
                        div()
                            .flex()
                            .items_center()
                            .gap(px(6.))
                            .px(px(9.))
                            .h(px(26.))
                            .rounded(px(13.))
                            .border_1()
                            .border_color(c(LINE2))
                            .text_size(px(12.))
                            .text_color(c(if *f { TX } else { TX3 }))
                            .child(div().size(px(7.)).rounded_full().bg(c(if *f {
                                OK
                            } else {
                                TX3
                            })))
                            .child(a.label)
                            .child(div().text_color(c(TX3)).child(if *f {
                                a.command
                            } else {
                                crate::i18n::tr("not installed")
                            })),
                    );
                }
            }
        }
        div()
            .flex()
            .flex_col()
            .gap(px(8.))
            .child(head)
            .child(row)
            .child(
                div()
                    .text_size(px(11.))
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("LazyCAD only finds them, it installs nothing. Any other command line agent starts in an empty terminal.")),
            )
            .into_any_element()
    }

    /// The pill next to the version: a newer release (opens the release page), or that the check failed. Nothing when current.
    fn update_pill(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let info = self.start_ui.update.clone()?;
        let (label, color) = match &info.state {
            UpdateState::Newer => (
                crate::tf!("{} available", info.latest.clone().unwrap_or_default()),
                ACC_TX,
            ),
            UpdateState::Error(_) => (crate::i18n::tr("Update check failed").to_string(), WARN),
            _ => return None,
        };
        let url = info.url.clone();
        let tip = match &info.state {
            UpdateState::Error(e) => e.clone(),
            _ => crate::tf!(
                "Opens the release page: download and install it there, your models stay. You have {}.",
                info.current
            ),
        };
        Some(
            div()
                .id("start-update")
                .px(px(8.))
                .h(px(22.))
                .flex()
                .items_center()
                .gap(px(5.))
                .rounded(px(11.))
                .border_1()
                .border_color(ca(color, 0.5))
                .bg(ca(color, 0.1))
                .text_size(px(11.))
                .text_color(c(color))
                .cursor_pointer()
                .tooltip(super::start_ui::tip(tip))
                .child(icon(
                    if matches!(info.state, UpdateState::Newer) {
                        "arrowup"
                    } else {
                        "alert"
                    },
                    12.,
                ))
                .child(label)
                .on_click(cx.listener(move |_, _: &ClickEvent, _, cx| cx.open_url(&url)))
                .into_any_element(),
        )
    }

    // ---- what is drawn over the window ----

    /// The loading card, a question, or the build pill's menu: whichever is open. Drawn over everything.
    pub(super) fn start_overlay(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        if let Some(l) = self.start_ui.loading.clone() {
            return Some(self.loading_card(&l));
        }
        if self.start_ui.dialog.is_some() {
            return Some(self.start_dialog_view(cx));
        }
        if self.start_ui.build_menu {
            return Some(self.build_menu_view(cx));
        }
        None
    }

    fn loading_card(&self, l: &SharedLoad) -> AnyElement {
        let s = l.lock().map(|g| g.clone()).ok();
        let Some(s) = s else {
            return div().into_any_element();
        };
        let secs = s.started.elapsed().as_secs();
        div()
            .id("loading")
            .absolute()
            .inset_0()
            .bg(c(BG))
            .flex()
            .flex_col()
            .items_center()
            .justify_center()
            .gap(px(14.))
            .occlude()
            .child(div().text_color(c(ACC)).child(icon("logo", 44.)))
            .child(
                div()
                    .text_size(px(18.))
                    .font_weight(FontWeight::SEMIBOLD)
                    .child(s.title),
            )
            .child(
                div()
                    .flex()
                    .items_center()
                    .gap(px(8.))
                    .text_size(px(13.))
                    .text_color(c(TX2))
                    .child(icon("spin", 15.))
                    .child(if s.step.is_empty() {
                        String::new()
                    } else {
                        format!("{} ...", s.step)
                    }),
            )
            .when(!s.file.is_empty(), |d| {
                d.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX))
                        .child(s.file.clone()),
                )
            })
            .child(
                div()
                    .text_size(px(12.))
                    .text_color(c(TX3))
                    .child(crate::tf!("{} s", secs)),
            )
            .when(!s.note.is_empty(), |d| {
                d.child(
                    div()
                        .text_size(px(12.))
                        .text_color(c(TX3))
                        .child(s.note.clone()),
                )
            })
            .into_any_element()
    }

    /// What the open question says: title, message, detail and its buttons (label, code, primary).
    fn dialog_text(&self) -> (String, String, String, Vec<(&'static str, u8, bool)>) {
        match &self.start_ui.dialog {
            Some(StartDialog::FolderEntry { scripts, .. }) => (
                crate::i18n::tr("Open folder").into(),
                crate::i18n::tr("Which script builds the model?").into(),
                crate::tf!(
                    "The folder has no model.py, but other Python scripts ({}{}). Choose the one that builds the model (plain CadQuery with show_object or result works too), or start a new model.py from the template.",
                    scripts
                        .iter()
                        .take(5)
                        .cloned()
                        .collect::<Vec<_>>()
                        .join(", "),
                    if scripts.len() > 5 { " ..." } else { "" }
                ),
                vec![
                    (crate::i18n::tr("Choose script ..."), 0, true),
                    (crate::i18n::tr("Create model.py"), 1, false),
                    (crate::i18n::tr("Cancel"), 9, false),
                ],
            ),
            Some(StartDialog::FolderPlan { plan }) => (
                crate::i18n::tr("Open folder").into(),
                plan.message(),
                format!("{}\n\n{}", plan.dir.display(), plan.detail()),
                vec![
                    (crate::i18n::tr("Open"), 0, true),
                    (crate::i18n::tr("Cancel"), 9, false),
                ],
            ),
            Some(StartDialog::Remove {
                title,
                message,
                detail,
                ..
            }) => (
                title.clone(),
                message.clone(),
                detail.clone(),
                vec![
                    (crate::i18n::tr("Remove"), 0, true),
                    (crate::i18n::tr("Cancel"), 9, false),
                ],
            ),
            Some(StartDialog::CqReplace { names, .. }) => (
                crate::i18n::tr("Export as CadQuery").into(),
                if names.len() == 1 {
                    crate::i18n::tr("This file already exists:").into()
                } else {
                    crate::tf!("These {} files already exist:", names.len())
                },
                format!(
                    "{}{}",
                    names
                        .iter()
                        .take(10)
                        .cloned()
                        .collect::<Vec<_>>()
                        .join("\n"),
                    if names.len() > 10 {
                        crate::tf!("\n... and {} more", names.len() - 10)
                    } else {
                        String::new()
                    }
                ),
                vec![
                    (crate::i18n::tr("Replace"), 0, true),
                    (crate::i18n::tr("Cancel"), 9, false),
                ],
            ),
            Some(StartDialog::Problems) => (
                crate::i18n::tr("Project check").into(),
                crate::tf!(
                    "{} issue{} found in this model.",
                    self.start_ui.problems.len(),
                    if self.start_ui.problems.len() == 1 {
                        ""
                    } else {
                        "s"
                    }
                ),
                self.start_ui.problems.join("\n"),
                vec![(crate::i18n::tr("Close"), 9, true)],
            ),
            None => (String::new(), String::new(), String::new(), Vec::new()),
        }
    }

    fn start_dialog_view(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let (title, message, detail, buttons) = self.dialog_text();
        let mut row = div().flex().justify_end().gap(px(8.)).pt(px(6.));
        for (i, (label, code, primary)) in buttons.into_iter().enumerate() {
            let b = Button::new(("sd-btn", i)).small().label(label);
            let b = if primary { b.primary() } else { b.ghost() };
            row = row.child(
                b.on_click(cx.listener(move |this, _: &ClickEvent, window, cx| {
                    this.answer_start_dialog(code, window, cx)
                })),
            );
        }
        div()
            .id("start-dialog")
            .absolute()
            .inset_0()
            .bg(ca(0x000000, 0.45))
            .flex()
            .items_center()
            .justify_center()
            .occlude()
            .on_mouse_down(MouseButton::Left, |_, _, _| {})
            .child(
                div()
                    .w(px(480.))
                    .max_w_full()
                    .max_h(px(560.))
                    .p(px(18.))
                    .flex()
                    .flex_col()
                    .gap(px(10.))
                    .rounded(px(10.))
                    .border_1()
                    .border_color(c(LINE2))
                    .bg(c(S2))
                    .shadow_lg()
                    .child(
                        div()
                            .text_size(px(15.))
                            .font_weight(FontWeight::SEMIBOLD)
                            .child(title),
                    )
                    .child(div().text_size(px(13.)).text_color(c(TX)).child(message))
                    .child(
                        div()
                            .id("sd-detail")
                            .max_h(px(300.))
                            .overflow_y_scroll()
                            .text_size(px(12.))
                            .text_color(c(TX2))
                            .child(detail),
                    )
                    .child(row),
            )
            .into_any_element()
    }
}

/// The accent of the "Folder" tag (violet like previews: it is not the app's own storage).
const VIO_TAG: u32 = crate::theme::VIO;

fn current_is(app: &SomaApp, id: &str) -> bool {
    app.model.as_ref().is_some_and(|m| m.id == id)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ago_text_picks_a_unit() {
        let now = 10_000_000_000.0;
        assert_eq!(ago_text(now - 20_000.0, now), "just now");
        assert_eq!(ago_text(now - 5.0 * 60_000.0, now), "5 min ago");
        assert_eq!(ago_text(now - 3_600_000.0, now), "1 hour ago");
        assert_eq!(ago_text(now - 7.0 * 3_600_000.0, now), "7 hours ago");
        assert_eq!(ago_text(now - 30.0 * 3_600_000.0, now), "yesterday");
        assert_eq!(ago_text(now - 4.0 * 86_400_000.0, now), "4 days ago");
        assert_eq!(ago_text(now - 21.0 * 86_400_000.0, now), "3 weeks ago");
        assert_eq!(ago_text(now - 100.0 * 86_400_000.0, now), "3 months ago");
        // a clock that went back never gives a negative age
        assert_eq!(ago_text(now + 5_000.0, now), "just now");
    }

    #[test]
    fn the_filter_ignores_case_and_blank_input() {
        assert!(matches_filter("Bracket v2", "  bRAC "));
        assert!(matches_filter("anything", ""));
        assert!(!matches_filter("Bracket", "lid"));
    }

    #[test]
    fn load_state_keeps_every_step() {
        let l = LoadState::new("Creating", "note", "");
        LoadState::push(&l, "one");
        LoadState::push(&l, "two");
        let s = l.lock().unwrap();
        assert_eq!(s.step, "two");
        assert_eq!(s.steps, vec!["one".to_string(), "two".to_string()]);
    }
}
