// Plays a scene of `soma scene build` (python/soma/scene.py) with MuJoCo. The same rules as the class Sim there: what an action does
// must not depend on whether `soma scene check` or the viewer runs it. SI units; positions given in the scene are in m, model coordinates.
//
// The engine is loaded the first time it is needed: 6 MB of WebAssembly, packed (dist/mujoco.wasm.gz, scripts/pack-mujoco.mjs).
import load, { type MainModule, type MjData, type MjModel } from '@mujoco/mujoco';

export interface SceneBody { id: number; name: string; parts: string[]; mass: number; com: number[]; root: number; fixed: boolean; prop: { shape: 'box' | 'ball' | 'rod'; size: number[] } | null }
export interface SceneJoint { name: string; kind: 'hinge' | 'slide'; id: number; kp: number; kd: number; kv: number; body: number }
export type Effect =
  | { k: 'push'; b: number; f: number[]; at: number[] | null; s: number }
  | { k: 'weight'; b: number; kg: number; at: number[] }
  | { k: 'tilt'; g: number[] }
  | { k: 'place'; b: number }
  | { k: 'to'; j: number; q: number; s: number }
  | { k: 'speed'; j: number; v: number }
  | { k: 'free'; j: number };
export interface SceneData {
  id: string; name: string; xml: string; timestep: number; size: number; floor: number | null; notes: string[];
  bodies: SceneBody[]; joints: SceneJoint[]; actions: { name: string; effects: Effect[] }[]; waiting: number[];
}

let engine: Promise<MainModule> | null = null;

async function fetchWasm(url: string): Promise<ArrayBuffer> {
  const r = await fetch(url);
  if (!r.ok || !r.body) throw new Error(`${r.status} ${r.statusText}: ${url}`);
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export function loadEngine(url: string): Promise<MainModule> {
  engine ??= fetchWasm(url).then((wasmBinary) => load({ wasmBinary }) as Promise<MainModule>).catch((e) => { engine = null; throw e; });
  return engine;
}

const SPIN_UP = 0.3;       // a motor needs a moment to get going
type Vec = [number, number, number];
const cross = (a: number[], b: number[]): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** What pulls at a body: the point it was taken at (in the body) and where the hand is now (in the world). */
export interface Hand { body: number; at: number[]; to: number[] }

export class Sim {
  readonly m: MjModel;
  readonly d: MjData;
  private pushes: { b: number; f: number[]; at: number[] | null; until: number }[] = [];
  private ramps = new Map<number, { t0: number; s: number; a: number; b: number }>();
  private waiting: Set<number>;
  private types: Int32Array;
  readonly weights = new Map<string, { b: number; kg: number; at: number[] }>();
  hand: Hand | null = null;
  /** The force of the hand in N, for the label. */
  handForce = 0;
  private last: number[] | null = null;

  constructor(private mj: MainModule, readonly data: SceneData) {
    const m = mj.MjModel.from_xml_string(data.xml);
    if (!m) throw new Error('The scene could not be read by the physics engine');
    this.m = m;
    this.d = new mj.MjData(m);
    this.types = Int32Array.from(m.geom_contype);
    this.waiting = new Set(data.waiting);
    for (const b of this.waiting) this.solid(b, false);
    mj.mj_forward(this.m, this.d);
  }

  free(): void { this.d.delete(); this.m.delete(); }

  get time(): number { return this.d.time; }
  isWaiting(body: number): boolean { return this.waiting.has(body); }
  get pushing(): { b: number; f: number[]; at: number[] | null }[] { return this.pushes; }

  private solid(body: number, on: boolean): void {
    for (let g = 0; g < this.m.ngeom; g++) if (this.m.geom_bodyid[g] === body) this.m.geom_contype[g] = this.m.geom_conaffinity[g] = on ? this.types[g] : 0;
  }

  private rest(body: number): void {
    const j = this.m.body_jntadr[body], q = this.m.jnt_qposadr[j], v = this.m.jnt_dofadr[j];
    for (let i = 0; i < 7; i++) this.d.qpos[q + i] = this.m.qpos0[q + i];
    for (let i = 0; i < 6; i++) this.d.qvel[v + i] = 0;
  }

  /** An action by its number. */
  do(index: number): void {
    this.data.actions[index]?.effects.forEach((e, k) => {
      switch (e.k) {
        case 'push': this.pushes.push({ b: e.b, f: e.f, at: e.at, until: this.d.time + e.s }); break;
        case 'weight': { const key = `${index}.${k}`; if (!this.weights.delete(key)) this.weights.set(key, e); break; }
        case 'tilt': this.setGravity(e.g); break;
        case 'place': this.waiting.delete(e.b); this.solid(e.b, true); this.rest(e.b); break;
        default: this.motor(e);
      }
    });
  }

  setGravity(g: number[]): void { for (let i = 0; i < 3; i++) this.m.opt.gravity[i] = g[i]; }
  get gravity(): number[] { return Array.from(this.m.opt.gravity as ArrayLike<number>).slice(0, 3); }

  private motor(e: Extract<Effect, { j: number }>): void {
    const j = this.data.joints[e.j], n = this.m.actuator_gainprm.length / this.m.nu, nb = this.m.actuator_biasprm.length / this.m.nu;
    const set = (gain: number, pos: number, vel: number) => {
      this.m.actuator_gainprm[e.j * n] = gain;
      this.m.actuator_biasprm[e.j * nb + 1] = pos;
      this.m.actuator_biasprm[e.j * nb + 2] = vel;
    };
    this.ramps.delete(e.j);
    if (e.k === 'to') {
      set(j.kp, -j.kp, -j.kd);
      this.ramps.set(e.j, { t0: this.d.time, s: e.s, a: this.d.qpos[this.m.jnt_qposadr[j.id]], b: e.q });
    } else if (e.k === 'speed') {
      set(j.kv, 0, -j.kv);
      this.ramps.set(e.j, { t0: this.d.time, s: SPIN_UP, a: this.d.qvel[this.m.jnt_dofadr[j.id]], b: e.v });
    } else { set(0, 0, 0); this.d.ctrl[e.j] = 0; }
  }

  /** Where a point of a body is now. */
  world(body: number, at: number[]): Vec {
    const p = this.d.xpos, r = this.d.xmat, o = body * 3, q = body * 9;
    return [0, 1, 2].map((i) => p[o + i] + r[q + i * 3] * at[0] + r[q + i * 3 + 1] * at[1] + r[q + i * 3 + 2] * at[2]) as Vec;
  }

  /** The other way round: a place in the world as a point of the body. */
  local(body: number, w: number[]): Vec {
    const p = this.d.xpos, r = this.d.xmat, o = body * 3, q = body * 9, d = [w[0] - p[o], w[1] - p[o + 1], w[2] - p[o + 2]];
    return [0, 1, 2].map((i) => r[q + i] * d[0] + r[q + i + 3] * d[1] + r[q + i + 6] * d[2]) as Vec;
  }

  private force(body: number, point: number[], f: number[]): void {
    const c = this.d.xipos, x = this.d.xfrc_applied, o = body * 3, t = cross([point[0] - c[o], point[1] - c[o + 1], point[2] - c[o + 2]], f);
    for (let i = 0; i < 3; i++) { x[body * 6 + i] += f[i]; x[body * 6 + 3 + i] += t[i]; }
  }

  /** The hand is a spring with a damper, as strong as the thing is heavy: a toy car and a shelf follow it alike. */
  private pull(h: Hand): void {
    const b = this.data.bodies[h.body - 1];
    const all = this.data.bodies.filter((x) => x.root === b.root), base = all.find((x) => x.id === b.root);
    const mass = base?.fixed ? all.filter((x) => !x.fixed).reduce((s, x) => s + x.mass, 0) : all.reduce((s, x) => s + x.mass, 0);
    const k = mass * 250, c = 2 * 0.8 * Math.sqrt(k * mass), p = this.world(h.body, h.at), dt = this.m.opt.timestep;
    const v = this.last ? p.map((x, i) => (x - this.last![i]) / dt) : [0, 0, 0];
    this.last = p;
    let f = p.map((x, i) => k * (h.to[i] - x) - c * v[i]);
    const n = Math.hypot(...f), most = mass * 9.81 * 12;
    if (n > most) f = f.map((x) => (x * most) / n);
    this.handForce = Math.min(n, most);
    this.force(h.body, p, f);
  }

  step(): void {
    const { d, m } = this;
    d.xfrc_applied.fill(0);
    this.pushes = this.pushes.filter((p) => d.time < p.until);
    for (const p of this.pushes) { if (p.at) this.force(p.b, this.world(p.b, p.at), p.f); else for (let i = 0; i < 3; i++) d.xfrc_applied[p.b * 6 + i] += p.f[i]; }
    const g = this.gravity;
    for (const w of this.weights.values()) this.force(w.b, this.world(w.b, w.at), g.map((x) => x * w.kg));
    if (this.hand) this.pull(this.hand); else { this.last = null; this.handForce = 0; }
    for (const [i, r] of this.ramps) {
      const x = r.s <= 0 ? 1 : Math.min((d.time - r.t0) / r.s, 1);
      d.ctrl[i] = r.a + (r.b - r.a) * x * x * (3 - 2 * x);
    }
    for (const b of this.waiting) this.rest(b);
    this.mj.mj_step(m, d);
  }

  /** false: the numbers ran away, the scene has to start again. */
  get sound(): boolean {
    for (const v of this.d.qvel) if (!(Math.abs(v) < 1e4)) return false;
    for (const v of this.d.qpos) if (!Number.isFinite(v)) return false;
    return true;
  }
}
