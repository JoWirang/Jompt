---
title: Crimson Cue Gatherings
sourceUrl: https://www.dufourcollaborative.com/
siteType: Agency & Studio
author: tole
tags: event-production, agency, scroll-driven, editorial, video-hero
---

# Crimson Cue Gatherings

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional live-events production agency. You
work from this specification alone. Where this document gives a measured
value, use it exactly. Where it says a value was not recorded, choose a
sensible implementation and do not present your choice as a measured fact.

## Goal

Build one long, theatrical scrolling page for "Crimson Cue Gatherings", an
invented agency that designs and produces large live gatherings: summits,
galas, launches, ceremonies and conferences. The page must feel like a show
being called from the wings — deep wine-red darkness, a signal-red accent,
oversized light serif headlines, small mono labels, full-bleed moving imagery,
and a sequence of colour-changing service chapters that the visitor scrolls
through rather than clicks through. It ends in a contact footer with a short
enquiry form. The whole experience is one page; there are no sub-pages to
build, only in-page anchors and a full-screen menu overlay.

The fictional copy in this specification is the copy to use. Do not substitute
real company names, real client names, real people, real phone numbers or real
email addresses anywhere. Contact details use the reserved `.example` suffix
only, for example `hello@crimsoncue.example`.

## Rules

- One page, semantic HTML, one stylesheet, one script. No build step is
  required; a modern animation library with a scroll-trigger plugin and a
  smooth-scroll helper may be loaded from a CDN, because the reference
  behaviour is scroll-scrubbed and line-masked in ways plain CSS cannot
  reproduce cleanly.
- Every photograph and video is a labelled placeholder box: a solid or
  subtly graded panel carrying a short bracketed label such as
  `[ Placeholder: gala hall wide shot ]`. Never hot-link stock imagery and
  never leave an empty grey void with no label.
- Do not build a cookie banner, a consent dialog, a preloader, a spinner or a
  skeleton screen. None of those belong in the finished page, even though
  loading states exist in many production sites.
- Colour is used in large flat fields. Sections each own a theme (background,
  text, heading, border, button colours) and the theme swaps as a whole;
  do not sprinkle accent colour decoratively inside a section that has not
  claimed it.
- Headlines are light-weight serif, tightly tracked, sentence case, and very
  large. Labels and eyebrows are small uppercase mono. Body copy is a clean
  grotesque sans at a medium weight with tight letter-spacing.
- Corners are essentially square. The only rounded shapes are pill buttons,
  circular icon chips and the custom cursor bubble.
- Respect `prefers-reduced-motion`: disable smooth scrolling, word rotation,
  pinned scroll sequences and hover fills, and show all content in its final
  state immediately.
- All interactive elements are keyboard reachable, the menu traps focus while
  open, and the form has real labels, not placeholder-only labels.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven values, plus transparency of them:

| Role | Value | Where it works |
| --- | --- | --- |
| Deep wine | `#6b0020` | Hero and first service chapter background; menu text; footer ground |
| Signal red | `#fa4238` | Headings on wine, menu panel background, button fills, borders |
| Warm off-white | `#efeae8` | Body text on dark themes; light section background |
| Rich black | `#000` | Productions section background; body text on light themes |
| Ink navy | `#1e2664` | Second service chapter background |
| Deep teal | `#093f47` | Third service chapter background |
| Forest | `#3f4f3b` | Fourth service chapter background |

No other hues are introduced. Photographic placeholders may use darkened,
desaturated grades of the section colour so the page still reads as one
system before real media exists. A translucent black overlay sits over the
hero media so off-white type stays legible.

Typography, by character rather than by name:

- Display serif: a light (300-ish) high-contrast serif with elegant,
  slightly condensed letterforms, used for every headline. Italic is used
  sparingly for one or two emphasised words per headline. Letter-spacing is
  tight, about −0.04em, and line-height is 1.0–1.1.
- Text sans: a neutral grotesque at medium weight for paragraphs and
  buttons, letter-spacing about −0.03em, line-height about 1.4.
- Mono: a semibold monospace for eyebrows, numbers, menu indices and small
  labels, uppercase, widely tracked relative to its tiny size.

Measured size scale (desktop, before fluid scaling): the largest display
size is about 11.25em, then 8em, 6em, 4em, 3em and 2em heading steps; body
text sits around 1.125em with 1em and 0.875em supporting sizes; eyebrows are
roughly 0.625–0.75em. In practice the whole layout is built on an em-based
fluid scale tied to viewport width, so type and spacing shrink together
instead of jumping at breakpoints. Reproduce that behaviour: set a fluid
root size and express section padding (about 3em page padding on desktop),
gaps and component sizes in em. Page padding steps down at tablet and
mobile widths.

Buttons are pills. Two variants exist: an outline pill whose border and
text take the section theme colour, and a filled pill in signal red with
wine text. Each button carries a small square icon chip at its right end
containing an arrow; the chip is a rounded square, not a circle. Button
text is duplicated in a masked roll-over: on hover the label rolls upward
by one line-height while an identical copy rolls in beneath it.

## §2 Fixed navigation and menu overlay

A fixed bar sits over everything. On the left, a compact wordmark in
off-white (on dark themes) drawn as a simple geometric monogram plus the
agency name in small caps; invent a plain text/SVG wordmark for the fictional
brand, do not trace any real logo. On the right, a pill-shaped menu button
labelled "Menu" with a two-line hamburger glyph. The button label itself
rolls over to "Close" when the menu is open, using the same masked
roll-over as other buttons, and the two hamburger lines cross into an X.

Opening the menu slides in a tall signal-red panel from the right edge. On
desktop it is a wide column (roughly 47em, capped at the full viewport
width) with generous top padding; on mobile it fills the screen. Inside,
five numbered destinations are stacked vertically:

1. 01 — Home
2. 02 — Gatherings
3. 03 — Services
4. 04 — About
5. 05 — Contact

Each row shows its two-digit mono index, then the destination name in large
light serif, then a hairline rule beneath. On hover, the name rolls upward
inside its mask to reveal an italic duplicate, the index shifts, and the
rule draws across. Rows reveal in a staggered rise when the panel opens.
The panel background is signal red and all text on it is deep wine. The
rest of the page dims behind it and does not scroll while it is open.
Choosing a destination closes the panel and smooth-scrolls to that section.
Escape closes it too.

The navigation recolours itself to stay legible as sections change theme
underneath it; implement this by toggling a theme class on the bar based on
which section is under it, with the measured 500 ms custom-property
transition listed in §8A so the swap is a fade, not a snap.

## §3 Hero — full-viewport moving backdrop

The hero is exactly one viewport tall, deep wine themed, with a full-bleed
muted looping video placeholder behind everything: a labelled panel reading
`[ Placeholder: slow aerial of a lit gala floor ]`, darkened by a
translucent black overlay. A still-image placeholder sits under the video
layer so the hero is never blank before the video can play; when the video
starts, the still fades out (this loading fade is an artifact of media
loading, not a designed motion moment — see the exclusions in §8A).

Content is anchored to the lower left with the standard page padding. The
headline is two lines in the largest serif size:

> Be
> *Memorable*

The second word is a rotating word inside an overflow-hidden mask. It
cycles through a short list of adjectives — Memorable, Effortless,
Unexpected, Curious, Bold, Ambitious — each word rolling up and out as the
next rolls in, letter by letter with a small stagger, pausing between
words. The rotating word is italic. For accessibility the headline carries
a static accessible label ("Be memorable") and the rotating span is hidden
from assistive technology.

Beneath the headline, offset toward the right half of the screen, a short
paragraph in off-white sans:

> "Crimson Cue Gatherings is a live-events agency for moments that have to
> land. We design the room, call the cues, and leave guests with a story
> they retell."

A small circular "scroll" indicator sits at the bottom-right corner: a
ring with a downward arrow that nudges vertically. It is a link to the
intro section. The hero text block, the menu button and the wordmark
animate in on load — rising and fading with masked line reveals — but the
exact entrance timings were not captured as discrete measured values, so
keep the entrance under about a second and a half total and do not claim a
precise figure. There is no call-to-action button in the hero; the scroll
indicator is the only invitation.

## §4 Intro statement

Directly after the hero, a light off-white section with black text. It is
mostly empty space and type. A very large serif statement, left aligned,
spans most of the width:

> "We are a production agency built for the extraordinary — the right
> expertise in the room, every detail guided with intention, and a vision
> turned into an evening people remember long after they leave."

One or two words are italicised. Below and to the right, a smaller serif
paragraph (about 15em wide, aligned to the end of the container) supports
it. Lines of both blocks reveal through masks as they enter the viewport:
each line rises from behind its own clipped mask with a slight stagger.
No imagery, no buttons, no cards in this section. The restraint is the
point — it is a breath between the hero film and the colour chapters that
follow.

## §5 Services — pinned colour chapters

This is the centrepiece. A tall scroll region (about 400vh) pins a
full-viewport stage. Four service chapters occupy the stage one at a time;
as the visitor scrolls, each chapter slides/clips over the previous one and
the entire stage changes theme colour. The four chapters, in order:

1. **Creative Direction** — deep wine background, signal-red heading.
   Tags: Storytelling, Discovery, Concepting, Programming, Design.
   Copy: "We give your vision a form. Story, design and experience come
   together in every detail, built to work as one message in the room."
2. **Technical Production** — ink navy background.
   Tags: Production design, Logistics, Entertainment management,
   Script writing.
   Copy: "The craft behind the cue. Staging, lighting, sound and run of
   show, built so nothing pulls focus."
3. **Guest Experience** — deep teal background.
   Tags: Registration, Communications, Seating, Protocol, Hospitality.
   Copy: "Great hospitality is the art of feeling welcome. Getting there is
   effortless, being there is comfortable, and leaving is the only hard
   part."
4. **Logistics** — forest background.
   Tags: Planning, Project management, Vendors, Venue, Transportation.
   Copy: "Timelines, vendors, venues, transport and security — an
   infrastructure that supports every detail."

Each chapter layout: a mono index ("01"–"04") and the chapter title in
large serif on the left; a vertical list of the tags in sans, each separated
by hairlines, beneath or beside the title; the descriptive paragraph; and a
tall portrait image placeholder on the right, labelled per chapter, for
example `[ Placeholder: creative team pinning a mood wall ]`. The image is
slightly inset from the stage edge and moves with a gentle parallax against
the scroll. A single pill button, "Discover services", sits at the lower
left of the stage and persists across chapters, recolouring with each
theme — its colour transition is deliberately suppressed while the theme
itself is animating so the button follows the chapter colour directly
instead of lagging behind it.

Implementation notes: the scroll drives a scrubbed timeline — chapter
panels translate/clip in sequence, titles and tags stagger in per chapter,
and the background colour interpolates between themes. Because it is
scrubbed, there is no fixed millisecond duration for a chapter change; it
is bound to scroll position. That is stated plainly in §8A rather than
inventing a number. On mobile the stage still pins, but the image shrinks
to a band above the text and the tag list compresses to two columns or a
wrapped row. If reduced motion is preferred, unpin everything and stack the
four chapters as ordinary full-width sections in their theme colours.

## §6 Selected gatherings — black index with hover imagery

A rich-black section. At the top, a huge italic serif heading, "Our
Gatherings", in off-white, left aligned, partially cropped by the section
edge if the viewport is narrow. Beneath it, an index list of six fictional
productions. Each row is a full-width link with a hairline rule above it,
the production name in large serif on the left and a small mono category
and year on the right:

- The Lantern Library Opening — Ceremony, 2025
- Northwind Stream Summit — Conference, 2025
- The Velvet Ballet Gala — Gala, 2024
- Aurora Pictures Premiere — Launch, 2024
- The Harborlight Foundation Dinner — Fundraiser, 2024
- Meridian Forum — Summit, 2023

Behind the list sits a stack of full-bleed background image placeholders,
one per production, all hidden except the active one. Hovering (or
focusing) a row crossfades/scales the corresponding background image in,
dims the other rows, and shows a custom cursor bubble that follows the
pointer reading "Show gathering". The active row's name shifts slightly
right and turns italic. On touch devices there is no hover: tapping a row
shows its image as a banner above the list, and the cursor bubble never
appears.

Below the list, a filled signal-red pill button, "Show all gatherings",
centred or left aligned with the list. It is decorative in this build — it
may link to `#` with an accessible label — but it must have the full button
hover treatment from §1.

The custom cursor bubble deserves its own note: a small pill in signal red
with wine mono text that trails the pointer with a soft lag, scales up when
entering a production row, and flips to the other side of the pointer near
the right viewport edge so it never clips. It is pointer-events-none and
only exists on fine-pointer devices.

## §7 About statement, testimonial and contact footer

After the black index, a deep-wine section carries a centred statement in
large serif, off-white with signal-red italic accents:

> "With decades of combined experience, we curate gatherings grounded in
> strategy, produced with precision and elevated by invention. It is how we
> create an event full of surprise, with a process that is free of it."

Under it, a quiet outline pill button, "More about us", and a single
testimonial block: a short quote in serif italic — "They called cues we did
not know existed. Our guests are still talking about that night." —
attributed in mono to an invented person, "Mara Ellison, Director, Meridian
Forum". No avatar photograph; a small monogram disc placeholder is enough.

The footer is a tall pinned-feeling region (the reference reserves roughly
275vh of scroll for its footer reveal; reproduce the effect with a shorter
scrubbed reveal if 275vh feels excessive, but keep the sense of the footer
rising to meet the visitor). Its ground is deep wine. Layout:

- Left: a huge serif heading, "Collaborate *with us*", the last two words
  italic in signal red, followed by a short paragraph: "Tell us a little
  about your upcoming gathering using the form, and a member of our team
  will be in touch soon."
- Right: the enquiry form — "Your name", "Your email", "Your message"
  (a multi-line field), a checkbox agreeing to a privacy policy (the words
  "Privacy Policy" are a link to `#`), and a filled pill submit button
  labelled "Send message". Fields are underlined rather than boxed:
  transparent background, a hairline bottom border in off-white at low
  opacity that brightens on focus, off-white text, small mono labels above
  each field. On submit, prevent the default action and swap the form for a
  success message, "Thanks for your submission — we aim to reply as soon as
  possible", with an error state styled the same way if fields are empty.
- Bottom row: contact details on the left — `hello@crimsoncue.example` and
  a fictional phone number in the reserved style `+1 (555) 010-0142` — a
  giant wordmark spanning the full width above the legal line, and a legal
  row reading "© 2026 Crimson Cue Gatherings. All rights reserved." with
  "Privacy Policy" and "Terms & Conditions" links. The giant wordmark is
  signal red, cropped slightly by the bottom edge, and rises into place as
  the footer completes its reveal.

## §8A Motion Table

Measured motion only. "Rendered" rows were observed running in a real
browser at desktop 1440×900 and mobile 390×844; "stylesheet" rows are
declared values that the rendered behaviour matched. Scroll-scrubbed
sequences have no fixed millisecond duration and are recorded as such.
Excluded from the genuine counts and from this table: two media-placeholder
opacity/visibility fades of 300 ms linear per viewport (a loading artifact,
not designed motion), any preloader behaviour, and all zero-duration
transitions. No consent interface was interacted with at any point.

| Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Hover / focus | Button label | Rolls up one line-height inside mask | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered, both viewports |
| Hover / focus | Button arrow icon | Translates right out of its chip as a copy enters | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Hover / focus | Button icon chip background | Rotates 90° and recolours | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Hover / focus | Button hover fill | Clip-path expands diagonally from bottom-left | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Hover / focus | Button text and border colour | Colour crossfade to hover theme | 525 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Focus-visible | Button focus ring | Box-shadow ring appears | 200 ms | cubic-bezier(0.32, 0.72, 0, 1) | Stylesheet |
| Section change under bar | Navigation theme | Two custom properties crossfade the bar colours | 500 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered, both viewports |
| Idle loop / hover | Scroll-down indicator icon | Vertical nudge (transform) | 525 ms | cubic-bezier(0.32, 0.72, 0, 1) | Rendered, both viewports |
| Pointer move over index | Custom cursor bubble | Trailing transform toward pointer; scale on row entry | 735 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Hover | Inline text link | Colour and underline offset change | 400 ms | ease | Rendered, both viewports |
| Hover | Card / row media | Transform and opacity shift together | 400 ms | cubic-bezier(0.625, 0.05, 0, 1) | Rendered |
| Page entry | Main wrapper | Opacity fade-in after a delay | 300 ms, delay 800 ms | ease-out | Rendered (mobile) + stylesheet |
| Hover | Small icon button glyph | Transform shift | 150 ms | ease-in-out | Stylesheet |
| Hover / focus | Form field border | Border-colour brightening | 300 ms | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet |
| Menu open/close | Menu panel and rows | Panel slide, staggered row rise, label roll-over | not recorded | not recorded | Observed behaviour only |
| Idle | Hero rotating word | Masked letter roll between adjectives | not recorded | not recorded | Observed behaviour only |
| Scroll | Services chapters | Pinned stage, chapter clip/translate, theme colour interpolation | scrubbed — no fixed ms | scroll-bound | Observed behaviour only |
| Scroll | Intro and statement lines | Masked line rises on entry | not recorded | not recorded | Observed behaviour only |
| Hover / focus | Productions background | Image crossfade behind index list | not recorded | not recorded | Observed behaviour only |
| Scroll | Footer reveal and giant wordmark | Rising reveal over a tall scroll region | scrubbed — no fixed ms | scroll-bound | Observed behaviour only |

Supporting script evidence, for flavour rather than as table rows: the
page's animation code uses duration literals between 300 ms and 1500 ms,
staggers between 12 ms and 100 ms, and named easings in the expo/power
family plus one custom ease. Use values in those ranges for the
"not recorded" rows above; do not present any specific pairing of those
literals to a specific element as measured fact.

## Responsive

Breakpoints measured in the stylesheet: 991 px, 767 px and 479 px
(max-width), with hover-specific rules gated behind
`(hover: hover) and (pointer: fine)`.

- Above 991 px: full layout as specified. Menu panel is a wide right-hand
  column; services chapters show text left, portrait image right;
  productions index shows name left, category/year right; footer form sits
  beside the heading.
- 768–991 px: page padding reduces; the services image narrows; the
  productions category column may drop under the name; the footer stacks
  heading above form.
- 480–767 px: single column throughout. Hero headline scales down with the
  fluid root size; the rotating word still fits on its own line. Services
  stage pins with the image as a top band. Menu panel fills the screen.
  Cursor bubble disabled (coarse pointers never see it).
- Below 479 px: smallest type step, tag lists wrap, form fields full width,
  giant footer wordmark crops more aggressively. Nothing may overflow
  horizontally at 390 px wide; the index rows truncate gracefully with the
  category hidden if space runs out.

Touch targets are at least 44 px. The pinned services sequence must remain
usable with touch scrolling — no scroll-jacking beyond the pin itself, and
the page must never trap the visitor inside a chapter.

## What does not exist

- No cookie or consent banner, no preloader, no spinner, no skeleton
  screens, no toast notifications.
- No real brand, client, person, venue or city names; no real email
  addresses, phone numbers or social links. Every name in this document is
  invented and every address ends in `.example` or uses a 555 number.
- No pricing, no packages, no booking calendar, no e-commerce, no search,
  no blog, no newsletter field separate from the enquiry form.
- No sub-pages: menu destinations are anchors on this one page. Production
  rows do not open case-study pages in this build.
- No light/dark mode toggle; theme is per-section and automatic.
- No stock photography and no external image URLs — labelled placeholders
  only.
- No autoplay audio, ever. The hero video placeholder represents a muted
  loop.

## Build

Build in this order and keep the page working at each step:

1. Skeleton: semantic sections in order — fixed nav, menu overlay, hero,
   intro, services stage, productions index, statement/testimonial,
   footer with form. Apply the palette as CSS custom properties per theme
   class (`theme-wine`, `theme-navy`, `theme-teal`, `theme-forest`,
   `theme-black`, `theme-light`) so a section recolours by swapping one
   class.
2. Type and layout: fluid root font size, em-based spacing, the heading
   scale, pill buttons with masked label roll-over and icon chip, hairline
   rules, underlined form fields.
3. Static states: every section must read perfectly with JavaScript
   disabled — chapters stacked, first production image visible, menu
   reachable as a simple list if the overlay script fails.
4. Motion layer: smooth scrolling; masked line reveals; hero word rotation;
   menu open/close with staggered rows; pinned services sequence with
   theme interpolation; productions hover backgrounds and cursor bubble;
   footer reveal. Wire the measured durations and easings from §8A exactly.
5. Accessibility pass: focus order, focus trap in the menu, aria labels on
   icon-only controls, static accessible headline, reduced-motion
   fallbacks, sufficient contrast on every theme (off-white on wine, navy,
   teal and forest; wine on signal red; black on off-white).
6. Form behaviour: inline validation, success and error swaps, no network
   submission.

## Verify

- At 1440×900: hero fills the viewport with no scrollbars; headline,
  paragraph and scroll indicator are all visible; menu opens as a right
  column; scrolling pins the services stage through all four colour
  chapters and releases cleanly; hovering each production row swaps the
  background and shows the cursor bubble; the footer form submits to the
  success message.
- At 390×844: no horizontal overflow anywhere; menu fills the screen;
  services chapters remain readable with the image as a top band;
  productions rows are tappable and show their image without hover; the
  form is fully usable with the on-screen keyboard open.
- Button hover at both sizes rolls the label, moves the arrow, rotates the
  chip and sweeps the fill diagonally in about half a second with the
  specified easing — not instantly, not with a bounce.
- With `prefers-reduced-motion` emulated: no smooth scrolling, no pinning,
  no rotation, all content visible immediately, menu still opens and
  closes.
- Keyboard only: tab reaches the menu button, every menu row, every
  production row, the form fields and the submit button, with a visible
  focus ring throughout; Escape closes the menu and returns focus.
- Search the finished files for any real-world brand or client name, any
  email not ending in `.example`, and any hex colour outside the seven in
  §1. All three searches must come back empty.
