//! LazyCAD on GPUI (`rust/`, ADR-001 to ADR-008). The shell: projects, file tree, editor, viewer, versions.

mod app;
mod holes;
mod i18n;
mod i18n_vi;
mod icons;
mod menus;
mod platform;
mod terminal;
mod theme;
mod timefmt;
mod viewer;
mod viewport;

use gpui::{App, AppContext as _, Application, Bounds, WindowBounds, WindowOptions, px, size};
use gpui_component::Root;

fn main() {
    // gpui renders through a DirectComposition visual on Windows, which covers the native webview
    // child window (the 3D viewer) instead of letting DWM composite it on top; the ordinary window
    // swap chain composites correctly (seen 2026-12-14, the viewer stayed invisible without it).
    #[cfg(windows)]
    // SAFETY: before any thread starts, so no other thread reads the environment yet.
    unsafe {
        std::env::set_var("GPUI_DISABLE_DIRECT_COMPOSITION", "1")
    };
    soma_core::agents::refresh_path();
    Application::new()
        .with_assets(icons::Assets)
        .run(|cx: &mut App| {
            gpui_component::init(cx);
            // The saved choice: dark or light, English or Vietnamese (Settings, appearance)
            let saved = soma_core::settings::read_settings(&soma_core::paths::AppDirs::new(
                platform::user_data_dir(),
            ))
            .settings;
            i18n::set_vi(saved["appearance"]["language"] == "vi");
            theme::apply(cx, saved["appearance"]["theme"] == "light");
            cx.on_action(|_: &app::Quit, cx| cx.quit());
            cx.set_menus(menus::menus());
            // Shortcuts: `secondary` is Cmd on macOS and Ctrl elsewhere
            app::bind_keys(cx);
            let bounds = Bounds::centered(None, size(px(1280.), px(800.)), cx);
            // A window an external agent works in without showing it (`--soma-headless`) until it calls `show`
            let headless = app::headless_start();
            cx.open_window(
                WindowOptions {
                    window_bounds: Some(WindowBounds::Windowed(bounds)),
                    titlebar: Some(app::titlebar::options()),
                    show: !headless,
                    focus: !headless,
                    ..Default::default()
                },
                |window, cx| {
                    window.set_window_title("LazyCAD");
                    let view = cx.new(|cx| app::SomaApp::new(window, cx));
                    cx.new(|cx| Root::new(view, window, cx))
                },
            )
            .expect("open window");
            if !headless {
                cx.activate(true);
            }
        });
}
