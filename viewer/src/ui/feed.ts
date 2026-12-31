// The chat feed: one block per turn showing what each agent said and did.
import type { BuilderEvent, NarratorEvent, Op, TimelineEvent } from '../../../shared/types';
import { fmtBytes } from '../../../shared/ladder';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function el(html: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
}

function opChip(op: Op): string {
  switch (op.op) {
    case 'defineComponent': return `<span class="chip" title="${esc(op.doc ?? '')}">◆ ${esc(op.name)}</span>`;
    case 'add': return `<span class="chip" title="${esc(op.component)}">＋ ${esc(op.id)}</span>`;
    case 'update': return `<span class="chip">～ ${esc(op.id)}</span>`;
    case 'remove': return `<span class="chip">− ${esc(op.id)}</span>`;
    case 'environment': return `<span class="chip">☼ environment</span>`;
    case 'moveAvatar': return `<span class="chip">→ wanderer</span>`;
  }
  // Ladder engines define their own ops.
  const o = op as { op?: string; id?: string; name?: string };
  return `<span class="chip">${esc(String(o.op ?? '?'))}${o.id || o.name ? ` ${esc(String(o.id ?? o.name))}` : ''}</span>`;
}

function factChips(ev: NarratorEvent) {
  const sym = { add: '＋', change: '～', remove: '−' } as const;
  return ev.facts.map((f) => `<span class="chip" title="${esc(f.description)} — ${esc(f.placement)}">${sym[f.op]} ${esc(f.id)}</span>`).join('');
}

function builderBody(ev: BuilderEvent) {
  const code = ev.ops
    .filter((o): o is Extract<Op, { op: 'defineComponent' }> => o.op === 'defineComponent')
    .map((o) => `<details><summary>${esc(o.name)}.js · ${o.code.length} bytes</summary><pre>${esc(o.code)}</pre></details>`)
    .join('');
  const bad = ev.rejected.map((r) => `<span class="chip bad" title="${esc(r.error)}">✕ ${esc(String((r.op as { op?: string; id?: string; name?: string })?.id ?? (r.op as { name?: string })?.name ?? (r.op as { op?: string })?.op ?? 'op'))}</span>`).join('');
  return `<div>${esc(ev.notes)}</div><div class="chips">${ev.ops.map(opChip).join('')}${bad}</div>${code}`;
}

export function renderEvent(ev: TimelineEvent, runId: string): HTMLElement | null {
  switch (ev.type) {
    case 'player':
      return el(`<div class="msg player"><div class="who">Wanderer${ev.human ? ' (you)' : ''}</div><div class="action">${esc(ev.action)}</div><div class="thought">${esc(ev.thought)}</div></div>`);
    case 'narrator':
      return el(`<div class="msg narrator"><div class="who">Narrator${ev.human ? ' (you)' : ''}</div><div class="narration">${esc(ev.narration)}</div>${ev.movement ? `<div class="move">↳ ${esc(ev.movement)}</div>` : ''}<div class="chips">${factChips(ev)}</div></div>`);
    case 'builder':
      return el(`<div class="msg builder${ev.stage === 'polish' ? ' polish' : ''}"><div class="who">Builder${ev.stage === 'polish' ? ' · polish' : ''}${ev.attempts > 1 ? ` · ${ev.attempts} tries` : ''}</div>${builderBody(ev)}</div>`);
    case 'designer':
      return el(`<div class="msg designer"><div class="who">Graphic Designer${ev.human ? ' (you)' : ''}</div><div>${esc(ev.critique)}</div>${ev.requestUnlock ? `<div class="ask unlock">▲ asks for more room: ${esc(ev.unlockReason ?? '')}</div>` : ''}${ev.engineRequest ? `<div class="ask engine">⚙ asks for a new engine: ${esc(ev.engineRequest)}</div>` : ''}<ol class="suggest">${ev.suggestions.map((x) => `<li><code>${esc(x.target)}</code> ${esc(x.change)}</li>`).join('')}</ol>${ev.overview ? `<img class="shot" loading="lazy" src="runs/${esc(runId)}/${esc(ev.overview)}" alt="Overview the designer reviewed">` : ''}<details><summary>style guide</summary><div class="guide">${esc(ev.styleGuide)}</div></details></div>`);
    case 'render': {
      if (!ev.shot && !ev.errors.length) return null;
      const label = ev.final === false ? 'after build' : 'view';
      const size = ev.bytes !== undefined ? `${fmtBytes(ev.bytes)}` : `${ev.triangles.toLocaleString()} triangles`;
      return el(`<div class="msg system">${ev.shot ? `<img class="shot" loading="lazy" src="runs/${esc(runId)}/${esc(ev.shot)}" alt="What the wanderer sees after turn ${ev.turn}">` : ''}${ev.errors.map((e) => `<div>⚠ ${esc(e)}</div>`).join('')}<div>${label} · ${size}</div></div>`);
    }
    case 'budget':
      return el(`<div class="banner budget"><b>▲ Budget ${ev.tier === 0 ? 'starts at' : 'unlocked:'} ${fmtBytes(ev.limit)}</b>${esc(ev.reason)}</div>`);
    case 'engineer':
      return el(`<div class="msg engineer"><div class="who">Engineer · ${ev.ok ? `built ${esc(ev.version ?? '')}` : 'failed'} · ${ev.minutes} min</div><div class="request">Request: ${esc(ev.request)}</div><div>${esc(ev.notes)}</div>${ev.problems.length ? `<div class="chips">${ev.problems.map((p) => `<span class="chip bad">${esc(p)}</span>`).join('')}</div>` : ''}</div>`);
    case 'gamemaster': {
      const r = ev.roll;
      const roll = r ? (r.visible
        ? `<div class="rollline">${esc(r.presentation || 'dice')}: ${r.dice.join(' + ')}${r.modifier ? ` ${r.modifier > 0 ? '+' : '−'} ${Math.abs(r.modifier)}` : ''} = ${r.total} · ${r.band === 'hit' ? 'success' : r.band === 'partial' ? 'success at a cost' : 'miss: fail forward'}${r.reason ? ` · ${esc(r.reason)}` : ''}</div>`
        : `<div class="rollline hidden">a hidden roll was made</div>`) : '';
      const grant = ev.grantRole ? `<div class="ask unlock">✧ Unlocked: next turn you play the ${esc(ev.grantRole.role === 'gamemaster' ? 'Game Master' : ev.grantRole.role === 'designer' ? 'Graphic Designer' : 'Narrator')}. ${esc(ev.grantRole.reason)}</div>` : '';
      const ops = ev.ops.map((o) => `<span class="chip">${esc(o.op)} ${esc(o.id)}</span>`).join('');
      return el(`<div class="msg gamemaster"><div class="who">Game Master${ev.human ? ' (you)' : ''} · ${esc(ev.pacing)}</div><div class="announce">${esc(ev.announce)}</div>${roll}<div>${esc(ev.ruling)}</div>${grant}${ev.breakthrough ? `<div class="breakthrough">★ breakthrough: ${esc(ev.breakthrough)}</div>` : ''}<div class="chips">${ops}</div></div>`);
    }
    case 'cutscene': {
      const c = ev.cutscene;
      return el(`<div class="msg cutscene"><div class="who">Cutscene · tier ${ev.tier + 1} · ${c.duration}s · ${c.shots.length} shot${c.shots.length === 1 ? '' : 's'}</div>${ev.breakthrough ? `<div class="breakthrough">★ BREAKTHROUGH · ${esc(ev.breakthrough)}</div>` : ''}${c.title ? `<div class="announce">${esc(c.title)}</div>` : ''}<div>${esc(ev.notes || c.style)}</div><div class="stills">${ev.stills.map((s) => `<img loading="lazy" src="runs/${esc(runId)}/${esc(s)}" alt="">`).join('')}</div><button data-play>▶ play cutscene</button></div>`);
    }
    case 'reviewer': {
      const sec = (label: string, text: string) => (text ? `<details><summary>${label}</summary><div class="guide">${esc(text)}</div></details>` : '');
      return el(`<div class="msg reviewer"><div class="who">Reviewer</div><div>${esc(ev.assessment)}</div>${sec('narrative → Narrator', ev.narrative)}${sec('visual → Designer', ev.visual)}${sec('detail → Builder', ev.builder)}${sec('questions → Wanderer', ev.wanderer)}${sec('viewer experience', ev.experience)}</div>`);
    }
    case 'engine':
      return el(`<div class="banner engine"><b>⚙ Engine ${esc(ev.version)}${ev.from ? ` takes over from ${esc(ev.from)}` : ''} · ${fmtBytes(ev.bytes)}</b>${esc(ev.notes)}</div>`);
    case 'keeper': {
      const list = (items: string[]) => (items.length ? `<ul class="suggest">${items.map((x) => `<li>${x}</li>`).join('')}</ul>` : '');
      const open = ev.threads.filter((t) => t.status === 'open').map((t) => esc(t.text));
      return el(`<div class="msg keeper"><div class="who">Story Keeper</div><div>${esc(ev.note)}</div><details><summary>the story so far, and this moment on film</summary><div class="guide">${esc(ev.spine)}</div>${open.length ? `<div class="guide">Still open:</div>${list(open)}` : ''}<div class="guide"><b>Look:</b> ${esc(ev.look)}</div><div class="guide"><b>Sound:</b> ${esc(ev.sound)}</div></details></div>`);
    }
    case 'system':
      return el(`<div class="msg system">${esc(ev.message)}</div>`);
  }
  return null;
}

export class Feed {
  private shown = 0;
  onPlayCutscene: (turn: number) => void = () => {};
  private turnEls = new Map<number, HTMLElement>();
  onSeekTurn: (turn: number) => void = () => {};

  constructor(private root: HTMLElement) {}

  /** Show exactly events[0..count). Appends when moving forward, rebuilds otherwise. */
  show(events: TimelineEvent[], count: number, runId: string) {
    if (count < this.shown) this.clear();
    for (let i = this.shown; i < count; i++) {
      const ev = events[i];
      let block = this.turnEls.get(ev.turn);
      if (!block) {
        block = el(`<div class="turn" data-turn="${ev.turn}"><h3>${ev.turn === 0 ? 'Genesis' : `Turn ${ev.turn}`}</h3></div>`);
        block.querySelector('h3')!.addEventListener('click', () => this.onSeekTurn(ev.turn));
        this.root.append(block);
        this.turnEls.set(ev.turn, block);
      }
      const node = renderEvent(ev, runId);
      if (node) {
        node.querySelector<HTMLButtonElement>('[data-play]')?.addEventListener('click', () => this.onPlayCutscene(ev.turn));
        block.append(node);
      }
    }
    this.shown = count;
    this.root.scrollTop = this.root.scrollHeight;
  }

  clear() {
    this.root.innerHTML = '';
    this.turnEls.clear();
    this.shown = 0;
  }
}
