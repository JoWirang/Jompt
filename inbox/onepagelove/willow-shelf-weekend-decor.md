---
title: Willow Shelf Weekend Decor
sourceUrl: https://picnic.design/
siteType: Editorial & Magazine
author: tole
tags: home decor, handmade, beginner guides, faq, editorial
---

# Willow Shelf Weekend Decor

## Role

You are a front-end builder recreating a single-page editorial home-decor
guide site for a fictional publication called Willow Shelf. Build one
complete, self-contained page that a beginner can read top to bottom in a
few minutes: a header with a small logo mark and three topic links, a bold
blue hero, a three-card project overview, two alternating image-and-text
explainers, a dark frequently-asked-questions band with expandable answers,
and a centred footer. Every brand name, headline, paragraph, question, and
link label in your build must be the fictional copy supplied in this
specification. Do not copy any real publication name, logo, photograph, or
outbound link from anywhere else.

## Goal

The page should feel like a friendly weekend magazine for people who want a
room to feel personal without spending much. A visitor should understand,
within the first screen, that the site teaches small handmade projects; by
the middle, what kinds of projects exist and why making beats buying; and
by the end, exactly how to start today and where the common worries are
answered. The layout is a calm vertical read with generous white space,
deep-blue angled shapes behind the hero, square project photographs,
rounded explainer photographs, and a dark blue question band that clearly
marks the final section before the footer.

## Rules

- Build exactly one page. No routing, no article pages, no search, no
  account system, no checkout, and no comment area.
- Use only the fictional copy in this specification. Invent nothing that
  names a real business, person, product, or place.
- Media are labelled placeholder boxes, never external images. Each box
  states what photograph belongs there, in small centred text.
- Contact-style links, if any are needed, use `.example` addresses only,
  for example `hello@willowshelf.example`. Never use a real-looking domain.
- Do not add a cookie banner, consent bar, newsletter pop-up, chat widget,
  age gate, or promotional link list. None of those belong in this build.
- Motion must follow the motion table in section 8A exactly. Where a
  duration is marked "not recorded", do not invent one; either omit the
  effect or use an instant state change.
- Keep the page readable with motion disabled and with keyboard navigation.
  Expandable questions must work by keyboard and announce their state.
- The three header topic links point to in-page anchors for the relevant
  sections, not to external pages.

# Replica Specification

## §1 Palette and type

Use at most these seven measured colours, and no others:

- Deep navy `#143B7D` — primary brand colour: hero shapes, footer ground,
  question-band ground, link hover colour, scroll-to-top button.
- Mid blue `#235DC4` — secondary brand colour: the lighter half of the
  hero gradient shapes and small accents.
- Warm orange `#E5781A` — sparing accent: header link hover text, small
  markers, and hover states on footer links.
- Near-black `#1A1A1A` — headings and body text on light grounds.
- White `#FFFFFF` — page ground, hero text, question-band text, footer
  text, and card grounds.
- Pale blue wash `#EBF3FF` — very light section tint behind alternating
  explainer rows if a tint is needed.
- Pale blue-grey `#F5FAFD` — the lightest tint, for card borders and
  placeholder-box fills.

The hero and footer use a diagonal blend from the mid blue into the deep
navy; keep that blend inside the two blues above rather than adding new
stops. Text on the blue grounds is always white. Orange is an accent only;
never set body copy in orange and never use it as a large background.

Type is a geometric, rounded-feeling humanist sans for headings and a
clean neutral sans for body text. Headings are semibold to extrabold,
tightly leaded, and sentence-case rather than all-caps. Body copy is
regular weight, left-aligned except where a section explicitly centres it,
with comfortable line-height around 1.6. Measured size steps to follow:
small labels and footer legal text about 13px; secondary body and question
answers about 14px; standard body about 15–16px; the site wordmark about
24px at medium weight; section headings about 24–26px, with the question
heading extrabold at about 26px; the hero headline is the largest text on
the page, fluid between roughly 36px on small screens and a much larger
display size on wide screens. Card titles sit between body and section
headings. Do not use a serif anywhere, and do not load a display or
handwritten face; the friendliness comes from colour, spacing, and copy,
not from decorative type.

Corners are mostly square to gently rounded. Project-card photographs are
square-cornered. Explainer and question-band photographs use a 10px
radius. Small interactive elements use about a 5–6px radius, pill-shaped
hover treatments on header links use a larger radius around 20px, and the
scroll-to-top button is a full circle. Shadows are soft and rare: cards
may carry a very light diffuse shadow that deepens slightly on hover.

## §2 Header

The header sits over the top of the hero on wide screens, full width, with
no visible bar of its own; the hero's blue shapes show through behind it.
Inside a centred content column, a row holds the identity on the left and
the navigation on the right, vertically centred, with space between them.

The identity is a small square logo placeholder, about 86 by 86 pixels,
labelled "Willow Shelf logo", followed by the wordmark "Willow Shelf" at
about 24px, medium weight, capitalised, in white. The whole identity is
one link back to the top of the page.

The navigation has exactly three text links, in this order: "Handmade
candles", "Wall art ideas", and "Shelf projects". They are white, medium
size, with comfortable gaps between them. On hover or keyboard focus, a
link gains a white pill-shaped background, orange text, a small amount of
padding, and a radius of about 5px, so it reads as a little label lifting
off the blue. The colour and radius change is animated as described in
the motion table. There is no search icon, no basket, no sign-in button,
and no call-to-action button in the header.

On narrow screens the header becomes a normal static bar above the hero
rather than overlaying it, the wordmark shrinks, and the three links move
behind a hamburger button at the left of the bar. Tapping that button
opens a full-screen overlay menu containing the same three links stacked
vertically, with a close control; the overlay fades in as described in
the motion table. The overlay must trap focus while open, close on the
Escape key, and return focus to the hamburger button when closed.

## §3 Hero

The hero is a wide blue band. Behind the text, two large translucent
triangular shapes angle in from the top-left corner: a broader, softer
triangle and a narrower, slightly stronger one layered over it, both
blending from mid blue to deep navy at reduced opacity, clipped so their
hypotenuses run diagonally across the band. The effect is a folded-paper
corner, not a photograph and not a pattern. The rest of the band is white
toward the right and bottom, so the headline sits partly on blue and the
section breathes into the white page below.

Content is a two-column row on wide screens, vertically centred. The left
column carries the text; the right column is intentionally quieter and may
hold a large, soft placeholder shape or remain open space under the
angled shapes. Do not fill the hero with a stock photograph, a badge row,
star ratings, or statistics; none of those exist here.

The headline, in white, large and semibold, reads: "Your home deserves a
personal touch, not a price tag". Beneath it, two short paragraphs in
white. The first: "Skip the overpriced shop-bought decor and make
something that actually feels like you." The second: "Handmade home decor
is how ordinary people turn plain rooms into spaces they love, without
blowing a budget or hiring anyone." There is no button in the hero; the
reader simply scrolls. The text column animates in from the left on load
as described in the motion table, and the section must remain fully
legible if that animation never runs.

## §4 What you can make — three project cards

Below the hero, on white, a centred section heading at about 24px reads
"What you can make this weekend". Under it, a centred intro paragraph:
"You do not need to be an artist or own a workshop to pull off beautiful
results. These projects are designed for real homes and regular people."

Then a row of three equal cards with even gaps. Each card is a square
photograph placeholder on top, a title, and a short paragraph. The
photographs are cropped square, edge to edge within the card, with no
radius. The whole row animates in with a gentle zoom as it enters the
viewport, as described in the motion table; on narrow screens the cards
stack one per row, and the row may behave as a simple swipeable strip
rather than a tall stack, provided every card stays reachable.

Card one: placeholder labelled "Photograph: framed prints and a small
shelf with plants on a living-room wall". Title: "Start with the walls".
Body: "Blank walls are the easiest wins. A simple frame arrangement, a
hand-painted canvas, or a shelf styled with small plants can completely
change how a room feels. You already have most of what you need."

Card two: placeholder labelled "Photograph: cushions, a woven throw, and
handmade vases on a sofa". Title: "Add texture and layers". Body:
"Cushions, throws, woven baskets, and handmade vases bring warmth that
flat surfaces never will. These are quick projects you can finish in an
afternoon and switch out whenever you want a fresh look."

Card three: placeholder labelled "Photograph: family photos in repainted
frames beside painted plant pots". Title: "Personalise every corner".
Body: "The best handmade decor is specific to you: family photos in
repurposed frames, painted plant pots, a custom sign for your entryway.
Small details add up fast, and your space starts to feel intentional
instead of random."

Cards have no buttons, prices, tags, or "read more" links. On hover, a
card may lift very slightly with a deepening soft shadow, animated as
described in the motion table; the lift must not shift neighbouring
cards or cause the page to jump.

## §5 Why making beats buying

The next section is an alternating explainer row on white, optionally
tinted with the pale blue wash. On wide screens it is two columns: a tall
portrait photograph placeholder on one side and text on the other,
vertically centred. The photograph has a 10px radius and is labelled
"Photograph: hands painting a small wooden crate at a kitchen table". The
text column animates in from the right as it enters the viewport, as
described in the motion table.

The heading reads "Why handmade decor works better than buying". Four
short paragraphs follow, in this order:

1. "You get exactly what you want, in the right size and colour, for a
   fraction of the cost."
2. "Shop-bought decor is made for everyone, which means it fits no one
   perfectly. When you make it yourself, you control every detail."
3. "Your projects also last longer because you chose the materials and
   built them to fit your space. There is no guessing whether something
   will look right when it arrives."
4. "Budget-wise, most of these projects cost between five and thirty
   dollars in materials. Compare that with shop prices for the same look,
   and the savings are obvious."

Keep the paragraphs as separate blocks with clear spacing rather than
merging them into one wall of text, and do not add bullet lists, tick
marks, comparison tables, or price badges; the argument is carried by the
prose alone.

## §6 How to get started today

The second explainer row mirrors the first: text on one side, photograph
on the other, so the page zig-zags. The photograph is landscape, roughly
four-to-three, with a 10px radius, labelled "Photograph: a cleared
workspace with paint, brushes, jars, and fabric ready to begin".

The heading reads "How to get started today". Three paragraphs follow:

1. "Pick one room and one problem: a bare wall, an empty corner, a shelf
   that needs life. That is your starting point."
2. "Browse the project guides for step-by-step instructions with real
   photos, materials lists, and honest time estimates. Every guide is
   written for beginners, so you do not need experience to get a great
   result."
3. "Gather your materials, clear a workspace, and start. Your first
   project does not have to be perfect. It just has to be yours."

Again, no button, form, checklist widget, or email capture belongs in
this section. The encouragement is the content.

## §7 Frequently asked questions

The final content section is a dark band in deep navy with white text.
Its heading, extrabold at about 26px, reads "Frequently asked questions
about handmade decor". Beneath it, a short line at about 14px: "Got
questions before you start? Here are the most common ones, answered
simply."

Inside the band, two columns on wide screens. The left column holds a
landscape photograph placeholder with a 10px radius, labelled
"Photograph: finished shelves and framed art in a bright corner". This
column animates in from the left, and hovering the photograph plays a
single diagonal shine sweep across it, as described in the motion table.
The right column, animating in from the right, holds five expandable
question-and-answer items stacked vertically with hairline separation.
Each item is a native expandable disclosure: the question is the summary
row, clearly tappable, and the answer expands beneath it. Only the
question text and a simple open/close indicator show when collapsed.

The five items, in order:

1. Question: "Do I need special tools to make home decor?" Answer: "Most
   projects only need scissors, a glue gun, paint, and basic craft
   supplies. A few projects call for a drill, but you will know upfront
   before you commit to anything."
2. Question: "How long do these projects take?" Answer: "Most beginner
   projects take between thirty minutes and a few hours. The guides
   include honest time estimates so you can plan your afternoon
   properly."
3. Question: "Is handmade decor actually cheaper than buying?" Answer:
   "Yes, usually by a significant margin. Materials for most projects run
   five to thirty dollars. You get a better result and keep the money."
4. Question: "Can I do these projects in a rented space?" Answer:
   "Absolutely. Many projects require no drilling, no permanent changes,
   and no damage to walls. Removable strips, removable hooks, and
   freestanding pieces work great in rentals."
5. Question: "Where do I find materials?" Answer: "Discount stores, thrift
   shops, craft stores, and hardware stores are your best sources. Many
   projects also reuse things you already have at home, like glass jars,
   old frames, or leftover fabric."

Answers are white at about 14px. The expand and collapse itself has no
recorded duration; use an instant or browser-default disclosure behaviour
rather than inventing a slide animation.

## §8 Footer and scroll-to-top

The footer continues the deep navy ground with centred white text and
generous vertical padding. The first line, medium size, reads: "Your
go-to creative space for easy, budget-friendly handmade decor projects,
step-by-step shelf tutorials, and handmade crafts to make your space
uniquely yours." The second line, smaller at about 13px with slightly
reduced opacity and relaxed line-height, reads: "Handcrafting a
comfortable, personalised home is ultimately about designing a space where
you can unwind, long after the tools are put away and the projects are
complete." The final line is the copyright line: "2026 | Willow Shelf".

That is the entire footer. There are no columns of links, no social
icons, no newsletter field, no address block, and no list of external
sites. If a contact line is ever required, it must use an `.example`
address such as `hello@willowshelf.example`, but the default build omits
it.

A circular scroll-to-top button in deep navy with a white upward arrow
appears fixed at the bottom-right corner, about 20px from each edge, once
the reader has scrolled more than about 100px. It hides again near the
top. Activating it smooth-scrolls back to the top of the page. It must
have an accessible label such as "Back to top" and must not cover the
footer copyright line on small screens.

## §8A Motion Table

Motion is modest and entrance-led: columns zoom in from the side they sit
on, links ease their colour and underline, one photograph shines on
hover, and the mobile menu fades. Nothing loops, pulses, parallaxes, or
follows the cursor. All timings below are measured; anything unmeasured
is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load / entering viewport | Hero text column | Zooms in from the left: starts transparent, very small, and far to the left; passes a mid state slightly overshooting toward centre; settles at natural size and position | 1000ms | First phase cubic-bezier(0.55, 0.055, 0.675, 0.19), second phase cubic-bezier(0.175, 0.885, 0.32, 1) |
| Entering viewport | "Why making beats buying" text column | Zooms in from the right, mirror image of the hero entrance | 1000ms | First phase cubic-bezier(0.55, 0.055, 0.675, 0.19), second phase cubic-bezier(0.175, 0.885, 0.32, 1) |
| Entering viewport | Question-band photograph column | Zooms in from the left | 1000ms | First phase cubic-bezier(0.55, 0.055, 0.675, 0.19), second phase cubic-bezier(0.175, 0.885, 0.32, 1) |
| Entering viewport | Question list column | Zooms in from the right | 1000ms | First phase cubic-bezier(0.55, 0.055, 0.675, 0.19), second phase cubic-bezier(0.175, 0.885, 0.32, 1) |
| Entering viewport | Three-card project row | Zooms in place: starts transparent at roughly a third of natural size, reaches full opacity by the midpoint, settles at natural size | 1000ms | Linear at the effect level; no per-keyframe easing recorded |
| Hover | Question-band photograph | A single diagonal shine sweep crosses the image once while opacity rises | 1000ms | Linear |
| Hover / focus | Header navigation links | Background, text colour, corner radius, and underline offset ease to the white-pill, orange-text state | 500ms | Ease |
| Hover / focus | Ordinary text links | Colour and underline offset ease; underline style may change | 500ms | Ease |
| Hover | Project cards | Soft shadow deepens and the card lifts slightly upward | 500ms | Ease (default) |
| Swipe / strip advance | Project-card strip on narrow screens | The strip track translates sideways to the next position | 250ms | Ease |
| Tap hamburger (narrow screens) | Full-screen menu overlay | Fades in over the page | 100ms | Linear |
| Scroll past about 100px | Scroll-to-top button | Appears; hides again near the top | not recorded | not recorded |
| Activate scroll-to-top | Whole page | Smooth scroll back to the top | not recorded | Browser smooth-scroll default |
| Activate a question | Answer panel | Expands or collapses as a native disclosure | not recorded | not recorded |
| Page load | Hero background triangles | Static; no entrance animation | not recorded | not recorded |

Entrance animations run once, when their element first enters the
viewport, and fill both ways so elements are never left invisible if the
animation is interrupted. Elements below the fold start hidden only when
scripting is available to reveal them; with scripting disabled, or with
reduced-motion preferences, every section is simply present and readable.
Under a reduced-motion preference, replace all zoom entrances and the
shine sweep with instant appearance, keep the menu overlay functional,
and make scroll-to-top jump instantly instead of gliding.

No loader, spinner, skeleton screen, or consent-related motion exists in
this design, and none may be added. If a measured timing ever conflicts
with a visual impression, the measured timing in this table wins.

## Responsive

On wide screens (roughly 1024px and above) the page is a centred content
column with two-column hero and explainer rows, three cards across, and a
two-column question band. The header overlays the hero. The full page is
a long but comfortable scroll of roughly three to four viewport heights.

In the tablet range (roughly 721–1023px; this behaviour is
breakpoint-inferred from the measured stylesheet rather than directly
observed) columns narrow, card gaps tighten, headings step down, and the
three-card row may show two cards with the third wrapping or reachable by
swipe. Explainer rows keep two columns until space forces stacking, and
the question band's photograph shrinks beside the question list.

On phones (roughly 720px and below, fully exercised at 390px wide) the
header becomes a static bar with a hamburger button and overlay menu,
every two-column row stacks into one column with text before or after its
photograph in reading order, the three project cards stack or form a
swipeable strip showing one card at a time, the question band stacks
photograph above questions, and the footer lines wrap centred. Body text
stays at least 14px, tap targets stay comfortable, and nothing scrolls
horizontally. The page is substantially taller on a phone — roughly six
viewport heights — which is expected and must not be "fixed" by hiding
content. The hero headline wraps to several lines and the angled blue
shapes still anchor to the top-left without covering the text.

Measured breakpoints in the source styles cluster around 465px, 600px,
720px, 767–782px, 900–999px, and 1024px; use those neighbourhoods rather
than inventing an unrelated breakpoint system.

## What does not exist

- No cookie banner, consent bar, or privacy pop-up of any kind.
- No newsletter signup, email capture, account creation, or login.
- No shop, prices on cards, basket, checkout, or product pages.
- No search box, filters, categories page, or article index; the three
  header links are in-page anchors only.
- No testimonials, star ratings, statistics counters, team grid, or
  logo strip, even though generic templates often include them.
- No video, audio, carousel of hero slides, or autoplaying media. The
  only sliding element is the narrow-screen project-card strip.
- No social-media icons, share buttons, comment section, or chat widget.
- No footer link columns and no list of unrelated external websites.
- No loader, spinner, skeleton screen, or preloader animation.
- No dark-mode toggle; the navy bands are part of the fixed design.

## Build

Build a single static page with semantic landmarks: a header, a main
element containing the hero, card, explainer, and question sections in
order, and a footer. Use one top-level heading for the hero headline,
second-level headings for each section, and third-level headings for the
three card titles. Use native disclosure elements for the five questions
so they work without scripting. Placeholder boxes are plain blocks with
the pale blue-grey fill, a dashed or hairline border in a tint of the
palette, the correct aspect ratio for their slot (square for cards,
portrait for the first explainer, landscape for the second explainer and
the question band), and their label text centred inside.

Entrance animations are triggered when elements enter the viewport, run
once, and use the durations and easings in the motion table. The
scroll-to-top button is shown and hidden based on scroll position past
about 100px and smooth-scrolls to the top when activated. The mobile
overlay menu opens from the hamburger button, fades in over 100ms,
closes on Escape or its close control, and manages focus as described in
the header section. Everything else is static; do not add a framework,
build step, or external asset dependency to satisfy this specification.

## Verify

- The header shows the logo placeholder, the Willow Shelf wordmark, and
  exactly three topic links; on a narrow screen they move behind a
  hamburger button whose overlay opens, fades in, and closes correctly.
- The hero shows the angled blue triangles, the exact headline, and the
  two exact paragraphs, with no button, badge, or photograph.
- Three project cards appear with square placeholders, exact titles, and
  exact body copy, in the specified order.
- Both explainer sections show their exact headings and paragraphs beside
  correctly proportioned, 10px-radius placeholders, zig-zagging sides.
- The navy question band shows the exact heading, intro line, photograph
  placeholder, and five expandable questions with exact answers; each
  opens and closes by mouse, touch, and keyboard.
- The footer shows exactly the three specified centred lines and nothing
  else — no link columns, icons, or forms.
- Entrance zooms run once at 1000ms with the specified easings, link
  hovers ease over 500ms, the photograph shine sweeps once over 1000ms,
  the card strip translates over 250ms, and the mobile menu fades over
  100ms; nothing loops and nothing else moves.
- With reduced motion requested, all content is visible immediately and
  scroll-to-top jumps instantly; with scripting disabled, all copy and
  questions remain readable and operable.
- At phone width nothing scrolls horizontally, text stays legible, and
  the scroll-to-top button appears after scrolling and returns to the
  top when activated.
- Only the seven palette colours appear anywhere in the build, type is
  sans throughout, and every placeholder is labelled rather than filled
  with an external image.
