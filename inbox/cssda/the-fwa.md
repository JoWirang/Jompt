---
title: The Projection Room — One Hundred Posters Brought to Life
sourceUrl: https://thefwa.co.uk/
siteType: Art, Culture & Media
author: agot
tags: cinema, archive, posters, film, dark
---

# The Projection Room — One Hundred Posters Brought to Life

## Role

You are a senior front-end engineer building a single-page, full-viewport
cinema experience: a dark screening room where one hundred celebrated
poster artworks are shown one at a time, full-bleed, and each poster can be
played as a short moving film. Everything happens on one fixed stage with
layered overlays — there is no scrolling page, no navigation bar in the
usual sense, and no footer. Think of a private projection booth, not a
website.

## Goal

Recreate the experience faithfully: an opening-titles intro, a full-bleed
poster stage with film grain and a breathing lamp vignette, minimal mono
chrome (brand, index, sound, fit, next), a circular play ring with a
progress arc, a ranked corner ribbon whose colour encodes the poster's
tier, a per-film title card before playback, an archive index grid with a
magnetic hover field and living, slowly drifting tiles, an about overlay, a
book pre-order interstitial that appears periodically between films, a
hall-of-fame overlay, a completion card for visitors who watch every film,
a hidden "lost poster" easter egg, and a rotate-your-device screen for
portrait phones. All names, posters, artists, places, and copy are
fictional placeholders you invent; the structure, timings, and behaviour
below are the specification.

## Rules

- One HTML page, vanilla CSS and JavaScript (a framework is allowed but
  unnecessary; if you use one, keep every timing and state below identical).
- No external images, fonts from a CDN are allowed only for the two type
  families named in §1; every poster, thumbnail, logo, and film is a
  labelled placeholder (a generated gradient or canvas artwork with the
  poster's fictional title printed on it is ideal). Video placeholders must
  be real `<video>` elements with `playsinline` and `preload="none"`, fed
  by a short generated loop or left poster-only when no clip exists.
- Never use real brand names, real artist names, or real place names from
  any existing site. Invent everything: the archive, the book, the artists,
  the cities.
- No prices and no currency symbols anywhere. The book is "pre-order" only.
- Respect `prefers-reduced-motion: reduce` exactly as specified per effect.
- Keyboard support is mandatory (see §7). Focus must always be visible.
- The stage never scrolls (`overflow: hidden` on html/body); only the
  index, about, and hall overlays scroll internally.

# Replica Specification

## §1 Palette and type

CSS custom properties on `:root`:

- `--stage: #060607` — near-black room, page and overlay background.
- `--bone: #efebe3` — warm off-white primary text.
- `--dim: rgba(239, 235, 227, .52)` — secondary mono text.
- `--faint: rgba(239, 235, 227, .22)` — hairlines, timeline track.
- `--signal: #ff3b2f` — signal red: timeline fill, pre-order link,
  editors'-pick badge, secret-card eyebrow, form error.
- `--frame: clamp(18px, 3vw, 36px)` — the universal inset for chrome,
  timeline, and overlay padding.
- `--ease-out: cubic-bezier(.16, 1, .3, 1)` — the house easing.

Tier colours (ribbon band and index chip share them): ranks 1–19
`#1c1c1e` with bone ink; 20–39 `#1f4a5c`; 40–59 `#3a7089`; 60–79
`#8f1d21`; 80–100 `#ffd200` with `#141414` ink. Tile placeholder
background `#101012`. About overlay background `rgba(6, 6, 7, .94)`.
Pre-order hover red `#ff6a5f`; call-to-action hover background `#ffffff`.

Type: display face "Archivo" (variable width axis, weights 400–700,
`font-stretch` 85–88% on headings), fallback `system-ui, sans-serif`.
Mono face "IBM Plex Mono" 400/500, fallback `monospace`. The `.mono`
utility is 10px, `letter-spacing: .22em`, uppercase, weight 400 — almost
all chrome, labels, and metadata use it. Body text 15px / line-height
1.75 at 82% bone. Buttons inherit font and colour, no background, no
border; `:focus-visible` gets a 1px bone outline at 4px offset.
Antialiased text. Chrome rows carry `text-shadow: 0 1px 24px
rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.6)` so mono labels stay readable
over any artwork, instead of a heavy scrim; behind the chrome sits a
subtle double gradient, `rgba(0,0,0,.55)` fading by 18% at the top and
`rgba(0,0,0,.6)` fading by 26% at the bottom.

## §2 The stage

`#stage` is `position: fixed; inset: 0`. Inside it, stacked layers:

1. `#backdrop` — absolute, `inset: -6%`, cover background, `filter:
   blur(48px) brightness(.35) saturate(1.1)`, `display: none` unless the
   stage is in fit-contain mode.
2. `#picture` (img) and `#reel` (video), both `.layer`: absolute inset 0,
   100% × 100%, `object-fit: cover`, stage background, `opacity: 0`,
   `transition: opacity 700ms ease`; `.on` sets opacity 1. In
   fit-contain mode both switch to `object-fit: contain` and the blurred
   backdrop shows behind them.
3. `#grain` — absolute, `inset: -60px`, an inline SVG turbulence noise
   tile (140×140, fractalNoise, baseFrequency 0.9, 2 octaves), opacity
   .12, `mix-blend-mode: overlay`, animated `grainjump 500ms steps(2)
   infinite` jumping through translate offsets (0,0), (-16px,10px),
   (12px,-14px), (-8px,-6px), (14px,12px). Transition opacity 600ms ease.
4. `#lamp` — absolute inset 0, radial gradient ellipse at 50% 44%,
   transparent to 50%, then `rgba(0,0,0,.34)` at 100%; animated
   `lampbreathe 11000ms ease-in-out infinite alternate`, opacity .7 → 1.
   Transition opacity 800ms ease.

While a film plays (`body.playing`), grain and lamp fade to opacity 0 and
their animations pause — the projected-slide treatment lifts for the film
itself. Under reduced motion, grain animation is removed (opacity .07)
and lamp animation is removed.

Poster entrance: when a poster is shown, `#picture` gets `.enter`:
`animation: enter 2200ms var(--ease-out) both, drift 42000ms linear
2200ms both`. `enter` goes opacity 0 / scale(1.045) → opacity 1 /
scale(1.012); `drift` continues scale(1.012) → scale(1.045) over 42s, a
near-imperceptible push-in. Restart the animation on every poster change
by removing the class, forcing reflow, and re-adding. Under reduced
motion `.enter` has no animation and opacity 1, and `.layer` transition
duration collapses to 10ms.

A `#veil` (fixed inset 0, stage colour, z-index 7, pointer-events none,
opacity 1, transition opacity 500ms ease) covers poster swaps: fade to
black, swap behind the black, fade back. `.off` sets opacity 0.

## §3 Opening titles

`#intro` is a fixed full-screen stage-colour layer, z-index 25, grid
centred, transition opacity 700ms ease. Centre stack: a logo placeholder
image `width: min(280px, 38vw)`, opacity 0, margin-bottom 34px; line 1,
the archive title in two lines, `clamp(22px, 3.2vw, 40px)`, weight 700,
stretch 85%, uppercase, letter-spacing .02em, line-height 1; line 2, a
mono tagline in `--dim`, margin-top 14px. Both lines start opacity 0.

When `.run` is added: logo animates `introLogo 1800ms var(--ease-out)
350ms forwards` (opacity 0 / scale(.9) → opacity 1 / scale(1)); line 1
animates `introText 1100ms var(--ease-out) 1500ms forwards`; line 2 the
same at 1900ms delay. `introText` is opacity 0 / translateY(16px) →
opacity 1 / none. A mono "Skip intro" button sits fixed at right/bottom
`var(--frame)`, colour `--dim`, hover bone, transition colour 250ms.

Behaviour: the intro shows on every other page load (persist a counter in
localStorage; skip on even loads), is removed entirely under reduced
motion, auto-finishes at 5200ms, and finishing adds `.done` (opacity 0,
pointer-events none) then removes the element after 800ms. Skipping also
initialises the sound engine (see §6).

## §4 Chrome, ribbon, play ring, timeline

`#chrome` is fixed inset 0, z-index 4, grid rows `auto 1fr auto`, padding
`var(--frame)`, pointer-events none on the container and auto on its
children, transition opacity 600ms ease. When the body is `.idle` (see
below) chrome opacity is 0 and the cursor is hidden.

Top row, right-aligned, baseline, gap 28px (16px under 900px): brand mono
label (bone, with the subtitle part in `--dim`; hidden under 640px), a
hall-of-fame star button "✶" (13px, `--dim`, hover bone, colour 250ms),
a signal-red "Pre-order ↗" mono link (hover `#ff6a5f`, hidden until a
pre-order URL is configured), "About" (hidden until about copy loads),
"Index", "Sound on/off" with `aria-pressed` (hidden under 640px),
"Fit/Fill" toggle with `aria-pressed` (hidden under 640px), and "Next ↦".
All mono buttons: `--dim`, hover bone, transition colour 250ms.

Bottom row, flex-end: left, the work block (max-width 60ch) — poster
title as the page `h1`, `clamp(20px, 3.4vw, 44px)`, weight 600, stretch
88%, uppercase, line-height .95, balanced wrap; year in mono `--dim`,
margin-top 10px; a "Copy link" mono share button below (margin-top 12px,
`--dim` → bone on hover). Right, credits in mono `--dim`, right-aligned,
max-width 44ch, line-height 1.9, format "Artist | City". Under 640px the
bottom row stacks column, credits left-aligned.

Corner ribbon `#ribbon`: fixed top-left, 172×172px, overflow hidden,
z-index 6, pointer-events none, `display: none` until `.on`, transition
opacity 600ms ease, double drop-shadow `0 2px 4px rgba(0,0,0,.35)` and
`0 8px 20px rgba(0,0,0,.3)`, fades out when idle. The band inside is
260px wide, positioned left -66px / top 46px, `rotate(-45deg)`, padding
10px 0 11px, flex centred gap 11px, background tier colour, containing a
23px-high logo mark and two stacked mono lines: small "Top 100" (8px,
letter-spacing .3em, opacity .72) and the rank "№ 071" (14px,
letter-spacing .16em, weight 500). Tier class t1–t5 by rank band as in §1.

Play ring `#play`: fixed centre, 108×108px, translate -50%/-50%, grid
centred, z-index 5, transition opacity 500ms ease and scale 500ms
`var(--ease-out)`. Behind it a radial disc `rgba(0,0,0,.32)` → transparent
at 72%. An SVG ring (viewBox 108, r 52, stroke-width 1.25, fill none):
track stroke `rgba(239,235,227,.4)`, progress arc stroke bone,
dasharray 326.7, dashoffset driven by playback progress, rotated -90°.
Centre glyph is a CSS triangle: border-left 16px bone, top/bottom 10px
transparent, margin-left 5px, transition opacity 300ms. Hover scales the
ring to 1.06. `.hidden` (poster has no film): opacity 0, scale .92,
pointer-events none. While playing, glyph and ring fade out; while
paused, both return.

Timeline `#timeline`: fixed, left/right `var(--frame)`, bottom
`calc(var(--frame) * 2.6)`, height 1px, background `--faint`, opacity 0,
transition opacity 600ms ease, z-index 4; visible only while playing and
not idle. Its fill `i` is absolute left, width %, background `--signal`.

Idle behaviour: while playing, 2600ms without pointer movement adds
`body.idle` (chrome and ribbon fade, cursor none); any pointermove or
pointerdown wakes and re-arms the timer.

A toast `#note` sits fixed centre-bottom at `calc(var(--frame) * 4)`,
mono `--dim`, opacity 0, transition opacity 500ms; `.on` shows it for
2600ms (used for "Link copied", mute state, errors).

## §5 Playback and title card

Clicking the play ring (or Space) starts the film — but first a title
card. `#titlecard` is fixed inset 0, stage background, z-index 6, grid
centred, opacity 0 / visibility hidden, transition opacity 350ms ease
with visibility delayed 350ms on hide; `.on` reverses. Cursor pointer;
clicking it dismisses immediately into playback. Card content centred,
padding 0 28px: mono eyebrow (archive name, `--dim`, margin-bottom 30px),
mono rank "№ 071" (`--dim`, letter-spacing .3em, margin-bottom 14px),
title `clamp(30px, 5.4vw, 66px)` weight 700 stretch 85% uppercase
line-height .92 max-width 16ch margin-bottom 18px, mono meta line
"Artist | City · Year" (`--dim`, line-height 2).

The card holds 3000ms, then the film starts behind it and the card lifts
only once frames are rendering (on the video `playing` event, with an
1800ms safety timeout): the video layer appears instantly under the card
(transition temporarily none), then the card fades 350ms. Under reduced
motion, skip the card and play immediately. Escape on the card cancels
without playing; Space/Enter dismisses into playback.

During playback: `body.playing`; progress arc and timeline fill update on
`timeupdate`; clicking the video toggles pause (`body.paused`, ring
returns); grain/lamp off; room tone ducks (see §6). If unmuted autoplay
is refused, retry muted and toast "Muted — press M for sound".

On film end: mark the poster watched (persisted set in localStorage),
play a clack, un-duck the room tone. After the 2nd finished film and then
every 3rd (only if a pre-order URL is configured), show the interstitial
(§6) over the last frame and stop the video after 700ms. Otherwise veil
to black (wait 450ms, 60ms reduced), stop, and advance to the next random
poster behind the black. "Next" advances the same way with a 520ms veil
wait (60ms reduced). The next poster is prefetched (image preloaded)
while the current one is on stage. Deep links: the URL path updates to
`/w/<id>` per poster (replaceState, except the secret poster), and
loading `/w/<id>` opens that poster directly, falling back to random.

Share: on coarse pointers use the native share sheet; otherwise copy the
deep link to the clipboard and toast "Link copied" (toast the link itself
if clipboard fails). The share button hides for the secret poster.

## §6 Overlays: about, interstitial, index, hall, completion, secret

Shared overlay pattern: fixed inset 0, opacity 0 / visibility hidden,
transition opacity 450ms ease (600ms for interstitial and completion,
400ms for the secret card), visibility flip delayed by the same duration
on close; `.on` shows. Mono close buttons `--dim` → bone, colour 250ms.
Escape closes the topmost overlay. Opening any overlay pauses the film.

About (`#about`, z-index 9, `rgba(6,6,7,.94)`, scrollable, grid centred):
box max-width 640px, width `calc(100% - var(--frame) * 2)`, vertical
padding `calc(var(--frame) * 1.4)`. Mono eyebrow, `h2` "About"
`clamp(24px, 3vw, 36px)` weight 600 stretch 88% uppercase line-height
.95, paragraphs 15px/1.75 at 82% bone max-width 58ch, then a bone
call-to-action "Pre-order <Book> ↗" (padding 13px 24px, stage text on
bone, mono 10px .22em uppercase, hover white) and a "Close ✕" mono
button. Clicking the backdrop (the overlay itself) closes it. The About
button in chrome stays hidden until about copy exists.

Interstitial (`#interstitial`, z-index 10, stage background, grid
centred): card max-width 620px, padding 0 28px, centred. Mono eyebrow
"From the pages of" (`--dim`, margin-bottom 26px), book title
`clamp(38px, 7vw, 84px)` weight 700 stretch 85% uppercase line-height
.92, one line of copy 15px/1.7 at 75% bone, then a row (gap 26px,
centred): bone CTA "Pre-order the book ↗" and mono "Keep watching →".
Auto-continues after 9000ms; clicking the CTA clears the timer (the card
waits while the visitor is in the other tab); Escape/Space/Enter
continues.

Index (`#grid`, z-index 8, stage background, scrollable): wrap padding
`var(--frame) var(--frame) 90px`, max-width 1720px centred. Head row:
mono "Archive · Index" plus a progress suffix "· Seen X of Y" counting
watched films, and "Close ✕". Tiles: grid
`repeat(auto-fill, minmax(216px, 1fr))`, gap 14px. Each tile is a button,
aspect-ratio 16/10, overflow hidden, background `#101012`, image cover.
Rank chip top-left: padding 5px 9px 4px, tier background, 9px mono
"№ 071". Editors'-pick badge top-right: signal background, white, 11px
"★", padding 4px 8px 3px. Watched check bottom-right: `rgba(6,6,7,.8)`
background, bone, 10px "✓". Info bar bottom: gradient transparent →
`rgba(0,0,0,.78)`, padding 26px 10px 9px, opacity 0, translateY(8px),
transition opacity 350ms ease and transform 500ms `var(--ease-out)`;
hover or focus-visible reveals it. Inside: title 13px weight 600 stretch
88% uppercase, meta mono 9px `--dim` "Year · Artist | City".

Living tiles: each tile image is randomly assigned a behaviour — still
22%, slow zoom 20%, horizontal drift 15%, vertical drift 15%, cursor
parallax 18%, combo 10%. Animated types run `tdrift` (scale/translate
between per-tile custom properties, base scale 1.05, zoom amplitude
+0.02, drift amplitude ±1.3%) with duration randomised 16–34s,
ease-in-out, negative delay up to -30s so tiles are desynchronised,
infinite alternate. Parallax tiles counter-move against the cursor by up
to 2.2px at scale 1.05. First index open only: a wake ripple — each tile
animates `wake 550ms var(--ease-out)` with delay `min(700ms, distance
from top-left × 0.28)` (opacity 0 / translateY(10px) scale(.985) → in),
classes removed after 1700ms. Reduced motion: no tdrift, no wake, tile
image transition none; hover still scales image 1.03 over 400ms.

Magnetic field (fine pointers, not reduced motion): tiles near the
cursor are attracted and lifted. Field radius 260px, attraction zone
115px, pull 0.075 of the distance vector eased by smoothstep, surrounding
ring pushed away up to 11px peaking mid-ring, hero scale up to +18%,
tilt up to 1.2deg, all lerped at 0.16 per frame toward target; lift also
drives image brightness +16% / contrast +5% and a shadow
`0 14px 34px rgba(0,0,0,.65)` at 90% of lift. A soft tick sound fires
when a new tile becomes the hero (lift > 0.3). Keyboard focus parity:
`:focus-visible` tile translateY(-4px) scale(1.16), z-index 6, full
lift, 1px `--dim` outline offset 3px.

Tile click — the artwork leaves the archive: clone the tile image into a
fixed `#zoom-clone` (z-index 30) at the tile's exact rect, thumbnail
first, full-res fading in over it (opacity 350ms ease) once decoded;
close the grid, show the poster behind, then transition the clone to
full viewport over 600ms `cubic-bezier(.2,.75,.2,1)` on
top/left/width/height (opacity 450ms ease), fade it out and remove it
(500ms after fade; triggered 650ms after the stage image loads, 2600ms
safety). If the poster has a film, autoplay it when it can play. Reduced
motion: no clone, just close and show.

Hall of fame (`#hall`, z-index 9, stage, scrollable): wrap max-width
640px, padding `calc(var(--frame) * 2) var(--frame) 90px`. Mono eyebrow,
`h2` "Hall of Fame", mono sub "Watched all Y films, start to finish",
then rows: flex space-between, padding 12px 0, border-bottom 1px
`rgba(239,235,227,.1)`, mono 11px letter-spacing .12em uppercase — name
(bone, optional " | City" in `--dim`) left, finish date (`--dim`,
nowrap) right. Empty state mono: "No one has finished yet. The first
name goes down in history." Close row margin-top 30px.

Completion (`#complete`, z-index 11, stage, grid centred): card
max-width 560px padding 0 28px centred. Mono eyebrow, headline
`clamp(34px, 6vw, 64px)` weight 700 stretch 85% uppercase line-height
.92 ("Every. Single. One."), line "You've watched all Y films. Add your
name to the hall of fame — displayed with your finish date, forever."
15px/1.7 at 75% bone. Two inputs (name required, city optional, maxlength
40): transparent, 1px border `rgba(239,235,227,.3)`, padding 12px 14px,
mono 12px letter-spacing .1em, focus outline 1px bone. Row: bone CTA
"Add my name" and mono "Maybe later". Error line signal red mono,
min-height 14px. Appears once, when every film has been watched to the
end and no completion flag is stored; submitting stores the flag, closes,
and opens the hall; skipping stores "skipped". Escape acts as skip.

Secret poster: entering the classic ten-key sequence (up, up, down, down,
left, right, left, right, B, A) triggers a glitch — `body.glitch #stage`
animates `glitch 500ms steps(2)`: invert/hue-rotate(70deg) with
translate(7px,-5px) scale(1.02), then (-9px,4px), invert at (5px,7px)
scale(1.01), (-4px,-3px), settle — class removed at 550ms, with whoosh
and clack sounds. Then `#secret-card` (z-index 12, stage, grid centred,
text centred, 400ms fade) shows: signal-red mono eyebrow "№ 000 ·
Unlocked" letter-spacing .34em, headline `clamp(28px, 5vw, 60px)`
"You found the lost poster", mono meta line. At 3000ms the card hides
and the secret poster takes the stage (ribbon t1 "№ 000", no share
button, no deep link, autoplay if it has a film).

Sound design (synthesised, no audio files; desktop fine-pointer only;
initialised on first pointerdown/keydown; preference persisted): a room
tone of filtered noise (lowpass 230Hz) at level 0.035 with a 0.06Hz
breathing LFO, ramping in over 2.5s, ducking to 0 over 1.2s while a film
plays. Projector cue on title card: an 800Hz click (30ms), then a whir —
noise through bandpass 110Hz with 22Hz shutter flutter, swelling 350ms,
holding to 2.6s, out by 3.4s. Whoosh on index open/close (400ms noise
sweep 90↔320Hz), clack on film end and secret unlock (50ms, 420Hz
lowpass), tick on magnetic hero change (20ms, 1500–2700Hz bandpass).
Master gain 0.9. The Sound toggle flips the preference and ducks or
restores the room tone.

## §7 Keyboard and data

Keys (ignored while typing in an input): Space play/pause or start;
ArrowRight or N next poster; M mute toggle with toast; F fit/fill; G
toggle index; Escape close topmost overlay / cancel title card / skip
completion; the ten-key sequence above for the secret. Portrait phones
pause the film if flipped mid-playback.

Data model per poster: id, rank (nullable), title, artist, city, year,
image, thumb, video (nullable), editors_pick flag, secret flag. One
hundred ranked posters plus one secret. In this build all of it is local
fictional placeholder data — generate 100 entries with invented titles,
artists, cities, years, and gradient artwork; roughly most have films,
some are stills only (play ring hidden). Watched set, sound preference,
intro counter, and completion flag persist in localStorage.

## §8A Motion Table

Trust order: CDP rendered events first, then CSS-measured declarations,
then JS literals. Durations below are the rendered/measured values.

| # | Element / trigger | Motion | Timing | Easing | Source |
|---|---|---|---|---|---|
| 1 | Intro logo, on load (alternate loads) | opacity 0→1, scale .9→1 | 1800ms, delay 350ms | cubic-bezier(.16,1,.3,1) | CDP+CSS |
| 2 | Intro line 1 | opacity 0→1, translateY 16px→0 | 1100ms, delay 1500ms | cubic-bezier(.16,1,.3,1) | CDP+CSS |
| 3 | Intro line 2 | opacity 0→1, translateY 16px→0 | 1100ms, delay 1900ms | cubic-bezier(.16,1,.3,1) | CDP+CSS |
| 4 | Intro dismiss | opacity 1→0, remove after 800ms; auto at 5200ms | 700ms | ease | CDP+CSS+JS |
| 5 | Grain overlay, always | translate jumps, steps(2), infinite | 500ms | steps(2) | CDP+CSS |
| 6 | Lamp vignette, always | opacity .7→1 alternate infinite | 11000ms | ease-in-out | CDP+CSS |
| 7 | Poster entrance | opacity 0→1, scale 1.045→1.012 | 2200ms | cubic-bezier(.16,1,.3,1) | CDP+CSS |
| 8 | Poster drift after entrance | scale 1.012→1.045 | 42000ms, delay 2200ms | linear | CDP+CSS |
| 9 | Layer crossfade (picture/reel) | opacity | 700ms | ease | CSS |
| 10 | Veil to/from black | opacity; waits 520/450ms (60ms reduced) | 500ms | ease | CDP+CSS+JS |
| 11 | Chrome fade on idle (2600ms) / wake | opacity, cursor none | 600ms | ease | CSS+JS |
| 12 | Ribbon fade with idle | opacity | 600ms | ease | CSS |
| 13 | Mono button hover | colour dim→bone | 250ms | ease | CDP+CSS |
| 14 | Play ring hover / hide | scale 1→1.06 / opacity+scale .92 | 500ms | cubic-bezier(.16,1,.3,1) | CDP+CSS |
| 15 | Play glyph show/hide | opacity | 300ms | ease | CSS |
| 16 | Timeline show while playing | opacity | 600ms | ease | CSS |
| 17 | Title card in/out | opacity, visibility delayed on out; hold 3000ms | 350ms | ease | CSS+JS |
| 18 | About / index / hall overlay | opacity, visibility delayed on out | 450ms | ease | CDP+CSS |
| 19 | Interstitial / completion overlay | opacity; interstitial auto-continue 9000ms | 600ms | ease | CSS+JS |
| 20 | Secret card | opacity; hold to 3000ms | 400ms | ease | CSS+JS |
| 21 | Glitch on secret unlock | invert/hue/translate steps | 500ms, class off 550ms | steps(2) | CSS+JS |
| 22 | Tile info reveal on hover/focus | opacity + translateY 8px→0 | 350ms / 500ms | ease / cubic-bezier(.16,1,.3,1) | CSS |
| 23 | Living tile drift/zoom | scale/translate alternate infinite, delay to -30s | 16000–34000ms | ease-in-out | CSS+JS |
| 24 | Tile wake ripple, first index open | opacity/translateY/scale, delay min(700, dist×0.28)ms | 550ms | cubic-bezier(.16,1,.3,1) | CSS+JS |
| 25 | Magnetic tile field | translate/rotate/scale/lift, lerp 0.16/frame | continuous | smoothstep | JS |
| 26 | Zoom clone tile→fullscreen | top/left/width/height; full-res fade 350ms | 600ms | cubic-bezier(.2,.75,.2,1) | CSS+JS |
| 27 | Toast note | opacity, hold 2600ms | 500ms | ease | CSS+JS |
| 28 | Rotate phone glyph | rotate 0→90deg hold, infinite | 2400ms | ease-in-out | CSS |
| 29 | Room tone / duck | gain ramps 2500ms in, 1200ms duck | — | linear ramp | JS |

Filled: 29/29 rows carry a measured or rendered duration. CDP capture
confirmed rows 1–8, 10, 13, 14, and 18 as rendered events (intro, grain,
lamp, poster enter/drift, veil, hover colour/scale, overlay fade);
remaining rows are CSS-measured or JS-literal values from the served
code. Note the CDP layer reports keyframe easing as linear; the CSS
declarations above govern the true easing.

## Responsive

- `--frame` scales `clamp(18px, 3vw, 36px)`; all display type is
  clamp-based, so the stage works from small laptop to large monitor
  without breakpoints.
- ≤900px: top chrome gap 28px → 16px.
- ≤640px: bottom chrome stacks, credits left-aligned; brand, sound, and
  fit controls hide (`.hide-sm`), leaving star, pre-order, about, index,
  next. Poster title floor is 20px.
- Portrait phones (orientation portrait and ≤767px): `#rotate` covers
  everything (z-index 20, stage background, grid centred) — a 30×52px
  phone outline (2px bone border, 6px radius) animating `turn 2400ms
  ease-in-out infinite` (0deg to 25%, 90deg 55–80%, hold), mono message
  "Rotate your device", mono sub "This experience is widescreen" in
  `--dim`. Reduced motion: phone static at 90deg. Flipping to portrait
  mid-film pauses playback.
- Index tiles reflow via auto-fill minmax(216px, 1fr); overlays scroll
  internally; no horizontal overflow at 390px wide (verified in capture:
  mobile h1 20px, scrollWidth equals innerWidth).

## What does not exist

- No scrolling homepage, hero section, feature list, pricing, or footer.
- No accounts, login, comments, likes, or social feed. The only form is
  the completion card's name/city.
- No search, filtering, or sorting in the index — one ranked grid.
- No video controls bar; playback is the ring, the timeline hairline, and
  click/space to pause. No seek, volume slider, or fullscreen button.
- No cookie banner and no consent UI of any kind.
- No light mode. The room is always near-black.
- No real posters, artists, book, or brand — everything is fictional
  placeholder content, and no prices appear anywhere.

## Build

Single page, semantic landmarks where they fit (`h1` poster title, `h2`
overlay titles, dialogs with `aria-label`, `aria-pressed` on toggles,
`aria-hidden` on decorative layers). Structure: stage (backdrop, picture,
reel, grain, lamp), intro, secret card, title card, timeline, play ring,
ribbon, chrome, about, interstitial, index, hall, completion, rotate,
toast, veil — in that stacking spirit with the z-indexes given. Generate
the 100-poster fictional dataset in code with deterministic gradient
artwork per poster (canvas or CSS gradients labelled with the title), a
short generated video loop for posters that have films, and localStorage
persistence for watched/sound/intro/completion. Synthesise all sound with
WebAudio; no audio files. Keep every timing literal from §8A in one
constants block so the motion system is auditable.

## Verify

- Load twice: intro plays on one load, is skipped on the next; skip
  button and 5200ms auto-finish both fade it out.
- Poster entrance runs 2200ms then drifts; Next veils to black and swaps;
  deep link `/w/<id>` opens that poster; Copy link toasts.
- Play: title card holds ~3000ms, film starts behind it, grain/lamp off,
  arc and timeline advance, chrome idles out at 2600ms and wakes on move,
  click pauses and the ring returns.
- Film end advances automatically; after the 2nd and every 3rd film the
  interstitial appears and auto-continues at 9000ms.
- Index: tiles drift desynchronised, wake ripple on first open only,
  magnetic lift near cursor, info bar on hover/focus, click zooms the
  tile to fullscreen and autoplays.
- About, hall, completion open/close with Escape; completion only after
  all films watched; hall lists the submitted name and date.
- Ten-key sequence glitches, shows the secret card, then the lost poster
  with № 000 ribbon and no share button.
- Reduced motion: no intro, no drift/grain/lamp/wake/magnetic/zoom-clone,
  instant poster swaps, title card skipped.
- 390×844 portrait shows the rotate screen; landscape phone plays;
  no horizontal overflow anywhere.
