---
title: "Wedge — Watches That Show How Long"
sourceUrl: https://blokwatches.com
siteType: Shopping & Retail
author: tole
tags: [kids-watch, interactive-dial, product-cards, colourway-picker, editorial-commerce]
---

# Wedge — Watches That Show How Long

## Role

You are a front-end developer rebuilding a single-page watch store homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, warm paper palette, interactive dial behaviour, and motion described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, product name, review, or price from the reference; every brand, model, colourway, quote, image, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, warm, editorial commerce homepage for a fictional children's watch whose whole idea is making elapsed time visible: the hour hand sits inside a coloured wedge-shaped sector for its hour instead of pointing between two numerals, and a rotating bezel lets a child mark off a stretch of minutes and watch it fill. The page must open with a working demonstration, not a static hero image — a large drawn watch dial showing the visitor's real local time, colourway swatches that repaint the whole page's accent, and a "set a stretch" card with duration chips and a fast-demo button that sweeps the sector in compressed time. Below that: a trust strip, two horizontal product rails (a small first watch, then a larger dual-time model), a side-by-side dial comparison with a time slider, a three-step duration story, a dark wall of owner quotes, a four-column build/spec strip, a bundle product block, and a conventional store footer with newsletter and currency selector. Everything is soft-cornered, paper-toned, and calm; the colour lives in the watches.

## Rules

- Fictional content only. The brand is "Wedge", the small model is "Wedge 32", the larger model is "Wedge 37 Dual-Time", colourways are Lagoon, Midnight, Raspberry, and Moonlight, and every price, quote, name, and specification figure is invented. Every outbound link uses an `.example` host (for example `https://shop.wedge.example/collections/wedge-32`). Never reproduce a real brand, model, retailer, publication, movement maker, or person.
- No cookie, consent, privacy, or tracking banner of any kind. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, payment widgets, review widgets, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for the logo, icons, and both dials, and CSS/SVG-drawn placeholder artwork for every product and lifestyle image. No real children, faces, or stock photography.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: reveal targets start visible, the announcement ticker and demo sweep do not animate, smooth scrolling becomes instant, and all transition/animation durations collapse to effectively zero.
- The page must work with JavaScript disabled in a degraded but readable form: headline, dial drawn at a fixed readable time, product cards, comparison dials, quotes, specs, and footer all visible in flow. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, descriptive `alt`/aria labels on placeholder artwork, pressed states on toggle chips, and visible keyboard focus states are required.
- Prices are fictional display text only. There is no real cart, checkout, account, search index, or currency conversion behind any control; buttons that would leave the page link to `.example` destinations.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference is a warm paper system with one deep-teal accent that is repainted per colourway (see §3). Use only these measured values for interface chrome, text, borders, and grounds; the drawn watches and placeholder artwork may carry their own hues because they are product imagery, not interface colour. The dark quote section (§8) reuses the ink and paper values, with its card ground and hairlines produced by mixing ink toward paper rather than introducing new hex values.

| Token | Value | Measured role |
|---|---|---|
| Paper | `#f4f1ea` | Page ground for hero, trust strip, comparison, duration, and build sections; text on ink buttons and on the dark section |
| Paper deep | `#ebe6db` | Alternate section ground for the two product rails and the comparison band; selected swatch ground |
| Card | `#fbf9f5` | Raised card ground: setter card, comparison cards, product cards, rail arrow buttons |
| Ink | `#1b1916` | Body text, headings, primary button ground, dark quote-section ground |
| Ink soft | `#4a453d` | Secondary text: ledes, card copy, nav links at rest, spec paragraphs |
| Rule | `#dbd4c6` | Hairline borders on cards, chips, swatches, nav, spec columns, and section dividers |
| Accent | `#0e6f88` | Deep teal accent at rest: eyebrows, selected chip ground, cue squares, focus outlines, hover borders, verdict and spec headings, range-slider accent |

No other interface colour: the negative verdict in the comparison is a muted rust described in words and mixed from ink, star ratings and sold-out badges reuse ink/paper, and validation states do not appear on this page. Focus is a 2px accent outline offset 4px on nav links and equivalently visible elsewhere.

### Type character

Two sans-serif voices, distinguished by character rather than by name. Substitute system stacks that preserve each character; do not load webfonts.

1. **Display voice** — a geometric sans with near-circular letterforms, even stroke weight, and a friendly engineered feel, used semibold (600) for the `h1`, section `h2`s, the footer sign-off line, verdict lines, and the teaser heading. Fallback stack: `"Futura", "Century Gothic", "Avenir Next", "Segoe UI", Helvetica, Arial, sans-serif`. Letter-spacing is 0, headings are never uppercase, and the `h1` uses pretty text wrapping while `h2`s use balanced wrapping.
2. **Body/UI voice** — a humanist sans with open apertures and a generous x-height, used for ledes, paragraphs, buttons, chips, nav, prices' labels, and quotes. Fallback stack: `"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif`. The price figure itself is set in the display voice, semibold, with tabular numerals wherever a readout or timer value appears.

### Type scale (measured steps)

Sizes are tokenised and step down at two widths; preserve the steps rather than fluid-scaling between them.

- Base body: 20px/1.55, dropping to 18px at ≤1099px and 17px at ≤479px. Small text (card copy, spec copy, duration captions) 17px/1.5, 16px at ≤640px. Caption/micro text 14px/1.45 and 12px; the 12px micro style is semibold, uppercase, letter-spacing 0.07em, used for duration step labels and quote attributions.
- `h1`: 44px/1.08, then 34px/1.12 at ≤1099px, 30px/1.14 at ≤479px, weight 600.
- `h2`: 34px/1.15, then 27px, then 24px, weight 600. `h3`: 19px, then 18px, then 17px, weight 500 in the body voice.
- Lede: 23px/1.5, then 20px, then 19px, ink-soft, maximum measure about 60 characters.
- Eyebrow: 13px, semibold, letter-spacing 0.07em, uppercase in effect, accent coloured. The hero eyebrow is the exception: 17px (16px, then 15px), weight 500, sentence case, muted ink.
- UI text (buttons, chips, nav links, card notes): 15px, weight 500; 17px at ≤479px so touch targets stay legible. Price figure: 20px, then 18px, display voice semibold. Quote text: 22px/1.4, 19px at ≤640px, regular weight in the body voice. Verdict lines about 1.28rem in the display voice, semibold. Footer sign-off: fluid between roughly 1.3rem and 2rem in the display voice.

### Shape and spacing tokens

Content column maximum 1240px, centred, with side padding `clamp(1.25rem, 4vw, 3rem)`. Section vertical padding is a large token of 4.5rem, dropping to 3rem at ≤860px; the spacing scale runs 0.5 / 1 / 1.5 / 2 / 3 / 4.5rem. Corners are soft throughout: pill buttons, chips, and swatches at 100px radius; setter card 20px; product and also-ran cards 22px; comparison cards, teaser, and scene images 24px; the wide photo band 26px; quote cards and quote photo 18px; swatch colour squares and focus outlines 4px; cue squares 1px. The only shadows are the product-card hover lift, the rail arrow buttons, and a soft drop shadow under the drawn watch case.

## §2 Announcement bar, header, and navigation

A slim announcement bar sits above the header on a tinted ground with centred, small, uppercase-leaning promo text. It is a rotating ticker: messages cross-fade on a 4000ms interval with a 500ms linear opacity transition, and the bar's text track also runs a slow 60000ms linear marquee loop (see §8A). Invent two or three fictional messages in the same spirit, for example a free tote-and-cap gift with any watch and a free-shipping threshold; never reproduce a real promotion. With reduced motion or no JavaScript, show the first message statically.

The header is a conventional store header on the paper ground: wordmark logo left (inline SVG/text "wedge" in lowercase, semibold, tight letter-spacing, with a small wedge/sector mark whose fill transitions to the accent over 500ms on hover), a centred/left nav, and utility actions right — account, search, and cart with a fictional item count and total (for example "Cart (0)"). Nav items, preserving the reference structure with fictional labels: "Wedge 32", "Wedge 37", "Bundles", "Straps", "About". Each of the two model links may carry a small muted sub-label under its name (for example "ages 4+" and "dual-time") at caption size; plain links align to the same baseline. Nav links are ink-soft at rest with a transparent 1.5px bottom border; on hover the text darkens to ink and the border takes the accent colour. There is no dropdown menu, mega-menu, or sticky shrink behaviour to replicate on this page beyond the header simply remaining at the top of the document flow; do not invent one. Search and account are inert `.example` links; do not build a search overlay, predictive results, login form, or cart drawer — none of that behaviour is part of this homepage specification. On narrow screens the nav wraps to a second row and scrolls horizontally without a visible scrollbar, sub-labels hide, and the cart action stays reachable; there is no hamburger panel in the reference composition to copy, so keep every link reachable by that horizontal scroll instead.

## §3 Hero — live dial, colourway switcher, and stretch setter

The hero is the product demonstration and the first screen. Desktop layout is a two-column grid (copy about 1.03fr, dial about 0.97fr, gap `clamp(2rem, 5vw, 4.5rem)`), vertically centred, inside the 1240px column, with the copy stacked as named rows: eyebrow, headline, lede, call-to-action, cue list, setter card. The dial column is nudged up slightly and the colourway switcher below it nudged down, so the watch visually centres against the copy block.

Copy column, top to bottom:

- Eyebrow in the hero style: a short category line such as "A first watch that teaches time".
- `h1`, fictional but structurally equivalent — a two-beat statement about children and duration, for example "Nobody is born knowing how long a quarter of an hour is." The headline is deliberately excluded from the scroll-reveal system so it paints immediately; never fade it in.
- Lede: one or two sentences explaining the bezel ritual — turn the ring so the start of the coloured sector lines up with the minute hand, and the watch answers "how much longer?" from then on.
- Call-to-action row: a large pill primary button "Shop Wedge 32" with a muted fictional price suffix inside the button (for example "$95"), linking to `https://shop.wedge.example/collections/wedge-32`, plus optionally a quiet underlined text link beside it. The button lifts 2px and deepens toward the accent-ink on hover over 250ms.
- Cue list: four short specification cues in a wrapping row at caption size, each prefixed by a 5px accent square — for example a hard crystal, water resistance, luminous dial paint, and a quartz movement, all phrased generically with invented figures.
- Setter card (card ground, rule border, 20px radius, padding 1.5rem, max-width about 30rem): a semibold label such as "Try it — set a stretch and watch closely", a wrapping row of four duration chips (5 / 10 / 15 / 30 min, pill outline chips, minimum height 44px, `aria-pressed` toggling, the 15-minute chip selected by default), a readout line at small size with tabular numerals and a reserved minimum height so the card never jumps, and an accent pill button "Run a stretch" with a muted "fast demo" suffix. Selecting a chip arms that duration on the dial; pressing the button runs the compressed sweep (§8A). The readout narrates state in fictional words — idle invitation, running remainder, finished message — with the key number emphasised in the accent colour.

Dial column: a large inline-SVG watch (case, strap, bezel, dial, hour sector wedge, hour/minute/second hands, numerals and minute ticks) drawn entirely in code, maximum width about 470px, with a soft drop shadow under the case. It shows the visitor's real local time on load and keeps time. The hour is rendered as a coloured sector spanning that hour's wedge of the dial, so the hour hand is always visibly "inside" its hour; the bezel carries marked stretch lengths (5, 10, 15, 30) that rotate to align with the minute hand when a stretch is armed. Beneath the dial, a centred wrapping row of four colourway swatch pills (Lagoon, Midnight, Raspberry, Moonlight), each with a small rounded colour square, minimum height 44px; the selected swatch gets an ink border and deep-paper ground. Choosing a colourway repaints the drawn watch AND the page accent tokens (accent, soft accent, accent-ink, accent-text) so eyebrows, chips, cues, and hovers across the whole page follow the watch; the section ground and eyebrow colours cross-fade over 600ms/500ms respectively rather than snapping. Colourway hues in the artwork are placeholder product colour — a pale blue-green, a deep blue, a saturated pink, a pale luminous green — described, not sampled from any real product.

Scroll reveal applies to the eyebrow, lede, and setter card only (not the headline, not the dial): they start at opacity 0, translated down 18px, and transition to place over 700ms on the shared ease when 12% visible with a −8% bottom root margin, once only. With reduced motion or no IntersectionObserver support they are simply visible.

## §4 Trust strip

Directly under the hero, a compact trust strip on the paper ground with three items in a row (wrapping on narrow screens), each an inline-SVG icon plus a two-line label — a bold-ish first line and a muted qualifier. Fictional equivalents preserving the structure: "30-day returns / any reason", "2-year warranty / movement and build", "Ages 4 and up / no reading needed". Keep it quiet: no badges, no star ratings, no press logos, and no marquee in this strip.

## §5 Product rail — the small first watch

A deep-paper section. Header block: accent eyebrow with a fictional from-price (for example "Premium kids' watch · from $95"), an `h2` naming the small model and its case size with invented figures (for example "Wedge 32. 32mm, a first watch for a small wrist."), and a short spec paragraph under it. Below, a full-bleed horizontal rail of product cards: grid flowing in columns, each column `clamp(240px, 68vw, one quarter of the 1240px column)`, gap 1.5rem, scroll-snapping (proximity), hidden scrollbar, side padding aligned to the content column so the first card lines up with the header text, and generous bottom padding so hover lifts never clip.

Exactly four cards, one per colourway. Each card: card ground, rule border, 22px radius, overflow hidden; a square placeholder product image on a near-white ground (drawn watch, colourway-tinted, `object-fit: contain`); model-plus-colourway name as `h3`; a price/value line in the display voice; and a muted note line. In the reference the small range is sold out, so preserve that state fictionally: each card shows a "Sold out" note instead of a price, and the card still links to `https://shop.wedge.example/products/wedge-32-<colourway>`. On hover the whole card lifts 5px with a deep soft shadow over 300ms. The `h2` and cards participate in the 700ms scroll reveal.

Rail arrow buttons: two 44px circular card-ground buttons with rule border and soft shadow, positioned above the rail's top-right, shown only when the rail actually overflows its container and the device can hover; hidden at ≤720px and on touch. Hover scales them to 1.06 with a deeper shadow over 250ms; disabled at the scroll ends at 0.28 opacity. Clicking pages the rail by one step with native smooth scrolling (instant under reduced motion); the smooth-scroll duration itself is browser-controlled and not recorded. Buttons disable/enable in sync with scroll position, and focus is handed to the sibling arrow if the focused one becomes disabled.

## §6 Product rail — the larger dual-time model

A second deep-paper section joined directly to the first (no extra top padding), same header and rail mechanics. Eyebrow with a higher fictional from-price (for example "The grown-up one · from $210"), `h2` for the larger model with its dual-time feature, and a denser spec paragraph (case material over a metal core, dual-time movement, crystal thickness, rotating timer bezel with luminous marks, screw-down crown and case back, water resistance — all generic wording with invented figures). Four cards again — for example Ink, Stone, Moonlight, and a limited "Studio Edition" — but this range is in stock: each card shows a fictional price (two at the base price, two higher) instead of a sold-out note. Same hover lift, reveal, arrows, and `.example` product links. Under the rail, a small spec footnote paragraph (15px, 13.5px on small screens, muted, maximum about 64 characters) may summarise sizing or strap fit.

## §7 Dial comparison and duration story

### Comparison

On the deep-paper ground (continuing the joined section flow): eyebrow such as "The dial idea", an `h2` making the between-the-numbers argument in fictional words, and a lede explaining that a conventional hour hand spends most of the hour between two numerals, which is exactly where a child gets stuck. Below, a two-column grid (gap 2rem) of comparison cards — card ground, rule border, 24px radius, padding 2rem/1.5rem — each holding a smaller drawn dial (max about 320px), a caption heading ("Conventional dial" / "Wedge dial"), a paragraph, and a verdict line in the display voice separated by a top hairline: the conventional verdict in muted rust (a child's uncertain answer, invented), the Wedge verdict in the accent (a confident exact answer, invented). Both dials show the same time and update together. The dial stages use a grab/grabbing cursor, signalling they can be dragged; dragging scrubs the shared time. Under the grid, a control row: a muted "Move the time" label, a range slider (flexible width, max about 340px, accent-coloured) spanning a full 12-hour cycle in one-minute steps, and a tabular-numeral output showing the current time (for example "2:38", the default position). Moving the slider updates both dials and both verdicts' implied reading immediately; no timed transition is recorded for scrubbing. A centred muted footnote line may sit under the control. Reveal applies to the heading, lede, and cards.

### Scene and duration strip

A two-column scene block (image left, copy right, gap `clamp(2rem, 4vw, 3.5rem)`, centred): a 4:5 placeholder lifestyle image in a 24px-radius frame (drawn scene, no real people — for example a car-seat-and-window illustration with a watch on a wrist rendered abstractly), and copy with an eyebrow, an `h2` quoting a child's halfway remark in invented words, two short paragraphs telling the founding anecdote fictionally, and a muted note separated by a top hairline. Above or below it, a wide 16:9 photo band (26px radius, overflow hidden) with an italic caption overlaid bottom-left on a dark bottom gradient, paper-coloured text, maximum about 34 characters per line. Then the duration strip proper: heading block (eyebrow, `h2` about knowing how much longer, two ledes), and a three-column strip of figures, each a small drawn dial (max about 218px) with a centred caption — an uppercase micro label in the accent ("Set" / "Halfway" / "Done") and a muted explanation of that stage of a 30-minute stretch. A centred muted footnote explains the bezel markings. Reveal applies to heading, ledes, and the three figures. On narrow screens the scene stacks (image becomes 4:3) and the strip becomes one column with large gaps.

## §8 Owner quotes (dark section)

The one dark section: ink ground, paper text. Eyebrow in a lightened accent mix, an `h2` in the spirit of "time confidence — knowing how much longer" in fictional words, and a lede in a muted paper mix explaining that owners keep finding new uses. Below, a three-column grid (gap 1.5rem) of six quote cards: slightly-lighter-than-ink ground mixed from ink and paper, 1px hairline border in the same family, 18px radius, padding 1.5rem; quote text at 22px/1.4 in the body voice; attribution as a 12px uppercase micro line in muted paper. All six quotes and attributions are invented — vary them across the reference's territory without copying any: a parent whose child stopped asking "are we there yet", a gift for a child who struggles with task-switching, an eight-year-old owner timing a five-minute warning, a same-day tell-the-time success, an adult with small wrists, and a parent who got their own after envying the children's. One grid cell may instead be a 4:3 placeholder photo with a bottom-gradient caption, if that balances the grid; keep six cells total. A centred muted footnote states the quotes are individual experiences, not tested results. Reveal applies to heading, lede, and quote cards. Grid steps to two columns at ≤1080px and one column at ≤860px.

## §9 Build specs, bundle, and footer

### Build specs

Paper ground. Eyebrow such as "How it's built", an `h2` about children's watches failing at the part you look through (fictional wording), a lede about scratched crystals, then a four-column spec list with a top hairline and vertical hairlines between columns (no card boxes): each item an accent `h3` and a small muted paragraph. Four invented-but-generic specs preserving the structure: a very hard crystal with a hardness figure, a water-resistance rating with everyday guidance, a screw-down crown explanation, and a quartz movement note (battery, not charging). Do not name any real movement maker or material brand. Columns step to two at ≤1080px (with a mid hairline row) and one stacked list with top hairlines at ≤520px. Reveal applies to heading, lede, and list items.

### Bundle product block

Below the specs, a bundle block headed by an uppercase `h2` in the spirit of "one for you, one for mini-you" (fictional wording), presenting a paired small-plus-large bundle as a single product: placeholder gallery image with a zoom affordance, star rating shown as five drawn stars with a numeric average, fictional bundle price with a "Sale" badge and saving note, quantity stepper (minus / number / plus), stock status line, and a full-width pill add-to-cart button carrying the price. This is display only: the button links to an `.example` product page, quantity stepping may update the displayed number, and no cart drawer, checkout, or payment sheet exists. Beside or below it, two "also" items may appear as horizontal cards (130px thumbnail with multiply blend, text, accent link) and a dashed-border teaser card announcing a future model with a muted note — preserve these if space allows, with invented content; they are secondary to the bundle itself.

### Help, newsletter, and footer

A help row: an FAQ heading with a sub-line ("Your questions, answered" spirit, fictional), a shipping note, and a help contact line with a fictional `hello@wedge.example` mailto. Then the store footer: a newsletter block (heading offering a fictional percentage off a first order, one-line explanation, email input with placeholder, submit arrow button; submitting does nothing or shows an inert subscribed message — no real signup), followed by link columns — main menu (Home, Shop all, Contact), more links (Search, Terms, Shipping and returns, User guide, Privacy choices), and a brand column with a short manifesto paragraph and social icon links (drawn icons, `.example` destinations). A subfooter carries a currency selector button showing a fictional default currency with a chevron (the long country list behind it is not part of this replica; the button may be inert or open a short fictional list), a copyright line with the fictional brand and current year, and a search link. Footer columns stack with hairline accordions on narrow screens if needed, but every link must remain reachable. No payment-badge row, app-store badges, or chat widget.

## §8A Motion Table

Evidence priority: live CDP capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build. One shared ease, `cubic-bezier(0.22, 0.61, 0.36, 1)`, governs nearly every timed transition on the page.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Scroll into view (12% visible, −8% bottom root margin), once | Reveal targets: hero eyebrow/lede/setter, rail headings and cards, comparison heading/lede/cards, duration heading/ledes/figures, quote heading/lede/cards, spec heading/lede/items | Opacity 0 → 1, translateY 18px → 0 | 700ms | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CDP + CSS + JS literal |
| 2 | Page load | Hero headline | No entrance; paints immediately, excluded from reveal | n/a | n/a | n/a | JS literal |
| 3 | Colourway swatch selected | Page sections / eyebrows / logo mark | Accent tokens repaint; section background cross-fades, eyebrow and logo fill follow | 600ms background; 500ms colour/fill | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CDP + CSS |
| 4 | Hover primary / go button | Pill button | translateY 0 → −2px, ground deepens toward accent-ink | 250ms | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CSS |
| 5 | Hover / select duration chip or colourway swatch | Chip / swatch pill | Border, ground, and text colour change; selected chip fills with accent, selected swatch takes ink border on deep paper | 200ms | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CDP + CSS |
| 6 | Hover product card | Card | translateY 0 → −5px, deep soft shadow fades in | 300ms | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CDP + CSS |
| 7 | Hover rail arrow (overflow + hover-capable only) | Circular arrow button | Scale 1 → 1.06, shadow deepens; disabled state opacity 0.28 | 250ms | 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CSS |
| 8 | Click rail arrow | Product rail | Pages by one step, native smooth scroll (instant under reduced motion) | not recorded — browser-controlled | 0ms | browser default | JS literal |
| 9 | "Run a stretch" pressed | Hero dial sector sweep + minute hand | Compressed time: sector fills and hand advances at 190ms per watch-minute (5 min ≈ 950ms, 15 min ≈ 2850ms, 30 min ≈ 5700ms), then the finished sector lingers 2 watch-minutes (≈380ms) before clearing | 190ms per watch-minute | arming beat not recorded | linear sweep (script-driven) | JS literal |
| 10 | Duration chip selected | Hero bezel | Bezel rotates to align the stretch start with the minute hand; short arming beat before the sweep can run | not recorded | not recorded | not recorded | JS behaviour, no literal |
| 11 | Drag comparison dial / move time slider | Both comparison dials + time output | Shared time scrubs immediately, verdicts follow | not recorded — direct manipulation | 0ms | n/a | JS behaviour |
| 12 | Interval / loop, announcement bar | Promo messages + text track | Cross-fade between messages; text track marquees continuously | 500ms fade, 4000ms interval; 60000ms marquee loop | — | linear | CDP + JS literal + CSS class |
| 13 | Hover nav link / quiet link / also-link | Link | Text darkens, bottom border takes accent (nav/quiet) or underline appears (also-link) | not recorded | 0ms | not recorded | CSS state only |
| 14 | Scroll | Page | Smooth scroll behaviour for in-page anchors (auto under reduced motion) | not recorded — browser-controlled | — | browser default | CSS |
| 15 | Load | Press-logo marquee | None rendered on this homepage; do not build one | n/a | n/a | n/a | — |
| 16 | Load | Preloader / intro gate | None exists; the live dial is the intro | n/a | n/a | n/a | — |
| 17 | `prefers-reduced-motion: reduce` | Everything | Reveal targets visible, ticker/sweep still, durations collapse to ~0ms, smooth scroll off | 0.001ms | 0ms | n/a | CSS |

Notes: the dial itself is script-drawn (SVG) and keeps real time; its second hand and the demo sweep are script-driven, hence JS-literal sourced. Stylesheet keyframes belonging to other page types (drawers, popups, shimmer, heartbeats) do not fire on this homepage and must not be added. The 700ms reveal is the page's signature entrance; everything else is a short hover micro-transition or the demo sweep.

## Responsive

Measured breakpoints in the custom stylesheet: max-width 1099px, 1080px, 969px, 860px, 720px, 700px, 640px, 620px, 560px, 520px, and 479px, plus min-width 861px and 721px, a short-landscape variant (601–860px wide and ≤560px tall), hover-none, and reduced-motion queries. The underlying store theme adds its own 480/768/1100px steps for header and footer; align the custom steps above for all content sections.

- **≤1099px:** type tokens step down (h1 34px, h2 27px, body 18px, lede 20px). **≤479px:** second step (h1 30px, h2 24px, body 17px, UI text up to 17px).
- **≤1080px:** quote grid and spec list go from four/three columns to two, with hairlines re-drawn between rows.
- **≤969px:** header wraps; nav becomes a full-width horizontally scrolling row at 0.82rem with sub-labels hidden and no visible scrollbar; cart action stays on the first row.
- **≤860px:** section padding tokens drop 4.5rem → 3rem; hero becomes one column (eyebrow, headline, dial, setter, lede, CTA, cues in reading order — headline first on a phone), dial capped by viewport height (`clamp(200px, 40svh, 320px)`); comparison cards, scene, also-items, and teaser stack; duration strip and quote grid become one column; scene image becomes 4:3.
- **601–860px wide and ≤560px tall (short landscape):** hero returns to two columns with a compact dial (`clamp(170px, 52svh, 215px)`) and tighter setter padding so the demonstration fits one short screen.
- **≤720px / hover-none:** rail arrows never show; rails are swipe/scroll only. **≤700px:** setter becomes a left-aligned column with the go button full-row under the chips and the readout last. **≤640px:** small/caption/quote type steps down; trust strip stacks. **≤620px:** CTA gap and cue list tighten. **≤560px:** dial caps at `clamp(190px, 30svh, 240px)`, setter full width with 1rem padding, colourway switcher becomes a non-wrapping horizontally scrolling row, centred by auto margins on the end swatches. **≤520px:** body 16px, spec list one column with top hairlines, rail gap 0.75rem, also-item thumbnail 96px.
- **Touch:** hover lifts simply do not trigger; chips, swatches, cards, and slider remain fully operable, tap targets at least 44px where specified. **Reduced motion:** final states immediately, per §8A row 17.

Verify at 390×844, 768×1024, 860×500 (short landscape), 1024×768, 1440×900, and 1920×1080.

## What does not exist

- No cookie/consent banner, privacy notice bar, or tracking prompt — excluded deliberately; do not build one.
- No preloader, loading spinner, percentage counter, or intro gate that must be clicked through.
- No hero video, background video, canvas animation, WebGL scene, or particle effect; the hero motion is the drawn dial and its demo sweep.
- No press-logo marquee rendered on this homepage, no carousel or autoplaying slideshow, and no image gallery beyond the bundle's single zoomable placeholder.
- No search overlay, predictive search, account login, cart drawer, checkout, payment sheet, or real currency conversion — those controls are inert `.example` links or display text.
- No review widget, star-rating list, or Q&A module on the homepage beyond the bundle's summary stars and the six quote cards.
- No dropdown or mega-menu, no hamburger panel, no sticky shrinking header, no back-to-top button, no breadcrumb, and no pagination.
- No dark mode or theme toggle; the dark quote section is a fixed section treatment, and the only theme change is the colourway accent repaint.
- No sharp-cornered cards or square buttons in the custom sections; corners follow the §1 radius scale throughout.
- No scroll-triggered parallax, pinned sequences, progress indicators, or counters; the 700ms reveal is the only scroll effect.
- No real names, real products, real prices, real reviews, real addresses, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: announcement ticker, header (logo, nav with sub-labels, account/search/cart), main (hero, trust strip, two rails, comparison, scene/duration, quotes, specs, bundle, help), footer with newsletter and subfooter.
2. Tokens: seven palette values plus colourway accent variables, two font stacks, type and spacing tokens with their breakpoint steps, radius scale, shared ease.
3. Dial component: inline-SVG watch builder (case, strap, bezel with stretch marks, hour sector, hands, numerals, ticks) parameterised by colourway and size; real-time clock; comparison pair and duration trio reuse it at smaller sizes, plain (no case/strap) where specified.
4. Hero: grid areas for desktop, stacked order for mobile, short-landscape variant; colourway switcher repainting dial and page accent tokens; setter chips, readout, and fast-demo sweep at 190ms per watch-minute with the 2-minute linger.
5. Reveal system: IntersectionObserver, threshold 0.12, rootMargin −8% bottom, once-only, headline excluded, reduced-motion/no-observer fallback visible.
6. Rails: full-bleed scroll-snap columns aligned to the content column, overflow-aware arrows with disabled sync and focus hand-off, smooth paging.
7. Comparison slider and dial dragging sharing one time state; verdicts update with it.
8. Dark quote grid, spec hairline columns, bundle block with inert quantity stepper, help/newsletter/footer.
9. Responsive steps and reduced-motion overrides last.

## Verify

- Load at 1440×900: headline paints immediately with no fade; eyebrow, lede, and setter reveal over ~700ms; the dial shows your real local time with the hour hand inside its coloured sector; announcement messages cross-fade every ~4s over a slow 60s marquee. No banner, spinner, or gate appears.
- Pick each colourway swatch: the watch repaints and the page accent (eyebrows, selected chip, cues, hovers) follows with a soft ~500–600ms cross-fade; selected swatch shows ink border on deep paper.
- Select 5 / 10 / 15 / 30 min chips (`aria-pressed` moves, bezel realigns), then run the demo: the sector sweeps in roughly 1s / 2s / 3s / 6s respectively, the readout narrates, and the finished sector lingers briefly before clearing.
- Scroll: each section's heading, lede, and cards/figures/quotes/specs reveal once at ~700ms from 18px below; nothing parallaxes or pins. Rails snap, arrows appear only on overflow with a hover-capable pointer, disable at the ends, and page smoothly; small-range cards read "Sold out", large-range cards show fictional prices; cards lift ~5px on hover.
- Drag the comparison slider (and the dials): both dials and the time output move together across a 12-hour range, verdicts stay opposed — uncertain on the conventional dial, exact on the Wedge dial.
- Resize 390×844 / 768×1024 / 860×500 / 1024×768 / 1920×1080: nav scrolls horizontally under 969px, hero stacks with headline first under 860px, short-landscape hero fits one screen, quote/spec grids step 3→2→1 and 4→2→1, rail arrows vanish on touch/small screens, dial caps by viewport height on phones.
- Keyboard: logo, nav, CTA, chips, swatches, rail arrows and cards, slider, bundle controls, newsletter, footer — visible accent focus throughout; chips and swatches expose pressed state.
- Disable JavaScript: headline, static dial, cards, comparison, quotes, specs, bundle, and footer all readable in flow. Enable reduced motion: no reveal offset, no ticker fade, no sweep animation, instant scrolling.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example` or `mailto:hello@wedge.example`, no real brand/model/price/review/domain appears anywhere, no external assets are requested, and corners follow the radius scale.
