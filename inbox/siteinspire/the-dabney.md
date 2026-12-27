---
title: Lantern Alley Kitchen — Wood-Hearth Cooking from the Land
sourceUrl: https://thedabney.com/
siteType: Food & Drink
author: agot
tags: restaurant, wood hearth, editorial layout, slider, reservations
---

# Lantern Alley Kitchen — Wood-Hearth Cooking from the Land

## Role

You are a senior front-end engineer rebuilding, from measured evidence, the homepage of a small, serious, wood-hearth restaurant. The page is an editorial, print-like composition: a mustard-gold frame around a cream inner sheet, a centred hero photograph with a hand-lettered-feeling headline, a dismissible pale-blue announcement sign, a three-chapter story (land, kitchen, table) shown as a swipeable slider on small screens and a staggered grid on large ones, oversized menu links, a photo interlude, a team list whose hover swaps a portrait, and location/hours/contact blocks. Motion is deliberately restrained — a handful of short colour, opacity, and border transitions plus the slider — and the replica must keep that restraint exactly, with every timing in §8A implemented at its measured millisecond value.

## Goal

Build one self-contained homepage for a fictional restaurant, "Lantern Alley Kitchen", reproducing the structure, palette, typography, and motion of the reference: fixed gold header with centred wordmark and a vertical side navigation on wide screens, full-screen mobile menu, announcement sign, hero, story slider/grid, menus-and-reservations block, photo section, team section, location and contact, and a fixed reveal footer. All names, people, addresses, and copy are fictional; all photography is placeholder media generated in code. Timings are labelled by evidence source in §8A (CDP rendered first, then CSS measured, then JS/library behaviour).

## Rules

- Fictional everything: restaurant name, chef and team names, street address, email, and social handle in this prompt are invented. Never use any real restaurant name, real person's name, real domain, real logo, or real guide/award name anywhere in the build. The small rating mark under the hero is a generic five-point star glyph drawn in code, labelled "Guide-listed 2025" in fictional copy — no real guide branding.
- No prices and no currency symbols or currency codes anywhere; menus are linked by name only (À la Carte / Drinks / Wine), never priced.
- No external image URLs and no hotlinked media. Every photograph is a placeholder panel generated in code (CSS gradients or inline SVG with a warm, photographic-feeling palette) with descriptive `alt` text. There is no video on this page; do not add one.
- The story slider must be a real looping slider with previous/next controls on small screens, and must become a static staggered grid (slider hidden) on wide screens, matching the measured breakpoint behaviour.
- The announcement sign must be dismissible via its close control, fading out at the measured 150ms; dismissing it is a one-way state for the session.
- Hover states must not be the only way to reach content: team portraits also change on focus/tap, and every link is keyboard reachable with a visible focus style (the reference removes outlines; the replica must restore an accessible focus ring in the ink colour).
- Respect `prefers-reduced-motion: reduce`: slider transitions become instant cuts, smooth scrolling becomes instant, and all hover/opacity transitions collapse to instant state changes. The reference ships no reduced-motion rules; adding them is a required improvement, noted as such.
- Navigation and menu links are in-page placeholders (`#menus`, `#reservations`, `#location`, `#contact`, `#gift-cards`, `#cellar`, `#private-events`) that do not leave the page; "Make a reservation" is a prominent link, not a booking engine.

# Replica Specification

## §1 Palette and type

Measured palette:

- Frame gold: `#b48400` (body background and fixed header background; rendered `rgb(180,132,0)`).
- Inner sheet cream: `#f2edd7` (container inner background, mobile-menu link colour, nav hover colour).
- Ink: `#2b292a` (body text; rendered `rgb(43,41,42)`), with near-identical ink variants `#2d3037` (menu links, slider arrows), `#2c3038` (side-nav links, mobile-menu background), `#293038`, `#32373c`.
- Announcement sign blue: `#b2c1c3` (sign inner background), with the related pale blue-grey `#aec2c3` used across block styles.
- White `#ffffff` and light greys `#f2f2f2`, `#eeeeee`, `#dddddd` appear only inside placeholder photography and hairlines; black `#000000` only inside placeholder imagery.
- There is no accent colour beyond gold, cream, ink, and sign-blue; do not introduce one.

Typography (three faces, measured):

- Body/display serif: `"selva-regular", sans-serif` for body text; light display variant `"selva-script-light", sans-serif` for the H1, announcement heading/body, menu links, reservation link, team role lines, and mobile-menu items. In the replica, substitute freely licensed lookalikes with the same roles: an elegant light serif for display and a quiet text serif for body — keep the size/weight/leading values below exact.
- Condensed grotesque for eyebrows and navigation: `"FoundersGroteskCondensed", sans-serif`, uppercase, weight 100, letter-spacing 2.55px. Substitute a freely licensed condensed grotesque; keep tracking and sizes exact.
- H1: display light serif, weight 100, 22px / 32px line-height, max-width 300px, centred, margin 50px auto on small screens; at ≥700px it becomes 48px / 60px, max-width 570px, margin-top 172px (CDP-rendered 48px/60px at 1920px, 22px at 390px).
- Eyebrow/small header (H2 style): condensed grotesque, uppercase, 13px rising to 15px at ≥700px, letter-spacing 2.55px, margin-bottom 30px. Rendered 15px at desktop.
- Announcement sign: heading in display light serif; body 16px / 23px in the same face.
- Menu links: display light serif 42px / 50px, margin-bottom 16px, rising to 72px / 86px with margin-bottom 20px at ≥700px.
- Team list: 14px / 18px rising to 20px / 28px; role line in display light serif on its own line.
- Mobile menu items: 42px / 50px, weight 100, cream `#f2edd7` on ink `#2c3038`.
- Side navigation links: condensed grotesque 17px, letter-spacing 2.55px, uppercase, ink `#2c3038` → cream `#f2edd7` on hover.
- Layout tokens: container max-width 1042px at ≥700px, 1100px at ≥1450px, 1200px at ≥1550px; side padding 30px; inner sheet padding 30px rising to 60px at ≥700px. `html { scroll-behavior: smooth }` (instant under reduced motion).

## §2 Header and navigation

- Fixed header, full width, gold `#b48400` background, padding 29px top / 20px bottom, z-index 20; rendered height 111px at desktop. At ≥1350px its z-index drops behind the sheet so the cream page scrolls over the gold frame — reproduce this layering trick: gold frame fixed, cream sheet scrolling above it.
- Centred wordmark: text-only "LANTERN ALLEY KITCHEN" set in the display serif (no logo image), centred in the header. A small star rating mark sits in the side navigation column on wide screens (80px tall zone, 30px star) and under the hero on small screens (35px star); draw the star in code.
- Wide-screen side navigation (≥1000px): fixed to the right edge, full viewport height, vertical flex column, right margin 2.5vw, items spaced 14px: Menus, Reservations, Location, Contact, Gift Cards, The Cellar, Private Events. Links transition `color 200ms ease-in-out` ink → cream (CDP-measured, §8A row 1).
- Small-screen navigation: a toggle button opens a full-screen menu — fixed, 100vw × min-100vh, ink `#2c3038` background, z-index 30, initially translated -100% on X, sliding to 0 with `transform 250ms linear` when open (§8A row 4). Items are centred, 42px/50px cream display serif, 12px gaps, with a small cream glyph below the list. Tapping any item or the toggle again closes it. The toggle icon morphs to a close state; body gets a menu-open class that locks scroll.
- A slim notification bar may sit above the header with a fictional seasonal line ("Closed 24–26 December for the holidays; open the Sundays and Mondays either side.") — static text, no marquee, no animation.

## §3 Announcement sign and hero

- Announcement sign ("blue sign"): centred card, max-width 520px, margin auto, text centred, pale blue `#b2c1c3` inner with padding 50px 70px on desktop (50px vertical on small screens), decorative top and bottom edges (scalloped/sign-shaped caps drawn in code, top cap offset -5px). Content: eyebrow "Guide-listed 2025", heading "Holiday hours at Lantern Alley", short fictional paragraph about seasonal closures and extra Sunday/Monday openings, and a close control positioned absolute at top 16px / right 20px with pointer cursor. Clicking close adds the closed state: opacity 1 → 0 over 150ms linear (CDP-measured, §8A row 2); the sign then stays hidden for the session and does not return on scroll.
- Hero: centred photograph panel, background-cover placeholder, width 100%, max-width 806px, height 50vw, margin 28px auto 0 rising to margin-top 68px at ≥700px. Below it the H1 "Mid-Atlantic Cuisine" (fictionalised as "Coastal Plain Cuisine" if a fully invented region is preferred — keep the two-word-plus-cuisine shape), then the star mark, then the announcement sign in flow. Intro section rendered about 1310px tall at desktop including hero, headline, and sign.
- A small centred ornament icon (52px, 64px at ≥700px) separates hero from story; mobile and desktop variants swap at 700px.

## §4 Story: slider on small screens, grid on wide

- Three chapters, each with placeholder photograph, eyebrow heading, and one paragraph of fictional copy in the same spirit: "From the Land" (knowing the growers and watermen by name), "To Our Kitchen" (the wood-burning hearth as centrepiece, cooking over embers), "At Your Table" (menu reflecting the region; a plainly worded note that severe allium/dairy allergies and vegan diets cannot be accommodated, that the à la carte menu is also served at the bar and garden patio, and that most restrictions need prior notice).
- Small screens (<1000px): the chapters are a looping slider (Swiper 8 in the reference; config is only `loop: true` plus prev/next navigation — no autoplay, no pagination, no speed override, so the library default 300ms slide transition applies). Slider width 120% with left -10% and max-width 360px on the smallest screens, becoming 100%/left 0 at the next breakpoint. Prev/next arrows are 7×11px chevrons in ink `#2d3037`, positioned top 118px; slide image and text max-width 70%, centred. Swipe and arrow keys both work; slides loop endlessly.
- Wide screens (≥1000px): the slider is `display: none` and the same three chapters render as a staggered editorial grid — alternating image/text order, generous vertical offsets, text blocks narrower than images. Content must be identical between slider and grid; do not duplicate copy in a way that can drift (render both from one data array, or re-flow one DOM).
- Scroll-in animation honesty: the reference JS adds `animate-on-scroll` classes via IntersectionObserver (thresholds at eighths, root margins -200px / 0 / -100px, visible class above ratios .08 / .25 / .8), but the shipped theme CSS contains no rules for those classes, so nothing visibly animates on scroll. The replica must reproduce the visible truth — content simply present, no fade/rise on scroll — and must not invent a reveal animation. (See "What does not exist".)

## §5 Menus and reservations

- Two-part block, column on small screens, row-reverse at ≥700px. Right/left menu column: eyebrow "Today's Menus", then three oversized display-serif links — À la Carte, Drinks, Wine — 42px/50px rising to 72px/86px, each with a 1px bottom border in ink that disappears on hover with `border 100ms linear` (§8A row 5). No prices, ever.
- Reservation column: short fictional paragraph and a display-serif underlined "Make a reservation" link (border-bottom 1px, ink). At ≥700px the column is max-width 65%, text right-aligned, paragraph margin-top 6px. Rendered block height about 459px at desktop.
- The same "Make a reservation" link repeats in the footer area.

## §6 Photo interlude and team

- Photo section: padding 80px 0 40px, rising to 0 0 150px at ≥700px. Two large placeholder photographs with editorial offsets: first image width 80%, pushed right (margin-left auto), margin-bottom 100px; second image offset the opposite way. No captions, no parallax, no hover zoom.
- Team section: padding 50px 0. Eyebrow "Our Team" (left-aligned desktop variant, centred mobile variant, swapped at 700px). Layout: portrait panel left (width 52%, margin-right 8%, height 36vw shrinking through 35vw/30vw to 25vw at wider breakpoints, max-width 275px at one step, background-cover placeholder) and list right (full width; two-column grid with 10px gap at the widest step).
- Team list (fictional people): "Elias Lantern — Owner & Chef", "Ana Zink — Owner & Director of Operations", "Daniel Okafor — Bar Director", plus two or three more invented names/roles to fill the grid. Each item is 14px/18px rising to 20px/28px, margin-bottom 18px, cursor pointer, role on its own display-serif line. Hovering, focusing, or tapping an item swaps the portrait panel's background image; the swap transitions `background-image 200ms ease-in-out` (CDP-measured, §8A row 3 — note background-image transitions are discrete in most engines, so the visible effect is a timed cut; reproduce the declaration and the timing, and preload the placeholder portraits so the cut is clean).

## §7 Location, contact, footer

- Location block: eyebrow "Location", fictional address "122 Lantern Alley NW, Capital City" (invented; never a real street address), hours "Tue–Thu 5:30–9:30pm, Fri–Sat 5:30–10:00pm" as fictional copy.
- Contact block: eyebrow "Contact", fictional email `hello@lanternalley-kitchen.example` as copy that is never mailed, and no phone number anywhere, and link list: The Cellar, Instagram (`@lanternalley` fictional handle), Join Our Team, Press Inquiries, Gift Cards, Private Events.
- Footer: fixed at the bottom, full width, z-index -1, centred, padding-bottom 30px — the cream sheet scrolls away to reveal it. Contents: small ornament image (max-width 50px, placeholder), a large display-serif line (40px, max-width 200px, margin 200px auto 300px, e.g. "Cooked over embers") and the repeated "Make a reservation" link. Ensure the reveal never traps content: add bottom spacing to the sheet equal to the footer height so the last block can scroll fully clear.

## §8A Motion Table

Evidence order: CDP rendered events outrank CSS-measured declarations, which outrank JS/library behaviour. CDP capture ran four attempts (load, domcontentloaded, commit + long wait, media-blocked; each with hover, slider-next/prev, team-hover, menu-link hover, and sign-close actions). Genuine events: nav colour 200ms ease-in-out (×2, repeated across attempts), announcement-sign opacity 150ms linear on close, team portrait background-image 200ms ease-in-out. The slider is display:none at desktop width, so its slide motion is library-labelled, not CDP-claimed. No consent or loader artefacts are counted; there is no consent banner on this page.

| # | Element / trigger | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Side-nav link hover/focus | colour `#2c3038` → `#f2edd7` | 200ms, delay 0 | ease-in-out | none; nav fixed | CSS transition; no library needed | instant | CDP (×2 per attempt) + CSS |
| 2 | Announcement sign close click | opacity 1 → 0, then hidden for session | 150ms, delay 0 | linear | none | CSS transition + JS class toggle | instant hide | CDP + CSS |
| 3 | Team list hover/focus/tap → portrait swap | background-image A → B (discrete cut) | 200ms, delay 0 | ease-in-out | none | CSS transition + JS mouseover; free alternative: stacked imgs with opacity | instant swap | CDP + CSS |
| 4 | Mobile menu open/close (toggle or item tap) | translateX(-100%) → 0 and back | 250ms, delay 0 | linear | body scroll locked while open | CSS transition + JS class toggle | instant, no slide | CSS (menu is small-screen only; not CDP-fired at desktop width) |
| 5 | Menu link hover (À la Carte / Drinks / Wine) | 1px bottom border → none | 100ms, delay 0 | linear | none | CSS transition | instant | CSS |
| 6 | Story slider prev/next/swipe (small screens) | slide translateX one panel, looping | 300ms (library default; config sets loop + navigation only, no speed override) | library default ease | horizontal only; page scroll unaffected | Swiper 8; free alternative: CSS scroll-snap with buttons | instant cut, no slide | JS/library (slider hidden ≥1000px, so not CDP-observed) |
| 7 | In-page anchor jumps | scroll position → target | browser smooth-scroll duration | browser default | `scroll-behavior: smooth` on html | CSS; free alternative: JS scrollIntoView | instant (`scroll-behavior: auto`) | CSS |
| 8 | Keyboard focus visibility (replica improvement) | outline none → 2px ink outline offset 3px | 0ms (instant, deliberate) | none | none | CSS `:focus-visible` | same | Replica requirement — reference removes outlines; do not copy that |

Explicit non-motion (measured): no scroll-triggered reveal (observer classes exist in JS but have no CSS rules), no parallax, no hero animation, no autoplay slider, no marquee, no page-transition, no hover zoom on photographs. Adding any of these breaks fidelity.

## Responsive

- Breakpoints measured: 440px, 700px (type scale, hero margin, inner padding, menus row, photo padding, team heading swap), 1000px (slider → grid, side nav appears), 1200px, 1350px (header z-index drop), 1450px and 1550px (container widening), plus a max-600/640px small-screen set.
- At 390×844: no horizontal overflow (scrollWidth 390), H1 22px, page scroll height about 2969–3700px depending on sign state, slider visible with 70%-width slide content, mobile menu available, side nav hidden.
- At 1920×1000: H1 48px/60px, header 111px, intro about 1310px, story about 1164px, menus/reservations about 459px, total scroll height about 5036–6197px depending on sign/media state; slider hidden, grid shown, side nav fixed right.
- Team portrait height steps 36vw → 35vw → 30vw → 25vw across breakpoints; menu links jump 42px → 72px at 700px; container caps 1042 / 1100 / 1200px. Touch targets at least 44px even where type is small.

## What does not exist

- No video, no audio, no autoplay anything; the slider never auto-advances.
- No prices, no currency, no online ordering, no booking engine — reservation is a link.
- No scroll-reveal animation, despite dead observer classes in the reference JS; content is simply present.
- No cookie/consent banner in the captured page; do not invent one.
- No search, no newsletter form, no social feed embed, no map embed (address is text only).
- No dark-mode toggle; gold/cream/ink is the fixed scheme.
- No logo image; wordmark and star are drawn/set in code.

## Build

1. Single page, semantic landmarks: fixed header, side nav, mobile menu overlay, main sheet (intro, story, menus/reservations, photos, team, location, contact), fixed reveal footer. One data array for the three story chapters and one for team members, rendered into both slider and grid / list and portrait so content cannot drift.
2. Placeholder photography: deterministic warm gradient/SVG compositions per slot (hero, three chapters, two interlude photos, team portraits) with descriptive alt text; preload team portraits. No external URLs.
3. Slider: Swiper 8 with exactly `{ loop: true, navigation: { nextEl, prevEl } }` on small screens, destroyed or hidden ≥1000px where the grid shows; free alternative is CSS scroll-snap plus buttons with a 300ms scroll. Keep arrows 7×11px ink chevrons at top 118px.
4. Motion: implement §8A rows exactly — 200ms ease-in-out nav colour, 150ms linear sign fade, 200ms ease-in-out portrait swap, 250ms linear mobile menu, 100ms linear menu-link border, smooth anchors — and nothing else. Gate slider/smooth-scroll/transitions behind reduced-motion checks.
5. Accessibility: visible focus rings, sign close as a real button with aria-label, menu toggle with aria-expanded, slider buttons labelled, team items focusable and operable by tap/Enter, star mark decorative with the guide line in text.

## Verify

- CDP-row timings: hover a side-nav link (colour 200ms ease-in-out), close the sign (opacity 150ms linear, stays gone), hover a team member (portrait swap declared 200ms ease-in-out).
- Breakpoint behaviour: slider with looping prev/next below 1000px; grid and side nav at/above 1000px; H1 22px at 390px width and 48px at desktop; zero horizontal overflow at 390×844 and 1920×1000.
- Mobile menu slides 250ms linear, locks scroll, closes on item tap; menu-link underline fades 100ms linear on hover.
- Reduced motion: slider cuts instantly, anchors jump instantly, transitions collapse; content all present with no scroll-reveal dependency.
- Footer reveal: last content block scrolls fully clear of the fixed footer; gold frame/header layering correct at ≥1350px.
- Grep the build for any real restaurant/person name, real domain, real guide name, currency symbol/code, external image URL, and reserved example domains — all must return zero hits outside this prompt's sourceUrl line.
