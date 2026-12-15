//! A real animation file written by `soma anim build` (set SOMA_TEST_ANIM to its path, otherwise the test is skipped).
use viewer_rs::anim::AnimData;

#[test]
fn a_built_animation_parses_and_moves_the_lid() {
    let Ok(path) = std::env::var("SOMA_TEST_ANIM") else {
        eprintln!("SOMA_TEST_ANIM not set, skipped");
        return;
    };
    let data = AnimData::parse(&std::fs::read(path).unwrap()).unwrap();
    assert!(data.duration() > 1.0);
    let start = data.frame(0.0);
    let end = data.frame(data.duration());
    let (p0, _) = start.poses["Lid"];
    let (p1, _) = end.poses["Lid"];
    assert!(p0.z.abs() < 1e-3, "{p0:?}");
    assert!((p1.z - 40.0).abs() < 1e-2, "{p1:?}");
    assert!((start.camera.0 - start.camera.1).length() > 1.0);
    assert!(data.frame(0.5).title.is_some(), "the title shows first");
}

/// A real FEM result written by `soma analyze fem` (SOMA_TEST_RESULT), the Lid fixed at one end and loaded at the other.
#[test]
fn a_fem_result_parses_with_stress_displacement_and_a_deformed_model() {
    use viewer_rs::results::{Field, ResultLayer};
    let Ok(path) = std::env::var("SOMA_TEST_RESULT") else {
        eprintln!("SOMA_TEST_RESULT not set, skipped");
        return;
    };
    let mut l = ResultLayer::parse(&std::fs::read(path).unwrap()).unwrap();
    assert!(l.is_fem() && l.can_disp() && l.can_stress());
    assert!(l.auto_scale >= 1.0);
    let flat = l.build_model(None);
    l.scale = l.auto_scale;
    let bent = l.build_model(Some(&flat));
    assert_eq!(flat.parts.len(), 1);
    // the load is at +X, the far end moves down: the deformed box reaches lower than the flat one
    assert!(
        bent.bbox.0.z < flat.bbox.0.z - 0.5,
        "{:?} vs {:?}",
        bent.bbox,
        flat.bbox
    );
    l.field = Field::Stress;
    assert!(l.view().range[1] > 0.0);
}
