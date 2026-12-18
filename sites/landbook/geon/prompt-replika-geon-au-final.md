# Cinder Press One — Property Developer Corporate Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds restrained corporate property sites: a full-screen taupe hero, very large pale-cream serif headlines, small plain sans-serif labels, dark charcoal image panels and a full-height slide-in menu.

## Goal
Build a 1:1 replica of the Cinder Press One site (https://cinderpressone.example), a fictional property and destination-development company in the fictional city of Harbourne, from the specification below. Build ONE self-contained HTML file (inline CSS/JS, no external assets, no original images — use labelled placeholders). Two views: the homepage and "Our Story" (hash route `#/our-story`).

## Rules
1. Copy text VERBATIM exactly as in the specification, including typos and missing spaces. Do not fix typos and do not complete truncated text.
2. NEVER invent hex colour codes or font names. Colours are described in words; in the build use the nearest standard named CSS colours (mixing named colours with color-mix() is fine). Fonts are generic families only (serif / sans-serif / monospace).
3. Every animation duration is "not recorded" unless the specification measures one. Do not invent duration numbers.
4. Do not use CSS text-transform for uppercase text — write the capitals LITERALLY.
5. No audio tag in the build (and no video tag).
6. Cookie/consent banners, email pop-ups and chrome overlays are NEVER replicated in the build.
7. Contradictions in the specification are recorded as they are on both sides; do not reconcile them.
8. Text that only exists in page data (placement not verified on screen) stays in the specification §12, NOT in the build.
9. Responsive behaviour beyond the observed desktop size: "not verified".
10. Animations whose status is NOT YET OBSERVED in §8A MUST NOT be built. Only Verified animations are implemented; durations and speeds that were not recorded use placeholder values and are noted in the diff report.

---

# Replica Specification

- Combined number: 279
- URL: https://cinderpressone.example
- Source: Landbook (DPS batch 16)
- Observed live: Friday 27 November 2026, 12:42–13:02 UTC
- Method: homepage loaded 2× (first load + one reload), scrolled top to bottom and back, key elements hovered 2×, one second page opened (Our Story). No form filled, no login, no cookie banner accepted/declined.
- Site type: property / destination-development company site (corporate + project portfolio).

## §1 Identity
- Site name: Cinder Press One
- Homepage URL: https://cinderpressone.example
- Second page opened: Our Story — https://cinderpressone.example
- Language: English.
- No loading screen with text, no cookie banner, no login gate, no age gate on either load.
- Load note: the first load and the reload both showed a solid taupe-grey-brown screen with only the white "Cinder Press One" logo, "ENQUIRE" and "MENU" in the header — no headline, text or image visible, and the screen stayed the same after waiting about 5 seconds.

## §2 Site Map
- Homepage (https://cinderpressone.example) — hero + 9 sections + footer/contact.
- Our Story (https://cinderpressone.example) — company story, statistics, process & values, history timeline.
- Other pages named in the menu (not opened): Our Team, Development Projects, Cinder Press One Living, Asset Management & Leasing, Maintenance Requests, Syndicate Opportunities, Leasing Opportunities, Career Opportunities, Articles, Enquire.

## §3 Colour Palette (word descriptions only; no hex codes published)
- Hero and page background: taupe-grey-brown.
- Text: white.
- Panels and image areas: dark charcoal-grey.
- Large headlines: pale cream serif.
- Labels and body text: plain sans-serif, small size.
- No hex colour codes recorded; all colours above are described in words.

## §4 Typography (no font names)
- Large headlines: serif, very large, pale cream.
- Labels and body text: plain sans-serif, small size.
- Logo: stylised lower-case "Cinder Press One" lettering in white.
- No font names recorded in the report; do not invent font names.

## §5 Layout
- Full desktop width; hero is one full screen of taupe with a very large headline at the bottom.
- Content sections: text block + large photo (project photos: modern building at dusk, shopping-centre interior, street at dusk).
- "OUR SERVICES" section: service cards with carousel controls "<" and ">".
- Footer/contact: block "Let's Shape Tomorrow." + address, phone, email, contact map, enquiry form, newsletter.

## §6 Navigation & Header
- No top menu bar with page links.
- The header shows only the "Cinder Press One" logo (left) and the buttons "ENQUIRE" and "MENU" (right).
- Clicking "MENU" slides in a full-height panel from the right. The (dark) menu panel contains:
  - "Our Story", "Our Team", "Development Projects", "Cinder Press One Living", "Asset Management & Leasing", "Maintenance Requests", "Syndicate Opportunities", "Leasing Opportunities", "Career Opportunities", "Articles", "Enquire"
  - "SOCIALS" — "Instagram", "LinkedIn", "Facebook"
  - "© Cinder Press One,2026"
- The panel closes (slides away) when a link is chosen or when it is closed.

## §7 Section Order & Content per Section (verbatim text)

### 7.1 Hero (page text)
- "SHAPING EXTRAORDINARY FOR 20 YEARS"
- "Established in 2004, Cinder Press One was founded with a singular mission to build outstanding destinations that enrich communities and stand the test of time."
- "Scroll to Explore"
- "Our Story"
- Note: the hero headline was only visible in a later screenshot, when the menu was open, as very large pale letters at the bottom of the screen, partly covered by the menu panel. The large hero image/video and the large image on the Our Story page also remained plain dark grey rectangles in the screenshots.

### 7.2 FEATURED
- "FEATURED"
- "Elsworth Exchange"
- "A transformative mixed-use development revitalising a key Harbourne precinct."
- "LEARN MORE"
- Large photo of a modern building at dusk, with a swimming pool in front.

### 7.3 Cinder Press One LIVING
- "Cinder Press One LIVING"
- "Cinder Press One Living is a boutique collection of residences, built on our award-winning retail and commercial legacy."
- "LEARN MORE"
- "Elsworth Exchange" / "HARBOURNE, EQ"

### 7.4 OUR TEAM
- "OUR TEAM"
- "Where Vision Meets Passion."
- "Our Team"
- "LEARN MORE"

### 7.5 OUR SERVICES
- "OUR SERVICES"
- "We are specialists in the creation, operation and optimisation of destinations. Explore our services."
- Service cards:
  - "DEVELOPMENT" / "Creating Enduring Destinations." / "LEARN MORE"
  - "LEASING & ASSET MANAGEMENT" / "Unlocking Value, Optimising Outcomes." / "LEARN MORE"
  - "Cinder Press One LIVING" / "Elevating the Everyday." / "LEARN MORE"
  - "SYNDICATION" / "Creating Opportunities to Invest." / "LEARN MORE"
- Carousel controls: "<" and ">" (the "<" control is disabled in the captured view).

### 7.6 LEASING OPPORTUNITIES
- "LEASING OPPORTUNITIES"
- "Larkfield & Co"
- "Your lifestyle destination."
- "LEARN MORE"
- Shopping-centre interior photo.

### 7.7 THE THATCHER COLLECTIVE
- "THE THATCHER COLLECTIVE"
- "Harbourne's first neighbourhood village."
- "LEARN MORE"
- Street-at-dusk photo.

### 7.8 LATEST ARTICLES
- "LATEST ARTICLES"
- "Insights and Announcements"
- "VIEW ALL ARTICLES"
- "Elsworth Exchange: Shaping the Future of Harbourne's Inner North" (and two other article tiles whose titles were not readable in the screenshot).

### 7.9 OUR LEADERSHIP
- "OUR LEADERSHIP"
- "People Behind the Progress."
- "MEET THE TEAM"
- Leadership carousel with portrait photos, name, job title and "VIEW PROFILE"; carousel controls "<" and ">".

### 7.10 Footer / contact area (from page text)
- "Let's Shape Tomorrow."
- "Connect With Cinder Press One."
- "ADDRESS" / "Suite 4, 50 Wren Road, Elsworth EQ 4010"
- "PHONE" / "07 5550 0142"
- "EMAIL" / "hello@cinderpressone.example"
- "LOCATION" (with a contact map)
- Enquiry form with "YOUR DETAILS*", "Name", "Email Address", "Phone Number", "ENQUIRY TYPE*" ("General Enquiry", "Project Enquiry", "Leasing Enquiry", "Property Management Enquiry", "Syndicate Management Enquiry", "Cinder Press One Living Enquiry", "Contact Our Team"), "PREFERRED CONTACT METHOD" ("Phone", "Email"), "COMPANY DETAILS" ("Company Name", "Address"), "YOUR MESSAGE*" ("Write message here"), "I consent to receive updates about Cinder Press One and its products and services." and "Submit" (no form field was filled).
- Newsletter: "Stay Up To Date" / "Sign Up For Our Newsletter" / "NEWSLETTER" / "Your Email".
- Footer links: "ADDRESS", "Suite 4, 50 Wren Road, Elsworth EQ 4010", "CONTACT", "07 5550 0142", "hello@cinderpressone.example", "SOCIALS" — "Instagram", "LinkedIn", "Facebook" — "© Cinder Press One,2026", "PRIVACY, TERMS OF USE", "SITE BY FOLIO NORTH • CODE BY</>".

### 7.11 Second page — Our Story (https://cinderpressone.example)
- "OUR STORY" / "Shaping Extraordinary.", below a large dark grey rectangle (video/image cover not rendered).
- "PICTURED" / "ROBIN HALLORAN, CEO, Cinder Press One".
- "Established in 2004, Cinder Press One was founded with a singular mission to build outstanding destinations that" [cut off in view].
- Statistics: "YEARS IN OPERATION" / "20"; "RETAIL/COMMERCIAL SPACE LEASED" / "OVER 100,000SQM"; "PROJECTS DEVELOPED" / "$300 MILLION".
- "We combine industry insights with community awareness to drive quality, value, and high functionalit" [cut off in view].
- "MEASURED SUCCESS" / "Diligence and integrity yield rewards. In a highly competitive sector, Cinder Press One has been a strong, consi" [cut off in view].
- "SOCIALLY RESPONSIVE" / "At heart, Cinder Press One is a family and people focused company in tune with economic drivers and social expec" [cut off in view].
- "OUR PROCESS AND VALUES" — "Agility & Purpose" / "We structure for agility and act with purpose."; "Collaboration" / "We collaborate to uncover relevant possibilities."; "Always Listening" / "We listen, we lead, we collaborate."; "Seeking Insights" / "We seek insights and apply best practice."; "Outcome Focused" / "We design for meaningful outcomes."
- "OUR HISTORY" — timeline:
  - "2001 Eastland Estates Woolstores completed. A landmark mixed-use development."
  - "2004 Established as Halloran Group."
  - "2015 Halloran Group expands into commercial and retail property management."
  - "2019 Halloran Group becomes Cinder Press One Property, reflecting our growth across multiple business pillars."
  - "2021 Cinder Press One begins managing The Thatcher Collective. The retail precinct in former Regional Games village."
  - "2022 Larkfield & Co opens. Our flagship retail precinct in Corran Bay."
  - "2022 Cinder Press One wins Property Council of Eastland's Excellence in Retail Development."
  - "2023 Cinder Press One Property becomes Cinder Press One, reflecting the diversity of our business pillars."
  - "2023 Cinder Press One launches Cinder Press One Living."
- Next-page link: "Our Team Where Vision Meets Passion. NEXT PAGE".

## §8 Components & Interaction
- "MENU" button: slides in the full-height menu panel from the right (see §8A rows 1–2).
- "ENQUIRE" button: present in the header (not clicked during observation).
- Menu panel: page links + "SOCIALS" + "© Cinder Press One,2026"; closes when a link is chosen.
- "OUR SERVICES" carousel: controls "<" and ">" ("<" disabled in the captured view; no slide change observed).
- "OUR LEADERSHIP" carousel: controls "<" and ">" with portrait cards + "VIEW PROFILE" (no slide change observed).
- Footer enquiry form: fields as listed in §7.10 (not filled).
- Newsletter form: "Your Email" (not filled).

## §9 Flow
- Enter the homepage (taupe screen, only logo + ENQUIRE + MENU) → click "MENU" → menu panel slides in from the right → choose a link (e.g. "Our Story") → panel slides away → destination page.
- Homepage scroll: FEATURED → Cinder Press One LIVING → OUR TEAM → OUR SERVICES → LEASING OPPORTUNITIES → THE THATCHER COLLECTIVE → LATEST ARTICLES → OUR LEADERSHIP → contact footer + enquiry form + newsletter.

## §11 Not Present / Not Observed
- No loading screen with text.
- No cookie banner.
- No login gate / age gate.
- No marquee, counter or looping motion observed.
- No slide change on either the Services or the Leadership carousel.
- The load behaviour of the hero headline and hero image/video was not observed (see §12).
- Two article tile titles in "LATEST ARTICLES" were not readable in the screenshot.
- The contents of the other menu pages (Our Team, Development Projects, etc.) were not opened.

## §12 Not Yet Certain
- The hero headline "SHAPING EXTRAORDINARY FOR 20 YEARS" was only visible later, when the menu was open, as very large pale letters at the bottom of the screen, partly covered by the menu panel. In the build the headline is shown normally; its late appearance during observation is recorded here and in the diff report as unverified behaviour (probably a slow fade-in or a hero video that did not render in the observation environment).
- The large hero image/video and the large image on the Our Story page remained plain dark grey rectangles in the screenshots — probably a rendering issue in the observation environment; in the build they are replaced by labelled placeholders.
- Text cut off in view ("Established in 2004, Cinder Press One was founded with a singular mission to build outstanding destinations that", "We combine industry insights with community awareness to drive quality, value, and high functionalit", "Diligence and integrity yield rewards. In a highly competitive sector, Cinder Press One has been a strong, consi", "At heart, Cinder Press One is a family and people focused company in tune with economic drivers and social expec") is quoted only up to the cut; the rest is not completed.
- "© Cinder Press One,2026" is written exactly like that (comma, no space after the comma) as in the report.
- "SITE BY FOLIO NORTH • CODE BY</>" is written exactly as in the report.
- Names and job titles in the "OUR LEADERSHIP" carousel were not readable in the report; leadership cards in the build use labelled placeholders.

## §13 Terminal Inspection — Measured CSS Values
The values below were measured by terminal inspection (homepage fetch + CSS download + CSS/HTML dissection) on 27 November 2026. They are only used to fill the Duration/Easing column of §8A where clearly tied to a row; anything not tied stays "not recorded". Font names and hex codes in this section are valid measured data — never use them in the build.

Source: https://cinderpressone.example — terminal check 27 November 2026, homepage 112,232 bytes, 1 CSS file, 57,330 characters in total.
- CSS: 1 file, /styles.1f533ef752b50fc8f3bc.css (57,330 bytes, HTTP 200).
- Fonts: a custom display serif (@font-face, one Book .woff2) and a custom grotesque sans, Regular + Medium (.woff2).
- Colour tokens: #867c73 (taupe), #f2eeea (cream), #353330, #292726, #007aff (generic carousel default).
- Main elements / inline styles: NO H1 in the raw HTML — the hero headline "SHAPING EXTRAORDINARY FOR 20 YEARS" is not in homepage.html (rendered by JS). CSS h1 rule: 65px desktop, 40px at max-width 768px, the custom display serif for .h1.alt. Inline transition styles: 11× `opacity:1;transition:opacity 500ms linear` — all on `<div data-placeholder-image>` (the static-site framework's image placeholder), not on sections/reveals.
- Durations and easing: menu panel `.overlay--menu` — `transition: transform .85s ease` (fixed right panel, translateX(100%)); backdrop `.overlay--bg` — `transition: opacity .5s ease`; `.menu-link` — `transition: color .3s ease`. Page transition: `.page--transition .inner.fade--in { animation: fadeIn .65s ease .45s forwards }`, fadeOut `.65s ease` (transition between pages, not a §8A animation). An open-source scroll-animation library is bundled in the CSS (default transition-duration .2s, options .25s–2s in 50ms steps; easing ease-out-cubic cubic-bezier(.215,.61,.355,1) etc.) — BUT no data-reveal / data-reveal-duration / data-reveal-easing attribute is on any element of the raw homepage, so its defaults are not used by any element and cannot be mapped to a §8A row. Other easings: 24 distinct cubic-beziers (1× each, from that library's definitions).
- Layout and mobile: @media breakpoints 400/650/768 (31×)/920/970/1024/1200/1270/1300px. Grid: `grid-template-columns: 1fr 1fr` at min-width 1200px. Most frequent border-radius 5px (7×). Font sizes: h1 65px, h2 42px, h3 33px, h5 18px.
- NOT YET OBSERVED: hero fade/slide duration (row 3), hero image/video (row 4), section fade/slide (row 5 — no reveal attributes on elements; the 500ms linear placeholder is not a section reveal), Services/Leadership carousels (rows 6–7). The .65s fadeIn/fadeOut page transition is not a §8A row.
- §8A durations changed: rows 1 and 2 → 850ms ease (the same menu panel, in and out).

## §8A Motion Table
Summary: Documented: 3, Not yet observed: 5.

| No. | Motion / Element | Trigger / Location | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Menu panel slides in from the right | Click "MENU" / header | Verified | 850ms ease |
| 2 | Menu panel slides away | Click a menu link or "CLOSE" / menu panel | Verified | 850ms ease |
| 3 | Hero headline fade/slide in (very late; only visible after the menu opened) | Page load / hero | NOT YET OBSERVED | not recorded |
| 4 | Hero image/video loads or plays | Page load / hero | NOT YET OBSERVED | not recorded |
| 5 | Sections and photos fade/slide in | Scroll into viewport / Featured, Cinder Press One Living, services, leasing, articles, leadership | Verified | not recorded |
| 6 | Services carousel slides | Controls "<" / ">" / "OUR SERVICES" | NOT YET OBSERVED | not recorded |
| 7 | Leadership carousel slides | Controls "<" / ">" / "OUR LEADERSHIP" | NOT YET OBSERVED | not recorded |
| 8 | Marquee, counter or looping motion | Anywhere on the homepage | NOT YET OBSERVED | not recorded |

§8A notes:
- Row 3: the hero headline appeared very late / only after interaction in this browser, consistent with a slow fade-in or a video-based hero that did not render — the exact behaviour cannot be verified.
- Row 5: in one view the "Larkfield & Co" text block was still empty while its photo was already visible — suggesting a delayed scroll reveal.
- Rows 6–7: carousel controls exist; no slide change was observed from hover alone, and no carousel was clicked.
- The durations of rows 1–2 were measured by terminal inspection (menu panel 850ms ease); the other rows stay "not recorded" — no other duration was measured visually or from the terminal.

## Responsive
- Measured at one desktop size only (the observation viewport); behaviour at other sizes is not verified — write "not verified" for responsive behaviour beyond the observed desktop. The build may stack to one column on narrow screens as a neutral fallback, and must honour prefers-reduced-motion (no slide or reveal motion).

## What Does Not Exist
- No loading screen with text, no cookie banner, no login or age gate, no pop-ups.
- No marquee, counter or looping motion; no carousel slide changes.
- No readable titles for the two other article tiles; no readable leadership names — use labelled placeholders, do not invent them.
- No `<video>` or `<audio>`; no external fonts, images or scripts.

## Build
One `index.html` with inline CSS and JS. Named CSS colours only (taupe, charcoal and cream built from named colours). Header with logo, "ENQUIRE" and "MENU"; full-height dark menu panel sliding in from the right with `transform .85s ease` and a backdrop `opacity .5s ease`, closing on link choice or "CLOSE". Homepage sections 7.1–7.10 in order with labelled placeholder panels for every photo, map and portrait; scroll reveal on sections (placeholder duration). Services and Leadership carousels show their controls ("<" disabled) but do not move. Hash route `#/our-story` shows section 7.11.

## Verify
- All copy matches §7 verbatim, including "© Cinder Press One,2026", "SITE BY FOLIO NORTH • CODE BY</>" and every [cut off in view] point.
- Capitals are written literally (no text-transform).
- Only the menu panel and the section reveal animate; no hero animation, no carousel motion, no marquee or counters.
- No hex colours or font names in the build; no `<video>`/`<audio>`, no external requests.
