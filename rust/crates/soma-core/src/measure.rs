//! Exact measuring (`app/src/main/measure.ts`, E24): a long-lived Python service per model, `python -m soma serve`, JSON
//! lines over stdin and stdout. It starts with the measuring mode (loading cadquery takes seconds) and stays open. If it
//! crashes the request that was running fails and the next one starts it again. Errors are results, not exceptions: the
//! UI shows them.

use serde_json::{Value, json};
use std::collections::HashMap;
use std::io::{BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::mpsc::{Sender, channel};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

pub const START_TIMEOUT: Duration = Duration::from_secs(60);
pub const REQUEST_TIMEOUT: Duration = Duration::from_secs(30);
/// Large assemblies: reading the BREP can take minutes.
pub const PREPARE_TIMEOUT: Duration = Duration::from_secs(600);

#[derive(Debug, Clone, PartialEq)]
pub struct Measured {
    pub ok: bool,
    pub result: Option<Value>,
    pub error: Option<String>,
    pub stale: bool,
    pub rebuilt: bool,
}

impl Measured {
    fn fail(e: impl Into<String>) -> Self {
        Self {
            ok: false,
            result: None,
            error: Some(e.into()),
            stale: false,
            rebuilt: false,
        }
    }
}

type Pending = Arc<Mutex<HashMap<u64, Sender<Measured>>>>;

struct Running {
    child: Child,
    stdin: ChildStdin,
}

pub struct MeasureService {
    python: PathBuf,
    cwd: PathBuf,
    running: Mutex<Option<Running>>,
    pending: Pending,
    seq: Mutex<u64>,
}

impl MeasureService {
    pub fn new(python: impl Into<PathBuf>, cwd: impl Into<PathBuf>) -> Self {
        Self {
            python: python.into(),
            cwd: cwd.into(),
            running: Mutex::new(None),
            pending: Arc::new(Mutex::new(HashMap::new())),
            seq: Mutex::new(0),
        }
    }

    /// Starts the service if it is not running and waits for its `{"ready": true}` line.
    pub fn warm(&self) -> Result<(), String> {
        let mut running = self
            .running
            .lock()
            .map_err(|_| "The measuring service is busy.".to_string())?;
        if let Some(r) = running.as_mut() {
            if r.child.try_wait().ok().flatten().is_none() {
                return Ok(());
            }
            *running = None; // it ended: start again
        }
        let mut cmd = Command::new(&self.python);
        cmd.args(["-m", "soma", "serve"])
            .current_dir(&self.cwd)
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::piped());
        for (k, v) in crate::paths::python_env() {
            cmd.env(k, v);
        }
        cmd.env("PYTHONUNBUFFERED", "1");
        let mut child = cmd
            .spawn()
            .map_err(|e| format!("Could not start the measuring service: {e}"))?;
        let stdin = child
            .stdin
            .take()
            .ok_or("Could not start the measuring service: no stdin.")?;
        let stdout = child
            .stdout
            .take()
            .ok_or("Could not start the measuring service: no stdout.")?;
        let stderr = child
            .stderr
            .take()
            .ok_or("Could not start the measuring service: no stderr.")?;
        let (ready_tx, ready_rx) = channel::<()>();
        let pending = self.pending.clone();
        thread::spawn(move || {
            let mut ready = Some(ready_tx);
            for line in BufReader::new(stdout).lines().map_while(Result::ok) {
                // foreign output (warnings of libraries) is skipped
                let Ok(msg) = serde_json::from_str::<Value>(line.trim()) else {
                    continue;
                };
                if msg["ready"] == true {
                    if let Some(tx) = ready.take() {
                        let _ = tx.send(());
                    }
                    continue;
                }
                let Some(id) = msg["id"].as_u64() else {
                    continue;
                };
                if let Some(tx) = pending.lock().ok().and_then(|mut p| p.remove(&id)) {
                    let _ = tx.send(Measured {
                        ok: msg["ok"].as_bool().unwrap_or(false),
                        result: msg.get("result").filter(|r| !r.is_null()).cloned(),
                        error: msg["error"].as_str().map(String::from),
                        stale: msg["stale"] == true,
                        rebuilt: msg["rebuilt"] == true,
                    });
                }
            }
            // the service ended: whoever waits gets an answer
            if let Ok(mut p) = pending.lock() {
                for (_, tx) in p.drain() {
                    let _ = tx.send(Measured::fail(
                        "The measuring service ended. The next measurement starts it again.",
                    ));
                }
            }
        });
        let tail = Arc::new(Mutex::new(String::new()));
        let t = tail.clone();
        thread::spawn(move || {
            for line in BufReader::new(stderr).lines().map_while(Result::ok) {
                if let Ok(mut s) = t.lock() {
                    s.push_str(&line);
                    s.push('\n');
                    let cut = s.len().saturating_sub(2000);
                    if cut > 0 {
                        let at = (cut..s.len())
                            .find(|i| s.is_char_boundary(*i))
                            .unwrap_or(s.len());
                        s.drain(..at);
                    }
                }
            }
        });
        if ready_rx.recv_timeout(START_TIMEOUT).is_err() {
            let _ = child.kill();
            let _ = child.wait();
            let why = tail
                .lock()
                .map(|s| s.trim().lines().last().unwrap_or("").to_string())
                .unwrap_or_default();
            return Err(format!(
                "Could not start the measuring service: it did not become ready. {why}"
            )
            .trim()
            .to_string());
        }
        *running = Some(Running { child, stdin });
        Ok(())
    }

    fn send(&self, payload: Value, timeout: Duration) -> Measured {
        if let Err(e) = self.warm() {
            return Measured::fail(e);
        }
        let id = {
            let mut s = self.seq.lock().unwrap_or_else(|e| e.into_inner());
            *s += 1;
            *s
        };
        let (tx, rx) = channel();
        if let Ok(mut p) = self.pending.lock() {
            p.insert(id, tx);
        }
        let mut payload = payload;
        payload["id"] = json!(id);
        let written = self.running.lock().ok().and_then(|mut r| {
            r.as_mut()
                .map(|r| writeln!(r.stdin, "{payload}").and_then(|()| r.stdin.flush()))
        });
        if !matches!(written, Some(Ok(()))) {
            self.pending.lock().ok().map(|mut p| p.remove(&id));
            return Measured::fail("The measuring service is not running.");
        }
        match rx.recv_timeout(timeout) {
            Ok(m) => m,
            Err(_) => {
                self.pending.lock().ok().map(|mut p| p.remove(&id));
                Measured::fail("The measuring service does not answer (time limit).")
            }
        }
    }

    /// Measures: `req` is `{build, a: {part, kind, id, point, check?}, b?}`; `folder` is the model's `.soma` folder.
    pub fn request(&self, folder: &Path, req: &Value) -> Measured {
        let mut payload = req.clone();
        payload["folder"] = json!(folder.to_string_lossy());
        self.send(payload, REQUEST_TIMEOUT)
    }

    /// Loads a build ahead so the first click does not wait for it.
    pub fn prepare(&self, folder: &Path, build: &str) -> Measured {
        self.send(
            json!({"prepare": true, "build": build, "folder": folder.to_string_lossy()}),
            PREPARE_TIMEOUT,
        )
    }

    pub fn stop(&self) {
        if let Ok(mut r) = self.running.lock() {
            if let Some(mut run) = r.take() {
                let _ = run.child.kill();
                let _ = run.child.wait();
            }
        }
    }
}

impl Drop for MeasureService {
    fn drop(&mut self) {
        self.stop();
    }
}

// ---- What is measured: the source, the request, the services ---------------------------------------------------------

/// Id of the build in `<soma folder>/model.map.json`: 32 hex digits, none without a valid one.
pub fn read_build_id(soma_dir: &Path) -> Option<String> {
    let map: Value =
        serde_json::from_str(&std::fs::read_to_string(soma_dir.join("model.map.json")).ok()?)
            .ok()?;
    let id = map["build"].as_str()?;
    (id.len() == 32
        && id
            .bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b)))
    .then(|| id.to_string())
}

/// The folder of the state that is measured. The viewer only names the source, the app decides the folder (the viewer
/// is never trusted with a path): the live model (`"live"`), a preview of an older version (`{preview: <hash>}`), or a
/// STEP or mesh file of the project (`{file, key}`, which has to be inside the project and already in the cache).
/// Unknown source: `None`.
pub fn measure_folder(project: &Path, previews: &Path, source: &Value) -> Option<PathBuf> {
    if source == "live" {
        return Some(project.join(".soma"));
    }
    if let Some(hash) = source["preview"].as_str() {
        return crate::previews::valid_hash(hash).then(|| previews.join(hash));
    }
    let (file, key) = (source["file"].as_str()?, source["key"].as_str()?);
    let key_ok = key.len() == 40
        && key
            .bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b));
    if !key_ok
        || !crate::previews::is_viewable_file(file)
        || crate::paths::resolve_inside(project, file).is_err()
    {
        return None;
    }
    let dir = previews.join("files").join(key);
    dir.is_dir().then_some(dir)
}

/// One entity of a request in the shape the service expects, or `None` (`MeasureEntity` in projects.ts).
fn clean_entity(v: &Value) -> Option<Value> {
    let part = v["part"].as_str()?;
    let kind = v["kind"]
        .as_str()
        .filter(|k| matches!(*k, "face" | "edge" | "vertex"))?;
    let id = v["id"].as_i64().or_else(|| {
        v["id"]
            .as_f64()
            .filter(|f| f.fract() == 0.0)
            .map(|f| f as i64)
    })?;
    let mut out = json!({"part": part, "kind": kind, "id": id, "point": null});
    if let Some(p) = v["point"]
        .as_array()
        .filter(|a| a.len() == 3 && a.iter().all(|x| x.as_f64().is_some()))
    {
        out["point"] = Value::Array(p.clone());
    }
    if let Some(c) = v["check"].as_f64() {
        out["check"] = json!(c);
    }
    Some(out)
}

/// The request the viewer sent, reduced to `{build, a, b?}` or an error sentence.
pub fn clean_request(req: &Value) -> Result<Value, String> {
    let invalid = || "Invalid measurement request.".to_string();
    let build = req["build"].as_str().ok_or_else(invalid)?;
    let a = clean_entity(&req["a"]).ok_or_else(invalid)?;
    let mut out = json!({"build": build, "a": a});
    if !req["b"].is_null() {
        out["b"] = clean_entity(&req["b"]).ok_or_else(invalid)?;
    }
    Ok(out)
}

/// The answer in the shape the viewer's measure tool reads (`MeasureResponse`).
pub fn response_json(m: &Measured) -> Value {
    json!({"ok": m.ok, "result": m.result, "error": m.error, "stale": m.stale, "rebuilt": m.rebuilt})
}

/// One measuring service per open model (it holds the model's geometry in memory); opening another model stops the
/// others, as the Electron app does when a session ends.
#[derive(Default)]
pub struct MeasureHub {
    services: Mutex<HashMap<PathBuf, Arc<MeasureService>>>,
}

impl MeasureHub {
    pub fn service(&self, project: &Path, python: &Path) -> Arc<MeasureService> {
        let mut map = self.services.lock().unwrap_or_else(|e| e.into_inner());
        map.retain(|dir, svc| {
            let keep = dir == project;
            if !keep {
                svc.stop();
            }
            keep
        });
        map.entry(project.to_path_buf())
            .or_insert_with(|| Arc::new(MeasureService::new(python, project)))
            .clone()
    }
}

/// The app's hub.
pub fn hub() -> &'static MeasureHub {
    static HUB: std::sync::OnceLock<MeasureHub> = std::sync::OnceLock::new();
    HUB.get_or_init(MeasureHub::default)
}

/// A part of `model.map.json`: what the viewer shows when it is picked.
#[derive(Debug, Clone, PartialEq)]
pub struct PartFacts {
    pub id: String,
    pub name: String,
    /// `[min, max]` corners in mm.
    pub bbox: Option<([f64; 3], [f64; 3])>,
    pub volume: Option<f64>,
    pub file: Option<String>,
    pub line: Option<i64>,
}

/// The parts of `.soma/model.map.json` (empty if missing or unreadable).
pub fn read_parts(soma_dir: &Path) -> Vec<PartFacts> {
    let Some(map) = std::fs::read_to_string(soma_dir.join("model.map.json"))
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
    else {
        return Vec::new();
    };
    let corner = |v: &Value| -> Option<[f64; 3]> {
        let a = v.as_array()?;
        Some([
            a.first()?.as_f64()?,
            a.get(1)?.as_f64()?,
            a.get(2)?.as_f64()?,
        ])
    };
    map["parts"]
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|p| {
            Some(PartFacts {
                id: p["id"].as_str()?.to_string(),
                name: p["name"].as_str().unwrap_or("").to_string(),
                bbox: corner(&p["bbox"][0]).zip(corner(&p["bbox"][1])),
                volume: p["volume"].as_f64(),
                file: p["file"].as_str().map(String::from),
                line: p["line"].as_i64(),
            })
        })
        .collect()
}

/// The part a node name of the GLB belongs to. The GLB names a part like its id without the colon plus a suffix
/// (`0Body_1` for `0:Body`).
pub fn part_for_node<'a>(parts: &'a [PartFacts], node: &str) -> Option<&'a PartFacts> {
    parts.iter().find(|p| {
        node == p.id.replace(':', "") || node.starts_with(&format!("{}_", p.id.replace(':', "")))
    })
}

impl PartFacts {
    /// A line for the status: name, size, volume, where it is in the code.
    pub fn describe(&self) -> String {
        let mut out = self.name.clone();
        if let Some((a, b)) = self.bbox {
            out.push_str(&format!(
                ": {:.1} x {:.1} x {:.1} mm",
                b[0] - a[0],
                b[1] - a[1],
                b[2] - a[2]
            ));
        }
        if let Some(v) = self.volume {
            out.push_str(&format!(", {v:.1} mm\u{b3}"));
        }
        if let (Some(f), Some(l)) = (&self.file, self.line) {
            out.push_str(&format!(" ({f}:{l})"));
        }
        out
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    /// A fake `python -m soma serve`: prints noise and ready, answers requests.
    fn fake(dir: &Path, body: &str) -> PathBuf {
        let p = dir.join("fakepy");
        std::fs::write(
            &p,
            format!("#!/usr/bin/env python3\nimport sys, json\n{body}\n"),
        )
        .unwrap();
        std::fs::set_permissions(&p, std::fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    const SERVE: &str = r#"
print("library warning, not JSON", flush=True)
print(json.dumps({"ready": True}), flush=True)
for line in sys.stdin:
    r = json.loads(line)
    if r.get("prepare"):
        out = {"id": r["id"], "ok": True, "result": {"build": r["build"], "parts": 2}}
    elif r.get("build") == "old":
        out = {"id": r["id"], "ok": False, "error": "The model has been rebuilt in the meantime. Please click again.", "rebuilt": True}
    elif r["a"]["part"] == "die":
        sys.exit(1)
    else:
        out = {"id": r["id"], "ok": True, "result": {"echo": r["a"], "folder": r["folder"]}}
    print(json.dumps(out), flush=True)
"#;

    #[test]
    fn answers_requests_and_reports_errors_as_results() {
        let d = tempfile::tempdir().unwrap();
        let svc = MeasureService::new(fake(d.path(), SERVE), d.path());
        assert!(svc.prepare(d.path(), "abc").ok);
        let r = svc.request(
            d.path(),
            &json!({"build": "abc", "a": {"part": "Body", "kind": "face", "id": 3, "point": null}}),
        );
        assert_eq!(
            (r.ok, r.result.as_ref().map(|v| v["echo"]["id"].clone())),
            (true, Some(json!(3)))
        );
        let old = svc.request(d.path(), &json!({"build": "old", "a": {"part": "Body"}}));
        assert!(!old.ok && old.rebuilt && old.error.unwrap().contains("rebuilt in the meantime"));
        svc.stop();
    }

    #[test]
    fn a_crash_fails_the_request_and_the_next_one_starts_again() {
        let d = tempfile::tempdir().unwrap();
        let svc = MeasureService::new(fake(d.path(), SERVE), d.path());
        let r = svc.request(d.path(), &json!({"build": "x", "a": {"part": "die"}}));
        assert!(!r.ok && r.error.unwrap().contains("ended"));
        std::thread::sleep(Duration::from_millis(200));
        assert!(
            svc.request(d.path(), &json!({"build": "x", "a": {"part": "ok"}}))
                .ok,
            "the next measurement starts it again"
        );
    }

    #[test]
    fn a_service_that_cannot_start_says_why() {
        let d = tempfile::tempdir().unwrap();
        let svc = MeasureService::new(d.path().join("missing"), d.path());
        assert!(
            svc.warm()
                .unwrap_err()
                .starts_with("Could not start the measuring service")
        );
        let r = svc.request(d.path(), &json!({"a": {}}));
        assert!(!r.ok && r.error.is_some());
    }

    #[test]
    fn parts_of_the_map_and_their_nodes_in_the_glb() {
        let d = tempfile::tempdir().unwrap();
        std::fs::write(
            d.path().join("model.map.json"),
            r#"{"parts":[{"id":"0:Body","name":"Body","file":"model.py","line":32,"bbox":[[-30,-20,0],[30,20,25]],"volume":13367.611},{"id":"1:Lid","name":"Lid","bbox":[[0,0,25],[60,40,27]]},{"name":"no id"}]}"#,
        )
        .unwrap();
        let parts = read_parts(d.path());
        assert_eq!(parts.len(), 2);
        assert_eq!(part_for_node(&parts, "0Body_1").unwrap().name, "Body");
        assert_eq!(part_for_node(&parts, "1Lid").unwrap().name, "Lid");
        assert!(part_for_node(&parts, "2Other_1").is_none());
        assert_eq!(
            parts[0].describe(),
            "Body: 60.0 x 40.0 x 25.0 mm, 13367.6 mm\u{b3} (model.py:32)"
        );
        assert_eq!(parts[1].describe(), "Lid: 60.0 x 40.0 x 2.0 mm");
        assert!(read_parts(&d.path().join("nothing")).is_empty());
    }

    /// Against the real `soma` (`SOMA_PYTHON=/path/to/python cargo test -p soma-core real_soma -- --ignored`): builds the
    /// template, loads it into the measuring service and measures a face and the distance between two.
    #[test]
    #[ignore = "needs the Python environment with soma"]
    fn real_soma_measures_a_built_model() {
        let python = PathBuf::from(std::env::var("SOMA_PYTHON").expect("SOMA_PYTHON"));
        let d = tempfile::tempdir().unwrap();
        let template =
            PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../../app/resources/template");
        fn copy(src: &Path, dst: &Path) {
            std::fs::create_dir_all(dst).unwrap();
            for e in std::fs::read_dir(src).unwrap().flatten() {
                let to = dst.join(e.file_name());
                if e.file_type().unwrap().is_dir() {
                    copy(&e.path(), &to)
                } else {
                    std::fs::copy(e.path(), to).unwrap();
                }
            }
        }
        copy(&template, d.path());
        let b = crate::build::run_soma(
            &python,
            &["build", "--project", &d.path().to_string_lossy()],
            d.path(),
            Duration::from_secs(120),
        );
        assert!(b.ok, "{}", b.err);
        let soma = d.path().join(".soma");
        let build = read_build_id(&soma);
        let svc = MeasureService::new(&python, d.path());
        let prepared = svc.prepare(&soma, &build);
        assert!(prepared.ok, "{:?}", prepared.error);
        let face = |id: u64| json!({"part": "0:Body", "kind": "face", "id": id, "point": null});
        let one = svc.request(&soma, &json!({"build": build, "a": face(0)}));
        assert!(one.ok, "{:?}", one.error);
        let a = one.result.unwrap()["a"].clone();
        assert_eq!(a["kind"], "face");
        assert!(a["area"].as_f64().unwrap() > 0.0, "{a}");
        let two = svc.request(&soma, &json!({"build": build, "a": face(0), "b": face(1)}));
        assert!(two.ok, "{:?}", two.error);
        assert!(
            two.result.unwrap()["pair"]["min"]["value"]
                .as_f64()
                .is_some()
        );
    }

    fn read_build_id(soma: &Path) -> String {
        let m: Value =
            serde_json::from_str(&std::fs::read_to_string(soma.join("model.map.json")).unwrap())
                .unwrap();
        m["build"].as_str().unwrap().to_string()
    }
}

#[cfg(test)]
mod source_tests {
    use super::*;

    #[test]
    fn the_viewer_names_a_source_and_the_app_picks_the_folder() {
        let d = tempfile::tempdir().unwrap();
        let (proj, prev) = (d.path().join("proj"), d.path().join("prev"));
        std::fs::create_dir_all(&proj).unwrap();
        assert_eq!(
            measure_folder(&proj, &prev, &json!("live")),
            Some(proj.join(".soma"))
        );
        assert_eq!(
            measure_folder(&proj, &prev, &json!({"preview": "abcdef0"})),
            Some(prev.join("abcdef0"))
        );
        assert_eq!(
            measure_folder(&proj, &prev, &json!({"preview": "../../etc"})),
            None
        );
        assert_eq!(measure_folder(&proj, &prev, &json!("elsewhere")), None);
        // a file view needs a cached state
        let key = "a".repeat(40);
        let src = json!({"file": "parts/a.step", "key": key});
        assert_eq!(measure_folder(&proj, &prev, &src), None);
        std::fs::create_dir_all(prev.join("files").join(&key)).unwrap();
        assert_eq!(
            measure_folder(&proj, &prev, &src),
            Some(prev.join("files").join(&key))
        );
        // a file outside the project, a wrong kind of file, a bad key
        assert_eq!(
            measure_folder(&proj, &prev, &json!({"file": "../x.step", "key": key})),
            None
        );
        assert_eq!(
            measure_folder(&proj, &prev, &json!({"file": "model.py", "key": key})),
            None
        );
        assert_eq!(
            measure_folder(&proj, &prev, &json!({"file": "a.step", "key": "zz"})),
            None
        );
    }

    #[test]
    fn requests_are_cleaned_before_they_reach_python() {
        let ok = clean_request(&json!({
            "build": "b", "evil": 1,
            "a": {"part": "0:Body", "kind": "face", "id": 4, "point": [1.0, 2.0, 3.0], "check": 12.5, "extra": true},
            "b": {"part": "0:Body", "kind": "edge", "id": 2.0, "point": [1.0, 2.0]},
        }))
        .unwrap();
        assert_eq!(
            ok["a"],
            json!({"part": "0:Body", "kind": "face", "id": 4, "point": [1.0, 2.0, 3.0], "check": 12.5})
        );
        assert_eq!(
            ok["b"]["point"],
            Value::Null,
            "a point that is not three numbers is dropped"
        );
        assert!(ok.get("evil").is_none());
        for bad in [
            json!({"a": {"part": "p", "kind": "face", "id": 1}}),
            json!({"build": "b", "a": {"part": "p", "kind": "solid", "id": 1}}),
            json!({"build": "b", "a": {"part": "p", "kind": "face", "id": 1.5}}),
            json!({"build": "b", "a": {"part": "p", "kind": "face", "id": 1}, "b": {"kind": "face"}}),
        ] {
            assert_eq!(
                clean_request(&bad).unwrap_err(),
                "Invalid measurement request."
            );
        }
    }

    #[test]
    fn the_build_id_comes_from_the_map() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(read_build_id(d.path()), None);
        std::fs::write(d.path().join("model.map.json"), r#"{"build":"nothex"}"#).unwrap();
        assert_eq!(read_build_id(d.path()), None);
        let id = "0123456789abcdef0123456789abcdef";
        std::fs::write(
            d.path().join("model.map.json"),
            format!(r#"{{"build":"{id}"}}"#),
        )
        .unwrap();
        assert_eq!(read_build_id(d.path()).as_deref(), Some(id));
    }

    #[test]
    fn the_hub_keeps_one_service_per_model() {
        let hub = MeasureHub::default();
        let a1 = hub.service(Path::new("/a"), Path::new("python3"));
        let a2 = hub.service(Path::new("/a"), Path::new("python3"));
        assert!(Arc::ptr_eq(&a1, &a2));
        let b = hub.service(Path::new("/b"), Path::new("python3"));
        assert!(!Arc::ptr_eq(&a1, &b));
        assert_eq!(hub.services.lock().unwrap().len(), 1);
    }
}
