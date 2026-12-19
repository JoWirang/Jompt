---
title: Common Frequency
sourceUrl: https://ps.logos.co/
siteType: Music, Film & Entertainment
author: tole
tags: festival, unconference, marquee, bracketed-nav, dark-page
---

# Common Frequency

## Role

You are a front-end developer building the single long page for Common Frequency, a fictional two-day gathering that pairs a daytime unconference about open networks, privacy, and community organising with a second day and night of live electronic music and audiovisual performance. The whole experience is one black page, read top to bottom: a slim black header with a starburst mark and small bracketed lowercase links, a full-screen hero photograph placeholder washed with a bright blue gradient along its lower edge, a repeating keyword strip that travels sideways without pause, a two-day introduction, a Day 1 agenda with five named zones, a horizontal roll of speaker names, an open-call line, a Day 2 line-up split between two rooms, a horizontal roll of artist names, a seventeen-question FAQ in two columns, a venue block, a coalition roll split into technology and culture counts, and a dense footer. The FAQ is a section of the same page, reached by an in-page anchor from the header; there is no separate FAQ document, no ticket checkout, no login, no search, and no form anywhere in this build.

## Goal

The page should feel like a photocopied rave flyer rebuilt as a website: pure black ground, white bold sans-serif type, everything labelled in square brackets as if the navigation were terminal output, and only two moments of saturated colour — the electric blue wash under the hero and the gradient agenda panels, red-purple for the first day and green-blue for the second. The one piece of continuous motion is the keyword strip sliding steadily sideways under the hero. Names are content here: long alphabetical rolls of speakers and artists, set large and plain, carry as much of the design as any image. Every photograph, map, and agenda panel is a labelled placeholder box; no real photography, artwork, logo, or video is loaded, and every person, organisation, place, and date named in this prompt is fictional.

## Rules

- Use only the fictional gathering name, people, acts, organisations, venue, dates, and copy written in this prompt. Invent no further speakers, artists, sponsors, prices, or contact details.
- Keep the palette to the six measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the white type, the red-purple panel, and the green-blue panel are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The header "[faq]" link and the introduction "[faq]" link are in-page anchors to the FAQ section. Every other bracketed label and every footer item is static, inert text, because its destination was not verified; nothing navigates away from the page.
- Speaker and artist names are plain text in horizontal rolls. They open no dialog, biography, or profile, because no such content was verified.
- The FAQ shows its seventeen questions only, closed. No answers are written, because none were verified; do not invent answers to fill the space.
- Respect reduced-motion preferences: under reduced motion the keyword strip stands still showing its full repeated phrase, and hover changes apply instantly with no transition.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hands flipping through record sleeves".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000: the page ground, the header ground, and the ground behind every text section.
- Electric blue #0900ff: the saturated blue of the gradient wash along the bottom of the hero, and the strongest accent on the page.
- Teal #00b9a7: a green-blue accent tone, used sparingly in the second day's gradient panel and small highlights; its exact original role was not pinned down, so keep it subordinate to the blue.
- Near-black panel #121212: the very dark grey of raised panels and placeholder faces sitting on the black ground, only just lighter than the page itself.
- Mid grey #a6a6a6: muted secondary text — counts, captions, and the quieter footer lines.
- Pale grey #e7e7e7: near-white text for the largest headings where a softer white is wanted.

Colour beyond these values is described in words only: the main body type is white, the Day 1 agenda panel runs from deep red into purple, the Day 2 agenda panel runs from green into blue, and the hero photograph placeholder sits in warm dark tones above its blue wash. Mix those passages from the measured colours at partial opacity and introduce no further hex value for them. The overall impression is a black flyer wall: white type, one electric blue glow, two gradient posters, and grey quiet text.

Typography by character only, never by name. Headings and body use a bold, plain, grotesque sans-serif with tight spacing, set large for section statements and at a comfortable reading size for paragraphs. The gathering wordmark in the hero uses a distorted, warped italic serif — letterforms that lean, stretch, and melt slightly, like a photocopy of a photocopy — far larger than anything else on the page. Navigation, room labels, counts, and calls to action use small lowercase sans-serif wrapped in square brackets, such as "[about]" and "[purchase tickets]"; the brackets are part of the label, not decoration around it. Speaker and artist names use the same bold sans-serif at display size. Nothing on the page is set in a monospace face, despite the terminal flavour of the bracketed labels.

## Header

A slim black bar runs across the top of the page and stays legible over the hero. At the left sits a small starburst mark — a many-pointed asterisk-like burst drawn as a labelled placeholder glyph, white on black. At the right, five small bracketed lowercase links in a row: "[about]", "[artists]", "[co-create]", "[faq]", and "[purchase tickets]". Only "[faq]" does anything: choosing it scrolls the page down to the FAQ section and updates the address fragment to match. "[about]", "[artists]", "[co-create]", and "[purchase tickets]" render as inert text in the same style; they open nothing and navigate nowhere. Hovering a header label draws an underline beneath it with the measured timing in the motion table — the underline grows across the word rather than simply appearing — and the text colour and weight do not change. No dropdown, background fill, or second row appears at any point. The header carries no wordmark text; the starburst alone stands for the gathering at this size.

## Hero

The first screen is a full-bleed, full-viewport photograph placeholder labelled "Placeholder: hands flipping through record sleeves in a crate", in warm dark tones, with a bright blue gradient wash rising from the bottom edge and dissolving upward into the image; the blue is the measured electric blue at full strength at the very bottom. Over the lower half of the image, centred or left-aligned against the page margin, stands the wordmark "Common Frequency" in the warped italic serif, very large, in white. Beneath it, a bracketed strapline: "[counter culture convergence]". Beneath that, the date and place line in bold sans-serif: "14–15 May, 2027 | Dockside, Marlow Bay". Beneath that, two bracketed actions side by side: "[learn more]" and "[purchase tickets]", both inert text that opens nothing. Hovering either action eases its background, border, and text colour with the measured button timing in the motion table; no underline, arrow, or fill change beyond that easing is built, because no stronger hover state was verified. There is no video in the hero, no scroll cue, no countdown, and no ticket price. The hero fills exactly one viewport height before the keyword strip begins.

## Keyword strip

Immediately below the hero runs a single horizontal strip, black ground, white bold sans-serif, carrying one repeated phrase separated by vertical bars: "online underground | resistance sounds | grassroots tech | community | culture | innovation |" and then the same sequence again, repeated enough times to fill several screen widths. The strip travels steadily sideways in a seamless loop: each repeated copy slides leftward by its own full width over the measured cycle in the motion table, linear, restarting without a visible jump, so the words pass like a ticker under the hero. Six copies of the phrase run in step. The strip is not a link and does not pause on hover; no pause behaviour was verified, so none is built. Under reduced motion the strip stands still with the full phrase readable. Nothing else shares the strip's row — no arrows, no controls, no border rules above or below beyond the black ground itself.

## Two-day introduction

Below the strip, the introduction states the shape of the gathering in large bold statements, arranged as a two-column block on a wide screen: the general claim first, then one column per day. The opening statement reads "A next-gen gathering. A two-day takeover." followed by "A temporary autonomous zone where tech, music, and community converge. Human-first. Not-for-profit." The Day 1 column reads "Day 1 [Un]conference. Liberty. Code. Hacktivism." followed by "Rooted in the online. Hackers, ravers, and radicals unite to build a new cultural imagination." The Day 2 column reads "Day 2 Celebrating culture and freedom." followed by "Remix society with us." Beneath the columns, three bracketed links in a row: "[artist list]", "[tickets]", and "[faq]". Of these, only "[faq]" works, scrolling to the FAQ section; "[artist list]" and "[tickets]" are inert text. No photograph, icon, or statistic accompanies the introduction; the type alone carries it, white on black with generous space between statements.

## Day 1 agenda and zones

The Day 1 section opens with the label "Day 1 Agenda" and the statement "Day 1: [un]conference Ideate. Experiment. Activate." Beside or beneath the text sits a large agenda panel placeholder labelled "Placeholder: Day 1 agenda panel", filled with a red-purple gradient described in words, its face otherwise empty of readable schedule detail. The programme is organised as "Five zones. Infinite experiments:" followed by the five zone names set large in a row or stacked list: "Open Source", "Decentralisation", "Privacy", "Community", and "Culture". Below the zones, a room line reads "[the lab] Workshop. Idea factory. Skillstation." A site-map panel placeholder labelled "Placeholder: Day 1 site map" closes the section, a dark panel in the near-black measured tone with its label visible and no drawn geography. The section is two-column on a wide screen — text against panel — and stacks on a narrow one. No times, session titles, or room capacities are shown, because none were verified.

## Speakers roll and open call

A heading line reads "[speakers] in alphabetical order", and beneath it a horizontal roll of speaker names in large bold sans-serif, running beyond the right edge of the screen so the list reads as a continuous band rather than a grid. The names, in order, are: "Dr. Ines Halvorsen", "Marcus Vale", "Priya Anand", "Tomasz Reber", "June Okafor", "Felix Marlowe", "Ana Serrano", "Kofi Mensah", "Lena Brandt", "Ruth Calloway", "Ilya Sorin", and "Marta Kline". The roll does not auto-scroll; it rests where it is, with later names reachable by horizontal scrolling of the band itself or simply cut off at the edge, as a build decision, because no carousel motion was verified. Names are plain text: choosing one opens nothing. Below the roll, an open-call line reads "[open call] We invite submissions for our lightning talks." It is inert text with no form, deadline, or submission link attached.

## Day 2 line-up and artists roll

The Day 2 section opens with the statement "Day 2: Celebrating culture and freedom." and a large agenda panel placeholder labelled "Placeholder: Day 2 agenda panel", filled with a green-blue gradient described in words, the measured teal lending its green-blue cast. The line-up is split by room. Under "[the terminal]": "Vessel & Vine [live]", "Harriet Sloane with MC Daniel Reyes", "Clara Voss [AV]", "Moses Adeyemi [live]", and "DJ Nightjar, The Low Countries". Under "[the lab]": "Bramble, Ninefold", "Tomas Wren", "Collective Daydream [AV]", "Saskia Lorne", "Harbour Club", "Ines Duarte & Sholto Reid", "Qiu, Equinox & Petra Brandt [AV]", "Lowland Sound Collective", and "June Castellan". Each act is one line of large bold type; the bracketed "[live]" and "[AV]" tags are part of the billing. A site-map panel placeholder labelled "Placeholder: Day 2 site map" follows, then a heading "[artists] in alphabetical order" above a second horizontal roll repeating the billed acts as plain names in alphabetical order, and the label "Day 2 Agenda". As with the speakers, the roll rests still, names open nothing, and no set times are shown.

## FAQs

The FAQ section is a two-column layout on a wide screen: the heading "FAQs" large at the left, and the questions stacked in a single column at the right. The seventeen questions, in order, are:

1. "What is Common Frequency?"
2. "Is Common Frequency a non-profit?"
3. "How can I participate?"
4. "How do I get a ticket?"
5. "What should I expect from Day 1?"
6. "What should I expect from Day 2?"
7. "Parking & public transport?"
8. "Is it all-ages?"
9. "Will there be food and drink?"
10. "Is the space accessible?"
11. "What languages will sessions be in?"
12. "Will sessions be recorded?"
13. "Can I bring my camera?"
14. "Is re-entry allowed?"
15. "Will there be merch?"
16. "What is the difference between Day 1 and Day 2?"
17. "Refund policy"

Each question is one line or wrapped line of bold sans-serif with a hairline separation from the next, in the near-black panel tone lightened in words. The questions are closed and inert: choosing one reveals nothing, because no answers were verified and none may be invented. There is no search box, category filter, or contact prompt inside the section. This section is the target of every "[faq]" anchor on the page.

## Venue and coalition

Below the FAQs, a venue line reads "[find us] Warehouse Nine, 14 Foundry Lane, Unit 9, 41027 Marlow Bay", accompanied by a map panel placeholder labelled "Placeholder: venue map", a dark panel with no drawn streets, pins, or directions. Then the coalition block: a heading "[coalition]" with two counted groups. The first reads "tech [38]" and names five organisations in large type: "Northlight Collective", "Relay Union", "Nimbus Privacy Lab", "Open Status Group", and "Harbour Mesh". The remaining thirty-three counted members are not named, because no further names were verified; the count stands alone without a hidden list behind it. The second group reads "culture [7]" with no names beneath it at all. Counts use the muted mid grey; names use white. Nothing in the block is a link, and no emblems are drawn — the organisations appear as type only.

## Footer

The footer is a dense black block of small sans-serif lines, grouped rather than centred. First, a socials line: "Socials [chat] [feed] [video] [audio]" — four bracketed channel labels, all inert. Then "Partnership Requests partnerships@commonfrequency.example". Then the credit line "An experiment in independent organising by Northlight Collective". Then three grouped columns of labels: "FAQs", "Ticketing Policy", and "General Info Marlow Bay" in the first; "Legal", "Terms of Use", "Privacy Policy", and "Security" in the second. Every footer item is inert text, including "FAQs" — the working route to the FAQ section is the header and introduction "[faq]" anchor, and no footer destination was verified. The quieter footer lines use the muted mid grey; group headings use white. There is no copyright year line, no newsletter field, and no back-to-top control.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling the full page and hovering at each step. On desktop, 235 animations and transitions were recorded as started and 202 as cancelled; on mobile, 6 were recorded as started and none as cancelled. The page measured 11659 px tall on desktop and 11997 px on mobile, confirming one very long scrolling page at both sizes. No intro gate was found on either viewport, and the click pass reached no non-anchor buttons, so dialogs, the FAQ accordion, and ticket actions were not exercised. The headline finding against the earlier stylesheet-only table is that the keyword strip is a confirmed, running ticker after all: six copies of the phrase, each translating leftward over 9000 ms, linear, infinite, recorded running on both viewports from load through the end of the scroll — where the earlier table could only say the strip's movement was not clearly verifiable and built it static. The second finding is that the hover underline is a real, heavily exercised system on desktop: its background-size transition started well over a hundred times during the hover pass at the measured 600 ms, while the many cancelled recordings are those same underlines interrupted as the hover moved on. Counts below include repeated recordings of the same systems as the capture hovered; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Keyword ticker | Load, continuous | The six repeated copies of the keyword phrase under the hero | Each copy translates leftward by its own full width and loops seamlessly; sampling caught the transform moving steadily from rest to several hundred pixels leftward on both viewports, opacity constant | 9000 ms | 0 ms | linear | Translate to -100% of the copy width; iterations infinite; fill none | Measured in rendered capture on desktop and mobile, matching the inline stylesheet value; built as specified. The stylesheet default of 8000 ms does not apply here |
| Hover underline | Hover | Bracketed labels and links carrying the underline treatment | An underline grows beneath the word as its background size animates; started well over a hundred times on desktop during the hover pass, with many further starts cut short as the hover moved on | 600 ms | 0 ms | ease | Background size only; one iteration | Measured in rendered capture on desktop; not recorded on mobile, where there is no hover; built as the header and label hover |
| Button colour ease | Hover | The hero "[learn more]" and "[purchase tickets]" actions | Background colour, border colour on all four sides, and text colour ease together; each property recorded four times on desktop, in and out | 300 ms | 0 ms | ease-in-out | Colour properties only; one iteration | Measured in rendered capture on desktop; built on the hero actions. No stronger hover change was verified |
| Scroll entrance | Scroll | Children of scroll-entrance containers | Opacity and transform change as sections enter view, staggered per child | 650 ms | Staggered, 32.5 ms per step, for children 1–15 | cubic-bezier(.44,.24,.16,1) | not recorded | Measured stylesheet value only; not recorded in the rendered capture despite a full-page scroll on both viewports — build all content settled and fully visible |
| Rotating mark | Load, continuous | Elements carrying the rotate treatment | Steady rotation through one full turn, looping | 8000 ms | not recorded | linear | Rotate to one full turn; iterations infinite | Measured stylesheet value only; not recorded in the rendered capture — the starburst mark rests still |
| Pulse | Load, continuous | Elements carrying the pulse treatment | Opacity dips to half at the midpoint and returns, looping | 2000 ms | not recorded | cubic-bezier(.4,0,.6,1) | Opacity .5 at 50%; iterations infinite | Measured stylesheet value only; not recorded in the rendered capture — build nothing pulsing |
| Modal overlay fade | Click | A dialog overlay | The overlay fades in behind a dialog | 650 ms | not recorded | cubic-bezier(.4,0,.2,1) | not recorded | Measured stylesheet value only; no dialog was opened in the capture and none is built |
| Default transitions | Hover or click | Elements carrying the default transition treatment | Property changes at the standard speed | 300 ms | not recorded | not recorded | not recorded | Measured stylesheet value only; the rendered instances are the button colour ease above |
| Duration utilities | Hover or click | Elements carrying fast, standard, or slow duration treatments | Property changes at three standard speeds | 100 ms; 650 ms; 600 ms | not recorded | not recorded | not recorded | Measured stylesheet values only; no separate rendered instance isolated — build nothing extra |
| Delay utilities | Hover or click | Elements carrying delay treatments | Property changes after a short wait | not recorded | 0 ms; 300 ms | not recorded | not recorded | Measured stylesheet values only; two further delay values could not be resolved and are not assigned |
| Form inputs and labels | Focus or input | Text areas, selects, and their labels | Background, colour, border, shadow, and label position ease | 300 ms | not recorded | ease-in-out; cubic-bezier(.44,.24,.16,1) for labels | not recorded | Measured stylesheet values only; no form exists on the page and none is built |
| Datepicker text | Hover or click | Calendar day, month, quarter, and year text | Property changes | 300 ms | not recorded | ease-in-out | not recorded | Measured stylesheet value only; no datepicker exists on the page and none is built |
| Slide progress | Load or time | A slide progress bar | Width eases, then a progress fill runs, then an end state | 500 ms; 4000 ms; 300 ms | not recorded | ease-in-out; linear; ease-in | Width from 0; width from 100% at the end state | Measured stylesheet values only; no slide progress bar was present in the capture and none is built |
| Hero video playback | Load | Hero moving imagery | Video plays behind the wordmark | not recorded | not recorded | not recorded | not recorded | Not recorded — no hero video motion was verified in either pass; the hero is a still placeholder |
| FAQ accordion | Click | FAQ questions and answers | The accordion opens and answers appear | not recorded | not recorded | not recorded | not recorded | Not recorded — the click pass reached no FAQ control and no answers were verified; questions render closed and inert |
| Speaker and artist dialogs | Click | Speaker and artist names | A dialog opens with details | not recorded | not recorded | not recorded | not recorded | Not recorded — no dialog was opened in the capture; names render as plain text |
| Anchor scroll | Click | The header and introduction "[faq]" links | The page scrolls to the FAQ section and the address fragment updates | not recorded | not recorded | not recorded | not recorded | Observed as behaviour; its timing was not recorded, so use the browser's plain anchor jump with no invented smooth-scroll duration |

No other motion exists in the build: no parallax, carousel auto-scroll, counter, page transition, or entrance reveal. The kinetic character is one steady ticker under a still, type-heavy black page, with underlines growing under hovered labels and the hero actions easing their colours.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. At both sizes it is one long scrolling page — 11659 px tall on desktop, 11997 px on mobile — and the keyword ticker ran identically at both sizes: six copies, 9000 ms, linear, infinite. The hover underline and button colour ease were recorded on desktop only, consistent with hover; mobile recorded the ticker alone. The header's bracketed labels and the hero actions were present at both sizes, with "[purchase tickets]" still reachable in the mobile header row. Exact breakpoint values and the precise small-screen arrangement of the two-column blocks were not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the header to one row if the five bracketed labels fit at small size, otherwise let "[purchase tickets]" stay visible and allow the remaining labels to wrap beneath the starburst; scale the warped wordmark down to fit the width without cropping; stack the introduction's Day 1 and Day 2 columns, the agenda text and panels, and the FAQ heading above its questions; keep the speaker and artist rolls as horizontal bands that overflow the right edge; and stack the footer groups vertically. Nothing scrolls horizontally at the page level at any width, the ticker timing is identical at both sizes, and every section remains reachable by ordinary vertical scrolling.

## What does not exist

- No ticket checkout, pricing, or purchase flow; "[purchase tickets]" and "[tickets]" are inert text.
- No about, artists, co-create, or learn-more page; those labels are inert text.
- No FAQ answers and no working accordion; the seventeen questions render closed.
- No speaker or artist dialogs, biographies, or profile pages; names are plain text.
- No hero video or any moving imagery; the hero is a still labelled placeholder with a blue wash.
- No scroll-entrance reveal, rotating mark, pulsing element, modal, datepicker, slide progress bar, or form, despite stylesheet values for each; none was recorded rendered.
- No open-call submission form, deadline, or link; the open-call line is inert text.
- No set times, session schedule, or readable agenda detail inside the gradient panels.
- No coalition emblems and no names beyond the five technology organisations and the empty culture count.
- No map with streets or pins; the venue map is a labelled placeholder panel.
- No footer destination pages; ticketing policy, general info, terms, privacy, and security are inert labels.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, artwork, or logo; every image is a labelled placeholder box.
- No monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no video. Use generic sans-serif and serif stacks with a warped italic display treatment described in words, and the six measured colours only, mixing the white type and the red-purple and green-blue panels at partial opacity. Lay the page out as one long black scroll: the slim header with starburst placeholder mark and the five bracketed labels "[about]", "[artists]", "[co-create]", "[faq]", "[purchase tickets]", of which only "[faq]" anchors to the FAQ section, with hover underlines growing over 600 ms with ease; the full-viewport hero placeholder "Placeholder: hands flipping through record sleeves in a crate" with the electric blue gradient wash at its base, the warped "Common Frequency" wordmark, "[counter culture convergence]", "14–15 May, 2027 | Dockside, Marlow Bay", and the inert "[learn more]" and "[purchase tickets]" actions easing their colours over 300 ms with ease-in-out on hover; the keyword strip repeating "online underground | resistance sounds | grassroots tech | community | culture | innovation |" in six copies, each translating leftward by its full width over 9000 ms, linear, infinite; the two-day introduction with its statements and the "[artist list]", "[tickets]", "[faq]" row; the Day 1 agenda with its red-purple panel placeholder, the five zones "Open Source", "Decentralisation", "Privacy", "Community", "Culture", the "[the lab] Workshop. Idea factory. Skillstation." line, and the Day 1 site-map placeholder; the "[speakers] in alphabetical order" roll of twelve fictional names and the "[open call] We invite submissions for our lightning talks." line; the Day 2 statement, green-blue panel placeholder, the "[the terminal]" and "[the lab]" line-ups exactly as billed, the Day 2 site-map placeholder, the "[artists] in alphabetical order" roll, and "Day 2 Agenda"; the two-column FAQs with all seventeen questions closed and inert; the "[find us] Warehouse Nine, 14 Foundry Lane, Unit 9, 41027 Marlow Bay" line with its map placeholder; the "[coalition]" block with "tech [38]", its five named organisations, and "culture [7]" unnamed; and the grouped footer with the socials line, "Partnership Requests partnerships@commonfrequency.example", the Northlight Collective credit, and the inert policy labels. Under reduced motion, hold the ticker still and apply hover changes instantly.

## Verify

- The page is one long black scroll: header, full-viewport hero, keyword strip, introduction, Day 1 agenda and zones, speakers roll, open call, Day 2 line-up and artists roll, FAQs, venue, coalition, footer, in that order and nothing else.
- The keyword strip repeats its six-phrase sequence in six copies and travels leftward seamlessly, one full copy width every 9000 ms, linear and infinite, at desktop and mobile widths alike.
- Hovering a bracketed header label grows an underline beneath it over 600 ms with ease; hovering "[learn more]" or "[purchase tickets]" eases background, border, and text colour over 300 ms with ease-in-out.
- Choosing "[faq]" in the header or introduction jumps to the FAQ section; every other bracketed label, footer item, speaker name, and artist name is inert.
- The FAQ shows the heading "FAQs" and all seventeen questions in order, closed, with no answers anywhere in the build.
- The hero shows the warped "Common Frequency" wordmark, "[counter culture convergence]", "14–15 May, 2027 | Dockside, Marlow Bay", and the two inert actions over the labelled placeholder and blue wash; no video plays.
- Only the six measured hex values appear in the build, and no real photography, logo, map, or artwork is loaded; every image is a labelled placeholder box.
- No dialog, accordion, form, checkout, banner, popup, or external request appears anywhere, and no section reveals itself on scroll — everything rests fully visible.
- At 390 px wide the page still scrolls as one column with the same 9000 ms ticker, legible bracketed labels, and no horizontal page scrolling; under reduced motion the ticker stands still with its phrase readable.
