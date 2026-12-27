// The page `soma share` writes (python/soma/share.py, ROADMAP-2.0 Stage 7): the model to look at, its build plan and, only when the person
// ticked it, the source code. One file that opens from the disk without a connection: the design is in the page, nothing is
// fetched and nothing goes out (the page's Content-Security-Policy forbids both). `npm run build:share` writes the bundle to
// python/soma/data/share.js, the package `soma` ships it.
import { Busy } from '../../../app/src/renderer/busy';
import { ExplodeTool } from '../../../app/src/renderer/explodetool';
import { hydrateIcons, icon } from '../../../app/src/renderer/icons';
import { SectionTool } from '../../../app/src/renderer/sectiontool';
import { $, el } from '../../../app/src/renderer/ui';
import { Viewer, type ViewName } from '../../../app/src/renderer/viewer';
import { VIEWER_HTML } from './dom';
import { setLanguage } from './i18n';
import { installPlan } from './plan';
import css from './viewer.css';
import extraCss from './viewer-extra.css';
import shareCss from './share.css';

interface Make { name: string; names: string[]; qty: number; size: number[]; stock: string; stock_size: number; how: string; material: string | null; note: string | null; grams: number | null; color: string | null; mirror_of: string | null }
interface Step { kind: string; parts: string[]; onto: string[]; title: string | null; text: string; tools: string[] }
interface Design {
  title: string; created: string; parts: string[];
  plan: { make: Make[]; buy: { name: string; qty: number; note: string | null }[]; steps: Step[]; own_steps: boolean } | null;
  files: { name: string; text: string }[];
}

const design = JSON.parse(document.getElementById('design')!.textContent!) as Design;
const vietnamese = /^vi\b/i.test(navigator.language || '');

const VI: Record<string, string> = {
  'View only': 'Chỉ xem', Parts: 'Chi tiết', Buy: 'Mua', Steps: 'Các bước', Code: 'Mã nguồn', print: 'in 3D', laser: 'cắt laser', cut: 'cắt', mill: 'phay',
  turn: 'tiện', bend: 'uốn', other: 'khác', 'Start with {}': 'Bắt đầu với {}', 'Fasten with {}': 'Bắt chặt bằng {}', 'Add {} to {}': 'Lắp {} vào {}',
  'Place {}': 'Đặt {}', '{} and {} more': '{} và {} chi tiết khác', '{} mm thick': 'dày {} mm', 'about {} g': 'khoảng {} g', 'mirror image of {}': 'đối xứng gương của {}',
  'Tools: {}': 'Dụng cụ: {}', 'Whole model': 'Cả mô hình', 'Suggested from what touches what.': 'Gợi ý dựa trên các chi tiết chạm nhau.',
  'Sizes and weights are calculated from the model. Check them before you cut or buy.': 'Kích thước và khối lượng được tính từ mô hình. Hãy kiểm tra trước khi cắt hoặc mua.',
  'This browser cannot show 3D models: {}': 'Trình duyệt này không hiển thị được mô hình 3D: {}', 'The plan is still here.': 'Bản kế hoạch vẫn xem được.',
};
const t = (key: string, ...args: (string | number)[]): string => { let i = 0; return ((vietnamese ? VI[key] : undefined) ?? key).replace(/\{\}/g, () => String(args[i++])); };

for (const text of [css, extraCss, shareCss]) document.head.append(Object.assign(document.createElement('style'), { textContent: text }));
const light = matchMedia('(prefers-color-scheme: light)');
const theme = () => { document.documentElement.dataset.theme = light.matches ? 'light' : 'dark'; };
theme();

const page = el('div', { id: 'page' });
const mount = el('div', { id: 'app' });
mount.innerHTML = VIEWER_HTML; // our own markup, nothing of the design
const side = el('aside', { id: 'side', translate: false });
page.append(mount, side);
document.body.append(page);
hydrateIcons();

// ---- the 3D view ----------------------------------------------------------------------------------------------------

let viewer: Viewer | null = null;
let plan: ReturnType<typeof installPlan> | null = null;

/** Only these parts, the new ones in color. `null`: the model as it is. */
function show(only: string[] | null, now: string[]): void {
  plan?.handle(only || now.length ? { type: 'plan', show: only, now, fit: !!only } : { type: 'plan' });
}

async function model(): Promise<ArrayBuffer> {
  const text = document.getElementById('glb')!.textContent!.trim();
  const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

async function start(): Promise<void> {
  viewer = new Viewer($('viewer'));
  const v = viewer;
  v.attachCube($('cube-view'));
  light.addEventListener('change', () => { theme(); v.requestRender(); });
  $('btn-axes').addEventListener('click', () => {
    const on = $('btn-axes').getAttribute('aria-pressed') !== 'true';
    $('btn-axes').setAttribute('aria-pressed', String(on));
    v.setAxes(on);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) => b.addEventListener('click', () => v.setView(b.dataset.view as ViewName)));
  const section = new SectionTool({
    card: $('section-card'), button: $<HTMLButtonElement>('btn-section'), close: $<HTMLButtonElement>('btn-section-close'),
    axes: $('section-axes'), label: $('section-label'), range: $<HTMLInputElement>('section-range'), value: $<HTMLInputElement>('section-value'), unit: $('section-unit'),
    hint: $('section-hint'), flip: $<HTMLButtonElement>('btn-section-flip'), look: $<HTMLButtonElement>('btn-section-look'),
  }, { viewer: v });
  const explode = new ExplodeTool({
    card: $('explode-card'), button: $<HTMLButtonElement>('btn-explode'), close: $<HTMLButtonElement>('btn-explode-close'),
    range: $<HTMLInputElement>('explode-range'), value: $('explode-value'), hint: $('explode-hint'),
    trails: $<HTMLButtonElement>('btn-explode-trails'), fit: $<HTMLButtonElement>('btn-explode-fit'), viewerEl: $('viewer'),
    back: $<HTMLButtonElement>('btn-explode-back'), play: $<HTMLButtonElement>('btn-explode-play'), next: $<HTMLButtonElement>('btn-explode-next'),
    step: $('explode-step'), send: $<HTMLButtonElement>('btn-explode-agent'),
  }, {
    viewer: v, busy: new Busy(), insert: () => { /* no agent here */ },
    beforeOn: () => { if (section.state().active) section.setActive(false); choose(null); },
    settled: () => section.refresh(),
  });
  plan = installPlan({ viewer: v, post: () => { /* nobody to tell */ }, endOthers: () => { if (explode.isActive) explode.setActive(false, false); if (section.state().active) section.setActive(false); } });
  setLanguage(vietnamese ? 'vi' : 'en');
  document.title = design.title; // setLanguage gives it the viewer's
  await v.load(await model());
  document.documentElement.dataset.ready = String(v.partList().length); // for the tests
}

// ---- the plan -------------------------------------------------------------------------------------------------------

const num = (v: number) => String(Number(v.toFixed(1)));
function list(names: string[], most = 6): string {
  const first = names.slice(0, most).join(', ');
  return names.length > most ? t('{} and {} more', first, names.length - most) : first;
}
/** As plan.step_title and plan.size_text in python/soma/plan.py say it. */
function stepTitle(s: Step): string {
  if (s.title) return s.title;
  if (s.kind === 'base') return t('Start with {}', list(s.parts));
  if (s.kind === 'fasten') return t('Fasten with {}', list(s.parts));
  return s.kind === 'add' && s.onto.length ? t('Add {} to {}', list(s.parts), list(s.onto, 3)) : t('Place {}', list(s.parts));
}
function sizeText(g: Make): string {
  if (g.stock === 'sheet') {
    const rest = [...g.size].sort((a, b) => Math.abs(a - g.stock_size) - Math.abs(b - g.stock_size)).slice(1).sort((a, b) => b - a);
    return `${num(rest[0])} x ${num(rest[1])} mm, ${t('{} mm thick', num(g.stock_size))}`;
  }
  if (g.stock === 'rod') return `⌀${num(g.stock_size)} x ${num([...g.size].sort((a, b) => Math.abs(b - g.stock_size) - Math.abs(a - g.stock_size))[0])} mm`;
  return `${g.size.map(num).join(' x ')} mm`;
}

type Tab = 'Parts' | 'Buy' | 'Steps' | 'Code';
const p = design.plan;
const tabs: Tab[] = [...(p?.make.length || design.parts.length ? ['Parts' as Tab] : []), ...(p?.buy.length ? ['Buy' as Tab] : []), ...(p?.steps.length ? ['Steps' as Tab] : []), ...(design.files.length ? ['Code' as Tab] : [])];
let tab: Tab = tabs[0] ?? 'Parts';
let chosen: number | null = null; // the row that is shown in 3D

const row = (i: number, title: string, right: string, lines: string[], color?: string | null): HTMLElement => {
  const b = el('button', { type: 'button', className: chosen === i ? 'item on' : 'item' });
  const head = el('span', { className: 'hd' });
  if (color) { const dot = el('span', { className: 'dot' }); dot.style.background = color; head.append(dot); }
  head.append(el('span', { className: 'nm', textContent: title }), el('span', { className: 'rt', textContent: right }));
  b.append(head, ...lines.filter(Boolean).map((x) => el('span', { className: 'ln', textContent: x })));
  b.addEventListener('click', () => choose(chosen === i ? null : i));
  return b;
};

function choose(i: number | null): void {
  if (chosen === i) return;
  chosen = i;
  if (i === null) show(null, []);
  else if (tab === 'Steps') show(p!.steps.slice(0, i + 1).flatMap((s) => s.parts), p!.steps[i].parts);
  else if (tab === 'Parts') show(null, p?.make[i]?.names ?? [design.parts[i]]);
  drawSide();
}

function drawSide(): void {
  const body = el('div', { className: 'list' });
  if (tab === 'Parts') {
    if (p?.make.length) p.make.forEach((g, i) => body.append(row(i, g.name, `${g.qty} ×`, [
      `${sizeText(g)} · ${t(g.how)}`, [g.material, g.grams ? t('about {} g', num(g.grams)) : null].filter(Boolean).join(' · '), g.mirror_of ? t('mirror image of {}', g.mirror_of) : '', g.note ?? ''], g.color)));
    else design.parts.forEach((n, i) => body.append(row(i, n, '', [])));
  } else if (tab === 'Buy') p!.buy.forEach((b) => body.append(el('div', { className: 'item' }, el('span', { className: 'hd' }, el('span', { className: 'nm', textContent: b.name }), el('span', { className: 'rt', textContent: `${b.qty} ×` })), ...(b.note ? [el('span', { className: 'ln', textContent: b.note })] : []))));
  else if (tab === 'Steps') {
    p!.steps.forEach((s, i) => body.append(row(i, `${i + 1}. ${stepTitle(s)}`, '', [s.text, s.tools.length ? t('Tools: {}', s.tools.join(', ')) : ''])));
    if (!p!.own_steps) body.append(el('p', { className: 'small', textContent: t('Suggested from what touches what.') }));
  } else for (const f of design.files) body.append(el('h3', { textContent: f.name }), el('pre', { textContent: f.text }));
  if (p && tab !== 'Code') body.append(el('p', { className: 'small', textContent: t('Sizes and weights are calculated from the model. Check them before you cut or buy.') }));

  const bar = el('div', { className: 'tabs', role: 'tablist' }, ...tabs.map((name) => {
    const b = el('button', { type: 'button', className: name === tab ? 'on' : '', textContent: t(name) });
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(name === tab));
    b.addEventListener('click', () => { if (tab === name) return; choose(null); tab = name; drawSide(); });
    return b;
  }));
  const top = side.querySelector('.list')?.scrollTop ?? 0, same = side.dataset.tab === tab;
  side.dataset.tab = tab;
  side.replaceChildren(
    el('header', {}, el('h1', { textContent: design.title }), el('p', {}, icon('eye', 13), ` ${t('View only')} · ${new Date(design.created).toLocaleDateString()}`)),
    ...(tabs.length > 1 ? [bar] : []), body);
  if (same) body.scrollTop = top;
}

drawSide();
start().catch((e) => {
  const why = String(e instanceof Error ? e.message : e);
  document.documentElement.dataset.ready = 'error';
  mount.replaceChildren(el('p', { className: 'no3d', textContent: `${t('This browser cannot show 3D models: {}', why)} ${t('The plan is still here.')}` }));
});
