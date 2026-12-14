//! The pictures of the Help page. The guide (`resources/skills/soma-app.md`) points at them as `../help/<name>.png`, which
//! is right for the copy in a project but not for the app: its markdown view loads only web addresses, so a local picture
//! would stay empty. The text is cut at the picture lines instead: the parts between are shown as markdown, the pictures
//! come from the app's own `help/` folder with a caption under each, as in the Electron help (`help.ts`).

use super::*;
use crate::theme::{LINE, S2, TX3, c};
use gpui::ObjectFit;
use std::path::PathBuf;

/// One piece of a help section.
#[derive(Debug, PartialEq, Eq)]
pub enum Piece {
    Text(String),
    Image { alt: String, name: String },
}

/// The picture files the guide may use: lower case letters, digits and dashes, `.png` (as `HELP_IMAGE` in shared/help.ts).
fn valid_name(n: &str) -> bool {
    let stem = n.strip_suffix(".png").unwrap_or("");
    let mut ch = stem.chars();
    stem.len() <= 41
        && ch
            .next()
            .is_some_and(|c| c.is_ascii_lowercase() || c.is_ascii_digit())
        && ch.all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
}

/// `![alt](../help/name.png)` alone on a line.
fn image_line(line: &str) -> Option<(String, String)> {
    let t = line.trim();
    let rest = t.strip_prefix("![")?;
    let (alt, rest) = rest.split_once("](")?;
    let url = rest.strip_suffix(')')?;
    let name = url.strip_prefix("../help/")?;
    valid_name(name).then(|| (alt.to_string(), name.to_string()))
}

/// Cuts a section's markdown into text and picture pieces, in order.
pub fn split_pieces(text: &str) -> Vec<Piece> {
    let mut out = Vec::new();
    let mut buf = String::new();
    for line in text.lines() {
        if let Some((alt, name)) = image_line(line) {
            if !buf.trim().is_empty() {
                out.push(Piece::Text(std::mem::take(&mut buf)));
            }
            buf.clear();
            out.push(Piece::Image { alt, name });
        } else {
            buf.push_str(line);
            buf.push('\n');
        }
    }
    if !buf.trim().is_empty() {
        out.push(Piece::Text(buf));
    }
    out
}

/// Where the guide's pictures are: `help/` of the resources.
fn help_dir() -> PathBuf {
    crate::platform::resources_dir().join("help")
}

impl SomaApp {
    /// A help section as markdown with its pictures.
    pub(super) fn help_body(
        &mut self,
        section: usize,
        text: String,
        window: &mut Window,
        cx: &mut Context<Self>,
    ) -> AnyElement {
        let mut col = div().flex().flex_col().gap_2().w_full();
        for (i, piece) in split_pieces(&text).into_iter().enumerate() {
            match piece {
                Piece::Text(t) => {
                    col = col.child(TextView::markdown(
                        ("help-md", section * 1000 + i),
                        t,
                        window,
                        cx,
                    ));
                }
                Piece::Image { alt, name } => {
                    let path = help_dir().join(&name);
                    col = col.child(if path.is_file() {
                        div()
                            .flex()
                            .flex_col()
                            .gap_1()
                            .child(
                                div()
                                    .w_full()
                                    .rounded(px(6.))
                                    .border_1()
                                    .border_color(c(LINE))
                                    .bg(c(S2))
                                    .overflow_hidden()
                                    .child(gpui::img(path).w_full().object_fit(ObjectFit::Contain)),
                            )
                            .child(div().text_size(px(11.)).text_color(c(TX3)).child(alt))
                            .into_any_element()
                    } else {
                        div()
                            .text_size(px(11.))
                            .text_color(c(TX3))
                            .child(crate::tf!(
                                "[{}: the picture {} is missing from this installation]",
                                alt,
                                name
                            ))
                            .into_any_element()
                    });
                }
            }
        }
        col.into_any_element()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn pictures_are_cut_out_of_the_text() {
        let md = "Intro\n\n![The main window](../help/window.png)\n\nMore\ntext\n![Chat](../help/chat.png)\n";
        let p = split_pieces(md);
        assert_eq!(p.len(), 4);
        assert_eq!(
            p[1],
            Piece::Image {
                alt: "The main window".into(),
                name: "window.png".into()
            }
        );
        assert!(matches!(&p[2], Piece::Text(t) if t.contains("More")));
        assert_eq!(
            p[3],
            Piece::Image {
                alt: "Chat".into(),
                name: "chat.png".into()
            }
        );
    }

    #[test]
    fn only_picture_names_of_the_guide_count() {
        assert!(image_line("![a](../help/x-1.png)").is_some());
        assert!(image_line("![a](../help/../secret.png)").is_none());
        assert!(image_line("![a](https://e.com/x.png)").is_none());
        assert!(image_line("![a](../help/UP.png)").is_none());
        assert!(image_line("text ![a](../help/x.png)").is_none());
    }

    #[test]
    fn every_picture_of_the_real_guide_exists() {
        let guide = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../app/resources");
        let raw = std::fs::read_to_string(guide.join("skills/soma-app.md")).unwrap();
        let n = split_pieces(&raw)
            .into_iter()
            .filter_map(|p| match p {
                Piece::Image { name, .. } => Some(name),
                _ => None,
            })
            .inspect(|n| assert!(guide.join("help").join(n).is_file(), "{n} is missing"))
            .count();
        assert!(n >= 10, "found only {n} pictures");
    }
}
