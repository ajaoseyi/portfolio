'use client';

import { useEffect, useRef } from 'react';
import { planToCode } from '@/lib/motion/planToCode';
import { prefersReducedMotion } from '@/lib/motion/fonts';

/** The Transitioning-page canvas: a ground-floor plan whose lines lift into code, then fold back. */
export function PlanToCode() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      try { stop = planToCode(el, { reduce: prefersReducedMotion() }); } catch { stop = null; }
    };
    // wait for Manrope so the dimension labels don't draw in a fallback face
    if (document.fonts?.ready) document.fonts.ready.then(start, start);
    else start();
    return () => { cancelled = true; stop?.(); stop = null; };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="A dimensioned ground floor plan with eleven rooms whose lines lift and slide into indented lines of code, then fold back into the plan"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  );
}
