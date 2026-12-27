---
title: Tavro Studio
sourceUrl: https://akaru.fr/
siteType: Agency & Studio
author: tole
tags: creative-agency, beige-editorial, giant-letterforms, stacked-panels, awards-list
---

# Tavro Studio — Creative Web Agency Homepage

## Role

You are a senior front-end engineer and motion designer rebuilding, from scratch, the homepage of a fictional independent creative web agency called **Tavro**. The reference layout is an award-calibre agency homepage: a warm beige canvas, near-black ink, a five-letter wordmark drawn as individual oversized SVG letterforms that dominate the first viewport, full-height stacked case-study panels that slide over one another as the visitor scrolls, a dense two-column project grid, a black awards chapter with very long hairline award rows, five colour-coded expertise panels that stack in the same pinned manner, an agency chapter with an asymmetric photo gallery, and a tall footer closed by the giant letterforms again. Every name, client, award body, address and sentence in your build is the fictional copy supplied in this specification. Do not copy any real studio name, client name, award name, address, email, phone number or sentence from anywhere else; if a detail is not specified here, invent neutral placeholder content in the same register or omit it.

## Goal

Produce one self-contained, production-quality homepage that reproduces the structure, proportions, palette, typography scale, stacking behaviour and motion character described below, at desktop (1440×900), tablet and mobile (390×844) sizes. The page must feel like a precision instrument: huge confident letterforms, tiny uppercase micro-labels, hairline rules everywhere, pill buttons with a dot-and-arrow disc, and scroll choreography in which whole viewport-height panels cover the previous one rather than ordinary document flow doing all the work. Smooth scrolling, split-line title reveals, image parallax inside clipped frames, hover inversions on list rows and colour-coded expertise panels are all part of the goal, not optional decoration.

## Rules

1. One page only. Navigation items may point to in-page anchors or to `https://tavro.example/...` placeholder routes; never link to a real third-party site.
2. All contact details use placeholders: `hello@tavro.example`, `jobs@tavro.example`, `+00 0 00 00 00 00`, and a fictional street address of the form "00 Example Quay, 00000 Example City". Social links point to `https://tavro.example/social/...`.
3. No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, age gate or promotional overlay of any kind, even if you believe the reference might have one. The only overlay allowed is the menu described in §2 and the brief loading screen described in §2.
4. No stock-photo URLs and no hotlinked imagery. Every visual is either inline SVG letterforms/icons you draw, a CSS gradient/pattern placeholder panel in the palette colours, or a `<video>`-style placeholder block with a poster gradient. Label placeholder media with its intended subject in an `aria-label`, not with visible caption text unless the specification asks for a caption.
5. Use only the seven measured hex colours listed in §1 for solid fills, text and borders. Tints must be produced with opacity of those colours, never with new hex values. The single exception is a black-at-40%-opacity gradient veil over hovered project tiles, expressed as `rgba(0,0,0,.4)`.
6. Typography must come from locally available system stacks shaped as described in §1 (a neutral grotesque for display/body, a serif for uppercase micro-labels). Do not load webfonts from a CDN and do not name any real commercial typeface in code or comments.
7. Motion timings in §8A are measured values, not suggestions. Where the table says "not recorded", choose a tasteful equivalent in the same easing family and do not present your guess as measured in comments.
8. Respect `prefers-reduced-motion`: disable smooth scrolling, pinned stacking transforms, split-line reveals and parallax, and show all content in its final state.
9. The page must remain fully readable with JavaScript disabled: stacked panels become ordinary sequential full-height sections, the loader never blocks content, and the menu button degrades to a visible list of anchor links.
10. Keep the DOM semantic: one `<h1>`, section `<h2>`s, expertise `<h3>`s, lists for award rows and expertise bullets, `<address>` in the footer, and buttons (not clickable divs) for the menu toggle.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values — use no others)

| Token | Hex | Role |
|---|---|---|
| `--beige` | `#f1efeb` | Page canvas; agency chapter and project-grid background |
| `--ink` | `#0e0e0e` | Primary text, letterforms, loader and awards-chapter background, button fill |
| `--white` | `#fff` | Text on ink/colour panels, award-row hover fill, button label on hover |
| `--terra` | `#e49366` | Accent 1: menu-burger disc, contact hover colour, featured panel 2 background, hero-menu dot 1 |
| `--green` | `#798e7b` | Accent 2: featured panel 3 background, projects-section underlay, hero-menu dot 2 |
| `--pink` | `#b692a1` | Accent 3: featured panel 1 background, hero-menu dot 3 |
| `--blue` | `#bfccd8` | Accent 4: hero-menu dot 4, expertise panel tint |

The four accents always cycle in the order terra → green → pink → blue wherever a repeating colour sequence is needed (hero-menu dots, expertise panels). Hairlines are 1px solid ink on beige/white, or 1px solid white on ink/colour. There are no drop shadows anywhere in the design; separation is achieved with colour fields, hairlines and overlap only. Corner radius is essentially binary: fully round pills/discs (`border-radius: 10rem` or `100%`) versus square-cornered panels, images and rows. Do not introduce intermediate radii except the 3rem pill used for the year chip on project hover.

### Fluid root sizing

The whole layout is rem-driven off a viewport-relative root font size, which is the single most important proportion rule on the page:

- Landscape / desktop: `html { font-size: .69444vw }` so that **1rem = 10px at 1440px wide** and everything scales linearly with viewport width.
- Portrait phones: `html { font-size: 2.66667vw }` so that **1rem = 10px at 375px wide**.
- Portrait tablets (768–1180px): `html { font-size: 1.30208vw }` so that 1rem = 10px at 768px wide.
- Short landscape screens: `html { font-size: .84746vw }` (1rem = 10px at 1180px).

All sizes below are given in rem under that system; at the 1440px reference width, multiply by ten for pixels. Body text is 1.6rem. Because the root scales, never add max-width caps that would freeze the layout on wide screens; the design intentionally grows.

### Type system

Two families, both system stacks in your build:

- **Grotesque** (display + body): a neutral neo-grotesque stack such as `"Helvetica Neue", Arial, sans-serif`. Weights: 400 regular for large titles and body, 500 medium for sub-titles and buttons, 600 semibold for emphasis inside titles and for the project-hover header.
- **Serif micro-label**: a transitional serif stack such as `Georgia, "Times New Roman", serif`, weight 600, always uppercase, letter-spacing `-.05em`, line-height 1.4. This is the voice of every eyebrow, category, year, index number and award-row label.

Scale (desktop / mobile, rem):

| Style | Size | Notes |
|---|---|---|
| Display title (section `<h2>`) | 9.6 / 4.8 | Grotesque 400, line-height normal (≈1.0–1.1), tight tracking |
| Expertise / agency sub-title | 5.4 / 2.4 | Grotesque 500 |
| Card title | 3.2 / 2.4 | Grotesque 500 |
| Lead paragraph | 2.4 / 1.8 | Grotesque 400 |
| Body | 1.8–1.6 | Grotesque 400 |
| Button label | 1.6 | Grotesque 500 |
| Micro-label | 1.1 / 1.0 | Serif 600 uppercase, `-.05em`, line-height 1.4 |

Headline tracking is slightly negative (between `-.01em` and `-.03em` as size grows); micro-labels use the full `-.05em`. Italic and semibold runs inside large titles are used for emphasis words — keep that device: one italic or semibold word per big title is characteristic.

### Breakpoints (measured)

Primary layout breakpoints are **768px** (phone/tablet), **1080px** (tablet/desktop — the stacking, two-column and hero-menu layouts switch here) and **1440px / 1920px** refinements. Hover styles are gated behind `@media (hover:hover) and (pointer:fine)`. Small-viewport-height desktop (`max-height: 799px`) compresses hero padding. Use exactly these breakpoints so the responsive behaviour in the Responsive section lines up.

### Buttons (the pill-and-disc component)

One button component is reused everywhere ("View the project", "View all projects", "Our profile", "See the expertise", "Contact us"):

- Inline-flex, height 6rem, fully round (`10rem` radius), padding `0 1rem 0 3rem`, gap .7–1rem, label 1.6rem grotesque 500, transparent background, 1px inset ring (box-shadow inset) in the current foreground colour.
- At the right end sits a circular disc containing a small diagonal arrow (↗-style SVG). The disc background is the foreground colour and the arrow is the background colour; there is also a small dot element inside the disc wrap that inverts on hover.
- Hover: an ink (or white, on dark sections) fill scales up from the bottom (`transform: scaleY(0) → scaleY(1)`, origin flips from top on enter to bottom on leave — see §8A), the label and arrow invert, and the disc becomes white/ink accordingly. The label colour transition is 400ms, the fill 500ms.
- Dark variant (on ink or colour panels): white ring, white label, white disc with ink arrow; hover fill is white and label turns ink.
- Buttons are pointer-events-none until revealed by their entrance animation, then become interactive — replicate by toggling a class, and make sure keyboard focus still works and shows a visible outline.

## §2 Loader, header and full-screen menu

### Loader

On first load a fixed, full-viewport ink panel (z-index above everything) centres the five letterforms in white at roughly 24.6rem × 7.1rem. It is present in the initial HTML so there is no flash of unstyled page, and it fades out (opacity to 0, pointer-events none) once the page is ready; the hero letterforms then perform their entrance (see §8A). If JavaScript is disabled or reduced motion is preferred, the loader must not appear at all. There is no progress bar, percentage counter or spinner in the loader — just the wordmark on ink.

### Header

A fixed header, pointer-events-none except on its interactive children, padded 3rem top / 3rem left / 2.5rem right on desktop (2rem on mobile), containing:

- Left: the five-letter wordmark as inline SVG, about 10rem wide × 5rem tall on desktop, 7.5rem × 4rem on mobile, ink fill (it inverts to white while the menu is open or over the black awards chapter — implement with a theme class toggled by scroll position or simply `mix-blend-mode: difference` if that reproduces the same result with the palette).
- Right: the menu burger (below).

The header itself has no background, border or shadow at any scroll position.

### Menu burger

A pill 12rem wide × 6rem tall, fully round, with a near-black fill, the word "Menu" in white at the left, and at the right a 4rem circular wrap containing three small terra discs/dots arranged vertically (gap .4rem) that read as an abstract burger icon. Measured behaviour:

- The pill content is masked with an SVG mask so the label area and disc area feel like one punched shape; a plain pill with the same geometry is an acceptable simplification if the mask proves fragile, but keep the 12×6rem proportions and the terra discs.
- On open, the disc wrap gap collapses to 0 over 100ms, the pill background switches to ink after a 400ms delay, and the mask position shifts so the control reads as a close control. While the menu is opening/closing the burger ignores pointer events.
- The burger is hidden (clipped, pointer-events-none) until the hero entrance completes.

### Full-screen menu overlay

Opening the burger reveals a full-viewport ink overlay containing, top to bottom:

1. The giant white letterforms across the top area (same five SVG letters, gap 1rem desktop / .5rem mobile, with a white block behind part of the lockup on one side — a 4.95rem-tall white rectangle inset 1.5rem from the right edge is part of the measured design; reproduce it as a graphic accent).
2. A vertical list of four huge navigation items — **Projects**, **Expertises**, **Agency**, **Contact** — each row a display-size grotesque title with a circular arrow disc at the right; rows are separated by hairlines and the arrow disc fills with the next accent colour on hover.
3. A contact block in micro-labels: address column, socials column (four text links), emails column, phone column. Phone and social links turn terra on hover (500ms colour transition).
4. A footer strip inside the overlay: legal link left, "© 2026 Tavro" right, both micro-labels.

The overlay items reveal with split-line rises (see §8A). Escape closes the menu; focus is trapped while open; body scroll is locked while open.

## §3 Hero

The hero occupies the first viewport (100vh / 100lvh on desktop; on mobile it is a shorter 50vh-minimum block followed by the first featured panel). Its centrepiece is the wordmark as five individual SVG letterforms — **T A V R O** — each letter its own inline SVG so it can be transformed independently, laid out in a flex row with 1.4rem gaps on desktop (.6rem on mobile), centred horizontally and vertically, total width **46vw** on desktop and `calc(100% - 4rem)` on mobile (`calc(100% - 6.4rem)` in the tablet band). Letters are ink-filled on the beige canvas, with a subtle `perspective(100rem)` transform context so entrance/hover tilts read as three-dimensional. An accessible `<h1>` ("Tavro, creative web agency") is present for assistive technology; visually the letterforms are the title.

Around the letterforms:

- **Hero menu row** (desktop only, hidden below 1080px): a row across the top of the hero, inset 3.2rem from each side, starting 6rem from the top, with the four items Projects / Expertises / Agency / Contact spread space-between. Each item is a micro-label title plus a 4rem circular arrow disc. At rest the disc shows only a small coloured dot (the accent colour scaled to .2) and no arrow; on hover the dot expands to the full disc over 500ms, a second ink disc scales in behind it with a 200ms delay, and the arrow slides in from lower-left while fading in. On un-hover the arrow exits instantly after a 300ms delay while fading over 200ms. Dot colours cycle terra, green, pink, blue across the four items.
- **Intro paragraph**: a lead-size (2.4rem) paragraph, max-width about 46vw column on desktop, reading in the fictional copy: "We are a web agency with a precision craft. To build sites and designs, we combine audacity with an obsessive love of the detail that kills." Place it in the lower-left content column on desktop; on mobile it sits under the letterforms with 13rem top / 20rem bottom padding inside the hero content.
- **Social links**: four micro-label text links (use generic labels such as "Photo", "Network", "Micro", "Social", or invent network names) stacked or in a row at the hero's lower area, terra on hover.
- **Hero footer**: a bottom strip (3.2rem from the bottom on desktop) carrying small print such as the current year and a scroll hint. Keep it quiet: micro-labels only.

The hero is the first of the stacked panels: as the visitor scrolls, the first featured project panel slides up and covers it (see §4), while the letterforms parallax/scale slightly — exact hero-exit values are listed in §8A, with unmeasured parts marked not recorded.

## §4 Featured projects — three stacked full-height panels

Immediately after the hero, three featured case studies are presented as full-viewport panels that stack: each panel is 100vh tall in its sticky inner frame, the scroll track for the first two is 200vh with the following panel pulled up by −100vh, and z-index increases panel by panel (10, 20, 30) so each new panel covers the previous one as you scroll. On desktop the panels are **66.6vw wide** and right-aligned within the page (the left third of the viewport remains beige canvas showing the section furniture); on mobile they are full width. Each panel has a flat accent background, 1rem inner padding, and this anatomy:

- A large image/video placeholder (16:9, object-cover) occupying the upper/central area, clipped by its frame, with inner parallax on scroll.
- A header row: category micro-label left (e.g. "Showcase site"), year in a 3rem-radius outline pill right.
- A huge project title (display size) near the bottom, revealed with a split-line rise.
- A one-line baseline describing the client sector in lead size.
- A "View the project" pill button (dark or light variant chosen for contrast against the panel colour).

The three fictional featured projects, in order:

1. **Atelier Brume** — pink panel. Category "Showcase site", year 2026, baseline "Architectural design & project management". Index "01".
2. **Ronan Vale** — terra panel. Category "Showcase site", year 2025, baseline "Artist, sculptor, musician". Index "02".
3. **Pippa & Co** — green panel. Category "E-commerce", year 2025, baseline "Pet-nutrition brand". Index "03".

Index numbers ("01", "02", "03") appear as micro-labels in the panel furniture and repeat in the left-hand rail on desktop. The third panel's track is a plain 100vh (no extra scroll length) because the grid section follows.

## §5 Project grid and manifesto

Below the featured stack, still within the 66.6vw right-hand column on desktop (full width, 1rem side padding, on mobile), a grid of further projects:

- Two columns on desktop with 1rem gaps; each tile is 16:9 (`aspect-ratio: 640/360`), image placeholder filling the tile, square corners, 1rem bottom margin on mobile where tiles stack full-width.
- Seven project tiles, each with a hover overlay (desktop, fine pointers only): a 40%-black veil fades in, a header row appears (category left, year pill right, grotesque 600 at 1.8rem, padding 2.8rem/2rem), and a large centred title rises from a clipped line mask. On touch devices the title and category are simply shown under or over the tile without hover.
- Fictional grid projects (title — category — year): "Maison Lueur Editions — E-commerce — 2025", "Northwind Store — Art direction — 2020", "Sanctum — Art direction — 2023", "Between Rivers — Art direction — 2025", "Moonfield Studio — Art direction — 2024", "Casa Yoko — Art direction — 2022", "Alpine Peaks — Art direction — 2020".
- The final grid cell is a button cell (aspect 640/260) centring a "View all projects" pill button on the beige canvas.

Under the grid, the **projects description / manifesto** block (full page width, beige):

- Left: the section title "Projects" in display size with a small "00" index, and a manifesto paragraph in lead size: "Creation and innovation sit at the heart of our process, with the desire to do things differently, always tailor-made. Cheerfully, we say no to the already-done, the already-seen, the already-read."
- Right (or below on mobile): a skills list of four rows, each 28–36rem wide, right-aligned text, 4rem tall, hairline under each row, index number left and label right: "00 — Visual identity, brand guidelines, logo", "01 — Bespoke showcase websites", "02 — Art direction, web design, UX & UI", "03 — E-commerce & sales platforms". Row labels turn terra on hover over 500ms. Rows reveal with a clipped rise as they enter.

## §6 Awards chapter (black)

A full-bleed ink chapter. Its hero is a 200vh scroll track with a sticky 100vh ink container (padding 0 3rem 10rem on desktop; 9rem top, 2rem sides on mobile) containing:

- Left column (offset 10rem from the left on desktop, title block starting around 22vh): the `<h2>` "Our awards" in display size, white; an intro paragraph (max-width 39rem): "Every award we receive is a source of pride. Each one is also proof of our choice never to settle for the easy option."; and an "Our profile" pill button (dark variant) 4.4rem below the intro.
- Right column (desktop only, about 27rem wide, positioned between 52vh and 15vh from the bottom, 10rem from the right): two big number blocks — **35** and **19** — each number at display size with the award-body name under it in micro-labels, and a short explainer paragraph under the pair: "These awards honour the world's best web agencies, celebrating the most advanced, creative and innovative sites and digital experiences." The numbers count up when the chapter enters (see §8A; if you cannot verify a count-up, a split-line rise is acceptable and the count-up is marked not recorded).
- On mobile the numbers move below the intro in a two-column row.

Below the awards hero, two award lists on the ink background, each list max-width 93rem on desktop (66.4rem in the tablet band), headed by a header row: "( 35 )" plus the fictional body name **"Meridian Awards"** for the first list, "( 19 )" plus **"Frame Awards"** for the second, in micro-labels with a hairline under the header. Each list contains that many rows (35 and 19 rows respectively — generate them from a data array; do not hand-write 54 rows of HTML). Each row:

- Flex row, padding 1.7rem 1rem (1.4rem vertical in the tablet band), hairline at the bottom, overflow hidden, position relative.
- Left cell: award category in micro-labels (cycle through "Site of the Month", "Site of the Day", "Developer Award", "Mobile Excellence").
- Middle cell: fictional project name (invent plausible project titles, e.g. "Tavro V4", "When We Were Kids", "Zorba Collective", "Lookbook Spring 13", "Giant Steps Media", "Sandland", "66° North", "Be the Buzz", "Wedding Goggles", "Concrete Works" — all invented, none copied).
- Right cell: a small diagonal-arrow icon.
- Hover (fine pointers): a white fill rises from the bottom of the row over 300ms (translateY(100%) → 0, measured easing in §8A) and all text/arrow invert to ink; on leave the fill exits downward. Text colour transitions over 500ms.

The lists are long; that length is the point — it demonstrates the trophy count. Do not paginate, truncate or add "show more".

## §7 Expertises — five stacked colour panels

The expertises chapter repeats the stacking device at larger scale: five panels, each with a sticky full-height inner frame (100vh desktop; on mobile the frames are 100vh for the first, then 50vh steps with −50vh pull-ups), z-index rising 10 → 50, each panel a flat accent-tinted background cycling terra, green, pink, blue, terra (use the palette accents at full strength with white or ink text chosen per panel for contrast, or the accent as a large colour field behind beige content — keep text contrast at WCAG AA). A left rail on desktop lists the five expertise titles as a sticky mini-nav with index numbers; the active title is emphasised as its panel arrives.

Each panel's inner layout (desktop: padding 15vh top, 16rem sides, gap 13rem between text and image; mobile: column-reverse, image first, padding 1rem):

- Index micro-label ("01"–"05").
- `<h3>` title at 5.4rem grotesque 500.
- A bullet list of 6–7 capabilities in body size with styled "/" markers (the measured list style uses a slash glyph before each item, serif uppercase micro-labels in the compact variant).
- A "See the expertise" pill button.
- An image placeholder (roughly square-to-4:3) in a clipped frame with inner parallax.

The five fictional expertises and their bullets:

1. **Strategy & Consulting** — Audit & benchmark / Positioning / Brand image / Digital strategy / Editorial strategy / Ongoing support.
2. **Branding & Visual Identity** — Visual identity / Logo / Brand guidelines / Graphic design / Mockups & prototypes / UI & UX design.
3. **E-commerce Sites** — User journeys / Information architecture / Art direction / Bespoke shop platform / Headless build / Bespoke landing pages / Bespoke front-end.
4. **Showcase Sites** — Front-end / Back-end (CMS) / CSS animation / Interactions / Digital experience / WebGL (3D).
5. **Digital Experiences** — Landing pages / Competition games / Gaming / Storyboarding / Art direction / UX/UI / WebGL & 3D development.

Section header above the stack: `<h2>` "Expertises" in display size on beige, with the mini-nav list (01 Strategy & Consulting … 05 Digital Experiences) beside it.

## §8 Agency chapter

Back on beige (padding 16rem top, 3rem sides, 18rem bottom on desktop; 6rem/2rem/2rem on mobile):

- Header row: `<h2>` "Agency" in display size (offset 5rem from the left on desktop, title column 50% wide), beside it an intro block: a small title "Web agency" (max-width 15rem, split-line reveal) and a paragraph (max-width 42rem): "We like being close to our clients; we cherish the encounters that help us grow and the challenges that make us think." plus an "Our agency" pill button 4rem below.
- A date lockup "2008 / 2026" in large grotesque (founding year to current year) as a graphic element.
- **Values list**: four statements, each a bold lead sentence followed by a supporting sentence, separated by hairlines, lead at card-title size:
  1. "We like keeping things simple." — "In an age of excessive protocol, we champion normality and a certain lightness. No grand speeches. No speeches at all."
  2. "Follow common sense." — "Master cutting-edge techniques so anything can be imagined, but use only the ones the project justifies — no show of force."
  3. "The client is not king." — "And neither are we. Here, good decisions have only one ruler: your user."
  4. "We dare you to challenge us." — followed directly by a "Contact us" pill button.
- **Photo gallery**: asymmetric two-column arrangement, columns aligned to the bottom, .7rem gap. Left column 49.5% wide, aspect 690/600, one large studio-photo placeholder. Right column aspect 360/600 containing two stacked placeholders (each 360/214) with .7rem gap, pushed to the bottom. On mobile the gallery stacks: large image full width, then the two small images in a row or column. All gallery images parallax slightly inside their clipped frames.

## §9 Footer

The footer is a tall ink block (85vh on desktop) with 3rem side padding (1rem on mobile), structured as:

1. A contact grid (two columns on desktop) with hairline separators between columns (vertical hairlines drawn with pseudo-elements) and a full-width hairline under the grid: address column ("Tavro / 00 Example Quay / 00000 Example City / Example Country"), emails column (`hello@tavro.example`, `jobs@tavro.example`), phone column (`+00 0 00 00 00 00`, listed twice as in the measured layout — once as a call link, once as plain text), socials column (four text links). Padding 6rem top / 3rem bottom on desktop. Hover colour terra for phone and socials.
2. A legal row: "Legal notice" left, "© 2026 Tavro" right, micro-labels.
3. The giant five letterforms in white across the bottom of the footer, full width minus padding, gap 1.4rem, partially cropped by the footer's bottom edge if needed to hit the 85vh height — the wordmark-as-architecture closing gesture. Letters reveal with a staggered rise when the footer enters.

## §8A Motion Table

Evidence order: CDP capture first, then measured CSS transitions, then JavaScript animation literals, then live observation. Anything not covered by those sources is marked **not recorded** — do not invent precise values for it in code comments. Easing families that recur throughout the measured CSS: `cubic-bezier(.165,.84,.44,1)` (the house ease-out), `cubic-bezier(.455,.03,.515,.955)` (house ease-in-out), `cubic-bezier(.65,0,.35,1)` (strong ease-in-out), `cubic-bezier(.76,0,.24,1)` (mask wipe), `cubic-bezier(.77,0,.175,1)` (button fill exit). JavaScript-driven animation uses a GSAP-style vocabulary — durations clustered at 300/400/500/700/800/1000/1200ms, easings `power1.inOut`, `power3.out`, `power3.inOut`, `power4.out`, `power2.inOut`, with staggers on split text and lists — plus a Lenis-style smooth-scroll layer. Reproduce that vocabulary; a small hand-rolled tween helper with equivalent easing curves is acceptable if you do not bundle a library.

| # | Trigger | Element | Effect | Duration / easing (measured) | Source |
|---|---|---|---|---|---|
| 1 | Page load | Loader panel | Fades out, pointer-events off | not recorded | CSS state only |
| 2 | After loader | Hero letterforms (5 SVG letters) | Staggered rise/tilt-in from clipped baseline, perspective context | not recorded (JS stagger family 700–1200ms, power3/power4.out) | JS literals |
| 3 | Page load | Header wordmark + burger | Fade/slide in, burger un-clips | not recorded | CSS state only |
| 4 | Scroll | Whole page | Smooth-scroll inertia (Lenis-style) | not recorded | JS literals |
| 5 | Scroll | Featured panels 1–3 | Sticky stack: next panel covers previous (200vh track, −100vh pull-up) | scroll-linked, no fixed duration | CSS layout |
| 6 | Scroll | Expertise panels 1–5 | Sticky stack, same device (mobile 50vh steps) | scroll-linked | CSS layout |
| 7 | Scroll into view | Section titles, project titles, agency intro | Split-line rise from overflow-hidden line masks, staggered | JS family 800–1200ms, power3.out; exact per-title value not recorded | JS literals |
| 8 | Scroll into view | Body paragraphs, bullets | Fade + small rise, staggered | JS family 400–800ms; exact value not recorded | JS literals |
| 9 | Scroll | Images inside clipped frames | Inner parallax (image taller than frame, translates against scroll) | scroll-linked; amplitude not recorded | CSS/JS structure |
| 10 | Hover | Pill button fill | scaleY 0→1 from bottom | 500ms `cubic-bezier(.165,.84,.44,1)` | CSS |
| 11 | Hover leave | Pill button fill | scaleY 1→0, origin flips | 500ms `cubic-bezier(.77,0,.175,1)` | CSS |
| 12 | Hover | Pill button label/arrow/disc | Colour inversion | 400ms `cubic-bezier(.165,.84,.44,1)` (disc background 300ms) | CSS |
| 13 | Hover | Hero-menu dot | Dot scales .2→1 to full disc | 500ms `cubic-bezier(.165,.84,.44,1)` | CSS |
| 14 | Hover | Hero-menu ink disc | scale 0→1 behind dot | 500ms `cubic-bezier(.165,.84,.44,1)`, 200ms delay | CSS |
| 15 | Hover | Hero-menu arrow | Slides in from (−1rem, 1rem) + fades in | transform 500ms / opacity 300ms, 100ms delay, house ease-out | CSS |
| 16 | Hover leave | Hero-menu arrow | Fades out 200ms; transform resets after 300ms delay at 0ms duration | as stated | CSS |
| 17 | Hover | Project tile veil | 40% black veil fades in; title rises from line mask | veil 300ms `cubic-bezier(.455,.03,.515,.955)`; title rise not recorded | CSS + JS |
| 18 | Hover | Award row fill | White fill translateY(100%)→0, text inverts | 300ms `cubic-bezier(.455,.03,.515,.955)`; text colour 500ms house ease-out | CSS |
| 19 | Hover | Skills-list label, contact phone/socials | Colour → terra | 500ms `cubic-bezier(.165,.84,.44,1)` | CSS |
| 20 | Click | Menu burger discs | Disc-wrap gap .4rem→0 | 100ms `cubic-bezier(.165,.84,.44,1)` | CSS |
| 21 | Click | Menu burger background | Switches to ink after delay | 0ms duration, 400ms delay | CSS |
| 22 | Click | Menu overlay | Panel reveal + nav items split-line rise, staggered | not recorded (JS family 700–1200ms) | JS literals |
| 23 | Scroll into view | Awards numbers 35 / 19 | Count-up or rise | not recorded | — |
| 24 | Scroll into view | Footer letterforms | Staggered rise | not recorded (JS stagger family) | JS literals |
| 25 | Hover | Generic links / arrows | Colour/fill transitions | 300–500ms house easings | CSS |
| 26 | Scroll | Hero letterforms on exit | Parallax/scale as first panel covers hero | not recorded | — |
| 27 | — | Mask-wipe reveals (burger content mask) | Mask position/size shift | 600ms `cubic-bezier(.76,0,.24,1)` | CDP + CSS |
| 28 | Image load | Lazy images and their placeholders | Opacity fade-in on load | 300ms `cubic-bezier(.455,.03,.515,.955)` | CDP (22 events) |
| 29 | Hover | Links (general) | Colour transition | 400ms `cubic-bezier(.165,.84,.44,1)` | CDP (9 events) |

CDP capture note: A desktop CDP capture (1440×900) recorded 53 started animation events (10 further events were cancellations), all genuine page transitions and no consent interaction: 22 lazy-image/placeholder opacity fades at 300ms `cubic-bezier(.455,.03,.515,.955)`, 9 link colour transitions at 400ms `cubic-bezier(.165,.84,.44,1)`, hero-menu hover transforms at 500ms (four with a 100ms delay) with matching 300ms/100ms-delay opacity, the arrow exit pair (0ms transform after 300ms delay, 200ms opacity), two 600ms mask-position transitions at `cubic-bezier(.76,0,.24,1)`, and one 1000ms transform at the house ease-out. The mobile CDP pass did not complete (the capture timed out on this very tall page — desktop page height measured 25,053px — after the desktop pass had finished), so mobile-specific motion values are not recorded and the responsive section is built from the measured CSS breakpoints instead. GSAP-style scroll reveals do not surface as CDP animation events, which is why split-line and parallax rows above cite the JavaScript literals rather than CDP.

## Responsive

- **≥1080px (desktop)**: hero letterforms 46vw, hero menu row visible, featured panels and project grid in the right-hand 66.6vw column, expertise panels full-height with 16rem side padding and left mini-nav rail, awards numbers in the right column, agency gallery two-column bottom-aligned, footer 85vh with two-column contact grid. Root font .69444vw (landscape).
- **769–1079px (tablet)**: hero letterforms `calc(100% - 6.4rem)`, hero menu hidden, featured/grid full width, award list max-width 66.4rem, expertise inner padding `0 3.2rem 0 12.8rem` with 50vh sticky frames, agency padding reduced. Root font 1.30208vw in portrait.
- **≤768px (mobile)**: hero is a 50vh-minimum block, letterforms `calc(100% - 4rem)` with .6rem gaps, intro below with large vertical padding; featured panels full-width sticky stack; project tiles stack full-width with 1rem margins and always-visible titles; awards hero stacks (title, intro, button, then numbers in two columns), award rows compress (category and name may stack, arrow stays right); expertise panels column-reverse (image above text) with 50vh stacking steps; agency gallery stacks; footer contact grid becomes one column (address, socials, emails, phone in that visual order) and the giant letterforms remain full width. Root font 2.66667vw in portrait so rem sizes hold their proportions.
- **Short landscape (`max-height: 799px`, ≥1080px wide)**: compress hero vertical padding and awards-hero offsets so nothing is clipped.
- Hover-only effects (tile veil, row fill, dot expansion) are disabled on touch; every hover-revealed label must have a visible equivalent on touch.

## What does not exist

- No cookie/consent banner, privacy pop-up, newsletter capture, chat widget or promotional modal.
- No search box, language switcher, theme toggle or account/login UI.
- No pricing table, testimonial carousel, client-logo marquee, blog/news section or team-member grid on the homepage.
- No breadcrumbs, pagination, filters or sort controls on the project grid or award lists.
- No drop shadows, gradients (except the project-tile hover veil and placeholder media), rounded image corners or outlined cards.
- No autoplay sound, no video controls, no visible scrollbar styling requirement (the native scrollbar may remain; the design does not depend on hiding it).
- No footer sitemap columns beyond the contact grid, legal row and giant wordmark.

## Build

Build as a single HTML file with embedded CSS and JavaScript (or a small static project with one page component if your stack requires it — the deliverable behaviour is what matters). Implementation notes:

1. Define the palette as CSS custom properties exactly as in §1 and the fluid root font-size rules with their orientation/breakpoint variants before anything else; every component size follows from rem.
2. Draw the five letterforms as inline SVG paths (bold grotesque capitals T, A, V, R, O), each in its own `<svg>` inside a flex row so letters can be staggered. Reuse the same letter components at header size, hero size, menu size, loader size and footer size via width scaling; fill via `currentColor`.
3. Stacking panels: each panel wrapper sets the scroll track height (200vh / 100vh as specified) and a negative top margin on all but the first; the inner frame is `position: sticky; top: 0; height: 100vh` (100svh where supported) with rising z-index. Verify the cover effect in both scroll directions.
4. Split-line reveals: wrap each title line in an overflow-hidden mask span and translate the inner span from 110% to 0 with stagger when it enters the viewport (IntersectionObserver or scroll-linked progress). Keep the text selectable and screen-reader clean (aria-label on the heading, aria-hidden on the duplicated visual spans if you split per word).
5. Smooth scrolling: a Lenis-style lerp on wheel input, disabled for touch, keyboard and reduced-motion. Anchor jumps from the menu must land correctly with the sticky stacks.
6. Award rows and grid tiles are generated from data arrays in JS (or a templating loop at build time) — 35 + 19 award rows, 7 grid projects, 5 expertises. With JS disabled, the same content must still be present (server-render or `<noscript>` fallback list).
7. Placeholder media: gradient panels blending two palette accents with a subtle diagonal pattern and an `aria-label` naming the intended photograph; the featured panels may use an animated gradient or a muted looping `<video>` placeholder block with a poster gradient — no external media URLs.
8. Menu overlay: focus trap, Escape to close, `aria-expanded` on the burger, scroll lock while open, and the burger's disc/mask states from §2.
9. Performance: transform/opacity-only animations, `will-change` sparingly on sticky inners, lazy placeholder rendering below the fold, and no layout thrash in scroll handlers (use rAF + passive listeners).

## Verify

Check each item at 1440×900, 1024×768 and 390×844 before calling the build done:

1. Loader shows the white wordmark on ink, then fades; with JS disabled or reduced motion, no loader blocks the page.
2. Hero letterforms span ≈46vw on desktop, full width minus 4rem on mobile; hero menu row visible only ≥1080px; dot-hover sequence (dot expands, ink disc follows with delay, arrow slides in) matches §8A rows 13–16.
3. Scrolling: featured panels 1→2→3 cover each other in order (pink, terra, green), expertise panels stack 1→5, and scrolling back up uncovers them cleanly with no jumps or blank gaps.
4. Project grid: two columns desktop / one column mobile; hover veil + header + rising title on fine pointers; titles visible without hover on touch.
5. Awards: black chapter, numbers 35 and 19, lists contain exactly 35 and 19 rows, row hover fill rises in 300ms and inverts text; no truncation.
6. Buttons: pill height 6rem, disc arrow present, hover fill scales from the bottom in 500ms and exits with the flipped origin; keyboard focus visible.
7. Menu: opens to the ink overlay with giant letters, four nav rows, contact block and legal strip; Escape closes; focus trapped; burger discs collapse their gap in 100ms.
8. Palette audit: only the seven §1 hex values appear in the CSS (plus the rgba veil); no shadows; radii only pill/disc/3rem chip.
9. Type audit: display titles 9.6rem desktop / 4.8rem mobile, micro-labels serif uppercase at 1.1/1.0rem with `-.05em` tracking; root font-size scales with viewport width.
10. Footer: contact grid with hairlines, placeholder `.example` emails, legal row, giant white letterforms closing the page; no real names, addresses or links anywhere; no cookie banner.
