//! The Phase 0 gate (`NATIVE-VIEWER.md` section 4): render a run of orbit frames headless and
//! report the frame-time split, the fps and the working-set growth.
//!
//! Usage: `cargo run -p viewer-rs --example bench -- [model.glb] [--boxes N] [--w PX] [--h PX]
//! [--frames N] [--warm N] [--out PNG]`. Without a GLB path a generated city of boxes stands in
//! for the model; `--boxes 8000` is the mid-size (100k tris), `--boxes 80000` the large one.

use glam::Vec3;
use std::time::Instant;
use viewer_rs::Scene;
use viewer_rs::model::{Model, Part, PartMesh};

/// One box part: 8 corners, 24 vertices, 12 triangles, 12 feature edges, like a meshed block.
fn box_part(id: usize, centre: Vec3, size: Vec3) -> Part {
    let h = size * 0.5;
    let corners = [
        centre + Vec3::new(-h.x, -h.y, -h.z),
        centre + Vec3::new(h.x, -h.y, -h.z),
        centre + Vec3::new(h.x, h.y, -h.z),
        centre + Vec3::new(-h.x, h.y, -h.z),
        centre + Vec3::new(-h.x, -h.y, h.z),
        centre + Vec3::new(h.x, -h.y, h.z),
        centre + Vec3::new(h.x, h.y, h.z),
        centre + Vec3::new(-h.x, h.y, h.z),
    ];
    let mut positions = Vec::with_capacity(24);
    let mut normals = Vec::with_capacity(24);
    let mut indices = Vec::with_capacity(36);
    let face_dirs = [
        (Vec3::Z, [0, 1, 2, 3]),
        (Vec3::NEG_Z, [4, 7, 6, 5]),
        (Vec3::Y, [3, 2, 6, 7]),
        (Vec3::NEG_Y, [0, 4, 5, 1]),
        (Vec3::X, [1, 5, 6, 2]),
        (Vec3::NEG_X, [0, 3, 7, 4]),
    ];
    for (normal, quad) in face_dirs {
        let base = positions.len() as u32;
        for &c in &quad {
            positions.push(corners[c].to_array());
            normals.push(normal.to_array());
        }
        indices.extend_from_slice(&[base, base + 1, base + 2, base, base + 2, base + 3]);
    }
    let edges = [
        (0, 1),
        (1, 2),
        (2, 3),
        (3, 0),
        (4, 5),
        (5, 6),
        (6, 7),
        (7, 4),
        (0, 4),
        (1, 5),
        (2, 6),
        (3, 7),
    ];
    let mut lines = Vec::with_capacity(48);
    for (a, b) in edges {
        lines.push(corners[a].to_array());
        lines.push(corners[b].to_array());
    }
    Part {
        id: format!("{id}:Box"),
        name: format!("Box {id}"),
        role: "body".into(),
        group: None,
        color: [0.35, 0.55, 0.85, 1.0],
        mesh: PartMesh {
            positions,
            normals,
            indices,
            lines,
        },
        faces: vec![],
        edges: vec![],
        vertices: vec![],
        bbox: (centre - h, centre + h),
        visible: true,
        ghosted: false,
        file: None,
        line: None,
        end_line: None,
    }
}

/// A city of `n` boxes on a jittered grid: 12 triangles per box, so `n * 12` triangles.
fn city(n: usize) -> Model {
    let side = (n as f32).sqrt().ceil() as usize;
    let spacing = 30.0f32;
    let mut parts = Vec::with_capacity(n);
    for i in 0..n {
        let gx = (i % side) as f32;
        let gz = (i / side) as f32;
        // Deterministic jitter so runs compare.
        let jx = ((i * 2654435761) % 1000) as f32 / 1000.0 * 10.0 - 5.0;
        let jz = ((i * 40503) % 1000) as f32 / 1000.0 * 10.0 - 5.0;
        let height = 8.0 + ((i * 7919) % 100) as f32 * 0.3;
        let centre = Vec3::new(gx * spacing + jx, gz * spacing + jz, height * 0.5);
        parts.push(box_part(i, centre, Vec3::new(18.0, 18.0, height)));
    }
    let mut model = Model {
        parts,
        bbox: (Vec3::ZERO, Vec3::ZERO),
    };
    model.update_bbox();
    model
}

/// A heightfield of `n * n` quads as ONE part: the GPU-bound case (a few parts, many triangles),
/// unlike the city which measures the per-part draw overhead. 2 * (n-1)^2 triangles.
fn heightfield(n: usize) -> Model {
    let step = 2.0f32;
    let mut positions = Vec::new();
    let mut normals = Vec::new();
    let mut indices = Vec::new();
    let height_at = |x: f32, z: f32| (x * 0.15).sin() * (z * 0.15).cos() * 6.0;
    for gz in 0..n {
        for gx in 0..n {
            let x = gx as f32 * step;
            let z = gz as f32 * step;
            let y = height_at(x, z);
            // The normal of the analytic surface z = sin(ax)cos(az)*A.
            let dx = 0.15 * (x * 0.15).cos() * (z * 0.15).cos() * 6.0;
            let dz = -(x * 0.15).sin() * (z * 0.15).sin() * 0.15 * 6.0;
            let normal = Vec3::new(-dx, 1.0, -dz).normalize();
            positions.push([x, y, z]);
            normals.push(normal.to_array());
        }
    }
    for gz in 0..n - 1 {
        for gx in 0..n - 1 {
            let a = (gz * n + gx) as u32;
            let b = a + 1;
            let c = a + n as u32;
            let d = c + 1;
            indices.extend_from_slice(&[a, c, b, b, c, d]);
        }
    }
    let size = n as f32 * step;
    let part = Part {
        id: "0:Field".into(),
        name: "Field".into(),
        role: "body".into(),
        group: None,
        color: [0.35, 0.55, 0.85, 1.0],
        mesh: PartMesh {
            positions,
            normals,
            indices,
            lines: vec![],
        },
        faces: vec![],
        edges: vec![],
        vertices: vec![],
        bbox: (Vec3::ZERO, Vec3::new(size, 6.0, size)),
        visible: true,
        ghosted: false,
        file: None,
        line: None,
        end_line: None,
    };
    let mut model = Model {
        parts: vec![part],
        bbox: (Vec3::ZERO, Vec3::ZERO),
    };
    model.update_bbox();
    model
}

/// The working set of this process in MB (0 where unknown).
#[cfg(windows)]
fn rss_mb() -> f64 {
    use windows::Win32::System::ProcessStatus::{GetProcessMemoryInfo, PROCESS_MEMORY_COUNTERS};
    let mut counters = PROCESS_MEMORY_COUNTERS::default();
    counters.cb = std::mem::size_of::<PROCESS_MEMORY_COUNTERS>() as u32;
    // SAFETY: the pseudo current-process handle and a counters struct we own.
    unsafe {
        let _ = GetProcessMemoryInfo(
            windows::Win32::System::Threading::GetCurrentProcess(),
            &mut counters,
            counters.cb,
        );
    }
    counters.WorkingSetSize as f64 / (1024.0 * 1024.0)
}

#[cfg(not(windows))]
fn rss_mb() -> f64 {
    0.0
}

fn arg(args: &[String], flag: &str) -> Option<String> {
    let i = args.iter().position(|a| a == flag)?;
    args.get(i + 1).cloned()
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let glb_path = args.iter().find(|a| a.ends_with(".glb")).cloned();
    let boxes: usize = arg(&args, "--boxes")
        .and_then(|s| s.parse().ok())
        .unwrap_or(8_000);
    let grid: usize = arg(&args, "--grid")
        .and_then(|s| s.parse().ok())
        .unwrap_or(0);
    let width: u32 = arg(&args, "--w")
        .and_then(|s| s.parse().ok())
        .unwrap_or(1600);
    let height: u32 = arg(&args, "--h")
        .and_then(|s| s.parse().ok())
        .unwrap_or(900);
    let frames: u64 = arg(&args, "--frames")
        .and_then(|s| s.parse().ok())
        .unwrap_or(120);
    let warm: u64 = arg(&args, "--warm")
        .and_then(|s| s.parse().ok())
        .unwrap_or(10);
    let out = arg(&args, "--out").unwrap_or_else(|| "bench-frame.png".into());

    let mut scene = if let Some(path) = glb_path {
        let bytes = std::fs::read(&path).expect("read glb");
        Scene::new(&bytes, None).expect("load glb")
    } else if grid > 0 {
        Scene::from_model(heightfield(grid)).expect("scene")
    } else {
        Scene::from_model(city(boxes)).expect("scene")
    };
    let (tris, segs) = scene.model.counts();
    println!(
        "model: {} parts, {} tris, {} segs",
        scene.model.parts.len(),
        tris,
        segs
    );
    println!("viewport: {width}x{height}, warm {warm}, frames {frames}");
    println!("adapter: {}", scene.gpu.adapter_name);

    // The gate measures back to back rendering, so the readback is pipelined here (the app shows the frame just drawn).
    scene.gpu.pipelined = true;
    scene.fit(width as f32, height as f32);

    let rss0 = rss_mb();
    let mut last_frame = None;
    for i in 0..warm {
        scene.camera.yaw += 0.02;
        let (frame, t) = scene.render(width, height).expect("warm frame");
        last_frame = Some(frame);
        if i == warm - 1 {
            println!(
                "warm:   render {:.2} ms, readback {:.2} ms, total {:.2} ms",
                t.render_ms, t.readback_ms, t.total_ms
            );
        }
    }

    let mut render_ms = 0f64;
    let mut readback_ms = 0f64;
    let mut total_ms = 0f64;
    let t0 = Instant::now();
    for _ in 0..frames {
        scene.camera.yaw += 0.01;
        let (_, t) = scene.render(width, height).expect("frame");
        render_ms += t.render_ms;
        readback_ms += t.readback_ms;
        total_ms += t.total_ms;
    }
    let wall = t0.elapsed().as_secs_f64();
    let rss1 = rss_mb();
    println!(
        "avg over {frames}: render {:.2} ms, readback {:.2} ms, total {:.2} ms",
        render_ms / frames as f64,
        readback_ms / frames as f64,
        total_ms / frames as f64
    );
    println!("fps: {:.1} (wall {:.2} s)", frames as f64 / wall, wall);
    println!(
        "rss: {:.1} MB -> {:.1} MB (delta {:+.1} MB)",
        rss0,
        rss1,
        rss1 - rss0
    );

    if let Some(frame) = last_frame {
        // BGRA to RGBA for the image crate, then PNG.
        let mut rgba = frame.data.clone();
        for px in rgba.chunks_exact_mut(4) {
            px.swap(0, 2);
        }
        let img = image::RgbaImage::from_raw(frame.width, frame.height, rgba).expect("image size");
        img.save(&out).expect("write png");
        println!("wrote {out}");
    }
}
