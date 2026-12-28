---
title: Velora — Functional Zero-Proof Spirits and Cocktails
sourceUrl: https://www.aplos.world
siteType: E-commerce
author: tole
tags: ecommerce, drinks, editorial, marquee, minimal
---

# Velora — Functional Zero-Proof Spirits and Cocktails

## Role

You are a front-end developer building a single-page e-commerce homepage for a fictional zero-proof drinks brand called Velora. The page sells bottled botanical spirits, ready-to-drink sparkling cocktails, and curated sets for two moods: winding down and lifting up. You work with a full-viewport photographic hero, an oversized wordmark that shrinks into the header, a scrolling claims marquee, tabbed product rails, a two-panel ingredient explorer, retailer and press logo rows, a review carousel, recipe cards, a closing statement split, and a quiet footer with a newsletter field. Every photograph, bottle, can, logo, and portrait is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a calm, gallery-like drinks shop that behaves like an editorial magazine rather than a supermarket. The visitor first meets one large, bright hero image with almost no copy: a short serif line, one sentence, and an underlined "Shop now" link in the lower-left corner. A giant wordmark sits over the photograph, then glides and scales down into the header as the visitor scrolls, changing colour as it crosses from photograph to white header. Below, everything is white or pale grey, divided by hairlines, set in a quiet old-style serif for headings and a neutral grotesque sans for everything else. Products float gently inside pale panels; category names are set as large serif tabs rather than buttons; claims drift past in a slow marquee. Success means the page feels spacious, soft, and premium, with motion that is slow and continuous — floating bottles, drifting marquees, long fades — punctuated by fast, precise 160–350ms hover feedback. Nothing shouts, nothing is saturated, and every section is separated by a 1px rule rather than a coloured band, except the pale grey panels behind products, reviews, and recipes.

## Rules

- Fictional content only. The brand is "Velora"; its two mood lines are "Dusk" (wind down) and "Dawn" (lift up). Invent every product, ingredient blend, retailer, publication, reviewer, recipe, price, rating, and place. Do not use any real brand, real retailer, real publication, real person, or real product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — three zero-proof bottles and two cans floating with stone spheres against a pale sky]`, `[PRODUCT PLACEHOLDER — tall clear bottle, sage label]`, `[LOGO PLACEHOLDER — fictional grocer wordmark]`. Placeholder boxes may carry a subtle gradient or slow float so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@velora.example`, `trade@velora.example`, and `https://velora.example/shop`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, age gate, chat widget, or tracking prompt of any kind, even as a visual imitation. The only top strip is the shipping announcement described in §2.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed old-style serif and a neutral grotesque sans, or system equivalents.
- Colour is restricted to the measured palette in §1. Do not invent accent colours; the only saturated notes are the two pale mood tints used on selected ingredient tabs. Intermediate tones come from opacity over white or black.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- Health-adjacent copy stays fictional and modest: describe flavour, ritual, and mood in general terms; do not make medical, therapeutic, or efficacy claims, and do not present invented ingredient effects as facts.
- The whole page must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, and every tab rail must be operable with arrow keys.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity or a placeholder-internal tone:

| Role | Hex | Usage |
|---|---|---|
| Paper | `#ffffff` | Page background, header, cards, hero frame |
| Ink | `#000000` | Text, buttons, announcement text, selected tabs |
| Pale panel | `#f3f3f1` | Product media panels, claims marquee, reviews and recipes ground, footer ground |
| Hairline | `#d6d6d6` | Section rules, card and button borders, tab outlines |
| Muted grey | `#9e9e99` | Inactive large tabs, ratings, secondary captions, footer small print |
| Dusk tint | `#93bbad` | Selected "wind down" ingredient tab fill |
| Dawn tint | `#faf080` | Selected "lift up" ingredient tab fill |

The page is overwhelmingly white. Sections sit on white or on the pale panel grey, separated by 1px hairlines in the hairline grey. Black appears as text, as solid rectangular buttons with a 4px radius, and inverted on hover. The two mood tints appear almost nowhere except the selected ingredient toggle, which makes that one control feel like the colour event of the page. Secondary body copy is black at reduced opacity or the muted grey; do not introduce warm browns, creams, or brand greens beyond the two tints above.

Type character, two voices:

- An old-style serif with soft bracketed serifs and a slightly bookish feel, weight 400 only, for section headings, large category tabs, product titles, ingredient names, recipe titles, the hero line, the marquee claims, and the footer tagline. It is never bold and never uppercase.
- A neutral grotesque sans-serif, weight 400 only, for navigation, body copy, prices, buttons, labels, and footer columns.
- Section headings: `clamp(30px, 2.8vw, 42px)`, line-height 1.1, letter-spacing -0.015em; on small screens `clamp(30px, 8vw, 34px)`.
- Large category tabs share the heading size and tracking; inactive tabs are muted grey, the selected tab is ink.
- Product and recipe titles: 18px serif, line-height 1.2, letter-spacing -0.005em (16px on small screens).
- Hero line: 24px serif, line-height 1.2, letter-spacing -0.01em, max-width 360px (21px on small screens). Hero supporting sentence: 15px sans, line-height 1.45, max-width 380px (14px on small screens).
- Body copy: 16px sans, line-height about 1.3–1.45. Small copy 13px. Labels and eyebrows: 12px, letter-spacing 0.083em, uppercase. Navigation links: 13px, letter-spacing about 0.04em in the header.
- Buttons: 15px sans, letter-spacing 0.02em, minimum height 48px, horizontal padding 28px, 1px border, 4px radius. There are no pill buttons except small rectangular chips with the same 4px radius; corner radius across the whole page is 4px, with 50% reserved for circular treatments if any, and 10px only on dashed bundle-builder slots (see §5).
- Page gutter: 80px on desktop, 20px at 900px and below. Section vertical padding is typically 56–72px on desktop and 32–56px on mobile.

## §2 Announcement bar and header

At the very top sits a slim announcement strip on the pale panel grey with black centred text, 13px (12px on mobile), letter-spacing 0.02em, padding 10px 20px (8px 16px on mobile), with side padding of 48px (40px on mobile) to clear a close button at the right: a 32px square, vertically centred, 16px from the right edge (6px on mobile). The fictional message reads "Free shipping on orders over $55" and may be a link. On first visit the strip animates in by growing from zero height and zero opacity to a maximum height of 96px (see §8A); after the hero intro it is delayed so it arrives late, and closing it removes it entirely and remembers the choice for the session. Do not replace it with any consent or promotional modal.

Below it, the header is white, 78px tall on desktop (64px in an intermediate state, 52px on mobile). On mobile the layout is a three-column grid — wordmark left, cart link, then a 44px menu toggle at the right. The header wordmark placeholder is 48px tall on desktop, 34px in the intermediate state, 26px on mobile. Navigation links sit in a row with 36px gaps: "Shop All", "Cocktail Recipes", "Journal", "Store Locator", and a cart link reading "Cart ( 0 )" with the count in parentheses. One navigation item opens a dropdown panel on hover or focus-within: a 340px white panel, 1px hairline border, 4px radius, 8px padding, soft shadow, offset 18px below the link and centred on it, containing rows with a 56×64px pale thumbnail placeholder, a 13px name, and a 13px muted descriptor line; rows highlight on the pale panel grey, and the chevron beside the parent link rotates 180 degrees. The header begins transparent over the hero with white links and a white wordmark, then becomes white with black links and a soft shadow once the visitor scrolls past the hero; link colour transitions run 350ms. A 1px rule under the header, inset by the page gutter, fades in and out with scroll state over 1000ms after the intro.

The mobile menu drops below the header as a white panel with a black bottom border, padding 8px 20px 24px, maximum height of the viewport minus the header, scrolling internally. Primary links are 30px serif with 14px vertical padding and hairline dividers; one item expands as a disclosure with a "+" that becomes "−", revealing thumbnail rows. Below, a "Browse" label introduces wrap-around chips (14px sans, minimum height 40px, 14px horizontal padding, 4px radius, white or pale fills with a hairline inset outline) for the mood and format categories, and a two-column grid of smaller 15px links (help, subscriptions, account, wholesale) separated by a black top rule. Opening the menu restores the static header wordmark with a 350ms fade and hides the floating hero wordmark layers.

## §3 Hero — full-viewport photograph and travelling wordmark

The hero fills the viewport height minus the header offset, minimum height 420px, on white, with the photograph placeholder inset by a frame: 32px sides and bottom on desktop, 14px on mobile; in the full-bleed variant the photograph extends under the transparent header. The placeholder shows three fictional bottles and two cans floating with smooth stone spheres against a pale sky, right-weighted so the left side stays quiet for copy: `[IMAGE PLACEHOLDER — zero-proof bottles and cans floating with stone spheres, pale sky, copy space lower-left]`. A separate mobile crop placeholder is used at 749px and below.

Copy sits absolute at left 72px, bottom 56px on desktop: the serif line "Lift the hour." (24px, max-width 360px), the sentence "Functional zero-proof spirits and cocktails, crafted to help you unwind or lift up." (15px, max-width 380px), and an underlined "Shop now" link (14px, letter-spacing 0.04em, 10px vertical padding, 1px bottom border). On mobile the copy centres: left and right 24px, bottom 24px, text centred, 12px gaps. The copy block starts invisible, shifted down 8px, and fades/rises in over 1200ms when the intro settles, with a 600ms transition delay on mobile. The link underline is animated: a 1px line scales from 0 to full width from the left over 900ms with `cubic-bezier(0.65, 0, 0.35, 1)` on hover or focus; on touch it simply rests as a static underline.

The signature device is the travelling wordmark. Two fixed, pointer-transparent layers carry the same large wordmark placeholder, one clipped to the header band and one clipped to the photograph area, the photograph copy inverted to white. At rest after load, the wordmark is huge over the hero; after a 3000ms intro delay on both desktop and mobile (the measured delay values), it glides and scales down into the header position over 1400ms with `cubic-bezier(0.22, 1, 0.36, 1)`, then hands off to a scroll-driven animation so that scrolling back up grows it again across the measured scroll distance, and scrolling down shrinks it into the header. The static header wordmark stays hidden while the travelling one is active. Navigation links, the menu toggle, and the cart link fade in from opacity 0 and an 8px rise over 1000ms, delayed until 800ms after the intro delay on desktop and 1400ms after it on mobile. On a return visit within the session, or under reduced motion, the intro is skipped: everything appears settled immediately, the announcement delay collapses to 150ms, and the wordmark rests in the header. Implement the scroll-driven shrink with a scroll timeline where supported and a scripted transform fallback with the same geometry; the exact pixel geometry must be derived from the header wordmark box so the landing is seamless, with a 32px gap kept between the travelling wordmark and the hero call to action while it passes.

## §4 Claims marquee

Directly under the hero, a pale grey strip with hairline top and bottom borders carries a single row of serif claims at 24px (18px on mobile), padding 22px 0 (16px on mobile), each item padded 0 36px (0 20px on mobile) and separated by a small asterisk-like glyph at 0.75em in muted grey. Fictional claims, repeated in identical sets so the loop is seamless: "Zero Proof", "No Added Sugar", "Botanical Blends", "Low Calorie", "Bartender Crafted", "No Artificial Ingredients". The track is width max-content and translates from 0 to -50% linearly, infinite. Its duration is not fixed: script sets it from the measured half-width of the track at a constant speed of 42px per second, recomputed on resize, so the drift feels identical at any viewport; rendered durations were 68350ms on desktop and 55110ms on mobile. Under reduced motion the track is static and the first set remains fully readable. The marquee never pauses on hover in the measured behaviour; do not add pause controls, but ensure the duplicated sets are hidden from assistive technology.

## §5 Shop tabs and product rail

The shop section is white, padding 56px 0 (32px top, 40px bottom on mobile), with a hairline bottom border. Its head row wraps: a row of large serif category tabs — "Bestsellers", "Unwind", "Lift Up", "Spirits", "Cocktails", "Bundles" — at heading size, gaps 6px by 32px (22px on mobile, where the tab row scrolls horizontally without wrapping and without a visible scrollbar); inactive tabs are muted grey, the selected tab is ink, and each tab carries a one-line blurb ("The cocktails and spirits people reorder most.", "For the exhale at the end of the day.", and so on) that is present for assistive and state purposes even where visually suppressed. A "Shop all" button sits at the right of the head on desktop; keep it reachable.

Each tab panel is a horizontal rail: flex, 16px gaps, scroll-snap mandatory on the x axis, no visible scrollbar, side padding equal to the gutter (16px, then 10px at narrower widths). Cards are one quarter of the rail width minus gaps, minimum 280px on desktop; on mobile each card is 74% of the viewport width so the next card peeks in. A card is a full-height column link on white: a pale grey media panel (380px tall on desktop, 300px on mobile, padding 24px 16px, content centred) holding a bottle or can placeholder at most 70% of the panel height with a soft drop shadow, then a centred body (padding 12px 16px 16px, 4px gaps) with an 18px serif title, a 13px muted descriptor, a price line ("From $38.50"), and a star rating in muted grey ("★ 4.8 out of 5 stars"). Badge tags such as "Best Seller" exist in the data but are visually suppressed on the homepage; do not render badge chips. Bundle cards may show a composite placeholder of several bottles; one builder-style card shows a grid of dashed 10px-radius slots with a "+" ghost slot that darkens on hover while its bottle placeholders lift 4px over 400ms.

The bottles float: product placeholders (except photographic bundle composites and the builder card) run a 6000ms ease-in-out infinite float, translating from 0 to -8px and rotating from -0.6deg to 0.6deg at the midpoint, with negative delays of -2000ms on every second card and -4000ms on every third so the rail never bobs in unison. Card background hover feedback is a 160ms background-colour transition. Fictional catalogue, at least eight cards across panels: "Yuzu Spritz" sparkling cocktail, "Velora Dusk" bottled spirit, "The Cocktail Collection" set, "Smoked Chilli Margarita" sparkling cocktail, "Blood Orange Negroni" sparkling cocktail, "Velora Drift" bottled spirit, "The Dusk & Dawn Duo", "The Summer Collection", "Velora Dawn" bottled spirit, "The Ritual Kit". Prices are fictional, in the $38–$128 range, formatted "From $38.50". Selecting a tab swaps panels instantly in the measured behaviour; any fade you add must be marked as an estimate. The rail must be keyboard scrollable and each card a single link with a visible focus ring.

## §6 Ingredient explorer — two moods

A pale grey section explores the two mood lines. Its head is centred over the stage on desktop: a serif heading "Tap into the mood of the moment." and a 15px sub-line "Botanical blends you can feel." The stage is a wide photographic placeholder (aspect ratio about 4200/1825, minimum height about 43.45vw on desktop) showing the fictional bottle family for the selected mood, with the copy column positioned over it at about 28% from the left and 31% from the top, width about 18% (minimum 230px), pushed down by a top margin of max(13.5vw, 130px) in the measured layout. Inside the copy column: two rectangular toggle buttons, "Unwind" and "Lift Up", minimum height 48px (40px on mobile), padding 0 28px (0 18px on mobile), 4px radius, 1px border at 18% black, transparent fill, 16px sans (15px on mobile); the selected "Unwind" fills with the dusk tint and the selected "Lift Up" fills with the dawn tint, border matching the fill, text ink; unselected hover darkens border and text to ink. Colour transitions on the toggles run 250ms. Below, a line naming the selected bottle ("With Velora Drift"), then a list of three fictional blend ingredients, each row separated by hairlines at 16% black, 10px vertical padding: a 17px serif ingredient name and a 13px descriptor in muted grey, for example "Meadowcap mushroom — for a clear, settled head.", "Mineral magnesium blend — for the long exhale.", "Garden theanine — calm focus, lifted mood." for unwind, and three different fictional entries for lift up. Switching toggles swaps the stage placeholder, the bottle line, and the ingredient list; the swap timing was not separately recorded, so keep it instant or mark any crossfade as an estimate.

On mobile the head becomes static above the stage (padding 48px 20px 8px), and the stage becomes a row at least 300px tall with the photograph placeholder absolute at the right, bleeding 24px off-canvas, while the copy column takes 42% width on the left with 20px left padding; ingredient names drop to 15px and descriptors to 12px. Ensure the toggle buttons remain fully tappable and the list never overlaps the bottle placeholder's label.

## §7 Retailers

A white section, padding 72px top and bottom (56px on mobile), hairline bottom border, centred text: a serif heading "Find us in store and on menus nationwide.", then a logo row — maximum width 1120px, flex wrap, centred, gaps 12px by 64px, each logo cell 96px tall (72px on mobile) holding a fictional retailer wordmark placeholder at most 44px tall on mobile, rendered in black. Below, a "Find Velora near you" button, auto width on mobile. On mobile the logo row becomes a marquee: a nowrap track of duplicated logos, each cell padded 0 28px, translating to -50% linear infinite inside an overflow-hidden viewport that bleeds to the screen edges; the stylesheet sets 28000ms but the speed-sync script governs the rendered duration at 42px per second (rendered 22370ms). Under reduced motion the mobile marquee stops and the logos wrap statically. Retailer names are fictional grocers and bottle shops, for example `[LOGO PLACEHOLDER — fictional grocer "Northgate Market"]`; never use a real retailer's name or logo shape.

## §8 Reviews

A pale grey split section: a photographic placeholder column (flex basis 560px, minimum height 680px on desktop, 360px on mobile) beside a copy column (flex basis 560px, padding clamp(48px, 6vw, 96px) vertically and clamp(24px, 6vw, 96px) horizontally; 40px 20px 44px on mobile). The copy column centres its content with 32px gaps: a 12px uppercase eyebrow label with 0.083em tracking in muted grey, a quote area at least 340px tall on desktop (310px on mobile) holding one visible quote at a time — large serif quote text, then a 12px uppercase attribution — and a footer row with a top hairline at 14% black, an aggregate rating line ("★★★★★ 4.8 average" in 12px uppercase with 0.18em star tracking), and previous/next arrow buttons: 40px squares, 1px hairline border, 4px radius, near-white fill, arrow glyph 16×12px, border darkening to ink on hover over 180ms. There are about seven fictional quotes from fictional customers and fictional venues; the carousel auto-advances every 6000ms unless the visitor has interacted, in which case it holds; arrows move one quote and also hold autoplay. Quote change animation was not separately recorded beyond the interval, so use an instant swap or a short fade marked as an estimate. Pause autoplay when the section is off-screen or the tab is hidden, and respect reduced motion by disabling auto-advance entirely.

## §9 Press logos

A white strip with hairline top and bottom borders carries an "As Seen In" eyebrow and a row of fictional publication wordmark placeholders, evenly spaced, black on white, at modest heights (about 30px, scaling to 0.8 on mobile with 20px side margins). The row marquees on the same -50% linear infinite track with a 48000ms stylesheet duration, rendered at 48170ms after speed-sync. Publication names are invented, for example `[LOGO PLACEHOLDER — fictional magazine "The Evening Review"]`. No real masthead, typeface, or logo shape may be imitated.

## §10 Recipes

A pale grey section, padding 72px top and bottom (56px on mobile), with a head row: serif heading "Cocktail Recipes" at the left and a "View all cocktails" button at the right on desktop; on mobile the head dissolves into the column flow — heading first, card rail second, button centred below with 36px top margin. The grid is three columns on desktop (auto-fit, minimum 300px, gaps 28px by 16px); on mobile it becomes a snap-scrolling rail with 12px gaps, bleeding to the edges with 20px scroll padding. Each recipe card is a photographic placeholder above an 18px serif title (16px on mobile) and small mood tags naming which bottle it uses, for example "A Spot of Amateur Gardening — Dusk, Drift", "Velora and Red Shiso Tea — Dusk, Drift", "The Present — Dawn", all fictional. Card hover timing was not separately recorded; keep feedback to the measured 160ms background transition family or mark additions as estimates.

## §11 Statement split

A white split section with a hairline top border: copy column (flex basis 560px, vertical padding 120px on desktop, 56px on mobile) holding a single serif statement at heading size, maximum width 620px — "We believe the drink in your hand should be worthy of the moment." — beside a photographic placeholder column (flex basis 560px, minimum height 720px on desktop, 360px on mobile). No button, no supporting paragraph, no statistics. The restraint is the point: one sentence, one image, generous white space. On mobile the copy stacks above the image.

## §12 Footer and newsletter

The footer sits on the pale panel grey with black text and a hairline top border. It opens with a large serif tagline, "Rethink the way you drink.", capped by the homepage type scale, with very generous space below it before the columns. Three columns (flex basis 340px, 48px by 32px gaps), each with a hairline top border, 14px top padding, 13px text: "Explore" with a two-column link grid (Shop Now, Help & FAQs, Recipes, Learn, Journal, Wholesale, Manage my subscription, Legal Info, Orders & account), "Contact" with labelled rows (Email `hello@velora.example`, Wholesale Inquiries `trade@velora.example`, Follow `@velora.example`), and "Sign up for the latest news" with an email field on a hairline underline — transparent background, 40px height, 13px text, muted placeholder "Email address" — and an arrow submit button. The bottom row, 96px below the columns, spreads the small wordmark placeholder (28px tall) and "© 2026 Velora. All rights reserved." in 12px muted grey. Footer link hover colour transitions were not separately timed on the homepage; use the 180ms family and mark it as an estimate if you implement it. The newsletter form validates the email locally and shows a fictional confirmation line; it never posts anywhere real.

## §13 Cart, menu, and overlay states

The cart link opens a drawer state rather than navigating: a right-side panel over a scrim, with line items (64–88px thumbnail placeholders, title, quantity stepper, price), a free-shipping progress bar 3px tall, gift and upsell rows, and a checkout button. Its entrance uses a 260ms rise with `cubic-bezier(0.2, 0.8, 0.2, 1)` for the upsell sheet and a 320ms transform slide with the same easing for panels, visibility toggling with a matching delay. Escape closes overlays, focus is trapped while open and returned on close, and body scroll locks. Because the homepage capture may not exercise every drawer state, implement the drawer to the measured timings above and mark any unobserved detail (exact drawer width, scrim opacity) as an estimate in code. The mobile menu behaviour is specified in §2. No overlay may contain consent, age-verification, or tracking copy.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loading, font-swap, and consent-machinery transitions observed during capture are artifacts and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Hero wordmark, intro settle | Glide + scale from hero size into header | 1400 | 3000 intro delay (desktop and mobile) | cubic-bezier(0.22, 1, 0.36, 1) | Rendered mobile + script literal |
| 2 | Hero wordmark, scroll | Scroll-driven shrink/grow between hero and header | scroll-linked, range = measured travel distance | 0 | linear (scroll timeline) | Rendered desktop + mobile |
| 3 | Hero copy block, intro | Opacity 0→1, translateY 8px→0 | 1200 | 600 on mobile | ease | Rendered desktop + mobile |
| 4 | Header nav / toggle / cart, intro | Opacity 0→1, translateY 8px→0 | 1000 | intro delay + 800 desktop, + 1400 mobile | ease | Rendered desktop + mobile |
| 5 | Announcement bar, first visit | Max-height 0→96px, opacity 0→1 | 700 | intro delay + 1600 desktop, + 2200 mobile; 150 on return visit | cubic-bezier(0.22, 0.61, 0.36, 1) | Rendered desktop + mobile |
| 6 | Header underline rule, intro/scroll | Opacity fade | 1000 | 800 desktop, 1400 mobile after intro | ease | Rendered + stylesheet |
| 7 | Header height / wordmark height, scroll state | Height change | 300 | 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | Rendered + stylesheet |
| 8 | Header link colour, over hero ↔ scrolled | Colour | 350 | 0 | ease | Rendered desktop + mobile |
| 9 | Hero "Shop now" underline, hover/focus | ScaleX 0→1 from left | 900 | 0 | cubic-bezier(0.65, 0, 0.35, 1) | Stylesheet measured |
| 10 | Claims marquee track | TranslateX 0→-50%, infinite | speed-derived at 42px/s (rendered 68350 desktop, 55110 mobile) | 0 | linear | Rendered + script literal |
| 11 | Press logo marquee track | TranslateX 0→-50%, infinite | 48000 stylesheet, rendered 48170 after speed-sync | 0 | linear | Rendered desktop + mobile |
| 12 | Retailer logos, mobile | TranslateX 0→-50%, infinite | 28000 stylesheet, rendered 22370 after speed-sync | 0 | linear | Rendered mobile |
| 13 | Product placeholder float | TranslateY 0→-8px→0, rotate -0.6deg→0.6deg→-0.6deg, infinite | 6000 | -2000 every 2nd card, -4000 every 3rd | ease-in-out | Stylesheet measured |
| 14 | Product card, hover | Background colour | 160 | 0 | ease | Stylesheet measured |
| 15 | Builder card slots, hover | Bottle lift translateY -4px; ghost border/colour | 400 transform, 250 colour | 0 | ease | Stylesheet measured |
| 16 | Buttons, hover | Background + colour invert | 180 | 0 | ease | Stylesheet measured |
| 17 | Ingredient toggles, select/hover | Background, border, colour | 250 | 0 | ease | Stylesheet measured |
| 18 | Review carousel, autoplay | Advance one quote | 6000 interval | holds after interaction | — | Script literal |
| 19 | Review arrows, hover | Border colour to ink | 180 | 0 | ease | Stylesheet measured |
| 20 | Dropdown chevron, hover/focus-within | Rotate 180deg | 180 | 0 | ease | Stylesheet measured |
| 21 | Mobile menu wordmark restore | Opacity fade in | 350 | 0 | ease | Stylesheet measured |
| 22 | Cart upsell sheet, open | TranslateY 100%→0 | 260 | 0 | cubic-bezier(0.2, 0.8, 0.2, 1) | Stylesheet measured |
| 23 | Drawer / panel slide | Transform, visibility delayed to match | 320 | 320 visibility | cubic-bezier(0.2, 0.8, 0.2, 1) | Stylesheet measured |
| 24 | Shop tab panel swap | Panel change | not recorded | 0 | not recorded | Observed state change only |
| 25 | Ingredient panel swap | Stage/list change | not recorded | 0 | not recorded | Observed state change only |
| 26 | Review quote change | Quote swap | not recorded | 0 | not recorded | Interval only |
| 27 | Recipe card hover | — | not recorded | 0 | not recorded | Not observed |
| 28 | Footer link hover | Colour | not recorded | 0 | not recorded | Not observed on homepage |
| 29 | Return-visit intro | Skipped, settled immediately | 0 | 0 | — | Script literal |

Notes: the page has two motion registers. The slow register — 6000ms floats, 42px-per-second marquees, 1000–1400ms intro fades and wordmark travel — creates the calm. The fast register — 160–350ms hovers, 250ms toggles, 260–320ms drawer slides — keeps commerce feeling precise. Do not average them into a single duration. Negative float delays are essential so cards are mid-cycle at first paint.

## Responsive

Measured breakpoints: 900px and 749px, plus a minimum-width 750px tier, a 901px tier for large product layouts, hover/pointer capability, and reduced-motion queries. The homepage's governing break is 749px.

- **Above 900px**: gutter 80px; header 78px with 48px wordmark; hero frame 32px; product cards four-across in the rail; ingredient copy column overlaid at 28% left; reviews and statement as 560px-basis splits; footer columns three across.
- **900px and below**: gutter 20px; buttons keep 48px minimum height; announcement text 12px; builder-card grid compresses (gaps 6px by 8px, scale factor 0.52, ghost radius 6px); shop rail side padding 10px.
- **749px and below**: header 52px, wordmark 26px, grid wordmark-left / cart / 44px toggle; hero frame 14px, copy centred at bottom 24px with 600ms transition delay, hero line 21px, supporting sentence 14px; section headings `clamp(30px, 8vw, 34px)`; shop tabs scroll horizontally at 22px gaps, cards 74% wide, media panels 300px with placeholders at most 105px tall, titles 16px; marquee 18px with 16px vertical padding and 20px item padding; ingredient stage becomes the 42%-copy row described in §6 with 40px toggles; retailer logos become the speed-derived marquee; reviews stack (image minimum 360px, quote area minimum 310px); recipes become a snap rail and the view-all button moves below; statement stacks with 360px image; mobile menu links are 30px serif.
- **Pointer capability**: dropdowns, underline sweeps, card hovers, and builder lifts apply under hover-capable fine pointers; on coarse pointers every action remains reachable by tap — tabs, toggles, arrows, menu, cart, and card links — and rails scroll by swipe with snap.
- **Reduced motion**: hero copy and nav appear without transition, floats and marquees stop, the announcement appears without animation, the intro is skipped, and review autoplay is disabled. Content must never depend on animation to become visible.
- Honest limits: behaviour in landscape phones, foldables, and very tall desktop windows was not separately verified; the hero height uses small-viewport units with a script-maintained header offset, so replicate with dynamic viewport units and test against mobile browser chrome collapsing. The travelling wordmark geometry between 750px and 900px should be verified visually rather than assumed.

## What does not exist

- No cookie/consent banner, no age gate, no privacy notice, no chat widget, no tracking prompt, no exit-intent modal.
- No hero headline larger than the 24px serif line, no eyebrow over the hero copy, no dual call-to-action buttons, no scroll indicator.
- No coloured section bands beyond white and the pale panel grey; no gradients except inside placeholder artwork and the hero photograph treatment.
- No badge chips on homepage product cards, no sale strikethroughs, no countdown timers, no stock warnings.
- No testimonials grid, no star-rating histogram, no customer photo wall; reviews are one quote at a time.
- No blog grid on the homepage, no newsletter modal (the signup is a footer field only), no social feed embed.
- No real photography, real logos, real retailer or publication names, or real contact details — labelled placeholders and fictional copy only.
- No autoplay sound or video with audio; any moving placeholder is silent.
- No dark mode; the header's transparent-to-white change is scroll state, not a theme.

## Build

Single-page app or server-rendered page with small interactive islands. Structure: announcement bar with session-remembered dismissal, header with dropdown and mobile menu, hero with framed placeholder and two clipped travelling-wordmark layers, claims marquee, shop tabs with snap rails, ingredient explorer with two panels, retailers, reviews carousel, press strip, recipes, statement split, footer with newsletter validation, and a cart drawer. Coordinate state through a small store: `announcementClosed`, `menuOpen`, `cartOpen`, `shopTab`, `mood`, `reviewIndex`, `reviewHeld`, `introSettled`, `headerScrolled`.

Implementation notes: derive marquee durations from track half-width at 42px per second and recompute on resize; duplicate marquee sets and mark duplicates aria-hidden. Implement the travelling wordmark with a scroll-driven animation where supported and a transform fallback that measures the header wordmark box, keeping the 1400ms `cubic-bezier(0.22, 1, 0.36, 1)` intro glide, the 3000ms first-visit delay, and the instant settled state on return visits and reduced motion. Fonts: one openly licensed old-style serif and one neutral grotesque sans, weight 400 only, sizes and tracking exactly as §1. Palette restricted to the seven measured hex values plus opacity. Respect `prefers-reduced-motion` as specified in Responsive. Keyboard: skip link first, then announcement close, header nav and dropdown (focus-within opens, Escape closes), tabs with arrow-key movement, rails scrollable, toggles as real buttons with pressed state, review arrows labelled, drawer focus-trapped with Escape to close. Performance: cap placeholder animation to transform and opacity, pause floats and marquees off-screen, and never let animation block first paint of copy. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load (first visit): announcement hidden then growing in late, hero photograph placeholder framed by white, giant wordmark over it, copy invisible; after 3000ms the wordmark glides into the header over 1400ms, copy fades/rises over 1200ms, nav fades in over 1000ms after its delay, announcement arrives last. Reload in the same session: everything settled immediately.
2. Scroll: wordmark grows back toward hero size as you return to the top and shrinks into the header going down, colour flipping as it crosses photograph and header; header turns white with shadow past the hero, link colours transitioning at 350ms.
3. Marquee: claims drift at a constant 42px per second at desktop and mobile widths, loop seamlessly at -50%, separators are small muted glyphs, reduced motion stops the track with claims still readable.
4. Shop: six large serif tabs, selected ink and others muted grey; panels swap; rail snaps, cards four-across on desktop and 74% wide on mobile; bottles float at 6000ms ease-in-out with -2000ms/-4000ms phase offsets; card hover feedback at 160ms; prices and ratings centred under 18px serif titles; no badge chips.
5. Ingredients: "Unwind" selected fills dusk tint, "Lift Up" fills dawn tint, toggles transition at 250ms, stage placeholder and three-row ingredient list swap with the bottle line; mobile copy column is 42% wide over the bleeding photograph.
6. Retailers and press: fictional logo placeholders only; mobile retailer row marquees at the speed-derived duration; press strip hairlined top and bottom.
7. Reviews: one quote at a time, auto-advance every 6000ms, arrows hold autoplay, 40px arrow buttons darken border at 180ms on hover, aggregate rating in the footer row of the section.
8. Recipes and statement: three recipe cards with mood tags, mobile snap rail with button below; statement is one serif sentence beside a tall placeholder, nothing else.
9. Footer: pale grey ground, large serif tagline, three hairline-topped columns, `.example` contacts, underline newsletter field with local validation, 12px muted bottom row.
10. Responsive and content audit: at 390px the header is 52px with wordmark left and toggle right, hero copy centred, no horizontal page scroll; at 1440px gutter is 80px and headings cap at 42px; palette contains only the seven measured hex values plus opacity; no real brand, retailer, publication, person, or product names anywhere; every email/link is `.example`; every image and logo is a labelled placeholder; no consent, age-gate, or newsletter-modal UI exists.
