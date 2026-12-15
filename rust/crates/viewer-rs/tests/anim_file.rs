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
