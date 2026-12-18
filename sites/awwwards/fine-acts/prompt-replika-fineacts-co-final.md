# FINAL PROMPT — 1:1 REPLICA OF Axis Collective Lab

- **Site URL:** https://axiscollectivelab.example (redirect from https://axiscollectivelab.example)
- **SITE TYPE:** Nonprofit global creative studio for social impact — company profile / landing page with multiple pages
- **Observation date:** 26 Nov 2026 (live visual observation by Agot, 05:04–05:09 +03)
- **Note:** all hex values are visual estimates, not values from the stylesheet.
- **Single source of truth:** the visual inspection report (batch 1, 26 Nov 2026), section "3. Axis Collective Lab". Anything unverified is written honestly as unverified / not recorded. Do not invent facts that are not in the report.

---

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in:
- UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems
- Responsive Web Design, Accessibility, Modern Web Design Trends
- Analyzing and rebuilding websites to be exactly 1:1 with the original

# GOAL

Rebuild the Axis Collective Lab website (https://axiscollectivelab.example) so it is EXACTLY 1:1 with the original site — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES — READ FIRST

1. The audit prompt is NOT the replica prompt. Do not stop at evaluation ("the design is good, score 8/10"). Your job is to RECORD FACTS, then REBUILD from those notes.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Copy text VERBATIM. Do not paraphrase, summarize, or change capitalization or punctuation. Text that is all-caps in the original stays all-caps.
4. Do NOT fix typos/spelling in the original.
5. Do NOT change numbers, prices, or dates.
6. Do NOT add anything: no extra section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or decoration that is not in the specification.
7. Do NOT change the interaction model. If the original shows all rows at once, do not make an accordion. If the original is scroll-pinned, do not make a clickable carousel. If the original is pagination, do not make infinite scroll.
8. Do NOT change the page architecture. A multi-page site stays multi-page.
9. Do NOT move elements. A date that belongs to a section stays in that section, not in the footer.
10. Do NOT change font weight. If the original is medium, do not make it extra-bold.
11. Do NOT freeze transient animations. Scramble/glitch text must end as readable normal text, matching the final state on the original site.
12. Do NOT "beautify" or "improve" the design. Your job is to imitate, not redesign.
13. If a detail is uncertain, choose the version closest to the original site, do NOT invent, and write it under "NOT YET CERTAIN".

---

# PHASE 0 — KNOW THE SITE TYPE & SITE MAP

## 0.1 Site type
Company profile / landing page of a nonprofit creative studio (multi-page: homepage + Work, About, Services, Journal, Contact).

## 0.2 Site map
Multi-page site. Main pages and URLs:

| Page | URL | Reached from |
|---|---|---|
| Homepage | https://axiscollectivelab.example | — |
| Work | https://axiscollectivelab.example | Nav "WORK", footer, "View all projects →" |
| About | https://axiscollectivelab.example | Nav "ABOUT", footer |
| Services | https://axiscollectivelab.example | Nav "SERVICES", footer, "View our services" |
| Journal | https://axiscollectivelab.example | Nav "JOURNAL", footer, "View all articles" |
| Contact | https://axiscollectivelab.example | Nav "CONTACT", footer |

No pages behind login / paywall.

## 0.3 Content nature
- Static content (fixed text/images); no live prices, stock, or feeds.
- NO video, audio, map, 3D, or embeds anywhere on the site. There is a hidden custom-cursor legend with the labels "Play Video / Drag / Read / Zoom" — hint labels only, NOT a video control.
- Single language (English). No dark/light mode observed.

---

# PHASE 1 — OBSERVATION (record facts, do not judge, do not build yet)

## 1.1 Loader / preloader
- First load: black screen with a single large white wordmark "Axis Collective Lab" at the bottom — the only loader state captured; no percent / countdown / other text.
- On the second reload the homepage was already fully in view; loader duration could not be measured (not recorded).

## 1.2 Header / navigation
- Sticky nav: stylized "Axis Collective Lab" logo, menu "WORK / ABOUT / SERVICES / JOURNAL / CONTACT".
- No CTA button, search, cart, account, or language switcher observed.

## 1.3 Hero (pastel background)
- Text: "Axis Collective Lab is" + headline "A global creative studio for social impact".
- Rotating phrases: "art as activism", "the people", "the planet", "play", "collective joy".
- Sub-text verbatim: "We pair artists and activists to create bold visual stories on the issues of our day — so new ideas reach people who've never heard them, and hope becomes something you can see."
- Hero background color varies between loads (yellow 2x, pink 1x). Whether random or rotation: unverified.

## 1.4 Every section, top to bottom, on EACH page

### Homepage
- **Featured work** (black section, giant heading "Work"): "HEAT Campaign", "Studio & Ink Residency", "Artists for Countdown", "The Women & Climate Collection", "Brave New Futures", "The Commons Archive ↗", link "View all projects →".
- **"We" section:** "Create bold campaigns", "Work across issues & borders", "Bridge activism, art & tech", "Equip movements", "Open-source tools & knowledge", "Use science to spark action", "Play with purpose", link "View our services".
- **Stats** (pink, giant heading "Stats"): "We've been busy." — clickable tabs that swap the big number: Creatives "1500 +", Countries "100 +", Issues "20 +", Works "2k +", Reached "50m +".
- **Journal carousel** ("01 / 02 / 03", "View all articles"): visible slides "Fun over Format, Forever" (Jun 10, 2026), "Coveted Conditions" (Nov 15, 2026, "By S. Kapoor").
- **Partners:** "Good work takes good partners." / "View all partners"; readable logos: Civic Futures Fund, Nordic Impact Trust, Global Ideas Forum, Horizon Philanthropy.
- **Spin wheels:** "Not sure where to start? Spin the wheels for a little inspiration." — Category wheel ("Art Action", "Capacity Building", "Creative Campaign", "Digital", "Event"), Topic wheel ("Climate & Environment", "Community & Care", "Democracy", "Free Speech & Press", "Gender & Sexuality"), buttons "Spin wheels" and "View".
- **Newsletter:** "Newsletters suck. Ours doesn't. Subscribe." Field "Your email" + yellow smiley blob.
- **Footer:** giant italic letters "Axis Collective Lab", links Work / About / Services / Journal / Contact, Social Feed / Network / Community / The Commons Archive, tagline "UNTIL EVERYTHING IS Axis Collective Lab, WE ACT." NO price / currency anywhere on the site.

### Work — /work/
- Black page, giant heading "Work", filters Categories / Topics, 15 projects on page 1 of 7: "Studio & Ink Residency" 2026—ongoing; "The Women & Climate Collection" 2026; "HEAT Campaign" 2026—ongoing; "ART/ICLE" 2026—ongoing; "Brave New Futures" 2025—ongoing; "Reimagining Democracy" 2026; "Visions for Change" 2025; "Labs" 2018—ongoing; "Artists for Countdown" 2020; "The Commons Archive" 2018–ongoing; "Standing Together" 2022—ongoing; "Get Out & Vote" 2024; "WeSeum" 2022—ongoing; "Inside Out City" 2019; "BEAT." 2018. Pagination: "Previous / 01 / 02 / 03 / 07 / Next".

### About — /about/
- "Axis Collective Lab is a global nonprofit creative studio for social impact."
- "What makes someone care enough to act?"
- "Art isn't decoration." / "Hope isn't naive." / "They are power." / "They are strategy."
- "Featured in:" logo (outlet names unreadable — unverified).
- "What sets Us apart" (8 accordions; contents not recorded).
- "Annual Reports" 2024–2020.
- Board of Trustees: "M. Lindstrom", "E. Vance", "N. Petrova (Co-Founder)", "D. Kolev (Co-Founder)", "H. Bennett (Co-Founder)".
- "A Certified Public Charity" (Public Charity Equivalence).

### Services — /services/
- "Explore what we can build together"; "Always tailored"; 5 blocks: "Creative campaigns & formats", "Strategy & narrative consulting", "Capacity building", "Curation for social impact" (95 countries), "Bespoke visual systems".
- Partners include: Global Ideas Forum, Civic Fellows Network, Institute for Inclusive Futures, Health Access Alliance, Regional Cultural Institutes, Open Commons Trust, Horizon Philanthropy.
- "Work with us" via hello@axiscollectivelab.example.

### Journal — /journal/
- Giant heading "Journal", filters Year / Sort by, 4 articles from 2026: "Coveted Conditions" (Nov 15, 2026), "New free illustration collection on climate migration" (Jun 11, 2026), "Fun over Format, Forever" (Jun 10, 2026), "The Revolution Will Be Dreamed: Future Atelier in conversation with Axis Collective Lab" (Mar 31, 2026).

### Contact — /contact/
- Pink page, giant heading "Contact", "Say Hi" — verbatim: "Got questions? Suggestions? Kind words? We want to hear from you! Please drop us a line at hello@axiscollectivelab.example", "Follow us: Social Feed, Network", newsletter form "Your email", and a "Collaborate" form for The Commons Archive ("First name", "Last name", "Email", "Portfolio link", "Short bio", "Send" button) + note "We respect your privacy, and will never share your information with third parties" + "Data Protection Policy" link. Forms were not filled during observation.

## 1.5 Components & interactions
- Hero headline words reveal line by line on load.
- Giant section headings ("Work", "Stats", "Journal", "Partners") slide/reveal on scroll.
- Hovering a work-list item highlights it and swaps the preview image (verified on "HEAT Campaign" — night projection on a city broadcast tower).
- Stats tabs swap the big number.
- Journal carousel crossfades between slides.
- Footer letters are italic.
- No video player, autoplay, controls, or duration anywhere.

## 1.6 Forms
- Newsletter "Your email" (homepage and Contact) and the Contact "Collaborate" form — display only, never filled or submitted.

## 1.7 Footer / contact
- Giant italic "Axis Collective Lab", links Work / About / Services / Journal / Contact, Social Feed / Network / Community / The Commons Archive, tagline "UNTIL EVERYTHING IS Axis Collective Lab, WE ACT."
- Contact email: hello@axiscollectivelab.example.

## 1.8 Colors & typography
- Palette (all hex values are visual estimates): black #000000 (loader, Featured work, Work page); white #FFFFFF (text on black, loader wordmark "Axis Collective Lab"); pastel yellow #F2E394 (hero variant 1); pastel pink #F5C6D6 (hero variant 2, Contact page); pink #F2A9C4 (Stats section); yellow #F7D54D (smiley blob in newsletter).
- Typography: grotesque sans-serif, medium–bold (observed) for display; regular sans-serif for body; small caps sans-serif for nav/labels; giant italic letters in the footer. Exact font names not recorded (not verified from the stylesheet).

## 1.9 Responsive
- Only desktop was observed. Mobile / tablet layout: unverified — do not guess.

## 1.10 What does NOT exist
- NO price / currency anywhere on the site.
- NO video player, autoplay, video controls, or video duration.
- NO cookie banner, pop-up, or modal on any page.
- NO percent / countdown / progress bar on the loader.
- NO cart, checkout, or buy button.
- NO search field.
- NO language switcher / dark-light mode observed.

---

# PHASE 2 — SPECIFICATION

## 1. IDENTITY
- Site name: Axis Collective Lab. Canonical URL: https://axiscollectivelab.example (redirect from https://axiscollectivelab.example). Type: nonprofit global creative studio for social impact — company profile / landing page, multi-page. Observation date: 26 Nov 2026. No prices anywhere (nonprofit studio).

## 2. SITE MAP
Multi-page: Homepage (/), Work (/work/), About (/about/), Services (/services/), Journal (/journal/), Contact (/contact/). No login / paywall pages.

## 3. COLOR PALETTE
Visual estimates: black #000000, white #FFFFFF, pastel yellow #F2E394 (hero), pastel pink #F5C6D6 (hero variant, Contact), pink #F2A9C4 (Stats), yellow #F7D54D (smiley blob), dark gray #1A1A1A (secondary text, estimate).

## 4. TYPOGRAPHY
Grotesque sans-serif display, medium–bold (observed); regular sans-serif body; small caps sans-serif nav/labels; giant italic footer letters. Exact font names not recorded.

## 5. GENERAL LAYOUT
Full-bleed sections, each with its own background (pastel / black / pink). Sticky nav on top, logo left, menu right. Corner radius: not recorded (elements appear sharp / 0, except the smiley blob and spin wheels).

## 6. SECTION ORDER PER PAGE
- Homepage: Loader → Sticky nav → Hero (pastel) → Featured work (black, giant "Work") → "We" section → Stats (pink, giant "Stats") → Journal carousel (giant "Journal") → Partners (giant "Partners") → Spin wheels → Newsletter → Footer (giant italic "Axis Collective Lab").
- Work: Nav → black page, giant "Work" → Categories / Topics filters → 15 projects (page 1 of 7) → Pagination "Previous / 01 / 02 / 03 / 07 / Next" → Footer.
- About: Nav → intro → "What makes someone care enough to act?" → "Art isn't decoration." / "Hope isn't naive." / "They are power." / "They are strategy." → "Featured in:" → "What sets Us apart" (8 accordions) → "Annual Reports" 2024–2020 → Board of Trustees → "A Certified Public Charity" → Footer.
- Services: Nav → "Explore what we can build together" → "Always tailored" → 5 service blocks → partner list → "Work with us" via hello@axiscollectivelab.example → Footer.
- Journal: Nav → giant "Journal" → Year / Sort by filters → 4 articles from 2026 → Footer.
- Contact: Nav → pink page, giant "Contact" → "Say Hi" + hello@axiscollectivelab.example → "Follow us: Social Feed, Network" → newsletter form → "Collaborate" form → Footer.

## 7. PER SECTION
All section content is recorded verbatim in Phase 1 above (§1.4): hero text, Featured work list, "We" list, Stats tabs and numbers, Journal carousel slides, Partners, Spin wheels (Category + Topic lists), Newsletter text, footer text, the 15 Work projects with years, About statements / trustees / reports, the 5 Services blocks, the 4 Journal articles, and the Contact texts and form fields.

**MANDATORY ANOMALY:** the journal carousel slide "02" title is NOT verified — clicking 02 left the title as "Fun over Format, Forever" while the image changed, and the default slide also varies between loads. No slide-02 title is claimed. In the build, do NOT claim a title for slide 02; record it as unverified in the specification.

## 8. COMPONENTS & INTERACTIONS
- Loader: black screen + large white "Axis Collective Lab" wordmark at the bottom; no percent.
- Sticky nav: WORK / ABOUT / SERVICES / JOURNAL / CONTACT.
- Hero rotating phrase: phrases cycle ("art as activism", "the people", "the planet", "play", "collective joy"); interval not recorded.
- Work-list hover: item highlights and preview image swaps (verified on "HEAT Campaign").
- Stats tabs: clicking a tab swaps the big number.
- Journal carousel: crossfade between slides; indicator "01 / 02 / 03".
- Spin wheels: two wheels (Category + Topic) + "Spin wheels" and "View" buttons; whether spinning actually works is unverified (button not clicked).
- Custom cursor: hidden custom-cursor legend with labels "Play Video / Drag / Read / Zoom" — hint labels only, NOT a video control. No video player exists.
- Forms: newsletter ("Your email") and Collaborate form — display only, never filled/submitted.
- About accordion: "What sets Us apart" — 8 accordions (contents not recorded).

## §8A — INDIVIDUAL ANIMATION MOVEMENTS

| # | Movement | Trigger | Behavior | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Black "Axis Collective Lab" loader appears then disappears | Initial page load | Full black screen with large white "Axis Collective Lab" wordmark at the bottom, then fades away to reveal the homepage; no percent/countdown/other text | not recorded | V |
| 2 | Hero headline words reveal line by line | On load | Words of headline "A global creative studio for social impact" appear line by line | not recorded | V |
| 3 | Rotating hero phrases | Automatic after load | Phrases cycle sequentially: "art as activism", "the people", "the planet", "play", "collective joy" | not recorded | V |
| 4 | Hero background varies across loads | Each page load | Hero background displays yellow (observed 2x) or pink (observed 1x) | not recorded | V |
| 5 | Giant section headings slide/reveal on scroll | Scroll into viewport | Headings "Work", "Stats", "Journal", "Partners" slide/reveal when entering view | not recorded | V |
| 6 | Work-list item hover highlights and swaps preview image | Hover on work-list item | Item highlights and preview image swaps (verified on "HEAT Campaign" — night projection on a city broadcast tower) | not recorded | V |
| 7 | Stats tabs swap the big number | Click stats tab | Big number updates by tab: Creatives "1500 +", Countries "100 +", Issues "20 +", Works "2k +", Reached "50m +" | not recorded | V |
| 8 | Journal carousel crossfades between slides | Automatic / click "01 / 02 / 03" indicator | Slides transition with a crossfade | not recorded | V |
| 9 | Whether hero background color change is random or rotating | Each page load | Switching mechanism (random vs rotating) cannot be determined from observation | not recorded | B |
| 10 | "Spin wheels" button spins the wheels | Click "Spin wheels" button | Whether the wheels actually spin is unknown — button was not clicked during observation | not recorded | B |
| 11 | Exact loader duration | Initial page load | Loader duration could not be measured from static view | not recorded | B |
| 12 | Custom cursor behavior (labels "Play Video / Drag / Read / Zoom") | Hover / cursor move | Hidden custom-cursor legend recorded only as hint labels; label changes on hover were not observed | not recorded | B |
| 13 | Autoplay video / video player | — | No video player, autoplay, controls, or duration anywhere on the site — cursor legend holds hint labels only | not recorded | X |
| 14 | Percent / countdown on loader | — | No percent, countdown, or progress bar on loader | not recorded | X |

Documented: 8 movements. Not yet observed: 6 movements/elements.

## TERMINAL INSPECTION — MEASURED CSS VALUES
- Source: https://axiscollectivelab.example — checked via terminal 27 Nov 2026, homepage COULD NOT BE DOWNLOADED.
- NOT YET OBSERVED — terminal blocked by anti-bot challenge: https://axiscollectivelab.example returned empty reply (curl 52), https://axiscollectivelab.example returned HTTP 202 with a 169-byte challenge page. CSS values could not be retrieved. No retry, no bypass.
- Fonts: not recorded (CSS could not be retrieved).
- Color tokens: not recorded.
- Key elements: not recorded.
- Durations & easing: not recorded — all movements in §8A remain "not recorded" because no CSS/HTML values could be read from terminal.
- Layout & mobile: not recorded.
- NOT YET OBSERVED scope: all CSS values (fonts, colors, durations, easing, breakpoints, radii, text sizes, H1/container/grid classes) because terminal access was blocked.

## 9. FLOWS
- Newsletter: fill "Your email" → (submit button name not observed; form not filled during observation).
- Collaborate form (Contact): "First name" → "Last name" → "Email" → "Portfolio link" → "Short bio" → "Send" button. Form not filled during observation.
- Page navigation: nav WORK / ABOUT / SERVICES / JOURNAL / CONTACT lead to their pages; footer carries the same links.
- Work pagination: "Previous / 01 / 02 / 03 / 07 / Next" (page 1 of 7; pages 2–7 not observed).
- No cart / checkout / payment flow (nonprofit studio, no prices).

## 10. RESPONSIVE
- Only desktop was observed. Mobile / tablet layout: unverified — do not guess.
- Nav behavior on scroll (shrinks / disappears): not recorded.

## 11. WHAT DOES NOT EXIST
- NO price / currency anywhere on the site.
- NO video player, autoplay, video controls, or video duration.
- NO cookie banner, pop-up, or modal on any page.
- NO percent / countdown / progress bar on the loader.
- NO cart, checkout, or buy button.
- NO search field.
- NO language switcher / dark-light mode observed.

## 12. NOT YET CERTAIN
- Loader duration and all animation durations (not recorded).
- Whether the hero background color change is random or rotation.
- Journal carousel slide "02" title (no slide-02 title is claimed — do not invent one).
- "Featured in" outlet names on About (image logos, unreadable).
- Partner names beyond the 4 readable on the homepage (Civic Futures Fund, Nordic Impact Trust, Global Ideas Forum, Horizon Philanthropy).
- Whether the "Spin wheels" button actually spins (not clicked).
- Whether any video exists beyond the absence of a visible player.
- Contents of each "What sets Us apart" accordion (8 accordions) on About.
- Contents of Work pages 2–7 (only page 1 observed).
- Exact font names, exact hex values, exact padding/spacing (visual estimates only).
- Mobile / tablet layout.

---

# PHASE 3 — BUILD 1:1 (from this specification only)

Build the site ONLY from this specification. Do not open the original site again to "add more" beyond the specification.
- The original is a MULTI-PAGE site: build each main page per the site map, with working navigation between pages. Do NOT turn a multi-page site into a single page, or vice versa.
- Copyrighted photos/images: if they cannot be reused, describe them and use a mockup or generated visual with equivalent composition and color mood.
- Free choice of technology (HTML + CSS + JS; any framework).

# PHASE 4 — VERIFY (compare replica vs original site)

Open the replica and the original site side by side. For multi-page sites, verify page by page. Scroll both top to bottom, section by section. Write a difference report in this format per item:
- No. | Page | Section | What is on the original site | What is in the replica | Fix required | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word breaks, wrong interaction model (carousel vs scroll-pinned, accordion vs show-all, pagination vs infinite scroll).
2. Missing elements (photo, preloader, paragraph, meta line, page) and invented elements to remove.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date position, link styling, accent color used excessively.

# HONEST LIMITATIONS (write in the verification report if they occur)
- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot at observation time.
- Copyrighted photos cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behavior is written as "unverified", not guessed.
