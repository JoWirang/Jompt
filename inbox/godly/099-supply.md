---
title: 042 Supply Archive
sourceUrl: https://099.supply/
siteType: E-commerce & Retail
author: tole
tags: design-assets, mockup-archive, component-library, monochrome-grid, monospace-ui
---

# 042 Supply Archive

## Role

You are a front-end developer building a one-page archive storefront for 042 Supply, a fictional studio collection of digital design assets: layered-file mockups, browser-based 3D models, and site-builder components. The page is a quiet catalogue, not a marketing landing page. There is no hero headline, no banner image, no pricing, and no sales copy above the fold. In order it contains: a sticky header with three filter buttons on the left (Mockups, Models, Components), a small centred wordmark whose three digits flip and settle like a split-flap counter followed by the letters SPLY, and on the right a tiny newsletter email field showing only an "@" placeholder plus an Info button; then three catalogue sections in fixed order — Layered Mockups (15 cards), 3D Models (9 cards), and Site Builder Components (15 cards) — each introduced by a small uppercase grey section title and laid out as a dense grid of square thumbnail cards with a hairline footer strip carrying a product code, a product name, and a right-aligned action tag. Pressing Info opens a centred modal explaining that the studio has sunset and the site remains as an archive. That is the whole page: header, three grids, one modal. There is no footer.

The archive framing matters and must read honestly. The collection is preserved for browsing; the browser-based 3D mockups remain free to use, while the layered files and components are view-only and can no longer be purchased or downloaded. Do not add prices, buy buttons, carts, or checkout anywhere. The only form on the page is the small newsletter field in the header, and it is inert in this build.

Add nothing beyond this specification: no search box, no sort control, no category sidebar, no product detail page, no account area, no blog, no testimonials, and no second page beyond the modal's inert links. Card links and modal links point to in-page anchors or .example addresses and go nowhere.

## Goal

One self-contained page that feels like a well-kept parts catalogue: pure white ground (near-black under a dark colour scheme), black and grey text only, hairline borders, square thumbnails, and everything set in one small monospace typeface at 12 px, mostly uppercase with wide letter spacing. Colour is entirely absent — the monochrome discipline is the brand. The grid is dense and regular; cards differ only in their thumbnail content. Many component thumbnails are tiny live demonstrations rather than pictures: a working-looking toggle, a grid of plus signs, a miniature table, an analog clock face, a compare slider, a browser frame, a counter. Motion is fast and mechanical, dominated by 120 ms ease-out fades and border-colour changes on hover, with a few measured exceptions (the 400 ms digit flipper, 160 ms toggle and slider moves, a 300 ms staggered grid fade, a 600 ms loader-ring turn) detailed in §8A. Where a duration is not recorded, do not invent one. Product photography is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product names, codes, and copy written in this prompt. Do not substitute real names, real products, or real contact details anywhere. The inventory below is exact: 15 layered mockups, 9 models, 15 components, in the order given.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The page is strictly monochrome.
- Type is described by character only. Do not name or load any proprietary font; use a generic monospace stack for everything, including the wordmark, buttons, section titles, and card footers.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax, or reveals.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once — digits already at their final value, thumbnails at rest, no transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@042-supply.example and the newsletter form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: layered mockup photograph of a paper cup on a plain ground".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The Info modal is the only overlay, opened by its labelled button.
- Filtering is the only state change besides the modal and the newsletter field expansion. Selecting a filter shows only that section; selecting it again returns to all three sections.
- Keep product codes, names, and action tags consistent everywhere they repeat, including the miniature table inside one component thumbnail.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: the light-scheme page ground, card grounds, button grounds, and dark-scheme primary text.
- Near-black #101010: light-scheme primary text and wordmark, the active filter button ground, and the dark-scheme page ground.
- Mid grey #555555: card footer text and secondary copy in the light scheme; hairline borders in the dark scheme.
- Soft grey #999999: section titles, hover border colour on cards and buttons, and quiet placeholder text in the dark scheme.
- Pale grey #e0e0e0: hairline borders on cards, buttons, card footers, and the newsletter field in the light scheme.
- Light grey #cccccc: muted text and strong borders in the dark scheme.
- Grey #888888: soft muted text and soft borders in the dark scheme.

No other colours appear: no accent hue, no success green, no link blue. Hover states are expressed only by borders darkening from pale grey to soft grey and text moving from grey to near-black. Under a dark colour scheme the same seven values swap roles — near-black ground, white text, grey borders — with no additional values introduced.

Typography by character: a single clean monospace typeface throughout — even character width, plain letterforms, technical catalogue tone. Nearly everything is 12 px, uppercase, with letter spacing around 0.08 em and line height 1. Buttons, card footers, the wordmark, and the newsletter field all share this size; section titles are the same 12 px uppercase in soft grey. Body copy inside the Info modal is the one place sentence case appears, still monospace at small size with comfortable line height. Numerals are tabular by nature of the monospace face, so product codes align in the card footers. Nothing is bold in any display sense; hierarchy comes from position, spacing, and grey value alone.

Layout character: the header is sticky at the top with generous padding (about 40 px sides, 40 px top on desktop) in three columns — filters left, wordmark centred, newsletter and Info right. The main column has matching side padding and large bottom padding. Each section title sits directly above its grid with 12 px side padding; sections are separated by about 80 px. The grid uses auto-fitting columns of at least 220 px with 40 px gaps on desktop, rising to eight columns on very wide screens. Cards are square-thumbnail blocks with an 8 px corner radius and a 1 px hairline border. Favour density and regularity over decoration.

## Sticky header and wordmark

The header sticks to the top of the viewport and stays visible while the catalogue scrolls beneath it. On desktop it is a three-column row: left, the three filter buttons (Mockups, Models, Components) in a row with 8 px gaps; centre, the wordmark; right, the newsletter field and the Info button. All buttons share one style: 12 px uppercase monospace, padding about 10 px by 12 px, 6 px corner radius, 1 px pale-grey border, white ground, near-black text. The active filter button inverts — near-black ground, white text. Hovering any button darkens its border to soft grey (timing in §8A); pressing scales it very slightly (the scale value is 0.97; its timing is not recorded, so keep it instant or omit it).

The wordmark reads as three flipping digits settling on 042, followed immediately by the letters SPLY, all in the same 12 px uppercase monospace with slightly wider letter spacing. Each digit is a vertical strip of 0 through 9 clipped to one character height; on load the strips roll upward and settle on 0, 4, and 2 with small staggered delays (timing in §8A). The wordmark is a link to the top of the page. It never changes after settling, and under reduced motion it simply reads 042SPLY from the start.

The newsletter field is a small bordered box, about 40 px wide and 35 px tall on desktop, showing only "@" as its placeholder, centred. On focus or once it contains text it expands to about 260 px wide and its placeholder becomes "Stay updated". Hovering it shows a small tooltip bubble reading "Subscribe" to its left (timing in §8A). The form is inert: submitting goes to a .example address and no confirmation state is specified. The Info button beside it opens the modal described below.

## Filter behaviour

The three filter buttons act as a single-select toggle. With no filter active, all three sections show in order: Layered Mockups, 3D Models, Site Builder Components. Pressing Mockups shows only the first section, retitled "Layered Mockups Only"; Models shows only the second, retitled "3D Models Only"; Components shows only the third, retitled "Site Builder Components Only". The pressed button takes the inverted active style. Pressing the active button again clears the filter and restores all three sections with their plain titles. Switching directly from one filter to another is allowed. There is no animation specified for sections appearing or disappearing; the change is immediate and the page height simply adjusts.

## Card anatomy (all sections)

Every card in all three grids shares one anatomy. The card is a link-styled block with a 1 px pale-grey border, 8 px radius, white ground, and hidden overflow. The upper area is a square thumbnail region (1:1 aspect ratio) on the page ground. Below it, a footer strip separated by a hairline top border, padding about 10 px by 12 px, holds on the left the product code and name (for example "M 015" then "Widescreen Monitor") and on the right an action tag: "Preview" for layered mockups and components, "Customize" for 3D models. Footer text is 12 px uppercase monospace in mid grey.

On hover, three things happen together (timing in §8A): the card border and footer top border darken from pale grey to soft grey; the product name darkens to near-black; and the action tag cross-fades — the resting tag fades out while an identical tag in near-black fades in, so the word appears to darken in place. For layered mockups and models, the thumbnail also cross-fades from its base placeholder panel to an alternate placeholder panel (a second view of the same product). Component thumbnails instead play their small demonstration described in the component inventory. Nothing lifts, scales, or casts a shadow on hover.

## Section 1 — Layered Mockups (15 cards)

Section title "Layered Mockups" in soft grey uppercase. Fifteen cards in this exact order, each tag reading "Preview", each thumbnail a labelled placeholder panel showing the product on a plain ground, with an alternate-view placeholder on hover:

1. M 015 — Widescreen Monitor. This card is pinned first in the grid.
2. M 030 — Paper Cup.
3. M 029 — Drink Carton.
4. M 028 — Device Crops.
5. M 027 — T-shirt.
6. M 024 — Beanie.
7. M 022 — Slate Tablet.
8. M 021 — Hoodie.
9. M 020 — Smartwatch.
10. M 019 — Delivery Truck.
11. M 018 — Cap.
12. M 011 — Business Card.
13. M 005 — Smartphone.
14. M 002 — Laptop.
15. M 000 — Spray Can.

Placeholder labels name the product and view, for example "Placeholder: layered mockup of a hoodie, front view" and on hover "Placeholder: layered mockup of a hoodie, alternate view". No prices, file sizes, format badges, or download buttons appear on any card.

## Section 2 — 3D Models (9 cards)

Section title "3D Models". Nine cards in this exact order, each tag reading "Customize", each thumbnail a labelled placeholder panel showing the product as a clean studio render on a plain ground, with an alternate-angle placeholder on hover:

1. M 005 — Smartphone. This card is pinned first in the grid.
2. M 030 — Paper Cup.
3. M 029 — Drink Carton.
4. M 021 — Hoodie.
5. M 020 — Smartwatch.
6. M 018 — Cap.
7. M 015 — Widescreen Monitor.
8. M 011 — Business Card.
9. M 002 — Laptop.

These are the browser-based models that remain free to use in the archive framing, which is why their tag reads "Customize" rather than "Preview". The cards themselves carry no editor, no canvas, and no controls — the thumbnail is a still placeholder and the link is inert. Codes intentionally repeat codes from the first section, because the same product exists in both formats; keep them exactly as listed.

## Section 3 — Site Builder Components (15 cards)

Section title "Site Builder Components". Fifteen cards in this exact order, each tag reading "Preview". Unlike the photographic sections, each thumbnail is a miniature live demonstration built from plain shapes and text inside the square, resting in a first state and moving to a second state on hover (timings in §8A). Build each demo small, centred, and monochrome:

1. C 000 — Theme Toggle. A pill-shaped track with a round knob resting left; on hover the knob slides right and fills near-black while the track border darkens. This card is pinned first in the grid.
2. C 014 — Grid Loader. A grid of 36 small plus signs; on hover they fade out in a staggered wave and return.
3. C 013 — Form Builder. A miniature form fragment with a checkbox square; on hover the checkbox fills pale grey and its check mark appears in the ground colour.
4. C 012 — Digital Tablet. A tilted tablet outline whose screen panel fades and rotates into place on hover over a placeholder screen.
5. C 011 — Show More. A short paragraph of archive copy — "042 offers a small collection of digital design assets to help you prototype, present, and ship projects with confidence, saving time for freelancers and teams." — with "Read More" and "Read Less" labels; on hover the text block expands downward and the labels swap.
6. C 010 — Table. A miniature three-row table with columns Company and Founded: "042 Supply — Mar 2021", "CanvasWorks — Jun 2015", "Orchard Computing — Apr 1978". On hover the body rows reorder and a small sort arrow flips vertically.
7. C 009 — Compare Slider. Two overlapping grey panels split down the middle; on hover the split moves so one side takes about 70 percent and the other 30 percent, then reverses on the next hover state.
8. C 008 — Text Scramble. The word SCRAMBLE in spaced capitals; on hover its letters flicker through random characters and settle back to the word.
9. C 007 — Desk Monitor. A monitor outline whose screen placeholder fades in on hover.
10. C 006 — Modal. A miniature dialog reading "Less is more" with a close cross, a short line of paired opposites ("White and black, outside and inside, within and beyond, private and public, full and empty, noise and silence, pause and continuity, rhythmic and arrhythmic."), and Close, Buy, and Open Modal labels; on hover the dialog fades away and an "Open Modal" button fades in. These labels are part of the demo artwork only — there is still no purchasing anywhere on the page.
11. C 005 — Digital Poster. A poster panel whose screen placeholder fades in on hover.
12. C 004 — Loader. A circular ring, three-quarters near-black and one-quarter pale; on hover it rotates two full turns and rests.
13. C 003 — Browser. A browser frame with three dots and an address bar showing only a scheme prefix above a globe placeholder; on hover the globe inverts from black-on-white to white-on-black and the frame borders darken.
14. C 002 — Counter. Three digit slots reading 0, 9, 8 over a second row; on hover the middle and last digit stacks roll to their next values.
15. C 001 — Analog Clock. A clock face with sixty tick marks (twelve major) and hour, minute, and second hands; on hover the second hand sweeps one full turn and the minute hand advances one step.

## Info modal

Pressing Info opens a modal over a dimmed backdrop. The dialog is a white panel with a 12 px radius and hairline border, centred, at most about 640 px wide, with a header row holding a small title and a Close button with a cross icon. The body is six short paragraphs in sentence-case monospace, in this order and sense:

1. The studio has now sunset. The site remains online as an archive: existing free products are still available, and the rest of the catalogue is preserved for browsing but can no longer be purchased or downloaded.
2. Most people just want a fast, flexible way to preview their work, so the mockups run entirely in the browser — no installs, no subscriptions, no heavyweight files. With a device and a connection, you can create.
3. The browser-based 3D mockups remain free to use and export. Layered files and components that were previously paid products are now view-only.
4. Edit any 3D mockup in the browser and download a clean image directly. Motion exports are also free.
5. A line inviting visitors to read the newsletter archive for previous updates from the studio, linking to a .example address.
6. A line inviting email to hello@042-supply.example with questions, feedback, or licensing queries.

Below the paragraphs sits one secondary-style button, "Read FAQs", an inert .example link. Clicking the backdrop outside the dialog or pressing Close dismisses the modal. No opening or closing animation timing was recorded; the modal simply appears and disappears, or fades only if that fade is treated as unrecorded decoration — the safer build is instant appearance. The modal contains no form, no pricing, and no purchase path.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 2835 px tall on desktop, 16032 px on mobile) and recorded 548 started animations on desktop and 2985 on mobile, the great majority being 120 ms ease-out transitions fired by hover, scroll, and the filter and Info clicks. Measured stylesheet transitions and script literals agree with the rendered events: 120 ms ease-out dominates; the digit flipper runs 400 ms; toggle, slider, and dialog fades run 160 ms; the grid-loader fade runs 300 ms with 30 ms stagger steps; the loader ring turns over 600 ms. A handful of rendered events showed shortened fractional durations where a hover reversed mid-transition; those are interruptions of the 120 ms transitions, not separate timings, and are not specified. Rows below state only what the rendered events, stylesheet, and scripts support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Wordmark digits roll and settle on 042 | Page load | Three digit strips in the header wordmark | 400 ms | 0 ms, 50 ms, 100 ms across the three digits | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture in both viewports; stylesheet transform transition; script count duration 400 ms |
| 2 | Card and button borders darken | Hover | Product cards, card footer top border, filter and Info buttons | 120 ms | 0 ms | ease-out | Rendered capture, the dominant family in both viewports; stylesheet border-colour transitions |
| 3 | Action tag and product name darken | Hover | Preview/Customize tag cross-fade, product name colour | 120 ms | 0 ms | ease-out | Rendered capture in both viewports; stylesheet opacity and colour transitions |
| 4 | Thumbnail alternate view cross-fade | Hover | Base and hover placeholder panels on mockup and model cards | 120 ms | 0 ms | ease-out | Rendered capture in both viewports; stylesheet opacity transition |
| 5 | Theme toggle knob slides and fills | Hover on C 000 card | Toggle track and knob | 160 ms | 0 ms | ease-out for colour; cubic-bezier(0.33, 1, 0.68, 1) for knob travel | Rendered capture on desktop; stylesheet transitions |
| 6 | Grid loader plus signs fade in a wave | Hover on C 014 card | 36 plus-sign cells | 300 ms | 0 ms to 300 ms in 30 ms steps by cell position | linear | Rendered capture in both viewports, two alternate iterations; stylesheet keyframes and delay classes |
| 7 | Compare slider split moves | Hover on C 009 card | Two clipped panels | 160 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture; stylesheet clip-path transition |
| 8 | Analog clock hands advance | Hover on C 001 card | Second hand one full turn, minute hand one step | 300 ms | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Stylesheet transform transition on the hands |
| 9 | Counter digits roll | Hover on C 002 card | Middle and last digit stacks | 120 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered capture on mobile; stylesheet transform transition |
| 10 | Loader ring rotates two turns | Hover on C 004 card | Circular ring | 600 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Rendered capture on mobile; stylesheet transform transition |
| 11 | Show More text expands, labels swap | Hover on C 011 card | Paragraph block and Read More/Read Less labels | 200 ms for height; 120 ms for label fade and shift | 0 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture on mobile; stylesheet max-height and opacity transitions |
| 12 | Text scramble flickers and settles | Hover on C 008 card | Letters of SCRAMBLE | 400 ms total, character swaps every 40 ms | 0 ms | not recorded (stepped swaps) | Script literals; letter colour and opacity transitions of 120 ms rendered on mobile |
| 13 | Newsletter field expands | Focus, or containing text | Header email field, about 40 px to 260 px wide on desktop | 160 ms for width; 100 ms for border and shadow | 0 ms | ease-out | Stylesheet transitions |
| 14 | Subscribe tooltip appears | Hover on newsletter field | Tooltip bubble | 140 ms | 0 ms | ease-out | Stylesheet opacity and transform transitions |
| 15 | Miniature modal dialog fades | Hover on C 006 card | Demo dialog and Open Modal button | 160 ms dialog; 120 ms button | 0 ms | ease-out | Stylesheet opacity transitions |
| 16 | Table rows reorder, sort arrow flips | Hover on C 010 card | Miniature table rows and arrow | 140 ms row colour; 120 ms arrow flip | 0 ms | ease-out | Stylesheet transitions; reorder itself is instant |
| 17 | Browser globe inverts | Hover on C 003 card | Globe placeholder filter | 120 ms to 160 ms | 0 ms | ease-out | Rendered capture on mobile; stylesheet filter transitions |
| 18 | Screen placeholders fade in | Hover on C 007, C 005, C 012 cards | Monitor, poster, and tablet screens | 120 ms | 0 ms | ease-out; tablet also shifts transform at 120 ms cubic-bezier(0.25, 0.1, 0.25, 1) | Rendered capture on mobile; stylesheet transitions |
| 19 | Filter sections swap | Pressing a filter button | Catalogue sections and titles | not recorded | not recorded | not recorded | Immediate show/hide; no timing measured |
| 20 | Info modal opens and closes | Pressing Info, Close, or backdrop | Modal dialog and backdrop | not recorded | not recorded | not recorded | No modal timing measured; appear and disappear instantly |
| 21 | Button and card press scale | Pressing | Buttons and cards scale to 0.97 | not recorded | not recorded | not recorded | Scale value measured in stylesheet; no transition recorded |

No other motion exists in this specification. There is no parallax, no marquee, no scroll-triggered reveal, no counting-up statistics beyond the wordmark digits, no page-transition effect, and no scroll-jacking. Cards rest fully visible from load; hover is the only trigger for thumbnail behaviour. Anything not listed above rests in its final state, and under reduced-motion preferences every transition above must settle at once.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 2835 px tall) and mobile 390 × 844 (about 16032 px tall) — with stylesheet steps at about 1024 px and 1840 px; intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the sticky header is one row of three columns (filters left, wordmark centred, newsletter and Info right) with about 40 px padding; the main column matches that padding; the grid auto-fits columns of at least 220 px with 40 px gaps, reaching eight columns beyond about 1840 px; sections are separated by about 80 px. The newsletter field sits in the header and expands in place.

At narrow widths (about 1024 px and below): header padding tightens to about 24 px sides; the header restacks into rows — wordmark centred on its own row, the three filter buttons as three equal columns beneath it, and the Info button full width below them. The newsletter field leaves the header and floats centred near the bottom of the viewport, above the scrolling catalogue, still expanding on focus. Main padding tightens to about 24 px. The grid columns shrink with the auto-fit minimum, reaching a single column of full-width square cards on a phone, which is why the mobile page is so tall. Card anatomy, footer text, and hover behaviour are unchanged; on touch devices the hover states simply may not fire, and every card must still read correctly at rest. The build may choose its own breakpoint values as long as no width breaks, overlaps, or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No hero section, headline, banner image, or introductory copy above the catalogue; the header and first section title are the top of the page.
- No prices, currency, buy buttons, cart, checkout, or purchase path anywhere, including inside the Info modal. The single "Buy" label exists only as artwork inside the C 006 miniature demo.
- No footer. The page ends after the last component card.
- No search, sort, pagination, or sidebar; the three filter buttons are the only catalogue controls.
- No product detail pages, editor canvas, or download controls; card links are inert.
- No consent or cookie banner of any kind, and no popup, toast, chat widget, or award badge. The Info modal is the only overlay.
- No colour anywhere; the palette is the seven measured greys, black, and white in both colour schemes.
- No embedded video, audio, map, or social feed; photographic thumbnails are labelled placeholder panels and component thumbnails are plain-shape demos.
- No marquee, parallax, scroll-jacking, or scroll-triggered reveals beyond §8A.
- No account area, login, or saved-items feature; the newsletter field is the only input.
- No real brand names, real product names, or real contact details anywhere; every name and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the digit flipper, the filter toggle, the newsletter field expansion state, the text scramble, and the Info modal. With scripting disabled, the header, wordmark reading 042SPLY, all three sections, and every card must still read correctly, and the modal content must remain reachable or gracefully absent without hiding catalogue content. Load no external fonts, images, scripts, or stylesheets. Use a generic monospace stack for all text. Use only the seven measured hex values; never write any other colour as hex. Render every photographic thumbnail as a labelled placeholder panel with an alternate-view placeholder for hover, and build the fifteen component thumbnails from plain shapes, borders, and text. Keep all copy, product codes, names, order, pinned first cards, and addresses exactly as written in this prompt. Support the dark colour scheme by swapping the same seven values as described. Honour reduced-motion preferences by settling everything immediately.

## Verify

Check the finished page against this list before calling it done:

- The page opens directly on the sticky header and the Layered Mockups section; there is no hero, loader, banner, or footer.
- The header shows Mockups, Models, and Components buttons left, the 042SPLY wordmark centred with digits settling on load, and the "@" newsletter field plus Info button right on desktop.
- Filtering works as a toggle: each button shows only its section with an "Only" title and inverted button style; pressing it again restores all three sections.
- Layered Mockups lists 15 cards in the exact code and name order given, M 015 first, every tag reading Preview.
- 3D Models lists 9 cards in the exact order given, M 005 first, every tag reading Customize.
- Site Builder Components lists 15 cards in the exact order given, C 000 first, each thumbnail a monochrome miniature demo matching its description, including the table rows and the Show More paragraph.
- Card hover darkens borders and name, cross-fades the tag, and swaps the thumbnail or plays the demo, all at the §8A timings; nothing lifts or shadows.
- The newsletter field expands on focus with the "Stay updated" placeholder and shows the Subscribe tooltip on hover; it posts only to a .example address.
- Info opens the archive modal with the six paragraphs, hello@042-supply.example, and the Read FAQs button; Close and backdrop click dismiss it; no prices or purchase path appear.
- Motion matches §8A exactly: 400 ms digit flipper with 0/50/100 ms delays, 120 ms hover fades and borders, 160 ms toggle and slider, 300 ms staggered grid fade, 600 ms loader ring; filter and modal changes are instant.
- At wide and narrow widths the layout behaves as described — three-column header and multi-column grid on desktop; stacked header, full-width filter row, floating newsletter field, and single-column cards on mobile — with no horizontal scrolling, overlap, or clipped text.
- The dark colour scheme swaps to near-black ground and white text using only the same seven hex values.
- No banner, popup, chat widget, embedded media, or external request exists anywhere on the page, and every address ends in .example.
