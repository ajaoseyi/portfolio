'use client';

import { useEffect, useRef, useState } from 'react';
import { intro } from '@/lib/motion/intro';

const SEEN_KEY = 'intro-seen';

/**
 * Full-screen white overlay: a field of words warps into an eye, the eye opens, the camera falls
 * through the pupil, then the overlay is removed. Plays once per session; never under reduced motion
 * (the pre-paint guard in the root layout hides it before React even hydrates).
 */
export function IntroEye() {
  const [on, setOn] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const end = () => {
      stopRef.current?.();
      stopRef.current = null;
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked: intro just plays again next time */ }
      setOn(false);
    };
    if (document.documentElement.classList.contains('no-intro') || !canvasRef.current) { setOn(false); return; }
    try {
      stopRef.current = intro(canvasRef.current, { done: end });
    } catch {
      end();
    }
    return () => { stopRef.current?.(); stopRef.current = null; };
  }, []);

  const skip = () => {
    stopRef.current?.();
    stopRef.current = null;
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* ignore */ }
    setOn(false);
  };

  if (!on) return null;

  return (
    <div id="intro" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '100vh', maxHeight: 1100, zIndex: 50, background: '#FFFFFF' }}>
      <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', transition: 'opacity .2s linear' }} />
      <p className="cap" style={{ position: 'absolute', left: 28, bottom: 24, margin: 0, color: '#5F5F5C' }}>Abdulsamad Ajao · Portfolio 2026</p>
      <button
        type="button"
        className="cap"
        onClick={skip}
        style={{ position: 'absolute', right: 24, bottom: 16, minHeight: 44, padding: '0 16px', border: '1px solid #111', background: '#FFFFFF', color: '#111', cursor: 'pointer', fontSize: 11 }}
      >
        Skip intro →
      </button>
    </div>
  );
}
