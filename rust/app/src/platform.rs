//! Where things live on this computer.

use std::path::PathBuf;

/// The app data folder. `SOMA_USER_DATA` wins (tests). Otherwise a folder of its own, so the Rust app never touches
/// the data of the Electron app while both exist.
pub fn user_data_dir() -> PathBuf {
    if let Some(p) = std::env::var_os("SOMA_USER_DATA").filter(|v| !v.is_empty()) {
        return PathBuf::from(p);
    }
    let home = || {
        std::env::var_os("HOME")
            .map(PathBuf::from)
            .unwrap_or_default()
    };
    if cfg!(target_os = "macos") {
        home().join("Library/Application Support/SOMA-rs")
    } else if cfg!(windows) {
        std::env::var_os("APPDATA")
            .map(PathBuf::from)
            .unwrap_or_else(home)
            .join("SOMA-rs")
    } else {
        std::env::var_os("XDG_DATA_HOME")
            .map(PathBuf::from)
            .unwrap_or_else(|| home().join(".local/share"))
            .join("SOMA-rs")
    }
}

/// Where the bundled resources (`template/`, `skills/`, `somaai/`, `help/`) are. In order: `SOMA_RESOURCES`; next to the
/// program in an installed app (`Resources/` in a macOS bundle, `resources/` beside the executable elsewhere); then the
/// resources of this repository (development).
pub fn resources_dir() -> PathBuf {
    if let Some(p) = std::env::var_os("SOMA_RESOURCES").filter(|v| !v.is_empty()) {
        return PathBuf::from(p);
    }
    if let Some(exe_dir) = std::env::current_exe()
        .ok()
        .and_then(|e| e.parent().map(PathBuf::from))
    {
        for candidate in [exe_dir.join("../Resources"), exe_dir.join("resources")] {
            if candidate.join("template").is_dir() {
                return candidate;
            }
        }
    }
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../app/resources")
}

/// The template for new models: `SOMA_TEMPLATE`, else `template/` of the resources.
pub fn template_dir() -> PathBuf {
    std::env::var_os("SOMA_TEMPLATE")
        .map(PathBuf::from)
        .unwrap_or_else(|| resources_dir().join("template"))
}

/// The bundled skills: `SOMA_SKILLS`, else `skills/` of the resources.
pub fn skills_dir() -> PathBuf {
    std::env::var_os("SOMA_SKILLS")
        .map(PathBuf::from)
        .unwrap_or_else(|| resources_dir().join("skills"))
}

/// LazyCAD AI's own files for pi (`soma.ts`, `system.md`): `SOMA_AI_RESOURCES`, else `somaai/` of the resources.
pub fn ai_resources_dir() -> PathBuf {
    std::env::var_os("SOMA_AI_RESOURCES")
        .map(PathBuf::from)
        .unwrap_or_else(|| resources_dir().join("somaai"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn resources_follow_the_environment_then_the_repository() {
        // No assertion on the environment variable (tests run in parallel); the repository fallback must hold the files
        let r = std::env::var_os("SOMA_RESOURCES")
            .map(PathBuf::from)
            .unwrap_or_else(resources_dir);
        assert!(r.join("template").is_dir() || std::env::var_os("SOMA_RESOURCES").is_some());
        assert!(
            template_dir().ends_with("template") || std::env::var_os("SOMA_TEMPLATE").is_some()
        );
        assert!(skills_dir().ends_with("skills") || std::env::var_os("SOMA_SKILLS").is_some());
    }
}
