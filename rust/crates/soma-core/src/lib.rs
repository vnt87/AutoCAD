//! Main-process logic of SOMA, ported from `app/src/main/` (see `rust/MAP.md`).

// The verified port of `app/src/shared/` (`crates/shared-rs`, 4180/4180 recorded cases), compiled in here from the same
// files without its napi bindings, so this crate builds for every target without Node.
#[allow(dead_code)]
#[path = "../../shared-rs/src/js.rs"]
pub mod js;
#[allow(dead_code)]
#[path = "../../shared-rs/src/port.rs"]
pub mod shared;

pub mod agents;
pub mod aiauth;
pub mod analysis;
pub mod animations;
pub mod build;
pub mod buildrun;
pub mod chat;
pub mod chatview;
pub mod coalesce;
pub mod components;
pub mod cqio;
pub mod direct;
pub mod drawings;
pub mod dxf;
pub mod edits;
pub mod export;
pub mod files;
pub mod folders;
pub mod fsutil;
pub mod git;
pub mod js_number;
pub mod measure;
pub mod openlock;
pub mod packages;
pub mod params;
pub mod paths;
pub mod pdfpages;
pub mod plan;
pub mod previews;
pub mod printing;
pub mod projects;
pub mod render;
pub mod scene;
pub mod settings;
pub mod skilllibrary;
pub mod skills;
pub mod somaai;
pub mod somaai_ext;
pub mod somaai_external;
pub mod somaai_settings;
pub mod somaai_signin;
pub mod storage;
pub mod stress;
pub mod treeview;
pub mod units;
pub mod updates;
pub mod workspace;
pub mod zipio;
