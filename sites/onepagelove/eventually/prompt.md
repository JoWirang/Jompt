# PROMPT 25 — Vespera 940 (Landing Page)
# Source: One Page Love — gallery date and type NOT VERIFIED (the One Page Love detail-page fetch on 22 Nov 2026 returned unrelated Carrd Templates content instead of the Vespera 940 entry, so no gallery date, category, typeface or style could be verified from the gallery)
# Live: https://vespera940.example
# One Page Love: https://vespera940.example
# Type: not verified in the gallery. The live site is a landing page for a small Chrome extension that emails the user their saved tweets (bookmarks) to revisit. Price shown in the live fetch metadata: $4.08 to $7.
# Note: no hex codes or font names are published for this site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://vespera940.example fetched 22 Nov 2026 (full text/DOM fetch, 20 lines; the page is image-led — small photos of balloons and a "save" image — which could not be visually inspected from text alone). The One Page Love gallery page could NOT be verified: the fetch returned a Carrd Templates listing page, so gallery date, type, style and description are all recorded as not verified. The live site rendered and was verified live on 22 Nov 2026.

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): not verifiable from the text fetch — the page is image-led (photos including balloons and a "save" image) and no colour description was published by the gallery, which could not be verified. No hex code is published, so no hex is claimed. The tone of the copy is calm and gentle ("a calm, daily email you'll actually read"), which suggests a soft, light visual treatment, but that is an inference from copy tone, not a verified visual fact.
- Typography: no font name is published. The headline is conversational and plain-spoken, set as a short paragraph rather than a shouty display line. Body copy is small and direct.
- Visual character: tiny, calm, anti-doomscroll — a "tiny browser extension" with a deliberately small promise. The imagery is whimsical (balloon photos) rather than product screenshots.
- Imagery: small photos — a "save" image and balloon photos (bbaalloonn.jpg and three numbered variants) — used as light illustration around the copy rather than as a product demo.

### 2. UI/UX AUDIT
- Navigation: the text fetch shows no nav bar; the page is a single short landing page with footer links "Contact", "Privacy policy", "Terms of service" and a "Chrome Web Store" link. No nav labels were invented.
- User flow: one idea, one action — read the pitch ("Bet you have hundreds of saved tweets") → download the Chrome extension. Two download links point to the Chrome Web Store ("Download Chrome Extension", "Download the extension").
- What did not render / was not verified: the images, the visual layout, the extension itself, and the Chrome Web Store listing were not observed. The exact price model ($4.08 to $7 in fetch metadata) is not explained in the visible copy, so it is reported as metadata, not as page copy.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, home page)
1. Hero: "Vespera 940 | Revisit your saved tweets". Copy: "Bet you have hundreds of saved tweets. Use Vespera 940 to actually revisit them. A tiny browser extension that emails you the tweets you meant to come back to, but never did." Link: "Download Chrome Extension".
2. Value strip: "5 bookmarks worth revisiting" (a sample count line).
3. Explanation: "Vespera 940 — A few things you saved and meant to come back to. now" followed by "Vespera 940 turns your dusty pile of saved tweets into a calm, daily email you'll actually read. Instead of doom-scrolling to "catch up," you get a handful of past gems — snackable, timed, in your inbox. No dashboards, no complicated filters — one click to sync bookmarks, one email at a time to revisit them. Your personal assistant that helps you catch up, Vespera 940."
4. Second CTA: "Download the extension". Note: "Available on the Chrome Web Store." Link: "Chrome Web Store".
5. Footer: "Contact", "Privacy policy", "Terms of service", "Crafted for people with overflowing bookmark folders ©2026 Vespera 940".

### 4. COMPONENT AUDIT
- Hero with conversational headline, a sample-count line ("5 bookmarks worth revisiting"), an explanation paragraph, two Chrome Web Store download buttons, and a minimal footer with three links and a sign-off line. Consistency: strong — one voice, one action, no extra sections. The page is unusually short, which is the point.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Good for what it is: a tiny product with a tiny page. The copy is the design — "dusty pile of saved tweets", "snackable, timed, in your inbox", "Crafted for people with overflowing bookmark folders" — and the restraint (no dashboard screenshots, no feature grid, no pricing table) matches the promise of calm. The risk is that the page is so minimal it gives a sceptical visitor almost nothing to verify.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: a tiny page with a handful of small images should be very light; actual load time was not measured, so no performance number is claimed.
- Accessibility: risks, not verified as failures — the images need alt text (the fetch shows image filenames, not alt text); the sample-count line and the word "now" in the explanation read oddly out of context and may confuse screen-reader users if they are fragments of an animated sentence.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against bookmark managers and read-it-later apps (Pocket, Raindrop, mymind), Vespera 940 wins on narrowness: it does exactly one thing (email you old bookmarks) and says so in two sentences. It loses on proof: no screenshot, no sample email, no testimonial, so trust rests entirely on the Chrome Web Store listing, which is not on the page. Against other tiny-extension landing pages it is above average on copy and below average on demonstration.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Proof / demonstration. Impact: there is no sample email, no screenshot, and no testimonial — a visitor cannot see what the daily email looks like before installing. Priority: High. Recommendation: add one static sample-email mockup (real copy, clearly labelled as a sample) above the second CTA.
2. Location: Pricing. Impact: fetch metadata lists a price of $4.08 to $7, but the page copy never mentions price, so a visitor cannot tell whether the extension is free, paid, or freemium. Priority: High. Recommendation: state the real price model in one line near the download button — verify the model first; do not invent it.
3. Location: Gallery verification. Impact: the One Page Love entry could not be verified (the detail-page fetch returned unrelated content), so gallery date, type and style are unknown. Priority: Low (documentation, not design). Recommendation: re-check the gallery entry later; do not invent a date or type.
4. Location: Sample-count line. Impact: "5 bookmarks worth revisiting" and the stray word "now" in the explanation read as fragments of an animated sentence and are confusing in static text. Priority: Medium. Recommendation: make the animated sentence read complete in its static state too.
5. Location: Trust / footer. Impact: the footer has only Contact, Privacy and Terms; there is no author, no "made by", and no social proof. Priority: Low. Recommendation: add one line naming the maker if the real maker is known; do not invent a name.
6. Location: Responsive. Impact: unverified at mobile/tablet sizes. Priority: Medium. Recommendation: verify the hero and images stack cleanly at 390 px.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add one static sample-email mockup with real copy, labelled as a sample.
- State the verified price model in one line near the download button.
- Make the animated hero sentence complete in its static state.
- Re-check the One Page Love gallery entry later; keep date/type as not verified until then.
- Verify mobile stacking at 390 px and add alt text to the balloon/save images.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a charming, extremely minimal landing page for a tiny extension; the copy is excellent, demonstration and pricing clarity are the gaps.
- B. Visual: image-led with balloon and "save" photos; colours and typeface not verifiable from the fetch (described, no hex published, no font name published).
- C. UI/UX: one idea, one action (download from the Chrome Web Store); no nav bar; minimal footer.
- D. Layout: hero → sample-count line → explanation → second CTA → footer.
- E. Components: consistent single-voice copy, two download buttons, three footer links; the fragmented animated sentence is the only consistency blemish.
- F. Responsive: not verified (see §5).
- G. Issues: no sample email (High), no price in copy (High), fragmented animated sentence (Medium), unverified mobile (Medium), thin footer trust (Low), gallery unverified (Low).
- H. Roadmap: (1) sample-email mockup, (2) price line, (3) fix animated sentence static state, (4) verify mobile, (5) alt text.
- I. Design system: light, calm, conversational; colours and typeface not verified (no hex, no font name published); small photos as the only imagery.
- J. Final recommendation: rebuild as a faithful single-page landing page; keep it short and calm, and add only a sample-email mockup and a verified price line — nothing else.
- Scores (auditor's own, 1–10): Visual Quality 6 (limited verifiable visual evidence), UI Consistency 8, UX Quality 7, Typography 7, Layout 7, Accessibility 6, Responsive Design 5 (unverified — scored low because it was not checked, not because it is known to fail), Overall Professionalism 7.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Vespera 940" website exactly as described below.

COLOURS: Light, calm, soft palette to match the gentle copy — a white/very light background with dark text. No hex code is published for this site — use white and near-black text with one soft, muted accent only for the download button; do not invent or claim a published hex. No other colours.

TYPOGRAPHY: No font name is published for this site — do not invent one. Use a plain, friendly, conversational face; the headline reads as a short paragraph, not a display shout. Body copy is small and direct.

LAYOUT (top → bottom):
1. Hero: title "Vespera 940 | Revisit your saved tweets". Copy: "Bet you have hundreds of saved tweets. Use Vespera 940 to actually revisit them. A tiny browser extension that emails you the tweets you meant to come back to, but never did." Link button: "Download Chrome Extension". Include small whimsical photos (balloons and a "save" image) as light illustration around the copy.
2. Sample-count line: "5 bookmarks worth revisiting".
3. Explanation: heading "Vespera 940 — A few things you saved and meant to come back to." Copy: "Vespera 940 turns your dusty pile of saved tweets into a calm, daily email you'll actually read. Instead of doom-scrolling to "catch up," you get a handful of past gems — snackable, timed, in your inbox. No dashboards, no complicated filters — one click to sync bookmarks, one email at a time to revisit them. Your personal assistant that helps you catch up, Vespera 940."
4. Second CTA: button "Download the extension". Note: "Available on the Chrome Web Store." Link: "Chrome Web Store".
5. Footer: links "Contact", "Privacy policy", "Terms of service", and the line "Crafted for people with overflowing bookmark folders ©2026 Vespera 940".

ANIMATIONS & INTERACTIONS (required): the hero sentence animates gently word by word on load, but must read complete in its static state; the balloon photos drift very slowly upward; sections fade in on scroll; download buttons have a gentle hover lift.

ROBUSTNESS (required, a fix from the audit): the hero sentence MUST read complete with JavaScript disabled — no missing words, no stray fragments. Every image needs alt text. Add a `prefers-reduced-motion` path that stops the balloon drift and word animation. Ensure the hero and images stack cleanly at 390 px width.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
