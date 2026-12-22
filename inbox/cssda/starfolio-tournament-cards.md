---
title: Starfolio Tournament Cards
sourceUrl: https://goalcard.me/
siteType: Sports
author: tole
tags: sports, trading-cards, collection, dark, carousel
---

# Starfolio Tournament Cards

## Role

You are a front-end developer building a single-page interactive collection site for fictional tournament trading cards. Work only from this specification. Every player, squad, tournament, award, and line of copy named here is invented for the build; do not substitute real athletes, real teams, real competitions, or real artwork. Where a card face, portrait, badge, or award seal would appear, render a clearly labelled placeholder box with the fictional name printed inside it, so the layout, proportions, and motion can be judged without any external media.

## Goal

Recreate the feeling of a dark, gallery-like card collection: a slim header with search and filters, a large hero carousel that fans oversized player cards across a stage, then a long browsable collection grouped by squad, with a detail overlay for opening one card at a time. The page should feel quiet and museum-like — near-black background, one warm gold accent, small precise labels — while the cards themselves carry all the colour and energy through their placeholder art. A visitor should be able to search by name, filter by playing position, switch the interface language label, step through the hero cards with arrows or keyboard, scroll the full collection, and open any card into a focused detail view with previous/next navigation and a share affordance.

## Rules

- Build one self-contained page; no account, checkout, or form submission exists anywhere in it.
- Use only the seven measured colours listed in §1. Do not introduce additional hex values; derive tints by opacity over the listed colours if needed.
- Describe type by character only: a grotesque sans with variable width for display, the same family at small sizes for interface labels, and a monospace for counters and card codes. Do not name or load a proprietary font.
- All media are labelled placeholder boxes: card faces, portraits, squad crests, and award seals. Each placeholder states what it stands for, for example "Card art — fictional forward, gold foil".
- Links that leave the page use `.example` addresses only, for example `https://starfolio.example/awards` and `hello@starfolio.example`.
- No cookie banner, consent dialog, newsletter modal, or pop-up of any kind.
- Respect `prefers-reduced-motion`: entrance and sweep effects become static, hover scaling is removed, and carousel changes become instant.
- Keep every interactive control keyboard reachable with a visible gold focus outline, offset from the control.
- Motion timings come only from the §8A Motion Table. Where the table says "not recorded", use an instant change rather than inventing a duration.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum:

- Page background, near-black violet-grey: `#0E0E12`
- Raised panel / card tray: `#15151A`
- Primary text, soft off-white: `#F2F2F6`
- Accent gold, used for links, focus rings, active states, and foil details: `#E8B84B`
- Muted label grey: `#8A8F98`
- Hairline border grey: `#2A2A33`
- Secondary text, pale lavender-grey: `#B4B4C0`

The background stays flat `#0E0E12` from header to footer; depth comes from `#15151A` panels and `#2A2A33` hairlines, never from gradients across the page. Gold is rationed: the wordmark dot, active filter text, hover borders, focus outlines, the hero counter, and thin rules under section titles. Body copy sits in `#B4B4C0`, small metadata in `#8A8F98`, and only headings and card names reach full `#F2F2F6`.

Type character: a sturdy grotesque sans, slightly condensed at display sizes, with tight line-height. The hero headline is bold, fluid between roughly 26px and 36px, line-height about 1.08, broken over two lines. Section titles are bold at about 17–21px. Card names are semibold near 12.5px; position and age metadata are medium 12.5px in muted grey; micro-labels (counters, eyebrow text, card codes) drop to 9–10.5px, semibold, with slight letter-spacing, and counters use a monospace so digits do not jitter as numbers change. Supporting paragraphs are regular 13.5–15px with generous 1.5–1.6 line-height. Corners are almost square: 4px radius on buttons, inputs, and chips; fully round (999px) only on pill counters; circular only on award seals. Borders are 1px hairlines throughout.

## Header and controls

A slim sticky-feeling header bar sits at the top on the page background, separated from the hero by a hairline. Left: the fictional wordmark "Starfolio" in bold off-white with a gold full stop. Centre-left: a search field with a magnifier glyph, placeholder text inviting a player search, dark panel fill, hairline border, 4px radius; the placeholder text is muted grey, typed text is off-white. Right: two compact dropdown buttons — "Filters" with a small downward chevron, and a language selector showing a short code such as "EN" with a chevron. Both are dark chips with hairline borders; on hover or focus their border and text warm toward gold over 120ms. Opening Filters reveals a small popover panel listing playing positions (Goalkeeper, Defender, Midfielder, Forward, Winger) as selectable rows with a gold tick on the active row; opening the language selector reveals a short list of language names with a note beside each. Only one popover is open at a time; clicking outside, pressing Escape, or choosing an item closes it. On narrow screens the header compresses: wordmark left, search shrinks, and a three-bar menu button appears at the right; its bars rotate into an X when the menu is open (timing not recorded — make it instant or use the 120ms control timing). A small counter near the controls reports how many cards match the current search and filters, in monospace muted text.

## Hero carousel

Below the header, a full-width hero stage, taller than the fold's lower half on desktop. An eyebrow line in micro-label style reads "Collection highlight" in muted grey with a gold tick. The two-line headline, in the fictional voice of the collection, reads along the lines of "The stars of the Meridian Cup, / one card at a time." A short supporting paragraph in secondary grey explains that every squad's standout players have been drawn as collectible cards. The centrepiece is a horizontal track of oversized portrait-format cards, roughly trading-card proportion, fanned so the active card stands upright and largest in the middle while neighbours step down in scale and opacity toward both edges, partially clipped by the stage. Each card is a labelled placeholder: squad crest placeholder top-left, large portrait placeholder, fictional player name, age and position line, and a thin gold foil rule. Under the track: the active player's name in bold, a one-line description (squad, position, card number), and a monospace counter such as "04 / 48". Round previous/next arrow buttons flank the track at mid-height, dark chips with hairline borders and chevron glyphs, warming to gold on hover. Two text actions sit below: "View the squad" and "Open card page", the first as a gold-outlined chip, the second as a quiet text link. A small "scroll" hint with a downward arrow rests at the bottom of the stage. Stepping the carousel slides and rescales the fan with the springy 380ms transform from §8A while the outgoing and incoming names cross-fade at 260ms; the first reveal of the hero card on load uses the slower 780ms rise with a 90ms delay. Left and right arrow keys step the carousel when focus is not in a text field and no overlay is open.

## Collection index

The main body is the full collection, introduced by a section title such as "The complete collection" and a subtitle counting squads and players in muted text, for example "12 squads · 48 players". Cards are grouped under squad headings: each squad block opens with a crest placeholder, the fictional squad name in bold, and a hairline rule running to the right edge. Inside, cards sit in a responsive grid — several columns on desktop, two on small phones — each cell a portrait placeholder card with the player's name, age, and position beneath or overlaid at its foot, and a monospace card code in a corner. Cards rest flat on the page background with a hairline border; hovering lifts the border to gold and brightens the name over 120ms, with no shadow bloom. As the grid scrolls into view, cards fade in with the 260ms opacity entrance, staggered by 55ms per card up to a cap of six steps, so a row ripples rather than popping. When search or position filters exclude everything, the grid is replaced by an empty state: a short heading ("No cards match that search"), one explanatory sentence, and two actions — "Search all squads" and "Clear filters" — the latter resetting search and position together. A slim results line above the grid restates the active filter chips, each chip removable with a small ×.

## Card detail overlay

Choosing any card — from the hero or the grid — opens a full-screen detail overlay on the near-black background. Top bar: a "← Collection" back link on the left, the card's fictional code (for example "card / m-04") in monospace muted text in the centre, and a close × at the right. The body centres one large card placeholder, bigger than the hero version, with a hint beneath it suggesting the card can be turned over; a "flip" toggle switches the placeholder between front (portrait side) and back (statistics side: fictional attributes listed as label/value rows in monospace). Beside or below the card: the player's full fictional name as the heading, a line giving squad and position, and a short invented biography paragraph in secondary grey. A share row offers a "Copy link" button and a short pre-written share message in a bordered box; copying shows a brief confirmation label. At the foot, previous and next player names act as large text links with arrows ("← Previous name" and "Next name →"), stepping through the collection without closing the overlay. Escape or the back link returns to the collection at the previous scroll position. The overlay content enters with the 260ms fade-and-rise entrance (opacity plus an 8px upward settle); the card flip timing itself is not recorded, so make the flip a simple instant swap or a plain fade using the 200ms opacity timing — do not invent a 3D flip duration.

## Awards strip and footer

Above the footer, a centred strip of circular award-seal placeholders, each about 80px across on desktop, labelled inside with a fictional honour such as "Site of the Day — fictional". Seals sit in a wrapping row with generous gaps; on small screens they become a two-column grid of 64px circles. Hovering a seal scales it to 1.08 over 250ms with the standard enter easing; reduced-motion removes the scale. Each seal is a link to a `.example` address. The footer is quiet: a hairline top border, a line crediting the fictional maker ("Created by the Starfolio studio"), the wordmark with the year, and two small links — a profile link and an email link (`hello@starfolio.example`) — plus a circular back-to-top button with an upward arrow at the right. Footer text is muted grey at 12–13px; links warm to gold on hover over 120ms.

## §8A Motion Table

Timings below are reconciled from rendered capture first, then measured styles, then script literals. Skeleton shimmer placeholders seen during loading are loading artifacts and are excluded from the genuine motion design; do not build a shimmering skeleton as a feature. Consent or banner motion does not exist on this page.

| Trigger | Element | Effect | Duration | Easing | Delay / stagger |
| --- | --- | --- | --- | --- | --- |
| Page load, first reveal | Hero card | Rise and settle into place (translate/scale) | 780ms | cubic-bezier(0.34, 1.2, 0.64, 1) | 90ms delay |
| Page load | Hero text block | Opacity fade-in | 640ms | cubic-bezier(0.16, 0.84, 0.24, 1) | 90ms delay on the paired element |
| Carousel step (arrows, keys, swipe) | Card fan track | Slide, rescale, and re-fan cards | 380ms | cubic-bezier(0.34, 1.2, 0.64, 1) | Staggered 55ms steps between cards, capped at 6 |
| Carousel step | Player name / description | Cross-fade opacity | 260ms | cubic-bezier(0.16, 0.84, 0.24, 1) | — |
| Scroll into view | Collection grid cards | Opacity fade-in | 260ms | cubic-bezier(0.16, 0.84, 0.24, 1) | 55ms stagger, capped at 6; observed delays cluster at 120/240/360ms per row group |
| Overlay open | Detail panel content | Fade in while rising 8px | 260ms | cubic-bezier(0.16, 0.84, 0.24, 1) | — |
| Popover / menu open | Filter and language panels | Opacity fade | 200ms | cubic-bezier(0.16, 0.84, 0.24, 1) | — |
| Hover / focus | Buttons, chips, card borders, links | Border-colour and text-colour warm to gold | 120ms | linear, or cubic-bezier(0.16, 0.84, 0.24, 1) on primary controls | — |
| Hover | Award seals | Scale to 1.08 | 250ms | cubic-bezier(0.16, 0.84, 0.24, 1) | — |
| Hover | Hero side cards | Opacity / transform emphasis | 200ms | cubic-bezier(0.16, 0.84, 0.24, 1) for transform, linear for opacity | — |
| Card flip toggle | Detail card front/back | Swap faces | not recorded | not recorded | — |
| Menu button | Hamburger bars to X | Rotate/translate bars | not recorded | not recorded | — |
| Search typing | Grid filtering | Re-filter results | not recorded | not recorded | — |

The motion system is small and consistent: 120ms for control feedback, 200ms for small panels, 260ms for entrances and cross-fades, 380ms with a slight overshoot curve for the card fan's physical movement, and the one slow 780ms hero reveal. A light-sweep sheen across card foil was present in styles as a keyframed translate from off-card left to off-card right; its duration was not recorded in rendered capture, so if you include a sheen, tie it to hover with the 640ms fade timing rather than inventing a separate number, and disable it under reduced motion.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured, so the two ends are observed; intermediate widths were not separately verified. On desktop the hero fan shows the active card plus several neighbours each side, the collection grid runs multi-column, award seals are 80px circles in a row, and the page is long but compact. On mobile the fan tightens so neighbours peek from the edges, the header compresses behind a menu button, the collection becomes a single long scroll with far greater page height, award seals shrink to 64px in a two-column grid (the one measured breakpoint is at 639px and below), and the detail overlay stacks card above biography. Fluid type (headline and supporting text) scales with viewport width between the sizes in §1. Keep tap targets at least 40px, keep the search field usable at 390px wide, and never let the fan cause horizontal page scroll — clip it inside the stage.

## What does not exist

- No real athletes, squads, tournaments, crests, photographs, or award bodies; everything named is fictional and every image is a labelled placeholder.
- No shop, prices, cart, checkout, account, sign-in, or saved-collection feature.
- No cookie banner, consent dialog, newsletter capture, or promotional pop-up.
- No comments, ratings, likes, or social feed; the only sharing is a copy-link button in the detail overlay.
- No video, audio, autoplay, or background music.
- No light theme; the page is dark at every width.
- No separate marketing pages in this build: hero, collection, detail overlay, awards strip, and footer form one page.

## Build

Build a single page with semantic landmarks: header with search and filter controls, main containing the hero carousel section and the collection section, an awards strip, and a footer; the detail view is an overlay region with dialog semantics, focus trapped while open and returned to the invoking card on close. Model the collection as data — fictional squads, each with fictional players carrying name, age, position, card code, and a one-line description — and render the hero fan, grid, counters, and detail view from that one dataset so search, position filtering, and previous/next stepping always agree. Implement the fan with transforms only (translate, scale, opacity), the grid entrance with an intersection observer applying the 260ms fade and 55ms capped stagger, and all control feedback with the 120ms colour timing. Keep the palette to the seven listed colours, corners at 4px except pills and seals, and placeholders labelled in place of every image. Honour reduced-motion by removing entrance, sweep, and hover-scale effects and making carousel steps instant. Ensure arrow-key carousel control ignores keystrokes typed into the search field, Escape closes popovers before the overlay, and the empty state offers a one-click reset.

## Verify

- Header shows wordmark, search, Filters, and language controls; each popover opens alone, closes on outside click and Escape, and the active filter shows a gold tick.
- Hero fan centres the active card, neighbours step down in scale and opacity, arrows and arrow keys step it with the 380ms overshoot transform, and the name, description, and monospace counter update together.
- First load plays the 780ms hero rise and 640ms text fade once; reduced-motion shows the final state immediately.
- Collection groups cards under squad headings with crest placeholders and hairline rules; scrolling fades cards in at 260ms with the capped 55ms stagger.
- Search plus position filter narrow the grid and the counter; an impossible combination shows the empty state with working reset actions.
- Opening a card shows the detail overlay with code, flip toggle, biography, copy-link share row, and previous/next names; Escape returns to the same scroll position.
- Award seals are 80px circles on desktop, 64px two-column at 639px and below, scaling to 1.08 on hover over 250ms.
- At 390px wide there is no horizontal scroll, the menu button appears, and tap targets remain comfortable; at 1440px the fan and grid use the full stage without stretching card proportions.
- Only the seven §1 colours appear, every image is a labelled placeholder, every external link uses a `.example` address, and no banner or pop-up interrupts the page.
