---
title: Talonwood Forestry Stakes
sourceUrl: https://www.raptorflorestal.com.br
siteType: Landing Page
author: tole
tags: forestry, industrial, product-carousel, dark-petrol, scroll-reveal
---

# Talonwood Forestry Stakes

## Role

You are a senior front-end engineer building a single, polished marketing
homepage for a fictional industrial manufacturer. Work from this specification
only. Every brand name, product name, person, address, and sentence of copy in
this document is invented for the build; use the fictional copy supplied here
or write in the same register, and do not substitute any real company, real
product line, or real contact detail. Media are labelled placeholder boxes,
never hot-linked photographs, never stock imagery, and never generated
pictures of real equipment.

## Goal

Build a long, confident, dark-petrol industrial homepage that sells one idea:
lightweight, high-strength log-retention stakes (the vertical posts that hold
felled timber on a truck bunk) let a forestry haulier carry more payload per
trip with less dead weight. The page must feel engineered rather than
decorative — big condensed-feeling headlines, a signal-red accent used
sparingly, product photography presented as labelled placeholders inside
masked and carousel frames, numbered proof points, an editorial carousel, and
a contact form that closes the page. A visitor should be able to scan the
whole argument in one scroll: claim, four products, why the engineering
matters, four reasons to trust the maker, recent field notes, contact.

## Rules

- One page, semantic HTML, one stylesheet, one small script. No framework is
  required; a carousel may be hand-rolled or use a lightweight slider library,
  but the page must remain readable with JavaScript disabled.
- Fictional content only. Contact details use `.example` addresses and links,
  for example `sales@talonwood.example` and `https://talonwood.example`.
  Never use a real domain, a real e-mail address, or a real phone number;
  write the phone as a clearly fictional placeholder such as
  `+00 (000) 00000-0000`.
- Colours come only from the measured palette in §1. Do not introduce extra
  hues for charts, badges, or states; derive tints and shades by transparency
  of the palette colours instead of inventing new values.
- Type is described by character, not by proprietary name. Choose freely
  available faces that match the description in §1.
- Every image, photograph, logo, and icon that is not drawn with inline SVG
  geometry is a labelled placeholder box: a flat panel carrying a short label
  such as `[Placeholder: red removable-stake bunk, three-quarter view]`, with
  the same aspect ratio the layout expects.
- Do not build any cookie banner, consent bar, privacy pop-up, chat-widget
  consent flow, or marketing pop-up. The only floating element allowed is the
  small round message button described in the footer section, and it must be
  inert decoration linking to the contact section.
- Motion follows §8A exactly. Where §8A says "not recorded", do not invent a
  duration; either omit that animation or use the nearest measured sibling
  value and note the substitution in a code comment.
- Respect `prefers-reduced-motion`: disable carousel autoplay, scroll
  reveals, and the masked-letter drift, and show all content in its final
  state.
- Keep the header usable at every width: navigation collapses to a menu
  button below the tablet breakpoint rather than overflowing.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, no others:

- Deep petrol ink `#001c27` — the dominant ground: header, hero, dark
  sections, footer, and body text on light sections. It is a near-black blue
  green, not a neutral black, and the whole page identity hangs on it.
- White `#ffffff` — text on petrol, light section grounds, card faces.
- Signal red `#ff000a` — the single accent: product imagery tint, active
  states, underlines, numerals, the masked hero letter fill, and primary
  calls to action. Use it like a warning stripe, never as a wash.
- Message green `#0b8e55` — reserved exclusively for the round floating
  message button and its hover state.
- Mid grey `#696969` — secondary text, captions, form labels on light ground.
- Pale grey `#f5f5f5` — alternating light section ground and input fills.
- Black `#000000` — only for shadows and the deepest overlay scrims, always
  at partial opacity.

Transparency does the rest of the work: white at low opacity for hairlines on
petrol, petrol at low opacity for hairlines and card shadows on white, red at
low opacity for glows behind product placeholders. If a component seems to
need an eighth colour, it does not; rework it with opacity.

Type character: two families. Headlines use a geometric, slightly condensed
humanist sans with tight letter-spacing, set large and often in sentence case
rather than all caps, weights from medium to semibold; the numerals 01–04 and
product codes use the same family at heavy weight. Body copy, navigation,
buttons, and form labels use a neutral grotesque sans with open apertures,
regular for paragraphs and medium for labels. Measured sizes cluster at
13 px, 14 px, 16 px, 18 px, 20 px, and 32 px, with display headlines scaling
well above that cluster via fluid sizing. Line-height is generous on body
copy (around 1.5) and tight on headlines (around 1.05–1.15). Eyebrow labels
are small, letter-spaced, and uppercase; everything else is sentence case.

Layout constants measured from the source structure: content column capped
near 1120 px with side gutters that shrink to 16 px on small screens; corner
radii cluster at 8 px, 12 px, and 16 px, with fully round pills and circles
for buttons and badges; the principal responsive breakpoint sits just below
1000 px, with secondary adjustments around 1175 px and 1200 px.

## §2 Header and language switch

A fixed header in deep petrol, roughly 72–80 px tall on desktop. Left: the
fictional wordmark as inline SVG lettering — the word TALONWOOD with a red
talon slash through the initial letter — inside a placeholder-free drawn
mark, since lettering can be typeset text rather than an image. Centre or
right: four navigation links (Home, About, Products, Field notes), a
"Client area" link visually separated by a hairline, and a pill-shaped
outline button "Talk to us" that fills red on hover. Far right, a compact
language switch showing three two-letter codes (PT, EN, ES) with the active
one in white and the others dimmed; in this fictional build the switch is
decorative and does not translate the page.

Navigation links use a per-character hover effect: each letter is its own
inline element and rolls upward in a staggered wave on hover, the duplicate
letter beneath taking its place (timing in §8A). The active link carries a
red underline bar that grows from the left. On scroll down the header slides
away; on scroll up it returns — the hide/show transition is measured in §8A,
the scroll threshold that triggers it is not recorded, so use a small,
sensible threshold and note it in a comment.

Below the tablet breakpoint the links collapse behind a hamburger button of
three stacked lines; opening it reveals a full-height petrol panel with the
same links stacked large, the language switch, and the contact button. The
three lines morph into a close cross. The panel animation duration is not
recorded separately; reuse the measured 400 ms ease used by the mobile menu
lines (see §8A).

## §3 Hero — masked letter and claim

The hero fills the first viewport on the petrol ground. Its centrepiece is a
giant letter "T" used as a mask: inside the letterform sits a placeholder
panel labelled `[Placeholder: red stake bunk loaded with pine logs, forest
road]` tinted toward signal red, so the letter reads as a red photographic
glyph. On mobile the mask swaps to a narrower letterform crop. Flanking or
overlapping the letter, the headline in large white type: "The lightest,
strongest log stakes on the road." Beneath it, a one-line supporting sentence
and a red pill button "See the range" scrolling to the product carousel.

Decorative outlined SVG strokes — thin contour lines echoing a talon curve —
drift in from the left behind the headline and exit to the right as the hero
sequence cycles; their enter and exit animations are the longest measured
motions on the page (2000 ms each, §8A). Headline lines fade in with the
measured text-opacity animation (1500 ms, §8A). Do not add parallax rates,
mouse-follow effects, or letter-by-letter headline splits: none were
recorded, and the hero's power is its stillness against the two slow drifts.

A slim scroll cue sits at the hero's foot: a thin vertical line with a
travelling dot, or simply the word "Scroll" with a chevron. Its animation
timing is not recorded; keep it static or reuse the 1500 ms fade.

## §4 Product carousel — four stakes

Immediately below the hero, a full-width carousel presents the four fictional
products one at a time, each slide split between copy and a large product
placeholder. The four slides, in order:

1. **TW-3 Removable-Stake Bunk** — "More payload. Less dead weight. Full
   efficiency." Placeholder: `[Placeholder: removable red stakes on a truck
   bunk, studio light]`.
2. **Fixed-Stake Bunk** — "The traditional answer, re-engineered: light,
   strong, and generous with your load bed." Placeholder:
   `[Placeholder: fixed red stakes, side elevation]`.
3. **Specialist Stakes** — "Built-to-order geometry for operations that do
   not fit the catalogue." Placeholder:
   `[Placeholder: assorted specialist stake profiles in a row]`.
4. **Talonwood Guard** — "Certified retention with automated locking, for
   crews who load in the dark and the rain." Placeholder:
   `[Placeholder: automated locking stake mechanism, close-up]`.

Each slide carries the product name as a large headline, the one-line claim,
and a text link "Learn about this product" with a small arrow that nudges
right on hover. A thumbnail rail or labelled tab row above the carousel lists
the four product names; the active tab is white with a red underline bar
whose width animates (600 ms, §8A), inactive tabs are dimmed. Slide changes
cross-fade and translate; the slider speed measured in the source script is
800 ms (§8A). Arrows sit at the carousel edges on desktop and below the slide
on mobile. Autoplay for this carousel is not recorded — do not autoplay it;
the only measured autoplay belongs to the field-notes carousel in §7.

Below the carousel, a centred outline button "View all products" links to a
fictional catalogue address on the `.example` domain.

## §5 Performance features — why the engineering matters

A light section (white or pale grey ground, petrol text) headed "Stakes
designed for operations that demand high performance." Three feature columns,
each with a small drawn SVG icon in red outline, a short heading, and two
sentences of fictional copy:

- **High-strength steel** — "Ultra-high-strength raw material, chosen for its
  direct effect on cost per kilometre."
- **Versatile fixings** — "Welded or bolted fixing systems that adapt to the
  bunk you already run, without giving up strength."
- **A stake for every bunk** — "Inset and over-chassis options matched to
  each client's trailer and timber length."

Columns reveal on scroll with the measured reveal trio — opacity, transform,
and filter together over 600 ms (§8A) — staggered by their position in the
row. The exact stagger interval for this row is not recorded; a small
increment per column is acceptable if noted in a comment. Icons draw or fade
with the 300 ms stroke transition (§8A); do not invent a stroke-dashoffset
choreography beyond that.

## §6 Trust section — four numbered reasons

A dark petrol section headed "Strength, technology, and performance that
deliver real results in the forest sector", with an "About us" link. Four
engineering qualities run as a row of short statements — dimensional
precision, strength under load, retention stability, structural endurance —
each one line of heading and one line of explanation.

Below, the core of the section: four numbered items, 01 to 04, presented on
desktop as a scroll-driven sequence where one item is expanded at a time
(large red numeral, heading, paragraph, "See our solutions" link) while the
others sit collapsed as numeral-plus-heading rows; on mobile the same four
items become a simple stacked accordion or a plain stacked list. The four
fictional items:

1. **01 — Proven experience.** "More than twenty years of stake design behind
   every bunk we ship."
2. **02 — Certified quality.** "An industrial plant audited to an
   international quality standard, batch after batch."
3. **03 — Tailored solutions.** "Projects engineered around your operation:
   your timber, your roads, your trailers."
4. **04 — Continuous innovation.** "Ongoing investment in engineering keeps
   the range lighter and stronger every year."

Expanding and collapsing items animate height-adjacent properties — padding
and border widths over 400 ms ease (§8A) — and the item copy fades with the
1500 ms text-opacity animation. The header hides while this scroll sequence
is pinned on desktop; replicate the effect only if it can be done without
scroll-jacking, otherwise keep the header behaviour from §2 and let the
sequence be a normal accordion. Pinning distances and scroll-progress
mappings are not recorded.

## §7 Field notes — editorial carousel

A light section headed "Notes for people who work in the forest sector."
Six article cards in a carousel, three visible on desktop, one on mobile.
Each card: a placeholder cover panel (`[Placeholder: article cover — loaded
timber truck at dawn]` and similar invented labels), a small red category
eyebrow, a headline, a two-line excerpt, and a "Read more" link. Invent six
fictional articles in the same territory as the products — for example the
future of automated loading, hauling long distances in a neighbouring
country, why small fixings matter, application engineering from analysis to
result, renewable energy in the plant, and quality certification beyond the
audit. No real place, company, or person names; keep geography generic
("the southern pine belt", "a neighbouring market").

This carousel is the one measured autoplay on the page: it advances on its
own with a 3000 ms delay between slides and keeps autoplaying after user
interaction, with pagination bullets beneath (timing in §8A). Card hover
lifts the cover placeholder slightly and deepens its shadow over 400 ms
(§8A). Pause autoplay on hover and on focus, and disable it entirely under
reduced-motion.

## §8 Contact — form and details

A petrol section headed "Talk to us." with a short invitation line, split
into two columns: left, the invitation copy and direct contact details
(fictional `.example` e-mail, fictional phone placeholder, and a generic
industrial-district address with invented street and number); right, a form
with labelled fields Name, E-mail, Phone, and Message, and a red pill submit
button "Send message". Inputs are pale panels with 8 px radii; focus states
use a red outline whose width and border colour transition over 300 ms
(§8A). The form is a front-end replica only: on submit, prevent navigation
and show an inline fictional confirmation line. Do not wire it to any real
endpoint, and do not add captcha, tracking, or third-party widgets.

## §8A Motion Table

Only measured values appear below. Evidence priority was rendered observation
first, then measured stylesheet values, then script literals. Anything not
observed is written as "not recorded" and must not be replaced with an
invented number.

| Element / trigger | Property | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero contour SVG, enter | transform translateX from -110% to 0 (with -50% vertical centring) | 2000 ms | cubic-bezier(0.25, 1, 0.5, 1) | rendered + stylesheet |
| Hero contour SVG, exit | transform translateX from 0 to 110% | 2000 ms | cubic-bezier(0.25, 1, 0.5, 1) | rendered + stylesheet |
| Headline / item copy fade-in | opacity 0 to 1 | 1500 ms | ease-in-out | rendered + stylesheet |
| Longer copy fade variant | opacity 0 to 1 | 1800 ms | ease-in-out | stylesheet |
| Scroll-reveal elements (features, cards, statements) | opacity + transform + filter together | 600 ms | cubic-bezier(0.57, 0.01, 0.55, 1) | rendered + stylesheet |
| Navigation link letters, hover roll | transform per character | 500 ms | ease-in-out | rendered |
| Tab / link underline bar growth | width | 600 ms | cubic-bezier(0.25, 1, 0.5, 1) | rendered + stylesheet |
| Header link colour shift on section change | color | 1500 ms | ease | rendered + stylesheet |
| Icon and link stroke hover | stroke | 300 ms | ease | rendered + stylesheet |
| Generic hover states (buttons, cards' links) | all properties | 300 ms | ease | stylesheet |
| Slower hover states (image scale, background) | transform + background-color | 500 ms | ease | rendered + stylesheet |
| Form focus outline and border | outline-width + border-color | 300 ms | ease | rendered + stylesheet |
| Accordion item expand/collapse | padding + border widths | 400 ms | ease | rendered |
| Mobile menu lines morph | transform / position | 400 ms | ease | rendered |
| Field-note card hover lift | box-shadow + filter | 400 ms | ease | rendered |
| Floating message button | bottom offset + background | 300 ms | ease | rendered |
| Product carousel slide change | transform (slider speed literal) | 800 ms | not recorded | script literal |
| Field-notes carousel slide change | transform (slider speed literal) | 800 ms | not recorded | script literal |
| Field-notes carousel autoplay delay | interval between advances | 3000 ms | n/a | script literal |
| Scripted scroll sequences (general) | transform | 500–2000 ms across literals, with easings including power2.out, power3.inOut, power4.out, expo | script literal; per-element mapping not recorded |
| Header hide/show on scroll | transform | not recorded as a standalone value; the header participated in the 500 ms transform family above | ease family | rendered, partially |
| Hero scroll cue | opacity / transform | not recorded | not recorded | — |
| Page-load intro or preloader | — | not recorded; do not build one | — | — |
| Carousel arrow / bullet micro-interactions | — | not recorded beyond the 300 ms generic hover | ease | stylesheet |

Notes for the builder: the two 2000 ms contour drifts and the 1500 ms copy
fades set the page's tempo — slow, confident, industrial. Nothing on the page
bounces, springs, or overshoots; every measured easing is a smooth
deceleration or a plain ease. Keep it that way.

## §9 Footer and floating button

The footer continues the petrol ground. Top area: the wordmark and a one-line
fictional strapline ("The leading stake maker on the continent — safety
first, innovation always"), a newsletter row ("Get our field notes by
e-mail" with an input and a red "Subscribe" button, front-end only), and
three link columns — Products (the four fictional products), Company (Home,
About, Field notes), Social (two text links to fictional `.example`
profiles) — plus a Contact column repeating the fictional details and a
"Work with us" link. Bottom bar: a fictional copyright line, "© Talonwood —
all rights reserved", and a privacy-policy link to the `.example` domain.
Hairlines between footer zones are white at low opacity.

A round message-green button floats at the lower corner above the footer,
carrying a drawn speech-bubble glyph; it links to the contact section and
does nothing else. It eases its bottom offset and background over 300 ms
(§8A) when the footer approaches. No chat panel opens; no third-party widget
is embedded.

## Responsive

Both desktop (1440 × 900) and mobile (390 × 844) renderings were
measured, so the responsive behaviour below is observed, not assumed. The
principal breakpoint sits just below 1000 px: navigation collapses to the
hamburger panel, the hero mask swaps to its narrow crop, product slides stack
copy above placeholder, feature columns and trust statements stack
vertically, the numbered trust sequence becomes a stacked list, field-note
cards show one at a time, and the contact columns and footer columns stack.
Secondary adjustments around 1175 px and 1200 px tighten gutters and headline
sizes before the main collapse. Page height grows substantially on mobile
(the stacked layout is far taller than the desktop one), so vertical rhythm
must come from section padding, not fixed heights. Touch targets for tabs,
arrows, and accordion rows stay at least 44 px tall. Nothing in the layout
may cause horizontal scrolling at 390 px; the masked hero letter and contour
SVGs are clipped by their section.

## What does not exist

- No cookie banner, consent bar, privacy pop-up, or preference centre of any
  kind, in any language.
- No real brand, product, person, address, e-mail, phone number, or social
  profile; everything named here is fictional and every address is on the
  `.example` domain or an obvious placeholder.
- No prices, shop, cart, checkout, or account login beyond the decorative
  "Client area" link.
- No video, no audio, no autoplaying media other than the field-notes
  carousel advance described in §7.
- No preloader, intro gate, age gate, or splash screen.
- No map embed, no chat widget, no third-party script of any kind.
- No blog article pages, product detail pages, or about page: this is the
  homepage only, and its links are placeholders.
- No dark-mode toggle; the page is dark-petrol and light by section, fixed.
- No parallax, mouse-follow, cursor replacement, or WebGL scene.

## Build

Deliver one HTML file with embedded or linked CSS and a small script, or an
equivalent single-page component, that renders every section above in order:
header, hero, product carousel, performance features, trust section,
field-notes carousel, contact, footer, floating button. Use semantic
landmarks (`header`, `main`, `section`, `footer`), one `h1` in the hero,
section headings as `h2`, and card and product names as `h3`. Carousels must
be keyboard operable with visible focus, labelled controls, and
`aria-live` kept polite or off so autoplay never announces. Placeholder
panels carry their labels as visible text and as accessible names. The
language switch, client-area link, and social links point at `#` or the
fictional `.example` domain. Keep total script small; the page's character
comes from layout, palette, and the measured motion, not from effects.

## Verify

Before calling the build done, check each of the following against the
rendered page at desktop and mobile widths:

1. Palette audit: only the seven §1 values appear as colours; every other
   tone is an opacity variant of one of them.
2. The hero letter mask, contour drift (2000 ms), and copy fade (1500 ms)
   run once in sequence without layout shift, and are fully disabled under
   `prefers-reduced-motion`.
3. Product tabs switch slides at the 800 ms slider speed, the underline bar
   grows over 600 ms, and the carousel never autoplays.
4. Field-notes carousel autoplays with a 3000 ms delay, pauses on hover and
   focus, and its bullets match the slide count.
5. Scroll reveals use the 600 ms opacity/transform/filter trio; navigation
   letters roll at 500 ms; form focus outlines transition at 300 ms.
6. No consent banner, pop-up, chat panel, or third-party request appears at
   any point, and the floating button only scrolls to the contact section.
7. Every image position is a labelled placeholder; no external image, font
   file from a real brand, or real contact detail is present anywhere,
   including metadata and comments.
8. At 390 px wide there is no horizontal scroll, the menu panel opens and
   closes, and all tap targets are at least 44 px.
9. With JavaScript disabled, all copy, products, articles, and the form are
   still readable in order.
