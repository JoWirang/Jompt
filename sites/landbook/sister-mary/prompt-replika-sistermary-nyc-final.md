# Mateo Cruz Works — Branding Studio / Agency Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the Mateo Cruz Works branding-studio homepage (portfolio, services, reflections) and its The Works page, exactly as specified.

## Goal
Produce a 1:1 replica as ONE self-contained HTML file (inline CSS/JS, no external assets, no real images — labelled placeholders).

## Rules
1. Copy is VERBATIM, including typos and missing spaces. Do not fix typos or complete truncated text.
2. Never invent hex codes or font names in the spec; in the build use the closest standard colours. Fonts use generic families only.
3. All animation durations are "not recorded" unless measured (only row 6 is measured).
4. Do not use CSS text-transform for capitals — write uppercase literally.
5. No audio tags.
6. Cookie/consent banners and email pop-ups are never replicated (none were seen anyway).
7. Contradictions are recorded on both sides, not reconciled.
8. Page-data-only text stays in What Does Not Exist, not in the build.
9. Responsive beyond the observed desktop: not verified.
10. Animations marked NOT OBSERVED in §8A must not be built. Only verified ones are implemented.

---

# Replica Specification

## §1 Identity
- Name: Mateo Cruz Works — https://mateocruzworks.example. English. Branding studio / agency (portfolio of work + services + reflections).
- Observed live 27 Nov 2026: homepage loaded twice, scrolled top to bottom and back, key elements hovered twice, one second page opened (The Works). No form filled, no login, no cookie banner.
- Load note: first load — fully black screen with no visible text; after about 5 seconds the hero appeared. Reload — a loading screen clearly visible (large bright-blue "Mateo Cruz Works" lettering on black with a white stroke drawn across it), then after about 5 seconds the same hero, with the blue scribble in a different, larger position.
- Palette (words): black background on every section; white text; bright blue scribble and loading wordmark; red for the Glenmere work; full-colour work photography; full-screen menu bright blue with black text.
- Typography: very large, bold, condensed uppercase headlines with alternating light and heavy lines; body plain sans-serif, smaller; header logo "Mateo Cruz Works" in a thin handwritten script style.

## §2 Header & Menu
- Header: "MENU" with a small three-dot icon (left), script logo "Mateo Cruz Works" (centre), "CONTACT" and a photo-app icon (right).
- Clicking "MENU" opens a full-screen bright-blue menu with very large black uppercase links: "STORY", "APPROACH", "THE WORKS", "REFLECTIONS", "CONTACT".
- "STORY" returns to the top of the homepage; "THE WORKS" opens the second page.

## §3 Hero
- "WE BUILD" / "BRANDS" / "THAT INSPIRE" / "DEVOTION" — "BRANDS" and "DEVOTION" heavy, "WE BUILD" and "THAT INSPIRE" lighter — over a hand-drawn bright-blue scribble.
- "Scroll" at the bottom.

## §4 THE WORKS
- Heading "THE WORKS". Grid of case-study tiles, each with "READ MORE":
  - "COME ALIVE"
  - "POWER IN NUMBERS, CLARITY IN CARE"
  - "THE 180° TURN"
  - "BREAKING THE CODE: AI MEETS WELLNESS"
  - "RAISING THE ROOF: AN ICON, REBORN"
  - "GLENMERE: REVITALIZING A LOCAL LEGEND"
  - "LAKEHART: SETTLE THE SCORE"
  - "ARDELL: POWER IN NUMBERS, CLARITY IN CARE"
  - "CORWIN'S: RAISING THE ROOF"
- Hovering one tile twice showed no visible change.

## §5 Services List
- Tall vertical list with a bright-blue highlight band that sits on one row at a time and moves as the page scrolls:
  - "BRAND STRATEGY & POSITIONING"
  - "BRAND IDENTITY & VISUAL SYSTEMS"
  - "PRODUCT & EXPERIENCE INNOVATION"
  - "WEBSITES & SOCIAL MEDIA"
  - "PACKAGING DESIGN & ACTIVATION"
  - "NAMING, COPYWRITING & TONE OF VOICE"
  - "BRAND CAMPAIGNS & CONTENT CREATION"
- Shown once (7 rows) in the build.

## §6 DEDICATED TO
- "DEDICATED TO" / "LEADING THE CHARGE"
- "We are a team of brand strategists, designers, and storytellers who believe in the power of brands to inspire devotion. We work with companies that are ready to lead, to challenge, and to make a difference."
- "READ MORE"

## §7 The People Behind the Brands
- "Mateo Cruz Works" / "THE PEOPLE BEHIND THE BRANDS"; portrait photos, one captioned "Mateo Cruz Works in New York" in page text.

## §8 OUR APPROACH
- "OUR APPROACH" / "WE DON'T JUST DESIGN BRANDS, WE BUILD THEM TO LAST." / "We are a team of brand strategists, designers, and storytellers who believe in the power of brands to inspire devotion." / "READ MORE"

## §9 REFLECTIONS
- "REFLECTIONS" / "THOUGHTS ON BRANDS, DESIGN, AND THE WORLD WE LIVE IN." Article tiles including "THE 180° TURN" and "BREAKING THE CODE: AI MEETS WELLNESS" / "VIEW ALL".

## §10 Footer
- "SIGN UP FOR OUR REFLECTIONS" / "Email" / "I have read and understood the Privacy Policy." / "Privacy Policy"
- "The Candy Works" / "100 Example Avenue" / "Fairview ST00000"
- "hello@mateocruzworks.example" / "© Mateo Cruz Works LLC" / "PRIVACY POLICY"

## §11 Second Page — The Works
- "THE WORKS" in very large white capitals on black.
- First case study: "GLENMERE:" / "REVITALIZING A LOCAL LEGEND" / "Breathing new life into the state's oldest brewery, celebrating Glenmere's Riverton roots, and introducing the beloved beer to a new generatio…" (cut off in view) / "READ MORE", over a red photo of beer cans and cases.
- Other entries: "Mateo Cruz Works:" / "COME ALIVE"; "LAKEHART: SETTLE THE SCORE"; "ARDELL: POWER IN NUMBERS, CLARITY IN CARE"; link "Next Page". Same newsletter footer.

## §8A Motion Table
Documented: 6, not yet observed: 2.

| No. | Motion/Element | Trigger/Location | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Preloader: blue "Mateo Cruz Works" with a white stroke drawn across | Load, reload / full screen | Verified | not recorded |
| 2 | Black screen, then hero appears | Load / hero | NOT OBSERVED | not recorded |
| 3 | Bright-blue scribble drawn/moving across the hero | Load / hero | Verified | not recorded |
| 4 | Full-screen blue menu wipes in, white stroke sweeps the links | Click "MENU" / header | Verified | not recorded |
| 5 | Blue menu panel wipes away sideways | Click a menu link | Verified | not recorded |
| 6 | Blue highlight band moves down the services list | Scroll / services | Verified | 150ms cubic-bezier(.39,.575,.565,1) |
| 7 | Work tiles and sections fade/slide in | Scroll into view / THE WORKS, DEDICATED TO, OUR APPROACH, REFLECTIONS | Verified | not recorded |
| 8 | Work tile hover change | Hover / THE WORKS tile | NOT OBSERVED | not recorded |

## Responsive
- Only one desktop size measured; other sizes not verified. Measured breakpoints 479/767/991px; container 940px.

## What Does Not Exist
- No cookie banner, login or age gate; no Work-tile hover change; no carousel, marquee or counter; no video playing; REFLECTIONS articles not opened.
- Page-data notes: the services list repeats five times in page text; one repetition reads "WEBSITES & SOCIAL MEDIAS". The build shows one set with "WEBSITES & SOCIAL MEDIA". Exact scribble shape not recorded; portraits not described individually.

## Build
- One self-contained index.html, inline CSS/JS, generic condensed sans stack, short preloader, SVG scribble drawn on load, full-screen blue menu wipe, scroll-driven services highlight, fade-ins, Home and The Works views, prefers-reduced-motion respected.

## Verify
- All copy verbatim; NOT OBSERVED rows not built; no external requests.
