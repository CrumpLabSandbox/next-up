// Cutscenes: short scripted films played between turns. Pure data, sampled at
// any time t, so the viewer's playback and the orchestrator's stills agree.
import type { Environment, Vec3 } from './types';

export interface CameraKey { pos: Vec3; target: Vec3; fov?: number }
export type Ease = 'linear' | 'inOut' | 'in' | 'out';
export interface Shot {
  start: number; end: number; from: CameraKey; to: CameraKey; ease?: Ease;
  via?: Vec3[]; // camera positions passed on a smooth curve between from and to
  track?: string; // keep looking at this target as it moves; from/to.target become offsets from it
  ride?: string; // move with this target: from/to.pos (and via) become offsets from it
  handheld?: number; // 0-1 camera breathing
  roll?: number; // degrees reached at the end of the shot
}
export interface Pose { at?: Vec3; rotation?: number; scale?: number }
export interface Animation {
  target: string; start: number; end: number; from?: Pose; to: Pose; ease?: Ease; // target: entity id, prop id or 'wanderer'
  path?: Vec3[]; // points passed on a smooth curve before to.at
  arc?: number; // extra height (m) at the top of a jump
  hops?: number; // how many jumps the arc is split into
  face?: 'path'; // turn to face the direction of travel
  ground?: boolean; // keep the feet on the ground under the path
}
/** Limb-level performance on a character: a named action, or a pose of its own (degrees per joint). */
export interface Act {
  target: string; start: number; end: number;
  do?: string; pose?: Record<string, Vec3>;
  amp?: number; rate?: number; side?: 'L' | 'R'; at?: string; fade?: number;
}
/** Gives a rigid figure built without joints an approximate skeleton. */
export interface RigHint { target: string; type: 'biped' | 'wings'; height?: number; center?: [number, number]; arms?: number }
/** A model made only for this film. Usable as a prop component. */
export interface CastMember { name: string; doc?: string; code: string }
export interface Hide { target: string; start: number; end: number }
export interface Effect { type: string; start: number; end: number; at?: Vec3; target?: string; color?: string; amount?: number; size?: number; spread?: number }
export interface Prop { id: string; component: string; params?: Record<string, unknown>; at: Vec3; rotation?: number; scale?: number; appear?: number; vanish?: number }
export interface EnvKey { start: number; end: number; to: Partial<Environment> }
export interface Caption { start: number; end: number; text: string; style?: 'title' | 'subtitle' }

export interface Cutscene {
  title?: string;
  style: string;
  duration: number;
  shots: Shot[];
  animations?: Animation[];
  acts?: Act[];
  rigs?: RigHint[];
  cast?: CastMember[];
  hide?: Hide[];
  effects?: Effect[];
  props?: Prop[];
  env?: EnvKey[];
  captions?: Caption[];
  letterbox?: boolean;
  fade?: { in?: number; out?: number };
}

/** Whole-body states replace walking; the rest layer on top of it. */
export const BODY_ACTS = ['sit', 'kneel', 'crouch', 'lie', 'fly', 'glide', 'float', 'swim', 'climb', 'dance', 'still'];
export const LAYER_ACTS = ['idle', 'wave', 'reach', 'point', 'cheer', 'hug', 'bow', 'nod', 'shake', 'look', 'startle', 'stretch', 'laugh', 'shiver', 'flap', 'wag', 'bob', 'sway', 'breathe', 'tremble', 'tumble'];
export const EFFECTS = ['dust', 'sparks', 'embers', 'petals', 'leaves', 'feathers', 'splash', 'snow', 'motes', 'burst'];

/** What a cutscene may use at each resource tier (index = tier). */
export const CUTSCENE_TIERS = [
  { duration: 12, shots: 3, animations: 10, acts: 16, cast: 1, effects: 2, props: 3, env: 2, captions: 2, note: 'a short film: a clear idea, a performance, two or three purposeful shots' },
  { duration: 15, shots: 4, animations: 16, acts: 24, cast: 2, effects: 3, props: 5, env: 3, captions: 3, note: 'a staged scene with characters performing, cut to their action' },
  { duration: 18, shots: 5, animations: 24, acts: 32, cast: 2, effects: 5, props: 8, env: 3, captions: 4, note: 'a cinematic sequence with choreography, light changes and cuts on action' },
  { duration: 22, shots: 7, animations: 32, acts: 40, cast: 3, effects: 6, props: 10, env: 4, captions: 5, note: 'a rich sequence: several performers, camera moves that ride the action, dramatic light' },
  { duration: 24, shots: 9, animations: 40, acts: 48, cast: 3, effects: 8, props: 12, env: 4, captions: 6, note: 'a full film-grade sequence with complex choreography' },
  { duration: 28, shots: 11, animations: 48, acts: 56, cast: 4, effects: 10, props: 16, env: 5, captions: 7, note: 'breakthrough grade: anything goes within reason' },
  { duration: 32, shots: 12, animations: 56, acts: 64, cast: 4, effects: 12, props: 18, env: 6, captions: 8, note: 'breakthrough grade: anything goes within reason' },
];

const isVec = (v: unknown): v is Vec3 => Array.isArray(v) && v.length === 3 && v.every((x) => typeof x === 'number' && Number.isFinite(x));

/** Validates against a tier's limits and known ids. Returns problems (empty = ok). */
export function validateCutscene(c: Cutscene, tierIndex: number, known: { entities: Set<string>; components: Set<string> }): string[] {
  const L = CUTSCENE_TIERS[Math.min(tierIndex, CUTSCENE_TIERS.length - 1)];
  const p: string[] = [];
  if (!c || typeof c !== 'object') return ['cutscene must be an object'];
  if (!(c.duration > 0 && c.duration <= L.duration)) p.push(`duration must be in (0, ${L.duration}] s`);
  if (!Array.isArray(c.shots) || !c.shots.length) p.push('needs at least one shot');
  const count = (a: unknown[] | undefined, max: number, what: string) => { if ((a?.length ?? 0) > max) p.push(`at most ${max} ${what} at this tier`); };
  count(c.shots, L.shots, 'shots');
  count(c.animations, L.animations, 'animations');
  count(c.acts, L.acts, 'acts');
  count(c.cast, L.cast, 'cast members');
  count(c.effects, L.effects, 'effects');
  count(c.props, L.props, 'props');
  count(c.env, L.env, 'env changes');
  count(c.captions, L.captions, 'captions');
  for (const s of c.shots ?? []) {
    if (!isVec(s.from?.pos) || !isVec(s.from?.target) || !isVec(s.to?.pos) || !isVec(s.to?.target)) p.push('each shot needs from/to {pos, target} as [x,y,z]');
    if (!(s.end > s.start)) p.push('each shot needs end > start');
  }
  const propIds = new Set((c.props ?? []).map((x) => x.id));
  const cast = new Set((c.cast ?? []).map((x) => x.name));
  const isTarget = (id: unknown) => id === 'wanderer' || known.entities.has(id as string) || propIds.has(id as string);
  for (const m of c.cast ?? []) {
    if (!m.name || typeof m.code !== 'string') p.push('each cast member needs a name and code');
    else if (m.code.length > 20_000) p.push(`cast ${m.name}: code must be under 20 KB`);
  }
  for (const a of c.acts ?? []) {
    if (!isTarget(a.target)) p.push(`act target ${a.target} is not an entity, prop or 'wanderer'`);
    if (!(a.end > a.start)) p.push(`act ${a.target}: end > start`);
    if (!a.pose && !BODY_ACTS.includes(a.do ?? '') && !LAYER_ACTS.includes(a.do ?? '')) p.push(`act ${a.target}: unknown action "${a.do}"`);
    if (a.pose && !Object.values(a.pose).every(isVec)) p.push(`act ${a.target}: pose values must be [x,y,z] degrees`);
    if (a.at !== undefined && !isTarget(a.at)) p.push(`act ${a.target}: at "${a.at}" is not a target`);
  }
  for (const r of c.rigs ?? []) {
    if (!isTarget(r.target)) p.push(`rig target ${r.target} does not exist`);
    if (r.type !== 'biped' && r.type !== 'wings') p.push(`rig ${r.target}: type must be biped or wings`);
  }
  for (const h of c.hide ?? []) if (!isTarget(h.target)) p.push(`hide target ${h.target} does not exist`);
  for (const e of c.effects ?? []) {
    if (!EFFECTS.includes(e.type)) p.push(`unknown effect "${e.type}"`);
    if (!isVec(e.at) && !isTarget(e.target)) p.push(`effect ${e.type}: needs at [x,y,z] or a target`);
    if (!(e.end > e.start)) p.push(`effect ${e.type}: end > start`);
  }
  for (const s of c.shots ?? []) {
    if (s.track !== undefined && !isTarget(s.track)) p.push(`shot tracks unknown target ${s.track}`);
    if (s.ride !== undefined && !isTarget(s.ride)) p.push(`shot rides unknown target ${s.ride}`);
    if (s.via && !s.via.every(isVec)) p.push('shot via must be a list of [x,y,z]');
  }
  for (const a of c.animations ?? []) {
    if (a.target !== 'wanderer' && !known.entities.has(a.target) && !propIds.has(a.target)) p.push(`animation target ${a.target} is not an entity, prop or 'wanderer'`);
    if (a.to?.at !== undefined && !isVec(a.to.at)) p.push(`animation ${a.target}: to.at must be [x,y,z]`);
    if (!(a.end > a.start)) p.push(`animation ${a.target}: end > start`);
    if (!a.to || typeof a.to !== 'object') p.push(`animation ${a.target}: needs a "to" object`);
    if (a.path && !a.path.every(isVec)) p.push(`animation ${a.target}: path must be a list of [x,y,z]`);
  }
  for (const pr of c.props ?? []) {
    if (!known.components.has(pr.component) && !cast.has(pr.component)) p.push(`prop ${pr.id}: unknown component ${pr.component}`);
    if (!isVec(pr.at)) p.push(`prop ${pr.id}: at must be [x,y,z]`);
  }
  return [...new Set(p)];
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number, kind?: string) => (kind === 'linear' ? x : kind === 'in' ? x * x : kind === 'out' ? x * (2 - x) : x * x * (3 - 2 * x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpV = (a: Vec3, b: Vec3, t: number): Vec3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dist = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Point at fraction k (by length) along a smooth curve through `pts`. */
export function along(pts: Vec3[], k: number): Vec3 {
  if (pts.length === 1) return pts[0];
  if (pts.length === 2) return lerpV(pts[0], pts[1], k);
  const lens = pts.slice(1).map((p, i) => Math.max(1e-4, dist(p, pts[i])));
  let d = k * lens.reduce((a, b) => a + b, 0), i = 0;
  while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
  const u = clamp01(d / lens[i]);
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  // Tangents scaled by segment length, so uneven spacing doesn't cause loops or lurches.
  const l0 = i > 0 ? lens[i - 1] : lens[i], l1 = lens[i], l2 = i < lens.length - 1 ? lens[i + 1] : lens[i];
  return [0, 1, 2].map((a) => {
    const m1 = ((p2[a] - p0[a]) / (i > 0 ? l0 + l1 : l1)) * l1, m2 = ((p3[a] - p1[a]) / (i < lens.length - 1 ? l1 + l2 : l1)) * l1;
    const u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1[a] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[a] + (u3 - u2) * m2;
  }) as Vec3;
}

/** Camera at time t: inside the shot covering t, else holding the nearest shot's end or start. */
export function cameraAt(c: Cutscene, t: number, where?: (id: string, t: number) => Vec3 | null): Required<CameraKey> & { roll: number } {
  const shots = [...c.shots].sort((a, b) => a.start - b.start);
  let s = [...shots].reverse().find((x) => t >= x.start && t <= x.end);
  if (!s) s = [...shots].reverse().find((x) => x.end <= t) ?? shots[0];
  const at = Math.min(t, s.end);
  const k = ease(clamp01((t - s.start) / Math.max(0.001, s.end - s.start)), s.ease);
  let pos = along([s.from.pos, ...(s.via ?? []), s.to.pos], k), target = lerpV(s.from.target, s.to.target, k);
  // Averaging over a short window gives the operator some weight, so footfalls don't jerk the frame.
  const smooth = (id: string): Vec3 => {
    let sum: Vec3 = [0, 0, 0], n = 0;
    for (let i = -4; i <= 4; i++) { const p = where?.(id, Math.max(s!.start, Math.min(s!.end, at + i * 0.05))); if (p) { sum = add(sum, p); n++; } }
    return n ? [sum[0] / n, sum[1] / n, sum[2] / n] : [0, 0, 0];
  };
  if (s.ride) pos = add(pos, smooth(s.ride));
  if (s.track) target = add(target, smooth(s.track));
  const h = (s.handheld ?? 0.15) * Math.min(1, dist(pos, target) / 6);
  const w = (a: number, b: number) => Math.sin(t * a + b) * 0.6 + Math.sin(t * a * 2.3 + b * 1.7) * 0.4;
  target = add(target, [w(0.9, 1) * h * 0.22, w(1.1, 4) * h * 0.16, w(0.8, 2) * h * 0.22]);
  return { pos, target, fov: lerp(s.from.fov ?? 55, s.to.fov ?? s.from.fov ?? 55, k), roll: (s.roll ?? 0) * k };
}

/** Pose of an animated target at time t, given its base pose. Later animations win. */
export function poseAt(c: Cutscene, target: string, base: Required<Pose>, t: number): Required<Pose> {
  let pose = { ...base };
  for (const a of (c.animations ?? []).filter((x) => x.target === target).sort((x, y) => x.start - y.start)) {
    if (t < a.start) break;
    const from = { ...pose, ...(a.from ?? {}) };
    const x = clamp01((t - a.start) / Math.max(0.001, a.end - a.start)), k = ease(x, a.ease);
    const pts: Vec3[] = [from.at, ...(a.path ?? []), ...(a.to.at ? [a.to.at] : [])];
    let at = along(pts, k);
    let rotation = a.to.rotation !== undefined ? lerp(from.rotation, a.to.rotation, k) : from.rotation;
    if (a.face === 'path' && pts.length > 1) {
      const q0 = along(pts, Math.max(0, k - 0.02)), q1 = along(pts, Math.min(1, k + 0.02));
      if (Math.hypot(q1[0] - q0[0], q1[2] - q0[2]) > 1e-4) {
        const heading = (Math.atan2(q1[0] - q0[0], -(q1[2] - q0[2])) * 180) / Math.PI;
        const turn = (a0: number, b0: number, f: number) => a0 + ((((b0 - a0) % 360) + 540) % 360 - 180) * f;
        rotation = turn(from.rotation, heading, clamp01((t - a.start) / 0.35));
        if (a.to.rotation !== undefined) rotation = turn(rotation, a.to.rotation, ease(clamp01((x - 0.85) / 0.15)));
      }
    }
    if (a.arc) { const u = (k * (a.hops ?? 1)) % 1; at = add(at, [0, k >= 1 ? 0 : 4 * u * (1 - u) * a.arc, 0]); }
    pose = { at, rotation, scale: a.to.scale !== undefined ? lerp(from.scale, a.to.scale, k) : from.scale };
  }
  return pose;
}

/** How high (0-1) a target is in a jump, for the leap pose. */
export function airAt(c: Cutscene, target: string, t: number): { air: number; u: number } {
  for (const a of c.animations ?? []) {
    if (a.target !== target || !a.arc || a.arc < 0.15 || t <= a.start || t >= a.end) continue;
    const u = (ease((t - a.start) / (a.end - a.start), a.ease) * (a.hops ?? 1)) % 1;
    return { air: 4 * u * (1 - u), u };
  }
  return { air: 0, u: 0 };
}

/** Environment at time t: base env with each env key blended in over its window. */
export function envAt(c: Cutscene, base: Environment, t: number): Environment {
  let env: Environment = { ...base, sunDirection: [...base.sunDirection] as Vec3 };
  for (const e of [...(c.env ?? [])].sort((a, b) => a.start - b.start)) {
    if (t < e.start) break;
    const k = ease(clamp01((t - e.start) / Math.max(0.001, e.end - e.start)));
    const next = { ...env };
    for (const [key, v] of Object.entries(e.to ?? {})) {
      const cur = (env as unknown as Record<string, unknown>)[key];
      if (typeof v === 'number' && typeof cur === 'number') (next as unknown as Record<string, unknown>)[key] = lerp(cur, v, k);
      else if (isVec(v) && isVec(cur)) (next as unknown as Record<string, unknown>)[key] = lerpV(cur, v, k);
      else if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) && typeof cur === 'string') (next as unknown as Record<string, unknown>)[key] = mixHex(cur, v, k);
      else if (k >= 0.5) (next as unknown as Record<string, unknown>)[key] = v;
    }
    env = next;
  }
  return env;
}

function mixHex(a: string, b: string, k: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('');
}

export const propVisible = (p: Prop, t: number) => t >= (p.appear ?? 0) && t <= (p.vanish ?? Infinity);
