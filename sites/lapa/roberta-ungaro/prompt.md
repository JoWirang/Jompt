# PROMPT 30 — Kopi Senja 35 (Portfolio)
# Source: Lapa Ninja — Lapa Inspiration #11, date not verified (gallery page could not be opened — see data sources)
# Live: https://kopisenja35.example — live URL found via search (project page "Dermolab Beauty Campaign Photography | Kopi Senja 35" indexed, crawled 21 Nov 2026); live fetch on 22 Nov 2026 failed (rate-limited, HTTP 429), so the live site was NOT verified live
# Lapa Ninja: https://kopisenja35.example — NOTE: this gallery URL returned "not found" when opened on 22 Nov 2026 (slug unconfirmed in CANDIDATES.md); it was not retried. All gallery information below comes from the Lapa Inspiration #11 roundup as indexed by search.
# Type: Portfolio. Photographer — fashion design background (Milan), architectural and fashion photography; moved to Iceland after her studies.
# Note: no hex codes or font names are published by the gallery or the live site — colours and type are described in words, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Inspiration #11 roundup (Lapa Review and bio quoted below, read via search), a search-indexed project page of the live site (kopisenja35.example "Dermolab - Glass Skin Campaign", crawled 21 Nov 2026), and a third-party gallery description (Palate) read via search. The Lapa gallery detail page https://kopisenja35.example returned "not found" on 22 Nov 2026 and was not retried. The live site homepage could NOT be opened — every fetch attempt returned HTTP 429 (rate-limited). No live DOM, live homepage copy, or live screenshot was verified. Two published descriptions of the site's look CONFLICT (see §1) and both are reported honestly below.

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** CONFLICTING published descriptions — report both, do not pick one silently. (a) Lapa's review (Jan 2025 roundup): "This portfolio showcases high-resolution architectural photography with a clean, professional layout. Its dark background emphasizes the visuals, creating a sleek and modern aesthetic." — i.e. a dark background with the photography carrying the colour. (b) A later third-party gallery (Palate, indexed 2026): "a fashion photographer's portfolio where the entire interface is small red type scattered across a white page, every label, category and caption set in tiny bold red Helvetica, floating over and between full-bleed images so the navigation reads like annotations on a contact sheet." — i.e. a white page with tiny bold red type. These may describe two different versions of the site (a redesign between Jan 2025 and 2026), or two different views; neither could be verified live. The rebuild below follows the Lapa description (dark background, imagery-led) as the primary source for this Lapa-sourced prompt, and notes the Palate description as an unresolved conflict. No hex value is published by the site, so none is claimed; the "red" and the "dark background" are described in words only.
- **Typography (described, no font name published):** Lapa: "Typography is understated, letting the imagery do all the talking." Palate describes tiny bold red sans type for every label, category and caption. Either way, the type is small, functional and secondary to the photography — labels and captions, not display headlines. No font family is published by the site, so no font name is claimed (Palate names a font; that is a third-party claim, not the site's published value, and is not used here).
- **Visual character:** photography-first, minimal, editorial. Full-bleed, high-resolution images dominate; the interface is deliberately quiet — small labels scattered like annotations on a contact sheet — so nothing competes with the photographs. Sleek, modern, professional (Lapa).

### 2. UI/UX AUDIT
- **Navigation:** not verified live. Per the Palate description, navigation reads like annotations on a contact sheet — small labels floating over and between full-bleed images, covering categories and project captions. Per Lapa, the layout is clean and professional. Menu labels and routes were not confirmed.
- **User flow (as inferred):** land on full-bleed imagery → browse projects by their small labels → open a project (e.g. Dermolab) → about/contact. The flow is browse-led: the images are the navigation.
- **What did not render / was not verified:** the gallery detail page (not found), the live homepage, the live navigation, and any motion or interaction. The gallery page and the live site were both unreachable in this session.

### 3. LAYOUT & STRUCTURE AUDIT
Section-by-section, from the published sources only (live layout not verified):
1. **Intro / bio** — the site's own story as published in the Lapa roundup, verbatim: "Kopi Senja 35 has always developed a strong and ambitious connection with Milan, where she studied fashion design and started her career as a photographer. After completing her studies, she moved to Iceland to gather inspiration and learn about new realities."
2. **Work / projects** — full-bleed, high-resolution photography, architectural and fashion. One verified project (via search-indexed live page): "Dermolab - Glass Skin Campaign" ("Dermolab Beauty Campaign Photography | Kopi Senja 35"). Other project titles were not published in the sources consulted and were not verified live.
3. **About / contact** — expected but not verified; no email, social link or address was published in the sources consulted.

### 4. COMPONENT AUDIT
- **Full-bleed image panels:** the dominant component — photography fills the viewport edge to edge.
- **Small scattered labels:** tiny bold type for navigation, categories and captions, floating over and between images like contact-sheet annotations (per Palate).
- **Project pages:** minimal, image-led (per the Dermolab page title and numbering "1. Dermolab - Glass Skin Campaign").
- **Navigation and footer:** not verified live.
- **Consistency:** the system is consistent in its restraint — one quiet label style, one image treatment, no competing UI. The open question is which of the two published colour schemes (dark background vs white page with red type) is current; that inconsistency is in the sources, not necessarily in the site.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. No live rendering was checked at any size; no mobile or tablet behaviour was observed. Write "not verified" — do not claim responsive behaviour. (Full-bleed imagery with tiny scattered labels is the specific responsive risk: small type over images can become unreadable on a phone.)

### 6. DESIGN QUALITY & PROFESSIONALISM
- High, on the evidence available. Lapa's review is positive ("clean, professional layout… sleek and modern aesthetic"), and the concept — tiny annotation-like labels over full-bleed photography — is a distinctive, confident photographer-portfolio idea: the interface disappears and the work speaks. The main quality caveat is the conflicting colour descriptions, which make the audit's visual claims uncertain, and the thinness of the verifiable material (one bio paragraph, one review, one project title).

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Performance:** not measured (live site never loaded). High-resolution full-bleed photography is the obvious cost; responsive image sizes, modern formats and lazy loading should be assumed necessary, not confirmed present.
- **Accessibility:** not verified. Specific risks: tiny type scattered over photographs will fail contrast wherever it sits on a busy image area; the "understated" typography must still meet minimum sizes and contrast; every photograph needs alt text; keyboard navigation across image-led sections was not verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Among photographer portfolios, the common poles are (a) dark, gallery-like sites where images float on black and (b) white, editorial sites where type annotates images. Kopi Senja 35's published descriptions place it at both poles at different times, which suggests the site has been redesigned — or that different reviewers saw different states. Either pole is a strong choice for a fashion/architectural photographer: the work is the product, and the interface's job is to get out of the way. Compared with the other portfolios in Lapa Inspiration #11, this is the most image-led entry: no pitch, no services list, no stats — just photography and small labels. That positions her for editorial, fashion and architectural clients who judge by the images alone.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Gallery page not found; live site unverifiable — location: whole site; impact: High (for this audit); priority: High.** The gallery slug returned "not found" and the live site could not be fetched. Recommendation: the rebuild must be built only from the verified bio, the Lapa review, and the one verified project title — and must say so in its header.
2. **Conflicting published descriptions — location: visual system; impact: Medium; priority: Medium.** Dark background (Lapa, Jan 2025) vs white page with small red type (Palate, 2026). Recommendation: follow the Lapa description as primary (dark, imagery-led) and record the conflict in the prompt header; do not silently merge the two schemes.
3. **Tiny type over photography — location: navigation labels and captions; impact: Medium; priority: High.** Small labels over full-bleed images risk unreadability wherever the image is busy or bright. Recommendation: in the rebuild, keep labels small but guarantee contrast (e.g. a subtle dark scrim or a solid label chip behind text where it sits on imagery) and never set the smallest type below a legible size.
4. **No verified contact path — location: footer/contact; impact: Medium; priority: Medium.** No email or social link was published in the sources consulted. Recommendation: include a visible contact block in the rebuild.
5. **Responsive behaviour unknown — location: whole site; impact: Medium; priority: Medium.** Recommendation: rebuild mobile-first; full-bleed images stack vertically and labels stay legible at 390 px width.
6. **Thin verifiable content — location: work list; impact: Low–Medium; priority: Low.** Only one project title was verified. Recommendation: build the work section around the verified Dermolab project plus clearly placeholder project entries — do not invent real project names.

### 10. IMPROVEMENT RECOMMENDATIONS
- use a generated placeholder or mockup matching the same framing and mood.
- Follow the Lapa dark-background scheme as the primary look, and note the white/red variant as an unresolved alternative rather than inventing a merged scheme.
- Guarantee label contrast over imagery (scrim or chip behind text) and keep the smallest type legible.
- Include the verified bio verbatim, the verified Dermolab project, and a contact block.
- Optimise the photography (responsive sizes, lazy loading) and verify the layout at mobile widths.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** a photography-first, minimal portfolio whose audit is limited by an unreachable gallery page, an unfetchable live site, and two conflicting published descriptions of its look.
- **B. Visual:** high-resolution full-bleed photography; understated, small, annotation-like type; dark background per Lapa (white page with small red type per a later third-party gallery — conflict unresolved).
- **C. UI/UX:** browse-led flow (images as navigation); nav and interactions not verified live.
- **D. Layout:** bio → full-bleed project imagery with small labels → project pages → contact (as rebuilt); live order not verified.
- **E. Components:** full-bleed image panels, small scattered labels, minimal project pages; consistent restraint.
- **F. Responsive:** not verified.
- **G. Issues:** gallery page not found, live site unverifiable, conflicting colour descriptions, tiny-type contrast risk, no published contact path, thin verified content.
- **H. Roadmap:** 1) re-verify the gallery slug and the live site when reachable; 2) resolve the dark-vs-white conflict by observation; 3) build the image-led page with guaranteed label contrast; 4) add contact; 5) verify mobile.
- **I. Design system:** dark background (primary source), full-bleed photography, small bold sans labels and captions, near-white text on dark, generous image-led spacing; white/red variant recorded as an unresolved alternative.
- **J. Final recommendation:** rebuild as a dark, image-led single-page photography portfolio built only from the verified bio, the Lapa review and the one verified project — and keep the source conflict visible in the header. Do not add colours, sections or components beyond the description.
- **Scores (1–10, own judgement from limited, conflicting sources):** Visual Quality 8, UI Consistency 7, UX Quality 7, Typography 7, Layout 7, Accessibility 5 (not verified, tiny-type-over-image risk), Responsive Design 5 (not verified), Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Kopi Senja 35" website exactly as described below.

**COLOURS:** described, no hex published. Primary scheme (per Lapa's review, Jan 2025): a dark background — near-black — that makes the photography stand out, with light, near-white type for the small labels and captions. The photographs themselves supply all other colour. Do NOT also use the later third-party description's white page with red type — that conflicting description is recorded in the audit as unresolved, and the rebuild follows the Lapa scheme. Do not invent additional colours.

**TYPOGRAPHY:** described, no font name published. Understated, small, functional type: a clean, bold sans-serif for the tiny labels, categories and captions, set small and scattered like annotations on a contact sheet; no large display headlines. The typography must let the imagery do all the talking.

**LAYOUT (top → bottom):**
1. **Header / navigation:** minimal dark top bar — "Kopi Senja 35" in small type on the left, small text links (Work, About, Contact) on the right. Quiet and small.
2. **Hero:** a full-bleed, high-resolution photograph filling the first screen (use a neutral placeholder architectural/fashion photograph), with only a few small labels floating over it (e.g. the name and a category label). No headline, no paragraph.
3. **Bio (short):** the site's own words, verbatim: "Kopi Senja 35 has always developed a strong and ambitious connection with Milan, where she studied fashion design and started her career as a photographer. After completing her studies, she moved to Iceland to gather inspiration and learn about new realities." Set in small, quiet type with generous space.
4. **Work:** a sequence of full-bleed project images, each with a small scattered label (project title + category) floating over or between the images, like annotations on a contact sheet. The one verified project: "Dermolab - Glass Skin Campaign" (Dermolab Beauty Campaign Photography). Add further entries only as clearly placeholder projects — do not invent real project names or clients.
5. **About (short):** a brief restatement of the bio — Milan, fashion design studies, photography career, move to Iceland. No invented biography.
6. **Contact / footer:** a simple contact block in small type — an email link, social links, and a small footer line. Keep it minimal and dark.

**ANIMATIONS & INTERACTIONS (required):** minimal and photographic — slow, gentle fade-in of each full-bleed image as it enters the viewport, a very subtle scale or opacity shift on hover, smooth scrolling. The motion must feel like turning the pages of a photography book, not like a showcase. No loud effects.

**ROBUSTNESS (required, a fix from the audit):** guarantee the small labels stay legible over photography — use a subtle dark scrim or a solid label chip behind any text that sits on an image, and never set the smallest type below a legible size; make the full-bleed images stack vertically on mobile with labels that remain readable at 390 px width; include the contact block on the page; do not present the dark scheme as the only published look — the header of this prompt already records the conflicting white/red description.

**RESULT:** one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
