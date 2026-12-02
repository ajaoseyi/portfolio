import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Spread, Page, RunningHead, SectionTitle } from '@/components/booklet';

export const metadata: Metadata = { title: "\"Carlot\" · Project 02.1" };

export default function CarlotCaseStudy() {
  return (
    <>
      <header style={{ width: "100%", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px" }}><Link href="/" className="cap lnk" style={{ fontSize: "12px" }}>← Back to the portfolio</Link><span className="sec" style={{ fontSize: "22px", fontWeight: "400" }}>Abdulsamad <b style={{ fontWeight: "800", marginLeft: ".3em" }}>AJAO</b></span></header>

      <main style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "clamp(24px, 4vw, 48px)" }}>
        {/* Opener */}
        <Spread aria-labelledby="c-h">
          <Page side="l" style={{ gap: "28px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 02.1" right="2026" />
            <SectionTitle n="02.1" as="h1" id="c-h" style={{ fontSize: "clamp(52px, 6.2vw, 104px)", lineHeight: ".86", letterSpacing: "-.05em", overflowWrap: "anywhere" }}>“CARLOT”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(22px, 2.1vw, 30px)", lineHeight: "1.25", maxWidth: "26ch", fontWeight: "400" }}>Clean. Fair. On time, <b style={{ fontWeight: "800" }}>ANY TIME</b>.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
              <p className="small" style={{ margin: "0" }}>Car and boat rental with delivery at any hour. Pick the car, the hours, the pickup point, the date and the time, and see one price before you pay.</p>
              <p className="small" style={{ margin: "0" }}>The same app runs live car auctions: inspected lots, a refundable deposit and a clock that extends when bids land late.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Location</dt>
                <dd style={{ margin: "0", color: "#111" }}>Lagos · cars &amp; boats</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Role</dt>
                <dd style={{ margin: "0", color: "#111" }}>Design &amp; engineering</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Built</dt>
                <dd style={{ margin: "0", color: "#111" }}>Rental booking · live auctions · booking API · brand &amp; app</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Status</dt>
                <dd style={{ margin: "0", color: "#111" }}>Live</dd>
              </div>
            </dl>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>12</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="" center="" right="Homepage" />
            <div style={{ flex: "1", display: "flex", gap: "20px", alignItems: "stretch", paddingTop: "24px" }}><a href="https://www.carlotngn.com/" target="_blank" rel="noopener" className="cast" style={{ flex: "1", display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid #111" }}> <div className="cap" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", borderBottom: "1px solid #111", fontSize: "10px" }}><span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", border: "1px solid #111" }}></span><span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", border: "1px solid #111" }}></span><span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", border: "1px solid #111" }}></span><span style={{ marginLeft: "8px", color: "#5F5F5C" }}>carlotngn.com</span></div> <Image src="/assets/carlot-site.jpg" width={800} height={600} sizes="(max-width: 1160px) 92vw, 680px" priority alt="Carlot homepage: “Book a car. Ride clean.” beside a phone showing a Toyota Land Cruiser Prado listing at ₦120,000" style={{ display: "block", width: "100%", height: "auto" }} /> </a><span className="vert" style={{ fontSize: "13px", fontWeight: "500", color: "#5F5F5C" }}>Live · carlotngn.com</span></div>
            <a href="https://www.carlotngn.com/" target="_blank" rel="noopener" className="cap lnk" style={{ alignSelf: "flex-start", fontSize: "12px" }}>Visit carlotngn.com ↗</a>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>13 |</p>
          </Page>
        </Spread>
        {/* Brand + product */}
        <Spread aria-labelledby="bp-h">
          <Page side="l" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 02.1" right="Brand identity" />
            <Image src="/assets/carlot-brand.jpg" width={740} height={600} sizes="(max-width: 1160px) 92vw, 680px" alt="Carlot brand cover: the black pin mark and “Carlot” wordmark on yellow, with the line “Live car auctions and clean car rentals, in one app for Nigeria.”" className="cast" style={{ display: "block", width: "100%", height: "auto", marginTop: "28px" }} />
            <p className="small" style={{ margin: "0" }}>Brand identity, product design and motion for Carlot: a black pin mark and bold wordmark on Carlot yellow.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>12</p>
          </Page>
          <Page side="r" style={{ gap: "22px" }}>
            <RunningHead left="Product design · Motion" center="" right="The app" />
            <SectionTitle n="00.1" id="bp-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".86", letterSpacing: "-.05em", whiteSpace: "nowrap" }}>“BID LIVE. BOOK A RIDE.”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "32ch", fontWeight: "400" }}>Live car auctions and clean car rentals, in <b style={{ fontWeight: "800" }}>ONE APP</b> for Nigeria.</p>
            <Image src="/assets/carlot-app.jpg" width={760} height={458} sizes="(max-width: 1160px) 92vw, 680px" alt="Three Carlot app screens: a wallet with ₦2,350,000 balance, a live auction for a Toyota Land Cruiser 300 with a countdown, and a Toyota Land Cruiser Prado rental listing" style={{ display: "block", width: "100%", height: "auto", border: "1px solid #E2E2DF" }} />
            <Image src="/assets/carlot-live.jpg" width={740} height={348} sizes="(max-width: 1160px) 92vw, 680px" alt="Live bidding screen on black: “Raise your paddle. Watch the clock.” beside a phone showing a Land Cruiser auction with a yellow LIVE badge" style={{ display: "block", width: "100%", height: "auto" }} />
            <p className="small" style={{ margin: "0", maxWidth: "56ch" }}>Live bidding: inspected lots, a refundable deposit, and a timer that extends when bids land late. Rentals: choose the car, your hours, pickup, date and time, then pay once.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>13 |</p>
          </Page>
        </Spread>
        {/* Bridge to Sales Agent */}
        <Spread aria-labelledby="sa-h">
          <Page tone="dark" style={{ background: "#111111", gap: "22px", paddingTop: "40px", paddingBottom: "56px" }}>
            <RunningHead invert left="Abdulsamad Ajao" center="Project 02.1" right="14 – 15" />
            <h2 id="sa-h" className="num" style={{ margin: "24px 0 0", color: "#FFFFFF", fontSize: "clamp(34px, 4.6vw, 72px)", lineHeight: ".95" }}>“ASK CARLOT ANYTHING”</h2>
            <p style={{ margin: "0", maxWidth: "60ch", color: "#BDBDB8", fontSize: "15px" }}>Carlot&apos;s customers ask about cars, prices and bookings at every hour. Those answers come from Sales Agent, a separate product I&apos;m building that plugs into any business. Carlot is the first one connected.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}><Link className="cap" href="/work/sales-agent" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", background: "#FFFFFF", color: "#111", fontSize: "12px" }}>See Sales Agent →</Link><Link className="cap lnk" href="/" style={{ color: "#FFFFFF", borderColor: "#FFFFFF", fontSize: "12px" }}>← Back to the portfolio</Link></div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
