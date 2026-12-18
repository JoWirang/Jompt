# PROMPT 29 — SignalOps Studio (Music Related)
# Source: One Page Love — Published 15 Oct 2026
# Live: https://signalopsstudio.example — LIVE NOT VERIFIED (the live-site fetch on 22 Nov 2026 was refused with a 429 rate-limit after retries, so no live copy could be read; the audit below is based on the One Page Love gallery page and the designer's published case study found via web search, both cited as sources)
# One Page Love: https://signalopsstudio.example
# Type: Music Related (platform where music makers share and distribute their sound). Maker: David McGillivray (Think with Your Eyes). Spotlighted in Love Letter #95.
# Note: no hex codes or font names are published for this site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: the One Page Love gallery page for SignalOps Studio (description, Published 15 Oct 2026, Updated 14 Oct 2026, creator David McGillivray, "We spotlighted this site in Love Letter #95"), plus the designer's published case study (dmcg.co/work/SignalOps Studio, found via web search 22 Nov 2026) describing the product concept: audio-reactive artifacts, Listening Rooms, an Artifact Studio, and a conveyor of curated artifacts. The live site https://signalopsstudio.example was NOT verified: the fetch was refused with a 429 rate-limit, so no live headline, section list, or copy could be read, and no live copy is claimed below. Anything described as live-site copy would be invented and is therefore omitted; the layout in §3 is reconstructed from the gallery description and the case study, and is labelled as such.

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): a sparse white 3D environment containing pixelated sculptures, low-poly objects, and soft neon-coloured light forms (gallery description). The base is white and sparse; colour arrives as soft neon light, not as flat fills. No hex code is published, so no hex is claimed.
- Typography: no font name is published, and no live headline could be read, so no type claim is made beyond the gallery's description of a sparse, minimal presentation. Do not invent a typeface.
- Visual character: a live scroll experience through a white 3D world — pixelated sculptures and low-poly objects floating in soft neon light. The mood is gallery-like and experimental: music discovery as a walk through a sparse digital space, not a feed of tracks.
- Imagery: the 3D environment itself is the imagery — pixelated sculptures, low-poly objects, neon light forms — plus the audio-reactive artifacts themselves, which are self-contained interactive objects that respond to the music they contain (case study).

### 2. UI/UX AUDIT
- Navigation: not verified — the live site could not be fetched, so no nav labels are claimed. The product concept (case study) is: a homepage with a continuous conveyor of curated artifacts as the entry point for discovering music; every user gets a Listening Room (a blank canvas arranged freely); an Artifact Studio is where each artifact is created and customised.
- User flow (from the case study, not from a live fetch): discover music on the conveyor → open an artifact (an interactive object that reacts to its music) → arrange artifacts in your own Listening Room → create your own in the Artifact Studio. The emphasis is on the artifacts, not on a conventional feed of tracks.
- What did not render / was not verified: the entire live site — headlines, sections, navigation, audio behaviour, signup flow, and all copy. The 3D scroll experience, the conveyor, the Listening Room and the Artifact Studio were not observed live; they are described from the gallery and case-study text only.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom — reconstructed from the gallery description and the designer's case study, NOT from a live fetch; no live copy is claimed)
1. Hero / entry: a live scroll experience moving through a sparse white 3D environment with pixelated sculptures, low-poly objects and soft neon-coloured light forms (gallery description). No headline copy is claimed.
2. Conveyor of curated artifacts: "The homepage features a continuous conveyor of curated artifacts, serving as an entry point for discovering music across the platform." (case study). The emphasis is on the artifacts themselves, "creating a more visual and exploratory way to discover what people are making, rather than navigating a conventional feed of tracks."
3. Artifacts: "Each artifact is a self-contained, interactive object that responds to the music it contains." (case study). Fragments, loops, experiments and finished tracks all have a place — "without having to package everything as a finished release."
4. Listening Room: "Every user gets a Listening Room, essentially a blank canvas that can be arranged however they like." (case study).
5. Artifact Studio: "The Artifact Studio is where each piece is created and customized." (case study).
6. Product positioning (case study): "SignalOps Studio is a space for people making music to share what they're working on, without having to package everything as a finished release. Fragments, loops, experiments and finished tracks all have a place." "Inspired by the freedom and individual expression of the early web, SignalOps Studio lets users create customizable, audio-reactive artifacts and arrange them freely in their own Listening Room." The product was "conceived, designed and built in-house under Think with Your Eyes, the Design Office's incubator for independent projects."

### 4. COMPONENT AUDIT
- (From gallery + case study only; not verified live.) A continuous conveyor of curated artifacts, audio-reactive artifact objects, a Listening Room canvas, and an Artifact Studio customiser. Consistency cannot be judged from the live site because it was not fetched; the concept is consistent — everything is an artifact, and discovery, listening and creation all happen through artifacts.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. The live site could not be fetched at any viewport, and no mobile or tablet layout was checked.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Cannot be fully judged: the live site was not verified. On the strength of the concept alone it is distinctive — a 3D scroll experience and audio-reactive artifacts are a genuinely different answer to music discovery, and the "fragments, loops, experiments" positioning is honest about how music makers actually work. The risk is the one the gallery description implies: a 3D scroll experience can be heavy, fragile, and hard to navigate, and none of that could be checked.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: a live 3D scroll experience with audio-reactive objects is inherently heavy; actual load time was not measured and the live site was not fetched, so no performance number is claimed.
- Accessibility: risks, not verified as failures — a 3D scroll experience needs a non-3D fallback and a reduced-motion path; audio-reactive objects must not autoplay sound; a white 3D environment with soft neon light forms may have low-contrast text; keyboard navigation through a conveyor is an open question. None of these could be verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against streaming and sharing platforms (SoundCloud, Bandcamp, Audius), SignalOps Studio wins on concept: it is built for unfinished work (fragments, loops, experiments), not finished releases, and discovery is spatial and visual rather than feed-based. It loses on the things those platforms prove on their home pages — catalogue size, artists, playback — none of which could be verified here. Against other experimental music sites it is more product than art piece (Listening Rooms and an Artifact Studio are real tools), but the balance between art and usability could not be checked live.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Live verification. Impact: the live site could not be fetched (429 rate-limit), so every claim in this audit except the gallery description and case-study quotes is unverified. Priority: High. Recommendation: re-fetch https://signalopsstudio.example in a browser and re-audit the live copy, sections and navigation before building from this prompt.
2. Location: 3D scroll experience. Impact: if the 3D environment fails or is heavy, the entire first impression disappears and there may be no fallback content. Priority: High. Recommendation: ship a complete static fallback (conveyor + artifacts as plain cards) that reads fully with WebGL and JavaScript disabled.
3. Location: Audio autoplay. Impact: audio-reactive artifacts imply sound; if any audio plays without a user gesture, the experience is hostile. Priority: High. Recommendation: all audio starts only on user interaction, with a visible mute control.
4. Location: Navigation / discoverability. Impact: a conveyor is a poor way to find a specific artist or track; without search or categories, discovery is only browsing. Priority: Medium. Recommendation: add search and a simple browse filter — only if the real product has them; do not invent features.
5. Location: Reduced motion. Impact: a continuous conveyor and a 3D scroll experience are motion-heavy by definition. Priority: Medium. Recommendation: add a `prefers-reduced-motion` path that stops the conveyor and the scroll choreography.
6. Location: Responsive. Impact: unverified at every viewport; a 3D environment is the riskiest element on mobile. Priority: Medium. Recommendation: verify at 390 px before calling the rebuild done.

### 10. IMPROVEMENT RECOMMENDATIONS
- Re-fetch the live site in a browser and re-audit before building; treat this prompt as concept-accurate but copy-unverified.
- Build a full static fallback for the 3D experience (conveyor and artifacts as plain cards).
- Gate all audio behind user interaction with a visible mute control.
- Add a reduced-motion path for the conveyor and scroll experience.
- Verify mobile at 390 px.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a distinctive experimental music platform whose concept is well documented but whose live site could not be verified — this audit is honest about that limit.
- B. Visual: sparse white 3D environment, pixelated sculptures, low-poly objects, soft neon-coloured light forms (described, no hex published); no typeface published.
- C. UI/UX: concept flow is conveyor → artifact → Listening Room → Artifact Studio; live navigation and copy not verified.
- D. Layout (reconstructed, not live-verified): 3D scroll hero → conveyor of curated artifacts → artifacts → Listening Room → Artifact Studio.
- E. Components: conveyor, audio-reactive artifacts, Listening Room canvas, Artifact Studio — all from the case study, none verified live.
- F. Responsive: not verified (see §5).
- G. Issues: live site unverified (High), 3D fragility (High), audio autoplay risk (High), no verified search (Medium), unverified mobile (Medium), reduced-motion need (Medium).
- H. Roadmap: (1) re-fetch live site in browser, (2) static fallback, (3) audio gating, (4) reduced motion, (5) verify mobile.
- I. Design system: sparse white, soft neon light (no hex published); no typeface published; pixelated/low-poly 3D objects as the visual language.
- J. Final recommendation: do NOT build from this prompt as a faithful copy — re-verify the live site first. If building from the concept, rebuild the conveyor/artifact/Listening Room/Studio structure with a full static fallback.
- Scores (auditor's own, 1–10): Visual Quality 7 (concept only — live site unverified), UI Consistency 6 (unverified), UX Quality 6 (unverified), Typography 5 (unverified — no typeface or headline could be read), Layout 6 (reconstructed), Accessibility 5 (unverified), Responsive Design 5 (unverified — scored low because it was not checked, not because it is known to fail), Overall Professionalism 6 (unverified).

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "SignalOps Studio" website exactly as described below.

IMPORTANT: the live site could not be verified (the fetch was refused with a 429 rate-limit), so this prompt rebuilds the documented concept — the gallery description and the designer's published case study — and contains NO invented live copy. Where the original headline copy is unknown, use the case-study positioning lines given below, which are real published copy from the designer. Do not invent additional headlines.

COLOURS: Sparse white 3D environment with soft neon-coloured light forms as the only colour — white base, dark text, and soft neon light (pink, cyan, violet glows) used sparingly as light, not as flat fills. No hex code is published for this site — use white, near-black text, and soft neon glows; do not invent or claim a published hex. No other colours.

TYPOGRAPHY: No font name is published for this site — do not invent one. Use a clean, minimal, understated face; headlines short and sparse to match the white 3D environment.

LAYOUT (top → bottom):
1. Hero: a live scroll experience moving through a sparse white 3D environment containing pixelated sculptures, low-poly objects, and soft neon-coloured light forms. Positioning line (from the designer's case study): "SignalOps Studio is a space for people making music to share what they're working on, without having to package everything as a finished release. Fragments, loops, experiments and finished tracks all have a place."
2. Conveyor of curated artifacts: a continuous horizontal conveyor of artifact cards, as the entry point for discovering music. Copy (from the case study): "The homepage features a continuous conveyor of curated artifacts, serving as an entry point for discovering music across the platform." and "The emphasis is on the artifacts themselves, creating a more visual and exploratory way to discover what people are making, rather than navigating a conventional feed of tracks."
3. Artifacts: a section explaining that each artifact is a self-contained, interactive object that responds to the music it contains. Copy: "Each artifact is a self-contained, interactive object that responds to the music it contains."
4. Listening Room: a section presenting the Listening Room as a blank canvas. Copy: "Every user gets a Listening Room, essentially a blank canvas that can be arranged however they like." and "Inspired by the freedom and individual expression of the early web, SignalOps Studio lets users create customizable, audio-reactive artifacts and arrange them freely in their own Listening Room."
5. Artifact Studio: a section presenting the Artifact Studio. Copy: "The Artifact Studio is where each piece is created and customized."
6. Footer: credit line "SignalOps Studio — conceived, designed and built in-house under Think with Your Eyes." Do not add links, prices, or copy beyond this.

ANIMATIONS & INTERACTIONS (required): the 3D environment scrolls slowly as the visitor scrolls (scroll-driven camera movement through the white space); the conveyor of artifacts moves continuously and pauses on hover; each artifact object pulses and reacts visually to its music when played; pixelated sculptures rotate very slowly; sections fade in on scroll.

ROBUSTNESS (required, a fix from the audit): the page MUST render fully as a static site with WebGL and JavaScript disabled — the conveyor and artifacts must appear as plain cards with all copy readable, and no section may depend on the 3D environment. No audio may autoplay; every artifact plays sound only on click, with a visible mute control. Add a `prefers-reduced-motion` path that stops the conveyor, the scroll choreography and the sculpture rotation. Ensure the conveyor stacks into a vertical list at 390 px width.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
