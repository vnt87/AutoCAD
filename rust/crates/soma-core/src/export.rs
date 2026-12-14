//! Export through `soma export` (`projects.ts` `exportModel`, E34, issue #8): one part into a chosen file, all parts into a
//! chosen folder, or the whole model as one STEP file. `soma` writes into an empty folder under the temp dir and the app
//! copies afterwards, so nothing lands in the project's `exports/` and an existing file is never replaced without asking.

use crate::build::run_soma;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};
use std::time::Duration;

/// Formats `soma export` writes as meshes and knows units, up axis and detail for.
pub const MESH_FORMATS: [&str; 6] = ["stl", "3mf", "amf", "obj", "glb", "gltf"];

/// The formats of the Export menu, by group (title, [(format, label, tooltip)]).
pub const EXPORT_GROUPS: [(&str, &[(&str, &str, &str)]); 5] = [
    (
        "3D PRINTING",
        &[("stl", "STL", ""), ("3mf", "3MF", ""), ("amf", "AMF", "")],
    ),
    (
        "CAD EXCHANGE",
        &[
            ("step", "STEP", ""),
            ("iges", "IGES", ""),
            ("brep", "BREP", ""),
        ],
    ),
    (
        "GRAPHICS AND WEB",
        &[
            ("glb", "GLB", ""),
            ("gltf", "GLTF", ""),
            ("obj", "OBJ", ""),
            ("vrml", "VRML", ""),
        ],
    ),
    (
        "2D",
        &[
            (
                "dxf",
                "DXF \u{b7} Section",
                "Section through the middle of the part",
            ),
            ("svg", "SVG \u{b7} View", "Projection"),
        ],
    ),
    ("", &[]),
];

pub fn is_mesh_format(f: &str) -> bool {
    MESH_FORMATS.contains(&f)
}

/// Settings of the menu. `None` means the format's own default in `soma export` (GLB and GLTF in meters with Y up, the
/// others in millimeters with Z up). Anything else is left out, as the Electron app does.
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct MeshOptions {
    pub units: Option<String>,
    pub up: Option<String>,
    pub detail: Option<String>,
}

impl MeshOptions {
    /// Arguments for `soma export`. Values outside the allowed set fall away.
    pub fn args(&self) -> Vec<String> {
        let mut out = Vec::new();
        if let Some(u) = self.units.as_deref().filter(|u| matches!(*u, "mm" | "m")) {
            out.extend(["--units".to_string(), u.to_string()]);
        }
        if let Some(u) = self.up.as_deref().filter(|u| matches!(*u, "z" | "y")) {
            out.extend(["--up".to_string(), u.to_string()]);
        }
        if let Some(d) = self
            .detail
            .as_deref()
            .filter(|d| matches!(*d, "coarse" | "normal" | "fine"))
        {
            out.extend(["--detail".to_string(), d.to_string()]);
        }
        out
    }

    /// The collapsed menu row's summary: what differs from the normal case, so a setting from earlier is not overlooked.
    pub fn summary(&self) -> String {
        let mut parts: Vec<String> = Vec::new();
        if let Some(u) = &self.units {
            parts.push(u.clone());
        }
        if let Some(u) = &self.up {
            parts.push(format!("{} up", u.to_uppercase()));
        }
        if let Some(d) = self.detail.as_deref().filter(|d| *d != "normal") {
            let mut c = d.chars();
            parts.push(
                c.next()
                    .map(|f| f.to_uppercase().collect::<String>() + c.as_str())
                    .unwrap_or_default(),
            );
        }
        if parts.is_empty() {
            "Auto".into()
        } else {
            parts.join(" \u{b7} ")
        }
    }

    /// Sets one of "units", "up", "detail"; a value equal to the default (`""`, or "normal" for detail) clears it.
    pub fn set(&mut self, key: &str, value: &str) {
        let (slot, default) = match key {
            "units" => (&mut self.units, ""),
            "up" => (&mut self.up, ""),
            "detail" => (&mut self.detail, "normal"),
            _ => return,
        };
        *slot = (!value.is_empty() && value != default).then(|| value.to_string());
    }
}

/// What to export.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Scope {
    /// One part, into a file.
    Part(String),
    /// All parts (without reference and purchased parts), each its own file, into a folder.
    All,
    /// The whole model as one STEP file.
    Assembly,
}

/// Arguments of `soma export` (without the leading `export`). `--` comes before a part name: names may start with a minus.
pub fn export_args(
    format: &str,
    scope: &Scope,
    mesh: &MeshOptions,
    project: &str,
    out: &str,
) -> Result<Vec<String>, String> {
    if format.len() < 2 || format.len() > 5 || !format.chars().all(|c| c.is_ascii_alphanumeric()) {
        return Err(format!("Unknown format: {format}"));
    }
    if *scope == Scope::Assembly && format != "step" {
        return Err("Only STEP can hold the whole model in one file.".into());
    }
    let mut a: Vec<String> = vec!["export".into(), "--format".into(), format.into()];
    if is_mesh_format(format) {
        a.extend(mesh.args());
    }
    a.extend([
        "--project".into(),
        project.into(),
        "--out".into(),
        out.into(),
    ]);
    match scope {
        Scope::Part(p) => a.extend(["--".to_string(), p.clone()]),
        Scope::Assembly => a.push("--assembly".into()),
        Scope::All => a.push("--all".into()),
    }
    Ok(a)
}

/// Files `soma` wrote into its temp folder. The folder is removed on drop.
#[derive(Debug)]
pub struct Made {
    pub dir: PathBuf,
    pub files: Vec<PathBuf>,
    /// Notes from soma (for example a mesh that is not closed, with the affected faces).
    pub warnings: Vec<String>,
}

impl Drop for Made {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.dir);
    }
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

/// `warning: ` lines of soma's output.
pub fn warnings_of(out: &str) -> Vec<String> {
    out.lines()
        .filter_map(|l| l.strip_prefix("warning: "))
        .map(|l| l.trim().to_string())
        .collect()
}

/// Runs the export into a fresh temp folder.
pub fn run_export(
    python: &Path,
    project: &Path,
    format: &str,
    scope: &Scope,
    mesh: &MeshOptions,
) -> Result<Made, String> {
    let tmp = std::env::temp_dir().join(format!(
        "soma-export-{}-{}",
        std::process::id(),
        COUNTER.fetch_add(1, Ordering::Relaxed)
    ));
    fs::create_dir_all(&tmp).map_err(|e| format!("Export failed: {e}"))?;
    // from here the folder is removed again by `Made`'s drop, also on the error paths
    let mut made = Made {
        dir: tmp.clone(),
        files: Vec::new(),
        warnings: Vec::new(),
    };
    let args = export_args(
        format,
        scope,
        mesh,
        &project.to_string_lossy(),
        &tmp.to_string_lossy(),
    )?;
    let refs: Vec<&str> = args.iter().map(String::as_str).collect();
    let r = run_soma(python, &refs, project, Duration::from_secs(600));
    if !r.ok {
        let text = if r.err.trim().is_empty() {
            &r.out
        } else {
            &r.err
        };
        let lines: Vec<&str> = text.trim().lines().collect();
        let msg = lines[lines.len().saturating_sub(3)..].join("\n");
        return Err(if msg.is_empty() {
            "Export failed".into()
        } else {
            msg
        });
    }
    // everything in the folder, not only the reported files (glTF can write a .bin next to it)
    let mut names: Vec<PathBuf> = fs::read_dir(&tmp)
        .map_err(|e| format!("Export failed: {e}"))?
        .filter_map(|e| e.ok())
        .map(|e| e.path())
        .filter(|p| p.is_file())
        .collect();
    names.sort();
    if names.is_empty() {
        return Err("soma did not write a file.".into());
    }
    made.files = names;
    made.warnings = warnings_of(&r.out);
    Ok(made)
}

/// Where each made file goes: `(from, to)`. A single export (part or assembly) goes to `target` (a missing extension is
/// added), with extra files such as a glTF `.bin` next to it; all parts go into the folder `target`.
pub fn plan_copy(
    made: &[PathBuf],
    format: &str,
    scope: &Scope,
    target: &Path,
) -> Vec<(PathBuf, PathBuf)> {
    let single = *scope != Scope::All;
    if !single {
        return made
            .iter()
            .filter_map(|f| Some((f.clone(), target.join(f.file_name()?))))
            .collect();
    }
    let ext = format!(".{format}");
    let main = made
        .iter()
        .find(|f| {
            f.file_name()
                .is_some_and(|n| n.to_string_lossy().to_lowercase().ends_with(&ext))
        })
        .or(made.first());
    let Some(main) = main else { return Vec::new() };
    let dest = if target.extension().is_some() {
        target.to_path_buf()
    } else {
        PathBuf::from(format!("{}{ext}", target.display()))
    };
    let dir = dest.parent().map(Path::to_path_buf).unwrap_or_default();
    let mut plan = vec![(main.clone(), dest)];
    for f in made {
        if f != main {
            if let Some(n) = f.file_name() {
                plan.push((f.clone(), dir.join(n)));
            }
        }
    }
    plan
}

/// Names of destinations that exist already. For a single export the save dialog has asked about the main file.
pub fn existing(plan: &[(PathBuf, PathBuf)], scope: &Scope) -> Vec<String> {
    let single = *scope != Scope::All;
    plan.iter()
        .enumerate()
        .filter(|(i, (_, d))| !(single && *i == 0) && d.exists())
        .map(|(_, (_, d))| {
            d.file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_default()
        })
        .collect()
}

/// Copies. Parent folders are created. Whether to replace was decided before.
pub fn apply_plan(plan: &[(PathBuf, PathBuf)]) -> Result<(), String> {
    for (from, to) in plan {
        if let Some(p) = to.parent() {
            fs::create_dir_all(p).map_err(|e| format!("Export failed: {e}"))?;
        }
        fs::copy(from, to).map_err(|e| format!("Export failed: {e}"))?;
    }
    Ok(())
}

/// The toast after an export (Electron's wording).
pub fn report(
    scope: &Scope,
    label: &str,
    plan: &[(PathBuf, PathBuf)],
    target: &Path,
    warnings: &[String],
) -> String {
    let warn = if warnings.is_empty() {
        String::new()
    } else {
        format!("\n{}", warnings.join("\n"))
    };
    let first = plan
        .first()
        .map(|(_, d)| d.display().to_string())
        .unwrap_or_default();
    match scope {
        Scope::Part(p) => format!("\u{201c}{p}\u{201d} exported as {label}:\n{first}{warn}"),
        Scope::Assembly => format!("Model exported as one STEP file:\n{first}{warn}"),
        Scope::All => {
            let names: Vec<String> = plan
                .iter()
                .filter_map(|(_, d)| d.file_name().map(|n| n.to_string_lossy().into_owned()))
                .collect();
            format!(
                "{} file{} exported as {label} to {}:\n{}{warn}",
                names.len(),
                if names.len() == 1 { "" } else { "s" },
                target.display(),
                if names.is_empty() {
                    "(no file)".to_string()
                } else {
                    names.join(", ")
                }
            )
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mesh_args_keep_only_allowed_values() {
        let o = MeshOptions {
            units: Some("cm".into()),
            up: Some("y".into()),
            detail: Some("fine".into()),
        };
        assert_eq!(o.args(), ["--up", "y", "--detail", "fine"]);
        assert!(MeshOptions::default().args().is_empty());
    }

    #[test]
    fn set_clears_the_default_and_summary_shows_the_rest() {
        let mut o = MeshOptions::default();
        assert_eq!(o.summary(), "Auto");
        o.set("units", "m");
        o.set("up", "y");
        o.set("detail", "coarse");
        assert_eq!(o.summary(), "m \u{b7} Y up \u{b7} Coarse");
        o.set("detail", "normal");
        o.set("units", "");
        assert_eq!(o.units, None);
        assert_eq!(o.detail, None);
        assert_eq!(o.summary(), "Y up");
        o.set("bogus", "x");
    }

    #[test]
    fn export_args_per_scope() {
        let m = MeshOptions {
            units: Some("mm".into()),
            ..Default::default()
        };
        assert_eq!(
            export_args("stl", &Scope::Part("-odd".into()), &m, "/p", "/t").unwrap(),
            [
                "export",
                "--format",
                "stl",
                "--units",
                "mm",
                "--project",
                "/p",
                "--out",
                "/t",
                "--",
                "-odd"
            ]
        );
        // mesh options do not go to non-mesh formats
        assert_eq!(
            export_args("step", &Scope::All, &m, "/p", "/t").unwrap(),
            [
                "export",
                "--format",
                "step",
                "--project",
                "/p",
                "--out",
                "/t",
                "--all"
            ]
        );
        assert_eq!(
            export_args("step", &Scope::Assembly, &m, "/p", "/t")
                .unwrap()
                .last()
                .unwrap(),
            "--assembly"
        );
        assert!(export_args("stl", &Scope::Assembly, &m, "/p", "/t").is_err());
        assert!(export_args("../x", &Scope::All, &m, "/p", "/t").is_err());
    }

    #[test]
    fn plan_copies_main_file_and_extras() {
        let made = vec![PathBuf::from("/t/a.bin"), PathBuf::from("/t/a.gltf")];
        let p = plan_copy(
            &made,
            "gltf",
            &Scope::Part("a".into()),
            Path::new("/out/model"),
        );
        assert_eq!(
            p[0],
            (PathBuf::from("/t/a.gltf"), PathBuf::from("/out/model.gltf"))
        );
        assert_eq!(
            p[1],
            (PathBuf::from("/t/a.bin"), PathBuf::from("/out/a.bin"))
        );
        let p = plan_copy(&made, "gltf", &Scope::All, Path::new("/out"));
        assert_eq!(p.len(), 2);
        assert_eq!(p[0].1, PathBuf::from("/out/a.bin"));
    }

    #[test]
    fn existing_skips_the_main_file_of_a_single_export() {
        let d = tempfile::tempdir().unwrap();
        let src = d.path().join("s.stl");
        fs::write(&src, "x").unwrap();
        let main = d.path().join("m.stl");
        let extra = d.path().join("s.bin");
        fs::write(&main, "old").unwrap();
        fs::write(&extra, "old").unwrap();
        let plan = vec![(src.clone(), main.clone()), (src.clone(), extra.clone())];
        assert_eq!(existing(&plan, &Scope::Assembly), ["s.bin"]);
        assert_eq!(existing(&plan, &Scope::All), ["m.stl", "s.bin"]);
        apply_plan(&plan).unwrap();
        assert_eq!(fs::read_to_string(&main).unwrap(), "x");
    }

    #[test]
    fn warnings_are_taken_from_output() {
        assert_eq!(
            warnings_of("exported: a.stl\nwarning: mesh is open at 2 faces\n"),
            ["mesh is open at 2 faces"]
        );
    }

    #[test]
    fn report_wording() {
        let plan = vec![(PathBuf::from("/t/a.stl"), PathBuf::from("/o/a.stl"))];
        assert!(
            report(
                &Scope::Part("A".into()),
                "STL",
                &plan,
                Path::new("/o/a.stl"),
                &[]
            )
            .contains("exported as STL")
        );
        let s = report(&Scope::All, "STL", &plan, Path::new("/o"), &["w".into()]);
        assert!(s.starts_with("1 file exported as STL to /o:\na.stl"));
        assert!(s.ends_with("\nw"));
    }

    #[cfg(unix)]
    #[test]
    fn run_export_with_a_fake_soma() {
        use std::os::unix::fs::PermissionsExt;
        let d = tempfile::tempdir().unwrap();
        // a fake "python -m soma export ... --out DIR": writes DIR/p.stl and a warning
        let py = d.path().join("py.sh");
        fs::write(
            &py,
            "#!/bin/sh\nwhile [ $# -gt 0 ]; do if [ \"$1\" = \"--out\" ]; then out=\"$2\"; fi; shift; done\necho data > \"$out/p.stl\"\necho 'warning: open mesh'\n",
        )
        .unwrap();
        fs::set_permissions(&py, fs::Permissions::from_mode(0o755)).unwrap();
        let made = run_export(&py, d.path(), "stl", &Scope::All, &MeshOptions::default()).unwrap();
        assert_eq!(made.files.len(), 1);
        assert_eq!(made.warnings, ["open mesh"]);
        let dir = made.dir.clone();
        drop(made);
        assert!(!dir.exists());
        // failure reports the last lines
        let bad = d.path().join("bad.sh");
        fs::write(&bad, "#!/bin/sh\necho 'no model' >&2\nexit 2\n").unwrap();
        fs::set_permissions(&bad, fs::Permissions::from_mode(0o755)).unwrap();
        let e =
            run_export(&bad, d.path(), "stl", &Scope::All, &MeshOptions::default()).unwrap_err();
        assert_eq!(e, "no model");
    }
}
