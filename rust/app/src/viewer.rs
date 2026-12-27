//! The 3D viewer: the existing three.js viewer in a `wry` webview inside the window (ADR-008).
//!
//! Rust and the viewer talk through typed messages. To the viewer: `ViewerMessage`, delivered as
//! `window.soma.receive(json)`. From the viewer: JSON through `window.ipc.postMessage`, collected in an inbox the app
//! reads. The page, the script and the model files are served by the custom protocol `soma`, so everything is one
//! origin and the project folder is only reachable through `resolve_inside`.

use gpui::{App, AppContext as _, Entity, IntoElement as _, Window};
use gpui_component::webview::WebView;
use gpui_component::wry::WebViewBuilder;
use gpui_component::wry::http::{Response, StatusCode};
use serde_json::{Value, json};
use soma_core::paths::resolve_inside;
use std::borrow::Cow;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};

const VIEWER_JS: &str = include_str!("../../viewer/dist/viewer.js");
/// The physics engine of "Try it" (MuJoCo), packed by rust/viewer/scripts/pack-mujoco.mjs. The page asks for it when it is needed.
const MUJOCO: &[u8] = include_bytes!("../../viewer/dist/mujoco.wasm.gz");
const INDEX: &str = "<!doctype html><meta charset=utf-8><title>LazyCAD viewer</title><body><script src=\"/viewer.js\"></script></body>";

/// Windows (WebView2) maps a custom protocol to `http://<name>.localhost`, elsewhere it is `<name>://localhost`.
pub fn base_url() -> &'static str {
    if cfg!(windows) {
        "http://soma.localhost"
    } else {
        "soma://localhost"
    }
}

/// What the app tells the viewer. `Fit`, `View` and `Markup` are sent as `Raw` json today; the variants stay
/// so the protocol stays whole (and the tests below shape them).
#[derive(Debug, Clone, PartialEq)]
#[allow(dead_code)]
pub enum ViewerMessage {
    /// Load a GLB from a project file (path relative to the model folder).
    LoadModel(String),
    Demo,
    Fit,
    /// Display options; only the given ones change.
    Display(Value),
    Navigation {
        bindings: Value,
        invert_zoom: bool,
    },
    View(String),
    /// Section plane: axis "x", "y" or "z", `offset` 0 to 1 through the model, `flip` the side that is cut away.
    Section {
        enabled: bool,
        axis: String,
        offset: f64,
        flip: bool,
    },
    /// Explode the parts, 0 to 1.
    Explode(f64),
    Visibility {
        name: String,
        visible: bool,
    },
    /// Ask the viewer for its state (tests).
    Stats,
    /// Markup mode on or off: the person draws on the view.
    Markup(bool),
    /// For the self test: draw one stroke and send the PNG at once.
    MarkupDemo,
    /// The model's name, the heading of the structure tree in the viewer.
    Title(String),
    /// Load a GLB from the preview root (an older version or a file of the project, see `Viewer::set_preview_root`).
    LoadPreview(String),
    /// What the viewer shows from now on: `source` is what measuring sends back (`"live"`, `{preview}`, `{file, key}`),
    /// `map_url` the `model.map.json` of that state (build id, part facts, mesh or not).
    Source {
        source: Value,
        map_url: String,
    },
    /// The answer to a request of the viewer (`Ext` with a `rid`), e.g. a measurement.
    Reply {
        rid: u64,
        response: Value,
    },
    /// The build error card; `None` takes it away.
    BuildError(Option<Value>),
    /// The banner of a preview of an older version (`"preview"`) or of a file in the viewer (`"file"`); `None` hides it.
    Banner {
        kind: String,
        info: Option<Value>,
    },
    /// A message sent as it is (the self test's `measure_demo`, `extras_state`).
    Raw(Value),
    /// How the viewer writes lengths: decimals and `"mm"` or `"in"`.
    Units {
        decimals: u32,
        units: String,
    },
    /// A message of the animation and analysis overlays (`anim_*`, `result_*`, see `rust/viewer/src/anim.ts`), built by
    /// `app/anim_panel.rs` and `app/analysis_panel.rs`.
    Overlay(Value),
    /// Theme (`"dark"` or `"light"`) and language (`"en"` or `"vi"`) of the interface, sent when the page is ready and on every change.
    Appearance {
        theme: String,
        lang: String,
    },
}

/// A project file of the open model as the viewer's address.
pub fn model_url(rel: &str) -> String {
    format!("{}/model/{rel}", base_url())
}

/// A file of the preview root as the viewer's address.
pub fn preview_url(rel: &str) -> String {
    format!("{}/preview/{rel}", base_url())
}

impl ViewerMessage {
    pub fn to_json(&self) -> Value {
        match self {
            Self::LoadModel(rel) => {
                json!({"type": "load", "url": format!("{}/model/{rel}", base_url())})
            }
            Self::Demo => json!({"type": "demo"}),
            Self::Fit => json!({"type": "fit"}),
            Self::Display(d) => json!({"type": "display", "display": d}),
            Self::Navigation {
                bindings,
                invert_zoom,
            } => {
                json!({"type": "navigation", "bindings": bindings, "invertZoom": invert_zoom})
            }
            Self::View(name) => json!({"type": "view", "name": name}),
            Self::Section {
                enabled,
                axis,
                offset,
                flip,
            } => {
                json!({"type": "section", "section": {"enabled": enabled, "axis": axis, "offset": offset, "flip": flip}})
            }
            Self::Explode(a) => json!({"type": "explode", "amount": a}),
            Self::Visibility { name, visible } => {
                json!({"type": "visibility", "name": name, "visible": visible})
            }
            Self::Stats => json!({"type": "stats"}),
            Self::Markup(on) => json!({"type": "markup", "on": on}),
            Self::MarkupDemo => json!({"type": "markup_demo"}),
            Self::Title(name) => json!({"type": "title", "name": name}),
            Self::LoadPreview(rel) => json!({"type": "load", "url": preview_url(rel)}),
            Self::Source { source, map_url } => {
                json!({"type": "source", "source": source, "mapUrl": map_url})
            }
            Self::Reply { rid, response } => {
                json!({"type": "ext_reply", "rid": rid, "response": response})
            }
            Self::BuildError(e) => json!({"type": "build_error", "error": e}),
            Self::Banner { kind, info } => json!({"type": "banner", "kind": kind, "info": info}),
            Self::Raw(v) => v.clone(),
            Self::Units { decimals, units } => {
                json!({"type": "units", "decimals": decimals, "units": units})
            }
            Self::Overlay(v) => v.clone(),
            Self::Appearance { theme, lang } => {
                json!({"type": "appearance", "theme": theme, "lang": lang})
            }
        }
    }

    /// The script that delivers the message. The JSON is a valid JS expression.
    pub fn script(&self) -> String {
        format!("window.soma&&window.soma.receive({})", self.to_json())
    }
}

/// What the viewer tells the app.
#[derive(Debug, Clone, PartialEq)]
pub enum ViewerEvent {
    Ready,
    Loaded {
        parts: Vec<String>,
        size: [f64; 3],
    },
    Stats(Value),
    /// The marked-up view as PNG bytes.
    MarkupPng(Vec<u8>),
    Pick(Option<String>),
    /// Text the viewer wants in the chat input (the explode card's order for the agent).
    Insert(String),
    /// A request of the viewer's own cards and tools (measuring, opening code, the banners' buttons): the whole
    /// message, `{type: "ext", op, rid?, ...}`. Handled in `app/viewer_ext.rs`.
    Ext(Value),
    /// State or error of the animation and analysis overlays (`anim_*`, `result_*`), the whole JSON as the viewer sent it.
    Overlay(Value),
    Error(String),
}

impl ViewerEvent {
    pub fn parse(text: &str) -> Option<Self> {
        let v: Value = serde_json::from_str(text).ok()?;
        Some(match v["type"].as_str()? {
            "ready" => Self::Ready,
            "loaded" => {
                let s = v["size"].as_array()?;
                let n = |i: usize| s.get(i).and_then(Value::as_f64).unwrap_or(0.0);
                let parts = v["parts"].as_array().map_or_else(Vec::new, |a| {
                    a.iter()
                        .filter_map(|p| p.as_str().map(String::from))
                        .collect()
                });
                Self::Loaded {
                    parts,
                    size: [n(0), n(1), n(2)],
                }
            }
            "stats" => Self::Stats(v["stats"].clone()),
            "markup_png" => Self::MarkupPng(decode_data_url(v["data"].as_str()?)?),
            "insert" => Self::Insert(v["text"].as_str()?.to_string()),
            "ext" => {
                v["op"].as_str()?;
                Self::Ext(v)
            }
            "pick" => Self::Pick(v["name"].as_str().map(String::from)),
            t if t.starts_with("anim_") || t.starts_with("result_") => Self::Overlay(v.clone()),
            "error" => Self::Error(v["message"].as_str().unwrap_or("unknown error").to_string()),
            _ => return None,
        })
    }
}

/// The bytes of `data:image/png;base64,....`
pub fn decode_data_url(url: &str) -> Option<Vec<u8>> {
    use base64::Engine as _;
    let b64 = url.strip_prefix("data:image/png;base64,")?;
    base64::engine::general_purpose::STANDARD.decode(b64).ok()
}

fn mime(path: &Path) -> &'static str {
    match path
        .extension()
        .and_then(|e| e.to_str())
        .map(str::to_ascii_lowercase)
        .as_deref()
    {
        Some("glb") => "model/gltf-binary",
        Some("gltf") => "model/gltf+json",
        Some("json") => "application/json",
        Some("png") => "image/png",
        Some("mp4") => "video/mp4",
        Some("webm") => "video/webm",
        Some("mov") => "video/quicktime",
        Some("js") => "text/javascript",
        Some("html") => "text/html",
        _ => "application/octet-stream",
    }
}

fn respond(status: StatusCode, mime: &str, body: Vec<u8>) -> Response<Cow<'static, [u8]>> {
    Response::builder()
        .status(status)
        .header("Content-Type", mime)
        .body(Cow::Owned(body))
        .expect("response")
}

/// Answers a request of the viewer: the page, the script, or a file of the open model. The app calls
/// `serve_in` with the previews root; `serve` stays for the tests below.
#[allow(dead_code)]
pub fn serve(project: &Option<PathBuf>, path: &str) -> Response<Cow<'static, [u8]>> {
    serve_in(project, &None, path)
}

/// Like `serve`, and `/preview/<rel>` answers files of the preview root (an older version or a file of the project that
/// was converted for the viewer), with the same `resolve_inside` care as the model folder.
pub fn serve_in(
    project: &Option<PathBuf>,
    previews: &Option<PathBuf>,
    path: &str,
) -> Response<Cow<'static, [u8]>> {
    match path {
        p if p.starts_with("/preview/") => {
            let rel = p.trim_start_matches("/preview/").replace("%20", " ");
            let file = previews
                .as_ref()
                .and_then(|root| resolve_inside(root, &rel).ok());
            match file.and_then(|f| std::fs::read(&f).ok().map(|b| (f, b))) {
                Some((f, bytes)) => respond(StatusCode::OK, mime(&f), bytes),
                None => respond(StatusCode::NOT_FOUND, "text/plain", b"not found".to_vec()),
            }
        }
        "/" | "/index.html" => respond(StatusCode::OK, "text/html", INDEX.as_bytes().to_vec()),
        "/viewer.js" => respond(
            StatusCode::OK,
            "text/javascript",
            VIEWER_JS.as_bytes().to_vec(),
        ),
        // no Content-Encoding: the page unpacks it itself
        "/mujoco.wasm.gz" => respond(StatusCode::OK, "application/gzip", MUJOCO.to_vec()),
        p if p.starts_with("/model/") => {
            let rel = p.trim_start_matches("/model/").replace("%20", " ");
            let file = project
                .as_ref()
                .and_then(|root| resolve_inside(root, &rel).ok());
            match file.and_then(|f| std::fs::read(&f).ok().map(|b| (f, b))) {
                Some((f, bytes)) => respond(StatusCode::OK, mime(&f), bytes),
                None => respond(StatusCode::NOT_FOUND, "text/plain", b"not found".to_vec()),
            }
        }
        _ => respond(StatusCode::NOT_FOUND, "text/plain", b"not found".to_vec()),
    }
}

/// What draws the 3D view: the three.js page in a webview (the default, ADR-008) or the native viewport
/// (`SOMA_VIEWER=native`, ADR-010).
enum Backend {
    Web(Entity<WebView>),
    Native(Entity<crate::viewport::Viewport>),
}

/// True when the person asked for the native viewport (`SOMA_VIEWER=native`).
pub fn native_requested() -> bool {
    std::env::var("SOMA_VIEWER").is_ok_and(|v| v.eq_ignore_ascii_case("native"))
}

pub struct Viewer {
    backend: Backend,
    project: Arc<Mutex<Option<PathBuf>>>,
    /// The folder `/preview/` serves from: the previews of the open model.
    previews: Arc<Mutex<Option<PathBuf>>>,
    inbox: Arc<Mutex<Vec<String>>>,
}

impl Viewer {
    pub fn new(window: &mut Window, cx: &mut App) -> Option<Self> {
        let project: Arc<Mutex<Option<PathBuf>>> = Arc::new(Mutex::new(None));
        let inbox: Arc<Mutex<Vec<String>>> = Arc::new(Mutex::new(Vec::new()));
        let previews: Arc<Mutex<Option<PathBuf>>> = Arc::new(Mutex::new(None));
        if native_requested() {
            let (p, pv, i) = (project.clone(), previews.clone(), inbox.clone());
            let vp = cx.new(move |cx| crate::viewport::Viewport::new(p, pv, i, cx.focus_handle()));
            return Some(Self {
                backend: Backend::Native(vp),
                project,
                previews,
                inbox,
            });
        }
        let (p, i, pv) = (project.clone(), inbox.clone(), previews.clone());
        let wv = WebViewBuilder::new()
            .with_custom_protocol("soma".into(), move |_, req| {
                let root = p.lock().map(|g| g.clone()).unwrap_or(None);
                let prev = pv.lock().map(|g| g.clone()).unwrap_or(None);
                serve_in(&root, &prev, req.uri().path())
            })
            .with_ipc_handler(move |req| {
                if let Ok(mut q) = i.lock() {
                    q.push(req.into_body());
                }
            })
            .with_url(format!("{}/", base_url()))
            .build_as_child(window)
            .ok()?;
        Some(Self {
            backend: Backend::Web(cx.new(|cx| WebView::new(wv, window, cx))),
            project,
            previews,
            inbox,
        })
    }

    /// The element that shows the view.
    pub fn element(&self) -> gpui::AnyElement {
        match &self.backend {
            Backend::Web(v) => v.clone().into_any_element(),
            Backend::Native(v) => v.clone().into_any_element(),
        }
    }

    /// A webview is a native window above the element tree: it is hidden when its area is not shown or something is
    /// drawn over it. The native viewport is an element and needs none of this.
    pub fn set_shown(&self, cx: &mut App, shown: bool) {
        if let Backend::Web(v) = &self.backend {
            v.update(cx, |wv, _| {
                if wv.visible() != shown {
                    if shown { wv.show() } else { wv.hide() }
                }
            });
        }
    }

    /// Whether the view is on screen (always for the native viewport).
    pub fn is_shown(&self, cx: &App) -> bool {
        match &self.backend {
            Backend::Web(v) => v.read(cx).visible(),
            Backend::Native(_) => true,
        }
    }

    /// The webview's window, for the Windows hole-punch (ADR-009); `None` for the native viewport, whose panels
    /// simply draw over it.
    pub fn web<'a>(&self, cx: &'a App) -> Option<&'a gpui_component::wry::WebView> {
        match &self.backend {
            Backend::Web(v) => Some(v.read(cx).raw()),
            Backend::Native(_) => None,
        }
    }

    pub fn is_native(&self) -> bool {
        matches!(self.backend, Backend::Native(_))
    }

    /// Where `/preview/<rel>` reads from (`None`: nothing is served there).
    pub fn set_preview_root(&self, root: Option<PathBuf>) {
        if let Ok(mut p) = self.previews.lock() {
            *p = root;
        }
    }

    pub fn send(&self, cx: &mut App, msg: &ViewerMessage) {
        match &self.backend {
            Backend::Web(v) => {
                let _ = v.read(cx).raw().evaluate_script(&msg.script());
            }
            Backend::Native(vp) => {
                let json = msg.to_json();
                vp.update(cx, |v, cx| v.receive(&json, cx));
            }
        }
    }

    /// Points the viewer at a model folder and loads its `.soma/model.glb`, or the demo when there is none yet.
    pub fn open_model(&self, cx: &mut App, dir: &Path) {
        if let Ok(mut p) = self.project.lock() {
            *p = Some(dir.to_path_buf());
        }
        let glb = ".soma/model.glb";
        self.send(
            cx,
            &if dir.join(glb).exists() {
                ViewerMessage::LoadModel(glb.into())
            } else {
                ViewerMessage::Demo
            },
        );
    }

    pub fn drain(&self) -> Vec<ViewerEvent> {
        let Ok(mut q) = self.inbox.lock() else {
            return Vec::new();
        };
        q.drain(..).filter_map(|t| ViewerEvent::parse(&t)).collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn messages_are_valid_json_for_the_viewer() {
        assert_eq!(ViewerMessage::Fit.to_json(), json!({"type": "fit"}));
        let m = ViewerMessage::LoadModel(".soma/model.glb".into());
        assert_eq!(
            m.to_json()["url"],
            format!("{}/model/.soma/model.glb", base_url())
        );
        assert!(m.script().starts_with("window.soma&&window.soma.receive({"));
        let n = ViewerMessage::Navigation {
            bindings: json!([{"mod": "", "button": "left", "action": "rotate"}]),
            invert_zoom: true,
        };
        assert_eq!(n.to_json()["invertZoom"], true);
    }

    #[test]
    fn markup_png_arrives_as_bytes() {
        assert_eq!(
            decode_data_url("data:image/png;base64,iVBORw0="),
            Some(vec![0x89, 0x50, 0x4e, 0x47, 0x0d])
        );
        assert_eq!(decode_data_url("data:text/plain;base64,AAAA"), None);
        assert_eq!(decode_data_url("data:image/png;base64,***"), None);
        let ev =
            ViewerEvent::parse(r#"{"type":"markup_png","data":"data:image/png;base64,iVBORw0="}"#);
        assert_eq!(
            ev,
            Some(ViewerEvent::MarkupPng(vec![0x89, 0x50, 0x4e, 0x47, 0x0d]))
        );
        assert_eq!(
            ViewerMessage::Markup(true).to_json(),
            json!({"type": "markup", "on": true})
        );
    }

    #[test]
    fn overlay_messages_pass_through_both_ways() {
        let m = ViewerMessage::Overlay(json!({"type": "anim_seek", "t": 1.5}));
        assert_eq!(m.to_json(), json!({"type": "anim_seek", "t": 1.5}));
        assert!(m.script().contains("anim_seek"));
        let ev = ViewerEvent::parse(r#"{"type":"anim_state","t":2,"playing":true}"#);
        assert_eq!(
            ev,
            Some(ViewerEvent::Overlay(
                json!({"type": "anim_state", "t": 2, "playing": true})
            ))
        );
        assert!(matches!(
            ViewerEvent::parse(r#"{"type":"result_error","message":"x"}"#),
            Some(ViewerEvent::Overlay(_))
        ));
    }

    #[test]
    fn tool_messages() {
        let s = ViewerMessage::Section {
            enabled: true,
            axis: "z".into(),
            offset: 0.5,
            flip: false,
        }
        .to_json();
        assert_eq!(
            (
                s["type"].as_str(),
                s["section"]["axis"].as_str(),
                s["section"]["offset"].as_f64()
            ),
            (Some("section"), Some("z"), Some(0.5))
        );
        assert_eq!(ViewerMessage::Explode(0.25).to_json()["amount"], 0.25);
        assert_eq!(
            ViewerMessage::Title("Bracket".into()).to_json(),
            json!({"type": "title", "name": "Bracket"})
        );
        assert_eq!(
            ViewerMessage::Visibility {
                name: "base".into(),
                visible: false
            }
            .to_json()["visible"],
            false
        );
        assert_eq!(
            ViewerEvent::parse(r#"{"type":"stats","stats":{"explode":0.5}}"#),
            Some(ViewerEvent::Stats(json!({"explode": 0.5})))
        );
    }

    #[test]
    fn events_from_the_viewer() {
        assert_eq!(
            ViewerEvent::parse(r#"{"type":"ready"}"#),
            Some(ViewerEvent::Ready)
        );
        assert_eq!(
            ViewerEvent::parse(r#"{"type":"loaded","parts":["a","b"],"size":[1,2,3.5]}"#),
            Some(ViewerEvent::Loaded {
                parts: vec!["a".into(), "b".into()],
                size: [1.0, 2.0, 3.5]
            })
        );
        assert_eq!(
            ViewerEvent::parse(r#"{"type":"pick","name":null}"#),
            Some(ViewerEvent::Pick(None))
        );
        assert_eq!(ViewerEvent::parse("not json"), None);
        assert_eq!(ViewerEvent::parse(r#"{"type":"other"}"#), None);
    }

    #[test]
    fn serves_page_script_and_only_files_inside_the_model() {
        let d = tempfile::tempdir().unwrap();
        std::fs::create_dir_all(d.path().join(".soma")).unwrap();
        std::fs::write(d.path().join(".soma/model.glb"), b"glb").unwrap();
        let root = Some(d.path().to_path_buf());
        assert_eq!(serve(&root, "/").status(), StatusCode::OK);
        assert_eq!(serve(&root, "/viewer.js").body().len(), VIEWER_JS.len());
        let glb = serve(&root, "/model/.soma/model.glb");
        assert_eq!(
            (glb.status(), glb.body().as_ref()),
            (StatusCode::OK, b"glb".as_ref())
        );
        assert_eq!(glb.headers()["Content-Type"], "model/gltf-binary");
        assert_eq!(
            serve(&root, "/model/../../etc/passwd").status(),
            StatusCode::NOT_FOUND
        );
        assert_eq!(
            serve(&None, "/model/.soma/model.glb").status(),
            StatusCode::NOT_FOUND
        );
    }
}

#[cfg(test)]
mod feature_tests {
    use super::*;

    #[test]
    fn messages_of_the_cards_and_previews() {
        assert_eq!(
            ViewerMessage::LoadPreview("abc1234/model.glb".into()).to_json()["url"],
            format!("{}/preview/abc1234/model.glb", base_url())
        );
        let src = ViewerMessage::Source {
            source: json!({"preview": "abc1234"}),
            map_url: preview_url("abc1234/model.map.json"),
        }
        .to_json();
        assert_eq!(src["type"], "source");
        assert_eq!(src["source"]["preview"], "abc1234");
        assert!(
            src["mapUrl"]
                .as_str()
                .unwrap()
                .ends_with("/preview/abc1234/model.map.json")
        );
        assert_eq!(
            ViewerMessage::Reply {
                rid: 7,
                response: json!({"ok": true})
            }
            .to_json(),
            json!({"type": "ext_reply", "rid": 7, "response": {"ok": true}})
        );
        assert_eq!(
            ViewerMessage::BuildError(None).to_json(),
            json!({"type": "build_error", "error": null})
        );
        assert_eq!(
            ViewerMessage::BuildError(Some(json!({"message": "boom"}))).to_json()["error"]["message"],
            "boom"
        );
        let b = ViewerMessage::Banner {
            kind: "file".into(),
            info: Some(json!({"title": "a.step"})),
        }
        .to_json();
        assert_eq!(
            (b["kind"].as_str(), b["info"]["title"].as_str()),
            (Some("file"), Some("a.step"))
        );
        assert_eq!(
            ViewerMessage::Raw(json!({"type": "measure_demo"})).to_json(),
            json!({"type": "measure_demo"})
        );
        assert_eq!(
            ViewerMessage::Units {
                decimals: 2,
                units: "in".into()
            }
            .to_json(),
            json!({"type": "units", "decimals": 2, "units": "in"})
        );
        // every message is a valid JS expression in the delivering script
        assert!(
            ViewerMessage::BuildError(None)
                .script()
                .starts_with("window.soma&&window.soma.receive({")
        );
    }

    #[test]
    fn requests_of_the_viewer_arrive_whole() {
        let t = r#"{"type":"ext","op":"measure_query","rid":3,"source":"live"}"#;
        match ViewerEvent::parse(t) {
            Some(ViewerEvent::Ext(v)) => {
                assert_eq!(
                    (v["op"].as_str(), v["rid"].as_u64()),
                    (Some("measure_query"), Some(3))
                );
            }
            other => panic!("{other:?}"),
        }
        assert_eq!(
            ViewerEvent::parse(r#"{"type":"ext"}"#),
            None,
            "no op, no request"
        );
    }

    #[test]
    fn the_preview_root_is_served_and_stays_inside() {
        let d = std::env::temp_dir().join(format!("soma-serve-{}", std::process::id()));
        std::fs::create_dir_all(d.join("abc1234")).unwrap();
        std::fs::write(d.join("abc1234/model.glb"), b"glb").unwrap();
        let secret = d
            .parent()
            .unwrap()
            .join(format!("soma-serve-secret-{}.txt", std::process::id()));
        std::fs::write(&secret, b"secret").unwrap();
        let root = Some(d.clone());
        let ok = serve_in(&None, &root, "/preview/abc1234/model.glb");
        assert_eq!(ok.status(), StatusCode::OK);
        assert_eq!(ok.body().as_ref(), b"glb");
        let name = secret.file_name().unwrap().to_string_lossy().into_owned();
        assert_eq!(
            serve_in(&None, &root, &format!("/preview/../{name}")).status(),
            StatusCode::NOT_FOUND
        );
        assert_eq!(
            serve_in(&None, &None, "/preview/abc1234/model.glb").status(),
            StatusCode::NOT_FOUND
        );
        let _ = std::fs::remove_dir_all(&d);
        let _ = std::fs::remove_file(&secret);
    }
}
