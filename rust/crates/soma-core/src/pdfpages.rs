//! PDF pages as pictures for the PDF view of the file tree (`pdfview.ts`). The Electron app uses Chromium's PDF viewer; here
//! the project's Python draws a page with `pypdfium2` (it is in `requirements-base.txt`, which is also what `soma drawing`
//! needs), the app shows the PNG. If the module is missing the caller gets the reason and offers the system viewer.

use std::path::{Path, PathBuf};
use std::process::Command;

/// One rendered page.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Page {
    pub png: PathBuf,
    /// Pages in the document.
    pub pages: usize,
}

const SCRIPT: &str = "import sys\n\
import pypdfium2 as pdfium\n\
doc = pdfium.PdfDocument(sys.argv[1])\n\
n = len(doc)\n\
i = max(0, min(n - 1, int(sys.argv[3])))\n\
doc[i].render(scale=float(sys.argv[4])).to_pil().save(sys.argv[2])\n\
print(n)\n";

/// Where a page of `pdf` is kept: the name carries the file's size and time so an edited PDF gets a new picture.
pub fn page_path(cache: &Path, pdf: &Path, page: usize, scale: f32) -> PathBuf {
    let (t, len) = crate::treeview::file_stamp(pdf);
    let stem = pdf
        .file_stem()
        .map(|s| s.to_string_lossy().into_owned())
        .unwrap_or_default();
    let safe: String = stem
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() { c } else { '_' })
        .collect();
    cache.join(format!(
        "{safe}-{t}-{len}-p{page}-x{}.png",
        (scale * 100.0).round() as i64
    ))
}

/// Draws page `page` (0 based, clamped to the document) at `scale` (1.0 is 72 dpi). A picture that is already there is used.
pub fn render_page(
    python: &Path,
    pdf: &Path,
    cache: &Path,
    page: usize,
    scale: f32,
) -> Result<Page, String> {
    std::fs::create_dir_all(cache).map_err(|e| e.to_string())?;
    let out = page_path(cache, pdf, page, scale);
    let mut cmd = Command::new(python);
    cmd.arg("-c")
        .arg(SCRIPT)
        .arg(pdf)
        .arg(&out)
        .arg(page.to_string())
        .arg(format!("{scale}"));
    let o = cmd
        .output()
        .map_err(|e| format!("Python could not start: {e}"))?;
    if !o.status.success() {
        let err = String::from_utf8_lossy(&o.stderr);
        let last = err
            .lines()
            .rev()
            .find(|l| !l.trim().is_empty())
            .unwrap_or("no details");
        return Err(if err.contains("No module named") {
            "The PDF page could not be drawn: the project's Python has no pypdfium2.".to_string()
        } else {
            format!("The PDF page could not be drawn: {last}")
        });
    }
    let pages = String::from_utf8_lossy(&o.stdout)
        .trim()
        .parse()
        .unwrap_or(1);
    if !out.is_file() {
        return Err("The PDF page could not be drawn: no picture was written.".into());
    }
    Ok(Page { png: out, pages })
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    /// A stand-in for Python: writes the "picture" (the fourth argument) and prints a page count.
    fn fake_python(dir: &Path, ok: bool) -> PathBuf {
        let p = dir.join("py.sh");
        let body = if ok {
            "#!/bin/sh\necho png > \"$4\"\necho 7\n"
        } else {
            "#!/bin/sh\necho \"ModuleNotFoundError: No module named 'pypdfium2'\" >&2\nexit 1\n"
        };
        std::fs::write(&p, body).unwrap();
        std::fs::set_permissions(&p, std::fs::Permissions::from_mode(0o755)).unwrap();
        p
    }

    #[test]
    fn a_page_is_drawn_and_its_count_read() {
        let d = tempfile::tempdir().unwrap();
        let pdf = d.path().join("sheet 1.pdf");
        std::fs::write(&pdf, "%PDF").unwrap();
        let r = render_page(
            &fake_python(d.path(), true),
            &pdf,
            &d.path().join("cache"),
            2,
            1.5,
        )
        .unwrap();
        assert_eq!(r.pages, 7);
        assert!(r.png.is_file());
        assert!(r.png.to_string_lossy().contains("p2-x150"));
    }

    #[test]
    fn a_missing_module_is_explained() {
        let d = tempfile::tempdir().unwrap();
        let pdf = d.path().join("a.pdf");
        std::fs::write(&pdf, "%PDF").unwrap();
        let e = render_page(
            &fake_python(d.path(), false),
            &pdf,
            &d.path().join("c"),
            0,
            1.0,
        )
        .unwrap_err();
        assert!(e.contains("pypdfium2"), "{e}");
    }
}
