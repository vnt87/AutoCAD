import { icon } from './icons';

export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

type Kid = Node | string | null | false | undefined;

/** Erzeugt ein Element. Text geht immer über textContent, nie über innerHTML (Namen kommen aus dem Projekt). */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & { className?: string } = {}, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const e = Object.assign(document.createElement(tag), props);
  for (const k of kids) if (k) e.append(k);
  return e;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** Kurze Meldung unten rechts. Fehler bleiben länger stehen. */
export function toast(text: string, kind: 'ok' | 'info' | 'error' = 'ok'): void {
  const t = $('toast');
  t.replaceChildren(el('span', { className: 'ti' }, icon(kind === 'error' ? 'alert' : kind === 'info' ? 'info' : 'check', 16, 2.1)), el('span', {}, text));
  t.className = kind;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, kind === 'error' ? 12000 : 6000);
}

/** Uhrzeit, bei älteren Tagen mit Datum: „14:02“, „yesterday 14:02“, „24 Sept 14:02“. */
export function fmtWhen(t: number | string, withToday = false): string {
  const d = new Date(t);
  const now = new Date();
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return withToday ? `today ${time}` : time;
  const y = new Date(now); y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return `yesterday ${time}`;
  return `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} ${time}`;
}

interface OpenMenu { menu: HTMLElement; anchor: HTMLElement | null; onClose?: () => void }

/**
 * Aufklappmenüs und Popover. Immer nur eines ist offen, es schließt bei Klick daneben, Escape und Größenänderung.
 * Einträge mit der Klasse `mi` schließen das Menü nach dem Klick, außer sie tragen `keep` (Schalter, Häkchen).
 */
class Menus {
  private cur: OpenMenu | null = null;

  constructor() {
    document.addEventListener('pointerdown', (e) => {
      const c = this.cur;
      if (c && !c.menu.contains(e.target as Node) && !c.anchor?.contains(e.target as Node)) this.close();
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.cur) { e.stopPropagation(); this.close(); } }, true);
    document.addEventListener('click', (e) => {
      const item = (e.target as HTMLElement).closest?.('.menu .mi');
      if (item && !item.classList.contains('keep') && this.cur?.menu.contains(item)) this.close();
    });
    window.addEventListener('resize', () => this.close());
    window.addEventListener('blur', () => this.close());
  }

  isOpen(menu: HTMLElement): boolean { return this.cur?.menu === menu; }

  /** Unter dem Auslöser öffnen (`beside`: links daneben, oben bündig), ist es schon offen: schließen. */
  toggle(menu: HTMLElement, anchor: HTMLElement, align: 'left' | 'right' | 'beside' = 'left', onClose?: () => void): void {
    if (this.isOpen(menu)) { this.close(); return; }
    const r = anchor.getBoundingClientRect();
    if (align === 'beside') this.show(menu, r.left - 8, r.top, anchor, 'right', onClose);
    else this.show(menu, align === 'left' ? r.left : r.right, r.bottom + 6, anchor, align, onClose);
  }

  /** An einer Stelle öffnen (Kontextmenü). */
  at(menu: HTMLElement, x: number, y: number, onClose?: () => void): void { this.show(menu, x, y, null, 'left', onClose); }

  close(): void {
    const c = this.cur;
    if (!c) return;
    this.cur = null;
    c.menu.hidden = true;
    c.anchor?.setAttribute('aria-expanded', 'false');
    c.onClose?.();
  }

  private show(menu: HTMLElement, x: number, y: number, anchor: HTMLElement | null, align: 'left' | 'right', onClose?: () => void): void {
    this.close();
    menu.hidden = false;
    menu.style.left = '0px'; menu.style.top = '0px';
    const w = menu.offsetWidth, h = menu.offsetHeight;
    let left = align === 'left' ? x : x - w;
    left = Math.max(8, Math.min(left, innerWidth - w - 8));
    let top = y;
    if (top + h > innerHeight - 8) top = Math.max(8, (anchor ? anchor.getBoundingClientRect().top - 6 : y) - h);
    menu.style.left = `${left}px`; menu.style.top = `${top}px`;
    anchor?.setAttribute('aria-expanded', 'true');
    this.cur = { menu, anchor, onClose };
  }
}

export const menus = new Menus();

/** Menüeintrag für dynamische Menüs. */
export function menuItem(label: string, opts: { icon?: string; kbd?: string; sub?: string; disabled?: boolean; onClick?: () => void; cls?: string } = {}): HTMLButtonElement {
  const b = el('button', { className: 'mi' + (opts.cls ? ' ' + opts.cls : ''), disabled: !!opts.disabled },
    opts.icon ? icon(opts.icon, 15) : el('span', { className: 'noico' }), el('span', { textContent: label }),
    opts.sub ? el('span', { className: 'sub', textContent: opts.sub }) : null,
    opts.kbd ? el('span', { className: 'k', textContent: opts.kbd }) : null);
  b.setAttribute('role', 'menuitem');
  if (opts.onClick) b.addEventListener('click', opts.onClick);
  return b;
}

export interface AskOptions { title: string; message: string; detail?: string; buttons: string[] }

/**
 * Rückfrage als Fenster in der App statt als weißer Dialog des Systems. Liefert den Index des Knopfs; der erste ist
 * der Standard (Enter), der letzte gilt als Abbrechen (Escape). Mehrere Rückfragen kommen nacheinander.
 */
let askQueue: Promise<unknown> = Promise.resolve();
export function ask(o: AskOptions): Promise<number> {
  const run = askQueue.then(() => showAsk(o));
  askQueue = run.catch(() => {});
  return run;
}

function showAsk(o: AskOptions): Promise<number> {
  return new Promise((resolve) => {
    const before = document.activeElement as HTMLElement | null;
    const cancel = o.buttons.length - 1;
    const btns = o.buttons.map((label, i) => el('button', { className: i === 0 ? 'btn primary' : 'btn', textContent: label, onclick: () => done(i) }));
    const dlg = el('div', { className: 'ask-dlg' },
      el('div', { className: 'ask-title' }, o.title),
      el('div', { className: 'ask-msg' }, o.message),
      o.detail ? el('div', { className: 'ask-detail' }, o.detail) : null,
      el('div', { className: 'ask-btns' }, ...btns));
    dlg.setAttribute('role', 'alertdialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-label', o.title);
    const scrim = el('div', { className: 'ask-scrim' }, dlg);
    // Tasten gehören solange nur dem Dialog: Escape soll nicht zusätzlich Einstellungen oder Werkzeuge schließen
    const onKey = (e: KeyboardEvent) => {
      e.stopImmediatePropagation();
      if (e.key === 'Escape') { e.preventDefault(); done(cancel); }
      else if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement && dlg.contains(e.target))) { e.preventDefault(); done(0); }
      else if (e.key === 'Tab') {
        e.preventDefault();
        const at = btns.indexOf(document.activeElement as HTMLButtonElement);
        btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      }
    };
    function done(i: number): void {
      window.removeEventListener('keydown', onKey, true);
      scrim.remove();
      before?.focus?.();
      resolve(i);
    }
    window.addEventListener('keydown', onKey, true);
    document.body.append(scrim);
    btns[0].focus();
  });
}

/**
 * Drag a tool card out of its stack at the bottom left by its header, so that it does not cover the model (the stack
 * itself stays as in draft 2, E62). A card stays where it is dropped and stays inside `clip` (the work area, so a
 * card may also rest over the columns); a double-click on its header puts it back into the stack. Only direct
 * children of `cards` with a header (`.mc-hd` or `.sc-hd`) become draggable; the buttons keep working.
 */
export function makeCardsDraggable(cards: HTMLElement, clip: HTMLElement): void {
  interface Drag { card: HTMLElement; off: [number, number] }
  const drags: Drag[] = [];
  const M = 8; // margin to the edge of the clip area
  /**
   * The offset that brings the card to (`wantL`, `wantT`), kept inside `clip`. `stack` is where the card stands in
   * the stack (its rect without the transform of a former drag). A card larger than the clip area may hang over an
   * edge, but a strip of it stays inside. Without a size (a hidden card or area) the result is null: the offset
   * stays as it is.
   */
  function fit(card: HTMLElement, stack: [number, number], wantL: number, wantT: number): [number, number] | null {
    const r = card.getBoundingClientRect(), v = clip.getBoundingClientRect();
    if (!r.width || !r.height || !v.width || !v.height) return null;
    const axis = (want: number, size: number, start: number, span: number, base: number): number => {
      const lo = start + M - Math.max(0, size - (span - 2 * M));
      const hi = start + span - M - Math.min(size, span - 2 * M);
      return Math.min(Math.max(want, lo), hi) - base;
    };
    return [axis(wantL, r.width, v.left, v.width, stack[0]), axis(wantT, r.height, v.top, v.height, stack[1])];
  }
  /** Where the card stands in the stack right now: its rect without the transform of a former drag. */
  const stackOf = (d: Drag): [number, number] => {
    const r = d.card.getBoundingClientRect();
    return [r.left - d.off[0], r.top - d.off[1]];
  };
  const apply = (d: Drag): void => {
    d.card.style.transform = d.off[0] || d.off[1] ? `translate(${d.off[0]}px, ${d.off[1]}px)` : '';
    if (!d.off[0] && !d.off[1]) d.card.style.zIndex = '';
  };
  for (const card of cards.querySelectorAll<HTMLElement>(':scope > .float')) {
    const hd = card.querySelector<HTMLElement>(':scope > .mc-hd, :scope > .sc-hd');
    if (!hd) continue;
    const d: Drag = { card, off: [0, 0] };
    drags.push(d);
    let drag: { id: number; x: number; y: number; off: [number, number] } | null = null;
    hd.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return;
      e.preventDefault();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, off: [d.off[0], d.off[1]] };
      card.classList.add('dragging');
      card.style.zIndex = '30'; // above the other cards, whatever their place in the stack
      try { hd.setPointerCapture(e.pointerId); } catch { /* a synthetic pointer (the tests): the events reach the header anyway */ }
    });
    hd.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      // The wanted place: the stack position plus the offset at the start of the drag plus the distance so far.
      // At the edge of the clip area the card stops exactly there instead of moving back and forth.
      const stack = stackOf(d);
      d.off = fit(d.card, stack, stack[0] + drag.off[0] + (e.clientX - drag.x), stack[1] + drag.off[1] + (e.clientY - drag.y)) ?? d.off;
      apply(d);
    });
    const end = (e: PointerEvent) => {
      if (!drag || (e.type === 'pointerup' && drag.id !== e.pointerId)) return;
      drag = null;
      card.classList.remove('dragging');
    };
    hd.addEventListener('pointerup', end);
    hd.addEventListener('pointercancel', end);
    // Double-click on the header: the card goes back into the stack
    hd.addEventListener('dblclick', () => { drag = null; card.classList.remove('dragging'); d.off = [0, 0]; apply(d); });
  }
  // A resized window or column: a card that was moved stays inside the clip area
  new ResizeObserver(() => {
    for (const d of drags) if (d.off[0] || d.off[1]) {
      const stack = stackOf(d);
      d.off = fit(d.card, stack, stack[0], stack[1]) ?? d.off;
      apply(d);
    }
  }).observe(clip);
}
