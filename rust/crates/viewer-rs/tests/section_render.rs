//! A cut model has to draw: the kept slab, and a cap of the part's colour over the cut (stencil). Skips quietly on a
//! machine without any GPU adapter. `SOMA_TEST_DUMP=<dir>` writes the frames as PNG for a look.

use viewer_rs::glam::Vec3;
use viewer_rs::{Scene, model::demo_model, section::SectionTool, section::ToolAxis};

fn dump(frame: &viewer_rs::Frame, name: &str) {
    if let Ok(dir) = std::env::var("SOMA_TEST_DUMP") {
        let mut rgba = frame.data.clone();
        for px in rgba.chunks_exact_mut(4) {
            px.swap(0, 2); // BGRA to RGBA
        }
        if let Some(img) = image::RgbaImage::from_raw(frame.width, frame.height, rgba) {
            let _ = img.save(std::path::Path::new(&dir).join(name));
        }
    }
}

/// How many pixels differ clearly from the corner pixel (the background there is the gradient's).
fn covered(frame: &viewer_rs::Frame) -> usize {
    let bg = [frame.data[0], frame.data[1], frame.data[2]];
    frame
        .data
        .chunks_exact(4)
        .filter(|p| {
            (p[0] as i32 - bg[0] as i32).abs()
                + (p[1] as i32 - bg[1] as i32).abs()
                + (p[2] as i32 - bg[2] as i32).abs()
                > 40
        })
        .count()
}

#[test]
fn a_z_section_still_draws_the_kept_slab_and_its_cap() {
    let Ok(mut scene) = Scene::from_model(demo_model()) else {
        return;
    };
    let (w, h) = (400u32, 300u32);
    scene.fit(w as f32, h as f32);
    let (whole, _) = scene.render(w, h).expect("whole");
    dump(&whole, "whole.png");
    let whole_px = covered(&whole);
    assert!(whole_px > 2000, "the model draws: {whole_px}");

    let mut tool = SectionTool::default();
    tool.set_active(true, &scene.model);
    tool.set_axis(ToolAxis::Z, &scene.model);
    // through the column: base (0..10), column (10..30), cap above it
    tool.set_shown(20.0);
    scene.section = tool.state();
    let (cut, _) = scene.render(w, h).expect("cut");
    dump(&cut, "cut-z.png");
    let cut_px = covered(&cut);
    assert!(cut_px > 1500, "the kept slab draws: {cut_px} of {whole_px}");
    assert!(cut_px < whole_px, "something was cut away");

    // looking straight down onto the cut: the cap shows the colour of the column in the middle
    scene.camera.set_view("top");
    scene.fit(w as f32, h as f32);
    let (top, _) = scene.render(w, h).expect("top");
    dump(&top, "cut-z-top.png");
    let mid = ((h / 2) * w + w / 2) as usize * 4;
    let px = &top.data[mid..mid + 3];
    // BGRA: the column's colour is 0x9aa6c8 (R 154, G 166, B 200), the cap is flat and unlit
    assert!(
        px[0] > 150 && px[2] > 100,
        "the cap in the middle is the column's blue-grey, not background: {px:?}"
    );
    let _ = Vec3::ZERO;
}

/// The same cut on a real project model (`SOMA_TEST_GLB=<model.glb>`): a thin lid with its Body part hidden.
#[test]
fn a_cut_through_a_real_model_draws_too() {
    let Ok(path) = std::env::var("SOMA_TEST_GLB") else {
        return;
    };
    let bytes = std::fs::read(path).expect("glb");
    let Ok(mut scene) = Scene::new(&bytes, None) else {
        return;
    };
    for p in scene
        .model
        .parts
        .iter_mut()
        .filter(|p| p.name.contains("Body"))
    {
        p.visible = false;
    }
    scene.model.update_bbox();
    let (w, h) = (400u32, 300u32);
    scene.fit(w as f32, h as f32);
    let mut tool = SectionTool::default();
    tool.set_active(true, &scene.model);
    tool.set_axis(ToolAxis::Z, &scene.model);
    eprintln!("range {:?} value {}", tool.range, tool.value);
    scene.section = tool.state();
    let (cut, _) = scene.render(w, h).expect("cut");
    dump(&cut, "real-z.png");
    assert!(
        covered(&cut) > 1000,
        "the lower slab draws: {}",
        covered(&cut)
    );
}
