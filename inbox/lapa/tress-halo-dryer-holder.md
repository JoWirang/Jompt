---
title: TressHalo Hands-Free Dryer Holder
sourceUrl: https://clingr.me/
siteType: Shopping & Retail
author: tole
tags: product landing, hair care, e-commerce, editorial, beauty tech
---

# TressHalo Hands-Free Dryer Holder

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-product beauty-tech landing page from the specification below. Treat
this document as the complete brief: every section, colour, type behaviour,
and motion timing you need is stated here. Where the brief says a value was
not recorded, choose a tasteful default and do not present it as measured.

## Goal

Build a polished, scroll-driven marketing page for **TressHalo**, a fictional
hands-free hair-dryer holder that clips or suction-mounts to a mirror, wall,
door, or tabletop so both hands stay free to comb and style while drying.
The page sells two models — the full-size TressHalo with a rotating clamp
arm and the compact TressHalo Mini — through a long editorial story:
benefits, use cases, how-to steps, construction details with hotspot
callouts, reviews, kit contents, and a partner enquiry block. A persistent
"Buy" action and a full-screen menu are always within reach.

## Rules

- One long scrolling page plus overlay panels (menu, shop chooser, two
  product detail panels, partner form, video panel). No separate routes are
  required beyond in-page anchors.
- All brand names, people, copy, prices, and store names in this brief are
  fictional; use them as written and invent nothing that looks like a real
  company, marketplace, or endorsement.
- Media are labelled placeholder boxes (for example
  `[Photo: woman styling long hair in front of a bathroom mirror]`), never
  hot-linked images. Video areas are labelled placeholder panels with a
  play affordance.
- Do not build a cookie or consent banner of any kind.
- Colours come only from the palette in §1. Do not introduce additional
  hues; use tints and transparency of the listed colours where needed.
- Motion timings come only from §8A. Anything marked "not recorded" gets a
  restrained default, never a fabricated "measured" value.
- Email links use `.example` addresses only, for example
  `hello@tresshalo.example` and `partners@tresshalo.example`.
- The page must remain fully readable with JavaScript disabled: every
  section's text present in the document, overlays reachable as anchored
  panels.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these seven hex values, plus plain white and
black described in words):

- Deep slate-blue `#37384C` — dark section backgrounds, headings on light
  sections, primary buttons, menu background.
- Gray-blue `#656675` — body text and secondary copy on light sections.
- Cool gray `#D4D7DD` — hairline dividers, borders, muted text on dark.
- Pale cool gray `#F3F4F6` — light section backgrounds and card fills.
- Rose-taupe `#BC978C` — warm accent: eyebrow labels, hotspot markers,
  secondary headings on beige, small highlights.
- Warm beige `#EDE5E1` — warm section backgrounds (reviews, shop panels).
- Warm near-black brown `#312C2B` — headings and text on warm/beige
  sections.

Sections alternate cool and warm themes: dark slate-blue blocks with white
headings and cool-gray body text; light blocks with slate-blue headings and
gray-blue body text; beige blocks with warm-brown headings, rose-taupe
accents, and muted warm-gray body text (a tint of the warm brown). Keep
hairlines at roughly half-strength cool gray on light, and faint warm brown
on beige.

Typography, by character only: display headings in an elegant,
high-contrast serif with fine hairlines and a fashion-editorial feel, set
large with tight leading; body copy, labels, and buttons in a clean,
geometric-humanist sans-serif. Headings scale fluidly with viewport width —
the hero headline is very large on desktop (several times body size) and
steps down through tablet and phone sizes; section headings are roughly
two to three times body size; body text sits around 16–18px equivalent
with generous line-height. Small numbered labels ("01", "02") and eyebrow
text use the sans in uppercase or tabular figures with slight letter
spacing. Corner treatment is soft: cards and panels use generously rounded
corners (around 20–30px at desktop scale), pill buttons are fully rounded,
and hotspot markers and icon buttons are circles.

## §2 Header and menu

A slim sticky header rides over the page. Left: the wordmark "TressHalo"
in the serif display face. Right: a pill "Buy" button and a "Menu" button
with a small two-line glyph. On dark sections the header content is white;
over light sections it flips to slate-blue — implement this as a theme
swap driven by the section currently under the header, or simply keep a
translucent blurred backdrop so it reads on both. The "Buy" button scrolls
to the shop-chooser panel (§11). "Menu" opens a full-screen dark
slate-blue overlay listing large serif anchor links — Benefits, How to
use, How to purchase, Reviews, What's in the kit, Become a partner — plus
the support address `hello@tresshalo.example`, a "Buy a TressHalo" pill,
and a close control. Menu links close the overlay and smooth-scroll to
their section.

## §3 Hero

Full-viewport dark slate-blue hero. A large labelled photo placeholder
fills the background or right half: `[Photo: model drying and brushing
long hair, dryer held by a wall-mounted holder]`. Over it, a huge serif
headline: "Beautiful hair? It is easy and wonderful!" Beneath, a subhead
in white sans: "An innovative holder for any hair dryer that frees both
hands, so you can dry and style your hair at the same time." A short
supporting line follows: "For any smooth surface — at home, at the gym,
or on the road, attach TressHalo to a mirror or smooth wall and style
like you are in a salon." A pill "Buy" button sits under the copy. On
load, the background settles in and the headline words rise into place
(see §8A); a small scroll hint may sit at the bottom edge. On mobile the
photo stacks above or behind the copy with the headline stepping down but
staying dominant.

## §4 Benefits

A light section presenting three numbered benefit stories as a
scroll-stepped sequence with a counter reading "01 / 03", "02 / 03",
"03 / 03". Each step pairs a tall labelled photo placeholder with a serif
heading and two short paragraphs:

1. "Dry, comb and style — all at the same time!" — hair no longer needs
   pre-drying before styling; gather a strand with one hand, comb with
   the other, straighten or curl while drying.
2. "Ten minutes instead of forty" — hands free of the dryer means better
   control than a salon stylist; styling becomes a quick daily ritual
   instead of a rare, lengthy chore.
3. "Healthy, shiny, beautiful hair" — the holder keeps the dryer at a
   safe distance where airflow stays gentle, so hair dries without
   scorching and keeps its natural shine.

On desktop the photo panel stays pinned while the text steps change, or
the three steps cross-fade in place as the visitor scrolls; on mobile
they become a simple stacked sequence (a mobile-only stacked variant of
this section is acceptable and matches the reference behaviour). Text
reveals word by word as each step activates (§8A).

## §5 A stylist everywhere with you

Dark slate-blue section. Serif heading "A stylist everywhere with you"
and an intro paragraph: lightweight, compact, and quick to mount, the
holder travels anywhere and works in any setting. Three cards follow,
each with a labelled photo placeholder, a serif title, and two or three
lines of copy:

- "At home" — mount it in the bathroom or bedroom and make salon hair
  part of the morning routine before work or a night out.
- "At the spa or gym" — carry it in a gym bag and leave with finished
  hair after a workout or treatment.
- "On the move" — compact enough for a suitcase, so holiday photos get
  salon styling too.

Cards sit in a three-column row on desktop, stacking on mobile, with soft
rounded corners and a gentle rise-and-fade as they enter the viewport.

## §6 Easy beauty editorial

A warm beige editorial interlude. A giant serif marquee line repeats
"Easy beauty" across the width, drifting slowly sideways in a loop
(timing not recorded — keep it slow and seamless, pausing for
reduced-motion preferences). Below, three short essays in columns or
stacked rows, each with a small heading and a paragraph:

- "Without high temperatures" — irons and curling wands drive out natural
  oils and leave hair brittle; gentle warm airflow preserves shine,
  resilience, and volume.
- "Safe distance" — free hands can feel where hair is still damp, so no
  section is over-dried.
- "Attention and affection" — healthy-looking hair changes how people
  respond to you, and it should not be saved for special occasions.

A closing pair of paragraphs, "Care for what matters", explains that the
product grew out of research into daily hair-care frustrations: ease of
use, hair health, and saved time guided the design. Keep this section
quiet and text-led, with one labelled lifestyle photo placeholder.

## §7 How to use

Light section, heading "Using a TressHalo is easy". Two switchable
instruction sets — a toggle or tab pair labelled "TressHalo Mini" and
"TressHalo" — each showing numbered steps beside a labelled product
photo placeholder with two small annotation chips ("Suction cup",
"'Crab' clamp"):

Mini, four steps: 1. Take the TressHalo Mini. 2. Attach the holder to a
smooth surface. 3. Insert and secure the hair dryer. 4. Ready!

Full size, five steps: 1. Take the TressHalo from its case. 2. Attach
the holder to any convenient surface. 3. Unfold the arm. 4. Insert and
secure the hair dryer. 5. Ready!

Steps highlight in sequence as the visitor scrolls or taps through; the
active step is full-strength while upcoming steps are muted. Switching
tabs swaps the step list and photo with a soft fade.

## §8 Two touches mounting

A split section, heading "Set up any hair dryer in two touches", with a
paragraph explaining that ergonomic silicone straps grip any dryer firmly
and suit every button layout. Two large cards compare mounting styles,
each with a labelled photo placeholder, serif title, and copy:

- "On the mirror or wall" — suction cups grip glass and smooth surfaces,
  then release without leaving marks.
- "On a table or door" — a screw-on rubberised 'crab' clamp grips
  countertops and cupboard doors without scratching; simple enough for a
  child to operate.

Hovering or focusing a card lifts its icon chip and deepens its shadow
slightly (timing in §8A).

## §9 Video invitation

A full-height dark section built around a labelled video placeholder
panel: `[Video: sixty-second demonstration of mounting, drying, and
styling]`, with a circular play button at its centre. Above or below it,
a serif line: "Find out what makes a TressHalo better", acting as the
button that opens the video panel. The panel carries a soft bottom
gradient shadow so overlaid controls stay legible. No autoplay with
sound; playback starts only on explicit tap, and a muted, looping,
silent preview behind the play button is acceptable.

## §10 Quality in the details

Light cool-gray section, heading "The quality comes from the details".
A large labelled product photo placeholder carries numbered circular
hotspot markers; selecting a marker (or its matching list item) opens a
small specification card beside the photo. Two model variants share the
layout:

Full size, five details: 1. Straps — silicone, released in one move.
2. ABS plastic — lightweight, durable, smooth to the touch, moulded to a
fine finish. 3. 'Crab' clamp — rubberised contact surface leaves no
marks. 4. Suction cups — tested with heavy professional metal dryers
over a kilogram. 5. Foldable — arm extends so the dryer sits above the
head, or locks horizontally.

Mini, three details: 1. Straps — fasten the dryer securely. 2. Thumb
screw — sets any tilt angle. 3. Suction cup — secure attachment for any
dryer.

Specification cards fade and rise in when opened and dismiss quickly
(§8A). On mobile the list stacks under the photo and cards become inline
expandable rows.

## §11 Many options, how to buy, choose your model

Three related blocks:

**One TressHalo, many options** (dark section): three cards with photo
placeholders — "Dries pets easily and quickly" (one hand for the pet,
one for the brush), "Save time getting children ready" (school mornings
and post-sport tidy-ups in minutes), and "Style your hair with one
hand" (full styling control for anyone who can use only one hand).

**How to buy** (light, image-led): three numbered steps — 1. Choose a
store. 2. Order your TressHalo. 3. Enjoy drying and brushing at the
same time. A "Select" pill opens the shop chooser.

**Choose your TressHalo** (beige): two product cards. The full-size card:
"Powerful, functional, attractive", dimensions 80 × 40 cm, weight 300 g,
mounting by suction cup with optional 'crab' clamp, rotating mechanism,
marked "Coming soon", with a "Read more" link. The Mini card: "A compact
solution for a mobile lifestyle", dimensions 60 × 35 cm, weight 220 g,
suction-cup mounting, fixed mechanism, price **$39**, "Read more" link.
Each "Read more" opens a detail panel repeating the description, spec
list, and box contents, with a buy pill on the Mini panel. The shop
chooser panel lists three fictional stores — "TressHalo Store",
"Northwind Beauty", and "GlowMart" — each a row linking to
`https://shop.tresshalo.example/` style `.example` addresses.

## §12 Reviews and kit

Warm beige section, heading "Reviews". Three review cards, each with a
small circular portrait placeholder, a fictional name, and a short quote:
Maya Lindqvist (a month of use; fifteen minutes from bathroom to door),
Priya Nair (wall-mounted dryer, both hands free, neater finish), and
Sofia Marchetti (secure grip, highly recommended). Beside or below the
reviews, "The kit includes:" lists five items with small check or dot
markers: the holder, a carry case, an instruction booklet, a removable
'crab' clamp, and a warranty certificate. Cards use white or pale fills
with rounded corners on the beige ground.

## §13 Partner and footer

Dark slate-blue closing section, heading "Become a partner". Copy invites
distributors and retailers to write in about bulk orders and worldwide
delivery, ending with a "Write to us" pill that opens a partner form
panel (name, country select, email, message, consent checkbox, submit).
The public contact shown is `partners@tresshalo.example`. The footer
carries the wordmark, "© TressHalo 2026", and quiet links: Privacy
policy, Personal data processing consent, and the support address
`hello@tresshalo.example`. Footer links are placeholders (`#` anchors or
`.example` addresses) — no real destinations.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero background | Slides/settles into place from above | 1375 ms | cubic-bezier(.55,0,.1,1) | rendered + measured CSS |
| Page load | Header | Slides down into place | 1375 ms | cubic-bezier(.55,0,.1,1) | rendered + measured CSS |
| Page load | Hero headline words | Rise into place, word by word | 1200 ms | cubic-bezier(.3,.84,.24,1) | rendered + measured CSS |
| Scroll into view | Section titles | Words rise and fade | 1400 ms | cubic-bezier(.25,.74,.22,.99) transform, cubic-bezier(.29,.73,.45,1) opacity | measured CSS |
| Scroll into view | Body text blocks | Words rise and fade | 1000 ms | cubic-bezier(.25,.74,.22,.99) transform, cubic-bezier(.29,.73,.45,1) opacity | measured CSS |
| Scroll into view | Cards and media (slide-in) | Rise and fade | 1000 ms | cubic-bezier(.25,.74,.22,.99) / cubic-bezier(.29,.73,.45,1) | measured CSS |
| Scroll into view | Large media (slide-in alt) | Slower rise and fade | 1400 ms | cubic-bezier(.25,.74,.22,.99) / cubic-bezier(.29,.73,.45,1) | measured CSS |
| Hover / press | Pill buttons | Gentle scale pulse | 300 ms | linear | measured CSS |
| Hover | Underlined links | Underline sweeps in | 250 ms | ease | measured CSS |
| Hotspot select | Specification card | Fades in, backdrop panel sweeps | 1000 ms | cubic-bezier(.55,0,.1,1) opacity, cubic-bezier(.25,.74,.22,.99) panel | measured CSS |
| Hotspot deselect | Specification card | Quick fade out | 200 ms | cubic-bezier(.55,0,.1,1) | measured CSS |
| Hover | Mounting card icon chip | Fades/lifts | 200 ms | ease | measured CSS |
| Page load | Hero lower panel and video link | Slide up into place | 1200 ms | cubic-bezier(.3,.84,.24,1) | rendered |
| Hover | Elliptical button outline | Stroke draws around the pill | 560 ms | not recorded | rendered |
| Hover / theme change | Menu button | Colour cross-fades | 400 ms | not recorded | rendered |
| Scroll | Benefits divider line | Fades out as steps advance | 400 ms | not recorded | rendered |
| Scroll (mobile) | Floating Buy button | Slides in and fades in; fades out near purchase sections | 1000 ms in, 400 ms out | not recorded | rendered |
| Scroll | "Easy beauty" marquee | Slow sideways loop | not recorded | linear (assumed) | live impression only |
| Scroll | Benefits step change | Cross-fade between steps | not recorded | not recorded | not observed |
| Menu / panel open | Overlays | Fade/slide in | not recorded | not recorded | not observed |
| Tab switch | How-to-use steps | Soft fade swap | not recorded | not recorded | not observed |

Rendered observation confirmed the intro sequence (hero background and
header settling over 1375 ms, headline and lower hero panel rising over
1200 ms), button outline drawing on hover, and the mobile floating Buy
button sliding in on scroll. The desktop rendered pass stayed within the
pinned intro viewport, so deeper desktop scroll reveals rest on the
measured stylesheet values above; the mobile pass traversed the full page
height. Loader, spinner, and consent-related transitions were excluded
from this evidence and are not to be rebuilt.

Respect `prefers-reduced-motion`: disable the marquee drift, word-rise
reveals, and pulses, showing final states immediately.

## Responsive

Breakpoints measured in the stylesheet cluster around 568px, 980px,
1200px, 1440px, and 1920px. Treat roughly 980px as the main
desktop/mobile divide: below it, multi-column card rows stack, the
benefits sequence becomes a stacked list, hotspot cards become inline
rows, and the header keeps only wordmark, Buy, and Menu. Around 568px
and below, type steps down again and padding tightens. Above 1440px and
1920px, type and spacing scale up fluidly rather than leaving the layout
stranded at desktop size. Tablet behaviour between 980px and 1200px is
breakpoint-inferred (two-column cards, reduced headline size) rather
than directly observed. Touch targets stay at least 44px; hotspot
markers remain tappable circles on small screens.

## What does not exist

- No cookie or consent banner, and no consent-gated content.
- No account system, login, cart, or checkout — buying hands off to
  external store links.
- No blog, news, or article pages; the page is the whole site story.
- No search, filters, or product catalogue beyond the two models.
- No live chat, comments, or user-generated content; reviews are static.
- No pricing table or subscription; one model is priced, the other is
  "coming soon".
- No language switcher in the rebuilt page chrome (single English page).
- No autoplay sound, pop-ups on load, or exit-intent overlays.

## Build

Build as a single page with semantic sections in the order above, anchor
ids for Benefits, How to use, How to purchase, Reviews, What's in the
kit, and Become a partner. Implement overlays (menu, shop chooser, two
product panels, partner form, video) as accessible dialogs with focus
trapping, Escape to close, and labelled close buttons. Word-rise reveals:
split headings and marked paragraphs into word spans on the client only,
so no-JS and screen-reader text stay intact; trigger reveals once when
elements enter the viewport. The benefits sequence may use a pinned
panel with scroll-stepped cross-fades on desktop and a plain stack on
mobile. Hotspots are real buttons with `aria-expanded`, and only one
specification card is open at a time. All placeholder media are boxes
with descriptive labels and fixed aspect ratios so layout never shifts.
Keep the seven palette colours as design tokens with cool, warm, and dark
theme scopes per section.

## Verify

- Header Buy and Menu work from every section; menu anchors land on the
  right sections and the overlay closes.
- Hero headline, subhead, and Buy pill are visible without scrolling on
  desktop and mobile sizes; no horizontal overflow at 390px width.
- Benefits counter reads 01/03 → 03/03 (or all three steps stack on
  mobile) and every step's text is present with JavaScript off.
- How-to-use tabs swap between four Mini steps and five full-size steps.
- Every hotspot opens exactly one specification card; counts are five
  (full size) and three (Mini); cards dismiss on re-tap and Escape.
- Product cards show 80 × 40 cm / 300 g / coming soon and 60 × 35 cm /
  220 g / $39; shop chooser lists three fictional stores with `.example`
  links only.
- Reviews show three fictional names; kit list has five items; partner
  form opens and validates required fields.
- Motion matches §8A timings; reduced-motion disables marquee and
  reveals; no consent banner appears anywhere.
- Only the seven palette hex values (plus white/black) appear in the
  built styles; no real brand, store, or person names anywhere.
