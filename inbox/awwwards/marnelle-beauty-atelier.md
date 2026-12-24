---
title: Marnelle Beauty Atelier — Gilded Fragrance Suite
sourceUrl: https://beautytools.dolcegabbana.com/en-it/velvet
siteType: Fashion & Beauty
author: tole
tags: fragrance, beauty-suite, carousel, gold, single-screen
---

# Marnelle Beauty Atelier — Gilded Fragrance Suite

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-screen, luxury fragrance-and-beauty suite as a fictional brand
experience. You care about restraint: one full-viewport stage, a small
number of oversized slides, a quiet utility bar pinned to the bottom edge,
and motion that is slow, soft, and deliberate rather than decorative. You
build with semantic HTML, modern CSS, and a small amount of vanilla
JavaScript. Every visual asset is a labelled placeholder box; no real
photography, logos, product shots, or brand artwork may be used.

## Goal

Recreate the feeling of an in-store beauty consultation screen translated
to the web: a cream-and-gold stage that fills exactly one viewport height,
presenting a short sequence of full-bleed fragrance slides the visitor
steps through, with a persistent bottom utility bar (previous / next,
progress, and a small round colour-theme toggle), two small footer labels
in the bottom corners, and a fine animated scroll-cue line. Supporting
patterns — pill call-to-action buttons, a rounded dialogue card, circular
shade dots, and a round close button — must be specified so the suite can
grow into benefit, ingredient, and finder modules without changing its
visual language. All copy, names, prices, and places are fictional.

## Rules

- Fictional brand only: "Marnelle". Invent all product names, people,
  prices, and copy. Never reference any real house, designer, product
  line, or domain anywhere in the build.
- Media is placeholder only: labelled boxes such as
  `[ Placeholder: full-bleed fragrance bottle on cream silk ]`, with the
  intended aspect ratio written inside the box.
- Use only the measured palette in §1. Do not invent additional hex
  values; tints and shades must be produced with opacity over the listed
  colours.
- Type is described by character, never by proprietary font name. Use a
  geometric humanist sans for interface text and a high-contrast Didone-
  style serif for display headlines, both from system or openly licensed
  stacks.
- No cookie banner, consent bar, marketing popup, or newsletter gate may
  be built or replicated, in any language.
- Motion timings come only from the §8A Motion Table. Anything marked
  "not recorded" must be implemented without a claimed duration — use an
  instant state change or the nearest table entry and say so in code
  comments; never invent milliseconds.
- The stage is exactly one viewport tall on both desktop and mobile; the
  page itself does not scroll. Slide changes replace content in place.
- Contact details, if any, use `.example` addresses only, for example
  `atelier@marnelle.example`. Never use a real-looking domain.
- Respect `prefers-reduced-motion`: stop the looping cue line and make
  slide fades instant.

# Replica Specification

## §1 Palette and type

Measured palette (seven values maximum, all measured from the source
theme and stylesheet):

- Cream stage: `#F2E6CB` — the dominant background wash; the whole
  viewport sits on this warm ivory-cream.
- Flat gold: `#DCC081` — primary metallic accent, button fills, the cue
  line, and the light end of gold gradients.
- Muted gold: `#958A71` — secondary text, hairlines, inactive states;
  also used at reduced opacity for soft brown-gold veils.
- Deep bronze: `#65583C` — the dark end of the metallic gradient and
  small engraved-feeling details.
- Pale gold: `#FEF0D3` — the near-white warm highlight at the bright end
  of the linear gold gradient.
- Black: `#000000` — primary text on cream, and the inverted button
  state.
- White: `#FFFFFF` — card surfaces, the round close button, and text on
  dark slides.

Gold is never flat for long: large accents use a near-horizontal linear
gradient running from flat gold through to pale gold, and icon-sized
accents use a multi-stop metallic gradient alternating deep bronze and
flat gold so the surface reads as brushed metal. Neutral greys in the
source are produced with black or white at low opacity over cream, so
reproduce them that way rather than adding grey hex values. Shade dots
are small circles (1rem) filled with a product colour at full opacity,
clipped round, used in rows wherever a variant choice appears.

Typography by character:

- Interface sans: a geometric humanist sans in light (300),
  book (400), and medium (500) weights. Labels are small, uppercase, and
  letterspaced (measured tracking up to 0.16em on the widest labels).
  Buttons, footer labels, and utility text use this voice.
- Display serif: a high-contrast Didone-style serif at regular weight
  for the large slide headlines — thin horizontals, bracketed serifs,
  tight leading, sentence case, never letterspaced.
- Body copy is the sans at book weight, 1rem, generous line-height,
  muted gold for secondary paragraphs and black for primary text.
- Numerals in progress indicators use the sans at medium weight so
  "01 / 04" reads as an engraved counter, not a dashboard metric.

## §2 The full-viewport stage and slide carousel

The page is a fixed stage: width 100%, height exactly one viewport
(measured page height equalled the viewport height at both 1440×900 and
390×844, so there is no document scroll). The background of the root
element itself transitions colour when the theme changes (see §8A), so
theme switches wash across the whole stage rather than snapping.

Slides are list items positioned absolute, inset 0, full width and
height, stacked inside the stage. Only one slide is visible at a time.
Each slide contains, in order:

1. A full-bleed placeholder media box covering the stage, labelled with
   its intended content, for example
   `[ Placeholder: amber glass flacon, cream backdrop, soft shadow ]`.
   On dark slides the placeholder is deep bronze at high opacity with
   white label text; on light slides it is cream with black label text.
2. A content column, vertically centred, inset by the container padding
   (1rem on small screens, 1.25rem from the large breakpoint), holding:
   - a small uppercase eyebrow label in muted gold, letterspaced, for
     example "THE GILDED COLLECTION";
   - a display-serif headline of two or three lines, for example
     "Warmth, bottled / at first light";
   - one short paragraph (two lines maximum) in the sans;
   - one pill call-to-action (see §4), for example "Discover the scent".
3. An optional oversized ghost numeral or initial letter behind the
   content column, rendered in flat gold at low opacity, purely
   decorative and hidden from assistive technology.

Four fictional slides are enough to demonstrate the system: an opening
hero slide, a notes/ingredients slide, a ritual/application slide, and a
closing slide with the finder call-to-action. Slide copy is invented;
keep each headline under six words. The incoming slide's content fades
in with the measured page-content opacity transition (§8A); the outgoing
slide is removed after its fade. Do not add parallax, Ken Burns zooms, or
autoplay — none were recorded, and autoplay timing is not recorded.

## §3 Utility bar, footer labels, and colour toggle

A utility bar is fixed to the bottom of the stage (offset roughly
1.5rem from the bottom edge), full width, laid out as a row with
space-between alignment, horizontal padding matching the container, and
pointer-events disabled on the bar itself with pointer-events re-enabled
on its controls, so it never blocks slide content. It fades in on load
with the measured utility-bar opacity transition (§8A, desktop). Its
contents:

- Left: previous-slide control, a minimal text button or chevron in the
  interface sans, uppercase, letterspaced.
- Centre: progress — either "01 / 04" numerals or a row of small dots
  with the active dot filled flat gold and inactive dots muted gold at
  low opacity. Dot size and spacing are not recorded; keep them at or
  below 0.5rem so the bar stays quiet.
- Right: next-slide control, mirroring the previous control.

Below or beside the bar, a footer row sits at the very bottom edge with
two small uppercase labels, one toward the left third and one toward the
right third of the width (measured at roughly 25% and 75% of the stage
width on both viewports). Fictional examples: "MARNELLE ATELIER" on the
left and "EST. MMXXVI" on the right. They are plain labels, not links,
in muted gold.

At the bottom-right corner sits a small round colour-theme toggle,
1.5rem in diameter, filled with the cream colour and ringed with a
hairline so it remains visible on cream. Activating it switches the
stage between the cream theme and an inverted dark theme; the root
background colour transitions over the measured duration in §8A. On
mobile no separate toggle target was recorded, so keep the same control
but ensure a minimum 2.5rem touch area via padding while the visible
disc stays 1.5rem.

The scroll-cue line is a thin full-width line element whose scale
animates in a continuous loop (measured in §8A): it grows and shrinks
along its axis with a strong ease-in-out curve, acting as a quiet
"continue" heartbeat at the bottom of the stage. Render it in flat gold,
height 1px to 2px, transform-origin at its centre, and pause it under
`prefers-reduced-motion`.

## §4 Buttons, dialogue card, and close control

Call-to-action buttons are pills with three measured variants:

- Primary: filled (black on cream slides, cream or flat gold on dark
  slides), uppercase letterspaced sans label, generous horizontal
  padding. On hover-capable devices only (the source gates hover behind
  a hover-and-fine-pointer media query), the fill and label colour swap
  to a pale neutral wash with black text; the inverted "negative"
  variant hovers to black fill with light text. Background and colour
  transition together over the measured 300ms (§8A).
- Secondary: outline-only pill with a hairline border in muted gold,
  transparent fill, same label style.
- Tertiary: text-only underlined label, no fill or border.

A dialogue card pattern is specified for detail views (for example,
tapping a note or ingredient): a white card, width 100% up to a maximum
of about 43rem, border-radius 1.25rem, padding 3rem vertical and 1.25rem
horizontal on small screens, widening to 3rem horizontal from the large
breakpoint. Inside: a display-serif title, body copy, an optional row of
shade dots, and a primary pill action. The card sits over a dimmed stage
(black at reduced opacity). Its entrance timing is not recorded; use the
page-content fade from §8A and note the substitution in a comment.

The close control is a round white button, 2.5rem in diameter, positioned
absolute at the top-right of the card (1rem inset), with a soft shadow
(0 2px 8px black at 15% opacity) and a black × glyph centred inside. On
hover it scales to 1.1 over the measured 200ms transform transition
(§8A). It must have an accessible label such as "Close dialogue".

Shade dots (1rem circles) appear in variant rows inside cards and
product modules; the selected dot gains a hairline ring offset from the
dot. Selection transition timing is not recorded.

## §5 Supporting modules (finder, benefits, ingredients)

The suite's visual language extends to three module types. Build them as
additional slides or card contents, not as a scrolling page, so the
single-viewport rule holds:

- Fragrance finder: a short quiz slide — one question in display serif,
  three answer pills (secondary variant) stacked with even gaps, and the
  utility bar progress reflecting question number. A result state shows
  a placeholder bottle box, the fictional scent name, its three notes,
  and a primary action "Book a consultation" linking to
  `https://marnelle.example/consultation`.
- Benefits: a slide with three short benefit rows, each a small gold
  icon placeholder box (labelled, square, 2rem) beside a medium-weight
  sans heading and one muted line of copy.
- Ingredients: a slide or card listing fictional notes (for example
  "smoked amber", "white fig", "saffron thread") as rows separated by
  hairlines, each row with a shade dot in a related tone produced from
  the palette at varying opacity.

Prices, where shown, are fictional and formatted plainly, for example
"€145 — 75 ml". Store information, if included, uses an invented address
such as "12 Via delle Rose, Milan" and the `.example` contact above.

## §6 Layout rhythm and spacing

Spacing follows a rem scale with container padding of 1rem, rising to
1.25rem at the large breakpoint (64rem). Content columns are capped at a
readable measure (roughly 36–43rem) and centred or left-aligned against
the container edge depending on the slide; never let text touch the
stage edge. Vertical rhythm inside a slide: eyebrow, then headline with
a gap of about 1rem, paragraph at 1.5rem, call-to-action at 2.5rem.
Corner radii are measured: 1.25rem for cards, 0.75rem and 0.5rem for
smaller panels and media boxes, fully round (50%) for dots, toggles, and
the close button, and pill radius for buttons. Shadows are rare and
soft: only the close button and dialogue card cast one, always black at
10–15% opacity with a small blur. Hairlines are muted gold at low
opacity, 1px.

## §7 Interaction summary

- Next/previous controls and progress dots step through slides; the
  content fade in §8A plays on each change. Keyboard arrows do the same,
  and focus moves to the new slide headline (tabindex -1) for screen
  readers, with an aria-live polite announcement of the slide title.
- The colour toggle inverts the theme with the root background
  transition; text and button variants swap accordingly and the choice
  persists for the session only.
- Dialogue cards open from note/ingredient rows and close via the round
  close button, the dimmed backdrop, or Escape; focus is trapped while
  open and returned to the opener on close.
- Hover states exist only where a fine pointer is present; on touch
  devices buttons show a pressed state instead, timing not recorded.
- Layout-change (shared-element) transitions between states use the
  measured 500ms custom-eased flip in §8A where an element moves between
  the slide and a card; do not apply it to unrelated elements.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet
values, then script literals. Loader, preloader, and spinner artifacts
are excluded from the genuine counts. Genuine rendered events: desktop 4
of 7 raw events (5 started, 2 cancelled; 1 loader start excluded),
mobile 3 of 5 raw events (3 started, 2 cancelled). No consent control
was clicked in either pass; the single desktop click target was the
round cream colour toggle, and mobile had no click targets.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Page content on load / slide enter | Opacity fade in | 300ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Rendered, desktop + mobile |
| Root element on theme change | Background-colour wash | 300ms | ease | Rendered, desktop + mobile |
| Utility bar on load | Opacity fade in | 300ms | ease | Rendered, desktop; mobile not recorded |
| Scroll-cue line, continuous | Scale loop, transform sampled shrinking/growing | 3500ms, infinite iterations | Per-keyframe cubic-bezier(0.645, 0.045, 0.355, 1) at 0% / 40% / 60% / 100% | Rendered, desktop + mobile |
| Primary button hover | Background-colour and colour swap | 300ms | Not separately recorded in shorthand | Measured stylesheet |
| Button / icon transform states | Transform transition | 200ms | Not separately recorded in shorthand | Measured stylesheet |
| Opacity utility states | Opacity transition | 300ms | Not separately recorded in shorthand | Measured stylesheet |
| Close button hover | Scale to 1.1 | 200ms | Not separately recorded in shorthand | Measured stylesheet |
| Shared-element layout flip | Position/size interpolation | 500ms | Custom curve M0,0 C0.403,0.005 0.404,0.356 0.446,0.504 0.495,0.68 0.54,1.004 1,1 | Script literal |
| Route/view enter and leave | Opacity from/to 0 | 500ms | Not recorded | Script literal |
| Programmatic scroll-to | Scroll position | Not recorded | power2.inOut | Script literal |
| Slide autoplay advance | Slide change | Not recorded | Not recorded | Not observed |
| Dialogue card entrance | Card appear | Not recorded | Not recorded | Not observed |
| Shade-dot selection | Ring/state change | Not recorded | Not recorded | Not observed |
| Progress-dot change | Active state change | Not recorded | Not recorded | Not observed |

Excluded artifacts, measured but not genuine content motion: the
full-screen loader fade (opacity, 300ms, ease, rendered on desktop), a
preloader progress tween (2000ms, power2.inOut, repeating with yoyo, from
script literals), and a circular dash spinner (1500ms, ease-in-out,
infinite, from the stylesheet). Do not replicate a branded loader; a
plain cream stage that fades content in is sufficient.

## Responsive

Both viewports were captured successfully. Desktop was rendered at
1440×900 and mobile at 390×844; in both cases the measured page height
equalled the viewport height, confirming the fixed single-screen stage
with no document scroll. The utility bar, footer labels, slide stack,
and cue line were present in both. Differences honestly noted: the
utility-bar fade was recorded on desktop only (mobile: not recorded),
and the colour toggle was a click target on desktop while mobile
recorded no click targets, so its mobile placement is specified from
the desktop pattern with an enlarged touch area.

Breakpoints measured in the source system: 480px, 640px, 768px, 1024px,
1280px, 1440px, and 1920px, with stylesheet media queries principally at
48rem and 64rem, plus orientation queries (portrait and landscape) and a
hover-capable fine-pointer query gating button hovers. Apply them as
follows: below 768px the content column is full-width with 1rem padding,
headline size steps down, and the dialogue card padding is 3rem by
1.25rem; from 1024px container padding rises to 1.25rem and card
horizontal padding to 3rem. In portrait orientation the placeholder
media fills the stage and content anchors toward the lower third above
the utility bar; in landscape the content column centres vertically.
Nothing between the two captured sizes was directly rendered, so
intermediate widths are interpolated from these breakpoints, not
verified pixel-for-pixel.

## What does not exist

- No scrolling document, article body, or long-form page below the stage.
- No header navigation bar, mega-menu, search field, cart, or checkout.
- No cookie or consent banner, marketing popup, or newsletter gate.
- No autoplay carousel timing, parallax, video background, or WebGL
  scene is specified; none were recorded as genuine motion.
- No real photography, logos, product imagery, or brand artwork — every
  visual is a labelled placeholder box.
- No account, login, wishlist, or user-generated content.
- No footer link farm; only the two small corner labels exist.
- No prices, store lists, or contact details beyond the fictional
  examples given above.

## Build

Build a single static page: one HTML file, one stylesheet, and one small
script. Structure: a stage element containing an ordered list of slide
items (absolute, inset 0), the utility bar (fixed, bottom), the footer
labels, the colour toggle button, the cue line, and a dialogue element
for detail cards. Theme switching toggles a data attribute on the root
element; the root background-colour transition and button variants key
off it. Slide stepping toggles the active slide class and replays the
300ms content fade; the cue line runs its 3500ms infinite keyframe loop
with the per-keyframe easing from §8A. Buttons, dots, toggle, and close
control follow §3–§4 exactly, including the fine-pointer hover gate.
Placeholder media boxes carry visible labels and aspect-ratio styling.
All copy is the fictional Marnelle copy from this specification; contact
links use `https://marnelle.example/` paths and
`atelier@marnelle.example`. No external fonts, images, analytics, or
third-party scripts.

## Verify

- Stage height equals viewport height at 1440×900 and 390×844 with no
  document scrollbar in either.
- Only the seven §1 hex values appear in the stylesheet; every other
  tone is opacity over those colours.
- Slide change plays a 300ms opacity fade with
  cubic-bezier(0.445, 0.05, 0.55, 0.95); theme toggle washes the root
  background over 300ms with ease.
- The cue line loops at 3500ms with the §8A keyframe easing and stops
  under `prefers-reduced-motion`.
- Primary button hover swaps fill and label over 300ms on fine-pointer
  devices only; close button scales to 1.1 over 200ms.
- No consent banner, popup, real brand name, real domain, or
  non-`.example` contact appears anywhere in the build.
- Keyboard-only pass: arrows step slides, Escape closes the dialogue,
  focus is visible on every control, and slide changes are announced.
- Every media region is a labelled placeholder box; no external asset
  requests are made.
