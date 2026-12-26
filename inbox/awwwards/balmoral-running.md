---
title: Northmere Running — Cold Season Garments
sourceUrl: https://www.balmoralrunning.com/
siteType: Shopping & Retail
author: tole
tags: running, apparel, ecommerce, editorial, minimal
---

# Northmere Running — Cold Season Garments

## Role

You are a senior front-end engineer rebuilding, from this specification alone, the homepage of a fictional cold-climate running apparel label called Northmere Running. Work to award-site standard: quiet, exact, and almost entirely monochrome, with full-bleed photography placeholders, small serif headlines, and product grids that behave like a printed catalogue. Every brand, product, price, place, and sentence below is invented for this build; do not substitute any real company, product, or copy.

## Goal

Build one long commerce homepage that opens on a full-viewport film hero for the cold-season collection, alternates two large editorial promo panels with pairs of products, presents two four-product catalogue rows, tells the label's story across two tall media panels with text overlaid at the top, offers four service columns, and closes with a dense multi-column footer with newsletter, language, and country selectors. The visitor should feel restraint before commerce: hairline gaps, ten-pixel gutters, no rounded corners anywhere, no shadows, and motion limited to small fades, underline redraws, and a colour-swatch marker that slides under thin colour bars.

## Rules

- Fictional content only. Use the invented names, products, prices, and copy in this specification exactly. Links that leave the page point to `https://northmere.example/` placeholders or to in-page anchors; contact addresses use the `.example` domain, for example `studio@northmere.example`.
- Media is never real photography or video. Every image or film area is a labelled placeholder box: a flat pale-grey or ink panel with a small caption such as `[ Winter ridge film — placeholder ]`, a subtle diagonal hatch, and the correct aspect ratio. Where this specification says a placeholder film "plays", animate a slow pattern drift or scale so timing can be judged; never load external media.
- No cookie banner, consent bar, privacy pop-up, chat widget, or tracking notice of any kind, even as decoration.
- Palette discipline: the seven measured values in §1 are the entire palette. Colour appears only as thin product colour bars and inside placeholder panels; the interface itself is ink on white.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table, each labelled with its evidence source. Anything listed as not recorded must not be given an invented timing; leave it static or reuse the nearest measured row and say so in a code comment.
- Respect `prefers-reduced-motion`: stop placeholder playback, hover reveals become instant state changes, the swatch marker jumps instead of sliding, and menu items appear at full opacity.
- Keyboard and touch parity: navigation, product cards, colour bars, service columns, and footer controls are real links or buttons with a visible focus ring; nothing important is hover-only, and the product information hidden behind hover on desktop is always visible on touch and on focus-within.
- One page only. Navigation items scroll to sections on this page or point to `.example` placeholders; there is no cart drawer, checkout, search results page, or product page to build — the header controls open the menu and search overlays described in §2 only.
- Prices are shown exactly as written, in fictional dollars, with no currency conversion, discounts, or sale badges unless a card below says so.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Primary ink, text, buttons, swatch marker: `#171614`
- Page background, text on media, header background: `#ffffff`
- Pale grey panel fill behind every product thumbnail and the loading veil: `#eaeaec`
- Mid grey for inactive pagination-style dots and muted marks: `#828282`
- Deep navy, product colour bars only: `#1e1e4c`
- Warm bone, product colour bars and one placeholder panel tint only: `#e0d8c8`
- Oxblood, a single product colour bar only: `#780d0d`

Everything else is opacity of ink or white: muted text is ink at 50%, hairlines are ink at low opacity, the hero's mobile scrim is a black gradient reaching 30% at the bottom, and the about panel's left media carries a flat 20% black wash. Additional colourway bars (pale ice blue, mid greys, dark brown) are described by name in §5 and rendered as flat fills chosen to sit beside the measured bars; they introduce no new interface colour. There are no gradients in the interface itself, no shadows, and no border radius — every panel, button, thumbnail, and input is a sharp rectangle.

Typography is described by character, not by named proprietary faces. Two voices share the page:

- **Editorial serif** — a refined, slightly condensed serif with bracketed serifs and a calm, bookish rhythm, used only for headlines: the hero title, promo titles, catalogue row titles, and the about title. Hero and promo titles are 20px on mobile, 32px from 768px, and 40px from 1200px, regular weight, normal line-height. Catalogue and about titles are 16px, rising to 18px from 1200px.
- **Neutral grotesque sans** — an even-stroke, neo-grotesque sans for everything else. Body and promo text are 14px at a 17px line-height, rising to 15px at normal line-height from 1200px. Product names, prices, and footer text are 13px, rising to 14px from 1200px. Footer column titles and the newsletter label are 11px, medium weight, uppercase. Link-style calls to action are 12px uppercase on mobile and 14px from 768px.
- **Monospace** appears only inside form and selector internals; do not use it for visible editorial copy.

Layout constants, measured: the page gutter is 10px at every width. The grid is 4 columns on mobile, 8 columns from 768px, and 12 columns from 1200px, always with 10px gaps, and content runs edge to edge inside that 10px margin — there is no centred max-width column. The fixed header is 47px tall on mobile, 56px from 768px, and 60px from 1200px, with a spacer of 69px / 88px beneath it that the hero deliberately slides under. Section spacing is produced by 10px, 30px, 40px, and 70px top margins in the rhythm given per section below. Breakpoints that matter: 768px (tablet), 1024px (minor), and 1200px (desktop); hover behaviour is gated behind a hover-capable pointer query, and most transitions sit behind a no-preference reduced-motion query.

## §2 Loader veil and fixed header

On first load a full-viewport pale-grey veil covers the page with a small centred wordmark placeholder, `[ Northmere wordmark — placeholder ]`, then fades out and is removed (timing in §8A). It never blocks scrolling for more than a moment, carries no progress bar or percentage, and under reduced motion it is absent entirely. A matching page-transition veil exists in the system but is never triggered on this single page; do not build it.

The header is fixed to the top, full width, pointer-transparent except for its controls, and starts inverted — white text over the hero film. Its background layer is white, initially transparent, and fades and grows in height when the page scrolls past the hero or the menu opens, flipping the header to ink on white. Inside, left to right: a burger button (two 1px lines inside a 20×16px box, lines 4px from top and bottom) beside a text menu trigger; a centred wordmark link, 90px wide on mobile and 120px from 1200px, drawn as a simple fictional logotype in current colour; and right-side controls for search, account, and cart, each a small uppercase label or icon button. On desktop the left and right control groups also carry short text menus; hovering any one item dims its siblings (see §8A), the signature quiet interaction of the header.

Two overlays belong to the header. The menu overlay is a full-height panel under the header bar: on mobile it scrolls vertically; from 768px its background sits at 60% opacity over the page. It contains three stacked groups — Collection (Cold Season 27, Autumn 27, Performance, Everyday, Shop All), then category columns (Tops, Long Sleeves, Tank Tops, Pullovers, Jackets; Bottoms, Tights, Pants; Accessories, Headwear, Socks, Other), then The Label (About Us, Press, Stockists) — each item a large link preceded by a 14px, 1px dash rule, with non-hovered items dropping to 11% opacity while one is hovered. The search overlay is a full-width bar under the header with a single large search input and a close control; submitting it goes nowhere (`.example` placeholder) and shows no results. Both overlays close with the burger, which morphs its two lines into an X, with Escape, and by choosing a link. Focus is trapped inside an open overlay and returned to its trigger on close.

## §3 Hero — cold-season film

The first section is a full-viewport hero (100lvh; square aspect between 768px and 1023px) pulled up under the fixed header by the negative spacer margin. A film placeholder fills it edge to edge, labelled `[ Runner crossing a frozen ridge at dawn — placeholder film ]`, muted, looping, inline, with a poster placeholder beneath; on mobile a black gradient scrim darkens the lower half so the white text stays legible. No controls, no caption, no scroll hint.

Content sits at the bottom in the grid. Left, spanning most of the width on desktop: the serif title "Cold Season 27" at the hero size, with an underlined link-style call to action beside or below it reading "Discover the collection". Right, in the last three desktop columns: a short paragraph — "Cold Season 27 focuses on the essentials for colder days. A new shell jacket and a range of winter accessories, designed to protect against the elements and carry through the season, with an emphasis on simplicity, function, and quiet warmth." — followed by the same "Discover the collection" link. On mobile the paragraph and its link stack under the title and the title-side link is hidden; from 768px the reverse. Text is white throughout. The hero has no entrance choreography beyond the loader veil lifting; any title reveal timing is not recorded, so the title is simply present.

## §4 Promo rows — editorial panel plus two products

Two promo rows follow, each a two-column grid from 768px with 10px gaps and a 10px top margin, stacking on mobile. Each row pairs one tall editorial promo panel (aspect 355/444, media placeholder filling it, content overlaid at the bottom with 26px 16px padding on mobile, 16px 10px from 768px, 28px 10px from 1200px) with a two-column pair of product cards (§5) aligned to the top. The first row puts the promo left and products right; the second row reverses them on desktop. On mobile the promo panel bleeds to the left edge and the product pair follows beneath.

Row one promo: media placeholder `[ Frosted trailhead, breath in cold air — placeholder ]`, serif title "Cold Season 27" with the small word "Accessories" set as a raised subtitle, text "For Cold Season 27, Northmere presents accessories made to meet the shift in season — insulating where it counts, refined in every detail. From crisp mornings to colder nights, each piece balances warmth and structure with a quiet sense of purpose.", and an underlined "Shop now" link. Its two products: "Halloway Face Mask", $85, marked "Sold out"; and "Fenwick Insulated Mittens", $85, with three colour bars (ink, navy, bone).

Row two promo: media placeholder `[ Sprinter leaving the start line, morning light — placeholder ]`, serif title "Race Day", text "The Race Day collection brings together performance-driven essentials designed for the moments that count. Lightweight, streamlined, and refined for unrestricted movement from the first stride to the finish.", and an underlined "Discover" link. Its two products: "Alderwood Tank Top", $135, three colour bars (white, navy, ice blue described by name); and "Saint-Lior Half Tights", $155, three colour bars (ink, oxblood, bone).

Promo titles and text are ink on the placeholder's pale lower area or white where the placeholder is dark — keep whichever reads clearly, but do not add scrims beyond the hero's. The whole promo panel is not a link; only its underlined call to action is.

## §5 Product card anatomy

Every product on the page uses one card anatomy. The thumbnail is a 348/435 portrait rectangle on the pale-grey panel fill, media placeholder filling it edge to edge, labelled with the product name, for example `[ Halloway Face Mask — placeholder ]`. Below it, 5px gap on mobile, 7px from 768px, 6px from 1200px: the product name at 13px / 14px, then a meta row with the price and, where relevant, "Sold out" in the same size. From 1200px the text block gains 10px side padding. The whole card is one link to a `.example` placeholder, except the colour bars, which are separate small buttons.

Colour bars sit overlaid at the thumbnail's bottom-left, inset 8px on mobile, 5px from 768px, 12px from 1200px, with matching bottom insets of 8px / 10px / 14px. Each bar is a flat 5px-tall strip of its colourway colour, 22px wide on mobile, 35px from 768px, 47px from 1200px, separated by 3px gaps (4px from 1200px). A 1.5px ink marker line sits 5px below the bars, as wide as 10px on mobile and 14px above, centred under the active bar, and slides sideways when another bar is chosen. On hover-capable pointers a hovered bar doubles in height, growing upward from its bottom edge. Choosing a bar swaps the thumbnail placeholder's tint and caption to that colourway and moves the marker; it never navigates. On touch devices the bars gain a taller invisible hit area while keeping the same visible 5px strip.

The card's signature behaviour, hover-capable pointers only: at rest on desktop the name, price, and colour bars are hidden, leaving a clean image; hovering or focusing within the card fades them in over the thumbnail's lower area. On touch devices and under reduced motion they are always visible below the image as described above. Sold-out cards keep full opacity — no greying, no diagonal badge; "Sold out" is plain text beside the price.

## §6 Catalogue row — cotton T-shirts

A featured-products row with a 30px top margin on mobile and 70px from 768px. Its header is a single line: serif title "Cotton T-shirts" at 16px / 18px on the left, an underlined "Shop" link pushed to the right edge. Below, a grid of four product cards (§5): two columns on mobile, four from 768px, 10px column gaps, 20px row gaps. The four products, in order: "Orbit T-Shirt", $75; "Petal T-Shirt", $75; "Arcade T-Shirt", $75; and "Harbour T-Shirt", $75. None carries colour bars in this row; the thumbnails alone differentiate them, each placeholder labelled with its product name and a one-word motif, for example `[ Petal T-Shirt, chest motif — placeholder ]`.

## §7 Catalogue row — bottoms

A second featured-products row, same anatomy as §6, with a 30px top margin on mobile, 30px from 768px, and 10px from 1200px. Header: serif title "Bottoms", underlined "Shop" link at the right. Four products: "Kestrel Joggers", $165, three colour bars (ink, mid grey described by name, bone); "Saint-Lior Half Tights", $155, three colour bars (ink, navy, oxblood); "Saint-Lior Winter Tights", $170, two colour bars (ink, dark brown described by name); and "Quarry Running Pants", $170, three colour bars (ink, navy, bone). The repeated half-tights card is intentional — the same product appears in the Race Day pair and again here, exactly as a real catalogue cross-lists a hero product.

## §8 About — two media panels with overlaid text

The story section has a 30px top margin at every width. Two tall media panels sit side by side from 768px (each half the grid), stacking on mobile, bleeding to the page edges beyond the 10px gutter. Each panel is square on mobile and 408/510 portrait from 768px, widening to 717/896 in the widest treatment. The left panel is a still placeholder, `[ Runner tying shoes on a frozen porch — placeholder ]`, under a flat 20% black wash; the right panel is a film placeholder, `[ Slow pan across a snow-covered track — placeholder film ]`, muted and looping.

Text overlays the top of the section, above both panels, in the grid: serif title "About Us" at 16px / 18px in the first columns; a paragraph in the next columns — "Northmere was founded in a northern country to create timeless garments shaped by a distinct climate and way of life, where long winters demand protection, resilience, and warmth, and short summers invite lightness and movement."; and an underlined "DISCOVER" link pushed to the right edge. Text is white over the washed media. On mobile the title, paragraph, and link stack above the first panel with 30px top padding. There is no button, no statistics row, and no team imagery.

## §8A Motion Table

Evidence hierarchy: CDP rendered events first, then measured CSS, then JavaScript literals, then live impression. Each row is labelled with its source. Timings marked not recorded were not observed and must not be invented.

| Element / trigger | Effect | Duration | Easing | Source |
|---|---|---|---|---|
| Loader veil, page ready | Opacity 1 → 0, then removed | 100ms | linear | CDP rendered (both viewports) + measured CSS |
| Header background, scroll past hero / menu open | Opacity fade plus height growth | 200ms opacity, 150ms height | linear; cubic-bezier(.215,.61,.355,1) | measured CSS |
| Header sibling items, one hovered | Non-hovered items dim | 150ms fade-in, 250ms fade-out, 150ms rollout delay; resting dim to 11% in menu, 30% in footer nav | linear | measured CSS |
| Burger lines, menu toggle | Two lines rotate/translate into an X | 350ms | cubic-bezier(.645,.045,.355,1) | measured CSS |
| Underlined link labels, hover/focus | Underline redraws left to right (background-size 0% → 100%) | 750ms | cubic-bezier(.645,.045,.355,1) | measured CSS |
| Button colour swap, hover/focus | Text and background colours cross | 120ms | linear | CDP rendered (desktop, repeated) + measured CSS |
| Product card info, hover/focus-within (hover pointers) | Name, price, colour bars fade in | 400ms | linear | measured CSS |
| Colour bar, hover | Bar scales to double height from bottom edge | 250ms | cubic-bezier(.25,.46,.45,.94) | measured CSS |
| Colour marker, bar chosen | Marker slides to the active bar | 350ms | cubic-bezier(.215,.61,.355,1) | measured CSS |
| Footer nav links, one hovered | Siblings fade to 30% opacity | 150ms with 150ms delay | linear | measured CSS |
| Generic fade/translate/scale/clip reveals | Keyframes exist for fade, translate, scale, clip-path with per-element variables | 950ms translate/scale, 250ms fade where applied | cubic-bezier(.19,1,.22,1); linear fade | measured CSS |
| Image scale on hover (media panels) | Slow scale of the placeholder | 900ms / 500ms variants | cubic-bezier(.645,.045,.355,1); cubic-bezier(.19,1,.22,1) | measured CSS |
| Menu overlay open/close | Panel reveal | not recorded | not recorded | — |
| Search overlay open/close | Bar reveal | not recorded | not recorded | — |
| Hero title entrance | — | not recorded | not recorded | — |
| Scroll-triggered section reveals | — | not recorded | not recorded | — |
| Service-column rail swipe (mobile) | Horizontal scroll/snap behaviour | not recorded | not recorded | — |
| Newsletter submit feedback | — | not recorded | not recorded | — |

Rendered capture note: a headless capture at 1440×900 and 390×844, scrolling the full page and hovering and clicking non-consent controls, recorded 29 animation-started events on desktop and 1 on mobile. Excluding the loader veil fade, 28 genuine desktop events remained — all of them the 120ms linear button text/background colour cross above, repeatedly triggered on a dialog button — and 0 genuine mobile events. No scroll-triggered reveals, hero entrance, menu, or search-overlay animation fired during capture, which is why those rows stay not recorded rather than being given invented timings; the CSS-measured rows above are the buildable motion system.

JavaScript literals corroborate the CSS: the only hard-coded animation durations in the page script are 300ms, 400ms, and 500ms marker/slider moves with ease-out-quad and ease-out-expo curves, consistent with the swatch marker and rail behaviour above; no scroll-jacking, pinning, or parallax library behaviour is specified, and none should be added. Smooth scrolling, if implemented, must be native-feeling and disabled under reduced motion; its exact parameters are not recorded.

## §9 Service columns

Below the about section, a text-columns row with a 30px top margin (50px from 768px, 40px from 1200px) and a 20px bottom margin (40px from 768px, 70px from 1200px). Four columns, each a whole-column link: serif-free sans title at 16px / 18px, one line of description at 14px, and a small arrow or underline affordance. In order: "Shipping & returns" — "Review our shipping and returns information"; "Contact" — "Email our team for all inquiries"; "Lookbook" — "Explore the Autumn–Winter 27 lookbook"; "Press" — "Discover our selected features and mentions". From 768px the four columns form an even four-column grid with 10px gaps. On mobile they become a horizontal swipe rail, each column about three-quarters of the viewport wide, with the next column peeking in; no arrows, no pagination dots. Hovering a column dims its siblings in the same quiet manner as the footer nav; the exact column-hover timing is not recorded, so reuse the footer row from §8A and note it in a comment.

## §10 Footer

The footer is a dense grid — two columns on mobile, four from 768px, twelve from 1200px — with 10px column gaps, 30px row gaps (50px from 1200px), 35px top padding (30px from 768px), and 20px bottom padding (12px from 1200px), set at 13px / 14px with a 15px line-height. It contains, in visual order:

1. A wordmark block at the left with the fictional logotype and a one-line address, "Northmere Running, 14 Frostline Road, Winterport", as plain text.
2. Three link menus in the middle columns, each a vertical stack with 12px gaps: "Contact Us", "Instagram" (a `.example` placeholder link, never a real profile), "FAQs"; "Shipping & returns", "Start a return", "Terms & policies"; "About Us", "Press", "Stockists". Hovering one link fades its menu siblings to 30% (see §8A).
3. A newsletter block at the right: uppercase 11px label "Subscribe to our newsletter", an email input with a sharp rectangular outline and a submit arrow button. Submitting shows a plain inline "Thank you" line; no modal, no redirect. The input is a real labelled email field.
4. Language and country selectors beneath the newsletter: uppercase 11px titles "Select language" and "Select country", each a native select styled flat — language offers English and Français; country offers a short fictional list such as "Winterport (USD)", "Northmere City (USD)", and "Port Aurel (EUR)" rather than a full world list.
5. A bottom row at 11px / 12px: copyright line "© 2027 Northmere Running" on the left and an uppercase credits line "Credits — Studio Northmere" at the right, the credits label rolling vertically on hover to reveal the studio name, reusing the underline-redraw timing family; if that roll cannot be matched, keep it static and note it.

The footer background is white, text ink, with no top border heavier than a hairline. Nothing in the footer is sticky.

## Responsive

Three regimes, all verified against the measured breakpoints. Mobile (below 768px): 4-column grid, 47px header, hero text stacked at the bottom with the paragraph-side link, promo panels stacked above their product pairs and bleeding to the left edge, catalogue rows two-up, about panels stacked square with text above, service columns as a swipe rail, footer two-up with menus stacked. Tablet (768px–1199px): 8-column grid, 56px header, hero square-ish with title left and paragraph right, promo rows two-column with the second row reversed, catalogue rows four-up, about panels side by side portrait, service columns four-up, footer four-up. Desktop (1200px and above): 12-column grid, 60px header, hero full-viewport with the paragraph confined to the last three columns, product text gaining side padding, footer twelve-column with newsletter and selectors in the last three columns. Hover-only reveals exist only where a hover-capable pointer is reported; touch layouts always show product information. Honest limits: both viewports were captured successfully (desktop page height about 5,438px, mobile about 5,200px), but the mobile capture produced no genuine animation events beyond the loader fade, so mobile motion is specified from measured CSS only, and the tablet regime is specified from the measured breakpoints rather than a dedicated tablet capture.

## What does not exist

No cookie or consent banner. No announcement bar above the header. No mega-menu with imagery, no dropdown product previews, no breadcrumbs. No prices with strikethrough, sale badges, star ratings, review counts, or "quick add" buttons on cards. No cart drawer, mini-cart, wishlist, or account dashboard — cart and account are header labels linking to `.example` placeholders. No search results, filters, sorting, or pagination on this page. No testimonials, logos row, press quotes, statistics, or sustainability badges. No modal newsletter pop-up, exit-intent overlay, chat bubble, or back-to-top button. No dark mode. No rounded corners, drop shadows, or gradients in the interface. No parallax, pinning, scroll-jacking, cursor follower, marquee, or preloader percentage. If a component is not described above, it does not exist; do not invent it.

## Build

Build a single static page with semantic landmarks: header, nav, main with one section per §3–§9, and footer. Use CSS custom properties for the seven palette values, the 10px gutter, header heights, and column counts, switching at 768px and 1200px. Implement the grid with CSS grid and the exact column spans described; product cards, promo panels, and about panels use aspect-ratio boxes so placeholders hold layout before any media would load. Placeholder media are divs with the pale-grey fill, hatch pattern, and centred caption; film placeholders add a slow pattern drift. The menu and search overlays are disclosure panels with aria-expanded, focus trapping, and Escape handling. Colour bars are buttons with aria-pressed, updating the marker position and thumbnail caption. The newsletter form validates email format natively and swaps to the thank-you line without navigation. All links point to in-page anchors or `https://northmere.example/` placeholders. No external fonts, images, scripts, or trackers are loaded; use local system serif and sans stacks chosen to match the character descriptions in §1. Keep the whole page usable with JavaScript disabled except for the overlays, colour-bar switching, and newsletter swap, which degrade to visible content and plain links.

## Verify

Check, in order: the loader veil lifts within a moment and never returns; the header starts white-on-film and flips to ink-on-white after the hero; the menu overlay lists all three groups, dims non-hovered items to near-invisible, and closes by burger, Escape, and link choice with focus returned; the search overlay opens, focuses its input, and closes cleanly; the hero fills the viewport at desktop, squares on tablet, and stacks its text on mobile with the correct link visible at each width; both promo rows alternate direction on desktop and stack on mobile; every product card shows the 348/435 thumbnail, correct name and price, sold-out text where specified, and colour bars that slide the marker, double in height on hover, and swap the thumbnail caption; desktop hover reveals card information while touch and focus-within always show it; both catalogue rows are two-up on mobile and four-up above; the about text overlays both panels legibly at every width; service columns swipe on mobile and grid on larger screens; the footer contains all three menus, the newsletter with its thank-you swap, both selectors, and the bottom row; every motion matches its §8A row and nothing animates that the table marks not recorded; reduced-motion disables playback, sliding, and dimming transitions; keyboard-only navigation reaches every control with a visible focus ring; and no real brand, product, price, or external URL appears anywhere in the build.
