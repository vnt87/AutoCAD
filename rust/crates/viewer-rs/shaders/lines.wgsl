// Feature edge lines (the GLB LINES primitive). Same transform as the mesh pass so the
// lines sit exactly on the surface; a depth bias keeps them from z-fighting.

struct Global {
    view_proj: mat4x4<f32>,
    camera_pos: vec4<f32>,
    light_dir: vec4<f32>,
    clip_plane: vec4<f32>,
    params: vec4<f32>,
    bg: vec4<f32>,
};

struct PartU {
    offset: vec4<f32>,
    color: vec4<f32>,
    rot: vec4<f32>,
};

@group(0) @binding(0) var<uniform> g: Global;
@group(1) @binding(0) var<uniform> p: PartU;

struct VsIn {
    @builtin(vertex_index) vi: u32,
    // One instance is one segment: its two end points (the LINES buffer read with a stride of two vertices).
    @location(0) a: vec3<f32>,
    @location(1) b: vec3<f32>,
};

struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) world: vec3<f32>,
};

// Rotate `v` by the unit quaternion `q` (x, y, z, w): the animation pose of a part.
fn qrot(q: vec4<f32>, v: vec3<f32>) -> vec3<f32> {
    let t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
}

// Wide lines: wgpu draws lines one pixel wide only, so every segment is a screen-space quad `g.params.z` pixels wide
// (the page's edges are about that wide), a little longer at both ends so the corners of a polyline stay closed.
@vertex
fn vs(in: VsIn) -> VsOut {
    let wa = qrot(p.rot, in.a) + p.offset.xyz;
    let wb = qrot(p.rot, in.b) + p.offset.xyz;
    var ca = g.view_proj * vec4<f32>(wa, 1.0);
    var cb = g.view_proj * vec4<f32>(wb, 1.0);
    // The edges lie exactly on the surfaces. A pipeline depth bias is not applied to line primitives (WebGPU defines it for
    // triangles only), so the edge is pulled towards the eye here, in clip space and scaled by w.
    ca.z = ca.z - 2.0e-4 * ca.w;
    cb.z = cb.z - 2.0e-4 * cb.w;
    let half_px = vec2<f32>(g.bg.z, g.bg.w) * 0.5;
    let na = ca.xy / max(ca.w, 1.0e-5);
    let nb = cb.xy / max(cb.w, 1.0e-5);
    var d = (nb - na) * half_px;
    let len = length(d);
    if len < 1.0e-6 {
        d = vec2<f32>(1.0, 0.0);
    } else {
        d = d / len;
    }
    let n = vec2<f32>(-d.y, d.x);
    // vertex_index 0..5: the two triangles of the quad as (end, side)
    var ends = array<f32, 6>(0.0, 0.0, 1.0, 1.0, 0.0, 1.0);
    var sides = array<f32, 6>(-1.0, 1.0, -1.0, -1.0, 1.0, 1.0);
    let end = ends[in.vi];
    let side = sides[in.vi];
    let hw = g.params.z * 0.5;
    let c = select(ca, cb, end > 0.5);
    let nd = select(na, nb, end > 0.5);
    let along = d * (end * 2.0 - 1.0) * hw;
    let off = (n * side * hw + along) / half_px;
    var out: VsOut;
    out.pos = vec4<f32>((nd + off) * c.w, c.z, c.w);
    out.world = select(wa, wb, end > 0.5);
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