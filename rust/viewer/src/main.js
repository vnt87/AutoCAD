// The viewer of the Rust app: three.js in a webview (ADR-008). Rust talks to it through `window.soma.receive(message)`
// and hears back through `window.ipc.postMessage(json)`. Messages are typed objects: {type: ...}.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const post = (m) => { try { window.ipc?.postMessage(JSON.stringify(m)); } catch { /* no host */ } };

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(window.devicePixelRatio);
document.body.style.margin = '0';
document.body.style.overflow = 'hidden';
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b1b1b);
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(3, 5, 4);
scene.add(sun);

const persp = new THREE.PerspectiveCamera(40, 1, 0.1, 100000);
persp.up.set(0, 0, 1); // CAD: Z is up
persp.position.set(120, -160, 100);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -100000, 100000);
ortho.up.set(0, 0, 1);
let camera = persp;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = false;

const axes = new THREE.AxesHelper(50);
axes.visible = false;
scene.add(axes);

const model = new THREE.Group();
scene.add(model);
const display = { edges: true, wireframe: false, transparent: false, axes: false, projection: 'perspective' };

// Navigation presets (settings.ts): which mouse button does what, with which held key
const MOUSE = { rotate: THREE.MOUSE.ROTATE, pan: THREE.MOUSE.PAN, zoom: THREE.MOUSE.DOLLY };
const BUTTON = { left: 'LEFT', middle: 'MIDDLE', right: 'RIGHT' };
function applyNavigation(bindings, invertZoom) {
  const plain = {};
  for (const b of bindings) if (!b.mod) plain[b.button] = MOUSE[b.action];
  controls.mouseButtons = { LEFT: plain.left ?? -1, MIDDLE: plain.middle ?? -1, RIGHT: plain.right ?? -1 };
  controls.zoomSpeed = invertZoom ? -1 : 1;
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h);
  persp.aspect = w / h;
  persp.updateProjectionMatrix();
  fit.keep();
}
window.addEventListener('resize', resize);

const fit = {
  box: new THREE.Box3(),
  keep() {
    const w = window.innerWidth, h = window.innerHeight;
    const size = this.box.getSize(new THREE.Vector3());
    const r = Math.max(size.x, size.y, size.z, 1) * 0.75;
    ortho.left = -r * (w / h); ortho.right = r * (w / h); ortho.top = r; ortho.bottom = -r;
    ortho.updateProjectionMatrix();
  },
  now() {
    if (this.box.isEmpty()) return;
    const c = this.box.getCenter(new THREE.Vector3());
    const size = this.box.getSize(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z, 1);
    const dir = camera.position.clone().sub(controls.target).normalize();
    if (!Number.isFinite(dir.x)) dir.set(0.5, -0.7, 0.5);
    controls.target.copy(c);
    camera.position.copy(c).addScaledVector(dir, radius * 2.2);
    camera.near = radius / 1000; camera.far = radius * 100;
    camera.updateProjectionMatrix();
    this.keep();
    controls.update();
  },
};

function applyDisplay() {
  axes.visible = display.axes;
  model.traverse((o) => {
    if (o.userData.edges) o.visible = display.edges;
    if (o.isMesh) {
      for (const m of [].concat(o.material)) {
        m.wireframe = display.wireframe;
        m.transparent = display.transparent;
        m.opacity = display.transparent ? 0.45 : 1;
        m.depthWrite = !display.transparent;
      }
    }
  });
  const want = display.projection === 'orthographic' ? ortho : persp;
  if (want !== camera) {
    want.position.copy(camera.position);
    want.quaternion.copy(camera.quaternion);
    camera = want;
    controls.object = camera;
    fit.keep();
    controls.update();
  }
}

// ---- tools: section, explode, part visibility ------------------------------------------------------------------
const tools = { section: { enabled: false, axis: 'z', offset: 0.5, flip: false }, explode: 0 };
const clip = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
const AXIS = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };

function parts() { const out = []; model.traverse((o) => { if (o.isMesh) out.push(o); }); return out; }

function applySection() {
  const t = tools.section;
  renderer.localClippingEnabled = t.enabled;
  const b = fit.box;
  if (t.enabled && !b.isEmpty()) {
    const n = AXIS[t.axis].clone().multiplyScalar(t.flip ? 1 : -1);
    const along = b.min[t.axis] + (b.max[t.axis] - b.min[t.axis]) * t.offset;
    clip.normal.copy(n);
    clip.constant = -n.dot(AXIS[t.axis].clone().multiplyScalar(along));
  }
  for (const m of parts()) for (const mat of [].concat(m.material)) { mat.clippingPlanes = t.enabled ? [clip] : null; mat.clipShadows = true; }
}

// Explode: each part moves away from the center of the whole, by its own center
function applyExplode() {
  const c = fit.box.getCenter(new THREE.Vector3());
  const radius = Math.max(...fit.box.getSize(new THREE.Vector3()).toArray(), 1);
  for (const m of parts()) {
    if (!m.userData.home) m.userData.home = m.position.clone();
    const pc = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).sub(m.position).add(m.userData.home);
    const dir = pc.sub(c);
    if (dir.lengthSq() < 1e-9) dir.set(0, 0, 0); else dir.normalize();
    m.position.copy(m.userData.home).addScaledVector(dir, tools.explode * radius);
  }
}

function clearModel() {
  for (const c of [...model.children]) {
    model.remove(c);
    c.traverse((o) => { o.geometry?.dispose?.(); for (const m of [].concat(o.material ?? [])) m.dispose?.(); });
  }
}

function show(root, label) {
  clearModel();
  const parts = [];
  root.traverse((o) => {
    if (o.isMesh) {
      o.material = new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide });
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), new THREE.LineBasicMaterial({ color: 0x202020 }));
      edges.userData.edges = true;
      o.add(edges);
      parts.push(o.name || `part ${parts.length + 1}`);
    }
  });
  model.add(root);
  fit.box.setFromObject(model);
  tools.explode = 0;
  fit.now();
  applyDisplay();
  applySection();
  const s = fit.box.getSize(new THREE.Vector3());
  post({ type: 'loaded', label, parts, size: [s.x, s.y, s.z] });
}

const loader = new GLTFLoader();
function load(url) {
  loader.load(url, (g) => show(g.scene, url), undefined, (e) => post({ type: 'error', message: String(e?.message ?? e) }));
}

// A small demo so an empty project still shows something working
function demo() {
  const g = new THREE.Group();
  const box = (name, w, d, h, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), new THREE.MeshStandardMaterial());
    m.name = name; m.position.set(x, y, z); g.add(m);
  };
  box('base', 40, 30, 10, 0, 0, 5);
  box('column', 10, 10, 20, 0, 0, 20);
  box('cap', 40, 30, 4, 0, 0, 32);
  show(g, 'demo');
}

// Picking: report the part under the cursor
const ray = new THREE.Raycaster();
renderer.domElement.addEventListener('click', (e) => {
  const r = renderer.domElement.getBoundingClientRect();
  const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(v, camera);
  const hit = ray.intersectObjects(model.children, true).find((h) => h.object.isMesh);
  post({ type: 'pick', name: hit ? hit.object.name || 'part' : null, point: hit ? hit.point.toArray() : null });
});

window.soma = {
  receive(m) {
    switch (m.type) {
      case 'load': load(m.url); break;
      case 'demo': demo(); break;
      case 'fit': fit.now(); break;
      case 'display': Object.assign(display, m.display); applyDisplay(); break;
      case 'navigation': applyNavigation(m.bindings, !!m.invertZoom); break;
      case 'markup': markup.set(!!m.on); break;
      case 'markup_demo': markup.demo(); break;
      case 'stats': post({ type: 'stats', stats: window.soma.stats() }); break;
      case 'section': Object.assign(tools.section, m.section); applySection(); break;
      case 'explode': tools.explode = Math.max(0, Math.min(1, Number(m.amount) || 0)); applyExplode(); break;
      case 'visibility': for (const p of parts()) if (p.name === m.name) { p.visible = !!m.visible; for (const c of p.children) if (c.userData.edges) c.visible = !!m.visible && display.edges; } break;
      case 'view': {
        const d = { front: [0, -1, 0], back: [0, 1, 0], left: [-1, 0, 0], right: [1, 0, 0], top: [0, 0, 1], bottom: [0, 0, -1], iso: [1, -1, 0.8] }[m.name];
        if (d) { camera.position.copy(controls.target).addScaledVector(new THREE.Vector3(...d).normalize(), camera.position.distanceTo(controls.target)); controls.update(); }
        break;
      }
      default: post({ type: 'error', message: `unknown message ${m.type}` });
    }
  },
  // For tests: the rendered state as numbers
  stats() { return { markup: markup.on, markupStrokes: markup.strokes(), png: (markup.on ? 'n/a' : null), section: tools.section, explode: tools.explode, parts: parts().map((p) => [p.name, p.visible, p.position.toArray()]), meshes: model.children.length, camera: camera.position.toArray(), edges: display.edges }; },
};

// Markup (E16): draw on the view, then send it as a PNG that the app files for the agent
const markup = (() => {
  let layer = null, ctx = null, strokes = [], drawing = null;
  const redraw = () => {
    ctx.clearRect(0, 0, layer.width, layer.height);
    ctx.lineWidth = 3 * window.devicePixelRatio; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#ff3b30';
    for (const st of strokes) { ctx.beginPath(); st.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  };
  const point = (e) => { const r = layer.getBoundingClientRect(); return [(e.clientX - r.left) * (layer.width / r.width), (e.clientY - r.top) * (layer.height / r.height)]; };
  const png = () => {
    const out = document.createElement('canvas');
    out.width = renderer.domElement.width; out.height = renderer.domElement.height;
    const c = out.getContext('2d');
    renderer.render(scene, camera); // the drawing buffer is kept (preserveDrawingBuffer)
    c.drawImage(renderer.domElement, 0, 0);
    c.drawImage(layer, 0, 0, out.width, out.height);
    return out.toDataURL('image/png');
  };
  const bar = document.createElement('div');
  const button = (label, fn) => { const b = document.createElement('button'); b.textContent = label; b.style.cssText = 'margin-right:4px;padding:3px 8px;background:#2a2a2a;color:#ddd;border:1px solid #555;border-radius:3px'; b.onclick = fn; bar.appendChild(b); };
  bar.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:20;font:12px system-ui';
  return {
    get on() { return !!layer; },
    set(on) {
      if (on === this.on) return;
      if (!on) { layer.remove(); bar.remove(); layer = ctx = null; strokes = []; return; }
      layer = document.createElement('canvas');
      layer.width = renderer.domElement.width; layer.height = renderer.domElement.height;
      layer.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:10;cursor:crosshair;touch-action:none';
      ctx = layer.getContext('2d');
      layer.onpointerdown = (e) => { layer.setPointerCapture(e.pointerId); drawing = [point(e)]; strokes.push(drawing); };
      layer.onpointermove = (e) => { if (drawing) { drawing.push(point(e)); redraw(); } };
      layer.onpointerup = () => { drawing = null; };
      bar.innerHTML = '';
      button('Undo', () => { strokes.pop(); redraw(); });
      button('Clear', () => { strokes = []; redraw(); });
      button('Send to the agent', () => post({ type: 'markup_png', data: png() }));
      button('Done', () => this.set(false));
      document.body.appendChild(layer); document.body.appendChild(bar);
    },
    strokes: () => strokes.length,
    // For tests: a stroke without a mouse, sent at once
    demo() { this.set(true); strokes.push([[10, 10], [120, 90], [200, 40]]); redraw(); post({ type: 'markup_png', data: png() }); this.set(false); },
  };
})();

// View cube: six faces and the corners as one small overlay; a click turns the model to that side
(function viewCube() {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;right:8px;top:8px;display:grid;grid-template-columns:repeat(3,34px);gap:2px;font:11px system-ui;user-select:none';
  const faces = [['', null], ['Top', 'top'], ['', null], ['Left', 'left'], ['Front', 'front'], ['Right', 'right'], ['Iso', 'iso'], ['Bottom', 'bottom'], ['Back', 'back']];
  for (const [label, name] of faces) {
    const b = document.createElement('div');
    b.textContent = label;
    b.style.cssText = `height:24px;display:flex;align-items:center;justify-content:center;border-radius:3px;${name ? 'background:#2a2a2a;color:#ddd;cursor:pointer;border:1px solid #444' : ''}`;
    if (name) b.onclick = () => window.soma.receive({ type: 'view', name });
    box.appendChild(b);
  }
  document.body.appendChild(box);
})();

resize();
(function frame() { requestAnimationFrame(frame); controls.update(); renderer.render(scene, camera); })();
post({ type: 'ready' });
