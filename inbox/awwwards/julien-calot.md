---
title: Milo Varen — Teeming Worlds
sourceUrl: https://www.juliencalot.com
siteType: Art, Culture & Media
author: tole
tags: artist-portfolio, painting-gallery, series-slider, poster-grid, art-shop
---

# Milo Varen — Teeming Worlds

## Role

You are a front-end developer building a one-page portfolio and small art shop for Milo Varen, a fictional visual artist who paints crowded, joyful worlds: expressive figures, animals, busy cities, seas, forests and inner landscapes, all rendered as dense fields of colour. The page is the artist's home: it must feel like walking into a bright studio wall covered edge to edge with paintings, organised two ways at once — by series and by individual work — with a quiet shop layer (a basket) sitting behind the art rather than in front of it.

In order, the page contains: a full-screen loader showing a hand-drawn signature being stroked in above a percentage counter; a fixed header with a compact uppercase wordmark at the left, two view switches ("By series" and "By colours"), a menu control, and a basket link with a count; a hidden full menu listing Artwork, Drawings, Embroideries, About and Contact; a right-hand basket drawer that starts empty; a long vertical stack of eleven full-viewport series panels, each a full-bleed painting placeholder with the series name, its year range and its piece count set in white over the image; a dense poster grid of one hundred individual works, each a painting placeholder whose title caption slides into view on hover; and a small footer with a copyright line, a social link and a legal link.

Every name, series title, work title and image in this prompt is fictional and invented for the build. Do not substitute any real artist, real painting, real gallery or real shop anywhere. The paintings themselves are labelled placeholder panels describing what belongs there; the design's energy comes from their number, density and varied proportions, not from embedded media.

Add nothing beyond this specification: no newsletter form, no search, no filters beyond the two view switches, no account area, no checkout flow beyond the basket drawer's empty state, and no second built page. Menu and footer destinations exist as labelled links only.

## Goal

One self-contained page on a near-white ground with black uppercase micro-typography, where the artwork placeholders supply all of the colour. The chrome is deliberately tiny and quiet — navigation and captions at label size, series titles only modestly larger — so that eleven full-screen paintings and a hundred posters dominate. Motion is measured and specific: the header colour eases over 1500 ms when it crosses between light and dark sections, navigation links fade to 60% opacity over 400 ms on hover, the basket drawer slides in over 500 ms, poster captions and link underlines sweep over 500 ms, and the loader signature draws itself stroke by stroke with the per-stroke timings in §8A. Where a duration is not recorded, do not invent one. Load nothing external and play no audio.

## Rules

- Use only the fictional artist name, series titles and work titles written in this prompt. Do not substitute real names or real artworks anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Painting placeholders are flat panels in those greys with a short label; their colourfulness is described in words, never painted with extra hex values.
- Type is described by character only. Do not name or load any proprietary font; use a generic grotesque sans-serif stack, condensed and heavy for display labels, regular for body text.
- Motion must follow §8A, whose timings come from rendered capture, measured stylesheet values and measured script literals, in that order of authority. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- The loader must never trap the visitor: it completes on its own, and with scripting disabled the page is simply present and readable with no overlay covering it.
- Respect reduced-motion preferences: skip the loader drawing, show everything settled and fully opaque at once, and remove all transitions.
- All links point to in-page anchors or to addresses ending in .example. The contact address, where one is needed in the menu, is studio@milovaren.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: dense painting, blue horses crossing a yellow field".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Keep counts consistent everywhere they repeat: eleven series, one hundred posters in the grid, and a basket count of zero.

## §1 Palette and type

Measured palette — seven values, no others:

- Page ground, an ultra-light warm grey: `#fafafa`
- Panel and drawer white: `#ffffff`
- Ink black for text, wordmark and rules: `#000000`
- Body grey for secondary text: `#333333`
- Muted grey for captions and disabled states: `#999999`
- Hairline grey for borders and separators on light ground: `#dddddd`
- Mid grey for placeholder fills and empty-state marks: `#b3b3b3`

White text sits directly on the series paintings; black text sits on the pale ground. The header switches between black and white lettering depending on the section beneath it. There is no accent colour in the chrome at all — saturation belongs entirely to the described paintings.

Type character: a grotesque sans-serif in two voices. Display voice — condensed, very heavy (weight 900), uppercase, tight letter-spacing — for the wordmark, series titles, navigation, captions and buttons. Text voice — regular weight, sentence case, generous 1.6 line-height — for the few descriptive lines. Measured base sizes at the design width, scaling fluidly with viewport width: wordmark 34 px; series title 23 px; medium title 18 px; small title 15 px; body text 12 px; price 12 px; product description 10 px; medium link 10 px; navigation, info captions, small links and buttons all 8 px. The shock of the design is how small everything is: labels read like captions pinned under paintings in a gallery, never like marketing headlines. Corners are square throughout; the measured corner radius is zero. Hairlines are 1 px.

## §2 Loader

A full-viewport overlay on the pale ground. Centred, a hand-drawn signature — the artist's name as a loose ink scrawl — draws itself stroke by stroke, each stroke a separate path animated in sequence (per-stroke timings in §8A). Beneath or beside it, a percentage counter in the display voice counts from 000% to 100% in three-digit form. When the count completes, the loader lifts away and the header and first series panel are revealed; the header's colour transition (1500 ms, §8A) belongs to this moment and to later section crossings. The loader appears once, on arrival. With scripting disabled or reduced motion requested, it does not appear at all.

## §3 Header and menu

A fixed header, full width, transparent, sitting above everything. Left: the wordmark "MILO VAREN" in the display voice, compact and uppercase, linking to the top of the page. Centre or right, two view switches in label type: "By series" and "By colours", the active one marked. Right: a "Menu" control and a basket link reading "Basket" with a count of 0 beside it. Header lettering is white over the dark series paintings and black over the pale poster grid, cross-fading over 1500 ms (§8A). Navigation links fade to 60% opacity over 400 ms on hover (§8A), and text links carry a 1 px underline that sweeps in from the left over 500 ms while the resting underline sweeps out (§8A).

Opening the menu reveals a panel listing, in large display type: Artwork, Drawings, Embroideries, About, Contact — each a labelled link to an .example address or in-page anchor — with the studio email studio@milovaren.example at the foot. On narrow screens the menu becomes a full-height sheet sliding in from the side over 500 ms with a dimmed overlay fading to half opacity over 500 ms; closing reverses over 600 ms for the sheet and 400 ms for the overlay (§8A). A floating pill-shaped variant of the navigation background fades its background colour over 500 ms when it detaches from the header (§8A).

## §4 Basket drawer

Clicking the basket link opens a drawer from the right edge: the panel slides in over 500 ms while its dimmed backdrop fades in over 500 ms (§8A). Inside, in label type: a heading "Basket", an empty state reading "No items found.", a subtotal line "Subtotal" with "$0.00", and a checkout button. The drawer is a visual state only — there are no products to add from this page, no quantities to change and no payment step. A close control returns the drawer and backdrop to rest. The basket count in the header stays at 0.

## §5 Series stack

The main body opens with eleven full-viewport panels stacked vertically, one per series, each exactly the height of the screen with its painting placeholder filling the whole panel edge to edge, labelled with a one-line description of the imagined canvas. Over the image, in white display type: the series title, its year range (start year and end year on separate lines or separated by a short 1 px white rule), and its piece count as a two-digit number followed by the word "Pieces". The content row is spread across the panel width — dates at one side, title and count at the other — aligned to the panel's lower or middle band, never centred as a hero headline. Scrolling moves from painting to painting like turning the pages of a catalogue; each panel is a link to an .example series address. The eleven fictional series, with their year ranges and piece counts:

1. Meditants of the Valley — 2024–2025 — 21 pieces
2. Landscape of the Mind I — 2025–2026 — 07 pieces
3. Animalia — 2025–2026 — 14 pieces
4. Seascapes — 2024–2025 — 06 pieces
5. Landscape of the Mind II — 2024–2025 — 10 pieces
6. Daydreaming — 2022–2023 — 33 pieces
7. Passengers — 2022–2023 — 13 pieces
8. World Tour — 2019–2020 — 08 pieces
9. Moonlight — 2019–2020 — 11 pieces
10. Flowers — 2022–2023 — 06 pieces
11. Early Work: Dot Paintings — 2015–2018 — 13 pieces

A "next series" hand-lettered cue — the words drawn as ink strokes rather than set in type — may appear at the foot of a panel; its stroke timings are recorded in §8A. No other overlay, badge or button sits on the paintings.

## §6 Poster grid

Below the series stack, on the pale ground, a dense grid of one hundred poster cards — the individual works. Each card is a painting placeholder of varied proportion (portrait, landscape and near-square mixed irregularly, as canvases of different sizes hung salon-style), with a caption strip beneath or overlaid at its foot: the work's title in 8 px uppercase display type, held inside an overflow-hidden mask. At rest the caption text is translated up out of its mask and hidden; on hover it slides down into view over 500 ms, and slides away again over 500 ms when the pointer leaves (§8A). Cards are links to .example work addresses. The grid is tight, with narrow gutters, and runs long — this is the bulk of the page, a wall of a hundred small paintings. Fictional work titles cycle through invented names in the same spirit, for example: The Wasp, The Night Moth, Festival Day, The Blue Horse, The Mirage, The Monkey and the Fox, Blue Birds, The Dance, The Stream, Venice of the Mind, The Little Tiger, The Torrent, The Revelation, The Wolf, The Glaciers, The Whale, The Leopard Ray, The Kite, The Sun and the Wind, The Crane, The Blue Forest, The Stag, The Garden at Night, The Shark, Two Wolves in the Night, Aura, Midnight, The Poppies, The Cat, Burst of Sunlight, Tropical Rain, The Passengers, The Solitude, The Crossing, Horizon, The Terrace, Flowers, The Party, The Wolf and the Bird, The Fox, The Mountains, The Clouds, The Sad Boy, The Market, The Pink Balloon, The Crow, Three Butterflies, The Phoenix, The Dolphins, The Blue Bird, The Rainbow, Blue Portrait, The Siesta, The Lovers, The Sleeping Girl, The Parrot, Pink Evening, The Walker, The Bear, The Lion Cub, The Dream, When the Sun Sets, The Depths, The Birth, The Lynx and the Scorpion, The Ocelot, The Cheetah and the Butterfly, The Water Cycle, The Valley, Pollen Season, The Island, The Hills, The Lagoon, The Mountain. Repeat and vary titles as needed to reach one hundred cards; every title stays fictional. Each placeholder label describes its imagined canvas in a few words, for example "Placeholder: dense painting, a blue horse among yellow figures".

## §7 Footer

A small footer on the pale ground, separated by a hairline: at the left, "© Milo Varen 2025" in label type beside a compact black version of the wordmark; at the right, two text links, "Instagram" and "Legal", both pointing to .example addresses, with the same 500 ms underline sweep as other text links. Nothing else: no newsletter field, no address block, no award logos.

## §8A Motion Table

Timings are listed in order of authority: rendered capture first, then measured stylesheet values, then measured script literals. Anything not listed is not recorded — leave it settled rather than inventing a duration.

| Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|
| Hover on / off | Header navigation links | Opacity fades between 1 and 0.6 | 400 ms | 0 ms | ease | Rendered capture, desktop |
| Loader completes; header crosses light/dark sections | Header | Lettering colour cross-fades black ↔ white | 1500 ms | 0 ms | cubic-bezier(0.75, 0.25, 0.25, 0.75) | Rendered capture, desktop and mobile |
| Basket link clicked | Basket drawer panel | Slides in from the right | 500 ms | 0 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, desktop |
| Basket link clicked | Basket backdrop | Fades in | 500 ms | 0 ms | ease | Rendered capture, desktop |
| Navigation detaches (mobile) | Floating navigation background | Background colour fades | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, mobile |
| Menu closes (mobile) | Menu wrapper | Colour/opacity state clears after a hold | 0 ms | 500 ms | linear | Rendered capture, mobile |
| Hover on / off | Text link underline | 1 px underline sweeps in from left; resting underline sweeps out | 500 ms | 150 ms in, 0 ms out | cubic-bezier(0.75, 0.25, 0.25, 0.75) | Stylesheet |
| Hover on / off | External-link icon | Icon shifts | 400 ms | 0 ms | cubic-bezier(0.75, 0.25, 0.25, 0.75) | Stylesheet |
| Hover on / off | Outline and submit buttons | Background fill sweeps; label colour inverts | 300 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Stylesheet |
| Menu opens (mobile) | Menu sheet | Slides in from the side | 500 ms | 0 ms | cubic-bezier(0.8, 0, 0.2, 1) | Stylesheet |
| Menu opens (mobile) | Menu overlay | Fades to 0.5 opacity | 500 ms | 0 ms | cubic-bezier(0.8, 0, 0.2, 1) | Stylesheet |
| Menu closes (mobile) | Menu sheet / overlay | Slides out / fades out | 600 ms / 400 ms | 0 ms | cubic-bezier(0.8, 0, 0.2, 1) | Stylesheet |
| Menu opens (mobile) | Header lettering | Colour settles to ink | 1000 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Stylesheet |
| Hover on / off | Poster caption text | Slides down into its mask / back up out of view | 500 ms | 0 ms | cubic-bezier(0.75, 0.25, 0.25, 0.75) | Stylesheet |
| Section becomes visible | List rows; mobile series title | Rows / title slide down into place from above their mask | 500 ms | 0 ms | cubic-bezier(0.75, 0.25, 0.25, 0.75) | Stylesheet |
| Page load | Loader signature strokes | Seven ink strokes draw in sequence: durations 200, 700, 650, 300, 400, 300, 300 ms starting at 0, 50, 450, 900, 1100, 1250, 1450 ms | as listed | as listed | sine.inOut / sine.out / none per stroke | Script literals |
| Series cue appears | Hand-lettered "next series" strokes | Nine ink strokes draw in sequence: durations 450, 350, 350, 300, 350, 100, 100, 750 ms (with one further stroke) starting between 0 and 1350 ms | as listed | as listed | sine.out / sine.inOut / power2.inOut per stroke | Script literals |
| Return-to-top action | Window scroll | Smooth scroll to top; duration scales with distance, capped by a 1.25 factor in the script | not recorded as a fixed value | 0 ms | power4.inOut | Script literals |
| Scrolling | Whole page | Smooth-scroll behaviour is present in the scripts; its parameters were not measured | not recorded | — | not recorded | Script presence only |
| Scrolling through series stack | Series paintings | Any parallax, scale or reveal on the full-screen panels | not recorded | — | not recorded | Not observed — leave settled |
| View switch "By series / By colours" | Page body | Any transition between the two organisations | not recorded | — | not recorded | Not observed — switch instantly |

## Responsive

Measured breakpoints in the stylesheet are 991 px, 767 px and 479 px. Rendered capture was taken at 1440 × 900 (page height about 8227 px) and at 390 × 844 (page height about 12620 px), so the layout is verified at those two sizes; intermediate widths were not rendered and their exact behaviour is not verified beyond the breakpoint values. At desktop width the header shows wordmark, both view switches, menu and basket in one row; the series panels are full-viewport with their content row spread wide; the poster grid runs in several tight columns. At mobile width the header compresses to wordmark, menu control and basket, the menu becomes the sliding sheet described in §3, series titles use the masked slide-in treatment, and the poster grid narrows to fewer columns with captions still revealed on tap or hover where hover exists. Hover-only treatments are gated behind hover-capable media queries in the stylesheet, so touch devices must not depend on hover to read a caption: on touch, show captions settled or reveal them on first tap. Fluid type scales with viewport width from the base sizes in §1, with minimum sizes so labels never become illegible.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge or chat widget.
- No real artist name, real painting, real series, real gallery, real shop or real social account anywhere; every name and title is the fictional one in this prompt.
- No embedded photographs or artwork files — labelled placeholder panels only.
- No search, no filtering beyond the two view switches, no sorting, no pagination controls.
- No working commerce: no add-to-basket, no quantities, no checkout, no payment, no account or login.
- No second built page: Artwork, Drawings, Embroideries, About, Contact, series and work links are labelled destinations only.
- No invented motion: no parallax, marquee, cursor follower, preloader percentage easing or scroll reveal beyond §8A.
- No extra colours or fonts beyond §1, and no rounded corners.

## Build

Build one self-contained page with semantic landmarks: a loader overlay, a fixed header, a menu panel, a basket drawer with backdrop, a main region containing the eleven series panels followed by the hundred-card poster grid, and a footer. Generate the poster cards from a data list so the count is exactly one hundred and titles stay consistent. Use CSS custom properties for the seven palette values and the easing curves in §8A, fluid type via viewport-relative sizing with minimums, and the 991 / 767 / 479 px breakpoints. Implement the loader signature and the hand-lettered cue as inline SVG paths animated per the stroke timings in §8A, with the percentage counter running alongside; remove the loader from the accessibility tree once finished. Keep the header colour state driven by which section is beneath it. All interactive elements are real links or buttons with visible focus states; the drawer and menu trap focus while open and close on Escape. With scripting disabled, hide the loader, show captions settled, and leave every link readable. Honour reduced-motion by settling everything immediately.

## Verify

- Count the series panels (eleven), the poster cards (one hundred) and the basket count (zero) in the rendered page.
- Check that only the seven hex values from §1 appear anywhere in the built styles, and that no external font, image, script or stylesheet is loaded.
- Confirm every link is an in-page anchor or ends in .example, and that no real name or artwork title appears in text, labels or attributes.
- Hover a header link, a text link, a button and a poster card, and open the basket and the mobile menu; compare each duration and easing against §8A.
- Scroll the full page at desktop and mobile widths: the header colour cross-fades over 1500 ms at section boundaries, series panels fill the viewport, and nothing overlaps the fixed header.
- Disable scripting and reload: no loader, captions readable, all content present. Enable reduced motion and reload: everything settled with no transitions.
- Confirm there is no banner of any kind, no popup and no chat widget at any scroll position.
