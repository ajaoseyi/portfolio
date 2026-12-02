'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { MouseEvent } from 'react';

export type Project = {
  no: string;
  slug: string;
  title: string;
  what: string;
  year: string;
  thumb: { src: string; width: number; height: number; bg: string };
  /** `video` is a short muted loop built by scripts/make-peeks.sh; `src` is the still fallback. */
  peek: { src: string; width: number; height: number; video?: string };
};

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Play the row's peek clip only while the row is hovered / focused. */
function playPeek(e: { currentTarget: HTMLElement }) {
  const v = e.currentTarget.querySelector<HTMLVideoElement>('.peek video');
  if (!v || reducedMotion()) return;
  v.currentTime = 0;
  v.play().catch(() => {});
}
function stopPeek(e: { currentTarget: HTMLElement }) {
  e.currentTarget.querySelector<HTMLVideoElement>('.peek video')?.pause();
}

/** Floating preview follows the cursor inside the hovered row (ported from `_movePeek`). */
function movePeek(e: MouseEvent<HTMLUListElement>) {
  const row = (e.target as Element | null)?.closest?.('.proj') as HTMLElement | null;
  if (!row) return;
  const r = row.getBoundingClientRect();
  row.style.setProperty('--mx', Math.min(Math.max(e.clientX - r.left + 120, 200), r.width - 120) + 'px');
  row.style.setProperty('--my', e.clientY - r.top + 'px');
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="list" onMouseMove={movePeek} style={{ margin: 0, padding: 0, listStyle: 'none', borderTop: '1px solid #111' }}>
      {projects.map((p) => (
        <li key={p.slug} style={{ borderBottom: '1px solid #E2E2DF' }}>
          <Link
            className="proj"
            href={`/work/${p.slug}`}
            onMouseEnter={playPeek}
            onMouseLeave={stopPeek}
            onFocus={playPeek}
            onBlur={stopPeek}
          >
            <span className="fx" aria-hidden="true"><i className="hx" /></span>
            <span className="peek" aria-hidden="true">
              {p.peek.video ? (
                <video
                  src={p.peek.video}
                  poster={p.peek.video.replace(/\.mp4$/, '.jpg')}
                  muted
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                />
              ) : (
                <Image src={p.peek.src} width={p.peek.width} height={p.peek.height} sizes="400px" alt="" loading="lazy" />
              )}
            </span>
            <span className="cap no" style={{ color: '#5F5F5C' }}>{p.no}</span>
            <span className="thumb" aria-hidden="true" style={{ overflow: 'hidden', background: p.thumb.bg }}>
              <Image
                src={p.thumb.src}
                width={p.thumb.width}
                height={p.thumb.height}
                sizes="(max-width: 760px) 92vw, 160px"
                alt=""
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </span>
            <span className="sec ttl" style={{ fontSize: 'clamp(30px, 3vw, 44px)' }}>
              <b>{p.title}</b>
              <i aria-hidden="true">“{p.title}”</i>
            </span>
            <span className="what small">{p.what}</span>
            <span className="cap yr" style={{ color: '#5F5F5C' }}>{p.year}</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
