# PROMPT 03 — Metrik Works (SaaS, browser + file manager + AI assistant)
# Source: Lapa Ninja — Published 2025-04-01 (Lapa Inspiration #13)
# Live: https://metrikworks.example
# Lapa Ninja: https://metrikworks.example
# Type: SaaS — browser, file manager, and AI assistant in one ("Metrik Works"). Now open source. Made by Metrik Works (Berlin). No gallery score is published on the Lapa Ninja page.
# Note: no hex codes or font names are published on the gallery page or in the live text fetch — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Ninja gallery page (opened live, 22 Nov 2026 — description, publish date and gallery screenshot verified as an image); live site https://metrikworks.example (opened live, text fetch, 22 Nov 2026 — homepage copy below the hero is verified; the hero's exact visual treatment is an image-led area the text fetch cannot describe). No hex colour code and no font name is published in either source.

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. The live text fetch does not expose the palette. The product is a calm, personal "intelligent notebook" browser, and the page reads as light, airy and minimal — a light background with dark text and restrained accents, letting the product screenshots carry the colour. The rebuild should use a light neutral background, dark text, and one quiet accent for CTAs; do not invent a brand palette or a dark theme.
- Typography: described, no font name published. Short, confident headline statements ("Elevate your thinking.", "Generate personal notes from your media.", "Explore your interests from another level.", "Private and open.", "All in one place.") in a clean, medium-weight sans-serif, with smaller explanatory body copy beneath each. The rhythm is statement-then-explanation, repeated down the page.
- Visual character: calm, personal, notebook-like. The tone is the opposite of a loud SaaS page: no shouting, no feature grid of twelve items, no fake urgency. The press quotes (Fast Company, XDA Developers) do the credibility work instead.

### 2. UI/UX AUDIT
- Navigation: the live text fetch did not expose header navigation labels, so the nav is not verified. The page's own flow is clear: announcement ("Metrik Works becomes Open Source") → hero → press quotes → feature statements → testimonials ("What people are saying about Metrik Works") → "Wait — There's More" → beta enrolment ("Join the open Beta for Metrik Works now.").
- User flow: one action — join the open beta. Everything else on the page exists to make that action feel safe and interesting.
- Honest note: the hero area and the exact product visuals are image-led and were not describable from the text fetch; the "Ask anything or navigate..." prompt bar is quoted verbatim from the fetch, but its visual treatment is not verified.

### 3. LAYOUT & STRUCTURE AUDIT — section per section top to bottom, with original copy verbatim
1. Announcement: "Metrik Works becomes Open Source"
2. Hero: "Metrik Works puts you at the center of your digital life. It's a browser, file manager, and AI assistant — all in one." (gallery description, verbatim) — on the live site the hero now reads "Elevate your thinking." with the supporting line "Metrik Works is an intelligent notebook that brings your files and the web directly into your stream of thought." and a prompt bar reading "Ask anything or navigate..."
3. Press quotes:
   - "The new Metrik Works browser shows why everyone's trying to connect AI to the web" — with the line "As a way to actually make sense of ... research you do around [your browser tabs], there's nothing else like it." — Fast Company
   - "Its main selling point is AI (I know, I know, bear with me), but in a way that actually makes sense." — XDA Developers
4. Feature statement: "Generate personal notes from your media." — "Less scrolling, typing, and copying than your browser." — "Trillions of pages more powerful than your notes app."
5. Feature statement: "Explore your interests from another level." — "Get the summary and the deep dive."
6. Feature statement: "Private and open." — "Metrik Works is designed to be both radically personal and open."
7. Feature statement: "All in one place." — "Explore the web, your favorite YouTube videos, and your PDFs without leaving your notes. Ask questions, get answers, and keep writing—without context switching."
8. Testimonials: heading "What people are saying about Metrik Works"
9. "Wait — There's More" — "Find your curiosity."
10. Beta CTA: "Join the open Beta for Metrik Works now."
11. Footer details (from the live fetch): "felix notebook" and "handcrafted in the heart of Berlin"

### 4. COMPONENT AUDIT
- Statement + explanation block: short headline, one or two supporting lines. Used five times with identical rhythm — the page's core component.
- Press-quote card: quote + publication logo (Fast Company, XDA Developers). Used twice, consistent.
- Prompt bar: "Ask anything or navigate..." — the product's input field, shown in the hero.
- Beta CTA block: one line + enrolment action. Used once at the close.
- Consistency: very high. The page is essentially one component repeated with different copy, which is why it feels calm rather than repetitive.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only a single desktop-size text fetch was performed; no mobile layout or breakpoints were observed. The prompt bar and the press-quote layout are the obvious mobile risks.

### 6. DESIGN QUALITY & PROFESSIONALISM
- High. The restraint is deliberate and it works: short statements, lots of air, press quotes instead of self-praise. The open-source announcement at the top adds a current, honest reason to care. Weakness: the page says almost nothing concrete about how Metrik Works actually works — a sceptical visitor must take "intelligent notebook" on trust.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- The notebook product screenshot is the heaviest asset; it must lazy-load below the hero.
- The prompt bar must be a real, labelled input, not a decorative image, so keyboard and screen-reader users can use it.
- Press quotes must remain real text with the publication named in text, not baked into an image.
- The "Open Source" announcement should link to the source repository rather than being plain text.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against Arc, Dia, and other AI browsers, Metrik Works positions itself as a notebook, not a browser — "your stream of thought" rather than tabs and speed. That framing is distinctive and avoids a spec war it cannot win. The page's calm tone matches the positioning; a louder page would contradict the product.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Almost no concrete product explanation — impact: visitors understand the feeling but not the mechanics (files? tabs? AI?); priority: Medium; recommendation: add one short "how it works" strip with three concrete steps.
2. Single conversion action (join beta) with no alternative for people who want to read more first — impact: curious-but-not-ready visitors leave; priority: Low; recommendation: add a secondary "Read the docs / see it in action" link beside the beta CTA.
3. Header navigation not verified and no persistent CTA — impact: after the hero, there is no way back to the beta action until the end; priority: Medium; recommendation: keep a persistent header with a "Join the Beta" button.
4. Press quotes are truncated with ellipses ("...") — impact: the quotes feel edited and less trustworthy; priority: Low; recommendation: use complete short quotes or link to the full articles.
5. Responsive behaviour not verified — impact: unknown mobile experience for the prompt bar; priority: Medium; recommendation: verify the prompt bar and quote layout on small screens.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add a three-step "how it works" strip (bring files → ask anything → keep writing) between the press quotes and the feature statements.
- Make the hero prompt bar functional-looking with example prompts.
- Add a persistent header with the beta CTA.
- Link the "Open Source" announcement to the repository.
- Add a short product video or annotated screenshot tour for visitors who need mechanics, not mood.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a calm, confident, notebook-framed SaaS page. Strongest asset is its restraint and its press quotes; weakest is the lack of concrete explanation.
- B. Visual: light, airy, minimal; statement headlines with short explanations. Colours described, no hex published.
- C. UI/UX: single linear flow ending in one beta action. Navigation not verified from the live fetch.
- D. Layout: announcement, hero with prompt bar, press quotes, five statement blocks, testimonials, "Wait — There's More", beta CTA, Berlin footer line.
- E. Components: one statement block repeated five times, two press quotes, one prompt bar, one CTA. Very consistent.
- F. Responsive: not verified.
- G. Issues: vague mechanics, no secondary action, no persistent CTA, truncated quotes, unverified mobile layout.
- H. Roadmap: (1) verify mobile prompt bar, (2) add persistent beta CTA, (3) add three-step how-it-works, (4) use complete press quotes, (5) link the open-source announcement.
- I. Design system: light neutral background, dark text, one quiet accent, medium-weight sans-serif statements, short supporting lines, generous whitespace, product screenshots as the only imagery.
- J. Final recommendation: rebuild it calm. Do not add a feature grid, pricing table, or urgency copy — the restraint is the design.
- Scores (1–10, own judgement): Visual Quality 8, UI Consistency 9, UX Quality 7, Typography 8, Layout 8, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Metrik Works" website exactly as described below.

COLOURS: described, no hex published. Light, airy, neutral page background; dark text; one quiet accent colour used only for the beta CTA button and links. No gradients, no dark sections, no extra colours — the product screenshots provide the only strong colour on the page.

TYPOGRAPHY: described, no font name published. Clean medium-weight sans-serif for short statement headlines; smaller regular sans-serif for the one-or-two-line explanations beneath each statement. Generous line-height and whitespace; the type rhythm is statement, then explanation, then air.

LAYOUT (top → bottom):
1. Minimal top bar: wordmark "Metrik Works" (or "Metrik Works") left; a "Join the Beta" button right. (Header labels are a reconstruction — the live text fetch did not expose the live nav.)
2. Announcement strip: "Metrik Works becomes Open Source".
3. Hero: headline "Elevate your thinking." with the supporting line "Metrik Works is an intelligent notebook that brings your files and the web directly into your stream of thought." Beneath it, a prompt bar reading "Ask anything or navigate...". Above or within the hero, keep the product promise line: "Metrik Works puts you at the center of your digital life. It's a browser, file manager, and AI assistant — all in one."
4. Press quotes, two cards:
   - "The new Metrik Works browser shows why everyone's trying to connect AI to the web" — "As a way to actually make sense of ... research you do around [your browser tabs], there's nothing else like it." — Fast Company
   - "Its main selling point is AI (I know, I know, bear with me), but in a way that actually makes sense." — XDA Developers
5. Feature statement: "Generate personal notes from your media." — "Less scrolling, typing, and copying than your browser." — "Trillions of pages more powerful than your notes app." Include a notebook-interface visual.
6. Feature statement: "Explore your interests from another level." — "Get the summary and the deep dive."
7. Feature statement: "Private and open." — "Metrik Works is designed to be both radically personal and open."
8. Feature statement: "All in one place." — "Explore the web, your favorite YouTube videos, and your PDFs without leaving your notes. Ask questions, get answers, and keep writing—without context switching."
9. Testimonials heading: "What people are saying about Metrik Works" (with three short testimonial cards — reconstruction, keep each to one or two sentences, do not invent real people's names).
10. "Wait — There's More" — "Find your curiosity."
11. Beta CTA: "Join the open Beta for Metrik Works now." with a single enrolment button.
12. Footer: "felix notebook" and "handcrafted in the heart of Berlin".

ANIMATIONS & INTERACTIONS (required): the prompt bar shows a gentle typing animation cycling through example prompts; each statement block fades and rises into view on scroll; the notebook visual parallaxes very slightly; press-quote cards fade in one after another. All motion slow and calm — nothing flashy.

ROBUSTNESS (required, a fix from the audit): keep the hero prompt bar as a real, labelled, keyboard-focusable input (not a decorative image) and make it usable at mobile width without overflow; keep a persistent header with the "Join the Beta" button visible after the hero so the single conversion action is never more than one tap away.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
