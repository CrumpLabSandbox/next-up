// Makes one cutscene: the Director drafts it, it is checked and rendered to a contact
// sheet, and the Director reviews those frames and corrects them. Used by live runs and
// by recut.ts, which films earlier turns again.
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import type { Capture, Measure } from './capture';
import { checkComponent } from './check';
import { runCutsceneDirector } from './gm-agents';
import { validateCutscene, type Cutscene } from '../shared/cutscene';
import type { TimelineEvent, WorldState } from '../shared/types';

const CAST_TRIANGLES = 30_000;

export interface FilmJob {
  model: string; turn: number; events: TimelineEvent[]; state: WorldState; shot: string | null; tier: number; breakthrough: string | null;
  capture: Capture; dir: string; onCall?: () => void; prefix?: string; // still names start with this
}
export interface Film { cutscene: Cutscene; notes: string; stills: string[] }

const r1 = (v: number) => Math.round(v * 10) / 10;

export function describeScene(state: WorldState, sizes: Record<string, Measure>): string {
  return [
    `Wanderer at [${state.avatar.at.map(r1).join(', ')}], facing ${state.avatar.facing}° (0 = north = -Z)`,
    `Environment: ${JSON.stringify(state.env)}`,
    `Components: ${Object.values(state.components).map((c) => `${c.name} (${c.doc})`).join('; ')}`,
    `Entities (size = width, height, depth in m as built; low = lowest point relative to its position; figure = height of whatever stands at its own origin):\n${Object.values(state.entities).map((e) => {
      const m = sizes[e.id];
      return `- ${e.id} · ${e.component} ${JSON.stringify(e.params)} at [${e.at.map(r1).join(', ')}] rot ${e.rotation} scale ${e.scale}${m ? ` · size ${m.size.join('×')} low ${m.low} figure ${m.figure} · ${m.joints.length ? `joints: ${m.joints.join(' ')}` : 'rigid (no joints)'}` : ''}${e.fact ? ` · ${state.facts[e.fact]?.description.slice(0, 160) ?? e.fact}` : ''}`;
    }).join('\n')}`,
  ].join('\n');
}

async function checkCast(cs: Cutscene): Promise<string[]> {
  const problems: string[] = [];
  for (const m of cs.cast ?? []) {
    const users = (cs.props ?? []).filter((p) => p.component === m.name).map((p) => ({ id: `cut_${p.id}`, params: p.params ?? {} }));
    if (!users.length) problems.push(`cast ${m.name} is not used by any prop`);
    const res = await checkComponent(m.code, users);
    if (res.error) problems.push(`cast ${m.name}: ${res.error}`);
    for (const i of res.instances) {
      if (i.error) problems.push(`cast ${m.name}: ${i.error}`);
      if (i.triangles > CAST_TRIANGLES) problems.push(`cast ${m.name}: ${i.triangles} triangles, at most ${CAST_TRIANGLES}`);
    }
  }
  return problems;
}

export async function makeFilm(job: FilmJob): Promise<{ film: Film | null; problems: string[] }> {
  const { capture, state, turn } = job;
  const known = { entities: new Set(Object.keys(state.entities)), components: new Set(Object.keys(state.components)) };
  const scene = describeScene(state, await capture.measure(state)).slice(0, 48_000);
  const sheet = join(job.dir, `shots/${job.prefix ?? ''}turn-${String(turn).padStart(3, '0')}-dailies.jpg`);
  let good: { cutscene: Cutscene; notes: string } | null = null; // latest draft that renders cleanly
  let draft: { cutscene: Cutscene; sheet: string | null } | null = null;
  let feedback: string | null = null, problems: string[] = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    let out: Awaited<ReturnType<typeof runCutsceneDirector>>;
    try {
      out = await runCutsceneDirector(job.model, turn, job.events, state, scene, job.shot, job.tier, job.breakthrough, feedback, draft);
      job.onCall?.();
    } catch (err) {
      if (!good) problems = [(err as Error).message];
      break;
    }
    if (out.approved && good) { console.log(`  [${turn}] director approved the draft`); break; }
    const cs = out.cutscene;
    let bad = validateCutscene(cs, job.tier, known);
    if (!bad.length) bad = await checkCast(cs);
    if (!bad.length) {
      const n = 16, times = Array.from({ length: n }, (_, i) => r1(cs.duration * ((i + 0.5) / n)));
      try { bad = (await capture.cutsceneSheet(state, cs, times, sheet)).errors.map((e) => `render: ${e}`); }
      catch (err) { bad = [`render: ${(err as Error).message.slice(0, 300)}`]; }
    }
    console.log(`  [${turn}] draft ${attempt}: ${cs?.duration}s, ${cs?.shots?.length} shots, ${cs?.acts?.length ?? 0} acts, ${cs?.cast?.length ?? 0} cast${bad.length ? ` · ${bad.slice(0, 3).join('; ')}` : ''}`);
    if (bad.length) { problems = bad; feedback = bad.slice(0, 12).map((p) => `- ${p}`).join('\n'); draft = { cutscene: cs, sheet: null }; }
    else { good = { cutscene: cs, notes: out.notes }; problems = []; feedback = null; draft = { cutscene: cs, sheet }; }
  }
  if (!process.env.KEEP_DAILIES) rmSync(sheet, { force: true });
  if (!good) return { film: null, problems };
  const stills: string[] = [];
  for (const [k, f] of [0.15, 0.5, 0.85].entries()) {
    const file = `shots/${job.prefix ?? ''}turn-${String(turn).padStart(3, '0')}-cut-${k + 1}.jpg`;
    await capture.renderCutscene(state, good.cutscene, r1(good.cutscene.duration * f), join(job.dir, file));
    stills.push(file);
  }
  return { film: { ...good, stills }, problems: [] };
}
