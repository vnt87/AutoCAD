//! Selection, the context menu and the structure tree of the native view (NATIVE-VIEWER.md Phase 2).
//!
//! The rules are the webview's (`viewer.ts` `pickAt`/`setPicked`, `extras.ts` menus and `selectionText`, `tree.ts`): a
//! click picks the part under the pointer and lights the face it hit, Shift or Ctrl adds or takes away a part, a click
//! on nothing clears, Alt + drag selects every part the frame touches, a double click sets the orbit pivot, a right
//! click opens the menu of the part. What the person sees of it is reported to the app the way the page reports it:
//! a `pick` event, the selection card's `panel_state`, and the text for the agent's input as an `insert` event.

use super::*;
use crate::icons::icon;
use crate::theme::{ACC, LINE, LINE2, S1, S2, S3, TX, TX2, TX3, acc_tint, c, ca};
use gpui::{AnyElement, StatefulInteractiveElement as _};
use viewer_rs::glam::Vec3;
use viewer_rs::pick::Pick;

/// A mouse press that might turn out to be a click.
#[derive(Clone, Copy)]
pub(super) struct Click {
    pub start: Point<Pixels>,
    pub moved: bool,
    pub shift: bool,
    pub ctrl: bool,
}

/// The context menu: where it stands and what it is for (`None` is the space next to the model).
#[derive(Clone, Copy)]
pub(super) struct CtxMenu {
    pub pos: Point<Pixels>,
    pub part: Option<usize>,
}

/// A drag of more than this many pixels is not a click (viewer.ts `DRAG_PX`).
const DRAG_PX: f32 = 4.0;

fn tr(s: &str) -> String {
    crate::i18n::tr(s).to_string()
}

/// The GLB colour (linear) as the `#rrggbb` the selection card draws.
fn css_color(linear: [f32; 4]) -> String {
    let enc = |v: f32| {
        let v = v.clamp(0.0, 1.0);
        let s = if v <= 0.003_130_8 {
            v * 12.92
        } else {
            1.055 * v.powf(1.0 / 2.4) - 0.055
        };
        (s * 255.0).round() as u8
    };
    format!(
        "#{:02x}{:02x}{:02x}",
        enc(linear[0]),
        enc(linear[1]),
        enc(linear[2])
    )
}

/// What a surface is called to a person (extras.ts `SURFACE`).
fn surface_name(s: &str) -> String {
    match s {
        "PLANE" => "plane",
        "CYLINDER" => "cylinder",
        "CONE" => "cone",
        "SPHERE" => "sphere",
        "TORUS" => "torus",
        "BSPLINE" | "BEZIER" => "freeform",
        "REVOLUTION" => "surface of revolution",
        "EXTRUSION" => "extruded surface",
        "OFFSET" => "offset surface",
        "OTHER" => "other",
        other => return other.to_lowercase(),
    }
    .to_string()
}

impl Viewport {
    /// The size of the view in physical pixels, as the renderer uses it.
    pub(super) fn view_px(&self) -> (f32, f32) {
        (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32)
    }

    /// A window position as a pixel of the rendered frame.
    pub(super) fn frame_px(&self, p: Point<Pixels>) -> (f32, f32) {
        (
            f32::from(p.x - self.origin.x) * self.scale,
            f32::from(p.y - self.origin.y) * self.scale,
        )
    }

    pub(super) fn begin_click(&mut self, ev: &MouseDownEvent) {
        self.click = Some(Click {
            start: ev.position,
            moved: false,
            shift: ev.modifiers.shift,
            ctrl: ev.modifiers.control || ev.modifiers.platform,
        });
    }

    /// Called on every move while a button is down: a press that travelled is a drag, not a click.
    pub(super) fn track_click(&mut self, at: Point<Pixels>) {
        if let Some(c) = &mut self.click {
            let dx = f32::from(at.x - c.start.x);
            let dy = f32::from(at.y - c.start.y);
            if dx * dx + dy * dy > DRAG_PX * DRAG_PX {
                c.moved = true;
            }
        }
    }

    // ---- the selection ---------------------------------------------------------------------------------------------

    /// Selects `parts` (the primary one last) and lights `face`; tells the app about it.
    pub(super) fn set_selection(
        &mut self,
        parts: Vec<usize>,
        face: Option<(usize, usize)>,
        pick: Option<Pick>,
        cx: &mut Context<Self>,
    ) {
        let Some(scene) = &mut self.scene else { return };
        scene.selection = parts;
        scene.picked_face = if scene.selection.len() == 1 {
            face
        } else {
            None
        };
        self.last_pick = pick;
        let name = scene
            .selection
            .last()
            .and_then(|i| scene.model.parts.get(*i))
            .map(|p| p.name.clone());
        self.dirty = true;
        self.post(json!({"type": "pick", "name": name}));
        self.post_selection_card();
        cx.notify();
    }

    /// A click at `pos`: the part under it, with Shift/Ctrl adding or removing, nothing clears.
    fn click_select(&mut self, pos: Point<Pixels>, multi: bool, cx: &mut Context<Self>) {
        let (x, y) = self.frame_px(pos);
        let (w, h) = self.view_px();
        let Some(scene) = &mut self.scene else { return };
        let hit = scene.pick_at(x, y, w, h);
        let mut sel = scene.selection.clone();
        match hit {
            None => {
                if multi {
                    return;
                }
                self.set_selection(Vec::new(), None, None, cx);
            }
            Some(p) => {
                if multi {
                    if let Some(k) = sel.iter().position(|i| *i == p.part) {
                        sel.remove(k);
                    } else {
                        sel.push(p.part);
                    }
                } else {
                    sel = vec![p.part];
                }
                let face = (sel.len() == 1 && sel[0] == p.part)
                    .then_some(p.face.map(|f| (p.part, f)))
                    .flatten();
                self.set_selection(sel, face, Some(p), cx);
            }
        }
    }

    /// Alt + drag: every visible part whose box the frame touches (a Shift/Ctrl frame adds to the selection).
    fn box_select(
        &mut self,
        a: Point<Pixels>,
        b: Point<Pixels>,
        multi: bool,
        cx: &mut Context<Self>,
    ) {
        let (ax, ay) = self.frame_px(a);
        let (bx, by) = self.frame_px(b);
        let (w, h) = self.view_px();
        let Some(scene) = &self.scene else { return };
        let mut sel = if multi {
            scene.selection.clone()
        } else {
            Vec::new()
        };
        for i in scene.parts_in_rect((ax.min(bx), ay.min(by)), (ax.max(bx), ay.max(by)), w, h) {
            if !sel.contains(&i) {
                sel.push(i);
            }
        }
        self.set_selection(sel, None, None, cx);
    }

    /// A double click: the point under it becomes the centre the view turns about (the eye stays where it is).
    pub(super) fn pivot_at(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        let (x, y) = self.frame_px(pos);
        let (w, h) = self.view_px();
        let Some(scene) = &mut self.scene else { return };
        if let Some(p) = scene.pick_at(x, y, w, h) {
            let eye = scene.camera.eye();
            let to_eye = eye - p.world;
            if to_eye.length() > 1e-3 {
                scene.camera.target = p.world;
                scene.camera.dist = to_eye.length();
                scene.camera.set_dir(to_eye);
                self.dirty = true;
                cx.notify();
            }
        }
    }

    /// The button went up: finish a frame, a click or a right click.
    pub(super) fn release(
        &mut self,
        button: MouseButton,
        ev: &MouseUpEvent,
        inside: bool,
        cx: &mut Context<Self>,
    ) {
        if self.mk.active {
            if button == MouseButton::Left {
                self.markup_release(cx);
            }
            return;
        }
        self.drag = None;
        let click = self.click.take();
        let boxed = self.boxsel.take();
        if !inside {
            cx.notify();
            return;
        }
        match button {
            MouseButton::Left => {
                if self.rs.active && boxed.is_none() && click.is_some_and(|c| !c.moved) {
                    // a result is shown: the click keeps the spot under it
                    self.result_click(ev.position, cx);
                } else if self.ms.active && boxed.is_none() && click.is_some_and(|c| !c.moved) {
                    // measure mode: the click picks a vertex, edge or face
                    self.measure_click(ev.position, cx);
                } else if click.is_some_and(|c| !c.moved)
                    && boxed.is_none()
                    && self.section_face_click(ev.position, cx)
                {
                    // the section tool was waiting for a face: the click was for it
                } else if let Some((a, b)) = boxed {
                    let multi = click.is_some_and(|c| c.shift || c.ctrl);
                    self.box_select(a, b, multi, cx);
                } else if let Some(c) = click.filter(|c| !c.moved) {
                    self.click_select(ev.position, c.shift || c.ctrl, cx);
                }
            }
            MouseButton::Right => {
                if click.is_some_and(|c| !c.moved) {
                    self.open_context_menu(ev.position, cx);
                }
            }
            _ => {}
        }
        cx.notify();
    }

    // ---- what the app is told ----------------------------------------------------------------------------------------

    /// Where a part is made in the code and which lines of it (`map.json` `file`, `line`, `end_line`).
    fn code_span(&self, part: usize) -> Option<(String, u32, u32)> {
        let p = self.scene.as_ref()?.model.parts.get(part)?;
        let (file, line) = (p.file.clone()?, p.line?);
        let to = p.end_line.filter(|e| *e >= line).unwrap_or(line);
        Some((file, line, to))
    }

    /// A few lines of the code under the card (`extras.ts` `renderSelection`).
    fn code_peek(&self, part: usize) -> Value {
        let Some((file, from, to)) = self.code_span(part) else {
            return json!({"file": "", "lines": "", "rows": [], "more": "", "plain": ""});
        };
        let lines_text = format!(
            "{} {}{}",
            if to != from { "Lines" } else { "Line" },
            from,
            if to != from {
                format!("\u{2013}{to}")
            } else {
                String::new()
            }
        );
        let root = self.project.lock().ok().and_then(|g| g.clone());
        let text = root
            .and_then(|r| resolve_inside(&r, &file).ok())
            .and_then(|p| std::fs::read_to_string(p).ok());
        let Some(text) = text else {
            return json!({"file": file, "lines": "", "rows": [],
                "more": "", "plain": format!("{file} not readable")});
        };
        let last = to.min(from + 3);
        let rows: Vec<Value> = text
            .lines()
            .enumerate()
            .filter(|(i, _)| (*i as u32 + 1) >= from && (*i as u32 + 1) <= last)
            .map(|(i, l)| {
                let n = i as u32 + 1;
                json!({"n": n.to_string(), "t": l, "hl": n >= from && n <= to})
            })
            .collect();
        json!({
            "file": file, "lines": lines_text, "rows": rows,
            "more": if to > last { format!("\u{2026} to line {to}") } else { String::new() },
            "plain": "",
        })
    }

    /// The selection card's state, the same JSON the page reports (`panels.ts` `selection.snap`).
    fn selection_state(&self) -> Value {
        // while measuring, the selection card gives way
        if self.ms.active {
            return json!({"visible": false});
        }
        let Some(scene) = &self.scene else {
            return json!({"visible": false});
        };
        let sel = &scene.selection;
        let Some(&primary) = sel.last() else {
            return json!({"visible": false});
        };
        let Some(part) = scene.model.parts.get(primary) else {
            return json!({"visible": false});
        };
        if sel.len() > 1 {
            let names: Vec<&str> = sel
                .iter()
                .filter_map(|i| scene.model.parts.get(*i))
                .map(|p| p.name.as_str())
                .collect();
            let more = names.len().saturating_sub(6);
            let info = format!(
                "{}{}",
                names[..names.len().min(6)].join(", "),
                if more > 0 {
                    format!(" and {more} more")
                } else {
                    String::new()
                }
            );
            return json!({
                "visible": true, "name": format!("{} parts selected", sel.len()), "tip": "",
                "swatch": "", "info": info,
                "peek": {"file": "", "lines": "", "rows": [], "more": "", "plain": ""},
                "code": {"disabled": true, "on": false}, "agent": {"disabled": false, "on": false},
            });
        }
        let suffix = match part.role.as_str() {
            "reference" => " (reference)",
            "hardware" => " (purchased part)",
            _ => "",
        };
        let bits: Vec<String> = match self.last_pick.as_ref().filter(|p| p.part == primary) {
            Some(p) if p.face.is_some() => {
                let face = &part.faces[p.face.unwrap_or(0)];
                vec![
                    "Face".into(),
                    surface_name(&face.surface),
                    self.area_text(face.area),
                ]
            }
            _ => vec!["whole part".into()],
        };
        json!({
            "visible": true,
            "name": format!("{}{suffix}", part.name),
            "tip": part.group.as_ref().map(|g| format!("Group {g}")).unwrap_or_default(),
            "swatch": css_color(part.color),
            "info": bits.join(" \u{b7} "),
            "peek": self.code_peek(primary),
            "code": {"disabled": self.code_span(primary).is_none(), "on": false},
            "agent": {"disabled": false, "on": false},
        })
    }

    fn area_text(&self, a: f64) -> String {
        let n = |v: f64, d: usize| {
            let s = format!("{v:.d$}");
            if s.contains('.') {
                s.trim_end_matches('0').trim_end_matches('.').to_string()
            } else {
                s
            }
        };
        if self.inch {
            format!("{} in\u{b2}", n(a / 645.16, 3))
        } else {
            format!("{} mm\u{b2}", n(a, 1))
        }
    }

    pub(super) fn post_selection_card(&self) {
        self.post(json!({
            "type": "ext", "op": "panel_state", "id": "selection", "state": self.selection_state(),
        }));
    }

    /// The names of the selected parts, and the text the agent's input gets for them (`selectionText`).
    pub(super) fn agent_text(&self) -> Option<String> {
        let scene = self.scene.as_ref()?;
        let sel = &scene.selection;
        let primary = *sel.last()?;
        let part = scene.model.parts.get(primary)?;
        if sel.len() > 1 {
            let q: Vec<String> = sel
                .iter()
                .filter_map(|i| scene.model.parts.get(*i))
                .map(|p| format!("\"{}\"", p.name))
                .collect();
            let more = q.len().saturating_sub(40);
            return Some(format!(
                "[Selection: {} parts: {}{}] ",
                sel.len(),
                q[..q.len().min(40)].join(", "),
                if more > 0 {
                    format!(" and {more} more")
                } else {
                    String::new()
                }
            ));
        }
        let mut bits = vec![format!(
            "part \"{}\"{}",
            part.name,
            part.group
                .as_ref()
                .map(|g| format!(" in group \"{g}\""))
                .unwrap_or_default()
        )];
        if let Some((file, from, to)) = self.code_span(primary) {
            bits.push(if to != from {
                format!("{file} lines {from}-{to}")
            } else {
                format!("{file} line {from}")
            });
        }
        if let Some(p) = self.last_pick.as_ref().filter(|p| p.part == primary) {
            if let Some(fi) = p.face {
                let face = &part.faces[fi];
                let area = if self.inch {
                    format!(
                        ", {:.1} mm\u{b2} ({:.3} in\u{b2})",
                        face.area,
                        face.area / 645.16
                    )
                } else {
                    format!(", {:.1} mm\u{b2}", face.area)
                };
                let pt = p.point;
                let point = if self.inch {
                    format!(
                        "({:.1}, {:.1}, {:.1}) mm = ({:.3}, {:.3}, {:.3}) in",
                        pt.x,
                        pt.y,
                        pt.z,
                        pt.x / 25.4,
                        pt.y / 25.4,
                        pt.z / 25.4
                    )
                } else {
                    format!("({:.1}, {:.1}, {:.1}) mm", pt.x, pt.y, pt.z)
                };
                bits.push(format!(
                    "clicked face: {}{area}, point {point}",
                    surface_name(&face.surface)
                ));
            }
        }
        Some(format!("[Selection: {}] ", bits.join(", ")))
    }

    /// A press of a button of the selection card (`panel_cmd`): the card is native, the state is here.
    pub(super) fn selection_cmd(&mut self, cmd: &str, cx: &mut Context<Self>) {
        match cmd {
            "close" => self.set_selection(Vec::new(), None, None, cx),
            "code" => {
                let primary = self
                    .scene
                    .as_ref()
                    .and_then(|s| s.selection.last().copied());
                if let Some((file, line, _)) = primary.and_then(|p| self.code_span(p)) {
                    self.post(
                        json!({"type": "ext", "op": "open_code", "file": file, "line": line}),
                    );
                }
            }
            "agent" => self.send_to_agent(),
            _ => {}
        }
    }

    fn send_to_agent(&self) {
        if let Some(text) = self.agent_text() {
            self.post(json!({"type": "insert", "text": text}));
        }
    }

    // ---- visibility actions of the menu and the keys -----------------------------------------------------------------

    fn hidden_count(&self) -> usize {
        self.scene
            .as_ref()
            .map_or(0, |s| s.model.parts.iter().filter(|p| !p.visible).count())
    }

    /// Hide, show, isolate: the model's box follows the visible parts, like the page.
    fn set_visible(&mut self, ids: &[usize], on: bool) {
        if let Some(s) = &mut self.scene {
            for i in ids {
                if let Some(p) = s.model.parts.get_mut(*i) {
                    p.visible = on;
                }
            }
            s.model.update_bbox();
            self.dirty = true;
        }
    }

    fn isolate(&mut self, ids: &[usize]) {
        if let Some(s) = &mut self.scene {
            for (i, p) in s.model.parts.iter_mut().enumerate() {
                p.visible = ids.contains(&i);
            }
            s.model.update_bbox();
            self.dirty = true;
        }
    }

    fn show_all(&mut self) {
        if let Some(s) = &mut self.scene {
            for p in &mut s.model.parts {
                p.visible = true;
            }
            s.model.update_bbox();
            self.dirty = true;
        }
    }

    fn set_ghosted(&mut self, ids: &[usize], on: bool) {
        if let Some(s) = &mut self.scene {
            for i in ids {
                if let Some(p) = s.model.parts.get_mut(*i) {
                    p.ghosted = on;
                }
            }
            self.dirty = true;
        }
    }

    fn all_ghosted(&self, ids: &[usize]) -> bool {
        self.scene.as_ref().is_some_and(|s| {
            ids.iter()
                .all(|i| s.model.parts.get(*i).is_some_and(|p| p.ghosted))
        })
    }

    fn zoom_to(&mut self, ids: &[usize]) {
        let (w, h) = self.view_px();
        let Some(s) = &mut self.scene else { return };
        let mut min = Vec3::splat(f32::MAX);
        let mut max = Vec3::splat(f32::MIN);
        let offsets = s.explode_offsets();
        for i in ids {
            if let Some(p) = s.model.parts.get(*i) {
                let o = offsets.get(*i).copied().unwrap_or_default();
                min = min.min(p.bbox.0 + o);
                max = max.max(p.bbox.1 + o);
            }
        }
        if min.x <= max.x {
            s.camera.fit((min, max), w, h);
            self.dirty = true;
        }
    }

    /// The selection as the keys and the menu see it.
    fn picked(&self) -> Vec<usize> {
        self.scene
            .as_ref()
            .map(|s| s.selection.clone())
            .unwrap_or_default()
    }

    /// H hides, Shift H shows all, I isolates, T makes transparent, Escape clears (extras.ts).
    pub(super) fn key(&mut self, key: &str, shift: bool, cx: &mut Context<Self>) {
        let ids = self.picked();
        match (key, shift) {
            ("escape", _) if self.mk.active => self.markup_escape(cx),
            ("escape", _) if self.section_cancel_pick() => {}
            ("escape", _) if self.ms.active => self.measure_escape(cx),
            ("escape", _) => {
                self.ctx = None;
                self.menu_open = false;
                self.set_selection(Vec::new(), None, None, cx);
            }
            ("h", true) => self.show_all(),
            ("h", false) if !ids.is_empty() => {
                self.set_visible(&ids, false);
                self.set_selection(Vec::new(), None, None, cx);
            }
            ("i", _) if !ids.is_empty() => self.isolate(&ids),
            ("t", _) if !ids.is_empty() => {
                let on = !self.all_ghosted(&ids);
                self.set_ghosted(&ids, on);
            }
            _ => return,
        }
        cx.notify();
    }

    // ---- the context menu --------------------------------------------------------------------------------------------

    /// A right click: the menu of the part under the pointer, of the selection, or of the empty space.
    fn open_context_menu(&mut self, pos: Point<Pixels>, cx: &mut Context<Self>) {
        let (x, y) = self.frame_px(pos);
        let (w, h) = self.view_px();
        let hit = self
            .scene
            .as_mut()
            .and_then(|s| s.pick_at(x, y, w, h))
            .map(|p| p.part);
        // Right click on a part that is not (only) selected selects it first, like the page
        if let Some(part) = hit {
            let sel = self.picked();
            if !(sel.len() > 1 && sel.contains(&part)) && sel != vec![part] {
                self.set_selection(vec![part], None, None, cx);
            }
        }
        self.ctx = Some(CtxMenu { pos, part: hit });
        self.menu_open = false;
        cx.notify();
    }

    fn menu_item(
        &self,
        id: &'static str,
        icon_name: &'static str,
        label: String,
        kbd: &'static str,
        disabled: bool,
        cx: &mut Context<Self>,
        run: impl Fn(&mut Self, &mut Context<Self>) + 'static,
    ) -> AnyElement {
        div()
            .id(id)
            .flex()
            .items_center()
            .gap_2()
            .h(px(28.))
            .px_2()
            .rounded(px(6.))
            .text_size(px(12.5))
            .when(disabled, |d| d.opacity(0.4))
            .when(!disabled, |d| {
                d.cursor_pointer()
                    .hover(|d| d.bg(c(S3)))
                    .on_click(cx.listener(move |this, _, _, cx| {
                        this.ctx = None;
                        run(this, cx);
                        cx.notify();
                    }))
            })
            .child(
                div()
                    .w(px(16.))
                    .text_color(c(TX2))
                    .child(icon(icon_name, 14.)),
            )
            .child(div().flex_1().child(label))
            .child(div().text_size(px(11.)).text_color(c(TX3)).child(kbd))
            .into_any_element()
    }

    fn menu_head(label: String) -> AnyElement {
        div()
            .px_2()
            .pt(px(4.))
            .pb(px(4.))
            .text_size(px(11.))
            .text_color(c(TX3))
            .overflow_hidden()
            .whitespace_nowrap()
            .text_ellipsis()
            .child(label)
            .into_any_element()
    }

    fn menu_sep() -> AnyElement {
        div().h(px(1.)).my(px(3.)).bg(c(LINE)).into_any_element()
    }

    /// The menu in place, or nothing.
    pub(super) fn context_menu(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let menu = self.ctx?;
        let ids = self.picked();
        let hidden = self.hidden_count();
        let mut items: Vec<AnyElement> = Vec::new();
        let multi = ids.len() > 1 && menu.part.is_none_or(|p| ids.contains(&p));
        if multi {
            let n = ids.len();
            let ghost = self.all_ghosted(&ids);
            items.push(Self::menu_head(format!("{n} {}", tr("parts selected"))));
            let i1 = ids.clone();
            items.push(self.menu_item(
                "m-iso",
                "target",
                format!("{} {n}", tr("Isolate")),
                "I",
                false,
                cx,
                move |t, _| t.isolate(&i1),
            ));
            let i2 = ids.clone();
            items.push(self.menu_item(
                "m-hide",
                "eyeoff",
                format!("{} {n}", tr("Hide")),
                "H",
                false,
                cx,
                move |t, cx| {
                    t.set_visible(&i2, false);
                    t.set_selection(Vec::new(), None, None, cx);
                },
            ));
            if hidden > 0 {
                items.push(self.menu_item(
                    "m-all",
                    "eye",
                    tr("Show all"),
                    "Shift H",
                    false,
                    cx,
                    |t, _| t.show_all(),
                ));
            }
            let i3 = ids.clone();
            items.push(self.menu_item(
                "m-ghost",
                "ghost",
                tr(if ghost {
                    "Not transparent"
                } else {
                    "Transparent"
                }),
                "T",
                false,
                cx,
                move |t, _| t.set_ghosted(&i3, !ghost),
            ));
            let i4 = ids.clone();
            items.push(self.menu_item(
                "m-zoom",
                "fit",
                tr("Zoom to selection"),
                "",
                false,
                cx,
                move |t, _| t.zoom_to(&i4),
            ));
            items.push(Self::menu_sep());
            items.push(self.menu_item(
                "m-agent",
                "send",
                tr("Send to agent"),
                "",
                false,
                cx,
                |t, _| t.send_to_agent(),
            ));
            items.push(self.menu_item(
                "m-clear",
                "x",
                tr("Clear selection"),
                "Esc",
                false,
                cx,
                |t, cx| t.set_selection(Vec::new(), None, None, cx),
            ));
        } else if let Some(part) = menu.part {
            let (name, visible, ghost) = {
                let s = self.scene.as_ref()?;
                let p = s.model.parts.get(part)?;
                (p.name.clone(), p.visible, p.ghosted)
            };
            let code = self.code_span(part);
            items.push(Self::menu_head(name));
            items.push(self.menu_item(
                "m-iso",
                "target",
                tr("Isolate"),
                "I",
                false,
                cx,
                move |t, _| t.isolate(&[part]),
            ));
            if hidden > 0 {
                items.push(self.menu_item(
                    "m-all",
                    "eye",
                    tr("Show all"),
                    "Shift H",
                    false,
                    cx,
                    |t, _| t.show_all(),
                ));
            }
            items.push(self.menu_item(
                "m-hide",
                if visible { "eyeoff" } else { "eye" },
                tr(if visible { "Hide" } else { "Show" }),
                if visible { "H" } else { "" },
                false,
                cx,
                move |t, _| t.set_visible(&[part], !visible),
            ));
            items.push(self.menu_item(
                "m-ghost",
                "ghost",
                tr(if ghost {
                    "Not transparent"
                } else {
                    "Transparent"
                }),
                "T",
                false,
                cx,
                move |t, _| t.set_ghosted(&[part], !ghost),
            ));
            items.push(self.menu_item(
                "m-zoom",
                "fit",
                tr("Zoom to part"),
                "",
                false,
                cx,
                move |t, _| t.zoom_to(&[part]),
            ));
            items.push(Self::menu_sep());
            let none = code.is_none();
            items.push(self.menu_item(
                "m-code",
                "code",
                tr("Show code"),
                "",
                none,
                cx,
                move |t, _| {
                    if let Some((file, line, _)) = code.clone() {
                        t.post(
                            json!({"type": "ext", "op": "open_code", "file": file, "line": line}),
                        );
                    }
                },
            ));
            items.push(self.menu_item(
                "m-agent",
                "send",
                tr("Send to agent"),
                "",
                false,
                cx,
                |t, _| t.send_to_agent(),
            ));
        } else {
            if hidden > 0 {
                items.push(self.menu_item(
                    "m-all",
                    "eye",
                    tr("Show all"),
                    "Shift H",
                    false,
                    cx,
                    |t, _| t.show_all(),
                ));
            }
            if !ids.is_empty() {
                items.push(self.menu_item(
                    "m-clear",
                    "x",
                    tr("Clear selection"),
                    "Esc",
                    false,
                    cx,
                    |t, cx| t.set_selection(Vec::new(), None, None, cx),
                ));
            }
        }
        if items.is_empty() {
            self.ctx = None;
            return None;
        }
        let at = menu.pos - self.origin;
        Some(
            div()
                .absolute()
                .left(at.x)
                .top(at.y)
                .w(px(220.))
                .p_1()
                .flex()
                .flex_col()
                .rounded(px(10.))
                .border_1()
                .border_color(c(LINE2))
                .bg(c(S2))
                .text_color(c(TX))
                .shadow_lg()
                // a click that lands in the menu must not reach the view below it
                .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
                .on_mouse_down(MouseButton::Right, |_, _, cx| cx.stop_propagation())
                .children(items)
                .into_any_element(),
        )
    }

    // ---- the structure tree --------------------------------------------------------------------------------------------

    /// The parts of the model in a panel at the left: eye and ghost per part, a click selects (extras.ts/tree.ts).
    pub(super) fn tree_panel(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        let scene = self.scene.as_ref()?;
        if scene.model.parts.len() < 2 {
            return None;
        }
        let selected = scene.selection.clone();
        let rows: Vec<(usize, String, [f32; 4], bool, bool, Option<String>)> = scene
            .model
            .parts
            .iter()
            .enumerate()
            .map(|(i, p)| {
                (
                    i,
                    p.name.clone(),
                    p.color,
                    p.visible,
                    p.ghosted,
                    p.group.clone(),
                )
            })
            .collect();
        let total = rows.len();
        let open = self.tree_open;
        let hidden_parts = rows.iter().filter(|r| !r.3).count();
        let header = div()
            .id("tree-head")
            .flex()
            .items_center()
            .gap_2()
            .h(px(32.))
            .px_3()
            .cursor_pointer()
            .on_click(cx.listener(|this, _, _, cx| {
                this.tree_open = !this.tree_open;
                cx.notify();
            }))
            // like the page: the arrow leads, closed the row names the model and says whether parts are hidden
            .child(
                div()
                    .text_color(c(TX3))
                    .child(icon(if open { "down" } else { "right" }, 13.)),
            )
            .child(div().text_color(c(TX2)).child(icon("tree", 15.)))
            .child(
                div()
                    .when(open, |d| d.flex_1())
                    .text_size(px(12.5))
                    .font_weight(gpui::FontWeight::SEMIBOLD)
                    .child(if open {
                        tr("Structure").to_string()
                    } else if self.title.is_empty() {
                        tr("Model").to_string()
                    } else {
                        self.title.clone()
                    }),
            )
            .when(open, |d| {
                d.child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(format!("{total}")),
                )
            })
            .when(!open && hidden_parts > 0, |d| {
                d.child(
                    div()
                        .text_size(px(11.))
                        .text_color(c(TX3))
                        .child(crate::tf!("· {} hidden", hidden_parts)),
                )
            });
        let mut body = div()
            .id("tree-body")
            .flex()
            .flex_col()
            .p_1()
            .max_h(px(360.))
            .overflow_y_scroll();
        let mut last_group: Option<Option<String>> = None;
        for (i, name, color, visible, ghost, group) in rows {
            if last_group.as_ref() != Some(&group) {
                if let Some(g) = &group {
                    body = body.child(
                        div()
                            .px_2()
                            .pt(px(6.))
                            .pb(px(2.))
                            .text_size(px(10.5))
                            .text_color(c(TX3))
                            .child(g.to_uppercase()),
                    );
                }
                last_group = Some(group.clone());
            }
            let on = selected.contains(&i);
            let swatch =
                gpui::rgb(u32::from_str_radix(&css_color(color)[1..], 16).unwrap_or(0x888888));
            body = body.child(
                div()
                    .id(("tree-row", i))
                    .flex()
                    .items_center()
                    .gap_1()
                    .h(px(26.))
                    .px_1()
                    .rounded(px(6.))
                    .cursor_pointer()
                    .when(on, |d| d.bg(acc_tint()))
                    .when(!on, |d| d.hover(|d| d.bg(c(S3))))
                    .when(!visible, |d| d.opacity(0.45))
                    .on_click(cx.listener(move |this, ev: &gpui::ClickEvent, _, cx| {
                        let m = ev.modifiers();
                        let mut sel = this.picked();
                        if m.shift || m.control || m.platform {
                            if let Some(k) = sel.iter().position(|x| *x == i) {
                                sel.remove(k);
                            } else {
                                sel.push(i);
                            }
                        } else {
                            sel = vec![i];
                        }
                        this.set_selection(sel, None, None, cx);
                    }))
                    .child(
                        div()
                            .id(("tree-eye", i))
                            .size(px(22.))
                            .flex()
                            .items_center()
                            .justify_center()
                            .rounded(px(5.))
                            .text_color(c(TX2))
                            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                            .on_click(cx.listener(move |this, _, _, cx| {
                                cx.stop_propagation();
                                this.set_visible(&[i], !visible);
                                cx.notify();
                            }))
                            .child(icon(if visible { "eye" } else { "eyeoff" }, 14.)),
                    )
                    .child(div().size(px(9.)).rounded(px(3.)).bg(swatch))
                    .child(
                        div()
                            .flex_1()
                            .min_w_0()
                            .overflow_hidden()
                            .whitespace_nowrap()
                            .text_ellipsis()
                            .text_size(px(12.5))
                            .child(name),
                    )
                    .child(
                        div()
                            .id(("tree-ghost", i))
                            .size(px(22.))
                            .flex()
                            .items_center()
                            .justify_center()
                            .rounded(px(5.))
                            .text_color(if ghost { c(ACC) } else { c(TX3) })
                            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
                            .on_click(cx.listener(move |this, _, _, cx| {
                                cx.stop_propagation();
                                this.set_ghosted(&[i], !ghost);
                                cx.notify();
                            }))
                            .child(icon("ghost", 14.)),
                    ),
            );
        }
        Some(
            div()
                .absolute()
                .left(px(14.))
                .top(px(14.))
                .when(open, |d| d.w(px(232.)))
                .flex()
                .flex_col()
                .rounded(px(10.))
                .border_1()
                .border_color(c(LINE2))
                .bg(ca(S1, 0.94))
                .text_color(c(TX))
                .shadow_lg()
                // the panel is not part of the picture: its clicks stay with it
                .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
                .on_mouse_down(MouseButton::Right, |_, _, cx| cx.stop_propagation())
                .on_scroll_wheel(|_, _, cx| cx.stop_propagation())
                .child(header)
                .when(open, |d| d.child(body))
                .into_any_element(),
        )
    }

    /// The frame of an Alt + drag selection, over the view.
    pub(super) fn box_frame(&self) -> Option<AnyElement> {
        let (a, b) = self.boxsel?;
        let (a, b) = (a - self.origin, b - self.origin);
        let (x0, x1) = (a.x.min(b.x), a.x.max(b.x));
        let (y0, y1) = (a.y.min(b.y), a.y.max(b.y));
        Some(
            div()
                .absolute()
                .left(x0)
                .top(y0)
                .w(x1 - x0)
                .h(y1 - y0)
                .border_1()
                .border_color(c(ACC))
                .bg(acc_tint())
                .into_any_element(),
        )
    }
}

use gpui::prelude::FluentBuilder as _;
