---
title: Collected Rooms — Editorial Interiors and Cultural Storytelling
sourceUrl: https://ol.studio/
siteType: Agency & Studio
author: agot
tags: editorial-studio, cream-paper, roman-numerals, interior-styling, sticky-text
---

# Collected Rooms — Editorial Interiors and Cultural Storytelling

## Role

You are a senior front-end engineer and editorial designer building a single-page site for a fictional creative practice that works across cultural strategy, interior styling, photography direction, and storytelling. The page should read like a printed essay laid over warm paper: roman numerals, figure captions, footnotes, sticky text beside scrolling images, and a small fixed navigation grid that folds itself away. Restraint is the whole aesthetic; every animation is slow, soft, and in service of reading.

## Goal

Build one self-contained page that introduces the practice, tells the founder story in essay form, walks through one detailed case study of a wine-bar interior, and closes with a footer. A fixed header carries the wordmark and two text buttons. A fixed navigation panel in a corner shows four numbered chapters — studio, photography, editorial, interior — and collapses to a slim bar after the introduction. Scroll reveals are gentle fades and rises driven by a motion library; the navigation fold is a measured CSS transition. Nothing shouts, nothing loops, and no element moves without a reading-related reason.

## Rules

- Use only fictional names for people, places, venues, publications, and partners. Never use a real founder name, a real venue name, a real city neighbourhood as an identifier, or a real newspaper name.
- Every image is a labelled placeholder with a caption credit line in the editorial style, for example "Photograph by A. Example" written as placeholder credit text. The page must look complete with no external assets.
- Do not add a cookie banner, newsletter form, shop, booking widget, testimonial slider, or social-proof counters. None exist in this design.
- Do not add currency symbols, prices, or financial figures anywhere.
- Motion values in section 8A are measured values. Implement durations, delays, staggers, and easings exactly. Rows labelled CSS-measured or JS-measured and untriggered must be implemented as declared but never described as seen running.
- The reference stylesheet ships no reduced-motion block. You must still honour `prefers-reduced-motion: reduce`: remove transforms, set durations to 1ms, and show all text immediately. Label this as an accessibility addition in code comments.
- Text must be fully readable with JavaScript disabled and before any reveal runs. Never hide essay text behind a script-only state without a no-script fallback.

# Replica Specification

## §1 Palette and type

### Palette

Warm paper and soft ink only. Measured custom properties:

- Paper cream `#f2ecdf` — the page background. Capture computed the body background to rgb(242, 236, 223), exactly this value. A translucent variant `#f2ecdff2` backs overlays, and a sixteen-step fade of the same cream forms the header gradient veil.
- Warm ink `#47403c` — primary text and borders at full strength; capture computed body text to rgb(71, 64, 60), exactly this value. Its alpha steps are `#47403ccc` at 80 percent, `#47403c99` at 60 percent, `#47403c66` at 40 percent, and `#47403c33` at 20 percent; the 20 percent step draws hairlines and the navigation grid borders.
- Near-white `#fffdfb` — raised surfaces that need to sit slightly above the paper.
- Pure white `#ffffff` and pure black `#000000` exist as variables but are barely used; reserve black for nothing visible except perhaps image placeholder edges, and white for text over photographs.
- Hover tint `#c0b9a6` — a muted sand used for link hover states. It is the only chromatic accent; do not introduce any other hue.

There are no saturated colours, no gradients except the cream header veil, and no shadows heavier than a hairline border. If a placeholder needs a fill, use `#fffdfb` with a `#47403c33` border and a centred label in `#47403c99`.

### Type

Two typefaces: a classical roman display face for headings and large text, and a neutral grotesque for interface and body. In the reference these are self-hosted; in your build use free equivalents — for example "Cormorant Garamond" or "EB Garamond" for the roman display role, and Inter or "Helvetica Neue" for the grotesque role — with stacks `"Roman Display", "Times New Roman", serif` and `"Grotesque", "Helvetica Neue", Arial, sans-serif`. Note that capture computed the body font to a Times fallback before webfonts settled; your build should load fonts with `font-display: swap` so text is never invisible.

The layout uses a fluid root size where 1rem equals 1px at the design width and scales with viewport width, so stylesheet values such as 12rem mean 12px at design scale. Measured sizes at design scale:

- Interface and navigation labels: 12px, line-height 1, grotesque.
- Body essay text: 14px to 18px, roman or grotesque depending on block, line-height near 1.45.
- Figure captions and credits: 12px, ink at 60 percent.
- Subheadings and pull lines: 20px to 24px.
- Chapter headings: 36px.
- Display lines, including the introduction statement: up to 76px, roman, tight leading.

Roman numerals label the four chapters (I, II, III, IV) and figure numbers label case-study images (FIG 1, FIG 2). Footnotes use superscript numerals with the note text set small at the side or below the paragraph. Keep numerals and figure labels in the grotesque at 12px so they read as apparatus, not decoration.

Spacing follows a measured gap scale: 2px, 4px, 8px, 12px, 16px, 20px, 24px, and 32px steps, with a 20px page margin at design scale. Use those steps only; do not invent intermediate spacing values.

## §2 Header, veil, and information panel

A fixed header spans the top of the viewport. Left: the fictional wordmark, for example "Collected Rooms", set in the roman face. Right: two plain text buttons, "About" and "Contact", grotesque 12px to 14px, no borders, no filled backgrounds. On mobile the same two buttons remain, with larger touch padding.

Behind and below the header sits a cream veil: a fixed pseudo-element layer with a vertical gradient from solid `#f2ecdf` at the top through sixteen alpha steps to transparent, at opacity 0.5 in its resting state, pointer-events none, z-index below the header text. A second veil layer covers the full viewport height and starts at opacity 0; it fades in when the information panel opens, washing the page to cream. Implement both veils exactly as layers, not as header background colour, so essay text scrolls under a soft fade rather than a hard edge. The veil opacity transition measured in capture was 300ms ease on a pseudo-element; see 8A row 12.

The header itself animates on load and on state change with Web Animations: 400ms on cubic-bezier(0, 0.14, 0.28, 0.99) in capture, both at first paint and again when the information panel or footer state changes its class (8A rows 10 and 13). Implement this as a fade-and-settle: opacity from 0 to 1 with a small vertical settle of a few pixels, 400ms, that exact curve, no delay. Do not slide the header in from off-screen.

Activating "About" opens an information panel over the page: a content block that fades and rises with a 300ms Web Animation on cubic-bezier(0.55, 0, 0.33, 1) in capture (8A row 11), with the panel wrapper following at 300ms on cubic-bezier(0.19, 0.77, 0.37, 1) in the interact run. The panel contains the short founder biography, the city line, and two social handles written as fictional placeholder text. Activating "Contact" or "About" again closes it. The contact button itself animated at 300ms on cubic-bezier(0.25, 0.1, 0.35, 1) in the interact run (8A row 14). Keep focus management correct: focus moves into the panel on open, Escape closes it, and focus returns to the button.

## §3 Fixed chapter navigation grid

The signature element is a fixed navigation panel, positioned at the viewport inset (20px at design scale) in a corner, above content at a high z-index, with a 1px border in ink at 20 percent (`#47403c33`) and a cream background. Expanded, it is a square grid 229px by 229px containing four chapter cells in rows: I. Studio, II. Photography, III. Editorial, IV. Interior. Each cell is a link with a roman numeral and a label, 12px grotesque, label opacity 0.2 at rest for inactive chapters and full opacity for the active or hovered chapter. Vertical hairline dividers sit between cells with 10px vertical margins; a horizontal hairline sits 10px from the left and right edges at the bottom of a row.

After the introduction, the panel collapses to 125px wide and 44px tall. The collapse is the most precisely measured motion on the page and was captured in full: width and height transition over 400ms on cubic-bezier(0.19, 1, 0.22, 1) with a 150ms delay; rows and cells transition their flex values over 400ms on the same curve with the same 150ms delay, collapsing rows to a 21px basis and cells to a 21px minimum width; divider margins go to 0 over 400ms with 150ms delay; the horizontal hairline moves to the edges over 400ms with 150ms delay; labels fade to opacity 0 over 150ms ease with visibility hidden after a 150ms delay, except the active chapter label, which stays visible at opacity 1 with a 200ms fade. Expanding reverses this: flex, width, height, margin, and hairline transitions run 400ms on the same curve with no delay, and labels fade in over 200ms. See 8A rows 5, 6, and 7 for the exact split between collapsed-state and expanded-state declarations.

The panel also enters on load with a Web Animation: 800ms on cubic-bezier(0, 0.14, 0.28, 0.99), captured once in its collapsed end state (8A row 9). Implement entry as opacity 0 to 1 with a slight rise, 800ms, that curve, then let the CSS fold transitions take over for state changes. Do not combine entry and fold into one animation.

On narrow screens the panel becomes a bottom bar: full width, 70px tall, row direction, top border only, cells fixed at 70px wide with 26px left padding, roman numerals centred at opacity 0.5. In this form the fold transition is disabled (`transition: none` in the stylesheet) and cell flex and padding transition over 350ms on cubic-bezier(0.62, 0.28, 0.02, 1) when the active chapter changes, with the numeral fading over 350ms on the same curve (8A rows 15 and 16, CSS-measured; capture at mobile width did not record these firing, so label them untriggered). The bar must never cover footer text: add bottom padding to the page equal to the bar height plus the page margin.

Chapter links scroll to their sections. Use native anchor scrolling with `scroll-margin-top` so headings clear the fixed header; smooth scrolling is optional and must be disabled under reduced motion. The active chapter updates as sections pass through the viewport, which is what drives the label visibility and cell flex changes.

## §4 Introduction statement and signature

The page opens with an introduction block on cream paper. A statement paragraph, set large in the roman face (up to 76px at design scale, stepping down fluidly), introduces the founder and practice in two or three sentences with fictional details, for example: "Mara Ellison is the founder of Collected Rooms — a creative practice operating at the intersection of culture, design, and storytelling. With over a decade of experience in editorial work across media, hospitality, and fashion, she develops environments that translate between physical and digital realms."

The statement words reveal one by one. Capture recorded thirteen word spans, each a 600ms ease-out Web Animation, with delays starting at 800ms and increasing by 100ms per word to 2000ms (8A row 2). Implement each word as an inline-block span animating opacity 0 to 1 and translateY(0.35em) to translateY(0), 600ms ease-out, delay 800ms plus 100ms times the word index. Words beyond the thirteenth continue the same 100ms stagger; the captured count reflects the reference sentence length, not a cap. Under reduced motion, all words are simply visible.

Beneath the statement: a city line ("A coastal city" or a fictional city name, never a real one), two fictional social handles as plain text links, and a portrait placeholder with the credit caption "Photograph by J. Example" as placeholder credit. The introduction content container fades in as a whole with a 150ms linear Web Animation at an 850ms delay once ready (8A row 3), and a signature graphic — a hand-drawn style wordmark placeholder, labelled as such — fades in with a 600ms ease-out animation at a 2200ms delay (8A row 4), after the last word lands. The whole page wrapper also fades in on load over 800ms on cubic-bezier(0.41, 0.66, 0.6, 0.99) (8A row 1), and an unclassed container fades over 300ms linear (8A row 17). Layer these exactly: page fade first, word stagger over it, container and signature last. Do not add a loader screen; the cream background is present from the first frame.

## §5 Essay sections with sticky text

After the introduction, the founder story unfolds as essay sections. Each section pairs a sticky text column with a scrolling image column: the text (heading, paragraphs, captions) sticks within the viewport while two or more images scroll past, then releases. On mobile the columns stack, text first, images after, with no sticky behaviour.

Section content, all fictionalised:

- Practice overview: the studio operates at the intersection of cultural strategy, interior styling, and storytelling; the founder background is editorial writing, visual production, and curation, beginning in independent publishing.
- A footnoted claim about early digital fashion publishing, with footnote 1 reading as a fictional headline such as "The New Style Influencers Are Digital", and a sentence noting a front-page feature in a national newspaper in 2013 — write "a national newspaper", never a real masthead.
- Formation: an art-history foundation and a decade in editorial work shape a visual language where meaning is constructed through context; stories and settings are developed in tandem across physical and digital realms.
- Field experience: cultural events from fashion weeks to art fairs and design festivals, producing a literacy in how ideas evolve and travel across disciplines.
- Editorial world beyond the studio: a travel platform about sustainability, art, and design; a city love-letter project; and a travel podcast. Give each a fictional name, for example "Weekend Atlas", "Letters to the Coast", and "The Art of Going Slowly". Together they form a continuous body of work exploring how journeys and spaces define us.
- A portrait placeholder with a fictional credit caption closes the biography movement.

Reveal behaviour for essay blocks is uniform and was captured repeatedly: paragraph blocks, heading blocks, image blocks, sticky-text wrappers, and slideshow wrappers each animate with a 500ms Web Animation on cubic-bezier(0.25, 0.46, 0.45, 0.94), delay 0, triggered as they enter the viewport (8A row 8). Capture recorded this exact timing on six paragraph wrappers, five heading wrappers, two sticky-text wrappers, two slideshow wrappers, and one image block in a single run. Implement it as opacity 0 to 1 with translateY(24px) to translateY(0), 500ms, that curve, once per block, threshold near 0.15, never replaying on scroll up. Headings that follow other blocks use the identical timing; there is no separate heading treatment.

Slideshow blocks inside the essay crossfade between two or three placeholder images. The wrapper reveal is the 500ms timing above; the slide change itself was not captured firing, so implement a plain opacity crossfade of 500ms on the same curve and label it in code as an inference from the wrapper timing, not a measured value. Provide previous and next text buttons and pause on hover or focus. Do not autoplay slides faster than 6 seconds per slide, and never autoplay under reduced motion.

## §6 Case study: a wine-bar interior

The second movement is a detailed case study of a fictional natural wine bar, for example "Sable Wine Bar", created with a fictional hospitality partner. Structure it as alternating sticky-text and image blocks with figure labels:

- Identity by hand: the visual identity began as hand-drawn illustration, sketch as exploration, producing a mark that feels personal and intimate. Image placeholder with a painting credit caption, fictional artist name.
- Layered references (FIG 1): a case study in layered references — coastal modernism, Milanese pastry shops, and Parisian wine bars — held together by a material and tonal language chosen to feel collected over time rather than assembled at once. This caption appears beside the image and repeats as the sticky text; implement it once in the accessibility tree.
- Creative direction: concept development, appointing the chef and opening sommelier, overseeing spatial design, atmosphere, brand identity, and programming into a culture-led destination.
- Personal memory as blueprint (FIG 1 again in the reference numbering; keep figure numbers as printed apparatus, even if repeated): longing for wine bars in three fictionalised districts, a neighbour turned business partner, and a street corner that became the venue. Name districts generically, for example "the old town", "the left bank", and "the lower east side" as descriptive phrases, not proper identifiers.
- Materials (FIG 2): warm weather-worn marble over new, tile colours from a bed-and-breakfast memory, curated art and objects in conversation with the space. Architect credit line with a fictional name.
- Scope summary: the project as the full 360-degree scope of the practice — concept board to execution across spatial, visual, cultural, and editorial layers — shaping atmosphere and identity through materials, colours, objects, commissioned local artists, imagery, tone of voice, and graphic systems.
- Recognition and closing: immediate recognition in the city dining scene, followed by the practice philosophy — what connects the work is less a style than a sensibility, an instinct for how meaning is made and how spaces, stories, and brands drive lasting relevance through thoughtful details and storytelling. End with the line "Objects in conversation, the story emerging in the edit." set as a pull line at 24px to 36px.

All case-study blocks use the same 500ms reveal as the essay (8A row 8). Figure labels (FIG 1, FIG 2) sit at 12px grotesque beside their captions. Credits are placeholder text with fictional names. No prices, no menu, no reservation link, and no opening hours exist in this design; do not add them.

## §7 Footer

The footer sits on cream paper with a hairline top border in ink at 20 percent. Contents: the four chapter links repeated as text (I. Studio, II. Photography, III. Editorial, IV. Interior) with the active chapter marked; the wordmark; "Email" and "Instagram" text links, with the email written to a fictional address such as hello@collectedrooms.example placed mid-sentence so it is never sentence-final; a rights line such as "Collected Rooms — All Rights Reserved © 2026" with a fictional year; and a credit line "Website by Example Studio" as placeholder credit. The footer wrapper animates in with a 300ms Web Animation on cubic-bezier(0.41, 0.66, 0.6, 0.99) at a 200ms delay when it enters the viewport (8A row 18, captured in the interact run). When the footer is in view, the header and navigation panel gain a footer-in-view state and re-run their 400ms and 800ms entry curves respectively (8A row 13); implement this as a subtle fade so fixed chrome never fights the footer text, and ensure the mobile bottom bar does not cover the rights line.

## §8A Motion Table

Capture honesty: a domcontentloaded capture recorded 66 animation events and a hover-interact capture recorded 73 events. In each run, 2 events were a media-player control fade (opacity 1000ms ease on a pre-playback control layer) and are excluded as a player artefact, leaving 64 and 71 genuine events respectively. No consent, loader, spinner, skeleton, or challenge artefacts appeared. Trust order is CDP rendered values first, then CSS declarations, then JavaScript literals. The JavaScript bundle contains a smooth-scroll library (Lenis, over one hundred references), a motion library driving the Web Animations, IntersectionObserver usage, and duration and easing literals that match the captured values, including ease arrays [0.55, 0, 0.33, 1], [0.41, 0.66, 0.6, 0.99], [0.19, 0.77, 0.37, 1], and [0, 0.14, 0.28, 0.99]. Spring references exist in the bundle but no spring-driven animation was captured on this page, so no spring row is listed. The stylesheet contains no keyframe animations at all; every CSS motion is a transition, and every reveal is a Web Animation. Rendered easings matched declared easings wherever both exist, with one naming note: label fades declared as opacity 0.15s with no timing function rendered as 150ms ease in CDP, which is the CSS default, so there is no conflict.

| # | Element and trigger | Property, from → to | Duration, delay, easing | Source |
|---|---|---|---|---|
| 1 | Page wrapper, on load | opacity 0 → 1 | 800ms, delay 0ms, cubic-bezier(0.41, 0.66, 0.6, 0.99) | CDP captured once |
| 2 | Introduction statement words, on load, stagger | opacity 0 → 1; translateY(0.35em) → 0 | 600ms each, delays 800ms to 2000ms in 100ms steps, ease-out | CDP captured, 13 words |
| 3 | Introduction content container, when ready | opacity 0 → 1 | 150ms, delay 850ms, linear | CDP captured once |
| 4 | Signature graphic, after statement | opacity 0 → 1 | 600ms, delay 2200ms, ease-out | CDP captured once |
| 5 | Navigation panel collapse, after introduction | width 229px → 125px; height 229px → 44px; row and cell flex to 21px basis; divider margins to 0; hairline to edges | 400ms each, delay 150ms, cubic-bezier(0.19, 1, 0.22, 1) | CDP captured, all sub-properties |
| 6 | Navigation labels on collapse | opacity to 0, visibility to hidden; active label stays opacity 1 | fade 150ms ease, visibility delay 150ms; active label fade 200ms | CDP captured; CSS agrees |
| 7 | Navigation panel expand, returning to top | width, height, flex, margins, hairline reverse; labels fade in | 400ms, delay 0ms, cubic-bezier(0.19, 1, 0.22, 1); labels 200ms | CSS-measured, untriggered in capture |
| 8 | Essay and case-study blocks on scroll into view: paragraphs, headings, image blocks, sticky-text wrappers, slideshow wrappers | opacity 0 → 1; translateY(24px) → 0 | 500ms, delay 0ms, cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP captured 16 times in one run |
| 9 | Navigation panel entry, on load | opacity 0 → 1 with slight rise | 800ms, delay 0ms, cubic-bezier(0, 0.14, 0.28, 0.99) | CDP captured once |
| 10 | Header entry, on load | opacity 0 → 1 with slight settle | 400ms, delay 0ms, cubic-bezier(0, 0.14, 0.28, 0.99) | CDP captured once |
| 11 | Information panel open, About button | content opacity and rise; wrapper fade | content 300ms cubic-bezier(0.55, 0, 0.33, 1); wrapper 300ms cubic-bezier(0.19, 0.77, 0.37, 1) | CDP captured in both runs |
| 12 | Header cream veil, panel state change | opacity resting → washed | 300ms, delay 0ms, ease | CDP captured once on pseudo-element |
| 13 | Header and navigation footer-in-view state | opacity settle, chrome recedes | header 400ms, navigation 800ms, cubic-bezier(0, 0.14, 0.28, 0.99) | CDP captured in interact run |
| 14 | Contact button state animation | opacity and settle | 300ms, delay 0ms, cubic-bezier(0.25, 0.1, 0.35, 1) | CDP captured in interact run |
| 15 | Mobile bottom bar cells, active chapter change | flex and padding-left shift | 350ms, delay 0ms, cubic-bezier(0.62, 0.28, 0.02, 1) | CSS-measured, untriggered |
| 16 | Mobile bottom bar numerals and labels | opacity 0.5 resting, active full | 350ms, delay 0ms, cubic-bezier(0.62, 0.28, 0.02, 1) | CSS-measured, untriggered |
| 17 | Unclassed container fade, on load | opacity 0 → 1 | 300ms, delay 0ms, linear | CDP captured once |
| 18 | Footer wrapper, scroll into view | opacity 0 → 1 with slight rise | 300ms, delay 200ms, cubic-bezier(0.41, 0.66, 0.6, 0.99) | CDP captured in interact run |

Excluded from genuine counts: the pre-playback media control fade (opacity 1000ms ease, captured twice per run), a player artefact. Also present in CSS but not built as separate rows: a header transition variable pair (200ms, cubic-bezier(0.455, 0.03, 0.515, 0.955)) that no captured element used, a 1ms transition-duration utility, and opacity fades of 200ms and 300ms with no timing function on minor elements; implement minor link hovers at 200ms ease to the `#c0b9a6` tint and do not claim measurement for them. Free alternatives: the Web Animations API alone covers every reveal row; a small motion library is optional. Smooth scrolling, if you add it, must be disabled under reduced motion and must never block keyboard scrolling.

Scroll behaviour summary: native document scroll with sticky text columns; reveals fire once on entry; the navigation fold and active-chapter tracking are scroll-position driven; nothing is scrubbed, pinned full-screen, or parallaxed.

## Responsive

One breakpoint dominates the stylesheet: 900px, used over two hundred times, with minor queries at 1350px, 1200px, 1020px, and 970px. The fluid root size scales type and spacing between those points. Implement:

- Above 1200px: essay columns side by side with sticky text, display type at full 76px design scale, navigation panel as the 229px corner grid, page margin 20px scaling upward.
- 900px and below: single column, sticky text becomes static stacked text, display type steps down fluidly, navigation becomes the 70px bottom bar with 350ms cell transitions, header buttons keep 44px touch height, figure captions remain beside or below images at 12px.
- At 390 by 844, capture showed no horizontal overflow and a page height of 6,255px in the first run (7,894px in the interact run, where more content had loaded); desktop height was 9,375px at 1920 by 1000. Your build must have zero horizontal overflow at 390px and must reserve bottom padding for the navigation bar.
- Images keep their aspect ratios at every width; placeholder labels stay legible and never overflow their boxes.

## What does not exist

- No cookie or consent banner, and no consent controls.
- No shop, booking, reservation, menu, prices, or opening hours.
- No newsletter form, contact form, or chat widget; contact is a text link and a panel.
- No testimonial carousel, client logo wall, awards list, or statistics counters.
- No blog index, search, filtering, or pagination; the essay is the page.
- No hamburger menu or drawer; navigation is the chapter grid or bottom bar only.
- No dark mode or theme toggle; cream paper throughout.
- No marquee, ticker, countdown, parallax, or looping ambient animation.
- No telephone number or street address.

## Build

Build a single self-contained HTML file with embedded CSS and script, or a small component project compiling to one page. Requirements:

- Semantic structure: header, nav for the chapter panel, main with section elements per chapter, figure and figcaption for every image and credit, footer. The introduction statement is the page heading; chapter headings follow in order.
- Placeholder images as labelled boxes with fixed aspect ratios, `#fffdfb` fill, `#47403c33` border, centred 12px label naming the fictional subject, for example "Placeholder — wine-bar interior, marble counter". Alt text describes the fictional subject.
- Reveal system: IntersectionObserver adds a visible class; initial hidden states apply only when script is present, so no-script readers see everything. Word spans for the statement are generated by script from plain text, preserving the readable sentence for assistive technology with an aria-label on the heading.
- Navigation fold: a scroll listener or IntersectionObserver toggles the collapsed class; CSS transitions do all movement per 8A rows 5 to 7. Active chapter tracking uses section intersection, updating label visibility and aria-current.
- Information panel: button-controlled region with aria-expanded, Escape to close, focus return.
- Fonts: two families maximum, roman display and grotesque, `font-display: swap`, fluid root sizing with clamp so 12px interface text never drops below 11px.
- No external requests required for completeness. Smooth-scroll and motion libraries are optional enhancements, never prerequisites for reading.

## Verify

Check each item and fix failures before calling the page done:

1. On load, the page fades in over 800ms on cubic-bezier(0.41, 0.66, 0.6, 0.99), statement words rise at 600ms ease-out with delays from 800ms in 100ms steps, the container fades at 150ms linear after 850ms, and the signature lands at 600ms ease-out after 2200ms; measure with animation inspection, not by eye.
2. Scrolling past the introduction folds the navigation from 229px square to 125px by 44px over 400ms on cubic-bezier(0.19, 1, 0.22, 1) with 150ms delay, labels fading over 150ms except the active chapter; scrolling back expands it over 400ms with no delay.
3. Every essay and case-study block reveals once over 500ms on cubic-bezier(0.25, 0.46, 0.45, 0.94) with a 24px rise, and never replays.
4. The About panel opens with the 300ms curves in 8A row 11, the cream veil washes in over 300ms, Escape closes it, and focus returns to the button.
5. Header entry runs 400ms and navigation entry 800ms, both on cubic-bezier(0, 0.14, 0.28, 0.99); footer entry runs 300ms on cubic-bezier(0.41, 0.66, 0.6, 0.99) after a 200ms delay.
6. At 390 by 844 there is no horizontal overflow, the bottom bar is 70px tall with 350ms cell transitions, footer text clears the bar, and touch targets are at least 44px.
7. With JavaScript disabled, the full essay, captions, credits, and footer are readable and chapter links still jump to sections.
8. With reduced motion enabled, words and blocks appear immediately, the navigation fold is instant, and no smooth scrolling occurs.
9. Search the finished file for real names, currency symbols, telephone patterns, and unlabelled placeholders; all searches must return nothing.
10. Confirm the only colours are `#f2ecdf`, `#47403c` and its alpha steps, `#fffdfb`, `#c0b9a6`, plus black and white variables where strictly needed.
