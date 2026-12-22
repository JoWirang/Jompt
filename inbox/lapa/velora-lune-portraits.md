---
title: Velora Lune — Beauty Portrait Studio
sourceUrl: https://tanyatimal.studio/
siteType: Portfolio
author: tole
tags: photography, portfolio, beauty, editorial, gallery
---

# Velora Lune — Beauty Portrait Studio

## Role

You are a front-end developer and interaction designer recreating, from this
specification alone, a single-page portfolio homepage for a fictional beauty
and fashion portrait photographer. Everything you need is described here:
layout, palette, type character, section order, copy, placeholder media,
responsive behaviour, and a measured motion table. Do not fetch, copy, or
reference any real person's photographs, name, logo artwork, or biography.
All names, copy, and contact details in this document are invented and must
be used as written. Where the specification says a value was measured, treat
that number as authoritative; where it says "not recorded", do not invent a
precise figure — choose a tasteful equivalent and keep it subtle.

## Goal

Build one immersive, full-viewport homepage that behaves less like a document
and more like a moving gallery wall. A visitor should land inside a large
beauty portrait, read the photographer's name set in oversized editorial
lettering across the middle of the frame, watch two slightly tilted ribbons
of portrait thumbnails drift endlessly in opposite directions behind the
name, and be able to flick through a central stack of portrait cards with
arrow controls. A short positioning paragraph, social links, and an email
address sit low in the hero. A single call to action invites the visitor to
view a featured shoot. The whole page is monochrome — black, white, and
greys — so that the colour of the portrait photography itself supplies all
of the saturation. The mood is quiet, expensive, and sensual rather than
loud: thin letterforms, generous negative space, slow motion, and almost no
visible interface chrome.

## Rules

- One page only. No routing, no extra templates, no blog, no shop, no
  booking form, no pricing table, and no testimonial section.
- Fictional identity only: the photographer is "Velora Lune", the studio is
  in a fictional coastal city, and every email or social link uses a
  `.example` address or a placeholder `#` target. Never link to a real
  account.
- Media is represented by labelled placeholder boxes (for example
  "[Portrait placeholder — dramatic beauty close-up, warm skin tones]") with
  the aspect ratios and crops described. Do not hot-link stock photography
  and do not generate likenesses of real people.
- Colours come only from the measured palette in §1. Do not introduce an
  accent colour; the interface is deliberately achromatic.
- Type is described by character, not by proprietary family name: a light,
  condensed, high-contrast serif with elegant italics for display, paired
  with a clean humanist sans in light and medium weights for labels and body
  copy. Any freely available families with that character are acceptable.
- Corners are square. The only round shapes are small circular controls and
  the soft elliptical reveal mask described in the motion table. Do not add
  rounded cards, pills, shadows, or glassmorphism.
- Motion must follow §8A. Slow, linear, endless drift for the thumbnail
  ribbons; soft ease-out rises for text; a snappy 400 ms settle for the card
  stack. Respect `prefers-reduced-motion` by pausing the ribbons and
  replacing rises with simple fades.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget,
  and no autoplaying audio or video. Nothing may block the hero on load
  beyond a brief black opening frame that clears itself.
- Keep the header minimal: a small monogram mark, the name, and a two-line
  burger control. No visible navigation bar across the top.
- Accessibility: every control is a real button or link with an accessible
  label, focus states are visible against both black and white, alt text
  describes each placeholder's intended subject, and text over photography
  keeps a contrast-safe treatment (white type over the darker lower third,
  or a subtle dark scrim that is part of the image treatment, not a panel).

# Replica Specification

## §1 Palette and type

Measured palette (the only colours permitted in the interface):

- `#000` — true black. Opening frame, deepest background, primary text on
  light areas, burger lines, and the footer ground.
- `#fff` — white. Hero lettering, labels over photography, hairlines, and
  the light ground behind the card stack area.
- `#959595` — mid grey. Secondary labels, inactive arrows, muted legal
  copy, and placeholder box borders.
- `#212121` — near-black charcoal. Body copy on light ground and the
  darkest placeholder fill.
- `#484848` — dark grey. Captions, secondary headings, hover states on
  light ground.
- `#2d2d2d` — soft black. Placeholder fills and the scrim gradient's
  mid-stop.
- `#f3f3f3` — off-white. Placeholder fill on light areas and the faintest
  section separation.

No other hex values may appear. Tints needed for scrims are black at reduced
opacity over the photograph, never a new hue.

Type character:

- Display serif: light weight, condensed proportions, high stroke contrast,
  with true italics used for emphasis words inside sentences. This carries
  the giant name across the hero, the positioning paragraph's key phrases,
  and section-level statements. Letter-spacing is tight to neutral; the
  effect is fashion-editorial rather than bookish.
- Sans: clean, neutral, humanist, in light (300), regular (400), and medium
  (500) weights. This carries navigation labels, the call to action, social
  links, email, captions, and legal copy. Small labels are uppercase with
  wide tracking; body copy is sentence case with relaxed leading.
- Scale is viewport-driven on desktop: the hero name spans close to the full
  viewport width (display sizes in the region of 9vw, with large statement
  text around 56–96 px at desktop widths), the positioning paragraph sits
  around 2–3vw, and labels are 11–12 px. At and below the tablet breakpoint
  these switch to fixed pixel sizes (see Responsive) so nothing collapses.

## §2 Opening frame

The page opens on a full-screen black frame. A sequence of portrait
placeholder images is masked inside it, and the black ground wipes away to
reveal the hero beneath while the main background portrait settles from a
slight overscale (about 1.2×) to its natural size. This is a brief,
self-clearing introduction — roughly one second of reveal after the opening
beat — never a gate: there is no "enter" button, no percentage counter, no
spinner, and no logo animation to sit through. If images are slow, the black
frame still clears on schedule and placeholders fade in as they are ready.
Under reduced motion, skip the wipe entirely and show the hero immediately.
The opening frame must never trap scroll or focus.

## §3 Header

A fixed, transparent header overlays the hero. On the left sits a compact
monogram mark (an abstract "V" formed from two hairline strokes, drawn as
inline SVG) beside the name "Velora Lune" in small uppercase sans. On the
right, on desktop, is a small cluster of text navigation links (Portraits,
Beauty, About, and a "Send request" style contact link) in 11–12 px
uppercase sans; on mobile these collapse behind a burger control made of
exactly two horizontal hairlines. There is no background bar, border, or
blur behind the header; it floats over the photography. Header links, social
links, the email text, and the small circular arrow glyphs all transition
their colour, fill, or stroke over 500 ms with a plain ease on hover and on
state change — this was confirmed in rendered capture on both viewports. As the visitor scrolls away from the hero, the monogram fades
out and the written name fades in (and the reverse on the way back), a
300 ms cross-fade in each direction, so the header identity changes state
without moving. Activating the burger opens a full-screen menu overlay:
near-black ground, large serif links (Home, Portraits, Beauty, Editorial,
About, Contact — all placeholder `#` targets), social links and the email
address low in the overlay, and a close control. Menu links rise into place
with a short stagger when the overlay opens and drop away in reverse order
when it closes; timings are in §8A. The overlay traps focus while open,
closes on Escape, and returns focus to the burger.

## §4 Hero stage

The hero occupies the full viewport height and is composed in layers, back
to front:

1. Background portrait: a full-bleed beauty portrait placeholder
   ("[Hero portrait placeholder — dramatic studio lighting, sensual colour
   palette, subject gazing past camera]"), object-fit cover, centred. A
   soft darkening toward the lower third keeps white type legible.
2. Thumbnail ribbons (see §5), tilted slightly, crossing behind the name.
3. The name: "Velora Lune" set in the display serif at near-viewport width,
   centred horizontally and vertically, in white, as live text (not an
   image) so it scales crisply. It rises and fades in on load — starting
   transparent and offset downward by a quarter of its height, settling over
   1200 ms after a 300 ms delay.
4. Card stack (see §6), centred above the name layer.
5. Call to action, arrows, positioning paragraph, and footer row (see §7).

Nothing in the hero is boxed or panelled; every element floats directly on
the photograph. Overflow is hidden so the tilted ribbons and oversized type
never create horizontal scroll.

## §5 Infinite thumbnail ribbons

Two horizontal ribbons of small portrait thumbnails cross the hero behind
the name, each ribbon a repeating strip of portrait placeholder boxes
(roughly 3:4, labelled "[Ribbon portrait placeholder]"). The upper ribbon is
rotated about −4.5 degrees and drifts continuously to the left; the lower
ribbon is rotated about +1.2 degrees, aligned toward the right, and drifts
continuously to the right. Each strip is duplicated so the loop is seamless:
the first ribbon translates −50% of its width over 20000 ms, linear,
repeating forever; the second translates +50% over 25000 ms, linear,
repeating forever. The different durations keep the two ribbons from ever
moving in lockstep. Thumbnails have square corners, no borders, no captions,
and are decorative — hidden from assistive technology, not focusable, and
not links. On smaller screens the ribbons reposition (the upper ribbon sits
lower, anchored from the bottom of the hero) but keep drifting; under
reduced motion they rest at their starting offset.

## §6 Central card stack

Centred in the upper-middle of the hero is a stack of seven portrait cards.
The stack's stage is about 61vw wide and 32vw tall on desktop, centred
horizontally; each card is about 23vw wide, portrait orientation, square
corners, holding a full-bleed portrait placeholder ("[Card portrait
placeholder — beauty editorial]"). Only the front card is fully visible;
cards behind peek out with slight offsets so the stack reads as a physical
pile. Left and right arrow controls flank the stack (thin line arrows,
white, with generous hit areas). Activating an arrow — or clicking the front
card itself — sends the current front card away: it drops by a quarter of
its height while fading out over 800 ms, then rejoins the back of the pile,
and the next card settles into place with a 400 ms transition using a
strong ease curve (cubic-bezier(0.32, 0, 0.12, 1)). The cycle is endless in
both directions. Cards are announced politely to assistive technology
("Portrait 3 of 7"), arrows are labelled "Previous portrait" and "Next
portrait", and keyboard users can operate the stack with the arrow buttons
alone. There is no autoplay advance; the stack only moves when asked.

## §7 Call to action, statement, and hero footer

Below the card stack, centred, is the primary call to action: the words
"View shooting" in uppercase sans, underlined by a hand-drawn-feeling
hairline SVG stroke that extends beyond the text on both sides, as if
sketched in one gesture. It is a link to a placeholder `#` target. On hover
the underline stroke and text shift colour over 500 ms with a plain ease,
matching every other link on the page.

Lower in the hero sits the positioning statement, set in the display serif
with italic emphasis words, split across masked lines that rise one after
another on load (each line starts pushed 101% below its mask and rises over
1200 ms, staggered by 200 ms per line, with a power ease-out). The copy is:

"Velora Lune, a portrait photographer with a private studio in the coastal
city of Marisol Bay. Working worldwide, she captures luminous beauty
portraits. Her signature style pairs refined retouching with dramatic
lighting and a sensual colour palette. With a passion for beauty and
fashion, she creates images that inspire awe and wonder."

At the very bottom of the hero, a footer row spreads three groups across the
width: social links on the left ("Instagram" and "WhatsApp", placeholder
targets), the email address "studio@veloralune.example" centred or right,
and a small scroll hint. The whole row fades and rises in over 1000 ms after
a 500 ms delay once the opening frame clears. Labels are 11–12 px uppercase
sans with wide tracking, white, with grey hover states.

## §8 Below the hero and page footer

Scrolling past the hero reveals a quieter gallery area on a light ground:
the card stack's world opens out into a simple grid or single column of
larger portrait placeholders with small grey captions ("[Gallery portrait
placeholder — floral beauty story]", "Symphony of Petals, editorial series"
and similar invented series titles). Keep this area restrained — white
ground, charcoal text, no cards with shadows, generous margins — so the
contrast with the dark hero feels intentional. The page footer carries, in
small grey sans: "© All rights reserved", a short intellectual-property
notice stating that the photographs and designs belong to the studio and
that permission to use them can be requested at
"studio@veloralune.example", and a credit line "Designed by Studio
Northlight" with a placeholder link. Note honestly in the build that the
footer is subdued by design; do not add newsletter fields, sitemaps, or
social icon rows beyond the text links already specified.

## §8A Motion Table

Trust order used for this table: rendered capture first, then measured
stylesheet values, then script timing literals, then live impression.
Anything not observed is marked "not recorded" and must not be given an
invented millisecond value in the build. Consent, loader, preloader,
spinner, skeleton, and progress artefacts, and zero-duration no-ops, are
excluded from the genuine motion counts and listed separately below the
table.

| # | Trigger | Element | Effect | Duration | Easing / notes |
|---|---------|---------|--------|----------|----------------|
| 1 | Page load | Hero name | Fades in, rises from 25% below final position | 1200 ms, 300 ms delay | Ease not recorded; use a soft ease-out |
| 2 | Page load | Statement lines | Each masked line rises from 101% below its mask | 1200 ms per line, 200 ms stagger | Power ease-out |
| 3 | Page load | Hero footer row | Fades in, rises from 100% below final position | 1000 ms, 500 ms delay | Ease not recorded; use a soft ease-out |
| 4 | Continuous | Upper thumbnail ribbon | Translates −50% width, seamless loop | 20000 ms, infinite | Linear |
| 5 | Continuous | Lower thumbnail ribbon | Translates +50% width, seamless loop | 25000 ms, infinite | Linear |
| 6 | Arrow / card click | Front card | Drops 25% of its height, fades out, rejoins back of stack | 800 ms | Ease not recorded |
| 7 | Arrow / card click | Incoming card | Settles into front position | 400 ms | cubic-bezier(0.32, 0, 0.12, 1) |
| 8 | Scroll past hero | Header monogram / name | Cross-fade: monogram out, name in (reverse on return) | 300 ms each | Ease not recorded |
| 9 | Menu open | Menu links, socials | Rise from 100% below, fade in, staggered | 200 ms each, 50 ms stagger | Ease not recorded |
| 10 | Menu close | Menu links, socials | Drop away in reverse order, staggered from the end | 200 ms each, 50 ms stagger | Overlay itself fades over 200 ms |
| 11 | Menu close (fast path) | Menu overlay, burger, close control | Quick fade swap back to burger | 100 ms | Used when closing without the full sequence |
| 12 | Page load | Background portrait | Settles from 1.2× scale as opening frame clears | 1000 ms | Custom ease; exact curve not recorded |
| 13 | Scroll | Page scrolling | Smoothed scrolling with a 1200 ms glide | 1200 ms | Both orientations; disable under reduced motion |
| 14 | Hover / state change | Header links, socials, email, call to action, arrow glyphs | Colour, fill, and stroke transitions | 500 ms | Plain ease; confirmed in rendered capture, desktop and mobile |

Rendered capture also confirmed the card stack's 400 ms settle transition
(transform, opacity, colour, and visibility, all on the same curve) firing
repeatedly during scroll and hover passes. The script-driven rises, ribbon
drift, and menu sequences above are timed from script literals, as they run
outside the stylesheet. Excluded from genuine counts: the black opening frame's own wipe sequence
and its masked image steps (a loading artefact, roughly 500 ms steps with a
1000 ms final reveal — implement as described in §2 but do not count it as
content motion), a select-component spinner keyframe present in the
stylesheet but unused on this page (1100 ms linear infinite — do not build
it), date-picker and dropdown library transitions bundled in the stylesheet
but not part of this homepage, and any zero-duration state sets. No consent
or cookie interface exists on the page and none may be added.

## Responsive

Breakpoints measured in the stylesheet are 1399 px, 1024 px, and 767 px
(max-width). Behaviour by range:

- Above 1399 px: fully fluid layout. Type, card stage (about 61vw × 32vw),
  cards (about 23vw), ribbons, and spacing all scale with viewport width.
  The hero name spans nearly the full width.
- 1024–1399 px: fluid sizes give way to fixed caps — the card stage becomes
  about 600 × 350 px, cards about 235 px wide, the call to action sits about
  270 px from the hero's bottom, and display type steps down to fixed sizes
  (statement text in the 24–32 px range, large headings around 56 px).
- At and below 1024 px: the hero name variant switches (a differently
  positioned copy of the title, centred higher at about one-third height,
  replaces the desktop-centred one), the upper ribbon anchors from the
  bottom of the hero instead of the top, and the footer simplifies.
- At and below 767 px: the card stage shrinks to about 300 × 170 px with
  cards about 170 px wide, the call to action sits about 60 px from the
  bottom with a smaller underline stroke (about 155 × 36 px), hero images
  are served at a 466 px-wide crop, and labels remain 11–12 px. The
  statement, socials, and email stack without overlapping the card stack;
  if space is tight, the email moves below the socials rather than
  shrinking type.
- Honest limits: only desktop (1440 × 900) and mobile (390 × 844) viewports
  were directly observed for this specification, plus the stylesheet's own
  breakpoint rules. Intermediate widths, landscape phones, and very tall
  desktop windows were not verified; the fixed caps above are the measured
  guardrails, and anything between them should interpolate conservatively
  rather than introduce new layouts.

## What does not exist

- No cookie or consent banner, and no privacy pop-up of any kind.
- No pricing, packages, booking calendar, contact form, or checkout.
- No testimonials, client logos, press mentions, awards list, or statistics
  counters.
- No blog, journal, or news section; no search; no filters or category tabs
  on the homepage.
- No video, no audio, no autoplay media, and no background music toggle.
- No newsletter signup, lead magnet, or discount offer.
- No visible top navigation bar — only the monogram, name, and burger.
- No rounded cards, drop shadows, gradients as decoration (the photographic
  scrim excepted), or accent colours.
- No real names, real photographs, real social accounts, or real email
  addresses anywhere in the build.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small
script for the menu, card stack, header state, and ribbon duplication).
Structure: opening frame, fixed header, menu overlay, hero section
(background placeholder, two ribbons, name heading, card stack with arrows,
call to action, statement, hero footer row), gallery section, page footer.
Use CSS transforms and opacity for all motion so animation stays on the
compositor; the ribbons and rises must not trigger layout. Duplicate each
ribbon strip in markup (or script) for the seamless −50% / +50% loops, and
mark duplicates `aria-hidden`. Implement the card stack as an ordered list
whose DOM order rotates on advance, with the 400 ms settle transition and
800 ms exit as specified. Smooth scrolling, if implemented, must be disabled
under `prefers-reduced-motion` and must never hijack keyboard scrolling.
Placeholder boxes carry visible labels and the intended crop ratios so the
page reads correctly with no photography at all. Keep total script small;
no framework is required, and no external requests beyond fonts are needed.

## Verify

- Load the page: black opening frame clears by itself within about two
  seconds, hero name rises over 1200 ms, statement lines stagger up at
  200 ms intervals, footer row fades in last. No banner or dialog appears.
- Watch both ribbons for at least ten seconds: upper drifts left, lower
  drifts right, neither jumps at the loop point, and they never move in
  lockstep.
- Advance the card stack through all seven cards and back: exit drop is
  800 ms, settle is 400 ms, the cycle is endless, and the announced
  position updates.
- Scroll past the hero and back: header monogram and name cross-fade at
  300 ms with no layout shift.
- Open and close the menu by mouse, keyboard, and Escape: links stagger in
  at 50 ms intervals, focus is trapped while open and restored on close.
- Resize through 1399 px, 1024 px, and 767 px: card stage caps at
  600 × 350 px then 300 × 170 px, title variant switches, nothing overlaps,
  and no horizontal scrollbar appears at any width.
- Check at 1440 × 900 and 390 × 844 specifically; confirm the call to
  action, statement, socials, and email never collide with the card stack.
- Search the built files: only the seven palette hex values appear, every
  email ends in `.example`, every link is a placeholder, and no real name,
  brand, or account handle appears anywhere.
- Enable reduced motion: ribbons rest, rises become fades, smooth scrolling
  is off, and the page remains fully usable.
