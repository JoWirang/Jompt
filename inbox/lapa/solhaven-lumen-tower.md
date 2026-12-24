---
title: Solhaven Lumen Tower — Nature, Brought Indoors
sourceUrl: https://ayocin.com/
siteType: E-commerce
author: tole
tags: product landing, wellness tech, scroll storytelling, warm minimal, single product
---

# Solhaven Lumen Tower — Nature, Brought Indoors

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-product, scroll-driven marketing homepage for a fictional premium
wellness device. The page sells one sculptural floor-standing tower that
combines full-spectrum daylight, red-light therapy, mood lighting, and HEPA
air purification in a single object that looks more like furniture than
appliance. Everything below is a complete specification: build exactly this
page, with the fictional brand, copy, prices, and placeholder media described
here. Do not invent extra pages, a cart, accounts, or a checkout flow beyond
the order panel described in the specification.

## Goal

Recreate the feeling of a slow, editorial, chapter-by-chapter product story:
a warm cream-and-bronze palette, oversized quiet typography, full-viewport
chapters that reveal as the visitor scrolls, and one repeated call to action
that opens an order panel. The visitor should understand, in order, why
indoor life separates people from nature, what the tower does about it
(clean air, daylight, red light), how the companion app personalises it,
which of three finishes to choose, and how to order. Motion is restrained
and buttery: fades and gentle transforms on a shared easing curve, a few
slow ambient loops, and scroll-linked reveals. Nothing bounces, nothing
flashes, nothing begs.

## Rules

- Fictional content only. Brand "Solhaven", product "Lumen Tower", finishes,
  prices, statistics, and all copy are invented for this build. Do not use
  any real company, product, person, or place names.
- Media are labelled placeholder boxes only: a warm-toned rectangle with a
  centred caption such as "[Placeholder: tower in a sunlit living room]".
  No external images, no stock URLs, no embedded video.
- Links and email addresses use the `.example` suffix only, for example
  `hello@solhaven.example`. Never use a real domain for a fictional link.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or exit
  modal of any kind. The only overlay is the order panel described below,
  opened deliberately by the visitor.
- One homepage only. Navigation items scroll to chapters on the same page;
  they do not route to other pages.
- Respect `prefers-reduced-motion`: disable ambient loops and scroll-linked
  transforms, keep content fully visible without animation.
- All interactive elements are real buttons or links, keyboard reachable,
  with visible focus states. The order panel traps focus while open and
  closes with Escape.
- Do not add analytics, trackers, or third-party scripts.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven colours, plus black/white sparingly
for text contrast where noted):

- Warm bronze — `#b09575` — primary accent: rules, numerals, active states,
  small labels, the order button's resting underline.
- Pale cream — `#fcf6ec` — main page background for light chapters.
- Deep taupe-brown — `#635641` — secondary text and muted labels on cream.
- Near-black warm brown — `#2e2521` — primary text on cream; background of
  the dark chapters (with cream text on top).
- Sand — `#d1c2ae` — hairlines, card borders, placeholder box fill tint.
- Soft parchment — `#f4e8d7` — alternate light-chapter background and card
  fill, one step deeper than the main cream.
- Dark umber — `#43311c` — footer background tint and deepest accent for
  large display words on light chapters.

The overall temperature is warm and sunlit: cream fields, bronze details,
brown-black type. Dark chapters invert to the near-black brown with cream
type and bronze accents. There is no blue, no pure grey, and no saturated
colour anywhere; even the "red light" chapter stays within warm ambers and
browns described in words rather than extra hex values.

Typography character (describe, do not name proprietary faces):

- Display and body: a humanist geometric sans with soft terminals, generous
  x-height, and calm, even stroke weight. Headlines are large, tight-tracked,
  sentence case, and set with short line lengths so each chapter headline
  reads like a statement on a gallery wall.
- Labels and numerals: a mono-spaced grotesque used sparingly for chapter
  numbers ("01", "02"), dimension callouts, FAQ indices, and tiny uppercase
  eyebrow labels with wide letter-spacing.
- Scale: hero product word at roughly 18–22vw on desktop; chapter headlines
  clamp between 2.5rem and 5.5rem; body copy 1rem–1.125rem with 1.6 line
  height; eyebrow labels 0.75rem uppercase. Body copy columns stay narrow
  (max about 34rem) even on wide screens — whitespace does the work.

Layout rhythm: a centred container with wide side margins on desktop,
full-viewport-height chapters, hairline rules separating sub-blocks, and
alternating cream / parchment / dark-brown chapter backgrounds. Corners are
nearly square; cards use a very small radius. Shadows are absent or extremely
soft — separation comes from background steps and hairlines, not elevation.

## §2 Header and hero

Fixed header, transparent over the hero, gaining a cream background and a
hairline bottom border after the visitor scrolls past the first chapter.
Left: wordmark "SOLHAVEN" in spaced capitals. Centre-left navigation:
"Features" with a small dropdown listing "Air purification", "Full-spectrum
lighting", and "Red-light therapy", plus "Company" and "Help centre" as
plain items; each item smooth-scrolls to its chapter. Right: a pill-shaped
"Order now" button with a right-arrow glyph. On mobile the navigation
collapses behind a square menu button at the top right; the order button
moves into the opened menu.

Hero chapter, full viewport height, cream background. A short eyebrow line
reads "Improving your health and well-being" beside a small "© 2026" mono
label. Three feature words stack as quiet text links: "Air purification",
"Full-spectrum lighting", "Red-light therapy". The product name "LUMEN
TOWER" is set enormous across the lower half of the viewport, partially
overlapping a tall placeholder box captioned "[Placeholder: sculptural
light-and-air tower, three-quarter view]". Beneath, one sentence: "Bringing
natural light and fresh air inside your home." A "Scroll down" indicator
sits at the bottom edge: small mono text whose letters cycle upward in a
clipped loop (see Motion Table). A soft warm gradient washes the bottom of
the hero into the next chapter. The hero content fades and rises in on load
in a short stagger: eyebrow, feature words, product name, sentence.

## §3 The problem — three statements

A dark chapter (near-black brown background, cream type) presenting three
large statements in sequence as the visitor scrolls, each replacing or
joining the previous with a fade-and-rise reveal:

1. "Nature is part of who we are, providing the essentials for our health."
2. "However, we are becoming more isolated from nature than ever before."
3. "We spend 90% of our time indoors, away from nature."

Each statement pairs with one short supporting paragraph in muted sand text
and a small bronze chapter numeral in mono type. A wide placeholder box
captioned "[Placeholder: person silhouetted against a bright window]"
anchors the chapter. The chapter closes with the turn: "With the Lumen
Tower, you bring the benefits of nature inside your home — creating a
healthier indoor space for you and your loved ones to live in." An "Order
now" button with arrow follows.

## §4 Four functions

Cream chapter. A two-by-two grid (one column on mobile) of function cards,
each with a small line icon drawn in bronze strokes, a heading, and two
sentences:

- "Mood lighting" — "Dimmable lighting that adjusts to your personal
  preference, from candlelight to daylight, whatever fits your mood."
- "Natural daylight" — "Resembles natural daylight, helping you align your
  biological clock to feel better and more energetic."
- "Red-light therapy" — "Benefit from red-light therapy in the comfort of
  your home, supporting skin health and a steadier mood."
- "Air purification" — "Continuously removing airborne particles, allergens,
  and pollutants to create a cleaner, healthier atmosphere."

Cards sit on the parchment fill with sand hairline borders. On hover, a card
lifts by a few pixels and its border deepens to bronze; the icon's strokes
draw in. A large placeholder box captioned "[Placeholder: tower glowing at
dusk beside a reading chair]" spans the chapter width below the grid, with
the caption "Health station" repeated as a quiet marquee-like label at its
edge. Cards reveal in a stagger on scroll into view.

## §5 Air purification chapter

Parchment chapter headed "Air purification" with the line "Always breathe
clean air". Body copy explains the multi-stage filtration, including a HEPA
stage, removing 99.9% of airborne pollutants, with powerful yet quiet
operation that distributes clean air through the room whether the home is
large or small. A row of four benefit ticks: "Reduces allergy symptoms",
"Removes viruses and bacteria", "Removes harmful chemicals", "Improves
sleep". A text link "Read more about health benefits" with an animated
underline.

Below, a "Smart air cleaning" sub-block with three rows, each a mono label,
a heading, and one sentence: "Smart sensors — optimal performance with
automatic room calibration"; "Activity recognition — knows when it needs to
clean, saving energy"; "Lower maintenance — exact filter replacement
monitoring". A decorative SVG diagram of concentric half-circles and a
rotating inner square animates slowly beside the rows (ambient loops in the
Motion Table), captioned "[Placeholder: airflow diagram]". The chapter ends
with the oversized two-line statement "Extremely / Quiet" and another
"Order now" button.

## §6 Daylight and red-light chapters

Daylight chapter, cream background, eyebrow "Get the sun inside". Headline:
"Natural daylight technology that resembles the spectrum of sunlight."
Copy notes that most people spend 90% of their time indoors — by age
eighty, some seventy-two years inside — and that missing sunlight affects
energy and sleep; the tower brings the benefits of sunlight home. A "Learn
more" link. Then a benefits list headed "The most important health
benefits. There is more:" with four items — mood and well-being
enhancement, sleep improvement, stress relief, increased productivity —
followed by two feature rows: "Safe for you and your family" (daylight
without UVA/UVB) and "Follows the natural sun cycle" (mimicking the sun to
support the body's rhythm), each with its own "Learn more" link and a
placeholder box.

Red-light chapter, dark background with a warm amber glow described in
words (no extra hex). Headline "Healing powers of red light", subline
"Enjoy your wellness moment from the comfort of your own home." Copy
describes red-light therapy as a safe wellness treatment using specific
wavelengths to support cellular recovery, skin quality, and circulation. A
"Health benefits" list: skin improvements, decreased inflammation, reduced
hair loss, improved mood. A placeholder box captioned "[Placeholder: person
relaxing in warm red glow]" fills one side; the glow behind it pulses very
slowly. "Read more about health benefits" link closes the chapter.

## §7 Design, app, editions, and order panel

Design chapter: headline "Designed by Solhaven" with copy about the
sculptural silhouette and elegant materials echoing art pieces rather than
high-tech products — "Designed to brighten, cleanse, and restore balance."
An interactive-feeling placeholder panel invites "Hold and move — change the
light": dragging horizontally across the panel shifts its warm gradient
from candlelight amber to daylight cream, with the caption updating. This
is a local visual effect only; nothing is saved or sent.

App chapter, parchment background, headline "Personalised atmosphere".
Three feature rows: "Never miss your wellness moment" (schedule therapies,
receive reminders), "Monitor your air quality in real time" (track indoor
air and watch purification work), and "Set the perfect mood" (save favourite
lighting moods per time of day). A fourth block, "Sync with personal health
devices", shows two small cards labelled "Synchronisation — syncs with your
sleep cycle" and "Suggestion — suggests light therapy based on your
personal needs", each tagged "personalised" in mono type. Placeholder boxes
stand in for phone screens: "[Placeholder: companion app, schedule screen]"
and "[Placeholder: companion app, air-quality screen]".

Editions chapter, cream background, headline "Wonderful combinations",
subline "Choose from our three carefully crafted editions, each thoughtfully
designed to complement various interiors." Three edition cards with
placeholder boxes and finish names: "Walnut / Copper", "Ash / Nickel", and
"Ebony / Bronze". Selecting a card marks it with a bronze border and updates
the order panel's finish. Dimension callouts in mono type sit beside a tall
placeholder silhouette: "168 cm" height, "34 cm" width, "22 cm" depth. Copy
notes premium materials: high-quality sustainable wood, tempered satin
glass, mesh and brushed-metal finish. "Order now" button follows.

Order panel (the only overlay): opened by any "Order now" button. A centred
panel on a dimmed backdrop, cream fill, heading "Order your Lumen Tower",
line "Be among the first to invite the Lumen Tower into your home", price
line "Lumen Tower price: €2,450", finish selector repeating the three
editions as radio options, an "Order now" confirm button, and small print:
"By clicking Order now you agree to the terms and privacy policy", with
"terms" and "privacy policy" as `.example` links. Confirming swaps the panel
content to "Redirecting to checkout — you are automatically being redirected
to finalise your purchase. If you are not redirected, click here." No real
navigation or payment occurs. A close icon sits top-right; Escape and
backdrop click also close.

## §8 FAQ, mission, and footer

FAQ chapter, cream background, heading "FAQ". Four numbered accordion items
in mono indices 5.1–5.4: "What are the benefits of the Lumen Tower?",
"How does the Lumen Tower work?", "Where can I buy the Lumen Tower?", and
"Can I cancel my order?" Each expands with a short paragraph: combined
light therapy and purification benefits; multi-layer HEPA filtration plus
precise-wavelength LEDs; available on this site with shipping in order
sequence; modify or cancel any time before final payment with a full deposit
refund. Only one item open at a time; the plus icon rotates to a cross.
Prev/next arrow buttons beside a "Help centre" label scroll the FAQ list on
narrow screens.

Mission chapter, dark background, eyebrow "Our mission", headline
"Re-connect with nature". Copy: our connection to nature is vital, yet
modern indoor life disconnects us, leading to imbalance; Solhaven harnesses
technology and nature-infused design to bring back nature's healing powers.
Below, an "Insider circle" signup block: "Sign up and receive the latest
news and offers", an email field, and a "Become a member" button with
arrow. Submitting a valid-looking address swaps the block to "You are in!
Check your email." Nothing is transmitted.

Footer, dark umber background, cream type. Columns: "Contact" with
`hello@solhaven.example`; "Information" listing Features, Air purification,
Full-spectrum lighting, Red-light therapy; "Company" with Help centre;
"Social media" listing Instagram, LinkedIn, and Pinterest as `.example`
links. Bottom row: "© 2026 Solhaven. All rights reserved", links "Terms",
"Privacy policy", "Cookies policy" (all `.example`, inert), and a quiet
credit line "Website by Studio Fern". The footer wordmark is set large in
outlined cream type.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Durations below are measured; anything not observed
is marked "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero eyebrow, feature words, product name, sentence | Fade in with slight rise, staggered | 600 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Page load / ambient | "Scroll down" indicator text | Letters cycle upward through a clipped mask, looping | 3000 ms, infinite | linear |
| Ambient | Airflow diagram connecting path | Dash offset travels along the path, looping | 10000 ms, infinite | linear |
| Ambient | Airflow diagram half-circles (left and right) | Stroke dash offset rotates through the arc, looping | 4000 ms, infinite | linear |
| Ambient | Airflow diagram inner square | Full rotation, looping | 4000 ms, infinite | linear |
| Ambient | Gradient headline sheen | Background position sweeps across clipped text, looping | 10000 ms, infinite | linear |
| Scroll into view | Chapter headlines and statement lines | Fade in with rise | 600 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Scroll into view | Function cards, benefit rows, edition cards | Fade in with rise, staggered per item | 350 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Scroll (continuous) | Chapter background washes and large placeholder boxes | Gentle parallax drift tied to scroll position | not recorded | not recorded |
| Hover | Navigation and text links | Underline sweeps out and back in (scaleX keyframe) | 750 ms | not recorded |
| Hover | Function and edition cards | Lift a few pixels, border deepens to bronze | 350 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Hover | Order button | Arrow nudges right, background deepens | 350 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Click | "Order now" buttons | Order panel fades and scales in over dimmed backdrop | 500 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Click | Order panel close / Escape / backdrop | Panel fades out | 350 ms | cubic-bezier(0.77, 0, 0.18, 1) |
| Click | FAQ accordion item | Answer expands, plus icon rotates to cross | 500 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Drag | "Hold and move" light panel | Gradient shifts candlelight to daylight following pointer | not recorded | not recorded |
| Click | Mobile menu button | Menu panel fades/slides in | 300 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Submit | Insider-circle signup | Form block cross-fades to confirmation message | 350 ms | cubic-bezier(0.77, 0, 0.18, 1) |

General motion character: one dominant easing curve,
cubic-bezier(0.77, 0, 0.18, 1), governs nearly every interface transition —
350 ms for small state changes, 600 ms for chapter reveals, up to 700–900 ms
for large clip and transform moves. A softer ease-out curve,
cubic-bezier(0.215, 0.61, 0.355, 1), appears on panel and accordion
transforms around 500 ms. Ambient loops are slow (3–10 s) and linear.
Scroll-linked reveals are driven by a scroll-trigger library with smooth
scrolling; per-element scrub timings were not individually recorded and are
marked accordingly rather than guessed.

## Responsive

Breakpoints measured in the stylesheet: small phones from 420 px, tablets
from 768 px, laptops from 1024 px, wide screens from 1280 px and 1440 px,
plus a landscape rule below 1024 px. Behaviour:

- Desktop (1024 px and up): full navigation in the header, two-column
  chapter layouts, two-by-two function grid, three edition cards in a row,
  hero product word spanning the viewport width.
- Tablet (768–1023 px): navigation collapses to the menu button, grids drop
  to two columns where they fit, chapter padding tightens, display type
  scales down via clamp.
- Mobile (below 768 px, verified at 390×844): single column throughout,
  function and edition cards stack, the hero stacks eyebrow, feature words,
  product name, and sentence vertically, dimension callouts move below the
  silhouette, FAQ arrows become the primary way to move through questions,
  and the order panel becomes a near-full-screen sheet.
- The page is a single scrolling column of full-height chapters at every
  size; there is no horizontal scrolling. Exact intermediate layouts between
  the named breakpoints were not separately verified — interpolate sensibly
  using the grid and clamp rules above rather than adding new breakpoints.

## What does not exist

- No other pages: no separate shop, product detail, about, blog, or support
  pages. Every navigation item scrolls within this homepage.
- No working checkout, payment, cart, account, login, or order tracking.
  The order panel's confirmation state is a visual end point only.
- No real photography, video, 3D model, or augmented-reality view — labelled
  placeholder boxes only.
- No cookie or consent banner, no marketing pop-up, no chat widget, no
  countdown timer, no discount code field, no stock counter.
- No search, no language switcher, no currency switcher, no dark-mode
  toggle (dark chapters are part of the design, not a theme).
- No testimonials carousel, press logos, awards row, or star ratings.
- No map, store locator, or showroom booking.
- The signup form, finish selector, and light-drag panel store and transmit
  nothing.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) or
the equivalent single component tree in a framework of your choice. Use CSS
custom properties for the seven palette colours. Implement scroll reveals
with an intersection observer adding a visible class; transitions use the
durations and easings in the Motion Table. Ambient loops are pure CSS
keyframes (scroll indicator, diagram arcs, rotating square, headline sheen).
The order panel, FAQ accordion, mobile menu, finish selector, signup swap,
and light-drag gradient are small vanilla interactions with the focus and
Escape behaviour described. Placeholder boxes are divs with the sand tint,
a hairline bronze border, and a centred mono caption. Smooth scrolling for
anchor navigation uses native behaviour with a reduced-motion guard. No
external assets, fonts, or scripts are loaded; use system font stacks
matching the character described in §1.

## Verify

- Header, hero, problem, functions, air, daylight, red-light, design, app,
  editions, FAQ, mission, and footer chapters all present in order, each
  full-height or clearly separated, alternating cream, parchment, and dark
  backgrounds.
- Only the seven specified hex colours appear in the stylesheet; no other
  hex values, no named proprietary fonts.
- Every media area is a labelled placeholder box; no external image or
  video URLs anywhere.
- All links and the contact email end in `.example`; no real domains, no
  real brand or product names anywhere in the build.
- "Order now" opens the panel with the €2,450 price and three finishes;
  confirming shows the redirecting state; Escape, backdrop, and close icon
  all dismiss it; focus is trapped while open.
- FAQ accordion opens one item at a time with rotating icon; signup swaps
  to its confirmation; finish selection is visibly marked; the light panel
  gradient follows dragging.
- Motion matches the table: 350 ms small transitions and 600 ms reveals on
  cubic-bezier(0.77, 0, 0.18, 1), 500 ms panel/accordion transforms on
  cubic-bezier(0.215, 0.61, 0.355, 1), ambient loops at 3000/4000/10000 ms
  linear; reduced-motion disables loops and reveals.
- At 390×844 the layout is a single column with menu button and stacked
  cards; at 1440×900 the full navigation, grids, and oversized hero word
  render as specified; no horizontal scrollbar at either size.
- No cookie banner, pop-up, or tracker appears at any point.
