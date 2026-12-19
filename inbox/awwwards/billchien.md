---
title: Desmond Bexley
sourceUrl: https://www.billchien.net/
siteType: Portfolio
author: agot
tags: portfolio, designer, bold-type, playlist-carousel, list
---

# Desmond Bexley — Designer Portfolio with Bold Type and a Life List

## Role

You are a senior front-end engineer and motion designer building a personal portfolio for a fictional graphic and digital designer. Work only from measured values: every duration, easing curve, colour, and breakpoint below was captured from a live reference by CSS dissection, script inspection, direct observation, and rendered-animation capture. Where a value was not captured, this specification says "not recorded" and you must not invent a replacement number. Reproduce layout, hierarchy, interaction, and motion faithfully while the person, employers, projects, playlists, games, list entries, and every line of copy are fictional.

## Goal

Build an English-only portfolio that opens on a pale yellow hero with the designer's first and last names in enormous condensed black type, split by a tagline, a city line, and a live date and clock, with a portrait placeholder overlapping the surname. The homepage continues through a short introduction, five work roles, favourite screen titles, a seven-item music playlist carousel, a games section, a seven-question interview with every answer visible, and a footer with three icon links. A fixed circular email button sits at the bottom right throughout and copies an address that is never displayed. Supporting pages present five case studies in a pinned scroll showcase, one full case-study page, and a long personal list of films, series, performances, dining, dwelling, and places. There is no shop, no booking, no checkout, and no contact form.

## Rules

- The site has zero h1 elements on the homepage and zero on every supporting page. The enormous hero name and the large page titles are div or h2 elements, never h1. Do not invent an h1 to satisfy a template; this absence is a measured property of the reference.
- Every portrait, project image, playlist cover, game cover, and show poster is a labelled placeholder panel, for example "Placeholder: designer portrait, glasses, pale yellow backdrop". Never hotlink, generate, or embed a real photograph of a person or a real cover artwork.
- All names, employers, projects, titles, venues, dates, and copy are fictional. The copied email address lives only in a data attribute as hello@desmondbexley.example and is never rendered as visible text; social and resume links point at invented destinations such as social.desmondbexley.example inside the footer link list.
- No prices, no currency symbols, and no currency codes appear anywhere. The only numbers are dates, years, counts, hours, and one fictional friend code.
- Motion timings come only from the motion table in section 8A. The reference stylesheet contains forty-seven transition declarations, two loader-spinner keyframes, and zero reduced-motion rules; reproduce the measured transitions and script-driven text animation, state the reduced-motion absence honestly in a code comment, and still honour a visitor reduced-motion preference by disabling split-text movement and carousel sliding, without claiming the reference did so.
- The top navigation exists in the document but was not visible or clickable as an on-screen control during desktop observation. Build it present in the document and reachable by keyboard, visually quiet until a header state reveals it, and never let it cover the hero name.
- Keyboard access is mandatory: carousel controls, list anchors, project links, and the email button are real buttons and links with visible focus rings, and the carousel answers arrow keys when focused.

# Replica Specification

## §1 Palette and type

Measured palette, a high-contrast yellow and black system: saturated yellow #ffe433 as the signature ground and accent, softer apricot #ffd177 for secondary panels and the studies-page glow, near-black #181818 for type, cards, and dark grounds, pure black #000000 for the hero name and the studies and list page grounds, pure white #ffffff for text on dark and card surfaces, light grey #dadada and mid grey #c1c1c1 for hairlines and muted labels, and dark grey #333333 with pale grey #dddddd for secondary text and borders. The homepage hero ground reads as pale yellow in observation, built from #ffe433 softened by large areas of #ffd177 and white; the studies and list pages invert to black grounds with pale yellow type. The games section carries one red card as its single warm exception, described without an invented hex because that red was not isolated in the measured stylesheet. Playlist and show cards sit on white or #dadada with black type.

Type system, one dominant voice. A tall condensed sans carries the hero name, section headlines, role titles, and list headings: the hero first name and surname are stacked as two enormous lines at roughly 22vw each at desktop width, line-height near 0.85, letter-spacing slightly tight, uppercase, in pure black. Section headlines pair a small lowercase phrase with one huge condensed word, for example a quiet "I work" above an oversized "design". Body copy, taglines, and answers use a neutral sans at 16px to 20px with line-height near 1.5; micro-labels such as the city line, date, clock, and card metadata are uppercase at 11px to 13px with letter-spacing near 0.12em. Free equivalents matching the measured condensed voice are Oswald, Archivo Narrow, or Anton for display, with Inter or Public Sans for body text. Dates and the clock use tabular figures so the minute change does not shift layout.

## §2 Hero and fixed elements

The hero fills the first viewport on the pale yellow ground. Top left sits a small black square logo mark with the designer's initials. The first name, DESMOND, spans the width in enormous condensed black type; beneath it a one-line tagline reads "Designing graphic and digital experiences that ease, brighten, and delight moments in life"; beneath that the surname, BEXLEY, spans the width at the same scale. A portrait placeholder overlaps the surname toward the centre right, breaking the letterforms. The city line reads KINGSMERE in tracked uppercase, beside a live date and clock that update in real time, for example a month, day, and year over an hour and minute with a meridiem marker. The hero is otherwise static: pixel sampling across a roughly two-second interval showed zero changed pixels apart from the clock, there is no preloader and no entrance animation captured on load or reload, and the build must preserve that stillness. The hero name is a div, not an h1.

Two fixed elements persist. A circular black button with an envelope icon sits at the bottom right at every scroll position; activating it copies the hidden address and its accessible label reads Email Copied, while no address is ever displayed and no navigation occurs. Generic buttons transition all properties over 200ms with cubic-bezier(0.165,0.84,0.44,1), and icon buttons transition all properties over 200ms with easing not stated, both measured in the stylesheet. The top navigation, with entries labelled Me, Studies, Grid, and List, exists in the document with verified destinations but was not visible in any screenshot and could not be clicked as an on-screen control; render it visually quiet, keep it keyboard reachable, and let Me point home, Studies to the showcase, Grid home, and List to the list page.

## §3 Introduction, work, and shows

Below the hero, an introduction paragraph begins "I am a designer who grew up on Tamarind Island, now living in Kingsmere. I realise notable ideas across branding, digital products, and experience" and trails off in the observed text; end the fictional paragraph cleanly rather than copying a truncation. Two underlined links follow, Case Studies to the showcase and More Works home; their underline layer transitions width over 200ms with ease-out, measured. Text animation on scroll is script-driven and specified in section 8A: split words and characters rise or fade as sections enter.

The work section pairs a quiet "I work" with an oversized "design" and lists five roles as full-width link cards, each with a title, an invented employer, and a year range: senior lead at a digital studio from 2021 to present, senior designer at a duo-led agency across two separated years, visual designer at a design consultancy, designer and design manager at a small studio, and design intern at a strategy firm. Career cards transition all properties over 400ms with cubic-bezier(0.23,1,0.32,1), measured in the stylesheet and confirmed rendered at exactly 400ms on all five cards during capture. The shows section pairs "I love" with "shows" and a favourite-list link, then four poster placeholder cards with invented film and series titles, genre labels, and format labels, one carrying three short invented verdict lines. A See Full List link leads to the list page. Hover states on work and show cards were not systematically isolated; keep hover to the measured card transition with a subtle lift or ground shift and no invented timing.

## §4 Music carousel and games

The music section pairs "I live" with "for music" and presents a horizontal carousel of seven invented playlists, each card showing a position counter such as 1 of 7, an uppercase playlist name, and an invented streaming-service label. Cards are duplicated in the document to support looping. Previous Slide and Next Slide buttons flank the track; one Next activation was operated live and shifted the track by exactly one playlist, while Previous was present but not operated. The carousel script is configured with a slide speed of 300ms read from a data attribute, looping enabled, one slide per view below 480px with 1.3 percent spacing, two per view from 768px with 1 percent spacing, and four per view from 992px with 1.2 percent spacing, mousewheel forced to axis, keyboard enabled only in viewport, and no autoplay, all read from the served script. Playlist slides themselves transition all properties over 200ms with easing not stated in the stylesheet; rendered capture showed width and margin-right transitions at 200ms with the default ease on the slides during scrolling and resizing, plus shorter interrupted remnants that are capture artefacts, not design values. Build the carousel with a free slider library configured to those exact values, keep the counters accurate after looping, and announce slide changes politely.

The games section pairs "Switch" with "is my jam" and opens with a red card carrying an invented player name and a fictional friend code in four groups of four digits, linking to an invented friend-code page at play.desmondbexley.example inside the card. Game cover placeholders follow with invented titles, the fourth partly cut off at the viewport edge in observation. Game cards transition all properties over 200ms with cubic-bezier(0.25,0.46,0.45,0.94), measured. No price, store link, or purchase action appears.

## §5 Interview and footer

The interview section sets an enormous Q and A at the right and lists seven questions with every answer visible at once; there is no accordion and no toggle. Invented topics mirror the observed shape: what makes a good designer, what happens away from design, a natural talent, a place still to visit, a favourite thing, a current obsession including several hundred hours in a gentle life-simulation game with a fictional dream code, and what keeps the designer awake, ending on artificial intelligence. Answers are short paragraphs; two inline links inside the final answer point at invented destinations such as notes.desmondbexley.example within the sentence. No motion is attached to this section beyond the shared split-text reveals.

The footer carries three icon-only links, for a photo-sharing profile, a professional profile, and a resume document, each pointing at an invented destination such as resume.desmondbexley.example within the icon list, plus a copyright line spanning 2016 to 2026 with the fictional designer's full name. Social icons transition all properties over 200ms with cubic-bezier(0.23,1,0.32,1), measured and confirmed rendered as 200ms transform transitions during capture. There is no cookie banner, search box, form, dropdown, modal, theme switch, or language switch anywhere on the site.

## §6 Studies showcase and case page

The studies page inverts to a black ground with pale yellow type. A small label reads Kept Phrases above the large title "Share the power of phrases", set as a non-h1 heading. Five projects are presented in a pinned, scroll-driven showcase with a progress indicator reading 01 to 05 at the right edge and a View Project control: an encouragement-words archive, a newcomer adaptation helper, a duo-led agency introduction, a news-literacy reader, and a comedy festival identity, each with a one-line invented summary. Scrolling did not advance past the first project in the captured view, and projects two to five were read from the page text rather than individual screenshots; build the pinned sequence so each project takes focus in turn, the indicator updates, and View Project leads to the case page, with the advance duration not recorded. No h1 exists on this page.

The full case page for the first project sets its title in enormous condensed type as a non-h1 heading, with metadata rows for discipline, year, an invented project domain shown as words-archive.example inside the metadata line, and a Visit link. Sections cover an introduction about preserving encouraging words from people who faced and overcame hardship, the designer's role and timeline, platform, a row of invented award lines with dates, the idea, a challenge question, the solution, a design-language note describing a black, white, and brown palette with editorial typography, a how-it-works section with phone placeholders for reading, listening, and adding, an archive section, an outcome line claiming tens of thousands of visits from more than one hundred countries, and a Next Up link to the second project. Award bodies, dates, and counts are invented in the same shape; do not name real award organisations.

## §7 The list page

The list page also uses a black ground with pale yellow type and a large LIST title as a non-h1 heading, introduced by a short paragraph about documenting things that make life worth living. A left anchor rail links to Films, TV Series, Performances, Dining, Dwelling, and Places. Films list roughly thirty-nine invented entries across two decades with genre, year, and a Clip or Trailer link label, one marked with a star. TV series list roughly twenty-seven entries with genre and year ranges. Performances list eight stage productions with venue type and year. Dining lists twenty-one invented restaurants across invented cities, each with a Map link label. Dwelling lists a short-stay service and one hotel with a Site link label. Places lists an immersive art space and a historic attraction with a Site link label. Every outbound label points at an invented destination such as map.desmondbexley.example inside its row. The footer carries a copyright line with all rights reserved. Anchor jumps are instant or smooth by visitor preference; no duration was recorded. There is no separate about or contact page.

## §8A Motion Table

Source labels: CDP means rendered capture, CSS means measured in the served stylesheet, JS means a literal read from the served scripts, and live means operated or observed in the browser. Rendered capture recorded seventy-two animation events across 1232 sampled frames; its headline confirmations are the career-card 400ms transitions, playlist-slide 200ms width and margin transitions, and social-icon 200ms transform transitions, with a mobile pass at 390px showing no h1, no horizontal overflow, and a page height of 8294px. Dominant stylesheet durations are 200ms with thirty declarations, then 100ms, 300ms, and 400ms; twenty-four of forty-seven transition declarations state no easing and are recorded as not stated. Split-text animation uses a free text-splitting approach with a general-purpose animation library and its scroll-trigger companion: timelines are paused, reset when the trigger leaves past the bottom, and play when the trigger bottom reaches the viewport bottom.

| Movement | Trigger | Duration and delay | Easing | Source |
|---|---|---|---|---|
| Career-card all properties | Hover, focus, and scroll state | 400ms, no delay | cubic-bezier(0.23,1,0.32,1) | CDP, CSS |
| Playlist slide width and margin-right | Carousel movement and resize | 200ms, no delay | Default ease rendered, not stated in stylesheet | CDP, CSS |
| Social-icon transform and all properties | Hover and focus | 200ms, no delay | cubic-bezier(0.23,1,0.32,1) | CDP, CSS |
| Generic button all properties | Hover and focus | 200ms | cubic-bezier(0.165,0.84,0.44,1) | CSS |
| Icon button all properties | Hover and focus | 200ms | Not stated | CSS |
| Introduction link underline width | Hover and focus | 200ms | ease-out | CSS |
| Game card all properties | Hover and focus | 200ms | cubic-bezier(0.25,0.46,0.45,0.94) | CSS |
| Carousel slide change | Previous and Next buttons, keyboard, wheel | 300ms speed from data attribute | Library default, not recorded | JS, live Next |
| Words slide up, opacity from 0 and yPercent from 100 | Scroll into view | 800ms, stagger amount 500ms across words | power3.out | JS |
| Words slide from right, opacity from 0 and x from 1em | Scroll into view | 600ms, stagger amount 200ms across words | power2.out | JS |
| Letters slide up, yPercent from 100 | Scroll into view | 800ms, stagger amount 200ms across characters | power3.out | JS |
| Letters fade in random, opacity from 0 | Scroll into view | 10ms per character, stagger amount 400ms from random | power1.out | JS |
| Section enter and reveal | Scroll | Not recorded beyond split-text values | Not recorded | Live |
| Studies pinned showcase advance, indicator 01 to 05 | Scroll | Not recorded | Not recorded | Live |
| Hero date and clock update | Real time | Updates each minute, not a movement | None | Live |
| Menu ground and opacity variants | Not observed | 200ms declarations exist | cubic-bezier(0.165,0.84,0.44,1) and cubic-bezier(0.23,1,0.32,1) | CSS, not verified |
| Project image shadow, arrows, dots, lightbox controls | Not observed | 100ms to 400ms declarations exist | Various measured curves | CSS, not verified, do not build |
| Loader spinners | Loading only | 800ms and 1000ms linear infinite | linear | CSS, loaders, not counted |

Reduced motion: the reference stylesheet contains zero reduced-motion declarations, so the fallback is not stated. The build must still disable split-text movement, pinned-showcase scrubbing, and carousel sliding under a reduced-motion preference, presenting final text states immediately, while recording in a comment that this is an accessibility addition rather than captured behaviour.

## Responsive

Measured stylesheet breakpoints are max-width 991px, 767px, and 479px, with matching min-width companions, and the carousel adds its own 480px, 768px, and 992px steps. Desktop observation was at 1920px wide; the rendered mobile pass at 390px showed no h1, no horizontal overflow, and a tall single-column page. Below 992px show two playlist slides per view; below 768px show one with 1.3 percent spacing. At and below 767px stack work cards, show cards, and list rows in one column, move the list anchor rail above the entries as a wrapping row, and keep the email button clear of footer icons. At and below 479px the hero name still spans the width at roughly 22vw per line, the portrait placeholder shrinks and stays overlapping the surname without covering the tagline, the clock remains legible, and tap targets stay at least 44px. Nothing may overflow horizontally at 390px.

## What does not exist

There is no h1 anywhere, no visible email address, no telephone number, no street address beyond a city line, no separate about page, and no separate contact page. There are no prices and no currency anywhere, no shop, no booking, and no checkout. There is no cookie banner, search box, form, dropdown, modal, theme switch, or language switch. There is no accordion in the interview section, no autoplay on the carousel, no preloader, and no hero entrance animation. There are no reduced-motion rules in the reference stylesheet. Do not add any of these.

## Build

Build a static site with semantic HTML, one shared stylesheet, and small script modules for the live clock, split-text scroll animation, the playlist carousel, the pinned studies showcase, list anchors, and the copy-email button. Use the measured palette and breakpoints, zero h1 elements throughout, and labelled placeholder panels for every image and cover. Implement split-text reveals with a free text splitter plus a free animation library and scroll trigger configured to the exact durations, easings, and stagger amounts in section 8A, or with plain intersection observation reproducing the same values. Configure a free slider library to the captured 300ms speed, looping, spacing, and per-view breakpoints. Keep the navigation in the document and keyboard reachable while visually quiet, keep the email address only in a data attribute, and keep every name, title, employer, and list entry fictional.

## Verify

Check that no page contains an h1, that the hero is still apart from the clock and shows the correct live date and time, that the email button copies the hidden address without displaying it or navigating, that Next and Previous each move the carousel by one playlist with accurate counters after looping, that split-text sections animate once on entry with the specified durations and stagger amounts and reset only as specified, that the studies showcase advances through all five projects with its indicator, that every list anchor lands on its section, and that the footer icons and resume link resolve to their invented destinations. Confirm no price or currency appears anywhere, confirm every image is a labelled placeholder, confirm no horizontal overflow at 390px, and confirm reduced-motion presents final text states with no sliding.
