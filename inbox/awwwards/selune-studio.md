---
title: Selune Studio
sourceUrl: https://vantra-studio.webflow.io/
siteType: Agency & Studio
author: tole
tags: studio, editorial, monochrome, portfolio, minimal
---

# Selune Studio

## Role

You are a front-end developer building the website of Selune Studio, a creative studio presented with the calm confidence of a luxury editorial. The site has two views inside one page. The home view opens with a floating white pill-shaped navigation bar, an enormous condensed headline, a short introduction, and a full-width dark media panel; below come a featured and selected work grid, three things the studio does best, a short statement about the craft with a quiet row of client names, a horizontal row of six numbered practices, a journal index, and a black closing section with a huge wordmark. The studio view, reached from the navigation, opens with its own large headline, then a philosophy of four single words, a studio profile, six people, five statistics, and the same black footer. Everything is black, white, off-white, and grey. Every photograph or moving-image area is a labelled placeholder panel in a flat tone described in words; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel clean, expressive, and immersive without ever becoming busy: generous white space, very large tall condensed headlines set tight, small uppercase letter-spaced labels, plain body copy, and a strict monochrome palette so that scale and rhythm carry the whole design. Motion is restrained and mostly still. Only three small transitions were recorded in rendered observation: the navigation wordmark carries a 240 ms transform transition whose sampled scale change is barely perceptible, journal rows ease their side padding over 450 ms on hover, and muted client names fade in opacity over 240 ms on hover. Everything else — the hero media, the ticker line, the practices row, section entrances, and the statistics — renders in its final settled state, exactly as set out in the motion table. Nothing loops, autoplays, counts up, or scrolls sideways on its own.

## Rules

- Use only the fictional studio, projects, people, clients, statistics, and copy in this prompt. Invent no further projects, journal entries, dates, prices, or contact details.
- Keep the palette monochrome: black, white, off-white, and greys described in words or mixed from black and white at partial opacity. Use no hex values at all, including in shadows, gradients, borders, and placeholder fills.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled in its final state, and never invent a timing to make a section feel livelier.
- The navigation item "Studio" switches to the studio view and the wordmark returns to the home view. "Works", "Journal", and "Contact" are inert, because where they lead was never verified; build no further pages.
- The "Start a project" buttons are inert and visually still on hover; no hover change was observed for them.
- Every image and media area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file, and build no video element for the hero.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

The palette is monochrome throughout, with no measured hex values claimed:

- Black — the strongest headlines, the footer ground, the darkest placeholder panels, and the "Start a project" button ground where it sits on white.
- White — the page ground, the floating navigation pill, and text on black.
- Off-white — quiet section grounds behind the work grid and the studio profile, a step warmer and softer than the page white.
- Mid grey — secondary copy, captions, metadata, and the resting state of the client names.
- Pale grey — hairline rules between rows, quiet panel grounds, and placeholder captions on dark panels.

Any other tone, such as the deep charcoal and soft silver streaks of the hero panel or the varied greys of the project panels, is described in words and mixed from black and white at partial opacity. Add no hex value for any of them, and introduce no colour accent anywhere; the design never uses one.

Type has two characters. Headlines use a tall, narrow, condensed sans-serif, set very large with tight line-height and tight letter-spacing, mostly in uppercase, so that a headline reads as a single stacked block of architecture rather than a sentence. Body copy, labels, navigation, and buttons use a plain, neutral sans-serif: comfortable reading size for paragraphs, and small, uppercase, and lightly letter-spaced for labels, numbers, and metadata. No proprietary font name is specified; choose freely available faces with those two characters — one condensed and towering, one plain and even — and use their regular and medium weights only.

## Floating navigation

A white pill-shaped bar floats at the top of the page with a soft shadow described in words, and it stays visible while scrolling in both views; no duration applies to it staying put. On the left of the pill is the wordmark "SELUNE" in the plain sans-serif, which returns the visitor to the home view. Across the middle are four links in this order: "Works", "Studio", "Journal", "Contact". Only "Studio" does anything — it switches to the studio view; the other three are inert and lead nowhere. At the right end of the pill is a dark button reading "Start a project"; it is inert, and hovering it showed no visible colour or shape change, so it renders completely still on hover and focus beyond the ordinary cursor and a visible focus ring. The wordmark itself carries the recorded 240 ms transform transition described in the motion table, with a scale change so small it is effectively stillness; do not turn it into a visible shrink, bounce, or slide. No other navigation hover change is specified; keep the links visually still on hover.

## Hero — home view

The home view opens on white with the small uppercase label "Selune Studio" above the headline "DIGITAL EXPERIENCES THAT FEEL ALIVE", set enormous in the condensed sans-serif across stacked lines so the words fill the width of the page. Beneath it sits the introduction: "We are Selune — a design studio shaping elegant brands, immersive websites, and digital experiences that feel effortless and human." Below the introduction is a full-width dark placeholder panel standing for an abstract moving image of pale light streaks drifting across near-black, captioned "Moving image: soft ribbons of light crossing a dark field". The panel is still: there is no video element, nothing plays on load, and nothing moves inside it. A quiet ticker line of small uppercase words may sit above or below the panel — "Brand — Digital — Motion — Interaction" — rendered as static text that never travels sideways. The whole hero is simply present on load in its final state; no entrance fade, rise, or reveal timing was recorded for it, so build none.

## Featured Work / Selected Work — home view

Two small uppercase labels, "Featured Work" and "Selected Work", introduce a two-column grid of four project cards on the off-white ground. Each card is a large placeholder panel in a flat grey tone with a caption naming the image it stands for, the project name beneath it in the plain sans-serif, and a small grey line of discipline and year. The four projects, in order, are: "Harbourline Hotels — Brand Identity, 2025", captioned "Photograph: a pale hotel facade above still water at dawn"; "Fieldnote Bank — Digital Design, 2025", captioned "Photograph: a banking app held against a plain studio backdrop"; "Ostara Fragrances — Packaging, 2024", captioned "Photograph: three matte perfume bottles in a row on stone"; and "North Pier Gallery — Motion & Interaction, 2024", captioned "Photograph: visitors silhouetted against a glowing gallery wall". The cards render in their final visible state with no scroll entrance, no hover zoom, and no link; clicking a card opens nothing, and no project detail page exists.

## What we do best — home view

The heading "What we do best" is set large in the condensed sans-serif, followed by three services as large quiet rows with hairline rules between them: "Brand Identity", "Digital Design", and "Motion & Interaction". No descriptions, prices, icons, or links accompany the three services; keep them as three calm lines of large type. The section is present in its final state as it scrolls into view, with no recorded entrance motion.

## Behind the craft — home view

The heading "Behind the craft" is followed by the line "A studio built on curiosity, taste, and relentless craft." and one short paragraph that begins "Every project begins with a conversation…" and ends there, exactly as written, with the ellipsis kept and no continuation invented. Beneath the paragraph sits a quiet row of five client names in small uppercase type — "Harbourline", "Fieldnote", "Ostara", "North Pier", and "Alder & Co" — resting at a muted forty percent opacity. Hovering or focusing a client name fades it up toward full opacity over 240 ms with cubic-bezier(0.215, 0.61, 0.355, 1) easing, as recorded in the motion table; leaving it returns it to its muted resting state over the same transition. The names are inert labels, not links to client sites, and no client logos are drawn.

## Practices — home view

The heading "PRACTICES" is set enormous in the condensed sans-serif. Below it, six numbered practices stand in one static horizontal row, in order: "(001) Brand", "(002) Digital", "(003) Motion", "(004) Interaction", "(005) Strategy", and "(006) Direction". Each item pairs its small grey number with its name in large type. The row does not scroll sideways, drift, or respond to page scrolling; it is a still row that wraps or stacks only when the screen is too narrow to hold it. The items are not links and open nothing.

## Journal — home view

The heading "Journal" is followed by the line "Notes on design and craft." and an index of three journal rows separated by hairline rules. Each row carries a small grey date, a title in the plain sans-serif at a comfortable reading size, and a small uppercase category at the right edge: "Mar 2026 — Designing in black and white — Process"; "Jan 2026 — What motion is for — Motion"; and "Nov 2025 — The quiet grid — Craft". Hovering or focusing a row eases its left and right padding inward over 450 ms with plain ease easing, so the row's contents inset gently from both edges, exactly as recorded in the motion table; the exact inset distance was not recorded, so use a small, tasteful inset and claim no number for it. Leaving the row returns the padding over the same transition. The rows are inert; no article page exists behind any of them.

## Call to action and footer — both views

Both views close with the same black section. It opens with the large condensed heading "Build what's next with us" in white, and a white pill-shaped button reading "Start a project" that is inert and still on hover, exactly like its twin in the navigation. Below are the contact lines "hello@selune-studio.example" and "Studio — Marlow Bay", then the small grey lines "© 2026 Selune Studio" and "All rights reserved". Across the very bottom of the black ground, the words "Selune Studio" are set enormous in the condensed sans-serif, spanning the full width and cropped by the footer's edge if needed, echoing the scale of the hero headline. Nothing in the footer animates, and no newsletter form, map, phone number, or social link appears.

## Studio view

Choosing "Studio" in the navigation replaces the home view with the studio view; the floating pill navigation and the black footer stay the same, and choosing the wordmark returns home. The view opens with the headline "Built to hold together." set enormous in the condensed sans-serif, with the line "A studio built to last…" beneath it, ellipsis kept exactly as written. Next, the heading "Our philosophy" introduces four single words as large quiet rows with hairline rules: "Clarity", "Craft", "Care", and "Curiosity", with no explanations attached to any of them. Then the heading "Studio profile — (2026)" sits above a wide placeholder panel on the off-white ground, captioned "Photograph: the studio at work around one long table", with no profile text invented beneath it. The heading "Meet the people" introduces six people as rows or a quiet grid, each a name with a role in small grey type: "Maren Ilves — Creative Director"; "Theo Lindqvist — Design Director"; "Ana Ruiz — Senior Designer"; "Jonas Feld — Brand Lead"; "Priya Nair — Art Director"; and "Clara Whitmore — Production Lead". No portraits, biographies, or links accompany the names. Finally, five statistics stand as large condensed numerals with small uppercase labels, rendered as final static values with no count-up: "11 YEARS", "38 PROJECTS SHIPPED", "27 CRAFT AWARDS", "19 STUDIO PEOPLE", and "74% REPEAT CLIENTS". The black footer then closes the view exactly as it closes the home view. No entrance motion was recorded for any part of this view, so every section renders in its final state.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Navigation wordmark transform | Hover / focus and scroll passes; exact trigger not isolated | "SELUNE" wordmark link in the floating pill | A transform transition whose sampled scale change is barely perceptible, from full size to a hair under it; the wordmark reads as still | 240 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Transform (scale) |
| Journal row inset | Hover / focus | Each of the three journal index rows | Left and right padding grow together so the row's contents inset gently from both edges, then return on leave | 450 ms | 0 ms | ease | Padding-left and padding-right |
| Client name fade | Hover / focus | Each muted client name in Behind the craft | Opacity fades up from a muted forty percent toward full, then returns on leave | 240 ms | 0 ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Opacity |
| Hero media movement | Load | Full-width dark hero panel | A still placeholder panel; no video element and no movement is built | not recorded | not recorded | not recorded | not recorded |
| Ticker line travel | Continuous | Small uppercase ticker line near the hero | Static text; it never travels sideways | not recorded | not recorded | not recorded | not recorded |
| Section and card entrances | Scroll into view | Sections and project cards in both views | Rendered in their final visible state; no fade or rise is built | not recorded | not recorded | not recorded | not recorded |
| Practices row travel | Scroll | Six numbered practices | A static horizontal row; it does not scroll sideways with the page | not recorded | not recorded | not recorded | not recorded |
| Floating navigation stays visible | Scroll | White pill navigation bar | Stays fixed at the top of both views; no duration applies | not recorded | not recorded | not recorded | not recorded |
| "Start a project" hover | Hover / focus | Navigation and footer buttons | No visible colour or shape change; the buttons render still | not recorded | not recorded | not recorded | not recorded |
| Statistics count-up | Scroll into view | Five studio statistics | Final static values from the start; no counting is built | not recorded | not recorded | not recorded | not recorded |
| View switch | Click | "Studio" link and the wordmark | The studio view replaces the home view, and the wordmark returns; any transition between views was not recorded, so switch instantly | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the three built timings come from rendered observation at desktop and phone widths, where the same durations and easings held at both — the 240 ms wordmark transform with cubic-bezier(0.645, 0.045, 0.355, 1), the 450 ms journal-row padding with ease, and the 240 ms client-name opacity with cubic-bezier(0.215, 0.61, 0.355, 1). Shorter partial durations seen during observation were interrupted transitions caught mid-flight, not separate animations, and are not built. The wordmark's sampled scale moved only from exactly full size to a hair beneath it, so reproduce the transition faithfully and keep the wordmark visually still rather than inventing a visible hover effect. Everything marked "not recorded" is deliberately still: the hero panel, ticker, practices row, section entrances, statistics, and view switch have no built motion, because no timing for them could be isolated.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the three recorded transitions held identically at both; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every timing the same across widths. On a wide screen, the floating pill shows the wordmark, all four links, and the button in one row; the hero headline stacks in enormous condensed lines across the full width above the dark panel; the work grid stands two columns across; the three services and four philosophy words run as full-width rows; the six practices hold one horizontal row; the journal rows spread date, title, and category across the width; the six people and five statistics spread across the page; and the footer wordmark spans the full width. On a narrow, phone-width screen, the pill keeps the wordmark and button with the four links collapsing behind a simple menu control that opens and closes a panel listing the same four links, of which only "Studio" acts; the headlines shrink but stay large and condensed; the work grid stacks to one column; the practices row wraps or stacks in order; journal rows stack their date, title, and category while keeping the same 450 ms padding inset on hover and focus; people and statistics stack; and the footer heading, contact lines, and wordmark stack and scale down whole. No banner, prompt, or overlay appears at any width, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No video element or moving hero media; the hero is a still placeholder panel.
- No travelling ticker, sideways-scrolling practices row, parallax, marquee, or looping ambient motion.
- No scroll entrance fades or rises for sections or project cards; everything renders in its final state.
- No count-up on the five statistics; they are final static values.
- No Works, Journal, or Contact page, no project detail page, and no journal article page; those controls are inert.
- No hover change on either "Start a project" button, and no visible hover effect on the wordmark beyond its barely perceptible recorded transition.
- No contact form, newsletter signup, search, account area, or shop anywhere.
- No invented services descriptions, prices, philosophy explanations, biographies, or profile text beyond what is specified.
- No real photography, logo files, client logos, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address and the fictional studio line, and no phone number or map.
- No colour accent and no hex values anywhere; the palette is black, white, off-white, and greys described in words.

## Build

Build one self-contained page with plain scripting and no page reload, holding two views: the home view (floating navigation, hero, featured and selected work, what we do best, behind the craft, practices, journal, and the black call-to-action footer) and the studio view (headline, philosophy, studio profile, people, statistics, and the same footer), switched instantly by the "Studio" link and the wordmark with no claimed transition. Placeholder panels are flat fills in black, white, off-white, or greys described in words and mixed from black and white at partial opacity, each with a centred caption naming the image it stands for, and they never load real media. Implement the recorded motion exactly and nothing more: the wordmark's 240 ms transform transition with cubic-bezier(0.645, 0.045, 0.355, 1) easing and a scale change kept barely perceptible, the journal rows' 450 ms padding-left and padding-right inset with ease easing on hover and focus, and the client names' 240 ms opacity fade from forty percent toward full with cubic-bezier(0.215, 0.61, 0.355, 1) easing on hover and focus. Everything else is settled from the start, so with scripting disabled both views' content is still reachable and visible in its final state; under a reduced-motion preference the three transitions become instant. Every inert control is a real, focusable element with a visible focus state that simply does nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep hex values out of the stylesheet entirely.

## Verify

- The home view opens with the floating white pill navigation — "SELUNE" wordmark, "Works", "Studio", "Journal", "Contact", and the inert "Start a project" button — staying visible while scrolling.
- The hero shows the label "Selune Studio", the enormous condensed headline "DIGITAL EXPERIENCES THAT FEEL ALIVE", the introduction paragraph, the static ticker line, and the still dark placeholder panel with its caption; no video plays and nothing moves.
- Featured Work / Selected Work shows the four project cards in order, two columns across on a wide screen, each with its caption, name, discipline, and year, and no card opens anything.
- What we do best shows its heading and the three services as large rows with no descriptions or prices.
- Behind the craft shows its heading, its line, the paragraph ending "Every project begins with a conversation…", and the five client names resting at forty percent opacity, each fading toward full over 240 ms with cubic-bezier(0.215, 0.61, 0.355, 1) on hover and focus.
- Practices shows the enormous "PRACTICES" heading and the six numbered practices in one static row that never travels sideways.
- Journal shows its heading, its line, and the three dated rows; hovering or focusing a row insets its contents from both edges over 450 ms with ease easing, and no row opens an article.
- Choosing "Studio" switches instantly to the studio view with "Built to hold together.", the four philosophy words, the studio profile panel, the six people with their roles, and the five statistics as final static values with no count-up; the wordmark returns home.
- Both views close with the black footer: "Build what's next with us", the inert still "Start a project" button, the `.example` contact address, the fictional studio line, the copyright lines, and the enormous "Selune Studio" wordmark.
- The wordmark carries its 240 ms transform transition with cubic-bezier(0.645, 0.045, 0.355, 1) easing and remains visually still; the buttons show no hover change.
- At a phone width of 390 by 844 the links collapse behind a menu control, the work grid and statistics stack, and the practices wrap in order; at 1,440 by 900 the wide layouts hold, with identical timings at both widths.
- No banner, form, video, ticker travel, parallax, real media, colour accent, hex value, or invented copy appears anywhere.
