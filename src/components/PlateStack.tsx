'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { prefersReducedMotion } from '@/lib/motion/fonts';
import type { PlateSpec, PlatesHandle } from '@/lib/motion/plates';

type Entry = { no: string; title: string; year: string; href: string; images: string[] };

const ENTRIES: Entry[] = [
  { no: '03.1', title: 'Carlot', year: '2026', href: '/work/carlot', images: ['/assets/carlot-brand.jpg', '/assets/carlot-app.jpg', '/assets/carlot-site.jpg'] },
  { no: '03.2', title: 'BuyBox', year: 'Ongoing', href: '/work/buybox', images: ['/assets/buybox-thumb.jpg', '/assets/buybox-screens.jpg', '/assets/buybox-colour.jpg'] },
  { no: '03.3', title: 'Soundturf', year: '2024', href: '/work/soundturf', images: ['/assets/st-thumb.jpg', '/assets/st-dj.jpg', '/assets/st-poster-full.jpg'] },
  { no: '01.1', title: 'Highrise', year: '2023', href: '/work/highrise', images: ['/assets/portfolio-cover.jpg'] },
];

// interleave the projects so neighbouring plates in the pile belong to different projects
function buildPlates(): PlateSpec[] {
  const out: PlateSpec[] = [];
  const most = Math.max(...ENTRIES.map((e) => e.images.length));
  for (let k = 0; k < most; k++) {
    ENTRIES.forEach((e, project) => {
      const src = e.images[k];
      if (src) out.push({ project, no: e.no, title: e.title, year: e.year, sheet: `${k + 1} / ${e.images.length}`, src });
    });
  }
  return out;
}

/**
 * The cover's blank paper, brought to life: a pile of drawing plates (one per project sheet) dropped onto
 * the page in Three.js. The canvas lies on the paper, under the text; this cell is where the pile gathers,
 * and its HUD is the keyboard / screen-reader way in to the same four projects.
 */
export function PlateStack() {
  const cellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handle = useRef<PlatesHandle | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;

  useEffect(() => {
    setHost((cellRef.current?.closest('.pg') as HTMLElement | null) ?? null);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current, anchor = cellRef.current;
    if (!host || !canvas || !anchor) return;
    let cancelled = false;
    import('three')
      .then((THREE) => import('@/lib/motion/plates').then(({ plates }) => ({ THREE, plates })))
      .then(({ THREE, plates }) => {
        if (cancelled) return;
        try {
          handle.current = plates(canvas, THREE, {
            reduce: prefersReducedMotion(),
            plates: buildPlates(),
            anchor,
            onHover: setActive,
            onOpen: (i) => routerRef.current.push(ENTRIES[i].href),
          });
        } catch (err) {
          // no WebGL: the HUD links still work
          if (process.env.NODE_ENV !== 'production') console.error(err);
        }
      })
      .catch((err) => {
        // chunk failed to load: the paper just stays blank
        if (process.env.NODE_ENV !== 'production') console.error(err);
      });
    return () => { cancelled = true; handle.current?.stop(); handle.current = null; };
  }, [host]);

  const focus = (i: number | null) => { setActive(i); handle.current?.focus(i); };

  return (
    <div ref={cellRef} className="plates-cell">
      {host && createPortal(
        <canvas
          ref={canvasRef}
          className="plates-canvas"
          role="img"
          aria-label="A pile of drawing plates, one per project sheet: Carlot, BuyBox, Soundturf and the Biophilic Highrise, each printed with an image and a title block, tumbling slowly on the page."
        />,
        host,
      )}
      <nav aria-label="Project plates" className="plates-hud cap">
        <p className="plates-read" aria-live="off">
          {active == null ? <>Plates · 0{ENTRIES.length}</> : <>Plate {ENTRIES[active].no} · Open ↗</>}
        </p>
        <ul>
          {ENTRIES.map((e, i) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className={active === i ? 'on' : undefined}
                onMouseEnter={() => focus(i)}
                onMouseLeave={() => focus(null)}
                onFocus={() => focus(i)}
                onBlur={() => focus(null)}
              >
                <span>{e.no}</span><b>{e.title.toUpperCase()}</b><span>{e.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
