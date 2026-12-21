"""Spike (on-device builds): about 40 CadQuery features in one run, for comparing the NDK-built OCP with the desktop wheel.

`run(tmp)` returns {feature: result}; a result is a few rounded numbers, or "ERR: <type>: <message>" when the feature
raised. Run it on the desktop and on the phone and diff the two dicts: a feature that works on the desktop and fails
on the phone points at a binding the trimmed OCP build left out. Every feature uses only `tmp` for files."""
import os


def _num(x, n=3):
    return round(float(x), n)


def _solid(w):
    s = w.val()
    return [_num(s.Volume()), len(s.Faces()), len(s.Edges()), bool(s.isValid())]


def run(tmp):
    import cadquery as cq
    from cadquery import exporters, importers

    results = {}

    def feature(name):
        def deco(fn):
            try:
                results[name] = fn()
            except Exception as e:  # noqa: BLE001 - the point is to record every failure
                results[name] = f"ERR: {type(e).__name__}: {str(e)[:160]}"
            return fn
        return deco

    box = lambda: cq.Workplane("XY").box(30, 20, 10)  # noqa: E731

    @feature("primitives")
    def _():
        return [_num(cq.Workplane().sphere(5).val().Volume()), _num(cq.Workplane().cylinder(10, 3).val().Volume()),
                _num(cq.Solid.makeCone(4, 1, 8).Volume()), _num(cq.Solid.makeTorus(10, 2).Volume()),
                _num(cq.Solid.makeWedge(10, 5, 8, 2, 2, 8, 6).Volume())]

    @feature("extrude_taper")
    def _():
        return _solid(cq.Workplane("XY").rect(20, 10).extrude(15, taper=10))

    @feature("revolve")
    def _():
        return _solid(cq.Workplane("XZ").moveTo(5, 0).lineTo(10, 0).lineTo(10, 15).lineTo(5, 10).close().revolve(270, (0, 0, 0), (0, 1, 0)))

    @feature("loft")
    def _():
        return _solid(cq.Workplane("XY").rect(20, 20).workplane(offset=15).circle(6).loft(combine=True))

    @feature("sweep")
    def _():
        path = cq.Workplane("XZ").spline([(0, 0), (10, 5), (20, 0), (30, 10)])
        return _solid(cq.Workplane("XY").circle(2).sweep(path))

    @feature("twist_extrude")
    def _():
        return _solid(cq.Workplane("XY").rect(10, 6).twistExtrude(20, 45))

    @feature("fillet_chamfer")
    def _():
        return [_solid(box().edges("|Z").fillet(3)), _solid(box().faces(">Z").edges().chamfer(1.5))]

    @feature("shell")
    def _():
        return _solid(box().faces(">Z").shell(-2))

    @feature("boolean")
    def _():
        a, b = box(), cq.Workplane("XY").cylinder(40, 4)
        return [_solid(a.cut(b)), _solid(a.union(cq.Workplane("XY").sphere(14))), _solid(a.intersect(cq.Workplane("XY").sphere(12)))]

    @feature("holes")
    def _():
        return [_solid(box().faces(">Z").workplane().hole(5)), _solid(box().faces(">Z").workplane().cboreHole(4, 8, 3)),
                _solid(box().faces(">Z").workplane().cskHole(4, 8, 90))]

    @feature("patterns")
    def _():
        return [_solid(box().faces(">Z").workplane().rarray(8, 6, 3, 2).hole(2)),
                _solid(box().faces(">Z").workplane().polarArray(7, 0, 360, 6).hole(2))]

    @feature("mirror_split")
    def _():
        m = cq.Workplane("XY").rect(10, 10).extrude(4).faces(">X").workplane().circle(2).extrude(6).mirror("YZ", union=True)
        return [_solid(m), _solid(box().faces(">Z").workplane().split(keepTop=True))]

    @feature("slot_polygon_text_free_2d")
    def _():
        return [_solid(cq.Workplane("XY").slot2D(20, 6).extrude(3)), _solid(cq.Workplane("XY").polygon(6, 12).extrude(3)),
                _solid(cq.Workplane("XY").ellipse(10, 5).extrude(3)), _solid(cq.Workplane("XY").rect(20, 10).offset2D(2).extrude(3))]

    @feature("spline_arc_wire")
    def _():
        w = cq.Workplane("XY").moveTo(0, 0).lineTo(10, 0).threePointArc((14, 4), (10, 8)).spline([(5, 12), (0, 8)], includeCurrent=True).close()
        return _solid(w.extrude(3))

    @feature("text")  # needs FreeType: expected to fail on the phone for now
    def _():
        return _solid(cq.Workplane("XY").text("Hi", 10, 2))

    @feature("shape_queries")
    def _():
        s = box().val()
        bb = s.BoundingBox()
        return [_num(bb.xlen), _num(bb.zlen), [_num(c) for c in s.Center().toTuple()], _num(s.Area()),
                _num(s.distance(cq.Workplane().sphere(2).translate((30, 0, 0)).val())),
                len(box().faces(">Z").vertices().vals()), _num(s.Faces()[0].normalAt().z)]

    @feature("clean_fix_transform")
    def _():
        s = box().union(box().translate((10, 0, 0))).val()
        return [len(s.Faces()), len(s.clean().Faces()), _num(s.rotate((0, 0, 0), (0, 0, 1), 30).Volume()),
                _num(s.scale(2.0).Volume()), bool(s.fix().isValid())]

    @feature("section")
    def _():
        return [_num(c.Area()) for c in [cq.Workplane("XY").sphere(8).section(2).val()]]

    @feature("face_from_wires")
    def _():
        outer = cq.Wire.makeCircle(10, cq.Vector(), cq.Vector(0, 0, 1))
        inner = cq.Wire.makeCircle(4, cq.Vector(), cq.Vector(0, 0, 1))
        return _num(cq.Face.makeFromWires(outer, [inner]).Area())

    @feature("sketch")
    def _():
        sk = cq.Sketch().rect(20, 10).vertices().fillet(2).push([(0, 0)]).circle(2, mode="s")
        return _solid(cq.Workplane("XY").placeSketch(sk).extrude(4))

    @feature("step_roundtrip")
    def _():
        path = os.path.join(tmp, "box.step")
        exporters.export(box().faces(">Z").workplane().hole(6), path)
        back = importers.importStep(path)
        return [os.path.getsize(path) > 500, _solid(back)]

    @feature("stl_export")
    def _():
        path = os.path.join(tmp, "box.stl")
        exporters.export(box(), path)
        return os.path.getsize(path) > 100

    @feature("3mf_export")
    def _():
        path = os.path.join(tmp, "box.3mf")
        exporters.export(box(), path)
        return os.path.getsize(path) > 100

    @feature("amf_export")
    def _():
        path = os.path.join(tmp, "box.amf")
        exporters.export(box(), path)
        return os.path.getsize(path) > 100

    @feature("svg_export")
    def _():
        path = os.path.join(tmp, "box.svg")
        exporters.export(box().faces(">Z").workplane().hole(5), path)
        return os.path.getsize(path) > 100

    @feature("dxf_export")
    def _():
        path = os.path.join(tmp, "plate.dxf")
        exporters.exportDXF(cq.Workplane("XY").rect(20, 10).extrude(1).faces("<Z"), path)
        return os.path.getsize(path) > 100

    @feature("brep_roundtrip")
    def _():
        path = os.path.join(tmp, "box.brep")
        box().val().exportBrep(path)
        return _num(cq.Shape.importBrep(path).Volume())

    @feature("assembly_plain")
    def _():
        a = cq.Assembly(name="asm").add(box(), name="base", color=cq.Color(0.2, 0.4, 0.8)).add(
            cq.Workplane("XY").cylinder(10, 3), name="pin", loc=cq.Location(cq.Vector(0, 0, 10)))
        path = os.path.join(tmp, "asm.step")
        a.export(path)
        return [os.path.getsize(path) > 500, len(a.children)]

    @feature("assembly_save_glb")
    def _():
        a = cq.Assembly(name="asm").add(box(), name="base")
        path = os.path.join(tmp, "asm.glb")
        a.export(path, exportType="GLTF")
        return os.path.getsize(path) > 100

    @feature("assembly_constraints")  # casadi: the solver call, IPOPT replaced by shim.use_newton_instead_of_ipopt
    def _():
        a = cq.Assembly().add(box(), name="a", color=cq.Color("red")).add(box(), name="b")
        a.constrain("a", "Fixed").constrain("b", "Fixed")
        a.solve()
        return True

    @feature("assembly_solve_values")  # the solved poses, not just "it ran": same as the desktop's IPOPT
    def _():
        def poses(asm):
            out = {}
            for k, v in sorted(asm.objects.items()):
                if k not in ("a", "b", "base", "p", "q"):
                    continue  # the root assembly has a random name
                t = v.loc.toTuple()
                out[k] = [round(float(x), 3) + 0.0 for x in (*t[0], *t[1])]
            return out
        pinned = (cq.Assembly().add(box(), name="a").add(cq.Workplane().box(20, 6, 4), name="b").constrain("a", "Fixed")
                  .constrain("b", "FixedPoint", (7, -3, 2)).constrain("b", "FixedRotation", (0, 0, 30)))
        pinned.solve()
        flush = (cq.Assembly().add(cq.Workplane().box(40, 20, 5), name="base").add(box(), name="p").add(cq.Workplane().box(6, 6, 6), name="q")
                 .constrain("base", "Fixed")
                 .constrain("base@faces@>Z", "p@faces@>Z", "Plane", param=5).constrain("base@faces@<X", "p@faces@<X", "Plane")
                 .constrain("base@faces@>Y", "p@faces@>Y", "Plane")
                 .constrain("base@faces@>Z", "q@faces@>Z", "Plane", param=3).constrain("base@faces@>X", "q@faces@>X", "Plane")
                 .constrain("base@faces@<Y", "q@faces@<Y", "Plane"))
        flush.solve()
        return [poses(pinned), poses(flush)]

    @feature("sketch_constraints")  # nlopt: expected to fail on the phone
    def _():
        sk = cq.Sketch().segment((0, 0), (10, 0), "a").segment((10, 0), (10, 5), "b").constrain("a", "Fixed", None).solve()
        return True

    @feature("sketch_solve_values")  # nlopt: the solved geometry, not just "it ran"
    def _():
        sk = (cq.Sketch().segment((0, 0), (10, 1), "a").segment((10, 1), (9, 8), "b").segment((9, 8), (1, 7), "c")
              .constrain("a", "Fixed", None).constrain("a", "b", "Coincident", None).constrain("b", "c", "Coincident", None)
              .constrain("b", "Length", 6).constrain("a", "b", "Angle", 90).solve())
        return [[round(v, 3) for v in (e.startPoint().x, e.startPoint().y, e.endPoint().x, e.endPoint().y)] for e in sk._edges]

    @feature("selectors_strings")
    def _():
        w = box()
        return [len(w.edges("|Z").vals()), len(w.faces(">Z or <Z").vals()), len(w.edges("not |Z").vals()), len(w.faces("#Z").vals())]

    return results


def lines(tmp):
    """One "feature=result-as-json" string per feature, sorted: what the instrumented test writes to the log."""
    import json
    r = run(tmp)
    return [f"{k}={json.dumps(r[k])}" for k in sorted(r)]


if __name__ == "__main__":  # desktop: python lazycad_smoke.py
    import json
    import sys
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        print(json.dumps(run(d), sort_keys=True, indent=1))
