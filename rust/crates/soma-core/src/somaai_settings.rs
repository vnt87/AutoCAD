//! The logic behind the Settings pages (`app/src/renderer/settingspages.ts`, `shortcuts.ts`): the tabs, shortcut groups,
//! sizes for people, the editable "tabs in the agent area" and the system information text. No UI here, so it is tested.

use crate::settings::MAX_OPEN_TABS;
use serde_json::{Value, json};

/// The tabs of the Settings window, in order (`settings.ts`).
pub const TABS: [&str; 7] = [
    "General",
    "Viewer",
    "LazyCAD AI",
    "Skills",
    "Shortcuts",
    "Storage",
    "About",
];

/// `812 KB`, `1.4 GB` (`fmtBytes`). One decimal under 10, none above.
pub fn fmt_bytes(n: u64) -> String {
    if n < 1024 {
        return format!("{n} B");
    }
    let units = ["KB", "MB", "GB", "TB"];
    let (mut v, mut i) = (n as f64 / 1024.0, 0);
    while v >= 1024.0 && i < units.len() - 1 {
        v /= 1024.0;
        i += 1;
    }
    if v < 10.0 {
        format!("{v:.1} {}", units[i])
    } else {
        format!("{} {}", group_thousands(v.round() as u64), units[i])
    }
}

fn group_thousands(n: u64) -> String {
    let s = n.to_string();
    let mut out = String::new();
    for (i, ch) in s.chars().enumerate() {
        if i > 0 && (s.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    out
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Shortcut {
    pub keys: Vec<String>,
    pub what: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ShortcutGroup {
    pub title: &'static str,
    pub items: Vec<Shortcut>,
}

fn sc(keys: &[&str], what: &str) -> Shortcut {
    Shortcut {
        keys: keys.iter().map(|k| k.to_string()).collect(),
        what: what.into(),
    }
}

/// Every group. The navigation in the viewer follows the mouse preset of the settings. `modifier` is how the platform
/// names its command key ("Ctrl", or "Cmd" on macOS).
pub fn shortcut_groups(nav: &str, modifier: &str) -> Vec<ShortcutGroup> {
    let m = modifier;
    let navs = crate::shared::nav_legend(nav.to_string()).unwrap_or_default();
    let mut view: Vec<Shortcut> = navs
        .iter()
        .map(|n| {
            sc(
                &[n["how"].as_str().unwrap_or("")],
                n["label"].as_str().unwrap_or(""),
            )
        })
        .collect();
    view.push(sc(
        &["Double-click"],
        "Set the pivot to the spot under the mouse",
    ));
    vec![
        ShortcutGroup {
            title: "Select and show parts",
            items: vec![
                sc(
                    &["Click"],
                    "Select a part, in the model or in the structure tree",
                ),
                sc(&[m, "Click"], "Add a part to the selection or remove it"),
                sc(
                    &["Shift", "Click"],
                    "Add to the selection. In the tree: select all parts from the last click to here",
                ),
                sc(
                    &["Alt", "Drag"],
                    "Box select in the model. Left to right: parts fully inside. Right to left: parts touching the box. With Shift or the command key: add",
                ),
                sc(
                    &["Right-click"],
                    "Menu for the part or the selection: isolate, hide, transparent, zoom, code, agent",
                ),
                sc(&["H"], "Hide the selected parts"),
                sc(&["Shift", "H"], "Show all parts again"),
                sc(&["I"], "Isolate: show only the selected parts"),
                sc(
                    &["T"],
                    "Make the selected parts transparent, or opaque again",
                ),
                sc(&["Esc"], "Clear the selection"),
                sc(&["F3"], "Expand or collapse the structure tree"),
            ],
        },
        ShortcutGroup {
            title: "View",
            items: view,
        },
        ShortcutGroup {
            title: "Model and window",
            items: vec![
                sc(
                    &[m, "S"],
                    "Save the model (in the code: save the file and build)",
                ),
                sc(&[m, "Shift", "S"], "Save as"),
                sc(&[m, "O"], "Open a model"),
                sc(&[m, "N"], "New model"),
                sc(&[m, "B"], "Build now"),
                sc(&[m, ","], "Settings"),
                sc(&[m, "Q"], "Quit"),
                sc(&["F1"], "Help: how the app works"),
            ],
        },
        ShortcutGroup {
            title: "Tools",
            items: vec![
                sc(&["Esc"], "Stop measuring, cancel a preparation"),
                sc(
                    &["Up", "Down"],
                    "Section: move the plane by 1 mm (Shift: 10 mm, Alt: 0.1 mm)",
                ),
                sc(&["F2"], "Files: rename"),
                sc(&["Del"], "Files: move to the Recycle Bin"),
            ],
        },
        ShortcutGroup {
            title: "Markup",
            items: vec![
                sc(&[m, "Z"], "Undo"),
                sc(&[m, "Y"], "Redo (also with Shift Z)"),
                sc(&["Del"], "Delete the selected shape"),
                sc(
                    &["Shift"],
                    "While drawing: square, circle, 15 degree steps. While scaling: keep the aspect ratio",
                ),
                sc(&["Alt"], "While dragging: ignore the grid"),
                sc(
                    &["Esc"],
                    "Deselect the shape, then discard the markup (press twice)",
                ),
            ],
        },
    ]
}

/// The agent-area tabs of `settings.open` as short labels, for the General page.
pub fn open_tab_label(tab: &Value) -> String {
    match tab["kind"].as_str() {
        Some("ai") => "LazyCAD AI".into(),
        Some("terminal") => "Terminal".into(),
        Some("agent") => {
            let id = tab["agent"].as_str().unwrap_or("");
            crate::agents::KNOWN_AGENTS
                .iter()
                .find(|a| a.id == id)
                .map_or_else(|| id.to_string(), |a| a.label.to_string())
        }
        Some("command") => {
            let t = tab["title"].as_str().unwrap_or("");
            if t.is_empty() {
                format!("Command: {}", tab["command"].as_str().unwrap_or(""))
            } else {
                t.to_string()
            }
        }
        _ => "?".into(),
    }
}

/// The tab list after adding a tab (`ai`, `terminal`, `agent:<id>`). LazyCAD AI is only offered once. The result is what the
/// settings patch carries; `front` goes back to 0 (the first tab is the one in front).
pub fn add_open_tab(tabs: &[Value], what: &str) -> Result<Value, String> {
    if tabs.len() >= MAX_OPEN_TABS {
        return Err(format!("Up to {MAX_OPEN_TABS} tabs open with every model."));
    }
    let new = match what {
        "ai" => {
            if tabs.iter().any(|t| t["kind"] == "ai") {
                return Err("LazyCAD AI is already in another tab.".into());
            }
            json!({"kind": "ai"})
        }
        "terminal" => json!({"kind": "terminal"}),
        a => {
            let id = a.strip_prefix("agent:").ok_or("Unknown tab.")?;
            if !crate::agents::KNOWN_AGENTS.iter().any(|k| k.id == id) {
                return Err("Unknown agent.".into());
            }
            json!({"kind": "agent", "agent": id})
        }
    };
    let mut all = tabs.to_vec();
    all.push(new);
    Ok(json!({"open": {"tabs": all, "front": 0}}))
}

/// The tab list after removing tab `i`. At least one tab stays: a window without any would have nowhere to talk to an agent.
pub fn remove_open_tab(tabs: &[Value], i: usize) -> Result<Value, String> {
    if tabs.len() <= 1 {
        return Err("At least one tab stays open.".into());
    }
    if i >= tabs.len() {
        return Err("No such tab.".into());
    }
    let mut all = tabs.to_vec();
    all.remove(i);
    Ok(json!({"open": {"tabs": all, "front": 0}}))
}

/// What "Copy system info" puts on the clipboard: versions and system, for bug reports. Nothing personal (no paths).
pub fn system_info(rows: &[(&str, Option<String>)]) -> String {
    rows.iter()
        .map(|(k, v)| format!("{k}: {}", v.as_deref().unwrap_or("-")))
        .collect::<Vec<_>>()
        .join("\n")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sizes_read_like_the_original() {
        assert_eq!(fmt_bytes(0), "0 B");
        assert_eq!(fmt_bytes(1023), "1023 B");
        assert_eq!(fmt_bytes(1024), "1.0 KB");
        assert_eq!(fmt_bytes(812 * 1024), "812 KB");
        assert_eq!(fmt_bytes(1_503_238_553), "1.4 GB");
        assert_eq!(fmt_bytes(5 * 1024 * 1024 * 1024 * 1024 * 2048), "10,240 TB");
    }

    #[test]
    fn shortcuts_follow_the_mouse_preset_and_platform() {
        let g = shortcut_groups("soma", "Cmd");
        assert_eq!(g.len(), 5);
        assert!(g[2].items.iter().any(|s| s.keys == ["Cmd", "S"]));
        // the view group starts with the preset's legend (rotate, pan, zoom) and ends with the pivot
        assert!(g[1].items.len() >= 4);
        assert_eq!(g[1].items.last().unwrap().keys, ["Double-click"]);
        let sw = shortcut_groups("solidworks", "Ctrl");
        assert_ne!(g[1].items[0], sw[1].items[0]);
        assert!(
            g.iter()
                .flat_map(|x| &x.items)
                .all(|s| !s.what.is_empty() && !s.keys.is_empty())
        );
    }

    #[test]
    fn open_tabs_are_added_and_removed_within_the_limits() {
        let ai = vec![json!({"kind": "ai"})];
        let r = add_open_tab(&ai, "terminal").unwrap();
        assert_eq!(
            r["open"]["tabs"],
            json!([{"kind": "ai"}, {"kind": "terminal"}])
        );
        assert_eq!(r["open"]["front"], 0);
        assert!(add_open_tab(&ai, "ai").unwrap_err().contains("already"));
        assert!(add_open_tab(&ai, "agent:nope").is_err());
        assert_eq!(
            add_open_tab(&ai, "agent:claude").unwrap()["open"]["tabs"][1]["agent"],
            "claude"
        );
        let three = vec![
            json!({"kind": "ai"}),
            json!({"kind": "terminal"}),
            json!({"kind": "terminal"}),
        ];
        assert!(
            add_open_tab(&three, "terminal")
                .unwrap_err()
                .contains("Up to 3")
        );
        assert!(remove_open_tab(&ai, 0).is_err());
        assert_eq!(
            remove_open_tab(&three, 1).unwrap()["open"]["tabs"]
                .as_array()
                .unwrap()
                .len(),
            2
        );
        assert!(remove_open_tab(&three, 9).is_err());
        // what these produce passes the settings check
        let cur = crate::settings::default_settings();
        assert!(
            crate::settings::apply_patch(&cur, &add_open_tab(&ai, "terminal").unwrap()).is_ok()
        );
    }

    #[test]
    fn tab_labels_and_system_text() {
        assert_eq!(
            open_tab_label(&json!({"kind": "agent", "agent": "codex"})),
            "Codex"
        );
        assert_eq!(
            open_tab_label(&json!({"kind": "command", "command": "htop", "title": ""})),
            "Command: htop"
        );
        assert_eq!(
            system_info(&[("SOMA", Some("1.1.0".into())), ("Git", None)]),
            "SOMA: 1.1.0\nGit: -"
        );
    }
}
