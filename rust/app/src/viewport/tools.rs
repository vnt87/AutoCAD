//! The section tool of the native view (NATIVE-VIEWER.md Phase 3.1): the state machine is `viewer_rs::section::SectionTool`
//! (`sectiontool.ts`), this file is what the app adds: the card's `panel_state` (what `panels.ts` reports for the page),
//! the `panel_cmd` it answers, the click that picks a planar face, and the tool dock that starts the tools.

use super::*;
use crate::icons::icon;
use crate::theme::{ACC, LINE, LINE2, S1, S3, TX, TX2, acc_tint, c, ca};
use gpui::{AnyElement, StatefulInteractiveElement as _};
use viewer_rs::glam::Vec3;
use viewer_rs::section::{FaceRef, ToolAxis, nice_step};

fn tr(s: &str) -> String {
    crate::i18n::tr(s).to_string()
}

/// A number the way the card writes it: at least two decimals, at most three, no thousands separator, a real minus.
fn num(v: f32) -> String {
    let v = if v.abs() < 5e-4 { 0.0 } else { v };
    let mut s = format!("{v:.3}");
    while s.ends_with('0') && s.split('.').nth(1).is_some_and(|d| d.len() > 2) {
        s.pop();
    }
    s.replacen('-', "\u{2212}", 1)
}

/// What a person typed into a length field: a number, a sum or product of them, or a length with its unit.
/// Returns millimetres; `inch` says what a bare number means.
pub(super) fn eval_length(text: &str, inch: bool) -> Option<f32> {
    let t = text.trim().replace('\u{2212}', "-").replace(',', ".");
    let (body, unit_in) = if let Some(b) = t.strip_suffix("mm") {
        (b.trim().to_string(), Some(false))
    } else if let Some(b) = t.strip_suffix("in") {
        (b.trim().to_string(), Some(true))
    } else {
        (t, None)
    };
    let v = Calc::new(&body).expr()?;
    let in_inch = unit_in.unwrap_or(inch);
    let mm = if in_inch { v * 25.4 } else { v };
    mm.is_finite().then_some(mm as f32)
}

/// + - * / and brackets over numbers: enough for "20 - 2.5" and "1/4 + 0.1".
struct Calc<'a> {
    s: &'a [u8],
    i: usize,
}

impl<'a> Calc<'a> {
    fn new(s: &'a str) -> Self {
        Self {
            s: s.as_bytes(),
            i: 0,
        }
    }
    fn skip(&mut self) {
        while self.s.get(self.i) == Some(&b' ') {
            self.i += 1;
        }
    }
    fn expr(&mut self) -> Option<f64> {
        let mut v = self.term()?;
        loop {
            self.skip();
            match self.s.get(self.i) {
                Some(b'+') => {
                    self.i += 1;
                    v += self.term()?;
                }
                Some(b'-') => {
                    self.i += 1;
                    v -= self.term()?;
                }
                None => return Some(v),
                _ => return None,
            }
        }
    }
    fn term(&mut self) -> Option<f64> {
        let mut v = self.atom()?;
        loop {
            self.skip();
            match self.s.get(self.i) {
                Some(b'*') => {
                    self.i += 1;
                    v *= self.atom()?;
                }
                Some(b'/') => {
                    self.i += 1;
                    v /= self.atom()?;
                }
                _ => return Some(v),
            }
        }
    }
    fn atom(&mut self) -> Option<f64> {
        self.skip();
        match self.s.get(self.i)? {
            b'-' => {
                self.i += 1;
                Some(-self.atom()?)
            }
            b'(' => {
                self.i += 1;
                let v = self.expr_in_brackets()?;
                Some(v)
            }
            _ => {
                let start = self.i;
                while self
                    .s
                    .get(self.i)
                    .is_some_and(|b| b.is_ascii_digit() || *b == b'.')
                {
                    self.i += 1;
                }
                std::str::from_utf8(&self.s[start..self.i])
                    .ok()?
                    .parse()
                    .ok()
            }
        }
    }
    fn expr_in_brackets(&mut self) -> Option<f64> {
        let mut v = self.term()?;
        loop {
            self.skip();
            match self.s.get(self.i) {
                Some(b'+') => {
                    self.i += 1;
                    v += self.term()?;
                }
                Some(b'-') => {
                    self.i += 1;
                    v -= self.term()?;
                }
                Some(b')') => {
                    self.i += 1;
                    return Some(v);
                }
                _ => return None,
            }
        }
    }
}

impl Viewport {
    /// The length shown in the card, in the units chosen.
    fn len_text(&self, mm: f32) -> String {
        if self.inch { num(mm / 25.4) } else { num(mm) }
    }

    fn unit_text(&self) -> &'static str {
        if self.inch { "in" } else { "mm" }
    }

    /// Hands the tool's plane to the renderer and tells the card what it shows now.
    pub(super) fn sync_section(&mut self) {
        let Some(scene) = &mut self.scene else { return };
        if self.sec.active || self.sec_was_active {
            scene.section = self.sec.state();
            self.sec_was_active = self.sec.active;
            self.dirty = true;
        }
        self.post_section_card();
    }

    /// What the card shows (`panels.ts` `section.snap`).
    pub(super) fn section_snap(&self) -> Value {
        let t = &self.sec;
        if !t.active {
            return json!({"visible": false});
        }
        let (lo, hi) = t.shown_range();
        let u = t.shown();
        let step = nice_step(hi - lo);
        let face_mode = t.axis == ToolAxis::Face && t.face.is_some();
        let axis = match t.axis {
            ToolAxis::X => "x",
            ToolAxis::Y => "y",
            ToolAxis::Z => "z",
            ToolAxis::Face => "face",
        };
        let name = axis.to_uppercase();
        let hint = if t.picking {
            t.note
                .map(tr)
                .unwrap_or_else(|| tr("Click a planar face in the model. Escape cancels."))
        } else if let Some(f) = t.face.as_ref().filter(|_| face_mode) {
            if f.drawing {
                crate::tf!("As {}, depth from its cutting plane.", f.name)
            } else {
                crate::tf!(
                    "Parallel to a face of \u{201c}{}\u{201d}, depth from the face.",
                    f.name
                )
            }
        } else {
            crate::tf!(
                "Cut away: {} {} {} {}",
                name,
                if t.removed_sign() > 0.0 { ">" } else { "<" },
                self.len_text(t.value),
                self.unit_text()
            )
        };
        json!({
            "visible": true, "axis": axis, "waiting": t.picking,
            "label": if face_mode { tr("Depth") } else { format!("{name} =") },
            "range": {"min": lo.min(u), "max": hi.max(u), "step": step, "value": u, "disabled": t.picking},
            "value": self.len_text(u), "unit": self.unit_text(),
            "hint": hint,
            "flip": {"disabled": t.picking, "on": t.flipped},
            "look": {"disabled": t.picking, "on": false},
        })
    }

    pub(super) fn post_section_card(&self) {
        self.post(json!({
            "type": "ext", "op": "panel_state", "id": "section", "state": self.section_snap(),
        }));
    }

    /// The card's controls (`panels.ts` `section.cmd`).
    pub(super) fn section_cmd(&mut self, cmd: &str, value: &Value, cx: &mut Context<Self>) {
        let Some(scene) = &mut self.scene else { return };
        match cmd {
            "axis" => match value.as_str().unwrap_or("x") {
                "face" => {
                    self.sec.picking = true;
                    self.sec.note = None;
                }
                a => {
                    let axis = match a {
                        "y" => ToolAxis::Y,
                        "z" => ToolAxis::Z,
                        _ => ToolAxis::X,
                    };
                    self.sec.set_axis(axis, &scene.model);
                }
            },
            "range" => {
                if let Some(v) = value.as_f64() {
                    self.sec.set_shown(v as f32);
                }
            }
            "value" => {
                if let Some(mm) = value.as_str().and_then(|t| eval_length(t, self.inch)) {
                    self.sec.set_shown(mm);
                }
            }
            "flip" => self.sec.flipped = !self.sec.flipped,
            "look" => {
                let dir = self.sec.removed_dir();
                scene.camera.set_dir(dir);
            }
            "close" => self.sec.set_active(false, &scene.model),
            _ => return,
        }
        self.sync_section();
        cx.notify();
    }

    /// The Section button of the dock.
    pub(super) fn toggle_section(&mut self, cx: &mut Context<Self>) {
        let Some(scene) = &self.scene else { return };
        let on = !self.sec.active;
        self.sec.set_active(on, &scene.model);
        self.sync_section();
        cx.notify();
    }

    /// While the tool waits for a face: a click that hits a plane takes it; anything else leaves the tool waiting.
    /// Returns whether the click was used up by this.
    pub(super) fn section_face_click(
        &mut self,
        pos: Point<Pixels>,
        cx: &mut Context<Self>,
    ) -> bool {
        if !(self.sec.active && self.sec.picking) {
            return false;
        }
        let (x, y) = (
            f32::from(pos.x - self.origin.x) * self.scale,
            f32::from(pos.y - self.origin.y) * self.scale,
        );
        let (w, h) = (self.size_px.0.max(1) as f32, self.size_px.1.max(1) as f32);
        let Some(scene) = &mut self.scene else {
            return true;
        };
        let hit = scene.pick_at(x, y, w, h);
        match hit {
            Some(p) => {
                let part = &scene.model.parts[p.part];
                let face = p.face.and_then(|f| part.faces.get(f));
                if face.is_some_and(|f| f.surface == "PLANE") {
                    let normal = scene.triangle_normal(p.part, p.tri);
                    let fr = FaceRef {
                        normal,
                        point: p.point,
                        name: part.name.clone(),
                        base: normal.dot(p.point),
                        drawing: false,
                    };
                    self.sec.take_face(fr, p.part, &scene.model);
                } else {
                    self.sec.note = Some("That is not a planar face. Please click a planar face.");
                }
            }
            None => {
                self.sec.note = Some("There is no face there. Please click a planar face.");
            }
        }
        self.sync_section();
        cx.notify();
        true
    }

    /// Escape while the tool waits for a face.
    pub(super) fn section_cancel_pick(&mut self) -> bool {
        if self.sec.active && self.sec.picking {
            self.sec.picking = false;
            self.sec.note = None;
            self.sync_section();
            return true;
        }
        false
    }

    /// The text for the agent: which plane, which side is gone (`SectionTool.agentText`).
    pub(super) fn section_agent_text(&self) -> Option<String> {
        let t = &self.sec;
        if !t.active {
            return None;
        }
        let f3 = |v: f32| format!("{:.3}", if v.abs() < 5e-4 { 0.0 } else { v });
        let vec = |v: Vec3| format!("({}, {}, {})", f3(v.x), f3(v.y), f3(v.z));
        if t.axis != ToolAxis::Face {
            let name = match t.axis {
                ToolAxis::X => "X",
                ToolAxis::Y => "Y",
                _ => "Z",
            };
            let gone = if t.removed_sign() > 0.0 { ">" } else { "<" };
            return Some(format!(
                "section view at {name} = {} mm, {name} {gone} {} mm is cut away",
                f3(t.value),
                f3(t.value)
            ));
        }
        let f = t.face.as_ref()?;
        let p = t.plane_point();
        Some(if f.drawing {
            format!(
                "section view as {}, plane through {} mm, the side towards {} is cut away",
                f.name,
                vec(p),
                vec(t.removed_dir())
            )
        } else {
            format!(
                "section view, plane through {} mm parallel to a face of \"{}\", the side towards {} is cut away",
                vec(p),
                f.name,
                vec(t.removed_dir())
            )
        })
    }

    // ---- the dock ------------------------------------------------------------------------------------------------------

    pub(super) fn dock_button(
        &self,
        id: &'static str,
        icon_name: &'static str,
        label: &'static str,
        on: bool,
        cx: &mut Context<Self>,
        run: impl Fn(&mut Self, &mut Context<Self>) + 'static,
    ) -> AnyElement {
        // like the page: the names show while the bar fits between the tree and the view cube, icons alone otherwise
        let labelled = self.dock_labelled();
        let mut b = div()
            .id(id)
            .flex()
            .items_center()
            .gap_2()
            .h(px(32.))
            .justify_center()
            .rounded(px(8.))
            .cursor_pointer()
            .text_size(px(12.5))
            .text_color(if on { c(ACC) } else { c(TX2) })
            .bg(if on {
                acc_tint()
            } else {
                gpui::transparent_black()
            })
            .hover(|d| d.bg(c(S3)).text_color(c(TX)))
            .on_click(cx.listener(move |this, _, _, cx| run(this, cx)))
            .tooltip(move |window, cx| {
                gpui_component::tooltip::Tooltip::new(tr(label)).build(window, cx)
            })
            .child(icon(icon_name, 16.));
        b = if labelled {
            b.px(px(10.))
                .whitespace_nowrap()
                .child(div().child(tr(label)))
        } else {
            b.w(px(36.))
        };
        b.into_any_element()
    }

    /// The bar is centred in the view, so both sides must clear the wider of the structure tree (14 px + its width) and the
    /// view cube (about 134 px). `bar` is the bar's width.
    fn dock_fits(&self, bar: f32) -> bool {
        let w = self.size_px.0 as f32 / self.scale.max(0.5);
        let tree: f32 = if self.tree_open {
            14. + 232.
        } else {
            14. + 190.
        };
        let side = tree.max(134.) + 12.;
        w >= bar + 2. * side
    }

    /// Room for the names of the tools (a labelled bar is about 430 px wide).
    fn dock_labelled(&self) -> bool {
        self.dock_fits(430.)
    }

    /// The bar with the tools at the bottom of the view (Measure, Section, Explode, Mark up).
    pub(super) fn dock(&mut self, cx: &mut Context<Self>) -> Option<AnyElement> {
        self.scene.as_ref()?;
        let section = self.dock_button(
            "dock-section",
            "section",
            "Section",
            self.sec.active,
            cx,
            |t, cx| t.toggle_section(cx),
        );
        let explode = self.dock_explode(cx);
        let measure = self.dock_measure(cx);
        let markup = self.dock_markup(cx);
        let bar = div()
            .flex()
            .items_center()
            .gap_1()
            .p_1()
            .rounded(px(12.))
            .border_1()
            .border_color(c(LINE))
            .bg(ca(S1, 0.92))
            .shadow_lg()
            .on_mouse_down(MouseButton::Left, |_, _, cx| cx.stop_propagation())
            .on_mouse_down(MouseButton::Right, |_, _, cx| cx.stop_propagation())
            .child(measure)
            .child(section)
            .child(explode)
            // like the page: Mark up stands apart from the three tools that change the picture
            .child(
                div()
                    .w(px(1.))
                    .h(px(20.))
                    .mx(px(3.))
                    .flex_none()
                    .bg(c(LINE2)),
            )
            .child(markup);
        // centred in the view; when even the icons would not clear the tree and the cube it moves right of the tree
        let centred = self.dock_fits(170.);
        let mut row = div().absolute().top(px(14.)).flex().justify_center();
        row = if centred {
            row.left_0().right_0()
        } else {
            row.left(px(14. + 190. + 12.))
        };
        Some(row.child(bar).into_any_element())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn lengths_are_read_like_the_field_of_the_page() {
        assert_eq!(eval_length("20 - 2.5", false), Some(17.5));
        assert_eq!(eval_length("1.5 in", false), Some(38.1));
        assert_eq!(eval_length("6 mm", true), Some(6.0));
        assert_eq!(
            eval_length("1/4 + 0.1", true).map(|v| (v * 100.0).round()),
            Some(889.0)
        );
        assert_eq!(eval_length("(2 + 3) * 4", false), Some(20.0));
        assert_eq!(eval_length("-3,5", false), Some(-3.5));
        assert_eq!(eval_length("abc", false), None);
        assert_eq!(eval_length("", false), None);
    }

    #[test]
    fn numbers_keep_two_to_three_decimals_and_a_real_minus() {
        assert_eq!(num(12.5), "12.50");
        assert_eq!(num(-3.0), "\u{2212}3.00");
        assert_eq!(num(0.0001), "0.00");
    }
}
