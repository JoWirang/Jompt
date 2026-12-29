---
title: Kestrel & Co. — Brand Design Portfolio
sourceUrl: https://neuarmy.com
siteType: Portfolio
author: tole
tags: portfolio, branding, grid, image-led, minimal
category: Design Studio
style: Full-bleed two-column work index
---

# Kestrel & Co. — Brand Design Portfolio

## Role

You are a senior front-end designer and developer building a single-page portfolio homepage for a fictional brand design studio. Work from this specification alone. Every studio name, client, project, and contact detail below is invented for the replica; keep the invented copy as written and do not substitute real organisations, real client names, or real artwork.

## Goal

Recreate the structure, pacing, and blunt confidence of an image-led studio work index: a slim white header with a small centred logo mark and four quiet text links, then nothing but a full-bleed, edge-to-edge grid of seventeen very tall project tiles, two across on desktop and one across on a phone. There is no hero headline, no introductory paragraph, no services list, no testimonial, and no visible project titles on the tiles — the work itself, cropped large over flat colour fields, is the entire argument. The page should feel like a wall of posters: loud colour, almost no words, and a small grey navigation that stays out of the way.

## Rules

- Build one self-contained page with semantic landmarks: header, navigation, main, a list or grid of article tiles, and footer.
- Use only the seven measured colours listed in §1 as hex values. The remaining tile grounds are described in words in §3; render those as flat colour fields in the described hues without adding further hex values to the copy.
- Use one geometric-humanist sans-serif family throughout, medium weight for navigation and bold only where specified. No serif, no monospace accents, no proprietary typeface names.
- Media are labelled placeholder boxes, never external images. Each tile placeholder states what the project artwork would show, for example `[Placeholder: packaging photograph, orange carton on a studio backdrop]`.
- Project titles exist for accessibility (link labels and visually hidden headings) but are not printed on the tiles. Do not add visible captions, category labels, dates, or "view case study" buttons.
- Links point to `https://kestrel-and-co.example/...` addresses, and the contact email is `studio@kestrel-and-co.example`.
- Do not add a cookie banner, consent bar, newsletter popup, chat widget, search overlay, filter bar, or load-more button. None of those belong in this replica.
- Respect `prefers-reduced-motion`: show every tile image immediately at full opacity and remove the hover fade.
- Keep every animation duration exactly as specified in §8A. Where the table says "not recorded", use a plain instant change with no invented timing claim in comments or copy.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Paper white `#ffffff` — page ground, header ground, and the thin frame the grid sits in.
- Ink grey `#333333` — active and hovered navigation text, and the darkest text colour on the page.
- Mid grey `#aaaaaa` — resting navigation links.
- Burnt orange `#dd6d0b` — the first tile's flat ground.
- Field green `#4f5e37` — the second tile's flat ground.
- Deep navy `#132b47` — a later tile's flat ground.
- Brick red `#b82716` — another tile's flat ground.

The other thirteen tile grounds are saturated flat fields described in words in §3 — charcoal, cobalt, sand, amber, bark brown, midnight blue, leaf green, plum, slate, near-black, burgundy, ochre brown, and pale ice blue. Each tile is one flat colour behind one cropped artwork placeholder; there are no gradients, no drop shadows, no rounded corners, and no borders between tiles. The colour does the decorating, so the chrome stays white and grey.

Typography: a single geometric-humanist sans-serif with slightly condensed, confident proportions. Navigation links are about 14px, medium weight, sentence case, with generous letter-spacing of roughly 0.05em and a line-height of 1. The studio wordmark is not typeset text but a small logo image, capped at about 30px tall on desktop. Body copy barely exists on this page; where a size is needed, use about 16px with a relaxed 1.8 line-height. Project titles, present only as hidden headings and link labels, would be set bold at roughly 43px with tight −0.02em letter-spacing if they were ever shown — they are not shown. Headings elsewhere are uppercase and bold with wide tracking, but the homepage itself prints none of them. The overall impression is a poster wall with a whisper of a header.

Layout: the header and footer sit in a centred column no wider than about 1280px, while the tile grid breaks out to the full viewport width with no side margins and no gutters. Tiles touch each other directly, edge to edge, so the grid reads as one continuous coloured field interrupted only by the white header above it.

## §2 Header

The header is a slim white band across the top of the page, roughly 110–130px tall on desktop including its vertical breathing room, with three zones. On the left, a primary navigation lists two links: "Work" and "Shop". In the exact centre sits the studio logo: a small grey bolt-and-wordmark lockup, no more than about 30px tall, linking back to the homepage, with the accessible label "Kestrel & Co. home". On the right, a secondary navigation lists "About" and "Contact". That is the whole header — no tagline, no search icon, no cart, no social icons, no call-to-action button.

Resting navigation links are mid grey; the current page link ("Work") and any hovered or focused link turn ink grey. The colour change is a measured 140ms transition (see §8A). Links have no underline, no background pill, and no arrow. "Shop" points to `https://kestrel-and-co.example/shop` and opens as an ordinary link in this replica; "About" and "Contact" point to `https://kestrel-and-co.example/about` and `https://kestrel-and-co.example/contact`. The contact page, if built, would carry the email `studio@kestrel-and-co.example`, but the homepage itself prints no email address.

On narrow screens the header collapses to a fixed top bar: the small logo stays centred (capped at roughly 40px wide), a plain hamburger control sits at the right, and the four links move into an overlay menu. The overlay behaviour beyond opening and closing was not recorded in detail; keep it a simple full-screen white panel with the four links stacked large, and do not invent extra menu content.

## §3 The work grid

Directly under the header, with no headline, no intro text, and no spacing band, the grid begins. Seventeen project tiles fill the full viewport width in two equal columns on desktop. Each tile is half the viewport wide and about 70 percent of the viewport height tall, so roughly one and a half rows are visible at a time and the page scrolls through about nine rows, the last row holding a single tile in the left column with white page ground beside it. Tiles have square corners, no gaps, no borders, and no shadows; adjacent colour fields butt directly against one another.

Every tile follows the same recipe: a flat saturated ground colour, one artwork placeholder cropped to fill the tile (centred focal point, artwork bleeding to all four edges), and the whole tile acting as a single link to that project's page. No title, client name, category, year, or caption is printed on or under any tile. The project name lives only in the link's accessible label and a visually hidden heading, so a sighted visitor sees pure image and colour while assistive technology still gets a meaningful destination, for example "View the Copperline Roasters identity project".

The seventeen invented projects, in order, with their grounds and placeholder artwork:

1. Copperline Roasters — burnt orange ground. `[Placeholder: coffee bag packaging photograph, cream label on orange backdrop]`
2. Fieldstone Outfitters — field green ground. `[Placeholder: canvas jacket product photograph against a green studio wall]`
3. Hartwell & Sons — charcoal ground. `[Placeholder: barbershop interior photograph, dark wood and brass]`
4. Stridewell Running — deep navy ground. `[Placeholder: runner mid-stride, motion-blurred city street at dusk]`
5. Ledgerly — cobalt ground. `[Placeholder: finance app screens floating over a blue field]`
6. Marigold Pennants — sand ground. `[Placeholder: felt pennant flags hanging in a row, warm daylight]`
7. Harborlight Marathon — brick red ground. `[Placeholder: race bib and medal flat lay on red paper]`
8. Fetchly — amber ground. `[Placeholder: courier bicycle photograph, yellow frame, plain backdrop]`
9. Northwind Menswear — bark brown ground. `[Placeholder: folded knitwear stack photographed from above]`
10. Casa Fuego — midnight blue ground. `[Placeholder: taco restaurant signage glowing against a dark facade]`
11. Tidemint Tea — leaf green ground. `[Placeholder: tea tin packaging with botanical illustration]`
12. Interval Studio — plum ground. `[Placeholder: abstract architectural model photograph, purple-grey tones]`
13. Alder & Grey — slate ground. `[Placeholder: law firm stationery suite on grey linen]`
14. Riverbend Journal — near-black ground. `[Placeholder: magazine cover photograph, river landscape, bold masthead]`
15. Kingsway University — burgundy ground. `[Placeholder: campus building photograph under an overcast sky]`
16. Solstice Coffee — ochre brown ground. `[Placeholder: cafe counter photograph, warm wood and ceramic cups]`
17. Vanguard Athletics — pale ice blue ground. `[Placeholder: athlete portrait against a pale blue studio backdrop]`

Each tile links to its own address under `https://kestrel-and-co.example/work/`, for example `https://kestrel-and-co.example/work/copperline-roasters`. Artwork placeholders should be labelled boxes that fill the tile completely; where a placeholder label is rendered, keep it small, centred, and legible against the ground colour without turning it into a caption bar. Do not add hover titles, zoom icons, play buttons, or "new" badges — the only hover response is the measured opacity dip described in §8A.

Because titles are hidden, the grid's rhythm comes entirely from colour sequencing: warm against cool, dark against pale, never two similar hues side by side. Keep the order above so the colour alternation is preserved. Do not sort, filter, paginate, or lazy-reveal tiles behind a button; all seventeen are present in the document from the start.

## §4 Footer

The footer is effectively empty. Below the final tile there is a plain white footer region with no printed text: no copyright line, no address, no social links, no newsletter form, no back-to-top control. In the replica, include the footer landmark for semantics and give it modest white padding so the last tile does not collide with the bottom of the viewport, but print nothing in it. Any urge to add a contact call-to-action, client list, or awards strip here should be resisted — the absence is part of the design.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything unobserved is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / tile image becomes ready | Each tile artwork image | Opacity fades in from transparent to full | 1000ms | cubic-bezier(0.33, 0, 0.2, 1) | Rendered capture, desktop and mobile: one 1000ms opacity transition per tile image, seventeen per pass |
| Pointer enters or leaves a tile | Tile image wrapper | Opacity dips to about 0.85 on hover and returns to full on leave | 300ms | cubic-bezier(0.33, 0, 0.2, 1) | Rendered capture: repeated 300ms opacity transitions on tile wrappers during the hover pass, both viewports |
| Pointer enters or leaves a navigation link | Header navigation link | Text colour shifts between mid grey and ink grey | 140ms | cubic-bezier(0.33, 0, 0.2, 1) | Rendered capture, desktop: 140ms colour transitions on header links |
| Page load | Whole page container | Opacity settles in after a short delay | 100ms, after a 100ms delay | linear | Measured stylesheet value |
| Mobile menu opens | Page container under the menu | Opacity fades out as the overlay takes over | 100ms | linear | Measured stylesheet value |
| Tile enters the viewport on scroll | Tile artwork | A rise-into-place slide was defined in the stylesheet (from about 120px below on desktop, 60px on mobile) but was not observed firing in the rendered capture | 500ms in the stylesheet; not recorded in capture | cubic-bezier(0.33, 0, 0.2, 1) in the stylesheet | Stylesheet only — implement the fade-in row above as the primary entrance; the slide is optional and must not delay content |
| Clicking a tile | Page transition to the project page | not recorded | not recorded | not recorded | Not observed; use a plain navigation with no invented transition |
| Scrolling | Header | No shrink, shadow, or colour change observed | not recorded | not recorded | Not observed; keep the header static in flow on desktop |

No looping, pulsing, marquee, parallax, cursor-following, or auto-playing motion belongs on this page. The only perpetual-looking element is the colour grid itself. Under `prefers-reduced-motion`, tile images appear at full opacity immediately, the hover dip is removed, and navigation colour changes become instant.

## Responsive

Two viewports were captured: a desktop viewport of 1440×900 and a phone viewport of 390×844. Behaviour between and beyond those widths is inferred from the measured stylesheet breakpoints and should be treated as approximate, not verified pixel-for-pixel.

- Desktop (around 1440px wide): two tile columns, each tile half the viewport wide and about 70vh tall, nine rows for seventeen tiles, full page height roughly 6400px. Header shows left links, centred logo, and right links in one row.
- Phone (around 390px wide): tiles stack in a single full-width column, each still about 70vh tall, giving a page roughly 10800px tall. The header becomes a fixed top bar with the centred logo and a hamburger control at the right; the four links move into an overlay.
- Tablet widths were not captured. The stylesheet's breakpoints cluster around 640px, 768px, and 1024px; a reasonable interpretation is two columns down to about 768px and one column below that, but this is not verified — do not claim a measured tablet layout.
- Tile artwork always crops to fill with a centred focal point, so placeholders must tolerate aggressive cropping at both aspect ratios: very wide and short relative to the artwork on desktop, tall and narrow on the phone.
- Navigation text stays about 14px at every width; the logo cap shrinks on the phone. No fluid type scaling is needed because the page prints almost no text.

## What does not exist

- No hero headline, tagline, or introductory paragraph anywhere on the homepage.
- No visible project titles, captions, categories, dates, or client logos on the tiles.
- No services list, process section, team grid, testimonial, statistics band, or awards strip.
- No filter, sort, search, pagination, or load-more control for the grid.
- No newsletter form, popup, chat widget, cookie banner, or consent bar.
- No printed footer content: no copyright, address, email, or social links.
- No video, carousel, marquee, parallax, or auto-playing animation.
- No buttons of any kind in the main content; tiles and header links are the only interactive elements.

## Build

Build one self-contained page. Structure it as: a header with left navigation, centred logo link, and right navigation; a main region containing an ordered grid of seventeen article tiles, each tile a single link wrapping a full-bleed labelled placeholder over its flat ground colour, with the project name in the link label and a visually hidden heading; and an empty footer landmark with white padding. Use CSS grid with two equal columns and no gap on desktop, collapsing to one column on narrow screens, with each tile sized to about 70vh. Implement the three measured motions from §8A exactly — 1000ms image fade-in, 300ms hover opacity dip to roughly 0.85, 140ms navigation colour shift, all with the specified easing — and honour `prefers-reduced-motion`. Keep focus states visible: a clear outline on the focused tile and header links, since the tiles carry no visible text. All links use the `.example` addresses given above.

## Verify

- Count the tiles: exactly seventeen, in the order listed, two across on desktop and one across at phone width, each about 70vh tall with square corners and no gaps or borders.
- Confirm no visible text appears on any tile, and that each tile link still announces its project name to assistive technology.
- Confirm the header shows "Work" and "Shop" on the left, the small centred logo, and "About" and "Contact" on the right, with "Work" in ink grey and the rest in mid grey at rest.
- Check the seven hex colours in §1 are the only hex values used for the chrome and the named tile grounds, and that no gradients or shadows appear anywhere.
- Hover a tile and confirm the artwork dips slightly in opacity over 300ms and returns on leave; reload and confirm tile images fade in over 1000ms; hover a navigation link and confirm the 140ms colour shift.
- Enable reduced motion and confirm images appear immediately with no hover dip.
- Confirm the footer prints nothing, and that no cookie banner, popup, filter bar, or load-more button exists.
- Resize to a phone width and confirm a single tile column, a fixed top bar with centred logo and hamburger, and no horizontal scrolling.
