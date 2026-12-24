---
title: Hushfern Retreat Hotel
sourceUrl: https://casa-tori.com/
siteType: Restaurant & Hospitality
author: tole
tags: boutique-hotel, japandi, suites, retreat, hospitality
---

# Hushfern Retreat Hotel

## Role

You are a front-end builder recreating, as a single self-contained page, the
feel of a quiet Japandi boutique-hotel homepage: a full-viewport cinematic
hero, a slow editorial introduction, a horizontally browsable suite
collection, a philosophy section built from four short principles, a
testimonial carousel, an amenities invitation, and a calm, information-dense
footer. Everything named on the page — the hotel, its suites, its guests, its
prices, its address, and its contact details — is fictional and must stay
fictional. Build the atmosphere, not a copy of any real business.

## Goal

A visitor should understand within one screen that this is a small,
design-led place to sleep well: few rooms, natural materials, breakfast
brought to the door, and silence treated as the main amenity. The single
conversion action, repeated in the header, the mobile bar, and the footer, is
"Reserve". Secondary actions are browsing suites and exploring amenities.
The page must feel unhurried: generous whitespace, large serif display type
paired with a clean geometric sans, muted sage and warm-cream surfaces, and
motion that settles rather than bounces.

## Rules

- Fictionalise everything: hotel name "Hushfern Retreat", suite names,
  guest names, prices, phone numbers, and the street address below are
  invented. Never substitute real-world equivalents.
- All imagery is labelled placeholder boxes (for example
  `[Placeholder: suite interior, morning light through linen curtains]`).
  No external image URLs, no stock-photo links, no embedded maps.
- Links and emails use the `.example` suffix only, for example
  `stay@hushfern.example` and `https://hushfern.example/reserve`.
- Do not build a cookie or consent banner of any kind.
- Do not invent motion timings. Use only the durations and easings listed in
  the §8A Motion Table; anything marked "not recorded" gets a plain,
  unanimated state change or the nearest listed timing, never a made-up
  number presented as measured.
- Colours come only from the measured palette in §1. Do not add extra hues.
- Type is described by character, not by proprietary font names: a
  high-contrast classical serif for display headings, a rounded geometric
  humanist sans for interface text and body copy.
- Keep the page in English throughout, with at most a few short decorative
  vertical-text accents that carry no essential information.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these, at most these seven):

- Deep pine ink `#303c39` — primary text, header wordmark, dark surfaces.
- Forest shadow `#2c3b2d` — darkest section backgrounds and footer.
- Sage mist `#bdc8c4` — hairlines, secondary labels, quiet icon strokes.
- Warm sand `#f3e8da` — alternating section wash, card backing.
- Porcelain cream `#f8f4ef` — main page background.
- Oat paper `#f4f1ea` — suite-card and testimonial surfaces.
- Brushed brass `#c9a961` — the only accent: small rules, star marks,
  active states, and the reserve button's hover underline. Use sparingly.

Type character: display headings in an elegant, slightly condensed classical
serif with generous letterforms and tight leading, often set very large with
one italic-feeling word for contrast. Eyebrow labels and navigation in the
geometric sans, uppercase, widely tracked, small. Body copy in the same sans
at a comfortable reading size with loose line-height. Numerals for suite
specs (area, capacity) in the sans with tabular alignment. A recurring
motif is a tiny vertical caption running along the edge of an image or
section, in tracked uppercase.

Layout character: full-bleed sections alternating porcelain cream and warm
sand, content held in a wide container with large side margins on desktop.
Cards have barely-there rounding and hairline sage borders rather than
shadows. Buttons are pill-shaped or softly rectangular outlines that fill
with deep pine on hover.

## §2 Header and navigation

A slim top strip carries the wordmark "Hushfern · Willow District" on the
left and a "Reserve" pill plus a language indicator (EN / FR / JA, decorative
only) on the right. Below it, the main navigation row lists: Services,
Suites, Eat & Drink, Experience Guide, Amenities, Contact, Gallery. The
header is sticky; on scroll it condenses slightly and gains the porcelain
background. Hovering a nav item reveals a small dropdown panel for Suites
listing the six suite names, each row pairing the name with a thumbnail
placeholder. A "Sound" toggle label sits in the header as a decorative
control (it may toggle its own label state; it must not autoplay anything).
On mobile the nav collapses behind a menu button opening a full-height
panel with the same links stacked large, the language row, and a prominent
Reserve button. A fixed bottom bar on mobile keeps "Reserve" reachable.

Three small live-clock readouts appear in the header area or hero footer —
for example "Willow District —:-- · Kyoto —:-- · Copenhagen —:--" — updated
from the visitor's clock if convenient, otherwise shown as static dashes.
They are atmosphere, not information.

## §3 Hero

Full-viewport hero. Background: a labelled placeholder for a slow, liquid-
feeling video or still of a suite interior with garden light, dimmed under a
deep-pine wash so cream text stays legible. Centred or lower-left: an
eyebrow "Hushfern Retreat", then the display headline across two lines,
"A place where architecture / finds its calm." Beneath, one short supporting
line and a Reserve button plus a quieter "Explore the suites" text link.
A rotating word in the supporting line cycles through words such as
"stillness", "shadow", "timber", "morning" with a soft blur-and-rise swap.
A thin progress hairline or scroll cue sits at the bottom edge. The hero
content enters in sequence: background settles from a slight overscale,
then headline lines and buttons rise and fade in with a small stagger.

An introductory overlay may precede the hero on first load: the wordmark
centred on porcelain, a hairline progress bar filling beneath it, then the
whole overlay dissolves and blurs away to reveal the hero. Keep it brief,
skippable on click, and never blocking content if scripts fail.

## §4 Editorial introduction

A two-column editorial block on porcelain: left, a small vertical caption
and an eyebrow such as "Our intention"; right, a large serif paragraph
beginning "Hushfern belongs to that category of places where sophistication
is discovered gradually — in a texture, in a shadow cast across a wall, in
the exact proportion of a room, or in the quiet that remains long after
leaving." Below, a wide placeholder image strip (courtyard, timber screen,
stone basin) with a caption. Text reveals line by line or block by block on
scroll with the standard fade-rise.

## §5 Suite collection

Heading block: eyebrow "Our suites", serif heading "Six rooms, each a
different hour of the day." The collection is a horizontally scrollable /
swipeable rail (two cards visible on desktop, one on mobile) with prev/next
arrow buttons and a subtle drag affordance. Each card contains: a large
placeholder image, a view label ("Terrace view", "Garden side", "Street
view", "Wellness wing"), the suite name in serif, a spec list (Area,
Kitchen, Sleeps, Bed), a fictional nightly price, and two actions —
"Check availability" (primary) and "View more" (text link).

The six fictional suites:

1. Fern Terrace Suite — terrace view, 38 m², kitchen yes, sleeps 2,
   European queen, from $142/night.
2. Stone Garden Suite — garden side, 56 m², kitchen yes, sleeps 2,
   American queen, from $168/night.
3. Mist Street Suite — street view, 52 m², kitchen yes, sleeps 4,
   European queen plus day bed, from $184/night.
4. Paper Loft — street view, 25 m², kitchen yes, sleeps 2, double,
   from $96/night.
5. Ember Garden Suite — garden side, 54 m², kitchen yes, sleeps 2,
   European queen, from $176/night.
6. Lumen Wellness Suite — wellness wing, 54 m², kitchen yes, sleeps 2,
   European queen, marked "Opening soon", from $198/night, its
   availability button disabled with that label.

Card images scale very slightly on hover while the card border deepens from
sage to pine. The rail advances one card at a time; the active card is fully
opaque, neighbours slightly muted. Below the rail, a centred outline button
"View all accommodation" links to `https://hushfern.example/suites`.

## §6 Philosophy — four principles

A deep-pine or warm-sand section headed "A residence shaped by stillness."
Four principles in a row on desktop, stacked on mobile, each with a number,
a serif title, and two or three sentences:

- "Built Calm" — spaces composed so light, proportion, and natural
  materials hold a permanent atmosphere of quiet.
- "Without Time" — a balanced composition of Japanese and Scandinavian
  influence; clean forms, honest textures, a restrained palette that does
  not date.
- "Private Refuge" — interiors designed for an intimate, comfortable stay
  free of unnecessary distraction; privacy as the base condition, not an
  upgrade.
- "Discreet Luxury" — hospitality without fanfare: precise attention,
  rooms that breathe, service understood as genuine care rather than
  protocol.

Selecting a principle (click or scroll position) crossfades a large
placeholder image beside the list and slides a row of principle titles
horizontally so the active title aligns to a marker. The inactive titles sit
at reduced opacity. This is the page's main interactive set piece; keep the
crossfade slow and the title slide smooth with a long expo-style settle.

## §7 Concept statement and amenities teaser

A centred statement section: eyebrow, then the serif heading "A new idea of
a hotel: a space wrapped in quiet." One paragraph on neutral palettes, noble
materials, and furniture chosen for immediate balance, ending with the line
"True luxury does not announce itself." A wide placeholder image follows.

Then an amenities teaser: heading "Explore our amenities", a row of small
labelled items with simple line icons (breakfast in the room, garden
terrace, soaking tubs, reading room, bicycles, fast Wi-Fi), and an
"Explore" outline button linking to `https://hushfern.example/amenities`.
Each amenity row enters with the small bullet-entrance animation from the
motion table when scrolled into view.

## §8 Guest words

A testimonial carousel on oat paper: a large serif quote, the guest's
fictional name and home city, a source label such as "Guest book · 2026",
and a counter in the form "01 / 05" with prev/next arrows. Five fictional
entries, warm and specific, mentioning the outdoor morning bath, punctual
breakfast, the quiet street, and the reading room. Example first entry:
"The room was lovely, but my favourite place was the bath. It rained in the
night, and bathing outside in the morning sun was wonderful. Breakfast
arrived exactly on time." — Marina Solace, Lakeside City. Advance manually
only; no auto-rotation faster than a reader can finish a quote, and pause on
hover or focus. Quote changes crossfade with a slight rise.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet
values, then script literals. Anything not observed is "not recorded" and
must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Intro overlay wordmark | Fade in, scale 0.97→1, blur clears | 1800 ms | not recorded (script literal, easing truncated in source) | Script literal |
| Page load | Intro progress hairline | Fill toward near-complete, then complete | 3200 ms, then 600 ms | power2.out | Script literal |
| Intro end | Intro overlay | Fade out with blur and slight scale-up | 700 ms (wordmark), 400 ms (bar/labels), 1000 ms (overlay) | power2.in / power2.inOut | Script literal |
| Rotating word | Hero supporting-line word | Rise 5px, blur 3px→0, fade in; then fade out upward | 550 ms in, 550 ms out, 1000 ms hold | power2.out in, power2.in out | Script literal |
| Hero entry | Hero background | Fade in, scale 1.03→1 | 1100 ms | power3.out | Script literal |
| Hero entry | Headline lines, buttons | Fade in, rise 24px, staggered | 900 ms, 70 ms stagger, starts 280 ms after background | power3.out | Script literal |
| Scroll into view | Section blocks, cards | Opacity fade | 500 ms | ease | Rendered capture |
| Scroll into view | Editorial / philosophy panels | Opacity fade | 600 ms | ease | Rendered capture |
| Scroll into view | Headings and text blocks | Transform rise/settle | 600 ms and 900 ms variants | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Scroll into view | Decorative line / ring strokes | Stroke draw (dash offset) | 500 ms; long variant 1100 ms | ease; cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture |
| Scroll into view | Amenity bullet rows | Entrance keyframe animation, fill both | 600 ms | linear at effect level; per-keyframe cubic-bezier(0.47, 0, 0.745, 0.715) in stylesheet | Rendered capture + measured CSS |
| Principle select | Philosophy title row | Horizontal slide to active title | 800 ms | expo.out | Script literal |
| Principle select | Philosophy image | Crossfade between panels | 600 ms | power2.inOut | Script literal |
| Principle select | Philosophy text panel | Fade out old panel | 300 ms | not recorded | Script literal |
| Hover | Nav links, buttons | Colour, background, border colour change | 300 ms | ease | Rendered capture + measured CSS |
| Hover | Suite card image / magnetic buttons | Slight translate/scale settle | 150 ms (translate), 500 ms (transform) | linear (translate), ease (transform) | Rendered capture |
| Header scroll state | Sticky header | Height, padding, background condense | 300–500 ms | ease | Rendered capture |
| Mobile menu | Fixed footer bar / menu panel | Padding, height, min-height change | 400 ms | ease-in-out | Rendered capture (mobile) |
| Suite rail | Card track slide | Horizontal translation | 500 ms | ease | Rendered capture (track transition) |
| Generic UI | Links and controls | All-property transition | 300 ms | ease (default) | Measured CSS |
| Slow reveal | Large imagery | Transform + opacity | 1250 ms | not recorded | Measured CSS |
| Slow reveal | Image opacity only | Fade | 900 ms / 600 ms variants | ease | Measured CSS |
| Ambient | Circular rotating badge text | Continuous rotation | 16000 ms, infinite | linear | Rendered capture — decorative only; exclude from genuine interaction counts |
| Testimonial change | Quote block | Crossfade with rise | not recorded | not recorded | Not observed distinctly; use the 500 ms ease fade above |
| Dropdown open | Suites mega-menu | Panel reveal | not recorded | not recorded | Not observed distinctly |

Notes: a long intro/loader sequence exists on the reference; reproduce it
only in the brief, skippable form described in §3. The rotating badge is
ambient decoration. No consent or marketing popup motion is to be recreated.

## Responsive

Desktop (around 1440×900): wide container, two suite cards visible in the
rail, four principles in a row, sticky condensed header, hero headline at
display size. Mobile (around 390×844): single column, one suite card per
view with swipe, principles stacked with the image above the list, menu
behind a button, fixed bottom Reserve bar, hero headline scaled down but
still serif-led, vertical captions hidden or shortened. Both viewports were
captured successfully; the desktop capture's initial navigation timed out
once before the page rendered, so treat exact above-the-fold desktop timing
as less certain than the mobile pass. Tablet behaviour was not separately
verified — interpolate sensibly between the two and state nothing stronger.
Touch targets stay at least 44px; the rail must remain operable by keyboard
with visible focus.

## §9 Footer and contact

Footer on forest shadow with cream text. Top row: large serif line
"Hushfern — luxury lodging in the Willow District" and a Reserve button.
Columns: Visit (fictional address "14 Willow Lane, Willow District";
`stay@hushfern.example`; "+1 555 014 2280"), Explore (Home, Editorial,
History, Guest panel, Restaurant, Experiences, Suites, Services, Events,
Long stays, Amenities, Guest guide, Breakfast menu), Social (Instagram,
LinkedIn — text links to `https://hushfern.example/social`), Legal (Data
use policy, Terms of service, Legal notice — `.example` links). Bottom row:
small print with the fictional copyright line and "Site by Studio Fern"
credit. A back-to-top control may appear after scrolling.

## What does not exist

- No booking engine, calendar, payment flow, or account system — Reserve is
  a link to a `.example` address.
- No real photography, video files, maps, or embedded third-party widgets.
- No cookie/consent banner, marketing popup, or notification prompt.
- No blog, shop, or checkout, even though the reference platform supports
  them; this replica is the homepage only.
- No autoplay audio; the Sound toggle is a label state only.
- No language versions; the language indicator is decorative.
- No live availability data; prices are static fictional text.

## Build

Single HTML file with embedded CSS and vanilla JavaScript; no build step,
no external fonts or libraries required. Use CSS custom properties for the
seven palette colours. Implement: sticky condensing header, suites dropdown
on hover/focus, mobile menu panel, intro overlay (skippable, respects
prefers-reduced-motion by skipping straight to content), rotating hero word,
scroll-reveal via IntersectionObserver using the §8A timings, suite rail
with buttons, drag, and keyboard support, philosophy principle selector
with crossfading image placeholders, testimonial carousel with counter,
amenity bullet entrances, and the fixed mobile Reserve bar. All media are
labelled placeholder boxes with descriptive text and a sage hairline border
on oat or sand backing. Honour prefers-reduced-motion by disabling the
intro, rotation, and scroll reveals while keeping content fully visible.

## Verify

- Header metadata present and exact; fictional names only; every email and
  link ends in `.example`; no real brand, place, or person named anywhere.
- At most the seven palette hex values appear in the file.
- Every animated element uses a duration/easing pair from §8A; nothing
  marked "not recorded" is presented with an invented timing.
- Hero, suites rail (all six suites with specs and prices), four
  principles, amenities, five testimonials with counter, and footer columns
  all render at desktop and mobile widths without overlap.
- Keyboard: nav, dropdown, rail arrows, principle selector, and carousel
  are reachable and operable with visible focus.
- With scripts disabled, all text content is still readable and no overlay
  blocks the page.
