// A step of the build plan in 3D (ROADMAP-2.0 Stage 3): only the parts that are there after the step, the new ones in color. Rust
// sends `{type: 'plan', show: [names] | null (all), now: [names], fit}` and `{type: 'plan'}` to end it (plan_panel.rs).
//
// It uses the states of an animation (hidden, highlighted), which are apart from what the person hid in the tree: that comes back
// as it was. Both cannot be shown at once, so an animation ends the step and says so.
import type { Viewer } from '../../../app/src/renderer/viewer';

export function installPlan(d: { viewer: Viewer; post(m: object): void; endOthers(): void }): {
  handle(m: { type: string } & Record<string, unknown>): boolean; loaded(): void; interrupted(): void; state(): object | null;
} {
  const { viewer } = d;
  let want: { show: Set<string> | null; now: Set<string> } | null = null;

  function apply(fit: boolean): void {
    if (!want) return;
    const { show, now } = want;
    const ids = (keep: (name: string) => boolean) => new Set(viewer.partList().filter((p) => keep(p.name)).map((p) => p.id));
    viewer.setAnimState({ hidden: ids((n) => !!show && !show.has(n)), ghost: new Set(), highlight: ids((n) => now.has(n)) });
    if (fit) viewer.setView('fit');
  }

  const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);

  return {
    handle(m) {
      if (m.type !== 'plan') return false;
      if (!('now' in m)) {
        if (want) { want = null; viewer.setAnimState(null); viewer.setView('fit'); }
        return true;
      }
      if (!want) d.endOthers();
      want = { show: Array.isArray(m.show) ? new Set(list(m.show)) : null, now: new Set(list(m.now)) };
      apply(!!m.fit);
      return true;
    },
    /** A new build: other parts, the same step. */
    loaded: () => apply(false),
    /** Something else takes over how the parts are shown. */
    interrupted() {
      if (!want) return;
      want = null;
      viewer.setAnimState(null);
      d.post({ type: 'ext', op: 'plan_end' });
    },
    state: () => want && { show: want.show ? want.show.size : null, now: [...want.now], visible: viewer.partList().filter((p) => !viewer.animViewState().hidden.includes(p.id)).map((p) => p.name) },
  };
}
