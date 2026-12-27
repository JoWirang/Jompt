---
title: "Fieldstone — Industrial and Product Design"
sourceUrl: https://www.blond.cc/
siteType: Agency & Studio
author: tole
tags: [industrial-design, product-design, portfolio-grid, intro-video, hover-tags]
---

# Fieldstone — Industrial and Product Design

## Role

You are a front-end developer rebuilding a single-page industrial-design studio homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour restraint, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, video, or client work from the reference; every name, project, image, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, quiet, off-white portfolio homepage for a fictional industrial and product design studio. The page opens behind a full-viewport intro layer: a muted looping product film filling the screen with an enormous acid-yellow wordmark anchored to the bottom edge, wider than any headline. That layer gives way to the real page — a barely-there fixed header with two small text links at opposite corners, then a dense twelve-column grid of thirty project tiles alternating full-width cinematic frames with paired half-width frames, each tile carrying small frosted-glass caption chips that only fully appear under a fine pointer. Below the grid sits a manifesto footer: one large statement, three short paragraphs, copy-to-clipboard email rows, a street address, and a sparse row of social and legal links. The interface colour is almost entirely warm near-black on off-white; the single acid-yellow accent is reserved for the intro wordmark and hover fills. Corners are gently rounded, never pill-shaped except where a hover deliberately swells a tile's radius. Nothing decorates for its own sake; the product imagery carries all the colour.

## Rules

- Fictional content only. The studio is "Fieldstone", the city is a fictional "Northhaven", and every project, client, date, address, phone number, and email address is invented. Every outbound link uses an `.example` host (for example `https://fieldstone.example/work/`). Never reproduce a real studio, client, publication, award body, or place name.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control, even though such controls are common on studio sites. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, video hosts, or third-party scripts. Use the system font stack chosen to match the character described in §1, inline SVG for the wordmark, and CSS-generated or locally drawn placeholder artwork for every image and for the intro film poster. The intro "film" may be a locally generated animated placeholder (slow pan/zoom over drawn product shapes); it must not stream from anywhere.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: when it is set, skip the intro layer entirely (show the grid immediately), disable tile image scaling and radius swelling, and show caption chips in their final state.
- The page must work with JavaScript disabled in a degraded but readable form: no intro layer blocking the grid, header links visible, all thirty tiles visible with captions readable, footer reachable in normal flow. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one visually-hidden `h1`, descriptive `alt` text on placeholder artwork, and visible keyboard focus states are required.
- Hover-only reveals are gated behind a fine-pointer media query (`hover: hover` and `pointer: fine`). On touch devices captions are simply present; never require a first tap to reveal a caption before a second tap can follow the link.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference stylesheet is warm monochrome plus one acid accent, with a full dark-theme token swap. Use only these measured values for chrome, text, chips, and borders; project artwork may contain its own colours because it is placeholder imagery, not interface colour. Secondary and tertiary text are the ink value at reduced opacity (roughly one-half and one-quarter), not separate hues — implement them with opacity or `color-mix` from the ink token so no extra hex enters the build.

| Token | Value | Measured role |
|---|---|---|
| Paper | `#f9f9f9` | Page background in the light theme; text colour on dark grounds; the frosted caption-chip fill at roughly 80% opacity |
| Ink | `#1d1717` | Warm near-black: primary text, wordmark on light grounds, dark-theme page background, selection background |
| Acid | `#e9fe79` | The single accent: intro wordmark fill, hover fill behind caption chips and small controls |
| Pale | `#efefef` | Primary text in the dark theme; selection text on ink |
| White | `#fff` | Pure white reserved for text/icons sitting directly on imagery where paper would grey out |
| Stone | `#d9d9d9` | Hairlines, toggle/track greys, and quiet divider fills at reduced opacity |
| Charcoal chip | `#141414` | Caption-chip fill in the dark theme at roughly 80% opacity, paired with pale text |

No other accent, brand hue, gradient chrome, or validation colour exists. The only gradient allowed is a bottom scrim over project imagery (transparent to black at roughly 20% opacity) so white captions stay legible. Focus is a 2px ink outline offset 2px (pale outline in the dark theme).

### Type character

One sans-serif voice carries the whole page, distinguished by size and weight rather than by family. Substitute a system stack that preserves its character; do not load webfonts.

**Studio grotesque** — a neo-grotesque sans with even stroke weight, closed apertures, a tall x-height, and slightly tight default spacing, used at medium (500) weight almost everywhere: header links, captions, body copy, and headings alike. It should feel engineered and neutral, like product labelling, never friendly-rounded and never condensed-display. Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif`. Letter-spacing is −0.01em at body size and −0.02em at heading sizes; never track it out, and never set it in uppercase except the giant intro wordmark, which is drawn as SVG letterforms rather than live text. Light (300) and bold (700) weights exist in the token set but the homepage voice is medium; do not introduce bold headlines.

### Type scale (measured steps)

The root font size is 62.5%, so 1rem equals 10px and the spacing unit is 1px; every measurement below is given in final pixels.

- Body / caption / header-link size: 14px, line-height 1.2, weight 500, letter-spacing −0.01em. This one size does almost everything: nav, tile captions, chip labels, footer contact rows, legal links.
- Secondary heading: 20px, line-height 1.05, weight 500, letter-spacing −0.02em, rising to 30px at the 800px breakpoint. Used sparingly for sub-statements.
- Primary heading: 45px, line-height 1.05, weight 500, letter-spacing −0.02em, rising to 60px at 800px. This is the footer manifesto statement size; the page `h1` itself is visually hidden.
- Intro wordmark: not live text — an inline SVG spanning the full content width (10px inset each side), height auto from its wide viewBox ratio, filled acid on the intro film. On desktop it sits at the bottom edge; its vertical placement steps up at 800px.
- Tabular figures are available for years and phone numbers; keep years in captions tabular so chip widths do not jitter.

Preserve the tight line-heights with the sizes; chip height, header baseline, and tile caption alignment depend on them.

## §2 Intro layer — film and giant wordmark

On load, before the grid is usable, a fixed full-viewport layer (above the page, below the header) covers the screen: a muted, looping, inline product film filling the frame with `object-fit: cover`, a poster frame behind it, and the studio wordmark as a huge acid-filled SVG anchored to the bottom with a 10px inset on the left, right, and bottom. There is no headline, no button, no percentage counter, and no "enter" control on this layer — it is a brand moment, not a gate the visitor operates. A second, empty centred slot near the top (stepping to roughly the vertical middle on desktop) exists in the layout for a small centred mark; leave it empty or place a tiny wordmark glyph there, but add no copy.

The layer then leaves and the page beneath — header links fading in, grid already laid out starting 145px from the top — becomes the experience. The exact exit choreography (whether it slides, fades, or scales away, and over how long) is recorded in §8A only to the extent it was measured; where §8A says "not recorded", implement a plain immediate removal after the film has had a brief moment, and do not invent a cinematic duration. Under `prefers-reduced-motion`, and with JavaScript disabled, this layer must not appear at all: the grid is the first thing seen. The film is decorative (`aria-hidden`), muted, and must never autoplay with sound; pause it when the layer leaves and when the tab is hidden.

Placeholder treatment: draw the poster as a flat studio scene — a pale backdrop, one large soft-shadowed product silhouette (a lamp, a chair, a bottle) in muted tones — and animate a very slow scale drift if motion is allowed. The wordmark SVG spells the fictional studio name in custom geometric letterforms; a bold grotesque text-as-path approximation is acceptable, but it must fill the width edge to edge like signage, not sit as a centred logo.

## §3 Header and navigation

The header is fixed to the top of the viewport, full width, pointer-events disabled on the bar itself so it never blocks tile hovers beneath it, with pointer events re-enabled on the links. Inside, a baseline-aligned flex row with 10px side padding and 15px vertical padding holds exactly two text links at opposite ends: "Work" at the left (the current page, full-strength ink) and "Office" at the right (secondary ink at roughly half opacity). Both are 14px medium grotesque, pointing at `https://fieldstone.example/` and `https://fieldstone.example/office/` respectively. There is no logo in the header, no menu button, no search, and no language switcher. Centred between the corner words, once the intro leaves, a small segmented toggle pill (33px tall, frosted toggle-grey fill, 3px backdrop blur) offers two modes, "Overview" and "Detail", switching how much caption detail the grid shows; the active mode sits on a raised chip inside the pill and swapping modes cross-fades the control over 350ms on `cubic-bezier(0.87, 0, 0.13, 1)`. On mobile the toggle is absent from the header row and the corner words stand alone.

On first load the two links start transparent and fade in once the intro layer leaves; their colour transitions run 350ms with a 175ms delay on the in-out-quart curve `cubic-bezier(0.77, 0, 0.175, 1)`, the same delayed colour timing the page background uses when the theme tokens swap, so header and ground change in step. Hovering a header link fades it to 60% opacity: the fade-in on hover is quick (150ms) while the return is slower (500ms) on the out-quart curve `cubic-bezier(0.165, 0.84, 0.44, 1)` — an asymmetric link-opacity behaviour reused for footer links. The header has no background, border, shadow, shrink, or inversion on scroll; tiles slide beneath the two words. Keep the links keyboard-focusable with the ink outline, and ensure the visually-hidden `h1` ("Fieldstone — Award-Winning Industrial Design and Product Consultancy", fictionalised) sits at the top of `main` for assistive technology.

## §4 Project grid — thirty tiles

The body of the page is one section, minimum one viewport tall, with 145px of top padding (clearing the fixed header and giving the first tile air) and 10px of bottom padding. Inside, a twelve-column grid with 10px column and row gaps and 10px side padding holds thirty project tiles in a strict repeating rhythm: one full-width tile spanning all twelve columns, then two half-width tiles spanning six columns each, repeated ten times. On narrow screens every tile spans the full width and stacks. There are no section headings, filters, category tabs, or load-more controls between tiles — the grid is uninterrupted from first tile to footer.

Aspect ratios alternate with the rhythm: full-width tiles are cinematic 16/9; paired tiles mix 4/5 portrait and 3/2 landscape frames so neighbouring pairs do not always match heights, giving the grid a measured irregularity. Each tile is a single link (`https://fieldstone.example/work/<slug>/`) with 10px corner radius and clipped overflow. Inside, the artwork fills the frame (`object-cover`, centred) over a blurred low-resolution placeholder wash of the same image, so tiles never flash empty while loading. Two of the thirty tiles carry muted looping product film instead of a still, with a poster frame; the rest are stills. Placeholder artwork should be flat, product-like compositions — a single object silhouette on a soft ground, drawn with CSS/SVG in varied muted palettes — with fictional alt text naming the invented product. No real people, logos, packaging, or stock photography.

Invent thirty fictional projects across industrial design, brand identity, packaging, spatial design, and design strategy, with years spread across roughly a decade. A believable mix: a smart medication pen, a refillable deodorant, an appliance range, a tracker card, a cycling helmet, an induction hob, a glucose monitor, a confidential consumer-electronics programme, an olive-oil brand, a supplement pack, a hair tool, an exhibition installation, a feeding pump, a premium bank card, a parasol lamp, skincare packaging, a hanger system, a television, a spiral lamp, a facial steamer, a projector, hard-shell luggage, a folding charger, a moulded chair, a studio laboratory interior, a baby bottle, lightboxes, and a desktop computer. Two tiles are non-linked states in spirit — one "Confidential" and one "Coming Soon" — but keep them as tiles in the rhythm; if they cannot link anywhere meaningful, link them to their `.example` slug anyway rather than breaking the grid. Client names are fictional single words or short invented compounds; never reuse a real company.

### Caption chips and tile hover

Each tile carries two caption groups. Top-left, a frosted chip row: the client name, a middle dot, and the project name, set in 14px medium ink on a paper fill at roughly 80% opacity with a 3px backdrop blur, 5px corner radius, 10px horizontal and 5px vertical padding, 9px nominal height growing with the text, single line, no wrapping. Bottom-left (or the mirrored corner on some tiles), a second chip with the discipline, a middle dot, and the year, in the same frosted treatment. On fine-pointer devices these chips start transparent and fade in when the tile is hovered; on touch devices they are always visible. The fade runs 350ms on `cubic-bezier(0.77, 0, 0.175, 1)`.

Hovering a tile on a fine pointer does three things together, all 350ms in-out-quart: the artwork scales from 1 to 1.02 inside its clipped frame; the tile's corner radius swells from 10px to 25px, so the frame visibly softens; and the caption chips fade in, with the chip fill shifting to the acid accent on the hovered tile's primary chip. Leaving reverses all three on the same timing. There is no shadow lift, no title slide-up, and no overlay darkening beyond the permanent bottom scrim on tiles whose captions sit over imagery. Keyboard focus on a tile must produce the same chip reveal and a visible outline, so the information is never hover-exclusive.

## §5 Manifesto footer

Below the grid, the footer opens with the manifesto. A primary-heading statement — fictionalised along the lines of "Good design makes life better." — followed by three short paragraphs in body size: one about curiosity and asking deeper questions before picking up a pencil, one introducing the studio as designers, strategists, and engineers in the fictional city creating brands, products, spaces, and experiences, and one closing line naming the studio and its promise ("We are Fieldstone. We make things better."). If an awards claim is included, invent the awarding body and the ranking; never name a real award. The statement block occupies the left portion of the twelve-column grid on desktop (roughly the first eight columns) and stacks full-width on mobile, with generous space above it separating manifesto from grid.

Beneath the manifesto, contact rows: three email addresses (hello, jobs, and press at `fieldstone.example`), each rendered as a button-like row that copies the address to the clipboard on activation. Hovering a row on a fine pointer reveals a small frosted "Copy" chip floating to its right (paper at 80% opacity, 3px backdrop blur, 10px radius, 27px tall, 10px horizontal padding, vertically centred on the row, fading in over 350ms in-out-quart); after copying, the chip label swaps to "Copied" and swaps back after a short pause — the exact swap-back delay is in §8A only if measured, otherwise keep it brief and unanimated. The chip is announced politely to assistive technology. Also in the footer: a phone number as plain text, a two-line fictional street address, and a bottom row with social links (three generic platform names linking to `.example` profiles), a newsletter button, a privacy-policy link, and a copyright line with the current year and studio name. There is no newsletter form field, no map, and no back-to-top button. Footer links share the header's asymmetric opacity hover (150ms in, 500ms out, to 60%).

The footer repeats in a compact form on narrow screens — address, phone, and emails stacked above the manifesto or below it in a single column — but the content set is identical; do not drop the copy-email behaviour on mobile, where the chip simply never appears and tapping copies directly with the label swap as confirmation.

## §6 Theme behaviour

The token set includes a complete dark theme: ink ground, pale primary text, secondary text at half opacity, charcoal caption chips, and the same acid accent. The page background and text colour transition between themes over 350ms with a 175ms delay on the in-out-quart curve, so a theme swap feels like the lights dimming rather than a cut. Honour `prefers-color-scheme` for the initial theme. No visible theme toggle was recorded on the homepage chrome; do not add a sun/moon switch to the header. If a toggle is needed for testing, keep it out of the shipped UI. The intro wordmark stays acid in both themes, and tile artwork is unaffected.

## §7 Scroll and page feel

Scrolling is native and unadorned: no scroll-jacking, no pinned sections, no parallax, no progress bar, no reveal-on-scroll choreography for tiles — tiles are simply there as they enter, captions governed by hover or touch visibility. Overscroll bounce is disabled so the fixed header and intro layer never reveal a gap. The only scroll-linked change is the header links remaining fixed above the moving grid. Page height is whatever thirty tiles plus footer produce; do not virtualise, paginate, or lazy-reveal the grid structure itself (artwork may lazy-load behind its placeholder wash).

## §8A Motion Table

Evidence priority: live CDP capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build. The dominant measured rhythm is 350ms on the in-out-quart curve `cubic-bezier(0.77, 0, 0.175, 1)`, with colour changes delayed 175ms so grounds and text swap in step.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Intro layer (film + giant wordmark) | Covers viewport, then leaves to reveal grid; wordmark and page wrapper settle in two 700ms script tweens, the second delayed 100ms | 700ms | 0ms / 100ms | cubic-bezier(0.87, 0, 0.13, 1) | CDP + JS |
| 1b | Intro leaves | Header toggle, chips, footer blocks | Staggered fade/settle in 400ms script tweens at 150ms and 250ms delays | 400ms | 150ms / 250ms | cubic-bezier(0.77, 0, 0.175, 1) | CDP |
| 2 | Intro leaves | Header links (Work / Office) | Opacity 0 → 1, colour settles | 350ms | 175ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 3 | Hover header / footer link | Link | Opacity 1 → 0.6 | 150ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS |
| 4 | Leave header / footer link | Link | Opacity 0.6 → 1 | 500ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS |
| 5 | Hover tile (fine pointer) | Tile artwork | Scale 1 → 1.02 inside clipped frame | 350ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 6 | Hover tile (fine pointer) | Tile frame | Corner radius 10px → 25px | 350ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 7 | Hover tile (fine pointer) | Caption chips | Opacity 0 → 1, primary chip fill → acid | 350ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 8 | Leave tile | Artwork, frame, chips | All three reverse to rest | 350ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 9 | Hover email row (fine pointer) | "Copy" chip | Opacity 0 → 1 beside the row | 350ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 10 | Activate email row | Chip label | "Copy" → "Copied", later swaps back | not recorded | not recorded | not recorded | — |
| 11 | Theme swap | Page background, text, header colour | Token colours cross-fade | 350ms | 175ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS |
| 12 | Page / overlay transition (script) | Entering view | Opacity 0 → 1, blur 5px → 0, scale 1.05 → 1 | 600ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | JS literal |
| 13 | Page / overlay transition (script) | Leaving view | Opacity 1 → 0, scale 1 → 1.03, blur 0 → 5px | 600ms | 0ms | cubic-bezier(0.77, 0, 0.175, 1) | JS literal |
| 14 | Script control swap | Small controls | Cross-fade with 2px blur | 350ms | 0ms | cubic-bezier(0.87, 0, 0.13, 1) | JS literal |
| 15 | Script long transition | Modal / large surface | Scale/opacity settle | 700ms | 0ms | cubic-bezier(0.87, 0, 0.13, 1) | JS literal |
| 16 | Scroll | Tiles, sections | Scroll-triggered reveal | not recorded — none exists; do not add | — | — | — |
| 17 | Load | Preloader counter / enter gate | None exists; the intro film layer is the opening | n/a | n/a | n/a | — |
| 18 | Reduced motion | Intro, tile scale, radius swell | Skipped; final states immediately | n/a | n/a | n/a | CSS |

Notes: live capture (desktop 88 genuine started events, mobile 30, consent/spinner/zero-duration excluded) confirms the 150/500ms link-opacity pair, 350ms tile radius/opacity/scale, 350ms/175ms colour timing, 600ms in-out-quart script tweens, and the 700ms intro tweens above. A marquee keyframe exists in the bundle and fired on mobile with no measurable duration; its timing is not recorded, so do not add a ticker with an invented speed. Script duration literals of 200ms, 300ms, 400ms, 450ms, 700ms, 800ms, and 1000ms exist in the bundle for other surfaces (menus, modals, page transitions); only the rows above are homepage-observed or homepage-stylesheet values. Where capture and stylesheet disagree, capture wins and the table must be updated to the captured value.

## Responsive

Breakpoints measured in the stylesheet: 600px, 800px, 1000px, 1100px, and 1400px, with 800px doing nearly all the homepage work, plus hover/pointer queries gating every hover reveal and a reduced-motion query disabling transitions.

- **<800px:** single column; every tile full-width, aspect ratios as authored (16/9, 3/2, 4/5 mix); caption chips always visible; primary heading 45px, secondary 20px; header links still in opposite corners; intro wordmark anchored bottom with 10px insets; footer stacks, contact rows full-width, copy chip never floats.
- **≥800px:** twelve-column rhythm engages — full-width 16/9 tiles alternating with paired six-column tiles; primary heading 60px, secondary 30px; intro centred slot moves to roughly mid-viewport; manifesto takes the left eight columns; caption chips become hover-revealed under fine pointers only.
- **1000/1100/1400px:** spacing and type refinements only; the grid rhythm, gaps (10px), side padding (10px), and top padding (145px) do not change character. Do not add a max-width container — the grid runs edge to edge with its 10px inset at every width.
- **Touch:** hover scale, radius swell, and chip fade simply do not trigger; chips are present, tiles are plain links, nothing is hover-exclusive, no first-tap hover emulation.
- **Reduced motion:** no intro layer, no scaling or radius animation, chips in final state, theme swap instant.

Verify at 390×844, 768×1024, 800×1024, 1440×900, and 1920×1080, in both colour schemes, checking the 800px boundary from both sides.

## What does not exist

- No cookie/consent banner, privacy notice bar, tracking prompt, or cookie-settings control — excluded deliberately; do not build one.
- No logo in the header, no hamburger menu, no search box, no language switcher, no call-to-action button in the chrome.
- No hero headline, subheading, or scroll prompt above the grid; the intro film and wordmark are the opening, then tiles begin.
- No filter bar, category tabs, sort control, pagination, or load-more button; all thirty tiles render in one uninterrupted grid.
- No carousel, slider, autoplay slideshow, marquee ticker, or testimonial rotator on this homepage.
- No services list, team grid, client logo wall, statistics counters, pricing, or awards table on this homepage; the manifesto paragraph carries that weight alone.
- No contact form, newsletter input field, map, chat widget, or social feed embed.
- No scroll-triggered reveals, parallax, sticky sidebars, progress indicators, or back-to-top button.
- No visible theme toggle in the chrome, despite the dark token set.
- No drop shadows on tiles or chips, no pill buttons, no gradients in the chrome (imagery scrim excepted).
- No real names, real clients, real addresses, real phone numbers, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: intro layer (film placeholder + acid wordmark SVG), fixed two-link header, `main` with visually-hidden `h1` and the tile section, manifesto footer. Intro and header start hidden only when JS is present; no-JS shows the page directly.
2. Tokens: seven palette values, opacity-derived secondary text, one grotesque stack, 62.5% root sizing, 10px grid gap/inset, 145px top padding.
3. Grid: twelve columns at ≥800px, rhythm of one 12-span then two 6-span tiles ×10, authored aspect ratios, 10px radius, clipped frames, placeholder wash behind artwork, two film tiles.
4. Caption chips: frosted paper fill, 3px backdrop blur, 5px radius, client·project and discipline·year, hover-revealed on fine pointers, always on touch, focus-revealed for keyboard.
5. Tile hover: artwork scale 1.02, radius 10→25px, chips fade, acid chip fill — all 350ms in-out-quart, reduced-motion off.
6. Header: corner links, delayed 350ms/175ms colour timing, asymmetric 150ms/500ms opacity hover shared with footer links.
7. Footer: manifesto statement and paragraphs, three copy-email rows with floating chip and polite announcement, phone, address, social/legal row, copyright.
8. Theme: `prefers-color-scheme` initial tokens, 350ms/175ms cross-fade on swap, no visible toggle.
9. Intro exit and header fade-in per §8A; reduced-motion and no-JS skip the intro entirely.
10. Responsive steps at 600/800/1000/1100/1400px with 800px primary; verify both sides of 800px and both colour schemes.

## Verify

- Load at 1440×900: the intro film fills the viewport with the acid wordmark spanning the bottom edge, then leaves to reveal the grid starting 145px down, header words fading into opposite corners. No banner, counter, or enter button appears at any point.
- Count the tiles: thirty, in ten repeats of full-width then two half-width, 10px gaps, edge-to-edge with 10px insets, mixed 16/9, 3/2, and 4/5 frames, exactly two film tiles.
- Hover a tile with a mouse: artwork scales slightly, corners swell from 10px to 25px, frosted caption chips fade in with the acid fill, all over about 350ms; leave and everything settles back. On a touch viewport the chips are simply present and tapping follows the link immediately.
- Hover Work and Office: each fades to 60% quickly and returns slowly; the bar never gains a background or shadow while scrolling, and tiles pass beneath it.
- Scroll to the footer: manifesto statement at 60px, three paragraphs, three email rows whose hover chip reads "Copy" and swaps to "Copied" after activation, phone, address, social/legal row, copyright. No form, map, or cookie control exists.
- Switch the OS colour scheme: the whole page cross-fades to ink ground with pale text and charcoal chips over about 350ms after a short delay; the acid accent is unchanged.
- Resize 390×844 / 768×1024 / 800×1024 / 1920×1080: single column below 800px, twelve-column rhythm at and above it, headings step 45→60px, no max-width container at large widths.
- Keyboard: Work, Office, thirty tiles (chips reveal on focus), email rows, footer links — visible outline throughout, logical order, visually-hidden `h1` announced.
- Disable JavaScript: no intro layer, header and grid and footer readable immediately. Enable reduced motion: same, with no tile scaling or radius animation.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example` or a `fieldstone.example` mailto, no real names or domains appear anywhere, no external assets are requested, and the wordmark is inline SVG.
