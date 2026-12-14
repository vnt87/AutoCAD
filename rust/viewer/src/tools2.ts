// More of the Electron viewer's behavior for the Rust app, in one place so main.ts only has to install it:
//   - the structure tree's component marks (chain, outdated chip, Update) and the F3 key that opens and closes the tree
//   - the selection card's "Export this part" button
//   - a card with the page of the open drawing: a view or a dimension clicked in the Drawings panel is shown in 3D
//     (`drawlink.ts` of the Electron app, reused as it is)
//   - the video player over the view (renders/ videos), with frame stepping
//   - the message when the graphics system cannot give the viewer a WebGL context
// Rust drives it with `{type: 'components' | 'tree_toggle' | 'drawing_*' | 'video_*' | 'tools_state'}` messages. What the
// viewer asks of Rust goes out as `{type: 'ext', op, ...}`, answered in `app/src/app/viewer_tools.rs`.
import type { DrawingEntry, ModelComponent } from '../../../app/src/shared/types';
import { DrawingLink } from '../../../app/src/renderer/drawlink';
import { icon } from '../../../app/src/renderer/icons';
import type { SectionTool } from '../../../app/src/renderer/sectiontool';
import type { StructureTree } from '../../../app/src/renderer/tree';
import { $, el } from '../../../app/src/renderer/ui';
import type { Viewer } from '../../../app/src/renderer/viewer';

type Message = { type: string } & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export interface ToolsDeps {
  viewer: Viewer;
  tree: StructureTree;
  section: SectionTool;
  post(m: object): void;
  /** Measure, explode, animation and analysis end first: the drawing's marks are for the model in its place. */
  endOthers(): void;
  markupActive(): boolean;
}

const CSS = `
.vplayer { left:50%; top:50%; transform:translate(-50%,-50%); width:min(86%,920px); max-height:86%; display:flex; flex-direction:column; gap:8px; padding:10px; z-index:5; }
.vplayer[hidden] { display:none; }
.vplayer video { width:100%; max-height:60vh; background:#000; border-radius:6px; min-height:60px; }
.vp-row { display:flex; align-items:center; gap:8px; font:12px var(--mono); color:var(--tx2); font-variant-numeric:tabular-nums; }
.vp-row .grow { flex:1; }
.vp-row input[type=range] { flex:1; min-width:60px; }
.vp-row .vol { flex:none; width:70px; }
.vp-title { font-size:12.5px; color:var(--tx); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1; }
.vp-fwd svg { transform:scaleX(-1); }
.vp-err { color:#e5534b; font-size:12px; }
.dwcard { left:50%; transform:translateX(-50%); bottom:14px; max-width:min(92%,560px); padding:8px 12px; z-index:3; font-size:12px; color:var(--tx2); }
.dwcard[hidden] { display:none; }
.fatal-gl { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; padding:24px; text-align:center; background:var(--bg,#16181b); color:var(--tx2); z-index:20; }
.fatal-gl h1 { font-size:16px; color:var(--tx); margin:0; }
.fatal-gl p { max-width:420px; font-size:12.5px; margin:0; }
.fatal-gl pre { max-width:90%; white-space:pre-wrap; font:11px var(--mono); color:var(--tx3); }
`;

/** The card that replaces the viewer when WebGL 2 is missing (as `createViewer` in the Electron renderer says it). */
export function webglFailureCard(error: unknown): HTMLElement {
  return el('div', { className: 'fatal-gl', role: 'alert' } as Partial<HTMLDivElement>,
    el('h1', { textContent: '3D view unavailable' }),
    el('p', { textContent: 'LazyCAD needs WebGL 2 for the 3D view, but this system could not provide it. Install or update the graphics driver, or start SOMA on a machine with graphics acceleration.' }),
    el('pre', { textContent: String(error instanceof Error ? error.message : error) }));
}

/** Builds the viewer, or tells the person why there is none (and the app, so its status line says it too). */
export function createViewerSafely<T>(host: HTMLElement, make: () => T, post: (m: object) => void): T {
  try {
    return make();
  } catch (e) {
    host.append(webglFailureCard(e));
    post({ type: 'ext', op: 'webgl_failed', message: String(e instanceof Error ? e.message : e) });
    throw e;
  }
}

const fmtTime = (t: number): string => {
  if (!Number.isFinite(t)) return '0:00.00';
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
};
/** The length of one frame when the file does not say: videos of `soma render` run at 30 frames a second. */
const DEFAULT_FRAME = 1 / 30;

export function installTools(d: ToolsDeps): { handle(m: Message): boolean; selectionChanged(ids: string[]): void; state(): object } {
  const { viewer, tree, post } = d;
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  const mount = $('viewer');

  // ---- components in the structure tree and F3 ---------------------------------------------------------------------
  let components: ModelComponent[] = [];
  const setComponents = (list: ModelComponent[]) => { components = list; tree.setComponents(list); tree.render(); };
  const toggleTree = () => tree.setOpen(!tree.isOpen);
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'F3' || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey || d.markupActive()) return;
    if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable=true]')) return;
    e.preventDefault();
    toggleTree();
  });

  // ---- Export this part ----------------------------------------------------------------------------------------------
  const exportBtn = $<HTMLButtonElement>('btn-sel-export');
  let selected: string[] = [];
  const nameOf = (id: string) => viewer.partList().find((p) => p.id === id)?.name ?? id;
  const renderExport = () => {
    exportBtn.disabled = selected.length !== 1;
    exportBtn.title = selected.length > 1 ? 'Select a single part to export it. The Export menu exports the whole model.' : 'Export this part: opens the Export menu with this part as the scope';
  };
  exportBtn.addEventListener('click', () => { if (selected.length === 1) post({ type: 'ext', op: 'export_part', name: nameOf(selected[0]) }); });
  renderExport();

  // ---- the open drawing in 3D ------------------------------------------------------------------------------------------
  const dwCard = el('div', { className: 'float dwcard', hidden: true });
  const link = new DrawingLink({
    viewer, section: d.section,
    beforeShow: () => d.endOthers(),
    partIds: (names) => { const want = new Set(names); return viewer.partList().filter((p) => want.has(p.name) || want.has(p.id)).map((p) => p.id); },
    allIds: () => viewer.partList().map((p) => p.id),
    ready: () => viewer.partList().length > 0,
  });
  let dwShown: string | null = null;
  const dwSay = (hint: string | null, what: string) => {
    dwShown = what;
    dwCard.replaceChildren(el('span', { textContent: hint ?? what }));
    dwCard.hidden = false;
    post({ type: 'ext', op: 'drawing_hint', text: hint ?? '' });
  };
  const dwClear = () => { link.clear(); dwCard.hidden = true; dwShown = null; };

  // ---- video player ---------------------------------------------------------------------------------------------------
  const video = el('video', { preload: 'auto', playsInline: true } as Partial<HTMLVideoElement>);
  video.setAttribute('playsinline', '');
  const vTitle = el('span', { className: 'vp-title' });
  const vClose = el('button', { className: 'ibtn s', title: 'Close the video', ariaLabel: 'Close the video' }, icon('x', 15, 2));
  const vPlay = el('button', { className: 'play ibtn', title: 'Play (Space)' }, icon('play', 16, 2.2));
  vPlay.style.cssText = 'width:30px;height:30px';
  const vBack = el('button', { className: 'ibtn s vp-back', title: 'One frame back (,)', ariaLabel: 'One frame back' }, icon('stepback', 15, 2));
  const vFwd = el('button', { className: 'ibtn s vp-fwd', title: 'One frame forward (.)', ariaLabel: 'One frame forward' }, icon('stepback', 15, 2));
  const vTime = el('span', {});
  const vRange = el('input', { type: 'range', min: '0', max: '1', step: 'any', value: '0' });
  vRange.setAttribute('aria-label', 'Time in the video');
  const vTotal = el('span', {});
  const vMute = el('button', { className: 'ibtn s', title: 'Mute', ariaLabel: 'Mute' }, icon('volume', 15, 2));
  const vVol = el('input', { type: 'range', className: 'vol', min: '0', max: '1', step: '0.05', value: '1' });
  vVol.setAttribute('aria-label', 'Volume');
  const vAgent = el('button', { className: 'btn sm acc', title: "Add the video and the time to the agent's input" }, icon('send', 14, 1.9), 'Send time');
  const vErr = el('div', { className: 'vp-err', hidden: true });
  const player = el('div', { className: 'float vplayer', hidden: true, ariaLabel: 'Video' },
    el('div', { className: 'vp-row' }, vTitle, vClose), video, vErr,
    el('div', { className: 'vp-row' }, vPlay, vBack, vFwd, vTime, vRange, vTotal, vMute, vVol, vAgent));
  mount.append(player, dwCard);
  let videoRel = '', videoUrl: string | null = null, frame = DEFAULT_FRAME, vseq = 0;

  const vState = () => ({
    type: 'video_state', open: !player.hidden, rel: videoRel, playing: !video.paused && !video.ended, t: +video.currentTime.toFixed(3),
    duration: Number.isFinite(video.duration) ? +video.duration.toFixed(3) : 0, muted: video.muted, volume: video.volume, frame: +frame.toFixed(5), error: vErr.hidden ? '' : vErr.textContent,
  });
  const vPost = () => post({ type: 'ext', op: 'video_state', state: vState() });
  const vPaint = () => {
    const dur = Number.isFinite(video.duration) ? video.duration : 0;
    vTime.textContent = fmtTime(video.currentTime);
    vTotal.textContent = fmtTime(dur);
    vRange.max = String(dur || 1);
    vRange.value = String(video.currentTime);
    vPlay.replaceChildren(icon(video.paused ? 'play' : 'pause', 16, 2.2));
    vPlay.title = video.paused ? 'Play (Space)' : 'Pause (Space)';
    vMute.replaceChildren(icon(video.muted || video.volume === 0 ? 'mute' : 'volume', 15, 2));
  };
  const vOff = () => {
    vseq++;
    video.pause();
    video.removeAttribute('src');
    video.load();
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = null;
    player.hidden = true;
    vErr.hidden = true;
    videoRel = '';
    vPost();
  };
  async function vShow(url: string, rel: string, name: string, at: number): Promise<void> {
    const seq = ++vseq;
    d.endOthers();
    player.hidden = false;
    vErr.hidden = true;
    vTitle.textContent = name || rel;
    videoRel = rel;
    try {
      // Through a blob: the webview's custom protocol answers no range requests, which video elements want
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
      const blob = await r.blob();
      if (seq !== vseq) return;
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      videoUrl = URL.createObjectURL(blob);
      video.src = videoUrl;
      video.addEventListener('loadedmetadata', () => { if (at > 0) video.currentTime = at; vPaint(); vPost(); }, { once: true });
      video.load();
      vPaint();
      vPost();
    } catch (e) {
      if (seq !== vseq) return;
      vErr.textContent = `Could not load the video: ${e instanceof Error ? e.message : String(e)}`;
      vErr.hidden = false;
      vPost();
    }
  }
  const vStep = (dir: number) => {
    video.pause();
    video.currentTime = Math.max(0, Math.min(Number.isFinite(video.duration) ? video.duration : 0, video.currentTime + dir * frame));
    vPaint(); vPost();
  };
  const vPlayToggle = () => { if (video.paused) void video.play().catch(() => { /* blocked or no media */ }); else video.pause(); };
  vPlay.addEventListener('click', vPlayToggle);
  vBack.addEventListener('click', () => vStep(-1));
  vFwd.addEventListener('click', () => vStep(1));
  vClose.addEventListener('click', vOff);
  vRange.addEventListener('input', () => { video.currentTime = Number(vRange.value); vPaint(); });
  vMute.addEventListener('click', () => { video.muted = !video.muted; vPaint(); vPost(); });
  vVol.addEventListener('input', () => { video.volume = Number(vVol.value); video.muted = false; vPaint(); vPost(); });
  vAgent.addEventListener('click', () => post({ type: 'insert', text: `[Video: "${videoRel}" at ${video.currentTime.toFixed(2)} s] ` }));
  for (const ev of ['play', 'pause', 'ended', 'seeked', 'volumechange', 'durationchange']) video.addEventListener(ev, () => { vPaint(); vPost(); });
  video.addEventListener('timeupdate', () => vPaint());
  video.addEventListener('error', () => { vErr.textContent = 'This video cannot be played here (the format is not supported by the system’s web view).'; vErr.hidden = false; vPost(); });
  // One frame is what the file says when the browser can tell (requestVideoFrameCallback), else 1/30 s
  const vfc = (video as unknown as { requestVideoFrameCallback?: (cb: (now: number, meta: { mediaTime: number }) => void) => void }).requestVideoFrameCallback;
  if (vfc) {
    let prev = -1;
    const watch = (_n: number, meta: { mediaTime: number }) => {
      const dt = meta.mediaTime - prev;
      if (prev >= 0 && dt > 0.001 && dt < 0.2) frame = dt;
      prev = meta.mediaTime;
      vfc.call(video, watch);
    };
    vfc.call(video, watch);
  }
  window.addEventListener('keydown', (e) => {
    if (player.hidden || e.ctrlKey || e.altKey || e.metaKey || d.markupActive()) return;
    if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select')) return;
    if (e.key === ' ') { e.preventDefault(); vPlayToggle(); }
    else if (e.key === ',') vStep(-1);
    else if (e.key === '.') vStep(1);
    else if (e.key === 'Escape') vOff();
  });

  const state = () => ({
    treeOpen: tree.isOpen, components: components.map((c) => [c.name, c.state]), treeNote: (tree.state() as { note: string }).note,
    exportEnabled: !exportBtn.disabled, drawing: dwShown, video: vState(),
  });

  return {
    handle(m) {
      switch (m.type) {
        case 'components': setComponents(Array.isArray(m.list) ? (m.list as ModelComponent[]) : []); return true;
        case 'tree_toggle': toggleTree(); return true;
        case 'tree_open': tree.setOpen(!!m.on); return true;
        case 'drawing_view': {
          const e = m.entry as DrawingEntry; const v = e.views?.find((x) => x.name === m.name);
          if (!v) { dwSay('This view is not in the sheet any more.', String(m.name)); return true; }
          dwSay(link.showView(e, v), `View ${v.name}`);
          return true;
        }
        case 'drawing_dim': {
          const e = m.entry as DrawingEntry; const dim = e.dims?.[Number(m.index)];
          if (!dim) return true;
          dwSay(link.showDim(e, dim), `Dimension ${dim.label}`);
          return true;
        }
        case 'drawing_clear': dwClear(); return true;
        case 'video_show': void vShow(String(m.url), String(m.rel ?? ''), String(m.name ?? ''), Number(m.at) || 0); return true;
        case 'video_hide': vOff(); return true;
        case 'video_play': void video.play().catch(() => { /* no media */ }); return true;
        case 'video_pause': video.pause(); return true;
        case 'video_step': vStep(Number(m.dir) < 0 ? -1 : 1); return true;
        case 'video_seek': video.currentTime = Math.max(0, Number(m.t) || 0); vPaint(); vPost(); return true;
        case 'video_state_request': vPost(); return true;
        case 'tools_state': post({ type: 'ext', op: 'tools_state', state: state() }); return true;
        case 'webgl_demo': { const c = webglFailureCard(new Error('no WebGL 2 context')); post({ type: 'ext', op: 'tools_state', state: { webglCard: c.textContent } }); return true; }
        default: return false;
      }
    },
    selectionChanged(ids) { selected = ids; renderExport(); },
    state,
  };
}
