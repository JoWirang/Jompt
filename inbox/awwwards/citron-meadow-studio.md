---
title: Citron Meadow Studio
sourceUrl: https://yellapark.de/
siteType: Studio
author: tole
tags: visual-communication, oversized-typography, showreel, services-list, team-carousel
---

# Citron Meadow Studio

## Role

You are a front-end developer building a one-page site for Citron Meadow Studio, a fictional studio for visual communication. The page is a single scrolling column: a slim header with the studio name and a pill contact button, oversized pale background letterforms behind a dark showreel panel, a large studio introduction with scrolling value words, a profile section, a six-item services list with image tiles, a team portrait carousel, huge scrolling skills words, a selected-clients grid, a dance marquee with disco-ball graphics, an imprint-style legal block, and a contact footer. An overlay contact panel with a greeting label, contact details, and social links sits in the structure. Add nothing beyond this specification — no blog, no case-study pages, no pricing, and no contact form.

## Goal

One self-contained page that feels like a bright, playful studio calling card: white ground, black text, pale yellow-green lettering at poster scale, and one near-black showreel panel supplying the contrast. Copy is short and warm, in English throughout. Every portrait, service tile, client mark, disco graphic, and the showreel itself is a labelled placeholder panel described in words, because no real photography, video, or logos are embedded. Motion is recorded honestly in the motion table: rendered timings are used exactly, and where nothing was measured the element rests in its final readable state or changes plainly with no invented timing. Load nothing external and play no audio or video.

## Rules

- Use only the fictional studio name, people, clients, places, and copy written in this prompt. No real brand, client, person, or place name appears anywhere in the build.
- Keep the palette to the five measured hex values in the palette section; every other colour is named in words only. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element static or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the floating arrow and show every section settled at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@citron-meadow.example and the phone number is the fictional +1 (555) 010-2480.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait of the creative director against a pale yellow-green wall".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Pale yellow-green #f1ff9b: the oversized background letterforms and the scrolling value, skills, and dance word rows — the signature colour of the page.
- White #fff: the page ground and the text on the dark showreel panel.
- Black #000: body text, headings, and the near-black showreel panel.
- Light grey #e5e7eb: hairline dividers between service rows, client entries, and footer columns.
- Mid grey #9ca3af: quiet secondary text such as client start years and small labels.

Everything else is colour in words only: translucent black shadows under the showreel panel and tiles, and the placeholder panels in flat named tones — pale lemon, soft sage, warm sand, dusty rose, powder blue, and light lilac — standing in for portraits, service imagery, and disco graphics. Do not convert any of those named tones into hex values.

Typography by character only, never by name. An elegant display face with a light, editorial feel carries the very large studio name, section headings, and the oversized background letters. A clean humanist sans-serif carries body text, interface labels, and buttons. Small labels are spaced uppercase. Inline text runs from about 16–18 px body text and 20 px labels through display headings at roughly 36, 48, 60, 72, and 96 px steps on wide screens, scaling down on narrow ones. Corners are fully round on pill buttons, generously rounded (about 12 px) on the showreel panel and image tiles, and lightly rounded (about 6–8 px) on small elements.

## Header

A slim header row sits at the top of the white ground: the studio wordmark "Citron Meadow" at the left in the display face, and one pill contact button at the right labelled "LET'S TALK!". The button is white with black text and a thin black border at rest and inverts to black with white text on hover, at the timing in the motion table. Nothing else stands in the header — no navigation menu, no social icons, no search. Activating the button opens the overlay contact panel described below; the panel's opening timing is not recorded, so it appears plainly.

## Hero and showreel panel

Oversized pale yellow-green background letterforms — fragments of the studio name at poster scale — layer behind the content, offset and cropped by the viewport edges. In front of them, offset to one side, sits a dark rounded showreel panel carrying the label "Selected Works" and the year 2026 in white. The panel is a still labelled placeholder, for example "Placeholder: muted looping showreel of recent identity, editorial, and campaign work"; no video plays and no play control is built. The background letters were observed drifting against the scroll; that timing is not recorded, so the letters rest static behind the content.

## Studio introduction and value words

Below the panel, a short greeting heading "Nice to meet you" introduces a very large statement about shaping visual communication across digital and analogue space, written in that spirit, for example "We design how brands look, read, and move — on screens, on paper, and in the room." A downward arrow graphic sits beside the statement and floats gently; its rendered timing is in the motion table. Under the statement, full-width rows of oversized pale yellow-green value words repeat across the page — for example "curious — precise — playful — brave —" — as a static word row; the sideways travel observed on the reference is not recorded, so the row does not move.

## Profile

A profile section headed "Profile" holds two paraphrased paragraphs: the first on conceiving, designing, and advising across identity, information, and campaign work, and the second on a special passion for corporate identity and information design — systems that stay clear as they grow. The layout is two columns on wide screens, heading on one side and paragraphs on the other, stacking on narrow screens. No portrait or office photography is built; if a visual is needed, use one labelled placeholder panel describing a studio table covered in printed proofs.

## Services

A services section headed "Services" opens with a short intro line about working from first sketch to finished system, then six full-width service rows separated by light grey hairlines. Each row carries a large category name, a one-line descriptor, and a rounded image tile as a labelled placeholder panel. The six fictionalised categories, in order:

1. Branding — identities and design systems with a recognisable voice. Placeholder: identity boards and stationery in lemon and black.
2. Information Design — diagrams, wayfinding, and data made legible at a glance. Placeholder: wayfinding signs and charts in sage tones.
3. Digital — websites and interfaces that feel as considered as print. Placeholder: website screens on a phone and laptop.
4. Editorial — magazines, reports, and books with a strong grid. Placeholder: open magazine spreads in warm sand tones.
5. Spatial — graphics for exhibitions, interiors, and public space. Placeholder: exhibition wall graphics in dusty rose.
6. Campaign — posters and social formats that carry one clear idea. Placeholder: poster series in powder blue and lilac.

The descriptors repeat in a second pass beneath the list as a quiet summary strip. Service rows deepen in colour under the pointer at the measured stylesheet timing in the motion table. No row opens a case-study page.

## Team

A team section headed "The Team" opens with an invitation line and a short paragraph about communication as a living process that needs many voices, plus a pill button labelled "Dance with us" that inverts on hover like the header button. Below sits a wide portrait carousel with previous and next controls, carrying six fictional people twice over so the loop reads continuously. Each card is a labelled placeholder portrait panel with the person's name and role beneath:

1. Mara Linden — Creative Director, Founder and Partner.
2. June Hartley — Creative Director and Partner.
3. Theo Marchetti — Junior Art Director.
4. Priya Nair — Junior Art Director.
5. Felix Wagner — Designer.
6. Rosa Almeida — Junior Art Director.

The carousel stepping timing is not recorded: the controls swap the visible portraits plainly, with no invented slide duration, and nothing auto-advances. A full-size decorative overlay above the section, if built at all, must be pointer-transparent and purely visual.

## Skills words

Huge scrolling skills-word rows follow the team section: oversized pale yellow-green words naming crafts — for example "identity — typography — motion — print — digital — space —" — repeated across full-width rows. As with the value words, the sideways travel is not recorded, so the rows render static and fully readable.

## Selected clients

A selected-clients section headed "Selected Clients" holds a grid of eighteen fictional client entries, each with a start year between 2016 and 2025 in mid grey and a short work category. Use invented names in this spirit: Northfield Museum (2016, identity), Harborlight Ferries (2017, wayfinding), Juniper Bank (2018, digital), Atlas Books (2018, editorial), Meadowbrook University (2019, campaign), Fern & Field (2019, packaging), Civic Theatre North (2020, identity), Solar Peak Energy (2020, information design), Bramble Hotels (2021, spatial), Otto Coffee Roasters (2021, branding), Lumen Health (2022, digital), Paperplane Records (2022, campaign), Greenline Transit (2023, wayfinding), Studio Kite Architects (2023, editorial), Willow Creek Foundation (2024, identity), Nimbus Software (2024, digital), Harvest Table Markets (2025, packaging), and Aurora Festival (2025, campaign). No client logos are embedded; names are set in type only, and no entry is a link.

## Dance marquee

A repeated dance marquee band carries the words "Let's dance" alternating with disco-ball graphics as flat named-colour placeholder shapes. The band's travel timing is not recorded, so it renders as a static, fully readable strip.

## Imprint block

Below the clients grid, an imprint-style legal block headed "Imprint" repeats the pale background letterforms and carries grouped fictional details: the operator name Citron Meadow Studio, the fictional address 14 Meadow Lane, Example City, the two authorised partners Mara Linden and June Hartley, a clearly fictional registration line, and a short copyright and image-credit notice written for this build. No real tax number, address, or legal text appears.

## Overlay contact panel

An overlay panel, opened from the header button, carries the greeting label "Nice to meet you", the .example email address, the fictional phone number, and social links pointing to .example addresses. It closes plainly with a clearly labelled close control; no opening or closing timing is recorded, so none is invented.

## Footer

The footer opens with the large heading "COME OVER", followed by the fictional studio address, then a "Let's connect" heading with the .example email address and fictional phone number, social links to .example addresses, and quiet privacy and imprint labels as in-page anchors. Light grey hairlines separate the footer columns. No form, map, or newsletter field is built.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Downward arrow floats up and settles back, looping | Page load, continuous | Arrow graphic beside the introduction statement | 3000ms | 0ms | ease-in-out per keyframe | Rendered capture on the desktop viewport: a looping float animation at this duration, still running at the end of the pass. Not observed on the mobile viewport, where the arrow does not appear in the capture; build the float only where the arrow is shown |
| 2 | Pill button colours invert — background, text, and all four border colours | Hover and press | Header contact button and dance pill button | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture on both viewports: colour transitions at this duration and easing, matching the measured stylesheet button rule |
| 3 | Service row colour deepens | Hover | Six services list rows | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet colour-transition rule on the six service rows; not separately isolated in rendered capture, so labelled measured, not rendered |
| 4 | Value, skills, and dance word rows travel sideways | Page load, continuous | Repeated oversized word rows | not recorded | not recorded | not recorded | Observed moving on the reference, but no rendered animation events and no measured stylesheet timing map to the travel; render the rows static |
| 5 | Team portrait carousel steps between people | Previous and next controls | Team portrait slider | not recorded | not recorded | not recorded | Carousel structure and controls observed; no measured slide duration; controls swap plainly |
| 6 | Oversized background letters drift against the scroll | Scroll | Pale background letterforms | not recorded | not recorded | not recorded | Parallax-like layering observed; no measured value maps to it; letters rest static |
| 7 | Sections reveal as they enter view | Scroll into view | Homepage sections | not recorded | not recorded | not recorded | Reveal behaviour observed; no rendered events or measured timing map to it; sections rest in final state |
| 8 | Showreel panel motion | Page load | Dark selected-works panel | not recorded | not recorded | not recorded | The panel holds looping media on the reference; the build uses a still labelled placeholder and plays nothing |
| 9 | Overlay contact panel opens and closes | Header button and close control | Overlay panel | not recorded | not recorded | not recorded | Panel structure present; no measured opening timing; appears and closes plainly |

## Responsive

Two viewports were captured and are the only sizes claimed as observed: a wide desktop viewport (1440×900) and a narrow phone viewport (390×844). At the wide size the header, offset showreel panel, two-column profile and services areas, wide portrait carousel, and multi-column clients grid hold as described, and the floating arrow appears beside the introduction. At the phone size the columns stack toward a single column, display type and the oversized letters shrink, the services tiles sit above their descriptors, the carousel shows fewer portraits, and the floating arrow was not observed. The pill-button colour inversion was rendered at both sizes. Intermediate widths are not verified; scale type and spacing fluidly between the two captured sizes without inventing additional breakpoints as fact.

## What does not exist

No navigation menu, search, blog, news section, pricing, case-study pages, project detail pages, contact form, newsletter field, map, audio, playing video, canvas effect, award badge, chat widget, or consent or cookie banner of any kind. No real brand, person, client, address, phone number, tax number, logo, portrait, or social profile appears; every name, place, and contact detail is fictional and every outbound address ends in .example.

## Build

Build one self-contained page with no external requests: inline styles and any small script for the carousel controls and overlay panel only. Use the five measured hex values and named colours elsewhere, type by character with generic families, fully round pill buttons, and about 12 px rounding on panels and tiles. Placeholder panels are flat named-colour blocks with short labels. Implement only the motion rows with measured durations — the 3000ms ease-in-out floating arrow where shown, and the 150ms cubic-bezier(0.4, 0, 0.2, 1) colour transitions on pill buttons and service rows. Everything marked not recorded stays static or changes plainly. Honour reduced-motion preferences by stilling the arrow and settling all content at once.

## Verify

Check that the header shows the wordmark and one inverting pill button; the dark showreel panel with its label and year sits over pale yellow-green letterforms; the introduction statement, value words, profile, six service rows with tiles, six-person team carousel with working plain-swap controls, skills words, eighteen client entries with years, dance strip, imprint block, overlay panel, and footer all appear in order. Confirm only the five measured hex values occur anywhere in the file, every contact address ends in .example, no real name or place appears, no banner of any kind is present, the arrow floats at 3000ms ease-in-out on wide screens, buttons and service rows transition colour at 150ms with the recorded easing, and the layout holds at both 1440×900 and 390×844.
