// Packs the physics engine for the apps: node_modules/@mujoco/mujoco/mujoco.wasm (6 MB) as dist/mujoco.wasm.gz (2 MB), which the
// desktop app and the phone carry and src/physics.ts unpacks. Run after a new version of the package: npm run wasm
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const wasm = fs.readFileSync(path.join(root, 'node_modules', '@mujoco', 'mujoco', 'mujoco.wasm'));
const out = path.join(root, 'dist', 'mujoco.wasm.gz');
fs.writeFileSync(out, gzipSync(wasm, { level: 9 }));
console.log(`${wasm.length} -> ${fs.statSync(out).size} bytes: ${path.relative(root, out)}`);
