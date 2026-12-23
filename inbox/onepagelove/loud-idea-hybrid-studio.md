---
title: Loud Idea — Hybrid Strategy Studio
sourceUrl: https://somosmuy.com/
siteType: Agency & Studio
author: tole
tags: agency, marquee, color-change, video, editorial
---

# Loud Idea — Hybrid Strategy Studio

## Role

Build a single-page marketing site for a fictional independent creative
company that presents itself as a hybrid of a strategic agency and a
creative consultancy. The page is loud, flat, and typographic: full-bleed
colour fields change as the visitor scrolls, oversized words run in
marquees, short looping videos sit behind service rows, images trail the
pointer in one section, and a repeated junk-mail word trails the pointer
in another. Everything is fictionalised: the studio name, people, clients,
projects, awards, and copy below are invented placeholders, and every link
points to a `.example` address.

## Goal

Convince a brand owner, in one long scroll, that this small team thinks
before it makes: first a manifesto about ideas changing how a brand is
perceived, then four disciplines, then how the team works, who the three
partners are, a deliberately sceptical awards list, a newsletter, a client
marquee, and a blunt footer. The conversion points are soft — view
projects, subscribe to the letter, email a partner — there is no pricing,
no form beyond the newsletter, and no sales funnel.

## Rules

- One page only. In-page anchors for the "who we are" and "how we think"
  sections; the "what we make" item leaves the page to a projects index at
  `https://loud-idea.example/projects`.
- Fictional English copy throughout. No real brand, client, person, or
  place names anywhere; contact links use `hello@loud-idea.example` style
  addresses and social links use `https://social.example/loud-idea`.
- Flat colour fields only: no gradients as decoration, no drop shadows on
  cards, no rounded card containers. Corners are square except pill-shaped
  controls and circular icon buttons.
- Type does the visual work. Display words are set in a pixel-edged
  grotesque character; body and UI text in a neutral grotesque sans.
  Describe type by character only — do not load or name any specific
  commercial typeface.
- Videos are muted, looping, inline, and decorative; each has a still
  poster fallback and respects reduced-motion by pausing.
- No cookie or consent banner of any kind. No popups, no chat widget, no
  autoplay sound.
- Motion timings come only from the Motion Table in §8A. Anything marked
  "not recorded" must be implemented with a plain, unanimated state change
  rather than an invented duration.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as full-section fields and
ink:

- Ink black `#000000` — team section field, newsletter field, body text on
  light fields.
- Paper white `#ffffff` — manifesto and awards fields, text on black.
- Bubblegum pink `#f9a7b3` — hero field, client-marquee field, accent
  hovers and labels.
- Signal yellow `#ffff00` — thinking section field, outlined marquee ink
  on black.
- Spring green `#49d57e` — footer field, small accent states.
- Warm bone `#ede8e4` — quiet break section field behind the video band.
- Electric violet `#5421f4` — one step of the cycling trail-word colour
  sequence described in the newsletter section.

The trail-word cycle also passes through red and cyan hues between the
green, violet, pink, yellow, and white steps; those intermediate hues are
described here in words only and are not part of the seven-value palette
above. Near-black marquee text on pink is described, not given a separate
value.

Type character:

- Display: a pixel-edged grotesque — squared, slightly stepped letterforms
  with tight spacing, used for the giant marquee word, section headlines,
  service names, and the newsletter sentence. It reads playful and
  anti-corporate against the flat fields.
- Text/UI: a neutral grotesque sans in regular weight, sentence case,
  generous line-height, used for paragraphs, list rows, menu items, and
  form labels. Small labels are uppercase with wide letter-spacing.
- Scale is viewport-driven: the outlined marquee word is about 15vh tall
  on desktop and about 11vw on phones; manifesto headline type steps down
  to roughly 60px on phones and about 7vw for inline-image headline text;
  body copy sits in the 16–20px range, list rows around 20–25px, and micro
  labels around 12px. Exact intermediate sizes are fluid, not fixed steps.

Layout constants: side padding 50px on desktop, 25px on phones; section
vertical padding commonly 6% of viewport width, rising to 11% at the top
of the black team section and 20% in the bone break section. Content is
full-width; there is no centred narrow container except where a two-column
split is specified.

## §2 Header and off-canvas menu

A transparent header floats over the hero: wordmark at top-left, a menu
button at top-right, and a search affordance. The header stays transparent
and its ink flips between dark and light depending on the colour field
beneath it as the page scrolls.

Activating the menu opens a full-screen off-canvas panel with three very
large links — "Who we are", "How we think", "What we make" — plus small
social links (photo-sharing, professional network, email) along the
bottom and a close control whose two lines rotate into a cross. The first
two links smooth-scroll to their sections; the third goes to the projects
index. A search overlay offers a single input with the hint "Hit enter to
search or ESC to close"; submitting it is out of scope for the replica —
keep the overlay visual only, pointing at `https://loud-idea.example/`.

## §3 Pink hero

The first viewport is a full-height bubblegum-pink field. Two discipline
labels face each other across the field — "Strategic Agency" and
"Creative Consultancy" — with the combined line "Strategic Agency +
Creative Consultancy" as the summary. The three large menu words are
echoed here as oversized navigation, so the hero doubles as a table of
contents. At the bottom centre sits a minimal next-section arrow: a thin
line and chevron that bobs continuously (see §8A) and scrolls to the
manifesto when activated. No photograph, no headline paragraph, no button
row — colour, words, and the arrow only.

## §4 White manifesto and four disciplines

On paper white, a large headline states the thesis, with small inline
images embedded inside the text flow so pictures interrupt words mid-line:
"Amid all the noise, we believe in ideas that can change how a brand is
perceived. We are a hybrid of a strategic agency and a creative
consultancy." The inline images are small rounded-free rectangles, roughly
one cap-height tall, aligned to the text baseline.

Below, four discipline rows, each backed by a short looping muted video
that fills the row, with the discipline name in display type and a
one-line definition in text type:

1. Advertising — "Creative ideas that solve communication problems."
2. Consulting — "Strategic reflection, positioning, and brand narratives."
3. Branding — "Brands, identities, and design."
4. Lab — "Explorations of the supposedly impossible."

Rows are full-width bands separated by hairlines; on hover the video is
already playing, so the only change is ink/accent colour (timing in §8A).
On phones the rows stack with the video above the text. The whole row is
not a link; there are no "learn more" buttons.

## §5 Yellow thinking section with image trail

The field changes to signal yellow as this section enters (background
colour transition in §8A). It opens with a greeting headline, "Hello!",
followed by two text columns: one arguing for a different agency–brand
relationship — no structure for its own sake, no egos, no blah blah blah,
elastic teams assembled per project — and one describing the method:
start by finding the problem, not by choosing campaigns, formats, or
channels; sometimes the brief itself, the offer, or the product is what
needs to change.

Across the whole section, moving the pointer spawns a trail of small
project images (about 250px wide on desktop, 100px on phones) that appear
at the pointer, drift, and fade out, cycling through a set of roughly
fifteen fictional project stills. The trail layer never blocks text
selection or clicks. On touch devices there is no trail; the section is
plain text on yellow. Exact spawn timing was not recorded in live
capture; script literals for the trail are listed separately in §8A and
must not be presented as observed behaviour.

## §6 Black team section with outlined marquee

The field changes to ink black. A giant outlined marquee runs across the
top: the studio's short name repeated in hollow display letters, yellow
outline on black, about 15vh tall, translating continuously leftward in a
30,000ms linear loop (see §8A). The outline thickens/fills on hover where
supported; that hover timing is not recorded.

Below, three partner profiles in columns. Each has a portrait placeholder,
a name in display type — use fictional names such as "Ada Ferrer",
"Jonas Lindqvist", and "Marta Okafor" — and two small text links, "Mail"
and "Professional profile", pointing to `.example` addresses. Fragmented
syllables of the names repeat as a background pattern behind the columns.
A single text link, "View projects", with the animated arrow treatment
from §8A, closes the section and points to the photo-sharing placeholder.

## §7 Awards list, argued against itself

Back on paper white. A short essay headline, "About the awards thing.",
with a paragraph arguing that there are hundreds of festivals, too many,
many feeding a visibility machine; being there for its own sake is not
interesting — choosing where it matters is. Then a long horizontal list
of about twenty-one award rows. Each row has four columns: project title,
client, festival, and category — for example "Draw the Line / Northwind
Cycles / Annual of Design / Craft: Editing", "A–Z of Life / Casa Alba /
Regional Design Awards, Gold / Outdoor Advertising", "Cold Weather
Collection / Pico Outdoor / Regional Design Awards, Bronze / Art
Direction", and so on, all fictional. Rows are separated by hairlines,
text only, no logos, no trophy icons, no links. On phones each row wraps
to two lines with the category last.

## §8 Bone break and video band

A quiet warm-bone section with very large vertical padding (about 20% of
viewport width) holds a wide video band, roughly 70vh tall on desktop,
playing a muted looping showreel with a dark gradient scrim at one edge
for legibility. No headline over it. This is a breathing space between
the awards list and the newsletter; on phones the band keeps its aspect
ratio and the padding shrinks proportionally.

## §9 Black newsletter with cycling trail word

On ink black, a large display-type sentence with symbol glyphs sprinkled
through it: "Every day we discover ✩ a bunch of things that make us
think. Now and then ✌ we gather them ✎ into a short email ➞ and share
them with you. ☺" A small uppercase link, "See previous issues", points
to `https://loud-idea.example/letters`.

The subscribe form is a single row: an email input with placeholder
"Email" and a submit button labelled "Subscribe". Validation and success
states are plain text swaps; no timing for them was recorded. A hidden
honeypot field may be included for realism but must stay invisible and
unlabelled.

Pointer movement over this section spawns a trail of the repeated word
"SPAM" in display type. Each spawned word cycles its colour through seven
steps — green, violet, red, pink, yellow, cyan, white — in a 3,500ms
stepped loop (see §8A). The joke is the point: the letter promises not to
be spam while the word itself chases the cursor. No trail on touch.

## §10 Pink client marquee

A bubblegum-pink band carries a single-line marquee of fictional client
names separated by centred dots, in near-black text type at a modest
size: "Northwind Cycles · Pico Outdoor · Casa Alba · Provincial Council
of Example · Ministry of Health · Lacuna Studio · Example Savings Bank ·
Regional Government · Alba Foundation · Northern Tourism Board ·
Example Health Foundation · Example Football Club · Fodoo · Bristow & Co" —
invent equivalents in the same spirit. The marquee translates leftward in
a 45,000ms linear loop, slower than the team marquee. It is not a link
list and has no logos.

## §11 Green footer

The final field is spring green. A large display-type statement, broken
over three lines: "Independent creative / company born / in the north."
Below, three text links — photo-sharing, professional network, email —
then a bottom row with "2026 © Loud Idea.", "Legal notice.", and
"Privacy.", all pointing to `.example` addresses. No sitemap, no address
block, no back-to-top button.

## §8A Motion Table

Evidence order: live CDP capture first, then homepage CSS, then script
literals. Durations below are milliseconds as recorded; "not recorded"
means the behaviour was not observed and no duration may be invented.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Always, on load | Outlined team marquee chunks | Translate X from −20% to −120%, infinite loop | 30000ms | linear | CDP desktop |
| Always, on load | Client-name marquee chunks | Translate X from −20% to −120%, infinite loop | 45000ms | linear | CDP desktop + mobile |
| Always, on load | Next-section arrow (desktop) | Vertical bob, infinite | 2000ms | cubic-bezier(0.25, 0, 0.45, 1) per keyframe | CDP desktop |
| Load / hover state | Arrow link text, line, and chevron | Draw/slide-in of text, line, and arrowhead, forwards fill | 450ms | cubic-bezier(0.23, 0.46, 0.4, 1) per keyframe | CDP desktop + mobile |
| Scroll into a colour section | Page background field | Background colour cross-fades to the section colour (pink → white → yellow → black → pink/green) | 800ms | ease | CDP desktop + mobile |
| Scroll into view | Headline and column blocks | Opacity + transform reveal (fade/rise/flip variants) | 1100ms | not recorded | CDP desktop + mobile |
| Scroll into view | Secondary blocks and list rows | Transform reveal | 550ms | not recorded | CDP desktop + mobile |
| Hover | Links, labels, row text | Colour change | 300ms | not recorded | CDP desktop + mobile |
| Hover | Bordered controls | Border colour change on all four sides | 300ms | not recorded | CDP desktop + mobile |
| Hover / state | Small UI elements | Opacity fade | 200ms | not recorded | CDP desktop + mobile |
| Load | Background videos | Opacity fade-in once playable | 250ms | ease | CDP desktop + mobile |
| Always, when spawned | Trail word "SPAM" | Colour cycles through seven hues in discrete steps, infinite | 3500ms | steps(7) | CDP desktop + mobile |
| Tap menu (mobile) | Close-control lines | Rotate into a cross, staggered | 400ms, delays 150ms and 290ms | linear at effect level | CDP mobile |
| Menu link activation (mobile) | Underline line | Left-to-right line draw | 550ms | linear at effect level | CDP mobile |
| Scroll | Header ink over colour fields | Colour transition | 300ms | not recorded | CDP (colour transitions) |
| Pointer move | Image trail in yellow section | Images spawn, scale/fade, expire | not recorded | not recorded | Not observed in capture |
| Pointer move | Word trail in newsletter | Words spawn and expire (colour cycle above is recorded; spawn/expire is not) | not recorded | not recorded | Not observed in capture |
| Hover | Outlined marquee letters | Outline fill change | not recorded | not recorded | CSS only |
| Submit | Newsletter form | Success/error text swap | not recorded | not recorded | Not observed |
| Open/close | Search overlay | Overlay show/hide | not recorded | not recorded | Not observed |

Script literals found in the homepage trail code, listed for completeness
and not as observed timings: default trail item lifetime 1000ms; scale-in
opacity 300ms with an ease-out cubic character; fade in/out 400ms;
circle-mask opacity 200ms in and 250ms out. If the trail is implemented,
these literals may be used, but the replica must not claim they were
measured live.

CSS-only values that corroborate the table: marquee keyframes translate
from −20% to −120%; the slowest marquee speed class is 30000ms and the
slower class is 45000ms; the colour-change background transition is
800ms; common UI transitions cluster at 200ms, 250ms, 300ms, 450ms, and
550ms. Reveal variants named in markup include fade-from-left/right/
bottom, flip-in, grow-in, and zoom-out-reveal; their shared recorded
durations are the 1100ms and 550ms rows above.

## Responsive

Breakpoints that matter: 1000px and above is desktop; 691–999px is
tablet; 690px and below is phone. A wider 1300px step only adjusts
padding. Side padding drops from 50px to 25px on phones. The outlined
marquee drops from 15vh to about 11vw type. Manifesto inline-image text
drops to about 7vw on phones; several display sizes land near 60px.
Partner columns and discipline rows stack vertically; award rows wrap;
the newsletter form row stacks with the button full-width. The image and
word trails are pointer-only and absent on touch. Page height in capture
was roughly 12,354px at 1440×900 and 10,498px at 390×844 — use these as
proportional guides, not fixed heights. The header menu button remains
the only navigation on phones; the large menu words move into the
off-canvas panel.

## What does not exist

- No cookie or consent banner, in any language.
- No pricing, plans, or checkout.
- No blog, news grid, or article cards on this page.
- No testimonials, logos wall with images, or client case-study cards —
  clients appear only as marquee text.
- No contact form; contact is mailto-style links and the newsletter form.
- No map, address block, or opening hours.
- No dark-mode toggle; colour comes from sections, not a theme switch.
- No breadcrumbs, pagination, or footer sitemap.
- No social feed embeds.

## Build

Build as one static page with semantic sections in the order above.
Implement the colour-field change with an intersection observer that sets
the page background to the entering section's colour with an 800ms ease
transition, and flips header ink for dark fields. Marquees are duplicated
chunk lists translating −20% to −120% linearly at 30000ms (team) and
45000ms (clients), paused under reduced-motion. Reveal animations use
opacity/transform at 1100ms for primary blocks and 550ms for secondary
blocks, triggered once on entry. Videos are muted, looped, inline, with
posters, and pause off-screen. Trails are pointermove spawns on a
non-interactive layer, desktop only, using the script literals in §8A if
implemented at all. All copy, names, and links are the fictional
placeholders specified; every external link is a `.example` address.

## Verify

- Scroll the full page: background fields cross-fade pink → white →
  yellow → black → white → bone → black → pink → green at 800ms, with no
  hard cuts and no banner appearing at any point.
- Both marquees loop seamlessly leftward; team marquee completes a cycle
  in 30s, client marquee in 45s; neither stutters at the seam.
- Next-section arrow bobs on desktop and scrolls to the manifesto;
  arrow links animate text/line/chevron in 450ms.
- Discipline videos play muted and loop; with reduced-motion they show
  posters and the marquees and trails stop.
- Yellow section: pointer spawns fading project images that never block
  text; newsletter section: pointer spawns cycling-colour "SPAM" words.
- Menu opens full-screen with three large links; close lines form a
  cross; first two links anchor-scroll, third leaves to the projects
  placeholder.
- At 390px wide: padding is 25px, columns stack, award rows wrap, form
  stacks, no horizontal scrollbar, no trails.
- Search the built page for any real brand or person name and for any
  non-`.example` external link; there must be none. Confirm no more than
  the seven palette values from §1 appear as hex colours.
