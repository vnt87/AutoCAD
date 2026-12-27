// Edit by hand (ROADMAP-2.0 Stage 7): click a flat face, draw on it, type the sizes, cut it in or add it on. The app hands the drawing to
// `soma edits add` (python/soma/edits.py), which checks it on the real shape and keeps it in edits.json; the build applies it.
//
// Rust sends:
//   {type: 'sketch', op: 'start' | 'stop'}
//   {type: 'sketch', op: 'edits', items: Edit[]}          the edits of the model and what became of them in the last build
//   {type: 'sketch', op: 'done', error: string | null}    the answer to `edit_add`
//   {type: 'sketch', op: 'draw', ...}                     self test: picks a face and draws with real pointer events
// Back go `ext` posts: `edit_add {draft}`, `edit_off {id, off}`, `edit_remove {id}`.
import * as THREE from 'three';
import { icon } from '../../../app/src/renderer/icons';
import { $, el, toast } from '../../../app/src/renderer/ui';
import type { Viewer } from '../../../app/src/renderer/viewer';

type P = [number, number];
type Shape =
  | { kind: 'rect'; at: P; size: P }
  | { kind: 'circle'; at: P; d: number }
  | { kind: 'path'; start: P; to: { at: P; via?: P }[] };
interface Edit { id: number; part: string; what?: string; depth?: number | null; ok: boolean; off: boolean; message: string | null }
interface Face { id: string; part: string; face: number; origin: THREE.Vector3; x: THREE.Vector3; y: THREE.Vector3; n: THREE.Vector3; radius: number; deep: number }
type Tool = 'rect' | 'circle' | 'line' | 'arc';

const VIOLET = 0xa78bfa, ORANGE = 0xff9d45;

const CSS = `
.skbar { left:50%; bottom:14px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); max-height:calc(100% - 90px); overflow-y:auto; box-sizing:border-box; padding:8px; z-index:4; font-size:12px; }
.skbar .row { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:6px; }
.skbar .row + .row { margin-top:7px; }
.skbar button { height:28px; min-width:28px; padding:0 9px; display:inline-flex; align-items:center; justify-content:center; gap:5px; border:1px solid var(--line2); border-radius:6px; background:var(--s2); color:var(--tx); font:inherit; cursor:pointer; }
.skbar button:hover { background:var(--s3); }
.skbar button:disabled { opacity:.45; cursor:default; }
.skbar button.ic { padding:0; border-color:transparent; background:none; color:var(--tx2); }
.skbar button.on { border-color:var(--acc-line); background:var(--acc-tint); color:var(--acc-tx); }
.skbar button.go { border-color:var(--acc); background:var(--acc); color:#1b1206; font-weight:600; }
.skbar .sep { width:1px; height:18px; background:var(--line2); }
.skbar label { display:inline-flex; align-items:center; gap:5px; color:var(--tx2); }
.skbar input { width:58px; height:28px; box-sizing:border-box; padding:0 7px; border:1px solid var(--line2); border-radius:6px; background:var(--bg); color:var(--tx); font:inherit; font-variant-numeric:tabular-nums; }
.skbar input.bad { border-color:var(--err); }
.skbar .note { text-align:center; color:var(--tx3); font-size:11.5px; padding:6px 6px 0; }
.skbar .err { text-align:center; color:var(--err); padding:6px 6px 0; max-width:520px; margin:0 auto; }
.skbar .edits { margin-top:7px; border-top:1px solid var(--line2); padding-top:5px; max-height:190px; overflow-y:auto; }
.skbar .edits .e { display:flex; align-items:center; gap:7px; min-height:28px; }
.skbar .edits .e.off { opacity:.55; }
.skbar .edits .nr { color:var(--tx3); min-width:16px; text-align:right; }
.skbar .edits .pt { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:180px; }
.skbar .edits .dp { color:var(--tx2); white-space:nowrap; }
.skbar .edits .grow { flex:1; min-width:10px; }
.skbar .edits .why { color:var(--warn); font-size:11.5px; padding:0 0 4px 23px; max-width:440px; }
#viewer.sketching .cards { bottom:calc(var(--skbar-height, 90px) + 26px); }
`;

export function installSketch(d: { viewer: Viewer; post(m: object): void; endOthers(): void; busy(): boolean; reselect(none?: boolean): void }): {
  handle(m: { type: string } & Record<string, unknown>): boolean; loaded(): void; interrupted(): void; active(): boolean; state(): object | null;
} {
  const { viewer, post } = d;
  const root = $('viewer'), canvas = viewer.canvas, button = document.getElementById('btn-sketch');
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));

  let mode: 'off' | 'face' | 'draw' = 'off';
  let edits: Edit[] = [];
  let face: Face | null = null;
  let shapes: Shape[] = [], selected = -1;
  let tool: Tool | null = null;
  let path: { start: P; to: { at: P; via?: P }[]; end: P | null } | null = null; // `end`: where the arc goes that still needs a point on it
  let hover: P | null = null;
  let what: 'cut' | 'add' = 'cut', depth = 5, through = false;
  let waiting = false, error = '';
  let before: { position: THREE.Vector3; target: THREE.Vector3 } | null = null; // the view the person had
  let bar: HTMLElement | null = null;
  let layer: THREE.Group | null = null;
  let drag: { id: number; from: P; at: [number, number]; shape: Shape | null; index: number; fresh: boolean; moved: boolean } | null = null;
  const watch = new ResizeObserver(() => { if (bar) root.style.setProperty('--skbar-height', `${bar.offsetHeight}px`); });

  // ---- on the face --------------------------------------------------------------------------------------------------

  const world = ([u, v]: P, up = 0) => face!.origin.clone().addScaledVector(face!.x, u).addScaledVector(face!.y, v).addScaledVector(face!.n, up);

  function onFace(clientX: number, clientY: number): P | null {
    if (!face) return null;
    const ray = viewer.rayAt(clientX, clientY), at = ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(face.n, face.origin), new THREE.Vector3());
    if (!at || Math.abs(ray.direction.dot(face.n)) < 0.05) return null; // from the side nobody can say where on the face it is
    at.sub(face.origin);
    return [at.dot(face.x), at.dot(face.y)];
  }

  /** Millimetres per pixel in the middle of the face. */
  function perPixel(): number {
    if (!face) return 1;
    const a = viewer.screenPoint(world([0, 0]).toArray()), b = viewer.screenPoint(world([face.radius, 0]).toArray());
    const px = a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0;
    return px > 1 ? face.radius / px : face.radius / 200;
  }
  /** Drawn sizes are round numbers, the rounder the further away. Exact ones are typed. */
  function step(): number {
    const want = perPixel() * 5;
    return [0.1, 0.5, 1, 2, 5, 10, 50, 100].find((s) => s >= want) ?? 100;
  }
  const round = (v: number, s = step()) => Number((Math.round(v / s) * s).toFixed(4)) || 0; // no -0
  const snap = (p: P): P => [round(p[0]), round(p[1])];

  function arc(a: P, via: P, b: P): P[] {
    const [ax, ay] = a, [bx, by] = via, [cx, cy] = b, den = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(den) < 1e-9) return [b];
    const a2 = ax * ax + ay * ay, b2 = bx * bx + by * by, c2 = cx * cx + cy * cy;
    const mx = (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / den, my = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / den;
    const r = Math.hypot(ax - mx, ay - my), turn = (t: number) => ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const t0 = Math.atan2(ay - my, ax - mx), tv = turn(Math.atan2(by - my, bx - mx) - t0), t1 = turn(Math.atan2(cy - my, cx - mx) - t0);
    const sweep = tv < t1 ? t1 : t1 - 2 * Math.PI, n = Math.max(4, Math.ceil(Math.abs(sweep) / 0.12)), out: P[] = [];
    for (let i = 1; i <= n; i++) out.push(i === n ? b : [mx + r * Math.cos(t0 + (sweep * i) / n), my + r * Math.sin(t0 + (sweep * i) / n)]);
    return out;
  }
  function pathPoints(start: P, to: { at: P; via?: P }[]): P[] {
    const out: P[] = [start];
    for (const t of to) out.push(...(t.via ? arc(out[out.length - 1], t.via, t.at) : [t.at]));
    return out;
  }
  function points(s: Shape): P[] {
    if (s.kind === 'rect') { const [x, y] = s.at, w = s.size[0] / 2, h = s.size[1] / 2; return [[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]]; }
    if (s.kind === 'circle') return Array.from({ length: 72 }, (_, i): P => [s.at[0] + (s.d / 2) * Math.cos((i / 36) * Math.PI), s.at[1] + (s.d / 2) * Math.sin((i / 36) * Math.PI)]);
    const p = pathPoints(s.start, s.to), last = p[p.length - 1];
    return Math.hypot(last[0] - s.start[0], last[1] - s.start[1]) < 1e-6 ? p.slice(0, -1) : p;
  }
  function inside(p: P, poly: P[]): boolean {
    let on = false;
    for (let i = 0, k = poly.length - 1; i < poly.length; k = i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[k];
      if (y1 > p[1] !== y2 > p[1] && p[0] < ((x2 - x1) * (p[1] - y1)) / (y2 - y1) + x1) on = !on;
    }
    return on;
  }
  function moved(s: Shape, dx: number, dy: number): Shape {
    const m = (p: P): P => [Number((p[0] + dx).toFixed(4)), Number((p[1] + dy).toFixed(4))];
    return s.kind === 'path' ? { ...s, start: m(s.start), to: s.to.map((t) => ({ at: m(t.at), ...(t.via ? { via: m(t.via) } : {}) })) } : { ...s, at: m(s.at) };
  }

  // ---- what is seen -------------------------------------------------------------------------------------------------

  function clearLayer(): void {
    if (!layer) return;
    viewer.removeLayer(layer);
    layer.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); });
    layer = null;
  }

  function line(pts: P[], color: number, closed: boolean): THREE.Object3D {
    const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)));
    const m = new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true });
    const l = closed ? new THREE.LineLoop(g, m) : new THREE.Line(g, m);
    l.renderOrder = 14;
    return l;
  }

  /** The drawing on the face, and in violet the body it would cut away or add. */
  function draw(): void {
    clearLayer();
    if (mode !== 'draw' || !face) { viewer.redraw(); return; }
    layer = new THREE.Group();
    layer.matrixAutoUpdate = false;
    layer.matrix.makeBasis(face.x, face.y, face.n).setPosition(face.origin);
    const cross = perPixel() * 9;
    layer.add(line([[-cross, 0], [cross, 0]], ORANGE, false), line([[0, -cross], [0, cross]], ORANGE, false)); // the middle: x = 0, y = 0
    const far = what === 'cut' && through ? face.deep : depth;
    shapes.forEach((s, i) => {
      const pts = points(s);
      if (pts.length > 2 && far > 0) {
        const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: far, bevelEnabled: false });
        if (what === 'cut') g.translate(0, 0, -far);
        // a cut is inside the part: it has to shine through
        const body = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.32, depthTest: what === 'add', depthWrite: false, side: THREE.DoubleSide }));
        body.renderOrder = 12;
        layer!.add(body);
      }
      layer!.add(line(pts, i === selected ? ORANGE : 0xffffff, true));
    });
    if (path) {
      const pts = pathPoints(path.start, path.to);
      if (hover) pts.push(...(path.end ? arc(pts[pts.length - 1], hover, path.end) : [hover]));
      layer.add(line(pts, ORANGE, false));
      const r = perPixel() * 5, [x, y] = path.start;
      layer.add(line([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], ORANGE, true)); // click here to close
    }
    layer.updateMatrixWorld(true);
    viewer.addLayer(layer);
  }

  // ---- the bar ------------------------------------------------------------------------------------------------------

  const btn = (name: string, title: string, kids: (HTMLElement | SVGElement | string)[], cls: string, run: () => void) => {
    const b = el('button', { type: 'button', title, className: cls }, ...(kids as HTMLElement[]));
    b.dataset.sk = name;
    b.addEventListener('click', run);
    return b;
  };
  const text = (t: string) => el('span', { textContent: t });
  const number = (t: string): number | null => { const v = Number(t.trim().replace(',', '.')); return t.trim() && Number.isFinite(v) && Math.abs(v) <= 1e5 ? v : null; };

  function field(name: string, label: string, value: number, positive: boolean, set: (v: number) => void): HTMLElement {
    const i = el('input', { type: 'text', inputMode: 'decimal', value: String(Number(value.toFixed(4))) });
    i.dataset.sk = name;
    i.addEventListener('input', () => {
      const v = number(i.value), ok = v !== null && (!positive || v >= 0.01);
      i.classList.toggle('bad', !ok);
      if (ok) { set(v!); error = ''; draw(); }
    });
    i.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') i.blur(); else if (e.key === 'Enter' && !e.isComposing) { i.blur(); apply(); } });
    return el('label', {}, text(label), i);
  }

  function showBar(): void {
    bar?.remove();
    bar = null;
    root.classList.toggle('sketching', mode !== 'off');
    button?.setAttribute('aria-pressed', String(mode !== 'off'));
    if (mode === 'off') { watch.disconnect(); return; }
    bar = el('div', { className: 'float skbar' });
    const x = btn('close', 'Close', [icon('x', 15)], 'ic', () => close());
    if (mode === 'face') {
      bar.append(el('div', { className: 'row' }, text('Click the flat face you want to draw on.'), x));
      if (edits.length) bar.append(list());
    } else {
      const t = (id: Tool, label: string, title: string) => btn(id, title, [text(label)], tool === id ? 'on' : '', () => setTool(tool === id ? null : id));
      bar.append(el('div', { className: 'row' },
        t('rect', 'Rectangle', 'Draw a rectangle: press and pull'), t('circle', 'Circle', 'Draw a circle: press in its middle and pull'),
        t('line', 'Line', 'Draw an outline point by point, click its first point to close it'), t('arc', 'Arc', 'The next section of the outline is an arc: click its end, then a point on it'),
        el('span', { className: 'sep' }), btn('delete', 'Delete the selected shape', [icon('trash', 15)], 'ic', drop), x));
      const s = shapes[selected];
      if (s && s.kind !== 'path') {
        const at = (i: 0 | 1) => (v: number) => { s.at = i ? [s.at[0], v] : [v, s.at[1]]; };
        bar.append(el('div', { className: 'row' },
          ...(s.kind === 'rect' ? [field('w', 'Width', s.size[0], true, (v) => { s.size = [v, s.size[1]]; }), field('h', 'Height', s.size[1], true, (v) => { s.size = [s.size[0], v]; })]
            : [field('d', 'Diameter', s.d, true, (v) => { s.d = v; })]),
          field('x', 'X', s.at[0], false, at(0)), field('y', 'Y', s.at[1], false, at(1))));
      }
      const go = btn('apply', 'Change the model', [text(waiting ? 'Working ...' : 'Apply')], 'go', apply);
      go.disabled = waiting || !shapes.length || !!path;
      const deep = field('depth', what === 'cut' ? 'Depth' : 'Height', depth, true, (v) => { depth = v; });
      deep.querySelector('input')!.disabled = what === 'cut' && through;
      bar.append(el('div', { className: 'row' },
        btn('cut', 'Cut the shape into the part', [text('Cut in')], what === 'cut' ? 'on' : '', () => { what = 'cut'; refresh(); }),
        btn('add', 'Add the shape to the part', [text('Add on')], what === 'add' ? 'on' : '', () => { what = 'add'; refresh(); }),
        el('span', { className: 'sep' }), deep,
        ...(what === 'cut' ? [btn('through', 'Cut through the whole part', [text('Through')], through ? 'on' : '', () => { through = !through; refresh(); })] : []),
        el('span', { className: 'sep' }), go));
      if (error) bar.append(el('div', { className: 'err', textContent: error }));
      bar.append(el('div', { className: 'note', textContent: hint() }));
    }
    root.append(bar);
    watch.disconnect();
    watch.observe(bar);
  }
  const refresh = () => { error = ''; showBar(); draw(); };

  function hint(): string {
    if (path?.end) return 'Click a point on the arc.';
    if (path) return 'Click the next point. Click the first point to close the outline, Escape takes it back.';
    if (tool === 'line' || tool === 'arc') return 'Click where the outline begins.';
    if (tool) return 'Press and pull to draw. The orange cross is the middle of the face.';
    if (selected >= 0) return 'Pull the shape to move it, or type its sizes in mm. X and Y count from the middle of the face.';
    return shapes.length ? 'Click a shape to change it.' : 'Choose a shape and draw it on the face.';
  }

  const sentence = (t: string) => { const s = t.trim(); return s ? s[0].toUpperCase() + s.slice(1) + (/[.!?]$/.test(s) ? '' : '.') : s; };

  function list(): HTMLElement {
    const box = el('div', { className: 'edits' });
    for (const e of edits) {
      const row = el('div', { className: e.off ? 'e off' : 'e' }, el('span', { className: 'nr', textContent: String(e.id) }), el('span', { className: 'pt', translate: false, textContent: e.part, title: e.part }));
      row.append(el('span', { className: 'dp', textContent: e.what === 'add' ? 'added on' : 'cut in' }));
      row.append(el('span', { className: 'dp', textContent: e.depth == null ? (e.what ? 'through' : '') : `${Number(e.depth.toFixed(3))} mm` }), el('span', { className: 'grow' }));
      row.append(btn(`off${e.id}`, e.off ? 'Switch this edit on again' : 'Switch this edit off', [icon(e.off ? 'eyeoff' : 'eye', 15)], 'ic', () => post({ type: 'ext', op: 'edit_off', id: e.id, off: !e.off })));
      row.append(btn(`remove${e.id}`, 'Delete this edit', [icon('trash', 15)], 'ic', () => post({ type: 'ext', op: 'edit_remove', id: e.id })));
      box.append(row);
      if (e.message && !e.off) box.append(el('div', { className: 'why' }, text('Left out:'), ' ', text(sentence(e.message))));
    }
    return box;
  }

  // ---- drawing ------------------------------------------------------------------------------------------------------

  function setTool(t: Tool | null): void {
    // from line to arc and back goes on with the same outline
    if (path && !(t === 'line' || t === 'arc')) path = null;
    if (path) path.end = null;
    tool = t;
    if (t) selected = -1;
    canvas.style.cursor = t ? 'crosshair' : '';
    refresh();
  }

  function drop(): void {
    if (path) path = null;
    else if (selected >= 0) shapes.splice(selected, 1);
    selected = -1;
    refresh();
  }

  const near = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]) < perPixel() * 11;

  function finish(): void {
    if (!path || path.end || !(path.to.length > 1 || path.to[0]?.via)) return;
    shapes.push({ kind: 'path', start: path.start, to: path.to });
    path = null;
    selected = shapes.length - 1;
    setToolQuietly();
  }
  function setToolQuietly(): void { tool = null; canvas.style.cursor = ''; refresh(); }

  function addPoint(raw: P): void {
    const p = snap(raw);
    if (!path) { path = { start: p, to: [], end: null }; refresh(); return; }
    const last = path.to.length ? path.to[path.to.length - 1].at : path.start;
    const closing = near(raw, path.start) && path.to.length > 0;
    if (path.end) {
      const end = path.end;
      if (near(p, end) || near(p, last)) return;
      path.to.push({ at: end, via: p });
      path.end = null;
      if (end[0] === path.start[0] && end[1] === path.start[1]) { finish(); return; }
    } else if (tool === 'arc') {
      if (!closing && p[0] === last[0] && p[1] === last[1]) return;
      path.end = closing ? path.start : p;
    } else {
      if (closing) { finish(); return; }
      if (p[0] === last[0] && p[1] === last[1]) return;
      path.to.push({ at: p });
    }
    refresh();
  }

  function press(e: PointerEvent): boolean {
    if (mode !== 'draw' || waiting) return false;
    const at = onFace(e.clientX, e.clientY);
    if (!at) return false;
    if (tool === 'line' || tool === 'arc') { addPoint(at); return true; }
    let index = -1, fresh = false;
    if (tool) {
      const p = snap(at);
      shapes.push(tool === 'rect' ? { kind: 'rect', at: p, size: [0, 0] } : { kind: 'circle', at: p, d: 0 });
      index = shapes.length - 1;
      fresh = true;
    } else {
      for (let i = shapes.length - 1; i >= 0 && index < 0; i--) if (inside(at, points(shapes[i]))) index = i;
      if (index < 0) { if (selected >= 0) { selected = -1; refresh(); } return false; } // beside the shapes the view turns
    }
    selected = index;
    drag = { id: e.pointerId, from: at, at: [e.clientX, e.clientY], shape: structuredClone(shapes[index]), index, fresh, moved: false };
    window.addEventListener('pointermove', pull, true);
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
    refresh();
    return true;
  }

  function pull(e: PointerEvent): void {
    if (!drag || e.pointerId !== drag.id) return;
    e.stopPropagation();
    const p = onFace(e.clientX, e.clientY);
    if (!p || (!drag.moved && Math.hypot(e.clientX - drag.at[0], e.clientY - drag.at[1]) < 4)) return;
    drag.moved = true;
    const s = drag.shape!;
    if (!drag.fresh) shapes[drag.index] = moved(s, round(p[0] - drag.from[0]), round(p[1] - drag.from[1]));
    else if (s.kind === 'rect') {
      const q = snap(p);
      shapes[drag.index] = { kind: 'rect', at: [Number(((s.at[0] + q[0]) / 2).toFixed(4)), Number(((s.at[1] + q[1]) / 2).toFixed(4))], size: [Math.abs(q[0] - s.at[0]), Math.abs(q[1] - s.at[1])].map((v) => Number(v.toFixed(4))) as P };
    } else if (s.kind === 'circle') shapes[drag.index] = { ...s, d: 2 * round(Math.hypot(p[0] - s.at[0], p[1] - s.at[1])) };
    refresh();
  }

  function release(e: PointerEvent): void {
    if (!drag || e.pointerId !== drag.id) return;
    e.stopPropagation();
    window.removeEventListener('pointermove', pull, true);
    window.removeEventListener('pointerup', release, true);
    window.removeEventListener('pointercancel', release, true);
    const { index, fresh } = drag, s = shapes[index];
    drag = null;
    if (fresh) {
      // a click without pulling: a shape of a middling size, its sizes are typed
      const size = Math.max(step() * 10, 1);
      if (s.kind === 'rect' && Math.max(...s.size) === 0) s.size = [size, size];
      else if (s.kind === 'circle' && s.d === 0) s.d = size;
      if (s.kind === 'rect' && Math.min(...s.size) === 0) s.size = s.size.map((v) => v || step()) as P;
      setToolQuietly();
    } else refresh();
  }

  canvas.addEventListener('pointermove', (e) => {
    if (!path || drag) return;
    const p = onFace(e.clientX, e.clientY);
    hover = p && (near(p, path.start) && path.to.length && !path.end ? path.start : snap(p));
    draw();
  });

  function apply(): void {
    if (mode !== 'draw' || !face || waiting || path || !shapes.length) return;
    const v = (a: THREE.Vector3) => a.toArray().map((n) => Number(n.toFixed(9)));
    waiting = true;
    error = '';
    showBar();
    post({ type: 'ext', op: 'edit_add', draft: {
      part: face.part, what, depth: what === 'cut' && through ? null : depth, shapes,
      plane: { origin: v(face.origin), x: v(face.x), normal: v(face.n) }, face: { index: face.face },
    } });
  }

  // ---- begin and end ------------------------------------------------------------------------------------------------

  function start(): void {
    if (mode !== 'off') return;
    d.endOthers();
    d.reselect(true);
    mode = 'face';
    askFace();
    showBar();
  }

  function askFace(): void {
    viewer.pickPlane((h) => {
      if (mode !== 'face') return;
      if (!h) { askFace(); return; }
      if (h.surface !== 'PLANE') { toast('Only flat faces can be drawn on.', 'info'); askFace(); return; }
      onto(h.partId, h.name, h.faceId, h.normal);
    });
  }

  function onto(id: string, part: string, faceId: number, normal: number[]): void {
    const geo = viewer.faceGeometry(id, faceId);
    if (!geo) { askFace(); return; }
    const n = new THREE.Vector3(...(normal as [number, number, number])).normalize();
    // x goes to the right on the screen when one looks at the face with Z up; the same rule for the top and the bottom
    const x = Math.abs(n.z) > 0.99999 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1).cross(n).normalize();
    const y = n.clone().cross(x), pos = geo.getAttribute('position'), p = new THREE.Vector3();
    const lo = [Infinity, Infinity], hi = [-Infinity, -Infinity];
    let h = 0;
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i);
      [p.dot(x), p.dot(y)].forEach((v, k) => { lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); });
      h += p.dot(n) / pos.count;
    }
    geo.dispose();
    const origin = new THREE.Vector3().addScaledVector(x, (lo[0] + hi[0]) / 2).addScaledVector(y, (lo[1] + hi[1]) / 2).addScaledVector(n, h);
    // how deep the part is below the face, for "Through"
    const box = viewer.explodeParts().find((b) => b.id === id);
    let deep = viewer.modelRadius;
    if (box) for (let i = 0; i < 8; i++) deep = Math.max(i ? deep : 0, h - n.dot(new THREE.Vector3(i & 1 ? box.max[0] : box.min[0], i & 2 ? box.max[1] : box.min[1], i & 4 ? box.max[2] : box.min[2])));
    face = { id, part, face: faceId, origin, x, y, n, radius: Math.max(Math.hypot(hi[0] - lo[0], hi[1] - lo[1]) / 2, 0.5), deep: Math.max(deep, 0.1) };
    shapes = [];
    selected = -1;
    path = null;
    tool = 'rect';
    error = '';
    mode = 'draw';
    look();
    canvas.style.cursor = 'crosshair';
    viewer.setGrab(press, 'sketch');
    refresh();
  }

  /** Straight onto the face. The view of before comes back at the end. */
  function look(): void {
    if (!face) return;
    const v = viewer.viewState(), target = new THREE.Vector3(...(v.target as [number, number, number]));
    before = { position: target.clone().addScaledVector(new THREE.Vector3(...(v.dir as [number, number, number])).normalize(), v.dist), target };
    viewer.viewFrom(face.n.clone(), [face.id]);
    const w = viewer.viewState();
    // as close as the face is large, a little above the middle: the bar takes the lower part
    const box = viewer.explodeParts().find((b) => b.id === face!.id), whole = box ? Math.hypot(...[0, 1, 2].map((i) => box.max[i] - box.min[i])) / 2 : face.radius;
    const dist = w.dist * Math.min(1, Math.max(face.radius / Math.max(whole, 1e-6), 0.05)) * 1.15;
    const dir = Math.abs(face.n.z) > 0.99999 ? new THREE.Vector3(0, -0.0001, Math.sign(face.n.z)).normalize() : face.n;
    const at = face.origin.clone().addScaledVector(face.y, -face.radius * 0.25);
    viewer.setCamera(at.clone().addScaledVector(dir, dist), at);
  }

  function close(): void {
    if (mode === 'off') return;
    if (mode === 'face') viewer.pickPlane(null);
    mode = 'off';
    viewer.setGrab(null, 'sketch');
    canvas.style.cursor = '';
    face = null;
    path = null;
    tool = null;
    shapes = [];
    waiting = false;
    drag = null;
    clearLayer();
    showBar();
    if (before) viewer.setCamera(before.position, before.target);
    before = null;
    viewer.redraw();
  }

  button?.addEventListener('click', () => (mode === 'off' ? start() : close()));

  window.addEventListener('keydown', (e) => {
    if (mode === 'off' || (e.target as HTMLElement | null)?.closest?.('input, textarea')) return;
    if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      if (path?.end) { path.end = null; refresh(); }
      else if (path?.to.length) { path.to.pop(); refresh(); }
      else if (path) { path = null; refresh(); }
      else if (tool) setTool(null);
      else close();
    } else if (mode === 'draw' && (e.key === 'Delete' || e.key === 'Backspace')) { e.stopImmediatePropagation(); drop(); }
    else if (mode === 'draw' && e.key === 'Enter') { e.stopImmediatePropagation(); if (path) finish(); else apply(); }
  }, true);

  // exploded, animated or colored by a result the face is somewhere else
  setInterval(() => { if (mode !== 'off' && d.busy()) close(); }, 300);

  // ---- self test ----------------------------------------------------------------------------------------------------

  const fire = (type: string, p: P, on: EventTarget) => {
    const s = viewer.screenPoint(world(p).toArray());
    if (s) on.dispatchEvent(new PointerEvent(type, { clientX: s[0], clientY: s[1], button: 0, buttons: type === 'pointerup' ? 0 : 1, bubbles: true, pointerId: 1 }));
  };
  const type = (name: string, v: number) => {
    const i = bar?.querySelector<HTMLInputElement>(`input[data-sk="${name}"]`);
    if (i) { i.value = String(v); i.dispatchEvent(new Event('input', { bubbles: true })); }
  };

  function test(m: Record<string, unknown>): void {
    const part = viewer.partList().find((p) => p.name === m.part);
    if (!part) return;
    if (mode === 'off') start();
    viewer.pickPlane(null);
    onto(part.id, part.name, Number(m.face), m.normal as number[]);
    const press2 = (name: string) => bar?.querySelector<HTMLButtonElement>(`button[data-sk="${name}"]`)?.click();
    for (const s of (m.pulls as { tool: string; from: P; to: P; type?: Record<string, number> }[]) ?? []) {
      press2(s.tool);
      fire('pointerdown', s.from, canvas);
      for (let i = 1; i <= 6; i++) fire('pointermove', [s.from[0] + ((s.to[0] - s.from[0]) * i) / 6, s.from[1] + ((s.to[1] - s.from[1]) * i) / 6], window);
      fire('pointerup', s.to, window);
      for (const [k, v] of Object.entries(s.type ?? {})) type(k, v);
    }
    for (const c of (m.clicks as { tool?: string; at: P }[]) ?? []) { if (c.tool) press2(c.tool); fire('pointerdown', c.at, canvas); fire('pointerup', c.at, window); }
    if (m.what) press2(String(m.what));
    if (typeof m.depth === 'number') type('depth', m.depth); else if (m.depth === null) press2('through');
    if (m.apply) press2('apply');
  }

  return {
    handle(m) {
      if (m.type !== 'sketch') return false;
      if (m.op === 'start') start();
      else if (m.op === 'stop') close();
      else if (m.op === 'edits') { edits = (m.items as Edit[]) ?? []; if (mode === 'face') showBar(); }
      else if (m.op === 'done') {
        waiting = false;
        if (m.error) { error = sentence(String(m.error)); if (mode === 'draw') showBar(); else toast(error, 'error'); }
        else close();
      } else if (m.op === 'draw') test(m);
      return true;
    },
    /** A new build. A drawing that is not finished stays: `soma edits add` says when its face has moved. */
    loaded() {
      if (mode === 'draw' && !viewer.partList().some((p) => p.id === face?.id)) close();
      else if (mode === 'draw') draw();
    },
    interrupted: close,
    active: () => mode !== 'off',
    state: () => (mode === 'off' ? null : { mode, part: face?.part ?? null, shapes, tool, path: path?.to.length ?? null, what, depth: through && what === 'cut' ? null : depth, waiting, error, edits: edits.length }),
  };
}
