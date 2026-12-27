# Claude 3D Builds and LazyCAD

What Anthropic's Claude 3D Builds (beta, launched 2026-12-21) offers, what LazyCAD has, and where the gaps are. The plan that
closes them is [`rust/ROADMAP-2.0.md`](../rust/ROADMAP-2.0.md). Researched on 2026-12-27. The LazyCAD column was checked in
the code, not in the documents. 3D Builds itself was not tried: its column comes from the sources below.

## What it is

From Anthropic's [help article](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds),
[announcement](https://claude.com/resources/articles/claude-3d-builds) and
[changelog](https://claude.com/changelog/design-3d-parts-in-claude):

- **Design it:** starts from a text, a photo, a sketch or a CAD file. Tools: Change (click or circle a spot, then describe),
  Parts (type an exact size), Edit by hand (draw a shape), Measure, Section, Explode, and versions with restore.
- **Try it:** the design in a scene with simulated physics. A **stress test** is asked for in the chat. It checks one part at a
  time and does not account for joints, tipping or sudden impacts.
- **Build it:** the parts, how to make each one, assembly steps, a print bed with a choice of printer, "Download 3MF", and
  printable templates for other materials.
- **Files in:** STEP (up to 400 MB), STL, 3MF, OBJ; DXF and SVG through the chat. **Files out:** STL, 3MF (colors and print
  settings), STEP (no feature history, not for meshes).
- **Sharing:** viewers can look at a design, and copy it if they have the feature themselves.
- **Limits:** Pro, Max and Ultra plans, buttons in English, large designs slow or not opening on phones, declines weapons and
  copyrighted characters.

Reported by others and **not confirmed by Anthropic**: a CAD kernel in WebAssembly, MuJoCo for the physics, and a text language
for parts called Partdown ([CompileCAD](https://compilecad.com/claude-3d-builds), whose maker sells a competing product, and
[anth.us](https://anth.us/articles/0d18c8ae/partdown-claude-3d-builds-cad-language/)). CompileCAD also relays users whose first
print fitted too tightly. Not readable for this comparison: All3DP, The New Stack, and an article on X that is the source of the
engine claims.

## Where LazyCAD stands now

All eleven gaps below are closed in the code (2026-12-27, not released yet); what is still open for each is in
[`rust/ISSUES.md`](../rust/ISSUES.md), I-046 to I-052. The table shows the state **before** that work.

Different from 3D Builds by choice: gears in "Try it" are coupled by their ratio and not by their teeth, a drawn edit is one cut or
one addition of one depth, a mesh file becomes a solid of flat faces, and links to look at need your own server.

## Comparison before 2.0

| Capability | Claude 3D Builds | LazyCAD (2026-12-27) | Gap |
|---|---|---|---|
| Text, photo or sketch to a model | Yes | Yes (images in the chat, camera on the phone) | |
| Measure, Section, Explode, versions | Yes | Yes, with exact measuring and a Git history | |
| Physics ("Try it") | Yes | No. Scripted animation with a collision check | G1 |
| Stress test without code | Asked for in the chat | The solver does more (several parts, contact, bolts), but the agent has to write `analyses/*.py` | G2 |
| Build plan, parts list, assembly steps | Yes | No. A table in `NOTES.md` | G3 |
| Print bed, printer choice, colored 3MF | Yes | `soma print` exists, but not in the desktop app; the phone is fixed to the A1 mini; the 3MF has no colors | G4 |
| Printable 1:1 templates | Yes | No (DXF only) | G5 |
| Sizes of the clicked part | Yes | Parameters panel, not linked to the clicked part | G6 |
| Edit by hand | Yes | No | G7 |
| Comment on a spot ("Change") | Yes | Partly: Selection and Mark up fill the chat input | G8 |
| DXF, SVG or a mesh as the start | Yes | STEP and FCStd; meshes can only be looked at | G9 |
| Share a view-only design | Yes | No | G10 |
| Checks with measured values | Yes, reported as `check` in Partdown | No. The phone's design job ends at the first build that succeeds | G11 |

**What LazyCAD has and Anthropic's pages do not mention:** the model as editable CadQuery source, any agent or language model,
work without a network, FEM with contact and preloaded bolts, technical drawings, animation and video, linked components,
standard parts from tables, IGES, AMF and GLB export, and a Vietnamese interface.

**Not planned:** sculpted figures and characters (CadQuery builds exact solids), a hosted service, fluids and soft bodies.
