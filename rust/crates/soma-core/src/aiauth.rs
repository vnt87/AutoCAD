//! Sign-in of SOMA AI (`app/src/main/somaaiauth.ts`). pi keeps it in `auth.json` of its own folder; SOMA reads and writes
//! that file only here. Done here: API keys (written in pi's format `{type: "api_key", key}`, as pi's own `/login` does),
//! signing out, the default model and effort. Not done: "Sign in with ChatGPT" and "with GitHub Copilot", which run pi's
//! SDK through `signin.mjs` and an interactive browser flow (I-016).

use crate::somaai::write_json_private;
use serde_json::{Map, Value, json};
use std::fs;
use std::path::Path;

/// `(id, label)` of the providers an API key can be saved for.
pub const KEY_PROVIDERS: [(&str, &str); 6] = [
    ("anthropic", "Anthropic (Claude)"),
    ("openai", "OpenAI"),
    ("google", "Google Gemini"),
    ("openrouter", "OpenRouter"),
    ("opencode", "OpenCode Zen"),
    ("opencode-go", "OpenCode Go"),
];
const ACCOUNT_PROVIDERS: [&str; 2] = ["openai", "github-copilot"];
const EFFORT_LEVELS: [&str; 7] = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];

/// The model SOMA chooses after signing in, per provider. Providers without an entry keep pi's choice.
fn recommended(provider: &str) -> Option<&'static str> {
    Some(match provider {
        "openai" => "gpt-6.2-astra",
        "anthropic" | "opencode" => "claude-opus-5-5",
        "openrouter" => "anthropic/claude-opus-5.5",
        "github-copilot" => "claude-opus-5.5",
        _ => return None,
    })
}

fn known(provider: &str) -> bool {
    ACCOUNT_PROVIDERS.contains(&provider) || KEY_PROVIDERS.iter().any(|(id, _)| *id == provider)
}

/// A JSON object file of pi's folder; a missing file is empty, one that is not valid JSON is an error (nothing is
/// overwritten silently).
fn read_object(file: &Path) -> Result<Map<String, Value>, String> {
    match fs::read_to_string(file) {
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(Map::new()),
        Err(e) => Err(e.to_string()),
        Ok(t) => match serde_json::from_str::<Value>(&t) {
            Ok(Value::Object(o)) => Ok(o),
            _ => Err(format!(
                "{} is not valid JSON. Fix or remove it first.",
                file.display()
            )),
        },
    }
}

fn write_object(file: &Path, o: Map<String, Value>) -> Result<(), String> {
    write_json_private(file, &Value::Object(o)).map_err(|e| e.to_string())
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Account {
    pub provider: String,
    /// `oauth` or `api_key`.
    pub kind: String,
}

/// The saved sign-ins SOMA offers (others in `auth.json` stay as they are and are not shown).
pub fn accounts(ai_dir: &Path) -> Vec<Account> {
    let Ok(data) = read_object(&ai_dir.join("auth.json")) else {
        return Vec::new();
    };
    data.iter()
        .filter_map(|(provider, v)| {
            let kind = v["type"].as_str()?;
            (known(provider) && (kind == "oauth" || kind == "api_key")).then(|| Account {
                provider: provider.clone(),
                kind: kind.to_string(),
            })
        })
        .collect()
}

/// After signing in, pi starts with the recommended model of that provider, or its own choice there.
fn select_provider(settings: &mut Map<String, Value>, provider: &str, auth: &Map<String, Value>) {
    let model = if provider == "github-copilot" {
        crate::shared::choose_copilot_default(
            auth.get(provider).cloned().unwrap_or(Value::Null),
            if settings.get("defaultProvider").and_then(Value::as_str) == Some(provider) {
                settings.get("defaultModel").cloned().unwrap_or(Value::Null)
            } else {
                Value::Null
            },
        )
        .ok()
        .flatten()
    } else {
        recommended(provider).map(String::from)
    };
    settings.insert("defaultProvider".into(), json!(provider));
    match model {
        Some(m) => {
            settings.insert("defaultModel".into(), json!(m));
        }
        None => {
            settings.remove("defaultModel");
        }
    }
}

/// Saves an API key and makes its provider the default.
pub fn save_api_key(ai_dir: &Path, provider: &str, key: &str) -> Result<(), String> {
    if !KEY_PROVIDERS.iter().any(|(id, _)| *id == provider) {
        return Err("Unknown provider.".into());
    }
    let k = key.trim();
    if k.is_empty() {
        return Err("Paste the key first.".into());
    }
    if k.chars().count() > 4000 || k.chars().any(char::is_whitespace) {
        return Err(
            "This does not look like an API key: it contains spaces or line breaks.".into(),
        );
    }
    let wrap = |e: String| format!("The key could not be saved: {e}");
    let auth_file = ai_dir.join("auth.json");
    let mut auth = read_object(&auth_file).map_err(wrap)?;
    auth.insert(provider.into(), json!({"type": "api_key", "key": k}));
    write_object(&auth_file, auth).map_err(wrap)?;
    let settings_file = ai_dir.join("settings.json");
    let mut s = read_object(&settings_file).map_err(wrap)?;
    select_provider(&mut s, provider, &Map::new());
    write_object(&settings_file, s).map_err(wrap)
}

/// Removes a sign-in from this computer. A token stays valid at the provider until it expires (as with pi's `/logout`).
pub fn sign_out(ai_dir: &Path, provider: &str) -> Result<(), String> {
    if !known(provider) {
        return Err("Unknown provider.".into());
    }
    let wrap = |e: String| format!("Signing out did not work: {e}");
    let auth_file = ai_dir.join("auth.json");
    let mut auth = read_object(&auth_file).map_err(wrap)?;
    auth.remove(provider);
    write_object(&auth_file, auth.clone()).map_err(wrap)?;
    let settings_file = ai_dir.join("settings.json");
    let mut s = read_object(&settings_file).map_err(wrap)?;
    if s.get("defaultProvider").and_then(Value::as_str) == Some(provider) {
        // Another sign-in, if there is one, takes over
        match accounts(ai_dir).into_iter().next() {
            Some(next) => select_provider(&mut s, &next.provider, &auth),
            None => {
                s.remove("defaultProvider");
                s.remove("defaultModel");
            }
        }
        write_object(&settings_file, s).map_err(wrap)?;
    }
    Ok(())
}

/// The model pi starts with (`settings.json`); `None` when pi chooses.
pub fn default_model(ai_dir: &Path) -> Option<(String, String)> {
    let s = read_object(&ai_dir.join("settings.json")).ok()?;
    Some((
        s.get("defaultProvider")?.as_str()?.to_string(),
        s.get("defaultModel")?.as_str()?.to_string(),
    ))
}

/// The model for new conversations (`settings.json`).
pub fn set_default_model(ai_dir: &Path, provider: &str, model_id: &str) -> Result<(), String> {
    if provider.is_empty() || model_id.is_empty() {
        return Err("Unknown model.".into());
    }
    let wrap = |e: String| format!("The model could not be saved: {e}");
    let file = ai_dir.join("settings.json");
    let mut s = read_object(&file).map_err(wrap)?;
    s.insert("defaultProvider".into(), json!(provider));
    s.insert("defaultModel".into(), json!(model_id));
    write_object(&file, s).map_err(wrap)
}

/// The effort pi starts new conversations with; `None` when pi's own default applies.
pub fn default_effort(ai_dir: &Path) -> Option<String> {
    let s = read_object(&ai_dir.join("settings.json")).ok()?;
    s.get("defaultThinkingLevel")?
        .as_str()
        .filter(|l| EFFORT_LEVELS.contains(l))
        .map(String::from)
}

/// The effort for new conversations. pi clamps it to what the model supports.
pub fn set_default_effort(ai_dir: &Path, level: &str) -> Result<(), String> {
    if !EFFORT_LEVELS.contains(&level) {
        return Err("Unknown effort.".into());
    }
    let wrap = |e: String| format!("The effort could not be saved: {e}");
    let file = ai_dir.join("settings.json");
    let mut s = read_object(&file).map_err(wrap)?;
    s.insert("defaultThinkingLevel".into(), json!(level));
    write_object(&file, s).map_err(wrap)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn read(dir: &Path, f: &str) -> Value {
        serde_json::from_str(&fs::read_to_string(dir.join(f)).unwrap()).unwrap()
    }

    #[test]
    fn a_key_is_saved_in_pis_format_and_becomes_the_default() {
        let d = tempfile::tempdir().unwrap();
        fs::write(
            d.path().join("auth.json"),
            r#"{"someone-else":{"type":"oauth","x":1}}"#,
        )
        .unwrap();
        fs::write(
            d.path().join("settings.json"),
            r#"{"quietStartup":true,"defaultModel":"old"}"#,
        )
        .unwrap();
        save_api_key(d.path(), "anthropic", "  sk-ant-123 ").unwrap();
        let auth = read(d.path(), "auth.json");
        assert_eq!(
            auth["anthropic"],
            json!({"type": "api_key", "key": "sk-ant-123"})
        );
        assert_eq!(auth["someone-else"]["x"], 1, "other entries stay");
        let s = read(d.path(), "settings.json");
        assert_eq!(
            (
                s["defaultProvider"].as_str(),
                s["defaultModel"].as_str(),
                s["quietStartup"].as_bool()
            ),
            (Some("anthropic"), Some("claude-opus-5-5"), Some(true))
        );
        assert_eq!(
            accounts(d.path()),
            [Account {
                provider: "anthropic".into(),
                kind: "api_key".into()
            }],
            "only providers SOMA offers are shown"
        );
        assert_eq!(
            default_model(d.path()),
            Some(("anthropic".into(), "claude-opus-5-5".into()))
        );
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            assert_eq!(
                fs::metadata(d.path().join("auth.json"))
                    .unwrap()
                    .permissions()
                    .mode()
                    & 0o777,
                0o600,
                "the key file is private"
            );
        }
    }

    #[test]
    fn bad_keys_and_providers_are_refused() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(
            save_api_key(d.path(), "nope", "k").unwrap_err(),
            "Unknown provider."
        );
        assert_eq!(
            save_api_key(d.path(), "openai", "  ").unwrap_err(),
            "Paste the key first."
        );
        assert!(
            save_api_key(d.path(), "openai", "sk a b")
                .unwrap_err()
                .starts_with("This does not look like an API key")
        );
        assert!(save_api_key(d.path(), "openai", &"k".repeat(4001)).is_err());
        assert!(!d.path().join("auth.json").exists());
        // a broken auth.json is never overwritten
        fs::write(d.path().join("auth.json"), "{ broken").unwrap();
        assert!(
            save_api_key(d.path(), "openai", "sk-1")
                .unwrap_err()
                .contains("not valid JSON")
        );
        assert_eq!(
            fs::read_to_string(d.path().join("auth.json")).unwrap(),
            "{ broken"
        );
    }

    #[test]
    fn signing_out_hands_the_default_to_another_account() {
        let d = tempfile::tempdir().unwrap();
        save_api_key(d.path(), "openai", "sk-o").unwrap();
        save_api_key(d.path(), "anthropic", "sk-a").unwrap();
        assert_eq!(default_model(d.path()).unwrap().0, "anthropic");
        sign_out(d.path(), "anthropic").unwrap();
        assert_eq!(
            default_model(d.path()),
            Some(("openai".into(), "gpt-6.2-astra".into()))
        );
        sign_out(d.path(), "openai").unwrap();
        assert_eq!(default_model(d.path()), None);
        assert!(accounts(d.path()).is_empty());
        assert_eq!(sign_out(d.path(), "nope").unwrap_err(), "Unknown provider.");
        // signing out of one that is not the default leaves the default alone
        save_api_key(d.path(), "google", "g").unwrap();
        save_api_key(d.path(), "openrouter", "r").unwrap();
        sign_out(d.path(), "google").unwrap();
        assert_eq!(default_model(d.path()).unwrap().0, "openrouter");
    }

    #[test]
    fn the_default_model_can_be_set() {
        let d = tempfile::tempdir().unwrap();
        set_default_model(d.path(), "openai", "gpt-x").unwrap();
        assert_eq!(
            default_model(d.path()),
            Some(("openai".into(), "gpt-x".into()))
        );
        assert!(set_default_model(d.path(), "", "x").is_err());
    }

    #[test]
    fn effort() {
        let d = tempfile::tempdir().unwrap();
        assert_eq!(default_effort(d.path()), None);
        set_default_effort(d.path(), "high").unwrap();
        assert_eq!(default_effort(d.path()).as_deref(), Some("high"));
        assert_eq!(
            set_default_effort(d.path(), "extreme").unwrap_err(),
            "Unknown effort."
        );
        fs::write(
            d.path().join("settings.json"),
            r#"{"defaultThinkingLevel":"bogus"}"#,
        )
        .unwrap();
        assert_eq!(default_effort(d.path()), None);
    }
}
