---
title: "Hi, I'm Milo — a password-gated product-design portfolio entrance"
sourceUrl: https://beaukelsey.com/
siteType: Portfolio
author: tole
tags: [portfolio, password-gate, testimonials, playful-motion, product-design]
---

# Hi, I'm Milo — a password-gated product-design portfolio entrance

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page portfolio entrance. The page you build is not the portfolio
itself: it is the warm, playful front door in front of a password-protected
body of work. A visitor arrives, is greeted by name by a product design
leader, reads one short positioning paragraph, sees a password field with a
"View portfolio" button, and — whether or not they have the password — can
scroll down into a horizontally scrolling row of peer testimonial cards that
vouch for the person behind the gate. Everything about the page should feel
personal, confident and slightly mischievous: a saturated orange field, a
round portrait that bounces in like a rubber ball, a greeting whose letters
dance in one by one wearing little geometric shapes, confetti-like particles
that burst from clicks, and quote cards that behave like physical objects you
can drag sideways.

Build one self-contained page (semantic HTML, one stylesheet, one script; WAAPI/CSS or a small animation library). Use only the placeholder copy and imagery in this spec; fetch no real photography, logos or names.

## Goal

Recreate the entrance experience faithfully enough that a side-by-side
comparison reads as the same design: same layout proportions, same colour
relationships, same type scale, same arrival choreography timings, same
password-gate behaviour, same testimonial rail mechanics, and the same
responsive collapse on a phone. The locked portfolio behind the password is
explicitly out of scope — it was never observed, so do not invent case-study
pages, project grids or navigation for it. The deliverable is the gate page
only, ending after the testimonial section.

## Rules

- Fictionalise everything: the person is "Milo", a product design leader and
  builder in a fictional coastal city. No real person, employer, client,
  product or social-network names anywhere in copy, alt text, aria labels or
  code comments.
- The only outbound link is a generic professional-profile pill in the header
  pointing at `https://profile.example/milo`. Any other URL you need must
  also use an `.example` domain.
- Portrait and any other imagery are neutral placeholders: a simple
  illustrated avatar or a soft gradient disc with initials, generated in CSS
  or inline SVG. Never hotlink a photograph of a real person.
- The password form is a front-end replica only. Submitting any non-empty
  password shows a gentle inline error message under the field (the gate
  stays shut); an empty submit relies on native required-field validation.
  Never store, transmit or log the typed password, and never attempt to
  guess or bypass a real credential anywhere.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget,
  no analytics. If a pattern like that seems expected, leave it out.
- Motion must respect `prefers-reduced-motion: reduce`: arrival animations,
  the letter dance, particles and cursor effects are disabled or reduced to
  instant state changes, and all content is visible without animation.
- Content must never depend on animation to become visible. If scripts fail,
  the greeting, paragraph, form and testimonial cards are still readable;
  entrance animations use fill modes that end at the natural state, and any
  pre-animation hidden state is applied by script, not baked into markup in a
  way that could strand content invisible.
- Keyboard access: portrait and greeting are real buttons (replay), focus rings visible, password label associated, error uses `role="alert"`, testimonial controls labelled.
- Custom cursor artwork, if used, applies only under
  `(hover: hover) and (pointer: fine)`; text fields always keep the text
  cursor, and touch devices keep native behaviour.
- Keep the page to the two observed regions — gate intro and peer
  testimonials. Do not add a footer, a project list, a skills section or a
  contact form; none exist on the observed page.

# Replica Specification

## §1 Palette and type

### Palette (measured; seven swatches maximum)

- Signal orange — `#f55b37` — the dominant field colour: the full-bleed
  backdrop behind the intro, accents in the testimonial label, and the final
  layer of the liquid spill described later.
- Ink — `#20211f` — primary text, the submit button background, focus
  outlines, and the colour the greeting letters settle into after dancing.
- Warm paper — `#f7f7f3` — the page background that the orange backdrop sits
  on and that shows through below the intro; also the testimonial section's
  ground.
- White — `#ffffff` — password field fill, testimonial card fill, and text on
  the ink submit button (which inverts to ink-on-white on hover).
- Espresso brown — `#402a23` — the header profile pill background, with warm
  cream text; it darkens toward ink on hover.
- Peach — `#ffc58d` — first (outermost) layer of the three-layer liquid spill
  that washes over the page when the introduction replays.
- Rose — `#ee8b8a` — middle layer of that same liquid spill, between peach
  and signal orange.

Derived tints only as opacity blends of the above. The only other saturated
colours are five confetti hues (red-orange, violet, sky blue, green, amber)
at tiny scale in letter shapes and 5–10px particles, never as surfaces.

### Type

- Primary face: a clean, neutral grotesque sans with slightly tight apertures
  and tabular figures available — the character of a modern product UI sans.
  Everything structural uses it: greeting, role line, blurb, form, cards.
  Fallback stack is a plain system sans (Arial/Helvetica class).
- Mono face: a matching neutral monospace, reserved for tiny labels,
  counters and meta text (the testimonial position counter, small uppercase
  captions). It should feel like the sans's sibling, not a typewriter face.
- Serif accent: a transitional text serif used sparingly —
  oversized quotation marks and small editorial flourishes only. Never set
  body copy in it.
- Greeting headline: `clamp(48px, 5.7vw, 78px)`, weight 500, line-height
  1.08, letter-spacing about -0.065em. It is one line on desktop
  ("Hi, I'm Milo.") and may wrap gracefully on narrow screens without
  shrinking below the clamp floor.
- Role line: 15px, line-height 1.5, in a muted brown-ink blend, centred,
  18px below the greeting.
- Blurb: `clamp(20px, 2vw, 24px)`, line-height 1.45, letter-spacing about
  -0.035em, max-width 570px, centred, text-wrap pretty, 24px below the role.
- Testimonials heading: `clamp(24px, 2.8vw, 36px)`, weight 500,
  letter-spacing about -0.045em, centred.
- Testimonial quote: 26px on desktop (19–21px in tighter variants), weight
  500, line-height 1.35, letter-spacing about -0.035em.
- Testimonial attribution: 14px muted, with the organisation line at 16px,
  weight 550, in near-ink. The "peer approved" label is 13px, weight 500.
- Form text: 16px in the field and its floating label; 15px, weight 550 in
  the submit button; 14px for the inline error.
- Header pill: 13px, weight 550.

### Shape language

Pills and soft rectangles everywhere. Header pill and both form controls use
a 30–40px radius (fully rounded ends at their heights). Testimonial cards use
a 28–30px radius. The portrait is a perfect circle. The "peer approved" label
is a 20px-radius chip. Small icon buttons are circles. Nothing on the page
has a sharp 90° corner except the tiny geometric letter shapes (one square
variant at 3px radius, triangles and crosses clipped by polygon).

## §2 Page shell and orange backdrop

The page is a single column on warm paper. The top region — header plus
intro — sits on a full-bleed signal-orange backdrop that fills the first
viewport-height area; the testimonial section below continues on the same
orange-to-paper composition, with white cards floating on it. Concretely:
the gate container is `position: relative; overflow: clip; isolation:
isolate; min-height: 100svh`, the orange backdrop is an absolutely positioned
layer behind everything (`inset: 0`, negative z-index), and a fixed,
pointer-events-none SVG "spill" layer sits between backdrop and content,
initially hidden, used only during the replay wash (§5).

The intro column is centred, `width: min(620px, 100% - 48px)`, flex column,
align/justify centre, text centred, with a minimum height of roughly
`calc(90svh - 94px)` and padding of 50px top / 92px bottom, so the greeting
block sits optically centred in the first screen with the password row near
its base. The testimonial section follows immediately; there is no divider,
rule or colour break announcing it beyond its heading.

## §3 Header

A slim header, flex row, content pushed to the right edge, padding 26px
vertical / 36px horizontal on desktop. It contains exactly one element: a
nav landmark holding a single pill link labelled "Profile" with a small
diagonal up-right arrow icon (18px, 1.6px stroke, round caps). The pill is
espresso brown with warm cream text, 30px radius, padding 12px 17px, icon
gap 12px. Hover darkens the background toward ink over 200ms. There is no
logo, no wordmark, no menu and no other navigation — the emptiness on the
left is part of the design. Focus-visible gets a 2px ink outline offset by
5px, a treatment shared by every interactive element on the page.

## §4 Intro block: portrait, greeting, role, blurb

### Portrait button

A 112×112px circular button (92px on mobile), no border, transparent
background, `transform-origin: 50% 100%` so squash-and-stretch pivots at its
base, 26px margin below. Inside is the placeholder portrait image, object-fit
cover, fully round. Its accessible name is "Replay the introduction" and it
carries a playful tooltip along the lines of "A little colour, again".
Clicking it replays the full arrival choreography (§5) including the liquid
spill wash. It is a button, not a link; it never navigates.

### Greeting headline

The H1 contains a single button (inheriting all headline type, no chrome)
whose visible text is "Hi, I'm Milo." and whose accessible name announces
the greeting plus that activating it replays the animation. Each character —
including spaces and punctuation — is wrapped in its own inline-block group
containing a hidden geometric shape element behind the glyph. Shapes cycle
through five variants in order: violet circle, amber rounded square, green
triangle, red-orange cross/plus, sky-blue circle. Each shape is about
0.72em square, centred on its character, opacity 0 at rest. This structure
exists purely so the letter dance (§5) can pop a shape behind each letter as
it lands; at rest the headline is plain ink text.

### Role and blurb

Directly under the greeting, the role line: "Product design leader &
builder in Port Sable." (fictional city; keep the ampersand and the full
stop). Then the blurb, two or three sentences in first person, placeholder
copy in this spirit: "I turn tangled consumer problems into clear products.
Sometimes that means setting the direction. Sometimes it means getting into
the details and building it myself." Keep it under about 40 words so it sets
in three to four centred lines at the 570px measure.

## §5 Arrival choreography and replay

This is the page's signature. On first load the page performs a staged
arrival; clicking the portrait or the greeting replays it. Timings below are
measured values — implement them as written rather than approximating a
generic fade-in.

1. **Orange paint fallback.** The backdrop layer animates opacity 0 → 1 with
   a 4600ms duration and a step-end timing, fill both. In practice this is a
   safety net: the liquid spill (below) normally paints the orange in
   quickly, and this slow stepped fade guarantees the field is fully orange
   by about 4.6s even if the spill never runs. Do not replace it with a
   smooth fade; the stepped, effectively-instant-at-the-end behaviour is the
   point.
2. **Liquid spill wash.** An SVG with three stacked blob paths (peach, then
   rose, then signal orange) expands from a point near the portrait to cover
   the viewport. Each path is a 32-point wobbly blob whose radius grows with
   sinusoidal perturbation (so the edge undulates like liquid rather than a
   clean circle), scaled to about 1.25× the distance to the farthest corner.
   Each layer animates progress 0 → 1 over 950ms with a power2.inOut-style
   ease, staggered by 85ms per layer, so peach leads, rose follows, orange
   lands last and becomes the resting backdrop colour. The final layer also
   drives a clip-path on the content during the wash, released to `none`
   when progress completes. On replay the wash runs again from the portrait.
3. **Portrait arrival.** Delayed 3000ms on first load, duration 1180ms, fill
   both, per-keyframe ease. Keyframes: 0% opacity 0, translateY(42px)
   scale(0); 25% opacity 1, translateY(-18px) scale(0.84, 1.18); 41%
   translateY(-26px) scale(0.98, 1.02); 56% translateY(0) scale(0.92, 1.08);
   59% translateY(0) scale(1.12, 0.90); 75% translateY(-8px)
   scale(0.96, 1.05); 100% opacity 1, transform none. The result is a
   squash-and-stretch bounce pivoting at the portrait's base. On replay the
   delay is dropped (it starts immediately) — the 3s delay is a first-load
   staging choice while the spill paints.
4. **Content arrival.** Header, greeting, role, blurb, form and the
   testimonial block each carry a reveal marker and animate together:
   delay 3850ms on first load, duration 600ms, fill both, from opacity 0 /
   translateY(16px) to opacity 1 / no transform. They arrive as one group,
   not a per-element stagger. On replay, keep the same 600ms rise but start
   it in step with the portrait rather than after a long delay.
5. **Letter dance.** The greeting letters animate in sequence, staggered
   35ms per character. For each character, at its slot time *t*: the shape
   behind it pops from scale 0.1 / translateY(14px) / rotate(-20deg) /
   opacity 1 to scale 1 / y 0 / rotation 0 over 200ms with a back.out(2)
   ease; then the shape scales to 1.6 and fades to opacity 0 over 170ms
   starting at *t*+190ms; the letter itself rises from opacity 0 /
   translateY(14px) / scale 0.7, tinted peach, to opacity 1 /
   translateY(-7px) / scale 1.04 over 200ms power2.out starting at
   *t*+200ms; it then settles to y 0 / scale 1 while its colour shifts to
   rose over 400ms with a bounce.out ease starting at *t*+400ms; finally it
   fades its colour to resting ink over 200ms starting at *t*+800ms and
   clears all inline transform/opacity/colour. Whitespace characters are
   skipped. The whole dance for a 13-character greeting completes in roughly
   1.5s. It runs once during the arrival and again whenever the greeting or
   portrait is activated.

Under reduced motion, none of steps 1–5 animate: backdrop, portrait, content
and letters are simply present in their final states, and replay buttons
become harmless no-ops visually.

## §6 Password gate form

Below the blurb, 38px margin-top, full width of the intro column, left-aligned
internally. One flex row, 10px gap:

- **Password field** (flex 1, min-width 0): white fill, no border, 40px
  radius, height 64px, padding 25px 22px 9px, 16px text. It uses a floating
  label: the label "Please enter the password" rests vertically centred at
  left 22px in muted ink at 16px, pointer-events none, and when the field is
  focused or non-empty it shrinks and rises — translateY(-24px) scale(0.72),
  transform-origin left, colour deepening slightly — over 220ms for both
  transform and colour. The input has a single-space placeholder so
  `:placeholder-shown` can drive the label state, `type="password"`,
  `autocomplete="current-password"`, and `required`. Focus removes any
  default outline/shadow on the field itself (the floating label movement is
  the focus indication), but keep a visible focus treatment for keyboard
  users that does not fight the design — for example a 2px ink ring offset
  outside the pill.
- **Submit button**: ink background, white text, min-height 64px, 40px
  radius, padding 0 25px, 15px weight-550 label "View portfolio" followed by
  a right-arrow icon (18px, 1.6px stroke) with 16px gap. Hover inverts to
  white background / ink text over 200ms (background and colour). It never
  shrinks; the field absorbs width changes.
- **Error line**: a paragraph under the row, 12px top margin, 20px side
  margins, 14px/1.5, dark brown-ink, `role="alert"`, hidden until a failed
  submit. Placeholder message in this spirit: "That password didn't match —
  check it and try again." Submitting reveals it without moving the form
  (reserve no space beforehand; the page may grow slightly). Repeated submits
  keep the same message; typing again does not need to clear it instantly,
  but clearing on next input is acceptable.

The form's job is theatrical, not functional: any password "fails" with the
inline error, the page never navigates, and nothing is sent anywhere.

## §7 Peer testimonials

### Section frame

A section labelled for assistive tech as peer feedback, heading "From the
people I've worked with", centred, 28px margin below the heading, top
padding about 36px (16px on mobile), bottom padding about 100px. It is part
of the same reveal group as the intro content on arrival.

### The rail

Testimonial cards sit in a horizontal rail: flex row, 24px gap (16px on
mobile), overflow-x auto, scroll-snap-type x mandatory with each card
snap-align start, side padding of `max(24px, 50vw - 560px)` so the first card
aligns with the centred intro column on wide screens and the rail can scroll
until the last card reaches the same alignment. Scrollbars are hidden or
thin and unobtrusive. On fine-pointer devices the rail shows a grab cursor
and supports drag-to-scroll with pointer events (grabbing while dragging,
user-select none); native touch scrolling and snap remain on coarse pointers.
Dragging must not select text or trigger card clicks, and a drag should
settle with snap rather than free-spinning indefinitely. Exact drag physics
(momentum, friction) were not measured — not recorded; implement a simple,
well-behaved pointer drag with snap settle.

### Cards

Each card: white, 28–30px radius, padding 28–32px, flex column, flex-basis
`min(440px, 84vw)` in the gate context (narrower 360px/82vw variant exists
elsewhere; use the wider one here), min-height 350px on desktop and 330px on
mobile, soft shadow (roughly 0 18px 40px -22px of ink at ~20% opacity).
Card contents, top to bottom:

1. A "peer approved" chip: pale orange wash background, deep orange-brown
   text, 20px radius, padding 8px 12px, 13px weight 500, inline-flex with a
   7px gap, aligned to the card's start. Before the text sits a small seal
   icon: an irregular starburst outline (32×32 viewBox, 1.4px stroke, round
   joins) containing a tick (2px stroke, round caps). Under the chip text a
   hand-drawn-feeling underline: a 1.5px bottom border with 50% radius,
   rotated about -3deg, offset 2px below the text.
2. The quote as a blockquote, wrapped in curly quotation marks, 26px /
   1.35 / weight 500, letter-spacing -0.035em, margins 27px top / 40px
   bottom. Placeholder quotes only — write nine short fictional endorsements
   in the voice of cross-functional peers praising speed, clarity, influence
   and collaboration, each two to four lines at card width. Example tone:
   "Milo is a force of nature — the fastest, clearest designer I've worked
   with, and the room leaves sharper than it entered."
3. Attribution pinned to the card bottom (margin-top auto): first line the
   peer descriptor ("Anonymous cross-functional peer", "Anonymous
   engineering peer", or initials such as "J.L. · Cross-functional peer") in
   14px muted; second line the fictional organisation ("Northwind Bank" or
   similar invented name — the same organisation for all nine) in 16px,
   weight 550, near-ink. The two lines stack with a 5px gap.

Nine cards total. All nine are present in the DOM and reachable by scrolling
the rail; none is hidden behind a "show more".

### Controls

Centred under the rail, overlapping its bottom padding slightly (negative
top margin around -25px in the wider layout): a previous button, a position
counter, and a next button, 10px gaps (4px on mobile). Buttons are 42px
circles (32px in the compact variant) with a pale sage-cream fill that
deepens on hover while the button lifts translateY(-2px); background and
transform transition over 200ms. Icons are 19px chevrons/arrows, 1.5px
stroke. The counter is a minimum 72px wide, centred, 12px, tabular figures,
showing current position over total (for example "1 / 9") with a tiny seal
glyph. Prev/next scroll the rail by one card width plus gap, smooth unless
reduced motion, and the counter updates from scroll position as well as from
button presses. Whether the rail loops at the ends was not observed — not
recorded; clamp at both ends and disable or dim the exhausted direction.

### Card entrance

Cards are part of the page reveal; additionally, when the testimonial
component hydrates, individual quote cards can pop in with a rise: from
translateY(45px) (or -45px for a top-anchored variant) and opacity 0 to rest
over 600ms with a back.out(1.3) ease, and dismiss by sliding to x 75px,
y ∓25px, rotate 4deg, fading out over 320ms power2.in. A timed variant holds
a card for 10 seconds (a circular timer ring depleting linearly) before
auto-dismissing to the next quote, pausing on hover, focus-within, hidden
tab or off-screen. Implement the rail as the primary presentation; if you
also implement the timed pop card, keep it to one card at a time, pause it
under all four conditions above, and never let it cover the password form on
mobile. The 10s hold, 600ms entrance and 320ms exit are measured; entrance
delay staging (a long first delay for a top card, shorter for a bottom one)
is an implementation detail — not recorded as a requirement.

## §8 Cursor, particles and micro-interactions

- **Custom cursors** (fine pointer + hover only): a bespoke arrow cursor
  image with a small hotspot offset (about 3,2) as the default; a cartoon
  glove/hand pointer (hotspot about 19,1) over links, buttons and other
  interactive elements, including while active; a grab glove over the
  testimonial rail and grabbing glove while dragging it. Supply these as
  small inline SVG data-URI cursors or simple generated PNGs with native
  `auto`/`pointer`/`grab` fallbacks. Text inputs keep `cursor: text`.
- **Click particles**: on a primary mouse click anywhere (not on touch, not
  under reduced motion, not when the document is hidden), burst 7–9 tiny
  particles from the click point. Shapes are chosen at random from cross,
  circle, ring, triangle and square (clip-paths/borders as in §4), sizes
  5–10px, colours drawn from the five confetti hues plus a pink, a teal and
  a lavender reserved for particles. Each particle flies outward along a
  jittered radial direction, distance 30–66px, with a slight gravity sag
  (about +9px at full travel), random start rotation and up to ±160deg of
  spin, scaling 0.35 → 1 → 0.8 → 0.1 with opacity 0 → 1 (by 15%) → 1 (to
  65%) → 0, over a randomised 400–540ms with a cubic-bezier(0.16, 0.7, 0.3,
  1) ease, fill forwards, then removes itself. Cap concurrent particles
  (clear the oldest batch beyond about 40). The particle layer is fixed,
  full-viewport, pointer-events none, very high z-index, overflow hidden.
- **Cursor trail dust**: fast mouse movement spawns smaller dust particles; a sharp direction reversal briefly intensifies it for about 900ms (measured thresholds: 8–120ms segments, speed ≥1.25px/ms, reversal dot product < -0.55 after ≥36px, two reversals within 450ms trigger). Exact spawn rates: not recorded.
- **Hover states**: header pill darkens (200ms), submit inverts (200ms),
  testimonial control buttons deepen and lift 2px (200ms), the password
  label floats (220ms). No other hover transforms were observed on the gate
  page; in particular the portrait and greeting do not scale on hover.
- **Focus states**: 2px ink outline, 5px offset on links and buttons; the
  greeting replay button uses a 10px offset and 4px radius so the ring
  clears the letter shapes.

## §8A Motion Table

Evidence priority: CDP capture first, then measured CSS, then JS literals,
then live observation. "Not recorded" means the value was not observed and
must not be invented as a measured fact.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---------|---------|--------|----------|-----------------|--------|----------|
| 1 | Page load | Orange backdrop | Opacity 0 → 1, stepped (paint fallback) | 4600ms | 0ms | step-end | CDP + CSS |
| 2 | Page load / replay click | Liquid spill, 3 blob layers (peach, rose, orange) | Wobbly blob expands from portrait to cover viewport; final layer clips content until complete | 950ms per layer | 85ms stagger per layer | power2.inOut equivalent | JS literal |
| 3 | Page load | Portrait button | Squash-and-stretch bounce: y 42→-18→-26→0→0→-8→0px, scale (0)→(0.84,1.18)→(0.98,1.02)→(0.92,1.08)→(1.12,0.90)→(0.96,1.05)→(1,1), opacity 0→1 by 25% | 1180ms | 3000ms (first load only) | ease per keyframe | CDP + CSS |
| 4 | Page load | Header, greeting, role, blurb, form, testimonials (one group) | Opacity 0 → 1, translateY 16px → 0 | 600ms | 3850ms (first load only) | default ease | CDP + CSS |
| 5 | Arrival / greeting or portrait click | Each greeting letter shape | Pop scale 0.1→1, y 14→0px, rotate -20→0deg, then scale →1.6 and fade out | 200ms in, 170ms out | 35ms per character; out starts +190ms | back.out(2) in | JS literal |
| 6 | Arrival / replay | Each greeting letter | Rise y 14→-7px, scale 0.7→1.04, opacity 0→1, peach tint; settle y→0, scale→1, colour to rose; colour to ink, clear props | 200ms + 400ms + 200ms | starts +200ms / +400ms / +800ms within the 35ms stagger | power2.out, bounce.out, linear-ish | JS literal |
| 7 | Mouse click (fine pointer) | 7–9 confetti particles at click point | Radial burst 30–66px with gravity sag, spin, scale/opacity envelope | 400–540ms randomised | none | cubic-bezier(0.16, 0.7, 0.3, 1) | CDP (WebAnimation) + JS |
| 8 | Fast mouse move / shake | Cursor dust particles | Trail dust; shake (2 reversals ≤450ms apart) intensifies for 900ms | not recorded | — | not recorded | JS literal (thresholds) |
| 9 | Hover | Header profile pill | Background espresso → ink | 200ms | none | default | CDP transition + CSS |
| 10 | Hover | Submit button | Background ink → white, text white → ink | 200ms | none | default | CDP transition + CSS |
| 11 | Focus / filled | Password floating label | translateY(-50%) → translateY(-24px) scale(0.72), colour deepens | 220ms | none | default | CDP transition + CSS |
| 12 | Hover | Testimonial prev/next buttons | Background deepens, translateY(-2px) | 200ms | none | default | CSS |
| 13 | Scroll / drag / prev-next | Testimonial rail | Horizontal scroll with x-mandatory snap, card snap-align start | native / smooth-scroll | — | browser-defined | CSS + live |
| 14 | Hydration / timer (pop-card variant) | Single quote card | Rise y ±45px → 0, opacity 0 → 1 | 600ms | staging not recorded | back.out(1.3) | JS literal |
| 15 | Timer expiry / dismiss click | Pop quote card | Slide x → 75px, y → ∓25px, rotate → 4deg, fade out; next quote follows | 320ms exit after 10000ms hold | hold pauses on hover/focus/hidden/off-screen | power2.in; timer ring linear | JS literal |
| 16 | Any | Film-grain / noise overlay, work-card hovers, phone-screen scrolls | Present in shared stylesheets for the locked portfolio; not observed on the gate page | not recorded | — | not recorded | excluded — do not build |

CDP: desktop 93 genuine started animations (109 raw), mobile 52 genuine (60 raw) — backdrop, portrait, six reveal elements, transitions, click particles. No consent/spinner/0ms artifacts. Behind-password content was not observed and is excluded.

## Responsive

One primary breakpoint governs the gate: **700px**.

- At or below 700px: header padding tightens to 20px, the nav may wrap and
  right-aligns, the profile pill shrinks (padding 10px 12px, 12px text, 6px
  gap). The intro column becomes `calc(100% - 40px)`, min-height about
  `calc(90svh - 80px)`, padding 42px top / 68px bottom. Portrait shrinks to
  92px with 24px margin below. Role line caps at 260px wide, 14px, 16px
  margin-top (so it wraps to two centred lines). Blurb drops to 20px with
  20px margin-top. The form's margin-top becomes 30px and its row stacks:
  password field full width, submit button full width below it, both keeping
  64px height and 40px radius. Testimonial section top padding drops to
  16px, rail side padding to 20px, card min-height to 330px, card basis to
  84vw, rail gap to 16px, control gaps to 4px.
- Between 701px and desktop widths the layout is fluid: the 620px intro
  column, clamp-based type and the rail's viewport-relative side padding
  absorb the change without further breakpoints. The greeting stays one line
  until the clamp floor and column width force a wrap.
- Wider shared-stylesheet breakpoints (560, 640, 900, 960, 1180px and rem
  tiers) belong to the locked portfolio's components; on the gate page only
  the 700px rules and the hover/pointer/reduced-motion media queries have
  visible effect. Do not invent tablet-specific gate layouts.
- `(hover: hover) and (pointer: fine)` gates custom cursors, rail
  grab-dragging and particle effects. `(pointer: coarse)` keeps native
  scrolling and tap targets; ensure the stacked form controls and 42px
  testimonial buttons remain comfortably tappable.
- `prefers-reduced-motion: reduce` disables arrival animations, the letter
  dance, particles, dust and smooth scrolling, and removes the floating
  label transition (label still changes state instantly). Content is fully
  visible with no animation dependency.
- Page height is roughly 1.7× viewport height on desktop and 1.7× on mobile
  (intro screen plus testimonial section); nothing is fixed or sticky except
  the hidden spill layer and the particle layer.

## What does not exist

- No visible portfolio work: no project grid, case studies, client logos,
  résumé timeline or about section. All of that sits behind the password and
  was not observed; do not reconstruct it from imagination.
- No site navigation beyond the single profile pill: no menu, no logo, no
  footer, no sitemap links, no social icon row.
- No contact form, newsletter, cookie/consent banner, search, filtering,
  dark-mode toggle, loading spinner, or autoplaying video/audio.
- No real names, employers, testimonials or photography — every word of
  copy in the build is the fictional placeholder text from this spec.

## Build

1. Scaffold one page: header (profile pill), main intro section (portrait
   button, H1 greeting button with per-character groups, role, blurb,
   password form with floating label and alert region), testimonials section
   (heading, rail of nine cards, prev/counter/next controls), plus the
   backdrop layer, spill SVG and particle layer as decorative aria-hidden
   elements.
2. Style mobile-first or desktop-first, but land the exact 700px breakpoint
   behaviour, the 620px intro measure, clamp type scale, pill/card radii
   and the seven-swatch palette from §1. Confetti hues appear only in letter
   shapes and particles.
3. Implement the arrival timeline (§5) with CSS keyframes for backdrop,
   portrait and content reveal (delays 0 / 3000 / 3850ms, durations 4600 /
   1180 / 600ms) and script-driven WAAPI or a small tween helper for the
   spill blobs and letter dance (950ms layers, 85ms stagger; 35ms letter
   stagger with the +190/+200/+400/+800ms internal offsets). Replay from
   portrait/greeting clicks re-runs spill + portrait + dance without the
   first-load delays, and guards against overlapping replays.
4. Wire the form: floating label via `:placeholder-shown`, submit handler
   that prevents navigation and reveals the alert error, required-field
   native validation for empty submits.
5. Wire the rail: scroll-snap, drag-to-scroll on fine pointers, prev/next
   stepping by card-plus-gap, counter synced to scroll position, clamped
   ends. Optionally add the timed pop-card variant per §7 with its pause
   conditions; the rail alone is a complete build.
6. Add click particles and cursor dust per §8, gated by hover/pointer and
   reduced-motion checks, with concurrency caps and self-removal.
7. Add custom cursors under the fine-pointer media query with native
   fallbacks; keep text cursor in the password field.
8. Reduced-motion pass: a single media query (plus JS checks) that stills
   every animation above while leaving layout and content untouched.

## Verify

- First load: orange field paints via the spill within about a second and is
  unconditionally solid by 4.6s; portrait bounces in starting at 3.0s over
  1180ms with visible squash-and-stretch; header/greeting/role/blurb/form/
  testimonials rise together from 3.85s over 600ms; greeting letters dance
  with shapes popping behind them and settle to ink.
- Replay: clicking portrait or greeting re-runs spill, bounce and dance
  immediately, with no 3s wait and no stuck hidden states after rapid
  repeated clicks.
- Form: label floats on focus and stays floated when filled, returns when
  emptied and blurred; empty submit shows native validation; any password
  shows the inline alert and the page does not navigate; password is never
  logged or stored.
- Rail: nine cards, snap scrolling, drag works with grab/grabbing cursors on
  desktop, swipe works on mobile, prev/next step one card, counter tracks
  position, ends clamp.
- Particles: clicks burst 7–9 confetti pieces that fall and vanish in under
  ~550ms; no particles on touch taps or under reduced motion; rapid clicking
  does not accumulate unbounded nodes.
- Responsive: at 390×844 the form stacks full-width, portrait is 92px, role
  wraps centred, cards are 84vw with 20px rail padding; at 1440×900 the
  intro column is 620px, first card aligns with it, greeting is one line at
  its clamp size.
- Accessibility: full keyboard traversal with visible focus, portrait and
  greeting announce their replay action, error is announced via role=alert,
  heading order is H1 then H2, decorative layers are aria-hidden, and with
  scripts disabled all copy and cards remain readable.
- Reduced motion: with the preference emulated, the page appears complete
  and static immediately; no dance, spill, particles or smooth scrolling.
- Content audit: search the build for any real person, employer, product or
  social-network name and for any non-`.example` external URL — there must
  be none; the only external link is the profile pill.
