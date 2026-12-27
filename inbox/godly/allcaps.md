---
title: Uppercase Type Co.
sourceUrl: https://www.allcapstype.com/
siteType: Shopping & Retail
author: tole
tags: type-foundry, typeface-catalog, invert-theme, mega-menu, cart-drawer
---

# Uppercase Type Co.

## Role

You are a front-end developer building a one-page homepage for Uppercase Type Co., a fictional design practice dedicated to publishing typefaces. The page is a working shop window, not a brochure: a fixed small-type header with a wordmark, three drop-down menus, an Invert control and a Cart (0) control; a full-viewport hero showing one large specimen image or muted looping video placeholder for the newest family, with a small "out now" link beneath it; a catalogue grid of twelve typeface families, each presented as a centred small header line — family name, style count, sometimes "+ variable", and a magenta Buy pill — above a large specimen artwork placeholder; and a compact footer with a Newsletter button that reveals an email field, a Social link, a Privacy policy link, an email address and a copyright line. Pressing Invert swaps the whole page between a white ground with black text and a black ground with white text, including inverting the specimen artwork. Pressing Cart (0) opens a panel under the header saying the cart is empty. That is the whole page. Add nothing beyond it: no pricing table, no type tester, no blog, no testimonials, no search, no account area, and no second page — every link is an in-page anchor or a .example address and goes nowhere. All family names, copy and contact details in this prompt are fictional.

## Goal

One self-contained page that feels like a specimen sheet pinned to a wall: almost entirely black and white, one electric magenta used only for Buy pills and small interactive highlights, a pale pink-lilac secondary surface for panels, and a modern grotesque sans set mostly at small sizes so the specimen artwork does the shouting. The header and footer text is tiny and precise; the catalogue headers are centred; the artwork placeholders are huge, filling their grid cells edge to edge. Motion is restrained and measured: menus wipe open with a clip, the cart and mobile menu slide and fade, the newsletter strip rises from the footer, and a brief loading word flickers its letter case before the page appears. Every timing in §8A comes from rendered capture, measured stylesheet values, or script literals; anything not recorded there rests settled. All specimen artwork, photography and video are labelled placeholder panels. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, family names, copy and contact details in this prompt. No real brand, foundry, family, person or product name appears anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; greys are made only by lowering the opacity of black or white text.
- Type is described by character only. Do not name or load any proprietary font; use a generic modern grotesque sans stack.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax, marquees or reveals.
- Respect reduced-motion preferences: show everything settled at once, skip the loading flicker, and open menus, cart and newsletter instantly.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@uppercase-type.example and the newsletter form posts to a .example address.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: specimen artwork for the Freightline family, large letterforms".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The cart is empty and stays empty: Buy pills are inert .example links, the count stays Cart (0), and there is no checkout, quantity control or price anywhere.
- Keep the twelve families, their order, style counts and variable-font notes consistent wherever they repeat, including in the Typefaces menu.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: the default page ground, text on black, and the text inside Buy pills.
- Black #000000: the default text colour, the inverted page ground, and text on white in inverted mode.
- Near-black #171717: the secondary panel surface when the page is inverted, and the header backdrop tone in that mode.
- Pale pink-lilac #fbdfff: the secondary panel surface in the default mode, used behind the cart panel and similar quiet areas.
- Electric magenta #e508ff: the Buy pill ground and the single accent for interactive highlights and success states.
- Pale magenta #f8bbff: a soft companion to the accent, for quiet highlights on the secondary surface.
- Signal red #ff3131: reserved for error text only, for example an invalid newsletter address; it appears nowhere else.

No other colour appears. Secondary and muted text is black or white at about half opacity, and faint text at about one-third opacity, rather than a grey hex. Hover states are expressed by opacity, by swapping black and white, and by the magenta accent — never by new colours. Specimen artwork placeholders are black on white in the default mode and invert with the page.

Typography by character: a modern grotesque sans with a tall x-height, even stroke and slightly mechanical letterforms, used at regular weight (400), a slightly heavier text weight around 475 for catalogue headers, Buy pills and the loading word, and a medium weight around 600 only where emphasis is needed; italics exist in the same voice. Sizes are deliberately small: body and header text sits around 16 px at most, catalogue headers, menu items and footer text step down to about 12 px, and line height is tight, roughly 1.15 to 1.25 times the font size. Letter spacing is near normal, opening very slightly, about 0.013 em, on the small catalogue and pill text. Hierarchy comes from the enormous specimen artwork against the tiny labels, from black-versus-white ground changes, and from the magenta pills — never from large headlines. There is no display headline anywhere on the page; the wordmark is the same small size as the navigation.

Layout character: a 15 px outer gutter at the page edges and an 18 px inner gap between grid elements, square corners almost everywhere except the Buy pills, which are softly rounded, and no visible card borders, shadows or dividers around catalogue entries. Sections are separated by large vertical space rather than rules. The header is fixed, transparent over the hero, and gains a backdrop surface as menus or the cart open or the page scrolls. Favour specimen-sheet emptiness: labels centred above artwork, generous air between rows.

## Loading word

Before the page settles, a full-screen overlay in the page ground colour carries the wordmark letters spaced out at the top-left, in the small text size. While loading, each letter independently flips between lowercase and uppercase at random every 100 ms, so the word shimmers in mixed case; when loading completes the overlay disappears and the page is simply present. There is no progress bar, percentage or spinner in this state. Under reduced-motion preferences, skip the overlay entirely and show the page at once. If scripting is disabled, no overlay appears.

## Fixed header

The header is fixed across the top, full width, above everything else, with the 15 px outer gutter as side padding and small vertical padding. On desktop it is a four-part row: the wordmark "Uppercase" on the left, linking to the top of the page; the primary navigation next, reading "Typefaces", "Trials", "Licensing" and "Information"; a flexible empty middle; and the secondary controls on the right, an "Invert" button and a "Cart (0)" button. All header text is the small size, regular weight, in the current text colour, with no background bar visible over the hero. Hovering any header link or button that is not a Buy pill drops it to about half opacity; no timing for that fade was recorded, so it must feel immediate. Behind the header sits a backdrop layer whose height and background colour transition when a menu or the cart opens, giving the open panel a solid surface in the secondary tone while the rest of the page stays put (timing in §8A). The header never shrinks into a different layout on desktop, carries no search field, and has no call-to-action besides Buy pills in the catalogue.

## Drop-down menus

Three of the primary items open drop-down menus on hover or focus on desktop: "Typefaces", "Licensing" and "Information". "Trials" is a plain inert link with no menu. Each menu is a plain list of small links, left-aligned under its parent item, on the header backdrop surface, with no border, shadow or column headings. The menu does not fade in place: it wipes open with a clip that reveals it from the top while it settles downward into position and its opacity comes up; closing reverses the clip with a slower opacity fall (timings in §8A). Only one menu is open at a time, and opening the cart closes any menu.

The Typefaces menu lists the twelve fictional families in catalogue order: "Freightline" with a small "new" note beside it, "Rubberstamp", "Poster Grotesk", "Council", "Suffix", "Optic", "Outlaw", "Rhetoric Sans", "Rhetoric Serif", "Works Mono", "Works Grotesk" and "Junior". The Licensing menu lists two items: "Overview" and "Licence terms". The Information menu lists two items: "Engineered" and "About". Every menu item is an inert .example link. The "new" note is plain small text, not a coloured badge. No menu contains images, descriptions, prices or a featured panel.

## Invert control

The "Invert" button swaps the entire page between its two modes. In the default mode the ground is white, text is black, the secondary panel surface is pale pink-lilac, and specimen artwork reads black on white. In the inverted mode the ground is black, text is white, the secondary surface is near-black, and the specimen artwork placeholders invert so they read white on black. The magenta Buy pills stay magenta with white text in both modes, and the signal red stays reserved for errors. The swap itself is effectively instant: no cross-fade timing was recorded, and the header backdrop transition is suppressed during the change so colours do not smear. Pressing Invert again returns to the default mode. The hero artwork does not invert with the rest of the page; it keeps its own colours in both modes. The chosen mode does not need to persist across visits in this build.

## Cart panel

Pressing "Cart (0)" opens a panel directly beneath the header, spanning the width between the outer gutters, on the secondary surface. The panel wipes and slides open with a clip, a downward settle and a quick opacity rise (timings in §8A), and the header backdrop grows to cover it. Inside, centred, is a single line of small text: "Your cart is currently empty." There are no line items, no subtotal, no checkout button and no close icon; pressing "Cart (0)" again, or opening a menu, closes the panel with the reverse motion. The count in the button never changes, because Buy pills are inert. On mobile the cart opens inside the mobile menu area instead, with the same empty message and the same timing character.

## Hero

The hero fills the first viewport exactly: a full-bleed specimen image or muted looping video placeholder, labelled "Placeholder: full-screen specimen artwork for the newest family, oversized letterforms", covering the whole width and height with the artwork cropped to fill, centred. There is no headline, sub-headline, paragraph or button pair over it; the artwork is the entire statement, and the fixed header floats transparently above it. Directly beneath the hero, still within the first screen area, sits one small left-aligned link in the text colour: "out now: Freightline →", pointing to a .example address. That link is the only caption the hero gets. The hero artwork rests fully visible; no entrance timing, scroll cue, parallax or automatic rotation was recorded, so it must simply be present and still. Under reduced-motion preferences the placeholder is static, as it is in spirit at all times.

## Catalogue grid

Below the hero, the catalogue is a grid of the twelve families with no section heading, no filters, no sorting and no search. On wide screens it runs four columns, stepping down to three, then to auto-fitting columns of at least about 300 px, then about 250 px on narrow screens, with the 18 px inner gap horizontally and very large vertical gaps between rows — roughly a tenth of the viewport height or the large spacing step, so each family breathes like a page in a specimen book. The grid starts a comfortable distance below the "out now" link and ends well before the footer.

Each entry has exactly two parts. First, a centred header line in the small size: the family name as an inert .example link, then the style count such as "12 styles", then "+ variable" where the family has a variable font, then a magenta Buy pill with white text reading "Buy", linking to a .example address. The parts sit on one line with about one character of space between them, wrapping only if the column is too narrow. The family name and counts are regular to slightly-heavy weight; the Buy pill is the slightly-heavy weight with soft rounding and compact padding. Hovering a Buy pill swaps it to the current text colour as its ground with magenta text; no timing for that swap was recorded. Second, beneath the header line with a small gap, a large specimen artwork placeholder filling the column width, labelled for example "Placeholder: specimen artwork for the Freightline family, large letterforms", itself an inert .example link. Hovering the artwork drops it to about half opacity; no timing was recorded. There are no descriptions, prices, designer credits, release years or tags on any entry.

The twelve fictional families, in order, with their counts:

1. Freightline — 12 styles + variable — also the "new" family in the menu and the hero link.
2. Rubberstamp — 12 styles + variable.
3. Poster Grotesk — 6 styles + variable.
4. Council — 12 styles.
5. Suffix — 10 styles.
6. Optic — 6 styles.
7. Outlaw — 4 styles + variable.
8. Rhetoric Sans — 10 styles.
9. Rhetoric Serif — 10 styles.
10. Works Grotesk — 12 styles + variable.
11. Works Mono — 8 styles.
12. Junior — 12 styles.

Note the catalogue order places Works Grotesk before Works Mono, while the Typefaces menu lists Works Mono before Works Grotesk; keep both orders exactly as written here. Every other family keeps the same relative order in menu and grid.

## Footer and newsletter

The footer is a single compact row of small text between the outer gutters, sitting after a large gap below the catalogue, with no columns, sitemap, logo block or social icons. From the left: a "Newsletter" button; then a group with a "Social" link, a "Privacy policy" link and the email address "hello@uppercase-type.example" as a mail link to that .example address; and at the right end the copyright line "© 2026 Uppercase". All footer links except the email are inert .example addresses. On narrow screens the row wraps and stacks without changing its contents or order.

Pressing "Newsletter" reveals a strip that rises from behind the footer row: a full-width band in the page ground colour containing one email input and a send control marked "→". The strip slides up and fades in (timings in §8A); pressing "Newsletter" again slides it back down and fades it out. The input has no visible label beyond its placeholder character, and the form posts to a .example address. No success message, confirmation state or validation copy is specified, except that an invalid address may be shown in the signal red; do not invent further form states. The newsletter strip never appears on its own and is not a popup.

## §8A Motion Table

Motion is specified exactly where it was measured. Rendered captures at desktop 1440 × 900 and mobile 390 × 844 loaded the full page (about 2830 px tall on desktop, 4568 px on mobile) and recorded 21 genuine started animations on desktop and 6 on mobile, with no artifacts to exclude. The dominant rendered family was the drop-down menu clip, top and opacity transition at 300 ms ease, repeated across the three menus as they opened and closed under hover; the header backdrop height and background transitions also rendered, at about 300 ms ease. On mobile, the header background transition and the mobile menu inner transform, opacity and bottom transitions rendered at 300 ms ease. Script literals supply the loading-word case flicker; measured stylesheet values supply the cart, newsletter and menu-closing timings. Rows state only what those sources support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Loading word letters flip case at random | While the page loads | Each letter of the wordmark overlay, independently lowercase or uppercase | flips every 100 ms until load completes | 0 ms | not recorded (discrete flip) | Script literals |
| 2 | Drop-down menu wipes open | Hover or focus on Typefaces, Licensing or Information | Menu clip reveals downward, menu settles to below its parent, opacity rises | 300 ms | 0 ms | ease | Rendered capture, dominant family on desktop; measured stylesheet values |
| 3 | Drop-down menu closes | Hover or focus leaves | Menu clip collapses upward and menu lifts away | clip and position 300 ms; opacity 600 ms | 0 ms | ease | Measured stylesheet values |
| 4 | Header backdrop grows and colours | Menu or cart opens or closes; page scrolls | Backdrop height and background colour behind header and open panel | 300 ms | 0 ms | ease | Rendered capture both viewports; measured stylesheet values |
| 5 | Navigation container settles | Menu state changes | Primary navigation opacity and transform | opacity 100 ms; transform 300 ms | 0 ms | ease | Measured stylesheet values |
| 6 | Cart panel opens and closes | Pressing Cart (0), or opening a menu | Panel clip reveals, panel settles downward, opacity rises; reverse on close | clip and transform 300 ms; opacity 100 ms | 0 ms | ease | Measured stylesheet values |
| 7 | Mobile menu opens and closes | Pressing the mobile menu control | Menu inner transform and opacity; menu bottom edge | 300 ms | 0 ms | ease | Rendered capture on mobile; measured stylesheet values |
| 8 | Newsletter strip rises and sinks | Pressing Newsletter in the footer | Strip translates up from behind the footer row and fades in; reverse on second press | transform 300 ms; opacity 100 ms | 0 ms | linear for opacity; ease for transform | Measured stylesheet values |
| 9 | Header link hover fade | Hover | Header link or button drops to about half opacity | not recorded | 0 ms | not recorded | Measured stylesheet values; no transition recorded |
| 10 | Specimen artwork hover fade | Hover | Catalogue artwork drops to about half opacity | not recorded | 0 ms | not recorded | Measured stylesheet values; no transition recorded |
| 11 | Buy pill hover swap | Hover | Pill ground becomes text colour, pill text becomes magenta | not recorded | 0 ms | not recorded | Measured stylesheet values; no transition recorded |
| 12 | Invert mode swap | Pressing Invert | Whole page ground, text, secondary surface and specimen artwork invert; hero artwork unchanged | not recorded (effectively instant) | 0 ms | not recorded | Script literals; backdrop transition suppressed during swap |
| 13 | Hero entrance or rotation | Page load | Hero artwork placeholder | not recorded | not recorded | not recorded | No timing measured; hero rests visible and still |
| 14 | Catalogue entry reveal on scroll | Scrolling | Catalogue headers and artwork | not recorded | not recorded | not recorded | No timing measured; entries rest visible |

No other motion exists in this specification. There is no parallax, no marquee, no counting-up statistics, no page-transition effect, no scroll-jacking and no automatic hero rotation. Anything not listed rests in its final state, and under reduced-motion preferences every row above must settle at once, with the loading flicker skipped entirely.

## Responsive

Responsive behaviour is verified at the two captured ends — desktop 1440 × 900 (about 2830 px tall) and mobile 390 × 844 (about 4568 px tall) — with measured stylesheet steps at about 375, 576, 720, 768, 992, 1280, 1490, 1912 and 2200 px, plus hover-capability steps that separate pointer devices from touch. Intermediate widths were not screenshot-inspected, so only the ends and the measured steps are specified.

At wide widths: the header is the four-part row with drop-down menus on hover, the catalogue runs four columns and then three as width narrows, the hero fills the viewport, and the footer is one row. At narrow widths: the primary navigation collapses behind a single small menu control at the left of the header, while Invert and Cart (0) remain visible at the right; pressing the control opens a mobile menu beneath the header containing the same navigation items and menus as stacked lists, and the cart opens within that same area. The catalogue becomes auto-fitting columns of at least about 250 px, effectively one family per row on a phone, with the same centred header line and full-width artwork, and the vertical gaps stay generous. The hero still fills the viewport, the "out now" link still sits beneath it, and the footer wraps into stacked lines with the newsletter strip rising above it. Touch devices get no hover fades; menus open by press instead. The build may choose its own breakpoint values within the measured steps as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No prices, licence tiers, bundle offers or checkout anywhere; Buy pills are inert and the cart is always empty.
- No type tester, glyph grid, character set table or specimen download on this page.
- No blog, news list, journal, team grid, testimonial or client-logo wall.
- No search box, filter bar, sorting control, account area or login.
- No consent or cookie banner of any kind, and no popup, toast, chat widget or award badge.
- No embedded real artwork, photography, video, audio, map or social feed; every image is a labelled placeholder panel.
- No colour beyond the seven measured values; muted text is opacity, not a grey.
- No second page: family, trials, licensing, information, social and privacy links are inert anchors or .example addresses.
- No newsletter success message or validation copy beyond a possible signal-red error state.
- No real brand, foundry, family, person or contact details anywhere; every name is the fictional one given here and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the loading-word flicker, the drop-down and mobile menus, the Invert swap, the cart panel and the newsletter strip. With scripting disabled, the header with its navigation listed plainly, the hero placeholder and "out now" link, all twelve catalogue entries, the empty-cart message reachable in place, the newsletter input and the footer must still read correctly in the default white mode. Load no external fonts, images, scripts or stylesheets. Use a generic modern grotesque sans stack. Use only the seven measured hex values; never write any other colour as hex. Render every specimen, photograph and video as a labelled placeholder panel. Keep all copy, family order, style counts, variable notes and addresses exactly as written. Honour reduced-motion preferences by settling everything immediately and skipping the loading overlay.

## Verify

Check the finished page against this list before calling it done:

- The page opens, after at most a brief mixed-case loading word, on the fixed small-type header over the full-viewport hero placeholder, with the "out now: Freightline →" link beneath it and no banner, badge or popup.
- Typefaces, Licensing and Information wipe open as drop-down menus at the §8A timings, listing exactly the items specified, with "new" beside Freightline; Trials has no menu.
- Invert swaps white-on-black and black-on-white across the whole page including specimen artwork, leaves the hero artwork and magenta pills unchanged, and swaps back on a second press.
- Cart (0) opens the panel reading "Your cart is currently empty." and closes again; the count never changes and no price or checkout exists.
- The catalogue shows the twelve fictional families in order, each with its centred name, style count, variable note where specified, magenta Buy pill and large labelled specimen placeholder, in four columns on wide screens and one per row on a phone.
- Buy pills swap to text-colour ground with magenta text on hover, and specimen artwork fades to half opacity on hover, with no invented timing.
- The footer row carries Newsletter, Social, Privacy policy, hello@uppercase-type.example and "© 2026 Uppercase", and Newsletter raises and lowers the email strip at the §8A timings.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling, overlap or clipped text, the mobile menu and cart work by press, and reduced motion settles everything with no loading flicker.
- No external request, embedded media, consent banner or real name exists anywhere, and every address ends in .example.
