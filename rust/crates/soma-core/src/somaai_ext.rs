//! The chat composer's logic (`app/src/renderer/chat.ts`, `aiparts.ts`) and the extension wiring of LazyCAD AI
//! (`app/src/main/somaai.ts`): pictures in a prompt, the effort chip, and which extension files pi is started with.
//!
//! `web_fetch` and `part_library` are not separate extensions: SOMA's `soma.ts` registers both (it imports `webfetch.ts` and
//! `partlib.ts` from its own folder), so pi needs `-e soma.ts` and nothing else. `check_extension_files` verifies that those
//! imports resolve, so a broken installation says so instead of starting an agent without its web tools. pi-web-search is the
//! one real second extension (`search_extension`).

use serde_json::{Value, json};
use std::path::{Path, PathBuf};

/// Larger pictures are refused (8 MB, as in the Electron app).
pub const MAX_IMAGE: u64 = 8 * 1024 * 1024;

/// pi's thinking levels, how long the model thinks before it answers.
pub const EFFORT_LEVELS: [&str; 7] = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
/// pi's level when nothing is saved.
pub const PI_DEFAULT_EFFORT: &str = "medium";
/// The recommendation says that more effort gives better results.
pub const RECOMMENDED_EFFORT: &str = "high";

pub fn is_effort(v: &str) -> bool {
    EFFORT_LEVELS.contains(&v)
}

pub fn effort_label(level: &str) -> &'static str {
    match level {
        "off" => "Off",
        "minimal" => "Minimal",
        "low" => "Low",
        "medium" => "Medium",
        "high" => "High",
        "xhigh" => "Extra high",
        "max" => "Max",
        _ => "Effort",
    }
}

/// The effort pi runs with and the ones its model offers, from `get_state` and `get_available_thinking_levels`.
pub fn read_effort(state: &Value, available: &Value) -> (Option<String>, Vec<String>) {
    let cur = state["thinkingLevel"]
        .as_str()
        .filter(|l| is_effort(l))
        .map(String::from);
    let levels = available["levels"]
        .as_array()
        .map(|a| {
            a.iter()
                .filter_map(Value::as_str)
                .filter(|l| is_effort(l))
                .map(String::from)
                .collect()
        })
        .unwrap_or_default();
    (cur, levels)
}

/// The command that changes the effort.
pub fn set_effort_command(level: &str) -> Result<Value, String> {
    if !is_effort(level) {
        return Err(format!("Unknown effort: {level}."));
    }
    Ok(json!({"type": "set_thinking_level", "level": level}))
}

/// A picture for a prompt: base64 data and its type, never a path (pi gets the bytes).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Attachment {
    pub name: String,
    pub mime: &'static str,
    pub data: String,
}

/// The type of a picture from its first bytes (the extension is not trusted).
pub fn sniff_image(bytes: &[u8]) -> Option<&'static str> {
    if bytes.starts_with(&[0x89, b'P', b'N', b'G']) {
        Some("image/png")
    } else if bytes.starts_with(&[0xFF, 0xD8, 0xFF]) {
        Some("image/jpeg")
    } else if bytes.starts_with(b"GIF8") {
        Some("image/gif")
    } else if bytes.len() > 12 && &bytes[..4] == b"RIFF" && &bytes[8..12] == b"WEBP" {
        Some("image/webp")
    } else {
        None
    }
}

const B64: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/// Standard base64 with padding (kept here to avoid a dependency for one function).
pub fn base64(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for c in bytes.chunks(3) {
        let n = (u32::from(c[0]) << 16)
            | (u32::from(*c.get(1).unwrap_or(&0)) << 8)
            | u32::from(*c.get(2).unwrap_or(&0));
        out.push(B64[(n >> 18) as usize & 63] as char);
        out.push(B64[(n >> 12) as usize & 63] as char);
        out.push(if c.len() > 1 {
            B64[(n >> 6) as usize & 63] as char
        } else {
            '='
        });
        out.push(if c.len() > 2 {
            B64[n as usize & 63] as char
        } else {
            '='
        });
    }
    out
}

/// Reads a picture file for a prompt. Other files go into the model with Import, not into the chat.
pub fn load_image(path: &Path) -> Result<Attachment, String> {
    let name = path.file_name().map_or_else(
        || "Picture".to_string(),
        |n| n.to_string_lossy().into_owned(),
    );
    let meta = std::fs::metadata(path).map_err(|e| format!("{name} could not be read: {e}"))?;
    if meta.len() > MAX_IMAGE {
        return Err(format!("{name} is larger than 8 MB."));
    }
    let bytes = std::fs::read(path).map_err(|e| format!("{name} could not be read: {e}"))?;
    attachment_from_bytes(&name, &bytes)
}

/// A picture that came from the clipboard or a drop (no file to read): the same checks as `load_image`.
pub fn attachment_from_bytes(name: &str, bytes: &[u8]) -> Result<Attachment, String> {
    if bytes.len() as u64 > MAX_IMAGE {
        return Err(format!("{name} is larger than 8 MB."));
    }
    let mime = sniff_image(bytes).ok_or_else(|| {
        format!("{name} is not a picture. Other files go into the model with Import.")
    })?;
    Ok(Attachment {
        name: name.to_string(),
        mime,
        data: base64(bytes),
    })
}

/// The `prompt` command, with pictures when there are any. Fails when the whole command would be too large for pi.
pub fn prompt_command(message: &str, images: &[Attachment]) -> Result<Value, String> {
    let mut cmd = json!({"type": "prompt", "message": message});
    if !images.is_empty() {
        cmd["images"] = Value::Array(
            images
                .iter()
                .map(|m| json!({"type": "image", "data": m.data, "mimeType": m.mime}))
                .collect(),
        );
    }
    if cmd.to_string().len() > crate::somaai::MAX_COMMAND {
        return Err("The message is too large (images included).".into());
    }
    Ok(cmd)
}

/// SOMA's own extension (`soma.ts`) and the files it imports. Returns the extension, or what is missing.
pub fn check_extension_files(ai_resources: &Path) -> Result<PathBuf, String> {
    let own = ai_resources.join("soma.ts");
    let missing: Vec<&str> = ["soma.ts", "webfetch.ts", "partlib.ts"]
        .into_iter()
        .filter(|f| !ai_resources.join(f).exists())
        .collect();
    if missing.is_empty() {
        Ok(own)
    } else {
        Err(format!(
            "LazyCAD AI is missing {} (web_fetch and part_library need them). Please reinstall SOMA.",
            missing.join(", ")
        ))
    }
}

/// pi-web-search: `SOMA_PI_SEARCH` (the package folder), else `app/node_modules/pi-web-search` of the repository. None when
/// the installation lacks it: LazyCAD AI then works without web search, as in the Electron app.
pub fn search_extension() -> Option<PathBuf> {
    let dir = std::env::var_os("SOMA_PI_SEARCH")
        .map(PathBuf::from)
        .unwrap_or_else(|| {
            Path::new(env!("CARGO_MANIFEST_DIR")).join("../../../app/node_modules/pi-web-search")
        });
    dir.join("package.json").exists().then_some(dir)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn base64_matches_the_standard_vectors() {
        assert_eq!(base64(b""), "");
        assert_eq!(base64(b"f"), "Zg==");
        assert_eq!(base64(b"fo"), "Zm8=");
        assert_eq!(base64(b"foo"), "Zm9v");
        assert_eq!(base64(b"foobar"), "Zm9vYmFy");
    }

    #[test]
    fn pictures_are_recognised_by_content() {
        let d = tempfile::tempdir().unwrap();
        let png = d.path().join("a.txt"); // a wrong extension does not matter
        std::fs::write(&png, [0x89, b'P', b'N', b'G', 1, 2, 3]).unwrap();
        let a = load_image(&png).unwrap();
        assert_eq!((a.mime, a.name.as_str()), ("image/png", "a.txt"));
        assert_eq!(a.data, base64(&[0x89, b'P', b'N', b'G', 1, 2, 3]));
        let text = d.path().join("b.png");
        std::fs::write(&text, "hello").unwrap();
        assert!(load_image(&text).unwrap_err().contains("not a picture"));
        let mut webp = b"RIFF\0\0\0\0WEBPVP8 ".to_vec();
        webp.extend([0; 4]);
        assert_eq!(sniff_image(&webp), Some("image/webp"));
        assert_eq!(sniff_image(&[0xFF, 0xD8, 0xFF, 0xE0]), Some("image/jpeg"));
        assert!(load_image(&d.path().join("none.png")).is_err());
    }

    #[test]
    fn a_large_picture_is_refused() {
        let d = tempfile::tempdir().unwrap();
        let f = d.path().join("big.png");
        let mut b = vec![0x89, b'P', b'N', b'G'];
        b.resize(MAX_IMAGE as usize + 1, 0);
        std::fs::write(&f, b).unwrap();
        assert!(load_image(&f).unwrap_err().contains("8 MB"));
    }

    #[test]
    fn the_prompt_carries_pictures_in_pi_format() {
        assert_eq!(
            prompt_command("hi", &[]).unwrap(),
            json!({"type": "prompt", "message": "hi"})
        );
        let img = Attachment {
            name: "x".into(),
            mime: "image/png",
            data: "QUJD".into(),
        };
        let c = prompt_command("see", &[img]).unwrap();
        assert_eq!(
            c["images"][0],
            json!({"type": "image", "data": "QUJD", "mimeType": "image/png"})
        );
        assert!(crate::somaai::COMMANDS.contains(&c["type"].as_str().unwrap()));
    }

    #[test]
    fn effort_is_read_and_checked() {
        let (cur, levels) = read_effort(
            &json!({"thinkingLevel": "high"}),
            &json!({"levels": ["off", "low", "bogus", "high"]}),
        );
        assert_eq!(cur.as_deref(), Some("high"));
        assert_eq!(levels, ["off", "low", "high"]);
        assert_eq!(read_effort(&json!({}), &json!({})), (None, vec![]));
        assert_eq!(
            set_effort_command("xhigh").unwrap(),
            json!({"type": "set_thinking_level", "level": "xhigh"})
        );
        assert!(set_effort_command("turbo").is_err());
        assert_eq!(effort_label("xhigh"), "Extra high");
        assert!(crate::somaai::COMMANDS.contains(&"set_thinking_level"));
    }

    #[test]
    fn the_extension_files_are_checked_together() {
        let d = tempfile::tempdir().unwrap();
        std::fs::write(d.path().join("soma.ts"), "").unwrap();
        let e = check_extension_files(d.path()).unwrap_err();
        assert!(e.contains("webfetch.ts") && e.contains("partlib.ts"));
        std::fs::write(d.path().join("webfetch.ts"), "").unwrap();
        std::fs::write(d.path().join("partlib.ts"), "").unwrap();
        assert_eq!(
            check_extension_files(d.path()).unwrap(),
            d.path().join("soma.ts")
        );
        // the repository's own files are complete
        let repo = Path::new(env!("CARGO_MANIFEST_DIR")).join("../../../app/resources/somaai");
        assert!(check_extension_files(&repo).is_ok());
    }

    #[test]
    fn pasted_bytes_are_checked_like_files() {
        let png = [0x89, b'P', b'N', b'G', 1, 2, 3];
        let a = attachment_from_bytes("Pasted picture", &png).unwrap();
        assert_eq!((a.mime, a.name.as_str()), ("image/png", "Pasted picture"));
        assert!(attachment_from_bytes("x", b"hello").is_err());
    }
}
