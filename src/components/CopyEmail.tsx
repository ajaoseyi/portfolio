'use client';

import { useEffect, useRef, useState } from 'react';

/** "Copy email" → "Copied ✓" for 1.8 s. Clipboard failures are swallowed (the mailto link is right above). */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    try { navigator.clipboard.writeText(email).catch(() => {}); } catch { /* no clipboard API */ }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      className="cap"
      onClick={copy}
      aria-live="polite"
      style={{ minHeight: 48, padding: '0 22px', border: '1px solid #111', background: '#FFFFFF', color: '#111', cursor: 'pointer', fontSize: 12 }}
    >
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}
