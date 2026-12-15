//! Animation data (NATIVE-VIEWER.md Phase 3.5): the port of `animdata.ts`. An animation is a GLB written by `soma anim build`
//! (`.soma/anim/<id>.glb`): per moved part a node with position and rotation over time, plus the camera and its target as
//! nodes, and the titles, captions, labels, highlights and steps in `extras.soma_animation` of the file. The node names are
//! not the part names: each node carries `extras.soma = {part | camera | cameraTarget}`.

use glam::{Quat, Vec3};
use serde::Deserialize;
use serde_json::Value;
use std::collections::{HashMap, HashSet};

#[derive(Debug, Clone, Deserialize, Default)]
pub struct Span {
    pub start: f32,
    pub end: f32,
    #[serde(default)]
    pub text: String,
    #[serde(default)]
    pub subtitle: Option<String>,
    #[serde(default)]
    pub part: Option<String>,
    #[serde(default)]
    pub at: Vec<f32>,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct States {
    #[serde(default)]
    pub highlight: HashMap<String, Vec<Vec<f32>>>,
    #[serde(default)]
    pub hidden: HashMap<String, Vec<Vec<f32>>>,
    #[serde(default)]
    pub ghost: HashMap<String, Vec<Vec<f32>>>,
}

/// `extras.soma_animation` (the part the viewer needs; the file has more).
#[derive(Debug, Clone, Deserialize, Default)]
pub struct Meta {
    #[serde(default)]
    pub version: u32,
    #[serde(default)]
    pub id: String,
    #[serde(default)]
    pub name: String,
    #[serde(default)]
    pub duration: f32,
    #[serde(default)]
    pub captions: Vec<Span>,
    #[serde(default)]
    pub titles: Vec<Span>,
    #[serde(default)]
    pub labels: Vec<Span>,
    #[serde(default)]
    pub states: States,
    #[serde(default)]
    pub steps: Vec<Span>,
}

/// Samples of one property over time, linear between them (rotations spherical).
#[derive(Debug, Clone, Default)]
pub struct Track {
    pub times: Vec<f32>,
    /// 3 values per sample for a position, 4 for a rotation.
    pub values: Vec<f32>,
    pub stride: usize,
}

impl Track {
    fn at(&self, i: usize) -> &[f32] {
        &self.values[i * self.stride..(i + 1) * self.stride]
    }

    /// Where the sample index and the blend factor for time `t` are.
    fn locate(&self, t: f32) -> (usize, usize, f32) {
        let n = self.times.len();
        if n == 0 || t <= self.times[0] {
            return (0, 0, 0.0);
        }
        if t >= self.times[n - 1] {
            return (n - 1, n - 1, 0.0);
        }
        let hi = self.times.partition_point(|&x| x <= t);
        let lo = hi - 1;
        let span = (self.times[hi] - self.times[lo]).max(1e-9);
        (lo, hi, (t - self.times[lo]) / span)
    }

    pub fn vec3(&self, t: f32) -> Vec3 {
        if self.times.is_empty() {
            return Vec3::ZERO;
        }
        let (a, b, f) = self.locate(t);
        let (p, q) = (self.at(a), self.at(b));
        Vec3::new(p[0], p[1], p[2]).lerp(Vec3::new(q[0], q[1], q[2]), f)
    }

    pub fn quat(&self, t: f32) -> Quat {
        if self.times.is_empty() {
            return Quat::IDENTITY;
        }
        let (a, b, f) = self.locate(t);
        let (p, q) = (self.at(a), self.at(b));
        Quat::from_xyzw(p[0], p[1], p[2], p[3])
            .normalize()
            .slerp(Quat::from_xyzw(q[0], q[1], q[2], q[3]).normalize(), f)
            .normalize()
    }
}

#[derive(Debug, Clone, Default)]
pub struct AnimData {
    pub meta: Meta,
    /// Part name -> (position, rotation).
    pub tracks: HashMap<String, (Track, Track)>,
    pub cam_pos: Track,
    pub cam_target: Track,
}

/// The state at one time: poses by part name, the camera, the texts and the part states.
#[derive(Debug, Clone, Default)]
pub struct AnimFrame {
    pub t: f32,
    pub poses: HashMap<String, (Vec3, Quat)>,
    pub camera: (Vec3, Vec3),
    pub caption: Option<String>,
    pub title: Option<(String, Option<String>)>,
    /// Label text and its point in the model (moved with its part).
    pub labels: Vec<(String, Vec3)>,
    pub hidden: HashSet<String>,
    pub ghost: HashSet<String>,
    pub highlight: HashSet<String>,
}

impl AnimData {
    pub fn parse(glb: &[u8]) -> Result<Self, String> {
        let (doc, buffers, _) = gltf::import_slice(glb).map_err(|e| e.to_string())?;
        let extras: Option<Value> = doc
            .as_json()
            .extras
            .as_ref()
            .and_then(|e| serde_json::from_str(e.get()).ok());
        let meta: Meta = extras
            .as_ref()
            .and_then(|e| e.get("soma_animation"))
            .cloned()
            .and_then(|m| serde_json::from_value(m).ok())
            .filter(|m: &Meta| m.version == 1)
            .ok_or("Not an animation from soma (extras.soma_animation is missing)")?;
        // what each node is: a part, the camera or its target
        #[derive(Clone)]
        enum Kind {
            Part(String),
            Camera,
            Target,
        }
        let mut kinds: HashMap<usize, Kind> = HashMap::new();
        for node in doc.nodes() {
            let Some(raw) = node.extras() else { continue };
            let Ok(v) = serde_json::from_str::<Value>(raw.get()) else {
                continue;
            };
            let Some(s) = v.get("soma") else { continue };
            if s.get("camera").and_then(Value::as_bool) == Some(true) {
                kinds.insert(node.index(), Kind::Camera);
            } else if s.get("cameraTarget").and_then(Value::as_bool) == Some(true) {
                kinds.insert(node.index(), Kind::Target);
            } else if let Some(p) = s.get("part").and_then(Value::as_str) {
                kinds.insert(node.index(), Kind::Part(p.to_string()));
            }
        }
        let anim = doc
            .animations()
            .next()
            .ok_or("The file contains no motion")?;
        let mut data = AnimData {
            meta,
            ..Default::default()
        };
        let mut pending: HashMap<String, (Option<Track>, Option<Track>)> = HashMap::new();
        for ch in anim.channels() {
            let Some(kind) = kinds.get(&ch.target().node().index()) else {
                continue;
            };
            let reader = ch.reader(|b| Some(&buffers[b.index()]));
            let Some(times) = reader.read_inputs().map(|i| i.collect::<Vec<f32>>()) else {
                continue;
            };
            use gltf::animation::util::ReadOutputs;
            let track = match reader.read_outputs() {
                Some(ReadOutputs::Translations(it)) => Track {
                    times,
                    values: it.flatten().collect(),
                    stride: 3,
                },
                Some(ReadOutputs::Rotations(r)) => Track {
                    times,
                    values: r.into_f32().flatten().collect(),
                    stride: 4,
                },
                _ => continue,
            };
            let is_pos = track.stride == 3;
            match kind {
                Kind::Camera if is_pos => data.cam_pos = track,
                Kind::Target if is_pos => data.cam_target = track,
                Kind::Part(name) => {
                    let e = pending.entry(name.clone()).or_default();
                    if is_pos {
                        e.0 = Some(track);
                    } else {
                        e.1 = Some(track);
                    }
                }
                _ => {}
            }
        }
        for (name, (p, r)) in pending {
            if let (Some(p), Some(r)) = (p, r) {
                data.tracks.insert(name, (p, r));
            }
        }
        if data.cam_pos.times.is_empty() || data.cam_target.times.is_empty() {
            return Err("The animation has no camera".into());
        }
        Ok(data)
    }

    pub fn duration(&self) -> f32 {
        self.meta.duration
    }

    /// The state at `time` (clamped to the duration).
    pub fn frame(&self, time: f32) -> AnimFrame {
        let dur = self.meta.duration;
        let t = time.clamp(0.0, dur);
        let mut poses = HashMap::new();
        for (name, (p, r)) in &self.tracks {
            poses.insert(name.clone(), (p.vec3(t), r.quat(t)));
        }
        let in_span = |s: &Span| t >= s.start && (t < s.end || (t == s.end && s.end >= dur));
        let labels = self
            .meta
            .labels
            .iter()
            .filter(|l| in_span(l))
            .map(|l| {
                let at = Vec3::new(
                    l.at.first().copied().unwrap_or(0.0),
                    l.at.get(1).copied().unwrap_or(0.0),
                    l.at.get(2).copied().unwrap_or(0.0),
                );
                let at = match l.part.as_ref().and_then(|p| poses.get(p)) {
                    Some((pos, rot)) => *rot * at + *pos,
                    None => at,
                };
                (l.text.clone(), at)
            })
            .collect();
        let set = |rec: &HashMap<String, Vec<Vec<f32>>>| -> HashSet<String> {
            rec.iter()
                .filter(|(_, spans)| {
                    spans
                        .iter()
                        .any(|s| s.len() >= 2 && t >= s[0] && (t < s[1] || s[1] >= dur))
                })
                .map(|(n, _)| n.clone())
                .collect()
        };
        AnimFrame {
            t,
            camera: (self.cam_pos.vec3(t), self.cam_target.vec3(t)),
            caption: self
                .meta
                .captions
                .iter()
                .find(|s| in_span(s))
                .map(|s| s.text.clone()),
            title: self
                .meta
                .titles
                .iter()
                .find(|s| in_span(s))
                .map(|s| (s.text.clone(), s.subtitle.clone())),
            labels,
            hidden: set(&self.meta.states.hidden),
            ghost: set(&self.meta.states.ghost),
            highlight: set(&self.meta.states.highlight),
            poses,
        }
    }

    /// The steps for the panel: the subtitles a person can read, else the flow from the file (`stepsOf`).
    pub fn steps(&self) -> Vec<&Span> {
        let caps: Vec<&Span> = self
            .meta
            .captions
            .iter()
            .filter(|c| !c.text.is_empty())
            .collect();
        if !caps.is_empty() {
            return caps;
        }
        self.meta
            .steps
            .iter()
            .filter(|s| {
                !["Pause", "Title", "Caption", "Label"]
                    .iter()
                    .any(|p| s.text.starts_with(p))
            })
            .collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn track(times: &[f32], values: &[f32], stride: usize) -> Track {
        Track {
            times: times.to_vec(),
            values: values.to_vec(),
            stride,
        }
    }

    #[test]
    fn positions_are_linear_and_clamped_and_rotations_spherical() {
        let p = track(&[0.0, 2.0], &[0.0, 0.0, 0.0, 10.0, 0.0, 0.0], 3);
        assert_eq!(p.vec3(-1.0), Vec3::ZERO);
        assert!((p.vec3(1.0) - Vec3::new(5.0, 0.0, 0.0)).length() < 1e-5);
        assert!((p.vec3(5.0) - Vec3::new(10.0, 0.0, 0.0)).length() < 1e-5);
        // a quarter turn about Z, halfway is an eighth turn
        let h = std::f32::consts::FRAC_1_SQRT_2;
        let r = track(&[0.0, 1.0], &[0.0, 0.0, 0.0, 1.0, 0.0, 0.0, h, h], 4);
        let q = r.quat(0.5);
        let v = q * Vec3::X;
        assert!((v - Vec3::new(h, h, 0.0)).length() < 1e-4, "{v:?}");
    }

    #[test]
    fn a_frame_picks_the_text_and_states_of_its_time_and_moves_labels_with_their_part() {
        let mut data = AnimData::default();
        data.meta.duration = 4.0;
        data.meta.captions = vec![
            Span {
                start: 0.0,
                end: 2.0,
                text: "one".into(),
                ..Default::default()
            },
            Span {
                start: 2.0,
                end: 4.0,
                text: "two".into(),
                ..Default::default()
            },
        ];
        data.meta.labels = vec![Span {
            start: 0.0,
            end: 4.0,
            text: "lid".into(),
            part: Some("Lid".into()),
            at: vec![1.0, 0.0, 0.0],
            ..Default::default()
        }];
        data.meta
            .states
            .ghost
            .insert("Body".into(), vec![vec![1.0, 3.0]]);
        data.tracks.insert(
            "Lid".into(),
            (
                track(&[0.0, 4.0], &[0.0, 0.0, 0.0, 0.0, 0.0, 8.0], 3),
                track(&[0.0], &[0.0, 0.0, 0.0, 1.0], 4),
            ),
        );
        data.cam_pos = track(&[0.0], &[0.0, -10.0, 0.0], 3);
        data.cam_target = track(&[0.0], &[0.0, 0.0, 0.0], 3);
        let f = data.frame(1.0);
        assert_eq!(f.caption.as_deref(), Some("one"));
        assert!(f.ghost.contains("Body"));
        assert_eq!(
            f.labels[0].1,
            Vec3::new(1.0, 0.0, 2.0),
            "the label rides with the lid"
        );
        let f = data.frame(2.0);
        assert_eq!(
            f.caption.as_deref(),
            Some("two"),
            "a span ends where the next begins"
        );
        assert_eq!(data.frame(3.5).caption.as_deref(), Some("two"));
        assert!(data.frame(4.0).ghost.is_empty() || data.frame(4.0).ghost.contains("Body"));
        assert_eq!(data.frame(99.0).t, 4.0);
    }
}
