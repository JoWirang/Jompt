---
title: Vellum & Field — Independent Brand Design Studio
sourceUrl: https://www.omse.co/
siteType: Agency & Studio
author: tole
tags: design-studio, branding, portfolio-grid, editorial, agency
---

# Vellum & Field — Independent Brand Design Studio

## Role

You are a front-end developer building a single-page marketing site for a fictional independent brand design studio. Work from this specification only. Every name, person, client, project, place, price, and sentence of copy in this document is invented for the build; use them as written and do not substitute real-world brands, real client work, or stock photography of identifiable people.

## Goal

Recreate the feeling of a confident, editorial studio homepage that behaves less like a brochure and more like a living noticeboard: one very long scrolling page made of stacked, full-bleed tiles — case-study carousels, news notes, job postings, event recaps, and product plugs — sitting under a slim fixed navigation bar, on a pale grey ground, with black text, pill-shaped filter tags, and small flashes of acid yellow, violet, and pink. The visitor should understand within one screen that this studio makes brands, and should keep scrolling because every tile is a different size, colour, and story.

## Rules

- Fictional content only: the studio is "Vellum & Field", based in the invented town of Millbrook. Contact email is hello@vellumfield.example. All links point to .example addresses or in-page anchors.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or age gate of any kind.
- No real logos, no real photography. Every image is a labelled placeholder box (see Media below) with a descriptive caption inside it.
- Colours: use only the seven measured hex values in §1. Do not introduce additional brand colours; tints must come from opacity of those values.
- Type: describe and implement type by character only (see §1). Do not load or name any proprietary typeface.
- Motion: implement only the timings in §8A. Where §8A says "not recorded", do not invent a duration — use an instant state change or the nearest listed timing and note the substitution in a code comment.
- The page is one long scroll. Do not add routing, a cart, search, login, or a CMS.
- Accessibility: every interactive element is reachable by keyboard, focus is visible, carousels expose previous/next buttons with aria-labels, and motion respects prefers-reduced-motion by disabling the pulse and hover fades.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Pale grey ground: #EAEAEA — the page background and the default tile fill; the single most-used colour on the page.
- Black: #000000 — body text, headlines, the logo block, tag borders, and several full-bleed dark tiles.
- White: #FFFFFF — text on dark tiles, card surfaces inside tiles, and the blurred loading panel.
- Acid yellow: #D7FF00 — sparing accent: a highlighted tag, a price flash, an underline sweep.
- Violet: #9D6EFF — accent tile background and link hover state.
- Pink: #FE6FC3 — accent tile background and small badges.
- Pale lilac: #D3ABF3 — soft tile background behind event and reading content.

Type character: a single grotesque sans family throughout — neutral, slightly condensed, tight letter-spacing on large sizes, generous line-height (about 1.2) on navigation rows. Headlines are sentence case, never all-caps, set large and tight (roughly 3.2rem on desktop, scaling with viewport width on the hero). Body copy sits around 1.125rem–1.25rem. Navigation and tag labels are small, bold, and compact (about 0.875rem–1rem). Numbers in the season index use tabular figures so columns of years align. There is no serif, no display face, and no italic except inside quoted article titles.

Shape language: tiles are square-cornered and edge-to-edge; only small elements are rounded — filter tags and buttons use a large pill radius (fully rounded ends, about 9999px), cards inside tiles use about 0.75rem–1rem radius, and the circular rotating badge is a perfect circle (50% radius). Borders are 1px black or absent; separation between tiles comes from the pale grey ground showing through as a thin gutter (about 0.75rem–1.5rem of padding around the tile stack, increasing at larger breakpoints).

## §2 Fixed navigation bar

A slim fixed bar, about 2.5rem tall, pinned to the top, transparent over the page ground, with pointer events only on its interactive children so the tiles beneath remain clickable in the gaps. Left: a compact black logo block (a labelled placeholder box, roughly square, containing the wordmark "V&F" in white) beside the studio name in bold. Centre-left: four text links — News, Work, Info, Shop — each in a column-width cell, bold, small. Right: a season index — a vertical stack of tabular-figure labels ("autumn 2026", "summer 2026", "spring 2026", "winter 2026", "autumn 2025") that acts as an archive filter; the active season is full opacity, the others sit at reduced opacity and fade on hover (see §8A). On mobile the bar compresses: logo left, two links visible, season index collapsed to the current season only. The bar never gains a background or shadow on scroll; it simply floats over the tiles.

## §3 Hero tile

The first tile fills most of the viewport height below the nav. It is a case-study carousel for a fictional client, "Bramble & Rye", a bakery chain: a full-bleed placeholder image area (labelled "Hero image — bakery storefront, morning light") with a white card overlapping its lower-left corner carrying the headline "We create meaningful brands that help businesses connect with their customers." in large tight type, followed by a one-line subhead, "Vellum & Field is an independent design studio in Millbrook." and an underlined link, "View the work here". The left and right halves of the image area are invisible previous/next click zones with west-resize and east-resize cursors respectively; small "View slide 1 / View slide 2 / View slide 3" indicators sit at the bottom edge. Slides cross-fade (timing in §8A). A circular rotating badge overlaps the tile's top-right corner: a black disc with white circular text reading "Independent since 2016 • Millbrook •" and a small arrow in the centre, rotating continuously (timing in §8A).

## §4 Filter tag row

Directly under the hero, a horizontally scrollable row of pill-shaped filter tags, each about 2.5rem tall, white fill, 1px black border, bold small label, generous horizontal padding: All, Branding, Naming, Packaging, Digital, Campaigns, Events, Jobs, Shop. One tag at a time is active (black fill, white text). Hovering a tag shifts its background colour (timing in §8A). When a filter other than All is active, a "Close" pill appears at the end of the row to clear it. Filtering re-flows the tile stack below with an opacity fade on tiles entering and leaving; tiles that do not match are removed from layout, not merely dimmed. The row never wraps; on mobile it scrolls sideways with the scrollbar hidden.

## §5 The tile stack (core of the page)

Below the filter row, the rest of the page is a single column of full-width tiles separated by thin pale-grey gutters, in this order. Each tile is a self-contained story with its own background from the §1 palette; heights vary deliberately so the scroll rhythm never becomes monotonous.

1. **Case study — "Kestrel Coffee" (black tile).** White headline: "From naming to visual identity, built from the ground up." Two-column layout: text left (three short paragraphs about naming a fictional coffee roaster, ending with an underlined link "Read about our work for Kestrel"), a two-image placeholder carousel right with west/east click zones and slide indicators.
2. **News note — book plug (pale lilac tile).** Headline: "Our new book, 'Form & Feeling', is out now." Body explains, in invented copy, that the book explores how the identities of well-known organisations are constructed, and how form carries meaning. A placeholder box labelled "Book cover — lilac jacket, black type" sits right; an acid-yellow pill button reads "Buy a copy here — £24".
3. **Article teaser (white tile).** Kicker "Opinion". Headline: "Social media is failing our youth." Two paragraphs of invented argument about addictive algorithms and rising anxiety, ending "Read the full article here". A pink badge in the corner reads "5 min read".
4. **Job posting (acid yellow tile).** Headline: "We are searching for a Designer to join our team in Millbrook on a full-time basis." Body: studio description ("a converted print works with work from home Fridays"), salary line ("Salary will be based on experience, £34,000–£42,000"), and four bullet qualities: collaboration comes naturally to you; you value diverse perspectives; you approach challenges with enthusiasm and a solutions-first mindset; you leave no stone unturned. Black pill button: "Apply by email" linking to jobs@vellumfield.example.
5. **Case study — "Northbeam Boards" (violet tile).** White text. Headline: "Their ambition is to transform the role of brand from a marketing function to a boardroom one." Body about visualising impact when most of the work exists behind closed doors, plus a brand-refresh note. Placeholder carousel below the text, full width.
6. **Event recap (pale grey tile, white inner card).** Headline: "Thanks to everyone who came to the Millbrook Design Social." Body: a guest lecturer ran a branding workshop for students on regenerative food systems; the studio first rebranded the conference in 2023. Placeholder box labelled "Event photo — workshop tables, sticky notes".
7. **Campaign tile (pink tile).** Headline: "When branding becomes activism." Body about building community in a way that feels authentic, and expanding impact beyond a launch. Underlined link: "Read the full story".
8. **Shop plug (white tile).** Headline: "Field Notes, our own coffee brand, is back." Three product placeholder boxes in a row, each with a name and fictional price: "House Blend 250g — £11", "Single Origin 250g — £14", "Studio Mug — £18". Each has a small pill button "Add to basket" (non-functional; clicking shows a brief "Added" state).
9. **Talk announcement (black tile).** Headline: "Is creativity dead or alive?" Body: "Mara Ellison will join the stage with others to discuss what the future holds for independent studios. Time is running out — final tickets." Acid-yellow pill: "Book a seat — £15".
10. **Reading list (pale lilac tile).** Headline: "What we are reading this season." A list of four invented article titles, each row a full-width link with a tabular-figure date on the right; hovering a row fades its date and arrow (see §8A).

Tiles 1, 5, and the hero share the carousel pattern; the rest are static. Every tile headline is sentence case, large, tight. Every tile ends with exactly one clear action: an underlined link or a pill button, never both.

## §6 Info and footer tile

The final tile is black with white text and closes the page. Left column: "Vellum & Field, Unit 4, Print Works Yard, Millbrook" and hello@vellumfield.example. Middle column: the four nav links repeated (News, Work, Info, Shop) as a vertical list with hover fades. Right column: social links as plain underlined text — Instagram, LinkedIn — pointing to .example addresses, plus a small line "© 2026 Vellum & Field. All projects shown are fictional." A large wordmark, "Vellum & Field", spans the full width at the very bottom in oversized tight type, cropped slightly by the tile edge. There is no newsletter form, no map, and no back-to-top button.

## §7 Media and placeholder treatment

Every image is a placeholder box: a flat fill from the §1 palette (or a subtle two-stop gradient between two palette colours), a dashed 1px inner border, and a centred caption in small bold type describing the intended image, for example "Placeholder — packaging lineup on grey". Carousel slides are three placeholder boxes with different fills and captions. While a tile's media is "loading", show the skeleton state described in §8A: a black or pale block gently pulsing in opacity. The hero initially shows a blurred white panel that sharpens once loaded; implement this as a blur filter transitioning to none on load (timing not recorded — see §8A). No placeholder may contain a real logo, a real face, or readable real-world text beyond its caption.

## §8A Motion Table

Timings below are measured values, reconciled in this order of trust: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration. Excluded from the genuine motion count, and not to be replicated as content motion: the infinite opacity pulse on loading/skeleton blocks (2000ms, cubic-bezier(0.4, 0, 0.6, 1) at the midpoint) and a set of near-zero-duration opacity transitions (under 1ms) produced by the season index settling — both are loading/settling artefacts, listed here only so they are not mistaken for designed motion. The skeleton pulse may be kept solely as a loading indicator.

| Element | Trigger | Effect | Duration | Easing |
|---|---|---|---|---|
| Season index labels (nav) | Hover / active change | Opacity fade between full and reduced | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Nav and footer links | Hover | Opacity to 50% | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Underlined text links | Hover | Opacity / underline fade | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Filter tags | Hover / active toggle | Background-colour shift | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Tile media blocks | Filter change / load | Opacity cross-fade, background-colour shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Logo block | Hover | Background-colour shift | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Reading-list rows | Hover | Date and arrow opacity fade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Carousel slides | Click zone / indicator | Slide cross-fade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Rotating badge | Continuous | Full 360° rotation, infinite | 1000ms per revolution in the measured stylesheet spin keyframe; if that feels frantic, slow it and note the change — do not claim the slower value was measured | linear |
| Hero blurred panel | Page load | Blur to sharp | not recorded | not recorded |
| Tile stack re-flow on filter | Filter tag click | Tiles fade in/out and re-stack | 300ms opacity (measured); layout shift timing not recorded | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll-triggered tile entrances | Scroll into view | Any rise/fade entrance | not recorded — implement tiles as already visible; do not invent an entrance | not recorded |
| Page transition on nav click | Click | Any overlay or fade between pages | not recorded (single page build; anchors only) | not recorded |

General transition defaults measured in the stylesheet, for any element not listed above: 150ms duration with cubic-bezier(0.4, 0, 0.2, 1); longer variants of 200ms, 300ms, and 500ms exist for colour and opacity changes. A spring-like ease-out (cubic-bezier(0, 0, 0.2, 1)) is used for elements settling into place. No bounce, elastic, or overshoot easing was observed in genuine content motion.

## Responsive

Verified at two viewports: desktop 1440×900 and mobile 390×844; both rendered the full tile stack with genuine motion. Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px (min-width). Behaviour: below 768px the hero tile is about 60% of viewport height, tiles stack in one column with two-column tile interiors collapsing to one, the filter row scrolls horizontally, the season index collapses to the current season, and headline sizes step down (hero about 1.875rem–2.25rem). At 1024px and above, tile gutter padding grows, two-column interiors open up, and the hero approaches full viewport height. At 1280px and above, gutters grow again. Hover-only effects (opacity fades) apply only on devices that support hover; on touch, taps trigger the same state changes without the hover pre-state. Intermediate widths between the two verified viewports were not individually captured; the breakpoint behaviour above is from the measured stylesheet, not from per-width visual checks.

## What does not exist

- No cookie or consent banner, and no privacy pop-up.
- No search, login, account, cart drawer, or checkout (shop buttons are decorative).
- No newsletter signup form, chat widget, or back-to-top button.
- No separate pages in this build: News, Work, Info, and Shop are in-page anchors to the relevant tiles.
- No video, audio, canvas, or WebGL scenes; motion is CSS transitions and one rotating badge only.
- No testimonials carousel, client logo wall, awards strip, or statistics counters.
- No dark-mode toggle; the pale grey ground is permanent.

## Build

Build a single static page (one HTML file with embedded CSS and a small script, or a minimal component setup — either is fine). Structure: fixed nav, hero carousel tile, filter tag row, tile stack (ten tiles as specified), footer tile. Implement carousels with click zones plus real buttons for keyboard users; implement filtering by toggling tile visibility with the §8A opacity timing; implement the season index as buttons that set the active season and fade the others. Use only the seven §1 hex values. Placeholder boxes carry their captions as visible text. Keep the script small: carousel index state, filter state, season state, and the loading skeleton removal are the only behaviours needed.

## Verify

- Page ground is #EAEAEA; no colour outside the seven §1 values appears anywhere.
- Nav is fixed, slim, transparent, with News / Work / Info / Shop and the season index; hover fades run at 300ms.
- Hero carousel advances via both click zones and keyboard buttons; cursors show west/east resize over the halves.
- Filter tags toggle active state at 200ms background timing, re-flow the stack, and the Close pill clears the filter.
- All ten tiles present in order, each with one action, fictional copy, and labelled placeholder media.
- Footer tile closes the page with contact details, repeated nav, and the oversized cropped wordmark.
- No cookie banner, no real brand names, no real photography, all emails and links on .example.
- At 390×844 the stack is single-column, the filter row scrolls sideways, and nothing overlaps the nav.
- With prefers-reduced-motion, pulse and hover fades are disabled and content is fully visible.
