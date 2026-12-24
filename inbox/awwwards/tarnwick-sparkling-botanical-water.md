---
title: Tarnwick Sparkling Botanical Water
sourceUrl: https://www.active-hop.com
siteType: Food & Drink
author: tole
tags: sparkling-water, flavour-cards, scroll-chapters, marquee-type, e-commerce
---

# Tarnwick Sparkling Botanical Water

## Role

You are a senior front-end engineer and motion designer building a single-page
brand and shop homepage for a fictional sparkling botanical water. You care about
scroll choreography, oversized typography, frosted-glass panels floating over
photography, and a playful outdoor personality that never becomes childish. You
build with semantic HTML, modern CSS and vanilla JavaScript (a small animation
helper library is acceptable), and you treat every timing in the motion table as
a measured specification rather than a suggestion.

## Goal

Recreate the structure, layout rhythm, colour system, typography character and
motion behaviour described below as a fictional brand called **Tarnwick**, a
zero-calorie sparkling botanical water sold in three flavours — Mist, Summit and
Volt — plus a mixed tasting case. The page must feel like a long, cinematic
scroll through a mountain landscape: a loading curtain that morphs into a
floating pill header, a full-screen hero with a slowly turning bottle scene,
flavour cards, a tasting-case banner, a newsletter panel, then a sequence of
very tall scroll chapters in which giant flavour names stream past in marquees,
followed by a "target zero" manifesto, a benefits accordion, a vitamin strip, a
packaging story and a frosted footer bar. All copy, names, prices and imagery
are fictional placeholders; nothing on the page may reference any real brand,
product or person.

## Rules

- One page only: a homepage. Product, about, contact and policy links may exist
  as inert placeholder links pointing at `#` or at `.example` addresses; do not
  build sub-pages.
- Every image, photograph, bottle render and 3D scene is a labelled placeholder
  box (a coloured panel with a short caption such as "Placeholder: bottle on a
  lakeshore at dawn"). Never hot-link real photography.
- Use only the measured hex values listed in §1. Every other colour must be
  derived by opacity from those values or described in words; do not invent new
  hex codes.
- Type is specified by character, not by proprietary font name: a geometric,
  rounded-corner humanist sans for display and body, and a light monospace for
  small technical labels. Load any open font that matches that character.
- Motion timings come only from the §8A motion table. Where the table says "not
  recorded", choose a tasteful value yourself and do not claim it was measured.
- Never build a cookie banner, consent dialog, age gate or marketing pop-up.
  None of those belong in this recreation.
- The header, flavour panel, cart drawer and newsletter panel are frosted-glass
  surfaces: translucent pale grey fill, heavy backdrop blur, thin light border,
  large corner radius.
- Keep the page usable with JavaScript disabled: all copy must be present in the
  document, and scroll chapters must degrade to readable stacked sections.
- Respect `prefers-reduced-motion`: stop marquees, blinking and scroll-scrubbed
  transforms, and show final states immediately.
- Interactive elements need visible focus states and real button/link semantics;
  the benefits accordion must be operable by keyboard.

# Replica Specification

## §1 Palette and type

Measured colours (the only hex values permitted anywhere in the build):

| Role | Value | Usage |
| --- | --- | --- |
| Mist flavour | `#e5e8d0` | Pale sage-cream; Mist buttons, Mist marquee text, soft section washes |
| Summit flavour | `#7b628f` | Muted violet; Summit buttons and marquee text |
| Volt flavour | `#bccc32` | Acid lime; Volt buttons and marquee text, small highlights |
| Ink | `#000` | Body text, logo, borders, loader cursor block |
| Paper | `#fff` | Text on dark photography, card highlights |
| Mist grey | `#eee` | Hairlines, placeholder fills, quiet panel tint |

Everything else is derived: the frosted-glass fill is a pale cool grey at roughly
half opacity over whatever sits beneath it, the dimming scrim behind open panels
is ink at 10% opacity on small screens and 40% on large screens, and secondary
text is ink at reduced opacity. Flavour colours also appear at reduced opacity
as tinted washes behind their own sections. Do not introduce red, orange or blue
accents; the three flavour colours plus ink, paper and grey are the whole system.

Typography character:

- Display and body: a geometric humanist sans with slightly rounded terminals,
  used at regular weight for paragraphs and bold (700) for buttons and labels.
  Letterforms are open and friendly; the uppercase setting is used constantly
  for navigation, buttons and chapter labels, usually with modest letter
  spacing.
- Mono accent: a light, typewriter-flavoured monospace for tiny technical
  labels, counters and the loading word. It should feel like a field notebook
  stamp next to the rounded sans.
- Scale: the giant marquee flavour names are set at about 8rem (128px) with a
  line height of 1, uppercase, repeated many times per row. Section headlines
  are large but restrained by comparison. Body copy sits around 16–18px with
  generous line height. Small labels go down to roughly 13–14px uppercase.
- Buttons are bold, uppercase, pill-shaped (fully rounded), with generous
  horizontal padding; on large screens their vertical padding grows.

Shape language: pills everywhere (header, buttons, inputs), cards with a small
radius around 8–12px, larger panels around 20px, and one signature radius of
80px on the floating header bar. Borders are 1px and usually ink or translucent
grey. Shadows are almost absent; depth comes from backdrop blur and layering,
not cast shadows.

## §2 Loading curtain

The page opens behind a full-screen loading curtain: a frosted pale-grey layer
with a very heavy backdrop blur (about 40px) covering the viewport, centred
content, uppercase. In the middle, the word "LOADING" is spelled out letter by
letter in the mono accent, followed by a small solid ink block (about 6×11px,
2px side margins) that blinks like a terminal cursor — hard on/off, 500ms
linear, infinite (measured; see §8A). The individual letters start hidden and
reveal in sequence; the exact letter stagger was not recorded, so keep it brisk
and even.

When loading completes, the curtain does not simply fade: it morphs. The
curtain's container and the header share a flip/morph identity, so the
full-screen frosted layer contracts and reshapes into the floating pill header
while the centred loading word cross-fades into the header contents. This morph
is measured from script literals at 1800ms with an expo in-out ease (see §8A).
Smooth scrolling is paused during the curtain and starts only after the morph
completes. If assets fail, the curtain must still lift after a sensible timeout
rather than trapping the visitor.

## §3 Floating pill header and panels

After the morph, navigation lives in a fixed, frosted pill bar. On large
screens it is auto-width and centred horizontally, floating with about 16px of
page padding around it; on small screens it spans the width and docks toward
the bottom of the viewport with about 8px padding. The bar has the signature
80px radius, translucent pale-grey fill and heavy backdrop blur. Inside, a flex
row with gaps (8px small, 32px large) holds: a "Products" button (uppercase),
an "About us" link, the wordmark logo centred (about 80px wide on small
screens, 150px on large), a "Subscribe" button, a language pair "EN / IT", and
a cart counter reading "( 0 )". All labels are uppercase; hover states are
colour/opacity transitions (see §8A). The logo link itself fades its opacity
over 200ms ease-in-out when panels open and close (measured in the rendered
page).

Three panels hang off this header, each frosted, each over the dimming scrim
(ink 10% small / 40% large, slight backdrop blur, 300ms transition, fading in
and out with pointer events toggled):

- **Products panel.** A horizontally scrolling row of three flavour cards
  (maximum width about 72rem). Each card is frosted grey, small radius, clipped
  contents: a square placeholder image of the bottle (1:1 aspect, object-cover)
  on top, then a padded column with a three-word tasting line ("Clear. Genuine.
  Pure." style — write your own per flavour) and a full-width pill button filled
  with that flavour's colour, ink text, uppercase, reading "Discover Mist" /
  "Discover Summit" / "Discover Volt". On small screens each card is about
  two-thirds of the viewport width so the next card peeks in; on large screens
  the three cards share the row equally.
- **Cart drawer.** An empty-state message ("Nothing here yet — let's fix
  that."), a full-width frosted pill button "Continue shopping >", and an empty
  line-item list ready for future items. No prices are shown in the empty state.
- **Subscribe panel.** A headline inviting newsletter signup for exclusive
  offers, a success message state ("Perfect — you're on the list."), and a form
  with a name field, a required email field and a required consent checkbox with
  a privacy-policy link. Inputs are pill-shaped with 1px ink borders, comfortable
  padding, and a focus ring in ink. The submit button is a bold uppercase pill.
  Use a `.example` placeholder address in the email field hint, never a real
  domain.

Panels open and close with short script-driven tweens: measured literals cluster
around 300–400ms with power2-style eases, and staggered children at 100ms
intervals (see §8A). Only one panel is open at a time; clicking the scrim or the
same header button again closes it.

## §4 Hero

The hero is a full-viewport scene. Behind everything sits a fixed, full-screen
canvas layer (pointer-events none, low z-index) rendering a slowly turning
bottle in a landscape; in this recreation it is a labelled placeholder panel —
"Placeholder: rotating bottle scene over a mountain lake" — with a very slow,
subtle scale or drift so the page still feels alive. A hero photograph
placeholder (wide landscape, dawn light) sits behind or beside the canvas as
the photographic base.

Hero copy is minimal: the brand promise in a few uppercase words, in the spirit
of "Wild air, bottled calm", set large in paper white over the scene, plus a
scroll hint. The hero content fades in on load; the fade is tied to the scroll
timeline described in §5 rather than running on a simple clock, so treat its
absolute duration as not recorded and make it feel like a slow dissolve as the
visitor begins to scroll. The floating header (§3) remains visible above the
hero at all times.

## §5 Scroll chapters and flavour marquees

Below the hero the page becomes a sequence of very tall scroll chapters — the
measured page is roughly twenty-four viewport-heights tall at desktop size,
with individual chapter wrappers around 400–500svh. A breadcrumb-style chapter
index ("Tarnwick > Wild Air > Flavours > Target Zero > Flower Power > Fit for
Purpose > Ready to Go") tracks progress through the story. Smooth scrolling
with inertia runs throughout (a lenis-style scroller); native scroll must
still work if scripting fails.

The centrepiece chapter introduces the drink in a short manifesto paragraph —
a few natural elements, a subtle herbaceous bitterness from cone-flower
extract, the purity of spring water with a charge of freshness — and then
unleashes the flavour marquees: three stacked rows, one per flavour, each row
repeating the flavour name about fifteen times in the 8rem uppercase display
sans, coloured with that flavour's measured hex, each repetition a link to the
flavour's placeholder page. Rows alternate direction: the first and third
stream one way, the middle row streams the other. Each row is a seamless loop
translating between 0 and −50% of its doubled width over 50000ms, linear,
infinite (measured in the rendered page for both directions; see §8A). One row
was observed paused at rest in the load snapshot while the others ran, so
pausing a row until its chapter is on screen is faithful behaviour. Marquee
text must not be announced repeatedly by assistive technology: mark the
duplicated repetitions aria-hidden and keep one real link per flavour.

Between chapters, full-bleed placeholder photographs (lakeshore, forest path,
alpine hut, hands holding a chilled bottle) act as breathing spaces, some with
a short caption in the mono accent. Scroll-scrubbed reveals move panels
vertically by up to a full viewport height and un-blur them as they arrive,
with children staggered at 250ms-equivalent intervals in the scrub timeline
(script literal; because it is scrubbed, treat the real-time duration as not
recorded).

## §6 Tasting case and newsletter band

After the flavour cards' first appearance, a wide banner promotes the mixed
case: three short verbs and an invitation, in the spirit of "Explore. Research.
Taste. Try the TASTING CASE", set as one large uppercase link over a frosted or
flavour-tinted panel with a placeholder image of the case. It is a single
generous click target with a hover colour transition.

The newsletter also appears as an in-page band (separate from the header
panel): a headline about exclusive offers, the same name/email/consent form
shape as §3, and the same success state. Keep the two forms' behaviour
identical; submitting either shows the success message in place without a page
reload. Fictional contact details, if shown, use `.example` addresses only,
for example `hello@tarnwick.example`.

## §7 Manifesto, benefits, vitamins and packaging

The remaining chapters are editorial, alternating frosted text panels with
placeholder photography:

- **Target zero.** A headline in the spirit of "The rest is zero", a paragraph
  explaining that the drink is crafted with nothing to hide — no sugars,
  carbohydrates, fats or alcohol, natural ingredients, no colourants, naturally
  lactose-free and vegan friendly — and a row of four big zero stats:
  "Zero Alcohol", "Zero Colouring", "Zero Kcal", "Zero Sugar", each with an
  oversized numeral or word in the display sans.
- **Flower power (benefits accordion).** An intro paragraph about cone-flower
  extract, flavonoids and alpha/beta acids, then an accordion of seven benefit
  rows, each a full-width uppercase button ending in a ">" marker: antioxidant
  properties; anti-inflammatory properties; antifungal and antibacterial
  action; digestive system support; calming and relaxing properties; heart
  benefits; hormonal support. Expanding a row reveals a short paragraph and a
  fictional study citation (invent author names, years and journal-style titles;
  never copy real citations). Only one row needs to be open at a time; the
  expand/collapse timing was not recorded, so use a calm height/opacity tween
  around the 300ms family used elsewhere.
- **Fit for purpose (vitamins).** A short line about supporting functional
  needs, then five large uppercase labels in a row or wrap: Vitamin C, Vitamin
  B Group, Folic Acid, Magnesium, Potassium. Treat them like a spec sheet:
  mono-accent annotations, hairline dividers in mist grey.
- **Ready to go (packaging).** A chapter about the aluminium bottle: light to
  carry, sturdy against falls and impacts, protects the drink from sunlight,
  keeps it fresh, infinitely recyclable under a "leave no trace" motto, with a
  screw cap that reseals and lets the empty bottle become a water bottle or
  case. Pair the copy with placeholder images of the bottle in a backpack side
  pocket and on a summit cairn.

## §8 Footer

The footer is a frosted bar echoing the header: full width with 8px padding on
small screens and 16px on large, translucent pale-grey fill, heavy backdrop
blur, about 12px radius, ink text. Inside, a grid (six columns on large
screens) of uppercase links — Contacts, Privacy Policy, Refund Policy, Shipping
Policy, Terms of Service, Credits — and the wordmark logo at about 80px wide on
the right. Links are placeholders (`#` or `.example`); the Credits link may
point at `https://studio.example`. No social icons, no legal small print beyond
the link row, no cookie or consent elements of any kind.

## §8A Motion Table

Evidence priority: rendered-page observation first, then measured stylesheet values,
then script literals. Rows marked "script literal" come from the page's own
code; scrubbed timelines have no honest millisecond value, so those say so.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load, looping | Loader cursor block | Hard blink, opacity 1 → 0 at the halfway point | 500ms, infinite | linear | Rendered page |
| Chapter on screen, looping | Flavour marquee rows (forward) | Translate 0 → −50% of doubled track | 50000ms, infinite | linear | Rendered page |
| Chapter on screen, looping | Flavour marquee row (reverse) | Translate −50% → 0 of doubled track | 50000ms, infinite | linear | Rendered page |
| Panel open/close | Header logo link | Opacity fade | 200ms | ease-in-out | Rendered page |
| Load complete | Loading curtain → header | Morph/flip reshape, content cross-fade | 1800ms | expo in-out | Script literal |
| Panel open/close | Products / cart / subscribe panels | Slide and fade | 300–400ms | power2 in-out / power2 out | Script literal |
| Panel open | Panel children | Staggered entrance | 100ms stagger | not recorded | Script literal |
| Scroll | Chapter panels | Rise up to one viewport height, un-blur | scrubbed — not recorded | linear (scrub) | Script literal |
| Scroll | Chapter panel children | Staggered rise | 250ms-equivalent stagger in scrub timeline — real time not recorded | not recorded | Script literal |
| Scroll | Hero scene | Slow fade of hero layer | scrubbed — not recorded | linear (scrub) | Script literal |
| Hover / state change | Buttons, links, cards | Colour transition | 300ms | default ease | Measured stylesheet (46 elements) |
| Hover / state change | Scrim behind panels | Opacity and blur transition | 300ms | default ease | Measured stylesheet |
| State change | Sliding indicator elements | Left-position transition | 500ms | default ease | Measured stylesheet |
| State change | Fading elements | Opacity transition | 400ms | default ease | Measured stylesheet |
| Looping | Generic marquee utility | Translate 0 → −100% | 12000ms, infinite | linear | Measured stylesheet |
| Looping | Soft blink utility | Opacity 1 → 0.3 → 1 | 1500ms, infinite | ease-in-out | Measured stylesheet |
| Looping | Glow pulse utility | Opacity and shadow pulse | 2000ms, infinite | ease-in-out | Measured stylesheet |
| Looping | Spinner utility | Full rotation | 1000ms, infinite | linear | Measured stylesheet |
| Load | Loader letters | Sequential reveal | not recorded | not recorded | — |
| Click | Benefits accordion rows | Height/opacity expand | not recorded | not recorded | — |
| Hover | Flavour cards | Any lift/scale | not recorded | not recorded | — |

Notes for the builder: the 50000ms marquee loop is deliberately glacial — the
giant flavour names drift rather than race. The loader blink is a hard cut at
the midpoint, not a fade. The curtain morph is the signature moment; give it
the full 1800ms and the expo in-out curve. Everything scroll-driven is scrubbed
to scroll position, so it must reverse cleanly when scrolling back up.

## Responsive

Verified at desktop 1440×900 in the rendered desktop pass. A rendered mobile pass did
not complete (the page is extremely tall and the scroll pass timed out), so
mobile behaviour below is inferred from the page's own responsive classes,
not from a rendered mobile pass — treat exact mobile
spacing as unverified.

- Breakpoints in the stylesheet cluster at 40rem, 45em, 48rem/48em, 64rem,
  80rem and 96rem; the main layout switch is the large breakpoint at 64rem.
- Header: full-width, bottom-docked, 8px page padding below large; auto-width,
  centred, vertically centred in its fixed layer, 16px padding at large. Logo
  80px below large, 150px at large. Header gaps grow from 8px to 32px.
- Flavour cards: horizontal scroll row with 66%-width cards below large;
  three equal columns at large. Card buttons gain vertical padding at large.
- Scrim: ink 10% below large, ink 40% at large.
- Footer link grid: stacked/wrapped below large, six columns at large.
- Giant marquee type stays around 8rem; on narrow screens let rows overflow
  horizontally inside their clipped tracks rather than shrinking the type.
- Chapter wrappers use small-viewport-height units (svh) so mobile browser
  chrome does not cause jumps; keep that.

## What does not exist

- No cookie banner, consent dialog, age gate or marketing pop-up.
- No prices on the homepage, no add-to-cart buttons outside the empty cart
  drawer, no checkout.
- No hero headline longer than a short promise line; no sub-headline paragraph
  in the hero.
- No testimonials, reviews, star ratings, press logos or social-media feed.
- No blog, news section or article cards.
- No search box, no account/login links, no wishlist.
- No cast shadows of consequence, no gradients as decoration (photography and
  flavour colour carry the visuals), no rounded-corner images inside cards
  beyond the card's own clipping.
- No footer newsletter form (the newsletter lives in the header panel and the
  in-page band), no sitemap columns, no payment icons.
- No real brand names, product names, study citations, email addresses or
  external links anywhere; fictional `.example` placeholders only.

## Build

Build a single static page (one HTML file with embedded or linked CSS/JS is
fine). Structure it as: loading curtain; scrim; fixed header layer with the
three panels; hero with placeholder scene; tasting-case banner; newsletter
band; scroll chapters (manifesto, flavour marquees, target zero, benefits
accordion, vitamins, packaging) with placeholder photography between them;
footer bar. Implement smooth scrolling with inertia and scroll-scrubbed chapter
reveals, the curtain-to-header morph, panel open/close with stagger, the
accordion, and form success states in vanilla JavaScript or with a small
animation library. Use CSS custom properties for the six measured colours and
derive every tint by opacity. Placeholder boxes must be clearly labelled with
their intended subject and aspect ratio. Keep total page height in the same
spirit as the original — many viewport heights of scroll — without making
content unreachable: every chapter's copy must be readable at some scroll
position, and keyboard focus must never land on off-screen marquee duplicates.

## Verify

- Curtain shows the blinking block at 500ms and morphs into the header over
  about 1800ms; smooth scrolling starts only afterwards.
- Header is a frosted 80px-radius pill; Products, cart and Subscribe panels
  open over the scrim one at a time and close on scrim click or re-click.
- Flavour cards show square placeholders, tasting lines and flavour-coloured
  pill buttons using only the measured hex values.
- Marquee rows repeat each flavour name about fifteen times at roughly 8rem,
  alternate direction, and loop seamlessly over 50000ms linear.
- Zero stats, seven accordion rows with fictional citations, five vitamin
  labels and the packaging chapter are all present and readable.
- Only the six measured hex values appear in the stylesheet; no other hex
  codes, no real brand words, no non-`.example` addresses.
- No cookie/consent/age-gate element exists anywhere in the document.
- With reduced motion enabled, marquees and blinking stop and all content is
  visible without scrolling choreography.
- At 1440×900 the layout matches the desktop description; at 390×844 the
  header docks full-width, cards peek-scroll, and nothing overlaps the footer.
