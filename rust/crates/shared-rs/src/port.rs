//! The Rust port of `app/src/shared/`.
//!
//! Faithful translation of the TypeScript: same results, same error types. JS semantics that differ from
//! Rust (whitespace sets, `/i` without `u`, `\d`, number printing) are spelled out where they matter.

#![forbid(unsafe_code)]

use fancy_regex::Regex;
use serde_json::{Value, json};
use std::sync::LazyLock;
use unicode_normalization::UnicodeNormalization;

// ---- JS helpers ------------------------------------------------------------------------------

/// The characters JS `\s` and `String.prototype.trim` treat as white space or line terminators.
fn js_ws(c: char) -> bool {
    matches!(
        c,
        '\t' | '\n' | '\u{0B}' | '\u{0C}' | '\r' | ' ' | '\u{a0}' | '\u{1680}' | '\u{2000}'
            ..='\u{200a}'
                | '\u{2028}'
                | '\u{2029}'
                | '\u{202f}'
                | '\u{205f}'
                | '\u{3000}'
                | '\u{feff}'
    )
}

fn js_trim(s: &str) -> &str {
    s.trim_matches(js_ws)
}

/// JS `\s` as a regex class body (Rust's `\s` also matches U+0085 and misses U+FEFF).
const JS_S: &str = r"\t\n\x0B\x0C\r \x{a0}\x{1680}\x{2000}-\x{200a}\x{2028}\x{2029}\x{202f}\x{205f}\x{3000}\x{feff}";
/// JS line terminators, for `^` with the `m` flag and for `.`.
const JS_NL: &str = r"\n\r\x{2028}\x{2029}";

fn js_min(a: f64, b: f64) -> f64 {
    if a.is_nan() || b.is_nan() {
        f64::NAN
    } else if a == b {
        if a.is_sign_negative() { a } else { b }
    } else if a < b {
        a
    } else {
        b
    }
}

fn js_max(a: f64, b: f64) -> f64 {
    if a.is_nan() || b.is_nan() {
        f64::NAN
    } else if a == b {
        if a.is_sign_positive() { a } else { b }
    } else if a > b {
        a
    } else {
        b
    }
}

fn num(n: f64) -> Value {
    crate::js::number(n)
}

/// ASCII case-insensitive prefix test (JS `/^abc/i` without `u` only folds ASCII against ASCII).
fn starts_ci(s: &str, prefix: &str) -> bool {
    s.len() >= prefix.len() && s.as_bytes()[..prefix.len()].eq_ignore_ascii_case(prefix.as_bytes())
}

/// `^(name)(\/|$)` with `i`.
fn dir_or_end_ci(p: &str, name: &str) -> bool {
    starts_ci(p, name) && (p.len() == name.len() || p.as_bytes()[name.len()] == b'/')
}

fn norm_slashes(rel: &str) -> String {
    rel.replace('\\', "/")
}

/// `.replace(/\\/g, '/').replace(/^\.\//, '')`
fn norm(rel: &str) -> String {
    let p = norm_slashes(rel);
    match p.strip_prefix("./") {
        Some(rest) => rest.to_string(),
        None => p,
    }
}

// ---- editable.ts -----------------------------------------------------------------------------

/// Port of `readOnlyReason` (`app/src/shared/editable.ts:5`).
pub fn read_only_reason(rel: String) -> Result<Option<String>, String> {
    let p = norm(&rel);
    let m = |s: &str| Ok(Some(s.to_string()));
    if p.eq_ignore_ascii_case("agents.md") || p.eq_ignore_ascii_case("claude.md") {
        return m(
            "Managed by the app and replaced on updates. Your own wishes and rules belong in NOTES.md.",
        );
    }
    if p.eq_ignore_ascii_case("parameters.json") {
        return m(
            "Your values from the Parameters panel. Change them there, on the left under “Parameters”.",
        );
    }
    if p.eq_ignore_ascii_case(".gitignore") {
        return m("Managed by the app.");
    }
    if starts_ci(&p, "output/") || starts_ci(&p, "exports/") {
        return m("Recreated on every build or export.");
    }
    if starts_ci(&p, ".soma/skills/") {
        return m("Copy of a skill. Change it on the left under “Skills”.");
    }
    if dir_or_end_ci(&p, ".soma") || dir_or_end_ci(&p, ".git") {
        return m("Internal data of the app and of Git.");
    }
    Ok(None)
}

/// Port of `fileOpBlockReason` (`app/src/shared/editable.ts:21`).
pub fn file_op_block_reason(rel: String, op: String) -> Result<Option<String>, String> {
    let mut p = norm(&rel);
    if p.ends_with('/') {
        p.pop();
    }
    let m = |s: &str| Ok(Some(s.to_string()));
    if p.is_empty() {
        return if op == "create" {
            Ok(None)
        } else {
            m("The project folder itself cannot be changed here.")
        };
    }
    if p.eq_ignore_ascii_case("agents.md")
        || p.eq_ignore_ascii_case("claude.md")
        || p.eq_ignore_ascii_case(".gitignore")
    {
        return m("Managed by the app.");
    }
    if dir_or_end_ci(&p, "output") {
        return m("Recreated on every build.");
    }
    if starts_ci(&p, ".soma/feedback/") {
        let rest = &p[".soma/feedback/".len()..];
        if !rest.is_empty() && !rest.contains('/') {
            return Ok(None);
        }
    }
    if dir_or_end_ci(&p, ".soma/skills") {
        return m("Skills are switched on and off on the left under “Skills”.");
    }
    if dir_or_end_ci(&p, ".soma") || dir_or_end_ci(&p, ".git") {
        return m("Internal data of the app and of Git.");
    }
    if op != "create" && p.eq_ignore_ascii_case("model.py") {
        return m("model.py is the fixed entry point of the model.");
    }
    if op == "rename" && (p.eq_ignore_ascii_case("inputs") || p.eq_ignore_ascii_case("parts")) {
        return m("The agent looks for this folder by its name.");
    }
    if op == "rename"
        && (p.eq_ignore_ascii_case("parameters.json") || p.eq_ignore_ascii_case("edits.json"))
    {
        return m("The app and soma build look for this file by its name.");
    }
    Ok(None)
}

fn ends_py(s: &str) -> bool {
    s.len() >= 3 && s.as_bytes()[s.len() - 3..].eq_ignore_ascii_case(b".py")
}

fn animation_file(p: &str) -> bool {
    if !starts_ci(p, "animations/") {
        return false;
    }
    let rest = &p["animations/".len()..];
    ends_py(rest) && rest.len() > 3 && !rest[..rest.len() - 3].contains('/')
}

/// Port of `affectsBuild` (`app/src/shared/editable.ts:43`).
pub fn affects_build(rel: String) -> Result<bool, String> {
    let p = norm_slashes(&rel);
    if animation_file(&p) {
        return Ok(false);
    }
    Ok(ends_py(&p)
        || starts_ci(&p, "inputs/")
        || starts_ci(&p, "components/")
        || p.eq_ignore_ascii_case("parameters.json")
        || p.eq_ignore_ascii_case("edits.json"))
}

/// Port of `affectsAnimation` (`app/src/shared/editable.ts:51`).
pub fn affects_animation(rel: String) -> Result<bool, String> {
    Ok(animation_file(&norm_slashes(&rel)))
}

// ---- help.ts ---------------------------------------------------------------------------------

static FRONT: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"^\x{feff}?---[ \t]*\n(?s:.)*?\n---[ \t]*(?:\n|$)").expect("FRONT")
});
static AGENT: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(&format!(
        r"<!--[{JS_S}]*agent[{JS_S}]*-->(?s:.)*?<!--[{JS_S}]*/agent[{JS_S}]*-->[ \t]*\r?\n?"
    ))
    .expect("AGENT")
});
static H1: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(&format!(r"(?:^|(?<=[{JS_NL}]))#[{JS_S}]+[^{JS_NL}]*\n")).expect("H1")
});
static H2: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(&format!(r"(?:^|(?<=[{JS_NL}]))##[{JS_S}]+")).expect("H2"));
static IMAGE: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(&format!(r"!\[[^\]]*\]\(\.\./help/([^){JS_S}]+)\)")).expect("IMAGE")
});

fn replace_first(re: &Regex, text: &str) -> String {
    match re.find(text) {
        Ok(Some(m)) => format!("{}{}", &text[..m.start()], &text[m.end()..]),
        _ => text.to_string(),
    }
}

/// `text.replace(/\r\n?/g, '\n')`
fn normalize_newlines(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut chars = s.chars().peekable();
    while let Some(c) = chars.next() {
        if c == '\r' {
            if chars.peek() == Some(&'\n') {
                chars.next();
            }
            out.push('\n');
        } else {
            out.push(c);
        }
    }
    out
}

/// Port of `helpSections` (`app/src/shared/help.ts:23`).
pub fn help_sections(raw: String) -> Result<Vec<Value>, String> {
    let text = normalize_newlines(&raw);
    let text = replace_first(&FRONT, &text);
    let text = AGENT.replace_all(&text, "").into_owned();
    let text = replace_first(&H1, &text);
    let mut parts = Vec::new();
    let mut last = 0;
    for m in H2.find_iter(&text).flatten() {
        parts.push(&text[last..m.start()]);
        last = m.end();
    }
    parts.push(&text[last..]);
    let intro = js_trim(parts.remove(0)).to_string();
    let mut out: Vec<(String, String)> = parts
        .into_iter()
        .map(|p| match p.find('\n') {
            Some(nl) => (
                js_trim(&p[..nl]).to_string(),
                js_trim(&p[nl + 1..]).to_string(),
            ),
            None => (js_trim(p).to_string(), String::new()),
        })
        .filter(|(title, _)| !title.is_empty())
        .collect();
    if !out.is_empty() && !intro.is_empty() {
        out[0].1 = format!("{intro}\n\n{}", out[0].1);
    }
    if out.is_empty() && !intro.is_empty() {
        out.push(("Help".to_string(), intro));
    }
    Ok(out
        .into_iter()
        .map(|(title, text)| json!({ "title": title, "text": text }))
        .collect())
}

/// Port of `helpImages` (`app/src/shared/help.ts:37`).
pub fn help_images(raw: String) -> Result<Vec<String>, String> {
    Ok(IMAGE
        .captures_iter(&raw)
        .flatten()
        .filter_map(|c| c.get(1).map(|m| m.as_str().to_string()))
        .collect())
}

// ---- settings.ts (navigation) ----------------------------------------------------------------

struct Binding {
    button: String,
    modifier: String,
    action: String,
}

struct Preset {
    id: &'static str,
    label: &'static str,
    bindings: Vec<Binding>,
}

/// `NAV(spec)`: `"- left rotate, shift left pan"`.
fn nav(spec: &str) -> Vec<Binding> {
    spec.split(',')
        .map(|s| {
            let mut it = js_trim(s).split(' ');
            let m = it.next().unwrap_or("");
            let button = it.next().unwrap_or("").to_string();
            let action = it.next().unwrap_or("").to_string();
            Binding {
                modifier: if m == "-" {
                    String::new()
                } else {
                    m.to_string()
                },
                button,
                action,
            }
        })
        .collect()
}

static NAV_PRESETS: LazyLock<Vec<Preset>> = LazyLock::new(|| {
    let p = |id, label, spec| Preset {
        id,
        label,
        bindings: nav(spec),
    };
    vec![
        p(
            "soma",
            "SOMA",
            "- left rotate, shift left pan, ctrl left pan, - right pan, shift right rotate, ctrl right rotate, - middle zoom, shift middle zoom, ctrl middle zoom",
        ),
        p(
            "solidworks",
            "SolidWorks",
            "- middle rotate, ctrl middle pan, shift middle zoom",
        ),
        p(
            "fusion",
            "Fusion 360, Inventor",
            "- middle pan, shift middle rotate",
        ),
        p(
            "onshape",
            "Onshape",
            "- right rotate, ctrl right pan, - middle pan",
        ),
        p(
            "creo",
            "Creo, NX, Blender",
            "- middle rotate, shift middle pan, ctrl middle zoom",
        ),
        p(
            "rhino",
            "Rhino",
            "- right rotate, shift right pan, ctrl right zoom",
        ),
    ]
});

fn preset(id: &str) -> &'static Preset {
    NAV_PRESETS
        .iter()
        .find(|p| p.id == id)
        .unwrap_or(&NAV_PRESETS[0])
}

/// Port of `navPreset` (`app/src/shared/settings.ts:110`).
pub fn nav_preset(id: String) -> Result<Value, String> {
    let p = preset(&id);
    let bindings: Vec<Value> = p
        .bindings
        .iter()
        .map(|b| json!({ "mod": b.modifier, "button": b.button, "action": b.action }))
        .collect();
    Ok(json!({ "id": p.id, "label": p.label, "bindings": bindings }))
}

/// Port of `navAction` (`app/src/shared/settings.ts:113`).
pub fn nav_action(id: String, button: String, r#mod: String) -> Result<Option<String>, String> {
    Ok(preset(&id)
        .bindings
        .iter()
        .find(|b| b.button == button && b.modifier == r#mod)
        .map(|b| b.action.clone()))
}

/// Port of `navLegend` (`app/src/shared/settings.ts:122`).
pub fn nav_legend(id: String) -> Result<Vec<Value>, String> {
    let p = preset(&id);
    let mut out = Vec::new();
    for (action, label) in [("rotate", "Rotate"), ("pan", "Pan"), ("zoom", "Zoom")] {
        let bs: Vec<&Binding> = p.bindings.iter().filter(|b| b.action == action).collect();
        let mut ways: Vec<String> = if action == "zoom" {
            vec!["wheel".to_string()]
        } else {
            Vec::new()
        };
        for button in ["left", "middle", "right"] {
            if bs
                .iter()
                .any(|b| b.button == button && b.modifier.is_empty())
            {
                ways.push(format!("{button} drag"));
            }
        }
        for button in ["left", "middle", "right"] {
            let held: Vec<&str> = bs
                .iter()
                .filter(|b| b.button == button && !b.modifier.is_empty())
                .map(|b| match b.modifier.as_str() {
                    "shift" => "Shift",
                    "ctrl" => "Ctrl",
                    _ => "",
                })
                .collect();
            if !held.is_empty() {
                ways.push(format!("{} + {button} drag", held.join(" or ")));
            }
        }
        let how = if ways.is_empty() {
            "–".to_string()
        } else {
            ways.join(", ")
        };
        out.push(json!({ "action": action, "label": label, "how": how }));
    }
    Ok(out)
}

// ---- skillname.ts ----------------------------------------------------------------------------

/// Port of `skillIdFrom` (`app/src/shared/skillname.ts:8`).
pub fn skill_id_from(title: String) -> Result<String, String> {
    let lowered = title
        .to_lowercase()
        .replace('ä', "ae")
        .replace('ö', "oe")
        .replace('ü', "ue")
        .replace('ß', "ss");
    let decomposed: String = lowered
        .nfkd()
        .filter(|c| !('\u{300}'..='\u{36f}').contains(c))
        .collect();
    let mut dashed = String::new();
    let mut in_run = false;
    for c in decomposed.chars() {
        if c.is_ascii_lowercase() || c.is_ascii_digit() {
            dashed.push(c);
            in_run = false;
        } else if !in_run {
            dashed.push('-');
            in_run = true;
        }
    }
    let trimmed = dashed.trim_start_matches('-');
    let sliced: String = trimmed.chars().take(36).collect();
    let s = sliced.trim_end_matches('-');
    Ok(if s.is_empty() {
        "skill".to_string()
    } else {
        s.to_string()
    })
}

/// Port of `uniqueSkillId` (`app/src/shared/skillname.ts:15`). `taken` is a JS `Set` (or any object with `has`).
pub fn unique_skill_id(base: String, taken: Value) -> Result<String, String> {
    let members: Vec<&Value> = match &taken {
        Value::Object(o) if o.len() == 1 => match (o.get("$set"), o.get("$map")) {
            (Some(Value::Array(items)), _) => items.iter().collect(),
            (_, Some(Value::Array(entries))) => entries
                .iter()
                .filter_map(|e| e.as_array().and_then(|a| a.first()))
                .collect(),
            _ => return Err("TypeError: taken.has is not a function".to_string()),
        },
        _ => return Err("TypeError: taken.has is not a function".to_string()),
    };
    let has = |s: &str| members.iter().any(|m| m.as_str() == Some(s));
    if !has(&base) {
        return Ok(base);
    }
    let mut i: u64 = 2;
    loop {
        let candidate = format!("{base}-{i}");
        if !has(&candidate) {
            return Ok(candidate);
        }
        i += 1;
    }
}

// ---- somaai.ts -------------------------------------------------------------------------------

const AI_KEY_PROVIDERS: [(&str, &str); 6] = [
    ("anthropic", "Anthropic (Claude)"),
    ("openai", "OpenAI"),
    ("google", "Google Gemini"),
    ("openrouter", "OpenRouter"),
    ("opencode", "OpenCode Zen"),
    ("opencode-go", "OpenCode Go"),
];

/// `(id, label, plan, code)`
const AI_ACCOUNT_PROVIDERS: [(&str, &str, &str, bool); 2] = [
    ("openai", "ChatGPT", "your ChatGPT Plus or Pro plan", false),
    (
        "github-copilot",
        "GitHub Copilot",
        "your GitHub Copilot plan",
        true,
    ),
];

/// Port of `accountProvider` (`app/src/shared/somaai.ts:35`).
pub fn account_provider(id: String) -> Result<Value, String> {
    Ok(AI_ACCOUNT_PROVIDERS
        .iter()
        .find(|p| p.0 == id)
        .map(|p| json!({ "id": p.0, "label": p.1, "plan": p.2, "code": p.3 }))
        .unwrap_or_else(crate::js::undefined))
}

/// Port of `isRecommendedModel` (`app/src/shared/somaai.ts:47`).
pub fn is_recommended_model(id: String) -> Result<Value, String> {
    Ok(Value::Bool(matches!(
        id.as_str(),
        "claude-opus-5-5"
            | "claude-opus-5.5"
            | "gpt-6.3-astra"
            | "gpt-6.2-astra"
            | "anthropic/claude-opus-5.5"
            | "openai/gpt-6.3-astra"
            | "openai/gpt-6.2-astra"
    )))
}

/// Port of `chooseCopilotDefault` (`app/src/shared/somaai.ts:50`).
pub fn choose_copilot_default(credential: Value, saved: Value) -> Result<Option<String>, String> {
    let Value::Object(c) = &credential else {
        return Ok(None);
    };
    if c.get("type").and_then(Value::as_str) != Some("oauth") {
        return Ok(None);
    }
    let Some(Value::Array(ids)) = c.get("availableModelIds") else {
        return Ok(None);
    };
    let mut names = Vec::with_capacity(ids.len());
    for id in ids {
        match id.as_str() {
            Some(s) => names.push(s),
            None => return Ok(None),
        }
    }
    if let Some(s) = saved.as_str()
        && names.contains(&s)
    {
        return Ok(Some(s.to_string()));
    }
    Ok(["claude-opus-5.5", "claude-sonnet-5.5", "claude-sonnet-5"]
        .iter()
        .find(|id| names.contains(id))
        .map(|id| id.to_string()))
}

/// Port of `accountLabel` (`app/src/shared/somaai.ts:84`). Returns `undefined` when there is no provider.
pub fn account_label(a: Value) -> Result<Value, String> {
    let Value::Object(o) = &a else {
        return Err(match a {
            Value::Null => "TypeError: Cannot read properties of null (reading 'type')".to_string(),
            _ => return Ok(crate::js::undefined()),
        });
    };
    let provider = o.get("provider");
    if o.get("type").and_then(Value::as_str) == Some("oauth")
        && let Some(id) = provider.and_then(Value::as_str)
        && let Some(p) = AI_ACCOUNT_PROVIDERS.iter().find(|p| p.0 == id)
    {
        return Ok(Value::String(p.1.to_string()));
    }
    if let Some(id) = provider.and_then(Value::as_str)
        && let Some(p) = AI_KEY_PROVIDERS.iter().find(|p| p.0 == id)
    {
        return Ok(Value::String(p.1.to_string()));
    }
    Ok(provider.cloned().unwrap_or_else(crate::js::undefined))
}

// ---- units.ts --------------------------------------------------------------------------------

const MM_PER_INCH: f64 = 25.4;

/// Port of `isDisplayUnits` (`app/src/shared/units.ts:14`).
pub fn is_display_units(v: Value) -> Result<bool, String> {
    Ok(matches!(v.as_str(), Some("mm") | Some("in")))
}

/// Port of `lengthScale` (`app/src/shared/units.ts:25`).
pub fn length_scale(unit: Option<String>) -> Result<Option<f64>, String> {
    let Some(unit) = unit.filter(|u| !u.is_empty()) else {
        return Ok(None);
    };
    let key = js_trim(&unit).to_lowercase();
    Ok(match key.as_str() {
        "mm" => Some(1.0),
        "cm" => Some(10.0),
        "m" => Some(1000.0),
        "\u{b5}m" | "um" => Some(0.001),
        "in" | "inch" | "inches" | "\"" | "\u{2033}" => Some(MM_PER_INCH),
        "ft" | "foot" | "feet" | "'" | "\u{2032}" => Some(304.8),
        _ => None,
    })
}

/// Port of `inchDigits` (`app/src/shared/units.ts:28`).
pub fn inch_digits(mm_digits: f64) -> Result<Value, String> {
    Ok(num(js_min(6.0, mm_digits + 2.0)))
}

/// `(unit, k, digits)` of `IMPERIAL[unit]`.
fn imperial(unit: &str) -> Option<(&'static str, f64, f64)> {
    Some(match unit {
        "mm" => ("in", 1.0 / MM_PER_INCH, 1.0),
        "mm²" => ("in²", 1.0 / MM_PER_INCH.powf(2.0), 2.0),
        "mm³" => ("in³", 1.0 / MM_PER_INCH.powf(3.0), 2.0),
        "MPa" => ("psi", 145.0377377, -2.0),
        "N" => ("lbf", 0.2248089431, 0.0),
        _ => return None,
    })
}

/// Port of `shownQty` (`app/src/shared/units.ts:124`).
pub fn shown_qty(
    v: f64,
    unit: String,
    units: String,
    digits: Option<f64>,
) -> Result<Value, String> {
    let digits = digits.unwrap_or(2.0);
    if units == "in"
        && let Some((shown, k, extra)) = imperial(&unit)
    {
        let d = js_max(0.0, js_min(6.0, digits + extra));
        return Ok(json!({ "v": num(v * k), "unit": shown, "digits": num(d) }));
    }
    Ok(json!({ "v": num(v), "unit": unit, "digits": num(digits) }))
}

/// Port of `fromShownQty` (`app/src/shared/units.ts:129`).
pub fn from_shown_qty(v: f64, unit: String, units: String) -> Result<Value, String> {
    if units == "in"
        && let Some((_, k, _)) = imperial(&unit)
    {
        return Ok(num(v / k));
    }
    Ok(num(v))
}

// ---- version.ts ------------------------------------------------------------------------------

/// Port of `parseVersion` (`app/src/shared/version.ts:10`).
pub fn parse_version(v: Value) -> Result<Option<Value>, String> {
    Ok(parse_version_parts(&v).map(|p| Value::Array(p.iter().map(|n| num(*n)).collect())))
}

fn parse_version_parts(v: &Value) -> Option<[f64; 3]> {
    let s = js_trim(v.as_str()?);
    let mut out = [0.0; 3];
    let mut it = s.split('.');
    for slot in out.iter_mut() {
        let part = it.next()?;
        if part.is_empty() || !part.bytes().all(|b| b.is_ascii_digit()) {
            return None;
        }
        *slot = part.parse::<f64>().ok()?;
    }
    if it.next().is_some() {
        return None;
    }
    Some(out)
}

/// Port of `isNewerVersion` (`app/src/shared/version.ts:16`). Without esbuild the app's own version is `0.0.0`.
pub fn is_newer_version(v: Value, than: Option<Value>) -> Result<bool, String> {
    let default = Value::String("0.0.0".to_string());
    let than = match than {
        Some(t) if !crate::js::is_undefined(&t) => t,
        _ => default,
    };
    let (Some(a), Some(b)) = (parse_version_parts(&v), parse_version_parts(&than)) else {
        return Ok(false);
    };
    for i in 0..3 {
        if a[i] != b[i] {
            return Ok(a[i] > b[i]);
        }
    }
    Ok(false)
}

// ---- voice.ts --------------------------------------------------------------------------------

const VOICE_LANGUAGES: [&str; 25] = [
    "bg", "hr", "cs", "da", "nl", "en", "et", "fi", "fr", "de", "el", "hu", "it", "lv", "lt", "mt",
    "pl", "pt", "ro", "ru", "sk", "sl", "es", "sv", "uk",
];

/// Port of `isVoiceLanguage` (`app/src/shared/voice.ts:30`).
pub fn is_voice_language(v: Value) -> Result<bool, String> {
    Ok(v.as_str().is_some_and(|s| VOICE_LANGUAGES.contains(&s)))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn read_only() {
        assert!(read_only_reason("./AGENTS.md".into()).unwrap().is_some());
        assert!(read_only_reason("Output/x.step".into()).unwrap().is_some());
        assert!(read_only_reason("model.py".into()).unwrap().is_none());
        // `/i` without `u` never folds a non-ASCII letter to ASCII (Kelvin sign).
        assert!(
            read_only_reason("\u{212a}laude.md".into())
                .unwrap()
                .is_none()
        );
    }

    #[test]
    fn file_ops() {
        assert!(
            file_op_block_reason("model.py".into(), "delete".into())
                .unwrap()
                .is_some()
        );
        assert!(
            file_op_block_reason("model.py".into(), "create".into())
                .unwrap()
                .is_none()
        );
        assert!(
            file_op_block_reason("".into(), "create".into())
                .unwrap()
                .is_none()
        );
        assert!(
            file_op_block_reason(".soma/feedback/a.png".into(), "delete".into())
                .unwrap()
                .is_none()
        );
    }

    #[test]
    fn builds() {
        assert!(affects_build("a/b.py".into()).unwrap());
        assert!(!affects_build("animations/spin.py".into()).unwrap());
        assert!(affects_animation("animations\\spin.PY".into()).unwrap());
        assert!(!affects_animation("animations/a/b.py".into()).unwrap());
    }

    #[test]
    fn help() {
        let raw = "---\nname: x\n---\n# Title\nintro\n## One\nbody\n<!-- agent -->secret<!-- /agent -->\n## Two\nmore\n";
        let s = help_sections(raw.into()).unwrap();
        assert_eq!(s.len(), 2);
        assert_eq!(s[0]["title"], "One");
        assert_eq!(s[0]["text"], "intro\n\nbody");
        assert_eq!(
            help_images("![a](../help/x.png) ![b](../help/y-1.png)".into()).unwrap(),
            ["x.png", "y-1.png"]
        );
    }

    #[test]
    fn nav() {
        let l = nav_legend("soma".into()).unwrap();
        assert_eq!(l[1]["how"], "right drag, Shift or Ctrl + left drag");
        assert_eq!(
            nav_action("fusion".into(), "middle".into(), "shift".into())
                .unwrap()
                .as_deref(),
            Some("rotate")
        );
    }

    #[test]
    fn skills() {
        assert_eq!(
            skill_id_from("Größe Ärger!".into()).unwrap(),
            "groesse-aerger"
        );
        assert_eq!(skill_id_from("  ".into()).unwrap(), "skill");
        let taken = json!({"$set": ["a", "a-2"]});
        assert_eq!(unique_skill_id("a".into(), taken).unwrap(), "a-3");
        assert!(unique_skill_id("a".into(), json!([])).is_err());
    }

    #[test]
    fn units() {
        assert_eq!(length_scale(Some(" IN ".into())).unwrap(), Some(25.4));
        assert_eq!(length_scale(Some("deg".into())).unwrap(), None);
        assert_eq!(inch_digits(3.0).unwrap(), json!(5));
        let q = shown_qty(25.4, "mm".into(), "in".into(), None).unwrap();
        assert_eq!(q["unit"], "in");
        assert_eq!(q["digits"], json!(3));
    }

    #[test]
    fn versions() {
        assert!(is_newer_version(json!("1.2.3"), Some(json!("1.2.2"))).unwrap());
        assert!(!is_newer_version(json!("x"), Some(json!("1.2.2"))).unwrap());
        assert!(!is_newer_version(json!("0.0.0"), None).unwrap());
        assert_eq!(
            parse_version(json!(" 1.2.3 ")).unwrap(),
            Some(json!([1, 2, 3]))
        );
        assert!(is_voice_language(json!("de")).unwrap());
    }
}
