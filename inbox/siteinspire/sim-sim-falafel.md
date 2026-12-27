---
title: Sesame Mesa — A Chickpea Kitchen in Full Colour
sourceUrl: https://simsim.fouroom.co/
siteType: Food & Drink
author: agot
tags: restaurant, menu, section-snap, bold-colour, single-page
---

# Sesame Mesa — A Chickpea Kitchen in Full Colour

## Role

You are a front-end engineer rebuilding a tiny, joyful restaurant menu site as a full-screen, section-by-section scrolling page. Every colour, type size, timing and easing in this specification was measured from the reference implementation's stylesheets, its inline configuration script, or a rendered browser capture, and each motion row is labelled with its source. The site is deliberately small: seven full-viewport sections, four dishes, a drinks list, and a contact block. Your job is fidelity to that smallness — bold flat colour, oversized condensed type, numbered dishes, and one decisive scroll gesture that snaps from section to section. Do not grow it into a booking platform, an ordering system, or a story-driven brand site.

## Goal

A visitor lands on a two-by-two grid of saturated colour cells, each cell holding a photograph of one dish, with the restaurant's wordmark floating over the centre. One scroll gesture — wheel, swipe, or arrow key — glides the whole page exactly one viewport to the first dish section. Each dish then gets its own full-screen chapter: a huge number, the dish name in display type, its price, and a one-line ingredient list, set against flat colour and a large food photograph. After the four dishes come two drinks sections, soft drinks and then alcoholic drinks, and finally a contact section with opening hours. The entire menu can be read in seven gestures, and the page never scrolls freely: it always settles flush on a section boundary. The tone is playful and confident, closer to a poster wall than to a conventional restaurant website.

## Rules

- One page, one fictional restaurant: Sesame Mesa. The address, phone number, opening hours and drink names in this build are fictional and must stay fictional.
- Prices are written in words, never with currency symbols or currency codes. A dish that costs five units is written as the words for five, styled large; the fractional part, where one exists, is written as a smaller word beside it.
- Every food photograph is a labelled placeholder block describing the intended image. Do not hotlink or reproduce real photography.
- There is no ordering, no cart, no reservation form, no delivery link, and no account system, even though the concept invites them. The page is a menu and nothing else.
- Section snapping is mandatory on desktop: one gesture moves exactly one section, over the measured 900ms, and the page never rests between sections.
- Motion must match section 8A exactly. There are only a handful of motions on this site; do not add entrance cascades, parallax, or hover zooms that were not measured.
- Respect prefers-reduced-motion by replacing the 900ms glide with an instant section change while keeping keyboard and swipe navigation functional.
- The page must remain readable with JavaScript disabled: sections stack in order and the visitor can scroll through them natively.
- Keep the colour cells flat. No gradients, no shadows, no rounded corners on the grid; the poster look depends on hard edges.

# Replica Specification

## §1 Palette and type

The palette is a set of nine flat, poster-bright tokens defined as custom properties and applied as full-bleed section and cell backgrounds. Measured values, exactly as declared:

- Antique white: #f8ebda — the warm paper tone used for light sections and text on colour.
- Near black: #141313 — primary text on light ground and the darkest section background.
- Green: #009146 — the first home-grid cell and dish accents.
- Red: #f03749 — the fourth home-grid cell and warning-bright accents.
- Blue: #0756a5 — the third home-grid cell.
- Orange: #eb6325 — secondary accent cells and highlights.
- Violet: #6607a5 — a deep accent used sparingly where a fifth colour is needed.
- Yellow: #fee600 — the second home-grid cell and the drinks section ground; the brightest surface on the page.
- White: #ffffff — text and hairlines on saturated grounds.

Colour is structural, not decorative. Each home-grid cell owns one colour, each dish section reuses its cell's colour family so the visitor learns the mapping, the drinks sections sit on yellow #fee600, and the contact section returns to near black #141313 with antique white text. Text on saturated colour is antique white #f8ebda or white #ffffff; text on yellow is near black #141313, because white on that yellow fails contrast. Hairline dividers between menu rows are the text colour at full strength on light grounds and white on dark grounds — hard one-pixel rules, never soft grey.

Type uses three voices. The display voice is an extra-condensed heavy grotesque, set uppercase, tight letter spacing around minus 0.04em, line height between 0.8 and 1.0, sized in viewport-width units so headlines scale with the screen: the largest dish names reach about six percent of viewport width, section headlines about three to four percent, and prices about two to three percent. The text voice is a neutral grotesque at about 1.3 percent of viewport width on desktop with 1.2 line height and one pixel of letter spacing, falling back to fixed sizes of eighteen, fourteen and twelve pixels for secondary labels. The third voice is a rounded, hand-flavoured display face reserved for the wordmark and small playful labels, giving the poster its grin. Fallbacks are a humanist sans stack for text and a condensed sans for display; exact font files are not required, but the contrast between condensed display, neutral text and rounded wordmark must survive. Dish numbers are set as a large numeral preceded by a numero-style marker, treated as part of the display composition rather than a list index. Ingredient lines are sentence case, smaller than the dish name by a wide margin, and never bold.

Layout is a strict grid. The home section is two columns by two rows of equal cells filling the viewport. Dish sections split into a text column and a photograph column with a hard vertical hairline between them, the text column itself divided by horizontal hairlines into number, name, price and ingredients bands. Drinks sections use a narrower text column beside a wide colour field. Everything aligns to cell edges; there is no centred container and no maximum width on desktop.

## §2 Home — the colour grid

The first section fills the viewport with four equal cells in a two-by-two grid. Top-left is green #009146, top-right is yellow #fee600, bottom-left is blue #0756a5, bottom-right is red #f03749. Each cell centres a photographic placeholder of one dish: a wrapped chickpea sandwich, a plated chickpea dish with salads, a bowl of chickpea puree with flatbread, and a bowl of smoked aubergine puree with flatbread. The placeholders keep their natural aspect inside generous cell padding, so colour frames the food on all four sides. The restaurant wordmark floats above the exact centre of the grid, overlapping all four cells, set in the rounded display voice at a size that reads from across a room. In one corner sits a small pair of hand glyphs — an open palm and a spread-finger hand — which swap on hover through the opacity crossfade measured in section 8A: one hand fades out as the other fades in, each over 200ms. This tiny joke is the only hover interaction on the home section; the cells themselves are not links and do not zoom, lift, or change colour. A duplicate of the grid exists in the reference markup for small screens; build one responsive grid that restacks instead, keeping the colour order identical.

## §3 Dish one — chickpea sandwich

The second section presents the first dish. A huge numero marker and the numeral one anchor the top band. The name, written in fictional menu language as a chickpea fritter wrap in flatbread, is set in condensed display type across two or three lines. The price is written in words as five units, set large beside the name. The ingredient line reads: mint, tomato, cucumber and sesame sauce. The photograph placeholder shows the wrap cut in half with the filling visible, on the green ground carried over from its home cell. The layout is a text column of roughly five twelfths of the width beside a photograph column of seven twelfths, separated by a vertical hairline, with horizontal hairlines dividing number, name and ingredients bands inside the text column.

## §4 Dish two — chickpea plate

The third section mirrors the same structure for the plated dish: numero marker and numeral two, the name of a chickpea fritter plate in display type, the price written in words as nine units, and the ingredient line: salad, pickled cucumber, chickpea puree, herb grain salad and sesame sauce. The ground colour follows the yellow family of its home cell, with near-black text for contrast. The photograph placeholder shows the full plate from above with each component in its own pile. Keeping the structure identical across dishes is the point: only colour, number, name, price, ingredients and photograph change, so the visitor reads the rhythm once and then simply enjoys the variations.

## §5 Dish three — chickpea puree

The fourth section is the chickpea puree bowl: numero marker and numeral three, display name, price written in words as four and a half units with the half set smaller, and the ingredient line: chickpea puree with sesame sauce and flatbread. The ground follows the blue family with antique white text. The photograph placeholder shows the bowl swirled with sauce and a stack of warm flatbread beside it.

## §6 Dish four — smoked aubergine

The fifth section completes the menu: numero marker and numeral four, the smoked aubergine puree in display type, the price written in words as four and a half units, and the ingredient line: grilled and pureed aubergine with sesame sauce and flatbread. The ground follows the red family with antique white text. The photograph placeholder shows the dark glossy puree with herbs scattered over it. After this section the visitor has seen the whole food menu; there are exactly four dishes and no specials, sides, or desserts sections.

## §7 Drinks — soft, then alcoholic

The sixth section sits on yellow #fee600 with near-black text and lists the soft drinks as numbered rows five through nine, each row a hairline-separated line with the number, a fictional drink name, a bottle size, and the price in words. The five soft drinks are a cola, an orange soda, a cola-and-orange mix, a still water and a sparkling water, in small bottles of about a fifth to a quarter of a litre, priced in words between two and a fifth units and two and a half units. The seventh part of the drinks listing continues in the same section flow with the alcoholic drinks: a single numbered row ten for a fictional lager in a third-of-a-litre bottle, priced in words at one and nine tenths units. In the reference layout the soft and alcoholic lists repeat across responsive variants; build each list once. The drinks headline is set in the condensed display voice at about three percent of viewport width, and the rows use the text voice with tabular numerals so prices align in a column. Rows are not links and have no hover state beyond the link colour transition described in section 8A where a row is wrapped in an anchor for semantics.

## §8 Contact and hours

The final section returns to near black #141313 with antique white #f8ebda text. It carries three blocks: opening hours, stated as every day from nine in the morning to nine in the evening; contact, with a fictional street address in a fictional district and a fictional phone number written with spaces between digit groups; and a small credit line naming the fictional studio that made the site, accompanied by the same pair of hand glyphs from the home section with the same hover swap. The wordmark appears again at a smaller size. There is no map, no contact form, no social icons row, and no newsletter field. The section is the end of the page: scrolling further does nothing, because the section system does not loop from the last section back to the first, and it does not loop upward from the first section either.

## §8A Motion Table

Sources are labelled per row. CDP-rendered means the motion was observed starting in a real browser capture of the reference page. CSS-measured means the timing was read from stylesheet declarations. JS-literal means the value was read from the inline configuration script. Where the rendered easing differs from the declared easing, both are recorded and the rendered value wins.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Wheel, swipe, or arrow key | Whole section stack, transform translateY | Current section flush → next or previous section flush, one viewport per gesture | 900ms per section change; fit-to-section delay also 900ms before a resting page re-snaps | Declared as ease in the configuration, with an ease-in-out cubic named for the non-CSS path; build the CSS ease curve | This is the scroll behaviour: auto-scrolling with fit-to-section, keyboard enabled, touch sensitivity 15, no looping at either end, anchors update per section | Full-page section scroller library; free alternative is CSS scroll snap with mandatory snapping plus a small wheel and keyboard handler | Instant section change, no glide | JS-literal |
| 2 | Hover over the hand glyph pair | First hand glyph, opacity | Opacity 1 → 0 | 200ms, no delay | Declared ease; rendered capture reports linear | Not scroll related | Interaction library hover trigger; free alternative is a plain CSS hover rule | Instant swap | CDP-rendered |
| 3 | Hover over the hand glyph pair | Second hand glyph, display and opacity | Hidden, opacity 0 → displayed, opacity 1; reverse on hover out | 200ms, no delay | Declared ease; rendered capture reports linear | Not scroll related | Interaction library hover trigger; free alternative is a plain CSS hover rule | Instant swap | CDP-rendered |
| 4 | Hover or focus on a text link | Link colour | Inherited text colour → accent colour | 200ms, no delay | Browser default ease, no curve declared in the shorthand | Not scroll related | CSS transition; free alternative identical | Instant colour change | CSS-measured |
| 5 | Section change begins | Incoming section content | No entrance animation: content is simply revealed by the moving stack | 0ms of its own; the 900ms belongs entirely to row 1 | Not applicable | Revealed by the section glide | None required; free alternative identical | Content present immediately | JS-literal, by absence of any entrance configuration |

Capture notes: a rendered browser capture recorded twenty-one opacity transitions of 200ms with linear timing on classless wrapper elements during load and scrolling. These correspond to the hand-glyph hover system and its responsive duplicates firing as sections moved beneath a stationary pointer; they are genuine site motion, counted once here as rows 2 and 3 rather than twenty-one separate behaviours. The 900ms section glide is driven by script-animated transform, which the capture's animation domain does not report as a CSS transition, so row 1 is labelled JS-literal from the configuration values: scrolling speed 900, fit-to-section delay 900, CSS3 transforms enabled, easing declared as ease, keyboard scrolling enabled, touch sensitivity 15, looping disabled in both directions, seven named anchors for home, the four dishes, drinks and contact. The stylesheet also contains a generic spin keyframe from the underlying component library; no element on this page uses it, so it must not be rebuilt. There are no entrance cascades, no parallax, no marquee, and no autoplaying media anywhere on the page. Two inline style attributes exist in the markup, both removing borders from embedded frames; they carry no motion.

## Responsive

Three breakpoints govern the layout, measured from the stylesheet: 991px, 767px and 479px. Above 991px the full desktop composition applies: two-by-two home grid, split dish sections, viewport-width type scaling. Between 768px and 991px the grid and splits hold but padding tightens and display type steps down. At 767px and below the home grid restacks so cells pair differently and dish sections become single column with the photograph band above the text bands; the section-snapping behaviour remains, because each section still fills the viewport height. At 479px and below, type switches from viewport units to fixed sizes so dish names stay legible, ingredient lines wrap to two lines, and drinks rows keep number, name and price on one line by shrinking the name column. The measured mobile capture at 390 by 844 pixels showed no horizontal overflow. The wordmark stays centred over the home grid at every width and must never collide with the hand glyphs in the corner. Touch visitors swipe between sections with the same one-gesture-one-section rule; the touch sensitivity threshold means small accidental drags do not change sections. On very short landscape screens, allow the drinks and contact sections to scroll internally rather than clipping rows, while keeping the snap behaviour for the dish sections.

## What does not exist

No online ordering, no cart, no checkout, no reservation or booking form, no delivery service links, no loyalty programme, no gift cards, no catering page, no about or story section, no chef biography, no gallery beyond the dish photographs, no reviews or ratings, no social media feed, no newsletter signup, no blog, no location map, no language switcher, and no footer navigation beyond the credit line. There are exactly four dishes, six drinks, seven sections, and one phone number. The hand glyphs and the wordmark are the only decorative elements.

## Build

Build as one static page with seven section elements inside a single scrolling stack. Implement the section system with CSS scroll snap as the foundation — mandatory snapping, each section exactly one viewport tall — plus a small script that intercepts wheel and keyboard input to move one section per gesture over 900ms with the declared ease curve, updates the URL anchor per section, and disables looping at both ends. If a full-page scrolling library is preferred, configure it with the measured values: scrolling speed 900, fit-to-section delay 900, CSS transforms on, keyboard on, touch sensitivity 15, no looping, seven anchors. Use CSS custom properties for the nine palette tokens and apply colour by section and cell class. Type scales in viewport-width units on desktop with fixed-size fallbacks under the small breakpoints. Photographic placeholders are figure elements with a slightly darker shade of the cell colour, a centred caption describing the intended photograph, and no external image requests. The hand-glyph swap is two inline vector glyphs crossfading on hover and focus, with the second glyph hidden until interaction. With JavaScript disabled, remove the snap behaviour and let the sections stack as a normal scrolling document with identical content order. Keep the whole build dependency-light: no framework is needed, and any library used must reproduce the 900ms timing exactly.

## Verify

Check the following before delivery. One: one wheel gesture, one swipe, and one arrow-key press each move exactly one section, taking about 900ms, and the page never rests between sections. Two: the first section cannot scroll upward and the last section does not loop back to the first. Three: hovering or focusing the hand glyphs crossfades the pair over 200ms in both directions. Four: the home grid shows green, yellow, blue and red cells in that order with the wordmark centred over the junction. Five: each dish section shows its number, name, price in words, and ingredient line, with no currency symbol or currency code anywhere on the page. Six: the drinks list shows rows five through ten with aligned prices, and the contact section shows hours, the fictional address, and the fictional phone number. Seven: at 390 by 844 pixels there is no horizontal scrollbar, dish sections stack photograph above text, and section snapping still works by swipe. Eight: with reduced motion emulated, section changes are instant and the hand swap has no fade. Nine: with JavaScript disabled, all seven sections read in order by native scrolling. Ten: colour samples from the rendered page match the nine hex tokens in section 1, and no external image, map, form, or ordering control exists anywhere on the page.
