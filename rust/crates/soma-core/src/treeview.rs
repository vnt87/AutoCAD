//! Pure logic behind the file tree panel (`filetree.ts`, `watcher.ts`): the name filter, the groups, the kind of a file, and
//! the cheap "did anything change" stamps the app polls once a second instead of a recursive OS watcher (which the
//! three systems do differently and which can fail on network drives; a stat of a few folders cannot).

use crate::files::FileNode;
use std::fs;
use std::path::Path;
use std::time::UNIX_EPOCH;

/// Files the app creates and renews itself (`MANAGED` in `filetree.ts`): shown in their own closed group.
pub const MANAGED: [&str; 3] = ["AGENTS.md", "CLAUDE.md", ".gitignore"];
pub const FEEDBACK: &str = ".soma/feedback";
pub const SKILLS: &str = ".soma/skills";

/// The top level of the tree split into the loose project files and the three groups below them.
#[derive(Debug, Default, Clone, PartialEq, Eq)]
pub struct Groups {
    pub rest: Vec<FileNode>,
    pub feedback: Option<FileNode>,
    pub skills: Option<FileNode>,
    pub managed: Vec<FileNode>,
}

pub fn split_groups(nodes: Vec<FileNode>) -> Groups {
    let mut g = Groups::default();
    for n in nodes {
        if n.path == FEEDBACK {
            g.feedback = Some(n);
        } else if n.path == SKILLS {
            g.skills = Some(n);
        } else if !n.dir && MANAGED.contains(&n.name.as_str()) {
            g.managed.push(n);
        } else {
            g.rest.push(n);
        }
    }
    g
}

/// Keeps the files whose name contains `query` (any case) and the folders above them, or folders whose own name matches.
pub fn filter_nodes(nodes: &[FileNode], query: &str) -> Vec<FileNode> {
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return nodes.to_vec();
    }
    fn go(nodes: &[FileNode], q: &str) -> Vec<FileNode> {
        nodes
            .iter()
            .filter_map(|n| {
                let hit = n.name.to_lowercase().contains(q);
                if !n.dir {
                    return hit.then(|| n.clone());
                }
                let kids = go(&n.children, q);
                (hit || !kids.is_empty()).then(|| FileNode {
                    children: kids,
                    ..n.clone()
                })
            })
            .collect()
    }
    go(nodes, &q)
}

/// Every folder in the list, for opening the folders above a hit while a search runs.
pub fn dir_paths(nodes: &[FileNode], out: &mut Vec<String>) {
    for n in nodes {
        if n.dir {
            out.push(n.path.clone());
            dir_paths(&n.children, out);
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Kind {
    Text,
    Image,
    Pdf,
    Dxf,
    Video,
}

/// How the app shows a file from the tree. Step, FreeCAD and mesh files are decided before this (`is_viewable_file`).
pub fn kind_of(rel: &str) -> Kind {
    let l = rel.to_ascii_lowercase();
    let ends = |list: &[&str]| list.iter().any(|e| l.ends_with(e));
    if ends(&[".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".svg"]) {
        Kind::Image
    } else if ends(&[".pdf"]) {
        Kind::Pdf
    } else if ends(&[".dxf"]) {
        Kind::Dxf
    } else if ends(&[".mp4", ".webm", ".mov", ".m4v", ".mkv"]) {
        Kind::Video
    } else {
        Kind::Text
    }
}

fn mtime_ms(p: &Path) -> u128 {
    fs::metadata(p)
        .and_then(|m| m.modified())
        .ok()
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map_or(0, |d| d.as_millis())
}

/// A number that changes when a file or folder appears, disappears or is renamed in the listed tree: the sum of the
/// modification times of the project folder and of every folder in the tree, mixed with the count so a delete and an add
/// within the same millisecond still differ. Content edits do not change a folder's time; the open file has its own stamp.
pub fn tree_stamp(root: &Path, nodes: &[FileNode]) -> u128 {
    fn go(root: &Path, nodes: &[FileNode], acc: &mut (u128, u128)) {
        for n in nodes {
            acc.1 += 1;
            if n.dir {
                acc.0 = acc.0.wrapping_add(mtime_ms(&root.join(&n.path)));
                go(root, &n.children, acc);
            }
        }
    }
    let mut acc = (mtime_ms(root), 0u128);
    // `.soma` only lists two of its folders; a markup or skill copy appears in them, so stat the parent as well
    acc.0 = acc.0.wrapping_add(mtime_ms(&root.join(".soma")));
    go(root, nodes, &mut acc);
    acc.0.wrapping_mul(31).wrapping_add(acc.1)
}

/// Changes when a commit, reset or checkout happened in the model's repository (the reflog, HEAD and the branch tips).
pub fn git_stamp(root: &Path) -> u128 {
    let g = root.join(".git");
    let mut t = mtime_ms(&g.join("HEAD"))
        + mtime_ms(&g.join("logs").join("HEAD"))
        + mtime_ms(&g.join("packed-refs"));
    if let Ok(rd) = fs::read_dir(g.join("refs").join("heads")) {
        for e in rd.flatten() {
            t = t.wrapping_add(mtime_ms(&e.path()));
        }
    }
    t
}

/// Modification time and size of one file, 0 when it is gone.
pub fn file_stamp(p: &Path) -> (u128, u64) {
    (mtime_ms(p), fs::metadata(p).map_or(0, |m| m.len()))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::files::list_files;

    fn node(name: &str, path: &str, dir: bool, children: Vec<FileNode>) -> FileNode {
        FileNode {
            name: name.into(),
            path: path.into(),
            dir,
            children,
        }
    }

    #[test]
    fn groups_pick_out_managed_files_and_the_two_soma_folders() {
        let g = split_groups(vec![
            node("inputs", "inputs", true, vec![]),
            node("AGENTS.md", "AGENTS.md", false, vec![]),
            node("model.py", "model.py", false, vec![]),
            node("feedback", FEEDBACK, true, vec![]),
            node("skills", SKILLS, true, vec![]),
        ]);
        assert_eq!(g.rest.len(), 2);
        assert_eq!(g.managed.len(), 1);
        assert!(g.feedback.is_some() && g.skills.is_some());
    }

    #[test]
    fn filter_keeps_the_folders_above_a_hit() {
        let tree = vec![
            node(
                "inputs",
                "inputs",
                true,
                vec![node("lid.step", "inputs/lid.step", false, vec![])],
            ),
            node("model.py", "model.py", false, vec![]),
        ];
        let f = filter_nodes(&tree, "LID");
        assert_eq!(f.len(), 1);
        assert_eq!(f[0].children.len(), 1);
        assert!(filter_nodes(&tree, "zzz").is_empty());
        assert_eq!(filter_nodes(&tree, "  ").len(), 2);
    }

    #[test]
    fn kinds() {
        assert_eq!(kind_of("a/B.PNG"), Kind::Image);
        assert_eq!(kind_of("x.pdf"), Kind::Pdf);
        assert_eq!(kind_of("x.dxf"), Kind::Dxf);
        assert_eq!(kind_of("x.mp4"), Kind::Video);
        assert_eq!(kind_of("model.py"), Kind::Text);
    }

    #[test]
    fn the_tree_stamp_changes_when_a_file_appears() {
        let d = tempfile::tempdir().unwrap();
        fs::create_dir(d.path().join("inputs")).unwrap();
        fs::write(d.path().join("model.py"), "x").unwrap();
        let a = tree_stamp(d.path(), &list_files(d.path()));
        std::thread::sleep(std::time::Duration::from_millis(30));
        fs::write(d.path().join("inputs").join("new.txt"), "y").unwrap();
        let b = tree_stamp(d.path(), &list_files(d.path()));
        assert_ne!(a, b);
        assert_eq!(b, tree_stamp(d.path(), &list_files(d.path())));
    }

    #[test]
    fn file_stamp_sees_an_edit_and_a_delete() {
        let d = tempfile::tempdir().unwrap();
        let p = d.path().join("a.py");
        fs::write(&p, "1").unwrap();
        let a = file_stamp(&p);
        std::thread::sleep(std::time::Duration::from_millis(30));
        fs::write(&p, "22").unwrap();
        assert_ne!(a, file_stamp(&p));
        fs::remove_file(&p).unwrap();
        assert_eq!(file_stamp(&p), (0, 0));
    }

    #[test]
    fn git_stamp_follows_a_commit() {
        let d = tempfile::tempdir().unwrap();
        let g = crate::git::GitRepo::new(d.path());
        fs::write(d.path().join("a.py"), "1").unwrap();
        if g.init("first").is_err() {
            return; // no git on this machine
        }
        let _ = g.snapshot("one");
        let a = git_stamp(d.path());
        std::thread::sleep(std::time::Duration::from_millis(1100));
        fs::write(d.path().join("a.py"), "2").unwrap();
        let _ = g.snapshot("two");
        assert_ne!(a, git_stamp(d.path()));
    }
}
