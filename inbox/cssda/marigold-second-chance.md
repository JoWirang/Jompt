---
title: Marigold Loop
sourceUrl: https://emmaus-agir-31.fr/
siteType: Nonprofit
author: tole
tags: nonprofit, charity shops, scroll story, timeline, donation
---

# Marigold Loop — Old Things, New Beginnings

## Role

You are a front-end builder recreating, as a single self-contained page, the
experience of a warm, editorial charity-shop website: a donation-led nonprofit
that collects unwanted goods, sorts and repairs them, and resells them in six
neighbourhood shops that fund supported jobs. Build the page described below
with fictional content only. Every brand, person, place, shop, address, phone
number and price in your build must be the invented ones given here.

## Goal

A visitor should understand, within one long scroll, four things: what the
organisation does, the journey a donated object takes, the long history behind
it, and where the six shops are. The page is a scroll story, not a shop
front: there is no cart, no checkout and no product grid. Its job is to make
donating feel joyful and to send people to a physical shop. Two calls to
action recur throughout — "Donate objects" and "Find a shop" — and both simply
scroll to the relevant chapter.

## Rules

- Fictional content only. Use the invented names, copy and details in this
  specification verbatim where given; never substitute real organisations,
  real towns, real addresses or real phone numbers.
- One page, five numbered chapters (01 Home, 02 Activities, 03 Our story,
  04 Where to find us, 05 Addresses) plus a footer. Chapter numbers appear as
  small tabular labels and in the full-screen menu.
- The visual system is cream paper, near-black ink and one marigold yellow,
  with a quiet blue and a quiet green used sparingly. No gradients as
  decoration, no drop shadows except the tiny ring around timeline markers,
  no rounded cards floating on grey.
- Type does the heavy lifting: a characterful grotesque sans for display and
  UI, an elegant serif italic for accent words inside headlines. Headlines are
  huge, tight and lowercase-friendly, with one word per headline picked out in
  serif italic and underlined by a hand-drawn-feeling yellow marker stroke.
- A single yellow flower / sun disc is the recurring motif. It is born in the
  loader, lands inside the hero headline, then travels with the scroll as a
  fixed companion that shrinks, moves and changes role between chapters —
  dial centre, timeline sun, map pin halo. Implement it as one fixed element
  whose position and scale are driven by scroll progress per chapter.
- Motion is generous but never bouncy for its own sake: long expo-style
  ease-outs, character-by-character headline rises, scrubbed chapter exits.
  Everything must respect prefers-reduced-motion by collapsing durations to
  effectively zero and showing final states.
- Media are labelled placeholder boxes (for example "PHOTO — sorting table,
  hands folding jumpers") with the aspect ratios stated. No external images,
  no stock URLs, no icon fonts. Arrows and the flower are inline SVG shapes
  you draw yourself.
- Links that would leave the page use .example addresses only, for example
  hello@marigold-loop.example and https://maps.marigold-loop.example/ .
  Phone numbers are fictional and shown as plain text.
- Do not add a cookie banner, a newsletter pop-up, a chat widget, a cart, or
  any section not listed here.

# Replica Specification

## §1 Palette and type

Palette (measured values; use exactly these seven and no others):

- Paper cream #f1ece1 — page background, loader background, menu background.
- Deeper cream #e7e1d3 — alternate chapter wash, hairline fills, dial track.
- Ink #1b1b1b — primary text, dark fills, shop-row hover flood.
- Soft ink #5f5d57 — secondary text, captions, side labels, meta lines.
- Marigold #ebc017 — the flower disc, primary button fill, marker strokes,
  active timeline dot, badge centre, focus accents.
- Dusty blue #33669b — map chapter region label and pin accents only.
- Leaf green #43744e — "open now" status dot only.

Hairlines are ink at roughly 18% opacity. Text on marigold is always ink;
text on ink is always cream or marigold. Never place soft ink text on the
deeper cream at small sizes.

Type character (no named typefaces; pick freely available equivalents with
the same character):

- Display / UI sans: a warm, slightly condensed grotesque with variable
  width and optical size behaviour, tight letter-spacing at display sizes
  (about -0.03em), weights from regular to extra-bold. Used for headlines,
  buttons, labels, shop names and body copy.
- Accent serif: a high-contrast editorial serif, used almost exclusively in
  italic for single accent words inside headlines and for the loader motto.
  It should feel like a handwritten aside next to the grotesque, never like
  body text.
- Labels: 12–13px, weight about 560, uppercase, letter-spacing about 0.1em,
  often prefixed with a two-digit chapter number in tabular figures.
- Body: fluid 16–18px, line-height about 1.5. Lead paragraphs 18–24px.
- Headline scale is fluid and viewport-driven: hero display roughly
  clamp(3.2rem, 0.8rem + 7.2vw, 11.5rem); chapter headlines roughly
  clamp(2.5rem, 1.3rem + 4.6vw, 6.5rem); sub-headlines roughly
  clamp(1.6rem, 1.1rem + 1.6vw, 2.75rem). Small text 15px, extra-small 14px.
- Corner radii: pills are fully round (999px) for buttons, year chips,
  status chips and the cursor ring; the primary button is an 8px-radius
  rectangle with a circular arrow well; small wells use 6px. Circles —
  flower, dial nodes, pins, dots — are 50% radius. Nothing else is rounded.
- Layout gutter is fluid: clamp(20px, 4vw, 64px), respecting safe-area
  insets. Header height is clamp(56px, 8vw, 88px). Minimum tap target 44px.

## §2 Loader

A full-screen cream overlay, highest layer, shown on first load only.

- Centre: a 160px ring (thin ink stroke circle, rotated so its progress arc
  starts at the top) around a marigold disc that starts scaled to zero.
- Inside or beneath the ring, a large tabular counter counts 000 to 100,
  with the motto "Let's act together" in serif italic at 70% opacity and a
  visually-hidden "Loading the site" announcement for assistive technology.
- The counter eases toward 100 over roughly the first 600ms of real loading
  (fonts ready plus a minimum dwell), ticking in whole numbers.
- Exit choreography: counter and motto fade and rise 12px; the marigold disc
  scales to full; the disc then flies and scales to the exact slot reserved
  for the flower inside the hero headline while the cream background fades
  away, revealing the hero already composed underneath. The loader never
  blocks scrolling for more than about two seconds, and with reduced motion
  it is skipped entirely (a simple 500ms fade at most).
- A "Skip to content" pill link sits above everything, visible on focus:
  marigold fill, ink text, fully round.

## §3 Header and full-screen menu

Fixed header, transparent over the cream, ink text, height as in §1.

- Left: a small vertical flower-stem logo mark (placeholder box labelled
  "LOGO — marigold stem mark", about 34×52px) linking to the top chapter.
- Centre or right on desktop: a compact chapter indicator and a pill
  "Donate" button (marigold fill, ink text, arrow well on the right).
- Far right: a circular menu button. Its ring is a scroll-progress arc
  (thin stroke, rotated -90 degrees, track at 25% opacity) around two 1px
  hamburger lines. On open, the lines translate together and rotate to an X.
- The menu itself is a full-screen cream panel that slides in from the right
  edge, with a large soft organic SVG shape bleeding off one side. Inside:
  four huge chapter links (01 Home, 02 Activities, 03 Our story, 04 Our
  shops), each with a small tabular index at 45% opacity (full opacity for
  the active chapter) and a rolling hover: the label rolls up and an
  identical copy rolls in beneath it. A 1px vertical rule grows downward
  beside the links. Below, a delayed block lists the six shops under the
  label "Our shops · Tuesday to Saturday, 10:00–18:30", each shop name with
  address and fictional phone number, names underlined by a hairline that
  sweeps in on hover.
- Menu links are display-size: roughly clamp(2.6rem, 1.4rem + 4vw, 6rem),
  weight about 680, tight leading. Closing returns focus to the menu button.
  Anchor jumps use a smooth scroll of about 1800ms with a quartic ease-out,
  and are instant under reduced motion.
- A custom cursor replaces the native one only on fine-pointer, hover-capable
  devices at desktop widths: a small ink dot that follows quickly and a 40px
  ring that follows with more lag, expanding with a tiny uppercase label
  (for example "Drag" over the activities dial, "Open" over shop rows).
  The native cursor returns on touch devices and when the pointer leaves.

## §4 Chapter 01 — Hero

Full-viewport cream stage, headline centred, generous empty paper around it.

- Eyebrow label above the headline: the organisation's full fictional name,
  "Aldermere Association for Reuse and Second Chances", small uppercase.
- Headline in two lines, display size, grotesque with serif-italic accents:
  line one "Old things," with a circular slot between the words where the
  marigold flower sits inline as if it were a letter; line two "new
  beginnings." with "beginnings." in serif italic over a yellow marker
  stroke that paints itself left to right. The flower slowly bobs a few
  pixels and its petals are a radial sun disc with a darker centre — draw it
  as layered SVG circles, placeholder-labelled if you cannot draw it well.
- Beneath: a lead paragraph, "Marigold Loop collects your donations, gives
  them back their value, and resells them in six solidarity shops in and
  around Aldermere." Beside or below it, two buttons: primary marigold
  "Donate objects" and ghost "Our shops", each with a circular arrow well;
  on hover a dark disc grows from the arrow well to flood the whole button
  and the arrow nudges 3px.
- A rotating circular badge (about 120px) sits lower-right: uppercase text
  on a circular path reading "Scroll · Let's act together · " turning slowly
  and continuously, marigold centre disc that scales up slightly on hover,
  and a small down-arrow in the middle bobbing gently. It links to chapter 02.
- A vertical side label on the left edge, rotated -90 degrees, soft ink:
  "Scroll · Let's act together". A facts row along the bottom: "06
  solidarity shops", "Since 1998 in Aldermere", each value large grotesque,
  caption small uppercase soft ink.
- Entrance: headline characters rise from masked overflow with a slight
  rotation, staggered; the flower scales in from zero with a -40 degree
  rotation and a gentle back-out settle; the marker stroke paints; side
  label and bottom block fade-rise in sequence. On scroll away, the two
  headline words drift apart horizontally and fade, line two sinks and
  fades, and the bottom block fades up — all scrubbed to scroll position.

## §5 Chapter 02 — Activities: the journey of a donation

A pinned-feeling full-viewport stage (implement with sticky positioning and
scroll progress; do not hijack native scrolling).

- Header row: label "02 Activities" and headline "The journey of a
  donation." with "donation." in serif italic over a marker stroke; headline
  lines rise from masked overflow on entry, then the marker paints.
- Centre: a large circular dial. Four nodes sit on the ring at 0, 90, 180
  and 270 degrees, each a numbered disc (01–04). A handle orbits the ring;
  the visitor can drag the circle, use a slider beneath, or simply scroll —
  all three move the same progress value 0 to 1. A faint film-grain overlay
  (placeholder texture, multiply blend, low opacity) and a small pill
  "REC"-style chip reading "Photo / Film" with a pulsing dot decorate the
  central media area. The centre holds a labelled placeholder that crossfades
  per step: "PHOTO — donation drop-off counter", "PHOTO — sorting table",
  "PHOTO — repair bench, sewing machine", "PHOTO — shop shelf with price
  tags". A tiny timecode readout "00:00 / 00:05" and step counters "01 / 04"
  update with progress. Hint text: "Drag the circle or scroll".
- Four step panels, one visible at a time, crossfading and rising as the
  active node changes:
  1. "Receiving donations" — "We receive donations from households: mostly
     clothing, but also objects, books, toys, jewellery and small furniture."
  2. "Sorting by category" — "Every donation is checked, then sorted by
     category. Anything in good condition heads for our shops."
  3. "Repair rather than throw away" — "Damaged? At the Workshop it is
     re-sewn, repaired and returned to a shelf. What truly cannot serve
     again joins the right recycling stream: textile, electronics, waste."
  4. "Sale" — "In good condition, the item is priced, shelved and sold at a
     small price. Every sale funds supported jobs."
- An auto-demo runs once when the chapter first settles: progress sweeps
  0 to 1 over about 2.6 seconds after a short delay, unless the visitor
  interacts first or reduced motion is on. Step changes scale the central
  media from 0.94 to 1 with an expo ease-out. Entry: media scales from 0.6
  and fades in, nodes pop in staggered with a back-out, ring and slider
  fade-rise. Exit on scroll: media, dial and slider fade and shrink
  slightly in sequence, header last.

## §6 Chapter 03 — Our story: timeline

- Intro state: centred label "03 Our story" and headline "It all begins
  with a gesture." with "gesture." in serif italic over a marker stroke,
  characters rising staggered on entry. As scrolling continues the intro
  fades and lifts away and the timeline scene fades in beneath it.
- The scene: a huge ring (roughly clamp(520px, 72vmin, 900px) on desktop)
  whose centre sits below the viewport, so only its top arc crosses the
  screen like a rising sun path. Fifteen year chips sit on the arc; the
  active year is a cream pill with ink text, inactive years are quieter.
  A 9px marigold marker dot with a cream-and-ink double ring rides the arc
  at the active position. A giant ghost year numeral (display size, very
  low opacity) fills the background and counts smoothly between years.
- Left or lower-left panel shows the active entry: year, title and two or
  three sentences. Entries crossfade: outgoing fades and sinks 18px quickly;
  incoming fades in slower and rises with a long expo ease-out and a small
  delay. Scrolling (or clicking a year chip) advances the active entry;
  progress is continuous, so the marker glides along the arc between years.
- Fifteen fictional entries, in order — year, title, one-line summary each
  (expand each summary to two sentences in the same spirit, keeping every
  name and place invented):
  1949 "A house by the river" — a ruined house is restored as a youth
  hostel, proof that strangers can live together.
  1954 "The winter appeal" — a radio appeal after a bitter winter draws an
  overwhelming public response and a movement is born.
  1969 "First international meeting" — groups from twenty countries adopt a
  shared manifesto: serve the most vulnerable first.
  1971 "A worldwide network" — groups across the globe formally link up.
  1985 "National federation" — communities regroup into families, later one
  federation.
  1988 "A housing foundation" — a foundation is created to fight for
  decent housing for everyone.
  1998 "The adventure begins" — the first Aldermere thrift shop opens,
  offering work-based reintegration.
  2004 "A second shop" — success leads to a second site across town.
  2008 "Southgate opens" — a third shop widens the reach.
  2009 "Two paths separate" — housing communities and shops split so each
  can focus: shelter on one side, employment on the other.
  2010 "Marigold Loop is founded" — the association takes over the three
  shops and their staff.
  2012 "North Aldermere" — the network grows with a northern shop.
  2014 "Milltown" — a shop opens serving the mill town and its villages.
  2016 "Portfield" — a large shop opens in the southern suburbs.
  2022 "Books and the Workshop" — a book-only shop opens and the Workshop
  launches sewing and upcycling.
- A row or arc of all fifteen years remains visible as navigation; the
  active year is announced politely to assistive technology.

## §7 Chapter 04 — Where to find us: map

- Header: label "04 Where to find us", headline "Everyone in Aldermere."
  with "Aldermere." in serif italic over a marker stroke, characters rising
  on entry. A dusty-blue region label sits top-right: "The Alder Valley".
- Centre: a stylised globe / map placeholder (labelled "MAP — stylised
  valley map with six shop pins") that rises into place and fades in with
  scroll progress. Six pins mark the shops; each pin is a marigold dot with
  an expanding pulse ring that fades as it grows, looping. Pin labels show
  shop names on hover or focus.
- Caption block bottom-left, fading and rising as pins appear: "6
  solidarity shops in and around Aldermere, from Old Town to Milltown."
  Then a contact line: "Shops open 10:00 to 18:30, Tuesday to Saturday.
  Six addresses to donate, browse and act." with a ghost "Contact" button
  linking to hello@marigold-loop.example.
- The header fades and lifts away as the map takes over the stage; the
  travelling flower disc settles behind the map as a soft halo. Keep the
  whole chapter one viewport tall on desktop; on small screens stack header,
  map, caption in normal flow.

## §8 Chapter 05 — Addresses: the six shops

- A giant outlined marquee word scrolls horizontally behind the chapter
  header (very large grotesque, cream-on-cream outline, low contrast),
  moving continuously and pausing under reduced motion. Header: label "05
  Addresses", headline "Our shops", sub-line "Tuesday to Saturday, 10:00 to
  18:30".
- Six full-width shop rows separated by hairlines. Each row: opening year
  as a large ghost numeral at the right that slides away on hover; shop
  name in large grotesque with a yellow underline sweep and a small arrow
  that nudges right on hover; meta line "Thrift shop · Old Town" style;
  a status chip with a dot — leaf green and "Open now" or soft ink and
  "Opens Tuesday 10:00" computed from the stated hours; address and
  fictional phone; action pills "Directions" (linking to
  https://maps.marigold-loop.example/) and "Getting here" which expands a
  transit list (rows expand with a smooth height transition; chevron
  rotates 180 degrees). On hover or focus-within, an ink flood sweeps across
  the row on a slight skew, text turns cream, address and actions fade-rise
  in with small staggered delays, and the ghost year exits. On touch
  devices the first tap expands the row instead of navigating.
- The six fictional shops (name — since — type · district — address — phone):
  1. The Ragpicker — 1998 — Thrift shop · Old Town — 2 Lantern Boulevard,
     41000 Aldermere — 04 10 22 31 40. Transit: Metro Verdier, then 6 min
     walk; Bus Lantern (L1, L8), then 5 min walk.
  2. Second Thread — 2008 — Thrift shop · Southgate — 43 Union Avenue,
     41400 Aldermere — 04 10 22 31 41. Transit: Metro Southgate station,
     then 2 min walk; Bus Southgate (34, 115), then 2 min walk.
  3. North Loop — 2012 — Thrift shop · North Fields — 17 Crooked Lane,
     41200 Aldermere — 04 10 22 31 42. Transit: Metro Three Hills, then bus
     60 to Crooked Lane and 4 min walk.
  4. Mill & Mend — 2014 — Thrift shop · Milltown — 1 Market Square, 41600
     Milltown — 04 10 22 31 43. Transit: Train and bus 117 to Milltown
     station, then 7 min walk.
  5. Portfield Exchange — 2016 — Large shop · Portfield — 11 Europe
     Boulevard, 41120 Portfield — 04 10 22 31 44. Transit: Bus Europe
     Boulevard (L5, 117), then 5 min walk; train to Portfield station, then
     18 min walk.
  6. The Workshop — 2022 — Workshop · Southgate — 41 Union Avenue, 41400
     Aldermere — 04 10 22 31 45. Transit: Metro Southgate station, then
     2 min walk.
- Rows rise and fade in staggered when the list enters the viewport. Prices
  never appear; the only money-adjacent line is "sold at a small price" in
  chapter 02.

## §9 Footer

- A marquee band repeating "Let's act together · Marigold Loop · Aldermere
  · " in large grotesque, scrolling continuously, ink on cream with the
  flower disc as separator.
- Headline: "Let's act together." Lead: "A donated object is a job created
  and a resource preserved." Two buttons: primary "Donate objects", ghost
  "Find a shop", scrolling to chapters 02 and 05.
- A seal block: logo placeholder (about 66×100px) and the full fictional
  association name. Footer links: "Legal notice", "Privacy", "Follow us",
  and two social placeholders labelled "PHOTO-LINK — social profile"
  pointing to https://social.marigold-loop.example/ . Copyright line:
  "© 2026 Marigold Loop · Aldermere Association for Reuse and Second
  Chances". Contact email hello@marigold-loop.example.
- Decorative rotating guide rings (two large thin circles turning very
  slowly in opposite directions at low opacity) may sit fixed behind the
  page as a quiet backdrop, visible mainly in empty cream areas; they must
  never intercept clicks and must stop under reduced motion.

## §8A Motion Table

Timings below are measured values reconciled from rendered capture,
stylesheet rules and script literals, in that order of trust. Anything not
observed is written as "not recorded" — do not invent a duration for it.

| # | Trigger | Element | Effect | Duration | Easing |
|---|---------|---------|--------|----------|--------|
| 1 | Load | Loader counter | Counts 000 to 100, tabular | about 600ms minimum dwell, ticks eased | power2.out |
| 2 | Load complete | Loader counter + motto | Fade out, rise -12px | 400ms | power2.in |
| 3 | Load complete | Loader marigold disc | Scale 0 to 1 | 700ms, overlap -100ms | expo.out |
| 4 | Load complete | Disc flies to hero flower slot | Translate + scale to slot | 1200ms | expo.inOut |
| 5 | Load complete | Loader background | Fade out | 900ms, offset +350ms | power2.inOut |
| 6 | Hero entry | Headline characters | Rise from mask, rotate 6deg to 0, stagger 18ms | 950ms | expo.out |
| 7 | Hero entry | Flower | Scale 0 to 1, rotate -40deg to 0 | 1600ms | back.out(1.4) |
| 8 | Hero entry | Marker stroke, line two | Paint 0% to 100%, delay 750ms | 1100ms | power3.inOut |
| 9 | Hero entry | Side label | Fade in, x -20px to 0, delay 600ms | 1000ms | expo.out |
| 10 | Hero entry | Bottom block children | Rise 40px, fade, stagger 80ms, delay 700ms | 1000ms | expo.out |
| 11 | Idle loop | Scroll badge text ring | Rotate 1 turn, infinite | 18000ms | linear |
| 12 | Idle loop | Badge arrow | Bob translateY -3px to 4px, infinite | 2400ms | cubic-bezier(0.65, 0, 0.35, 1) |
| 13 | Hover | Badge centre disc | Scale 1 to 1.15 | 500ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 14 | Hover | Primary button flood disc | Scale to flood button | 600ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 15 | Hover | Button arrow | TranslateX 3px | 500ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 16 | Click | Menu panel | Slide in from right (100vw to 0) | 500ms | cubic-bezier(0.65, 0, 0.35, 1) |
| 17 | Menu open | Chapter links | Rise to place, delay 550ms + 70ms per index | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 18 | Hover | Menu link roll | Label rolls -100%, copy rolls in | 600ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 19 | Menu open | Vertical rule | ScaleY 0 to 1, delay 500ms | 800ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 20 | Menu open | Shop list block | Fade + rise 24px, delay 900ms | 800ms fade / 1000ms rise | cubic-bezier(0.16, 1, 0.3, 1) |
| 21 | Hover | Menu shop name underline | Background-size sweep | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 22 | Click | Menu button lines | Morph to X | 500ms transform / 400ms width | cubic-bezier(0.16, 1, 0.3, 1) |
| 23 | Pointer move | Cursor dot | Follow pointer | 120ms | power3.out |
| 24 | Pointer move | Cursor ring | Follow pointer with lag | 500ms | power3.out |
| 25 | Hover target | Cursor ring | Resize + recolour | 500ms size / 300ms colour | cubic-bezier(0.16, 1, 0.3, 1) |
| 26 | Scroll (scrub) | Hero words apart | xPercent -35 / +45, fade | scrubbed, 600ms of timeline | not recorded |
| 27 | Scroll (scrub) | Hero line two + bottom | Sink / fade | scrubbed, 500ms / 300ms of timeline | not recorded |
| 28 | Chapter entry | Activities headline lines | Rise from mask, stagger 100ms | 1200ms | expo.out |
| 29 | Chapter entry | Activities marker | Paint 0% to 100%, delay 500ms | 1000ms | power3.inOut |
| 30 | Chapter entry | Activities media | Scale 0.6 to 1, fade in | 1100ms | expo.out |
| 31 | Chapter entry | Dial nodes | Pop scale 0 to 1, stagger 100ms, delay 120ms | 700ms | back.out(2) |
| 32 | Chapter entry | Dial ring + handle | Fade in, delay 100ms | 600ms | power2.out |
| 33 | Chapter entry | Dial slider | Rise 30px, fade, delay 300ms | 800ms | expo.out |
| 34 | First settle | Activities auto-demo | Progress 0 to 1, delay 700ms | 2600ms | power1.inOut |
| 35 | Step change | Activities media | Scale 0.94 to 1 | 700ms | expo.out |
| 36 | Idle loop | Film grain overlay | Jitter translate, 5 steps, infinite | 900ms | steps(5) |
| 37 | Idle loop | Recording dot | Pulse opacity/scale, infinite | 1800ms (1200ms variant) | cubic-bezier(0.65, 0, 0.35, 1) |
| 38 | Scroll exit (scrub) | Activities stage | Fade/shrink in sequence | scrubbed, 200–350ms of timeline | not recorded |
| 39 | Chapter entry | Story intro characters | Rise from mask, stagger 20ms | 1100ms | expo.out |
| 40 | Chapter entry | Story marker | Paint 0% to 100%, delay 600ms | 1000ms | power3.inOut |
| 41 | Year change | Timeline entry out | Fade, sink 18px | 300ms fade / 400ms move | default |
| 42 | Year change | Timeline entry in | Fade + rise, delay 100ms | 800ms fade / 1000ms rise | cubic-bezier(0.16, 1, 0.3, 1) |
| 43 | Year change | Ghost year numeral | Count between years, snapped | 800ms | power3.out |
| 44 | Chapter entry | Map headline characters | Rise from mask, stagger 20ms | 1100ms | expo.out |
| 45 | Chapter entry | Map marker | Paint 0% to 100%, delay 500ms | 1000ms | power3.inOut |
| 46 | Idle loop | Map pin pulse ring | Scale 0.6 to 1.9, fade out, infinite | 2400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 47 | List entry | Shop rows | Rise 40px, fade, stagger 80ms | 1000ms | expo.out |
| 48 | Hover / focus | Shop row ink flood | Skewed fill sweeps across | 550ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 49 | Hover / focus | Shop address + actions | Fade-rise 14px, delays 100ms / 180ms | 300ms fade / 450ms rise | cubic-bezier(0.16, 1, 0.3, 1) |
| 50 | Hover | Shop name underline | Sweep, delay 60ms | 500ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 51 | Hover | Shop name arrow | Translate 0.2em | 350ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 52 | Click | Transit expander | Height rows 0fr to 1fr; chevron rotate 180deg | 450ms / 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| 53 | Idle loop | Background guide rings | Rotate 1 turn, infinite, one reversed | 65000ms / 45000ms | linear |
| 54 | Anchor jump | Smooth scroll to chapter | Quartic ease-out scroll | 1800ms | 1-(1-t)^4 |
| 55 | Menu open | Organic shape morph | Path morph, delay 200ms | 2500ms | elastic.out(1, 0.3) |
| 56 | Menu close | Organic shape morph back | Path morph | 400ms | power2.inOut |
| 57 | Scroll | Flower companion travel | Fixed disc moves/scales between chapters | scrubbed | not recorded |
| 58 | Scroll | Map rise + pins reveal | Translate + opacity progress | scrubbed | not recorded |
| 59 | Idle | Footer + header marquees | Horizontal loop | not recorded | linear |
| 60 | Reduced motion | All animation | Durations collapse to 0.01ms, single iteration | 0.01ms | n/a |

Global defaults where a rule does not state otherwise: scripted tweens
default to 700ms with a power3.out ease; stylesheet transitions favour the
expo-like cubic-bezier(0.16, 1, 0.3, 1), with cubic-bezier(0.65, 0, 0.35, 1)
for symmetric in-out moves and cubic-bezier(0.34, 1.8, 0.64, 1) available
for overshoot. Common stylesheet durations are 300ms, 400ms and 500ms.

Rendered capture evidence: desktop 1440x900 produced 2249 raw animation events (1699 started, 550 canceled) and mobile 390x844 produced 166 raw events (143 started, 23 canceled), with no consent, spinner or preloader artifacts in either started set. The desktop count is cursor-heavy (1137 cursor dot/ring transitions from the hover pass), leaving 562 non-cursor started transitions/animations; mobile had no cursor transitions. Looping animations confirmed rendered include the badge ring spin at 18000ms linear, badge arrow bob at 2400ms, background guide rings at 45000ms and 65000ms linear, film grain at 900ms steps(5) and the recording-dot pulse at 1800ms. The most common rendered transition durations were 300ms, 500ms, 600ms, 400ms and 450ms on desktop, and 400ms, 600ms, 1000ms and 800ms on mobile, matching the stylesheet values above. Scripted (non-CSS) tweens do not appear as CSS animation events, so their timings above come from script literals.

## Responsive

Breakpoints are breakpoint-inferred from stylesheet rules at 1024px and
640px (plus a 400px small-phone tightening and short-viewport landscape
rules); tablet behaviour between 641px and 1024px is inferred from those
rules, not separately observed.

- Desktop above 1024px: as specified. Hero headline centred with inline
  flower slot; activities dial beside its step panel; timeline arc wide
  (ring up to about 900px); shop rows two-column with ghost year; custom
  cursor on fine pointers only.
- At or below 1024px, portrait: hero becomes a stacked grid — headline
  first, flower smaller above or inline, lead full width, facts row wraps;
  activities stage stacks header, dial, panel, slider in one column with a
  smaller headline (roughly clamp(1.8rem, 1rem + 3.6vw, 3.2rem)); timeline
  ring shrinks (roughly clamp(280px, 112vw, 560px)) and the entry panel
  moves below the arc; map caption stacks under the map.
- At or below 640px: gutters tighten, chapter header padding reduces, shop
  rows become single-column with the ghost year hidden, address and actions
  always visible (no hover dependency), menu links scale down, badge and
  side label may hide to protect the headline. Dial nodes shrink to about
  32–44px with a handle about 38px larger.
- At or below 400px: further type tightening; year chips and dial labels
  must remain tappable at 44px minimum.
- Short landscape viewports (max-height about 620px): hero and chapter
  stages compress vertically, headline size capped by viewport height,
  facts row may drop. Hover-only effects are disabled where hover is
  unavailable; every hover reveal has a focus or tap equivalent.
- Both desktop (1440x900) and mobile (390x844) viewports were captured in rendered evidence; the intermediate tablet range remains breakpoint-inferred as stated above.

## What does not exist

- No e-commerce: no product grid, prices, cart, checkout or account.
- No donation payment form and no money amounts anywhere.
- No blog, news list, press page or events calendar.
- No search, filters or sorting.
- No cookie or consent banner, no newsletter pop-up, no chat widget.
- No real photography requirement: every visual is a labelled placeholder,
  an inline SVG shape, or type itself.
- No separate sub-pages in this build: shop detail, legal and privacy are
  footer links to .example addresses only.
- No dark mode toggle; the cream paper system is the only theme. (The map
  and timeline chapters may deepen the cream wash, but they never invert to
  a black theme.)

## Build

Build one self-contained page (semantic HTML, one stylesheet, one script;
a component framework is fine but not required). Structure: skip link,
loader overlay, fixed header, full-screen menu, main with five chapter
sections in order (hero, activities, story, map, addresses), footer, fixed
flower companion, fixed guide rings, custom cursor elements. Use CSS custom
properties for the seven palette colours, the fluid type scale, gutter,
header height, pill radius and the three easing curves so the whole system
stays consistent. Drive scroll-linked effects (hero exit, dial progress,
timeline progress, map reveal, flower travel, menu progress ring) from a
single scroll-progress calculation per chapter, using sticky stages rather
than scroll-jacking; the activities dial must also accept drag and slider
input writing to the same progress value. Headline character splitting must
preserve an accessible full-text label and hide the split spans from
assistive technology. Shop open/closed status is computed client-side from
the stated Tuesday–Saturday 10:00–18:30 hours. All placeholder media are
labelled boxes with the stated aspect ratios and cream/deeper-cream fills.
No external requests of any kind: no webfonts from a CDN in the delivered
file (use local system equivalents matching the described character, or
embed nothing and rely on the character description), no images, no
analytics.

## Verify

- Loader counts to 100, disc flies into the hero slot, page is usable within
  about two seconds, and reduced-motion skips the sequence.
- Menu opens and closes with keyboard only, focus returns to the button,
  chapter links roll on hover and focus, shop list appears after the links.
- Hero characters rise once, marker paints, badge ring rotates and pauses
  under reduced motion, flower bobs without causing layout shift.
- Activities dial works by drag, slider, keyboard arrows and scroll; all
  four steps show correct copy, counters read 01/04 to 04/04, auto-demo
  runs once and yields to interaction.
- Timeline advances through all fifteen years by scroll and by clicking
  year chips; ghost numeral counts; active entry copy matches the year.
- Map pins pulse, caption appears, contact link uses a .example address.
- Six shop rows show correct fictional names, years, addresses and phones;
  hover flood, underline sweep and transit expander work; status chip
  matches the stated hours; touch tap expands instead of navigating.
- Only the seven palette colours appear; no other colour values anywhere.
- At 1440×900, 1024×768, 640×800 and 390×844 nothing overlaps, headlines
  never overflow, tap targets are at least 44px, and hover-only content is
  reachable without hover on touch widths.
- Search the delivered file: the only real-looking web address is the
  source reference in the header block; every other address ends in
  .example; no real brand, town, address or phone number appears.
