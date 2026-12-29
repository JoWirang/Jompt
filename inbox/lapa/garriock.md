---
title: Halloway and Co — Design Leadership on Demand
sourceUrl: https://www.garriock.com
siteType: Agency & Studio
author: tole
tags: agency, design-studio, portfolio, minimal, editorial
---

# Halloway and Co — Design Leadership on Demand

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page marketing site for a fictional two-partner design practice. Work
from this specification alone. Every name, person, client, address, and line
of copy in this document is invented for the rebuild; use the fictional
content exactly as written and do not substitute real brands, real people, or
real contact details. Where the specification calls for imagery or film, use
clearly labelled placeholder boxes rather than external media.

Status note for the builder: this specification was assembled from terminal
inspection of the homepage markup and its own inline styles, plus rendered
browser capture at desktop (1440x900) and mobile (390x844) sizes. Section 8A
records the motion measured in that capture and in CSS, and marks everything
else "not recorded". Do not invent durations, easings, or scroll behaviours
to fill those gaps; implement the recorded states plainly and keep
unrecorded motion absent or instant.

## Goal

Build one long, quiet, editorial page that sells senior design leadership to
fast-moving teams. The page must feel like a printed prospectus brought to
the web: near-black ink on warm off-white paper, oversized light condensed
serif headlines, small numbered section labels, hairline rules between
sections, and generous empty space. A visitor should understand within one
screen that two named partners lead every engagement personally, that the
practice assembles specialist teams per project instead of selling bench
availability, and that the next step is a single "Book a call" action or a
copyable email address in the footer.

The page contains, in order: a slim header, an introduction hero, section
01 "What we do", section 02 "Work" built around one tall film placeholder,
section 03 "How we work" with six service rows, section 04 "The Partners"
with a long client-name line, section 05 "Q&A" with four questions, and a
footer with a large call to action, four live timezone clocks, a copy-email
control, and legal links. There is no pricing table, no blog, no case-study
grid, and no contact form anywhere on the page.

## Rules

- One page only. In-page anchors may jump to sections; the "how we work"
  and legal links point to placeholder destinations on the `.example`
  domain described below and must not open real websites.
- All copy is the fictional copy supplied in this specification. Do not add
  testimonials, statistics, awards, logos, or client names beyond the
  fictional client line in section 04.
- Media is placeholder boxes with visible text labels, for example
  "[Placeholder: tall brand film, muted, looping]". Never hotlink stock
  photography, never use a real person's portrait, and never embed a real
  video file.
- Email addresses and links use the `.example` top-level domain only, for
  example `hello@halloway.example`. Never write a real domain.
- Do not build a cookie banner, consent wall, newsletter popup, chat
  widget, or any modal overlay. None of those exist in this specification.
- Motion is limited to what section 8A records. Anything marked
  "not recorded" must not be given an invented millisecond value in code
  comments, documentation, or behaviour.
- Keep the palette to the measured colours in section 1. Do not introduce
  accent hues, gradients, shadows with colour, or dark-mode variants.
- The layout must remain fully readable with JavaScript disabled, except
  for the live clocks and the copy-email confirmation, which degrade to
  static placeholder text.

# Replica Specification

## §1 Palette and type

Measured colours from the homepage's own inline styles (homepage only;
external pages excluded). Use exactly these and no others:

- Ink black `#000` — primary text, hairline rules at full strength, and the
  dark footer field.
- Paper white `#fff` — text on the dark footer and the lightest surface.
- Warm off-white `#edece8` — the main page background field.
- Pale warm grey `#e8e4df` — secondary panels and the film placeholder
  surround.
- Soft charcoal `#222` — border colour for fine rules where full black
  would be too heavy.
- A default link blue `#09f` was measured in the builder's link token, but
  it is not a designed surface colour on this page; do not paint links,
  buttons, or highlights with it. Links inherit ink colour and are
  distinguished by underline and the arrow glyph instead.

That is six measured values in total; the design visibly rests on the first
five. Translucent variants of black and white were also present in the
markup for overlays and hairlines; reproduce those effects with opacity on
the colours above rather than adding new hex values.

Typography is described by character, not by proprietary name:

- Display face: a light-weight condensed serif with tall ascenders, tight
  apertures, and an editorial, almost fashion-masthead feel. It carries
  every large headline, the partner names, and the footer call to action.
  Set it large, with line-height close to 1.0, slight negative tracking at
  display sizes, and sentence case with occasional italic-free emphasis
  words kept in the same face.
- Text face: a neutral humanist-grotesque sans-serif, regular weight for
  body copy and medium weight for labels and service titles. Body copy sits
  around 19px with a 25px line-height on desktop, as measured in the base
  text style. Small labels (section numbers, clock labels, footer meta)
  drop to roughly 12–17px.
- Numerals in the section labels and clocks use the sans face with tabular
  figures so the clocks do not jitter as seconds change.
- Letter-spacing is effectively zero for body text; small uppercase labels
  may use a touch of tracking, but the measured base is 0em, so keep it
  restrained.

## Header and bottom navigation

A slim header sits at the top of the page over the off-white field. On the
left, a compact wordmark reads "Halloway & Co." in the sans face at small
size. In the centre or right, a single text link "01/ What we do" anchors
to section 01, underlined by a hairline bottom border. At the far right, a
"Get in touch" link anchors to the footer. There is no hamburger menu, no
dropdown, and no search icon at any width.

A separate bottom navigation bar is part of the design: a fixed or sticky
strip along the lower edge carrying the same three elements in miniature —
the "01/ What we do" anchor, an "Introduction" anchor back to the hero, and
"Get in touch" — so the call to action is always one tap away while
scrolling the long page. Its initial state in the markup is transparent
(opacity 0.001, the measured near-zero initial value), implying it fades in
after load or scroll; the fade duration is not recorded, so implement it
appearing without an invented timed animation, or with an instant toggle
once the hero is scrolled past. Keep the bar's background the off-white
field colour with a hairline top rule, and make sure it never covers footer
content: add matching bottom padding to the page.

## Hero — Introduction

The hero is mostly type. A small label row repeats the section marker
"01/ What we do" above the headline, establishing the numbering system the
rest of the page follows. The headline, in the condensed serif at the
largest size on the page, reads:

"Design leadership and trusted talent, on demand."

Break the line so "Design" and "leadership" stack first, then "and trusted
talent" follows, with ", on demand." closing the thought; the exact breaks
may adapt to width, but the words must stay in that order and the comma
before "on demand" must remain. Beneath the headline, two quiet text links
sit side by side: "Introduction" (anchoring to this hero) and "Get in
touch" (anchoring to the footer). No hero image, no badge, no rating stars,
no client logos in the hero. The whitespace below the headline is part of
the design; do not fill it with cards or illustrations.

Several hero elements carry a measured initial state of being translated
50px downward (translateY(50px)) and near-transparent, consistent with a
rise-and-fade entrance. The entrance duration and easing are not recorded;
see section 8A. Implement the final resting state exactly as laid out here
and treat any entrance as unrecorded.

## §01 What we do

Section label: "01/ What we do", set small in the sans face, repeated as a
running header above the content, separated from the hero by a hairline
rule. The section opens with a short serif statement:

"Ambitious teams need speed."

Followed by a supporting line in the sans face:

"Clarity, speed, and senior design talent for teams that move fast."

Then the main paragraph block, set large in the condensed serif so it reads
as a second headline rather than body copy:

"We help growing teams get design working, fast. Whether you're building
your in-house team or need ongoing design leadership without the full-time
hire."

Emphasise the words "growing teams", "leadership", and "fast" by keeping
them in the serif while surrounding connective words may drop to the sans
face at a smaller optical size — the mixed-face headline treatment is a
signature of this page and recurs in sections 03 and 04. The section closes
with a text link, "How do we do this →", anchoring to section 03. The arrow
is a literal glyph, not an icon font.

## §02 Work

Section label: "02/ Work". This section contains almost no copy. Its entire
content is one tall, portrait-format film placeholder — roughly a 9:16
frame, centred or occupying the majority of the column width, with softly
rounded corners (about 5px radius, as measured on the media element) and
the pale warm grey `#e8e4df` as its surround. Label the placeholder box
"[Placeholder: tall brand film, muted, autoplay, looping, plays inline]".
The measured media behaviour is: muted, looping, inline playback, no
controls, no sound, poster frame shown before load. In the rebuild the
placeholder must not actually fetch or play any file; a static labelled box
with the correct aspect ratio is the correct deliverable. No caption, no
project title, no client name, and no grid of thumbnails accompany it. The
restraint is intentional: one film stands for the whole portfolio.

## §03 How we work

Section label: "03/ How we work". The opening statement uses the same
mixed-face serif treatment:

"Built around projects, not availability. We don't sell who's on the
bench. We assemble the best creative talent for the work that matters."

Below the statement, six service rows stack vertically, each separated by a
hairline rule. Each row pairs a service title in medium sans with a short
descriptor line in regular sans:

1. Brand & Identity — Strategy, Storytelling, Visual Systems & Campaigns
2. Product & Experience — UX/UI, Design Systems & Prototyping
3. Motion & Visual — Animation, 3D & Brand Films
4. Technology — Design-to-code, Site Builders & Front-End Frameworks
5. Research & Strategy — Discovery, Testing & Validation
6. Leadership — Fractional Leadership, Team Building & Mentorship

Rows are not cards: no background fill, no border box, no icon, no number
badge. On wide screens the title sits left and the descriptor right on the
same baseline; on narrow screens they stack. Whether rows respond to hover
is not recorded; keep them static rather than inventing a hover effect.

## §04 The Partners

Section label: "04/ The Partners". The statement, again in mixed-face
condensed serif at large size, introduces the two fictional partners:

"Mara Halloway and Jonah Reyes bring deep experience across product and
brand design. Together, they've built, scaled, and redefined design for
startups and global brands alike."

Set the two names largest, as the visual anchor of the section. No portrait
photographs: if a visual is needed, use two labelled placeholder boxes,
"[Placeholder: partner portrait, Mara]" and "[Placeholder: partner
portrait, Jonah]", in the pale warm grey, or omit imagery entirely and let
the names carry the section — the latter is closer to the measured page,
which is type-led.

Beneath the statement, one long client line in smaller serif, names
separated by centred dots, wrapping over several lines. Use this fictional
list exactly:

"Northwind • Helios Health • Cartwheel • Vantage Motors • Pico Bank •
Alder & Finch • Sonora • Brightpath • Kite Systems • Marlow Hotels •
Fernwood • Ostara • Copperline • The Daily Ledger • Veloce • Anagram
Studio • Harbourlight • Novabrew • Fieldnotes • Casa Verde."

These are invented companies; do not replace them with real brands. Two
small text links, "Mara on LinkedIn" and "Jonah on LinkedIn", may sit under
the client line, pointing to `https://social.example/mara` and
`https://social.example/jonah` respectively.

## §05 Q&A

Section label: "05/ Q&A", followed by the serif heading "Questions we get
a lot." Four question-and-answer pairs follow, each question in medium sans
and each answer in regular sans at body size, separated by hairline rules:

1. "How fast can you move?" — "Fast. Most engagements kick off within days,
   not weeks. We keep the team lean so there's no ramp-up or internal red
   tape."
2. "Who does the work?" — "Mara and Jonah lead every engagement directly,
   supported by a handpicked team of specialists shaped around each
   project."
3. "How do you choose who you work with?" — "We only work with trusted and
   personally vetted collaborators."
4. "Are you an agency?" — "Not quite. We work like a design partner, not a
   traditional agency. You get senior expertise without the overhead or
   layers."

Whether the pairs expand and collapse as an accordion is not recorded; the
measured markup presents question and answer together, so render all four
answers visible by default. Do not hide answers behind clicks. The section
closes with the link "Read more on how we work →", pointing to
`https://halloway.example/how-we-work`.

## Footer

The footer inverts to ink black `#000` with paper white `#fff` text. It
opens with a large serif call to action, "Ready to move fast? →", followed
by a "Book a call" link pointing to `https://halloway.example/book`. A
second, shorter prompt, "Ready?", may appear as a small label near the
booking link.

Below, a row of four live digital clocks labelled PST, EST, GMT, and CET,
each showing the current time in that zone in tabular numerals. Before
scripts run, each clock shows the placeholder "--.--". The clocks update
continuously once running; the update interval is not recorded, so a
one-second refresh is a reasonable implementation choice, but do not claim
it was measured. The clocks are decorative proof of a distributed team;
they must not block rendering and must respect the visitor's reduced-motion
preference by updating no more than once per minute in that case.

The contact row contains a copy-email control showing
`mara@halloway.example`. Activating it copies the address and swaps in the
confirmation text "Email copied." for a short moment before reverting; the
confirmation duration is not recorded. A plain mailto link to
`hello@halloway.example` is the no-script fallback. The legal row contains
"Impressum / Privacy Policy" linking to
`https://halloway.example/impressum-privacy`, the line "© 2025 Halloway &
Co.", and a credit line "Made by Studio Fern" linking to
`https://studiofern.example`. Keep footer text small, left-aligned, and
separated by hairline rules in translucent white.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured CSS,
then script literals, then impression. Rendered capture was completed at
desktop (1440x900) and mobile (390x844) sizes; the durations, delays, and
easings below are the values measured there. Canceled and zero-duration
capture artifacts are excluded. Anything not observed stays "not recorded".

| Element | Trigger | Effect | Duration | Evidence |
|---|---|---|---|---|
| Hero and section text/container blocks | Page load | Entrance from the measured initial states (rise from translateY(50px), fade from near-transparent opacity 0.001) to resting position | 600ms with 500ms delay, cubic-bezier(0.12, 0.23, 0.5, 1) | Rendered capture, both viewports; initial-state markup |
| Larger entrance container block | Page load | Entrance to resting state | 800ms, no delay, cubic-bezier(0.12, 0.23, 0.5, 1) | Rendered capture, both viewports |
| Bottom navigation bar | Page load | Entrance from opacity 0.001 initial state to visible | 1000ms, no delay, cubic-bezier(0.12, 0.23, 0.5, 1) | Rendered capture, both viewports; initial-state markup |
| Delayed entrance element | Page load | Entrance to resting state | 400ms with 1000ms delay, linear | Rendered capture, both viewports |
| Link underline pseudo-element | Hover | Transform transition on the link's pseudo-element | 300ms, ease | Rendered capture, both viewports (repeated); measured CSS `transition: transform 0.3s ease` |
| Inline span inside links | Hover / state change | Transform transition | 250ms, ease-out | Rendered capture, both viewports |
| Tall film in section 02 | Load / in view | Muted looping inline playback with poster frame | not recorded (loop length unknown) | Media element attributes |
| Film player chrome (desktop only; not required on the placeholder) | Hover over the film / playback UI | Opacity, visibility, and margin transitions on player controls | opacity 250ms ease; margin-bottom 300ms ease-out (one instance with 650ms delay); opacity 1000ms ease; opacity and visibility 150ms ease with 500ms delay | Rendered capture, desktop only |
| Footer clocks (PST, EST, GMT, CET) | Continuous | Time text updates from "--.--" placeholder | not recorded (interval unknown) | Markup placeholder text |
| Copy-email control | Click / tap | Address copies; label swaps to "Email copied." then reverts | not recorded | Markup confirmation text |
| Anchor links (What we do, Introduction, Get in touch, How do we do this) | Click / tap | Jump or scroll to target section | not recorded | Anchor hrefs only |
| Service rows, Q&A pairs, client line | Hover / click | No measured effect beyond the link transitions above | not recorded | No transition or keyframe measured for these rows |

Measured negatives, stated plainly: the homepage's inline CSS contains no
`@keyframes` rules and no `animation` declarations; the entrance motion
above is driven by script-driven web animations, measured in the rendered
capture, and the only CSS transitions measured in the markup are the
`transform 0.3s ease` instances behind the link-underline row. Do not add
parallax, marquee scrolling, magnetic buttons, cursor followers, or
page-transition wipes; none were measured.

## Responsive

Measured breakpoints in the homepage CSS: a phone range up to about 739px,
a tablet range from 740px to about 1439px, and a wide range from 1440px
upward. Separate desktop, tablet, and phone variants of the header, hero,
and footer exist in the markup, so the rebuild should treat those three
ranges as distinct layouts rather than one fluid squeeze.

- Wide (1440px and up): content column centred with wide margins; service
  rows split title-left, descriptor-right; clocks in one row of four;
  headline at maximum size.
- Tablet (740px–1439px): narrower margins, headline scales down, service
  rows may keep the two-column split until space forces stacking.
- Phone (up to 739px): single column throughout; headline wraps to more
  lines; the tall film placeholder keeps its portrait ratio and spans the
  column; clocks wrap to two per row; the bottom navigation bar remains
  visible with its three anchors; footer rows stack.

Honest limitations: rendered capture was completed at desktop and mobile
sizes and verified the motion in section 8A at both, but exact rendered
sizes and spacing values were not extracted. The breakpoint boundaries
above are measured from CSS media queries; the layout descriptions inside
each range are inferred from the separate desktop/tablet/phone markup
variants and standard practice, and should be treated as guidance rather
than pixel-measured fact.

## What does not exist

- No cookie banner, consent dialog, or privacy popup of any kind.
- No contact form, newsletter signup, or lead-capture modal.
- No pricing, packages, rates, or currency figures anywhere.
- No case-study pages, project grid, or portfolio thumbnails beyond the
  single film placeholder in section 02.
- No testimonials, star ratings, review counts, or award badges.
- No blog, news list, careers page, or team directory beyond the two
  partners.
- No hamburger menu, mega-menu, search, language switcher, or dark-mode
  toggle.
- No social feed embeds, chat widget, or back-to-top button.
- No real brand names, real client logos, real portraits, or real contact
  details; everything is fictional or a labelled placeholder.

## Build

Build a single static page (semantic HTML, one stylesheet, and a small
script for clocks and copy-email) that a reviewer can open directly.
Structure it as header, main with five numbered sections, and footer, using
real heading elements in order and anchor ids `introduction`, `what-we-do`,
`work`, `how-we-work`, `partners`, `qa`, and `footer`. Use CSS custom
properties for the six measured colours and nothing else. Set the display
face with a light condensed serif stack and the text face with a neutral
grotesque sans stack; do not load proprietary fonts. Placeholder boxes get
the pale warm grey background, a hairline charcoal border, centred label
text in small sans, and the correct aspect ratio for the film frame.
Respect `prefers-reduced-motion` by removing the rise-and-fade initial
states and slowing clock updates. Ensure every link is keyboard-focusable
with a visible focus outline in ink black, and that the copy-email control
is a real button with an aria-live confirmation.

## Verify

Before calling the rebuild done, check each of the following:

1. The page shows the five numbered sections in order, with the exact
   fictional copy, partner names, service rows, client line, and four
   Q&A pairs from this specification.
2. Only the six measured hex values appear in the stylesheet, and the
   default link blue is not used as a visible design colour.
3. No real brand, person, domain, or email appears anywhere; every address
   ends in `.example` and every media element is a labelled placeholder.
4. The only timed transition in the code is the measured 300ms transform
   ease; no keyframe animations exist, and nothing marked "not recorded"
   in section 8A has been given an invented duration.
5. At phone width (around 390px), tablet width, and wide desktop width
   (1440px and up), nothing overlaps, the bottom navigation never covers
   footer content, and the film placeholder keeps its portrait ratio.
6. With JavaScript disabled, all copy remains readable, clocks show
   "--.--", and the email fallback link works.
7. No cookie banner, popup, form, pricing, or testimonial has crept in.
