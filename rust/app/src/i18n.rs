//! The interface language: English or Vietnamese, chosen in Settings (`appearance.language`), never from the system.
//!
//! English text is the key: `tr("Open file ...")` returns the Vietnamese text from `i18n_vi.rs` when the language is Vietnamese
//! and the key itself otherwise (also for a text nobody has translated yet, so a missing entry is harmless). Texts with values
//! use `tf!("{} parts", n)`: the template is looked up, then each `{}` is replaced in order. Numbers with their own format go
//! in as strings (`tf!("{} mm", format!("{:.1}", x))`), so the templates only ever hold plain `{}`.
//!
//! Brand and technical names (LazyCAD, STEP, CadQuery, Git, Python, the agents) are not translated.

use std::collections::HashMap;
use std::fmt::Display;
use std::sync::LazyLock;
use std::sync::atomic::{AtomicBool, Ordering};

static VI: AtomicBool = AtomicBool::new(false);

pub fn set_vi(on: bool) {
    VI.store(on, Ordering::Relaxed);
}

pub fn vi() -> bool {
    VI.load(Ordering::Relaxed)
}

/// The language code as stored in settings.json.
pub fn code() -> &'static str {
    if vi() { "vi" } else { "en" }
}

static TABLE: LazyLock<HashMap<&'static str, &'static str>> =
    LazyLock::new(|| crate::i18n_vi::TABLE.iter().copied().collect());

/// The text in the current language. Works for any `&str`, so lists built from data (tab names, labels from soma-core) can use it.
pub fn tr(s: &str) -> &str {
    tr_in(vi(), s)
}

/// `tr` for a given language, so tests need not touch the process-wide setting.
fn tr_in(vi: bool, s: &str) -> &str {
    if !vi {
        return s;
    }
    TABLE.get(s).copied().unwrap_or(s)
}

/// Key and mouse labels of the shortcut lists (`Shift`, `left drag`, `Shift or Ctrl + right drag`): each known word is translated.
pub fn tr_keys(s: &str) -> String {
    if !vi() {
        return s.to_string();
    }
    let mut out = tr(s).to_string();
    for (en, vi) in [
        ("left drag", "kéo chuột trái"),
        ("middle drag", "kéo chuột giữa"),
        ("right drag", "kéo chuột phải"),
        ("wheel", "con lăn"),
        (" or ", " hoặc "),
    ] {
        out = out.replace(en, vi);
    }
    out
}

/// The English plural ending for `n` things ("" for one, "s" otherwise); Vietnamese has none. Use it for the `{}` after a noun:
/// `tf!("{} part{}", n, s(n))`.
pub fn s(n: usize) -> &'static str {
    if vi() || n == 1 { "" } else { "s" }
}

/// Replaces each `{}` of the (already translated) template with the next argument.
pub fn fill(template: &str, args: &[&dyn Display]) -> String {
    let mut out = String::with_capacity(template.len() + 16);
    let mut rest = template;
    let mut next = args.iter();
    while let Some(i) = rest.find("{}") {
        out.push_str(&rest[..i]);
        match next.next() {
            Some(a) => out.push_str(&a.to_string()),
            None => out.push_str("{}"),
        }
        rest = &rest[i + 2..];
    }
    out.push_str(rest);
    out
}

/// A translated text with values: `tf!("Up to {} tabs open", max)`.
#[macro_export]
macro_rules! tf {
    ($tpl:literal $(, $arg:expr)* $(,)?) => {
        $crate::i18n::fill($crate::i18n::tr($tpl), &[$(&$arg as &dyn ::std::fmt::Display),*])
    };
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn english_is_the_key_and_unknown_texts_pass_through() {
        assert_eq!(tr_in(false, "Settings"), "Settings");
        assert_eq!(
            tr_in(true, "A text nobody translated"),
            "A text nobody translated"
        );
        assert_eq!(tr_in(true, "Settings"), "Cài đặt");
    }

    #[test]
    fn values_fill_in_order() {
        assert_eq!(fill("{} of {} parts", &[&3, &"14"]), "3 of 14 parts");
        assert_eq!(fill("no values", &[]), "no values");
        assert_eq!(fill("{} {}", &[&1]), "1 {}");
    }

    #[test]
    fn every_translation_keeps_its_placeholders() {
        let mut seen = std::collections::HashSet::new();
        for (en, vi) in crate::i18n_vi::TABLE {
            assert!(!vi.trim().is_empty(), "empty translation of {en:?}");
            assert!(seen.insert(*en), "duplicate key {en:?}");
            assert_eq!(
                en.matches("{}").count(),
                vi.matches("{}").count(),
                "placeholders differ in {en:?}"
            );
        }
    }

    /// Every text wrapped in `tr("...")` or `tf!("...")` in the sources has a Vietnamese entry, so a new label cannot ship
    /// untranslated by accident. Texts that go to the agent or to logs and stay English are listed in `ENGLISH_ON_PURPOSE`.
    #[test]
    fn every_wrapped_text_is_translated() {
        // Sent to the agent (its input box), shown in the language of the agent, not of the window
        const ENGLISH_ON_PURPOSE: &[&str] = &[
            "Make the main dimensions of the model adjustable with param(), so I can change them in the Parameters panel. ",
            "Please continue where you stopped.",
            "Switch to English",
            "Chuyển sang tiếng Việt",
            "English",
            "Tiếng Việt",
            "LazyCAD AI",
            "LazyCAD",
            "Terminal {}",
            "Terminal",
            "Ctrl B",
            "Camera",
            "DXF ...",
            "PDF ...",
            "PDF",
            "LazyCAD {}",
            "{} mm ({} in)",
            "{}{}",
            "{}, {} KB",
            "FEM",
            "Agent",
            "video",
            "{} ({}.md)",
        ];
        // The source holds the escapes as typed (`\\u{b7}`, `\\"`), the table the characters
        fn unescape(raw: &str) -> String {
            let mut out = String::new();
            let mut it = raw.chars().peekable();
            while let Some(c) = it.next() {
                if c != '\\' {
                    out.push(c);
                    continue;
                }
                match it.next() {
                    Some('u') => {
                        let hex: String = it.by_ref().skip(1).take_while(|c| *c != '}').collect();
                        out.extend(u32::from_str_radix(&hex, 16).ok().and_then(char::from_u32));
                    }
                    Some('n') => out.push('\n'),
                    Some('r') => out.push('\r'),
                    Some(o) => out.push(o),
                    None => {}
                }
            }
            out
        }
        fn walk(dir: &std::path::Path, out: &mut Vec<std::path::PathBuf>) {
            for e in std::fs::read_dir(dir).unwrap().flatten() {
                let p = e.path();
                if p.is_dir() {
                    walk(&p, out);
                } else if p.extension().is_some_and(|x| x == "rs") {
                    out.push(p);
                }
            }
        }
        let mut files = Vec::new();
        walk(
            &std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("src"),
            &mut files,
        );
        let table: std::collections::HashSet<&str> =
            crate::i18n_vi::TABLE.iter().map(|(k, _)| *k).collect();
        let mut missing = Vec::new();
        for f in files {
            let name = f.file_name().unwrap().to_string_lossy().to_string();
            if name == "i18n.rs" || name == "i18n_vi.rs" {
                continue;
            }
            let text = std::fs::read_to_string(&f).unwrap();
            // only the code before the tests of the file
            let code = text.split("#[cfg(test)]").next().unwrap();
            for marker in ["i18n::tr(\"", "tf!(\""] {
                let mut rest = code;
                while let Some(i) = rest.find(marker) {
                    rest = &rest[i + marker.len()..];
                    let mut end = 0;
                    let b = rest.as_bytes();
                    while end < b.len() && b[end] != b'"' {
                        end += if b[end] == b'\\' { 2 } else { 1 };
                    }
                    let key = unescape(&rest[..end]);
                    let key = key.as_str();
                    if !table.contains(key) && !ENGLISH_ON_PURPOSE.contains(&key) {
                        missing.push(format!("{name}: {key}"));
                    }
                }
            }
        }
        assert!(
            missing.is_empty(),
            "no Vietnamese text for:\n{}",
            missing.join("\n")
        );
    }
}
