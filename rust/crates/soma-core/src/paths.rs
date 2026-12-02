//! App data locations (`app/src/main/paths.ts`). The data folder is passed in so tests never touch a real profile.

use std::fs;
use std::path::{Component, Path, PathBuf};

/// The folders of the app data, all derived from one root (`SOMA_USER_DATA` in tests, the platform data folder otherwise).
#[derive(Debug, Clone)]
pub struct AppDirs {
    pub user_data: PathBuf,
}

impl AppDirs {
    pub fn new(user_data: impl Into<PathBuf>) -> Self {
        Self {
            user_data: user_data.into(),
        }
    }

    /// `SOMA_USER_DATA` when set, otherwise `fallback` (the platform's application data folder, chosen by the shell).
    pub fn from_env(fallback: impl Into<PathBuf>) -> Self {
        match std::env::var_os("SOMA_USER_DATA").filter(|v| !v.is_empty()) {
            Some(v) => Self::new(v),
            None => Self::new(fallback),
        }
    }

    fn join(&self, name: &str) -> PathBuf {
        self.user_data.join(name)
    }
    pub fn workspaces(&self) -> PathBuf {
        self.join("workspaces")
    }
    pub fn folders_file(&self) -> PathBuf {
        self.join("folders.json")
    }
    pub fn project_state(&self) -> PathBuf {
        self.join("projects")
    }
    pub fn app_state_file(&self) -> PathBuf {
        self.join("state.json")
    }
    pub fn settings_file(&self) -> PathBuf {
        self.join("settings.json")
    }
    pub fn backups(&self) -> PathBuf {
        self.join("workspace-backups")
    }
    pub fn edit_backups(&self, id: &str) -> PathBuf {
        self.backups().join(format!("{id}-editor"))
    }
    pub fn skill_backups(&self, id: &str) -> PathBuf {
        self.backups().join(format!("{id}-skills"))
    }
    pub fn library_backups(&self) -> PathBuf {
        self.backups().join("skills-library")
    }
    pub fn previews(&self) -> PathBuf {
        self.join("previews")
    }
    pub fn thumbnails(&self) -> PathBuf {
        self.join("thumbnails")
    }
    pub fn logs(&self) -> PathBuf {
        self.join("logs")
    }
    /// Empty start folder of the prewarmed Python processes (nothing in it may shadow a module).
    pub fn warm(&self) -> PathBuf {
        self.join("python-start")
    }
    pub fn user_skills(&self) -> PathBuf {
        self.join("skills")
    }
    pub fn open_models(&self) -> PathBuf {
        self.join("open-models")
    }
}

/// Lexical `path.resolve`: joins, drops `.` and applies `..` without touching the disk.
fn lexical(root: &Path, rel: &str) -> PathBuf {
    let rel_path = Path::new(rel);
    let mut base = if rel_path.is_absolute() {
        PathBuf::new()
    } else {
        root.to_path_buf()
    };
    let mut out = PathBuf::new();
    for c in base.components().chain(rel_path.components()) {
        match c {
            Component::CurDir => {}
            Component::ParentDir => {
                out.pop();
            }
            other => out.push(other.as_os_str()),
        }
    }
    base.clear();
    out
}

fn exists(p: &Path) -> bool {
    fs::symlink_metadata(p).is_ok()
}

/// Resolves `rel` relative to the project folder and refuses everything that lands outside, also through links
/// (`resolveInside`). The UI never gets access to other files of the computer. A target that does not exist yet is
/// judged by the nearest existing folder above it, or a link further up (say `.soma` pointing out) could let new files
/// land outside the project.
pub fn resolve_inside(root: &Path, rel: &str) -> Result<PathBuf, String> {
    let outside = || format!("Path is outside the project: {rel}");
    let abs = lexical(root, rel);
    if !abs.starts_with(lexical(root, ".")) {
        return Err(outside());
    }
    let mut probe = abs.clone();
    let mut rest: Vec<std::ffi::OsString> = Vec::new();
    while !exists(&probe) {
        let Some(name) = probe.file_name().map(|n| n.to_os_string()) else {
            break;
        };
        rest.push(name);
        if !probe.pop() {
            break;
        }
    }
    let mut real = fs::canonicalize(&probe).map_err(|e| e.to_string())?;
    real.extend(rest.iter().rev());
    let real_root = fs::canonicalize(root).map_err(|e| e.to_string())?;
    if !real.starts_with(real_root) {
        return Err(outside());
    }
    Ok(abs)
}

fn runtime_python(dir: &Path) -> PathBuf {
    if cfg!(windows) {
        dir.join("python.exe")
    } else {
        dir.join("bin").join("python3")
    }
}

/// Where a package puts the bundled Python: `Resources/python` in a macOS bundle, `resources/python` beside the program
/// elsewhere (the same place the Electron app uses).
pub fn runtime_dirs_for_exe(exe_dir: &Path) -> Vec<PathBuf> {
    vec![
        exe_dir.join("../Resources/python"),
        exe_dir.join("resources/python"),
    ]
}

fn installed_runtime_dirs() -> Vec<PathBuf> {
    std::env::current_exe()
        .ok()
        .and_then(|e| e.parent().map(runtime_dirs_for_exe))
        .unwrap_or_default()
}

/// The Python of the base environment: `SOMA_PYTHON`, the bundled runtime, then `python3` (`python.exe` on Windows).
pub fn python_exe(bundled_dir: Option<&Path>) -> PathBuf {
    if let Some(p) = std::env::var_os("SOMA_PYTHON").filter(|v| !v.is_empty()) {
        return PathBuf::from(p);
    }
    // Callers pass `None`; an installed package carries the runtime next to the resources (build_runtime.py output),
    // so look there too instead of making every call site find it.
    let installed = installed_runtime_dirs();
    for dir in bundled_dir
        .into_iter()
        .chain(installed.iter().map(|p| p.as_path()))
    {
        let exe = runtime_python(dir);
        if exe.exists() {
            return exe;
        }
    }
    PathBuf::from(if cfg!(windows) {
        "python.exe"
    } else {
        "python3"
    })
}

/// Environment for every Python process of the app: UTF-8, and no `__pycache__` (it would break the macOS signature).
pub fn python_env() -> Vec<(&'static str, &'static str)> {
    vec![
        ("PYTHONUTF8", "1"),
        ("PYTHONIOENCODING", "utf-8"),
        ("PYTHONDONTWRITEBYTECODE", "1"),
    ]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn installed_runtime_is_found_next_to_the_resources() {
        let dirs = runtime_dirs_for_exe(Path::new("/Applications/SOMA.app/Contents/MacOS"));
        assert!(dirs[0].ends_with("MacOS/../Resources/python"));
        assert!(dirs[1].ends_with("MacOS/resources/python"));
        let tmp = std::env::temp_dir().join(format!("soma-rt-{}", std::process::id()));
        let py = runtime_python(&tmp);
        std::fs::create_dir_all(py.parent().unwrap()).unwrap();
        std::fs::write(&py, "").unwrap();
        if std::env::var_os("SOMA_PYTHON").is_none() {
            assert_eq!(python_exe(Some(&tmp)), py);
        }
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn dirs_follow_the_root() {
        let d = AppDirs::new("/data");
        assert_eq!(d.settings_file(), Path::new("/data/settings.json"));
        assert_eq!(
            d.edit_backups("m1"),
            Path::new("/data/workspace-backups/m1-editor")
        );
    }

    #[test]
    fn resolve_inside_refuses_escapes() {
        let d = tempfile::tempdir().unwrap();
        let root = d.path();
        assert_eq!(
            resolve_inside(root, "a/./b/../c").unwrap(),
            root.join("a/c")
        );
        assert!(resolve_inside(root, "../x").is_err());
        assert!(resolve_inside(root, "a/../../x").is_err());
        assert!(resolve_inside(root, "/etc/passwd").is_err());
        assert_eq!(resolve_inside(root, ".").unwrap(), root);
    }

    #[cfg(unix)]
    #[test]
    fn resolve_inside_follows_links() {
        let d = tempfile::tempdir().unwrap();
        let (root, outside) = (d.path().join("p"), d.path().join("out"));
        fs::create_dir_all(&root).unwrap();
        fs::create_dir_all(&outside).unwrap();
        std::os::unix::fs::symlink(&outside, root.join(".soma")).unwrap();
        // a new file below a link that points out must not be accepted
        assert!(resolve_inside(&root, ".soma/new.txt").is_err());
        assert!(resolve_inside(&root, "ok/new.txt").is_ok());
    }
}
