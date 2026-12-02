import Image from 'next/image';
import Link from 'next/link';
import { Dots, Page, RunningHead, SectionTitle, Spread } from '@/components/booklet';
import { IntroEye } from '@/components/IntroEye';
import { BuildingSandbox } from '@/components/BuildingSandbox';
import { PlanToCode } from '@/components/PlanToCode';
import { TypeSpecimen } from '@/components/TypeSpecimen';
import { KineticText } from '@/components/KineticText';
import { PlateStack } from '@/components/PlateStack';
import { ProjectList } from '@/components/ProjectList';
import { CopyEmail } from '@/components/CopyEmail';
import {
  ALL_WORK_URL, ARCH_PDF, BOOK_CALL_URL, CHAPTERS, CV, EMAIL, EXPERIENCE, PROJECTS, SOCIALS, WRITING,
} from '@/data/site';

const TITLE = { fontSize: 'clamp(26px, 3.6vw, 58px)', lineHeight: '.86', letterSpacing: '-.05em', whiteSpace: 'nowrap' } as const;
const LEAD = { margin: 0, fontSize: 'clamp(20px, 1.9vw, 26px)', lineHeight: 1.3, fontWeight: 400 } as const;
const FOLIO = { margin: 0, color: '#5F5F5C' } as const;
const FOLIO_R = { margin: 0, textAlign: 'right', color: '#5F5F5C' } as const;
const MUTED = { color: '#5F5F5C' } as const;

export default function Home() {
  return (
    <>
      {/* INTRO: text field warps into an eye, the eye opens, we fall through the pupil, then the portfolio appears */}
      <IntroEye />

      {/* Desk-level nav */}
      <header style={{ width: '100%', boxSizing: 'border-box', padding: '0 clamp(20px, 4vw, 56px)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px 24px' }}>
        <a href="#top" className="sec" style={{ fontSize: 22, fontWeight: 400, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
          Abdulsamad <b style={{ fontWeight: 800, marginLeft: '.3em' }}>AJAO</b>
        </a>
        <nav aria-label="Primary" className="cap" style={{ display: 'flex', flexWrap: 'wrap', gap: '0 28px', fontSize: 12 }}>
          <a className="navl" href="#architecture">01 Architecture</a>
          <a className="navl" href="#pivot">02 Transitioning</a>
          <a className="navl" href="#work">03 Software</a>
          <a className="navl" href="#experience">04 Experience</a>
          <a className="navl" href="#contact">05 Say hi</a>
          <Link className="navl" href="/work/carlot">CARLOT ↗</Link>
        </nav>
      </header>

      <main id="top" style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 'clamp(24px, 4vw, 48px)' }}>
        {/* SPREAD 00 · COVER (one page: heading + portrait) */}
        <Spread aria-labelledby="hero-h">
          <Page tone="grey" className="stage" style={{ gap: 24 }}>
            <RunningHead left="Abdulsamad Ajao" center="c/o Lagos, NG · UTC+1" right="Available ●" />
            <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px clamp(32px, 6vw, 96px)', padding: 'clamp(28px, 4vw, 64px) 0' }}>
              <div style={{ flex: '1 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 32 }}>
                <h1 id="hero-h" className="sec" style={{ margin: 0, fontSize: 'clamp(40px, 5.6vw, 84px)' }}>
                  Architect<br />
                  <b style={{ fontWeight: 800, fontFamily: 'var(--display)', letterSpacing: '-.05em', whiteSpace: 'nowrap' }}><KineticText text="“ENGINEER”" /></b><br />
                  Builder
                </h1>
                <p className="sec" style={{ ...LEAD, maxWidth: '30ch' }}>
                  Concrete or code, it is the same discipline: study the site, draw the plan, then build. Only the <b style={{ fontWeight: 800 }}>MATERIALS</b> change.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24, maxWidth: 560 }}>
                  <p className="small" style={{ margin: 0 }}>Hi, I&apos;m Samad. I trained as an architect at the University of Ilorin and served a year as a Junior Architect in Lagos.</p>
                  <p className="small" style={{ margin: 0 }}>I joined Foodcourt&apos;s engineering team as an intern in 2022 and grew into a senior frontend engineer over the years that followed.</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, paddingTop: 8 }}>
                  <a className="cap lnk" href="#contents" style={{ fontSize: 12 }}>Begin the journey ↓</a>
                  <a className="cap lnk" href="#contact" style={{ fontSize: 12 }}>Get in touch →</a>
                </div>
              </div>
              {/* the blank paper between the words and the portrait: a pile of project plates (Three.js) */}
              <PlateStack />
              <figure style={{ flex: '0 1 400px', minWidth: 260, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="cast" style={{ position: 'relative' }}>
                  <Image
                    src="/assets/portrait.jpg"
                    width={1305}
                    height={816}
                    priority
                    sizes="(max-width: 760px) 92vw, 400px"
                    alt="Abdulsamad Ajao in a cream knit top and amber-tinted aviator sunglasses, against a dark grey wall"
                    style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover', objectPosition: '51% 30%', filter: 'grayscale(1) contrast(1.05)' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
                  <p className="small" style={{ margin: 0, maxWidth: '30ch' }}>Portrait · Lagos, 2026.<br />Architect by training, engineer by trade.</p>
                  <span className="vert cap" aria-hidden="true" style={{ fontSize: 26, fontWeight: 300, letterSpacing: '-.02em' }}>00.0</span>
                </div>
              </figure>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="cap" style={MUTED}>0</span><span className="cap" style={MUTED}>1 |</span>
            </div>
          </Page>
        </Spread>

        {/* SPREAD 00.1 · CONTENTS: the journey */}
        <Spread id="contents" aria-labelledby="toc-h">
          <Page side="l" tone="grey" style={{ gap: 20 }}>
            <RunningHead left="Abdulsamad Ajao" center="00 · My journey" right={<Dots n={0} />} />
            <div style={{ flex: 1, display: 'flex', gap: 20, alignItems: 'stretch', paddingTop: 24 }}>
              <span className="vert" aria-hidden="true" style={{ fontSize: 30, fontWeight: 300, letterSpacing: '-.02em' }}>00.1</span>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
                <p className="num" style={{ margin: 0, fontSize: 'clamp(22px, 3.2vw, 50px)', lineHeight: '.95', whiteSpace: 'nowrap' }}>“ONE PRACTICE,<br />DIFFERENT SKILLS.”</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', borderTop: '1px solid #111', paddingTop: 12, gap: 12 }}>
                  {[['Ilorin', 'Architecture school, 2018–2023'], ['Lagos', 'First JavaScript, 2021'], [ 'Nimco, Foodcourt, Carlot']].map(([place, note]) => (
                    <div key={place}>
                      <p className="cap" style={{ margin: 0 }}>{place}</p>
                      <p className="small" style={{ margin: '2px 0 0' }}>{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="cap" style={FOLIO}>2</p>
          </Page>
          <Page side="r" style={{ gap: 22 }}>
            <RunningHead left="My journey" center="" right="Contents" />
            <SectionTitle n="00" id="toc-h" style={TITLE}>“MY JOURNEY”</SectionTitle>
            <ol aria-label="Chapters" style={{ margin: 0, padding: 0, listStyle: 'none', borderTop: '1px solid #111' }}>
              {CHAPTERS.map((c) => (
                <li key={c.n} style={{ borderBottom: '1px solid #E2E2DF' }}>
                  <a className="toc" href={c.href} style={{ display: 'grid', gridTemplateColumns: '32px minmax(0, 1fr) auto', gap: '4px 16px', alignItems: 'baseline', padding: '14px 0' }}>
                    <span className="cap" style={MUTED}>{c.n}</span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <b className="num" style={{ fontSize: 'clamp(20px, 1.8vw, 26px)', lineHeight: 1, letterSpacing: '-.04em' }}>{c.title}</b>
                      <span className="small" style={{ fontSize: 12 }}>{c.text}</span>
                    </span>
                    <span className="cap" style={{ ...MUTED, whiteSpace: 'nowrap' }}>{c.meta}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div style={{ flex: 1 }} />
            <p className="cap" style={FOLIO_R}>3 |</p>
          </Page>
        </Spread>

        {/* SPREAD 01 · ARCHITECTURE */}
        <Spread id="architecture" aria-labelledby="arch-h">
          <Page side="l" style={{ gap: 28 }}>
            <RunningHead left="Abdulsamad Ajao" center="01 · Architecture" right={<Dots n={1} />} />
            <SectionTitle n="01" id="arch-h" style={TITLE}>“ARCHITECTURE”</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px 32px', alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="small" style={{ margin: 0 }}>Six years of studying architecture at Ilorin taught me about structure, orientation, light and form, and most of all, meticulous planning before building solutions.</p>
                <p className="small" style={{ margin: 0 }}>That training is why my interfaces are planned like buildings: a clear grid, honest materials, and a path that leads you through.</p>
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', borderTop: '1px solid #111', background: '#FFFFFF' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', gap: 12, padding: '14px 0', borderBottom: '1px solid #E2E2DF' }}>
                <dt className="cap" style={MUTED}>Education</dt>
                <dd style={{ margin: 0, fontSize: 14 }}><b>B.Sc. Architecture</b>, University of Ilorin, 2018–2023. Second Class Honours (Lower Division). ECA-assessed as equal to a Canadian bachelor&apos;s.</dd>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', gap: 12, padding: '14px 0', borderBottom: '1px solid #E2E2DF' }}>
                <dt className="cap" style={MUTED}>Industrial training</dt>
                <dd style={{ margin: 0, fontSize: 14 }}><b>On site, 2022–2023.</b> Managed artisans; materials logistics from procurement to use.</dd>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px minmax(0, 1fr)', gap: 12, padding: '14px 0' }}>
                <dt className="cap" style={MUTED}>Tools</dt>
                <dd style={{ margin: 0, fontSize: 14 }}>Hand drafting · ArchiCAD · BIM · Twinmotion · Blender · 3D printing</dd>
              </div>
            </dl>
            <div style={{ paddingTop: 6 }}>
              <a className="cap" href={ARCH_PDF} download="Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '0 20px', background: '#111', color: '#FFFFFF', fontSize: 12, boxShadow: '10px 10px 0 #E4E4E1' }}>
                Download the architecture portfolio · PDF, 8 sheets ↓
              </a>
            </div>
            <p className="cap" style={FOLIO}>4</p>
          </Page>
          <Page side="r" style={{ gap: 20 }}>
            <RunningHead left={<>2023 · Selected works | <b>ARC 402</b></>} center="" right="Biophilic Highrise" />
            <h3 className="sec" style={{ margin: '28px 0 0', fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 400 }}>How I <b style={{ fontWeight: 800 }}>BUILD</b></h3>
            <p className="small" style={{ margin: 0, maxWidth: '50ch' }}>Six steps, the same for a tower or a product. Only the materials change. Watch the building draw itself one step at a time, or pick a step.</p>
            <BuildingSandbox />
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <a className="cap lnk" href={ARCH_PDF} target="_blank" rel="noopener" style={{ fontSize: 12 }}>Open the architecture portfolio · PDF ↗</a>
              <Link className="cap lnk" href="/work/highrise" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>Open project 01.1 →</Link>
            </div>
            <p className="cap" style={FOLIO_R}>5 |</p>
          </Page>
        </Spread>

        {/* SPREAD 02 · TRANSITIONING */}
        <Spread id="pivot" aria-labelledby="pivot-h">
          <Page side="l" style={{ gap: 24 }}>
            <RunningHead left="Abdulsamad Ajao" center="02 · Transitioning" right={<Dots n={2} />} />
            <SectionTitle n="02" id="pivot-h" style={TITLE}>“TRANSITIONING”</SectionTitle>
            <p className="sec" style={{ ...LEAD, maxWidth: '28ch' }}>Same approach, <b style={{ fontWeight: 800 }}>DIFFERENT TOOL</b>.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px 28px' }}>
              <p className="small" style={{ margin: 0 }}>I started architecture school in Ilorin in 2018. A year later, in Ikeja, I wrote my first line of JavaScript.</p>
              <p className="small" style={{ margin: 0 }}>From then on the two ran side by side: plans, sections and site work in one hand, React and TypeScript in the other.</p>
              <p className="small" style={{ margin: 0 }}>After graduating I served my NYSC year as a Junior Architect at Nimco, while shipping production software.</p>
              <p className="small" style={{ margin: 0 }}>Today I build software full time. But I still start every project the way the studio taught me: with the site, the brief and a plan.</p>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <RunningHead left="Two lines, one practice" center="" right="Plan ↔ Code" />
              <div style={{ position: 'relative', height: 'clamp(280px, 27vw, 420px)', margin: '0 calc(-1 * clamp(20px, 4vw, 56px))' }}>
                <PlanToCode />
              </div>
            </div>
            <p className="cap" style={FOLIO}>8</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: 20 }}>
            <RunningHead left="02.1 · Method" center="" right="Same in both" />
            <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', gap: 28, padding: '24px 44px 8px 0' }}>
              <p className="num" style={{ margin: 0, fontSize: 'clamp(22px, 3.2vw, 50px)', lineHeight: '.88', whiteSpace: 'nowrap' }}><KineticText text="“PLAN, THEN BUILD.”" /></p>
              {/* variable-type study: width × weight on warped metric grids */}
              <TypeSpecimen />
              <span className="vert" aria-hidden="true" style={{ position: 'absolute', top: 24, right: 0, fontSize: 30, fontWeight: 300, letterSpacing: '-.02em' }}>02.1</span>
            </div>
            <p className="cap" style={FOLIO_R}>9 |</p>
          </Page>
        </Spread>

        {/* SPREAD 03 · SOFTWARE */}
        <Spread id="work" aria-labelledby="work-h">
          <Page style={{ gap: 28 }}>
            <RunningHead left="Abdulsamad Ajao" center="03 · Software" right={<Dots n={3} />} />
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, paddingTop: 24 }}>
              <SectionTitle n="03" id="work-h" style={TITLE}>“SOFTWARE”</SectionTitle>
              <p className="small" style={{ margin: 0, maxWidth: '40ch' }}>Some things I made. Three of nineteen, newest first. Hover a row to open it up.</p>
            </div>
            <ProjectList projects={PROJECTS} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <a className="cap lnk" href={ALL_WORK_URL} style={{ fontSize: 12 }}>Plus 16 more · See them all →</a>
              <span className="cap" style={MUTED}>10 – 11</span>
            </div>
          </Page>
        </Spread>

        {/* SPREAD 04 · EXPERIENCE */}
        <Spread id="experience" aria-labelledby="exp-h">
          <Page side="l" style={{ gap: 28 }}>
            <RunningHead left="Abdulsamad Ajao" center="04 · Experience" right={<Dots n={4} />} />
            <SectionTitle n="04" id="exp-h" style={TITLE}>“EXPERIENCE”</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid #111' }}>
              {EXPERIENCE.map((x, i) => (
                <div key={x.role} style={{ display: 'grid', gridTemplateColumns: '120px minmax(0, 1fr)', gap: 16, padding: '18px 0', borderBottom: i < EXPERIENCE.length - 1 ? '1px solid #E2E2DF' : undefined }}>
                  <span className="cap" style={MUTED}>{x.when}</span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                      {x.role}
                    </h3>
                    <p className="small" style={{ margin: '4px 0 0' }}>
                      {x.text}
                      {x.url && <> <a className="lnk" href={x.url} target="_blank" rel="noopener" aria-label={`View project: ${x.role.split(' · ')[1]} (opens in a new tab)`} style={{ color: '#111', whiteSpace: 'nowrap' }}>View project ↗</a></>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="cap" style={FOLIO}>12</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: 28 }}>
            <RunningHead left="04.1 · Writing & stack" center="" right="Notes" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40, padding: '24px 0' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="cap" style={{ ...MUTED, paddingBottom: 8 }}>Writing</span>
                {WRITING.map((w, i) => (
                  <a
                    key={w.title}
                    href={w.url}
                    target="_blank"
                    rel="noopener"
                    className="sec"
                    style={{ fontSize: 'clamp(22px, 2vw, 28px)', fontWeight: 400, padding: '12px 0', borderBottom: i < WRITING.length - 1 ? '1px solid #DADAD6' : undefined, lineHeight: 1.15 }}
                  >
                    {w.title} <span className="cap" style={MUTED}>{w.meta}</span>
                  </a>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="cap" style={MUTED}>Stack</span>
                <p className="sec" style={{ margin: 0, fontSize: 'clamp(20px, 1.8vw, 24px)', fontWeight: 300, lineHeight: 1.35 }}>
                  React, TypeScript, Next.js, React Native, Tailwind, Socket.IO, Ethers.js, GraphQL, Node.js, Jest. <b style={{ fontWeight: 800 }}>PLUS</b> ArchiCAD and a 3D printer.
                </p>
              </div>
            </div>
            <p className="cap" style={FOLIO_R}>13 |</p>
          </Page>
        </Spread>

        {/* SPREAD 05 · CONTACT (back cover) */}
        <Spread id="contact" aria-labelledby="contact-h">
          <Page side="l" tone="grey" style={{ gap: 28 }}>
            <RunningHead left="Abdulsamad Ajao" center="05 · Say hi" right={<Dots n={5} at={2} />} />
            <SectionTitle n="05" id="contact-h" style={TITLE}>“SAY HI”</SectionTitle>
            <div style={{ flex: 1 }} />
            <p className="small" style={{ margin: 0 }}>Every project starts with the site. Tell me about yours.</p>
            <p className="sec" style={{ ...LEAD, maxWidth: '30ch' }}>
              Open to senior or staff frontend roles, four-week consulting, and work where software meets the <b style={{ fontWeight: 800 }}>BUILT ENVIRONMENT</b>.
            </p>
            <p className="cap" style={FOLIO}>16</p>
          </Page>
          <Page side="r" style={{ gap: 24 }}>
            <RunningHead left="Contact" center="" right="Lagos · Remote" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28, padding: '32px 0' }}>
              <a href={`mailto:${EMAIL}`} className="sec" style={{ fontSize: 'clamp(22px, 2.6vw, 36px)', fontWeight: 400, borderBottom: '1px solid #111', paddingBottom: 8, overflowWrap: 'anywhere' }}>{EMAIL}</a>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <CopyEmail email={EMAIL} />
                <a className="cap cast" href={BOOK_CALL_URL} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 22px', background: '#111', color: '#FFFFFF', fontSize: 12 }}>Book a 30-min call →</a>
                <a className="cap" href={CV} download="Abdulsamad_Ajao_CV.pdf" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 22px', border: '1px solid #111', fontSize: 12 }}>Download CV ↓</a>
              </div>
              <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', borderTop: '1px solid #111' }}>
                {SOCIALS.map((s, i) => (
                  <div key={s.label} className="small" style={{ display: 'grid', gridTemplateColumns: '110px minmax(0, 1fr)', gap: 12, padding: '10px 0', borderBottom: i < SOCIALS.length - 1 ? '1px solid #E2E2DF' : undefined }}>
                    <dt className="cap" style={MUTED}>{s.label}</dt>
                    <dd style={{ margin: 0 }}><a className="navl" href={s.url} target="_blank" rel="noopener" style={{ color: '#111' }}>{s.handle}</a></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="cap" style={MUTED}>© 2026 Abdulsamad Ajao</span>
              <a className="cap navl" href="#top">Back to cover ↑</a>
            </div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
