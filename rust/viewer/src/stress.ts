// The stress test by clicking (ROADMAP-2.0 Stage 2) and the picture of "Does it stand?". The form is a panel of the app
// (rust/app/src/app/stress_panel.rs); this file picks faces, shows what is held and loaded, and draws the footprint.
//
// Rust sends:
//   {type: 'stress', op: 'pick', what: 'hold' | 'load' | null}    every click into the model is a face, until null or Escape
//   {type: 'stress', op: 'marks', hold: Mark[], load: Mark[]}     Mark = {part_id, face, point, dir?, text?}
//   {type: 'stress', op: 'stability', footprint: [x, y][], floor, com: [x, y, z], ok: boolean} or without footprint to clear
// Back go `ext` posts: `stress_pick` with the face, `stress_end` after Escape.
import * as THREE from 'three';
import { icon } from '../../../app/src/renderer/icons';
import { el } from '../../../app/src/renderer/ui';
import type { Viewer } from '../../../app/src/renderer/viewer';

// What is held and loaded is blue here as in the results (resultview.ts BC_COLOR): firm for held, light for loaded
const BC_COLOR = 0x5ea8ff;

interface Mark { part_id: string; face: number; point: number[]; dir?: number[]; text?: string }

const CSS = `
.stag { position:absolute; left:0; top:0; }
.stag b { position:absolute; left:8px; top:-26px; display:flex; align-items:center; gap:5px; padding:2px 8px; border-radius:6px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); font-weight:500; font-size:11.5px; line-height:18px; white-space:nowrap; box-shadow:0 1px 5px rgba(0,0,0,.4); }
.stag.left b { left:auto; right:8px; }
.stag b svg { color:#5ea8ff; }
`;

export function installStress(d: { viewer: Viewer; post(m: object): void; endOthers(): void }): {
  handle(m: { type: string } & Record<string, unknown>): boolean; clear(): void; loaded(): void; state(): object;
} {
  const { viewer, post } = d;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  let what: 'hold' | 'load' | null = null;
  let marks: { hold: Mark[]; load: Mark[] } = { hold: [], load: [] };
  let layer: THREE.Group | null = null;
  let standing = false;

  function arm(): void {
    viewer.pickPlane((h) => {
      if (!what) return;
      if (h) post({ type: 'ext', op: 'stress_pick', what, face: { part: h.name, part_id: h.partId, face: h.faceId, surface: h.surface, area: viewer.faceArea(h.partId, h.faceId), point: h.hit ?? h.point, normal: h.normal } });
      arm(); // the next click is another face: a shelf stands on four feet
    });
  }

  function pick(w: 'hold' | 'load' | null): void {
    if (w && !what) d.endOthers(); // the points must be those of the assembled model
    what = w;
    if (w) arm(); else viewer.pickPlane(null);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !what) return;
    e.stopImmediatePropagation();
    pick(null);
    post({ type: 'ext', op: 'stress_end' });
  }, true);

  function dropLayer(): void {
    if (!layer) return;
    viewer.removeLayer(layer);
    layer.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); });
    layer = null;
  }

  function drawMarks(): void {
    dropLayer();
    standing = false;
    viewer.setFaceMarks([
      ...marks.hold.map((m) => ({ partId: m.part_id, id: m.face, color: BC_COLOR, opacity: 0.6 })),
      ...marks.load.map((m) => ({ partId: m.part_id, id: m.face, color: BC_COLOR, opacity: 0.3 })),
    ]);
    const tag = (m: Mark, name: string) => ({ el: el('div', { className: 'stag' }, el('b', {}, icon(name, 13, 2), el('span', { textContent: m.text ?? '' }))), at: m.point });
    viewer.setTags([...marks.hold.map((m) => tag(m, 'lock')), ...marks.load.map((m) => tag(m, 'force'))]);
    if (marks.load.length) {
      layer = new THREE.Group();
      const len = viewer.modelRadius * 0.35;
      for (const m of marks.load) {
        const dir = new THREE.Vector3(...((m.dir ?? [0, 0, -1]) as [number, number, number])).normalize();
        const tip = new THREE.Vector3(...(m.point as [number, number, number]));
        // the arrow ends on the face when it presses and starts there when it pulls: it never hides inside the part
        const from = m.dir && (m as { out?: boolean }).out ? tip : tip.clone().addScaledVector(dir, -len);
        const a = new THREE.ArrowHelper(dir, from, len, BC_COLOR, len * 0.28, len * 0.13);
        a.traverse((o) => { o.renderOrder = 12; const mat = (o as THREE.Mesh).material as THREE.Material | undefined; if (mat) mat.depthTest = false; });
        layer.add(a);
      }
      viewer.addLayer(layer);
    }
  }

  function drawStability(m: { footprint?: number[][]; floor?: number; com?: number[]; ok?: boolean }): void {
    dropLayer();
    viewer.setTags(null);
    viewer.setFaceMarks([]);
    standing = !!m.footprint?.length;
    if (!m.footprint?.length || !m.com) return;
    const z = m.floor ?? 0, color = m.ok ? 0x4fbf78 : 0xe5534b, r = viewer.modelRadius;
    layer = new THREE.Group();
    const flat = { color, transparent: true, depthWrite: false, side: THREE.DoubleSide } as const;
    if (m.footprint.length > 2) {
      const shape = new THREE.Shape(m.footprint.map((p) => new THREE.Vector2(p[0], p[1])));
      const area = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ ...flat, opacity: 0.25 }));
      area.position.z = z - r * 0.002;
      layer.add(area);
    }
    const ring = [...m.footprint, m.footprint[0]].flatMap((p) => [p[0], p[1], z]);
    const line = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ring, 3)), new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true }));
    // from the center of mass straight down to the floor
    const [cx, cy, cz] = m.com;
    const plumb = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([cx, cy, cz, cx, cy, z], 3)), new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true }));
    const ball = (at: number[], size: number) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(size, 20, 12), new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true }));
      s.position.set(at[0], at[1], at[2]);
      return s;
    };
    const parts = [line, plumb, ball([cx, cy, cz], r * 0.025), ball([cx, cy, z], r * 0.015)];
    parts.forEach((o) => { o.renderOrder = 12; });
    layer.add(...parts);
    viewer.addLayer(layer);
  }

  /** Development self test: a real click at the place of the picture where a point of the model is. */
  function click(at: number[]): void {
    const p = viewer.screenPoint(at);
    const target = p && document.elementFromPoint(p[0], p[1]);
    if (!p || !target) return;
    for (const type of ['pointerdown', 'pointerup']) target.dispatchEvent(new PointerEvent(type, { clientX: p[0], clientY: p[1], button: 0, buttons: type === 'pointerdown' ? 1 : 0, bubbles: true, pointerId: 1 }));
  }

  function clear(): void {
    if (what) pick(null);
    marks = { hold: [], load: [] };
    if (layer || standing) { dropLayer(); standing = false; }
    viewer.setFaceMarks([]);
    viewer.setTags(null);
  }

  return {
    handle(m) {
      if (m.type !== 'stress') return false;
      if (m.op === 'pick') pick(m.what === 'hold' || m.what === 'load' ? m.what : null);
      else if (m.op === 'marks') { marks = { hold: (m.hold as Mark[]) ?? [], load: (m.load as Mark[]) ?? [] }; if (marks.hold.length || marks.load.length) drawMarks(); else { dropLayer(); viewer.setFaceMarks([]); viewer.setTags(null); } }
      else if (m.op === 'stability') drawStability(m as Parameters<typeof drawStability>[0]);
      else if (m.op === 'click') click(m.at as number[]);
      else if (m.op === 'clear') clear();
      return true;
    },
    clear,
    /** A new build: face numbers may mean other faces now. The app says what it still wants. */
    loaded() { if (what || marks.hold.length || marks.load.length || standing) clear(); },
    state: () => ({ what, hold: marks.hold.length, load: marks.load.length, standing }),
  };
}
