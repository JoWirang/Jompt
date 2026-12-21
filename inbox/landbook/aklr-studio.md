---
title: Pell Orris Studio
sourceUrl: https://www.aklr.xyz
siteType: Agency & Studio
author: agot
tags: portfolio, creative direction, brand identity, minimal grid, filter pills
---
# Pell Orris Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
small creative studio's project gallery homepage as a single self-contained
page. You work from measured values only: every duration, easing, colour,
and spacing figure in this specification was captured from the rendered
page or measured in its shipped styles and scripts, and each motion row in
section 8A is labelled with its source. Where a value was not recorded,
the specification says so plainly instead of guessing.

## Goal

Build the homepage of Pell Orris Studio, a two-person creative direction
and design partnership. The page is almost entirely one thing: a filterable
grid of twelve project covers on a plain white ground, with a tiny fixed
navigation in the two top corners, a centred row of small grey filter
pills, and a dense uppercase footer. There is no hero headline, no
marketing copy block, and no call-to-action band; the work itself is the
entire first impression. The visible heading is screen-reader only, so a
sighted visitor meets the filter row and the first covers immediately.

Capture outcome, stated explicitly: rendered-motion capture succeeded on
the second attempt (the first attempt failed with an empty network
response) and recorded 10 animation events — nine image opacity
transitions and one whole-page fade. Those rendered values agree with the
measured style and script values, so the motion table below is built from
rendered evidence first, then measured styles, then script literals.

## Rules

- Fictionalise everything: the studio name, the two partners, every
  client, project title, address, and contact detail in this
  specification is invented. Do not use any real studio, client, or
  person name anywhere in the build.
- Media is placeholder only: each project cover is a labelled placeholder
  box carrying the fictional project name and its aspect ratio. No real
  photography, no portraits, no external image URLs.
- Keep the page quiet: white ground, near-black text, two greys, and
  nothing else in the chrome. Colour enters only inside the placeholder
  covers, which may use muted invented tones.
- Do not add sections that do not exist: no hero, no services list, no
  testimonials, no newsletter form, no cookie banner, no modal.
- Every interactive element must work: filter pills actually filter the
  grid, the overflow pill expands the filter list, tag pills on cards act
  as filters too, and navigation links are real anchors.
- Respect reduced-motion preferences as described in section 8A, even
  though the reference page ships no reduced-motion rules of its own.

## Replica Specification

### §1 Palette and type

Palette, measured from the shipped design tokens:

- Ink black `#101010` — all body text, navigation, headings, footer.
- Paper white `#ffffff` — page ground and footer ground.
- Grey one `#e2e2e2` — resting background of every pill button.
- Grey two `#bbbbbb` — hover background of pills and the selected or
  disabled pill background.
- Pale blue `#93dae6` and cocoa brown `#734233` — accent tokens defined
  in the system but not used by the homepage chrome; reserve them for
  placeholder cover art only.
- Selection lime `#d5f266` — the text-selection background colour, the
  single loud note on the page. Selecting any text paints it lime.
- Pure black `#000000` appears only inside the dashed underline gradient
  described in section 8A.

Type system, three faces with strict jobs:

- A bold grotesque display face (call it the display face) for the fixed
  navigation, all pill labels, the overflow pill, and the entire footer.
  Pill labels are 10px on a 12px line height with 0.5px letter spacing,
  uppercase. Navigation is 16px at desktop width and 14px below the
  768px breakpoint. Footer text is 12px, rising to 14px at desktop, with
  the legal column at 10px rising to 12px.
- A regular humanist sans (the text face) for project titles at 18px on
  a 24px line height, and for the larger pill variant at 16px rising to
  18px.
- The italic cut of the text face for the second half of a project
  title: the client name is set regular, then a comma, then the project
  subtitle in italic. This regular-then-italic pairing is the page's
  main typographic gesture, so reproduce it exactly.
- Supporting sizes in the token scale: 10px/12px, 12px/14px with 0.6px
  tracking, 16px/21px, 18px/24px. Antialiased rendering throughout.
- Free alternatives: a bold grotesque such as Archivo Bold or Inter
  Tight Bold for the display face, and a humanist sans with a true
  italic such as Source Sans or Fira Sans for the text face.

Layout skeleton: a twelve-column grid with 8px gutters and 8px side
padding is the only container. Everything — project grid and footer —
lives on it. There is no centred max-width column; the grid runs nearly
edge to edge at every viewport width.

### §2 Fixed corner navigation

The navigation is two fixed clusters pinned 8px from the top edge,
z-index 50, in the bold display face, ink black on transparent ground,
so covers scroll underneath it.

- Top left: the wordmark "PELL ORRIS" as a single link home. No logo
  mark, no symbol, just the name.
- Top right: four links in a row, each separated by 10px: Projects,
  Index, Build, Studio. Each link is prefixed by a bracketed asterisk
  glyph group rendered as three inline spans: an opening bracket, an
  asterisk, and a closing bracket, sitting 1px low, with the asterisk
  nudged 3.5px down and padded 2px on each side so it optically centres
  in the brackets.
- The current page (Projects) shows its asterisk at full opacity. The
  other three asterisks rest at opacity 0 and fade in on hover over
  150ms with the default easing `cubic-bezier(0.4, 0, 0.2, 1)`, so
  hovering a link appears to switch its marker on. The brackets never
  move or fade.
- There is no background bar, no border, and no shrink-on-scroll
  behaviour. On mobile the same two clusters remain, at 14px, and the
  four links still fit because the labels are short.

### §3 Filter pill row

Below the fixed navigation, centred, sits the filter row. It is hidden
entirely below the 768px breakpoint — mobile visitors get no filtering
at all and simply scroll the full grid. At desktop widths the row is a
flex container, centred, wrapping, with 8px gaps; the inner pill cluster
is 40 percent of the viewport width at desktop (20 percent in the small
tablet range), centred within itself. The row has 16px top padding and
40px bottom padding at desktop.

Pills, in order, with counts in parentheses padded 4px from the label:

- All (12) — resting state is the selected look: grey two background,
  muted text, default cursor, and it is disabled while no filter is
  active. Once any filter is chosen it becomes an ordinary clickable
  grey one pill that clears the selection.
- Art Direction (03), Brand Identity (06), Brand Positioning (03),
  Coming Soon (01), Creative Direction (04).
- An overflow pill labelled with three dots, same 10px uppercase
  display type, 20px tall, fully rounded, 10px side padding. Only the
  first eight tags show at desktop width (five in narrower ranges);
  pressing the overflow pill reveals the remaining tags in place. The
  full tag list beyond the visible six was not recorded, so invent
  further discipline tags in the same voice — Packaging Design, Web
  Design, Web Development, Publication Design — with plausible counts,
  and keep the visible six exactly as specified.

Pill anatomy: 20px tall, 2rem corner radius, 8px side padding, 1px top
padding to optically centre the 10px caps, grey one background, ink
text. Hover deepens the background to grey two. A selected tag pill
rests on grey two. Colour and background changes transition over 200ms;
no easing is stated in the measured rule, so the browser default easing
applies. Filtering is multi-select: choosing a tag toggles it, and the
grid shows projects carrying any selected tag. When a filter is active,
every visible card is re-laid at a uniform four-column span with a
two-to-three aspect ratio crop, replacing the varied editorial spans
described next.

### §4 Project grid

The grid section has 40px top and 40px bottom padding on the
twelve-column, 8px-gutter skeleton. Twelve projects. On mobile every
card spans all twelve columns, stacked, with 20px bottom padding. At
desktop widths cards bottom-align within their row and carry 40px
bottom padding, in this exact span rhythm across the twelve cards:
4, 3, 5, 4, 5, 3, 5, 3, 4, 5, 4, 3 columns. Rows therefore pack as
4+3+5, then 4+5+3, then 5+3+4, then 5+4+3 — a deliberate irregular
rhythm where no two rows align, which is the page's main compositional
idea. Preserve the sequence exactly.

Each card contains, top to bottom:

- A cover placeholder, full card width, height from its natural aspect
  ratio. Measured cover ratios in order: 2000 by 2800, 2000 by 2500,
  1500 by 2249, 2000 by 2500, 2000 by 2998, 2000 by 2999, 1500 by 2249,
  1440 by 1920, 2000 by 2500, 1333 by 1999, 2000 by 3000, 2000 by 2500.
  In plain terms: mostly tall portrait covers between four-to-five and
  two-to-three. Label each placeholder with the fictional client name
  and ratio, for example "Placeholder cover — Civet Soap Co, 4:5".
  Covers start at opacity 0 and fade to full opacity over 500ms with
  easing `cubic-bezier(0, 0, 0.2, 1)` when they finish loading; this
  was confirmed in rendered capture, nine events at exactly 500ms.
  The whole cover is a link to the project.
- A title block with 12px top padding and 8px bottom padding: an 18px
  heading where the client name is regular and any subtitle follows a
  comma in italic. The title is also a link.
- A tag zone exactly 96px tall, shifted 4px left so the first pill
  optically aligns with the title text, holding the project's discipline
  pills in a wrapping flex row with 8px gaps. The fixed 96px height
  reserves room for up to three pill rows so titles in a row stay
  aligned regardless of tag count.

The twelve fictional projects, with invented clients in the same
sectors as the reference — fragrance, fashion, packaging, architecture,
construction, beauty — and their tag sets:

1. Civet Soap Co — Brand Identity, Brand Positioning, Web Design,
   Creative Direction. Span 4.
2. Fieldhand — Packaging Design, Brand Identity. Span 3.
3. Civet Parfums, Winter Calendar 2025 — Packaging Design, Creative
   Direction, Web Design, Web Development. Span 5.
4. Studio Quillan — Brand Identity, Web Design, Web Development.
   Span 4. A fellow-studio client.
5. Ostler Constructions — Brand Positioning, Brand Identity, Art
   Direction, Web Design, Web Development. Span 5.
6. Mara Quinn, Studio Shoot — Art Direction. Span 3.
7. Civet Parfums, Fragrance Day Campaign 2025 — Packaging Design,
   Creative Direction. Span 5.
8. Architecture Quarterly — Publication Design. Span 3.
9. Roundabout — Brand Identity, Packaging Design. Span 4.
10. Skin Orchard — Brand Positioning, Brand Identity, Packaging
    Design, Art Direction. Span 5.
11. Civet Parfums, Winter Calendar 2024 — Packaging Design, Creative
    Direction. Span 4.
12. Civet Parfums, Brand Identity — Coming Soon. Span 3. This card's
    cover and title links are inert (pointer events disabled) because
    the project is unreleased; its single pill reads Coming Soon.

Tag pill behaviour differs by input. At desktop widths (768px and up)
the pills rest at opacity 0 and reveal when the card is hovered: each
pill fades in over 300ms with an ease-out curve, staggered by 100ms per
pill, so a four-pill card finishes revealing 600ms after hover begins.
Leaving the card fades them back out with the same timing. Below 768px
there is no hover, so the pills are simply always visible. Clicking a
tag pill toggles that tag in the filter, exactly like the filter row.
This reveal is script-driven (a motion library variant system), not a
style rule, which is why it is labelled JS in the motion table.

### §5 Footer

The footer is white, ink text, bold display face, uppercase, on the
same twelve-column grid, 8px vertical padding, 12px type rising to
14px at desktop. Three columns at desktop; stacked full-width on
mobile.

- Column one, columns 1 to 4: "Pell Orris Studio — a creative
  partnership based in Saltmarsh" with 16px space below, then an
  invented street address in two lines, for example "Ground floor, 18
  Lantern Street, Saltmarsh". Keep it clearly fictional.
- Column two, columns 5 to 8: an email link written as
  hello@pellorris.example in the middle of the contact block, then a
  second invented contact line, then two social links labelled
  Instagram and LinkedIn. No telephone number anywhere.
- Column three, columns 9 to 12, smaller type (10px, 12px at desktop)
  with 40px top padding on mobile only: a copyright line with the
  current year computed at runtime, then a short invented land and
  community acknowledgement paragraph in sentence case despite the
  uppercase surroundings being overridden for this block — write your
  own respectful two-sentence acknowledgement for the fictional place;
  do not copy any real acknowledgement text.

The footer has no logo, no newsletter field, no back-to-top control,
and no divider rule above it; the grid simply ends and the footer
begins.

### §6 Page entrance and loading behaviour

The whole main content starts at opacity 0 and fades to full opacity
over 400ms with an ease-in-out curve on first load, script-driven and
confirmed in rendered capture as a single web-animation event at
exactly 400ms ease-in-out. Navigation and footer are outside this fade
and appear immediately. Cover placeholders then fade in individually at
500ms as each loads, per section 4. There is no loader, no progress
bar, no intro sequence, and no scroll-triggered reveal: cards below the
fold are already at full opacity when scrolled to, apart from their
own image-load fade. Scrolling is native with no smoothing library;
the scrollbar itself is hidden by a global rule while scrolling still
works.

### §7 Interaction summary

- Hover a navigation link: its bracketed asterisk fades in, 150ms.
- Hover any pill: background deepens from grey one to grey two, 200ms.
- Click a filter pill: toggle that discipline; grid re-lays to uniform
  four-column, two-to-three cards; All pill becomes active and clears.
- Click the overflow pill: remaining filter tags appear in place.
- Hover a project card at desktop width: its tag pills stagger in,
  300ms each, 100ms apart.
- Click a card tag pill: same toggle as the filter row.
- Click a cover or title: navigate to that project (inert for the
  Coming Soon card).
- Select text anywhere: lime `#d5f266` selection background.

### §8A Motion Table

Source labels: CDP means confirmed in rendered-motion capture (10
events recorded on the successful second attempt); CSS means measured
in shipped style rules; JS means a literal measured in shipped scripts;
not recorded means the movement exists or is implied but no timing was
captured, so use the stated fallback and do not present it as measured.

| # | Movement | Trigger | From → To | Duration | Delay / stagger | Easing | Source |
|---|----------|---------|-----------|----------|-----------------|--------|--------|
| 1 | Whole main content fade-in | Page load | opacity 0 → 1 | 400ms | 0ms | ease-in-out | CDP + JS |
| 2 | Cover image fade-in | Image load complete | opacity 0 → 1 | 500ms | 0ms | cubic-bezier(0, 0, 0.2, 1) | CDP + CSS |
| 3 | Nav asterisk reveal | Link hover | opacity 0 → 1 | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 4 | Pill hover / selected colour change | Pill hover or toggle | background #e2e2e2 → #bbbbbb, text colour | 200ms | 0ms | not stated, browser default | CSS |
| 5 | Overflow pill colour change | Hover | background #e2e2e2 → #bbbbbb | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 6 | Card tag pills reveal | Card hover, desktop only | opacity 0 → 1 per pill | 300ms | 100ms stagger per pill | ease-out | JS |
| 7 | Card tag pills hide | Pointer leaves card | opacity 1 → 0 per pill | 300ms | 100ms stagger per pill | ease-out | JS |
| 8 | Filter re-layout of grid | Filter toggle | varied spans → uniform 4-column 2:3 cards | not recorded | not recorded | not recorded | not recorded |
| 9 | Dashed underline march | Link hover, other pages | background-position 0 → 6px, looping | 250ms per loop | 0ms | linear | CSS |
| 10 | Underline opacity | Hover state change | opacity transition on the dashed rule | 200ms | 0ms | not stated, browser default | CSS |

Notes on rows 9 and 10: a dashed-underline utility exists in the shipped
styles — a 2px tall repeating dash gradient (2px dash, 2px gap, 5px by
1px tile) under the link text, marching 6px per 250ms linear loop on
hover — but no element on the homepage uses it, so it was not observed
rendered. Include the utility for footer and in-text links if you wish,
labelled as measured-but-unused on this page. Dotted rule and dotted
box utilities (1px radial dots on a 6px by 2px tile) likewise exist in
the system unused on the homepage; they are available decoration, not
required elements.

Library identification: the reveal and page-fade behaviours come from a
React motion library with variant propagation (rest and hover states,
staggered children). A free equivalent is the Motion library for React,
or hand-rolled transitions with per-pill transition-delay for the
stagger; the measured values above are all that must match. No scroll
library, no carousel, no canvas, and no video element on the homepage,
although project media elsewhere in the system includes muted looping
video files; covers here are stills.

Reduced-motion fallback: the reference ships no reduced-motion rules.
For the rebuild, under a reduced-motion preference, remove the page
fade and cover fades (content at full opacity immediately), show card
tag pills without stagger, and stop the dashed underline march.

### Responsive

Breakpoints measured in the shipped styles: 640px and 768px, with the
768px line doing nearly all the work. Rendered mobile capture at
390 by 844 confirmed no horizontal overflow and a very tall page
(about 8670px) because the twelve portrait covers stack full-width.

- Below 768px: filter row hidden completely; cards span all twelve
  columns with 20px bottom padding; tag pills always visible; covers
  full viewport width; navigation 14px; footer columns stack with the
  legal block last and 40px top padding; main content top padding
  grows so the first cover clears the fixed navigation.
- At 768px and above: filter row appears centred at 40 percent width;
  cards take the 4-3-5 editorial rhythm with 40px bottom padding and
  bottom alignment; tag pills hide until card hover; navigation 16px;
  footer becomes three columns.
- The desktop-versus-mobile tag-pill behaviour is switched in script
  by a viewport-width check at exactly 768px, matching the style
  breakpoint, so keep the two in sync.

### What does not exist

No hero headline or intro copy. No visible page heading (screen-reader
only). No services, about, team, or client-logo sections on the
homepage. No testimonials, statistics, awards, or press mentions. No
newsletter, contact form, search, or menu overlay — the four corner
links are the whole navigation. No dark mode. No cookie banner in the
captured page. No footer sitemap beyond the three columns described.
Do not invent any of these.

### Build

Build one self-contained page with semantic landmarks: a nav element
holding the two fixed clusters, a main element with a screen-reader-only
heading, the filter row, and the project grid, then the footer. Use the
twelve-column grid with 8px gutters and 8px side padding as the single
layout primitive. Implement filtering with real state: a set of
selected tags, toggle on pill click, All clears, filtered cards switch
to uniform four-column spans with two-to-three crops, and the Coming
Soon card stays inert. Implement the card tag reveal with hover state
at desktop widths only, 300ms ease-out, 100ms stagger, and always-visible
pills below 768px. Covers are labelled placeholder boxes with the exact
aspect ratios listed, fading in at 500ms on load. Page content fades in
at 400ms ease-in-out. Selection colour lime. Hidden scrollbar. All
copy fictional, all contact details invented, the one email written as
hello@pellorris.example inside the footer contact block rather than at
the end of a sentence.

### Verify

Check each item before calling the build done:

- Twelve cards in the exact span rhythm 4, 3, 5, 4, 5, 3, 5, 3, 4, 5,
  4, 3 at desktop width, bottom-aligned, 40px bottom padding.
- Filter row hidden below 768px, centred at 40 percent width above it,
  pills 20px tall, 10px uppercase, counts as specified, overflow pill
  expands the list.
- Filtering re-lays cards to uniform four-column two-to-three and the
  All pill enables to clear; multi-select toggling works from both the
  filter row and card tag pills.
- Card tag pills: hidden at rest on desktop, stagger in at 300ms with
  100ms steps on hover, always visible on mobile.
- Navigation asterisks: Projects lit, others fade in over 150ms on
  hover, brackets static.
- Page fade 400ms ease-in-out once on load; cover fades 500ms with
  cubic-bezier(0, 0, 0.2, 1); pill colour changes 200ms.
- Palette exactly #101010, #ffffff, #e2e2e2, #bbbbbb, selection
  #d5f266; no other chrome colours.
- Titles set regular client name, comma, italic subtitle at 18px/24px.
- Footer three columns on the grid, uppercase display type, runtime
  year, invented acknowledgement, no telephone number.
- No horizontal overflow at 390px width; reduced-motion preference
  removes fades and stagger.
- No real names, clients, addresses, or media anywhere; every cover a
  labelled placeholder.
