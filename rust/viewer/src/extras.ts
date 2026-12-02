// What the Rust app's viewer adds around the reused Electron viewer (main.ts is the shim, this is the rest of the cards):
//   - Measure: the Electron MeasureTool as it is, talking to Rust through `window.soma.measure` (the exact geometry
//     service, `soma serve`, lives in soma-core and is started by app/src/app/viewer_ext.rs)
//   - the selection card, part, group and viewer context menus, the keys H, Shift H, I, T and Escape
//   - the build error card
//   - the banners of a preview of an older version and of a STEP or mesh file of the project
// The cards' markup is copied from app/src/renderer/index.html and injected at start (dom.ts stays as it is). Requests
// to Rust are `{type: 'ext', op, rid?}` posts; answers come back as `ext_reply` messages with the same `rid`.
import type { MeasurePrepared, MeasureResponse, MeasureSource, ModelMap, PartMap } from '../../../app/src/shared/types';
import { MM_PER_INCH } from '../../../app/src/shared/units';
import { hydrateIcons } from '../../../app/src/renderer/icons';
import { MeasureTool } from '../../../app/src/renderer/measuretool';
import type { StructureTree } from '../../../app/src/renderer/tree';
import { $, el, menuItem, menus, toast } from '../../../app/src/renderer/ui';
import type { PickResult, Viewer } from '../../../app/src/renderer/viewer';
import css from './extras.css';

export interface ExtrasContext {
  viewer: Viewer;
  tree: StructureTree;
  post(m: object): void;
  /** The ids of the selected parts, in the order they were picked. */
  picked(): string[];
  setPicked(ids: string[], primary: string | null): void;
  /** Explode is the other tool that needs the model alone: only one of the two runs. */
  stopExplode(): void;
  markupActive(): boolean;
}

export interface Extras {
  /** The measure tool's own API, `window.soma.measure`. */
  measure: { start(): Promise<MeasurePrepared>; prepare(source: MeasureSource, build: string): Promise<MeasurePrepared>; query(source: MeasureSource, req: unknown): Promise<MeasureResponse> };
  /** A message from Rust that is not one of main.ts's; false when it is not ours either. */
  receive(m: { type: string } & Record<string, any>): boolean; // eslint-disable-line @typescript-eslint/no-explicit-any
  /** A model (or preview, or file) was loaded into the viewer. */
  afterLoad(): void;
  /** The selection changed; `pick` is the clicked face of the main part, if the click was in the viewer. */
  selectionChanged(ids: string[], primary: string | null, pick: PickResult | null): void;
  stopMeasure(): void;
  partMenu(id: string, x: number, y: number): void;
  groupMenu(ids: string[], name: string, x: number, y: number): void;
  contextAt(id: string | null, x: number, y: number): void;
  state(): object;
}

interface BuildErr { kind: string; message: string; file: string | null; line: number | null; traceback: string; at: number | null }
interface Banner { title: string; sub: string; restorable?: boolean; hint?: string }

const SURFACE: Record<string, string> = {
  PLANE: 'plane', CYLINDER: 'cylinder', CONE: 'cone', SPHERE: 'sphere', TORUS: 'torus', BSPLINE: 'freeform', BEZIER: 'freeform',
  REVOLUTION: 'surface of revolution', EXTRUSION: 'extruded surface', OFFSET: 'offset surface', OTHER: 'other',
};
const ERROR_KIND: Record<string, string> = { Timeout: 'Time limit exceeded', PythonStart: 'Python could not be started', NoResult: 'Build without result' };
export const surfaceName = (s: string | null): string => (s ? SURFACE[s] ?? s.toLowerCase() : 'face');
const num = (v: number, digits = 1) => v.toLocaleString('en-US', { maximumFractionDigits: digits });

/** The text of the selection for the agent's input. Numbers with a point, so they stay unambiguous. */
export function selectionText(o: { names: string[]; part: PartMap | undefined; name: string; group: string | null; pick: PickResult | null; inch: boolean; inFile: string }): string | null {
  if (o.names.length > 1) {
    const q = o.names.map((n) => `"${n}"`);
    return `[Selection: ${o.names.length} parts${o.inFile}: ${q.slice(0, 40).join(', ')}${q.length > 40 ? ` and ${q.length - 40} more` : ''}] `;
  }
  if (!o.names.length) return null;
  const e = o.part;
  const bits = [`part "${o.name}"${o.group ? ` in group "${o.group}"` : ''}${o.inFile}`];
  if (e?.file && e.line) {
    const to = e.end_line && e.end_line >= e.line ? e.end_line : e.line;
    bits.push(`${e.file} ${to !== e.line ? 'lines' : 'line'} ${e.line}${to !== e.line ? '-' + to : ''}`);
  }
  const pk = o.pick;
  if (pk?.faceId != null) {
    const area = pk.area != null ? `, ${pk.area.toFixed(1)} mm²${o.inch ? ` (${(pk.area / MM_PER_INCH ** 2).toFixed(3)} in²)` : ''}` : '';
    const point = `(${pk.point.map((v) => v.toFixed(1)).join(', ')}) mm${o.inch ? ` = (${pk.point.map((v) => (v / MM_PER_INCH).toFixed(3)).join(', ')}) in` : ''}`;
    bits.push(`clicked face: ${surfaceName(pk.surface)}${area}, point ${point}`);
  }
  return `[Selection: ${bits.join(', ')}] `;
}

/** The text of a build error for the agent. */
export function errorText(e: BuildErr | null): string | null {
  if (!e) return null;
  const where = e.file ? `${e.file}${e.line ? ` line ${e.line}` : ''}: ` : '';
  return `[Build error: ${where}${e.message.replace(/\s+/g, ' ').trim().slice(0, 400)}] `;
}

const CARDS_HTML = `
<div id="selcard" class="float selcard" hidden>
  <div class="sc-hd"><span id="sel-swatch" class="sw"></span><b id="sel-name"></b><span class="grow"></span>
    <button id="btn-sel-close" class="ibtn s" aria-label="Clear selection"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
  <div id="info" class="sc-info c2"></div>
  <div id="code" class="peek code"></div>
  <div class="sc-actions">
    <button id="btn-sel-code" class="btn sm" title="Show the part's code location in the code"><i data-icon="code" data-size="14" data-stroke="1.9"></i>Code</button>
    <button id="btn-sel-export" class="btn sm" disabled title="Exporting a single part is not available in the Rust app yet. The Export menu exports the whole model."><i data-icon="export" data-size="14" data-stroke="1.9"></i>Export</button>
    <button id="btn-sel-agent" class="btn sm acc" title="Add part, file and lines to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button>
  </div>
</div>
<div id="measure-card" class="float mcard" hidden>
  <div class="mc-hd"><span class="mc-ico"><i data-icon="ruler" data-size="16"></i></span><b>Measure</b><span class="grow"></span>
    <button id="btn-measure-close" class="ibtn s" aria-label="Stop measuring" title="Stop measuring (Escape)"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
  <div id="measure-body" class="mc-body"></div>
  <div class="sc-actions">
    <button id="btn-measure-again" class="btn sm" disabled>Measure again</button>
    <button id="btn-measure-agent" class="btn sm acc" disabled title="Add the measurement to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button>
  </div>
</div>`;

const OVER_HTML = `
<div id="errcard" class="float errcard" hidden>
  <div class="ec-hd"><span class="err-ico"><i data-icon="alert" data-size="18"></i></span>
    <div class="ec-title"><b>Build failed</b><span id="err-where" class="c2"></span></div><span class="grow"></span>
    <button id="btn-err-fold" class="ibtn s" aria-label="Collapse message" aria-expanded="true"><i data-icon="up" data-size="15" data-stroke="2"></i></button></div>
  <div id="err-body">
    <div id="err-msg" class="errmsg"></div>
    <div id="err-code" class="peek code" hidden></div>
    <pre id="err-trace" class="trace" hidden></pre>
    <div class="ec-actions"><span class="grow"></span>
      <button id="btn-err-details" class="btn sm" aria-expanded="false">Details</button>
      <button id="btn-err-code" class="btn sm"><i data-icon="code" data-size="14" data-stroke="1.9"></i>Open code</button>
      <button id="btn-err-agent" class="btn sm acc" title="Add the error message to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button></div>
  </div>
</div>
<div id="preview-banner" class="float banner" hidden>
  <span class="bn-ico"><i data-icon="history" data-size="18"></i></span>
  <div class="bn-text">
    <div class="bn-line"><b id="bn-title"></b><span class="tag">view only</span></div>
    <span id="bn-sub" class="c2"></span>
    <span class="c3">Your current work stays unchanged. Restore adds a new version, nothing is lost.</span>
  </div>
  <span class="grow"></span>
  <button id="btn-live" class="btn">Back to now</button>
  <button id="btn-restore" class="btn vio" title="Restore this version as a new version">Restore</button>
</div>
<div id="file-banner" class="float banner" hidden>
  <span class="bn-ico"><i data-icon="file" data-size="18"></i></span>
  <div class="bn-text">
    <div class="bn-line"><b id="fb-title"></b><span class="tag">view only</span></div>
    <span id="fb-sub" class="c2"></span>
    <span id="fb-hint" class="c3"></span>
  </div>
  <span class="grow"></span>
  <button id="btn-file-back" class="btn">Back to model</button>
</div>`;

export function installExtras(ctx: ExtrasContext): Extras {
  const { viewer, tree, post } = ctx;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  $('cards').prepend(...htmlNodes(CARDS_HTML));
  $('viewer').append(...htmlNodes(OVER_HTML));
  const ctxMenu = el('div', { className: 'menu', id: 'menu-ctx' });
  ctxMenu.setAttribute('role', 'menu');
  ctxMenu.hidden = true;
  document.body.append(ctxMenu);
  hydrateIcons();
  // The Measure button of dom.ts is switched off ("the Rust app does not host it yet"): it does now
  const mbtn = $<HTMLButtonElement>('btn-measure');
  mbtn.disabled = false;
  mbtn.title = 'Measure: click a face or edge, a second click measures distance and angle (exact values)';

  let map: ModelMap | null = null;
  let source: MeasureSource = 'live';
  // The model itself until Rust says otherwise (a preview or a file comes with a `source` message before its load)
  let mapUrl = new URL('/model/.soma/model.map.json', location.href).href;
  let units: 'mm' | 'in' = 'mm';
  let buildError: BuildErr | null = null;
  let selection: { partId: string; pick: PickResult | null } | null = null;
  let fileRel: string | null = null;
  let previewing = false;

  const partEntry = (id: string): PartMap | undefined => map?.parts.find((x) => x.id === id);
  const partInfo = (id: string) => viewer.partList().find((x) => x.id === id);
  const partName = (id: string) => partEntry(id)?.name ?? partInfo(id)?.name ?? id;
  const refreshTree = () => tree.render();

  // ---- requests to Rust ------------------------------------------------------------------------------------------

  const waiting = new Map<number, (r: any) => void>(); // eslint-disable-line @typescript-eslint/no-explicit-any
  let nextRid = 0;
  const hasHost = () => !!(window as unknown as { ipc?: unknown }).ipc;
  function call<T extends { ok: boolean; error?: string }>(op: string, payload: object): Promise<T> {
    if (!hasHost()) return Promise.resolve({ ok: false, error: 'The viewer runs without the app, so there is no measuring service.' } as T);
    return new Promise((resolve) => { const rid = ++nextRid; waiting.set(rid, resolve); post({ type: 'ext', op, rid, ...payload }); });
  }
  const measureApi: Extras['measure'] = {
    start: () => call('measure_start', {}),
    prepare: (src, build) => call('measure_prepare', { source: src, build }),
    query: (src, req) => call('measure_query', { source: src, req }),
  };

  // ---- the map of what is shown (build id, where each part is in the code) ---------------------------------------------

  async function loadMap(): Promise<void> {
    if (!mapUrl) { map = null; return; }
    try {
      const r = await fetch(`${mapUrl}?t=${Date.now()}`);
      map = r.ok ? (await r.json()) as ModelMap : null;
    } catch { map = null; }
  }
  const textCache = new Map<string, string>();
  async function readText(rel: string): Promise<string> {
    let t = textCache.get(rel);
    if (t === undefined) {
      const r = await fetch(new URL(`/model/${rel.split('/').map(encodeURIComponent).join('/')}?t=${Date.now()}`, location.href).href);
      if (!r.ok) throw new Error(String(r.status));
      t = await r.text();
      textCache.set(rel, t);
    }
    return t;
  }
  /** The rows of a code peek (no highlighting: the code editor of the app does that). */
  function codeRows(lines: string[], first: number, mark: { from: number; to: number; kind: 'hl' | 'er' }): HTMLElement[] {
    return lines.map((l, i) => {
      const no = first + i;
      const row = el('div', { className: 'cl' + (no >= mark.from && no <= mark.to ? ' ' + mark.kind : '') }, el('span', { className: 'ln', textContent: String(no) }), el('span', { textContent: l }));
      row.dataset.line = String(no);
      return row;
    });
  }

  // ---- Measure ---------------------------------------------------------------------------------------------------

  const measureTool = new MeasureTool({
    card: $('measure-card'), body: $('measure-body'), button: mbtn, close: $<HTMLButtonElement>('btn-measure-close'),
    again: $<HTMLButtonElement>('btn-measure-again'), agent: $<HTMLButtonElement>('btn-measure-agent'), viewerEl: $('viewer'),
  }, {
    viewer,
    source: () => source,
    build: () => map?.build ?? null,
    noGeometry: () => (map?.mesh ? 'Mesh files (STL, 3MF, AMF, OBJ) have no CAD geometry, so they cannot be measured. Open the STEP file or the model to measure.' : null),
    reload: () => post({ type: 'ext', op: 'reload_model' }),
    part: (id) => partEntry(id),
    insert: (text) => post({ type: 'insert', text }),
  });
  mbtn.addEventListener('click', () => { if (measureTool.isActive) ctx.stopExplode(); });

  // ---- selection card ----------------------------------------------------------------------------------------------

  const areaText = (a: number) => (units === 'in' ? `${num(a / MM_PER_INCH ** 2, 3)} in²` : `${num(a)} mm²`);
  const inFile = () => (fileRel ? ` in the file ${fileRel}` : '');
  const lineRange = (e: PartMap) => ({ from: e.line!, to: e.end_line && e.end_line >= e.line! ? e.end_line : e.line! });

  function agentSelection(): string | null {
    const ids = ctx.picked();
    if (!ids.length) return null;
    const id = selection?.partId ?? ids.at(-1)!;
    return selectionText({ names: ids.map(partName), part: partEntry(id), name: partName(id), group: partInfo(id)?.group ?? null, pick: selection?.pick ?? null, inch: units === 'in', inFile: inFile() });
  }
  const toAgent = (text: string | null) => { if (text) post({ type: 'insert', text }); };

  async function renderSelection(): Promise<void> {
    const card = $('selcard');
    const picked = ctx.picked();
    if (!selection || !picked.length) { card.hidden = true; return; }
    if (picked.length > 1) {
      $('sel-name').textContent = `${picked.length} parts selected`;
      $('sel-name').title = '';
      $('sel-swatch').style.background = 'var(--acc)';
      const names = picked.map(partName);
      $('info').textContent = names.slice(0, 6).join(', ') + (names.length > 6 ? ` and ${names.length - 6} more` : '');
      $('code').replaceChildren();
      $<HTMLButtonElement>('btn-sel-code').disabled = true;
      card.hidden = false;
      return;
    }
    const { partId, pick } = selection;
    const p = partInfo(partId);
    const e = partEntry(partId);
    $('sel-name').textContent = (e?.name ?? p?.name ?? partId) + (p?.role === 'reference' ? ' (reference)' : p?.role === 'hardware' ? ' (purchased part)' : '');
    $('sel-name').title = p?.group ? `Group ${p.group}` : '';
    $('sel-swatch').style.background = p?.color ?? '';
    const bits = pick?.faceId != null
      ? ['Face', surfaceName(pick.surface), ...(pick.area != null ? [areaText(pick.area)] : [])]
      : pick?.cut ? ['Cut face', 'whole part'] : ['whole part'];
    $('info').textContent = bits.join(' · ');
    const peek = $('code');
    const hasCode = !!(e?.file && e.line);
    $<HTMLButtonElement>('btn-sel-code').disabled = !hasCode;
    card.hidden = false;
    if (!hasCode) { peek.replaceChildren(); return; }
    const { from, to } = lineRange(e!);
    const last = Math.min(to, from + 3);
    const head = el('div', { className: 'ph' }, el('span', { textContent: e!.file! }), el('span', { textContent: `${to !== from ? 'Lines' : 'Line'} ${from}${to !== from ? '–' + to : ''}` }));
    try {
      const src = (await readText(e!.file!)).split(/\r?\n/);
      if (selection?.partId !== partId) return; // something else was picked meanwhile
      peek.replaceChildren(head, ...codeRows(src.slice(from - 1, last), from, { from, to, kind: 'hl' }));
      if (to > last) peek.append(el('div', { className: 'ph', textContent: `… to line ${to}` }));
    } catch { peek.replaceChildren(head, el('div', { className: 'ph', textContent: `${e!.file} not readable` })); }
  }

  const openCode = (file: string, line: number) => post({ type: 'ext', op: 'open_code', file, line });
  $('btn-sel-close').addEventListener('click', () => ctx.setPicked([], null));
  $('btn-sel-code').addEventListener('click', () => {
    const e = selection ? partEntry(selection.partId) : undefined;
    if (e?.file && e.line) openCode(e.file, e.line);
  });
  $('btn-sel-agent').addEventListener('click', () => toAgent(agentSelection()));

  // ---- context menus -----------------------------------------------------------------------------------------------

  const sep = () => el('div', { className: 'msep' });
  const head = (t: string) => el('div', { className: 'mh', textContent: t });
  const show = (items: (HTMLElement | null)[], x: number, y: number) => {
    const real = items.filter((i): i is HTMLElement => !!i);
    if (!real.length) return;
    ctxMenu.replaceChildren(...real);
    menus.at(ctxMenu, x, y);
  };

  function selectionAction(a: 'hide' | 'showAll' | 'isolate' | 'ghost'): void {
    const ids = [...ctx.picked()];
    if (a === 'showAll') viewer.showAll();
    else if (!ids.length) { toast('Select parts first: click in the model or the tree, Ctrl or Shift for more, Alt + drag for a box.', 'info'); return; }
    else if (a === 'hide') { viewer.setVisible(ids, false); ctx.setPicked([], null); }
    else if (a === 'isolate') viewer.isolate(ids);
    else viewer.setGhosted(ids, !ids.every((id) => viewer.isGhosted(id)));
    refreshTree();
  }

  function partMenu(id: string, x: number, y: number): void {
    const picked = ctx.picked();
    if (picked.length > 1 && picked.includes(id)) { selectionMenu(x, y); return; }
    if (selection?.partId !== id || picked.length !== 1) ctx.setPicked([id], id);
    const e = partEntry(id);
    const visible = viewer.isVisible(id);
    const ghost = viewer.isGhosted(id);
    show([
      head(e?.name ?? partInfo(id)?.name ?? id),
      menuItem('Isolate', { icon: 'target', kbd: 'I', onClick: () => { viewer.isolate(id); refreshTree(); } }),
      viewer.hiddenCount ? menuItem('Show all', { icon: 'eye', kbd: 'Shift H', onClick: () => { viewer.showAll(); refreshTree(); } }) : null,
      menuItem(visible ? 'Hide' : 'Show', { icon: visible ? 'eyeoff' : 'eye', kbd: visible ? 'H' : '', onClick: () => { viewer.setVisible(id, !visible); refreshTree(); } }),
      menuItem(ghost ? 'Not transparent' : 'Transparent', { icon: 'ghost', kbd: 'T', onClick: () => { viewer.setGhosted(id, !ghost); refreshTree(); } }),
      menuItem('Zoom to part', { icon: 'fit', onClick: () => viewer.focusPart(id) }),
      sep(),
      menuItem('Show code', { icon: 'code', disabled: !(e?.file && e.line), onClick: () => { if (e?.file && e.line) openCode(e.file, e.line); } }),
      menuItem('Send to agent', { icon: 'send', onClick: () => toAgent(agentSelection()) }),
    ], x, y);
  }

  function groupMenu(ids: string[], name: string, x: number, y: number): void {
    const anyVisible = ids.some((id) => viewer.isVisible(id));
    const allGhost = ids.every((id) => viewer.isGhosted(id));
    show([
      head(`${name} · ${ids.length} part${ids.length === 1 ? '' : 's'}`),
      menuItem('Isolate', { icon: 'target', onClick: () => { viewer.isolate(ids); refreshTree(); } }),
      viewer.hiddenCount ? menuItem('Show all', { icon: 'eye', kbd: 'Shift H', onClick: () => { viewer.showAll(); refreshTree(); } }) : null,
      menuItem(anyVisible ? 'Hide' : 'Show', { icon: anyVisible ? 'eyeoff' : 'eye', onClick: () => { viewer.setVisible(ids, !anyVisible); refreshTree(); } }),
      menuItem(allGhost ? 'Not transparent' : 'Transparent', { icon: 'ghost', onClick: () => { viewer.setGhosted(ids, !allGhost); refreshTree(); } }),
      menuItem('Zoom to group', { icon: 'fit', onClick: () => viewer.setView('fit', ids) }),
    ], x, y);
  }

  function selectionMenu(x: number, y: number): void {
    const ids = [...ctx.picked()];
    const allGhost = ids.every((id) => viewer.isGhosted(id));
    show([
      head(`${ids.length} parts selected`),
      menuItem(`Isolate ${ids.length} parts`, { icon: 'target', kbd: 'I', onClick: () => selectionAction('isolate') }),
      menuItem(`Hide ${ids.length} parts`, { icon: 'eyeoff', kbd: 'H', onClick: () => selectionAction('hide') }),
      viewer.hiddenCount ? menuItem('Show all', { icon: 'eye', kbd: 'Shift H', onClick: () => selectionAction('showAll') }) : null,
      menuItem(allGhost ? 'Not transparent' : 'Transparent', { icon: 'ghost', kbd: 'T', onClick: () => selectionAction('ghost') }),
      menuItem('Zoom to selection', { icon: 'fit', onClick: () => viewer.setView('fit', ids) }),
      sep(),
      menuItem('Send to agent', { icon: 'send', onClick: () => toAgent(agentSelection()) }),
      menuItem('Clear selection', { icon: 'x', kbd: 'Esc', onClick: () => ctx.setPicked([], null) }),
    ], x, y);
  }

  /** Right click next to the model: show everything again, clear the selection. Without either, no menu. */
  function viewerMenu(x: number, y: number): void {
    show([
      viewer.hiddenCount ? menuItem('Show all', { icon: 'eye', kbd: 'Shift H', onClick: () => selectionAction('showAll') }) : null,
      ctx.picked().length ? menuItem('Clear selection', { icon: 'x', kbd: 'Esc', onClick: () => ctx.setPicked([], null) }) : null,
    ], x, y);
  }

  // H hides, Shift H shows all, I isolates, T makes transparent, Escape clears the selection (as in the Electron app)
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || ctx.markupActive()) return;
    if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable=true]')) return;
    const k = e.key.toLowerCase();
    if (k === 'h' && e.shiftKey) selectionAction('showAll');
    else if (e.shiftKey) return;
    else if (k === 'h') selectionAction('hide');
    else if (k === 'i') selectionAction('isolate');
    else if (k === 't') selectionAction('ghost');
    else if (e.key === 'Escape' && ctx.picked().length && !e.defaultPrevented && !measureTool.isActive) ctx.setPicked([], null);
  });

  // ---- build error card --------------------------------------------------------------------------------------------

  async function renderError(): Promise<void> {
    const e = buildError;
    const card = $('errcard');
    $('viewer').classList.toggle('dim', !!e && viewer.partList().length > 0);
    if (!e) { card.hidden = true; return; }
    const when = e.at ? ` · ${new Date(e.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}` : '';
    $('err-where').textContent = `${e.file ? `${e.file}${e.line ? `, line ${e.line}` : ''}` : ERROR_KIND[e.kind] ?? e.kind}${when}`;
    $('err-msg').textContent = e.message;
    $('err-trace').textContent = e.traceback;
    $<HTMLButtonElement>('btn-err-details').disabled = !e.traceback;
    $<HTMLButtonElement>('btn-err-code').disabled = !e.file;
    card.hidden = false;
    const pc = $('err-code');
    pc.hidden = true;
    if (e.file && e.line) {
      try {
        textCache.delete(e.file);
        const src = (await readText(e.file)).split(/\r?\n/);
        if (buildError !== e) return;
        const a = Math.max(1, e.line - 1), b = Math.min(src.length, e.line + 2);
        pc.replaceChildren(...codeRows(src.slice(a - 1, b), a, { from: e.line, to: e.line, kind: 'er' }));
        pc.hidden = false;
      } catch { /* the file is not readable: the message is enough */ }
    }
  }
  $('btn-err-code').addEventListener('click', () => { if (buildError?.file) openCode(buildError.file, buildError.line ?? 1); });
  $('btn-err-agent').addEventListener('click', () => toAgent(errorText(buildError)));
  $('btn-err-details').addEventListener('click', () => {
    const t = $('err-trace');
    t.hidden = !t.hidden;
    $('btn-err-details').setAttribute('aria-expanded', String(!t.hidden));
  });
  $('btn-err-fold').addEventListener('click', () => {
    const folded = $('errcard').classList.toggle('folded');
    $('btn-err-fold').setAttribute('aria-expanded', String(!folded));
    $('btn-err-fold').setAttribute('aria-label', folded ? 'Expand message' : 'Collapse message');
  });

  // ---- banners -----------------------------------------------------------------------------------------------------

  // The cards at the bottom left move above a visible banner (the CSS reads --bn-h)
  const bannerObserver = new ResizeObserver(() => {
    const h = Math.max($('preview-banner').offsetHeight, $('file-banner').offsetHeight);
    if (h) $('viewer').style.setProperty('--bn-h', `${h}px`);
  });
  bannerObserver.observe($('preview-banner'));
  bannerObserver.observe($('file-banner'));

  function setBanner(kind: string, info: Banner | null): void {
    if (kind === 'preview') {
      previewing = !!info;
      $('preview-banner').hidden = !info;
      $('viewer').classList.toggle('preview', !!info);
      if (info) {
        $('bn-title').textContent = info.title;
        $('bn-sub').textContent = info.sub;
        $('bn-sub').title = info.sub;
        $('btn-restore').hidden = !info.restorable;
      }
    } else if (kind === 'file') {
      $('file-banner').hidden = !info;
      $('viewer').classList.toggle('fileview', !!info);
      fileRel = info ? info.title.replace(/^Viewing /, '') : null;
      if (info) {
        $('fb-title').textContent = info.title;
        $('fb-title').title = info.title;
        $('fb-sub').textContent = info.sub;
        $('fb-hint').textContent = info.hint ?? '';
      }
    }
    void renderError();
  }
  $('btn-live').addEventListener('click', () => post({ type: 'ext', op: 'back_to_model' }));
  $('btn-restore').addEventListener('click', () => post({ type: 'ext', op: 'restore' }));
  $('btn-file-back').addEventListener('click', () => post({ type: 'ext', op: 'back_to_model' }));

  // ---- what Rust sends ---------------------------------------------------------------------------------------------

  async function measureDemo(): Promise<void> {
    const build = map?.build;
    const first = viewer.partList()[0];
    if (!build || !first) { post({ type: 'ext', op: 'selftest_result', ok: false, error: 'no build id or no part', source }); return; }
    const prep = await measureApi.prepare(source, build);
    const response = await measureApi.query(source, { build, a: { part: first.id, kind: 'face', id: 1, point: null } });
    post({ type: 'ext', op: 'selftest_result', ok: response.ok, prep, response, source });
  }

  const extrasState = () => ({
    source, build: map?.build ?? null, mapParts: map?.parts.length ?? 0,
    selcard: $('selcard').hidden ? '' : `${$('sel-name').textContent} · ${$('info').textContent}`,
    errcard: $('errcard').hidden ? '' : `${$('err-where').textContent} · ${$('err-msg').textContent}`,
    previewBanner: $('preview-banner').hidden ? '' : `${$('bn-title').textContent} | ${$('bn-sub').textContent}`,
    fileBanner: $('file-banner').hidden ? '' : `${$('fb-title').textContent} | ${$('fb-sub').textContent}`,
    previewing, units, measureEnabled: !mbtn.disabled,
  });

  return {
    measure: measureApi,
    receive(m) {
      switch (m.type) {
        case 'ext_reply': { const f = waiting.get(Number(m.rid)); if (f) { waiting.delete(Number(m.rid)); f(m.response); } return true; }
        case 'source': {
          const next = m.source as MeasureSource;
          const changed = JSON.stringify(next) !== JSON.stringify(source);
          source = next;
          const url = String(m.mapUrl ?? '');
          const urlChanged = url !== mapUrl;
          mapUrl = url;
          if (changed) { textCache.clear(); measureTool.reset(); }
          if (urlChanged) void loadMap().then(() => { measureTool.reset(); void renderSelection(); });
          return true;
        }
        case 'units':
          units = m.units === 'in' ? 'in' : 'mm';
          measureTool.setUnits(units);
          measureTool.setDecimals(Math.max(0, Math.min(6, Number(m.decimals) || 2)));
          return true;
        case 'build_error': buildError = (m.error as BuildErr | null) ?? null; void renderError(); return true;
        case 'banner': setBanner(String(m.kind), (m.info as Banner | null) ?? null); return true;
        // Self test of the app (SOMA_SELFTEST): measure the first face of the first part through Rust and report, or report the cards
        case 'measure_demo': void measureDemo(); return true;
        case 'extras_state': post({ type: 'ext', op: 'selftest_state', state: extrasState() }); return true;
        default: return false;
      }
    },
    afterLoad() {
      textCache.clear();
      void loadMap().then(() => { measureTool.reset(); void renderSelection(); void renderError(); });
      post({ type: 'ext', op: 'sync' });
    },
    selectionChanged(ids, primary, pick) {
      selection = primary ? { partId: primary, pick } : null;
      if (!ids.length) selection = null;
      void renderSelection();
    },
    stopMeasure() { if (measureTool.isActive) measureTool.setActive(false); },
    partMenu, groupMenu,
    contextAt(id, x, y) { if (id) partMenu(id, x, y); else viewerMenu(x, y); },
    state() { return { ...extrasState(), measure: measureTool.state(), agentSelection: agentSelection() }; },
  };
}

function htmlNodes(html: string): Node[] {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return [...t.content.childNodes];
}
