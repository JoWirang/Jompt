---
title: Kestrel & Cue — Stage Works Exchange
sourceUrl: https://soil-net.jp/
siteType: Art, Culture & Media
author: tole
tags: theatre, touring, editorial, slider, minimal
---

# Kestrel & Cue — Stage Works Exchange

## Role

You are a senior front-end developer and interaction designer rebuilding the homepage of a performing-arts export platform as one self-contained page. You work in semantic HTML, modern CSS, and a small amount of vanilla JavaScript. The design language is editorial and severe: near-black ink on white, hairline rules that draw themselves in, oversized grotesque headlines, numbered lists, and photography treated as poster art. Motion is slow, staggered, and confident — nothing bounces, nothing spins for decoration. If you use a slider or smooth-scroll helper, the rendered timing, easing, and layout must match this specification exactly.

## Goal

Introduce a fictional platform, Kestrel & Cue, that carries stage productions from a northern archipelago to festivals and venues abroad. It acts as the liaison for contracts and communication with international partners and promotes touring, licensing, and co-production. A visiting programmer should leave knowing three things: this season's lineup is open for deal-making, each production states its genre and touring status plainly, and one email starts a conversation. The page order is: header, full-screen menu, hero with a wide video strip and a fading slide showcase, a sticky numbered works lineup of eight productions, a journal rail, a news list, an about statement, a contact block, and a full-height footer.

## Rules

- Fictional content only: the brand, productions, companies, people, dates, and copy in this specification are invented; keep them invented.
- Colours: use only the four measured values in §1. Do not add accent colours, gradients, or shadows for decoration.
- Type by character, never by proprietary name: a tight grotesque sans for headlines and UI, an elegant serif for display words, a humanist sans for body text.
- Every image and video is a labelled placeholder box with its aspect ratio written inside it; no external media files.
- Links use `.example` addresses only, for example `hello@kestrelcue.example`.
- Never add a cookie banner, consent dialog, newsletter pop-up, or marketing overlay of any kind.
- Respect `prefers-reduced-motion`: collapse animation and transition durations to effectively zero and stop autoplay.
- All motion timings come from the §8A Motion Table; do not invent additional durations.

# Replica Specification

## §1 Palette and type

Measured palette, four values only: ink `#1C1D1E` for text, rules, and dark panels; paper `#FFF` for the page ground and reversed text; cool grey `#B4B7BB` for secondary labels, dates, and inactive pagination; signal red `#FF0000` used sparingly for a single status word or marker, never as a background wash. Selection is reversed: white text on ink, ink text on white panels.

Typography is fluid and viewport-scaled. Headlines are a condensed-feeling grotesque, bold, tight letter-spacing (about −0.03em), line-height near 1.0, set very large — section titles reach roughly 84 units on desktop against a 14-unit UI size. A serif display face appears for occasional italic-feeling emphasis words inside headlines. Body copy is a neutral humanist sans at a comfortable reading size with line-height around 1.4. Labels, dates, and navigation are small, bold, and often followed by a colon, for example `WORKS:`. Numbers are a design element: menu items, productions, and footer links are all numbered `1.` through `6.` or `1` through `8`.

Layout uses wide side padding (about 20 viewport units on desktop, 10 on mobile), a single main breakpoint at 782px, and hairline top borders separating sections. Vertical rhythm is generous; sections breathe with large top padding rather than background colour changes.

## Header and menu

A slim white header sits over the top of the page: wordmark at left, then `HOME:` followed by WORKS, JOURNAL, NEWS, ABOUT, CONTACT in one bold row, and a MENU button at the far right. On scroll down the header hides by translating up out of view; on scroll up it returns as a fixed bar. MENU opens a full-screen white dialog: a CLOSE button, the six numbered destinations in very large type, a short funding-and-mission paragraph, and small print links (partner organisation, privacy policy, copyright line). Menu items slide in from the left with a short stagger. The dialog scrolls internally if needed and traps focus while open.

## Hero: video strip and fading showcase

Below the header, a full-width video strip plays muted, looping, inline: an extremely wide letterbox on desktop (about 140:24) and a shorter strip on mobile (about 371:91). Use a labelled placeholder box reading "Hero video strip — muted loop".

Under it, the showcase slider fades between four slides with no slide translation: a season-selection event slide and three featured productions. Each slide pairs a large poster image (portrait, roughly 240:355) with an oversized title, a category line in parentheses such as "(This Year's Selected Works)", and a "Performing Group:" credit. Controls are minimal: Prev and Next text buttons with small arrows, an autoplay pause/start toggle, and a thin progress indicator whose active segment grows from a short tick to a longer bar across each slide's dwell. Slides advance automatically every 5000ms and rewind from last to first; hovering does not pause autoplay, only the toggle does. Incoming slide text rises and fades in a stagger; outgoing text fades quickly while its rule retracts from the right.

## Works: this year's lineup

The section opens with the label `WORKS:` and the headline "This Year's LINEUP : DEAL DESK OPEN". Eight productions follow as a sticky stacked list: each production occupies a tall panel that sticks while the next scrolls over it. Every panel contains a large number, the title in huge type, a portrait poster placeholder, "Performing Group:", "Genre:", and "Status:" lines, and a repeating "View More" marquee strip that loops continuously. Poster images reveal with a bottom-up clip and settle from a slight overscale. Hovering a panel title fills a background panel behind the text and shifts an arrow.

The eight fictional productions, in order: 1. THE TIDE CARTOGRAPHER — non-verbal stage performance, physical theatre, dance, live projection; available for international touring and festivals. 2. THE WINTER LEDGER — drama; performance windows in summer and mid-winter. 3. STARFALL ACADEMY: THE MUSICAL — musical; open for licensing discussion. 4. ORBITS: ON THE MOTION OF SMALL MOONS — physical theatre; presenting or adaptation licensing. 5. FOUR ROOMS, FOUR SEASONS — theatre and dance; available all year, production and rights held by the company. 6. THE FOXGLOVE DISTRICT — immersive theatre; co-productions welcome. 7. THE BEAR AND THE BELLMAKER — musical; seeking a co-produced staging with a local partner. 8. TALES FROM THE FAR ISLES — music theatre, experimental; co-production from 2028. Companies are invented names such as Northlight Ensemble, Harbour Stage Centre, and Bellmaker Theatre Company. The section ends with a "View All Works" link with an animated underline.

## Journal rail

Label `JOURNAL:` with the headline "RECENT GLOBAL UPDATES". A horizontal rail of article cards: date, category tag (Knowledge or Interview), title, and a "View More" link, each with a poster-style image placeholder whose aspect ratio alternates between taller and squarer crops in a deliberate irregular rhythm. On desktop four cards show at once; on mobile one card shows with the next peeking in from the right edge, inviting a swipe or drag. Three fictional entries: a season-selection explainer and two company interviews. Ends with "View All Journal".

## News list

Label `NEWS:` with the headline "Bringing You The Latest Updates". A ruled list of three rows — date, category (IMPORTANT or Information), headline — each row inverting to ink background with white text on hover, the fill sweeping in from the bottom or top depending on pointer entry direction. Fictional items: a producers' talk session report, the launch of this website, and a pitch event at an overseas fringe festival. Ends with "View All News".

## About

Label `ABOUT:` with two stacked statements: "Breaking Barriers, Bringing Our Stage To The World" and "Rooted at Home, Ready for Your Stage." Two documentary photo placeholders sit beside a short history paragraph: founded in 2020 during venue shutdowns, formalised in 2021, now uniting over 250 member companies as a cross-sector network for the performing arts. A "View About" link closes the section. Words in the statements reveal line by line, rising from behind a mask.

## Contact

Label `CONTACT:` with the headline "Reach Out to Us", one paragraph restating the mission — liaison for contracts and communications with international partners, promoting festival participation — and a large CONTACT button linking to `hello@kestrelcue.example`. A wide stage photograph placeholder anchors the block. No form fields are required on the homepage itself.

## Footer

A full-viewport-height footer repeats the wide muted video strip, the numbered six-item navigation in large type, a funding acknowledgement paragraph, partner and privacy links, and a copyright line for the fictional brand. The wordmark appears at poster scale. Nothing in the footer is decorative filler; it is the menu, restated as a closing page.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| Slide becomes active | Hero slide title and credits | Rise from translateY(100%) with opacity held at 0 until 30%, full by 90% | 1200ms | 400–900ms, 100ms steps | cubic-bezier(0.33, 1, 0.68, 1) |
| Slide becomes active | Hero hairline rule | ScaleX 0 → 1, origin left | 1200ms | 400–900ms, 100ms steps | cubic-bezier(0.16, 1, 0.3, 1) |
| Slide leaves | Previous slide text | Fade out | 300ms | 0ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Slide leaves | Previous slide rule | ScaleX 1 → 0, origin right | 1200ms | 100–500ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Slide leaves | Previous slide image | Fade out after hold | 0ms | 1000ms | not recorded |
| Autoplay | Hero showcase | Advance slide, rewind at end; fade itself is instant, text carries the motion | 5000ms interval, 0ms fade | — | not recorded |
| Autoplay progress | Pagination segment | Width grows from a 4px tick toward a 42px bar in small linear steps | 10ms per step | continuous | linear |
| Scroll into view | Section rules | ScaleX 0 → 1, origin left | 800ms | 0–700ms, 100ms steps | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll into view | Headline lines | Rise and fade, masked | 1200ms | 100ms steps | cubic-bezier(0.33, 1, 0.68, 1) |
| Scroll into view | Poster images | Clip-path inset(100% 0 0) → inset(0) | 1000ms | 0–400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll into view | Hero-scale image | Scale 1.1 → 1 with clip inset opening | 6600ms | 0ms | linear |
| Hover / focus swap | Changing image stack | Incoming image scales 1.1 → 1 with clip reveal | 1200ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Menu opens | Menu items | TranslateX(−100%) → 0 | 1400ms | 0–300ms, 100ms steps | cubic-bezier(0.16, 1, 0.3, 1) |
| Menu opens/closes | Dialog surface | Opacity fade | 400ms | 0ms | not recorded |
| Continuous | "View More" marquee | TranslateX 0 → −100%, seamless loop | 4000ms | infinite | linear |
| Continuous | Status marker | Blink, opacity 0 at midpoint | 900ms | infinite | steps(1) |
| Hover | Text links | Underline background-size 0 → 100%, direction flips on entry | 800ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | News rows, work panels | Background fill scaleY 0 → 1 from entry edge; text colour inverts | 800ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Card images | Scale to 1.05; arrows translate sideways | 800ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Slider arrows | Arrow exits 16px, re-enters from −16px | 300ms + 300ms | second half delayed 300ms | not recorded |
| Scroll direction change | Header | Hide/show translateY by header height | 600ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Page scroll | Whole page | Inertia smooth scrolling | 400ms | — | not recorded |
| Any | Reduced-motion preference | All durations collapse to ~1ms, autoplay off | 1ms | — | not recorded |

Anything not listed here — exact marquee speed at other widths, drag physics on the journal rail, focus-ring styling — is not recorded; choose the plainest implementation that does not contradict the table.

## Responsive

One main breakpoint at 782px governs the layout, verified against a 1440×900 desktop rendering and a 390×844 mobile rendering. At or above 782px: four journal cards per view, multi-column works panels, the wide 140:24 video strip, larger fluid type. Below 782px: single-column stacking, one journal card with a large right peek, the shorter 371:91 video strip, works panels stack with poster above text, and the header collapses to wordmark plus MENU. Hover effects apply only on devices that support hover; touch users get the same content without them. Behaviour at intermediate widths between the two captured sizes follows the breakpoint rules above but was not separately verified.

## What does not exist

No cookie or consent banner, no newsletter pop-up, no chat widget, no search box, no language switcher, no ticket prices or booking flow, no social feed embed, no testimonial carousel, no gradient hero, no drop shadows, and no decorative icons beyond arrows and rules. The homepage carries no contact form fields; contact is a single mail link.

## Build

Build one page with semantic landmarks: header, nav, main with one section per block above, footer, and a dialog element for the menu. Implement the hero as a fading slider with autoplay, prev/next, pause toggle, and progress segments; the journal as a draggable rail with the per-view counts stated; works panels with sticky positioning. Reveal animations run once when elements enter the viewport, using the table's durations, delays, and easings. Placeholder boxes are labelled with content type and aspect ratio. Keep JavaScript small: slider, menu, header hide/show, reveal observer, marquee duplication, smooth scroll.

## Verify

Check at 1440×900 and 390×844: hero advances every 5000ms and rewinds; pause toggle stops it; slide text stagger and rule draw match the table; works panels stick and stack; journal shows four cards on desktop and one-plus-peek on mobile; news rows invert on hover; menu opens full-screen with staggered items and closes cleanly; header hides on scroll down and returns on scroll up; only the four palette values appear; reduced-motion collapses animation; no banner or pop-up exists anywhere.
