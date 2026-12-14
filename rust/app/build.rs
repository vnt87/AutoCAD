//! The app's Windows resources. gpui 0.2.2 loads the window icon (title bar, taskbar, Alt-Tab) from
//! resource id 1 of the executable and embeds only its manifest, so the icon comes from here (the
//! Electron app's icon, copied to `resources/icon.ico`).

fn main() {
    #[cfg(windows)]
    {
        embed_resource::compile("resources/windows/app.rc", embed_resource::NONE)
            .manifest_optional()
            .expect("compile resources/windows/app.rc");
    }
}
