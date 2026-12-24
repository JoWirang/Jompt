---
title: Hollowfern Ranch — A Place the Maps Leave Blank
sourceUrl: https://ironhill.au/
siteType: Landing Page
author: tole
tags: immersive, scroll-story, drinks, ranch, webgl
---

# Hollowfern Ranch — A Place the Maps Leave Blank

## Role

You are a front-end developer and interaction designer rebuilding, as a
fictionalised replica, an immersive single-page brand site for a remote
ranch that makes whisky, beer, spring water and farm produce. The page is a
long, scroll-driven story: a fixed full-screen scene sits behind the content
while oversized serif statements, product panels and illustrated cards move
through it in locked, full-height chapters. Every name, line of copy and
product below is invented for this build; keep it that way and do not
substitute real-world brand names, people, places or social handles.

## Goal

Deliver one self-contained page that feels like stepping onto hidden land:
a cream-and-forest palette, a huge yellow wordmark over a misty landscape
scene, word-by-word narrative reveals, three drink collections presented as
theatrical full-screen panels with flying illustrated cards, a produce
chapter with three 3D-tilting cards and a custom cursor, and a deep-green
footer with a newsletter form and a giant wordmark. Scroll is the primary
interaction; a full-screen menu overlay is the only navigation.

## Rules

- Fictional content only: the brand is "Hollowfern Ranch", its drinks are
  "Pinekeeper Reserve" (whisky), "Bogtrotter Ale" (beer) and "Moonwell"
  (spring water), and its produce lines are pasture eggs, smoked beef and
  wildflower honey. Contact details use `.example` addresses only, for
  example `hello@hollowfern.example`; never use a real domain or handle.
- All imagery is a labelled placeholder box (for example
  `[PLACEHOLDER: misty fern gully at dawn, layered ridges]`,
  `[PLACEHOLDER: illustrated whisky bottle]`,
  `[PLACEHOLDER: story card — keeper silhouette among pines]`). Do not hotlink
  or invent image URLs. Small looping card videos are likewise labelled
  placeholder panels with a play-state note, muted and inline if real media
  is ever supplied.
- No cookie, consent or marketing-popup banner of any kind.
- Colours: use only the measured palette in §1. Do not add extra hex values;
  tints must be opacity variants of those colours.
- Type is described by character in §1; use freely available equivalents and
  do not name or load proprietary typefaces.
- Motion values in §8A are measured; reproduce those timings and easings.
  Anything marked "not recorded" must stay subtle and must not be presented
  as a measured value.
- The page must remain usable with JavaScript animation disabled: all copy
  readable, menu reachable, form submittable in appearance.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, no others):

- Parchment cream `#f4eddd` — page background, light text on green, footer
  wordmark.
- Forest green `#344128` — primary text on cream, menu-overlay background,
  logo at rest.
- Signal yellow `#fec820` — hero eyebrow and strapline, scroll cue, menu
  button border and lines.
- Hero yellow `#fec81e` — the giant hero wordmark fill (a near-identical
  sibling of the signal yellow; keep both, they are used in different
  places).
- Button green `#354027` — filled pill/rounded buttons and the custom
  cursor disc.
- Deep hover green `#27311e` — button hover state.
- Sage grey `#cfd0c0` — hairlines, coordinate rules and muted background
  text in the narrative chapters.

Translucent variants (same hues at low opacity) are used for the scroll-line
track, social-button hover wash and badge fills.

Type, by character:

- Display serif: a light-weight, high-contrast old-style serif with
  bracketed serifs and a slightly hand-cut feel, set uppercase with tight
  leading (around 0.8–1.1) for the hero wordmark, menu links, narrative
  statements and product titles. Weights 300–400 only; never bold.
- UI grotesque: a clean, slightly expanded humanist sans, weights 300–500,
  for eyebrows, descriptions, buttons and footer text. Small labels are
  uppercase with modest letter-spacing (about 0.1em on section headers,
  roughly 0.48px tracking on product descriptions).
- Scale is viewport-driven: hero wordmark about `min(55.25vw, 148.75vh)`
  wide; narrative statements about `min(3.76vw, 9.21vh)`; product titles
  about `min(6.5vw, 17.5vh)` with inline qualifier words at half that size,
  raised by a quarter of their height; body and label text mostly 12–16px.
  The loading percentage (see §2) is set at 260px desktop, 180px mobile,
  letter-spacing −0.03em.

## §2 Loading state

On first load a parchment-cream (`#f4eddd`) full-screen loader covers the
page: an oversized forest-green percentage counter sits bottom-left, its
three digits rolling in vertical reels (each digit cell 220px tall, clipped
by an overflow-hidden strip), a small square animated placeholder panel
(200×200px, bottom-right) fades in beside it, and a 6px progress bar runs
along the bottom edge, its fill tracking the same percentage. Body scroll is
locked while it shows. On completion the bar collapses vertically, the whole
loader skews slightly and slides up off-screen while the hero content rises
into place (timings in §8A). Keep the loader brief and skippable in spirit:
it must never trap the visitor, and with animation disabled the page simply
appears. This loader is a loading artifact, not content.

## §3 Fixed scene and chrome

Behind everything sits a fixed, full-viewport scene layer: a labelled
placeholder for a slow, misty 3D landscape — layered fern gullies, low fog,
ember-warm light — rendered as a canvas-like panel that stays pinned while
the story chapters scroll over it, with a drawn SVG trail line (750px wide,
stroke-dashoffset animated from 1690) that sketches itself across the scene
as the visitor progresses. Content chapters live in a fixed inner wrapper
with 1500px perspective, so panels can tilt and skew in 3D as they enter and
leave; the document height is artificially extended (each locked chapter
adds roughly 900px of scroll travel, plus two further 1800px stretches) so
scroll position, not document flow, drives the choreography.

Persistent chrome, above the scene:

- Top-left: the wordmark logo (about 143px wide desktop, 120px at ≤868px),
  fixed 48px from the top and left (20px/30px on small screens), forest
  green at rest and cream when the menu is open. On the homepage it starts
  translated up out of view (−100px) and is revealed by the intro; clicking
  it smooth-scrolls back to the top (duration scales with distance, §8A).
  It is keyboard-focusable with an accessible "Go to homepage" label.
- Top-right: a 46×46px menu button, fixed 48px from top and right (24px at
  ≤868px), 1px signal-yellow border, 4px radius, two 14px yellow lines
  centred inside, and a faint yellow wash behind them that deepens on hover
  (fine pointers only). Accessible label: "Toggle main menu".

## §4 Hero

The first chapter is a centred column, 85svh tall, offset 7.5vh from the
top, with 2000px perspective on its inner 3D group:

- Eyebrow, signal yellow, uppercase UI grotesque, centred:
  "Step onto the"
- The giant wordmark "HOLLOWFERN" as a single line of display-serif
  letterforms in hero yellow `#fec81e`, about `min(55.25vw, 148.75vh)` wide
  (90vw on mobile), with 20px space above and 25px below. Provide the brand
  name as visually-hidden text for assistive technology.
- Strapline, same yellow label style: "Known to some, found by few."
- Below, a scroll cue: the words "Scroll to explore" in 14px medium yellow,
  over a 2px-wide, 95px-tall vertical track (translucent yellow) inside
  which a solid yellow segment endlessly travels top to bottom (the one
  continuously running CSS animation on the page; §8A). The cue sits below
  the hero block on desktop and at the bottom edge on mobile.

No other hero copy, no call-to-action button, no imagery besides the scene
behind it.

## §5 Menu overlay

Activating the menu button opens a full-screen forest-green (`#344128`)
overlay, initially translated −120% vertically, padding 128px top / 48px
sides / 28px bottom (98px/20px/24px at ≤868px), laid out as two stacked
navigation groups with space between, plus social buttons bottom-right.
Behind the links, ten illustrated placeholder cards (roughly 250–450px wide)
are scattered absolutely across the overlay in five pairs, one pair per
destination, hidden until their link is hovered.

- Group one heading (cream display serif, small): "Our Drinks", then three
  oversized uppercase cream links at 50% opacity at rest, each split into
  two inline words with a small illustrated placeholder image tucked after
  the first word, hidden until hover:
  "Pinekeeper / Reserve", "Bogtrotter / Ale", "Moonwell / Water".
  Link type is viewport-scaled, about `min(6.5vw, 8.75vh)` per word.
- Group two heading: "Beyond Hollowfern", then two more links in the same
  style: "Our / Produce" and "Hollowfern / Goods".
- Social row: two 46×46px outlined squares (cream border at 30% opacity,
  4px radius) with small 12–13px glyph placeholders labelled for a photo
  network and a professional network, linking to `https://social.example/`
  style placeholder destinations. Hover washes the square with translucent
  cream.
- Hover behaviour (pointer-fine, above 767px only): the hovered link goes to
  full opacity, its second word slides right by the width of the inline
  image, the image fades in, and that destination's pair of background cards
  swings in from a rotated, pushed-back 3D pose (opacity 0, y +20–30px,
  z 350px, rotationY 35°) to flat and visible. Leaving reverses all of it.
  A 100ms hover-intent delay prevents flicker when crossing links.
- On mobile (≤767px) links are fully opaque, 36px, stacked with 24px gaps,
  inline images and background cards are removed, and hover choreography is
  disabled.
- Choosing a destination closes the overlay with the reverse choreography
  and fades the page content back in; the overlay is a modal dialog for
  assistive technology (`role="dialog"`, labelled "Main menu").

Open/close choreography: the overlay and page content skew slightly
(derived from viewport height, capped at 8°) while the overlay slides, links
rise from −100% with a stagger, the hero trail line drifts down and fades,
and the logo fill cross-fades between forest green and cream. Exact values
in §8A.

## §6 Narrative chapters

Three full-height, centred statement chapters follow the hero, each a single
uppercase display-serif sentence (light weight, leading 1, max-width 85%,
centred) whose words start as muted sage-grey background text and ink in to
forest green one by one as the visitor scrolls through the chapter. A
duplicated, aria-hidden copy of the sentence forms the muted layer beneath
the inking layer. Small grotesque notes can sit above or below the sentence.

1. Statement: "There is a hollow past the last fence line that no chart
   bothers to name." Note below: "Past the noise, behind the mist, reached
   by boot and by feel."
2. Statement with a coordinate note above it — fictional coordinates
   "24.1180° S ——— 132.4470° E" with a 54px sage hairline between the two
   halves: "Here, friends, is where racing minds slow to clear water, a
   place of nature's making, where the work of your hands can be gathered
   by the basket." Beneath it, three short body paragraphs (14px grotesque,
   left-aligned column) about the hollow never being empty, its unseen
   keepers, and an invitation to warm your hands by the embers and step in.
   Three illustrated story-card placeholders (about 180–500px wide at
   desktop, shrinking by viewport) are positioned around the text at
   roughly (65%, 70%), (10%, 20%), (15%, bottom), (85%, 80%), (80%, 20%)
   and (40%, 20%) anchor points in the wider error-page-style collage
   variant; on this homepage chapter three cards rise from below the fold
   into place as the words ink in. Cards are hidden entirely at ≤767px.
3. Statement: "Meet the keepers of our crafts, the ones from whom our goods
   are born."

## §7 Drink collections

Next, a locked full-height chapter cycles through three product panels in
the same scroll space. Each panel is absolutely stacked, starts invisible,
and contains: a small outlined badge glyph (triangle, square and circle
variants, about 32px, forest-green stroke with a 10%-opacity fill), an
illustrated bottle/can placeholder (about `min(5.2vw, 14vh)` wide, 48px
space below), a two-line uppercase display-serif title with a smaller raised
qualifier word, a two-line uppercase grotesque description (12px on small
screens), and an "Explore" button — 220×48px, button-green `#354027`,
cream text, 8px radius, deepening to `#27311e` on hover, set 8vh below the
description. Around each panel, three illustrated placeholder cards fly in
from off-screen left/right in a rotated 3D pose (rotationY ±90°, pushed back
in z) and settle flat. A three-segment progress indicator (small bars that
grow from 3px to 15px wide and brighten as their panel becomes active) sits
with the chapter.

The three panels, in order:

1. Badge: triangle. Title: "Pinekeeper" with raised "of the", then
   "Reserve" — set as two lines, qualifier words at half size. Description:
   "Whisky that warms the soul / when the stories run cold."
   Button links to the fictional whisky page (`/whisky` path on this site).
2. Badge: square. Title: "Bogtrotter" / "Ale". Description:
   "Swamp-booted beer / brewed in the wetlands." Button to `/beer`.
3. Badge: circle. Title: "Moonwell" / "Water". Description:
   "A water that whispers / of faraway springs." Button to `/water`.

Panels cross-fade in sequence as scroll advances — the first two fade out as
the next arrives; the third remains — while each panel's inner wrapper
untilts from rotationY 40° and pushed-back z to flat. A 450px empty spacer
chapter follows before the produce section.

## §8 Produce chapter

A full-height centred chapter headed by a small uppercase grotesque label at
the top (12px, 0.1em tracking, forest green): "Hollowfern produce". The
centrepiece is a three-line uppercase display-serif statement — "Simple
wares," / "born from" / "honest work." — again with a muted duplicate layer
behind, whose characters fade out one by one as scroll progresses, clearing
the stage for three large produce cards. Each card is a tall illustrated
placeholder panel with a small muted looping video placeholder inset
(roughly 41–47% of the card width), labelled respectively for pasture eggs,
smoked beef and wildflower honey, linking to `/produce/eggs`,
`/produce/beef` and `/produce/honey`. Cards enter from ±60vw horizontally,
rotated ±90° around Y and pushed back in z, settling flat one after another
under scroll control; the same three-segment progress indicator tracks them.
Cards are keyboard-focusable buttons with "Explore first/second/third
product" labels.

On fine-pointer devices, hovering a card hides the native cursor over the
chapter and shows a custom cursor: an 80px button-green disc with a soft
shadow, signal-yellow 14px medium text reading "Explore", scaling up from
0.6 and following the pointer with a short lag; it shrinks and fades on
leave, and never appears on touch devices.

## §8A Motion Table

Evidence priority used: rendered behaviour first, then measured stylesheet
values, then script literals. Scroll-scrubbed rows list their timeline
duration and stagger as authored; those are scroll-linked units, not
wall-clock milliseconds, and are labelled as such. Loader rows are marked
and excluded from any genuine-motion count.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Always running | Scroll-cue line segment | translateY −100% → 100% inside 95px track, infinite | 2000ms | cubic-bezier(0.65, 0, 0.35, 1) | Rendered, both viewports |
| Page/route fade | Entering/leaving view | opacity 0 ↔ 1 | 300ms and 500ms variants | ease | Stylesheet |
| Hover (fine pointer) | Menu-button wash | opacity 0.1 → 0.3 | 300ms | ease | Stylesheet |
| Hover | Menu social squares | background wash in | 300ms | cubic-bezier(0.33, 1, 0.68, 1) | Stylesheet |
| Hover | Explore / filled buttons | background `#354027` → `#27311e` | 300ms | ease-in-out | Stylesheet |
| Load complete (loader, excluded) | Percentage digit reels + progress fill | roll to value / width to % | 300ms per step | power2.inOut | Script literal |
| Load complete (loader, excluded) | Loader panel + hero content | skewY 8°→0, loader yPercent → −100, content y → 0 | 1000ms skew (200ms/700ms delays), 1400ms slide | power3.inOut | Script literal |
| Load complete (loader, excluded) | Progress bar | scaleY → 0, 300ms delay | 400ms | power3.inOut | Script literal |
| Menu open | Overlay | y −120% → 0 with skew settle (600ms, 500ms delay) | 1100ms | power3.inOut | Script literal |
| Menu open | Overlay links | y −100% → 0, 200ms delay, 50ms stagger | 900ms | power3.inOut | Script literal |
| Menu open | Page content / trail line / logo fill | content y → 100vh and fade, trail drifts/fades, logo to cream | 1100ms / 1100ms / 600ms | power3.inOut | Script literal |
| Menu close | Overlay / links / content | overlay y → −120%, links y → −100% (50ms stagger), content returns (500ms delay on fade) | 1200ms / 1100ms / 1100ms | power3.inOut | Script literal |
| Menu link hover | Link, second word, inline image | opacity → 1; word x → image width; image opacity → 1 | 300ms / 450ms / 350ms | power2.out / power3.out / power3.out | Script literal |
| Menu link leave | Link, second word, inline image | opacity → 0.5; word x → 0; image opacity → 0 | 250ms / 400ms / 350ms | power2.out / power3.out / power3.out | Script literal |
| Menu link hover | Destination card pair | opacity/y/z/rotationY 35° → flat, 80ms stagger | 400ms | power2.inOut | Script literal |
| Menu link leave | All overlay cards | back to opacity 0, y 20px, z 350px, rotationY 35° | 250ms | power2.inOut | Script literal |
| Scroll through chapter | Narrative statement words | opacity in, word by word, 0.3 stagger, scrub 1–2 | 1 timeline unit | none / power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Story cards | y 100vh → 0, 0.65 stagger, scrub 2 | 2 timeline units | power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Product panel wrapper | z/rotationY 40° → flat, scrub 1 | 1 timeline unit | power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Product side cards | x/z/rotationY ±90° → flat, 0.15 stagger, scrub 1 | 1 timeline unit | power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Product panels | autoAlpha in, then out (third stays), scrub | 0.2 + 0.2 timeline units | power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Produce statement characters | opacity → 0, 0.5 stagger, scrub 1 | 3 timeline units | power2.inOut | Script literal (scroll-linked) |
| Scroll through chapter | Produce cards | x ±60vw, rotationY ±90°, z → flat, stagger 1, progress smoothed | timeline, smoothing 800ms | power2.inOut / power2.out | Script literal (scroll-linked) |
| Pointer enter/leave card | Custom cursor disc | opacity/scale 0.6 ↔ 1 | 180ms | power2.out in, power2.in out | Script literal |
| Pointer move | Custom cursor disc | follow x/y with lag | 220ms | power3.out | Script literal |
| Logo click (homepage) | Window scroll | smooth scroll to top, duration 0.4s + scroll-ratio × 2s | variable, formula measured | power2.inOut | Script literal |
| Logo reveal | Logo | opacity in | 500ms | power2.inOut | Script literal |
| Footer enters | Footer items | autoAlpha 0/y 8px → visible, 60ms stagger | 600ms | power2.out | Script literal |
| Scroll to footer | Footer decorative elements | y 150px → 0, 250ms delay, 100ms stagger, scrub 2 | 2 timeline units | power2.inOut | Script literal |
| Scroll | 3D scene camera / trail-line drawing | exact camera path and dash timing | not recorded | not recorded | — |
| Hover | Product bottle/can placeholders | any lift or tilt | not recorded | not recorded | — |

## §9 Footer

The footer is a deep forest-green chapter. At its top, the brand wordmark
"HOLLOWFERN" spans the full width in parchment cream display serif, with
illustrated placeholder elements (fern fronds, a keeper figure, a water
sprite) layered around the letterforms and a details illustration strip;
decorative elements rise 150px into place under scroll control (§8A).
Below, a newsletter block: a single email field with the placeholder
"Signup for special tales & treasures", an arrow submit button (24px arrow
glyph, cream stroke), and a disclaimer line "By clicking Sign Up you're
confirming that you agree with our Terms and Conditions." Success and error
states appear as polite/assertive live-region messages ("Thanks for signing
up! Please check your inbox." / "Something went wrong. Please try again.");
submission is a placeholder action — wire it to `hello@hollowfern.example`
style endpoints only, never a real form service.

Link columns follow, each item fading/rising in with the footer reveal:
"Our Beverages" (Pinekeeper Reserve, Bogtrotter Ale, Moonwell Water),
"Beyond Hollowfern" (Our Produce, Hollowfern Goods), "Follow" (photo
network, professional network — placeholder `.example` destinations), and
"Legal" (Privacy Policy, Terms of Service). The bottom bar carries a studio
credit line ("Site by Fernwick Studio", fictional), "©2025 Hollowfern
Ranch. All rights reserved.", and repeated Privacy/Terms links.

## Responsive

Breakpoints measured in the stylesheet: 1780px, 1280px, 1024px, 868px,
768px, 767px and 568px. Both desktop (1440×900) and mobile (390×844)
renders were checked; the scroll-cue animation runs identically in both.

- ≤1780px: centred content column caps at 1000px; several viewport-scaled
  font sizes switch to fixed values (narrative notes 18px, body 14px,
  buttons 220×48px).
- ≤1280px: collage/story card widths switch from fixed pixels to vw units.
- ≤1024px: menu overlay padding tightens to 48px/24px/24px; product panels
  and produce cards reflow (card-3d height and offsets adjust); progress
  indicator repositions.
- ≤868px: logo moves to 20px/30px at 120px wide; menu button to 24px/24px;
  overlay padding 98px/20px/24px; menu subtitle 16px.
- ≤768px: loader percentage drops to 180px and moves to the top-left;
  loader side panel shrinks to the corner.
- ≤767px: hero becomes 100svh with the wordmark at 90vw and strapline
  capped at 383px/12px; narrative statements drop to 24px with 14px notes
  and body copy full-width; story cards are hidden; menu links become 36px,
  fully opaque, without inline images, background cards or hover
  choreography; product titles 60px, descriptions 12px; produce cards at
  80% height.
- Touch devices: no custom cursor, no hover washes; scroll chapters still
  scrub with touch scrolling.
- Honest limit: the fixed-scene chapters are scroll-scrubbed rather than
  free-flowing, so at very short viewport heights the oversized type relies
  on the vw/vh `min()` sizing above; do not add extra copy to any chapter.

## What does not exist

- No cookie/consent banner, marketing popup or age gate.
- No top navigation bar with text links — navigation is only the menu
  overlay, logo and footer columns.
- No prices, cart, checkout or product detail content on this page; Explore
  buttons leave the homepage.
- No testimonials, press logos, statistics band, FAQ, blog cards or contact
  form (the newsletter field is the only form).
- No search, account, language switcher or breadcrumb.
- No photographic hero image element — the backdrop is a scene/canvas layer
  with placeholder treatment in this build.
- No autoplay sound; card videos are muted, looping and decorative.

## Build

Build a single page (framework of your choice; a component model with a
scroll-animation library equivalent to GSAP + ScrollTrigger fits best, plus
a canvas/WebGL placeholder layer for the scene). Structure: loader, fixed
scene layer with trail-line SVG, fixed chrome (logo, menu button), menu
overlay dialog, then the fixed content wrapper containing hero, three
narrative chapters, the drink-collection chapter, spacer, produce chapter
and footer, inside a scroll-extended document. Implement scroll chapters as
scrubbed timelines keyed to scroll position with the §8A values; keep
progress indicators derived from panel/card progress each frame. Respect
`prefers-reduced-motion` by showing final states without scrubbing, keep all
interactive elements keyboard reachable with visible focus, label icon-only
controls, and mark decorative duplicates `aria-hidden`. All media are
labelled placeholder boxes with the descriptions given above; all links are
internal paths or `.example` destinations.

## Verify

- Palette audit: only the seven §1 hex values appear (plus opacity variants).
- Hero: eyebrow, yellow wordmark at the specified width, strapline, and the
  scroll cue whose segment loops in 2000ms with the specified easing in both
  desktop and mobile widths.
- Menu: opens/closes with the §8A timings, links stagger in, hover moves the
  second word and reveals image + card pair on desktop, and none of that
  hover machinery exists at ≤767px.
- Scroll story: narrative words ink in word by word, story cards rise,
  product panels cycle with flying side cards and progress bars, produce
  characters fade out as its three cards swing flat, custom cursor appears
  only on fine pointers over produce cards.
- Footer: giant cream wordmark, newsletter field with success/error states,
  four link columns, bottom bar; footer items reveal with 600ms/60ms stagger.
- No consent banner, no real brand names/handles/domains anywhere, no
  unlabelled imagery, and the page remains readable with animation disabled.
