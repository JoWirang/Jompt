---
title: Emerald Grove Press — Cold-Pressed Orchard Oil
sourceUrl: https://www.avoca.store/
siteType: E-commerce
author: tole
tags: e-commerce, product landing, food, one page, marquee
---

# Emerald Grove Press — Cold-Pressed Orchard Oil

## Role

You are a front-end developer building a single-page commerce site for Emerald Grove Press, a fictional small-batch maker of cold-pressed green orchard-fruit oil. The page is a calm, premium, editorial product page: a scrolling announcement ribbon, a quiet header, a large centred hero statement, a farm story split, one featured product with a full buy box, a row of promises, four short brand chapters, a full-width closing banner, a frequently-asked-questions accordion, and a deep-green footer with a newsletter field. Everything on the page is fictional — the brand, the fruit, the places, the prices, the people, and every line of copy. Media is never real photography: every image is a labelled placeholder box with a flat palette fill and a caption describing what the photograph would show.

## Goal

Recreate the layout, rhythm, colour blocking, typography character, and measured motion of a premium single-product food page, so a visitor can read the story top to bottom and reach a complete, believable buy box without leaving the page. The page should feel unhurried and natural: cream and deep green bands alternate, sage and bronze act as quiet accents, corners stay essentially square, and motion is limited to a slow announcement marquee, gentle scroll-triggered rises and fades, and small, fast hover transitions. Nothing flashes, bounces, or loops for attention except the announcement ribbon.

## Rules

- One page only. No cart drawer logic, no checkout, no account pages, no search results page, no blog index — those destinations may appear as inert text links, but they are not built.
- All copy is invented for Emerald Grove Press. Never use a real brand name, real farm, real city, real price, or real testimonial.
- Media is labelled placeholder boxes only: flat fills drawn from the palette below, each with a small caption such as "Photograph: green fruit halved on a linen cloth". No stock photos, no external image URLs, no generated imagery.
- No cookie banner, consent bar, pop-up, chat widget, or newsletter modal is replicated anywhere on the page.
- Email addresses and links, where shown, use the `.example` domain only, for example `hello@emeraldgrove.example`.
- Motion timings come only from the measured values in the motion table. Where a behaviour was not measured, write "not recorded" in your notes and use a plain, instant state change rather than inventing a duration.
- Buttons, inputs, cards, and media frames have square corners (0px radius). Only small circular badges, dots, and icon discs may be fully round.
- Keep the page fully readable with JavaScript disabled: the accordion answers, the buy box, and all copy must exist in the initial markup.

## Replica Specification

The page is a single vertical column of full-width bands. Content inside each band sits in a centred container with a maximum width of about 1600px and generous side padding (roughly 50px on desktop, 15px on small screens). Bands alternate between the cream ground and the deep-green ground, with one sage-tinted chapter band. Vertical padding per band is generous — roughly 60–100px on desktop, tightening to about 40px on mobile. The overall impression is a printed label brought to the web: serif display headlines, a sturdy sans for everything functional, uppercase micro-labels with wide letter-spacing, and thin hairline rules separating rows.

Order of bands, top to bottom:

1. Announcement marquee ribbon (deep green).
2. Header with logo left, navigation centre-left, account and basket icons right.
3. Hero statement band (cream) with an oversized serif headline, a short paragraph, and one solid button.
4. Farm-to-table split: placeholder photograph one side, heading and two short paragraphs the other.
5. Featured product band: media gallery left with thumbnail strip, buy box right.
6. Promise band: centred heading over a row of short promise columns.
7. Four brand chapters (roots, essence, quality, sustainability) as alternating image-and-text rows or a two-by-two grid.
8. Full-width closing banner with a single centred serif line over a placeholder photograph.
9. Frequently asked questions accordion, seven questions.
10. Footer (deep green): company blurb, quick links, social links, newsletter signup, legal line.

## §1 Palette and type

Measured colours — use only these seven values, plus tints made by opacity over them:

- Deep grove green `#173a2b` — announcement ribbon, footer ground, primary buttons, headings on cream.
- Warm cream `#f7f5e2` — main page ground and text on green.
- Sage `#9eae7b` — secondary band tint, benefit icons, hover accents, placeholder fills.
- Bronze tan `#9d8566` — eyebrows, hairlines on cream, small labels, price accents.
- Pale sand `#e4dfc6` — card fills, accordion ground, thumbnail placeholder fill.
- White `#ffffff` — buy-box card, input fields, text on the darkest areas.
- Black `#000000` — body text at reduced opacity, fine print, icon strokes.

Type character, described rather than named: display headlines use an elegant, high-contrast serif with soft bracketed serifs and a slightly old-style warmth, set large (roughly 40–62px on desktop, scaling down toward 30px on mobile), weight around 400, line-height near 1.1, sentence case, never letterspaced. Body and interface text use a sturdy, neutral grotesque sans with open apertures, weight 500 for most text and up to 800 for prices and button labels. Body size sits around 14–16px with line-height near 1.5; small print and captions around 12–13px. Eyebrows and micro-labels are the same sans at about 12px, uppercase, letterspaced by roughly 0.12em, in bronze or sage. Navigation links are about 14–16px sans, sentence case. Prices are sans, weight 700–800, around 18px.

Geometry: square corners everywhere (0px radius on buttons, inputs, cards, media). Hairline borders are 1px in bronze or black at low opacity. Buttons are rectangular with padding near 14px vertical and 32px horizontal. Inputs match button height so the newsletter field and its button align as one unit. Circular elements are limited to benefit-icon discs, gallery dots, and the quantity stepper's round hit areas if drawn as discs.

## Announcement marquee

A slim deep-green ribbon, about 38–44px tall, pinned at the very top of the page above the header. Inside it, two short announcement messages repeat in a continuous horizontal marquee travelling leftward: "Complimentary shipping and a canvas tote on orders over $60 — add the tote at checkout" and "We now accept international card payments". The text is cream, sans, about 13–14px, sentence case, separated by generous gaps, and the sequence is duplicated enough times that the loop never shows a seam or an empty stretch at any viewport width. The marquee moves at a constant linear speed with no easing, no pause on hover that was measured, and no controls, arrows, or close button. It is decorative repetition of the same two messages; screen-reader text should present each message once.

## Header

Directly under the ribbon, on the cream ground, a header row about 80–100px tall. Left: the wordmark "Emerald Grove Press" in the serif display face, deep green, around 24–28px, possibly over two lines on narrow screens ("Emerald Grove" over "Press" is acceptable). Centre-left: a horizontal navigation list in sans — "Buy Now", "Orchard Spray", "Canvas Tote", "The Grove Bundle", "Brass Pourer", "Duo Bundle", "Spritz and Sizzle Bundle" — each an inert link. Right: a "Log in" text link, two small social icons, and a basket icon with the word "Cart" or a count badge. The header is not sticky in any way that was measured; it simply sits at the top of the document. On mobile the navigation collapses behind a hamburger icon at the left, the wordmark centres, and the basket icon stays at the right; tapping the hamburger opens a drawer listing the same links stacked vertically with hairlines between them, plus the login link at the foot of the drawer.

## Hero statement

A cream band with very generous vertical padding. Centred in the container: a small bronze eyebrow, "Cold-pressed · Single grove · Small batch", then the oversized serif headline across two or three lines: "Premium orchard oil from the sun-warmed groves of Valle Verde". Beneath it, a centred paragraph of two or three lines, maximum width near 640px: "We set out following the richness of the grove itself — the deep green colour, the quiet nuttiness, the way one spoonful finishes a dish. This is our celebration of purity, flavour, and well-being." Below the paragraph, one solid deep-green rectangular button with cream text, "Buy Now", scrolling to the featured product band. No hero photograph, no carousel, no badges row: the type itself is the hero. The whole block rises and fades in on load using the measured scroll-trigger motion described in the motion table.

## Farm to table

A two-column split on cream, roughly half and half with a wide gutter. One side is a tall placeholder photograph box (portrait ratio, about 4:5) filled in sage with the caption "Photograph: hands sorting green fruit into wooden crates". The other side carries a bronze eyebrow "From grove to table", a serif heading "Farm to Table", and two short paragraphs: the fruit is grown on one fictional hillside grove in Valle Verde and bottled in small runs near the fictional harbour town of Port Sable; only pure, unrefined oil is pressed, the fruit is hand-sorted and never over-processed, giving a deep emerald oil; the aim is maximum nutritional value with minimal environmental impact. A small text link "Read our story" with an underline sits under the paragraphs. On mobile the photograph stacks above the text, full width.

## Featured product and buy box

The commercial centre of the page, on white or the palest sand. Left column: a large square placeholder photograph ("Photograph: a tall green glass bottle with a cream label beside halved fruit"), with a strip of four smaller square thumbnails beneath it, each a labelled placeholder in alternating sage, sand, and cream fills. Selecting a thumbnail swaps the main placeholder's caption and fill; the swap itself has no measured transition, so make it instant. A small "Sale" pill may sit on the main image's corner — rectangular, deep green, cream text, about 12px uppercase.

Right column, the buy box, top to bottom:

- Bronze eyebrow: "Emerald Grove Press".
- Serif product title, about 36–44px: "Emerald Grove Extra Virgin Orchard Oil".
- Price row: "$24.00" in bold sans, with a muted compare-at price "$30.00" struck through beside it, and a small line "Tax included. Shipping calculated at checkout."
- A row of six benefit items, each a small sage disc with a simple line icon and a two-word label under or beside it: "Heart Health", "High Smoke Point", "Rich in Vitamins", "Weight Balance", "Anti Inflammatory", "Omega Boost". Three across on desktop, wrapping to two rows; two across on mobile.
- A short description of three or four lines: a versatile, healthy oil, cold-pressed from a single grove's fruit, mild and slightly nutty, rich in monounsaturated fats and antioxidants, suited to salads, frying, roasting, and grilling.
- Size selector labelled "Size": three rectangular option pills — "200 ml", "500 ml", "100 ml" — square-cornered, hairline bronze borders, the selected one filled deep green with cream text. One size may be shown unavailable with a diagonal strike and muted text.
- Quantity stepper: a bordered rectangle split into minus button, centred number, plus button.
- A full-width solid deep-green "Add to cart" button, cream text, bold sans, about 16px. Beneath it, a full-width outlined button "Buy it now" in deep green on white.
- A small reassurance line with three short items separated by dots: "Ships in 48 hours · Carbon-neutral packaging · 30-day returns".

The buy box is static commerce theatre: adding to cart may show a brief confirmation line, but no real basket, totals, or checkout are built.

## Promise band

A sage-tinted or cream band with a centred serif heading, "Here's our promise to you", and one centred paragraph beneath it, maximum width near 760px: the fruit is handpicked from groves farmed by generations of the fictional Marín family; whether the reader cooks every night or uses the oil on skin and hair, it is made to fit both rituals. Under the paragraph, three promise columns with small sage icon discs: "Handpicked fruit", "Cold-pressed within a day", "Tested every batch", each with one sentence of supporting copy. Columns stack on mobile.

## Brand chapters

Four short chapters presented as alternating image-and-text rows (or a two-by-two grid on wide screens), each with a placeholder photograph, a serif heading, and two or three lines of copy:

1. "Our Roots" — the label began with a simple realisation about the benefits of the green fruit and a wish to share them; placeholder caption "Photograph: old grove rows at golden hour".
2. "The Essence of Orchard Oil" — the oil as "liquid gold", rich in antioxidants and omega 3, 6, and 9; caption "Photograph: oil being poured in a thin golden stream".
3. "Quality Assurance" — knowing what goes into food matters, so every batch is rigorously tested and carefully extracted; caption "Photograph: glass vials of green oil on a lab bench".
4. "Sustainability Matters" — small batches, sustainably grown fruit, carbon-neutral packaging; caption "Photograph: recycled cardboard packaging and twine".

Rows alternate direction on desktop so the eye zigzags; on mobile each photograph sits above its text. Headings are serif around 28–34px in deep green; body copy is 15–16px sans.

## Closing banner

A full-width band, roughly 420–520px tall on desktop, filled with a deep-green placeholder photograph ("Photograph: a long table under grove trees set for lunch") darkened by a deep-green overlay at partial opacity. Centred over it: a bronze eyebrow "Only the best is good enough", a large cream serif line, "Only the best is good enough", and one paragraph of cream text: good nutrition should never be a compromise, and this is guilt-free cooking for every day. A cream rectangular button "Shop the oil" with deep-green text sits beneath. On mobile the band shortens, the headline wraps to three lines, and the button stays full-width within the padding.

## Frequently asked questions

A cream band with a centred or left-aligned serif heading, "Frequently Asked Questions", followed by seven accordion rows separated by hairlines. Each row is a button with the question in 16–18px sans, weight 500–700, deep green, and a plus/minus or chevron marker at the right. Answers are 15px sans paragraphs, maximum width near 760px. Only one answer needs to be open at a time; the first may start open. The seven fictional questions and answer themes:

1. "What is orchard oil?" — pressed from the pulp of the green fruit, mild flavour, high smoke point, plant based and gluten free.
2. "What is the smoke point? Is it suitable for high-heat cooking?" — around 190–204°C, fine for frying, sautéing, and grilling.
3. "Is orchard oil healthy?" — generally yes, with a sensible note to consult a clinician for personal conditions.
4. "What are the health benefits?" — monounsaturated fats, vitamins E and K, support for heart health and nutrient absorption.
5. "How should I store it?" — cool, dark place, away from direct sunlight, cap sealed.
6. "Can I use it for skin or hair?" — yes, moisturising; a few spoonfuls warmed for a scalp treatment.
7. "What if I have a fruit allergy?" — consult a healthcare professional before use.

Accordion opening was not measured with a distinct duration, so either use the measured 200ms ease transform/visibility pattern from the motion table or switch instantly; do not invent a spring or bounce.

## Footer

A deep-green band with cream text, four columns on desktop. First column: the wordmark, then a short fictional company block — "Emerald Grove Press Ltd., 14 Grove Lane, Port Sable", a customer-care line, and the contact email `hello@emeraldgrove.example`. Second column, headed "Quick Links": Shipping Policy, Refund Policy, Privacy Policy, Terms of Service, Contact Us, Find Us in Town, Journal — all inert links. Third column, headed "Let's Connect": two social icon links with text labels. Fourth column, headed "Subscribe": one line, "Subscribe for grove updates and seasonal discounts", an email input with placeholder "Email" joined to a cream rectangular button, and a small privacy note. Below the columns, a hairline, then a legal row: "© 2026 Emerald Grove Press" on the left and payment-method text marks on the right, drawn as small bordered rectangles with generic labels. On mobile the columns stack in the same order, headings stay, and the newsletter input and button remain side by side or stack full-width.

## §8A Motion Table

Measured motion only. Evidence priority: rendered capture first, then measured stylesheet values, then script literals. No live browser session was available for manual observation, so anything not captured or measured is "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Delay / notes |
|---|---|---|---|---|---|
| Page load, continuous | Announcement ribbon track | Marquee translating left by one full copy width, looping | 30000ms | linear | Two message copies; a second slower marquee instance measured at 50000ms linear |
| Scroll into view | Section blocks, headings, cards | Rise from 20px below while fading from near-transparent to opaque | 600ms | cubic-bezier(0, 0, 0.3, 1) in the stylesheet; rendered capture reports the effect easing as linear | Stagger delay in 75ms steps per item order (0ms, 75ms, 150ms, 225ms, 300ms observed) |
| Scroll into view | Section blocks | Fade only, opacity from near-transparent to opaque | 600ms | cubic-bezier(0, 0, 0.3, 1) in the stylesheet | Same stagger pattern as the rise |
| Hover / focus | Buttons, cards, thumbnails | Box-shadow and border-colour change | 100ms | ease | Fast, subtle; no lift distance was measured |
| Interaction | Drawer / modal surfaces | Transform and visibility toggle | 200ms | ease | Opacity companion measured at 150ms ease |
| Hover | Menu and link underlines | Colour and underline-thickness change | 100ms | ease | Measured in stylesheet variables |
| Load | Announcement ribbon items | Slide-in of the ribbon content | 250ms | ease | Stylesheet variable for the announcement bar |
| Ambient (stylesheet only) | Banner imagery, if enabled | Slow orbital drift with slight scale | 30000ms | linear, infinite | Present in stylesheet; not confirmed rendered on this page, so treat as optional |
| — | Gallery thumbnail swap, accordion height, quantity stepper, sticky header behaviour | Not recorded | not recorded | not recorded | Use instant state changes |

Stylesheet duration scale measured for reference: 100ms (short), 200ms (default), 300ms (medium), 500ms (long), 600ms (extra long), 750ms (extra longer), 3000ms (extended, used for slow hover transforms in the stylesheet), with `ease` as the dominant easing and one slow-out curve, cubic-bezier(0, 0, 0.3, 1), for entrances. Loading spinners and checkout skeleton shimmer exist in the source styles but are artefacts, not page motion, and are not replicated. Respect `prefers-reduced-motion` by disabling the marquee travel and the scroll-triggered rises, showing all content in its final state.

## Responsive

Breakpoints measured in the stylesheet cluster at 750px and 990px, with minor steps near 768px and 1200px. Above 990px: full navigation visible, product gallery and buy box side by side, chapters alternating, footer in four columns, container capped near 1600px. Between 750px and 990px: navigation may compress or collapse, the product split narrows, benefit items wrap three-across, footer columns pair up two by two. Below 750px (verified in a 390×844 rendered capture): hamburger header with centred wordmark, hero headline near 30–34px, every split stacks with media above text, thumbnails remain a four-across strip, size pills wrap, the add-to-cart button is full width, promise and chapter columns stack, the closing banner shortens, accordion rows stay full width with comfortable tap targets, and footer columns stack. The announcement marquee keeps travelling at the same measured durations on mobile. Page height on mobile is long — roughly 8800px in capture — which is expected for this stacked editorial layout; do not compress bands to shorten it.

## What does not exist

- No real photography, video, or external media of any kind — placeholder boxes only.
- No working cart, checkout, payment, account, login, search, or order tracking.
- No product catalogue grid, collection pages, blog, recipes, reviews, star ratings, or testimonial carousel.
- No cookie or consent banner, pop-up, exit-intent modal, chat widget, or sticky buy bar.
- No countdown timer, stock counter, or urgency messaging.
- No dark-mode toggle, language switcher, or currency converter.
- No parallax scrolling, scroll-jacking, pinned sequences, or cursor effects; none were measured.
- No rounded cards, pill buttons, drop-shadow-heavy surfaces, or gradients beyond a flat overlay on the closing banner.

## Build

Build one self-contained page (semantic HTML, one stylesheet, a small script for the accordion, mobile drawer, thumbnail swap, and scroll-triggered entrances via IntersectionObserver). Structure: announcement ribbon, header, main with hero, farm split, product, promise, chapters, closing banner, and FAQ sections, then footer. Use the seven measured colours only; derive tints with opacity. Square corners throughout. Placeholder media are `figure` elements with flat palette fills, a fixed aspect ratio, and a visible caption. The marquee is two duplicated lists inside an overflow-hidden track animated with a linear keyframe translation. Scroll-triggered blocks start at opacity near zero and translated 20px down, then animate to rest over 600ms with the slow-out curve and a 75ms-per-item stagger when they enter the viewport; without JavaScript or with reduced motion, they render in final state. Keep total page weight light: no webfont dependency is required — a local serif stack for display and a local grotesque sans stack for interface text, matched by character as described, are acceptable.

## Verify

- The seven palette hex values are the only colours used, apart from opacity tints of them.
- Corners are square on buttons, inputs, cards, pills, and media; only icon discs are round.
- The marquee loops seamlessly at 30000ms linear (second instance 50000ms) with both messages present and no visible seam.
- Scroll-triggered rises and fades run 600ms with 75ms stagger steps; hover shadow/border changes run 100ms ease; drawer transform runs 200ms ease.
- No invented durations: thumbnail swap, accordion, and stepper are instant or use only the measured values above.
- At 1440×900 the product split, chapters, and four-column footer hold; at 390×844 everything stacks, the hamburger drawer opens, and nothing overflows horizontally.
- All copy is fictional, all media are labelled placeholders, emails use `.example`, and there is no consent banner, pop-up, or chat widget anywhere.
- With JavaScript disabled and with reduced motion enabled, every section, answer, and the full buy box remain readable in final state.
