//! Technical drawings (`app/src/main/drawings.ts`, E76) for the "Drawings" document. They are built in Python
//! (`soma drawing build`); the app reads `.soma/drawings/index.json`. The index comes from the project, so every field
//! is checked before it goes anywhere.

use crate::build::{mtime_ms, newest_source_mtime};
use crate::paths::resolve_inside;
use serde_json::{Map, Value, json};
use std::fs;
use std::path::Path;

#[derive(Debug, Clone, Default, PartialEq)]
pub struct DrawingList {
    pub drawings: Vec<Value>,
    pub errors: Vec<Value>,
    pub building: bool,
    /// Drawing files the index knows nothing about (not built yet, or no index).
    pub unbuilt: Vec<String>,
}

fn num(v: &Value) -> Option<f64> {
    v.as_f64().filter(|f| f.is_finite())
}

/// A string cut to `max` characters (JS `slice` counts UTF-16 units; characters are the same for ordinary text).
fn str_max(v: &Value, max: usize) -> Option<String> {
    v.as_str().map(|s| s.chars().take(max).collect())
}

/// A list of numbers of fixed length (points, directions, rectangles), else `None`.
fn vec_n(v: &Value, n: usize) -> Option<Vec<f64>> {
    let a = v.as_array().filter(|a| a.len() == n)?;
    a.iter().map(num).collect()
}

fn line(v: &Value) -> Value {
    match v.as_f64() {
        Some(n) if n.fract() == 0.0 && n > 0.0 => json!(n as i64),
        _ => Value::Null,
    }
}

fn opt<T: Into<Value>>(v: Option<T>) -> Value {
    v.map_or(Value::Null, Into::into)
}

fn view(raw: &Value) -> Option<Value> {
    let name = str_max(&raw["name"], 200).filter(|s| !s.is_empty())?;
    let (bbox, direction) = (vec_n(&raw["bbox"], 4)?, vec_n(&raw["direction"], 3)?);
    let mut out = Map::new();
    out.insert("name".into(), json!(name));
    out.insert(
        "kind".into(),
        json!(str_max(&raw["kind"], 40).unwrap_or_else(|| "view".into())),
    );
    out.insert(
        "scale".into(),
        json!(str_max(&raw["scale"], 40).unwrap_or_default()),
    );
    out.insert("line".into(), line(&raw["line"]));
    out.insert("file".into(), opt(str_max(&raw["file"], 400)));
    out.insert("direction".into(), json!(direction));
    out.insert("bbox".into(), json!(bbox));
    if let Some(parts) = raw["parts"].as_array() {
        let p: Vec<&str> = parts.iter().filter_map(Value::as_str).take(500).collect();
        out.insert("parts".into(), json!(p));
    }
    for k in ["right", "up", "center"] {
        if let Some(v) = vec_n(&raw[k], 3) {
            out.insert(k.into(), json!(v));
        }
    }
    if let Some(s) = num(&raw["size"]) {
        out.insert("size".into(), json!(s));
    }
    let s = &raw["section"];
    if s.is_object() {
        let mut sec = Map::new();
        sec.insert(
            "kind".into(),
            json!(str_max(&s["kind"], 40).unwrap_or_default()),
        );
        for k in ["point", "normal"] {
            if let Some(v) = vec_n(&s[k], 3) {
                sec.insert(k.into(), json!(v));
            }
        }
        out.insert("section".into(), Value::Object(sec));
    }
    let d = &raw["detail"];
    if d.is_object() {
        if let (Some(c), Some(r)) = (
            vec_n(&d["center"], 3),
            num(&d["radius"]).filter(|r| *r != 0.0),
        ) {
            out.insert("detail".into(), json!({"center": c, "radius": r, "parent": str_max(&d["parent"], 200).unwrap_or_default()}));
        }
    }
    Some(Value::Object(out))
}

/// `value.replace(/^"(.*)"$/s, '$1')`: soma quotes the label for the agent ("4x Ø8"), the sheet shows none.
fn unquote(s: String) -> String {
    match s.strip_prefix('"').and_then(|r| r.strip_suffix('"')) {
        Some(inner) if s.len() >= 2 => inner.to_string(),
        _ => s,
    }
}

fn dim(raw: &Value) -> Option<Value> {
    let value = num(&raw["value"])?;
    let view_name = str_max(&raw["view"], 200).filter(|s| !s.is_empty())?;
    let points: Vec<Vec<f64>> = raw["points"]
        .as_array()
        .map(|a| a.iter().filter_map(|p| vec_n(p, 3)).collect())
        .unwrap_or_default();
    let label = str_max(&raw["label"], 200)
        .or_else(|| str_max(&raw["text"], 200))
        .unwrap_or_else(|| crate::js_number::to_string(value));
    Some(json!({
        "kind": str_max(&raw["kind"], 40).unwrap_or_else(|| "linear".into()),
        "value": value,
        "label": unquote(label),
        "view": view_name,
        "line": line(&raw["line"]),
        "file": opt(str_max(&raw["file"], 400)),
        "points": if points.is_empty() { Value::Null } else { json!(points) },
        "radius": opt(num(&raw["radius"])),
        "box": opt(vec_n(&raw["box"], 4)),
        "textBox": opt(vec_n(&raw["text_box"], 4)),
    }))
}

fn warning(raw: &Value) -> Option<Value> {
    let message = str_max(&raw["message"], 2000).filter(|s| !s.is_empty())?;
    Some(
        json!({"message": message, "file": opt(str_max(&raw["file"], 400)), "line": line(&raw["line"]), "box": opt(vec_n(&raw["box"], 4))}),
    )
}

/// `output/drawings/<name>.<ext>`: only files soma itself writes.
fn drawing_output(p: &str, ext: &str) -> bool {
    let Some(name) = p.strip_prefix("output/drawings/") else {
        return false;
    };
    name.len() > ext.len() + 1
        && !name.contains('/')
        && name[name.len() - ext.len() - 1..].eq_ignore_ascii_case(&format!(".{ext}"))
}

/// `drawings/*.py` like `drawing_files` in soma: files starting with `_` are helpers, not drawings.
fn drawing_files(dir: &Path) -> Vec<String> {
    let Ok(entries) = fs::read_dir(dir.join("drawings")) else {
        return Vec::new();
    };
    let mut v: Vec<String> = entries
        .flatten()
        .filter(|e| e.file_type().is_ok_and(|t| t.is_file()))
        .map(|e| e.file_name().to_string_lossy().into_owned())
        .filter(|n| n.to_ascii_lowercase().ends_with(".py") && !n.starts_with('_'))
        .map(|n| format!("drawings/{n}"))
        .collect();
    v.sort();
    v
}

/// A drawing file (`drawings/x.py`)? Only these are built one by one.
pub fn is_drawing_file(rel: &str) -> bool {
    let r = rel.replace('\\', "/");
    r.strip_prefix("drawings/").is_some_and(|n| {
        !n.contains('/') && n.len() > 3 && n[n.len() - 3..].eq_ignore_ascii_case(".py")
    })
}

/// The list from `.soma/drawings/index.json`. Out of date: the model or the drawing file is newer than the PDF.
pub fn read_drawing_list(dir: &Path, building: bool) -> DrawingList {
    let idx: Value = fs::read_to_string(dir.join(".soma/drawings/index.json"))
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or(Value::Null);
    let model = newest_source_mtime(dir);
    let mut drawings = Vec::new();
    for e in idx["drawings"].as_array().into_iter().flatten() {
        let (Some(id), Some(name), Some(pdf), Some(width), Some(height)) = (
            str_max(&e["id"], 200).filter(|s| !s.is_empty()),
            str_max(&e["name"], 200).filter(|s| !s.is_empty()),
            str_max(&e["pdf"], 400).filter(|s| !s.is_empty()),
            num(&e["width"]).filter(|w| *w > 0.0),
            num(&e["height"]).filter(|h| *h > 0.0),
        ) else {
            continue;
        };
        if !drawing_output(&pdf, "pdf") {
            continue;
        }
        let Ok(pdf_abs) = resolve_inside(dir, &pdf) else {
            continue;
        };
        let file = str_max(&e["file"], 400);
        let src = file.as_ref().and_then(|f| resolve_inside(dir, f).ok());
        let built = mtime_ms(&pdf_abs);
        if built == 0.0 {
            continue;
        }
        let dxf = str_max(&e["dxf"], 400).filter(|d| drawing_output(d, "dxf"));
        let list = |k: &str, f: fn(&Value) -> Option<Value>| -> Vec<Value> {
            e[k].as_array()
                .into_iter()
                .flatten()
                .filter_map(f)
                .collect()
        };
        drawings.push(json!({
            "id": id, "name": name,
            "file": if src.is_some() { opt(file.clone()) } else { Value::Null },
            "line": line(&e["line"]),
            "size": str_max(&e["size"], 40).unwrap_or_default(),
            "width": width, "height": height,
            "scale": str_max(&e["scale"], 40).unwrap_or_default(),
            "units": if e["units"] == "in" { "in" } else { "mm" },
            "pdf": pdf, "dxf": opt(dxf),
            "pageBox": vec_n(&e["page_box"], 4).unwrap_or_else(|| vec![0.0, 0.0, width, height]),
            "views": list("views", view), "dims": list("dims", dim), "warnings": list("warnings", warning),
            "built": built,
            "stale": model.max(src.as_ref().map_or(0.0, |s| mtime_ms(s))) > built,
            "linked": idx["version"].as_f64().is_some_and(|v| v >= 2.0),
        }));
    }
    // Errors of deleted files no longer count (the index is cleaned at the next build)
    let exists = |rel: &str| resolve_inside(dir, rel).is_ok_and(|p| p.exists());
    let errors: Vec<Value> = idx["errors"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|x| {
            let (file, message) = (x["file"].as_str()?, x["message"].as_str()?);
            exists(file).then(|| json!({"file": file, "line": line(&x["line"]), "message": message.chars().take(4000).collect::<String>()}))
        })
        .collect();
    // Drawing files the index knows nothing about: not built yet, or no index (an older .soma file, a cloned folder).
    // A file that ran without a sheet is an error in soma, so sheets and errors cover every file that ran.
    let known: Vec<String> = drawings
        .iter()
        .filter_map(|d| d["file"].as_str())
        .chain(errors.iter().filter_map(|e| e["file"].as_str()))
        .map(str::to_lowercase)
        .collect();
    let unbuilt = drawing_files(dir)
        .into_iter()
        .filter(|f| !known.contains(&f.to_lowercase()))
        .collect();
    DrawingList {
        drawings,
        errors,
        building,
        unbuilt,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{Duration, SystemTime};

    #[test]
    fn files_and_outputs() {
        assert!(
            is_drawing_file("drawings\\a.PY")
                && !is_drawing_file("drawings/a/b.py")
                && !is_drawing_file("a.py")
        );
        assert!(
            drawing_output("output/drawings/x.pdf", "pdf")
                && !drawing_output("output/drawings/a/x.pdf", "pdf")
        );
        assert!(
            !drawing_output("../x.pdf", "pdf") && !drawing_output("output/drawings/.pdf", "pdf")
        );
        assert_eq!(unquote("\"4x Ø8\"".into()), "4x Ø8");
        assert_eq!(unquote("\"".into()), "\"");
        assert_eq!(unquote("plain".into()), "plain");
    }

    #[test]
    fn reads_the_index_and_checks_every_field() {
        let d = tempfile::tempdir().unwrap();
        let p = d.path();
        for f in [
            "model.py",
            "drawings/plate.py",
            "drawings/new.py",
            "drawings/_helper.py",
            "output/drawings/plate.pdf",
        ] {
            fs::create_dir_all(p.join(f).parent().unwrap()).unwrap();
            fs::write(p.join(f), "x").unwrap();
        }
        fs::create_dir_all(p.join(".soma/drawings")).unwrap();
        fs::write(
            p.join(".soma/drawings/index.json"),
            r#"{"version":2,"drawings":[
              {"id":"plate","name":"Plate","file":"drawings/plate.py","line":4,"size":"A4","width":297,"height":210,"scale":"1:1","units":"in",
               "pdf":"output/drawings/plate.pdf","dxf":"elsewhere/x.dxf",
               "views":[{"name":"front","bbox":[0,0,10,10],"direction":[0,-1,0],"parts":["a",2,"b"],"section":{"kind":"cut","point":[0,0,0]}},{"name":"bad"}],
               "dims":[{"value":12.5,"view":"front","label":"\"2x Ø5\""},{"value":"x","view":"front"}],
               "warnings":[{"message":"tight"},{"message":""}]},
              {"id":"evil","name":"Evil","pdf":"../x.pdf","width":1,"height":1},
              {"id":"nopdf","name":"No PDF on disk","pdf":"output/drawings/none.pdf","width":1,"height":1},
              {"id":"zero","name":"Zero","pdf":"output/drawings/plate.pdf","width":0,"height":1}],
             "errors":[{"file":"drawings/new.py","line":2,"message":"no sheet"},{"file":"drawings/gone.py","message":"x"}]}"#,
        )
        .unwrap();
        let old = SystemTime::now() - Duration::from_secs(3600);
        for f in ["model.py", "drawings/plate.py", "output/drawings/plate.pdf"] {
            fs::OpenOptions::new()
                .write(true)
                .open(p.join(f))
                .unwrap()
                .set_modified(old)
                .unwrap();
        }
        let l = read_drawing_list(p, false);
        assert_eq!(l.drawings.len(), 1);
        let d = &l.drawings[0];
        assert_eq!(
            (
                d["units"].as_str(),
                d["dxf"].is_null(),
                d["linked"].as_bool(),
                d["stale"].as_bool()
            ),
            (Some("in"), true, Some(true), Some(false))
        );
        assert_eq!(d["pageBox"], json!([0.0, 0.0, 297.0, 210.0]));
        assert_eq!(d["views"].as_array().unwrap().len(), 1);
        assert_eq!(d["views"][0]["parts"], json!(["a", "b"]));
        assert_eq!(d["views"][0]["section"]["kind"], "cut");
        assert_eq!(d["dims"].as_array().unwrap().len(), 1);
        assert_eq!(d["dims"][0]["label"], "2x Ø5");
        assert_eq!(d["warnings"].as_array().unwrap().len(), 1);
        assert_eq!(l.errors.len(), 1);
        assert!(
            l.unbuilt.is_empty(),
            "plate has a sheet, new.py an error, _helper is not a drawing: {:?}",
            l.unbuilt
        );
        // the drawing file changes after the PDF was built
        fs::OpenOptions::new()
            .write(true)
            .open(p.join("drawings/plate.py"))
            .unwrap()
            .set_modified(SystemTime::now())
            .unwrap();
        assert_eq!(read_drawing_list(p, false).drawings[0]["stale"], true);
        // no index: every drawing file is unbuilt
        fs::remove_file(p.join(".soma/drawings/index.json")).unwrap();
        assert_eq!(
            read_drawing_list(p, false).unbuilt,
            ["drawings/new.py", "drawings/plate.py"]
        );
    }
}
