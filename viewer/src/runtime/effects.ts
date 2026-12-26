// Cutscene particles. Every particle's position is computed in the shader from its birth
// time, so a frame at any time t looks the same however it was reached.
import * as THREE from 'three';
import type { Effect } from '../../../shared/cutscene';
import type { Vec3 } from '../../../shared/types';

interface Kind { rate: number; life: number; size: number; up: number; out: number; fall: number; drag: number; color: string; glow: boolean; area: number; burst?: boolean; flutter?: number }
const KINDS: Record<string, Kind> = {
  dust: { rate: 40, life: 1.1, size: 0.34, up: 0.5, out: 0.7, fall: -0.1, drag: 1.6, color: '#c8b48c', glow: false, area: 0.25 },
  sparks: { rate: 60, life: 0.9, size: 0.06, up: 2.6, out: 2.0, fall: 6, drag: 0.6, color: '#ffc46a', glow: true, area: 0.1 },
  embers: { rate: 30, life: 3, size: 0.06, up: 0.9, out: 0.35, fall: -0.15, drag: 0.4, color: '#ff8a3c', glow: true, area: 0.6, flutter: 0.3 },
  petals: { rate: 22, life: 4, size: 0.1, up: 0.3, out: 0.8, fall: 0.35, drag: 0.8, color: '#ffc0cf', glow: false, area: 2.5, flutter: 0.6 },
  leaves: { rate: 18, life: 4, size: 0.13, up: 0.3, out: 1.1, fall: 0.5, drag: 0.8, color: '#7fa04a', glow: false, area: 2.5, flutter: 0.7 },
  feathers: { rate: 14, life: 4, size: 0.13, up: 0.5, out: 0.7, fall: 0.22, drag: 1.2, color: '#f6f2ff', glow: false, area: 0.8, flutter: 0.8 },
  splash: { rate: 90, life: 0.9, size: 0.08, up: 3, out: 1.4, fall: 8, drag: 0.4, color: '#d6efff', glow: false, area: 0.25 },
  snow: { rate: 60, life: 5, size: 0.06, up: 0, out: 0.3, fall: 0.12, drag: 0.2, color: '#ffffff', glow: false, area: 7, flutter: 0.4 },
  motes: { rate: 30, life: 4, size: 0.05, up: 0.15, out: 0.15, fall: 0, drag: 0.4, color: '#ffe6a8', glow: true, area: 2.2, flutter: 0.35 },
  burst: { rate: 220, life: 1.4, size: 0.09, up: 1.2, out: 4.5, fall: 1.2, drag: 2.2, color: '#ffffff', glow: true, area: 0.15, burst: true },
};

export function makeEffect(e: Effect, seed: number, where: (t: number) => Vec3): { points: THREE.Points; at: (t: number, pixels: number) => void } {
  const k = KINDS[e.type] ?? KINDS.motes, secs = k.burst ? 0.12 : e.end - e.start;
  const n = Math.min(900, Math.max(6, Math.round(k.rate * (k.burst ? 1 : secs) * (e.amount ?? 1))));
  let s = (seed * 7919 + 17) >>> 0;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const pos: number[] = [], vel: number[] = [], info: number[] = [], area = k.area * (e.spread ?? 1);
  for (let i = 0; i < n; i++) {
    const born = e.start + ((i + rnd()) / n) * secs, p = where(born), a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * area, b = rnd() * Math.PI * 2, v = 0.35 + 0.65 * rnd();
    pos.push(p[0] + Math.cos(a) * r, p[1] + (area > 1 ? rnd() * area * 0.8 : rnd() * 0.08), p[2] + Math.sin(a) * r);
    vel.push(Math.cos(b) * k.out * v, k.up * (0.4 + 0.8 * rnd()) + (k.burst ? (rnd() - 0.4) * k.out : 0), Math.sin(b) * k.out * v);
    info.push(born, k.life * (0.6 + 0.6 * rnd()), rnd());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('vel', new THREE.Float32BufferAttribute(vel, 3));
  g.setAttribute('info', new THREE.Float32BufferAttribute(info, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: k.glow ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      t: { value: 0 }, px: { value: 500 }, size: { value: k.size * (e.size ?? 1) }, color: { value: new THREE.Color(e.color ?? k.color) },
      fall: { value: k.fall }, drag: { value: k.drag }, flutter: { value: k.flutter ?? 0 }, soft: { value: e.type === 'dust' ? 1 : 0 },
    },
    vertexShader: `attribute vec3 vel; attribute vec3 info; uniform float t, px, size, fall, drag, flutter, soft; varying float a; varying float r;
      void main() {
        float age = t - info.x, k = age / info.y; r = info.z;
        vec3 p = position + vel * (1.0 - exp(-drag * age)) / drag; p.y -= 0.5 * fall * age * age;
        p += flutter * 0.4 * vec3(sin(age * 2.1 + r * 40.0), 0.4 * sin(age * 3.0 + r * 9.0), cos(age * 1.7 + r * 23.0)) * min(1.0, age);
        a = (age < 0.0 || k > 1.0) ? 0.0 : smoothstep(0.0, 0.12, k) * (1.0 - k * k);
        vec4 v = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v;
        gl_PointSize = a > 0.0 ? min(220.0, px * size * (0.6 + 0.8 * r) * (1.0 + soft * k * 1.6) / max(0.1, -v.z)) : 0.0;
      }`,
    fragmentShader: `uniform vec3 color; uniform float t, soft, flutter; varying float a; varying float r;
      void main() {
        vec2 q = gl_PointCoord - 0.5; float s = sin(t * 3.0 + r * 30.0), c = cos(t * 3.0 + r * 30.0);
        if (flutter > 0.5) { q = mat2(c, s, -s, c) * q; q.x *= 2.2; }
        float d = length(q) * 2.0, o = a * (soft > 0.5 ? 0.16 * smoothstep(1.0, 0.0, d) : smoothstep(1.0, 0.6, d));
        if (o < 0.01) discard; gl_FragColor = vec4(color * (0.8 + 0.4 * r), o);
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(g, m);
  points.frustumCulled = false;
  return { points, at(t, px) { m.uniforms.t.value = t; m.uniforms.px.value = px; points.visible = t >= e.start && t <= e.end + k.life * 1.3; } };
}
