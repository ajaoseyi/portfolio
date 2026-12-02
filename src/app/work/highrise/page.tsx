import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Spread, Page, RunningHead, SectionTitle } from '@/components/booklet';

export const metadata: Metadata = { title: "\"Biophilic Highrise\" · Project 01.1" };

export default function HighriseCaseStudy() {
  return (
    <>
      <header style={{ width: "100%", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px" }}><Link href="/" className="cap lnk" style={{ fontSize: "12px" }}>← Back to the journey</Link><span className="sec" style={{ fontSize: "22px", fontWeight: "400" }}>Abdulsamad <b style={{ fontWeight: "800", marginLeft: ".3em" }}>AJAO</b></span><a className="cap" href="/assets/Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" download="Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", background: "#111", color: "#FFFFFF", fontSize: "12px", boxShadow: "10px 10px 0 #DADAD6" }}>Download the portfolio · PDF, 8 sheets ↓</a></header>

      <main style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "clamp(24px, 4vw, 48px)" }}>
        {/* Opener */}
        <Spread aria-labelledby="h-h">
          <Page side="l" style={{ gap: "26px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 01.1" right="ARC 402 · 2023" />
            <SectionTitle n="01.1" as="h1" id="h-h" style={{ fontSize: "clamp(26px, 3.4vw, 54px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“ADOPTION OF BIOPHILIC ARCHITECTURE IN HIGHRISE BUILDINGS”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "28ch", fontWeight: "400" }}>Nature, <b style={{ fontWeight: "800" }}>STACKED VERTICALLY</b>.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px 28px" }}>
              <p className="small" style={{ margin: "0" }}>My final-year design project at the University of Ilorin. Biophilic architecture reconnects people with nature inside the buildings they live in; this project tests how that idea scales up a highrise.</p>
              <p className="small" style={{ margin: "0" }}>Rather than isolating residents in a stacked tower, every level keeps a line of sight, light or access to green space. Every sheet was drafted by hand; the full set is in the portfolio.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Typology</dt>
                <dd style={{ margin: "0", color: "#111" }}>Residential highrise</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Course</dt>
                <dd style={{ margin: "0", color: "#111" }}>ARC 402 · 400 level</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Medium</dt>
                <dd style={{ margin: "0", color: "#111" }}>Hand drafted, 13 sheets</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>School</dt>
                <dd style={{ margin: "0", color: "#111" }}>Department of Architecture, University of Ilorin</dd>
              </div>
            </dl>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>20</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="Architecture portfolio" center="" right="PDF · 8 sheets" />
            <a href="/assets/Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" target="_blank" rel="noopener" className="sheet" style={{ display: "block", marginTop: "28px", background: "#FFFFFF", boxShadow: "14px 14px 0 #DADAD6" }}>
              <Image src="/assets/portfolio-cover.jpg" width={2167} height={1533} sizes="(max-width: 1160px) 92vw, 680px" priority alt="Cover of the architecture portfolio: “Adoption of biophilic architecture in highrise buildings” beside a hand-drafted exterior perspective of the tower" style={{ display: "block", width: "100%", height: "auto" }} />
            </a>
            <p className="small" style={{ margin: "0" }}>The drawings live in the portfolio. Click the cover to open it.</p>
            <div style={{ flex: "1" }}></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}><a className="cap" href="/assets/Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", background: "#111", color: "#FFFFFF", fontSize: "12px" }}>Open the portfolio ↗</a><span className="cap" style={{ marginLeft: "auto", color: "#5F5F5C" }}>21 |</span></div>
          </Page>
        </Spread>
        {/* Design brief */}
        <Spread aria-labelledby="m-h">
          <Page side="l" tone="grey" style={{ gap: "24px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 01.1" right="Design brief" />
            <SectionTitle n="02" id="m-h" style={{ fontSize: "clamp(26px, 3.4vw, 54px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“NATURE, STACKED VERTICALLY”</SectionTitle>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>1</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“LANDSCAPED GROUND”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Gardens, a relaxation area, planting and a central fountain plaza wrap the tower at street level.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>2</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“LIGHT-FILLED CORE”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>A central atrium and courtyard draw daylight and air deep into the floor plates.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>3</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“ARCHED LATTICE FRAME”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>A sweeping arched frame wraps the facade, giving the tower its silhouette and a structure for climbing greenery.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>4</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“SHARED AMENITY FLOORS”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>A recreational level with pool, gym, club and bar gives residents shared space above the street.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0" }}>
                <span className="num" style={{ fontSize: "32px" }}>5</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“VIEWS TO NATURE”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Elevations and sections set the tower within trees and planting, keeping nature in view from every level.</p>
                </div>
              </li>
            </ol>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>22</p>
          </Page>
          <Page side="r" style={{ gap: "24px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 01.1" right="Programme" />
            <SectionTitle n="03" id="r-h" style={{ fontSize: "clamp(26px, 3.4vw, 54px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“A SHARED GREEN LEVEL”</SectionTitle>
            <p className="small" style={{ margin: "0", maxWidth: "46ch" }}>The recreational floor turns part of the tower over to community life, so wellbeing and leisure happen within the building.</p>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", borderTop: "1px solid #111" }}>
              <li className="cap" style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid #E2E2DF" }}><span>Pool area</span><span style={{ color: "#5F5F5C" }}>01</span></li>
              <li className="cap" style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid #E2E2DF" }}><span>Gym</span><span style={{ color: "#5F5F5C" }}>02</span></li>
              <li className="cap" style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid #E2E2DF" }}><span>Club</span><span style={{ color: "#5F5F5C" }}>03</span></li>
              <li className="cap" style={{ display: "flex", justifyContent: "space-between", padding: "11px 0", borderBottom: "1px solid #E2E2DF" }}><span>Bar</span><span style={{ color: "#5F5F5C" }}>04</span></li>
              <li className="cap" style={{ display: "flex", justifyContent: "space-between", padding: "11px 0" }}><span>Central atrium</span><span style={{ color: "#5F5F5C" }}>05</span></li>
            </ol>
            <div style={{ background: "#111", color: "#FFF", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <p className="num" style={{ margin: "0", color: "#FFF", fontSize: "24px", lineHeight: ".95" }}>“HOW IT IS BUILT”</p>
              <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.6", color: "#BDBDB8" }}>Hand-drafted construction details show the build-up of the tower from ground to stair: wall and foundation, lift pit, slab junction and a reinforced concrete stair.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>23 |</p>
          </Page>
        </Spread>
        {/* Bridge back to the journey */}
        <Spread aria-labelledby="b-h">
          <Page tone="dark" style={{ background: "#111111", gap: "22px", paddingTop: "40px", paddingBottom: "56px" }}>
            <RunningHead invert left="06 · Why it matters for software" center="" right="30 – 31" />
            <h2 id="b-h" className="num" style={{ margin: "24px 0 0", color: "#FFFFFF", fontSize: "clamp(34px, 4.6vw, 72px)", lineHeight: ".95" }}>“SAME BRIEF, DIFFERENT MATERIAL”</h2>
            <p style={{ margin: "0", maxWidth: "60ch", color: "#BDBDB8", fontSize: "15px" }}>An atrium is a performance budget: it decides who gets light. I plan interfaces the same way: structure first, then make sure every screen gets air. Next up, bringing AI engineering and 3D printing back into design and construction.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}><a className="cap" href="/assets/Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" download="Abdulsamad_Ajao_Biophilic_Highrise_Portfolio.pdf" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", background: "#FFFFFF", color: "#111", fontSize: "12px" }}>Download the portfolio · PDF ↓</a><Link className="cap lnk" href="/" style={{ color: "#FFFFFF", borderColor: "#FFFFFF", fontSize: "12px" }}>← Back to the journey</Link></div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
