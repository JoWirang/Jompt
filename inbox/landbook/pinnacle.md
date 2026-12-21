---
title: Northline Performance
sourceUrl: https://pinnacle.co
siteType: Business & Services
author: agot
tags: coaching, executive, performance, wearable, invitation
---

# Northline Performance

## Role

You are a senior front-end engineer building a dark, cinematic
marketing homepage for a fictional invitation-only executive coaching
service that pairs human coaches with measurement software and wearable
data. You write semantic HTML first, then one stylesheet built on
custom properties, then JavaScript for staggered appear animations, a
scroll-driven step gallery, sticky stacked cards, animated numbers, a
frequently-asked-questions accordion, and smooth scrolling. A motion
library in the character of a spring-and-tween animation toolkit is
allowed; every animation must also have a reduced-motion fallback that
lands content in its final state immediately.

## Goal

Recreate, as closely as the measurements below allow, a long one-page
site whose argument runs in this order: a full-height hero with an
oversized headline, a small executive-goal progress readout, and
layered portrait imagery; a dark "burning out" statement band with
seven pressure labels arranged around it; a scroll-stepped gallery
with arrows and a progress readout; one large testimonial; a client
logo row; sticky stacked cards explaining a closed learning loop; a
goal-progression section split into your benefit and coach benefit;
a quantified-picture section with a wearable heart-rate card; three
bento cards for coach calls, expert reports, and daily check-ins,
including an animated percentage; an included-in-the-partnership list
with the programme price spelled out in words; five frequently asked
questions; a request-invite closing band over a mountain silhouette;
and a minimal footer. Every brand, person, client, device, and price
in your build is fictional; the structure, palette, type scale,
breakpoints, and motion timings are the measured ones given here.

## Rules

- Fictional brand throughout: the service is Northline Performance.
  No real company, client, coach, executive, wearable maker, or city
  name may appear anywhere in the build.
- No photographs of people. Every portrait, executive photo, phone
  mockup screenshot, and mountain image is a labelled placeholder
  block (for example "Placeholder — executive portrait") with a flat
  dark tint and centred caption text.
- Client logos are fictional wordmarks set in type, never copied
  artwork.
- The programme price and every other amount are spelled out in
  words, with no currency symbol and no currency code anywhere.
- Links that would leave the page point to a placeholder address such
  as https://northline-performance.example/invite inside the sentence
  or inside an href attribute, never as the final token of a
  sentence. The request-invite action uses that same placeholder
  route; there is no real form on this page.
- One visible h1 per breakpoint variant; in your build use a single
  h1 and scale it, rather than duplicating headings per breakpoint as
  the reference markup does. Heading levels never skip, accordion
  buttons carry aria-expanded, and focus rings stay visible on the
  dark ground.
- Motion is exactly the motion in the table at the end: one dominant
  300ms appear tween with 25ms stagger steps, a slower hero entrance,
  one ten-second linear ambient loop, one 2100ms draw, sticky card
  stacking, animated numbers, and hover colour transitions. If a
  movement is not listed, do not invent it.
- Capture honesty: this specification was assembled from terminal CSS
  dissection of the served inline styles, JavaScript literals read
  from the served chunks, and a CDP rendered-animation capture. The
  first CDP attempt timed out waiting for the load event on the
  mobile pass; the second attempt, using the domcontentloaded
  variant, recorded sixty-four animation events. No live visual
  observation was available for this pass, so anything that could
  only be confirmed by eye is labelled "not observed" rather than
  guessed. Where sources disagree, the order of trust is CDP rendered
  values first, then CSS-measured values, then JavaScript literals,
  then visual impression.

## Replica Specification

## §1 Palette and type

Measured tokens, used verbatim:

- Near-black `#131313` — the page ground and card ground, the most
  used colour in the stylesheet, with a seventy-percent variant for
  overlays and a forty-percent variant for hairlines.
- Pure black `#000000` — deepest bands and image wells.
- Cream `#F7F6F1` — primary text on dark, and link colour.
- White `#FFFFFF` — headings and high-emphasis text, with seventy,
  sixty, fifty, and twenty percent white variants for secondary text,
  captions, and borders. A 1.5px border in twenty-percent white is
  the measured divider treatment.
- Signal orange `#FE942D` as a token, with a brighter `#FF7200`
  measured repeatedly in inline styles for chart bars and indicators.
- Signal blue `#0099FF`, with `#05A7FF` measured in inline styles
  for secondary chart series.
- Mint `#2EF2B1` for positive deltas, pure red `#FF0000` for strain
  indicators, and mid grey `#6A6A6A` for inactive chart elements.
  These five signal colours appear as small bars, dots, and digits,
  never as large fields; the page reads black and cream with tiny
  instrument-like colour accents. Preserve that restraint.

Type has three voices. Display: a wide, extended grotesque in regular
weight, used for headlines at line-height 1.15. Text: the same family
at normal width for body copy, 16px at line-height 1.3 as the base.
Utility: a neutral interface sans for tiny labels, chart digits, and
buttons. Describe all three by character only; do not hotlink a font
file. Measured sizes: hero headline 80px on the widest variant, 48px,
32px, and 28px on narrower variants, always line-height 1.15;
section headlines 40px, 32px, and 28px across variants; a bold
extended eyebrow at 12px with 0.1em letter-spacing and uppercase
treatment; body and card text at 18px, 16px, and 14px; labels and
chart annotations at 13px, 12px, and 8px. The 8px size is real and
used for instrument micro-labels; keep it legible by using it only
for short uppercase tags.

Breakpoints are exact and load-bearing: mobile up to 809.98px, tablet
from 810px to 1279.98px, desktop from 1280px to 1919.98px, and wide
from 1920px. The reference ships separate layout variants for 390px,
810px, 1280px, and 1920px design widths. In your build, implement
fluid layout inside those four bands rather than four fixed canvases,
but keep the band edges exactly where measured. Corner radii measured
in quantity are inherited from parent cards; explicit values are 27px
on phone-frame video wells and 52px on the largest phone frame.
Video wells and phone frames are the only strongly rounded elements;
cards themselves are near-square with hairline borders.

## §2 Hero

Full viewport height, near-black ground, layered imagery. Four hero
image placeholders are stacked as a collage — caption them
"Placeholder — hero portrait one" through four — behind and beside
the text block. The h1 reads "Quantified coaching built for the
machine era" in the wide display face, cream-white, left aligned,
80px at the widest band stepping down through 48px and 32px to 28px
on mobile. Under it, one sentence at 18px in seventy-percent white:
"Available for select enterprise clients to upgrade the cognitive
performance of their top talent." A small progress readout sits low
in the hero: the label "Executive goal one of four" with a thin
progress track, one quarter filled in signal orange. That readout is
part of the fiction of the page — a goal being tracked — and it
reappears in later sections; keep the fraction consistent.

Hero entrance is the slowest choreography on the page and is CDP
measured: two elements fade and settle over 600ms
cubic-bezier(0.44, 0, 0.56, 1) delayed 200ms, two more over 600ms
delayed 500ms, two over 400ms delayed 700ms, and two over 300ms
delayed 800ms. One hero element also runs a 10000ms linear ambient
loop — in the reference this drives a slow continuous drift or
rotation on a hero graphic; its exact property was not observed, so
implement it as a very slow ten-second linear rotation of a thin
ring graphic behind the headline, and label that choice as the
reconstruction it is. A scroll helper cue sits at the hero foot; its
exact glyph was not observed, so use a small downward chevron in
sixty-percent white with the label "Scroll".

## §3 Pressure statement and label orbit

A dark band carrying one huge statement, initially at opacity 0.001
with a 12px blur in the served markup — the standard appear state on
this page — resolving to full opacity and no blur: "Machine speed is
burning out top talent faster than ever." Seven short labels are
arranged around the statement like instrument tags, each with a small
coloured dot: Accountability gap, Idea origination, Human trust, Role
fluidity, Data explosion, Problem framing, and Machine boom. Under
the statement, a paragraph: "Resilience and aptitude to ride the wave
of rapidly evolving tools and harness them have become invaluable
traits. Output expectations have dramatically increased as agents
multiply raw human capacity. Burnout risk is unprecedented." The
labels appear with the page's signature stagger: 300ms
cubic-bezier(0.44, 0, 0.56, 1) tweens delayed in 25ms steps. The CDP
capture recorded forty-six consecutive elements on exactly that
25ms ladder, delays running from 25ms to 1150ms, which is the
clearest motion fingerprint on the page; reproduce the ladder
wherever a group of small elements enters together.

## §4 Scroll-stepped gallery

A gallery section with a heading, a large central image placeholder,
previous and next arrow buttons, and a progress readout showing the
current step against the total. Scroll helpers in the reference
markup indicate the gallery advances as the visitor scrolls, with
click helpers on the centre step and hover helpers on the sides; the
exact step count and images were not observed. Reconstruct it as
four steps: scrolling through the pinned section advances the central
placeholder and the progress readout, arrows move one step in either
direction, and each step change cross-fades over 300ms
cubic-bezier(0.44, 0, 0.56, 1). Side steps sit smaller and dimmer
than the centre step. Keep the progress readout in the same
instrument style as the hero goal readout: small uppercase label,
thin track, orange fill. If pinning is impractical, a simple
scroll-snap rail with the same arrows and readout is an acceptable
fallback, but the pinned version is the closer replica.

## §5 Testimonial and logo row

One testimonial, set very large in the display face: "Northline has
really changed my life. Now I sleep better, work more effectively,
and find more time to be present with my friends and family."
Attribution: a fictional first name, then "Chief executive" and a
fictional city, in sixty-percent white. A portrait placeholder sits
beside the quote. No carousel controls exist; it is a single static
statement, and its entrance is the standard blur-to-sharp appear.

Below, an eyebrow in the bold extended face at 12px with 0.1em
tracking: "Our performance experts have coached top executives at".
Then a row of fictional client wordmarks in forty-percent white,
evenly spaced, no colour, no links. Five logo frames were counted in
the markup; use five wordmarks.

## §6 Learning loop — sticky stacked cards

Section eyebrow: "A new class of performance coaching built with
precision intelligence". Headline: "A closed learning loop that
improves judgement". Paragraph: "Northline Performance operates as a
continuous learning loop between you, your coach, and the software.
Real-world signals drive insight, action, and follow-through,
compounding decision quality under pressure."

The explanation is delivered as sticky stacked cards: each card pins
near the top of the viewport and the next card slides over it, with
phone-frame mockup placeholders inside the cards — the reference
markup names two phone frames and a loader state. Card contents were
not fully observed; reconstruct three cards titled "Signal", "Insight",
and "Follow-through", each with one sentence and a phone placeholder
captioned "Placeholder — phone coaching screen". Cards are near-black
with 1.5px twenty-percent-white borders. The stacking itself is
scroll-linked with no fixed duration; do not add timed transitions to
the pin, only the standard 300ms appear for card text.

## §7 Goal progression — two benefits

Headline: "Accelerated goal progression using human coaches
turbocharged with software". Two benefit panels side by side on
desktop, stacked on mobile. Left panel label: "Your benefit". Text:
"You are empowered by a continuous stream of objective data and
actionable insights." Right panel label: "Coach benefit". Text:
"Your coach is turbocharged by shared signal and insights from our
precision system." Between or beneath the panels, a chart-stack
placeholder: layered line and bar series in signal blue, orange, and
mint on black, captioned "Placeholder — goal progression chart". A
switcher with active and inactive states exists in the markup for
this area; reconstruct it as a two-state toggle switching the chart
between "Goal" and "Signal" views, the active state in cream and the
inactive in forty-percent white, cross-fading over 300ms. That
reconstruction is labelled not observed.

## §8 Quantified picture and wearable card

Headline: "A gold-standard quantified picture of you". The centrepiece
is a wearable card: a fictional loop-style wearable name, a large
heart-rate readout showing two dashes and the unit label for beats
per minute, and the caption "Integrated for real-time coaching with
heart-rate data", with a small plus affordance suggesting expansion.
Two supporting labels flank it: "Wearable data" and "On-device
measurement". Around the card, a performance-chart placeholder with
small coloured bars — the inline styles measure dozens of tiny bars
in orange, blue, mint, grey, and red, one to three pixels wide — and
a circular progress ring whose stroke draws over 2100ms
cubic-bezier(0.44, 0, 0.56, 1); that single long draw is CDP
measured. The ring starts rotated minus ninety degrees so the draw
begins at the top. Keep the dashes in the heart-rate readout: the
reference deliberately shows no live number there, and inventing one
would change the meaning.

## §9 Bento cards — calls, reports, check-ins

Three bento cards in a grid, each with a heading at display-six size,
one sentence, and a visual well:

- "Periodic calls with a human coach" — "Troubleshoot training
  challenges with your coach, prepared with your data." The well
  shows a call interface placeholder: a label reading "Coach call
  four" and a quote bubble, "Let us refine your goal and set a new
  target for your training this week." A muted looping video
  placeholder in a 27px-radius phone frame accompanies it; four
  distinct muted looping videos were found in the served code, all
  with posters, none with controls, and the build represents every
  one as a labelled placeholder.
- "Expert in-depth reports" — "Review rich personal insights linked
  to your goal with reports following each call." The well carries an
  animated percentage built from rolling digit columns; the served
  markup shows the digits of forty-three and a percent sign starting
  at zero. Measured number-flow timing from the served chunk is a
  900ms main roll with a 450ms secondary roll and a plain ease curve.
  Trigger it once when the card enters the viewport, counting from
  zero to forty-three percent.
- "Daily check-ins with the software" — "Check in whenever you want
  to surface actionable insights between your calls." The well is a
  chat-style placeholder with short message bubbles.

Bento card entrances use the 25ms stagger ladder at 300ms. Headings
inside cards start from the blur appear state like every other
headline on the page.

## §10 Included in the partnership

Centred headline: "Included in the partnership". Directly under it,
the price line, spelled out in words exactly in this spirit: "Three
thousand for a twelve-month programme". Then five inclusion rows,
each a single line with a hairline divider, in this order: weekly
thirty-minute calls with a world-class coach in month one; monthly
calls from month two with messaging and in-depth quarterly reports;
precision measurement of mind-performance indicators; targeted
training with science-backed tools; accelerated progression towards
goals. A request-invite button follows — cream background, near-black
text, pill or near-square per the card language; its exact radius was
not observed, so use a full pill to match the hero readout chips. The
button links to https://northline-performance.example/invite as the
placeholder invitation route. The same button appears again in the
closing band; keep both.

## §11 Frequently asked questions

Centred headline: "Frequently asked questions". Five accordion rows,
each a question with a plus icon that rotates when open, hairline
dividers between rows, closed by default in the served markup. The
questions, fictionalised only where the brand appeared: "What kinds
of goals might I achieve with Northline Performance?", "What does
Northline Performance involve?", "Who is Northline Performance for?",
"How is Northline Performance different from traditional coaching?",
and "How do I get in touch?" Answers were not present in the served
markup text and are therefore not observed; write two or three
sentences per answer in the same measured tone, inventing no figures,
no client names, and no medical claims. Opening a row animates its
height and fades its answer over 300ms cubic-bezier(0.44, 0, 0.56,
1); only one row stays open at a time. That timing is the page's
dominant tween applied to the accordion, labelled as reconstruction
because the accordion interaction itself was not captured.

## §12 Closing band and footer

The closing band layers a mountain-silhouette placeholder across the
full width, dark on darker, with the request-invite button centred
over it and the fictional wordmark stacked above the button. A top
overlay and bottom overlay gradient fade the silhouette into the page
ground at both edges. The footer is minimal: a copyright line with
the year spelled as figures is acceptable for a year only, reading
"All rights reserved" beside it; then Privacy Policy, a vertical bar
separator, Terms, and a Back to top link that smooth-scrolls to the
hero. Privacy and terms point to
https://northline-performance.example/legal as placeholder routes.
No address, no phone number, and no social icons were found; do not
add any.

## §8A Motion Table

Source labels: CDP means rendered values from the CDP capture
(sixty-four events, second attempt, domcontentloaded variant, after
the first attempt timed out on the load event); CSS means terminal
dissection of the served inline styles; JS means literals read from
the served chunks. No live observation was available, so no row is
labelled live.

| Motion | Trigger | Timing | Source |
|---|---|---|---|
| Hero elements fade and settle, first pair | Page load | 600ms cubic-bezier(0.44, 0, 0.56, 1), delay 200ms | CDP |
| Hero elements fade and settle, second pair | Page load | 600ms cubic-bezier(0.44, 0, 0.56, 1), delay 500ms | CDP |
| Hero elements fade and settle, third pair | Page load | 400ms cubic-bezier(0.44, 0, 0.56, 1), delay 700ms | CDP |
| Hero elements fade and settle, fourth pair | Page load | 300ms cubic-bezier(0.44, 0, 0.56, 1), delay 800ms | CDP |
| Ambient hero loop | Always running | 10000ms linear infinite | CDP |
| Group appear stagger ladder | Section enters viewport | 300ms cubic-bezier(0.44, 0, 0.56, 1), delays in 25ms steps from 25ms to 1150ms | CDP |
| Headline blur appear, 12px blur and opacity 0.001 to sharp | Section enters viewport | 300ms cubic-bezier(0.44, 0, 0.56, 1) | CSS + JS |
| Progress ring stroke draw | Quantified section enters | 2100ms cubic-bezier(0.44, 0, 0.56, 1), from minus ninety degrees | CDP + JS |
| Page enter transition | Route load | 600ms cubic-bezier(0.27, 0, 0.51, 1), delay 0ms | JS |
| Standard component tween | Appear and state changes | 300ms cubic-bezier(0.44, 0, 0.56, 1), delays 0ms, 100ms, 200ms, 300ms | JS |
| Slow component tween | Larger panels | 400ms, 500ms, 600ms, 1300ms, and 2000ms variants, same easing | JS |
| Spring state changes | Interactive components | Stiffness 500, damping 140 as the dominant pair; stiffness 400 damping 30 and stiffness 100 damping 20 also measured | JS |
| Animated percentage digit roll | Reports card enters | 900ms main roll, 450ms secondary, plain ease | JS |
| Link colour and underline shift | Hover | 300ms cubic-bezier(0.44, 0, 0.56, 1) | CSS |
| Sticky card stacking | Scroll | Scroll-linked, no fixed duration | CSS structure, not observed live |
| Gallery step change | Scroll through pinned section, or arrows | 300ms cross-fade, reconstruction | Not observed |
| Accordion open and close | Click question | 300ms height and fade, reconstruction | Not observed |
| Smooth scrolling | Wheel | Lerp-based library scroll, stylesheet version one point three measured | CSS + JS |
| Background videos | Always, muted and looping | Four distinct loops with posters, no controls | Code only, not observed |

Not observed: gallery step count and imagery, sticky card contents,
the switcher behaviour, accordion answers and interaction, the exact
property driven by the ten-second loop, and every video's content.
The served CSS contains almost no transitions — one 300ms link rule
and the smooth-scroll helper — because nearly all motion is driven
from JavaScript as web animations, which is exactly what the CDP
capture recorded. No reduced-motion block was found in the served
CSS; that absence is recorded honestly, and the build must add the
fallback anyway: appear states resolve instantly, the ambient loop
and digit roll stop, sticky stacking becomes a plain stack, and
smooth scrolling turns off.

## Responsive

- Up to 809.98px: single column, hero headline 28px, benefit panels
  stacked, bento cards stacked, testimonial above its portrait
  placeholder, footer links wrap. The CDP mobile pass at 390px wide
  measured no horizontal overflow and a page height of about twelve
  thousand seven hundred pixels; its first-heading readout of 80px
  reflects the hidden wide variant in the reference markup, not the
  visible mobile size, which the stylesheet sets at 28px.
- From 810px to 1279.98px: hero headline 32px to 48px, two-column
  benefit panels, bento grid begins, gallery centre step widens.
- From 1280px to 1919.98px: hero headline 48px rising toward the
  wide size, full sticky-card stack, five-logo row on one line.
- From 1920px: hero headline 80px, content measure capped so lines
  stay readable, mountain band full-bleed.
- At every width the signal colours stay small: bars, dots, digits,
  and progress fills only, never background fields.

## What does not exist

- No public pricing tiers, no plan comparison, and no checkout; one
  programme price in words and an invitation route only.
- No signup form, login form, or contact form on this page.
- No blog, no article list, and no resource library.
- No testimonial carousel; exactly one testimonial.
- No team grid with named coaches; expertise is claimed through the
  logo row only.
- No dark-mode toggle; the page is dark by design at every width.
- No cookie banner was found in the served markup.
- No canvas element and no WebGL scene; charts are DOM and vector
  shapes, motion is web animations.
- No live heart-rate number; the wearable readout shows dashes by
  design.

## Build

Build one static page: semantic HTML, one stylesheet using the tokens
in §1, and one script. Use a motion library for tweens and springs,
or the web animations API directly — the CDP evidence shows the
reference itself renders through web animations, so element.animate
with the tabled durations, delays, and easing is a faithful and free
route. Implement the appear system as an intersection observer that
adds a visible class, with per-element delay set from the 25ms
ladder. Implement sticky stacking with position sticky, the digit
roll with clipped digit columns translating over 900ms, and smooth
scrolling with a lerp-based library or native behaviour where the
library is unavailable. All imagery and video are labelled
placeholder blocks; all links use
https://northline-performance.example/ paths inside href attributes.

## Verify

- Header check: fictional title, real source address only in the
  header, one-line tags, allowed site type.
- Text sweep: no real brand, person, client, device, or city name
  anywhere; no currency symbol or code; the price and every amount
  in words; every placeholder link on the example domain and never
  sentence-final.
- Motion sweep: hero 600/600/400/300ms at delays 200/500/700/800ms,
  stagger ladder 300ms in 25ms steps to 1150ms, ambient loop
  10000ms linear, ring draw 2100ms, digit roll 900ms, link hover
  300ms, all on cubic-bezier(0.44, 0, 0.56, 1) unless tabled
  otherwise.
- Reduced-motion sweep: instant appear states, no ambient loop, no
  digit roll, plain card stack, native scrolling, all content
  visible with no JavaScript.
- Responsive sweep at 390px, 810px, 1280px, and 1920px: headline
  28px, 32px, 48px, and 80px; no horizontal overflow at any width.
- Accessibility sweep: one h1, aria-expanded on accordion buttons,
  arrows labelled, progress readouts with text equivalents, focus
  rings visible on black, colour never the only carrier of meaning
  in charts.
