# Abdulsamad Ajao · Portfolio 2026

The booklet portfolio: a grey desk with white page spreads, built with Next.js 15 (App Router), React 19 and TypeScript. It is a faithful port of the static design in the portfolio kit; `CLAUDE.md` holds the build brief.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (type-checks and lints)
npm run lint
```

Deploy: push to GitHub and import the repo in Vercel (no config needed), or run `npx vercel`.

## Where things are

| Path | What |
|---|---|
| `src/app/page.tsx` | `/`: the booklet, sections 00–05 |
| `src/app/work/*/page.tsx` | Case studies: carlot, buybox, soundturf, highrise, sales-agent (unlisted, linked from Carlot) |
| `src/components/booklet.tsx` | `Spread`, `Page`, `RunningHead`, `SectionTitle`, `Dots` |
| `src/components/` | Client pieces: `IntroEye`, `BuildingSandbox`, `PlanToCode`, `ProjectList`, `CopyEmail` |
| `src/lib/motion/` | Canvas routines ported from the reference: `intro`, `building` (Three.js, loaded on demand), `planToCode` |
| `src/data/site.ts` | Links, projects, experience, writing, socials, and the open TODOs |
| `src/app/globals.css` | The design system, ported from the reference `<style>` blocks |
| `public/assets/` | Images and the architecture PDF |

## Motion and accessibility

- The intro plays once per browser session. A pre-paint script in `layout.tsx` hides it for `prefers-reduced-motion` and for repeat visits, so it never flashes.
- Under reduced motion: no intro, no step auto-advance, a complete static building, a static plan, and no hover transforms.
- The building and the plan-to-code morph pause while off-screen.

## Still to fill (see `src/data/site.ts`)

- “Book a 30-min call”: no booking link yet.
- “Plus 16 more · See them all →”: no target yet.
