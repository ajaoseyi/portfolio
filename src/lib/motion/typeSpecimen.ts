import { manropeStack } from './fonts';

/** Two-tone colourways the specimen cycles through: [background, ink, name]. */
export const COLORWAYS: [string, string, string][] = [
  ['#111111', '#F0F0EE', 'INK'],
  ['#0E6B47', '#EFEAD6', 'STUDY GREEN'],
  ['#FFFFFF', '#111111', 'PAPER'],
  ['#FF5A1F', '#111111', 'SIGNAL'],
];

/** Inter Tight's real (hashed) family name, from next/font's CSS variable. */
function displayStack(): string {
  if (typeof document === 'undefined') return 'Inter Tight';
  const v = getComputedStyle(document.documentElement).getPropertyValue('--font-inter-tight').trim();
  return v || 'Inter Tight';
}

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * k)).join(',')})`;
};

// metric lines as a fraction of each panel's grid height (read off the study's poster frame)
const METRICS: [string, number][] = [['ASC', .107], ['CAP', .183], ['X', .346], ['BASE', .813], ['DESC', 1]];
const MIN = .25, MAX = 3.2, LMIN = Math.log(MIN), LMAX = Math.log(MAX);
const SUB = 3; // grid subdivisions per letter column

/**
 * Variable-type study: two words set on perspective-warped type-metric grids (ASC / CAP / X / BASE / DESC).
 * Each letter owns a column whose width breathes between ×0.25 and ×3.20 in a travelling wave; the glyph's
 * weight follows its width (wide = heavy). The two grids keystone in opposition, the rows arch, and the
 * glyphs shear with a slow slant. Colourway comes from `getTone()` and crossfades on change.
 * Resizes with a ResizeObserver, pauses off-screen, scales for devicePixelRatio; one static frame under reduced motion.
 */
export function typeSpecimen(
  canvas: HTMLCanvasElement,
  opts: { reduce?: boolean; words?: [string, string]; getTone?: () => number } = {},
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const reduce = !!opts.reduce;
  const words = opts.words || ['PLAN', 'BUILD'];
  const getTone = opts.getTone || (() => 0);
  const LABEL = `600 10px ${manropeStack()}, Helvetica, Arial, sans-serif`;
  const FACE = `${displayStack()}, 'Helvetica Neue', Arial, sans-serif`;

  // cap height per weight, measured once per weight step (glyph ink varies a little with weight)
  const capCache = new Map<number, number>();
  const capH = (w: number) => {
    let c = capCache.get(w);
    if (c === undefined) {
      ctx.font = `${w} 100px ${FACE}`;
      ctx.textBaseline = 'alphabetic'; // ascent is measured from the current baseline
      c = ctx.measureText('H').actualBoundingBoxAscent || 72;
      capCache.set(w, c);
    }
    return c;
  };

  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (reduce || !running) draw(lastT);
  };

  // colourway crossfade state
  let tone = getTone(), fromTone = tone, toneAt = -1e9;
  const colours = (t: number) => {
    const next = getTone();
    if (next !== tone) { fromTone = tone; tone = next; toneAt = t; }
    const k = reduce ? 1 : Math.min(1, (t - toneAt) / 600);
    const e = k * k * (3 - 2 * k);
    const [b0, f0] = COLORWAYS[fromTone % COLORWAYS.length];
    const [b1, f1] = COLORWAYS[tone % COLORWAYS.length];
    return { bg: mix(b0, b1, e), fg: mix(f0, f1, e) };
  };

  /** One panel: word on a keystoned grid. `flip` mirrors the keystone and the arch. */
  const panel = (word: string, x: number, y: number, w: number, h: number, t: number, flip: boolean, fg: string) => {
    const s = t / 1000;
    const n = word.length;
    // travelling wave across the columns; the bottom panel runs half a cycle behind
    const ph = s * .9 + (flip ? Math.PI : 0);
    const f = Array.from({ length: n }, (_, i) => .5 + .5 * Math.sin(ph - i * 1.05));
    const sc = f.map((v) => Math.exp(LMIN + (LMAX - LMIN) * v));
    const sum = sc.reduce((a, b) => a + b, 0);
    const edges = [0]; sc.forEach((v) => edges.push(edges[edges.length - 1] + v / sum));

    // keystone: half-width at the narrow end breathes; slant drifts slowly
    const k = .42 + .2 * Math.sin(s * .55 + (flip ? 1.4 : 0));
    const slant = 12 * Math.sin(s * .37 + (flip ? 2 : 0));
    const lab = 56, gx = x + lab, gw = w - lab, cx = gx + gw / 2;
    const top = y + 22, gh = h - 48;
    const arch = gh * .07 * (flip ? 1 : -1);
    const warp = (u: number, v: number): [number, number] => {
      const hw = (gw / 2) * (flip ? k + (1 - k) * v : 1 - (1 - k) * v);
      const q = 2 * u - 1;
      // rows arch more toward the narrow (far) end, like a grid bent over a drum
      const bend = arch * (1 - q * q) * (flip ? v : 1 - v * .6);
      const skew = Math.tan((slant * Math.PI) / 180) * (v - .5) * gh * -.25;
      return [cx + q * hw + skew, top + v * gh + bend];
    };

    ctx.strokeStyle = fg; ctx.fillStyle = fg;
    // grid: verticals per sub-column, curved rows
    ctx.globalAlpha = .42; ctx.lineWidth = .8;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < SUB; j++) {
        const u = edges[i] + ((edges[i + 1] - edges[i]) * j) / SUB;
        const [ax, ay] = warp(u, 0), [bx, by] = warp(u, 1);
        ctx.moveTo(ax, ay); ctx.lineTo(bx, by);
      }
    }
    { const [ax, ay] = warp(1, 0), [bx, by] = warp(1, 1); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); }
    for (let r = 0; r <= 10; r++) {
      const v = r / 10;
      for (let m = 0; m <= 24; m++) { const [px, py] = warp(m / 24, v); if (m) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    }
    ctx.stroke();

    // metric lines, straight and bright, with labels in the left margin
    ctx.globalAlpha = 1; ctx.lineWidth = 1.5; ctx.font = LABEL; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    for (const [name, v] of METRICS) {
      const [ax, ay] = warp(0, v), [bx, by] = warp(1, v);
      const yy = (ay + by) / 2;
      ctx.beginPath(); ctx.moveTo(ax, yy); ctx.lineTo(bx, yy); ctx.stroke();
      ctx.fillText(name, x, yy);
    }

    // glyphs: each letter mapped onto its cap-to-base cell with an affine fit to the warped quad
    const vCap = METRICS[1][1], vBase = METRICS[3][1];
    for (let i = 0; i < n; i++) {
      const wt = Math.round(200 + 700 * f[i]);
      const ch = capH(wt);
      ctx.font = `${wt} 100px ${FACE}`;
      const gwid = ctx.measureText(word[i]).width || 60;
      const pad = (edges[i + 1] - edges[i]) * .06;
      const u0 = edges[i] + pad, u1 = edges[i + 1] - pad;
      const [x0, y0] = warp(u0, vCap), [x1, y1] = warp(u1, vCap), [x2, y2] = warp(u0, vBase);
      ctx.save();
      ctx.setTransform(
        (dpr * (x1 - x0)) / gwid, (dpr * (y1 - y0)) / gwid,
        (dpr * (x2 - x0)) / ch, (dpr * (y2 - y0)) / ch,
        dpr * x0, dpr * y0,
      );
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(word[i], 0, ch);
      ctx.restore();
    }

    // column scale readouts with ticks under DESC
    ctx.font = LABEL; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      const um = (edges[i] + edges[i + 1]) / 2;
      const [mx, my] = warp(um, 1);
      ctx.beginPath(); ctx.moveTo(mx, my - 5); ctx.lineTo(mx, my + 3); ctx.stroke();
      // label only columns wide enough on screen to hold their readout
      if (Math.abs(warp(edges[i + 1], 1)[0] - warp(edges[i], 1)[0]) > 30) ctx.fillText(sc[i].toFixed(1), mx, my + 7);
    }
    return { min: Math.min(...sc), max: Math.max(...sc), slant };
  };

  let lastT = 0;
  const draw = (t: number) => {
    lastT = t;
    const { bg, fg } = colours(t);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const pad = Math.max(16, Math.min(28, W * .04));
    const ph = (H - pad * 2 - 24) / 2;
    const a = panel(words[0], pad, pad + 24, W - pad * 2, ph, t, false, fg);
    panel(words[1], pad, pad + 24 + ph, W - pad * 2, ph, t, true, fg);
    // HUD, live values of the top panel
    ctx.globalAlpha = 1; ctx.fillStyle = fg; ctx.font = LABEL; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(`SLANT ${a.slant.toFixed(1)}°   MIN ×${a.min.toFixed(2)}   MAX ×${a.max.toFixed(2)}`, pad, pad);
  };

  let raf = 0, running = false, visible = true, t0 = 0, paused = 0;
  const frame = (now: number) => { draw(now - t0); raf = requestAnimationFrame(frame); };
  const play = () => {
    if (running || reduce) return;
    running = true; t0 = performance.now() - paused; raf = requestAnimationFrame(frame);
  };
  const pause = () => { if (!running) return; running = false; paused = lastT; cancelAnimationFrame(raf); };

  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); else pause(); }, { threshold: 0 });
  io.observe(canvas);
  resize();
  if (reduce) {
    // a calm, readable still: mid-wave, no slant drift beyond the frame
    lastT = 2600; draw(lastT);
    // still honour colourway clicks
    const poll = setInterval(() => { if (getTone() !== tone) draw(lastT); }, 200);
    return () => { clearInterval(poll); ro.disconnect(); io.disconnect(); };
  }
  if (visible) play();
  return () => { pause(); ro.disconnect(); io.disconnect(); };
}
