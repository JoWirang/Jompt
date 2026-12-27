---
title: Counterform Independent Design Studio
sourceUrl: https://www.antinomy.studio/
siteType: Agency & Studio
author: tole
tags: design-studio, portfolio, editorial, monochrome, motion
---

# Counterform Independent Design Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the homepage of a fictional independent design studio called Counterform. Work to award-site standard: quiet, exact, typographically restrained, and let oversized media and small, confident type carry the page. Every name, client, project, date, address, and sentence below is invented for this build; do not substitute any real company, publication, person, or copy.

## Goal

Build one long homepage that introduces the studio in a single sentence, plays a full-bleed showreel, presents five featured case studies in alternating wide and half-width rows with sticky captions, cycles a row of client wordmarks between the third and fourth cases, opens a full-height about panel where team imagery trails the cursor, features one large interview story, runs a snap-scrolling rail of eighteen dated news cards, closes with a red sister-studio strip whose imagery also trails the cursor, and reveals a sticky footer with email, social links, and two office addresses. The visitor should feel the studio's restraint before reading a single claim: almost everything is black, white, and one light grey; type never shouts; motion is a series of small, precise fades, word reveals, and pill-shaped label swaps.

## Rules

- Fictional content only. Use the invented names and copy in this specification exactly. Contact addresses use the `.example` domain, for example `hello@counterform.example`. Links that leave the page point to `https://counterform.example/` placeholders or to in-page anchors.
- Media is never real photography or video. Every image or film area is a labelled placeholder box: a flat grey or black panel with a small caption such as `[ Case film — placeholder ]`, a subtle diagonal hatch or dot pattern, and the correct aspect ratio. Where this specification says a placeholder "plays" or "fades in", animate its opacity, pattern drift, or a slow scale so the timing can be judged; never load external media.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or tracking notice of any kind, even as decoration.
- Palette discipline: the six measured values in §1 are the entire palette. The single red is reserved for the sister-studio strip and its small circular mark; it appears nowhere else. No gradients except a faint black scrim over the showreel placeholder.
- Motion is measured, not decorative. Use only the durations, easings, springs, and thresholds in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop the logo cycling, cursor trails, word stagger, parallax, and placeholder playback; show every word, logo, and caption at full opacity immediately.
- Keyboard and touch parity: navigation, case rows, the about panel, news cards, the sister-studio strip, and footer links are real links with a visible focus ring; nothing important is hover-only, and the news rail scrolls by keyboard as well as by drag, wheel, and touch.
- One page only. Navigation items scroll to sections on this page; case, article, and news cards are links to `#work`, `#news`, or `#about` anchors, not separate routes.
- Screen-reader honesty: every word-split headline also exists once as plain visually hidden text, the split copy is `aria-hidden`, section headings that are visually hidden are still real headings, and decorative placeholder trails are hidden from assistive technology.

# Replica Specification

## §1 Palette and type

Measured palette — six values, used exactly as written:

- Page background, header pill, footer: `#fff`
- Primary ink, black media panels, circular marks: `#000`
- Light grey panel fill (about panel, news-card media, case backing): `#f5f5f5`
- Dark grey, reserved for deep placeholder panels and the focus ring's outer edge: `#232323`
- Near-black, reserved for text on the red strip's darkest details and pressed states: `#0a0a0a`
- Signal red, sister-studio strip background and its arrow mark only: `#d90909`

Everything else is opacity of black or white: muted labels are black at 30–40% opacity, hairlines are black at 5%, the showreel scrim is black at 5%, and the header pill is white at 80% over a backdrop blur. There are no other hues; placeholder panels vary only between the greys above, black, and pattern density.

Typography is described by character, not by named proprietary faces. One voice does everything:

- **Neutral grotesque sans** — a tight, even-stroke, neo-grotesque with a slightly condensed feel, in regular (400), medium (500), and bold (700). Body copy is 14px at 120% line-height with −0.28px letter-spacing. Headlines — hero, case titles, about statement, interview title, sister-studio line, and the footer email — are all the same modest 24px at 105% line-height with −0.48px letter-spacing, capped at a 400px measure on desktop and full width on mobile. This small-headline-over-huge-media contrast is the page's signature; do not enlarge the headlines.
- **Small label size** — 10px at 120% line-height, −0.2px tracking, used inside the pill labels ("Case Study", dates, categories, "Copy Mail", "Open Map").
- **News card titles** are bold 14px; their descriptions are regular 14px at 40% opacity, capped near 250px.

Layout constants, measured: the root font size is 10px, so 1rem equals 10px throughout. The page gutter (`--gap`) is 18px. Content is full width with 18px side padding until 1280px, where it locks to a centred 1200px column with no side padding. The header height is 38px. Section rhythm is generous and mostly produced by the media itself: featured rows are separated by 100px on mobile and 200px on desktop, with 50px / 200px of padding above the first row. Corner radius is effectively zero on media panels — images and films are sharp rectangles edge to edge — while every label, chip, and control is a full pill (28px tall labels, 22px tall footer chips, 19px radius on the 38px header pill).

## §2 Header

A fixed header sits 18px from the top of the viewport, above everything. Inside it, a single pill bar spans the content width (viewport minus 36px, locking to 1200px at the widest breakpoint), 38px tall, 19px radius, white at 80% opacity with a 12px backdrop blur and a 1px border of black at 5%. Its colour transitions over 300ms when the page beneath it changes tone, so it stays legible over the red strip and black media.

Left inside the pill: a 20px circular logo mark — a thin ring with a small peaked "A"-like glyph and a dot at its centre, drawn as inline SVG in current colour — linking home. Right: the navigation as a single comma-separated sentence of four links, "Home, Work, About, Contact", at 14px, spaced 4px apart, the commas themselves at 40% opacity. Inactive links sit at 40% opacity and rise to full opacity on hover and focus; "Home" is full opacity as the current page. There is no menu button, no dropdown, and no separate mobile navigation — the same pill and the same four links serve every width, with 8px left and 15px right inner padding. The whole pill is pointer-active while the fixed header shell around it is not, so page content beneath its margins remains clickable.

## §3 Hero statement and showreel

The page opens with a sticky statement panel. The section is twice the panel height (panel 310px, section 620px) with a negative bottom margin pulling the showreel up beneath it, so the statement stays pinned at the top while the showreel slides over it as the visitor scrolls. Inside, the content column pads 81px from the top (clearing the fixed header) and 18px at the bottom, with the headline at the top and empty space below.

The headline, 24px, maximum 400px wide on desktop, reads: "Counterform is an independent design studio shaping contemporary brands." Each word starts at 10% opacity and fades to full, one word at a time, 75ms apart, each fade 100ms linear (see §8A). A visually hidden paragraph beneath it, for assistive technology and indexing only, reads: "Counterform Studio (counterform.example). Counterform is an independent design studio shaping contemporary brands. Founded in 2018 with a goal: create the best work where strategy and craft hold the same line." Nothing else is in the panel — no buttons, no scroll hint, no logo lockup.

Directly below, the showreel is full-bleed, edge to edge, no radius, no caption, no controls: square (1:1) on mobile, 16:9 from 768px up. It is a muted, looping, inline placeholder film over a poster placeholder, with a 5% black scrim above both. The film layer fades in over 300ms once it can play; until then the poster shows. It is decorative (`aria-hidden`) under a visually hidden "Showreel" heading. On reduced motion, show the poster placeholder only.

## §4 Featured work

A visually hidden "Featured work" heading introduces five case rows. Every row shares one anatomy: a media panel on one side and a caption block on the other, 16px apart on mobile (media first, caption below) and 18px apart in a horizontal row from 768px up. The caption block is sticky on desktop, pinned so its centre sits at mid-viewport (`top: calc(50% - 35px)`) while the tall media scrolls past. The caption is a single link containing two stacked elements 10px apart:

1. A pill label, 28px tall, fully rounded, 10px text at 30% opacity reading "Case Study". On hover or focus of the caption, the pill morphs: a second pill reading "View" grows in beside it with a gooey, blurred-contrast merge (the two pills appear to split from one blob), and the resting label dims to 5% while the pair is active. The mechanics and timings are in §8A; the resting state must read simply as one quiet pill.
2. The case title at 24px, word-split with the same 10%-to-full stagger as the hero when it enters the viewport, capped at 240px wide for the wide-media rows and 351px for the half-width rows.

Both the media panel and the caption link to the same `#work` anchor. Media placeholders are sharp-cornered, overflow hidden, and where a film layer exists it fades over the poster over 300ms when the row is in view or hovered. The five rows, in order:

1. **Wide row (media 9/12, caption 3/12).** Media aspect 4:5 (1600×2000), a still placeholder labelled `[ Culture magazine cover wall — placeholder ]`. Title: "Fieldnotes. The defining voice in identity, style and culture."
2. **Half row (media 6/12, caption 6/12).** Media aspect 921:1150, black backing, a film placeholder with a centred white wordmark glyph at 32% of panel height, labelled `[ Production company film still — placeholder ]`. Title: "Wunderkammer. Award-winning production company producing magical moving images."
3. **Wide row (media 9/12, caption 3/12).** Media aspect 4:5 on the light grey backing, film placeholder labelled `[ Orbital habitat film — placeholder ]`. Title: "Meridian Orbital. The next giant leap toward long-term living and thriving in space."

Then the client row (§5) interrupts the sequence, and the work continues:

4. **Half row, reversed (caption first on desktop, media 6/12).** Media aspect 1842:2302, still placeholder with a film layer that starts transparent and fades in, labelled `[ Assistant launch film — placeholder ]`. Title: "Lumen. A more capable everyday assistant."
5. **Wide row (media 9/12, caption 3/12).** Media aspect 1360:1568, film placeholder labelled `[ Autonomous freight film — placeholder ]`. Title: "Northbeam Freight. Advanced machine intelligence and neural simulation technology."

On mobile every row stacks media-over-caption at full width, the sticky behaviour is removed, and the pill label rests in its single-pill state; tapping the caption or media follows the link.

## §5 Selected clients

Between the third and fourth case rows, a visually hidden "Selected clients" heading precedes one quiet row of client wordmarks, spread edge to edge across the content column, vertically centred, black on white, no dividers and no labels. Each slot is a fixed box — 80×35px on mobile (three slots visible) and 100×45px on desktop (five slots) — and each slot independently cycles through its own short list of fictional wordmarks: the outgoing mark fades out while the incoming mark fades in from 90% scale, on a randomised interval per slot so the row never changes in unison (timings in §8A). Wordmarks are simple text or geometric SVG marks in black, sized to fit their box, drawn from this fictional roster, three names per slot: "Fieldnotes", "Wunderkammer", "Meridian"; "Lumen", "Northbeam", "Halcyon"; "Arbor & Co", "Vantage", "Studio Norr"; "Kite Systems", "Belfry", "Ostara"; "Marlowe", "Fenwick", "Alto Health". The row is decorative; give it an accessible name of "Selected clients" and hide the cycling marks from assistive technology. Under reduced motion, show the first mark in each slot, static.

## §6 About panel

A full-height panel (100svh), light grey `#f5f5f5`, 18px vertical padding, is one large link to `#about`. Its statement, 24px, word-staggered like the hero, sits sticky near the top, offset below the header (header height plus gutter), and reads: "We are a team of people from all across the globe." At the bottom left, a single quiet link label "About Us" at 40% opacity, rising to full on hover.

The panel's life is its cursor trail: seventeen team-image placeholders of mixed aspect (landscape 1200×796, portrait 1200×1564 and 1200×1810, near-square 1200×922) are stacked invisibly at the panel's origin. As the pointer moves across the panel, placeholders spawn at the cursor — each new one appears whenever 600ms have elapsed or the pointer has travelled more than 100px since the last spawn — flying from a smoothed trailing position to the cursor while fading in, at a randomised width (desktop: 325–500px landscape, 275–350px portrait, in 20px steps; mobile: 225–350px and 175–250px), each new spawn above the last, centred on the pointer. On touch devices without a pointer, spawn on a slow timer at a fixed point near the panel centre so the panel still feels alive, or show a single static placeholder under reduced motion. The trail is decorative and pointer-transparent; the statement and "About Us" label stay above it.

## §7 Featured interview and news rail

Immediately after the about panel, one more half-width row in the featured anatomy (§4) presents a featured interview: media aspect 2160:2990 on light grey, a film placeholder labelled `[ Interview portrait film — placeholder ]`, pill label resting as the date "September 28, 2026" and expanding on hover to reveal "Interview" beside it, and the 24px word-staggered title: "The Brand Review. One team, two studios: the brief decides if a job belongs to Counterform or Fieldwork."

Below it, under a visually hidden "News" heading, a horizontal snap-scrolling rail carries eighteen news cards. The rail is full-bleed with 18px side padding and 18px gaps, scroll-snapping mandatory to each card's start edge, with scroll padding matching the gutter; at 1280px and above, its padding aligns to the 1200px content column. Cards are 220px wide on mobile and 320px on desktop, never shrinking, each a column with 12px gaps:

- The same pill label as the cases, resting as the card's date and expanding on hover/focus to reveal its category pill beside the date.
- A 3:4 media placeholder on light grey, sharp corners, labelled with the card title.
- A bold 14px title and a 14px description at 40% opacity, maximum 250px wide.

Cards with a destination are links; cards without are plain articles. The eighteen cards, in order (date — category — title — description):

1. September 22, 2026 — Events — "Open Studio: Edition #3" — "Our third open-studio evening with three guest studios and two independent designers."
2. July 1, 2026 — Events — "Open Studio: Edition #2" — "Our second edition is a wrap. Thanks to everyone who took the stage."
3. June 30, 2026 — Awards — "Annual Web Awards" — "Our orbital habitat work recognised under Websites & Mobile Sites: Science."
4. June 13, 2026 — Interview — "Interview with Northlight Bureau" — "We welcomed a visiting team and talked about splitting a company into two."
5. April 2026 — Events — "Demo Night at a Product Studio" — "Our creative director spoke about motion systems in New York."
6. November 2, 2025 — Events — "Open Studio: Edition #1" — "Partnering with Fieldwork to host the first edition, with four guest speakers."
7. October 2025 — Clients — "Habitat Mockup Visit" — "The team visited the full-scale habitat mockup on the coast."
8. October 10, 2025 — Events — "Design Tools Talk, Amsterdam" — "A talk on AI-driven creative work and the tools reshaping how we build."
9. October 1, 2025 — Clients — "New Client" — "A registered investment adviser managing wealth for clients across the country."
10. May 13, 2025 — Awards — "Annual Web Awards" — "Two magazine and identity projects recognised as winners this year."
11. May 13, 2025 — Events — "At the Film Festival" — "The team is attending the festival to connect with clients and peers."
12. May 3, 2025 — Awards — "Site of the Day" — "A motion-tool site wins Site of the Day and a developer award, scoring 7.61."
13. September 12, 2024 — Events — "Studio in Valencia" — "The team met industry peers in Valencia for the design conference."
14. August 21, 2024 — News — "Spatial Computing" — "The team is exploring spatial computing in the design process."
15. May 1, 2024 — Clients — "New Client" — "A company developing capable orbital habitats for long stays."
16. April 12, 2024 — Awards — "Communication Arts" — "Best in Show winner for an identity programme."
17. January 12, 2024 — Press — "Magazine Relaunches Website" — "A sleek redesign under new owners, with a new chair at the helm."
18. November 29, 2021 — News — "New Office" — "We just moved to our new office space by the harbour."

The rail has no visible scrollbar, no arrows, and no progress indicator; it is discovered by its cut-off final card. Dragging with a fine pointer temporarily disables snap while active.

## §8 Sister-studio strip

A full-bleed strip in signal red `#d90909`, black text, with 350px of bottom padding so the red field feels deep, is one large link to the sister studio placeholder. At its top, the content column holds a row: the 24px statement, maximum 400px, "Discover Fieldwork, our studio creating design solutions for brands driving the new wave in entertainment, fashion, and culture." — with "Fieldwork" underlined, 2px underline offset 2px below the baseline — and, at the right edge, an 18px black circle containing a small red arrow glyph. The same cursor-trail system as §6 runs across the strip on desktop (hidden on mobile), spawning entertainment-imagery placeholders that follow the pointer over the red. The statement and circle stay above the trail.

## §8A Motion Table

Evidence order applied: live animation capture first, then measured stylesheet values, then script literals, then observed behaviour. Anything not evidenced is marked not recorded and must not be invented.

| # | Element / trigger | Effect | Duration | Easing / spring | Delay / threshold | Source |
|---|---|---|---|---|---|---|
| 1 | Headline words (hero, cases, about, interview) entering view | Each word opacity 0.1 → 1 | 100ms per word | linear | 75ms stagger per word, after the block enters view | live capture |
| 2 | Caption / date pill, hover or focus | Second pill ("View" / category) grows in beside the resting pill with a gooey blur-and-contrast merge; resting label dims to 5% opacity | 300ms captured for the pill container fade | cubic-bezier(0.19, 1, 0.22, 1) | — | live capture |
| 3 | Pill pair geometry while expanding | Expanding pill springs in width and position | spring, rendered as an 850ms overshooting curve peaking near 1.2× | stiffness 266, damping 15, mass 1 | — | live capture + script literal |
| 4 | Client wordmark slot, on its cycle | Outgoing mark opacity 1 → 0; incoming mark opacity 0 → 1 and scale 0.9 → 1 | 400ms out; 400ms in | linear fade; scale cubic-bezier(0.39, 0.24, 0.3, 1) | 400ms delay before the incoming mark; per-slot interval randomised 2100–7000ms | live capture + script literal |
| 5 | Cursor-trail placeholder spawn (about, sister strip) | Placeholder flies from smoothed trailing point to cursor, opacity 0 → 1, scale to 1 | 400ms | cubic-bezier(0.19, 1, 0.22, 1) | Spawn every 600ms or after 100px pointer travel; position smoothing factor 0.1 per frame | live capture + script literal |
| 6 | Showreel and case film layers, when playable / in view | Film opacity 0 → 1 over poster | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | — | stylesheet |
| 7 | Header pill over changing page tone | Colour / background transition | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | — | stylesheet |
| 8 | Navigation and quiet links, hover / focus | Opacity 0.4 → 1 | not recorded | not recorded | — | observed |
| 9 | Hero statement while showreel scrolls over it | Sticky pin, then covered | scroll-linked | — | Panel 310px inside a 620px section | stylesheet |
| 10 | Case caption while media scrolls past | Sticky pin at mid-viewport | scroll-linked | — | `top: calc(50% - 35px)` | stylesheet |
| 11 | Footer reveal (§9) | Sticky footer uncovered as the page end scrolls; inner content opacity 0 → 1 | scroll-linked; fade duration not recorded | not recorded | Footer 500px inside a 1000px section | stylesheet / observed |
| 12 | News rail scrolling | Mandatory snap to card starts; snap suspended while dragging with a fine pointer | native | — | 18px gaps and scroll padding | stylesheet |
| 13 | Magnetic hover on small circular controls | Control translates toward the pointer, returns on leave | spring | stiffness 600, damping 100, mass 0.2 | — | script literal |
| 14 | Default layout transitions (pill and chip geometry) | Position and size interpolation | 400ms | cubic-bezier(0.19, 1, 0.22, 1) | — | script literal |

Not recorded, and therefore not to be invented: the exact fade timing of quiet links (row 8), the footer content fade (row 11), any entrance movement for media panels themselves (they are simply present; only their film layers fade), and any page-transition or route-change animation. If a build needs a value for rows 8 or 11, reuse row 6's 300ms and note it in a comment.

## §9 Footer

The footer is a reveal: a 1000px-tall section with a negative top margin of 500px, behind the main content, containing a sticky 500px panel pinned to the bottom of the viewport. As the visitor scrolls past the red strip, the main content slides away and the footer is uncovered rather than scrolled into. Its inner content fades from transparent as it is revealed.

Inside, the content column holds one row, space-between, vertically centred. On the left, a column: an email block and three social links. The email block shows a small chip row — a 22px black circular chip with a copy glyph, an "Email" label at 30% opacity beside it, expanding on hover to reveal a "Copy Mail" pill in the same gooey style as §4 — above the address itself at 24px: "hello@counterform.example". Activating it copies the address and also offers the mail link; keep both behaviours keyboard reachable. Below, the social links "X", "Instagram", and "LinkedIn", each a quiet 40%-opacity link with 3px vertical padding, pointing to `https://counterform.example/` placeholders.

On the right, two office blocks side by side on desktop (stacked with the email column on mobile, the whole footer becoming one column with 18px gaps). Each office block mirrors the email anatomy: a chip row with a location glyph and a "Open Map" pill revealed on hover, a medium-weight office label, and the address at 14px:

- "AMS Office" — "Harbour Quay 125" — "1019 LB Amsterdam"
- "BER Office" — "Lindenstrasse 143" — "10785 Berlin"
 Office blocks link to `https://counterform.example/` map placeholders. There is no copyright line, no legal row, no back-to-top button, and no newsletter field.

## Responsive

Breakpoints are measured at 640px, 768px, 1024px, 1280px, and 1536px, with 768px doing most of the work.

- **Below 768px:** gutter 18px; showreel square; featured rows stack media-over-caption with 100px separation and 16px internal gap; captions are not sticky; headline measure is full width; client row shows three 80×35px slots; about panel remains 100svh with the trail spawning at the smaller widths; news cards 220px; sister-strip trail hidden; footer stacks into one column. The header pill and four-link navigation are unchanged.
- **768px and up:** showreel 16:9; featured rows become horizontal with 18px gaps, 200px separation, sticky captions, and the 9/3, 6/6, and reversed 6/6 proportions of §4; headline measure caps at 400px; client row shows five 100×45px slots; news cards 320px; sister-strip trail active; footer becomes the two-sided row with a wide 289px gap between the email column and the offices.
- **1280px and up:** content locks to the centred 1200px column; the header pill locks to 1200px; the news rail's padding aligns to that column so its first card lines up with the case rows while later cards bleed to the viewport edge.
- **Hover and pointer:** pill expansions, link opacity rises, magnetic controls, and cursor trails apply only where hover and a fine pointer exist; touch equivalents are the resting states plus direct tapping. The news rail's drag behaviour likewise applies to fine pointers only.
- **Reduced motion:** as stated in Rules — everything rests at full opacity, logos and trails stop, the showreel and case films show posters, and sticky reveals become ordinary stacked sections.

## What does not exist

No cookie or consent banner; no hero buttons, scroll indicator, or headline larger than 24px; no services list, pricing, process section, team grid, testimonials, awards table, or client logos beyond the cycling row; no search, filter, or sort on the work or news; no newsletter form, contact form, chat widget, or modal of any kind; no visible scrollbar, arrows, or dots on the news rail; no footer copyright or legal links; no dark-mode toggle; no page other than this homepage — every link is an in-page anchor or a `.example` placeholder. Do not add any of these.

## Build

Build a single self-contained page with semantic landmarks: fixed header with navigation, main with labelled sections (showreel, featured work, selected clients, about, news), the sister-studio strip, and the reveal footer. Implement the word stagger by splitting headline text into word spans with a visually hidden plain-text twin; the pill expansion with two pills, a blur-and-contrast gooey layer behind them, and the §8A timings; the logo cycling with independent randomised intervals per slot; the cursor trails with a spawn pool, 0.1 smoothing, and the 600ms / 100px thresholds; the news rail with native scroll snap; and the sticky hero, captions, about statement, and footer reveal with position sticky and the measured heights. Placeholder media are labelled panels with hatch or dot patterns at the specified aspect ratios. Keep the palette to the six measured values, the type to the one grotesque voice at the measured sizes, and every timing to the §8A table. No external fonts, images, scripts, or network requests.

## Verify

Check, in order: the header pill floats 18px from the top with comma-separated navigation and the current link at full opacity; the hero statement pins while the showreel covers it, and its words fade in 75ms apart; the showreel is square on mobile and 16:9 on desktop with no controls; all five case rows match their proportions, aspects, titles, and sticky captions, with the client row between rows three and four cycling out of unison; each caption pill expands to reveal "View" with the gooey merge; the about panel is full-height grey, its statement sticky, and placeholders trail the cursor at the specified spawn thresholds; the interview row and all eighteen news cards match their dates, categories, titles, and descriptions, and the rail snaps without a scrollbar; the red strip carries the underlined sister-studio name, the black circular arrow, and its own trail; the footer is uncovered by scrolling, with the copy-email block, three social links, and both office addresses; at 390px everything stacks with three logo slots and 220px cards, and at 1440px the content column is 1200px; with reduced motion, all words and logos are simply present; and no colour outside the six measured values, no headline above 24px, and no banner, form, or modal appears anywhere.
