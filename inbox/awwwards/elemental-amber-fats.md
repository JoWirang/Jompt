---
title: Elemental Amber — Rich Fats, Made Differently
sourceUrl: https://savor.it/
siteType: Landing Page
author: tole
tags: food-tech, scroll-story, editorial, video-hero, cream-palette
---

# Elemental Amber — Rich Fats, Made Differently

## Role

You are a senior front-end developer and interaction designer building a
single-page, scroll-driven brand site for a fictional food-technology company.
You work from this specification only. Every brand name, person, product,
publication, price, and sentence of copy below is invented for the build; use
it as written and do not substitute real-world names, logos, photographs, or
claims. Where the specification says a timing was not recorded, implement the
behaviour in a sensible, restrained way and do not present an invented number
as a measured fact in code comments or visible copy.

## Goal

Build one long, cinematic homepage for "Amberline", a fictional company that
makes rich cooking fats from elemental feedstocks instead of farms. The page
must feel warm, editorial, and quietly confident: a full-screen video hero, a
pinned photographic story sequence, a slow poetic manifesto revealed line by
line, two tall entry cards leading to process and foods pages, a dark
full-bleed banner, a press-logo grid with hover imagery, and a large footer
with a newsletter invitation. The visitor should understand the proposition in
the first screen, feel the craft in the middle, and reach a single clear
invitation to join the mailing list at the end. Smooth, eased scrolling and
generous cream-coloured space carry the whole experience; nothing should feel
like a dashboard, a shop grid, or a generic SaaS landing page.

## Rules

- One homepage only. Navigation and card links may point to placeholder
  routes, but do not build the linked pages.
- Fully fictional content. Use only the invented names and copy in this file.
  Contact links use the `.example` domain, for example
  `hello@amberline.example` and `https://amberline.example/process`.
- All photography, video, logos, and animated lettering are labelled
  placeholder boxes with descriptive labels and the correct aspect ratios.
  Do not hotlink stock imagery and do not draw a real logo.
- No cookie banner, consent dialog, marketing popup, chat widget, or
  age gate of any kind.
- Colour comes only from the measured palette in §1. Do not introduce extra
  brand hues; photographic placeholders may use muted warm-grey tones inside
  the box only, with the label still legible.
- Type is described by character, not by proprietary family name. Pick freely
  available faces that match the descriptions in §1.
- Motion follows §8A exactly where a duration and easing are given. Where it
  says "not recorded", choose a calm default and keep it consistent.
- Respect `prefers-reduced-motion`: disable smooth-scroll hijacking, pinned
  sequences become normal stacked sections, and reveals show final states.
- The page must remain fully readable with JavaScript disabled: every heading
  and paragraph exists as real text, never only inside a canvas.
- Buttons and links are keyboard-focusable with a visible focus ring, and
  every interactive element has an accessible name.

# Replica Specification

## §1 Palette and type

Measured palette, seven values, used everywhere:

- Warm cream, the dominant page background and light text on dark:
  `#fff9eb`
- Deep brown-black, primary text, dark panels, and the dark button fill:
  `#370808`
- Pale oat, secondary panel and light button fill: `#f0e7d7`
- Soft butter yellow, small highlights, markers, and hover accents:
  `#f8e47d`
- Muted cocoa, the dark button's hover fill: `#522925`
- Toasted sand, the light button's hover fill: `#e2d4bc`
- Pure black, reserved for the full-bleed banner ground and video letterbox:
  `#000000`

The overall impression is cream first, brown-black second, with butter yellow
used sparingly like a highlighter stroke. Large areas are never saturated.
Dark sections invert to brown-black or black with cream text rather than
introducing a new colour.

Typography has three voices:

1. Display: a condensed, high-contrast serif with tall ascenders and tight
   letter-spacing, used for hero and section headlines at very large fluid
   sizes. Headlines are set with tight line-height, often broken across
   lines by hand, and may run to roughly 12rem at desktop width, scaling
   down fluidly toward about 6.4rem on small screens. A mid display step
   runs from about 4.2rem to 7.4rem, and a smaller display step from about
   3rem to 4.4rem.
2. Text and interface: a neutral grotesque sans with even stroke weight,
   used for body copy, buttons, and navigation. Body sizes are fluid,
   roughly 1.4rem to 1.6rem for lead text and 1.1rem to 1.3rem for small
   text, with comfortable line-height around 1.45.
3. Labels: a monospace for eyebrows, counters, timestamps, and footer meta
   text, set small with slight letter-spacing, often uppercase.

Fluid sizing is continuous between a small-screen floor and a desktop
ceiling rather than jumping at breakpoints; implement it with `clamp()` or an
equivalent viewport interpolation. Layout uses a centred grid with wide side
margins and a consistent column gap; content columns align to this grid even
when imagery bleeds to the viewport edge. Corners are mostly square; buttons
carry only a small radius of about 5px.

## §2 Header and navigation

A slim fixed header sits over the hero and stays present while scrolling. On
the left is the fictional wordmark "Amberline" as plain text in the display
serif, linking home. On the right are a small number of text links — Process,
Foods, Mission, Journal, Contact — and a menu control for smaller screens.
The header has no heavy bar background; it reads as type floating over the
page, and its text colour adapts between cream over dark imagery and
brown-black over cream sections. That colour change is a short fade, timed in
§8A. A thin custom scrollbar thumb on the right edge scales subtly as the
page scrolls; it is decorative and must never block content or replace the
native scrollbar for keyboard users. The mobile menu, when opened, is a
full-screen cream panel with large display-serif links and a clearly labelled
close control in the top corner; opening and closing animation timing is not
recorded, so use a calm fade and slight rise.

## §3 Hero video

The first screen is a full-viewport video hero. A labelled placeholder box
fills the viewport, marked "Hero film placeholder — slow pour of golden fat
over warm bread, 16:9, muted, looping". When the film becomes ready it
settles with a slow transform ease, timed in §8A; before that, a plain
cream-to-oat gradient holds the space so there is no layout shift.

Over the lower portion, inside the grid margins, sits the headline in the
condensed display serif, cream over the imagery: "Pure, versatile,
element-made fats". Beneath it, a one-line subtitle in the grotesque sans:
"Rich flavour, rebuilt from first principles." To the right or below,
depending on width, is a pill-shaped light button labelled "Watch the film",
built with the signature two-word dash treatment described in §7. Activating
it opens a modal video player: a dark overlay, a centred 16:9 placeholder
labelled "Episode film placeholder", a timestamp readout in monospace
starting at "0:00", bracket-style Play and Close controls at the corners, and
no autoplay with sound. Closing returns focus to the hero button. The modal
chrome fades in; its exact timing is not recorded.

## §4 Pinned story sequence

Below the hero, a pinned story sequence occupies several viewport heights of
scroll. A stack of large photographic placeholder frames — each labelled, for
example "Story frame 1 — copper vessel and rising steam", "Story frame 2 —
hands folding golden pastry", "Story frame 3 — market stall at dawn",
"Story frame 4 — laboratory glassware with amber liquid", and further frames
in the same spirit, eleven frames in total — crossfades and scales gently as
the visitor scrolls, while a small circular "bubble" motif drifts at the edge
of the frame. The sequence resolves into an outro panel: an animated
lettering placeholder (labelled "Animated headline lettering placeholder",
with the same words present as real screen-reader and fallback text), a short
paragraph — "Reviving an elemental process to make food for everyone, while
leaving more room for wild things in wild places." — and a dark button
labelled "Our process". The scroll-scrubbed timing of the frame sequence is
not recorded; drive it from scroll progress with linear interpolation between
frames, keep one frame fully legible at rest points, and ensure the outro
text is reachable and readable even if the pin is disabled.

## §5 Poetic manifesto

Next is a quiet, cream, text-only manifesto set in large display serif,
revealed line by line behind masks as it enters the viewport. Small inline
line-art motifs — a wheat-free field, a droplet, a horizon — sit between
phrases as labelled placeholder glyphs. The fictional copy reads, with hand
line breaks:

"We craft delicious fats / without depleting the planet. / Without animals,
/ hormones, / antibiotics, / farmland / or fertilisers. / A future with more
/ of the foods we love, / and more room / for wild things / in wild places."

Each line rises from behind its mask once, in reading order, with a gentle
stagger. The per-line duration and stagger were not recorded; keep the whole
passage calm and finish well before the section leaves the viewport. Do not
loop it, and do not hide the text from assistive technology while it is
masked.

## §6 Entry cards: process and foods

Two tall entry sections follow, each built around a vertical stack of
photographic placeholder cards that fan or slide into place on scroll, with
the text block anchored low and offset to the right-hand columns on desktop.

The first is headed "From butter to palm, rethought" with body copy: "One
elemental recipe, tuned for spread, bake, and sear — the old favourites, made
a different way." Its button reads "Our process". The second is headed "Real
fats, real flavour" — again with animated lettering as a labelled placeholder
plus real fallback text — with body copy: "All the calories that carry the
flavour, none of the compromise on performance, footprint, or price." Its
button reads "Our foods". Card imagery is labelled per card, for example
"Process card — steel reactor, warm light" and "Foods card — croissant layers
in close-up". The card stack motion is scroll-driven and its timing is not
recorded; use scroll progress, keep cards upright and readable, and stack
them in a simple column on narrow screens. Buttons start hidden only as a
pre-reveal state in the animated version; with reduced motion or no
JavaScript they are simply visible.

## §7 Buttons

Every call to action shares one construction: a pill with generous padding,
the label split into a left word, a short horizontal dash, and a right word —
for example "Our — process", "Watch — the film", "Join — now". Two colour
ways exist: dark brown-black fill with cream text, hovering to muted cocoa;
and pale oat fill with brown-black text, hovering to toasted sand. On hover
the dash collapses to zero width and fades while the two words slide toward
each other to close the gap; on leave, the words part and the dash returns.
The background colour change is deliberately delayed at rest and immediate on
hover, exactly as timed in §8A. Bracket-style secondary controls — used for
Play and Close in the video modal and menu — show a label flanked by bracket
marks whose clip-path opens on hover, timed in §8A. Focus states mirror hover
states so keyboard users see the same dash collapse.

## §8 Full-bleed banner

A dark full-bleed banner follows: a sticky, viewport-height panel with a
black ground, a full-cover photographic placeholder labelled "Banner
photograph placeholder — golden fat melting in a dark pan", a soft dark
shadow overlay for legibility, and a huge condensed-serif headline in cream
anchored to the bottom inside the grid margins: "All our old favourites, just
made a different way." The banner section is taller than the viewport so the
pinned panel holds while the next section arrives over it. Any parallax on
the background image is scroll-driven and its timing is not recorded; keep it
subtle and disable it under reduced motion.

## §9 Press grid

A press section on cream is headed "In the press", centred on desktop and
left-aligned on small screens, in the mid display serif size. Below it, a
centred wrapping grid of eight logo tiles, each roughly 167 by 96 in aspect,
three grid columns wide on desktop. Seven tiles are links to fictional
coverage, for example `https://press.amberline.example/elemental-butter` and
`https://press.amberline.example/climate-deals`; the eighth tile is a plain
logo with no link. Each tile shows a fictional publication wordmark as text —
"The Morning Ledger", "Climate Desk Weekly", "The Pantry Review", "Field &
Fork", "Signal Magazine", "The Daily Crumb", "Northlight News", and
"Harvest Journal" — inside a labelled placeholder box. On hover or focus, a
photographic placeholder layer fades and scales in behind or over the
wordmark, timed in §8A, suggesting the article's imagery. Tiles never change
size on hover, so the grid does not reflow.

## §10 Footer and newsletter

The footer is large and cream, separated by generous space rather than a rule.
At the top is the "Amberline" wordmark at display size, linking home. Below,
a newsletter invitation in lead text: "Hungry for more? Join our newsletter
and be the first to know where and when to find us." Beside or beneath it, a
dark dash button labelled "Join — now" linking to
`https://amberline.example/contact`, and a contact line:
`hello@amberline.example`. Primary navigation repeats Home, Process, Foods,
Mission, Journal, Contact, and Care as large, easy targets. Social links are
plain text — "LinkedIn" and "Instagram" — pointing at
`https://social.amberline.example/linkedin` and
`https://social.amberline.example/instagram`. A secondary row carries "Press
kit", "Terms of service", and "Privacy policy", all on the `.example` domain.
The final line is a small monospace copyright: "© Amberline 2026." Footer
links fade colour on hover, timed in §8A. There is no email input field on
the homepage itself; the invitation is a link, not a form.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. "Not recorded" means the behaviour exists but no
trustworthy duration was observed; do not invent one.

| Element / trigger | Property | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|
| Hero film, on becoming ready | transform | 2000 ms | 500 ms | cubic-bezier(0.25, 0.1, 0.25, 1) | rendered, both viewports |
| Header, section colour change | color | 200 ms | 0 ms | ease | rendered |
| Custom scrollbar thumb, scrolling | scale | 200 ms | 0 ms | ease | rendered |
| Dash button, hover in/out: left and right words | transform | 800 ms | 0 ms | cubic-bezier(0, 0, 0, 1) | rendered |
| Dash button, hover: dash collapse | transform | 800 ms | 0 ms | cubic-bezier(0, 0, 0, 1) | rendered |
| Dash button, hover: dash fade out | opacity | 300 ms | 500 ms | linear | rendered |
| Dash button, leave: dash fade in | opacity | 300 ms | 0 ms | linear | measured stylesheet |
| Dash button, hover: background | background-color | 500 ms | 0 ms | linear | rendered |
| Dash button, leave: background | background-color | 500 ms | 200 ms | linear | rendered |
| Press tile, hover: image layer | opacity | 600 ms | 0 ms | linear | rendered |
| Press tile, hover: image layer | scale | 600 ms | 0 ms | cubic-bezier(0.33, 1, 0.48, 0.89) | rendered |
| Bracket control, hover: bracket marks | clip-path | 300 ms | 0 ms | ease-out | rendered |
| Small icon / toggle states | scale and opacity | 200 ms | 0 ms | ease (default) | measured stylesheet |
| Link and footer hover | color | 200 ms | 0 ms | ease (default) | measured stylesheet |
| Generic fade elements | opacity | 100–800 ms range across components | 0 ms | linear or ease (default) | measured stylesheet |
| Panel slide elements | transform | 600 ms | 0 ms | cubic-bezier(0.5, 0.5, 0.33, 0.67) | measured stylesheet |
| Expanding panel | height | 300 ms | 0 ms | ease-out | measured stylesheet |
| Fine clip reveal | clip-path | 200 ms | 0 ms | cubic-bezier(0.67, 0.33, 0.33, 0.67) | measured stylesheet |
| Late hero caption settle | opacity and transform | 2000 ms | 2500 ms | ease-in-out / cubic-bezier(0.25, 0.1, 0.25, 1) | measured stylesheet |
| Scripted scroll and reveal tweens | various | common literal values 500, 600, 750, 800, 1500, 2200, and 2500 ms | varies | power2.out, sine.out, circ.out, quad.out, power4.out, linear | script literals |
| Pinned story frames, manifesto line masks, entry-card stacks, banner parallax, animated lettering | scroll-scrubbed | not recorded | not recorded | not recorded | behaviour observed, timing not captured |
| Video modal and mobile menu open/close | opacity / transform | not recorded | not recorded | not recorded | behaviour observed, timing not captured |

Interrupted hovers produce shortened, fractional transition durations in
practice; always implement the full canonical values above and let the
browser interrupt naturally. Smooth scrolling is eased and continuous rather
than stepped; its exact smoothing factor is not recorded.

## Responsive

Two viewports were verified: desktop at 1440 by 900 and mobile at 390 by
844. The page is much taller than either viewport — roughly eleven thousand
to seventeen thousand pixels of scroll depending on width — so pinning and
reveal behaviour must be tested over the full length, not just the first
screen. Layout breakpoints sit at 48em and 64em: below 48em the entry-card
text moves below the imagery with reduced bottom padding (about 9.5rem
instead of 20rem), the press heading aligns left, and press tiles narrow;
above 48em text blocks anchor to the right-hand grid columns and the press
heading centres. Display type scales fluidly between its floor and ceiling
at every width, so headlines never overflow at 390px. Hover-only effects —
the dash collapse, press-tile imagery, bracket clip — must have focus
equivalents and must not hide content on touch devices: press tiles still
show their wordmarks without hover, and buttons remain fully labelled.
Intermediate widths between the two verified viewports were not separately
verified; the fluid type and the 48em/64em breakpoints are the contract, and
any width in between should simply interpolate.

## What does not exist

- No shop, cart, prices, or product purchase flow on the homepage.
- No email input, account system, login, or form of any kind.
- No cookie or consent banner, marketing popup, chat widget, or age gate.
- No blog cards, testimonials, team grid, statistics counters, or FAQ.
- No second page is built; Process, Foods, Mission, Journal, Contact, and
  Care are placeholder links only.
- No real photography, real logos, real publication names, or real contact
  details anywhere; every medium is a labelled placeholder and every address
  uses the `.example` domain.

## Build

Build a single static homepage with semantic landmarks: header, main with one
section per numbered part above, and footer. Use CSS custom properties for
the seven palette values and the fluid type steps. Implement smooth scrolling
with a lightweight library or native `scroll-behavior` plus scroll-driven
reveals via IntersectionObserver; implement the pinned story, manifesto
masks, entry cards, and banner hold with sticky positioning and scroll
progress, falling back to normal flow under reduced motion. The dash button
is one reusable component with dark and light variants. Placeholder media are
boxes with visible labels, correct aspect ratios, and `role="img"` with an
accessible name matching the label. Keep all copy as real text. No build step
or framework is required; if one is used, the output must still be a single
page that works from a plain static server.

## Verify

- Open at 1440 by 900 and 390 by 844: hero headline, subtitle, and button are
  visible without overlap; no horizontal scrolling at either width.
- Scroll the full page: header colour adapts, story frames advance and
  resolve to the outro, manifesto lines reveal once in order, entry cards
  settle, the banner holds, and the footer is reachable.
- Hover and keyboard-focus every button: dash collapses over 800 ms with the
  cubic-bezier(0, 0, 0, 1) curve, background changes over 500 ms, and the
  delayed return is visible on leave.
- Hover and focus each press tile: the image layer fades and scales over
  600 ms with no grid reflow.
- Open and close the video modal and mobile menu by mouse, touch, and
  keyboard; focus returns to the invoking control.
- Enable reduced motion and disable JavaScript in turn: all copy remains
  readable, nothing is stuck invisible, and no pin traps the scroll.
- Search the built files: only the seven palette hex values appear, every
  email and external link uses the `.example` domain, and no real brand,
  publication, or person is named.
