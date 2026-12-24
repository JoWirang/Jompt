---
title: Glidehaven — Drive-Through Parking Trial
sourceUrl: https://testdrive.metropolis.io/
siteType: Tech & SaaS
author: tole
tags: interactive-journey, parking, product-tour, step-flow, violet
---

# Glidehaven — Drive-Through Parking Trial

## Role

You are a front-end developer building a single-screen, story-driven product
trial for a fictional checkout-free parking network called Glidehaven. The
whole experience lives in one full-viewport stage: instead of scrolling a
marketing page, the visitor plays through a short guided drive — pick a car,
drive in, join in seconds, drive out — while an illustrated scene animates
around the copy. Treat it as an interactive demo, not a landing page with
sections stacked down a scrollbar.

## Goal

Recreate the feeling of a polished, award-style guided tour: a brief loading
moment, a split-text title reveal over a moving backdrop, then a sequence of
numbered steps the visitor advances with pill buttons and arrow prompts. Two
short paths exist — a first-time visitor path (join once, then pay
automatically on exit) and a returning member path (drive in anywhere, just
drive out). Every step swaps copy and scene state with soft, overlapping
fade-and-rise transitions; nothing ever hard-cuts.

## Rules

- One viewport, no page scroll: the stage is exactly the height of the
  window and step changes replace content in place.
- All copy, brand names, people, places and numbers are fictional and written
  fresh for Glidehaven. Contact details, if shown, use `.example` addresses
  only, e.g. `hello@glidehaven.example`.
- Media is represented by clearly labelled placeholder boxes (for example
  `[Backdrop video placeholder]`, `[Car illustration placeholder]`,
  `[QR code placeholder]`) with the intended aspect ratio noted. Never hotlink
  real imagery.
- No cookie or consent banner of any kind is built or replicated.
- Motion timings come only from the measured values in §8A. Where a timing is
  marked "not recorded", choose a tasteful value in the same family and do
  not present it as measured.
- Buttons must be real `<button>` elements, steps must be reachable by
  keyboard, and the step navigation must expose the current step to assistive
  technology.
- Respect `prefers-reduced-motion`: collapse the long fades to near-instant
  opacity changes and stop the backdrop loop.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, used everywhere; do not introduce others):

- Primary violet `#5f59ff` — main buttons, active step markers, accents,
  highlighted words.
- Deep violet `#3731dd` — pressed/hover depth for primary surfaces and
  darker scene shading.
- Lavender tint `#e0e2fb` — soft panels, scene sky washes, inactive chips;
  also used at roughly 40% opacity as a translucent overlay.
- Ink `#1c1c1c` — all primary text and the wordmark.
- Mist grey `#eaeaea` — hairlines, inactive tracks, quiet panel fills.
- White `#fff` — stage background and card surfaces; near-white translucent
  white for frosted chips over the scene.
- Signal green `#0f8f4d` — reserved for the single "complete" confirmation
  state, on a pale green wash described in words only.

Type character: one geometric-humanist sans family throughout — clean,
slightly rounded letterforms, tight tracking on display sizes, comfortable
line-height on body text. No serif, no mono, no second display face. Sizes
are fluid and clamped, scaling with the smaller of viewport width and a
16:9-ish height reference so the composition never overflows the stage:

- Display headline: fluid between about 42px and 96px.
- Step headline: fluid between about 32px and 60px.
- Sub-headline / large body: fluid between about 24px and 40px.
- Body copy: fluid between about 14px and 21px; small UI text 14–16px.
- Eyebrow labels ("Step 1", "Step 2" …): small, medium weight, ink or
  violet, never uppercase-shouted.

Shapes: pill buttons and chips (fully rounded ends), small-radius cards
(about 0.4rem), circular step dots and arrow buttons. Shadows are barely
there — a whisper of black at about 8% opacity under floating panels.

## §2 Stage and chrome

The stage fills the viewport with a white base. A slim header sits over the
scene: wordmark on the left (a compact geometric logotype with a small
triangular/roofline glyph, drawn as inline SVG shapes), and on the right a
quiet text link "About Glidehaven", a "Get in touch" link, and a "Start
again" pill button that resets the journey to step one. A second, smaller
row or corner cluster carries the step navigation: three circular markers
labelled Step 1, Step 2, Step 3 with a tooltip-style label on hover/focus,
the active marker filled violet. A "Skip to content" link is the first
focusable element. Footer credit line is minimal — a single small line in a
corner, e.g. "Made with care by Studio Northlight" — and never competes with
the scene.

## §3 Loading and intro

On first load a minimal loader shows a large percentage counter counting
toward 100 over the plain stage. As loading completes, the backdrop scene
fades and settles in (a full-bleed illustrated or video-style parking
environment, represented by `[Backdrop video placeholder — muted loop,
poster frame of a bright parking entrance]`), and the title "Glidehaven
Drive-Through" reveals as split text: each word/line rises from behind a
mask while fading in, staggered so the headline assembles rather than
appears. A short supporting line follows ("See how a camera, a plate and one
membership remove the ticket machine forever"), then two entry choices:
"See how it works" and "How to sign up". Header elements fade in with small
delays after the title, the logo mark's glyph sliding into place.

## §4 Step 1 — Choose your car

Headline: "Which are you driving?" Supporting line: "Choose your car and
colour." The scene centre holds `[Car illustration placeholder — side
profile, recolours live]`. Below or beside it, a row of selectable car
silhouettes (three fictional shapes: a compact hatch, a family estate, a
tall crossover) and a row of circular colour swatches. Selecting a swatch
recolours the car illustration and marks the swatch with a violet ring;
selecting a silhouette swaps the shape with the standard fade-rise. A primary
pill button "I'm ready" advances. Selections persist through the rest of the
journey — the chosen car is the one that drives in and out in later steps.

## §5 Step 2 — Drive in (first-time path)

Headline: "First time at Glidehaven?" Body: "Drive in, become a member once,
and pay seamlessly when you leave." A large circular arrow button pulses
gently as the call to action, captioned "Tap the arrow to drive in". Pressing
it animates the chosen car across the scene toward an entrance gantry
`[Entrance gantry placeholder — camera arch over a single lane]`; a scanning
highlight sweeps the plate area. A secondary text button, "Learn more about
dynamic signage", opens a small overlay card explaining that signs update
live with availability and pricing; it closes back to the step without losing
state. After the drive-in, an information panel states: "On entry, our camera
reads your plate and starts your visit." Buttons: "Continue" and a quiet
"Learn about our technology" link-style button.

## §6 Step 3 — Join by QR

Headline: "Scan the code to get started." Body: "Membership links your
account to your plate, so every visit is checkout-free." A large
`[QR code placeholder — square, quiet zone preserved]` card sits centre
stage with the hint "Hover over the code and click" on pointer devices;
hovering lifts the card slightly and reveals a violet frame. Clicking (or
tapping) advances to the sign-up mock.

## §7 Step 4 — Sign-up mock and confirmation

Headline: "Signing up is simple." Body: "Add your contact, vehicle and
payment details, and you're good to go." Three stacked field rows are shown
as a non-functional but realistic mock: "Phone number", "Licence plate",
"Payment details", each a white rounded field with a mist-grey hairline and
placeholder text. A "Continue" pill validates nothing and simply plays the
completion state: the fields collapse away, a green confirmation panel
appears with a check mark and the line "Sign-up complete", then a "Continue"
button moves on. No real data is collected, stored or transmitted; the mock
must say so in small print ("Demo only — nothing you type leaves this
page").

## §8 Step 5 — Drive out, and the member path

Headline: "Drive out when you're ready." Body: "Groceries, a friend's place,
the commute home — wherever you're heading, automatic payment on exit gets
you there quicker." The arrow button returns, captioned "Tap the arrow to
drive out"; pressing it sends the car out through the gantry, a small
receipt-style chip ("Visit complete — paid automatically") floats up and
fades. A quiet button offers "Learn about validations".

The member path (reached from the entry choices or after completing the
first-time path) is shorter and reuses the same stage: Step 2 becomes "As a
member, every Glidehaven location is open to you" with body copy about a
network spanning hundreds of fictional cities, an arrow to drive in, and a
"Learn about passes" button; Step 3 becomes "Just drive out. That's it."
with body copy contrasting the experience with cards, cash and paper
tickets, an arrow to drive out, and a "Learn about monthly plans" button.
"Start again" in the header always returns to Step 1 with the car choice
kept.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Durations below are milliseconds. Anything not observed
is marked "not recorded" — do not invent a number for it.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Load complete | Split-text headline spans | Rise from mask + fade in, staggered per span | transform 600, opacity 900 | cubic-bezier(0.39, 0.09, 0.27, 1) | rendered, both viewports |
| 2 | Load complete | Backdrop scene layer | Fade/settle into place behind copy | transform 1000 | cubic-bezier(0.39, 0.09, 0.27, 1) | rendered, desktop |
| 3 | Intro sequence | Header / supporting copy blocks | Fade in with long staged delays (about 2800–3500 delay after start) | opacity 800 | cubic-bezier(0.39, 0.09, 0.27, 1) | rendered, both viewports |
| 4 | Step change | Step copy block | Fade + rise in; outgoing block fades first | transform 600, opacity 900 | cubic-bezier(0.39, 0.09, 0.27, 1) | rendered + stylesheet |
| 5 | Step change | Eyebrow / label wrappers | Fade in slightly after headline | opacity 600–800, delay about 200 | cubic-bezier(0.3, 0.8, 0.45, 1) | stylesheet |
| 6 | Hover / focus | Primary pill button | Background deepens toward deep violet; label rolls/slides | background 600; label transform 400 | cubic-bezier(0.3, 0.8, 0.45, 1) | rendered + stylesheet |
| 7 | Hover | Step-nav markers, chips | Scale/colour shift | transform 400 | cubic-bezier(0.125, 0.425, 0.27, 1) | rendered + stylesheet |
| 8 | Hover | Logo glyph | Glyph slides vertically into place | transform 250 | cubic-bezier(0.55, 0, 0.1, 1) | stylesheet (inline) |
| 9 | Press arrow | Car crossing the scene | Translate across stage toward/away from gantry | 650 typical; longer scene beats 700–2000 | power2.out family (script literal) | script literals |
| 10 | Scene beats | Panels, chips, receipt | Sequenced entrances with delays about 100–900 | 300–1200 | power2.out / power1.out (script literal) | script literals |
| 11 | Colour / car select | Car illustration | Cross-fade to new colour/shape | not recorded | not recorded | — |
| 12 | QR hover | QR card | Lift + violet frame reveal | not recorded | not recorded | — |
| 13 | Loader | Percentage counter | Count 0 → 100 | not recorded | not recorded | — |
| 14 | Idle | Arrow call-to-action | Gentle attention pulse | not recorded | not recorded | — |

Signature easing families to reuse: the long soft `cubic-bezier(0.39, 0.09,
0.27, 1)` for entrances, the snappier `cubic-bezier(0.3, 0.8, 0.45, 1)` for
UI feedback, and `cubic-bezier(0.125, 0.425, 0.27, 1)` for small hover
shifts. Stagger headline spans by roughly 100–120ms. Overlap outgoing and
incoming step content so the stage is never empty.

## Responsive

Desktop (1440×900 reference): header spread across the top, step markers top
right, scene fills the stage, copy block anchored lower-left or centre-left
with the car scene to the right, arrow button large and circular. The fluid
type scale keys off the smaller of width and a 16:9 height reference, so
short wide windows shrink type instead of clipping.

Mobile (390×844 reference): the same single-stage journey stacks — wordmark
and step markers compress into one top row, headline and body sit above the
scene, the car and gantry scale down proportionally, and the primary pill /
arrow actions dock near the bottom within thumb reach. "Hover over the code"
becomes "Tap the code". Colour swatches and car silhouettes remain a single
scrollable row. Verified behaviour: the intro split-text reveal and staged
fades run on mobile with the same 600/900ms pairing; the backdrop-layer
1000ms settle was observed on desktop only, so on mobile keep the same
values but treat exact parity as not recorded. Breakpoint family: layout
shifts around 48rem and 64rem; hover-only affordances are gated behind
hover-capable pointers.

## What does not exist

- No scrolling marketing sections, pricing tables, testimonials, blog,
  careers or FAQ blocks.
- No real account system, payment form processing, plate lookup or map.
- No cookie/consent banner, chat widget, newsletter popup or exit modal.
- No dark mode toggle; the stage is always bright.
- No secondary pages in scope — "About" and "Get in touch" are present as
  header links only and may point to `#` or a `.example` address.
- No sound, no autoplay audio; the backdrop loop is muted and decorative.

## Build

Build as a single page with a small state machine: `loading → intro → step1 →
step2 → step3 → step4 → step5`, plus the two member-path variants of steps 2
and 3. Keep the chosen car shape and colour in state and pass it to every
scene. Implement split-text by wrapping headline words/lines in masked spans
and animating transform + opacity with the §8A pairings. Scene artwork is
labelled placeholder boxes with the right proportions; the car placeholder
must visibly change colour with the swatches (a tinted box with the colour
name is acceptable). Overlay cards (dynamic signage, technology, passes,
validations, monthly plans) share one dismissible panel component. All
interactive elements are buttons with visible focus rings in primary violet.

## Verify

- Load: counter runs, backdrop settles, headline spans rise staggered at
  600ms transform / 900ms opacity, header fades in after.
- Step through the full first-time path with mouse and keyboard only; each
  transition overlaps, never hard-cuts, and the stage never scrolls.
- Change car shape and colour in Step 1 and confirm the same car drives in
  (Step 2) and out (Step 5).
- Open and close every "Learn about…" overlay without losing step state.
- Complete the sign-up mock and see the green confirmation; confirm no
  network request carries typed values.
- "Start again" returns to Step 1 from any step; step markers reflect the
  current step and are clickable.
- At 390×844 the journey remains one screen, actions are thumb-reachable,
  and type scales down without clipping.
- With reduced motion enabled, fades collapse and the backdrop loop stops.
