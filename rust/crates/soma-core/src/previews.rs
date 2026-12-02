//! Previews for the viewer (`app/src/main/previews.ts`): an older version from the history, or a STEP, FreeCAD or mesh
//! file of the project, converted by `soma glb` into a folder the viewer loads (`model.glb`, `model.map.json`, and for
//! CAD files `geometry/<build>.brep` so measuring works on it).
//!
//! Everything is built in a work folder and renamed when complete: a cancelled or failed conversion never leaves half a
//! preview, and a folder that exists is always usable.

use crate::build::run_soma;
use crate::git::GitRepo;
use crate::paths::resolve_inside;
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::fs;
use std::io::Read;
use std::path::{Path, PathBuf};
use std::time::Duration;

/// Reading and meshing a large assembly takes minutes, but not forever.
pub const STEP_VIEW_TIMEOUT: Duration = Duration::from_secs(10 * 60);
/// Work folders left by a crash that are older than this are removed on the next conversion.
const STALE_TMP: Duration = Duration::from_secs(24 * 60 * 60);

/// The file kinds the viewer can show (`VIEW_FILE` in projects.ts).
pub fn is_viewable_file(rel: &str) -> bool {
    let l = rel.to_ascii_lowercase();
    [".step", ".stp", ".fcstd", ".stl", ".3mf", ".amf", ".obj"]
        .iter()
        .any(|e| l.ends_with(e))
}

pub fn is_mesh_file(rel: &str) -> bool {
    let l = rel.to_ascii_lowercase();
    [".stl", ".3mf", ".amf", ".obj"]
        .iter()
        .any(|e| l.ends_with(e))
}

/// A commit hash as the history gives it: 7 to 40 lowercase hex digits.
pub fn valid_hash(h: &str) -> bool {
    (7..=40).contains(&h.len())
        && h.bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

/// A GLB is complete when its header fits and the length it states is the file size (a cut-off write is not).
pub fn complete_glb(file: &Path) -> bool {
    let Ok(mut f) = fs::File::open(file) else {
        return false;
    };
    let mut head = [0u8; 12];
    if f.read_exact(&mut head).is_err()
        || u32::from_le_bytes(head[0..4].try_into().unwrap()) != 0x4654_6c67
    {
        return false;
    }
    let total = u32::from_le_bytes(head[8..12].try_into().unwrap()) as u64;
    f.metadata().map(|m| m.len() == total).unwrap_or(false)
}

fn is_build_id(s: &str) -> bool {
    s.len() == 32
        && s.bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

/// Preview folder complete: map readable, GLB whole, and for CAD the geometry for measuring there.
pub fn preview_complete(dir: &Path) -> bool {
    let Some(map) = fs::read_to_string(dir.join("model.map.json"))
        .ok()
        .and_then(|t| serde_json::from_str::<Value>(&t).ok())
    else {
        return false;
    };
    if !map["parts"].is_array() {
        return false;
    }
    let glb = complete_glb(&dir.join("model.glb"));
    // Mesh files have no geometry to measure and so no build
    if map["mesh"] == true {
        return glb;
    }
    match map["build"].as_str() {
        Some(b) if is_build_id(b) => {
            glb && dir.join("geometry").join(format!("{b}.brep")).is_file()
        }
        _ => false,
    }
}

/// SHA-256 of a file as 40 hex digits (the cache key; same length as the Electron app's SHA-1 key).
pub fn file_key(file: &Path) -> std::io::Result<String> {
    let mut f = fs::File::open(file)?;
    let mut h = Sha256::new();
    let mut buf = [0u8; 65536];
    loop {
        let n = f.read(&mut buf)?;
        if n == 0 {
            break;
        }
        h.update(&buf[..n]);
    }
    Ok(h.finalize()[..20]
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect())
}

/// Where the previews of one model live: `<previews>/<model id>/`.
pub fn model_previews(previews_root: &Path, model_id: &str) -> PathBuf {
    previews_root.join(model_id)
}

/// The cache of STEP and mesh files of a model.
pub fn file_cache(previews_root: &Path, model_id: &str) -> PathBuf {
    model_previews(previews_root, model_id).join("files")
}

fn unique_tmp(root: &Path, tag: &str) -> PathBuf {
    root.join(format!(".tmp-{tag}-{}", uuid::Uuid::new_v4()))
}

fn remove_stale_tmp(root: &Path) {
    let Ok(rd) = fs::read_dir(root) else { return };
    for e in rd.flatten() {
        if !e.file_name().to_string_lossy().starts_with(".tmp-") {
            continue;
        }
        let old = e
            .metadata()
            .and_then(|m| m.modified())
            .ok()
            .and_then(|t| t.elapsed().ok())
            .is_some_and(|age| age > STALE_TMP);
        if old {
            let _ = fs::remove_dir_all(e.path());
        }
    }
}

/// What `soma glb` said, as a sentence for the person. The raw message names the work copy's path, which means nothing.
pub fn glb_error_text(raw: &str, copy: &Path, shown: &str, is_step: bool) -> String {
    let last = raw.trim().lines().next_back().unwrap_or("").to_string();
    let last = last
        .trim_start_matches("Conversion failed:")
        .trim()
        .to_string();
    // strip a leading "SomeError:" / "ValueError:" class name
    let last = match last.split_once(": ") {
        Some((cls, rest)) if cls.ends_with("Error") || cls.ends_with("Exception") => {
            rest.to_string()
        }
        _ => last,
    };
    let last = last.replace(&copy.to_string_lossy().into_owned(), shown);
    if is_step && (last.contains("Error reading STEP file") || last.contains("could not be loaded"))
    {
        return "The file is not a valid STEP file or it is damaged.".into();
    }
    // Mesh and FreeCAD files: soma already says a whole sentence
    if !is_step && !last.is_empty() {
        return last;
    }
    format!(
        "The {}file could not be read{}",
        if is_step { "STEP " } else { "" },
        if last.is_empty() {
            ".".to_string()
        } else {
            format!(": {last}")
        }
    )
}

#[derive(Debug, Clone, PartialEq)]
pub struct FilePreview {
    pub key: String,
    pub dir: PathBuf,
}

/// Converts a STEP, FreeCAD or mesh file of the project (`abs`, already checked with `resolve_inside`) with `soma glb`
/// into `<cache>/<key>`. An unchanged file (same content) is not converted again. A copy is converted, so a file the
/// agent rewrites meanwhile cannot make the result disagree with its key.
pub fn step_preview(
    abs: &Path,
    cache: &Path,
    cwd: &Path,
    python: &Path,
    timeout: Duration,
) -> Result<FilePreview, String> {
    let meta = fs::metadata(abs).map_err(|_| "The file no longer exists.".to_string())?;
    if !meta.is_file() {
        return Err("This is not a file.".into());
    }
    if meta.len() == 0 {
        return Err("The file is empty.".into());
    }
    fs::create_dir_all(cache)
        .map_err(|e| format!("The preview cache could not be created: {e}"))?;
    remove_stale_tmp(cache);
    let tmp = unique_tmp(cache, "file");
    let drop_tmp = || {
        let _ = fs::remove_dir_all(&tmp);
    };
    fs::create_dir(&tmp).map_err(|e| e.to_string())?;
    let ext = abs
        .extension()
        .map(|e| format!(".{}", e.to_string_lossy().to_ascii_lowercase()))
        .unwrap_or_default();
    let copy = tmp.join(format!("source{ext}"));
    if let Err(e) = fs::copy(abs, &copy) {
        drop_tmp();
        return Err(format!("The file could not be read: {e}"));
    }
    let key = match file_key(&copy) {
        Ok(k) => k,
        Err(e) => {
            drop_tmp();
            return Err(format!("The file could not be read: {e}"));
        }
    };
    let target = cache.join(&key);
    if preview_complete(&target) {
        drop_tmp();
        return Ok(FilePreview { key, dir: target });
    }
    let stem = abs
        .file_stem()
        .map(|s| s.to_string_lossy().into_owned())
        .unwrap_or_default();
    let name = abs
        .file_name()
        .map(|s| s.to_string_lossy().into_owned())
        .unwrap_or_default();
    let is_step = matches!(ext.as_str(), ".step" | ".stp");
    // --name: the work copy is called source.*, a mesh without a name of its own (binary STL) should carry the file's
    let started = std::time::Instant::now();
    let r = run_soma(
        python,
        &[
            "glb",
            &copy.to_string_lossy(),
            "--out",
            &tmp.to_string_lossy(),
            "--name",
            &stem,
        ],
        cwd,
        timeout,
    );
    if !r.ok {
        drop_tmp();
        if !timeout.is_zero() && started.elapsed() + Duration::from_secs(1) >= timeout {
            return Err(format!(
                "Reading the file took longer than {} minutes and was stopped. The file may be too large for the viewer.",
                timeout.as_secs() / 60
            ));
        }
        let raw = if r.err.trim().is_empty() {
            &r.out
        } else {
            &r.err
        };
        return Err(glb_error_text(raw, &copy, &name, is_step));
    }
    let _ = fs::remove_file(&copy);
    if !preview_complete(&tmp) {
        drop_tmp();
        return Err("The conversion did not produce a complete result.".into());
    }
    // Another call finished the same file meanwhile: its result counts
    if preview_complete(&target) {
        drop_tmp();
        return Ok(FilePreview { key, dir: target });
    }
    // An incomplete rest under the name (an older version of the app) makes room first
    if target.exists() {
        let _ = fs::remove_dir_all(&target);
    }
    if fs::rename(&tmp, &target).is_err() {
        drop_tmp();
        if !preview_complete(&target) {
            return Err("The result could not be stored in the preview cache.".into());
        }
    }
    Ok(FilePreview { key, dir: target })
}

/// The message for a version that has no STEP file (not built when it was saved).
fn version_error(msg: &str) -> String {
    let l = msg.to_ascii_lowercase();
    if l.contains("exists on disk, but not in")
        || l.contains("does not exist")
        || l.contains("invalid object")
        || l.contains("not in '")
    {
        "This version contains no output/model.step (not built yet).".into()
    } else {
        format!("Preview not possible: {msg}")
    }
}

/// Preview of an older version: its `output/model.step` through `git show`, converted in basic mode into
/// `<model previews>/<hash>`. The working folder stays untouched. `cancel` is polled before the slow steps.
pub fn version_preview(
    git: &GitRepo,
    hash: &str,
    model_previews: &Path,
    cwd: &Path,
    python: &Path,
    cancelled: &dyn Fn() -> bool,
) -> Result<PathBuf, String> {
    if !valid_hash(hash) {
        return Err("Invalid version".into());
    }
    let dir = model_previews.join(hash);
    if preview_complete(&dir) {
        return Ok(dir);
    }
    fs::create_dir_all(model_previews).map_err(|e| e.to_string())?;
    let tmp = unique_tmp(model_previews, "ver");
    let drop_tmp = || {
        let _ = fs::remove_dir_all(&tmp);
    };
    let out = (|| -> Result<(), String> {
        let step = tmp.join("model.step");
        git.export_file(hash, "output/model.step", &step)
            .map_err(|e| version_error(&e))?;
        if cancelled() {
            return Err("cancelled".into());
        }
        // No time limit: large models take minutes, the person sees it loading and can cancel
        let r = run_soma(
            python,
            &[
                "glb",
                &step.to_string_lossy(),
                "--out",
                &tmp.to_string_lossy(),
            ],
            cwd,
            Duration::ZERO,
        );
        if cancelled() {
            return Err("cancelled".into());
        }
        if !r.ok {
            let raw = if r.err.trim().is_empty() {
                &r.out
            } else {
                &r.err
            };
            let last = raw
                .trim()
                .lines()
                .next_back()
                .unwrap_or("Conversion failed");
            return Err(format!("Preview not possible: {last}"));
        }
        let _ = fs::remove_file(&step);
        if !preview_complete(&tmp) {
            return Err(
                "Preview not possible: the conversion did not produce a complete result.".into(),
            );
        }
        Ok(())
    })();
    if let Err(e) = out {
        drop_tmp();
        return Err(e);
    }
    // an incomplete older preview makes room, a parallel request that was faster wins
    if dir.exists() {
        let _ = fs::remove_dir_all(&dir);
    }
    if fs::rename(&tmp, &dir).is_err() {
        drop_tmp();
        if !preview_complete(&dir) {
            return Err("Preview not possible: the result could not be stored.".into());
        }
    }
    Ok(dir)
}

/// The parts of a preview folder's map and whether it is a mesh (for the banner text).
pub fn read_preview_map(dir: &Path) -> Option<Value> {
    serde_json::from_str(&fs::read_to_string(dir.join("model.map.json")).ok()?).ok()
}

/// `rel` of a file below `<root>` for the viewer's `/preview/` route: refuses everything outside `root`.
pub fn resolve_preview_file(root: &Path, rel: &str) -> Option<PathBuf> {
    resolve_inside(root, rel).ok()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn glb_bytes(extra: usize) -> Vec<u8> {
        let total = 12 + extra;
        let mut v = Vec::new();
        v.extend_from_slice(&0x4654_6c67u32.to_le_bytes());
        v.extend_from_slice(&2u32.to_le_bytes());
        v.extend_from_slice(&(total as u32).to_le_bytes());
        v.extend(std::iter::repeat_n(0u8, extra));
        v
    }

    #[test]
    fn kinds_and_hashes() {
        assert!(is_viewable_file("parts/Case.STEP"));
        assert!(is_viewable_file("a.fcstd"));
        assert!(!is_viewable_file("model.py"));
        assert!(is_mesh_file("x.3mf") && !is_mesh_file("x.step"));
        assert!(valid_hash("abcdef0") && valid_hash(&"a".repeat(40)));
        assert!(!valid_hash("abc") && !valid_hash("ABCDEF0") && !valid_hash("../../etc"));
    }

    #[test]
    fn a_cut_off_glb_is_not_complete() {
        let d = tempfile::tempdir().unwrap();
        let ok = d.path().join("ok.glb");
        fs::write(&ok, glb_bytes(20)).unwrap();
        assert!(complete_glb(&ok));
        let mut cut = glb_bytes(20);
        cut.truncate(25);
        let bad = d.path().join("bad.glb");
        fs::write(&bad, cut).unwrap();
        assert!(!complete_glb(&bad));
        fs::write(d.path().join("junk.glb"), b"not a glb at all").unwrap();
        assert!(!complete_glb(&d.path().join("junk.glb")));
        assert!(!complete_glb(&d.path().join("missing.glb")));
    }

    #[test]
    fn preview_needs_geometry_for_cad_but_not_for_meshes() {
        let d = tempfile::tempdir().unwrap();
        let p = d.path();
        fs::write(p.join("model.glb"), glb_bytes(8)).unwrap();
        fs::write(p.join("model.map.json"), r#"{"mesh":true,"parts":[]}"#).unwrap();
        assert!(preview_complete(p));
        let build = "0123456789abcdef0123456789abcdef";
        fs::write(
            p.join("model.map.json"),
            format!(r#"{{"build":"{build}","parts":[]}}"#),
        )
        .unwrap();
        assert!(!preview_complete(p), "no brep yet");
        fs::create_dir(p.join("geometry")).unwrap();
        fs::write(p.join("geometry").join(format!("{build}.brep")), b"x").unwrap();
        assert!(preview_complete(p));
    }

    #[test]
    fn the_key_is_the_content() {
        let d = tempfile::tempdir().unwrap();
        let (a, b) = (d.path().join("a.step"), d.path().join("b.step"));
        fs::write(&a, b"same").unwrap();
        fs::write(&b, b"same").unwrap();
        assert_eq!(file_key(&a).unwrap(), file_key(&b).unwrap());
        assert_eq!(file_key(&a).unwrap().len(), 40);
        fs::write(&b, b"other").unwrap();
        assert_ne!(file_key(&a).unwrap(), file_key(&b).unwrap());
    }

    #[test]
    fn conversion_errors_are_plain_sentences() {
        let copy = Path::new("/tmp/w/source.step");
        let t = glb_error_text(
            "RuntimeError: Error reading STEP file",
            copy,
            "case.step",
            true,
        );
        assert_eq!(t, "The file is not a valid STEP file or it is damaged.");
        let t = glb_error_text(
            "Conversion failed: ValueError: The 3MF file contains no triangles.",
            Path::new("/x/source.3mf"),
            "a.3mf",
            false,
        );
        assert_eq!(t, "The 3MF file contains no triangles.");
        let t = glb_error_text("boom /tmp/w/source.step failed", copy, "case.step", true);
        assert_eq!(t, "The STEP file could not be read: boom case.step failed");
        assert_eq!(
            glb_error_text("", copy, "c.step", true),
            "The STEP file could not be read."
        );
    }

    #[test]
    fn a_missing_step_in_a_version_has_its_own_message() {
        assert_eq!(
            version_error("fatal: path 'output/model.step' exists on disk, but not in 'abc'"),
            "This version contains no output/model.step (not built yet)."
        );
        assert!(version_error("boom").starts_with("Preview not possible"));
    }

    #[test]
    fn preview_files_stay_inside_their_root() {
        let d = tempfile::tempdir().unwrap();
        fs::write(d.path().join("model.glb"), b"x").unwrap();
        assert!(resolve_preview_file(d.path(), "model.glb").is_some());
        assert!(resolve_preview_file(d.path(), "../secret").is_none());
    }

    /// Real converter: a built model is committed, an older version is previewed through `git show` and `soma glb`, and
    /// the preview can be measured. Needs the Python environment with soma (`SOMA_PYTHON=<python>`).
    #[test]
    #[ignore = "needs the Python environment with soma"]
    fn real_soma_previews_a_version_and_a_step_file() {
        let python = crate::paths::python_exe(None);
        let d = tempfile::tempdir().unwrap();
        let proj = d.path().join("proj");
        fs::create_dir(&proj).unwrap();
        fs::write(
            proj.join("model.py"),
            include_str!("../../../../app/resources/template/model.py"),
        )
        .unwrap();
        let b = run_soma(
            &python,
            &["build", "--project", &proj.to_string_lossy()],
            &proj,
            Duration::from_secs(300),
        );
        assert!(b.ok, "{} {}", b.out, b.err);
        let git = GitRepo::new(&proj);
        git.ensure_ignored();
        let hash = git.init("First").unwrap();
        // the version
        let mp = d.path().join("previews").join("m1");
        let dir = version_preview(&git, &hash, &mp, &proj, &python, &|| false).unwrap();
        assert!(preview_complete(&dir));
        let parts = crate::measure::read_parts(&dir);
        assert_eq!(parts.len(), 2, "{parts:?}");
        // cached: a second call needs no converter
        assert_eq!(
            version_preview(&git, &hash, &mp, &proj, Path::new("/nonexistent"), &|| {
                false
            })
            .unwrap(),
            dir
        );
        // a version without output/model.step says so
        fs::write(proj.join("notes.txt"), b"x").unwrap();
        git.run(&["rm", "--cached", "-q", "output/model.step"], true);
        fs::remove_file(proj.join("output/model.step")).unwrap();
        let second = git.snapshot("Second").unwrap().unwrap();
        let e = version_preview(&git, &second, &mp, &proj, &python, &|| false).unwrap_err();
        assert!(e.contains("no output/model.step"), "{e}");
        // the project's STEP file, taken from the first version
        let step = d.path().join("proj").join("case.step");
        git.export_file(&hash, "output/model.step", &step).unwrap();
        let f = step_preview(
            &step,
            &file_cache(&d.path().join("previews"), "m1"),
            &proj,
            &python,
            STEP_VIEW_TIMEOUT,
        )
        .unwrap();
        assert!(preview_complete(&f.dir));
        assert_eq!(crate::measure::read_parts(&f.dir).len(), 2);
    }

    #[cfg(unix)]
    mod with_fake_python {
        use super::*;
        use std::os::unix::fs::PermissionsExt;

        /// A python that answers `-m soma glb <file> --out <dir> [--name n]` like the real converter, with a mesh result.
        fn fake(dir: &Path, fail: bool) -> PathBuf {
            let p = dir.join("fakepy");
            let body = if fail {
                "echo 'Conversion failed: ValueError: The STL file contains no triangles.' >&2\nexit 1".to_string()
            } else {
                // $1=-m $2=soma $3=glb $4=file $5=--out $6=dir
                "mkdir -p \"$6\"\nprintf 'glTF\\002\\000\\000\\000\\014\\000\\000\\000' > \"$6/model.glb\"\necho '{\"mesh\":true,\"parts\":[{\"id\":\"0:a\",\"name\":\"a\"}]}' > \"$6/model.map.json\"".to_string()
            };
            fs::write(&p, format!("#!/bin/sh\n{body}\n")).unwrap();
            fs::set_permissions(&p, fs::Permissions::from_mode(0o755)).unwrap();
            p
        }

        #[test]
        fn a_mesh_file_is_converted_once_and_then_found_in_the_cache() {
            let d = tempfile::tempdir().unwrap();
            let cache = d.path().join("cache");
            let stl = d.path().join("part.stl");
            fs::write(&stl, b"solid x").unwrap();
            let py = fake(d.path(), false);
            let a = step_preview(&stl, &cache, d.path(), &py, STEP_VIEW_TIMEOUT).unwrap();
            assert!(preview_complete(&a.dir));
            // the second call must not need the converter: a failing one proves it
            let bad = fake(d.path(), true);
            let b = step_preview(&stl, &cache, d.path(), &bad, STEP_VIEW_TIMEOUT).unwrap();
            assert_eq!(a, b);
            // no work folder is left behind
            let left: Vec<_> = fs::read_dir(&cache)
                .unwrap()
                .flatten()
                .map(|e| e.file_name().to_string_lossy().into_owned())
                .collect();
            assert_eq!(left, vec![a.key]);
        }

        #[test]
        fn a_failed_conversion_leaves_nothing_and_says_why() {
            let d = tempfile::tempdir().unwrap();
            let cache = d.path().join("cache");
            let stl = d.path().join("part.stl");
            fs::write(&stl, b"solid x").unwrap();
            let e = step_preview(
                &stl,
                &cache,
                d.path(),
                &fake(d.path(), true),
                STEP_VIEW_TIMEOUT,
            )
            .unwrap_err();
            assert_eq!(e, "The STL file contains no triangles.");
            assert_eq!(fs::read_dir(&cache).unwrap().count(), 0);
        }
    }
}
