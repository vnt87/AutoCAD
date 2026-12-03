//! `soma render` and the external-agent `render` route (`app/src/main/render.ts`, ISSUES I-031).
//!
//! The Electron app drew pictures in an invisible window. The Rust app draws them in a hidden second viewer inside the
//! window's own webview (`rust/viewer/src/render.ts`), so this module is the logic around it with no UI: it checks a job
//! the way `checkRequest` did, queues it (the connection service answers on its own thread, the webview belongs to the
//! window's thread), hands the window one job at a time, and writes the picture into the project when it comes back.
//!
//! Not done: video (`kind: "video"`), see `check_request`. It needs a video encoder in the webview.

use crate::paths::resolve_inside;
use serde_json::{Value, json};
use std::collections::VecDeque;
use std::path::{Path, PathBuf};
use std::sync::Mutex;
use std::sync::mpsc::{Receiver, Sender, channel};
use std::time::{Duration, Instant};

const VIEWS: [&str; 7] = ["iso", "front", "back", "left", "right", "top", "bottom"];
const MAX_SIDE: i64 = 3840;
/// A job the window does not answer in this time is dropped (a hung WebGL context must not block the next job).
pub const JOB_LIMIT: Duration = Duration::from_secs(2 * 60);

#[derive(Debug, Clone, PartialEq)]
pub struct RenderRequest {
    pub kind: String,
    pub size: [u32; 2],
    pub view: Option<String>,
    pub dir: Option<[f64; 3]>,
    pub hide: Vec<String>,
    pub only: Vec<String>,
    pub fit: Vec<String>,
    pub zoom: f64,
    pub at: f64,
    pub grid: [u32; 2],
    pub fps: u32,
    pub anim: Option<String>,
    pub result: Option<String>,
    pub out: String,
}

fn names(v: &Value, what: &str) -> Result<Vec<String>, String> {
    if v.is_null() {
        return Ok(Vec::new());
    }
    let err = || format!("{what}: a list of part or group names.");
    let a = v.as_array().ok_or_else(err)?;
    if a.len() > 500 {
        return Err(err());
    }
    a.iter()
        .map(|x| match x.as_str() {
            Some(s) if !s.trim().is_empty() && s.chars().count() <= 300 => Ok(s.to_string()),
            _ => Err(err()),
        })
        .collect()
}

/// Checks a file the job names (an animation or a result): the right folder, a `.glb`, and it exists.
fn project_file(root: &Path, v: &Value, dir: &str, what: &str) -> Result<Option<String>, String> {
    if v.is_null() {
        return Ok(None);
    }
    let p = v.to_string();
    let p = v.as_str().map_or(p, str::to_string).replace('\\', "/");
    if !p.starts_with(dir) || !p.ends_with(".glb") || p.contains("..") {
        return Err(format!("{what} must be in {dir}."));
    }
    let abs = resolve_inside(root, &p).map_err(|_| format!("{what} must be in {dir}."))?;
    if !abs.is_file() {
        return Err(format!("{what} {p} does not exist."));
    }
    Ok(Some(p))
}

fn int(v: &Value) -> Option<i64> {
    v.as_i64()
        .or_else(|| v.as_f64().filter(|f| f.fract() == 0.0).map(|f| f as i64))
}

/// Checks a job from outside (the terminal's `soma render`, an agent) and brings it into the form the window expects.
/// Errors are text for the person or agent. Same limits and messages as `checkRequest`, plus: video is refused here.
pub fn check_request(root: &Path, raw: &Value) -> Result<RenderRequest, String> {
    let kind = raw["kind"].as_str().unwrap_or("");
    if !matches!(kind, "still" | "sheet" | "video") {
        return Err("Unknown kind (still, sheet or video).".into());
    }
    let size: Vec<i64> = raw["size"]
        .as_array()
        .map(|a| a.iter().filter_map(int).collect())
        .unwrap_or_default();
    if raw["size"].as_array().map(Vec::len) != Some(2)
        || size.len() != 2
        || !size.iter().all(|v| (64..=MAX_SIDE).contains(v))
    {
        return Err(format!("Size between 64 and {MAX_SIDE} pixels."));
    }
    let grid: Vec<i64> = match raw["grid"].as_array() {
        Some(a) => a.iter().filter_map(int).collect(),
        None => vec![3, 3],
    };
    if grid.len() != 2 || !grid.iter().all(|v| (1..=6).contains(v)) {
        return Err("Contact sheet: 1 to 6 columns and rows.".into());
    }
    let view = match &raw["view"] {
        Value::Null => None,
        v => Some(v.as_str().map_or_else(|| v.to_string(), str::to_string)),
    };
    if let Some(v) = view.as_deref().filter(|v| !v.is_empty()) {
        if !VIEWS.contains(&v) {
            return Err(format!("Unknown view {v}."));
        }
    }
    let dir = match &raw["dir"] {
        Value::Null => None,
        Value::Array(a) => {
            let d: Vec<f64> = a.iter().filter_map(Value::as_f64).collect();
            if d.len() != 3 || a.len() != 3 || d.iter().map(|x| x * x).sum::<f64>().sqrt() < 1e-9 {
                return Err("The view direction needs three numbers, not all zero.".into());
            }
            Some([d[0], d[1], d[2]])
        }
        _ => return Err("The view direction needs three numbers, not all zero.".into()),
    };
    let (hide, only, fit) = (
        names(&raw["hide"], "Hide")?,
        names(&raw["only"], "Only")?,
        names(&raw["fit"], "Fit")?,
    );
    let zoom = if raw["zoom"].is_null() {
        1.0
    } else {
        raw["zoom"].as_f64().unwrap_or(f64::NAN)
    };
    if !zoom.is_finite() || !(0.05..=50.0).contains(&zoom) {
        return Err("Zoom between 0.05 and 50.".into());
    }
    let at = if raw["at"].is_null() {
        0.0
    } else {
        raw["at"].as_f64().unwrap_or(f64::NAN)
    };
    let fps = if raw["fps"].is_null() {
        Some(30)
    } else {
        int(&raw["fps"])
    };
    if !at.is_finite() || at < 0.0 {
        return Err("Invalid time.".into());
    }
    let fps = match fps {
        Some(f) if (1..=60).contains(&f) => f as u32,
        _ => return Err("Frames per second between 1 and 60.".into()),
    };
    let anim = project_file(root, &raw["anim"], ".soma/anim/", "The animation")?;
    let result = project_file(root, &raw["result"], ".soma/results/", "The result")?;
    if matches!(kind, "sheet" | "video") && anim.is_none() {
        return Err("Contact sheet and video need an animation.".into());
    }
    let out = raw["out"].as_str().unwrap_or("").replace('\\', "/");
    let ext = if kind == "video" { ".mp4" } else { ".png" };
    if !out.to_ascii_lowercase().ends_with(ext) {
        return Err(format!("The target must end in {ext}."));
    }
    let l = out.to_ascii_lowercase();
    let in_hidden =
        l == ".git" || l == ".soma" || l.starts_with(".git/") || l.starts_with(".soma/");
    if in_hidden || out.split('/').any(|p| p == "..") || Path::new(&out).is_absolute() {
        return Err("The target must be in the project folder, not in .git/ or .soma/.".into());
    }
    if resolve_inside(root, &out).is_err() {
        return Err("The target is not in the project folder.".into());
    }
    if kind == "video" {
        // Checked after the shape of the job, so a bad job gets its own message first
        return Err("Video is not available in the Rust app yet (it needs a video encoder in the viewer). Use --sheet for stills with timestamps, or --at for one picture.".into());
    }
    Ok(RenderRequest {
        kind: kind.into(),
        size: [size[0] as u32, size[1] as u32],
        view: view.filter(|v| !v.is_empty()),
        dir,
        hide,
        only,
        fit,
        zoom,
        at,
        grid: [grid[0] as u32, grid[1] as u32],
        fps,
        anim,
        result,
        out,
    })
}

/// The message for the viewer. `base` is the address of the custom protocol (`http://soma.localhost` and the like).
pub fn viewer_message(id: u64, req: &RenderRequest, base: &str) -> Value {
    let url = |rel: &str| format!("{base}/model/{rel}");
    json!({
        "type": "render_job", "id": id, "kind": req.kind, "width": req.size[0], "height": req.size[1],
        "view": req.view, "dir": req.dir, "hide": req.hide, "only": req.only, "fit": req.fit, "zoom": req.zoom,
        "at": req.at, "grid": req.grid, "model": url(".soma/model.glb"),
        "anim": req.anim.as_deref().map(url), "result": req.result.as_deref().map(url),
    })
}

/// Writes the picture into the project: complete first, then renamed, so nothing that has the old file open sees half of it.
pub fn write_output(root: &Path, rel: &str, bytes: &[u8]) -> Result<(), String> {
    let abs = resolve_inside(root, rel).map_err(|e| e.to_string())?;
    if let Some(parent) = abs.parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    let tmp = PathBuf::from(format!("{}.part", abs.display()));
    std::fs::write(&tmp, bytes).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, &abs).map_err(|e| {
        let _ = std::fs::remove_file(&tmp);
        e.to_string()
    })
}

// ---- the hand-over between the connection service's thread and the window --------------------------------------------

pub type Reply = (u16, Value);

struct Job {
    id: u64,
    root: PathBuf,
    req: RenderRequest,
    tx: Sender<Reply>,
    started: Option<Instant>,
}

struct Hub {
    queue: VecDeque<Job>,
    active: Option<Job>,
    next_id: u64,
}

static HUB: Mutex<Hub> = Mutex::new(Hub {
    queue: VecDeque::new(),
    active: None,
    next_id: 1,
});

fn hub() -> std::sync::MutexGuard<'static, Hub> {
    HUB.lock().unwrap_or_else(|e| e.into_inner())
}

fn fail(status: u16, msg: &str) -> Reply {
    (status, json!({"ok": false, "error": msg}))
}

/// Called on the service's thread: checks the job, queues it and waits for the window's answer. `can_draw`: the window has
/// a viewer. The answer is the reply of the HTTP request (`files`, `warnings`).
pub fn submit(root: &Path, body: &Value, can_draw: bool) -> Reply {
    let req = match check_request(root, body) {
        Ok(r) => r,
        Err(e) => return fail(400, &e),
    };
    if !can_draw {
        return fail(
            409,
            "The viewer of the window is not running, so there is nothing to draw with. Open the model in SOMA (a window, not headless).",
        );
    }
    if !root.join(".soma/model.glb").is_file() {
        return fail(409, "No built model yet (soma build).");
    }
    let (tx, rx): (Sender<Reply>, Receiver<Reply>) = channel();
    let id = {
        let mut h = hub();
        let id = h.next_id;
        h.next_id += 1;
        h.queue.push_back(Job {
            id,
            root: root.to_path_buf(),
            req,
            tx,
            started: None,
        });
        id
    };
    // The window may be busy with the jobs before this one: wait for those and for this one
    let wait = JOB_LIMIT * (1 + queued_before(id) as u32) + Duration::from_secs(10);
    match rx.recv_timeout(wait) {
        Ok(r) => r,
        Err(_) => {
            let mut h = hub();
            h.queue.retain(|j| j.id != id);
            if h.active.as_ref().is_some_and(|j| j.id == id) {
                h.active = None;
            }
            fail(500, "Time limit exceeded while rendering.")
        }
    }
}

fn queued_before(id: u64) -> usize {
    let h = hub();
    h.queue.iter().filter(|j| j.id < id).count() + usize::from(h.active.is_some())
}

/// Called by the window about ten times a second: the next job to start when none runs (id and request), after dropping a
/// job that ran past its limit.
pub fn start_next() -> Option<(u64, RenderRequest)> {
    let mut h = hub();
    if let Some(a) = &h.active {
        if a.started.is_some_and(|t| t.elapsed() > JOB_LIMIT) {
            let a = h.active.take().unwrap();
            let _ = a.tx.send(fail(500, "Time limit exceeded while rendering."));
        } else {
            return None;
        }
    }
    let mut job = h.queue.pop_front()?;
    job.started = Some(Instant::now());
    let out = (job.id, job.req.clone());
    h.active = Some(job);
    Some(out)
}

/// The viewer's answer: `png` is the picture (or `error` says why not). Writes the file and answers the waiting request.
/// An answer for a job that was dropped is ignored.
pub fn complete(id: u64, png: Result<Vec<u8>, String>, warnings: Vec<String>) {
    let job = {
        let mut h = hub();
        match h.active.take() {
            Some(j) if j.id == id => j,
            other => {
                h.active = other;
                return;
            }
        }
    };
    let reply = match png {
        Err(e) => (
            500,
            json!({"ok": false, "error": if e.is_empty() { "Rendering failed.".to_string() } else { e }, "warnings": warnings}),
        ),
        Ok(bytes) if bytes.is_empty() => fail(500, "The image is empty."),
        Ok(bytes) => match write_output(&job.root, &job.req.out, &bytes) {
            Ok(()) => (
                200,
                json!({"ok": true, "files": [job.req.out], "warnings": warnings}),
            ),
            Err(e) => fail(500, &e),
        },
    };
    let _ = job.tx.send(reply);
}

#[cfg(test)]
mod tests {
    use super::*;

    fn root_with_model() -> tempfile::TempDir {
        let d = tempfile::tempdir().unwrap();
        std::fs::create_dir_all(d.path().join(".soma/anim")).unwrap();
        std::fs::write(d.path().join(".soma/model.glb"), b"glb").unwrap();
        std::fs::write(d.path().join(".soma/anim/a.glb"), b"glb").unwrap();
        d
    }

    fn still() -> Value {
        json!({"kind": "still", "size": [640, 400], "out": "renders/view-iso.png"})
    }

    #[test]
    fn a_plain_still_is_accepted_with_defaults() {
        let d = root_with_model();
        let r = check_request(d.path(), &still()).unwrap();
        assert_eq!(r.size, [640, 400]);
        assert_eq!((r.zoom, r.at, r.fps, r.grid), (1.0, 0.0, 30, [3, 3]));
        assert!(r.view.is_none() && r.dir.is_none() && r.anim.is_none());
    }

    #[test]
    fn bad_jobs_get_the_electron_messages() {
        let d = root_with_model();
        let with = |k: &str, v: Value| {
            let mut j = still();
            j[k] = v;
            check_request(d.path(), &j).unwrap_err()
        };
        assert!(with("kind", json!("gif")).starts_with("Unknown kind"));
        assert!(with("size", json!([63, 400])).starts_with("Size between 64"));
        assert!(with("size", json!([640])).starts_with("Size between 64"));
        assert!(with("view", json!("up")).starts_with("Unknown view"));
        assert!(with("dir", json!([0, 0, 0])).starts_with("The view direction"));
        assert!(with("zoom", json!(100)).starts_with("Zoom between"));
        assert!(with("fps", json!(61)).starts_with("Frames per second"));
        assert!(with("grid", json!([7, 1])).starts_with("Contact sheet: 1 to 6"));
        assert!(with("hide", json!([""])).starts_with("Hide:"));
        assert!(with("out", json!("a.jpg")).starts_with("The target must end in .png"));
        assert!(with("out", json!(".soma/x.png")).contains("not in .git/ or .soma/"));
        assert!(with("out", json!("../x.png")).contains("not in .git/ or .soma/"));
        assert!(with("anim", json!(".soma/anim/none.glb")).contains("does not exist"));
        assert!(with("anim", json!("other/a.glb")).contains("must be in .soma/anim/"));
    }

    #[test]
    fn sheets_need_an_animation_and_video_is_refused_clearly() {
        let d = root_with_model();
        let mut j = json!({"kind": "sheet", "size": [480, 300], "out": "s.png"});
        assert_eq!(
            check_request(d.path(), &j).unwrap_err(),
            "Contact sheet and video need an animation."
        );
        j["anim"] = json!(".soma/anim/a.glb");
        assert_eq!(check_request(d.path(), &j).unwrap().kind, "sheet");
        let v = json!({"kind": "video", "size": [640, 400], "anim": ".soma/anim/a.glb", "out": "v.mp4"});
        assert!(
            check_request(d.path(), &v)
                .unwrap_err()
                .starts_with("Video is not available")
        );
    }

    #[test]
    fn the_viewer_gets_urls_of_the_model_folder() {
        let d = root_with_model();
        let mut j = still();
        j["anim"] = json!(".soma/anim/a.glb");
        j["view"] = json!("top");
        let m = viewer_message(
            7,
            &check_request(d.path(), &j).unwrap(),
            "http://soma.localhost",
        );
        assert_eq!(m["type"], "render_job");
        assert_eq!(m["id"], 7);
        assert_eq!(m["model"], "http://soma.localhost/model/.soma/model.glb");
        assert_eq!(m["anim"], "http://soma.localhost/model/.soma/anim/a.glb");
        assert!(m["result"].is_null());
        assert_eq!(m["view"], "top");
    }

    #[test]
    fn write_output_replaces_a_file_and_leaves_no_part_file() {
        let d = tempfile::tempdir().unwrap();
        write_output(d.path(), "renders/a.png", b"one").unwrap();
        write_output(d.path(), "renders/a.png", b"two").unwrap();
        assert_eq!(
            std::fs::read(d.path().join("renders/a.png")).unwrap(),
            b"two"
        );
        assert!(!d.path().join("renders/a.png.part").exists());
        assert!(write_output(d.path(), "../x.png", b"x").is_err());
    }

    /// One test drives the shared hub from both sides (it is a global): a window thread starts and completes the job that
    /// the service thread is waiting on.
    #[test]
    fn a_job_goes_through_the_hub_and_the_picture_lands_in_the_project() {
        let d = root_with_model();
        let root = d.path().to_path_buf();
        let r2 = root.clone();
        let service = std::thread::spawn(move || submit(&r2, &still(), true));
        let (id, req) = loop {
            if let Some(x) = start_next() {
                break x;
            }
            std::thread::sleep(Duration::from_millis(10));
        };
        assert_eq!(req.out, "renders/view-iso.png");
        assert!(start_next().is_none(), "one job at a time");
        complete(id + 99, Ok(b"ignored".to_vec()), vec![]); // a stale answer changes nothing
        complete(id, Ok(b"\x89PNG-bytes".to_vec()), vec!["note".into()]);
        let (status, body) = service.join().unwrap();
        assert_eq!(status, 200);
        assert_eq!(body["files"], json!(["renders/view-iso.png"]));
        assert_eq!(body["warnings"], json!(["note"]));
        assert_eq!(
            std::fs::read(root.join("renders/view-iso.png")).unwrap(),
            b"\x89PNG-bytes"
        );
        // an error from the viewer becomes a reply with its text
        let r3 = root.clone();
        let service = std::thread::spawn(move || submit(&r3, &still(), true));
        let (id, _) = loop {
            if let Some(x) = start_next() {
                break x;
            }
            std::thread::sleep(Duration::from_millis(10));
        };
        complete(
            id,
            Err("--hide 'x' does not exist in the model.".into()),
            vec![],
        );
        let (status, body) = service.join().unwrap();
        assert_eq!(status, 500);
        assert!(body["error"].as_str().unwrap().contains("does not exist"));
    }

    #[test]
    fn without_a_viewer_or_a_build_the_reply_says_so() {
        let d = root_with_model();
        assert_eq!(submit(d.path(), &still(), false).0, 409);
        let empty = tempfile::tempdir().unwrap();
        let (s, b) = submit(empty.path(), &still(), true);
        assert_eq!(s, 409);
        assert_eq!(b["error"], "No built model yet (soma build).");
    }
}
