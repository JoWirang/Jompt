---
title: Ember & Hound
sourceUrl: https://wattspet.com
siteType: Shopping & Retail
author: tole
tags: dog-food, supplements, orange, marquee, product-page
---

# Ember & Hound

## Role

You are a front-end developer building the website of Ember & Hound, a dog food and daily supplement company. The site has two views in one page. The homepage is a single centred column: a thin announcement bar whose messages rotate, a rounded bright-orange navigation bar, a full-width hero photograph panel with a huge white "E" overlapping it and the headline set on the right, a repeating "EMBER" marquee strip, a short centred introduction, a three-card "how it works" section, a three-product grid, a twelve-item ingredient grid with round "+" buttons, a horizontal twenty-eight-day timeline, a grid of review cards, a comparison table with check and cross marks, an email signup block, and a small footer. The second view is a product page for the daily chews: the same navigation, a large product photograph panel on the left and a buy box on the right with title, rating, price, a one-time/subscribe toggle, a quantity control and a black "ADD TO CART" button, then three benefit cards, a list of ingredient rows, a frequently-asked-questions block, the same footer, and a sticky mini buy box pinned at the bottom-right. The hero button and the first product card switch to the product view; the wordmark switches back. Every other control is inert, because where it leads or what it opens was never verified. No real photography is loaded: every image area is a labelled placeholder box in a warm tone, and no video or audio exists anywhere.

## Goal

The site should feel loud, warm, and cheerful, like a bag of good dog food designed by people who love dogs. Bright orange does the shouting: it fills the navigation bar, the marquee strip, the review accent card, and the small labels, while white and very pale grey carry the long reading sections and black carries the text and the purchase buttons. A chunky, rounded, very bold display lettering carries the huge hero letter and every headline; a clean plain sans-serif carries navigation, body copy, prices, and buttons; small uppercase labels with wide letter-spacing mark the section eyebrows. Motion is friendly and constant but never frantic: the announcement messages crossfade on a four-second cycle, the wordmark strip scrolls sideways forever, sections rise and fade in over a full second as they enter view with staggered delays, the three value cards zoom in more slowly, cut-out ingredient tiles drift a few pixels after the cursor, and link underlines sweep in on hover. Everything ends settled, readable, and still except the marquee and the announcement rotation.

## Rules

- Use only the fictional brand, products, prices, people, dogs, and copy in this prompt. Invent no further products, claims, reviews, dates, or contact details.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is a named colour word or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, keep the element settled or change it instantly, with no invented timing.
- The marquee really moves: build it as a continuous linear sideways scroll of the repeated word, one full loop in 39,720 ms on desktop and 11,840 ms on a narrow screen, starting after a 500 ms delay, repeating forever.
- The announcement bar really rotates its three messages, crossfading every 4,000 ms; do not leave it frozen on the first message.
- Scroll reveals run once per element over 1,000 ms with the recorded easing and staggered delays; nothing replays when scrolling back up, and nothing is left invisible if scripting fails.
- The paw mark in the comparison table stays still. A slow wag exists in the stylesheet values recorded below, but it was not seen running, so it is recorded only and not built.
- No cart drawer, checkout, account area, search, or email-capture pop-up is built, whatever the buttons say. "ADD TO CART" and the signup button are inert.
- The ingredient "+" buttons are inert circles; they open nothing and reveal no descriptions.
- Every photograph is a labelled placeholder box. Load no real image, logo, icon font, or media file.
- The only contact-style text allowed is the placeholder address given in the signup section, on an `.example` domain.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#ff4a00` — bright orange. The navigation bar, the marquee strip, eyebrow labels, the accent review card, check marks, and every orange accent.
- `#ffcf2a` — warm yellow. Small highlights only: the "New!" tag, star ratings, and the timeline milestone dots.
- `#c03800` — deep orange-red. Hover states on orange elements and the darker edge of orange panels.
- `#e6af99` — pale peach. Placeholder photograph fills, the introduction background wash, and soft card borders.
- `#641d00` — dark brown. The product photograph panel, the hero photograph panel's deep tone, and footer text.
- `#272d45` — dark navy. The comparison table header and the darkest text alternative where black would be too harsh.
- `#676986` — grey-blue. Secondary copy, captions, crossed-out comparison marks, and quiet metadata.

White and very pale grey are the page grounds, black is the main text and button colour, and a warm tan described in words fills the hero photograph placeholder. The red of the "New!" tag in the reference is carried here by the measured yellow above; add no red hex.

Type has three characters. Headlines and the huge hero letter use a very bold, chunky, rounded display face with tight line-height, set large and mostly in sentence case with full stops kept where the copy has them. Body copy, navigation, prices, and buttons use a clean, plain, neutral sans-serif at a comfortable reading size. Eyebrows and labels use that same sans-serif small, bold, uppercase, and widely letter-spaced. Buttons are uppercase, bold, and letter-spaced. No proprietary font name is specified; choose freely available faces with those characters.

## Announcement bar

A thin full-width bar at the very top, black ground with white centred uppercase text, one message visible at a time. Three messages rotate in this order: "FREE SHIPPING ON ORDERS OVER $30", "FREE STICKER PACK WITH EVERY ORDER", and "NEW: SUNRISE CHEWS ARE HERE". The bar changes message every 4,000 ms: the outgoing message fades out over 400 ms with an ease curve while the incoming message fades in over 400 ms with the same curve after a 400 ms delay, so the two crossfade rather than swap. The rotation runs continuously on desktop and mobile alike and never pauses for hover. The text is small, bold, and letter-spaced, and the bar keeps a constant height so nothing below it jumps.

## Navigation

Below the announcement bar sits a rounded bright-orange navigation bar, inset from the page edges with white showing around it, its corners generously rounded like a pill stretched wide. On the left, the wordmark "EMBER & HOUND" in the chunky display face, white, compact. The links read "SHOP", "WHY EMBER", "ABOUT", "REVIEWS", and "SHOP ALL", in white uppercase sans-serif, evenly spaced across the bar. On the right end sits a cart button labelled "Cart (0)". Hovering a link sweeps an underline in beneath it: a transform transition of 400 ms with an ease curve, the line growing from one side; it sweeps back out on mouse-leave over the same timing. The links themselves are inert and lead nowhere. The wordmark is the one working control: from the product view it returns to the homepage. On a narrow screen the links collapse behind a menu toggle at the left of the bar; the toggle opens a menu panel whose visibility and opacity change over 400 ms with an ease curve, the close control and panel content following with a 300 ms delay. The menu lists the same five links, all inert, and the toggle closes it again.

## Hero

The hero is a full-width photograph panel, rendered here as a warm tan placeholder box labelled "Photograph: a woman kneeling between two happy dogs". Overlapping the left half of the panel is a huge white letter "E" in the chunky display face, taller than the panel's text block, its right edge crossing in front of the photograph area. On the right side, over the panel, sits the headline "Brighter Every Morning" in large white display lettering, then the subheading "Real Meat. Daily Support. Brighter Each Day." in bold white sans-serif, then the paragraph: "Ember & Hound is the dog company built on a simple belief: real food, given daily, makes dogs healthier, happier, and harder to slow down. Nothing flashy. Just honest ingredients that work." Below the paragraph is a black pill button labelled "SHOP EMBER" in white uppercase. The button switches to the product view. On load, the hero call to action and the photograph panel reveal with the standard scroll-reveal: a 1,000 ms rise-and-fade with cubic-bezier(0.33, 1, 0.68, 1) easing and no delay. Hovering the button produces no recorded colour or size change; keep it visually still on hover apart from the cursor.

## Marquee strip

Directly under the hero, a bright-orange strip carries the word "EMBER" repeated in large white chunky display lettering, separated by wide spaces, scrolling continuously sideways in a seamless loop. The strip content is duplicated so the loop never shows a gap or a jump. One full loop takes 39,720 ms on a desktop-width screen and 11,840 ms on a phone-width screen, both after an initial 500 ms delay, linear easing, repeating forever. The strip never pauses on hover, carries no links, and its text is decorative: screen readers should meet the word once, not endlessly.

## Introduction

A centred text block on a pale peach wash. The heading reads "Brighter Every Morning" in the chunky display face, and beneath it one line: "The difference is in the food." Nothing else: no button, no image, generous white space above and below. The block reveals on scroll with the standard 1,000 ms rise-and-fade.

## How it works

The eyebrow label reads "THE EMBER WAY" in small orange uppercase. The heading reads "How Ember works for your dog". Three cards sit in a row, white on pale grey, each with a small placeholder icon box, a bold title, and one line of copy. The cards are: "Real meat first" — "Named meats lead every recipe, never meals or mystery powders."; "Targeted function" — "Each formula is built around one job: gut, coat, joints, or calm."; "Nothing wasted" — "Organs, broth, and whole foods used the way a dog would use them." Under the cards, centred, the closing line "Brighter each day" in the display face. The three cards are the slow zoomers of the page: each scales in over 1,600 ms with cubic-bezier(0.85, 0, 0.15, 1) easing, delayed 200 ms, 300 ms, 400 ms, and 500 ms across the row's elements in order, settling at full size. The heading and its paragraph reveal with the standard 1,000 ms rise-and-fade, and a dark button under the section, labelled "OUR STORY", reveals with a 400 ms delay; the button is inert. Small cut-out ingredient tiles around this section drift a few pixels toward the cursor as it moves, each move smoothed by a 50 ms linear transform transition; on touch screens they stay still.

## Meet the line

The heading reads "Meet the line". Three product cards in a row, each with a placeholder photograph box, a product name in bold, a one-line description, and a price. The first card carries a yellow "New!" tag in its corner and reads "Ember Sunrise Chews", "Daily Gut + Immune Chews", "$44.00". The second reads "Ember Hearth Bowls", "Complete & Balanced", "$37.00". The third reads "Ember Finishing Toppers", "Functional Meal Toppers", "$29.00". The first card switches to the product view; the other two are inert. Card photograph placeholders fade in over 400 ms with an ease curve as they load, the lazy-image fade used across the site. Prices are plain black sans-serif; no compare-at prices, badges beyond the "New!" tag, or star ratings appear on these cards.

## What's inside

The heading reads "What's inside matters." and the subheading "Real ingredients. Real function.", the subheading and its side paragraph revealing with a 200 ms delay on the standard reveal. Below is a grid of twelve ingredient tiles, four across on desktop, each tile a pale placeholder image box with the ingredient name beneath and a small round white "+" button in its corner. The twelve ingredients, in order: "Beef liver", "Chicken heart", "Beef kidney", "Chicken", "Salmon oil", "Turmeric", "Pumpkin", "Bone broth", "Blueberry", "Flaxseed", "Kale", "Probiotics". Hovering a "+" button turns it black while the others stay white; the change is fast, under half a second, and no exact duration was recorded, so change it instantly or with the shortest transition the browser gives you, inventing no number. The buttons are inert: clicking opens nothing, and no ingredient descriptions exist anywhere on the page. Small previous/next slider buttons sit at the section's edge; hovering one changes its colour over 400 ms with an ease curve, and both are inert.

## The 28-day difference

The heading reads "The 28-day difference." Beneath it: "What changes when you feed Ember daily." and the line "28 days of Sunrise Chews." A horizontal timeline runs across the section: a thin track with four yellow milestone dots labelled "Day 1", "Day 7", "Day 14", and "Day 28", each with one short line beneath — "First bowl, first wag.", "Stools firm up, energy steadies.", "Coat starts to shine.", "Brighter, bouncier, harder to slow down." The timeline is static: it does not fill, scrub, or animate as the page scrolls, and the dots are not buttons. The whole block reveals with the standard 1,000 ms rise-and-fade.

## Reviews

The heading reads "Real dogs. Real results.", with a small orange eyebrow above it and a short paragraph beside it, both revealing with a 200 ms delay. Below is a grid of review cards, white with soft corners, one card in the grid filled bright orange with white text. Each card holds a placeholder dog photograph box, a short quote, and a first name with a dog's name. The quotes, in order: "Our old boy runs to the bowl again." — Marta and Biscuit; "Two weeks in, the scratching just stopped." — Dev and Pepper; "Shiniest coat at the dog park, easily." — June and Maple; "Picky eater approved. Finally." — Tomas and Waffles; "Morning zoomies are back." — Priya and Rocket; "Gentle on a very sensitive stomach." — Alan and Noodle; "The vet asked what changed." — Rosa and Fig; "Worth every cent for this energy." — Sam and Juniper. The cards reveal one after another with the standard 1,000 ms rise-and-fade, delays stepping from 100 ms for the orange card through 200 ms, 300 ms, 400 ms, 500 ms, 600 ms, 700 ms, 800 ms, 900 ms, and 1,000 ms across the grid. The cards are not links and open nothing.

## Comparison table

The heading reads "Ember is different" and the subheading "What's the difference?" Below is a comparison table. Its header row is dark navy with white text: a paw mark, then "Ember & Hound", then "Typical kibble". Four rows follow, each with a label, an orange check mark in the Ember column, and a grey-blue cross in the other: "Real meat as the first ingredient"; "Named organs, never by-product meals"; "Targeted function in every recipe"; "No artificial colours or flavours". The paw mark in the header is a still graphic; it does not wag, pulse, or move in any way. The table reveals with the standard 1,000 ms rise-and-fade and contains no links or buttons.

## Join the pack

A bright-orange block with the heading "JOIN THE PACK" in large white display lettering, one line beneath — "One short email a month. Training tips, new recipes, and 10% off your first order." — then an email input with the placeholder "you@example.com" and a black button labelled "SIGN UP FOR EMBER". The input and button are inert: nothing submits, validates, or confirms, and no success message exists. No pop-up version of this signup appears anywhere on the site.

## Footer

A quiet footer on white: the wordmark "EMBER & HOUND" in dark brown display lettering, a small social icon placeholder that reveals with the standard 1,000 ms rise-and-fade and leads nowhere, and the line "© 2026 Ember & Hound". No link columns, address, or further copy exist.

## Product view — buy box

The product view keeps the announcement bar and navigation. The main row splits in two: on the left, a large placeholder photograph panel on a dark brown ground, labelled "Photograph: three tubs of Sunrise Chews with a sitting dog"; on the right, the buy box. The buy box opens with the title "Ember Sunrise Chews: Gut, Immune & Antioxidant Dog Supplement, 3-Pack", then the name "Sunrise Chews", the product name "Ember Sunrise Chews", and the support line "Gut, Immune & Antioxidant Support". A rating line shows yellow stars, "4.9", and "84" reviews. The price reads "$119.00". Two purchase options stack as selectable rows: "SUBSCRIBE & SAVE" with "Subscribe & Save 15% $101.15", and "ONE-TIME PURCHASE" with "ONE-TIME PURCHASE $119.00". Beneath them, two quiet notes: "SHIPS FREE OVER $30" and "60-day happiness guarantee". A quantity control with minus and plus buttons sits above a full-width black button labelled "ADD TO CART". The quantity buttons and the purchase rows may show their selected state, but "ADD TO CART" is inert: no cart opens, no drawer slides in, and the cart count in the navigation never changes. Hovering "ADD TO CART" produces no recorded colour or size change. The product view appears in its final visible state when switched to; there is no black-screen load fade and no entrance animation beyond the standard reveals of its lower sections.

## Product view — lower sections

Below the buy box, three benefit cards in a row headed "THE FIRST 28 DAYS", "WHAT'S IN EVERY SCOOP", and "How to use". The first card carries the line "Steadier energy and a shinier coat, usually inside four weeks." The "How to use" card reads: "Sunrise Chews should be fed daily for best results." Under "WHAT'S IN EVERY SCOOP", ten ingredient rows list, in order: "Beef liver", "Milk thistle", "Probiotics", "Digestive enzymes", "Turmeric", "Blueberry", "Pumpkin seed", "Bone broth", "Flaxseed", "Kale". The rows are plain text with hairline dividers; they do not expand. Below the cards, a block headed "FREQUENTLY ASKED QUESTIONS" holds four questions with short answers, all shown open: "How many chews a day?" — "One chew per ten kilograms of dog, given with the morning meal."; "Can puppies eat them?" — "Yes, from twelve weeks old, at half the adult amount."; "How does the subscription work?" — "A fresh tub arrives every thirty days; pause or cancel any time."; "What if my dog refuses them?" — "Crumble one over dinner, or claim the 60-day happiness guarantee." The footer follows, identical to the homepage footer.

## Sticky mini buy box

Pinned at the bottom-right of the product view, a small white card with soft corners and a shadow shows "Sunrise Chews", "$119.00", and a compact black "ADD TO CART" button. It is present from the moment the product view opens, stays fixed while the page scrolls, and its button is inert like the main one. It does not appear on the homepage.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Announcement rotation | Time | Announcement bar messages | Three messages crossfade in turn, one change every 4,000 ms; outgoing fades out, incoming fades in after the delay | 400 ms | 400 ms (incoming) | ease | opacity transition |
| Marquee | Continuous | Repeating "EMBER" strip | Seamless sideways scroll of the duplicated word, looping forever | 39,720 ms desktop, 11,840 ms mobile | 500 ms | linear | marquee (infinite) |
| Scroll reveal | Scroll into view / load | Headings, paragraphs, hero button and panel, review cards, footer icon | Rise a short distance while fading in, once per element; review cards stagger in grid order | 1,000 ms | 0–1,000 ms in 100 ms steps | cubic-bezier(0.33, 1, 0.68, 1) | animateIn |
| Value card zoom | Scroll into view | The three "how it works" cards and their row elements | Scale in from slightly small to full size, staggered across the row | 1,600 ms | 200 ms, 300 ms, 400 ms, 500 ms | cubic-bezier(0.85, 0, 0.15, 1) | zoomIn |
| Cursor parallax | Mouse move | Cut-out ingredient tiles near "How it works" | Tiles drift a few pixels after the cursor, each move smoothed | 50 ms | 0 ms | linear | transform transition |
| Nav underline | Hover | Navigation links | Underline sweeps in beneath the link, out on mouse-leave | 400 ms | 0 ms | ease | transform transition on the link underline |
| Ingredient "+" hover | Hover | Ingredient grid "+" buttons | Hovered button turns black, others stay white; fast, under half a second | not recorded | not recorded | not recorded | not recorded |
| Slider button hover | Hover | Ingredient section previous/next buttons | Button colour changes | 400 ms | 0 ms | ease | color transition |
| Lazy image fade | Load | Placeholder photograph boxes | Photograph areas fade in as they become ready | 400 ms | 0 ms | ease | opacity transition |
| Mobile menu | Tap | Menu toggle, panel, close control | Panel visibility and opacity change; close control and content follow | 400 ms | 300 ms (content) | ease | visibility and opacity transitions |
| Paw wag | Continuous | Paw mark in the comparison table header | Recorded from stylesheet values only; not seen running, so the paw is built still | 15,000 ms | not recorded | ease-in-out | pawWag (infinite) |
| Cart drawer | Click | Cart panel | Recorded only; no drawer is built and "ADD TO CART" is inert | 600 ms | 0 ms | cubic-bezier(0.87, 0, 0.13, 1) | transform and visibility transitions |
| Product view entrance | View switch | Product view | Appears in its final visible state; no load fade is built | not recorded | not recorded | not recorded | not recorded |
| Timeline | Scroll | 28-day timeline | Static track and dots; no fill or scrub | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the marquee and announcement rotation were both seen running continuously on desktop and mobile widths, the marquee at the two loop durations given. The scroll reveal's 1,000 ms duration resolves a value that stylesheet inspection alone left as an unresolved variable; its easing lives in the keyframes, not the effect. The paw wag and cart drawer rows are recorded for honesty and deliberately not built.

## Responsive

Two widths were exercised: a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the motion timings above held at both, with the marquee loop shortening on the narrow screen as recorded. On the phone, the navigation links collapse behind the menu toggle, the hero headline stacks over the photograph panel with the huge "E" behind it, the three-card rows and product grid stack into one column, the ingredient grid drops to two tiles across, the timeline keeps its four dots on one track with labels beneath, review cards stack, the comparison table keeps its three columns with smaller text, the buy box stacks under the product photograph panel, and the sticky mini buy box stays pinned bottom-right without covering the "ADD TO CART" button. No exact breakpoint values were recorded; choose breakpoints that achieve those layouts, and keep every reveal, rotation, and loop timing identical across widths. The cursor parallax simply never fires on touch screens.

## What does not exist

- No cookie or consent banner, age gate, or privacy prompt of any kind.
- No email-capture pop-up, discount overlay, or marketing modal; the only signup is the inert "JOIN THE PACK" block.
- No working cart, cart drawer, checkout, account area, or search; "ADD TO CART" and "Cart (0)" never change anything.
- No working email signup, validation, or success message.
- No nav link destinations; "SHOP", "WHY EMBER", "ABOUT", "REVIEWS", and "SHOP ALL" are inert.
- No ingredient descriptions, and the "+" buttons open nothing.
- No paw animation; the comparison table paw is still.
- No timeline animation, progress fill, or day-by-day scrubbing.
- No review links, review submission, or star-rating breakdown; the rating line is text only.
- No product descriptions beyond the one line on each product card, and no second product page for the other two products.
- No video, audio, sound toggle, or autoplay media.
- No real photography, logo files, or icon fonts; every image is a labelled placeholder box.
- No footer link columns, address, phone number, or contact details beyond the `.example` placeholder in the signup input.
- No colours beyond the seven measured hex values, black, white, pale grey, and colours described in words.

## Build

Build one self-contained page with two views switched by plain scripting and no page reload: the homepage view and the product view. "SHOP EMBER" and the "Ember Sunrise Chews" card open the product view; the wordmark returns home; switching scrolls to the top and plays no transition. Keep the announcement bar rotating on its 4,000 ms cycle in both views, and the marquee looping seamlessly with duplicated content. Implement scroll reveals with an intersection observer: elements start slightly lowered and transparent only when scripting is active, reveal once over 1,000 ms with cubic-bezier(0.33, 1, 0.68, 1) and their recorded delays, and end fully visible; with scripting disabled everything is simply visible. The value cards zoom over 1,600 ms with their staggered delays. Cursor parallax moves the cut-out tiles a few pixels at most, smoothed by the 50 ms linear transition, and is disabled for touch and for reduced-motion preferences; under reduced motion the marquee and announcement rotation also hold still on their first state. Placeholder photograph boxes are flat fills in the measured peach, tan described in words, or dark brown, each with a centred caption naming the photograph it stands for. All buttons and links that are inert should still be real, focusable controls with visible focus states; they simply do nothing when activated. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the seven hex values as the only hex in the stylesheet.

## Verify

- The announcement bar cycles all three messages, crossfading every 4,000 ms with the 400 ms fade and 400 ms incoming delay, in both views.
- The orange navigation bar shows the wordmark, five links, and "Cart (0)"; link underlines sweep in and out over 400 ms; the links go nowhere and the wordmark returns home from the product view.
- The hero shows the tan placeholder panel, the huge white "E", "Brighter Every Morning", the subheading, the paragraph, and "SHOP EMBER", which opens the product view.
- The marquee strip scrolls "EMBER" seamlessly forever, one loop in 39,720 ms on desktop and 11,840 ms on a phone width, after a 500 ms delay, with no visible seam or pause.
- The introduction, "How Ember works for your dog" with its three zooming cards and closing line, "Meet the line" with the "New!" tag and three prices, the twelve-ingredient grid with inert "+" buttons that blacken on hover, the static 28-day timeline, the eight review cards staggering in with delays from 100 ms to 1,000 ms, the comparison table with a still paw, "JOIN THE PACK" with its inert signup, and the small footer all appear in that order.
- Scroll reveals run once over 1,000 ms with the recorded easing; value cards zoom over 1,600 ms with 200–500 ms delays; cut-out tiles drift after the cursor with 50 ms smoothing and stay still on touch.
- The product view shows the dark brown photograph panel, the full buy box with rating "4.9" and "84", "$119.00", both purchase rows including "Subscribe & Save 15% $101.15", the shipping and guarantee notes, quantity control, and inert "ADD TO CART"; below it the three benefit cards, ten ingredient rows, four open questions, the footer, and the sticky mini buy box pinned bottom-right.
- At 390 by 844 the menu toggle opens and closes the link panel over 400 ms, grids stack as described, and all timings match desktop except the shorter marquee loop.
- No banner, pop-up, cart drawer, checkout, working signup, ingredient description, paw motion, timeline animation, real media, or extra colour appears anywhere, and the only hex values in the build are the seven measured ones.
