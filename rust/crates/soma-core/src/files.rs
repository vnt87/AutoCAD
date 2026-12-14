//! Project files: the file tree and its operations, inputs, feedback images, the editor's save with conflict
//! detection (`app/src/main/files.ts`). The editing rules come from `soma-shared-rs` (`editable.ts`).

use crate::fsutil::{iso_stamp, js_trim};
use crate::paths::resolve_inside;
use crate::shared::{file_op_block_reason, read_only_reason};
use std::fs::{self, OpenOptions};
use std::io::{self, ErrorKind, Write};
use std::path::{Path, PathBuf};

const HIDDEN: [&str; 7] = [
    ".git",
    ".soma",
    "__pycache__",
    "node_modules",
    ".venv",
    "venv",
    "env",
];
const MAX_ENTRIES: usize = 2000;
const MAX_DEPTH: usize = 5;
const MAX_IMPORT_BYTES: u64 = 500 * 1024 * 1024;
const MAX_IMPORT_FILES: usize = 10000;
const MAX_FEEDBACK_BYTES: usize = 64 * 1024 * 1024;
const PNG_SIGNATURE: [u8; 8] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct FileNode {
    pub name: String,
    pub path: String,
    pub dir: bool,
    pub children: Vec<FileNode>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct FileOpResult {
    pub ok: bool,
    pub path: Option<String>,
    pub error: Option<String>,
}

impl FileOpResult {
    fn ok(path: impl Into<String>) -> Self {
        Self {
            ok: true,
            path: Some(path.into()),
            error: None,
        }
    }
    fn err(error: impl Into<String>) -> Self {
        Self {
            ok: false,
            path: None,
            error: Some(error.into()),
        }
    }
}

fn block(rel: &str, op: &str) -> Option<String> {
    file_op_block_reason(rel.to_string(), op.to_string())
        .ok()
        .flatten()
}

// ---- inputs ----------------------------------------------------------------------------------

#[derive(Debug, Default, Clone)]
pub struct ImportResult {
    pub files: Vec<String>,
    pub errors: Vec<String>,
}

#[derive(Default)]
struct FolderScan {
    dirs: Vec<PathBuf>,
    files: Vec<PathBuf>,
    skipped: Vec<String>,
    too_big: Option<String>,
}

/// Collects subfolders and files of a dropped folder (relative paths, parents first). Links are not followed (they
/// could point anywhere); `.git` folders stay out: Git would store an embedded repository as a reference only.
fn scan_folder(src: &Path) -> io::Result<FolderScan> {
    fn walk(src: &Path, rel: &Path, scan: &mut FolderScan, bytes: &mut u64) -> io::Result<()> {
        let mut entries: Vec<_> = fs::read_dir(src.join(rel))?.collect::<Result<_, _>>()?;
        entries.sort_by_key(|e| e.file_name());
        for e in entries {
            if scan.too_big.is_some() {
                return Ok(());
            }
            let name = e.file_name();
            let child = rel.join(&name);
            let shown = child.to_string_lossy().replace('\\', "/");
            let ty = e.file_type()?;
            if ty.is_symlink() {
                scan.skipped.push(format!("{shown}: link, not copied."));
            } else if ty.is_dir() && name == ".git" {
                scan.skipped
                    .push(format!("{shown}: its own Git history, not copied."));
            } else if ty.is_dir() {
                scan.dirs.push(child.clone());
                walk(src, &child, scan, bytes)?;
            } else if ty.is_file() {
                scan.files.push(child.clone());
                *bytes += fs::metadata(src.join(&child))?.len();
                if *bytes > MAX_IMPORT_BYTES {
                    scan.too_big = Some("larger than 500 MB in total".into());
                } else if scan.files.len() > MAX_IMPORT_FILES {
                    scan.too_big = Some(format!("more than {MAX_IMPORT_FILES} files"));
                }
            } else {
                scan.skipped
                    .push(format!("{shown}: neither a file nor a folder, not copied."));
            }
        }
        Ok(())
    }
    let mut scan = FolderScan::default();
    let mut bytes = 0;
    walk(src, Path::new(""), &mut scan, &mut bytes)?;
    Ok(scan)
}

fn copy_new(from: &Path, to: &Path) -> io::Result<()> {
    // create_new: should a file appear between the check and the copy, the copy fails instead of overwriting
    let mut out = OpenOptions::new().write(true).create_new(true).open(to)?;
    let mut src = fs::File::open(from)?;
    io::copy(&mut src, &mut out)?;
    Ok(())
}

/// Copies dropped files and folders to `inputs/` (E33). Nothing is overwritten: the same name becomes
/// `name (2).ext` or `folder (2)`. Result: files as a path, folders with `/` at the end.
pub fn import_inputs(root: &Path, sources: &[PathBuf]) -> ImportResult {
    let mut res = ImportResult::default();
    for src in sources {
        let base = src
            .file_name()
            .map_or_else(String::new, |n| n.to_string_lossy().into_owned());
        if let Err(e) = import_one(root, src, &base, &mut res) {
            res.errors.push(format!("{base}: {e}"));
        }
    }
    res
}

fn import_one(root: &Path, src: &Path, base: &str, res: &mut ImportResult) -> Result<(), String> {
    let st = fs::symlink_metadata(src).map_err(|e| e.to_string())?;
    if st.file_type().is_symlink() {
        res.errors.push(format!("{base}: links are not copied."));
        return Ok(());
    }
    if !st.is_file() && !st.is_dir() {
        res.errors
            .push(format!("{base}: neither a file nor a folder, not copied."));
        return Ok(());
    }
    let dest = resolve_inside(root, "inputs")?;
    fs::create_dir_all(&dest).map_err(|e| e.to_string())?;
    if st.is_file() {
        if st.len() > MAX_IMPORT_BYTES {
            res.errors
                .push(format!("{base}: larger than 500 MB, not copied."));
            return Ok(());
        }
        let (stem, ext) = match base.rfind('.').filter(|i| *i > 0) {
            Some(i) => (&base[..i], &base[i..]),
            None => (base, ""),
        };
        let mut name = base.to_string();
        let mut i = 2;
        while fs::symlink_metadata(dest.join(&name)).is_ok() {
            name = format!("{stem} ({i}){ext}");
            i += 1;
        }
        copy_new(src, &resolve_inside(root, &format!("inputs/{name}"))?)
            .map_err(|e| e.to_string())?;
        res.files.push(format!("inputs/{name}"));
    } else {
        // Look through everything first, then copy: a folder that is too big leaves nothing instead of half a copy
        let scan = scan_folder(src).map_err(|e| e.to_string())?;
        if let Some(big) = &scan.too_big {
            res.errors.push(format!("{base}: {big}, not copied."));
            return Ok(());
        }
        let mut name = base.to_string();
        let mut i = 2;
        while fs::symlink_metadata(dest.join(&name)).is_ok() {
            name = format!("{base} ({i})");
            i += 1;
        }
        let target = resolve_inside(root, &format!("inputs/{name}"))?;
        // no create_dir_all: should the folder exist by now, this fails instead of copying into someone else's
        fs::create_dir(&target).map_err(|e| e.to_string())?;
        let copied = (|| -> io::Result<()> {
            for d in &scan.dirs {
                fs::create_dir(target.join(d))?;
            }
            for f in &scan.files {
                copy_new(&src.join(f), &target.join(f))?;
            }
            Ok(())
        })();
        if let Err(e) = copied {
            // The folder is new and belongs to this import only; half a copy would mislead the agent
            let _ = fs::remove_dir_all(&target);
            return Err(e.to_string());
        }
        res.files.push(format!("inputs/{name}/"));
        for s in scan.skipped {
            res.errors.push(format!("{base}/{s}"));
        }
    }
    Ok(())
}

// ---- file tree operations --------------------------------------------------------------------

/// Names forbidden on Windows (also with an extension, such as `con.txt`).
fn reserved(name: &str) -> bool {
    let stem = name.split('.').next().unwrap_or("").to_ascii_lowercase();
    let digit_tail = |p: &str| {
        stem.strip_prefix(p)
            .is_some_and(|d| d.len() == 1 && d.as_bytes()[0].is_ascii_digit())
    };
    ["con", "prn", "aux", "nul"].contains(&stem.as_str()) || digit_tail("com") || digit_tail("lpt")
}

/// Files that would run something when opened with the default program. The working folder is not trusted (the
/// agent writes there): a click in the tree must not start a program. Python files open in the code panel.
const RUNNABLE: [&str; 34] = [
    "exe",
    "com",
    "bat",
    "cmd",
    "ps1",
    "psm1",
    "psd1",
    "vbs",
    "vbe",
    "js",
    "jse",
    "mjs",
    "wsf",
    "wsh",
    "msi",
    "msp",
    "scr",
    "pif",
    "lnk",
    "url",
    "hta",
    "cpl",
    "jar",
    "reg",
    "py",
    "pyw",
    "pyz",
    "sh",
    "appref-ms",
    "application",
    "msc",
    "scf",
    "inf",
    "settingcontent-ms",
];

fn runnable(p: &str) -> bool {
    p.rsplit_once('.')
        .is_some_and(|(_, ext)| RUNNABLE.contains(&ext.to_ascii_lowercase().as_str()))
}

/// An error in the name of a new or renamed file, else `None`. A name only, not a path.
pub fn name_error(name: &str) -> Option<String> {
    if js_trim(name).is_empty() {
        return Some("The name is empty.".into());
    }
    if name != js_trim(name) {
        return Some("The name starts or ends with a space.".into());
    }
    if name.chars().any(|c| {
        matches!(c, '\\' | '/' | ':' | '*' | '?' | '"' | '<' | '>' | '|') || (c as u32) < 0x20
    }) {
        return Some("These characters are not allowed in names: \\ / : * ? \" < > |".into());
    }
    if name == "." || name == ".." {
        return Some("This name is not allowed.".into());
    }
    if name.ends_with('.') {
        return Some("The name must not end with a dot.".into());
    }
    if reserved(name) {
        return Some(format!("“{name}” is a reserved name on Windows."));
    }
    if name.encode_utf16().count() > 200 {
        return Some("The name is too long.".into());
    }
    None
}

/// Brings a path from the UI into the fixed form `a/b`. `..` is refused so the rules cannot be bypassed.
fn clean_rel(rel: &str) -> Result<String, String> {
    let mut parts: Vec<&str> = Vec::new();
    let r = rel.replace('\\', "/");
    let absolute = r.starts_with('/');
    for part in r.split('/') {
        match part {
            "" | "." => {}
            ".." => {
                if parts.pop().is_none() {
                    return Err(format!("Path is outside the project: {rel}"));
                }
            }
            p => parts.push(p),
        }
    }
    let p = parts.join("/");
    let drive = p.len() >= 2 && p.as_bytes()[0].is_ascii_alphabetic() && p.as_bytes()[1] == b':';
    if absolute || drive {
        return Err(format!("Path is outside the project: {rel}"));
    }
    Ok(p)
}

fn join_rel(parent: &str, name: &str) -> String {
    if parent.is_empty() {
        name.to_string()
    } else {
        format!("{parent}/{name}")
    }
}

/// New empty file or folder. If the name exists, nothing is created.
pub fn create_entry(root: &Path, parent: &str, name: &str, dir: bool) -> FileOpResult {
    let run = || -> Result<FileOpResult, String> {
        let base = clean_rel(parent)?;
        if let Some(bad) = name_error(name) {
            return Ok(FileOpResult::err(bad));
        }
        let rel = join_rel(&base, name);
        if let Some(b) = block(&base, "create").or_else(|| block(&rel, "create")) {
            return Ok(FileOpResult::err(format!(
                "Nothing can be created here. {b}"
            )));
        }
        let parent_abs = resolve_inside(root, if base.is_empty() { "." } else { &base })?;
        if !fs::metadata(&parent_abs)
            .map_err(|e| e.to_string())?
            .is_dir()
        {
            return Ok(FileOpResult::err(format!("{base} is not a folder.")));
        }
        let abs = resolve_inside(root, &rel)?;
        // create_new / create_dir: a name that appears at the same moment fails instead of being overwritten
        let made = if dir {
            fs::create_dir(&abs)
        } else {
            OpenOptions::new()
                .write(true)
                .create_new(true)
                .open(&abs)
                .map(drop)
        };
        match made {
            Ok(()) => Ok(FileOpResult::ok(rel)),
            Err(e) if e.kind() == ErrorKind::AlreadyExists => {
                Ok(FileOpResult::err(format!("“{name}” already exists there.")))
            }
            Err(e) => Err(e.to_string()),
        }
    };
    run().unwrap_or_else(FileOpResult::err)
}

/// Renames in the same folder. If the new name exists, everything stays as it is. Changing only the case works.
pub fn rename_entry(root: &Path, rel: &str, name: &str) -> FileOpResult {
    let run = || -> Result<FileOpResult, String> {
        let from = clean_rel(rel)?;
        if let Some(b) = block(&from, "rename") {
            return Ok(FileOpResult::err(format!("{from} cannot be renamed. {b}")));
        }
        if let Some(bad) = name_error(name) {
            return Ok(FileOpResult::err(bad));
        }
        let (dir, old) = from.rsplit_once('/').unwrap_or(("", &from));
        let to = join_rel(dir, name);
        if name == old {
            return Ok(FileOpResult::ok(from));
        }
        if let Some(b) = block(&to, "create") {
            return Ok(FileOpResult::err(format!(
                "This name is not allowed here. {b}"
            )));
        }
        let abs = resolve_inside(root, &from)?;
        if fs::symlink_metadata(&abs)
            .map_err(|e| e.to_string())?
            .file_type()
            .is_symlink()
        {
            return Ok(FileOpResult::err("Links cannot be renamed here."));
        }
        let target = resolve_inside(root, &to)?;
        // Windows and macOS do not tell upper and lower case apart: "Part.py" to "part.py" finds itself as existing
        let case_only = name.to_lowercase() == old.to_lowercase();
        if !case_only && fs::symlink_metadata(&target).is_ok() {
            return Ok(FileOpResult::err(format!("“{name}” already exists there.")));
        }
        fs::rename(&abs, &target).map_err(|e| e.to_string())?;
        Ok(FileOpResult::ok(to))
    };
    run().unwrap_or_else(FileOpResult::err)
}

/// Moves to the trash (`trash` is the platform's trash call). If that fails nothing is deleted: the file tree has no
/// permanent delete (nothing is deleted silently).
pub fn trash_entry(
    root: &Path,
    rel: &str,
    trash: impl FnOnce(&Path) -> Result<(), String>,
) -> FileOpResult {
    let run = || -> Result<FileOpResult, String> {
        let p = clean_rel(rel)?;
        if let Some(b) = block(&p, "delete") {
            return Ok(FileOpResult::err(format!("{p} cannot be deleted. {b}")));
        }
        let abs = resolve_inside(root, &p)?;
        fs::symlink_metadata(&abs).map_err(|e| e.to_string())?;
        if let Err(e) = trash(&abs) {
            return Ok(FileOpResult::err(format!(
                "Could not move {p} to the Recycle Bin, nothing was deleted: {e}"
            )));
        }
        Ok(FileOpResult::ok(p))
    };
    run().unwrap_or_else(FileOpResult::err)
}

/// Checks a path for showing or opening and returns the absolute path.
pub fn entry_path(root: &Path, rel: &str, for_open: bool) -> Result<PathBuf, String> {
    let p = clean_rel(rel)?;
    let abs = resolve_inside(root, if p.is_empty() { "." } else { &p })?;
    let st = fs::metadata(&abs).map_err(|e| e.to_string())?;
    if for_open && st.is_file() && runnable(&p) {
        let base = p.rsplit('/').next().unwrap_or(&p);
        return Err(format!(
            "{base} could start a program when opened. LazyCAD does not open such files, “Show in Explorer” works."
        ));
    }
    Ok(abs)
}

/// Saves a markup image to `.soma/feedback/` (E16). It is not in Git (E11) but travels with the ZIP. The name carries
/// date and time (`when`: local time as `(year, month, day, hour, minute)`), a tie gets `-2`. Nothing is overwritten.
pub fn save_feedback_image(
    root: &Path,
    png: &[u8],
    when: (i32, u32, u32, u32, u32),
) -> FileOpResult {
    if png.len() < PNG_SIGNATURE.len() || png[..8] != PNG_SIGNATURE {
        return FileOpResult::err("This is not a PNG image.");
    }
    if png.len() > MAX_FEEDBACK_BYTES {
        return FileOpResult::err("The image is larger than 64 MB.");
    }
    let (y, mo, d, h, mi) = when;
    let stem = format!("markup-{y}{mo:02}{d:02}-{h:02}{mi:02}");
    let run = || -> Result<FileOpResult, String> {
        fs::create_dir_all(resolve_inside(root, ".soma/feedback")?).map_err(|e| e.to_string())?;
        for i in 1.. {
            let rel = format!(
                ".soma/feedback/{stem}{}.png",
                if i > 1 {
                    format!("-{i}")
                } else {
                    String::new()
                }
            );
            match OpenOptions::new()
                .write(true)
                .create_new(true)
                .open(resolve_inside(root, &rel)?)
            {
                Ok(mut f) => {
                    f.write_all(png).map_err(|e| e.to_string())?;
                    return Ok(FileOpResult::ok(rel));
                }
                Err(e) if e.kind() == ErrorKind::AlreadyExists && i <= 999 => {}
                Err(e) => return Err(e.to_string()),
            }
        }
        unreachable!("the loop returns")
    };
    run().unwrap_or_else(FileOpResult::err)
}

#[derive(Debug, Default, Clone, PartialEq, Eq)]
pub struct WriteResult {
    pub ok: bool,
    pub error: Option<String>,
    pub conflict: bool,
    /// The content on disk when there is a conflict.
    pub disk: Option<String>,
    pub backup: Option<PathBuf>,
}

/// Writes a file from the editor. Agent and user work on the same files: if the content on disk differs from `base`
/// (the state the editor last read or wrote), nothing is written and the conflict is reported. With `force` it writes
/// anyway, and the version on disk goes to `backup_dir` first.
pub fn write_project_text(
    root: &Path,
    rel: &str,
    text: &str,
    base: Option<&str>,
    force: bool,
    backup_dir: &Path,
) -> WriteResult {
    let run = || -> Result<WriteResult, String> {
        let abs = resolve_inside(root, rel)?;
        let parent = fs::canonicalize(abs.parent().ok_or("No parent folder.")?)
            .map_err(|e| e.to_string())?;
        let real_root = fs::canonicalize(root).map_err(|e| e.to_string())?;
        let clean = parent
            .join(abs.file_name().unwrap_or_default())
            .strip_prefix(&real_root)
            .map_or_else(
                |_| rel.to_string(),
                |p| p.to_string_lossy().replace('\\', "/"),
            );
        if let Some(locked) = read_only_reason(clean).ok().flatten() {
            return Ok(WriteResult {
                error: Some(format!("{rel} cannot be edited here. {locked}")),
                ..Default::default()
            });
        }
        let disk = match fs::read(&abs) {
            Ok(b) => Some(String::from_utf8_lossy(&b).into_owned()),
            Err(e) if e.kind() == ErrorKind::NotFound => None,
            Err(e) => return Err(e.to_string()),
        };
        if disk.as_deref() != base && !force {
            return Ok(WriteResult {
                conflict: true,
                disk,
                ..Default::default()
            });
        }
        let backup = match (&disk, force) {
            (Some(d), true) if d != text => {
                Some(backup_text(backup_dir, rel, d).map_err(|e| e.to_string())?)
            }
            _ => None,
        };
        // A side file first, then rename: a build never reads a half-written file. If another program holds the
        // file open (Windows) the rename fails and the file is written directly.
        let tmp = PathBuf::from(format!("{}.soma-tmp", abs.display()));
        if fs::write(&tmp, text)
            .and_then(|()| fs::rename(&tmp, &abs))
            .is_err()
        {
            let _ = fs::remove_file(&tmp);
            fs::write(&abs, text).map_err(|e| e.to_string())?;
        }
        Ok(WriteResult {
            ok: true,
            backup,
            ..Default::default()
        })
    };
    run().unwrap_or_else(|e| WriteResult {
        error: Some(e),
        ..Default::default()
    })
}

/// Stores a text as a backup (name with time stamp and path) and returns the path. Nothing is overwritten.
pub fn backup_text(backup_dir: &Path, rel: &str, text: &str) -> io::Result<PathBuf> {
    fs::create_dir_all(backup_dir)?;
    let stamp = iso_stamp();
    let name: String = rel
        .chars()
        .map(|c| {
            if matches!(c, '\\' | '/' | ':' | '*' | '?' | '"' | '<' | '>' | '|') {
                '_'
            } else {
                c
            }
        })
        .collect();
    for i in 1..=99 {
        let file = backup_dir.join(format!(
            "{stamp}{}-{name}",
            if i > 1 {
                format!("-{i}")
            } else {
                String::new()
            }
        ));
        match OpenOptions::new().write(true).create_new(true).open(&file) {
            Ok(mut f) => {
                f.write_all(text.as_bytes())?;
                return Ok(file);
            }
            Err(e) if e.kind() == ErrorKind::AlreadyExists => {}
            Err(e) => return Err(e),
        }
    }
    Err(io::Error::new(
        ErrorKind::AlreadyExists,
        "too many backups with the same time stamp",
    ))
}

// ---- listing ---------------------------------------------------------------------------------

/// Locale-aware sort in the original (`localeCompare`); here case-insensitive, then by code point.
fn name_order(a: &str, b: &str) -> std::cmp::Ordering {
    a.to_lowercase()
        .cmp(&b.to_lowercase())
        .then_with(|| a.cmp(b))
}

pub fn list_files(root: &Path) -> Vec<FileNode> {
    fn walk(dir: &Path, rel: &str, depth: usize, count: &mut usize) -> Vec<FileNode> {
        if depth > MAX_DEPTH || *count > MAX_ENTRIES {
            return Vec::new();
        }
        let Ok(entries) = fs::read_dir(dir) else {
            return Vec::new();
        };
        let mut nodes = Vec::new();
        for e in entries.flatten() {
            let name = e.file_name().to_string_lossy().into_owned();
            let Ok(ty) = e.file_type() else { continue };
            if HIDDEN.contains(&name.as_str()) || ty.is_symlink() {
                continue;
            }
            *count += 1;
            let child = if rel.is_empty() {
                name.clone()
            } else {
                format!("{rel}/{name}")
            };
            nodes.push(if ty.is_dir() {
                let children = walk(&dir.join(&name), &child, depth + 1, count);
                FileNode {
                    name,
                    path: child,
                    dir: true,
                    children,
                }
            } else {
                FileNode {
                    name,
                    path: child,
                    dir: false,
                    children: Vec::new(),
                }
            });
        }
        nodes.sort_by(|a, b| b.dir.cmp(&a.dir).then_with(|| name_order(&a.name, &b.name)));
        nodes
    }
    let mut count = 0;
    let mut nodes = walk(root, "", 0, &mut count);
    // From .soma/ only two folders come along, the rest is intermediate state and the project's environment
    // (thousands of files). Markups (E16) newest first (the name starts with date and time); copies of skills (E17).
    if !fs::symlink_metadata(root.join(".soma")).is_ok_and(|m| m.is_dir()) {
        return nodes;
    }
    for (name, newest_first) in [("feedback", true), ("skills", false)] {
        let dir = root.join(".soma").join(name);
        if !fs::symlink_metadata(&dir).is_ok_and(|m| m.is_dir()) {
            continue;
        }
        let mut children = walk(&dir, &format!(".soma/{name}"), 1, &mut count);
        if newest_first {
            children.reverse();
        }
        nodes.push(FileNode {
            name: name.into(),
            path: format!(".soma/{name}"),
            dir: true,
            children,
        });
    }
    nodes
}

#[cfg(test)]
mod tests {
    use super::*;

    fn project() -> tempfile::TempDir {
        let d = tempfile::tempdir().unwrap();
        fs::write(d.path().join("model.py"), "x").unwrap();
        d
    }

    #[test]
    fn names() {
        assert!(name_error("part.py").is_none());
        assert_eq!(name_error("  ").unwrap(), "The name is empty.");
        assert_eq!(
            name_error(" a").unwrap(),
            "The name starts or ends with a space."
        );
        assert!(name_error("a/b").unwrap().starts_with("These characters"));
        assert_eq!(
            name_error("a.").unwrap(),
            "The name must not end with a dot."
        );
        assert_eq!(
            name_error("CON.txt").unwrap(),
            "“CON.txt” is a reserved name on Windows."
        );
        assert!(name_error("com1").is_some() && name_error("com10").is_none());
        assert_eq!(
            name_error(&"a".repeat(201)).unwrap(),
            "The name is too long."
        );
    }

    #[test]
    fn create_rename_and_the_rules() {
        let d = project();
        let r = create_entry(d.path(), "", "parts", true);
        assert_eq!(r.path.as_deref(), Some("parts"));
        assert!(create_entry(d.path(), "parts", "a.py", false).ok);
        assert_eq!(
            create_entry(d.path(), "parts", "a.py", false)
                .error
                .unwrap(),
            "“a.py” already exists there."
        );
        assert!(
            create_entry(d.path(), "", "output", true)
                .error
                .unwrap()
                .starts_with("Nothing can be created here.")
        );
        assert!(
            create_entry(d.path(), "../x", "a", false)
                .error
                .unwrap()
                .starts_with("Path is outside")
        );
        assert_eq!(
            rename_entry(d.path(), "parts/a.py", "b.py").path.as_deref(),
            Some("parts/b.py")
        );
        assert!(
            rename_entry(d.path(), "model.py", "m.py")
                .error
                .unwrap()
                .contains("fixed entry point")
        );
        assert!(
            rename_entry(d.path(), "parts", "x")
                .error
                .unwrap()
                .contains("looks for this folder")
        );
        assert_eq!(
            rename_entry(d.path(), "parts/b.py", "B.py").path.as_deref(),
            Some("parts/B.py")
        );
        let t = trash_entry(d.path(), "parts/B.py", |_| Err("no trash".into()));
        assert!(t.error.unwrap().ends_with("nothing was deleted: no trash"));
        assert!(d.path().join("parts/B.py").exists());
        let mut trashed = None;
        assert!(
            trash_entry(d.path(), "parts/B.py", |p| {
                trashed = Some(p.to_path_buf());
                Ok(())
            })
            .ok
        );
        assert!(trashed.is_some());
        assert!(
            trash_entry(d.path(), "model.py", |_| Ok(()))
                .error
                .unwrap()
                .contains("cannot be deleted")
        );
    }

    #[test]
    fn opening_never_starts_programs() {
        let d = project();
        fs::write(d.path().join("run.bat"), "x").unwrap();
        fs::write(d.path().join("a.step"), "x").unwrap();
        assert!(
            entry_path(d.path(), "run.bat", true)
                .unwrap_err()
                .contains("could start a program")
        );
        assert!(entry_path(d.path(), "run.bat", false).is_ok());
        assert!(entry_path(d.path(), "a.step", true).is_ok());
        assert!(entry_path(d.path(), "model.py", true).is_err());
    }

    #[test]
    fn feedback_images() {
        let d = project();
        let mut png = PNG_SIGNATURE.to_vec();
        png.extend([1, 2, 3]);
        let when = (2026, 12, 3, 9, 5);
        assert_eq!(
            save_feedback_image(d.path(), &png, when).path.unwrap(),
            ".soma/feedback/markup-20261203-0905.png"
        );
        assert_eq!(
            save_feedback_image(d.path(), &png, when).path.unwrap(),
            ".soma/feedback/markup-20261203-0905-2.png"
        );
        assert_eq!(
            save_feedback_image(d.path(), b"nope", when).error.unwrap(),
            "This is not a PNG image."
        );
    }

    #[test]
    fn editor_save_detects_conflicts() {
        let d = project();
        let backups = d.path().join("bk");
        let p = d.path();
        assert!(write_project_text(p, "model.py", "y", Some("x"), false, &backups).ok);
        let conflict = write_project_text(p, "model.py", "z", Some("x"), false, &backups);
        assert!(conflict.conflict && conflict.disk.as_deref() == Some("y"));
        let forced = write_project_text(p, "model.py", "z", Some("x"), true, &backups);
        assert!(forced.ok);
        assert_eq!(fs::read_to_string(forced.backup.unwrap()).unwrap(), "y");
        assert_eq!(fs::read_to_string(p.join("model.py")).unwrap(), "z");
        let locked = write_project_text(p, "AGENTS.md", "a", None, false, &backups);
        assert!(
            locked
                .error
                .unwrap()
                .contains("cannot be edited here. Managed by the app")
        );
        assert!(write_project_text(p, "new.py", "n", None, false, &backups).ok);
        assert!(
            write_project_text(p, "../out.py", "n", None, false, &backups)
                .error
                .is_some()
        );
        assert!(!p.join("model.py.soma-tmp").exists());
    }

    #[test]
    fn import_keeps_existing_names() {
        let d = project();
        let src = tempfile::tempdir().unwrap();
        fs::write(src.path().join("a.csv"), "1").unwrap();
        fs::create_dir_all(src.path().join("set/.git")).unwrap();
        fs::write(src.path().join("set/x.txt"), "x").unwrap();
        fs::write(src.path().join("set/.git/HEAD"), "x").unwrap();
        let sources = [src.path().join("a.csv"), src.path().join("set")];
        let first = import_inputs(d.path(), &sources);
        assert_eq!(first.files, ["inputs/a.csv", "inputs/set/"]);
        assert_eq!(first.errors, ["set/.git: its own Git history, not copied."]);
        let second = import_inputs(d.path(), &sources);
        assert_eq!(second.files, ["inputs/a (2).csv", "inputs/set (2)/"]);
        assert!(!d.path().join("inputs/set/.git").exists());
        assert_eq!(
            import_inputs(d.path(), &[src.path().join("missing")])
                .errors
                .len(),
            1
        );
    }

    #[test]
    fn listing_hides_internals_and_adds_two_soma_folders() {
        let d = project();
        for f in [
            "parts/b.py",
            "parts/a.py",
            ".soma/feedback/m1.png",
            ".soma/feedback/m2.png",
            ".soma/skills/s.md",
            ".soma/env/x",
            "venv/y",
        ] {
            let p = d.path().join(f);
            fs::create_dir_all(p.parent().unwrap()).unwrap();
            fs::write(p, "x").unwrap();
        }
        let tree = list_files(d.path());
        let names: Vec<&str> = tree.iter().map(|n| n.name.as_str()).collect();
        assert_eq!(names, ["parts", "model.py", "feedback", "skills"]);
        let parts: Vec<&str> = tree[0].children.iter().map(|n| n.name.as_str()).collect();
        assert_eq!(parts, ["a.py", "b.py"]);
        let fb: Vec<&str> = tree[2].children.iter().map(|n| n.name.as_str()).collect();
        assert_eq!(fb, ["m2.png", "m1.png"], "newest first");
    }
}
