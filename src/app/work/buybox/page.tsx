import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Spread, Page, RunningHead, SectionTitle } from '@/components/booklet';

export const metadata: Metadata = { title: "\"BuyBox\" · Project 03.2" };

export default function BuyboxCaseStudy() {
  return (
    <>
      <header style={{ width: "100%", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px" }}><Link href="/" className="cap lnk" style={{ fontSize: "12px" }}>← Back to the journey</Link><span className="sec" style={{ fontSize: "22px", fontWeight: "400" }}>Abdulsamad <b style={{ fontWeight: "800", marginLeft: ".3em" }}>AJAO</b></span><span className="cap" style={{ color: "#5F5F5C" }}>Project 03.2 · BuyBox</span></header>

      <main style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "clamp(24px, 4vw, 48px)" }}>
        {/* Opener */}
        <Spread aria-labelledby="bb-h">
          <Page side="l" style={{ gap: "26px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="Software" />
            <SectionTitle n="03.2" as="h1" id="bb-h" style={{ fontSize: "clamp(30px, 4.4vw, 70px)", lineHeight: ".9", letterSpacing: "-.05em", whiteSpace: "nowrap" }}>“BUYBOX”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "28ch", fontWeight: "400" }}>Smart tech choices, from <b style={{ fontWeight: "800" }}>VERIFIED STORES</b>.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px 28px" }}>
              <p className="small" style={{ margin: "0" }}>A marketplace for new and renewed phones, laptops and gadgets from verified Nigerian stores.</p>
              <p className="small" style={{ margin: "0" }}>Buy, request, repair and trade in devices, with same-day delivery on eligible products.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Product</dt>
                <dd style={{ margin: "0", color: "#111" }}>Tech marketplace app</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Role</dt>
                <dd style={{ margin: "0", color: "#111" }}>Mobile &amp; Dashboard Engineer · 2021–Now. React Native app and vendor dashboard for 500+ vendors.</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Flow</dt>
                <dd style={{ margin: "0", color: "#111" }}>Home · Search · Product · Cart · Checkout</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Stores</dt>
                <dd style={{ margin: "0", color: "#111" }}>PlugZone · TechHaven · GameVault · FreshTech · GridFree</dd>
              </div>
            </dl>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>40</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="Brand" center="" right="Mark · lockup · reversed" />
            <div className="cast" style={{ marginTop: "28px", background: "#FFFFFF" }}>
              <Image src="/assets/buybox-logo.jpg" width={1600} height={900} sizes="(max-width: 1160px) 92vw, 680px" priority alt="BuyBox logo board: the stacked-box mark with the BuyBox wordmark on brand blue, on warm paper and reversed on ink, plus the mark on its own" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <p className="small" style={{ margin: "0" }}>The mark stacks three planes into a box and a “B”. It works as a full lockup, on its own, and reversed.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>41 |</p>
          </Page>
        </Spread>
        {/* App screens */}
        <Spread aria-labelledby="sc-h">
          <Page tone="grey" style={{ gap: "24px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="App screens" />
            <SectionTitle n="02" id="sc-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“FROM BROWSING TO CHECKOUT”</SectionTitle>
            <div className="cast">
              <Image src="/assets/buybox-screens.jpg" width={1600} height={900} sizes="(max-width: 1400px) 92vw, 1260px" alt="Five BuyBox app screens side by side: home, search results, a product page for an Apple MacBook Air, the cart, and checkout" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px" }}>
              <p className="small" style={{ margin: "0" }}>Home · Search · Product · Cart · Checkout. The whole buying flow in five screens.</p>
              <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>42 – 43</p>
            </div>
          </Page>
        </Spread>
        {/* Colour + type */}
        <Spread aria-labelledby="sy-h">
          <Page side="l" style={{ gap: "22px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="System" />
            <SectionTitle n="03" id="sy-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“COLOUR”</SectionTitle>
            <div className="cast">
              <Image src="/assets/buybox-colour.jpg" width={1600} height={900} sizes="(max-width: 1160px) 92vw, 680px" alt="BuyBox colour palette: Brand Blue #0070C9, Ink #0B1E3B, Paper #F7F3EC, Sky #E6F0FB, Lavender #D4DEFF and Mist #CDD3E8" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <p className="small" style={{ margin: "0" }}>Brand Blue for actions, Ink for headlines, warm Paper behind it all. Success green and alert red are kept for the UI.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>44</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "22px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="System" />
            <SectionTitle n="04" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“TYPOGRAPHY”</SectionTitle>
            <div className="cast">
              <Image src="/assets/buybox-type.jpg" width={1600} height={900} sizes="(max-width: 1160px) 92vw, 680px" alt="BuyBox type scale set in Lexend, from a bold display line “Smart Tech Choices.” down to body text" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <p className="small" style={{ margin: "0" }}>Lexend across the app and the brand, chosen for reading ease, with wide letterforms that stay clear at small sizes.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>45 |</p>
          </Page>
        </Spread>
        {/* Back */}
        <Spread>
          <Page style={{ background: "#0070C9", color: "#FFFFFF", gap: "22px", paddingTop: "40px", paddingBottom: "56px" }}>
            <RunningHead invert left="BuyBox" center="" right="46 – 47" />
            <p className="num" style={{ margin: "24px 0 0", color: "#FFFFFF", fontSize: "clamp(34px, 4.6vw, 72px)", lineHeight: ".95" }}>“SMART TECH CHOICES.”</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}><Link className="cap lnk" href="/#work" style={{ color: "#FFFFFF", borderColor: "#FFFFFF", fontSize: "12px" }}>← Back to Software</Link><Link className="cap lnk" href="/work/carlot" style={{ color: "#FFFFFF", borderColor: "#FFFFFF", fontSize: "12px" }}>Next: CARLOT →</Link></div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
