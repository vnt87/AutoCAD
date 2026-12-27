//! Known command line agents and their detection (`app/src/main/agents.ts`, `KNOWN_AGENTS` of `shared/settings.ts`).

use std::process::{Command, Stdio};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct KnownAgent {
    pub id: &'static str,
    pub label: &'static str,
    pub command: &'static str,
}

/// The app installs nothing, it only detects them (E4). Others run in a plain terminal.
pub const KNOWN_AGENTS: [KnownAgent; 4] = [
    KnownAgent {
        id: "claude",
        label: "Claude Code",
        command: "claude",
    },
    KnownAgent {
        id: "opencode",
        label: "OpenCode",
        command: "opencode",
    },
    KnownAgent {
        id: "codex",
        label: "Codex",
        command: "codex",
    },
    KnownAgent {
        id: "gemini",
        label: "Gemini CLI",
        command: "gemini",
    },
];

/// One PATH value from the registry (`reg query`), %VARS% expanded. None when it cannot be read.
#[cfg(windows)]
fn registry_path(key: &str) -> Option<String> {
    let out = Command::new("reg")
        .args(["query", key, "/v", "Path"])
        .stderr(Stdio::null())
        .output()
        .ok()?;
    let text = String::from_utf8_lossy(&out.stdout).to_string();
    let line = text.lines().find(|l| l.trim_start().starts_with("Path"))?;
    // "    Path    REG_EXPAND_SZ    C:\a;%USERPROFILE%\b"
    let value = line
        .trim_start()
        .splitn(3, "    ")
        .nth(2)?
        .trim()
        .to_string();
    let mut expanded = String::new();
    let mut rest = value.as_str();
    while let Some(i) = rest.find('%') {
        expanded.push_str(&rest[..i]);
        let after = &rest[i + 1..];
        match after.find('%') {
            Some(j) => {
                let name = &after[..j];
                expanded.push_str(&std::env::var(name).unwrap_or_else(|_| format!("%{name}%")));
                rest = &after[j + 1..];
            }
            None => {
                expanded.push('%');
                rest = after;
            }
        }
    }
    expanded.push_str(rest);
    Some(expanded)
}

/// A program started from the desktop gets the PATH Explorer had when it started, so an agent installed since then (Claude Code,
/// npm's folder) is not found although a fresh terminal finds it. Appends what the registry has now that this process lacks:
/// detection and the terminals then agree with a new terminal window. Call before any thread starts. No-op off Windows.
pub fn refresh_path() {
    #[cfg(windows)]
    if let Some(path) = refreshed_path(&std::env::var("PATH").unwrap_or_default()) {
        // SAFETY: documented to run before any thread starts.
        unsafe { std::env::set_var("PATH", path) };
    }
}

/// `current` with the registry's folders it lacks at the end, None when it has them all. Apart from `refresh_path` so that the
/// test does not change the PATH of the whole test process: tests running at the same time would lose `git`.
#[cfg(windows)]
fn refreshed_path(current: &str) -> Option<String> {
    let mut dirs: Vec<String> = current
        .split(';')
        .filter(|d| !d.is_empty())
        .map(String::from)
        .collect();
    let known = |dirs: &[String], d: &str| {
        dirs.iter().any(|x| {
            x.trim_end_matches('\\')
                .eq_ignore_ascii_case(d.trim_end_matches('\\'))
        })
    };
    let mut changed = false;
    for key in [
        "HKCU\\Environment",
        "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment",
    ] {
        for d in registry_path(key).unwrap_or_default().split(';') {
            if !d.is_empty() && !known(&dirs, d) {
                dirs.push(d.to_string());
                changed = true;
            }
        }
    }
    changed.then(|| dirs.join(";"))
}

/// Is `command` on the PATH (`where` on Windows, `which` elsewhere)?
pub fn is_on_path(command: &str) -> bool {
    let finder = if cfg!(windows) { "where" } else { "which" };
    Command::new(finder)
        .arg(command)
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .status()
        .is_ok_and(|s| s.success())
}

/// Every known agent with whether it was found.
pub fn detect_agents() -> Vec<(KnownAgent, bool)> {
    KNOWN_AGENTS
        .iter()
        .map(|a| (*a, is_on_path(a.command)))
        .collect()
}

/// The known agent a command line starts (first word, without path and `.cmd`/`.exe`/`.ps1`/`.bat`).
pub fn agent_for(line: &str) -> Option<KnownAgent> {
    let first = line.split_whitespace().next().unwrap_or("");
    let base = first.rsplit(['\\', '/']).next().unwrap_or("");
    let lower = base.to_lowercase();
    let name = [".cmd", ".exe", ".ps1", ".bat"]
        .iter()
        .find_map(|e| lower.strip_suffix(e))
        .unwrap_or(&lower);
    KNOWN_AGENTS.iter().find(|a| a.command == name).copied()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(windows)]
    #[test]
    fn refresh_path_adds_the_registry_folders_a_stale_process_lacks() {
        // a process that started with a bare PATH, like a program launched before the agents were installed
        let path = refreshed_path(r"C:\Windows\System32").unwrap();
        assert_eq!(refreshed_path(&path), None); // nothing left to add
        assert!(path.contains(r"C:\Windows\System32"));
        assert!(
            path.split(';').count() > 3,
            "registry folders were not added: {path}"
        );
        assert!(!path.contains('%'), "a variable was not expanded: {path}");
    }

    #[test]
    fn finds_the_agent_of_a_command_line() {
        assert_eq!(agent_for("claude --continue").unwrap().id, "claude");
        assert_eq!(agent_for("  C:\\npm\\Codex.CMD run").unwrap().id, "codex");
        assert_eq!(agent_for("/usr/local/bin/gemini").unwrap().id, "gemini");
        assert!(agent_for("python model.py").is_none());
        assert!(agent_for("").is_none());
    }
}
