---
title: Crimson Exiles
sourceUrl: https://www.marsrejects.com/
siteType: Landing Page
author: tole
tags: comic, collectibles, storytelling, character, community
---

# Crimson Exiles

## Role

You are a front-end developer and visual designer building a single-page,
comic-book-inspired landing page for a fictional collectible character
universe. You work from this specification alone: every colour, duration,
and layout behaviour you need is stated here, and anything marked
"not recorded" must be implemented with a sensible, quiet default rather
than an invented flourish.

## Goal

Build one long, cinematic scrolling page that introduces "Crimson Exiles",
a fictional collection of 8,000 one-of-a-kind illustrated characters who
were left behind on a dying Earth while a tiny elite escaped to a red
world. The page must feel like opening a graphic novel: oversized
condensed display type, cream paper-like panels alternating with deep
navy night panels, a single hot red accent, character artwork presented
in labelled placeholder boxes, a multi-chapter origin story told in
short dramatic fragments, holder benefits, a phased roadmap, an FAQ
accordion, and a newsletter signup. The visitor should finish the page
understanding the story, the art, and exactly one action: join the
whitelist / subscribe for updates.

## Rules

- Fictional content only. Use the brand name, copy, people, and numbers
  given in this specification. Do not invent additional real-world
  brands, marketplaces, blockchains by name, prices in real currency, or
  external links. Any email address or link you show must use a
  `.example` domain, for example `hello@crimson-exiles.example`.
- Use only the measured palette in §1. Do not add extra hues; derive
  tints and shades by opacity of the listed colours only.
- Typography is described by character, not by proprietary name. Choose
  freely available typefaces that match the described character.
- All artwork is a labelled placeholder box: a solid panel in a palette
  colour with a short centred label such as
  `[Placeholder: hero character group illustration]`. Never hotlink or
  fabricate image URLs.
- Do not build a cookie banner, consent dialog, preloader, or spinner.
  None of those are part of the design.
- Motion must follow the §8A Motion Table. Durations and easings listed
  there are measured; anything marked "not recorded" gets a simple fade
  or no motion at all. Never invent a millisecond value.
- The page is one HTML document with embedded or linked CSS and a small
  amount of vanilla JavaScript for scroll reveals, the FAQ accordion,
  and the horizontal character strip. No build step, no framework
  requirement.
- Keep text selectable, keep focus states visible, and respect
  `prefers-reduced-motion` by disabling scroll reveals and loops.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these, at most these seven):

- Paper cream `#F5F0F0` — the dominant light background; most sections
  sit on it like printed comic pages.
- Deep navy `#021120` — the dark background for night / space chapters,
  the footer, and primary text on cream.
- Signal red `#F74A53` — the single accent: calls to action, chapter
  labels, rules, highlights, hover states. Use it sparingly so it keeps
  its punch.
- White `#FFFFFF` — card surfaces and text on navy/red where cream would
  be too warm.
- Slate grey `#636A73` — secondary text, captions, muted meta labels.

Type character:

- Display face: a very bold, condensed, slightly wide grotesque used in
  all-caps for the giant headlines and chapter titles. Tight
  letter-spacing, tight line-height (around 0.95–1.05), sizes that scale
  fluidly with viewport width so a headline can span nearly the full
  page width. A second, wider cut of the same family character is used
  for eyebrow labels and buttons, also all-caps.
- Body face: a clean neutral humanist sans, regular weight for
  paragraphs, medium for emphasis. Body copy sits around 16–18 px with
  generous line-height (about 1.5). Small meta text drops to about
  11–12 px, often uppercase with wide tracking.
- Italic display accents: occasional story fragments are set in a bold
  italic condensed face to feel like hand-lettered comic narration.
- Buttons are pill-shaped (fully rounded ends) with uppercase wide
  display text. Cards use small radii (about 8 px) or square corners;
  character portraits may be square-cropped. Circular badges use a
  50% radius.

Layout rhythm: full-bleed sections alternating cream and navy, content
constrained to a wide inner column with large side padding on desktop,
very tall page overall (the reference scrolls for many viewport
heights), and oversized type used as a graphic element in its own
right, sometimes partially cropped by the section edge.

## §2 Top bar

A slim top bar overlays or sits above the hero. Left: a small wordmark
placeholder `[Placeholder: Crimson Exiles wordmark]` in navy on cream
(or cream on navy where it overlaps a dark panel). Centre or right: a
short row of text links — Story, Collection, Benefits, Roadmap, FAQ —
in small uppercase wide type. Far right: a red pill button labelled
"Join the whitelist". On narrow screens the links collapse away and only
the wordmark and the pill button remain; a menu button may appear, but
its open-state design is not recorded, so keep it minimal and honest:
a simple stacked list on navy.

## §3 Hero — chapter one

The hero fills the first viewport on cream. An eyebrow label in red
uppercase wide type reads "Chapter one". Below it, an enormous
condensed all-caps headline, two or three stacked lines, navy, for
example "THE ONES / THEY LEFT / BEHIND". Under the headline, one short
paragraph in body type: "Crimson Exiles is a comic-book-inspired
collection of 8,000 one-of-a-kind characters, drawn by hand and brought
to life as digital collectibles. They live in a universe built by their
own community." A red pill button "Join the whitelist" and a quieter
text link "Read the story" sit beneath. The lower half of the hero is a
wide placeholder panel `[Placeholder: frontline characters group
illustration]` with three smaller character placeholder boxes layered
in front of it, slightly overlapping, suggesting a crowd of distinct
figures. A row of four small social placeholder links (labelled simply
"Community", "Chat", "Video", "Updates", pointing to `.example`
addresses) sits at the hero's bottom edge. The three layered character
boxes carry the gentle continuous bobbing loop described in §8A.

## §4 The story — beginning of the end

A navy section. Eyebrow in red: "The beginning of the end". A large
cream condensed headline. Then a sequence of short story fragments,
each a small block of cream body text with key phrases picked out in
red or in bold italic display type, arranged in an alternating
left/right rhythm down the page with placeholder illustration panels
between them (`[Placeholder: doomsday clock illustration]`,
`[Placeholder: launch infrastructure illustration]`,
`[Placeholder: elite departure illustration]`,
`[Placeholder: rebellion gathering illustration]`). The fictional beats,
in order:

1. "The Doomsday Clock has moved too close to midnight to turn back the
   hands of time. Earth is almost beyond repair, and the damage has
   been officially considered irreversible."
2. After numerous expeditions, a programme called Project Beyond
   reveals that the red world cannot sustain itself — Earth must
   provide for its crimson neighbour.
3. After numerous failures, the mission succeeds in delivering
   infrastructure, supplies, and construction materials to the red
   world.
4. Fuelled by the promise of a new home, Earth undergoes an industrial
   revolution to prepare the red world for human life.
5. The first wave of relocation accounts for only 0.1% of humanity — an
   elite, privately selected.
6. As Earth's resources dwindle and communication fades, doubts and
   suspicions fester. Scarcity on the red world demands Earth become
   its benefactor.
7. The deceit is broadcast back to Earth, and from the shadows emerges
   a unified force: the Crimson Exiles. Every attempt at discourse ends
   in violence. There will be no peace.

Each fragment reveals on scroll per §8A. End the section with a huge
red condensed line: "JOIN THE EXILES".

## §5 Join / whitelist panel

A cream panel with a centred column: eyebrow "Official launch", a
condensed headline "Be first through the gate", one paragraph —
"Crimson Exiles is our debut collection for this universe. Stay
up to date by joining our newsletter; all official updates will be
delivered straight to your inbox." — then an email field with a red
pill submit button labelled "Subscribe for updates". The form is
decorative: on submit, show an inline thank-you message in navy text;
do not send data anywhere. A small grey caption notes one email per
launch milestone, no spam. Contact line below: "Interested in
collaborating or partnering with us? Email
`partners@crimson-exiles.example`."

## §6 The collection — art and traits

A cream section. Eyebrow "The collection", headline in navy condensed
type. Two columns on desktop: left, paragraphs explaining that the
collection showcases the relationship between art, technology, and
design; each character is hand-crafted in comic-book style with up to
24 intricate attributes combined algorithmically, drawn from more than
500 unique hand-drawn traits, created without deadline pressure, and
only launched when the team would hang it on their own walls. Right, a
grid of square character placeholder boxes
(`[Placeholder: character portrait 01]` … `08`) with small grey trait
captions under a few of them (for example "Backdrop exile",
"Frontline exile", "Central characters"). Below, a horizontally
scrollable strip of further portrait placeholders that the visitor can
drag or scroll sideways; arrows at each end move it by one card. Arrow
behaviour timing is not recorded beyond the standard reveal in §8A.

## §7 Benefits for holders

A navy section titled "Benefits for holders" in cream condensed type.
A list of five benefit rows, each with a red numeral or marker, a short
cream heading, and one grey-cream sentence:

- A key role in shaping the story — holders vote on chapter outcomes.
- A free digital copy of the first graphic novel.
- Savings on items in the online store.
- Early access to new launches.
- Unlocking roadmap activations as phases complete.

Rows are separated by hairlines in cream at low opacity and reveal in
stagger on scroll.

## §8 Roadmap — mission phases

A cream section, eyebrow "Mission phases", headline "The road to the
red world". A vertical sequence of phase cards, each with a phase
label, a condensed title, and two or three lines of body copy:

1. Communications established — channels open; the community gathers.
2. Meet the exiles — first character reveals and trait breakdowns.
3. Build the rebellion — holder voting and story branches begin.
4. Creators pass airdrop — a pass for early supporters (fictional;
   no real distribution mechanics).
5. Tactical development — interactive chapters and collectible utility.
6. Progress revealed — public development updates.
7. Something to take home — physical editions for holders.
8. Mission success — the universe opens to its community.

Alternate card alignment left/right on desktop; stack them on mobile.
A thin red progress line runs down the centre or left edge. Whether
the line animates with scroll is not recorded; a static line is
acceptable.

## §8A Motion Table

Evidence hierarchy used: rendered animation events first, then measured
stylesheet values, then script literals, then live impression.
Unobserved behaviour is marked "not recorded" and must not be given an
invented duration. Zero-duration bookkeeping events and any
consent, spinner, or preloader artefacts are excluded from the genuine
counts; no consent control was interacted with during observation, and
no cookie banner is to be built.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Hero headline, eyebrow, paragraph, button | Fade and rise into place | 410–510 ms (dominant rendered values 410 ms, 460 ms, 510 ms) | Ease curve equivalent to cubic-bezier(0.44, 0, 0.56, 1); no delay |
| Page load, continuous | Three layered hero character boxes | Gentle vertical bobbing loop, each box on its own cycle | Cycles in the 390–580 ms range per rendered event, repeating | Linear at effect level; no delay |
| Scroll into view | Story fragments, section headlines, benefit rows, roadmap cards | Fade and rise reveal | 300–580 ms; most common 410 ms, 460 ms, 510 ms | cubic-bezier(0.44, 0, 0.56, 1); a minority carry a 300 ms delay for stagger |
| Scroll into view | Secondary elements (captions, small panels) | Fade reveal | 300 ms (script literal duration 0.3 s) | cubic-bezier(0.44, 0, 0.56, 1) |
| Hover | Pill buttons and text links | Colour shift toward red / underline grow | Not recorded as a distinct rendered duration; use the 300 ms script-literal standard | cubic-bezier(0.44, 0, 0.56, 1) |
| Click | FAQ question rows | Answer panel expands/collapses | Not recorded; use 300 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Click | Character strip arrows | Strip scrolls by one card | Not recorded | Browser smooth scrolling is acceptable |
| Ambient | Marquee or ticker strips, if used | Continuous horizontal drift | Not recorded as a separable value; keep slow and pausable | Linear |

Notes: rendered events were plentiful on both desktop and mobile
(thousands of started events, dominated by the three looping hero
elements re-triggering), with genuine durations concentrated between
300 ms and 580 ms and a small set delayed by 300 ms. A handful of
zero-duration events were excluded as bookkeeping artefacts. No
spinner, preloader, or consent artefact is included in these figures.

## §9 FAQ

A cream section, headline "Questions from Earth". An accordion of
eight questions, each a navy condensed-medium row with a red plus/minus
indicator; only one answer open at a time:

- What are digital collectibles and how do they work?
- How can I purchase one of the characters?
- How can I ensure the authenticity of a character?
- What is the story behind the collection?
- Who is behind the creation of the collection?
- Are there events planned for the collection?
- How can I stay updated about collections and events?
- Has AI been used in the creation of the art?

Answers are two or three fictional sentences each, in body type, slate
grey or navy. The last answer states the art is hand-drawn. Purchase
answers must stay fictional and generic — no real marketplace names, no
real prices, no wallet instructions.

## §10 Newsletter and footer

A navy closing section. A wide placeholder panel
`[Placeholder: footer group illustration]` spans the top. Below,
centred: condensed cream headline "Stay up to date", one line —
"All official updates will be delivered straight to your inbox." — and
a second email field with red pill button "Subscribe". Footer row:
wordmark placeholder left; link columns (Story, Collection, Benefits,
Roadmap, FAQ) centre; social placeholder links right, all pointing to
`.example` addresses. Bottom line in small grey text: "© Crimson
Exiles. A fictional universe. Contact
`hello@crimson-exiles.example`."

## Responsive

- Desktop (around 1440 × 900): full alternating layout, two-column
  collection section, alternating story fragments and roadmap cards,
  giant fluid headlines.
- Mobile (around 390 × 844): single column throughout; headlines scale
  down fluidly but stay condensed and dominant; story fragments stack
  above their illustration panels; benefit rows and roadmap cards go
  full width; the character strip remains horizontally scrollable; top
  bar keeps only wordmark and pill button. The page is even taller on
  mobile than on desktop, which is expected — do not compress sections
  to fit.
- Tablet widths were not directly observed; behaviour there is
  breakpoint-inferred: collapse two-column areas to one column below
  roughly 900 px and keep side padding generous. State this inference
  in a code comment.
- Both desktop and mobile rendered motion were observed; use the same
  §8A durations on both. Touch targets for buttons, FAQ rows, and
  strip arrows should be at least 44 px tall on mobile.

## What does not exist

- No cookie or consent banner, and no privacy-preference dialog.
- No preloader, loading spinner, or intro gate; content is present on
  load.
- No real marketplace, mint button, wallet connection, countdown timer,
  price ticker, or live counter.
- No blog, shop checkout, account system, or search.
- No video background is specified; if a panel suggests motion, the
  placeholder box plus the §8A bobbing loop is enough.
- No additional pages: every nav link scrolls within this one page.

## Build

Produce a single self-contained page (one HTML file with embedded CSS
and JavaScript is ideal). Structure it semantically: header, main with
one section per numbered part above, footer. Implement scroll reveals
with an intersection observer adding a visible class; initial state is
opacity 0 and a small downward offset, transitioning over the §8A
durations with the stated easing, and a 300 ms stagger delay only
where §8A allows. The hero bobbing loop uses CSS keyframes translating
the three character boxes a few pixels vertically, each with a
different cycle inside the 390–580 ms rendered range, alternating
direction. The FAQ accordion toggles one open answer at a time with a
300 ms height/opacity transition. Forms prevent default submission and
swap in a thank-you message. Honour `prefers-reduced-motion`: remove
reveals (content simply visible), stop the bobbing loop, and disable
smooth scrolling.

## Verify

- Palette audit: only `#F5F0F0`, `#021120`, `#F74A53`, `#FFFFFF`, and
  `#636A73` appear as colours (opacity variants allowed).
- No real brand, artist, marketplace, or domain names anywhere; every
  email/link uses a `.example` domain.
- Every artwork area is a labelled placeholder box; no external image
  URLs.
- Motion audit: every duration in the code is either inside the
  300–580 ms measured band, the 300 ms script standard, or explicitly
  commented as a not-recorded default; the 300 ms stagger delay appears
  only on reveal groups.
- No cookie banner, preloader, or spinner in the markup.
- Check at 1440 × 900 and 390 × 844: headlines do not overflow,
  sections alternate cream/navy, FAQ opens one answer at a time, both
  forms show their thank-you message, and the page scrolls as one long
  graphic-novel sequence.
- Keyboard pass: nav links, buttons, FAQ rows, and strip arrows are
  reachable and visibly focused; reduced-motion mode shows all content
  without animation.
