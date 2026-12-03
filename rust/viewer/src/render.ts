// `soma render` in the Rust app (ISSUES I-031): pictures of the model drawn by a second, hidden viewer inside the same webview.
// It is the port of app/src/renderer/render.ts, which ran in the Electron app's own invisible window. A second window is not
// available here (the webview is a child of the GPUI window), so the job runs in this page instead: an off-screen stage with a
// fixed size and one pixel per pixel, so the picture never depends on the size of the visible viewer or on what the person has
// selected, hidden or exploded there.
//
// Protocol: Rust sends `{type: 'render_job', id, kind, width, height, view, dir, hide, only, fit, zoom, at, grid, model, anim,
// result}` (the files as URLs of the custom protocol), this answers with `{type: 'ext', op: 'render_done', id, ok, data?, error?,
// warnings}` where `data` is a PNG as a data URL. Video is not done here (it needs mediabunny, which is not installed in this
// folder, and WebCodecs in the system webviews is unverified); Rust refuses a video before it gets here.
import * as THREE from 'three';
import { AnimData, fmtTime } from '../../../app/src/renderer/animdata';
import { ResultLayer } from '../../../app/src/renderer/resultview';
import { Viewer, type ViewName } from '../../../app/src/renderer/viewer';
import type { ResultMeta } from '../../../app/src/shared/types';
import { paintOverlay } from './overlay';

interface Job {
  id: number; kind: 'still' | 'sheet'; width: number; height: number; view: string | null; dir: number[] | null;
  hide: string[]; only: string[]; fit: string[]; zoom: number; at: number; grid: [number, number];
  model: string; anim: string | null; result: string | null;
}

/** Camera of the job: direction, fitted parts and zoom. `forced`: also applies instead of an animation's own camera. */
interface Look { dir: THREE.Vector3 | null; view: ViewName; fit: string[] | undefined; zoom: number; forced: boolean }
interface Scene { anim: AnimData | null; legend: ResultMeta | null; ids: Map<string, string>; look: Look }

const VIEW_DIRS: Record<string, [number, number, number]> = {
  iso: [0.8, -1.2, 0.9], front: [0, -1, 0], back: [0, 1, 0], top: [0, 0, 1], bottom: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0],
};

export interface RenderApi { handle(m: { type: string } & Record<string, unknown>): boolean }

export function installRender(deps: { post: (m: object) => void; fetchBinary: (url: string) => Promise<ArrayBuffer> }): RenderApi {
  const { post, fetchBinary } = deps;
  let viewer: Viewer | null = null;
  let results: ResultLayer | null = null;

  /** Made on the first job: a second WebGL context costs memory the person may never need. */
  function stage(): { viewer: Viewer; results: ResultLayer } {
    if (viewer && results) return { viewer, results };
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    // Hidden but laid out (display:none would give the canvas no size); out of the way of every click
    el.style.cssText = 'position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;overflow:hidden;z-index:-1';
    el.append(Object.assign(document.createElement('style'), { textContent: '.v-overlay{display:none}' }));
    document.body.append(el);
    viewer = new Viewer(el, { pixelRatio: 1 });
    results = new ResultLayer(viewer);
    return { viewer, results };
  }

  /** Names of --hide, --only and --fit as part ids: a part, a group (with everything below) or "group/part". */
  function resolveNames(v: Viewer, specs: string[], what: string): string[] {
    const parts = v.partList();
    const out = new Set<string>();
    for (const raw of specs) {
      const spec = raw.trim().replace(/^\/+|\/+$/g, '');
      let hit = parts.filter((p) => p.name === raw.trim());
      if (!hit.length) hit = parts.filter((p) => p.group && (p.group === spec || p.group.startsWith(`${spec}/`)));
      if (!hit.length) {
        const i = spec.lastIndexOf('/');
        if (i > 0) hit = parts.filter((p) => p.name === spec.slice(i + 1) && p.group === spec.slice(0, i));
      }
      if (!hit.length) {
        const names = parts.slice(0, 30).map((p) => `'${p.name}'`).join(', ') + (parts.length > 30 ? ' ...' : '');
        const groups = [...new Set(parts.flatMap((p) => (p.group ?? '').split('/').map((_, k, a) => a.slice(0, k + 1).join('/')).filter(Boolean)))].sort();
        throw new Error(`${what} '${raw}' does not exist in the model. Parts: ${names}.${groups.length ? ` Groups: ${groups.map((g) => `'${g}'`).join(', ')}.` : ''}`);
      }
      for (const p of hit) out.add(p.id);
    }
    return [...out];
  }

  async function prepare(s: { viewer: Viewer; results: ResultLayer }, job: Job): Promise<Scene> {
    const { viewer: v, results: r } = s;
    r.hide();
    v.setPoses(null);
    v.setAnimState(null);
    v.setPainter(null);
    v.clear();
    v.resizeTo(job.width, job.height);
    await v.load(await fetchBinary(job.model));
    const legend = job.result ? await r.show(await fetchBinary(job.result)) : null;
    const anim = job.anim ? await AnimData.parse(await fetchBinary(job.anim)) : null;
    const ids = new Map(v.partList().map((p) => [p.name, p.id]));
    // Hiding comes on top of what an animation hides; the view is fitted to what stays visible
    if (job.only.length) v.isolate(resolveNames(v, job.only, '--only'));
    if (job.hide.length) v.setVisible(resolveNames(v, job.hide, '--hide'), false);
    const fit = job.fit.length ? resolveNames(v, job.fit, '--fit') : undefined;
    const look: Look = {
      dir: job.dir ? new THREE.Vector3(...(job.dir as [number, number, number])) : null, view: (job.view as ViewName | null) ?? 'iso', fit, zoom: job.zoom,
      forced: !!job.view || !!job.dir || !!fit || job.zoom !== 1,
    };
    return { anim, legend, ids, look };
  }

  const place = (v: Viewer, l: Look): void => v.viewFrom(l.dir ?? new THREE.Vector3(...(VIEW_DIRS[l.view] ?? VIEW_DIRS.iso)), l.fit, l.zoom);

  /** The state at time t (without an animation: the chosen view) and a picture of it. */
  function frame(st: { viewer: Viewer; results: ResultLayer }, s: Scene, t: number, stamp: string | null, forceView: boolean): HTMLCanvasElement {
    const { viewer: v, results: r } = st;
    // FEM: the picture shows the deformation exaggerated (as the viewer does on opening), the legend says how much
    let content: Parameters<typeof paintOverlay>[3] = { legend: s.legend, legendNote: s.legend ? r.deformNote() : null, stamp };
    let labels: { text: string; at: THREE.Vector3 }[] = [];
    if (s.anim) {
      const f = s.anim.frame(t);
      const byId = (names: Iterable<string>) => new Set([...names].map((n) => s.ids.get(n)).filter((x): x is string => !!x));
      const poses = new Map<string, THREE.Matrix4>();
      for (const [n, m] of f.poses) { const id = s.ids.get(n); if (id) poses.set(id, m); }
      v.setPoses(poses);
      v.setAnimState({ hidden: byId(f.hidden), ghost: byId(f.ghost), highlight: byId(f.highlight) });
      if (forceView) place(v, s.look);
      else v.setCamera(f.camera.position, f.camera.target);
      content = { ...content, caption: f.caption, title: f.title };
      labels = f.labels;
    } else place(v, s.look);
    v.setPainter((g, w, h, project) => paintOverlay(g, w, h, {
      ...content, labels: labels.map((l) => ({ text: l.text, p: project(l.at) })).filter((l) => l.p).map((l) => ({ text: l.text, x: l.p!.x, y: l.p!.y })),
    }));
    return v.snapshot();
  }

  /** Contact sheet: stills spread evenly over the duration, each with its time; name and duration on top. */
  function sheet(st: { viewer: Viewer; results: ResultLayer }, s: Scene, job: Job): HTMLCanvasElement {
    const anim = s.anim!;
    const [cols, rows] = job.grid;
    const n = cols * rows, cw = job.width, ch = job.height, gap = 6, head = Math.round(Math.max(28, ch * 0.12));
    const c = document.createElement('canvas');
    c.width = cols * cw + (cols + 1) * gap;
    c.height = head + rows * ch + (rows + 1) * gap;
    const g = c.getContext('2d')!;
    g.fillStyle = '#121417';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#e6e8eb';
    g.font = `600 ${Math.round(head * 0.45)}px "IBM Plex Sans", "Segoe UI", sans-serif`;
    g.textBaseline = 'middle';
    g.fillText(`${anim.meta.name} · ${fmtTime(anim.duration)} · ${n} stills`, gap * 2, head / 2 + gap / 2);
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : (anim.duration * i) / (n - 1);
      g.drawImage(frame(st, s, t, fmtTime(t), s.look.forced), gap + (i % cols) * (cw + gap), head + gap + Math.floor(i / cols) * (ch + gap), cw, ch);
    }
    return c;
  }

  /** A PNG as a data URL (the host decodes it; the same way the markup picture travels). */
  function dataUrl(c: HTMLCanvasElement): Promise<string> {
    return new Promise((resolve, reject) => c.toBlob((b) => {
      if (!b) { reject(new Error('Could not create the PNG')); return; }
      const rd = new FileReader();
      rd.onload = () => resolve(String(rd.result));
      rd.onerror = () => reject(new Error('Could not read the PNG'));
      rd.readAsDataURL(b);
    }, 'image/png'));
  }

  async function run(job: Job): Promise<{ data: string }> {
    const st = stage();
    const s = await prepare(st, job);
    if (job.kind === 'still') return { data: await dataUrl(frame(st, s, s.anim ? Math.min(job.at, s.anim.duration) : 0, null, s.look.forced)) };
    if (!s.anim) throw new Error('A contact sheet needs an animation.');
    return { data: await dataUrl(sheet(st, s, job)) };
  }

  // One job at a time: the stage is shared
  let busy: Promise<void> = Promise.resolve();
  return {
    handle(m) {
      if (m.type !== 'render_job') return false;
      const job = m as unknown as Job;
      busy = busy.then(async () => {
        try {
          const out = await run(job);
          post({ type: 'ext', op: 'render_done', id: job.id, ok: true, data: out.data, warnings: [] });
        } catch (e) {
          post({ type: 'ext', op: 'render_done', id: job.id, ok: false, error: e instanceof Error ? e.message : String(e), warnings: [] });
        }
      });
      return true;
    },
  };
}
