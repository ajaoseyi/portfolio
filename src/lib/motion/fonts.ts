/** next/font hashes family names, so canvas code reads the real stack from the CSS variable. */
export function manropeStack(): string {
  if (typeof document === 'undefined') return 'Manrope';
  const v = getComputedStyle(document.documentElement).getPropertyValue('--font-manrope').trim();
  return v || 'Manrope';
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
