import type * as THREENS from 'three';
import { manropeStack } from './fonts';

type ThreeLib = typeof THREENS;

export type PlateSpec = {
  /** index of the project this plate belongs to (HUD + navigation) */
  project: number;
  no: string;
  title: string;
  year: string;
  sheet: string;
  src: string;
};

export type PlatesOpts = {
  reduce?: boolean;
  plates: PlateSpec[];
  /** the element the pile gathers on (an empty flex cell on the cover) */
  anchor: HTMLElement;
  /** called when the pointer starts / stops resting on a plate's project */
  onHover?: (project: number | null) => void;
  /** called when a plate is clicked */
  onOpen?: (project: number) => void;
};

export type PlatesHandle = {
  stop: () => void;
  /** highlight a project from outside (HUD hover / keyboard focus) */
  focus: (project: number | null) => void;
};

const FACE_W = 800, FACE_H = 500; // texture px, 16:10
const DEPTH = 0.045; // board thickness, in plate widths
const SHADOW = 0.3; // opacity of the shadows the plates cast on the paper
const INK = '#111111', PAPER = '#FFFFFF', MUTED = '#6E6E6A', HAIR = '#C9C9C5';

// Resting pose of each plate in the pile, in plate widths around the anchor centre.
// x, y, z (height above the paper), rotX, rotY, rotZ. Hand-tuned so the stack reads as a tumble, not a grid.
const POSES: [number, number, number, number, number, number][] = [
  [-0.10, 0.92, 0.10, 0.30, -0.18, 0.16],
  [0.22, 0.58, 0.32, -0.22, 0.26, -0.28],
  [-0.28, 0.28, 0.20, 0.36, 0.20, 0.10],
  [0.12, -0.02, 0.62, -0.18, -0.32, -0.08],
  [-0.20, -0.34, 0.34, 0.26, 0.30, 0.34],
  [0.30, -0.58, 0.48, -0.34, -0.14, -0.20],
  [-0.06, -0.90, 0.24, 0.20, 0.24, 0.06],
  [0.36, 0.98, 0.52, -0.40, 0.10, 0.42],
  [-0.40, -1.10, 0.56, 0.12, -0.36, -0.36],
  [0.18, 1.24, 0.30, 0.28, -0.24, -0.12],
  [-0.36, 0.70, 0.70, -0.30, 0.34, 0.24],
  [0.40, -0.26, 0.86, 0.22, 0.12, 0.30],
];

/**
 * A pile of drawing plates on the cover's blank paper. Each plate is a thin board with a project image
 * and a title block printed on its face; they drop onto the page, cast shadows on it, tumble slowly,
 * lean towards the cursor and scatter as the cover scrolls away. Hovering a plate lifts it, prints it in
 * colour and dims the rest. Returns a cleanup and a `focus` hook so DOM controls can drive the same state.
 */
export function plates(canvas: HTMLCanvasElement, THREE: ThreeLib, opts: PlatesOpts): PlatesHandle {
  const reduce = !!opts.reduce;
  const host = canvas.parentElement as HTMLElement;
  const anchor = opts.anchor;
  const specs = opts.plates.slice(0, POSES.length);

  let W = host.clientWidth || 800, H = host.clientHeight || 600;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(W, H, false);
  renderer.setClearColor(0xffffff, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const FOV = 26;
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 1, 20000);

  // light: hard key from the top left, so shadows fall down-right like the booklet's flat .cast shadows
  scene.add(new THREE.AmbientLight(0xffffff, 1.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 3;
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffffff, 0.5);
  rim.position.set(1, -0.6, 0.4);
  scene.add(rim);

  // the paper: an invisible plane that only shows the shadows falling on it
  const paperMat = new THREE.ShadowMaterial({ color: 0x111111, opacity: SHADOW });
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), paperMat);
  paper.receiveShadow = true;
  scene.add(paper);

  const pile = new THREE.Group();
  scene.add(pile);

  // ---- plates ---------------------------------------------------------------------------------------
  const ph = FACE_H / FACE_W;
  const boxGeo = new THREE.BoxGeometry(1, ph, DEPTH);
  const edgeGeo = new THREE.EdgesGeometry(boxGeo);
  const sideMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f1, roughness: 0.85, metalness: 0 });
  const backMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 });
  const disposables: { dispose: () => void }[] = [boxGeo, edgeGeo, sideMat, backMat, paperMat, paper.geometry];
  const font = manropeStack();

  type Plate = {
    spec: PlateSpec;
    root: THREENS.Group;
    mesh: THREENS.Mesh;
    face: THREENS.MeshStandardMaterial;
    edges: THREENS.LineBasicMaterial;
    sat: { value: number };
    pose: (typeof POSES)[number];
    phase: number;
    spin: number;
    lift: number; // 0..1 eased hover
    dim: number; // 0..1 eased dim
  };
  const list: Plate[] = [];

  function drawFace(ctx: CanvasRenderingContext2D, s: PlateSpec, img: HTMLImageElement | null) {
    const m = 22, blockH = 112;
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, FACE_W, FACE_H);
    // image well
    const iw = FACE_W - m * 2, ih = FACE_H - m * 2 - blockH;
    ctx.fillStyle = '#E6E6E3';
    ctx.fillRect(m, m, iw, ih);
    if (img && img.naturalWidth) {
      const r = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
      const dw = img.naturalWidth * r, dh = img.naturalHeight * r;
      ctx.save();
      ctx.beginPath();
      ctx.rect(m, m, iw, ih);
      ctx.clip();
      ctx.drawImage(img, m + (iw - dw) / 2, m + (ih - dh) * 0.35, dw, dh);
      ctx.restore();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.strokeRect(m, m, iw, ih);
    // title block: a drawing sheet's stamp, in four ruled cells
    const ty = FACE_H - m - blockH + 14, th = blockH - 14;
    ctx.lineWidth = 2;
    ctx.strokeRect(m, ty, iw, th);
    const cells = [0.16, 0.6, 0.78];
    ctx.lineWidth = 1;
    ctx.strokeStyle = HAIR;
    cells.forEach((c) => {
      ctx.beginPath();
      ctx.moveTo(m + iw * c, ty + 10);
      ctx.lineTo(m + iw * c, ty + th - 10);
      ctx.stroke();
    });
    ctx.textBaseline = 'alphabetic';
    const label = (t: string, x: number) => {
      ctx.fillStyle = MUTED;
      ctx.font = `600 15px ${font}`;
      ctx.fillText(t, x, ty + 28);
    };
    label('PROJECT', m + 16);
    label('TITLE', m + iw * 0.16 + 16);
    label('YEAR', m + iw * 0.6 + 16);
    label('SHEET', m + iw * 0.78 + 16);
    ctx.fillStyle = INK;
    ctx.font = `800 40px 'Helvetica Neue', 'Inter Tight', Arial, sans-serif`;
    ctx.fillText(s.no, m + 16, ty + th - 18);
    ctx.font = `800 48px 'Helvetica Neue', 'Inter Tight', Arial, sans-serif`;
    ctx.save();
    ctx.translate(m + iw * 0.16 + 14, ty + th - 16);
    ctx.scale(1, 1);
    ctx.fillText(`“${s.title.toUpperCase()}”`, 0, 0);
    ctx.restore();
    ctx.font = `600 26px ${font}`;
    ctx.fillText(s.year, m + iw * 0.6 + 16, ty + th - 20);
    ctx.fillText(s.sheet, m + iw * 0.78 + 16, ty + th - 20);
  }

  const loaders: HTMLImageElement[] = [];
  specs.forEach((s, i) => {
    const c = document.createElement('canvas');
    c.width = FACE_W;
    c.height = FACE_H;
    const ctx = c.getContext('2d')!;
    drawFace(ctx, s, null);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { drawFace(ctx, s, img); tex.needsUpdate = true; needsRender = true; };
    img.src = s.src;
    loaders.push(img);

    // printed in grey; `sat` fades the face to full colour on hover
    const sat = { value: 0 };
    const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0, transparent: true });
    face.onBeforeCompile = (sh) => {
      sh.uniforms.uSat = sat;
      sh.fragmentShader = 'uniform float uSat;\n' + sh.fragmentShader.replace(
        '#include <map_fragment>',
        '#include <map_fragment>\nfloat _l = dot(diffuseColor.rgb, vec3(.299,.587,.114));\ndiffuseColor.rgb = mix(vec3(_l) * 1.02, diffuseColor.rgb, uSat);',
      );
    };
    const side = sideMat.clone();
    side.transparent = true;
    const back = backMat.clone();
    back.transparent = true;
    const mesh = new THREE.Mesh(boxGeo, [side, side, side, side, face, back]);
    mesh.castShadow = true;
    mesh.userData.index = i;
    const edges = new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.85 });
    const lines = new THREE.LineSegments(edgeGeo, edges);
    const root = new THREE.Group();
    root.add(mesh, lines);
    pile.add(root);
    disposables.push(tex, face, side, back, edges);
    list.push({
      spec: s, root, mesh, face, edges, sat, pose: POSES[i],
      phase: i * 1.7 + 0.4, spin: (i % 2 ? 1 : -1) * (0.6 + (i % 3) * 0.25), lift: 0, dim: 0,
    });
  });

  // ---- layout ---------------------------------------------------------------------------------------
  let unit = 300; // plate width in px
  function layout() {
    W = host.clientWidth || W;
    H = host.clientHeight || H;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // 1 world unit = 1 css px on the paper plane (z = 0)
    const dist = H / 2 / Math.tan((FOV / 2) * Math.PI / 180);
    camera.position.set(0, 0, dist);
    camera.near = dist * 0.1;
    camera.far = dist * 3;
    camera.updateProjectionMatrix();
    paper.scale.set(W * 1.4, H * 1.4, 1);

    const hr = host.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
    // stacked (phone / tablet) layout: the cell spans the page, so gather the pile above the HUD, not under it
    const stacked = ar.width > W * 0.7;
    const hud = anchor.querySelector('.plates-hud');
    const bottom = stacked && hud ? hud.getBoundingClientRect().top - 16 : ar.bottom;
    const cx = ar.left + ar.width / 2 - hr.left, cy = (ar.top + bottom) / 2 - hr.top;
    pile.position.set(cx - W / 2, H / 2 - cy, 0);
    // plates are wider than the empty cell: they tuck under the text column and the portrait
    unit = Math.max(190, Math.min(300, ar.width * 0.8 + 130, W * 0.56));
    if (stacked) unit = Math.min(unit, W * 0.5, (bottom - ar.top) * 0.62);
    else if (ar.height < ar.width * 0.9) unit = Math.min(unit, ar.height * 0.8 + 40);
    pile.scale.setScalar(unit);
    // spread the pile vertically to fill the cell, clear of the running head
    yStretch = Math.max(0.5, Math.min(1.1, (bottom - ar.top - unit * 0.5) / (unit * 2.5)));

    key.position.set(pile.position.x - W * 0.35, pile.position.y + H * 0.45, unit * 6);
    key.target.position.copy(pile.position);
    const sc = key.shadow.camera;
    const span = Math.max(W, H) * 0.75;
    sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span;
    sc.near = 1; sc.far = unit * 14;
    sc.updateProjectionMatrix();
    needsRender = true;
  }
  let yStretch = 1;

  // ---- input --------------------------------------------------------------------------------------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(9, 9);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let hovered: number | null = null; // project
  let external: number | null = null;
  const meshes = list.map((p) => p.mesh);

  function onMove(e: PointerEvent) {
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    mouse.tx = x * 2 - 1;
    mouse.ty = y * 2 - 1;
    const t = e.target as Element | null;
    if (t && t.closest && t.closest('a,button,input,[role=button]')) { ndc.set(9, 9); return; }
    ndc.set(x * 2 - 1, -(y * 2 - 1));
    pick();
  }
  function onLeave() { ndc.set(9, 9); mouse.tx = 0; mouse.ty = 0; pick(); }
  function pick() {
    let hit: number | null = null;
    if (ndc.x < 2) {
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(meshes, false)[0];
      if (h) hit = list[h.object.userData.index as number].spec.project;
    }
    if (hit !== hovered) {
      hovered = hit;
      host.style.cursor = hit != null ? 'pointer' : '';
      opts.onHover?.(hit);
    }
    needsRender = true;
  }
  function onClick(e: MouseEvent) {
    const t = e.target as Element | null;
    if (t && t.closest && t.closest('a,button,input,[role=button]')) return;
    // pick at the click point too, so a tap on a touch screen opens the plate under the finger
    const r = host.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    pick();
    if (hovered != null) opts.onOpen?.(hovered);
  }
  const fine = window.matchMedia ? window.matchMedia('(pointer: fine)').matches : true;
  if (fine) {
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
  }
  host.addEventListener('click', onClick);

  // ---- loop ---------------------------------------------------------------------------------------
  let raf = 0, t0 = 0, last = 0, needsRender = true, inView = true, started = false, firstFrame = false;
  const ro = window.ResizeObserver ? new ResizeObserver(() => layout()) : null;
  ro?.observe(host);
  ro?.observe(anchor);
  const io = window.IntersectionObserver
    ? new IntersectionObserver((es) => { inView = es[0].isIntersecting; if (inView) kick(); }, { threshold: 0 })
    : null;
  io?.observe(host);
  layout();

  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  const settle = (x: number) => { const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }; // back-out

  function frame(now: number) {
    raf = 0;
    if (!inView) return;
    // hold the drop until the intro overlay has gone
    if (!started) {
      if (document.getElementById('intro')) { raf = requestAnimationFrame(frame); return; }
      started = true;
      t0 = now;
      firstFrame = true;
    } else if (firstFrame) {
      // the first render compiles the shaders and can take a while; start the drop clock after it
      firstFrame = false;
      t0 = now - 16;
    }
    const t = (now - t0) / 1000;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;

    // scatter once the pile's own cell starts leaving the top of the screen (on phones it sits far down the cover)
    const ar = anchor.getBoundingClientRect();
    const scroll = Math.max(0, Math.min(1, -ar.top / Math.max(1, ar.height * 0.9)));
    // reduced motion keeps the pile put; otherwise it scatters up and away as the cover scrolls off
    const sp = reduce ? 0 : ease(scroll);
    const vis = 1 - Math.min(1, Math.max(0, (sp - 0.12) / 0.5));

    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
    const active = hovered != null ? hovered : external;
    let moving = false;

    list.forEach((p, i) => {
      const [x, y, z, rx, ry, rz] = p.pose;
      const on = active === p.spec.project;
      const tl = on ? 1 : 0, td = active != null && !on ? 1 : 0;
      const k = reduce ? 1 : Math.min(1, dt * 7);
      p.lift += (tl - p.lift) * k;
      p.dim += (td - p.dim) * k;
      p.sat.value = p.lift;
      if (Math.abs(p.lift - tl) > 0.002 || Math.abs(p.dim - td) > 0.002) moving = true;

      // entry: each plate drops onto the paper from above the page, a beat after the last
      const d = reduce ? 1 : Math.max(0, Math.min(1, (t - 0.15 - i * 0.075) / 1.15));
      if (d < 1) moving = true;
      const fall = 1 - settle(d);
      const sway = reduce ? 0 : 1;
      const w = t * 0.45 + p.phase;
      const lift = reduce ? 0 : p.lift;

      const px = x + Math.sin(w * 0.7) * 0.012 * sway + sp * x * 1.6 + sp * (i % 2 ? 0.5 : -0.5);
      const py = y * yStretch + Math.cos(w * 0.8) * 0.016 * sway + fall * 2.6 + sp * (1.2 + (i % 4) * 0.45);
      const pz = z + fall * 1.4 + lift * 0.55 + sp * (0.6 + (i % 3) * 0.4);
      p.root.position.set(px, py, pz);
      // hovering straightens the plate towards the viewer
      const st = 1 - lift * 0.7;
      p.root.rotation.set(
        (rx + Math.sin(w) * 0.05 * sway) * st + fall * 1.2 * p.spin + sp * 0.9 * p.spin + mouse.y * 0.18 * sway,
        (ry + Math.cos(w * 0.9) * 0.06 * sway) * st + mouse.x * 0.22 * sway + sp * 0.6 * p.spin,
        rz * st + fall * 0.8 * p.spin + sp * 0.5 * p.spin,
      );
      p.root.scale.setScalar(1 + lift * 0.06);
      const o = (1 - p.dim * 0.65) * vis;
      (p.mesh.material as THREENS.Material[]).forEach((m) => { m.opacity = o; });
      p.edges.opacity = 0.85 * o;
      p.root.renderOrder = on ? 2 : 0;
      p.root.visible = vis > 0.01;
    });
    pile.rotation.z = reduce ? 0 : Math.sin(t * 0.12) * 0.03;
    paperMat.opacity = SHADOW * vis * vis;
    renderer.render(scene, camera);
    needsRender = false;

    // reduced motion: draw only when something changed
    if (!reduce || moving || needsRender) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  // reduced motion still needs a redraw after layout / texture loads / hover
  const poll = reduce ? window.setInterval(() => { if (needsRender) kick(); }, 120) : 0;
  kick();

  return {
    focus(project) { external = project; needsRender = true; kick(); },
    stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (poll) clearInterval(poll);
      ro?.disconnect();
      io?.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
      host.style.cursor = '';
      loaders.forEach((im) => { im.onload = null; });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
