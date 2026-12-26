// Films earlier turns again with today's cutscene tools:
//   npm run recut -- <run-id> [--turns 4,8,13] [--redo] [--jobs 3] [--model claude-opus-5-6]
// The timeline is never touched. New films go to runs/<id>/recuts.json, which the viewer
// prefers over the original cutscene of the same turn. Delete an entry to get the original back.
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { Capture } from './capture';
import { makeFilm } from './film';
import { worldFromEvents } from '../shared/world';
import type { CutsceneEvent, RenderEvent, TimelineEvent } from '../shared/types';

const { values: args, positionals } = parseArgs({
  allowPositionals: true,
  options: { turns: { type: 'string' }, redo: { type: 'boolean', default: false }, jobs: { type: 'string', default: '3' }, model: { type: 'string' } },
});
const dir = join(fileURLToPath(new URL('../runs/', import.meta.url)), positionals[0] ?? '');
const file = join(dir, 'recuts.json');
const run = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'));
const events: TimelineEvent[] = readFileSync(join(dir, 'timeline.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const load = (): Record<string, unknown> => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {});
const want = args.turns?.split(',').map(Number);
const have = load();
const queue = events.map((e, i) => [e, i] as const).filter((x): x is readonly [CutsceneEvent, number] => x[0].type === 'cutscene')
  .filter(([e]) => (want ? want.includes(e.turn) : true) && (args.redo || !have[e.turn]));
console.log(`${run.id}: filming ${queue.length} cutscene(s) again`);

await Promise.all(Array.from({ length: Math.min(Number(args.jobs), queue.length) }, async () => {
  const capture = new Capture();
  await capture.start();
  for (let job = queue.shift(); job; job = queue.shift()) {
    const [old, i] = job, before = events.slice(0, i);
    const shot = [...before].reverse().find((e): e is RenderEvent => e.type === 'render' && !!e.shot);
    const t0 = Date.now();
    const { film, problems } = await makeFilm({
      model: args.model ?? run.model, turn: old.turn, events: before, state: worldFromEvents(before), shot: shot?.shot ? join(dir, shot.shot) : null,
      tier: Math.min(6, Math.max(old.tier, 2)), breakthrough: old.breakthrough, capture, dir, prefix: 'recut-',
    });
    if (film) {
      const all = { ...load(), [old.turn]: { cutscene: film.cutscene, notes: film.notes, stills: film.stills, ts: new Date().toISOString() } };
      writeFileSync(`${file}.tmp`, JSON.stringify(all));
      renameSync(`${file}.tmp`, file);
    }
    console.log(`turn ${old.turn}: ${film ? `${film.cutscene.title ?? 'untitled'} · ${film.notes}` : `kept the original (${problems.join('; ')})`} · ${Math.round((Date.now() - t0) / 1000)}s`);
  }
  await capture.stop();
}));
