import type { CSSProperties, ReactNode } from 'react';
import { KineticText } from './KineticText';

/** A spread: one or two pages side by side, centred on the desk with a soft drop shadow. */
export function Spread({
  id,
  children,
  style,
  'aria-labelledby': labelledBy,
}: {
  id?: string;
  children: ReactNode;
  style?: CSSProperties;
  'aria-labelledby'?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="spread" style={style}>
      {children}
    </section>
  );
}

/** A page of a spread. `side` adds the gutter shading at the spine; `tone` sets the paper. */
export function Page({
  side,
  tone = 'white',
  className,
  style,
  children,
}: {
  side?: 'l' | 'r';
  tone?: 'white' | 'grey' | 'dark';
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const cls = ['pg', side && `pg-${side}`, tone !== 'white' && tone, className].filter(Boolean).join(' ');
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}

/** The running head at the top of every page: three slots, spaced apart. */
export function RunningHead({
  left,
  center,
  right,
  invert,
}: {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
  invert?: boolean;
}) {
  return (
    <div className={invert ? 'run invert' : 'run'}>
      <span>{left}</span>
      <span>{center}</span>
      <span>{right}</span>
    </div>
  );
}

/** Small section number at the top right, big quoted uppercase title under it. */
export function SectionTitle({
  n,
  as: Tag = 'h2',
  id,
  style,
  numColor,
  children,
}: {
  n: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  style?: CSSProperties;
  numColor?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ position: 'relative', width: '100%', paddingTop: 44 }}>
      <span
        className="sec"
        style={{ position: 'absolute', top: 4, right: 0, fontSize: 22, fontWeight: 400, letterSpacing: '-.02em', color: numColor }}
      >
        {n}
      </span>
      <Tag id={id} className="num" style={{ margin: 0, ...style }}>
        {typeof children === 'string' ? <KineticText text={children} /> : children}
      </Tag>
    </div>
  );
}

/** Page-position dots in the running head: ○●○ with the chapter number in the filled one. */
export function Dots({ n, at = 1 }: { n: number; at?: 0 | 1 | 2 }) {
  return (
    <span className="dots" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <i key={i} className={i === at ? 'on' : undefined}>
          {i === at ? n : null}
        </i>
      ))}
    </span>
  );
}
