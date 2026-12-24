---
title: Noirvault Atelier — Independent Streetwear Store
sourceUrl: https://oflyn.fr/
siteType: E-commerce
author: tole
tags: streetwear, e-commerce, dark, editorial, fashion
---

# Noirvault Atelier — Independent Streetwear Store

## Role

You are a senior front-end engineer and interaction designer rebuilding a single-page, award-style e-commerce homepage for a fictional independent streetwear label. Work from this specification only. The result must feel like a real, shippable storefront homepage — not a mockup, not a wireframe, and not a generic fashion template. Every section below exists on the page, in the order given, with the stated copy, layout behaviour, and motion values.

## Goal

Build a dark, monochrome, editorial storefront homepage that sells a small, limited clothing collection through atmosphere first and commerce second. The page opens on a full-viewport black hero with an oversized wordmark and a moving image/video field, then moves through a manifesto statement, a three-product "new collection" grid with quick-add size selection, an editorial story slider, a limited-stock category index, and a compact footer. A slide-in bag drawer and a full-screen mobile menu complete the commerce shell. The visual language is restrained: black and white only, hairline borders, small uppercase labels, huge lowercase display type, blurred translucent pill buttons, and constant quiet motion — a looping announcement marquee, pulsing indicator dots, a slowly rotating circular mark, and short, precise hover transitions everywhere.

## Rules

- Use only the fictional brand, product names, and copy in this document. Do not invent additional brands, sponsors, awards, press quotes, or testimonials.
- Colours: use only the measured hex values listed in §1. No other hex values anywhere in the build; derive tints from black and white at low opacity instead.
- Type: use a clean neo-grotesque sans-serif for everything, with a slightly more geometric grotesque for numerals, prices, and small labels. Do not load or name any proprietary typeface; system grotesque stacks are acceptable.
- All media are labelled placeholder boxes (for example "HERO VIDEO — model in black hoodie, slow pan"). Never hotlink external imagery and never leave an empty grey void without a label.
- Email and link placeholders use the `.example` suffix only, for example `studio@noirvault.example`. Never use a real-looking domain.
- Do not build any cookie banner, consent popup, newsletter modal, age gate, or promotional overlay. None of those exist in this build.
- Motion values in §8A are measured. Use them exactly; where a value says "not recorded", choose a tasteful default and do not present it as measured.
- The page must work with JavaScript-driven motion disabled gracefully: content is never permanently hidden waiting for an animation.
- Keep the commerce honest: prices, sizes, and the empty-bag state are shown exactly as specified. Do not add checkout, payment, account, search, or wishlist features.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values permitted in the build):

- `#000000` — page background, hero field, primary text on light surfaces.
- `#ffffff` — primary text on black, product-card surfaces, indicator dots.
- `#151515` — raised near-black panel tone (drawer and menu surfaces, hover fills).
- `#212121` — secondary near-black for borders on dark panels and muted blocks.
- `#e8e8e8` — light grey surface for editorial and category sections, image placeholder fill.
- `#32a043` — a single restrained green, used only for a tiny in-stock / availability dot. Nowhere else.

Everything else is black or white at reduced opacity: hairlines are white at roughly 15% on black and black at roughly 8–15% on light surfaces; translucent button fills are white at roughly 8% with a backdrop blur; muted text is white or black at 40–60%.

Typography character: a tight neo-grotesque sans with neutral apertures carries display, body, and UI. Display lines are very large, lowercase, tightly tracked, and set with a line-height near 0.9 so stacked words lock together. Small labels are uppercase, letter-spaced, and tiny (around 11–13px). Body copy is modest (around 15–17px) with generous line-height. Numerals and prices use a geometric grotesque flavour with tabular figures where possible. The contrast is always extreme: enormous wordmark versus whisper-small labels, with almost nothing in between.

## §2 Announcement bar

A slim bar, roughly 34–40px tall, sits above the header, separated by a hairline border, filled with white at about 8% over black and backdrop-blurred. Inside, a single row of short messages loops horizontally as a seamless marquee: "Afterimage collection available now" and "Free shipping from €160", repeated enough times to fill any viewport width, separated by generous gaps. The loop translates the track by its own width and repeats, linear, over 20000ms. On the right end of the bar (desktop) sits a compact language switcher showing two options, "EN" and "FR", as small text buttons; the active one is full white, the inactive one is muted. The marquee never pauses on hover. The bar is part of the fixed header stack and fades with it when panels open.

## §3 Header and navigation

The header is fixed, transparent over the hero, and backdrop-blurred. Left: three text links — "Shop", "Our story", "Lookbook" — in small type with an underline/roll hover. Centre or left-of-centre: a small "home" wordmark link. Right: a pill-shaped translucent button labelled "Bag / 0" with the count shown twice in a rolling-digit treatment (two stacked numerals that roll on change), plus a small circular indicator button. Buttons are pills with a 1px translucent border, white-at-8% fill, backdrop blur around 6px, and roughly 12px padding. On mobile the text links collapse into an "open menu" pill button on the left; tapping it opens a full-screen near-black menu panel with the three links set large, a "Close" pill, and the language options at the bottom. Opening any panel (menu or bag) fades the header and announcement bar out (opacity, 300–500ms) and disables their pointer events until the panel closes. The header itself transitions over 500ms ease-in-out.

## §4 Hero

The hero fills the viewport height (100svh on mobile, full screen height on desktop) on pure black. The dominant element is an oversized lowercase wordmark, "noirvault", set across the width of the screen in white, partially cropped by the viewport edges, with "afterimage / collection / 2026" stacked beside or beneath it in the same display size, plus a small line "Latest collection". Behind and around the type is a moving media field: a labelled placeholder box reading "HERO VIDEO — slow pan across black garments on a dark set", treated as a full-bleed video with a subtle dark gradient so type stays legible. A small "Watch the video" pill button sits low in the hero; pressing it would expand the video (in this build it toggles a playing/paused state on the placeholder and swaps its label). A minimal video progress readout "0:00 / 0:00" sits in a corner. Five small pulsing indicator dots (see §8A) mark the hero's rotating looks: each is a 22px ring with a 12px white centre dot, the ring and centre counter-scaling in a 2000ms infinite pulse. The hero content reveals on load with short fades and rises; exact entrance choreography beyond the measured values in §8A is not recorded.

## §5 Manifesto

Directly under the hero, on black, a single statement is set large across most of the width: "Exclusive sustainable fashion, designed and customised in France for those who value quality and authenticity over mass production." The sentence is broken into short lines with a few words emphasised by position rather than colour — the layout repeats the statement in a staggered, almost typographic-poster arrangement on desktop (offset lines, one line indented far right) and collapses to a clean stacked paragraph on mobile. Section padding is very generous (roughly 160–192px vertical on desktop, about 96px on mobile). Words reveal with a blur-to-sharp filter transition as the section scrolls into view (filter, 1000ms, cubic-bezier(0.6, 0, 0.3, 1)); images elsewhere use the same treatment. No buttons in this section.

## §6 New collection grid

Heading row: "New collection" as a large lowercase heading on the left and a "All our pieces" text link with an arrow on the right. Below, a three-column product grid on desktop (single column, full-bleed cards on mobile) with hairline dividers between cells. Each card contains: a tall image placeholder box (labelled, for example "PRODUCT IMAGE — black hoodie, front, studio light"), a small category label ("Hoodie", "Socks", "T-shirt"), a "Quick add" affordance that reveals size options on hover or tap (S / M / L / XL for garments; 36-41 and 42/46 for socks), the product name in medium type, the price, and a "View product" link. The three products are:

- "Shard" — Hoodie — €118 — sizes S, M, L, XL — flagged "New".
- "Remnant" — Socks — €14 — sizes 36-41, 42/46.
- "Quiet Static" — T-shirt — €46 — sizes S, M, L, XL.

Size options roll vertically on hover (the label translates up and a duplicate rolls in, transform 300ms). Choosing a size in quick-add increments the bag count in the header with the rolling-digit treatment and briefly confirms on the card; it does not navigate away. Card images scale very slightly and sharpen from a blur on hover (filter and transform, 300–800ms). A second "All our pieces" link closes the section, centred.

## §7 Editorial story slider

A light section on `#e8e8e8` (or white) with the heading "elegance and authenticity" in large lowercase type and a "Who we are" link. The core is a wide editorial slider: a large image placeholder ("EDITORIAL IMAGE — garment detail, hands, natural light") beside a column of three story entries, each with a title and price-like index, repeating as the slider advances: "Amnesia — €38", "Quiet Static — €46", "Shard — €118". Advancing the slider wipes the next image in with a clip-path inset transition (300ms ease-in-out) while the outgoing image is clipped away; tags/titles crossfade. Controls are minimal: previous/next text buttons and the pulsing-dot indicators. Exact autoplay interval is not recorded; if autoplay is implemented, pause it on hover and on focus. Below the slider, a "Our products" link leads back to the grid.

## §8 Limited-stock category index

Heading: "Limited stock — sustainable clothing", with an "All our pieces" link. Below, the four categories — "T-shirt", "Hoodie", "Cap", "Socks" — are set as enormous lowercase words in a repeating horizontal marquee row (the sequence repeats at least three times), each word separated by a small dot or slash. Hovering a category word fills or outlines it (stroke-to-fill) and shows a small floating image placeholder thumbnail near the cursor on desktop; on mobile the row simply scrolls/loops and words are tappable links. The marquee loop timing for this row is not recorded separately from the announcement loop; reuse a slow linear loop and label it as a default. A tiny green availability dot (`#32a043`) may sit beside "Limited stock" — the only green on the page.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured. Loader and spinner artefacts are excluded from the genuine motion counts and are not to be replicated as page content.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Announcement marquee track | translateX loop to -100%, infinite | 20000ms | linear | rendered + stylesheet |
| Hero indicator dots (ring) | scale 1 → 1.5 → 1, infinite | 2000ms | linear (per-keyframe ease) | rendered |
| Hero indicator dots (centre) | counter-scale 1 → 0.67 → 1, infinite | 2000ms | linear (per-keyframe ease) | rendered |
| Circular footer mark | rotateY 0 → 360deg, perspective 800px, infinite | 5000ms | linear | rendered |
| Links, size labels, card internals (hover) | transform roll / translate | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Visibility toggles (menus, quick-add, panels) | visibility + opacity | 300ms | ease-in-out / cubic-bezier(0.4, 0, 0.2, 1) | rendered |
| Image / manifesto reveal on scroll | filter blur → sharp | 1000ms | cubic-bezier(0.6, 0, 0.3, 1) | rendered |
| Header / announcement fade when panel opens | opacity | 500ms | ease-in-out | rendered |
| Panel and drawer slides | transform / top | 800ms | cubic-bezier(0.6, 0, 0.3, 1) / ease-in-out | rendered + stylesheet |
| Buttons (all properties, hover) | background, border, colour | 300ms | ease-in-out | stylesheet |
| Header container | all properties | 500ms | ease-in-out | stylesheet |
| Editorial slider image wipe | clip-path inset | 300ms | ease-in-out | stylesheet |
| Collection grid switch | grid-template morph | not recorded | not recorded | stylesheet keyframes only |
| Hero intro elements | fade / rise | 200–500ms | power2.out (script literal) | script literal |
| Page transition overlay | wipe in/out | 1100ms / 1600ms | expo (script literal) | script literal |
| Quick-add / grid state changes | state swap delay | 500ms | not recorded | script literal |
| Category marquee loop | translateX loop | not recorded | linear (assumed default) | not recorded |
| Slider autoplay interval | advance | not recorded | — | not recorded |
| Cursor-follow thumbnail lag | transform follow | not recorded | not recorded | not recorded |

General rules drawn from the measurements: almost every interactive transition is 300ms; panel-scale movement is 800ms with cubic-bezier(0.6, 0, 0.3, 1); reveals use a 1000ms blur with the same curve; ambient loops are slow and linear (2000ms pulse, 5000ms rotation, 20000ms marquee). Nothing bounces, springs, or overshoots.

## §9 Footer

The footer is compact, on black, divided into three small columns with hairline top border: "More info" (Terms of sale, Returns and exchanges, Privacy policy), "Media" (Instagram, Twitter, Facebook — text links to `https://social.example/noirvault`), and "Contact us" (`studio@noirvault.example`). A credits line reads "Design by A. Studio / Dev by B. Works" in muted small type. In a corner sits a small circular SVG-style mark (a ring of text or an asterisk-like glyph) that rotates continuously in 3D (rotateY, 5000ms, linear, infinite) and only animates while visible. No newsletter form, no payment icons, no app badges.

## §10 Bag drawer

A right-side drawer on near-black (`#151515`) slides in over a dimmed page when the header bag button is pressed. Header row: "Bag [ 00 ]" and a "Close" pill. Empty state (the default and the state to build first): "Your bag is empty" in medium type and a "Continue shopping" pill button that closes the drawer. Footnote in muted small type: "* Shipping costs and discounts are calculated at checkout." When quick-add has added items, list each with name, size, price, and a remove control, and show a subtotal; checkout itself is out of scope and its button, if present, is inert. The drawer slides with transform over 800ms cubic-bezier(0.6, 0, 0.3, 1); the page behind dims and the header fades out as described in §3. Escape and backdrop click close the drawer; focus is trapped inside while open.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were observed, and the layout genuinely adapts rather than merely shrinking. Desktop: three-column product grid, text navigation, language switcher in the announcement bar, staggered manifesto lines, cursor-follow category thumbnails, page height roughly 5271px. Mobile: single-column full-bleed product cards, "open menu" pill replacing text links, full-screen menu panel, stacked manifesto paragraph, hero wordmark cropped harder by the narrow viewport, page height roughly 5639px. The announcement marquee, pulsing dots, and rotating mark run in both. Breakpoints between these widths were not recorded; choose a single sensible breakpoint near tablet width and keep the two observed states faithful. Touch targets for size options and menu links must be at least 44px on mobile even though the visual type stays small.

## What does not exist

- No cookie or consent banner, popup, modal, age gate, or newsletter capture of any kind.
- No search, account/login, wishlist, currency converter, or live chat.
- No checkout, payment form, or order confirmation flow; the bag drawer is the end of the commerce path.
- No testimonials, reviews, ratings, press logos, awards strip, or influencer content.
- No blog, journal, or article cards on the homepage.
- No colour photography direction beyond labelled placeholders; no external image or font loading.
- No loader screen as page content: if a brief loading state is needed, it is a plain black screen that fades, with no spinner artwork to replicate.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script) with sections in this order: announcement bar, header, hero, manifesto, new-collection grid, editorial slider, limited-stock category index, footer, bag drawer, mobile menu. Use CSS custom properties for the six measured colours and the spacing scale; derive all tints with opacity. Implement the marquee by duplicating the track content and translating -100% over 20000ms linear. Implement pulsing dots and the rotating mark as pure CSS keyframe animations at 2000ms and 5000ms. Use an intersection observer for blur-to-sharp reveals (1000ms, cubic-bezier(0.6, 0, 0.3, 1)) and ensure content is visible if the observer never fires. Quick-add size selection updates the header bag count and the drawer list in memory only. All placeholder media are labelled boxes with the light grey fill or a dark gradient, an aspect ratio matching their slot, and the label centred in small uppercase type. Respect `prefers-reduced-motion`: stop the marquee, pulse, and rotation, and make reveals instant.

## Verify

- Header, announcement bar, hero, manifesto, grid, slider, category index, footer, drawer, and mobile menu all present, in order, with the exact fictional copy above.
- Only the six measured hex values appear in the stylesheet; no other hex anywhere.
- No proprietary font names; no external images, fonts, or scripts.
- Marquee loops seamlessly at 20000ms linear; dots pulse at 2000ms; footer mark rotates at 5000ms; hovers are 300ms; panels are 800ms; reveals blur-sharpen over 1000ms.
- Quick-add updates the bag count and drawer; empty-bag state matches the specification; drawer and menu trap focus and close on Escape.
- At 1440×900 and 390×844 the layout matches the responsive description with no horizontal scroll (except the intentional marquees) and no overlapping type.
- No cookie banner, popup, or modal exists anywhere in the build; all placeholder links use `.example`.
- With reduced motion enabled, ambient loops stop and all content is immediately readable.
