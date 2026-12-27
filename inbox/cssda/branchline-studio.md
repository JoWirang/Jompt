---
title: "Branchline — Brand Licensing and Collaborations"
sourceUrl: https://arboresens.fr/
siteType: Agency & Studio
author: tole
tags: licensing-agency, editorial-serif, giant-wordmark, sticky-services, collaboration-grid
---

# Branchline — Brand Licensing and Collaborations

## Role

You are a front-end developer rebuilding a single-page brand-licensing agency homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour blocking, and motion behaviour described below with fictional placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, film, or client work from the reference; every name, brand, institution, address, and link in the build is invented for this exercise and points at an `.example` destination or a local placeholder.

## Goal

Build one long, editorial homepage for a fictional licensing and collaborations agency. The page opens on a warm blush ground with the studio name set as a single enormous ultralight serif wordmark bleeding off both edges, a small uppercase navigation row beneath it, and a 56px serif statement about imagining new stories for brands through licensing and collaborations. A full-bleed muted film panel follows, its frame un-clipping from a 40px inset as it scrolls through the viewport, with three tiny uppercase labels pinned at mid-height over the imagery. Below, a mission statement in 6vw serif gives way to a sticky, full-viewport services sequence of five numbered panels, then a deep indigo fields-of-work section where nine large serif discipline names dim to 10% except the hovered one, a blush client-logo wall, and an asymmetric twelve-column cluster of five collaboration tiles under a sticky difference-blend title. The page closes on a full-viewport oxblood footer with a centred invitation, contact columns, and the giant wordmark again, cropped by the bottom edge. Corners are square everywhere; there is no border radius in the measured stylesheet. Colour moves in large flat blocks — blush, cream, indigo, oxblood — never gradients, never shadows.

## Rules

- Fictional content only. The studio is "Branchline", the city is a fictional "Alderport", and every brand, institution, partner, address, phone number, and email address is invented. Every outbound link uses an `.example` host (for example `https://branchline.example/agency/`). Never reproduce a real studio, client, institution, publication, or place name.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, video hosts, or third-party scripts. Use system font stacks chosen to match the character described in §1, inline SVG for wordmarks and placeholder client marks, and CSS-generated or locally drawn placeholder artwork for every image and for the hero film poster. The hero "film" may be a locally generated animated placeholder (slow pan over drawn product shapes); it must not stream from anywhere.
- Motion must follow the §8A table exactly: durations, delays, staggers, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static. Scroll-scrubbed effects are tied to scroll position, not to a clock.
- Respect `prefers-reduced-motion`: when it is set, skip the loader and character-split reveals (show final text states immediately), disable smooth-scroll smoothing and snapping, show the film frame fully un-clipped, and render the services panels as a plain stacked list.
- The page must work with JavaScript disabled in a degraded but readable form: no loader blocking content, navigation visible, all five services readable in flow, all nine field names at full opacity, collaboration tiles visible, footer reachable. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1` (the giant wordmark, as live text), descriptive `alt` text on placeholder artwork, and visible keyboard focus states are required.
- Hover-only effects (field-name dimming, tile image settling, underline sweeps) are gated behind a fine-pointer media query (`hover: hover` and `pointer: fine`). On touch devices nothing is hover-exclusive and no first tap is spent revealing state.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference stylesheet is built from four flat grounds plus ink and two whites. Use only these measured values for chrome, text, and grounds; placeholder artwork may contain its own colours because it is imagery, not interface colour. Softer tints in the reference are these values at reduced opacity — implement them with opacity or `color-mix` from the tokens so no extra hex enters the build.

| Token | Value | Measured role |
|---|---|---|
| Blush | `#f1e0d8` | Main page ground: hero, mission, logo wall, collaboration cluster; text colour on the oxblood footer |
| Indigo | `#1a1a2e` | Deep blue-black ground of the fields-of-work section and the mobile menu overlay; matching dark text token |
| Cream | `#f6eee8` | Pale ground of the services sequence left half and its text card |
| Oxblood | `#52120a` | Footer ground, full viewport height |
| Ink | `#202020` | Primary text on blush and cream grounds |
| White | `#fff` | Text on indigo, sticky over-film labels, footer contact links |
| Warm white | `#fffcfa` | Mobile navigation text and footer centre copy at roughly 80% opacity |

No other accent, brand hue, gradient chrome, or validation colour exists. The fixed corner navigation is white with `mix-blend-mode: difference`, so it inverts against blush, indigo, and oxblood alike without extra tokens. Focus is a 2px ink outline offset 2px on light grounds, white on dark grounds. Border radius is zero throughout — every frame, card, and panel is square-cornered.

### Type character

Two voices carry the page: an ultralight editorial serif for everything large and emotional, and a quiet neo-grotesque sans for labels and body copy. Substitute system stacks that preserve the character; do not load webfonts and do not name any proprietary family.

**Editorial serif** — a high-contrast old-style serif with fine hairlines, bracketed serifs, and a true italic, used almost exclusively at weight 200 (ultralight). It sets the giant wordmark, the hero statement, the mission statement, service titles, field names, section titles, and the footer invitation. Emphasis inside a statement is never bold: the emphasised words switch to italic at the same weight. Fallback stack: `"Didot", "Bodoni MT", "Playfair Display", Georgia, serif` — any high-contrast display serif; if only a text serif is available, keep weight at the lightest available and preserve the sizes, because scale, not the exact cut, carries the effect. Letter-spacing is slightly negative at display sizes (−0.96px on the fields title, −1.2px on the mission statement, −0.4px on mobile titles).

**Studio grotesque** — a neo-grotesque sans with even stroke weight and a tall x-height, used at light (300) and regular (400) for navigation, labels, and paragraphs, and at medium (500) only for tiny uppercase kickers. Fallback stack: `"Helvetica Neue", Helvetica, Arial, sans-serif`. Uppercase labels carry positive tracking: 0.36px to 0.48px depending on size. Body copy tracking is 0.42px to 0.48px — unusually open, keep it.

### Type scale (measured steps)

Three sans tokens anchor the small end: 12px (extra-small), 14px (small), 16px (medium). Everything above is serif and mostly fluid.

- Kicker / corner navigation / over-film labels: 12px sans, uppercase, tracking 0.48px, weight 400–500.
- Navigation links, service body, cluster captions: 14px sans, tracking 0.42px, line-height about 1.2.
- Lead paragraph (logo-wall description, footer subtitle): 16px sans, line-height 1.2, tracking 0.48px.
- Hero statement: 56px serif weight 200, line-height 1.2, max-width 706px; steps down to 50px, then 45px, then 40px at line-height 1.1 and max-width 300px on mobile.
- Mission statement: 6vw serif weight 200, line-height 1.1, tracking −1.2px, italic emphasis.
- Services title (centred over the split panel): 12px uppercase sans spread across the full width — small type doing structural work against the imagery.
- Fields title: `clamp(30px, 6vw, 96px)` serif weight 200, line-height 1.1, tracking −0.96px, italic emphasis; 85px in one mid-range step, 40px on mobile.
- Field names list: 64px serif weight 200, stepping to 56px, then 24px on mobile.
- Logo-wall title: 64px serif weight 200, line-height 1.1, max-width 390px; 54px, then fluid to 54px, then 40px on mobile.
- Collaboration sticky title: 56px serif weight 200, line-height 1.1; 50px mid-range, 40px on mobile.
- Footer invitation: `clamp(45px, 5vw, 80px)` serif weight 200, line-height 1.0; 40px on mobile.
- Giant wordmark (hero `h1` and footer echo): 25.465vw serif, line-height 0.9, width max-content, shifted −0.84vw left so it bleeds off both edges; user-select none on the hero instance.

Preserve the contrast between the 12–16px sans and the 40px-plus serif; that jump is the page's main typographic gesture.

## §2 Loader and fixed corner navigation

On load, a percentage counter (starting at "0%") sits over the blush ground while the hero assembles; the counter's characters and the overlay panels leave per §8A, and the hero wordmark characters rise into place behind it. The loader is decorative progress theatre, not a gate the visitor operates: no button, no "enter" control. Under `prefers-reduced-motion`, and with JavaScript disabled, it must not appear at all.

The desktop navigation is a fixed full-viewport grid, three columns by two rows, 40px padding, white 12px uppercase sans, `mix-blend-mode: difference`, pointer-events none on the frame and auto on the links. Five elements occupy the corners and top centre: the wordmark link top-left, "The Agency" top-centre, "The Brands" top-right, "The Fields" bottom-left, "Contact" bottom-right (all pointing at `https://branchline.example/` paths). Elements start translated off-canvas (left column −130px, right column +130px, top centre −110px vertically) and slide in once the hero intro completes, then hide and return as sections demand, per §8A. There is no header bar, background, border, or shadow; the words float over whatever ground scrolls beneath and invert by blend mode. Each link carries a 1px underline that sweeps in from the left on hover with a trailing clone line, per §8A; the active page's underline rests in place and its link is inert.

On mobile (≤768px) the corner grid is replaced by a fixed top bar: wordmark left (16px padding), an uppercase "Menu" word-button right (14px, 24px/16px padding). Activating it slides a full-viewport indigo overlay down over the page; inside, the four links stack at 56px serif weight 200, line-height 1.3, tracking −0.56px, 16px left padding, with a justified uppercase 14px footer block of contact details at the bottom. The overlay open/close timings are in §8A. The menu button must expose `aria-expanded`, trap focus while open, and close on Escape.

## §3 Hero — giant wordmark, statement, film panel

The hero sits on blush. At the very top, the `h1` wordmark "branchline" in lowercase 25.465vw ultralight serif, line-height 0.9, margin-top −0.5%, shifted −0.84vw left, one nowrap line bleeding off both viewport edges. Its characters are split and masked, rising from below their line boxes during the intro (§8A). Below it, a content column of height `calc(20vh + 10vw)`, padding 10px 40px 0, space-between: first an uppercase 14px navigation row spread across the full width (the same four destinations, overflow hidden so words can rise into it), then the statement, bottom-aligned: "Imagining *new stories* for brands through *licensing* and *collaborations*" — 56px serif, max-width 706px, italic on the emphasised words, words rising with stagger per §8A.

Beneath the statement, the film panel: a 110svh-tall frame holding a muted, looping, inline film (`object-fit: cover`) over a poster frame, initially clipped to `inset(40px)` on all sides so blush shows as a margin, and fading in from opacity 0 during the intro. As the visitor scrolls the panel through the viewport, the clip inset scrubs from 40px to 0 (full bleed) while the statement drifts up and the over-film labels settle — all scroll-scrubbed, no clock duration (§8A). Three 12px uppercase white labels sit in a three-column row, sticky at 50vh, 40px side padding, fading to about 80% opacity: left "Diversification strategy", centre "Since 2011", right "Alderport" (fictionalised equivalents). The film is decorative (`aria-hidden`), muted, never autoplays with sound, and pauses off-screen and when the tab is hidden. Placeholder treatment: a flat drawn scene of product silhouettes — a perfume flacon, a watch, a tableware stack — on a deep ground with a very slow scale drift; the poster is the same scene still.

## §4 Mission statement

A blush section, padding 120px 40px, column gap 200px. First, the mission statement right-aligned, max-width 82.5vw, 6vw serif: a sentence along the lines of "For fifteen years, Branchline has accompanied *heritage houses*, *prestigious institutions* and *emblematic territories* in their diversification strategy." with italic emphasis. Below, a space-between row aligned to the bottom: left, a centred 12px uppercase kicker "Our mission"; right, two 300px text columns with 40px gap in 14px sans — the first explaining that the studio imagines new ways for brands to live through their identity, history, and know-how, a made-to-measure approach that turns heritage into a living story; the second, that from strategy to implementation it creates licensing programmes and bespoke collaborations that open new territories of expression. Invent equivalent copy; never translate the reference verbatim. At ≤1200px padding becomes 100px 40px and gap 180px; at ≤900px gap 160px and columns 250px; on mobile padding 80px 16px 16px, gap 120px, single column with 24px row gap, statement left-aligned full width.

## §5 Services — sticky five-panel sequence

The services sequence is the page's mechanical centrepiece. A sticky full-viewport stage (`height: 100lvh`, sticky top 0) holds five numbered services; scrolling advances through trigger zones and the stage cross-slides between panels — outgoing image and text halves clip away while the incoming pair clips in, side labels slide ±130px, and title lines fade, per §8A. Each panel splits 50/50: left half on cream, centring a square image card (22vw, min 320px, max 424px, aspect 1/1, overflow hidden) with a text overlay frame — 16px padding, space-between column, a 12px uppercase medium kicker row at top; right half a full-bleed placeholder image with a centred title band across it: a 12px uppercase sans row spread full width (service name left, index right), padded 0 40px, vertically centred. A counter (01–05) and prev/next arrow controls (32px glyphs, the previous rotated 180°) sit over the stage; the active counter digit rests at 80% opacity against 50% for the rest, transitioning per §8A. The five fictional services, each with two short paragraphs of invented copy:

1. **Strategic counsel** — defining the brand platform and diversification strategy, from potential analysis to new territories of expression; positioning, key categories, potential partners, distribution, and business model as a made-to-measure roadmap.
2. **Graphic charter** — designing the visual charter for diversification programmes and identifying the creative talents to translate positioning into a unique visual universe that keeps future products coherent.
3. **Licences & collaborations** — implementing diversification projects that extend strong brands into new categories, from partner search through development follow-up, contracts, and performance, over the long term.
4. **Retail strategy** — defining and deploying distribution for derived products, from e-commerce to physical and pop-up boutiques, designed and operated made-to-measure.
5. **Image & communication** — producing the content around diversification projects: photo shoots, film, social media, events, so the projects radiate.

On mobile the sticky stage is dismantled: panels stack in normal flow, image card square and full-width up to 424px, title band centred at the top, text below with generous padding, and a mobile control row (12px uppercase, counter plus arrows) appears at the panel bottom. With JavaScript disabled or reduced motion, all five panels render stacked and readable at every width. Arrow controls are real buttons with aria-labels; the counter is announced politely.

## §6 Fields of work — indigo dimming list

A deep indigo section, padding 200px 40px, column centred, white text. Centred title at `clamp(30px, 6vw, 96px)` serif: "From the *idea* to the *object*. From the *encounter* to the *realisation*." — two short sentences, italic emphasis, with a supporting line beneath: a vision beyond marketing counsel, imagining and staging bespoke collaborations carrying meaning, desire, and exception, across long-term multi-sector licensing or one-off collaborations. Then a centred paragraph, max-width 596px, 14px sans, margin 80px 0 40px, and a centred 12px uppercase link "Discover our fields of intervention" pointing at `https://branchline.example/fields/`, with the underline sweep of §2.

Below, the list itself: nine discipline names stacked, 24px gap, margin-top 80px, 64px serif weight 200, each a link to its `.example` field page: Fashion; Watchmaking; Jewellery; Perfumes & Scents; Decoration; Tableware; Gastronomy; Wines & Spirits; Children. On fine pointers, hovering the list dims every name to 10% opacity except the hovered one, which stays at 100% — the dim runs 200ms linear, the active name's return runs 300ms on `cubic-bezier(0.45, 0, 0.55, 1)` (§8A, live-capture confirmed). Keyboard focus on a name produces the same isolation. Padding steps: 170px 40px, then 180px 40px with an 85px title in the mid-range; mobile padding 80px 16px, title 40px, paragraph full width with 40px margins, names 24px. On touch, all names rest at full opacity and tap straight through.

## §7 Client wall and collaboration cluster

Back on blush: a section padded 120px top, 110px bottom, sides at the large-pad token (195px desktop, stepping 175px, 155px, 90px, 40px, then 16px as width falls). The head row is space-between, bottom-aligned: left, a 64px serif title, max-width 390px — "They entrust us with their *story*."; right, a 16px sans description, max-width 340px, explaining these are brand-diversification programmes operated by the studio as licensing agent. Below, margin-top 80px, a wrapping wall of ten fictional client marks: each cell aspect 132/120, width one column-count share of the row, mark centred `object-fit: contain`, drawn as inline SVG wordmarks or monograms in ink on blush — invented names only, no real logos. On mobile the wall becomes a three-column grid, title 40px max-width 280px, description full width with 40px vertical margins, section padding 80px 16px.

Then the collaboration cluster, still blush. A sticky title block (height 50vh, sticky top 25vh, `mix-blend-mode: difference`, pointer-events none) centres a 56px serif line in near-white: "A universe where brands *meet* to create the *unexpected*" — the difference blend inverts it over each tile it crosses. Beneath and around it, the grid: side padding at the large-pad token, bottom padding 240px, twelve columns, 24px column gap, five tiles placed asymmetrically with negative margins so they overlap the title's travel:

- Tile 1: row 1, columns 1–3, image aspect 339/474 (portrait).
- Tile 2: row 2, columns 10–12, margin-top −10%, aspect 334/322.
- Tile 3: row 3, columns 2–5, aspect 470/366.
- Tile 4: row 4, columns 8–12, margin-top 20%, shifted right by large-pad minus 40px, aspect 596/533.
- Tile 5: row 5, columns 3–5, margin-top −4vw, aspect 283/377 (portrait).

Each tile is a link to a fictional collaboration page (`https://branchline.example/brands/<slug>/`) with a 14px uppercase caption beneath the image naming the invented pairing — for example "Maison Verre & the Alpine Resort →", "National Air Display & Atelier Fer →", "Museum of Natural History & Trail Shoe Co →", "The Presidency & Maison Lumière →", "Botanical Garden & Studio Marin →" — each with a trailing arrow glyph that nudges on hover per §8A. Tile imagery rests scaled at 1.04 inside its clipped square-cornered frame and settles to 1.01 on hover over 800ms (§8A); placeholder artwork is flat product-like compositions in muted palettes, no real people or packaging. On mobile the cluster collapses to one column, 40px row gap, 16px padding, tiles full width keeping their aspect ratios, the sticky title becomes a static 40px ink heading above the grid, and hover settling is disabled.

## §8 Footer — oxblood invitation

The footer is oxblood, blush text, min-height `calc(100vh + 1px)`, column space-between, overflow clipped. Top: a three-column head, padding 40px 40px 0 — left, the wordmark and a 16px subtitle (382px wide, margin-top 32px) along the lines of "Imagining new stories for brands, through licensing and collaborations"; centre, the four navigation links stacked uppercase 14px; right, a right-aligned contact column, 41px gap: email `hello@branchline.example`, two social links (generic platform names to `.example` profiles), and a two-line fictional street address in Alderport. Centre: the invitation in `clamp(45px, 5vw, 80px)` serif, centred, warm white at 80% — "Shall we imagine something *together*?" — with a 12px uppercase white contact link beneath it, margin-top 40px, underline sweep on hover. Bottom: a 14.5vw-tall band where the giant 25.465vw wordmark sits absolutely, bottom −9vw, left −0.84vw, pointer-events none, cropped by the footer's bottom edge so only its upper two-thirds show; above it a legals row, 10px uppercase warm white at 80%, tracking 0.4px, space-between, padding 0 40px, margin-bottom 16px: legal notice link, privacy link, copyright with the current year. On mobile the head stacks centred, subtitle 270px at 14px, invitation 40px at 342px wide, centre block flexes to fill and lifts −15%, legals 9px with asymmetric padding, wordmark crop unchanged. No form, no map, no newsletter field, no back-to-top button.

## §8A Motion Table

Evidence priority: live capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts are excluded from this table and from the build. Script tweens use named exponential and power easings plus two custom curves; where a custom curve was measured it is described by its character (slow start, long settle) rather than approximated with a generic keyword. The dominant stylesheet rhythm is transform settling on `cubic-bezier(0.07, 0.36, 0.11, 0.99)`.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Loader counter characters | Characters slide up and out, staggered | 860ms | 0ms, stagger 30ms | power2-out | JS literal |
| 2 | Load complete | Loader overlay panels | Panels translate up −100%, staggered | 1120ms | 0ms, stagger 20ms | custom page-transition curve (slow start, long settle) | JS literal |
| 3 | Intro | Hero wordmark characters | Masked characters rise to yPercent 0 | 1600ms (1750ms variant) | 100ms (430ms variant), stagger 40ms | exponential-out | JS literal |
| 4 | Intro | Hero statement words | Masked words rise to yPercent 0 | 1400ms (1600ms variant) | 300ms (900ms variant), stagger 30ms (60ms variant) | exponential-out | JS literal |
| 5 | Intro | Film panel and over-film labels | Opacity 0 → 1 | 1000ms | 0ms (720ms variant) | cubic-bezier(0.45, 0, 0.55, 1) | JS literal |
| 6 | Intro complete | Corner navigation elements | Slide from ±130px / −110px offsets to rest | 1600ms | varies | exponential-out | JS literal |
| 7 | Section change | Corner navigation | Hide to offsets | 400ms | 0ms | power2-in | JS literal |
| 8 | Scroll through hero | Film frame clip, statement, labels | Clip inset 40px → 0; statement y 70 → −50; labels y 0 → −40, all scrubbed to scroll | scrubbed, not timed | — | none (linear scrub, smoothing 0.5) | JS literal |
| 9 | Scroll (global) | Page scroll | Smoothed wheel scrolling, lerp 0.085, wheel multiplier 0.8; proximity snapping between stage stops | snap 800ms | — | cubic-out | JS literal |
| 10 | Hover link (fine pointer) | Link underline + clone | Underline sweeps x −101% → 0, clone follows | 600ms underlined / 800ms plain | 100ms clone | power3-in-out | JS literal |
| 11 | Leave link | Underline + clone | Sweep out to 101% / reset −101% | 600ms | 0ms / 100ms | power3-in-out | JS literal |
| 12 | Services advance | Incoming/outgoing panel halves | Clip-path wipe between panels | 800ms | 0ms | power2-in-out | JS literal |
| 13 | Services advance | Side labels, title lines | Labels slide to ∓130px / −50px; lines fade out | 800ms labels, 300ms lines | 0ms | power3-out labels, cubic-bezier(0.45, 0, 0.55, 1) lines | JS literal |
| 14 | Services settle | Incoming labels, title lines | Labels return to 0; lines rise from yPercent 100 | 1000ms labels, 1200ms lines stagger 50ms | 400ms / 500ms | exponential-out | JS literal |
| 15 | Services counter | Counter digits | Active digit opacity 0.5 → 0.8, others reverse | 400ms | 0ms | power2-out | JS literal |
| 16 | Hover fields list (fine pointer) | Non-hovered field names | Opacity 1 → 0.1 | 200ms | 0ms | linear | CDP + CSS |
| 17 | Hover field name | Hovered field name | Opacity holds/returns to 1 | 300ms | 0ms | cubic-bezier(0.45, 0, 0.55, 1) | CDP + CSS |
| 18 | Hover collaboration tile (fine pointer) | Tile image wrapper | Scale 1.04 → 1.01 inside clipped frame | 800ms | 0ms | cubic-bezier(0.07, 0.36, 0.11, 0.99) | CDP + CSS |
| 19 | Leave tile | Tile image wrapper | Scale returns to 1.04 | 800ms | 0ms | cubic-bezier(0.07, 0.36, 0.11, 0.99) | CDP + CSS |
| 20 | Hover tile / link arrow | Arrow glyph span | Translate x −12px → 0 (resting offset settles) | 500ms | 0ms | cubic-bezier(0.07, 0.36, 0.11, 0.99) | CDP + CSS |
| 21 | Open mobile menu | Indigo overlay + dim layer | Overlay y −101% → 0; dim opacity to 0.9 | 960ms | 0ms | custom page-transition curve / opacity curve | JS literal |
| 22 | Close mobile menu | Indigo overlay + dim layer | Overlay y → 100%; dim fades out | 750ms | 0ms | custom close curve (measured) / opacity curve | JS literal |
| 23 | Page transition (outbound) | Leaving view + overlay | View y 0 → −170px; overlay opacity 0 → 0.6; entering view clip inset 100% → 0 | 1120ms view/clip, 860ms overlay | 0ms | custom page-transition curves | JS literal |
| 24 | Reveal on scroll | Section titles and blocks | Character/line masked rise, threshold 0.5 | 1600ms, stagger 40ms | 0ms | exponential-out | JS literal |
| 25 | Footer contact reveal | Footer centre lines | Masked lines rise from yPercent 100 | 1300ms, stagger 80ms | 590ms | exponential-out | JS literal |
| 26 | Hover client mark | Logo cell | Any timed effect | not recorded | not recorded | not recorded | — |
| 27 | Reduced motion | Loader, splits, smoothing, scrub | Skipped; final states immediately, native scroll | n/a | n/a | n/a | CSS |

Notes: live capture (desktop 48 genuine started events, mobile 76, consent/spinner/zero-duration excluded) confirms rows 16–20 directly: the 200ms linear dim and 300ms opacity-curve return on the nine field names, the 800ms image-wrapper settle on tiles (desktop), and the 500ms/800ms arrow-span transforms on both viewports. Script-driven tweens (rows 1–15, 21–25) run outside the CSS animation timeline and are evidenced by measured script literals, including the custom easing curves. Where capture and stylesheet disagree, capture wins and the table must be updated to the captured value.

## Responsive

Breakpoints measured in the stylesheet: 768px, 900px, 1000px, 1100px, 1200px, 1300px, 1400px, and 2500px, with 768px doing nearly all the structural work. The large side-padding token steps 195px → 175px → 155px → 90px → 40px → 16px across those widths.

- **≤768px:** corner navigation replaced by top bar plus indigo overlay menu (56px serif links); hero statement 40px, max-width 300px, content margin-top `clamp(80px, 22svh, 600px)`, side padding 16px, film clip inset 16px, over-film labels padded 16px; mission single column, padding 80px 16px 16px; services un-stickied and stacked with mobile controls; fields padding 80px 16px, title 40px, names 24px; logo wall three-column grid, section padding 80px 16px; cluster single column, 40px row gap, static 40px title; footer centred stack, invitation 40px. The giant wordmark stays 25.465vw at every width.
- **769–1200px:** desktop structure intact; hero statement steps 50px then 45px; mission columns narrow to 250px at ≤900px; fields title 85px in its mid-range step, names 56px; logo-wall title 54px then fluid; cluster title 50px; large-pad token shrinks through 175/155/90px.
- **>1200px:** full 195px large-pad, 64px field names and logo title, 56px hero statement and cluster title, mission gap 200px. No max-width container — grounds and the wordmark run edge to edge at every width, including ≥2500px where only padding refinements apply.
- **Touch:** field-name dimming, tile settling, and underline sweeps do not trigger; names rest at full opacity, tiles are plain links, the services arrows and counter remain operable, nothing is hover-exclusive.
- **Reduced motion:** no loader, no character splits, no smooth scrolling or snapping, film frame fully un-clipped, services stacked, all final states immediate.

Verify at 390×844, 768×1024, 800×1024, 1440×900, and 1920×1080, checking the 768px boundary from both sides.

## What does not exist

- No cookie/consent banner, privacy notice bar, tracking prompt, or cookie-settings control — excluded deliberately; do not build one.
- No header bar, logo lockup in a bar, search box, language switcher, or call-to-action button in the chrome; navigation is floating corner words (desktop) or a word-button plus overlay (mobile).
- No hero headline above the wordmark, no subheading button, no scroll prompt; the wordmark and statement are the opening.
- No filter bar, category tabs, sort control, pagination, or load-more button anywhere on the homepage.
- No carousel with dots, autoplay slideshow, marquee ticker, or testimonial rotator; the services stage advances by scroll and arrows only.
- No pricing, statistics counters, awards table, team grid, or services price list; the mission and services copy carry that weight.
- No contact form, newsletter input field, map, chat widget, or social feed embed.
- No border radius, drop shadows, pill buttons, or gradient chrome anywhere; frames are square and grounds are flat.
- No visible theme toggle; the four ground colours are fixed per section.
- No real names, real clients, real institutions, real addresses, real phone numbers, or links to real domains — everything is fictional and `.example`-based.

## Build

1. Scaffold: loader overlay, fixed corner navigation (desktop) and top bar plus indigo overlay menu (mobile), `main` with hero, mission, services, fields, logo wall, cluster, then the oxblood footer. Loader and hidden nav states apply only when JS is present; no-JS shows the page directly.
2. Tokens: seven palette values, opacity-derived tints, serif and grotesque system stacks, 12/14/16px sans steps, large-pad token with its five steps, zero radius everywhere.
3. Hero: 25.465vw wordmark `h1` bleeding both edges, uppercase nav row, 56px statement with italic emphasis, 110svh film panel clipped `inset(40px)`, three sticky over-film labels at 50vh.
4. Intro and scroll: loader counter and panels per §8A rows 1–6, scrubbed un-clip per row 8, smoothed scrolling with proximity snap per row 9, underline sweeps per rows 10–11.
5. Mission: right-aligned 6vw statement, kicker plus two 300px columns, breakpoint steps at 1200/900/768px.
6. Services: sticky 100lvh stage, five 50/50 panels, square cream image card, centred title band, counter and arrows, clip-wipe advance per rows 12–15; stacked fallback for mobile, no-JS, and reduced motion.
7. Fields: indigo ground, centred clamp title, nine 64px serif names with 200ms linear dim / 300ms opacity-curve isolation on fine pointers and focus.
8. Logo wall and cluster: ten SVG client marks in 132/120 cells; sticky difference-blend title over the asymmetric twelve-column five-tile cluster with authored aspect ratios and negative margins; tile image settle 1.04 → 1.01 over 800ms.
9. Footer: oxblood full-viewport, three-column head, centred invitation with contact link, legals row, cropped giant wordmark band.
10. Responsive steps at 768/900/1000/1100/1200/1300/1400/2500px with 768px primary; verify both sides of 768px.

## Verify

- Load at 1440×900: the percentage loader clears, wordmark characters rise into the 25.465vw line bleeding off both edges, corner navigation slides into place inverting over the blush, the 56px statement settles, and the film panel fades in clipped by a 40px blush margin. No banner or enter button appears at any point.
- Scroll the hero: the film frame un-clips to full bleed in step with scroll, the three uppercase labels stick at mid-height over the imagery, and scrolling feels smoothed with gentle snapping at stage stops.
- Scroll the mission and services: the 6vw statement and two columns read cleanly; the services stage sticks for five panels, each advancing with a clip wipe, sliding labels, rising title lines, and the counter digit brightening; arrows move panels manually.
- Hover the fields list with a mouse: eight names dim to 10% over about 200ms while the hovered name stays full and returns over about 300ms; keyboard focus isolates a name the same way. On touch all nine rest at full opacity.
- Scroll the logo wall and cluster: ten fictional marks in their cells; the difference-blend title inverts as tiles cross it; hovering a tile settles its image from 1.04 to 1.01 over about 800ms and nudges its arrow.
- Reach the footer: oxblood ground, centred invitation, contact columns, legals row, and the giant wordmark cropped by the bottom edge. No form, map, or cookie control exists.
- Resize 390×844 / 768×1024 / 800×1024 / 1920×1080: overlay menu, stacked services, 24px field names, single-column cluster, and centred footer below 768px; corner navigation and sticky stage above it; wordmark always 25.465vw; no max-width container.
- Keyboard: corner links, statement links, services arrows, nine field names, ten client marks, five tiles, footer links — visible outline throughout, logical order, menu traps focus and closes on Escape.
- Disable JavaScript: no loader, navigation and all sections readable in flow. Enable reduced motion: same, with native scrolling and no split-text or scrub effects.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example` or a `branchline.example` mailto, no real names or domains appear anywhere, no external assets are requested, and corners are square throughout.
