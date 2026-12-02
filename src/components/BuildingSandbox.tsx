'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion/fonts';

const STEP_MS = 3400;
/** Where the tower sits on the full-spread canvas: offset from its centre, as a fraction of width / height, then zoom. */
const SHIFT: [number, number, number] = [0.07, 0.05, 0.8];
/** Just above the stacking point the steps wrap under the drawing, so the tower sits higher and smaller. */
const SHIFT_NARROW: [number, number, number] = [0.07, -0.1, 0.6];

const STEPS = [
  ['01', 'Research', 'site analysis', 'Market research and feasibility studies: who it serves, whether it should exist, what it will cost.'],
  ['02', 'Planning', 'the brief', 'User stories and product requirements that fix the scope before a line of code.'],
  ['03', 'Design', 'schematic design', 'UI/UX and system design: flows, components, data and architecture, drawn up front.'],
  ['04', 'Development', 'construction', 'Small, typed, reviewable increments, with a performance budget from day one.'],
  ['05', 'Testing', 'inspection', 'Unit, integration and real-device checks, plus accessibility and Core Web Vitals.'],
  ['06', 'Feedback & iteration', 'post-occupancy', "Ship, measure, listen, refine. A good building keeps adapting to how it's used."],
] as const;

const STAGE_NAMES = ['SITE ANALYSIS', 'THE BRIEF', 'SCHEMATIC DESIGN', 'CONSTRUCTION', 'INSPECTION', 'POST-OCCUPANCY'];

/**
 * "How I BUILD": the Three.js wireframe building paired with the six steps.
 * The building draws itself in six stages synced to the active step; the step auto-advances every
 * 3.4 s while on screen; hovering (or focusing) the block pauses it; clicking a step jumps to it.
 * Three.js is loaded on demand so it never weighs on the first paint.
 */
export function BuildingSandbox() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(0);
  const pausedRef = useRef(false);
  const elapsed = useRef(0);

  stepRef.current = step;
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const r = prefersReducedMotion();
    if (r) { setReduce(true); setStep(5); stepRef.current = 5; }

    let stopScene: (() => void) | null = null;
    let cancelled = false;
    let inView = true;
    const io = window.IntersectionObserver ? new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.1 }) : null;
    io?.observe(canvas);

    Promise.all([import('three'), import('@/lib/motion/building')])
      .then(([THREE, { building }]) => {
        if (cancelled) return;
        try {
          stopScene = building(canvas, THREE, { reduce: r, bg: 0xffffff, getStage: () => stepRef.current, isVisible: () => inView, getView: () => (window.innerWidth > 1260 ? SHIFT : window.innerWidth > 1160 ? SHIFT_NARROW : [0, 0, 1]) });
        } catch { /* no WebGL: the steps still work on their own */ }
      })
      .catch(() => { /* chunk failed to load: leave the canvas blank */ });

    // step player: advances every 3.4 s while the drawing is on screen and not hovered
    const tick = r ? null : window.setInterval(() => {
      if (pausedRef.current || !inView) return;
      elapsed.current += 100;
      if (elapsed.current >= STEP_MS) { elapsed.current = 0; setStep((s) => (s + 1) % 6); }
    }, 100);

    return () => { cancelled = true; stopScene?.(); if (tick) clearInterval(tick); io?.disconnect(); };
  }, []);

  const hold = () => { elapsed.current = 0; setPaused(true); };
  const release = () => { elapsed.current = 0; setPaused(false); };
  const pick = (i: number) => { elapsed.current = 0; setStep(i); };

  return (
    <div
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) release(); }}
      className="bld"
    >
      {/* desktop: the canvas escapes this box and fills the whole spread (see .bld in globals.css) */}
      <div className="bld-stage">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Wireframe sketch of a building that draws itself in layers, one for each step: site, plans, massing, construction, inspection and iteration"
          className="bld-canvas"
        />
        <p className="cap" aria-live="polite" style={{ position: 'relative', zIndex: 1, margin: '18px 0 0', fontSize: 10, color: '#5F5F5C', letterSpacing: '.08em' }}>
          {`STAGE 0${step + 1} / 06 · ${STAGE_NAMES[step]}`}
        </p>
      </div>
      <ol aria-label="My steps for building" className="bld-steps">
        {STEPS.map(([n, t, a, d], i) => {
          const active = i === step;
          const running = active && !paused && !reduce;
          return (
            <li key={n} style={{ borderBottom: '1px solid #E2E2DF' }}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => pick(i)}
                className={active ? undefined : 'steprow'}
                style={{ display: 'grid', gridTemplateColumns: '26px minmax(0, 1fr)', gap: 10, width: '100%', minHeight: 44, padding: '10px 0', border: 0, background: 'transparent', textAlign: 'left', font: 'inherit', cursor: 'pointer', color: active ? '#111111' : '#6E6E6A' }}
              >
                <span className="cap" style={{ paddingTop: 2, color: active ? '#111111' : '#6E6E6A' }}>{n}</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                    <b style={{ fontSize: active ? 15 : 13, fontWeight: active ? 800 : 600, letterSpacing: '-.01em' }}>{t}</b>
                    <span className="cap" style={{ fontSize: 9, fontWeight: active ? 600 : 500, color: active ? '#111111' : '#8A8A86', whiteSpace: 'nowrap' }}>≈ {a}</span>
                  </span>
                  <span style={{ fontSize: 12, lineHeight: 1.5, color: active ? '#3A3A38' : '#6E6E6A' }}>{d}</span>
                  {running && <span className="stepbar" aria-hidden="true" />}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
