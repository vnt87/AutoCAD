//! JS bindings for `app/src/shared/`: generated from the signatures in `port.rs` by rust-anything.
//! Regenerate with `rust-anything refresh` after changing them.

use napi_derive::napi;

pub mod js;
pub mod port;
pub mod wire;

#[allow(unused_imports)]
use serde_json::Value;
pub mod utf16;

fn panic_message(payload: &(dyn std::any::Any + Send)) -> String {
    payload
        .downcast_ref::<&str>()
        .map(|s| (*s).to_string())
        .or_else(|| payload.downcast_ref::<String>().cloned())
        .unwrap_or_else(|| "unknown panic".into())
}

#[allow(dead_code)]
fn run<T>(f: impl FnOnce() -> Result<T, String>) -> napi::Result<T> {
    match std::panic::catch_unwind(std::panic::AssertUnwindSafe(f)) {
        Ok(result) => result.map_err(napi::Error::from_reason),
        Err(payload) => Err(napi::Error::from_reason(format!(
            "Rust panic: {}",
            panic_message(&*payload)
        ))),
    }
}

/// `readOnlyReason`.
#[napi(js_name = "readOnlyReason")]
pub fn read_only_reason(rel: String) -> napi::Result<Option<String>> {
    run(move || {
        let out = port::read_only_reason(rel)?;
        Ok(out)
    })
}

/// `fileOpBlockReason`.
#[napi(js_name = "fileOpBlockReason")]
pub fn file_op_block_reason(rel: String, op: String) -> napi::Result<Option<String>> {
    run(move || {
        let out = port::file_op_block_reason(rel, op)?;
        Ok(out)
    })
}

/// `affectsBuild`.
#[napi(js_name = "affectsBuild")]
pub fn affects_build(rel: String) -> napi::Result<bool> {
    run(move || {
        let out = port::affects_build(rel)?;
        Ok(out)
    })
}

/// `affectsAnimation`.
#[napi(js_name = "affectsAnimation")]
pub fn affects_animation(rel: String) -> napi::Result<bool> {
    run(move || {
        let out = port::affects_animation(rel)?;
        Ok(out)
    })
}

/// `helpSections`.
#[napi(js_name = "helpSections")]
pub fn help_sections(raw: String) -> napi::Result<String> {
    run(move || {
        let out = port::help_sections(raw)?;
        crate::js::to_json(&out)
    })
}

/// `helpImages`.
#[napi(js_name = "helpImages")]
pub fn help_images(raw: String) -> napi::Result<Vec<String>> {
    run(move || {
        let out = port::help_images(raw)?;
        Ok(out)
    })
}

/// `navPreset`.
#[napi(js_name = "navPreset")]
pub fn nav_preset(id: String) -> napi::Result<String> {
    run(move || {
        let out = port::nav_preset(id)?;
        crate::js::to_json(&out)
    })
}

/// `navAction`.
#[napi(js_name = "navAction")]
pub fn nav_action(id: String, button: String, r#mod: String) -> napi::Result<Option<String>> {
    run(move || {
        let out = port::nav_action(id, button, r#mod)?;
        Ok(out)
    })
}

/// `navLegend`.
#[napi(js_name = "navLegend")]
pub fn nav_legend(id: String) -> napi::Result<String> {
    run(move || {
        let out = port::nav_legend(id)?;
        crate::js::to_json(&out)
    })
}

/// `skillIdFrom`.
#[napi(js_name = "skillIdFrom")]
pub fn skill_id_from(title: String) -> napi::Result<String> {
    run(move || {
        let out = port::skill_id_from(title)?;
        Ok(out)
    })
}

/// `uniqueSkillId`.
#[napi(js_name = "uniqueSkillId")]
pub fn unique_skill_id(base: String, taken: String) -> napi::Result<String> {
    run(move || {
        let taken = crate::js::from_json(&taken)?;
        let out = port::unique_skill_id(base, taken)?;
        Ok(out)
    })
}

/// `accountProvider`.
#[napi(js_name = "accountProvider")]
pub fn account_provider(id: String) -> napi::Result<String> {
    run(move || {
        let out = port::account_provider(id)?;
        crate::js::to_json(&out)
    })
}

/// `isRecommendedModel`.
#[napi(js_name = "isRecommendedModel")]
pub fn is_recommended_model(id: String) -> napi::Result<String> {
    run(move || {
        let out = port::is_recommended_model(id)?;
        crate::js::to_json(&out)
    })
}

/// `chooseCopilotDefault`.
#[napi(js_name = "chooseCopilotDefault")]
pub fn choose_copilot_default(
    credential: String,
    saved: String,
) -> napi::Result<napi::bindgen_prelude::Either<String, ()>> {
    run(move || {
        let credential = crate::js::from_json(&credential)?;
        let saved = crate::js::from_json(&saved)?;
        let out = port::choose_copilot_default(credential, saved)?;
        Ok(out.map_or(
            napi::bindgen_prelude::Either::B(()),
            napi::bindgen_prelude::Either::A,
        ))
    })
}

/// `accountLabel`.
#[napi(js_name = "accountLabel")]
pub fn account_label(a: String) -> napi::Result<String> {
    run(move || {
        let a = crate::js::from_json(&a)?;
        let out = port::account_label(a)?;
        crate::js::to_json(&out)
    })
}

/// `isDisplayUnits`.
#[napi(js_name = "isDisplayUnits")]
pub fn is_display_units(v: String) -> napi::Result<bool> {
    run(move || {
        let v = crate::js::from_json(&v)?;
        let out = port::is_display_units(v)?;
        Ok(out)
    })
}

/// `lengthScale`.
#[napi(js_name = "lengthScale")]
pub fn length_scale(unit: Option<String>) -> napi::Result<Option<f64>> {
    run(move || {
        let out = port::length_scale(unit)?;
        Ok(out)
    })
}

/// `inchDigits`.
#[napi(js_name = "inchDigits")]
pub fn inch_digits(mm_digits: f64) -> napi::Result<String> {
    run(move || {
        let out = port::inch_digits(mm_digits)?;
        crate::js::to_json(&out)
    })
}

/// `shownQty`.
#[napi(js_name = "shownQty")]
pub fn shown_qty(v: f64, unit: String, units: String, digits: Option<f64>) -> napi::Result<String> {
    run(move || {
        let out = port::shown_qty(v, unit, units, digits)?;
        crate::js::to_json(&out)
    })
}

/// `fromShownQty`.
#[napi(js_name = "fromShownQty")]
pub fn from_shown_qty(v: f64, unit: String, units: String) -> napi::Result<String> {
    run(move || {
        let out = port::from_shown_qty(v, unit, units)?;
        crate::js::to_json(&out)
    })
}

/// `parseVersion`.
#[napi(js_name = "parseVersion")]
pub fn parse_version(v: String) -> napi::Result<String> {
    run(move || {
        let v = crate::js::from_json(&v)?;
        let out = port::parse_version(v)?;
        crate::js::to_json(&out)
    })
}

/// `isNewerVersion`.
#[napi(js_name = "isNewerVersion")]
pub fn is_newer_version(v: String, than: String) -> napi::Result<bool> {
    run(move || {
        let v = crate::js::from_json(&v)?;
        let than = crate::js::from_json(&than)?;
        let out = port::is_newer_version(v, than)?;
        Ok(out)
    })
}

/// `isVoiceLanguage`.
#[napi(js_name = "isVoiceLanguage")]
pub fn is_voice_language(v: String) -> napi::Result<bool> {
    run(move || {
        let v = crate::js::from_json(&v)?;
        let out = port::is_voice_language(v)?;
        Ok(out)
    })
}

// ---- the binary wire ------------------------------------------------------------------------

type WireBuffers = (
    napi::bindgen_prelude::Uint8Array,
    napi::bindgen_prelude::Uint8Array,
    napi::bindgen_prelude::Uint32Array,
);

thread_local! {
    static WIRE: std::cell::RefCell<Option<WireBuffers>> = const { std::cell::RefCell::new(None) };
    static PENDING: std::cell::RefCell<Vec<u8>> = const { std::cell::RefCell::new(Vec::new()) };
    static SCRATCH: std::cell::RefCell<Vec<u8>> = const { std::cell::RefCell::new(Vec::new()) };
}

/// Registers the argument, result and argument-length buffers `index.cjs` uses.
#[napi(js_name = "rustAnythingWireInit")]
pub fn rust_anything_wire_init(
    input: napi::bindgen_prelude::Uint8Array,
    output: napi::bindgen_prelude::Uint8Array,
    mut len: napi::bindgen_prelude::Uint32Array,
) {
    WIRE.with(|w| {
        let mut w = w.borrow_mut();
        if let Some((_, _, old)) = w.as_mut() {
            // SAFETY: the call is synchronous; JS does not touch `wLen` until it returns.
            let old = unsafe { old.as_mut() };
            if let Some(owner) = old.get_mut(1) {
                *owner = 0;
            }
        }
        // SAFETY: the call is synchronous; JS does not touch `wLen` until it returns.
        if let Some(owner) = unsafe { len.as_mut() }.get_mut(1) {
            *owner = 1;
        }
        *w = Some((input, output, len));
    });
}

/// Copies a result that did not fit into the (now larger) result buffer.
#[napi(js_name = "rustAnythingWireFlush")]
pub fn rust_anything_wire_flush() -> f64 {
    let bytes = PENDING.with(|p| std::mem::take(&mut *p.borrow_mut()));
    WIRE.with(|w| {
        let mut w = w.borrow_mut();
        let Some((_, output, _)) = w.as_mut() else {
            return -1.0;
        };
        // SAFETY: the call is synchronous; JS does not touch `output` until it returns.
        let out = unsafe { output.as_mut() };
        let n = bytes.len().min(out.len());
        out[..n].copy_from_slice(&bytes[..n]);
        n as f64
    })
}

/// Reads the argument bytes (`wLen[0]` of them), runs `f`, and writes its result; a negative
/// return is the size of a result that did not fit, kept for `rustAnythingWireFlush`.
fn wire_io(
    f: impl FnOnce(&mut wire::Reader, &mut wire::Writer) -> Result<(), String>,
) -> napi::Result<f64> {
    WIRE.with(|cell| {
        let mut guard = cell.borrow_mut();
        let Some((input, output, len)) = guard.as_mut() else {
            return Err(napi::Error::from_reason(
                "rust-anything: the wire buffers are not registered",
            ));
        };
        let len = (len.first().copied().unwrap_or(0) as usize).min(input.len());
        let mut w = wire::Writer(SCRATCH.with(|s| std::mem::take(&mut *s.borrow_mut())));
        w.0.clear();
        let result = run(|| f(&mut wire::Reader::new(&input[..len]), &mut w));
        let keep = |w: wire::Writer| SCRATCH.with(|s| *s.borrow_mut() = w.0);
        match result {
            // A result of another shape than the TS type: JS runs the call through JSON.
            Err(e) if e.reason.starts_with(wire::MISMATCH) => {
                keep(w);
                return Ok(f64::NAN);
            }
            Err(e) => {
                keep(w);
                let mut m = wire::Writer::default();
                m.string16(&e.reason);
                // SAFETY: the call is synchronous; JS does not touch `output` until it returns.
                let out = unsafe { output.as_mut() };
                if m.0.len() > out.len() {
                    return Err(e);
                }
                out[..m.0.len()].copy_from_slice(&m.0);
                return Ok(f64::INFINITY);
            }
            Ok(()) => {}
        }
        // SAFETY: the call is synchronous; JS does not touch `output` until it returns.
        let out = unsafe { output.as_mut() };
        let n = w.0.len();
        if n > out.len() {
            PENDING.with(|p| *p.borrow_mut() = w.0);
            return Ok(-(n as f64));
        }
        out[..n].copy_from_slice(&w.0);
        keep(w);
        Ok(n as f64)
    })
}

/// `readOnlyReason` over the binary wire.
#[napi(js_name = "readOnlyReasonWire")]
pub fn read_only_reason_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let rel: String = r.string16()?;
        let out = &port::read_only_reason(rel)?;
        match out {
            Some(x0) => {
                w.tag(1);
                w.string16(x0);
            }
            None => w.tag(2),
        }
        Ok(())
    })
}

/// `fileOpBlockReason` over the binary wire.
#[napi(js_name = "fileOpBlockReasonWire")]
pub fn file_op_block_reason_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let rel: String = r.string16()?;
        let op: String = r.string16()?;
        let out = &port::file_op_block_reason(rel, op)?;
        match out {
            Some(x0) => {
                w.tag(1);
                w.string16(x0);
            }
            None => w.tag(2),
        }
        Ok(())
    })
}

/// `affectsBuild` over the binary wire.
#[napi(js_name = "affectsBuildWire")]
pub fn affects_build_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let rel: String = r.string16()?;
        let out = &port::affects_build(rel)?;
        w.bool(*out);
        Ok(())
    })
}

/// `affectsAnimation` over the binary wire.
#[napi(js_name = "affectsAnimationWire")]
pub fn affects_animation_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let rel: String = r.string16()?;
        let out = &port::affects_animation(rel)?;
        w.bool(*out);
        Ok(())
    })
}

static S_HELP_SECTIONS_OUT: wire::Schema = wire::Schema::List(&wire::Schema::Obj(&[
    ("title", wire::Schema::Str16),
    ("text", wire::Schema::Str16),
]));

/// `helpSections` over the binary wire.
#[napi(js_name = "helpSectionsWire")]
pub fn help_sections_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let raw: String = r.string16()?;
        let out = &port::help_sections(raw)?;
        w.tag(1);
        w.count(out.len());
        for x0 in out.iter() {
            wire::write_value(w, x0, S_HELP_SECTIONS_OUT.inner())?;
        }
        Ok(())
    })
}

/// `helpImages` over the binary wire.
#[napi(js_name = "helpImagesWire")]
pub fn help_images_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let raw: String = r.string16()?;
        let out = &port::help_images(raw)?;
        w.tag(1);
        w.count(out.len());
        for x0 in out.iter() {
            w.string16(x0);
        }
        Ok(())
    })
}

static S_NAV_PRESET_OUT: wire::Schema = wire::Schema::Dyn;

/// `navPreset` over the binary wire.
#[napi(js_name = "navPresetWire")]
pub fn nav_preset_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let id: String = r.string16()?;
        let out = &port::nav_preset(id)?;
        wire::write_value(w, out, &S_NAV_PRESET_OUT)?;
        Ok(())
    })
}

/// `navAction` over the binary wire.
#[napi(js_name = "navActionWire")]
pub fn nav_action_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let id: String = r.string16()?;
        let button: String = r.string16()?;
        let r#mod: String = r.string16()?;
        let out = &port::nav_action(id, button, r#mod)?;
        match out {
            Some(x0) => {
                w.tag(1);
                w.string16(x0);
            }
            None => w.tag(2),
        }
        Ok(())
    })
}

static S_NAV_LEGEND_OUT: wire::Schema = wire::Schema::List(&wire::Schema::Obj(&[
    ("action", wire::Schema::Str16),
    ("label", wire::Schema::Str16),
    ("how", wire::Schema::Str16),
]));

/// `navLegend` over the binary wire.
#[napi(js_name = "navLegendWire")]
pub fn nav_legend_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let id: String = r.string16()?;
        let out = &port::nav_legend(id)?;
        w.tag(1);
        w.count(out.len());
        for x0 in out.iter() {
            wire::write_value(w, x0, S_NAV_LEGEND_OUT.inner())?;
        }
        Ok(())
    })
}

/// `skillIdFrom` over the binary wire.
#[napi(js_name = "skillIdFromWire")]
pub fn skill_id_from_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let title: String = r.string16()?;
        let out = &port::skill_id_from(title)?;
        w.string16(out);
        Ok(())
    })
}

static S_UNIQUE_SKILL_ID_1: wire::Schema = wire::Schema::Dyn;

/// `uniqueSkillId` over the binary wire.
#[napi(js_name = "uniqueSkillIdWire")]
pub fn unique_skill_id_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let base: String = r.string16()?;
        let taken: serde_json::Value = wire::read_value(r, &S_UNIQUE_SKILL_ID_1)?;
        let out = &port::unique_skill_id(base, taken)?;
        w.string16(out);
        Ok(())
    })
}

static S_ACCOUNT_PROVIDER_OUT: wire::Schema = wire::Schema::Dyn;

/// `accountProvider` over the binary wire.
#[napi(js_name = "accountProviderWire")]
pub fn account_provider_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let id: String = r.string16()?;
        let out = &port::account_provider(id)?;
        wire::write_value(w, out, &S_ACCOUNT_PROVIDER_OUT)?;
        Ok(())
    })
}

static S_IS_RECOMMENDED_MODEL_OUT: wire::Schema = wire::Schema::Dyn;

/// `isRecommendedModel` over the binary wire.
#[napi(js_name = "isRecommendedModelWire")]
pub fn is_recommended_model_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let id: String = r.string16()?;
        let out = &port::is_recommended_model(id)?;
        wire::write_value(w, out, &S_IS_RECOMMENDED_MODEL_OUT)?;
        Ok(())
    })
}

static S_CHOOSE_COPILOT_DEFAULT_0: wire::Schema = wire::Schema::Dyn;
static S_CHOOSE_COPILOT_DEFAULT_1: wire::Schema = wire::Schema::Dyn;

/// `chooseCopilotDefault` over the binary wire.
#[napi(js_name = "chooseCopilotDefaultWire")]
pub fn choose_copilot_default_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let credential: serde_json::Value = wire::read_value(r, &S_CHOOSE_COPILOT_DEFAULT_0)?;
        let saved: serde_json::Value = wire::read_value(r, &S_CHOOSE_COPILOT_DEFAULT_1)?;
        let out = &port::choose_copilot_default(credential, saved)?;
        match out {
            Some(x0) => {
                w.tag(1);
                w.string16(x0);
            }
            None => w.tag(0),
        }
        Ok(())
    })
}

static S_ACCOUNT_LABEL_0: wire::Schema = wire::Schema::Dyn;
static S_ACCOUNT_LABEL_OUT: wire::Schema = wire::Schema::Str16;

/// `accountLabel` over the binary wire.
#[napi(js_name = "accountLabelWire")]
pub fn account_label_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let a: serde_json::Value = wire::read_value(r, &S_ACCOUNT_LABEL_0)?;
        let out = &port::account_label(a)?;
        wire::write_value(w, out, &S_ACCOUNT_LABEL_OUT)?;
        Ok(())
    })
}

static S_IS_DISPLAY_UNITS_0: wire::Schema = wire::Schema::Dyn;

/// `isDisplayUnits` over the binary wire.
#[napi(js_name = "isDisplayUnitsWire")]
pub fn is_display_units_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: serde_json::Value = wire::read_value(r, &S_IS_DISPLAY_UNITS_0)?;
        let out = &port::is_display_units(v)?;
        wire::write_dyn(w, &serde_json::to_value(out).map_err(|e| e.to_string())?);
        Ok(())
    })
}

/// `lengthScale` over the binary wire.
#[napi(js_name = "lengthScaleWire")]
pub fn length_scale_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let unit: Option<String> = r.opt_js(|r| r.string16())?;
        let out = &port::length_scale(unit)?;
        match out {
            Some(x0) => {
                w.tag(1);
                w.f64(*x0);
            }
            None => w.tag(2),
        }
        Ok(())
    })
}

static S_INCH_DIGITS_OUT: wire::Schema = wire::Schema::Dyn;

/// `inchDigits` over the binary wire.
#[napi(js_name = "inchDigitsWire")]
pub fn inch_digits_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let mm_digits: f64 = r.f64()?;
        let out = &port::inch_digits(mm_digits)?;
        wire::write_value(w, out, &S_INCH_DIGITS_OUT)?;
        Ok(())
    })
}

static S_SHOWN_QTY_OUT: wire::Schema = wire::Schema::Obj(&[
    ("v", wire::Schema::Num),
    ("unit", wire::Schema::Str16),
    ("digits", wire::Schema::Num),
]);

/// `shownQty` over the binary wire.
#[napi(js_name = "shownQtyWire")]
pub fn shown_qty_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: f64 = r.f64()?;
        let unit: String = r.string16()?;
        let units: String = r.string16()?;
        let digits: Option<f64> = r.opt_js(|r| r.f64())?;
        let out = &port::shown_qty(v, unit, units, digits)?;
        wire::write_value(w, out, &S_SHOWN_QTY_OUT)?;
        Ok(())
    })
}

static S_FROM_SHOWN_QTY_OUT: wire::Schema = wire::Schema::Dyn;

/// `fromShownQty` over the binary wire.
#[napi(js_name = "fromShownQtyWire")]
pub fn from_shown_qty_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: f64 = r.f64()?;
        let unit: String = r.string16()?;
        let units: String = r.string16()?;
        let out = &port::from_shown_qty(v, unit, units)?;
        wire::write_value(w, out, &S_FROM_SHOWN_QTY_OUT)?;
        Ok(())
    })
}

static S_PARSE_VERSION_0: wire::Schema = wire::Schema::Dyn;

/// `parseVersion` over the binary wire.
#[napi(js_name = "parseVersionWire")]
pub fn parse_version_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: serde_json::Value = wire::read_value(r, &S_PARSE_VERSION_0)?;
        let out = &port::parse_version(v)?;
        wire::write_dyn(w, &serde_json::to_value(out).map_err(|e| e.to_string())?);
        Ok(())
    })
}

static S_IS_NEWER_VERSION_0: wire::Schema = wire::Schema::Dyn;

/// `isNewerVersion` over the binary wire.
#[napi(js_name = "isNewerVersionWire")]
pub fn is_newer_version_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: serde_json::Value = wire::read_value(r, &S_IS_NEWER_VERSION_0)?;
        let than: Option<serde_json::Value> = wire::read_dyn_opt(r)?;
        let out = &port::is_newer_version(v, than)?;
        w.bool(*out);
        Ok(())
    })
}

static S_IS_VOICE_LANGUAGE_0: wire::Schema = wire::Schema::Dyn;

/// `isVoiceLanguage` over the binary wire.
#[napi(js_name = "isVoiceLanguageWire")]
pub fn is_voice_language_wire() -> napi::Result<f64> {
    wire_io(|r, w| {
        let v: serde_json::Value = wire::read_value(r, &S_IS_VOICE_LANGUAGE_0)?;
        let out = &port::is_voice_language(v)?;
        wire::write_dyn(w, &serde_json::to_value(out).map_err(|e| e.to_string())?);
        Ok(())
    })
}
