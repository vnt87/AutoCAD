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
}
