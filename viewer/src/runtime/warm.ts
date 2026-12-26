// Gets materials ready to draw before they are shown, so the picture never freezes.
//
// Every material needs a compiled GPU program. Browsers compile them in the background, but the
// first draw that needs one blocks the page until it is done. So new models are compiled here
// first, while the old scene keeps moving, and are only swapped in once everything is ready.
//
// Two things would otherwise force recompiling materials that haven't changed:
// - The number of visible lights is built into every program. Dark spare lights keep it steady.
// - three.js deletes a program with its last material. Retired materials are kept a while, so
//   the next turn, which is mostly the same world, can reuse their programs.
//
// Only the live viewer uses this. Headless captures draw exactly as they always did.
import * as THREE from 'three';

const SLICE_MS = 6; // work per frame while the old scene keeps moving
const BATCH = 6; // programs compiling at once
const KEEP = 600; // retired materials whose programs stay ready for reuse

type Drawable = THREE.Mesh;
type Program = { isReady(): boolean; getUniforms(): unknown; getAttributes(): unknown };

const breathe = () => new Promise<void>((r) => setTimeout(r, 0));
const lit = (l: THREE.Object3D) => { for (let o: THREE.Object3D | null = l; o; o = o.parent) if (!o.visible) return false; return true; };

export class Warmer {
  private retired: THREE.Material[] = [];
  private reserve = { point: 0, spot: 0 };
  private spare: { point: THREE.Light[]; spot: THREE.Light[] } = { point: [], spot: [] };
  private done = new WeakMap<THREE.Object3D, { material: unknown; keys: Set<string> }>();
  private touched = new WeakSet<object>();
  private spares = new THREE.Group();

  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene, private camera: THREE.Camera) {
    // Nothing reads the logs in the live viewer, and fetching them blocks the page.
    renderer.debug.checkShaderErrors = false;
    scene.add(this.spares);
  }

  /** Frees a material later, so an identical one built soon can reuse its program. */
  retire(m: THREE.Material) {
    this.retired.push(m);
    while (this.retired.length > KEEP) this.retired.shift()!.dispose();
  }

  /** Call before every draw: tops the lights up with dark ones, so the count stays the same. */
  steady(lights: THREE.Light[]) {
    for (const kind of ['point', 'spot'] as const) {
      const on = this.count(lights, kind, true);
      this.reserve[kind] = Math.max(this.reserve[kind], on);
      this.grow(kind);
      this.spare[kind].forEach((l, i) => { l.visible = i < this.reserve[kind] - on; });
    }
  }

  /**
   * Compiles everything drawable under `roots` for a scene holding `lights`, a little each frame.
   * `targets` are the surfaces it will be drawn to (null is the canvas). Gives up waiting, not
   * compiling, after `limit` ms or when `stale` says the scene is no longer wanted. `rush` skips
   * the pacing, for when there is no moving picture to protect yet.
   */
  async warm(roots: THREE.Object3D[], lights: THREE.Light[], targets: (THREE.WebGLRenderTarget | null)[], limit: number, stale: () => boolean, rush = false) {
    if (document.hidden) return; // timers crawl in background tabs, and nobody sees a freeze there
    const until = performance.now() + limit;
    const over = () => stale() || document.hidden || performance.now() > until;
    // The old scene is still being drawn, so its own light count must not change until the swap.
    const next = {
      point: Math.max(this.reserve.point, this.count(lights, 'point', false)),
      spot: Math.max(this.reserve.spot, this.count(lights, 'spot', false)),
    };
    await this.prepare(roots, next, targets, over, rush);
    if (!stale()) this.reserve = next;
  }

  private async prepare(roots: THREE.Object3D[], next: { point: number; spot: number }, targets: (THREE.WebGLRenderTarget | null)[], over: () => boolean, rush: boolean) {
    // A stand-in scene with the same lights, fog and reflections as the real one will have.
    const stage = new THREE.Scene();
    stage.fog = this.scene.fog;
    stage.environment = this.scene.environment;
    stage.environmentIntensity = this.scene.environmentIntensity;
    const always = this.scene.children.flatMap((c) => { const out: THREE.Object3D[] = []; if (c !== this.spares) c.traverse((o) => { const l = o as THREE.Light; if (l.isLight && !(l as THREE.PointLight).isPointLight && !(l as THREE.SpotLight).isSpotLight && lit(l)) out.push(l); }); return out; });
    // Assigned directly rather than with add(), which would take the lights out of the real scene.
    stage.children = [
      ...always,
      ...Array.from({ length: next.point }, () => new THREE.PointLight('#fff', 0)),
      ...Array.from({ length: next.spot }, () => new THREE.SpotLight('#fff', 0)),
    ];

    const items: Drawable[] = [];
    for (const r of roots) r.traverse((o) => { const m = o as Drawable; if ((m.isMesh || (o as THREE.Points).isPoints || (o as THREE.Line).isLine || (o as THREE.Sprite).isSprite) && m.material) items.push(m); });
    let slice = performance.now();
    const pause = async () => { if (performance.now() - slice > (rush ? 100 : SLICE_MS)) { await breathe(); slice = performance.now(); } };

    // Asking the GPU anything while compiles are queued waits for the whole queue, so send only a
    // few at a time, and read a program's inputs only when nothing is left in the queue.
    let queue: Program[] = [];
    const settle = async (upTo: number) => {
      const fresh = ((this.renderer.info.programs ?? []) as unknown as Program[]).filter((p) => !this.touched.has(p));
      for (const p of fresh) { this.touched.add(p); queue.push(p); }
      if (queue.length <= upTo) return;
      while (!over() && !queue.every((p) => p.isReady())) await new Promise((r) => setTimeout(r, 8));
      slice = performance.now();
      for (const p of queue) { if (over()) return; p.getUniforms(); p.getAttributes(); await pause(); }
      queue = [];
    };

    for (const target of targets) {
      const key = `${target ? 'post' : 'canvas'}|${always.length}|${next.point}|${next.spot}`;
      for (const o of items) {
        if (over()) return;
        let d = this.done.get(o);
        if (!d || d.material !== o.material) this.done.set(o, (d = { material: o.material, keys: new Set() }));
        if (d.keys.has(key)) continue;
        d.keys.add(key);
        const one = new THREE.Object3D();
        one.traverse = (f) => f(o);
        const was = this.renderer.getRenderTarget();
        this.renderer.setRenderTarget(target);
        try { this.renderer.compile(one, this.camera, stage); } finally { this.renderer.setRenderTarget(was); }
        await settle(rush ? Infinity : BATCH - 1);
        await pause();
      }
    }
    await settle(0);

    // Upload new pictures ahead of time too; large ones stall the first draw.
    const seen = new Set<THREE.Texture>();
    for (const o of items) for (const m of [o.material].flat()) {
      const uniforms = (m as THREE.ShaderMaterial).uniforms ?? {};
      for (const v of [...Object.values(m), ...Object.values(uniforms).map((u) => u?.value)]) {
        if (!(v instanceof THREE.Texture) || (v as THREE.Texture & { isRenderTargetTexture?: boolean }).isRenderTargetTexture || seen.has(v) || !v.image || !v.version) continue;
        seen.add(v);
        if (over()) return;
        this.renderer.initTexture(v);
        await pause();
      }
    }
  }

  private count(lights: THREE.Light[], kind: 'point' | 'spot', onlyLit: boolean) {
    return lights.filter((l) => (kind === 'point' ? (l as THREE.PointLight).isPointLight : (l as THREE.SpotLight).isSpotLight) && (!onlyLit || lit(l))).length;
  }

  private grow(kind: 'point' | 'spot') {
    while (this.spare[kind].length < this.reserve[kind]) {
      const l = kind === 'point' ? new THREE.PointLight('#fff', 0) : new THREE.SpotLight('#fff', 0);
      l.visible = false;
      this.spare[kind].push(l);
      this.spares.add(l);
    }
  }
}
