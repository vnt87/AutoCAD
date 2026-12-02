//! `.soma` files are ZIPs (`app/src/main/zip.ts`, E79): save the project folder atomically, read single texts, and
//! extract safely (zip-slip, size limit, modification times kept).

use serde::{Deserialize, Serialize};
use std::fs::{self, File};
use std::io::{self, Read, Write};
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime, UNIX_EPOCH};
use zip::write::SimpleFileOptions;
use zip::{CompressionMethod, ZipArchive, ZipWriter};

/// Marker written into the file when saving: lets the app see on opening whether the working folder differs (E21).
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct ZipInfo {
    pub saved_at: String,
    pub head: Option<String>,
    pub id: String,
    pub name: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub dirty: Option<bool>,
}

pub const ZIP_INFO_PATH: &str = ".soma/zip-info.json";
const MAX_UNPACKED: u64 = 2 * 1024 * 1024 * 1024;

/// Never packed: environments and caches.
const SKIP_DIRS: [&str; 5] = [".venv", "venv", "env", "__pycache__", "node_modules"];
const SKIP_FILES: [&str; 3] = [
    ".soma/model.glb",
    ".soma/model.map.json",
    ".soma/build.json",
];
/// Folders rebuilt on opening or from the code (geometry, animations, environment, help images, renders).
const SKIP_PATHS: [&str; 6] = [
    ".soma/geometry",
    ".soma/anim",
    ".soma/env",
    ".soma/help",
    ".soma/component-backups",
    "renders",
];
/// Folders of which only these files are packed (the drawings index, the analysis results index).
const ONLY_FILES: [(&str, &str); 2] = [
    (".soma/drawings", "index.json"),
    (".soma/results", "index.json"),
];

#[derive(Debug)]
pub enum ZipError {
    Io(io::Error),
    Zip(String),
    Unsafe(String),
    TooLarge,
    /// A file changed between listing and reading.
    FileChanged,
}

impl std::fmt::Display for ZipError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            ZipError::Io(e) => write!(f, "{e}"),
            ZipError::Zip(e) => write!(f, "{e}"),
            ZipError::Unsafe(n) => write!(f, "Unsafe path in the ZIP: {n}"),
            ZipError::TooLarge => write!(
                f,
                "Unpacked, the ZIP is larger than 2 GB and will not be opened."
            ),
            ZipError::FileChanged => {
                write!(
                    f,
                    "A file of the model changed while it was being saved. Please save again."
                )
            }
        }
    }
}

impl std::error::Error for ZipError {}

impl From<io::Error> for ZipError {
    fn from(e: io::Error) -> Self {
        ZipError::Io(e)
    }
}

impl From<zip::result::ZipError> for ZipError {
    fn from(e: zip::result::ZipError) -> Self {
        ZipError::Zip(e.to_string())
    }
}

/// Already compressed (Git objects are zlib, images and videos compressed): stored, a second Deflate only costs time.
fn stored(rel: &str) -> bool {
    let l = rel.to_ascii_lowercase();
    l.starts_with(".git/objects/")
        || [
            ".png", ".jpg", ".jpeg", ".webp", ".mp4", ".webm", ".zip", ".soma", ".gz", ".7z",
            ".pack",
        ]
        .iter()
        .any(|e| l.ends_with(e))
}

fn collect(root: &Path, with_git: bool) -> io::Result<Vec<String>> {
    fn walk(dir: &Path, rel: &str, with_git: bool, out: &mut Vec<String>) -> io::Result<()> {
        let only = ONLY_FILES.iter().find(|(r, _)| *r == rel).map(|(_, f)| *f);
        let mut entries: Vec<_> = fs::read_dir(dir)?.collect::<Result<_, _>>()?;
        entries.sort_by_key(|e| e.file_name());
        for e in entries {
            let name = e.file_name().to_string_lossy().into_owned();
            let r = if rel.is_empty() {
                name.clone()
            } else {
                format!("{rel}/{name}")
            };
            let ty = e.file_type()?;
            if ty.is_symlink() {
                continue;
            }
            if let Some(only) = only {
                if ty.is_file() && name == only {
                    out.push(r);
                }
                continue;
            }
            if ty.is_dir() {
                if !SKIP_DIRS.contains(&name.as_str())
                    && !SKIP_PATHS.contains(&r.as_str())
                    && (with_git || r != ".git")
                {
                    walk(&e.path(), &r, with_git, out)?;
                }
                continue;
            }
            if SKIP_FILES.contains(&r.as_str()) || (r.starts_with(".git/") && r.ends_with(".lock"))
            {
                continue;
            }
            out.push(r);
        }
        Ok(())
    }
    let mut out = Vec::new();
    walk(root, "", with_git, &mut out)?;
    Ok(out)
}

fn pack_once(
    dir: &Path,
    zip_path: &Path,
    info: &ZipInfo,
    with_git: bool,
) -> Result<(usize, u64), ZipError> {
    let files = collect(dir, with_git)?;
    let tmp = PathBuf::from(format!("{}.part", zip_path.display()));
    let result = (|| -> Result<usize, ZipError> {
        let mut zip = ZipWriter::new(File::create(&tmp)?);
        let mut count = 0;
        for rel in files.iter().filter(|r| *r != ZIP_INFO_PATH) {
            let method = if stored(rel) {
                CompressionMethod::Stored
            } else {
                CompressionMethod::Deflated
            };
            let mut src = File::open(dir.join(rel)).map_err(|_| ZipError::FileChanged)?;
            let mut opts = SimpleFileOptions::default()
                .compression_method(method)
                .large_file(true);
            if let Some(dt) = src
                .metadata()
                .and_then(|m| m.modified())
                .ok()
                .and_then(dos_time)
            {
                opts = opts.last_modified_time(dt);
            }
            zip.start_file(rel.as_str(), opts)?;
            io::copy(&mut src, &mut zip).map_err(|_| ZipError::FileChanged)?;
            count += 1;
        }
        let json = serde_json::to_string_pretty(info).map_err(|e| ZipError::Zip(e.to_string()))?;
        zip.start_file(ZIP_INFO_PATH, SimpleFileOptions::default())?;
        zip.write_all(json.as_bytes())?;
        zip.finish()?.sync_all()?;
        Ok(count + 1)
    })();
    match result {
        Ok(count) => {
            fs::rename(&tmp, zip_path)?;
            Ok((count, fs::metadata(zip_path)?.len()))
        }
        Err(e) => {
            let _ = fs::remove_file(&tmp);
            Err(e)
        }
    }
}

/// Packs the project folder (with `.git` unless `with_git` is false: an opened folder keeps its own repository)
/// atomically into `zip_path`: a `.part` file first, then a rename. A file changing while packing is retried once.
pub fn save_project_zip(
    dir: &Path,
    zip_path: &Path,
    info: &ZipInfo,
    with_git: bool,
) -> Result<(usize, u64), ZipError> {
    if let Some(parent) = zip_path.parent() {
        fs::create_dir_all(parent)?;
    }
    match pack_once(dir, zip_path, info, with_git) {
        Err(ZipError::FileChanged) => {
            eprintln!("[zip] a file changed, packing again");
            pack_once(dir, zip_path, info, with_git)
        }
        other => other,
    }
}

/// An entry is safe only if it is relative and does not leave the target folder (zip-slip).
pub fn is_safe_entry_name(name: &str) -> bool {
    let b = name.as_bytes();
    if name.is_empty() || name.starts_with('/') || name.starts_with('\\') || name.contains('\0') {
        return false;
    }
    if b.len() >= 2 && b[0].is_ascii_alphabetic() && b[1] == b':' {
        return false;
    }
    !name.split(['\\', '/']).any(|part| part == "..")
}

/// Reads single text files (up to 5 MB each) without unpacking. Missing files give `None`.
pub fn read_zip_texts(
    zip_path: &Path,
    names: &[&str],
) -> Result<Vec<(String, Option<String>)>, ZipError> {
    let mut archive = ZipArchive::new(File::open(zip_path)?)?;
    let mut out = Vec::new();
    for name in names {
        let text = match archive.by_name(name) {
            Ok(mut f) if f.size() <= 5 * 1024 * 1024 => {
                let mut buf = Vec::new();
                f.read_to_end(&mut buf)?;
                Some(String::from_utf8_lossy(&buf).into_owned())
            }
            Ok(_) | Err(zip::result::ZipError::FileNotFound) => None,
            Err(e) => return Err(e.into()),
        };
        out.push((name.to_string(), text));
    }
    Ok(out)
}

/// Days from 1970-01-01 for a civil date (Howard Hinnant's algorithm).
pub(crate) fn days_from_civil(y: i64, m: i64, d: i64) -> i64 {
    let y = if m <= 2 { y - 1 } else { y };
    let era = y.div_euclid(400);
    let yoe = y - era * 400;
    let doy = (153 * (if m > 2 { m - 3 } else { m + 9 }) + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146097 + doe - 719468
}

/// The inverse of `days_from_civil`.
pub(crate) fn civil_from_days(z: i64) -> (i64, i64, i64) {
    let z = z + 719468;
    let era = z.div_euclid(146097);
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    (yoe + era * 400 + i64::from(m <= 2), m, d)
}

/// The file's modification time as DOS time (UTC, two-second resolution; years 1980 to 2107 only).
fn dos_time(t: SystemTime) -> Option<zip::DateTime> {
    let secs = i64::try_from(t.duration_since(UNIX_EPOCH).ok()?.as_secs()).ok()?;
    let (y, m, d) = civil_from_days(secs.div_euclid(86400));
    let rem = secs.rem_euclid(86400);
    zip::DateTime::from_date_and_time(
        u16::try_from(y).ok()?,
        m as u8,
        d as u8,
        (rem / 3600) as u8,
        (rem % 3600 / 60) as u8,
        (rem % 60) as u8,
    )
    .ok()
}

fn entry_time(dt: zip::DateTime) -> Option<SystemTime> {
    let days = days_from_civil(dt.year().into(), dt.month().into(), dt.day().into());
    let secs = days * 86400
        + i64::from(dt.hour()) * 3600
        + i64::from(dt.minute()) * 60
        + i64::from(dt.second());
    u64::try_from(secs)
        .ok()
        .map(|s| UNIX_EPOCH + Duration::from_secs(s))
}

/// Unpacks into `dest`. Unsafe paths and archives over 2 GB are refused. Modification times are kept (to the second):
/// the app and soma compare times to tell what is out of date. The DOS time carries no zone and is read as UTC here.
pub fn extract_zip(zip_path: &Path, dest: &Path) -> Result<usize, ZipError> {
    let mut archive = ZipArchive::new(File::open(zip_path)?)?;
    fs::create_dir_all(dest)?;
    let mut total: u64 = 0;
    let mut count = 0;
    for i in 0..archive.len() {
        let mut entry = archive.by_index(i)?;
        total += entry.size();
        if total > MAX_UNPACKED {
            return Err(ZipError::TooLarge);
        }
        let name = entry.name().to_string();
        if !is_safe_entry_name(&name) {
            return Err(ZipError::Unsafe(name));
        }
        let target = dest.join(&name);
        if name.ends_with('/') {
            fs::create_dir_all(&target)?;
            continue;
        }
        if let Some(parent) = target.parent() {
            fs::create_dir_all(parent)?;
        }
        let mtime = entry.last_modified().and_then(entry_time);
        let mut out = File::create(&target)?;
        io::copy(&mut entry, &mut out)?;
        if let Some(t) = mtime {
            let _ = out.set_modified(t);
        }
        count += 1;
    }
    Ok(count)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn info() -> ZipInfo {
        ZipInfo {
            saved_at: "2026-12-03T00:00:00Z".into(),
            head: None,
            id: "m1".into(),
            name: "Model".into(),
            dirty: None,
        }
    }

    #[test]
    fn safe_names() {
        assert!(is_safe_entry_name("a/b.txt"));
        assert!(!is_safe_entry_name("../a"));
        assert!(!is_safe_entry_name("a/../../b"));
        assert!(!is_safe_entry_name("/etc/passwd"));
        assert!(!is_safe_entry_name("C:\\x"));
        assert!(!is_safe_entry_name(""));
        assert!(!is_safe_entry_name("a\\..\\b"));
    }

    #[test]
    fn round_trip_skips_caches() {
        let dir = tempfile::tempdir().unwrap();
        let p = dir.path().join("proj");
        for (rel, body) in [
            ("model.py", "print(1)"),
            ("inputs/a.csv", "1,2"),
            (".soma/project.json", "{}"),
            (".soma/model.glb", "glb"),
            (".soma/geometry/x.brep", "geo"),
            (".soma/drawings/index.json", "[]"),
            (".soma/drawings/sheet.png", "png"),
            ("venv/lib/x.py", "x"),
            (".git/HEAD", "ref"),
            (".git/index.lock", "lock"),
        ] {
            let f = p.join(rel);
            fs::create_dir_all(f.parent().unwrap()).unwrap();
            fs::write(f, body).unwrap();
        }
        let zip = dir.path().join("out/model.soma");
        let (files, bytes) = save_project_zip(&p, &zip, &info(), true).unwrap();
        assert!(bytes > 0);
        assert!(!zip.with_extension("soma.part").exists());
        let out = dir.path().join("unpacked");
        assert_eq!(extract_zip(&zip, &out).unwrap(), files);
        assert!(out.join("model.py").exists());
        assert!(out.join(".git/HEAD").exists());
        assert!(out.join(".soma/drawings/index.json").exists());
        for gone in [
            ".soma/model.glb",
            ".soma/geometry/x.brep",
            ".soma/drawings/sheet.png",
            "venv/lib/x.py",
            ".git/index.lock",
        ] {
            assert!(!out.join(gone).exists(), "{gone} must not be packed");
        }
        let texts = read_zip_texts(&zip, &[ZIP_INFO_PATH, "nope"]).unwrap();
        let parsed: ZipInfo = serde_json::from_str(texts[0].1.as_ref().unwrap()).unwrap();
        assert_eq!(parsed, info());
        assert_eq!(texts[1].1, None);
    }

    #[test]
    fn folder_mode_leaves_git_out() {
        let dir = tempfile::tempdir().unwrap();
        let p = dir.path().join("p");
        fs::create_dir_all(p.join(".git")).unwrap();
        fs::write(p.join(".git/HEAD"), "x").unwrap();
        fs::write(p.join("model.py"), "x").unwrap();
        let zip = dir.path().join("a.soma");
        save_project_zip(&p, &zip, &info(), false).unwrap();
        let out = dir.path().join("u");
        extract_zip(&zip, &out).unwrap();
        assert!(!out.join(".git").exists());
    }

    #[test]
    fn extract_refuses_zip_slip() {
        let dir = tempfile::tempdir().unwrap();
        let zip_path = dir.path().join("evil.zip");
        let mut w = ZipWriter::new(File::create(&zip_path).unwrap());
        w.start_file("../evil.txt", SimpleFileOptions::default())
            .unwrap();
        w.write_all(b"x").unwrap();
        w.finish().unwrap();
        let err = extract_zip(&zip_path, &dir.path().join("dest")).unwrap_err();
        assert!(matches!(err, ZipError::Unsafe(_)));
        assert!(!dir.path().join("evil.txt").exists());
    }

    #[test]
    fn modification_time_is_kept() {
        let dir = tempfile::tempdir().unwrap();
        let p = dir.path().join("p");
        fs::create_dir_all(&p).unwrap();
        let f = p.join("a.txt");
        fs::write(&f, "x").unwrap();
        let t = UNIX_EPOCH + Duration::from_secs(1_700_000_000);
        File::options()
            .write(true)
            .open(&f)
            .unwrap()
            .set_modified(t)
            .unwrap();
        let zip = dir.path().join("a.soma");
        save_project_zip(&p, &zip, &info(), true).unwrap();
        let out = dir.path().join("u");
        extract_zip(&zip, &out).unwrap();
        let got = fs::metadata(out.join("a.txt")).unwrap().modified().unwrap();
        let diff = got.duration_since(t).unwrap_or_else(|e| e.duration());
        assert!(diff <= Duration::from_secs(2), "{diff:?}");
    }
}
