---
title: Lantern Row
sourceUrl: https://fora.so/
siteType: SaaS
author: tole
tags: creator-marketplace, dark-ui, discovery-grid, courses, coaching
---

# Lantern Row

## Role

You are a front-end developer building the discovery homepage of a fictional creator marketplace. Work only from this specification. Every brand, person, product, price, statistic, and sentence below is invented for this build; do not substitute real companies, real creators, real logos, or real photography. Wherever media is mentioned, render a labelled placeholder box with the exact label given, sized and positioned as described, so the layout reads correctly before any real asset exists. The whole page is one dark, quiet, app-like surface: it should feel like opening a well-made product, not reading a marketing brochure.

## Goal

Recreate a dark creator-discovery homepage. A visitor lands on a centred headline about learning from practitioners, a pill-shaped field where they can claim their own page handle, a row of category pills with a search field, and then a generous grid of creator cards. Each card carries a wide cover image, a round avatar, a name with an optional verified tick, a one-line truncated description, and a three-cell stat strip showing product count, member count, and starting price. On wide screens a slim icon rail is fixed to the left edge; on narrow screens that rail is replaced by a bottom tab bar. There is no long marketing scroll, no testimonial act, and no dense footer: the grid itself is the page, and it simply continues until the catalogue ends. Motion is restrained and product-like — slow cover-image zooms on card hover, quick colour shifts, small tooltips sliding out from the rail, and a soft skeleton pulse while cards load.

## Rules

- One page, no routing. Category pills and card links are in-page anchors or point to `https://lanternrow.example/` paths only.
- The only email address anywhere is `hello@lanternrow.example`.
- No cookie banner, no consent dialog, no chat widget, no newsletter modal, no pop-up of any kind. The only overlay is the small account menu described below, opened by its own button.
- No real brand names, product names, font names, or asset file names. Type is specified by character only, and every person named below is fictional.
- All imagery and avatars are labelled placeholder boxes or simple inline SVG glyphs; never hotlink stock or generate pseudo-photographs.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" must be implemented with a sensible default and must not be presented as measured.
- Keep the palette to the measured colours in §1. Tints and hairlines are made by opacity of those colours only; do not introduce extra hues for decoration. Cover placeholders may use muted, desaturated washes so the grid still reads as imagery, but chrome, text, and controls stay inside the palette.
- Respect reduced-motion preferences: with `prefers-reduced-motion`, disable the cover zoom, the skeleton pulse, tooltip slides, and page-transition fades, and show all content in its final state.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Page black `#141414` — the full page field, the bottom tab bar field at slight transparency, and the ground every card sits on.
- Surface charcoal `#1c1c1c` — resting creator-card fill and skeleton placeholder fill.
- Raised charcoal `#242424` — hovered card fill, the stat strip inside each card, tooltips, and the account menu panel.
- Chip charcoal `#2a2a2a` — category pills at rest, the cover-image well behind each placeholder, hovered stat strips, and hairline borders at full strength.
- White `#ffffff` — primary text, the active category pill, the claim button, the logo tile, and verified ticks.
- Secondary grey `#9a9a9a` — descriptions, subcopy, inactive rail icons, and quiet labels. Muted captions use this grey at reduced opacity rather than a separate colour.
- Near-black `#101010` — text and glyphs sitting on white, including the claim button label and the logo mark inside its white tile.

Type by character: one neutral, geometric-humanist sans throughout, variable weight, tight and app-like. The headline is semibold at 32px on small screens and 44px from the small breakpoint up, line-height 1.1, letter-spacing about -0.03em, balanced wrapping. Subcopy is 15px secondary grey, centred, capped near 460px wide. Card names are 16px medium on a 22px line; card descriptions are 14px secondary grey, single line, truncated with an ellipsis. Stat numbers are 16px semibold white; stat labels are 13px muted captions. Pills, buttons, search text, and tooltips are 14px, medium where they act as controls. The handle field text is 16px. Nothing is uppercase, nothing is letterspaced, and there is no serif or display face anywhere.

Corner radii are large and soft: 36px on creator cards, 28px on cover wells, 18px on menu rows and stat strips, 12px on rail icon buttons and skeleton blocks, and fully rounded pills on category chips, the claim field, the claim button, avatars, and tooltips. Borders are 1px chip charcoal. Shadows are essentially absent; depth comes from the charcoal steps, not elevation.

## Icon rail and account menu (wide screens)

From the large breakpoint (64rem) up, a fixed rail 72px wide runs the full height of the left edge, above the page content, with 24px top padding and 20px bottom padding. At its top sits the logo: a 28px white rounded-square tile (about 7px radius at that size) holding a simple near-black lantern glyph drawn as inline SVG. Below it, vertically centred in the remaining space, a column of three 40px square icon buttons with 12px radius and 8px gaps: a compass for Discover, a stacked-books glyph for My library, and a person glyph for Sign in. The active button (Discover) has a raised-charcoal fill and white icon; inactive icons are secondary grey, and hovering any button fills it raised charcoal and whitens the icon. Each button carries a tooltip pill that appears to its right on hover or keyboard focus: raised charcoal, hairline white border at low opacity, 14px medium white text, sliding in from a slight left offset while fading (see §8A). At the rail's foot is a round avatar placeholder button, 40px, which opens the account menu.

The account menu is a panel anchored near the rail's foot, surface charcoal with a hairline border and 26px radius, 300px wide on wide screens, with 8px inner padding. Its header block shows the logo tile and wordmark "Lantern Row" with the line "Sell what you know, from one page." in 13px muted text. Under a hairline divider, full-width menu rows 48px tall, 18px radius, 15px text with a 22px leading icon: Pricing, Contact us, and Create your page, each filling raised charcoal on hover. A final quiet row holds Terms and Privacy links separated by middots, then "© 2026 Lantern Row", all in 13px muted text with underline on hover. The menu opens with a small pop (see §8A) and closes on outside click or Escape; exact close timing is not recorded.

## Bottom tab bar (narrow screens)

Below the large breakpoint the rail disappears and a fixed tab bar takes over: 60px tall plus the device safe-area inset, page-black at about 90% opacity with a backdrop blur, hairline top border, icons spread evenly across the width. It carries the same destinations as the rail — Discover, My library, Sign in, and the account avatar — as icon-only targets with accessible labels. Page content gets enough bottom padding that the last card row is never hidden behind the bar.

## Hero and claim field

The main column is centred, maximum 1152px wide, 16px side padding, 40px top padding rising to 64px on wide screens, with extra left padding on wide screens so content clears the 72px rail. Sections stack with 32px gaps. The hero is centred text: the headline "Learn from people who do the work" and beneath it the subcopy "Courses, coaching calls and downloads from practitioners, each with an assistant you can ask anything." Below that, 32px further down, sits the claim field: a pill 56px tall, maximum 480px wide, raised-charcoal fill, 1px border in a lighter grey than the chip colour, left padding 24px. Inside, the prefix "lanternrow.example/" in 16px muted text, then a transparent text input with placeholder "yourname", then the claim button inset at the right: 44px tall, fully rounded, white fill, near-black 14px semibold label "Claim your page", fading slightly on hover. Focusing the input brightens the field border toward muted grey; the input itself has no outline. Submitting with an empty handle does nothing visible; with text, it may show a quiet inline note — behaviour beyond the field's appearance is not recorded, so keep it minimal and honest.

## Category pills and search

Under the hero, one row holds the category navigation and a search field. On wide screens they sit on the same line, pills left and search right; on narrow screens they stack in reverse order, search above pills, and the pill row scrolls horizontally edge to edge with no visible scrollbar. Pills are 40px tall, fully rounded, 16px side padding, 14px medium text, 8px gaps. The active pill is white with near-black text and a soft white outline ring at low opacity; inactive pills are surface charcoal with secondary-grey text, filling raised charcoal and whitening on hover. The categories, in order, are: All, Health & Fitness, Business, Creative, Technology, Education, Lifestyle, Other. Selecting a pill filters the grid in place and moves the active styling; the filter transition itself is not recorded, so a plain swap with the standard colour timing is acceptable. The search field is a matching pill with a magnifier glyph, placeholder "Search creators", 14px text, and no visible clear button. Typing filters by name and description; debounce and empty-state copy are not recorded — if nothing matches, show a single centred muted line, "No creators match that search yet."

## Creator grid and card anatomy

The grid is one column on the narrowest screens, two columns from the small breakpoint (40rem), and three columns from the large breakpoint (64rem), with 16px gaps throughout. Render at least twelve cards so the page scrolls like a real catalogue. Each card is a single link with surface-charcoal fill, 1px chip-charcoal border, 36px radius, and 8px inner padding; hovering lifts the fill to raised charcoal with the standard colour timing. Inside, top to bottom:

- A cover well with 16:10 aspect ratio, 28px radius, chip-charcoal ground, overflow hidden, holding a labelled placeholder box such as "Placeholder — cover art, watercolour studio desk". On card hover the placeholder scales to 1.04 with the slow zoom in §8A; it never spills outside the well.
- A body block with 14px side padding, 16px top padding, stacked with 16px gaps. First a row: a 48px round avatar placeholder labelled with the creator's initials, then a text column with the name in 16px medium white (truncated, with an 18px verified tick glyph beside it where marked) and the description beneath in 14px secondary grey, one line, truncated.
- A stat strip pinned to the card's foot: 68px tall, 18px radius, raised-charcoal fill that deepens to chip charcoal on card hover, holding three equal cells separated by 32px-tall hairline dividers. Each cell centres a 16px semibold white value over a 13px muted label: products, members, and starting price with the label "from". A dash stands in where a value is absent, and "Free" where the starting price is zero.

A few cards carry a metallic badge overlapping the cover's top-left corner, inset 20px: a 24px pill in brushed light silver-grey gradient with fine horizontal striping, 13px semibold near-black text reading "Founding creator", and a bright shine band that sweeps across it on a slow loop (see §8A). Some cards carry a small "House pick" pill button overlapping the description area; hovering or focusing it reveals a tooltip about 240px wide, raised charcoal, 18px radius, 13px text explaining that the page is a demonstration storefront and the person is fictional. The tooltip fades and rises 4px into place (see §8A). Keep the wording honest and fictional: "This is a demo page Lantern Row made to show what a store can look like. The creator isn't a real person."

Invented catalogue, in order — name, description, products, members, starting price, verified where noted: "Maren's Paper Garden" (verified), "Botanical illustration, textured brushes and quiet studio notes.", 4, 128, $6; "Tomas Ilves" (verified), "Cloud platforms built slowly, documented plainly.", 3, 64, $18; "Studio Bramble", "Brand identities without the agency theatre.", 4, 41, Free; "Priya Anand" (verified), "Weeknight cooking with a short shopping list.", 5, 203, $9; "Jonah Field", "Better photographs from the phone in your pocket.", 4, 87, Free; "Clara Mensah", "Money systems explained in plain language.", 4, 156, $12; "Ruth Okafor" (verified), "Strength training that respects busy weeks.", 2, 312, $15; "Elin Sørensen", "Drawing on a tablet, from first sketch to finished piece.", 4, 59, Free; "Mateo Vidal", "No-code automations with small, honest tools.", 4, 73, $20; "Hana Kimura", "Yoga and mobility for people who sit all day.", 3, 98, $8; "Felix Anders", "Marketing without ads, funnels, or hype.", 4, 44, Free; "Noor Haddad" (verified), "Italian for travellers who like to eat well.", 6, 176, $11. Cover and avatar placeholder labels should match each trade in words, for example "Placeholder — cover art, botanical prints on a desk" and "Placeholder — avatar, initials MP".

## Loading skeleton

While the catalogue loads, the hero headline and subcopy render immediately and everything below is skeleton: a 56px pill where the claim field will sit, a row of 40px pills of varied widths where categories will sit, then grid cards reduced to a cover block, an avatar circle with two text bars, and a 68px stat strip. Skeleton blocks are surface or raised charcoal with the radii of the elements they replace, pulsing gently (see §8A). A screen-reader-only status line announces the loading state. Once data arrives the real content replaces the skeleton in place; the swap itself has no recorded animation, so do not add a crossfade beyond the standard colour timing.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover on card | Cover placeholder inside its well | Scales from 1 to 1.04, clipped by the well | 700ms | ease-out, cubic-bezier(0, 0, 0.2, 1) |
| Hover on card | Card fill and stat-strip fill | Surface to raised charcoal; strip raised to chip charcoal | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover or focus on rail button | Tooltip pill | Fades in while sliding from a 4px left offset to rest | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on rail button, pill, or menu row | Button or row fill and icon colour | Fill to raised charcoal, icon or text to white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on claim button | Button | Opacity to 0.9 | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover or focus on house-pick pill | Explanation tooltip | Fades in while rising 4px into place | 200ms | ease-out, cubic-bezier(0, 0, 0.2, 1) |
| Page load, catalogue pending | Skeleton blocks | Opacity pulses to 0.5 at the midpoint, looping | 2000ms loop | cubic-bezier(0.4, 0, 0.6, 1) |
| Open account menu | Menu panel | Fades in while rising 4px into place | 140ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Always, looping | Founding-creator badge shine band | Rests off the left edge, then sweeps across to the right edge in the final portion of each cycle | 6000ms loop | ease-in-out |
| Navigate away and back | Whole page | Outgoing view fades out; incoming view fades in after a delay, content rising 10px | 120ms out; 200ms in after 330ms delay; rise 320ms after 80ms delay | ease-out for fades; cubic-bezier(0.22, 1, 0.36, 1) for the rise |
| Scroll | Cards entering the viewport | Reveal behaviour | not recorded | not recorded |
| Select category pill or type in search | Grid contents | Filter swap | not recorded | not recorded |
| Focus claim input | Claim field border | Border brightens toward muted grey | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |

## Responsive

Breakpoints follow a rem scale: small at 40rem, medium at 48rem, large at 64rem, with wider steps at 80rem and 96rem that mainly add breathing room. The grid is one column below 40rem, two columns from 40rem, three from 64rem. The headline steps from 32px to 44px at 40rem. The icon rail and the extra left content padding appear only from 64rem; below that, the bottom tab bar replaces the rail and the category row scrolls horizontally with the search field stacked above it. The claim field stays centred and full-width up to its 480px cap at every size, and card anatomy never changes — only the column count does. Hover effects apply only where a hover-capable pointer exists; on touch devices cards respond to tap with the same fill change and no stuck zoom. The wide desktop layout is the directly observed reference. The narrow layout is specified from the measured breakpoint, tab-bar, and stacking rules rather than from a full narrow-screen rendering of the grid, so treat phone widths as rule-based and check them carefully against the measurements above; intermediate widths follow the same breakpoint rules.

## What does not exist

No light theme and no theme toggle. No top navigation bar, no hero image, no video, no testimonial or logo strip, no pricing table on this page, no newsletter form, and no multi-column footer — legal links live inside the account menu only. No cart, checkout, or follow buttons on cards; the whole card is the link. No carousel, marquee, parallax, scroll-jacking, or pinned sections. No chat widget and no assistant panel on the homepage itself, despite the subcopy mentioning assistants on creator pages. No cookie or consent banner of any kind.

## Build

Build one self-contained page with semantic landmarks: a rail or tab-bar navigation, a main column with a header for the hero, a category navigation, and a list for the creator grid. Use CSS custom properties for the seven palette colours, the radius steps, and the two easing curves so timings stay consistent. Cards are list items containing one link each; the house-pick pill is a separate button layered above the link so it never triggers navigation. Keep the claim field a real form with a labelled input. Placeholder boxes carry their labels as visible text in muted grey on the charcoal ground, centred, 13px. Icons are small inline SVGs in currentColor. The page must work with JavaScript limited to filtering, the account menu, and the skeleton-to-content swap; with scripting disabled, the full grid and all copy still render.

## Verify

Check at a wide viewport near 1440px and a narrow one near 390px. Confirm the rail shows only on wide screens and the tab bar only on narrow ones, with no content hidden behind either. Confirm the grid runs one, two, then three columns across the breakpoints and every card keeps its 36px radius, 16:10 cover well, and three-cell stat strip. Hover a card and confirm the cover zooms slowly without spilling, the fills step up one charcoal level, and leaving the card reverses both. Hover rail buttons and the house-pick pill and confirm tooltips appear with the timings in §8A. Tab through the page and confirm focus is visible on the claim field, pills, cards, and menu, and that tooltips also appear on focus. Select each category and confirm the active pill inverts to white and the grid filters. Reload with network throttling and confirm the skeleton pulses, then yields to real cards. Finally, enable reduced motion and confirm the zoom, pulse, and slides are gone while all content remains readable.
