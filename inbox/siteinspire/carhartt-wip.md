---
title: Harlow Field Supply — Workwear Storefront
sourceUrl: https://carhartt-wip.com
siteType: E-commerce
author: tole
tags: workwear, storefront, editorial, product-grid, minimal
---

# Harlow Field Supply — Workwear Storefront

## Role

You are a front-end builder recreating the structure, rhythm, and interaction character of a workwear fashion storefront homepage. Build a single self-contained page for a fictional label, Harlow Field Supply. Match the layout logic described below, not any real brand, product, photograph, or copy.

## Goal

Produce a homepage that reads as a confident, utilitarian clothing store: a black utility header, a large seasonal hero, category tiles, editorial shopping banners, a dense product rail with prices, and a plain, information-heavy footer with a newsletter form. The page should feel editorial and sparse rather than promotional — big imagery, small bold text, almost no decoration, square corners everywhere.

## Rules

- Use only the fictional brand, product names, prices, and copy given in this specification. Invent nothing that resembles a real label, real product line, or real place.
- Every photograph or illustration is a labelled placeholder box (for example, a flat grey panel captioned "Hero image — seasonal illustration"). Never hotlink or embed external media.
- All links point to fictional destinations ending in `.example` (for example `https://harlowfield.example/men`). Contact addresses, if shown, use the same fictional domain.
- Square corners throughout: no border radius on buttons, cards, inputs, or images. The only circles allowed are the small round preference toggles in the newsletter form.
- Do not add a cookie banner, consent wall, newsletter popup, chat widget, sale countdown, or promotional overlay of any kind.
- Motion must follow the measured values in §8A exactly. Do not invent durations for anything marked "not recorded".
- Keep text small and bold by default; let imagery carry the page. No drop shadows, gradients, or decorative dividers beyond hairline rules.

# Replica Specification

## §1 Palette and type

The palette is a strict black-and-white system with a grey ladder and one loud accent. Measured values, and the only colours to use:

- `#000` — header background, primary text, primary buttons.
- `#fff` — page background, header text, button text on black.
- `#de141f` — the single accent red, reserved for seasonal lettering, sale or "new" emphasis, and small highlights. Use it sparingly; most of the page never shows it.
- `#555` — dark grey for disabled or de-emphasised text.
- `#737373` — mid grey for secondary text, footer legal links, placeholders, and hover states.
- `#f3f3f3` — light grey for toggle tracks and quiet panel fills.
- `#efefef` — image grey, the flat background behind product placeholder boxes.

Type is a single neo-grotesque sans-serif family in two weights only: regular (400) and bold (700). It has a plain, slightly condensed, workwear-label character — even stroke, tight apertures, no decorative terminals. Use any comparable grotesque; do not use a serif, a display face, or a rounded sans anywhere. The size scale is stepped and compact: 11px for fine print, 14px for navigation, body text, product names, and prices (the workhorse size), 16px, 20px for form headings, 32px, 48px for section headings on large screens, and up to 80–120px only for oversized editorial words if a banner needs one. Line height is 140% at text sizes and tightens to 110–120% at display sizes. Headings and navigation are bold; body copy is regular; almost nothing is uppercase except small labels. Letter spacing is normal — the boldness, not tracking, creates the hierarchy.

## §2 Header

A full-width black bar sits at the top and stays visually heavy: white bold 14px text on `#000`, generous horizontal padding on large screens, tighter on small ones. On the left, a small square logo placeholder box beside the wordmark "Harlow Field Supply" in bold. Centre-left, the primary navigation: Men, Women, Accessories, Stores. Each of the first three carries a small downward chevron affordance indicating a sub-category menu; Stores is a plain link. On the right, a utility cluster: Search, Login, Bag — plain bold text links, no icons on desktop. A skip-to-content link exists for keyboard users and is visually hidden until focused.

Hover behaviour is uniform: link text shifts from white to mid grey `#737373` and gains a 2px underline offset below the baseline; chevron icons shift colour with the same timing (see §8A). Disabled or inactive items fall back to dark grey. On narrow screens the centre navigation and the Search/Login text links disappear; the right cluster collapses to a magnifier icon, the Bag link, and a hamburger icon that opens the menu as a drawer sliding in from the right over a dimmed overlay. The header height is fixed and page anchors offset below it.

## §3 Seasonal hero

Below the header, a full-bleed seasonal hero fills the viewport width. The placeholder box is a wide landscape panel (roughly 2:1 on desktop, taller and nearer 4:5 on mobile) captioned "Hero image — seasonal illustration: decorated tree and wrapped parcels rising from an open crate, red snow-capped greeting lettering above". The red accent `#de141f` lives mainly inside this artwork; the surrounding chrome stays black and white.

Overlaid or directly beneath the hero, two plain bold shopping links sit side by side: "Shop Men" and "Shop Women". They are text links with underlines, not filled buttons — the store's voice is deliberately flat. There is no headline paragraph, no sub-copy, and no call-to-action button block; the image plus the two links are the entire hero. A visually hidden page heading ("Homepage") exists for assistive technology only.

## §4 Category tiles

A row of three large category tiles follows: Jackets, Field Pant, Knits. Each tile is a tall portrait placeholder image (model wearing the category, shot plainly against a neutral ground) with the category name in bold beneath or overlaid at the lower edge, followed by small "Shop Men" / "Shop Women" text links — except the middle tile, which carries a single "Shop Now" link. Tiles sit edge to edge with narrow gutters, no card borders, no shadows, no rounded corners. On desktop the three tiles share one row; on mobile they stack or pair up, each still full-bleed within the page padding. Image areas use the image-grey `#efefef` fill behind the placeholder label so the grid reads as a calm grey rhythm before any imagery loads.

## §5 Editorial banners

After the tiles, a sequence of wide editorial banners alternates imagery and bold type. Reproduce four beats in this order:

1. "Ease Into It" — a relaxed-fit story banner with Men / Women links, a "Shop Now" link, and a quieter "See all" link.
2. "Icons" — a heritage-pieces banner with the same link pattern: Shop Men, Shop Women, Shop Now, See all.
3. "The Winter 2026 Collection" — a seasonal collection banner with Men / Women links only.
4. "Pants" — a trouser-focused banner with Shop Men / Shop Women links.

Each banner is a wide placeholder image (16:9 on desktop) with the heading set large and bold — up to 48px on large screens — placed over or directly under the image, and the shopping links in 14px bold beneath it. Some banners pair a wide image with a narrower portrait image beside it, forming an uneven two-column editorial spread rather than a uniform grid. Keep generous white space between banners; the page breathes through spacing, not ornament. No body copy accompanies any banner — heading plus links only.

## §6 Product rail

A product rail presents eight products in a four-column grid on desktop (two columns on smaller screens), each cell on white with the placeholder image on `#efefef`. Every product cell contains, in order: a portrait placeholder box (front view; a second view exists for hover or swipe, but its swap timing is not recorded — implement an instant swap or none), a small "New" label where applicable, the product name in bold 14px, a "Colour" line naming the colourway in regular 14px, and the price in bold. Use these fictional products and prices:

- Long-Sleeve Paisley Pyjama Set — New — Paisley Print, Carbon — 142,00 €
- Half-Zip Script Sweatshirt — New — Duck Blue, Moon Wash — 154,00 €
- Fair Isle Scarf — New — Fair Isle Jacquard, Field Brown — 94,00 €
- Tyson Sweat Pant — New — Black — 94,00 €
- Double-Knee Work Pant — New — Black, Light Stone Washed — 134,00 €
- Single-Knee Pant — New — Black, Tobacco Used Wash — 134,00 €
- Active Work Jacket — New — Field Brown, Rinsed — 174,00 €
- Single-Knee Pant — Salt, Rinsed — 114,00 €

The whole cell is one link to a fictional product page. There are no star ratings, review counts, discount badges, wishlist hearts, or quick-add buttons. Prices use the comma decimal format shown. The rail has no visible section heading; it simply follows the banners, separated by white space.

## §7 Footer and newsletter

The footer is white, plain, and text-led, with large top padding. Its first block is a newsletter form, left-aligned and capped at a readable width: a bold 20px heading "Sign up for the latest news from Harlow Field Supply", an email input with a hairline mid-grey ring, square corners, and the placeholder "Email address", and a black square "Subscribe" button with white bold text that lightens to mid grey on hover and sits disabled in light grey until the field is valid. Below the field, two round preference toggles labelled "Men's" and "Women's", then small mid-grey privacy copy explaining data processing with an underlined "Privacy Notice" link and a note that unsubscribing is free at any time.

Beneath the form, two link columns (stacked halves on mobile, horizontal rows on desktop): a service column — Editorial Archive, FAQ, Returns, Contact, App, Jobs, History, Brands, Sustainability, Right of Withdrawal — and a social column — Instagram, Facebook, SoundCloud, YouTube, Pinterest. All links are 14px, black, turning mid grey with an underline on hover. The bottom row holds a country selector button labelled "Northland", legal links (Imprint, Privacy policy, Terms and Conditions, Accessibility, GCC) in mid grey, and a closing line "© 2026 Harlow Field Supply" in mid grey beside a small square logo mark. A language pair "English / Deutsch" appears near the product area as plain text links. Do not include any cookie-settings control, consent text, or tracking notice in the footer.

## §8A Motion Table

Motion on this page is minimal and fast: short colour fades and one panel slide. The durations and easings below were measured in a rendered capture at desktop (1440×900) and mobile (390×844) sizes; anything not observed in that capture is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Header and footer text links | Text colour and icon fill shift (white→mid grey or black→mid grey), with the 2px underline affordance | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Navigation chevron and utility icons | Icon fill colour shifts | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Link pseudo-elements | Underline/affordance opacity transitions | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Utility buttons | Text colour and icon fill shift | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Panel open | Slide-in panel / drawer from the right | Slides in from the right edge | 200 ms | ease-in-out |
| Panel open | Dimmed overlay behind the panel | Background fades in to black at roughly one-third opacity | 200 ms | ease-in-out |
| Panel / menu close | Drawer and overlay | Reverse slide and fade | not recorded | not recorded |
| Hover | Subscribe and primary buttons | Background shifts black→mid grey | not recorded | not recorded |
| Accordion expand | Sub-category lists | Grid-row expansion with opacity | not recorded | not recorded |
| Hover | Product cell image | Front view swaps to alternate view | not recorded | not recorded |
| Scroll | Hero, banners, product rail | No scroll-triggered reveal was observed; content is simply present | not recorded | not recorded |
| Page load | Hero and tiles | No entrance animation was observed | not recorded | not recorded |

Respect `prefers-reduced-motion`: when the user requests reduced motion, remove the drawer slide and fades and show state changes instantly.

## Responsive

Breakpoints measured in the styles are 640px, 768px, 1024px, 1090px, 1280px, and 1536px, with 1024px doing most of the work. At and above 1024px: full header navigation with Search/Login/Bag text links, three category tiles in a row, four-column product grid, footer link rows horizontal, larger section headings (48px) and wider page padding. Below 1024px: header collapses to logo, magnifier, Bag, and hamburger with a slide-in drawer; tiles and banners stack; the product grid drops to two columns; footer columns become two stacked halves and the newsletter field and button stack vertically. Hover-dependent affordances (chevron reveal buttons) are hidden on touch devices via a no-hover media query, and pointer-fine-only hover fills do not apply on touch.

Honest limits: a rendered capture was obtained at desktop (1440×900) and mobile (390×844) sizes and the §8A timings come from that capture; exact rendered spacing, image crop behaviour at intermediate widths, drawer contents, and any carousel behaviour are still not verified and are described only where the markup, styles, or capture prove them. Treat unlisted responsive behaviour as not recorded rather than guessing it.

## What does not exist

- No cookie or consent banner, popup, or overlay of any kind — do not build one.
- No sale countdown, promotional ribbon, discount badges, star ratings, reviews, wishlist, or quick-add controls.
- No rounded corners, drop shadows, gradients, glass effects, or decorative illustration beyond the seasonal hero artwork.
- No serif or display typeface, no uppercase shouty headlines, no body-copy paragraphs in the shopping sections.
- No chat widget, back-to-top button, sticky add-to-cart bar, or floating social rail.
- No real brand names, product names, prices, photographs, or external links — everything is fictional and placeholder-based.
- No measured scroll animations, parallax, marquees, or auto-playing carousels; do not add them.

## Build

Build one self-contained HTML page with embedded styles and a small script only for the mobile drawer (open/close with the §8A slide and overlay fade, Escape to close, focus returned to the hamburger) and for enabling the Subscribe button once a plausible email is typed. Use semantic landmarks: header, nav, main, footer, a visually hidden top-level heading, and real links and buttons throughout. Placeholder boxes are flat panels in `#efefef` (hero and banners may use a slightly deeper grey) with a centred caption naming the intended image; keep aspect ratios with CSS so the layout never shifts. All fictional links use the `.example` domain. The page must work with the script disabled except for the drawer and button state, and must honour reduced-motion preferences.

## Verify

Check the finished page against this list before calling it done:

- Header is black with white bold 14px links; hover turns links mid grey with a 2px underline over 200 ms.
- Hero shows one wide placeholder, the red accent appears only inside the seasonal artwork description, and Shop Men / Shop Women are plain text links.
- Three category tiles, four editorial banners in the specified order, and eight products in a four-column desktop grid with comma-format prices.
- Only the seven palette colours in §1 appear anywhere; corners are square except the two newsletter toggles.
- Footer contains the newsletter form with disabled-until-valid Subscribe button, both link columns, the country selector, and the legal row — and no consent or cookie control.
- At 390px wide the header collapses to magnifier, Bag, and hamburger; the drawer slides in from the right in 200 ms over a fading overlay; the product grid is two columns.
- No external media, no real brand or product names, no non-`.example` links, and no animation durations other than those in §8A.
