//! One background run at a time; a request that comes in during a run makes exactly one more run (for all requested
//! files, or for everything if one wanted everything). The scheduling shared by the animation and drawing builders
//! (`AnimBuilder`, `DrawingBuilder`), as a state machine without threads so it can be tested.

use std::collections::BTreeSet;

/// What to build: `None` is everything.
pub type Files = Option<Vec<String>>;

#[derive(Debug, Default)]
pub struct Coalescer {
    running: bool,
    /// `Some(None)`: everything is wanted. `Some(Some(set))`: these files.
    pending: Option<Option<BTreeSet<String>>>,
}

impl Coalescer {
    pub fn busy(&self) -> bool {
        self.running
    }

    /// A request. `Some(files)`: start this run now. `None`: a run is going; one more will follow.
    pub fn request(&mut self, file: Option<&str>) -> Option<Files> {
        if self.running {
            self.pending = Some(match (file, self.pending.take()) {
                (None, _) | (_, Some(None)) => None,
                (Some(f), Some(Some(mut set))) => {
                    set.insert(f.to_string());
                    Some(set)
                }
                (Some(f), None) => Some(BTreeSet::from([f.to_string()])),
            });
            return None;
        }
        self.running = true;
        Some(file.map(|f| vec![f.to_string()]))
    }

    /// The current run ended. Returns the files of the follow-up run, if one was requested meanwhile. `disposed`
    /// drops it.
    pub fn finished(&mut self, disposed: bool) -> Option<Files> {
        let next = self.pending.take();
        match next {
            Some(n) if !disposed => Some(n.map(|s| s.into_iter().collect())),
            _ => {
                self.running = false;
                None
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn one_run_then_one_follow_up_for_everything_asked() {
        let mut c = Coalescer::default();
        assert_eq!(c.request(Some("a.py")), Some(Some(vec!["a.py".into()])));
        assert!(c.busy());
        assert_eq!(c.request(Some("c.py")), None);
        assert_eq!(c.request(Some("b.py")), None);
        assert_eq!(c.request(Some("c.py")), None);
        assert_eq!(
            c.finished(false),
            Some(Some(vec!["b.py".into(), "c.py".into()]))
        );
        assert!(c.busy(), "the follow-up run is running");
        assert_eq!(c.finished(false), None);
        assert!(!c.busy());
    }

    #[test]
    fn one_request_for_all_wins() {
        let mut c = Coalescer::default();
        assert_eq!(c.request(None), Some(None));
        c.request(Some("a.py"));
        c.request(None);
        c.request(Some("b.py"));
        assert_eq!(c.finished(false), Some(None));
    }

    #[test]
    fn disposed_drops_the_follow_up() {
        let mut c = Coalescer::default();
        c.request(Some("a.py"));
        c.request(Some("b.py"));
        assert_eq!(c.finished(true), None);
        assert!(!c.busy());
    }
}
