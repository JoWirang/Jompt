---
title: Gummilo — Less Sugar, More Fibre, Still Candy
sourceUrl: https://www.eatbehave.com
siteType: Food & Drink
author: tole
tags: candy, e-commerce, playful, marquee, physics
---

# Gummilo — Less Sugar, More Fibre, Still Candy

## Role

You are a front-end developer rebuilding the homepage of a fictional low-sugar gummy candy brand called Gummilo. The page is loud, flat, and toy-like: a black announcement marquee and a lilac header with a centred wordmark sit fixed at the top; a full-bleed photographic hero carries one huge yellow uppercase headline and a pill call to action; a centred manifesto paragraph has small candy photographs embedded inline between the words, each one wiggling in a different cartoon way; a draggable product-card slider on pale pink sells five invented packs; a row of four nutrition numbers is separated by little gummy images; a darkened full-width editorial photograph shouts one enormous line; a bordered pink panel runs an endless flavour marquee whose gummies randomly do a "tada" while a pink oval label pops up on hover; press quotes rotate inside a yellow panel clipped to the silhouette of a gummy bear; near the bottom, dozens of bear sprites rain into a physics pit the visitor can grab and throw; and a purple rounded footer with a huge wordmark and an email capture closes the page. Everything is invented: the brand, products, flavours, prices, numbers, quotes, and outlets are placeholders, and all media are neutral placeholder assets.

## Goal

Recreate the measured composition and behaviour faithfully: the fixed announcement-plus-header stack with a hover dropdown, slide-in mobile menu, and slide-in mini-cart; hero type at the measured scale over a full-bleed image; the inline-image manifesto with its five cartoon wiggle animations; the wrap-around draggable product slider with hover thumbnails and pill arrow buttons; the nutrition stat row; the editorial slab; the 40-second flavour marquee that pauses on hover and randomly animates three gummies every two seconds; the bear-mask quote slider with cross-fading panels; the gravity pit of draggable bear sprites that only starts when scrolled into view; and the purple footer. Keep the flat pastel grounds, the saturated blue ink, the 2px borders everywhere, the 20px large radius, and the three measured easing curves. Nothing on the page uses shadows for depth; separation comes from borders, colour blocks, and scale.

## Rules

- English only, fully fictionalised naming. Do not use any real brand, product, flavour-pack, press outlet, or person names anywhere in the build; invent equivalents (for example "Gummilo", "Tangy Trio Pack", "Starlight Sours", "The Morning Post"). Example links use the `.example` domain only, e.g. `https://gummilo.example/shop`.
- Placeholder media only: generate or reference neutral placeholder artwork — bright studio-style candy photography stand-ins, flat bear and star sprites in blue, yellow, and red-orange, and abstract lifestyle images — from local generated assets or a `.example` placeholder host. Never hotlink real product shots, logos, or photography.
- No cookie banner, consent dialog, newsletter modal, chat widget, discount pop-up, or preloader percentage of any kind. The announcement marquee in §2 is part of the layout and stays; nothing overlays the page on load.
- Hex discipline: use only the seven measured hex values listed in §1, plus plain white and black expressed as keywords or opacity over those values. The bright green and red-orange accents are described in words in §1; approximate them from the palette family without adding new hex values to the build's token list.
- Motion discipline: only the transitions, keyframes, and timings in §8A. No parallax, no cursor follower, no scroll-jacking, no hover scaling beyond what is specified, and no entrance animations other than the measured page fade and the wiggle/marquee systems.
- One grotesque sans family throughout; hierarchy comes from the measured size scale and weight 500 headings, not from serifs or italics.
- Respect `prefers-reduced-motion`: the announcement and flavour marquees rest showing their first copy, wiggle animations and the random tada stop, the page fade becomes instant, and the physics pit renders its bears settled in a static pile that can still be dragged.

# Replica Specification

## §1 Palette and type

Measured palette — seven hex values, no others:

| Token | Hex | Measured use |
| --- | --- | --- |
| Electric blue | `#061FFF` | Body text and borders on light grounds, primary button ground, header ink, focus colour |
| Acid yellow | `#D3FF56` | Hero headline, accent button ground, bear-mask quote panel, slider arrow pills, free-shipping bar fill |
| Lilac | `#EFE5FF` | Page background, header and mini-cart ground |
| Candy pink | `#FDB5FE` | Flavour-marquee panel ground, oval flavour labels |
| Pale pink | `#FFE7FF` | Product-slider section ground |
| Soft purple | `#CEB3FF` | Footer ground |
| Pale green | `#FAFFED` | Mobile nutrition stat cards |

White and black are plain keywords: black grounds the announcement bar, white grounds product cards and text on dark grounds. Two further measured accents are used sparingly and described, not tokenised: a bright spring green for small badges and ticks, and a red-orange reserved for one of the three bear-sprite colours in the physics pit and tiny sale marks. Hairlines do not exist as a grey; every divider is a full 2px border in electric blue or black. There are no drop shadows in the design language.

Type is a single neo-grotesque sans (a Helvetica/Arial-class stack is the right register), antialiased, with a global letter-spacing of −0.02em. The measured scale, desktop first and small-screen in parentheses: H1 500 72px/1.2 uppercase (42px); H2 500 56px/1.2 (32px); H3 500 40px/1.2 (24px/1.4); H4 500 32px/1.1 (16px); H5 500 24px/1.3 (16px); body-large 400 22px/1.3 (16px/1.4); body 400 18px/1.5 (14px/1.4); call-to-action 400 16px/1.2 uppercase with −0.05em tracking; labels 500 at 16px, 14px, and 12px, line-height 1.1 (14px, 12px, 10px on small screens). Headings are uppercase at H1 only; section titles such as the flavour heading use sentence case at H3. Two display exceptions break the scale: the manifesto paragraph in §4 runs at 53px/80px on desktop (32px/50px small), and the editorial line in §7 is weight 700 at `min(max(80px, 6vw), 140px)` with line-height 1 (70px small). Buttons are 60px tall pills with 16px uppercase text; the accent variant is 24px weight 500 with much wider horizontal padding.

Geometry constants: content column width `calc(100vw − 2 × gutter)` capped at 1600px, gutter 2vw (4vw at or below 900px); section spacing 50px (40px small), half-section 30px (20px small); large radius 20px (15px small), small radius about 7px (about 5px small); borders 2px solid throughout; product cards, panels, the footer, and the mini-cart all use the large radius. Breakpoints that matter: 1280px (wide trims), 900px (the main tablet/mobile switch — type scale, gutters, radii, navigation, and most stacking change here), and 600px (small-phone trims). Three easing curves are measured and reused everywhere: a panel curve `cubic-bezier(0.36, 0.07, 0.19, 0.97)` for slide-ins and dropdowns, a bounce curve `cubic-bezier(0.5, -0.5, 0.5, 1.5)` for small playful overshoots, and a swift curve `cubic-bezier(0, 0.99, 0.6, 0.99)` for the quote cross-fade. Most micro-transitions are a plain 200ms.

## §2 Announcement bar, header, mobile menu, mini-cart

A fixed black announcement bar, full width, 10px vertical padding, centred white 14px label text, z-index above the header. Its message — an invented offer such as "Buy one, gift one — code GIFTY" — repeats three times in a marquee row, each copy preceded by a star glyph with 10px margins and the last copy also followed by one. The row scrolls with the shared marquee animation: translateX(0 → −100%) over 40000ms, 500ms delay, linear, infinite, duplicated content for a seamless loop. It never pauses and has no close button.

Directly beneath it, a fixed lilac header, 8px vertical padding, 18px text, with a 2px bottom border in electric blue. Left: a "Shop" item with a hover dropdown plus an "About" link, 30px gaps. Centre: the wordmark, absolutely centred, about 105×40px. Right: an account icon (41px) and a cart icon (45px wide) with the item count overlaid at its centre, nudged slightly left and down; 30px gaps. The dropdown panel appears 45px below the header row, offset −20px left, 20px padding, lilac ground, 2px border, listing five invented pack names plus "Shop all"; it fades in and becomes interactive on hover over 400ms on the panel curve, and the parent link carries 25px bottom padding so the hover bridge never breaks. Plain links use an underline sweep: a 2px blue bar under the text scales from 0 to full width over 250ms ease-out, origin flipping from right on exit to left on entry.

At or below 900px the link row hides behind a 30×30px hamburger of three 3px blue bars with 2px radius; hovering scales it to 1.1 over 200ms. Opening slides a full-height lilac menu in from the left over 400ms on the panel curve, padded below the announcement-plus-header stack, its rows full-width with 2px bottom borders and 10px vertical padding, the shop group expanding as an accordion whose arrow rotates 180° when open, and social icons in a 25px row at the bottom. The hamburger morphs to an X: the middle bar scales to 0 and fades, the outer bars rotate ±45°, all 200ms. Body scroll locks while the menu is open.

The mini-cart is a right slide-out, width 100% capped at 500px, full height, lilac, 2px left border, translated 100% off-canvas and sliding in over 600ms on the panel curve, over a black overlay at 30% opacity fading on the same timing. Its header is centred with a 2px bottom border and a 40px close button at the top right that scales to 1.1 on hover over 200ms. Empty state: a sad-face placeholder graphic gently shaking vertically on a slow 20000ms loop, one line of copy ("Oh no, your cart is feeling empty" or similar), and a full-width accent button. With items: rows split by 2px borders, each with a square 140px thumbnail cell separated by a 2px right border, title, quantity stepper, and price; a free-shipping progress track 8px tall, blue with a yellow fill whose width transitions over 200ms; and a footer with subtotal and a full-width checkout button. Escape closes the cart; opening it locks body scroll.

## §3 Hero

The hero sits below the fixed stack with a top margin equal to announcement plus header height. Its height is 80% of the viewport height on desktop and the full remaining viewport height (viewport minus announcement minus header) on small screens; overflow is clipped. A full-bleed placeholder photograph fills it edge to edge — bright, saturated candy product photography with the pack front and centre. Over it, a content layer with 50px vertical padding holds a column at most 700px wide: the H1 in acid yellow, uppercase, an invented equivalent of "Less sugar, more fibre, more candy", and below it one accent pill button, "Shop now", yellow ground with blue 24px text, inverting to blue ground with yellow text on hover over 200ms. On small screens the content column spans the width minus double gutters, text centres, and the headline and button spread to opposite ends of the full hero height. There is no sub-headline, no badge row, and no scroll indicator. The whole page, hero included, fades in on load: opacity 0 to 1 over 800ms with a 400ms delay, both fill mode; navigating away fades it out over 400ms. Photographs fade in individually over 1200ms as they finish loading.

## §4 Manifesto with inline wiggling images

A centred manifesto block, margin one-and-a-half section spacings above and just under that below, content capped at 1200px. The copy is one flowing paragraph at 53px/80px (32px/50px small), weight 500, sentence case, with key phrases underlined at the same weight. An invented equivalent runs to four short clauses: "Gummilo is the first low-sugar, clean-label candy that doesn't spike your blood sugar. We combine the magic of chefs and food science to bring you the perfect gummy." Between and inside the clauses sit three small inline placeholder photographs — a bear, a star, a pouch — displayed inline-block at 80px tall (50px small), baseline-aligned to the bottom of the text line, width automatic. Each carries a different cartoon animation class. When the block scrolls into view (40% visibility threshold), each image plays its animation once at 750ms: one rubber-bands (scaleX 1.25/0.75 squash alternating to 0.85/1.15 and settling), one shakes horizontally (±10px), one does a tada (scale 0.9 rotate −3°, then 1.1 rotate ±3°). Hovering an image loops its animation infinitely — 750ms for rubber-band and tada, 1000ms for the horizontal shake. The images are decorative; the paragraph must read perfectly with them removed, and they carry empty alt text.

## §5 Product slider

A pale-pink section, overflow hidden, headed by a centred H3 title, an invented equivalent of "Try the tangy ones!", with 20px below it. The slider is a draggable, wrap-around carousel with no page dots and pill arrow buttons: 92×50px, acid-yellow ground, 2px blue border, 25px radius, a 40px arrow glyph centred, vertically centred on the track and overlapping its edges; on hover the glyph grows from 40px to 45px background size over 200ms. On small screens the pills shrink to 61×33px with a 28px glyph (32px hover). Dragging disables pointer events on the slides until release.

Each of the five product cards is white, 2px blue border, 20px radius, centred text, overflow hidden, width one third of the track minus gaps on desktop (about 400px minimum in grid contexts) with 30px right margins, and full track width minus double gutters on small screens. The thumbnail area is a tall portrait ratio (138% padding-top, 100% small) filled with a placeholder pack shot; a second lifestyle placeholder sits over it at opacity 0 and fades in over 400ms on card hover. Below, an info block with 20px padding: the pack name at H4, a one-line flavour tagline that never wraps ("Watermelon, mango, lychee" style, invented combinations), a small "1 box = 6 pouches" label, and a full-width pill add-to-cart button whose label and price sit at opposite ends — "Add to cart" left, an invented price such as "$18 / 6 pouches" right. The button is blue with yellow text, inverting on hover over 200ms; on small screens its label cell narrows and truncates rather than wrapping. Adding to cart updates the header count and opens the mini-cart from §2 with the item inside. The five invented packs might be a tangy variety pack, tangy bears, extra-tangy skulls, sweet stars, and tangy stars — shapes and flavours are generic, names and prices invented.

## §6 Nutrition stat row

A centred strip with section-spacing margins, inset by double gutters. Four stat blocks sit in one non-wrapping row, each flexing to share the width, separated by 65px-wide placeholder gummy images (the last block has no trailing image). Each block pairs a huge number at H2 scale with an uppercase label at H4 or label size: invented equivalents of "2g sugar", "6g net carbs", "70 calories", "18g fibre". Beneath the row, a note 40px below in label type: "*or less, per pouch". On small screens the row wraps into a two-by-two grid with gutter gaps; each block becomes a pale-green card with 2px border, 20px radius, and 10px padding, the separator images disappear, and the note tightens to 20px above at the smaller label size. Numbers do not count up; they are static text.

## §7 Editorial slab

A full-bleed editorial photograph, height 80% of the viewport, overflow hidden, darkened with a brightness(0.8) filter so white text survives on it. The placeholder image is a joyful lifestyle scene — hands reaching into a bowl of gummies, invented people, no recognisable faces required. Centred over it, one enormous white line at weight 700, `min(max(80px, 6vw), 140px)`, line-height 1, sentence case: an invented equivalent of "Made for everyone". A supporting line at H1 scale, capped at 230px wide, sits with it — "Kid-friendly, grown-up approved" or similar — and a note at H3 aligns to the bottom right on desktop; on small screens the title drops to 70px and the note centres absolutely 15px from the bottom. No button, no link: the slab is a statement, not a call to action.

## §8 Flavour marquee

A centred section whose inner panel is candy pink, 2px border, 20px radius, overflow hidden, 40px top padding (20px small), with the H3 title "Meet the flavours" in sentence case. Inside, a marquee row with 40px vertical padding (60px top, 20px bottom on small screens) scrolls flavour blocks endlessly: translateX(0 → −100%) over 40000ms, 500ms delay, linear, infinite, content duplicated for the loop. Hovering the marquee pauses the animation in place. Each block is 100px wide, slightly rotated by a per-block custom angle, holding a 90px square placeholder gummy image (bear, star, or skull sprite) and a 70px secondary gummy overlapping at its lower left. Twelve invented flavour entries cycle — sweet or tangy crossed with six fruits — and the sequence repeats to fill the loop.

Two interactions layer on top. First, while the section is at least 40% visible, every 2000ms three blocks are chosen at random and given the tada animation (750ms) with staggered delays of 0ms, 400ms, and 800ms; the previous three are cleared first, and the timer stops when the section leaves view. Second, hovering a block reveals its flavour label: a pink oval, 120×55px, 2px border, fully rounded, positioned above and right of the gummy, rotated slightly, carrying two lines of 12px label text ("Tangy" over "Mango") at −0.05em tracking, fading and settling in over 200ms ease, while the secondary gummy also fades in. Hovering a block that is mid-tada cancels its tada so the label reads cleanly. Labels are pointer-transparent and truncate with an ellipsis rather than wrapping.

## §9 Bear-mask press quotes

A full-height section — viewport height minus the fixed stack, minimum 700px on desktop, auto height on small screens — with a full-bleed placeholder lifestyle image behind everything and the quote apparatus centred over it. The apparatus is a panel at most 450px wide, clipped to the silhouette of a gummy bear (head, ears, arms, and legs readable in the outline) and filled acid yellow. Inside, three quote blocks stack absolutely; only the active one is opaque and interactive, cross-fading over 400ms on the swift curve. Each block centres a text column 65% wide and 40% tall with 50px gaps: an invented press quote at body-large size ("Sorry, other gummies. We're stocking up on these."), and beneath it an invented outlet wordmark as a placeholder image at most 300px wide. No star ratings, no reviewer names, no dates.

Prev/next controls are the same pill language as §5: 92×50px, 2px border, 25px radius, positioned 60px from the panel bottom at 15% from each side, arrow glyphs 40×26px centred that scale to 1.2 on hover over 200ms; small screens shrink them to 61×33px, 30px from the bottom, glyphs 28×18px. Clicking advances or reverses the active quote with wrap-around; there is no auto-advance timer and no dot indicator. A horizontal touch swipe of about 100px also changes the quote. The bear silhouette must remain legible at 390px wide; if the clip path is unavailable, fall back to a 20px-radius yellow panel rather than losing the quotes.

## §10 Gummy physics pit

Directly above the footer, overlapping it by design, sits a full-width canvas pit, height 90% of the viewport on desktop and half the viewport plus the footer height on small screens, overflow hidden, cursor grab. It is transparent — the lilac page ground shows through — and it stays empty until the visitor scrolls it into view, then initialises exactly once. On init, dozens of bear sprites rain in: blue, yellow, and red-orange flat bear placeholders, each body 110×150px scaled 1.2 on desktop (0.8 on small screens), spawned at random positions across the pit with random angles between 0 and 180 degrees, in three rows on desktop and nine on small screens, the column count derived from pit width divided by sprite width. Gravity pulls them into a jumbled pile against invisible walls on all four sides. The visitor can grab any bear with mouse or touch and drag or throw it; the drag constraint stiffness is 0.2 and invisible, bears collide and tumble over each other, and scrolling the page with the wheel over the canvas still scrolls the page — the pit never traps scroll. The footer is pulled up under the pit with a negative bottom margin so bears appear to pile against and slightly over the footer's top edge; the footer stays fully readable and clickable above the canvas layer. Under reduced motion, render the same pile pre-settled and static, still draggable. If canvas or physics is unavailable, show a static scattered arrangement of the same sprites; never leave a blank gap.

## §11 Footer and email capture

The footer is a soft-purple panel, 20px radius, 30px padding, inset by the page gutter, 30px bottom margin. Its top row is a flex line with 30px gaps: the wordmark at left as a large placeholder logo up to 400px wide; two link columns in the middle with 50px gaps (20px small) — an "Info" column (About, Wholesale, Store locator, Contact, FAQ) and a "Shop" column (Shop all plus four invented pack names) — each headed by a bold 18px non-interactive header, links stacked with 10px gaps using the underline sweep from §2 at 1.5px thickness, plus a social row of three 20px icons; and the email capture at right. The capture heading is bold 18px, at most 290px wide: an invented equivalent of "Sign up for 10% off your first order". The field is full width of its column, 50px tall, 2px border, small radius, filled with a slightly deeper lilac than the footer, uppercase blue placeholder "Email address", and a submit arrow button inset at the right, 32×20px glyph, scaling to 1.1 on hover over 200ms. On success the form fades out over 600ms and a bold uppercase confirmation message fades in over 600ms after a 600ms delay, centred over the field. The bottom row carries small label text: an invented copyright line, Terms, Privacy, and a site-credit link, spread across the width. On small screens the top row stacks — wordmark, link columns side by side, then capture full width — and the bottom row wraps.

## §8A Motion Table

Three easing curves recur: the panel curve `cubic-bezier(0.36, 0.07, 0.19, 0.97)`, the bounce curve `cubic-bezier(0.5, -0.5, 0.5, 1.5)`, and the swift curve `cubic-bezier(0, 0.99, 0.6, 0.99)`. Rows are labelled by evidence: rendered (observed in a live capture), stylesheet (measured transition/keyframe values), or script (measured timing literals). Anything not listed is not recorded and must not be invented.

| Trigger | Element | Effect | Duration / delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Main content and footer | Opacity 0→1 fade in | 800ms, delay 400ms, both | Default | Rendered + stylesheet |
| Image finishes loading | Lazy-loaded photographs | Opacity 0→1 fade in | 1200ms, both | Default | Rendered + stylesheet |
| Page leave | Main content and footer | Opacity 1→0 fade out | 400ms, both | Default | Stylesheet |
| Always | Announcement marquee row | TranslateX(0 → −100%), duplicated loop | 40000ms, delay 500ms, linear infinite | Linear | Rendered + stylesheet |
| Always | Flavour marquee row | TranslateX(0 → −100%), duplicated loop; pauses on hover | 40000ms, delay 500ms, linear infinite | Linear | Rendered + stylesheet |
| Section ≥40% visible, every 2000ms | Three random flavour blocks | Tada: scale 0.9 rotate −3°, then 1.1 rotate ±3°, settle | 750ms, delays 0 / 400 / 800ms | Default | Rendered + script |
| Hover | Flavour block label and secondary gummy | Opacity 0→1, label settles from slight offset | 200ms | Ease | Stylesheet |
| Manifesto ≥40% visible | Inline images | Rubber-band, horizontal shake (±10px), or tada, once each | 750ms | Default | Rendered + stylesheet |
| Hover | Inline manifesto images | Same wiggle loops infinitely | 750ms; shake 1000ms | Default | Stylesheet |
| Hover | Header dropdown panel | Opacity 0→1, becomes interactive | 400ms | Panel curve | Rendered + stylesheet |
| Hover | Underlined links | 2px underline scaleX 0→1, origin flips | 250ms | Ease-out | Rendered + stylesheet |
| Click | Mobile menu | Slide in from left; hamburger morphs to X | Menu 400ms; bars 200ms | Panel curve; default | Rendered + stylesheet |
| Click cart / add to cart | Mini-cart and overlay | Slide in from right; overlay fades to 30% black | 600ms | Panel curve | Rendered + stylesheet |
| Hover | Buttons (primary, accent, add-to-cart) | Ground and text colours invert blue ↔ yellow | 200ms | Default | Stylesheet |
| Hover | Product card | Second thumbnail opacity 0→1 | 400ms | Default | Stylesheet |
| Drag / arrows | Product slider | Track follows drag with wrap-around; arrows step one card | Not recorded | Not recorded | Script (options only) |
| Hover | Slider arrow pills | Arrow glyph background-size 40px→45px (28px→32px small) | 200ms | Default | Rendered + stylesheet |
| Click arrows / swipe ~100px | Bear-mask quotes | Active quote cross-fades | 400ms | Swift curve | Stylesheet + script |
| Hover | Quote arrow glyphs, close buttons, submit arrow, hamburger | Scale to 1.1 (quote glyphs 1.2) | 200ms | Default | Stylesheet |
| Scroll into view, once | Physics pit | Bear sprites spawn at random positions/angles and fall into a pile | Physics-driven, not recorded | Gravity | Script |
| Drag | Bear sprites | Grab, drag, throw; stiffness 0.2 constraint | Physics-driven, not recorded | Gravity | Script |
| Submit success | Email capture | Form fades out; confirmation fades in | 600ms out; 600ms in after 600ms delay | Default | Stylesheet |
| Cart change | Free-shipping fill | Width animates to new proportion | 200ms | Default | Stylesheet |
| Cart empty | Empty-cart graphic | Vertical shake ±10px, slow loop | 20000ms infinite | Ease per keyframe | Rendered + stylesheet |

No scroll-triggered rise or fade exists for sections, cards, or headings beyond the page-load fade, the image fade, and the wiggle systems above; do not add reveal animations. The product slider's slide-settle duration and the physics constants beyond drag stiffness are not recorded.

## Responsive

Two breakpoints carry the design: 900px is the main switch and 600px trims small phones; 1280px only tightens wide layouts. At or below 900px: the type scale drops to the parenthesised values in §1, gutters widen to 4vw, section spacing falls to 40px, the large radius to 15px, header links collapse behind the hamburger and slide-in menu, the hero takes the full remaining viewport height with centred stacked content, manifesto text drops to 32px/50px with 50px inline images, product cards go full track width with square thumbnails and smaller arrow pills, nutrition stats become a two-by-two pale-green card grid, the editorial title drops to 70px with a centred bottom note, the flavour marquee pads tighter with labels still hover-or-tap revealed, the quote section height becomes automatic with smaller pills, the physics pit shortens to half the viewport plus footer height with nine rows of smaller bears, and the footer stacks. At 390×844 everything must remain legible without horizontal scrolling: the announcement marquee keeps scrolling, the bear silhouette keeps its shape, and add-to-cart buttons truncate their label rather than pushing the price off-card. Touch targets stay at least 33px tall for pills and 40px for icon buttons. Landscape phones keep the desktop hero proportion rather than the full-height variant if height is under 500px.

## What does not exist

- No cookie banner, consent dialog, discount pop-up, newsletter modal, chat widget, or age gate.
- No search field, wishlist, account dashboard, or currency selector in the header.
- No hero sub-headline, badge row, rating stars, or scroll indicator.
- No count-up numbers, progress bars (other than the cart's free-shipping fill), or comparison table on this page.
- No auto-advance on the quote slider, no page dots on either slider, no thumbnail strip.
- No drop shadows, gradients, glassmorphism, parallax, cursor follower, or scroll-jacking anywhere.
- No blog, recipe, or community section; the page ends at the physics pit and footer.
- No video element on the homepage; all motion is CSS, marquee, wiggle, or physics.

## Build

Build a single static page (semantic HTML, one stylesheet, one script) with the sections in order: announcement marquee, header with dropdown and mobile menu, mini-cart drawer, hero, manifesto, product slider, nutrition row, editorial slab, flavour marquee, bear-mask quotes, physics pit, footer. Implement the marquees as duplicated flex rows translating −100% on the measured timing; the product slider as a draggable wrap-around track with pill arrows and no dots (a small carousel library or hand-rolled pointer-drag both qualify, provided dragging suppresses slide clicks and arrows step one card); the wiggle system with an intersection observer at 40% threshold for the manifesto and a 2000ms interval picking three random flavour blocks while that section is 40% visible; the quote slider as stacked absolutely-positioned blocks cross-fading on the swift curve with arrow and ~100px swipe input; and the pit with a 2D rigid-body physics engine on canvas — invisible walls, random spawn, drag constraint stiffness 0.2, wheel events left to the page, initialised once when scrolled into view. Cart state is local and fictional: adding a pack increments the header count, lists the item in the drawer with quantity steppers, updates subtotal and the free-shipping fill, and checkout links to `https://gummilo.example/checkout`. All links point to `.example` destinations. Placeholder media are labelled boxes or generated stand-ins in the palette family; bear sprites are flat silhouettes in blue, yellow, and red-orange. Keep every border 2px, every large radius 20px (15px small), and the seven hex tokens from §1 as the only colour definitions alongside white and black keywords.

## Verify

- Announcement marquee loops seamlessly at 40000ms with star separators; header dropdown opens on hover without a gap; underline sweeps run 250ms with flipping origin.
- Mobile menu slides in over 400ms on the panel curve, hamburger morphs to an X, body scroll locks; mini-cart slides over 600ms, overlay dims, Escape closes.
- Hero headline is acid yellow uppercase at 72px (42px small) over a full-bleed image; page fades in over 800ms after 400ms; photographs fade in over 1200ms on load.
- Manifesto inline images wiggle once at 750ms when 40% visible and loop on hover; paragraph reads correctly with images removed.
- Product slider drags with wrap-around, arrows step one card, hover swaps the thumbnail over 400ms, add-to-cart updates count and opens the drawer.
- Nutrition row shows four stats with gummy separators on desktop and a two-by-two pale-green card grid at 390px.
- Flavour marquee scrolls at 40000ms, pauses on hover, three random blocks tada every 2000ms with 0/400/800ms delays while visible, and hover reveals the pink oval label.
- Bear-mask quotes cross-fade over 400ms on the swift curve via arrows and swipe, with no auto-advance.
- Physics pit stays empty until scrolled into view, bears rain in once, pile up, and can be grabbed and thrown without trapping page scroll.
- Footer is soft purple with the large wordmark, two link columns, and email capture whose success state fades as specified; only the seven §1 hex values plus white/black keywords appear in the stylesheet; no cookie banner or pop-up exists; reduced-motion rests the marquees and wiggles.
