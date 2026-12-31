// The Story pane: only what a player needs to read. Your move, the outcome, the narration.
import type { TimelineEvent } from '../../../shared/types';

export const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function rollText(ev: Extract<TimelineEvent, { type: 'gamemaster' }>): string {
  const r = ev.roll;
  if (!r?.visible) return '';
  const mod = r.modifier ? ` ${r.modifier > 0 ? '+' : '−'} ${Math.abs(r.modifier)}` : '';
  const band = r.band === 'hit' ? 'success' : r.band === 'partial' ? 'success at a cost' : 'miss';
  return `${r.dice.join(' + ')}${mod} = ${r.total} · ${band}`;
}

function part(ev: TimelineEvent): string {
  switch (ev.type) {
    case 'player': return `<p class="s-move">${esc(ev.action)}</p>`;
    case 'gamemaster': {
      const roll = rollText(ev);
      if (!ev.announce && !roll) return '';
      return `<div class="s-gm">${esc(ev.announce)}${roll ? `<span>${esc(roll)}</span>` : ''}</div>`;
    }
    case 'narrator': return ev.narration.split(/\n+/).filter(Boolean).map((p) => `<p class="s-text">${esc(p)}</p>`).join('');
    case 'cutscene': return `<button class="s-cut" data-cut="${ev.turn}">▶&#xFE0E; ${esc(ev.cutscene.title || 'Replay cutscene')}</button>`;
    default: return '';
  }
}

export class Story {
  private key = '';
  onPlayCutscene: (turn: number) => void = () => {};

  constructor(private root: HTMLElement) {
    root.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cut]');
      if (b) this.onPlayCutscene(Number(b.dataset.cut));
    });
  }

  show(events: TimelineEvent[], count: number) {
    const turns = new Map<number, string>();
    for (const ev of events.slice(0, count)) {
      const html = part(ev);
      if (html) turns.set(ev.turn, (turns.get(ev.turn) ?? '') + html);
    }
    const html = [...turns].map(([t, h]) => `<section class="s-turn" data-turn="${t}"><h2>${t === 0 ? 'Opening' : `Turn ${t}`}</h2>${h}</section>`).join('')
      || '<p class="s-none">Press play to begin, or Latest to jump to the newest moment.</p>';
    if (html === this.key) return;
    this.key = html;
    this.root.innerHTML = html;
    this.toLatest();
  }

  /** Puts the start of the newest turn at the top, so reading begins at its first line. */
  toLatest() {
    const last = this.root.querySelector<HTMLElement>('.s-turn:last-child');
    if (last) this.root.scrollTop = last.offsetTop - this.root.offsetTop;
  }
}
