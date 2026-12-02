//! The project environment (`app/src/main/packages.ts`, E25, E67): a small venv per model under `.soma/env`, made by
//! `soma env`. It sees the base environment, so it costs about 0.6 MB, and the agent installs extra packages with pip
//! (the terminals point pip here through `PIP_PYTHON`). It goes neither into the ZIP nor into Git. What the model imports
//! `soma build` keeps in `requirements.txt`. If something of it is missing (another computer, an old version restored),
//! the app installs it before the next build.

use crate::build::run_python;
use crate::paths::resolve_inside;
use regex::Regex;
use serde_json::Value;
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::LazyLock;
use std::time::Duration;

/// Same as `FORMAT` in `python/soma/env.py`.
pub const ENV_FORMAT: i64 = 1;
const INSTALL_TIMEOUT: Duration = Duration::from_secs(10 * 60);

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct EnvPaths {
    pub env: PathBuf,
    pub scripts: PathBuf,
    pub python: PathBuf,
}

/// Paths of the project environment. They are fixed before it exists: terminals get them when they open.
pub fn env_paths(dir: &Path) -> EnvPaths {
    let env = dir.join(".soma/env");
    let scripts = env.join(if cfg!(windows) { "Scripts" } else { "bin" });
    let python = scripts.join(if cfg!(windows) {
        "python.exe"
    } else {
        "python"
    });
    EnvPaths {
        env,
        scripts,
        python,
    }
}

/// `soma-env.json`, written by `soma env`.
fn read_info(env: &Path) -> Option<Value> {
    serde_json::from_str(&fs::read_to_string(env.join("soma-env.json")).ok()?).ok()
}

/// The same file? Compared by real path, ignoring case where the system does.
pub fn same_path(a: &Path, b: &Path) -> bool {
    let real = |p: &Path| fs::canonicalize(p).unwrap_or_else(|_| p.to_path_buf());
    let (a, b) = (real(a), real(b));
    if cfg!(any(windows, target_os = "macos")) {
        a.to_string_lossy().to_lowercase() == b.to_string_lossy().to_lowercase()
    } else {
        a == b
    }
}

/// Does the environment fit the base (the same Python, base packages unchanged since)? Then no Python has to start on
/// opening. If the base changes (a new app, a package installed into the base), `soma env` brings it up to date.
pub fn env_is_current(dir: &Path, base_python: &Path) -> bool {
    let p = env_paths(dir);
    let Some(info) = read_info(&p.env) else {
        return false;
    };
    if info["format"].as_i64() != Some(ENV_FORMAT)
        || !p.python.exists()
        || !p.env.join("pyvenv.cfg").exists()
    {
        return false;
    }
    let Some(recorded) = info["base_python"].as_str() else {
        return false;
    };
    if !same_path(Path::new(recorded), base_python) {
        return false;
    }
    let sites = info["base_sites"].as_array().map_or(&[][..], Vec::as_slice);
    let mtimes = info["base_mtimes"]
        .as_array()
        .map_or(&[][..], Vec::as_slice);
    !sites.is_empty()
        && sites.iter().enumerate().all(|(i, s)| {
            let Some(path) = s.as_str() else { return false };
            let ms = fs::metadata(path)
                .ok()
                .and_then(|m| m.modified().ok())
                .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                .map(|d| d.as_millis() as f64);
            ms.is_some_and(|ms| {
                ms.floor() == mtimes.get(i).and_then(Value::as_f64).unwrap_or(f64::NAN)
            })
        })
}

/// `soma env` with the base Python: create the project environment or bring it up to date (about 0.5 s). Returns an error
/// text or `None`. Started in an empty folder so no file of the project shadows a module.
pub fn ensure_env(dir: &Path, python: &Path, empty_cwd: &Path) -> Option<String> {
    let _ = fs::create_dir_all(empty_cwd);
    let r = run_python(
        python,
        &[
            "-m",
            "soma",
            "env",
            "--project",
            &dir.to_string_lossy(),
            "--json",
        ],
        empty_cwd,
        Duration::from_secs(60),
        &[],
    );
    if let Some(Ok(res)) = r
        .out
        .trim()
        .lines()
        .last()
        .map(serde_json::from_str::<Value>)
    {
        if let Some(note) = res["note"].as_str() {
            eprintln!("[soma] {note}");
        }
        if res["ok"] == true {
            return None;
        }
        if let Some(e) = res["error"].as_str() {
            return Some(e.to_string());
        }
    }
    let text = if r.err.trim().is_empty() {
        &r.out
    } else {
        &r.err
    };
    let tail: Vec<&str> = text
        .trim()
        .lines()
        .rev()
        .take(3)
        .collect::<Vec<_>>()
        .into_iter()
        .rev()
        .collect();
    Some(format!(
        "Could not create the project environment ({}): {}",
        python.display(),
        tail.join(" ")
    ))
}

/// A package name as pip compares it: runs of `-`, `_` and `.` are one `-`, lower case.
fn norm(name: &str) -> String {
    let mut out = String::new();
    let mut sep = false;
    for c in name.chars() {
        if matches!(c, '-' | '_' | '.') {
            sep = true;
        } else {
            if sep {
                out.push('-');
                sep = false;
            }
            out.push(c.to_ascii_lowercase());
        }
    }
    if sep {
        out.push('-');
    }
    out
}

/// A line of `requirements.txt`: the package name (normalized) and the pinned version if given. Options (`-...`) have no name.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Requirement {
    pub name: Option<String>,
    pub version: Option<String>,
    pub line: String,
}

static REQ: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"^([A-Za-z0-9][A-Za-z0-9._-]*)\s*(?:\[[^\]]*\])?\s*(?:==\s*([^\s;,]+))?")
        .expect("REQ")
});

pub fn parse_requirements(text: &str) -> Vec<Requirement> {
    let mut out = Vec::new();
    for raw in text.split('\n') {
        let raw = raw.trim_end_matches('\r');
        let line = raw.split(" #").next().unwrap_or("").trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let m = REQ.captures(line);
        out.push(Requirement {
            name: m
                .as_ref()
                .filter(|_| !line.starts_with('-'))
                .map(|c| norm(&c[1])),
            version: m
                .as_ref()
                .and_then(|c| c.get(2))
                .map(|v| v.as_str().to_string()),
            line: line.to_string(),
        });
    }
    out
}

/// Installed packages of the project environment (name normalized, version) by `METADATA` in site-packages.
fn installed_in_env(env: &Path) -> BTreeMap<String, String> {
    let mut have = BTreeMap::new();
    let site_rel = read_info(env).and_then(|i| i["site"].as_str().map(String::from));
    let site = env.join(site_rel.unwrap_or_else(|| {
        if cfg!(windows) {
            "Lib/site-packages".into()
        } else {
            String::new()
        }
    }));
    let Ok(entries) = fs::read_dir(&site) else {
        return have;
    };
    for e in entries.flatten() {
        let name = e.file_name().to_string_lossy().into_owned();
        if !name.ends_with(".dist-info") {
            continue;
        }
        // incomplete: counts as not installed
        let Ok(meta) = fs::read_to_string(site.join(&name).join("METADATA")) else {
            continue;
        };
        let head = meta.replace("\r\n", "\n");
        let head = head.split("\n\n").next().unwrap_or("");
        let field = |k: &str| {
            head.lines()
                .find_map(|l| l.strip_prefix(k).map(|v| v.trim().to_string()))
        };
        if let (Some(n), Some(v)) = (field("Name:"), field("Version:")) {
            have.insert(norm(&n), v);
        }
    }
    have
}

/// Package names of the base (from the constraints `soma env` writes). They always count as present: the base wins.
fn base_packages(env: &Path) -> BTreeSet<String> {
    fs::read_to_string(env.join("base-constraints.txt"))
        .map(|t| {
            parse_requirements(&t)
                .into_iter()
                .filter_map(|r| r.name)
                .collect()
        })
        .unwrap_or_default()
}

/// The model's package list, like `requirements_path` in `python/soma/env.py`: an opened folder (folder mode) has it in
/// `.soma/`, a `requirements.txt` there is the user's. `project.json` names it then under `requirements`.
pub fn requirements_file(dir: &Path) -> PathBuf {
    let rel = fs::read_to_string(dir.join(".soma/project.json"))
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
        .and_then(|v| {
            v["requirements"]
                .as_str()
                .filter(|s| !s.is_empty())
                .map(String::from)
        });
    rel.and_then(|r| resolve_inside(dir, &r).ok())
        .unwrap_or_else(|| dir.join("requirements.txt"))
}

/// Lines of `requirements.txt` that are missing in the project environment or have another version there.
fn missing_lines(dir: &Path) -> Vec<Requirement> {
    let Ok(text) = fs::read_to_string(requirements_file(dir)) else {
        return Vec::new();
    };
    let env = env_paths(dir).env;
    let (have, base) = (installed_in_env(&env), base_packages(&env));
    parse_requirements(&text)
        .into_iter()
        .filter(|r| {
            let Some(name) = &r.name else { return false };
            if base.contains(name) {
                return false;
            }
            match have.get(name) {
                None => true,
                Some(v) => r.version.as_ref().is_some_and(|want| want != v),
            }
        })
        .collect()
}

/// Missing packages from `requirements.txt` for display (like `tabulate==0.10.0`). Empty: nothing to do.
pub fn missing_packages(dir: &Path) -> Vec<String> {
    missing_lines(dir).into_iter().map(|r| r.line).collect()
}

/// Installs what `requirements.txt` says is missing with the pip of the project environment (the constraints of the
/// base are in its `pip.ini`). Options from the file (`--index-url`, say) go along. Returns an error text or `None`.
pub fn install_missing(dir: &Path) -> Option<String> {
    let missing = missing_lines(dir);
    if missing.is_empty() {
        return None;
    }
    let p = env_paths(dir);
    let options: Vec<String> = fs::read_to_string(requirements_file(dir))
        .map(|t| {
            parse_requirements(&t)
                .into_iter()
                .filter(|r| r.name.is_none())
                .map(|r| r.line)
                .collect()
        })
        .unwrap_or_default();
    let list = p.env.join("restore-requirements.txt");
    let body: Vec<&str> = options
        .iter()
        .map(String::as_str)
        .chain(missing.iter().map(|r| r.line.as_str()))
        .collect();
    if let Err(e) = fs::write(&list, format!("{}\n", body.join("\n"))) {
        return Some(format!("Could not write the package list: {e}"));
    }
    let r = run_python(
        &p.python,
        &["-m", "pip", "install", "-r", &list.to_string_lossy()],
        dir,
        INSTALL_TIMEOUT,
        &["PIP_PYTHON"],
    );
    if r.ok {
        return None;
    }
    let text = if r.err.trim().is_empty() {
        &r.out
    } else {
        &r.err
    };
    let tail: Vec<&str> = text
        .trim()
        .lines()
        .filter(|l| !l.trim().is_empty())
        .collect::<Vec<_>>()
        .into_iter()
        .rev()
        .take(4)
        .collect::<Vec<_>>()
        .into_iter()
        .rev()
        .collect();
    let names: Vec<&str> = missing.iter().map(|m| m.line.as_str()).collect();
    Some(format!(
        "Could not install packages from requirements.txt ({}).\n{}",
        names.join(", "),
        tail.join("\n")
    ))
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    fn write(p: &Path, text: &str) {
        fs::create_dir_all(p.parent().unwrap()).unwrap();
        fs::write(p, text).unwrap();
    }

    #[test]
    fn names_and_requirement_lines() {
        assert_eq!(norm("Foo_Bar.baz--X"), "foo-bar-baz-x");
        let r = parse_requirements(
            "# comment\n\ntabulate==0.10.0  # pinned\nNumPy[extra] >= 1\n--index-url https://x\r\nbd_warehouse\n-e .\n",
        );
        let names: Vec<_> = r
            .iter()
            .map(|r| (r.name.as_deref(), r.version.as_deref()))
            .collect();
        assert_eq!(
            names,
            [
                (Some("tabulate"), Some("0.10.0")),
                (Some("numpy"), None),
                (None, None),
                (Some("bd-warehouse"), None),
                (None, None)
            ]
        );
        assert_eq!(r[0].line, "tabulate==0.10.0");
        assert_eq!(r[2].line, "--index-url https://x");
    }

    #[test]
    fn missing_means_not_installed_or_another_version_and_the_base_wins() {
        let d = tempfile::tempdir().unwrap();
        let dir = d.path();
        write(
            &dir.join("requirements.txt"),
            "tabulate==0.10.0\nrich==13.0\nnumpy\nscipy\n",
        );
        let env = env_paths(dir).env;
        write(
            &env.join("soma-env.json"),
            r#"{"format":1,"site":"lib/site-packages"}"#,
        );
        let site = env.join("lib/site-packages");
        write(
            &site.join("tabulate-0.9.0.dist-info/METADATA"),
            "Name: tabulate\nVersion: 0.9.0\n\nlong text\nName: other\n",
        );
        write(
            &site.join("Rich-13.0.dist-info/METADATA"),
            "Metadata-Version: 2.1\r\nName: Rich\r\nVersion: 13.0\r\n\r\nbody",
        );
        write(&site.join("broken.dist-info/readme"), "no metadata");
        write(&env.join("base-constraints.txt"), "numpy==2.0\n");
        // tabulate: wrong version; rich: right (name case and separators do not matter); numpy: in the base; scipy: absent
        assert_eq!(missing_packages(dir), ["tabulate==0.10.0", "scipy"]);
    }

    #[test]
    fn requirements_can_live_in_soma_for_an_opened_folder() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(
            requirements_file(d.path()),
            d.path().join("requirements.txt")
        );
        write(
            &d.path().join(".soma/project.json"),
            r#"{"requirements":".soma/requirements.txt"}"#,
        );
        assert_eq!(
            requirements_file(d.path()),
            d.path().join(".soma/requirements.txt")
        );
        write(
            &d.path().join(".soma/project.json"),
            r#"{"requirements":"../outside.txt"}"#,
        );
        assert_eq!(
            requirements_file(d.path()),
            d.path().join("requirements.txt"),
            "a path that leaves the folder is not used"
        );
        write(&d.path().join(".soma/project.json"), "{ broken");
        assert_eq!(
            requirements_file(d.path()),
            d.path().join("requirements.txt")
        );
    }

    #[test]
    fn the_environment_is_current_only_for_the_same_python_and_unchanged_base() {
        let d = tempfile::tempdir().unwrap();
        let dir = d.path().join("model");
        let base_site = d.path().join("base-site");
        fs::create_dir_all(&base_site).unwrap();
        let ms = fs::metadata(&base_site)
            .unwrap()
            .modified()
            .unwrap()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_millis();
        let python = d.path().join("python3");
        fs::write(&python, "").unwrap();
        let p = env_paths(&dir);
        write(&p.python, "");
        write(&p.env.join("pyvenv.cfg"), "home = x");
        let info = |base: &Path, ms: u128| {
            format!(
                r#"{{"format":1,"base_python":"{}","base_sites":["{}"],"base_mtimes":[{ms}]}}"#,
                base.display(),
                base_site.display()
            )
        };
        write(&p.env.join("soma-env.json"), &info(&python, ms));
        assert!(env_is_current(&dir, &python));
        assert!(
            !env_is_current(&dir, &d.path().join("other-python")),
            "another Python"
        );
        write(&p.env.join("soma-env.json"), &info(&python, ms + 1000));
        assert!(!env_is_current(&dir, &python), "the base changed");
        write(
            &p.env.join("soma-env.json"),
            &info(&python, ms).replace("\"format\":1", "\"format\":2"),
        );
        assert!(!env_is_current(&dir, &python), "another format");
    }

    #[test]
    fn ensure_env_and_install_run_python_and_report() {
        use std::os::unix::fs::PermissionsExt;
        let d = tempfile::tempdir().unwrap();
        let model = d.path().join("model");
        fs::create_dir_all(&model).unwrap();
        let script = |name: &str, body: &str| {
            let p = d.path().join(name);
            fs::write(&p, format!("#!/bin/sh\n{body}\n")).unwrap();
            fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
            p
        };
        let ok = script("py-ok", r#"echo '{"ok": true, "note": "created"}'"#);
        assert_eq!(ensure_env(&model, &ok, &d.path().join("start")), None);
        let bad = script(
            "py-bad",
            r#"echo '{"ok": false, "error": "no venv module"}'"#,
        );
        assert_eq!(
            ensure_env(&model, &bad, &d.path().join("start")).as_deref(),
            Some("no venv module")
        );
        let dead = script("py-dead", "echo 'boom' >&2; exit 1");
        assert!(
            ensure_env(&model, &dead, &d.path().join("start"))
                .unwrap()
                .starts_with("Could not create the project environment")
        );
        // install: the environment's python is a script that records what pip was asked and that PIP_PYTHON is unset
        write(
            &model.join("requirements.txt"),
            "--index-url https://x\nscipy==1.0\n",
        );
        let p = env_paths(&model);
        write(&p.env.join("soma-env.json"), r#"{"format":1}"#);
        fs::create_dir_all(&p.scripts).unwrap();
        fs::write(&p.python, "#!/bin/sh\necho \"$@\" > \"$(dirname \"$0\")/../asked.txt\"; echo \"pip=${PIP_PYTHON-unset}\" >> \"$(dirname \"$0\")/../asked.txt\"; cat \"$5\" >> \"$(dirname \"$0\")/../asked.txt\"\n").unwrap();
        fs::set_permissions(&p.python, fs::Permissions::from_mode(0o755)).unwrap();
        // SAFETY: no other test reads or writes PIP_PYTHON; it only has to be set while this test runs pip
        unsafe { std::env::set_var("PIP_PYTHON", "must-not-reach-pip") };
        assert_eq!(install_missing(&model), None);
        let asked = fs::read_to_string(p.env.join("asked.txt")).unwrap();
        assert!(
            asked.contains("-m pip install -r")
                && asked.contains("pip=unset")
                && asked.contains("--index-url https://x\nscipy==1.0"),
            "{asked}"
        );
        // nothing missing, nothing to run
        write(&model.join("requirements.txt"), "# nothing\n");
        assert_eq!(install_missing(&model), None);
    }
}
