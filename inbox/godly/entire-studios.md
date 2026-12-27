---
title: Northfold Uniform — Quiet Cargo Storefront
sourceUrl: https://www.entirestudios.com
siteType: E-commerce
author: tole
tags: fashion, minimal, carousel, editorial, monospace
---

# Northfold Uniform — Quiet Cargo Storefront

## Role

You are a front-end builder recreating a sparse fashion storefront homepage for a fictional uniform label called Northfold Uniform. The page sells through large imagery, tiny lowercase labels, and almost no explanatory copy.

## Goal

Build a single homepage that feels like a calm product catalogue: a thin black announcement bar, a fixed micro-type navigation row, one full-bleed hero campaign, a horizontal product carousel, two side-by-side editorial panels, and further quiet editorial bands below. Every product name, colour name, and line of copy must be invented for Northfold Uniform.

## Rules

- Use only fictional brand, product, and colour names; do not copy real names or wording from the reference.
- Keep the interface almost wholly lowercase, small, and monospace, with one large uppercase hero headline as the only loud element.
- Use labelled placeholder boxes for all photography and video; do not hotlink or reproduce real imagery.
- No prices, ratings, testimonials, newsletter forms, popups, or consent banners anywhere on the page.
- Links may point to fictional paths or to addresses ending in `.example`, such as `hello@northfold.example`.
- Motion must stay subtle and must match the measured timings in §8A; anything unmeasured stays still.

# Replica Specification

## §1 Palette and type

Measured palette, kept deliberately small:

- Pale mist page background: `#e7ecea`
- Near-black bars, text, and borders: `#000000`
- White hero text and outline buttons: `#ffffff`
- Muted grey secondary text: `#666`
- Mid-grey hairline borders: `#949494`
- Soft highlight fill for quiet panels: `#dce0de`

Type is a clean monospace throughout, light to regular weight, with generous letter spacing on buttons. Navigation, product labels, and calls to action sit around 10–12px and are lowercase. The hero headline is the exception: light weight, uppercase, tight leading, fluid size roughly from 40px up to 5vw, centred over the image. Body copy, where it appears at all, is small and plain; the page prefers labels over paragraphs.

## §2 Announcement bar

A fixed black bar, about 28px tall, spans the full width at the very top with a thin black bottom border. Centred inside it, one tiny lowercase line in pale text announces a fictional offer, for example "up to a quarter off gift cards — ends tomorrow", acting as a single link. Nothing else sits in the bar: no icons, no close button, no countdown.

## §3 Navigation

Directly under the announcement bar, a fixed transparent navigation row carries tiny lowercase text buttons: "shop" on the left; "search", "info", a currency selector such as "usd", and "bag (0)" on the right. The wordmark sits quietly in the row without a logo graphic. On mobile the left control becomes "menu", search and info disappear, and currency plus bag remain. Buttons have no visible boxes or underlines at rest; focus states use a clear two-pixel outline.

## §4 Hero campaign

The first screen is one full-width campaign panel, clickable as a whole to scroll to the next section, with an accessible label such as "Scroll to next section". Use a labelled placeholder box marked "hero campaign image / video poster" that fills the width at a wide cinematic ratio on desktop (about 1.58:1) and a tall portrait ratio on mobile (about 9:16). Centred over it, offset slightly upward, sits the uppercase headline, for example "FIELD TROUSERS", in white. Below the headline, one wide pill-shaped outline button in white, fully rounded, lowercase, letter-spaced, reading "shop new arrivals", minimum width around 180px on mobile and 250px on desktop. The button fades slightly on hover; nothing else competes with the image.

## §5 Product carousel

Below the hero, on the pale background, a horizontal carousel presents seven product slides with generous vertical padding. Each slide is a single garment photograph placeholder at a 4:5 ratio, contained rather than cropped, centred in its slide, linking to a fictional product page. Invent seven colourways, for example "field trouser sky", "field trouser clay", "field trouser marigold", "field trouser moss", "field trouser ink", "field trouser bone", and "field trouser lilac". Slides carry no visible names or prices in the carousel itself; the accessible label names the product. On hover the garment image scales very slightly and gains a soft drop shadow. The carousel can be dragged or swiped; no arrows, dots, or progress bar are shown. Underneath, centred, a second pill outline button in black reads "shop all uniform".

## §6 Editorial split panels

Next, two large editorial panels sit side by side, each half the viewport width on desktop and full width stacked on mobile, with tall cover imagery (about 61.5vw tall on desktop). Use labelled placeholder boxes marked "editorial campaign image". In the top-left corner of each panel, a tiny lowercase white label names the product, and beside it an underlined "shop now" that is hidden on desktop until the panel is hovered, while remaining part of the single panel link. The panels fade in from transparent when they enter view. No headlines, prices, or body text appear on these panels.

## §7 Lower editorial bands

Below the split panels the page continues in the same rhythm: alternating full-width cinematic bands and paired half-width panels, each holding one labelled campaign placeholder and at most a tiny lowercase label in a corner. Keep these bands image-led and copy-free, preserving the long, quiet scroll. End the page plainly after the last band; a minimal footer row of tiny lowercase links (for example "shipping", "returns", "contact") is acceptable, but do not add newsletter signup, social feeds, or marketing blocks.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Panels entering view | Editorial split-panel images | Opacity fades from 0 to 1 | 300ms | ease-out | Rendered capture, both viewports |
| Hover | Carousel garment image | Scales to about 1.02 and gains a soft drop shadow | 300ms | not recorded | Measured stylesheet |
| Hover | Pill outline buttons | Opacity drops to about 0.7 | 150ms | cubic-bezier(.4, 0, .2, 1) | Measured stylesheet |
| Drag / swipe | Carousel track | Slides translate horizontally | 300ms | not recorded | Script literal |
| Hover | "shop now" label on split panels | Changes from hidden to visible | not recorded | not recorded | Measured stylesheet |
| Load / scroll | Hero headline and navigation | No entrance animation observed | not recorded | not recorded | Rendered capture |
| Ambient | Hero campaign media | Video movement, if any | not recorded | not recorded | Not observed |

Do not add marquee loops, shaking badges, parallax, or scroll-jacking; none were observed on this homepage.

## Responsive

Desktop was verified at 1440×900 and mobile at 390×844. At mobile width the hero image switches to a tall portrait crop, the headline stays centred with side padding, the pill button narrows, the navigation collapses to menu / currency / bag, and the editorial split panels stack full width. The carousel remains a horizontal swipe strip with contained 4:5 product images. Intermediate tablet widths and very large screens were not separately verified, so interpolate conservatively between the two verified states using a breakpoint near 768px. Honour reduced-motion preferences by removing the fade and hover scaling.

## What does not exist

- No prices, discounts on products, ratings, or reviews on the homepage.
- No testimonials, press logos, feature grids, or "about" storytelling sections.
- No newsletter form, popup, chat widget, or consent banner.
- No carousel arrows, dots, thumbnails, or progress indicators.
- No visible product names inside the carousel slides.
- No search field expanded by default; search is a single text button.
- No dark-mode toggle, language switcher, or account icon.

## Build

Build one static homepage with semantic landmarks: header for the announcement bar and navigation, main containing hero, carousel, split panels, and lower bands in that order. Implement the carousel as a scrollable or transform-based strip with drag and swipe support and keyboard-focusable product links. Use an intersection observer for the 300ms opacity fade of editorial panels, ensuring content is visible if scripting fails. Keep every interactive element reachable by keyboard with a visible focus outline, give each placeholder an accessible name, and keep the announcement bar and navigation fixed without obscuring the hero headline.

## Verify

- Check at 1440×900 and 390×844: black announcement bar, micro-type navigation, full-bleed hero with centred uppercase headline and one pill button.
- Confirm seven carousel slides with 4:5 contained placeholders, hover scale and shadow, and the centred "shop all uniform" pill below.
- Confirm two editorial panels side by side on desktop and stacked on mobile, labels top-left, "shop now" appearing on desktop hover, and the 300ms ease-out fade on entry.
- Confirm no prices, forms, popups, banners, arrows, or dots appear anywhere.
- Confirm all names and copy are fictional, colours come only from §1, and timings match §8A exactly.
