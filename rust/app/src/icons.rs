//! Icons of the interface. The shapes come from the Electron app's `icons.ts` through `rust/scripts/gen-icons.mjs`
//! (`icons_gen.rs`); here they are served to GPUI as an asset source and drawn with `icon(name, size)`.

use std::borrow::Cow;

use gpui::{
    App, AssetSource, IntoElement, RenderOnce, Result, SharedString, Styled as _, Window, px, svg,
};

include!("icons_gen.rs");

/// Icons that exist only in the Rust app (not in the Electron `icons.ts`, so not in `icons_gen.rs`): the theme toggle. The
/// logo is here too and wins over the Electron one in `icons_gen.rs`: the cube of LazyCAD with its sleepy "z".
const EXTRA: &[(&str, &str)] = &[
    (
        "icons/logo.svg",
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"black\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.5 3.7 17.4 7.7 10.5 11.7 3.6 7.7z\" fill=\"black\"/><path d=\"M10.5 3.7 17.4 7.7v8L10.5 19.7 3.6 15.7v-8z\"/><path d=\"M3.6 7.7 10.5 11.7l6.9-4M10.5 11.7v8\"/><path d=\"M15.5 1h5l-5 4.5h5\"/></svg>",
    ),
    (
        "icons/sun.svg",
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"black\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6\"/></svg>",
    ),
    (
        "icons/moon.svg",
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"black\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z\"/></svg>",
    ),
];

/// The app's assets: only the icons. (gpui-component's own icon set is not bundled, LazyCAD draws its own.)
pub struct Assets;

impl AssetSource for Assets {
    fn load(&self, path: &str) -> Result<Option<Cow<'static, [u8]>>> {
        Ok(EXTRA
            .iter()
            .chain(ICONS)
            .find(|(p, _)| *p == path)
            .map(|(_, s)| Cow::Borrowed(s.as_bytes())))
    }

    fn list(&self, path: &str) -> Result<Vec<SharedString>> {
        Ok(EXTRA
            .iter()
            .chain(ICONS)
            .filter(|(p, _)| p.starts_with(path))
            .map(|(p, _)| SharedString::from(*p))
            .collect())
    }
}

/// An icon by its `icons.ts` name at `size` px. GPUI's `Svg` takes its colour only from its own style, not from the parent,
/// so this component reads the inherited text colour at render time: colour a parent with `.text_color(..)` as usual.
#[derive(IntoElement)]
pub struct Icon {
    name: String,
    size: f32,
}

pub fn icon(name: &str, size: f32) -> Icon {
    Icon {
        name: name.to_string(),
        size,
    }
}

impl RenderOnce for Icon {
    fn render(self, window: &mut Window, _cx: &mut App) -> impl IntoElement {
        svg()
            .path(SharedString::from(format!("icons/{}.svg", self.name)))
            .size(px(self.size))
            .flex_none()
            .text_color(window.text_style().color)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn serves_known_icons_only() {
        assert!(Assets.load("icons/logo.svg").unwrap().is_some());
        assert!(Assets.load("icons/sliders.svg").unwrap().is_some());
        assert!(Assets.load("icons/sun.svg").unwrap().is_some());
        assert!(Assets.load("icons/moon.svg").unwrap().is_some());
        assert!(Assets.load("icons/nope.svg").unwrap().is_none());
    }
}
