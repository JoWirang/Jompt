---
title: Meadowmind
sourceUrl: https://www.getflect.app/
siteType: Health & Wellness
author: tole
tags: wellbeing-app, happiness-science, early-access, scrollytelling, score-card
---

# Meadowmind

## Role

You are a front-end developer building the website of Meadowmind, an evidence-led platform for building everyday happiness. The site is a single long page on a pale yellow-green ground that fades to white: a floating frosted pill navigation bar, a centred hero headline with a wide rounded photograph and a small app screenshot overlapping it, an early-access email form, a two-column text-and-photo block about happiness as a practice, a three-step "how it works" sequence with a phone mockup, a staggered grid of five feature cards plus a wide marquee card, a two-column comparison, a large dark olive science section with a wellbeing score card, a closing early-access section, a short closing text block, and a pale footer with four link columns and a giant cropped wordmark at the very bottom. There is no second page: every navigation item and footer link is inert, because where it leads was never verified. No real photography or app imagery is loaded: every image area is a labelled placeholder box in a soft flat tone.

## Goal

The site should feel like a calm morning in a meadow rendered as a product page: airy, warm, and quietly scientific. Pale yellow-green and white do almost all of the work at the top, pale cream carries the cards, dark brown carries the text, and one deep olive block in the lower half carries the science section so the score card glows against it. A clean rounded sans-serif carries almost everything, while a large italic serif appears sparingly — one word in the hero headline and the four footer column headings — so those moments feel editorial rather than technical. Small letter-spaced uppercase labels mark the eyebrows and step numbers. Motion is gentle and purposeful: headings and paragraphs sharpen from a soft blur as they enter view, blocks fade in while rising, comparison bubbles and dimension chips arrive in a stagger, score bars grow to their final width beside four softly pulsing dots, link labels roll letter by letter under the pointer, and a slow marquee of app tiles drifts inside one wide card. Nothing bounces, nothing spins for decoration, and every element ends settled and fully readable.

## Rules

- Use only the fictional brand, product names, research references, and copy in this prompt. Invent no further quotes, statistics, prices, dates, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The navigation starts transparent at the very top and becomes the floating frosted pill on scroll, its backdrop and ground changing over 450 ms. On narrow screens it collapses to the wordmark and a burger button that opens a menu panel, and a bottom call-to-action bar appears.
- The hero reveals on load: the headline sharpens from blur, then the form block and the photograph block fade in while rising over 1000 ms after short delays, and everything rests fully visible.
- Headings and paragraphs reveal once as they enter view, sharpening from a soft blur while fading and rising, then rest sharp and fully readable. Under reduced motion they rest sharp from the start.
- All three steps of the pinned sequence are visible at once beside one phone screen. The scroll-driven step swap has no recorded timing, so no pinned swapping is built; the progress line and its dot rest still.
- Both email forms are decorative: the submit button stays disabled while its field is empty, and nothing is sent anywhere when text is typed.
- Every navigation item, footer link, and button outside the forms is inert and nothing navigates; the only opening element is the narrow-screen burger menu.
- No banner, consent prompt, popup, chat widget, video, or audio element appears anywhere.

# Replica Specification

## §1 Palette and type

Seven measured colours carry the whole page:

- `#38430a` — deep olive, the ground of the science section and the darkest green on the page.
- `#2E1919` — dark brown, the main text colour and the dark navigation button.
- `#A6C24E` — olive green, the mid-tone accent for bars, dots, and small highlights.
- `#E2F0A6` — pale yellow-green, the top-of-page wash and the footer panel ground.
- `#F3DFC6` — pale cream, the feature-card ground and warm placeholder tone.
- `#88623f` — warm brown, the travelling progress dot and small warm accents.
- `#34C759` — clear green, reserved for tiny status dots and score accents only.

The page opens on a pale yellow-green gradient that fades down to white behind the hero, settles into white and pale cream through the middle sections, drops into the deep olive block for the science section, and returns to pale yellow-green for the footer panel. Text on light grounds is dark brown; text on the olive block is white and pale yellow-green. Placeholder fields use the pale cream and pale yellow-green tones with a centred label in dark brown at partial opacity, so the layout reads correctly without any real imagery.

Type is a clean rounded sans-serif for navigation, headlines, body copy, cards, and buttons — friendly, slightly soft letterforms with generous line height. A large italic serif is used for exactly two things: the final word of the hero headline, set noticeably larger than the sans around it, and the four footer column headings. Small labels — eyebrows, step numbers, dimension names — are uppercase, letter-spaced, and small. The hero headline is very large, centred, and tight; section headings are large and left-aligned except where noted; body copy sits in a narrow centred column so lines stay short and calm. Buttons are fully rounded pills. Cards and photograph panels have generously rounded corners. The navigation is a fully rounded pill with a frosted, translucent white ground and a soft shadow.

## Floating navigation pill

A floating pill bar sits centred near the top of the viewport and stays visible while scrolling. It has a frosted translucent white ground, a soft shadow, and fully rounded ends. From left to right it carries the wordmark "Meadowmind" in dark brown, then the items "About", "Journal", and "Partners" in smaller dark text, then a dark brown pill button reading "Request early access" in white, with a small generic phone-store badge mark beside it rendered as a simple labelled placeholder glyph. The bar is narrower than the page column, so pale ground shows on both sides. All items are inert and clicking does nothing, but hovering a label rolls its letters upward in a quick stagger, the duplicate label rolling in beneath. At the very top of the page the bar is transparent; once the visitor scrolls, its backdrop blur and ground settle into the frosted pill over 450 ms, and scrolling back to the top reverses the change.

## Hero

The hero sits on the pale yellow-green wash fading to white. At the top centre is a small pill badge with a tiny green status dot and a short early-access label in small letter-spaced uppercase. Below it, the headline reads "Joy is not something you hunt down. It is something you grow." across centred lines, with the final word "grow." set in the large italic serif, slightly larger than the surrounding sans. Under the headline, a single centred subheading line reads "Meadowmind is the first evidence-led platform for building everyday happiness." Below that, a smaller line reads "Join the early list now and try it free for two months."

The early-access form sits centred under those lines: a wide rounded email field with the placeholder "Email address" and a dark pill button reading "Request" attached at its right end. The button is disabled while the field is empty and becomes enabled once text is typed, but submitting sends nothing anywhere and shows no confirmation.

Below the form, a wide rounded photograph panel spans most of the column width: a labelled placeholder reading "Photograph: two people lying in long grass, seen from above" in pale yellow-green. A smaller rounded app-screenshot placeholder overlaps the panel's lower edge, offset to one side, labelled "App screenshot: daily check-in screen". Both reveal with the photograph block and rest in their final positions. The hero badge dot rests still. The headline sharpens from a soft blur line by line, the form block fades in while rising after a short delay, and the photograph block follows a beat later; after that the hero is still.

The vertical rhythm of the hero is deliberate: badge, headline, subheading, early-access line, form, then the photograph panel, each separated by a calm, even gap, with the largest gap before the photograph. The headline's lines are centred and tightly leaded so the italic final word lands as the visual full stop of the whole block. The email field is a white pill with a hairline border in dark brown at partial opacity, its placeholder text muted, and the dark button sits inside the pill's right end with white text. The photograph panel's corners match the card rounding used further down the page, and the overlapping screenshot placeholder carries a soft shadow so it lifts clearly from the photograph beneath it. Nothing in the hero is a link except the inert form controls.

## Wellbeing is a practice

A two-column block on white. The left column carries the heading "Wellbeing is a practice" in large dark sans, then a paragraph: "You learned to perform. You learned to optimise. And you achieved. But nowhere along that journey did most people learn what actually makes them happy." Below it, a shorter emphasised line: "The evidence shows that happiness can be understood, practised, and strengthened." The right column is a tall rounded photograph placeholder labelled "Photograph: morning light over a quiet field". The text column is vertically centred against the photograph. The heading and paragraph sharpen from blur as they enter view and the photograph fades in while rising; nothing expands or responds to hover.

The spacing around this block is generous: a full band of white above and below separates it from the hero form and from the steps that follow, so the two columns read as a quiet pause in the page. The heading is set in the same large dark sans as the other section headings, the paragraph beneath it is regular body size with relaxed line height, and the emphasised line is slightly larger and darker, set apart by a small gap rather than by colour or weight alone. The photograph placeholder is taller than it is wide, with the same generous corner rounding as the hero panel, and its label sits centred in dark brown at partial opacity. On a narrow screen the photograph stacks below the text at full column width and keeps its proportions; the heading, paragraph, and emphasised line keep their order and sizes relative to one another.

## How Meadowmind works

The section opens with the heading "How Meadowmind works" and an intro paragraph: "Meadowmind grew out of long-running university research on wellbeing. It uses real evidence to help you understand why you feel the way you do, then helps you build habits that support lasting happiness."

Below, the layout splits. On the left, three numbered steps stack vertically beside a thin vertical progress line with a warm brown dot resting on it. Each step has a small letter-spaced number label and a heading with a short description:

- "( 01 ) Take note" — "Check in each day and chat briefly to track your mood, your triggers, and the ups and downs of daily life."
- "( 02 ) Spot what shapes your mood" — "Uncover patterns and connect your feelings to your behaviour and the events around you."
- "( 03 ) Build personal practices" — "Follow guidance shaped around your own needs, rhythms, and patterns."

On the right, a phone mockup placeholder with rounded corners and a soft shadow, labelled "Phone: daily check-in screen", rests showing one screen. All three steps are visible at once, fully opaque, with the progress dot resting still on the line. The scroll-driven pinning and screen-swapping this layout suggests is not built; the section scrolls past like any other, and no step highlights, fades, or swaps.

## Feature cards

The section heading reads "Take your next step with Meadowmind", centred. Below it, five pale cream cards sit in a staggered grid: three across the top row and two centred beneath. Each card has rounded corners, a small rounded photograph placeholder at the top, a heading, and one line of description:

- "The Meadow Index" — "Your daily guide to emotional clarity", placeholder labelled "Photograph: a calm morning routine".
- "Guided journaling" — "Prompted writing that surfaces hidden emotional patterns", placeholder labelled "Photograph: a notebook beside a window".
- "Connected insights" — "Summaries that spot unnoticed links between events, behaviour, and feelings", placeholder labelled "Photograph: paths crossing a meadow".
- "Science-backed recommendations" — "Evidence-based reading matched to your emotional patterns", placeholder labelled "Photograph: books on a wooden table".
- "Personal practices" — "Small actions that support lasting happiness and wellbeing", placeholder labelled "Photograph: a walk at golden hour".

Each card reveals once as it enters view, fading in while rising, then rests still; hovering produces no lift, colour, or shadow change and the cards are inert. The stagger is a layout offset only — the second row is centred under the first. Beneath the five cards sits one wide card holding a slow marquee: a single row of small rounded app-tile placeholders, each labelled with a short fictional app name such as "Meadow Journal", "Calm Steps", or "Daily Meadow", drifting sideways in a seamless 26-second linear loop. The marquee pauses when its card is off screen and under reduced motion, resting as a still row of tiles.

Each card is the same width, and the stagger comes purely from the centred second row rather than from differing card heights or offsets. Inside a card, the photograph placeholder occupies the top portion with rounded corners inset from the card edge, the heading sits beneath it in medium dark sans, and the description follows in smaller body text with relaxed line height. Card padding is even on all sides, and the gaps between cards are consistent across both rows, so the grid reads as one calm unit. The section heading is centred above the grid with a generous gap below it. No card carries a button, link, price, rating, or badge, and the whole card is inert: the pointer does not change over it and clicking does nothing.

## Instead of / Meadowmind gives

A two-column comparison on white. The left column is headed "Instead of" and lists five short lines, each with a small muted marker:

- "Quick emotional fixes"
- "Generic advice"
- "Tracking only what happened"
- "Focusing on symptoms"
- "Scattered wellbeing tools"

The right column is headed "Meadowmind gives" and lists five matching lines, each with a small olive marker:

- "Support for your long-term happiness"
- "Recommendations shaped by your patterns"
- "A look into why it happened"
- "Attention to the factors shaping your wellbeing"
- "One evidence-led system for your happiness"

The right column sits on a very pale yellow-green panel with rounded corners so it reads as the answer to the left, and its five lines are set as soft rounded bubbles. As the section enters view the bubbles arrive one after another in a gentle stagger, sharpening from a slight blur while fading and settling into place; the left column simply fades in. Nothing here is interactive.

The two headings are set at the same size so neither column visually shouts over the other; the difference is carried by the pale panel behind the right column and by the marker colours. Each line is a single short phrase at body size, spaced evenly down its column, with the marker aligned to the first line of text. The columns are equal in width on a wide screen, and the pale panel's rounded corners match the card rounding elsewhere on the page. On a narrow screen the columns stack with "Instead of" first and the pale "Meadowmind gives" panel below it, keeping all ten lines in their original order.

## The science behind Meadowmind

A large deep olive block with generously rounded corners spans the column width, carrying white and pale yellow-green text. The heading reads "The science behind Meadowmind". Inside, the layout splits: on one side, a score card on a slightly lighter olive panel showing a small status dot, the label "Meadow Index", and a large score reading "82 / 100", with a row of horizontal score bars beneath it resting at their final widths in olive green and pale yellow-green. On the other side, a list of seven dimensions, each a small letter-spaced uppercase label with a thin divider line:

- "Profile"
- "Skills"
- "Resources"
- "Emotions"
- "Goals and events"
- "Needs"
- "Life situations"

The score bars — a row of seventeen thin segments — grow to their final widths one after another in a fine stagger, and four small dots beside the score pulse in sequence, each offset from the last. The dimension labels arrive as rounded chips in their own stagger, sharpening from a slight blur as they fade and settle. Hovering a dimension does nothing, and no tooltip, expansion, or detail view exists.

The olive block is inset from the page edges by the same margin as the main column, and its internal padding is generous on all sides so the white heading and the score card never crowd the rounded corners. The score itself is the largest numeral on the page, set in the rounded sans with the "/ 100" portion smaller and at partial opacity. The bars beneath it are thin, fully rounded, and left-aligned, each resting at a different final width so the card reads as a small chart rather than a single progress meter. The dimension labels are spaced evenly with hairline dividers in white at partial opacity between them, and the whole list aligns with the score card's height. A short supporting line under the heading, in pale yellow-green, explains that the index gathers the seven dimensions into one daily score; it is the only paragraph inside the block.

## Closing early access

A centred closing section on white repeats the invitation. The heading reads "Request early access" and a line beneath it reads "Be one of the first to explore the new evidence-led system for building happiness." The same email form as the hero sits centred below: a rounded field with the placeholder "Email address" and a dark pill button reading "Request", disabled while the field is empty, sending nothing when used. No confirmation, error, or success state exists.

## Happiness is a pattern

A short centred text block closes the main column. The heading reads "Happiness is a pattern". The paragraph beneath reads: "Lasting, resilient happiness grows when you truly know what helps you thrive and weave it through your life, day after day." The heading and paragraph sharpen from a soft blur as they enter view, then rest sharp and fully readable.

## Footer

The footer is a pale yellow-green panel with rounded top corners. Inside, four link columns sit side by side, each headed by an italic serif heading with small dark links beneath:

- "Product" — "About", "Method", "Journal", "Partners"
- "Download" — "Mobile app", "Tablet app"
- "Information" — "Why Meadowmind", "Features", "Meadow Index", "Early access"
- "Legal" — "Terms of Use", "Privacy Policy", "Cookie Policy"

Beneath the columns, a small line reads "© 2026 Meadowmind. All rights reserved". At the very bottom of the panel, the wordmark "Meadowmind" is set enormous in dark brown and cropped by the panel's lower edge, so only the upper portion of the letters shows. Every footer link is inert; nothing navigates, opens, or downloads.

The four columns are evenly spaced across the panel width, with the italic serif headings noticeably larger than the links beneath them. Links are small, dark, and stacked with even gaps; hovering them rolls their letters upward in the same stagger as the navigation labels, with no underline or colour shift. The copyright line sits below the columns in small muted text, left-aligned with the first column. The giant cropped wordmark spans nearly the full panel width, its letters cut by the panel's bottom edge so roughly the top two-thirds of each letter shows, and it is purely decorative: it is not a link and does not respond to the pointer. On a narrow screen the columns wrap two by two above the copyright line, and the cropped wordmark scales down with the panel while keeping its cropped baseline.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Navigation frost | Scroll | Navigation pill ground and backdrop | Transparent at the top, settling into the frosted pill once scrolled, reversing at the top | 450 ms | 0 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Link label roll | Hover | Navigation and footer link labels | Letters roll upward in stagger, duplicate label rolling in beneath | 550 ms | 0–144 ms in 18 ms steps | cubic-bezier(0.16, 1, 0.22, 1) |
| Outlined pill hover | Hover | Outlined pill and capsule outlines | Outline layer fades and shifts under the pointer | opacity 500 ms, transform 720 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) / cubic-bezier(0.16, 1, 0.22, 1) |
| Call-to-action hover | Hover | Dark pill buttons | Button settles with a soft transform and opacity shift | transform 600 ms, opacity 500 ms | 0 ms | cubic-bezier(0.16, 1, 0.22, 1) |
| Headline and paragraph sharpen | Load / scroll into view | Headings and lead paragraphs, line by line on wide screens | Lines sharpen from a soft blur while fading and rising, once, then rest sharp | 1000 ms wide, 1250 ms narrow | 0–390 ms wide, 40–180 ms narrow | cubic-bezier(0.22, 0.68, 0.24, 1) |
| Block rise reveal | Load / scroll into view | Hero form block, hero photograph block, practice photograph, comparison stage, science cards, closing mockup and store block | Fades in while rising a short distance, once | 1000 ms | 0 ms, hero form 200 ms, hero photographs 280 ms, practice photograph 120 ms, second science card 80 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Photograph reveal | Scroll into view | Photograph placeholders and phone mockup | Sharpens from blur while fading and settling | filter 740 ms, opacity 620 ms, transform 860 ms; phone mockup 1000 ms after 560 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) / cubic-bezier(0.16, 1, 0.18, 1) |
| Feature card reveal | Scroll into view | Five feature cards and the marquee card | Fades in while rising, once | transform 550 ms, opacity 1000 ms wide; opacity 420 ms narrow | 0 ms | cubic-bezier(0.16, 1, 0.22, 1) / cubic-bezier(0.22, 1, 0.36, 1) |
| App tile marquee | Scroll into view | Tile row inside the wide card | Drifts sideways in a seamless loop, pausing off screen | 26000 ms linear, infinite | 0 ms | linear |
| Comparison bubble stagger | Scroll into view | Five right-column bubbles | Arrive one after another, sharpening from blur while fading and settling | transform 1550 ms, filter 1250 ms, opacity 1100 ms wide; filter 680 ms, opacity 620 ms narrow | 200–480 ms in 70 ms steps wide, about 138–264 ms narrow | cubic-bezier(0.16, 1, 0.22, 1) / cubic-bezier(0.22, 1, 0.36, 1) |
| Dimension chip stagger | Scroll into view | Dimension chips in the science block | Arrive one after another, sharpening from blur while fading and settling | 1250 ms | 180–670 ms in 70 ms steps | cubic-bezier(0.22, 0.68, 0.24, 1) |
| Score bar growth | Scroll into view | Seventeen score bar segments | Grow to final width one after another in a fine stagger | 700 ms each | 420–964 ms in about 34 ms steps | cubic-bezier(0.16, 1, 0.22, 1) |
| Score dot pulse | Load | Four small dots beside the score | Soft pulse in sequence, looping | 1380 ms, infinite | 0, 160, 320, 480 ms | cubic-bezier(0.16, 1, 0.22, 1) |
| Mobile menu | Tap | Burger button, menu panel, menu links | Burger lines morph, panel fades in, links sharpen and rise in stagger | lines 400 ms, panel 180 ms, links 600 ms | links 60, 120, 180 ms | cubic-bezier(0.16, 1, 0.22, 1) / cubic-bezier(0.22, 1, 0.36, 1) |
| Mobile bottom bar | Scroll | Bottom call-to-action bar on narrow screens | Slides and fades in and out with scroll position | transform 820 ms, opacity 580 ms | 0 ms | cubic-bezier(0.16, 1, 0.22, 1) |
| Hero badge dot | Load | Small dot in the hero badge | Rests still; no pulse was rendered | not recorded | not recorded | not recorded |
| Step sequence swap | Scroll | Three steps, progress line and dot, phone mockup | All steps rest visible beside one phone screen; no swap timing was rendered | not recorded | not recorded | not recorded |

Rendered timings above were captured at a wide 1440 by 900 viewport and a narrow 390 by 844 viewport; where the two differ, both are given. Everything not listed rests settled or changes instantly. Under reduced motion, rest every reveal sharp and fully visible, rest the score bars at final width, still the pulsing dots, and pause the marquee as a still row.

## Responsive

The page was rendered at 1440 by 900 and at 390 by 844, and both passes completed, so the narrow layout below is verified in outline even though exact breakpoint values are not recorded. At the wide size the centred column, floating pill, two-column blocks, three-plus-two card grid, and four footer columns hold as described. At 390 by 844 the navigation collapses to the wordmark and a burger button; tapping it morphs the burger lines, fades in a menu panel, and staggers the menu links in, and a bottom call-to-action bar slides and fades with scroll position. The hero headline, form, and photograph panel stack full-width with the screenshot placeholder still overlapping; the practice block, the steps and phone mockup, the feature cards, the comparison columns, and the science block's score card and dimension chips all stack in their original order, and the footer columns wrap above the cropped wordmark. Motion timings are mostly shared between the two sizes; the differences are recorded in the motion table — headings sharpen over 1250 ms rather than line by line over 1000 ms, feature cards fade over 420 ms, and the comparison bubbles arrive faster. Exact intermediate breakpoints, tablet behaviour, and landscape behaviour were not verified.

## What does not exist

- No second page exists. There is no separate about, journal, partners, method, or download page; every navigation item and footer link is inert.
- No account, login, signup flow, or dashboard exists. The email forms send nothing and show no confirmation or error state.
- No banner, consent prompt, popup, chat widget, video, or audio element exists anywhere.
- No real photography, app screenshot, phone screen, logo, or store badge is loaded; every image area is a labelled placeholder box.
- No slider, accordion, tab set, modal, tooltip, or expandable detail exists in any section; the only looping movement is the app-tile marquee and the score-dot pulse.
- No hover lift, colour change, or shadow exists on feature cards, comparison lines, or dimension rows; only link labels roll and outlined pills answer the pointer, as the motion table records.
- No loader, splash screen, or preloader exists; the hero reveals directly on load and rests in its final positions.
- No scroll-jacking or pinned text sequence exists; the blur-to-sharp reveal plays once per block as it enters view and never re-blurs.
- No pinned scroll sequence exists; the three steps and the phone mockup rest visible together and scroll normally.
- No mega-menu, dropdown, or expanding navigation panel exists on wide screens; only the narrow-screen burger menu opens.
- No pricing, testimonial, press logo, frequently-asked-questions list, or contact detail exists on the page.

## Build

Build a single static page with the sections in the order given: floating navigation pill, hero with badge, headline, subheading, early-access line, email form, photograph panel and overlapping screenshot placeholder, the practice two-column block, the how-it-works steps with progress line and phone placeholder, the five staggered feature cards and wide marquee card, the comparison, the dark olive science block with score card and dimension list, the closing early-access section, the pattern text block, and the footer with four columns and the cropped giant wordmark. Use the seven measured hex values and no others; use named colour words or black and white at partial opacity for anything else. Set the rounded sans-serif throughout with the italic serif reserved for the hero headline's final word and the footer column headings. Implement only the motion in the table: the blur-to-sharp text reveals, block rise reveals, staggered bubbles and chips, score-bar growth, four-dot pulse, link label roll, navigation frost, marquee, and narrow-screen menu and bottom bar. Keep both email buttons disabled while their fields are empty. Every other control is inert. Honour reduced-motion preferences by resting every reveal, pulse, bar, and the marquee in their final states.

## Verify

- The floating frosted pill shows the wordmark, "About", "Journal", "Partners", and the dark "Request early access" button in order, stays visible while scrolling, frosts over 450 ms once scrolled, rolls its labels on hover, and nothing in it navigates.
- The hero shows the badge with its still dot, the headline with "grow." in large italic serif, the subheading, the early-access line, the email form with its button disabled while empty, the wide grass photograph placeholder, and the overlapping screenshot placeholder, revealing on load and resting final.
- The practice block, the three steps with progress line and phone placeholder, the five staggered cards, the marquee card, and the comparison appear in order with their exact copy, revealing once into view and resting static under hover.
- The olive science block shows the heading, the "82 / 100" score card with seventeen bars growing in stagger and four pulsing dots, and the seven dimensions in order.
- The closing early-access section, the pattern block, and the footer with four italic-headed columns, the copyright line, and the cropped giant wordmark appear in order, with every link inert.
- Only the seven measured hex values appear anywhere in the build, and every image area is a labelled placeholder.
- No second page, login, banner, consent prompt, popup, carousel, modal, video, audio, pricing, or real media appears anywhere.
