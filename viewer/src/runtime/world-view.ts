// Renders a WorldState with three.js and diffs successive states so the world
// can be replayed forwards (with materialize animations) or scrubbed instantly.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { COMPONENT_LIB } from '../../../shared/component-lib.js';
import { makeCtx, moduleUrl, countTriangles } from '../../../shared/component-api.js';
import type { Entity, Environment, WorldState } from '../../../shared/types';
import { airAt, cameraAt, envAt, poseAt, propVisible, type Cutscene, type Pose, type RigHint } from '../../../shared/cutscene';
import { Atmosphere } from './atmosphere';
import { Avatar, compassToYaw } from './avatar';
import { makeEffect } from './effects';
import { Rig, STILL, type Motion } from './rig';
import { Warmer } from './warm';
import { emptyWorld } from '../../../shared/world';

export type CameraMode = 'follow' | 'orbit' | 'walk';

type Ctx = ReturnType<typeof makeCtx>;
interface ComponentModule {
  build: (T: typeof THREE, p: Record<string, unknown>, ctx: Ctx) => THREE.Object3D;
  update?: (obj: THREE.Object3D, t: number, dt: number, p: Record<string, unknown>, ctx: Ctx) => void;
}

interface Live {
  entity: Entity;
  sig: string;
  root: THREE.Group; // world transform
  mid: THREE.Group; // behavior transform
  inner: THREE.Object3D;
  mod: ComponentModule | null;
  ctx: Ctx;
  born: number; // clock time; NaN when not animating in
  refreshed: number; // clock time of a visual rebuild (e.g. a polish pass); NaN otherwise
  dying: number; // clock time; NaN when alive
  baseLights: { light: THREE.Light; intensity: number }[];
  updateBroken: boolean;
  rig: Rig | null; // the model's own joints
}

/** One performer in a cutscene: where it goes, how fast, and the models that move with it. */
interface Track { base: Required<Pose>; at: Required<Pose>[]; dist: number[]; speed: number[]; turn: number[] }
interface Part { l: Live; rig: Rig | null; own: boolean; off: THREE.Vector3; rot: number }
const STEP = 1 / 30;

const SPAWN_SECS = 1.4;
const DIE_SECS = 0.7;

const easeOutBack = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);

function disposeTree(o: THREE.Object3D, retire = (m: THREE.Material) => m.dispose()) {
  o.traverse((c) => {
    const m = c as THREE.Mesh;
    m.geometry?.dispose?.();
    const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
    for (const mat of mats) {
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
      retire(mat);
    }
  });
}

export class WorldView {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.1, 2000);
  readonly avatar = new Avatar();
  private atmo: Atmosphere;
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private orbit: OrbitControls;
  private live = new Map<string, Live>();
  private dying: Live[] = [];
  private modules = new Map<string, Promise<ComponentModule>>();
  private last = performance.now();
  private time = 0;
  private mode: CameraMode = 'follow';
  private lookAt = new THREE.Vector3();
  private applying: Promise<void> = Promise.resolve();
  private queued: { state: WorldState; animate: boolean } | null = null;
  private errors: string[] = [];
  private keys = new Set<string>();
  private walkYaw = 0;
  private walkPitch = 0.25;
  private dragging = false;
  private raycaster = new THREE.Raycaster();
  private storyAvatar = { at: [0, 0, 0] as [number, number, number], facing: 0 };
  private cut: {
    cs: Cutscene; props: Map<string, Live>; env: Environment; t: number; playing: boolean; onEnd: (() => void) | null;
    tracks: Map<string, Track>; parts: Map<string, Part[]>; rigs: Rig[]; avatarHidden: boolean; still: boolean;
    effects: ReturnType<typeof makeEffect>[];
  } | null = null;
  private lastState: WorldState | null = null;
  private running = false;
  private warmer: Warmer | null = null;
  onError: (msg: string) => void = () => {};

  /** `smooth` prepares scenes in the background before showing them (see warm.ts); captures leave it off. */
  constructor(private canvas: HTMLCanvasElement, smooth = false) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const env = emptyWorld().env;
    this.atmo = new Atmosphere(env);
    this.scene.fog = this.atmo.fog;
    this.scene.add(this.atmo.group, this.avatar.group);

    // Image-based light from a neutral studio environment; strength comes from env.envLight.
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0;

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    // A single NaN/Inf pixel (from any component's material or geometry) would be
    // smeared across the whole frame by the bloom blur and turn it black, so
    // scrub invalid values and clamp extreme highlights before bloom.
    this.composer.addPass(new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);
          gl_FragColor = clamp(c, 0.0, 32.0);
        }`,
    }));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(960, 540), 0, 0.5, 0.9);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    if (smooth) this.warmer = new Warmer(this.renderer, this.scene, this.camera);

    this.orbit = new OrbitControls(this.camera, canvas);
    this.orbit.enabled = false;
    this.orbit.enableDamping = true;
    this.orbit.maxDistance = 300;

    this.placeCameraBehind(true);
    this.bindInput();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement ?? canvas);
    this.resize();
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      const now = performance.now();
      this.tick(Math.min((now - this.last) / 1000, 0.1));
      this.last = now;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  setMode(mode: CameraMode) {
    if (this.mode === 'walk' && mode !== 'walk') {
      this.avatar.manual = false;
      this.avatar.setTarget(this.storyAvatar.at, this.storyAvatar.facing, false);
    }
    this.mode = mode;
    this.orbit.enabled = mode === 'orbit';
    if (mode === 'orbit') this.orbit.target.copy(this.avatar.position).add(new THREE.Vector3(0, 1.2, 0));
    if (mode === 'walk') {
      this.avatar.manual = true;
      this.walkYaw = this.avatar.yaw;
      this.walkPitch = 0.25;
    }
  }

  getMode() { return this.mode; }

  /** Diff the scene toward `state`. Calls are serialized; only the latest queued state is applied. */
  setState(state: WorldState, animate: boolean): Promise<void> {
    this.queued = { state, animate };
    this.applying = this.applying.then(async () => {
      const q = this.queued;
      if (!q) return;
      this.queued = null;
      await this.apply(q.state, q.animate);
    });
    return this.applying;
  }

  private loadModule(code: string): Promise<ComponentModule> {
    let p = this.modules.get(code);
    if (!p) {
      p = import(/* @vite-ignore */ moduleUrl(code)) as Promise<ComponentModule>;
      this.modules.set(code, p);
    }
    return p;
  }

  private discard(o: THREE.Object3D) {
    const w = this.warmer;
    disposeTree(o, w ? (m) => w.retire(m) : undefined);
  }

  /** The surfaces this environment is drawn to: glowing scenes go through post-processing. */
  private targetsFor(envs: Environment[]) {
    const glow = envs.map((e) => e.bloom > 0.01);
    return [...(glow.includes(true) ? [this.composer.readBuffer] : []), ...(glow.includes(false) ? [null] : [])];
  }

  private async apply(state: WorldState, animate: boolean) {
    // Build and prepare what's new while the old scene keeps moving, then swap it all in at once.
    const fresh = new Map<string, Live>();
    const sigs = new Map<string, string>();
    for (const e of Object.values(state.entities)) {
      const code = state.components[e.component]?.code ?? state.components.placeholder.code;
      const sig = `${e.component}|${code.length}:${code}|${JSON.stringify(e.params)}`;
      sigs.set(e.id, sig);
      if (this.live.get(e.id)?.sig === sig) continue;
      fresh.set(e.id, await this.build(e, code, sig, state));
      if (this.warmer && this.running && !document.hidden) await new Promise((r) => setTimeout(r, 0));
    }
    if (this.warmer) {
      const kept = [...this.live.values()].filter((l) => sigs.get(l.entity.id) === l.sig);
      const going = animate ? [...this.live.values()].filter((l) => !state.entities[l.entity.id]) : [];
      const all = [...kept, ...fresh.values(), ...going];
      const roots = [this.atmo.group, this.avatar.group, ...all.map((l) => l.root)];
      await this.warmer.warm(roots, all.flatMap((l) => l.baseLights.map((b) => b.light)), this.targetsFor([state.env, this.atmo.env]), 8000, () => !!this.queued, !this.running);
      if (this.queued) { for (const l of fresh.values()) this.discard(l.root); return; } // a newer scene is already wanted
    }

    this.lastState = state;
    this.atmo.setEnv(state.env, animate);
    this.storyAvatar = { at: [...state.avatar.at] as [number, number, number], facing: state.avatar.facing };
    if (!this.avatar.manual) this.avatar.setTarget(state.avatar.at, state.avatar.facing, animate);

    for (const [id, l] of this.live) {
      if (!state.entities[id]) {
        this.live.delete(id);
        if (animate) { l.dying = this.time; this.dying.push(l); }
        else { this.scene.remove(l.root); this.discard(l.root); }
      }
    }

    for (const e of Object.values(state.entities)) {
      const existing = this.live.get(e.id);
      const built = fresh.get(e.id);
      if (existing && !built) {
        existing.entity = e;
        this.placeRoot(existing, animate);
        continue;
      }
      if (!built) continue;
      if (existing) {
        this.scene.remove(existing.root);
        this.discard(existing.root);
      }
      built.born = animate && !existing ? this.time : NaN;
      built.refreshed = animate && existing ? this.time : NaN;
      this.placeRoot(built, false);
      if (!Number.isNaN(built.born)) built.root.scale.setScalar(0.001);
      this.live.set(e.id, built);
      this.scene.add(built.root);
    }
  }

  private async build(e: Entity, code: string, sig: string, state: WorldState): Promise<Live> {
    const ctx = makeCtx(THREE, e.id, COMPONENT_LIB);
    const root = new THREE.Group();
    const mid = new THREE.Group();
    root.add(mid);
    root.userData.entityId = e.id;
    let mod: ComponentModule | null = null;
    let inner: THREE.Object3D;
    try {
      mod = await this.loadModule(code);
      inner = mod.build(THREE, e.params, ctx);
      if (!inner?.isObject3D) throw new Error('build() did not return an Object3D');
    } catch (err) {
      this.reportError(`${e.id} (${e.component}): ${(err as Error).message}`);
      mod = await this.loadModule(state.components.placeholder.code);
      inner = mod.build(THREE, { size: 1 }, ctx);
    }
    inner.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const m = o as THREE.Mesh;
        const transparent = Array.isArray(m.material) ? false : (m.material as THREE.Material)?.transparent;
        m.castShadow = !transparent;
        m.receiveShadow = true;
      }
    });
    mid.add(inner);
    const baseLights: Live['baseLights'] = [];
    inner.traverse((o) => { if ((o as THREE.Light).isLight) baseLights.push({ light: o as THREE.Light, intensity: (o as THREE.Light).intensity }); });
    return { entity: e, sig, root, mid, inner, mod, ctx, born: NaN, refreshed: NaN, dying: NaN, baseLights, updateBroken: false, rig: Rig.fromModel(inner) };
  }

  private placeRoot(l: Live, animate: boolean) {
    const e = l.entity;
    const target = new THREE.Vector3(...e.at);
    if (animate && l.root.position.distanceTo(target) > 0.01) {
      l.root.userData.moveFrom = l.root.position.clone();
      l.root.userData.moveTo = target;
      l.root.userData.moveStart = this.time;
    } else {
      l.root.position.copy(target);
      delete l.root.userData.moveTo;
    }
    l.root.rotation.y = compassToYaw(e.rotation);
    l.root.scale.setScalar(e.scale);
  }

  private reportError(msg: string) {
    this.errors.push(msg);
    this.onError(msg);
  }

  drainErrors() { const e = this.errors; this.errors = []; return e; }

  triangleCount() {
    let n = 0;
    for (const l of this.live.values()) n += countTriangles(l.root);
    return n;
  }

  entityAt(clientX: number, clientY: number): string | null {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const roots = [...this.live.values()].map((l) => l.root);
    const hit = this.raycaster.intersectObjects(roots, true).find((h) => (h.object as THREE.Mesh).isMesh && h.object.visible);
    let o: THREE.Object3D | null = hit?.object ?? null;
    while (o && !o.userData.entityId) o = o.parent;
    return o?.userData.entityId ?? null;
  }

  /** Puts the camera where the Player "sees" from: behind and above the wanderer. */
  placeCameraBehind(instant: boolean) {
    const yaw = this.avatar.yaw;
    const back = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const p = this.avatar.position;
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const desired = p.clone().addScaledVector(back, 6.5).addScaledVector(right, 1.3).add(new THREE.Vector3(0, 3.4, 0));
    const look = p.clone().addScaledVector(back, -9).addScaledVector(right, 0.4).add(new THREE.Vector3(0, 0.8, 0));
    if (instant) { this.camera.position.copy(desired); this.lookAt.copy(look); }
    return { desired, look };
  }

  // ---------- cutscenes ----------

  private cutSeq = 0;

  /** Sets up a cutscene over the current state: builds its cast and props, rigs performers, plans their motion. */
  async beginCutscene(cs: Cutscene): Promise<'ready' | 'none' | 'stopped'> {
    this.endCutscene();
    const seq = ++this.cutSeq;
    await this.applying;
    const state = this.lastState;
    if (seq !== this.cutSeq) return 'stopped';
    if (!state) return 'none';
    const cast = new Map((cs.cast ?? []).map((c) => [c.name, c.code]));
    const props = new Map<string, Live>();
    for (const p of cs.props ?? []) {
      const code = cast.get(p.component) ?? state.components[p.component]?.code;
      if (!code) continue;
      const e: Entity = {
        id: `cut_${p.id}`, component: p.component, params: p.params ?? {}, at: p.at, rotation: p.rotation ?? 0, scale: p.scale ?? 1,
        behavior: null, fact: null, since: state.turn, updated: state.turn,
      };
      const l = await this.build(e, code, `cut|${p.id}`, state);
      this.placeRoot(l, false);
      l.root.visible = false;
      props.set(p.id, l);
    }
    if (seq !== this.cutSeq) { for (const l of props.values()) this.discard(l.root); return 'stopped'; }
    // Models still growing in or gliding to a new spot would otherwise fight the film.
    for (const l of this.live.values()) {
      if (l.root.userData.moveTo) { l.root.position.copy(l.root.userData.moveTo); delete l.root.userData.moveTo; }
      if (!Number.isNaN(l.born)) { l.born = NaN; l.root.scale.setScalar(l.entity.scale); }
    }
    for (const l of props.values()) this.scene.add(l.root);
    const cut: NonNullable<WorldView['cut']> = { cs, props, env: state.env, t: 0, playing: false, onEnd: null, tracks: new Map(), parts: new Map(), rigs: [], avatarHidden: false, still: false, effects: [] };
    this.cut = cut;

    const ids = new Set<string>([...(cs.animations ?? []), ...(cs.acts ?? []), ...(cs.rigs ?? [])].map((a) => a.target));
    for (const s of cs.shots) { if (s.track) ids.add(s.track); if (s.ride) ids.add(s.ride); }
    for (const e of cs.effects ?? []) if (e.target) ids.add(e.target);
    const hero = this.storyAvatar;
    const mine = new Set([...(cs.animations ?? []), ...(cs.acts ?? [])].filter((a) => a.target !== 'wanderer').map((a) => a.target));
    // The Wanderer may be a built-in figure, or a body made of several entities standing on the same spot.
    const body = [...this.live.values()].filter((l) => /^wanderer/.test(l.entity.id) && new THREE.Vector3(...l.entity.at).distanceTo(new THREE.Vector3(...hero.at)) < 0.6);
    if (body.length) ids.add('wanderer');
    const heights = new Map(body.map((l) => [l.entity.id, this.heightOf(l)]));
    const tall = Math.max(0, ...heights.values());
    cut.avatarHidden = tall > 1.3;
    for (const id of ids) {
      const l = this.live.get(id) ?? props.get(id);
      const base: Required<Pose> | null = id === 'wanderer' ? { at: hero.at, rotation: hero.facing, scale: 1 }
        : l ? { at: l.entity.at, rotation: l.entity.rotation, scale: l.entity.scale } : null;
      if (!base) continue;
      const prop = cs.props?.find((p) => p.id === id);
      cut.tracks.set(id, this.plan(cs, id, base, prop?.appear ?? 0));
      const parts: Part[] = [];
      const join = (x: Live, own: boolean) => {
        const hint = cs.rigs?.find((h) => h.target === x.entity.id)
          ?? (!own && !x.rig && ((cs.acts ?? []).some((a) => a.target === 'wanderer') || (cs.animations ?? []).some((a) => a.target === 'wanderer'))
            ? { target: x.entity.id, type: /wing/.test(x.entity.id) ? 'wings' as const : 'biped' as const, height: tall > 1.3 ? Math.min(tall, 1.95) : 1.75 } : undefined);
        const rig = x.rig ?? (hint ? this.skin(x, hint) : null);
        if (rig && rig !== x.rig) cut.rigs.push(rig);
        const off = new THREE.Vector3(...x.entity.at).sub(new THREE.Vector3(...base.at)).applyAxisAngle(new THREE.Vector3(0, 1, 0), -compassToYaw(base.rotation));
        parts.push({ l: x, rig, own, off, rot: x.entity.rotation - base.rotation });
      };
      if (l) join(l, true);
      if (id === 'wanderer') for (const x of body) if (!mine.has(x.entity.id)) join(x, false);
      cut.parts.set(id, parts);
    }
    (cs.effects ?? []).forEach((e, i) => {
      const fx = makeEffect(e, i + 1, (t) => {
        const p = e.target ? this.spot(e.target, t) : null;
        const o = e.at ?? [0, 0, 0];
        return p ? [p[0] + o[0], p[1] + o[1], p[2] + o[2]] : o;
      });
      cut.effects.push(fx);
      if (this.warmer) fx.points.visible = false; // until the film starts
      this.scene.add(fx.points);
    });
    if (this.warmer) {
      const envs = [state.env];
      if (cs.env?.length) for (let t = 0; t <= cs.duration; t += 0.25) envs.push(envAt(cs, state.env, t));
      await this.warmer.warm([this.scene], this.lights(), this.targetsFor(envs), 8000, () => seq !== this.cutSeq);
      if (seq !== this.cutSeq) return 'stopped';
    }
    return 'ready';
  }

  /** Every light that belongs to a model, lit or not. */
  private lights() {
    return [...this.live.values(), ...this.dying, ...(this.cut?.props.values() ?? [])].flatMap((l) => l.baseLights.map((b) => b.light));
  }

  private skin(l: Live, hint: RigHint) {
    const mid = l.mid, p = mid.position.clone(), r = mid.rotation.clone();
    mid.position.set(0, 0, 0); mid.rotation.set(0, 0, 0); mid.scale.setScalar(1);
    const rig = Rig.fromHint(mid, l.inner, hint);
    mid.position.copy(p); mid.rotation.copy(r);
    return rig;
  }

  /** Height of the part of a model that stands near its own origin (ignores kites, banners and the like). */
  private heightOf(l: Live) {
    let top = 0;
    const v = new THREE.Vector3();
    l.root.updateWorldMatrix(true, true);
    const inv = l.root.matrixWorld.clone().invert();
    l.inner.traverse((o) => {
      const m = o as THREE.Mesh, pos = m.isMesh && !(m as THREE.InstancedMesh).isInstancedMesh ? m.geometry.attributes.position : null;
      if (!pos) return;
      const to = inv.clone().multiply(m.matrixWorld);
      for (let i = 0; i < pos.count; i += 3) { v.fromBufferAttribute(pos, i).applyMatrix4(to); if (Math.hypot(v.x, v.z) < 0.4 && v.y < 2.3) top = Math.max(top, v.y); }
    });
    return top;
  }

  /** Samples a performer's whole path, so gait at any time depends only on the distance covered by then. */
  private plan(cs: Cutscene, id: string, base: Required<Pose>, appear: number): Track {
    const n = Math.ceil(cs.duration / STEP) + 2;
    const tr: Track = { base, at: [], dist: [0], speed: [], turn: [] };
    const grounded = (cs.animations ?? []).filter((a) => a.target === id && a.ground);
    for (let i = 0; i < n; i++) tr.at.push(poseAt(cs, id, base, i * STEP));
    if (grounded.length) {
      const meshes = this.groundMeshes(cs);
      for (const a of grounded) {
        const i0 = Math.max(0, Math.floor(a.start / STEP)), i1 = Math.min(n - 1, Math.ceil(a.end / STEP)), every = Math.max(3, Math.ceil((i1 - i0) / 40));
        const known: [number, number][] = [];
        for (let i = i0; ; i = Math.min(i1, i + every)) {
          const p = tr.at[i].at, y = this.groundAt(p, meshes);
          if (y !== null) known.push([i, y]);
          if (i >= i1) break;
        }
        if (!known.length) continue;
        for (let i = i0; i <= i1; i++) {
          let j = known.findIndex((k) => k[0] >= i);
          if (j < 0) j = known.length - 1;
          const [ib, yb] = known[j], [ia, ya] = known[Math.max(0, j - 1)];
          const y = ib === ia ? yb : ya + ((yb - ya) * (i - ia)) / (ib - ia);
          const p = tr.at[i].at, jump = a.arc ? Math.max(0, airAt(cs, id, i * STEP).air) * a.arc : 0;
          tr.at[i] = { ...tr.at[i], at: [p[0], y + jump, p[2]] };
        }
      }
    }
    const raw: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = tr.at[Math.max(0, i - 1)], b = tr.at[i];
      let d = Math.hypot(b.at[0] - a.at[0], b.at[2] - a.at[2]);
      if (d / STEP > 45 || i * STEP < appear) d = 0; // a cut to a new mark, not travel
      raw.push(d / STEP);
      tr.dist.push(tr.dist[i] + d);
    }
    for (let i = 0; i < n; i++) {
      let sum = 0, c = 0;
      for (let j = Math.max(0, i - 4); j <= Math.min(n - 1, i + 4); j++) { sum += raw[j]; c++; }
      tr.speed.push(sum / c);
      const d = (tr.at[Math.min(n - 1, i + 3)].rotation - tr.at[Math.max(0, i - 3)].rotation) / (6 * STEP);
      tr.turn.push(Math.abs(d) > 720 ? 0 : d);
    }
    return tr;
  }

  /** Terrain and floors to stand on: not performers, hidden originals or other upright figures. */
  private groundMeshes(cs: Cutscene): THREE.Object3D[] {
    const out: THREE.Object3D[] = [], box = new THREE.Box3(), size = new THREE.Vector3();
    const busy = new Set([...(cs.animations ?? []), ...(cs.acts ?? []), ...(cs.hide ?? []), ...(cs.rigs ?? [])].map((a) => a.target));
    for (const l of this.live.values()) {
      if (busy.has(l.entity.id) || /^wanderer/.test(l.entity.id) || l.rig) continue;
      box.setFromObject(l.root).getSize(size);
      if (Math.max(size.x, size.z) < 14 && this.heightOf(l) > 0.5) continue;
      l.root.updateWorldMatrix(true, true);
      l.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !(m as THREE.InstancedMesh).isInstancedMesh && m.visible && !(m.material as THREE.Material).transparent) out.push(m); });
    }
    return out;
  }

  private groundAt(p: [number, number, number], meshes: THREE.Object3D[]): number | null {
    this.raycaster.set(new THREE.Vector3(p[0], p[1] + 1.6, p[2]), new THREE.Vector3(0, -1, 0));
    this.raycaster.far = 6;
    const n = new THREE.Vector3();
    const hit = this.raycaster.intersectObjects(meshes, false).find((h) => h.face && Math.abs(n.copy(h.face.normal).transformDirection(h.object.matrixWorld).y) > 0.5);
    this.raycaster.far = Infinity;
    return hit ? hit.point.y : null;
  }

  private sample(id: string, t: number): { pose: Required<Pose>; motion: Motion } | null {
    const tr = this.cut?.tracks.get(id);
    if (!tr) return null;
    const x = Math.max(0, Math.min(tr.at.length - 1.001, t / STEP)), i = Math.floor(x), k = x - i;
    const a = tr.at[i], b = tr.at[i + 1], jump = Math.hypot(b.at[0] - a.at[0], b.at[1] - a.at[1], b.at[2] - a.at[2]) / STEP > 60;
    const mix = (u: number, v: number) => (jump ? v : u + (v - u) * k);
    const pose = { at: [mix(a.at[0], b.at[0]), mix(a.at[1], b.at[1]), mix(a.at[2], b.at[2])] as [number, number, number], rotation: mix(a.rotation, b.rotation), scale: mix(a.scale, b.scale) };
    const { air, u } = airAt(this.cut!.cs, id, t);
    return { pose, motion: { speed: tr.speed[i] / (pose.scale || 1), dist: (tr.dist[i] + (tr.dist[i + 1] - tr.dist[i]) * k) / (pose.scale || 1), air, airU: u, turn: tr.turn[i], yaw: pose.rotation } };
  }

  private spot(id: string, t: number): [number, number, number] | null {
    const s = this.sample(id, t);
    if (s) return s.pose.at;
    const l = this.live.get(id) ?? this.cut?.props.get(id);
    return l ? l.entity.at : id === 'wanderer' ? this.storyAvatar.at : null;
  }

  /** Poses the camera, performers, props, particles and environment at time t. */
  cutsceneFrame(t: number) {
    const c = this.cut;
    if (!c) return;
    const cs = c.cs;
    const cam = cameraAt(cs, t, (id, at) => this.spot(id, at));
    this.camera.position.set(...cam.pos);
    this.lookAt.set(...cam.target);
    this.camera.lookAt(this.lookAt);
    if (cam.roll) this.camera.rotateZ((cam.roll * Math.PI) / 180);
    if (this.camera.fov !== cam.fov) { this.camera.fov = cam.fov; this.camera.updateProjectionMatrix(); }
    const hidden = (id: string) => (cs.hide ?? []).some((h) => h.target === id && t >= h.start && t <= h.end);
    for (const p of cs.props ?? []) { const l = c.props.get(p.id); if (l) l.root.visible = propVisible(p, t) && !hidden(p.id); }
    for (const h of cs.hide ?? []) { const l = this.live.get(h.target); if (l) l.root.visible = !hidden(h.target); }
    let n = 0;
    for (const [id, parts] of c.parts) {
      const s = this.sample(id, t);
      if (!s) continue;
      const seed = (n++ * 1.7) % 6;
      const acts = (cs.acts ?? []).filter((a) => a.target === id);
      const bearing = (to: string) => { const p = this.spot(to, t); return p ? (Math.atan2(p[0] - s.pose.at[0], -(p[2] - s.pose.at[2])) * 180) / Math.PI : null; };
      if (id === 'wanderer') {
        const g = this.avatar.group;
        g.visible = !c.avatarHidden && !hidden('wanderer');
        g.position.set(...s.pose.at);
        g.rotation.y = compassToYaw(s.pose.rotation);
        g.scale.setScalar(s.pose.scale);
        this.avatar.perform(s.motion, acts, t, bearing);
      }
      for (const { l, rig, own, off, rot } of parts) {
        const yaw = compassToYaw(s.pose.rotation);
        l.root.position.set(...s.pose.at);
        if (!own) { l.root.position.add(off.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiplyScalar(s.pose.scale)); if (hidden('wanderer')) l.root.visible = false; else if (!hidden(l.entity.id)) l.root.visible = true; }
        l.root.rotation.y = own ? yaw : compassToYaw(s.pose.rotation + rot);
        l.root.scale.setScalar(own ? s.pose.scale : s.pose.scale * l.entity.scale);
        const mine = own ? acts : [...acts, ...(cs.acts ?? []).filter((a) => a.target === l.entity.id)];
        if (rig) rig.pose(l.mid, s.motion, mine, t, seed, bearing);
        else if (mine.length) new Rig().pose(l.mid, { ...STILL, air: 0 }, mine, t, seed, bearing);
      }
    }
    for (const fx of c.effects) fx.at(t, this.canvas.height / (2 * Math.tan((this.camera.fov * Math.PI) / 360)));
    if (cs.env?.length) this.atmo.setEnv(envAt(cs, c.env, t), false);
  }

  /** Plays a cutscene in real time; onEnd fires when it finishes (not when stopped). */
  async playCutscene(cs: Cutscene, onEnd: () => void) {
    const ready = await this.beginCutscene(cs);
    if (ready === 'none') onEnd();
    if (ready !== 'ready' || !this.cut) return;
    this.cutsceneFrame(0);
    this.draw(); // compiles this film's shaders before the clock starts
    this.last = performance.now();
    this.cut.playing = true;
    this.cut.onEnd = onEnd;
  }

  cutsceneTime() { return this.cut?.playing ? this.cut.t : -1; }

  /** Removes props and restores everything the cutscene touched. */
  endCutscene() {
    this.cutSeq++; // also stops one that is still being prepared
    const c = this.cut;
    if (!c) return;
    this.cut = null;
    for (const l of c.props.values()) { this.scene.remove(l.root); this.discard(l.root); }
    for (const rig of c.rigs) rig.dispose();
    for (const fx of c.effects) { this.scene.remove(fx.points); this.discard(fx.points); }
    for (const parts of c.parts.values()) {
      for (const { l } of parts) {
        l.rig?.rest();
        l.root.visible = true;
        l.mid.position.set(0, 0, 0);
        l.mid.rotation.set(0, l.mid.rotation.y, 0);
        if (this.live.has(l.entity.id)) this.placeRoot(l, false);
      }
    }
    for (const h of c.cs.hide ?? []) { const l = this.live.get(h.target); if (l) l.root.visible = true; }
    this.avatar.group.visible = true;
    this.avatar.group.scale.setScalar(1);
    this.avatar.setTarget(this.storyAvatar.at, this.storyAvatar.facing, false);
    this.atmo.setEnv(c.env, false);
    this.camera.fov = 55;
    this.camera.updateProjectionMatrix();
    this.placeCameraBehind(true);
  }

  /** Headless: render one deterministic cutscene frame at time t. */
  async renderCutsceneStill(cs: Cutscene, t: number) {
    await this.beginCutscene(cs);
    this.stillFrame(t);
    this.endCutscene();
  }

  /** Headless: several moments of a cutscene in one contact sheet, as a JPEG data URL. */
  async renderCutsceneSheet(cs: Cutscene, times: number[], cols = 4, width = 480) {
    await this.beginCutscene(cs);
    const h = Math.round((width * this.canvas.height) / this.canvas.width), out = document.createElement('canvas');
    out.width = width * cols; out.height = h * Math.ceil(times.length / cols);
    const g = out.getContext('2d')!;
    g.font = '600 20px sans-serif';
    times.forEach((t, i) => {
      this.stillFrame(t);
      const x = (i % cols) * width, y = Math.floor(i / cols) * h;
      g.drawImage(this.canvas, x, y, width, h);
      g.fillStyle = '#000a'; g.fillRect(x, y, 74, 28);
      g.fillStyle = '#fff'; g.fillText(`${t.toFixed(1)}s`, x + 8, y + 21);
    });
    this.endCutscene();
    return out.toDataURL('image/jpeg', 0.8);
  }

  /** Size, height near the origin and joints of every entity, for the Cutscene Director. */
  measure() {
    return Object.fromEntries([...this.live.values()].map((l) => {
      l.root.updateWorldMatrix(true, true);
      const b = new THREE.Box3().setFromObject(l.inner), s = b.getSize(new THREE.Vector3());
      const p = l.root.position;
      return [l.entity.id, { size: s.toArray().map((v) => Math.round(v * 10) / 10), low: Math.round((b.min.y - p.y) * 10) / 10, figure: Math.round(this.heightOf(l) * 100) / 100, joints: l.rig ? [...l.rig.joints.keys()] : [] }];
    }));
  }

  private stillFrame(t: number) {
    this.avatar.snap();
    for (const l of this.live.values()) l.born = NaN;
    this.time = t;
    this.updateEntities(0.016);
    this.cutsceneFrame(t);
    for (let i = 0; i < 40; i++) this.atmo.update(0.1, this.avatar.position, this.glowOpacity());
    this.draw();
  }

  /** High wide shot framing every entity and the wanderer (for the Designer). */
  private placeCameraOverview() {
    const pts = [...this.live.values()].map((l) => l.root.position.clone());
    pts.push(this.avatar.position.clone());
    const center = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).divideScalar(pts.length);
    const radius = THREE.MathUtils.clamp(Math.max(...pts.map((p) => p.distanceTo(center))), 12, 90);
    const yaw = this.avatar.yaw;
    const back = new THREE.Vector3(Math.sin(yaw + 0.6), 0, Math.cos(yaw + 0.6));
    this.camera.position.copy(center).addScaledVector(back, radius * 1.5).add(new THREE.Vector3(0, radius * 1.1 + 8, 0));
    this.lookAt.copy(center);
  }

  /** For headless capture: settle everything at its final pose and render once. */
  renderStill(view: 'story' | 'overview' = 'story', t = 2) {
    this.avatar.snap();
    for (const l of this.live.values()) {
      l.born = NaN;
      if (l.root.userData.moveTo) { l.root.position.copy(l.root.userData.moveTo); delete l.root.userData.moveTo; }
    }
    this.time = t;
    if (view === 'overview') this.placeCameraOverview();
    else this.placeCameraBehind(true);
    this.camera.lookAt(this.lookAt);
    for (let i = 0; i < 40; i++) this.atmo.update(0.1, this.avatar.position, this.glowOpacity());
    this.updateEntities(0.016);
    this.draw();
  }

  /** Applies renderer-level environment settings and draws one frame. */
  private draw() {
    this.warmer?.steady(this.lights());
    const env = this.atmo.env;
    this.renderer.toneMappingExposure = env.exposure;
    this.scene.environmentIntensity = env.envLight;
    if (env.bloom > 0.01) {
      this.bloom.strength = env.bloom;
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  lightCount() {
    let n = 0;
    for (const l of this.live.values()) l.root.traverse((o) => { if ((o as THREE.Light).isLight) n++; });
    return n;
  }

  private glowOpacity() {
    return this.live.size === 0 ? 0.55 : Math.max(0.12, 0.55 - this.live.size * 0.05);
  }

  private resize() {
    const el = this.canvas.parentElement ?? this.canvas;
    const w = el.clientWidth || 960, h = el.clientHeight || 540;
    this.renderer.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private bindInput() {
    addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'SELECT') return;
      this.keys.add(e.key.toLowerCase());
    });
    addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    addEventListener('blur', () => this.keys.clear());
    this.canvas.addEventListener('pointerdown', (e) => { if (this.mode === 'walk') { this.dragging = true; this.canvas.setPointerCapture(e.pointerId); } });
    this.canvas.addEventListener('pointerup', () => { this.dragging = false; });
    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging || this.mode !== 'walk') return;
      this.walkYaw -= e.movementX * 0.005;
      this.walkPitch = THREE.MathUtils.clamp(this.walkPitch + e.movementY * 0.004, -0.2, 1.2);
    });
  }

  private tick(dt: number) {
    this.time += dt;
    if (this.cut?.playing) {
      this.cut.t += dt;
      this.updateEntities(dt);
      this.cutsceneFrame(Math.min(this.cut.t, this.cut.cs.duration));
      this.atmo.update(dt, this.avatar.position, this.glowOpacity());
      this.draw();
      if (this.cut.t >= this.cut.cs.duration) {
        const done = this.cut.onEnd;
        this.endCutscene();
        done?.();
      }
      return;
    }
    if (this.mode === 'walk') this.walk(dt);
    else this.avatar.update(dt);
    this.updateEntities(dt);
    this.atmo.update(dt, this.avatar.position, this.glowOpacity());
    this.updateCamera(dt);
    this.draw();
  }

  private walk(dt: number) {
    const k = this.keys;
    const f = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0);
    const r = (k.has('d') || k.has('arrowright') ? 1 : 0) - (k.has('a') || k.has('arrowleft') ? 1 : 0);
    const fwd = new THREE.Vector3(-Math.sin(this.walkYaw), 0, -Math.cos(this.walkYaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const dir = fwd.multiplyScalar(f).addScaledVector(right, r);
    if (dir.lengthSq() > 0) dir.normalize();
    this.avatar.drive(dir, k.has('shift'), dt);
    if (dir.lengthSq() > 0) this.snapToGround();
  }

  private snapToGround() {
    const p = this.avatar.position;
    this.raycaster.set(new THREE.Vector3(p.x, p.y + 1.2, p.z), new THREE.Vector3(0, -1, 0));
    this.raycaster.far = 30;
    const roots = [...this.live.values()].map((l) => l.root);
    const hit = this.raycaster.intersectObjects(roots, true).find((h) => (h.object as THREE.Mesh).isMesh);
    this.raycaster.far = Infinity;
    if (hit) p.y += (hit.point.y - p.y) * 0.5;
  }

  private updateCamera(dt: number) {
    const a = this.avatar.position;
    if (this.mode === 'orbit') {
      this.orbit.target.lerp(a.clone().add(new THREE.Vector3(0, 1.2, 0)), 1 - Math.exp(-dt * 3));
      this.orbit.update();
      return;
    }
    let desired: THREE.Vector3, look: THREE.Vector3;
    if (this.mode === 'walk') {
      const dist = 6;
      const off = new THREE.Vector3(
        Math.sin(this.walkYaw) * Math.cos(this.walkPitch),
        Math.sin(this.walkPitch),
        Math.cos(this.walkYaw) * Math.cos(this.walkPitch),
      ).multiplyScalar(dist);
      desired = a.clone().add(off).add(new THREE.Vector3(0, 1.4, 0));
      look = a.clone().add(new THREE.Vector3(0, 1.3, 0));
    } else {
      ({ desired, look } = this.placeCameraBehind(false));
    }
    const k = 1 - Math.exp(-dt * (this.mode === 'walk' ? 10 : 2.5));
    this.camera.position.lerp(desired, k);
    this.lookAt.lerp(look, k);
    this.camera.lookAt(this.lookAt);
  }

  private updateEntities(dt: number) {
    const t = this.time;
    for (const l of this.live.values()) {
      const e = l.entity;
      if (!Number.isNaN(l.born)) {
        const x = Math.min(1, (t - l.born) / SPAWN_SECS);
        l.root.scale.setScalar(e.scale * Math.max(0.001, easeOutBack(x)));
        if (x >= 1) { l.born = NaN; l.root.scale.setScalar(e.scale); }
      } else if (!Number.isNaN(l.refreshed)) {
        // A quick breath so viewers can see what a polish pass changed.
        const x = Math.min(1, (t - l.refreshed) / 0.9);
        l.root.scale.setScalar(e.scale * (1 + Math.sin(x * Math.PI) * 0.08));
        if (x >= 1) { l.refreshed = NaN; l.root.scale.setScalar(e.scale); }
      }
      const mv = l.root.userData;
      if (mv.moveTo) {
        const x = Math.min(1, (t - mv.moveStart) / 1.2);
        l.root.position.lerpVectors(mv.moveFrom, mv.moveTo, x * x * (3 - 2 * x));
        if (x >= 1) delete mv.moveTo;
      }
      const b = e.behavior;
      l.mid.position.set(0, 0, 0);
      l.mid.rotation.set(0, b?.type === 'spin' ? l.mid.rotation.y : 0, 0);
      l.mid.scale.setScalar(1);
      if (b) {
        const sp = b.speed ?? 1, amt = b.amount ?? 1;
        if (b.type === 'spin') l.mid.rotation.y += dt * sp;
        else if (b.type === 'bob') l.mid.position.y = Math.sin(t * sp * 2) * 0.15 * amt;
        else if (b.type === 'sway') l.mid.rotation.z = Math.sin(t * sp * 1.5) * 0.06 * amt;
        else if (b.type === 'pulse') l.mid.scale.setScalar(1 + Math.sin(t * sp * 2) * 0.05 * amt);
        else if (b.type === 'flicker') {
          const f = 0.75 + 0.25 * Math.sin(t * 13 * sp) * Math.sin(t * 7.3 * sp + 1.3);
          for (const bl of l.baseLights) bl.light.intensity = bl.intensity * (1 - amt * 0.5 + amt * 0.5 * f);
        }
      }
      if (l.rig) {
        const x = mv.moveTo ? Math.min(1, (t - mv.moveStart) / 1.2) : 1;
        const d = mv.moveTo ? (mv.moveFrom as THREE.Vector3).distanceTo(mv.moveTo) : 0;
        l.rig.pose(l.mid, x < 1 ? { ...STILL, speed: (d * 6 * x * (1 - x)) / 1.2, dist: d * x * x * (3 - 2 * x) } : STILL, [], t, e.id.length);
      }
      if (l.mod?.update && !l.updateBroken) {
        try {
          l.mod.update(l.inner, t, dt, e.params, l.ctx);
        } catch (err) {
          l.updateBroken = true;
          this.reportError(`${e.id} update(): ${(err as Error).message}`);
        }
      }
    }
    this.dying = this.dying.filter((l) => {
      const x = (t - l.dying) / DIE_SECS;
      if (x >= 1) { this.scene.remove(l.root); this.discard(l.root); return false; }
      l.root.scale.setScalar(l.entity.scale * (1 - x * x));
      return true;
    });
  }
}
