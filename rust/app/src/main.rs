//! SOMA on GPUI (`rust/`, ADR-001 to ADR-008). The shell: projects, file tree, editor, viewer, versions.

mod app;
mod icons;
mod platform;
mod terminal;
mod theme;
mod timefmt;
mod viewer;

use gpui::{
    App, AppContext as _, Application, Bounds, Menu, MenuItem, WindowBounds, WindowOptions, px,
    size,
};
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
    Application::new()
        .with_assets(icons::Assets)
        .run(|cx: &mut App| {
            gpui_component::init(cx);
            theme::apply(cx);
            cx.on_action(|_: &app::Quit, cx| cx.quit());
            cx.set_menus(vec![
                Menu {
                    name: "SOMA".into(),
                    items: vec![
                        MenuItem::action("Settings", app::ToggleSettings),
                        MenuItem::separator(),
                        MenuItem::action("Quit SOMA", app::Quit),
                    ],
                },
                Menu {
                    name: "File".into(),
                    items: vec![
                        MenuItem::action("New model", app::NewModel),
                        MenuItem::action("Open file ...", app::OpenFile),
                        MenuItem::action("Open folder ...", app::OpenFolder),
                        MenuItem::separator(),
                        MenuItem::action("Save file", app::SaveFile),
                        MenuItem::action("Save model", app::SaveModel),
                        MenuItem::action("Save model as ...", app::SaveModelAs),
                        MenuItem::separator(),
                        MenuItem::action("Export ZIP ...", app::ExportZip),
                        MenuItem::action("Export STEP ...", app::ExportStep),
                    ],
                },
                Menu {
                    name: "Model".into(),
                    items: vec![
                        MenuItem::action("Build", app::BuildModel),
                        MenuItem::action("Skills", app::ShowSkills),
                    ],
                },
                Menu {
                    name: "Help".into(),
                    items: vec![
                        MenuItem::action("User guide", app::ShowHelp),
                        MenuItem::action("Tutorial", app::StartTour),
                    ],
                },
            ]);
            // Shortcuts: `secondary` is Cmd on macOS and Ctrl elsewhere
            app::bind_keys(cx);
            let bounds = Bounds::centered(None, size(px(1280.), px(800.)), cx);
            // A window an external agent works in without showing it (`--soma-headless`) until it calls `show`
            let headless = app::headless_start();
            cx.open_window(
                WindowOptions {
                    window_bounds: Some(WindowBounds::Windowed(bounds)),
                    show: !headless,
                    focus: !headless,
                    ..Default::default()
                },
                |window, cx| {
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
