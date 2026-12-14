//! Holes in the 3D view's native window.
//!
//! The viewer is a webview that is a native child window of the app window (ADR-008), and a child window always draws over
//! what the app paints in its rectangle. A native panel (floating.rs) that rests over the 3D view would therefore vanish
//! behind it. On Windows the webview's container window gets a window region: its own rectangle minus the panels' rectangles.
//! Outside the region the window does not exist, so the app's pixels show through and the mouse reaches the app there.
//! Elsewhere there is no such region: the panels stay beside the 3D view (floating.rs decides).

use gpui_component::wry;

/// A rectangle in the app window's own coordinates, logical pixels (what gpui lays out in).
#[derive(Clone, Copy, PartialEq, Debug)]
pub struct Hole {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    /// Corner radius of the panel, so the hole is as round as the panel.
    pub radius: f32,
}

/// What was applied last, so a still frame costs nothing.
#[cfg(windows)]
static LAST: std::sync::Mutex<Option<(isize, Vec<[i32; 5]>)>> = std::sync::Mutex::new(None);

/// Cuts `holes` out of the webview's window; an empty list gives the whole rectangle back. `scale` is the window's scale
/// factor (logical to physical pixels). Returns false when nothing could be done (not Windows, no window yet).
#[cfg(windows)]
pub fn apply(view: &wry::WebView, holes: &[Hole], scale: f32) -> bool {
    use gpui_component::wry::WebViewExtWindows as _;
    use windows::Win32::Foundation::{HWND, POINT, RECT};
    use windows::Win32::Graphics::Gdi::{
        CombineRgn, CreateRectRgn, CreateRoundRectRgn, DeleteObject, RGN_DIFF, ScreenToClient,
        SetWindowRgn,
    };
    use windows::Win32::UI::WindowsAndMessaging::{GetClientRect, GetParent, GetWindowRect};

    // wry puts the controller into its own container window: that is the window to cut
    // (an HWND is one pointer; the out parameter is typed with whichever `windows` version wry uses, so it goes through a cast)
    let mut raw: *mut std::ffi::c_void = std::ptr::null_mut();
    let asked = unsafe { view.controller().ParentWindow(&mut raw as *mut _ as *mut _) };
    if asked.is_err() || raw.is_null() {
        return false;
    }
    let hwnd = HWND(raw);
    unsafe {
        let (mut win, mut client) = (RECT::default(), RECT::default());
        if GetWindowRect(hwnd, &mut win).is_err() || GetClientRect(hwnd, &mut client).is_err() {
            return false;
        }
        // where the container's top left lies in the app window's client area, physical pixels: the same space
        // gpui's logical pixels turn into with the scale factor
        let mut origin = POINT {
            x: win.left,
            y: win.top,
        };
        if let Ok(parent) = GetParent(hwnd) {
            if !ScreenToClient(parent, &mut origin).as_bool() {
                return false;
            }
        }
        let (w, h) = (client.right - client.left, client.bottom - client.top);
        if w <= 0 || h <= 0 {
            return false;
        }
        // the holes in the container's coordinates, kept to its rectangle
        let cut: Vec<[i32; 5]> = holes
            .iter()
            .filter_map(|o| {
                let l = ((o.x * scale).round() as i32 - origin.x).max(0);
                let t = ((o.y * scale).round() as i32 - origin.y).max(0);
                let r = (((o.x + o.w) * scale).round() as i32 - origin.x).min(w);
                let b = (((o.y + o.h) * scale).round() as i32 - origin.y).min(h);
                (r > l && b > t).then_some([l, t, r, b, (o.radius * scale * 2.0).round() as i32])
            })
            .collect();
        let key = (
            hwnd.0 as isize,
            [vec![[w, h, 0, 0, 0]], cut.clone()].concat(),
        );
        {
            let mut last = LAST.lock().unwrap_or_else(|e| e.into_inner());
            if last.as_ref() == Some(&key) {
                return true;
            }
            *last = Some(key);
        }
        if cut.is_empty() {
            // no region: the whole window again
            return SetWindowRgn(hwnd, None, true) != 0;
        }
        let region = CreateRectRgn(0, 0, w, h);
        for [l, t, r, b, round] in cut {
            let hole = if round > 1 {
                CreateRoundRectRgn(l, t, r + 1, b + 1, round, round)
            } else {
                CreateRectRgn(l, t, r, b)
            };
            let _ = CombineRgn(Some(region), Some(region), Some(hole), RGN_DIFF);
            let _ = DeleteObject(hole.into());
        }
        // the system owns the region from here on
        SetWindowRgn(hwnd, Some(region), true) != 0
    }
}

#[cfg(not(windows))]
pub fn apply(_: &wry::WebView, _: &[Hole], _: f32) -> bool {
    false
}

/// Holes work on this system (the panels may float over the 3D view).
pub const fn supported() -> bool {
    cfg!(windows)
}
