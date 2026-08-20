import { useState } from 'react';
import { portfolio } from '~/data/portfolio';
import { Reveal } from '~/components/Reveal';

const SOCIAL_LINKS = [
  { label: 'GitHub', handle: '@ajaoseyi', href: portfolio.socials.github },
  { label: 'LinkedIn', handle: '/in/abdulsamad-ajao', href: portfolio.socials.linkedin },
  { label: 'X / Twitter', handle: '@Abdulsamad_O', href: portfolio.socials.twitter },
  { label: 'Dev.to', handle: '@ajaoseyi', href: portfolio.socials.devto },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(portfolio.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      style={{
        background: 'var(--invert-bg)',
        color: 'var(--invert-ink)',
        padding: '80px 0 0',
      }}
    >
      <div className="container">

        {/* Section header */}
        <div className="grid-12" style={{ alignItems: 'baseline' }}>
          <Reveal
            style={{
              gridColumn: 'span 6',
              borderTop: '1px solid rgba(250,250,248,0.15)',
              paddingTop: 14,
            }}
          >
            <span className="kicker" style={{ color: 'var(--dark-dim)' }}>
              № 06 — Contact
            </span>
          </Reveal>
          <Reveal
            delay={1}
            style={{
              gridColumn: 'span 6',
              borderTop: '1px solid rgba(250,250,248,0.15)',
              paddingTop: 14,
              textAlign: 'right',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              className="pulse-dot"
              style={{
                display: 'inline-block',
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#0eea6c',
              }}
            />
            <span className="kicker" style={{ color: 'var(--dark-dim)' }}>
              {portfolio.available}
            </span>
          </Reveal>
        </div>

        {/* Big headline */}
        <h2
          className="serif-h"
          style={{
            fontSize: 'clamp(66px, 13vw, 222px)',
            lineHeight: 0.92,
            marginTop: 40,
          }}
        >
          <Reveal as="span" style={{ display: 'block' }}>
            Let's
          </Reveal>
          <Reveal as="span" delay={1} style={{ display: 'block' }}>
            <em style={{ color: 'var(--dark-dim)' }}>build</em>
          </Reveal>
        </h2>

        {/* Contact cards */}
        <div
          className="contact-cards"
          style={{
            display: 'grid',
            gridTemplateColumns: '5fr 3fr',
            gap: 24,
            marginTop: 64,
          }}
        >
          {/* Email */}
          <Reveal style={{ borderTop: '1px solid rgba(250,250,248,0.15)', paddingTop: 18 }}>
            <div className="kicker" style={{ color: 'var(--dark-dim)' }}>Email — fastest</div>
            <div
              className="serif-h"
              style={{
                fontSize: 'clamp(20px, 2.5vw, 38px)',
                marginTop: 8,
                color: '#fafaf8',
                wordBreak: 'break-all',
              }}
            >
              {portfolio.email}
            </div>
            <button
              onClick={handleCopy}
              style={{
                marginTop: 20,
                padding: '14px 22px',
                border: '1px solid #fafaf8',
                color: '#fafaf8',
                fontSize: 13,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                transition: 'background 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#fafaf8';
                e.currentTarget.style.color = '#0a0a0a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#fafaf8';
              }}
            >
              {copied ? 'Copied ✓' : 'Copy address'}
            </button>
          </Reveal>

          {/* Socials */}
          <Reveal
            delay={1}
            style={{ borderTop: '1px solid rgba(250,250,248,0.15)', paddingTop: 18 }}
          >
            <div className="kicker" style={{ color: 'var(--dark-dim)', marginBottom: 12 }}>
              Elsewhere
            </div>
            <ul style={{ listStyle: 'none' }}>
              {SOCIAL_LINKS.map(({ label, handle, href }) => (
                <li key={label} style={{ borderBottom: '1px dashed #2a2a2a' }}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      fontSize: 15,
                      color: 'var(--dark-text)',
                      textDecoration: 'none',
                    }}
                  >
                    <span>{label}</span>
                    <span style={{ color: '#fafaf8' }}>{handle} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={portfolio.resume}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: 16,
                fontSize: 13,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--dark-dim)',
                textDecoration: 'none',
              }}
            >
              Download CV ↓
            </a>
          </Reveal>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            padding: '40px 0 32px',
            marginTop: 56,
            borderTop: '1px solid #2a2a2a',
          }}
          className="kicker"
        >
          <span style={{ color: 'var(--dark-dim)' }}>
            © Abdulsamad Ajao MMXXVI · All rights reserved
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ color: 'var(--dark-dim)', fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase' }}
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </section>
  );
}
