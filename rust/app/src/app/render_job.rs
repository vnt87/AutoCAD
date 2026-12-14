//! `soma render` and the external agents' `render` route in the window (ISSUES I-031). The connection service queues a job
//! (`soma_core::render`), this starts it in the viewer's hidden second viewer and writes the picture when it comes back.
//! The pictures are drawn by `viewer/src/render.ts`.

use super::SomaApp;
use crate::viewer::{self, ViewerMessage};
use gpui::Context;
use serde_json::Value;
use soma_core::render;
use std::sync::atomic::{AtomicU32, Ordering};

/// Ticks since the model had a build, for the self test.
static SELFTEST_TICKS: AtomicU32 = AtomicU32::new(0);

impl SomaApp {
    /// Called with the other pollers: hands the viewer the next queued job when none is running.
    pub(super) fn render_tick(&mut self, cx: &mut Context<Self>) {
        self.render_selftest();
        let Some(v) = &self.viewer else { return };
        let Some((id, req)) = render::start_next() else {
            return;
        };
        v.send(
            cx,
            &ViewerMessage::Raw(render::viewer_message(id, &req, viewer::base_url())),
        );
    }

    /// The viewer's `render_done`: `{id, ok, data (a PNG data URL), error, warnings}`.
    pub(super) fn render_done(&mut self, msg: &Value) {
        let id = msg["id"].as_u64().unwrap_or(0);
        let warnings: Vec<String> = msg["warnings"]
            .as_array()
            .map(|a| {
                a.iter()
                    .filter_map(|w| w.as_str().map(String::from))
                    .collect()
            })
            .unwrap_or_default();
        let png = if msg["ok"] == true {
            msg["data"]
                .as_str()
                .and_then(viewer::decode_data_url)
                .ok_or_else(|| crate::i18n::tr("The viewer sent no picture.").to_string())
        } else {
            Err(msg["error"]
                .as_str()
                .unwrap_or(crate::i18n::tr("Rendering failed."))
                .to_string())
        };
        render::complete(id, png, warnings);
    }
}

impl SomaApp {
    /// Development self test (`SOMA_SELFTEST=<log> SOMA_SELFTEST_RENDER=1 SOMA_SELFTEST_SECS=40` with a real `SOMA_PYTHON`): a
    /// few seconds after the new model has a build, sends three jobs through the same entry as `soma render` (a top view, a
    /// direction with zoom, a part name that does not exist) and logs the replies and the size of the PNGs.
    fn render_selftest(&mut self) {
        let (Some(log), Some(m)) = (self.selftest_log.clone(), &self.model) else {
            return;
        };
        if std::env::var_os("SOMA_SELFTEST_RENDER").is_none()
            || !m.dir.join(".soma/model.glb").is_file()
        {
            return;
        }
        if SELFTEST_TICKS.fetch_add(1, Ordering::SeqCst) != 30 {
            return;
        }
        let dir = m.dir.clone();
        std::thread::spawn(move || {
            use serde_json::json;
            use std::io::Write as _;
            let say = |t: String| {
                if let Ok(mut f) = std::fs::OpenOptions::new()
                    .create(true)
                    .append(true)
                    .open(&log)
                {
                    let _ = writeln!(f, "render selftest: {t}");
                }
            };
            let jobs = [
                json!({"kind": "still", "size": [640, 400], "view": "top", "out": "renders/view-top.png"}),
                json!({"kind": "still", "size": [320, 200], "dir": [1, -2, 1], "zoom": 1.5, "out": "renders/custom.png"}),
                json!({"kind": "still", "size": [320, 200], "hide": ["NoSuchPart"], "out": "renders/bad.png"}),
            ];
            for j in jobs {
                let (status, body) = render::submit(&dir, &j, true);
                let out = j["out"].as_str().unwrap_or("");
                let png = std::fs::read(dir.join(out)).ok();
                let dims = png
                    .as_ref()
                    .filter(|b| b.len() > 24 && &b[1..4] == b"PNG")
                    .map(|b| {
                        (
                            u32::from_be_bytes([b[16], b[17], b[18], b[19]]),
                            u32::from_be_bytes([b[20], b[21], b[22], b[23]]),
                            b.len(),
                        )
                    });
                say(crate::tf!(
                    "{}: HTTP {}, body {}, png {}",
                    out,
                    status,
                    body,
                    format!("{:?}", dims)
                ));
            }
            say(crate::tf!("model folder {}", dir.display()));
        });
    }
}
