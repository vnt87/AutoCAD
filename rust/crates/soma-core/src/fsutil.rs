//! Small file helpers shared by the modules (`writeAtomic` of `app/src/main/skills.ts`).

use std::fs::{self, OpenOptions};
use std::io::{self, Write};
use std::path::Path;
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::{SystemTime, UNIX_EPOCH};

static COUNTER: AtomicU64 = AtomicU64::new(0);

/// Writes text atomically: a side file first, then a rename. The side file has its own name per write and is created
/// exclusively (never opens an existing file), so two writes at once do not share one, and an error removes only ours.
pub fn write_atomic(file: &Path, text: &str) -> io::Result<()> {
    if let Some(parent) = file.parent() {
        fs::create_dir_all(parent)?;
    }
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |d| d.as_nanos());
    let n = COUNTER.fetch_add(1, Ordering::Relaxed);
    let tmp = file.with_file_name(format!(
        "{}.soma-tmp-{}-{nanos}-{n}",
        file.file_name()
            .map_or_else(String::new, |s| s.to_string_lossy().into_owned()),
        std::process::id()
    ));
    let mut f = OpenOptions::new().write(true).create_new(true).open(&tmp)?;
    let result = f
        .write_all(text.as_bytes())
        .and_then(|()| drop_and_rename(f, &tmp, file));
    if result.is_err() {
        let _ = fs::remove_file(&tmp);
    }
    result
}

fn drop_and_rename(f: fs::File, tmp: &Path, file: &Path) -> io::Result<()> {
    drop(f);
    fs::rename(tmp, file)
}

/// The current UTC time as `(year, month, day, hour, minute, second, millisecond)`.
fn utc_now() -> (i64, i64, i64, i64, i64, i64, u32) {
    let d = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default();
    let secs = d.as_secs() as i64;
    let (y, m, day) = crate::zipio::civil_from_days(secs.div_euclid(86400));
    let rem = secs.rem_euclid(86400);
    (
        y,
        m,
        day,
        rem / 3600,
        rem % 3600 / 60,
        rem % 60,
        d.subsec_millis(),
    )
}

/// The current UTC time as `(year, month, day, hour, minute)`, for file names that carry the time (markups).
pub fn now_parts_utc() -> (i32, u32, u32, u32, u32) {
    let (y, m, d, h, mi, _, _) = utc_now();
    (y as i32, m as u32, d as u32, h as u32, mi as u32)
}

/// A sortable UTC time stamp for file names, in the style of `toISOString()` with `:` and `.` replaced by `-`.
pub fn iso_stamp() -> String {
    let (y, m, d, h, mi, s, ms) = utc_now();
    format!("{y:04}-{m:02}-{d:02}T{h:02}-{mi:02}-{s:02}-{ms:03}Z")
}

/// The current time as `Date.prototype.toISOString()` writes it: `2026-12-03T00:00:00.000Z`.
pub fn iso_now() -> String {
    let (y, m, d, h, mi, s, ms) = utc_now();
    format!("{y:04}-{m:02}-{d:02}T{h:02}:{mi:02}:{s:02}.{ms:03}Z")
}

/// JS `String.prototype.trim`: white space and line terminators of ECMAScript (Rust's `trim` differs at U+0085, U+FEFF).
pub fn js_trim(s: &str) -> &str {
    s.trim_matches(|c| {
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
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn writes_and_replaces() {
        let d = tempfile::tempdir().unwrap();
        let f = d.path().join("a/b.json");
        write_atomic(&f, "one").unwrap();
        write_atomic(&f, "two").unwrap();
        assert_eq!(fs::read_to_string(&f).unwrap(), "two");
        assert_eq!(
            fs::read_dir(f.parent().unwrap()).unwrap().count(),
            1,
            "no side files left"
        );
    }

    #[test]
    fn time_stamps_have_the_js_shapes() {
        let now = iso_now();
        assert_eq!(now.len(), 24);
        assert!(now.starts_with("20") && now.as_bytes()[10] == b'T' && now.ends_with('Z'));
        assert_eq!(iso_stamp().len(), 24);
        assert!(!iso_stamp().contains([':', '.']));
    }

    #[test]
    fn trims_like_js() {
        assert_eq!(js_trim("\u{feff} x\u{a0}"), "x");
        assert_eq!(js_trim("\u{85}x"), "\u{85}x");
    }
}
