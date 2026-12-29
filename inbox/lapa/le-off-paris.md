---
title: Velvet Hours — Virelle Drinks Guide
sourceUrl: https://leoff-paris.com
siteType: Landing Page
author: tole
tags: city-guide, drinks, restaurants, map, editorial
---

# Velvet Hours — Virelle Drinks Guide

## Role

You are a front-end builder recreating a single, loud, joyful homepage for a fictional annual city guide. The guide, Velvet Hours, curates bars, restaurants, wine rooms, cocktail dens and bottle shops across the invented city named Virelle. Build one page only. Every name, venue, ward, sentence and address in your build is invented for this replica; use the fictional copy supplied in this specification verbatim in spirit, and invent nothing that points at a real business, a real city or a real person.

## Goal

Recreate the feeling and structure of a saturated, poster-like guide homepage: a full-viewport red hero with giant yellow display type and drifting illustrated shapes, a green manifesto band, a draggable-feeling rail of favourite venues with tilted photo cards, a purple illustrated ward map with numbered districts, and a pink footer wrapped in yellow blob shapes. The page should read as a printed festival poster that happens to scroll — flat colour fields, heavy rounded display lettering, organic blob masks, wavy section seams and constant gentle motion. A visitor should understand within seconds that this is a yearly selection, that it holds more than one hundred forty addresses, and that a map waits further down.

## Rules

- One homepage only. No venue detail pages, no search results page, no checkout, no account area.
- Every photograph and illustration is a labelled placeholder box (for example "PHOTO — candlelit wine bar interior") with a flat colour fill and a small caption inside the box. Never hotlink imagery and never draw a recognisable real place.
- Contact details, where shown, use the `.example` suffix only, such as `hello@velvethours.example`. Links that leave the page point at `https://velvethours.example/...` addresses.
- No consent banner, no newsletter modal, no promotional pop-up, no age gate. Nothing interrupts the first screen.
- Colour is flat and unapologetic: no gradients as decoration, no drop shadows except the faintest lift under tilted cards, no glassmorphism, no thin grey rules.
- Type does the shouting. Headlines are huge, tight and heavy; body copy stays short, warm and plain.
- Motion is evidence-based. Use exactly the durations and easings listed in §8A. Where §8A says "not recorded", either leave that element still or use a plain fade and mark the choice in a code comment as unmeasured — never present an invented timing as measured fact.
- Keep the whole page usable with a keyboard: visible focus rings in yellow, menu button reachable first, map districts reachable as buttons.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as flat fields:

- Signal red `#ff2e1e` — hero field, "New" tags, small accents.
- Poster yellow `#fbed4f` — hero display type, footer blobs, tag text on red.
- Periwinkle purple `#7c80f6` — full-screen menu field, map section field, selection headings on cream.
- Bubblegum pink `#fc87f6` — footer field, active map district fill.
- Mint green `#5eccad` — manifesto band field, district badge text, wave fill under the hero.
- Sky blue `#4aa5ff` — blob shape behind manifesto text, card backing shapes.
- Warm cream `#fcfaf5` — page background behind the selection rail and any quiet area.

White is used for text on the coloured fields and for the header wordmark; describe it in words rather than adding an eighth hex value. Near-black appears only as tiny legal text in the footer; keep it a soft charcoal described in words.

Type character, two families described by behaviour rather than by name:

- Display face: a heavy, slightly rounded, tightly spaced sans used at weight 900 for every headline, the wordmark, tags, district numbers and button labels. Line-height sits at 1.0 so stacked lines nearly touch. Sizes are fluid and viewport-driven: the hero headline runs near 110 units on wide landscape screens and near 60 units in portrait; section headlines run near 80 landscape and 40 portrait; the manifesto headline is similar; small display labels run 14–24 units.
- Text face: a clean, friendly humanist sans at weights 400–600 for paragraphs, menu items at large sizes, and footer links. Body copy sits near 16–18 units with line-height around 1.2–1.4.

Sizing system: the root font size scales with viewport width and orientation rather than snapping at many breakpoints. Landscape screens scale from a wide 1920-unit canvas; portrait screens scale from a narrow 375-unit canvas. Reproduce that fluid behaviour with a `clamp()`-style root size or viewport units so type and spacing grow smoothly, and switch layout by orientation (portrait versus landscape) more than by fixed pixel breakpoints.

Buttons are pill-shaped with a thick white border (about 4 units), generous padding, display-face labels and a small diagonal arrow glyph. On hover a solid fill sweeps upward inside the pill while the label turns white; see §8A for timing.

## Header and full-screen menu

The header sits absolutely across the top of the hero, transparent, with wide side padding on landscape (about 96 units) and narrow padding in portrait (about 20 units). Left: the Velvet Hours wordmark as chunky white display lettering, roughly 120 by 55 units on landscape, 97 by 45 in portrait, with a small heart or star tucked into one letterform. Right: a language switcher showing "EN" with "FR" hidden beneath it, and a burger control labelled "Menu" with stacked lines. The language switcher reveals its second language on hover, sliding up into place; the burger label swaps between "Menu" and "Close" with a rolling text effect, and the burger lines morph toward an X when the menu is open.

Activating the burger opens a full-screen periwinkle purple menu that fades in over everything, centred, with five huge white display-face links stacked vertically: "About", "Our Addresses", "New for 2026", "Selection Committee", "Contact". Each link carries a hidden photo card behind it; hovering a link reveals that card through an expanding circular clip while the image inside settles from a slight zoom, and the link text nudges sideways. Two small illustrated shapes drift at the menu edges, slowly rotating. A short line under the links reads: "Velvet Hours is a yearly selection gathered by the Virelle Drinks Circle, friends of small rooms and long evenings." Social icons for a photo-sharing service and a map service sit near the menu foot as simple white glyphs linking to `https://velvethours.example/social` and `https://velvethours.example/map-app`.

## Hero

The hero fills the viewport height on a signal red field. A giant yellow blob shape, rotated about minus fifteen degrees, spills in from the upper left and runs wider than the screen on landscape. Two illustrated placeholder shapes — a bottle and a coupe glass, drawn as flat labelled boxes with rounded blob masks — float at different depths, one small near the top, one large toward the right, each with a slow drifting bob and a subtle pointer parallax.

Copy layout, all in poster yellow display type at weight 900:

- Near the top, a three-line kicker at medium display size: "The official guide / to unofficial / Virelle".
- Mid-hero, a smaller stacked block: "140 bars, / restaurants and more / picked with love", with a heart glyph after "love".
- Anchored toward the lower left, the main headline at maximum size: "The finest wines and spirits in Virelle", followed by a second line at slightly smaller size: "Discover the 2026 selection!".
- A pill button labelled "Show me!" with a diagonal arrow, white border, transparent fill.

Social glyphs sit quietly at a hero corner. Nothing else competes: no search field, no filter chips, no price badges. The hero bottom edge hands over to the next section through an animated wave seam: a wide strip, twice the viewport width, carrying a repeating wave path in mint green over the red, sliding sideways in a long loop (timing in §8A).

## Manifesto band

Directly under the wave, a mint green band with very generous vertical padding holds centred white copy. A sky blue blob, rotated about minus fifteen degrees, sits behind the text block, larger than the text itself, with two small illustrated placeholder shapes (a corkscrew and a grape cluster) pinned near its corners and gently rocking.

Headline, white display type, three stacked lines: "Every great / address lives / in Velvet Hours". Beneath it, one centred paragraph in the text face, narrow measure: "Each year, the Velvet Hours guide reveals the finest spots to eat and drink well in the capital of good evenings. Restaurants, cocktail bars, wine bars, bottle shops… More than 140 singular places, for every taste and every budget, where you leave certain you have tasted the best Virelle has to give." A white-bordered pill button follows: "Who are we?" with a diagonal arrow. The band feels like a poster page: one claim, one paragraph, one button, surrounded by colour and air.

## Favourites rail

On warm cream, a section headed in periwinkle purple display type: "The 2026 selection committee favourites", with a heart glyph inside the line. Under the heading runs a horizontal rail of venue cards that the visitor can drag or scroll sideways; cards repeat in a loose loop so the rail feels endless, and each card is centred in its own tall column with a tilted photo.

Each card contains:

- A photo placeholder box, roughly 440 by 314 units on landscape and 250 by 179 in portrait, rotated about minus five degrees, backed by a sky blue blob shape peeking from behind, with the photograph inside counter-rotated so it sits straight while the frame tilts. On hover the photograph straightens further and scales up slightly (timing in §8A).
- A district badge pinned at the card's upper right: a small white blob with the ward number in mint green display type, such as "10th".
- A red tag with yellow display text reading "New" on the newest venues.
- The venue name in large purple display type under the photo.

Twelve fictional venues, in order, with ward numbers: Copper Fern (10th, New), Marble Fox (11th), Velvet Sardine (17th), Auntie Rosa (3rd), The Little Copper Door (2nd), Grain and Grape (6th, New), Tina's Table (8th), The Harvest Counter (12th), Spirit of the Lane (9th), Chenapan Corner (4th), Daimant Yard (19th), Blue Hour Cellar (5th). Placeholder captions describe interiors in generic terms: candlelit counters, tiled bars, marble tables, bottle-lined walls. Under the rail, a centred pill button in purple outline reads "Discover the whole selection". The rail must remain usable without dragging: arrow keys or a visible scrollbar alternative, and cards focusable in order.

## Ward map

A periwinkle purple section, padded generously, headed in white display type: "Discover the Velvet Hours 2026 map". The centrepiece is a large illustrated map of the fictional city: twenty numbered ward shapes arranged in a loose spiral, each ward a flat outlined district in a slightly deeper purple with a white number label (1st through 20th), plus one handwritten-style label reading "the western bank" along the left edge. Nine small illustrated placeholder shapes — bottles, glasses, a croissant, a chair — are scattered around the map edges as decoration.

Hovering or focusing a ward lifts a pink copy of that ward shape up and to the left by a few units and fades it in, so the district appears to pop toward the visitor (timing in §8A). Activating a ward may show its number in a small caption under the map, for example "Ward 11 — 9 addresses in the 2026 selection", with invented counts per ward. Under the map, a white-bordered pill button reads "Browse the map". The map is an illustration, not a geographic tool: no zoom controls, no street names, no pins, no search box.

## Footer

The footer field is bubblegum pink, with two large poster yellow blob shapes rotated at opposing corners, partly cropped by the section edges, and small illustrated placeholder shapes near the top. Centred content, top to bottom:

- The Velvet Hours wordmark at large size in white display type, with a small line beneath: "Velvet Hours is a yearly selection gathered by the Virelle Drinks Circle, friends of small rooms and long evenings."
- A row of partner placeholder boxes labelled "PARTNER LOGO" in flat white outlines.
- A nav row in white display type: "About", "Our Addresses", "New for 2026", "Selection Committee", "Contact".
- Social glyphs for a photo-sharing service and a map service, linking to `https://velvethours.example/social` and `https://velvethours.example/map-app`.
- A contact line: `hello@velvethours.example`.
- Legal links in small text: "Terms", "Privacy", "Legal notices", pointing at `https://velvethours.example/terms`, `https://velvethours.example/privacy` and `https://velvethours.example/legal`.
- A final small centred line: "Alcohol abuse is dangerous for your health. Please drink responsibly."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Durations are milliseconds. Anything not observed is written as "not recorded" and must not be replaced with an invented number.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, continuous | Wave seam under hero | Wave strip slides sideways, out to half its width and back, looping forever | 15000 ms per cycle | cubic-bezier(0.455, 0.03, 0.515, 0.955) per keyframe | Rendered capture, both viewports |
| Image finishes loading | Every photograph and placeholder | Opacity fades in | 300 ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Rendered capture, both viewports |
| Pointer moves across card or illustration | Blob-masked card wrapper | Transform tilts in 3D toward the pointer, perspective about 1000 units | 200 ms | ease | Rendered capture, both viewports |
| Hover on burger control | Burger label layers | Label rolls vertically, replacement layer delayed slightly | 500 ms, second layer delayed 100 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Rendered capture, desktop |
| Hover on pill button | Button fill layer | Solid fill scales up from the bottom edge, label turns white | 500 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hover on menu link | Hidden photo card behind link | Circular clip expands, image settles from zoom | clip 600 ms, transform 1000 ms, image 1200 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Menu link becomes active | Menu image stack | Circular clip opens with delay, image scales down | clip 800 ms delayed 400 ms, transform 1400 ms delayed 400 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hover on language switcher | Second language label | Slides up and fades in | 500 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hover on venue card | Card photograph | Photograph rotates toward straight and scales to about 1.1 | 800 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Hover or focus on map ward | Pink ward copy | Fades in while shifting up-left a few units; ward fill and stroke shift | 300 ms; ward transform 500 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet |
| Scroll into view | Section headlines | Split lines or characters rise from behind a mask | not recorded | not recorded | Structure observed; timing unmeasured |
| Scroll | Illustrated shapes | Parallax drift at differing rates, slight rotation | not recorded | not recorded | Script literals suggest eased tweens near 800–1200 ms; treat as unmeasured |
| Idle | Hero and manifesto illustrations | Gentle bobbing and rocking, a few degrees either way | not recorded | not recorded | Keyframe shapes observed; cycle timing unmeasured |
| Drag or scroll sideways | Favourites rail | Cards travel horizontally with momentum | not recorded | not recorded | Behaviour inferred from structure; timing unmeasured |
| Menu open and close | Full-screen purple menu | Fades in and out, links stagger | not recorded | not recorded | State change observed; timing unmeasured |

General motion character: one dominant easing, cubic-bezier(0.165, 0.84, 0.44, 1), carries nearly every transition, mostly at 300 ms or 500 ms. Script-driven tweens favour a strong ease-out curve with durations clustered near 800 ms, 1000 ms, 1100 ms and 1200 ms; use those clusters only where §8A already gives a measured value, otherwise keep the element still or fade plainly and label the choice unmeasured in a comment.

## Responsive

Two viewports were verified by rendered capture: a wide landscape screen at 1440 by 900 and a portrait phone screen at 390 by 844. Layout switches primarily by orientation. In portrait, display type shrinks (hero headline near 60 units, section headlines near 40), header padding narrows, the wordmark shrinks, venue cards narrow to about 250 units wide, the manifesto blob grows relative to the screen, and stacked copy centres with wider side margins. In landscape, the hero fills the viewport height, the map approaches the full content width, and menu links sit in a centred column with photo cards floating behind them. Intermediate widths, tablets in landscape, and very tall portrait screens were not separately verified; the fluid root-size system should carry them, but treat those sizes as untested and check that no headline overflows, no blob covers body copy, and the rail never traps vertical scrolling on touch screens.

## What does not exist

- No search field, filter bar, sorting control or price filter anywhere on the homepage.
- No venue detail content, menus, opening hours, ratings, reviews or booking widgets.
- No geographic map tooling: no zoom, no pins, no street labels, no directions.
- No newsletter form, account creation, login, basket or checkout.
- No consent banner, promotional pop-up, age gate or exit modal.
- No blog, news list, testimonial carousel or partner testimonial quotes.
- No dark mode toggle and no theme switcher; the colour fields are fixed.
- No video background and no audio. Motion comes from shapes, type and photographs only.

## Build

Build a single static page with semantic landmarks: header, nav, main with four sections (hero, manifesto, favourites, map), footer. Use CSS custom properties for the seven palette values and white. Implement the fluid root size with viewport-relative units keyed to orientation. Draw blobs and the wave as inline SVG paths with flat fills; mask photograph placeholders with an organic blob clip. The favourites rail is a horizontally scrollable, draggable strip with snap points and keyboard focus on each card. The ward map is one inline SVG with twenty focusable ward groups, each a button-equivalent with an accessible label such as "Ward 11". The menu is a dialog-like overlay toggled by the burger, trapping focus while open and closing on Escape. Respect reduced-motion preferences: pause the wave loop, the bobbing shapes and the parallax, and shorten transitions to near-instant fades. Every placeholder box carries its caption as visible text and as alt-equivalent labelling.

## Verify

- First screen at 1440 by 900 shows red field, yellow blob, kicker, stacked count block, giant headline, pill button and wave seam beginning at the fold.
- At 390 by 844 the same elements stack without overlap, the wordmark and burger remain reachable, and no horizontal scrollbar appears.
- Menu opens to a purple full-screen list of five links; hovering each link reveals its photo card through a circular clip; Escape closes it.
- Wave seam loops smoothly at 15000 ms per cycle; photographs fade in at 300 ms; card wrappers tilt at 200 ms; pill fills sweep at 500 ms.
- Favourites rail drags and scrolls sideways, cards tilt, district badges and "New" tags sit correctly, and all twelve fictional venues appear.
- Each of the twenty map wards highlights pink on hover and focus and reports its invented address count.
- Footer shows pink field, yellow blobs, wordmark, partner placeholders, nav, social glyphs, the `.example` contact line, legal links and the responsible-drinking line.
- Search the finished build for any real brand, city, venue or person name and remove every hit; confirm every external link uses the `.example` suffix and every image is a labelled placeholder.
