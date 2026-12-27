---
title: Meadowmere Botanics
sourceUrl: https://dixhectares.com
siteType: E-commerce
author: tole
tags: skincare, botanical, e-commerce, seasonal, editorial
---

# Meadowmere Botanics

## Role

You are a front-end developer and interaction designer rebuilding a single-page e-commerce homepage for a fictional luxury botanical skincare house. You work from this specification only: every colour, size, and timing below was measured from the reference homepage's own linked stylesheet, its inline styles, and a rendered capture of the live page, or is explicitly marked "not recorded". Never invent a duration, easing, or hex value to fill a gap; where this spec says "not recorded", choose a sensible default and do not present it as measured.

Evidence note: the homepage markup and its own linked stylesheet were retrieved and measured (palette, type, layout constants, and the CSS/HTML motion rows in §8A), and a rendered-motion CDP capture was completed on desktop (1440×900) and mobile (390×844) — 100 genuine desktop and 110 genuine mobile animation-started events after excluding one canceled event and two third-party popup animations per pass. The CDP-measured rows are in §8A; anything still marked "not recorded" was not observed in either pass.

## Goal

Produce one long, quiet, editorial homepage that sells seasonal, plant-based skincare grown on the brand's own estate and formulated in its own laboratory. The page opens with a full-viewport muted video hero, a three-line manifesto headline, and an oversized wordmark bleeding off the bottom edge. It then moves through a science manifesto, a featured lip balm, a year-round preparation trio, an autumn–winter targeted range, four customer testimonials, an "icons" bestseller band with press quotes, a spring–summer targeted range, a shop-by-concern index, a shop-by-category index, three estate/science story panels, and a newsletter footer over a looping estate film. The mood is calm, agricultural, and precise: cream and terracotta surfaces, hairline rules, tiny tracked-out uppercase labels, large light serif-italic accents, square corners everywhere, and slow, soft motion.

## Rules

- Fictionalise everything: the brand name above, all product names, people, prices, places, and copy in this spec are invented. Never use any real brand, domain, estate, publication, or person name anywhere in the build.
- All imagery and film is a labelled placeholder box (a coloured block with a caption naming what belongs there, e.g. "Placeholder: hands harvesting leaves at dawn"). No external image URLs, no stock photos, no logos, no real video files.
- Contact details, if shown, use `.example` addresses only (for example `hello@meadowmere.example`) and clearly fictional details.
- Do not replicate any award ribbon, review-widget chrome, chat widget, or other third-party overlay.
- Motion timings come only from the Motion Table (§8A). Anything marked "not recorded" gets a sensible default you choose, but must not be presented as measured.
- Respect `prefers-reduced-motion`: parallax, autoplay film, and scroll reveals are disabled or reduced to simple fades.
- Corners are square: the measured design uses border-radius 0 almost everywhere. Do not round cards, buttons, or image frames.
- The header is fixed and recolours itself to suit the section beneath it (white over the hero film, terracotta/ink over light sections).

# Replica Specification

## §1 Palette and type

Measured palette (only these hex values; do not add others):

- Terracotta — `#a85435` (primary brand colour: text accents, buttons, prices, rules, footer accents; also used at reduced opacity for hairlines)
- Cream — `#efe5d7` (warm panel background, hero divider, text on dark bands)
- Olive — `#545114` (secondary deep band / badge background)
- Clay — `#b8705d` (soft secondary accent, muted highlights)
- Ink — `#222222` (primary text colour)
- White — `#ffffff` (page background, product-card ground, text over film)

Type character (no proprietary font names): four voices are combined. (1) A heavy, wide, engraved-feeling grotesque used only in tiny tracked-out uppercase labels — measured label sizes 0.625rem–0.875rem with letter-spacing roughly 0.075rem–0.1925rem and line-height 0.875rem–1.25rem; product titles sit at 0.6875rem in this voice. (2) A light, elegant serif for large display headlines. (3) An italic serif for expressive accents, pull-quotes, and testimonial text. (4) An engraved roman serif for secondary headings and numerals. Body copy is small (0.75rem–1rem range, most commonly 0.875rem) with generous leading. Fluid display steps are viewport-based in the measured system: the largest display step is 24vw, headline steps are 8vw and 4vw, with fixed sub-steps of 20px, 18px, and 16px. Base font size is 16px and base line-height is 1 for display, opening up for body text. Weights run light 300, normal 400, medium 500, bold 700.

Layout constants measured from the stylesheet: a 60px base unit (30px small unit), page padding equal to the 60px unit on desktop, a 12-column grid with 30px gutters, and a desktop breakpoint at 1024px (with further steps at 1400px, 1680px, and 1900px). Hairline rules are 1px. Buttons and links are text-led with underline or background-size underline animations rather than filled pills.

## §2 Announcement bar, header, and menu

Above or integrated with the fixed header sits a slim announcement line in the tiny uppercase label voice, carrying rotating or static service messages in the spirit of "Standard delivery and returns offered" and "A gift pouch with orders over a threshold — discover". Exact rotation timing is not recorded.

The fixed header spans the full width. Left: a "Menu" toggle in the label voice. Centre or left-of-centre: the wordmark. Right: account/language affordances and a "Your basket" control. Over the hero film all header text and icon strokes are white; once the page scrolls into light sections the header switches to terracotta/ink (the measured implementation recolours via a per-section UI-colour signal, with colour transitions of 300ms ease-out-quart on icon strokes/fills). Opening the menu reveals a full overlay or large panel listing, in order: shop groupings (Cleansers & lotions, Serums, Creams, Eye contours, Lip care, All care), gift ideas, new arrivals, discovery sets, icons, seasonal essentials, a shop-by-concern list (dehydration, redness, uneven tone & enlarged pores, wrinkles & loss of firmness, dull tone, visible shine, dark spots & marks, dark circles & puffiness, dry chapped lips), then story links (The Land, The Science), gift card, about, contact, and FAQ. A language/country selector ("French / English — select your delivery country", fictionalised) sits in the menu or footer. Menu open/close animation timing is not recorded; keep it slow and soft, consistent with §8A.

A basket drawer exists in the reference (empty-state message "Your basket is empty", continue-shopping link, free standard delivery line, optional free personalised engraving with initials or a short message, promo-code field). Build the drawer shell and empty state; checkout itself is out of scope. Drawer timing is not recorded.

## §3 Hero — estate film, manifesto, giant wordmark

The hero fills the viewport height and clips its overflow. A full-bleed muted, looping, inline film (placeholder box: "Placeholder: slow estate film — vines, hands, morning light over fields") covers the frame with object-fit cover, under a soft readability gradient. The film layer parallaxes on scroll: measured scroll-linked translation from 0 to 300 (units as authored in the reference's scroll system) between the hero top hitting the viewport top and its bottom leaving the top. The hero container itself is sticky within its section.

Centred near the bottom, above the wordmark: a 1px cream hairline divider 11rem (w-44) wide, centred, with 1.5rem space below it, then the manifesto headline in white, centred, three stacked lines in the large display serif, invented copy in the spirit of: "Born on an exceptional estate. / Botanical care with proven efficacy. / Timed to the rhythm of the seasons." The text block sits offset from the bottom by the logo height plus 30px (50px on extra-large screens), spans 70% width on large screens, and is padded 1.5rem horizontally on small screens.

Across the very bottom edge, the brand wordmark is set as one enormous full-width line of lettering (an SVG-width wordmark, pointer-events none, z-index above the film), slightly cropped by the hero's bottom edge on large screens (negative bottom offset of a few px). It parallaxes gently on scroll, measured from 0 to 50 over the same hero scroll range. On load, a full-screen cream reveal overlay fades out (timing not recorded — see §8A) to unveil the hero.

## §4 Science manifesto

Directly under the hero, a light section: a large display headline in the spirit of "The high science of botanical care", followed by a supporting paragraph in the spirit of "Plants grown on our estate, formulas developed in our laboratory. Care that is 100% natural in origin, highly concentrated in botanical actives, with scientifically demonstrated efficacy." Keep the measure narrow, the type large and light, and the spacing generous (multiples of the 60px unit). Entrance motion follows the shared scroll-reveal pattern in §8A.

## §5 Featured product and year-round preparation

A featured-product band introduces a single hero product (invented: "First-Press Lip Balm") with a short line in the spirit of "Acclaimed from launch, back in limited quantities" and an "Order" call to action, beside a large placeholder image ("Placeholder: lip balm jar on stone, leaves behind").

Then a section headed in the spirit of "Prepare your skin, all year round" presents three products in a row (stacking or swiping on small screens): an invented cleansing balm ("Harvest Cleansing Balm — 2-in-1 make-up-removing balm · cleanses, nourishes, soothes — 150 ml"), a cleansing jelly ("Meadow Jelly Cleanser — natural-radiance cleansing jelly — 120 ml"), and an exfoliating lotion ("First-Thaw Exfoliant — PHA exfoliating lotion · smooths, evens, revives radiance — 150 ml"). Each card follows the shared product-card pattern in §6.

## §6 Product-card pattern and seasonal ranges

Every product card is square-cornered on white: a tall placeholder image ("Placeholder: product jar/bottle on cream ground"), the product name in the tiny uppercase label voice (0.6875rem), a one-line descriptor with benefits separated by "·", the size (ml or g), and the price in the label voice with wide tracking (0.1875rem). Invented prices in the measured range (roughly €75–€340) are fine. On hover, the card image scales to 1.05 over 500ms with a power2 in-out easing — this is the single most repeated interaction on the page (measured on 24 elements). Cards may sit in swipeable rails (the reference uses a slider with pagination on several rails; slide timing is not recorded).

Two seasonal ranges use this pattern:

- Autumn–winter targeted care (four products): an intensive lip treatment (12 g), a nourishing seasonal serum (40 ml), a rich fortifying seasonal cream (60 ml), and a revitalising eye concentrate (15 ml), each descriptor naming its benefits (hydration, soothing, protection / wrinkles, comfort, density / hydrate, re-densify, comfort / wrinkles, hydration, firmness).
- Spring–summer targeted care (three products): a duo set (serum + cream, 2 × 15 ml), a concentrated phytoactive emulsion serum (40 ml), and a quenching gel-cream (60 ml).

Section headings name the season plainly in the display serif; keep the ranges visually identical so the seasonal contrast comes from imagery placeholders and copy, not layout.

## §7 Testimonials, icons, and press

A four-up testimonial band: each entry is headed in the label voice in the spirit of "The cleansing balm, by [invented first name]" and quotes a short, warm, first-person review in the italic serif (make-up removal without aggression, comfort for dry lips, tolerance on sensitive skin, deeply nourished winter skin). Invent all names and quotes; keep each quote two to four sentences. No star ratings are required in this band.

An "Icons" band follows: heading in the spirit of "The Icons", a line such as "Discover the care our customers acclaim most", a "See the icons" link, and a rail of bestseller cards using the §6 pattern. Beneath or beside it, a press strip headed "The press talks about us" with three short pull-quotes in the italic serif, each attributed to an invented publication-style name, praising exceptional actives delivered at the right moment, clean natural formulation, and seasonal cures from estate-grown plants. Do not use any real publication name.

## §8 Shop-by-concern and shop-by-category indexes

Two typographic index sections, link-led and quiet:

- "Explore by your need": a list of concern links — dehydration, dull tone, redness, dark spots & marks, uneven tone & enlarged pores, wrinkles & loss of firmness, dark circles & puffiness, visible shine — closing with a "Find your care" call to action. Links use the underline/background-size hover treatment measured at 400ms ease.
- "All our care": category links — cleansers, make-up removers & lotions; face serums; face creams; eye contours; lip care.

Set these as large, light serif lines with hairline separators, or as a two-column label list; exact arrangement beyond the link sets is not recorded, so keep it editorial and sparse.

## §9 Estate and science story panels

Three story panels, each with a placeholder image or muted looping film still ("Placeholder: estate rows at golden hour", "Placeholder: laboratory glassware with leaves", "Placeholder: hands holding soil and seedlings"), a display headline, a short paragraph, and a "Learn more" link:

1. "Nourished by our land" — growing our own plants under regenerative agriculture on a family estate; an exceptional terroir, demanding cultivation, hand harvesting.
2. "Guided by the seasons" — skin's needs evolve with the seasons; an invented named approach (for example "Seasonal Skin Rhythm™"-style, but invent your own name) inspired by nature's cycles, formulas that accompany the skin through the year.
3. "Effective for the skin" — botanical power meets advanced science in an on-estate laboratory; highly concentrated formulas evaluated by instrumental tests and usage studies, for visible, measurable results.

Alternate image/text sides on desktop; stack on mobile. Two of the panels in the reference carry muted autoplaying looping films rather than stills; placeholder boxes are an acceptable substitute, labelled as film.

## §10 Newsletter and footer

The footer opens with a newsletter block: heading "Join the newsletter", a line in the spirit of "Receive new arrivals first, and exclusive benefits", an email field with a "Subscribe" action in the label voice, and a privacy-consent sentence with a privacy-policy link. Form behaviour beyond validation states is not recorded; do not wire it to any real service.

Below, footer link columns: about, FAQ, contact, gift card; terms of sale, privacy policy, legal notices, withdrawal/returns. A muted, looping, inline estate film (placeholder box: "Placeholder: footer estate film — rows receding to horizon") forms the footer's visual base or backdrop. Language/country selection appears here or in the menu (§2). Keep the footer on cream or terracotta with hairline separators and the tiny uppercase label voice for links.

## §8A Motion Table

Timings below are measured: rendered-capture (CDP) events first, then the homepage's own stylesheet, then script literals. "Not recorded" means no measured value was found — choose a default, do not claim it as measured.

| # | Trigger | Element | Effect | Duration | Easing | Source |
|---|---------|---------|--------|----------|--------|--------|
| 1 | Hover | Product-card image (24 instances) | Scale 1 → 1.05 | 500ms | cubic-bezier(0.645, 0.045, 0.355, 1) (power2 in-out) | CSS |
| 2 | Scroll | Hero film layer | Parallax translation 0 → 300 over hero scroll range | scroll-linked | linear (scrubbed) | HTML scroll attributes |
| 3 | Scroll | Giant hero wordmark | Parallax translation 0 → 50 over hero scroll range | scroll-linked | linear (scrubbed) | HTML scroll attributes |
| 4 | Section change | Header icons/text | Colour/stroke/fill recolour (white ↔ terracotta) | 300ms | cubic-bezier(0.25, 1, 0.5, 1) (ease-out-quart) | CSS |
| 5 | Hover | Text links (underline) | Background-size underline sweep | 400ms | ease | CSS |
| 6 | Scroll into view | Reveal elements (shared pattern) | Opacity 0 → 1, rise from translateY(30px) (half the 60px unit) to 0; stagger delays in 100ms steps, base delay 300ms for load reveals | 700ms for the rise (opacity + transform together) and 800ms for fade-only reveals, CDP-measured | cubic-bezier(0.33, 1, 0.68, 1) (out-cubic), CDP-measured | CDP + CSS |
| 7 | Load | Full-screen cream reveal overlay | Fade out | not recorded | not recorded | HTML/CSS presence only |
| 8 | Autoplay | Hero and story/footer films | Muted looping playback | loop (film length not recorded) | n/a | HTML |
| 9 | Swipe/drag | Product rails (slider with pagination) | Slide translation | not recorded | not recorded | HTML/CSS presence only |
| 10 | Click | Menu open/close, basket drawer | Panel/drawer reveal | not recorded | not recorded | live, unobserved |
| 11 | Hover | Buttons and misc. controls | Colour/background transitions (measured utility steps 300ms / 500ms / 700ms / 1000ms exist in the stylesheet) | 300–1000ms as authored per element | cubic-bezier(0.4, 0, 0.2, 1) default; out-cubic cubic-bezier(0.33, 1, 0.68, 1) also measured | CSS |

| 12 | Rendered capture (load/scroll/hover/click pass), desktop + mobile | Header icon paths and labels | Fill (21 per pass), colour (6 per pass) and stroke (3 per pass) recolour transitions | 300ms | cubic-bezier(0.25, 1, 0.5, 1) (ease-out-quart) | CDP |
| 13 | Scroll into view | Fade-reveal sections and sub-navigation links | Opacity transition | 800ms | cubic-bezier(0.33, 1, 0.68, 1) (out-cubic) | CDP |
| 14 | Scroll into view / load | Rise-reveal wrapper and staggered list items | Opacity + transform together; list items staggered with 900ms, 950ms, 1000ms and 1050ms delays | 700ms | cubic-bezier(0.33, 1, 0.68, 1) (out-cubic) | CDP |
| 15 | Rendered capture (scroll/hover pass) | Testimonial/press slider slides | Opacity transition (20 desktop, 18 mobile events) | 800ms | ease | CDP |
| 16 | Rendered capture (scroll/hover pass) | Decorative pattern edges | Background-position-x and background-position-y transitions (4 + 4 desktop, 16 + 16 mobile events) | 1000ms | cubic-bezier(0.645, 0.045, 0.355, 1) (power2 in-out) | CDP |
| 17 | Rendered capture (click pass) | Menu/panel blocks and fixed header backdrop | Panel block transform 1000ms; header backdrop transform 500ms; sub-navigation transform 500ms (mobile); visibility toggles 500–700ms | 500–1000ms as listed | cubic-bezier(0.4, 0, 0.2, 1); cubic-bezier(0.645, 0.045, 0.355, 1); cubic-bezier(0.215, 0.61, 0.355, 1); ease / out-cubic for visibility | CDP |
| 18 | Rendered capture (scroll/hover pass) | Cover image (desktop); card image and title (mobile) | Image transform 1000ms with 500ms delay (desktop, 1 event); image opacity 400ms and title opacity 300ms (mobile) | 300–1000ms as listed | cubic-bezier(0.215, 0.61, 0.355, 1) (desktop transform); cubic-bezier(0.25, 1, 0.5, 1) (mobile opacity) | CDP |
| 19 | Rendered capture | Footer country button; accordion panel | Button colour transition 250ms; panel visibility transition 500ms | 250ms / 500ms | ease | CDP |
| 20 | Rendered capture totals | Whole page, desktop and mobile | 100 genuine desktop and 110 genuine mobile animation-started events; excluded per pass: 1 canceled event and 2 third-party popup animations (350ms, not replicated). No consent control was clicked or hovered in either pass | as listed above | as listed above | CDP |

Global motion tokens measured in the stylesheet: base speed 300ms, slow speed 600ms, default easing power2-out cubic-bezier(0.215, 0.61, 0.355, 1); the full power-easing family is defined (power1/power2/power3 in/out/in-out). Smooth scrolling is present in the reference (a lenis-style scroller is referenced by the stylesheet); its exact parameters are not recorded.

## Responsive

Measured breakpoints: the design is authored mobile-first with the main desktop step at 1024px (126 measured rules), smaller steps at 600px and 768px, and large-display steps at 1400px, 1680px, 1900px, and 2600px. Below 1024px: the hero headline block is full-width with 1.5rem side padding (70% width on large screens), product rows become swipeable rails or single-column stacks, story panels stack image-over-text, and the giant wordmark remains full-width at the hero's bottom edge. Display type is viewport-fluid (8vw / 4vw steps), so headlines scale continuously rather than jumping. A rendered mobile pass (390×844) was captured for motion (see §8A); exact mobile arrangements for the testimonial band, press strip, and index sections were not separately verified beyond that — treat stacking order as: headline, image, copy, call to action. Touch targets for menu and basket controls must remain at least 44px.

## What does not exist

- No rounded corners, pill buttons, drop shadows, or gradient buttons — surfaces are flat and square.
- No star-rating widgets, review-platform chrome, chat bubbles, or pop-up offers in the build, whatever the reference loads.
- No real photography, film, logos, publication names, estate names, or person names — placeholders and invented copy only.
- No prices in any currency other than invented euro amounts in the measured range; no checkout, account, or payment flow.
- No dark mode, no theme toggle, no search overlay was measured on the homepage.

## Build

Build a single static page (semantic HTML, one stylesheet, small vanilla script) implementing §§2–10 in order: announcement/header/menu/basket shell, hero film placeholder with parallax and giant wordmark, science manifesto, featured product, preparation trio, autumn–winter range, testimonials, icons + press, spring–summer range, concern index, category index, three story panels, newsletter footer over a film placeholder. Use only the six hex values in §1, square corners, the 60px/30px spacing units, the 12-column desktop grid with 30px gutters, and the type voices described (substitute freely available serif/grotesque faces with the same character; never embed or name proprietary fonts). Implement scroll reveals with an IntersectionObserver matching §8A row 6, parallax with a scroll listener or CSS scroll-driven animation matching rows 2–3, and header recolouring per section matching row 4. All media are labelled placeholder boxes; all links are inert (`#`) except in-page anchors; the newsletter form validates locally and shows a thank-you state. Honour `prefers-reduced-motion` throughout.

## Verify

Check, in order: (1) only the six §1 hex values appear anywhere in the build; (2) no real brand, domain, product, estate, publication, or person name appears outside the sourceUrl in this spec's header — search the build for them; (3) every image/film is a labelled placeholder with no external URL; (4) contact details use `.example` only; (5) hero fills the viewport, wordmark bleeds off the bottom edge, film and wordmark parallax at different rates; (6) card images scale to 1.05 in 500ms on hover; header recolours between hero and light sections in 300ms; link underlines sweep in 400ms; (7) at 390px width nothing overflows horizontally, rails swipe or stack, and menu/basket targets are ≥44px; (8) with reduced motion enabled, parallax and autoplay stop and all content is visible without scrolling animations; (9) keyboard focus is visible on every link, button, and form field; (10) no third-party widget appears at any point.
