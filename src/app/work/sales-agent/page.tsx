import type { Metadata } from 'next';
import Link from 'next/link';
import { Spread, Page, RunningHead, SectionTitle } from '@/components/booklet';

export const metadata: Metadata = { title: "\"Sales Agent\" · Project 03.2" };

export default function SalesAgentCaseStudy() {
  return (
    <>
      <header style={{ width: "100%", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px" }}><Link href="/" className="cap lnk" style={{ fontSize: "12px" }}>← Back to the portfolio</Link><span className="sec" style={{ fontSize: "22px", fontWeight: "400" }}>Abdulsamad <b style={{ fontWeight: "800", marginLeft: ".3em" }}>AJAO</b></span></header>

      <main style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "clamp(24px, 4vw, 48px)" }}>
        {/* Opener */}
        <Spread aria-labelledby="ag-h">
          <Page side="l" style={{ gap: "28px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="In progress · 2026" />
            <SectionTitle n="03.2" as="h1" id="ag-h" style={{ fontSize: "clamp(40px, 5.4vw, 92px)", lineHeight: ".86", letterSpacing: "-.05em", whiteSpace: "nowrap" }}>“SALES AGENT”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(22px, 2.1vw, 30px)", lineHeight: "1.25", maxWidth: "26ch", fontWeight: "400" }}>One agent, <b style={{ fontWeight: "800" }}>ANY BUSINESS</b>.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }}>
              <p className="small" style={{ margin: "0" }}>An AI sales agent that attaches to any business. The owner uploads their documents in an admin dashboard, and the agent answers customers from that knowledge, not from guesses.</p>
              <p className="small" style={{ margin: "0" }}>Behind it: a knowledge base with retrieval (RAG) over the uploaded docs, and MCP connections into the business&apos;s own systems for live answers.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Product</dt>
                <dd style={{ margin: "0", color: "#111" }}>AI sales agent for any business</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Built</dt>
                <dd style={{ margin: "0", color: "#111" }}>Admin dashboard · knowledge base · RAG · MCP servers</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>First client</dt>
                <dd style={{ margin: "0", color: "#111" }}><Link className="lnk" href="/work/carlot">Carlot</Link></dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Status</dt>
                <dd style={{ margin: "0", color: "#111" }}>In progress</dd>
              </div>
            </dl>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>52</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="How it works" center="" right="4 steps" />
            <ol style={{ margin: "28px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "18px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>1</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“UPLOAD”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>The owner signs in to the admin dashboard and uploads their documents: price lists, policies, FAQs, product sheets.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "18px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>2</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“KNOWLEDGE BASE”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>The docs become a searchable knowledge base. Retrieval (RAG) pulls the right passage into every answer.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "18px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>3</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“CONNECT”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>MCP servers give the agent live, permissioned access to the business&apos;s systems, such as stock, prices and bookings.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "18px 0" }}>
                <span className="num" style={{ fontSize: "32px" }}>4</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“SELL”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Customers ask; the agent answers from the docs and the live system, at any hour.</p>
                </div>
              </li>
            </ol>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>53 |</p>
          </Page>
        </Spread>
        {/* Problem + tools */}
        <Spread aria-labelledby="p-h">
          <Page side="l" tone="grey" style={{ gap: "28px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="Carlot · first client" />
            <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "40px 0" }}>
              <span className="cap" style={{ color: "#5F5F5C" }}>01 · The problem</span>
              <h2 id="p-h" className="sec" style={{ margin: "0", fontSize: "clamp(36px, 4.2vw, 60px)", lineHeight: "1.02" }}>An agent that can&apos;t see the fleet <b style={{ fontWeight: "800" }}>MAKES UP PRICES</b>.</h2>
              <p className="small" style={{ margin: "0", maxWidth: "52ch" }}>For a brand built on &quot;the price you see is the price you pay&quot;, a guessed quote breaks the promise. Customers ask on WhatsApp at every hour. The answers had to come from the real system, without giving an AI write access to it.</p>
            </div>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>54</p>
          </Page>
          <Page side="r" style={{ gap: "24px" }}>
            <RunningHead left="02 · What I built" center="" right="4 read-only tools" />
            <p className="sec" style={{ margin: "28px 0 0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "30ch", fontWeight: "400" }}>A token-protected MCP server in front of the booking API. Each tool is <b style={{ fontWeight: "800" }}>OFF</b> until the owner turns it on.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", borderTop: "1px solid #111", borderLeft: "1px solid #E2E2DF" }}>
              <div style={{ padding: "20px", borderRight: "1px solid #E2E2DF", borderBottom: "1px solid #E2E2DF", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span className="cap" style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px" }}>list_cars</span>
                <p className="small" style={{ margin: "0" }}>What&apos;s in the fleet and free for the dates asked.</p>
              </div>
              <div style={{ padding: "20px", borderRight: "1px solid #E2E2DF", borderBottom: "1px solid #E2E2DF", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span className="cap" style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px" }}>get_car</span>
                <p className="small" style={{ margin: "0" }}>Full details for one car or boat.</p>
              </div>
              <div style={{ padding: "20px", borderRight: "1px solid #E2E2DF", borderBottom: "1px solid #E2E2DF", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span className="cap" style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px" }}>quote_rental</span>
                <p className="small" style={{ margin: "0" }}>A live price that matches the real rate.</p>
              </div>
              <div style={{ padding: "20px", borderRight: "1px solid #E2E2DF", borderBottom: "1px solid #E2E2DF", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span className="cap" style={{ fontFamily: "ui-monospace, monospace", fontSize: "13px" }}>find_booking</span>
                <p className="small" style={{ margin: "0" }}>An existing booking, when a customer asks where their car is.</p>
              </div>
            </div>
            <p className="small" style={{ margin: "0" }}>Any later change to a tool on Carlot&apos;s side switches it off until the owner approves it again.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>55 |</p>
          </Page>
        </Spread>
        {/* Test run + next */}
        <Spread aria-labelledby="f-h">
          <Page side="l" style={{ gap: "28px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.2" right="Carlot · testing" />
            <span className="cap" style={{ color: "#5F5F5C", paddingTop: "28px" }}>03 · Owner setup, tested</span>
            <h2 id="f-h" className="sec" style={{ margin: "0", fontSize: "clamp(36px, 4.2vw, 60px)", lineHeight: "1.02" }}>Connected in <b style={{ fontWeight: "800" }}>89 SECONDS</b>.</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", borderTop: "1px solid #111", paddingTop: "16px", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span className="num" style={{ fontSize: "clamp(48px, 5vw, 76px)" }}>10/10</span><span className="cap" style={{ color: "#5F5F5C", fontWeight: "500" }}>setup steps passed</span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span className="num" style={{ fontSize: "clamp(48px, 5vw, 76px)" }}>89s</span><span className="cap" style={{ color: "#5F5F5C", fontWeight: "500" }}>sign-in to connected</span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span className="num" style={{ fontSize: "clamp(48px, 5vw, 76px)" }}>4</span><span className="cap" style={{ color: "#5F5F5C", fontWeight: "500" }}>tools turned on</span></div>
            </div>
            <p className="small" style={{ margin: "0", maxWidth: "52ch" }}>A scripted browser played the owner against the live server, mistakes included: a URL without https and a wrong token were both refused before anything connected.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>56</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "24px" }}>
            <RunningHead left="04 · Fixing next" center="" right="3 notes" />
            <ol style={{ margin: "28px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <li style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "16px", padding: "22px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "40px" }}>1</span>
                <div>
                  <p className="sec" style={{ margin: "0", fontSize: "26px", fontWeight: "400" }}>Plain-language errors</p>
                  <p className="small" style={{ margin: "6px 0 0" }}>A wrong token shows raw protocol text. It should say the token was rejected and who to ask.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "16px", padding: "22px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "40px" }}>2</span>
                <div>
                  <p className="sec" style={{ margin: "0", fontSize: "26px", fontWeight: "400" }}>Keep the form on failure</p>
                  <p className="small" style={{ margin: "6px 0 0" }}>Every failed try clears all three fields, so the owner retypes everything.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "16px", padding: "22px 0" }}>
                <span className="num" style={{ fontSize: "40px" }}>3</span>
                <div>
                  <p className="sec" style={{ margin: "0", fontSize: "26px", fontWeight: "400" }}>“Try it” per tool</p>
                  <p className="small" style={{ margin: "6px 0 0" }}>A sample lookup, so the owner tests before the first customer does.</p>
                </div>
              </li>
            </ol>
            <div style={{ flex: "1" }}></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Link className="cap lnk" href="/" style={{ fontSize: "12px" }}>← Back to the portfolio</Link><span className="cap" style={{ color: "#5F5F5C" }}>57 |</span></div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
