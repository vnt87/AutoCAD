//! Animations in the project (`app/src/main/animations.ts`, E58). They are built in Python (`soma anim build`); the
//! app only reads `.soma/anim/index.json` and the JSON part of the GLB files.

use crate::build::{mtime_ms, newest_source_mtime};
use crate::paths::resolve_inside;
use serde_json::{Map, Value};
use std::fs::{self, File};
use std::io::{Read, Seek, SeekFrom};
use std::path::Path;

/// The JSON chunk of a GLB file, without reading the binary data. `None` when it is not a GLB.
pub fn read_glb_json(file: &Path) -> Option<Map<String, Value>> {
    let mut f = File::open(file).ok()?;
    let mut head = [0u8; 20];
    f.read_exact(&mut head).ok()?;
    let word = |o: usize| u32::from_le_bytes([head[o], head[o + 1], head[o + 2], head[o + 3]]);
    if word(0) != 0x46546c67 || word(16) != 0x4e4f534a {
        return None;
    }
    let len = word(12) as usize;
    if len > 64 * 1024 * 1024 {
        return None;
    }
    let mut js = vec![0u8; len];
    f.seek(SeekFrom::Start(20)).ok()?;
    f.read_exact(&mut js).ok()?;
    match serde_json::from_slice::<Value>(&js).ok()? {
        Value::Object(o) => Some(o),
        _ => None,
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct AnimEntry {
    pub id: String,
    pub name: String,
    pub file: String,
    pub line: Option<f64>,
    pub duration: f64,
    pub glb: String,
    pub parts: f64,
    pub stale: bool,
}

#[derive(Debug, Clone, PartialEq)]
pub struct AnimFileError {
    pub file: String,
    pub line: Option<f64>,
    pub message: String,
}

#[derive(Debug, Clone, Default, PartialEq)]
pub struct AnimList {
    pub animations: Vec<AnimEntry>,
    pub errors: Vec<AnimFileError>,
    pub building: bool,
}

/// `Number(v) || 0` for the values the index may hold.
fn number_or_zero(v: &Value) -> f64 {
    match v {
        Value::Number(n) => n.as_f64().filter(|f| !f.is_nan()).unwrap_or(0.0),
        Value::String(s) => s.trim().parse::<f64>().unwrap_or(0.0),
        Value::Bool(true) => 1.0,
        _ => 0.0,
    }
}

/// The list from `.soma/anim/index.json`. Out of date: the model or the animation file is newer than the built file.
pub fn read_anim_list(dir: &Path, building: bool) -> AnimList {
    let idx: Value = fs::read_to_string(dir.join(".soma/anim/index.json"))
        .ok()
        .and_then(|t| serde_json::from_str(&t).ok())
        .unwrap_or(Value::Null);
    let model = newest_source_mtime(dir);
    let mut animations = Vec::new();
    for raw in idx["animations"].as_array().into_iter().flatten() {
        let (Some(id), Some(name), Some(glb_rel), Some(file)) = (
            raw["id"].as_str(),
            raw["name"].as_str(),
            raw["glb"].as_str(),
            raw["file"].as_str(),
        ) else {
            continue;
        };
        let (Ok(glb), Ok(src)) = (resolve_inside(dir, glb_rel), resolve_inside(dir, file)) else {
            continue;
        };
        if !glb_rel.starts_with(".soma/anim/") || !glb.exists() {
            continue;
        }
        let built = mtime_ms(&glb);
        animations.push(AnimEntry {
            id: id.into(),
            name: name.into(),
            file: file.into(),
            line: raw["line"].as_f64(),
            duration: number_or_zero(&raw["duration"]),
            glb: glb_rel.into(),
            parts: number_or_zero(&raw["parts"]),
            stale: model.max(mtime_ms(&src)) > built,
        });
    }
    // Errors of deleted files no longer count (the index is cleaned at the next build)
    let exists = |rel: &str| resolve_inside(dir, rel).is_ok_and(|p| p.exists());
    let errors = idx["errors"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|e| {
            let (file, message) = (e["file"].as_str()?, e["message"].as_str()?);
            exists(file).then(|| AnimFileError {
                file: file.into(),
                line: e["line"].as_f64(),
                message: message.into(),
            })
        })
        .collect();
    AnimList {
        animations,
        errors,
        building,
    }
}

/// Files in `animations/` that are not in the index (yet).
pub fn unbuilt_anim_files(dir: &Path, list: &AnimList) -> Vec<String> {
    let Ok(entries) = fs::read_dir(dir.join("animations")) else {
        return Vec::new();
    };
    let known: Vec<&str> = list
        .animations
        .iter()
        .map(|a| a.file.as_str())
        .chain(list.errors.iter().map(|e| e.file.as_str()))
        .collect();
    let mut files: Vec<String> = entries
        .flatten()
        .map(|e| e.file_name().to_string_lossy().into_owned())
        .filter(|f| f.ends_with(".py") && !f.starts_with('_'))
        .map(|f| format!("animations/{f}"))
        .filter(|f| !known.contains(&f.as_str()))
        .collect();
    files.sort();
    files
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{Duration, SystemTime};

    fn glb(json: &str) -> Vec<u8> {
        let mut padded = json.as_bytes().to_vec();
        while padded.len() % 4 != 0 {
            padded.push(b' ');
        }
        let mut b = Vec::new();
        b.extend(0x46546c67u32.to_le_bytes());
        b.extend(2u32.to_le_bytes());
        b.extend((20 + padded.len() as u32).to_le_bytes());
        b.extend((padded.len() as u32).to_le_bytes());
        b.extend(0x4e4f534au32.to_le_bytes());
        b.extend(padded);
        b
    }

    #[test]
    fn reads_the_json_part_of_a_glb_only() {
        let d = tempfile::tempdir().unwrap();
        let f = d.path().join("a.glb");
        fs::write(&f, glb(r#"{"asset":{"version":"2.0"},"extras":{"x":1}}"#)).unwrap();
        assert_eq!(read_glb_json(&f).unwrap()["asset"]["version"], "2.0");
        fs::write(d.path().join("bad.glb"), b"not a glb file at all, really").unwrap();
        assert!(read_glb_json(&d.path().join("bad.glb")).is_none());
        assert!(read_glb_json(&d.path().join("missing.glb")).is_none());
    }

    #[test]
    fn lists_built_animations_and_staleness() {
        let d = tempfile::tempdir().unwrap();
        let p = d.path();
        for (f, body) in [
            ("model.py", "m"),
            ("animations/spin.py", "a"),
            (".soma/anim/spin.glb", "g"),
            ("animations/new.py", "n"),
            ("animations/_helper.py", "h"),
        ] {
            fs::create_dir_all(p.join(f).parent().unwrap()).unwrap();
            fs::write(p.join(f), body).unwrap();
        }
        fs::write(
            p.join(".soma/anim/index.json"),
            r#"{"animations":[
              {"id":"spin","name":"Spin","file":"animations/spin.py","line":3,"duration":"2.5","glb":".soma/anim/spin.glb","parts":4},
              {"id":"x","name":"Outside","file":"animations/spin.py","glb":"../x.glb"},
              {"id":"y","name":"Missing","file":"animations/spin.py","glb":".soma/anim/none.glb"},
              {"name":"No id"}],
             "errors":[{"file":"animations/spin.py","line":9,"message":"boom"},{"file":"animations/gone.py","message":"deleted"}]}"#,
        )
        .unwrap();
        let old = SystemTime::now() - Duration::from_secs(3600);
        for f in ["model.py", "animations/spin.py"] {
            fs::OpenOptions::new()
                .write(true)
                .open(p.join(f))
                .unwrap()
                .set_modified(old - Duration::from_secs(60))
                .unwrap();
        }
        fs::OpenOptions::new()
            .write(true)
            .open(p.join(".soma/anim/spin.glb"))
            .unwrap()
            .set_modified(old)
            .unwrap();
        let list = read_anim_list(p, true);
        assert_eq!(list.animations.len(), 1);
        let a = &list.animations[0];
        assert_eq!(
            (a.id.as_str(), a.duration, a.parts, a.line, a.stale),
            ("spin", 2.5, 4.0, Some(3.0), false)
        );
        assert!(list.building);
        assert_eq!(
            list.errors.len(),
            1,
            "an error about a deleted file is dropped"
        );
        assert_eq!(unbuilt_anim_files(p, &list), ["animations/new.py"]);
        // the model changes after the animation was built
        fs::OpenOptions::new()
            .write(true)
            .open(p.join("model.py"))
            .unwrap()
            .set_modified(SystemTime::now())
            .unwrap();
        assert!(read_anim_list(p, false).animations[0].stale);
    }
}
