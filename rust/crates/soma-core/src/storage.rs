//! Disk use of the app data per area (`app/src/main/storage.ts`, E81). Only the preview cache can be cleared here;
//! backups and working folders stay as they are (nothing is deleted silently).

use crate::paths::AppDirs;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum StorageArea {
    Appdata,
    Workspaces,
    Backups,
    Previews,
    Thumbnails,
    Skills,
    Logs,
    Somaai,
    Voice,
}

impl StorageArea {
    pub fn parse(s: &str) -> Option<Self> {
        Some(match s {
            "appdata" => Self::Appdata,
            "workspaces" => Self::Workspaces,
            "backups" => Self::Backups,
            "previews" => Self::Previews,
            "thumbnails" => Self::Thumbnails,
            "skills" => Self::Skills,
            "logs" => Self::Logs,
            "somaai" => Self::Somaai,
            "voice" => Self::Voice,
            _ => return None,
        })
    }
}

/// Folders of the areas (the UI names only the id, never a path). `somaai` and `voice` live in folders their modules own.
pub fn area_dir(dirs: &AppDirs, area: StorageArea, somaai: &Path, voice: &Path) -> PathBuf {
    match area {
        StorageArea::Appdata => dirs.user_data.clone(),
        StorageArea::Workspaces => dirs.workspaces(),
        StorageArea::Backups => dirs.backups(),
        StorageArea::Previews => dirs.previews(),
        StorageArea::Thumbnails => dirs.thumbnails(),
        StorageArea::Skills => dirs.user_skills(),
        StorageArea::Logs => dirs.logs(),
        StorageArea::Somaai => somaai.to_path_buf(),
        StorageArea::Voice => voice.to_path_buf(),
    }
}

/// Size of a folder with everything in it. Links do not count (they could leave the app data or loop). Unreadable
/// things are skipped: the number is information, not a basis for a decision.
pub fn folder_size(dir: &Path) -> (u64, u64) {
    let Ok(entries) = fs::read_dir(dir) else {
        return (0, 0);
    };
    let (mut bytes, mut files) = (0, 0);
    for e in entries.flatten() {
        let Ok(ty) = e.file_type() else { continue };
        if ty.is_symlink() {
            continue;
        }
        if ty.is_dir() {
            let (b, f) = folder_size(&e.path());
            bytes += b;
            files += f;
        } else if let Ok(m) = e.metadata() {
            bytes += m.len();
            files += 1;
        }
    }
    (bytes, files)
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ClearResult {
    pub freed: u64,
    pub kept: bool,
    pub failed: usize,
}

/// Empties the preview cache (previews of old versions, E66). The one of the open model (`keep`) stays: a preview being
/// shown or measured reads its files there.
pub fn clear_previews(dirs: &AppDirs, keep: Option<&str>) -> ClearResult {
    let root = dirs.previews();
    let Ok(entries) = fs::read_dir(&root) else {
        return ClearResult {
            freed: 0,
            kept: false,
            failed: 0,
        };
    };
    let (mut freed, mut failed, mut kept) = (0, 0, false);
    for e in entries.flatten() {
        let name = e.file_name().to_string_lossy().into_owned();
        if keep == Some(name.as_str()) {
            kept = true;
            continue;
        }
        let p = e.path();
        let size = match folder_size(&p).0 {
            0 => fs::symlink_metadata(&p).map_or(0, |m| m.len()),
            n => n,
        };
        let removed =
            if p.is_dir() && !fs::symlink_metadata(&p).is_ok_and(|m| m.file_type().is_symlink()) {
                fs::remove_dir_all(&p)
            } else {
                fs::remove_file(&p)
            };
        match removed {
            Ok(()) => freed += size,
            Err(_) => failed += 1,
        }
    }
    ClearResult {
        freed,
        kept,
        failed,
    }
}

fn is_uuid(n: &str) -> bool {
    let parts: Vec<&str> = n.split('-').collect();
    parts.len() == 5
        && parts.iter().zip([8, 4, 4, 4, 12]).all(|(p, len)| {
            p.len() == len
                && p.bytes()
                    .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
        })
}

/// Number of models in `workspaces/` (folders named by a UUID).
pub fn count_models(dirs: &AppDirs) -> usize {
    fs::read_dir(dirs.workspaces()).map_or(0, |d| {
        d.flatten()
            .filter(|e| is_uuid(&e.file_name().to_string_lossy()))
            .count()
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sizes_and_clearing() {
        let d = tempfile::tempdir().unwrap();
        let dirs = AppDirs::new(d.path());
        fs::create_dir_all(dirs.previews().join("open/x")).unwrap();
        fs::create_dir_all(dirs.previews().join("old")).unwrap();
        fs::write(dirs.previews().join("open/x/a"), "12345").unwrap();
        fs::write(dirs.previews().join("old/b"), "123").unwrap();
        fs::write(dirs.previews().join("loose"), "12").unwrap();
        assert_eq!(folder_size(&dirs.previews()), (10, 3));
        let r = clear_previews(&dirs, Some("open"));
        assert_eq!(
            r,
            ClearResult {
                freed: 5,
                kept: true,
                failed: 0
            }
        );
        assert!(dirs.previews().join("open").exists() && !dirs.previews().join("old").exists());
        assert_eq!(folder_size(&dirs.previews()), (5, 1));
    }

    #[test]
    fn counts_models() {
        let d = tempfile::tempdir().unwrap();
        let dirs = AppDirs::new(d.path());
        fs::create_dir_all(
            dirs.workspaces()
                .join("0b8f5d7e-1a2b-4c3d-8e9f-0a1b2c3d4e5f"),
        )
        .unwrap();
        fs::create_dir_all(dirs.workspaces().join("not-a-model")).unwrap();
        assert_eq!(count_models(&dirs), 1);
        assert_eq!(StorageArea::parse("voice"), Some(StorageArea::Voice));
        assert_eq!(StorageArea::parse("x"), None);
    }
}
