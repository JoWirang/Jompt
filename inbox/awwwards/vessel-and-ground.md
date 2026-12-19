---
title: Vessel and Ground
sourceUrl: https://thefootprintfirm.com/
siteType: Finance
author: tole
tags: impact-advisory, investment, timeline, burgundy, photo-hero
---

# Vessel and Ground

## Role

You are a front-end developer building the homepage of Vessel and Ground, an impact advisory and investment practice, plus a second About view reached from the footer. The homepage opens under a full-screen deep burgundy overlay that fades away to reveal a full-viewport photographic hero: a centred uppercase headline, a small supporting line at the lower left, and a second small supporting line at the lower right. A fixed header carries "ADVISORY" at the left, the wordmark "VESSEL AND GROUND" in the centre, and "INVESTMENT" at the right; choosing either side label opens a tall slide-in menu panel from that side. Below the hero the page runs, in order: a two-column introduction under a large uppercase heading, a belief statement beside a portrait photograph, a single transition statement, a founding-letter card, a horizontal timeline of four year entries with photographs, back and forward arrows, and a progress line, a sustainable-change statement with three photographs, two large ADVISORY and INVESTMENT cards, and a three-column footer with address and contact details. The About view reuses the same hero, founding-letter card, timeline, cards, and footer, and adds a team photograph.

## Goal

Calm and editorial: pale off-white ground, black type, warm wood-toned photography, and burgundy used sparingly for the overlay and square accents. Large thin uppercase headlines persuade; body copy stays small. Motion is slow and deliberate, never bouncy. Every photograph is a labelled placeholder; no real photography or video is loaded.

## Rules

- Use only the fictional practice name, people, figures, address, and copy written in this prompt. Invent no further services, clients, portfolio companies, statistics, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; photographic tones beyond those colours are described in words and mixed from them at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The burgundy opening overlay fades with the measured timing and then leaves the page fully interactive; it never blocks scrolling or clicking after its fade, and no hold time is invented before the fade begins.
- The two header side labels open their slide-in menu panels; the exact menu link texts were not recorded, so each panel carries its heading only and no invented destinations. The timeline arrows are shown but inert, because their behaviour was not verified.
- Respect reduced-motion preferences: every transition in the motion table becomes an instant state change, the overlay is absent, and the timeline rests on its first entry with no auto-advance.
- All links point to in-page anchors only, except the contact email, which uses an example domain. The footer "About Us" link and a "Back to Home" link switch between the two views as build devices.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: two people talking in a wood-panelled room".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: card faces, light page areas, and headline text over the hero photograph.
- Pale off-white #eae7e1: the main page ground below the hero and the menu panel ground.
- Black #000: body text, headings on light ground, the timeline progress line, and hairline rules.
- Deep burgundy #720405: the opening overlay and the small square accents beside labels.
- Darkest burgundy #420207: the deepest tone of the opening overlay and shadowed edges of burgundy areas.
- Warm tan #e0cab3: light wood tones inside the photographic placeholder boxes.
- Warm stone #b3a9a1: muted photographic mid-tones, quiet borders, and secondary placeholder faces.

Richer photographic browns are described in words only and mixed from the tan, stone, and burgundy at partial opacity.

Typography by character only, never by name. Headlines use a large, thin, tall sans-serif in capitals; body text, labels, and footer text use a small plain sans-serif, with labels and navigation in small capitals. No serif or monospace appears. Small burgundy squares sit beside some labels, and cards and panels have square corners.

## Header and slide-in menus

A fixed header spans the full width at the top of the viewport, above all other content. At the left sits the small capitalised label "ADVISORY" with a small square accent; in the centre, the wordmark "VESSEL AND GROUND"; at the right, the label "INVESTMENT", also with its square accent, aligned to the right edge. Over the hero the header is transparent with light text; as the page scrolls onto light ground it takes the pale ground colour with dark text, changing with the measured header transition in the motion table. The exact scroll threshold for that change was not pinned down, so switch the header theme when the hero has scrolled out from beneath it, as a build decision.

Choosing "ADVISORY" opens a tall menu panel from the left; "INVESTMENT" opens its mirror from the right. Each is roughly half the viewport wide on desktop, nearly full height below the header, pale ground with dark text, its vertical list aligned to its own side. The exact menu link texts and destinations were not recorded, so each panel is built with its heading — "ADVISORY" or "INVESTMENT" — at the top of its list and no further invented items; the heading itself is inert. Choosing the same header label again, or choosing the wordmark, closes the panel. The wordmark otherwise returns the visitor to the top of the home view. Panels arrive with the measured slide-in and menu-content transitions in the motion table: the panel fades in while its list rises a short distance and fades in. On narrow screens the panels were not recorded opening, so as a build decision let each panel take most of the viewport width while keeping the same transitions.

## Opening overlay and hero

On arrival the whole viewport is covered by a flat deep burgundy overlay in #720405, deepening toward #420207 at its edges, with no text or graphic of its own in the build. It fades out with the measured overlay transition in the motion table, revealing the hero beneath, and is then removed from interaction entirely. How long the overlay rests before fading was not recorded, so the fade begins on load with no invented hold.

The hero fills the full viewport. Its background is a photographic placeholder box labelled "Placeholder: two people talking in a wood-panelled room", rendered in warm wood browns mixed from the tan and stone, with the label in small text. Whether the original hero background moves as video or rests as a still could not be verified, so the build is a static placeholder with no video element and no playback controls. Centred in the hero, in large thin white capitals across a measure of roughly half the viewport width on wide screens, stands the headline: "We work where impact meets value creation". It arrives with the measured headline transition in the motion table, rising slightly and fading in. At the lower left, in small white text, stands "We help established companies turn sustainability ambition into strategy, value and resilience"; at the lower right, right-aligned, "We back ambitious founders building scalable answers for the transition economy". These two side lines appear only on wide screens and fade in after the headline with their measured delay; on narrower screens they are absent rather than stacked. The header wordmark fades in over the hero with its own measured timing. A thin horizontal rule beneath the hero scales open from the centre with the measured line transition as the page loads.

## Two-column introduction

Below the hero, on the pale off-white ground, a large uppercase heading reads "WE SUPPORT TODAY'S COMPANIES AND INVEST IN TOMORROW'S VENTURES". Beneath it, two columns stand side by side: the left titled "ADVISORY" and the right titled "INVESTMENT", each title in capitals with a small burgundy square accent. No body copy for these two columns was recorded, so the columns are built with their titles only, separated by generous white space, and no paragraph is invented beneath either title. The block arrives with the measured reveal transition in the motion table as it scrolls into view.

## Belief statement

A large uppercase heading reads "WE BELIEVE CHANGE HAPPENS WHERE KNOWLEDGE, VALUE CREATION AND CAPITAL MEET". Beside the heading stands a portrait-format photographic placeholder labelled "Placeholder: portrait beside the belief statement", in warm stone and tan tones. As a build decision, give the heading roughly two-thirds of the width and the portrait one-third. The block uses the same measured reveal transition on scroll.

## Transition statement

A single statement stands on its own in large type: "The transition to a sustainable future is not only an environmental challenge — it is a strategic and commercial one". Nothing accompanies it: no image, no button, no link. It is given generous space above and below and arrives with the measured reveal transition.

## Founding-letter card

A wide card on white carries the heading "OUR FOUNDING LETTER" in capitals with a small burgundy square accent, and beneath it one line: "Read our call to action for a new, connected way of creating change." The card is inert: it opens nothing and leads nowhere, because its destination was not verified. Its corners are square and its border, if any, is a hairline in warm stone.

## Timeline

A horizontal timeline strip presents four year entries, one visible at a time in a wide frame, each entry pairing a photograph with a year and a short uppercase statement. The entries, in order, are:

1. 2019 — "VESSEL AND GROUND WAS FOUNDED BY MARA, JONAS AND PRIYA", with a placeholder labelled "Placeholder: timeline photograph, 2019".
2. 2020 — "OUR FIRST INVESTMENT WAS MADE — ARE YOU NEXT? PITCH US!", with a placeholder labelled "Placeholder: timeline photograph, 2020".
3. 2025 — "REACHED 22 PORTFOLIO VENTURES — AND COUNTING!", with a placeholder labelled "Placeholder: timeline photograph, 2025".
4. 2026 — "FINAL CLOSE OF OUR €64M IMPACT FUND — LOOKING FOR FUNDING?", with a placeholder labelled "Placeholder: timeline photograph, 2026".

Only these four entries were recorded, so no other years are built. Back and forward arrows stand at the sides of the strip; they are shown but inert, because their behaviour was not verified. Beneath the strip runs a thin progress line in black that fills from left to right with the measured linear progress transition in the motion table; when the fill completes, the strip advances to the next entry with the measured track transition, and the incoming photograph crossfades with its measured opacity transition. Whether the sequence loops after the final entry was not recorded; as a build decision, after the 2026 entry the strip returns to the 2019 entry and continues, and the progress line restarts with each entry.

## Sustainable-change statement

A large uppercase heading reads "WE WORK FOR SUSTAINABLE CHANGE — CONNECTING THE DOTS BETWEEN IMPACT AND VALUE CREATION". Beneath it stand three photographic placeholders in a row, labelled "Placeholder: sustainable-change photograph, 1 of 3", "Placeholder: sustainable-change photograph, 2 of 3", and "Placeholder: sustainable-change photograph, 3 of 3", in warm wood tones varied across the three. No captions accompany them. The block arrives with the measured reveal transition on scroll.

## Advisory and investment cards

A large uppercase heading asks "LOOKING TO TURN YOUR SUSTAINABILITY WORK INTO VALUE AND COMPETITIVE ADVANTAGE?" Beneath it, two large white cards stand side by side. The left card is titled "ADVISORY" and the right card "INVESTMENT", each title in large capitals with a small burgundy square accent, and each card carries the small capitalised line "LEARN MORE". On hover, a small diagonal arrow appears before "LEARN MORE" and the line shifts slightly sideways with the measured hover transition in the motion table; the cards themselves are inert and lead nowhere, because their destinations were not verified. No body copy was recorded for the cards, so none is invented.

## Footer

The footer stands on the pale ground in three columns headed "ADVISORY", "INVESTMENT", and "VESSEL AND GROUND", each heading in small capitals. No individual link texts were recorded beyond the headings, so the first two columns carry their headings only; under "VESSEL AND GROUND" sits a single "About Us" link, a build device leading to the About view. Below the columns stand the address and contact lines: "14 HARBOR LANE, 2ND FLOOR", "1050 NORTHHAVEN", "HELLO@VESSELANDGROUND.EXAMPLE", and "+45 12 34 56 78". A final line reads "© 2026 VESSEL AND GROUND". The email is a mail link on the example domain; the telephone number is plain text.

## About view

The About view is a second view of the same page, shown and hidden in place. It repeats the burgundy overlay fade, the same hero with the same headline and side lines, the founding-letter card, the same four-entry timeline with its progress line and arrows, the same two cards, and the same footer. Between the timeline and the cards it adds one wide team photographic placeholder labelled "Placeholder: the whole team together". A "Back to Home" link at the top of the view returns to the home view; it is a build device, styled as small capitalised text. The two-column introduction, belief statement, transition statement, and sustainable-change statement do not appear in the About view.

## §8A Motion Table

Rendered capture at 1440 by 900 (desktop) and 390 by 844 (mobile), scrolling stepwise and hovering at each step, with the header side labels engaged early, recorded 163 animations started and 77 cancelled on desktop, and 94 started and 51 cancelled on mobile. Every recording was a CSS transition, one iteration, fill backwards; no keyframe or script-driven animation was recorded. Page height measured 6866 px on desktop and 7994 px on mobile. Counts include repeated recordings of the same systems, so they evidence each system rather than listing distinct elements. This rendered evidence supersedes earlier stylesheet-only readings: the overlay fade, hero timings, reveals, and timeline progress are measured directly, and the progress runs at 3000 ms, not the longer stylesheet value below.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Opening overlay fade | Load | The full-screen burgundy overlay | Opacity fades from 1 to near 0, revealing the hero; any rest before fading was not recorded | 800 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured on desktop and mobile, once each; built, fade starting on load |
| Hero headline arrival | Load | The centred hero headline | Translate and opacity settle; opacity sampled 0 to 1 | 1000 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | Translate and opacity; one iteration; fill backwards | Measured on desktop and mobile; built |
| Hero side lines | Load, wide screens only | The small lines at the hero's lower left and lower right | Opacity fades in after the headline; desktop only, absent below wide widths | 800 ms | 1000 ms | cubic-bezier(0, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured on desktop only; built wide-only |
| Wordmark fade | Load | The header wordmark | Opacity fades in over the hero | 800 ms | 0 ms | ease-in | Opacity only; one iteration; fill backwards | Measured on desktop and mobile; built |
| Square accent fade | Load and hover pass | The small square accents beside header labels | Opacity fades in | 300 ms | 0 ms | ease-in | Opacity only; one iteration; fill backwards | Measured on desktop; not isolated on mobile; built |
| Header label shift | Hover | The label text inside the header side labels | Label slides in from about 18 px left while fading in | 800 ms transform; 300 ms opacity | 0 ms | ease | Transform and opacity; one iteration; fill backwards | Measured on desktop; built on hover |
| Header theme change | Scroll | The fixed header and the page ground | Header colours and opacity change as the hero scrolls away; ground colour eases separately | 300 ms header; 500 ms ground | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) header; ease ground | Colour and opacity; one iteration; fill backwards | Measured on desktop and mobile; built, with the switch point as a build decision |
| Hero rule scale | Load | The thin horizontal rule beneath the hero | Rule scales open from the centre, sampled 0 to full width | 1200 ms, with a 1000 ms recording of the same rule | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | Transform only; one iteration; fill backwards | Measured on desktop and mobile; built at 1200 ms |
| Section rule scale | Scroll | Thin rules above sections | Rule scales open from the left as its section arrives | 1200 ms | 0 ms | cubic-bezier(0.85, 0, 0.15, 1) | Scale only; one iteration; fill backwards | Measured on desktop and mobile; built |
| Menu panel slide-in | Choosing a header side label | The left and right menu panels | Panel fades in arriving from its side; opacity sampled 0 to 1 | 500 ms | 0 ms | ease | Opacity, with the panel's arrival; one iteration; fill backwards | Measured on desktop repeatedly; not on mobile; built on both |
| Menu list rise | Choosing a header side label | The list inside each menu panel | List rises from about 16 px below rest while fading in | 600 ms transform; 500 ms opacity | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) transform; ease opacity | Transform and opacity; one iteration; fill backwards | Measured on desktop repeatedly, matching stylesheet values; not on mobile; built on both |
| Scroll reveal blocks | Scroll | Content blocks below the hero | Blocks rise and fade in on entry, in two delay groups | 700 ms | 500 ms and 800 ms | cubic-bezier(0, 0, 0.2, 1) | Translate and opacity; one iteration; fill backwards | Measured on desktop and mobile; built |
| Timeline progress line | Automatic, while the timeline is on screen | The thin progress line beneath the timeline strip | Line fills left to right by scale; sampled to about 0.8 (desktop) and 0.85 (mobile), still running at the final snapshot | 3000 ms | 0 ms | linear | Transform only; one iteration; fill backwards | Measured on desktop and mobile; built |
| Timeline track advance | Progress line completes | The horizontal timeline strip | Strip shifts to the next entry; sampled about 2160 px across advances on desktop, 351 px on mobile | 500 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | Transform only; one iteration; fill backwards | Measured on desktop and mobile; built |
| Timeline photograph crossfade | Entry change | The photograph inside the timeline frame | Incoming photograph fades in over the outgoing one | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured on desktop and mobile; built |
| Card link hover shift | Hover | The "LEARN MORE" line and its diagonal arrow on the two cards | Line shifts sideways, arrow appears; most recordings interrupted near zero, one at full duration | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Translate only; one iteration; fill backwards | Measured on desktop only; built on hover |
| Venn diagram movement | — | No element identified | Stylesheet rule moves diagram circles (1200 ms) and text (1000 ms), but no diagram was observed or recorded | 1200 ms and 1000 ms | not recorded | Custom snap easing, described in words only | Transform only | Measured stylesheet value only; not observed — build no diagram |
| Stepped item fade | — | No element identified | Stylesheet keyframe fades stepped items up from 8 px over 600 ms; none observed or recorded | 600 ms | not recorded | ease-out | Opacity and translate keyframes | Measured stylesheet value only; not observed — build nothing for it |
| Long progress keyframe | — | No element identified | Stylesheet keyframe fills progress over 8000 ms, but rendered progress is the 3000 ms transition | 8000 ms | not recorded | linear | Scale keyframes | Measured stylesheet value only; superseded by the rendered 3000 ms progress — not built |
| Pulse keyframe | — | No element identified | Pulse keyframe exists with no duration; no pulsing element observed | not recorded | not recorded | not recorded | Pulse keyframes | Not recorded — build no pulsing element |
| Hero background movement | Load | The hero background | Video versus still unverified; no playback recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build a static labelled placeholder, no video |
| Timeline arrows | Click | The back and forward arrows | No arrow behaviour recorded; click pass found no controls | not recorded | not recorded | not recorded | not recorded | Not recorded — build the arrows shown and inert |
| Overlay hold time | Load | The burgundy overlay before its fade | Fade measured at 800 ms; any preceding rest not recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — begin the fade on load with no invented hold |

No other motion exists in the build: no marquee, counter, parallax, cursor follower, or view transition.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, measuring 6866 px tall on desktop and 7994 px on mobile, so the narrow layout runs longer, consistent with columns stacking. The same systems ran at the same timings on both sizes: the overlay fade, hero headline, wordmark fade, header theme change, hero rule, section rules, scroll reveals, and the full timeline system of progress line, track advance, and photograph crossfade. Three things were recorded on desktop only: the hero side lines, which are absent below wide widths and so are built wide-only; the menu panels and their lists, which did not open in the mobile capture; and the card hover shift, which has no touch equivalent. No breakpoint values were recorded, and the exact narrow arrangement of each section was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the header's three-part arrangement with smaller type, let the hero headline take most of the width, stack the two introduction columns, the belief heading above its portrait, the three sustainable-change photographs, and the two cards into single columns, keep the timeline one entry at a time with its progress line and arrows, and stack the footer columns. Menu panels take most of the viewport width on narrow screens and keep their measured transitions. Nothing scrolls horizontally at any width.

## What does not exist

- No video, playback controls, or moving hero background; the hero is a static labelled placeholder.
- No menu link lists beyond each panel's heading, and no destinations for the header labels, cards, or founding-letter card.
- No body copy beneath the two introduction column titles or inside the two cards.
- No timeline years beyond 2019, 2020, 2025, and 2026, and no working timeline arrows.
- No diagram, stepped-item animation, pulsing element, marquee, counter, parallax, or cursor follower.
- No form, login, signup, checkout, search, or pricing table.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography; every image is a labelled placeholder box.
- No serif or monospace type, and no pill-shaped elements, anywhere in the visible design.
- No footer links beyond the single "About Us" build-device link.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic plain sans-serif stack throughout, with the seven measured colours only. Structure the home view in order: burgundy opening overlay fading out at 800 ms ease on load; fixed header with "ADVISORY", the centred wordmark, and "INVESTMENT", changing theme over 300 ms as the hero scrolls away; left and right slide-in menu panels carrying their headings only, arriving with the 500 ms panel fade and the 600 ms list rise; full-viewport hero placeholder with the centred headline arriving over 1000 ms, the two wide-only side lines fading in at 800 ms after a 1000 ms delay, and the rule beneath scaling open over 1200 ms; the two-column introduction with titles only; the belief statement with its portrait placeholder; the transition statement; the founding-letter card; the four-entry timeline advancing under its 3000 ms linear progress line with the 500 ms track shift and 300 ms photograph crossfade, arrows shown and inert; the sustainable-change statement with three placeholders; the two cards with the hover arrow and 500 ms link shift; and the three-column footer with the fictional address, example-domain email, and "About Us" link. Build the About view as a second view switched in place, repeating the overlay, hero, founding-letter card, timeline, cards, and footer, adding the team placeholder and a "Back to Home" link. Scroll reveals run at 700 ms with 500 ms and 800 ms delays, and section rules scale open over 1200 ms. Under reduced-motion preferences every transition becomes instant, the overlay is absent, and the timeline rests on its first entry.

## Verify

- On load the burgundy overlay covers the viewport and fades out over 800 ms, after which the hero is fully visible and interactive, with no hold invented before the fade.
- The hero fills the viewport with its labelled placeholder, the centred headline "We work where impact meets value creation" arriving over 1000 ms, and, on wide screens only, the two small side lines fading in after their 1000 ms delay.
- The fixed header shows "ADVISORY", "VESSEL AND GROUND", and "INVESTMENT"; choosing a side label opens its panel with the measured fade and list rise, the panel carries its heading only, and choosing the label again or the wordmark closes it.
- Scrolling past the hero changes the header theme over 300 ms, and content blocks reveal over 700 ms with the two delay groups while section rules scale open over 1200 ms.
- The introduction heading and two titled columns, belief statement with portrait placeholder, transition statement, and founding-letter card appear in order, with no invented body copy.
- The timeline shows the four entries in order with their placeholders, the progress line fills linearly over 3000 ms, the strip advances over 500 ms with a 300 ms photograph crossfade, and the arrows are present but inert.
- The sustainable-change heading stands over three labelled placeholders, and the two cards show "ADVISORY" and "INVESTMENT" with "LEARN MORE", gaining the diagonal arrow and sideways shift on hover.
- The footer shows the three column headings, the "About Us" link, the fictional address, the example-domain email, and the copyright line; "About Us" opens the About view with its team placeholder and "Back to Home" returns.
- Only the seven measured hex values appear in the build, type is plain sans-serif throughout, and no real photography, video, banner, popup, form, or external request appears anywhere.
- At 390 px wide the sections stack into single columns, the hero side lines are absent, the timeline still advances with the same timings, nothing scrolls horizontally, and under reduced motion all changes are instant with the timeline at rest.