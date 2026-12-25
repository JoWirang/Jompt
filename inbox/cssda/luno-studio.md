---
title: Orvello Studio — Brands and Websites for Founders
sourceUrl: https://designluno.com/
siteType: Agency & Studio
author: agot
tags: branding, web-design, dark-editorial, serif, studio
---

# Orvello Studio — Brands and Websites for Founders

## Role

You are a senior front-end engineer and interaction designer rebuilding the
homepage of a small independent branding and website studio. You work in a
dark, editorial register: near-black ground, warm beige serif display type,
one soft pink accent, hairline glass panels, film grain over everything, and
motion that is confident but never noisy. Every colour, size, duration and
easing below is a requirement. Where a value is labelled CDP it was observed
rendered in a real browser; where it is labelled CSS it was measured in the
stylesheet; where it is labelled JS it was read from script literals. Reproduce
labelled values exactly and do not round them into rounder numbers.

## Goal

Build the complete one-page homepage of Orvello Studio, a fictional studio
that designs brand identities and websites for founders. The page runs, top
to bottom: a pill navigation with a sliding pink indicator, a hero whose
headline promises brands and websites that look as good as the product
actually is, an about statement whose words light up one by one on scroll,
four selected case cards, three service offers with prices in words and
six-step deliverable lists, a row of client promises beside animated
counters, an awards list, a testimonial carousel of five stacked cards, a
five-step process strip, a nine-item expertise index with a floating detail
card, a six-question expanding FAQ, a contact block with a request form, and
a footer. A preloader of thin pink bars, a custom circular cursor, magnetic
buttons, a page-transition curtain and a grain overlay complete the chrome.
The result is one self-contained page, fully responsive, with the motion
system in section 8A implemented exactly as tabled.

## Rules

- Fictional content only. The brand is Orvello Studio; the founder is Mara
  Venn; her cat, who appears in two speech bubbles, is called Biscuit. Client
  names, testimonials, awards and prices are invented for this build and must
  not be replaced with real ones.
- Prices are written in words, never with currency symbols or codes: brand
  identity from six hundred, website design from eight hundred, development
  from five hundred.
- All imagery is labelled placeholder boxes with the intended subject written
  inside, for example "Placeholder: portrait of the founder at a desk". There
  is no video element and no canvas artwork to reproduce; the only canvas-like
  texture is the grain overlay, built with a repeating noise tile.
- Links use the reserved example domain, for example
  hello@orvello.example as the contact address, and no link may sit at the end
  of a sentence followed directly by a full stop.
- Lowercase is the house voice. Headlines, navigation, buttons and body copy
  are set in lowercase except proper names inside testimonials. Do not
  title-case the interface.
- Motion values come from section 8A only. Do not add entrance animations to
  elements the table leaves still, and do not shorten the long reveals.
- Honour prefers-reduced-motion: every animation and transition in the table
  collapses to an instant state change, the grain stops, and content that
  starts hidden starts visible instead.
- The page must remain usable with the custom cursor disabled, with scripts
  blocked after first paint, and at a 390 pixel wide viewport with no
  horizontal overflow.

# Replica Specification

## §1 Palette and type

The palette is measured, not sampled by eye. Ground: #141414, used for the
page background, the preloader and the transition curtain. Deeper wells and
image backing: #0B0B0B and #1D1D1D. Raised surface: #1F1F1E. Primary text and
display type: #F2E7DC, a warm beige. Secondary text: #C7C7C7, with #7A7A7A
for muted labels and #9A9590 for the quietest captions. The single accent is
#FFB3AD, a soft pink, used for the navigation indicator, primary buttons,
dots, the caret in the speech bubble and the preloader bars; a deeper
relative, #C76A62, appears once for a pressed or error state. Glass panels are
the beige at low alpha: rgba(242,231,220,0.05) for resting cards and
rgba(242,231,220,0.08) for raised ones, usually with a backdrop blur of
20 pixels and a one pixel border of rgba(242,231,220,0.25) or softer. Pure
black #000000 appears only inside image placeholders and shadows. There is no
blue, green or saturated colour anywhere; if a build introduces one it is
wrong.

Type is a two-family system. Display and editorial text use a serif stack
headed by a high-contrast Didone-style face, falling back through Georgia and
Times New Roman; substitute a free Didone such as Playfair Display only if the
primary face is unavailable, and keep the same sizes. Interface text, buttons,
navigation and form fields use a neutral grotesque sans in the Inter family
with system fallbacks. A mono face is reserved for tiny index numerals and
the blinking caret bubble. Measured sizes form a clear ladder: 12, 13 and
14 pixels for labels and captions; 16 pixels as the default body and button
size; 18 and 20 pixels for lead paragraphs; 24, 28, 30 and 32 pixels for card
titles and list rows; 36, 40 and 44 pixels for section subheads; 48, 52, 56,
60 and 64 pixels for section headlines; 72 pixels for the large work-list
rows; 96 and 110 pixels for the biggest display lines; and 150 pixels for the
single oversized wordmark moment in the footer area. Letter spacing is tight
on display type, about minus 0.02em, and minus 0.01em on 16 pixel interface
text. Line height is 1.0 on the 72 pixel rows, about 1.05 on headlines, and
1.4 on body copy.

Geometry tokens: card radius 20 pixels on desktop, 16 pixels under the small
breakpoint; button and input radius 12 pixels, 10 pixels on small screens;
navigation pills radius 9 pixels; fully round elements use 50 percent.
Buttons are 40 pixels tall with 12 pixel internal gaps. The header fade is a
96 pixel tall gradient from #141414 through rgba(20,20,20,0.86) at 45 percent
to transparent. Breakpoints are 809 pixels (the main mobile switch, used
throughout), 1199 and 1200 pixels (tablet to desktop), and a single 1470
pixel wide-screen adjustment. Content sits in a wide container with generous
side gutters; sections breathe with large vertical padding rather than
dividers, and hairlines appear only inside lists and the FAQ.

## §2 Preloader, cursor and page chrome

On first load a fixed preloader covers the viewport in #141414 at the highest
z-index below the cursor. Inside it, a row of thin bars, each 5 pixels wide
and pink #FFB3AD, grows and shrinks in height; the rendered capture recorded
sixty-four height transitions of 180 milliseconds with the default ease on
these bars, which is the single most repeated event on the page. When loading
completes the preloader fades its opacity over 350 milliseconds and is
removed; a "done" state was captured fading at the same 350 milliseconds.
Treat the bars as a loader only: they carry no content and must never block
the page if scripts fail, so add a hard timeout that removes the overlay.

The custom cursor is a fixed 48 pixel circle in beige #F2E7DC, offset by
minus 24 pixels on both axes so it centres on the pointer, with pointer
events disabled and the highest z-index on the page. It follows the pointer
with a short lag and scales up over interactive elements; over case cards it
carries a small label. It is hidden on touch devices and under reduced
motion, where the native cursor returns.

A skip-to-content link sits fixed at 12 pixels from the left and minus 60
pixels from the top, pink with dark text, sliding into view on keyboard focus
with a top transition. A film grain overlay, a fixed layer inset by minus
100 percent so it can jitter without exposing edges, tiles a 128 pixel noise
image at 5 percent opacity and animates with a 2400 millisecond linear
infinite keyframe; the capture recorded exactly this grain animation running
on load. Under reduced motion the grain is static or removed.

Page transitions between routes use two mechanisms. A curtain layer, fixed,
full-viewport, #141414, starts translated 100 percent down and sweeps up with
a transform transition of 520 milliseconds on cubic-bezier(0.76,0,0.24,1).
Where view transitions are supported, the old and new root snapshots cross
with 1100 millisecond animations on the same curve. Both are labelled CSS
measurements; the single-page build only needs the curtain for in-page
anchor jumps if desired, and may omit it without failing verification.

## §3 Header and navigation

The header is fixed, transparent, and layered above the 96 pixel fade
gradient. Left: the wordmark "orvello" in serif with a small pink dot. Centre
or right: a pill navigation containing five lowercase links — about, services,
cases, blog, contact — each 16 pixel sans with 16 pixels of horizontal padding
and a 9 pixel radius, sitting above a sliding indicator. The indicator is an
absolutely positioned pink pill, 3 pixels from the top and bottom of the nav,
starting at zero width and zero opacity, which moves and resizes to sit behind
the hovered or active link with a transform transition of 500 milliseconds;
the stylesheet declares the house curve cubic-bezier(0.2,0.7,0.2,1) for this
family of movements. Right: a primary pill button, "discuss a project", pink
background, dark text, 40 pixels tall, magnetic on hover — it eases toward
the pointer and springs back with a transform transition of 350 milliseconds
on cubic-bezier(0.2,0.7,0.2,1), while its background and colour cross in 300
milliseconds.

On small screens the pill nav collapses to a menu button, minimum 84 pixels
wide and 40 tall, labelled "menu" with a 7 pixel pink dot that rotates or
shifts over 300 milliseconds when open. Opening adds a state class to the
root: a full-screen menu layer fades in over 300 milliseconds above a
rgba(20,20,20,0.78) backdrop blurred by 18 pixels, containing large rows
84 pixels tall, each a glass panel with the link name left and an arrow right,
separated by 4 pixel gaps, inside 12 pixel page padding below a 66 pixel top
offset. Closing reverses the fade with visibility toggling after the fade.

## §4 Hero

The hero opens with a small availability pill: a pink dot and the words
"available for projects" in 14 pixel sans inside a glass chip. The headline,
in the serif at the top of the size ladder, reads across four stacked lines:
"brands and websites / that look as good / as your product / actually is".
Lines reveal in sequence with the standard reveal: opacity from 0 and
translateY from 40 pixels, both over 800 milliseconds on
cubic-bezier(0.2,0.7,0.2,1). Beside or below the headline sits a speech
bubble from the studio cat: a rounded glass card, radius 20 pixels with one
corner tightened to 4 pixels, containing a typed line and a blinking caret —
2 pixels wide, 15 tall, pink, animated with a 1000 millisecond steps(2)
infinite blink. The bubble caption names the cat and her role, for example
"Biscuit, head of the studio". A lead paragraph in 18 pixel sans follows:
strategy, identity, interface design and development in one studio; one brief,
one timeline, one team responsible for the result. The primary button repeats
"discuss a project". A placeholder box for a studio photograph anchors the
composition, and small folder-style image chips tilt on hover with a transform
transition of 350 milliseconds. The hero must fit the first viewport at
desktop sizes without crowding, and the headline at 390 pixels wide measures
about 46 pixels, captured rendered, with no horizontal overflow.

## §5 About statement

A section label "#about us" in mono precedes a large serif statement:
"orvello is an independent design studio founded by Mara Venn. we design brand
identities and websites for founders, from one-page landings to complex
digital systems." The statement is split into words; each word starts at
25 percent opacity and transitions opacity over 250 milliseconds as scroll
progress passes it, so the sentence lights up word by word. The capture
recorded thirty such word transitions at exactly 250 milliseconds with the
default ease, which makes this the signature scroll effect of the page and a
required behaviour, not an optional flourish. Two phrases inside the statement
are emphasised in pink or italic serif. A text link "more about the studio"
with an arrow follows. Implementation may use scroll-linked progress or an
intersection threshold per word, but the rendered result must be sequential
lighting tied to scroll position, reversible when scrolling back up, and
instantly complete under reduced motion.

## §6 Selected cases

A label "#cases", a headline "selected cases" and a "see all cases" link
introduce a grid of four case cards. Each card is a tall image placeholder
with rounded corners, a pink dot at 28 pixels from the top and right that
scales over 300 milliseconds on hover, and an info block naming the client in
beige serif that turns pink over 300 milliseconds on hover, with a hashtag
line of disciplines and a one-line description. The four fictional cases are:
a handmade bag shop, tagged e-commerce, interface and branding, described as
an online store and brand identity for handmade bags; a marketing agency,
tagged corporate and interface, described as a bold multi-page website; a
production studio using automated tools, tagged corporate and interface and
dated 2025; and a modular housing company, tagged branding, described as an
identity for a company building modular homes. Card images scale slowly on
hover, transform over 800 milliseconds on cubic-bezier(0.2,0.7,0.2,1), and
cards enter with the standard 800 millisecond reveal. In the alternate list
presentation, rows are 72 pixel serif names at 30 percent opacity that rise to
full opacity on hover while a pink dot grows from zero to 10 pixels wide over
500 milliseconds on the house curve and a media panel wipes in with a clip
path inset from 100 percent at the top, over 900 milliseconds on
cubic-bezier(0.76,0,0.24,1), its image settling from scale 1.12. Build the
grid as the primary presentation; the list behaviour is specified for the
"see all cases" destination state.

## §7 Services

A repeating marquee label "#our services" scrolls above a "services"
headline. Three offers follow, each with a name in large serif, a price line
in words with a duration, a short paragraph, and a numbered deliverable list
of six items. Brand identity: from six hundred, three to four weeks; a logo,
colours and type that make the client recognisable, plus guidelines that keep
everything consistent. Deliverables run research and positioning, moodboard
and concept directions, logo and variations, colours and typography, brand
guidelines as a document, and a social kit with launch assets. Website design:
from eight hundred, two to six weeks; a site that explains the offer on the
first screen and leads visitors to one action. Deliverables run audit,
structure and wireframes, desktop and mobile design, interactions and
animation, a design system, and developer-ready handoff. Development: from
five hundred, from two weeks; the design built exactly, on a content system
the client can edit. Deliverables run responsive front-end, content system
setup, animations and interactions, basic search and analytics, speed and
accessibility checks, and launch with thirty days of support.

On desktop the three offers behave as expanding columns: each column rests at
a 112 pixel flex basis and the open column grows with a flex-grow transition
of 700 milliseconds on cubic-bezier(0.65,0,0.25,1), while its body fades and
slides in with opacity over 500 milliseconds delayed 300 milliseconds and
transform over 700 milliseconds delayed 250 milliseconds on the house curve.
Closed columns show a vertical tab label. On mobile the same content becomes
an accordion of 64 pixel rows expanding by height over 600 milliseconds on
the same curve. A parallel tabbed presentation exists in the stylesheet where
rows on the left switch a panel on the right: panels fade and rise 16 pixels
over 450 milliseconds, the incoming panel delayed 100 milliseconds, with
visibility toggling after 450 milliseconds on exit; the capture recorded
opacity transitions of 450 milliseconds on exactly these panel elements, so
whichever presentation is built, the 450 millisecond panel crossfade is
required somewhere in the services interaction.

## §8 Promises, counters and awards

A label "#our advantages" and the headline "what you can count on" introduce
five promise blocks: deadlines with a guarantee, where a landing page takes
two to three weeks and a full site four to six, with twenty percent off the
next project if the studio is more than twenty percent late; a fixed price in
writing, half upfront and half before handover; seeing the direction first,
with concept approval before pages are designed; straight answers when an
idea could hurt the brand; and updates the client does not have to chase.
Each promise is an expanding row: the detail area animates grid-template-rows
over 500 milliseconds on cubic-bezier(0.2,0.7,0.2,1) while its text fades over
450 milliseconds. The capture recorded six grid-template-rows transitions at
500 milliseconds on the house curve and six matching 450 millisecond opacity
transitions, confirming this accordion as rendered behaviour. Partial-height
interruptions were also captured, with the same properties completing in
shorter times when toggled mid-flight; the implementation must therefore
allow interruption rather than queueing.

Beside the promises, three counters animate on entry: clients raised prices
after a rebrand by up to thirty percent; four-plus years designing brands and
websites; ninety-five percent of projects delivered on time. Numerals count up
in serif at display size with the percent sign set smaller. Below, an awards
list headed "awards and nominations" shows eight rows, each with the studio
name, the year 2026 and an honour described generically — featured in an
interface gallery, design of the day, interface award, experience award,
innovation award, special kudos, and two nominations — rendered as quiet
hairline rows that brighten on hover. Do not name real award bodies.

## §9 Testimonials

A label "#reviews", the headline "what clients say", previous and next round
buttons 52 pixels across with a one pixel border of rgba(242,231,220,0.25),
and a counter reading 01 / 05 frame a stack of five testimonial cards. Each
card is square, beige #F2E7DC with dark text, radius 6 pixels, padded 36
pixels, holding a quote in serif, the speaker name and role, and a "see the
case" link. The five fictional speakers are a housing company founder, a bag
shop chief executive, a marketing agency founder, a social media manager and
a consulting firm partner, each praising clarity, speed and attention to
detail in two or three sentences. Cards stack with slight rotation and offset;
advancing sends the top card away and brings the next forward. The stylesheet
disables card transitions under reduced motion, and the counter updates in
step. Buttons must be real buttons with accessible names, and the carousel
must be operable by keyboard.

## §10 Process and expertise

A label "#process" and the headline "how we work" introduce five steps in a
horizontal strip: send a brief; one conversation, ending in a fixed quote and
timeline; see the direction, with references, a moodboard and approval before
pages; design and build, with weekly progress; and launch, with source files
handed over and thirty days of support. Each step card is 371 pixels wide,
non-shrinking, entering from opacity 0 and translateX minus 48 pixels over
800 milliseconds on the house curve, staggered as the strip scrolls into view.

A label "#expertise" introduces a nine-item index: brand identity, visual
meaning, digital ascii, websites, interface design, design systems,
development, art direction and brand strategy, numbered 01 to 09. The words
rest blurred — filter blur 6 pixels at 95 percent opacity — and sharpen over
350 milliseconds for filter, opacity and colour as the pointer or scroll
focus passes; the active word opens a floating detail card 440 pixels wide,
glass at the raised alpha, radius 20 pixels, padded 22 by 24 pixels, listing
three short lines about that discipline. On mobile the index becomes a
snap-scrolling row of key buttons at least 150 pixels wide. The digital ascii
entry is a genuine specialism of the reference: brand graphics built from
letters and glyphs, interactive text art that reacts to the pointer. Represent
it with a monospace character placeholder panel, not an image.

## §11 FAQ, contact and footer

A label "#faq" and the headline "questions before we start" sit beside a
"discuss a project" button. Six questions expand as glass cards: what the
studio does and for whom; not knowing what you want yet; disliking the result,
with concept approval first and three revision rounds; missing a deadline,
with the twenty percent remedy; extra costs, with fixed scope and the half
and half payment split; and working across time zones, with replies within a
day on weekdays. Each card rests 218 pixels tall on desktop and 130 on mobile,
expanding by height over 400 milliseconds on the house curve while its answer
fades up 16 pixels and a plus icon in a 36 pixel pink square rotates its bars
over 350 milliseconds on cubic-bezier(0.34,1.56,0.64,1), a gentle overshoot.
Only one answer needs to be open at a time.

The contact block is headed "contact orvello studio" with an oversized
"cöntact us" display line in which the dotted vowel is a deliberate brand
quirk, a second speech bubble from the cat, and the line "tell us what you are
building and when you would like to launch; we reply within 24 hours". A pill
offers a free fifteen-minute video review for visitors unsure where to start.
The form asks for name, contact detail, project description and budget range,
with a "send request" primary button; fields are glass with 12 pixel radius
and pink focus rings. The footer carries four columns — main, pages, contact
and legal — listing services, FAQ, contact, about, cases, blog, the address
hello@orvello.example, social placeholders, privacy and cookie policy links
and a cookie settings button, above the oversized wordmark at up to 150
pixels. A cookie notice may appear as a small glass card; its accept action
fades it out over 350 milliseconds.

## §8A Motion Table

Library column: the reference uses smooth scrolling in the Lenis family plus
hand-written observers; the free alternative for every row is native scrolling
with IntersectionObserver and CSS transitions, which is sufficient. Reduced
motion fallback for every row: instant state change, hidden content shown,
grain and blink stopped.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Preloader bars, height | resting to varied heights | 180ms, repeated | ease | none | CSS; free: same | CDP |
| 2 | Load complete | Preloader overlay, opacity | 1 to 0 | 350ms | ease | none | CSS; free: same | CDP |
| 3 | Always | Grain overlay, background position | tile jitter loop | 2400ms infinite | linear | fixed layer | CSS keyframes; free: same | CDP |
| 4 | Scroll through statement | About words, opacity | 0.25 to 1 per word | 250ms each, scroll-sequenced | ease | scroll-linked, reversible | Observer or scroll progress; free: IntersectionObserver | CDP |
| 5 | Promise row toggle | Detail area, grid-template-rows | 0fr to 1fr | 500ms | cubic-bezier(0.2,0.7,0.2,1) | none, interruptible | CSS; free: same | CDP |
| 6 | Promise row toggle | Detail text, opacity | 0 to 1 | 450ms | ease | none | CSS; free: same | CDP |
| 7 | Service tab switch | Panel, opacity and translateY | 0 and 16px to 1 and 0 | 450ms, incoming delay 100ms | ease | none | CSS; free: same | CDP |
| 8 | Header state change | Header fade, opacity | 0 to 1 | 350ms | ease | on scroll | CSS; free: same | CDP |
| 9 | Section entry | Reveal blocks, opacity and translateY | 0 and 40px to 1 and 0 | 800ms | cubic-bezier(0.2,0.7,0.2,1) | once on entry | Observer; free: IntersectionObserver | CSS |
| 10 | Nav hover | Indicator pill, transform and width | previous link to hovered link | 500ms | cubic-bezier(0.2,0.7,0.2,1) | none | CSS; free: same | CSS |
| 11 | Button hover | Magnetic button, transform | rest to pointer offset and back | 350ms; background 300ms | cubic-bezier(0.2,0.7,0.2,1) | none | Script pointer tracking; free: same | CSS |
| 12 | Case card hover | Card image, transform scale | 1 to about 1.05 | 800ms | cubic-bezier(0.2,0.7,0.2,1) | none | CSS; free: same | CSS |
| 13 | Case list hover | Media image, clip-path and scale | inset 100 percent top and 1.12 to inset 0 and 1 | 900ms | cubic-bezier(0.76,0,0.24,1) | none | CSS; free: same | CSS |
| 14 | Service column open | Column flex-grow; body opacity and transform | 112px basis to open; body in | 700ms; body 500ms delay 300ms and 700ms delay 250ms | cubic-bezier(0.65,0,0.25,1) and house curve | none | CSS; free: same | CSS |
| 15 | FAQ toggle | Card height; answer opacity and translateY; plus icon rotate | 218px to open; answer up 16px | 400ms; icon 350ms | house curve; cubic-bezier(0.34,1.56,0.64,1) | none | CSS; free: same | CSS |
| 16 | Process strip entry | Step cards, opacity and translateX | 0 and minus 48px to 1 and 0 | 800ms, staggered | cubic-bezier(0.2,0.7,0.2,1) | once on entry | Observer; free: IntersectionObserver | CSS |
| 17 | Expertise hover | Index word, filter blur and opacity | blur 6px and 0.95 to sharp and 1 | 350ms | ease | none | CSS; free: same | CSS |
| 18 | Speech bubble | Caret, opacity blink | on to off | 1000ms infinite | steps(2) | none | CSS keyframes; free: same | CSS |
| 19 | Route change | Curtain, translateY | 100 percent to 0 | 520ms | cubic-bezier(0.76,0,0.24,1) | none | CSS; free: same | CSS |
| 20 | Route change | View transition snapshots | old out, new in | 1100ms | cubic-bezier(0.76,0,0.24,1) | none | View Transitions API; free: curtain row 19 | CSS |
| 21 | Menu toggle, mobile | Menu layer, opacity and visibility | hidden to shown | 300ms | ease | locks page scroll | CSS; free: same | CSS |
| 22 | Counters entry | Numerals, count up | 0 to 30, 4 and 95 | about 1200ms | ease-out | once on entry | Script; free: requestAnimationFrame | JS |

## Responsive

At and below 809 pixels the layout becomes single column: the pill nav gives
way to the menu button and full-screen menu; the hero headline measures about
46 pixels at 390 pixels wide with no horizontal overflow, verified rendered;
case cards stack; services become 64 pixel accordion rows expanding by height
over 600 milliseconds; promise rows and FAQ cards use the 130 pixel resting
height; the expertise index becomes a snap-scrolling key row; the process
strip scrolls horizontally with snap; testimonial cards keep their square
ratio at full width; the footer columns wrap two by two above a smaller
wordmark. Between 810 and 1199 pixels, grids drop to two columns and display
sizes step down one rung of the ladder. Above 1200 pixels the full desktop
composition applies, and above 1470 pixels gutters widen. Card radius drops
from 20 to 16 pixels and button radius from 12 to 10 on small screens. Touch
targets stay at least 40 pixels tall, the custom cursor and magnetic effect
disable themselves on coarse pointers, and hover-only reveals gain tap
equivalents.

## What does not exist

There is no video element, no audio, no three-dimensional scene, no map, no
pricing calculator, no booking calendar, no chat widget beyond the cat speech
bubbles, no newsletter form, no search, no account system, no shop or basket,
no light theme, and no language switcher. The blog, about and cases index are
separate destinations represented here only by their footer and nav links.
Award rows name no real awarding body. The ascii specialism is represented by
a character panel, not by generated artwork. Anything not described above
should not be invented to fill space; empty dark space is part of the design.

## Build

Build one self-contained page with semantic landmarks: header, main with
labelled sections in the order specified, and footer. Define the palette,
radii and easings as custom properties once and reuse them; the house curve
cubic-bezier(0.2,0.7,0.2,1) and the curtain curve cubic-bezier(0.76,0,0.24,1)
must be tokens, not retyped approximations. Implement reveals, word lighting,
counters and the process stagger with a single intersection observer utility
plus a scroll progress calculation for the statement. Implement accordions
with the grid-template-rows technique so interruption behaves as captured.
Smooth scrolling is optional and must not break anchor navigation or keyboard
scrolling; if used, keep it in the Lenis family or equivalent and disable it
under reduced motion. Placeholder boxes carry visible labels and the correct
aspect ratios so layout is final before any photography exists. The form
validates required fields, reports errors in the deeper pink #C76A62, and on
submit shows a confirmation state without navigating away.

## Verify

Check the palette tokens against section 1 hex by hex. Confirm the headline
at 390 pixels wide is about 46 pixels with no horizontal scrollbar. Scroll the
about statement slowly and confirm words light sequentially and reversibly.
Toggle a promise row mid-animation and confirm it reverses from its current
height. Switch service tabs and confirm the 450 millisecond crossfade with
the incoming delay. Open each FAQ card and confirm the plus icon overshoot.
Advance the testimonial stack through all five cards and confirm the counter.
Tab through the page and confirm the skip link, visible focus, menu operation
and carousel buttons. Enable reduced motion and confirm every hidden element
is visible, the grain and caret are still, and no transition runs. Finally,
search the build for currency symbols, real client names and non-example
contact addresses; all three searches must return nothing.
