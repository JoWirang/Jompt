# PROMPT 20 — Iris Lindholm Group (Portfolio — creative web developer)
# Source: Lapa Ninja — Published 2025-02-05 (Lapa Inspiration #11)
# Live: https://irislindholmgroup.example
# Lapa Ninja: https://irislindholmgroup.example
# Type: Portfolio (creative web developer). Tech: a static host + headless CMS (images via the CMS image CDN). Lapa description: "2025 Portfolio of Iris Lindholm Group, a creative web developer, crafting immersive digital experiences with global companies."
# Note: no hex codes or font names are published — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://irislindholmgroup.example fetched 22 Nov 2026 (full text/DOM via browser text fetch, verified live) plus the Lapa Ninja gallery page (description, published date, tags: Portfolio, Minimal, Creative). The live site was verified live on 22 Nov 2026. The fetched text appears to be the pre-entry / landing layer of the site ("Click to enter" gate); the full Works and Gallery sections sit behind that entry and were not observed in this pass. Motion, WebGL/3D behaviour, and hover states could not be observed from a text fetch.

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. The visible layer is a dark, photographic system — a large portrait photograph dominates the landing layer with white type over it. No accent colour is published and no hex is claimed; do not invent one. The Lapa gallery tags the site Minimal and Creative, and the landing layer reads as a dark cover page rather than a light minimal page.
- Typography: no font name published. The headline treatment is a huge, plain, sentence-case statement face: "Hey. I'm Iris Lindholm Group - a 29 years old French creative developer" set at display size, with the same line repeated in the DOM in two sizes (a large display copy and a smaller copy). Section labels are small uppercase ("MYSELF", "TECHNOLOGIES", "CONTACT", "Recognitions & Awards (15)"). The type voice is direct and conversational — lowercase name, plain words, no decoration.
- Visual character: cover-page minimalism. One big portrait, one big sentence, and the rest of the page is a quiet index (bio, technologies, contact, awards). The mood is a confident creative developer who lets the work list and the awards do the talking.
- Imagery: a single large portrait photograph of Iris Lindholm Group (headless-CMS-hosted, 2396×3594) is the only image in the fetched text. The Works and Gallery sections — where project imagery would live — are behind the "Click to enter" gate and were not verified.

### 2. UI/UX AUDIT
- Navigation: top nav with "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", plus social links "TWITTER", "INSTAGRAM", "LINKEDIN", and "EMAIL". The nav labels are the site map: this is a four-destination portfolio (bio, works, gallery, contact).
- User flow: landing cover → "Click to enter" → (presumably) works index and gallery. The landing layer itself is a complete pitch: headline, "MYSELF" bio, "TECHNOLOGIES" stack, "CONTACT" email, and a 15-item awards list. A visitor can decide to hire or enter without ever clicking through. The awards list is the persuasion engine — every award is a link with a "See live" / "See Live" action to the project.
- What did not render / was not verified: the post-entry Works and Gallery pages, all project imagery and case-study content, the "Click to enter" transition/animation, and any hover or WebGL behaviour were not observed. The fetched text may be a reduced or pre-entry render; the full experience is richer than what the text shows.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, landing layer)
1. Header / nav: "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM", "LINKEDIN", "EMAIL", plus a small label "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE" and the portrait image.
2. Hero headline: "Hey. I'm Iris Lindholm Group - a 29 years old French creative developer" (the same sentence appears twice in the DOM, once as the large display headline and once as a smaller line).
3. MYSELF: "Driven by the desire to create unique and memorable digital experiences, I’ve built a career in creative development—bringing pixels to life with style and purpose. Recognized for my sense of smooth animations and engaging interactions, I’ve had the chance to work with amazing companies worldwide. Now, as a co-founder of Propagando, our new creative web development studio, I’m taking things to the next level. Check out my work and see where this journey has taken me."
4. TECHNOLOGIES: "Javascript / Vue / Nuxt / ThreeJS / GSAP/ headless-CMS".
5. CONTACT: "hello@irislindholmgroup.example".
6. Recognitions & Awards (15): "INDEPENDENT OF THE YEAR NOMINEE IOTY 2024 PIXELLAURELS"; "Site of the day PixelLaurels MAISONGROUP - TMOA See live"; "Site of the day PixelLaurels MAISONGROUP - THE SHOWROOM See Live"; "SITE OF THE DAY pixellaurels fair day sound see live"; "SITE OF THE DAY pixellaurels SAVANTFAIRE© See Live"; "SITE OF THE DAY pixellaurels Disguisa see live"; "SITE OF THE DAY PIXELLAURELS MIRELA SANTORI see LIVE"; "SITE OF THE DAY PIXELLAURELS 2022 PORTFOLIO SEE LIVE"; "Developer award pixellaurels MAISONGROUP - TMOA See Live"; "developer award pixellaurels MAISONGROUP - THE SHOWROOM See live"; "developer award pixellaurels FAIR DAY SOUND see live"; "developer award pixellaurels SAVANTFAIRE© See Live"; "developer award pixellaurels Disguisa see live"; "developer award pixellaurels MIRELA SANTORI see live"; "developer award pixellaurels 2022 PORTFOLIO see live".
7. Footer strip: "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group" (repeated twice in the DOM, as a marquee-style line) and the entry action "Click to enter".

### 4. COMPONENT AUDIT
- Top nav (4 destinations + 3 socials + email), large portrait hero, display headline, "MYSELF" bio block, "TECHNOLOGIES" stack line, "CONTACT" email line, awards list (15 items, each with award type, project name, and a "See live" link), marquee footer strip, "Click to enter" gate. Consistency: good — one display voice, one small uppercase label voice, and a single repeated pattern for the awards (award + project + live link). The headline appearing twice in the DOM is a duplication artifact of the pre-entry render, not a design choice, and the footer strip repeating is a marquee loop.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The large portrait and the 15-item awards list are the elements most at risk on small screens and were not verified there.

### 6. DESIGN QUALITY & PROFESSIONALISM
- High. The landing layer is a disciplined pitch: one sentence, one bio paragraph, one stack line, one email, fifteen awards. The awards list is the strongest element — it is specific, verifiable, and linked, which is exactly what a hiring manager or client wants from a creative developer. The "Click to enter" gate adds theatre but also adds friction (see §9).

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: A static host + CMS image CDN with sized images is a sound setup on paper. Actual load time and Lighthouse score were not measured, so no performance number is claimed. The single large portrait (2396×3594) is the heaviest asset on the landing layer.
- Accessibility: risks, not verified as failures — the "Click to enter" gate may trap or confuse keyboard and screen-reader users if it is not a real button with a clear label; the headline duplicated in the DOM may be read twice by assistive technology; the awards list relies on small uppercase labels; the portrait needs meaningful alt text, which was not verified. No "skip to content" link was observed in the fetched text.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against other creative-developer portfolios (typically a works grid first), this site leads with the person and the awards rather than the work — the work is one click away behind "Click to enter". That is a bold, confident choice and it works because the awards list is so strong, but it is also a gamble: a visitor who does not click never sees a single project. Against agency sites it is narrower and more personal, which fits a solo developer who has just co-founded a studio (Propagando) — the site is a bridge between a personal portfolio and a studio launch.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: "Click to enter" gate. Impact: the Works and Gallery — the actual portfolio — are hidden behind an extra click, so a visitor who does not enter never sees a project. Priority: High. Recommendation: make the works visible on the landing layer (at least a preview strip) and keep the entry animation as an enhancement, not a gate.
2. Location: Hero headline duplication. Impact: the headline sentence appears twice in the DOM, which can confuse screen readers and looks like a bug in text form. Priority: Low. Recommendation: keep one semantic H1 and render the second copy as a decorative, aria-hidden element.
3. Location: Awards list. Impact: 15 items in one long list with inconsistent capitalisation ("Site of the day" vs "SITE OF THE DAY", "See live" vs "See Live") — it reads as pasted, not designed. Priority: Medium. Recommendation: normalise the casing, group by award type (Site of the Day / Developer Award / Nominee), and add years.
4. Location: Contact. Impact: the only contact route on the landing layer is a bare email address; there is no contact form or availability note. Priority: Low. Recommendation: add one line of availability ("Available for select projects" or similar, only if true — do not invent availability).
5. Location: Responsive. Impact: unverified at mobile/tablet sizes; the large portrait and long awards list are the most at-risk elements. Priority: Medium. Recommendation: verify the stacked layout and the entry gate at 390 px before calling the rebuild done.
6. Location: Works preview. Impact: no project thumbnails, titles, or descriptions are visible before entry, so the landing layer gives no taste of the work itself. Priority: High. Recommendation: add a small works preview (3–4 project titles with thumbnails) above the awards list.

### 10. IMPROVEMENT RECOMMENDATIONS
- Put a works preview on the landing layer; do not gate the whole portfolio behind "Click to enter".
- Normalise the awards list casing and group it by award type with years.
- Make the duplicated headline a single H1 with an aria-hidden decorative copy.
- Add an availability line next to the contact email (only if true).
- Verify the entry gate and awards list at mobile sizes.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a minimal, confident cover-page portfolio whose landing layer is a complete pitch — one sentence, one bio, one stack, one email, fifteen awards — with the actual work hidden one click behind "Click to enter".
- B. Visual: dark photographic cover with a single large portrait and white type; huge plain sentence-case headline; described, no hex published.
- C. UI/UX: four-destination nav (Biography, Works, Gallery, Contact) plus socials; the entry gate is the defining interaction and the main friction.
- D. Layout: nav → portrait + headline → MYSELF → TECHNOLOGIES → CONTACT → Recognitions & Awards (15) → marquee footer strip → "Click to enter".
- E. Components: nav, portrait hero, display headline, bio block, stack line, email line, awards list, marquee strip, entry gate. Consistent label voice throughout.
- F. Responsive: not verified.
- G. Issues: work gated behind entry; duplicated headline; inconsistent awards casing; no works preview; unverified mobile layout.
- H. Roadmap: (1) add a works preview to the landing layer, (2) normalise and group the awards, (3) fix the duplicated H1, (4) verify mobile, (5) keep the entry as theatre, not a gate.
- I. Design system: one display voice (huge plain sentence-case statement), one small uppercase label voice ("MYSELF", "TECHNOLOGIES", "CONTACT"), a single awards-list pattern (award + project + "See live"), dark photographic background, marquee footer strip.
- J. Final recommendation: rebuild the landing layer exactly as audited, then fix the two high-priority gaps (works preview on the landing layer, entry as enhancement not gate) rather than copying them.
- Scores (1–10, this audit's own): Visual Quality 8, UI Consistency 8, UX Quality 6, Typography 8, Layout 8, Accessibility 5, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Iris Lindholm Group" 2025 portfolio website exactly as described below.

COLOURS: described, no hex published. A dark, photographic system — a large portrait photograph dominates, with white type over dark fields. Do not invent any hex code or accent colour.

TYPOGRAPHY: no font name published — use a huge plain sentence-case sans-serif for the display headline and a small uppercase letter-spaced sans-serif for section labels ("MYSELF", "TECHNOLOGIES", "CONTACT"). Body copy is plain sentence-case sans-serif. The headline voice is direct and conversational, with the name in lowercase: "Iris Lindholm Group".

LAYOUT (top → bottom):
1. Header / nav: "BIOGRAPHY", "WORKS", "GALLERY", "CONTACT", "TWITTER", "INSTAGRAM", "LINKEDIN", "EMAIL", plus a small label "A, CREATIVE WEB, DEVELOPMENT, SHOWCASE" and a large portrait photograph.
2. Hero headline: "Hey. I'm Iris Lindholm Group - a 29 years old French creative developer".
3. MYSELF: "Driven by the desire to create unique and memorable digital experiences, I’ve built a career in creative development—bringing pixels to life with style and purpose. Recognized for my sense of smooth animations and engaging interactions, I’ve had the chance to work with amazing companies worldwide. Now, as a co-founder of Propagando, our new creative web development studio, I’m taking things to the next level. Check out my work and see where this journey has taken me."
4. TECHNOLOGIES: "Javascript / Vue / Nuxt / ThreeJS / GSAP/ headless-CMS".
5. CONTACT: "hello@irislindholmgroup.example".
6. Recognitions & Awards (15): "INDEPENDENT OF THE YEAR NOMINEE IOTY 2024 PIXELLAURELS"; "Site of the day PixelLaurels MAISONGROUP - TMOA See live"; "Site of the day PixelLaurels MAISONGROUP - THE SHOWROOM See Live"; "SITE OF THE DAY pixellaurels fair day sound see live"; "SITE OF THE DAY pixellaurels SAVANTFAIRE© See Live"; "SITE OF THE DAY pixellaurels Disguisa see live"; "SITE OF THE DAY PIXELLAURELS MIRELA SANTORI see LIVE"; "SITE OF THE DAY PIXELLAURELS 2022 PORTFOLIO SEE LIVE"; "Developer award pixellaurels MAISONGROUP - TMOA See Live"; "developer award pixellaurels MAISONGROUP - THE SHOWROOM See live"; "developer award pixellaurels FAIR DAY SOUND see live"; "developer award pixellaurels SAVANTFAIRE© See Live"; "developer award pixellaurels Disguisa see live"; "developer award pixellaurels MIRELA SANTORI see live"; "developer award pixellaurels 2022 PORTFOLIO see live".
7. Footer strip: "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group" as a repeating marquee line, and the entry action "Click to enter".

ANIMATIONS & INTERACTIONS (required): a "Click to enter" transition into the works; a slow marquee on the footer strip "CREATIVE DEVELOPMENT PORTFOLIO 2025 SHOWCASE OF Iris Lindholm Group"; smooth scroll reveals for the bio, technologies, and awards sections; subtle hover states on each awards row and on the social links.

ROBUSTNESS (required, a fix from the audit): do NOT gate the portfolio behind the entry click — show a works preview strip (project titles with thumbnails) on the landing layer above the awards list, and keep "Click to enter" as a transition enhancement only. Normalise the awards list casing and group it by award type. Use a single semantic H1 for the headline (any decorative repeat must be aria-hidden).

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
