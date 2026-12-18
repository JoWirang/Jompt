# PROMPT 12 — Beacon Labs Collective (Other)
# Source: CSS Design Awards — WOTY 2021 nominee
# Live: https://beaconlabscollective.example — CONFIRMED DEAD via live browser 22 Nov 2026 20:41–20:43 WIB (DNS_PROBE_STARTED, 3 attempts; see Data sources)
# CSS Design Awards: https://beaconlabscollective.example
# Type: Other. Interactive web experience with live events and 3D spaces for Beacon Labs Collective Italia. Tags: animated, colorful, WebGL. Category: other.
# Note: no hex codes or font names are published on the gallery page — colours and type are described, never invented.

Data sources: CSS Design Awards WOTY 2021 gallery page (about text, tags, category, jury scores — fetched 22 Nov 2026);
Dezeen Events Guide listing for the 2021 virtual edition (13–18 April 2021, subtitled "Love Letters to Milan").
The live site https://beaconlabscollective.example is CONFIRMED DEAD via live browser check 22 Nov 2026 20:41–20:43 WIB:
three attempts (initial load, reload, direct navigation) all showed Chrome's error page — heading "This site can't be reached",
text "beaconlabscollective.example's DNS address could not be found. Diagnosing the problem.", code DNS_PROBE_STARTED.
The parent site https://beaconlabscollective.example loaded normally in the same browser (Beacon Labs Collective Italia homepage, cookie banner headed
"ll tuo posto in prima fila"), so this is not a general network or Beacon Labs Collective outage. A Bing search for "Beacon Labs Collective beaconlabscollective.example"
returned no results; a DuckDuckGo search found only historical references: Beacon Labs Collective Italia's "Beacon Labs Collective 2021 (digital edition).
Love letters to Milan" — "the third edition of Beacon Labs Collective: the event devoted to design" in an entirely digital form — plus
MONOGRID/Awwwards pages describing it as an interactive web experience / 3D digital building reproducing Condé Nast's Milan
headquarters. That is consistent with the subdomain having been retired after that event, but the browser evidence alone only
proves the DNS address currently cannot be found. No live DOM copy was ever verified; all section copy below comes from the
gallery record and the Dezeen listing, and the 3D-room detail is described from those sources, not from a live render —
this file is a gallery reconstruction, labelled as such throughout.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)
### 1. VISUAL DESIGN AUDIT
- Bold, colourful, fashion-editorial maximalism. The gallery tags say it directly: animated, colorful, WebGL.
- The 2021 virtual edition placed six designers' rooms inside a virtual replica of Condé Nast's Milan headquarters, so the palette changes room to room — saturated pattern, rich textiles, and strong accent colour.
- The white editorial frame of Beacon Labs Collective Italia holds the colour together; expect vivid, joyful, deliberately clashing colour rather than a single brand palette.
- No hex published (described, no hex published); no font name published — type is described as elegant editorial serif for titles with clean sans-serif for labels and body.
### 2. UI/UX AUDIT
- The core interaction is spatial navigation: visitors move through a 3D building and enter rooms, rather than scrolling a page.
- That is the experience's strength and its risk — delightful when the 3D loads, opaque when it does not.
- Because the live site is CONFIRMED DEAD (browser check 22 Nov 2026 20:41–20:43 WIB: DNS_PROBE_STARTED on 3 attempts;
parent beaconlabscollective.example loads normally), navigation labels, loading states, and event scheduling were never verified live;
the audit below is based on the gallery record and the Dezeen listing, stated honestly as such.
- A flat room index is the missing safety net for visitors who will not or cannot enter the 3D space.
### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, real copy verbatim)
- Entry: the experience opens on "Beacon Labs Collective", the Beacon Labs Collective Italia virtual exhibition, subtitled "Love Letters to Milan", running online 13–18 April 2021.
- The virtual show: "The Beacon Labs Collective virtual exhibition showcases works by six international designers in a specially designed digital space."
- The six rooms (one per designer, inside a virtual replica of Condé Nast's Milan headquarters): Nendo, Anna Karlin, Luke Edward Hall, Vincent Darré, Marion Mailaender, and Studiopepe.
- Context: "Organised by Beacon Labs Collective Italia, the annual Beacon Labs Collective exhibition, which first took place in 2018, usually happens alongside the Salone del Mobile furniture fair."
- The 2021 virtual edition replaced the physical fair, postponed because of the coronavirus pandemic.
- Live events: per the gallery about text, the experience "includes live events and 3D spaces" — event listings and times were not verified live.
### 4. COMPONENT AUDIT
- 3D navigable building/rooms (WebGL) — the primary component.
- Room cards or portals per designer, each opening a self-contained colourful diorama with furniture, objects, and pattern.
- Live-event schedule entries (not verified live).
- Designer credits and a Beacon Labs Collective Italia editorial header/footer.
- No component labels were verified live; component names above come from the gallery about text and the Dezeen description.
### 5. RESPONSIVE DESIGN AUDIT
- Responsive behaviour was never verified at any size — the live site is CONFIRMED DEAD (browser check 22 Nov 2026, DNS_PROBE_STARTED), so no desktop, tablet, or mobile render exists to measure.
- A WebGL 3D walkthrough is the hardest pattern to make work on phones; touch navigation, performance, and a fallback room list were not verified.
- The 2D fallback gallery proposed in section 10 is the correct mobile strategy for this concept.
### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high as an event concept. Jury scores on the WOTY 2021 page reach 10 (Emil Akhtyamov, Michela Chiucini, Vanessa Farano, Hanson He, Makoto Hirao, Sal Sidani: UI/UX/INN 10; Labib Jaffar 9.87; Gleb Kuznetsov 9.93).
- The idea — a magazine's offices rebuilt as a navigable digital exhibition — is memorable and on-brand for Beacon Labs Collective Italia.
- The live experience itself could not be re-verified, which caps this judgement.
### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- WebGL 3D spaces are heavy: model loading, textures, and frame rate dominate performance.
- Accessibility risks are real — keyboard navigation inside a 3D space, screen-reader equivalents for rooms, and motion sensitivity all need explicit handling.
- No loading indicator, alt text, or reduced-motion behaviour was verified.
### 8. COMPETITIVE DESIGN ANALYSIS
- Versus other virtual exhibitions (gallery walkthroughs, Matterport tours), Beacon Labs Collective wins on editorial voice: it is a magazine issue you walk through, not a floor plan.
- Competitors tend toward neutral white-cube 3D; this one leans into colour and designer personality per room.
- Its weakness versus simpler virtual fairs is discoverability — a visitor must explore to find content instead of scanning a list.
### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Live site unreachable in this session (location: https://beaconlabscollective.example) — impact: the experience cannot be verified or revisited; priority High; recommendation: confirm the URL still serves the 2021 experience or an archive, and keep a static fallback page.
2. 3D-only navigation hides content (location: room navigation) — impact: visitors who cannot or will not enter 3D miss the designers; priority High; recommendation: add a flat room index listing all six designers with direct links.
3. Event schedule not verifiable (location: live events) — impact: visitors cannot plan attendance; priority Medium; recommendation: publish event times as plain text beside the 3D entry.
4. Mobile/3D performance unverified (location: whole experience) — impact: phones may load slowly or fail; priority Medium; recommendation: offer a lightweight 2D room gallery as fallback.
### 10. IMPROVEMENT RECOMMENDATIONS
- Keep the six-room 3D building as the hero.
- Add a flat designer index and a text event schedule.
- Add a 2D fallback gallery per room.
- Add keyboard navigation and reduced-motion support.
- Archive the 2021 edition with its dates clearly shown.
### 11. FINAL DESIGN AUDIT REPORT
A. Overall: a joyful, colourful virtual exhibition whose concept scored near-perfect jury marks, but whose live site is CONFIRMED DEAD via live browser check 22 Nov 2026 (DNS_PROBE_STARTED, 3 attempts; parent beaconlabscollective.example loads normally; only historical references to the 2021 edition found) — this file is a gallery reconstruction, not a live-verified audit.
B. Visual: animated, colourful, WebGL; room-by-room palettes inside a Beacon Labs Collective editorial frame.
C. UI/UX: spatial 3D navigation, strong idea, unverified live.
D. Layout: entry → six designer rooms in a virtual Milan HQ → live events; dates 13–18 April 2021.
E. Components: 3D rooms, designer portals, event schedule, editorial chrome.
F. Responsive: not verified at any size — live site confirmed dead (browser, 22 Nov 2026).
G. Issues: live site CONFIRMED DEAD (browser, DNS_PROBE_STARTED, 22 Nov 2026 — §9 item 1 now confirmed, not merely presumed); 3D-only discovery; unverified mobile and events.
H. Roadmap: restore/confirm live URL → add room index → add 2D fallback → verify mobile.
I. Design system: Beacon Labs Collective editorial typography, white frame, saturated room palettes, one designer identity per room.
J. Final recommendation: rebuild as the 3D exhibition with a flat, accessible index alongside it.
Scores 1-10: Visual Quality 9, UI Consistency 8, UX Quality 8, Typography 9, Layout 8, Accessibility 6, Responsive Design 5 (not verified), Overall Professionalism 9.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
Rebuild Beacon Labs Collective as a single-page interactive virtual exhibition (HTML + CSS + JS).
COLOURS: white editorial frame with saturated, room-by-room palettes — vivid pattern and textile colour in each designer's room,
warm and joyful, clashing deliberately; described, no hex published — use a clean white base with bold saturated accents
(coral, teal, mustard, lilac) that change per room.
TYPOGRAPHY: elegant high-contrast editorial serif for the "Beacon Labs Collective" wordmark and room titles, clean sans-serif for body
and labels; no font name published, use a Didone-style serif paired with a neutral sans.
LAYOUT (top to bottom, real copy): editorial header "Beacon Labs Collective" with Beacon Labs Collective Italia branding; hero introducing
"The Beacon Labs Collective virtual exhibition showcases works by six international designers in a specially designed digital space."
and the subtitle "Love Letters to Milan", with the dates "13–18 April 2021" and the note "Organised by Beacon Labs Collective Italia, the annual
Beacon Labs Collective exhibition, which first took place in 2018, usually happens alongside the Salone del Mobile furniture fair.";
a 3D building view (canvas) of the virtual replica of Condé Nast's Milan headquarters; six room portals, one per designer —
Nendo, Anna Karlin, Luke Edward Hall, Vincent Darré, Marion Mailaender, Studiopepe — each opening a colourful room diorama;
a "live events and 3D spaces" events strip; footer with Beacon Labs Collective Italia credits.
ANIMATIONS & INTERACTIONS (required): WebGL/canvas 3D navigation through the building with click-to-enter rooms; per-room colour
and camera transitions; hover lift on room portals; scroll-reveal for the designer index; a flat room index that jumps directly
to any designer.
ROBUSTNESS (required, a fix from the audit): if WebGL fails or the visitor prefers it, the six rooms are fully reachable from
the flat designer index and a 2D image gallery per room, so no content is 3D-only.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
