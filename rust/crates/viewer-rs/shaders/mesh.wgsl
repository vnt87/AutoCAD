// Shaded mesh pass (NATIVE-VIEWER.md: lambert shading, section clip).
// Colours arrive linear (GLB baseColorFactor); the target is Rgba8UnormSrgb, so the
// output stays linear here and the format converts to sRGB on write.

struct Global {
    view_proj: mat4x4<f32>,
    camera_pos: vec4<f32>,
    light_dir: vec4<f32>,
    clip_plane: vec4<f32>,
    params: vec4<f32>, // x: clip on, w: clip distance, y: clip sign, z: unused
};

struct PartU {
    offset: vec4<f32>,
    color: vec4<f32>,
    rot: vec4<f32>,
};

@group(0) @binding(0) var<uniform> g: Global;
@group(1) @binding(0) var<uniform> p: PartU;

struct VsIn {
    @location(0) position: vec3<f32>,
    @location(1) normal: vec3<f32>,
};

struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) normal: vec3<f32>,
    @location(1) world: vec3<f32>,
};

// Rotate `v` by the unit quaternion `q` (x, y, z, w): the animation pose of a part.
fn qrot(q: vec4<f32>, v: vec3<f32>) -> vec3<f32> {
    let t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
}

@vertex
fn vs(in: VsIn) -> VsOut {
    var out: VsOut;
    let world = vec4<f32>(qrot(p.rot, in.position) + p.offset.xyz, 1.0);
    out.pos = g.view_proj * world;
    out.normal = qrot(p.rot, in.normal);
    out.world = world.xyz;
    return out;
}

@fragment
fn fs(in: VsOut) -> @location(0) vec4<f32> {
    // Section clip: drop the fragments on the cut-away side of the plane.
    if g.params.x > 0.5 && (p.offset.w < 2.5 || p.offset.w > 3.5) {
        let d = dot(g.clip_plane.xyz, in.world) - g.clip_plane.w;
        if d * g.params.y < 0.0 {
            discard;
        }
    }
    let n = normalize(in.normal);
    let l = normalize(g.light_dir.xyz);
    // Hemisphere light 1.6 (sky white, ground 0x445566 linear) + sun 2.2, three.js physical units / PI.
    let hemi = mix(vec3<f32>(0.050, 0.078, 0.117), vec3<f32>(0.509), 0.5 + 0.5 * n.z);
    let ndl = max(dot(n, l), 0.0);
    let sun = vec3<f32>(0.700) * ndl;
    // offset.w: 0 plain, 1 selected (three.js emissive 0x5a2e00 added to the lit colour), 2 an unlit overlay (a face highlight),
    // 3 the unlit section cap (not clipped: it lies on the plane)
    // 4: a result mesh, the colour is baked (lit on the CPU) into the normal slot
    if p.offset.w > 3.5 {
        return vec4<f32>(in.normal, p.color.a);
    }
    if p.offset.w > 1.5 {
        return p.color;
    }
    let c = p.color.rgb * (hemi + sun) + vec3<f32>(0.102, 0.027, 0.0) * p.offset.w;
    return vec4<f32>(dither(c, in.pos.xy), p.color.a);
}

// A slowly changing dark surface (the curved wall of a blue part) falls into visible 8-bit steps. The target is sRGB, so one
// step is about 2.2 * v^(1 - 1/2.2) / 255 in linear light: noise of a triangular +-1 step breaks the bands up.
fn hash(p: vec2<f32>) -> f32 {
    let q = fract(p * vec2<f32>(0.1031, 0.1030));
    let r = q + dot(q, q.yx + 33.33);
    return fract((r.x + r.y) * r.x);
}

fn dither(c: vec3<f32>, xy: vec2<f32>) -> vec3<f32> {
    let n = hash(xy) + hash(xy + vec2<f32>(17.0, 31.0)) - 1.0;
    let v = max(c, vec3<f32>(0.002));
    return c + n * 2.2 * pow(v, vec3<f32>(1.0 - 1.0 / 2.2)) / 255.0;
}