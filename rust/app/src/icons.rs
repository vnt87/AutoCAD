//! Icons of the interface. The shapes come from the Electron app's `icons.ts` through `rust/scripts/gen-icons.mjs`
//! (`icons_gen.rs`); here they are served to GPUI as an asset source and drawn with `icon(name, size)`.

use std::borrow::Cow;

use gpui::{
    App, AssetSource, IntoElement, RenderOnce, Result, SharedString, Styled as _, Window, px, svg,
};

include!("icons_gen.rs");

/// The app's assets: only the icons. (gpui-component's own icon set is not bundled, SOMA draws its own.)
pub struct Assets;

impl AssetSource for Assets {
    fn load(&self, path: &str) -> Result<Option<Cow<'static, [u8]>>> {
        Ok(ICONS
            .iter()
            .find(|(p, _)| *p == path)
            .map(|(_, s)| Cow::Borrowed(s.as_bytes())))
    }

    fn list(&self, path: &str) -> Result<Vec<SharedString>> {
        Ok(ICONS
            .iter()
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
        assert!(Assets.load("icons/nope.svg").unwrap().is_none());
    }
}
