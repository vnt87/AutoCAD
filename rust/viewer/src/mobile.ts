// The viewer of the Android app (android/): the same Viewer, Section and Explode tools as the desktop app, in a WebView, without
// the desktop-only parts (markup, measuring, animation, analysis, render jobs, structure tree). The page keeps the ids of
// VIEWER_HTML so the reused tools find their controls; mobile.css hides what this build does not use and turns the
// tool cards into bottom sheets. Kotlin talks to it like the Rust shell does: `window.soma.receive({type: ...})` in,
// `Android.postMessage(json)` out (or `window.ipc.postMessage` in a plain browser, so the page also runs in Chrome).
import type { ViewName } from '../../../app/src/renderer/viewer';
import { Viewer } from '../../../app/src/renderer/viewer';
import { Busy } from '../../../app/src/renderer/busy';
import { ExplodeTool } from '../../../app/src/renderer/explodetool';
import { hydrateIcons } from '../../../app/src/renderer/icons';
import { SectionTool } from '../../../app/src/renderer/sectiontool';
import { ResultLayer, type ResultField } from '../../../app/src/renderer/resultview';
import { $ } from '../../../app/src/renderer/ui';
import type { Projection } from '../../../app/src/shared/settings';
import { VIEWER_HTML } from './dom';
import { installPlan } from './plan';
import { installStress } from './stress';
import { installTry } from './tryit';
import css from './viewer.css';
import mobileCss from './mobile.css';

type Host = { postMessage(s: string): void };
const host = (): Host | undefined => (window as unknown as { Android?: Host }).Android ?? (window as unknown as { ipc?: Host }).ipc;
const post = (m: object): void => { try { host()?.postMessage(JSON.stringify(m)); } catch { /* a plain browser page */ } };

for (const text of [css, mobileCss]) document.head.append(Object.assign(document.createElement('style'), { textContent: text }));
document.title = 'LazyCAD viewer';
document.documentElement.dataset.theme = 'dark';
const mount = document.createElement('div');
mount.id = 'app';
mount.innerHTML = VIEWER_HTML;
document.body.append(mount);
hydrateIcons();

let viewer: Viewer;
try {
  viewer = new Viewer($('viewer'));
} catch (e) {
  post({ type: 'error', message: `WebGL is not available: ${String(e instanceof Error ? e.message : e)}` });
  throw e;
}
viewer.attachCube($('cube-view'));

$('btn-axes').addEventListener('click', () => {
  const on = $('btn-axes').getAttribute('aria-pressed') !== 'true';
  $('btn-axes').setAttribute('aria-pressed', String(on));
  viewer.setAxes(on);
});
document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) => b.addEventListener('click', () => viewer.setView(b.dataset.view as ViewName)));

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
  viewer, busy,
  insert: () => { /* the order text is for an agent's input: not used on the phone */ },
  beforeOn: () => { if (sectionTool.state().active) sectionTool.setActive(false); report(); }, // one tool at a time: the screen is small
  settled: () => sectionTool.refresh(),
});

// The tools of the desktop viewer (ROADMAP-2.0 Stage 6): the same modules, their forms are native sheets
const result = new ResultLayer(viewer);
/** One thing at a time in the view. `keep` names the tool that is about to start. */
function endOthers(keep?: 'plan' | 'try' | 'result'): void {
  if (sectionTool.state().active) sectionTool.setActive(false);
  if (explodeTool.isActive) explodeTool.setActive(false, false);
  if (keep !== 'result' && result.active) result.hide();
  if (keep !== 'plan') plan.interrupted();
  if (keep !== 'try') tryit.interrupted();
}
const stress = installStress({ viewer, post, endOthers: () => endOthers() });
const plan = installPlan({ viewer, post, endOthers: () => endOthers('plan') });
const tryit = installTry({ viewer, post, endOthers: () => endOthers('try'), wasmUrl: new URL('viewer/mujoco.wasm.bin', location.href).href });

/** The colored result of a stress test instead of the model, and what the sheet needs to explain the colors. */
async function showResult(url: string): Promise<void> {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    stress.clear();
    endOthers('result');
    await result.show(await r.arrayBuffer());
    reportResult();
  } catch (e) { post({ type: 'error', message: String(e instanceof Error ? e.message : e) }); }
}
function reportResult(): void {
  const v = result.view;
  post({ type: 'result', field: result.field, scale: result.scale, shown: !!v, range: v?.range ?? null, unit: v?.unit ?? '',
    fields: (['value', 'stress', 'disp'] as ResultField[]).filter((f) => result.available(f)) });
}

async function loadGlb(glb: ArrayBuffer, label: string): Promise<void> {
  if (result.active) result.hide();
  await viewer.load(glb);
  stress.loaded(); plan.loaded(); tryit.loaded();
  post({ type: 'loaded', label, parts: viewer.partList().map((r) => r.name) });
}
async function load(url: string): Promise<void> {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    await loadGlb(await r.arrayBuffer(), url);
  } catch (e) { post({ type: 'error', message: String(e instanceof Error ? e.message : e) }); }
}

/** Waits until `ok()` holds (the exploded view prepares in the background), at most `ms`. */
const until = (ok: () => boolean, ms = 20000) => new Promise<boolean>((done) => {
  const t0 = performance.now();
  (function tick() { if (ok()) done(true); else if (performance.now() - t0 > ms) done(false); else setTimeout(tick, 50); })();
});
const fire = (el: HTMLInputElement, value: number) => { el.value = String(value); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };

/** What the native sheets show: the section's axis, range and value in mm, the explode amount. */
function state(): object {
  const sec = sectionTool.state();
  const span = sec.range[1] - sec.range[0];
  return {
    section: { enabled: sec.active, axis: sec.axis, flip: sec.flipped, min: sec.range[0], max: sec.range[1], shown: sec.shown,
      offset: span > 0 && sec.shown !== null ? (sec.shown - sec.range[0]) / span : 0.5 },
    explode: { enabled: explodeTool.isActive, shown: explodeTool.state().shown },
    parts: viewer.partList().length,
  };
}
const report = (): void => post({ type: 'state', ...state() });

type Section = { enabled?: boolean; axis?: string; offset?: number; flip?: boolean };
function applySection(s: Section): void {
  if (s.enabled === false) { sectionTool.setActive(false); report(); return; }
  if (explodeTool.isActive) explodeTool.setActive(false, false);
  if (!sectionTool.state().active) sectionTool.setActive(true);
  if (s.axis && ['x', 'y', 'z'].includes(s.axis)) $('section-axes').querySelector<HTMLButtonElement>(`[data-axis="${s.axis}"]`)?.click();
  if (s.flip !== undefined && sectionTool.state().flipped !== !!s.flip) $('btn-section-flip').click();
  if (s.offset !== undefined) {
    const r = $<HTMLInputElement>('section-range');
    fire(r, Number(r.min) + Math.max(0, Math.min(1, s.offset)) * (Number(r.max) - Number(r.min)));
  }
  report();
}
async function applyExplode(amount: number): Promise<void> {
  const a = Math.max(0, Math.min(1, Number(amount) || 0));
  if (a === 0) { explodeTool.setActive(false); report(); return; }
  if (!explodeTool.isActive) explodeTool.setActive(true);
  if (await until(() => !$('explode-card').hidden)) fire($<HTMLInputElement>('explode-range'), Math.round(a * 100));
  report();
}

type Message = { type: string } & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
(window as unknown as { soma: object }).soma = {
  receive(m: Message): void {
    if (stress.handle(m) || plan.handle(m) || tryit.handle(m)) return;
    switch (m.type) {
      case 'result': void showResult(m.url); break;
      case 'resultField': result.setDisplay(m.field as ResultField, null); reportResult(); viewer.redraw(); break;
      case 'resultHide': if (result.active) { result.hide(); viewer.redraw(); } break;
      case 'load': void load(m.url); break;
      case 'fit': viewer.setView('fit'); break;
      case 'view': viewer.setView(m.name as ViewName); break;
      case 'display': {
        const d = m.display ?? {};
        if ('edges' in d) viewer.setEdges(!!d.edges);
        if ('wireframe' in d) viewer.setWireframe(!!d.wireframe);
        if ('transparent' in d) viewer.setGhost(!!d.transparent);
        if (d.projection) viewer.setProjection(d.projection as Projection);
        break;
      }
      case 'section': applySection(m.section ?? {}); break;
      case 'explode': void applyExplode(m.amount); break;
      case 'look': $('btn-section-look').click(); break;
      case 'trails': $('btn-explode-trails').click(); break;
      case 'explodeFit': $('btn-explode-fit').click(); break;
      case 'state': report(); break;
      default: post({ type: 'error', message: `unknown message ${m.type}` });
    }
  },
  stats: () => ({ ...state(), stress: stress.state(), plan: plan.state(), tryit: tryit.state(), result: result.active }),
};
window.addEventListener('error', (e) => post({ type: 'error', message: String(e.message) }));
post({ type: 'ready' });
