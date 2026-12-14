//! Settings > LazyCAD AI (`aisettings.ts`, `aiparts.ts`): the saved sign-ins, "Sign in with ChatGPT" and "with GitHub Copilot"
//! (pi's own login through `soma_core::somaai_signin`), API keys, the effort for new conversations and the question before
//! websites. Keys and tokens never reach this file's state: it shows which providers are signed in and how, nothing more.

use super::SomaApp;
use crate::platform;
use crate::theme::{ACC, ERR, LINE2, S2, TX2, TX3, c};
use gpui::{
    AnyElement, ClickEvent, ClipboardItem, Context, IntoElement, ParentElement, Styled, div,
    prelude::FluentBuilder as _, px,
};
use gpui_component::{
    Sizable as _,
    button::{Button, ButtonVariants as _},
    input::Input,
};
use soma_core::aiauth;
use soma_core::somaai_ext as ext;
use soma_core::somaai_signin::{
    self as signin, SignInEvent, SignInHandle, SignInOutcome, SignInPage,
};
use std::sync::Arc;

/// A sign-in that is running: the page pi named (to open again), the code to type for GitHub, how it is going.
pub struct SignInUi {
    pub label: &'static str,
    pub handle: Arc<SignInHandle>,
    pub page: Option<SignInPage>,
    pub status: String,
}

/// Where people get a key, by provider id.
fn key_url(provider: &str) -> &'static str {
    match provider {
        "anthropic" => "https://console.anthropic.com/settings/keys",
        "openai" => "https://platform.openai.com/api-keys",
        "google" => "https://aistudio.google.com/apikey",
        "openrouter" => "https://openrouter.ai/settings/keys",
        _ => "https://opencode.ai/auth",
    }
}

impl SomaApp {
    /// Starts "Sign in with ChatGPT / GitHub Copilot". Nothing starts without pi's package and Node: the text says what is missing.
    fn start_signin(&mut self, provider: &'static str, cx: &mut Context<Self>) {
        if self.settings_ui.signin.is_some() {
            return self.say(crate::i18n::tr("A sign-in is already running."), cx);
        }
        let Some(p) = signin::account_provider(provider) else {
            return;
        };
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let started = soma_core::somaai::prepare_ai_dir(&ai_dir)
            .map_err(|e| crate::tf!("LazyCAD AI could not write its settings: {}", e))
            .and_then(|()| signin::sign_in_parts(&platform::ai_resources_dir()))
            .and_then(|(index, helper)| {
                signin::start_sign_in(&ai_dir, p.id, &signin::node_program(), &helper, &index)
            });
        match started {
            Ok(handle) => {
                self.settings_ui.signin = Some(SignInUi {
                    label: p.label,
                    handle: Arc::new(handle),
                    page: None,
                    status: crate::i18n::tr("Waiting for pi to name the sign-in page ...").into(),
                });
                cx.notify();
            }
            Err(e) => self.say(e, cx),
        }
    }

    /// Looks at the running sign-in (called ten times a second).
    pub(super) fn signin_tick(&mut self, cx: &mut Context<Self>) {
        let Some(s) = &mut self.settings_ui.signin else {
            return;
        };
        let events = s.handle.try_events();
        if events.is_empty() {
            return;
        }
        let mut finished: Option<SignInOutcome> = None;
        let mut open: Option<String> = None;
        for e in events {
            match e {
                SignInEvent::Page(p) => {
                    s.status = match &p.code {
                        Some(code) => crate::tf!("Open the page and type the code {}.", code),
                        None => crate::i18n::tr("Finish signing in in your browser.").into(),
                    };
                    open = Some(p.url.clone());
                    s.page = Some(p);
                }
                SignInEvent::Info(m) => s.status = m,
                SignInEvent::Done(o) => finished = Some(o),
            }
        }
        let label = s.label;
        if let Some(url) = open {
            if let Err(e) = signin::open_in_browser(&url) {
                self.say(e, cx);
            }
        }
        if let Some(o) = finished {
            self.settings_ui.signin = None;
            match o {
                SignInOutcome::Ok => {
                    // a running LazyCAD AI uses the new sign-in at its next start
                    self.ai = None;
                    self.say(crate::tf!("Signed in with {}.", label), cx);
                }
                SignInOutcome::Cancelled => self.say(crate::i18n::tr("Sign-in cancelled."), cx),
                SignInOutcome::Failed(e) => {
                    self.say(crate::tf!("Signing in with {} failed: {}", label, e), cx)
                }
            }
        }
        cx.notify();
    }

    /// The tab's content.
    pub(super) fn ai_settings_tab(&mut self, cx: &mut Context<Self>) -> AnyElement {
        let muted = c(TX2);
        let ai_dir = self.ws.dirs.user_data.join("somaai");
        let accounts = aiauth::accounts(&ai_dir);
        let default = aiauth::default_model(&ai_dir);
        let mut col = div().flex().flex_col().gap_3();
        col = col.child(div().text_xs().text_color(c(TX3)).child(crate::tf!("For the best results we recommend Opus 5.5 (Claude, with an API key) or GPT-6.2 Astra (with ChatGPT), with {} effort or more.", ext::effort_label(ext::RECOMMENDED_EFFORT))));

        // Sign-ins that exist
        for (i, a) in accounts.iter().enumerate() {
            let p = a.provider.clone();
            let is_default = default.as_ref().is_some_and(|d| d.0 == a.provider);
            let name = signin::account_provider(&a.provider)
                .filter(|_| a.kind == "oauth")
                .map(|x| x.label.to_string())
                .or_else(|| {
                    aiauth::KEY_PROVIDERS
                        .iter()
                        .find(|(id, _)| *id == a.provider)
                        .map(|(_, l)| l.to_string())
                })
                .unwrap_or_else(|| a.provider.clone());
            col = col.child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(170.)).child(name))
                    .child(div().text_xs().text_color(muted).child(format!(
                        "{}{}",
                        if a.kind == "oauth" {
                            "account"
                        } else {
                            crate::i18n::tr("API key")
                        },
                        if is_default {
                            crate::i18n::tr(", used for new conversations")
                        } else {
                            ""
                        }
                    )))
                    .child(
                        Button::new(("ai-out", i))
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Sign out"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                let dir = this.ws.dirs.user_data.join("somaai");
                                let r = aiauth::sign_out(&dir, &p);
                                if r.is_ok() {
                                    this.ai = None;
                                }
                                this.say(
                                    r.map_or_else(|e| e, |_| crate::tf!("Signed out of {}.", p)),
                                    cx,
                                );
                            })),
                    ),
            );
        }
        if accounts.is_empty() {
            col = col.child(div().text_xs().text_color(muted).child(
                crate::i18n::tr("No sign-in yet. Sign in with ChatGPT or GitHub Copilot, or paste an API key below."),
            ));
        }

        // Account sign-in
        if let Some(s) = &self.settings_ui.signin {
            let card = div()
                .p_3()
                .flex()
                .flex_col()
                .gap_2()
                .rounded(px(8.))
                .border_1()
                .border_color(c(ACC))
                .bg(c(S2))
                .child(div().child(crate::tf!("Signing in with {} ...", s.label)))
                .child(div().text_xs().text_color(muted).child(s.status.clone()));
            let mut row = div().flex().gap_2();
            if let Some(p) = &s.page {
                let url = p.url.clone();
                let url2 = p.url.clone();
                let code = p.code.clone();
                row = row
                    .child(
                        Button::new("signin-open")
                            .small()
                            .label(crate::i18n::tr("Open the page again"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                if let Err(e) = signin::open_in_browser(&url) {
                                    this.say(e, cx);
                                }
                            })),
                    )
                    .child(
                        Button::new("signin-copy")
                            .small()
                            .ghost()
                            .label(if code.is_some() {
                                crate::i18n::tr("Copy the code")
                            } else {
                                crate::i18n::tr("Copy the address")
                            })
                            .on_click(cx.listener(move |_, _: &ClickEvent, _, cx| {
                                cx.write_to_clipboard(ClipboardItem::new_string(
                                    code.clone().unwrap_or_else(|| url2.clone()),
                                ));
                            })),
                    );
            }
            row = row.child(
                Button::new("signin-cancel")
                    .small()
                    .ghost()
                    .label(crate::i18n::tr("Cancel"))
                    .on_click(cx.listener(|this, _: &ClickEvent, _, cx| {
                        if let Some(s) = &this.settings_ui.signin {
                            s.handle.cancel();
                        }
                        cx.notify();
                    })),
            );
            col = col.child(card.child(row));
        } else {
            let mut row = div().flex().flex_wrap().gap_2().items_center();
            for (i, p) in signin::ACCOUNT_PROVIDERS.iter().enumerate() {
                let (id, signed) = (
                    p.id,
                    accounts
                        .iter()
                        .any(|a| a.provider == p.id && a.kind == "oauth"),
                );
                row = row.child(
                    Button::new(("ai-signin", i))
                        .small()
                        .label(crate::tf!("Sign in with {}", p.label))
                        .when(signed, |b| b.ghost())
                        .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                            this.start_signin(id, cx)
                        })),
                );
            }
            col = col.child(row).child(div().text_xs().text_color(c(TX3)).child(
                crate::i18n::tr("Signing in uses your ChatGPT Plus or Pro plan, or your GitHub Copilot plan. It needs Node on this computer (or SOMA_NODE)."),
            ));
        }

        // API key
        let mut providers = div().flex().flex_wrap().gap_1().items_center();
        for (i, (_, label)) in aiauth::KEY_PROVIDERS.iter().enumerate() {
            providers = providers.child(
                Button::new(("ai-prov", i))
                    .small()
                    .label(*label)
                    .when(self.key_provider == i, |b| b.primary())
                    .when(self.key_provider != i, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.key_provider = i;
                        cx.notify();
                    })),
            );
        }
        let chosen =
            aiauth::KEY_PROVIDERS[self.key_provider.min(aiauth::KEY_PROVIDERS.len() - 1)].0;
        col = col
            .child(div().pt_2().child(crate::i18n::tr("API key")))
            .child(providers)
            .child(
                div()
                    .flex()
                    .gap_2()
                    .items_center()
                    .child(div().w(px(300.)).child(Input::new(&self.key_input)))
                    .child(
                        Button::new("ai-save-key")
                            .small()
                            .primary()
                            .label(crate::i18n::tr("Save key"))
                            .on_click(cx.listener(|this, _: &ClickEvent, window, cx| {
                                let key = this.key_input.read(cx).value().to_string();
                                let provider = aiauth::KEY_PROVIDERS[this.key_provider].0;
                                let dir = this.ws.dirs.user_data.join("somaai");
                                match aiauth::save_api_key(&dir, provider, &key) {
                                    Ok(()) => {
                                        this.key_input
                                            .update(cx, |s, cx| s.set_value("", window, cx));
                                        this.ai = None;
                                        this.say(crate::tf!("API key for {} saved.", provider), cx);
                                    }
                                    Err(e) => this.say(e, cx),
                                }
                            })),
                    )
                    .child(
                        Button::new("ai-key-page")
                            .small()
                            .ghost()
                            .label(crate::i18n::tr("Get a key"))
                            .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                                if let Err(e) = signin::open_in_browser(key_url(chosen)) {
                                    this.say(e, cx);
                                }
                            })),
                    ),
            );

        // Effort and the question before websites
        let effort = self
            .composer
            .effort
            .clone()
            .or_else(|| aiauth::default_effort(&ai_dir))
            .unwrap_or_else(|| ext::PI_DEFAULT_EFFORT.to_string());
        let mut erow = div()
            .flex()
            .flex_wrap()
            .gap_1()
            .items_center()
            .child(div().w(px(170.)).child(crate::i18n::tr("Effort")));
        for (i, level) in ext::EFFORT_LEVELS.into_iter().enumerate() {
            erow = erow.child(
                Button::new(("ai-effort", i))
                    .small()
                    .label(ext::effort_label(level))
                    .when(effort == level, |b| b.primary())
                    .when(effort != level, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        let dir = this.ws.dirs.user_data.join("somaai");
                        if let Err(e) = aiauth::set_default_effort(&dir, level) {
                            return this.say(e, cx);
                        }
                        // also in the running pi, so the chip follows at once
                        this.set_effort(level, cx);
                        this.say(
                            crate::tf!(
                                "Effort for new conversations: {}.",
                                ext::effort_label(level)
                            ),
                            cx,
                        );
                    })),
            );
        }
        let s = soma_core::settings::read_settings(&self.ws.dirs).settings;
        let ask = s["ai"]["askWeb"].as_bool().unwrap_or(true);
        let mut web = div().flex().flex_wrap().gap_1().items_center().child(
            div()
                .w(px(170.))
                .child(crate::i18n::tr("Ask before websites")),
        );
        for (i, (label, on)) in [
            (crate::i18n::tr("On"), true),
            (crate::i18n::tr("Off"), false),
        ]
        .into_iter()
        .enumerate()
        {
            web = web.child(
                Button::new(("ai-web", i))
                    .small()
                    .label(label)
                    .when(ask == on, |b| b.primary())
                    .when(ask != on, |b| b.ghost())
                    .on_click(cx.listener(move |this, _: &ClickEvent, _, cx| {
                        this.set_setting(serde_json::json!({"ai": {"askWeb": on}}), cx);
                        // pi reads SOMA_WEB_ASK at its start: restart it so the choice applies (the chat stays in its file)
                        this.ai = None;
                    })),
            );
        }
        col = col.child(div().pt_2().child(erow)).child(web);
        if let Err(e) = soma_core::somaai_ext::check_extension_files(&platform::ai_resources_dir())
        {
            col = col.child(div().text_xs().text_color(c(ERR)).child(e));
        }
        col.child(div().h(px(1.)).bg(c(LINE2))).into_any_element()
    }
}
