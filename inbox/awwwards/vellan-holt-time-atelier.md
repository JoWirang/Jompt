---
title: Vellan and Holt Time Atelier
sourceUrl: https://urbanjurgensen.com/
siteType: Landing Page
author: tole
tags: luxury watches, heritage, editorial, carousel, burgundy
---

# Vellan and Holt Time Atelier

## Role

You are a front-end builder recreating, as a single self-contained page, the
feel of a centuries-old independent watch atelier's homepage: a ceremonial
opening gate, a quiet editorial hero, three hero timepieces presented one at a
time, a looping carousel of cultural profiles, a three-chapter history, and a
private inquiry desk. Every brand, person, place, product name and sentence in
this specification is fictional and must stay fictional in the build. Match
the structure, rhythm, palette, type character and measured motion described
below; do not copy any real house's name, copy, photography or product codes.

## Goal

Build one long, calm, image-led landing page for "Vellan & Holt", a fictional
watch atelier founded in 1774 in the fictional harbour town of Brindleford.
The page should feel like opening a lacquered box: a deep burgundy gate that
lifts away, then warm ivory paper, near-black ink, enormous serif headlines
set one word per line, and full-bleed labelled placeholder imagery for dials,
hands, movements and portraits. There is no shop, no price and no basket;
the only conversion is a private inquiry form and a newsletter sign-up.

## Rules

- One page, sections in the order given. No routing, no checkout, no prices.
- All imagery is a labelled placeholder box (a bordered, tinted rectangle
  carrying a short caption such as "Placeholder — macro dial, silvered
  guilloche"). Never hotlink photographs and never draw a real logo.
- Fictional content only: the atelier, its three references (VH-1, VH-2,
  VH-3), every profiled person, every date and every place named below.
- Contact addresses use the `.example` suffix only, for example
  hello@vellan-holt.example. Social links point to `#` placeholders.
- Do not build any cookie banner, consent bar, marketing pop-up, age gate
  other than the ceremonial opening gate in §2, chat widget or sticky
  discount ribbon. None of those belong in the replica.
- Motion must follow §8A exactly where a duration is measured. Where the
  table says "not recorded", use a restrained fade or no motion at all
  rather than inventing a timing.
- Respect `prefers-reduced-motion`: the gate opens instantly, carousels do
  not auto-advance, and reveal motion collapses to opacity only.
- Keep the page usable with the keyboard: the gate's Enter control, the menu
  button, carousel arrows and every form field are reachable and visibly
  focused.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as flat fields rather than
gradients:

- Deep burgundy `#600b1a` — the opening gate field, large chapter panels and
  the occasional full-bleed interlude behind a watch.
- Near-black ink `#0e0e0e` — body text, rules, button borders, footer field.
- Warm ivory paper `#f9f5ef` — the default page background.
- Pure white `#fff` — text on burgundy and on photography placeholders,
  button fills on dark panels.
- Warm mid grey `#7d7b78` — captions, secondary labels, disabled states.
- Pale stone `#c7c4bf` — hairlines, placeholder borders, quiet dividers.
- Soft bone `#e0dcd7` — alternating section wash and placeholder fill.

Type character, described rather than named: display lines use an elegant,
high-contrast old-style serif with fine hairlines and generous line spacing,
set very large, often lowercase for the hero slogan and uppercase with wide
letter-spacing for chapter titles. Interface text — navigation, buttons,
form labels, captions — uses a neutral humanist sans at small sizes,
frequently uppercase with tracked-out spacing for labels such as DISCOVER.
A monospaced face may appear only for tiny technical annotations such as
reference codes and movement numbers. Numerals in headlines are old-style
and unhurried; nothing on the page is bold for emphasis — scale and space
do the emphasising.

Layout grammar: a twelve-column-feeling grid with wide outer margins, text
blocks occupying narrow columns against oversized imagery, hairline rules
separating chapters, and section labels pinned to the top-left of each
chapter in small tracked capitals. Vertical rhythm is slow: each major
chapter is close to a full viewport tall on desktop.

## §2 Opening gate

On first arrival the whole viewport is a flat burgundy `#600b1a` field. The
page content behind it is hidden and inert. Centred low in the field, above
generous empty space, sits a single small serif button labelled "Enter" in
white, with no border and no background. A faint centred wordmark
placeholder — the fictional name VELLAN & HOLT in tracked serif capitals —
may sit in the upper third; keep it quiet. Nothing else competes: no menu,
no footer, no legal line.

Activating Enter lifts the gate: the burgundy panel translates upward off
the top of the viewport over 700 ms with the easing
cubic-bezier(0.33, 1, 0.68, 1), while the page content beneath settles with
its own 1000 ms translate on the same easing, so the hero arrives slightly
after the gate has gone. The gate does not return during the session.
Keyboard focus moves to the hero heading after the gate lifts. With reduced
motion, the gate simply disappears.

## §3 Header and full-screen menu

A fixed header rides above everything once the gate opens. It is transparent
and uses a blend mode so its white contents invert against ivory paper,
burgundy panels and imagery alike. Left: a two-line menu button, two short
horizontal strokes stacked with a small gap. Centre: the fictional wordmark
placeholder. Right: nothing on desktop beyond the wordmark's balance, or a
quiet "Contact" text link; keep it minimal.

Opening the menu slides a full-viewport overlay down over 1000 ms with
cubic-bezier(0.16, 1.08, 0.38, 0.98). The two menu strokes rotate into an X
over 700 ms on the same easing. Inside the overlay, top to bottom:

- Primary links in large serif: Home, Watches, The Atelier, Articles,
  History, Contact.
- A row of three reference cards — VH-1, VH-2, VH-3 — each a small labelled
  placeholder thumbnail with the reference code and a "Discover More" label.
- The slogan stacked one word per line in uppercase serif: TIME / KEPT /
  AND / SPENT / BEAUTIFULLY. This slogan is fictional copy for this replica.
- A quiet footer row inside the menu: Contact, Instagram (a `#` link), and
  "Sign Up for our Newsletter", which opens the newsletter panel in §10.
- A legal row: © 2026 Vellan & Holt, Privacy Policy, Terms & Conditions,
  Cookie Policy — plain text links to `#`, with no banner attached.

Closing reverses the overlay translate over 1000 ms and the icon strokes
rotate back; a 500 ms variant of the icon transition was also observed, so
either the 700 ms opening or a 500 ms closing is faithful.

## §4 Hero

The hero opens on ivory. The headline is the slogan again, this time in
lowercase serif, one word per line, very large, left-aligned in a narrow
column: "time / kept / and / spent / beautifully". Beside or beneath it, a
short paragraph in the fictional voice: "Vellan & Holt has been keeping
time beautifully for over 250 years, because how we keep time inspires how
we spend it. This is the Brindleford spirit — taking joy seriously, and
finding delight in the details." A full-bleed labelled placeholder follows:
"Placeholder — harbour light over the atelier roof, dawn". The hero is
mostly space and type; do not add badges, ratings, prices or calls to action
beyond a small scroll hint if desired. Any entrance reveal beyond the gate
settle in §2 is not recorded, so keep hero elements static after arrival or
fade them without a claimed timing.

## §5 First reference — the anniversary watch

Chapter label: VH-1. A tall placeholder portrait of the watch on a burgundy
or bone field, then the stacked uppercase serif title: THE / 250TH /
ANNIVERSARY / WATCH. Beneath, an italic-feeling serif subtitle, "A Bridge
Across Time", a two-sentence fictional description of a hand-finished
movement, a bridge-shaped balance cock and a silvered dial, and a bordered
DISCOVER button (transparent fill, ink border, tracked uppercase sans).
Button borders and label colour shift on hover over 300 ms with
cubic-bezier(0.26, 1.04, 0.54, 1); the pressed/hover border response can
tighten to 100 ms with cubic-bezier(0.16, 1.08, 0.38, 0.98).

Immediately after, a slimmer interlude chapter labelled "The Atelier": one
wide placeholder of benches and loupes, the line "DISCOVER OUR ATELIER" as a
text link with a hairline underline, and a single sentence about forty
watchmakers under one roof. Keep it to half a viewport.

## §6 Second reference — the three-hand watch

Chapter label: VH-2, mirrored against §5 so the imagery sits on the opposite
side. Stacked title: THE / THREE-HAND / WATCH WITH / DOUBLE WHEEL / NATURAL
ESCAPEMENT. Subtitle: "Beauty and Philosophy Come Together". Copy explains,
in fictional terms, two escape wheels sharing the work of impulse, a
hand-polished steel case and a lacquered dial in deep green-black described
in words only. DISCOVER button as before. A macro placeholder of the
escapement sits close to the text column, captioned "Placeholder — twin
escape wheels, hand-polished".

## §7 Articles — profiles carousel

Chapter label: Articles. A horizontal carousel of ten fictional profile
cards, duplicated once so the loop feels endless, with tall arrow buttons on
the left and right edges (simple chevron or arrow glyphs, roughly 57 px
tall). Each card: a portrait placeholder, the person's fictional name in
small tracked capitals, a stacked uppercase serif headline, two lines of
standfirst, and a "Discover" text link. The ten fictional profiles:

1. Mara Ellingsen — USING / LIGHT / TO / KEEP TIME — a glass artist who
   builds sundials for northern harbours.
2. Theo Marchetti — DANCING / THROUGH / TIME — a principal dancer on rhythm
   learned from a metronome.
3. June Okafor — SHAPING TIME / THROUGH / CLAY — a ceramicist whose kiln
   firings are timed by ear.
4. Silas Brandt — KEEPING / TIME / IN / MUSIC — a young songwriter recording
   to a ticking room clock.
5. Ingrid Voss — "TIME / IS / OUR / INVENTION" — an actor reflecting on
   waiting rooms and premieres.
6. Rafael Duarte — THROUGH / STILLNESS / AND / SYMBOLS — a painter with a
   dawn ritual and a pocket watch.
7. Ada Lindqvist — A / VOICE / SHAPED / BY / TIME — a soul singer from a
   fictional river town.
8. Henry Calloway — THE / POETRY / OF / THE / EVERYDAY — a printmaker
   numbering each edition by hand.
9. Priya Nair — ON LEARNING, / AGAIN / AND / AGAIN — a filmmaker returning
   to the same street each year.
10. Tomas Reiner — BUILDING / THROUGH / COMMUNITY — an architect raising
    clock towers with local stone.

Slide-change duration and any auto-advance interval are not recorded; move
one card per arrow press with a plain transform and no claimed timing, and
do not auto-play. Cards must not be links to real publications.

## §8 Third reference — the perpetual calendar

Chapter label: VH-3. The longest stacked title on the page: THE / DOUBLE /
WHEEL / NATURAL ESCAPEMENT / PERPETUAL CALENDAR / INSTANTANEOUS /
MOONPHASE. Subtitle: "Complexity and Elegance Align". Fictional copy covers
a calendar that needs no correction until 2100, a moonphase disc advancing
in a single jump at midnight, and a hand-guilloched dial. DISCOVER button as
before, beside the largest placeholder on the page, captioned "Placeholder
— perpetual calendar dial, moonphase aperture".

## §9 History — three chapters

Chapter label: History. Headline stacked: A / TALE / AS / OLD / AS / TIME,
with a "Discover Our Story" text link. Below, a carousel or stacked sequence
of three era panels, each with a placeholder image, a stacked uppercase
title, a short fictional paragraph and the same "Discover Our Story" link;
the sequence may repeat once for looping, as in §7:

1. VELLAN & HOLT: THE FOUNDING ERA — from founder Anders Vellan to his
   granddaughter Clara Holt, generations of one family carrying Brindleford
   watchmaking to royal courts and observatories.
2. THE MARLOWE AND FENN ERA — in the late twentieth century, fictional
   watchmaker Elias Marlowe and patron Ruth Fenn revive hand-finishing,
   restraint and slow engineering.
3. VELLAN & HOLT: THE NEXT CHAPTER — today, under fictional stewardship of
   the Arenhold family, the atelier reimagines its codes for a modern era:
   craft, beauty, complication, excellence and joy.

Era-panel slide timing is not recorded; reuse the plain carousel behaviour
from §7.

## §10 Contact, inquiry form and newsletter

Chapter label: Contact. Three quiet columns of addresses, all fictional:
General — hello@vellan-holt.example; Press — press@vellan-holt.example;
Careers — careers@vellan-holt.example. Then the stacked invitation "WE
WOULD BE DELIGHTED / TO HEAR FROM YOU." and a form:

- Two inquiry-type choices: Watch Inquiry / Service Inquiry.
- "Model of Interest" radio group marked required: VH-1, VH-2, VH-3,
  Multiple, Undecided. Radio labels use the 300 ms border/colour shift from
  §8A when selected or hovered.
- Name, email and message fields with hairline underlines instead of boxes.
- A note "* Required fields" and a bordered "Send Inquiry" button. Submitting
  shows a plain thank-you line in place; nothing is sent anywhere.

The newsletter sign-up is a panel sliding in from the right over 1000 ms
with cubic-bezier(0.16, 1.08, 0.38, 0.98), over a dimming scrim fading in
over 1000 ms with cubic-bezier(0.26, 1.04, 0.54, 1). It carries the label
NEWSLETTER, the line "Sign Up for our Newsletter", one email field and a
submit button, plus a close control. It opens only from the explicit
newsletter links in the menu and footer — never on a timer, never on exit
intent, and it is not a marketing pop-up.

## §11 Footer

The footer repeats the menu's quiet furniture on an ink or ivory field: the
three reference links VH-1 / VH-2 / VH-3 each with "Discover More", the
stacked slogan TIME / KEPT / AND / SPENT / BEAUTIFULLY, then Contact,
Instagram (`#`) and "Sign Up for our Newsletter" links, and finally the
legal row: © 2026 Vellan & Holt, Privacy Policy, Terms & Conditions, Cookie
Policy as plain `#` links. No banner, badge or payment marks.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Loader spinners and consent artefacts are excluded
from this table and from the build. Anything not observed is "not recorded"
and must not be given an invented millisecond value.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Enter activated | Burgundy opening gate | Translates up off viewport | 700 ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Enter activated | Page content beneath gate | Translate settle into place | 1000 ms | cubic-bezier(0.33, 1, 0.68, 1) |
| Menu button | Full-screen nav overlay | Translates into view / away | 1000 ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Menu button | Two icon strokes | Rotate and translate into an X, and back | 700 ms (500 ms closing variant also observed) | cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Hover / focus | Buttons and radio labels | Border colour and text colour shift | 300 ms | cubic-bezier(0.26, 1.04, 0.54, 1) |
| Hover (tightened) | Bordered buttons | Border colour response | 100 ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| State change | Small icon buttons | Opacity shift | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll (small screens) | Header bar | Text/background colour shift | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Newsletter opened | Slide-in form panel | Translates in from the right | 1000 ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) |
| Newsletter opened | Dimming scrim behind panel | Opacity fade in | 1000 ms | cubic-bezier(0.26, 1.04, 0.54, 1) |
| Stylesheet only | Unspecified fading elements | Opacity transition | 350 ms | ease-out |
| Stylesheet only | Unspecified fading elements | Opacity transition | 400 ms | not recorded |
| Arrow press | Articles / watch / history carousels | Slide change | not recorded | not recorded |
| Scroll into view | Chapter headlines and imagery | Reveal | not recorded | not recorded |
| Hover | Placeholder imagery | Zoom or parallax | not recorded | not recorded |
| Page transition | Between pages | View-transition fade | not recorded | not recorded |

## Responsive

Desktop composition was verified at a wide viewport and the small-screen
composition at a narrow phone viewport; both rendered the full chapter
sequence, gate, menu, carousels and forms. On small screens: the slogan and
chapter titles remain one word per line but scale down; imagery stacks above
its text column; the three menu reference cards stack vertically; carousel
arrows shrink to the screen edges and cards take most of the width; the
contact columns stack; the newsletter panel takes the full width; the
header gains a colour transition (300 ms, §8A) as it passes over panels.
Breakpoints in the measured stylesheet cluster around 40, 48, 64, 80 and 96
rem, with a wide-screen step near 1680 px — use equivalent steps rather than
a single mobile switch. Exact per-breakpoint column counts beyond the two
verified viewports are not recorded, so keep intermediate widths fluid
rather than claiming a specific grid.

## What does not exist

No shop, basket, prices, stock indicators or "add to cart". No search. No
account or login. No cookie or consent banner, no marketing pop-up, no
chat widget, no exit-intent offer. No real brand name, real reference
codes, real people, real photography or real social accounts. No blog index
beyond the articles carousel, no video player, no map, no store locator, no
language switcher, and no footer payment or award badges. If a component is
not described above, leave it out.

## Build

Build a single page with semantic landmarks: header with the menu button and
wordmark, a nav overlay, main containing the hero and chapters in order
(§4–§10), and the footer. Implement the gate as a fixed burgundy layer that
removes itself after the 700 ms lift and is skipped on repeat views within
the session. Carousels are simple transform-based tracks with arrow buttons
and duplicated card sets for looping; they must work without auto-play.
Forms are front-end only with inline confirmation text. Use the seven
palette values from §1 and no others, the serif/sans/mono character split,
labelled placeholder boxes for every image, and the exact measured timings
in §8A. Keep all copy fictional as written here.

## Verify

Check, in order: the gate fills the first viewport in burgundy with only an
Enter control and lifts in 700 ms; the menu overlay and icon animate at
1000 ms and 700 ms with the stated easings; the slogan appears in the menu,
hero and footer; VH-1, VH-2 and VH-3 chapters appear in order with stacked
titles and DISCOVER buttons; the articles carousel holds ten fictional
profiles, duplicated for looping, with working arrows; the history holds
three fictional eras; the inquiry form offers both inquiry types and all
five model choices; the newsletter panel slides in only when summoned; no
prices, banner, pop-up or real names appear anywhere; the palette uses at
most the seven listed values; and the page remains fully usable at a narrow
phone width and with reduced motion enabled.
