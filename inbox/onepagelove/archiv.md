---
title: Object Ledger — Minimal Holding Page with Cycling Artefacts
sourceUrl: https://www.archiv.systems/
siteType: Tech & SaaS
author: tole
tags: holding-page, waitlist, carousel, minimal, one-page
---

# Object Ledger — Minimal Holding Page with Cycling Artefacts

## Role

You are a front-end developer building a single-screen holding page for a
fictional collection app called Object Ledger. The page has exactly one job:
explain the product in one sentence, show a slowly cycling sequence of
photographed physical objects in the centre of the screen, and collect an
email address for a beta waitlist. A second, alternate state replaces the
waitlist form with a single external beta-programme button, and a third,
separate route renders a phone-shaped "open this profile in the app" card.
Everything else — navigation, footer, feature lists, pricing, social links —
does not exist and must not be invented.

## Goal

Reproduce the measured layout, palette, typography, spacing, states, and
motion of the reference holding page as closely as possible using placeholder
media and fictional copy. The result should feel almost empty: a warm
off-white field, a large wordmark in the top-left, one small sentence in the
top-right, a square object photograph breathing in the exact centre, and one
small white pill-shaped action anchored near the bottom centre. The restraint
is the design; do not decorate it.

## Rules

- One viewport, no scrolling on desktop: the page is exactly 100dvh tall with
  overflow hidden. On narrow screens it becomes a spaced vertical column
  that may grow to the full small-viewport height.
- Use only the seven measured hex values listed in §1. Do not introduce
  additional brand colours, gradients, shadows (beyond the one measured
  inset hover ring), or rounded-card chrome.
- All copy is fictional. The wordmark is a placeholder logotype image; the
  tagline, waitlist copy, and button labels below are the exact strings to
  ship. No real product, company, programme, or object-brand names anywhere.
- All links point to `.example` destinations. The email form is a front-end
  replica: validate, show the success state, but do not wire it to a real
  endpoint. Never submit anything during verification.
- Object photographs are placeholders: square, object-centred product-style
  images on a background that blends with the page field, `object-fit:
  contain`, decorative (`alt=""`, container `aria-hidden="true"`).
- No cookie or consent banner, no modal, no toast system, no analytics UI.
- Motion is limited to what §8A records. Do not add entrance animations,
  parallax, scroll reveals, or hover lifts that were not observed.
- Respect `prefers-reduced-motion: reduce` by not cycling the carousel, and
  pause cycling while the document is hidden.
- Keep the semantic structure: one `main`, one `h1` wrapping the wordmark
  image, a paragraph tagline, a labelled email input, and a live-region
  status line for the waitlist copy.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, no others:

| Hex | Role |
| --- | --- |
| `#f1efec` | Page background field (body and holding page) |
| `#efedea` | Theme colour / profile-route backdrop default |
| `#000000` | Ink: tagline, input text, focus outlines, hover ring |
| `#ffffff` | Action pill background; profile button text |
| `#7e7e7e` | Waitlist status line text |
| `#bfbfbf` | Email placeholder text |
| `#00c35b` | Profile-route "open in app" button background only |

The two warm off-whites are nearly identical; the page field is the slightly
lighter `#f1efec`, while the browser theme colour and the profile backdrop
default to `#efedea`. The green appears nowhere on the homepage states — it
belongs exclusively to the profile route described later. There are no
gradients, no drop shadows at rest, and no borders except the measured
inset hover ring and focus outlines.

Typography is a neutral grotesque sans throughout — a Helvetica-class
grotesque with tight, even spacing, antialiased, with geometric-precision
text rendering. Only regular (400) and medium (500) weights are used. The
profile-route button uses a slightly warmer humanist sans of the same
general character at medium weight; if only one family is available, use
the grotesque everywhere rather than substituting a display face.

Measured type sizes:

- Tagline: 14px, weight 400, line-height 26.788px on desktop (21.8px in the
  narrow layout), letter-spacing 0, single line on desktop.
- Waitlist status line: 11px, weight 400, grey `#7e7e7e`, centred, one line
  on desktop (line-height 46.467px inside its reserved band), wrapping at
  18px line-height on narrow screens.
- Email input text: 14px, weight 400, letter-spacing -0.28px, placeholder
  in `#bfbfbf` at full opacity.
- Beta button label (alternate state): 15px, weight 500, letter-spacing
  -0.3px, never wrapping.
- Profile caption: 18px, weight 400, line-height 1.22, centred.
- Profile button label: 18px, weight 500, line-height 25.335px.

Corner radii are measured and specific: 16px on the bottom action pill
(both the waitlist form and the beta button), about 6px on the small
cropped icon inside the beta button, 44px on the profile card shell, and
48px on the profile button. The carousel image itself has square corners.

## §2 Holding frame

The desktop composition is absolutely positioned inside a full-viewport
stage. The stage is `100vw` by `100vh` (with `100dvh` and a `100svh`
minimum), overflow hidden, background `#f1efec`. Nothing scrolls and there
is no scrollbar. Four elements float on this field:

1. Wordmark, top-left.
2. Tagline, top-right.
3. Square carousel, dead centre.
4. One bottom-centre action, with an optional small status line above it.

The bottom action sits on a baseline defined as `clamp(32px, 7.75vh, 62px)`
from the bottom edge, plus the device safe-area inset. Both action variants
(waitlist form and beta button) share the same footprint: 236px wide,
51px tall, horizontally centred with a -50% X translation. Only one variant
is visible at a time; the other is removed with the `hidden` attribute.
Which variant shows is a configuration decision (open beta vs. waitlist),
not a user toggle — build both, ship the waitlist variant visible, and keep
the beta variant one attribute flip away.

## §3 Wordmark and tagline

The wordmark is the page `h1`, containing a single logotype image with the
fictional product name as its alt text. On desktop it is positioned at
`top: 5.375vh; left: 3.889vw`, sized `min(28.542vw, 411px)` wide with a
411:77 aspect ratio, image contained. It is large — roughly 411px wide on
a 1440px viewport — and it is the only branding on the page. It is not a
link and has no hover state.

The tagline sits opposite it: `top: 5vh; right: 3.264vw`, width
max-content, never wrapping on desktop, 14px regular ink. Its exact copy:

> A collection system for organising and identifying the physical world.

That sentence is the entire product explanation. Do not add a subheading,
feature bullets, or a second paragraph. On very narrow screens a forced
line break appears after "organising and" (see Responsive), and in the
narrow layout's waitlist state the tagline is hidden entirely, because the
status line takes its explanatory role.

## §4 Centre carousel

The visual centre is a square stage, `min(37.222vw, 536px)` wide, aspect
ratio 1:1, centred with `top: 50%; left: 50%` and a -50%,-50%
translation, overflow hidden, pointer-events none. Inside it, ten object
photographs are stacked absolutely, each filling the square with
`object-fit: contain`. Exactly one carries the visible class (opacity 1);
the rest are opacity 0. There are no captions, arrows, dots, thumbnails,
or progress indicators, and the whole stage is `aria-hidden`.

The ten placeholder subjects, in cycle order, are ordinary physical things
photographed like catalogue artefacts: an audio console, a leather chair,
a carved figure, a blue baseball cap, a painted fire hydrant, a hardback
book, a metal cup sculpture, a layered coloured drink, a wooden pepper
mill, and a beige utility truck. Keep that spirit — mundane objects treated
as museum pieces — but use generic placeholder imagery; no brand names in
file names, alt text, or captions (there are no captions).

Cycling behaviour is specified in §8A. In short: the visible class advances
to the next image on a fixed interval, wrapping from the tenth back to the
first, and each change crossfades. The first image loads eagerly with high
fetch priority; the rest may decode asynchronously. If fewer than two
images exist, or the user prefers reduced motion, the first image simply
stays.

## §5 Waitlist state (the shipped state)

Above the bottom pill, centred, is the status line in 11px grey:

> The current beta testing round is full, sign up for the waitlist below

It is a polite live region, width max-content capped at the viewport minus
32px, positioned 68px above the action baseline. Its copy is stateful (see
below) but its position and styling never change.

The pill itself is a white (`#ffffff`) 236×51px form with 16px radius,
flex row, padding `1px 10px 3px 14px`. Inside: a visually hidden label
"Email address", a borderless transparent email input (placeholder "Email
waitlist", `autocomplete="email"`, `inputmode="email"`, required), and a
27×27px transparent submit button containing a simple right-arrow glyph,
with the accessible name "Join the beta waitlist". The input flexes to
fill; the arrow is fixed at the right edge. There is no visible border on
the pill at rest — it reads as a white lozenge floating on the warm field.

Interaction states, all measured:

- Focus within the form: 2px solid ink outline, 3px offset, around the
  whole pill. The input itself shows no outline.
- Submit with an invalid or empty email: native validation reporting; the
  form does not submit and nothing else changes.
- Submitting a valid email: input and button disable (button at 45%
  opacity, default cursor) while the request is in flight.
- Success: the form gains a success class, the input's value becomes
  "You're on the list", and the status line changes to "We'll email you
  when more beta spots open." Fields stay disabled.
- Failure: the status line changes to "We couldn't add you right now.
  Please try again.", fields re-enable, and focus returns to the input.
- A configuration-missing fallback message exists: "Email signup is being
  connected. Please try again shortly."

In this replica the submit handler is front-end only: validate, then show
the success state. Do not post to any real endpoint.

## §6 Open-beta state (alternate configuration)

When the configuration mode is "open" instead of "waitlist", the status
line and form are hidden and the same 236×51px footprint holds a single
white pill link, 16px radius, flex row with an 8px gap and padding
`1px 19px 3px 14px`. At its left is a small cropped programme icon: a
23×22.387px window with about 6px radius clipping a wider icon strip
behind it. The label is 15px medium, letter-spacing -0.3px:

> Get the beta on the testing programme

The link points to a `.example` destination in this replica. Hover (only
on hover-capable, fine-pointer devices) draws an inset 1px ink ring via
box-shadow; keyboard focus shows the same 2px outline with 3px offset as
the form; the active state scales the pill to 0.99. This state was not the
live configuration during capture, so its motion is CSS-measured only —
see §8A. Build it fully, but ship it hidden.

## §7 Profile-link route (separate screen)

A separate route (a username in the path) replaces the holding content
with a phone-shaped card. This screen was specified from the stylesheet
and markup only; it was not part of the captured homepage session, so treat
its motion as CSS-measured, not render-observed.

The card shell is `min(100vw, 402px)` wide and `min(100dvh, 820px)` tall,
44px radius, centred on a backdrop whose colour defaults to `#efedea` and
can be recoloured per profile to match the featured object's photograph.
Inside, all absolutely positioned and horizontally centred:

- The wordmark again, top 72px, width `min(300px, 100% - 72px)`, same
  411:77 ratio.
- One square object photograph, top 246px, width
  `min(273px, 100vw - 96px)`, contained, fading in when loaded.
- A caption at top 617px, 18px regular, centred, max-width the card minus
  48px: "Open @username's profile in Object Ledger" with the fictional
  username substituted.
- A full-width action button pinned 24px from the bottom: width
  `min(354px, 100% - 48px)`, height 63px, 48px radius, background
  `#00c35b`, white 18px medium label "Open in App" left-aligned with 25px
  left padding, and a 39×39px circled diagonal-arrow icon at the right.
  Focus shows a 2px white outline inset by 5px; active scales to 0.99
  while keeping the centring translation.

On narrow screens the shell loses its radius and fills the viewport. On
short or very narrow screens (max-width 360px or max-height 760px) the
logo, object, and caption switch to percentage tops (8.8%, 30%, 75.25%)
and the object width cap tightens to the viewport minus 72px.

## §8A Motion Table

Evidence order: rendered capture first, then stylesheet values, then
script literals. Rendered capture (desktop 1440×900 and mobile 390×844)
recorded one genuine motion signature, repeated: the carousel crossfade.
Everything else below is labelled with its evidence level; anything not
observed is "not recorded" and must not be invented.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Interval timer, live configuration | Carousel images | Crossfade: outgoing opacity 1→0, incoming 0→1, one visible class moves | 225ms fade, advancing every 500ms | ease | Rendered: 62 started transitions desktop, 60 mobile, all opacity 225ms ease; interval from live configuration |
| 2 | Interval timer, fallback configuration | Carousel images | Same crossfade | 520ms fade cap, advancing every 4000ms | ease | Script + stylesheet: fade = clamp(60, 520, interval × 0.45) |
| 3 | Document hidden / visible | Carousel timer | Cycling pauses while hidden, resumes on return | — | — | Script |
| 4 | `prefers-reduced-motion: reduce` | Carousel | No cycling; first image static | — | — | Script |
| 5 | Hover (fine pointer only) | Beta pill (hidden state) | Inset 1px ink ring fades in via box-shadow | 160ms | ease | Stylesheet only; state not live during capture |
| 6 | Press | Beta pill / profile button | Scale to 0.99 | not recorded (no transition declared) | — | Stylesheet |
| 7 | Focus / focus-within | Beta pill, waitlist form | 2px outline appears | not recorded (instant) | — | Stylesheet |
| 8 | Image load | Profile object photo | Opacity 0→1 | 220ms | ease | Stylesheet only; route not captured |
| 9 | Page load | Whole holding page | No entrance animation observed | — | — | Rendered: no load animations |
| 10 | Scroll | — | Page does not scroll on desktop; no scroll motion | — | — | Rendered |

Notes on the headline motion: the live configuration cycles unusually
fast — a new object every 500ms with a 225ms ease crossfade, so the centre
image is in near-constant gentle flux, like a flipbook of artefacts. The
fallback configuration (used if configuration loading fails) is calmer:
4000ms interval with the fade capped at 520ms. Implement the fade duration
as a CSS variable set from the interval using the measured formula
`clamp(60ms, 520ms, round(interval × 0.45))`, ship the live 500ms/225ms
pairing, and keep the fallback values in code. Cancelled transition events
in capture are the outgoing fades being superseded at this pace; they are
part of signature 1, not separate motion. No keyframe animations exist
anywhere in the stylesheet.

## Responsive

One main breakpoint at max-width 900px, plus two refinements. Behaviour
between 901px and wide desktop is fluid via the vw/vh positioning above;
that range was captured at 1440×900 only, so intermediate widths are
stylesheet-derived, not render-verified.

At or below 900px the absolute composition dissolves into a centred flex
column: full small-viewport height, space-between distribution, 28px gaps,
32px (or safe-area) top and bottom padding, horizontal overflow hidden.
Order top to bottom: wordmark, tagline, carousel, status line, action.
Measured changes:

- Wordmark: static, width `min(59.524vw, 300px)`.
- Tagline: static, centred, wraps within the viewport minus 50px,
  line-height 21.8px. In waitlist mode at this width the tagline is
  hidden entirely — the status line carries the message.
- Carousel: static, width `min(99.008vw, 499px)`, still square, still
  cycling with the same 225ms crossfade (render-verified at 390×844).
- Status line: static, width viewport minus 30px, wraps, 18px line-height.
- Action pill: static, same 236×51px footprint.
- Profile shell: full-viewport, radius removed.

At or below 477px the tagline's forced break activates, splitting it after
"organising and" when it is shown. At max-width 360px or max-height 760px
the profile route switches to the percentage positioning in §7. The
mobile capture at 390×844 confirmed the waitlist column, hidden tagline,
and identical carousel motion; other narrow widths are stylesheet-derived.

## What does not exist

- No navigation, menu, header bar, or footer.
- No feature list, screenshots section, testimonials, pricing, FAQ, or
  app-store badges.
- No social links, share buttons, or contact address.
- No carousel controls: no arrows, dots, captions, or swipe handling.
- No cookie/consent banner, modal, drawer, toast, or tooltip.
- No dark mode; the warm off-white field is the only theme.
- No loading spinner or skeleton; the first object image is simply there.
- No hover state on the wordmark, tagline, carousel, or waitlist pill
  (only the hidden beta pill has the inset-ring hover).
- No entrance, scroll, or parallax animation of any kind.

## Build

Build a single static page (plus the profile route as a second view or a
path-parameterised variant). Structure:

- `main` stage → holding content wrapper (mode data attribute: waitlist or
  open) containing the `h1` wordmark, carousel stage with ten stacked
  placeholder images, tagline paragraph, status line (live region),
  waitlist form, and the hidden beta link; plus the hidden profile
  section for the alternate route.
- Configuration object in script: mode, cycle interval (500 live /
  4000 fallback), image list, and the fade-duration formula from §8A.
  Apply the mode by toggling `hidden` on the two action variants and the
  status line; set the fade CSS variable on the carousel.
- Carousel engine: advance the visible class on a timeout chain (not a
  fixed interval, so hidden-document pausing is clean), wrap the index,
  clear the timer on `visibilitychange` to hidden, resume on visible,
  and skip starting entirely under reduced motion or with fewer than two
  images.
- Waitlist handler: prevent default, native validity check with
  `reportValidity()`, disable fields, then show the measured success copy.
  No network call in the replica.
- Placeholder media: ten square object images with backgrounds blending
  into `#f1efec`; a wordmark logotype image at 411:77; a small arrow
  glyph for the submit button; a cropped icon for the beta pill; a
  circled diagonal-arrow SVG for the profile button.
- All hrefs to `.example` destinations. No external fonts, trackers, or
  third-party requests.

## Verify

- Desktop 1440×900: no scrollbar; wordmark top-left about 411px wide;
  tagline one line top-right; carousel square about 536px, centred;
  status line and 236×51px white pill bottom-centre on the measured
  baseline; background `#f1efec`.
- Carousel advances every 500ms with a 225ms ease crossfade, wraps after
  the tenth image, pauses when the tab is hidden, and stays static under
  reduced motion. Only opacity animates — no movement, scale, or blur.
- Waitlist: empty submit shows native validation; valid submit disables
  fields and swaps in "You're on the list" plus the success status line;
  focus-within shows the 2px outline at 3px offset.
- Flip the mode to open: form and status line hide, beta pill appears in
  the same footprint, hover draws the inset ring over 160ms, press scales
  to 0.99.
- Mobile 390×844: centred column, tagline hidden in waitlist mode,
  carousel near full width and still crossfading at 225ms, pill reachable
  above the safe-area inset.
- Profile route: 402×820 card, 44px radius, green `#00c35b` button,
  object photo fades in over 220ms; narrow screens go full-bleed.
- Palette audit: only the seven §1 hex values appear. Copy audit: no real
  brand or programme names; every link is a `.example` destination.
