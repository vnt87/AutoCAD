// The background gradient (Phase 1): the webview paints a CSS radial gradient behind the
// transparent three.js canvas (`viewer.css` `#viewer`), the native viewer draws the same
// gradient as a full-screen triangle. Ellipse centred at 52% 44% (CSS, y down), stops at
// 0% / 60% / 100%, three.js shows none of it (clear colour is transparent).

struct Global {
    view_proj: mat4x4<f32>,
    camera_pos: vec4<f32>,
    light_dir: vec4<f32>,
    clip_plane: vec4<f32>,
    params: vec4<f32>,
    bg: vec4<f32>, // x: viewport aspect, y: 1 dark / 0 light
};

@group(0) @binding(0) var<uniform> g: Global;

struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) uv: vec2<f32>,
};

fn srgb(c: f32) -> f32 {
    // sRGB 0..1 to linear, the same curve the mesh pass relies on the target format for.
    if c <= 0.04045 {
        return c / 12.92;
    }
    return pow((c + 0.055) / 1.055, 2.4);
}

fn lin(hex: vec3<f32>) -> vec3<f32> {
    return vec3<f32>(srgb(hex.x), srgb(hex.y), srgb(hex.z));
}

@vertex
fn vs(@builtin(vertex_index) index: u32) -> VsOut {
    // Full-screen triangle: (-1,-1), (3,-1), (-1,3).
    var p = vec2<f32>(-1.0, -1.0);
    if index == 1u {
        p = vec2<f32>(3.0, -1.0);
    }
    if index == 2u {
        p = vec2<f32>(-1.0, 3.0);
    }
    var out: VsOut;
    out.pos = vec4<f32>(p, 0.0, 1.0);
    out.uv = p * 0.5 + 0.5;
    return out;
}

@fragment
fn fs(in: VsOut) -> @location(0) vec4<f32> {
    // CSS uv has y down; clip space has y up.
    let uv = vec2<f32>(in.uv.x, 1.0 - in.uv.y);
    let centre = vec2<f32>(0.52, 0.44);
    let aspect = max(g.bg.x, 0.001);
    let q = (uv - centre) * vec2<f32>(aspect, 1.0);
    // The farthest corner decides the gradient radius, like the CSS default (farthest-corner).
    let fx = max(centre.x, 1.0 - centre.x) * aspect;
    let fy = max(centre.y, 1.0 - centre.y);
    let radius = max(length(vec2<f32>(fx, fy)), 0.001);
    let t = clamp(length(q) / radius, 0.0, 1.0);
    let dark = g.bg.y > 0.5;
    let c0 = select(lin(vec3<f32>(1.0, 1.0, 1.0)), lin(vec3<f32>(0.153, 0.173, 0.204)), dark);
    let c1 = select(lin(vec3<f32>(0.933, 0.945, 0.965)), lin(vec3<f32>(0.106, 0.118, 0.137)), dark);
    let c2 = select(lin(vec3<f32>(0.894, 0.910, 0.937)), lin(vec3<f32>(0.086, 0.094, 0.110)), dark);
    let col = select(mix(c1, c2, (t - 0.6) / 0.4), mix(c0, c1, t / 0.6), t < 0.6);
    return vec4<f32>(col, 1.0);
}