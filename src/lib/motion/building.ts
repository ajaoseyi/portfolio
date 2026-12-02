import type * as THREENS from 'three';

type ThreeLib = typeof THREENS;
type Vec3 = [number, number, number];

/**
 * Wireframe building that draws itself in six layers, one per "How I BUILD" step.
 * The layer for the active step is drawn in dark ink; earlier ones stay in the mist.
 * Ported from `_stageSandbox`; maths and constants unchanged.
 */
export function building(
  canvas: HTMLCanvasElement,
  THREE: ThreeLib,
  opts: { reduce?: boolean; bg?: number; getStage?: () => number; isVisible?: () => boolean; getView?: () => [number, number, number] } = {},
): () => void {
  const reduce = !!opts.reduce, bg = opts.bg != null ? opts.bg : 0xffffff;
  const getStage = opts.getStage || (() => 5);
  const W = canvas.clientWidth || 800, H = canvas.clientHeight || 600;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H, false);
  renderer.setClearColor(bg, 1);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(bg, 30, 74);
  const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 200);
  let seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  const layers: number[][] = [[], [], [], [], [], []]; // flat arrays of xyz pairs per layer
  function L(k: number, a: number[], b: number[]) { layers[k].push(a[0], a[1], a[2], b[0], b[1], b[2]); }
  const BOXES = [[0, 0, 0, 8, 3.2, 8], [1.5, 3.2, -0.5, 11, 3.2, 7], [-5.5, 6.4, 1.5, 8, 3, 5.5], [3.5, 6.4, 0.5, 9, 3.2, 8], [1, 9.6, -1, 7, 4.2, 7], [7.5, 3.2, 4, 6, 2.6, 5], [9, 0.4, -6, 10, 2.2, 6]];
  function corners(b: number[]) { const x0 = b[0] - b[3] / 2, x1 = b[0] + b[3] / 2, z0 = b[2] - b[5] / 2, z1 = b[2] + b[5] / 2; return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; }

  // 0 · site: ground grid, plot boundary, distant city
  for (let g = -44; g <= 44; g += 4) { L(0, [g, 0, -44], [g, 0, 44]); L(0, [-44, 0, g], [44, 0, g]); }
  [[-16, -14], [18, -14], [20, 16], [-14, 18]].forEach((p, i, a) => { const q = a[(i + 1) % 4]; L(0, [p[0], 0.02, p[1]], [q[0], 0.02, q[1]]); });
  for (let i = 0; i < 24; i++) {
    const an = rnd() * Math.PI * 2, r = 24 + rnd() * 14, bw = 2 + rnd() * 4, bh = 2 + rnd() * 8, cx = Math.cos(an) * r, cz = Math.sin(an) * r;
    const c = corners([cx, 0, cz, bw, bh, bw]);
    for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; L(0, [p[0], bh, p[1]], [q[0], bh, q[1]]); L(0, [p[0], 0, p[1]], [p[0], bh, p[1]]); }
  }
  // 1 · plans: every floor plate, drawn as a double slab line
  BOXES.forEach((b) => {
    const c = corners(b);
    for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; L(1, [p[0], b[1], p[1]], [q[0], b[1], q[1]]); L(1, [p[0], b[1] - 0.28, p[1]], [q[0], b[1] - 0.28, q[1]]); }
  });
  // 2 · massing: vertical edges and roofs
  BOXES.forEach((b) => {
    const c = corners(b), y1 = b[1] + b[4];
    for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; L(2, [p[0], b[1], p[1]], [p[0], y1, p[1]]); L(2, [p[0], y1, p[1]], [q[0], y1, q[1]]); }
  });
  // 3 · construction: mullions, columns, stairs, crane
  BOXES.forEach((b) => {
    const c = corners(b), y1 = b[1] + b[4];
    for (let k = 0; k < 4; k++) {
      const p = c[k], q = c[(k + 1) % 4], len = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.round(len / 1.1));
      for (let m = 1; m < n; m++) { const t = m / n, x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t; L(3, [x, b[1], z], [x, y1, z]); }
      L(3, [p[0], b[1] + b[4] * 0.55, p[1]], [q[0], b[1] + b[4] * 0.55, q[1]]);
    }
  });
  [[-3.4, -3.4], [3.4, -3.4], [3.4, 3.4], [-3.4, 3.4]].forEach((p) => { L(3, [p[0], 0, p[1]], [p[0], 9.6, p[1]]); L(3, [p[0] + 0.3, 0, p[1]], [p[0] + 0.3, 9.6, p[1]]); });
  function stair(x: number, y0: number, z: number, run: number, rise: number, steps: number, dx: number) {
    for (let i = 0; i < steps; i++) {
      const a: Vec3 = [x + dx * run * i / steps, y0 + rise * i / steps, z], b: Vec3 = [a[0], a[1] + rise / steps, z], c: Vec3 = [x + dx * run * (i + 1) / steps, b[1], z];
      L(3, a, b); L(3, b, c);
    }
    L(3, [x, y0, z], [x + dx * run, y0 + rise, z]);
  }
  stair(-3.5, 0, 4.5, 5, 3.2, 10, 1); stair(2.5, 3.2, 3.8, 4.5, 3.2, 10, -1); stair(-1, 6.4, -3.5, 4, 3.2, 9, 1);
  const kx = -8, kz = -6;
  for (let y = 0; y < 18; y += 1.2) { L(3, [kx, y, kz], [kx + 0.8, y + 1.2, kz]); L(3, [kx + 0.8, y, kz], [kx, y + 1.2, kz]); }
  L(3, [kx, 0, kz], [kx, 19, kz]); L(3, [kx + 0.8, 0, kz], [kx + 0.8, 19, kz]); L(3, [kx - 4, 19, kz], [kx + 12, 19, kz]); L(3, [kx + 0.4, 21, kz], [kx + 12, 19, kz]);
  // 4 · inspection: dimension and level lines around the tower
  [0, 3.2, 6.4, 9.6, 13.8].forEach((y) => { L(4, [-13, y, -9], [15, y, -9]); L(4, [15, y, -9], [15, y, 9]); });
  L(4, [-13, 0, -9], [-13, 13.8, -9]); L(4, [15, 0, 9], [15, 13.8, 9]);
  for (let i = 0; i < 18; i++) { const axis = i % 3, o = [(rnd() - 0.5) * 26, rnd() * 14, (rnd() - 0.5) * 26], len = 14 + rnd() * 20, a = o.slice(), b = o.slice(); a[axis] -= len / 2; b[axis] += len / 2; L(4, a, b); }
  // 5 · iteration: handled by rising streaks + faster orbit below (layer stays empty)

  const mats: THREENS.LineBasicMaterial[] = [], geos: THREENS.BufferGeometry[] = [], prog = [0, 0, 0, 0, 0, 0];
  layers.forEach((arr) => {
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(arr), 3));
    const mat = new THREE.LineBasicMaterial({ color: 0x141414, transparent: true, opacity: 0.3, fog: true });
    const mesh = new THREE.LineSegments(geo, mat); scene.add(mesh); geo.setDrawRange(0, 0);
    mats.push(mat); geos.push(geo);
  });
  // inspection scan plane: a horizontal rectangle that sweeps up the tower
  const scanGeo = new THREE.BufferGeometry(), scanPos = new Float32Array(24);
  scanGeo.setAttribute('position', new THREE.BufferAttribute(scanPos, 3));
  const scanMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, fog: true });
  scene.add(new THREE.LineSegments(scanGeo, scanMat));
  // iteration: rising streaks
  const RN = 80, rpos = new Float32Array(RN * 6), rain: { x: number; z: number; y: number; l: number; v: number }[] = [];
  for (let i = 0; i < RN; i++) rain.push({ x: (rnd() - 0.5) * 40, z: (rnd() - 0.5) * 40, y: rnd() * 30 - 6, l: 1 + rnd() * 5, v: 1.5 + rnd() * 3 });
  const rgeo = new THREE.BufferGeometry(); rgeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3));
  const rmat = new THREE.LineBasicMaterial({ color: 0x333333, transparent: true, opacity: 0, fog: true });
  scene.add(new THREE.LineSegments(rgeo, rmat));

  let raf = 0, alive = true, last = performance.now(), ang = 0.7;
  function frame(now: number) {
    if (!alive) return;
    // off-screen: keep the loop alive but skip the GPU work
    if (!reduce && opts.isVisible && !opts.isVisible()) { last = now; raf = requestAnimationFrame(frame); return; }
    const dt = reduce ? 1 : Math.min(0.05, (now - last) / 1000); last = now;
    const stage = reduce ? 5 : getStage();
    for (let k = 0; k < 6; k++) {
      const target = k <= stage ? 1 : 0, speed = target > prog[k] ? 0.55 : 1.6; // draw on slowly, erase quickly
      prog[k] += Math.max(-speed * dt, Math.min(speed * dt, target - prog[k]));
      const n = layers[k].length / 3; geos[k].setDrawRange(0, Math.floor(n * prog[k] / 2) * 2);
      const want = k === stage ? 0.95 : (k < stage ? 0.38 : 0.2); // the active step is drawn in dark ink, the rest stay in the mist
      mats[k].opacity += (want - mats[k].opacity) * Math.min(1, dt * 4);
    }
    const tt = now / 1000;
    const sOn = stage === 4 ? 1 : 0; scanMat.opacity += (sOn * 0.9 - scanMat.opacity) * Math.min(1, dt * 4);
    const sy = (tt * 4) % 15, sq = [[-11, -7], [13, -7], [13, 7], [-11, 7]];
    for (let i = 0; i < 4; i++) { const p = sq[i], q = sq[(i + 1) % 4]; scanPos.set([p[0], sy, p[1], q[0], sy, q[1]], i * 6); }
    scanGeo.attributes.position.needsUpdate = true;
    const rOn = stage === 5 ? 1 : 0; rmat.opacity += (rOn * 0.45 - rmat.opacity) * Math.min(1, dt * 3);
    for (let i = 0; i < RN; i++) { const r = rain[i]; if (!reduce) { r.y += r.v * dt; if (r.y > 26) r.y = -6; } rpos.set([r.x, r.y, r.z, r.x, r.y + r.l, r.z], i * 6); }
    rgeo.attributes.position.needsUpdate = true;
    ang += dt * (stage === 5 ? 0.16 : 0.05);
    const R = 44;
    camera.position.set(Math.cos(ang) * R, 18 + Math.sin(tt * 0.15) * 2, Math.sin(ang) * R);
    camera.lookAt(1, 6, 0);
    renderer.render(scene, camera);
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  // slide the picture within the canvas without changing the perspective
  function project(w: number, h: number) {
    const [sx, sy, zoom] = opts.getView ? opts.getView() : [0, 0, 1];
    camera.aspect = w / h; camera.zoom = zoom;
    if (sx || sy) camera.setViewOffset(w, h, -sx * w, -sy * h, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  project(W, H);
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); project(w, h); if (reduce) frame(performance.now()); }
  const ro = window.ResizeObserver ? new ResizeObserver(resize) : null; if (ro) ro.observe(canvas);
  if (reduce) { for (let k = 0; k < 6; k++) prog[k] = 1; }
  raf = requestAnimationFrame(frame);
  return function stop() {
    alive = false; cancelAnimationFrame(raf); if (ro) ro.disconnect();
    geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose());
    scanGeo.dispose(); scanMat.dispose(); rgeo.dispose(); rmat.dispose(); renderer.dispose();
  };
}
