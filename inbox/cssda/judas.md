---
title: Turncoat
sourceUrl: https://www.judas.rocks/
siteType: Agency & Studio
author: agot
tags: creative agency, dark, webgl wordmark, image trail, editorial serif
---

# Turncoat

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page homepage for a fictional creative advertising agency. Every
duration, easing curve, colour and breakpoint below was measured from the
reference implementation's served code, its custom JavaScript modules and
its rendered animation events, then re-skinned with an invented brand,
invented clients and invented copy. Where a behaviour could not be
observed, the specification says so explicitly instead of inventing a
value. No live-browser observation was available for this capture, so
states are described from code and labelled by source in the motion
table.

## Goal

Build one long scrolling homepage for "Turncoat", a fictional independent
creative agency with a mischievous, story-flipping personality. The page
is near-black with warm off-white type, one signal-red accent, a large
editorial serif for display lines and a neutral grotesque for interface
text. A numbered loader with stacked black and red exit panels opens the
page. The hero pairs a sticky left column (headline, short manifesto,
live-stream badge, featured project list) with a scrolling right column
of project and news feed cards. Moving the pointer across the hero spawns
a trail of campaign thumbnails. The footer carries a giant wordmark
rendered in WebGL that bulges and scatters around the pointer. A contact
popup form is reachable from the navigation at all times. Smooth
scrolling, masked line reveals and fast 300ms interface transitions carry
the experience.

## Rules

- Fictionalise everything: brand, client names, people, places, figures
  and copy in this document are invented; never substitute a real agency,
  a real client, a real address or a real award.
- Money amounts are written in words (for example "forty units a year"),
  never with currency symbols or currency codes.
- Any email or link shown in the interface uses a reserved example domain
  placed mid-sentence, for example "write to hello@turncoat.example for
  new business" followed by more words, never as the final token of a
  sentence.
- No photographs of real people. Campaign imagery is a labelled
  placeholder panel with a caption describing the intended artwork.
- Hosted video is decorative only: muted, looping, inline, no controls,
  no audio, with a poster frame and a still-image fallback.
- Honour reduced-motion preferences globally: the reference ships no
  reduced-motion rules at all, so the fallback in the motion table is an
  explicit improvement, not a copy.
- Keep every interactive target at least 44px tall on touch layouts.

# Replica Specification

## §1 Palette and type

Ground and surfaces (CSS custom properties, measured):

- True black: #000000 — page ground, navigation bar, loader panel.
- Off-white: #f2f0e6 — primary text on black.
- Signal red: #ed1c24 — loader exit panel, live badge, small accents,
  red text variant.
- Carbon black: #222222 — hairline borders everywhere (navigation bottom
  border, feed card borders, featured project rules).
- Granite grey: #686763 — secondary text, resting featured-project rows,
  dates and tags.
- Pure white: #ffffff — hover state text on featured rows, form fields.
- Supporting greys in the bundle: #131313, #232a21, #efeeec, #f0ece5,
  #fafafa; use them only for subtle panel washes.
- A pale cream #fcf8d8 with olive #5e5515 appears in one badge variant;
  keep it confined to that badge.

Type (measured custom properties):

- Primary family: a neutral grotesque in the style of Neue Montreal,
  Arial fallback. Body 1.125rem, line-height 1.24, weight 400.
- Secondary family: an editorial serif in the style of Editorial New,
  Georgia fallback. All display headings use it.
- Heading scale: h1 4rem/1.1, h2 3rem/1.0, h3 6rem/1.0, h4 4.5rem/1.1
  weight 300, h5 3.5rem/1.1 weight 500, h6 2.75rem/1.1. The oversized
  h3 is the feed-card headline size; do not "fix" the hierarchy.
- Small text 1rem/1.2; extra-small 0.875rem; medium 1.5rem; large
  display lines use the serif at clamp sizes in the hero.
- Global padding token 1rem desktop, 0.875rem small screens; grid gap
  0.9375rem desktop, 1rem small screens.

Named easing tokens (measured, reuse exactly):

- Smooth: cubic-bezier(0.32, 0.72, 0, 1).
- Transform: cubic-bezier(0.59, 1, 0.88, 1.01).
- Bounce cubic: cubic-bezier(0.34, 2.27, 0.64, 1).
- Elastic out: a CSS linear() spring curve peaking at 1.1424 around
  24.48 percent, settling to 1 at 100 percent; reproduce the measured
  stop list (0, 0.5737 at 7.6 percent, 0.8382 at 11.87 percent, 0.9463
  at 14.19 percent, 1.0292 at 16.54 percent, 1.0886 at 18.97 percent,
  1.1258 at 21.53 percent, 1.137 at 22.97 percent, 1.1424 at 24.48
  percent, 1.1423 at 26.1 percent, 1.1366 at 27.86 percent, 1.1165 at
  31.01 percent, 1.0507 at 38.62 percent, 1.0219 at 42.57 percent,
  0.9995 at 46.99 percent, 0.9872 at 51.63 percent, 0.9842 at 58.77
  percent, 1.0011 at 81.26 percent, 1).
- Script easings are GSAP names: power1.inOut, power2.inOut, power3.out,
  power1.out, power1.in, and one literal cubic-bezier(0.8, 0, 0.2, 1)
  for the navigation entrance.

## §2 Loader

Trigger: first visit in a session only; a session-storage flag removes
the loader instantly on repeat visits. Scroll is locked hard during the
loader (body fixed, wheel, touchmove and scroll keys blocked, smooth
scroll stopped).

- Three digit groups (hundreds, tens, units style columns of stacked
  numerals; the third group is cloned ten times in script) scroll upward
  inside masked, one-line-high windows. Each column translates from
  yPercent 0 to negative ((count minus 1) divided by count times 100)
  percent over 4000ms, ease power1.inOut (JS literal, timeline default).
- Numeral opacity is computed per frame from distance to the column
  centre: 1 at centre falling linearly to 0.2 at half a line away.
- Loader illustrations fade autoAlpha 0 to 1, 600ms each, stagger 100ms
  from random order, starting at time 0 (JS literal).
- Exit: three stacked full-screen panels slide up in sequence —
  content wrapper, then black panel at plus 200ms, then red panel at
  plus 400ms; each yPercent 0 to -100, 600ms, ease power2.inOut
  (JS literal). Total loader life is roughly five seconds; a separate
  2000ms timer adds a hidden class as a safety net.
- On complete: loader removed from the DOM, scroll unlocked, scroll
  triggers refreshed, and the entrance choreography of §4 starts.
- Fallback: with reduced motion, skip the loader entirely and show the
  page; never lock scroll.

## §3 Navigation and contact popup

- Fixed top bar, height 3.125rem, black, 1px carbon bottom border.
  Left: wordmark link. Centre/right: four text links (Home, Work,
  About us, Turncoat FM) each in a wrapper whose colour transitions
  300ms (CSS measured). Right: a "Book a Turncoat" button using the
  clip-triangle button of §7, plus Menu/Close text swap on small
  screens.
- Entrance after the loader: bar translates yPercent -100 to 0, 600ms,
  ease cubic-bezier(0.8, 0, 0.2, 1) (JS literal). Before that it is held
  at opacity 0.
- Contact popup: full overlay panel with a mailto line ("Mail to
  Turncoat Rocks" style heading with the address shown in parentheses),
  From and Subject fields and a SEND submit button. Form inputs
  transition border-color 300ms; the submit button transitions colour
  and background-color 300ms (CSS measured). Success and error messages
  exist in markup ("Thank you, your submission has been received" and an
  oops variant); their show/hide timing was not observed — use a 300ms
  opacity fade and label it unobserved in code comments.
- The popup open/close animation itself was not captured in CSS or
  script literals (it is driven by the site builder's interaction
  engine); implement a 450ms clip or translate reveal with the smooth
  easing and mark it as an approximation, not a measured value.

## §4 Hero: sticky left column and featured projects

Layout: two columns on desktop. The left column is sticky, padded top
4.625rem, bottom 1rem, with 4rem row gaps; the right column scrolls
past it. A full-bleed trick (negative left margin balanced by equal
left padding) lets row borders bleed to the viewport edge; reproduce
the visual result with full-width borders rather than the literal hack
if cleaner.

Left column content, in order:

- H1 in the editorial serif: "Turncoat. The story flips here." Split
  into masked lines that rise yPercent 110 to 0, 850ms per line,
  stagger 200ms, ease power3.out, triggered when the element top hits
  95 percent of the viewport, once only (JS literal defaults; per
  element overrides exist via data attributes).
- Manifesto line: "Turncoat is a creative agency turning bold ideas
  into effective results." Word-level variant available: 600ms per
  word, stagger 60ms; character variant: 400ms, stagger 10ms.
- Live badge: "We are live — watch us" with a red dot and a small
  thumbnail; opens a live-stream popup (timing unobserved, reuse the
  contact popup treatment).
- "Our feed / Explore" and "About us / Get to know us" link rows with
  arrow icons. Arrow nudges x 0 to 0.3rem on hover, 300ms power1.inOut,
  returns on leave; on touch, pointerdown nudges in 180ms power1.out
  and pointerup returns in 180ms power1.in (JS literal).
- Featured projects list: three rows. Each row shows "Featured
  project", a serif title, one sentence of description, "More info"
  and "Explore". Resting colour granite grey; hover turns text white
  and border carbon, colour 250ms, border-color 300ms (CSS measured).
  Invented examples: "The Drinkable Anthem" (national pride turned into
  a hydration message), "Race Against the Clock" (a time change turned
  into workout time), "People to People" (a lender rebuilding trust
  with humanity). A progress-style line under each row animates width
  0 to 100 percent, 1000ms power1.inOut, on entrance (JS literal);
  a full-viewport-width variant scales scaleX 0 to 1, 1000ms, origin
  left.

Entrance choreography after the loader (all JS literal): elements
marked opacity-bottom start yPercent 50, opacity 0 and settle to 0 and
1 over 600ms power1.inOut; opacity-top elements start yPercent 100,
autoAlpha 0 and settle over 850ms power3.out with optional per-element
delay, scroll-triggered at "clamp(top 90 percent)", once; cards fade
opacity 0 to 1, 600ms power1.inOut; vertical lines grow scaleY 0 to 1,
1200ms power1.inOut, origin top. A 6000ms safety timer starts the
choreography if the loader never reports inactive.

## §5 Image trail

Trigger: pointer movement inside the hero wrapper, desktop only
(minimum width 992px), active only while the wrapper intersects the
viewport (scroll trigger start "top bottom", end "bottom top").

- A pool of twenty thumbnail items (cloned from ten base items) sits
  absolutely positioned, pointer-events none, initial autoAlpha 0,
  scale 0.6.
- Pointer position is smoothed with lerp factor 0.14 per move event.
  When the pointer has travelled more than 80px from the last spawn,
  the next free item spawns at the smoothed position: autoAlpha snaps
  to 1, scale to 1, then it drifts toward the pointer plus inertia
  0.32 of the delta over 1200ms ease power1.inOut; at 500ms it begins
  fading autoAlpha to 0 and scale to 0.4 over 1000ms, then returns to
  the pool. Z-index increments per spawn, resetting after 5000.
- Leaving the wrapper fades every item out over 500ms power1.inOut.
- Below 992px the trail becomes an auto-playing loop: centred items
  scale 0 to 1 to 0 one at a time, no overlap, infinite repeat
  (appear duration and hold are parameters in code; exact mobile
  values were in a commented example only — use 300ms appear, 60ms
  hold, 100ms gap, power1.inOut, and label as approximate).
- Reduced motion: disable the trail completely; show one static
  thumbnail collage instead.

## §6 Right column: project feature and news feed

- A featured project panel with title, tags and a muted hosted-video
  loop clipped to its first five seconds: on timeupdate at or past
  five seconds it seeks back to zero; muted autoplay on load (JS
  literal). Video container fades via opacity 300ms linear on its
  button, placeholder, interface and dark overlay layers (CSS
  measured, four layers). No video element exists in the served HTML;
  the embed is injected, so ship a labelled placeholder panel with a
  play glyph if no video asset is provided.
- News feed: twenty-four cards in the reference markup. Each card is a
  link with a bordered frame (1px carbon), an image wrapper, a serif
  headline, a category line and a date. Hover scales the image 1 to
  1.1 over 300ms power1.inOut, origin centre, and back on leave,
  killing prior tweens (JS literal). Invent all headlines: campaign
  launches, award notes, team news; dates in day/month/year numeric
  form. Some cards are conditionally hidden in the reference; keep all
  visible in the replica.
- Related-project rows elsewhere in the bundle indent padding-left over
  650ms cubic-bezier(0.645, 0.045, 0.355, 1) with colour 300ms (CSS
  measured); reuse for any list row hover indent. A grid hover variant
  doubles left and right padding over 300ms power2.inOut (JS literal).
- Slider arrows (present in CSS, used on inner pages): opacity and
  colour 250ms; tab buttons colour 300ms; project link buttons colour
  300ms; cookie banner opacity 500ms (all CSS measured). Include the
  cookie banner with Accept and Decline buttons fading in at 500ms.

## §7 Clip-triangle button

The signature button, used twenty-seven times: a label with a small
triangle clip accent.

- Resting: colour transitions 250ms ease (CSS measured).
- Inner layers (background, icon, text) translate and clip-path over
  450ms with the smooth easing cubic-bezier(0.32, 0.72, 0, 1); the
  background layer scales over 150ms with the transform easing
  cubic-bezier(0.59, 1, 0.88, 1.01).
- Hover/focus-visible: background scale 150ms transform easing, then
  transform 350ms with 150ms delay and the bounce easing
  cubic-bezier(0.34, 2.27, 0.64, 1) — a deliberate overshoot.
- One variant transitions transform 450ms with the elastic linear()
  spring of §1.
- Directional hover tiles elsewhere scale transform 500ms
  cubic-bezier(0.16, 1, 0.3, 1) (CSS measured); reuse for card tiles.
- Footer page links and social links transition colour 300ms; the big
  "Let's talk" footer link transitions colour 250ms (CSS measured).

## §8 Footer and WebGL wordmark

- Footer padding top 7.125rem, bottom 1rem (3rem at tablet, 1rem at
  phone). Content: copyright line "TURNCOAT (c) 2026 / Creative
  Agency", an invented street address in an invented city, a contact
  line reading "write to hello@turncoat.example for new business"
  mid-sentence, the giant "Let's talk" link, menu links (Home, Work,
  About us, Turncoat FM), Privacy and Cookies policy links, a
  "Designed by" credit to an invented studio, and social links
  (Instagram, LinkedIn, Facebook) separated by commas that are
  script-managed.
- The wordmark is fitted to its container width in script: set at
  100px, measure scroll width, rescale font-size by the ratio, refit
  on resize via ResizeObserver (JS literal). The current year is
  injected by script.
- WebGL layer: the wordmark is drawn to a canvas at fixed render scale
  1.5, logo width 0.9646 of container, centre at 0.4847 of container
  height, aspect 1377/203. Desktop only (minimum width 992px); below
  that, a static logo. Two shader passes follow the pointer:
  (1) a stochastic scatter ("diffuse") pass, amount 0.5, twenty-four
  samples, cubic ease-in-out falloff within a radius factor of the
  pointer; (2) a bulge pass on a 500-segment mesh, amount 0.5, scale
  0.5, skew 0.28, luminance lift 1.0, light intensity 0.12, displacing
  vertices toward the pointer with simple diffuse lighting and a grain
  term. Grain animation speed 0.5; rendering continues for 400ms after
  the last pointer move, then idles (all JS literal shader settings).
- Fallback: no WebGL or reduced motion means the static fitted
  wordmark, identical layout, no canvas.

## §8A Motion Table

| # | Movement | Trigger | From → To | Duration / delay / stagger | Easing | Source |
|---|----------|---------|-----------|----------------------------|--------|--------|
| 1 | Loader digit columns | first visit | yPercent 0 → -((n-1)/n×100), opacity 1→0.2 by distance | 4000ms | power1.inOut | JS literal |
| 2 | Loader illustrations | loader start | autoAlpha 0 → 1 | 600ms, stagger 100ms random | power1.inOut | JS literal |
| 3 | Loader exit panels ×3 | timeline end | yPercent 0 → -100 | 600ms, offsets 0/200/400ms | power2.inOut | JS literal |
| 4 | Navigation entrance | loader done | yPercent -100 → 0 | 600ms | cubic-bezier(0.8,0,0.2,1) | JS literal |
| 5 | Masked line reveal | scroll, top 95% | yPercent 110 → 0 | 850ms, stagger 200ms | power3.out | JS literal |
| 6 | Word / char reveal variants | scroll | yPercent 110 → 0 | 600ms/60ms, 400ms/10ms | power3.out | JS literal |
| 7 | Opacity-top reveal | scroll, clamp(top 90%) | yPercent 100, alpha 0 → 0, 1 | 850ms + per-element delay | power3.out | JS literal |
| 8 | Opacity-bottom settle | loader done | yPercent 50, opacity 0 → 0, 1 | 600ms | power1.inOut | JS literal |
| 9 | Rule lines grow | loader done | width 0 → 100% / scaleX 0 → 1 | 1000ms | power1.inOut | JS literal |
| 10 | Vertical lines grow | loader done | scaleY 0 → 1 | 1200ms | power1.inOut | JS literal |
| 11 | Cards fade | loader done | opacity 0 → 1 | 600ms | power1.inOut | JS literal |
| 12 | Image trail spawn drift | pointer travel > 80px | scale 0.6→1, drift with inertia 0.32 | 1200ms move, fade at 500ms over 1000ms to scale 0.4 | power1.inOut, lerp 0.14 | JS literal |
| 13 | Trail clear on leave | wrapper exits viewport | autoAlpha → 0, scale → 0.4 | 500ms | power1.inOut | JS literal |
| 14 | Feed image hover | hover | scale 1 → 1.1 → 1 | 300ms | power1.inOut | JS literal |
| 15 | Arrow nudge | hover / touch | x 0 → 0.3rem | 300ms hover, 180ms touch | power1.inOut / out / in | JS literal |
| 16 | Grid row padding hover | hover | padding ×2 | 300ms | power2.inOut | JS literal |
| 17 | Featured row hover | hover | granite → white, border → carbon | colour 250ms, border 300ms | ease (default) | CSS measured |
| 18 | Clip-triangle button layers | hover/focus | translate + clip-path, bg scale | 450ms layers, 150ms scale, 350ms after 150ms delay | smooth / transform / bounce cubic | CSS measured |
| 19 | Button elastic variant | hover | transform | 450ms | linear() spring, peak 1.1424 | CSS measured |
| 20 | Directional tile | hover | transform | 500ms | cubic-bezier(0.16,1,0.3,1) | CSS measured |
| 21 | Related row indent | hover | padding-left grows | 650ms, colour 300ms | cubic-bezier(0.645,0.045,0.355,1) | CSS measured |
| 22 | Video layers fade | play state | opacity | 300ms | linear | CSS measured |
| 23 | Form input / submit | focus/hover | border-color, colour, background | 300ms | ease (default) | CSS measured |
| 24 | Cookie banner | load | opacity | 500ms | ease (default) | CSS measured |
| 25 | Slider arrows / tabs | hover | opacity, colour | 250ms / 300ms | ease (default) | CSS measured |
| 26 | WebGL wordmark bulge + scatter | pointer move, ≥992px | shader displacement | continuous, 400ms tail | cubic ease-in-out falloff in shader | JS literal |
| 27 | Consent spinner (third-party) | load | rotate / dash | 2000ms / 1500ms, delay 250ms | linear | CDP rendered |
| 28 | Contact popup open/close | click | overlay reveal | not captured — use 450ms | smooth cubic (assumed) | unobserved |
| 29 | Mobile menu open/close | tap | panel reveal | not captured — use 450ms | smooth cubic (assumed) | unobserved |

Library notes: the reference loads GSAP 3.15 with ScrollTrigger, Flip
and SplitText, a slider bundle, a smooth-scroll library (Lenis 1.0.42,
driven from the GSAP ticker, scroll events forwarded to ScrollTrigger),
jQuery, and CMS filter/load helpers. Free alternatives: GSAP core and
ScrollTrigger are free; SplitText can be replaced by a hand-rolled line
splitter with masked wrappers; Flip is not needed on the homepage;
Lenis is free and open source; the slider can be a native scroll-snap
row. Reduced motion: skip loader, trail, WebGL and split reveals;
content appears in final state; transitions collapse to opacity-only
at most 150ms.

Capture honesty: CDP rendered capture returned only the two third-party
consent-spinner animations (row 27) plus a mobile pass (390px wide, no
horizontal overflow, h1 32px); the loader and GSAP choreography did not
surface as CSS/WAAPI events because they are script-driven transforms.
CSS census: 44 transition declarations, 4 animation declarations, 2
keyframes (both library spinners), zero reduced-motion blocks.
Breakpoints measured: 991px, 767px, 479px, plus hover/pointer media
queries. Source maps: only the slider bundle ships one.

## Responsive

- 991px and below: single column. The sticky left column stacks above
  the feed; a mobile toggle swaps between the intro column and the
  project/feed column (tap "Our feed" hides the left column, shows the
  feed, scrolls to top; a back control reverses it — JS literal, no
  animation). Featured rows turn white text with zero side padding.
  Image trail switches to the auto-playing loop; WebGL wordmark
  becomes static. Navigation links collapse behind Menu/Close.
- 767px and below: footer bottom padding 3rem then 1rem at 479px;
  feed cards full width; display serif sizes step down (mobile h1
  measured 32px in the CDP pass).
- 479px and below: global padding 0.875rem, grid gap 1rem, extra-small
  text variant for meta lines.
- Hover-only effects (trail, image zoom, arrow nudge) must have touch
  equivalents or be inert on coarse pointers; the reference gates them
  with hover/pointer media queries — keep that gating.

## What does not exist

- No video element, canvas element or audio in the served homepage
  HTML; video is an injected hosted embed and the wordmark canvas is
  script-created.
- No reduced-motion support in the reference at all.
- No dark/light theme toggle; the page is always near-black.
- No search, no language switcher, no breadcrumbs, no pagination on the
  homepage feed.
- No prices, no shop, no client logos wall on the homepage (clients
  appear only inside feed headlines, which are fictionalised here).
- No scroll progress bar and no back-to-top button.

## Build

Single static page, semantic landmarks (header nav, main, footer),
custom properties for the palette and easing tokens of §1, GSAP +
ScrollTrigger for reveals, Lenis for smooth scroll synced to the GSAP
ticker, hand-rolled masked line splitter, pooled image trail, canvas
WebGL wordmark with static fallback, session-gated loader. All imagery
is labelled placeholder panels with captions; the wordmark is text or
inline SVG, never a traced copy of a real logo. Keep the loader under
five seconds and skippable by click or keypress (an accessibility
addition the reference lacks).

## Verify

- Loader plays once per session, digits scroll with centre-weighted
  opacity, three panels exit at 0/200/400ms offsets, scroll unlocks.
- Navigation slides down 600ms after the loader; links transition
  colour 300ms; contact popup opens with From/Subject/SEND and shows
  success and error states.
- Hero lines rise masked at 850ms with 200ms stagger; featured rows
  turn from granite to white on hover; arrows nudge 0.3rem.
- Pointer trail spawns thumbnails every 80px of travel on desktop,
  drifts and fades as specified, and is absent with reduced motion.
- Feed images scale to 1.1 on hover in 300ms; the video loop restarts
  at five seconds; cookie banner fades in over 500ms.
- Footer wordmark fits container width at every resize and bulges
  around the pointer on desktop; static below 992px.
- At 390px wide there is no horizontal overflow and the mobile feed
  toggle works; keyboard focus is visible on every link and button.
