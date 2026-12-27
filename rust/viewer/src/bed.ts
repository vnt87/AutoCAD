// The print bed (ROADMAP-2.0 Stage 1): the plate `soma print` prepared, on a drawn bed of the chosen printer, with a mark at
// every spot the report names. The plate is a GLB of its own in bed coordinates (a corner of the bed is 0, 0), loaded in
// place of the model; the app keeps the model's builds away meanwhile (`Showing::Plate` in viewer_ext.rs).
//
// Rust sends `{type: 'bed', url, name, size: [x, y, z], spots: [{at: [x, y, z], severity, text}]}`. Any other load clears it.
import * as THREE from 'three';
import type { Viewer } from '../../../app/src/renderer/viewer';
import { el } from '../../../app/src/renderer/ui';

export interface BedMessage {
  url: string;
  name: string;
  size: [number, number, number];
  spots?: { at: [number, number, number]; severity: string; text: string }[];
}

const CSS = `
.bedspot { position:absolute; left:0; top:0; width:0; height:0; }
.bedspot i { position:absolute; left:-7px; top:-7px; width:14px; height:14px; box-sizing:border-box; border-radius:50%; border:2px solid #fff; background:#e0a030; box-shadow:0 1px 4px rgba(0,0,0,.5); pointer-events:auto; }
.bedspot:hover { z-index:5; }
.bedspot.error i { background:#e5534b; }
.bedspot span { position:absolute; left:12px; top:-11px; padding:2px 7px; border-radius:5px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); font-size:11.5px; line-height:18px; white-space:nowrap; box-shadow:0 1px 4px rgba(0,0,0,.4); pointer-events:none; }
.bedname { position:absolute; left:0; top:0; }
.bedname b { position:absolute; transform:translate(-50%,6px); font-weight:500; font-size:11.5px; color:var(--tx3,#8b919a); white-space:nowrap; }
`;

/** Lines every 10 mm, the ones at 50 mm stronger. Measured from the front left corner like the printers' own coordinates. */
function gridLines(x: number, y: number, step: number, skip?: number): THREE.BufferGeometry {
  const p: number[] = [];
  const add = (v: number) => !skip || v % skip !== 0;
  for (let v = 0; v <= x; v += step) if (add(v)) p.push(v, 0, 0, v, y, 0);
  for (let v = 0; v <= y; v += step) if (add(v)) p.push(0, v, 0, x, v, 0);
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
}

export function installBed(d: { viewer: Viewer; load(url: string): Promise<boolean>; endOthers(): void }): {
  show(m: BedMessage): Promise<void>; clear(): void; state(): object | null;
} {
  const { viewer } = d;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  let layer: THREE.Group | null = null;
  let shown: { name: string; size: number[]; spots: number } | null = null;
  let seq = 0;

  function clear(): void {
    seq++;
    if (!layer) return;
    viewer.removeLayer(layer);
    layer.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose();
    });
    layer = null;
    shown = null;
    viewer.setTags(null);
  }

  function build(size: [number, number, number]): THREE.Group {
    const [x, y, z] = size;
    const g = new THREE.Group();
    // a little below zero: the parts' undersides lie exactly at zero and would flicker
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(x, y), new THREE.MeshBasicMaterial({ color: 0x7d8794, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
    plate.position.set(x / 2, y / 2, -0.15);
    const line = (geo: THREE.BufferGeometry, opacity: number) => {
      const l = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x8d97a5, transparent: true, opacity, depthWrite: false }));
      l.position.z = -0.1;
      return l;
    };
    // the height the printer reaches, as a faint frame
    const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(x, y, z)), new THREE.LineBasicMaterial({ color: 0x8d97a5, transparent: true, opacity: 0.3, depthWrite: false }));
    box.position.set(x / 2, y / 2, z / 2);
    g.add(plate, line(gridLines(x, y, 10, 50), 0.22), line(gridLines(x, y, 50), 0.5), box);
    return g;
  }

  async function show(m: BedMessage): Promise<void> {
    clear();
    const mine = seq;
    d.endOthers(); // a cut or pulled apart plate would show parts where they are not printed
    if (!(await d.load(m.url)) || mine !== seq) return; // something else was asked for meanwhile
    const [x, y, z] = m.size;
    const parts = viewer.bounds();
    layer = build(m.size);
    viewer.addLayer(layer);
    viewer.extendBounds([0, 0, 0], [x, y, z]);
    const spots = m.spots ?? [];
    viewer.setTags([
      { el: el('div', { className: 'bedname' }, el('b', { textContent: `${m.name} · ${x} × ${y} mm` })), at: [x / 2, 0, 0] },
      ...spots.map((s) => {
        const tag = el('div', { className: `bedspot ${s.severity === 'error' ? 'error' : ''}` }, el('i', {}), el('span', { textContent: s.text }));
        return { el: tag, at: s.at };
      }),
    ]);
    shown = { name: m.name, size: m.size, spots: spots.length };
    const big = parts.isEmpty() ? null : parts.union(new THREE.Box3(new THREE.Vector3(), new THREE.Vector3(x, y, 0)));
    const center = big ? big.getCenter(new THREE.Vector3()) : new THREE.Vector3(x / 2, y / 2, 0);
    viewer.frame(new THREE.Vector3(0.35, -1, 0.75), center, big ? big.getSize(new THREE.Vector3()).length() / 2 : Math.hypot(x, y) / 2);
  }

  return { show, clear, state: () => shown };
}
