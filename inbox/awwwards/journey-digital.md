---
title: Steady Compass — Strategy and Design Studio
sourceUrl: https://journey-digital.com
siteType: agency
author: tole
tags: agency, editorial, monochrome, lime-accent, motion
---

# Steady Compass — Strategy and Design Studio

## Role

You are a senior front-end engineer rebuilding a single-page agency homepage
for a fictional practice called Steady Compass, working between the invented
cities of Northport and Solmar. Every name, project, award, address and
sentence below is invented placeholder copy. Build exactly this composition;
do not borrow wording, imagery or branding from any real studio.

## Goal

A long, confident, editorial homepage that sells senior strategy, product
design and applied machine-intelligence work to large organisations and
growing companies. The page should feel like a printed annual report crossed
with a control room: huge black type on white, hairline rules, bracketed
mono labels, numbered lists, and one electric lime accent used sparingly.
Motion is crisp and mechanical — masked line reveals, stepped counters and
a slow marquee — never bouncy decoration for its own sake.

## Rules

- One self-contained page; no external images, fonts or libraries required.
  Every photograph or film is a labelled placeholder box describing its
  intended subject, crop and aspect ratio.
- Contact details use `.example` addresses only, for example
  hello@steadycompass.example.
- Never add a cookie or consent banner, a chat widget, a newsletter modal,
  pricing, a shop, login, or any section not specified below.
- Keep all copy fictional and in English. Numbers in brackets, for example
  `[ menu ]`, are part of the visual language and stay literal.
- Respect reduced-motion preferences: with that setting, show all content
  in its final state immediately.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values: ink black `#000`, paper white
`#fff`, pale grey panel `#f2f2f2`, near-black `#131313`, electric lime
`#d7ff6b`, and a small amount of signal blue `#09f` reserved for focus
states and tiny markers. Everything else is black, white and greys derived
by opacity. Lime appears as a highlight swipe behind a word, a hover fill
on rows, and the background of one methodology band — never as body text
on white.

Type by character, no proprietary names: headlines in a tight, neutral
grotesque sans with slightly condensed proportions, set very large with
near-zero letter spacing and line-height around 0.95; occasional italic
serif words inside headlines for contrast, in a high-contrast editorial
serif; labels, numbers, clocks and bracketed links in a plain monospace,
uppercase, small, with wide tracking. Body copy is the same grotesque at
a comfortable reading size with generous line-height.

## Header

A fixed slim bar, white with a hairline bottom rule. Left: the wordmark
"Steady Compass" in bold grotesque. Centre on desktop: two mono city codes,
`[ NPT ]` and `[ SLM ]`. Right: a bracketed `[ menu ]` button in mono.
Opening the menu reveals a full-height white overlay with oversized links —
Work, About, Services, Thoughts, Contact, Careers — each preceded by a
small mono index, plus the two fictional studio addresses and a
`[ close ]` button. The overlay is a plain panel, not a slide-in drawer
with imagery.

## Hero

Full viewport height, white. A mono eyebrow reads "Calm guides for hard
crossings." Below it, three stacked headline lines at display size:
"Global." then "independent studio." then, mixing serif italics,
"Human centred." and "machine enabled." A bracketed pill link
`[ Let's talk ]` sits under the headline. The lower half is a wide
placeholder box labelled "Hero film still — team at a long table, window
light, 16:9", with a small mono caption in its corner. No gradient
overlays, no stock-photo treatment.

## What we do

A two-column editorial block: left, a mono section label `( What we do )`;
right, a large paragraph explaining that the studio builds high-performing
products, applications and large content-rich websites end to end, for
enterprises with bold ambitions and scale-ups ready to grow. A bracketed
link `[ See selected work ]` closes the block. Hairline rules separate
this from neighbouring sections.

## Services index

Heading "Services" at display size, then a numbered index of six rows.
Each row: a mono code such as `[ 1 . 1 ]`, a service name in large
grotesque — for example "Machine Intelligence Strategy", "Applied
Automation", "Customer Service Systems", "Platform Integration",
"Business Model Innovation", "Custom Web Applications" — and a right-aligned
arrow. Rows are separated by hairlines; hovering a row fills it with lime
and nudges the arrow. A closing link reads `[ Explore our expertise ]`.

## Selected work

Heading "Our Work", then three large case cards in an alternating grid.
Each card is a tall placeholder box labelled with its fictional subject,
for example "Case image — banking app on a handset, portrait crop", a mono
sector tag such as `[Sector] Finance`, and a headline in the style of
"Making wealth tools feel effortless, one tap at a time", "When community
matters more than the platform", and "Reimagining the cabin screen".
Cards are plain rectangles with square corners. A final text link reads
"see all work" in lowercase display type.

## Awards band

A black band with white type. Mono label `( Experience and Expertise )`,
headline "Award-winning work, rewarding results." Below, four award rows,
each with a mono `[awards]` tag, an arrow glyph, a fictional award name
such as "Northport Design Awards", and a large count — 20, 3, 3, 3 — set
in display type. Rows are divided by faint white hairlines.

## Methodology

A lime-tinted band. Mono label `( Chart and Refine )`. Four large words
stacked — Strategy, Design, Intelligence, Technology — beside the phrase
"to refine your" and a rotating set of nouns: Industry, Experience,
Capability, Efficiency, Products, Service. A paragraph explains the
fictional Chart and Refine method: strategic clarity with deep execution
capability, progress at every step. A bracketed link `[ Our methodology ]`
with the word "read" in mono sits at the foot of the band.

## Radical transparency

White section, headline in lowercase display type: "radical transparency."
Two columns of body copy arguing that most studios hide behind layers and
junior talent, while here clients speak directly to senior strategists,
designers and engineers. A closing line states the maths is simple:
experienced teams move faster, decide once, and build it right first time.
No portraits, no testimonial carousel.

## How we work and thoughts

Mono label `( How We Work )` with a headline about loving big ambitions,
hard problems and short deadlines, and a paragraph describing tight
cross-functional teams. Then `( Thoughts and Opinions )`: heading
"articles" in lowercase display type, a short paragraph, a link
`[ Read our latest issues ]`, and one repeated article card whose
placeholder box is labelled "Article cover — abstract compass rose,
square crop" with the fictional title "The only icebreaker you will ever
need".

## Footer

Black footer. Two live-clock blocks in mono showing the current time and
the fictional city names NORTHPORT and SOLMAR. Two address blocks:
`[NPT] No. 4 Harbour Lane, Northport` and `[SLM] No. 88 Old Mill Street,
Solmar`, both clearly fictional. The tagline "Calm guides for hard
crossings." repeats at display size. A row of bracketed mono links —
`[ work ] [ about ] [ services ] [ thoughts ] [ newsletter ] [ contact ]
[ careers ]` — then "Contact us" and a large `[ Let's talk ]` link, plus
hello@steadycompass.example.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero headline lines | Masked rise into place, opacity fade | 800ms, some lines delayed 400ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Page load / scroll into view | Section blocks and cards | Rise with slight overshoot settle | 400ms | sampled spring curve, gentle overshoot |
| Scroll into view | Paragraph and list items | Fade and small upward shift | 460ms, delay 50ms | linear |
| Scroll into view | Large headings | Longer fade-rise | 760ms, delay 50ms | linear |
| Ambient loop | Award counts / stepped ticker | Value changes in discrete steps | 2000ms | steps(31, jump-start) |
| Ambient loop | Marquee strip | Slow continuous horizontal drift | 51200ms | linear |
| Hover | Service rows and links | Lime fill, arrow nudge | 300ms | ease-out |
| Menu open/close | Overlay panel | Fade with masked link rise | 400ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Rotating noun in methodology | Single word swap | Crossfade | not recorded | not recorded |
| Clock in footer | Time digits | Update once per minute | not recorded | not recorded |

No other animation timing was measured; anything not listed above is
"not recorded" and should be implemented as an instant state change or
the closest row above, never with invented timings.

## Responsive

Breakpoints follow three bands: desktop from 1200px, tablet from 810px to
1199px, and mobile below 810px. On mobile the hero headline scales down
but keeps its stacked lines, the services index becomes a single column
with codes above names, work cards stack full width, the awards counts
sit beside their labels, and the footer clocks and addresses stack.
The header keeps wordmark and `[ menu ]` only. Verified at desktop
1440x900 and mobile 390x844; intermediate widths between those bands were
not individually verified, so keep layouts fluid rather than fixed.

## What does not exist

No cookie banner, no pricing table, no client logo wall, no testimonial
slider, no team directory, no blog index beyond the single article card,
no search, no language switcher, no dark-mode toggle, and no real
photography or video — placeholder boxes only.

## Build

Build one semantic page: header, main with the sections in the order
above, footer. Use CSS custom properties for the six palette values,
fluid type with clamp(), hairline borders, and square corners throughout.
Implement reveals with an intersection observer adding a class; counters
and the marquee with CSS animation using the table timings. The menu is a
button toggling an overlay with focus trapped while open and Escape to
close. Clocks use the visitor's local time offset for the two fictional
cities. Keep JavaScript small and dependency-free.

## Verify

Check at 1440x900 and 390x844: hero lines reveal once on load, service
rows fill lime on hover, award counts step rather than count smoothly,
the marquee drifts slowly, the menu opens and closes with keyboard only,
no horizontal scrolling occurs, placeholder boxes carry visible labels,
and with reduced motion enabled every section is fully visible with no
animation. Confirm no real brand names, addresses or copy appear anywhere
and every contact address ends in `.example`.
