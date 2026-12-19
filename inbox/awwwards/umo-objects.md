---
title: Umo Objects
sourceUrl: https://noordinaryaccessories.com/
siteType: Shopping & Retail
author: tole
tags: design-objects, product-grid, mirrors, lighting, minimal-shop
---

# Umo Objects

## Role

You are a front-end developer building a homepage for Umo Objects, a fictional design-objects shop selling mirrors, lamps, sconces, pendants, and small furnishings. Build one long scrolling homepage — a thin pale-pink top bar, a bright green hero carrying a giant lowercase wordmark beside a warm lamp photograph, a staggered two-column product grid of fifteen objects with captions and no prices, a two-column About and Ethos section, and a black footer with a huge pale-pink stacked wordmark, two short lines, and a subscribe field — plus one second view, a full-screen pale-pink product overlay for the first product in the grid. Add no cart, no checkout, no account, no search, no journal, and no further pages.

## Goal

One self-contained page that feels like a gallery shelf rather than a conventional shop. The ground is white, the top bar and overlay are pale pink, the hero is a flat field of bright grass green, and the footer is black with pale-pink lettering. Type does the branding: the wordmark is enormous, bold, rounded, and lowercase, while navigation, captions, and body text stay small and plain. The product grid is deliberately uneven, alternating taller and shorter image panels so the two columns never line up in neat rows. Motion is almost absent: one measured product-image hover zoom, one measured mobile menu-button rotation, and nothing else. Load nothing external, embed no real photography or video, and play no audio. Every photograph is a labelled placeholder box.

## Rules

- Use only the fictional brand, product names, designer names, and copy written in this prompt. Invent no prices, dimensions, materials beyond the words already in the product names, stock states, reviews, or delivery information.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone, including the warm browns and tans of the product photography, is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- The hero is built static in its filled-in split arrangement. Do not build a green fill-in, a switch between a full-width hero and a split hero, a blur-to-sharp photo load, scroll fade-ins, or a scroll-to-close overlay, because none of those was recorded with a usable timing.
- Respect reduced-motion preferences: when reduced motion is requested, remove the product-image hover zoom and the menu-button rotation so every state change applies instantly.
- All links point to in-page anchors or to addresses ending in .example. No contact address is shown on the page.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: product photograph — Plump Solid Oak Mirror".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Black #000000: the footer ground and the darkest text.
- Deep green #244544: dark green accents, including the dark mirror reflected in the overlay photograph.
- Bright grass green #27B36F: the hero field behind the giant wordmark.
- Pale pink #EED0CC: the thin top bar, the product overlay ground, and the stacked footer wordmark.
- Vivid pink #FDA4FF: a saturated pink accent held in reserve for small highlights; it never becomes a large field in the build.
- White #FFFFFF: the page ground behind the product grid and the About and Ethos section.

Colour beyond these values — the warm brown, tan, cane, brass, and stone tones inside the product photography, hairline rules, and any soft shadow — is described in words and mixed from the colours above at partial opacity. The overall impression is a white page interrupted by one loud green hero, softened by pale pink at the very top, in the overlay, and in the footer lettering, and closed by a black footer.

Typography by character only, never by name. The wordmark is very large, bold, rounded, and lowercase, with tight spacing, set once across the hero and again stacked in the footer. Everything else is a small, plain, light sans-serif: navigation items, product captions, section headings, the subscribe line, and the overlay title. Captions sit quietly under their images at reading size or smaller, with no price, no badge, and no secondary line. There is no serif, no display face beyond the rounded wordmark character, and no monospace anywhere in the visible design. Corners are square or nearly square; the page reads flat, with no card shadows lifting the products off the ground.

## Top bar

A thin bar in pale pink runs across the very top of the page. At its left sits one small navigation item, "Home". In the centre sit two items, "About" and "Studio". At its right sits one item, "Contact". All four render as static, inert text in the build: their destinations were not verified, none of them navigates or opens a menu on desktop, and hovering them produced no recorded colour or layout change. The bar is shallow, with the small dark text sitting on a single line, and it scrolls away with the page rather than sticking. On narrow screens the bar gives way to the menu button described in the responsive section.

## Hero

Below the top bar stands the hero, built static in its filled-in split arrangement. The left portion is a flat field of bright grass green carrying the wordmark "umo" in enormous bold rounded lowercase letters, cropped by the scale of the type rather than decorated in any way. The right portion is a warm lamp photograph, built as a labelled placeholder box reading "Placeholder: hero photograph — warm table lamp in a dim room", filled with a warm tan tone mixed from the palette at partial opacity. No headline, subheading, button, price, or scroll cue stands anywhere in the hero; the giant wordmark and the photograph are the whole statement.

Two behaviours seen around this hero are deliberately not built. The hero was first seen mostly blank before the green filled in, and it was later seen alternating between a full-width green wordmark and this split arrangement after scrolling down and back up. Neither behaviour was recorded with a trigger or a timing that can be reproduced, so the build shows the split hero, fully filled in, from the moment the page loads, and it never switches state.

## Product grid

The main body of the page is a staggered two-column product grid on the white ground. Image panels alternate between taller and shorter proportions down each column, and the two columns are offset so captions never align in regular rows. Each product shows one image panel with a single caption line beneath it. No prices appear anywhere in the grid, and no product carries a badge, a rating, a colour choice, or a buy button. Each image is a labelled placeholder box in a warm brown or tan tone mixed from the palette, labelled "Placeholder: product photograph —" followed by the product name.

The fifteen products stand in this order, captions only:

1. "Plump Solid Oak Mirror"
2. "Braided Cane Table Lamp"
3. "Polished Brass Candle Holder"
4. "Blown Glass Table Lamp"
5. "Tufted Limestone Mirror"
6. "Ceiling Pendant Designed by Halloway Studio"
7. "Corner Bend Table Lamp"
8. "Glow Panel Wall Mirror"
9. "Quarry Remnant Floor Lamp"
10. "Table Lamp Designed by Northfield Creative"
11. "Shifted Wall Sconce"
12. "Room Marker Wall Sconce Designed by Venn Studio"
13. "Puzzle Ply Floor Lamp"
14. "Chequer Tile Mirror"
15. "Ceiling Pendant Designed by Marlowe Design"

Only the first caption, "Plump Solid Oak Mirror", is a working link, and it opens the product overlay described below, because only that product was followed in the reference material. The other fourteen captions render as static, inert text, and their image panels lead nowhere. Hovering a product image runs the single measured zoom in the motion table: the image scales very slightly inside its panel. The photographs are shown fully sharp from the start; no blur-to-sharp load effect is built, and the grid is fully visible without any scroll fade-in.

## About and Ethos

Beneath the grid stands a quiet two-column text section on white. The left column is headed "About" and the right column is headed "Ethos", both in the same small plain sans-serif as the captions. No body copy for either column was recorded, so build the two headings only, each at the top of its column with generous empty space beneath, and invent no manifesto, history, or values statement to fill them. The section carries no photograph, no signature, and no link.

## Footer

The footer stands on the black ground. At its left, the wordmark appears again at huge scale in pale pink, stacked vertically with one letter per line: "u", then "m", then "o". The exact stacking beyond that vertical arrangement was not pinned down, so keep the three letters in a single left-aligned column with tight line height. Beside the stacked wordmark stand two lines in pale text, one under the other:

- "What you notice when you arrive"
- "What you carry when you leave"

On the right side of the footer stands the subscribe block: the line "Subscribe for weekly design notes" above a single email field showing the placeholder text "Your Email Address". The field renders static and inert; no address is collected, and no submit button is built, because no button text was recorded. A single quiet line at the foot of the footer reads "© Umo Objects". No social icons, address, opening hours, payment marks, or legal small print appear in the footer.

## Product overlay

The second view is a full-screen overlay on the pale-pink ground, opened from the first product caption in the grid. Most of the screen is taken by one large photograph, built as a labelled placeholder box reading "Placeholder: product photograph — pink oval mirror reflecting a dark-green mirror", with the pink and deep green of the palette suggesting the two mirrors. At mid-right, level with the photograph, stands the title "Plump Solid Oak Mirror" in the small plain sans-serif. In the top-right corner sits a single control reading "Close", which returns the visitor to the homepage grid; that return link is a build device so the overlay can be left.

Nothing else stands in the overlay: no price, no dimensions, no materials list, no quantity selector, and no buy button, because none was seen. The overlay does not close on scroll in the build, and it opens and closes plainly with no recorded transition. Only this one product has an overlay; the other fourteen products open nothing.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step, a stepwise scroll through the full page, and a click pass over non-anchor buttons. On desktop, 570 animations were recorded as started; on mobile, 557. No intro gate was found on either viewport. Animation snapshots taken after load, after scrolling, and at the end were empty on both viewports. Almost every started animation was the same event repeated: a transform transition on a product image. The starts fell into 38 bursts of fifteen — one per product image — with the first burst early in the load and the remaining 37 bursts spaced one frame apart across a window of roughly six hundred milliseconds, each new start cancelling the transition before it; 540 of the 570 desktop starts and 525 of the 557 mobile starts were cancelled. The in-page sampler watched computed opacity and transform on the product images: opacity stayed at 1 throughout on both viewports, and the sampled transform ended at a small downward offset of about 7.8 px on desktop and about 4.9 px on mobile, at a scale of exactly 1. The only other rendered motion was on mobile, where clicking the menu button started two span rotations. No keyframe animation, no opacity animation, and no looping motion was recorded on either viewport.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Product image transform burst | Load; exact trigger not isolated | All fifteen product image panels, starting together in bursts of fifteen | Each panel's transform is repeatedly updated across a window of roughly 600 ms, restarting the same transition each frame; the sampled transform settles at a small downward offset of about 7.8 px on desktop and about 4.9 px on mobile, at scale 1, with opacity constant at 1 | 200 ms per restart | 0 ms | ease-in-out | not recorded; one iteration; fill backwards | Measured in rendered capture on desktop (570 starts, 540 cancelled) and mobile (555 of 557 starts); the per-panel travel and direction were not isolated, so build no separate parallax or intro shift from it — it is recorded here as evidence that the 200 ms ease-in-out transform transition is the page's working motion |
| Product image hover zoom | Hover | Product image inside its grid panel | The image scales to 1.025 times its size inside the panel and returns on mouse-out | 200 ms | not recorded | ease-in-out | not recorded | Measured in the stylesheet; the rendered capture did not isolate a clean hover zoom and the sampler's final scale was 1, so build exactly this subtle zoom and no larger hover effect |
| Mobile menu button spans | Click | The two spans of the mobile menu button | The two spans rotate toward a cross; the sampled rotation reached about 44.6 degrees at full scale, consistent with settling at a right-angle cross | 250 ms | 0 ms | ease-in-out | not recorded; one iteration; fill backwards | Measured in rendered capture on mobile (2 starts at the click pass) and matching the measured stylesheet value; build the rotation on the menu button only |
| Mobile menu content | Click | Mobile menu panel | A transform transition exists for the panel, but its travel was not recorded and no panel motion appeared in the rendered capture | 200 ms | not recorded | ease | not recorded | Measured in the stylesheet only — build the panel appearing plainly, with no invented slide distance |
| Hero green fill-in | Load | Hero | The hero was first seen mostly blank, then the green filled in over a few seconds | not recorded | not recorded | not recorded | not recorded | Not recorded — build the hero filled in and static |
| Hero split-view switch | Scroll, trigger unverified | Hero | The hero alternated between a full-width green wordmark and the split wordmark-and-photograph arrangement | not recorded | not recorded | not recorded | not recorded | Not recorded — build the split arrangement only, with no switching |
| Product photo blur-to-sharp | Load and reload | Product photographs | Photographs first appeared blurred, then sharpened quickly | not recorded | not recorded | not recorded | not recorded | Not recorded — no filter motion appeared in the rendered capture; build the panels sharp |
| Scroll fade-in | Scroll into view | Product images and text | Elements appeared to fade in as they entered the viewport | not recorded | not recorded | not recorded | not recorded | Not recorded — no opacity animation was recorded and sampled opacity stayed at 1; build everything fully visible |
| Navigation hover | Hover | Top-bar items | No visible colour or layout change was observed | not recorded | not recorded | not recorded | not recorded | Not recorded — build no navigation hover state |
| Overlay open, close, and scroll-to-close | Click and scroll | Product overlay | The overlay opened from the first product and closed on scroll in the reference material | not recorded | not recorded | not recorded | not recorded | Not recorded — build plain open and close through the caption link and the "Close" control only |
| Looping or auto-playing motion | — | Whole page | None was recorded; every started animation was a one-shot transition | not recorded | not recorded | not recorded | not recorded | Not recorded — build no loop of any kind |

No other motion exists in the build. There is no marquee, no carousel, no cursor follower, no page-transition effect, and no counter animation. The stylesheet contains no keyframe rules at all, and the rendered capture agrees: the page's entire motion system is the 200 ms ease-in-out transform transition on the product images, plus the 250 ms menu-button rotation on mobile. Reduced-motion overrides measured in the stylesheet shorten transitions to 100 ms in one overlay context and to 0.01 ms in the home grid; honour the spirit of that by removing the zoom and rotation entirely under reduced-motion preferences.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 9761 px tall and the mobile page 11915 px tall, so the mobile layout is a taller version of the same page rather than a wholly different one. The same motion system ran at both sizes: the fifteen-panel transform burst, the empty animation snapshots, and the constant sampled opacity appear on both viewports, and the only mobile-only motion was the menu-button span rotation. One menu button was present in the mobile header and was the only click target found there; clicking it rotated its two spans as recorded in the motion table, but the opened menu's exact arrangement was not verified. No breakpoint values were recorded, and the exact small-screen arrangement beyond the taller page and the menu button was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, replace the four top-bar items with the menu button at the top right, revealing "Home", "About", "Studio", and "Contact" as static text when opened; stack the hero with the green wordmark panel first and the lamp photograph beneath it; keep the product grid at two staggered columns with smaller captions, since the modest height increase does not suggest a single column; stack the About and Ethos headings into one column; and stack the footer so the stacked wordmark, the two lines, and the subscribe block follow one another. The wordmark stays enormous at every width. Nothing scrolls horizontally.

## What does not exist

- No prices, cart, checkout, account, search, or buy buttons anywhere on the page or in the overlay.
- No product details beyond the fifteen captions and the one overlay title; no dimensions, materials lists, or stock states.
- No body copy under the About and Ethos headings; none was recorded and none is invented.
- No submit button on the subscribe field, and the field collects nothing.
- No hero headline, button, or scroll cue; the wordmark and photograph stand alone.
- No green fill-in, hero state switching, blur-to-sharp load, scroll fade-in, or scroll-to-close overlay.
- No marquee, carousel, cursor effect, page transition, counter, keyframe animation, or looping motion.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, illustration, video, or audio; every visual is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page plus the product overlay view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack, a bold rounded character for the wordmark, and the six measured colours only. Lay the desktop page out in the order specified: the thin pale-pink top bar with "Home" at the left, "About" and "Studio" in the centre, and "Contact" at the right, all inert; the split hero with the giant lowercase "umo" on bright grass green at the left and the labelled warm lamp placeholder at the right; the staggered two-column grid of fifteen labelled product placeholders with captions beneath and no prices, alternating taller and shorter panels with the columns offset; the two-column About and Ethos headings with no body copy; and the black footer with the pale-pink stacked "u", "m", "o", the two lines, the inert subscribe field, and the copyright line. Link only the first caption to the pale-pink overlay, which holds the labelled mirror placeholder, the title at mid-right, and a "Close" control returning to the grid. Implement the product-image hover zoom exactly as measured: transform scale(1.025) over 200 ms with ease-in-out, returning on mouse-out. On narrow screens, show the menu button whose two spans rotate into a cross over 250 ms with ease-in-out, revealing the four navigation items as static text with the panel appearing plainly. Build everything else static and fully visible, and under reduced-motion preferences remove the zoom and rotation so state changes apply instantly.

## Verify

- The pale-pink top bar shows "Home" at the left, "About" and "Studio" in the centre, and "Contact" at the right, all inert with no hover change.
- The hero shows the giant lowercase "umo" on bright grass green beside the labelled warm lamp placeholder, filled in and static, with no headline or button.
- The grid shows all fifteen products in the specified order, staggered across two offset columns with alternating panel heights, captions beneath, no prices, and only the first caption linking anywhere.
- Hovering a product image scales it to 1.025 over 200 ms ease-in-out and no further; nothing fades, blurs, or loops anywhere on the page.
- The About and Ethos headings stand in two columns with no body copy beneath either.
- The black footer shows the pale-pink stacked "u", "m", "o", the two lines, the subscribe line with the inert "Your Email Address" field and no button, and the copyright line.
- Opening the first product shows the pale-pink overlay with the labelled mirror placeholder, the title at mid-right, and a working "Close" control; scrolling does not close it.
- Only the six measured hex values appear in the build, type is a plain sans-serif with a bold rounded lowercase wordmark, and panels are flat with square corners.
- No banner, popup, form submission, video, audio, external request, or real photograph appears anywhere.
- At 390 px wide the page is a taller single flow with a menu button whose spans rotate over 250 ms, the grid stays at two staggered columns, nothing scrolls horizontally, and under reduced motion the zoom and rotation are removed.
