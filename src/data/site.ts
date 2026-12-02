import type { Project } from '@/components/ProjectList';

export const EMAIL = 'ajaoabdulsamad2000@gmail.com';
export const ARCH_PDF = '/assets/Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf';
export const CV = '/Abdulsamad_Ajao_Resume.pdf';

// TODO: booking link (Cal.com / Calendly) — none supplied yet.
export const BOOK_CALL_URL = '#';
// TODO: page listing all 19 products — no target yet.
export const ALL_WORK_URL = '#';

export const PROJECTS: Project[] = [
  {
    no: '03.1', slug: 'carlot', title: 'CARLOT', year: '2026',
    what: 'Car rentals by the hour, with pickup, date and time, plus live car auctions. One app for Nigeria.',
    thumb: { src: '/assets/carlot-brand.jpg', width: 740, height: 600, bg: '#111' },
    peek: { src: '/assets/carlot-app.jpg', width: 760, height: 458, video: '/assets/peek/carlot.mp4' },
  },
  {
    no: '03.2', slug: 'buybox', title: 'BuyBox', year: 'Ongoing',
    what: 'Buy, request, repair and trade in devices, with same-day delivery on eligible products.',
    thumb: { src: '/assets/buybox-thumb.jpg', width: 1200, height: 900, bg: '#0070C9' },
    peek: { src: '/assets/buybox-screens.jpg', width: 1600, height: 900, video: '/assets/peek/buybox.mp4' },
  },
  {
    no: '03.3', slug: 'soundturf', title: 'Soundturf', year: '2024',
    what: 'The crowd votes on the next song in real time, with venue detection by location.',
    thumb: { src: '/assets/st-thumb.jpg', width: 1200, height: 900, bg: '#141414' },
    peek: { src: '/assets/st-dj.jpg', width: 1380, height: 800, video: '/assets/peek/soundturf.mp4' },
  },
];

export const EXPERIENCE: { when: string; role: string; text: string; url?: string }[] = [
  { when: '2026 — Now', role: 'Design & Engineering · Carlot', url: 'https://carlotngn.com',
    text: 'Car and boat rentals by the hour (pick the car, hours, pickup, date and time) plus live car auctions for Lagos. Booking flow, auctions, brand and app design.' },
  { when: '2021 — Now', role: 'Mobile & Dashboard Engineer · Buybox', url: 'https://buybox.ng',
    text: 'React Native app and vendor dashboard for 500+ vendors.' },
  { when: '2022 — 2026', role: 'Senior Frontend Engineer · Foodcourt',
    text: '40% faster app, real-time orders on Socket.IO, 99.8% Paystack success.' },
  { when: '2024 — 2025', role: 'Frontend Engineer · Zerotech Agency',
    text: 'VibesMeet: gated content, paid communities, event ticketing.' },
  { when: '2024', role: 'Frontend Engineer · Soundturf', url: 'https://sound-turf.com',
    text: 'Real-time party app: the crowd votes on songs live over Socket.IO, with venue detection by location.' },
];

const MEDIUM = 'https://medium.com/@samad_dev';
export const WRITING = [
  { title: 'Principles of Benchmark Testing When Building AI Agents', meta: '· Nov 2026 · 2 min',
    url: `${MEDIUM}/principles-of-benchmark-testing-when-building-ai-agents-af5858110a52` },
  { title: 'An Agent That Rewrites Its Own Playbook and the Statistics Problem That Comes With It', meta: '· Aug 2026 · 2 min',
    url: `${MEDIUM}/an-agent-that-rewrites-its-own-playbook-and-the-statistics-problem-that-comes-with-it-ccb7e776a5e1` },
  { title: 'I Replaced Grammarly, Yoast, and a Spare Google Docs Tab With One AI Agent I Built Myself', meta: '· Jun 2026 · 5 min',
    url: `${MEDIUM}/i-replaced-grammarly-yoast-and-a-spare-google-docs-tab-with-one-ai-agent-i-built-myself-3834d6aebf4f` },
];

export const SOCIALS = [
  { label: 'GitHub', handle: '@ajaoseyi', url: 'https://github.com/ajaoseyi' },
  { label: 'LinkedIn', handle: 'abdulsamad-ajao', url: 'https://www.linkedin.com/in/abdulsamad-ajao-9279a11b8' },
  { label: 'X', handle: '@Abdulsamad_O', url: 'https://x.com/Abdulsamad_O' },
  { label: 'Dev.to', handle: '@ajaoseyi', url: 'https://dev.to/ajaoseyi' },
];

export const CHAPTERS = [
  { n: '01', href: '#architecture', title: '“ARCHITECTURE”', text: 'Six years at the drafting table, learning to plan before building.', meta: 'Ilorin · 2018–2023 →' },
  { n: '02', href: '#pivot', title: '“TRANSITIONING”', text: 'A second medium of expression: code. For a period, the two ran side by side.', meta: 'Ikeja · 2019 → →' },
  { n: '03', href: '#work', title: '“SOFTWARE”', text: 'Things I made, newest first.', meta: '19 products →' },
  { n: '04', href: '#experience', title: '“EXPERIENCE”', text: 'Carlot, Buybox, Foodcourt, Zerotech, Soundturf.', meta: '2021 → now →' },
];
