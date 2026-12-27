---
title: Wirely — Mobile App Wireframing Tool
sourceUrl: https://aaply.app/
siteType: Tech & SaaS
author: tole
tags: mobile-wireframing, design-tool, infinite-canvas, templates, collaboration
---

# Wirely — Mobile App Wireframing Tool

## Role

You are a front-end developer building a one-page marketing site for Wirely, a fictional tool that helps product teams sketch mobile-app wireframes and plan whole user journeys before detailed visual design begins. The page is a bright, playful, illustration-led product story told in six numbered chapters. In order it contains: a slim top bar with a small wordmark on the left, a centred row of navigation links (Features, Value, Pricing, Reviews), and Log in / Sign up actions on the right; a hero with a very large multi-line headline, two calls to action ("Sign up for free →" and "Try demo project"), and a collage of placeholder panels suggesting floating phone screens, avatars, chat bubbles, and cursors; then six numbered sections — 1 wireframing before detailed design, 2 planning the journey on an infinite canvas, 3 ready-made templates, 4 a design-focused predesign approach with a collaboration panel, 5 a try-it sandbox with a feature list, and 6 all features on every plan — followed by an early-access invitation block ("Join the early birds"), a small thank-you dialog that appears after joining, and a footer with a remote-made-with-love line, a contact address, playful chat-bubble reactions, and a repeated link row. That is the whole page.

The tone is friendly and a little scrappy: short punchy chapter headlines, small pill-shaped labels such as "Make it work", "Why?", "How?", "Mix", "Friends", "Focus", and "Try it!", and generous white space around chunky rounded illustration panels. Nothing on the page is a working product: every button, link, and the demo entry point is inert and points to an in-page anchor or a .example address.

Add nothing beyond this specification: no pricing table, no testimonial carousel, no logo wall, no blog index, no account area, no search, and no second page. The navigation labels exist, but their destinations do not.

## Goal

One self-contained page that feels like a cheerful product sketchbook: white ground, near-black text, one acid-yellow accent used for highlights and primary buttons, a blue and a red used sparingly inside illustration panels, and light grey panel fills. Headlines are large, tight, and set in a rounded geometric sans character; body copy is a clean neutral sans at small sizes. Corners are generously rounded — pills for buttons and labels, large radii on panels — and sections alternate text and illustration in an irregular, hand-placed rhythm rather than a strict grid. Motion is dominated by gentle scroll-triggered fades: elements fade in, many while settling down a short distance, over 500–1000 ms with small staggered delays, plus fast 200 ms colour changes on hover. A few longer measured sequences (500 ms, 700 ms, 1600 ms on desktop) are detailed in §8A. Where a duration is not recorded, do not invent one. All product imagery is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, labels, and copy written in this prompt. Do not substitute real product names, real companies, real people, or real contact details anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use generic sans-serif stacks that approximate a rounded geometric display face for headlines and a neutral grotesque for body text.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet, markup, and script values. Anything not listed is not recorded and must rest settled — no invented parallax, marquees, counters, or reveals.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once with no transitions or fades.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@wirely.example and any form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: floating phone wireframe screens with comment pins".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The only overlay is the thank-you dialog described below, opened from the early-access block.
- Keep the six numbered chapters in order with their numbers, pill labels, and headlines exactly as specified; do not merge, reorder, or renumber them.
- The feature list in chapter 5 and the plan statement in chapter 6 are exact; do not add feature names, prices, or plan tiers.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Black #000000: primary text, headlines, wordmark, button text on yellow, and dark panel grounds.
- White #ffffff: page ground, card and dialog grounds, and text on dark panels.
- Light grey #f2f2f2: large section and illustration panel fills.
- Dark grey #494949: secondary body copy and quiet footer text.
- Acid yellow #e6e51e: primary call-to-action ground, headline highlight strokes, pill labels, and marker accents.
- Blue #466cf3: illustration accents — links-in-pictures, cursor tags, selected blocks, and small badges inside placeholder panels.
- Red #f34646: illustration accents — notification dots, hearts, warning pins, and small badges inside placeholder panels.

No other colours appear. In particular there is no link blue in the interface itself: navigation text is black and hover is expressed by a colour shift within this palette. Placeholder panels are built only from these seven values — light grey fills, white phone outlines, black linework, and yellow, blue, or red accents.

Typography by character: headlines use a rounded geometric sans — circular letterforms, even stroke weight, friendly apertures — set bold with tight line height around 1.05–1.15. The hero headline is very large (roughly 52–66 px on desktop, stepping down through the breakpoints), chapter headlines roughly 40–57 px, and sub-headlines roughly 23–31 px. Body copy uses a clean neutral sans at 15–18 px with comfortable line height; small labels, navigation, and footer text sit at 13–15 px. Pill labels are small, medium weight, and sentence case. Numerals for the chapter markers are large and bold. Nothing is set in a serif or monospace face, and nothing is uppercase except short eyebrow-style words inside illustration placeholders.

Layout character: a centred content column with wide side padding on desktop, sections separated by large vertical gaps, and illustration panels that bleed wider than the text column. Text blocks are narrow — headlines wrap over two to four lines — while panels are broad and short. Elements are hand-placed with small offsets rather than aligned to a visible grid, but the overall reading order is strictly top to bottom.

## Top bar

A slim white bar at the very top, not sticky in any recorded way — it simply sits above the hero. Left: a small wordmark reading "Wirely" beside a simple geometric mark drawn from plain shapes (a rounded square with a diagonal cut, in black and yellow). Centre: four navigation links in a row — Features, Value, Pricing, Reviews — in 15 px black text. Right: a quiet "Log in" text link and a pill-shaped "Sign up" button with a black ground and white text, fully rounded ends. On narrower screens the centre links collapse behind a menu button; the menu panel additionally lists Blog, Story, Team, and a "Design-tool plugin" link above the same four links, with Log in and Sign up repeated at its foot. Menu open and close timing is not recorded; keep it instant or omit the animation. Hovering navigation links and buttons shifts their colour over 200 ms (see §8A); no underline animation is recorded.

## Hero

The hero opens with the headline set across several short lines at the largest size on the page: "A tool that helps teams sketch mobile apps and shape a human-centred product experience". Individual words carry hand-drawn-feeling yellow highlight strokes behind them, as if marked with a highlighter pen; the highlights are static shapes, not an animation. Beneath the headline, two calls to action sit side by side: a yellow pill button reading "Sign up for free →" in black text, and a quieter outlined or plain link reading "Try demo project". Below and around the text is a collage of placeholder panels suggesting the product in use: floating phone-shaped wireframe screens with grey block placeholders inside, a row of round avatar placeholders, a chat bubble, a coloured cursor tag in blue, a message-add icon, and small plus signs. Each panel is labelled, for example "Placeholder: three floating phone wireframes with grey content blocks" and "Placeholder: collaborator avatars and a chat bubble". The collage elements fade in on load with staggered delays (§8A). There is no hero photograph, no video, and no email field in the hero.

## Chapter 1 — Wireframing first

A large bold numeral "1" introduces the chapter, with a small yellow pill label reading "Make it work". Headline: "Rethink mobile screen wireframing before you open your design tool". Supporting copy explains the familiar problem of endless design edits and presents low-fidelity wireframes as the faster, more convenient way to manage them: "We all know the problem of endless design edits. Managing low-fidelity wireframes first is faster and more convenient." A second small pill label reading "Why?" sits near the copy as a playful aside. Beside or below the text, a broad light-grey placeholder panel shows a row of phone wireframes at increasing fidelity, labelled "Placeholder: phone screens progressing from grey blocks to detailed layout". The numeral, label, headline, copy, and panel fade in as the chapter scrolls into view.

## Chapter 2 — Plan the whole journey

Numeral "2" with a pill label reading "How?". Headline: "Visually plan a mobile app journey from onboarding to checkout — and everything in between". Supporting copy: "An infinite canvas gives you the whole picture of how to onboard, activate, entertain, and engage people inside your mobile app design." The illustration is the widest panel on the page: a placeholder for an infinite canvas dotted with connected phone screens and flow arrows, labelled "Placeholder: infinite canvas with connected phone screens and flow arrows". Small blue and red accent pins mark decision points inside the panel. Everything fades in on scroll; the canvas itself does not pan, zoom, or respond to dragging in this build.

## Chapter 3 — Templates

Numeral "3" with a pill label reading "Mix". Headline: "Ready-made templates for rapid iterating". Supporting copy: "Expand the templates and combine them until you get exactly where your mobile strategy is leading you." The placeholder panel shows a fanned stack of template cards, each a miniature phone layout, labelled "Placeholder: fanned stack of phone layout template cards". A few cards carry yellow, blue, or red corner badges. No template names, categories, or counts appear in this chapter; the counts live in chapter 5.

## Chapter 4 — Predesign and collaboration

Numeral "4" with pill labels reading "Friends" and "Focus". Headline: "A design-focused approach for planning, reviewing, and creative predesigning". Supporting copy: "We came up with a way to solve the blank-page problem and speed up the UI design process." A collaboration panel follows with its own short headline, "Communicate, collaborate, discuss, and coordinate work. For remotes." and copy reading "Everything you and your team need in one place: create, collaborate, and celebrate. Built for a modern work vision." Its placeholder shows avatar circles, comment threads, and cursor tags over a shared canvas, labelled "Placeholder: team avatars, comments, and cursors on a shared canvas". This chapter contains the longest recorded motion sequence on desktop (1600 ms; 2300 ms in the mobile capture), a slow fade of the collaboration artwork — see §8A. Do not add presence indicators, typing animations, or live cursors beyond the static placeholder.

## Chapter 5 — Sandbox and feature list

Numeral "5" with pill labels reading "Try it!" and "Unlimited features". Headline: "Welcome to our sandbox, where you can try the product before sign up". A prominent pill button reads "Try DEMO project" and is inert. Beside it, a tidy feature list in two short columns reads exactly: "Endless wireframes", "11 block categories", "100+ types of blocks", "Flow groups", "Templates", and "Flow Library" with a small yellow "soon" badge after the last item. The placeholder panel suggests an open editor with a block palette, labelled "Placeholder: wireframe editor with a block palette and phone canvas". No other features, limits, or prices are listed anywhere.

## Chapter 6 — Every feature on every plan

Numeral "6" with a pill label reading "Why?". Headline: "All features are available on all subscription plans!" Supporting copy: "Because we really want your feedback to make Wirely more valuable with your experience in mind." A text link with an arrow reads "Compare Features →" and points to a .example address. The placeholder panel is a simple row of three equal plan cards with identical check rows, labelled "Placeholder: three identical plan cards with matching check marks". Do not invent plan names, prices, billing periods, or feature differences — the point of the chapter is that there are none.

## Early-access block and thank-you dialog

A centred invitation block closes the story: headline "Join the early birds" and copy "Be the first to try — and get something special!" A single email field with a pill submit button sits beneath; the form posts to a .example address and collects nothing. On submit, a small centred dialog on a white ground with large corner radius appears reading "Thanks! We'll send you an invitation with all instructions for your beta dive-in." with one yellow pill button labelled "Cool" that dismisses it. Dialog entrance timing is not recorded; show it settled or with the standard fade from §8A, and do not add a backdrop blur, confetti, or a success check animation. Two playful speech bubbles flank the block reading "Have you seen this?" and "Give me a sec", drawn as static shapes.

## Footer

The footer is quiet and text-led. A line reads "Made remotely with love — hello@wirely.example" followed by "All rights reserved". A row of small social placeholder icons (generic circles with simple glyphs, no real network names or logos) sits nearby. Three chat-bubble reactions read "Yeah, it's interesting", "Looks nice!", and "I wanna try too", arranged as if typed by visitors. A final link row repeats Features, Value, Blog, Pricing, Reviews, and a "Sign up to Wirely" link, all pointing to anchors or .example addresses. There is no newsletter form, sitemap column structure, legal link row, or language switcher in the footer.

## §8A Motion Table

Timings below are confirmed by rendered capture in both viewports (desktop 1440×900, mobile 390×844), supported by measured stylesheet transitions, markup animation attributes, and script literals. Capture evidence: 521 animation-started events on desktop and 136 on mobile, of which 30 desktop fractional-duration colour transitions (about 3 ms and 11 ms) are sampling artefacts and are excluded from the table, leaving 491 desktop and 136 mobile genuine events. Effect-level easing in the capture reads linear; the measured script easing for fade reveals is cubic-bezier(0.19, 1, 0.22, 1), a long soft ease-out, and that is the easing to use for reveals. Hover colour transitions use ease-in-out per the stylesheet.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Load / scroll into view | Headlines, copy, labels, panels (majority) | Opacity fade in | 500 ms | 0 or 100 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load / scroll into view | Hero collage and larger blocks | Opacity fade in | 1000 ms | 0 or 100 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Fade-down elements (about a third of reveals) | Opacity fade plus short downward settle via transform | 1000 ms transform, paired with 500–1000 ms opacity | 100 ms typical; 300–500 ms on a few | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Navigation links and text links | Colour change | 200 ms | 0 | ease-in-out |
| Hover | Pill buttons | Background, border, and text colour change together | 200 ms | 0 | ease-in-out |
| Hover | Two hero collage ornaments | Opacity dip toward 0.8 and back | 100 ms | 0 | linear |
| Scroll into view | One mid-page artwork sequence | Opacity fade | 500 ms | 0 | linear |
| Scroll into view | Two late-page artwork sequences | Opacity fade with an early keyframe at 28.57% | 700 ms | 0 | linear |
| Scroll into view | Chapter 4 collaboration artwork | Slow opacity fade, keyframes at 0%, 68.75%, 100% on desktop (78.26% on mobile) | 1600 ms desktop, 2300 ms mobile | 0 | linear |
| Load | Top bar container | Opacity fade | 300 ms | 0 | linear |
| Scroll into view | One panel background and its content | Background-colour and opacity change | 600 ms | 0 | linear |

Measured stylesheet support: button and link hovers transition colour, background, border, and shadow at a 200 ms hover speed with ease-in-out; several components transition all properties over 300 ms ease-in-out; a small number fade opacity over 700 ms ease-in-out. Markup declares fade-in on 71 elements and fade-in-down on 31, with declared durations of 500 ms and 1000 ms predominating and delays of 100 ms most common. Anything not in this table — menu opening, dialog entrance, highlight strokes, canvas behaviour, cursor movement — is not recorded and must rest settled.

## Responsive

Measured breakpoints step the layout down at 1199 px, 959 px, 639 px, and 479 px. Above 1199 px the full desktop composition applies: centred navigation, hero headline at its largest size, chapters alternating text and wide panels. Between 960 px and 1199 px type steps down (hero roughly 57 px, chapter headlines roughly 46 px) and panels narrow with the column. At 959 px and below the centre navigation collapses behind the menu button, chapters stack text above panel in a single column, and the hero collage simplifies to fewer, larger placeholders. At 639 px and below the hero headline drops to roughly 40 px, chapter headlines to roughly 30 px, body copy stays 15 px, and the two hero calls to action stack full-width. At 479 px and below padding tightens, pill labels and buttons keep their full rounding, the feature list becomes one column, and the footer bubbles stack vertically. The mobile capture (390×844, page height about 4429 px against about 5033 px on desktop) confirms the same reveal system with the same 500 ms and 1000 ms fades, 100 ms stagger delays, and the longer 2300 ms chapter 4 sequence; hover-only effects simply do not occur on touch. Nothing is hidden outright on mobile except the centre navigation links, which move into the menu.

## What does not exist

- No pricing table, plan names, prices, or billing toggle, despite the Pricing navigation label and chapter 6.
- No working editor, canvas, demo, template gallery, or sign-up flow; every entry point is inert.
- No testimonials, customer logos, ratings, press mentions, or user counts.
- No blog, story, or team content behind those menu labels.
- No search, account area, settings, or dashboard.
- No video, audio, animated illustration loops, marquee, counter, or parallax.
- No consent or cookie banner, chat widget, award badge, or exit popup; the thank-you dialog after the early-access form is the only overlay.
- No dark mode; the page is white-ground throughout.
- No footer sitemap, legal links, or language switcher.

## Build

Build one self-contained page with semantic landmarks: header for the top bar, main with one section per chapter in numbered order, and footer. Use generic sans-serif stacks only, the seven palette values only, and labelled placeholder panels built from plain shapes and text for every illustration — phone outlines, grey content blocks, avatar circles, cursor tags, and chat bubbles. Implement reveals with an intersection observer adding a settled class: opacity from 0, fade-down elements also translating a short distance, using the durations, delays, and easing in §8A, and honour reduced-motion by showing everything settled immediately. Buttons and links point to in-page anchors or .example addresses; the early-access form posts to a .example address and opens the thank-you dialog on submit, dismissible by its "Cool" button and by Escape. The mobile menu toggles a simple panel with the extra links. Keep the chapter numerals, pill labels, headlines, feature list, and footer bubbles exactly as written, and keep every placeholder label descriptive of the artwork it stands in for.

## Verify

- Header shows wordmark, Features / Value / Pricing / Reviews, Log in, and a black Sign up pill; the mobile menu adds Blog, Story, Team, and Design-tool plugin.
- Hero headline, yellow highlights, both calls to action, and the labelled collage placeholders are present, with no email field in the hero.
- Six chapters appear in order with numerals 1–6, their pill labels, headlines, and copy as specified, each with a labelled placeholder panel.
- Chapter 5 lists exactly the six features with the "soon" badge on Flow Library; chapter 6 states all features on all plans with no prices anywhere on the page.
- Early-access block and thank-you dialog work as specified; the dialog is the only overlay and no consent banner exists.
- Footer carries the remote-made line with hello@wirely.example, three chat-bubble reactions, and the repeated link row.
- Only the seven palette hex values appear anywhere; no proprietary font is named or loaded; no real brand, company, network, or person is named outside the source reference.
- Reveals run at 500 ms and 1000 ms with 100 ms staggers and the recorded easing, hovers shift colour over 200 ms, the chapter 4 artwork fades over 1600 ms on desktop, and reduced-motion shows everything settled.
- Layout holds at 1440 px, 1024 px, 768 px, 390 px, and 320 px widths with no horizontal scrolling and no overlapping text.
