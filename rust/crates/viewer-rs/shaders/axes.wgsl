// The axes (Phase 1, `viewer.ts` `buildAxes`): origin and X, Y, Z arrows, always on top
// (no depth test), not affected by the section, not pickable. The length rule and the
// colours come from the webview; the X/Y/Z labels are DOM text there and become GPUI
// overlay text in the app.

struct Global {
    view_proj: mat4x4<f32>,
    camera_pos: vec4<f32>,
    light_dir: vec4<f32>,
    clip_plane: vec4<f32>,
    params: vec4<f32>,
};

struct PartU {
    offset: vec4<f32>,
    color: vec4<f32>,
};

@group(0) @binding(0) var<uniform> g: Global;
@group(1) @binding(0) var<uniform> p: PartU;

struct VsIn {
    @location(0) position: vec3<f32>,
};

struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) color: vec4<f32>,
};

@vertex
fn vs(in: VsIn) -> VsOut {
    var out: VsOut;
    out.pos = g.view_proj * vec4<f32>(in.position, 1.0);
    out.color = p.color;
    return out;
}

@fragment
fn fs(in: VsOut) -> @location(0) vec4<f32> {
    return vec4<f32>(in.color.rgb, 1.0);
}