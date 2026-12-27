"""Command line: `soma build`, `soma export`, `soma fcstd`, `soma anim`, `soma drawing`, `soma analyze`, `soma render` and `soma component`."""
import argparse
import json
import os
import sys
import time
from pathlib import Path

# build (und damit cadquery, rund 4 s) laden nur die Befehle, die es brauchen
from . import _STARTED, __version__

# Ordner beim Start. `python -m` setzt ihn vorn in den Suchpfad, `soma warm` tauscht ihn gegen den Ordner des Auftrags
START_DIR = os.getcwd()

EXPORT_FORMATS = ["step", "stl", "3mf", "amf", "brep", "iges", "obj", "vrml", "glb", "gltf", "dxf", "svg"]


def _print_build(res, as_json, seconds):
    if as_json:
        print(json.dumps(res, ensure_ascii=False))
        return
    from . import params
    line = params.summary(res.get("params"))
    if res.get("reused"):
        print("No file changed since the build that just finished (the app or another terminal): its result is used. "
              "soma build --force builds again.")
    if res["status"] == "ok":
        n = len(res.get("parts", []))
        print(f"Build ok: {n} part(s), {seconds:.1f} s -> output/model.step")
        if line:
            print(line)
        for w in res.get("warnings", []):
            print("Warning:", w)
    else:
        e = res["error"]
        where = f" ({e['file']}:{e['line']})" if e.get("file") and e.get("line") else (f" ({e['file']})" if e.get("file") else "")
        print(f"Build ERROR{where}: {e['message']}", file=sys.stderr)
        if e.get("traceback"):
            print(e["traceback"], file=sys.stderr)
        # Werte aus dem Parameter-Panel koennen die Ursache sein
        if line and any(p.get("source") == "user" for p in res.get("params", [])):
            print(line, file=sys.stderr)
        for w in res.get("warnings", []):
            print("Warning:", w, file=sys.stderr)


def _foreign_shell_note(project):
    """Hinweis, wenn `soma` in einem Arbeitsordner der App laeuft, aber nicht mit der Umgebung ihrer Terminals.

    Manche Agenten (Codex) fuehren Befehle ueber einen Hintergrunddienst mit der Umgebung eines anderen Programms aus:
    `soma` und `pip` fehlen dort im PATH oder sind fremde, `pip install` landete nicht in der Projektumgebung.
    """
    from .render import bridge_file
    root = Path(project).resolve()
    if bridge_file(root) is None:
        return None  # kein Arbeitsordner der laufenden App
    mine = os.environ.get("SOMA_PROJECT")
    try:
        if mine and Path(mine).resolve() == root:
            return None
    except OSError:
        pass
    py = Path(".soma", "env", "Scripts", "python.exe") if os.name == "nt" else Path(".soma", "env", "bin", "python")
    if not (root / py).is_file():
        py = Path(sys.executable)
    note = (f"Note: this shell does not have the environment of the app's terminals. Run soma as `{py} -m soma ...` "
            f"and install packages only with `{py} -m pip install ...`.")
    skill = root / ".soma" / "skills" / "shell-environment.md"
    return note + (" Details: .soma/skills/shell-environment.md" if skill.is_file() else "")


# The user's units (Settings > Viewer > Units). The model stays in mm, the reminder keeps the agent from reading a bare
# "2" as 2 mm for someone who measures in inches (discussion #22)
INCH_NOTE = ("Note: the user works in inches (SOMA Settings > Viewer > Units). Dimensions they give without a unit are "
             "inches. The model stays in mm: convert with 25.4. A parameter the user thinks of in inches gets "
             "unit=\"in\" and its value in inches, convert it to mm before CadQuery.")
MM_NOTE = ("Note: the user now works in millimetres (SOMA Settings > Viewer > Units). Dimensions they give without a "
           "unit are millimetres again.")


def _user_units():
    """The units set in the app right now, None outside the app.

    The app's terminals and SOMA AI carry the path of its settings (SOMA_SETTINGS): read at every call, so an agent in a
    terminal opened before a change, or in another window, learns the new units. SOMA_UNITS (the units when the terminal
    started) only when the file cannot be read.
    """
    f = os.environ.get("SOMA_SETTINGS")
    if f:
        try:
            data = json.loads(Path(f).read_text(encoding="utf-8-sig"))
            if isinstance(data, dict):
                viewer = data.get("viewer")
                units = viewer.get("units") if isinstance(viewer, dict) else None
                return units if units in ("mm", "in") else "mm"  # the app's default
        except FileNotFoundError:
            return "mm"  # nothing changed in the settings yet
        except (OSError, ValueError):
            pass
    units = os.environ.get("SOMA_UNITS")
    return units if units in ("mm", "in") else None


def _units_note(project):
    """INCH_NOTE for someone who works in inches. Once MM_NOTE after a switch back, so the agent drops the inches."""
    units = _user_units()
    if units is None:
        return None
    # The marker lives next to the app's settings, not in the model: it must never become part of its history
    marker = None
    if os.environ.get("SOMA_SETTINGS"):
        import hashlib
        key = hashlib.sha1(str(Path(project).resolve()).lower().encode("utf-8")).hexdigest()[:16]
        marker = Path(os.environ["SOMA_SETTINGS"]).parent / "units-notes" / key
    if units == "in":
        if marker is None:
            return INCH_NOTE
        try:  # several windows may write it at once: same content, no harm
            marker.parent.mkdir(exist_ok=True)
            marker.write_text("in\n", encoding="utf-8", newline="\n")
        except OSError:
            pass  # without the marker only the note after a switch back is missing
        return INCH_NOTE
    if marker is not None and marker.is_file():
        try:
            marker.unlink()
        except OSError:
            pass
        return MM_NOTE
    return None


def cmd_build(args):
    from . import build
    res = build.run_build(args.project, reuse=not args.force)
    _print_build(res, args.json, time.perf_counter() - _STARTED)
    note = None if args.json else _foreign_shell_note(args.project)
    if note:
        print(note)
    units = None if args.json else _units_note(args.project)
    if units:
        print(units)
    # Das Aufraeumen von OCP und vtk beim normalen Beenden kostet fast eine Sekunde und bringt nichts:
    # alle Dateien sind geschrieben und geschlossen, also Puffer leeren und sofort beenden
    sys.stdout.flush()
    sys.stderr.flush()
    os._exit(0 if res["status"] == "ok" else 1)


def _export_one(shape, fmt, path, name="part", mesh_opts=None, color=None):
    """Schreibt ein Bauteil. Liefert Hinweise fuer den Benutzer (z. B. ein Netz, das nicht geschlossen ist).
    mesh_opts (units, up, detail, tol) gelten nur fuer Netzformate (meshexport.MESH_FORMATS)."""
    import cadquery as cq
    from . import meshexport
    cq_type = {"step": "STEP", "vrml": "VRML", "brep": "BREP", "svg": "SVG"}
    wp = cq.Workplane("XY").add(shape)
    if fmt in meshexport.MESH_FORMATS:
        # Eigene Netze statt CadQuerys Exporter: dort hat jede Flaeche eigene Ecken, Slicer sehen offene Kanten.
        # glTF ueber OCCT mit Einheit und Achse (Issue #8)
        return meshexport.export_mesh(shape, fmt, path, name, color=color, **(mesh_opts or {}))
    if fmt in cq_type:
        # The shape itself, not the Workplane: CadQuery takes a Workplane apart into its objects, and a cq.Compound
        # that holds a single solid would come out as a bare shell (STEP without a solid)
        cq.exporters.export(shape, str(path), exportType=cq_type[fmt])
    elif fmt == "dxf":  # 2D: Schnitt in Bauteilmitte
        cq.exporters.exportDXF(wp.section(shape.BoundingBox().center.z), str(path))
    elif fmt == "iges":
        from OCP.IGESControl import IGESControl_Writer
        w = IGESControl_Writer()
        w.AddShape(shape.wrapped)
        w.ComputeModel()
        if not w.Write(str(path)):
            raise RuntimeError("Writing the IGES file failed")
    else:
        raise ValueError(f"Format not supported: {fmt}")
    return []


def cmd_export(args):
    root = Path(args.project).resolve()
    fmt = args.format.lower()
    if fmt not in EXPORT_FORMATS:
        print(f"Format {fmt!r} not supported. Supported: {', '.join(EXPORT_FORMATS)}", file=sys.stderr)
        return 2
    if args.assembly and fmt != "step":
        print("--assembly only works with --format step", file=sys.stderr)
        return 2
    from . import meshexport
    given = [o for o, v in (("--units", args.units), ("--up", args.up), ("--detail", args.detail), ("--tolerance", args.tolerance))
             if v is not None]
    mesh_opts = None
    if fmt in meshexport.MESH_FORMATS:
        du, dup = meshexport.default_options(fmt)
        mesh_opts = dict(units=args.units or du, up=args.up or dup, detail=args.detail or "normal", tol=args.tolerance)
        err = meshexport.check_options(fmt, mesh_opts["units"], mesh_opts["up"], mesh_opts["detail"])
        if err is None and args.tolerance is not None and not args.tolerance > 0:
            err = "--tolerance must be greater than 0 (mm)"
        if err:
            print(err, file=sys.stderr)
            return 2
    elif given:
        print(f"{', '.join(given)} only apply to mesh formats ({', '.join(meshexport.MESH_FORMATS)}), not to {fmt}",
              file=sys.stderr)
        return 2
    from . import build
    try:
        parts = build.run_model(root)
    except build.BuildError as e:
        print(f"Cannot export, the model does not build: {e.message}", file=sys.stderr)
        return 1
    if args.assembly:
        return _export_assembly(root, parts, root / (args.out or "exports"))
    if args.all:
        # Referenzen (E34) und Zukaufteile wie Schrauben (E48) gehoeren nicht zu --all, einzeln gehen sie
        chosen = [p for p in parts if p["role"] not in ("reference", "hardware")]
        skipped = len(parts) - len(chosen)
        if skipped:
            print(f"not exported: {skipped} reference and purchased part(s)")
    else:
        chosen = [p for p in parts if p["name"] == args.part or p["step_name"] == args.part]
        if not chosen:
            names = ", ".join(repr(p["name"]) for p in parts)
            print(f"Part {args.part!r} not found. Registered: {names}", file=sys.stderr)
            return 1
    out_dir = root / (args.out or "exports")
    out_dir.mkdir(parents=True, exist_ok=True)
    for p in chosen:
        path = out_dir / f"{p['step_name']}.{fmt}"
        try:
            notes = _export_one(p["shape"], fmt, path, p["name"], mesh_opts, p["color"])
            # Im Projekt relativ (so liest es der Agent), ein Ziel ausserhalb (Speicherdialog der App) absolut
            print(f"exported: {path.relative_to(root).as_posix() if path.is_relative_to(root) else path.as_posix()}")
            for n in notes:
                print(f"warning: {n}")
        except Exception as e:
            print(f"Export of {p['name']!r} as {fmt} failed: {type(e).__name__}: {e}", file=sys.stderr)
            return 1
    return 0


def _export_assembly(root, parts, out_dir):
    """The whole model as one STEP file (issue #11): the same assembly as output/model.step with groups, names and
    colors, references under "Reference". Built fresh from the code, unlike output/model.step from the last build."""
    from . import build, registry
    name = build.read_project_json(root).get("name") or root.name
    path = out_dir / f"{registry.ascii_name(name)}.step"
    out_dir.mkdir(parents=True, exist_ok=True)
    try:
        build.step_assembly(parts, name).export(str(path))
    except Exception as e:
        print(f"Export of the model as one STEP file failed: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(f"exported: {path.relative_to(root).as_posix() if path.is_relative_to(root) else path.as_posix()}")
    return 0


def cmd_print(args):
    """A model ready for a slicer (printprep.py): print.3mf and print.json in --out, the report as the last JSON line."""
    from . import build, printprep
    if args.list_printers:
        print(json.dumps([dict(id=k, **p) for k, p in printprep.PRINTERS.items()]))
        return 0
    root = Path(args.project).resolve()
    printer = printprep.A1_MINI
    if args.printer:
        try:
            value = args.printer if args.printer in printprep.PRINTERS else json.loads(args.printer)
            printer, err = printprep.check_printer(value)
        except ValueError:
            names = ", ".join(printprep.PRINTERS)
            printer, err = None, f"--printer must be one of {names}, or JSON"
        if err:
            print(err, file=sys.stderr)
            return 2
    out = Path(args.out) if args.out else root / ".soma"
    try:
        rep = printprep.run(root, printer, out, auto_orient=not args.keep_orientation)
    except build.BuildError as e:
        print(f"Cannot prepare the print, the model does not build: {e.message}", file=sys.stderr)
        return 1
    except Exception as e:  # noqa: BLE001 - a report for the person, not a traceback
        print(f"Preparing the print failed: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    print(json.dumps(rep))
    sys.stdout.flush()
    os._exit(0)  # like soma build: nothing left to clean up


def cmd_check(args):
    """Measures the checks of the model (checks.py). Exit code 0: all hold, 1: one does not, 2: the model does not build."""
    from . import build, checks
    try:
        res = checks.run(args.project)
    except build.BuildError as e:
        if args.json:
            print(json.dumps(dict(status="error", error=e.message), ensure_ascii=False))
        else:
            print(f"Cannot check, the model does not build: {e.message}", file=sys.stderr)
        return 2
    if args.json:
        print(json.dumps(res, ensure_ascii=False))
    elif not res["checks"]:
        print("The model declares no checks. Example: from soma import check; check.min_wall(\"Body\", 2)")
    else:
        for c in res["checks"]:
            want = f" (required: {c['required']})" if c["required"] else ""
            print(f"{c['status']:<8}{c['kind']}: {c['message']}{want}  {c['file']}:{c['line']}")
        print(f"{res['passed']} passed, {res['failed']} failed, {res['invalid']} could not be measured")
    sys.stdout.flush()
    os._exit(1 if res["failed"] or res["invalid"] else 0)  # like soma build: nothing left to clean up


def cmd_params(args):
    """Which parameter changes which part (parammap.py), for the sizes on the clicked part in the app."""
    from . import build as sbuild, parammap
    try:
        res = parammap.build(Path(args.project).resolve(), everything=args.all)
    except sbuild.BuildError as e:
        return _fail(f"The model does not build: {e.message}" + (f" ({e.file}:{e.line})" if e.file and e.line else ""))
    if args.json:
        print(json.dumps(res, ensure_ascii=False))
        return 0
    if not res["complete"] and not res["params"]:
        print(f"One run of the model takes {res['run']} s, {res['runs']} runs are needed. Not done by itself: soma params map --all")
    for n, e in res["params"].items():
        who = ", ".join(f"{p} ({d})" if d != "shape" else p for p, d in e["parts"].items()) or "no part"
        print(f"{n}: {who}" + (f"; {len(e['handles'])} face(s) follow it" if e["handles"] else "") + (f"; {e['error']}" if e.get("error") else ""))
    return 0


def cmd_share(args):
    """The model as one HTML file to look at (share.py), or as a link on one's own server."""
    from . import share
    root = Path(args.project).resolve()
    try:
        if args.stop or args.list:
            if not args.server:
                return _fail("Which server? --server https://...")
            if args.stop:
                share.stop(args.server, args.stop)
                print(f"The link {args.stop} no longer works.")
            else:
                links = share.listed(args.server)
                print(json.dumps(dict(shares=links), ensure_ascii=False) if args.json
                      else "\n".join(f"{s['id']}  {s['title']}" for s in links) or "Nothing is shared.")
            return 0
        text, title = share.make(root, args.title, args.source)
        if args.server:
            r = share.publish(args.server, text, title)
            print(json.dumps(r) if args.json else f"{r['url']}\nWhoever has the link can look at it. Stop with: soma share --server {args.server} --stop {r['id']}", flush=True)
            os._exit(0)
        out = Path(args.out) if args.out else root / "output" / f"{registry_name(title)}.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8", newline="\n")
    except share.ShareError as e:
        return _fail(str(e))
    except OSError as e:
        return _fail(f"The page could not be written: {e}")
    res = dict(file=str(out), bytes=out.stat().st_size, source=bool(args.source))
    print(json.dumps(res, ensure_ascii=False) if args.json else f"{out}: {res['bytes'] / 1e6:.1f} MB, {'with' if args.source else 'without'} the source code", flush=True)
    os._exit(0)  # like soma build: nothing left to clean up


def registry_name(title):
    from . import registry
    return registry.ascii_name(title)


def cmd_edits(args):
    """Edits by hand (edits.py): list, add (the app), remove, as CadQuery for the agent."""
    from . import build as sbuild, edits
    root = Path(args.project).resolve()
    try:
        if args.action == "code":
            print(edits.code(root), end="")
        elif args.action == "add":
            try:
                draft = json.loads(sys.stdin.read() if args.what in (None, "-") else Path(args.what).read_text(encoding="utf-8"))
            except (OSError, ValueError) as e:
                return _fail(f"The edit cannot be read: {e}")
            e = edits.add(root, draft)
            print(json.dumps(e, ensure_ascii=False) if args.json else f"Edit {e['id']}: {edits.describe(e)}")
        elif args.action == "remove":
            if not (args.what or "").isdigit():
                return _fail("Which one? soma edits remove <number>, the numbers are in: soma edits list")
            edits.remove(root, int(args.what))
            print(f"Edit {args.what} removed. Build again to see the model without it.")
        else:
            try:
                sbuild.run_model(root)
            except sbuild.BuildError as e:
                return _fail(f"The model does not build: {e.message}" + (f" ({e.file}:{e.line})" if e.file and e.line else ""))
            if args.json:
                print(json.dumps(dict(edits=edits.RESULTS, warnings=edits.WARNINGS), ensure_ascii=False))
            else:
                for r in edits.RESULTS:
                    print(f"{r['id']}: {r['text']}" + (" (switched off)" if r["off"] else "" if r["ok"] else f" - LEFT OUT: {r['message']}"))
                if not edits.RESULTS:
                    print("\n".join(edits.WARNINGS) or "There are no edits by hand.")
    except sbuild.BuildError as e:
        return _fail(f"The model does not build: {e.message}")
    except edits.EditError as e:
        return _fail(f"{str(e)[:1].upper()}{str(e)[1:]}.")
    return 0


def cmd_scene(args):
    """Scenes with physics (scene.py): build them for the viewer, or run them here and measure what happens."""
    from . import build as sbuild, scene
    root = Path(args.project).resolve()
    try:
        res = scene.build_all(root)
    except sbuild.BuildError as e:
        return _fail(f"The model does not build: {e.message}" + (f" ({e.file}:{e.line})" if e.file and e.line else ""))
    errors = res["errors"]
    if args.action == "build":
        if args.json:
            print(json.dumps(dict(scenes=res["index"], errors=errors), ensure_ascii=False))
        else:
            for s in res["index"]:
                print(f"Scene ok: \"{s['name']}\"" + (f" from {s['file']}" if s["file"] else " (the model as it is, no scene file)")
                      + (f", actions: {', '.join(s['actions'])}" if s["actions"] else ""))
                for n in s["notes"]:
                    print(f"  Note: {n}")
        _scene_errors(errors, args.json)
        return 1 if errors else 0
    wanted = [s for s in res["scenes"] if not args.name or s["name"] == args.name]
    if args.name and not wanted:
        return _fail(f"There is no scene {args.name!r}. Scenes: {', '.join(s['name'] for s in res['scenes'])}")
    out = []
    try:
        for s in wanted:
            out.append(dict(name=s["name"], notes=s["notes"], **scene.check(s)))
    except scene.Unavailable as e:
        return _fail(str(e))
    bad = any(c["status"] != "passed" for s in out for c in s["checks"])
    if args.json:
        print(json.dumps(dict(scenes=out, errors=errors), ensure_ascii=False))
    else:
        for s in out:
            print(f"Scene \"{s['name']}\":")
            for n in s["notes"]:
                print(f"  Note: {n}")
            for c in s["checks"]:
                print(f"  {c['status'].upper()}: {c['message']}")
            for line in s["report"]:
                print(f"  {line}")
        print("An estimate: rigid parts, one friction for everything, no play in the joints.")
    _scene_errors(errors, args.json)
    return 1 if errors or bad else 0


def _scene_errors(errors, quiet):
    for e in [] if quiet else errors:
        where = f"{e['file'] or 'model'}{':' + str(e['line']) if e.get('line') else ''}"
        print(f"Scene ERROR ({where}): {e['message']}", file=sys.stderr)


def cmd_plan(args):
    """The build plan (plan.py): parts to make and to buy, steps, as text, JSON or PDF, and templates at 1:1."""
    from . import plan, templates
    root = Path(args.project).resolve()
    try:
        res, parts = plan.run(root, confirm=args.confirm)
        out = Path(args.out) if args.out else None
        if args.action == "build":
            print(json.dumps(res, ensure_ascii=False) if args.json else plan.text(res))
        elif args.action == "pdf":
            from . import planpdf
            out = out or root / "output" / "build-plan.pdf"
            n = planpdf.write(res, parts, out, args.title or root.name, args.paper)
            print(json.dumps(dict(file=str(out), pages=n), ensure_ascii=False) if args.json else f"{out}: {n} page(s)")
        else:
            files = _write_templates(args, res, parts, out or root / "output" / "templates")
            print(json.dumps(dict(files=files), ensure_ascii=False) if args.json else "\n".join(f"{f['file']}: {f['part']}, {f['size']}" for f in files))
    except (plan.PlanError, templates.TemplateError) as e:
        return _fail(str(e))
    sys.stdout.flush()
    os._exit(0)  # like soma build: nothing left to clean up


def _write_templates(args, res, parts, out):
    """One file per different part. --out is a folder, or a file when one part is asked for."""
    from . import registry, templates
    shapes = {p["name"]: p["shape"] for p in parts}
    if args.part:
        groups = [next((g for g in res["make"] if n in g["names"]), None) for n in args.part]
        for n, g in zip(args.part, groups):
            if g is None:
                raise templates.TemplateError(f"There is no part {n!r} to make. Parts: {', '.join(x for g in res['make'] for x in g['names'])}")
    else:
        groups = [g for g in res["make"] if g["template"]]
        if not groups:
            raise templates.TemplateError("No part is a flat sheet. Name one with --part to print the outline of its largest flat face.")
    single = len(groups) == 1 and out.suffix.lower() == f".{args.format}"
    files = []
    for g in groups:
        name = args.part[groups.index(g)] if args.part else g["name"]
        o = templates.outline(shapes[name])
        path = out if single else out / f"{registry.ascii_name(name)}.{args.format}"
        title = name + (f" ({g['qty']} x)" if g["qty"] > 1 else "")
        n = None
        if args.format == "pdf":
            n = templates.write_pdf([(title, o)], path, args.paper)
        elif args.format == "dxf":
            templates.write_dxf(o, path)
        else:
            templates.write_svg(o, path)
        size = f"{o['size'][0]:.1f} x {o['size'][1]:.1f} mm" + (f", {n} page(s)" if n else "")
        files.append(dict(part=name, file=str(path), pages=n, size=size))
    return files


def cmd_glb(args):
    """STEP -> GLB im Basismodus (Vorschau alter Staende, fremde Dateien). Netzdateien (STL, 3MF, AMF, OBJ) ueber
    meshview, ohne Geometrie zum Messen."""
    from . import meshview, preview
    warnings = []
    try:
        if Path(args.step).suffix.lower() in meshview.MESH_EXTS:
            parts, _ = meshview.mesh_to_glb(args.step, args.out, args.name)
        else:
            parts, warnings = preview.step_to_glb(args.step, args.out, args.name)
    except meshview.MeshFileError as e:
        print(f"Conversion failed: {e}", file=sys.stderr)
        return 1
    except Exception as e:
        print(f"Conversion failed: {type(e).__name__}: {e}", file=sys.stderr)
        return 1
    # warnings: what a FreeCAD file could not bring along (also in model.map.json as notes)
    print(json.dumps(dict(status="ok", parts=[p["name"] for p in parts], warnings=warnings), ensure_ascii=False)
          if args.json else f"{len(parts)} part(s) to {args.out}")
    return 0


def cmd_cadquery(args):
    """Export als CadQuery-Skript bzw. Import eines CadQuery-Skripts (E100)."""
    from . import cqexport
    try:
        if args.action == "export":
            if not args.out:
                print("export needs --out (a .py file, or a folder for models with parts/)", file=sys.stderr)
                return 2
            r = cqexport.export(args.project, args.out)
        else:
            if not args.script:
                print("import needs the script, e.g. soma cadquery import box.py --project .", file=sys.stderr)
                return 2
            r = cqexport.import_script(args.script, args.project, backup=args.backup)
    except cqexport.ExportError as e:
        print(json.dumps(dict(status="error", error=str(e)), ensure_ascii=False) if args.json else str(e),
              file=sys.stdout if args.json else sys.stderr)
        return 1
    if args.json:
        print(json.dumps(dict(status="ok", **r), ensure_ascii=False))
    else:
        verb = "exported" if args.action == "export" else "imported"
        for f in r["files"]:
            print(f"{verb}: {f}")
        for w in r["warnings"]:
            print(f"Note: {w}")
    return 0


def _component_lines(c):
    state = {"copy": "independent copy", "current": "linked, up to date", "outdated": "linked, OUT OF DATE (the original changed)",
             "missing": "linked, original not found"}[c["state"]]
    lines = [f"{c['name']}  ({c['folder']}, {state}{', changed in this model' if c['changed'] else ''})"]
    if c.get("source"):
        lines.append(f"  original: {c['source']}")
    if c.get("message"):
        lines.append(f"  {c['message']}")
    if c.get("anchors"):
        lines.append("  anchors: " + ", ".join(c["anchors"]) + "  (place it with place(obj, \"anchor\", target, ...))")
    if c["params"]:
        lines.append("  parameters: " + ", ".join(
            p["name"] + (f" = {p['default']!r}" if "default" in p else "") + (f" {p['unit']}" if p.get("unit") else "")
            for p in c["params"]))
    return lines


def cmd_component(args):
    """Other SOMA models inside this one (components.py)."""
    from . import components as comp
    root = Path(args.project).resolve()

    def fail(msg):
        print(json.dumps(dict(status="error", error=msg), ensure_ascii=False) if args.json else msg,
              file=sys.stdout if args.json else sys.stderr)
        return 1
    try:
        if args.action == "add":
            if not args.target:
                return fail("add needs the model, e.g. soma component add ../Drawer.soma")
            c = comp.add(root, args.target, link=not args.copy, name=args.name)
            if args.json:
                print(json.dumps(dict(status="ok", component=c), ensure_ascii=False))
                return 0
            print(f"Added {c['name']!r} to {c['folder']} ({'linked' if c['mode'] == 'link' else 'independent copy'}).")
            print(_component_lines(c)[-1] if c["params"] else "  no parameters")
            print("Use it in model.py:  from soma import component")
            print(f"                     add_part(\"{c['name']}\", component(\"{c['name']}\"))")
            return 0
        if args.action == "list":
            items = comp.status(root)
            if args.json:
                print(json.dumps(dict(status="ok", components=items), ensure_ascii=False))
            elif not items:
                print("No components. Insert one with: soma component add <model.soma or folder>")
            else:
                for c in items:
                    print("\n".join(_component_lines(c)))
            return 0
        if args.action == "update":
            if args.target:
                names = [args.target]
            else:
                names = [c["name"] for c in comp.status(root) if c["state"] == "outdated"]
                if not names:
                    msg = "All linked components are up to date."
                    print(json.dumps(dict(status="ok", updated=[], message=msg)) if args.json else msg)
                    return 0
            if args.target:  # one component: its error is the answer
                c, backup = comp.update(root, args.target, force=args.force)
                done = [dict(name=c["name"], backup=str(backup) if backup else None)]
                print(json.dumps(dict(status="ok", updated=done), ensure_ascii=False) if args.json else
                      f"Updated {c['name']!r} from {c['source']}." if backup else f"{c['name']!r} is already up to date.")
                return 0
            done, failed = [], []  # all of them: one that cannot be updated does not hold up the others
            for n in names:
                try:
                    c, backup = comp.update(root, n, force=args.force)
                except (comp.ComponentError, OSError) as e:
                    failed.append(dict(name=n, error=str(e)))
                    continue
                done.append(dict(name=c["name"], backup=str(backup) if backup else None))
            if args.json:
                print(json.dumps(dict(status="error" if failed else "ok", updated=done, failed=failed,
                                      **({"error": f"{len(failed)} of {len(names)} component(s) not updated"} if failed else {})),
                                 ensure_ascii=False))
            else:
                for d in done:
                    print(f"Updated {d['name']!r}." if d["backup"] else f"{d['name']!r} is already up to date.")
                for f in failed:
                    print(f"Not updated {f['name']!r}: {f['error']}", file=sys.stderr)
            return 1 if failed else 0
        if not args.target:
            return fail(f"{args.action} needs the name of the component")
        if args.action == "remove":
            name, backup = comp.remove(root, args.target)
            msg = (f"Removed {name!r} (its files are in {backup}). Remove its component(\"{name}\") and add_part lines from "
                   "the code too, then build.")
            print(json.dumps(dict(status="ok", removed=name, backup=str(backup)), ensure_ascii=False) if args.json else msg)
            return 0
        if args.action == "relink":
            if not args.path:
                return fail("relink needs the original too, e.g. soma component relink \"Drawer\" ../Drawer.soma")
            c = comp.relink(root, args.target, args.path)
            print(json.dumps(dict(status="ok", component=c), ensure_ascii=False) if args.json
                  else "\n".join([f"{c['name']!r} is linked to {c['source']}."] + _component_lines(c)))
            return 0
        c = comp.unlink(root, args.target)
        print(json.dumps(dict(status="ok", component=c), ensure_ascii=False) if args.json
              else f"{c['name']!r} is now an independent copy. Change it freely in {c['folder']}/.")
        return 0
    except comp.ComponentError as e:
        return fail(str(e))
    except OSError as e:
        return fail(f"{type(e).__name__}: {e}")


def cmd_fcstd(args):
    """Look at a FreeCAD file (.FCStd) or convert it to STEP, without FreeCAD: the geometry of the visible objects."""
    from . import fcstd
    src = Path(args.file)
    out = None

    def error(msg, code=1):
        if args.json:
            print(json.dumps(dict(status="error", error=msg), ensure_ascii=False))
            return code
        return _fail(msg, code)
    if args.action == "convert":
        out = Path(args.out) if args.out else src.with_suffix(".step")
        if out.suffix.lower() not in (".step", ".stp"):
            return error(f"--out must be a .step or .stp file, not {out.name}", 2)
        # Never overwrite silently: an existing file only with --overwrite
        if out.exists() and not args.overwrite:
            return error(f"{out.as_posix()} already exists. Choose another file with --out, or pass --overwrite to replace it.")
    try:
        res = fcstd.read(src)
        if out is not None:
            out.parent.mkdir(parents=True, exist_ok=True)
            fcstd.write_step(res, out, src.stem)
    except fcstd.FcstdError as e:
        return error(str(e) if args.json else f"{src.name}: {e}")
    except Exception as e:  # noqa: BLE001  Export or OCP: explain instead of a traceback
        return error(f"{'Conversion' if out else 'Reading'} failed: {type(e).__name__}: {e}")
    if args.json:
        parts = []
        for p in res.parts:
            bb = p.shape.BoundingBox()
            parts.append(dict(name=p.name, group="/".join(p.group) or None, type=p.kind, object=p.source,
                              color=[round(c, 3) for c in p.color] if p.color else None, solids=len(p.shape.Solids()),
                              bbox=[[round(bb.xmin, 3), round(bb.ymin, 3), round(bb.zmin, 3)],
                                    [round(bb.xmax, 3), round(bb.ymax, 3), round(bb.zmax, 3)]]))
        print(json.dumps(dict(status="ok", file=out.as_posix() if out else None, freecad=res.program, parts=parts,
                              warnings=res.warnings, notes=res.notes), ensure_ascii=False))
        return 0
    print(f"{src.name}: {len(res.parts)} part(s)" + (f" (saved with FreeCAD {res.program})" if res.program else ""))
    for line in fcstd.summary_lines(res):
        print(f"  {line}")
    for n in res.notes:
        print(f"Note: {n}")
    for w in res.warnings:
        print(f"Warning: {w}")
    if out is not None:
        print(f"written: {out.as_posix()}")
    return 0


def cmd_warm(args):
    """Vorgewaermter Prozess der App: Python und cadquery sind geladen (rund 3 s), bevor es etwas zu tun gibt. Den Auftrag
    schickt die App als eine JSON-Zeile, z. B. {"cwd": "<Ordner>", "argv": ["build", "--project", "<Ordner>", "--json"]}.
    Es bleibt bei einem Auftrag je Prozess (E24). EOF (App beendet oder Prozess verworfen) heisst: nichts tun."""
    from . import build, preview  # noqa: F401  (laedt cadquery, Bauen und Vorschau)
    line = sys.stdin.readline()
    if not line.strip():
        return 0
    try:
        job = json.loads(line)
        argv = [str(a) for a in job["argv"]]
        cwd = str(job["cwd"])
        if not argv or argv[0] == "warm":
            raise ValueError("no command")
        os.chdir(cwd)
    except (ValueError, KeyError, TypeError, OSError) as e:
        return _fail(f"Invalid job for the prewarmed process: {type(e).__name__}: {e}")
    # Wie bei `python -m soma` im Ordner des Auftrags: dieser Ordner vorn im Suchpfad (gestartet wurde in einem leeren Ordner)
    if sys.path and sys.path[0] in ("", START_DIR):
        sys.path[0] = os.getcwd()
    else:
        sys.path.insert(0, os.getcwd())
    global _STARTED
    _STARTED = time.perf_counter()  # die Dauer zaehlt ab dem Auftrag, nicht ab dem Vorwaermen
    return main(argv)


def cmd_env(args):
    """Projektumgebung anlegen oder auf den Stand der Basis bringen (E67). Nur fuer die App: Sie ruft das beim Oeffnen."""
    from . import env
    res = env.ensure(args.project)
    print(json.dumps(res, ensure_ascii=False) if args.json else (res.get("note") or res.get("error") or f"Project environment: {res['env']}"))
    return 0 if res["ok"] else 1


def cmd_dxfview(args):
    """DXF fuer die Ansicht der App (E80): Geometrie als JSON nach --out, auch Fehler stehen dort (dxfview.write)."""
    from . import dxfview
    res = dxfview.write(args.file, args.out)
    return 0 if res["ok"] else 1


def cmd_serve(args):
    """Messdienst der App: JSON-Zeilen auf stdin/stdout (siehe measure.serve)."""
    from . import measure
    sys.stdin.reconfigure(encoding="utf-8")
    measure.serve()
    return 0


def cmd_serve_http(args):
    """Build service of the mobile app (server.py). Needs SOMA_SERVER_TOKEN."""
    from . import server
    return server.serve(args.host, args.port, apk_dir=args.apk_dir, data_dir=args.data_dir)


def _fail(msg, code=1):
    print(msg, file=sys.stderr)
    return code


def cmd_anim(args):
    """Animationen in animations/*.py (E58): bauen, auflisten, beschreiben, auf Kollisionen pruefen."""
    from . import animrun
    root = Path(args.project).resolve()
    try:
        if args.action == "build":
            target = None
            if args.name and args.name.endswith(".py"):
                target = root / args.name
                if not target.is_file():
                    return _fail(f"{args.name} does not exist")
            res = animrun.build_all(root, target)
            if args.json:
                print(json.dumps(dict(built=res["built"], errors=res["errors"]), ensure_ascii=False))
            else:
                for b in res["built"]:
                    print(f"Animation ok: \"{b['name']}\" ({b['duration']:.2f} s, {b['parts']} moving part(s)) from {b['file']}")
                    for w in b["warnings"]:
                        print(animrun.warning_text(w))
                for e in res["errors"]:
                    where = f"{e['file']}{':' + str(e['line']) if e.get('line') else ''}"
                    print(f"Animation ERROR ({where}): {e['message']}", file=sys.stderr)
                    if e.get("traceback"):
                        print(e["traceback"], file=sys.stderr)
                if not res["built"] and not res["errors"]:
                    print(f"No animations: create a file in {animrun.ANIM_DIR}/ (from soma.anim import Animation).")
            if args.name and not args.name.endswith(".py") and not animrun.find(root, args.name):
                return _fail(f"No animation {args.name!r} found")
            return 1 if res["errors"] else 0
        if args.action == "list":
            idx = animrun.read_index(root)
            rows = [dict(x, stale=animrun.is_stale(root, x)) for x in idx.get("animations", [])]
            if args.json:
                print(json.dumps(dict(animations=rows, errors=idx.get("errors", [])), ensure_ascii=False))
                return 1 if idx.get("errors") else 0
            for x in rows:
                print(f"\"{x['name']}\"  {x['duration']:.2f} s  {x['file']}{'  (outdated, soma anim build)' if x['stale'] else ''}")
            for e in idx.get("errors", []):
                print(f"ERROR {e['file']}{':' + str(e['line']) if e.get('line') else ''}: {e['message']}")
            if not rows and not idx.get("errors"):
                print("No animation built yet (soma anim build).")
            # A file with an error is a failure, as for build: scripts and agents check the exit code
            return 1 if idx.get("errors") else 0
        if not args.name:
            return _fail(f"soma anim {args.action} needs the name of the animation")
        entry = animrun.ensure(root, args.name)
        if args.action == "info":
            if args.json:
                print(json.dumps(dict(meta=animrun.read_meta(root, entry), check=animrun.read_check(root, entry)), ensure_ascii=False))
            else:
                print(animrun.info_text(root, entry))
            return 0
        res = animrun.check(root, args.name, step=args.step, gap=args.gap)
        if args.json:
            print(json.dumps(dict(res, warnings=animrun.read_meta(root, entry).get("warnings")), ensure_ascii=False))
        else:
            print(animrun.check_text(res))
            if "warnings" in (meta := animrun.read_meta(root, entry)):
                print(animrun.warnings_text(meta["warnings"]))
        return 1 if any(r["kind"] == animrun.COLLISION and not p["atRest"] for p in res["pairs"] for r in p["ranges"]) else 0
    except animrun.AnimError as e:
        return _fail(str(e))


def cmd_drawing(args):
    """Technische Zeichnungen in drawings/*.py (E76): bauen, auflisten, beschreiben."""
    from . import drawrun
    root = Path(args.project).resolve()
    try:
        if args.action == "build":
            target = None
            if args.name and args.name.endswith(".py"):
                target = root / args.name
                if not target.is_file():
                    return _fail(f"{args.name} does not exist")
            res = drawrun.build_all(root, target, args.dpi)
            if args.json:
                print(json.dumps(dict(built=res["built"], errors=res["errors"], orphans=res["orphans"], set=res["set"]),
                                 ensure_ascii=False))
            else:
                for b in res["built"]:
                    print(f"Drawing ok: \"{b['name']}\" ({b['size']}, {b['scale']}, {len(b['views'])} view(s), "
                          f"{len(b['dims'])} dimension(s)) from {b['file']}")
                    print(f"  {b['pdf']}, {b['dxf']}")
                    print(f"  Picture: {b['png']} ({b['png_size'][0]} x {b['png_size'][1]} px). Open it to check the "
                          "drawing, crop it to read small text.")
                    for w in b["warnings"]:
                        print("  " + drawrun.warning_text(w))
                for e in res["errors"]:
                    where = f"{e['file']}{':' + str(e['line']) if e.get('line') else ''}"
                    print(f"Drawing ERROR ({where}): {e['message']}", file=sys.stderr)
                    if e.get("traceback"):
                        print(e["traceback"], file=sys.stderr)
                st = res["set"]
                if st and st.get("skipped"):
                    print(f"Note: {st['pdf']} (all sheets in one file) is not updated while a drawing has errors.")
                elif st:
                    print(f"All sheets in one file: {st['pdf']} ({st['sheets']} sheet(s))"
                          + (f", missing (no DXF): {', '.join(st['missing'])}" if st["missing"] else ""))
                for p in res["orphans"]:
                    print(f"Note: {p} belongs to no sheet anymore (renamed or removed). Delete it if it is not needed.")
                if not res["built"] and not res["errors"]:
                    print(f"No drawings: create a file in {drawrun.DRAW_DIR}/ (from soma.drawing import Sheet).")
            if args.name and not args.name.endswith(".py") and not drawrun.find(root, args.name):
                return _fail(f"No drawing {args.name!r} found")
            return 1 if res["errors"] else 0
        idx = drawrun.read_index(root)
        if args.action == "list":
            rows = [dict(x, stale=drawrun.is_stale(root, x)) for x in idx.get("drawings", [])]
            if args.json:
                print(json.dumps(dict(drawings=rows, errors=idx.get("errors", [])), ensure_ascii=False))
                return 1 if idx.get("errors") else 0
            for x in rows:
                print(f"\"{x['name']}\"  {x['size']}  {x['scale']}  {x['pdf']}  from {x['file']}"
                      + ("  (outdated, soma drawing build)" if x["stale"] else "")
                      + (f"  {len(x['warnings'])} warning(s)" if x["warnings"] else ""))
            for e in idx.get("errors", []):
                print(f"ERROR {e['file']}{':' + str(e['line']) if e.get('line') else ''}: {e['message']}")
            if not rows and not idx.get("errors"):
                print("No drawing built yet (soma drawing build).")
            # A file with an error is a failure, as for build: scripts and agents check the exit code
            return 1 if idx.get("errors") else 0
        entries = idx.get("drawings", [])
        if not args.name and len(entries) != 1:
            return _fail("soma drawing info needs the name of the sheet" + (
                f": {', '.join(repr(x['name']) for x in entries)}" if entries else " (none built yet: soma drawing build)"))
        entry = drawrun.find(root, args.name) if args.name else entries[0]
        if entry is None:
            return _fail(f"No drawing {args.name!r} found (soma drawing list)")
        if args.json:
            print(json.dumps(entry, ensure_ascii=False))
        else:
            print(drawrun.info_text(entry))
            if drawrun.is_stale(root, entry):
                print("\nOutdated: the model or the drawing changed since (soma drawing build).")
        return 0
    except drawrun.DrawingError as e:
        return _fail(str(e))


def cmd_analyze(args):
    """Auswertung mit einem Wert je Stelle der Oberflaeche (E58)."""
    from . import analysis
    root = Path(args.project).resolve()
    if args.kind == "list":
        res = analysis.list_results(root)
        listed = analysis.listed_only(root)
        if args.json:
            print(json.dumps(res + listed, ensure_ascii=False))
            return 0
        for m in res:
            print(f"{m['id']}: {m['title']} ({m['file']})")
        for m in listed:
            cmd = " ".join(str(c) for c in m["command"])
            print(f"{m['id']}: {m['title']} (not computed on this computer, from the model file: soma {cmd})")
        if not res and not listed:
            print("No results yet (soma analyze overhang | thickness | clearance | fem <study.py>).")
        return 0
    if args.kind == "stability":
        from . import stability
        try:
            res = stability.run(root, args.density, [stability.parse_load(v) for v in args.load or []])
        except stability.StabilityError as e:
            return _fail(str(e))
        print(json.dumps(res, ensure_ascii=False) if args.json else stability.text(res))
        return 0
    try:
        if args.kind == "fem":
            from . import fem
            if not args.study:
                return _fail("soma analyze fem needs the file with the load case, e.g. soma analyze fem analyses/bracket.py (skill \"Strength with FEM\")")
            meta = fem.run(root, args.study, args.name, args.threshold)
        else:
            if args.study:
                return _fail(f"Unexpected argument {args.study!r}: only soma analyze fem takes a file")
            meta = analysis.run(root, args.kind, args.parts, args.threshold, args.up, args.name)
    except analysis.AnalysisError as e:
        return _fail(str(e))
    if args.json:
        print(json.dumps(meta, ensure_ascii=False))
    else:
        print(meta["summary"])
        print(f"Result: {meta['file']}. As a picture with colors: soma render --result {meta['id']}")
    return 0


def cmd_mcp(args):
    """MCP server for external agents (E113)."""
    from . import mcp
    return mcp.main()


def cmd_app(args):
    """The tools of `soma mcp` as commands (E113): for agents without MCP and for scripts."""
    from . import mcp
    project = str(Path(args.project).resolve()) if getattr(args, "project", None) else None
    if args.action == "status":
        tool, targs = "status", {}
    elif args.action == "new":
        tool, targs = "new_model", {"name": args.name or "", "show": args.show}
    elif args.action == "open":
        tool, targs = "open_model", {"path": str(Path(args.path).resolve()), "show": args.show}
    elif args.action == "install":
        tool, targs = "install_packages", {"folder": project, "packages": args.packages}
    elif args.action == "save":
        tool, targs = "save", {"folder": project, **({"path": str(Path(args.path).resolve())} if args.path else {})}
    else:
        tool, targs = args.action, {"folder": project}
    res = mcp.call_tool(tool, targs)
    lines = [c["text"] for c in res.get("content", []) if c.get("type") == "text"]
    if res.get("isError"):
        return _fail("\n".join(lines))
    images = [c for c in res.get("content", []) if c.get("type") == "image"]
    if args.action == "screenshot" and images:
        import base64
        out = Path(args.out) if args.out else Path(project) / "renders" / "window.png"
        if not out.is_absolute():
            out = Path(project) / out
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(base64.b64decode(images[0]["data"]))
        lines.append(f"written: {out}")
    print("\n".join(lines))
    return 0


def cmd_render(args):
    """Bild oder Video ueber die App (E58)."""
    from . import render
    root = Path(args.project).resolve()
    try:
        job = render.prepare(root, args)
        res = render.send(job)
    except render.RenderError as e:
        return _fail(f"Render ERROR: {e}")
    if args.json:
        print(json.dumps(res, ensure_ascii=False))
        return 0
    for w in res.get("warnings", []):
        print("Note:", w)
    for f in res.get("files", []):
        print(f"written: {f}")
    if job["kind"] == "video":
        print("You cannot watch the video itself, the contact sheet (PNG) shows stills with timestamps.")
    else:
        print("Open the picture to look at it.")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(prog="soma", description="Helper tool of SOMA")
    ap.add_argument("--version", action="version", version=f"soma {__version__}")
    sub = ap.add_subparsers(dest="cmd", required=True)

    b = sub.add_parser("build", help="run model.py and write STEP, GLB and mapping")
    b.add_argument("--project", default=".", help="project folder (default: current folder)")
    b.add_argument("--json", action="store_true", help="print the result as JSON")
    b.add_argument("--force", action="store_true",
                   help="build even if another build of this model just finished and no file changed since it started")
    b.set_defaults(func=cmd_build)

    e = sub.add_parser("export", help="export single parts, or the whole model as one STEP file")
    g = e.add_mutually_exclusive_group(required=True)
    g.add_argument("part", nargs="?", help="name of the part")
    g.add_argument("--all", action="store_true", help="all parts, one file each (without reference and purchased parts)")
    g.add_argument("--assembly", action="store_true",
                   help="the whole model as one STEP file with groups, names and colors, reference parts under "
                        "\"Reference\" (only with --format step)")
    e.add_argument("--format", required=True, help=", ".join(EXPORT_FORMATS))
    e.add_argument("--out", help="target folder, relative to the project or absolute (default: exports)")
    e.add_argument("--units", choices=["mm", "cm", "m", "in"],
                   help="mesh formats: unit of the file (default: m for glb/gltf, mm otherwise)")
    e.add_argument("--up", choices=["z", "y"],
                   help="mesh formats: axis pointing up, y for game engines (default: y for glb/gltf, z otherwise)")
    e.add_argument("--detail", choices=["coarse", "normal", "fine"],
                   help="mesh formats: mesh density (default: normal)")
    e.add_argument("--tolerance", type=float,
                   help="mesh formats: maximum deviation of the mesh from the surface in mm, overrides --detail")
    e.add_argument("--project", default=".")
    e.set_defaults(func=cmd_export)

    q = sub.add_parser("cadquery", help="export the model as a plain CadQuery script, or import one (round trip)")
    q.add_argument("action", choices=["export", "import"])
    q.add_argument("script", nargs="?", help="import: the CadQuery script (.py)")
    q.add_argument("--out", help="export: target .py file (a folder for models with parts/)")
    q.add_argument("--backup", help="import: folder for files of the model that the import replaces")
    q.add_argument("--project", default=".")
    q.add_argument("--json", action="store_true")
    q.set_defaults(func=cmd_cadquery)

    f = sub.add_parser("fcstd", help="FreeCAD file (.FCStd): list its visible parts (info) or convert it to STEP (convert), "
                                     "without FreeCAD")
    f.add_argument("action", choices=["info", "convert"])
    f.add_argument("file", help="the .FCStd file")
    f.add_argument("--out", help="convert: target .step file (default: next to the FCStd file with the same name)")
    f.add_argument("--overwrite", action="store_true", help="convert: replace the target file if it exists")
    f.add_argument("--json", action="store_true")
    f.set_defaults(func=cmd_fcstd)

    g = sub.add_parser("glb", help="convert a STEP, FreeCAD (FCStd) or mesh file (STL, 3MF, AMF, OBJ) to GLB for the viewer (basic mode)")
    g.add_argument("step", help="STEP or mesh file")
    g.add_argument("--out", required=True, help="target folder (model.glb and model.map.json)")
    g.add_argument("--name", help="name for parts without their own name (default: file name)")
    g.add_argument("--json", action="store_true")
    g.set_defaults(func=cmd_glb)

    a = sub.add_parser("anim", help="build, list, describe and check animations from animations/*.py")
    a.add_argument("action", choices=["build", "list", "info", "check"])
    a.add_argument("name", nargs="?", help="name of the animation (for build also a file animations/x.py)")
    a.add_argument("--step", type=float, default=0.1, help="check: time between samples in seconds (default 0.1)")
    a.add_argument("--gap", type=float, default=0.0, help="check: minimum distance in mm, closer counts as too close")
    a.add_argument("--project", default=".")
    a.add_argument("--json", action="store_true")
    a.set_defaults(func=cmd_anim)

    d = sub.add_parser("drawing", help="build, list and describe technical drawings from drawings/*.py (DXF, PDF, PNG)")
    d.add_argument("action", choices=["build", "list", "info"])
    d.add_argument("name", nargs="?", help="name of the sheet (for build also a file drawings/x.py)")
    d.add_argument("--dpi", type=int, default=200, help="build: resolution of the picture (default 200)")
    d.add_argument("--project", default=".")
    d.add_argument("--json", action="store_true")
    d.set_defaults(func=cmd_drawing)

    z = sub.add_parser("analyze", help="analysis: overhang (3D printing), thickness (wall thickness), clearance (gap to other parts), fem (strength), stability (does it stand)")
    z.add_argument("kind", choices=["overhang", "thickness", "clearance", "fem", "stability", "list"])
    z.add_argument("study", nargs="?", help="fem: file with the load case, e.g. analyses/bracket.py")
    z.add_argument("--parts", help="parts or groups, separated by commas, \"Group/\" always means the group (default: all own parts)")
    z.add_argument("--threshold", type=float, help="limit (default: overhang 45 degrees, thickness 1.2 mm, clearance 0.5 mm, fem the safety factor of the study)")
    z.add_argument("--up", default="z", help="overhang: print direction (z, -z, x, -x, y, -y)")
    z.add_argument("--name", help="name of the result (default: like the analysis)")
    z.add_argument("--load", action="append", metavar="KG@X,Y,Z", help="stability: something that rests on the model, e.g. --load 0.2@0,-20,60 (repeat for several)")
    z.add_argument("--density", type=float, default=1.24, help="stability: density of the parts in g/cm3 (default 1.24, PLA)")
    z.add_argument("--project", default=".")
    z.add_argument("--json", action="store_true")
    z.set_defaults(func=cmd_analyze)

    r = sub.add_parser("render", help="picture or video of the model (through the app), to renders/")
    r.add_argument("--view", help="iso, front, back, left, right, top, bottom or a direction x,y,z from the model to the camera "
                   "(--view=-1,0,0 with a leading minus; default iso, for animations their camera)")
    r.add_argument("--hide", action="append", metavar="NAME", help="hide a part or group (\"Housing\", \"Housing/Lid\"), repeatable")
    r.add_argument("--only", action="append", metavar="NAME", help="show only these parts or groups, repeatable")
    r.add_argument("--fit", action="append", metavar="NAME", help="frame these parts or groups, repeatable (default: all visible)")
    r.add_argument("--zoom", type=float, help="closer than framed (2 = twice as close), 0.05 to 50")
    r.add_argument("--size", help="width x height in pixels, e.g. 1280x800")
    r.add_argument("--anim", help="name of an animation")
    r.add_argument("--at", type=float, help="moment in the animation (seconds)")
    r.add_argument("--sheet", nargs="?", const=True, help="contact sheet: stills of the animation with time, e.g. 3x3")
    r.add_argument("--video", action="store_true", help="video (MP4) of the animation")
    r.add_argument("--fps", type=int, default=30, help="frames per second in the video")
    r.add_argument("--result", help="show the result of an analysis (soma analyze) in color")
    r.add_argument("--out", help="target file in the project (default: renders/...)")
    r.add_argument("--project", default=".")
    r.add_argument("--json", action="store_true")
    r.set_defaults(func=cmd_render)

    c = sub.add_parser("component", help="other SOMA models inside this one: add (linked or --copy), list, update, unlink, "
                       "remove, relink")
    c.add_argument("action", choices=["add", "list", "update", "unlink", "remove", "relink"])
    c.add_argument("target", nargs="?", help="add: the model (.soma file or folder); update, unlink, remove, relink: the "
                   "component (update without a name: all linked components that are out of date)")
    c.add_argument("path", nargs="?", help="relink: the original at its new place (.soma file or model folder)")
    c.add_argument("--copy", action="store_true", help="add: an independent copy instead of a linked one")
    c.add_argument("--name", help="add: name of the component (default: name of the model)")
    c.add_argument("--force", action="store_true", help="update: also when the component was changed in this model "
                   "(the changed copy goes into .soma/component-backups/)")
    c.add_argument("--project", default=".")
    c.add_argument("--json", action="store_true")
    c.set_defaults(func=cmd_component)

    m = sub.add_parser("mcp", help="MCP server for agents outside SOMA (Claude Code, Codex, Cursor ...), over stdio")
    m.set_defaults(func=cmd_mcp)

    ap_app = sub.add_parser("app", help="the SOMA app from outside: status, new, open, show, save, screenshot, install (as soma mcp offers them)")
    acts = ap_app.add_subparsers(dest="action", required=True)
    acts.add_parser("status", help="the running SOMA windows and their models")
    a_new = acts.add_parser("new", help="a new model in SOMA (without a window until show), prints its folder")
    a_new.add_argument("name", nargs="?", help="name of the model")
    a_new.add_argument("--show", action="store_true", help="show the window right away")
    a_open = acts.add_parser("open", help="open a .soma file or a folder in SOMA (without a window until show)")
    a_open.add_argument("path")
    a_open.add_argument("--show", action="store_true", help="show the window right away")
    a_show = acts.add_parser("show", help="show the SOMA window with this model to the user (opens it if needed)")
    a_save = acts.add_parser("save", help="save the model as a .soma file")
    a_save.add_argument("--path", help="the .soma file (the first time, or to rename or move the model's file)")
    a_shot = acts.add_parser("screenshot", help="picture of the SOMA window as the user sees it")
    a_shot.add_argument("--out", help="PNG file (default: renders/window.png in the model)")
    a_inst = acts.add_parser("install", help="install extra Python packages into the model's own environment")
    a_inst.add_argument("packages", nargs="+")
    for x in (a_show, a_save, a_shot, a_inst):
        x.add_argument("--project", default=".", help="model folder (default: current folder)")
    ap_app.set_defaults(func=cmd_app)

    pr = sub.add_parser("print", help="prepare the model for a 3D printer: parts turned to stand well and laid out on one plate "
                                      "as print.3mf, and a report of what may go wrong (walls, overhangs, bed size)")
    pr.add_argument("--project", default=".", help="model folder (default: current folder)")
    pr.add_argument("--printer", default=None, help='a1-mini (default), a1, p1s, x1c, mk4s, core-one, mini, ender-3-v3, k1c, or JSON {"name", "bed": [x, y, z] mm, "nozzle": mm}')
    pr.add_argument("--out", default=None, help="folder for print.3mf and print.json (default: .soma in the model)")
    pr.add_argument("--keep-orientation", action="store_true", help="do not turn the parts, only lay them out")
    pr.add_argument("--list-printers", action="store_true", help="print the known printers as JSON and stop")
    pr.set_defaults(func=cmd_print)

    ck = sub.add_parser("check", help="measure the checks the model declares (from soma import check): wall thickness, "
                                      "clearance between parts, size, mass")
    ck.add_argument("--project", default=".", help="model folder (default: current folder)")
    ck.add_argument("--json", action="store_true", help="result as JSON")
    ck.set_defaults(func=cmd_check)

    pm = sub.add_parser("params", help="map: runs the model with every parameter a little different and says which parts and faces follow it")
    pm.add_argument("action", nargs="?", default="map", choices=["map"])
    pm.add_argument("--project", default=".", help="model folder (default: current folder)")
    pm.add_argument("--all", action="store_true", help="also when the model builds slowly")
    pm.add_argument("--json", action="store_true", help="result as JSON")
    pm.set_defaults(func=cmd_params)

    sh = sub.add_parser("share", help="the model as one HTML file to look at: 3D view and build plan, no source code unless --source. "
                                      "Opens in any browser, offline. --server: as a link on one's own soma server instead")
    sh.add_argument("--project", default=".")
    sh.add_argument("--out", help="the HTML file (default: output/<title>.html)")
    sh.add_argument("--title", help="default: the name of the model")
    sh.add_argument("--source", action="store_true", help="put the source code of the model into the page")
    sh.add_argument("--server", help="address of a server started with soma serve-http --data-dir, its token in SOMA_SERVER_TOKEN")
    sh.add_argument("--list", action="store_true", help="with --server: what is shared there")
    sh.add_argument("--stop", metavar="ID", help="with --server: take a link back")
    sh.add_argument("--json", action="store_true")
    sh.set_defaults(func=cmd_share)

    ed = sub.add_parser("edits", help="what the user drew on the parts by hand (edits.json, applied after model.py). list, remove NUMBER, "
                                       "code: the edits as CadQuery, to write them into the model")
    ed.add_argument("action", nargs="?", choices=["list", "code", "remove", "add"], default="list")
    ed.add_argument("what", nargs="?", help="remove: the number of the edit. add: a JSON file, - for the input")
    ed.add_argument("--project", default=".")
    ed.add_argument("--json", action="store_true")
    ed.set_defaults(func=cmd_edits)

    sc = sub.add_parser("scene", help="try the model with physics: scenes/*.py say what turns, slides and can be pushed. build: for the "
                                      "viewer, check: run it here and measure what happens")
    sc.add_argument("action", nargs="?", default="build", choices=["build", "check"])
    sc.add_argument("name", nargs="?", help="check: only this scene")
    sc.add_argument("--project", default=".", help="model folder (default: current folder)")
    sc.add_argument("--json", action="store_true", help="result as JSON")
    sc.set_defaults(func=cmd_scene)

    pl = sub.add_parser("plan", help="the build plan: parts to make and to buy, steps of the assembly (make/plan.py says more than the "
                                     "model alone), as text or PDF, and outlines at 1:1 to print or laser cut")
    pl.add_argument("action", nargs="?", default="build", choices=["build", "pdf", "template"])
    pl.add_argument("--project", default=".", help="model folder (default: current folder)")
    pl.add_argument("--json", action="store_true", help="result as JSON")
    pl.add_argument("--confirm", action="store_true", help="the steps still hold: do not report them as older than the model any more")
    pl.add_argument("--part", action="append", metavar="NAME", help="template: only this part (repeat for several; default: all flat parts)")
    pl.add_argument("--format", choices=["pdf", "dxf", "svg"], default="pdf", help="template: pdf (default) for paper, dxf or svg for a laser cutter")
    pl.add_argument("--paper", choices=["A4", "Letter"], default="A4")
    pl.add_argument("--title", help="pdf: heading (default: name of the folder)")
    pl.add_argument("--out", help="target (default: output/build-plan.pdf, output/templates/)")
    pl.set_defaults(func=cmd_plan)

    s = sub.add_parser("serve", help="measuring service for the app (JSON lines on stdin/stdout)")
    s.set_defaults(func=cmd_serve)

    h = sub.add_parser("serve-http", help="build service for the mobile app: HTTP, runs model code, use a container")
    h.add_argument("--host", default="127.0.0.1", help="address to listen on (default 127.0.0.1; 0.0.0.0 in a container)")
    h.add_argument("--port", type=int, default=8787)
    h.add_argument("--apk-dir", default=None, help="folder with the app's .apk: serves a download page on /dl (no token; also SOMA_APK_DIR)")
    h.add_argument("--data-dir", default=None, help="folder for the app's cloud: saved designs, photos and versions (also SOMA_DATA_DIR)")
    h.set_defaults(func=cmd_serve_http)

    w = sub.add_parser("warm", help=argparse.SUPPRESS)  # nur fuer die App: vorgewaermt auf einen Auftrag warten
    w.set_defaults(func=cmd_warm)

    v = sub.add_parser("env", help=argparse.SUPPRESS)  # nur fuer die App: Projektumgebung anlegen (E67)
    v.add_argument("--project", default=".")
    v.add_argument("--json", action="store_true")
    v.set_defaults(func=cmd_env)

    x = sub.add_parser("dxfview", help=argparse.SUPPRESS)  # nur fuer die App: DXF fuer die Ansicht im Code-Panel (E80)
    x.add_argument("file")
    x.add_argument("--out", required=True)
    x.set_defaults(func=cmd_dxfview)

    args = ap.parse_args(argv)
    # Ausgabe immer UTF-8: Agenten ausserhalb des SOMA-Terminals (ohne PYTHONUTF8) lesen die Pipe als UTF-8, Python schriebe
    # dort die ANSI-Codepage, und ° oder ² kaemen als "�" an. In der Windows-Konsole aendert das nichts (die schreibt UTF-16)
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError, OSError):
            pass
    # Zusatzpakete des Projekts (E67): soma laeuft mit dem Python der Basis, das Modell darf sie trotzdem importieren
    if args.cmd != "env" and getattr(args, "project", None) is not None:
        from . import env
        env.activate(args.project)
    return args.func(args)
