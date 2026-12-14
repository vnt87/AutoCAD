//! LazyCAD's colours and sizes, taken from the `:root` tokens in `app/src/renderer/style.css` so the Rust shell and the
//! Electron app look the same. Meaning is fixed (CLAUDE.md): orange = action and selection, violet = preview of an older
//! version, green/yellow/red = status. `apply` also overrides gpui-component's palette, otherwise its buttons, inputs and
//! lists keep the stock look.

use gpui::{App, Hsla, Rgba, rgb, rgba};
use gpui_component::{ActiveTheme as _, Theme, ThemeMode};
use std::sync::atomic::{AtomicBool, Ordering};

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

/// The mode the whole process draws in. The `const` tokens above are the dark values and double as token ids: in light mode
/// `c`/`ca` look them up in `LIGHT`, so a toggle is one atomic flip and a redraw, and no call site changes (E62: two modes, no
/// "system" mode).
static LIGHT_MODE: AtomicBool = AtomicBool::new(false);

pub fn set_light(on: bool) {
    LIGHT_MODE.store(on, Ordering::Relaxed);
}

pub fn light() -> bool {
    LIGHT_MODE.load(Ordering::Relaxed)
}

/// Dark token -> light value. Tokens that look the same in both modes (text on the orange button, the paper of a drawing) are
/// missing on purpose and pass through unchanged. Contrast: TX and TX2 on BG and S1 are above 4.5:1, status colours above 3:1.
const LIGHT: &[(u32, u32)] = &[
    (BG, 0xf4f5f8),
    (S1, 0xffffff),
    (S2, 0xeff1f5),
    (S3, 0xe2e6ed),
    (LINE, 0xdde1e8),
    (LINE2, 0xcbd2dc),
    (TX, 0x1b2027),
    (TX2, 0x495360),
    (TX3, 0x6f7a87),
    (TERM, 0xeceff3),
    (ACC, 0xe5800f),
    (ACC_TX, 0xb25400),
    (VIO, 0x5560d9),
    (OK, 0x1a8f52),
    (WARN, 0xa87a00),
    (ERR, 0xd23f3a),
    // hover and active shades, text on a red field, scroll bars
    (0xf5a84f, 0xcf7208),
    (0xe08a2c, 0xb85f00),
    (0xf48a86, 0xe0605b),
    (0xe05a56, 0xb53530),
    (0xffb8b3, 0xb3261e),
    (0x3d444e, 0xc2c9d3),
    (0x57606b, 0xa3acb8),
];

fn pick(hex: u32) -> u32 {
    if !light() {
        return hex;
    }
    LIGHT
        .iter()
        .find(|(d, _)| *d == hex)
        .map_or(hex, |(_, l)| *l)
}

pub fn c(hex: u32) -> Hsla {
    rgb(pick(hex)).into()
}

/// A colour with alpha (`a` from 0 to 1), the `rgba(…, .14)` tints of the CSS.
pub fn ca(hex: u32, a: f32) -> Hsla {
    let mut x: Rgba = rgb(pick(hex));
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

/// Make gpui-component's global theme dark or light and map its slots to LazyCAD's tokens. Called at start and on every toggle.
pub fn apply(cx: &mut App, light: bool) {
    set_light(light);
    Theme::change(
        if light {
            ThemeMode::Light
        } else {
            ThemeMode::Dark
        },
        None,
        cx,
    );
    let t = Theme::global_mut(cx);
    // IBM Plex is not installed with the app, so the system falls back per character. On Windows that breaks Vietnamese words in
    // two at the stacked diacritics when a line wraps (ế, ắ), so name the font the fallback ends up with anyway.
    t.font_family = if cfg!(windows) {
        "Segoe UI"
    } else {
        "IBM Plex Sans"
    }
    .into();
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

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_token_has_a_different_light_value_and_the_switch_is_instant() {
        // The two modes share the process-wide flag: this is the only test that sets it, and it puts it back
        set_light(false);
        let dark_tx = c(TX);
        set_light(true);
        assert_ne!(c(TX), dark_tx, "text must change with the mode");
        assert_ne!(
            c(BG),
            rgb(BG).into(),
            "background must change with the mode"
        );
        assert_eq!(
            c(0x123456),
            rgb(0x123456).into(),
            "colours that are not tokens pass through"
        );
        set_light(false);
        assert_eq!(c(TX), dark_tx);
        for (dark, light) in LIGHT {
            assert_ne!(dark, light);
        }
        // every named token is in the table
        for t in [
            BG, S1, S2, S3, LINE, LINE2, TX, TX2, TX3, TERM, ACC, ACC_TX, VIO, OK, WARN, ERR,
        ] {
            assert!(
                LIGHT.iter().any(|(d, _)| *d == t),
                "{t:#x} has no light value"
            );
        }
    }
}
