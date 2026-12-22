---
title: Togetherwork Studio
sourceUrl: https://www.studio-we.com/
siteType: Agency & Studio
author: tole
tags: service design, strategic design, studio, team, bold colour
---

# Togetherwork Studio

## Role

You are a front-end developer rebuilding a single-page studio website as a faithful structural and visual replica with entirely fictional branding, people, and copy. Build one long scrolling page: a black navigation bar, a huge orange-red statement hero, a two-column capabilities area, a connect/about area with a client-logo strip, a black team area with four portraits, a long collaborators list, and a black footer with two office addresses. The character of the page is blunt and poster-like: flat colour fields separated by hard 1–2px borders, almost no corner radius, very large light-weight type, small uppercase section labels in light-grey bars, and generous empty space. Nothing is rounded, shadowed, gradient-filled, or decorative beyond two small geometric box illustrations and the portrait/logo imagery.

## Goal

Recreate the layout, rhythm, colour blocking, typography scale, and the one measured menu motion of the reference homepage, using the fictional studio "Togetherwork Studio" throughout. A visitor should be able to scan, in order: who the studio is (one enormous sentence), what it does (two capability columns), why it exists and where its teams sit (connect), who leads it (four people), who it works with (collaborators), and how to reach its two offices (footer). Anchor navigation must jump to Capabilities, Connect, and Team on the same page. The result should feel like a printed manifesto pinned to a wall, not a polished marketing funnel: no cards with shadows, no pill buttons, no hero photograph, no testimonial carousel.

## Rules

- Use only the fictional name Togetherwork Studio, the fictional people, offices, and copy given below. No real brand, person, client, address, or logo names anywhere.
- All contact links use `.example` addresses only, for example `hello@togetherwork.example` and `https://togetherwork.example/privacy`. Never use a real domain for fictional links.
- Media are labelled placeholder boxes with the exact labels specified; do not hotlink or invent photographic URLs. Portrait placeholders are plain rectangles with a centred label, not illustrated faces.
- Colours: use only the measured palette in §1. Do not introduce additional hues, gradients, or tints beyond the one translucent hover state described.
- Type: one humanist/geometric sans-serif family throughout, described by character in §1. Do not load a proprietary font by name.
- Borders are structural: sections are separated by solid 1px or 2px rules in black or white. Corner radius is effectively square (1px at most on the hero and label bars).
- No cookie banner, consent bar, newsletter modal, chat widget, preloader, or pop-up of any kind.
- Motion: implement only the motion in §8A at the stated timing. Do not add scroll-reveal fades, parallax, marquees, counters, or hover lifts; unlisted motion was not observed and must not be invented.
- Keep the page a single document with in-page anchors; the only outbound-style links are the two "Read the platform notes" buttons, social text links, and the privacy link, all pointing at `.example` destinations.
- Preserve the blunt hierarchy: the hero sentence is by far the largest text; section labels are small and uppercase; body copy is large (around 28px line-height) and light.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these values and no others:

- Signal orange-red `#e40` — the entire hero field. This is the single saturated colour on the page and it appears nowhere else except as that field.
- Black `#000` — navigation bar, team field, footer field, buttons, hero text, and most borders.
- White `#fff` — text on black fields, button borders, and hairlines on dark sections.
- Light grey `#f3f3f3` — the section-label bars, the connect/capabilities ground where specified, and the two footer address blocks.
- Near-black grey `#222` — reserved for secondary small text on light grounds where pure black would be too harsh, used sparingly.

That is the whole palette: five measured values. Do not add a blue link colour, a success green, or a muted beige. Links inherit their surrounding text colour; the navigation hover state is white at reduced opacity (a translucent version of the light grey), not a new hue.

Typography: a single clean sans-serif with humanist proportions, open apertures, and even stroke weight — the kind of face that stays calm at 120px and legible at 14px. Weights used are light (300) for all large headings and body statements, regular (400) for small text and navigation. No serif, no monospace, no display face, no italics except where a collaborator's studio affiliation is set in the same sans at the same size. Letter-spacing is near zero; navigation links carry a barely perceptible 0.25px tracking. Line-height is tight and equal to font size at display sizes (120/120, 50/50, 25/25), opening up only for body copy (about 28px on roughly 24–32px text, and 21px on 18px small text).

Type scale to reproduce:

- Hero statement: 120px, weight 300, line-height 120px, black on orange-red, max-width 75% of the hero.
- Capability and connect headings: 50px, weight 300, line-height 50px.
- Team names / sub-headings: 25px, weight 300, line-height 25px, white on black, with left padding around 32px on desktop.
- Body statement paragraphs: about 200% of base size with 28px line-height, weight 300, max-width 75%, offset from the left edge by roughly 29px.
- Small supporting text: 18px / 21px, weight 400.
- Navigation links: 16px / 20px, weight 400, white, padding 5px 10px.
- Section labels (CAPABILITIES, CONNECT, TEAM, collaborators): small uppercase sans, roughly 14–18px, black on light grey or white on black depending on the bar.
- Buttons: 20px / 24px for the underlined footer-style button; capability buttons are smaller white text on black with a 1px white border.

## §2 Navigation bar

A solid black bar across the full width at the very top, static (it does not stick or shrink on scroll). Inside, a container with about 20px vertical padding and no left padding on desktop. Left: a white wordmark placeholder box labelled "Togetherwork Studio wordmark, white on black", roughly 122px wide. Right: four text links in a row — "Capabilities", "Connect", "Team", and a language link "FR" — each white, 16px, with 5px horizontal margins and 5px/10px padding. The first three are in-page anchors to their sections; "FR" is a plain link to `https://togetherwork.example/fr`. On hover, a navigation link fades toward translucent light grey; no underline, no background pill, no movement. There is no search icon, no call-to-action button, and no dropdown. On narrow screens the links collapse behind a hamburger button at the top right (see Responsive and §8A for its measured motion); the wordmark stays left.

## §3 Hero statement

Immediately below the navigation, a full-width orange-red (`#e40`) field with a 2px solid black border, 1px radius, minimum height 700px, and padding of 80px top/bottom and 30px left/right. It contains one thing only: the statement, set at 120px light weight in black, max-width 75%, wrapping over several lines:

"We are a service and strategic design studio exploring the futures of work."

No subheading, no button, no image, no logo row, no scroll indicator inside the hero. The orange-red field must read as a flat poster. Keep the text left-aligned and let the right quarter of the field stay empty orange-red. The hero text does not animate in; it is simply present on load.

## §4 Capabilities

A light-grey (`#f3f3f3`) label bar, minimum height about 76px, 2px black border, top padding about 18px, left padding 30px, containing the single uppercase word "CAPABILITIES" in black. Below it, the capabilities ground holds two side-by-side columns of equal width on desktop, each column containing, top to bottom: a small geometric illustration placeholder, a 50px heading, a paragraph, and a black button.

Column one: placeholder box labelled "Three offset open boxes, line illustration, about 195px wide". Heading: "Experience and Service Design". Paragraph: "Giving shape to innovative services, organisational processes, and strategies that meet current and future stakeholder needs through a client-centred, capacity-building approach." Button: "Read the platform notes", linking to `https://togetherwork.example/platform/experience`.

Column two: placeholder box labelled "Two open-topped boxes facing away from each other, line illustration, about 209px wide". Heading: "Workplace Transformation and Organisational Development". Paragraph: "Integrating facilitation, coaching, and design to help build the internal capabilities needed to transition individuals, teams, and organisations into their emerging future." Button: "Read the platform notes", linking to `https://togetherwork.example/platform/workplace`.

Buttons are black rectangles with a 1px white border and white text, square corners, no shadow. Headings are black, 50px, light weight. Paragraphs are black, light weight, large body size, max-width about 75% of the column. The two columns are separated by whitespace only — no divider line, no card backgrounds. The illustration placeholders sit above their headings at their natural small size; do not enlarge them into hero imagery.

## §5 Connect

Another light-grey label bar identical in construction to §4, labelled "CONNECT". Below it, on a light ground, two large statement paragraphs in the 200%-size light body style, max-width 75%, left offset about 29px, with generous vertical margins (roughly 63px above the first and 73px below the last):

"Togetherwork Studio was founded in 2016 to make participatory design the normal way of designing products and services."

"Our two permanent teams are based in Harbor City and North City, with a wide network of collaborators and clients across two continents."

Beneath the paragraphs, three plain text social links in a row — "Twitter", "LinkedIn", "Instagram" — black, no icons, pointing at `https://social.example/togetherwork` style `.example` destinations (one per network name, still on `.example`). Then a wide, short placeholder strip labelled "Client logo strip: a single row of past-client wordmarks in greyscale", spanning the content width at a shallow height; it is one composite strip, not a grid of individual logo cards, and it does not scroll or marquee.

## §6 Team

A light-grey label bar labelled "TEAM", same construction as §4. Below it, a black field with minimum height about 1000px holding four people in a two-by-two grid on desktop. Each cell contains a large portrait placeholder (labelled, for example, "Portrait placeholder: Mara Ellison, leaning against a wall") above or beside white text: the person's name at 25px light weight with about 32px left padding, then role and city in smaller white text. The four fictional people are:

- Mara Ellison — Founder, Design Director — Harbor City
- Tomas Rey — Partner, Service Design Director — North City
- Ines Duarte — Service Designer — South City
- Jonah Lind — Service and Strategic Designer — North City

Portraits are big — roughly half the content width each on desktop — and the grid is tight, with the black field showing as gutters. Names, roles, and cities are white on black; no biographies, no social icons per person, no hover effect on the portraits. Keep the order exactly as listed, reading left to right, top to bottom.

## §7 Collaborators and footer

Directly under the team field, a black label bar (1px white border, minimum height about 76px, top padding about 16px) with white uppercase text "Current and Past Collaborators". Below it, a long single-column list of collaborator lines in white or black text on the continuing dark/light ground as per the section borders — each line is "Name — Role — City", with an optional studio affiliation in parentheses after the name. Use about twenty fictional lines, for example: "Priya Nair — Senior Service Designer — North City", "Felix Wagner — Senior Service Designer — North City", "Sofia Marino — Service Designer — Harbor City", "Daniel Okafor — Senior Service Designer — Harbor City", "Clara Besson — Junior Service Designer — North City", "Henrik Dahl — UX Designer and Researcher — North City", "Amara Sy — Senior User Researcher — North City", "Noah Berg — Senior Design Researcher — West City", "Lea Fontaine (Studio Common Ground) — Senior Service Designer — North City", "Ruth Adler (Studio Common Ground) — Design Anthropologist — North City", "Marco Vitale — Graphic Designer — South City", "Elena Petrova — Service and Organisational Design Lead — East City", "Grace Mbeki (North Collective) — Learning Experience Designer — West City", "Owen Hart (North Collective) — Organisation Development Consultant — West City", "Iris Kwan — User Research Lead — Harbor City", "Paul Renaud — Senior UX Designer and Researcher — North City", "Nadia Hassan (Made Together) — Service Design Lead — Harbor City", "Victor Lindqvist (Fieldnotes) — Design Strategy Lead — North City". The list is plain text lines with comfortable line spacing; no columns, no avatars, no links.

Footer: a black field with a 2px white border (top border 1px, bottom border black) containing the white wordmark placeholder again (about 161px wide, labelled "Togetherwork Studio wordmark, white on black, footer") and the tagline in white: "co-designing work environments" — lowercase, exactly that phrasing. Below the black field, two light-grey (`#f3f3f3`) address blocks side by side on desktop, each minimum height about 70px, top padding about 13px, left padding about 30px, with a 1px border: left block "Harbor City — 14 Anchor Lane, Harbor City" and right block "North City — 221 Meadow Street, North City". Under or beside them, a "Back to top" link (anchor to the page top) and a "Privacy Policy" link to `https://togetherwork.example/privacy`, plus the contact line `hello@togetherwork.example`. The back-to-top control may be styled as the underlined 20px button on black. No copyright line with a real company name, no newsletter form, no map.

## §8A Motion Table

Motion evidence was reconciled from rendered capture first, then measured styles, then script literals. The page is almost entirely static: on desktop, no animation started at all during load, scrolling, and hovering. Exactly one genuine motion was rendered, on the mobile viewport, when the hamburger menu was opened. Consent, loader, spinner, and skeleton artifacts: none were present, so nothing was excluded on those grounds.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Tap/click hamburger button (mobile only) | Navigation menu panel | Slides down into place: vertical translation from about -228px to 0, opacity constant at 1 | 400ms | ease | Rendered capture, mobile; sampled transform values confirm the travel |
| Hover | Navigation link | Colour fades from white toward translucent light grey | not recorded | not recorded | Measured hover colour only; no transition timing was rendered or declared for this element |
| Load | Hero statement | None — text is present immediately, no fade or rise | not recorded | not recorded | Rendered capture: no started animation on desktop |
| Scroll | All sections | None — no reveal, parallax, or sticky change observed while scrolling the full page | not recorded | not recorded | Rendered capture: zero started animations on desktop across load, scroll, and hover |
| Hover | Capability buttons, portraits, logo strip | None observed | not recorded | not recorded | Rendered capture hover pass produced no started animation |

Implementation notes: the 400ms ease menu slide is the only timed motion to build. The menu panel starts translated up by roughly its own height (about -228px in the capture) and settles at 0; do not fade it. A generic 200ms "all" transition and a 100ms background/colour transition exist in the measured stylesheet on unrelated generic components, and a generic 800ms linear infinite spin keyframe exists for a loading indicator that never appears on this page — do not apply any of these to visible elements, and do not build a spinner. If a hover colour change is implemented for navigation links, keep it instantaneous or use the browser default; do not invent a duration for it in code comments or documentation.

## Responsive

Measured breakpoints are 991px, 767px, and 479px (max-width), with a min-width 768px rule for the navigation. Desktop capture was at 1440×900 (page height about 4989px) and mobile capture at 390×844 (page height about 5619px); both rendered fully with no errors, so responsive behaviour below is grounded in those two viewports plus the measured breakpoints. Tablet widths between them were not separately captured; tablet behaviour is breakpoint-inferred from the 991px and 767px rules and is stated as such.

- Above 991px: full layout as specified — hero statement at 120px, two capability columns, two-by-two team grid, side-by-side address blocks, inline navigation links.
- At and below 991px (breakpoint-inferred for tablet): headings step down (50px headings toward 40px with 45px line-height), portrait placeholders approach half the viewport width each, and horizontal padding tightens. The hero statement must shrink proportionally so it never overflows; keep max-width 75% until small screens.
- At and below 767px: navigation links hide behind the hamburger button; opening it slides the menu panel down over 400ms with ease (§8A). Capability columns and address blocks stack into one column. Team grid remains two columns with smaller portraits (about 48vw each at the smallest sizes).
- At and below 479px: single-column flow throughout, hero padding reduces, statement type scales down to fit 390px width without horizontal scrolling, team name left padding reduces from about 32px to about 7px, and the collaborators list stays one line per person, wrapping naturally.

No horizontal scrolling at any width; placeholder boxes scale with their columns and never exceed the viewport.

## What does not exist

- No hero photograph, video, canvas, or animated background — the hero is flat orange-red with text only.
- No portfolio or case-study grid, no project cards, no client testimonials, no statistics or counters.
- No pricing, services menu beyond the two capability columns, blog, news section, or careers listing.
- No contact form, newsletter signup, chat widget, cookie banner, consent bar, preloader, or modal.
- No sticky or shrinking header, no scroll progress bar, no back-to-top floating button (only the footer text link).
- No icons anywhere: social links are text, the menu button is a plain hamburger glyph, buttons have no arrows.
- No shadows, gradients, rounded cards, pill shapes, or coloured links.
- No scroll-triggered animation, parallax, marquee, carousel, accordion, or tabs.

## Build

Build a single static page (one HTML document with embedded or linked CSS and a small script only for the mobile menu toggle). Structure it semantically: header/nav, main with sections carrying the ids `capabilities`, `connect`, and `team`, and a footer. Use CSS custom properties for the five palette values. Lay out the capabilities, team grid, and address blocks with flexbox or grid; collapse them at the stated breakpoints. The mobile menu script toggles a class that transitions the menu panel's transform from translateY(-100%) (about -228px at capture size) to translateY(0) over 400ms with ease; closing reverses it. Anchor links use native in-page jumps. All placeholder boxes are divs with a dashed or solid 1px border, a neutral ground, and their label centred in small text; portrait placeholders keep a portrait aspect ratio, the logo strip a wide shallow ratio, and the box illustrations a near-square ratio at their specified small widths. Ensure text contrast: black on orange-red and on light grey, white on black. Add visible focus outlines for keyboard users on every link and button without changing the visual design for mouse users. The page must work with JavaScript disabled except for the mobile menu, which should degrade to showing the links.

## Verify

- The hero is a flat `#e40` field at least 700px tall with the 120px statement and nothing else; palette contains only the five §1 values.
- Navigation shows wordmark left and Capabilities / Connect / Team / FR right on desktop; anchors land on the correct label bars.
- Capabilities, Connect, and Team label bars are light grey, about 76px tall, uppercase, with hard borders.
- Two capability columns each have illustration placeholder, 50px heading, paragraph, and black button in that order.
- Team grid shows the four fictional people in order with portrait placeholders, white 25px names, roles, and cities on black.
- Collaborators list has about twenty fictional "Name — Role — City" lines and no real names.
- Footer has wordmark, the exact lowercase tagline, two fictional address blocks, Back to top, Privacy Policy, and a `.example` email.
- Mobile at 390px: hamburger opens the menu with a 400ms ease slide-down and no fade; no horizontal scrolling; desktop at 1440px shows no animation on load, scroll, or hover.
- Search the built file for any real brand or person names, any non-`.example` fictional link, and any colour outside §1 — all must return nothing.
