import { manropeStack } from './fonts';

type Seg = [number, number, number, number, number];
type Mark =
  | { k: 'arc'; x: number; y: number; r: number; a0: number; a1: number }
  | { k: 'dash'; x1: number; y1: number; x2: number; y2: number }
  | { k: 'circle'; x: number; y: number; r: number; s: string }
  | { k: 'text'; x: number; y: number; s: string; size: number; bold?: boolean; left?: boolean; rot?: number }
  | { k: 'north'; x: number; y: number };

/**
 * A dimensioned 11-room ground-floor plan whose line segments lift off left to right and settle
 * into indented "code" lines, then fold back. Pauses off-screen; static plan under reduced motion.
 * Ported from `_morph`; maths and constants unchanged.
 */
export function planToCode(canvas: HTMLCanvasElement, opts: { reduce?: boolean } = {}): () => void {
  const reduce = !!opts.reduce;
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const FONT = `${manropeStack()}, Helvetica, Arial, sans-serif`;
  // ---------- Working drawing, in metres (18.0 × 9.0 ground floor) ----------
  const S: Seg[] = [];   // morphing line segments: [x1,y1,x2,y2,weight]
  const D: Mark[] = [];  // drawing-only marks that fade as the plan lifts
  const seg = (x1: number, y1: number, x2: number, y2: number, w?: number) => S.push([x1, y1, x2, y2, w || .7]);
  // wall with openings along its run; t = thickness
  const wall = (x1: number, y1: number, x2: number, y2: number, t: number, gaps?: [number, number][]) => {
    const h = y1 === y2, a0 = h ? x1 : y1, a1 = h ? x2 : y2, c = h ? y1 : x1, o = t / 2, w = t > .2 ? 1.7 : 1.2;
    const cuts = [a0]; (gaps || []).forEach(([g0, g1]) => cuts.push(g0, g1)); cuts.push(a1);
    for (let i = 0; i < cuts.length; i += 2) {
      const p = cuts[i], q = cuts[i + 1];
      if (h) { seg(p, c - o, q, c - o, w); seg(p, c + o, q, c + o, w); seg(p, c - o, p, c + o, w); seg(q, c - o, q, c + o, w); }
      else { seg(c - o, p, c - o, q, w); seg(c + o, p, c + o, q, w); seg(c - o, p, c + o, p, w); seg(c - o, q, c + o, q, w); }
    }
  };
  // window in an exterior wall: glazing lines across the opening
  const win = (x1: number, y1: number, x2: number, y2: number) => { const h = y1 === y2; if (h) { seg(x1, y1 - .05, x2, y1 - .05, .6); seg(x1, y1 + .05, x2, y1 + .05, .6); } else { seg(x1 - .05, y1, x1 - .05, y2, .6); seg(x1 + .05, y1, x1 + .05, y2, .6); } };
  // door: leaf (morphs) + swing arc (drawing only). hinge (hx,hy), leaf to (lx,ly), arc from angle a0 to a1
  const door = (hx: number, hy: number, lx: number, ly: number, a0: number, a1: number) => { seg(hx, hy, lx, ly, .8); D.push({ k: 'arc', x: hx, y: hy, r: Math.hypot(lx - hx, ly - hy), a0, a1 }); };
  const rect = (x: number, y: number, w: number, h: number, wt: number) => { seg(x, y, x + w, y, wt); seg(x + w, y, x + w, y + h, wt); seg(x + w, y + h, x, y + h, wt); seg(x, y + h, x, y, wt); };
  const T = .3, t = .15, P2 = Math.PI / 2;
  // exterior
  wall(0, 0, 18, 0, T, [[1.2, 4.2], [7.4, 9.4], [11.2, 13.4], [15.2, 17.2]]);
  wall(18, 0, 18, 9, T, [[1.5, 3.9], [6.9, 8.4]]);
  wall(0, 9, 18, 9, T, [[.6, 1.8], [3.4, 5.6], [10.8, 11.8], [14, 17]]);
  wall(0, 0, 0, 9, T, [[1.2, 4.2]]);
  win(1.2, 0, 4.2, 0); win(7.4, 0, 9.4, 0); win(11.2, 0, 13.4, 0); win(15.2, 0, 17.2, 0);
  win(18, 1.5, 18, 3.9); win(18, 6.9, 18, 8.4); win(3.4, 9, 5.6, 9); win(10.8, 9, 11.8, 9); win(14, 9, 17, 9); win(0, 1.2, 0, 4.2);
  // interior
  wall(6.6, 0, 6.6, 5.4, t, [[2.2, 3.6]]);
  wall(10.2, 0, 10.2, 5.4, t); wall(14.4, 0, 14.4, 5.4, t);
  wall(0, 5.4, 2.4, 5.4, t, [[.4, 2]]);
  wall(6.6, 5.4, 18, 5.4, t, [[7.2, 8.1], [10.6, 11.5], [14.8, 15.7]]);
  wall(6.6, 6.6, 18, 6.6, t, [[6.9, 7.7], [8.7, 9.5], [10.5, 11.3], [12.9, 13.8]]);
  wall(2.4, 5.4, 2.4, 9, t); wall(6.6, 5.4, 6.6, 9, t, [[5.5, 6.5]]);
  wall(8.4, 6.6, 8.4, 9, t); wall(10.2, 6.6, 10.2, 9, t); wall(12.6, 6.6, 12.6, 9, t);
  // doors
  door(.6, 9, .6, 7.8, -P2, 0); door(7.2, 5.4, 7.2, 4.5, -P2, 0); door(10.6, 5.4, 10.6, 4.5, -P2, 0); door(14.8, 5.4, 14.8, 4.5, -P2, 0);
  door(6.9, 6.6, 6.9, 7.4, 0, P2); door(8.7, 6.6, 8.7, 7.4, 0, P2); door(10.5, 6.6, 10.5, 7.4, 0, P2); door(12.9, 6.6, 12.9, 7.5, 0, P2);
  // stair: two flights and a landing
  for (let i = 0; i < 13; i++) { const x = 2.75 + i * .28; seg(x, 5.6, x, 7.05, .55); seg(x, 7.35, x, 8.8, .55); }
  seg(2.75, 7.2, 6.4, 7.2, .7); seg(2.75, 6.3, 6.1, 6.3, .5); seg(6.1, 6.3, 5.9, 6.18, .5); seg(6.1, 6.3, 5.9, 6.42, .5);
  // fittings
  seg(6.75, .75, 10.05, .75, .6); seg(9.45, .75, 9.45, 3.4, .6); rect(7.4, 2.3, 1.6, .9, .6);         // kitchen run + island
  rect(11, .6, 1.8, 2.1, .6); rect(11, .6, 1.8, .4, .5); rect(15.2, .6, 1.8, 2.1, .6); rect(15.2, .6, 1.8, .4, .5); // beds
  rect(1.2, 1.4, .9, 2.6, .6); rect(3.2, 2.1, 1.6, 1.1, .6);                                         // sofa, table
  rect(7, 8.1, .45, .7, .55); rect(10.4, 7.2, 1.9, .75, .55); rect(8.6, 8.2, .6, .6, .55);           // WC, bath, washer
  seg(13, 8.6, 17.6, 8.6, .6); rect(16.2, 7.0, 1.3, .8, .55);                                        // study desk
  // dimensions: chains on top and left, overall outside them
  const xs = [0, 2.4, 6.6, 10.2, 14.4, 18], ys = [0, 5.4, 6.6, 9];
  const tick = (x: number, y: number) => seg(x - .14, y + .14, x + .14, y - .14, .9);
  seg(0, -1, 18, -1, .55); xs.forEach((x) => { tick(x, -1); seg(x, -1.2, x, -.4, .4); });
  seg(0, -1.7, 18, -1.7, .55); tick(0, -1.7); tick(18, -1.7);
  seg(-1, 0, -1, 9, .55); ys.forEach((y) => { tick(-1, y); seg(-1.2, y, -.4, y, .4); });
  seg(-1.7, 0, -1.7, 9, .55); tick(-1.7, 0); tick(-1.7, 9);
  for (let i = 0; i < xs.length - 1; i++) D.push({ k: 'text', x: (xs[i] + xs[i + 1]) / 2, y: -1.12, s: String(Math.round((xs[i + 1] - xs[i]) * 1000)), size: .36 });
  D.push({ k: 'text', x: 9, y: -1.82, s: '18000', size: .36 });
  for (let i = 0; i < ys.length - 1; i++) D.push({ k: 'text', x: -1.12, y: (ys[i] + ys[i + 1]) / 2, s: String(Math.round((ys[i + 1] - ys[i]) * 1000)), size: .36, rot: -P2 });
  D.push({ k: 'text', x: -1.82, y: 4.5, s: '9000', size: .36, rot: -P2 });
  // structural grid with bubbles
  [0, 6.6, 10.2, 14.4, 18].forEach((x, i) => { D.push({ k: 'dash', x1: x, y1: -2.15, x2: x, y2: 9.4 }); D.push({ k: 'circle', x, y: -2.45, r: .3, s: String(i + 1) }); });
  [0, 5.4, 9].forEach((y, i) => { D.push({ k: 'dash', x1: -2.15, y1: y, x2: 18.4, y2: y }); D.push({ k: 'circle', x: -2.45, y, r: .3, s: 'ABC'[i] }); });
  // room tags
  ([['LIVING', 3.3, 4.6, '35.6'], ['KITCHEN', 8.1, 4.1, '19.4'], ['BEDROOM 1', 12.3, 3.6, '22.7'], ['BEDROOM 2', 16.2, 3.6, '19.4'],
    ['ENTRY', 1.2, 6.4, '8.6'], ['STAIR', 4.5, 8.55, ''], ['CORRIDOR', 12.3, 6.15, ''], ['WC', 7.5, 7.35, '4.3'], ['LAUNDRY', 9.3, 7.35, '4.3'],
    ['BATH', 11.4, 8.4, '5.8'], ['STUDY', 14.4, 7.35, '13.0']] as [string, number, number, string][]).forEach(([n, x, y, a]) => {
    D.push({ k: 'text', x, y, s: n, size: .34, bold: true });
    if (a) D.push({ k: 'text', x, y: y + .42, s: a + ' m²', size: .28 });
  });
  D.push({ k: 'text', x: 0, y: 10.1, s: 'GROUND FLOOR PLAN', size: .42, bold: true, left: true });
  D.push({ k: 'text', x: 0, y: 10.6, s: 'SCALE 1:100 · ALL DIMENSIONS IN MM', size: .28, left: true });
  D.push({ k: 'north', x: 17.4, y: 10.2 });
  const BX0 = -2.85, BY0 = -2.85, BX1 = 18.6, BY1 = 10.8;
  const N = S.length;
  // ---------- Code: a minimap of indented lines, one token per plan line ----------
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const C: Seg[] = []; let depth = 0, row = 0;
  const rowsWanted = 44, perRow = Math.ceil(N / rowsWanted);
  while (C.length < N) {
    let x = depth * .05; const n = Math.max(1, Math.min(N - C.length, Math.round(perRow * (.5 + rnd()))));
    const lim = Math.min(.98, x + .18 + rnd() * .55); for (let j = 0; j < n && x < lim; j++) { const len = .02 + rnd() * .08; const e = Math.min(lim, x + len); C.push([x, row, e, row, rnd() < .18 ? .45 : 1]); x = e + .012; }
    row++;
    const r = rnd(); depth = Math.max(0, Math.min(5, depth + (r < .35 ? 1 : r < .62 ? -1 : 0)));
  }
  C.length = N;
  const rowsN = row;
  // sweep: plan lines lift left to right, tokens fill top to bottom
  const byX = S.map((s, i) => [i, (s[0] + s[2]) / 2 + (s[1] + s[3]) * .08]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const rank: number[] = new Array(N); byX.forEach((i, r) => { rank[i] = r; });
  const target: number[] = new Array(N); byX.forEach((i, r) => { target[i] = r; });
  const ease = (q: number) => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
  let W = 0, H = 0, dpr = 1;
  const size = () => { const r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2); W = Math.max(1, r.width); H = Math.max(1, r.height); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); };
  size();
  const ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(canvas);
  let inView = true;
  const io = window.IntersectionObserver ? new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.05 }) : null; if (io) io.observe(canvas);
  const HOLD = 3600, MOVE = 2400, CYCLE = 2 * (HOLD + MOVE);
  let raf = 0, last = performance.now(), clock = 0;
  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    const dt = now - last; last = now;
    if (!inView && !reduce) return;
    clock += Math.min(dt, 64);
    const c = reduce ? 0 : clock % CYCLE;
    let m: number, moving = false, dir = 1;
    if (c < HOLD) m = 0; else if (c < HOLD + MOVE) { m = (c - HOLD) / MOVE; moving = true; }
    else if (c < 2 * HOLD + MOVE) m = 1; else { m = 1 - (c - 2 * HOLD - MOVE) / MOVE; moving = true; dir = -1; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    // fit the sheet, keeping true proportions
    const padX = 22, padT = 10, padB = 24;
    const sc = Math.min((W - padX * 2) / (BX1 - BX0), (H - padT - padB) / (BY1 - BY0));
    if (!(sc > 0)) return; // canvas not laid out yet (or collapsed): nothing sensible to draw
    const ox = (W - (BX1 - BX0) * sc) / 2 - BX0 * sc, oy = padT + ((H - padT - padB) - (BY1 - BY0) * sc) / 2 - BY0 * sc;
    const PX = (u: number) => ox + u * sc, PY = (v: number) => oy + v * sc;
    // code area: same footprint as the sheet
    const cx0 = PX(BX0), cw = (BX1 - BX0) * sc, cy0 = PY(BY0), ch = (BY1 - BY0) * sc;
    const CX = (u: number) => cx0 + u * cw, CY = (r: number) => cy0 + (r + .5) / rowsN * ch;
    const fade = Math.max(0, 1 - m * 4);
    // drawing-only marks
    if (fade > 0) {
      ctx.save(); ctx.globalAlpha = fade; ctx.strokeStyle = '#111'; ctx.fillStyle = '#111';
      for (const d of D) {
        if (d.k === 'arc') { ctx.globalAlpha = fade * .55; ctx.lineWidth = .6; ctx.beginPath(); ctx.arc(PX(d.x), PY(d.y), d.r * sc, d.a0, d.a1); ctx.stroke(); }
        else if (d.k === 'dash') { ctx.globalAlpha = fade * .35; ctx.lineWidth = .5; ctx.setLineDash([6, 3, 1.5, 3]); ctx.beginPath(); ctx.moveTo(PX(d.x1), PY(d.y1)); ctx.lineTo(PX(d.x2), PY(d.y2)); ctx.stroke(); ctx.setLineDash([]); }
        else if (d.k === 'circle') { ctx.globalAlpha = fade; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(PX(d.x), PY(d.y), d.r * sc, 0, Math.PI * 2); ctx.stroke(); ctx.font = '600 ' + Math.max(7, .32 * sc) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(d.s, PX(d.x), PY(d.y) + .5); }
        else if (d.k === 'text') {
          ctx.globalAlpha = fade * (d.bold ? 1 : .75);
          ctx.font = (d.bold ? '700 ' : '500 ') + Math.max(6, d.size * sc) + 'px ' + FONT;
          ctx.textAlign = d.left ? 'left' : 'center'; ctx.textBaseline = 'alphabetic';
          if (d.rot) { ctx.save(); ctx.translate(PX(d.x), PY(d.y)); ctx.rotate(d.rot); ctx.fillText(d.s, 0, 0); ctx.restore(); }
          else ctx.fillText(d.s, PX(d.x), PY(d.y));
        } else if (d.k === 'north') {
          const x = PX(d.x), y = PY(d.y), r = .42 * sc; ctx.globalAlpha = fade; ctx.lineWidth = .7;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x, y - r * 1.25); ctx.lineTo(x + r * .35, y + r * .5); ctx.lineTo(x, y + r * .2); ctx.closePath(); ctx.fill();
          ctx.font = '700 ' + Math.max(6, .3 * sc) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('N', x, y - r * 1.45);
        }
      }
      ctx.restore();
    }
    // morphing lines
    const spread = .55, span = 1 - spread;
    ctx.strokeStyle = '#111'; ctx.fillStyle = '#111';
    const dots: [number, number, number][] = [];
    for (let i = 0; i < N; i++) {
      const k = dir > 0 ? rank[i] : N - 1 - rank[i];
      let lt = moving ? (m - (k / (N - 1)) * spread) / span : m; lt = lt < 0 ? 0 : lt > 1 ? 1 : lt;
      const e = ease(lt), s = S[i], q = C[target[i]];
      const ax = PX(s[0]), ay = PY(s[1]), bx = PX(s[2]), by = PY(s[3]);
      const qx = CX(q[0]), qy = CY(q[1]), rx = CX(q[2]);
      const x1 = ax + (qx - ax) * e, y1 = ay + (qy - ay) * e, x2 = bx + (rx - bx) * e, y2 = by + (qy - by) * e;
      ctx.lineWidth = s[4] * (1 - e) + 1.7 * e;
      ctx.globalAlpha = 1 - e + q[4] * e;
      ctx.lineCap = e > .5 ? 'round' : 'butt';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      if (moving && lt > 0 && lt < 1 && (i % 3 === 0)) dots.push([x1, y1, Math.sin(Math.PI * lt)]);
    }
    for (const [x, y, a] of dots) { ctx.globalAlpha = a * .7; ctx.fillRect(x - 1.25, y - 1.25, 2.5, 2.5); }
    ctx.globalAlpha = 1;
    const ca = Math.max(0, m * 4 - 3);
    if (ca > 0 && Math.floor(now / 530) % 2 === 0) { const q = C[C.length - 1]; ctx.globalAlpha = ca; ctx.fillRect(CX(q[2]) + 6, CY(q[1]) - 6, 2, 12); ctx.globalAlpha = 1; }
    ctx.font = '500 9px ' + FONT; ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha = .4 + .6 * (1 - m); ctx.textAlign = 'left'; ctx.fillText('PLAN · ILORIN ’18', padX, H - 6);
    ctx.globalAlpha = .4 + .6 * m; ctx.textAlign = 'right'; ctx.fillText('CODE · FOODCOURT', W - padX, H - 6);
    ctx.globalAlpha = 1;
  };
  raf = requestAnimationFrame(draw);
  return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); };
}
