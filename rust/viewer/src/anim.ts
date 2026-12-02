// Animation playback and analysis results in the viewer of the Rust app (E58, E82). The Electron app does this in
// animtool.ts and resulttool.ts, which are tied to its page; this is the same behavior on top of the same data classes
// (AnimData, ResultLayer, paintOverlay) with the bars it needs built here. Rust drives it with `{type: 'anim_*'}` and
// `{type: 'result_*'}` messages and hears back `anim_state`, `result_state` and `result_probe`, so the side panels in the
// GPUI shell show the list, the steps and the report while the picture and the playback stay in the webview.
import * as THREE from 'three';
import { AnimData, type AnimFrame } from '../../../app/src/renderer/animdata';
import { icon } from '../../../app/src/renderer/icons';
import { ResultLayer, type ResultField, type ResultProbe } from '../../../app/src/renderer/resultview';
import { el } from '../../../app/src/renderer/ui';
import type { Viewer } from '../../../app/src/renderer/viewer';
import css from './anim.css';
import { paintOverlay, resultColor } from './overlay';

type Message = { type: string } & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export interface OverlayDeps {
  viewer: Viewer;
  /** The `#viewer` element: the bars and the tip live inside it. */
  mount: HTMLElement;
  post(m: object): void;
  /** Explode and section both need the assembled position: end them before an animation or a result takes over. */
  beforeOn(): void;
  /** The part names the animation moves are the model's names; the viewer keys parts by id. */
  fetchBinary(url: string): Promise<ArrayBuffer>;
}

/** The steps of an animation for the panel: the subtitles a person can read, else the flow from the file. */
export function stepsOf(data: AnimData): { start: number; end: number; text: string }[] {
  const caps = (data.meta.captions ?? []).filter((c) => c.text);
  if (caps.length) return caps;
  return (data.meta.steps ?? []).filter((x) => !/^(Pause|Title|Caption|Label)/.test(x.text));
}

const FIELD_LABEL: Record<ResultField, string> = { value: 'Safety factor', stress: 'Stress', disp: 'Displacement', press: 'Contact' };
const MM_PER_INCH = 25.4;

export function installOverlays(d: OverlayDeps): { handle(m: Message): boolean; modelChanged(): void; state(): object } {
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  const { viewer, mount, post } = d;

  // ---- animation ------------------------------------------------------------------------------------------------
  const animBar = el('div', { className: 'float tbar', hidden: true, ariaLabel: 'Animation' });
  animBar.setAttribute('role', 'toolbar');
  const aPlay = el('button', { className: 'play', title: 'Play (Space)' });
  const aTime = el('span', { className: 'tm' });
  const aRange = el('input', { type: 'range', min: '0', max: '1', step: '0.01', value: '0' });
  aRange.setAttribute('aria-label', 'Time in the animation');
  const aTicks = el('div', { className: 'ticks' });
  const aTotal = el('span', { className: 'tm' });
  const aSpeed = el('select', { className: 'sel', title: 'Speed' });
  for (const [v, t] of [['0.25', '0.25×'], ['0.5', '0.5×'], ['1', '1×'], ['2', '2×']]) aSpeed.append(new Option(t, v, false, v === '1'));
  const tgl = (name: string, ic: string, title: string, on: boolean) => {
    const b = el('button', { className: 'tgl', title }, icon(ic, 14, 1.9), name);
    b.setAttribute('aria-pressed', String(on));
    return b;
  };
  const aFollow = tgl('Camera', 'camera', "Follow the animation's camera. Off: rotate freely, the parts still move", true);
  const aLoop = tgl('Loop', 'loop', 'Start over at the end', false);
  const aTexts = tgl('Texts', 'text', 'Show titles, subtitles and labels of the animation', true);
  const aClose = el('button', { className: 'ibtn s', title: 'Close the animation and show the model', ariaLabel: 'Close the animation' }, icon('x', 15, 2));
  animBar.append(aPlay, aTime, el('div', { className: 'scrub' }, aRange, aTicks), aTotal, el('span', { className: 'vsep' }), aSpeed, aFollow, aLoop, aTexts, el('span', { className: 'vsep' }), aClose);

  let anim: { id: string; name: string; data: AnimData } | null = null;
  let animActive = false;
  let t = 0, playing = false, raf = 0, last = 0, follow = true, loop = false, texts = true, loading = 0, lastPost = 0;

  const animState = () => ({
    type: 'anim_state', active: animActive, id: anim?.id ?? null, name: anim?.name ?? null, t: +t.toFixed(3), duration: anim?.data.duration ?? 0,
    playing, follow, loop, texts, speed: Number(aSpeed.value || 1), steps: anim ? stepsOf(anim.data) : [],
    stepsFromSubtitles: anim ? (anim.data.meta.captions ?? []).some((c) => c.text) : false,
  });
  const postAnim = (force = true) => {
    const now = performance.now();
    if (!force && now - lastPost < 120) return;
    lastPost = now;
    post(animState());
  };
  const renderPlay = () => {
    aPlay.replaceChildren(icon(playing ? 'pause' : 'play', 16, 2.2));
    aPlay.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    aPlay.title = playing ? 'Pause (Space)' : 'Play (Space)';
  };
  const paintTexts = (f: AnimFrame) => {
    if (!texts) { viewer.setPainter(null); return; }
    viewer.setPainter((g, w, h, project) => paintOverlay(g, w, h, {
      caption: f.caption, title: f.title,
      // The play bar sits at the bottom: subtitles above it, as in the Electron viewer
      captionLift: (animBar.offsetHeight + 34) * (w / Math.max(1, mount.clientWidth)),
      labels: f.labels.map((l) => ({ text: l.text, p: project(l.at) })).filter((l) => l.p).map((l) => ({ text: l.text, x: l.p!.x, y: l.p!.y })),
    }));
  };
  /** The state at time `t` into the viewer: poses, states, the camera when it follows, the texts. */
  const apply = () => {
    if (!anim) return;
    const f = anim.data.frame(t);
    const ids = new Map(viewer.partList().map((p) => [p.name, p.id]));
    const byId = (names: Iterable<string>) => new Set([...names].map((n) => ids.get(n)).filter((x): x is string => !!x));
    const poses = new Map<string, THREE.Matrix4>();
    for (const [n, m] of f.poses) { const id = ids.get(n); if (id) poses.set(id, m); }
    viewer.setPoses(poses);
    viewer.setAnimState({ hidden: byId(f.hidden), ghost: byId(f.ghost), highlight: byId(f.highlight) });
    if (follow) viewer.setCamera(f.camera.position, f.camera.target);
    paintTexts(f);
    aRange.value = String(t);
    aRange.style.setProperty('--done', `${((t / Math.max(anim.data.duration, 1e-6)) * 100).toFixed(2)}%`);
    aTime.textContent = `${t.toFixed(1)} s`;
    postAnim(false);
  };
  const pause = () => { playing = false; cancelAnimationFrame(raf); renderPlay(); postAnim(); };
  const play = () => {
    if (!anim || playing) return;
    if (t >= anim.data.duration - 1e-6) t = 0;
    playing = true;
    last = performance.now();
    renderPlay();
    postAnim();
    const tick = () => {
      if (!playing || !anim) return;
      const now = performance.now();
      t += ((now - last) / 1000) * Number(aSpeed.value || 1);
      last = now;
      const dur = anim.data.duration;
      if (t >= dur) {
        if (loop) t = t % Math.max(dur, 1e-3);
        else { t = dur; apply(); pause(); return; }
      }
      apply();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  const seek = (to: number) => { if (!anim) return; t = Math.max(0, Math.min(anim.data.duration, to)); apply(); postAnim(); };
  const setFollow = (on: boolean) => { follow = on; aFollow.setAttribute('aria-pressed', String(on)); if (on && anim) apply(); postAnim(); };
  const setTexts = (on: boolean) => { texts = on; aTexts.setAttribute('aria-pressed', String(on)); if (anim) paintTexts(anim.data.frame(t)); postAnim(); };
  const setLoop = (on: boolean) => { loop = on; aLoop.setAttribute('aria-pressed', String(on)); postAnim(); };
  const animOff = () => {
    if (!animActive) return;
    loading++;
    animActive = false;
    animBar.hidden = true;
    pause();
    viewer.setPoses(null);
    viewer.setAnimState(null);
    viewer.setPainter(null);
    anim = null;
    postAnim();
  };
  async function animShow(url: string, id: string, name: string, at = 0): Promise<void> {
    const seq = ++loading;
    if (!animActive) { d.beforeOn(); resultOff(); }
    try {
      const data = await AnimData.parse(await d.fetchBinary(url));
      if (seq !== loading) return;
      const fresh = anim?.id !== id;
      anim = { id, name, data };
      animActive = true;
      animBar.hidden = false;
      if (fresh) { pause(); setFollow(!data.meta.cameraAuto); t = at; }
      aRange.max = String(data.duration);
      aRange.step = String(Math.min(0.01, data.duration / 1000));
      t = Math.min(t, data.duration);
      aTicks.replaceChildren(...stepsOf(data).map((s) => {
        const m = el('span', { className: 'cm', title: s.text });
        m.style.left = `${((s.start / Math.max(data.duration, 1e-6)) * 100).toFixed(2)}%`;
        return m;
      }));
      aTotal.textContent = `${data.duration.toFixed(1)} s`;
      renderPlay();
      apply();
      postAnim();
    } catch (e) {
      if (seq !== loading) return;
      post({ type: 'anim_error', message: e instanceof Error ? e.message : String(e) });
    }
  }
  aPlay.addEventListener('click', () => (playing ? pause() : play()));
  aRange.addEventListener('input', () => { pause(); seek(Number(aRange.value)); });
  aSpeed.addEventListener('change', () => { last = performance.now(); postAnim(); });
  aFollow.addEventListener('click', () => setFollow(!follow));
  aLoop.addEventListener('click', () => setLoop(!loop));
  aTexts.addEventListener('click', () => setTexts(!texts));
  aClose.addEventListener('click', () => animOff());
  window.addEventListener('keydown', (e) => {
    if (!animActive || (e.target as HTMLElement | null)?.closest?.('input, textarea, select')) return;
    if (document.querySelector('#markup:not([hidden])')) return;
    if (e.key === ' ' && !e.ctrlKey) { e.preventDefault(); if (playing) pause(); else play(); }
  });

  // ---- results --------------------------------------------------------------------------------------------------
  const layer = new ResultLayer(viewer);
  const rBar = el('div', { className: 'float tbar', hidden: true, ariaLabel: 'Analysis' });
  rBar.setAttribute('role', 'toolbar');
  const rName = el('span', { className: 'nm' });
  const rField = el('select', { className: 'sel', title: 'Shown quantity' });
  const rDeform = el('select', { className: 'sel', title: 'Deformation' });
  const rBcs = el('button', { className: 'tgl', title: 'Show supports and loads of the load case' }, icon('target', 14, 1.9), 'Load case');
  rBcs.setAttribute('aria-pressed', 'true');
  const rClose = el('button', { className: 'ibtn s', title: 'Close the analysis and show the model', ariaLabel: 'Close the analysis' }, icon('x', 15, 2));
  rBar.append(rName, el('span', { className: 'grow' }), rField, rDeform, rBcs, el('span', { className: 'vsep' }), rClose);
  const tipDot = el('span', { className: 'rs-tip-dot' });
  const tipVal = el('b');
  const tipName = el('div', { className: 'rs-tip-n' });
  const tip = el('div', { className: 'rs-tip', hidden: true }, el('div', { className: 'rs-tip-v' }, tipDot, tipVal), tipName);
  mount.append(animBar, rBar, tip);

  let resultActive = false, resultId = '', rangeMode: 'auto' | 'minmax' = 'auto', units: 'mm' | 'in' = 'mm', rseq = 0, pinned: ResultProbe | null = null;
  const qtyText = (v: number, unit: string, digits = 2): string => {
    let x = v, u = unit, dg = digits;
    if (units === 'in') {
      if (unit === 'mm') { x = v / MM_PER_INCH; u = 'in'; dg = digits + 1; }
      else if (unit === 'MPa') { x = v * 145.0377377; u = 'psi'; dg = Math.max(0, digits - 2); }
    }
    return `${(+x.toFixed(dg)).toLocaleString('en-US')}${u === '°' ? '°' : u ? ` ${u}` : ''}`;
  };
  const probeText = (p: ResultProbe): string => {
    const m = layer.view;
    if (!m) return '';
    if (m.fem) {
      const safety = p.value >= 99 ? 'over 99' : (+p.value.toFixed(2)).toLocaleString('en-US');
      const parts = [layer.field === 'stress' && p.stress != null ? qtyText(p.stress, 'MPa', 1) : null, layer.field === 'disp' && p.disp != null ? qtyText(p.disp, 'mm', 3) : null,
        `Safety ${safety}`, layer.field !== 'stress' && p.stress != null ? qtyText(p.stress, 'MPa', 1) : null, layer.field !== 'disp' && p.disp != null ? qtyText(p.disp, 'mm', 3) : null];
      return parts.filter(Boolean).join(' · ');
    }
    return qtyText(layer.shown(p), m.unit, m.unit === '°' ? 1 : 2);
  };
  const resultState = () => {
    const m = layer.view;
    return {
      type: 'result_state', active: resultActive, id: resultId, field: layer.field, fields: (['value', 'stress', 'disp', 'press'] as ResultField[]).filter((f) => layer.available(f)),
      scale: layer.scale, autoScale: layer.autoScale, bcs: layer.bcsVisible, fem: layer.isFem, rangeMode, range: m ? m.range : null,
      probe: pinned,
    };
  };
  const postResult = () => post(resultState());
  const paintLegend = () => {
    const m = layer.view;
    if (!m || !resultActive) { viewer.setPainter(null); return; }
    const note = layer.deformNote();
    viewer.setPainter((g, w, h) => paintOverlay(g, w, h, { legend: m, legendNote: note }));
  };
  const renderRBar = () => {
    const fem = layer.isFem;
    rField.hidden = !fem;
    rDeform.hidden = !fem || layer.autoScale <= 0;
    rBcs.hidden = !fem;
    rField.replaceChildren(...(['value', 'stress', 'disp', 'press'] as ResultField[]).filter((f) => layer.available(f)).map((f) => new Option(FIELD_LABEL[f], f)));
    rField.value = layer.field;
    const scales: [number, string][] = [[0, 'Undeformed'], [1, 'Deform 1×']];
    if (layer.autoScale > 1) scales.push([layer.autoScale, `Deform ${layer.autoScale.toLocaleString('en-US', { maximumFractionDigits: 0 })}×`]);
    rDeform.replaceChildren(...scales.map(([s, tx]) => new Option(tx, String(s))));
    rDeform.value = String(layer.scale);
    rBcs.setAttribute('aria-pressed', String(layer.bcsVisible));
    rName.textContent = layer.view?.title ?? '';
  };
  const applyDisplay = () => {
    const f = layer.field;
    layer.setDisplay(f, rangeMode === 'minmax' ? layer.dataRange(f) : null);
    paintLegend();
    renderRBar();
    postResult();
  };
  function resultOff(): void {
    if (!resultActive) return;
    rseq++;
    resultActive = false;
    rBar.hidden = true;
    tip.hidden = true;
    pinned = null;
    layer.hide();
    viewer.setPainter(null);
    postResult();
  }
  async function resultShow(url: string, id: string): Promise<void> {
    const seq = ++rseq;
    if (!resultActive) { d.beforeOn(); animOff(); }
    try {
      const buf = await d.fetchBinary(url);
      if (seq !== rseq) return;
      await layer.show(buf);
      if (seq !== rseq) { layer.hide(); return; }
      resultActive = true;
      resultId = id;
      pinned = null;
      rBar.hidden = false;
      rangeMode = 'auto';
      applyDisplay();
    } catch (e) {
      if (seq !== rseq) return;
      post({ type: 'result_error', message: e instanceof Error ? e.message : String(e) });
    }
  }
  rField.addEventListener('change', () => { layer.setDisplay(rField.value as ResultField, null); rangeMode = 'auto'; applyDisplay(); });
  rDeform.addEventListener('change', () => { layer.setScale(Number(rDeform.value)); tip.hidden = true; paintLegend(); postResult(); });
  rBcs.addEventListener('click', () => { layer.setBcsVisible(!layer.bcsVisible); renderRBar(); postResult(); });
  rClose.addEventListener('click', () => resultOff());
  // The value under the pointer follows it as a small tip; a click keeps the spot for "Send to agent"
  const showTip = (e: PointerEvent) => {
    if (!resultActive || e.buttons) { tip.hidden = true; return; }
    const p = layer.probe(e.clientX, e.clientY);
    const m = layer.view;
    if (!p || !m) { tip.hidden = true; return; }
    const c = resultColor(layer.shown(p), m).map(Math.round);
    tipDot.style.background = `rgb(${c.join(',')})`;
    tipVal.textContent = probeText(p);
    tipName.textContent = p.name;
    tip.hidden = false;
    const r = mount.getBoundingClientRect();
    tip.style.transform = `translate(${Math.round(Math.min(e.clientX - r.left + 14, r.width - tip.offsetWidth - 8))}px, ${Math.round(Math.max(4, e.clientY - r.top - tip.offsetHeight - 10))}px)`;
  };
  mount.addEventListener('pointermove', showTip);
  mount.addEventListener('pointerleave', () => { tip.hidden = true; });
  mount.addEventListener('click', (e) => {
    if (!resultActive) return;
    const p = layer.probe(e.clientX, e.clientY);
    if (p) { pinned = p; postResult(); post({ type: 'result_probe', probe: p, text: probeText(p) }); }
  });

  /** A spot the report points at: look at it from the current direction. */
  function spot(at: number[]): void {
    const v = viewer.viewState();
    const target = new THREE.Vector3(at[0], at[1], at[2]);
    const dir = new THREE.Vector3(v.dir[0], v.dir[1], v.dir[2]);
    viewer.setCamera(target.clone().addScaledVector(dir, Math.max(5, v.dist * 0.6)), target);
  }

  return {
    handle(m) {
      switch (m.type) {
        case 'anim_show': void animShow(String(m.url), String(m.id), String(m.name ?? ''), Number(m.at) || 0); return true;
        case 'anim_hide': animOff(); return true;
        case 'anim_play': play(); return true;
        case 'anim_pause': pause(); return true;
        case 'anim_toggle': if (playing) pause(); else play(); return true;
        // Hidden windows do not run requestAnimationFrame: seeking applies the frame at once, so it also serves the self test
        case 'anim_seek': pause(); seek(Number(m.t) || 0); return true;
        case 'anim_follow': setFollow(!!m.on); return true;
        case 'anim_loop': setLoop(!!m.on); return true;
        case 'anim_texts': setTexts(!!m.on); return true;
        case 'anim_speed': aSpeed.value = String(m.value); last = performance.now(); postAnim(); return true;
        case 'anim_state_request': postAnim(); return true;
        case 'result_show': void resultShow(String(m.url), String(m.id)); return true;
        case 'result_hide': resultOff(); return true;
        case 'result_field': layer.setDisplay(m.field as ResultField, null); rangeMode = 'auto'; applyDisplay(); return true;
        case 'result_range': rangeMode = m.mode === 'minmax' ? 'minmax' : 'auto'; applyDisplay(); return true;
        case 'result_scale': layer.setScale(Number(m.scale) || 0); paintLegend(); renderRBar(); postResult(); return true;
        case 'result_bcs': layer.setBcsVisible(!!m.on); renderRBar(); postResult(); return true;
        case 'result_units': units = m.units === 'in' ? 'in' : 'mm'; return true;
        case 'result_spot': if (Array.isArray(m.at) && m.at.length >= 3) spot(m.at.map(Number)); return true;
        case 'result_state_request': postResult(); return true;
        default: return false;
      }
    },
    /** A new model was loaded (a build): the parts are new, so the animation puts its poses on them again. */
    modelChanged() {
      if (animActive) apply();
      if (resultActive) paintLegend();
    },
    state: () => ({ anim: animState(), result: resultState() }),
  };
}
