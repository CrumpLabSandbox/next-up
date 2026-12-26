// Limb-level performance. A rig is a set of named joints on a model, driven by
// clips that are pure functions of time and distance travelled, so any frame of
// a cutscene can be rendered on its own.
//
// Joints come from the model itself (objects with `userData.joint = 'legL'`), or, for
// rigid figures built before joints existed, from an approximate skeleton skinned here.
//
// Conventions: figures face -Z, L is -X. +x rotation swings a hanging limb forward.
import * as THREE from 'three';
import { BODY_ACTS, type Act, type RigHint } from '../../../shared/cutscene';

export type Kind = 'biped' | 'quadruped' | 'object';
type V = [number, number, number];
type P = Record<string, V>;

interface Joint { obj: THREE.Object3D; rest: THREE.Quaternion }
export interface Motion {
  speed: number; // m/s over the ground
  dist: number; // metres travelled
  air: number; // 0-1 height in a jump
  airU: number; // 0-1 progress through a jump
  turn: number; // degrees per second
  yaw: number; // current compass heading
}
export const STILL: Motion = { speed: 0, dist: 0, air: 0, airU: 0, turn: 0, yaw: 0 };

const TAU = Math.PI * 2;
const { sin, cos, abs, max, min } = Math;
const clamp = (x: number, a = 0, b = 1) => max(a, min(b, x));
const S = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const euler = new THREE.Euler();
const q = new THREE.Quaternion();

export class Rig {
  readonly joints = new Map<string, Joint>();
  kind: Kind = 'object';
  /** Leg length in metres, which sets the stride. */
  leg = 0.8;
  arms = 1;
  /** Pose the model holds when nothing else is happening (userData.pose). */
  base = '';
  private undo: (() => void)[] = [];
  private pinned: { mesh: THREE.InstancedMesh; rest: THREE.Matrix4[]; bones: THREE.Bone[]; toBone: THREE.Matrix4[]; toMesh: THREE.Matrix4 }[] = [];

  /** Reads a model's own joints. Returns null when it has none. */
  static fromModel(inner: THREE.Object3D): Rig | null {
    const rig = new Rig();
    inner.traverse((o) => {
      const name = o.userData.joint as string | undefined;
      if (name && !rig.joints.has(name)) rig.joints.set(name, { obj: o, rest: o.quaternion.clone() });
      if (typeof o.userData.pose === 'string') rig.base = o.userData.pose;
    });
    if (!rig.joints.size) return null;
    rig.kind = rig.joints.has('legFL') ? 'quadruped' : rig.joints.has('legL') || rig.joints.has('armL') ? 'biped' : 'object';
    const leg = rig.joints.get('legFL') ?? rig.joints.get('legL');
    if (leg) {
      inner.updateWorldMatrix(true, true);
      const a = leg.obj.getWorldPosition(new THREE.Vector3()), b = inner.getWorldPosition(new THREE.Vector3());
      const s = inner.getWorldScale(new THREE.Vector3()).y || 1;
      rig.leg = clamp((a.y - b.y) / s, 0.08, 30);
    }
    return rig;
  }

  /** Skins a rigid figure to an approximate skeleton. `mid` is the model's parent, whose space is used. */
  static fromHint(mid: THREE.Object3D, inner: THREE.Object3D, hint: RigHint): Rig {
    const rig = new Rig();
    const H = hint.height ?? 1.7, [cx, cz] = hint.center ?? [0, 0];
    rig.kind = hint.type === 'wings' ? 'object' : 'biped';
    rig.leg = 0.47 * H;
    rig.arms = hint.arms ?? 1;
    const defs: [string, string | null, V][] = hint.type === 'wings'
      ? [['spine', null, [0, 0, 0]], ['wingL', 'spine', [-0.06, 0.72, 0.1]], ['wingR', 'spine', [0.06, 0.72, 0.1]], ['tipL', 'wingL', [-0.4, 0.8, 0.1]], ['tipR', 'wingR', [0.4, 0.8, 0.1]]]
      : [['hips', null, [0, 0.5, 0]], ['spine', 'hips', [0, 0.52, 0]], ['head', 'spine', [0, 0.83, 0]],
        ['armL', 'spine', [-0.15, 0.78, 0]], ['foreL', 'armL', [-0.17, 0.6, 0]], ['armR', 'spine', [0.15, 0.78, 0]], ['foreR', 'armR', [0.17, 0.6, 0]],
        ['legL', 'hips', [-0.07, 0.48, 0]], ['shinL', 'legL', [-0.07, 0.26, 0]], ['legR', 'hips', [0.07, 0.48, 0]], ['shinR', 'legR', [0.07, 0.26, 0]]];
    const bones: THREE.Bone[] = [], index = new Map<string, number>(), where = new Map<string, THREE.Vector3>();
    for (const [name, parent, p] of defs) {
      const b = new THREE.Bone(), w = new THREE.Vector3(cx + p[0] * H, p[1] * H, cz + p[2] * H);
      b.position.copy(w);
      if (parent) { b.position.sub(where.get(parent)!); bones[index.get(parent)!].add(b); } else mid.add(b);
      index.set(name, bones.length); where.set(name, w); bones.push(b);
      rig.joints.set(name, { obj: b, rest: b.quaternion.clone() });
    }
    const weigh = (v: THREE.Vector3): [string, number][] => {
      const x = (v.x - cx) / H, y = v.y / H, z = (v.z - cz) / H, ax = abs(x), s = x < 0 ? 'L' : 'R';
      if (hint.type === 'wings') {
        const w = S(0.03, 0.12, ax), tip = S(0.32, 0.5, ax);
        return [['spine', 1 - w], [`wing${s}`, w * (1 - tip)], [`tip${s}`, w * tip]];
      }
      if (Math.hypot(x, z) > 0.75 || y > 1.35) return [[y < 0.5 ? 'hips' : 'spine', 1]];
      if ((z > 0.12 && y < 0.62) || (ax > 0.17 && y < 0.36)) return [['hips', 1]]; // tails and trailing cloth follow the body, not the legs
      const arm = z > 0.13 ? 0 : S(0.125, 0.17, ax) * S(0.34, 0.42, y) * (1 - S(0.84, 0.9, y));
      const fore = 1 - S(0.55, 0.65, y), head = S(0.8, 0.87, y), low = 1 - S(0.42, 0.52, y), shin = 1 - S(0.21, 0.31, y), right = S(-0.035, 0.035, x), r = 1 - arm;
      return [[`arm${s}`, arm * (1 - fore)], [`fore${s}`, arm * fore], ['head', r * head], ['spine', r * (1 - head) * (1 - low) * S(0.5, 0.6, y)], ['hips', r * (1 - head) * (1 - low) * (1 - S(0.5, 0.6, y))],
        ['legL', r * low * (1 - shin) * (1 - right)], ['shinL', r * low * shin * (1 - right)], ['legR', r * low * (1 - shin) * right], ['shinR', r * low * shin * right]];
    };
    mid.updateWorldMatrix(true, true);
    const toMid = mid.matrixWorld.clone().invert(), v = new THREE.Vector3();
    const inverses = bones.map((b) => b.matrixWorld.clone().invert());
    const meshes: THREE.Mesh[] = [];
    inner.traverse((o) => { if ((o as THREE.Mesh).isMesh && !(o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.Mesh); });
    for (const m of meshes) {
      const local = toMid.clone().multiply(m.matrixWorld);
      const inst = m as THREE.InstancedMesh;
      if (inst.isInstancedMesh) {
        if (inst.count > 3000) continue;
        const rest: THREE.Matrix4[] = [], owner: THREE.Bone[] = [], toBone: THREE.Matrix4[] = [];
        for (let i = 0; i < inst.count; i++) {
          const im = new THREE.Matrix4();
          inst.getMatrixAt(i, im);
          v.setFromMatrixPosition(im).applyMatrix4(local);
          const best = weigh(v).sort((a, b) => b[1] - a[1])[0][0], bi = index.get(best)!;
          rest.push(im); owner.push(bones[bi]);
          toBone.push(inverses[bi].clone().multiply(m.matrixWorld).multiply(im));
        }
        rig.pinned.push({ mesh: inst, rest, bones: owner, toBone, toMesh: new THREE.Matrix4() });
        rig.undo.push(() => { rest.forEach((x, i) => inst.setMatrixAt(i, x)); inst.instanceMatrix.needsUpdate = true; });
        continue;
      }
      const pos = m.geometry.attributes.position;
      if (!pos) continue;
      const geo = m.geometry.clone(), si = new Uint16Array(pos.count * 4), sw = new Float32Array(pos.count * 4);
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(local);
        const w = weigh(v).filter((x) => x[1] > 0.002).sort((a, b) => b[1] - a[1]).slice(0, 4);
        const sum = w.reduce((a, b) => a + b[1], 0) || 1;
        w.forEach(([n, k], j) => { si[i * 4 + j] = index.get(n)!; sw[i * 4 + j] = k / sum; });
        if (!w.length) sw[i * 4] = 1;
      }
      geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
      geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
      const skin = new THREE.SkinnedMesh(geo, m.material);
      skin.castShadow = m.castShadow; skin.receiveShadow = m.receiveShadow; skin.renderOrder = m.renderOrder;
      skin.frustumCulled = false;
      skin.position.copy(m.position); skin.quaternion.copy(m.quaternion); skin.scale.copy(m.scale);
      m.parent!.add(skin);
      skin.updateWorldMatrix(true, false);
      skin.bind(new THREE.Skeleton(bones, inverses), skin.matrixWorld);
      const was = m.visible;
      skin.visible = was;
      m.visible = false;
      // Any child meshes were skinned on their own; keep them drawn although their parent is hidden.
      if (m.children.length) { m.visible = was; const layers = m.layers.mask; m.layers.mask = 0; rig.undo.push(() => { m.layers.mask = layers; }); }
      rig.undo.push(() => { m.visible = was; skin.removeFromParent(); skin.skeleton.dispose(); geo.dispose(); });
    }
    rig.undo.push(() => bones.filter((b) => b.parent === mid).forEach((b) => b.removeFromParent()));
    return rig;
  }

  /** Poses the rig. `mid` carries whole-body bounce and lean. */
  pose(mid: THREE.Object3D, m: Motion, acts: Act[], t: number, seed = 0, bearing?: (id: string) => number | null) {
    const p: P = {}, body = { y: 0, x: 0, pitch: 0, roll: 0, yaw: 0 };
    const put = (n: string, x = 0, y = 0, z = 0, w = 1) => { const a = (p[n] ??= [0, 0, 0]); a[0] += x * w; a[1] += y * w; a[2] += z * w; };
    const both = (n: string, x = 0, y = 0, z = 0, w = 1) => { put(`${n}L`, x, -y, -z, w); put(`${n}R`, x, y, z, w); };
    const L = this.leg;
    const live = acts.map((a) => {
      const f = Math.max(0.01, Math.min(a.fade ?? 0.35, (a.end - a.start) / 2));
      return { a, w: S(a.start, a.start + f, t) * (1 - S(a.end - f, a.end, t)) };
    }).filter((x) => x.w > 0.001);
    // Overlapping whole-body states share the body instead of adding up (two kneels would sink it).
    const states = live.filter((x) => BODY_ACTS.includes(x.a.do ?? '')), total = states.reduce((n, x) => n + x.w, 0);
    if (total > 1) for (const x of states) x.w /= total;
    const busy = clamp(total);

    // Locomotion from actual movement, so feet match the ground covered.
    const slow = this.kind === 'quadruped' ? 2.6 : 2.4, k = Math.sqrt(L / 0.8);
    const go = S(0.08, 0.7 * k, m.speed) * (1 - busy) * (1 - clamp(m.air * 3));
    const run = S(slow * k, slow * 1.9 * k, m.speed);
    const stride = L * (2.0 + 2.6 * run);
    const ph = (m.dist / stride) * TAU;
    if (go > 0.001) this.kind === 'quadruped' ? this.trot(ph, run, go, L, put, body) : this.stride(ph, run, go, L, put, both, body);
    if (m.air > 0.001) {
      const w = clamp(m.air * 3) * (1 - busy), up = 1 - m.airU * 2; // +1 rising, -1 falling
      if (this.kind === 'quadruped') {
        put('legFL', 0.3 + 0.9 * abs(up), 0, 0, w); put('legFR', 0.2 + 0.9 * abs(up), 0, 0, w); put('legBL', -0.9 * up, 0, 0, w); put('legBR', -0.8 * up, 0, 0, w);
        put('shinFL', up > 0 ? -1.1 * up : 0, 0, 0, w); put('shinFR', up > 0 ? -1.1 * up : 0, 0, 0, w); body.pitch += 0.4 * up * w; put('tail', -0.5 * up, 0, 0, w);
      } else { put('legL', 0.9, 0, 0, w); put('shinL', -1.1, 0, 0, w); put('legR', -0.35, 0, 0, w); put('shinR', -0.5, 0, 0, w); both('arm', 0.3, 0, 0.9 + 0.4 * up, w); body.pitch -= 0.12 * w; }
    }
    // The model's own resting pose returns whenever it isn't doing something else.
    if (this.base) { const w = (1 - go) * (1 - busy) * (1 - clamp(m.air * 3)); if (w > 0.001) this.act({ target: '', start: 0, end: 1, do: this.base }, w, t, L, put, both, body, 0); }
    // Breathing and weight shifts keep a standing figure alive.
    const calm = (1 - go) * 0.9, b = t * 1.7 + seed;
    put('spine', 0.018 * sin(b), 0, 0.012 * sin(b * 0.41), calm); put('head', 0.03 * sin(b * 0.5 + 1), 0.07 * sin(b * 0.31), 0, calm); both('arm', 0.02 * sin(b - 0.6), 0, 0.025, calm * this.arms);
    put('tail', 0.05 * sin(b * 0.8), 0.22 * sin(b * 0.9), 0, 1); put('earL', 0, 0, 0.12 * max(0, sin(b * 0.7) - 0.8) * 5); put('earR', 0, 0, -0.12 * max(0, sin(b * 0.53 + 2) - 0.8) * 5);
    body.roll += clamp(-m.turn / 900, -0.16, 0.16) * go;

    for (const { a, w } of live) {
      if (a.pose) { for (const [n, r] of Object.entries(a.pose)) if (n === 'body') { body.pitch += r[0] * w * 0.01745; body.yaw += r[1] * w * 0.01745; body.roll += r[2] * w * 0.01745; } else put(n, r[0] * 0.01745, r[1] * 0.01745, r[2] * 0.01745, w); }
      let look = 0;
      if (a.at && bearing) { const to = bearing(a.at); if (to !== null) look = (((to - m.yaw) % 360 + 540) % 360 - 180) * -0.01745; }
      if (a.do) this.act(a, w * (a.amp ?? 1), t - (a.do === 'flap' || a.do === 'fly' ? 0 : a.start), L, put, both, body, look);
    }
    if (this.arms !== 1) for (const n of ['armL', 'armR', 'foreL', 'foreR']) if (p[n]) p[n] = p[n].map((x) => x * this.arms) as V;

    mid.position.x += body.x; mid.position.y += body.y;
    mid.rotation.x += body.pitch; mid.rotation.y += body.yaw; mid.rotation.z += body.roll;
    for (const [n, j] of this.joints) {
      const r = p[n];
      j.obj.quaternion.copy(j.rest);
      if (r) j.obj.quaternion.multiply(q.setFromEuler(euler.set(r[0], r[1], r[2])));
    }
    for (const c of this.pinned) {
      c.mesh.updateWorldMatrix(true, false);
      c.toMesh.copy(c.mesh.matrixWorld).invert();
      const x = new THREE.Matrix4();
      for (const b2 of new Set(c.bones)) b2.updateWorldMatrix(true, false);
      for (let i = 0; i < c.toBone.length; i++) c.mesh.setMatrixAt(i, x.copy(c.toMesh).multiply(c.bones[i].matrixWorld).multiply(c.toBone[i]));
      c.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  private stride(ph: number, run: number, w: number, L: number, put: Put, both: Put, body: Body) {
    const A = 0.5 + 0.42 * run, s = sin(ph), c = cos(ph), fold = 0.75 + 0.85 * run;
    put('legL', A * s + 0.12 * run, 0, 0, w); put('legR', -A * s + 0.12 * run, 0, 0, w);
    put('shinL', -fold * max(0, c) - 0.1, 0, 0, w); put('shinR', -fold * max(0, -c) - 0.1, 0, 0, w);
    const arm = 0.42 + 0.4 * run;
    put('armL', -arm * s, 0, -0.06, w); put('armR', arm * s, 0, 0.06, w);
    both('fore', 0.25 + 1.05 * run, 0, 0, w);
    put('spine', -0.05 - 0.1 * run, 0.12 * s, 0, w); put('head', 0.04 + 0.08 * run, -0.1 * s, 0, w);
    both('wing', 0, 0.15 * run, 0.08 * sin(ph * 2), w); put('tail', 0, 0.25 * s, 0, w);
    body.y += L * (0.045 + 0.07 * run) * (abs(c) - 0.5) * w;
    body.roll += 0.025 * s * w; body.pitch -= 0.09 * run * w;
  }

  private trot(ph: number, run: number, w: number, L: number, put: Put, body: Body) {
    const A = 0.42 + 0.5 * run;
    // Walk is four even beats; the run gathers fore and hind pairs into a bound.
    const off = { FL: 0, BR: Math.PI * 0.5 + (Math.PI * 0.42) * run, FR: Math.PI - Math.PI * 0.86 * run, BL: Math.PI * 1.5 - Math.PI * 0.4 * run };
    for (const [n, o] of Object.entries(off)) {
      const x = ph - o, hind = n[0] === 'B';
      put(`leg${n}`, A * sin(x) + (hind ? 0.1 : 0), 0, 0, w);
      put(`shin${n}`, -(0.6 + 0.8 * run) * max(0, cos(x)), 0, 0, w);
    }
    const g = sin(ph - 0.4);
    put('spine', 0.16 * run * g, 0.05 * sin(ph) * (1 - run), 0, w);
    put('neck', -0.1 * run * g - 0.12 * run, 0, 0, w); put('head', 0.05 * sin(ph * 2) * (1 - run) + 0.1 * run, 0, 0, w);
    put('tail', -0.35 * run + 0.18 * g, 0.12 * sin(ph), 0, w); put('tail2', 0.22 * sin(ph - 1), 0, 0, w);
    put('earL', -0.5 * run, 0, 0, w); put('earR', -0.5 * run, 0, 0, w);
    body.y += L * ((0.02 + 0.16 * run) * (0.5 + 0.5 * sin(ph + 1.1)) * run + 0.02 * abs(sin(ph))) * w;
    body.pitch += 0.13 * run * sin(ph + 0.6) * w;
  }

  private act(a: Act, w: number, t: number, L: number, put: Put, both: Put, body: Body, look: number) {
    const s = a.side ?? 'R', o = s === 'R' ? 1 : -1, r = a.rate ?? 1, quad = this.kind === 'quadruped';
    const flap = (f: number, amp: number) => { const x = sin(t * f * r); both('wing', 0.12 * cos(t * f * r), 0, 0.12 + amp * x, w); both('tip', 0, 0, amp * 0.55 * sin(t * f * r - 0.9), w); return x; };
    switch (a.do) {
      case 'sit':
        if (quad) { body.pitch += 0.62 * w; body.y -= 0.34 * L * w; put('legFL', -0.6, 0, 0, w); put('legFR', -0.6, 0, 0, w); put('legBL', 0.75, 0, -0.18, w); put('legBR', 0.75, 0, 0.18, w); put('shinBL', -1.5, 0, 0, w); put('shinBR', -1.5, 0, 0, w); put('neck', -0.25, 0, 0, w); put('head', -0.2, 0, 0, w); put('tail', 0.35, 0.5, 0, w); }
        else { body.y -= 0.86 * L * w; both('leg', 1.45, 0, 0.12, w); both('shin', -0.35, 0, 0, w); both('arm', 0.5, 0, 0, w); both('fore', 0.5, 0, 0, w); }
        break;
      case 'kneel': if (quad) { body.pitch -= 0.35 * w; put('legFL', 0.9, 0, 0, w); put('legFR', 0.9, 0, 0, w); put('shinFL', -1.6, 0, 0, w); put('shinFR', -1.6, 0, 0, w); }
        else { body.y -= 0.46 * L * w; put('legL', 1.4, 0, 0, w); put('shinL', -1.45, 0, 0, w); put('legR', -0.1, 0, 0, w); put('shinR', -1.45, 0, 0, w); put('spine', -0.15, 0, 0, w); }
        break;
      case 'crouch': body.y -= 0.24 * L * w; if (quad) { for (const n of ['FL', 'FR', 'BL', 'BR']) { put(`leg${n}`, 0.75, 0, 0, w); put(`shin${n}`, -1.35, 0, 0, w); } put('neck', -0.2, 0, 0, w); } else { both('leg', 0.8, 0, 0.1, w); both('shin', -1.45, 0, 0, w); put('spine', -0.45, 0, 0, w); both('arm', 0.5, 0, 0.2, w); }
        break;
      case 'lie': if (quad) { body.y -= 0.7 * L * w; put('legFL', 1.3, 0, 0, w); put('legFR', 1.3, 0, 0, w); put('legBL', 1.2, 0, -0.3, w); put('legBR', 1.2, 0, 0.3, w); put('shinBL', -2, 0, 0, w); put('shinBR', -2, 0, 0, w); } else { body.pitch += 1.5 * w; body.y += 0.12 * L * w; }
        break;
      case 'fly': { const x = flap(5.5, 0.75); body.y -= 0.1 * L * x * w; body.pitch -= (quad ? 0.05 : 0.75) * w; both('leg', -0.25 + 0.06 * sin(t * 3), 0, 0.05, w); both('shin', -0.2, 0, 0, w); both('arm', -0.3, 0, 0.45, w); put('head', 0.55, 0, 0, w); put('tail', 0.1 * x, 0, 0, w); break; }
      case 'glide': both('wing', 0, 0, 0.18 + 0.05 * sin(t * 1.3), w); both('tip', 0, 0, 0.12 + 0.08 * sin(t * 1.9), w); body.pitch -= 0.6 * w; body.roll += 0.1 * sin(t * 0.8) * w; both('leg', -0.15, 0, 0.04, w); both('arm', -0.2, 0, 0.9, w); put('head', 0.5, 0, 0, w); break;
      case 'float': body.y += 0.12 * L * sin(t * 1.4 * r) * w; body.roll += 0.06 * sin(t * 0.9) * w; both('arm', 0.2, 0, 0.8 + 0.15 * sin(t * 1.2), w); put('legL', 0.35 + 0.1 * sin(t), 0, 0, w); put('shinL', -0.7, 0, 0, w); put('legR', -0.1, 0, 0, w); put('shinR', -0.35, 0, 0, w); flap(1.8, 0.2); break;
      case 'swim': body.pitch -= 1.1 * w; put('armL', 1.6 + 1.4 * sin(t * 3 * r), 0, 0, w); put('armR', 1.6 - 1.4 * sin(t * 3 * r), 0, 0, w); put('legL', 0.3 * sin(t * 8), 0, 0, w); put('legR', -0.3 * sin(t * 8), 0, 0, w); put('head', 0.8, 0, 0, w); break;
      case 'climb': { const x = sin(t * 3.5 * r); put('armL', 2.5 + 0.4 * x, 0, 0, w); put('armR', 2.5 - 0.4 * x, 0, 0, w); put('legL', 0.8 - 0.4 * x, 0, 0, w); put('shinL', -1.2, 0, 0, w); put('legR', 0.8 + 0.4 * x, 0, 0, w); put('shinR', -1.2, 0, 0, w); break; }
      case 'dance': { const x = sin(t * 5 * r), y = cos(t * 5 * r); body.y += 0.06 * L * abs(x) * w; body.roll += 0.09 * x * w; body.yaw += 0.35 * sin(t * 2.5 * r) * w; both('arm', 0.4, 0, 1.6 + 0.4 * y, w); both('fore', 0.6, 0, 0, w); put('legL', 0.35 * max(0, x), 0, 0, w); put('shinL', -0.6 * max(0, x), 0, 0, w); put('legR', 0.35 * max(0, -x), 0, 0, w); put('shinR', -0.6 * max(0, -x), 0, 0, w); put('head', 0, 0, 0.12 * x, w); break; }
      case 'wave': put(`arm${s}`, 0.15, 0, o * 2.35, w); put(`fore${s}`, 0, 0, o * (0.25 + 0.45 * sin(t * 8 * r)), w); put('spine', 0, 0, -o * 0.06, w); put('head', 0, 0, -o * 0.08, w); break;
      case 'reach': put(`arm${s}`, 1.35, 0, 0, w); put(`fore${s}`, 0.12 + 0.05 * sin(t * 2), 0, 0, w); put('spine', -0.16, 0, 0, w); if (quad) put('legFR', 0.9, 0, 0, w); break;
      case 'point': put(`arm${s}`, 1.6, 0, 0, w); put('head', 0.06, 0, 0, w); put('spine', 0, -o * 0.2, 0, w); break;
      case 'cheer': both('arm', 0.2, 0, 2.6 + 0.15 * sin(t * 9 * r), w); both('fore', 0, 0, 0.2 * sin(t * 9 * r), w); body.y += 0.14 * L * abs(sin(t * 6 * r)) * w; put('head', 0.25, 0, 0, w); break;
      case 'hug': both('arm', 1.25, 0.35, 0.1, w); both('fore', 0.5, 0.7, 0, w); put('spine', -0.12, 0, 0, w); put('head', -0.15, 0, o * 0.2, w); break;
      case 'bow': if (quad) { body.pitch -= 0.3 * w; put('legFL', 0.7, 0, 0, w); put('legFR', 0.7, 0, 0, w); } else put('spine', -0.85, 0, 0, w); put('head', -0.3, 0, 0, w); break;
      case 'nod': put('head', -0.22 * abs(sin(t * 4 * r)), 0, 0, w); break;
      case 'shake': put('head', 0, 0.4 * sin(t * 7 * r), 0, w); break;
      case 'look': { const y = clamp(look || (a.side ? -o * 0.9 : 0), -1.25, 1.25); put('head', 0, y * 0.7, 0, w); put('neck', 0, y * 0.3, 0, w); put('spine', 0, y * 0.25, 0, w); break; }
      case 'startle': { const j = Math.exp(-t * 3); body.y += 0.2 * L * max(0, sin(min(t * 9, Math.PI))) * w; both('arm', 0.7, 0, 0.7 * (0.4 + j), w); both('fore', 1.1, 0, 0, w); put('spine', 0.2 * (0.4 + j), 0, 0, w); put('head', 0.12, 0, 0, w); break; }
      case 'stretch': if (quad) { body.pitch -= 0.28 * w; put('legFL', 1, 0, 0, w); put('legFR', 1, 0, 0, w); put('tail', -0.9, 0, 0, w); } else { both('arm', 0.1, 0, 2.8, w); put('spine', 0.2, 0, 0, w); put('head', 0.3, 0, 0, w); } break;
      case 'laugh': put('spine', 0.12 + 0.05 * sin(t * 16 * r), 0, 0, w); put('head', 0.25 + 0.05 * sin(t * 16 * r), 0, 0, w); both('arm', 0.6, 0.3, 0, w); both('fore', 1.2, 0.3, 0, w); body.y += 0.012 * L * sin(t * 16 * r) * w; break;
      case 'shiver': case 'tremble': body.x += 0.008 * L * sin(t * 47) * w; body.roll += 0.012 * sin(t * 53) * w; break;
      case 'flap': flap(6, 0.7); break;
      case 'wag': put('tail', -0.3, 0.6 * sin(t * 9 * r), 0, w); break;
      case 'bob': body.y += 0.12 * sin(t * 2.4 * r) * w; break;
      case 'sway': body.roll += 0.09 * sin(t * 1.7 * r) * w; put('spine', 0, 0, 0.05 * sin(t * 1.7 * r - 0.5), w); break;
      case 'breathe': put('spine', 0.05 * sin(t * 1.8 * r), 0, 0, w); body.y += 0.02 * L * sin(t * 1.8 * r) * w; break;
      case 'tumble': body.pitch += t * 4 * r * w; body.roll += t * 2.3 * r * w; break;
    }
  }

  /** Puts the joints back where the model had them. */
  rest() { for (const j of this.joints.values()) j.obj.quaternion.copy(j.rest); }

  dispose() { this.rest(); for (const f of this.undo.reverse()) f(); this.undo = []; this.pinned = []; }
}

type Put = (n: string, x?: number, y?: number, z?: number, w?: number) => void;
type Body = { y: number; x: number; pitch: number; roll: number; yaw: number };
