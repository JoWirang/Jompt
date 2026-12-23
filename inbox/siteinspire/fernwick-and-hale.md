---
title: Fernwick & Hale — Branding and Design
sourceUrl: https://www.morsestudio.com/
siteType: Portfolio
author: tole
tags: branding, portfolio, minimal, editorial, video-hero
---

# Fernwick & Hale — Branding and Design

## Role

You are a front-end developer building a single-page portfolio homepage for Fernwick & Hale, a fictional independent branding and design practice based in the invented harbour city of Port Ellery. The page is quiet, confident and almost entirely visual: a full-viewport moving cover, one large centred statement, then a strict two-column grid of six case studies and a single centred closing link. There is no marketing copy to speak of, no services list, no testimonials, no pricing and no footer block on this page. The work itself, shown large, is the argument. Build it as one self-contained page that a visitor can scroll from top to bottom in under a minute, where every element earns its place and nothing decorative is added beyond the imagery, the type and the measured motion described below.

## Goal

Recreate the structure, proportions, typography, colour restraint and motion behaviour specified here so the result reads as the same kind of page: fixed minimal header over a full-screen cover film, a second full-screen panel carrying one sentence at display size, a two-column project grid with portrait crops on small screens and landscape crops on large screens, and a lone "See all projects" link to close. All names, clients, places and copy in this specification are fictional and must be used as written. Media are labelled placeholder boxes, never real photographs or footage.

## Rules

- Use only the fictional brand, client names, project titles, straplines and copy given in this document. Do not substitute real companies, real people or real places.
- Media are labelled placeholder boxes with the exact labels given. Do not fetch stock photography, do not hotlink imagery, and do not invent a logo image; the wordmark is plain text.
- No consent banner, no cookie notice, no chat widget, no newsletter form, no pop-up and no preloader screen beyond the subtle placeholder pulse described in the motion table.
- Colours are limited to the measured values in §1. Do not introduce accent colours, gradients, shadows or rounded corners; image corners are square.
- Type is a single neutral grotesque sans-serif throughout, described by character in §1. Do not use a serif, a display face or a second family anywhere.
- Motion is limited to the measured rows in §8A. Do not add parallax, scroll-jacking, reveal-on-scroll fades for text, hover zooms on project images, or page-transition effects; none of those were observed.
- The header stays fixed and transparent over both full-screen panels and over the grid; its text colour adapts to the panel beneath it as described in §2.
- Keep the page to exactly the sections specified: header, cover panel, statement panel, project grid, closing link. Nothing after the closing link.

# Replica Specification

## §1 Palette and type

The palette is three measured values and nothing else. Page background and light text: #fff. Ink, used for body text, navigation links, project titles and the menu bars: #3a3737, a warm near-black rather than a pure black. Pale warm tint, used for the full-screen mobile menu background and as the resting tone behind loading media placeholders: #f5f5f3. That is the complete palette; the colour in the page comes from the project imagery itself, which in this build is represented by labelled placeholder boxes in the pale tint with ink labels, so the layout can be judged without photography.

Typography is one neutral grotesque sans-serif with even stroke weight, a tall x-height, plain apertures and no distinctive letterforms — the kind of unbranded Helvetica-like grotesque that disappears behind the work. Weights are light for body text and regular for headings, navigation and the wordmark; nothing is bold. Letter-spacing is normal throughout, text is never uppercase except where a label is explicitly written that way, and line-height is generous.

Measured type scale, by role rather than by tag: the statement panel sentence is fluid, clamp(2rem, 1rem + 4vw, 5rem), line-height 1.18, regular weight, centred. The wordmark and desktop navigation sit at 18px / 28px on small screens, 20px / 30px from the 905px breakpoint, and 22px / 32px from 1200px. Project titles and straplines share one size: 14px / 19px on small screens, 20px / 30px from 905px, 22px / 32px from 1200px, with the client name in regular weight and the strapline in light weight directly beneath it. The closing "See all projects" link is larger: 22px / 32px small, 24px / 34px from 905px, 30px / 40px from 1200px, centred. Mobile menu links are 34px / 34px regular. Body text, where any appears, is 18px / 28px rising to 20px / 30px and then 22px / 32px at the same two breakpoints, light weight, ink on white.

Layout constants: side padding is 20px at every width. The header is fixed, full width, 64px tall on small screens and 110px tall from 905px up. Project media placeholders use a 3:2 landscape ratio (padding-top 66.667%) on screens 905px and wider, and a 3:4 portrait ratio (padding-top 133.333%) below that, with a dedicated portrait crop rather than a centre-crop of the landscape one. The grid is two columns at every width, including phones — it never collapses to one column. Row gaps are 40px on small screens and 90px from 768px up; the grid section has generous vertical padding, roughly 120px top and bottom on desktop. Corners are square everywhere; there is no border-radius on media, buttons or panels.

## §2 Fixed header

The header is fixed to the top of the viewport, full width, transparent, above everything else, with 20px side padding. On the left, vertically centred in the header bar, sits the wordmark "Fernwick & Hale" as a plain text link at navigation size, regular weight. On the right on screens 905px and wider sit two text links, "Projects" and "About", inline, separated by 30px, vertically centred, regular weight, no underline, no button styling. Below 905px those links are replaced by a menu button at the right edge: a 34px square touch target containing two horizontal ink bars, each 34px wide and 2px tall, stacked with a small gap around the vertical centre. There is no background bar, no border and no shadow behind the header at any scroll position.

Header text colour adapts to the panel beneath it. Over the dark cover film the wordmark and links are white (#fff). Over the white statement panel and the white grid they are ink (#3a3737). The change is a colour transition only, measured at 250ms with the easing in §8A; the header itself also translates vertically as panels change, measured at 500ms. Implement the colour swap by observing which panel is under the header (for example with an intersection observer keyed to the top of the viewport) and toggling a class; do not add a background fill to make the text legible, because the observed design relies on the colour swap alone.

## §3 Cover panel

The first panel is exactly one viewport tall (100vh) and full width, overflow hidden, filled edge to edge by a muted, looping, autoplaying cover film with a poster frame, object-fit cover, no controls, no overlay text, no headline, no scroll prompt and no button. In this build the film is a single labelled placeholder box filling the panel, labelled "PLACEHOLDER — cover film, full viewport, muted loop". While the cover media loads, its container carries the pale tint background and a gentle opacity pulse (see §8A); once loaded, the pulse stops and the media is fully opaque. On small screens a portrait crop of the cover is used; on large screens a landscape crop. The header sits over this panel in white. Nothing else is in the panel: the restraint is the point, and the visitor's only cue to continue is scrolling.

## §4 Statement panel

The second panel is also exactly one viewport tall, white background, with a single sentence centred both horizontally and vertically: "A creative practice translating big ideas into purposeful and beautiful brands". The sentence is set at the fluid display size from §1, regular weight, ink colour, centre-aligned, in a column that spans most of the width on small screens and narrows to roughly two-thirds, then half, of the width on large screens so the line breaks stay short and even. There is no eyebrow label, no supporting paragraph, no link and no image in this panel. The header over this panel is ink. The panel is a pause between the film and the work; keep the whitespace exactly as specified and resist adding anything to it.

## §5 Project grid

Below the statement panel, on white, is a two-column grid of six case studies in three rows, inside 20px side padding, with the row gaps and section padding from §1. Each cell contains, top to bottom: a media placeholder link, the client name, and a one-line strapline. The media placeholder is a labelled box at the ratios in §1 — landscape 3:2 at 905px and wider, portrait 3:4 below that — square-cornered, pale tint while loading with the pulse from §8A, then fading its picture layer in over 250ms once loaded. The whole placeholder is one link to that project's page; the client name and strapline below are also links to the same destination. On small screens the client name line is hidden and only the strapline shows under each image; from 992px up both lines show. Text under each image is left-aligned, ink, at the project-title size from §1, client name regular weight, strapline light weight, with about 10px between the image and the text block. No category tags, dates, locations or "view case study" labels appear on the cards.

The six fictional projects, in order, with placeholder labels:

1. Client: "Halloran Museum, Building Wonder". Strapline: "Kinetic expressions of wonder". Placeholder label: "PLACEHOLDER — exhibition graphics, large typographic wall".
2. Client: "Kestrel Enamelware". Strapline: "Redefining an icon of coastal homeware". Placeholder label: "PLACEHOLDER — enamelware range, grouped product shot".
3. Client: "Aldergrove, Harbourside Properties". Strapline: "Integrating signage with its environment". Placeholder label: "PLACEHOLDER — wayfinding sign in landscaped setting".
4. Client: "cellform". Strapline: "Bringing the fusion of coding and biology to life". Placeholder label: "PLACEHOLDER — abstract cell animation still".
5. Client: "Vin de Rive". Strapline: "Bottling the spirit of 1950s Port Ellery". Placeholder label: "PLACEHOLDER — wine bottle label detail".
6. Client: "Marlow & Sons". Strapline: "Reuniting a brand with its provenance". Placeholder label: "PLACEHOLDER — heritage wordmark on packaging".

Alternate text for each placeholder, if an image element is used, should be a plain description in the same spirit, for example "Halloran Museum exhibition graphics" — never a real organisation's name.

## §6 Closing link

After the third row of the grid, centred on white with generous space above and below, is a single text link: "See all projects", set at the closing-link size from §1, regular weight, ink, no underline, no arrow glyph, no button outline. It is the last element on the page. There is no footer, no contact block, no social links, no copyright line and no back-to-top control on this homepage. A contact address exists only as a plain mailto if a build needs one for completeness — hello@fernwickhale.example — and it is not displayed on the page.

## §7 Mobile menu

Below 905px, tapping the two-bar menu button opens a full-viewport overlay in the pale tint (#f5f5f3), fixed, covering the whole screen, with 20px padding. Inside, the two navigation links "Projects" and "About" are stacked vertically as large 34px / 34px regular-weight ink links, each on its own line with 14px below it, starting near the top of the overlay. The wordmark stays visible at the top left and the menu button stays at the top right, its two bars animating into an X: the top bar moves to the centre and rotates 45 degrees, the bottom bar moves to the centre and rotates −45 degrees, each over 150ms ease-out. The menu links fade and rise into place one after another: each starts transparent and 10px low, then animates to full opacity at its natural position over 1000ms, the first after a 300ms delay and the second after a 600ms delay. Tapping the X closes the overlay and reverses the bar animation. No other content — no contact details, no social links, no search — appears in the overlay.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Only measured motion is listed; anything not observed is stated as not recorded rather than estimated. The signature easing for interface transitions is cubic-bezier(0.3, 0.86, 0.36, 0.95).

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Media loading | Cover container and each project media placeholder | Opacity pulse on the pale placeholder while media loads, repeating until loaded, then stops | 1500ms per cycle, infinite | ease per keyframe |
| Media loaded | Project picture layer | Fades from transparent to fully opaque | 250ms | cubic-bezier(0.3, 0.86, 0.36, 0.95) |
| Scroll between panels | Fixed header | Vertical transform as the panel under the header changes | 500ms | cubic-bezier(0.3, 0.86, 0.36, 0.95) |
| Scroll between panels | Wordmark and navigation links | Colour change between white over the cover and ink over light panels | 250ms | cubic-bezier(0.3, 0.86, 0.36, 0.95) |
| Hover / focus | Text links generally | Colour and underline transition | 150ms | ease-in-out |
| Tap menu button (below 905px) | Menu button top bar | Moves to centre and rotates to 45 degrees, forming half of an X | 150ms | ease-out |
| Tap menu button (below 905px) | Menu button bottom bar | Moves to centre and rotates to −45 degrees, forming the other half of an X | 150ms | ease-out |
| Menu opens (below 905px) | First menu link | Fades in while rising 10px to its natural position, after a 300ms delay | 1000ms | ease-out |
| Menu opens (below 905px) | Second menu link | Fades in while rising 10px to its natural position, after a 600ms delay | 1000ms | ease-out |

Not recorded: any hover effect on project images (no scale, overlay or caption change was observed), any reveal-on-scroll animation for grid text, any parallax on the cover film, and any page-transition effect. Smooth scrolling behaviour beyond the native scroll was not verified; do not add scroll-jacking. If a build adds a reduced-motion media query, it should disable the placeholder pulse and the menu-link rise while keeping all content visible.

## Responsive

Two viewports were captured and verified: desktop 1440×900 and mobile 390×844. At desktop width the header is 110px tall with inline navigation links at the right, the cover and statement panels are each one viewport tall, project media are landscape 3:2, both the client name and strapline show under each image, and the grid row gap is 90px. At mobile width the header is 64px tall with the two-bar menu button, the full-screen tinted menu overlay replaces inline navigation, project media switch to portrait 3:4 crops, only the strapline shows under each image, and the grid remains two columns — the cards simply become narrower and taller. The statement sentence scales fluidly with viewport width between its 2rem floor and 5rem ceiling. Breakpoints that matter: 768px for the larger grid row gap, 905px for header height, inline navigation, landscape media and the larger type steps, 992px for showing client names, and 1200px for the largest type step. Widths between the two captured viewports, and very large displays beyond 1440px, were not separately verified; the fluid statement size and percentage grid should carry them, but that is an expectation, not a measurement. Landscape phones and tablet-specific layouts were not verified.

## What does not exist

No footer. No contact section, address, phone number or displayed email address. No services or capabilities list. No about text, team photographs or client logo wall. No testimonials, awards, statistics or press mentions. No pricing, packages or enquiry form. No blog, news or journal section. No search, filter or category navigation on the grid. No pagination — six projects and one closing link. No social media icons or links. No newsletter signup. No consent or cookie banner. No chat widget. No preloader screen, percentage counter or intro gate; the cover film is simply there. No dark mode. No breadcrumbs. No back-to-top button. If an element is not named in §§2–7, it does not belong on this page.

## Build

Build one static page with semantic landmarks: a header containing the wordmark link, the menu button and a nav with two links; a main containing the cover panel section, the statement panel section, the project grid section and the closing link. Use CSS custom properties for the three palette values and the signature easing so the restraint is enforceable in one place. The cover placeholder and each project placeholder are boxes with an aspect-ratio or padding-top ratio, a pale tint background, a centred ink label in small type, and the loading pulse animation that is removed once a loaded class is applied; project picture layers start transparent and transition opacity over 250ms when the loaded class lands. The header colour swap is a class toggle driven by which panel intersects the top strip of the viewport, with the 250ms colour transition on the wordmark and links and the 500ms transform transition on the header. The mobile menu is a fixed overlay toggled by the menu button, with aria-expanded on the button, the bar-to-X keyframe animations at 150ms, and the staggered link rise at 1000ms with 300ms and 600ms delays; the overlay must be hidden from assistive technology when closed and the button must remain reachable above it. Keep all JavaScript to those three behaviours — header state, loaded classes, menu toggle — with no framework requirement. Images, if real assets are ever supplied, should use responsive sources so the portrait crop serves below 905px and the landscape crop at and above it, matching the placeholder ratios.

## Verify

Check the finished page against this list. Header fixed and transparent at every scroll position, wordmark left, two links right on desktop, two-bar button right on mobile, header text white over the cover and ink over light panels with the colour change taking about a quarter of a second. Cover panel exactly one viewport tall with a single labelled placeholder and no text or controls. Statement panel exactly one viewport tall, one centred sentence at fluid display size, nothing else. Grid two columns at both 1440px and 390px widths, six projects in the specified order with the specified fictional names and straplines, landscape placeholders on desktop and portrait on mobile, client names hidden on mobile and shown on desktop, square corners everywhere. Closing link centred, alone, last on the page, with no footer after it. Mobile menu overlay tinted, full-screen, two large stacked links rising in with the measured stagger, bars forming an X in 150ms. Palette contains only the three measured values; type is one neutral grotesque at the specified sizes; no consent banner, chat widget, form or extra section anywhere. Motion matches §8A row for row, and nothing moves that §8A does not list.
