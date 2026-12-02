'use client';

import { useEffect, useRef } from 'react';

/**
 * Variable-weight ripple for display words: each letter swings light → black → back to rest,
 * staggered left to right, so the word breathes like the type study on 02.1.
 * Plays once when it scrolls into view and again on hover; at rest it is identical to static text.
 * Screen readers get the plain string; the split letters are aria-hidden. Off under reduced motion (CSS).
 */
export function KineticText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('kt-on');
      io.disconnect();
    }, { threshold: .6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const replay = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('kt-on');
    void el.offsetWidth; // restart the keyframes
    el.classList.add('kt-on');
  };

  return (
    <span className="kt" onMouseEnter={replay}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {Array.from(text).map((c, i) => (
          <span key={i} style={{ animationDelay: `${i * 55}ms` }}>{c}</span>
        ))}
      </span>
    </span>
  );
}
