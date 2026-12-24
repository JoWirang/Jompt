---
title: LiftLab — The Smart Workbench That Moves With You
sourceUrl: https://banch.bausola.com/
siteType: Landing Page
author: tole
tags: product, industrial, workbench, green, one-page
---

# LiftLab — The Smart Workbench That Moves With You

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-product industrial landing page as a faithful, self-contained replica.
The page sells one thing only: an ergonomic, height-adjustable, rotating,
extendable workshop bench for people who build, repair and assemble large
objects for a living. Everything on the page — the oversized typography, the
full-screen colour fields that change as you scroll, the numbered technical
table, the dark contact block at the end — exists to make a heavy piece of
workshop equipment feel light, precise and quietly futuristic.

Build it as one long scrolling page. There is no shop, no cart, no blog, no
account system and no secondary navigation. A visitor arrives, is greeted by
a short splash sequence, clicks to continue, scrolls through six product
features, reads a "why" statement, compares three drive variants in a
technical specification table, and ends at a contact form. That is the whole
journey, and the replica must preserve that narrowness.

## Goal

Recreate the experience of a bold, poster-like product page for a fictional
company called LiftLab and its fictional smart workbench, the LiftLab Bench.
The copy in this specification is fictionalised English; use it as written or
in the same spirit, but keep every brand, person and address fictional. The
visual identity to reproduce is: huge condensed uppercase headlines, a vivid
signal green paired with a deep workshop green, near-black and off-white
full-bleed background fields that cross-fade behind the content as sections
change, thin rules, numbered specification rows, and generous empty space
around a single product visual at a time.

Success looks like this: a visitor can scroll the entire page and always know
which feature they are reading because the background colour, the giant
keyword headline and the product placeholder change together; the
specification table is readable at a glance; and the final contact section
feels like a deliberate dark full stop after the bright specification area.

## Rules

- One page only. Anchor links scroll within the page; nothing routes away
  except clearly fictional placeholder links.
- Fictional brand, fictional people, fictional copy throughout. The only real
  address anywhere is the source reference in the header metadata.
- Every email address and external link must use a `.example` domain, for
  example `hello@liftlab.example` and `https://liftlab.example/`.
- All photography, product renders and diagrams are labelled placeholder
  boxes with a short caption describing what the image would show. Do not hot
  link real imagery and do not invent image URLs.
- Do not reproduce any cookie banner, consent bar, privacy pop-up or
  marketing overlay. None of those belong in the replica.
- Colours are limited to the measured palette in §1. Do not introduce extra
  accent colours, gradients beyond the one hero scrim described, or drop
  shadows beyond the single soft button shadow described.
- Type is described by character, not by proprietary name: use a condensed,
  technical, slightly industrial sans-serif with tight uppercase headlines.
- Motion values come only from the measured table in §8A. Where a duration is
  marked "not recorded", choose a tasteful equivalent and do not claim it was
  measured.
- Keep the page usable with a keyboard: the splash "click to continue" gate
  must also respond to Enter and Space, focus states must be visible, and the
  contact form fields need real labels.
- Respect `prefers-reduced-motion` by removing the splash clip reveal, the
  background cross-fades and all scale-on-hover effects.

# Replica Specification

## §1 Palette and type

### Palette (measured)

Only seven colours are used, and they do all the work:

- Signal green `#6dd94b` — the brand spark. Used for highlighted words inside
  headlines, the small keyword labels above feature titles, hover states on
  text links, and any moment that needs to feel electric against black.
- Deep workshop green `#09844b` — the primary structural green. Used for the
  specification headline, the hairline rules between specification rows, the
  round call-to-action buttons, and filled buttons in light sections.
- Field green `#0d844a` — a near-twin of the structural green reserved for
  the full-screen background field behind the middle feature sections. The
  difference from `#09844b` is subtle; keep both so the background field and
  the foreground furniture do not flatten into one another.
- Near-black `#232324` — the dark background field behind the opening and
  closing sections, and the main text colour on light fields where pure black
  would feel too harsh.
- Pure black `#000` — reserved for the contact section background and for the
  strongest small text inside the specification table.
- Off-white `#f9f9f9` — headline and body text on dark and green fields. It
  is deliberately not pure white, so large text feels printed rather than
  glowing.
- White `#fff` — the specification section background, button text on green,
  the outlined header button border, and hover fills that invert green
  buttons to white with green text.

Behind everything sit three fixed, full-viewport background fields — dark,
green and white — each with a very subtle repeating paper-like texture at a
small tile size, stacked behind the content and cross-faded by opacity as the
reader moves between sections. Only one field is fully opaque at a time. The
hero additionally carries a top-down dark scrim, transparent at the bottom
and roughly seventy percent black at the top, so the header and headline stay
legible over the product visual.

### Type

One typeface family does everything: a condensed, technical sans-serif with
an engineered, slightly squared character — the kind of lettering you would
expect stencilled on machinery, but clean enough for body copy. Headlines are
uppercase, regular weight rather than bold, set with very tight line-height
(around 100 percent) and slightly tightened letter-spacing, so a two-word
headline can fill most of the viewport width. Feature keywords and section
headlines run from about 60px up to 80px on desktop, with the opening product
wordmark treated as a graphic roughly half the viewport height. Body copy is
16px to 20px with a comfortable 140 to 160 percent line-height. Small labels,
the language switch and the header button are 14px to 16px, uppercase, with
wide letter-spacing around five percent. Specification text is 20px for row
labels and 16px for the detail values. Numbers in the specification table are
plain and tabular in feel; do not use a decorative numeral style.

Hierarchy is created by size, colour and position, never by adding weights or
italics. A typical feature block is: a small signal-green keyword, a huge
off-white uppercase title, then a short paragraph at reduced opacity.

## Splash and intro gate

The page opens on a splash: a dark field, the product wordmark as a large
graphic occupying roughly the top half of the viewport, a one-line promise
such as "Imagine tomorrow" near the top, and a short question lower down —
"What's in the future of worktables?" — followed by an explicit invitation,
"Click to continue". A small loading indicator may spin while assets load,
but it is a loader, not part of the design language; keep it minimal or omit
it entirely.

The whole intro area is the gate. Clicking anywhere on it (or pressing Enter
or Space when it is focused) dismisses the splash with a clip-path reveal:
the splash panel wipes away rather than simply fading, exposing the hero
beneath. The measured clip-path transition on the splash is 400ms with an
`ease` curve. After the reveal, the invitation text and its small circular
"click me" prompt fade and hide with a 300ms `ease` opacity and visibility
transition. Do not trap the visitor: if they scroll instead of clicking, the
page should still become usable, and the gate must never reappear once
dismissed.

Under the gate, the first content statement is already waiting: a short line
announcing "The smart solution for your workstation", with three stacked
adjectives — "Ergonomic", "Flexible", "Mobile" — and the product category
named plainly, "Smart Working Table", plus a "Show details" affordance that
scrolls to the first feature.

## Header

A slim fixed header sits over the hero: a small geometric symbol mark on the
left, the wordmark next to it, and on the right a language switch showing the
current language in lowercase ("en") beside an outlined uppercase button
reading "Contact us" that anchors to the contact section. The button has a
one-pixel white border, generous horizontal padding (about 16px vertical,
32px horizontal on desktop, tightening on small screens), uppercase 16px text
with wide tracking, and no fill until hovered. Header text is white on the
dark hero; when the background field turns white later in the page, keep the
header legible by darkening its text or giving it a subtle backdrop — the
exact treatment is not recorded, so choose the quieter option and keep it
consistent.

There is no menu, no hamburger and no list of pages. The header's only jobs
are identity, language and the contact anchor.

## Hero

The hero fills the first viewport (maximum content width about 1440px,
centred) over the dark background field. A large product placeholder box —
labelled, for example, "Placeholder: three-quarter studio render of the
height-adjustable workbench, top rotated, on a dark background" — dominates
the centre. The product wordmark graphic sits high on the left, around ten
percent from the top, spanning most of the width. A short detail line sits
right of centre, roughly sixty percent across and fifteen percent down, in
24px off-white text with one word picked out in signal green; it starts
hidden, translated downward and transparent, and is revealed as part of the
intro sequence. Its reveal duration is not recorded; a gentle rise with a
fade is appropriate.

A round green call-to-action button floats centred near the bottom of the
hero, about five percent from the lower edge, with a soft wide shadow. On
hover it scales up slightly; on press it scales down. The measured hover
scale is 1.1 and the active scale is 0.9; the transition timing for that
scale is not recorded separately, so keep it quick and smooth. Clicking it
scrolls to the first feature section.

## Feature sections (six)

Six feature blocks follow, each a full-height-feeling section built from the
same kit of parts: a small signal-green keyword, a huge uppercase title, a
short paragraph, and a large product placeholder showing the relevant
mechanism. The fixed background field changes colour between blocks — dark,
then green, then white and back — cross-fading over a measured 500ms `ease`
opacity transition, so scrolling feels like walking past a series of coloured
walls. Alternate the text alignment so the eye zig-zags, but keep the keyword,
title and paragraph grouped as one column.

The six features, in order:

1. Keyword "Mobile". Title "Mobile workstation". Copy explains that four
   swivelling castors with brakes let the bench move freely around the
   workshop and lock firmly where it stops. Placeholder: low angle view of
   the bench base showing four braked castor wheels.
2. Keyword "Adjustable". Title "Parallelogram lift". Copy explains that the
   parallelogram lifting system keeps the top level and stable while the
   working height adapts to the operator and the task. Placeholder: side
   elevation diagram of the scissor-parallelogram frame at two heights.
3. Keyword "360°". Title "Rotating worktop". Copy explains that the operator
   stays in one place while the workpiece rotates, with a revolver-style lock
   at the four cardinal points. Placeholder: top-down view of the round
   rotating plate with four locking positions marked.
4. Keyword "Widenable". Title "Self-centring width adjustment". Copy explains
   that adjusting from one side moves the opposite shoulder by the same
   amount, and the shoulders do not splay open under load. Placeholder:
   front view with both shoulders extended symmetrically.
5. Keyword "Extendable". Title "Support length up to 3 metres". Copy explains
   that recirculating-ball slides keep the structure rigid while remaining
   easy to adjust, and one ergonomic handle locks all four extensions.
   Placeholder: the bench fully extended lengthwise with a long beam resting
   on it.
6. Keyword "It's smart". Title "Coated top". Copy explains that the
   scratch-proof, non-slip coated surface means clamps are rarely needed,
   simplifying every operation. Placeholder: close-up of a workpiece resting
   on the textured coated surface, no clamps in sight.

Each block also carries a small "details" affordance — a circular button or a
text link — that opens or scrolls to the matching specification detail. A
hover overlay element fades in and out over the product visual with a
measured 300ms `ease` transition on opacity and visibility; use it for a
caption or a magnified detail callout. Keep the overlay text short.

Between the feature run and the specification table sits a statement band:
the line "The ergonomic, flexible workbench that keeps your effort to a
minimum", the tagline "made to work better" set large, and a "Why LiftLab?"
block answering its own question — it is made to help the user, the ergonomic
station adapts to the standards of every job and meets every mobility need,
and it widens and narrows to accept any size of workpiece. A green filled
button reading "Contact us" anchors to the contact section; on hover it
inverts to a white fill with deep-green text and scales to 1.1.

## Specification table

The specification section switches to the white background field with deep
green furniture. It has generous vertical padding (about 120px) and a large
uppercase headline, "Technical specifications", in deep green at about 60px,
positioned off-centre toward the left third of the section. The table itself
spans the full content width. Each row is about 100px tall, vertically
centred, separated by a one-pixel deep-green hairline. Row labels sit in a
column with a small two-digit number ("01" to "08"), a sub-heading of up to
about 300px, and detail values in 16px black within about 220px columns.

Three drive variants are compared side by side: hydraulic with a pump pedal,
battery-electric (24V), and mains-electric with a cable (220V). Each variant
gets a simple line-icon placeholder above its column — labelled placeholders
such as "Placeholder: line icon of the bench with a foot pump pedal". The
eight numbered rows are:

1. Lifting system — the three drive types named above.
2. Worktop dimensions — width adjustable roughly 750 to 1200mm, length
   roughly 1800 to 3100mm, manual opening.
3. Support surface — about 600 by 400mm per side.
4. Rotating worktop — professional mechanical slewing ring with locking at
   the cardinal points.
5. Rotation angle — 360 degrees.
6. Load capacity — about 200kg.
7. Variable height — roughly 600 to 1200mm for the hydraulic variant and
   760 to 1220mm for the electric variants.
8. Weight — roughly 135kg hydraulic, 140kg electric.

On narrow screens the three-column comparison becomes three stacked cards,
one per variant, each repeating the eight rows with its own icon placeholder
at the top. Keep the numbers, hairlines and green headline identical in both
presentations; only the arrangement changes. Above the table, a short line
sets the scene: "This is the future of worktables", with a "Curious?" prompt
and another contact anchor.

## Contact section

The page closes on pure black, a full-viewport-height section with two
columns and a large gap (about 100px) between them, centred as a group. The
left column is a call to action roughly 360px tall, distributing its contents
top to bottom: a 60px off-white headline, "We know how to make your
workstation perfect", a supporting paragraph at about fifty percent opacity
in 20px text — "The future of the workbench has arrived; leave us a message
to get information" — and the fictional contact address
`hello@liftlab.example` as a plain text link.

The right column is the form, about 600px wide at most, white text on black.
Fields, in order: name, email, message (a multi-line area), a privacy
consent checkbox with a short fictional privacy notice sentence and a link to
`https://liftlab.example/privacy`, and a submit button. Inputs are minimal:
transparent background, a bottom hairline, white text, small uppercase
labels. The submit button is filled deep green with white uppercase text; on
hover it inverts to white fill with deep-green text. Submitting the replica
form does nothing network-facing: show a polite inline confirmation such as
"Thanks — your message has been noted." and clear the fields. Validate that
name, a plausible email and the consent checkbox are present before showing
the confirmation, with inline error text in signal green.

## Footer

A final footer band over a translucent dark field carries one huge centred
uppercase line at about 80px on desktop — "Discover our products and
services" — a centred text link reading "Visit the site" pointing to
`https://liftlab.example/`, and a small centred logo placeholder labelled
"Placeholder: LiftLab parent-company logo". Footer text is off-white; the link
brightens toward signal green on hover. There are no columns of links, no
social icons row and no legal small print beyond a single fictional line such
as "© LiftLab. All rights reserved." if you choose to include one.

## §8A Motion Table

Evidence priority used here: rendered observation first, then measured stylesheet
values, then script literals, then impression. Loader and spinner artefacts
are excluded from the genuine motion count. Durations are milliseconds.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Click / Enter on intro gate | Splash panel | Clip-path wipe revealing the hero | 400ms | ease | Rendered observation + stylesheet |
| 2 | After gate dismissal | "Click to continue" prompt and hover overlay | Opacity fade with visibility toggle | 300ms | ease | Rendered observation |
| 3 | Scroll between sections | Fixed background fields (dark / green / white) | Opacity cross-fade, one field active at a time | 500ms | ease | Stylesheet |
| 4 | Scroll into view | Intro / section wrapper | Clip-path and general transition | 400ms | ease (default) | Stylesheet |
| 5 | Hover | Round hero call-to-action, modal and info buttons | Scale to 1.1 (active press 0.9 on hero button) | not recorded | not recorded | Stylesheet transform values |
| 6 | Hover | Green filled buttons | Invert to white fill, deep-green text, scale 1.1 | not recorded | not recorded | Stylesheet |
| 7 | Hover | Text links in footer / "go" links | Colour shift toward signal green | not recorded | not recorded | Stylesheet |
| 8 | Intro sequence | Hero detail line | Rise from translated-down, transparent state | not recorded | not recorded | Stylesheet start state |
| 9 | Scroll-driven reveals | Headlines and feature blocks | Script-driven fades and moves; literals include 500ms, 800ms, 1000ms, 1500ms and 2000ms durations with power-style ease-out and ease-in-out curves, plus a 200ms stagger | varies (see literals) | power2.out / power4.inOut family | Script literals only; exact element mapping not recorded |
| 10 | General interface | Assorted controls | `all` transitions at 300ms and 400ms; opacity-only at 400ms; a slower 800ms and 1200ms ease for large elements; a 1000ms text-shadow ease | 300–1200ms | ease | Stylesheet |
| 11 | Loading | Loader spinner | Continuous rotation | 2000ms | linear | Excluded: loader artefact, not genuine design motion |

Notes on honesty: the rendered observation confirmed the splash clip-path reveal
(400ms ease) and the 300ms ease opacity/visibility transitions on the prompt
and hover overlay on desktop. The observation session ended before completing
its full scroll, hover and click passes and before any mobile pass, on both
attempts, so scroll-triggered headline choreography is documented from
stylesheet and script literals only, and anything beyond that is marked "not
recorded" rather than invented. No consent or cookie control was clicked at
any point; the only gate interacted with was the intro "click to continue"
panel itself.

## Responsive

Desktop evidence is at 1440 by 900. The content column caps at about 1440px
and centres. Headline sizes step down at the measured breakpoints: the footer
headline drops from 80px to 60px, then 40px, then 32px; feature and section
headlines around 60px reduce similarly; the header button tightens its padding
and drops to 14px. Layout breakpoints in the stylesheet cluster around 1439px,
1240px, 1024px, 768px and 640px — use those as your steps rather than
inventing new ones.

Mobile behaviour is inferred from the stylesheet only: the mobile observation
pass did not complete (it timed out on both attempts), so treat the
following as stylesheet-derived, not observed. At 768px and below, the hero
detail line moves to the left edge and lower (about forty percent from the
top) with a raised stacking order; the contact section stacks its two columns
with the form full width; the specification comparison becomes the three
stacked variant cards described earlier; feature keyword, title and paragraph
stack above their placeholder. Nothing may scroll horizontally: sections clip
horizontal overflow. Touch targets for the round buttons and the gate must be
at least 44px. The splash wordmark scales with viewport width so it never
crops awkwardly.

## What does not exist

- No shop, prices, cart, checkout or stock information.
- No blog, news, case studies or testimonial carousel.
- No navigation menu, mega-menu, breadcrumbs or search.
- No account, login, newsletter pop-up or exit-intent overlay.
- No cookie banner or consent wall in the replica.
- No video player, audio, chat widget or map.
- No social feed embeds; at most the single fictional footer link.
- No secondary pages: language switch and footer link are placeholders.

## Build

Build a single self-contained page (one HTML file with embedded CSS and
JavaScript is ideal) implementing, in order: splash gate with clip-path
reveal; fixed header; hero with placeholder render, wordmark graphic built
from styled text, detail line and round call-to-action; the smart-solution
statement with its three adjectives; six feature sections over cross-fading
fixed background fields; the why statement band; the white specification
section with the three-variant comparison and its stacked mobile form; the
black contact section with a working client-side form; and the footer band.
Use semantic landmarks (`header`, `main`, `section`, `footer`), real heading
order, labelled form controls, and placeholder boxes with visible captions
and a dashed or hairline outline so it is obvious where imagery belongs.
Implement the background field switching with an intersection observer that
activates the dark, green or white field matching the section in view.
Implement scroll reveals with the same observer, using the literal durations
from §8A row 9 sparingly — 500ms for small elements, 800 to 1000ms for
headlines, a 200ms stagger inside groups — and disable them under
`prefers-reduced-motion`.

## Verify

- The splash dismisses by click, Enter and Space, reveals with a clip wipe,
  and never returns.
- Scrolling the full page cross-fades the background through dark, green and
  white fields with no hard cuts and no horizontal scrollbar at any width.
- All six features appear in order with keyword, title, paragraph and a
  labelled placeholder each.
- The specification table shows three variants and eight numbered rows on
  desktop, and three stacked cards on a narrow screen, with identical values.
- The contact form validates name, email and consent, then shows the inline
  confirmation without any network request.
- Only the seven palette colours from §1 appear; headlines are uppercase
  condensed sans; no proprietary font is named or loaded.
- Every email and external link uses a `.example` domain; no real brand,
  person or address appears anywhere outside the header metadata.
- Keyboard-only navigation reaches the gate, header button, every call to
  action and every form field with a visible focus indicator.
- With reduced motion enabled, there is no clip wipe, no cross-fade and no
  hover scaling, and all content is visible immediately.
