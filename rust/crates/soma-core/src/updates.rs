//! New version on GitHub (`app/src/main/updates.ts`): asks the list of releases and takes the highest version number. Not
//! `releases/latest`: that skips pre-releases, and CI publishes every 0.x as one. Drafts do not count. Read and show only,
//! the app downloads and installs nothing (E28). The fetch is passed in, so this module does no network itself.

use serde_json::Value;

pub const REPO: &str = "https://github.com/Kai-Jungsthoefel/SOMA";
pub const API: &str = "https://api.github.com/repos/Kai-Jungsthoefel/SOMA/releases?per_page=30";

#[derive(Debug, Clone, PartialEq)]
pub enum UpdateState {
    Skipped,
    Current,
    Newer,
    Error(String),
}

#[derive(Debug, Clone, PartialEq)]
pub struct UpdateInfo {
    pub state: UpdateState,
    pub current: String,
    pub latest: Option<String>,
    pub url: String,
    pub published: Option<String>,
}

/// What a fetch of the release list gave: the HTTP status and the body, or why there was no answer.
pub enum Fetched {
    Answer { status: u16, body: String },
    Failed(String),
}

fn releases_url() -> String {
    format!("{REPO}/releases")
}

fn base(current: &str, state: UpdateState) -> UpdateInfo {
    UpdateInfo {
        state,
        current: current.to_string(),
        latest: None,
        url: releases_url(),
        published: None,
    }
}

fn err(current: &str, msg: impl Into<String>) -> UpdateInfo {
    base(current, UpdateState::Error(msg.into()))
}

fn parts(v: &str) -> Option<[f64; 3]> {
    let p = crate::shared::parse_version(Value::String(v.to_string()))
        .ok()
        .flatten()?;
    let a = p.as_array()?;
    Some([
        a.first()?.as_f64()?,
        a.get(1)?.as_f64()?,
        a.get(2)?.as_f64()?,
    ])
}

fn newer(v: &str, than: &str) -> bool {
    crate::shared::is_newer_version(
        Value::String(v.to_string()),
        Some(Value::String(than.to_string())),
    )
    .unwrap_or(false)
}

/// `enabled` is the setting `updateCheck`: switched off, no request goes out (`fetch` is not called).
pub fn check_update(
    enabled: bool,
    current: &str,
    fetch: impl FnOnce(&str) -> Fetched,
) -> UpdateInfo {
    if !enabled {
        return base(current, UpdateState::Skipped);
    }
    interpret(current, fetch(API))
}

/// Turns the answer into the result. The answer is not trusted: only readable numbers and links to the project's page
/// are taken over.
pub fn interpret(current: &str, fetched: Fetched) -> UpdateInfo {
    let (status, body) = match fetched {
        Fetched::Failed(msg) => {
            let text = if msg.to_lowercase().contains("timeout")
                || msg.to_lowercase().contains("timed out")
                || msg.to_lowercase().contains("abort")
            {
                "GitHub did not answer in time.".to_string()
            } else {
                format!("GitHub could not be reached ({msg}).")
            };
            return err(current, text);
        }
        Fetched::Answer { status, body } => (status, body),
    };
    match status {
        404 => return err(current, "GitHub does not find the project."),
        403 | 429 => {
            return err(
                current,
                "GitHub limits requests at the moment. Try again later.",
            );
        }
        s if !(200..300).contains(&s) => {
            return err(current, format!("GitHub answered with status {s}."));
        }
        _ => {}
    }
    let unreadable = || err(current, "GitHub sent an answer SOMA cannot read.");
    let Ok(Value::Array(all)) = serde_json::from_str::<Value>(&body) else {
        return unreadable();
    };
    let list: Vec<&Value> = all
        .iter()
        .filter(|x| x.is_object() && x["draft"] != true)
        .collect();
    if list.is_empty() {
        return err(current, "GitHub lists no release yet.");
    }
    let tag = |x: &Value| {
        x["tag_name"].as_str().map_or(String::new(), |t| {
            t.trim().trim_start_matches(['v', 'V']).to_string()
        })
    };
    let mut best: Option<&Value> = None;
    for x in &list {
        let v = tag(x);
        if parts(&v).is_some() && best.is_none_or(|b| newer(&v, &tag(b))) {
            best = Some(x);
        }
    }
    let Some(b) = best else {
        let first: String = tag(list[0]).chars().take(40).collect();
        return err(
            current,
            format!(
                "No release has a version SOMA can read ({}).",
                if first.is_empty() { "none" } else { &first }
            ),
        );
    };
    let latest = tag(b);
    let page = b["html_url"]
        .as_str()
        .filter(|u| u.starts_with(&format!("{}/", releases_url())))
        .map_or_else(releases_url, String::from);
    let published = b["published_at"]
        .as_str()
        .filter(|p| p.len() >= 10 && p.as_bytes()[4] == b'-')
        .map(String::from);
    UpdateInfo {
        state: if newer(&latest, current) {
            UpdateState::Newer
        } else {
            UpdateState::Current
        },
        current: current.to_string(),
        latest: Some(latest),
        url: page,
        published,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn answer(body: &str) -> Fetched {
        Fetched::Answer {
            status: 200,
            body: body.to_string(),
        }
    }

    #[test]
    fn switched_off_makes_no_request() {
        let i = check_update(false, "1.1.0", |_| panic!("no request may go out"));
        assert_eq!(i.state, UpdateState::Skipped);
    }

    #[test]
    fn takes_the_highest_version_not_the_first_and_skips_drafts() {
        let body = r#"[
          {"tag_name":"v1.2.0","draft":true},
          {"tag_name":"v1.1.1","html_url":"https://github.com/Kai-Jungsthoefel/SOMA/releases/tag/v1.1.1","published_at":"2026-12-01T10:00:00Z"},
          {"tag_name":"v1.10.0","html_url":"https://evil.example/x"},
          {"tag_name":"nightly"},
          {"tag_name":"v1.9.0"}]"#;
        let i = check_update(true, "1.1.0", |url| {
            assert_eq!(url, API);
            answer(body)
        });
        assert_eq!(
            (i.state, i.latest.as_deref()),
            (UpdateState::Newer, Some("1.10.0"))
        );
        assert_eq!(
            i.url, "https://github.com/Kai-Jungsthoefel/SOMA/releases",
            "a link away from the project's page is not taken over"
        );
        let cur = interpret("1.10.0", answer(body));
        assert_eq!(cur.state, UpdateState::Current);
        let one = interpret(
            "1.0.0",
            answer(
                r#"[{"tag_name":"v1.1.1","html_url":"https://github.com/Kai-Jungsthoefel/SOMA/releases/tag/v1.1.1","published_at":"2026-12-01T10:00:00Z"}]"#,
            ),
        );
        assert_eq!(
            one.url,
            "https://github.com/Kai-Jungsthoefel/SOMA/releases/tag/v1.1.1"
        );
        assert_eq!(one.published.as_deref(), Some("2026-12-01T10:00:00Z"));
    }

    #[test]
    fn every_failure_has_its_words() {
        let e = |f: Fetched| match interpret("1.1.0", f).state {
            UpdateState::Error(m) => m,
            s => panic!("{s:?}"),
        };
        assert_eq!(
            e(Fetched::Answer {
                status: 404,
                body: String::new()
            }),
            "GitHub does not find the project."
        );
        assert_eq!(
            e(Fetched::Answer {
                status: 429,
                body: String::new()
            }),
            "GitHub limits requests at the moment. Try again later."
        );
        assert_eq!(
            e(Fetched::Answer {
                status: 500,
                body: String::new()
            }),
            "GitHub answered with status 500."
        );
        assert_eq!(e(answer("{}")), "GitHub sent an answer SOMA cannot read.");
        assert_eq!(e(answer("[]")), "GitHub lists no release yet.");
        assert_eq!(
            e(answer(r#"[{"tag_name":"nightly"}]"#)),
            "No release has a version SOMA can read (nightly)."
        );
        assert_eq!(
            e(Fetched::Failed("operation timed out".into())),
            "GitHub did not answer in time."
        );
        assert_eq!(
            e(Fetched::Failed("dns".into())),
            "GitHub could not be reached (dns)."
        );
    }
}
