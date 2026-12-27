---
title: "Formfield Studio — Branding and Design"
sourceUrl: https://baubauwerk.com
siteType: Agency & Studio
author: tole
tags: [branding-studio, portfolio, showcase-grid, hover-filter, editorial]
---

# Formfield Studio — Branding and Design

## Role

You are a front-end developer rebuilding a single-page studio homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour restraint, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, or client work from the reference; every name, project, image, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, white, editorial homepage for a fictional branding and design studio. The page must feel like a printed portfolio that happens to move: a centred wordmark flanked by a sparse menu, an oversized centred statement whose four discipline words are boxed inline links, a row of twelve small project tiles that fly in and then react as a group to hovering, one large featured case study chosen at random from three, a full-width illustration band with a sliding second layer on hover, a four-column journal row, and a footer that is revealed from behind the page as the visitor reaches the bottom. The whole experience is monochrome — black text, white ground, mid greys for secondary matter — so that the colour lives entirely inside the project imagery. Nothing is rounded, nothing has a drop shadow except a lifted showcase tile, and nothing decorates for its own sake.

## Rules

- Fictional content only. The studio is "Formfield Studio", the city is a fictional "Northhaven", projects, clients, dates, addresses, phone numbers, and email addresses are invented, and every outbound link uses an `.example` host (for example `https://work.formfield.example/`). Never reproduce a real studio, client, publication, or place name.
- No cookie, consent, privacy, or tracking banner of any kind, even though such banners are common on studio sites. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for the wordmark and the small flag mark, and CSS-generated or locally drawn placeholder artwork for every image.
- Square corners everywhere. The measured radius on interactive elements is effectively zero; do not introduce pill buttons, rounded cards, or circular avatars.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: when it is set, skip the entrance choreography and show the hero statement, flag mark, and showcase tiles in their final state immediately, and disable the illustration slide.
- The page must work with JavaScript disabled in a degraded but readable form: statement visible, tiles visible, one featured project visible, footer reachable in normal flow. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`-equivalent statement, descriptive `alt` text on placeholder artwork, and visible keyboard focus states are required.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference stylesheet is overwhelmingly monochrome. Use only these measured values for chrome, text, and borders; project artwork may contain its own colours because it is placeholder imagery, not interface colour.

| Token | Value | Measured role |
|---|---|---|
| Paper | `#fff` | Page ground for header, hero, showcase, featured project, illustration band, journal, and footer; text on black buttons and tag hovers |
| Ink | `#000` | Body text, wordmark, hamburger bars, button ground, tag hover ground and border |
| Page grey | `#e5e5e5` | The `body` background behind the white content column — visible only at overscroll or beyond the 1920px maximum width |
| Mid grey | `#9b9b9b` | Default link colour and footer link colour before hover |
| Warm grey | `#4e4a4a` | Tag label colour at rest |
| Hairline | `#d8d8d8` | Tag chip borders at rest |
| Box grey | `#b3b3b3` | The 1px outline drawn around inline discipline links and in-text links |

No accent colour, brand hue, or validation colours — every inversion is black/white; focus is a 2px ink outline offset 2px.

### Type character

Three sans-serif voices are used, distinguished by character rather than by name. Substitute system stacks that preserve each character; do not load webfonts.

1. **Display voice** — a geometric-humanist sans with a tall x-height, open apertures, even stroke weight, and slightly condensed proportions, used at medium (500) weight for the hero statement and header menu, regular for project titles, and light (300) only for large centred footer-scale text. It should feel engineered but warm, like signage lettering. Fallback stack: `"Avenir Next", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif`. Letter-spacing is normal (0); never track the display voice out, and never set it in uppercase except where a label is explicitly specified as such.
2. **Body voice** — a humanist sans with calligraphic stress, a smaller x-height than the display voice, and generous apertures, used for running text at 14px/24px at base size, scaling up inside the featured-project summary (see §5). Fallback stack: `"Optima", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif` on systems that have it, otherwise the generic humanist stack. Body text is left-aligned everywhere except the hero statement, the journal title block, and the footer, which are centred or structured as described per section.
3. **Utility voice** — a neutral grotesque with mechanical proportions, used for tag chips, buttons, dates, and other small functional labels. Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif`. This voice carries the smallest sizes on the page (12–15px) and the button labels.

### Type scale (measured steps)

- Hero statement: 25px/28px on small screens, then 28/30, 38/41, 48/53, 58/63, and 66/73 at the largest steps, with the exact step depending on both viewport width and height (see Responsive). Weight 500, centred, maximum measure roughly three lines.
- Header menu items: 22px/22px, rising to 25px and then 30px at wider breakpoints, weight 500, single line, no wrapping.
- Featured project title: 36px/37px rising through 40/40, 50/50, 60/60 to 72/72. Weight 400 in the display voice.
- Featured summary paragraphs: 18px/26px rising through 22/30, 26/35, 30/40 to 36/48, with paragraph bottom margins of 21px rising to 48px in step.
- Journal heading: 50px/62px rising to 62/74 and 72/84, weight 700 in the utility voice — the only bold display moment on the page.
- Tag chips: 12px/12px, rising to 14px/14px. Buttons: 15px/15px rising to 18px/18px; the large button variant runs 20/20, 30/41, 50/61, 60/71 across breakpoints, though the homepage itself uses only the standard button in the featured project area if at all.
- Footer: 16px/20px rising to 18px/24px. A separate large centred footer treatment (40px rising to 72px) exists in the stylesheet for other page types; do not use it on this homepage.
- Base body: 14px/24px, left-aligned, ink on the page-grey body ground, with antialiased rendering.

Preserve pixel line-heights with sizes; header, chips, and footer reveal depend on exact block heights.

## §2 Header and navigation

The header is fixed to the top of the viewport, full width up to a 1920px maximum, centred with automatic side margins, minimum width 320px, white ground, and a very high stacking order so it sits above the hero and the revealed footer. Its height is 65px at base, rising to 73px, 83px, and 100px across the width breakpoints. It carries a transition of all properties over 880ms with a 60ms delay on the long expo-out curve `cubic-bezier(0.19, 1, 0.22, 1)`; in practice this animates height and logo position when the viewport is resized across a breakpoint, and any background change when the page is scrolled.

Three-part composition: menu left/right, wordmark exact centre. Mobile: wordmark left, 20px top/left, 195px wide. Desktop: centred (left 50%, negative half-width margin), growing 215→256→302→362px, top 19–26px; inline SVG/text "Formfield" + flag mark, linking home. Inner menu items carry ~15–18% centre-facing margins reserving the logo void; wordmark never overlaps menu.

Desktop menu hidden below large breakpoint. Items: Work, Services, Studio, Contact (display voice 500, inline-block, ~4–5.65% margins). Work dropdown: Branding, Print Design, Website Design. Services dropdown: Branding, Print Design, Website Design, Web Development. Sub-menus absolute below parent, revealed on hover/focus-within, clip/opacity 880ms/60ms expo-out, no panel/border/shadow — white shows through. Parent label repeats at dropdown top visually (`aria-hidden`, out of tab order). Links ink at rest, 100ms micro-transition on hover.

Two utility links, "Get in touch" and "Request proposal", and a DE/EN language switcher (EN current, inert `.example` links) sit with the menu; on mobile the switcher moves into the mobile panel.

On scroll (any scrollTop > 0) the header gains an active state that keeps the white background — no shadow, border, shrink, or inversion on this page.

The mobile menu button is a hamburger of three 3px-high, 29px-wide ink bars inside a 29×19px box, bars offset 8px above and below the centre bar, square ends, 5px padding. Its bars transition transform over 150ms ease; the button itself transitions opacity/filter over 150ms linear. Tapping it toggles the mobile navigation panel and an active state on the header; the panel lists the full menu including sub-items expanded inline (Work with its three children, Services with its four, then Studio, Contact, Get in touch, Request proposal, and the DE/EN switcher), centred, in a full-width white block below the header. The panel's open/close timing was not recorded as a distinct measured transition; implement it as an immediate show/hide with the hamburger bar morph only, and do not invent a slide duration. Tapping again closes it, and if the page is at scrollTop 0 the header's active state is removed.

## §3 Hero intro — flag mark and statement

White, centre-aligned, bottom padding 54→74→16→46→56px across steps. Wrapper is a three-row table — flag ~20%, statement ~60%, showcase ~30% bottom-aligned — max-width 1680px, desktop 88.4% with 5.8% margins, height 100vh so tiles rest at the first screen's bottom edge; auto height on narrow/short viewports. At >1024px wide, >640px and <1280px tall, script sets intro height to viewport minus header.

Flag mark: small geometric pennant inline SVG in ink, centred, row padding 18/12px rising 22/14, 40/30, 60/40, 77/52; width 58→64→76→88→108→130px by breakpoint/height. Starts scale 0.2, opacity 0, origin 50% 40%; on load (desktop only) to scale 1.01, opacity 1, 880ms expo-out, no delay. At ≤1024px or ≤640px tall: static, scale 1, visible, no transition.

The statement is one paragraph in the display voice at weight 500, centred, with the size steps given in §1. Fictional copy, preserving the structure of four boxed discipline links inside the sentence:

"Hey, we're Formfield, a branding & design studio in Northhaven. We build [identities], we build [websites] and develop integrated communication through concept development, timeless creativity and good [graphic design]. We also offer turnkey in-house [web development] and services."

Bracketed phrases are inline links (identities/websites/graphic design/web development → corresponding `.example` discipline pages), each classed by discipline for showcase filtering (§4). Ink on white, 2px horizontal padding, 1px box-grey outline pseudo-element starting scale 0.98/transparent; armed state scales to 1/fades in 240ms/180ms delay on `cubic-bezier(0.25, 0.46, 0.45, 0.94)`. Hover: outline shrinks/fades 100ms while a white `mix-blend-mode: difference` layer sweeps width 0→100% 880ms/60ms expo-out, inverting text. This sweep is the page's signature link effect — implement exactly, reuse in §5.

The statement paragraph itself starts scaled to 0.88 and transparent, transform origin 50% 20%, on a white background. On load it transitions to scale 1 and full opacity over 880ms with a 400ms delay on `cubic-bezier(0.19, 1, 0.22, 1)`. The link outlines are armed 978ms after load by a script timer (see §8A). Under static conditions (narrow or short viewport) the paragraph is shown at scale 1, full opacity, no transition, with outlines already visible.

## §4 Showcase row — twelve project tiles

Beneath the statement, inside the hero: flex row, wrapping, centre-justified, stretch-aligned, white, negative side margins (−5px→−10px→−1.25%), bottom margin 64→74→84→100px, vertical padding 7/10→60/64→70/50px.

Exactly twelve tiles, each linking to `https://formfield.example/project/<slug>/` with placeholder artwork (flat colour/geometric/typographic CSS-SVG, fictional alt text, no real people/logos/stock). Mixed portrait/landscape/square ratios form an uneven skyline on a common baseline: inner flex full height, link bottom-aligned. Width 25.3% base (~4/row), 15% medium, 8.26% desktop (all twelve one row, 1.25% padding); 40px top padding lets hover scale without clipping; origin 50% 80%.

Each tile is tagged with one or more discipline classes drawn from branding, print-design, website-design, and web-development, in a mix resembling: several website+development tiles, several branding+print tiles, one website-only tile, and one tile carrying all four. These classes drive the filtering interaction:

- Hovering a discipline link in the hero statement (desktop conditions only: viewport wider than 1024px and taller than 640px) marks every tile carrying that discipline as active and every other tile as inactive. Leaving the link clears both states from all tiles.
- Hovering a tile directly marks that tile active and all others inactive; leaving clears all states. This tile-hover behaviour applies at all viewport sizes.
- Active tiles scale to 1.16 and their artwork gains a deep, soft, multi-layer shadow (four stacked shadows, offsets up to 70px vertical, blur up to 60px, black at 10–30% opacity) so the tile appears lifted toward the viewer.
- Inactive tiles scale to 0.84 and fade to opacity 0.09 — almost vanished, but still faintly present so the row's rhythm remains readable.
- The transition on tiles is all properties over 380ms with a 60ms delay on `cubic-bezier(0.17, 0.89, 0.28, 1)`, a gentle overshoot-free ease-out. The artwork shadow transitions on the same 380ms duration with no delay.

Entrance (desktop only): container visibility hidden, tile links opacity 0; at 950ms after load, visible + stagger 55ms/tile from translateX 50, translateY −160, translateZ 100, rotateZ 25deg, rotateX 95deg, scale 1.5, opacity 0 to natural, 850ms `cubic-bezier(0.1, 1, 0.3, 1)`, opacity 250ms linear — tiles tumble in like dealt cards. Static/no-JS/reduced-motion: present at full opacity. Script-tweened (WAAPI/rAF), not a CSS transition.

## §5 Featured project

Below the hero is a featured-project section containing three complete case-study blocks in the markup, of which exactly one is shown per page load, chosen uniformly at random by script. The other two remain `display: none`. With JavaScript disabled, the first block is visible by default. This randomness is part of the reference behaviour and must be preserved: reloading the page may show a different featured project.

Each block: white ground, optional overflow-hidden image frame (overlay image scales to 1.095 on hover, 880ms/60ms expo-out), then content padding 46/76px rising to 64/125 and 77/150, grid title column one-third / summary two-thirds on large screens, stacked below. This homepage is text-led.

The title column holds the project name as a heading in the display voice (sizes in §1), a row of tag chips beneath it, and the client's fictional web address as a plain link (for example `https://atelier-north.example/`). Tag chips are small utility-voice labels — Branding, Identity Kit, Logo Design, Posters, Stationery in the reference mix; use equivalent fictional-but-generic discipline words, which are not proper names — each chip a white box with a 1px hairline border, warm-grey text, padding 5px 20px 6px rising to 7px 22px, and negative 1px top/left margins so adjacent chips share borders instead of doubling them. The chip row is capped at 400px wide. On hover a chip inverts instantly in character: white text, ink border, ink ground, raised stacking order, with the colour/border change transitioned over 100ms on `cubic-bezier(0.25, 0.46, 0.45, 0.94)`. Chips link to `https://formfield.example/tag/<slug>/`.

The summary column holds two or three paragraphs of fictional case-study copy in the body voice at the §1 summary sizes, left-aligned. Write plausible, generic studio prose about a fictional client — what they do, what the studio made, why it matters — without naming any real organisation, person, or publication. In-text links inside the summary use the same boxed difference-blend treatment as the hero links: 1px box-grey outline pseudo-element, white difference layer sweeping width 0→100% over 880ms/60ms delay on the expo-out curve, outline shrinking to 0.98 and fading over 100ms on hover. Square-bullet lists, if used, indent 19px rising to 38px across breakpoints.

Make the three fictional projects contrast in sector (e.g. fashion talent agency, sustainability media group, social-respect campaign) with distinct tag sets.

## §6 Illustration band

A full-width white section with bottom margin of 65px rising to 82px and 108px. It contains a single block-level link wrapping a wide illustration. The base illustration spans the full width; layered absolutely over it is a second illustration of identical size, initially translated 100% to the right inside an overflow-hidden layer, with its inner image translated −100% and transform origin at the left centre, object-fit cover. On hover of the link, both the layer and its inner image transition to translateX(0) over 1600ms with a 60ms delay on `cubic-bezier(0.19, 1, 0.22, 1)`, producing a slow wipe in which the second illustration appears to slide across and settle exactly over the first — the counter-translation keeps the incoming image stationary in space while its clipping window moves. On mouse-leave the wipe reverses with the same timing. Draw both illustrations as inline SVG or CSS scenes (for example a studio interior line drawing and the same scene in flat colour) so the wipe has visible content to reveal; the link points at `https://formfield.example/studio/`. On touch devices there is no hover; the band simply shows the base illustration and the link remains tappable. Do not add a caption, heading, or button to this band — it is a silent visual interlude between the featured project and the journal.

## §7 Journal (blog) row

A white section with bottom margin stepping 18px → 28px → 40px (with a larger 74px variant in the stylesheet that this homepage's spacing overrides). Inside a standard grid container: a title row containing the heading "Blog" in the utility voice, weight 700, at 50px/62px rising to 62/74 and 72/84, bottom margin 29px rising to 39px and 49px. Below it, a content row whose inner wrapper has −1.25rem side margins, holding four post cards in a masonry-style arrangement: each card is full width on small screens, 50% at the medium step, and 25% at large, floated/columned with 1.25rem side padding and 33px bottom padding, laid out with a zero-duration masonry reflow as images load (transitionDuration 0 — cards snap into place, they do not animate). Implement with CSS columns or a small masonry script; if a script is used, its layout transition must be 0ms to match.

Each card: placeholder thumbnail, tag chips (top margin 13→15→19px), display-voice headline, date like "7 Feb 2022". Four fictional studio-news headlines (award shortlist, capability note, client support, directory review), linking to `https://formfield.example/news/<slug>/`. Only the standard 100ms link micro-transition on hover; no image zoom or card lift was recorded.

## §8 Footer and page reveal

Fixed bottom, full width to 1920px, min 320px, white, behind content (negative stacking), initially transparent. Script sets main bottom margin = footer height and fades footer in (both 100ms, `cubic-bezier(0.25, 0.46, 0.45, 0.94)`): content slides up uncovering stationary footer. Short page: footer offset to viewport bottom. Recalculate 250ms after load, 1000ms debounced on resize. No-JS: footer in normal flow (reveal via JS-added class).

Footer content is a four-column grid (each column one quarter width on large screens, stacking with 35px bottom padding per column on smaller screens, left-aligned text from the medium step up, centred before it), vertical padding 41px/46px rising to 50px/55px, text 16px/20px rising to 18px/24px in the body voice. The four columns are:

1. **Contact** — heading word "Contact", then a fictional address over two lines ("14 Lantern Yard" / "10115 Northhaven"), a fictional phone number, and a fictional email `team@formfield.example` as a mailto link.
2. **Hours** — "Hours", then "Monday—Friday: 9:00AM–5:00PM" and "Saturday & Sunday: closed".
3. **Menu** — "Menu", then stacked links: Home, Work, Services, Studio, Contact, Request proposal, all `.example` URLs.
4. **Services** — "Services", then stacked links: Branding, Logo / CI Design, Print Design, Website Design, Web Development, Support & Hosting.

Footer links are mid grey (`#9b9b9b`) at rest and transition all properties over 100ms on `cubic-bezier(0.25, 0.46, 0.45, 0.94)`; on hover they darken toward ink. Headings within the footer are plain text at the same size as the body copy, distinguished only by position — do not enlarge, bold, or uppercase them beyond the reference treatment. There is no copyright line, social icon row, newsletter form, or back-to-top button in the footer; do not add any.

## §8A Motion Table

Evidence priority: live CDP capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load (viewport >1024px wide and >640px tall) | Flag mark image | Scale 0.2 → 1.01, opacity 0 → 1, origin 50% 40% | 880ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP + CSS |
| 2 | Page load (same conditions) | Hero statement paragraph | Scale 0.88 → 1, opacity 0 → 1, origin 50% 20% | 880ms | 400ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP + CSS |
| 3 | 978ms after load (script timer) | Discipline link outlines (`::before`) | Scale 0.98 → 1, opacity 0 → 1 | 240ms | 180ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS + JS |
| 4 | 950ms after window load | Twelve showcase tile links, staggered | translateX 50→0, translateY −160→0, translateZ 100→0, rotateZ 25→0deg, rotateX 95→0deg, scale 1.5→1 | 850ms | 55ms × index | cubic-bezier(0.1, 1, 0.3, 1) | JS literal |
| 5 | Same entrance | Showcase tile opacity | Opacity 0 → 1 | 250ms | 55ms × index | linear | JS literal |
| 6 | Hover discipline link / hover tile / leave | Showcase tiles | Active scale 1.16; inactive scale 0.84, opacity 0.09; resting scale 1, opacity 1 | 380ms | 60ms | cubic-bezier(0.17, 0.89, 0.28, 1) | CDP + CSS |
| 7 | Tile becomes active | Tile artwork | Multi-layer soft shadow fades in | 380ms | 0ms | cubic-bezier(0.17, 0.89, 0.28, 1) | CDP + CSS |
| 8 | Hover inline link (hero, summary, tags alternate) | Difference-blend layer (`::after`) | Width 0 → 100%, origin left, inverting text | 880ms | 60ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP + CSS |
| 9 | Hover inline link | Link outline (`::before`) | Scale 1 → 0.98, opacity 1 → 0 | 100ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS |
| 10 | Hover tag chip | Chip | Text/border/ground invert to white-on-ink | 100ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS |
| 11 | Hover menu parent | Sub-menu | Clip-path/opacity reveal below parent | 880ms | 60ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP + CSS |
| 12 | Hover featured image | Overlay image | Scale 1 → 1.095 inside overflow-hidden frame | 880ms | 60ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS |
| 13 | Hover illustration band | Overlay layer + inner image | translateX 100% → 0 and −100% → 0 counter-wipe | 1600ms | 60ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP + CSS |
| 14 | Hover any standard link / footer link | Link | Colour/transform micro-change | 100ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS |
| 15 | Scroll past top / resize across breakpoint | Header | Background/height/logo position transition | 880ms | 60ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS |
| 16 | Tap hamburger | Hamburger bars | Bar transform morph to active state | 150ms | 0ms | ease | CSS |
| 17 | Tap hamburger | Hamburger button | Opacity/filter change | 150ms | 0ms | linear | CSS |
| 18 | Tap hamburger | Mobile navigation panel | Show/hide | not recorded | not recorded | not recorded | — |
| 19 | Script footer setup | Footer | Opacity 0 → 1 once measured | 100ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS |
| 20 | Script footer setup | Main content wrapper | Bottom margin set to footer height | 100ms | 0ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP + CSS |
| 21 | Journal cards load / resize | Masonry layout | Reflow with no animation | 0ms | 0ms | n/a | JS literal |
| 22 | Page load, narrow (≤1024px) or short (≤640px) viewport | Flag, statement, showcase | Static final state, no entrance | n/a | n/a | n/a | JS + CSS |
| 23 | Scroll | Any section | Scroll-triggered reveal | not recorded — none exists; do not add | — | — | — |
| 24 | Load | Preloader / intro gate | None exists; hero choreography is the intro | n/a | n/a | n/a | — |

Notes: desktop capture recorded flag/statement entrances, outline arming, tile scaling/shadows, sub-menu reveals, illustration wipe, and many 100ms link micro-transitions; mobile recorded tile filtering and link effects in static state. Tile fly-in is script-tweened, hence JS-literal sourced. Stylesheet keyframes (shake/spin/wiggle/fade) and carousel/accordion/parallax/slider timings belong to other pages; none fires here.

## Responsive

Breakpoints are min-width steps measured in the stylesheet: 360px, 400px, 480px, 640px, 800px, 1024px, 1280px, 1440px, and 1941px, plus height-aware variants combining 1024px/1280px widths with max-height 800px/960px/1024px and min-height 1280px, which mainly step the hero statement and flag sizes down on short desktop windows so the 100vh hero never overflows. A framework grid underneath uses 40em (640px) and 64em (1024px) as its medium/large thresholds; align custom steps to the pixel breakpoints above.

- **<640px:** header 65px, wordmark left 195px, hamburger; hero stacks, statement 25–28px, tiles 25.3% wrapping ~4/row; featured stacks; journal 1 column; footer columns stack centred; entrance static.
- **640–1023px:** header 73–83px, wordmark centred/growing, hamburger persists; statement 38–48px; tiles 15% (~6/row); journal 2 across; footer left-aligned; entrance still static (≤1024px).
- **≥1024px & height >640px:** full choreography, hero 100vh (or viewport-minus-header at 641–1279px height), tiles 8.26% single row of 12, desktop dropdown menu, statement 48–66px, featured 1/3+2/3, journal 4 across, footer reveal; statement-link tile filtering active only here.
- **1280/1440/1941px:** type/spacing step up (statement 58→66px, featured title 60→72px, summary 30→36px, journal heading 62→72px, header 100px, wordmark 362px); content caps 1680/1920px, page-grey beyond; short-window variants step statement down (66→58→48→38px) via combined width/height queries.
- **Touch:** hover effects simply don't trigger; all links/tiles tappable, nothing hover-exclusive, no first-tap hover emulation. **Reduced motion:** final states immediately.

Verify at 390×844, 768×1024, 1024×768, 1440×900, and 1920×1080, plus a short desktop window such as 1440×640 to confirm the static-state threshold and statement step-down.

## What does not exist

- No cookie/consent banner, privacy notice bar, or tracking prompt — excluded deliberately; do not build one.
- No preloader, loading spinner, percentage counter, or intro gate that must be clicked through.
- No hero video, background video, canvas animation, WebGL scene, or particle effect.
- No carousel, slider, or autoplaying slideshow on this homepage, despite slider code existing for other pages.
- No search box, filter bar, sort control, or pagination; the only filtering is the hover discipline effect on the showcase row.
- No contact form, newsletter signup, map, chat widget, or social feed embed on the homepage.
- No testimonials, client logo wall, statistics counters, pricing table, team grid, or services accordion on this homepage — services appear only as menu and footer links.
- No dark mode, theme toggle, or inverted header on this page.
- No rounded corners, pill buttons, circular badges, or card shadows (except the active-tile lift shadow).
- No accent colour anywhere in the interface; no gradients in the chrome.
- No scroll-triggered fade/slide reveals, parallax backgrounds, sticky sidebars, or progress indicators.
- No back-to-top button, breadcrumb, or pagination.
- No real names, real clients, real addresses, real phone numbers, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: fixed header (wordmark, nav + two dropdowns, utility links, switcher, hamburger, mobile panel), main (hero, featured ×3, illustration, journal), footer with JS-added reveal class so no-JS stays in flow.
2. Tokens: seven palette values, three font stacks, base 14px/24px, square corners, ink focus outline.
3. Header centred-wordmark composition, dropdown reveal, scroll state, hamburger/panel.
4. Hero table wrapper + height rules; initial flag/statement states gated behind JS + desktop conditions.
5. Inline-link component (outline + difference sweep) reused in hero/summary; tag chips with shared borders.
6. Twelve tiles with discipline classes, active/inactive states, both hover bindings; WAAPI entrance at 950ms, 55ms stagger, 850ms transform / 250ms opacity.
7. Arm link outlines at 978ms (desktop) or immediately (static).
8. Featured random single-block selection, re-rolled per load.
9. Illustration counter-wipe 1600ms/60ms. Journal four cards, 0ms masonry reflow.
10. Footer reveal measurement, 250ms post-load + 1000ms debounced resize recalculation, short-page offset.
11. Responsive steps + height variants; reduced-motion overrides last.

## Verify

- Load at 1440×900: flag scales in over ~880ms, statement follows with its 400ms delay, link outlines appear around the four discipline words shortly after, and the twelve tiles tumble into a single bottom-aligned row starting at about 950ms with a visible left-to-right stagger. No banner, spinner, or gate appears at any point.
- Hover each discipline word: matches scale ~1.16 with deep shadow, others ~0.84 / opacity ~0.09 over ~380ms, word inverts via difference sweep; leave restores. Hover one tile: only it lifts.
- Reload: featured project re-rolls among three, exactly one visible; chips share borders, invert on hover; summary links boxed + sweep.
- Hover the illustration band: the second illustration wipes across slowly (about 1.6s) and settles exactly over the first; leave and it reverses with the same timing.
- Scroll to the bottom: the content column slides up to reveal the stationary four-column footer; footer links are grey and darken on hover; no copyright line or social row exists.
- Resize 390×844 / 768×1024 / 1024×768 / 1440×640 / 1920×1080: hamburger <1024px, static hero ≤1024px or ≤640px height, tiles 4→~6→12 per row, journal 1→2→4, statement steps with width+height, page-grey beyond 1920px.
- Keyboard: wordmark, menu (dropdowns on focus), discipline links (filtering mirrors hover on focus), tiles, chips, cards, footer — visible ink outline throughout.
- Disable JavaScript: statement, tiles, first featured project, illustration, journal, and footer are all readable in flow. Enable reduced motion: no entrance, no wipe, final states immediately.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example` or `mailto:team@formfield.example`, no real names or domains appear anywhere, no external assets are requested, and corners are square throughout.
