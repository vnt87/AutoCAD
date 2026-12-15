//! The Settings window with its tabs (`settings.ts`, `settingspages.ts`): General, Viewer, LazyCAD AI, Skills, Shortcuts, Storage,
//! About. The logic (tab lists, shortcuts, sizes) is `soma_core::somaai_settings`; the LazyCAD AI tab is `aisettings.rs`.
//! Everything is changed one click at a time and written through `set_setting` (settings.json, backed up when it was broken).

use super::SomaApp;
use super::aisettings::SignInUi;
use crate::i18n::tr;
use crate::theme::{ACC, ERR, LINE, LINE2, OK, S1, S2, S3, TX, TX2, TX3, acc_line, acc_tint, c};
use gpui::{
    AnyElement, ClickEvent, ClipboardItem, Context, InteractiveElement as _, IntoElement,
    ParentElement, StatefulInteractiveElement as _, Styled, div, prelude::FluentBuilder as _, px,
};
use gpui_component::{
    Sizable as _,
    button::{Button, ButtonVariants as _},
    switch::Switch,
};
use soma_core::somaai_settings as pages;
use soma_core::storage::{self, StorageArea};
use std::path::PathBuf;

const REPO: &str = "https://github.com/vnt87/AutoCAD";

/// Versions for the About tab, collected in the background when the tab opens.
#[derive(Clone, Default)]
pub struct AboutData {
    pub python: Option<String>,
    pub packages: Vec<(String, String)>,
    pub git: Option<String>,
    pub agents: Vec<(&'static str, &'static str, bool)>,
}

/// One row of the Storage tab.
#[derive(Clone)]
pub struct StorageRow {
    pub id: &'static str,
    pub title: &'static str,
    pub desc: &'static str,
    pub dir: PathBuf,
    pub bytes: u64,
    pub files: u64,
}

#[derive(Default)]
pub struct SettingsUi {
    pub tab: usize,
    pub signin: Option<SignInUi>,
    pub about: Option<AboutData>,
    pub storage: Option<Vec<StorageRow>>,
    pub bridge: super::external_bridge::BridgeUi,
    selftest_step: u32,
}

/// First line of a command's output, or None when it did not run.
fn first_line(prog: &std::path::Path, args: &[&str]) -> Option<String> {
    let o = std::process::Command::new(prog).args(args).output().ok()?;
    let text = String::from_utf8_lossy(if o.stdout.is_empty() {
        &o.stderr
    } else {
        &o.stdout
    })
    .to_string();
    text.lines()
        .next()
        .map(|l| l.trim().to_string())
        .filter(|l| !l.is_empty())
}

fn collect_about() -> AboutData {
    let exe = soma_core::paths::python_exe(None);
    let version =
        first_line(&exe, &["--version"]).map(|v| v.trim_start_matches("Python ").to_string());
    let script = "import json,importlib.metadata as m\nout={}\nfor n in ['soma','cadquery','cadquery-ocp','build123d','numpy']:\n    try: out[n]=m.version(n)\n    except Exception: pass\nprint(json.dumps(out))";
    let packages = std::process::Command::new(&exe)
        .args(["-I", "-c", script])
        .output()
        .ok()
        .and_then(|o| serde_json::from_slice::<serde_json::Value>(&o.stdout).ok())
        .and_then(|v| {
            v.as_object().map(|m| {
                m.iter()
                    .filter_map(|(k, v)| v.as_str().map(|s| (k.clone(), s.to_string())))
                    .collect::<Vec<_>>()
            })
        })
        .unwrap_or_default();
    AboutData {
        python: version,
        packages,
        git: first_line(std::path::Path::new("git"), &["--version"])
            .map(|v| v.trim_start_matches("git version ").to_string()),
        agents: soma_core::agents::detect_agents()
            .into_iter()
            .map(|(a, found)| (a.label, a.command, found))
            .collect(),
    }
}

fn collect_storage(dirs: &soma_core::paths::AppDirs) -> Vec<StorageRow> {
    let somaai = dirs.user_data.join("somaai");
    let voice = dirs.user_data.join("voice");
    let area = |id: &'static str, area: StorageArea, title: &'static str, desc: &'static str| {
        let dir = storage::area_dir(dirs, area, &somaai, &voice);
        let (bytes, files) = storage::folder_size(&dir);
        StorageRow {
            id,
            title,
            desc,
            dir,
            bytes,
            files,
        }
    };
    vec![
        area(
            "workspaces",
            StorageArea::Workspaces,
            crate::i18n::tr("Models on this computer"),
            crate::i18n::tr(
                "Working folders of your models with their history and Python packages. Saved model files (.soma) are elsewhere and not counted.",
            ),
        ),
        area(
            "backups",
            StorageArea::Backups,
            crate::i18n::tr("Backups"),
            crate::i18n::tr(
                "Replaced working folders and earlier versions of files and skills. LazyCAD never deletes them: remove what you no longer need in the folder.",
            ),
        ),
        area(
            "previews",
            StorageArea::Previews,
            crate::i18n::tr("Preview cache"),
            crate::i18n::tr(
                "Older versions from the history, prepared for viewing. Created again when needed.",
            ),
        ),
        area(
            "thumbnails",
            StorageArea::Thumbnails,
            crate::i18n::tr("Start page pictures"),
            crate::i18n::tr("Pictures of your models on the start page."),
        ),
        area(
            "skills",
            StorageArea::Skills,
            crate::i18n::tr("Your skills"),
            crate::i18n::tr("Skills you wrote or changed."),
        ),
        area(
            "somaai",
            StorageArea::Somaai,
            crate::i18n::tr("LazyCAD AI"),
            crate::i18n::tr("pi's folder: sign-ins, settings and conversations."),
        ),
        area(
            "logs",
            StorageArea::Logs,
            crate::i18n::tr("Logs"),
            crate::i18n::tr("What the app wrote down while it ran."),
        ),
    ]
}

impl SomaApp {
    pub(super) fn select_settings_tab(&mut self, i: usize, cx: &mut Context<Self>) {
        self.settings_ui.tab = i.min(pages::TABS.len() - 1);
        match pages::TABS[self.settings_ui.tab] {
            "About" | "General" if self.settings_ui.about.is_none() => {
                cx.spawn(async move |this, cx| {
                    let about = cx
                        .background_executor()
                        .spawn(async { collect_about() })
                        .await;
                    let _ = this.update(cx, |this, cx| {
                        this.settings_ui.about = Some(about);
                        cx.notify();
                    });
                })
                .detach();
            }
            "Storage" => self.reload_storage(cx),
            _ => {}
        }
        cx.notify();
    }

    fn reload_storage(&mut self, cx: &mut Context<Self>) {
        let dirs = self.ws.dirs.clone();
        cx.spawn(async move |this, cx| {
            let rows = cx
                .background_executor()
                .spawn(async move { collect_storage(&dirs) })
                .await;
            let _ = this.update(cx, |this, cx| {
                this.settings_ui.storage = Some(rows);
                cx.notify();
            });
        })
        .detach();
    }

    /// Called ten times a second with the other pollers.
    pub(super) fn settings_tick(&mut self, cx: &mut Context<Self>) {
        self.signin_tick(cx);
        self.bridge_tick(cx);
        if self.selftest_log.is_some() && std::env::var_os("SOMA_SELFTEST_SETTINGS").is_some() {
            self.settings_selftest(cx);
        }
    }

    /// Development self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_SETTINGS=1 SOMA_SELFTEST_SECS=8`): opens every Settings tab
    /// so each one renders (a panic in a view would end the run), then asks the connection service for its status like
    /// an external agent would. Logged as "Settings: ..." lines.
    fn settings_selftest(&mut self, cx: &mut Context<Self>) {
        use std::io::Write as _;
        let log = |app: &Self, text: String| {
            if let Some(path) = &app.selftest_log {
                if let Ok(mut f) = std::fs::OpenOptions::new().append(true).open(path) {
                    let _ = writeln!(f, "Settings: {text}");
                }
            }
        };
        self.settings_ui.selftest_step += 1;
        let n = self.settings_ui.selftest_step;
        let tab = (n / 4) as usize;
        if n % 4 == 0 && (1..=pages::TABS.len()).contains(&tab) {
            self.settings_open = true;
            self.select_settings_tab(tab - 1, cx);
            log(self, format!("tab {} shown", pages::TABS[tab - 1]));
        }
        if n == 40 {
            let ok = self.settings_ui.about.is_some() && self.settings_ui.storage.is_some();
            log(self, format!("about and storage loaded: {ok}"));
            let reply = self.settings_ui.bridge.running.as_ref().and_then(|b| {
                let me = std::process::id();
                let file = self.ws.dirs.user_data.join("bridges").join(format!("{me}.json"));
                let info: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(file).ok()?).ok()?;
                use std::io::{Read, Write};
                let mut c = std::net::TcpStream::connect(b.address()).ok()?;
                let req = format!(
                    "POST /v1/status HTTP/1.1\r\nHost: x\r\nX-Soma-Token: {}\r\nContent-Length: 2\r\nConnection: close\r\n\r\n{{}}",
                    info["external"].as_str()?
                );
                c.write_all(req.as_bytes()).ok()?;
                let mut out = String::new();
                c.read_to_string(&mut out).ok()?;
                Some(out.lines().next().unwrap_or("").to_string() + " " + out.rsplit("\r\n\r\n").next().unwrap_or(""))
            });
            log(
                self,
                format!(
                    "bridge status request: {}",
                    reply.unwrap_or_else(|| "no answer".into())
                ),
            );
        }
    }

    /// A setting: the label takes the left, the controls follow and sit on the right. Wraps under the label when narrow.
    fn st_row(label: &str) -> gpui::Div {
        div()
            .flex()
            .flex_wrap()
            .gap_x_3()
            .gap_y_1()
            .items_center()
            .min_h(px(32.))
            .child(div().flex_1().min_w(px(150.)).child(label.to_string()))
    }

    /// One option of a segmented choice: the chosen one is tinted orange (selection), the others stay quiet.
    fn st_choice(
        id: &'static str,
        i: usize,
        label: String,
        on: bool,
        patch: serde_json::Value,
        cx: &mut Context<Self>,
    ) -> gpui::Stateful<gpui::Div> {
        div()
            .id((id, i))
            .h(px(28.))
            .px(px(10.))
            .flex()
            .items_center()
            .rounded(px(6.))
            .border_1()
            .cursor_pointer()
            .text_size(px(12.5))
            .when(on, |d| {
                d.bg(acc_tint()).border_color(acc_line()).text_color(c(ACC))
            })
            .when(!on, |d| {
                d.border_color(c(LINE2))
                    .text_color(c(TX2))
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
            })
            .child(label)
            .on_click(
                cx.listener(move |this, _: &ClickEvent, _, cx| this.set_setting(patch.clone(), cx)),
            )
    }

    /// An on/off setting as a switch on the right of its label (the whole row is one target).
    fn st_flag(
        label: &str,
        id: &'static str,
        sec: &'static str,
        key: &'static str,
        s: &serde_json::Value,
        cx: &mut Context<Self>,
    ) -> gpui::Div {
        let on = s[sec][key].as_bool().unwrap_or(false);
        Self::st_row(label).child(Switch::new(id).checked(on).on_click(cx.listener(
            move |this, _: &bool, _, cx| {
                this.set_setting(serde_json::json!({ sec: { key: !on } }), cx)
            },
        )))
    }

    /// A section: a title above a bordered card that holds its settings.
    fn st_group(title: &str) -> gpui::Div {
        div()
            .flex()
            .flex_col()
            .gap_3()
            .p_4()
            .mb_4()
            .rounded(px(8.))
            .bg(c(S2))
            .border_1()
            .border_color(c(LINE))
            .child(
                div()
                    .text_color(c(TX))
                    .text_size(px(14.))
                    .font_weight(gpui::FontWeight::SEMIBOLD)
                    .child(title.to_string()),
            )
    }

    /// Help text under a setting.
    fn st_hint(text: impl Into<gpui::SharedString>) -> gpui::Div {
        div().text_xs().text_color(c(TX3)).child(text.into())
    }

    /// `narrow`: phone layout (compact.rs), the sections go in a strip on top instead of a column on the left.
    pub(super) fn settings_panel(&mut self, narrow: bool, cx: &mut Context<Self>) -> AnyElement {
        let state = soma_core::settings::read_settings(&self.ws.dirs);
        let s = state.settings.clone();
        let tab = self.settings_ui.tab.min(pages::TABS.len() - 1);
        let mut nav = div().flex().gap_1().p_3();
        nav = if narrow {
            nav.flex_wrap().border_b_1().border_color(c(LINE))
        } else {
            nav.flex_col()
                .w(px(190.))
                .flex_none()
                .border_r_1()
                .border_color(c(LINE))
                .bg(c(S1))
        };
        for (i, name) in pages::TABS.iter().enumerate() {
            nav = nav.child(
                div()
                    .id(("st-tab", i))
                    .h(px(32.))
                    .px(px(12.))
                    .flex()
                    .items_center()
                    .rounded(px(6.))
                    .cursor_pointer()
                    .text_size(px(13.))
                    .text_color(c(if tab == i { ACC } else { TX2 }))
                    .when(tab == i, |d| d.bg(c(S3)))
                    .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                    .child(crate::i18n::tr(name))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.select_settings_tab(i, cx)
                    })),
            );
        }
        // The page: a title, then the sections in a column that stops at a readable width
        let mut page = div()
            .w_full()
            .max_w(px(760.))
            .flex()
            .flex_col()
            .text_sm()
            .child(
                div()
                    .pb_4()
                    .text_size(px(20.))
                    .font_weight(gpui::FontWeight::SEMIBOLD)
                    .child(crate::i18n::tr(pages::TABS[tab])),
            );
        if let Some(p) = state.problem {
            page = page.child(div().pb_3().text_xs().text_color(c(ERR)).child(p));
        }
        page = match pages::TABS[tab] {
            "General" => page.child(self.general_tab(&s, cx)),
            "Viewer" => page.child(self.viewer_tab(&s, cx)),
            "LazyCAD AI" => page.child(self.ai_settings_tab(cx)),
            "Skills" => page.child(self.skills_tab(cx)),
            "Shortcuts" => page.child(self.shortcuts_tab(&s)),
            "Storage" => page.child(self.storage_tab(cx)),
            _ => page.child(self.about_tab(cx)),
        };
        let body = div()
            .id("settings-body")
            .flex_1()
            .min_w_0()
            .min_h_0()
            .overflow_y_scroll()
            .child(
                // not a flex row: its items would stretch to the viewport and nothing would ever overflow to scroll
                div()
                    .w_full()
                    .p(px(if narrow { 12. } else { 28. }))
                    .child(page.mx_auto()),
            );
        let mut root = div().size_full().flex();
        root = if narrow {
            root.flex_col()
        } else {
            root.flex_row()
        };
        root.child(nav).child(body).into_any_element()
    }

    fn general_tab(&mut self, s: &serde_json::Value, cx: &mut Context<Self>) -> AnyElement {
        let muted = c(TX2);
        let mut col = div().flex().flex_col().gap_2();
        // Theme and language: two choices each, applied the moment they are clicked
        let mut theme = Self::st_row(tr("Theme"));
        for (i, (v, label)) in [("dark", tr("Dark")), ("light", tr("Light"))]
            .into_iter()
            .enumerate()
        {
            theme = theme.child(Self::st_choice(
                "theme",
                i,
                label.into(),
                s["appearance"]["theme"] == v,
                serde_json::json!({"appearance": {"theme": v}}),
                cx,
            ));
        }
        let mut lang = Self::st_row(tr("Language"));
        for (i, (v, label)) in [
            ("en", crate::i18n::tr("English")),
            ("vi", crate::i18n::tr("Tiếng Việt")),
        ]
        .into_iter()
        .enumerate()
        {
            lang = lang.child(Self::st_choice(
                "lang",
                i,
                label.into(),
                s["appearance"]["language"] == v,
                serde_json::json!({"appearance": {"language": v}}),
                cx,
            ));
        }
        col = col.child(Self::st_group(tr("Appearance")).child(theme).child(lang));
        // The agent area's tabs
        let tabs: Vec<serde_json::Value> =
            s["open"]["tabs"].as_array().cloned().unwrap_or_default();
        let mut g = Self::st_group(crate::i18n::tr("Tabs in the agent area")).child(Self::st_hint(crate::tf!("Up to {} tabs open with every model, the first one in front. The + above the agent area opens more at any time.", soma_core::settings::MAX_OPEN_TABS)));
        // The open tabs as one list: number, name, a badge for the one in front, Remove on the right
        let count = tabs.len();
        let mut list = div()
            .flex()
            .flex_col()
            .rounded(px(6.))
            .border_1()
            .border_color(c(LINE2))
            .bg(c(S1));
        for (i, t) in tabs.iter().enumerate() {
            let label = {
                let l = pages::open_tab_label(t);
                match l.strip_prefix("Command: ") {
                    Some(c) => crate::tf!("Command: {}", c),
                    None => l,
                }
            };
            list = list.child(
                div()
                    .flex()
                    .gap_3()
                    .items_center()
                    .px_3()
                    .py_1()
                    .when(i + 1 < count, |d| d.border_b_1().border_color(c(LINE)))
                    .child(
                        div()
                            .w(px(22.))
                            .h(px(22.))
                            .flex()
                            .flex_none()
                            .items_center()
                            .justify_center()
                            .rounded_full()
                            .bg(c(S3))
                            .text_size(px(11.))
                            .text_color(c(TX2))
                            .child((i + 1).to_string()),
                    )
                    .child(div().flex_1().min_w_0().child(label))
                    .when(i == 0, |d| {
                        d.child(
                            div()
                                .px(px(8.))
                                .py(px(2.))
                                .rounded_full()
                                .bg(acc_tint())
                                .text_size(px(11.))
                                .text_color(c(ACC))
                                .child(crate::i18n::tr("In front")),
                        )
                    })
                    .child(
                        Button::new(("tab-rm", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Remove"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let cur =
                                    soma_core::settings::read_settings(&this.ws.dirs).settings;
                                let tabs: Vec<serde_json::Value> =
                                    cur["open"]["tabs"].as_array().cloned().unwrap_or_default();
                                match pages::remove_open_tab(&tabs, i) {
                                    Ok(patch) => this.set_setting(patch, cx),
                                    Err(e) => this.say(e, cx),
                                }
                            })),
                    ),
            );
        }
        g = g.child(list);
        let found = |id: &str| {
            self.settings_ui.about.as_ref().is_none_or(|a| {
                soma_core::agents::KNOWN_AGENTS
                    .iter()
                    .find(|k| k.id == id)
                    .is_none_or(|k| a.agents.iter().any(|x| x.1 == k.command && x.2))
            })
        };
        let add_label = div()
            .pt_1()
            .text_color(c(TX2))
            .text_size(px(12.))
            .child(crate::i18n::tr("Add a tab"));
        let mut add = div().flex().flex_wrap().gap_2();
        let mut options: Vec<(String, String)> = vec![
            ("ai".into(), crate::i18n::tr("LazyCAD AI").into()),
            ("terminal".into(), "Terminal".into()),
        ];
        for a in soma_core::agents::KNOWN_AGENTS {
            options.push((
                format!("agent:{}", a.id),
                if found(a.id) {
                    a.label.to_string()
                } else {
                    crate::tf!("{} (not installed)", a.label)
                },
            ));
        }
        for (i, (what, label)) in options.into_iter().enumerate() {
            add = add.child(
                Button::new(("tab-add", i))
                    .small()
                    .outline()
                    .label(format!("+ {label}"))
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        let cur = soma_core::settings::read_settings(&this.ws.dirs).settings;
                        let tabs: Vec<serde_json::Value> =
                            cur["open"]["tabs"].as_array().cloned().unwrap_or_default();
                        match pages::add_open_tab(&tabs, &what) {
                            Ok(patch) => this.set_setting(patch, cx),
                            Err(e) => this.say(e, cx),
                        }
                    })),
            );
        }
        g = g
            .child(add_label)
            .child(add)
            .child(Self::st_hint(crate::i18n::tr(
                "Tabs with your own command can be set in settings.json (open.tabs).",
            )));
        col = col.child(g);

        // Start page and building
        let mut limit = Self::st_row(crate::i18n::tr("Build time limit"));
        for (i, m) in [5u64, 10, 20, 30, 60, 120, 0].into_iter().enumerate() {
            let label = if m == 0 {
                crate::i18n::tr("none").to_string()
            } else {
                crate::tf!("{} min", m)
            };
            limit = limit.child(Self::st_choice(
                "limit",
                i,
                label,
                s["build"]["timeLimit"] == m,
                serde_json::json!({"build": {"timeLimit": m}}),
                cx,
            ));
        }
        col = col.child(
            Self::st_group(crate::i18n::tr("Start page and building"))
                .child(Self::st_flag(
                    crate::i18n::tr("Show the \"New to LazyCAD?\" card"),
                    "tut",
                    "start",
                    "tutorialCard",
                    s,
                    cx,
                ))
                .child(Self::st_flag(
                    crate::i18n::tr("Check for updates"),
                    "upd",
                    "start",
                    "updateCheck",
                    s,
                    cx,
                ))
                .child(
                    div().child(
                        Button::new("check-now")
                            .small()
                            .label(crate::i18n::tr("Check now"))
                            .on_click(
                                cx.listener(|this, _: &ClickEvent, _, cx| this.check_updates(cx)),
                            ),
                    ),
                )
                .child(limit),
        );

        // External agents (E113)
        let allow = s["external"]["allow"].as_bool().unwrap_or(true);
        let mut ext = Self::st_group(crate::i18n::tr("External agents"))
            .child(Self::st_flag(crate::i18n::tr("Allow external agents"), "ext", "external", "allow", s, cx))
            .child(div().text_xs().text_color(muted).child(crate::i18n::tr("Agents outside LazyCAD, such as Claude Code, Codex or Cursor, can use LazyCAD through its MCP server. Off, LazyCAD no longer offers itself to them.")));
        if let Some(b) = &self.settings_ui.bridge.running {
            ext = ext.child(
                div()
                    .text_xs()
                    .text_color(c(if allow { OK } else { TX3 }))
                    .child(crate::tf!("Connection service on {}", b.address())),
            );
        } else if let Some(e) = &self.settings_ui.bridge.error {
            ext = ext.child(div().text_xs().text_color(c(ERR)).child(e.clone()));
        }
        let cmd = soma_core::somaai_external::mcp_command(&soma_core::paths::python_exe(None));
        for (i, (id, label, text)) in soma_core::somaai_external::external_setup(&cmd)
            .into_iter()
            .enumerate()
        {
            let copy = text.clone();
            ext = ext.child(
                div()
                    .p_2()
                    .flex()
                    .flex_col()
                    .gap_1()
                    .rounded(px(6.))
                    .bg(c(S2))
                    .border_1()
                    .border_color(c(LINE2))
                    .child(
                        div()
                            .flex()
                            .items_center()
                            .gap_2()
                            .child(div().child(label))
                            .child(
                                Button::new(("ext-copy", i))
                                    .small()
                                    .ghost()
                                    .label(crate::i18n::tr("Copy"))
                                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                        cx.write_to_clipboard(ClipboardItem::new_string(
                                            copy.clone(),
                                        ));
                                        this.say(
                                        if id == "json" {
                                            crate::i18n::tr("Copied. Add it to the MCP settings of your agent app.")
                                        } else {
                                            crate::i18n::tr("Copied. Run it in a terminal.")
                                        },
                                        cx,
                                    );
                                    })),
                            ),
                    )
                    .child(div().text_xs().text_color(muted).child(text)),
            );
        }
        col.child(ext).into_any_element()
    }

    fn viewer_tab(&mut self, s: &serde_json::Value, cx: &mut Context<Self>) -> AnyElement {
        let mut units = Self::st_row(crate::i18n::tr("Units"));
        for (i, (u, label)) in [
            ("mm", crate::i18n::tr("Millimetres")),
            ("in", crate::i18n::tr("Inches")),
        ]
        .into_iter()
        .enumerate()
        {
            units = units.child(Self::st_choice(
                "units",
                i,
                label.into(),
                s["viewer"]["units"] == u,
                serde_json::json!({"viewer": {"units": u}}),
                cx,
            ));
        }
        let mut nav = Self::st_row(crate::i18n::tr("Mouse buttons"));
        for (i, p) in ["soma", "solidworks", "fusion", "onshape", "creo", "rhino"]
            .into_iter()
            .enumerate()
        {
            let label = soma_core::shared::nav_preset(p.to_string())
                .ok()
                .and_then(|v| v["label"].as_str().map(String::from))
                .unwrap_or_default();
            nav = nav.child(Self::st_choice(
                "nav",
                i,
                label,
                s["viewer"]["navigation"] == p,
                serde_json::json!({"viewer": {"navigation": p}}),
                cx,
            ));
        }
        let mut legend = div().flex().flex_col().text_xs().text_color(c(TX2));
        for n in soma_core::shared::nav_legend(
            s["viewer"]["navigation"]
                .as_str()
                .unwrap_or("soma")
                .to_string(),
        )
        .unwrap_or_default()
        {
            legend = legend.child(format!(
                "{}: {}",
                n["label"].as_str().unwrap_or(""),
                n["how"].as_str().unwrap_or("")
            ));
        }
        let mut proj = Self::st_row(crate::i18n::tr("Projection"));
        for (i, (p, label)) in [
            ("perspective", crate::i18n::tr("Perspective")),
            ("orthographic", crate::i18n::tr("Orthographic")),
        ]
        .into_iter()
        .enumerate()
        {
            proj = proj.child(Self::st_choice(
                "proj",
                i,
                label.into(),
                s["viewer"]["projection"] == p,
                serde_json::json!({"viewer": {"projection": p}}),
                cx,
            ));
        }
        let mut dec = Self::st_row(crate::i18n::tr("Decimal places"));
        for d in 0..=4u64 {
            dec = dec.child(Self::st_choice(
                "dec",
                d as usize,
                d.to_string(),
                s["viewer"]["decimals"] == d,
                serde_json::json!({"viewer": {"decimals": d}}),
                cx,
            ));
        }
        div().flex().flex_col().gap_2()
            .child(Self::st_group(crate::i18n::tr("Navigation")).child(nav).child(legend).child(Self::st_flag(crate::i18n::tr("Invert zoom"), "inv", "viewer", "invertZoom", s, cx)))
            .child(Self::st_group(crate::i18n::tr("View")).child(proj))
            .child(Self::st_group(crate::i18n::tr("When a model opens"))
                .child(Self::st_flag(crate::i18n::tr("Edges"), "edges-s", "viewer", "edges", s, cx))
                .child(Self::st_flag(crate::i18n::tr("Wireframe"), "wire-s", "viewer", "wireframe", s, cx))
                .child(Self::st_flag(crate::i18n::tr("Transparent"), "ghost-s", "viewer", "transparent", s, cx))
                .child(Self::st_flag(crate::i18n::tr("Origin and axes"), "axes-s", "viewer", "axes", s, cx)))
            .child(Self::st_group(crate::i18n::tr("Measurements")).child(units).child(dec)
                .child(div().text_xs().text_color(c(TX2)).child(crate::i18n::tr("The model stays in millimetres, nothing is rebuilt. Text sent to the agent gives millimetres, with inches added."))))
            .into_any_element()
    }

    /// The skill library (skills_lib.rs): levels for new models, and the editor for your own skills.
    fn skills_tab(&mut self, cx: &mut Context<Self>) -> AnyElement {
        self.skills_tab_lib(cx)
    }

    fn shortcuts_tab(&mut self, s: &serde_json::Value) -> AnyElement {
        let nav = s["viewer"]["navigation"].as_str().unwrap_or("soma");
        let modifier = if cfg!(target_os = "macos") {
            "Cmd"
        } else {
            "Ctrl"
        };
        let mut col = div().flex().flex_col().gap_2();
        for g in pages::shortcut_groups(nav, modifier) {
            let mut grp = Self::st_group(crate::i18n::tr(g.title));
            for it in g.items {
                grp = grp.child(
                    div()
                        .flex()
                        .gap_3()
                        .child(
                            div().w(px(220.)).flex_none().text_color(c(ACC)).child(
                                it.keys
                                    .iter()
                                    .map(|k| crate::i18n::tr_keys(k))
                                    .collect::<Vec<_>>()
                                    .join(" + "),
                            ),
                        )
                        .child(
                            div()
                                .flex_1()
                                .min_w_0()
                                .text_color(c(TX2))
                                .child(crate::i18n::tr(&it.what).to_string()),
                        ),
                );
            }
            col = col.child(grp);
        }
        col.into_any_element()
    }

    fn storage_tab(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let mut col = div().flex().flex_col().gap_2();
        let Some(rows) = self.settings_ui.storage.clone() else {
            return col
                .child(
                    div()
                        .text_color(c(TX3))
                        .child(crate::i18n::tr("Measuring the folders ...")),
                )
                .into_any_element();
        };
        let total: u64 = rows.iter().map(|r| r.bytes).sum();
        col = col.child(
            div()
                .text_color(c(TX2))
                .child(crate::tf!("Together {}", pages::fmt_bytes(total))),
        );
        for (i, r) in rows.into_iter().enumerate() {
            let (dir, id) = (r.dir.clone(), r.id);
            let mut line = div().flex().gap_2().items_center().child(
                Button::new(("st-open", i))
                    .small()
                    .ghost()
                    .label(crate::i18n::tr("Show folder"))
                    .on_click(cx.listener(move |_, _: &ClickEvent, _, cx| cx.reveal_path(&dir))),
            );
            if id == "previews" {
                line = line.child(
                    Button::new("st-clear")
                        .small()
                        .label(crate::i18n::tr("Clear"))
                        .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                            // the preview of the open model stays: it is being shown
                            let keep = this.model.as_ref().map(|m| m.id.clone());
                            let r = storage::clear_previews(&this.ws.dirs, keep.as_deref());
                            this.say(
                                crate::tf!(
                                    "Preview cache cleared: {} freed.{}",
                                    pages::fmt_bytes(r.freed),
                                    if r.kept {
                                        crate::i18n::tr(" The open model's previews stay.")
                                    } else {
                                        ""
                                    }
                                ),
                                cx,
                            );
                            this.reload_storage(cx);
                        })),
                );
            }
            col = col.child(
                div()
                    .p_2()
                    .flex()
                    .flex_col()
                    .gap_1()
                    .rounded(px(6.))
                    .bg(c(S2))
                    .border_1()
                    .border_color(c(LINE2))
                    .child(
                        div()
                            .flex()
                            .gap_2()
                            .child(div().flex_1().min_w_0().child(r.title))
                            .child(div().text_color(c(TX2)).child(crate::tf!(
                                "{} ({} files)",
                                pages::fmt_bytes(r.bytes),
                                r.files
                            ))),
                    )
                    .child(div().text_xs().text_color(c(TX3)).child(r.desc))
                    .child(line),
            );
        }
        col.into_any_element()
    }

    fn about_tab(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let about = self.settings_ui.about.clone();
        let mut rows: Vec<(String, Option<String>)> = vec![(
            crate::i18n::tr("LazyCAD app").into(),
            Some(super::SOMA_VERSION.into()),
        )];
        if let Some(a) = &about {
            for n in ["soma", "cadquery", "cadquery-ocp"] {
                rows.push((
                    n.into(),
                    a.packages.iter().find(|p| p.0 == n).map(|p| p.1.clone()),
                ));
            }
            rows.push(("Python".into(), a.python.clone()));
            rows.push(("Git".into(), a.git.clone()));
        }
        let native = self.viewer.as_ref().is_some_and(|v| v.is_native());
        rows.push((
            crate::i18n::tr("3D viewport").into(),
            Some(
                if native {
                    crate::i18n::tr("Native Rust (wgpu)")
                } else {
                    crate::i18n::tr("Web view (three.js)")
                }
                .into(),
            ),
        ));
        rows.push((
            crate::i18n::tr("System").into(),
            Some(format!(
                "{} {}",
                std::env::consts::OS,
                std::env::consts::ARCH
            )),
        ));
        let text = pages::system_info(
            &rows
                .iter()
                .map(|(k, v)| (k.as_str(), v.clone()))
                .collect::<Vec<_>>(),
        );
        let mut col = div().flex().flex_col().gap_2()
            .child(div().text_lg().child(crate::tf!("LazyCAD {}", super::SOMA_VERSION)))
            .child(div().text_color(c(TX2)).child(crate::i18n::tr("Solid Object Modeling with Agents")))
            .child(div().text_color(c(TX2)).child(crate::i18n::tr("Based on SOMA by Kai Jungsthoefel")))
            .child(div().flex().gap_2()
                .child(Button::new("ab-copy").small().primary().label(crate::i18n::tr("Copy system info")).on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                    cx.write_to_clipboard(ClipboardItem::new_string(text.clone()));
                    this.say(crate::i18n::tr("System info copied. Paste it into a bug report or a message."), cx);
                })))
                .child(Button::new("ab-repo").small().label(crate::i18n::tr("Project page")).on_click(cx.listener(|_, _: &ClickEvent, _, cx| cx.open_url(REPO))))
                .child(Button::new("ab-log").small().ghost().label(crate::i18n::tr("Changelog")).on_click(cx.listener(|_, _: &ClickEvent, _, cx| cx.open_url(&format!("{REPO}/blob/main/CHANGELOG.md"))))))
            .child(div().text_xs().text_color(c(TX2)).child(crate::i18n::tr("LazyCAD is free software under the GNU GPL, version 3 or later. The Model Exception makes sure that what you design belongs to you.")))
            .child(div().flex().gap_2()
                .child(Button::new("ab-lic").small().ghost().label(crate::i18n::tr("License")).on_click(cx.listener(|_, _: &ClickEvent, _, cx| cx.open_url(&format!("{REPO}/blob/main/LICENSE")))))
                .child(Button::new("ab-mex").small().ghost().label(crate::i18n::tr("Model Exception")).on_click(cx.listener(|_, _: &ClickEvent, _, cx| cx.open_url(&format!("{REPO}/blob/main/MODEL-EXCEPTION.md"))))));
        let mut versions = Self::st_group(crate::i18n::tr("Versions"));
        for (k, v) in &rows {
            versions = versions.child(
                div()
                    .flex()
                    .gap_3()
                    .child(
                        div()
                            .w(px(170.))
                            .flex_none()
                            .text_color(c(TX2))
                            .child(k.clone()),
                    )
                    .child(div().child(v.clone().unwrap_or_else(|| "-".into()))),
            );
        }
        if about.is_none() {
            versions = versions.child(
                div()
                    .text_xs()
                    .text_color(c(TX3))
                    .child(crate::i18n::tr("Collecting versions ...")),
            );
        }
        col = col.child(versions);
        if let Some(a) = &about {
            let mut agents = Self::st_group(crate::i18n::tr("Agents"));
            for (label, command, found) in &a.agents {
                agents = agents.child(
                    div()
                        .flex()
                        .gap_3()
                        .child(
                            div()
                                .w(px(170.))
                                .flex_none()
                                .text_color(c(if *found { OK } else { TX3 }))
                                .child(*label),
                        )
                        .child(div().text_color(c(TX3)).child(if *found {
                            crate::tf!("found ({})", command)
                        } else {
                            crate::tf!("not installed ({})", command)
                        })),
                );
            }
            col = col.child(agents);
        }
        let dirs = &self.ws.dirs;
        let mut folders = Self::st_group(crate::i18n::tr("Folders"));
        for (label, dir) in [
            (crate::i18n::tr("App data"), dirs.user_data.clone()),
            (crate::i18n::tr("Your skills"), dirs.user_skills()),
            (crate::i18n::tr("Logs"), dirs.logs()),
            (crate::i18n::tr("Settings file"), dirs.settings_file()),
        ] {
            let d2 = dir.clone();
            folders = folders.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(
                        div()
                            .w(px(170.))
                            .flex_none()
                            .text_color(c(TX2))
                            .child(label),
                    )
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .text_xs()
                            .child(dir.display().to_string()),
                    )
                    .child(
                        Button::new(label)
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Show"))
                            .on_click(
                                cx.listener(move |_, _: &ClickEvent, _, cx| cx.reveal_path(&d2)),
                            ),
                    ),
            );
        }
        col.child(folders).into_any_element()
    }
}
