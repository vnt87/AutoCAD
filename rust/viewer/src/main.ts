// The viewer of the Rust app (ADR-008): the Electron app's viewer, view cube, tools and markup, reused from
// app/src/renderer, in the webview. This file is the shim around them: it builds the page (dom.ts), wires the controls the
// way app/src/renderer/main.ts does, and speaks the protocol of rust/app/src/viewer.rs. Rust talks to it through
// `window.soma.receive(message)` ({type: ...}) and hears back through `window.ipc.postMessage(json)`.
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { NAV_PRESETS, type NavPreset, type Projection } from '../../../app/src/shared/settings';
import { Busy } from '../../../app/src/renderer/busy';
import { ExplodeTool } from '../../../app/src/renderer/explodetool';
import { hydrateIcons } from '../../../app/src/renderer/icons';
import { Markup } from '../../../app/src/renderer/markup';
import { SectionTool } from '../../../app/src/renderer/sectiontool';
import { StructureTree } from '../../../app/src/renderer/tree';
import { $, makeCardsDraggable, menus, toast } from '../../../app/src/renderer/ui';
import { Viewer, type PickResult, type ViewName } from '../../../app/src/renderer/viewer';
import { VIEWER_HTML } from './dom';
import { setLanguage } from './i18n';
import { installExtras } from './extras';
import { installBed, type BedMessage } from './bed';
import { installStress } from './stress';
import { installPlan } from './plan';
import { installTry } from './tryit';
import { installDirect } from './direct';
import { installSketch } from './sketch';
import { installPanels } from './panels';
import { installOverlays } from './anim';
import { installRender } from './render';
import { createViewerSafely, installTools } from './tools2';
import css from './viewer.css';
import extra from './viewer-extra.css';

const post = (m: object): void => { try { (window as unknown as { ipc?: { postMessage(s: string): void } }).ipc?.postMessage(JSON.stringify(m)); } catch { /* no host: a plain browser page */ } };

// The page: styles, then the markup of the Electron viewer
for (const text of [css, extra]) document.head.append(Object.assign(document.createElement('style'), { textContent: text }));
document.title = 'LazyCAD viewer';
const mount = document.createElement('div');
mount.id = 'app';
mount.innerHTML = VIEWER_HTML;
document.body.append(mount);
hydrateIcons();

const viewer = createViewerSafely($('viewer'), () => new Viewer($('viewer')), post);
viewer.attachCube($('cube-view'));

// ---- display, views and the Display menu (as in app/src/renderer/main.ts) -----------------------------------------

function setAxes(on: boolean): void {
  $('btn-axes').setAttribute('aria-pressed', String(on));
  document.querySelector('[data-display="axes"]')?.setAttribute('aria-checked', String(on));
  viewer.setAxes(on);
}
const setCheck = (key: string, on: boolean): void => document.querySelector(`[data-display="${key}"]`)?.setAttribute('aria-checked', String(on));
$('btn-display').addEventListener('click', () => menus.toggle($('menu-display'), $('btn-display'), 'beside'));
$('btn-axes').addEventListener('click', () => setAxes($('btn-axes').getAttribute('aria-pressed') !== 'true'));
document.querySelectorAll<HTMLButtonElement>('[data-display]').forEach((b) => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-checked') !== 'true';
  b.setAttribute('aria-checked', String(on));
  if (b.dataset.display === 'edges') viewer.setEdges(on);
  else if (b.dataset.display === 'wire') viewer.setWireframe(on);
  else if (b.dataset.display === 'axes') setAxes(on);
  else viewer.setGhost(on);
}));
document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) => b.addEventListener('click', () => viewer.setView(b.dataset.view as ViewName)));

// ---- tools ---------------------------------------------------------------------------------------------------------

const busy = new Busy();
const sectionTool = new SectionTool({
  card: $('section-card'), button: $<HTMLButtonElement>('btn-section'), close: $<HTMLButtonElement>('btn-section-close'),
  axes: $('section-axes'), label: $('section-label'), range: $<HTMLInputElement>('section-range'), value: $<HTMLInputElement>('section-value'), unit: $('section-unit'),
  hint: $('section-hint'), flip: $<HTMLButtonElement>('btn-section-flip'), look: $<HTMLButtonElement>('btn-section-look'),
}, { viewer });

const explodeTool = new ExplodeTool({
  card: $('explode-card'), button: $<HTMLButtonElement>('btn-explode'), close: $<HTMLButtonElement>('btn-explode-close'),
  range: $<HTMLInputElement>('explode-range'), value: $('explode-value'), hint: $('explode-hint'),
  trails: $<HTMLButtonElement>('btn-explode-trails'), fit: $<HTMLButtonElement>('btn-explode-fit'), viewerEl: $('viewer'),
  back: $<HTMLButtonElement>('btn-explode-back'), play: $<HTMLButtonElement>('btn-explode-play'), next: $<HTMLButtonElement>('btn-explode-next'),
  step: $('explode-step'), send: $<HTMLButtonElement>('btn-explode-agent'),
}, {
  viewer,
  busy,
  // The order text is for the agent's input, which the Rust shell owns: the viewer reports it, the shell decides
  insert: (text) => post({ type: 'insert', text }),
  beforeOn: () => extras.stopMeasure(), // measuring and exploding need the model alone: one at a time
  settled: () => sectionTool.refresh(), // the range of the section slider follows the moved parts
});

const markup = new Markup({
  viewer: $('viewer'), layer: $('markup'), canvas: $<HTMLCanvasElement>('mark-canvas'), text: $<HTMLInputElement>('mark-text'),
  hint: $('mark-hint'), tools: $('mark-tools'), undo: $<HTMLButtonElement>('btn-mark-undo'), del: $<HTMLButtonElement>('btn-mark-delete'),
  blank: $<HTMLButtonElement>('btn-mark-blank'), grid: $<HTMLButtonElement>('btn-mark-grid'), colorBtn: $<HTMLButtonElement>('btn-mark-color'), colorSwatch: $('mark-color-sw'),
  palette: $('menu-mark-color'), custom: $<HTMLInputElement>('mark-color-custom'),
});

function startMarkup(): void {
  if (markup.active) return;
  menus.close();
  markup.open(viewer.partList().length ? viewer.snapshot() : null);
}
async function sendMarkup(): Promise<void> {
  try {
    const bytes = await markup.image();
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    post({ type: 'markup_png', data: `data:image/png;base64,${btoa(bin)}` });
    markup.close();
  } catch (e) { toast(String(e instanceof Error ? e.message : e), 'error'); }
}
$('btn-mark').addEventListener('click', () => startMarkup());
$('btn-mark-cancel').addEventListener('click', () => markup.close());
$('btn-mark-send').addEventListener('click', () => void sendMarkup());

// ---- structure tree and selection ---------------------------------------------------------------------------------

let picked: string[] = [];
const nameOf = (id: string) => viewer.partList().find((p) => p.id === id)?.name ?? id;
function setPicked(ids: string[], primary: string | null, pick: PickResult | null = null): void {
  picked = [...new Set(ids)];
  const main = primary && picked.includes(primary) ? primary : picked.at(-1) ?? null;
  viewer.setSelection(picked, main);
  tree.select(picked);
  extras.selectionChanged(picked, main, main === primary ? pick : null);
  tools.selectionChanged(picked);
  post({ type: 'pick', name: main ? nameOf(main) : null });
}
const tree = new StructureTree($('tree'), {
  select: (s) => {
    if (s.how === 'replace') setPicked([s.id], s.id);
    else if (s.how === 'range') setPicked(s.ids, s.id);
    else { const out = picked.includes(s.id); setPicked(out ? picked.filter((x) => x !== s.id) : [...picked, s.id], out ? null : s.id); }
  },
  setVisible: (ids, on) => viewer.setVisible(ids, on),
  isVisible: (id) => viewer.isVisible(id),
  setGhost: (ids, on) => viewer.setGhosted(ids, on),
  isGhost: (id) => viewer.isGhosted(id),
  showAll: () => viewer.showAll(),
  context: (id, x, y) => extras.partMenu(id, x, y),
  groupContext: (ids, name, x, y) => extras.groupMenu(ids, name, x, y),
  updateComponents: (name) => post({ type: 'ext', op: 'update_components', name }),
  resized: () => fitDock(),
});
tree.setTitle('Model');

// Measure, selection card, context menus, build error card and banners (extras.ts)
const extras = installExtras({
  viewer, tree, post,
  picked: () => picked,
  setPicked: (ids, primary) => setPicked(ids, primary),
  stopExplode: () => { if (explodeTool.isActive) explodeTool.setActive(false, false); },
  markupActive: () => markup.active,
});

// The cards can be dragged by their header out of the stack, as in the Electron app; a double-click puts one back.
// The clamp here is the webview itself: the side columns are native GPUI panels outside the webview (ADR-008), so a
// card stays within the viewer area and cannot rest over them.
makeCardsDraggable($('cards'), $('viewer'));

/** The tools in the middle make room for the tree and shrink to icons when it gets tight (as renderer/main.ts fitDock). */
function fitDock(): void {
  const dock = $('dock'), vtop = $('vtop');
  $('tree-space').style.width = `${$('tree').offsetWidth}px`;
  dock.classList.remove('compact');
  const room = vtop.clientWidth - $('tree-space').offsetWidth - vtop.querySelector<HTMLElement>('.cubespace')!.offsetWidth - 3 * 12;
  dock.classList.toggle('compact', dock.scrollWidth > room);
}
new ResizeObserver(() => fitDock()).observe($('viewer'));

viewer.onPick = (r, mods) => {
  if (!(mods.shift || mods.ctrl)) { setPicked(r ? [r.partId] : [], r?.partId ?? null, r); return; }
  if (!r) return;
  if (mods.ctrl && picked.includes(r.partId)) { const rest = picked.filter((x) => x !== r.partId); setPicked(rest, rest.at(-1) ?? null); return; }
  setPicked([...picked, r.partId], r.partId, r);
};
viewer.onContext = (id, x, y) => extras.contextAt(id, x, y);
viewer.onBox = (ids, add) => setPicked(add ? [...picked, ...ids] : ids, ids.at(-1) ?? null);

// ---- loading ------------------------------------------------------------------------------------------------------

/** The part rows of the tree and the names Rust knows (the tree shows ids, Rust speaks names). */
function afterLoad(label: string): void {
  const rows = viewer.partList();
  picked = picked.filter((id) => rows.some((r) => r.id === id));
  tree.set(rows, picked);
  fitDock();
  extras.afterLoad();
  // The extent of the whole model from the parts' boxes in the assembled position
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  const box = viewer.explodeParts();
  for (const p of box) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p.min[i]); hi[i] = Math.max(hi[i], p.max[i]); }
  const size = box.length ? hi.map((h, i) => h - lo[i]) : [0, 0, 0];
  post({ type: 'loaded', label, parts: rows.map((r) => r.name), size });
}

async function loadGlb(glb: ArrayBuffer, label: string): Promise<void> {
  await viewer.load(glb);
  afterLoad(label);
  overlays.modelChanged();
  plan.loaded();
  tryit.loaded();
  direct.loaded();
  sketch.loaded();
}

async function load(url: string): Promise<boolean> {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}: ${url}`);
    await loadGlb(await r.arrayBuffer(), url);
    return true;
  } catch (e) { post({ type: 'error', message: String(e instanceof Error ? e.message : e) }); return false; }
}

/**
 * A small demo so an empty project still shows something working. The viewer reads GLBs with the build's part metadata
 * (`extras.soma`), so the demo is written as one with GLTFExporter and goes the same way in as a built model.
 */
async function demo(): Promise<void> {
  const g = new THREE.Group();
  const part = (i: number, name: string, role: string, w: number, d: number, h: number, x: number, y: number, z: number, color: number) => {
    const grp = new THREE.Group();
    grp.name = name;
    grp.userData.soma = { partId: `${i}:${name}`, name, role, faces: [] };
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), new THREE.MeshStandardMaterial({ color, metalness: 0.1, roughness: 0.6 }));
    mesh.name = name;
    mesh.position.set(x, y, z);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 30), new THREE.LineBasicMaterial({ color: 0x202020 }));
    edges.position.copy(mesh.position);
    grp.add(mesh, edges);
    g.add(grp);
  };
  part(0, 'base', 'part', 40, 30, 10, 0, 0, 5, 0xb8bcc4);
  part(1, 'column', 'part', 10, 10, 20, 0, 0, 20, 0x9aa6c8);
  part(2, 'cap', 'part', 40, 30, 4, 0, 0, 32, 0xc9a56a);
  const glb = await new Promise<ArrayBuffer>((ok, fail) => new GLTFExporter().parse(g, (r) => ok(r as ArrayBuffer), fail, { binary: true }));
  await loadGlb(glb, 'demo');
}

// ---- messages from Rust --------------------------------------------------------------------------------------------

const presetOf = (bindings: unknown): NavPreset => {
  const key = JSON.stringify(bindings);
  const norm = (b: { mod: string; button: string; action: string }[]) => JSON.stringify(b.map(({ mod, button, action }) => ({ mod, button, action })));
  return NAV_PRESETS.find((p) => norm(p.bindings) === key)?.id ?? 'soma';
};

/** Waits until `ok()` holds (the exploded view prepares in the background), at most `ms`. */
const until = (ok: () => boolean, ms = 20000) => new Promise<boolean>((done) => {
  const t0 = performance.now();
  (function tick() { if (ok()) done(true); else if (performance.now() - t0 > ms) done(false); else setTimeout(tick, 50); })();
});
const fire = (el: HTMLInputElement, value: number) => { el.value = String(value); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };

type Section = { enabled?: boolean; axis?: string; offset?: number; flip?: boolean };
function applySection(s: Section): void {
  if (s.enabled === false) { sectionTool.setActive(false); return; }
  sectionTool.setActive(true);
  if (s.axis && ['x', 'y', 'z'].includes(s.axis)) $(`section-axes`).querySelector<HTMLButtonElement>(`[data-axis="${s.axis}"]`)?.click();
  if (s.flip !== undefined && sectionTool.state().flipped !== !!s.flip) $('btn-section-flip').click();
  if (s.offset !== undefined) {
    const r = $<HTMLInputElement>('section-range');
    fire(r, Number(r.min) + Math.max(0, Math.min(1, s.offset)) * (Number(r.max) - Number(r.min)));
  }
}

/** The amount Rust last asked for. The tool gets there after its background preparation, `explodeShown` is where it is now. */
let wantedExplode = 0;
async function applyExplode(amount: number): Promise<void> {
  const a = Math.max(0, Math.min(1, Number(amount) || 0));
  wantedExplode = a;
  if (a === 0) { explodeTool.setActive(false); return; }
  if (!explodeTool.isActive) explodeTool.setActive(true);
  if (!(await until(() => !$('explode-card').hidden))) return;
  fire($<HTMLInputElement>('explode-range'), Math.round(a * 100));
}

/** Markup without a mouse, for the self test: one stroke, sent at once. */
async function markupDemo(): Promise<void> {
  startMarkup();
  const m = markup as unknown as { shapes: object[]; draw(): void };
  m.shapes.push({ id: 1, tool: 'pen', color: '#f0524d', pts: [[-90, -40], [0, 40], [90, -20]], x: 120, y: 90, rot: 0, sx: 1, sy: 1 });
  m.draw();
  await sendMarkup();
}

/**
 * Drag without a mouse, for the self test: the section card goes by its header, stays where it is dropped and goes
 * back into the stack with a double-click (makeCardsDraggable in ui.ts). A former drag does not matter: the card is
 * put back first, then the drag is measured against that place. In a narrow viewer the card fills the stack width,
 * so the drag goes as far as the room the clamp allows and the report says how much room there was.
 */
async function cardsDemo(): Promise<void> {
  const card = $('section-card');
  sectionTool.setActive(true);
  await new Promise((r) => setTimeout(r, 150)); // the card shows and lays out
  const hd = card.querySelector('.mc-hd') as HTMLElement;
  hd.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  const b = card.getBoundingClientRect();
  const v = $('viewer').getBoundingClientRect();
  const M = 8; // the margin the clamp keeps (ui.ts)
  const roomX = Math.max(0, v.right - M - b.width - b.left);
  const roomY = Math.max(0, b.top - (v.top + M));
  const dx = Math.min(90, roomX), dy = -Math.min(60, roomY);
  const x = b.left + 60, y = b.top + b.height / 2;
  const fire = (type: string, cx: number, cy: number) =>
    hd.dispatchEvent(new PointerEvent(type, { clientX: cx, clientY: cy, bubbles: true, cancelable: true, button: 0, buttons: 1, pointerId: 7, isPrimary: true }));
  fire('pointerdown', x, y);
  fire('pointermove', x + dx, y + dy);
  fire('pointerup', x + dx, y + dy);
  const a = card.getBoundingClientRect();
  hd.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  const back = card.getBoundingClientRect();
  const r1 = (n: number) => Math.round(n);
  post({
    type: 'ext', op: 'cards_demo',
    ok: r1(a.left - b.left) === r1(dx) && r1(a.top - b.top) === r1(dy)
      && r1(back.left - b.left) === 0 && r1(back.top - b.top) === 0 && card.style.transform === '',
    moved: { left: r1(a.left - b.left), top: r1(a.top - b.top) },
    want: { left: r1(dx), top: r1(dy) },
    viewer: { width: r1(v.width), height: r1(v.height) },
    back: { left: r1(back.left - b.left), top: r1(back.top - b.top) },
  });
  sectionTool.setActive(false);
}

function stats() {
  const rows = viewer.partList();
  const ex = viewer.explodeState();
  const v = viewer.viewState();
  const sec = sectionTool.state();
  return {
    markup: markup.active, markupStrokes: markup.state().shapes.length,
    section: { enabled: sec.active, axis: sec.axis, offset: sec.range[1] > sec.range[0] && sec.shown !== null ? (sec.shown - sec.range[0]) / (sec.range[1] - sec.range[0]) : null, flip: sec.flipped },
    explode: wantedExplode, explodeShown: explodeTool.state().shown, explodeActive: explodeTool.isActive,
    parts: rows.map((r) => [r.name, viewer.isVisible(r.id), ex.offsets[r.id] ?? [0, 0, 0]]),
    meshes: rows.length, camera: v.dir.map((d) => d * v.dist).map((c, i) => c + v.target[i]), edges: true,
    bed: bed.state(), stress: stress.state(), plan: plan.state(), tryit: tryit.state(), direct: direct.state(), sketch: sketch.state(), projection: viewer.projection, selection: viewer.selectionIds, tree: tree.names(),
  };
}

// Animation playback and analysis results (anim.ts): they end explode and section first, both need the assembled position
const overlays = installOverlays({
  viewer, mount: $('viewer'), post,
  beforeOn: () => { if (explodeTool.isActive) explodeTool.setActive(false, false); if (sectionTool.state().active) sectionTool.setActive(false); },
  fetchBinary: async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${r.statusText}: ${url}`); return r.arrayBuffer(); },
});

/** Every tool that changes how the model is shown is ended: something else is about to be shown. */
function endOthers(): void { extras.stopMeasure(); if (explodeTool.isActive) explodeTool.setActive(false, false); if (sectionTool.state().active && !sectionTool.fromDrawing) sectionTool.setActive(false); overlays.handle({ type: 'anim_hide' }); overlays.handle({ type: 'result_hide' }); }

// Tree components and F3, Export this part, the drawing in 3D, the video player (tools2.ts)
const tools = installTools({
  viewer, tree, section: sectionTool, post,
  endOthers,
  markupActive: () => markup.active,
});

// The plate of the Make panel on the chosen printer's bed (bed.ts)
const bed = installBed({ viewer, load, endOthers });

// The faces of a stress test and the footprint of "Does it stand?" (stress.ts)
const stress = installStress({ viewer, post, endOthers });

// A step of the build plan: what is there so far, the new parts in color (plan.ts)
const plan = installPlan({ viewer, post, endOthers });

// The model with physics (tryit.ts)
const tryit = installTry({ viewer, post, endOthers: () => { plan.interrupted(); endOthers(); }, wasmUrl: new URL('/mujoco.wasm.gz', location.href).href });

/** The model is shown exploded, animated, colored or not at all: nothing that belongs to a face fits then. */
const elsewhere = (): boolean => { const o = overlays.state() as { anim: { active: boolean }; result: { active: boolean } }; return o.anim.active || o.result.active || explodeTool.isActive || viewer.modelIsHidden || !!tryit.state() || !!plan.state() || !!bed.state(); };

// Edit by hand: drawing on a flat face (sketch.ts)
const sketch = installSketch({
  viewer, post,
  endOthers: () => { plan.interrupted(); tryit.interrupted(); soma.receive({ type: 'direct', op: 'pin', on: false }); extras.stopMeasure(); if (explodeTool.isActive) explodeTool.setActive(false, false); if (sectionTool.state().active) sectionTool.setActive(false); overlays.handle({ type: 'anim_hide' }); },
  busy: elsewhere,
  reselect: (none) => { if (none) setPicked([], null); },
});

// Handles on the faces that follow a parameter, and change pins (direct.ts)
const direct = installDirect({
  viewer, post,
  endOthers: () => { sketch.interrupted(); plan.interrupted(); tryit.interrupted(); extras.stopMeasure(); if (explodeTool.isActive) explodeTool.setActive(false, false); overlays.handle({ type: 'anim_hide' }); },
  busy: () => elsewhere() || sketch.active(),
  reselect: (none) => { if (none) setPicked([], null); else viewer.setSelection(picked, picked.at(-1) ?? null); },
});

// The cards of the tools as native panels of the app (panels.ts, rust/app/src/app/floating.rs)
const nativePanels = installPanels(post);

// `soma render`: pictures from a hidden second viewer (render.ts)
const renderJobs = installRender({ post, fetchBinary: async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${r.statusText}: ${url}`); return r.arrayBuffer(); } });

type Message = { type: string } & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const soma = {
  receive(m: Message): void {
    if (m.type === 'bed' || m.type === 'anim_show' || m.type === 'result_show') plan.interrupted();
    if (['bed', 'anim_show', 'result_show', 'plan', 'explode', 'section'].includes(m.type)) tryit.interrupted();
    switch (m.type) {
      case 'load': bed.clear(); void load(m.url); break;
      case 'bed': void bed.show(m as unknown as BedMessage); break;
      case 'demo': bed.clear(); void demo(); break;
      case 'fit': viewer.setView('fit'); break;
      case 'appearance':
        // dark or light, English or Vietnamese: the CSS follows data-theme at once, the three.js scene is transparent over it
        document.documentElement.dataset.theme = m.theme === 'light' ? 'light' : 'dark';
        setLanguage(m.lang === 'vi' ? 'vi' : 'en');
        viewer.requestRender();
        break;
      case 'view': viewer.setView(m.name as ViewName); break;
      case 'title': tree.setTitle(String(m.name ?? 'Model')); break;
      case 'display': {
        const d = m.display ?? {};
        if ('edges' in d) { viewer.setEdges(!!d.edges); setCheck('edges', !!d.edges); }
        if ('wireframe' in d) { viewer.setWireframe(!!d.wireframe); setCheck('wire', !!d.wireframe); }
        if ('transparent' in d) { viewer.setGhost(!!d.transparent); setCheck('ghost', !!d.transparent); }
        if ('axes' in d) setAxes(!!d.axes);
        if (d.projection) viewer.setProjection(d.projection as Projection);
        break;
      }
      case 'navigation': viewer.setNavigation(m.preset && NAV_PRESETS.some((p) => p.id === m.preset) ? m.preset : presetOf(m.bindings), !!m.invertZoom); break;
      case 'markup': if (m.on) startMarkup(); else markup.close(); break;
      case 'markup_demo': void markupDemo(); break;
      case 'cards_demo': void cardsDemo(); break;
      // Development self test of the native panels: pick the first part, or put the measure tool on (floating.rs)
      case 'panels_demo': {
        const first = viewer.partList()[0];
        if (m.what === 'pick' && first) setPicked([first.id], first.id);
        else if (m.what === 'measure') document.getElementById('btn-measure')?.click();
        break;
      }
      // The app draws the cards of the tools itself: these stay as hidden controls the native panels press
      case 'native_panels': document.body.classList.toggle('native-panels', !!m.on); nativePanels.resend(); break;
      case 'stats': post({ type: 'stats', stats: stats() }); break;
      // `screenshot` of an external agent: the 3D view as the person sees it (the shell adds the window's state)
      case 'capture': {
        try {
          const c = viewer.snapshot();
          let out = c;
          if (c.width > 1600) { // a high-resolution screen gives more pixels than an agent needs, and it is slow to send
            out = document.createElement('canvas');
            out.width = 1600; out.height = Math.round(c.height * 1600 / c.width);
            out.getContext('2d')!.drawImage(c, 0, 0, out.width, out.height);
          }
          post({ type: 'ext', op: 'capture_done', rid: m.rid, data: out.toDataURL('image/png'), width: out.width, height: out.height });
        } catch (e) { post({ type: 'ext', op: 'capture_done', rid: m.rid, error: String(e instanceof Error ? e.message : e) }); }
        break;
      }
      case 'section': applySection(m.section ?? {}); break;
      case 'explode': void applyExplode(m.amount); break;
      case 'visibility': { const ids = viewer.partList().filter((p) => p.name === m.name).map((p) => p.id); viewer.setVisible(ids, !!m.visible); tree.render(); break; }
      default: if (!nativePanels.handle(m) && !renderJobs.handle(m) && !overlays.handle(m) && !tools.handle(m) && !stress.handle(m) && !plan.handle(m) && !tryit.handle(m) && !direct.handle(m) && !sketch.handle(m) && !extras.receive(m)) post({ type: 'error', message: `unknown message ${m.type}` });
    }
  },
  stats,
  measure: extras.measure, // what the reused measure tool calls (extras.ts)
  extras: () => extras.state(),
  overlays: () => overlays.state(),
};
(window as unknown as { soma: typeof soma }).soma = soma;

// Window shortcuts while the webview has the focus: GPUI never sees these keys, so they go to the app (shortcuts.rs, `key_from_viewer`).
// F3 (the tree) is handled in tools2.ts. Not forwarded from a field: typing keeps its keys.
window.addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable=true]')) return;
  const mod = e.ctrlKey || e.metaKey;
  let key = '';
  if (e.key === 'F1' && !mod && !e.altKey) key = 'f1';
  else if (mod && !e.altKey && ['1', '2', '3'].includes(e.key) && !e.shiftKey) key = `mod-${e.key}`;
  else if (mod && !e.altKey && e.key.toLowerCase() === 's') key = e.shiftKey ? 'mod-shift-s' : 'mod-s';
  if (!key) return;
  e.preventDefault();
  post({ type: 'ext', op: 'key', key });
});

window.addEventListener('error', (e) => post({ type: 'error', message: String(e.message) }));
post({ type: 'ready' });
