---
title: Saltmere Expeditions
sourceUrl: https://www.kudanil.com/
siteType: Restaurant & Hospitality
author: tole
tags: luxury yacht, expedition travel, charter, editorial, immersive
---

# Saltmere Expeditions — Private Yacht Voyages

## Role
You are a senior front-end developer and interaction designer building a single-page marketing site for a fictional private expedition yacht. Reproduce the structure, rhythm, typography scale, colour discipline and motion character described below. All brand names, people, places, publications, prices and copy in this specification are invented placeholders; keep them fictional in the build.

## Goal
Create a long, cinematic, scroll-led homepage that sells a fully crewed private yacht charter through a fictional archipelago. The page must feel quiet, expensive and editorial rather than salesy: full-bleed sea imagery, very large serif-flavoured display headings, small uppercase navigation, generous sand-coloured breathing room, numbered expedition seasons, an interactive map-like destination rail, a tabbed tour of life on board, journal stories, a press list, a newsletter block and a contact footer with a slow marquee. A visitor should understand within one screen that this is a private, bespoke voyage, and by the end should have a clear path to send an enquiry.

## Rules
- Build one self-contained page; no external images, fonts, libraries or network calls. Every photograph is a labelled placeholder box (for example "Placeholder: yacht at anchor at dawn, turquoise bay, limestone cliffs") with a subtle gradient or hatch so layout and aspect ratios read correctly.
- Use only the palette in §1. Do not introduce additional hex colours anywhere.
- Type by character, not by named proprietary fonts: an elegant high-contrast serif for display headings, a clean neutral grotesque sans for body and navigation, and letter-spaced uppercase micro-labels.
- Never add a cookie banner, consent bar, pop-up, chat widget, age gate or newsletter modal. The only form feedback is inline.
- Motion must follow §8A exactly where a duration is given. Where §8A says "not recorded", use a restrained fade or no animation; never invent a millisecond value and present it as measured.
- Respect `prefers-reduced-motion`: disable the marquee, word reveals, parallax and hover flips, and show all content in its final state.
- All links are inert placeholders pointing to sections on the page or to `.example` addresses. Email links use `hello@saltmere.example`. Never use a real domain.
- Keep interactive elements keyboard reachable with visible focus rings, and give every placeholder image an accessible label describing the intended photograph.

# Replica Specification

## §1 Palette and type
Measured colours, and the only hex values permitted in the build:

- Deep sea navy `#003357` — primary ink, header text on light grounds, dark section backgrounds, buttons.
- Warm sand `#f2ebe3` — the dominant page ground; most sections sit on sand rather than white.
- White `#fff` — text and hairlines over imagery and over navy, card surfaces.
- Pale lagoon blue `#b6d9f1` — sparing accent: map markers, active states, small highlights over navy.
- Stone grey `#b0b4b6` — secondary text, captions, inactive numerals, hairline borders on sand.
- Charcoal `#333` — body copy where pure navy would feel too blue, form field text.

That is six distinct hex values in total; do not add a seventh. Tints and transparency must be produced with opacity on these colours, not new hex values.

Typography scale (desktop, fluid between breakpoints): display headings reach roughly 7.2rem to 12rem with tight line-height near 1.0 and slight negative tracking; section headings around 4.4rem; sub-headings 3.2rem to 3.6rem; lead paragraphs 2rem to 2.4rem; body copy 1.6rem to 1.8rem; navigation and labels 1.4rem uppercase with wide letter-spacing; captions and meta 1.2rem to 1.4rem. Headings are serif, sentence case, often split across two or three lines with one italicised word. Body text is sans, left-aligned, never justified, with a comfortable measure of about 55 to 65 characters.

Shape language: cards and image frames use modest corner radii, most often the equivalent of 0.4rem to 0.8rem, occasionally 1.2rem for large panels; pills and circular icon buttons are fully round. Borders are 1px hairlines. Shadows are almost absent; depth comes from imagery, overlap and colour blocking.

## §2 Header and navigation
A fixed header sits over the hero. Left: a compact wordmark "SALTMERE" with a small wave glyph. Centre or right: uppercase menu items — Expeditions, The Yacht, Our Story, Journal, Schedule, Contact. Each label is a double-stacked text flip: on hover the visible word rolls upward and an identical copy rolls in from below (see §8A). Far right: a pill button "Get in touch" in navy with sand text, also using the flip treatment. On scroll the header gains a translucent sand backdrop with blur, shrinks slightly, and hides when scrolling down fast, returning on scroll up. On mobile the menu collapses to a hamburger button whose border colour transitions on tap; opening it reveals a full-height navy panel with large serif links. A custom circular "Drag" cursor badge appears over draggable rails on desktop only.

## §3 Hero
A full-viewport hero: a labelled placeholder for an aerial photograph of a steel expedition yacht crossing deep blue water toward green volcanic islands. Overlaid near the bottom left, a small uppercase eyebrow "Private expeditions · Velora Archipelago", then a huge two-line serif headline "Adventure for the restless soul", with "restless" in italic. Beneath it a short paragraph: "Sail aboard a private expedition yacht to the far edges of the Velora Archipelago, where curated journeys await travellers who have seen it all, done it all, and still want more." A scroll cue — a thin vertical line with the word "Scroll" — sits bottom right. Headline words reveal one by one on load with the word-rise motion in §8A. No buttons compete with the headline; the header call to action carries that job.

## §4 Introduction and expedition seasons
On sand, a two-column introduction: left, a large serif statement "Adventure across nine hundred islands"; right, two paragraphs explaining fully customised itineraries, private surf breaks, reef diving and village visits, ending with an underlined text link "Explore expeditions" whose underline sweeps in on hover.

Below, a draggable horizontal rail of four numbered season cards, each a tall image placeholder with a large outlined numeral, season months and a fictional region name:
1. April – October — The Tarnwick Reefs
2. May – October — Beyond Mount Caldera
3. March – April and September – November — The Amber Isles
4. October – March — The Glasswater Coast

A hint "Swipe to explore →" sits above the rail. Cards are roughly portrait ratio, radius 0.8rem, image zooming gently on hover while a navy overlay fades in from the bottom. Beside or beneath the rail, include a stylised map panel: a navy field with pale lagoon markers for each region; hovering a marker highlights the matching card and the marker's border and fill transition per §8A. Marker labels are fictional place names only.

## §5 The yacht
A split section: sticky left column with heading "A spacious, stable yacht of steel", a paragraph contrasting the vessel's length with traditional wooden schooners while claiming the highest space-to-guest ratio in its fictional fleet, and a pill button "Explore the yacht". Right column: a large image placeholder of the yacht's profile at anchor, followed by a two-by-two grid of smaller placeholders (bow deck, stern platform, bridge, sun deck). Clicking a gallery image opens a lightbox-style zoom overlay with a round close button; the overlay fades and scales per §8A, and Escape closes it. Thumbnail strips under the main image cross-fade with the longer 1200ms treatment in §8A.

## §6 Life on board — numbered tabs
A full-width section, navy ground, white text. Four numbered tabs run down the left or across the top: 01 Cabins, 02 Dining, 03 Guest Areas, 04 Activities. Selecting a tab swaps the right-hand panel: a wide image placeholder plus a heading and paragraph.
- Cabins: "Eight above-deck cabins for up to sixteen guests, each with floor-to-ceiling windows, an en-suite bathroom and a private balcony — identical, so nobody draws the short straw."
- Dining: "The top deck is the heart of the boat, where days wind down over shared meals built from whatever the nearest island market offered that morning."
- Guest Areas: "Over a thousand square metres of guest space across several decks: sun loungers, a library corner, and quiet places to watch the sea go by."
- Activities: "Dive reefs, paddle mangrove channels, hike ridge trails, or simply swim at sunset — the crew shapes each day to your pace."

The active tab numeral fills with pale lagoon blue; inactive numerals are stone grey. Panel changes animate the grid columns and opacity per §8A rather than hard-cutting. Tabs must work with arrow keys.

## §7 Story, crew and itineraries
Back on sand, three editorial columns with small image placeholders, serif sub-headings and short paragraphs:
- "A family affair" — owners and crew described as one extended family; guests leave as relatives, not customers.
- "An experienced crew" — a fictional captain, Mara Ellison, with twenty-eight years aboard; hospitality staff from boutique hotels; guides with full certifications.
- "Personalised itineraries for every sailing" — no fixed route; weather, swell and mood steer the day, from a village visited twice a year to a torch-lit swim through a sea cave.

Each column ends with a "Read more" text link with the sweeping underline.

## §8 Journal and press
A journal section headed "From the page to the passage" with the line "Some destinations are written about. We reach them by sea." Three article cards with image placeholders, category labels and fictional headlines, for example "The Amber Isles, where nutmeg once bought an empire", "A new benchmark in surf travel, tested at Tarnwick" and "Refreshed, refined and ready: inside a scheduled survey refit". Card images scale and sharpen on hover per §8A. Prev/next round arrow buttons sit at the section edge; disabled states fade to stone grey.

Below, an "As seen in" press list: rows of fictional publication names — The Meridian Review, Salt & Sail Quarterly, The Glasswater Gazette, Harbourlight Magazine, The Long Voyage Journal — each row a hairline-separated line with a short fictional headline and a year. Rows highlight on hover with a background sweep; the whole row is a placeholder link.

## §8A Motion Table
Durations and easings below are measured values from rendered observation and stylesheet dissection. Loader, spinner and consent artefacts were excluded from the counts and must not be recreated. Anything not listed here is "not recorded" — keep it still or use a plain fade without claiming a measured timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / scroll into view | Headline and section title words | Each word rises and fades in, staggered | 600ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) |
| Hover | Navigation and button labels | Double-stacked text flip, copy rolls up | 650ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Hover | Pill buttons | Background and text colour swap | 650ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Scroll | Header | Hide on scroll down, return with blurred backdrop | 650ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Hover | Map markers | Border colour and fill change | 400ms | ease |
| Hover | Destination thumbnails | Scale up with filter sharpen | 1000ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) |
| Tab select | Life-on-board panel | Grid columns re-flow, panel fades | 450ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Gallery change | Yacht gallery items | Transform settle at varied durations | 600ms–1000ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) |
| Gallery change | Thumbnail inner image | Cross-fade and settle | 1200ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) |
| Hover | Thumbnail overlay | Opacity fade | 600ms | ease |
| Hover | Journal card image | Scale and filter change | 650ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Hover | Text links | Underline sweep | 650ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| Drag | Custom drag cursor badge | Scale and fade in | 450ms | ease |
| Continuous | Footer marquee | Infinite horizontal loop | 56000ms | linear |
| Tap | Mobile hamburger | Border colour transition | 600ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) |
| — | Parallax speed of hero image | not recorded | not recorded | not recorded |
| — | Lightbox open/close timing beyond fade | not recorded | not recorded | not recorded |
| — | Smooth-scroll inertia parameters | not recorded | not recorded | not recorded |

Smooth scrolling may be approximated with native CSS smooth behaviour for anchor jumps only; do not hijack the wheel. Word reveals must not hide content from assistive technology or from no-JavaScript rendering.

## §9 Newsletter, contact and footer
Newsletter block on sand: heading "Stay in the current", one line "Journal notes, new itineraries and voyage news, sent occasionally.", an email field and a navy pill submit button. On submit, validate in place: success replaces the form with "Thank you — your submission has been received."; failure shows "Something went wrong while submitting the form." No modal, no redirect.

Final contact section over a full-bleed placeholder of guests jumping from a pier into clear water: huge serif heading "Embark on your next adventure", a "Get in touch" pill button, and the line "Send us a request and we will be in touch shortly." Contact details are fictional: `hello@saltmere.example`, a fictional harbour office address in Port Velora, and a note "We respond within a few hours." A short enquiry form (name, email, preferred season, message) may sit beside the details, with the same inline feedback pattern.

Footer: navy ground. A slow marquee repeats "Saltmere Expeditions — Sail further —" using the 56000ms linear loop. Below: small columns for Expeditions, The Yacht, Journal and Schedule; placeholder links for FAQs, Privacy Policy, Terms and Conditions and Advisor Access; and a copyright line with the fictional brand and year. The marquee pauses on hover and is static under reduced motion.

## Responsive
Breakpoints at approximately 991px, 767px and 479px, with an extra-wide adjustment above 1920px that caps content width. Desktop (1440×900) was fully observed: multi-column editorial grids, draggable season rail, sticky yacht column, tabbed navy section. Mobile (390×844) was observed for the header, hero and early sections: navigation collapses to a hamburger, headings scale down fluidly, columns stack, the season rail becomes a swipeable snap row, tabs become a horizontal scroll row above the panel, and the footer marquee continues. Deep-scroll mobile behaviour of the gallery lightbox and press list was only lightly verified, so keep those interactions simple and robust rather than pixel-claiming them: the lightbox must fit the viewport with a reachable close button, and press rows must wrap without horizontal scrolling. Touch targets are at least 44px. No horizontal page scroll at any width; rails scroll internally with visible affordances.

## What does not exist
No booking engine, availability calendar, pricing table, cabin selector, account login, search, language switcher, live chat, cookie or consent banner, pop-up, video player, audio, map with real geography, or social feed. Prices, if mentioned at all in copy, stay vague ("private charter, priced per voyage") rather than numeric. There is no second page: every nav item anchors to a section of this page or is an inert placeholder.

## Build
Build a single HTML file with embedded CSS and vanilla JavaScript. Structure it semantically: header, main with one section per §3–§9, footer. Implement the word-rise reveal with an intersection observer that adds a class once per heading; the text flip with duplicated label spans inside an overflow-hidden wrapper; the season rail with native overflow scrolling plus pointer drag on desktop; tabs with proper tablist semantics; the lightbox as a dialog element; the marquee with duplicated content translating minus fifty percent. Placeholder imagery: use divs with aspect-ratio, a navy-to-lagoon gradient at low opacity over sand, and a centred caption label naming the intended photograph. Keep the whole file dependency-free and functional with JavaScript disabled except for tabs, lightbox and reveals, which must degrade to visible static content.

## Verify
Check before finishing: only the six §1 hex values appear anywhere; headings use the serif character and labels are uppercase; the header hides and returns on scroll and flips labels on hover at 650ms; headline words rise at 600ms with the specified easing; tabs switch panels with the 450ms grid/opacity motion and work by keyboard; map markers highlight matching season cards; the footer marquee loops at 56000ms linear and pauses on hover and under reduced motion; forms validate inline with the exact success and failure messages; no cookie banner or modal exists; at 390px wide there is no horizontal page scroll, the hamburger opens the navy menu, and rails swipe; all email addresses end in `.example`; and no real brand, place, publication or person names appear anywhere in the rendered page.
