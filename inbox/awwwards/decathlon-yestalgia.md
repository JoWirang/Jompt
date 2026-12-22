---
title: Popwave Rewind — A Retro Sport Capsule
sourceUrl: https://decathlonyestalgia.com/fr/
siteType: Games & Sports
author: agot
tags: retro, sportswear, capsule, illustration, playful
---

# Popwave Rewind — A Retro Sport Capsule

## Role

You are a senior front-end engineer and motion designer building a single-page campaign site for a fictional retro sportswear capsule collection. Work as if a design reviewer will compare colour, type scale, product order, and animation timing against a reference. Measured values in this specification are exact requirements. Inferred values describe the effect to reproduce with the numbers given. The page is loud, warm, and nostalgic: pale pink fields, hot pink and acid yellow accents, enormous condensed uppercase headlines, looping muted video placeholders, illustrated characters, and a numbered product list. It must still be fast, accessible, and fully usable with a keyboard.

## Goal

Build one self-contained page for Popwave Rewind, a fictional capsule that remixes the graphic language of eighties and nineties sport: roller skates, boomboxes, cassette players, bold colour blocking, and carefree movement. The visitor journey is: a minimal top bar with a menu button, a language switcher, and a shop link; a hero with looping video, a giant stacked headline, and a "by your side since nineteen seventy-six" line; a grid of thirteen products with names and amounts written in words; an artist portrait section telling the story of the illustrator behind the capsule; a family of five illustrated characters; a heritage story about a retro running shoe; a lookbook strip; and a footer with a numbered index of every product plus legal and credits links. There is no checkout on this page; product cards link outward to placeholder anchors.

## Rules

- Use only the fictional brand, artist, characters, product names, and copy in this prompt. No real company, artist, city, team, or publication name may appear anywhere.
- Every photograph and video is a labelled placeholder: a flat tinted box with a centred caption such as "Placeholder video: skater in violet tracksuit, looping, muted". Never embed real footage or a real person's image. Video placeholders show a small play glyph and the word "loop" so the intent is clear without motion.
- Amounts are written in words, for example "twenty", "forty-five", "ninety". No currency symbols, no currency codes, no numeric prices, no phone numbers, no postal addresses.
- Contact, if shown, is hello@popwave-rewind.example and must never be the last thing in a sentence; always add words after it.
- One document, embedded styles and scripts. No network fonts are required; use the stacks in section 1.
- Reduced motion: stop every loop, show all revealed content immediately, remove clip-path and transform transitions, and keep the layout identical.
- Keyboard focus must be visible everywhere; the menu, language switcher, product cards, and footer index are all operable without a pointer.
- Do not add anything listed under "What does not exist".

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet variables:

- Pale pink field: #e9dae6. This is the dominant section background for the hero, collection, and artist blocks.
- Hot pink accent: #eaa0cd. Product card panels, character backdrops, and hover fills.
- Acid yellow accent: #d7dd44. Badges, underline strokes, the shop button, and small graphic shapes.
- Ink: #000000 for headlines and primary text; white #ffffff for text on ink and for card surfaces.
- Light grey surface: #f4f4f4 for alternating lookbook tiles.
- Supporting illustration colours, used only inside placeholder captions and decorative shapes, never for body text: violet #9b51e0, orange #ff6900, amber #fcb900, green #00d084, sky #8ed1fc, and pale pink #f78da7.
- Scrim over video placeholders where text overlaps: rgba(0, 0, 0, 0.5).

Typography:

- Family: a variable grotesque stack, "Roboto Flex", ui-sans-serif, system-ui, sans-serif. Headlines use the condensed end of the width axis; labels use the expanded end.
- Giant display title: uppercase, font-size 14vw on desktop and 25vw on small screens, font-weight 535, font-stretch 33%, line-height 0.85. This is the hero and section-title voice; words stack one per line and may bleed to the viewport edges.
- Secondary display lines: uppercase, 5vw, weight 600, line-height 0.95.
- Labels: uppercase, 12px, weight 600, line-height 1, font-variation-settings width 151, letter-spacing 0.04em. Used for product names in the footer index, menu items, and metadata.
- Body copy: 16px to 18px, line-height 1.55, maximum measure 68 characters.
- Product card name: 14px label style; amount line: 14px, weight 600.
- Footer index numbers: label style, tabular, shown in square brackets such as [01].

Layout constants: content side padding 24px on mobile and 48px on desktop; product grid gap 16px; section vertical padding 96px on mobile and 128px to 192px on desktop; cards are square, aspect-ratio 1, with square corners everywhere. There are no rounded corners in this design except pill buttons and circular badges. Decorative satellite shapes, small circles, stars, and squiggles in the accent colours, float at low z-index behind content and never intercept pointer events.

## §2 Top bar and menu

A fixed top bar, transparent over the pale pink field, z-index 50, padding 20px 24px on mobile and 24px 48px on desktop. Left: a "Menu" button in label style with a two-line burger glyph. Centre on desktop, left-of-centre on mobile: the wordmark "POPWAVE REWIND" in condensed uppercase at 28px. Right: a language switcher showing the current code "EN" with a chevron, and a pill button "Shop" in acid yellow #d7dd44 with ink text, padding 12px 26px, border-radius 999px. Opening the menu reveals a full-viewport overlay in hot pink #eaa0cd with four giant links stacked at 14vw condensed uppercase, line-height 0.9: "Shop", "The Collection", "About the Artist", "Lookbook". Each link slides up from a mask with a 100ms stagger when the overlay opens, and a "Close" button sits top-right. The language switcher opens a small list with the codes EN, FR, IT, ES, DE; choosing one updates the displayed code and closes the list without navigating or translating the page. The shop pill scrolls to the collection section. On scroll past the hero the top bar gains a pale pink background at 90% opacity with a hairline bottom border; before that it stays transparent. Escape closes the menu and the language list and returns focus to the button that opened them.

## §3 Hero

The hero fills at least 100vh on the pale pink #e9dae6 field. Behind everything, a full-bleed looping video placeholder, caption "Placeholder video: friends skating and dancing in retro sportswear, muted loop", fill #eaa0cd, with a soft scrim where text sits. Foreground composition: top-left, the line "By your side" then "since nineteen seventy-six" in secondary display size; centre, the giant stacked headline in ink, three lines: "DIVE INTO" / "THE MOST VIBRANT" / "DECADE THERE IS", each line masked and revealed upward in sequence. A rotating circular badge, 120px diameter on desktop and 84px on mobile, acid yellow with ink label text around its edge reading "retro capsule • popwave rewind •", sits overlapping the headline's lower right and rotates continuously (see motion table). A scroll cue at bottom centre: the label "Scroll" with a downward arrow that bobs gently. Small satellite shapes in violet, orange, and green dot the empty corners. On mobile the headline uses the 25vw step, the "since" line drops below it, and the badge moves to the lower left so nothing overlaps the scroll cue. The hero video placeholder must be labelled and must not autoplay anything real; it is a static box with a play glyph.

## §4 The collection grid

Section background #e9dae6, padding top 96px, bottom 96px, side padding as section 1. A section header row: giant title "THE COLLECTION" at 14vw on desktop, and a short intro paragraph right-aligned on desktop, stacked on mobile: "Thirteen pieces that borrow the colours, cuts, and confidence of the schoolyard years. Every item is a small time machine you can wear." Below, a grid of thirteen product cards. Desktop: three columns. Tablet: two columns. Mobile: one column of wide cards, or two narrow columns if names still fit at 12px; choose one column to be safe. Each card: a square visual area, aspect-ratio 1, fill alternating #eaa0cd, #d7dd44, #f4f4f4, and #ffffff, containing a centred placeholder caption naming the garment, plus a small pagination row of 18px by 18px dots when the card has more than one view; the active dot is ink, inactive dots are ink at 30% opacity. Under the visual: product name in label style and the amount in words. The thirteen fictional products, in exact order, are: one, Graphic Tee in Rose, amount twenty; two, Retro Runner in Violet, amount forty-five; three, Track Jacket in Violet, amount thirty-five; four, Graphic Sweatshirt in Grey, amount thirty; five, Track Pants in Violet, amount thirty; six, Cropped Tee in Violet, amount fifteen; seven, Flared Legging in Rose, amount twenty-five; eight, Gym Bag in Green and Rose, amount thirty; nine, Shorts in Green, amount eighteen; ten, Sunglasses in White and Orange, amount twenty; eleven, Cap in Ecru and Green, amount twelve; twelve, Roller Skates in Violet, amount ninety; thirteen, Socks in White and Green, amount fifteen. Cards reveal with a clip-path wipe from the bottom plus a slight rise as they enter the viewport, staggered by column position. Hovering a card scales its visual placeholder to 1.04 and fills the name label background with acid yellow. The whole card is one link with an accessible name including product and amount in words.

## §5 About the artist

Section background #e9dae6, vertical padding 128px mobile and 192px desktop. Layout: a large portrait placeholder on one side, aspect-ratio 3:4, width about 450px on desktop and 180px in the compact treatment, caption "Placeholder portrait: illustrator at a drawing table surrounded by colour swatches", and text on the other side. The greeting is set as stacked display lines: "hello," / "I am" / "Mara Lumiere" / "artist" / "based" / "in a" / "sunny" / "studio." The name is fictional, written without accent marks, and no real city names appear anywhere. Then two body paragraphs. First: "Mara Lumiere is an illustrator working mainly on collaborations with brands, across illustration, motion design, and mural art. Her colourful, resolutely positive universe stages expressive characters moving through vibrant settings, often tinged with nostalgia." Second: "For this capsule she dove back into childhood memories marked by the nineties. Through two characters she reinterprets the graphic codes of that era: vivid colours, Memphis-inspired shapes, and the carefree energy of an emblematic decade. Roller skates, boomboxes, cassette players, and audio tapes become the centre of a retro, sunlit world where movement, music, and freedom hold the essential place. The capsule becomes a voyage through time, between personal memory and collective culture." Decorative illustrated shapes float around the portrait. On mobile the portrait stacks above the greeting at full width.

## §6 The family

A horizontal character strip titled "The Popwave Family" in secondary display size. Five character cards in a row on desktop, horizontally scrollable with snap points on mobile, each card 260px wide on desktop: a square placeholder illustration in an accent colour and a label beneath. In order: "The Grandparents", "The Daughter", "The Son", "The Mother", "The Father". Each placeholder caption describes the character's outfit and prop, for example "Placeholder illustration: grandparents in matching tracksuits holding a boombox". Cards tilt alternately by minus two degrees and plus two degrees, straightening to zero on hover or focus. The strip appears twice in the reference flow, once as a marquee-like row and once as a static row; implement it once as the scrollable strip and once as a slow infinite marquee beneath it, pausing on hover and under reduced motion.

## §7 Heritage shoe story

A two-column editorial block. Left: a large square placeholder, caption "Placeholder video: retro runner shoe rotating on a pink backdrop, muted loop", with two smaller video placeholders stacked beneath it. Right: heading "It all begins in the schoolyard" at 5vw, then two paragraphs. First: "It all begins in the excitement of eighties schoolyards, before our vision took shape with a first track spike. The Retro Runner draws on that rich past to extend the running range, offering a silhouette that crosses eras." Second: "Alongside its sibling model, it stands today as the trump card of retro-tech fans. Its clean design follows a minimalist aesthetic without ever neglecting comfort, offered at a very accessible amount. It is the ideal pair for anyone seeking a precise retro-technical style and absolute lightness in everyday life." Below the paragraphs, a pill button "Discover the Retro Runner" in ink with white text. The video placeholders fade in when loaded in the reference; here they fade in when they enter the viewport.

## §8 Lookbook and footer index

Lookbook: a full-width strip of six square tiles in a row on desktop, two rows of three on mobile, alternating video and still placeholders with captions such as "Placeholder lookbook frame: violet tracksuit against a yellow wall". Tiles reveal with the same clip-path wipe as product cards. Footer: ink background #000000, white text, padding 96px 48px 48px. Top: the wordmark at 14vw condensed uppercase in white, bleeding to the edges. Middle: a numbered index of all thirteen products in label style, two columns on desktop and one on mobile, each row showing the name, its bracketed number from [01] to [13], and the amount in words, in the same order as section 4. Bottom row: links "Legal Notice" and "Credits", the contact line "Write to hello@popwave-rewind.example for capsule questions", and "Copyright 2026 Popwave Rewind". Footer index rows fade and shift slightly on hover; the whole row is a link to the matching card anchor.

## §8A Motion Table

Sources are labelled honestly. CDP means recorded rendered in a real browser during capture. CSS means measured in the stylesheet with the trigger not recorded. JS means a literal in the script bundle. Trust order is CDP, then CSS, then JS. Smooth scrolling in the reference uses a lerp-based scroller; reproduce the feel with native scrolling plus the reveal timings below, or a free smooth-scroll library, but never let it break keyboard scrolling or anchor jumps.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Card enters viewport | Product visual, clip-path inset | inset(100% 0 0 0) → inset(0 0 0 0) | 1600 / delay 0, 100, 200, 300, 400 by column | cubic-bezier(0.77, 0, 0.175, 1) | Once only, threshold 15% | CSS transition with IntersectionObserver; free alternative: WAAPI | Fully visible at once | CDP |
| 2 | Card enters viewport | Product visual inner, transform translateY | 60px → 0 | 1600 / same delay ladder as row 1 | cubic-bezier(0.77, 0, 0.175, 1) | Once only | CSS transition; free alternative: WAAPI | No movement | CDP |
| 3 | Label enters viewport | Product and footer labels, opacity | 0 → 1 | 1000 / delay 100 for name labels, 400 for amount labels | cubic-bezier(0.215, 0.61, 0.355, 1) | Once only | CSS transition | Visible at once | CDP |
| 4 | Headline enters | Giant title lines, opacity and translateY mask | opacity 0, y 40px → opacity 1, y 0 | 1000 / stagger 120 per line | cubic-bezier(0.215, 0.61, 0.355, 1) | Once only | GSAP; free alternative: WAAPI | Visible at once | CDP for opacity, JS for stagger |
| 5 | Media ready | Video and image placeholders, opacity | 0 → 1 | 200 / delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | Fires when the tile is in view | CSS transition | Visible at once | CDP |
| 6 | Pagination state | Card dots, opacity | 0.3 → 1 for active, reverse for inactive | 1000 / delay 300 | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition | Instant | CDP |
| 7 | Footer label hover or reveal | Footer index labels, opacity | 0.6 → 1 | 300 / delay 0 or 300 on reveal | cubic-bezier(0.215, 0.61, 0.355, 1) | Reveal once; hover repeats | CSS transition | Instant | CDP |
| 8 | Carousel settle | Lookbook or family carousel list, opacity | 0 → 1 | 1000 / delay 0 | ease-out | Once only | CSS transition; free alternative: scroll-snap alone | Visible at once | CDP |
| 9 | Menu open | Overlay links, translateY mask | y 110% → 0 | 600 / stagger 100 | cubic-bezier(0.645, 0.045, 0.355, 1) | Locks page scroll while open | GSAP; free alternative: WAAPI | Links visible at once | JS, overlay untriggered in capture |
| 10 | Ambient | Rotating badge, transform rotate | 0deg → 360deg, infinite | 12000 linear infinite | linear | Runs always; pause off-screen | CSS keyframes; free alternative: none needed | Static badge | CSS, untriggered in capture |
| 11 | Ambient | Character marquee, translateX | 0 → -50%, infinite | 30000 linear infinite | linear | Pauses on hover | CSS keyframes | Static row | JS, untriggered in capture |
| 12 | Character hover | Family card, transform rotate | -2deg or 2deg → 0deg, scale 1 → 1.03 | 300 / delay 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | No tilt at any time | CSS, untriggered in capture |
| 13 | Card hover | Product visual placeholder, transform scale | 1 → 1.04 | 300 / delay 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | None; disabled on touch | CSS transition | No scale | CSS, untriggered in capture |
| 14 | Playful accent | Satellite shapes, transform scale and rotate | scale 0.6 → 1 with overshoot | 500 / stagger 80 | elastic.out(0.5, 0.3) | Once when section enters | GSAP; free alternative: WAAPI with a spring-like cubic-bezier(0.34, 1.56, 0.64, 1) | Shapes at rest size | JS |
| 15 | Link hover | Text links, background-size underline | 0% → 100% width | 600 / delay 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | None | CSS transition | Underline instant | CSS, untriggered in capture |
| 16 | Loading state | Video placeholder spinner ring, rotate | 0deg → 360deg, infinite | 1000 linear infinite; ring variant 2000 linear infinite | linear | Only while a tile is pending | CSS keyframes | No spinner; caption shown instead | CSS, artefact only, do not count as content motion |
| 17 | Scroll cue | Arrow, translateY bob | 0 → 8px → 0, infinite | 1600 ease-in-out infinite | ease-in-out | Fades out after 200px of scroll | CSS keyframes | Static arrow | CSS, untriggered in capture |

Capture honesty note: eighty-eight rendered animation events were recorded during capture, dominated by the clip-path card wipes at 1600ms, label fades at 1000ms with 100ms and 400ms delays, media fades at 200ms, and footer label fades at 300ms. Spinner rotations are loading artefacts and are excluded from the genuine count. Menu, marquee, badge, and hover rows come from stylesheet or script measurement and are labelled untriggered where they were not observed firing.

## Responsive

Primary breakpoint is 1024px: at and above it, the desktop grid, three-column collection, side-by-side artist block, and 14vw display type apply. Below 1024px: display type steps to 25vw, the collection becomes one column, the artist stacks, and the family strip scrolls horizontally with snap. Secondary breakpoints at 768px, 640px, 1400px, and 1680px adjust padding and cap the content width so lines never exceed comfortable measure on very wide screens. Hover-only effects are wrapped in a hover-capable media query so touch devices never get stuck states. At a 390px viewport the document must be exactly 390px wide with no horizontal overflow, matching measured rendering, and the mobile page is long, roughly thirteen thousand pixels, because every card stacks; do not compress it with accordions. Touch targets are at least 44px tall, including pagination dots, which keep an 18px visual size inside a 44px hit area. Placeholder captions remain legible at 12px minimum at every width.

## What does not exist

No checkout, cart drawer, account menu, or search field. No numeric prices and no currency anywhere; amounts are words only. No size selector, colour swatch picker, quantity control, or stock message. No newsletter form, popup, cookie banner, or consent wall. No reviews, ratings, testimonials, or social feed embeds. No real video files and no audio; every moving image is a labelled placeholder. No blog, journal, or news list. No map, store locator, or address block. No dark-mode toggle. The language switcher changes only its displayed code; it does not translate the page. If a component is not described in sections 2 to 8, it does not belong on the page.

## Build

Build a single HTML document with embedded CSS and script. Structure: header with menu overlay and language list, main containing hero, collection, artist, family, heritage, and lookbook sections, then footer with the numbered index. One h1 only, the hero headline; section titles are h2; product names are h3 inside their card links. Reveals use IntersectionObserver adding an in-view class once, driving the clip-path, transform, and opacity transitions at the exact durations, delays, and easings in the motion table. The menu overlay traps focus while open and restores it on close. Placeholder boxes use role img with aria-labels repeating their captions; video placeholders additionally note "muted loop" in the label. Decorative satellite shapes are aria-hidden. Keep script under about 16 kilobytes. With scripting disabled, all content is visible, the menu links are reachable as a simple list, and no element is stuck at opacity zero: hidden initial states are applied from script only.

## Verify

Check each item and fix before finishing: the hero headline stacks in three lines at 14vw desktop and 25vw mobile with the rotating badge clear of the scroll cue; the menu overlay opens with staggered giant links, traps focus, and closes with Escape; the language switcher lists EN, FR, IT, ES, DE and updates only its code; thirteen product cards appear in the exact order of section 4 with amounts in words and no currency; card wipes run 1600ms with the 0 to 400ms delay ladder and cubic-bezier(0.77, 0, 0.175, 1); labels fade over 1000ms; the artist greeting names Mara Lumiere with no real city; the family strip shows the five characters in order with alternating tilt; the heritage block and lookbook use labelled placeholders only; the footer index runs [01] to [13] matching the grid; no horizontal overflow at 390, 768, 1024, or 1920px; reduced motion stops badge, marquee, spinner, and bob; keyboard focus is visible on menu, cards, dots, and footer rows; and a text search finds no real brand or artist name, no currency symbol, and no numeric price.
