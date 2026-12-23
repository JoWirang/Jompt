---
title: Juno Hartley — Websites That Bring Inquiries
sourceUrl: https://andreebel.de/en/index.html
siteType: Portfolio
author: tole
tags: freelance-designer, portfolio, conversion, editorial, scroll-story
---

# Juno Hartley — Websites That Bring Inquiries

## Role

You are a front-end developer and interaction designer rebuilding, from this
specification alone, the one-page portfolio of a fictional freelance web
designer. The page is long, editorial and conversion-led: a huge statement
headline, six full-bleed project chapters whose background colour floods the
whole viewport as you scroll, quiet index lists, testimonials, four services,
a four-step process, an about block, awards, and a short multi-step inquiry
form. Everything is hand-built feeling: warm paper, near-black ink, one hot
accent, mono labels, pill buttons, and motion that is mostly colour and
transform easing rather than spectacle — except for a flowing ribbon canvas
behind the hero and a wavy footer edge.

## Goal

Produce a single self-contained page that a visitor can scroll top to bottom
and, at any point, understand three things: what this designer makes, proof
that it works, and exactly how to start a project. The primary conversion
action ("Start a project") is present in the fixed header, in the hero, and
again as a full form at the end. Secondary action is always "see the work".
The page must feel calm and confident, never salesy: short sentences, honest
numbers, generous whitespace, and project imagery given the largest possible
stage.

## Rules

- All brand names, people, projects, places, quotes and contact details in
  this specification are fictional. Use them exactly as written; do not
  substitute real-world names.
- Contact links use `.example` addresses only, for example
  `hello@junohartley.example`. Never use a real domain for email or links.
- Every photograph or screenshot is a labelled placeholder box (for example
  "[Placeholder: project screenshot on laptop and phones]") with the stated
  aspect ratio. Do not hotlink or invent image URLs.
- Do not add a cookie banner, consent bar, popup, chat widget, newsletter
  modal, pricing table, blog, or shop. None of those exist on this page.
- Motion values in §8A are measured. Use them as given; where a value says
  "not recorded", choose a tasteful equivalent and do not present it as
  measured.
- Respect `prefers-reduced-motion`: disable the ribbon canvas animation,
  marquee drift, sheen sweeps and large transforms; keep content fully
  readable with no animation at all.
- Keep the page fast and semantic: one `h1`, labelled sections, a skip link,
  visible focus states, and alt text on every placeholder.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven colours as hex values):

- Paper background: `#efeee9` — the warm off-white that fills most of the
  page and returns between project chapters.
- Ink: `#111110` — near-black text, dark buttons, dark project chapters.
- Accent: `#e5482b` — a hot vermilion used sparingly: hover states, small
  markers, progress and emphasis. Never as a large fill.
- Muted text: `#6b6a64` — secondary copy, captions, meta lines.
- Hairline: `#d6d4cc` — borders, dividers, list rules on paper.
- Deep project tint A: `#4a1917` — a dark oxblood used as one project
  chapter's full-viewport background.
- Pale project tint B: `#c8d1d6` — a cool grey-blue used as another project
  chapter's full-viewport background.

Other project chapters alternate between ink-dark and warm pale tints in the
same family; describe any additional chapter tint in words (for example
"deep green-charcoal", "warm sand", "pale sage") rather than adding new hex
values. On dark chapters, text flips to the paper colour; on pale chapters,
text stays ink. The whole page background cross-fades between chapter tints
as the reader scrolls (see §8A), so the header and margins always match the
chapter in view.

Type, described by character (no proprietary names):

- Display: a contemporary grotesque sans with tight, slightly condensed
  proportions and medium weight, used for the hero headline, section
  statements, project names and large numerals. Headlines are sentence case,
  tight line-height (around 0.95–1.05), slight negative tracking.
- Mono: a neutral monospace for navigation, buttons, labels, counters, meta
  lines, form fields and footer text, mostly 12–15px, often uppercase or
  small with generous letter-spacing on labels.
- Body copy sits in the display sans at comfortable reading sizes (around
  15–22px), line-height about 1.5, maximum measure roughly 34–60 characters
  in narrow columns and wider in the about block.

Measured size landmarks: hero headline fluid between about 44px and 124px;
the giant footer word fluid up to about 200px; project-name marquee fluid up
to about 300px; section statements roughly 32–78px fluid; service and step
headings roughly 26–44px; lead paragraph about 22px; UI/mono text 12–15px.
Buttons are pills (fully rounded, about 40px radius); project images have
soft corners around 18px; cards and form chips use 10–22px radii; small
markers are circles.

Layout constants: side padding is fluid, about 5vw with an 18px minimum.
Content is full-bleed with that padding rather than a narrow centred column.
Sections are separated by large vertical breathing room and hairline rules,
not by boxed cards. The page is very long — roughly twenty-six desktop
screens — so rhythm and counters matter.

## Header

Fixed top bar, transparent over whatever chapter colour is behind it, with a
skip-to-content link before it for keyboard users. Left: a compact monogram
logo, the letters "JH" in a solid ink rounded square (flipping to paper on
dark chapters), acting as home link. Centre/right: mono navigation — Work,
Services, Process, About — smooth-scrolling to their sections. Far right: a
small outlined language pill labelled "FR" (a decorative second-language
switch; it may link to `#` in the replica) and a solid ink pill button
"Start a project →". On dark chapters the logo, nav and pills invert to
paper tones; the transition is a measured colour fade (§8A). On mobile the
nav links disappear, leaving logo, language pill and the project button.

## Hero

Full first viewport on paper. Behind the copy, a full-bleed canvas draws a
slow, flowing ribbon or wave line-work in ink/accent tones — abstract,
thin, elegant, reacting gently to pointer or time; it must never reduce
headline legibility and is hidden from assistive technology. Copy block
anchored lower-left: an `h1` in two lines, "Websites that / bring in
inquiries." at the largest fluid size. Below, a row split in two: left, a
lead paragraph — "I design and build websites for freelancers, non-profits
and small businesses, from my studio in Larkspur Vale, for clients
everywhere. Fast, clear and built so visitors get in touch." Right, two pill
buttons: solid "Start a project →" and outlined "See my work". A small mono
scroll hint sits at the bottom edge (a live clock or "scroll" label is
acceptable; keep it subtle and aria-hidden). Entrance: headline lines rise
and fade in sequence; exact rendered timing is in §8A.

## Selected work — six project chapters

The heart of the page. Six projects, each a near-full-viewport chapter, in
this order, each with: a mono counter line "Selected work · n / 6"; a giant
project-name marquee line (the name repeated twice, separated by "·",
drifting slowly, aria-hidden, fluid up to about 300px, low contrast against
the chapter tint); a large 4:3 screenshot placeholder (labelled, e.g.
"[Placeholder: project website shown on a laptop and phones]") with soft
18px corners and a diagonal sheen that sweeps on hover; then a meta row —
left, project title as `h3`, a mono line "Website · Category · 2026", and
one or two sentences of description; right, an outlined pill "View project
→". As each chapter enters, the entire page background cross-fades to that
chapter's tint and header/text colours flip for contrast.

The six fictional projects:

1. "Wander the Carpathians" — Website · Travel guide · 2026, on the deep
   oxblood tint. "Travelling slowly through mountain villages: honest
   routes, good food and open invitations."
2. "The Ember Chronicle" — Storytelling · Website · 2026, on ink-dark.
   "The chronicle of a valley that never burned: a story that still gets
   under your skin."
3. "Roadside Rest Guide" — Website · Portal · 2026, on the pale grey-blue
   tint. "Every motorway rest stop, rated and findable in seconds, even
   from the passenger seat."
4. "Hartley Optics" — Website · Retail · 2026, on deep green-charcoal.
   "An optician's site where booking an eye test takes under a minute."
5. "Casa Lumen" — Website · Hospitality · 2026, on warm sand. "A small
   guesthouse with big mornings: rooms, breakfast and direct booking."
6. "One Crate Moving" — Website · Logistics · 2026, on pale sage. "A
   removals company that quotes a whole move from a single photograph."

## More work index

Back on paper. Heading "More work". A hairline-ruled index list of four
rows; each row is a full-width link with the project name large on the left
and mono meta on the right ("Art direction · Website · Brand · 2026" style).
Rows: "Larkspur Online", "Restaurant Solenne", "Trattoria al Ponte",
"Studio Form 38". On hover, the row indents slightly and the name takes the
accent colour (measured in §8A). No thumbnails here — typography only.

## Social projects index

Same index treatment, heading "Social projects", four rows for non-profit
work: "Maren Diabetes Trust — Website · Foundation", "Family Office
Larkspur — Website · Non-profit", "LIA Circle — Website · Non-profit",
"Summer Night Relief — Website · Non-profit". Keep the tone identical to
More work; the point is that pro-bono work gets the same craft.

## Testimonials

Heading "What clients say". Two large quotes in display type, each followed
by a mono attribution. Fictional quotes: "Working with Juno was easy from
day one. She listened, delivered quickly and kept us in the loop at every
step. The result is more than satisfying." — "Clara Benton, Hartley Optics".
And: "Besides our website, Juno redesigned our menus and our business
cards. Everything from one person, and it all fits together." — "Tomas
Reyes, owner, Trattoria al Ponte". Generous whitespace; no carousel, no
stars, no logos row.

## Statement band

One enormous sentence across the page, display type, fluid up to about 78px:
"A website shouldn't just look good. It should bring you customers." Words
may reveal on scroll; if unmeasured in your build, keep it static and
readable. This band is the hinge between proof and services.

## Services — what I do

Heading "What I do", intro line: "Four services, one goal: people should
visit your site, understand what you offer and get in touch. Everything from
one person, no agency detours." Four numbered service blocks (01–04), each
with a mono kicker, a large title, a paragraph and a short checklist:

1. 01 · Focus · Conversion — "Landing pages". "One page, one goal. For
   campaigns, new offers or events, built so visitors get in touch."
   Checklist: one clear call to action; measurable, without cookies;
   online in a few weeks.
2. 02 · Design · Tech · SEO — "Websites". "Your online presence that also
   sells: a clear structure, copy that answers questions, and a way to get
   in touch on every page." Checklist: concept and design; responsive on
   every device; SEO basics and fast loading; maintenance on request.
3. 03 · New · Bespoke — "Websites with AI assistance". "I now also build
   with AI tooling. It makes development faster and gives me more time for
   design and detail. Concept, design and the review of every line stay
   with me." Checklist: hand-built instead of page builders; faster
   delivery; effects and animations like on this site; you still talk to a
   human.
4. 04 · Offline · Printed — "Print". "So online and offline feel like one:
   brochures, flyers, posters and business cards." Checklist: design and
   final artwork; print-ready files; coordination with the print shop.

Services may be presented as expanding rows or stacked panels; keep all
four fully readable without interaction on touch devices.

## Process — how we work together

Heading "How we work together", intro: "Open communication is the
foundation of every project. You always know what we're working on and what
comes next." Four steps in a row on desktop — Talk, Concept, Design,
Launch — each with a large ghost numeral, a small line icon, a title and
two sentences: Talk ("We talk about goals, audience and budget. Free and
without obligation."); Concept ("You get a structure, content and a fixed
quote before anything starts."); Design ("First the design of the
homepage, then the rest. You see every step."); Launch ("The site goes
live, fast and measurable. I stay your point of contact."). On wide screens
with a fine pointer, hovering a step expands it while siblings compress,
revealing its paragraph (measured timings in §8A); a subtle animated wave
texture runs inside the active step. On smaller screens steps stack, always
expanded.

## Case-study teaser

A slim band: "How this site was made" with one line — "I built this website
with AI assistance, in two days instead of weeks." — and a text link "Read
the case study →" pointing to `#`. Keep it understated; it is a credibility
aside, not a section.

## About

Heading as a statement: "One point of contact, from the first call to
launch." Two columns: a portrait placeholder box ("[Placeholder: portrait
of the designer at work]", portrait aspect) and copy: "I'm Juno Hartley, a
freelance web designer. I live in Larkspur Vale and work with clients all
over the world. I design and build websites for restaurants, retailers,
non-profits and service businesses. Every project starts with an open
conversation: we clarify goals and audience, then I create a concept that
fits you exactly." Followed by an outlined pill "Let's talk →" scrolling to
the contact form.

## Awards

Heading "Awards". A hairline list of four honours with small badge
placeholder boxes: "UI Design — Continental Design Honours 2026", "UX
Design — Continental Design Honours 2026", "Innovation — Continental
Design Honours 2026", "Honours — Atelier Web Awards 2025". Badge images
render muted/greyscale and colourise on hover (measured in §8A). No trophy
imagery, no laurel clip-art.

## Contact — multi-step inquiry form

Heading "Tell me about your project." Sub-line: "Three quick questions, and
I'll get back to you within two working days." Direct-contact line:
"Prefer to write directly? hello@junohartley.example · +00 000 0000000"
(fictional number, mono). Then a stepped form card:

- Step 1, "What do you need?" — selectable chips: Website, Landing page,
  Online shop, Print.
- Step 2, "Where are you right now?" — chips: Starting from scratch; I
  have a website that needs to get better.
- Step 3, "What is it about? (optional)" — a free-text area.
- Step 4, "How can I reach you?" — fields Name, Email, Website.
- Privacy note in small mono: "When you send this form, your details are
  emailed to me so I can handle your inquiry. More in the privacy policy."
- Navigation: "Back" (ghost) and "Next →" (solid pill); final step submits.
- Success state replaces the form: "Thanks, your inquiry has arrived! I'll
  get back to you within two working days." Error state: "Sorry, that
  didn't work. Feel free to email me directly at
  hello@junohartley.example."

Chips are pill outlines that fill ink with paper text when selected. The
form must work with keyboard alone, announce step changes, and never lose
entered data when moving back.

## Footer

A full-width photographic band (placeholder: "[Placeholder: wide studio
photograph, muted]") with a wavy top edge, over which sits the closing line
"Reduced, not quiet." and a giant fluid wordmark "Juno Hartley" (up to
about 200px). Below, a mono footer row: "© 2026 Juno Hartley", links
"Legal notice" and "Privacy" (both `#`), and "Back to top ↑" smooth
scrolling to the hero. Footer text inverts appropriately over the photo
band; keep contrast honest with a dark overlay if needed.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values,
then script literals. Loader, spinner and consent artefacts: none were
observed; nothing of that kind is included in the counts below. A small
notice element transition (500ms) was rendered but is excluded from the
genuine design-motion rows as a transient hint, not page design.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Page background on scroll into a project chapter | background-color cross-fade to chapter tint | 600ms | ease (default) | rendered, both viewports |
| Header logo, nav, pills on dark/light chapter change | colour and background fade | 300–400ms | ease | rendered, many events |
| Language pill hover | background, colour, border fade | 300ms | ease | rendered (dominant event class) |
| Pill buttons hover | lift translateY(-2px) plus colour/background | 250ms | ease | stylesheet; transform rendered on mobile |
| Index rows (More work / Social) hover | indent padding-left to 18px, name colour to accent | 300ms | ease | stylesheet; padding rendered on mobile |
| Project image hover | diagonal sheen sweep across screenshot | not recorded | not recorded | visual only |
| Project-name marquee | slow horizontal drift, name repeated | not recorded | linear (assumed, unmeasured) | visual only |
| Hero ribbon canvas | continuous flowing line-work | not recorded | not recorded | visual only |
| Hero headline entrance | lines rise and fade, staggered | script literal up to 2400ms total | expo.out (script literal) | script, not rendered as CSS events |
| Scroll reveals (headings, rows, meta) | fade/translate-in, stagger 80–120ms | script literals 300–1100ms | power3 / expo.out (script literals) | script |
| Process step expand (wide, fine pointer) | flex-grow expansion, paragraph max-height reveal | 700ms grow; 600ms reveal; colour delays 100–500ms | cubic-bezier(.22,1,.36,1) | stylesheet |
| Process step wave texture | background-position wave loop, runs on hover/focus, paused otherwise | 1100ms, infinite | linear | rendered (paused state captured on desktop) |
| Service row icon / summary marker | rotate 45deg when open | 300ms | ease | stylesheet |
| Awards badge hover | greyscale/muted to full colour | 500ms | ease | stylesheet |
| Form chip select | fill ink, text paper | not recorded | not recorded | stylesheet state only |
| Smooth scrolling (anchor + wheel) | eased page scroll | not recorded | not recorded | script behaviour |
| Footer wave edge | gentle wave motion | not recorded | not recorded | visual only |

Rendered capture summary: desktop produced 351 raw animation events (313
started transitions, dominated by 300ms colour/background/border fades from
header inversion and hovers, plus 400ms and 600ms fades); mobile produced
715 raw events (676 started, including 250ms button transforms and index
padding transitions). The only CSS keyframe animation on the page is the
process-step wave above. Everything else is transitions plus script-driven
scroll/entrance work, so do not invent additional keyframe loops.

## Responsive

Verified at 1440×900 desktop and 390×844 mobile; both rendered fully with
genuine motion events, so no viewport is unverified. Measured breakpoints
cluster at 900px, 800px, 700px, 600px and 400px. Behaviour: below about
900px the header nav links hide (logo, language pill and project button
remain), hero copy stacks with buttons full-width-ish, project meta rows
stack with the button under the text, process steps become a single column
always expanded, and the about columns stack. Below about 600px type clamps
to its minimums (hero about 44px, marquee about 90–150px), index rows stack
name over meta, form chips wrap two-per-row, and side padding bottoms out
at 18px. Hover-only effects (step expansion, sheen, badge colourise) must
have tap/focus equivalents or simply not gate content. Touch targets stay
at least 44px. The giant marquee and footer wordmark must never cause
horizontal scrolling at any width.

## What does not exist

No cookie or consent banner. No pricing table or packages. No blog, news or
article pages. No shop, cart or checkout. No client login. No newsletter
signup. No chat widget. No video. No carousel or slider controls. No
social-media icon row. No map. No FAQ accordion (services may expand, but
there is no question list). No second language version needs building; the
"FR" pill is decorative in this replica. No dark-mode toggle — chapter
tints are scroll-driven, not a user setting.

## Build

Build one static page with semantic landmarks (`header`, `main`, labelled
`section`s, `footer`), the skip link, and the fictional copy above. Use CSS
custom properties for the seven palette colours, fluid `clamp()` type at
the measured landmarks, and the measured transition durations/easings from
§8A. Implement chapter background cross-fade with an intersection observer
toggling a theme class on the body (600ms background transition; header
inversion 300–400ms). Hero ribbon: a lightweight canvas line animation,
paused off-screen and under reduced-motion. Marquee: duplicated text
translated in a slow linear loop, aria-hidden. Process expansion only
inside a `(hover:hover) and (pointer:fine) and (min-width:900px)` query.
Form: stepped panels with chip radio behaviour, back/next, inline success
and error states, no real submission endpoint (simulate locally). All
imagery as labelled placeholder boxes with correct aspect ratios. Keep
total motion honest to §8A: transitions and script reveals, one keyframe
wave, no invented loops.

## Verify

- Header, hero, six chapters, both indexes, testimonials, statement,
  services, process, teaser, about, awards, form and footer all present in
  order, with counters "1 / 6" through "6 / 6".
- Scrolling through chapters cross-fades the page background (600ms) and
  inverts header colours (300–400ms) with readable contrast on every tint.
- Buttons lift on hover (250ms); index rows indent and take the accent
  (300ms); process steps expand on wide fine-pointer screens (700ms,
  cubic-bezier(.22,1,.36,1)) and are fully readable stacked on mobile.
- Only the seven listed hex colours appear; all other tints are described
  in words. No real brand, person, place or project names anywhere; email
  uses `.example` only.
- At 390×844 nothing overlaps, no horizontal scroll, nav is reduced to
  logo/language/button, and the form completes end-to-end by touch and by
  keyboard, including back navigation and both end states.
- With `prefers-reduced-motion`, canvas, marquee, sheen and transforms are
  still, and every word remains readable.
- No cookie banner, popup, pricing, blog, shop or chat appears anywhere.
