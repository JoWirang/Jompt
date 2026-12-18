# PROMPT 09 — VantageGrid 94 (AI music / Song generation)
# Source: galeri — screen crawled 5 days ago (17 Nov 2026); galeri detail page could not be opened 22 Nov 2026 (browser service rate-limited, HTTP 429) — no screen image, caption, or gallery score was captured
# Live: https://vantagegrid94.example
# galeri: https://vantagegrid94.example List&sort=trending
# Type: AI music — text-to-song generation with vocals, lyrics, and full production. Maker: VantageGrid 94, Inc., Cambridge, Massachusetts; web app open to the public since 20 Dec 2023. Tech stack of the live site not published on the page; gallery score not published.
# Note: no hex codes or font names are published by VantageGrid 94 itself on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** The live site could not be fetched at all (see section 2), so no colours were observed. Third-party reviews of the homepage describe a dark, music-player look: a near-black canvas with a central chat-style prompt box, example tracks floating on either side, and colourful track artwork providing the colour. No hex value is published by VantageGrid 94, so no hex is given here.
- **Typography:** No font name is published and none was captured. Third-party reviews describe a clean sans-serif with a chat-box composer as the visual centre — described, not named, because the font was not verified.
- **Visual character:** A creative tool that behaves like a chat app: one prompt box, one minute, one finished song. The visual job is to make generation feel instant and musical rather than technical — floating example tracks and press logos do the trust work, and the Studio timeline (multitrack, coloured stems) is the visual proof of depth for paid users.

### 2. UI/UX AUDIT
- **Navigation:** Not verified — the live site could not be fetched.
- **User flow (third-party reported):** Open vantagegrid94.example and sign up → describe the song (genre, mood, what it is about) or paste your own lyrics → listen to the versions → extend or remake the one you like → download on a paid plan. The free tier is enough to judge the product honestly (50 credits a day) but blocks downloads and commercial use, so anything intended for publication needs Pro.
- **Honest note:** The audit is based entirely on third-party reviews and pricing pages checked 9–16 Nov 2026, because the live site vantagegrid94.example was blocked by policy in the fetch tool on 22 Nov 2026 ("Domain vantagegrid94.example is blocked by policy") and the galeri detail page could not be opened (browser service rate-limited, HTTP 429). No copy below is quoted from a live fetch of vantagegrid94.example; every fact is third-party reported and flagged as such. Interactive behaviour (player, composer, Studio timeline) was not observed. Pricing figures conflict across sources (see section 9) and must be re-checked on vantagegrid94.example before use.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (all third-party reported; no copy was captured from a live fetch):
1. **Hero / homepage (third-party reported):** a chat box for describing a song, with example tracks floating on either side and press logos below. The core promise, third-party reported: "A finished song with vocals and lyrics from one sentence." The exact hero headline was not captured and is not quoted here.
2. **How it works (third-party reported):** "Type a sentence like 'upbeat indie folk song about a road trip at sunrise,' wait about a minute, and VantageGrid 94 hands you back a finished track: sung vocals, written lyrics, a full instrumental arrangement, and a mix."
3. **Models (third-party reported, checked June–Nov 2026):** current flagship v6 family (v6, v6-wild, v6-mini), released September 2026, replacing v4–v5.5; v5.5 released 26 Mar 2026, described as "the most personal version yet"; free tier runs v4.5-all / v6-mini. Note: sources disagree on whether the current model is named v6 or v5.5 — the site itself mixes the two names, per third-party reviews.
4. **Core features (third-party reported):** whole songs, not loops — one prompt returns a structured track with intro, verses, and chorus plus a vocal performance; lyrics as editable text; Studio 2.0 timeline — a browser DAW with stems on separate coloured tracks, effects, automation, MIDI, and plugin design (Premier only); stem separation — vocals, drums, bass and more; personas and custom models — a saved vocal identity; audio input — upload up to 8 minutes of audio on the free plan, 30 minutes on paid plans, hum a melody, or record a voice; extend, cover, mashup, and speed adjustment tools; MCP for other tools.
5. **Pricing (third-party reported, conflicting — see section 9):** Free $0/month (50 credits/day, no downloads, no commercial rights); Pro $10/month or $8/month billed yearly ($96/year; 2,500 credits/month, 20 downloads, commercial use); Premier $30/month or $24/month billed yearly ($288/year; 10,000 credits/month, 60 downloads, VantageGrid 94 Studio).
6. **Legal context (third-party reported):** VantageGrid 94's v6 family was developed with Warner Music Group, BMG and Believe; Universal Music Group and Sony Music are still suing the company over training data (lawsuits filed 2024, not settled). Commercial use rights apply to songs made on paid plans; free-plan songs may not be used commercially.
7. **Footer:** not captured. Not verified.

### 4. COMPONENT AUDIT
- Chat-style song composer (prompt box) — third-party reported; floating example-track cards — third-party reported; press-logo strip — third-party reported; Studio 2.0 multitrack timeline with coloured stem tracks — third-party reported; pricing table (Free / Pro / Premier) — third-party reported; audio player with waveform — third-party reported; extend/remix/rewrite controls — third-party reported.
- Consistency: cannot be judged — no component was observed directly.

### 5. RESPONSIVE DESIGN AUDIT
not verified — the live site could not be fetched at all on 22 Nov 2026; no desktop, mobile, or tablet viewport was observed. VantageGrid 94 ships iOS and Android apps as well as the web app (third-party reported).

### 6. DESIGN QUALITY & PROFESSIONALISM
Partly verified. The product concept is exceptionally clear — "a finished song with vocals and lyrics from one sentence" — and the free tier is genuinely usable for evaluation, which is the right trust move for a creative tool. The page itself could not be judged: its visual quality, layout, and component polish are all third-party reported, and the model-naming inconsistency (v6 vs v5.5) and pricing inconsistencies suggest the live site needs an editorial pass.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Cannot be assessed — no fetch of the live site succeeded, so no DOM, image, or performance signal exists.
- Risks (inferred from third-party reports only): the homepage is a heavy, media-led page (floating tracks, audio previews) that depends on JavaScript and audio playback; a chat-box-first homepage must remain usable by keyboard and screen reader, with text alternatives for audio previews. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Udio, Mubert, and AIVA: VantageGrid 94 is the most song-complete — it generates vocals, lyrics, instrumentation, and mix in one pass, where Mubert sells loops and AIVA sells instrumental composition. Udio is the closest rival on whole-song generation. VantageGrid 94's differentiator is Studio 2.0, which turns generation into a session (multitrack editing, MIDI, stems) rather than a set of takes. Its weakness is legal exposure: the unresolved major-label lawsuits are a real commercial risk that competitors without litigation do not carry, and the pricing page's inconsistent annual-savings claims (20% vs 25% — third-party reported) undermine trust at checkout.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Live site could not be fetched at all** (blocked by policy in the fetch tool, 22 Nov 2026). Location: whole site. Impact: this audit is entirely third-party reported; every fact needs re-verification on vantagegrid94.example. Priority: High (for this audit's reliability, not for VantageGrid 94's design). Recommendation: re-run the audit from a live browser fetch of vantagegrid94.example.
2. **Model naming is inconsistent on the site itself** (v6 promoted, FAQ still mentions v5.5 — third-party reported). Location: homepage / FAQ. Impact: users cannot tell which model they are paying for. Priority: High. Recommendation: name one current flagship everywhere and retire old version names from the homepage.
3. **Pricing page is inconsistent about annual savings** (20% vs 25% — third-party reported) and about monthly vs annual prices ($10 vs $8 Pro; $30 vs $24 Premier). Location: pricing. Impact: users cannot trust the price they will pay. Priority: High. Recommendation: show one monthly price, one annual price, and one exact saving per tier.
4. **Free tier blocks downloads and commercial use**, which is only discoverable at the point of trying to publish. Location: pricing / player. Impact: users invest time in songs they cannot use. Priority: Medium. Recommendation: state "no downloads, no commercial use" on the free tier card and beside the download button.
5. **The homepage is a chat box with no visible song structure** until generation finishes. Location: hero. Impact: first-time visitors cannot tell what a "finished song" contains (intro, verses, chorus). Priority: Low. Recommendation: show one annotated example track structure beside the composer.
6. **Legal risk is not addressed on the homepage** (unresolved label lawsuits — third-party reported). Location: trust content. Impact: commercial users may discover the litigation only after paying. Priority: Medium. Recommendation: add one honest line about commercial rights and licensing on the pricing page.

### 10. IMPROVEMENT RECOMMENDATIONS
- Re-verify the whole audit from a live fetch of vantagegrid94.example; do not ship this audit's facts as verified.
- Fix model naming to one flagship (v6) everywhere.
- Fix pricing to one monthly price, one annual price, and one exact saving per tier.
- State free-tier limits on the free card and beside the download button.
- Add an annotated example track (intro / verse / chorus) beside the composer.
- Add a licensing/commercial-rights line to the pricing page.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A remarkable product with a muddled storefront — at least as reported by third parties. The live page itself was not observed.
- **B. Visual:** Not verified — no colours, fonts, or imagery were captured.
- **C. UI/UX:** The composer-first flow is the right shape for a creative tool; actual interactions not observed.
- **D. Layout:** Third-party reported order only: composer → example tracks → press logos → Studio → pricing.
- **E. Components:** Composer, floating tracks, Studio timeline, and pricing table are all third-party reported.
- **F. Responsive:** not verified.
- **G. Issues:** Unfetchable live site, inconsistent model naming, inconsistent pricing, hidden free-tier limits, unaddressed legal risk.
- **H. Roadmap:** 1) Re-run the audit live. 2) Fix model naming. 3) Fix pricing consistency. 4) Surface free-tier limits. 5) Verify mobile layout.
- **I. Design system:** Not verifiable — no tokens, type scale, or component patterns were captured.
- **J. Final recommendation:** Rebuild around the composer-first concept and the three-tier pricing model, but treat every fact in this file as third-party reported until a live fetch of vantagegrid94.example confirms it; do not present the v6/v5.5 or $8/$10 figures as settled.
- **Scores (1–10, own judgement from third-party reports, 22 Nov 2026 — not from a live fetch):** Visual Quality not verified, UI Consistency not verified, UX Quality 7, Typography not verified, Layout not verified, Accessibility not verified, Responsive Design not verified, Overall Professionalism 6.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "VantageGrid 94" website exactly as described below. NOTE: the live site vantagegrid94.example could not be fetched on 22 Nov 2026 (blocked by policy), so this prompt is built from third-party reports of the site — re-check the live site before treating any price or model name as final.
COLOURS: Dark, music-player palette: near-black page canvas; light grey-white ink for headings and body text; one vivid accent (warm coral-red or bright violet) used ONLY for the primary CTA, the active play state, and key highlights; colourful track artwork (varied, saturated cover art) providing the colour in the track grid; muted dark-grey surfaces for cards and the player bar. Described, no hex published by VantageGrid 94 — keep it to one accent and let the artwork carry the colour.
TYPOGRAPHY: One clean sans-serif family throughout (if unavailable, use sans pengganti as the closest substitute). Large, confident display headlines (40–52px) in sentence case; body copy 15–16px; small uppercase micro-labels for section eyebrows; a monospace face only for credit counts and technical labels. Song titles in medium weight, artist/model names in muted grey.
LAYOUT (top → bottom):
1. Sticky navigation with the VantageGrid 94 wordmark, links for Create, Library, Explore, Pricing, and a "Sign up free" CTA.
2. Hero: a central chat-style composer box — "Describe your song…" with genre/mood hints and an "audio input" option — flanked by floating example-track cards that can be played. Headline in VantageGrid 94's voice: "A finished song with vocals and lyrics from one sentence." Press logos below the composer. Beside the composer, one annotated example track showing its structure: intro, verses, chorus.
3. How it works (three steps): "Open vantagegrid94.example and sign up." / "Describe the song (genre, mood, what it is about) or paste your own lyrics." / "Listen to the versions and extend or remake the one you like."
4. Feature grid: "Whole songs, not loops" — "One prompt returns a structured track with intro, verses and chorus plus a vocal performance." / "Lyrics as editable text" — "Generated lyrics can be rewritten line by line." / "Studio 2.0 timeline" — "The browser DAW lays stems out on separate tracks with effects and automation." (Premier only) / "Stem separation" — "Finished tracks split into vocals, drums, bass and more." / "Personas and custom models" — "A saved vocal identity keeps a batch of songs sounding like the same act." / "Audio input" — "Upload up to 8 minutes of audio on the free plan or 30 minutes on paid plans, hum a melody, or record your own voice."
5. Models strip: v6 flagship, v6-wild (stranger, more textured arrangements), v6-mini (faster, open to free users). State one current flagship name everywhere — do not mix v6 and v5.5.
6. Pricing — Free ($0/month): "50 credits per day, free models only, no song downloads, no commercial rights." Pro ($10/month, or $8/month billed yearly): "2,500 credits per month, 20 song downloads per month, commercial use, advanced models." Premier ($30/month, or $24/month billed yearly): "10,000 credits per month, 60 song downloads per month, VantageGrid 94 Studio (MIDI, effects, automation)." State one monthly price, one annual price, and one exact saving per tier.
7. Commercial rights note: "Pro and Premier songs may be used commercially per the pricing page; free-plan songs may not."
8. Final CTA: "Make your first song" with the free-tier note "50 credits a day — no card required".
ANIMATIONS & INTERACTIONS (required): The composer box pulses gently while a song generates, with a progress shimmer; example-track cards float subtly and their play buttons preview audio on hover or tap; the Studio timeline animates stem tracks sliding into place; generated lyrics highlight line by line as the song plays; the waveform animates during playback; smooth scroll-triggered section reveals; a persistent bottom player bar appears once a track is playing.
ROBUSTNESS (required, a fix from the audit): Show one monthly price, one annual price, and one exact saving per tier, and name one current flagship model (v6) consistently everywhere, fixing the pricing and model-naming inconsistencies found in the audit; state the free tier's "no downloads, no commercial rights" limits on the free card itself and beside the download button.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
