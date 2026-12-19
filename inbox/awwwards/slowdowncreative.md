---
title: Amberhour Design Studio
sourceUrl: https://www.slowdowncreative.com
siteType: Agency & Studio
author: agot
tags: branding studio, graphic design, warm minimal, custom cursor, accordions
---

# Amberhour Design Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a
fictional branding-studio homepage from measured evidence. Where this
specification gives a millisecond value, an easing curve, or a hex
colour, use it exactly; where it says a value was not recorded, build
a restrained default and never present that default as captured. The
studio is Amberhour, an invented woman-led branding and graphic
design practice in an invented northern city. Every client, person,
project, testimonial, address line, and sentence is fictional. No
rendered text may name or hint at any real studio, founder, client,
city, publication, or event.

## Goal

Produce a warm, sunlit, editorial homepage that sells patience as a
design method: a cream hero with a large orange sun disc behind an
italic-flecked headline, a small orange dot cursor that follows the
pointer, a staggered four-project featured-work grid whose cards grow
a circular "View Work" badge under the cursor, who-we-serve and
expertise sections with three accordions, a peach manifesto block, a
three-quote testimonial slider with word-by-word entrances, a giant
repeating call-to-action line, and a pale-green footer with a
newsletter form. The page should feel unhurried and tactile, with
springy hover micro-interactions doing most of the talking.

## Rules

- Fictionalize everything: studio, founder, clients, projects,
  testimonials, city, publications, and playlist. Contact addresses
  use the reserved example domain written mid-sentence, for example
  write to hello at amberhour.example for details, never ending a
  sentence with that domain.
- Money is written in words only, with no currency symbol and no
  currency code anywhere. The single starting-price figure in the
  process pattern is spelled out as "six thousand" in running text.
- Media are labelled placeholders. Project cards show drawn packaging
  placeholders with invented labels; no real product photography, no
  traced logos, no portraits of real people.
- Exactly one H1 on the homepage, with three italic spans inside it
  as specified. Supporting page patterns keep their observed heading
  counts, including pages with no H1 at all; do not "fix" those
  counts in the patterns.
- Motion rows in section 8A carry source labels in trust order: CDP
  rendered, then CSS measured, then JS literal, then live observation.
  Two rendered values correct the stylesheet reading and must win
  where they conflict, as noted in the table.
- Forms never submit, store, or send. Disabled submit buttons stay
  disabled in the replica patterns; do not invent validation logic
  that was never observed.
- One defective mail link exists in the reference contact pattern,
  where a whole paragraph sits inside the mail destination. Document
  the defect in a code comment and build the replica link correctly;
  fidelity does not require shipping a broken address.
- No shop, cart, checkout, search, language switcher, theme switch,
  modal, tab set, or cookie banner exists. Do not add any of them.

# Replica Specification

## §1 Palette and type

Inline values read from the served page anchor the warm palette; the
rest are observed surface colours matched to those anchors. Use:

- Cream paper `#fdfff7` for the hero and main background.
- Sun orange `#ff6102` for the hero disc, cursor dot, and primary
  accents. This is the signature colour; use it sparingly and never
  for body text on cream.
- Soft peach `#fee2b3` for the manifesto band and warm panels, with
  a mid amber `#f2b05f` for secondary sun shapes and hover tints.
- Ink `#2c2c2c` for text, the small black half-disc under the hero
  headline, dots, and pill outlines; pure black `#000000` appears in
  borders and the active slider pill.
- Pale green footer wash, a light sage tint in the family of
  `#e4ecd9`, observed rather than token-measured; keep it clearly
  paler than the peach band so the footer reads as a separate room.
- White `#ffffff` for card surfaces and the circular cursor badge
  text pairing, where the badge itself is black with cream text.

Typography. The served site loads Matter in several weights, with a
serif voice for the manifesto and testimonial quotes. In the replica
use Matter if licensed, otherwise a humanist sans such as Inter or
Public Sans for interface and headings, and a warm serif such as
Fraunces or Source Serif for manifesto and quote text. The hero H1 is
a large sentence-case statement, roughly 56px to 72px on desktop and
measured at 39.3px in a 390px-wide mobile render with no horizontal
overflow; keep that mobile size as the anchor. Italic spans inside
headings use the serif italic or a true italic of the sans, visibly
different from the roman words around them. Eyebrows are 12px to 13px
uppercase with wide letter spacing. Navigation labels are uppercase
14px to 15px. Body copy is 17px to 19px with line height near 1.6.
Project titles are medium weight at 20px to 24px with an uppercase
category line beneath at 12px.

Shape and spacing. Buttons are full pills with 1px ink borders and
generous horizontal padding. Cards use modest rounding near 12px to
20px and flat colour fields. Sections pad 96px to 140px vertically on
desktop and 56px to 80px on mobile. Content width is about 1240px
with 24px mobile gutters. The featured-work grid staggers alternate
cards downward by roughly 64px to 96px on desktop, creating the
offset rhythm; the stagger collapses to a single column on mobile.

## §2 Header, navigation, and cursor

The header carries navigation links Work, About, Process, and Blog, a
centred Amberhour wordmark, and a pill button "Work With Us" with a
right-pointing arrow. A menu button exists in the document for small
screens. Navigation is flat: no dropdowns on desktop. Hovering a nav
link reveals a small black dot marker before the link text while the
text shifts; the measured timing is a 600ms transform with
cubic-bezier(0.175, 0.885, 0.32, 1.275) and a 100ms delay for the
text, with the dot transforming over 600ms and fading over 300ms
with ease. Hovering the pill button flips the arrow from the right
side of the label to the left, a glide-over effect measured at
1050ms for the button layer and 750ms for its background layer, both
with a multi-stop linear spring easing, while icon and text layers
move over 600ms with cubic-bezier(0.32, 0.72, 0, 1) and opacity over
200ms ease-out. Reproduce the arrow flip exactly; it is the signature
button behaviour. Free implementation: CSS transitions with a
spring-like cubic-bezier approximation, or the Motion library; the
multi-stop linear easing can be copied as a CSS linear() function.

A small orange dot cursor follows the pointer across the page, built
in the reference with a mouse-follower library whose elements are
created by script and therefore absent from the served HTML, yet the
dot was observed live at several positions. Measured family timings:
cursor opacity 300ms and colour 400ms; its backdrop transform 250ms
ease-in-out with opacity 100ms; cursor text opacity 400ms and
transform 300ms; media box transform 350ms with opacity 200ms after
a 200ms delay; active text and media variants between 200ms and
400ms. In the replica, hide the native cursor only where the custom
dot is active, keep the dot small near 12px, grow it into the
circular badge over work cards, and disable the whole system on touch
devices, with keyboard focus, and under reduced motion. Never let
the custom cursor be the only indication of interactivity.

## §3 Hero with sun disc

The hero sits on cream. A large orange sun disc rises behind the
headline, centred slightly above the text block, and a small black
half-disc sits under the headline like a horizon mark. The disc
slowly pulses: two layered pseudo-element animations were measured
in CSS as a 4000ms pulse and a 5000ms secondary pulse, both
ease-in-out infinite, and a rendered capture confirmed both running
at 4000ms and 5000ms while reporting linear easing, so build the
durations as rendered and treat the easing difference as documented
in section 8A. A related ray-drift animation at 10000ms ease-in-out
infinite alternate exists in CSS for sun rays that are script-added;
include gentle ray rotation only if it stays subtle. Hero pixel
sampling measured 0.716 percent of pixels changing over about 2.37
seconds, consistent with this slow pulse plus finishing text
entrance, not with video or a carousel. Keep the motion that quiet.

Eyebrow: "Millbrook based design studio", using the invented city.
The single H1 reads: "Amberhour is a branding and graphic design
studio that crafts beautiful brands for a better world." The words
"branding", "graphic design", and "for a better world" are italic
spans; everything else is roman. Headline and pill links fade and
rise in on load over roughly one to two seconds as observed live on
sibling pages; no CSS duration was measured for this entrance, so
section 8A marks it not recorded and the build uses a gentle
staggered rise. Two pill links sit under the headline: "Our Work"
and "Our Services", both using the arrow glide behaviour from
section 2 where an arrow is present.

## §4 Featured work grid

An eyebrow "Featured Work", an intro sentence about brands that spark
joy, build trust, and stand the test of time, and a pill button "View
All Projects". Four project cards form a two-column staggered grid.
Invented projects in the observed grammar: a sustainable-goods
branding project with a green bottle placeholder, a snack-food
production project with a red cookie-pack placeholder, an e-commerce
branding project with a yellow card placeholder, and a drinks
packaging project with a soda-can placeholder. Each card shows the
placeholder image, a title, an uppercase sector line, and a discipline
line such as Branding, Production, or Packaging, and links to a
case-study pattern.

Hovering a card shows a black circular badge reading "View Work"
that follows the cursor over the image, and a small dot appears
before the card title while the title shifts. Measured timings mirror
the navigation: title transform 600ms with
cubic-bezier(0.175, 0.885, 0.32, 1.275) after a 100ms delay; dot
transform 600ms with opacity 300ms ease after a 100ms delay. The
badge itself is the cursor system from section 2 entering its text
state. Cards reveal on scroll with a clip or scale treatment as
observed; no duration was measured for the reveal, so use one calm
reveal and label it unmeasured. Lazy images must reserve aspect-ratio
space so cards never appear blank or jump.

## §5 Who we serve, expertise accordions, and manifesto

"Who We Serve" pairs a heading with one paragraph about visual
solutions for marketing teams, forward-thinking brands, and
purpose-driven organisations, plus an underlined arrow link "Learn
More About Us". "Expertise" follows with a short intro paragraph and
an arrow link "See Our Process", then three accordions: Brand
Identity, Brand Execution, and Creative Direction. Only Brand
Identity starts expanded. Each panel contains two or three sentences
and a row of tag pills: identity tags cover logo, colour palette,
typography, visual system, and brand guidelines; execution tags
cover production, packaging, website, campaign, and brand roll-out;
direction tags cover creative strategy, campaign direction, and brand
experience. Activating a header expands its panel and flips the
chevron. Measured CSS: panel max-height transitions over 200ms and
the arrow wrapper transforms over 200ms; a rendered capture confirmed
the 200ms max-height transition with ease, while the arrow transform
rendered at 0ms in that capture, so the panel timing is the reliable
one and the arrow discrepancy is documented rather than hidden. A
small accordion icon rotates continuously with a 10000ms linear
infinite spin, confirmed in the rendered capture on three elements;
keep it decorative and pause it under reduced motion.

The manifesto band is peach with large serif text: the studio name is
an ethos, not just a name; in a fast-paced world the studio chooses
patience, deep listening, and intentional design so brands connect
and endure, followed by a second paragraph welcoming startups,
growing brands, and established companies. Write this fresh in the
fictional voice. No measured animation belongs to this band; a simple
scroll reveal, labelled unmeasured, is enough.

## §6 Testimonials, call to action, and footer

"What Our Clients Say" introduces a three-slide testimonial slider,
manual only, with three dot controls and no arrows or swipe prompts
in the observed interface, although touch movement and keyboard
support exist in its configuration. Slides are invented quotes from
invented people in invented roles: a former chief executive of a
snack brand praising the mindful approach and a packaging refresh, a
library marketing manager praising collaboration and community
resonance, and a media marketing director praising meetings and
faithful translation of feedback. Each slide shows a large italic
serif quote, a small half-sun mark, and an uppercase attribution.

The slider mechanics are unusually well documented. Its configuration
uses a fade effect with crossfade, speed 0, looping, touch movement
allowed, finger-following off, keyboard enabled only in viewport, and
clickable bullet buttons. Because the fade speed is zero, the visible
motion is the text entrance: quote words, split into word spans,
animate from y 0.3em and opacity 0 to y 0 and opacity 1 with a
stagger amount of 0.3 seconds across the quote; the attribution name
animates from y 0.5rem and opacity 0 at the fifty-percent position of
the timeline; the title and half-sun icon animate from y 0.5rem and
opacity 0 at the ten-percent position. No explicit tween duration
appears in the script, so the library default applies and must be
reported as such, not as a measured duration. Dot state changes were
measured at 200ms for the bullet item, with pagination opacity at
300ms; the active dot becomes a black pill. There is no
auto-advance: slides stayed put for minutes until a dot was chosen,
and the replica must preserve that patience. Announce slide changes
politely and keep dots as real buttons with labels.

Below the slider, a giant repeating line "Let's Work Together" runs
as a marquee-style band, followed by the heading "Let's work
together.", one inviting paragraph, and a pill "Contact Us" button.
Whether the giant line scrolls continuously was not confirmed from
still captures and no duration was measured; build a slow continuous
drift only with a reduced-motion stop, and document the timing as not
recorded.

The footer is pale green. A "Stay Connected" block invites project
enquiries and shows the fictional email address as a link, written
mid-sentence if spelled out. A newsletter block offers a monthly dose
of creativity with an email textbox and a disabled Submit button.
"Quick Links" lists Work, About, Process, and Blog with the same dot
and shift hover as the header, measured at 600ms transform with
cubic-bezier(0.175, 0.885, 0.32, 1.275), a 100ms delay on the link
text, and dot and arrow opacity over 300ms ease. "Follow Along" lists
three invented social destinations as text links. "Our Playlists"
describes an office soundtrack with a playlists link to an invented
destination. The bottom bar reads, in fictional form: a pride line at
the left, "Based in Millbrook" in the centre, and a copyright line
for Amberhour at the right. No phone number and no street address
appear anywhere.

## §7 Supporting page patterns

About pattern: no H1; a hero line naming the studio as woman-led in
its invented city, a founder biography in first person with invented
details, four numbered values (Intentional Design, Creativity With
Soul, Mindful Unhurried Approach, A Commitment to Impact), and two
link cards to process and work. Work pattern: no H1; hero line
"Bringing brands to life with intentional design." and seven project
cards in the featured-work grammar, ending with the same call to
action. Process pattern: one H1 about blending intention with
imagination; three phases named Explore, Create, and Elevate; and a
five-question FAQ accordion covering project types, average price,
timeline, difference, and locality. The price answer states that
brand identity projects start at six thousand, written in words, with
variation by scope; the timeline answer gives six to eight weeks for
identity and website projects and advises reaching out at least two
months ahead. Blog pattern: two H1 elements on press cards and a hero
line that is not a heading; three external press cards with invented
publications and events. Contact pattern: no H1; hero line "Big
ideas start with a conversation.", a one-business-day response note,
fields for name, email address, company, budget as a blank numeric
input, and message, a disabled Submit button, and a correctly built
email link with the reference defect documented in a comment.
Case-study pattern: one H1 with the invented project name, project
details, role, team credit, an intro narrative, and previous and next
project navigation.

## §8A Motion Table

Trust order: CDP rendered, then CSS measured, then JS literal, then
live observation. The rendered capture recorded nine animation
events across 1201 frames: three 10000ms linear spins on accordion
icons, two 200ms ease max-height transitions on accordion content,
two 0ms ease transform transitions on accordion arrow wrappers, one
4000ms pulse, and one 5000ms secondary pulse, the pulses reported
with linear easing where the stylesheet declares ease-in-out. The
mobile render at 390px showed an H1 size of 39.3px, scroll width
equal to inner width, and no overflow. The CSS census counted 65
transition declarations, 8 animation declarations, 8 defined
keyframes, and zero reduced-motion declarations; dominant durations
were 200ms, 400ms, 300ms, and 600ms. Presence checking found 30 of 73
selector rows in the served homepage; absent rows are mostly
script-created cursor elements, mobile-menu states, and library
internals, adjudicated below by live observation.

| # | Movement | Trigger | Element and property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Sun pulse, primary | Continuous | Call-to-action wrap before layer, transform and opacity | rest to swollen to rest | 4000ms, infinite | linear rendered; ease-in-out in CSS | none | CDP rendered over CSS measured |
| 2 | Sun pulse, secondary | Continuous | Call-to-action wrap after layer | rest to swollen to rest | 5000ms, infinite | linear rendered; ease-in-out in CSS | none | CDP rendered over CSS measured |
| 3 | Sun ray drift | Continuous | Ray layer rotation | one angle to another, alternate | 10000ms, infinite alternate | ease-in-out | none | CSS measured; carrier script-added |
| 4 | Accordion icon spin | Continuous | Accordion icon rotation | 0deg to 360deg | 10000ms, infinite | linear | none | CDP rendered, three elements |
| 5 | Accordion panel | Header activation | Panel max-height | collapsed to expanded | 200ms | ease | none | CDP rendered and CSS measured |
| 6 | Accordion chevron | Header activation | Arrow wrapper transform | down to up | 200ms in CSS; 0ms rendered | ease | none | CSS measured; CDP rendered conflict noted |
| 7 | Nav link hover | Pointer hover | Link text transform; dot transform and opacity | rest to shifted; dot hidden to shown | 600ms, delay 100ms; dot 600ms, opacity 300ms | cubic-bezier(0.175, 0.885, 0.32, 1.275); ease | none | CSS measured; live dot observed |
| 8 | Work card hover | Pointer hover | Title transform; dot transform and opacity; badge follows cursor | rest to shifted; badge appears | 600ms, delay 100ms; opacity 300ms, delay 100ms | cubic-bezier(0.175, 0.885, 0.32, 1.275); ease | none | CSS measured; live badge observed |
| 9 | Pill button arrow glide | Pointer hover | Button layer, background layer, icon and text layers | arrow right of label to arrow left of label | 1050ms; 750ms; 600ms; opacity 200ms | multi-stop linear spring; cubic-bezier(0.32, 0.72, 0, 1); ease-out | none | CSS measured; live flip observed |
| 10 | Custom cursor dot | Pointer move | Cursor opacity and colour; backdrop transform and opacity; text and media states | following pointer; growing over cards | 300ms and 400ms; 250ms and 100ms; 200ms to 400ms states | ease-in-out on backdrop | none | CSS measured; live dot observed |
| 11 | Testimonial word entrance | Dot activation, slide change | Quote word spans y and opacity | y 0.3em, opacity 0 to y 0, opacity 1 | library default duration; stagger amount 300ms total | library default | keyboard only in viewport | JS literal |
| 12 | Testimonial attribution entrance | Slide change timeline | Name y and opacity; title and half-sun y and opacity | y 0.5rem, opacity 0 to y 0, opacity 1 | starts at 50 percent and 10 percent of timeline | library default | none | JS literal |
| 13 | Testimonial fade and dots | Dot activation | Slide crossfade; bullet state; pagination opacity | slide to slide; dot to black pill | fade speed 0ms; bullet 200ms; pagination 300ms | not recorded for fade | no auto-advance | JS literal and CSS measured; live dots observed |
| 14 | Footer link hover | Pointer hover | Link, dot, and arrow transforms and opacity | rest to shifted with dot shown | 600ms, delay 100ms; opacity 300ms | cubic-bezier(0.175, 0.885, 0.32, 1.275); ease | none | CSS measured |
| 15 | Mobile menu open and close | Menu button below desktop width | Menu layer animation | closed to open and back | 400ms each way | ease-in-out | locks scroll while open | CSS measured; not observed live |
| 16 | Dropdown and backdrop | Menu state classes | Grid rows and backdrop opacity | collapsed to expanded; hidden to shown | 400ms | not recorded | none | CSS measured; no dropdown observed |
| 17 | Hero text entrance | Page load | Headline and pill links opacity and translateY | hidden to shown | about 1000ms to 2000ms observed; exact value not recorded | not recorded | none | live observation |
| 18 | Section and card reveals | Entering viewport | Headings, text, card images opacity, translateY, clip | hidden to shown | not recorded | not recorded | once per element in build | live observation |
| 19 | Giant call-to-action line | Continuous if built | Repeated text translateX | 0 to minus one repetition | not recorded; motion unconfirmed | linear in build | stops under reduced motion | live text; motion not recorded |
| 20 | Loader spinners | Loading states | Spinner rotation | 0deg to 360deg | 800ms and 1000ms, infinite | linear | none | CSS measured; loaders, not counted as design motion |

Library guidance: the reference loads GSAP with SplitText,
ScrollTrigger, ScrollSmoother, and CustomEase, Swiper for the
testimonial slider, a mouse-follower package for the cursor, and
Lenis assets for smooth scrolling. Free alternatives: GSAP core with
a hand-rolled word splitter, Swiper from its public package, a small
custom cursor script, and native scrolling with CSS scroll behaviour;
do not let smooth scrolling hijack keyboard or find-in-page.
Reduced-motion fallback: the source declares none, documented here
rather than copied. The replica must stop the sun pulse, ray drift,
icon spin, marquee drift, and cursor following under
prefers-reduced-motion, show testimonial words in final position
without stagger, and make accordion and menu changes instant.

## Responsive

Breakpoints observed in CSS cluster at 991px, 767px, and 479px, with
hover-capable fine-pointer queries gating cursor and hover effects,
and a 60em boundary for the mobile navigation treatment. At 390px the
rendered H1 is 39.3px with no horizontal overflow and a tall single
column; keep that as the acceptance anchor. The centred wordmark
stays, desktop links yield to the menu button, and the pill button
may shorten. The sun disc scales behind the headline without pushing
text off-screen. Work cards stack with the stagger removed, accordions
span full width, testimonial quotes stay large but wrap cleanly, the
giant call-to-action line clips rather than overflowing, and footer
columns stack with the bottom bar wrapping into three lines. Touch
targets stay at least 44px, dots included.

## What does not exist

No shop, cart, or checkout. No phone number or street address. No
cookie banner, search, language or theme switch, modal, or tab set.
No testimonial auto-advance and no visible slider arrows. No
dropdown menus on desktop. No reduced-motion rules in the source. No
verified footer or FAQ email destinations, and no verified founder
social destination; the replica invents example-domain destinations.
No confirmed continuous marquee motion. No second price, fee, or
package figure anywhere; the budget field is blank. Six of seven
case-study patterns were not individually observed, so only the
shared case-study grammar in section 7 is specified.

## Build

Build one self-contained page with semantic landmarks, one H1 with
its three italic spans, real buttons for accordion headers and slider
dots, aria-expanded on accordions, an aria-live status for slide
changes, and labelled placeholder regions for every image. Implement
the cursor as progressive enhancement that never removes focus
visibility, the word-split entrance so screen readers still hear the
full quote once, and the slider so content remains readable with
scripting disabled. Copy the measured timings from section 8A into
CSS custom properties with source comments, including the two
documented conflicts. Keep all copy fictional, the single price in
words, and every contact destination on the example domain written
mid-sentence.

## Verify

Confirm one H1 with three italic spans and a logical heading order.
Hover every nav link, pill button, work card, and footer link and
check the dot, arrow flip, badge, and shift timings against section
8A. Operate all three accordions and all three testimonial dots by
keyboard; confirm no auto-advance after sixty seconds. Check the sun
pulse periods, icon spin, and their reduced-motion stops. Confirm no
currency symbol or code, no real names, no hotlinked media, disabled
submit buttons, and no horizontal overflow at 320px, 390px, 768px,
and 1440px, with the 390px H1 near 39.3px.
