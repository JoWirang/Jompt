---
title: Brighthaven Remedies — Bringing Care Closer
sourceUrl: https://novapharm.com.au/
siteType: Health & Wellness
author: agot
tags: pharmaceutical, product-portfolio, scroll-story, navy, catalogue
---

# Brighthaven Remedies — Bringing Care Closer

## Role

You are a front-end engineer building a single-page replica of a
pharmaceutical supplier's home page: a deep-navy, editorial, scroll-led
site for a fictional maker and distributor of everyday and prescription
medicines. The page mixes a pinned hero story, a consumer product
carousel, animated company figures, a prescription catalogue table, a
dosage-form showcase, a retail-partner wall, help cards for patients and
professionals, a news carousel, an FAQ accordion and a large closing
statement with footer. All brand, product, partner, place and people
names below are fictional; media are labelled placeholder panels, never
real pack shots or photographs.

## Goal

Recreate the measured experience: a navy veil slides off the hero
picture while the two-line headline rises line by line; a thin notice
strip above the header slides away on first scroll; section headlines
reveal word by word as they enter; a ring diagram connects research,
manufacturing and commercialisation; product cards tilt and lift on
hover inside a twelve-item carousel; figures count up beside drawing
rules; and a scan-line view transition (desktop only) wipes between
pages. Everything is calm, precise and clinical, with mono-spaced labels
and tabular numbers.

## Rules

- Fictional brand only: Brighthaven Remedies, based in the invented
  harbour city of Port Ellery. No real company, product, retailer,
  regulator or person names anywhere.
- Every medicine name, strength, pack size, figure, date and headline is
  invented placeholder content in the same shape as the original.
- Media are labelled placeholder panels (for example "Placeholder pack
  shot — pain relief carton") with flat navy/ice fills.
- Contact details use addresses at brighthaven.example followed by more
  words in the same sentence, never sentence-final. No phone numbers;
  write "the safety line" in words where the original shows a number.
- No prices and no currency symbols anywhere; quantities are counts,
  strengths and pack sizes only.
- Motion values are measured: exact durations and easings from the
  motion table, each row labelled CDP, CSS or JS.
- Honour prefers-reduced-motion: the original kills transitions and the
  hero/veil/scan animations under it; do the same.
- Self-contained build: local data, no external requests required.

# Replica Specification

## §1 Palette and type

Measured palette (CSS custom properties plus CDP-rendered body):

- Deep navy (page ground): #001d7c. Primary navy ink: #0b2a8f.
  Darker navy accents: #0a1f86, #0a1438.
- Field blue (links, notice strip, scan line): #0056f8 and the brighter
  #0b5cff; supporting blues #3898ec, #0082f3, #2895f7.
- Ice panel fill: #e5eef9, with near-ice variants #e8eef9, #eef3fa,
  #f1f5fb, #f4f7fc, #e6edf8, #dfe7f2, #cfdcf2, #dfe7f3, #e8eef8.
- White: #ffffff. Soft greys: #fafafa, #f3f3f3, #e2e2e2, #c8c8c8,
  #aaadb0. Slate text greys: #5d6c7b, #758696. Near-black ink: #020617.
- Alert tint only where needed: #ffdede with #ea384c.

Type: a grotesque sans for headlines and body (articulat-style stack,
fall back to a humanist sans), and a mono face for labels, tags, counts
and table meta ("Fragment Mono" style stack, fall back to ui-monospace).
Root size scales with the window from 992px up: html font-size
clamp(8px, 0.833333vw, 20px), fixed 16px at and below 991px. Body text
1rem at 1.45 line height in navy on white sections and white on navy in
the hero and closing. Tags are mono, 0.6875rem, uppercase, 0.04em
tracking, ice fill, 0.25rem radius. Headlines are tight (-0.02em to
-0.04em), line height near 1.0 to 1.1; the hero headline measured 48px
on a 390px phone. Numbers use tabular figures.

## §2 Notice strip and header

A thin fixed notice strip (2.375rem tall, 2.25rem on phones) in field
blue #0b5cff sits above the header: mono tag on the left with a white
dot, a short fictional product notice in the middle, and a "Read notice"
action on the right whose opacity rises 0.75 to 1 over 200ms on hover
(CDP-measured). As soon as the page scrolls, the strip slides up out of
view — transform translateY(0) to translateY(calc(-100% - 0.5rem)) over
700ms cubic-bezier(0.76, 0, 0.24, 1), visibility flipping after a 700ms
delay — and the header glides up into its place with the same 700ms
translate timing (both CDP-measured). Returning to the very top reverses
it. On phones the whole strip is the link.

The header itself is a pill navigation: logo placeholder left, pill links
(Portfolio, About, Patients, Partners, Career, News) centre, a contact
button and a dotted menu button right. Pill link labels roll upward on
hover (two stacked copies in a 1.2em overflow window) while a fill wipes
in from below; nav button opacity transitions run 300ms ease
(CDP-measured). Opening the full menu fades and lifts the pill away
(opacity/visibility 450ms ease, translate 600ms
cubic-bezier(0.22, 1, 0.36, 1), CSS-measured) and reveals a large
numbered menu (01 About through 07 Contact) beside a product finder:
search field with keyboard hint chip, live result rows (thumbnail
placeholder, name, mono sub-line, arrow sliding in over 450ms
cubic-bezier(0.22, 1, 0.36, 1) with opacity 250ms), an empty state, a
short company note, address block and legal links. Product finder rows
highlight over 250ms ease and thumbnails scale to 1.06 over 500ms
cubic-bezier(0.22, 1, 0.36, 1) (CSS-measured).

## §3 Hero scroll story

A pinned hero sequence (the flow section, several screens tall on
desktop, one screen at rest in no-script/design mode): full-bleed hero
picture placeholder centred (32% horizontal focal point on tablets, a
dedicated mobile crop under 768px), covered at load by a navy veil —
a gradient panel from transparent to #001d7c that slides down off the
picture, translateY to 100% over 1800ms cubic-bezier(0.65, 0, 0.35, 1)
after a 150ms delay, both-mode fill (CDP-measured). The two-line
headline ("Bringing / Care Closer" in fictional copy) rises line by
line from translate 0 110% inside overflow masks: 1400ms
cubic-bezier(0.16, 1, 0.3, 1), first line delay 200ms, second 300ms,
backwards fill (CDP-measured; further masked lines in later sections
stagger delays 100ms to 500ms in 100ms steps at the same 1400ms
duration). A "Learn about us" button with rolling label and wipe fill
sits under the headline. As scrolling continues inside the pin, the
picture story hands over to the ring diagram section; keep the pin
simple in the replica: hero holds for one extra screen while the veil
and headline settle, then releases.

## §4 Ring diagram and connecting statement

Three numbered stations — 01 Research and Development, 02
Manufacturing, 03 Commercialisation — arranged around a ring graphic
(SVG arcs and dots). Arc strokes draw in as the section enters: stroke
transitions 350ms ease, captured 96 times across the page's line and
ring artwork (CDP). Labels fade with the line-span system: emphasised
words at opacity 500ms ease, the remainder ("rest") also 500ms ease,
six and eight events captured respectively. The statement headline
reveals masked line by line ("We connect research, manufacturing and
commercialisation to bring quality medicines within reach" shape, in
fictional wording), with emphasised words in field blue.

## §5 Consumer portfolio carousel

Section head: mono eyebrow "Portfolio · Consumer healthcare", headline
"Quality medicines. Greater access." shape, a counter "01 / 12", and an
Explore button. Twelve fictional product cards in a horizontal carousel
with previous/next controls and a progress bar. Each card: category
eyebrow (for example "Headaches, pain and fever"), product name,
one-line benefit, placeholder pack shot, and mono ingredient/strength
chips (invented actives and strengths such as "Calmexin 500 mg"
shaped placeholders with fictional brand names). Card hover is layered
and CDP-measured: pack image transform 900ms cubic-bezier(0.16, 1, 0.3,
1), shot and hover layers transform 1100ms same easing, hover layer
opacity 600ms same easing; under scroll-linked playback the same
transitions were captured at scaled durations (about 981ms, 841ms and
592ms), so drive them from the same easing family. Invent twelve
products across pain relief, skin, scar care, nasal and similar everyday
categories; no real brand names.

## §6 Figures band

Six figures with drawing rules: fictional counts in the shape of
"5,500+ pharmacies ranged", "180+ hospitals supplied", "80+ active
grocery lines", and yearly tablet/capsule/softgel volumes in the
hundreds of millions, written as counts only. Each figure row has a 1px
rule in rgba(11, 42, 143, 0.14) that scales from scaleX(0) to scaleX(1),
transform-origin left, over 1400ms cubic-bezier(0.16, 1, 0.3, 1), with
stagger delays 0ms, 100ms, 200ms, 300ms, 400ms, 500ms by row
(CSS-measured, matching the CDP headline stagger family). Numbers count
up in tabular mono when the band enters; a short company paragraph
follows (founded year, range size, prescription count — all fictional).

## §7 Prescription catalogue

Section head "Prescription medicines" with a count badge and a note that
the list is for pharmacists and healthcare professionals. A table-like
list of fictional prescription products: product name, active ingredient,
strength, form, pack size, reference-brand placeholder, and two document
buttons — a white "Product information" button and a blue "Consumer
medicine information" button — whose arrow icons nudge down 0.125rem on
hover while the label rolls and fill wipes (shared button system).
Rows expand or highlight on hover with background transitions in the
300ms to 500ms ease family (CSS-measured). End with a trade-orders line
(write to orders@brighthaven.example for trade enquiries in the demo)
and a "View full catalogue" button. Invent eight to ten rows; strengths
and pack sizes are plausible placeholder numbers, clearly fictional
brands.

## §8 Dosage forms and partner wall

A five-step dosage-form showcase with counter "01 / 05": 001 Tablets,
002 Hard capsules, 003 Soft gel capsules, 004 Creams and ointment, 005
Liquids, each with a one-line description and placeholder visual;
step changes crossfade with opacity 500ms to 800ms ease family
(CSS-measured opacity transitions) and the active numeral rolls.
Then the partner wall: headline in the shape of "The partner of choice
for large grocery retailers" (exactly two lines on phones, sized with
min(calc((100vw - 2rem) / 10.4), 3rem) under 768px, CSS-measured), a
grid of fictional retailer wordmark placeholders (invented names, grey
to navy on hover over 400ms), and an "All partners" button with mono
sub-label "Grocery · Pharmacy · Industry".

## §9 Help cards, news, FAQ, closing and footer

Two help cards — "For patients" and "For healthcare professionals" —
with link lists, a safety-reporting line (words only, no number) and a
contact address at safety@brighthaven.example for adverse-event reports
in the demo. The dark variant uses white 22% hairlines. News section:
"Latest news" head, view-all link, carousel of four fictional press
cards (date, category tag, headline, placeholder media scaling to 1.04
on hover; arrows 3.375rem by 2.75rem ice buttons, progress bar below;
phone layout stacks head and controls with cards at 86.5% viewport
width — CSS-measured). FAQ accordion grouped About / Products /
Partnerships / Industry, rows expanding via grid-template-rows 550ms
cubic-bezier(0.65, 0, 0.35, 1) (CSS-measured), answers in fictional
copy, including a clear "seek advice from your pharmacist or doctor"
line. Closing statement repeats the hero headline shape ("Together, we
bring care closer") over navy, then a footer with sitemap columns,
legal links, social placeholders and the fictional Port Ellery address
in words. A desktop-only view transition wipes between pages: old page
holds (1100ms linear), new page clip-path inset(0 0 100% 0) to
inset(0 0 0 0) over 1100ms cubic-bezier(0.45, 0, 0.2, 1), with a 2px
field-blue scan line and glow travelling the viewport height over the
same 1100ms (CSS-measured; not triggered in capture).

## §8A Motion Table

Sources labelled per row: CDP is rendered capture (load, scroll steps,
hover moves, mobile pass), CSS is measured in served stylesheets and
inline style blocks, JS is literals in served scripts. CDP outranks CSS
outranks JS. No live visual browser session was available; untriggered
states are labelled CSS/JS-measured. The site also runs smooth-scroll
and scroll-trigger libraries (JS-measured), so scroll-linked reveals
should feel eased even where individual rows are CSS transitions.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Page load | Hero veil gradient panel, transform | covering → translateY(100%) | 1800ms, delay 150ms, fill both | cubic-bezier(0.65, 0, 0.35, 1) | Once at load | CSS keyframes; free alternative identical | Veil display none | CDP |
| 2 | Page load | Hero headline lines, translate | 0 110% → 0 0 in masks | 1400ms, delays 200ms then 300ms, backwards | cubic-bezier(0.16, 1, 0.3, 1) | Once at load | CSS keyframes; free alternative WAAPI | No animation, text at rest | CDP |
| 3 | Section entry | Masked headline lines, transform | masked → rest | 1400ms, stagger delays 100/200/300/400/500ms | cubic-bezier(0.16, 1, 0.3, 1) family | On entry, once | Scroll-trigger library; free alternative IntersectionObserver + CSS | Instant | CDP |
| 4 | First scroll / back to top | Notice strip transform + visibility; header translate | shown → translateY(calc(-100% - 0.5rem)) hidden; header 2.375rem → 0 | 700ms; visibility delay 700ms on hide | cubic-bezier(0.76, 0, 0.24, 1) | Tied to scroll position at top | CSS transition + class toggle; free alternative identical | Instant (global transition kill) | CDP |
| 5 | Notice hover | "Read notice" opacity | 0.75 → 1 | 200ms | ease | None | CSS transition | Instant | CDP |
| 6 | Nav hover | Nav button opacity; logo background | rest → hover | 300ms; 500ms | ease | None | CSS transition | Instant | CDP |
| 7 | Section entry | Ring/line SVG strokes | undrawn → drawn | 350ms, 96 events captured | ease | On entry | CSS transition on stroke; free alternative stroke-dashoffset keyframes | Drawn instantly | CDP |
| 8 | Section entry | Statement words, opacity (emphasised and rest) | 0 → 1 | 500ms | ease | On entry | CSS transition + observer; free alternative identical | Visible instantly | CDP |
| 9 | Product card hover | Pack / shot / hover layers, transform and opacity | rest → lifted/tilted | 900ms pack; 1100ms shot and hover; opacity 600ms (scroll-scaled captures about 841/981/592ms) | cubic-bezier(0.16, 1, 0.3, 1) | Hover; carousel scroll independent | CSS transitions; free alternative identical | No lift | CDP |
| 10 | Figures band entry | Row rules, transform scaleX | 0 → 1, origin left | 1400ms, stagger 0/100/200/300/400/500ms | cubic-bezier(0.16, 1, 0.3, 1) | On entry, once | CSS transition + in-view class; free alternative identical | Rules drawn | CSS |
| 11 | Menu open | Pill nav opacity/visibility/translate | shown → faded, lifted -0.75rem | opacity/visibility 450ms; translate 600ms | ease; cubic-bezier(0.22, 1, 0.36, 1) | Menu locks scroll | CSS transition; free alternative identical | Instant | CSS-measured, untriggered |
| 12 | Finder row hover | Row background, thumbnail scale, arrow opacity/translateX | rest → highlighted, scale 1.06, arrow in | 250ms; 500ms; 250ms/450ms | ease; cubic-bezier(0.22, 1, 0.36, 1) | Inside menu | CSS transitions | Instant | CSS-measured, untriggered |
| 13 | Button hover (global) | Label roll up, fill wipe from below, icon nudge 0.125rem | rest → rolled/wiped | 400ms to 600ms family (transform 450/500/600ms measured) | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transitions; free alternative identical | Instant label swap | CSS |
| 14 | FAQ toggle | Answer grid-template-rows | 0fr → 1fr | 550ms | cubic-bezier(0.65, 0, 0.35, 1) | None | CSS transition; free alternative max-height | Instant open | CSS-measured, untriggered |
| 15 | Carousel controls | Track transform, progress bar | page → page | 600ms to 1200ms family (transform 700/800/1100/1200ms measured) | cubic-bezier(0.16, 1, 0.3, 1) | Horizontal only | Scroll-snap or transform; free alternative scroll-snap | Instant jump | CSS |
| 16 | News card hover | Media scale / arrow translateX | 1 → 1.04; 0 → 0.375rem | 500ms family | cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transition | No scale | CSS |
| 17 | Page navigation (desktop, hover-capable, 992px+) | View transition clip-path + scan line | inset(0 0 100% 0) → inset(0 0 0 0); line -2px → 100vh | 1100ms; old page hold 1100ms | cubic-bezier(0.45, 0, 0.2, 1); linear hold | Navigation only | View Transitions API; free alternative plain navigation | Animation none | CSS-measured, untriggered |
| 18 | Generic hovers | Colour, background, border, filter, padding shifts | rest → hover | 100ms to 500ms (300/350/450/500ms most common) | ease and cubic-bezier(0.22, 1, 0.36, 1) | None | CSS transitions | Instant (global kill) | CSS |
| 19 | Smooth scrolling | Page scroll easing | native → smoothed | library-driven | library default | Whole page | Smooth-scroll + scroll-trigger libraries (JS-measured: many references); free alternative native scroll with scroll-behavior smooth | Native instant scroll | JS |

JS-measured notes: served scripts reference a scroll-animation library
and its scroll trigger heavily (dozens of references), an
IntersectionObserver in a few places, and requestAnimationFrame for
canvas/WebGL hero enhancement (the picture is plain at load; a WebGL
layer takes over after first mouse move on desktop — in the replica a
subtle parallax on the placeholder is enough, labelled as such). No
video element, mp4/webm reference or iframe exists in the served HTML.
One duration literal of 500 (ms) and one 0.5 (s) were found in scripts,
consistent with the CSS families above. A small spinner keyframe
(800ms linear infinite) exists for loading states and is excluded from
genuine motion.

## Responsive

Breakpoints measured: 992px/991px (root scaling, menu layout, view
transition gate), 768px/767px (hero crop, notice strip, partner
headline two-line sizing, news phone layout), 479px (small phones),
374px (tightest). Mobile capture at 390 by 844: hero headline 48px, no
horizontal overflow, page height about 23530px on desktop capture.
Under 992px the pill nav gives way to the dotted menu button and a
mobile menu panel with grouped links and sub-menus; the product finder
moves into that panel. Carousels become swipeable with a peek of the
next card (news cards 86.5% of viewport width on phones). The
prescription table stacks into cards with document buttons full width.
Figures band becomes two columns, then one. Footer columns stack.

## What does not exist

- No e-commerce: no cart, checkout, prices or buy buttons; products are
  catalogue entries with document links.
- No patient accounts, login, or personal health data anywhere.
- No video hero, autoplay media or audio.
- No blog comments, ratings or reviews.
- No cookie consent wall in the captured render.
- No light/dark theme toggle; navy and white sections are fixed.
- No chat widget or pop-up newsletter capture in the captured render.

## Build

Single self-contained page with local fictional data arrays for
products, prescription rows, partners, news and FAQs. Semantic sections
in order: notice strip, header with pill nav and full menu, hero flow,
ring statement, consumer carousel, figures, prescription catalogue,
dosage forms, partners, help cards, news, FAQ, closing, footer.
Implement masked-line reveals, stroke drawing, rule scaling and count-ups
with IntersectionObserver plus the exact CSS timings tabled; carousels
with scroll-snap and progress bars; menu and FAQ with class toggles.
Placeholder media are labelled panels with aspect-ratio boxes. Keep the
scan-line view transition behind the desktop hover-capable media query
and the reduced-motion kill switch global, exactly as measured. Write
to hello@brighthaven.example for the fictional demo catalogue if a
contact line is needed beyond the section addresses.

## Verify

- Load: veil slides off over 1800ms after 150ms; headline lines rise
  1400ms with 200ms/300ms delays; no layout shift.
- First scroll hides the notice strip and glides the header up over
  700ms cubic-bezier(0.76, 0, 0.24, 1); returning to top reverses it.
- Scrolling triggers masked lines (1400ms, 100ms stagger steps), ring
  strokes (350ms), statement words (500ms) and figure rules (1400ms,
  100ms stagger) exactly once each.
- Product card hover layers run 900/1100/600ms with
  cubic-bezier(0.16, 1, 0.3, 1); carousel counter and progress update.
- Menu opens with pill fade/lift, finder filters locally, FAQ rows
  expand over 550ms cubic-bezier(0.65, 0, 0.35, 1).
- No horizontal overflow at 1920, 1024, 768 and 390 widths; hero
  headline about 48px at 390.
- Reduced motion: no veil, no scan line, transitions instant, all
  content visible at rest.
- No real names, places, retailers or products; no currency symbols; no
  phone numbers; no external requests.
