---
title: Kestrel & Marrow — Branding and Packaging Studio
sourceUrl: https://awp.work/
siteType: Agency & Studio
author: tole
tags: branding, packaging, portfolio, editorial grid, dark mode
---

# Kestrel & Marrow — Branding and Packaging Studio

## Role

You are a front-end developer recreating, as a single self-contained page, the homepage of a fictional independent branding and packaging design studio called Kestrel & Marrow. The page is a portfolio first and a brochure second: a short manifesto statement sits over a full-screen moving backdrop, then a long, irregular editorial grid of project covers carries almost the entire page, and a plain centred footer closes it. There is no hero headline in the marketing sense, no services list, no testimonials, no pricing, and no call-to-action button anywhere. The work itself is the argument.

Build it as one page with in-page anchors only. Navigation labels such as Studio, Work, News and Contact are present as text links, but in this recreation they point to harmless placeholder anchors on the same page; do not invent the sub-pages behind them.

## Goal

Reproduce the feeling of a confident, print-literate design studio: near-black ink on white paper, one grotesque sans used at almost every size, a single italic serif reserved for emphasis words and footer labels, square-cornered imagery, and a grid that deliberately breaks its own rhythm with wide, narrow, full-bleed and empty cells. A visitor should be able to scan roughly thirty-four projects in one continuous scroll, read a two-line caption under each, and reach a footer that is little more than three contact rows and an oversized studio name.

## Rules

- Fictional content only. Every studio name, project name, client, place and email address in this specification is invented; use them as written and do not substitute real brands.
- Use labelled placeholder boxes for all photography and video. Each placeholder states what the image would show (for example "Placeholder — landscape cover: stacked tins on a paper backdrop"). Never hot-link real imagery and never leave an empty grey rectangle without a label.
- Colour is restrained to the measured palette in §1. Do not add accent colours, gradients, shadows or rounded cards.
- Imagery is square-cornered. The only rounded shapes on the page are the small pill badges on a few covers and the circular theme toggle.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, no pop-up of any kind.
- Motion must follow the §8A Motion Table exactly. Where a duration is given in milliseconds, use that duration; where the table says "not recorded", do not invent a timed animation — either leave the change instant or use a plain state change with no specified timing.
- Respect `prefers-reduced-motion`: the looping cover frame sequences must not run for visitors who request reduced motion.
- The dark-mode toggle must actually invert the page (white ink on near-black) and the choice should feel instant apart from the measured colour fade in §8A.
- Keep the page usable with a keyboard: links and the two header buttons are real focusable elements with a visible focus outline.

# Replica Specification

## §1 Palette and type

Measured palette — four colours total, and only these four may appear as hex values anywhere in the build:

- Paper white `#fff` — the page background in light mode and the ink colour in dark mode.
- Ink near-black `#0f0e0e` — body text, captions, borders and the page background in dark mode. It is a warm near-black, never pure black for text.
- Placeholder grey `#a1a1aa` — used only for muted placeholder/secondary text tones; keep it rare.
- Blush paper `#e8dad3` — a pale warm tint reserved for the page-transition wash when navigating toward the studio page; it is not a section background on this homepage, so at most it appears as a brief full-screen tint during a simulated page change. If you do not simulate page changes, omit it entirely.

Light mode is ink on white; dark mode is the exact swap, white on ink. There are no intermediate greys for panels, no hairline dividers between sections, and no coloured links — links inherit the ink colour and are distinguished by an underline only where specified.

Type is a two-voice system:

- Primary voice: a clean, medium-weight grotesque sans-serif with tight, even letterforms, used for the manifesto, navigation, captions and footer. A semibold cut of the same grotesque carries the manifesto statement and the oversized footer name. Think of a neutral Swiss-adjacent grotesque rather than a geometric or humanist sans; letter-spacing stays at zero except for the small badges.
- Accent voice: a semibold italic serif, used sparingly — for the emphasised phrase inside the manifesto, and for the three footer row labels (Inquiries, Contact, Social). It should feel like a bookish italic dropped into a grotesque layout, clearly contrasting in texture, never used for whole paragraphs.

Measured sizes (root-relative, from the reference stylesheet):

- Manifesto statement: about 1.444rem on small screens, stepping to 1.788rem, then 2.444rem on wide screens. Semibold, line-height tight (roughly 1.15–1.25), left-aligned, occupying most of the width but never centred.
- Navigation and header labels: around 1rem, uppercase in the header menu.
- Project captions: fluid, roughly clamp(13.31px, 1.134375vw, 17.71px), medium weight, line-height 1.2. The project title line is uppercase; the descriptor line under it is sentence case.
- Badges on covers: tiny, about 0.66rem rising to 0.73rem on larger screens, letter-spacing about 0.02em, line-height 1.
- Footer rows: large — about 1.6rem (text-2xl scale) on mobile and about 1.788rem (text-3xl scale) on desktop.
- Footer studio name: viewport-scaled, roughly calc(11.76471vw − 0.17647rem), one line, never wrapping, semibold. It should nearly touch both edges of the screen.
- Copyright line under it: about 1rem, in the italic serif.

Layout rhythm: page side padding is 0.75rem on mobile and 1.4rem from the desktop breakpoint up. The project grid area uses padding of 1.75rem top / 0.75rem sides on mobile and 0.25rem top / 1.4rem sides and bottom on desktop. Vertical gaps between grid rows are generous: about 4rem on mobile and 10rem on desktop. Breakpoints that matter are 768px and especially 1024px, where the header menu, grid columns and paddings all switch; very wide screens (1700px and up) only relax spacing further.

## Opening cover and manifesto intro

The page opens under a plain full-screen cover in the background colour. Once the page is ready the cover fades away (see §8A) to reveal the intro.

The intro is a full-viewport opening statement. Behind the text sits a fixed, full-bleed moving backdrop — a muted, looping, autoplaying video placeholder that covers the whole viewport (slightly taller than the viewport, about 110vh, so it can drift without exposing an edge). In this recreation, use a labelled placeholder panel reading "Placeholder — looping studio film: hands packing printed boxes, paper and tape, soft daylight", filling the viewport behind the manifesto. The backdrop stays fixed while the manifesto block sticks to the top of the viewport as the visitor begins to scroll, so the statement lingers and the project grid slides up over it.

The manifesto itself is one paragraph, semibold grotesque, left-aligned, with generous top padding (0.5rem sides 0.75rem on mobile; 1.2rem / 1.4rem on desktop):

"Kestrel & Marrow *— made slowly, on purpose —* is an independent brand and packaging studio working across identity, packaging, art direction and storytelling. We pair instinct with critical thinking, and make work that nudges culture rather than decorating it. Every project starts with a story worth telling and ends with objects people keep. Our small multidisciplinary team backs individuality, people and spirit — the things that move Kestrel & Marrow forward."

The emphasised phrase between the dashes is set in the italic serif, same size, not coloured. Immediately after the paragraph, on the same baseline flow, sit three inline text links — Studio, Work, Contact — each underlined with a 1px rule sitting just under the text. They read as part of the sentence block, not as buttons. On mobile the paragraph and links stack as block lines; on desktop they flow inline.

There is no logo in the intro, no scroll indicator, no arrow, and no headline above the paragraph. The statement is the hero.

## Header and menu

A header bar overlays the top of the page once the intro is passed. It is uppercase grotesque text on the page background colour, with no border and no shadow. Its inner row is a simple flex line with the same side padding as the page (0.75rem mobile, 1.4rem desktop) and about 0.5rem–1.2rem of vertical padding.

On desktop the menu is always visible as two groups on one line: on the left, Studio / Work / News; pushed to the right, Contact / IG / FR. Items are separated by about 1rem of horizontal space. Hovering a menu link draws a 1px underline in the current ink colour; there is no colour change, background pill or movement.

On mobile the menu becomes a full-width panel that drops from the top: absolutely positioned, background in the page colour, padded 0.5rem / 0.75rem with 1.25rem at the bottom, initially translated up out of view and transparent. A plus-sign toggle button (two thin bars forming a +) at the top right opens and closes it with the measured slide in §8A. The links stack vertically in the open panel.

At the right end of the header sits the theme toggle: a plain filled circle, about 1.5rem across on mobile and about 1rem on desktop, in the current ink colour, with no label, ring or icon inside it. Clicking it swaps the whole page between light and dark. It is a real button with an accessible name such as "Toggle dark mode" even though no text is visible.

The header hides while the intro is active and reveals as the visitor scrolls into the grid; the reveal/hide slide timings are in §8A. Do not add a sticky shadow or a background blur — the header background is flat page colour (transparent over the intro on desktop).

## Project grid

The body of the page is one long project grid on the page background, inside the content padding described in §1. The grid is a wrapping flex row, items spread with space-between, so the irregular column widths create the editorial rhythm rather than a uniform card layout.

Column widths on desktop: a narrow column is about 28.57% of the row, a wide column about 64.29%, and a full column is 100%. A typical row pairs one wide with one narrow (leaving a deliberate gutter of white space between them), or three narrow columns, or a single full-width cover. Five cells in the sequence are empty spacers — blank white space with the same row height rhythm, visible only on desktop — which push later projects into unexpected positions. On mobile every column becomes full width and the spacers disappear, so the grid reads as a single stacked column of covers.

There are thirty-four captioned projects. Four of them are preview entries: they show a cover and caption but are not links (default cursor), and three of those carry a small pill badge in the top-right corner of the cover reading "SNEAK PEEK"; a fourth badge reads "COMING 2027". Badges sit 0.75rem from the top and right edges, have pill rounding (about 0.35em, rising to 0.5em), tiny uppercase-feeling text, and a frosted background: the page colour at about 40% opacity with a backdrop blur of 5px and saturation boost, so the cover shows through softly. Badges never intercept clicks.

Each project cell contains:

1. A cover area, square-cornered, either landscape or portrait. Most covers are landscape; roughly a quarter are portrait. The cover is a labelled placeholder box describing the fictional artwork, for example "Placeholder — portrait cover: amber bottle label against cream paper".
2. On nine of the covers, instead of a single still, a frame sequence: three, four or five still frames stacked in the same box, cross-cutting in a hard-stepped loop (see §8A). Label these placeholders as a sequence, for example "Placeholder — 4-frame sequence: carton front, carton side, foil detail, carton in hand". The sequence only starts once every frame has loaded, and it must not run under reduced-motion.
3. A caption under the cover, starting about 1em below it, left-aligned: first line the project name in uppercase, second line a short sentence-case descriptor. No year, no category tag, no client logo, no "view case" link.
4. On hover (desktop), a 1px border in the ink colour appears around the cover image only — not the caption, not the whole cell. The caption text does not change colour or move. There is no image zoom, no overlay, no title reveal.

The thirty-four fictional projects, in order, with the rhythm of wide (W), narrow (N), full (F), preview (P) and spacer (S) cells. Keep this order and rhythm; it is the layout:

1. (W, P, badge "COMING 2027") Harborline Defence — Identity for a women-led law practice
2. (N) Petal & Post — Compostable period care, launch packaging
3. (F) Forme Movement Club — Fitness, movement and reformer studio
4. (N) June Okafor — Album artwork for a soul record
5. (W) Caffè Lumen — Summer campaign for a corner café
6. (W) Caffè Lumen — Two bottled aperitifs, label system
7. (N) Tomas Rhee — One-man comedy show poster series
8. (N, P, badge "SNEAK PEEK") Courtshare — Pickup sports app, brand and icon set
9. (N) Studio Broadcast — Identity for a content department
10. (N) Studio Broadcast — Launch campaign for the same department
11. (W) Elsewhere Candle Co. — Hand-poured scented candles
12. (N) Noodle Dept. — Launch campaign, anyone anywhere anyhow
13. (N) Noodle Dept. — Take-out only, always rolling
14. (S) empty spacer
15. (N, P, badge "SNEAK PEEK") Sculptform — Body-shaping studio identity
16. (W) Blossom Table — Neo-Japanese tasting menu and signage
17. (N) Sit Journal — Editorial on sustainable fashion and furniture
18. (N, P, badge "SNEAK PEEK") Carla Rooftop — French-Vietnamese terrace restaurant
19. (W) Daphne Buvette — Neighbourhood wine bar identity
20. (N) Good Goldie — Hand-painted nail studio
21. (N) Southbank Dental — The neighbourhood dental clinic
22. (W) Hotel Cumulus — Apart-hotel for young city dwellers
23. (N) Le Poulet Frit — Fried chicken chain rebrand
24. (N) Chom Chom — Vietnamese canteen identity
25. (W) Tiramisù Social — Italo-Japanese kitchen
26. (N) Stellina Pasta — Fresh pasta and wine bar
27. (N) Ayla Table — Mediterranean conviviality, menu system
28. (S) empty spacer
29. (W) Attorie Pocket Squares — Handcrafted silk pocket squares
30. (N) Wild Grace Skin — Skincare inspired by Ayurveda
31. (N) Taza Flores — Wine and tapas bar
32. (W) Maison Dentaire Nº 12 — Intergenerational aesthetic dentistry
33. (N) Parva Soapworks — Locally crafted soap bars
34. (N) Ramacieri Counter — Counter-space objects, wabi-sabi accents
35. (W) Field & Orchard — Family farm and local cuisine
36. (F) Logo Archive — Twelve years of marks, by the studio

That list is thirty-four captioned projects plus two named spacer positions in the flow; add three further empty spacer cells at desktop widths between rows so the total spacer count is five, placed so no two spacers share a row. Preview entries (1, 8, 15, 18) are not links; all other covers and captions link to a placeholder anchor. Exactly four badges appear: "COMING 2027" on project 1 and "SNEAK PEEK" on projects 8, 15 and 18.

Cover placeholder labels should vary — packaging flat-lays, signage, menus, posters, bottles, interiors — and match each project's descriptor. Keep labels inside the placeholder box in small muted text, centred, so the grid still reads as imagery at a glance.

## Floating studio mark

Fixed to the bottom centre of the viewport is a small studio wordmark — the letters "K&M" drawn as a bold custom-looking logotype (in this recreation, set it in the semibold grotesque, tight tracking, as plain text). On mobile it is about 128px wide, on desktop about 158px, centred with auto margins, sitting above the page content. It uses mix-blend-mode: difference with white fill, so it inverts automatically against whatever scrolls beneath it — over white it reads near-black, over imagery it flips. It fades out when it would collide with the footer area and fades back in above it (timing in §8A), and hovering it restores full opacity. It is not a link and has no background plate. Bottom offset is about 0.75rem plus a small proportional margin on mobile and 1.4rem on desktop.

## Footer

The footer is centred, plain, on the page background, with base padding 0.75rem (1.4rem desktop) and no top border. It contains three stacked rows, each row pairing an italic-serif label with uppercase grotesque values:

- Inquiries — hello@kestrelmarrow.example
- Contact — studio@kestrelmarrow.example
- Social — Behance / Instagram / LinkedIn (text links to placeholder anchors, separated by spaces, not icons)

On mobile each row stacks: label on one line, value beneath, with about 2rem of space above each row. On desktop each row becomes a single centred line — label, then values offset by about 1rem — at the larger footer size, rows nearly touching (about 0.75rem above each). Hovering a footer link underlines it with a 1px rule; nothing else changes.

Below the rows, with generous space above (about 2rem mobile, 3rem desktop) and below (about 4.5rem mobile, 5rem desktop), sits the oversized studio name "KESTREL & MARROW" in semibold grotesque at the viewport-scaled size from §1, one line, centred, nearly edge to edge. Directly under it, small and centred, the copyright line in italic serif: "© Copyright 2026". Nothing follows it — no legal links, no address block, no back-to-top button.

## §8A Motion Table

Motion is quiet and mostly opacity. There is no parallax library feel, no scroll-jacking, no element that flies in from off-screen except the mobile menu and header. Reconciled timings below: rendered observation first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page ready | Full-screen cover | Opacity 1 → 0, revealing intro | 1400 ms | Opacity transition, default ease (rendered) |
| Page ready | Main content and footer | Opacity 0 → 1 fade-in | 500 ms | Default ease (rendered); starts after a short script delay |
| Page leaving | Main, footer, floating mark, intro | Opacity → 0 fade-out before navigation | 500 ms | Easing not recorded |
| Theme toggle click | Whole page | Text and background colours cross-fade between light and dark | 400 ms | Colour and background-colour transition together |
| Header background change | Header bar | Background-colour fade | 400 ms | Default ease (rendered for the header fade) |
| Scroll into grid | Header bar | Slides down into place (translateY to 0) | 300 ms enter / 500 ms leave | Paired with 400 ms background fade |
| Menu button (mobile) | Menu panel | Slides from translateY(-100%) to 0, opacity to 1 | 400 ms | Transform transition; closing reverses it |
| Cover frames loaded | Frame-sequence covers (3, 4 or 5 frames) | Hard cut between stacked frames, one frame visible at a time, looping forever | 3000 ms cycle for 3 frames, 4000 ms for 4, 5000 ms for 5 (1000 ms per frame) | steps(1) — no cross-fade; disabled under prefers-reduced-motion |
| Image loaded | Cover image | Opacity 0 → 1 | 300 ms | Placeholder backdrop behind it fades out over 400 ms after a 100 ms delay |
| Scroll near footer | Floating studio mark | Opacity → 0 when over the footer zone, back to 1 above it | 200 ms | Hover forces opacity 1 |
| Hover (desktop) | Project cover | 1px ink border appears around cover | not recorded | Instant state change in the reference; do not add a timed fade |
| Hover | Menu and footer links | 1px underline appears | not recorded | Instant; no colour change |
| Hover image popup (where present) | Small floating preview | Opacity fade in / out | 100 ms | Only if you implement the popup; it is optional and absent on touch |
| Tab/section switch (not on this homepage) | Section panel | Opacity fade | 600 ms | Recorded in stylesheet but not part of this page; do not add tabs |
| Generic utility transitions | Buttons and interactive elements | Colour, background, border, opacity, shadow, transform | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) — the only eased curve measured |
| Intro backdrop | Fixed video placeholder | Looping muted playback; manifesto sticks while grid scrolls over | not recorded | No timed entrance for the manifesto text itself |
| Scroll | Page | Smooth-scroll behaviour with inertia | not recorded | Native-feeling; do not add scroll-jacking or pinned scenes |

Exclusions: loading spinners, progress bars, lazy-load placeholder backdrops and any consent-related artefacts are not part of the design and must not be recreated; the opening cover is a plain background-colour veil, not a spinner or progress indicator. Zero-duration no-op transitions are ignored. The frame sequences are the only infinite animations on the page, and they were observed running in both desktop and mobile viewports, as were the cover fade, content fade, image fades, header fade and floating-mark fade above.

## Responsive

- Below 1024px: single-column project grid (every cover full width, spacers removed), mobile menu panel with plus toggle, manifesto at 1.444rem stepping to 1.788rem at 768px, page padding 0.75rem, row gaps about 4rem, footer rows stacked, floating mark 128px. The intro backdrop placeholder still fills the viewport; on the smallest screens the reference hides the moving backdrop layer in some states, so a flat background-colour intro with the manifesto is acceptable there.
- 1024px and up: header menu inline (left group and right group), grid columns at 28.57% / 64.29% / 100% with space-between, spacers visible, page padding 1.4rem, row gaps about 10rem, footer rows on single centred lines, floating mark 158px, manifesto up to 2.444rem on wide screens.
- 1700px and up: same layout with relaxed spacing; caption size caps at its clamp maximum and the footer name keeps scaling with viewport width.
- Honest limits: exact behaviour between 360px and 767px, and the precise scroll positions where the header and floating mark change state, were not fully verified; implement them sensibly (header appears once the intro is mostly scrolled past; floating mark hides when the footer enters the viewport) rather than inventing pixel thresholds. Portrait covers keep their portrait ratio at every width; do not crop them to landscape on mobile.

## What does not exist

- No hero headline, sub-headline, or call-to-action button.
- No services, process, team, testimonial, client-logo or awards sections.
- No search, filter, category tabs or sorting on the project grid.
- No project years, tags, or "view case study" links in captions.
- No newsletter signup, contact form, map, or address block.
- No social-media icons — footer social links are plain text.
- No cookie banner, consent dialog, modal, toast or chat widget.
- No drop shadows, gradients, rounded cards, or coloured accents.
- No back-to-top button and no scroll-progress indicator.
- No sub-pages: Studio, Work, News and Contact are labels only in this recreation.

## Build

Build a single page with semantic landmarks: a header, a main containing the intro and project grid, and a footer. Structure:

1. Cover overlay div, removed or made inert after its fade.
2. Intro section: fixed backdrop placeholder, sticky manifesto block with inline links.
3. Header: menu groups, theme toggle button (filled circle), mobile menu toggle (plus sign) shown only below 1024px.
4. Main grid: thirty-four project cells in the order and rhythm specified, five desktop-only spacer cells, four badges, nine frame-sequence covers (mix of 3, 4 and 5 frames; distribute them across wide and narrow cells, landscape and portrait).
5. Floating studio mark, fixed bottom centre, difference blend.
6. Footer: three label/value rows, oversized name, copyright line.

Implement dark mode by swapping two CSS variables (ink and paper) on the root element; every colour on the page must derive from those variables plus the two rare measured tints. Frame sequences: stack frames absolutely, animate opacity with steps(1) keyframes matched to frame count (visible for the first 1/n of the cycle, hidden after), negative delays per frame so the loop is already mid-cycle on load, 1000 ms per frame. Lazy-load behaviour: covers fade in over 300 ms when they enter; before that show the labelled placeholder. Keep all placeholder labels in the DOM as text so the page is meaningful with images absent.

All links point to in-page placeholder anchors (for example "#studio", "#work") or to the .example email addresses via mailto. No external requests of any kind: no webfonts, no CDN scripts, no analytics. Use system font stacks that approximate the described grotesque and italic serif character.

## Verify

- Palette audit: the only hex values in the finished build are the four measured colours from §1, and the blush tint appears at most as a page-transition wash.
- Count check: thirty-four captioned projects, four preview entries without links, exactly four badges with the specified wording, five desktop spacers, nine frame-sequence covers.
- Grid rhythm: at desktop width, wide cells measure about 64.29%, narrow about 28.57%, full 100%, with visible white gutters and empty spacer cells; at mobile width everything stacks full-width with no spacers.
- Dark mode: toggling the circle inverts ink and paper everywhere including badges, borders and the floating mark, with the 400 ms colour fade and no leftover light panels.
- Motion check: cover fade 1400 ms, content fade 500 ms, menu slide 400 ms, header slide 300/500 ms, frame sequences hard-cutting at 1000 ms per frame and stopping under reduced-motion, floating mark fading over 200 ms near the footer. No other timed animations exist.
- Hover check: cover border appears on hover with no zoom or overlay; link underlines appear with no colour change.
- Footer check: three rows with italic-serif labels, oversized one-line studio name nearly touching both edges, small italic copyright beneath, nothing after it.
- Absence check: no cookie banner, no modal, no form, no icons, no shadows, no rounded cards, no external requests, and no real brand names anywhere.
