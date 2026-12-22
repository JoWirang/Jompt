---
title: Craftboard — Roles for People Who Design and Build
sourceUrl: https://designengineer.io/
siteType: Tech & SaaS
author: agot
tags: job-board, design-engineering, monochrome, diagram-hero, editorial-list
---

# Craftboard — Roles for People Who Design and Build

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page job board for hybrid design-and-code roles. The reference is a
quiet, almost diagrammatic page: a narrow 600px reading column floating on
an off-white field, surrounded by faint technical-drawing ornaments —
concentric circles, dashed rings, tiny mono annotations, equaliser bars and
blinking registration dots — that assemble themselves on load and then keep
moving very slowly. There is no marketing hero, no photograph and no colour
accent anywhere. The product is the list itself: company, age of posting,
role title, place, and a pay band written out in words.

Build it as one self-contained page. Every company, person, place, figure
and sentence in your build is invented. Company marks are labelled
placeholder tiles, never real logos. Any address you show uses the reserved
example domain, for instance hello@craftboard.example, and is never placed
at the end of a sentence.

## Goal

Recreate the layout, hierarchy and motion of the reference as closely as
the measurements below allow: the centred 600px column, the three-line
wordmark, the animated technical diagram behind and around the first
screen, the count line, the dense job rows with their hover choreography,
the essay and quotation blocks with mono margin codes, the reading list,
the email capture card, and the colophon footer. Motion values are labelled
by source: CDP rendered values first, then CSS measured values, then JS
literals. States that were not triggered during capture are labelled as
untriggered rather than invented.

## Rules

- Fictionalise everything: brand, companies, people, places, pay bands and
  copy are invented; the only real address anywhere is the source reference
  in the file header, which never appears in the page itself.
- Amounts are always written in words, for example "two hundred twenty to
  three hundred fifty thousand per year" and "submit a role for two hundred
  twenty-five". No currency symbols or currency codes anywhere, including
  in these rules, in placeholders, and in code comments.
- No telephone numbers. Email and link targets use the reserved example
  domain and are never the final token of a sentence.
- Media are labelled placeholders: a 24px rounded tile reading "logo
  placeholder", a portrait disc reading "portrait placeholder". No photos
  of people, no external images, no video, no canvas.
- The page is monochrome. If a colour other than the greys in section 1
  appears, it is a bug, apart from one muted red reserved for form errors.
- Every animation in the motion table ships with its reduced-motion
  fallback. Nothing essential may depend on motion finishing.
- Keep the build self-contained: no tool names, folder paths or capture
  notes inside the page copy.

# Replica Specification

## §1 Palette and type

Light theme, measured from the stylesheet custom properties:

- Ink black `#000000` for headings and primary text.
- Mid grey `#616161` for secondary labels.
- True grey `#808080` for the tiny mono annotations and hairlines.
- Pale grey `#a6a6a6` for the equaliser bars and quiet meta text.
- Hairline grey `#bfbfbf` for circle strokes and dividers.
- Panel grey `#f2f2f2` for the soft filled discs behind the diagram.
- Page background `#fafafa`; the body renders on `#fafafa` with black text.
- Pure white `#ffffff` for the email card and logo tiles.
- Translucent veil `#fafafacc` for the sticky fade under the header.
- Shadow ink `#00000026` and light shadow `#0000000f` for the email card.
- Error red `#b42318`, used only for form validation text.
- Focus blue is not part of the palette; use a 2px solid `#000000` outline
  offset by 2px so keyboard focus stays monochrome.

A dark branch exists in the stylesheet with inverted greys: background
`#0f0f0f`, panel `#121212`, hairline `#171717`, quiet text `#595959`,
annotation grey `#808080`, secondary `#999999`, ink `#ffffff`, veil
`#05050599`. Build the light theme as the default; if you add a theme
toggle, swap exactly these tokens and nothing else. The dashed rotating
ring is hidden in the dark branch.

Type, three families only:

- Display serif for the wordmark and section headings: a light-weight
  editorial serif, weight 300. The main heading renders at 24px with 32px
  line height. Use a free editorial serif substitute with a light cut.
- Body sans for everything readable: weight 300, 16px, 24px line height.
  Job-row company names and role titles sit in this family; keep them the
  same size so the row reads as one line of information, not a headline.
- Mono for annotations: 8px diagram labels in `#808080`, 10px to 12px
  margin codes such as the three-letter section tags, and the count line.
  Mono text is uppercase where it acts as a code, normal case where it is
  a label.

Spacing rhythm: the column is `max-width: 600px`, centred from the 768px
breakpoint up, with a 24px left offset and 16px side padding below it.
Sections are separated by 64px to 96px of vertical space. Hairlines are
1px. Radii are small: 4px on logo tiles, 8px on the email card, full
circles on discs, dots and the round arrow button.

## §2 Header and wordmark

The header is minimal. On the left, the wordmark stacks on three lines in
the display serif: "Craft", "Board", then a small mono suffix line. It is
text only, no icon. On the right, one quiet text link reads "Submit a role
for two hundred twenty-five" and points to the submission anchor. There
are no other navigation items, no menu button, and no search field in the
header. The header sits above the diagram layer, which is decorative and
pointer-transparent. A translucent `#fafafacc` veil softens content that
scrolls beneath it. The header does not shrink, hide or gain a shadow on
scroll; that behaviour was not observed and must not be added.

## §3 Animated technical diagram

Behind and around the first screen sits a full-bleed decorative diagram,
built from absolutely positioned divs and inline SVG, never canvas. Its
parts, all captured as rendered animation events:

- Two large concentric filled discs in `#f2f2f2` and `#fafafa` that scale
  from 0.6 to 1 while fading in, holding invisible for the first half of
  a 1500ms linear run, so they bloom late rather than pop.
- A grey disc that starts at scale 2, invisible, and settles to scale 1
  over 1500ms linear, again holding opacity 0 until the midpoint.
- Circular wipe masks: a `#f2f2f2` disc rotated minus 45 degrees and a
  15 percent opacity disc, each revealed by a clip-path polygon sweeping
  left to right over 1500ms with cubic-bezier(0.8, 0, 0.2, 1). A mirrored
  wipe-up variant sweeps bottom to top on a 620px wide panel at the 768px
  breakpoint and up; below that breakpoint the panel is hidden.
- A 360px by 360px square outline rotated 225 degrees, offset minus 15px
  on both axes, drawing itself by scaling X from 0 to 1 while fading in
  over 1250ms linear.
- Three conic-gradient rings whose border angle rotates one full turn
  over 5000ms linear, infinite, with delays of 0ms, 300ms and 600ms, so
  the highlights chase each other around the circles.
- A reverse-spinning conic ring at 5500ms linear infinite, and one very
  slow dashed ring rotating 360 degrees over 150000ms linear infinite
  after a 1500ms delay. The slow ring is the page's resting heartbeat;
  it must be imperceptible at a glance.
- Rows of equaliser bars along the bottom edge: 10px tall bars in
  `#a6a6a6`, transform-origin at the bottom, scaling Y through a
  ten-step irregular sequence. Two patterns alternate: a 5000ms linear
  infinite pattern with delays of 0ms, 500ms, 600ms, 800ms and 1000ms,
  and a 7000ms linear infinite pattern with delays of 200ms, 300ms and
  700ms. The scale values step between 0.15 and 1 in uneven increments,
  never a smooth sine.
- Five 2px blinking dots in `#808080`, opacity 0.1 at rest, flashing to
  full opacity between 45 and 55 percent of a 6000ms linear infinite
  cycle, delayed 0ms, 1000ms, 2000ms, 3000ms and 4000ms.
- Tiny mono annotations scattered at the diagram edges — two-character
  codes, single digits, operators — each fading in over 1500ms linear.
  A 1px vertical tick 16px tall hangs below one label, and a 12px tall
  ruler strip of 1px ticks sits above another. These annotations are
  decoration; mark the whole layer aria-hidden.

The diagram never intercepts clicks and never causes horizontal overflow
at 390px wide; the capture confirmed scroll width equals viewport width
on mobile.

## §4 Count line and job list

Below the diagram, a mono count line reads "Count" followed by a middle
dot and the number of open roles, for example "Count · twenty-seven".
Write the number in words to match the amounts rule. The count sits in
the 600px column with 96px of space below the list that follows.

Each job row is one link containing, left to right: a 24px by 24px rounded
logo placeholder tile, the company name, a muted age label such as "posted
twenty-three hours ago" or "posted two months ago", the role title, the
place, and the pay band in words, with an occasional equity note such as
"a fraction of one percent equity". Rows are separated by hairlines or by
whitespace alone; keep the density high, roughly one row per 56px to 72px.
Invent at least sixteen rows with varied seniority: founding, staff,
senior and plain titles, some remote, some tied to invented places. Pay
bands vary and some rows omit the band entirely, exactly as the reference
does; never show a figure with digits.

A text button under the list reads "Show eleven more". Activating it
reveals the remaining rows in place. The reveal animation of the extra
rows was not triggered during capture, so implement it as an instant
reveal with the standard 150ms opacity transition and label that choice
in a code comment as untriggered in the reference.

Row hover choreography, captured as rendered transitions on desktop:

- The logo tile scales to 1.05 over 300ms cubic-bezier(0.4, 0, 0.2, 1)
  with a 75ms delay.
- The meta cluster on the right translates minus 50px on X over 300ms
  with the same easing; one cluster has no delay, the other waits 75ms.
- A 36px round arrow button in `#ffffff` with a `#bfbfbf` border slides
  in from minus 55px on X while rotating from 90 degrees to 0, over
  300ms with a 75ms delay, so the arrow appears to swing upright as it
  arrives.
- A blurred copy of the logo behind the tile rises from opacity 0.25 to
  0.75 over 150ms, giving a soft coloured-less glow; keep it grey.

All hover transforms apply only at the 768px breakpoint and up; on touch
devices rows are plain links with no transform.

## §5 Essay, quotation and discourse

Three text blocks follow the list, each inside the 600px column with 24px
of left padding on desktop and a three-letter mono code in the margin:
one code for the introduction, one for the quotation, one for the
discussion, one for the reading list. The codes are part of the visual
system; invent neutral ones such as "INT", "QUT", "DIS" and "LIN".

The introduction is two short paragraphs in body sans explaining, in your
own invented words, that the role sits between design and engineering
teams, that some practitioners own design systems while others own
marketing pages with advanced styling and graphics work, and that this
board lists only roles where the boundary is explicit. A serif heading
above it names the board's subject in plain words.

The quotation block is set larger in the display serif, pulled up with a
negative top margin and indented 40px on the left. Under it, a footer row
holds a round portrait placeholder, an invented name and an invented job
title in 14px text. The quote itself is invented; never reproduce a real
person's words.

The discussion block is four short paragraphs arguing, in invented words,
that naming the role is contentious, that working at the margins is part
of the pleasure, that formalising it risks flattening it, and that the
title still helps younger practitioners find a path and be paid for
cross-discipline work. One word inside the text is a link; style it with
an underline only, no colour change.

## §6 Reading list, email capture and footer

The reading list has a serif heading and four rows, each a title plus an
invented author handle or publication name. Rows are plain links with an
underline on hover; no thumbnails, no dates.

The email capture is a white card with 8px radius and a soft shadow built
from `#00000026` and `#0000000f`. It fades in with a delayed opacity
animation: opacity stays 0 until 80 percent of 2500ms, then rises to 1,
linear. Inside, one line of copy invites readers to receive new roles by
email, an email input with a placeholder address on the reserved example
domain, and a submit button. Validation errors appear in `#b42318`. The
success state was not triggered during capture; implement a plain inline
confirmation message and label it untriggered. A small pop-in keyframe
exists in the stylesheet for menus or toasts: scale 0.95 and rotateY 25
degrees to scale 1 and rotateY 0 over 87.5ms ease-out. It was not
rendered during capture, so apply it to the confirmation message and
mark it CSS measured, untriggered.

The footer repeats the three-line wordmark, a one-line description of the
board, a copyright line with an invented studio name, and a colophon in
two columns: heading face, body face and mono face described generically,
icon set described generically, then styling approach, framework, user
interface primitives and database described by category rather than by
product name. A final line invites readers to the latest news and roles
through a link on the reserved example domain, placed mid-sentence. Mono
margin codes continue here too, for the footer and the colophon.

## §7 Scroll behaviour

The page scrolls natively. There is no smooth-scroll library, no parallax
and no scroll-triggered reveal in the captured events: every entrance
animation runs on load, and the infinite diagram loops run regardless of
scroll position. An intersection observer exists in the scripts but no
scroll-linked animation was rendered during a full scroll pass, so do not
invent reveal-on-scroll behaviour. The sticky veil is the only scroll
response. Anchor jumps from the submit link and the count line are
instant, not animated.

## §8A Motion Table

Source labels: CDP rendered means the event was captured running in the
browser; CSS measured means the declaration exists in the stylesheet but
was not rendered during capture; JS literal means a value read from the
scripts. Library column: everything here is plain CSS keyframes and
transitions, which is also the free alternative; no animation library is
required. Reduced-motion fallback for every row: under
prefers-reduced-motion reduce, remove the animation and show the final
state immediately; infinite loops stop entirely. The reference stylesheet
contains no reduced-motion blocks, so these fallbacks are additions you
must make, labelled as such.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Diagram discs, opacity and scale | scale 0.6, opacity 0, held to midpoint, then scale 1, opacity 1 | 1500ms, delay 0ms | linear | Runs on load, ignores scroll | CSS keyframes, no library needed | Final state shown at once | CDP rendered |
| 2 | Page load | Grey settling disc, opacity and scale | scale 2, opacity 0 to scale 1, opacity 1 | 1500ms, delay 0ms | linear | Runs on load | CSS keyframes | Final state shown at once | CDP rendered |
| 3 | Page load | Circular wipe discs, clip-path polygon | Left edge closed to fully open; mirrored variant bottom to top | 1500ms, delay 0ms | cubic-bezier(0.8, 0, 0.2, 1) | Runs on load | CSS keyframes | Fully open at once | CDP rendered |
| 4 | Page load | Rotated square outline, scale X and opacity | rotate 225 degrees scaleX 0, opacity 0 to scaleX 1, opacity 1 | 1250ms, delay 0ms | linear | Runs on load | CSS keyframes | Drawn state shown at once | CDP rendered |
| 5 | Page load, infinite | Conic rings, border angle | 0 turn to 1 turn, three rings | 5000ms, delays 0ms, 300ms, 600ms, stagger 300ms | linear | Loops regardless of scroll | CSS keyframes with registered custom property; fallback is a rotating conic layer | Static ring, no rotation | CDP rendered |
| 6 | Page load, infinite | Reverse conic ring, rotation | 360 degrees to 0 degrees | 5500ms, delay 0ms | linear | Loops regardless of scroll | CSS keyframes | Static ring | CDP rendered |
| 7 | Page load, infinite | Dashed ring, rotation | 0 degrees to 360 degrees | 150000ms, delay 1500ms | linear | Loops regardless of scroll; hidden in dark theme | CSS keyframes | Static ring | CDP rendered |
| 8 | Page load, infinite | Equaliser bars pattern one, scale Y | Ten uneven steps between 0.15 and 0.75, origin bottom | 5000ms, delays 0ms, 500ms, 600ms, 800ms, 1000ms | linear | Loops regardless of scroll | CSS keyframes | Bars rest at scaleY 0.5 | CDP rendered |
| 9 | Page load, infinite | Equaliser bars pattern two, scale Y | Ten uneven steps between 0.35 and 1, origin bottom | 7000ms, delays 200ms, 300ms, 700ms | linear | Loops regardless of scroll | CSS keyframes | Bars rest at scaleY 0.75 | CDP rendered |
| 10 | Page load, infinite | Registration dots, opacity | 0.1, flash to 1 between 45 and 55 percent, back to 0.1 | 6000ms, delays 0ms, 1000ms, 2000ms, 3000ms, 4000ms, stagger 1000ms | linear | Loops regardless of scroll | CSS keyframes | Dots rest at opacity 0.1 | CDP rendered |
| 11 | Page load | Mono annotations and ticks, opacity | 0 to 1 | 1500ms, delay 0ms, several elements | linear | Runs on load | CSS keyframes | Visible at once | CDP rendered |
| 12 | Page load, infinite | Count digits column, translate Y | 0, then minus 24px, minus 48px, minus 72px in held steps | 12000ms, delays 0ms, 700ms, 1450ms, 3500ms | linear | Loops regardless of scroll | CSS keyframes | First digit shown statically | CDP rendered |
| 13 | Page load | Email card, opacity | 0 held to 80 percent, then 1 | 2500ms, delay 0ms | linear | Runs on load even below the fold | CSS keyframes | Visible at once | CDP rendered |
| 14 | Row hover, 768px and up | Logo tile, transform scale | 1 to 1.05 | 300ms, delay 75ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover only, no scroll link | CSS transition | No scale | CDP rendered |
| 15 | Row hover, 768px and up | Right meta clusters, translate X | 0 to minus 50px | 300ms, delays 0ms and 75ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover only | CSS transition | No translation | CDP rendered |
| 16 | Row hover, 768px and up | Round arrow button, translate X and rotate | minus 55px and 90 degrees to 0 and 0 degrees | 300ms, delay 75ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover only | CSS transition | Arrow shown upright in place | CDP rendered |
| 17 | Row hover, 768px and up | Blurred logo glow, opacity | 0.25 to 0.75 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | Hover only | CSS transition | Opacity stays 0.25 | CDP rendered |
| 18 | Menu or toast open, untriggered | Pop-in surface, opacity, scale, rotate Y | opacity 0, scale 0.95, rotateY 25 degrees to opacity 1, scale 1, rotateY 0 | 87.5ms, delay 0ms | ease-out | None | CSS keyframes | Appears without transform | CSS measured |
| 19 | Show more activation, untriggered | Extra job rows, opacity | 0 to 1 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | In place, no scroll jump | CSS transition | Rows appear instantly | CSS measured |

Fifty genuine animation events were rendered during capture: forty-five
keyframe animations and five hover transitions. No consent banner, loader,
spinner, skeleton or media player artefact is counted in that figure.
Script literals found during inspection were framework internals with no
page-level motion meaning, so no JS literal row is claimed.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px and 1120px, mobile
first. Below 768px the column keeps a 24px left offset with 16px side
padding, the wipe-up panel is hidden, hover transforms are disabled, and
job rows wrap their meta under the title rather than compressing. At
768px and up the column centres, side padding drops to zero, the essay
blocks gain their 24px left indent, and the full hover choreography
activates. The diagram scales with the viewport and is clipped by the
page edge; at 390px by 844px the capture showed no horizontal overflow
and a page height of roughly four thousand two hundred thirty pixels at
desktop width. The wordmark, count line and submit link never wrap into
each other; if space runs out, the submit link shortens to "Submit a
role" before anything shrinks.

## What does not exist

- No search box, filter, category chips or sorting control on the page.
- No photographs, video, canvas, WebGL scene or embedded player.
- No colour accent, gradient button or brand hue anywhere in the light
  theme; the conic rings are grey on grey.
- No scroll-triggered reveals, parallax, smooth scrolling or pinned
  sections; entrances run on load only.
- No modal, drawer, tooltip or dropdown was rendered during capture; the
  pop-in keyframe is the only hint of one and is labelled untriggered.
- No pagination; the list grows in place through the show-more button.
- No comments, likes, applicant counts or company profiles on this page.
- No reduced-motion handling in the reference stylesheet; the fallbacks
  in the motion table are required additions, not observed behaviour.
- No live chat, cookie banner or consent wall in the captured render.

## Build

Build one static page with semantic landmarks: header, main, footer. The
diagram layer is a single aria-hidden container of absolutely positioned
divs and two inline SVG rings, placed behind the column with a negative
z-index and pointer-events disabled. Register the border-angle custom
property so the conic rings can animate it; where registration is
unsupported, rotate a conic-gradient layer instead and accept the same
5000ms timing. Job rows are a list of links generated from a local data
array of invented roles; the show-more button toggles a hidden class on
the final group. The email form validates on submit, shows the error red
message inline, and swaps to a confirmation line using the pop-in
keyframe. Fonts: self-host or use system substitutes matching the three
roles in section 1 — light editorial serif, light humanist sans, and a
mono — with font-display swap so text never waits on the diagram. Keep
all animation in one stylesheet block so the timings can be audited
against the motion table in one pass. Total decorative elements stay
under ninety; if the diagram needs more, simplify the annotations first.

## Verify

- Header check: title, source reference, site type, author and five tags
  present; the page itself contains no real brand, company, person or
  place names, and every amount is written in words with no currency
  symbols or codes anywhere.
- Column check: at 1440px wide the reading column measures 600px and is
  centred; at 390px wide there is no horizontal scrollbar.
- Motion check: on load the discs bloom at 1500ms, the square outline
  finishes at 1250ms, the email card appears only after 2000ms of its
  2500ms run, and the dashed ring is effectively still.
- Hover check: at desktop width a row hover scales the tile to 1.05,
  slides the meta minus 50px, swings the arrow upright, all inside
  300ms with the 75ms delays where specified; below 768px nothing moves.
- Loop check: equaliser bars, blinking dots, conic rings and the count
  digits keep looping after scrolling to the footer and back.
- Reduced-motion check: with the preference set, every entrance is
  already in its final state and no loop runs.
- Content check: sixteen or more invented rows, some without pay bands,
  show-more reveals the rest, the essay, quotation, discussion, reading
  list, email card and colophon all present with mono margin codes.
- Link check: every address uses the reserved example domain and none of
  them ends a sentence; no telephone numbers anywhere.
