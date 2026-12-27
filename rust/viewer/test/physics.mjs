// The viewer and `soma scene check` play a scene by the same rules: src/physics.ts against the class Sim of python/soma/scene.py.
// Usage: node test/physics.mjs <folder of a model with .soma/scenes> [python]   (python: the interpreter with soma)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [dir, python = 'python'] = process.argv.slice(2);
if (!dir) throw new Error('Usage: node test/physics.mjs <model folder> [python]');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'soma-physics-'));
const out = path.join(tmp, 'physics.mjs');
await build({ entryPoints: [path.join(root, 'src', 'physics.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out });
const { Sim, loadEngine } = await import(pathToFileURL(out).href);
const packed = fs.readFileSync(path.join(root, 'dist', 'mujoco.wasm.gz'));
globalThis.fetch = async () => new Response(packed);
const mj = await loadEngine('mujoco.wasm.gz');

const scenes = path.join(dir, '.soma', 'scenes');
const list = JSON.parse(fs.readFileSync(path.join(scenes, 'index.json'), 'utf8')).scenes;
const SETTLE = 0.5, RUN = 1.0;
const code = `
import json, sys
from soma import scene
out = {}
for s in ${JSON.stringify(list.map((s) => s.id))}:
    data = json.load(open(sys.argv[1] + "/" + s + ".json", encoding="utf-8"))
    for a in [None] + [a["name"] for a in data["actions"]]:
        sim = scene.Sim(data); sim.run(${SETTLE})
        if a: sim.do(a)
        sim.run(${RUN})
        out[s + "|" + (a or "")] = [[float(v) for v in sim.d.xpos[b["id"]] * 1000] for b in data["bodies"]]
print(json.dumps(out))`;
const theirs = JSON.parse(execFileSync(python, ['-c', code, scenes], { encoding: 'utf8' }));
let bad = 0;
for (const s of list) {
  const data = JSON.parse(fs.readFileSync(path.join(scenes, `${s.id}.json`), 'utf8'));
  for (const a of [null, ...data.actions.map((x) => x.name)]) {
    const sim = new Sim(mj, data), h = data.timestep, t0 = performance.now();
    for (let i = 0; i < Math.round(SETTLE / h); i++) sim.step();
    if (a) sim.do(data.actions.findIndex((x) => x.name === a));
    for (let i = 0; i < Math.round(RUN / h); i++) sim.step();
    const ms = performance.now() - t0;
    const off = Math.max(...data.bodies.map((b, i) => Math.hypot(...[0, 1, 2].map((k) => sim.d.xpos[b.id * 3 + k] * 1000 - theirs[`${s.id}|${a ?? ''}`][i][k]))));
    const ok = off < 1 && sim.sound;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${s.name}, ${a ?? 'left alone'}: ${off.toFixed(4)} mm apart after ${SETTLE + RUN} s, ${(ms / (SETTLE + RUN) / 10).toFixed(0)} % of real time`);
    sim.free();
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
