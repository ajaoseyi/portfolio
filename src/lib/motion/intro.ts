import { manropeStack } from './fonts';

/**
 * Intro: a field of words warps into an eye, the eye opens, the camera falls through the pupil,
 * the page goes dark and the canvas fades. Calls `done` when finished. Ported from `_intro`.
 */
export function intro(canvas: HTMLCanvasElement, opts: { done?: () => void }): () => void {
  const done = opts.done;
  const ctx = canvas.getContext('2d');
  if (!ctx) { done?.(); return () => {}; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const FONT = manropeStack();
  let W = 0, H = 0, cols = 0, rows = 0;
  const CW = 7.2, LH = 12;
  const TXT = 'ARCHITECT · ENGINEER · BUILDER · STRUCTURE · ORIENTATION · LIGHT · FORM · PLAN THEN BUILD · CONCRETE OR CODE · ILORIN · IKEJA · LAGOS · ';
  function resize() {
    const r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cols = Math.ceil(W / CW) + 2; rows = Math.ceil(H / LH) + 2;
  }
  resize();
  function ease(x: number) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  const t0 = performance.now();
  let raf = 0, alive = true, ended = false;
  function frame(now: number) {
    if (!alive || !ctx) return;
    const t = (now - t0) / 1000;
    const appear = ease(t / 0.6), open = ease((t - 0.6) / 1.2), swirl = Math.max(0, t - 0.8), zoom = ease((t - 2.4) / 1.5);
    const cx = W / 2, cy = H / 2, ew = Math.min(W * 0.36, 560), eh = ew * 0.42 * open, ir = ew * 0.36, pr = ir * 0.38;
    const S = 1 + zoom * zoom * 40; // fall into the pupil
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    ctx.setTransform(dpr * S, 0, 0, dpr * S, dpr * cx * (1 - S), dpr * cy * (1 - S));
    ctx.font = `600 10px ${FONT}, system-ui, sans-serif`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    const vis = Math.max(1, S), x0 = cx - W / 2 / vis - CW, x1 = cx + W / 2 / vis + CW, y0 = cy - H / 2 / vis - LH, y1 = cy + H / 2 / vis + LH;
    if (open > 0.02) {
      const g = ctx.createRadialGradient(cx, cy, pr * open, cx, cy, ir);
      g.addColorStop(0, 'rgba(17,17,17,0.55)'); g.addColorStop(1, 'rgba(17,17,17,0)');
      ctx.save(); ctx.beginPath();
      for (let s0 = -1; s0 <= 1.0001; s0 += 0.02) { const xx0 = cx + s0 * ew, yy0 = cy - eh * (1 - s0 * s0); if (s0 === -1) ctx.moveTo(xx0, yy0); else ctx.lineTo(xx0, yy0); }
      for (let s0 = 1; s0 >= -1.0001; s0 -= 0.02) ctx.lineTo(cx + s0 * ew, cy + eh * (1 - s0 * s0));
      ctx.clip(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, ir, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0B0B0B'; ctx.beginPath(); ctx.arc(cx, cy, pr * open, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    const buckets: (string | number)[][] = [[], [], [], []]; // light, mid, dark, iris
    for (let r = 0; r < rows; r++) {
      const y = r * LH + LH / 2; if (y < y0 || y > y1) continue;
      const shift = (r * 7) % TXT.length;
      for (let c = 0; c < cols; c++) {
        const x = c * CW; if (x < x0 || x > x1) continue;
        const ch = TXT[(c + shift) % TXT.length]; if (ch === ' ') continue;
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy), u = dx / ew;
        const lid = Math.abs(u) < 1 ? eh * (1 - u * u) : 0, inside = Math.abs(dy) < lid;
        let px = x, py = y, b = 0;
        if (inside) {
          b = 1;
          if (d < ir) { // iris: swirl and pull inward, like light around a black hole
            const k = 1 - d / ir, a = Math.atan2(dy, dx) + swirl * (1.2 + 5 * k * k), rr = d * (1 - 0.35 * k * open);
            px = cx + Math.cos(a) * rr; py = cy + Math.sin(a) * rr; b = 3;
            if (rr < pr * open) continue; // pupil stays empty: the way in
          }
        } else if (Math.abs(dy) < lid + 10 && Math.abs(u) < 1) b = 2; // lash line
        else {
          // gentle pull toward the eye before it opens
          const pull = 0.06 * appear * Math.max(0, 1 - d / (W * 0.8)); px = x - dx * pull; py = y - dy * pull;
        }
        buckets[b].push(ch, px, py);
      }
    }
    const alphas = [0.22 * appear, 0.55, 0.9, 1];
    for (let b = 0; b < 4; b++) {
      const bk = buckets[b]; if (!bk.length) continue;
      ctx.globalAlpha = alphas[b]; ctx.fillStyle = '#111';
      ctx.font = b === 3 ? `800 10px ${FONT}, system-ui, sans-serif` : `600 10px ${FONT}, system-ui, sans-serif`;
      for (let i = 0; i < bk.length; i += 3) ctx.fillText(bk[i] as string, bk[i + 1] as number, bk[i + 2] as number);
    }
    // outline of the lids
    if (open > 0.02) {
      ctx.globalAlpha = 1; ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5 / S;
      ctx.beginPath();
      for (let s = -1; s <= 1.0001; s += 0.02) { const xx = cx + s * ew, yy = cy - eh * (1 - s * s); if (s === -1) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      for (let s = 1; s >= -1.0001; s -= 0.02) { ctx.lineTo(cx + s * ew, cy + eh * (1 - s * s)); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // through the event horizon: the page goes dark, then the overlay lifts to reveal the portfolio
    const dark = ease((t - 3.4) / 0.4);
    if (dark > 0) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = dark; ctx.fillStyle = '#0B0B0B'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    const lift = ease((t - 3.9) / 0.6); canvas.style.opacity = String(1 - lift);
    if (t > 4.5 && !ended) { ended = true; done?.(); return; }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return function stop() { alive = false; cancelAnimationFrame(raf); };
}
