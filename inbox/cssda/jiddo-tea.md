---
title: Amber Samovar
sourceUrl: https://www.jiddo.ca/
siteType: Food & Drink
author: agot
tags: tea shop, e-commerce, editorial, flavour carousel, warm minimal
---

# Amber Samovar

## Role

You are a senior front-end engineer and motion designer building a
single-page marketing and shop site for a fictional premium spiced-tea
brand. You work from this specification alone: every colour, size,
duration, delay, and easing below is a measured value to reproduce, not a
suggestion to approximate. Where this document says a behaviour was not
observed, implement the stated fallback and do not invent extra motion.

## Goal

Build one long, warm, editorial page that sells seven flavoured tea
blends. The page opens with a full-viewport flavour carousel whose
background colour, headline stack, and product tin crossfade together;
continues through a seasonal gift band with falling snowflake dots,
swinging ornaments, and bobbing tins; then a heritage statement, a
seven-card collection grid with add-to-bag actions, a hospitality pitch
for cafes and hotels, a founders gift box feature, a row of short
portrait videos, a brand-meaning story block, and a footer with a
newsletter form. Every section reveals on scroll with the same slow
rise-and-fade language, so the whole page feels like one calm pour.

## Rules

- Fictional content only. The brand is Amber Samovar. Blend names,
  prices, people, and places in this document are invented; use them as
  written and add no real-world brand, person, or place names.
- Prices are written in words everywhere, for example "twelve dollars".
  Never render a currency symbol or a currency code.
- Contact details use a reserved example domain mid-sentence, for
  example write to hello@ambersamovar.example for wholesale enquiries,
  and never end a sentence directly after that address.
- No photographs of identifiable people. Every image slot is a labelled
  placeholder panel describing the intended shot, except product tins,
  which are simple drawn shapes with a label band.
- Motion values are exact. Do not round durations, do not substitute a
  generic ease for a named cubic-bezier, and keep delays as specified.
- Respect prefers-reduced-motion: reduce by collapsing every transition
  and animation to effectively instant and stopping all loops, as
  detailed in the motion section.
- The page must work with JavaScript disabled as a readable stacked
  document; JavaScript only adds the carousel, reveals, and bag count.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and used
consistently across sections:

- Ink, near-black warm brown: #221701. Primary text, dark pills, footer
  background accents.
- Secondary brown: #3e3220. Sub-headings and card titles on light ground.
- Muted taupe: #5e5444. Body copy, captions, secondary labels.
- Faint taupe: #9c8f78. Eyebrow labels, counters, disabled states.
- Cream: #f4eee4. Main page background and the hero resting ground.
- Paper: #fbf8f3. Card surfaces and raised panels on cream.
- Sand: #ede5d7. Alternate section background.
- Deep sand: #e3d9c8. Borders on sand, skeleton fills.
- Hairline: #ddd3c3. One-pixel dividers and card outlines on cream.
- Strong hairline: #cfc3b0. Outlines on sand sections.
- Signal orange: #f75000. Used sparingly: the active flavour dot, the
  sale tag, and focus rings. Never use it as a background wash.
- White: #ffffff. Text on ink and on saturated flavour grounds.

Each of the seven blends owns a saturated ground colour used only inside
the hero carousel and its card header band: lemon #f2c230, peach
#f08a4b, mint #7fb069, tangerine #ef6f2e, cinnamon #a44a24, ginger and
saffron #d9a441, jasmine #8e7cc3. Text on those grounds is ink #221701
for the pale four and white #ffffff for cinnamon and jasmine.

Type system, three families:

- Display: a high-contrast serif with soft bracketed serifs, used for
  the wordmark, the hero headline, and every section heading. Fallback
  stack: Georgia, "Times New Roman", serif. Headings are sentence case,
  letter-spacing -0.01em, line-height 1.02 to 1.08.
- Text: a neutral grotesque sans for body copy, navigation, buttons, and
  prices. Fallback stack: -apple-system, "Segoe UI", Roboto, sans-serif.
  Body size 15px to 16px, line-height 1.55, colour muted #5e5444 on
  cream and ink #221701 for emphasis.
- Accent script: a calligraphic display face used only for one short
  greeting word beside the heritage heading and in the footer, set at
  28px to 40px, never for body copy.

Type scale: hero headline clamp(34px, 6.2vw, 88px); section headings
clamp(30px, 4.4vw, 58px); card titles 20px; lede paragraphs 18px to
20px; eyebrow labels 12px to 13px uppercase with 0.14em letter-spacing;
captions and counters 13px; pill buttons 16px; chips 15px.

Spacing rhythm: sections pad 96px top and bottom on desktop, 56px on
mobile. Content column max-width 1280px with 24px gutters on mobile and
48px on desktop. Cards use 20px radius; pills and chips are fully round
at 999px radius; image panels use 24px radius.

## §2 Header and navigation

A fixed header, 72px tall on desktop and 60px on mobile, transparent
over the hero and gaining a cream #f4eee4 background with a hairline
#ddd3c3 bottom border once the page scrolls past 24px. Left: the
wordmark AMBER SAMOVAR in the display serif at 20px, letterspaced
0.08em. Centre on desktop: five text links, Shop, Gift ideas, Our story,
Cafes and hotels, FAQ, each 15px ink with a 1px underline that grows
from 0 to full width on hover. Right: a Menu text button, a Contact text
link, and a Bag pill showing the live count, initially "Bag 0", as a
52px tall outlined pill with 26px horizontal padding. On mobile the
centre links hide behind the Menu button, which opens a full-screen
cream overlay listing the same five links at 34px display size plus
Contact and the bag count; the overlay fades and rises as one block.
The bag count increments with a short scale pulse each time any Add or
Add to bag button is pressed, and the button label briefly swaps to
"Added" before reverting.

## §3 Hero flavour carousel

The hero fills the first viewport, minimum height 100svh, on a saturated
flavour ground that crossfades between the seven blend colours. Layout:
a centred column with the headline "Where generations meet in a cup of
warmth." in display serif, two call-to-action pills beneath it, "Shop
the Collection" as a filled ink pill and "For Cafes and Hotels" as an
outlined pill, and a large drawn tea tin standing below the pills,
roughly 300px tall on desktop. A vertical flavour rail sits on the left
edge on desktop listing Lemon, Peach, Mint, Tangerine, Cinnamon, Ginger
and Saffron, Jasmine as small text buttons; the active flavour is ink
and semibold, the rest muted. Top right of the hero shows a counter in
the form "02 / 07" with a thin progress track under it whose fill width
animates to the matching seventh. Beneath the tin, a caption block
shows the active blend family, for example "Black tea", a one-line
promise such as "Your afternoon reset.", a two-line tasting note, the
price in words, and Discover and Add to bag text actions.

The carousel auto-advances every five seconds and pauses on hover, on
focus within, and while the tab is hidden. Selecting a flavour from the
rail, swiping, or using the left and right arrow keys jumps directly.
On every change, four layers move together: the ground colour
crossfades, the outgoing headline stack and tin fade and drift up while
the incoming stack rises from 40px below, the caption swaps, and the
progress fill re-widths. The exact timings are in the motion table;
the ground and caption use a slower nine-hundred-millisecond colour and
opacity change so the saturated field feels like it is being poured
rather than switched. On mobile the rail becomes a horizontal scroll
row of flavour chips under the pills, the tin shrinks to about 200px,
and the headline is 34px.

## §4 Marquee strip

Directly under the hero, a cream strip with hairline top and bottom
borders carries a single line of repeating phrases separated by a small
diamond glyph: the headline sentence, the calligraphic greeting word,
"Seven blends, one family recipe", "Shipped from our northern studio",
and "Free shipping on orders over fifty dollars". The line scrolls
continuously to the left and loops seamlessly by duplicating the phrase
set; it pauses under prefers-reduced-motion and on hover. Text is 14px
uppercase letterspaced ink at seventy percent opacity. The exact loop
duration was not captured as a rendered event, so implement a steady
forty-second linear loop and label it as an implementation choice in a
code comment, not as a measured value.

## §5 Seasonal gift band

A sand #ede5d7 section headed "Merry Christmas." in display serif, with
copy explaining that gifts run from twelve dollars for a single tin to
the full founders box, plus an eighteen-dollar stocking bundle holding
every blend, and a "See gift ideas" pill. The band is decorated with
eighteen small round snowflake dots scattered across its top area, each
falling the full height of the band on a linear infinite loop with its
own duration between seven and thirteen seconds and a negative delay so
the field is already populated on load; each flake drifts sideways by a
per-flake offset as it falls. Three ornament baubles hang from the top
edge on thin strings and swing from minus four degrees to plus four
degrees around their top pivot, ease-in-out, infinite alternate, three
to three-point-seven seconds per swing with staggered negative delays.
Four product tins stand along the bottom and bob ten pixels up and back
on a three-point-six-second ease-in-out infinite loop, phase-shifted by
negative delays of four hundred fifty, nine hundred, one thousand three
hundred fifty, and one thousand eight hundred milliseconds. On small
screens the baubles hide and the flake count visually thins because the
band is shorter; the tins wrap to two per row.

## §6 Heritage statement

A cream section with a two-column layout: left, an eyebrow "Our story",
the heading "Reimagined. Tradition." split across two lines, a lede
paragraph explaining that four generations of tea wisdom were given a
modern remix, that every blend starts from a high-grown black or green
leaf, and that the family spice recipe is what makes it theirs, passed
from the grandfather's kettle to the current one; a "Meet the family"
underlined link follows. Right, a tall image placeholder panel labelled
"Placeholder: seven tins arranged around a vintage radio", with a
clip-path reveal on scroll. A second smaller placeholder labelled
"Placeholder: tins on a picnic blanket" overlaps its lower-left corner
by 48px. The calligraphic greeting word sits above the heading at 32px
in signal orange #f75000.

## §7 Collection grid

A paper #fbf8f3 section headed "Seven blends. One table." with a "Shop
by size" link at the right of the heading row. Below, filter chips in a
row: All blends, Loose leaf, Single serve, Founders Collection; chips
are 44px tall outlined pills at 15px, the active chip filled ink with
cream text. The grid holds seven blend cards plus one wide gift card.
Each blend card shows a flavour-coloured header band with a drawn tin, a
family label such as "Black tea" or "Green tea", the flavour name at
20px, a two-word tasting note such as "Zesty, citrus" or "Sweet,
balanced", the price in words, and an Add pill. Cards lift on hover:
the tin image scales slightly and the card shadow deepens, both on the
three-hundred-millisecond ease described in the motion table. The wide
gift card spans two columns, is filled ink, and reads "All seven, boxed
together." with a "Shop the gift box" pill. Filtering animates cards
out with opacity and a small rise, then the survivors settle; keep the
filter purely visual with no page reload. On mobile the grid is one
column and the gift card stacks last.

## §8 Hospitality and founders feature

Two stacked features. First, a split section headed "A glass for whoever
comes to the door." pitching the blends to cafes and hotels: left copy
with three short benefit rows, each with a small numbered eyebrow, and a
"For Cafes and Hotels" pill; right, two overlapping placeholder panels
labelled "Placeholder: two sachets held in a hotel robe" and
"Placeholder: a guest enjoying tea at a cafe table". Second, an ink
#221701 section headed "The Founders Collection" with cream text: a
large centred placeholder labelled "Placeholder: the full founders box,
open", a paragraph describing the complete set, the price in words as
eighty dollars, an "Add to bag" pill in cream, and a row of five small
text links, one per hero flavour, each reading in the pattern "Peach
black tea, twelve dollars, Shop" with an arrow. A "Follow" link and a
"Read our story" link close the section.

## §9 Portrait video row and story block

A section headed "However you pour it." holding four portrait video
cards in a row, each a nine-by-sixteen panel with rounded 24px corners,
a muted looping clip, and a caption naming the flavour being poured:
peach, cinnamon, lemon, and ginger and saffron. The clips autoplay
muted and loop when in view, pause when scrolled away, and show a
labelled poster placeholder with a play glyph when motion is reduced or
data saving is on. Under the row, a centred story block headed with the
brand-meaning line "Our name is the word for grandfather." followed by
two short paragraphs about the kettle that started the recipe and the
grandchildren who now blend it, a small portrait placeholder labelled
"Placeholder: the founder carrying a tray of tea glasses", and a
"Reimagined hospitality." closing line in display serif at 40px. No real
person is depicted anywhere; placeholders carry the description only.

## §10 Footer

An ink #221701 footer with cream text. Top row: the wordmark at 28px,
the calligraphic greeting, and a newsletter block with the heading
"First pour, first to know.", an email input, and a Subscribe pill; on
submit, validate the address shape and swap the block to a thank-you
line without reloading. Middle columns: Shop links (All blends, Loose
leaf, Single serve, Founders Collection), Help links (FAQ, Privacy
policy, Terms and conditions, Returns and refunds), and contact lines
written mid-sentence, for example write to hello@ambersamovar.example
for orders and wholesale, followed by the social names Instagram,
TikTok, Facebook, and LinkedIn as text links. Bottom row: a copyright
line with the fictional brand and year, and a small "Site by Studio
Northbeam" credit. The footer repeats the headline sentence once at
display size as a sign-off above the columns.

## §8A Motion Table

Source labels: CDP rendered means the value was captured from the
running page; CSS measured means read from a stylesheet declaration;
Inline measured means read from an inline style attribute; JS literal
means a numeric literal in a script bundle; Not observed means no
measurement exists and the stated behaviour is a fallback.

| # | Trigger | Element/property | From → to | Duration/delay/stagger ms | Easing | Source label |
|---|---|---|---|---|---|
| 1 | Page load and flavour change | Hero ground background-color | previous flavour colour → next flavour colour | 900 / 0 / none | cubic-bezier(0.16, 0.84, 0.24, 1) | CDP rendered |
| 2 | Flavour change | Hero headline stack opacity and transform | opacity 0, translateY(40px) → opacity 1, translateY(0) | opacity 800, transform 1100 / 0 / none | ease for opacity, cubic-bezier(0.16, 0.84, 0.24, 1) for transform | CDP rendered |
| 3 | Flavour change | Hero caption block opacity and transform | opacity 0, translateY(24px) → opacity 1, translateY(0) | opacity 700, transform 900 / 0 / none | ease for opacity, cubic-bezier(0.16, 0.84, 0.24, 1) for transform | CDP rendered |
| 4 | Flavour change | Counter progress fill width and background-color | previous seventh → next seventh | 400 / 0 / none | ease | CDP rendered |
| 5 | Flavour change | Flavour rail and pill colour and background-color | muted → ink, transparent → filled | 900 / 0 / none | ease | CDP rendered |
| 6 | Scroll into view | Section heading, lede, and link reveal, opacity and transform | opacity 0, translateY(40px) → opacity 1, translateY(0) | opacity 1000, transform 1200 / stagger delays 0, 80, 120, 140, 160, 200, 220, 240 | cubic-bezier(0.16, 0.84, 0.24, 1) | CDP rendered |
| 7 | Scroll into view | Card column reveal, opacity and transform | opacity 0, translateY(40px) → opacity 1, translateY(0) | opacity 1000, transform 1200 / stagger 80 per column | cubic-bezier(0.16, 0.84, 0.24, 1) | CDP rendered |
| 8 | Scroll into view | Image panel clip-path reveal | inset(100% 0 0 0) → inset(0 0 0 0) | 1300 / 0, second panel 150 | cubic-bezier(0.77, 0, 0.18, 1) | CDP rendered |
| 9 | Hover | Pill button background-color, color, opacity | outlined → filled ink, ink text → cream | background-color 300, color 300, opacity 200 / 0 / none | ease | CSS measured |
| 10 | Hover | Filter chip background-color and color | transparent → ink, ink → cream | 300 / 0 / none | ease | CSS measured |
| 11 | Hover | Card tin image transform, lift variant | scale(1) → scale(1.04) translateY(-4px) | 800 / 0 / none | cubic-bezier(0.16, 0.84, 0.24, 1) | CSS measured |
| 12 | Hover | Card image transform, zoom variant | scale(1) → scale(1.08) | 1200 / 0 / none | cubic-bezier(0.16, 0.84, 0.24, 1) | CSS measured |
| 13 | Hover | Collection card box-shadow and transform | flat → raised shadow, translateY(-4px) | 300 / 0 / none | ease | Inline measured |
| 14 | Always, seasonal band | Snowflake dots transform | translate(0, 0) → translate(drift, 110vh) | 7000 to 13000 per flake / negative delays -1000 to -10000 / none, infinite | linear | CDP rendered |
| 15 | Always, seasonal band | Ornament baubles transform rotate | rotate(-4deg) → rotate(4deg), alternate | 3000 to 3700 / negative delays -800, -1600, -2400 / none, infinite | ease-in-out | CDP rendered |
| 16 | Always, seasonal band | Seasonal tins transform translateY | translateY(0) → translateY(-10px) → translateY(0) | 3600 / negative delays -450, -900, -1350, -1800 / none, infinite | ease-in-out | CDP rendered |
| 17 | Scroll into view | Generic fade block opacity | opacity 0 → opacity 1 | 600 / 0 / none | ease | Inline measured |
| 18 | Add to bag press | Bag count pill transform pulse | scale(1) → scale(1.12) → scale(1) | 300 / 0 / none | ease | Not observed, fallback |
| 19 | Menu open, mobile | Full-screen nav overlay opacity and transform | opacity 0, translateY(16px) → opacity 1, translateY(0) | 450 / 0 / none | cubic-bezier(0.16, 0.84, 0.24, 1) | Not observed, fallback |
| 20 | Always | Marquee strip transform | translateX(0) → translateX(-50%) loop | 40000 / 0 / none, infinite | linear | Not observed, fallback |
| 21 | Reduced motion | Every transition and animation | any → final state | 0.01 / 0 / none, loops stopped | linear | CSS measured |

Implementation notes for the table. Rows 6 and 7 are driven by an
IntersectionObserver with a threshold near fifteen percent; each
revealed group staggers its children by the listed delays, headings
first, then lede, then link or pill. The shared easing token is
cubic-bezier(0.16, 0.84, 0.24, 1); define it once as a custom property
and reuse it for rows 1, 2, 3, 6, 7, 11, and 12. The default utility
transition, where a component does not specify its own, is one hundred
fifty milliseconds with cubic-bezier(0.4, 0, 0.2, 1). No spring or
stagger library values were found in the script bundles; reveals are
plain CSS transitions toggled by a class, so no animation library is
required. If a library is preferred, a free alternative is the Web
Animations API with the same keyframes, or a small IntersectionObserver
helper; do not add a heavy framework for this page. The four portrait
clips are muted, looping, playsinline video elements with poster
placeholders; there is no hero background video. Under
prefers-reduced-motion: reduce, a global rule collapses transition
duration to 0.01ms and the seasonal flake, bauble, and tin animations
are set to none, the carousel stops auto-advancing, and the videos show
posters only.

## Responsive

Breakpoints measured in the stylesheet: 640px, 760px, 768px, 1024px,
1080px, 1100px, 1280px, and 1536px, with the main layout switch at
1080px and a hover-capability query guarding hover-only effects. At
390px wide the hero headline renders at 34px with no horizontal
overflow, the flavour rail becomes a horizontal chip row, the tin is
about 200px tall, and the counter stays top right. Below 1080px the
heritage and hospitality splits stack with the image panel after the
copy, the collection grid drops to two columns then one below 640px,
the video row becomes a horizontal snap-scroll strip of four cards at
seventy percent width each, and section padding drops to 56px. Pills
stay 52px tall and chips 44px at every size so touch targets never
shrink. The seasonal baubles are hidden below 640px. Footer columns
stack in the order newsletter, shop, help, contact.

## What does not exist

- No hero background video, no WebGL or canvas scene, and no parallax
  layer was measured; do not add one.
- No cart drawer, checkout, account, search, or language switcher was
  observed on the homepage; the bag is a count pill only.
- No prices with currency symbols or codes, no real email address, no
  real phone number, and no real place names appear anywhere.
- No photographs of people; every human image slot is a labelled
  placeholder panel.
- No spring physics, no scroll-jacking, and no smooth-scroll library
  behaviour was measured; native scrolling with reveal classes is the
  whole model.
- The menu overlay, bag pulse, and marquee loop timings were not
  captured as rendered events; the fallbacks in the motion table are
  implementation choices, not measurements.

## Build

Build a single self-contained page with semantic landmarks: header, nav,
main with one section per numbered block above, and footer. Use CSS
custom properties for the palette and the shared easing token. Draw
tins as inline SVG shapes with a flavour-coloured label band and the
blend name in the display serif. Implement the carousel as a small
state machine over an array of seven blend records holding name, family,
note, price in words, ground colour, and caption lines; render the rail,
counter, progress fill, caption, and tin from that state, advance on a
five-second timer that resets on any manual selection and pauses on
hover, focus, hidden tab, and reduced motion. Reveals use one
IntersectionObserver adding an in-view class; the clip-path panels and
stagger delays come from data attributes so the table values live in
one place. The seasonal band generates its eighteen flakes, three
baubles, and four bobbing tins from a small script assigning the listed
durations and negative delays, and renders nothing animated under
reduced motion. Filter chips toggle card visibility with the row 13
transition. Add buttons increment the bag count, pulse the pill, and
swap their label to Added for twelve hundred milliseconds. The
newsletter form validates on submit and swaps to a thank-you message.
Everything must degrade to a readable stacked page with scripts off.

## Verify

- Load at desktop width and confirm the hero ground crossfades over nine
  hundred milliseconds while the headline rises over eleven hundred, the
  counter reads 02 / 07 on the second blend, and the progress fill
  re-widths over four hundred milliseconds.
- Scroll the full page and confirm every section heading, lede, and link
  reveals once with the one-thousand and twelve-hundred millisecond
  pair and the listed stagger delays, and that image panels wipe open
  over thirteen hundred milliseconds.
- Hover a pill, a chip, and a collection card and confirm the three
  hundred, three hundred, and eight hundred or twelve hundred
  millisecond responses from the table.
- Watch the seasonal band for fifteen seconds: flakes fall linearly at
  varied speeds, baubles swing between minus and plus four degrees, and
  tins bob ten pixels on the three-point-six-second loop.
- Resize to 390px wide: headline 34px, no horizontal overflow, chip rail
  scrolls horizontally, baubles hidden, grid single column.
- Enable prefers-reduced-motion and confirm transitions are instant,
  loops stop, the carousel does not auto-advance, and videos show
  posters.
- Search the rendered page text for currency symbols, currency codes,
  and any real brand or place name; all searches must return nothing,
  and every price must read as words.
