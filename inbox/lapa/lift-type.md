---
title: Perron Foundry — Fonts With a Pulse
sourceUrl: https://www.lift-type.fr
siteType: E-commerce
author: tole
tags: font-foundry, catalogue, marquee, grid-listing, playful
---

# Perron Foundry — Fonts With a Pulse

## Role
You are a front-end developer building the homepage of a fictional independent font foundry and shop. The page is a working catalogue first and a poster second: a huge rotating hero visual, a switchable grid-or-list index of eighteen invented font families, one enormous scrolling specimen band, then two editorial split sections about bespoke commissions and fonts seen out in the world. Every family name, client, price, address and sentence is invented. The mood is bright, blunt and a little mischievous — black pill buttons, saturated card colours, and letterforms shown at sizes that fill the screen.

## Goal
A visitor should grasp the whole catalogue within one long scroll. They land on a wide hero panel whose artwork can be shuffled with a small round button, read a two-line foundry introduction beside grid/list view toggles, browse eighteen family cards (or the same families as giant listing rows), pass a single scrolling specimen word with digits, then read about bespoke work and real-world use beside image stacks that flicker through pictures on hover. A newsletter row and a dense index footer close the page. Buying, licensing detail and trial downloads live on inner pages and are only linked, never built here.

## Rules
- All brand, family, people, client and place names are fictional. Specimens, posters and photographs are labelled placeholder boxes or simple inline SVG shapes; never real artwork, logos or lettering from any existing foundry.
- External links and contact addresses use `.example` destinations only, for example `https://perron-foundry.example/families` and `hello@perron-foundry.example`.
- Do not add a cookie banner, consent dialog, newsletter popup, account area, checkout flow or cart drawer. The newsletter is a plain inline form row only.
- Motion values come only from the Motion Table in §8A. Where it says "not recorded", pick a tasteful equivalent without claiming a measured duration.
- Each family card shows its own invented display face character through a distinct system font stack, weight, width or slant; do not load real commercial fonts.
- Keep every control keyboard reachable with a visible focus ring, give the view toggles pressed states, and honour reduced-motion preferences by pausing the scrolling band and the hover image cycling.
- Never use the words from the source address anywhere in visible copy, code comments or alt text; the fictional names above replace them completely.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum: paper white `#fff` as the page ground, ink black `#000` for text, borders and pill buttons, specimen yellow `#ffed6c` for the giant scrolling band, warm cream `#f6efe4` for soft panels, signal yellow `#ffd624` as a small accent, mid grey `#9ca3af` for secondary labels, and near-black `#1a1a1a` for deep footer text. Individual family cards each carry one saturated invented ground colour described in words — tangerine, violet, mint, sky, blush, lime, cobalt — always with black or white specimen text chosen for contrast; do not add further hex values. Interface lettering is a compact grotesque sans, medium weight, tight leading, mostly 14–18px, with navigation and meta labels near 14px. Specimen lettering is the opposite: each family name set in its own character (condensed grotesque, rounded display, high-contrast serif, mono-flavoured sans, stencil-flavoured display and so on) at roughly 40px on small screens and 100px on desktop in grid view, and about 60px rising to 90px in listing view, each family nudged by its own optical size factor between 0.84 and 1.30. The scrolling band reaches 120px on mobile, 160px on tablet and 480px on desktop with line-height 0.8. Corners are mostly square on cards and panels; buttons and toggles are full pills. Page padding is about 16–20px at the edges.

## §2 Header
A slim top bar sits over the white ground: the fictional foundry wordmark at the left in the grotesque sans, then a row of plain text links — Families, Bespoke, In Use, About, Licence — and a cart link at the far right. A second, larger index of family names can open from the header as a full-width panel listing all eighteen invented families, each prefixed with a small play triangle, in two columns on desktop. The bar stays reachable while scrolling and slides away near the very end of the page so the footer owns the last screen. On mobile the links collapse behind a menu button; the family index becomes a single column. Keep the header height near 64–80px and the wordmark modest — the specimens, not the logo, are the loud part.

## §3 Hero panel
Directly under the header, a full-width hero panel with aspect ratio about 7/5 on mobile and 5/2 from 1024px up. Inside, one of several invented poster artworks fills the frame edge to edge: oversized specimen words, cropped letterforms and flat colour blocks, each labelled as a placeholder image with its aspect ratio. A small circular shuffle button overlaps a corner of the panel; pressing it swaps in the next artwork in the set, and hovering it makes it wiggle. No headline, subcopy or call to action sits on the hero — the artwork itself is the statement. Below the panel, a short introduction block: two lines saying the studio was founded in a fictional year by a fictional designer in a fictional southern city, and that it sells retail families, takes bespoke commissions and occasionally releases free limited editions for events. Social links (photo app, short-post app, portfolio site, video channel) sit as small text links beside or under the introduction.

## §4 Catalogue listing with view toggle
The catalogue section opens with two round toggle buttons, each 40px across, black 1.5px border, one showing a grid glyph and one a list glyph. The active toggle is black with a white glyph; the inactive one is white with a black glyph. On hover a toggle stretches wider, to about 56px, with a springy overshoot. Grid view shows eighteen family cards in two columns on desktop and one column on mobile, each card a saturated colour panel holding the family name in its own specimen character, a small badge where relevant (New, Update, Best Seller), a one-line contents note such as "6 weights + variable" or "5 weights + 5 italics", and a "See family" link with a play triangle. Listing view shows the same eighteen families as full-width rows: name at specimen size on the left, contents note and badge aligned right, hairline rules between rows. Switching views re-renders the same data; it never navigates. Invent eighteen family names with varied characters and contents notes, for example a 40-style grotesque with a variable axis, a 10-style family with matching mono companions, a single-weight display face, and a racing-flavoured family with decal companion styles. Card artwork areas are labelled placeholder boxes; the specimen name itself is live text.

## §5 Scrolling specimen band
After the catalogue, one featured family gets a poster moment: its name followed by the digits 012345, set in the specimen yellow `#ffed6c` at the huge sizes from §1, scrolling sideways in an endless linear loop with a duplicated copy following immediately behind so the seam never shows. The band is unselectable and bleeds to both viewport edges. Under it, a four-column meta row: featured family name, its contents note, and a black pill button reading "See the family" aligned right. The pill label letters swing in a small elastic arc on hover, each letter rising, rotating and settling in sequence. On mobile the meta row stacks and centres.

## §6 Bespoke commissions split
A two-column editorial split with about 20px gap and 20px page padding. Left: a stacked image panel (aspect roughly 4/3) holding several invented project posters in the same frame; hovering the panel cycles the visible poster quickly, one after another, and leaving stops the cycling on the current frame. Right: a heading "Bespoke fonts", two or three sentences offering original design and tailored modifications of existing families for specific projects, and a black pill link "See bespoke work" with the same swinging-letter hover. On mobile the image stacks above the text.

## §7 In use split and client wall
A mirrored split in the same rhythm. Left: heading "In use", a sentence about the families appearing in real projects by talented people around the globe, and a pill link "See fonts in use". Right: another hover-cycling image stack of invented campaign posters, covers and signage. Beneath, a dense wall of invented client and project names in small grotesque text, flowing in columns, each name a plain link to a `.example` address. The wall should feel like a long credit roll — dozens of names, no logos, no cards. A few names repeat, as real credit lists do.

## §8 Newsletter row
A simple row above the footer: a label such as "The Perron newsletter", an email field, a subscribe pill with a play triangle, and a small checkbox line accepting the privacy policy. Submitting shows an inline thank-you message; nothing opens over the page. Keep the row on the cream `#f6efe4` ground or plain white with a hairline rule above.

## §8A Motion Table
| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load / continuous | Scrolling specimen band | Linear sideways loop, translating from 0% to -100% of its width, duplicated copy behind, easing linear | 50000 ms, infinite |
| Hover | Round header button | Width stretches from 40px to about 56px, easing cubic-bezier(0.25, 0.4, 0.55, 1.6) | 200 ms |
| Click | Hero shuffle button | Swaps the hero artwork for the next in the set | not recorded |
| Hover / click | Grid/list toggle buttons | Width, background colour and text colour transition as the active toggle inverts black/white, easing cubic-bezier(0.25, 0.4, 0.55, 1.6) | 200 ms |
| Click | Grid/list toggles | Catalogue re-renders between card grid and listing rows | not recorded |
| Hover enter | Pill button label letters | Elastic swing sequence in four phases, each letter delayed by 0–30 ms across the word with duration scaled by position: phase one easing cubic-bezier(0.16, 1, 0.3, 1), phase two cubic-bezier(0.22, 0.8, 0.24, 1), phase three cubic-bezier(0.18, 1, 0.3, 1), phase four cubic-bezier(0.25, 0.6, 0.2, 1) | 90–106.2 ms, then 120–141.6 ms, then 81–95.58 ms, then 154–181.72 ms |
| Hover leave | Pill button label letters | Letters return flat, easing cubic-bezier(0.25, 0.6, 0.2, 1), delayed by 0–30 ms across the word | 120–141.6 ms |
| Slide change (mobile observed) | Artwork slides | Opacity crossfade between slides, easing ease | 100 ms |
| Hover | Bespoke and in-use image stacks | Visible poster advances to the next in the stack repeatedly while hovered | not recorded |
| Scroll | Header | Bar top position transitions as it slides away near the end of the page and returns above it, easing ease | 200 ms |
| Hover / panel open (desktop observed) | Header navigation pill and family index panel | Transform transition, easing cubic-bezier(0.17, 0.67, 0.37, 1.12) | 300 ms |
| Panel open (desktop observed) | Introduction block beside the navigation | Opacity fade with a 300 ms delay, easing ease | 500 ms |
| Panel open (mobile observed) | Full-screen menu panel | Transform and opacity transition, easing cubic-bezier(0.25, 0, 0, 1) | 150 ms |

## §9 Footer
A dense index footer on white or near-black ground. Three columns: "Families index" listing all eighteen invented family names as small links; "General" with About, Licence terms, FAQ, Legal notes, Terms of sale, Login and Cookie preferences as plain text links (no dialog is built); and a "Let's talk" column with the fictional contact address `hello@perron-foundry.example` and the social text links. A cart label and close affordance belong to inner pages and are not built here. Footer text stays near 14px with generous line spacing; the family index may run in two sub-columns on desktop.

## Responsive
Reference viewports for this specification are desktop 1440×900 and mobile 390×844; rendered capture evidence was obtained at both sizes and the Motion Table in §8A records the measured motion from that capture, while the layout notes below come from the page styles. Verified from those styles: the hero aspect ratio changes at 1024px (7/5 below, 5/2 above); specimen sizes step up at 768px (about 40px to 100px in grid view, 60px to 90px in listing view); the scrolling band steps 120px to 160px to 480px across mobile, tablet and desktop; the bespoke and in-use splits become two columns on medium screens and stack below; catalogue cards run two columns on desktop and one on mobile. Not verified: exact behaviour between 390px and 768px, landscape phones, and very wide monitors beyond 1440px — keep the catalogue capped with the same edge padding and let the band bleed full width at every size. Touch devices get the same toggles and shuffle button; hover-only cycling simply never starts, so the first poster of each stack must read well on its own.

## What does not exist
No cookie banner or consent dialog, no popup of any kind, no cart drawer, checkout, account pages or login form, no licence configurator, no trial-download flow, no search field, no price tables on the homepage, no video, no audio, no map, and no real family names, client names, posters or lettering. Inner pages (family detail, bespoke, in use, about, licence) are linked only and are not part of this build.

## Build
Build one static page with semantic landmarks: header, main with hero, catalogue, specimen band, two splits, newsletter, and footer. Drive the catalogue from a single data array of eighteen invented families (name, badge, contents note, card colour described in words, specimen character class, optical size factor) rendered twice — grid and listing — with the toggle switching which rendering is visible and updating pressed states. The hero holds a small array of labelled placeholder artworks; the shuffle button advances the index. The specimen band duplicates its content once for a seamless loop and pauses under reduced-motion. Image stacks hold three to five labelled placeholders each, cycling on hover at the table interval and stopping on leave. Pill labels are split into per-letter spans for the swing. All links point to `.example` addresses. No external fonts, images or libraries are required.

## Verify
Check that the catalogue shows eighteen families in both views with identical names and notes; that toggles invert correctly and stretch on hover; that the shuffle button changes the hero artwork and wiggles on hover; that the specimen band loops without a visible seam and pauses with reduced-motion; that image stacks cycle only while hovered; that pill letters swing on hover and settle flat; that no banner, popup, drawer or checkout appears anywhere; that every link and address uses a `.example` destination; and that the page holds together at 1440×900 and 390×844 with no horizontal scrolling except the intentional band bleed.
