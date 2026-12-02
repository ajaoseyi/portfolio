import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Spread, Page, RunningHead, SectionTitle } from '@/components/booklet';

export const metadata: Metadata = { title: "\"Soundturf\" · Project 03.3" };

export default function SoundturfCaseStudy() {
  return (
    <>
      <header style={{ width: "100%", boxSizing: "border-box", padding: "0 clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "8px 24px" }}><Link href="/" className="cap lnk" style={{ fontSize: "12px" }}>← Back to the journey</Link><span className="sec" style={{ fontSize: "22px", fontWeight: "400" }}>Abdulsamad <b style={{ fontWeight: "800", marginLeft: ".3em" }}>AJAO</b></span><a className="cap lnk" href="https://sound-turf.com/" target="_blank" rel="noopener" style={{ fontSize: "12px" }}>sound-turf.com ↗</a></header>

      <main style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "clamp(24px, 4vw, 48px)" }}>
        {/* Opener */}
        <Spread aria-labelledby="st-h">
          <Page side="l" style={{ gap: "26px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.3" right="Software" />
            <SectionTitle n="03.3" as="h1" id="st-h" style={{ fontSize: "clamp(30px, 4.4vw, 70px)", lineHeight: ".9", letterSpacing: "-.05em", whiteSpace: "nowrap" }}>“SOUNDTURF”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "28ch", fontWeight: "400" }}>Your music, your party, <b style={{ fontWeight: "800" }}>YOUR TURF</b>.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px 28px" }}>
              <p className="small" style={{ margin: "0" }}>An interactive party experience that puts the crowd in control of the music. Through a custom web app, guests search for songs, add them to genre-filtered queues and upvote their favourites.</p>
              <p className="small" style={{ margin: "0" }}>The DJ gets a dedicated interface that sorts every request by genre, BPM, key and upvotes. A fresh concept for music lovers, set to tour cities.</p>
            </div>
            <div style={{ flex: "1" }}></div>
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Product</dt>
                <dd style={{ margin: "0", color: "#111" }}>Interactive party experience</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Built</dt>
                <dd style={{ margin: "0", color: "#111" }}>Crowd web app · DJ interface · events site</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0", borderBottom: "1px solid #E2E2DF" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Real time</dt>
                <dd style={{ margin: "0", color: "#111" }}>Live votes and queues over Socket.IO, with venue detection by location</dd>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "110px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }} className="small">
                <dt className="cap" style={{ color: "#5F5F5C" }}>Role</dt>
                <dd style={{ margin: "0", color: "#111" }}>Frontend Engineer · 2024</dd>
              </div>
            </dl>
            <p className="cap" style={{ margin: "0", color: "#5F5F5C" }}>60</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "20px" }}>
            <RunningHead left="Live site" center="" right="sound-turf.com" />
            <a href="https://sound-turf.com/" target="_blank" rel="noopener" className="cast" style={{ display: "block", marginTop: "28px" }}>
              <Image src="/assets/st-site.jpg" width={799} height={609} sizes="(max-width: 1160px) 92vw, 680px" priority alt="Soundturf homepage: a packed crowd at a Soundturf party under the line “Your music, your party, your turf”" style={{ display: "block", width: "100%", height: "auto" }} />
            </a>
            <p className="small" style={{ margin: "0" }}>The events site: upcoming raves, the gallery and the mailing list.</p>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>61 |</p>
          </Page>
        </Spread>
        {/* Crowd app */}
        <Spread aria-labelledby="cr-h">
          <Page side="l" tone="dark" style={{ background: "#141414", gap: "20px" }}>
            <RunningHead invert left="Abdulsamad Ajao" center="Project 03.3" right="Crowd web app" />
            <div style={{ marginTop: "28px" }}>
              <Image src="/assets/st-phones.jpg" width={1120} height={1030} sizes="(max-width: 1160px) 92vw, 680px" alt="Two Soundturf phone screens: search results for “Troubled mind” with genre chips for Afrobeats, Dancehall and Hip-Hop, and an Amapiano Mix queue with upvote counts" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", color: "#8A8A85" }}>62</p>
          </Page>
          <Page side="r" tone="grey" style={{ gap: "24px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.3" right="The crowd" />
            <SectionTitle n="02" id="cr-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“THE CROWD PICKS”</SectionTitle>
            <p className="sec" style={{ margin: "0", fontSize: "clamp(20px, 1.9vw, 26px)", lineHeight: "1.3", maxWidth: "28ch", fontWeight: "400" }}>Song selection as a <b style={{ fontWeight: "800" }}>DEMOCRATIC PROCESS</b>.</p>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid #111" }}>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>1</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“SEARCH”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Find any song from your phone, no app install needed.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0", borderBottom: "1px solid #DADAD6" }}>
                <span className="num" style={{ fontSize: "32px" }}>2</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“QUEUE BY GENRE”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Add it to a genre-filtered queue: Afrobeats, Dancehall, Hip-Hop, Amapiano, Afro-House.</p>
                </div>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr)", gap: "16px", padding: "16px 0" }}>
                <span className="num" style={{ fontSize: "32px" }}>3</span>
                <div>
                  <p className="cap" style={{ margin: "0", fontSize: "13px" }}>“UPVOTE”</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Vote up the songs you want next. The most-loved requests rise to the top.</p>
                </div>
              </li>
            </ol>
            <div className="cast" style={{ overflow: "hidden" }}>
              <Image src="/assets/st-add.jpg" width={1040} height={1120} sizes="(max-width: 1160px) 92vw, 680px" alt="Illustration of two partygoers adding a song on a phone, with “add song” and “song added” states floating around them" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div style={{ flex: "1" }}></div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>63 |</p>
          </Page>
        </Spread>
        {/* DJ interface */}
        <Spread aria-labelledby="dj-h">
          <Page tone="dark" style={{ background: "#141414", gap: "24px" }}>
            <RunningHead invert left="Abdulsamad Ajao" center="Project 03.3" right="DJ interface" />
            <SectionTitle n="03" id="dj-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em", color: "#FFFFFF" }} numColor="#FFFFFF">“THE DJ DECIDES”</SectionTitle>
            <p style={{ margin: "0", maxWidth: "62ch", color: "#BDBDB8", fontSize: "15px" }}>A dedicated DJ view filters requests by genre, BPM, key and upvote count, so the next track is a quick call, not a scroll through hundreds of requests.</p>
            <div>
              <Image src="/assets/st-dj.jpg" width={1380} height={800} sizes="(max-width: 1400px) 92vw, 1260px" alt="Soundturf DJ interface: a Dancehall request list sorted by BPM, with columns for BPM, key and upvotes, and approve and delete controls on each song" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px" }}>
              <p className="cap" style={{ margin: "0", color: "#BDBDB8" }}>Genre · BPM · Key · Upvotes</p>
              <p className="cap" style={{ margin: "0", color: "#8A8A85" }}>64 – 65</p>
            </div>
          </Page>
        </Spread>
        {/* Campaign */}
        <Spread aria-labelledby="cp-h">
          <Page tone="grey" style={{ gap: "24px" }}>
            <RunningHead left="Abdulsamad Ajao" center="Project 03.3" right="Launch campaign" />
            <SectionTitle n="04" id="cp-h" style={{ fontSize: "clamp(26px, 3.6vw, 58px)", lineHeight: ".9", letterSpacing: "-.05em" }}>“JOIN THE MOVEMENT”</SectionTitle>
            <p className="small" style={{ margin: "0", maxWidth: "60ch" }}>More than a party: a movement, a community, a cultural home for music lovers. Join the movement. Shape the sound. Own the turf.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
              <div className="cast">
                <Image src="/assets/st-poster-full.jpg" width={900} height={1125} sizes="(max-width: 760px) 92vw, 320px" alt="Campaign poster: “Soundturf is more than just a party” above an illustrated DJ and dancing crowd" style={{ display: "block", width: "100%", height: "auto" }} />
              </div>
              <div className="cast">
                <Image src="/assets/st-add-full.jpg" width={900} height={1125} sizes="(max-width: 760px) 92vw, 320px" alt="Campaign poster: “Sound Turf is an interactive party experience that puts you in control of the music”" style={{ display: "block", width: "100%", height: "auto" }} />
              </div>
              <div className="cast">
                <Image src="/assets/st-phones-full.jpg" width={900} height={1125} sizes="(max-width: 760px) 92vw, 320px" alt="Campaign poster: two phone screens explaining search, genre queues and upvotes" style={{ display: "block", width: "100%", height: "auto" }} />
              </div>
              <div className="cast">
                <Image src="/assets/st-dj-full.jpg" width={900} height={1125} sizes="(max-width: 760px) 92vw, 320px" alt="Campaign poster: the DJ interface filtering songs by genre, BPM, key and upvote count" style={{ display: "block", width: "100%", height: "auto" }} />
              </div>
            </div>
            <p className="cap" style={{ margin: "0", textAlign: "right", color: "#5F5F5C" }}>66 – 67</p>
          </Page>
        </Spread>
        {/* Back */}
        <Spread>
          <Page tone="dark" style={{ background: "linear-gradient(135deg, #0E5A3E 0%, #E8590C 70%, #141414 100%)", gap: "22px", paddingTop: "40px", paddingBottom: "56px" }}>
            <RunningHead invert left="Soundturf" center="" right="68 – 69" />
            <p className="num" style={{ margin: "24px 0 0", color: "#FFFFFF", fontSize: "clamp(34px, 4.6vw, 72px)", lineHeight: ".95" }}>“YOUR MUSIC, YOUR PARTY, YOUR TURF.”</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}><a className="cap" href="https://sound-turf.com/" target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 20px", background: "#FFFFFF", color: "#111", fontSize: "12px" }}>Visit sound-turf.com ↗</a><Link className="cap lnk" href="/#work" style={{ color: "#FFFFFF", borderColor: "#FFFFFF", fontSize: "12px" }}>← Back to Software</Link></div>
          </Page>
        </Spread>
      </main>
    </>
  );
}
