//! Words and shapes of LazyCAD AI's chat that are pure logic (`renderer/chat.ts`): what a tool step says in plain words, the
//! permission questions of pi's extension as people read them, the questions of `ask_user`, steps merged into one row with a
//! count, the diff behind "Show changes", problems in plain words and durations ("Worked for 12 s"). The GPUI side
//! (`app/src/app/agent.rs`) only draws what these functions return.

use regex::Regex;
use serde_json::{Value, json};
use std::collections::BTreeMap;
use std::sync::LazyLock;

fn s(v: &Value) -> String {
    v.as_str().unwrap_or("").to_string()
}

/// "12 s", "3 min 05 s", "1 h 02 min" (`duration` in chat.ts).
pub fn duration(secs: f64) -> String {
    let n = secs.max(0.0).round() as u64;
    if n < 60 {
        format!("{n} s")
    } else if n < 3600 {
        format!("{} min {:02} s", n / 60, n % 60)
    } else {
        format!("{} h {:02} min", n / 3600, (n % 3600) / 60)
    }
}

/// Tokens as people say them: 950, 12.3k, 1.2M.
pub fn short_count(n: u64) -> String {
    if n < 1000 {
        n.to_string()
    } else if n < 1_000_000 {
        format!("{:.1}k", n as f64 / 1000.0)
    } else {
        format!("{:.1}M", n as f64 / 1_000_000.0)
    }
}

/// The usage line from pi's `get_session_stats` data: tokens and cost of the open conversation. pi has changed the shape
/// of this record before, so every field is read defensively; `None` when there is nothing to show yet.
pub fn usage_line(stats: &Value) -> Option<String> {
    let t = &stats["tokens"];
    let total = t["total"].as_u64().or_else(|| {
        let sum: u64 = ["input", "output", "cacheRead", "cacheWrite"]
            .iter()
            .filter_map(|k| t[*k].as_u64())
            .sum();
        (sum > 0).then_some(sum)
    })?;
    let mut out = format!("{} tokens", short_count(total));
    if let Some(c) = stats["cost"].as_f64().filter(|c| *c > 0.0) {
        out.push_str(&format!(" \u{b7} ${c:.2}"));
    }
    Some(out)
}

// ---- steps in plain words ---------------------------------------------------------------------------------------------

#[derive(Debug, Clone, PartialEq)]
pub struct StepWords {
    pub run: String,
    pub done: String,
    pub fail: String,
    pub meta: Option<String>,
}

fn file_name(p: &str) -> String {
    let t = p.replace('\\', "/");
    let n = t.rsplit('/').next().unwrap_or("");
    if n.is_empty() {
        "a file".into()
    } else {
        n.into()
    }
}

fn clip(t: &str, n: usize) -> String {
    if t.chars().count() > n {
        format!("{}\u{2026}", t.chars().take(n - 3).collect::<String>())
    } else {
        t.to_string()
    }
}

fn w(run: &str, done: &str, fail: &str) -> StepWords {
    StepWords {
        run: format!("{run} \u{2026}"),
        done: done.into(),
        fail: fail.into(),
        meta: None,
    }
}

/// What a tool call is, said for people who do not program. The command itself stays behind "Details".
pub fn step_words(tool: &str, args: &Value) -> StepWords {
    if tool == "bash" {
        let c = s(&args["command"]).trim().to_string();
        let has = |re: &str| Regex::new(re).is_ok_and(|r| r.is_match(&c));
        return if has(r"(^|[\s;&|(])soma build\b") {
            w(
                "Building the model",
                "Built the model",
                "The model did not build yet",
            )
        } else if has(r"\bsoma export\b") {
            w("Exporting", "Exported", "Exporting did not work yet")
        } else if has(r"\bsoma analyze\b") {
            w(
                "Running an analysis",
                "Ran an analysis",
                "The analysis did not work yet",
            )
        } else if has(r"\bsoma render\b") {
            w(
                "Making a picture",
                "Made a picture",
                "The picture did not work yet",
            )
        } else if has(r"\bsoma drawing\b") {
            w(
                "Making a drawing",
                "Made a drawing",
                "The drawing did not work yet",
            )
        } else if has(r"\bsoma anim\b") {
            w(
                "Checking an animation",
                "Checked an animation",
                "The animation did not work yet",
            )
        } else if has(r"\bgit commit\b") {
            w(
                "Saving a step in the History",
                "Saved a step in the History",
                "Saving in the History did not work yet",
            )
        } else if has(r"^(curl|wget)\b") {
            w(
                "Downloading",
                "Downloaded something",
                "Downloading did not work",
            )
        } else if has(r"\bpip3? install\b|-m pip install\b") {
            w(
                "Installing software",
                "Installed software",
                "Installing did not work",
            )
        } else if has(r"^(mkdir|cp|mv|rm|rmdir|touch)\b") {
            w(
                "Arranging files",
                "Arranged files",
                "Arranging files did not work",
            )
        } else if has(r"^(ls|find|grep|rg|cat|head|tail|wc|tree|pwd|stat|file|echo)\b") {
            w(
                "Looking at files",
                "Looked at files",
                "Looking at files did not work",
            )
        } else if has(r"^git (reset|checkout|restore|revert|rebase|branch|clean|stash)\b") {
            w(
                "Going back in the History",
                "Went back in the History",
                "Going back in the History did not work",
            )
        } else if has(r"^git push\b") {
            w(
                "Publishing the model",
                "Published the model",
                "Publishing did not work",
            )
        } else if has(r"^git\b") {
            w(
                "Looking at the History",
                "Looked at the History",
                "Looking at the History did not work",
            )
        } else if has(r"\bpython3?(\.exe)?\b") {
            w(
                "Running a Python script",
                "Ran a Python script",
                "The Python script did not work yet",
            )
        } else {
            w(
                "Running a command",
                "Ran a command",
                "The command did not work",
            )
        };
    }
    if tool == "web_search" {
        let q = s(&args["query"]).trim().to_string();
        return StepWords {
            run: "Searching the web \u{2026}".into(),
            done: "Searched the web".into(),
            fail: "The web search did not work".into(),
            meta: (!q.is_empty()).then(|| clip(&q, 60)),
        };
    }
    if tool == "web_fetch" {
        let url = s(&args["url"]);
        let site = url
            .split("//")
            .nth(1)
            .and_then(|r| r.split('/').next())
            .map_or(url.clone(), |h| h.trim_start_matches("www.").to_string());
        if let Some(p) = args["path"].as_str().filter(|p| !p.is_empty()) {
            let p = file_name(p);
            return StepWords {
                run: format!("Downloading {p} \u{2026}"),
                done: format!("Downloaded {p}"),
                fail: format!("Could not download {p}"),
                meta: Some(site),
            };
        }
        return StepWords {
            run: format!("Reading {site} \u{2026}"),
            done: format!("Read {site}"),
            fail: format!("Could not read {site}"),
            meta: None,
        };
    }
    if tool == "part_library" {
        if args["file"].as_str().is_some_and(|f| !f.is_empty()) {
            let p = file_name(
                args["path"]
                    .as_str()
                    .filter(|p| !p.is_empty())
                    .unwrap_or(&s(&args["file"])),
            );
            return StepWords {
                run: format!("Getting {p} from a parts library \u{2026}"),
                done: format!("Got {p} from a parts library"),
                fail: format!("Could not get {p}"),
                meta: None,
            };
        }
        let q = s(&args["query"]).trim().to_string();
        return StepWords {
            run: "Searching parts libraries \u{2026}".into(),
            done: "Searched parts libraries".into(),
            fail: "Searching the parts libraries did not work".into(),
            meta: (!q.is_empty()).then(|| clip(&q, 60)),
        };
    }
    let f = file_name(&s(&args["path"]));
    match tool {
        "read" => StepWords {
            run: format!("Looking at {f} \u{2026}"),
            done: format!("Looked at {f}"),
            fail: format!("Could not look at {f}"),
            meta: None,
        },
        "write" => {
            let n = s(&args["content"]).split('\n').count();
            StepWords {
                run: format!("Writing {f} \u{2026}"),
                done: format!("Wrote {f}"),
                fail: format!("Could not write {f}"),
                meta: Some(format!("{n} line{}", if n == 1 { "" } else { "s" })),
            }
        }
        "edit" => {
            let n = args["edits"].as_array().map_or(1, |a| a.len().max(1));
            StepWords {
                run: format!("Changing {f} \u{2026}"),
                done: format!("Changed {f}"),
                fail: format!("Could not change {f} yet"),
                meta: Some(format!("{n} change{}", if n == 1 { "" } else { "s" })),
            }
        }
        _ => StepWords {
            run: format!("Using {tool} \u{2026}"),
            done: format!("Used {tool}"),
            fail: format!("{tool} did not work"),
            meta: None,
        },
    }
}

/// The permission extension stopped the call: by a rule (`Policy`) or because the person said no (`User`).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Stopped {
    Policy,
    User,
}

pub fn stopped_by(text: &str) -> Option<Stopped> {
    let t = text.trim();
    if t.starts_with("The person denied opening ") {
        return Some(Stopped::User);
    }
    if t.starts_with("SOMA: ") {
        return Some(Stopped::Policy);
    }
    if !t.contains("[pi-permission-system]") {
        return None;
    }
    if t.to_lowercase().contains("user denied") {
        Some(Stopped::User)
    } else {
        Some(Stopped::Policy)
    }
}

/// The text behind "Details": the command, or the path and the content.
pub fn step_detail(tool: &str, args: &Value, result: &str) -> String {
    let head = match tool {
        "bash" => format!("$ {}", s(&args["command"])),
        "write" => format!(
            "{}\n\n{}",
            s(&args["path"]),
            s(&args["content"]).chars().take(6000).collect::<String>()
        ),
        _ => [s(&args["path"]), args.to_string()]
            .into_iter()
            .find(|x| !x.is_empty() && x != "null")
            .unwrap_or_default(),
    };
    if result.trim().is_empty() {
        head
    } else {
        format!(
            "{head}\n\n{}",
            result.chars().take(1500).collect::<String>()
        )
    }
}

/// One line of a diff.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DiffKind {
    Path,
    Removed,
    Added,
    Context,
}

/// "Show changes" of a write or edit: the old text as removed lines, the new as added ones (`detailOf` in chat.ts, but
/// line by line so the chat can color them). Empty for other tools.
pub fn diff_lines(tool: &str, args: &Value) -> Vec<(DiffKind, String)> {
    let mut out = Vec::new();
    let mut budget = 400usize;
    let mut push = |k: DiffKind, t: &str, out: &mut Vec<(DiffKind, String)>| {
        for l in t.split('\n') {
            if budget == 0 {
                return;
            }
            budget -= 1;
            out.push((k, l.to_string()));
        }
    };
    match tool {
        "write" => {
            push(DiffKind::Path, &s(&args["path"]), &mut out);
            push(DiffKind::Added, &s(&args["content"]), &mut out);
        }
        "edit" => {
            push(DiffKind::Path, &s(&args["path"]), &mut out);
            if let Some(edits) = args["edits"].as_array() {
                for (i, e) in edits.iter().enumerate() {
                    if i > 0 {
                        push(DiffKind::Context, "\u{22ef}", &mut out);
                    }
                    push(DiffKind::Removed, &s(&e["oldText"]), &mut out);
                    push(DiffKind::Added, &s(&e["newText"]), &mut out);
                }
            } else if args["oldText"].is_string() {
                push(DiffKind::Removed, &s(&args["oldText"]), &mut out);
                push(DiffKind::Added, &s(&args["newText"]), &mut out);
            }
        }
        _ => {}
    }
    out
}

/// A group of consecutive steps with the same words: one row with a count ("Changed model.py x5").
#[derive(Debug, Clone, PartialEq)]
pub struct StepGroup {
    pub label: String,
    pub meta: Option<String>,
    /// Indexes into the chat items.
    pub members: Vec<usize>,
    pub count: usize,
}

/// Merges steps by their label. The caller passes `(label, meta)` of each step of one block, in order; steps with the
/// same label next to each other merge (the details keep every single step).
pub fn merge_steps(steps: &[(usize, String, Option<String>)]) -> Vec<StepGroup> {
    let mut out: Vec<StepGroup> = Vec::new();
    for (i, label, meta) in steps {
        match out.last_mut() {
            Some(g) if g.label == *label => {
                g.members.push(*i);
                g.count += 1;
                g.meta = None;
            }
            _ => out.push(StepGroup {
                label: label.clone(),
                meta: meta.clone(),
                members: vec![*i],
                count: 1,
            }),
        }
    }
    out
}

// ---- questions of ask_user ------------------------------------------------------------------------------------------

/// Marks pi's `input` request that carries the questions of the `ask_user` tool (resources/somaai/soma.ts).
pub const ASK_MARK: &str = "SOMA AI asks:\n";

#[derive(Debug, Clone, PartialEq)]
pub struct AskOption {
    pub label: String,
    pub description: String,
}

/// A question of an ask_user call. `at`: its place in the call, the answers go back in that order.
#[derive(Debug, Clone, PartialEq)]
pub struct AskQ {
    pub at: usize,
    pub question: String,
    pub header: String,
    pub options: Vec<AskOption>,
    pub multi: bool,
}

/// The questions of an ask_user call from its JSON: only what can be shown, it comes from the agent.
pub fn ask_questions(json: &str) -> Vec<AskQ> {
    let Ok(p) = serde_json::from_str::<Value>(json) else {
        return Vec::new();
    };
    let Some(qs) = p["questions"].as_array() else {
        return Vec::new();
    };
    qs.iter()
        .take(8)
        .enumerate()
        .map(|(at, q)| AskQ {
            at,
            question: s(&q["question"]).trim().to_string(),
            header: s(&q["header"]).trim().chars().take(40).collect(),
            options: q["options"]
                .as_array()
                .map(|a| {
                    a.iter()
                        .map(|o| AskOption {
                            label: s(&o["label"]).trim().to_string(),
                            description: s(&o["description"]).trim().to_string(),
                        })
                        .filter(|o| !o.label.is_empty())
                        .take(8)
                        .collect()
                })
                .unwrap_or_default(),
            multi: q["multiSelect"] == true,
        })
        .filter(|q| !q.question.is_empty())
        .collect()
}

/// What one question was answered with.
#[derive(Debug, Clone, Default, PartialEq)]
pub struct AskAnswer {
    pub picked: Vec<String>,
    pub own: String,
}

impl AskAnswer {
    pub fn is_empty(&self) -> bool {
        self.picked.is_empty() && self.own.trim().is_empty()
    }

    /// "PLA, in my words" for the line the chat keeps.
    pub fn words(&self) -> String {
        let mut v = self.picked.clone();
        if !self.own.trim().is_empty() {
            v.push(self.own.trim().to_string());
        }
        v.join(", ")
    }
}

/// The reply to pi: all answers in the order of the call (a question the card left out counts as skipped), or a cancel.
pub fn ask_response(id: &str, qs: &[AskQ], answers: &[AskAnswer], sending: bool) -> Value {
    if !sending {
        return json!({"id": id, "cancelled": true});
    }
    let len = qs.iter().map(|q| q.at).max().map_or(0, |m| m + 1);
    let mut in_order: Vec<Value> = vec![Value::Null; len];
    for (i, q) in qs.iter().enumerate() {
        if let Some(a) = answers.get(i).filter(|a| !a.is_empty()) {
            in_order[q.at] = json!({"picked": a.picked, "own": a.own.trim()});
        }
    }
    json!({"id": id, "value": json!({"answers": in_order}).to_string()})
}

/// The lines the chat keeps once the card is answered: "You answered: PLA" or one line per question.
pub fn ask_summary(qs: &[AskQ], answers: &[AskAnswer], sending: bool) -> Vec<(bool, String)> {
    let words: Vec<String> = qs
        .iter()
        .enumerate()
        .map(|(i, _)| {
            if sending {
                answers.get(i).map(AskAnswer::words).unwrap_or_default()
            } else {
                String::new()
            }
        })
        .collect();
    if qs.len() == 1 || words.iter().all(String::is_empty) {
        let w0 = words.first().cloned().unwrap_or_default();
        return vec![if w0.is_empty() {
            (
                false,
                format!(
                    "You skipped {}.",
                    if qs.len() == 1 {
                        "this question"
                    } else {
                        "these questions"
                    }
                ),
            )
        } else {
            (true, format!("You answered: {w0}"))
        }];
    }
    qs.iter()
        .zip(words)
        .map(|(q, w)| {
            let name = if q.header.is_empty() {
                &q.question
            } else {
                &q.header
            };
            if w.is_empty() {
                (false, format!("{name} \u{2192} skipped"))
            } else {
                (true, format!("{name} \u{2192} {w}"))
            }
        })
        .collect()
}

// ---- permission questions ---------------------------------------------------------------------------------------------

/// The permission extension's question as key/value lines ("tool : bash", "surface : external_directory" ...).
pub fn question_facts(title: &str) -> BTreeMap<String, String> {
    static KEY: LazyLock<Regex> =
        LazyLock::new(|| Regex::new(r"^([A-Za-z][A-Za-z _-]*?)\s+:\s?(.*)$").expect("KEY"));
    let mut parts: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut key: Option<String> = None;
    for line in title.split('\n').skip(1) {
        // keys are padded to one width, so there is a space before the colon; a path "c:\users" has none and continues
        // the value above. Long values wrap onto the next lines.
        if let Some(m) = KEY.captures(line) {
            let k = m[1].trim().to_lowercase();
            let v = m[2].trim();
            parts.insert(
                k.clone(),
                if v.is_empty() {
                    vec![]
                } else {
                    vec![v.to_string()]
                },
            );
            key = Some(k);
        } else if let (Some(k), true) = (&key, !line.trim().is_empty()) {
            parts
                .entry(k.clone())
                .or_default()
                .push(line.trim().to_string());
        }
    }
    parts
        .into_iter()
        .map(|(k, v)| {
            // paths wrap in the middle of a name: joined without a space
            let joined = if k.contains("path") || k.contains("directory") {
                v.concat()
            } else {
                v.join(" ")
            };
            (k, joined)
        })
        .collect()
}

/// Last two parts of a path, the way people name a place: "Downloads > bracket.step".
fn short_place(p: &str) -> String {
    let t = p.replace('\\', "/");
    let parts: Vec<&str> = t.split('/').filter(|x| !x.is_empty()).collect();
    let n = parts.len().saturating_sub(2);
    let r = parts[n..].join(" \u{203a} ");
    if r.is_empty() { p.to_string() } else { r }
}

#[derive(Debug, Clone, PartialEq)]
pub struct PlainQuestion {
    pub icon: &'static str,
    pub title: String,
    pub what: String,
    pub full: String,
}

fn host_of(url: &str) -> String {
    url.split("//")
        .nth(1)
        .and_then(|r| r.split('/').next())
        .unwrap_or(url)
        .to_string()
}

/// One of the four questions, or a command LazyCAD cannot judge.
pub fn plain_question(facts: &BTreeMap<String, String>) -> PlainQuestion {
    let f = |k: &str| facts.get(k).cloned().unwrap_or_default();
    let (surface, rule) = (f("surface"), f("rule"));
    let cmd = [f("full command"), f("command")]
        .into_iter()
        .find(|x| !x.is_empty())
        .unwrap_or_default();
    let place = [f("external path"), f("path")]
        .into_iter()
        .find(|x| !x.is_empty())
        .unwrap_or_else(|| {
            // "why" has it too, followed by an explanation ("...x.py: unproven, ...")
            f("why").split(": ").next().unwrap_or("").to_string()
        });
    let q = |icon, title: &str, what: String, full: String| PlainQuestion {
        icon,
        title: title.into(),
        what,
        full,
    };
    if surface.starts_with("external_directory_read") {
        return q(
            "file",
            "LazyCAD AI wants to look at a file outside this model",
            short_place(&place),
            place,
        );
    }
    if surface.starts_with("external_directory") {
        let title = if surface.ends_with("_write") {
            "LazyCAD AI wants to change files outside this model"
        } else {
            "LazyCAD AI wants to work with files outside this model"
        };
        return q("pen", title, short_place(&place), place);
    }
    if surface == "web_fetch" {
        let url = f("url");
        let site = if f("site").is_empty() {
            url.clone()
        } else {
            f("site")
        };
        if !f("library").is_empty() {
            return q(
                "globe",
                "LazyCAD AI wants to use an online parts library",
                format!("{} ({site})", f("library")),
                url,
            );
        }
        let save = f("save to");
        return if save.is_empty() {
            q("globe", "LazyCAD AI wants to open a website", site, url)
        } else {
            q(
                "globe",
                "LazyCAD AI wants to download a file from the internet",
                format!("{site} \u{203a} {save}"),
                url,
            )
        };
    }
    let starts = |words: &[&str]| {
        words.iter().any(|w| {
            rule.starts_with(w)
                && rule[w.len()..]
                    .chars()
                    .next()
                    .is_none_or(|c| !c.is_alphanumeric() && c != '_')
        })
    };
    if starts(&["curl", "wget"]) {
        let url = Regex::new(r#"https?://[^\s'"]+"#)
            .ok()
            .and_then(|r| r.find(&cmd).map(|m| m.as_str().to_string()))
            .unwrap_or_default();
        let host = if url.is_empty() {
            cmd.clone()
        } else {
            host_of(&url)
        };
        return q(
            "globe",
            "LazyCAD AI wants to download something from the internet",
            host,
            cmd,
        );
    }
    if starts(&["pip", "pip3", "python -m pip", "npm", "npx"]) {
        let what = cmd
            .find("install ")
            .map_or(cmd.clone(), |i| cmd[i + 8..].trim_start().to_string());
        return q(
            "pkg",
            "LazyCAD AI wants to install extra software for this model",
            what,
            cmd,
        );
    }
    q(
        "alert",
        "LazyCAD AI wants to run a command that LazyCAD cannot check",
        cmd.clone(),
        cmd,
    )
}

/// The buttons of a permission question, from pi's options: Don't allow, Allow until I close the model (when pi offers
/// it), Allow. `None` where the extension did not offer that answer.
#[derive(Debug, Clone, PartialEq)]
pub struct PermissionButtons {
    pub deny: Option<String>,
    pub session: Option<String>,
    pub session_label: String,
    pub once: Option<String>,
}

pub fn permission_buttons(
    options: &[String],
    facts: &BTreeMap<String, String>,
) -> PermissionButtons {
    let web = facts.get("surface").is_some_and(|s| s == "web_fetch");
    let session = options
        .iter()
        .find(|o| o.starts_with("Yes, allow"))
        .cloned();
    PermissionButtons {
        deny: options
            .iter()
            .find(|o| *o == "No")
            .or_else(|| options.iter().find(|o| o.starts_with("No")))
            .cloned(),
        session_label: if web {
            if facts.contains_key("library") {
                "Allow this library until I close the model"
            } else {
                "Allow this site until I close the model"
            }
        } else {
            "Allow until I close the model"
        }
        .into(),
        session,
        once: options.iter().find(|o| *o == "Yes").cloned(),
    }
}

/// The question of the permission extension (its title starts so).
pub fn is_permission_title(title: &str) -> bool {
    title.starts_with("Permission Required")
}

// ---- problems in plain words ------------------------------------------------------------------------------------------

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ProblemAction {
    /// Sign in again or choose another sign-in (Settings > LazyCAD AI).
    Setup,
    Retry,
    None,
}

#[derive(Debug, Clone, PartialEq)]
pub struct PlainProblem {
    pub icon: &'static str,
    pub title: &'static str,
    pub text: &'static str,
    pub action: ProblemAction,
    pub button: Option<&'static str>,
}

pub fn plain_problem(msg: &str) -> PlainProblem {
    let has = |re: &str| Regex::new(&format!("(?i){re}")).is_ok_and(|r| r.is_match(msg));
    let p = |icon, title, text, action, button| PlainProblem {
        icon,
        title,
        text,
        action,
        button,
    };
    // an expired sign-in first: the 400 would otherwise end at "Try again", which can never help
    if has(
        r"invalid_grant|refresh(ing)? (the )?(access )?(token )?failed|oauth.{0,40}(refresh|expired)|(token|session|sign.?in|login) (has )?expired|(sign|log) ?in again|re-?authenticat",
    ) {
        return p(
            "user",
            "Your sign-in has expired",
            "Sign in again to keep going. Your model and the conversation are kept.",
            ProblemAction::Setup,
            Some("Sign in again"),
        );
    }
    if has(r"\b429\b|rate.?limit|quota|usage limit|too many requests|insufficient") {
        return p(
            "clock",
            "You have reached the limit of your plan or account",
            "Wait a while, or use another sign-in. Your model and the conversation are kept.",
            ProblemAction::Setup,
            None,
        );
    }
    if has(
        r"\b40[13]\b|unauthori[sz]ed|forbidden|invalid.{0,24}(api.?key|token|x-api-key)|authenticat|expired|no api key|credentials",
    ) {
        return p(
            "user",
            "The sign-in does not work any more",
            "Sign in again or enter the API key again. Your model and the conversation are kept.",
            ProblemAction::Setup,
            None,
        );
    }
    if has(
        r"ENOTFOUND|ECONNREFUSED|ECONNRESET|ETIMEDOUT|EAI_AGAIN|fetch failed|network|socket hang up|getaddrinfo",
    ) {
        return p(
            "alert",
            "No connection to the AI service",
            "LazyCAD AI needs the internet to think. Your model is not affected, LazyCAD still builds and shows it.",
            ProblemAction::Retry,
            None,
        );
    }
    if has(r"overloaded|\b5\d\d\b|unavailable|timed? ?out") {
        return p(
            "alert",
            "The AI service is not answering right now",
            "This usually passes in a few minutes.",
            ProblemAction::Retry,
            None,
        );
    }
    if has(r"model_not_supported|requested model is not supported") {
        return p(
            "alert",
            "This model is not available",
            "Choose another model from the model menu below.",
            ProblemAction::None,
            None,
        );
    }
    if has(r"no model|model not found|unknown model") {
        return p(
            "alert",
            "LazyCAD AI has no model to work with",
            "Choose a sign-in, or pick another model below.",
            ProblemAction::Setup,
            None,
        );
    }
    p(
        "alert",
        "Something went wrong at the AI service",
        "Try again. If it keeps happening, the details below say what the service answered.",
        ProblemAction::Retry,
        None,
    )
}

// ---- menus ------------------------------------------------------------------------------------------------------

/// The models LazyCAD recommends (`isRecommendedModel`), under every provider that offers them.
pub fn is_recommended(model_id: &str) -> bool {
    crate::shared::is_recommended_model(model_id.to_string()).is_ok_and(|v| v == Value::Bool(true))
}

/// Every word of the query occurs in one of the parts (case-insensitive): the search of the model and conversation menus.
pub fn matches_query(query: &str, parts: &[&str]) -> bool {
    let hay = parts.join(" ").to_lowercase();
    query
        .to_lowercase()
        .split_whitespace()
        .all(|w| hay.contains(w))
}

/// The model menu's entries in order: the recommended ones first (with a heading), then the rest, both filtered by the
/// search. `(heading, entries)`; an empty heading means no heading.
pub fn model_groups(
    models: &[(String, String, String)],
    query: &str,
) -> Vec<(&'static str, Vec<(String, String, String)>)> {
    let shown: Vec<&(String, String, String)> = models
        .iter()
        .filter(|(p, id, name)| matches_query(query, &[p, id, name]))
        .collect();
    let (rec, rest): (Vec<_>, Vec<_>) =
        shown.into_iter().partition(|(_, id, _)| is_recommended(id));
    let mut out = Vec::new();
    if !rec.is_empty() {
        out.push((
            "RECOMMENDED FOR THE BEST RESULTS",
            rec.into_iter().cloned().collect(),
        ));
    }
    if !rest.is_empty() {
        out.push((
            if out.is_empty() { "" } else { "ALL MODELS" },
            rest.into_iter().cloned().collect(),
        ));
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn durations_read_like_the_electron_chat() {
        assert_eq!(duration(0.4), "0 s");
        assert_eq!(duration(12.0), "12 s");
        assert_eq!(duration(185.0), "3 min 05 s");
        assert_eq!(duration(3725.0), "1 h 02 min");
        assert_eq!(short_count(12_345), "12.3k");
    }

    #[test]
    fn usage_comes_from_pi_stats_in_either_shape() {
        let a = json!({"tokens": {"total": 12345}, "cost": 0.0412});
        assert_eq!(usage_line(&a).unwrap(), "12.3k tokens \u{b7} $0.04");
        let b = json!({"tokens": {"input": 400, "output": 100}});
        assert_eq!(usage_line(&b).unwrap(), "500 tokens");
        assert!(usage_line(&json!({})).is_none());
    }

    #[test]
    fn steps_are_said_in_plain_words() {
        let b = step_words("bash", &json!({"command": "soma build --project ."}));
        assert_eq!(b.done, "Built the model");
        assert_eq!(b.run, "Building the model \u{2026}");
        let e = step_words("edit", &json!({"path": "/m/model.py", "edits": [{}, {}]}));
        assert_eq!(e.done, "Changed model.py");
        assert_eq!(e.meta.as_deref(), Some("2 changes"));
        let wr = step_words("write", &json!({"path": "a/b.py", "content": "x\ny"}));
        assert_eq!(wr.meta.as_deref(), Some("2 lines"));
        assert_eq!(step_words("foo", &json!({})).done, "Used foo");
    }

    #[test]
    fn same_steps_merge_with_a_count_and_diff_shows_changes() {
        let g = merge_steps(&[
            (1, "Changed a.py".into(), Some("1 change".into())),
            (2, "Changed a.py".into(), Some("2 changes".into())),
            (3, "Built the model".into(), None),
        ]);
        assert_eq!(g.len(), 2);
        assert_eq!(
            (g[0].count, g[0].members.clone(), g[0].meta.clone()),
            (2, vec![1, 2], None)
        );
        let d = diff_lines(
            "edit",
            &json!({"path": "m.py", "edits": [{"oldText": "a", "newText": "b\nc"}]}),
        );
        assert_eq!(
            d,
            [
                (DiffKind::Path, "m.py".to_string()),
                (DiffKind::Removed, "a".into()),
                (DiffKind::Added, "b".into()),
                (DiffKind::Added, "c".into())
            ]
        );
        assert!(diff_lines("bash", &json!({"command": "ls"})).is_empty());
    }

    #[test]
    fn stops_are_recognized() {
        assert_eq!(
            stopped_by("The person denied opening x"),
            Some(Stopped::User)
        );
        assert_eq!(
            stopped_by("SOMA: not in this model."),
            Some(Stopped::Policy)
        );
        assert_eq!(
            stopped_by("[pi-permission-system] User denied it"),
            Some(Stopped::User)
        );
        assert_eq!(
            stopped_by("[pi-permission-system] Reason: rule."),
            Some(Stopped::Policy)
        );
        assert_eq!(stopped_by("fine"), None);
    }

    #[test]
    fn ask_questions_parse_answer_and_summarize() {
        let j = r#"{"questions":[
            {"question":"Which material?","header":"Material","options":[{"label":"PLA","description":"easy"},{"label":"PETG"},{"label":""}],"multiSelect":false},
            {"question":"","options":[]},
            {"question":"Extras?","multiSelect":true,"options":[{"label":"Lid"}]}]}"#;
        let qs = ask_questions(j);
        assert_eq!(qs.len(), 2);
        assert_eq!(qs[0].options.len(), 2);
        assert_eq!((qs[1].at, qs[1].multi), (2, true));
        assert!(ask_questions("not json").is_empty());
        let answers = vec![
            AskAnswer {
                picked: vec!["PLA".into()],
                own: String::new(),
            },
            AskAnswer::default(),
        ];
        let r = ask_response("7", &qs, &answers, true);
        let v: Value = serde_json::from_str(r["value"].as_str().unwrap()).unwrap();
        // in the order of the call: the skipped middle question is null
        assert_eq!(v["answers"][0]["picked"][0], "PLA");
        assert!(v["answers"][1].is_null() && v["answers"][2].is_null());
        assert_eq!(ask_response("7", &qs, &answers, false)["cancelled"], true);
        let sum = ask_summary(&qs, &answers, true);
        assert_eq!(sum[0], (true, "Material \u{2192} PLA".to_string()));
        assert_eq!(sum[1], (false, "Extras? \u{2192} skipped".to_string()));
        let one = ask_summary(&qs[..1], &answers[..1], true);
        assert_eq!(one, [(true, "You answered: PLA".to_string())]);
    }

    #[test]
    fn permission_questions_get_plain_words_and_labels() {
        let title = "Permission Required\ntool              : bash\nsurface           : external_directory_read\nexternal path     : /Users/me/Downloads/\n    bracket.step";
        let facts = question_facts(title);
        assert_eq!(facts["tool"], "bash");
        let q = plain_question(&facts);
        assert_eq!(
            q.title,
            "LazyCAD AI wants to look at a file outside this model"
        );
        assert_eq!(q.what, "Downloads \u{203a} bracket.step");
        let opts: Vec<String> = ["Yes", "Yes, allow for this session", "No"]
            .map(String::from)
            .to_vec();
        let b = permission_buttons(&opts, &facts);
        assert_eq!(b.once.as_deref(), Some("Yes"));
        assert_eq!(b.deny.as_deref(), Some("No"));
        assert_eq!(b.session.as_deref(), Some("Yes, allow for this session"));
        assert_eq!(b.session_label, "Allow until I close the model");
        let web = question_facts(
            "Permission Required\nsurface   : web_fetch\nurl       : https://a.org/x\nsite      : a.org",
        );
        let qw = plain_question(&web);
        assert_eq!(
            (qw.title.as_str(), qw.what.as_str()),
            ("LazyCAD AI wants to open a website", "a.org")
        );
        assert_eq!(
            permission_buttons(&opts, &web).session_label,
            "Allow this site until I close the model"
        );
        let curl = question_facts(
            "Permission Required\nrule      : curl\nfull command : curl -O https://example.com/a.step",
        );
        assert_eq!(plain_question(&curl).what, "example.com");
        let pip =
            question_facts("Permission Required\nrule      : pip\ncommand   : pip install numpy");
        assert_eq!(plain_question(&pip).what, "numpy");
        let other = question_facts("Permission Required\nrule : rm\ncommand : rm -rf x");
        assert_eq!(
            plain_question(&other).title,
            "LazyCAD AI wants to run a command that LazyCAD cannot check"
        );
        assert!(is_permission_title(title));
    }

    #[test]
    fn problems_choose_their_way_out() {
        assert_eq!(
            plain_problem("OAuth refresh failed (400): invalid_grant").action,
            ProblemAction::Setup
        );
        assert_eq!(
            plain_problem("429 too many requests").title,
            "You have reached the limit of your plan or account"
        );
        assert_eq!(
            plain_problem("getaddrinfo ENOTFOUND api").action,
            ProblemAction::Retry
        );
        assert_eq!(plain_problem("weird").action, ProblemAction::Retry);
    }

    #[test]
    fn model_menu_puts_the_recommended_first_and_searches() {
        let m = |p: &str, id: &str, n: &str| (p.to_string(), id.to_string(), n.to_string());
        let list = vec![
            m("openai", "gpt-5", "GPT 5"),
            m("anthropic", "claude-opus-5-5", "Claude Opus 5.5"),
            m("google", "gemini-pro", "Gemini Pro"),
        ];
        let g = model_groups(&list, "");
        assert_eq!(g[0].0, "RECOMMENDED FOR THE BEST RESULTS");
        assert_eq!(g[0].1.len(), 1);
        assert_eq!((g[1].0, g[1].1.len()), ("ALL MODELS", 2));
        let g = model_groups(&list, "gemini PRO");
        assert_eq!((g.len(), g[0].0, g[0].1.len()), (1, "", 1));
        assert!(model_groups(&list, "zzz").is_empty());
    }
}
