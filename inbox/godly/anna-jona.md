---
title: The Marigold Room — Restaurant, Bar and Cinema
sourceUrl: https://www.annajona.is
siteType: Food & Drink
author: tole
tags: restaurant, memorial, cinema, editorial, marquee
---

# The Marigold Room — Restaurant, Bar and Cinema

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the single homepage of a fictional restaurant, bar, and small cinema called The Marigold Room, which has now closed. The page is not a booking site and not a menu site: it is a farewell letter and a picture archive, built to honour the work that went into the place and the person it was named for. Work as if handing over a polished memorial page: semantic, accessible, responsive, warm, and quiet in its motion except where this specification records movement. Every name, person, quotation, dish, and sentence below is invented for this build; do not substitute any real company, chef, publication, city, or copy.

## Goal

Build one very long scrolling page with no visible navigation bar and no footer content, made of alternating full-bleed colour bands: a pale-pink opening announcement that the place has closed, a full-screen moving-image band, a long personal letter from the founder, a red design chapter with a grid of interior pictures and a large pull-quote, a wavy scrolling-text band about the bathrooms followed by bathroom pictures, a deep-navy cinema chapter, a food-and-drinks chapter with dish pictures, a second full-screen moving-image band, a winter-menu scrolling-text band, a press quote, two full-height horizontal picture reels with previous/next controls and a lightbox, a drinks chapter, a branding chapter built around a signature floor-tile pattern, a "good times" chapter, and a closing thank-you letter signed by the founder. A visitor should simply scroll, read the letter, browse the reels, open pictures in the lightbox, and leave with the feeling of having walked through a loved, colourful, slightly dreamlike room one last time.

## Rules

- Fictional content only. Use the invented names and copy in this specification. The only links that leave the page point to `https://marigold-room.example/` placeholders; the founder's name in the letter and the name of the successor restaurant in the closing chapter are those placeholder links. No real addresses, phone numbers, prices, opening hours, or booking links exist on this page.
- Media is never real photography or film. Every image or moving-image area is a labelled placeholder box: a flat panel in one of the measured palette colours with a small caption such as `[ Dining room — placeholder ]`, a subtle diagonal hatch or dot pattern, and the correct aspect ratio. No external image URLs, no stock libraries, no generated pictures. The two full-screen moving-image bands are labelled placeholder panels with a slow, gentle pan of their hatch pattern, not real video files.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, announcement bar, or tracking notice of any kind, even as decoration.
- No header navigation, no menu, no cart, no reservation widget, and no footer columns. The page begins directly with the opening announcement band and ends with the thank-you letter. Do not add them.
- Colour is restricted to the six measured values in §1. Picture placeholders may step through those values and their tints at low opacity, but no new hue may be introduced; in particular there is no green, no yellow, and no orange anywhere in the interface, however colourful the placeholder captions claim the rooms were.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop both scrolling-text bands, the placeholder pan, and all entrance movement; keep every word and picture fully visible without animation.
- Keyboard and touch parity: reel controls, lightbox controls, and the two placeholder links all work by keyboard with a visible focus ring; nothing important is hover-only. The lightbox closes with Escape and returns focus to the picture that opened it.
- One page only. Chapter labels are plain headings, not links; there are no separate routes for menu, cinema, or story.

# Replica Specification

## §1 Palette and type

Measured palette — six values, used exactly as written. The page is built from full-bleed bands that cycle through these grounds, so the palette is the layout:

- White: white-band background, text on red and navy bands: `#ffffff`
- Signal red: the dominant ink and the red-band background; headings and body copy on pale bands, the oval behind the logo mark: `#db404f`
- Pale rose: light-band background: `#fae5e6`
- Blush pink: default page background behind unthemed bands, soft panel fill: `#fce1e3`
- Deep navy: dark-band and cinema-chapter background: `#0e1736`
- True black: link ink on pale bands, lightbox and reel control glyphs, focus outlines: `#000000`

Band themes repeat in a fixed rhythm and must be honoured chapter by chapter below: a white band carries red headings and red body copy; a pale-rose band carries red headings and red body copy; a blush band (the default) carries red headings and red body copy with black links; a red band carries white headings and white body copy; a navy band carries white body copy, with headings either white or pale rose depending on the chapter; a white "bold" band carries black headings with red body copy, used only in the branding chapter. Picture placeholders sit on these grounds without borders or shadows; where a placeholder needs a caption, set it in the band's body colour at small size.

Typography is described by character, not by named proprietary faces. Two voices:

1. **Display serif** — a bold, high-contrast, slightly swashy serif with soft bracketed serifs and a hand-painted warmth, used for every heading, the chapter labels, the pull-quotes, and both scrolling-text bands. Weight is bold throughout, letter-spacing is tight at about `-0.02em`, line-height about `1.2`. Desktop scale: H1 `4rem`, H2 `2.8rem`, H3 `2.2rem`, H4 `1.6rem`. Headings are sentence case, never uppercase, and they are allowed to run to several lines at large sizes — the letter and the chapter statements are set as headings, not paragraphs, so the page reads as a sequence of large red or white statements. Sizes scale fluidly with viewport height on large screens and step down on small screens; the exact fluid curve beyond the values above is not recorded, so use a smooth clamp that reaches the desktop values at wide viewports and roughly sixty percent of them on a phone.
2. **Body sans** — a rounded, humanist sans with open apertures, used for the few true paragraphs, captions, control labels, and link text. Regular weight, line-height `1.5`, no letter-spacing, sentence case. Scale: large `1.4rem`, normal `1rem`, small `0.9rem`. Most prose on the page is actually set in the display serif at H2–H4 size; reserve the body sans for captions, the press-quote attribution line, and interface text so the contrast stays as recorded.

Geometry: content is wide, with a maximum page width of `1420px` and page padding of `4vw` on each side; most bands are full-bleed, meaning their background colour runs edge to edge while text keeps the `4vw` padding. Two branding-chapter picture bands are inset instead, so their background stops short of the viewport edges. Band heights come in four steps — small, medium, large, and a custom near-zero height used for single-line chapter labels such as "Dining" and "Drinks", which sit almost flush against the band below them. Many bands end in a shaped divider edge (a shallow wave or diagonal clip) rather than a straight rule; implement one reusable shallow-wave divider in the incoming band's colour and reuse it, since the exact divider path per band is not recorded. Corners are square almost everywhere: picture placeholders, panels, and bands have `0` radius; only the small reel and lightbox control buttons carry a slight `0.15em` radius, and the logo mark is an oval. There are no drop shadows and no hairline rules; separation is achieved purely by colour change and whitespace. Image blocks are mostly portrait `3:4` or taller, a few are landscape `14:9`-ish, and full-bleed background pictures crop to fill their band with the focal point centred.

## §2 Opening announcement

The page opens with no header at all: the first thing on screen is a pale-rose (`#fae5e6`) band of small height, centre-aligned, with generous vertical padding. Centred near the top of the band is the logo placeholder: a vertical oval in signal red `#db404f` containing a simple white silhouette profile drawn as a flat placeholder shape, captioned `[ Logo mark — placeholder ]` beneath it in small body sans. The oval is roughly `140px` wide on desktop and scales down on mobile; it is a picture, not a link.

Below the mark, the H1 in red display serif, centred, one line on desktop: "The Marigold Room has closed." Under it, an H4 statement, also red and centred, wrapping to at most three lines within a measure of about half the content width: "This page is here to honour all the work we put into creating a unique place, in the heart of the old town, for a beautiful soul." Nothing else is in the band: no button, no date, no scroll hint. The announcement is the whole hero, and its restraint is the point.

## §3 First moving-image band

Immediately below the announcement, a medium-height full-bleed band with no text at all: a moving-image placeholder labelled `[ Evening at the bar — moving image placeholder ]`, filling the band edge to edge, its hatch pattern panning very slowly sideways and looping. The band's shaped divider edge clips its top corners where it meets the pale-rose announcement. On reduced-motion settings the pan stops and the label remains. Do not add a play button, progress bar, or caption overlay beyond the small placeholder label in one corner.

## §4 A letter from the founder

A blush-pink (`#fce1e3`) band of medium height carrying the founder's letter, left-aligned within the wide content column, text in red. It opens with a small chapter label set as an H3: "A letter from Tomas", where the name Tomas is a placeholder link to `https://marigold-room.example/` in black with an underline that grows on hover using the measured link-underline row in §8A. The letter itself is a sequence of H3 statements, each its own paragraph, in this order and wording:

1. "I built this place in memory of my mother, Maren. She was an artist and a costume designer. I lost her when I was eleven years old."
2. "Like so many mothers, she was the best mother in the world."
3. "She was warm, kind and giving. Incredibly funny and creative. She could make anything out of nothing. She was soft and tender, courageous and strong. I grew up across the street from where you are now. This was one of our favourite buildings."
4. "She taught me to see the beauty in everything, and to look for the joy even in moments of pain. It has been more than thirty-five years, and I still think about her every day, and about everything she gave me."
5. "My hope is that this place helped you feel safe and cared for. That our food and drinks tasted like they were made just for you, by someone who cares about you."
6. "That you made new memories here with your friends and family, or just by yourself. And that you will look back, many years from now, and remember those moments."
7. "Thank you for giving us your time. We know it is precious."

There are no pictures inside the letter band and no pull-quote treatment; the red serif statements on blush, one after another with even spacing, are the entire design. Each statement enters with the measured slide-and-fade entrance in §8A as it scrolls into view.

## §5 Full-bleed interior picture

A large-height red band (`#db404f`) whose entire surface is one full-bleed picture placeholder labelled `[ Dining room with round tables and pendant lights — placeholder ]`, cropping to fill, focal point centred, with the shaped divider edge at its top. No text, no caption bar. The placeholder panel itself should be a deep tint of the navy or red so the band still reads as a colour field, with the label small in white in a lower corner.

## §6 Design chapter

A small-height red band with white text. A small H4 chapter label, "Design", then an H2 statement wrapping to about three lines: "It was made to feel like a dream. A place you had never seen before, but somehow familiar. Every detail mattered. It was soft, colourful, and alive." Left-aligned, wide measure, no picture in this band.

## §7 Interior grid and pull-quote

A white band. First a grid of eight interior picture placeholders in portrait and landscape mixes — labelled, in order, `[ Round table with wooden chairs and pendant lights — placeholder ]`, `[ Long counter with bar stools — placeholder ]`, `[ Curved bar with arched shelves — placeholder ]`, `[ Pink sofa and blue chairs — placeholder ]`, `[ Geometric floor tiles and plants — placeholder ]`, `[ Circular booths under pendant lights — placeholder ]`, `[ Arched bottle shelves — placeholder ]`, and `[ Round booths with pink seating — placeholder ]`. The grid is an editorial collage rather than a uniform matrix: tiles span different column widths on a fluid grid with narrow gutters, rows are uneven, and on mobile the collage collapses to a single column of full-width tiles in the same order. Tiles have square corners and no captions beyond their placeholder labels.

Below the grid, still on white, the pull-quote as a centred H1 in red: ""One of the most beautiful restaurants I have ever been to."" Beneath it, the attribution in body sans, centred: "Elena Voss, television chef". The quote is large enough to wrap to two or three lines; keep the quotation marks as part of the text.

## §8 Full-bleed picture and bathrooms marquee

Another large-height red band filled by a single full-bleed picture placeholder, `[ Arched doorway with a green plant — placeholder ]`, no text. It is followed by a blush band of small height containing the first scrolling-text band: the single phrase "Including the pretty bathrooms." repeated to fill the width, set in the display serif at H1 scale (the measured marquee text size is `4rem` before fluid scaling), red on blush, travelling continuously to the right in a seamless loop, never pausing on hover. The text does not travel in a straight line: it rides a pronounced wave, rising and falling as it moves, with the measured wave frequency and intensity recorded in §8A. Implement it as text on an animated wave path or as per-word vertical offsets following a sine curve; either is acceptable if the phrase visibly undulates while travelling. The band has vertical padding of about three percent and no fade mask at its edges — words are clipped hard by the viewport. A visually hidden static copy of the phrase must be present for assistive technology, and the moving copy must be hidden from it.

## §9 Bathroom pictures

A white band with a row of four portrait picture placeholders: `[ Yellow-tiled bathroom with oval mirror — placeholder ]`, `[ Pink-tiled bathroom with round lights — placeholder ]`, `[ Green-tiled bathroom with oval mirror — placeholder ]`, and `[ Small sink and wall light — placeholder ]`. Four across on desktop with narrow gutters, two across on small tablets, one across on phones. Square corners, labels small in red beneath or inside each tile.

## §10 Cinema chapter

A navy band (`#0e1736`) of custom height with white body copy and pale-rose headings. Two H3 statements, left-aligned, wide measure:

1. "I love films. I love everything about them: the plots, the twists, escaping into another world. The photography, the lighting, the editing."
2. "But mostly I love the shared experience of sitting in a dark room and watching a story with other people. So we built a small cinema, the Blue Room, to celebrate those moments."

The chapter name "the Blue Room" is part of the sentence, not a separate heading or link. Below the text, a large-height red band filled by one full-bleed picture placeholder, `[ Cinema doorway and softly lit hallway — placeholder ]`, then a navy band with three cinema picture placeholders in a row: `[ Small cinema with blue seats and yellow curtains — placeholder ]`, `[ Blue upholstered seats and wall sconces — placeholder ]`, and `[ Projector beam over empty seats — placeholder ]` — captions may describe colour even though the placeholders themselves stay within the measured palette. Then a second large-height red full-bleed picture band, `[ Cinema seats seen from the screen — placeholder ]`, closes the chapter. The alternation of navy text, red picture, navy pictures, red picture is deliberate; keep it.

## §11 Food and drinks chapter

A white band of small height: an H4 chapter label in red, "Food and drinks", then an H2 statement: "Our food was grandmother cooking. If your grandmother happened to be a wonderful chef. It was rustic, abundant, and filled with flavour, colour, and love." Below it, a white band with four portrait dish placeholders in a row: `[ Sauce poured over sliced steak — placeholder ]`, `[ Pot pie with roasted carrots — placeholder ]`, `[ Baked pasta with green sauce — placeholder ]`, and `[ Roast chicken with vegetable stew — placeholder ]`.

Then the second full-screen moving-image band: medium height, full-bleed, no text, labelled `[ Weekend brunch service — moving image placeholder ]`, with the same slow looping pan as §3 and the shaped divider edge at its top. It is followed by a blush band containing only the single-line H1 chapter label "Dining" in red, set almost flush with near-zero band height, then a small-height red band filled by one full-bleed picture placeholder, `[ Brunch table from above — placeholder ]`.

## §12 Winter-menu marquee and dishes

A blush band with the second scrolling-text band: two alternating items, "Winter menu" and a heart glyph "❤️", repeated to fill the width, display serif at H1 scale, red on blush, travelling continuously to the right in a seamless loop, never pausing on hover, with item spacing of about `0.5em` and vertical padding of about three percent. Unlike §8 this band travels in a straight line with no wave. The heart is a text glyph between repetitions, not an image. Provide the same visually hidden static copy and hide the moving copy from assistive technology.

Below it, a white band with four portrait winter-dish placeholders: `[ Shellfish pasta with tomatoes — placeholder ]`, `[ Berry trifle with a spoon — placeholder ]`, `[ Colourful macarons — placeholder ]`, and `[ Sliced duck with mushrooms — placeholder ]`. Then a pale-rose band with the press quote as a centred H1 in red, ""One of the top twenty restaurants in the city"", a small press-logo placeholder beneath it labelled `[ Press logo — placeholder ]`, and a centred pill-shaped primary button "Learn more" pointing to `https://marigold-room.example/`, red-filled with white text, fading slightly on hover with the measured button row in §8A.

## §13 First picture reel

A full-bleed gallery reel exactly one viewport tall (`100vh`), on the blush ground, showing five portrait picture placeholders in a horizontal strip: `[ Yoghurt bowl with citrus and mint — placeholder ]`, `[ Toasted sandwich with a fried egg — placeholder ]`, `[ Skillet dish cut at the table — placeholder ]`, `[ Pasta rolls with a small salad — placeholder ]`, and `[ Two children with hot chocolate — placeholder ]`. Pictures are tall, roughly three-quarters of the viewport height, cropped to fill, with narrow gaps; the strip overflows sideways and is moved by two round-cornered control buttons overlaid at the left and right edges, vertically centred: white-backed, black chevron glyphs, about `28px` glyph size with `8px` padding, resting at reduced opacity and reaching full opacity on hover or focus with the measured control fade in §8A. The buttons are labelled "Previous Slide" and "Next Slide" for assistive technology. There are no captions, no counter, and no dots. Clicking a picture opens the lightbox (§15); the reel itself does not auto-advance — any auto-advance timing is not recorded, so do not invent one. On touch devices the strip also scrolls natively sideways with snap points.

## §14 Drinks chapter

A blush band with the single-line H1 label "Drinks" in red, near-zero height, flush against the band below. Then a white band with four portrait cocktail placeholders: `[ Pink cocktail with peach slices — placeholder ]`, `[ Blue cocktail with edible flowers — placeholder ]`, `[ Three cocktails on the bar — placeholder ]`, and `[ Cocktail with an orange twist — placeholder ]`. Then a blush band with the single-line H1 statement in red, "House beer and signature cocktails", then a blush band with one wide picture placeholder, `[ Glass of house beer beside a pink cocktail — placeholder ]`, centred at about two-thirds of the content width.

## §15 Lightbox

Both reels share one lightbox. Clicking any reel picture opens a fixed, full-viewport overlay on white, showing that picture large and centred with its placeholder label, a close button at the top corner (an × glyph, labelled "Close"), and previous/next chevron buttons at the sides labelled "Previous Slide" and "Next Slide". Opening fades the overlay in with the measured lightbox timing in §8A; stepping between pictures cross-fades the picture with the measured picture-fade timing. The lightbox traps focus while open, closes on Escape or the close button, returns focus to the originating picture, and locks page scroll behind it. There is no caption text beyond the placeholder label, no thumbnail strip, and no counter.

## §16 Branding chapter

A white "bold" band — white ground, black headings, red body copy: an H4 chapter label "Branding", then an H2 statement in black: "I wanted everything we made to feel part of a whole, while still being its own thing. From the logo to the menus, the plates and the cutlery, our posters and our uniforms, starting with our signature pattern, taken from the main floor tiles." Then a medium-height red band filled by one full-bleed picture placeholder, `[ Signature floor-tile pattern — placeholder ]`, whose hatch should be a repeating geometric diamond motif in red and blush to stand in for the tile pattern.

Then three white-bold picture bands in sequence: four portrait placeholders (`[ Server pouring wine — placeholder ]`, `[ Logo with founding year — placeholder ]`, `[ Coffee bag with patterned side — placeholder ]`, `[ Patterned envelope with wax seal — placeholder ]`); one large-height inset band filled by a single picture placeholder, `[ Menu cover in bright colours — placeholder ]`, its background stopping short of the viewport edges; four more portrait placeholders (`[ Patterned folder with fabric samples — placeholder ]`, `[ Happy-hour poster with two cocktails — placeholder ]`, `[ Bingo-night poster — placeholder ]`, `[ Overhead table of labelled dishes — placeholder ]`); a second large-height inset single-picture band, `[ Festive dishes arranged as a tree — placeholder ]`; and finally two wide placeholders side by side, `[ Patterned napkin and glassware — placeholder ]` and `[ Cutlery on patterned cloth — placeholder ]`. The rhythm of grid, inset single, grid, inset single, pair is the design; keep the counts and the inset treatment.

## §17 Good times chapter

A white band of small height: H4 chapter label "Good times" in red, then an H2 statement: "We had some great times at The Marigold Room. At its best we filled the place with life, laughter, and love. We have closed, but the memories live on." Then a medium-height red band filled by one full-bleed picture placeholder, `[ Full room at night — placeholder ]`, then a white band with four portrait placeholders: `[ Friends laughing at the bar — placeholder ]`, `[ Birthday candles on a cake — placeholder ]`, `[ Staff group portrait — placeholder ]`, and `[ Last-night toast — placeholder ]`.

## §18 Second picture reel

A second full-bleed gallery reel, again exactly `100vh`, on the blush ground, with seven portrait picture placeholders: `[ Morning coffee at the counter — placeholder ]`, `[ Chef plating at the pass — placeholder ]`, `[ Cinema queue with popcorn — placeholder ]`, `[ Dessert trolley — placeholder ]`, `[ Window seat in afternoon light — placeholder ]`, `[ Bartender shaking a cocktail — placeholder ]`, and `[ Empty room before opening — placeholder ]`. Same controls, same behaviour, and same lightbox as §13 and §15; the two reels keep independent positions.

## §19 Thank-you letter and close

A white band of small height carrying the closing letter in red, left-aligned, wide measure: an H4 chapter label "Thank you", then three H2 statements:

1. "Creating this place was incredibly hard, for many reasons, and closing it after all that work was devastating, but in the end it was exactly what I needed to do."
2. "I want to end with gratitude: to everyone who made this possible, our guests, our staff, our designers, our builders, and everyone else. Time is the most valuable thing we all have."
3. "And I am so grateful you gave your time to my dream, which lives on in Saffron, a new place by chef Marta Lind." — where the name Saffron is a placeholder link to `https://marigold-room.example/`, black and underlined with the measured hover.

The page ends with the founder's signature as an H3, "Tomas", on its own line, followed by the red oval logo placeholder again at small size, centred. There is no footer, no copyright line, no social links, and no back-to-top button; the signature and the mark are the close.

## §8A Motion Table

Priority order for every row: live observation first, then stylesheet values, then script literals, then observation. Anything not observed in any of those is listed as not recorded and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Each band's content wrapper | Content held transparent, then revealed | 2000ms | linear, keyframes ease | live observation |
| Scroll into view | Headings, picture tiles, scrolling-text bands, button container | Fade in while rising from a `30%` downward offset to rest, staggered per element with delays up to about 592ms | 600ms | ease | live observation |
| Scroll into view | Chapter labels and large paragraph | Fade in only, no movement, same stagger | 600ms | ease | live observation |
| Load | Reel pictures | Fade in from transparent to opaque | 600ms | cubic-bezier(.4,0,.2,1) per keyframe | live observation |
| Hover | "Learn more" pill button | Opacity fades to about 0.8 | 100ms | linear | live observation |
| Continuous | Bathrooms scrolling text (§8) | Travels right in a seamless loop on a wave path, wave frequency 8, wave intensity 150, speed factor 1, never pauses on hover | not recorded | linear travel | script values; loop period not recorded |
| Continuous | Winter-menu scrolling text (§12) | Travels right in a seamless loop in a straight line, wave intensity 0, speed factor 1, never pauses on hover | not recorded | linear travel | script values; loop period not recorded |
| Hover / focus | Reel previous/next buttons | Opacity from 0.75 to 1 | 600ms | cubic-bezier(.4,0,.2,1) | stylesheet |
| Click picture | Lightbox overlay | Fade in | 400ms | not recorded | stylesheet |
| Click next/previous in lightbox | Lightbox picture | Cross-fade to the next picture | 400ms | cubic-bezier(.2,.6,.3,1) | stylesheet |
| Hover | Inline text links (founder name, successor name) | Underline grows from left to full width, colour shifts | 600ms colour, 300ms underline | cubic-bezier(.19,1,.22,1) | stylesheet and script |
| Continuous | Moving-image placeholder bands (§3, §11) | Slow sideways pan of the placeholder pattern, looping | not recorded | not recorded | observation only; do not invent a period, use a gentle pan and note the substitution in a comment |
| Click next/previous | Reel strip | Strip moves to the next picture | not recorded | not recorded | not recorded; reuse the 600ms control-family easing and note the substitution in a comment |
| Scroll | Full-bleed picture bands | Parallax or image-effect treatment | not recorded | not recorded | not recorded; keep pictures static rather than inventing an effect |
| Hover | Picture tiles | Any zoom or overlay change | not recorded | not recorded | not recorded; keep tiles static on hover |

Entrance movement must never hide content permanently: if scripting fails or reduced motion is preferred, every statement and tile is simply visible. The two scrolling-text bands are the only perpetual motion besides the placeholder pan, and both stop under `prefers-reduced-motion`, leaving their static accessible copies in place.

## Responsive

The single structural breakpoint is `767px`: at and below it the page is in its mobile layout, above it the desktop layout; a secondary `575px` step only tightens spacing. Page padding stays `4vw` at all widths and the content column never exceeds `1420px`. On mobile, heading sizes step down fluidly toward roughly sixty percent of desktop, the letter and statement measures become full-width, and centre-aligned bands stay centre-aligned. The interior collage (§7) collapses to one column; four-across picture rows (§9, §11, §12, §14, §16, §17) become two across on small tablets and one across on phones; the cinema three-across row (§10) and the branding pair (§16) stack vertically. Both reels remain `100vh` with sideways overflow and edge controls on every width, pictures keeping their tall crop; the lightbox picture fits within the viewport with its controls still reachable by thumb. The scrolling-text bands keep their `4rem`-scale type relative to the fluid heading scale, keep travelling right, and keep the wave on the bathrooms band; they are clipped by the viewport at all widths. The inset branding bands (§16) keep their inset on mobile, narrowed proportionally. Nothing is hidden on mobile that is visible on desktop: every chapter, picture, quote, and letter paragraph appears in the same order.

## What does not exist

- No header, navigation menu, logo link, or cart anywhere on the page.
- No footer, copyright line, social-media links, or back-to-top button.
- No menu pages, price lists, opening hours, address, map, or reservation or ticket booking of any kind.
- No newsletter form, contact form, search, or account sign-in.
- No cookie banner, consent bar, announcement bar, chat widget, or pop-up of any kind.
- No auto-advancing slideshow, picture counter, thumbnail strip, or dot navigation in either reel.
- No captions under reel pictures and no credits under any picture.
- No colour outside the six measured values, no gradients except a soft scrim behind placeholder labels where needed for legibility, and no drop shadows.
- No second page: every chapter lives on this one scrolling page.

## Build

Build a single static page with semantic landmarks: one `main`, one `section` per band in the order specified, headings in the order specified, and lists for the picture grids and reel strips. Use CSS custom properties for the six palette values and the two type voices, a fluid type scale reaching the §1 desktop sizes, and the `767px` breakpoint as the only structural switch. Implement the shaped divider as one reusable clipped edge, the scrolling-text bands as duplicated content translating right in a seamless loop (the bathrooms band additionally offsetting words on a sine wave), the reels as overflow strips moved by their buttons with scroll-snap on touch, and the lightbox as a single dialog element shared by both reels with focus trapping and Escape handling. Entrances use an intersection observer adding a visible class, with content visible by default if the observer never runs. Placeholder media are styled boxes with captions and hatch or dot patterns in palette colours; there are no external assets of any kind. Keep the whole build dependency-free: plain HTML, CSS, and a small amount of vanilla script for the observer, reels, and lightbox.

## Verify

Check, in order: the page opens on the pale-rose announcement with the red oval mark and the closed headline, with no header above it; scrolling passes through the moving-image band, the full seven-paragraph letter, the design chapter, the eight-tile collage and pull-quote, the wavy bathrooms band and four bathroom tiles, the navy cinema chapter with its three pictures, the food chapter, the second moving-image band, the Dining label, the straight winter-menu band with its heart glyph, the press quote, the five-picture reel, the drinks chapter, the branding chapter with its tile-pattern band and inset singles, the good-times chapter, the seven-picture reel, and the thank-you letter ending in the signature and mark, with no footer after it. Confirm both scrolling bands travel right, never pause on hover, and stop under reduced motion while their static text remains available to assistive technology. Confirm reel buttons move each strip independently, pictures open the lightbox, lightbox next/previous cross-fades, Escape closes and restores focus, and every control is reachable and visibly focused by keyboard. Confirm only the six palette values appear, headings are the bold display serif and captions the rounded sans, no real name, place, price, or external link appears anywhere, and at a `390px` width every chapter stacks in order with no horizontal page scroll except inside the two reels.
