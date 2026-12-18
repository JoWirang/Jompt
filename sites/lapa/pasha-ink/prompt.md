# PROMPT 19 — Maren Lind 90 (Portfolio / Studio — tattoo artistry)
# Source: Design gallery — Published 2025-02-11 (gallery feature #11)
# Live: https://marenlind90.example
# Design gallery: https://marenlind90.example
# Type: Portfolio / Studio (tattoo artistry). Tech: a no-code site builder (images served from the builder's image CDN). Gallery description: "Explore exceptional tattoo artistry and creativity. Discover unique designs, client stories, and expert advice, all in one place."
# Note: no hex codes or font names are published — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://marenlind90.example fetched 22 Nov 2026 (full text/DOM via browser text fetch, verified live) plus the design gallery page (description, published date). The live site rendered and was verified live on 22 Nov 2026. Motion, hover states, and the showreel video could not be observed from a text fetch; claims about them are marked as inferred from the DOM structure and file names.

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. The site is a monochrome, black-and-white system: near-black backgrounds and dark photographic fields with white type, built around black-and-grey tattoo photography. The one deliberate break is selective colour — the "REALISM, INTERRUPTED." section states the work uses a "monochrome foundation" with "selective color" that "shifts perception, transforming material, surface, and the sense of reality". No accent colour is published and no hex is claimed; do not invent one.
- Typography: no font name published. Headlines are very large, uppercase, wide-tracked sans-serif capitals ("BEGIN A PROJECT", "HOW A PROJECT MOVES", "REALISM, INTERRUPTED.", "SELECTED WORK", "BUILT FOR ONE BODY. NEVER REPEATED."). Body copy is small, plain, sentence-case sans-serif. Numbers and labels use a small uppercase mono-ish treatment ("01 PROJECT REQUEST", "01 / 05"). The type contrast — giant shouty headlines against quiet small body text — is the core of the visual voice.
- Visual character: dark, editorial, gallery-like, almost like a fashion lookbook for skin. Full-bleed tattoo photography dominates; text is sparse and confident. The mood is exclusive and ritualistic — scarcity is the product ("15 projects each quarter", "Each request is reviewed individually", "BUILT FOR ONE BODY. NEVER REPEATED.").
- Imagery: photo-led throughout — studio portrait ("Maren Lind 90 studio"), the artist at work, realism artwork (butterfly-eye, moth, shell, cactus pieces), and an editorial feature photograph of Rowan Vale. Images are the portfolio; there is almost no decorative illustration.

### 2. UI/UX AUDIT
- Navigation: no conventional top nav bar is visible in the fetched text — the page is a single scrolling narrative that funnels the visitor toward one action: apply for a project. The only persistent call to action is "APPLY" under "BEGIN A PROJECT". Secondary links are "VIEW THE PROCESS ↗", "BEHIND THE WORK ↗", and "WATCH ON NORTHLINE ↗" (to northline.example).
- User flow: hero (cities + applications open) → showreel → "BEGIN A PROJECT" (apply) → "HOW A PROJECT MOVES" (4-step process) → artist quote → "REALISM, INTERRUPTED." (style statement + drag interaction) → "SELECTED WORK" (5 projects) → editorial feature (Rowan Vale, NORTHLINE Tattoo Tour) → closing line "BUILT FOR ONE BODY. NEVER REPEATED." The flow is a sales funnel disguised as a gallery: every section builds scarcity and trust, then points at the application.
- What did not render / was not verified: the showreel video playback, the "drag" interaction in the Realism section, scroll animations, hover states, and the application form itself (what happens after "APPLY") were not observed from a text fetch. The footer (contact details, social links, studio addresses) was not present in the fetched text and is not verified. No email address or phone number appears in the fetched copy.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, home page)
1. Hero: the wordmark "Maren Lind 90" with the line "SOLANA BAY NORTH HAVEN KAIMARA  2027 APPLICATIONS OPEN · 15 PROJECTS EACH QUARTER".
2. Showreel: a video block labelled "showreel", duration "1:35", with a play icon.
3. Begin a project: heading "BEGIN  A PROJECT", sub-line "SOLANA BAY / NORTH HAVEN / KAIMARA", button "APPLY", supporting copy "15 projects each quarter" and "Each request is reviewed individually."
4. How a project moves: heading "HOW A PROJECT MOVES", studio image ("Maren Lind 90 studio"), and a 4-step accordion:
   - "01 PROJECT REQUEST −" (open by default) — "Begin with the idea, the references, and what matters to you. That becomes the starting point for the work."
   - "02 ARTISTIC REVIEW ＋" — "Each request is reviewed for visual fit, placement, scale, and the level of creative freedom required to build the strongest version of the idea."
   - "03 RESERVATION ＋" — "Once the direction is confirmed, the reservation is secured and the session plan is set."
   - "04 SESSION ＋" — "The session is a focused execution, with precision, close attention to the skin, and careful control throughout every stage of the process."
   Link: "VIEW THE PROCESS ↗".
5. Artist quote: image of Maren Lind 90 at work, then the quote "“My work begins with the person. Their world becomes part of the process. The result belongs to one body only.”" Link: "BEHIND THE WORK ↗".
6. Realism, Interrupted: heading "REALISM,  INTERRUPTED." with copy "Natural form, monochrome foundation with sculptural detail." and "Selective color shifts perception, transforming material, surface, and the sense of reality." Tags: "NATURE / STRUCTURE / REFRACTION". A realism artwork image with a "drag" interaction label.
7. Selected work: label "CURATED SELECTION", heading "SELECTED WORK", five projects shown as a numbered sequence "01 / 05" through "05 / 05" (butterfly-eye, moth, shell, cactus, and one further piece — project titles were not present in the fetched text, only the images and numbers).
8. Editorial feature: label "EDITORIAL FEATURE", heading "ROWAN VALE  NORTHLINE TATTOO TOUR", pull-quote "“ONE OF THE BEST IN THE WORLD.”", link "WATCH ON NORTHLINE ↗" (northline.example).
9. Closing line: "BUILT FOR ONE BODY. NEVER REPEATED."

### 4. COMPONENT AUDIT
- Wordmark hero, city/application ticker line, video showreel block with duration badge, big CTA block ("BEGIN A PROJECT" + "APPLY"), numbered accordion process steps (01–04, with − / ＋ open-state markers), pull-quote block, tag line ("NATURE / STRUCTURE / REFRACTION"), draggable image-comparison element, numbered work gallery (01 / 05 – 05 / 05), editorial feature card with external video link, closing statement line. Consistency: strong — one uppercase display voice, one small body voice, black/white photography, generous dark space, and the same "↗" external-link marker throughout. The accordion's − / ＋ markers and the numbered work counter are the only small interactive affordances, and both are used consistently.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The "drag" interaction and the 5-project gallery are the elements most at risk on small screens and were not verified there.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high. The concept (scarcity + craft + one-of-one) is carried through every line of copy, the monochrome photography, and the funnel structure. The copy is unusually well written for a portfolio — the process steps and the artist quote read like a manifesto, not filler. The NORTHLINE / Rowan Vale feature is a strong trust signal placed late, after the work has spoken.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: No-code builder hosting with CDN images (WebP/AVIF/JPG mix) is a sound setup on paper. Actual load time and Lighthouse score were not measured, so no performance number is claimed. The 1:35 showreel is the heaviest asset and its loading behaviour was not verified.
- Accessibility: risks, not verified as failures — the all-caps, wide-tracked headlines reduce readability at small sizes; the numbered work gallery ("01 / 05") has no text alternative for the images in the fetched copy (project titles are missing); the "drag" interaction needs a keyboard/touch equivalent that was not verified; the accordion steps should expose proper expanded/collapsed states. No "skip to content" link was observed in the fetched text.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against typical tattoo-studio sites (Instagram-grid home pages with a booking widget), this site wins on positioning: it sells a scarce, curated, application-only service instead of a walk-in shop, and the copy justifies the friction. Against luxury fashion/lookbook sites it is a close cousin — same dark editorial language, same scarcity. Weakest relative area is practical information: there is no visible price range, no studio address, no aftercare information, and no contact route other than the application itself, so a visitor who is not ready to apply has nowhere to go.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Selected Work gallery. Impact: five projects are shown with numbers only ("01 / 05" – "05 / 05") and no titles, descriptions, or links in the fetched text — a visitor cannot learn anything about an individual piece. Priority: High. Recommendation: add a title and one line of context per project (subject, placement, year) and a way to open each piece.
2. Location: Footer / contact. Impact: no email, phone, social links, or studio address is visible in the fetched text, so a visitor who is not ready to apply has no contact route. Priority: High. Recommendation: add a minimal footer with at least one contact route and the three city names.
3. Location: "drag" interaction (Realism section). Impact: a drag-only interaction excludes keyboard users and may be undiscoverable on mobile. Priority: Medium. Recommendation: add visible before/after labels and a keyboard-accessible toggle; verify on touch.
4. Location: Showreel (1:35). Impact: if the video fails or autoplays with sound, the first impression breaks; no transcript or poster description was verified. Priority: Medium. Recommendation: ship a poster image, muted autoplay only, and a caption/transcript.
5. Location: Process accordion. Impact: only step 01 is open by default; steps 02–04 hide their copy behind a tap, so a scanning visitor may miss the reservation/session detail. Priority: Low. Recommendation: keep the accordion but show a one-line summary under each closed step.
6. Location: Responsive. Impact: unverified at mobile/tablet sizes; the drag interaction and wide-tracked headlines are the most at-risk elements. Priority: Medium. Recommendation: verify the gallery and drag element at 390 px before calling the rebuild done.

### 10. IMPROVEMENT RECOMMENDATIONS
- Give each Selected Work project a title and one line of context.
- Add a minimal footer with a contact route and the three studio cities.
- Make the drag comparison keyboard-accessible with visible labels.
- Add a poster image and muted-only playback for the showreel.
- Show a one-line summary under each closed accordion step.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a dark, editorial, scarcity-driven portfolio that funnels visitors from atmosphere to application in nine tight sections. One of the strongest concept-to-copy matches in this batch.
- B. Visual: monochrome black-and-white photography with selective colour as the single accent idea; giant uppercase headlines against small quiet body copy; described, no hex published.
- C. UI/UX: no conventional nav — a single funnel toward "APPLY", with three external links (process, behind the work, NORTHLINE) as the only exits. Clear, but contact-poor.
- D. Layout: hero → showreel → apply → 4-step process → quote → realism statement → selected work (5) → NORTHLINE feature → closing line. The order earns trust before asking for the application.
- E. Components: accordion process steps, numbered work gallery, draggable realism image, editorial feature card, closing statement. Consistent voice and markers throughout.
- F. Responsive: not verified.
- G. Issues: untitled work projects; no footer/contact route; drag-only interaction; unverified mobile layout.
- H. Roadmap: (1) title the five projects, (2) add a footer with contact, (3) make drag accessible, (4) verify mobile, (5) poster + muted showreel.
- I. Design system: one display voice (huge uppercase wide-tracked sans), one small body voice, monochrome photography with selective colour, "↗" external-link marker, numbered counters (01 / 05), accordion − / ＋ markers, dark space.
- J. Final recommendation: rebuild as a dark, editorial single-page funnel that preserves the exact copy, the 4-step accordion, the 5-project numbered gallery, and the selective-colour realism section — and fix the two high-priority gaps (project titles, footer contact) rather than copying them.
- Scores (1–10, this audit's own): Visual Quality 9, UI Consistency 8, UX Quality 7, Typography 9, Layout 9, Accessibility 5, Responsive Design not verified, Overall Professionalism 9.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Maren Lind 90" website exactly as described below.

COLOURS: described, no hex published. A monochrome black-and-white system — near-black backgrounds, white type, black-and-grey tattoo photography throughout. The single accent idea is selective colour inside the realism artwork (colour appearing only within an otherwise monochrome image). Do not invent any hex code or accent colour.

TYPOGRAPHY: no font name published — use a large uppercase wide-tracked sans-serif for all headlines and a small plain sentence-case sans-serif for body copy. Headlines are very large and uppercase; body copy is small and quiet. Numbers and labels use small uppercase letter-spaced text.

LAYOUT (top → bottom):
1. Hero: wordmark "Maren Lind 90" and the line "SOLANA BAY NORTH HAVEN KAIMARA  2027 APPLICATIONS OPEN · 15 PROJECTS EACH QUARTER".
2. Showreel: a video block labelled "showreel" with duration "1:35" and a play icon.
3. Begin a project: heading "BEGIN  A PROJECT", sub-line "SOLANA BAY / NORTH HAVEN / KAIMARA", button "APPLY", supporting copy "15 projects each quarter" and "Each request is reviewed individually."
4. How a project moves: heading "HOW A PROJECT MOVES", a studio photograph, and a 4-step accordion:
   - "01 PROJECT REQUEST −" (open by default): "Begin with the idea, the references, and what matters to you. That becomes the starting point for the work."
   - "02 ARTISTIC REVIEW ＋": "Each request is reviewed for visual fit, placement, scale, and the level of creative freedom required to build the strongest version of the idea."
   - "03 RESERVATION ＋": "Once the direction is confirmed, the reservation is secured and the session plan is set."
   - "04 SESSION ＋": "The session is a focused execution, with precision, close attention to the skin, and careful control throughout every stage of the process."
   Link: "VIEW THE PROCESS ↗".
5. Artist quote: a photograph of the artist at work, then the quote "“My work begins with the person. Their world becomes part of the process. The result belongs to one body only.”" Link: "BEHIND THE WORK ↗".
6. Realism, Interrupted: heading "REALISM,  INTERRUPTED.", copy "Natural form, monochrome foundation with sculptural detail." and "Selective color shifts perception, transforming material, surface, and the sense of reality.", tags "NATURE / STRUCTURE / REFRACTION", and a realism artwork image with a "drag" interaction label.
7. Selected work: label "CURATED SELECTION", heading "SELECTED WORK", five projects as a numbered sequence "01 / 05" through "05 / 05" (butterfly-eye, moth, shell, cactus, and one further piece).
8. Editorial feature: label "EDITORIAL FEATURE", heading "ROWAN VALE  NORTHLINE TATTOO TOUR", pull-quote "“ONE OF THE BEST IN THE WORLD.”", link "WATCH ON NORTHLINE ↗".
9. Closing line: "BUILT FOR ONE BODY. NEVER REPEATED."

ANIMATIONS & INTERACTIONS (required): the 4-step accordion with − / ＋ open-state markers (step 01 open by default); a draggable before/after-style interaction on the realism artwork with a visible "drag" label; a showreel block with play control; smooth scroll reveals; subtle image zoom on hover in the Selected Work gallery.

ROBUSTNESS (required, a fix from the audit): give each of the five Selected Work projects a title and one line of context (subject / placement / year) and add a minimal footer with a contact route and the three studio cities (Solana Bay, North Haven, Kaimara) — the original has neither, and the rebuild must not repeat that gap. Make the drag interaction keyboard-accessible with visible labels.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
