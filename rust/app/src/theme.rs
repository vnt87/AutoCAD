//! SOMA's colours and sizes, taken from the `:root` tokens in `app/src/renderer/style.css` so the Rust shell and the
//! Electron app look the same. Meaning is fixed (CLAUDE.md): orange = action and selection, violet = preview of an older
//! version, green/yellow/red = status. `apply` also overrides gpui-component's palette, otherwise its buttons, inputs and
//! lists keep the stock look.

use gpui::{App, Hsla, Rgba, rgb, rgba};
use gpui_component::{ActiveTheme as _, Theme, ThemeMode};

pub const BG: u32 = 0x121417;
pub const S1: u32 = 0x16181c;
pub const S2: u32 = 0x1b1e23;
pub const S3: u32 = 0x232830;
pub const LINE: u32 = 0x262a31;
pub const LINE2: u32 = 0x2d323a;
pub const TX: u32 = 0xe6e8eb;
pub const TX2: u32 = 0xa3acb6;
pub const TX3: u32 = 0x7f8994;
pub const TERM: u32 = 0x0f1114;
pub const ACC: u32 = 0xf29a38;
pub const ACC_TX: u32 = 0xf6b46a;
pub const VIO: u32 = 0x9aa6ff;
pub const OK: u32 = 0x5cc98b;
pub const WARN: u32 = 0xe8c547;
pub const ERR: u32 = 0xf07470;

/// Heights and widths from style.css (`.top`, `#rail`, `#side`, `#editor`).
pub const TOP_H: f32 = 44.;
pub const RAIL_W: f32 = 60.;
pub const SIDE_W: f32 = 272.;
pub const EDITOR_W: f32 = 520.;
pub const AGENT_W: f32 = 420.;

pub fn c(hex: u32) -> Hsla {
    rgb(hex).into()
}

/// A colour with alpha (`a` from 0 to 1), the `rgba(…, .14)` tints of the CSS.
pub fn ca(hex: u32, a: f32) -> Hsla {
    let mut x: Rgba = rgb(hex);
    x.a = a;
    x.into()
}

pub fn acc_tint() -> Hsla {
    ca(ACC, 0.14)
}

pub fn acc_line() -> Hsla {
    ca(ACC, 0.45)
}

#[allow(dead_code)]
pub fn raw(hexa: u32) -> Hsla {
    rgba(hexa).into()
}

/// Make gpui-component's global theme dark and map its slots to SOMA's tokens.
pub fn apply(cx: &mut App) {
    Theme::change(ThemeMode::Dark, None, cx);
    let t = Theme::global_mut(cx);
    t.font_family = "IBM Plex Sans".into();
    t.mono_font_family = "IBM Plex Mono".into();
    t.font_size = gpui::px(13.);
    t.mono_font_size = gpui::px(13.);
    t.radius = gpui::px(6.);
    t.radius_lg = gpui::px(8.);
    t.shadow = false;
    let k = &mut t.colors;
    k.background = c(BG);
    k.foreground = c(TX);
    k.border = c(LINE);
    k.input = c(LINE2);
    k.muted = c(S3);
    k.muted_foreground = c(TX3);
    k.accent = c(S3);
    k.accent_foreground = c(TX);
    k.primary = c(ACC);
    k.primary_hover = c(0xf5a84f);
    k.primary_active = c(0xe08a2c);
    k.primary_foreground = c(0x1b1206);
    k.secondary = c(S2);
    k.secondary_hover = c(S3);
    k.secondary_active = c(S3);
    k.secondary_foreground = c(TX);
    k.ring = c(ACC);
    k.caret = c(ACC);
    k.selection = ca(ACC, 0.30);
    k.popover = c(S2);
    k.popover_foreground = c(TX);
    k.list = c(S1);
    k.list_even = c(S1);
    k.list_head = c(S1);
    k.list_hover = c(S3);
    k.list_active = acc_tint();
    k.list_active_border = acc_line();
    k.sidebar = c(S1);
    k.sidebar_border = c(LINE);
    k.sidebar_foreground = c(TX);
    k.sidebar_accent = c(S3);
    k.sidebar_accent_foreground = c(ACC_TX);
    k.sidebar_primary = c(ACC);
    k.danger = c(ERR);
    k.danger_hover = c(0xf48a86);
    k.danger_active = c(0xe05a56);
    k.danger_foreground = c(0x1b0807);
    k.scrollbar = Hsla::transparent_black();
    k.scrollbar_thumb = c(0x3d444e);
    k.scrollbar_thumb_hover = c(0x57606b);
    k.link = c(ACC_TX);
    k.progress_bar = c(ACC);
    k.slider_bar = c(ACC);
    k.title_bar = c(S1);
    k.title_bar_border = c(LINE);
}

#[allow(dead_code)]
pub fn is_dark(cx: &App) -> bool {
    cx.theme().is_dark()
}
