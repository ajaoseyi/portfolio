import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Manrope } from 'next/font/google';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  // full variable weight axis (100–900): the kinetic type and the 02.1 type study interpolate between weights
  weight: 'variable',
  variable: '--font-inter-tight',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Abdulsamad Ajao · Portfolio 2026',
  description:
    'Architect by training, engineer by trade. Abdulsamad Ajao plans software the way buildings are planned: study the site, draw the plan, then build.',
};

export const viewport: Viewport = { themeColor: '#CFCFCB' };

// Runs before first paint: skip the intro for reduced motion, or if it already played this session.
const introGuard = `try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('no-intro')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuard }} />
      </head>
      <body>
        <div className="desk">{children}</div>
      </body>
    </html>
  );
}
