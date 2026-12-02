//! A terminal in the model folder (`terminals.ts`, `renderer/terminals.ts`): `portable-pty` runs the shell,
//! `alacritty_terminal` keeps the screen, this file draws it.

use alacritty_terminal::event::{Event, EventListener};
use alacritty_terminal::grid::Dimensions;
use alacritty_terminal::term::cell::Flags;
use alacritty_terminal::term::test::TermSize;
use alacritty_terminal::term::{Config, Term};
use alacritty_terminal::vte::ansi::{Color, NamedColor, Processor, Rgb};
use gpui::{Div, FontWeight, Keystroke, Rgba, SharedString, div, prelude::*, rgb};
use portable_pty::{CommandBuilder, MasterPty, PtySize, native_pty_system};
use std::io::{Read, Write};
use std::path::Path;
use std::sync::{Arc, Mutex};

pub const COLS: usize = 110;
pub const ROWS: usize = 14;

type SharedWriter = Arc<Mutex<Box<dyn Write + Send>>>;

/// The terminal's answers to the program (cursor position and the like) go back into the PTY.
#[derive(Clone)]
struct Listener(SharedWriter);

impl EventListener for Listener {
    fn send_event(&self, event: Event) {
        if let Event::PtyWrite(text) = event {
            if let Ok(mut w) = self.0.lock() {
                let _ = w.write_all(text.as_bytes());
            }
        }
    }
}

pub struct TerminalSession {
    term: Arc<Mutex<Term<Listener>>>,
    writer: SharedWriter,
    _master: Box<dyn MasterPty + Send>,
}

fn shell() -> CommandBuilder {
    if cfg!(windows) {
        CommandBuilder::new(std::env::var("COMSPEC").unwrap_or_else(|_| "powershell.exe".into()))
    } else {
        CommandBuilder::new(std::env::var("SHELL").unwrap_or_else(|_| "/bin/sh".into()))
    }
}

impl TerminalSession {
    /// Starts the user's shell in `dir`. `env` is added to the environment (the Python of the app, for instance).
    pub fn start(dir: &Path, env: &[(&str, &str)]) -> Result<Self, String> {
        let pair = native_pty_system()
            .openpty(PtySize {
                rows: ROWS as u16,
                cols: COLS as u16,
                pixel_width: 0,
                pixel_height: 0,
            })
            .map_err(|e| e.to_string())?;
        let mut cmd = shell();
        cmd.cwd(dir);
        cmd.env("TERM", "xterm-256color");
        for (k, v) in env {
            cmd.env(k, v);
        }
        let mut child = pair.slave.spawn_command(cmd).map_err(|e| e.to_string())?;
        let writer: SharedWriter = Arc::new(Mutex::new(
            pair.master.take_writer().map_err(|e| e.to_string())?,
        ));
        let term = Arc::new(Mutex::new(Term::new(
            Config::default(),
            &TermSize::new(COLS, ROWS),
            Listener(writer.clone()),
        )));
        let mut reader = pair.master.try_clone_reader().map_err(|e| e.to_string())?;
        let feed = term.clone();
        std::thread::spawn(move || {
            let mut parser: Processor = Processor::new();
            let mut buf = [0u8; 8192];
            while let Ok(n) = reader.read(&mut buf) {
                if n == 0 {
                    break;
                }
                if let Ok(mut t) = feed.lock() {
                    parser.advance(&mut *t, &buf[..n]);
                }
            }
            let _ = child.wait();
        });
        Ok(Self {
            term,
            writer,
            _master: pair.master,
        })
    }

    pub fn send(&self, bytes: &[u8]) {
        if let Ok(mut w) = self.writer.lock() {
            let _ = w.write_all(bytes);
            let _ = w.flush();
        }
    }

    /// Keys as a terminal program expects them. `None`: not something to send.
    pub fn key_bytes(k: &Keystroke) -> Option<Vec<u8>> {
        let m = &k.modifiers;
        let named: Option<&[u8]> = match k.key.as_str() {
            "enter" => Some(b"\r"),
            "backspace" => Some(b"\x7f"),
            "tab" => Some(if m.shift { b"\x1b[Z" } else { b"\t" }),
            "escape" => Some(b"\x1b"),
            "up" => Some(b"\x1b[A"),
            "down" => Some(b"\x1b[B"),
            "right" => Some(b"\x1b[C"),
            "left" => Some(b"\x1b[D"),
            "home" => Some(b"\x1b[H"),
            "end" => Some(b"\x1b[F"),
            "delete" => Some(b"\x1b[3~"),
            "pageup" => Some(b"\x1b[5~"),
            "pagedown" => Some(b"\x1b[6~"),
            _ => None,
        };
        if let Some(b) = named {
            return Some(b.to_vec());
        }
        if m.control && k.key.len() == 1 {
            let c = k.key.as_bytes()[0].to_ascii_lowercase();
            if c.is_ascii_lowercase() {
                return Some(vec![c - b'a' + 1]);
            }
        }
        if m.platform {
            return None; // shortcuts of the app, not text
        }
        k.key_char.as_ref().map(|s| s.as_bytes().to_vec())
    }

    /// The screen as rows of colored runs, with the cursor cell inverted.
    pub fn render(&self, font: &str) -> Div {
        const BG: u32 = 0x161616;
        const FG: u32 = 0xd8d8d8;
        let mut col = div()
            .flex()
            .flex_col()
            .bg(rgb(BG))
            .text_color(rgb(FG))
            .font_family(SharedString::from(font.to_string()))
            .text_size(gpui::px(12.))
            .p_1();
        let Ok(term) = self.term.lock() else {
            return col;
        };
        let content = term.renderable_content();
        let cursor = content.cursor.point;
        let mut rows: Vec<Vec<(String, Rgba, Option<Rgba>, bool)>> =
            vec![Vec::new(); term.screen_lines()];
        let mut last_col = vec![0usize; rows.len()];
        for cell in content.display_iter {
            let (line, c) = (cell.point.line.0, cell.point.column.0);
            if line < 0 || line as usize >= rows.len() {
                continue;
            }
            let row = &mut rows[line as usize];
            // fill gaps (wide characters, skipped cells) so columns stay aligned
            while last_col[line as usize] < c {
                push(row, ' ', rgb(FG), None, false);
                last_col[line as usize] += 1;
            }
            let mut fg = color(cell.fg, FG, BG);
            let mut bg = color_opt(cell.bg, BG);
            let is_cursor = cell.point.line == cursor.line && cell.point.column == cursor.column;
            if cell.flags.contains(Flags::INVERSE) || is_cursor {
                let swapped = bg.unwrap_or(rgb(BG));
                bg = Some(fg);
                fg = swapped;
            }
            if cell.flags.contains(Flags::WIDE_CHAR_SPACER) {
                last_col[line as usize] = c + 1;
                continue;
            }
            push(
                row,
                if cell.c == '\0' { ' ' } else { cell.c },
                fg,
                bg,
                cell.flags.contains(Flags::BOLD),
            );
            last_col[line as usize] = c + 1;
        }
        for row in rows {
            let mut line = div().flex().h(gpui::px(15.));
            for (text, fg, bg, bold) in row {
                let mut run = div().text_color(fg).child(SharedString::from(text));
                if let Some(bg) = bg {
                    run = run.bg(bg);
                }
                if bold {
                    run = run.font_weight(FontWeight::BOLD);
                }
                line = line.child(run);
            }
            col = col.child(line);
        }
        col
    }
}

/// Appends a cell, merging it into the previous run when colors match.
fn push(
    row: &mut Vec<(String, Rgba, Option<Rgba>, bool)>,
    c: char,
    fg: Rgba,
    bg: Option<Rgba>,
    bold: bool,
) {
    if let Some(last) = row.last_mut() {
        if last.1 == fg && last.2 == bg && last.3 == bold {
            last.0.push(c);
            return;
        }
    }
    row.push((c.to_string(), fg, bg, bold));
}

const BASE16: [u32; 16] = [
    0x1d1f21, 0xcc6666, 0xb5bd68, 0xf0c674, 0x81a2be, 0xb294bb, 0x8abeb7, 0xc5c8c6, 0x666666,
    0xd54e53, 0xb9ca4a, 0xe7c547, 0x7aa6da, 0xc397d8, 0x70c0b1, 0xeaeaea,
];

fn indexed(i: u8) -> u32 {
    match i {
        0..=15 => BASE16[i as usize],
        16..=231 => {
            let n = i as u32 - 16;
            let step = |v: u32| if v == 0 { 0 } else { 55 + v * 40 };
            (step(n / 36) << 16) | (step(n / 6 % 6) << 8) | step(n % 6)
        }
        _ => {
            let g = 8 + (i as u32 - 232) * 10;
            (g << 16) | (g << 8) | g
        }
    }
}

fn rgb_of(c: Rgb) -> Rgba {
    rgb(((c.r as u32) << 16) | ((c.g as u32) << 8) | c.b as u32)
}

fn color(c: Color, default_fg: u32, default_bg: u32) -> Rgba {
    match c {
        Color::Spec(c) => rgb_of(c),
        Color::Indexed(i) => rgb(indexed(i)),
        Color::Named(n) => match n {
            NamedColor::Background => rgb(default_bg),
            n if (n as usize) < 16 => rgb(BASE16[n as usize]),
            _ => rgb(default_fg),
        },
    }
}

/// The background, `None` for the default (drawn by the panel).
fn color_opt(c: Color, default_bg: u32) -> Option<Rgba> {
    match c {
        Color::Named(NamedColor::Background) => None,
        other => {
            let c = color(other, 0, default_bg);
            (c != rgb(default_bg)).then_some(c)
        }
    }
}

impl TerminalSession {
    /// The visible text, one line per row (for tests and for the log of a failed start).
    #[allow(dead_code)]
    pub fn text(&self) -> String {
        let Ok(term) = self.term.lock() else {
            return String::new();
        };
        let mut lines = vec![String::new(); term.screen_lines()];
        for cell in term.renderable_content().display_iter {
            let l = cell.point.line.0;
            if l >= 0 && (l as usize) < lines.len() && cell.c != '\0' {
                lines[l as usize].push(cell.c);
            }
        }
        lines.join("\n")
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;

    #[test]
    fn a_shell_runs_in_the_folder_and_its_output_reaches_the_screen() {
        let d = std::env::temp_dir().join("soma-term-test");
        std::fs::create_dir_all(&d).unwrap();
        let t = TerminalSession::start(&d, &[("SOMA_TEST_VAR", "from-env")]).unwrap();
        t.send(b"echo marker-$SOMA_TEST_VAR; pwd\r");
        let mut seen = String::new();
        for _ in 0..50 {
            std::thread::sleep(std::time::Duration::from_millis(100));
            seen = t.text();
            if seen.contains("marker-from-env") && seen.contains("soma-term-test") {
                return;
            }
        }
        panic!("output did not arrive:\n{seen}");
    }

    #[test]
    fn keys() {
        let k = |s: &str| TerminalSession::key_bytes(&Keystroke::parse(s).unwrap());
        assert_eq!(k("enter").unwrap(), b"\r");
        assert_eq!(k("ctrl-c").unwrap(), vec![3]);
        assert_eq!(k("up").unwrap(), b"\x1b[A");
        assert_eq!(k("shift-tab").unwrap(), b"\x1b[Z");
        assert!(k("cmd-s").is_none());
    }
}
