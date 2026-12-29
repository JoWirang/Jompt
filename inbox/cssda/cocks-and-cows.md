---
title: Roost & Rye Burgers
sourceUrl: https://cocksandcows.dk
siteType: Food & Drink
author: tole
tags: burger-restaurant, cocktail-bar, green-yellow, locations, booking
---

# Roost & Rye Burgers

## Role

You are a front-end developer building a one-page marketing site for Roost & Rye, a fictional burger restaurant and cocktail bar group in the invented city of Northhaven. The page is loud and simple: deep green and saturated yellow slabs alternate down the page, giant condensed uppercase headlines do most of the talking, and photography of burgers, cocktails, and dining rooms carries the appetite. In live order the page contains: a header with a yellow wordmark, navigation links, and a burger-shaped menu toggle; a full-viewport hero over a looping muted cover video with the brand name set enormous, one sentence of positioning, a rotated "Scroll" cue with an animated line, and a small announcement card for a new location; a green locations section with six restaurant cards, each with a photo, a district name, an address, and a one-line feature; a yellow news section announcing a private games room beside a large photo; a green manifesto section with a giant headline, two paragraphs, and two call-to-action buttons; a yellow news-and-parties section with one article card and one private-hire block; and a yellow footer with contact details, inspection-report links, social links, a newsletter signup, and legal links. A slide-in side panel repeats the locations with small cream badges. That is the whole page.

Everything is fictional: the brand, districts, addresses, phone number, article, and offers below are invented for this build. Media — the hero video and every photograph — is represented by labelled placeholder panels in the palette colours, never by embedded images, video files, or external assets. Forms are presentational: submitting goes nowhere and sends nothing. Outbound links point to .example addresses or in-page anchors.

Add nothing beyond this specification: no online ordering flow, no full menu page, no prices, no careers list, no search, no account area, no chat widget, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that feels like a poster for a good night out: only two brand colours used at full strength, green `#174b32` and yellow `#fdde60`, swapping roles section by section so the scroll itself pulses. Type is a tall condensed display face in uppercase for headlines and a plain grotesque sans for everything else. Motion is restrained and physical: a looping scroll-line in the hero, gentle image scaling on card hover, parallax drift on two photo blocks, a film-grain overlay over the whole page, and a seasonal snowfall layer in late December. The measured motion values are given in §8A; where a duration is not recorded there, do not invent one.

## Rules

- Use only the fictional brand, districts, addresses, copy, and contact details in this prompt. Do not substitute real restaurants, real streets, or real contact details anywhere. Counts are exact: six location cards, one article card, two manifesto buttons.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings. Tints must be made with opacity of those seven colours over one another.
- Type is described by character only. Do not name or load any proprietary font. Use a tall, narrow, condensed sans stack for display headlines and a neutral grotesque sans stack for body and UI text.
- Motion must follow §8A. Timings there are measured; anything marked "not recorded" must not be given an invented millisecond value.
- Media is labelled placeholder panels only: a filled box in a palette colour with a short uppercase label such as "HERO VIDEO PLACEHOLDER" or "RESTAURANT PHOTO". No embedded photography, no video files, no external image URLs.
- No consent banner, no cookie notice, and no cookie-settings button anywhere, in any state.
- Forms are inert: prevent submission, show no success state beyond native required-field behaviour, and never transmit anything.
- Keep the page keyboard-usable: the menu toggle, side-panel close control, cards, and buttons are real links or buttons with visible focus.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#fdde60` — saturated poster yellow; the default and secondary section ground, header wordmark and nav text on green, button text on green, and card grounds.
- `#174b32` — deep bottle green; the primary section ground, headline and body ink on yellow, button grounds, and the side-panel ground.
- `#f6f2db` — warm cream; side-panel link text and the small location badges in the panel.
- `#333` — soft black; lead-paragraph ink where green would be too much.
- `#999` — mid grey; quiet meta text and hairlines.
- `#e5e5e5` — pale grey; dividers and quiet borders.
- `#fff` — white; text over the hero video and the lightest placeholder fills.

Type character, in two voices. Display voice: a tall, narrow, condensed sans, always uppercase, tight leading around 0.8–1.1, used for the hero brand name, section headlines, and card titles. Measured display sizes step up at wide breakpoints: extra-large headings run about 4rem on small screens, 6rem from the medium breakpoint, and 9rem from the large breakpoint; large headings run about 3.4rem, then 4rem, then 6rem; the base top-level heading is about 2.23rem rising to 2.625rem. Body voice: a neutral grotesque sans, regular weight, sentence case, about 1rem with comfortable leading; lead paragraphs about 1.5rem, bold, in `#333`. Buttons are square-cornered, about 0.875rem, line-height about 38px, horizontal padding about 30px. Almost every corner on the page is square; do not round cards, buttons, or inputs.

## Header and side panel

A header bar sits over the hero on the deep green ground. Left: the Roost & Rye wordmark in yellow, a link to the top of the page. Right, on wide screens: navigation links in yellow, medium weight, sentence case — Menu, Takeaway, Book a table, Parties + Events, Festive Dining, Treat Yourself, Gift Cards, and a language link labelled "English". A menu toggle drawn as a stacked burger glyph, about 50px wide and 37px tall, opens a slide-in side panel. The panel is deep green, about 470px wide (550px on wider screens), padded generously at the top, and lists the six locations: each entry has a cream badge with small green text (the feature line, about 13px, with a triangular notch cut from its left edge), the district name in cream, and the address at reduced opacity. Panel links fade to 60% opacity on hover. A close control dismisses the panel; Escape also closes it and returns focus to the toggle. On small screens the inline navigation disappears and only the wordmark and toggle remain; nav links inside the panel are larger, about 21.6px, left-aligned, in yellow.

## Hero

The hero fills the first viewport, minimum height about 80vh, content vertically centred, over a full-bleed looping muted cover video represented by a labelled placeholder panel reading "HERO VIDEO PLACEHOLDER" in white on green at reduced opacity. Centred over it: the brand name "ROOST & RYE" in the display voice, white or yellow, enormous, stacked across two or three lines with the ampersand on its own line; beneath it one sentence in white: "Roost & Rye is the original cocktail bar and burger restaurant combination in Northhaven and Milltown!" A rotated "Scroll" label in small bold letterspaced uppercase sits at the side, with a thin vertical line beneath it that repeatedly grows and shrinks (see §8A). In a lower corner, a small announcement card reads "NEW ROOST & RYE", a fictional address "14 Market Square, Northhaven", and a "Read more" link, with a short note "Opens 8 April". No other hero copy, badges, ratings, or statistics appear.

## Locations — six cards

A deep green section holds a grid of six location cards, three across on wide screens, stacking on small screens. Each card is a link with a photo placeholder labelled "RESTAURANT PHOTO", then the district name as a display heading in yellow, the address in smaller text, and a one-line feature. The six fictional locations are: Old Harbour, 8 Quay Street — "Courtyard, karaoke & darts"; Milltown, 41 High Street — "Private dining & darts"; Station Quarter, 3 Hotel Row — "Terrace & bar in the middle of town"; Market Hall, 1 Market Square — "Street food"; Seaside, 77 Shore Road — "Opens 1 May"; and Market Square, 14 Market Square — "Opening soon". On hover or focus the photo scales up very slightly inside its frame (see §8A); the card itself does not lift or gain a shadow. There is no map, no opening-hours table, and no distance sorting.

## News — private games room

A yellow section, extra vertical padding, announces "News: Private Dart Room!" as a large display headline in green. Body copy explains, in two or three sentences, that the classic game has been upgraded with automatic scoring, ice-cold cocktails, and the town's best burgers: "You throw and toast. We handle the rules." Two links follow: "Read more about the new darts here" and "Book your private dart room with its own beer tap". Beside or below the text sits a large photo placeholder labelled "PRIVATE ROOM PHOTO" that drifts with parallax as the section scrolls (see §8A). No prices, capacities, or booking calendar appear.

## Manifesto

A deep green section carries the giant display headline "YOUR GO-TO BURGER RESTAURANT IN NORTHHAVEN" in yellow. Two paragraphs in cream or white follow: the first says that since 2012 the group has set the standard for burgers and cocktails in the city, combining uncompromising ingredients with a new treat-yourself menu of more burgers, crisp fries, and sides; the second invites booking a table at any restaurant, or emailing for groups of more than fifteen. Two square buttons close the section: "Contact us" and "Explore the Treat Yourself menu", yellow text on green with a hairline border, inverting on hover. A second parallax photo placeholder, labelled "BURGER PHOTO", accompanies the text. No statistics, awards, or testimonial quotes appear.

## News and parties

A yellow section headed "NEW AT ROOST & RYE" with the subline "What is sizzling in Northhaven right now!" holds one article card: a photo placeholder labelled "ARTICLE PHOTO", the headline "A big night out in Northhaven: 5 activities for the big day", a two-sentence excerpt about planning a celebration with competition and togetherness, and a link "Plan a celebration in Northhaven". Below it, a private-hire block headed "It's our place, but it's your party!" with two paragraphs about booking whole restaurants for company parties, birthdays, and festive lunches, and a "Read more here" link. No article grid, categories, dates, or author names appear.

## Footer

A yellow footer in green text. Columns: "Contact — Send a message or give us a call", the fictional phone "+45 55 55 01 00", and the email "hello@roostandrye.example"; "Inspection reports" with links for Old Harbour, Station Quarter, Milltown, Market Hall, and Seaside; "Find us — Follow us on social media" with two social links pointing to .example addresses; and a newsletter block inviting signup for news about parties, offers, and events, with an underline-only email input (transparent ground, 1px green bottom border, square corners, green placeholder text) and a square outline button that fills green with white text on hover. The bottom row carries "© 2026 Roost & Rye" and links labelled Allergens, Privacy policy, and Jobs, separated by small dots. No address block, opening hours, or payment icons appear.

## Grain and seasonal layers

Two fixed, pointer-transparent overlays sit above the page. First, a film-grain layer covering the viewport at about 5% opacity with multiply blending, its noise pattern cycling through ten pre-rendered frames (see §8A); it must never block clicks or text selection. Second, only between 1 and 26 December, a snowfall layer: soft white flakes fall and sway across the viewport and a candy-cane cursor replaces the default pointer over body text, links, buttons, and inputs. The snowfall respects reduced-motion preferences by not starting at all; the grain layer is static for reduced-motion users. Outside that date range neither the snow nor the special cursor exists.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, looping | Hero scroll line | Vertical line scales from 0 to full height from the top, then collapses toward the bottom | 1200ms, infinite | cubic-bezier(1, 0, 0, 1) per keyframe | CDP measured (desktop + mobile) |
| Hover / focus | Location card photo | Scales to 1.03 inside its frame, opacity to full | 300ms | ease-out | CDP measured (desktop + mobile) |
| Hover | Header nav links, buttons | Colour, background colour, and border colours change | 100ms | ease-in-out | CDP measured (desktop + mobile) |
| Hover | Side-panel links | Opacity fades to 0.6 | 300ms | ease-in-out | CSS measured |
| Hover | Newsletter button | Fills green, text turns white | not recorded | not recorded | CSS measured |
| Scroll | Two photo blocks (games room, manifesto) | Parallax drift from 200px offset to 0 across the scroll range | not recorded (scroll-scrubbed) | linear (easing factor 0) | Markup literal |
| Scroll into view | Section content groups | Scrollspy class reveal | not recorded | not recorded | Markup literal |
| Continuous | Grain overlay | Cycles ten noise frames, one frame per timer tick | about 16.7ms per frame (1000/60) | stepped | JS literal |
| Continuous, 1–26 Dec only | Snowfall canvas | About 120 flakes on wide screens, scaled down on small screens; flake radius 2.5–6px, fall speed and sway per flake | not recorded (frame-driven) | not recorded | JS literal |
| Menu toggle | Side panel | Slides in from the side over the page (right offset transition) | 300ms | ease-out | CDP measured (desktop + mobile) |
| Menu toggle | Side-panel overlay | Overlay pseudo-element opacity fades as the panel opens and closes | 150ms | linear | CDP measured (desktop + mobile) |
| Load / interaction | Generic reveal animations | Fade/slide family, fill both | 500ms | ease-out | CSS measured |

Anything not listed here is unobserved and its timing is not recorded; do not invent values for it.

## Responsive

Breakpoints step at about 640px, 960px, 1200px, and 1600px. Below 960px the header navigation collapses to the burger toggle, location cards stack or pair up, and display headings use their smallest sizes. Below 640px the side panel takes most of the viewport width, panel nav links are about 21.6px left-aligned, location badge text may wrap to two lines, and decorative group-line images are hidden. The hero brand name stays enormous but wraps to more lines; the announcement card moves below the positioning sentence. Footer columns stack in order: contact, inspection reports, social, newsletter. Touch targets stay at least about 40px tall. The grain and seasonal layers cover every viewport size without causing horizontal scroll.

## What does not exist

No online ordering, no basket, no prices, no full menu, no booking calendar or availability picker, no map, no opening-hours table, no reviews or ratings, no loyalty programme, no careers listings, no search, no account area, no chat widget, no language versions beyond the single "English" link, and no second page. No consent banner, cookie notice, or cookie-settings control exists in any state. No real brand, street, phone number, or social account appears anywhere.

## Build

Build one self-contained page with inline styles and scripts, no external assets, fonts, or libraries. Structure it as header, hero, locations, games-room news, manifesto, news-and-parties, and footer, plus the side panel and the two fixed overlays. Use semantic landmarks, one top-level heading for the brand name in the hero, and section headings in order. Implement the side panel with a real button toggle, Escape-to-close, and focus return. Implement parallax and scrollspy reveals with an intersection observer and scroll listener, honouring reduced-motion preferences. Implement the grain overlay on a canvas with ten pre-rendered frames, and the December snowfall on a separate canvas gated by date and reduced-motion checks. All links point to in-page anchors or .example addresses; all forms prevent submission.

## Verify

Check that exactly six location cards, one article card, and two manifesto buttons render; that only the seven palette hex values appear anywhere in the code; that no proprietary font is named or loaded; that every image and video area is a labelled placeholder with no external URL; that the side panel opens, closes with Escape, and returns focus; that the hero scroll line loops at 1200ms; that card photos scale to 1.03 over 300ms on hover and focus; that parallax blocks drift without layout shift; that the grain overlay never intercepts clicks; that snowfall appears only in the 1–26 December window and never for reduced-motion users; that the page works at 1440px and 390px widths with no horizontal scroll; and that no consent or cookie element exists in any state.
