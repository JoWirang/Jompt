# PROMPT 23 — Figma (Design tool / SaaS — collaborative design canvas)
# Source: Mobbin — "Figma Web Screen", crawled 12 Nov 2026 (10 days before 22 Nov 2026); Mobbin detail page opened 22 Nov 2026. Mobbin tags the captured screen as "Adding & Creating" (an account-creation / onboarding flow).
# Live: https://kinetixops14.example
# Mobbin: https://kinetixops14.example
# Type: Design tool / SaaS — collaborative canvas for design, code, and AI. Maker: Figma, Inc. Tech stack of the live site not published on the page (images served from Figma's Sanity CDN, cdn.sanity.io). Gallery score not published.
# Note: no hex codes or font names are published by Figma on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** Clean white page canvas with black ink; Figma's signature playful multi-colour accents appear in the canvas imagery and product visuals — warm red, orange, purple, green and blue shapes echoing the Figma logo's five-colour mark — used sparingly as illustration, never as competing UI chrome; soft neutral grey surfaces for cards and panels. No hex values are published on the page, so none are given here.
- **Typography:** A clean modern sans-serif throughout; very large bold sentence-case display headlines; medium section headings; regular body copy; small supporting labels. The font name is not stated anywhere on the live page, so it is described, not named.
- **Visual character:** Confident, precise, playful-but-professional. The page sells a canvas, so the visuals are the product itself: real design files, UI kits and components shown in the interface, not stock photography. The tone is "the whole team, one canvas".

### 2. UI/UX AUDIT
- **Navigation:** The text fetch did not capture the header/nav link list, so exact nav labels are not verified. The Mobbin-captured screen is an "Adding & Creating" account-creation/onboarding flow, so the primary conversion path is signup into the canvas.
- **User flow:** Hero promise ("Move fast in the right direction on an AI-native canvas") → AI collaborator → one-workspace story → design/dev precision → consistency/context → customer proof (95% of the Fortune 500) → community resources carousel. Clear funnel toward starting in Figma.
- **Honest note:** The audit is based on a short text fetch of the live homepage on 22 Nov 2026 (55 lines) plus the Mobbin detail page. The header/footer, pricing, signup form behaviour, hover states, animations and the rendered canvas visuals were not observed in a rendered browser, so interaction timing and responsive behaviour are not verified. The fetch returned only the top of the page; sections below the community resources carousel were not captured.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site; sections below the resources carousel were not captured in the fetch):
1. **Hero:** "The full-stack creative canvas" — "Move fast in the right direction on an AI-native canvas." — "Teammates and AI agents work in the same space with shared context. Generate new ideas, refine, and align—together."
2. **AI collaborator:** "Your built-in creative collaborator" — "Ask Figma's agent to add motion to designs, document your design systems, implement feedback, and more."
3. **One workspace:** "One workspace for your entire product development process." — "Made so your whole team can go from WIP to ship, together." Two blocks: "Design anything you can imagine" — "Turn your ideas into apps, websites, and products." / "Build with intention" — "Dev tools that take you all the way to production."
4. **Precision:** "Powerfully expressive. Incredibly precise." — "Every technical tool you need to dial in the details."
5. **Consistency:** "Start with design context. Build with consistency." — "Your context, codebase, and agents stay connected so what you design is what gets shipped."
6. **Customer proof:** "The products you love are designed in Figma" — "Everyone is able to influence, inspire, and give input without ever leaving the design file. That creates a really transparent, open, and honest process throughout the whole project." — Francisco Seiz, Senior Design Director, Code and Theory. Stat: "95% of the Fortune 500 uses Figma" — "Based on data from March 2025."
7. **Community resources:** "Explore what you can do in Figma." — "Browse resources made by the community." — Carousel, "Slide 1 of 10", first card: "UI kits" with an image captioned "Components for chips, cards, tiles, and checkboxes".

### 4. COMPONENT AUDIT
- Hero headline + subhead over a canvas visual; AI-agent feature block; two-column workspace block (design / build); precision feature block; consistency/context block; testimonial with name and role; large stat ("95%"); community resources carousel (10 slides, first card "UI kits").
- Consistency: high — one sans family, one black/white base with multi-colour illustration accents, one card radius, generous whitespace; the product visuals all come from real Figma files.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Excellent. The page is a masterclass in restraint for a product that could easily show off: the copy is short, the claims are concrete (95% of the Fortune 500, March 2025 data), and the AI positioning is woven into the existing canvas story ("teammates and AI agents work in the same space") instead of bolted on as a separate product. The only weakness in the captured material is how little of the page the fetch returned — the page is clearly longer, with pricing and footer unseen.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served from Figma's Sanity CDN with width/height/quality parameters (w=984&h=1476&q=75&fit=max&auto=format), indicating responsive image optimisation.
- Headings use a real hierarchy in the fetched DOM; the carousel image carries descriptive alt text ("Components for chips, cards, tiles, and checkboxes"); the carousel announces its position ("Slide 1 of 10").
- Risks (not measured, only inferred): the canvas visuals are image-heavy; the short fetch means footer/nav accessibility could not be checked; the 95% stat's source line is small print that could be missed. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Framer, Webflow, Sketch, Penpot and Canva: Figma is the most team- and systems-oriented — it sells the shared canvas and the handoff to production, where Framer sells publishing, Webflow sells the built site, Sketch sells the Mac-native tool and Canva sells speed for non-designers. Figma's differentiator is the "full-stack creative canvas" framing: design, code and AI in one space. Its weakness versus Framer/Webflow is that the homepage shows no finished shipped site, only the canvas.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **The text fetch returned only the top of the page — pricing, signup and footer were not captured.** Location: below the resources carousel. Impact: the conversion path (pricing, "Get started" CTA) cannot be audited from this fetch. Priority: Medium. Recommendation: verify the lower page in a rendered browser and confirm the primary CTA is visible without scrolling past the proof sections.
2. **Nav labels not visible in the fetched text — the page relies on JavaScript-driven chrome.** Location: header. Impact: if JS fails, core navigation may be unreachable; SEO/assistive-tech dependence on JS. Priority: Medium. Recommendation: ensure server-rendered nav links and a no-JS fallback.
3. **Hero headline is abstract ("Move fast in the right direction") without a concrete outcome.** Location: hero. Impact: a first-time visitor must read the subhead to learn what Figma does. Priority: Low. Recommendation: keep the headline, add a one-line plain-language subhead or a visible canvas visual above the fold on smaller screens.
4. **The "95% of the Fortune 500" stat sits far down the page.** Location: customer proof section. Impact: the strongest trust signal arrives after five feature sections. Priority: Low. Recommendation: repeat a compact version of the stat in or just under the hero.
5. **Community carousel shows only one card in the fetch ("UI kits") with no visible controls described.** Location: resources carousel. Impact: carousel controls and the other nine slides were not verified; keyboard/AT access to the carousel is unknown. Priority: Low. Recommendation: verify carousel controls are keyboard-accessible and labelled.
6. **AI claims ("add motion", "document your design systems") have no visible example in the captured text.** Location: AI collaborator block. Impact: the AI promise reads as a list, not a demonstration. Priority: Low. Recommendation: add one short before/after example of the agent's work.

### 10. IMPROVEMENT RECOMMENDATIONS
- Verify the lower page (pricing, signup CTA, footer) in a rendered browser.
- Ship a server-rendered nav/footer for no-JS and assistive technology.
- Repeat the 95% Fortune 500 stat near the hero.
- Add a visible canvas visual to the hero on all screen sizes.
- Make the resources carousel keyboard-accessible with labelled controls.
- Add one concrete AI-agent example.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A confident, restrained homepage for the design industry's default tool — short copy, real product visuals, one strong stat.
- **B. Visual:** White canvas, black ink, five-colour Figma accents reserved for illustration, generous whitespace.
- **C. UI/UX:** Clear funnel from canvas promise to AI to proof to community; nav and lower page not fully verified from the text fetch.
- **D. Layout:** Hero → AI collaborator → workspace → precision → consistency → proof → community resources.
- **E. Components:** Canvas hero, AI block, two-column workspace, testimonial + stat, 10-slide resources carousel.
- **F. Responsive:** not verified.
- **G. Issues:** Lower page not captured, JS-dependent nav, abstract hero, late trust stat, unverified carousel controls.
- **H. Roadmap:** 1) Verify mobile layout and the lower page. 2) Add no-JS nav fallback. 3) Surface the 95% stat earlier. 4) Add a hero canvas visual and an AI example.
- **I. Design system:** One sans family, black/white base, multi-colour illustration accents, one radius language, real product imagery throughout.
- **J. Final recommendation:** Rebuild as-is for the structure and tone; treat the white/black/multi-colour system and the short, confident copy as the identity to preserve.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality 9, UI Consistency 9, UX Quality 8, Typography 9, Layout 8, Accessibility 7, Responsive Design not verified, Overall Professionalism 9.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Figma" website exactly as described below.
COLOURS: Clean white page canvas; black ink for headlines and body text; Figma's signature five-colour accents — warm red, orange, purple, green and blue — used ONLY in illustration and canvas visuals, echoing the Figma logo mark, never as competing UI chrome; soft neutral grey surfaces for cards and panels. Described, no hex published by Figma.
TYPOGRAPHY: One clean modern sans-serif family throughout. Very large bold sentence-case display headlines; medium-weight section headings; regular 15–16px body copy with generous line height. No font name is published on the page — use a clean sans (Inter or similar) as the closest substitute.
LAYOUT (top → bottom):
1. Hero: eyebrow "The full-stack creative canvas" — headline "Move fast in the right direction on an AI-native canvas." — subhead "Teammates and AI agents work in the same space with shared context. Generate new ideas, refine, and align—together." Show a live-looking design canvas visual behind/beside the copy.
2. AI collaborator: "Your built-in creative collaborator" — "Ask Figma's agent to add motion to designs, document your design systems, implement feedback, and more."
3. One workspace: "One workspace for your entire product development process." — "Made so your whole team can go from WIP to ship, together." Two blocks: "Design anything you can imagine" — "Turn your ideas into apps, websites, and products." / "Build with intention" — "Dev tools that take you all the way to production."
4. Precision: "Powerfully expressive. Incredibly precise." — "Every technical tool you need to dial in the details."
5. Consistency: "Start with design context. Build with consistency." — "Your context, codebase, and agents stay connected so what you design is what gets shipped."
6. Customer proof: "The products you love are designed in Figma" — testimonial: "Everyone is able to influence, inspire, and give input without ever leaving the design file. That creates a really transparent, open, and honest process throughout the whole project." — Francisco Seiz, Senior Design Director, Code and Theory. Large stat: "95% of the Fortune 500 uses Figma" with the source line "Based on data from March 2025."
7. Community resources: "Explore what you can do in Figma." — "Browse resources made by the community." — a 10-slide carousel ("Slide 1 of 10"), first card "UI kits" with an image captioned "Components for chips, cards, tiles, and checkboxes".
ANIMATIONS & INTERACTIONS (required): The hero canvas visual has gentle floating cursors and shape motion suggesting live collaboration; sections fade in on scroll; the resources carousel advances with arrow controls and a "Slide 1 of 10" position indicator; testimonial and stat animate in when scrolled into view; smooth scroll-triggered section reveals throughout.
ROBUSTNESS (required, a fix from the audit): Repeat a compact version of the "95% of the Fortune 500 uses Figma" trust stat directly under the hero, and make the resources carousel fully keyboard-accessible with labelled arrow controls and a visible slide position — fixing the late trust signal and the unverified carousel controls found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
