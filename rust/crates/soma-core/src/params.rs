//! Values the user set in the Parameters panel, stored in `parameters.json` (`app/src/main/params.ts`). The agent's
//! values stay in the code (`param(38.0, ...)`); a reset only removes the entry. `soma build` reads the same file.

use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::fs;
use std::path::Path;

pub const PARAMS_FILE: &str = "parameters.json";
const NOTE: &str = "Values the user set in the Parameters panel of SOMA. They take the place of the defaults of param() in the code.";
const MAX_TEXT: usize = 1000;

/// A value as it may stand in the file: number, switch or text.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum ParamValue {
    Bool(bool),
    Number(f64),
    Text(String),
}

impl ParamValue {
    fn from_json(v: &Value) -> Option<Self> {
        match v {
            Value::Bool(b) => Some(Self::Bool(*b)),
            Value::Number(n) => n.as_f64().filter(|f| f.is_finite()).map(Self::Number),
            Value::String(s) if s.chars().count() <= MAX_TEXT => Some(Self::Text(s.clone())),
            _ => None,
        }
    }

    fn to_json(&self) -> Value {
        match self {
            Self::Bool(b) => Value::Bool(*b),
            Self::Number(n) => {
                if n.fract() == 0.0 && n.abs() < 9e15 {
                    Value::from(*n as i64)
                } else {
                    serde_json::Number::from_f64(*n).map_or(Value::Null, Value::Number)
                }
            }
            Self::Text(s) => Value::String(s.clone()),
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum ParamKind {
    Number,
    Int,
    Bool,
    Choice,
    Text,
}

/// A parameter as the last build knew it (`ParamInfo` of `shared/types.ts`), the part the checks need.
#[derive(Debug, Clone)]
pub struct ParamInfo {
    pub label: String,
    pub kind: ParamKind,
    pub options: Option<Vec<ParamValue>>,
}

#[derive(Debug, Default, Clone)]
pub struct UserParams {
    /// File content without `values` (the note, for instance). Kept when writing.
    pub rest: Map<String, Value>,
    pub values: Vec<(String, ParamValue)>,
    /// The file is there but unreadable: then nothing is written (never overwrite silently).
    pub error: Option<String>,
}

fn name_ok(k: &str) -> bool {
    let mut it = k.chars();
    it.next()
        .is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
        && it.all(|c| c.is_ascii_alphanumeric() || c == '_')
}

pub fn read_user_params(dir: &Path) -> UserParams {
    let text = match fs::read_to_string(dir.join(PARAMS_FILE)) {
        Ok(t) => t,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return UserParams::default(),
        Err(e) => {
            return UserParams {
                error: Some(format!("{PARAMS_FILE} cannot be read: {e}")),
                ..Default::default()
            };
        }
    };
    let data: Value = match serde_json::from_str(text.trim_start_matches('\u{feff}')) {
        Ok(d) => d,
        Err(e) => {
            return UserParams {
                error: Some(format!(
                    "{PARAMS_FILE} is not valid JSON ({e}). The defaults from the code apply. Ask the agent to fix the file."
                )),
                ..Default::default()
            };
        }
    };
    let Value::Object(mut obj) = data else {
        return no_values();
    };
    let Some(Value::Object(values)) = obj.remove("values") else {
        return no_values();
    };
    let values = values
        .iter()
        .filter_map(|(k, v)| ParamValue::from_json(v).map(|p| (k.clone(), p)))
        .collect();
    UserParams {
        rest: obj,
        values,
        error: None,
    }
}

fn no_values() -> UserParams {
    UserParams {
        error: Some(format!(
            "{PARAMS_FILE} has no “values” object. The defaults from the code apply. Ask the agent to fix the file."
        )),
        ..Default::default()
    }
}

/// Does the value fit the parameter? Range limits do not count: a value outside is written and built, the UI and
/// `soma build` report it (report instead of repair, E28). Without a definition (no build yet) only the type.
pub fn check_param_value(p: Option<&ParamInfo>, v: &ParamValue) -> Option<String> {
    let Some(p) = p else {
        return match v {
            ParamValue::Number(n) if !n.is_finite() => Some("This value cannot be stored.".into()),
            ParamValue::Text(s) if s.chars().count() > MAX_TEXT => {
                Some("This value cannot be stored.".into())
            }
            _ => None,
        };
    };
    let l = &p.label;
    match (p.kind, v) {
        (ParamKind::Number, ParamValue::Number(n)) if n.is_finite() => None,
        (ParamKind::Number, _) => Some(format!("{l} needs a number.")),
        (ParamKind::Int, ParamValue::Number(n)) if n.fract() == 0.0 && n.is_finite() => None,
        (ParamKind::Int, _) => Some(format!("{l} needs a whole number.")),
        (ParamKind::Bool, ParamValue::Bool(_)) => None,
        (ParamKind::Bool, _) => Some(format!("{l} is on or off.")),
        (ParamKind::Text, ParamValue::Text(s)) if s.chars().count() <= MAX_TEXT => None,
        (ParamKind::Text, _) => Some(format!(
            "{l} needs a text of at most {MAX_TEXT} characters."
        )),
        (ParamKind::Choice, v) => {
            if p.options.as_ref().is_some_and(|o| o.contains(v)) {
                None
            } else {
                Some(format!("{l}: this is not one of the options."))
            }
        }
    }
}

/// Sets values (`None` removes the entry, then the code's value applies). Without entries and without other content
/// the file disappears, so a model without values of its own stays like the template. Returns an error text or `None`.
pub fn write_user_params(dir: &Path, changes: &[(&str, Option<ParamValue>)]) -> Option<String> {
    let cur = read_user_params(dir);
    if let Some(e) = cur.error {
        return Some(format!("{e} Nothing was changed."));
    }
    let mut values = cur.values;
    for (k, v) in changes {
        if !name_ok(k) {
            return Some(format!("“{k}” is not a parameter name."));
        }
        values.retain(|(name, _)| name != k);
        if let Some(v) = v {
            values.push((k.to_string(), v.clone()));
        }
    }
    let file = dir.join(PARAMS_FILE);
    let rest: Map<String, Value> = cur.rest.into_iter().filter(|(k, _)| k != "note").collect();
    if values.is_empty() && rest.is_empty() {
        return fs::remove_file(&file)
            .err()
            .filter(|e| e.kind() != std::io::ErrorKind::NotFound)
            .map(|e| format!("{PARAMS_FILE} could not be written: {e}"));
    }
    let mut out = Map::new();
    out.insert("note".into(), Value::String(NOTE.into()));
    out.extend(rest);
    out.insert(
        "values".into(),
        Value::Object(
            values
                .iter()
                .map(|(k, v)| (k.clone(), v.to_json()))
                .collect(),
        ),
    );
    let text = match serde_json::to_string_pretty(&Value::Object(out)) {
        Ok(t) => format!("{t}\n"),
        Err(e) => return Some(format!("{PARAMS_FILE} could not be written: {e}")),
    };
    // Write completely, then replace: half a file would make the next build lose every value
    let tmp = dir.join(format!("{PARAMS_FILE}.{}.tmp", std::process::id()));
    match fs::write(&tmp, text).and_then(|()| fs::rename(&tmp, &file)) {
        Ok(()) => None,
        Err(e) => {
            let _ = fs::remove_file(&tmp);
            Some(format!("{PARAMS_FILE} could not be written: {e}"))
        }
    }
}

// ---- What the Parameters panel needs (`app/src/renderer/params.ts`) -----------------------------------------------

impl ParamValue {
    /// The value of `param()` in `.soma/build.json`, which may hold more than the file allows (long texts).
    fn from_build(v: &Value) -> Option<Self> {
        match v {
            Value::Bool(b) => Some(Self::Bool(*b)),
            Value::Number(n) => n.as_f64().filter(|f| f.is_finite()).map(Self::Number),
            Value::String(s) => Some(Self::Text(s.clone())),
            _ => None,
        }
    }
}

/// A parameter as the last build knew it: the whole `ParamInfo` of `shared/types.ts`. `default` is the value in the code
/// (the agent's), `value` the one the build used, `user` says it came from `parameters.json`.
#[derive(Debug, Clone, PartialEq)]
pub struct ParamDef {
    pub name: String,
    pub label: String,
    pub kind: ParamKind,
    pub default: ParamValue,
    pub value: ParamValue,
    pub user: bool,
    pub min: Option<f64>,
    pub max: Option<f64>,
    pub step: Option<f64>,
    pub unit: Option<String>,
    pub options: Option<Vec<(ParamValue, String)>>,
    pub group: Option<String>,
    pub help: Option<String>,
    pub file: String,
    pub line: u64,
}

impl ParamDef {
    /// One entry of `params` in build.json. `None` when it lacks what the panel cannot do without (name, kind, default).
    pub fn from_json(v: &Value) -> Option<Self> {
        let name = v["name"].as_str()?.to_string();
        let kind = match v["kind"].as_str()? {
            "number" => ParamKind::Number,
            "int" => ParamKind::Int,
            "bool" => ParamKind::Bool,
            "choice" => ParamKind::Choice,
            "text" => ParamKind::Text,
            _ => return None,
        };
        let default = ParamValue::from_build(&v["default"])?;
        let text = |k: &str| v[k].as_str().filter(|s| !s.is_empty()).map(str::to_string);
        let options = v["options"].as_array().map(|a| {
            a.iter()
                .filter_map(|o| {
                    let value = ParamValue::from_build(&o["value"])?;
                    let label = o["label"]
                        .as_str()
                        .map_or_else(|| value_text(&value), str::to_string);
                    Some((value, label))
                })
                .collect()
        });
        Some(Self {
            label: text("label").unwrap_or_else(|| name.clone()),
            value: ParamValue::from_build(&v["value"]).unwrap_or_else(|| default.clone()),
            user: v["source"] == "user",
            min: v["min"].as_f64(),
            max: v["max"].as_f64(),
            step: v["step"].as_f64(),
            unit: text("unit"),
            options,
            group: text("group"),
            help: text("help"),
            file: v["file"].as_str().unwrap_or("model.py").to_string(),
            line: v["line"].as_u64().unwrap_or(1),
            name,
            kind,
            default,
        })
    }

    /// The part `check_param_value` looks at.
    pub fn info(&self) -> ParamInfo {
        ParamInfo {
            label: self.label.clone(),
            kind: self.kind,
            options: self
                .options
                .as_ref()
                .map(|o| o.iter().map(|(v, _)| v.clone()).collect()),
        }
    }

    pub fn is_number(&self) -> bool {
        matches!(self.kind, ParamKind::Number | ParamKind::Int)
    }
}

fn value_text(v: &ParamValue) -> String {
    match v {
        ParamValue::Number(n) => num_text(*n),
        ParamValue::Bool(b) => b.to_string(),
        ParamValue::Text(s) => s.clone(),
    }
}

/// `params` of a build result, `None` when it has none.
pub fn parse_build_params(build: &Value) -> Option<Vec<ParamDef>> {
    build["params"]
        .as_array()
        .map(|a| a.iter().filter_map(ParamDef::from_json).collect())
}

/// The list the panel shows, as `BuildStore` keeps it in the Electron app (`build.ts`): the list of the last build that
/// knew its parameters. A build that fails before it reaches them leaves the earlier list standing (`stale`), so the panel
/// stays usable exactly then.
#[derive(Debug, Default, Clone)]
pub struct ParamTracker {
    pub params: Option<Vec<ParamDef>>,
    pub stale: bool,
}

impl ParamTracker {
    /// Takes in a build result (`.soma/build.json`, status `ok` or `error`).
    pub fn observe(&mut self, build: &Value) {
        let list = parse_build_params(build);
        if build["status"] == "ok" {
            self.params = Some(list.unwrap_or_default());
            self.stale = false;
        } else if list.as_ref().is_some_and(|l| !l.is_empty()) || self.params.is_none() {
            self.params = list;
            self.stale = false;
        } else {
            self.stale = true;
        }
    }
}

/// Digits of a number to read and to read back: a point, no thousands separator (1500 must not come back as "1,500"),
/// at most six decimals (`toLocaleString('en-US', { maximumFractionDigits: 6, useGrouping: false })`).
pub fn num_text(v: f64) -> String {
    let t = format!("{v:.6}");
    let t = if t.contains('.') {
        t.trim_end_matches('0').trim_end_matches('.')
    } else {
        &t
    };
    t.to_string()
}

/// Converted units land a hair off a whole number (25.4 x 5 / 25.4): round what only differs in the last digits.
pub fn clean_number(v: f64) -> f64 {
    let n = if (v - v.round()).abs() < 1e-9 {
        v.round()
    } else {
        format!("{v:.11e}").parse().unwrap_or(v)
    };
    if n == 0.0 { 0.0 } else { n }
}

fn unit_of(p: &ParamDef) -> String {
    match p.unit.as_deref() {
        Some(u) if p.is_number() => {
            if u == "°" || u == "%" {
                u.to_string()
            } else {
                format!(" {u}")
            }
        }
        _ => String::new(),
    }
}

/// A value for the interface: number with unit, switch as on/off, choice by its name.
pub fn shown_value(p: &ParamDef, v: &ParamValue) -> String {
    match v {
        ParamValue::Number(n) => format!("{}{}", num_text(*n), unit_of(p)),
        ParamValue::Bool(b) => if *b { "on" } else { "off" }.into(),
        ParamValue::Text(s) => {
            if p.kind == ParamKind::Choice {
                p.options
                    .as_ref()
                    .and_then(|o| o.iter().find(|(ov, _)| ov == v))
                    .map_or_else(|| s.clone(), |(_, l)| l.clone())
            } else {
                format!("“{s}”")
            }
        }
    }
}

/// For the agent: numbers with a point, texts in quotes, switches as in Python.
fn for_agent(p: &ParamDef, v: &ParamValue) -> String {
    match v {
        ParamValue::Bool(b) => if *b { "True" } else { "False" }.into(),
        ParamValue::Text(s) => serde_json::to_string(s).unwrap_or_default(),
        ParamValue::Number(n) => format!("{}{}", num_text(*n), unit_of(p)),
    }
}

/// Text for the agent's input: name, value, the value from the code when it differs, place in the code.
pub fn param_note(p: &ParamDef, v: &ParamValue, changed: bool) -> String {
    let code = if changed {
        format!(
            ", set in the app, code default {}",
            for_agent(p, &p.default)
        )
    } else {
        String::new()
    };
    format!(
        "[Parameter: \"{}\" ({}) = {}{code}, {} line {}] ",
        p.label,
        p.name,
        for_agent(p, v),
        p.file,
        p.line
    )
}

/// Does a value from `parameters.json` fit the parameter? The rules of `soma build` (`_coerce` in `python/soma/params.py`).
pub fn usable(p: &ParamDef, v: &ParamValue) -> bool {
    match (p.kind, v) {
        (ParamKind::Number, ParamValue::Number(n)) => n.is_finite(),
        (ParamKind::Int, ParamValue::Number(n)) => n.fract() == 0.0 && n.is_finite(),
        (ParamKind::Bool, ParamValue::Bool(_)) | (ParamKind::Text, ParamValue::Text(_)) => true,
        (ParamKind::Choice, v) => p
            .options
            .as_ref()
            .is_some_and(|o| o.iter().any(|(ov, _)| ov == v)),
        _ => false,
    }
}

/// Outside the range the agent set? Reported and built anyway (E28).
pub fn outside(p: &ParamDef, v: &ParamValue) -> bool {
    matches!(v, ParamValue::Number(n) if p.min.is_some_and(|m| *n < m) || p.max.is_some_and(|m| *n > m))
}

pub fn range_text(p: &ParamDef) -> String {
    let end = |v: Option<f64>| {
        v.map_or("…".to_string(), |v| {
            shown_value(p, &ParamValue::Number(v))
        })
    };
    format!("{} to {}", end(p.min), end(p.max))
}

/// The range in short, for the row: "30–200 mm", "≥ 2 mm", "3 options". Empty without a range.
pub fn range_short(p: &ParamDef) -> String {
    if p.kind == ParamKind::Choice {
        return format!("{} options", p.options.as_ref().map_or(0, Vec::len));
    }
    if !p.is_number() {
        return String::new();
    }
    let u = unit_of(p);
    match (p.min, p.max) {
        (Some(a), Some(b)) => format!("{}–{}{u}", num_text(a), num_text(b)),
        (Some(a), None) => format!("≥ {}{u}", num_text(a)),
        (None, Some(b)) => format!("≤ {}{u}", num_text(b)),
        (None, None) => String::new(),
    }
}

/// Step of the slider and of the arrow keys without a `step` from the code: a two hundredth of the range, rounded to a
/// power of ten (whole numbers for `int`).
pub fn slider_step(p: &ParamDef, min: f64, max: f64) -> f64 {
    p.step.unwrap_or(if p.kind == ParamKind::Int {
        1.0
    } else {
        10f64.powf(((max - min) / 200.0).log10().floor())
    })
}

/// A slider position as the value to take: whole for `int`, else cut to the digits of the step.
pub fn slider_round(p: &ParamDef, step: f64, n: f64) -> f64 {
    if p.kind == ParamKind::Int {
        return crate::js::math_round(n);
    }
    let digits = (-(step.log10() + 1e-9).floor()).clamp(0.0, 6.0) as usize;
    format!("{n:.digits$}").parse().unwrap_or(n)
}

/// Step of the arrow keys and the stepper from `cur`: the code's `step`, else 1 for `int`, else a tenth of the leading digit.
pub fn nudge(p: &ParamDef, cur: f64, dir: i32) -> f64 {
    let step = p.step.unwrap_or(if p.kind == ParamKind::Int {
        1.0
    } else {
        10f64.powf(cur.abs().max(1e-6).log10().floor()) / 10.0
    });
    format!("{:.6}", cur + dir as f64 * step)
        .parse()
        .unwrap_or(cur)
}

/// What a number field says: a number, a calculation or a length in another unit, in the field's unit. The error is the
/// sentence the panel shows.
pub fn parse_number_input(p: &ParamDef, text: &str) -> Result<ParamValue, String> {
    let unit = p.unit.as_deref();
    let v = match crate::units::eval_number(text, unit) {
        crate::units::EvalResult::Ok { value, .. } => value,
        crate::units::EvalResult::Err(e) => {
            let default = match &p.default {
                ParamValue::Number(n) => num_text(*n),
                other => value_text(other),
            };
            let other = if crate::units::length_scale(unit).is_some() {
                format!(
                    " or 20 - 2.5 or 1.5 {}",
                    if unit == Some("in") { "mm" } else { "in" }
                )
            } else {
                " or 20 - 2.5".into()
            };
            let why = if text.trim().is_empty() {
                String::new()
            } else {
                format!(" ({})", e.strip_suffix('.').unwrap_or(&e))
            };
            return Err(format!(
                "{} needs a number{why}, for example {default}{other}.",
                p.label
            ));
        }
    };
    let n = clean_number(v);
    if p.kind == ParamKind::Int && n.fract() != 0.0 {
        return Err(format!(
            "{} needs a whole number, {} is not one.",
            p.label,
            num_text(n)
        ));
    }
    Ok(ParamValue::Number(n))
}

/// Sets values of the user (`None`: the value from the code applies again): everything is checked first, then written.
/// Rebuilding is up to the caller. Returns the error sentence for the panel.
pub fn set_params(
    dir: &Path,
    defs: &[ParamDef],
    changes: &[(String, Option<ParamValue>)],
) -> Result<(), String> {
    let mut valid = Vec::new();
    for (name, v) in changes {
        if let Some(v) = v {
            let def = defs.iter().find(|d| &d.name == name);
            if let Some(why) = check_param_value(def.map(ParamDef::info).as_ref(), v) {
                return Err(why);
            }
        }
        valid.push((name.as_str(), v.clone()));
    }
    if valid.is_empty() {
        return Ok(());
    }
    write_user_params(dir, &valid).map_or(Ok(()), Err)
}

/// Removes every value of the user: the values from the code apply again.
pub fn reset_all_params(dir: &Path, defs: &[ParamDef]) -> Result<(), String> {
    let cur = read_user_params(dir);
    if let Some(e) = cur.error {
        return Err(format!("{e} Nothing was changed."));
    }
    let all: Vec<_> = cur.values.into_iter().map(|(k, _)| (k, None)).collect();
    set_params(dir, defs, &all)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn num(n: f64) -> Option<ParamValue> {
        Some(ParamValue::Number(n))
    }

    #[test]
    fn write_read_reset() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(
            write_user_params(d.path(), &[("width", num(38.5)), ("n", num(3.0))]),
            None
        );
        let r = read_user_params(d.path());
        assert_eq!(r.values.len(), 2);
        assert!(
            fs::read_to_string(d.path().join(PARAMS_FILE))
                .unwrap()
                .contains("\"n\": 3\n")
        );
        assert_eq!(
            write_user_params(d.path(), &[("width", None), ("n", None)]),
            None
        );
        assert!(
            !d.path().join(PARAMS_FILE).exists(),
            "no values and no other content: the file goes"
        );
    }

    #[test]
    fn other_content_is_kept() {
        let d = tempfile::tempdir().unwrap();
        fs::write(
            d.path().join(PARAMS_FILE),
            r#"{"extra":{"a":1},"values":{"x":true}}"#,
        )
        .unwrap();
        assert_eq!(
            write_user_params(d.path(), &[("y", Some(ParamValue::Text("hi".into())))]),
            None
        );
        let t = fs::read_to_string(d.path().join(PARAMS_FILE)).unwrap();
        assert!(
            t.contains("\"extra\"") && t.contains("\"x\": true") && t.contains("\"y\": \"hi\"")
        );
        assert!(t.starts_with("{\n  \"note\""));
    }

    #[test]
    fn broken_file_is_not_overwritten() {
        let d = tempfile::tempdir().unwrap();
        fs::write(d.path().join(PARAMS_FILE), "{ not json").unwrap();
        let e = write_user_params(d.path(), &[("a", num(1.0))]).unwrap();
        assert!(e.ends_with("Nothing was changed."));
        assert_eq!(
            fs::read_to_string(d.path().join(PARAMS_FILE)).unwrap(),
            "{ not json"
        );
    }

    #[test]
    fn bad_names_and_values() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(
            write_user_params(d.path(), &[("1bad", num(1.0))]).unwrap(),
            "“1bad” is not a parameter name."
        );
        fs::write(
            d.path().join(PARAMS_FILE),
            r#"{"values":{"ok":1,"nope":null,"obj":{}}}"#,
        )
        .unwrap();
        assert_eq!(
            read_user_params(d.path()).values,
            vec![("ok".to_string(), ParamValue::Number(1.0))]
        );
    }

    #[test]
    fn checks_follow_the_kind() {
        let p = |kind, options| ParamInfo {
            label: "Width".into(),
            kind,
            options,
        };
        assert_eq!(
            check_param_value(Some(&p(ParamKind::Int, None)), &ParamValue::Number(2.5)).unwrap(),
            "Width needs a whole number."
        );
        assert!(
            check_param_value(Some(&p(ParamKind::Number, None)), &ParamValue::Number(1e9))
                .is_none()
        );
        let choice = p(ParamKind::Choice, Some(vec![ParamValue::Text("a".into())]));
        assert!(check_param_value(Some(&choice), &ParamValue::Text("a".into())).is_none());
        assert!(check_param_value(Some(&choice), &ParamValue::Text("b".into())).is_some());
        assert!(check_param_value(None, &ParamValue::Number(f64::NAN)).is_some());
    }
    /// `params` of a real `.soma/build.json` (a console case with eight parameters), cut to three, plus one parameter of
    /// each other kind as `param()` writes them.
    const BUILD: &str = r#"{"status":"ok","format":1,"started":1796237094.667503,"warnings":[],"params":[
 {"name":"W","label":"Console width","kind":"number","default":244.0,"min":238.0,"max":260.0,"step":1.0,"unit":"mm","options":null,"group":null,"help":null,"file":"model.py","line":7,"value":244.0,"source":"code"},
 {"name":"PORT_W","label":"USB opening width","kind":"number","default":13.5,"min":12.5,"max":16.0,"step":0.1,"unit":"mm","options":null,"group":"USB port (assumed)","help":null,"file":"model.py","line":16,"value":13.5,"source":"code"},
 {"name":"PLATE_T","label":"Port plate thickness","kind":"number","default":1.5,"min":1.0,"max":2.0,"step":0.1,"unit":"mm","options":null,"group":"USB port (assumed)","help":"Thickness of the plate.","file":"model.py","line":20,"value":1.8,"source":"user"},
 {"name":"N","label":"Ribs","kind":"int","default":3,"min":2,"max":null,"step":null,"unit":null,"options":null,"group":null,"help":null,"file":"model.py","line":9,"value":3,"source":"code"},
 {"name":"HOLES","label":"Holes","kind":"bool","default":true,"min":null,"max":null,"step":null,"unit":null,"options":null,"group":null,"help":null,"file":"model.py","line":10,"value":true,"source":"code"},
 {"name":"STYLE","label":"Style","kind":"choice","default":"a","min":null,"max":null,"step":null,"unit":null,"options":[{"value":"a","label":"Plain"},{"value":"b","label":"Ribbed"}],"group":null,"help":null,"file":"model.py","line":11,"value":"a","source":"code"},
 {"name":"TAG","label":"Tag","kind":"text","default":"x","min":null,"max":null,"step":null,"unit":null,"options":null,"group":null,"help":null,"file":"model.py","line":12,"value":"x","source":"code"}
]}"#;

    fn defs() -> Vec<ParamDef> {
        parse_build_params(&serde_json::from_str(BUILD).unwrap()).unwrap()
    }

    fn def(name: &str) -> ParamDef {
        defs().into_iter().find(|d| d.name == name).unwrap()
    }

    #[test]
    fn reads_the_parameters_of_a_build() {
        let d = defs();
        assert_eq!(d.len(), 7);
        let w = &d[0];
        assert_eq!(
            (w.name.as_str(), w.kind, w.min, w.max, w.step),
            ("W", ParamKind::Number, Some(238.0), Some(260.0), Some(1.0))
        );
        assert_eq!(
            (w.unit.as_deref(), w.group.as_deref(), w.help.as_deref()),
            (Some("mm"), None, None)
        );
        assert_eq!(d[1].group.as_deref(), Some("USB port (assumed)"));
        assert!(
            d[2].user
                && d[2].value == ParamValue::Number(1.8)
                && d[2].default == ParamValue::Number(1.5)
        );
        assert_eq!(
            d[5].options.as_ref().unwrap()[1],
            (ParamValue::Text("b".into()), "Ribbed".into())
        );
        assert_eq!(d[0].line, 7);
    }

    #[test]
    fn a_parameter_without_name_or_default_is_left_out() {
        let b: Value = serde_json::from_str(r#"{"status":"ok","params":[{"kind":"number","default":1},{"name":"A","kind":"number"},{"name":"B","kind":"number","default":2}]}"#).unwrap();
        assert_eq!(parse_build_params(&b).unwrap().len(), 1);
        assert!(parse_build_params(&serde_json::json!({"status":"ok"})).is_none());
    }

    #[test]
    fn a_failed_build_keeps_the_earlier_list() {
        let mut t = ParamTracker::default();
        t.observe(&serde_json::from_str(BUILD).unwrap());
        assert_eq!(t.params.as_ref().unwrap().len(), 7);
        // fails before it reaches param(): no list, the earlier one stays and is marked
        t.observe(&serde_json::json!({"status":"error","params":[]}));
        assert!(t.stale && t.params.as_ref().unwrap().len() == 7);
        // a build that gets to param() and fails later brings its own list
        t.observe(
            &serde_json::json!({"status":"error","params":[{"name":"A","kind":"int","default":1}]}),
        );
        assert!(!t.stale && t.params.as_ref().unwrap().len() == 1);
        t.observe(&serde_json::json!({"status":"ok","params":[]}));
        assert!(!t.stale && t.params.as_ref().unwrap().is_empty());
        // no build knew them yet: none, not stale
        let mut first = ParamTracker::default();
        first.observe(&serde_json::json!({"status":"error"}));
        assert!(first.params.is_none() && !first.stale);
    }

    #[test]
    fn values_are_shown_like_the_original() {
        assert_eq!(num_text(1500.0), "1500");
        assert_eq!(num_text(0.1 + 0.2), "0.3");
        assert_eq!(num_text(-2.5), "-2.5");
        assert_eq!(num_text(1.23456789), "1.234568");
        assert_eq!(shown_value(&def("W"), &ParamValue::Number(244.0)), "244 mm");
        assert_eq!(shown_value(&def("HOLES"), &ParamValue::Bool(true)), "on");
        assert_eq!(
            shown_value(&def("STYLE"), &ParamValue::Text("b".into())),
            "Ribbed"
        );
        assert_eq!(
            shown_value(&def("TAG"), &ParamValue::Text("hi".into())),
            "“hi”"
        );
        assert_eq!(range_short(&def("W")), "238–260 mm");
        assert_eq!(range_short(&def("N")), "≥ 2");
        assert_eq!(range_short(&def("STYLE")), "2 options");
        assert_eq!(range_short(&def("TAG")), "");
        assert_eq!(range_text(&def("N")), "2 to …");
        assert!(
            outside(&def("W"), &ParamValue::Number(300.0))
                && !outside(&def("W"), &ParamValue::Number(250.0))
        );
    }

    #[test]
    fn the_note_for_the_agent() {
        let w = def("W");
        assert_eq!(
            param_note(&w, &ParamValue::Number(250.0), false),
            "[Parameter: \"Console width\" (W) = 250 mm, model.py line 7] "
        );
        assert_eq!(
            param_note(&w, &ParamValue::Number(250.0), true),
            "[Parameter: \"Console width\" (W) = 250 mm, set in the app, code default 244 mm, model.py line 7] "
        );
        assert_eq!(
            param_note(&def("HOLES"), &ParamValue::Bool(false), true),
            "[Parameter: \"Holes\" (HOLES) = False, set in the app, code default True, model.py line 10] "
        );
        assert!(
            param_note(&def("TAG"), &ParamValue::Text("a\"b".into()), false)
                .contains("= \"a\\\"b\"")
        );
    }

    #[test]
    fn number_input_takes_calculations_and_units() {
        let w = def("W");
        assert_eq!(parse_number_input(&w, "250"), Ok(ParamValue::Number(250.0)));
        assert_eq!(
            parse_number_input(&w, "244 + 2.5"),
            Ok(ParamValue::Number(246.5))
        );
        // 10 in is 254 mm, not 253.99999999999997
        assert_eq!(
            parse_number_input(&w, "10 in"),
            Ok(ParamValue::Number(254.0))
        );
        assert_eq!(
            parse_number_input(&def("N"), "2 * 2"),
            Ok(ParamValue::Number(4.0))
        );
        assert_eq!(
            parse_number_input(&def("N"), "2.5").unwrap_err(),
            "Ribs needs a whole number, 2.5 is not one."
        );
        assert_eq!(
            parse_number_input(&w, "abc").unwrap_err(),
            "Console width needs a number (Cannot read “abc”), for example 244 or 20 - 2.5 or 1.5 in."
        );
        assert_eq!(
            parse_number_input(&def("N"), "").unwrap_err(),
            "Ribs needs a number, for example 3 or 20 - 2.5."
        );
        // a value outside the range is no error here (E28: reported, built anyway)
        assert_eq!(parse_number_input(&w, "999"), Ok(ParamValue::Number(999.0)));
    }

    #[test]
    fn slider_and_arrow_steps() {
        let w = def("PORT_W");
        assert_eq!(slider_step(&w, 12.5, 16.0), 0.1);
        let mut free = def("W");
        free.step = None;
        // range 22: a two hundredth is 0.11, so 0.1
        assert_eq!(slider_step(&free, 238.0, 260.0), 0.1);
        assert_eq!(slider_round(&free, 0.1, 244.0400000001), 244.0);
        assert_eq!(slider_round(&def("N"), 1.0, 3.4), 3.0);
        assert_eq!(nudge(&w, 13.5, 1), 13.6);
        assert_eq!(nudge(&w, 13.5, -1), 13.4);
        assert_eq!(nudge(&def("N"), 3.0, 1), 4.0);
        free.step = None;
        assert_eq!(nudge(&free, 244.0, 1), 254.0);
    }

    #[test]
    fn user_values_stay_apart_from_the_code() {
        let d = tempfile::tempdir().unwrap();
        let defs = defs();
        // a value is checked against the parameter before anything is written
        let bad = set_params(
            d.path(),
            &defs,
            &[("N".into(), Some(ParamValue::Number(2.5)))],
        );
        assert_eq!(bad.unwrap_err(), "Ribs needs a whole number.");
        assert!(!d.path().join(PARAMS_FILE).exists());
        // outside the range is written (reported by the panel)
        set_params(
            d.path(),
            &defs,
            &[
                ("W".into(), Some(ParamValue::Number(300.0))),
                ("HOLES".into(), Some(ParamValue::Bool(false))),
            ],
        )
        .unwrap();
        assert_eq!(read_user_params(d.path()).values.len(), 2);
        // a second change in the list that fails writes none of it
        let r = set_params(
            d.path(),
            &defs,
            &[
                ("W".into(), None),
                ("STYLE".into(), Some(ParamValue::Text("zzz".into()))),
            ],
        );
        assert_eq!(r.unwrap_err(), "Style: this is not one of the options.");
        assert_eq!(read_user_params(d.path()).values.len(), 2);
        // without a definition (no build yet) only the type counts
        set_params(
            d.path(),
            &[],
            &[("ANY".into(), Some(ParamValue::Text("x".into())))],
        )
        .unwrap();
        reset_all_params(d.path(), &defs).unwrap();
        assert!(!d.path().join(PARAMS_FILE).exists());
        std::fs::write(d.path().join(PARAMS_FILE), "{ broken").unwrap();
        assert!(
            reset_all_params(d.path(), &defs)
                .unwrap_err()
                .ends_with("Nothing was changed.")
        );
    }

    #[test]
    fn user_values_that_do_not_fit_are_not_used() {
        assert!(usable(&def("N"), &ParamValue::Number(4.0)));
        assert!(!usable(&def("N"), &ParamValue::Number(4.5)));
        assert!(!usable(&def("HOLES"), &ParamValue::Number(1.0)));
        assert!(usable(&def("STYLE"), &ParamValue::Text("a".into())));
        assert!(!usable(&def("STYLE"), &ParamValue::Text("z".into())));
    }
}
