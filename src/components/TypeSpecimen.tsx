'use client';

import { useEffect, useRef, useState } from 'react';
import { COLORWAYS, typeSpecimen } from '@/lib/motion/typeSpecimen';
import { prefersReducedMotion } from '@/lib/motion/fonts';

const CYCLE = 9000; // ms per colourway while auto-playing

/** The 02.1 page canvas: “PLAN” over “BUILD” on warped type-metric grids, cycling width, weight and colourway. */
export function TypeSpecimen() {
  const ref = useRef<HTMLCanvasElement>(null);
  const tone = useRef(0);
  const [shown, setShown] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    let stop: (() => void) | null = null;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      try { stop = typeSpecimen(el, { reduce, getTone: () => tone.current }); } catch { stop = null; }
    };
    // the glyphs are drawn in Inter Tight; wait for it so the first frames aren't in a fallback face
    if (document.fonts?.ready) document.fonts.ready.then(start, start);
    else start();
    return () => { cancelled = true; stop?.(); stop = null; };
  }, []);

  useEffect(() => {
    if (!auto || prefersReducedMotion()) return; // reduced motion: colourway only changes on click
    const id = setInterval(() => {
      tone.current = (tone.current + 1) % COLORWAYS.length;
      setShown(tone.current);
    }, CYCLE);
    return () => clearInterval(id);
  }, [auto]);

  const next = () => {
    setAuto(false); // a picked colourway stays put
    tone.current = (tone.current + 1) % COLORWAYS.length;
    setShown(tone.current);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', height: '100%' }}>
      <div className="cast" style={{ position: 'relative', flex: 1, minHeight: 'clamp(440px, 46vw, 660px)' }}>
        <canvas
          ref={ref}
          role="img"
          aria-label="Type study: the words PLAN and BUILD set on two perspective-warped type-metric grids marked ascender, cap height, x-height, baseline and descender. Each letter's column stretches between a quarter and three times its width as its weight swells from light to black, in a wave across the word."
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span className="cap" style={{ color: '#5F5F5C' }} aria-live="polite">
          Colourway {String(shown + 1).padStart(2, '0')} / {String(COLORWAYS.length).padStart(2, '0')} · {COLORWAYS[shown][2]}
        </span>
        <button type="button" className="cap navl" onClick={next} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', fontSize: 11 }}>
          Next colourway ↻
        </button>
      </div>
    </div>
  );
}
