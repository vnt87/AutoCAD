//! SOMA on GPUI (`rust/`, ADR-001 to ADR-008). The shell: projects, file tree, editor, viewer, versions.

mod app;
mod icons;
mod platform;
mod terminal;
mod theme;
mod timefmt;
mod viewer;

use gpui::{
    App, AppContext as _, Application, Bounds, KeyBinding, Menu, MenuItem, WindowBounds,
    WindowOptions, px, size,
};
use gpui_component::Root;

fn main() {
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
            cx.bind_keys([
                KeyBinding::new("secondary-s", app::SaveFile, None),
                KeyBinding::new("secondary-shift-s", app::SaveModel, None),
                KeyBinding::new("secondary-o", app::OpenFile, None),
                KeyBinding::new("secondary-n", app::NewModel, None),
                KeyBinding::new("secondary-,", app::ToggleSettings, None),
                KeyBinding::new("secondary-b", app::BuildModel, None),
                KeyBinding::new("secondary-q", app::Quit, None),
            ]);
            let bounds = Bounds::centered(None, size(px(1280.), px(800.)), cx);
            cx.open_window(
                WindowOptions {
                    window_bounds: Some(WindowBounds::Windowed(bounds)),
                    ..Default::default()
                },
                |window, cx| {
                    let view = cx.new(|cx| app::SomaApp::new(window, cx));
                    cx.new(|cx| Root::new(view, window, cx))
                },
            )
            .expect("open window");
            cx.activate(true);
        });
}
