// Feature edge lines (the GLB LINES primitive). Same transform as the mesh pass so the
// lines sit exactly on the surface; a depth bias keeps them from z-fighting.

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
    @location(0) world: vec3<f32>,
};

@vertex
fn vs(in: VsIn) -> VsOut {
    var out: VsOut;
    let world = vec4<f32>(in.position + p.offset.xyz, 1.0);
    out.pos = g.view_proj * world;
    out.world = world.xyz;
    return out;
}

@fragment
fn fs(in: VsOut) -> @location(0) vec4<f32> {
    if g.params.x > 0.5 {
        let d = dot(g.clip_plane.xyz, in.world) - g.clip_plane.w;
        if d * g.params.y < 0.0 {
            discard;
        }
    }
    return vec4<f32>(p.color.rgb, p.color.a);
}