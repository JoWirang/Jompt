---
title: Silicon Reliquary
sourceUrl: https://www.cpuhall.com/
siteType: Art, Culture & Media
author: agot
tags: processor museum, silicon timeline, hardware archive, interactive exhibit, collection
---

# Silicon Reliquary

## Role

You are a senior front-end engineer rebuilding an immersive online museum
homepage for historic processors as one self-contained page. Reproduce the
layout, typography, colour, chapter navigation, horizontal era carousel,
archive index, latest-additions rail, and motion timing exactly as
specified, while every name, artifact, date label, score, and sentence is
the invented material given here. Write semantic HTML, one embedded
stylesheet, and vanilla JavaScript. A small smooth-scroll helper and
IntersectionObserver are enough; no framework is required, and a free
alternative to any named library is stated wherever one is mentioned.

## Goal

Build the Silicon Reliquary homepage: a boot-style loading shell, a sticky
museum header, a full-viewport intro chapter with layered video and a huge
wordmark, a chapter rail, a ten-epoch horizontal timeline of invented
processors, a complete-archive index, a latest-additions section with
filter tabs, and a four-column footer. A visitor must be able to skip the
intro, jump between four chapters, swipe or step through epochs, open an
epoch index, filter recent entries, toggle sound effects and theme, and
reach every destination from the footer without leaving the page shell.

## Rules

- Invented content only. Every processor, maker, article, score, and place
  below is fictional sample data; do not substitute real products, real
  companies, or real people.
- Amounts are always written in words, for example one thousand two hundred
  entries, never with a currency symbol or a currency code.
- No photographs of people. Every artifact visual is a labelled placeholder
  tile drawn with CSS gradients, pin rows, and a die window; never hotlink
  a photograph.
- Contact links point to addresses ending in .example placed mid-sentence,
  for example write to desk@siliconreliquary.example for corrections, and
  never end a sentence with such an address.
- Motion uses only the durations, delays, and easings in section 8A. Every
  loop named there may loop; nothing else loops, parallaxes, or auto-plays
  except the muted intro video layer described in section 3.
- Every interactive control is keyboard reachable, has a visible focus ring
  of 2 pixels in #1fe0b0 offset by 2 pixels, and exposes its expanded,
  pressed, or current state to assistive technology.
- The page must not scroll horizontally at 390 pixels wide; the epoch rail
  scrolls inside its own clipped track instead.

## Replica Specification

## §1 Palette and type

Colour tokens, used exactly as written:

- Page ground, dark theme: #0e0f12, deepening to #0b0f1a in the intro and
  #0c0f18 under the circuit-grid theme. Raised surface: #181b22. Card
  surface: #1c1f26. Hairline border: white at ten percent opacity, or
  #2b3440 where a solid token is needed.
- Primary ink: #eef2f8. Secondary ink: #d8dfec. Muted ink: #a6adbb.
  Faint ink: #9ca3af.
- Era accents, one per epoch, in order: #e6a94d amber, #e06c9b rose,
  #b78ce8 lilac, #6e9bc5 steel blue, #7c3aed violet, #b8336a magenta,
  #1fe0b0 mint, #5fa87a sage, #f29bc0 pale rose, and #d97706 ochre for
  the closing archive panel. Each accent also appears at twelve percent
  opacity as a card wash and at forty-five percent opacity as a border.
- Signal colours: success #10b981, warning #fbbf24, danger #f43f5e,
  information #00b3f0. Focus and live-dot colour: #1fe0b0.
- Light theme surfaces: page #fcf6f9, card #ffffff, soft wash #e4e8f0,
  ink #1f2937, muted #778398. The header keeps a translucent dark bar in
  both themes so the wordmark stays legible over video.
- Gradient pairs for artifact tiles cycle through #b78ce8 to #7c3aed,
  #e06c9b to #b8336a, #e6a94d to #d97706, and #6e9bc5 to #255e8a.

Type tokens:

- Display face: a geometric display sans in the spirit of Afacad Flux,
  weight 600 to 800, tight letter-spacing of minus 0.02em, used for the
  wordmark, chapter numerals, and epoch titles. Fallback stack is the
  body sans, then system sans.
- Body face: a humanist sans in the spirit of Wix Madefor Text, weight
  400 to 700, line-height 1.6 for paragraphs and 1.15 for headings.
- Mono face: a mono in the spirit of SUSE Mono, weight 400 to 700, used
  for eyebrow labels, counters, clock speeds, package codes, and buttons
  in the boot shell. Eyebrows are uppercase, 11 to 12 pixels, letter
  spacing 0.18em.
- Scale: wordmark clamp from 36 pixels on mobile to 96 pixels on desktop;
  section titles 40 to 64 pixels; epoch titles 28 to 40 pixels; card
  titles 17 to 20 pixels; body 15 to 17 pixels; meta 12 to 13 pixels.
- Numerals in counters and scores use tabular figures so digits do not
  jitter while counting.

## §2 Boot shell and sticky header

- On first paint a full-viewport boot shell covers the page: near-black
  #0e0f12 ground, a centred ring 164 pixels across with a dashed border
  rotating once every twenty seconds, a horizontal sweep bar crossing a
  220-pixel track, a mono eyebrow reading ARCHIVE BUS, a bold line reading
  INITIALISING ARCHIVAL SILICON BUS, and a muted line reading Locking
  clock and phase registers. The shell is decorative, aria-hidden once
  the page is ready, and is removed from layout when mounting completes;
  it never traps focus and a skip link sits before it in tab order.
- The skip link is visually hidden until focused, then fixed at 16 pixels
  from the top and left, padded 8 by 16 pixels, bold, rounded 8 pixels,
  with a 2-pixel ring.
- The sticky header is 64 pixels tall, translucent dark with a backdrop
  blur, a one-pixel bottom hairline, and horizontal padding of 16 pixels
  on mobile and 32 pixels on desktop. Left: a 36-pixel square logo tile
  with a die-window glyph, then the wordmark SILICON RELIQUARY in display
  type at 18 to 20 pixels. Centre on desktop: five text links labelled
  Gallery, Forum, Timeline, Articles, and About, each 14 pixels, muted
  ink, brightening to primary ink on hover over 200 milliseconds.
- Right cluster: a sound-effects toggle labelled SFX with a pressed state,
  a language button showing en with a small chevron, a theme toggle whose
  accessible name announces the current theme and the theme it switches
  to, and a circular menu button visible below the large breakpoint.
  Icon buttons are 36 by 36 pixels, circular, bordered, with a soft
  surface wash; on hover they lift by 2 pixels and their border takes the
  mint accent at forty-five percent opacity.
- Below the large breakpoint the centre links collapse into a menu panel
  under the header; opening it swaps the menu icon for a close icon and
  lists the same five destinations full-width. The panel state is exposed
  with aria-expanded on the button.

## §3 Chapter one: intro hero

- The intro fills the first viewport below the header. Three muted,
  inline-playing video layers stack absolutely at z-index two, three, and
  four, each covering the section with object-fit cover, pointer-events
  none, and starting opacity zero; the top layer loops and auto-plays
  muted, the lower two preload for crossfades. Where no video asset is
  available, substitute an animated CSS circuit field in #0b0f1a with
  40-pixel grid lines in mint at four percent opacity, and keep the same
  layer order and opacity choreography. No video ever carries audio.
- A chapter rail sits on the left edge on desktop: four numbered buttons
  with roman numerals one to four, a SKIP button under them, and a
  vertical progress hairline. On mobile the rail becomes a horizontal row
  of four numeral chips above the hero copy. The active numeral is filled
  with its era accent; inactive numerals are outlined and muted.
- Hero copy block, left-aligned, maximum width 720 pixels: a mono eyebrow
  reading CHAPTER ONE, the wordmark as the single h1 at up to 96 pixels,
  a display line reading The Museum of Silicon History in secondary ink,
  and two counters in mono: a large tabular number over the label Artifact
  Entries, and a second over Documented Photos. Counters start at zero in
  markup and count up when the hero first becomes visible; with reduced
  motion they render their final invented values immediately, namely one
  thousand two hundred forty entries and three thousand nine hundred
  photos, written as digits in the counter itself and in words in any
  surrounding sentence.
- Two calls to action under the counters: a filled pill labelled Enter
  Gallery with a right arrow, and an outlined pill labelled Forum. A
  third, quieter row offers Arcade, a replay button with a circular arrow
  glyph, and a Scroll Down cue with a bouncing chevron. The replay button
  restarts the intro crossfade sequence from the first video layer.
- A live-status cluster in the hero corner shows three vertical bars, each
  2 pixels wide with heights of 6, 12, and 8 pixels, pulsing in sequence
  as an equaliser; beside it a small mint dot pings outward. This cluster
  is decorative and hidden from assistive technology.
- The scroll cue is a centred pill at the bottom of the viewport, 16 to 24
  pixels from the bottom edge, whose opacity and vertical offset ease over
  500 milliseconds as the visitor scrolls away from the hero; it is a real
  button that smooth-scrolls to the timeline chapter.

## §4 Chapter two: epoch timeline

- Section header: mono eyebrow reading TIMELINE OF COMPUTING, an h2
  reading The Evolution of Silicon with the word Silicon in the violet
  accent, and a paragraph explaining that the rail follows key hardware
  milestones from early four-bit processors to modern chiplets. Right of
  the header, a mono counter reads Epoch 1 / 10 and a text link reads
  Full Timeline with a right arrow.
- The rail is a horizontally scrolling, snap-aligned track of ten epoch
  panels. Each panel is at least 85 percent of the viewport width on
  mobile and 72 percent on desktop, with 24-pixel gaps, rounded 24-pixel
  corners, a one-pixel accent border at forty-five percent opacity, and a
  wash of the epoch accent at eight percent opacity over the card surface.
  A second counter and a Swipe hint with left and right chevrons sit under
  the header on touch layouts.
- Each epoch panel contains: a decade eyebrow such as 1970s, an h3 epoch
  title, a year-range line such as 1971–1975, a two-to-three sentence
  narrative paragraph, a grid of artifact cards, a footer line counting
  landmark artifacts, and an Explore Epoch link with a right arrow.
- Artifact cards are compact: a 64-pixel square placeholder tile showing a
  stylised chip with pin rows and a die window in the epoch accent, then
  a year in mono, a maker name in muted ink, a category word such as
  Processor or Microcontroller, an invented model name in bold, and a spec
  line such as 740 kilohertz, DIP-16. Cards lift by 4 pixels and their
  tile image scales to 105 percent on hover, each over 300 milliseconds.
  The whole card is one link to an invented artifact address ending in
  .example placed mid-sentence in its accessible description, never as
  the visible text.
- The ten epochs, with invented titles and counts, are: Dawn of Silicon,
  nine artifacts; The Eight-Bit Explosion, seven; Sixteen-Bit Era and
  Mainframe Modules, eight; Thirty-Two-Bit and the RISC Rebellion, seven;
  The Superscalar Arms Race, nine; Late-Nineties PC Wars and Cartridges,
  seven; The Megahertz Wall, five; The Multi-Core Era, eight; Modern
  Chiplets and Pocket Cores, five; and Complete Archive, the closing panel. Each
  narrative paragraph is invented museum copy of forty to seventy words in
  the same register: what changed, why it mattered, what it enabled.
- Invented artifact examples to seed the grids, three per epoch at
  minimum and the stated count where space allows: Aster A4, Boreal B8,
  Corvid C16, Dune D32, Ember E64, Fable F128, Garnet G256, Harbor H512,
  Indigo I1024, and Juniper J2048, each paired with an invented maker such
  as Aster Works, Boreal Logic, or Corvid Semiconductor, a year inside
  the epoch range, a clock speed, and a package code. No real model or
  maker name may appear anywhere.
- Epoch navigation: previous and next round buttons at the rail ends, ten
  dot buttons labelled Jump to Epoch 1 through Jump to Epoch 10, and a
  progress hairline whose filled portion tracks scroll position. Stepping
  scrolls the track by one panel with smooth behaviour; the counter and
  active dot update from an IntersectionObserver with threshold zero and
  a root margin of minus 16 pixels vertically, so the panel nearest the
  centre wins.
- Decorative motion inside panels: a wafer-scan sheen, a 56-pixel tall
  gradient band, travels from above the panel to below it; a track-sweep
  highlight 128 pixels wide crosses card headers; and a circuit trace in
  the panel corner draws its dash offset from 200 pixels to zero. All
  three are pointer-events none and pause when the panel is off screen.

## §5 Chapter three: complete archive index

- A full-width panel with eyebrow ARCHIVE, an h2 reading The Complete
  Silicon Archive, a display line reading Permanent Curatorial Timeline,
  and a paragraph inviting the visitor to explore the complete physical
  collection, architectural benchmarks, and semiconductor milestones.
- Below, nine index rows, one per epoch before the closing panel. Each row
  shows a large outlined numeral, the epoch title, its year range, and a
  right arrow; rows are separated by hairlines, brighten on hover over
  200 milliseconds, and act as jump links back to the matching epoch
  panel. A vertical ticker of epoch names runs beside the index on
  desktop, translating upward by half its height in a seamless loop at
  per-column durations between twenty-eight and forty-five seconds, paused
  until the section is visible.
- A filled call to action under the index reads Explore The Entire
  Timeline with a right arrow, followed by a second Scroll Down cue that
  smooth-scrolls to the latest-additions chapter.

## §6 Chapter four: latest additions

- Section header: eyebrow NEW TO THE ARCHIVE, an h2 reading Latest Updates,
  and a paragraph about recently added hardware entries and articles.
  Filter tabs labelled All, Hardware, and Articles sit right of the
  header, with Gallery and Articles text links beside them. Tabs use the
  tab pattern: one selected, arrow keys move between them, and selecting
  a tab filters the rail without a page reload.
- The rail shows four entry cards with a counter reading Entry 1 / 4 and a
  Swipe hint. The first card is an article: eyebrow Latest Article
  Updates, a date, an invented headline about user accounts and personal
  collections, a two-sentence excerpt, a reading-time line, and a Read
  link. The remaining three are hardware entries: year, maker, and
  category eyebrow; a date; an invented model headline; a spec line; a
  score block with the word Score over a tabular decimal; and an Inspect
  link. Scores are invented decimals such as ten point six, written as
  digits in the score block only.
- Cards are rounded 16 pixels, bordered, with a placeholder tile header in
  the matching era accent. Hover raises the card by 4 pixels, deepens its
  shadow, and moves the arrow 4 pixels right, all over 300 milliseconds.
- Under the rail, two outlined calls to action read Explore Gallery and
  Read Articles, each with a right arrow.

## §7 Footer and directory

- The footer opens with an eyebrow reading Archive Directory, the wordmark,
  and a paragraph describing an independent online museum cataloguing
  vintage and modern processors, graphics chips, and computing hardware.
- Four link columns with h3 headings Archive, Arcade, Community, and
  Museum. Archive lists Artifact Gallery, Historical Timeline, Hardware
  Comparison, and Articles. Arcade lists Arcade Hub, Artifact Dex,
  Artifact Guesser, and Artifact Clash. Community lists Community Forum,
  Submit Artifact, Community Archive, and My Collection. Museum lists About
  the Museum, Collector Account, External Resources, and Legal and
  Privacy. Every link is an invented internal route or an address ending
  in .example placed mid-sentence in its description.
- A legal note states that all hardware photography, specifications, and
  references are shared for historical documentation and non-commercial
  educational use. A bottom row carries a copyright line with the current
  year and the museum name, a line reading Curated in an invented coastal
  city, a Shortcuts button showing a question-mark key cap, and a Back to
  top button with an upward arrow that smooth-scrolls to the hero.
- The shortcuts button opens a small dialog listing keyboard shortcuts:
  question mark for shortcuts, left and right arrows for epochs, and the
  numeral keys one to four for chapters. The dialog traps focus while
  open, closes on Escape, and returns focus to the button.

## §8A Motion Table

Source labels: CDP means rendered animation events captured from the live
page; CSS means measured stylesheet or utility values; JS means literals
found in script chunks. Where CDP and CSS disagree on easing, the CDP
duration governs and the CSS easing is the authored curve to implement.

| # | Element and trigger | Property, from to | Duration | Delay / stagger | Easing | Source |
| 1 | Boot ring, on load, loops | rotate 0 to 360 degrees | 20000 ms | 0 ms | linear | CDP and CSS |
| 2 | Boot sweep bar, on load, loops | translateX minus 100 percent to 260 percent | 1250 ms | 0 ms | ease-in-out | CDP and CSS |
| 3 | Header links and rows, hover | colour muted to primary | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 4 | Cards and tiles, hover | translateY 0 to minus 4 px, tile scale 1 to 1.05 | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 5 | Small controls, hover and press | background, border, shadow, scale to 0.9 on press | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 6 | Button pop, on mount and press | scale 0.98 to 1.02 to 1 | 250 ms | 0 ms | ease-out | CDP and CSS |
| 7 | Scroll cue, on scroll away | opacity 1 to 0, translateY 0 to 12 px | 500 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | CDP |
| 8 | Equaliser bars, idle loop | opacity 1 to 0.5 to 1 | 1800 ms | 0, 300, 600 ms stagger | ease-in-out | CDP and CSS |
| 9 | Live dot ping, idle loop | scale 1 to 2, opacity 1 to 0 | 1000 ms | 0, 500, 1000, 1500 ms stagger | cubic-bezier(0, 0, 0.2, 1) | CDP and CSS |
| 10 | Status pulse dots, idle loop | opacity 1 to 0.5 to 1 | 900 to 3000 ms by dot | 0 to 400 ms | ease-in-out | CDP |
| 11 | Wafer scan sheen, panel visible | translateY minus 110 percent to 260 percent, opacity 0 to 0.95 to 0 | 2600 ms | 0 ms | ease-in-out | CDP and CSS |
| 12 | Track sweep highlight, panel visible | translateX minus 150 percent to 450 percent | 1800 ms | 0 ms | ease-in-out | CDP and CSS |
| 13 | Circuit trace, panel visible | stroke-dashoffset 200 px to 0 | 2800 ms | 0 ms | linear | CDP and CSS |
| 14 | Archive ticker columns, section visible | translateY 0 to minus 50 percent, seamless | 28000 to 45000 ms by column | 0 ms | linear | CDP and CSS |
| 15 | Dashed orbit ring, hero idle | rotate 0 to minus 360 degrees | 16000 ms | 0 ms | linear | CDP |
| 16 | Chapter jump scroll, click | scroll position to chapter top minus 64 px | 950 ms | 0 ms | exponential out, min(1, 1.001 minus 2 to the power minus 10t) | JS |
| 17 | Epoch step scroll, click | scroll position by one panel | 850 ms | 0 ms | exponential out, same curve | JS |
| 18 | Back to top scroll, click | scroll position to zero | 900 ms | 0 ms | exponential out, same curve | JS |
| 19 | Epoch reveal, entering viewport | opacity 0 to 1, translateY 24 px to 0 | 700 ms | 0 ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| 20 | Modal and dialog pop, open | opacity 0 to 1, scale 0.9 to 1 | 200 to 250 ms | 0 ms | ease-out | CSS |
| 21 | Badge pop, on award render | scale 0.6 to 1.08 to 1 | 400 to 500 ms | 0 ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | CSS |
| 22 | Skeleton shimmer, while loading | background-position 150 percent to minus 50 percent | 1500 ms | 0 ms | ease-in-out | CSS |

Reduced motion: under prefers-reduced-motion reduce, remove the boot ring
rotation, sweep, equaliser, ping, wafer scan, track sweep, circuit trace,
ticker, and orbit loops; render counters at final values; make chapter and
epoch jumps instant; and keep only opacity fades of 150 milliseconds or
less. The stylesheet carries reduced-motion rules, so this fallback is
authored, not optional. Smooth scrolling is provided by a Lenis-style
helper; the free alternative is native scroll-behavior smooth with the
same durations approximated, or a hand-rolled requestAnimationFrame tween
using the exponential-out curve above. No other motion library is needed.

## Responsive

- Breakpoints at 640, 768, 1024, 1280, and 1536 pixels. The header centre
  links appear at 1024 pixels; below that the menu button and panel carry
  navigation. The chapter rail is horizontal below 1024 pixels and vertical
  at and above it. The archive ticker hides below 1024 pixels.
- At 390 by 844 pixels the h1 renders at 36 pixels, the page has no
  horizontal overflow, epoch panels take 85 percent of the viewport width
  with the next panel peeking, artifact grids drop to two columns, filter
  tabs scroll horizontally inside their row, and footer columns stack two
  by two, then one by one below 480 pixels.
- Artifact grids: two columns on mobile, three from 640 pixels, four from
  1024 pixels. Latest-additions cards: one per view on mobile, two from
  768 pixels, four from 1280 pixels. Touch targets stay at least 40
  pixels tall; the epoch dots keep a 40-pixel hit area around an 8-pixel
  visible dot.
- Hover lifts and tile zooms apply only under hover-capable media; on
  touch, the same states trigger on focus-visible and active instead.

## What does not exist

- No prices, shop, cart, checkout, or currency anywhere on the page.
- No photographs of people, and no real product photography; every visual
  is a labelled CSS placeholder tile or the muted intro video layers.
- No login form on the homepage; account destinations are footer links
  only. No newsletter form, no cookie banner, and no chat widget.
- No autoplay audio; sound effects are off until the visitor enables them
  with the SFX toggle, and the intro video is always muted.
- No infinite page scroll: the page ends at the footer, and the epoch and
  entry rails are bounded horizontal tracks with explicit counters.
- Nothing in this specification requires a server; all filtering, chapter
  jumps, and counters run locally in the page.

## Build

- One HTML file with embedded CSS and JavaScript. Structure: skip link,
  boot shell, header, main with four chapter sections, footer, shortcuts
  dialog. Use one h1, h2 for chapter titles, h3 for epoch and footer
  column titles, and list markup for artifact grids, index rows, and
  footer links.
- Implement the epoch rail as a scroll container with scroll-snap, the
  counter and dots driven by IntersectionObserver at threshold zero with
  root margin minus 16 pixels, and preloading of the next panel triggered
  with a 700-pixel root margin. Pause decorative loops when their panel
  leaves the viewport, using the same observer.
- Implement smooth chapter jumps with the exponential-out tween at the
  durations in rows 16 to 18 of section 8A, offsetting targets by the
  64-pixel header. Fall back to native smooth scrolling if the tween is
  unavailable, and to instant jumps under reduced motion.
- Counters animate once when the hero becomes visible, over 1200
  milliseconds with the same exponential-out curve, and write their final
  values into aria-labels so assistive technology reads the finished
  number, not the counting frames.
- Theme toggle switches a data attribute on the root element between dark
  and light token sets and persists the choice in local storage. The SFX
  toggle persists likewise and defaults to off. Language button opens a
  small menu with English selected and two further invented options shown
  as disabled, since only one language is built.
- All placeholder tiles are inline SVG or CSS: a rounded square, pin rows
  on two sides, a centred die window, and the model initial in mono type.
  Give each tile role img and an aria-label naming the invented artifact.

## Verify

- Load at desktop width: boot shell appears, then clears; header sticks;
  hero wordmark, counters, and both calls to action are visible; the
  equaliser bars pulse with 0, 300, and 600 millisecond staggers.
- Click each chapter numeral: the page smooth-scrolls in about 950
  milliseconds and the active numeral updates. Press SKIP: the intro is
  bypassed and focus lands on the timeline heading.
- Step the epoch rail with next, previous, dots, swipe, and arrow keys:
  the counter reads Epoch n / 10 correctly at every stop, panels snap,
  and the wafer scan, track sweep, and circuit trace run only on the
  visible panel.
- Filter latest additions by All, Hardware, and Articles: counts and the
  entry counter update, tabs respond to arrow keys, and no card shows a
  real product, maker, or person.
- Toggle theme and SFX, reload, and confirm both choices persist. Open
  the shortcuts dialog with the question-mark key, close it with Escape,
  and confirm focus returns to the button.
- Resize to 390 by 844: h1 is 36 pixels, there is no horizontal page
  scroll, the chapter rail is horizontal, and footer columns stack.
- Enable reduced motion in the operating system and reload: loops stop,
  counters show final values, jumps are instant, and all content remains
  reachable. Check every duration against section 8A with a stopwatch or
  the browser animation inspector; no value may drift from the table.
