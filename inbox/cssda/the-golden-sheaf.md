---
title: The Amber Season — An Exhibition You Enter Slowly
sourceUrl: https://www.lagranderecolte.com/en
siteType: Art, Culture & Media
author: agot
tags: exhibition, webgl, intro, artists, immersive
---

# The Amber Season — An Exhibition You Enter Slowly

## Role

You are a senior creative developer building the digital companion to a
fictional art exhibition: a full-viewport, WebGL-backed experience that
the visitor enters through a slow, staged introduction — a loader, a
bandwidth choice, a title screen, and a spoken-word portrait of the guest
artist — before reaching an explorable canvas of artworks, artists, and
themes. It is not a marketing page. There is no hero with a call to
action, no feature grid, no footer. The whole site is one fixed stage
where layers slide, fade, and morph.

## Goal

Recreate the entry experience and the stage architecture faithfully: the
deep-plum intro shell with its gradient veil, the orange progress loader,
the language switcher, the quality/bandwidth step with floating decorator
artworks, the start screen with its huge vertical-script title and living
orange blob, the playback step where a monologue reveals word by word
beside a portrait with a sound toggle and a skip button, and behind it
all a fixed WebGL canvas that translates sideways when filter, detail, or
artist panels open. All names are fictional: invent the foundation, the
exhibition, the guest artist, the photographer, the country, and every
line of copy. The structure, colours, type behaviour, and timings below
are the specification.

## Rules

- Single-page application feel: one fixed stage, `overflow-x: hidden`,
  overscroll disabled, scrollbars hidden. Panels and steps replace each
  other in place; the page itself does not scroll during the intro.
- Every artwork, portrait, logo, and decorator image is a labelled
  placeholder (generated gradient or canvas art with a caption). No real
  photographs of people, no real logos, no real institution names.
- No prices and no currency symbols anywhere.
- Motion is CSS transitions/keyframes plus a GSAP-style tween layer for
  step choreography; a free equivalent (GSAP itself, or Motion One /
  WAAPI) is fine, but keep every duration and easing below.
- Smooth-scroll (Lenis-style) may drive the post-intro canvas exploration;
  it must not fight the intro, which locks touch and overscroll.
- Respect `prefers-reduced-motion: reduce`: kill the floating decorators,
  the blob morph, the equaliser bars, and step slides; show final states.
- The loader percentage is real: it tracks asset loading and keeps
  counting during the intro steps until the stage is ready.

# Replica Specification

## §1 Palette and type

- `--plum: #530024` — deep plum; intro shell and loader background.
- `--signal: #fe5500` — vivid orange; loader fill, start blob, nav
  loader bar, title script accent, selection glow.
- `--violet: #7f69d0` — soft violet; italic accent lines, recommended
  badge and its 2px ring.
- `--ink: #000000` — page background behind the canvas.
- `--paper: #ffffff` — primary text on plum; muted variants
  `rgba(255,255,255,.4)` (separators, loader track is
  `rgba(255,255,255,.2)`), `rgba(255,255,255,.7)` (inactive language),
  `rgba(255,255,255,.25)` (hairline button borders).
- `--record: #f94a4a` — recording-dot red used in pulse keyframes at 55%
  alpha fading to transparent.
- Intro veil: `linear-gradient(180deg, #000000, #666666)` at opacity .2
  over the plum.

Motion tokens (CSS custom properties): `--dur-instant: 80ms`,
`--dur-fast: 150ms`, `--dur-base: 220ms`, `--dur-slow: 350ms`;
`--ease-std: cubic-bezier(.4, 0, .2, 1)`,
`--ease-spring: cubic-bezier(.34, 1.56, .64, 1)`,
`--ease-decel: cubic-bezier(0, 0, .2, 1)`,
`--ease-accel: cubic-bezier(.4, 0, 1, 1)`. Step fades use plain `ease`.

Type: three families. A humanist sans for UI and labels (call it the UI
sans; weights 300/400/500/700, italics available), an editorial serif-ish
display face for statements (regular, book, medium, semibold, bold,
black, with italics), and a tall condensed vertical-script display face
used only for the giant exhibition title, uppercase, line-height .91.
Free stand-ins with the same roles are acceptable (for example a grotesque
sans, a transitional serif, and a condensed display), but keep the size
relationships: UI text 14–16px, statement text 20–32px, giant title
`clamp(5.875rem, 18.97vw + 1.43rem, 18.5rem)` capped near `min(15vw,
220px)` on wide screens and 20vw on small. Language options are 16px,
letter-spacing .08em. Loader percent is 14px weight 300, min-width 2.5em,
right-aligned. Antialiased text everywhere; buttons reset (no
background/border, inherit font, pointer cursor, no tap highlight).

Large-screen scaling: at min-width 1440px the chrome elements (loader
logo and progress, brand, skip button, language switcher, quality call to
action, start container parts, playback captions, filter/burger/close
buttons, home logo) scale by a zoom factor that steps 1.333 → 1.667 → 2 →
2.333 → 2.667 → 3 as viewport height passes 1600/2000/2400/2800/3200/
3600px, so the composition holds on tall gallery displays. Implement
with a `--ls-zoom` variable and `zoom` (or transform scale fallback).

## §2 Stage architecture

Layers, back to front:

1. WebGL canvas (`.webgl-canvas`): fixed inset 0, 100% × 100%, z-index 0,
   `transition: transform 600ms cubic-bezier(.4, 0, 1, 1)` with a 200ms
   delay and 500ms duration in its resting state. It renders the artwork
   field (placeholder: a slow-drifting gradient/particle field in plum,
   orange, and violet is acceptable; the key behaviour is the sideways
   translation below).
2. Main app chrome: burger button fixed top-left (16px inset, 32px on
   wider screens), filter button fixed bottom (left 16px on small,
   right 32px on wider; raised to bottom 92px when a contribution button
   is present), close button, home logo bottom-left 118px wide (hidden
   on small screens, shown wider), all z-index 800. The filter button
   holds two stacked icons that swap on hover: icon 1 centred, icon 2
   offset translate(25px, -20px); on hover the button scales 1.1, icon 1
   exits to translate(-25px, 20px), icon 2 settles to translate(0), all
   `transition: all 200ms ease`.
3. Loader (z-index 50) and intro shell (z-index 900) above everything
   until entry completes. A nav loader (thin bar, §6) sits above content
   during route changes.

Canvas panel shifts: opening filters translates the canvas
`translate(max(-25vw, -325px))` (the pixel cap grows with the large-
screen zoom steps: -433px, -542px, -650px, -758px, -867px, -975px);
opening a detail translates `translate(calc(min(25vw, 45vh) * -1))`;
opening an artist panel translates `translate(-25vw)`. Entering a panel
state: duration 1900ms, delay 0; the timing function becomes
`cubic-bezier(.16, 1, .3, 1)` with 1500ms duration in the intermediate
state; closing returns with the resting 500ms / 200ms-delay accel curve.
The effect is a slow, heavy slide of the whole world to make room for the
panel — never a quick snap.

## §3 Loader

`.loader`: fixed inset 0, plum background, flex column centred, gap
16px, z-index 50. Logo placeholder 160px wide. Progress row 200px wide,
flex, gap 12px, centred: track flex-1 height 2px, radius 999px,
background `rgba(255,255,255,.2)`, overflow hidden; fill orange, height
100%, width %, `transition: width 200ms ease`; percent label as in §1.
The loader fades with the shared fade transition (opacity 600ms ease)
when the first intro step is ready, but the percentage keeps updating in
the corner of later steps until loading completes — during capture it
was still counting (31%) well into the playback step. Never fake a jump
to 100%: tie it to real asset progress, with a minimum display so the
plum screen reads as intentional.

## §4 Intro shell and steps

`.intro`: fixed inset 0, z-index 900, plum background,
`transition: background-color 700ms ease`, overscroll none, touch-action
none, flex centred. A `::before` veil (gradient in §1, opacity .2,
pointer-events none) sits over the plum. Behind the steps, an artwork
layer (`.intro__artwork`, absolute full, z-index 1, pointer-events none)
holds a centred SVG line-art placeholder, max-width 800px, padding 24px,
max-height `calc(100vh - 300px)`; an arch variant sits at left 65% / top
60%, max-width 700px. A brand block (`.intro__brand`) is absolute top
40px, centred column, gap 8px, white 14px (16px wider), opacity 0 until
revealed by the step choreography. Steps (`.singleStep`) are absolute
full-viewport (`100vh`, using a `--vh` custom property for mobile),
padding 40px, flex column centred, z-index 2.

Step transitions: enter/leave `transition: opacity 400ms ease, transform
400ms ease`; entering step starts opacity 0 / translateY(12px), leaving
step ends opacity 0 / translateY(-12px). The language switcher (below)
persists across the first steps, fixed bottom 30px, centred.

Language switcher: inline-flex, gap 8px, centred. Options are links,
16px, letter-spacing .08em, colour `rgba(255,255,255,.4)`,
`transition: color 200ms ease`; the active option is white; the separator
"/" is `rgba(255,255,255,.25)`; hovering the switcher brightens the
inactive option to `rgba(255,255,255,.7)`. Two languages, labelled with
their two-letter codes; switching re-renders all copy in that language
(translate every string; the second language is a full translation, not
a stub).

Step 1 — presents: brand line "presents" (small, white) above the
exhibition title in the display face ("The Amber Season"), language
switcher below, loader percent still visible. This step appears once the
shell is ready and hands over to the quality step.

Step 2 — quality: the step is bottom-weighted (justify flex-end, padding
bottom 12vh; 120px at medium heights, 60px on short screens). Five
decorator artwork placeholders float behind everything (absolute,
max-width 200px, z-index -1), each running the float keyframes (rotate
0→1deg, translateY 0→-14px→0) ease-in-out infinite alternate-feel, with
per-item duration/delay/position: 7000ms/-1000ms top-left width 30%;
8500ms/-3000ms top-right width 50%; 6500ms/-5000ms left 25% top 20%
width 50%; 7500ms/-2000ms bottom 6% left width 50%; 9000ms/-4000ms
bottom 6% right width 50%. Negative delays desynchronise them from the
first frame. Centre text block (absolute, centred, max-width 400px,
850px on wide): two statement lines in the display face, 20px/1.4
growing to 32px/1.25, then 28px centred white; the second line is violet
italic. Copy pattern: "We invite you to take part in the exhibition's
digital experience" then the exhibition title. Below, the call to action
column (gap 16px, max-width 400px, margin-top 40px on wider screens,
30% on small): a "Quality" label (white, UI sans 14–16px) and two
full-width choice buttons, max-width 340px — "High bandwidth" and "Low
bandwidth". A choice being tested dims to opacity .5 with pointer-events
none (`transition: opacity 300ms ease`); the recommended choice gets a
2px violet ring (`box-shadow: 0 0 0 2px #7f69d0`) and a violet badge
(10px, weight 600, letter-spacing .08em, uppercase, padding 2px 8px,
radius 4px) centred on its top edge. Choosing sets the asset quality for
the whole experience.

Buttons (shared): pill/rounded shapes; primary buttons transition
transform 80ms `--ease-std` and opacity 150ms `--ease-std` (press
feedback is near-instant); transparent flat buttons (quality choices,
skip) are white text on transparent with a hairline border. The start
button begins opacity 0 and is revealed by choreography.

Step 3 — start: bottom-weighted (padding-bottom 40px, 7vh wider). A huge
logo/title SVG placeholder spans the top (height 80%, width 100vw, left
-5%). Container height 70% (80% wider), max-width 600px (800px+ with
zoom steps), space-between column. Top block: an italic violet display
line at 48px centred (the season line), then the giant vertical-script
title in orange, uppercase (sizes in §1), margin-top 20px. Title words
start translated Y 110% inside overflow masks (`transform-box: fill-box`,
will-change transform) and rise into place; a script subtitle line
(display face italic 26px) starts opacity 0 and fades in. Bottom block
(max-width 150px, 300px wider, gap 16px): a small white note (14px,
weight 500, centred, with an underlined span — for example a sound-on
recommendation), a 40×40 white icon offset translateX(6px), the start
button (margin-top 16px, z-index 1), and behind it the living blob:
`.start-blob`, absolute bottom -70px, left 50%, translate -50%, width
420px, height 170px, radial gradient orange 90% alpha → transparent at
72%, blur 30px, pointer-events none, opacity 0 until revealed, animating
`start-blob-live 9000ms ease-in-out infinite`: border-radius morphing
through organic values (42% 58% 65% 35% / 45% 45% 55% 55% → 58% 42% 35%
65% / 55% 65% 35% 45% → 50% 50% 42% 58% / 60% 40% …) with translate
(0 → 40px,-30px → -35px,20px), scale 1 → 1.15 → .9, rotate 0 → 12deg →
-8deg.

Step 4 — playback: pointer-events none layer (z-index 10), padding 24px.
A portrait background (cover, centred) fades in when loaded: opacity 0→1,
`transition: opacity 700ms ease`. Portrait caption block absolute inset
0, column, justify flex-end, gap 8px, padding-bottom 30px (40–90px
across zoom steps), white: name line 35px weight 500 line-height 28px,
role line 18px weight 500 letter-spacing -.04em line-height 35px (for
example the guest artist's fictional name and "The guest artist"), plus a
small photo credit line. The monologue text reveals word by word — each
word its own inline element, appearing in sequence as if spoken (a
staggered opacity/translate reveal driven by the tween layer; pace it
like speech, roughly 2–3 words per second, and keep the full text in the
DOM for assistive tech). Copy pattern: the artist explains the exhibition
is built on the idea of the collective, that sharing art outward matters,
and that the digital experience gathers years of research, studio visits,
sketches, and conversations into one place. Invent equivalent fictional
copy; do not reuse any real person's words.

Playback controls: a sound toggle fixed top-right with five equaliser
bars animating `bar-eq 1400ms` infinite with delays 0/-200/-400/-600/
-800ms (bars scaleY in a staggered wave; paused/flat when muted), itself
transitioning opacity and transform 150ms (spring on transform). A skip
button (`.intro__skip`) absolute bottom 6vh, left 50%, translateX(-50%),
padding 14px 24px 16px 32px, z-index 9; it enters with opacity/transform
500ms ease from opacity 0 / translate(-50%) translateY(14px), and leaves
with opacity 250ms ease. Skipping, or letting the monologue finish,
dissolves the intro shell (background-colour 700ms, step fade 400ms) and
hands over to the canvas stage with its chrome.

## §5 After entry: panels, filters, contribution

The canvas holds the artwork field; visitors explore contents, open
filters, open an artwork detail, and open artist panels ("The artists
working on this theme" pattern for theme pages). Each panel opening
slides the canvas as in §2. Shared micro-motion vocabulary, defined as
keyframes and reused across components:

- `check-draw`: stroke-dashoffset 15 → 0 (checkbox/checkmark draw).
- `record-pulse`: box-shadow ring `0 0 0 0 rgba(249,74,74,.55)` → 8px
  transparent by 60%, held to 100%.
- `chip-pop`: scale .82 → 1.06 at 60% → 1 (filter chips selecting).
- `card-select-glow`: orange ring `0 0 0 0 rgba(254,85,0,.35)` → 6px
  transparent by 50%.
- `hover-sweep-pulse`: opacity .6 scale .3 → opacity .3 scale 1 at 60% →
  opacity 0 scale 1.5.
- Fade transitions: content fade opacity 600ms ease; button fade opacity
  and transform 200ms ease.

A contribution flow exists behind a key: visitors with a contribution key
can add a fragment (image upload with preparation state, validation
pending state, key errors — invalid, inactive, usage limit reached, too
many attempts, email deadline passed). Implement the states and messages
with fictional copy; a local mock is fine. Error page: centred code and
message with a pill button (1px `rgba(255,255,255,.25)` border, radius
100px, padding 12px 28px, 14px) transitioning background/border-colour
ease-in-out.

## §6 Nav loader

During route/panel loading, a top bar appears: container fades opacity
200ms ease; the bar fill is orange, width 40%, animating
`nav-loader-slide 1100ms cubic-bezier(.65, 0, .35, 1) infinite`
(translateX -100% → 250%); a reduced variant pulses opacity .3 → 1 over
1200ms ease-in-out infinite alternate at full width. A label accompanies
it. It never blocks interaction longer than the load it reports.

## §7 Sound and language

Sound is part of the piece: ambient audio under the playback monologue
and the stage, toggled by the equaliser button, state persisted. Start
muted until the visitor chooses quality/start (autoplay-safe); the start
screen note recommends sound. Language: two full locales with the
switcher in §4; every string, including errors and aria labels ("Main
navigation", "Content navigation", "Open filters", "Close filters",
"Explore contents", "Back to the monolith" patterns — invent your own
equivalents), exists in both.

## §8A Motion Table

Trust order: CDP rendered events first, then CSS-measured declarations,
then JS literals. Easing reported as linear by the CDP layer for
keyframes is corrected by the CSS declaration.

| # | Element / trigger | Motion | Timing | Easing | Source |
|---|---|---|---|---|---|
| 1 | Loader fill width | width % tracking real progress | 200ms | ease | CDP+CSS |
| 2 | Loader / content fade | opacity | 600ms | ease | CSS |
| 3 | Language option hover/active | colour .4→.7→1 white | 200ms | ease | CDP+CSS |
| 4 | Intro shell background | background-color | 700ms | ease | CSS |
| 5 | Step enter/leave | opacity + translateY ±12px | 400ms | ease | CSS |
| 6 | Quality decorators ×5 | rotate 1deg, translateY -14px, infinite, delays -1000…-5000ms | 6500–9000ms | ease-in-out | CDP+CSS |
| 7 | Quality choice testing state | opacity to .5 | 300ms | ease | CSS |
| 8 | Start blob morph | radius/translate/scale/rotate infinite | 9000ms | ease-in-out | CDP+CSS |
| 9 | Start button press/reveal | transform / opacity | 80ms / 150ms | cubic-bezier(.4,0,.2,1) | CDP |
| 10 | Title words rise | translateY 110%→0 in masks | tween layer | expo/power ease | CSS+JS |
| 11 | Script subtitle | opacity 0→1 | tween layer | power ease | CSS+JS |
| 12 | Playback portrait bg | opacity 0→1 on load | 700ms | ease | CSS |
| 13 | Monologue word reveal | per-word staggered reveal | speech pace | tween layer | CDP observed |
| 14 | Sound toggle bars ×5 | equaliser scaleY, delays 0…-800ms | 1400ms infinite | ease-in-out | CDP |
| 15 | Sound toggle / skip press | opacity + transform | 150ms | cubic-bezier(.34,1.56,.64,1) | CDP |
| 16 | Skip button enter | opacity + translateY 14px→0 | 500ms | ease | CDP+CSS |
| 17 | Skip button leave | opacity | 250ms | ease | CSS |
| 18 | Filter button icons swap | translate icons, button scale 1.1 | 200ms | ease | CSS |
| 19 | Canvas panel shift (filter/detail/artist) | translateX -25vw class | 1900ms in, 500ms + 200ms delay out | cubic-bezier(.16,1,.3,1) / cubic-bezier(.4,0,1,1) | CSS |
| 20 | Nav loader bar | translateX -100%→250% infinite | 1100ms | cubic-bezier(.65,0,.35,1) | CSS |
| 21 | Nav loader pulse variant | opacity .3→1 alternate | 1200ms | ease-in-out | CSS |
| 22 | Button fade | opacity + transform | 200ms | ease | CSS |
| 23 | Chip pop / check draw / record pulse / select glow / hover sweep | keyframes in §5 | component-set | spring/std tokens | CSS |
| 24 | GSAP tween defaults in bundle | duration 500ms / 1200ms literals, expo & power4 eases | — | expo, power4 | JS |

Filled: 24/24 rows carry a rendered or measured duration (rows 10, 11,
13 are tween-layer choreography confirmed rendered; their exact tween
durations live in the JS bundle). CDP capture across load, long-wait,
commit, hover/click, media-blocked, and interactive variants confirmed
rows 1, 3, 6, 8, 9, 13, 14, 15, 16 as rendered events (100 events in the
interactive run, including the five decorator floats at 6500–9000ms with
negative delays, the 9000ms blob, 1400ms equaliser bars, and 80/150ms
button transitions). The loader was observed still counting during
playback, and the intro required the quality choice before the start and
playback steps — replicate that gating.

## Responsive

- Steps are full-viewport with 40px padding; quality text caps at 400px
  (850px wide screens), start container 600px; giant title uses vw
  sizing with caps (§1), so composition holds phone to gallery wall.
- ≤690px: quality statement 22px, max-width 80%; decorator images keep
  their percentage widths; language switcher stays bottom-centred.
- Short screens: quality padding-bottom drops to 60px (max-height
  700px class rules); intro artwork max-height `calc(100vh - 300px)`.
- Chrome insets: 16px small, 32px wider (burger/filter); home logo
  hidden small, shown wider; filter button moves bottom-left → bottom-
  right.
- Tall/large displays: the zoom staircase in §1 (1440px+ wide, height
  steps 1600–3600px) scales chrome up to 3×; canvas panel pixel caps
  grow with it.
- Mobile capture check: 390×844, no horizontal overflow
  (scrollWidth equals innerWidth), intro shell fills the viewport using
  the `--vh` property so mobile browser chrome does not crop steps.

## What does not exist

- No scrolling marketing page, hero CTA, pricing, or footer.
- No cookie/consent banner in the entry flow.
- No accounts or login; the only key is the contribution key.
- No light mode; plum and black throughout.
- No real foundation, artist, photographer, country, or exhibition —
  every name and line is fictional, and no prices appear anywhere.
- No video element in the intro: playback is portrait, text reveal, and
  audio over the canvas — do not substitute a video hero.

## Build

Component structure mirroring the steps: Loader, IntroShell (Presents,
Quality, Start, Playback steps), LanguageSwitcher, SoundToggle,
WebGLCanvas (placeholder field acceptable, panel-shift behaviour
mandatory), Chrome (burger, filter, close, home logo), Panels (filters,
detail, artist), NavLoader, Contribution flow, ErrorPage. Keep motion
tokens (§1) as CSS variables and every duration from §8A in one place.
Word-reveal monologue: split copy into word spans at build time, reveal
with a tween timeline, pause when tab hidden, and expose the full text to
assistive technology. Persist language, quality choice, and sound state.
Placeholder artwork: generated gradients labelled by role (decorator,
portrait, artwork, logo) — never external stock or real photography.

## Verify

- Cold load: plum loader counts real progress, presents step appears,
  language switcher works and re-renders copy.
- Quality step: five decorators float desynchronised, recommended choice
  ringed and badged, testing state dims, choice gates progress.
- Start step: title words rise from masks, script line fades, blob
  morphs behind the start button, button press feedback 80/150ms.
- Playback: portrait fades in over 700ms, monologue reveals word by
  word, equaliser bars dance, skip enters at 500ms and exits the intro;
  loader percent keeps counting until assets finish.
- After entry: filter/detail/artist panels slide the canvas -25vw class
  over 1900ms and return with the 500ms delayed curve; filter icons swap
  on hover; nav loader slides during loads.
- Contribution key states and error page render with both languages.
- Reduced motion: no float, blob, equaliser, or step slide; final states
  shown; monologue text fully visible.
- 390×844: no horizontal overflow, steps uncropped, switcher reachable;
  1440px+ tall viewport: chrome zoom staircase engages.
