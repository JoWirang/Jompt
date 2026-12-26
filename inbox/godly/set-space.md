---
title: Scoutledger — Every Scouted Place, Kept in One Private Library
sourceUrl: https://set.space/
siteType: Tech & SaaS
author: agot
tags: location library, film production, saas landing, serif editorial, scroll animation
---
# Scoutledger — Every Scouted Place, Kept in One Private Library

## Role
You are a senior front-end engineer building a marketing landing page for a fictional software product. You write semantic HTML, modern CSS with custom properties, and small vanilla JavaScript modules. You may use GSAP with ScrollTrigger from a public CDN for the scroll and entrance choreography, and you must also describe a free fallback using IntersectionObserver plus the Web Animations API so the page works with no library at all. You do not invent extra pages, dashboards, or account screens: this is one long landing page with a fixed header, a full-viewport hero, five numbered chapters, a pricing block, a short FAQ, and a footer.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and motion as closely as possible while every brand name, person, place, price, and sentence is fictional. The fictional product is Scoutledger, a private location library for film and television location professionals: scouts pin places on a map, attach photographs, contacts, notes, weather, and files, then filter the library and present shortlists to productions. The page should feel quiet, editorial, and confident — warm off-white paper, near-black ink, one vivid orange accent, a serif display face paired with a mono face for labels, thin hairline rules, and slow, soft fades rather than bouncy marketing motion.

## Rules
- One page only. Header links (About, FAQs, Sign in, Create account) are inert anchors pointing at example addresses such as https://scoutledger.example/about and never navigate to a real service.
- Every photograph, screenshot, map, and video is a labelled placeholder box: a flat tinted rectangle with a centred mono caption such as "Placeholder — location photograph, harbour warehouse at dawn". No external image URLs, no stock photography, no embedded real video.
- Copy is fictional and written for Scoutledger. Do not reuse sentences from any real product. Prices are written in words, never with currency symbols: for example "forty-nine ninety per month".
- Motion values in the motion table are measured values. Implement them exactly; do not round 750ms to 700ms or swap an easing for a similar one. Where a row is labelled JS-measured, the value comes from the reference site's script literals; where a row is labelled CDP-rendered, the value was observed in a real browser animation event; where a row is labelled CSS-measured, it comes from a stylesheet declaration that was not triggered during capture.
- Respect prefers-reduced-motion: every entrance and scroll animation collapses to an instant state change, the rotating showcase stops auto-advancing, and the hero text is fully visible on first paint.
- No analytics, no trackers, no map SDK keys, no third-party embeds. The map is a drawn placeholder with pins.
- Keep the page usable with JavaScript disabled: all copy visible, FAQ answers readable, showcase titles listed in order.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties on :root:
- --ink: #000000 (primary text in the light theme)
- --ink-soft: #1A1A1A (dark grey, panel backgrounds, borders on dark)
- --grey-mid: #5B6670 (secondary text, captions)
- --grey-pale: #929292 (tertiary text, disabled states)
- --stone: #CFCEC4 (warm light grey, hairlines and card fills)
- --paper: #F5F5F4 (off-white page background)
- --white: #FFFFFF (cards, reversed text)
- --brown: #8A653C (rare warm accent, progress and tags)
- --blue: #4A73AB (rare cool accent, links inside body copy)
- --orange: #FF5900 (the single loud accent: primary button, focus rings, active states)
- --panel: #272727 (dark theme highlight surface)
- --panel-light: #EEEEEE (light theme highlight surface)
The page ships a light theme by default and a dark theme that inverts ink and paper: in dark mode --ink becomes #FFFFFF, --paper becomes #000000, secondary text becomes #929292, and the translucent overlay becomes rgba(255, 255, 255, 0.85) instead of rgba(0, 0, 0, 0.85). The orange #FF5900 never changes between themes. Wide-gamut displays may use display-p3 equivalents of the same values; the hex values above are the fallback and the ones to match in screenshots.

Typography: two families only. Display and body serif: a transitional serif in the spirit of "Quadrant", fallback Georgia, serif. Labels, buttons, eyebrows, numerals, and captions: a mono face in the spirit of "Pressura Mono", fallback ui-monospace, monospace. Do not load the real commercial fonts; use a free serif (for example Source Serif or Newsreader) and a free mono (for example IBM Plex Mono) with the same roles.
- Hero headline (.h1): serif, 2rem base size scaling up with viewport to roughly 64px on desktop, line-height 115%, letter-spacing 0, weight 400. It is set in two lines with a parenthetical word tucked into the second sentence.
- Chapter headlines: serif, about 40px desktop, line-height 115%.
- Body copy: serif, 18px to 20px, line-height 140%, colour --ink-soft.
- Eyebrows and feature labels: mono, 12px to 13px, uppercase, letter-spacing 0.08em.
- Buttons: mono, 13px, uppercase, padding 12px 20px, 1px solid border, border-radius 4px (0.25rem), background transparent or --orange for the primary action with white text.
- Hairlines: 1px solid var(--stone) in light mode, 1px solid #272727 in dark mode. Cards use border-radius 4px and a 1px border, never a drop shadow.

Layout constants: page gutter 24px (1.5rem) on mobile, widening to 64px on desktop; content column max-width about 1440px; chapter vertical padding 96px to 160px desktop, 64px mobile; feature grids use four columns on desktop (column-4), two on tablet, one on mobile, gap 24px. Breakpoints measured in the stylesheet: 1200px, 1000px, 950px, 760px, 550px, and 500px, with 550px carrying most mobile rules.

## §2 Fixed header
A fixed header, height about 64px, transparent over the hero and gaining a paper background with a hairline bottom border after scrolling. Left: the wordmark "Scoutledger" in serif with a small square mark. Centre-left: mono links "about" and "faqs", lowercase. Right: a live local clock in mono (hours, minutes, am/pm, updating every second), then "sign in" as a text link and "create account" as an outlined button; a filled orange "join" button appears on narrow screens. On mobile the centre links hide and only wordmark, clock, and join remain. Header link hover: colour transitions to --orange over 250ms with the default ease (CSS-measured: background-color .25s, color .25s on interactive elements). The clock is decorative; if JavaScript is off, render a static time.

## §3 Hero — full viewport landing
The hero is exactly 100svh tall, flex column, centred, overflow hidden, padding 64px top and 24px sides, bottom border removed. Behind the text sits a full-bleed placeholder panel labelled "Placeholder — slow aerial drift over a coastline location library map", tinted --stone at low opacity, with a soft blur-and-fade as the visitor scrolls (see motion table row 3). Content, centred, max-width about 900px:
- A small square icon mark above the headline (three icon glyphs appear across the page; here one centred mark, 32px).
- Headline, two lines: "All your locations," then "together at last." Each line is a span that starts translated down and transparent, then rises in sequence.
- Sub-headline in serif with a parenthetical aside: "A (thoughtfully) designed location library for the screen industry."
- Two buttons side by side: filled orange "Create a free account" and outlined "Book a demo".
- A one-line summary under the buttons in grey-mid: "Scoutledger is your private database to store, organise and showcase every place you have scouted."
Entrance choreography is JS-measured from the reference script: headline spans fade and rise with stagger 750ms between lines, duration 1250ms, ease power2.out; the icon and paragraph fade in over 1500ms starting at 2000ms; the buttons fade in over 1500ms starting at 3000ms. Initial hidden states live in CSS only when a js class is present on the html element, so a failed script never leaves text invisible. Reduced motion: everything visible immediately, no stagger.

## §4 Chapter 01 — Gather
Each chapter opens with a mono chapter number ("01"), a serif headline, one supporting sentence, then a feature grid. Chapter 01 headline: "Gather location data". Supporting line: "Drop a pin on the map and bring every photograph, contact, note and file for that place together in one record." Below, a wide screenshot placeholder (aspect ratio about 16/10, radius 4px, hairline border) captioned "Placeholder — location record with map pin, photo strip and notes". Under it, a four-column grid of six feature blocks, each with a mono uppercase label and one serif sentence:
- NOTES AND ATTACHMENTS — Keep notes on each location and store the files that belong with it.
- AREAS — Split a large location into smaller areas that are easier to manage.
- TAGS — Tag and sort locations your way, not ours.
- FULL RESOLUTION IMAGES — Store and download uncompressed photographs.
- IMAGE METADATA — Read capture time and coordinates straight from each file.
- CONTACTS — Keep owner and caretaker details beside the place they belong to.
- WEATHER — Current conditions for every location, plus a fourteen day forecast.
(Seven blocks; the grid wraps to a second row.) Feature blocks rise into view on scroll: JS-measured duration 2000ms, stagger 200ms, from y 60px and opacity 0, ease power3.out, triggered when the section top reaches 90% of the viewport, once only.

## §5 Chapter 02 — Grow
Headline: "Grow your library". Supporting line: "Your value as a location professional compounds over time, in a library that grows with you from production to production." Layout: two-column, text left, a tall screenshot placeholder right captioned "Placeholder — library grid of scouted places across three productions". A row of three small stat blocks in mono: "places kept", "productions served", "years of scouting" with fictional figures written as words where they resemble prices; plain counts may be numerals. Word-mask headline reveal applies here and to chapter headlines generally: JS-measured, each word wrapped in an overflow-hidden inline-block mask, words rise from y 50px and opacity 0 to rest, duration 750ms, stagger 30ms per word, ease power3.out, trigger at section top 85% of viewport, once only.

## §6 Chapter 03 — Find, with rotating video showcase
Headline: "Find your locations". Supporting line: "Filter, search and surface the right place in seconds, with tools built for the way scouts actually think." The centrepiece is a rotating showcase: four titles stacked on the left, a 16/9 media panel on the right. Titles (mono label plus serif sentence):
- PLAIN-LANGUAGE SEARCH — Describe the place you need and let the library do the rest.
- INTERACTIVE MAPS — Pin locations precisely on a dynamic, searchable map.
- SMART FILTER — Find places by distance, district, country and more.
- CUSTOM ORGANISATION — Arrange locations your way with tags, features and collections.
Behaviour, CDP-rendered and JS-measured: the active title is full opacity, inactive titles dim; clicking a title selects it and restarts the timer; hovering the showcase pauses rotation, leaving resumes it; auto-advance every 6000ms. The media panel crossfades: the incoming panel transitions opacity 0 to 1 over 750ms ease (CDP-rendered, one event observed), titles transition opacity over 250ms ease (CDP-rendered, three events observed). Panels are labelled placeholders: "Placeholder — search demo video", "Placeholder — map demo video", "Placeholder — filter demo video", "Placeholder — organisation demo video". No real video files. Reduced motion: no auto-advance; titles remain clickable and the crossfade becomes instant.

## §7 Chapter 04 — Present and collaborate
Headline: "Present and collaborate". Supporting line: "Work with your team and build pitch-ready presentations in minutes, not evenings." Four feature blocks in a row:
- COMMENTS — Discuss a location in place, beside its photographs.
- WORK TOGETHER — Share a project with exactly the people who need it.
- PITCH-READY — Presentations that look like you spent all week on them.
- DOWNLOAD — Export full-resolution files for the art department.
A wide screenshot placeholder below captioned "Placeholder — presentation deck built from a shortlist". Same scroll-rise choreography as chapter 01 (2000ms, stagger 200ms, y 60px, power3.out, trigger top 90%, once).

## §8 Chapter 05 — Privacy, walkthrough, and calls to action
Headline: "Privacy first, always". Supporting line: "Stay in control of your location data. Decide what to share, and what stays private." Four blocks:
- ALWAYS YOURS — Full ownership of your files and images. Your data is never sold.
- LOCAL HOSTING — Regional hosting for speed and security, global servers on request.
- PRIVATE BY DEFAULT — Locations are visible only to people you explicitly invite.
- SECURE BACKUPS — Daily offsite backups keep the library safe.
Then a centred block: serif headline "Watch a walkthrough" with a play button over a 16/9 placeholder captioned "Placeholder — two minute product walkthrough". Clicking play swaps the caption to "Placeholder — walkthrough playing" (no real media). Below: "Made for productions big and small" and an orange "Get started for free" button.

## §9 Pricing
Headline: "Plans". Three cards in a row, hairline borders, radius 4px, generous padding (32px), mono plan names, serif prices written in words:
- Starter — Free, forever. Up to twenty-five locations and ten gigabytes of files and images.
- Professional Monthly — forty-nine ninety per month. Unlimited locations, one terabyte of cloud storage.
- Professional Yearly — five hundred twenty-nine ninety per year. Unlimited locations, one terabyte of cloud storage.
Each card has an outlined button "Start with Starter" / "Choose monthly" / "Choose yearly". Two note rows under the cards with hairline tops: a guild partnership note ("Members of the fictional Location Managers Guild receive thirty percent off an annual plan", link "Visit the guild website" to https://guild.example) and a student note ("Currently enrolled students receive twelve months of complimentary professional access", link "Contact us" to https://scoutledger.example/contact). Card hover: border colour deepens to ink over 250ms ease (CSS-measured).

## §10 FAQ
Headline: "Frequently asked questions". Three accordion rows, hairline top border each, serif question left, a plus glyph right that rotates to a cross when open. Questions and fictional answers:
- Is Scoutledger a marketplace? — No. It is not for finding locations; it is for adding and organising your own. Everything in your database is yours alone, not a shared pool.
- Where are my files stored? Are they safe? — Files and images live on secure, geographically distributed cloud servers, backed up daily to an offsite location.
- Is Scoutledger competitively priced? — It is priced against general file-hosting services while including tagging, searching, contact management and presenting. Plans start at forty-nine ninety per month with one terabyte of storage.
Accordion motion is CSS-measured from the reference stylesheet family: answer container expands with a 600ms ease-in-out expand animation (keyframes expand), the plus glyph rotates over 200ms ease, and the row background fades over 200ms ease. Only one row open at a time; rows are real buttons with aria-expanded. A "View all FAQs" link under the list points to https://scoutledger.example/faqs. Reduced motion: instant open and close.

## §11 Footer
Footer on paper with a hairline top border. Large serif wordmark "Scoutledger" split across two lines at about 96px desktop. A land acknowledgement paragraph in small serif (fictional wording, respectful, generic): "Scoutledger acknowledges the Traditional Custodians of the land on which we work and live, and pays respect to Elders past and present." Link columns in mono: Roadmap, Terms, Privacy, Media, Walkthrough; contact email hello@scoutledger.example; social links labelled instagram and linkedin pointing at https://social.example/scoutledger. A fictional street address in three lines: "Unit 4, Lantern Yard / 15 Phoenix Lane / Brunswick, Victoria". Copyright line: "Copyright 2026 Scoutledger, all rights reserved". Footer links hover to orange over 250ms ease.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. GSAP-driven tweens do not emit browser animation events, so GSAP rows are JS-measured and labelled as such; the CSS showcase crossfade was observed directly in a browser capture (four genuine events: three title opacity transitions at 250ms ease, one panel opacity transition at 750ms ease; two spinner rotations at 1000ms linear were loader artefacts and are excluded from the count, though the spinner itself is specified in row 12 for completeness). Library for all JS rows: GSAP 3 with ScrollTrigger; free alternative: IntersectionObserver to trigger plus element.animate with the same durations and a cubic-bezier approximation of the named ease (power2.out approximates cubic-bezier(0.25, 0.46, 0.45, 0.94); power3.out approximates cubic-bezier(0.215, 0.61, 0.355, 1)). Reduced-motion fallback for every row: final state applied instantly, no stagger, no auto-advance, no blur scrub.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Hero headline lines, on load | opacity 0 → 1, translateY 24px → 0 | 1250ms, stagger 750ms between lines | power2.out | JS-measured |
| 2 | Hero icon and sub-headline, on load | opacity 0 → 1 | 1500ms, delay 2000ms | power2.out | JS-measured |
| 3 | Hero buttons, on load | opacity 0 → 1 | 1500ms, delay 3000ms | power2.out | JS-measured |
| 4 | Hero background panel, scroll scrub | opacity 1 → 0, blur 0px → 12px over first 50% of viewport height of scroll | scroll-linked, no fixed duration | linear scrub | JS-measured |
| 5 | Chapter headline words, scroll into view (top 85%) | translateY 50px → 0, opacity 0 → 1, word masks overflow hidden | 750ms, stagger 30ms per word, once | power3.out | JS-measured |
| 6 | Feature blocks, scroll into view (top 90%) | translateY 60px → 0, opacity 0 → 1 | 2000ms, stagger 200ms, once | power3.out | JS-measured |
| 7 | Showcase media panel, auto-advance 6000ms or title click | opacity 0 → 1 crossfade | 750ms | ease | CDP-rendered |
| 8 | Showcase titles, active state change | opacity dim → full | 250ms | ease | CDP-rendered |
| 9 | Header and footer links, hover | colour ink → #FF5900 | 250ms | ease | CSS-measured |
| 10 | Buttons, hover | background-color and colour swap | 250ms | default ease (not stated) | CSS-measured |
| 11 | FAQ answer, click to open | height 0 → auto with fade (expand keyframes) | 600ms | ease-in-out | CSS-measured |
| 12 | Loading spinner (lightbox and document viewer) | rotation 0deg → 360deg, infinite | 1000ms | linear | CDP-rendered, artefact class |
| 13 | Generic fade-in utility (dialogs, toasts) | opacity 0 → 1 | 600ms, and a 1000ms variant | ease-in-out | CSS-measured |
| 14 | Slide-in panel (menus, drawers) | translateX 100% → 0 with background fade | 750ms | cubic-bezier(0, 0, 0.2, 1) | CSS-measured |
| 15 | Image hover inside location cards | transform scale 1.04 → 1, address label opacity 1 → 0 | 200ms transform, 200ms opacity | ease | CSS-measured |
| 16 | Skeleton placeholder shimmer | background position sweep, alternate, infinite | 1000ms | linear | CSS-measured, artefact class |
| 17 | World map background drift (footer or hero variant) | background-position pan, infinite | 80000ms | linear | CSS-measured |
| 18 | App icon border spin (decorative) | conic border rotation, infinite | 20000ms | ease-in-out | CSS-measured |
| 19 | Filter and chip transitions (library UI hints) | opacity 0 → 1 | 150ms to 200ms | ease | CSS-measured |
| 20 | Theme toggle | background-color and colour crossfade page-wide | 250ms | ease | CSS-measured |

Scroll behaviour summary: chapters reveal once and never re-hide; the hero background scrubs with scroll position; the header gains its background after about 40px of scroll; no scroll-jacking, no pinned sections, native scrollbar. The showcase pauses on hover and on focus within, and stops entirely under reduced motion.

## Responsive
Breakpoints: 1200px, 1000px, 950px, 760px, 550px, 500px.
- At 950px and below: feature grids drop from four columns to two; pricing cards stack with full width; chapter two-column layouts become single column with the placeholder below the text.
- At 760px and below: showcase titles move above the media panel as a horizontal scroll row; hero headline steps down; footer wordmark steps down to about 56px.
- At 550px and below (the main mobile breakpoint, carrying most rules): single-column everything; header shows wordmark, clock, and join only (centre links and sign-in hide); hero padding 24px sides, buttons full width stacked; feature blocks full width with hairline tops; FAQ questions 18px; gutter 24px. Mobile viewport target 390 by 844: no horizontal overflow, hero exactly 100svh, tap targets at least 44px.
- Hover-only effects (card image scale, link colour) are wrapped in a hover-capable media query so touch devices never stick in a hover state.
- The clock, chapter numbers, and mono labels never wrap; long words in headlines break cleanly.

## What does not exist
- No real map, no geocoding, no weather API, no uploads, no accounts, no checkout. Buttons are inert example links.
- No lightbox or document viewer beyond the spinner specification; the reference page contains hidden viewer markup, but this replica omits the viewers themselves.
- No blog, no careers page, no pricing toggle beyond the three fixed cards.
- No cookie banner, no chat widget, no newsletter form.
- No dark-mode toggle UI is required, though the dark palette variables are defined; if you add a toggle, use the 250ms crossfade in row 20.
- No photographs or videos of any kind: labelled placeholders only.

## Build
Single HTML file with embedded CSS and JS, or a small static project with one stylesheet and one script; either is acceptable. Use semantic landmarks: header, main, section per chapter with aria-labelledby, footer. Define palette and type as custom properties. Add the js class to the html element from an inline script in the head so hidden initial states only apply when animation will run. Implement the showcase as a small state machine (index, timer, pause on hover and focus, click to select, restart timer on manual select, 6000ms interval). Implement the clock with a one-second interval. Implement FAQ as buttons toggling aria-expanded and a max-height or grid-rows transition matching row 11. For GSAP rows, load GSAP and ScrollTrigger from a CDN and register ScrollTrigger once; guard every animation behind a matchMedia reduced-motion check. If GSAP fails to load, the IntersectionObserver fallback must still reveal all content within 500ms of it entering the viewport. Placeholder boxes: aspect-ratio set, background var(--stone) at 40% opacity or var(--panel-light), 1px hairline border, centred mono caption in --grey-mid, role img with an aria-label repeating the caption.

## Verify
- Load at 1920 by 1000: hero fills the viewport, headline lines rise with a clear 750ms stagger, buttons appear last at about 3000ms, no horizontal scrollbar.
- Scroll slowly: hero background blurs and fades by half a viewport of scroll; each chapter headline words rise once; feature blocks rise with 200ms stagger and stay.
- Showcase: panels crossfade every 6000ms over 750ms; titles dim and brighten over 250ms; hover pauses; click selects and restarts the timer.
- FAQ: one row open at a time, expand feels like 600ms ease-in-out, plus glyph rotates.
- Resize to 390 by 844: header collapses to wordmark, clock, join; grids single column; no overflow; buttons full width.
- Enable reduced motion in the OS or devtools: all text visible instantly, showcase does not auto-advance, no blur scrub.
- Disable JavaScript: all copy, pricing, and FAQ answers readable; placeholders labelled.
- Check the palette with a colour picker: orange is exactly #FF5900, paper #F5F5F4, ink #000000, stone #CFCEC4.
- Confirm no currency symbols anywhere, prices in words, and every external-looking link ends at an example address.
