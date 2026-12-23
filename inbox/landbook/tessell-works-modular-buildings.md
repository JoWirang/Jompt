---
title: Tessell Works — Industrialised Building System
sourceUrl: https://enerblock.net/
siteType: Real Estate & Architecture
author: tole
tags: architecture, industrialised construction, modular system, corporate, spanish
---

# Tessell Works — Industrialised Building System

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, a single-page corporate marketing site for a fictional industrialised-construction company. Work as if handing a production page to a client: semantic, accessible, responsive, and faithful to the measured layout, palette, type scale, and motion described below.

## Goal

Recreate the experience of a long, editorial, grid-driven homepage that sells certainty: a factory-made building system that connects architectural design, engineering, offsite production, and on-site assembly into one governable process. The page must feel like a technical drawing crossed with a bold poster — near-black ink, warm off-white paper, one hot coral-orange accent, hairline rules, oversized condensed headlines, numbered solution blocks, project cards with drawing-sheet metadata, and a full-bleed video hero. All copy, names, places, and figures in this prompt are fictional; use them as written or replace them with equally fictional equivalents. Never substitute real company names, real project names, or real locations.

## Rules

- Build one self-contained page (semantic HTML, CSS, and vanilla JavaScript in whatever framework the host project already uses). No external fonts, images, videos, or libraries are required: every visual is a labelled placeholder box, an inline SVG line drawing, or CSS geometry.
- Media placeholders: use boxes labelled with what belongs there, for example "[Video placeholder: robotic cutting line, 16:9]" or "[Photo placeholder: galvanised steel frame on site]". Keep the aspect ratios and crop behaviour specified per section; never hotlink real photography.
- Do not add a cookie banner, consent dialog, chat widget, newsletter popup, or any overlay that is not specified here.
- Do not invent prices, certifications, client logos, testimonials, or statistics. The only numbers allowed are the fictional ones given in this specification (section numbers, project codes, drawing-sheet metadata, and the founding year in the hero).
- Links are inert placeholders: use fragment links such as "#method" and "#contact", and the fictional address hello@tessellworks.example for the contact action. Never link to a real domain.
- Motion must follow the §8A Motion Table exactly. Where a row says "not recorded", do not invent a duration — either omit that animation or use a plain instant state change.
- Respect prefers-reduced-motion: disable smooth scrolling, reveal animations, and the rotating mark; content must be fully visible without any animation having run.
- Every interactive element must be keyboard reachable with a visible focus ring in the accent colour, and hover-only effects must have a focus equivalent.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven values for colour; derive tints only by opacity over them):

- Coral-orange accent: #FF5949 — primary buttons, active states, numbered labels, focus rings, the rotating mark, hover fills.
- Near-black ink: #0C0B11 — body text, dark section backgrounds, header text on light ground.
- White: #FFFFFF — text on dark and on accent, card surfaces.
- Warm paper grey: #F0EFEB — page background sections, panel fills, drawing-sheet backgrounds.
- Mid grey: #9F9DA0 — secondary text, captions, hairlines on light ground.
- Deep grey: #737074 — tertiary text, metadata, disabled states.
- Charcoal: #131114 — footer background and the darkest overlay gradients.

Type character: one compact grotesque sans family in regular, medium, semibold, and bold weights, slightly tight letter-spacing (about -0.015em on body text), used for everything — there is no serif and no second display face. Headlines are large, tight, and often uppercase or sentence case at poster scale; labels and metadata are small, uppercase, and letterspaced. Measured fluid sizes to reproduce with clamp(): hero display up to about 200px (clamp roughly 144px–200px), section display 108px–160px, large headings 72px–108px, medium headings 56px–88px, sub-headings 36px–54px, card titles 28px–44px, lead text 21px–32px, body 16px–24px, small text 17px–26px at the large end and 10px–20px for captions, micro labels 11px–16px. Line-height is tight on display type (around 0.95–1.05) and comfortable on body copy (around 1.4–1.5).

Layout system: a 12-column grid on desktop with 1.25rem margins and gutters, 8 columns in the tablet range, and 4 columns on small screens with 1rem margins and gutters. Corners are essentially square; the only measured radius is a hairline 0.1875rem (3px) on small controls, plus fully round (50%) icon buttons and pagination dots. Borders are 1px hairlines. Sections are separated by full-width hairline rules and generous vertical padding; many blocks carry a small numbered eyebrow label (for example "01", "02") in the accent colour or mid grey.

Buttons: rectangular, 1px border, minimum width about 15rem on desktop, label left-aligned with a small arrow icon at the right. The label is duplicated in a clipped track so that on hover the first copy slides up and the second copy slides in from below (a rolling-text effect); the arrow icon does the same vertical roll. Primary buttons are accent-filled with white text; secondary buttons are transparent with ink text and border, filling with ink (or accent) on hover while the text turns white. Filter-style buttons are width-fit with about 0.72rem vertical padding.

## Header and full-screen menu

A fixed header sits over the hero: wordmark at the left (fictional wordmark "TESSELL" with a small square mark), and at the right two pill/rectangular controls — a "Menu" trigger with a two-line hamburger icon and a "Contact" button. A language pair "ES | EN" appears in the menu and footer as plain text links; the inactive language is mid grey. The header is transparent over the hero and its text inverts to white over dark sections; on scroll it may gain a paper background with a hairline bottom border (exact scroll threshold: not recorded).

Clicking "Menu" opens a full-screen overlay panel. The panel reveals with a clip-path wipe and its links stagger in with a translate-and-fade; closing reverses it. Menu content, in order: large primary links — Method, Solutions, Company, Projects, Contact — with the four solution names nested as smaller links under Solutions (Tessell Panel, Tessell Robot, Tessell Frame, Tessell System); a secondary column — Digitalisation, Sustainability, Certification, FAQs; and a footer row with a social link label ("LinkedIn" as plain text, pointing to "#") and the "ES | EN" pair. The menu trigger icon morphs from two lines to a close cross. Menu open/close timing is measured: 600ms with a strong ease-out curve (see §8A). Escape closes the menu; focus is trapped inside while open and returned to the trigger on close.

## Hero — full-bleed video and poster headline

The hero fills the viewport. Behind everything is a full-bleed muted looping video placeholder (labelled "[Video placeholder: factory production line and building assembly montage]") with a dark gradient overlay deepening toward the bottom. Over it, bottom-left aligned on the grid: an eyebrow row with the word "SYSTEM" and "EST. 2025" in small uppercase letterspaced white text, then the display headline "Next-Gen Buildings" at poster scale (the 144px–200px clamp), then a lead paragraph: "The future of construction is industrialised and digital." A second supporting line, set smaller and repeated as a marquee-like doubled line in the original layout, reads: "The industrialised, digital system that brings certainty to construction and guarantees measurable results." Keep one instance visible if space is tight; do not animate it as a scrolling marquee (marquee motion: not recorded).

On load, hero text lines reveal with a masked line rise: each line is wrapped in an overflow-hidden mask and translates up into place while a hairline rule above it grows and slides (the measured "grow and slide" line animation, 1200ms). A small rotating circular mark (an asterisk-like SVG) sits near the headline; it rotates 90 degrees over 1200ms on entry, then continues rotating a full turn every 2400ms linearly, indefinitely. A scroll hint may sit at the bottom edge; if included it is a static label plus hairline, with no bouncing animation (bounce: not recorded).

## Intro statement — vision

A light paper section. Eyebrow: "Vision". Large heading: "Industrialised vision and digital control, executed with certainty". Body copy in two short paragraphs: "Governable, replicable, sustainable processes." followed by a paragraph explaining that design, engineering, production, and assembly are run as one traceable flow. Layout: heading spans most of the grid width; body copy sits in a narrower right-hand column. A hairline rule with the growing-line reveal separates this section from the next. Two entry cards follow in a two-column row: "Method" — "An industrialised, digital process integrating architectural design, engineering, production, and on-site assembly for precision, control, certainty, and measurable results." — and "Company" — "Operating as a single structure, aligning teams and processes to deliver reliable, traceable, replicable projects." Each card has a "Learn more" rolling-text button. Card hover: background shifts toward ink or accent with text inverting (colour transition 250ms); exact hover fill per card is not recorded, so use the ink fill with white text consistently.

## System overview — components and drawing sheet

A dark ink section. Eyebrow: "The system". Heading: "The industrialised component system that reduces risk and delivers certainty". Paragraph: "It integrates enclosures, structure, and process in one industrialised, digital framework — connecting design, manufacturing, and assembly to reduce deviations in schedule, cost, and compliance, turning the building site into a planned assembly." Beside or below the copy is a "drawing sheet" panel on warm paper: a placeholder for a floor plan and axonometric line drawing (inline SVG linework is ideal: a rectangular plan grid, wall thicknesses, dimension ticks), captioned with fictional sheet metadata: "Typical floor plan and axonometrics", "Sheet no. 158.01.00", "Scale 1/100". The sheet has hairline borders, small uppercase metadata in deep grey, and a coral registration mark in one corner. A photo placeholder of workers on an industrialised site accompanies the copy, labelled accordingly, in a tall crop.

## Solutions — numbered blocks 01–04

Light section. Eyebrow: "Solutions". Heading: "Industrialised technology for a changing environment". Four numbered blocks, each a full-width row separated by hairlines, alternating media left/right on desktop and stacking on mobile. Each block: large index number ("01"–"04") in accent or outlined style, title, a one-line strapline in lead size, a paragraph, a "Learn more" button, and a media placeholder.

- 01 — Tessell Panel. Strapline: "Industrial innovation for building envelopes." Copy: lightweight multilayer sandwich panels designed to integrate precisely with the rest of the system; offsite fabrication, process control, and performance aimed at technical and regulatory requirements. Media: "[Photo placeholder: multilayer envelope panel being lifted into place]".
- 02 — Tessell Robot. Strapline: "Digital precision applied to industrial execution." Copy: precision cutting and machining that turns design into exact parts ready to assemble; robotic machining, cutting, and drilling reduce incidents and waste while keeping control at scale through CAD/CAM. Media: "[Photo placeholder: robotic arm machining a steel profile, QR label visible]". A small diagram accent is allowed: a dark panel bar with a hairline left border sliding over the media corner; its exact motion is not recorded, so keep it static.
- 03 — Tessell Frame. Strapline: "Lightweight industrialised structure, designed to fit." Copy: light galvanised steel structure, engineered and dimensioned; machined, identified profiles for 2D assembly with CAD/CAM preparation for precision and coherence with the project. Media: "[Photo placeholder: galvanised steel frame on a construction site]".
- 04 — Tessell System. Strapline: "The 2D industrialised system that reduces risk and delivers certainty." Copy: an integral system coordinating enclosures, structure, and process under one industrialised, digital framework — design, manufacturing, and assembly as a single governable, scalable process. Media: "[Photo placeholder: completed residential building facade]".

On scroll into view, each block's hairline grows and slides (1200ms), its title lines rise from masks, and its media fades/slides in. Hovering a block title or button triggers the rolling-text effect and an accent colour shift (250ms).

## Projects — case-study carousel

Eyebrow: "Projects". Heading: "Success stories". A horizontally sliding carousel of project cards with previous/next arrow buttons (round, hairline border) and clickable pagination dots. Desktop shows about 2.5 cards at once; small screens show about 1.25 cards, so the next card peeks in from the right edge. Slide transition speed is measured: 400ms at tablet/desktop widths, 250ms on small screens. The carousel does not loop; arrows disable at the ends (disabled arrows fade to deep grey, opacity transition 250ms). Four fictional project cards, each with a photo placeholder, a project code, and a title:

- P112 — "36 social housing units in Aldenport" — "[Photo placeholder: mid-rise housing block]".
- P100 — "2 housing blocks in Brinemere" — "[Photo placeholder: two residential blocks]".
- P158 — "Care residence in Corvath" — "[Photo placeholder: care residence exterior]".
- P148 — "54 homes in Corvath" — "[Photo placeholder: housing facade with balconies]".

Below the carousel, an "All projects" rolling-text button. Card hover: image scales very slightly inside its clipped frame and the title shifts to accent (image scale amount and duration: not recorded — use a subtle 1.03 scale over 600ms with the strong ease-out curve, and note it as an approximation in a code comment, or omit the scale; do not present it as measured).

## Value pillars — digitalisation, sustainability, certification

Eyebrow: "Value". Heading: "System guarantees that ensure control, traceability, and real on-site compliance". Three columns (stacking on mobile), each with a small index or icon placeholder, title, paragraph, and "Learn more" button:

- Digitalisation — "We connect design, engineering, and production in one continuous flow. Traceability and process control from origin to assembly."
- Sustainability — "Sustainability built into the method: fewer resources, less waste, and cleaner execution through industrialisation and reduced on-site rework. Controlled impact from design and manufacturing."
- Certification — "Certified solutions that reduce technical uncertainty and ease regulatory compliance. Documented guarantees that give confidence to developers, technical teams, and control bodies."

Column separators are hairlines. Reveal on scroll follows the same line-grow plus line-rise pattern.

## Replication — new factories

A two-column section with a tall photo placeholder ("[Photo placeholder: technician with a tablet and stylus in the factory]") and copy. Eyebrow: "Replication". Heading: "Replicate the model, keep the control". Paragraph: beyond integrating solutions into projects, the company has developed a scalable industrialised, digital model designed to be replicated in new factories anywhere, keeping the same standards, traceability, and process control. Button: "Request information".

## Industrial backing

A compact band, dark or paper, with eyebrow "Industrial backing" and a short paragraph: the company is part of a fictional parent group, "Grupo Marenna Industrial", which provides industrial capacity and operational continuity to execute the system in real projects. The group name appears as a large text link with rolling-text hover. No logos.

## Contact call to action

Eyebrow: "Contact". Large heading: "Build with an industrialised, digital system". Supporting paragraph inviting the visitor to describe their case so the team can advise on fit, scope, and options — how to integrate the system into their project and which level of industrialised component suits their design goals, technical-regulatory requirements, and deadlines. Primary accent button: "Contact" (mailto:hello@tessellworks.example). A wide photo placeholder of a multi-storey interior with staircases may sit behind or beside the copy with a dark overlay; heading text stays white on dark or ink on paper — pick one and keep contrast ratios at WCAG AA or better.

## Footer

Charcoal background, white and mid-grey text. Three link columns, each headed by a small block label in the style "BLCK. 01", "BLCK. 02", "BLCK. 03":

- BLCK. 01 — Method, Company, Projects, Contact, Tessell Panel, Tessell Robot, Tessell Frame, Tessell System.
- BLCK. 02 — Digitalisation, Sustainability, Certification, FAQs.
- BLCK. 03 — LinkedIn (plain text link to "#"), ES | EN.

Footer links are large (lead size) with rolling-text or colour hover (250ms). Bottom row: "©2026 TESSELL" at the left; "Terms and conditions", "Privacy", and "Whistleblowing channel" as small links; and a credit line "Website by Studio Norr & Vekta" as plain text. A giant wordmark may close the footer at display scale in outlined or low-opacity white; if included it is static (no marquee: not recorded).

## §8A Motion Table

Evidence hierarchy used: rendered animation events observed in a real browser capture first, then measured stylesheet values, then script literals, then visual impression. Rows marked "not recorded" were not observed and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero hairline rules | Line grows 0→100% width, holds, slides out to 101% while a second line fades in | 1200ms | ease-in-out (keyframed) | Rendered events + measured keyframes |
| Scroll into view | Section hairline rules | Same grow-and-slide line reveal, paired with a fade-in line | 1200ms | ease-in-out (keyframed) | Rendered events (22 desktop, 27 mobile occurrences) |
| Page load / scroll | Headline and title lines | Masked line rise (translateY from below mask) | not recorded | not recorded | Script-driven; no rendered duration captured |
| Page load | Rotating circular mark | Rotates 0→90deg once, then 90→450deg looping | 1200ms once, then 2400ms per turn | ease-in, then linear | Measured keyframes |
| Hover / focus | Buttons and large links | Rolling text: duplicate label and arrow slide vertically | 600ms | cubic-bezier(0.53, 0, 0, 1) | Rendered transform transitions |
| Hover / focus | Buttons, cards, links | Background and text colour inversion | 250ms | ease | Rendered colour transitions |
| Hover | Small links and icons | Colour / fill shift | 250ms | ease | Rendered transitions |
| Click | Menu trigger | Full-screen menu clip-path wipe plus link stagger | 600ms | cubic-bezier(0.53, 0, 0, 1) | Measured stylesheet + rendered transforms |
| Click | Menu trigger icon | Hamburger lines morph to close cross | 600ms | cubic-bezier(0.53, 0, 0, 1) | Measured stylesheet |
| Click / swipe | Project carousel | Slide translation | 400ms desktop/tablet, 250ms small screens | not recorded | Script literal (slider speed) |
| State change | Carousel arrows | Opacity fade when disabled at ends | 250ms | ease | Rendered opacity transitions |
| Click | Internal page links | Content fades out, swaps, fades in (page transition) | 400ms fade-out wait | not recorded | Script literal |
| Scroll | Whole page | Smooth scrolling with inertia (lerp about 0.13) | continuous | not recorded | Script literal |
| Scroll | Parallax media / pinned sequences | not recorded | not recorded | not recorded | Not observed in capture |
| Load | Loading indicator pulse | Opacity 0→1→0 loop | 800ms | step-end | Measured keyframes; do not build a loader screen |
| Open | Dialog (if any) | Fade in while rising from 30dvh below | not recorded | not recorded | Keyframes measured, duration not recorded; no dialog is specified on this page |
| Hover | Project card image | Slight scale inside frame | not recorded | not recorded | Not observed; approximation allowed per Projects section |

General transition vocabulary measured across the page: 250ms ease for colour, 300ms ease for some background/border/transform states, 600ms with cubic-bezier(0.53, 0, 0, 1) for menu and rolling-text transforms, 600ms with cubic-bezier(0.4, 0, 0.25, 1) for a small number of link transforms, and 1000ms with the strong curve for one large transform. Prefer the per-element rows above; use this vocabulary only where a row does not cover the element.

## Responsive

Measured breakpoints: small screens up to 680px (4-column grid, 1rem margins), tablet 681px–980px (8-column grid), desktop from 981px (12-column grid, 1.25rem margins), with an additional wide adjustment around 1180px and aspect-ratio refinements on very wide screens. Hover styles apply only on hover-capable pointers; touch devices get the same content with tap targets at least 44px.

Behaviour per range: hero headline uses the fluid clamp so it never overflows; the two entry cards, solution blocks, value pillars, and replication columns stack vertically on small screens with media above copy; the project carousel shows about 1.25 cards on small screens and about 2.5 from tablet up; the full-screen menu links remain large and scrollable if they exceed the viewport height; footer columns stack into one column with the block labels retained. Page height is long (roughly 11800px desktop and 13900px mobile at capture), so keep section padding proportional rather than compressing content.

Honest limits: only the desktop (1440×900) and mobile (390×844) viewports were captured and rendered; intermediate widths, landscape phones, and very wide screens are extrapolated from the measured breakpoints and grid variables, not directly observed. Exact per-section padding values, the header background-change scroll threshold, and parallax behaviour were not recorded.

## What does not exist

- No cookie banner, consent dialog, or privacy overlay of any kind.
- No pricing tables, plans, checkout, cart, or account/login area.
- No blog, news list, search box, or newsletter form.
- No testimonials, client logo wall, awards strip, or statistics counters.
- No contact form fields — contact is a single call-to-action button only.
- No live chat, chatbot, or social feed embeds; the social link is plain text.
- No map, office address block, phone number, or opening hours.
- No FAQ accordion on this page (FAQs is only a menu/footer link).
- No language switcher functionality beyond the static "ES | EN" text pair.
- No preloader screen, age gate, or intro splash that blocks content.

## Build

1. Scaffold the page with the grid variables (12/8/4 columns, margins and gutters per range), the seven-colour palette as custom properties, the compact grotesque type stack with the clamp() scale from §1, square corners, and 1px hairlines.
2. Build static sections in order: header, hero, vision with entry cards, system overview with drawing sheet, solutions 01–04, projects carousel, value pillars, replication, industrial backing, contact call to action, footer. Use labelled placeholder boxes with the specified aspect ratios (hero 16:9 full-bleed, solution media about 4:3, project cards about 3:2, replication portrait about 3:4).
3. Implement the rolling-text button/link component (duplicated label and arrow in clipped tracks, 600ms strong ease-out, colour inversion 250ms) and reuse it everywhere specified.
4. Implement the full-screen menu (clip-path wipe 600ms, staggered links, icon morph, Escape to close, focus trap and return).
5. Implement scroll reveals: hairline grow-and-slide plus fade-in line at 1200ms ease-in-out, triggered once per section via IntersectionObserver; headline line masks rise with them. Content must remain visible if JavaScript fails or reduced motion is preferred — set initial hidden states from JavaScript only, never in CSS alone.
6. Implement the project carousel with 2.5 / 1.25 slides-per-view, non-looping arrows that disable at the ends, clickable pagination dots, keyboard arrow support, and 400ms / 250ms slide speeds per range.
7. Add smooth scrolling with light inertia (lerp about 0.13) only when reduced motion is not preferred, and the rotating mark animation (1200ms entry rotation, then 2400ms linear loop).
8. Wire internal links as inert fragments and the contact button to the fictional .example address; add visible accent focus rings throughout.

## Verify

- Palette audit: search the built files for hex values — only the seven measured values from §1 may appear.
- Copy audit: no real company, product, project, place, or person names anywhere; all names match the fictional ones in this specification, and the only email is the .example address.
- Motion audit: every duration in the code appears in the §8A table or its general vocabulary paragraph; nothing marked "not recorded" has an invented timing presented as measured.
- Responsive audit: check 390×844, a tablet width near 820px, and 1440×900 — grid columns 4/8/12, carousel peek 1.25/2.5 cards, no horizontal overflow, hero headline inside the viewport.
- Interaction audit: menu opens/closes by mouse, touch, and keyboard (including Escape and focus return); carousel arrows disable at both ends; rolling-text hover also triggers on keyboard focus.
- Accessibility audit: heading order is sequential, placeholder media have text alternatives, contrast passes WCAG AA, and with prefers-reduced-motion enabled the page is fully readable with no smooth scrolling or reveal dependency.
- Absence audit: confirm none of the items in "What does not exist" slipped in, especially any cookie or consent UI.
