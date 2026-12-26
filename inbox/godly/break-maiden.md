---
title: "Vesper & Vine — Branding, Packaging and Illustration Studio"
sourceUrl: https://www.breakmaiden.co
siteType: Agency & Studio
author: tole
tags: branding-studio, packaging, illustration, dark-portfolio, project-grid
---

# Vesper & Vine — Branding, Packaging and Illustration Studio

## Role

You are a front-end developer rebuilding a single-page creative-studio homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour restraint, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, illustration, packaging shot, or client work from the reference; every name, project, image, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, dark, confident portfolio homepage for a fictional branding, packaging, and illustration studio. The page opens on a near-black ground with a small fixed header — a wordmark at the left, four quiet grey text links at the right — and then a huge stacked display headline in tall condensed capitals, its lines broken so that small animated glyph tiles (a star, an arrow, an eye, a spark) sit inline inside the letterforms like punctuation. Directly under the headline sits one short white statement sentence with a grey emphasised tail. Below that, the page becomes a dense, edge-to-edge wall of project tiles: dozens of square and near-square packaging and brand images in a tight fluid grid, each tile carrying a two-part caption — an invented client name and a short invented tagline — set in small light grotesque type beneath or over the image. There are no section headings interrupting the wall, no filters, no case-study teasers with paragraphs, and no statistics. The page closes with a sparse footer: a "Follow Us" line, a copyright line, and the same quiet navigation repeated. The interface colour is almost entirely white and mid-grey on black; all saturated colour lives inside the placeholder artwork itself. Corners are square. Nothing is rounded, shadowed, or frosted. The energy comes from scale contrast — enormous condensed type against tiny captions — and from the sheer density of the tile wall.

## Rules

- Fictional content only. The studio is "Vesper & Vine", and every project, client, tagline, date, address, phone number, and email address is invented. Every outbound link uses an `.example` host (for example `https://vespervine.example/work/`). Never reproduce a real studio, client, brand, publication, award body, or place name, and never reuse a real product name in a caption.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control, even though such controls are common on studio sites. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, video hosts, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for the wordmark and the inline glyph tiles, and CSS-generated or locally drawn placeholder artwork for every project image. Animated glyph tiles may be locally generated CSS/SVG loops; they must not stream or load from anywhere.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: when it is set, disable the scroll-reveal fades, the tile image zoom, and any glyph-tile looping, and show every element in its final state immediately.
- The page must work with JavaScript disabled in a degraded but readable form: header links visible, headline and statement readable, every project tile visible with its caption readable, footer reachable in normal flow. JavaScript enhances; it must not gate content behind an invisible pre-reveal state.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` for the display headline, descriptive `alt` text on placeholder artwork, a skip-to-content link, and visible keyboard focus states are required.
- Hover-only effects are gated behind a fine-pointer media query (`hover: hover` and `pointer: fine`). On touch devices captions are simply present and tiles are plain links; never require a first tap to reveal a caption before a second tap can follow the link.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference is a strict black-and-white interface with a single mid-grey accent family. Use only these measured values for chrome, text, captions, and borders; project artwork may contain its own saturated colours because it is placeholder imagery, not interface colour. Do not introduce a brand hue, a gradient, or a coloured call-to-action anywhere in the chrome.

| Token | Value | Measured role |
|---|---|---|
| Ground | `#000` | Page background across hero, tile wall, and footer; the dark ground every section sits on |
| Paper | `#fff` | Primary text: display headline, statement sentence, active and hovered nav links, caption client names, wordmark |
| Nav grey | `#929292` | Resting navigation and menu link colour; the single accent grey, also the emphasised-tail family |
| Emphasis grey | `#8e8e8e` | The emphasised (italic-marked but upright) tail of the statement sentence and secondary caption taglines |
| Panel | `#272727` | Quiet dark-grey fills behind tiles while artwork loads and for hairline-adjacent surfaces |
| Deep panel | `#3e3e3e` | Slightly lifted dark grey for placeholder washes and inactive control fills |
| Hairline | `#f6f6f6` | Near-white reserved for rare light hairlines and text sitting on light artwork; use sparingly, never as a section ground |

No other accent, validation colour, or gradient chrome exists. Focus is a 2px paper outline offset 2px so it reads on the black ground and over artwork alike. Selection is paper background with ground text.

### Type character

Three type voices carry the page, distinguished by character rather than by colour. Substitute system stacks that preserve each character; do not load webfonts and do not name or imitate a specific commercial typeface.

**Condensed display** — a very tall, narrow, high-contrast-free grotesque for the hero headline only: capitals, tight leading, letterforms much taller than they are wide, filling the measure like poster type. It should feel like vintage packaging lettering, never like a standard bold sans. Fallback stack: `"Arial Narrow", "Helvetica Neue Condensed", Impact, sans-serif` with `font-stretch: condensed` where supported, weight 400, uppercase, letter-spacing near zero.

**Light grotesque** — a light-weight neo-grotesque sans with even stroke, open apertures, and a calm engineered feel, used for navigation, body copy, captions, and footer. Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif`, weight 300–400. Never set it bold; hierarchy comes from colour (paper versus grey) and size, not weight.

**Book serif** — a soft, old-style book serif with gentle bracketing, reserved for occasional sub-headings and pull-lines where a warmer voice is needed. Fallback stack: `Georgia, "Times New Roman", serif`, weight 400. It appears sparingly; the homepage voice is display-plus-grotesque, and the serif must not creep into captions or navigation.

### Type scale (measured steps)

- Display headline (`h1`): 6.2em against the root size — in practice a fluid poster size that scales with the viewport so each authored line nearly fills the content width — line-height at or just under 1.0, uppercase, condensed display voice. Lines are authored breaks, not natural wrapping: five short stacked lines (see §3).
- Statement sentence: body grotesque at roughly 0.9em–1em, line-height 1.5, paper white, with its final clause in emphasis grey. It is one or two lines on desktop, never a paragraph block.
- Sub-heading (serif): 1.75em, line-height 1.25, book serif, paper white. Used only if a pull-line is needed between hero and tile wall; do not invent extra section headings to use it.
- Caption / nav / footer size: 0.9em light grotesque, line-height 1.25 for captions and 1.5 for running text. Caption client name in paper, tagline in emphasis grey, same size — the colour step is the whole hierarchy.
- Small print: the copyright and legal lines sit at the same 0.9em grotesque size in nav grey; there is no smaller micro-type tier on the homepage.

Preserve the extreme scale contrast. If the headline does not dwarf everything else on the screen, the replica has failed regardless of other fidelity.

## §2 Header and navigation

The header is fixed to the top of the viewport, transparent over the black ground, inset from the edges rather than full-bleed: the wordmark sits at the left inset and the navigation at the right inset, vertically centred on one baseline row. The wordmark is a small inline-SVG logotype spelling the fictional studio name in the condensed display character, paper white, linking to `https://vespervine.example/`. It is an image-like mark, not live headline text, and it stays small — the hero headline below it provides the scale.

The navigation holds exactly four text links in light grotesque at caption size: "Work" (the current page), "About", "Contact", and "Shop", pointing at `https://vespervine.example/work/`, `https://vespervine.example/about/`, `https://vespervine.example/contact/`, and `https://vespervine.example/shop/` respectively. At rest every link is nav grey, including the current page; the current-page link is distinguished only by being paper white at rest in the menu overlay treatment — in the desktop bar, keep "Work" paper and the other three grey so the visitor can locate themselves. Hovering a link fades its colour from grey to paper over 400ms (see §8A); leaving reverses on the same timing. There is no underline, background pill, or weight change on hover — colour is the entire effect. There is no search box, language switcher, cart icon with a badge count beyond a plain link, or call-to-action button in the chrome.

The header is a scroll-back header: it hides or recedes while scrolling down through the tile wall and returns when the visitor scrolls back up. The header transform and background settle over 140ms ease-in-out (see §8A); implement the behaviour plainly (translate out of view on downward scroll, back on upward scroll), and never let it trap keyboard focus — when a header link receives focus, the header must be visible. It gains no background, border, or shadow in any state; tiles pass beneath the transparent bar.

On narrow screens the four links collapse behind a menu button at the right inset: two or three hairline strokes (1px bars) with visually-hidden "Open Menu" / "Close Menu" labels. Activating it opens a full-screen black overlay menu with the same four links stacked large in light grotesque, grey at rest and paper on hover/active, over the same 400ms colour timing. The overlay carries no imagery, no social row, and no secondary links. Closing returns focus to the menu button. The overlay opens and closes over 600ms on `cubic-bezier(.4, 0, .2, 1)` with the burger hairlines morphing over 250ms (see §8A).

A skip-to-content link is the first focusable element, visually hidden until focused, then shown as paper text on the ground at the top-left.

## §3 Hero — stacked display headline with inline glyphs

The hero occupies the first viewport on the black ground, content inset to the same margins as the header, with generous space above the headline clearing the fixed header. The headline is five authored lines of condensed capitals, fictionalised along these lines: "WE" / "HELP NEW" / "& EXISTING BRANDS" / "STAY" / "AHEAD" — short lines alternating with one long line, left-aligned, each line nearly filling the measure. Keep the rhythm rather than the exact words if you prefer fully invented copy, but preserve the structure: a two-letter opener, two mid-length lines, a short verb line, and a punchy closer, all in the condensed display voice at the 6.2em fluid scale.

Inline inside the headline lines, at cap-height, sit small square glyph tiles: an animated star, a spark, an arrow, an eye, and similar marks, each roughly one cap-height tall, aligned to the text baseline, with the transparent-text trick replaced by real inline SVG/CSS artwork in paper white (and, if colour is used, only inside the glyph itself). Four to six glyph tiles appear across the five lines, placed where a word or punctuation mark would otherwise sit — after the opener, inside the long line, beside the closer. They are decorative (`aria-hidden`), they must not break the headline's accessible text, and their looping animation (a slow spin, blink, or pulse drawn locally) has no recorded duration: keep any loop gentle and label it unmeasured, or hold them static. Under reduced motion they are static.

Directly beneath the headline, with a clear gap, sits the statement sentence in light grotesque: a fictionalised line along the lines of "Vesper & Vine is an independent creative studio specialising in branding, packaging, and illustration" — the main clause in paper white and a trailing emphasised clause in emphasis grey, set upright (the emphasis is colour, not italics). There is no hero button, no scroll prompt, no client logo strip, and no hero photograph; the type and glyphs are the entire hero. On mobile, some hero sections of the reference are simply removed rather than shrunk: keep the headline and statement, drop any secondary hero ornament, and let the condensed lines scale down fluidly so the longest line still fits without wrapping mid-word.

## §4 Project tile wall

Below the hero, the page is one continuous wall of project tiles on the black ground, running edge to edge with only the page inset at the sides and narrow gutters between tiles. There are no section headings, filter bars, category tabs, sort controls, or load-more buttons between tiles; the wall is uninterrupted from the statement sentence to the footer. Build roughly thirty tiles — enough that the wall feels like a catalogue, not a highlights reel.

Each tile is a single link to `https://vespervine.example/work/<slug>/` containing a square or near-square artwork frame and a caption. Artwork is placeholder packaging and brand imagery drawn locally with CSS/SVG: cans, bottles, boxes, tubes, labels, and posters as flat saturated shapes on varied grounds, each composition distinct, with fictional alt text naming the invented product. No real people, logos, packaging, or stock photography. Frames are square-cornered with clipped overflow; behind each artwork sits a panel-grey wash so tiles never flash empty while loading. Tile sizes vary modestly within the fluid grid — most are one column unit, a few span wider — giving a measured irregularity rather than a rigid uniform grid, but the gutters stay constant and captions stay aligned to their tile.

The caption for each tile is two parts on one or two lines in 0.9em light grotesque: the invented client name in paper white, then the invented tagline in emphasis grey, separated by spacing rather than punctuation — for example a fictional soda, a fictional coffee roaster, a fictional skincare label, a fictional brewery, a fictional spirits brand, a fictional snack, a fictional stationery line, and so on across drinks, food, beauty, home, and leisure categories. Invent every name and tagline; keep taglines short, declarative, and packaging-like ("A New Kind of Fizz" energy, but wholly invented wording). Captions are always visible — on desktop and touch alike. They are never hover-revealed, never overlaid chips, and never frosted.

Hovering a tile on a fine pointer does exactly one thing: the artwork scales from 1 to 1.1 inside its clipped square frame over 400ms (see §8A). The caption does not move, change colour, or gain an underline; the frame does not lift, round, or shadow. Leaving reverses the scale on the same timing. Keyboard focus on a tile shows the paper outline around the whole tile and may apply the same artwork scale so focus and hover feel identical. On touch devices there is no zoom and no first-tap reveal; tapping follows the link immediately.

Tiles reveal as they enter the viewport with the page's global fade: opacity from 0 to 1 with a slight settle, over 400ms on the default ease curve (see §8A). The reveal is a fade, not a slide, scale, clip, or stagger cascade; do not add per-tile delays beyond a barely perceptible ordering, and never leave a tile invisible if the reveal script fails — with JavaScript disabled every tile is simply present.

## §5 Footer

The footer sits on the same black ground below the tile wall, inset to the page margins, and is deliberately sparse. It contains a "Follow Us" line in light grotesque (paper or nav grey, linking to fictional social profiles at `https://vespervine.example/social/`), a copyright line along the lines of "© Vesper & Vine 2026" in nav grey, and a repeat of the four navigation links — Work, About, Contact, Shop — in the same grey-to-paper 400ms hover treatment as the header. That is the whole footer: no newsletter field, no contact form, no address block, no map, no awards list, no back-to-top button, and no giant wordmark. The sparseness is the design; resist filling it.

On narrow screens the footer stacks in a single column — follow line, copyright, nav links — with the same content set and the same hover/focus behaviour, nothing dropped.

## §6 Scroll and page feel

Scrolling is native. There is no scroll-jacking, no pinned section, no parallax, no progress bar, and no horizontal scroll region. The only scroll-linked behaviours are the scroll-back header (§2) and the 400ms fade reveal of tiles and blocks as they enter (§4). Overscroll should not reveal a light gap: the ground is black to every edge. Page height is whatever the hero plus roughly thirty tiles plus the sparse footer produce; do not virtualise, paginate, or lazy-reveal the grid structure itself, though artwork may lazy-load behind its panel wash.

## §7 Colour and imagery discipline

Because the chrome is monochrome, the artwork carries all colour and all humour. Placeholder tiles should be saturated, flat, and varied — citrus, cobalt, scarlet, cream, forest, lilac — with bold simple shapes and invented label lettering drawn as SVG paths or plain shapes, never as copied packaging. Keep interface elements strictly to the seven palette values; if a colour appears in the header, caption, or footer that is not in §1, it is wrong. Glyph tiles in the headline are paper white; any colour inside them stays inside the glyph.

## §8A Motion Table

Evidence priority: live CDP capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build. The dominant measured rhythm is 400ms on the default ease curve — it governs the scroll-reveal fades, the artwork zoom, and the link-colour fades alike — with a quicker 140ms ease-in-out for the header's scroll behaviour and 600ms on `cubic-bezier(.4, 0, .2, 1)` for the mobile menu overlay.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Scroll into view | Project tiles, captions, and content blocks | Opacity 0 → 1 fade reveal (captions and image wrappers), artwork transform settling alongside | 400ms | 0ms | ease | CDP + CSS |
| 2 | Hover tile (fine pointer) | Tile artwork | Scale 1 → 1.1 inside clipped square frame | 400ms | 0ms | not recorded (default ease) | CSS |
| 3 | Leave tile | Tile artwork | Scale 1.1 → 1 | 400ms | 0ms | not recorded (default ease) | CSS |
| 4 | Hover nav / menu / footer link | Link | Colour nav grey → paper | 400ms | 0ms | not recorded (default ease) | CSS |
| 5 | Leave nav / menu / footer link | Link | Colour paper → nav grey | 400ms | 0ms | not recorded (default ease) | CSS |
| 6 | Image load | Tile artwork | Fade in from panel wash | 600ms | 0ms | cubic-bezier(.4, 0, .2, 1) | CSS |
| 7 | Page load | Hero headline and statement | Entrance fade | not recorded | not recorded | not recorded | — |
| 8 | Idle | Inline glyph tiles in headline | Looping star / eye / arrow animation | not recorded | not recorded | not recorded | — |
| 9 | Scroll down / up | Fixed header | Recedes on downward scroll, returns on upward scroll; transform and background settle | 140ms | 0ms | ease-in-out | CDP |
| 9b | Scroll state change | Header background | Background colour settles after scroll-back | 300ms | 0ms | ease-in-out | CDP |
| 10 | Activate menu button (mobile) | Full-screen menu overlay and nav list | Overlay visibility and list transform show / hide stacked nav links | 600ms | 0ms | cubic-bezier(.4, 0, .2, 1) | CDP |
| 10b | Activate menu button (mobile) | Burger hairlines | Top and bottom bars morph width/transform toward close state | 250ms | 0ms | cubic-bezier(.2, .6, .3, 1) | CDP |
| 10c | Page load | Header, content wrappers, footer | Initial content hold before reveal (no visible counter or gate) | 2000ms | 0ms | linear | CDP |
| 11 | Hover caption | Caption text | No effect exists; do not add | n/a | n/a | n/a | — |
| 12 | Load | Preloader counter / enter gate | None exists; the headline is the opening | n/a | n/a | n/a | — |
| 13 | Reduced motion | Reveal fades, tile zoom, glyph loops | Skipped; final states immediately | n/a | n/a | n/a | CSS |

Notes: Live capture (desktop 122 genuine started events, mobile 170, consent/spinner/zero-duration excluded) confirms the 400ms ease rhythm across caption/image opacity and artwork transform, the 140ms ease-in-out header settle, the 600ms menu overlay, and the 250ms burger morph above; a handful of sub-200ms interrupted artwork-transform fragments in capture are hover interruptions of the 400ms zoom, not separate timings. Stylesheet values are homepage-measured: the 400ms artwork zoom and 400ms link-colour transition come from the site's own custom rules, and the 600ms image-load fade on `cubic-bezier(.4, 0, .2, 1)` comes from the global animation rules the homepage enables. Where the stylesheet's longer global fade values and capture disagree, the captured 400ms is what the homepage actually runs. Where capture and stylesheet disagree, capture wins and the table must be updated to the captured value.

## Responsive

Breakpoints measured in the stylesheet: 767/768px does nearly all the homepage work, with secondary steps at 575/576px, 992px, 1024px, 1100px, and 1200px, plus hover/pointer queries gating every hover effect and a reduced-motion query disabling transitions.

- **<768px:** single-column-leaning tile wall (tiles stack or pair narrowly with captions beneath), headline lines scale fluidly so the longest line fits, statement wraps to a few lines, navigation collapses behind the hairline menu button with the full-screen overlay, secondary hero ornament sections are removed rather than shrunk, footer stacks. Captions remain always visible; no hover zoom.
- **≥768px:** desktop header bar with four inline links, hero headline at full poster scale, tile wall in its multi-column fluid rhythm with constant narrow gutters, hover zoom and link-colour fades active under fine pointers only.
- **992–1200px:** spacing and tile-size refinements only; the wall rhythm, square corners, and caption treatment do not change character. Do not add a max-width container that centres the wall with wide side margins — the wall runs close to the edges at every width.
- **Touch:** hover zoom and colour fades simply do not trigger; tiles are plain links with visible captions, nothing is hover-exclusive, no first-tap hover emulation.
- **Reduced motion:** no reveal fades, no tile zoom, glyph tiles static, header behaviour instant.

Verify at 390×844, 768×1024, 767×1024, 1440×900, and 1920×1080, checking the 767/768px boundary from both sides.

## What does not exist

- No cookie/consent banner, privacy notice bar, tracking prompt, or cookie-settings control — excluded deliberately; do not build one.
- No hero photograph, hero video, carousel, slider, or autoplay slideshow; the stacked type and glyph tiles are the opening.
- No hero call-to-action button, scroll prompt, client logo strip, statistics counters, or awards table.
- No section headings, filter bar, category tabs, sort control, pagination, or load-more button inside the tile wall.
- No hover-revealed captions, frosted chips, overlay titles, or caption colour changes; captions are always visible and static.
- No rounded corners, pill buttons, drop shadows, gradients, or coloured chrome anywhere in the interface.
- No search box, language switcher, theme toggle, or light mode; the page is black-ground only.
- No newsletter form, contact form, map, chat widget, or social feed embed in the footer; the footer is follow line, copyright, and nav only.
- No scroll-jacking, pinned sections, parallax, progress indicators, or back-to-top button.
- No real names, real clients, real addresses, real phone numbers, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: skip link, fixed transparent header (wordmark left, four links right, mobile menu button + overlay), `main` with hero section, tile-wall section, and sparse footer. Content visible by default; reveal states added only when JS is present.
2. Tokens: seven palette values, three type voices with system stacks, square corners everywhere, page inset shared by header, hero, wall, and footer.
3. Hero: five authored condensed-capital lines at fluid 6.2em scale, four to six inline SVG glyph tiles at cap-height, statement sentence with grey emphasised tail, no button or imagery.
4. Tile wall: roughly thirty linked tiles, square clipped frames, panel wash behind locally drawn saturated placeholder artwork, always-visible two-part captions (paper client, grey tagline), constant narrow gutters, modest size variation.
5. Hover: artwork scale 1 → 1.1 over 400ms on fine pointers only; captions and frames static; focus outline plus matching scale for keyboard.
6. Navigation colour: grey → paper over 400ms for header, overlay, and footer links; current page paper at rest.
7. Reveal: tiles, captions, and blocks fade in over 400ms on ease as they enter; artwork load fade 600ms on the same curve; no-JS and reduced-motion show final states.
8. Header scroll-back and mobile overlay per §2, with the measured 140ms/600ms/250ms timings from §8A and focus always able to reveal the header.
9. Footer: follow line, copyright, repeated nav — nothing else.
10. Responsive steps at 575/768/992/1024/1100/1200px with 768px primary; verify both sides of 767/768px.

## Verify

- Load at 1440×900: black ground, small wordmark top-left, four grey links top-right with the current page in paper, five stacked condensed headline lines filling the measure with glyph tiles inline, statement sentence beneath with a grey tail. No banner, button, photograph, or counter appears at any point.
- Count the tiles: roughly thirty, square-cornered, narrow constant gutters, each with a visible paper client name and grey tagline, artwork saturated and varied, no headings or filters interrupting the wall.
- Hover a tile with a mouse: artwork zooms smoothly to about 1.1 inside its frame over roughly 400ms; caption and frame do not move or change colour. Leave and it settles back. On a touch viewport captions are present and tapping follows the link immediately.
- Hover Work, About, Contact, Shop: each fades from grey to paper over roughly 400ms and back; the header never gains a background or shadow, recedes on downward scroll, and returns on upward scroll and on keyboard focus.
- Scroll the wall: tiles and captions fade in over roughly 400ms as they enter, with no sliding, scaling, clipping, or stagger cascade; disabling JavaScript shows every tile immediately.
- Reach the footer: follow line, copyright, repeated nav links, nothing else — no form, map, address block, or giant wordmark.
- Resize 390×844 / 767×1024 / 768×1024 / 1920×1080: menu button and overlay below 768px, inline nav at and above it, headline longest line always fits, wall close to the edges at every width.
- Keyboard: skip link, wordmark, four nav links, every tile with visible paper outline, footer links — logical order throughout, header revealed when its links take focus.
- Enable reduced motion: no reveal fades, no tile zoom, glyph tiles static, all content in final state.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example` or a `vespervine.example` mailto, no real names or domains appear anywhere, no external assets are requested, and the wordmark and glyphs are inline SVG.
