//! The application menu (macOS menu bar, Windows and Linux ignore it). A function, so a change of language rebuilds it.

use crate::app;
use crate::i18n::tr;
use gpui::{Menu, MenuItem};

pub fn menus() -> Vec<Menu> {
    vec![
        Menu {
            name: tr("LazyCAD").into(),
            items: vec![
                MenuItem::action(tr("Settings"), app::ToggleSettings),
                MenuItem::separator(),
                MenuItem::action(tr("Quit LazyCAD"), app::Quit),
            ],
        },
        Menu {
            name: tr("File").into(),
            items: vec![
                MenuItem::action(tr("New model"), app::NewModel),
                MenuItem::action(tr("Open file ..."), app::OpenFile),
                MenuItem::action(tr("Open folder ..."), app::OpenFolder),
                MenuItem::separator(),
                MenuItem::action(tr("Save file"), app::SaveFile),
                MenuItem::action(tr("Save model"), app::SaveModel),
                MenuItem::action(tr("Save model as ..."), app::SaveModelAs),
                MenuItem::separator(),
                MenuItem::action(tr("Export ZIP ..."), app::ExportZip),
                MenuItem::action(tr("Export STEP ..."), app::ExportStep),
            ],
        },
        Menu {
            name: tr("Model").into(),
            items: vec![
                MenuItem::action(tr("Build"), app::BuildModel),
                MenuItem::action(tr("Skills"), app::ShowSkills),
            ],
        },
        Menu {
            name: tr("Help").into(),
            items: vec![
                MenuItem::action(tr("User guide"), app::ShowHelp),
                MenuItem::action(tr("Tutorial"), app::StartTour),
            ],
        },
    ]
}
