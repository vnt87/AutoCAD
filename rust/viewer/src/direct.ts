// Direct editing in the 3D view (ROADMAP-2.0 Stage 5): handles on the faces that follow a parameter, and change pins. The app decides
// which handles a part has and keeps the pins (rust/crates/soma-core/src/direct.rs, rust/app/src/app/direct_ui.rs).
//
// Rust sends:
//   {type: 'direct', op: 'handles', items: Handle[]}      the faces of the selected part that can be pulled, empty: none
//   {type: 'direct', op: 'pins', pins: Pin[]}             the open pins
//   {type: 'direct', op: 'pin', on: boolean}              the next click or circle is a new pin
//   {type: 'direct', op: 'drag', param, by}               self test: pulls a handle by `by` mm with real pointer events
//   {type: 'direct', op: 'circle', at, text}              self test: draws a circle around a point, types and sends
// Back go `ext` posts: `handle_set {param, value}`, `pin_add {pin}`, `pin_send {id}`, `pin_done {id}`.
import * as THREE from 'three';
import { icon } from '../../../app/src/renderer/icons';
import { $, el } from '../../../app/src/renderer/ui';
import type { PickResult, Viewer } from '../../../app/src/renderer/viewer';

interface Handle {
  param: string; label: string; unit: string; value: number; min: number | null; max: number | null; step: number;
  part: string; face: number; rate: number; normal: number[]; point: number[];
}
interface Pin { id: number; text: string; part: string; point: number[] }

const ORANGE = 0xff9d45, VIOLET = 0xa78bfa;
const SIZE = 34;          // px: length of the arrow of a handle

const CSS = `
.dval { position:absolute; left:0; top:0; }
.dval b { position:absolute; left:14px; top:-30px; padding:2px 8px; border-radius:6px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); font-weight:500; font-size:12px; line-height:18px; white-space:nowrap; box-shadow:0 1px 5px rgba(0,0,0,.4); font-variant-numeric:tabular-nums; }
.pin { position:absolute; left:0; top:0; pointer-events:auto; }
.pin.open { z-index:3; }
.pin > button { position:absolute; left:-12px; top:-12px; width:24px; height:24px; border-radius:50% 50% 50% 4px; border:1.5px solid #fff; background:#e8842c; color:#fff; font:600 12px/1 inherit; padding:0; cursor:pointer; box-shadow:0 1px 5px rgba(0,0,0,.45); }
.pinbox { position:absolute; left:18px; top:-14px; width:270px; padding:10px; border-radius:9px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); border:1px solid var(--line2,#3a3f46); box-shadow:0 4px 16px rgba(0,0,0,.4); font-size:12.5px; }
.pinbox.left { left:auto; right:18px; }
.pinbox.up { top:auto; bottom:-14px; }
.pinbox .what { color:var(--tx2,#a9b0b8); font-size:11.5px; margin-bottom:6px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pinbox .said { overflow-wrap:anywhere; max-height:120px; overflow-y:auto; }
.pinbox textarea { width:100%; box-sizing:border-box; height:56px; resize:none; border-radius:6px; border:1px solid var(--line2,#3a3f46); background:var(--bg,#14161a); color:inherit; font:inherit; padding:6px 8px; }
.pinbox .acts { display:flex; justify-content:flex-end; gap:6px; margin-top:8px; }
.pinhint { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); padding:6px 12px; border-radius:8px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); font-size:12.5px; box-shadow:0 2px 10px rgba(0,0,0,.35); pointer-events:none; white-space:nowrap; max-width:94%; overflow:hidden; text-overflow:ellipsis; z-index:4; }
.pinloop { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:4; }
.pinloop polyline { fill:rgba(255,157,69,.12); stroke:#ff9d45; stroke-width:2.5; stroke-linejoin:round; }
`;

export function installDirect(d: { viewer: Viewer; post(m: object): void; endOthers(): void; busy(): boolean; reselect(none?: boolean): void }): {
  handle(m: { type: string } & Record<string, unknown>): boolean; loaded(): void; state(): object;
} {
  const { viewer, post } = d;
  const host = $('viewer');
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const canvas = viewer.canvas;

  // ---- handles ------------------------------------------------------------------------------------------------------

  interface Arrow { h: Handle; body: THREE.Mesh; grip: THREE.Mesh }
  let layer: THREE.Group | null = null;
  let arrows: Arrow[] = [];
  let pulling: { a: Arrow; from: number; value: number; id: number; ghost: THREE.Mesh | null; origin: THREE.Vector3; dir: THREE.Vector3; label: HTMLElement } | null = null;

  const vec = (a: number[]) => new THREE.Vector3(...(a as [number, number, number]));
  const partId = (name: string) => viewer.partList().find((p) => p.name === name)?.id ?? null;

  /** Two heads and a shaft along Z, 1 long. */
  function arrowGeometry(): THREE.BufferGeometry {
    const pts = [[0, 0], [0.13, 0.26], [0.045, 0.26], [0.045, 0.74], [0.13, 0.74], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 20).rotateX(Math.PI / 2);
  }

  function dropArrows(): void {
    if (pulling) stopPull(false);
    if (!layer) return;
    viewer.removeLayer(layer);
    layer.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); });
    layer = null;
    arrows = [];
    viewer.setGrab(null, 'handles');
    canvas.style.cursor = '';
  }

  function showHandles(items: Handle[]): void {
    dropArrows();
    if (!items.length) return;
    layer = new THREE.Group();
    for (const h of items) {
      const body = new THREE.Mesh(arrowGeometry(), new THREE.MeshBasicMaterial({ color: ORANGE }));
      // behind something it only shines through: a handle does not look as if it belonged to the part in front
      const behind = new THREE.Mesh(body.geometry, new THREE.MeshBasicMaterial({ color: ORANGE, depthTest: false, depthWrite: false, transparent: true, opacity: 0.28 }));
      behind.renderOrder = 12;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.3, 8).rotateX(Math.PI / 2).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ visible: false }));
      body.renderOrder = 13;
      body.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), vec(h.normal).normalize());
      body.position.copy(vec(h.point));
      body.add(grip, behind);
      // the same size on the screen at every zoom
      body.onBeforeRender = (_r, _s, camera) => {
        const k = perPixel(camera, body.position) * SIZE;
        if (Math.abs(body.scale.x - k) > k * 1e-3) { body.scale.setScalar(k); body.updateMatrixWorld(true); }
      };
      layer.add(body);
      arrows.push({ h, body, grip });
    }
    viewer.addLayer(layer);
    viewer.setGrab(takeHandle, 'handles');
    follow();
  }

  /** Millimetres per pixel at a point. */
  function perPixel(camera: THREE.Camera, at: THREE.Vector3): number {
    const h = canvas.clientHeight || 1;
    if (camera instanceof THREE.OrthographicCamera) return (camera.top - camera.bottom) / camera.zoom / h;
    const c = camera as THREE.PerspectiveCamera;
    const depth = at.clone().sub(c.position).dot(c.getWorldDirection(new THREE.Vector3()));
    return Math.max(1e-6, 2 * depth * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) / c.zoom / h);
  }

  function arrowAt(ray: THREE.Ray): Arrow | null {
    if (!layer?.visible) return null;
    const hit = new THREE.Raycaster(ray.origin, ray.direction).intersectObjects(arrows.map((a) => a.grip), false)[0];
    return arrows.find((a) => a.grip === hit?.object) ?? null;
  }

  /** Where along the arrow's line the pointer is: the point of the line that is closest to the line of sight. */
  function along(ray: THREE.Ray, origin: THREE.Vector3, dir: THREE.Vector3): number | null {
    const w = origin.clone().sub(ray.origin), b = dir.dot(ray.direction), den = 1 - b * b;
    return den < 1e-3 ? null : (b * w.dot(ray.direction) - w.dot(dir)) / den; // looking along the arrow says nothing
  }

  function valueAt(h: Handle, by: number): number {
    let v = h.value + by / h.rate;
    const steps = Math.round((v - h.value) / h.step);
    v = h.value + steps * h.step;
    if (h.min != null) v = Math.max(h.min, v);
    if (h.max != null) v = Math.min(h.max, v);
    return Number(v.toFixed(6));
  }
  const shown = (h: Handle, v: number) => `${h.label}: ${Number(v.toFixed(3))}${h.unit ? ` ${h.unit}` : ''}`;

  function takeHandle(e: PointerEvent, ray: THREE.Ray): boolean {
    const a = arrowAt(ray);
    if (!a) return false;
    const origin = vec(a.h.point), dir = vec(a.h.normal).normalize(), from = along(ray, origin, dir);
    if (from === null) return false;
    const id = partId(a.h.part), geo = id ? viewer.faceGeometry(id, a.h.face) : null;
    // violet: what it would be. The part itself changes with the build after letting go
    const ghost = geo ? new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthTest: false })) : null;
    if (ghost) { ghost.renderOrder = 12; layer!.add(ghost); }
    const label = el('b', { textContent: shown(a.h, a.h.value) });
    pulling = { a, from, value: a.h.value, id: e.pointerId, ghost, origin, dir, label };
    tag();
    canvas.style.cursor = 'grabbing';
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', cancel, true);
    return true;
  }

  function tag(): void {
    if (pulling) viewer.setTags([{ el: el('div', { className: 'dval' }, pulling.label), at: pulling.a.body.position.toArray() }], 'handles');
  }

  function move(e: PointerEvent): void {
    if (!pulling || e.pointerId !== pulling.id) return;
    e.stopPropagation();
    const at = along(viewer.rayAt(e.clientX, e.clientY), pulling.origin, pulling.dir);
    if (at === null) return;
    const { a } = pulling;
    pulling.value = valueAt(a.h, at - pulling.from);
    const by = pulling.dir.clone().multiplyScalar((pulling.value - a.h.value) * a.h.rate);
    a.body.position.copy(pulling.origin).add(by);
    pulling.ghost?.position.copy(by);
    pulling.label.textContent = shown(a.h, pulling.value);
    tag();
    viewer.redraw();
  }

  function stopPull(take: boolean): void {
    const p = pulling;
    if (!p) return;
    pulling = null;
    window.removeEventListener('pointermove', move, true);
    window.removeEventListener('pointerup', up, true);
    window.removeEventListener('pointercancel', cancel, true);
    canvas.style.cursor = '';
    const changed = take && Math.abs(p.value - p.a.h.value) > 1e-9;
    if (changed) post({ type: 'ext', op: 'handle_set', param: p.a.h.param, value: p.value });
    else {
      p.a.body.position.copy(p.origin);
      if (p.ghost) { p.ghost.removeFromParent(); p.ghost.geometry.dispose(); (p.ghost.material as THREE.Material).dispose(); }
    }
    // after a change the violet face stays until the new model is there
    if (!changed) viewer.setTags(null, 'handles');
    viewer.redraw();
  }
  function up(e: PointerEvent): void { if (e.pointerId === pulling?.id) { e.stopPropagation(); stopPull(true); } }
  function cancel(e: PointerEvent): void { if (e.pointerId === pulling?.id) stopPull(false); }

  canvas.addEventListener('pointermove', (e) => {
    if (pulling || e.buttons || !layer) return;
    const a = arrowAt(viewer.rayAt(e.clientX, e.clientY));
    canvas.style.cursor = a ? 'grab' : '';
    viewer.setTags(a ? [{ el: el('div', { className: 'dval' }, el('b', { textContent: shown(a.h, a.h.value) })), at: a.h.point }] : null, 'handles');
  });

  /** Exploded, animated or colored by a result the faces are somewhere else: the handles wait. */
  function follow(): void {
    if (!layer) return;
    const on = !d.busy() && !pinning;
    if (layer.visible !== on) { layer.visible = on; viewer.redraw(); }
  }

  // ---- change pins --------------------------------------------------------------------------------------------------

  let pins: Pin[] = [];
  let open: number | null = null;              // the pin whose text is shown
  let pinning = false;
  let draft: { pin: Record<string, unknown> & { point: number[]; part: string }; field: HTMLTextAreaElement } | null = null;
  let loop: { id: number; pts: [number, number][]; svg: SVGSVGElement; line: SVGPolylineElement } | null = null;
  const button = document.getElementById('btn-pin');
  const hint = el('div', { className: 'pinhint', hidden: true, textContent: 'Click a spot or draw a circle around it, then write what should change. Escape ends it.' });
  host.append(hint);

  function setPinning(on: boolean): void {
    if (on === pinning) return;
    if (on) { d.endOthers(); d.reselect(true); open = null; } // its card would cover the box of the pin
    pinning = on;
    button?.setAttribute('aria-pressed', String(on));
    hint.hidden = !on;
    canvas.style.cursor = on ? 'crosshair' : '';
    viewer.setGrab(on ? startLoop : null, 'pins');
    if (!on) { loop?.svg.remove(); loop = null; }
    follow();
    drawPins();
  }
  button?.addEventListener('click', () => { draft = null; setPinning(!pinning); });

  function startLoop(e: PointerEvent): boolean {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    svg.classList.add('pinloop');
    svg.append(line);
    host.append(svg);
    loop = { id: e.pointerId, pts: [[e.clientX, e.clientY]], svg, line };
    window.addEventListener('pointermove', drawLoop, true);
    window.addEventListener('pointerup', endLoop, true);
    window.addEventListener('pointercancel', endLoop, true);
    return true;
  }
  function drawLoop(e: PointerEvent): void {
    if (!loop || e.pointerId !== loop.id) return;
    e.stopPropagation();
    loop.pts.push([e.clientX, e.clientY]);
    const r = host.getBoundingClientRect();
    loop.line.setAttribute('points', loop.pts.map(([x, y]) => `${x - r.left},${y - r.top}`).join(' '));
  }
  function endLoop(e: PointerEvent): void {
    if (!loop || e.pointerId !== loop.id) return;
    e.stopPropagation();
    window.removeEventListener('pointermove', drawLoop, true);
    window.removeEventListener('pointerup', endLoop, true);
    window.removeEventListener('pointercancel', endLoop, true);
    const pts = loop.pts;
    loop.svg.remove();
    loop = null;
    if (e.type === 'pointercancel') return;
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const wide = Math.max(box[2] - box[0], box[3] - box[1]);
    const pick = (x: number, y: number): PickResult | null => {
      const r = canvas.getBoundingClientRect();
      return viewer.pickAt(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    };
    if (wide < 8) { const p = pick(pts[0][0], pts[0][1]); d.reselect(); if (p) newPin(p, [], null); return; }
    // a circle: the spot in its middle (or the nearest one inside that is on the model), and the parts it goes around
    const mid = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
    const spots: [number, number][] = [];
    const N = 12;
    for (let i = 0; i <= N; i++) for (let k = 0; k <= N; k++) {
      const p: [number, number] = [box[0] + ((box[2] - box[0]) * i) / N, box[1] + ((box[3] - box[1]) * k) / N];
      if (inside(p, pts)) spots.push(p);
    }
    spots.sort((a, b) => Math.hypot(a[0] - mid[0], a[1] - mid[1]) - Math.hypot(b[0] - mid[0], b[1] - mid[1]));
    let first: PickResult | null = null;
    const names = new Set<string>();
    for (const s of spots) { const p = pick(s[0], s[1]); if (p) { first ??= p; names.add(p.name); } }
    d.reselect(); // looking for what is there marks it, the selection of the person stays
    if (!first) return;
    names.delete(first.name);
    const on = viewer.screenPoint(first.point);
    // its width in mm at the depth of the spot
    let across: number | null = null;
    if (on) {
      const a = viewer.rayAt(on[0], on[1]), b = viewer.rayAt(on[0] + 1, on[1]), n = viewer.viewDirection(), at = vec(first.point);
      const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, at), pa = a.intersectPlane(plane, new THREE.Vector3()), pb = b.intersectPlane(plane, new THREE.Vector3());
      if (pa && pb) across = pa.distanceTo(pb) * wide;
    }
    newPin(first, [...names], across);
  }

  function inside(p: [number, number], poly: [number, number][]): boolean {
    let on = false;
    for (let i = 0, k = poly.length - 1; i < poly.length; k = i++) {
      const [x1, y1] = poly[i], [x2, y2] = poly[k];
      if (y1 > p[1] !== y2 > p[1] && p[0] < ((x2 - x1) * (p[1] - y1)) / (y2 - y1) + x1) on = !on;
    }
    return on;
  }

  function newPin(p: PickResult, around: string[], across: number | null): void {
    const field = el('textarea', { placeholder: 'What should change here?' }) as HTMLTextAreaElement;
    field.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') { draft = null; drawPins(); }
      else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } // composing: Enter ends a Vietnamese or Chinese word
    });
    draft = { pin: { part: p.name, surface: p.surface, area: p.area, point: p.point, around, across }, field };
    setPinning(false);
    drawPins();
    field.focus();
  }
  function send(): void {
    const text = draft?.field.value.trim();
    if (!draft || !text) { draft?.field.focus(); return; }
    post({ type: 'ext', op: 'pin_add', pin: { ...draft.pin, text } });
    draft = null;
    drawPins();
  }

  /** The box opens to the side with room. */
  function box(at: number[], ...rows: (HTMLElement | string)[]): HTMLElement {
    const b = el('div', { className: 'pinbox' }, ...rows), s = viewer.screenPoint(at), r = host.getBoundingClientRect();
    if (s && s[0] + 300 > r.right && s[0] - 300 > r.left) b.classList.add('left');
    if (s && s[1] + 170 > r.bottom) b.classList.add('up');
    return b;
  }
  const act = (text: string, primary: boolean, run: () => void) => { const b = el('button', { className: primary ? 'btn primary' : 'btn', textContent: text }); b.addEventListener('click', run); return b; };

  function drawPins(): void {
    const items: { el: HTMLElement; at: number[] }[] = [];
    for (const p of pins) {
      const dot = el('button', { textContent: String(p.id), title: p.text });
      const e = el('div', { className: 'pin' }, dot);
      dot.addEventListener('click', () => { open = open === p.id ? null : p.id; draft = null; if (open !== null) d.reselect(true); drawPins(); });
      if (open === p.id) {
        e.classList.add('open');
        e.append(box(p.point, el('div', { className: 'what', translate: false, textContent: p.part }), el('div', { className: 'said', translate: false, textContent: p.text }),
          el('div', { className: 'acts' }, act('Send again', false, () => post({ type: 'ext', op: 'pin_send', id: p.id })), act('Done', true, () => { open = null; post({ type: 'ext', op: 'pin_done', id: p.id }); }))));
      }
      items.push({ el: e, at: p.point });
    }
    if (draft) {
      const at = draft.pin.point, e = el('div', { className: 'pin open' }, el('button', {}, icon('pin', 13, 2)));
      e.append(box(at, el('div', { className: 'what', translate: false, textContent: draft.pin.part }), draft.field,
        el('div', { className: 'acts' }, act('Cancel', false, () => { draft = null; drawPins(); }), act('Send to agent', true, send))));
      items.push({ el: e, at });
    }
    viewer.setTags(items.length ? items : null, 'pins');
  }

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || (!pinning && !pulling)) return;
    e.stopImmediatePropagation();
    if (pulling) stopPull(false); else setPinning(false);
  }, true);

  setInterval(follow, 200);

  // ---- self test ----------------------------------------------------------------------------------------------------

  const press = (type: string, x: number, y: number) => (type === 'pointerdown' ? canvas : window).dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, button: 0, buttons: type === 'pointerup' ? 0 : 1, bubbles: true, pointerId: 1 }));

  function testDrag(param: string, by: number): void {
    const a = arrows.find((x) => x.h.param === param);
    if (!a) return;
    const n = vec(a.h.normal).normalize(), start = a.body.position.clone().addScaledVector(n, a.body.scale.x / 2), end = start.clone().addScaledVector(n, by);
    const p = viewer.screenPoint(start.toArray()), q = viewer.screenPoint(end.toArray());
    if (!p || !q) return;
    press('pointerdown', p[0], p[1]);
    for (let i = 1; i <= 10; i++) press('pointermove', p[0] + ((q[0] - p[0]) * i) / 10, p[1] + ((q[1] - p[1]) * i) / 10);
    press('pointerup', q[0], q[1]);
  }

  function testCircle(at: number[], text: string): void {
    setPinning(true);
    const p = viewer.screenPoint(at);
    if (!p) return;
    for (let i = 0; i <= 24; i++) press(i ? 'pointermove' : 'pointerdown', p[0] + 40 * Math.cos(i / 24 * 2 * Math.PI), p[1] + 40 * Math.sin(i / 24 * 2 * Math.PI));
    press('pointerup', p[0] + 40, p[1]);
    if (draft && text) { draft.field.value = text; send(); }
  }

  return {
    handle(m) {
      if (m.type !== 'direct') return false;
      if (m.op === 'handles') { viewer.setTags(null, 'handles'); showHandles((m.items as Handle[]) ?? []); }
      else if (m.op === 'pins') { pins = (m.pins as Pin[]) ?? []; if (!pins.some((p) => p.id === open)) open = null; drawPins(); }
      else if (m.op === 'pin') setPinning(!!m.on);
      else if (m.op === 'open') { open = Number(m.id); d.reselect(true); drawPins(); }
      else if (m.op === 'drag') testDrag(String(m.param), Number(m.by));
      else if (m.op === 'circle') testCircle(m.at as number[], String(m.text ?? ''));
      return true;
    },
    /** A new build: the faces are others now. The app sends the handles again, the pins stay where they are. */
    loaded() { dropArrows(); viewer.setTags(null, 'handles'); drawPins(); },
    state: () => ({ handles: arrows.map((a) => a.h.param), visible: !!layer?.visible, pulling: pulling?.value ?? null, pins: pins.length, pinning, draft: draft?.pin ?? null }),
  };
}
