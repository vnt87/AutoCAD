//! A terminal in the model folder (`terminals.ts`, `renderer/terminals.ts`): `portable-pty` runs the shell,
//! `alacritty_terminal` keeps the screen, this file draws it.

use alacritty_terminal::event::{Event, EventListener};
use alacritty_terminal::grid::{Dimensions, Scroll};
use alacritty_terminal::index::{Column, Line, Point, Side};
use alacritty_terminal::selection::{Selection, SelectionType};
use alacritty_terminal::term::cell::Flags;
use alacritty_terminal::term::test::TermSize;
use alacritty_terminal::term::{Config, Term, TermMode};
use alacritty_terminal::vte::ansi::{Color, NamedColor, Processor, Rgb};
use gpui::{Div, FontWeight, Keystroke, Rgba, SharedString, div, prelude::*, rgb};
use portable_pty::{ChildKiller, CommandBuilder, MasterPty, PtySize, native_pty_system};
use std::io::{Read, Write};
use std::path::Path;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

/// The size a terminal starts with; the pane resizes it to what fits as soon as it knows its bounds.
pub const COLS: usize = 80;
pub const ROWS: usize = 24;
/// Height of one text row and the padding around the text, in pixels (the pane measures with these).
pub const ROW_H: f32 = 15.0;
pub const PAD: f32 = 4.0;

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
    master: Box<dyn MasterPty + Send>,
    /// Ends the shell when the tab closes (the Electron app kills the pty too), so no shell outlives its tab.
    killer: Mutex<Box<dyn ChildKiller + Send + Sync>>,
    /// The exit code once the shell has ended.
    exit: Arc<Mutex<Option<u32>>>,
    /// When the shell last printed something: the agent tab's dot shows "working" while output keeps coming.
    last_output: Arc<Mutex<Instant>>,
    size: Mutex<(usize, usize)>,
}

impl Drop for TerminalSession {
    fn drop(&mut self) {
        if let Ok(mut k) = self.killer.lock() {
            let _ = k.kill();
        }
    }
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
    #[allow(dead_code)]
    pub fn start(dir: &Path, env: &[(&str, &str)]) -> Result<Self, String> {
        Self::start_with(dir, env, None)
    }

    /// Like `start`; `command` is typed into the shell after a moment (an agent, or the person's own command). The shell
    /// stays open when it ends, as in the Electron app.
    pub fn start_with(
        dir: &Path,
        env: &[(&str, &str)],
        command: Option<&str>,
    ) -> Result<Self, String> {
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
        let killer = child.clone_killer();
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
        let exit: Arc<Mutex<Option<u32>>> = Arc::new(Mutex::new(None));
        let last_output = Arc::new(Mutex::new(Instant::now()));
        let (exit2, last2) = (exit.clone(), last_output.clone());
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
                if let Ok(mut l) = last2.lock() {
                    *l = Instant::now();
                }
            }
            let code = child.wait().map(|s| s.exit_code()).unwrap_or(1);
            // Said on the screen itself, like the Electron app: the tab stays and shows what was printed last
            if let Ok(mut t) = feed.lock() {
                let note = format!("\r\n\x1b[90m[Process ended, code {}]\x1b[0m\r\n", code);
                parser.advance(&mut *t, note.as_bytes());
            }
            if let Ok(mut e) = exit2.lock() {
                *e = Some(code);
            }
        });
        let session = Self {
            term,
            writer,
            master: pair.master,
            killer: Mutex::new(killer),
            exit,
            last_output,
            size: Mutex::new((COLS, ROWS)),
        };
        if let Some(command) = command.map(str::trim).filter(|c| !c.is_empty()) {
            // Typed into the visible shell after it is up (400 ms as in the Electron app), so it can be seen and stopped
            let (w, line) = (session.writer.clone(), format!("{command}\r"));
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_millis(400));
                if let Ok(mut w) = w.lock() {
                    let _ = w.write_all(line.as_bytes());
                    let _ = w.flush();
                }
            });
        }
        Ok(session)
    }

    /// The exit code, once the shell has ended.
    pub fn exit_code(&self) -> Option<u32> {
        self.exit.lock().ok().and_then(|e| *e)
    }

    /// Has the shell printed something in the last `ms` milliseconds?
    pub fn printed_within(&self, ms: u64) -> bool {
        self.last_output
            .lock()
            .is_ok_and(|l| l.elapsed() < Duration::from_millis(ms))
    }

    /// The size in columns and rows the screen and the pty have now.
    pub fn size(&self) -> (usize, usize) {
        self.size.lock().map_or((COLS, ROWS), |s| *s)
    }

    /// Makes the screen and the pty `cols` x `rows`, so programs lay themselves out for the pane (the Electron app's fit addon).
    pub fn resize(&self, cols: usize, rows: usize) {
        if cols < 2 || rows < 1 || self.size() == (cols, rows) {
            return;
        }
        let _ = self.master.resize(PtySize {
            rows: rows as u16,
            cols: cols as u16,
            pixel_width: 0,
            pixel_height: 0,
        });
        if let Ok(mut t) = self.term.lock() {
            t.resize(TermSize::new(cols, rows));
        }
        if let Ok(mut s) = self.size.lock() {
            *s = (cols, rows);
        }
    }

    /// Scrolls the history: positive lines go up (back in time).
    pub fn scroll(&self, lines: i32) {
        if let Ok(mut t) = self.term.lock() {
            t.scroll_display(Scroll::Delta(lines));
        }
    }

    /// The cell under a pane position (row and column counted from the top left of the text).
    fn point_at(t: &Term<Listener>, row: usize, col: usize) -> Point {
        let offset = t.grid().display_offset() as i32;
        Point::new(
            Line(row as i32 - offset),
            Column(col.min(t.columns().saturating_sub(1))),
        )
    }

    /// A drag starts: the selection begins in this cell.
    pub fn select_start(&self, row: usize, col: usize, right_half: bool) {
        if let Ok(mut t) = self.term.lock() {
            let p = Self::point_at(&t, row, col);
            let side = if right_half { Side::Right } else { Side::Left };
            t.selection = Some(Selection::new(SelectionType::Simple, p, side));
        }
    }

    pub fn select_update(&self, row: usize, col: usize, right_half: bool) {
        if let Ok(mut t) = self.term.lock() {
            let p = Self::point_at(&t, row, col);
            let side = if right_half { Side::Right } else { Side::Left };
            if let Some(s) = &mut t.selection {
                s.update(p, side);
            }
        }
    }

    pub fn select_clear(&self) {
        if let Ok(mut t) = self.term.lock() {
            t.selection = None;
        }
    }

    /// The selected text, `None` for no selection or an empty one.
    pub fn selected_text(&self) -> Option<String> {
        let t = self.term.lock().ok()?;
        t.selection_to_string().filter(|s| !s.is_empty())
    }

    /// Text into the input line without sending it. A program that asked for bracketed paste gets the markers, so it does not
    /// read the text as key presses (agents do this).
    pub fn paste(&self, text: &str) {
        let bracketed = self
            .term
            .lock()
            .is_ok_and(|t| t.mode().contains(TermMode::BRACKETED_PASTE));
        self.send(&paste_bytes(text, bracketed));
    }

    pub fn send(&self, bytes: &[u8]) {
        // Typing brings the screen back to the newest line, as in every terminal
        self.scroll_to_bottom();
        if let Ok(mut w) = self.writer.lock() {
            let _ = w.write_all(bytes);
            let _ = w.flush();
        }
    }

    fn scroll_to_bottom(&self) {
        if let Ok(mut t) = self.term.lock() {
            if t.grid().display_offset() != 0 {
                t.scroll_display(Scroll::Bottom);
            }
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
        // light mode: dark text on a pale field, with the ANSI colours darkened to stay readable
        let light = crate::theme::light();
        let (bg_hex, fg_hex) = if light {
            (0xfafbfc, 0x24292f)
        } else {
            (0x161616, 0xd8d8d8)
        };
        let mut col = div()
            .flex()
            .flex_col()
            .bg(rgb(bg_hex))
            .text_color(rgb(fg_hex))
            .font_family(SharedString::from(font.to_string()))
            .text_size(gpui::px(12.))
            .p(gpui::px(PAD));
        let Ok(term) = self.term.lock() else {
            return col;
        };
        let content = term.renderable_content();
        let cursor = content.cursor.point;
        let (offset, selection) = (content.display_offset as i32, content.selection);
        let mut rows: Vec<Vec<(String, Rgba, Option<Rgba>, bool)>> =
            vec![Vec::new(); term.screen_lines()];
        let mut last_col = vec![0usize; rows.len()];
        for cell in content.display_iter {
            // grid lines count from the newest screen: scrolled back, the top row has a negative line
            let (line, c) = (cell.point.line.0 + offset, cell.point.column.0);
            if line < 0 || line as usize >= rows.len() {
                continue;
            }
            let row = &mut rows[line as usize];
            // fill gaps (wide characters, skipped cells) so columns stay aligned
            while last_col[line as usize] < c {
                push(row, ' ', rgb(fg_hex), None, false);
                last_col[line as usize] += 1;
            }
            let mut fg = color(cell.fg, fg_hex, bg_hex);
            let mut bg = color_opt(cell.bg, bg_hex);
            let is_cursor = cell.point.line == cursor.line && cell.point.column == cursor.column;
            if selection.is_some_and(|r| r.contains(cell.point)) {
                bg = Some(rgb(if light { 0xf3d9b4 } else { 0x5a4524 }));
            }
            if cell.flags.contains(Flags::INVERSE) || is_cursor {
                let swapped = bg.unwrap_or(rgb(bg_hex));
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
            let mut line = div().flex().h(gpui::px(ROW_H));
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

/// What goes into the pty for pasted text: lines end in a carriage return like Enter does, and bracketed when the program asked.
pub fn paste_bytes(text: &str, bracketed: bool) -> Vec<u8> {
    let body = text.replace("\r\n", "\r").replace('\n', "\r");
    if bracketed {
        format!("\x1b[200~{body}\x1b[201~").into_bytes()
    } else {
        body.into_bytes()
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

const BASE16_LIGHT: [u32; 16] = [
    0x24292f, 0xb42318, 0x2f7d32, 0x8a6100, 0x1f5fbf, 0x8250b5, 0x1b7f8a, 0x6e7781, 0x57606a,
    0xd1242f, 0x1a7f37, 0x9a6700, 0x0969da, 0xa475f9, 0x3192aa, 0x8c959f,
];

fn base16(i: usize) -> u32 {
    if crate::theme::light() {
        BASE16_LIGHT[i]
    } else {
        BASE16[i]
    }
}

const BASE16: [u32; 16] = [
    0x1d1f21, 0xcc6666, 0xb5bd68, 0xf0c674, 0x81a2be, 0xb294bb, 0x8abeb7, 0xc5c8c6, 0x666666,
    0xd54e53, 0xb9ca4a, 0xe7c547, 0x7aa6da, 0xc397d8, 0x70c0b1, 0xeaeaea,
];

fn indexed(i: u8) -> u32 {
    match i {
        0..=15 => base16(i as usize),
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
            n if (n as usize) < 16 => rgb(base16(n as usize)),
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
    fn paste_is_bracketed_only_when_asked() {
        assert_eq!(paste_bytes("a\nb", false), b"a\rb");
        assert_eq!(paste_bytes("x", true), b"\x1b[200~x\x1b[201~");
    }

    #[test]
    fn resize_scroll_selection_exit_and_command() {
        let d = std::env::temp_dir().join("soma-term-test2");
        std::fs::create_dir_all(&d).unwrap();
        let t = TerminalSession::start_with(&d, &[], Some("echo started-by-command")).unwrap();
        t.resize(60, 10);
        assert_eq!(t.size(), (60, 10));
        let wait = |t: &TerminalSession, needle: &str| {
            for _ in 0..60 {
                std::thread::sleep(std::time::Duration::from_millis(100));
                if t.text().contains(needle) {
                    return true;
                }
            }
            false
        };
        assert!(wait(&t, "started-by-command"), "{}", t.text());
        // history: more lines than the screen, then scroll back and select
        t.send(b"for i in $(seq 1 40); do echo line-$i; done\r");
        assert!(wait(&t, "line-40"));
        t.scroll(8);
        t.select_start(0, 0, false);
        t.select_update(0, 5, true);
        assert!(t.selected_text().is_some());
        t.select_clear();
        assert!(t.selected_text().is_none());
        // a program that ends shows it on the screen and reports the code
        t.send(b"exit 3\r");
        assert!(wait(&t, "[Process ended, code 3]"), "{}", t.text());
        assert_eq!(t.exit_code(), Some(3));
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
