// The cards of the tools (Section, Explode, ...) as native panels. The tools themselves stay here: they keep driving their
// DOM, so this file only (1) reports what each card shows as `panel_state` (rust/app/src/app/floating.rs draws it), and
// (2) does what the native panel asks for as `panel_cmd`, by pressing the same hidden controls a person would have pressed.
// The texts the tools write (hints, "Step 1 of 3") are already in the chosen language: i18n.ts translates the DOM.
import { $ } from '../../../app/src/renderer/ui';

type Post = (m: object) => void;
type Snap = Record<string, unknown>;
interface Panel { snap(): Snap; cmd(name: string, value: unknown): void }

const el = <T extends HTMLElement = HTMLElement>(id: string): T => $<T>(id);
const text = (id: string): string => el(id).textContent?.trim() ?? '';
const click = (id: string): void => el(id).click();
const rangeOf = (id: string) => { const r = el<HTMLInputElement>(id); return { min: Number(r.min), max: Number(r.max), step: Number(r.step) || 1, value: Number(r.value), disabled: r.disabled }; };
const button = (id: string) => { const b = el<HTMLButtonElement>(id); return { disabled: b.disabled, on: b.getAttribute('aria-pressed') === 'true' || b.classList.contains('on') }; };

/** A slider moved by the native panel: the same two events the browser fires for a person. */
function setRange(id: string, v: number): void {
  const r = el<HTMLInputElement>(id);
  r.value = String(v);
  r.dispatchEvent(new Event('input', { bubbles: true }));
  r.dispatchEvent(new Event('change', { bubbles: true }));
}

const section: Panel = {
  snap() {
    const on = [...el('section-axes').querySelectorAll<HTMLButtonElement>('[data-axis]')].find((b) => b.getAttribute('aria-checked') === 'true');
    return {
      visible: !el('section-card').hidden, axis: on?.dataset.axis ?? 'x', waiting: !!on?.classList.contains('waiting'),
      label: text('section-label'), range: rangeOf('section-range'), value: el<HTMLInputElement>('section-value').value, unit: text('section-unit'),
      hint: text('section-hint'), flip: button('btn-section-flip'), look: button('btn-section-look'),
    };
  },
  cmd(name, v) {
    if (name === 'axis') el('section-axes').querySelector<HTMLButtonElement>(`[data-axis="${String(v)}"]`)?.click();
    else if (name === 'range') setRange('section-range', Number(v));
    else if (name === 'value') { const i = el<HTMLInputElement>('section-value'); i.value = String(v); i.dispatchEvent(new Event('change', { bubbles: true })); }
    else if (name === 'flip') click('btn-section-flip');
    else if (name === 'look') click('btn-section-look');
    else if (name === 'close') click('btn-section-close');
  },
};

const EXPLODE_BUTTONS: Record<string, string> = {
  back: 'btn-explode-back', assemble: 'btn-explode-assemble', play: 'btn-explode-play', next: 'btn-explode-next',
  trails: 'btn-explode-trails', fit: 'btn-explode-fit', close: 'btn-explode-close', send: 'btn-explode-agent',
};

const explode: Panel = {
  snap() {
    const speed = el<HTMLSelectElement>('explode-speed');
    return {
      visible: !el('explode-card').hidden, range: rangeOf('explode-range'), value: text('explode-value'),
      step: text('explode-step'), names: el('explode-names').hidden ? '' : text('explode-names'),
      hint: el('explode-hint').hidden ? '' : text('explode-hint'), warn: el('explode-hint').classList.contains('warn'),
      speed: speed.value, speedDisabled: speed.disabled,
      back: button('btn-explode-back'), assemble: button('btn-explode-assemble'), play: button('btn-explode-play'), next: button('btn-explode-next'),
      send: button('btn-explode-agent'), trails: button('btn-explode-trails'),
    };
  },
  cmd(name, v) {
    if (name === 'range') setRange('explode-range', Number(v));
    else if (name === 'speed') { const s = el<HTMLSelectElement>('explode-speed'); s.value = String(v); s.dispatchEvent(new Event('change', { bubbles: true })); }
    else if (EXPLODE_BUTTONS[name]) click(EXPLODE_BUTTONS[name]);
  },
};

/** The card is on screen: not hidden, and not put away by the state of the viewer (measuring hides the selection card). */
const shown = (id: string): boolean => { const c = el(id); return !c.hidden && getComputedStyle(c).display !== 'none'; };

/** The few lines of code under the selection (rows of `.cl` with a number and the text, between two `.ph` lines). */
function peek(id = 'code'): Snap {
  const box = el(id);
  const heads = [...box.querySelectorAll<HTMLElement>(':scope > .ph')];
  const rows = [...box.querySelectorAll<HTMLElement>(':scope > .cl')].map((r) => ({
    n: r.querySelector('.ln')?.textContent ?? '', t: r.lastElementChild?.textContent ?? '', hl: r.classList.contains('hl') || r.classList.contains('er'),
  }));
  const first = rows.length ? heads[0] : null;
  return {
    file: first?.children[0]?.textContent ?? '', lines: first?.children[1]?.textContent ?? '', rows,
    // a head after the rows ("... to line 9") or the only line ("file not readable")
    more: heads.length > (rows.length ? 1 : 0) ? heads.at(-1)?.textContent ?? '' : '',
    plain: !rows.length && heads[0] ? heads[0].textContent ?? '' : '',
  };
}

const selection: Panel = {
  snap() {
    return {
      visible: shown('selcard'), name: text('sel-name'), tip: el('sel-name').title,
      swatch: getComputedStyle(el('sel-swatch')).backgroundColor, info: text('info'), peek: peek(),
      code: button('btn-sel-code'), agent: button('btn-sel-agent'),
    };
  },
  cmd(name) {
    if (name === 'close') click('btn-sel-close');
    else if (name === 'code') click('btn-sel-code');
    else if (name === 'agent') click('btn-sel-agent');
  },
};

/** The rows the measure tool writes, by what they are (the classes of `measuretool.ts`'s `render`). */
function measureRows(): Snap[] {
  const t = (n: Element | null | undefined): string => n?.textContent?.trim() ?? '';
  return [...el('measure-body').children].map((r): Snap => {
    const c = r.classList;
    if (c.contains('mc-load')) return { k: 'load', phase: t(r.querySelector('.grow')), time: t(r.querySelector('.mc-load-time')) };
    if (c.contains('mc-err')) return { k: 'err', t: t(r) };
    if (c.contains('mc-hint')) return { k: 'hint', t: t(r), warn: c.contains('warn') };
    if (c.contains('mc-main')) return { k: 'main', label: t(r.children[0]), value: t(r.children[1]) };
    if (c.contains('mc-sub')) return { k: 'sub', t: t(r) };
    if (c.contains('mc-row')) return { k: 'row', label: t(r.children[0]), value: t(r.children[1]) };
    if (c.contains('mc-sep')) return { k: 'sep' };
    if (c.contains('mc-ent')) return { k: 'ent', tag: t(r.children[0]), t: t(r.children[1]) };
    if (c.contains('mc-title')) return { k: 'title', what: t(r.children[0]), name: t(r.children[1]) };
    return { k: 'hint', t: t(r), warn: false };
  });
}

const measure: Panel = {
  snap() {
    return { visible: shown('measure-card'), rows: measureRows(), again: button('btn-measure-again'), agent: button('btn-measure-agent') };
  },
  cmd(name) {
    if (name === 'close') click('btn-measure-close');
    else if (name === 'again') click('btn-measure-again');
    else if (name === 'agent') click('btn-measure-agent');
  },
};

/** The build error card. */
const error: Panel = {
  snap() {
    const code = el('err-code');
    return {
      visible: shown('errcard'), where: text('err-where'), msg: el('err-msg').textContent ?? '',
      folded: el('errcard').classList.contains('folded'),
      details: { disabled: el<HTMLButtonElement>('btn-err-details').disabled, on: el('btn-err-details').getAttribute('aria-expanded') === 'true' },
      trace: el('err-trace').hidden ? '' : el('err-trace').textContent ?? '',
      peek: code.hidden ? null : peek('err-code'), code: button('btn-err-code'),
    };
  },
  cmd(name) {
    if (name === 'fold') click('btn-err-fold');
    else if (name === 'details') click('btn-err-details');
    else if (name === 'code') click('btn-err-code');
    else if (name === 'agent') click('btn-err-agent');
  },
};

/** The banner of an older version ("view only") and the one of a file of the project. */
const preview: Panel = {
  snap() { return { visible: shown('preview-banner'), title: text('bn-title'), sub: text('bn-sub'), restorable: !el('btn-restore').hidden }; },
  cmd(name) { if (name === 'live') click('btn-live'); else if (name === 'restore') click('btn-restore'); },
};
const fileview: Panel = {
  snap() { return { visible: shown('file-banner'), title: text('fb-title'), sub: text('fb-sub'), hint: text('fb-hint') }; },
  cmd(name) { if (name === 'back') click('btn-file-back'); },
};

/** The panels this page reports. Others are added here as they become native. */
const panels: Record<string, Panel> = { section, explode, selection, measure, error, preview, fileview };

type Message = { type: string } & Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export function installPanels(post: Post): { handle(m: Message): boolean; resend(): void } {
  const last = new Map<string, string>();
  const report = (id: string, p: Panel): void => {
    let s: string;
    try { s = JSON.stringify(p.snap()); } catch { return; }
    if (last.get(id) === s) return;
    last.set(id, s);
    post({ type: 'ext', op: 'panel_state', id, state: JSON.parse(s) });
  };
  // Polled: the tools change their DOM from many places (a slider, a key, an animation frame), and a comparison of a few
  // hundred bytes ten times a second costs nothing next to the 3D scene
  setInterval(() => { for (const [id, p] of Object.entries(panels)) report(id, p); }, 100);
  return {
    handle(m) {
      if (m.type !== 'panel_cmd') return false;
      panels[String(m.id)]?.cmd(String(m.cmd), m.value);
      return true;
    },
    resend: () => last.clear(),
  };
}
