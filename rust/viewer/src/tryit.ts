// Try it (ROADMAP-2.0 Stage 4): the model with physics. The scene comes from `soma scene build`; a panel of the app chooses it
// (rust/app/src/app/try_panel.rs). This file plays it, lets the person take a part and pull, draws the floor and what acts, and has
// the bar with the actions, so desktop, narrow windows and the phone share it.
//
// Rust sends {type: 'try', op, ...}:
//   start {url}   stop   grab (self test: {part, by: [x, y], ms})   press (self test: {button})
// Back go `ext` posts `try_state` with {id, state: 'loading' | 'running' | 'error', error} and `try_end` when it was closed in the
// view or something else took over.
//
// The parts of the model are moved with the poses of an animation, so sections, hiding and colors keep working. A tilted floor is
// gravity from the side; the picture is turned so that down is down again.
import * as THREE from 'three';
import type { Viewer } from '../../../app/src/renderer/viewer';
import { el } from '../../../app/src/renderer/ui';
import { icon } from '../../../app/src/renderer/icons';
import { Sim, loadEngine, type SceneBody, type SceneData } from './physics';

const MM = 1000, G = 9.81;
const HAND = 0xf29a38;       // the orange of the app: what the person does
const FORCE = 0x5ea8ff;      // blue as in the results: forces and what holds

const CSS = `
.tryhand { position:absolute; left:0; top:0; pointer-events:none; z-index:6; padding:2px 8px; border-radius:6px; background:var(--s1,#1d2024); color:var(--tx,#e6e8eb); font-size:11.5px; line-height:18px; white-space:nowrap; box-shadow:0 1px 5px rgba(0,0,0,.4); }
.trybar { left:50%; bottom:14px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); box-sizing:border-box; padding:6px; z-index:4; font-size:12px; }
.trybar .row { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:6px; }
.trybar button { height:28px; min-width:28px; padding:0 9px; display:inline-flex; align-items:center; justify-content:center; gap:5px; border:1px solid var(--line2); border-radius:6px; background:var(--s2); color:var(--tx); font:inherit; cursor:pointer; }
.trybar button:hover { background:var(--s3); }
.trybar button.ic { padding:0; border-color:transparent; background:none; color:var(--tx2); }
.trybar button.ic:hover { background:var(--s3); }
.trybar button.on { border-color:var(--acc-line); background:var(--acc-tint); color:var(--acc-tx); }
.trybar .sep { width:1px; height:18px; background:var(--line2); }
.trybar label { display:inline-flex; align-items:center; gap:6px; color:var(--tx2); padding:0 4px; }
.trybar input[type=range] { width:84px; height:18px; margin:0; appearance:none; background:none; }
.trybar input[type=range]::-webkit-slider-runnable-track { height:3px; border-radius:2px; background:var(--line2); }
.trybar input[type=range]::-webkit-slider-thumb { appearance:none; width:14px; height:14px; margin-top:-5.5px; border-radius:50%; background:var(--acc); }
.trybar output { min-width:26px; font-variant-numeric:tabular-nums; color:var(--tx); }
.trybar .note { text-align:center; color:var(--tx3); font-size:11.5px; padding:5px 6px 1px; }
#viewer.trying .cards { bottom:calc(var(--trybar-height, 66px) + 26px); }
`;

interface Deps { viewer: Viewer; post(m: object): void; endOthers(): void; wasmUrl: string }

export function installTry(d: Deps): {
  handle(m: { type: string } & Record<string, unknown>): boolean; loaded(): void; interrupted(): void; state(): object | null;
} {
  const { viewer } = d;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  let data: SceneData | null = null;
  let sim: Sim | null = null;
  let run = 0;                   // counts starts: an answer for a scene that is no longer wanted is dropped
  let paused = false, speed = 1, error: string | null = null, slow = false, behind = 0;
  let layer: THREE.Group | null = null;
  let props: { body: number; mesh: THREE.Object3D }[] = [];
  let acting: THREE.Group | null = null;
  let grid: { group: THREE.Object3D; step: number } | null = null;
  let lead: { body: number; from: THREE.Vector3 } | null = null;   // the heaviest thing that can move: the view follows it
  const shifted = new THREE.Vector3();
  let ids = new Map<string, string>();
  let center = [0, 0, 0];        // of the model as it is, before the floor widens what the camera covers
  let frame = 0, last = 0, rest = 0, fps = 0;
  const turn = new THREE.Matrix4(), back = new THREE.Matrix4();   // the picture of a tilted floor, and its inverse
  let grab: { body: number; plane: THREE.Plane; pointer: number; target: HTMLElement } | null = null;
  const label = el('div', { className: 'tryhand', hidden: true });

  function tell(state: string): void {
    d.post({ type: 'ext', op: 'try_state', id: data?.id ?? null, state, error });
  }

  // ---- the bar --------------------------------------------------------------------------------------------------------

  const root = document.getElementById('viewer')!;
  let bar: HTMLElement | null = null, actionButtons: HTMLButtonElement[] = [], slider: HTMLInputElement | null = null, degrees: HTMLElement | null = null, note: HTMLElement | null = null;
  const HINT = 'Hold a part and drag to pull it. An estimate: test for real.';
  const watch = new ResizeObserver(() => { if (bar) root.style.setProperty('--trybar-height', `${bar.offsetHeight}px`); });

  function button(name: string, title: string, body: (Node | string)[], cls: string, on: () => void): HTMLButtonElement {
    const b = el('button', { type: 'button', title, className: cls });
    b.dataset.try = name;
    b.setAttribute('aria-label', title);
    b.append(...body);
    b.addEventListener('click', on);
    return b;
  }

  function showBar(s: SceneData): void {
    const pause = button('pause', 'Pause', [icon('pause', 15)], 'ic', () => {
      paused = !paused;
      letGo();
      pause.replaceChildren(icon(paused ? 'play' : 'pause', 15));
      pause.title = paused ? 'Go on' : 'Pause';
      pause.setAttribute('aria-label', pause.title);
    });
    const slowly = button('speed', 'Slow motion', ['1\u00d7'], 'ic', () => {
      speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : speed === 0.25 ? 0.1 : 1;
      slowly.textContent = speed === 1 ? '1\u00d7' : `${speed}\u00d7`;
      slowly.classList.toggle('on', speed !== 1);
    });
    bar = el('div', { className: 'float trybar' });
    const row = el('div', { className: 'row' });
    row.append(pause, slowly, button('reset', 'Start again', [icon('reset', 15)], 'ic', () => void reset()), el('span', { className: 'sep' }));
    actionButtons = s.actions.map((a, i) => button(`action-${i}`, a.name, [a.name], '', () => act(i)));
    row.append(...actionButtons);
    if (s.floor !== null) {
      slider = el('input', { type: 'range', min: '0', max: '45', step: '1', value: '0' });
      slider.setAttribute('aria-label', 'Tilt the floor');
      slider.addEventListener('input', () => { if (sim) { const a = (Number(slider!.value) * Math.PI) / 180; sim.setGravity([G * Math.sin(a), 0, -G * Math.cos(a)]); level(); showTilt(); } });
      degrees = el('output', { textContent: '0\u00b0' });
      const l = el('label', { title: 'Tilt the floor: find out when it slides or tips over' });
      l.append(el('span', { textContent: 'Tilt' }), slider, degrees);
      row.append(l);
    }
    note = el('div', { className: 'note', textContent: HINT });
    row.append(el('span', { className: 'sep' }), button('close', 'Close', [icon('x', 15)], 'ic', () => ended()));
    bar.append(row, note);
    root.append(bar);
    root.classList.add('trying');
    watch.observe(bar);
  }

  function hideBar(): void {
    watch.disconnect();
    bar?.remove();
    root.classList.remove('trying');
    bar = slider = degrees = note = null;
    actionButtons = [];
  }

  function act(index: number): void {
    if (!sim) return;
    sim.do(index);
    level();
    showTilt();
    const held = new Set([...sim.weights.keys()].map((k) => Number(k.split('.')[0])));
    actionButtons.forEach((b, i) => { b.classList.toggle('on', held.has(i)); });
  }

  function showTilt(): void {
    if (!sim || !slider || !degrees) return;
    const g = sim.gravity, a = Math.round((Math.acos(Math.min(1, Math.max(-1, -g[2] / Math.hypot(...g)))) * 180) / Math.PI);
    slider.value = String(a);
    degrees.textContent = `${a}\u00b0`;
  }

  // ---- the picture ---------------------------------------------------------------------------------------------------

  function propGeometry(p: { shape: string; size: number[] }): THREE.BufferGeometry {
    const [a, b, c] = p.size;
    if (p.shape === 'box') return new THREE.BoxGeometry(a, b, c);
    if (p.shape === 'ball') return new THREE.SphereGeometry(a / 2, 40, 24);
    return new THREE.CylinderGeometry(a / 2, a / 2, b, 48).rotateX(Math.PI / 2);
  }

  /** A grid with a readable step around the model, big enough to roll away on. */
  function floor(z: number, size: number): THREE.Object3D {
    const step = [5, 10, 20, 50, 100, 200, 500, 1000].find((s) => s >= size / 12) ?? 2000;
    const n = 40, half = (n * step) / 2, p: number[] = [];
    const c = center, cx = Math.round(c[0] / step) * step, cy = Math.round(c[1] / step) * step;
    for (let i = 0; i <= n; i++) { const v = -half + i * step; p.push(cx + v, cy - half, 0, cx + v, cy + half, 0, cx - half, cy + v, 0, cx + half, cy + v, 0); }
    const g = new THREE.Group();
    const lines = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)),
      new THREE.LineBasicMaterial({ color: 0x8d97a5, transparent: true, opacity: 0.28, depthWrite: false }));
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half), new THREE.MeshBasicMaterial({ color: 0x7d8794, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }));
    plate.position.set(cx, cy, -size * 0.0006);
    g.add(lines, plate);
    g.position.z = z - size * 0.0006;
    grid = { group: g, step };
    return g;
  }

  function dispose(o: THREE.Object3D | null): void {
    if (!o) return;
    viewer.removeLayer(o);
    o.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.(); });
  }

  function build(s: SceneData): void {
    layer = new THREE.Group();
    layer.matrixAutoUpdate = false;
    if (s.floor !== null) layer.add(floor(s.floor, s.size));
    props = s.bodies.filter((b) => b.prop).map((b) => {
      const mesh = new THREE.Mesh(propGeometry(b.prop!), new THREE.MeshStandardMaterial({ color: 0x9aa4b2, roughness: 0.7, metalness: 0.05 }));
      mesh.matrixAutoUpdate = false;
      mesh.userData.body = b.id;
      layer!.add(mesh);
      return { body: b.id, mesh };
    });
    acting = new THREE.Group();
    layer.add(acting);
    viewer.addLayer(layer);
    const c = center, r = s.size * 1.5;
    viewer.extendBounds([c[0] - r, c[1] - r, c[2] - r], [c[0] + r, c[1] + r, c[2] + r]);
    ids = new Map(viewer.partList().map((p) => [p.name, p.id]));
  }

  const where = (s: Sim, b: SceneBody): THREE.Vector3 => new THREE.Vector3(...s.world(b.id, b.com)).multiplyScalar(MM);

  /** What rolls away stays in the picture: small movements are seen as such, then the view goes along. The grid has no end. */
  function follow(s: Sim, scene: SceneData): void {
    if (!lead) return;
    const at = where(s, scene.bodies[lead.body - 1]);
    if (grid) grid.group.position.setX(Math.round((at.x - lead.from.x) / grid.step) * grid.step).setY(Math.round((at.y - lead.from.y) / grid.step) * grid.step);
    const away = at.applyMatrix4(turn).sub(lead.from).sub(shifted), leash = scene.size * 0.2;
    if (away.length() <= leash) return;
    away.setLength(away.length() - leash);
    shifted.add(away);
    viewer.shiftView(away);
  }

  const pose = (s: Sim, body: number): THREE.Matrix4 => {
    const p = s.d.xpos, r = s.d.xmat, o = body * 3, q = body * 9;
    return new THREE.Matrix4().set(r[q], r[q + 1], r[q + 2], p[o] * MM, r[q + 3], r[q + 4], r[q + 5], p[o + 1] * MM, r[q + 6], r[q + 7], r[q + 8], p[o + 2] * MM, 0, 0, 0, 1);
  };

  /** Arrow or string for everything that acts: pushes, weights, the hand. Few objects, so they are simply made anew. */
  function drawActing(s: Sim, size: number): void {
    if (!acting) return;
    for (const c of [...acting.children]) { acting.remove(c); c.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.(); }); }
    const v = (a: number[]) => new THREE.Vector3(a[0] * MM, a[1] * MM, a[2] * MM);
    const top = (o: THREE.Object3D) => { o.traverse((x) => { x.renderOrder = 12; const m = (x as THREE.Mesh).material as THREE.Material | undefined; if (m) { m.depthTest = false; m.transparent = true; } }); acting!.add(o); };
    const line = (a: THREE.Vector3, b: THREE.Vector3, color: number) => top(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color })));
    const ball = (at: THREE.Vector3, r: number, color: number) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 12), new THREE.MeshBasicMaterial({ color })); b.position.copy(at); top(b); };
    for (const p of s.pushing) {
      const c = s.d.xipos, tip = p.at ? v(s.world(p.b, p.at)) : v([c[p.b * 3], c[p.b * 3 + 1], c[p.b * 3 + 2]]), dir = new THREE.Vector3(...(p.f as [number, number, number])).normalize(), len = size * 0.3;
      top(new THREE.ArrowHelper(dir, tip.clone().addScaledVector(dir, -len), len, FORCE, len * 0.28, len * 0.13));
    }
    const down = new THREE.Vector3(...(s.gravity as [number, number, number])).normalize();
    for (const w of s.weights.values()) {
      const a = v(s.world(w.b, w.at)), b = a.clone().addScaledVector(down, size * 0.18);
      line(a, b, FORCE);
      ball(b, size * 0.03, FORCE);
    }
    if (s.hand) { const a = v(s.world(s.hand.body, s.hand.at)), b = v(s.hand.to); line(a, b, HAND); ball(a, size * 0.012, HAND); ball(b, size * 0.012, HAND); }
  }

  function draw(): void {
    if (!sim || !data || !layer) return;
    follow(sim, data);
    const poses = new Map<string, THREE.Matrix4>();
    for (const b of data.bodies) {
      if (b.prop) continue;
      const m = turn.clone().multiply(pose(sim, b.id));
      for (const n of b.parts) { const id = ids.get(n); if (id) poses.set(id, m); }
    }
    layer.matrix.copy(turn);
    layer.matrixWorldNeedsUpdate = true;
    for (const p of props) { p.mesh.matrix.copy(pose(sim, p.body)); p.mesh.visible = !sim.isWaiting(p.body); }
    drawActing(sim, data.size);
    viewer.setPoses(poses);
    viewer.redraw();
  }

  /** Gravity decides how the picture is turned: about the middle of the model on the floor. */
  function level(): void {
    if (!sim || !data) return;
    const g = new THREE.Vector3(...(sim.gravity as [number, number, number])).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(g, new THREE.Vector3(0, 0, -1));
    const c = center, p = new THREE.Matrix4().makeTranslation(c[0], c[1], data.floor ?? c[2]);
    turn.copy(p).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(p.clone().invert());
    back.copy(turn).invert();
  }

  // ---- time ----------------------------------------------------------------------------------------------------------

  function tick(now: number): void {
    if (!sim || !data) return;
    frame = requestAnimationFrame(tick);
    const dt = Math.min(now - last, 100);
    last = now;
    if (dt > 0) fps = fps ? fps * 0.95 + (1000 / dt) * 0.05 : 1000 / dt;
    if (!paused) {
      // at most 50 ms of the world per picture: a slow device plays in slow motion instead of falling behind for ever
      rest += (Math.min(dt, 50) / 1000) * speed;
      const h = data.timestep, t0 = performance.now();
      let late = false;
      while (rest >= h) {
        sim.step();
        rest -= h;
        if (performance.now() - t0 > 24) { rest = 0; late = true; break; }
      }
      // one slow picture is a hiccup (the first ones always are), many in a row are too much for the device
      behind = late ? behind + 1 : Math.max(0, behind - 1);
      if (behind > 20) slower();
      if (!sim.sound) return fail('The simulation became unstable. Start it again.');
      draw();
    }
  }

  function slower(): void {
    if (slow || !note) return;
    slow = true;
    note.textContent = 'Too much for this device: it plays in slow motion.';
  }

  function fail(text: string): void {
    stop();
    error = text;
    tell('error');
  }

  function start(s: Sim, scene: SceneData): void {
    sim = s;
    data = scene;
    error = null;
    slow = false;
    behind = 0;
    paused = false;
    speed = 1;
    rest = 0;
    fps = 0;
    center = viewer.modelCenter;
    level();
    build(scene);
    const free = scene.bodies.filter((b) => !b.prop && !scene.bodies[b.root - 1].fixed).sort((a, b) => b.mass - a.mass)[0];
    lead = free ? { body: free.id, from: where(s, free) } : null;
    shifted.set(0, 0, 0);
    showBar(scene);
    viewer.setGrab(down);
    last = performance.now();
    draw();
    frame = requestAnimationFrame(tick);
    tell('running');
  }

  async function open(url: string): Promise<void> {
    stop();
    const mine = ++run;
    d.endOthers(); // the scene starts from the assembled model
    tell('loading');
    try {
      const [mj, r] = await Promise.all([loadEngine(d.wasmUrl), fetch(url, { cache: 'no-store' })]);
      if (!r.ok) throw new Error(`${r.status} ${r.statusText}: ${url}`);
      const scene = (await r.json()) as SceneData;
      if (mine !== run) return;
      // room around the model for what is about to happen
      viewer.viewFrom(viewer.viewDirection().negate(), undefined, 0.7);
      start(new Sim(mj, scene), scene);
    } catch (e) {
      if (mine === run) fail(e instanceof Error ? e.message : String(e));
    }
  }

  async function reset(): Promise<void> {
    const scene = data;
    if (!scene) return;
    stop();
    const mine = ++run;
    const mj = await loadEngine(d.wasmUrl);
    if (mine === run) start(new Sim(mj, scene), scene);
  }

  function stop(): void {
    run++;
    letGo();
    cancelAnimationFrame(frame);
    if (!sim) return;
    sim.free();
    sim = null;
    viewer.setGrab(null);
    hideBar();
    dispose(layer);
    layer = acting = null;
    grid = lead = null;
    if (shifted.lengthSq() > 0) viewer.shiftView(shifted.clone().negate());
    shifted.set(0, 0, 0);
    props = [];
    turn.identity();
    back.identity();
    viewer.setPoses(null);
    viewer.resetBounds();
  }

  // ---- the hand --------------------------------------------------------------------------------------------------------

  const scaled = (v: THREE.Vector3): number[] => v.clone().applyMatrix4(back).divideScalar(MM).toArray();

  function show(e: PointerEvent): void {
    if (!sim) return;
    const n = sim.handForce, box = grab!.target.getBoundingClientRect();
    label.hidden = false;
    label.textContent = n >= 10 ? `${n.toFixed(0)} N` : n >= 0.1 ? `${n.toFixed(1)} N` : `${n.toFixed(3)} N`;
    label.style.transform = `translate(${e.clientX - box.left + 14}px, ${e.clientY - box.top + 10}px)`;
  }

  /** A press on a part takes it; beside the parts it turns the view as always. */
  function down(e: PointerEvent, ray: THREE.Ray, hit: { partId: string; point: THREE.Vector3 } | null): boolean {
    if (!sim || !data || paused) return false;
    let body = hit ? data.bodies.find((b) => b.parts.some((n) => ids.get(n) === hit.partId)) : undefined, point = hit?.point;
    const caster = new THREE.Raycaster(ray.origin, ray.direction);
    const other = caster.intersectObjects(props.filter((p) => p.mesh.visible).map((p) => p.mesh), false)[0];
    if (other && (!point || other.distance < point.distanceTo(ray.origin))) { body = data.bodies[other.object.userData.body - 1]; point = other.point; }
    if (!body || !point || (body.fixed && body.root === body.id)) return false;
    grab = { body: body.id, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(viewer.viewDirection(), point), pointer: e.pointerId, target: e.currentTarget as HTMLElement };
    sim.hand = { body: body.id, at: sim.local(body.id, scaled(point)), to: scaled(point) };
    grab.target.append(label);
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', up, true);
    return true;
  }

  function move(e: PointerEvent): void {
    if (!grab || !sim?.hand || e.pointerId !== grab.pointer) return;
    e.stopPropagation();
    const at = viewer.rayAt(e.clientX, e.clientY).intersectPlane(grab.plane, new THREE.Vector3());
    if (at) sim.hand.to = scaled(at);
    show(e);
  }

  function up(e: PointerEvent): void { if (grab && e.pointerId === grab.pointer) letGo(); }

  function letGo(): void {
    if (sim) sim.hand = null;
    grab = null;
    label.hidden = true;
    label.remove();
    window.removeEventListener('pointermove', move, true);
    window.removeEventListener('pointerup', up, true);
    window.removeEventListener('pointercancel', up, true);
  }

  function ended(): void {
    if (!sim && !data) return;
    stop();
    data = null;
    viewer.setView('fit');
    d.post({ type: 'ext', op: 'try_end' });
  }

  /** Development self test: a real press on a part, a pull by so many pixels, and let go. */
  function selfGrab(part: string, by: number[], ms: number): void {
    const c = data?.bodies.find((b) => b.parts.includes(part));
    if (!c || !sim) return;
    const w = sim.world(c.id, c.com).map((v) => v * MM), p = viewer.screenPoint(w), target = p && document.elementFromPoint(p[0], p[1]);
    if (!p || !target) return;
    const fire = (on: EventTarget, type: string, x: number, y: number, buttons: number) => on.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, button: 0, buttons, bubbles: true, cancelable: true, pointerId: 1, isPrimary: true }));
    fire(target, 'pointerdown', p[0], p[1], 1);
    const t0 = performance.now();
    const go = (now: number) => {
      const s = Math.min((now - t0) / ms, 1);
      fire(window, 'pointermove', p[0] + by[0] * s, p[1] + by[1] * s, 1);
      if (s < 1) requestAnimationFrame(go); else setTimeout(() => fire(window, 'pointerup', p[0] + by[0], p[1] + by[1], 0), ms);
    };
    requestAnimationFrame(go);
  }

  return {
    handle(m) {
      if (m.type !== 'try') return false;
      switch (m.op) {
        case 'start': void open(String(m.url)); break;
        case 'stop': if (sim || data) { stop(); data = null; viewer.setView('fit'); } break;
        case 'press': bar?.querySelector<HTMLButtonElement>(`[data-try="${String(m.button)}"]`)?.click(); break;
        case 'grab': selfGrab(String(m.part), (m.by as number[]) ?? [0, 0], Number(m.ms) || 500); break;
        default: break;
      }
      return true;
    },
    /** A new build: other shapes. The app builds the scene again and starts it. */
    loaded: ended,
    /** Something else takes over the view. */
    interrupted: ended,
    state: () => (data && sim ? { id: data.id, time: +sim.time.toFixed(2), fps: Math.round(fps), slow, paused, grabbed: !!grab, force: +sim.handForce.toFixed(3),
      at: Object.fromEntries(data.bodies.map((b) => [b.name, sim!.world(b.id, b.com).map((v) => +(v * MM).toFixed(1))])) } : null),
  };
}
