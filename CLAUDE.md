# Abdulsamad Ajao · Portfolio 2026 — build brief for Claude Code

You are rebuilding a finished design as a production **Next.js (App Router) + React + TypeScript** site, deployed on **Vercel**.
The design is already decided. Your job is a faithful port, not a redesign.

## Source of truth

| Folder | What it is | How to use it |
|---|---|---|
| `reference-site/` | A working static build of every page (plain HTML/CSS/JS). Open `index.html` through a local server (`npx serve reference-site`). | **Copy markup, CSS and the motion code from here.** It is the exact design. |
| `reference-site/assets/` | Every image, the architecture PDF and `three.min.js`. | Move to `public/assets/` (drop `three.min.js`; install `three` from npm instead). |
| `reference-screens/` | Full-page screenshots: desktop (1440 px) of every page, mobile (iPhone 13) of home and Carlot, three intro frames, and a project-row hover. | Visual acceptance check. Compare your build against these. |

If this brief and the reference site disagree, the reference site wins.

## Stack

- Next.js 15, App Router, TypeScript, `src/` directory.
- Styling: **plain global CSS + CSS Modules** (port the reference CSS classes as they are; do not convert to Tailwind — the design leans on exact clamp() values, inline styles and pseudo-elements).
- Fonts: `next/font/google` for **Inter Tight** (200, 300, 400, 500, 800, 900) and **Manrope** (400, 500, 600, 700). Display headings use the stack `'Helvetica Neue', Helvetica, 'Inter Tight', Arial, sans-serif`.
- 3D: `three` from npm (the reference uses r149; any current version works — the code only uses `Scene`, `PerspectiveCamera`, `WebGLRenderer`, `BufferGeometry`, `BufferAttribute`, `LineSegments`, `LineBasicMaterial` and `Fog`).
- No UI library, no animation library. All motion is CSS transitions + canvas `requestAnimationFrame`.

## Routes

| Route | Reference file | Notes |
|---|---|---|
| `/` | `index.html` | The booklet. Intro overlay, sections 00–05, all interactive pieces. |
| `/work/carlot` | `carlot.html` | Case study. |
| `/work/buybox` | `buybox.html` | Case study. |
| `/work/soundturf` | `soundturf.html` | Case study. |
| `/work/highrise` | `highrise.html` | Architecture case study (links to the PDF). |
| `/work/sales-agent` | `sales-agent.html` | Case study; not in the Software list yet but linked from the end of Carlot. Keep it, unlisted. |

Update every internal link (`index.html`, `carlot.html`, `#work`, …) to these routes. Section anchors on `/` stay: `#contents`, `#architecture`, `#pivot`, `#work`, `#experience`, `#contact`.

## Design system (copy these as CSS custom properties)

**Colour**
- Desk (page background): `#CFCFCB`
- Page white: `#FFFFFF` · Page grey: `#F0F0EE`
- Ink: `#111111` · Muted text: `#5F5F5C` · Faint text: `#6E6E6A`, `#8A8A86`
- Hairline: `#E2E2DF` · Cast shadow on white: `#E4E4E1` · on grey: `#DADAD6`
- Dark pages: `#141414`, `#111111`
- Project accents only inside case studies: Carlot yellow, BuyBox `#0070C9`, Soundturf green→orange gradient.

**Type classes** (port verbatim from the `<style>` block in `reference-site/index.html`)
- `.num` — display: weight 800, letter-spacing −0.07em, line-height .78. Section titles are UPPERCASE inside curly quotes: “SOFTWARE”.
- `.sec` — Inter Tight 300, −0.03em, line-height .95. Used for lead lines; key words set in **800 caps** inline.
- `.cap` — Manrope 600, 11 px, +0.02em. Labels, buttons, running heads.
- `.small` — 13 px / 1.65, muted.
- `.run` — the running head at the top of every page: three spans, space-between, Manrope 10 px 600.

**Layout: the booklet**
- Each section is a `.spread`: max-width 1360 px, centred, with a soft drop shadow, made of one or two `.pg` pages (`flex: 1 1 560px`).
- `.pg-l` / `.pg-r` add the gutter shading at the spine; below 1160 px the shading goes and pages stack with a hairline.
- Every page has a running head on top and a small page number at the bottom (`12`, `13 |`).
- Section number sits small at the top right of the heading block (`<span class="sec">03</span>`); the big quoted title sits under it.
- `.cast` = flat offset shadow `14px 14px 0`. `.lnk` = underlined link that gains right padding on hover.

## Components to build

1. **`<Spread>`, `<Page side="l|r" tone="white|grey|dark">`, `<RunningHead>`, `<SectionTitle n="03">“SOFTWARE”</SectionTitle>`** — the booklet primitives. Most pages are just these plus content.
2. **Header + nav** — name lockup “Abdulsamad **AJAO**”, nav `01 Architecture … 05 Say hi` + `CARLOT ↗`. Underline grows from left on hover (`.navl`).
3. **`<IntroEye>`** (client) — full-screen white overlay with a canvas: a field of words warps into an eye, the eye opens, the camera falls through the pupil, then the overlay is removed. “Skip intro →” button. Skipped entirely when `prefers-reduced-motion: reduce`. Port `_intro(canvas, { done })` from the reference.
4. **`<BuildingSandbox>`** (client) — the Three.js wireframe building on the Architecture spread, paired with the six “How I BUILD” steps. The building draws itself in 6 stages synced to the active step; the step auto-advances every 3.4 s while on screen; hovering the block pauses it; clicking a step jumps to it. Active step shows a 2 px bar that fills over 3.4 s (`.stepbar`). Stage label reads `STAGE 03 / 06 · SCHEMATIC DESIGN`. Port `_stageSandbox(canvas, THREE, { reduce, bg, getStage })` + the ticker in `_boot2`.
5. **`<PlanToCode>`** (client) — the canvas on the Transitioning page: a dimensioned 11-room ground-floor plan whose ~250 line segments lift off left-to-right and settle into indented “code” lines, then fold back. Labels `PLAN · ILORIN ’18` / `CODE · FOODCOURT`. Pauses off-screen; static plan under reduced motion. Port `_morph(canvas, { reduce })`.
6. **`<ProjectList>` / `<ProjectRow>`** — the Software list. On hover a white frame with a dot-grid wipes in, the title swaps to a bold quoted uppercase version, the thumbnail lifts with a hard black shadow, other rows dim to 35%, the arrow nudges right, **and a framed preview screenshot pops out and trails the cursor** (`.peek`, positioned by `--mx` / `--my` set on `mousemove`, see `_movePeek`). On touch / narrow screens the row becomes a stacked card and the floating preview is hidden. Thumbnails are full colour.
7. **Experience list, Writing list, Stack** — static.
8. **Contact** — mailto link, “Copy email” button (shows “Copied ✓” for 1.8 s; guard `navigator.clipboard` with a catch), “Book a 30-min call”, “Download CV”.
9. **Case-study pages** — the same spread primitives with images. No interactivity beyond hover states.

### Porting the motion code

In `reference-site/index.html` the logic lives in one class (`class Portfolio extends DCLogic`) followed by a small wiring script. The three canvas routines are already pure functions of the form `(canvas, opts) => cleanup`:

- `_intro(canvas, opts)` → `src/lib/motion/intro.ts`
- `_stageSandbox(canvas, THREE, opts)` → `src/lib/motion/building.ts`
- `_morph(canvas, opts)` → `src/lib/motion/planToCode.ts`
- (`_sandbox` is an older unused version — skip it.)

Move each into its own module with minimal type annotations, keep the maths and constants unchanged, and call it from a `useEffect` in a `'use client'` component:

```tsx
useEffect(() => {
  const stop = morph(ref.current!, { reduce: prefersReducedMotion() });
  return stop;
}, []);
```

Keep what each routine already handles: the building and the plan-to-code morph resize with a ResizeObserver; the morph and the step ticker pause off-screen with an IntersectionObserver; all three scale for devicePixelRatio and return a cleanup function. The intro does not handle window resize mid-play; that is acceptable, since it lasts a few seconds.

## Accessibility and quality bar

- Respect `prefers-reduced-motion` everywhere (no intro, no step auto-advance, static canvases, no hover transforms).
- Every canvas has `role="img"` + a descriptive `aria-label` (copy from the reference). Decorative ones are `aria-hidden`.
- Keyboard: project rows, steps and links show the same states on `:focus-visible` as on hover.
- Touch targets ≥ 44 px. Headings in order (one `h1` per page).
- Images via `next/image` with the reference `alt` text; set `sizes`. Keep the PDF as a static download.
- Lighthouse: aim for 90+ on Performance, 100 on Accessibility and Best Practices. Lazy-load the Three.js block (dynamic import, `ssr: false`).

## Content still to fill (leave clear TODOs, do not invent)

- `Plus 16 more · See them all →` — no target yet.
- The three Writing items need their Medium URLs.
- “Book a 30-min call” and “Download CV” need real links/files.
- Experience: the Soundturf role is tagged `[confirm]`.
- Social handles in the contact list are placeholders.

## Definition of done

1. `npm run build` passes with no type errors; `npm run lint` is clean.
2. Every route matches its screenshot in `reference-screens/` at 1440 px wide, and `/` matches `mobile-index.jpg` on an iPhone-sized viewport.
3. Intro plays once and can be skipped; the building, steps, plan-to-code morph and project-row preview all behave as described above.
4. Reduced-motion mode shows a calm, fully static page.
5. Deployed to Vercel.
