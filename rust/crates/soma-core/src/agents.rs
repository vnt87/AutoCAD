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

    #[test]
    fn finds_the_agent_of_a_command_line() {
        assert_eq!(agent_for("claude --continue").unwrap().id, "claude");
        assert_eq!(agent_for("  C:\\npm\\Codex.CMD run").unwrap().id, "codex");
        assert_eq!(agent_for("/usr/local/bin/gemini").unwrap().id, "gemini");
        assert!(agent_for("python model.py").is_none());
        assert!(agent_for("").is_none());
    }
}
