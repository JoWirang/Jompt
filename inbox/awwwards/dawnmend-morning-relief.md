---
title: Dawnmend Morning Relief
sourceUrl: https://www.easytomorrow.com/en
siteType: E-commerce
author: tole
tags: hangover-relief, bento-grid, product-cards, sky-blue, playful-brand
---

# Dawnmend Morning Relief

## Role

You are a front-end developer building a one-page brand home for Dawnmend, a fictional morning-after relief brand selling a jelly stick, a drinkable pouch and a liquid booster. The page is not a long scrolling story and not a shop checkout. It is a single bright bento board: a fixed white header, one large two-column grid of oversized rounded cards that fills the first screen and a little more, a slide-in menu panel, a small floating store button, and a plain corporate footer. Everything a visitor needs — the three products, a street-photo card, an about card and a media card — sits on that one board, each card a doorway labelled with a title, one short line of copy and a circular arrow button.

In order, the page contains: a fixed header on white with the DAWNMEND wordmark at the left, a centred pill toggle with two options ("Street" and "View Products"), a round sound button and a round hamburger button at the right; a right-hand slide-in menu panel with very large rounded left corners holding a parent-company mark, a language selector, two big category rows ("Brand" and "Products"), subcategory link lists, three product packshot placeholders, and a footer row inside the panel; the main bento grid described card by card below; a floating "Visit Our Store" pill with a speech-balloon label near the lower right; and a white footer with two text links, the wordmark again, small-print address lines, three round social buttons and a "Family site" dropdown.

Treat every name, product, address, number and organisation in this prompt as fictional and invented for the build. Do not substitute real brands, real companies, real addresses or real registration numbers anywhere. Product photography, packshots, characters and street scenes are labelled placeholder panels only — never embedded media, never stock imagery, never generated pictures.

Add nothing beyond this specification: no hero headline section above the grid, no testimonial wall, no ingredient table, no price list, no cart, no checkout, no newsletter form, no search, no cookie or consent banner, no popup, no chat widget and no second built page. Links that would leave the page exist as labelled links only, pointing at fictional placeholder destinations. The working interactions are the menu panel opening and closing, the language selector opening and closing, the category rows switching their subcategory lists, the card hover effects, the header hiding and returning on scroll, the floating store pill, the family-site dropdown, and a back-to-top button.

## Goal

One self-contained page that feels like a bright convenience-store shelf redesigned as a poster: a white ground, pale grey product cards, one saturated sky blue that floods a card on hover, a deep royal blue pill in the header toggle, and a single hot-pink badge. Type is one clean sans-serif throughout, set tight, with uppercase product titles at poster size and small grey descriptions underneath. The grid is the hero — there is no separate headline moment, so the cards themselves must carry the colour, the scale and the playfulness, including fanned packshot placeholders, a rising white circle behind the packs on hover, and a small mascot character peeking from card corners.

Motion is springy and short where it was measured: card backgrounds flood blue in 200 ms, a white disc rises behind the packshots over 600 ms with an elastic ease, packshot groups drift a few pixels after the pointer over 300 ms, photo cards zoom their background to 1.08 over 700 ms, the menu panel slides in 350 ms, and small controls pop with a back ease over 200–400 ms. The full measured list is in §8A. Where a duration is not recorded, do not invent one; the element simply rests in its settled state. Load nothing external, play no audio, and keep every placeholder a flat labelled panel in the measured palette.

## Rules

- Use only the fictional brand, product names, copy, address lines and numbers written in this prompt. Do not substitute real names, real products or real organisations anywhere.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills and hover states. Tints that are not listed are described in words and must be mixed from the listed values or rendered with opacity over them.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean sans-serif stack throughout.
- Motion must follow §8A, whose timings come from rendered capture, measured stylesheet values and measured script literals. Anything not listed there is not recorded and must rest settled — no invented fades, slides, parallax, counters or reveals.
- Every photograph, packshot, mascot and logo is a labelled placeholder panel with a short caption naming what belongs there. No embedded media, no external images, no icon fonts.
- Never build a cookie banner, consent bar, age gate, newsletter popup or promotional modal of any kind.
- Fictional contact details only: placeholder links use a `.example` domain and the one email address given in the footer section. Never use a real-looking address, phone number or registration number beyond the fictional ones written here.
- The header toggle, menu panel, language selector and dropdowns must work with keyboard focus as well as pointer, and every card must be reachable and readable without hover.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Paper white `#fff` — page ground, header bar, menu panel, footer, text on blue and on photographs, arrow buttons.
- Ink black `#000` — product titles, body text, footer small print, the hamburger glyph.
- Sky blue `#00a5e7` — the accent word inside product titles, and the flood colour that fills the wide product cards on hover.
- Bright sky `#15b2f5` — the flood colour that fills the smaller product card on hover, and the tint of the decorative diagonal shape inside the menu panel.
- Royal blue `#0f3bae` — the sliding pill behind the active header toggle option.
- Pale grey `#f5f5f5` — the resting fill of every product card.
- Hot pink `#f0048c` — the pill badge reading "ZERO" on the two zero-sugar cards, with white text.

Everything else is a word, not a value: description grey is a mid neutral grey; the about card is a deep navy blue, darker and duller than the royal blue; the media card is a near-black charcoal under a dark photographic dim; hairlines and dividers are black at low opacity; the rising disc behind packshots is white at roughly seventy percent opacity; photo-card overlays are black at roughly forty percent opacity; glassy tag pills on the street card are black at low opacity with a white hairline border and a heavy backdrop blur. Shadows, where a floating element needs one, are black at low opacity with a soft blur — no coloured shadows.

Type character: one humanist-geometric sans-serif with even stroke weight, slightly condensed feel at display sizes, tight letter-spacing around −0.02em, and a full weight range from regular descriptions through semibold titles to bold accent words. Product titles are uppercase, semibold, line-height near 1.3–1.4, sized fluidly with the viewport — roughly 30–42 px on desktop for card titles, with the accent word a step larger and bold. Descriptions sit near 14–19 px at line-height 1.4–1.6 in mid grey, turning white when their card floods blue. Header and menu labels are small and semibold; menu category rows are large, around 34 px and up. Footer links are about 15 px semibold; footer small print is about 12–13 px regular with generous line-height. Numerals are lining and tabular where they appear in the fictional registration line. No serif, no script, no monospace anywhere; the wordmark is drawn as bold uppercase lettering in the same sans, not as an image.

## §2 Header and toggle

The header is fixed to the top of the viewport, full width, white, above the grid, with generous padding — about 50 px vertical and 80 px horizontal on a wide desktop, tightening at narrower widths. It holds three groups. Left: the DAWNMEND wordmark, two stacked lines of bold uppercase lettering at roughly 54 px tall overall, acting as a home link. Centre: a pill toggle on a very pale grey track holding two options, "Street" and "View Products", in small semibold text; a royal-blue pill sits behind the active option — on this page neither destination is the current one, so the pill rests behind "View Products" as the nearer match, with its label in white and the other label in black. Right: a round white sound button with a speaker glyph, and a round white hamburger button with a three-line glyph, both about 48 px, both with a soft shadow so they read as floating discs on the white bar.

The header hides while the visitor scrolls down and returns on scroll up: the whole bar translates up out of view and fades, over 300 ms with the house easing given in §8A. The toggle pill, when the active option changes, slides and resizes to the new label over 300 ms while the two labels cross-fade between black and white over the same 300 ms. On narrow screens the wordmark swaps to a taller stacked variant, the toggle shrinks, and the header padding tightens; the sound button remains. The header never gains a border, a shadow band or a background tint — it is white on white, separated from the grid only by space.

## §3 Slide-in menu panel

Clicking the hamburger opens a panel that slides in from the right edge over 350 ms with a power ease, while a dim overlay fades in over 200 ms behind it; page scrolling locks while the panel is open. The panel is white, full height, about 746 px wide on desktop and full width on mobile, with its two left corners rounded at a very large radius — around 100 px on desktop — so it reads as a giant pill edge entering the screen. Inside padding is generous, about 60 px.

At the top of the panel: a small parent-company wordmark placeholder at the left, a language selector showing "en" with a chevron, and a round close button at the right. The language selector opens a small list — "kr", "jp", "cn" — by growing its height from zero to auto over 500 ms; choosing a language is a labelled link only in this build. Below, two large category rows, "Brand" and "Products", each a full-width row of big semibold text; the active row is black and the inactive row is light grey, and switching rows swaps the subcategory list beneath with a colour transition of 200 ms. A second, smaller row of links sits beside them: "Brand", "Products", "Media", "News" and "Dawnmend US" with an external-link arrow.

The subcategory area has two columns. Under a small grey eyebrow "BRAND": "About Us" and "History". Under "PRODUCTS": "DAWNMEND", "DAWNMEND JELLY STICK" and "DAWNMEND BOOSTER". Each is a plain text link, semibold, black, with a colour hover. To the right of the lists, three packshot placeholders — a pouch, a stick and a booster bottle — stand at staggered heights as flat labelled panels, and behind them a large diagonal rounded shape in bright sky at low opacity leans across the panel's right side, clipped by the panel edge. At the panel foot: "Contact Us" and "Site Map" links, a hairline divider, and the line "COPYRIGHT (C) 2026 DAWNMEND CORPORATION. ALL RIGHTS RESERVED." in small grey capitals. Closing reverses the slide over 350 ms and the overlay fade over 200 ms, then unlocks scrolling. The panel contains no form, no search field and no promotional banner.

## §4 Bento grid — left column

The main grid begins below the header with a large top margin, about 153 px on desktop, side padding of about 80 px, and a bottom padding near 44 px. It is two columns of almost equal width — roughly 855fr against 849fr — separated by a gap of about 56 px, fluid with viewport width. The left column is itself a sub-grid; the right column is a simple vertical stack. Every card has very large corner rounding, about 2.6vw, hidden overflow, and a circular white arrow button, about 40 px, with a black diagonal arrow glyph, placed at a corner. Cards are links; the whole card is the hit area.

First in the left column, spanning its full width, is the jelly stick card on pale grey. Its title reads "DAWNMEND JELLY" on one line and "STICK ZERO" on the next, uppercase, with "DAWNMEND" picked out as the sky-blue accent word. Under it, the description "Delicious zero-sugar morning jelly" in grey, and below that a hot-pink pill badge reading "ZERO". On the right side of the card, four stick packshot placeholders fan out at increasing rotation — roughly −46°, −29°, −14° and upright — rising from the lower right, each a slim labelled panel. Behind them sits the white disc, hidden below the card's bottom edge at rest.

Below it, a two-part row. Left, a plain white intro block with no card fill: the title "DAWNMEND" over "Products" in large bold uppercase, the brand word in sky blue, and beneath it the sentence "Dawnmend brings back a refreshing morning after a long night." in grey, with a small mascot placeholder — a round-headed character panel — tucked at its lower edge, mirrored horizontally. Right, the original pouch card on pale grey with a hairline border: title "DAWNMEND" with the accent treatment, description "Quick and simple / morning relief" over two lines, and a pouch packshot placeholder standing at the lower right with a small plus-badge motif beside it.

Below that row, spanning the full left column again, is the booster card on pale grey: title "DAWNMEND" over "BOOSTER ZERO", description "Rehydrate and replenish your body with our liquid formulation containing glutathione" wrapped over two lines, the hot-pink "ZERO" badge, and two booster bottle placeholders at the right, one shorter and set back, one taller in front.

Hover behaviour is shared by the three product cards and is the signature interaction of the page. On pointer entry the card fill floods sky blue — the two wide cards to the deeper sky, the pouch card to the brighter sky — over 200 ms; title, accent word and description all turn white over 200 ms; and the white disc, a circle about eighty percent of the card width, rises from below the bottom edge to sit behind the packshots, travelling to about thirty percent of its height visible, over 600 ms with an elastic ease that overshoots slightly and settles. While the pointer moves inside the card, the packshot group drifts a few pixels against the pointer — offset by five percent of the distance from card centre — easing over 300 ms, and returns to rest on leave. On leave the flood drains back to pale grey over 200 ms, text returns to black, grey and sky, and the disc sinks back below the edge over 600 ms elastic. Touch devices show the resting state only; nothing is hidden behind hover.

## §5 Bento grid — right column

The right column opens with the street card, a tall photographic card with an aspect ratio near 849 by 565. Its background is a labelled placeholder panel for a bright street scene with the mascot character among shopfronts; a dark overlay at roughly forty percent black keeps white text legible. The title "DAWNMEND STREETS" sits large, white, semibold, uppercase at the lower left, with a row of small glassy tag pills above it — translucent black fill, white hairline border, heavy backdrop blur, white 12 px text — reading "Street", "Character" and "City". A small mascot placeholder peeks over the card's lower right corner, cropped by the card edge. On hover the background panel scales from 1 to 1.08 over 700 ms with a smooth in-out curve, clipped by the card's rounded corners; the text does not move.

Below it, a row of two equal cards with a gap near 15 px. Left, the about card on deep navy blue: title "About Us" in large white semibold at the top left, a large pale circle at low opacity bleeding off the upper area as decoration, and a mascot character placeholder standing at the lower right, cropped at the card's bottom edge. Right, the media card on charcoal under a dimmed photographic placeholder of a film set: title "Media" in large white semibold, and beneath it two small white labels, "TV Commercials" and "Viral Videos", stacked as a quiet list. Both cards carry the circular white arrow button. The media card's background scales to 1.08 on hover over the same 700 ms curve as the street card; the about card does not zoom, because its ground is flat colour. Neither card floods blue — the flood belongs to product cards only.

The two columns end at roughly the same height, so the board reads as one composed rectangle rather than two independent stacks. No card carries a price, a rating, a review count or a buy button; the arrow button is the only call to action, and it is decorative inside the card link.

## §6 Floating store button and back-to-top

Near the lower right of the viewport, above the footer, sits a floating cluster. Its main element is a pill button labelled "Visit Our Store" with a small storefront glyph, white on black or black on white depending on scroll position, with a soft shadow. Above it, a small speech-balloon label with a triangular tail reads "Visit Our Store" as a teaser; it pops in after a one-second delay on load, scaling from half size and fading in over 300 ms with a back ease. Hovering the cluster swaps the balloon for a short stack of store links that rise 30 px and fade in over 400 ms with a back ease and a 100 ms stagger between them, while the balloon shrinks away over 300 ms; leaving reverses the swap. The store links are labelled placeholders pointing at a `.example` destination. A separate round back-to-top button with an upward arrow sits below the cluster; clicking it smooth-scrolls to the top over 500 ms. When the footer enters view, the whole cluster hides so it never covers the small print. On mobile the cluster shrinks to the pill alone and the balloon does not appear.

## §7 Footer

The footer is white, full width, with side padding matching the grid, top padding near 60 px and bottom padding near 58 px. Its first row holds two semibold text links, "Contact Us" and "Site Map", at the left. A hairline divider in black at low opacity crosses the full width below them. The main footer row then splits: at the left, the DAWNMEND wordmark in bold uppercase, and beneath it the small-print block in grey, line by line — "Dawnmend Corporation: 295 Sunrise-ro, Bundang-gu, Seongnam-si" as a fictional address; "Business Registration Number: 000-00-00000" as an obviously fictional number; "Customer Contact: hello@dawnmend.example"; then three product credit lines naming each product with its fictional distributor and manufacturer; and finally "COPYRIGHT (C) 2026 DAWNMEND CORPORATION. ALL RIGHTS RESERVED." At the right of the row, three round social buttons with simple glyphs — video, photo and message — as labelled placeholder links, and below them a "Family site" dropdown: a bordered pill that opens a small list upward — "Dawnmend Corp.", "Dawnmend Holdings", "Q.one" and "Serve Q" — each a labelled placeholder link. The dropdown list scales from 0.8 and fades in over 200 ms with a back ease, and reverses on close or on an outside click. The footer has no newsletter field, no app-store badges and no payment marks.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then measured script literals. Anything not listed is not recorded and must rest settled. Loader, spinner and consent artefacts are excluded; none are to be built.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page wrapper | Load | Opacity 0 to 1 fade-in | 600 ms | ease-in-out | Rendered capture, both viewports |
| Header bar | Scroll down / up | Translate up out of view and fade, then return | 300 ms | cubic-bezier(.66,.1,.37,.94) | Stylesheet |
| Toggle pill | Active option change | Slide and resize to new label; labels cross-fade black/white | 300 ms | power2.inOut | Script literal |
| Toggle container | Route change | Fade out when hidden | 200 ms | cubic-bezier(.66,.1,.37,.94) | Stylesheet |
| Menu panel | Hamburger click | Slide in from right, x 100% to 0 | 350 ms | power2.inOut | Script literal |
| Menu overlay | Panel open/close | Opacity 0 to 1 and back | 200 ms | power2.inOut | Script literal |
| Language list | Selector click | Height 0 to auto and back | 500 ms | power2.inOut | Script literal |
| Category rows | Row switch | Text colour active/inactive swap | 200 ms | cubic-bezier(.66,.1,.37,.94) | Stylesheet |
| Product card fill | Hover in/out | Background pale grey to sky blue and back | 200 ms | power2.inOut | Script literal |
| Product card text | Hover in/out | Title, accent and description colour to white and back | 200 ms | ease | Rendered capture, desktop |
| White disc behind packs | Hover in/out | Rise to 30% visible / sink to 100% hidden | 600 ms | elastic.out(1,1) | Script literal |
| Packshot group | Pointer move in card | Drift offset by 5% of distance from centre; return on leave | 300 ms | default (not recorded) | Script literal |
| Photo card background | Hover in/out | Scale 1 to 1.08 and back | 700 ms | cubic-bezier(.46,.03,.52,.96) | Rendered capture, desktop |
| Arrow buttons and links | Hover | Colour and background transitions | 200–300 ms | cubic-bezier(.66,.1,.37,.94) | Stylesheet |
| Floating cluster | Footer enters / leaves view | Fade and translate out of the way, then return | 300 ms | cubic-bezier(.66,.1,.37,.94) | Rendered capture, both viewports |
| Wordmark variant | Header state change | Cross-fade between logo variants | 200 ms | cubic-bezier(.66,.1,.37,.94) | Rendered capture, both viewports |
| Speech balloon | Load, after 1000 ms delay | Scale 0.5 to 1, fade in, rise to rest | 300 ms | back.out(1.7) | Script literal |
| Store link stack | Cluster hover | Rise 30 px and fade in, 100 ms stagger; balloon shrinks away | 400 ms / 300 ms | back.out(1.7) | Script literal |
| Family-site dropdown | Click | Scale 0.8 to 1 and fade in; reverse on close | 200 ms | back.out(1.7) | Script literal |
| Back-to-top | Click | Smooth scroll to top | 500 ms | not recorded | Script literal |
| Route change | Navigation | Scroll reset to top | 500 ms | not recorded | Script literal |
| Smooth scrolling | Wheel / touch | Inertial smooth scroll for the whole page | not recorded | not recorded | Script presence only |
| Card entrance on scroll | Scroll into view | not recorded | not recorded | not recorded | Not observed |
| Mascot idle motion | Rest | not recorded | not recorded | not recorded | Not observed |

Reduced-motion preference must disable the elastic disc, the packshot drift, the photo zoom and the smooth scrolling, leaving instant state changes with the same end states.

## Responsive

Three measured breakpoints govern the layout: 1366 px, 1024 px and 700 px. Above 1366 px the board uses its widest padding — 80 px sides, 50 px header vertical — and fluid type at its largest. Between 1025 px and 1366 px paddings tighten to about 53 px sides and 34 px header vertical, the menu panel narrows to about 483 px with a 66 px corner radius, and card titles step down. At 1024 px and below the header padding becomes about 22 px vertical and 50 px horizontal, the toggle grows taller for touch, the menu panel takes the full width with a smaller corner radius, and the footer information stacks into one column. At 700 px and below the two grid columns stack into one: product cards, intro block, street card, then the about and media cards side by side in a row that itself stacks on very narrow screens; side padding drops to about 20 px; the street card swaps to a portrait-cropped placeholder; card titles use their minimum sizes; the floating cluster reduces to its pill. Card aspect ratios are preserved with minimum-height ratios so packshot placeholders never collapse. Hover-only effects simply do not fire on touch; every card remains a full link with its resting colours. Nothing is hidden on mobile that carries information — the sound button, toggle and both footer link rows all remain, only smaller.

## What does not exist

No hero headline, sub-headline or call-to-action row above the grid. No prices, discounts, star ratings, review counts or buy buttons on any card. No cart, checkout, account, login or search. No ingredient list, nutrition table, usage instructions or health claims beyond the one-line card descriptions. No testimonial, press logo row, award badge or statistics band. No newsletter form, app banner, cookie banner, consent bar, age gate or promotional popup. No video player, audio track or autoplay media — the media card is a labelled placeholder, and the sound button toggles nothing audible in this build. No map, no store locator list, no FAQ accordion, no blog or news list on the page itself. No second built page: Brand, Products, Media, News, Street and every product destination are labelled links only. No dark mode. No loading screen or spinner. If it is not described above, it is not on the page.

## Build

Build one self-contained page with semantic landmarks: a header, a nav for the menu panel, a main containing the grid, and a footer. Use CSS grid for the board — two near-equal columns on desktop, the left column as a sub-grid with the wide cards spanning both of its tracks — and flex rows inside cards. Drive fluid sizes with viewport units and clamp() so titles, gaps and corner radii scale as specified between breakpoints. Implement the card hover flood, disc rise and packshot drift with a small script that sets transforms and background colours with the §8A durations and easings; a spring or elastic easing function is required for the disc, and a back ease for the small pop-ins. Implement the menu panel, language list and dropdowns as toggleable regions with aria-expanded, focus trapping while the panel is open, and Escape to close. Implement header hide-on-scroll with a scroll listener that compares direction, throttled by animation frame. Smooth scrolling may use a lightweight inertial scroller, disabled under reduced-motion and never trapping the menu panel's own scroll. All placeholders are flat panels in the measured palette with a centred caption in small semibold text naming the missing artwork — for example "Jelly stick packshot", "Street scene with mascot", "Mascot character". The wordmark is live text. No external fonts, images, scripts or stylesheets; no analytics; no network requests at all.

## Verify

Check the board at a wide desktop width, at 1366 px, at 1024 px, at 700 px and at a narrow phone width: two columns become one, nothing overlaps, packshot placeholders stay inside their cards, and the footer stacks cleanly. Hover each product card: the fill floods in 200 ms, text turns white, the disc rises with a visible elastic settle over 600 ms, packshots drift after the pointer and return on leave. Hover the street and media cards: backgrounds zoom to 1.08 over 700 ms without breaking the rounded corners. Open and close the menu panel, language list and family-site dropdown by pointer and keyboard; confirm scroll locks only while the panel is open and Escape closes it. Scroll down and up: the header hides and returns over 300 ms. Confirm the speech balloon appears after about a second, the store stack rises with its stagger on hover, and the cluster hides over the footer. Search the finished file for any hex value outside the seven listed, any real brand or company name, any non-placeholder link, and any banner or popup element — there must be none. Finally, enable reduced-motion and confirm the page is fully usable with instant state changes.
