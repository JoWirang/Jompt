---
title: Hushhaven
sourceUrl: https://quietcubes.com/
siteType: Shopping & Retail
author: agot
tags: acoustic pods, office furniture, warm minimal, product range, instant quote
---

# Hushhaven

## Role

You are a senior front-end engineer building a complete, self-contained homepage for Hushhaven, a fictional maker of soundproof office pods for one to ten people. You write semantic HTML, modern CSS, and a small amount of JavaScript for reveal-on-scroll, an audio comparison toggle, accordions, a volume-price counter, and a quote panel. You do not copy any real company, customer, person, place, photograph, logo, certificate, or sentence. Every name, price, testimonial, and line of copy in this specification is invented for the build, and every image or film is a labelled placeholder box with a fixed aspect ratio.

## Goal

Deliver one long, warm, editorial product homepage that sells calm as a physical object: a slim header, a huge two-line headline over a wide pod scene, a scrolling row of fictional customer wordmarks, a six-card pod range with prices in words, a listening comparison section, a founder-style statement, a built-in features list, a branding section, a dark certifications band, customer stories, a four-step delivery section, volume pricing, frequently asked questions, an instant-quote panel, and a generous footer. The mood is warm off-white paper, near-black ink, burnt orange, and one clear blue for primary actions. Motion is gentle and expensive-feeling: slow 1050ms hero rises, an 1800ms scene settle, a 48000ms wordmark marquee, and small 200ms to 600ms hover and state transitions. Nothing bounces hard and nothing spins except a small loading ring in the listening demo.

## Rules

1. Keep the palette warm and restrained. Orange is an accent for contact actions, highlights, and status; blue is reserved for the primary quote action; green and red appear only as free and busy status dots.
2. Every price is written in words, for example 7200 US dollars, never with a currency symbol or a three-letter currency code. A currency picker may show full names such as US dollars, euros, and pounds, never codes.
3. Every email address uses an example domain and is never the last token of a sentence, for example write to hello@hushhaven.example for a floor-plan review.
4. Media is always a labelled placeholder box: a warm sand fill, a 1px inner border in #E1DAD0, and a small caption naming the intended shot, such as Placeholder: two-person pod beside a window. The two films are placeholder boxes with a centred play triangle and captions naming a customer story film and a short looping pod film, both 16 by 9.
5. Motion follows the motion table in section 8A exactly. Ambient loops run on CSS keyframes; reveals use the listed durations, delays, and easings only.
6. Respect reduced motion: stop the marquee, the pulsing dots, and the feature crossfade, hide the animated airflow lines, and make every reveal instant while keeping content visible.
7. The page must never scroll sideways at 390px wide. Clip the marquee row with overflow hidden and let every grid collapse to one column.
8. Keep the page usable with a keyboard alone, with a visible 2px focus outline in #F28A40 offset by 2px on interactive elements.
9. Do not add a checkout, a payment form, a blog index, a configurator with three-dimensional rendering, or a live chat widget. The quote panel is a three-step summary only and submits nothing.
10. Write all copy in plain English with a calm, concrete voice: short claims, exact numbers, no hype words such as revolutionary or game-changing.

# Replica Specification

## §1 Palette and type

Palette, used exactly as written:

- Warm wall #F3EFEA: page background.
- Paper #FFFFFF: cards, pod cards, feature cards, quote panel.
- Sand #EAE4DB: placeholder fill and secondary panels.
- Line #E1DAD0: hairlines, card borders, dividers.
- Ink #1F1D1B: primary text and headings.
- Ink secondary #5B5650: body copy on light backgrounds.
- Ink tertiary #77716A: captions, eyebrow labels, muted notes. In the quote and footer areas a slightly darker variant #6B655E is used for the same role.
- Near-black #15120F: header text, dark pills, the selected volume card.
- Orange #C8630F: contact button, highlights, active states. A darker orange #B0560B is used for small orange text and hover states, deepening to #A6510A in the quote area.
- Warm band #F7EDE2: listening section, customer stories, and the steps band background.
- Pale peach #FCEBDD: soft highlight chips behind small labels.
- Blue #3D6DEB: primary quote buttons only, darkening to #2F5FE0 on hover.
- Free green #2EA36A and busy red #E2462F: occupancy status dots only, with a brighter green #34C27A for the live dot.
- Grey panel #ECEBEC: the founder statement section background.
- Stone band #E2DCD6: the branding section background, close to the measured rgb(226, 220, 214).
- Dark band #121110: certifications section background, close to the measured rgb(18, 17, 16), with white text.
- Hero wall gradient: a horizontal blend through #C4C2B1, #A79683, #C9C3BC, #C6BEBA, #BFB9B4, #BCB6B1, #C0B5B0, #CABDB5, and #C8BAAF behind the hero pod scene, suggesting a plastered office wall. This is the one large gradient on the page.

Type, with two fictional families as local stacks so the build needs no webfont service:

- Sans, stack "Hush Sans", "Helvetica Neue", Helvetica, Arial, sans-serif, weight 500 for headings and 400 for body. The hero headline is 97.6px at a 1920px viewport, line-height 95.6px, letter-spacing slightly negative, colour #1F1D1B, set on two lines. Section headings are 67.2px with line-height 67.2px, the branding heading reaches 100px with line-height 94px, the dark certifications heading is 72px with line-height 73.4px in white, and the customer heading is 57.6px. At 390px wide the hero headline measures 42.9px, so scale headings with clamp between the mobile and desktop sizes.
- Serif accent, stack "Hush Serif", "Iowan Old Style", Georgia, serif, used sparingly for one italic-feeling word inside selected headings and for large quotation marks, never for body copy.
- Body text is 18px, weight 400, line-height 1.5, colour #1F1D1B on the wall and #5B5650 for secondary paragraphs. Card titles are 24px weight 500 line-height 26.4px. Feature titles are 21.6px. Step titles are 23.2px. Eyebrow labels are 13px to 14.4px, uppercase, letter-spacing 1.2px, colour #77716A. Footer column titles are 14.4px weight 500 colour #6B655E. Small notes are 14px to 15.4px.

Layout constants: content column maximum 1440px with side padding of at least 28px at desktop and 16px on small screens, respecting safe-area insets. Section vertical padding is clamp(88px, 11vw, 176px) for major bands. Cards use 18px to 26px radius, most commonly 22px; pills and buttons use 999px radius. Buttons are 52px tall with 26px horizontal padding at hero size and 44px tall with 20px padding inside cards. Hairlines are 1px in #E1DAD0. Shadows are soft and warm, for example 0 34px 60px -40px rgba(31,29,27,0.7) under the selected dark volume card.

## §2 Header

The header is 74px tall, sticky, transparent over the warm wall at the top and gaining a paper background with a hairline bottom border after scrolling. Left is the fictional wordmark Hushhaven in sans weight 600 at 22px with a small orange square before it. Centre navigation holds Pods, Stories, Questions, About, and Journal at 17px, colour #15120F, each fading colour over 300ms ease on hover toward #B0560B. Right holds a currency pill group showing full currency names, a phone-free contact text link reading Talk to us, and an orange pill button Contact us, background #C8630F, white text, 999px radius, background and shadow transitioning over 200ms. Below 900px the centre navigation collapses behind a Menu button; the opened menu is a full-width paper panel under the header with the five links at 28px, the currency names as pills, and the contact button full width. The panel fades and rises with the 280ms transition in the motion table.

## §3 Hero

The hero sits on the warm wall with the plaster gradient as a wide scene band behind the pod placeholder. An eyebrow label reads Soundproof pods for modern workplaces. The headline reads, on two lines: Office pods that truly keep the noise outside. The second line may set the word noise in the serif accent. Under it, a subline at 20px reads: Soundproof pods for 1 to 10 people. No construction needed. Two pill buttons follow: Get an instant quote in blue #3D6DEB with white text, and View pod range in white with ink text and a hairline border; both transition background and shadow over 200ms and lift by 1px on hover. Below the buttons, a wide 21 by 9 placeholder scene shows the intended shot, captioned Placeholder: row of pods in a bright fictional office, with three flat shapes inside suggesting a black pod shell, tan felt panels, and a green corner status light. The headline, subline, and button row rise in sequence on load and the scene settles from scale 1.035, exactly as timed in the motion table. A small live dot with a pulsing ring sits beside the caption line Available to order now, using the 2400ms pulse in the table.

Under the hero, a trust strip reads Trusted by thoughtful teams everywhere, followed by a clipped marquee row of eight fictional wordmarks set as plain text in ink at 40 percent opacity, each 34px tall on mobile. The track translates to negative 50 percent over 48000ms linear, looping, with 36px gaps on small screens. The marquee pauses on hover and stops entirely under reduced motion.

## §4 Pod range

A section heading at 67.2px reads Soundproof pods for every team, with a subline: From solo calls to whole-team sessions. Six white cards follow in a three-column grid at desktop, two columns below 1180px, and one column below 640px, with clamp(24px, 3vw, 48px) gaps. Each card holds a 4 by 3 placeholder image, a 24px title, a one-line use, a price line, and two pill buttons, View in white and Get an instant quote in blue, both 14.1px text. The six fictional cards are:

1. One Person Pod. Privacy, calls, and deep work. From 7200 US dollars.
2. Two Person Pod. Quick meetings and collaboration. From 12400 US dollars.
3. Two Person Slim Pod. Focused conversations in compact offices. From 12900 US dollars.
4. Four Person Pod. Larger teams and hybrid collaboration. From 16400 US dollars.
5. Six Person Pod. Productive meetings without distractions. From 22600 US dollars.
6. Eight to Ten Person Pod. Workshops and whole-team sessions. From 28800 US dollars.

Under the grid, a centred note reads: Every price includes one furniture layout, free delivery to your dock or curb worldwide, and a five-year warranty. A help card follows with the heading Not sure which size, a sentence offering a recommendation based on team and space, and a Contact us button. Hovering a card lifts it by 4px and deepens its shadow over 500ms with the signature easing, and its border colour warms over 400ms; the card image placeholder scales from 1 to 1.03 over 500ms. Cards reveal on scroll entry with opacity over 600ms ease, staggered by 80ms per card in reading order.

## §5 Listening comparison

This section sits on the warm band #F7EDE2. An eyebrow reads Hear the difference. The heading at 67.2px reads, on two lines: Shut the door. Leave the noise outside. A note reads Best with headphones, and an instruction line reads Tap the office, then step inside the pod. Two large toggle halves sit side by side, each a rounded 26px panel: In the office, with the caption Chatter, typing, phones, and Inside the pod, with the caption Door shut. A centre play button labelled Press play to listen starts a simulated comparison; no real audio file is required, and the build may use two short generated tones or silence with a visual state change. A large figure reads 30 decibels, with the caption calmer inside, and a footnote explains in invented words that the figure comes from independent laboratory testing and that the demonstration sound is simulated. The active half gains an orange ring shadow that nudges in a 1800ms ease-in-out loop, a small live ring expands from scale 0.9 to 1.4 fading out over 1600ms to 1800ms, and while loading a 900ms linear spinner ring rotates around the play icon. Switching halves crossfades panel opacity over 350ms ease and moves the indicator pill with transform over 350ms ease. Under reduced motion the nudge, pulse, and spinner are removed and the state change is instant.

## §6 Founder statement and built-in features

On the grey panel #ECEBEC, a statement heading at 45.6px reads: If I would not work in it, I would not sell it. A paragraph follows about fresh air every few minutes, dimmable warm light, and real furniture inside, signed with a fictional name, Mara Ellison, Head of Operations. A portrait placeholder at 4 by 5 sits beside the text, captioned Placeholder: operations lead seated inside a pod.

The features section opens with an eyebrow In every pod and a heading at 67.2px: Everything is built in. Five feature rows follow, each with a small line icon, a 21.6px title, and two sentences, separated by hairlines, revealing on scroll with the paired opacity and transform timing in the table:

1. Occupancy lighting. Green when it is free, red when it is in use, so anyone can tell at a glance. The two dots use #2EA36A and #E2462F.
2. Ventilation. Balanced air pressure keeps fresh air flowing while you are inside, and a thirty-minute auto-refresh keeps it fresh when it is empty. An animated airflow line draws itself with stroke-dashoffset over about 5400ms using cubic-bezier(0.45,0.05,0.55,0.95), fading in by 12 percent and out by 100 percent; it is hidden under reduced motion.
3. Lighting. Anti-glare, flicker-free light, dimmable from warm to cool white. A small preview panel crossfades between warm and cool states over 5000ms ease-in-out, holding each state before swapping.
4. Touch control and power. One dial sets the light, its warmth, and the airflow. Universal outlets with two connector types keep everything charged.
5. Built-in wheels. Floor plan changed. Roll it to its new spot, then lower the feet and it stays put.

## §7 Branding, certifications, and stories

On the stone band #E2DCD6, a heading at 100px reads Make your pod stand out, with a subline Your logo on every door and a note Shown with a sample brand. A wide placeholder shows a pod door with a fictional sample wordmark, captioned Placeholder: pod door with sample branding. Three colour swatches in orange #EE7F33, deep blue #2F5FE0, and ink #15120F sit under the placeholder; selecting a swatch recolours the flat door shape with background transitioning over 450ms and text colour over 450ms.

The certifications band is dark #121110 with white text. The heading at 72px reads Certified where it counts. Four rows list fictionalised categories only: Furniture and electrical safety, Low chemical emissions, Class A acoustics, and Class A fire-rated panels, each with a short invented standard label such as Standard H-1, Standard H-2, Standard H-3, and Standard H-4. A closing note reads Independently tested. Certificates and test reports available on request, and a second note explains that roofs can be prepared for sprinklers where local code requires them and that certification varies by model. Rows reveal with opacity over 600ms ease staggered by 100ms.

Customer stories sit on the warm band #F7EDE2 under a 57.6px heading: Hear it from our customers. The lead story is a large white card with a 35.2px quotation about a transformed student study floor, a film placeholder captioned Placeholder film: library recording booth story, 16 by 9, with a duration label 1:28, and an attribution to a fictional librarian, June Hartley, at a fictional Northfield Library. Three smaller story cards follow with invented quotations from a fictional construction firm, a fictional county library, and a fictional transport company, each with a named fictional person and role. One card carries a short looping film placeholder captioned Placeholder film: customer reaction loop, 16 by 9, muted and looping if a real file is ever supplied, otherwise static. Story cards reveal on scroll with transform over 500ms using cubic-bezier(0.2,0.7,0.2,1) and opacity over 600ms ease.

## §8 Steps, volume pricing, questions, and quote

The steps section heading at 67.2px reads Four steps to a calmer office. Delivered in 8 to 12 weeks. Four numbered cards follow: Tell us about your space, with a recommendation for team and room; Made to order, built to size, exterior, and fabric colour; Shipped to your door, crated and delivered to dock or curb; Ready to use, set up by your team or a partner. A centred quotation from the fictional founders reads: We bring calm, flexible spaces into the office you already have, so every team can focus and meet. Step cards rise on scroll entry with opacity over 350ms and transform over 350ms, staggered by 90ms.

Volume pricing opens with an eyebrow Volume discounts and a heading Save up to 1000 US dollars per pod. A pod counter lets the visitor choose a count from 1 to 20 with minus and plus buttons. Three price cards respond: 1 to 4 pods at list price from 7200 US dollars per pod; 5 to 9 pods with 500 US dollars off every pod; 10 or more with 1000 US dollars off every pod, labelled Biggest saving. The card matching the chosen count turns dark #15120F with white text and the warm shadow from section 1, and its price figure pops in with the 350ms pop animation in the table, rising 5px from scale 0.9. Three support notes follow: Mix any sizes, Help with the layout, and Moves when you do, each with two sentences. A Get an instant quote button sits under the cards.

Questions sit under a 67.2px heading Questions, answered, with a side note offering help and a write-to line using hello@hushhaven.example for anything unlisted. Five accordion rows follow: What is included in the price, How long does delivery take, How is it installed, What does it need to run, and What about fire sprinklers. Only the first row is open by default, explaining in invented copy that every pod includes a glass front and back, the chosen furniture layout, free delivery to dock or curb worldwide, and a five-year warranty, with privacy glass and white-glove installation as paid options. Opening a row expands its panel with transform and opacity over 300ms ease and rotates its chevron over 300ms ease; border colours warm over 400ms ease. A See all questions link closes the section.

The quote section pairs a dark summary card, heading Your price in minutes at 32px white, listing Delivered in 8 to 12 weeks, Furniture and delivery included, and Five-year warranty, with a white panel headed Get your instant quote at 49.6px. Three numbered steps read: 01 Pick your pods, any size, any mix; 02 Make them yours, outside colour, fabric, furniture, and privacy glass; 03 Get your quotation, price on screen and a document by email. A note reads About two minutes, start to finish. The primary blue button reads Get an instant quote and, when pressed, shows a thank-you state headed Thanks. We have got it, rising 28px over 500ms with cubic-bezier(0.2,0.8,0.2,1), with a small ring expanding to a 14px spread over 1100ms ease-out after a 350ms delay and a check stroke drawing over 400ms ease-out after a 280ms delay. No data leaves the page. A final help strip reads Not sure which pods you need, with a Talk to our team button.

The footer repeats the wordmark, a one-line summary Soundproof pods for every team and workspace, and four columns: Pods listing the six sizes, Company listing About, Stories, How to order, and Certifications, Resources listing Questions, Journal, and Downloads with six specification-sheet links, and Contact listing the example email and a Get an instant quote button. A bottom row carries an invented copyright line for Hushhaven and links to Privacy, Terms, Warranty, and Refunds. Footer links fade colour over 200ms on hover.

## §8A Motion Table

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero headline opacity and translateY | Opacity 0 to 1, translateY 18px to 0 | 1050ms, delay 100ms | cubic-bezier(0.2,0.7,0.2,1) declared, rendered easing reported as linear | None, once on load | Plain CSS keyframes | Visible immediately | CDP rendered |
| 2 | Page load | Hero subline opacity and translateY | Opacity 0 to 1, translateY 18px to 0 | 1050ms, delay 250ms | cubic-bezier(0.2,0.7,0.2,1) declared, rendered easing reported as linear | None, once on load | Plain CSS keyframes | Visible immediately | CDP rendered |
| 3 | Page load | Hero button row opacity and translateY | Opacity 0 to 1, translateY 18px to 0 | 1050ms, delay 400ms | cubic-bezier(0.2,0.7,0.2,1) declared, rendered easing reported as linear | None, once on load | Plain CSS keyframes | Visible immediately | CDP rendered |
| 4 | Page load | Hero scene transform scale | Scale 1.035 to 1, origin 50 percent 100 percent | 1800ms, delay 0ms | cubic-bezier(0.2,0.7,0.2,1) declared, rendered easing reported as linear | None, once on load | Plain CSS keyframes | No scale | CDP rendered |
| 5 | Ambient loop | Wordmark marquee track translateX | 0 to negative 50 percent | 48000ms, delay 0ms, infinite | linear | Runs regardless of scroll, clipped | Plain CSS keyframes | Static row | CDP rendered |
| 6 | Ambient loop | Feature preview crossfade opacity | Opacity 0 to 1 between 30 and 40 percent, back to 0 by 90 percent | 5000ms, delay 0ms, infinite | ease-in-out declared, rendered easing reported as linear | None | Plain CSS keyframes | One state shown | CDP rendered |
| 7 | Volume counter change | Matching price figure opacity and transform | Opacity 0 to 1, translateY 5px and scale 0.9 to none | 350ms, delay 0ms, repeated per change | cubic-bezier(0.2,0.7,0.2,1) declared, rendered easing reported as linear | None | Plain CSS keyframes | Instant swap | CDP rendered |
| 8 | Scroll entry | Pod card opacity | 0 to 1 | 600ms, stagger 80ms | ease | Triggered once on entry | IntersectionObserver plus CSS, free alternative CSS scroll-driven animation | Visible immediately | CDP rendered |
| 9 | Hover | Pod card transform and border colour | translateY 0 to negative 4px, border warms | Transform 500ms, border colour 400ms per side | cubic-bezier(0.2,0.7,0.2,1) for transform, ease for border | None | Plain CSS | No lift | CDP rendered |
| 10 | Scroll entry | Story and feature card transform | translateY 24px to 0 | 500ms, stagger 90ms | ease | Triggered once on entry | IntersectionObserver plus CSS | Visible immediately | CDP rendered |
| 11 | Accordion toggle | Question panel opacity and transform, chevron stroke and rotate | Opacity 0 to 1, translateY negative 4px to 0 | Panel 300ms, chevron 300ms | ease | None | Plain CSS | Instant open | CDP rendered |
| 12 | Hover | Navigation and footer link colour | Ink to orange-dark | 300ms navigation, 200ms footer | ease | None | Plain CSS | Instant colour | CSS measured |
| 13 | Hover | Primary and secondary button background and shadow | Blue to darker blue, white to sand | 200ms, delay 0ms | ease | None | Plain CSS | Instant colour | CSS measured |
| 14 | Ambient loop | Live dot pulse ring scale and opacity | Scale 1 to 2.6, opacity 0.55 to 0 | 2400ms, infinite | ease-out | None | Plain CSS keyframes | Static dot | CSS measured |
| 15 | Listening toggle | Active half ring shadow nudge | Shadow spread 0 to 7px in soft orange and back | 1800ms, infinite while active | ease-in-out | None | Plain CSS keyframes | Static ring | CSS measured |
| 16 | Listening loading | Play icon spinner ring rotate | 0 to 360 degrees | 900ms, infinite while loading | linear | None | Plain CSS keyframes | Static icon | CSS measured |
| 17 | Scroll entry | Ventilation airflow stroke-dashoffset and opacity | Dashoffset 610 to 0, opacity 0 to 1 to 0 | 5400ms default, per-line delay variable | cubic-bezier(0.45,0.05,0.55,0.95) | Triggered once on entry | Plain CSS keyframes | Lines hidden | CSS measured |
| 18 | Quote submit state | Thank-you panel translateY and opacity | translateY 28px to 0, opacity 0 to 1 | 500ms, delay 0ms | cubic-bezier(0.2,0.8,0.2,1) | None | Plain CSS keyframes | Instant panel | CSS measured |
| 19 | Quote submit state | Success ring shadow and check stroke | Shadow spread 0 to 14px fading, check dashoffset to 0 | Ring 1100ms delay 350ms, check 400ms delay 280ms | ease-out | None | Plain CSS keyframes | Static check | CSS measured |
| 20 | Menu open | Mobile menu panel opacity and transform | Opacity 0 to 1, translateY negative 4px to 0 | 280ms, delay 0ms | cubic-bezier(0.2,0.7,0.2,1) | None, header fixed | Plain CSS | Instant panel | CSS measured |
| 21 | Swatch select | Branding door background and text colour | One swatch colour to another | 450ms background, 450ms colour | ease | None | Plain CSS | Instant colour | CSS measured |
| 22 | Ambient loop | Typing dots in help panel opacity and translateY | Opacity 0.25 to 0.9, translateY 0 to negative 3px | 1200ms, infinite, staggered dots | ease | None | Plain CSS keyframes | Static dots at half opacity | CSS measured |

General motion rules: the signature easing is cubic-bezier(0.2,0.7,0.2,1), used for rises, lifts, and pops between 280ms and 1800ms; plain ease covers colour, border, and opacity changes between 200ms and 600ms; ease-in-out is reserved for ambient crossfades and nudges; linear is used only for the marquee and the spinner. Scripted durations cluster at 200ms, 300ms, 350ms, 500ms, and 1050ms. A small overshoot easing cubic-bezier(0.2,0.9,0.3,1.3) appears only on a 500ms success pop, and cubic-bezier(0.2,0.8,0.2,1.3) only on a 250ms small control pop. Nothing springs continuously and nothing bounces on scroll.

## Responsive

At 1920px wide the hero headline is 97.6px, section headings are 67.2px, the branding heading is 100px, and the page is about 16720px tall. At 390px wide the hero headline is 42.9px with no horizontal overflow. Breakpoints cluster at 1180px, 1000px, 920px, 900px, 860px, 820px, 760px, 700px, 640px, 600px, 560px, and 520px. Below 1180px the pod grid drops to two columns. Below 900px the header navigation collapses to a menu button, feature and story cards stack, and the steps grid becomes two columns then one. Below 860px the listening halves stack with the play button centred between them. Below 820px the trust strip stacks and centres, marquee gaps shrink to 36px, and wordmark height drops to 34px. Below 640px the pod grid, volume cards, quote columns, and footer columns are single column, buttons stretch full width in the hero, and side padding drops to 16px. Headings scale with clamp so no heading wraps to more than three lines at 390px. Touch targets stay at least 44px tall. The quote summary card moves above the white quote panel on mobile, and the dark certifications rows keep their label and standard on one line until 520px, then stack.

## What does not exist

There is no checkout, no payment form, no account system, no three-dimensional configurator, no live chat, no blog index, no search, and no real audio or film file. Prices never carry a currency symbol or code. No real customer, person, place, certificate body, or standard number appears anywhere. The currency picker changes labels only and performs no conversion maths. The quote panel collects nothing and sends nothing. There is no dark mode; the dark certifications band and dark volume card are fixed sections, not a theme. There are no carousels with autoplay, no parallax scrolling, and no scroll-jacking.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per numbered part above, and footer. Use CSS custom properties for every palette colour in section 1 and the signature easing. Implement reveals with an IntersectionObserver that adds a visible class once per element, with the stagger applied as transition delay in reading order. Implement the marquee as a duplicated track translating to negative 50 percent. Implement the listening toggle as two buttons with pressed states and a simulated state change only. Implement the volume counter as a number input with minus and plus buttons that toggles the dark card class and replays the pop animation on the price figure. Implement accordions with button and region pairs and expanded states. Implement the quote thank-you state as a hidden panel swapped in on button press, with focus moved to its heading. Every placeholder box carries a visible caption and an accessible label naming the intended shot. Keep all JavaScript in one small script at the end of the body, with no external requests, no webfonts, and no analytics.

## Verify

Check the page at 1920px and 390px wide: hero headline near 97.6px and 42.9px respectively, no horizontal scrolling at either width, and section order matching sections 2 to 8. Confirm every price is written in words with no currency symbol or code anywhere, every email uses an example domain mid-sentence, and no real brand, person, place, or certificate name appears. Time the hero rises at 1050ms with 100ms, 250ms, and 400ms delays, the scene settle at 1800ms, and the marquee loop at 48000ms. Hover a pod card and confirm the 500ms lift and 400ms border warming. Change the volume counter across the 5 and 10 pod thresholds and confirm the dark card and 350ms price pop follow. Open and close each question row, toggle the listening halves, select each branding swatch, and press the quote button to see the thank-you panel with its ring and check. Enable reduced motion and confirm the marquee, pulses, crossfade, and airflow lines stop while all content remains visible. Tab through the whole page and confirm a visible focus outline on every interactive element.
