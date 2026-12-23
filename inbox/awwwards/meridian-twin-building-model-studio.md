---
title: Meridian Twin — Building Model Studio
sourceUrl: https://baarro.com
siteType: Real Estate & Architecture
author: tole
tags: architecture, building-model, coordination, minimal, blue
---

# Meridian Twin — Building Model Studio

## Role

You are a front-end developer building a single-page marketing home for a fictional architecture and building-information modelling studio. Everything named in this specification is invented: the studio, its founder, its projects, its clients, its places, and its numbers. Build the page from the structure, proportions, palette, type character, and motion timings described below. Do not fetch, copy, or hotlink any real asset, logo, photograph, font file, or text from anywhere.

## Goal

Produce one long, quiet, editorial scrolling page on a white ground that does its persuading with type and whitespace rather than decoration. In order it: opens with a short manifesto beside a collapsible introduction and a giant wordmark filling the first screen; argues that a building should be built digitally before it is built for real; argues that complex projects stay under control through one shared dataset; lists five services as a one-open-at-a-time accordion, each with a small project slider; explains why this studio rather than another; shows a large abstract line-art coordination diagram whose nodes light up in sequence; sets out a three-step working process with oversized blue numerals; introduces the founder with a circular portrait; and closes with a dark ink footer holding a contact form and a second giant wordmark. The mood is a drawing office: ink on white, one electric blue used sparingly, hairline rules, square corners everywhere except circles, and a single humanist sans doing every job from caption to wordmark.

## Rules

- Fictional content only. Use the invented names and copy given here, or invent equivalents in the same spirit. Never use a real company, person, project, client, place, award, or figure.
- Media is represented by clearly labelled placeholder boxes (for example a box labelled "Placeholder: model detail photograph, 781 by 439"). No external images, no stock photos, no generated imagery, no video files.
- Links and email addresses use the .example suffix only, for example hello@meridiantwin.example and https://meridiantwin.example/services.
- Do not build any cookie banner, consent dialog, age gate, or tracking notice. None of that belongs in the replica. The only consent-like element is the privacy checkbox inside the footer contact form, which is part of that form.
- Keep the measured colour values exactly as listed in the palette section and introduce no additional hex colours anywhere. Tints must be made with opacity over those colours.
- Motion timings must match the motion table. Where the table says "not recorded", either leave the element static or use a plain, unadorned state change; do not invent a duration and present it as measured.
- Respect reduced-motion preferences: the wordmark entrance, the header swap, and the coordination diagram animation all stop, and content is shown in its final state.
- The page must work with a keyboard: visible focus states on every link, button, and input, in the same order as the visual layout. The accordion, sliders, mobile menu, and lightbox must be operable and dismissible by keyboard, with the lightbox closing on Escape and arrow keys moving between its images.

# Replica Specification

## §1 Palette and type

Measured palette, seven values total, used for everything:

- Ink: #202020 — body text, the footer and mobile-menu backgrounds, the burger disc, the wordmark letters, the resting colour of the coordination diagram.
- White: #FFFFFF — the page ground, the header ground, the lightbox ground, text on ink at hover.
- Fog: #F1F2F2 — text on ink, the slider overlay title, footer form text.
- Grey: #6B6B6B — footer form borders, placeholders, the privacy label, inactive language link, mobile-menu hairlines.
- Line: #BABABA — accordion hairline dividers and the lightbox counter.
- Light: #D9D9D9 — disabled slider arrows.
- Electric blue: #0400E0 — the single accent: hover and open states, bullet markers, step numerals, the active coordination node, the lightbox title and close mark, and the slider hover overlay at 85 percent opacity over the image.

Colour behaviour: the page is almost entirely ink on white. Blue is a state and punctuation colour, never a large static fill, except for the translucent overlay that floods a project image on hover. The only dark chapters are the mobile menu and the footer, both ink with fog text. There are no gradients, no shadows worth naming, and no coloured section backgrounds; chapters are separated by very large white space and occasional hairlines.

Type character, one voice only, described rather than named: a humanist sans with open apertures and a slightly warm, rounded feel, used at weights from regular through bold, with tight negative tracking that deepens as size grows (about minus one percent for leads, minus two percent for display, minus four percent for the giant step numerals). Sizes are fluid, scaling with viewport width from a 390px mobile reference and a 1440px desktop reference, with small text floored so it never drops below about 12px. The working scale: 14px for counters and footer small print, 15px to 16px for body text with roughly 23px to 24px leading, 22px rising to 30px for lead paragraphs and accordion titles, 40px rising to 66px for uppercase display headlines at about 1.06 to 1.1 leading, 110px for the blue step numerals, and a wordmark that spans nearly the full content width. Uppercase is reserved for display headlines, the mobile menu links, and slider overlay titles; everything else is sentence case.

Layout system: a single fluid unit drives nearly every measurement, so margins, gaps, and type all grow proportionally with the viewport. Side margins are about 15px on mobile and 40px at the desktop reference. Corners are square — radius zero — on images, inputs, buttons, and panels; the only round shapes are the burger disc, the founder portrait, the headline dot markers, and the checkbox is square too. Borders are 1px hairlines. One breakpoint at 992px switches the whole composition from the stacked mobile layout to the wide desktop layout; there is no intermediate tablet arrangement to invent.

## §2 Sticky header

A sticky white header, about 64px tall on mobile and 88px at the desktop reference. At rest its left side shows a two-line bold tagline in ink, "BETTER." over "BY DESIGN.", at about 15px to 17px. Once the page has scrolled more than about 40px the tagline is replaced by a compact wordmark placeholder labelled "Placeholder: studio wordmark, ink on white", the header shrinks to about 65px on desktop, and the navigation lifts and sets slightly smaller; scrolling back to the top restores the tagline. The swap fades in over 350ms, and on desktop the height, position, and type-size changes all transition over 350ms with ease.

On desktop the centre-right holds three text links — "Services", "About", "Contact" — at 16px, widely spaced, turning electric blue on hover, and a language link "EN" sits at the far right. On mobile those links disappear and a circular ink burger button about 34px across appears at the right, its two fog hairlines forming the menu glyph. Activating it opens the mobile menu described in §10.

## §3 First screen: manifesto and giant wordmark

The first screen fills the viewport height below the header as a column: introduction at the top, giant wordmark pushed to the bottom. The introduction pairs a bold lead paragraph, about 22px on mobile and capped near 370px wide on desktop, reading "Technology moves faster every day. Meridian Twin keeps architecture human." with a body column beside it on desktop (below it on mobile) of two short paragraphs about tools supporting rather than replacing architects, ending with a "Read more" text button. Activating it reveals two further paragraphs in place and relabels itself "Read less"; the reveal itself is a plain state change with no measured duration. On desktop the lead is set smaller, about 15px, so the introduction reads as a quiet caption block rather than a hero headline.

Below, the wordmark placeholder labelled "Placeholder: giant studio wordmark, ink letters on white" spans nearly the full content width — about 361px of a 390px phone, about 1363px at the desktop reference — and is capped in height so the whole first screen, introduction included, always fits without scrolling. On first view its letters settle in one after another: each letter starts transparent and 7px low, then rises and fades in over 550ms with a strong ease-out curve, staggered by 70ms per letter. It plays once per page load, and under reduced motion the letters simply appear.

## §4 Built digitally first

A chapter with very large top spacing, about 100px on mobile and 190px at the desktop reference. Its headline pairs a solid ink dot marker, about 34px across, with uppercase display type: "First built digitally, then for real." A lead paragraph follows, then two text columns on desktop (stacked on mobile): one explaining the model as a machine-readable prototype whose structure, energy, acoustics, materials, and services can be tested before ground is broken, and one explaining that after completion the model remains useful as a digital twin supporting maintenance and facility management. A second "Read more" collapsible sits under the columns. A small wide photograph placeholder labelled "Placeholder: building model detail, 317 by 172" sits in the right column on desktop and full width below the text on mobile, square-cornered, cropped to fill.

## §5 Complex projects under control

Another widely spaced chapter whose headline is deliberately split across the width on desktop: the first line, "Complex projects under control:", is pushed far right, and the second line, "that is why Meridian Twin is better.", starts at the left margin, both in uppercase display type with the dot marker. On mobile the lines simply stack. Below, a narrow text column of two paragraphs about one shared, always-current dataset as the single source of truth, and about the studio stepping in for a full workflow, a single project, extra modelling capacity, or tidying models and documents. No image in this chapter; the offset headline and the whitespace carry it.

## §6 Services accordion with project sliders

A chapter headed simply "Services" in uppercase display type, followed by five accordion rows separated by 1px line-colour hairlines. Each row's toggle is a full-width button at least 70px tall on mobile and 94px on desktop, its title in bold lead size (22px rising to 30px) at the left and a plus icon about 28px to 34px at the right. Hovering a title, or opening its row, turns the title electric blue; the plus becomes a minus while open. Only one row is open at a time: opening a row closes whichever was open. The open and close themselves are plain state changes with no measured duration.

The five fictional services, each with a short intro paragraph, a bold blue-bulleted list headed "What we do:", a closing line, and a project slider:

1. "Model coordination" — merging architecture, structure, and services models, clash detection, issue tracking, cross-discipline exchange, execution-plan support, coordination reports. Slider: one project, "Placeholder: civic hall model detail, 781 by 439".
2. "Modelling and documentation" — intelligent models and technical documentation from floor plans to construction documents, aligned to project standards and information requirements, detail levels 100 to 500. Slider: one project, "Placeholder: housing block model detail, 781 by 439".
3. "Scan to model / existing buildings" — laser scans, point clouds, and legacy drawings turned into models ready for renovation, extension, and facility management, detail levels 200 to 500. Slider: two projects, a brewery conversion and a water tower, each a 781 by 439 placeholder.
4. "Architectural visualisation" — real-time walkthroughs from the model plus photorealistic images for competitions, marketing, and investors. Slider: the same two fictional projects in reverse order.
5. "Architecture planning" — concept through construction documentation for housing, commercial, office, and industrial buildings, design and model-based planning from the start. Slider: two projects, a chapel and a winery, each a 781 by 439 placeholder.

Each slider shows one square-cornered image at a 781 by 439 ratio. Hovering or focusing it floods it with the electric blue overlay at 85 percent opacity while the image greys out, both over 300ms, and the project name appears centred in bold uppercase fog. Below the image, a counter in 14px reads current over total (for example "1 / 2"), and two arrow buttons sit at the right: blue when usable, light grey and disabled at the ends. Arrows move one project at a time without wrapping; a horizontal touch swipe of about 40px or more does the same, and the slide swap itself is a plain cut with no measured duration. Activating the image opens the lightbox in §10.

## §7 Why this studio, and the coordination diagram

A chapter whose dot-marked headline asks "So why Meridian Twin?" with a bold lead answering "Simple: your project happens once, so it deserves one-off work." Beside it on desktop, a square photograph placeholder labelled "Placeholder: studio working detail, 317 by 317". Two text columns follow: one about every practice working differently, so the workflow is tailored rather than off-the-shelf; and a sub-headed column, "Less mess. More clarity.", about better coordination meaning fewer surprises and the model staying useful across the building's whole life as a digital twin.

Then the page's one piece of theatre: a full-width abstract line-art diagram, a placeholder labelled "Placeholder: coordination line diagram, ink nodes and bars on white", about 1360px wide at the desktop reference, with a separate narrower drawing on mobile. It is built from bars and nodes on three depth layers. While it is on screen, one element at a time turns electric blue for 1500ms, then rests for 500ms before the next, working through a fixed sequence; the fill change itself eases over 450ms with a strong ease-out curve. The three layers drift gently against each other in a slow parallax, following the pointer when it moves over the diagram and wandering on their own when it does not. Under reduced motion the diagram is static ink. The exact drift path is not recorded; keep it subtle, a few pixels per layer, and do not present any drift timing as measured.

## §8 Process in three steps

A chapter headed "How we work" as a small eyebrow over the uppercase display headline "Tell us where it hurts", with a lead paragraph repeating the fewer-surprises, digital-twin argument in shorter form. Three steps follow, stacked on mobile and in columns on desktop, each with an oversized electric blue numeral — "01", "02", "03" — at about 110px, a bold title, and a short paragraph: "What do you need?" (no complicated brief; describe the project or the missing hands), "We find the route" (requirements, standards, team, and existing workflow reviewed, then an approach proposed), and "We get started" (clear communication, coordinated models, reliable documentation, no unnecessary drama).

## §9 Founder

A chapter introducing the founder. A circular portrait placeholder labelled "Placeholder: founder portrait, square crop shown as a circle" sits at the left, about 360px across on mobile and 410px at the desktop reference. The headline reads "The person behind Meridian Twin", followed by a biography of the fictional founder, a registered architect and modelling specialist with more than fifteen years across housing, commercial, cultural, and industrial projects, a short statement that technology should simplify architecture rather than complicate it, and a bulleted list of ways they help teams. A contact block gives the fictional name, title, a phone number in international format, hello@meridiantwin.example, and a fictional street address. A second column carries a closing essay headed "Experience matters. Listening is necessary." about joining the team for the project's duration rather than dropping in and vanishing, ending with a third "Read more" collapsible.

## §10 Mobile menu and lightbox

The mobile menu is a full-screen ink overlay that slides in from the right over 350ms with ease, and back out the same way. Inside: a close button at the top right (a plus mark rotated 45 degrees, in fog), the three links "Services", "About", "Contact" stacked large in bold uppercase fog at about 40px, separated by grey hairlines, and a language row "DE / ENG" with the inactive language in grey. Choosing a link closes the menu. Body scrolling is locked while it is open.

The lightbox is a full-screen white overlay that fades in and out over 300ms with ease, visibility toggling with the fade. It shows the project category in 16px, the project title in bold electric blue lead size, a short facts list (project title, type, client, place, period — all fictional), and a gallery with the same counter and arrow controls as the sliders, plus swipe support and Escape and arrow-key handling. Its close button is the rotated plus in electric blue at the top right. On desktop the content is vertically centred and the gallery controls sit just below the image. Opening it locks body scrolling and moves focus to the close button; closing returns focus to the image that opened it.

## §11 Dark footer with contact form

The footer is ink with fog text. Its heading, bold at about 20px rising to 26px, asks "A new project? A modelling problem? Or simply too much to do?", with a short lead inviting the visitor to describe the work, and an underlined bold social link to https://social.example/meridiantwin. The contact form occupies the wide right column on desktop and stacks below on mobile: square-cornered transparent fields with 1px grey borders, about 35px tall, 14px fog text, grey placeholders, and a fog border on focus — name, email, phone, and a message area about 70px tall. Below them a square 16px checkbox with a grey border that fills electric blue with an ink inset when checked, labelled with a short privacy acknowledgement in 12px grey, and a bold underlined submit button in fog that turns white on hover. The form action points at https://meridiantwin.example/contact and nothing is really sent.

The footer's base is a giant wordmark placeholder labelled "Placeholder: footer wordmark, fog on ink" spanning the full content width, with a row beneath it: a fictional copyright line, "Privacy" and "Imprint" links to .example addresses, and a small credit line. On mobile the legal links sit above the wordmark in two columns instead.

## §8A Motion Table

Timings below are reconciled from rendered observation first, then measured styles, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- |
| Header tagline and wordmark swap on scroll | Incoming element fades in | 350ms | 0ms | ease |
| Header shrink on scroll, desktop | Height, link positions, wordmark width, and type sizes change | 350ms | 0ms | ease |
| Giant wordmark letters, first view | Each letter fades in and rises 7px into place | 550ms | 70ms per letter, staggered | cubic-bezier(0.16, 1, 0.3, 1) |
| Mobile menu, open and close | Panel translates in from and out to the right | 350ms | 0ms | ease |
| Project image, hover or focus | Blue overlay fades in; image greys out | 300ms | 0ms | ease |
| Coordination diagram, sequence | One bar or node turns blue, then rests before the next | 1500ms on, 500ms gap | 0ms | fill change 450ms cubic-bezier(0.16, 1, 0.3, 1) |
| Coordination diagram, parallax drift | Three depth layers drift against each other, pointer-led or wandering | not recorded | not recorded | not recorded |
| Lightbox, open and close | Overlay fades, visibility toggles with it | 300ms | 0ms | ease |
| Accordion row, open and close | Panel shows or hides; title turns blue; plus becomes minus | not recorded | not recorded | not recorded |
| Slider and lightbox gallery, step | Image and counter swap, arrows enable or disable | not recorded | not recorded | not recorded |
| Read more collapsibles | Extra paragraphs reveal; label swaps | not recorded | not recorded | not recorded |
| Text links and titles, hover | Colour turns electric blue | not recorded | not recorded | not recorded |
| Section reveal on scroll | Chapters arrive as the page scrolls | not recorded | not recorded | not recorded |

## Responsive

One breakpoint at 992px governs everything. Below it: the header shows the tagline or compact wordmark plus the burger disc, navigation and language links are hidden, the introduction stacks lead over body, the giant wordmark spans the phone width, chapters stack in a single column with about 100px of space between them, the offset headline lines stack at the left margin, the coordination diagram uses its narrower mobile drawing, process steps stack, the founder portrait sits above the text, and the footer form stacks under its heading with legal links above the wordmark. At and above it: navigation and language links appear and the burger disappears, the introduction becomes two columns, text chapters use offset multi-column arrangements with headlines indented or split across the width, the diagram uses its wide drawing, steps sit in columns, and the footer splits into heading and form columns with the legal row under the wordmark. Type and spacing scale fluidly with viewport width on both sides of the breakpoint, with small text floored near 12px. Behaviour between the two reference widths was not separately verified beyond this single switch; do not invent intermediate layouts.

## What does not exist

There is no cookie banner, consent dialog, or age gate. There is no hero photograph, video, or call-to-action button in the first screen — the wordmark is the hero. There are no cards, drop shadows, gradients, rounded panels, pricing tables, testimonials, client logo walls, statistics counters, newsletter signup, search, breadcrumbs, or back-to-top button. There is no second typeface and no icon set beyond the plus, minus, arrow, dot, and burger marks. Project pages do not exist; projects open only in the lightbox. The language link does not need a working translation.

## Build

Build a single static page with semantic landmarks: sticky header, main with the chapters in the order given, and the ink footer. Implement the fluid unit as a CSS custom property derived from viewport width, switching its reference at 992px, and derive margins, type, and spacing from it. Use one humanist sans throughout, described in §1; do not load any proprietary font file. All media are labelled placeholder boxes at the stated ratios. Wire the interactions exactly as specified: header swap past about 40px of scroll, wordmark letter stagger on first view, one-open accordion, sliders and lightbox with counters, disabled end arrows, swipe, and keyboard support, the coordination sequence with layered parallax, read-more collapsibles, and the mobile menu. Honour reduced-motion preferences throughout, keep focus visible, and make sure every control is reachable and labelled for assistive technology.

## Verify

Check the page at a phone width near 390px and a desktop width near 1440px, and either side of 992px. Confirm: the first screen fits without scrolling and the wordmark letters settle once; the header swaps tagline for wordmark after a short scroll and back at the top; only one accordion row opens at a time and its title turns blue; each slider counter, arrows, swipe, and blue hover overlay behave, with end arrows disabled; the lightbox opens from an image, steps with arrows, swipe, and keyboard, and closes with Escape returning focus; the coordination diagram lights one element at a time in sequence and drifts in layers, and is static under reduced motion; the mobile menu slides in, locks scrolling, and closes on link choice; the footer form fields, square checkbox, and submit match §11; no hex colour appears beyond the seven in §1; and no real name, project, place, or address appears anywhere.
