---
title: Sorrel and Stone Packaging
sourceUrl: https://yucca.co.za/
siteType: E-commerce
author: tole
tags: packaging, e-commerce, sustainability, b2b, food-industry
---

# Sorrel and Stone Packaging

## Role

You are a senior front-end developer and interaction designer rebuilding a
single long-form marketing homepage for a fictional sustainable packaging
supplier. You work from this specification alone. Every brand name, person,
product, price, statistic and sentence of copy in the finished page is
invented for this build; nothing is copied from any real company. Where this
specification gives a measured value — a colour, a duration, an easing curve,
a breakpoint — use it exactly. Where it says a value was not recorded, choose
a restrained equivalent in the same spirit and do not present your choice as
measured fact in comments or visible copy.

## Goal

Build one polished, responsive homepage for "Sorrel & Stone", a fictional
supplier of food, produce and custom-branded packaging for cafés, food
processors and growers. The page must feel calm, confident and quietly
premium: generous whitespace, a deep-green and warm-cream palette, large
friendly grotesque headlines, rounded imagery, pill buttons with a rolling
text hover, three expandable industry panels in the hero, a scrolling values
marquee, a mission/vision block, a small product row with prices, a custom
packaging call to action, a standards/certifications strip, an FAQ accordion
and a full footer. It is a front-end replica exercise only: no real shop,
cart, checkout, account system or form submission is required, but every
control must look and behave as specified, with placeholder destinations.

## Rules

- One page, built with semantic HTML, modern CSS and vanilla JavaScript (a
  small animation helper library is acceptable, but nothing may depend on a
  network call at runtime).
- All copy is fictional and written by you in the voice described here. Do
  not reuse sentences, slogans, product names or prices from any real site.
- All imagery is a labelled placeholder box: a softly tinted rounded
  rectangle carrying a short caption such as "Placeholder — hands sealing a
  kraft tray". Never hot-link real photography and never use a real logo.
- Contact details use `.example` addresses only, for example
  `hello@sorrelstone.example`. Links point to `#` fragments or `.example`
  destinations, never to real domains.
- Do not build a cookie banner, consent dialog, age gate, newsletter popup
  or any other consent/notice overlay. A slim announcement bar at the very
  top is part of the design and is specified below; it is dismissible and
  purely informational.
- Respect `prefers-reduced-motion`: disable the marquee drift, the pulsing
  indicator and all reveal translations, leaving content fully visible.
- Keep the page accessible: visible focus rings, real buttons for toggles,
  `aria-expanded` on accordion and menu controls, alt-style captions on
  placeholders, and colour contrast that passes WCAG AA for body text.
- Do not invent extra sections, testimonials, client logos, awards or
  statistics beyond what is specified here.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven colours, plus black and white where
a neutral is unavoidable:

- Deep forest green `#12271D` — primary dark surface: footer, dark panels,
  headline text on light backgrounds.
- Thyme `#616958` — secondary green for supporting text, borders and
  inactive states.
- Olive mist `#BFC0AC` — soft green-grey for placeholder fills, dividers
  and quiet backgrounds.
- Pebble `#E5E6D9` — pale sage section background.
- Almond `#F7F4E9` — warm cream page background.
- Porcelain `#FFFDF5` — near-white card and header background.
- Rust `#BF6437` — the single warm accent: eyebrow labels, active dots,
  price highlights and hover fills. Use it sparingly.

Type character: one humanist grotesque family throughout — open apertures,
slightly soft terminals, medium weight for headlines rather than extra-bold.
Do not name or load any proprietary typeface; pick a freely available
grotesque with that character and a system sans fallback. Headlines are
sentence case, tight line-height (about 1.05), slight negative tracking.
Body text sits around 16–18px with a relaxed 1.55 line-height. Eyebrow
labels are small (about 12–13px), uppercase, letter-spaced, in rust or
thyme. Buttons are 14–15px medium weight. The layout container is wide —
about 1360px maximum — with fluid side gutters, a 16px base gap rhythm,
cards rounded at about 16px, small controls at about 8px, and pill buttons
fully rounded.

## §2 Announcement bar and header

A slim announcement bar sits above everything: deep forest green background,
porcelain text at about 13px, centred, one line on desktop reading
something like "Harvest-season hours: orders placed by Friday ship the
following Monday · The online shop stays open". A small close button at the
right edge dismisses it and the header slides up to fill the space.

Below it, a sticky header on porcelain with a hairline bottom border in
olive mist. Left: the wordmark "Sorrel & Stone" in the headline grotesque
with a small leaf-like arrow mark drawn as inline SVG. Centre: primary
navigation — Shop, Solutions, Company, Sustainability, Contact — where Shop
and Solutions open dropdown panels on hover (desktop) listing fictional
sub-categories such as "Cups & lids", "Trays & tubs", "Bags & pouches",
"For cafés", "For processors", "For growers". Right: a search icon button,
an account icon button, a cart icon button with a small rust count badge,
and a pill button "Get a quote" in deep forest green. On scroll the header
compacts slightly (reduced vertical padding) and gains a soft shadow and a
translucent backdrop blur. Below the main breakpoint the navigation
collapses behind a burger button opening a full-height panel; submenu items
are reached by tapping a row, with a back button returning to the top level.

## §3 Hero with industry panels

The hero opens on the almond background. A rust eyebrow reads "Packaging for
food, produce & custom brands". The headline, in very large deep-green type
across two or three lines, reads: "Packaging that performs, made for people
who feed people." A short supporting paragraph follows, then two buttons: a
filled deep-green pill "Shop the range" and an outlined pill "Talk to our
team". A small pulsing dot with the caption "Now shipping nationwide" sits
beneath, the dot breathing gently on a loop (see §8A).

The lower half of the hero is three tall industry panels side by side —
"Food service", "Food processing" and "Agriculture" — each a rounded
placeholder image panel with a title, two lines of copy and a "Tell me more"
text link with an arrow. On desktop, hovering or focusing a panel expands
it smoothly while its siblings narrow, revealing the full copy; the active
panel's title slides up and its link text rolls. On touch devices the
panels stack and tapping one expands it. Copy for each panel is two or three
invented sentences: cups, tubs and bowls that carry a café's brand;
leak-resistant trays that keep prepared meals fresh from freezer to oven;
crisp, retail-ready punnets that protect a harvest from field to shelf.

## §4 Values marquee

Directly under the hero, a deep-green band carries an endlessly scrolling
marquee of short value words separated by small rust dots: "Rewards",
"Trade portal", "Quality", "Branding", "Custom moulds", "Sustainable
materials", "Innovation", "Partnerships" — then the same list repeated so
the loop is seamless. Text is porcelain, medium weight, about 18px. The
marquee drifts at a constant, unhurried speed, pauses on hover, and stops
entirely under reduced-motion. It is decorative: mark the duplicate list
`aria-hidden`.

## §5 Shop call to action and solutions

A centred statement section on porcelain: a large headline such as "Set the
standard in your aisle. We will help your products be remembered." with a
single outlined pill button "Browse bestsellers". Below it, the three
industries return as a calmer editorial row — three columns, each with a
numbered eyebrow (01 / 02 / 03), the industry name, a paragraph of invented
copy and a "Tell me more" link. Columns reveal in a gentle stagger as they
enter the viewport. Hairline dividers in olive mist separate the columns on
desktop; they stack with dividers between them on mobile.

## §6 Mission and vision

A pebble-background section headed "Committed to doing it properly, always
improving", with a short paragraph and an outlined "About us" pill. Two
cards sit side by side on porcelain: "Our mission" and "Our vision", each
introduced by a small rust dot beside its title and two or three invented
sentences — supplying compliant, dependable packaging from trusted makers;
becoming the supplier food businesses call first, known for honest
materials and reliable supply. Cards have 16px rounding, generous padding
and a barely-there shadow. They fade and rise into place on scroll.

## §7 New products

A section headed "New products" with a "View all" link at the right. Four
product cards in a row (two on tablet, one-and-a-peek scroll row or single
column on small phones). Each card: a rounded placeholder image area in
olive mist with a caption, a fictional product name ("Stoneware-look fibre
tubs, 500 ml", "Kraft window pouch, medium", "Double-wall ripple cup,
350 ml", "Compostable salad bowl with lid"), a one-line descriptor, a price
in rand-style formatting invented for the exercise (for example "R 189.00"
per pack — clearly fictional), and a small outlined pill "Add to basket"
that fills with rust on hover. Card images scale very slightly on hover
inside their clipped frames. Prices and names must not match any real
catalogue.

## §8 Custom packaging call to action

A full-width deep-green panel with rounded corners inset from the page
edges. Eyebrow in olive mist: "Custom solutions". Headline in porcelain:
"Brands that grow invest in packaging made only for them. Let us help bring
yours to life." A wide placeholder image band beneath the headline shows a
caption such as "Placeholder — printed cups and trays on a studio table".
Under it, one line — "Not sure what is possible? Ask us." — and a porcelain
pill button "Start a custom project" whose hover fill is rust. The panel
reveals with a slow clip or rise as it enters the viewport.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured
stylesheet values, then script literals. Anything not observed is marked
"not recorded" and must be implemented restrainedly, not presented as
measured. One easing curve dominates the whole page:
`cubic-bezier(0.22, 1, 0.36, 1)` — a long, soft ease-out. Use it for every
transition below unless a row says otherwise.

| Element / trigger | Property | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|
| Scroll-reveal images entering viewport | opacity | 800 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Most frequent reveal; lazy images fade in once loaded |
| Scroll-reveal blocks (cards, columns) | transform + opacity | 600 ms | staggered 20 / 40 / 60 / 80 / 140 / 160 ms | cubic-bezier(0.22, 1, 0.36, 1) | Sibling stagger in small steps |
| Hero headline / intro elements | transform | 1000 ms | 0–200 ms | cubic-bezier(0.22, 1, 0.36, 1) | Slower, grander entrance; one element measured at 1600 ms |
| Pill button hover | transform (rolling label) | 500 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Label rolls up, duplicate label rolls in; fill span rises with it |
| Button background / colour hover | background-color, color | 600–800 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Outline buttons fill on hover |
| Industry panel expansion (desktop hover) | transform, opacity, width/height | 800–1000 ms | 0–100 ms | cubic-bezier(0.22, 1, 0.36, 1) | Active panel widens, siblings narrow, title and link slide |
| Industry panel change (mobile tap) | transform + opacity | 700 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Panel content cross-fades and shifts; arrow indicator moves |
| Header compacting on scroll | padding-top, backdrop-filter, background-color | 400–800 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Header shrinks and blurs once scrolled |
| Announcement bar dismissal | transform / opacity / clip-path | 400 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Bar collapses, page slides up |
| Pulsing status dot | transform / opacity (pulse keyframes) | 1200 ms, infinite | 0 ms | ease-in-out per keyframe | Gentle breathing loop in hero |
| Values marquee drift | transform | not recorded | 0 ms | linear (assumed; not recorded) | Constant-speed loop, pause on hover |
| Image hover zoom in cards | transform | 600 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Slight scale inside clipped frame |
| FAQ accordion open/close | height / opacity | not recorded | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) (assumed) | Use about 400–600 ms to match page rhythm |
| Dropdown / mobile menu panels | transform + opacity | 500–600 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Panels slide and fade; submenu back button returns |
| Scripted hero/scroll sequences | transform / opacity | 800 / 1200 / 1600 ms literals observed | varies | soft ease-out family | Longer choreographed moves use these steps |
| Page-load intro overlay | — | not recorded | — | — | No loader is to be replicated; content appears directly |

General motion character: everything eases out long and soft; nothing
bounces, spins (except the pulsing dot's breathing) or moves faster than
about 400 ms. Reveals happen once and stay. Hover states are smooth rolls
and fills rather than instant swaps.

## §9 Standards strip

A porcelain section headed "Factory & product standards" with one sentence
about partner makers being held to the same bar. Below, a wrapped row of
small outlined badges — invented-but-generic standard names presented as
text chips, for example "Food-contact safe", "Compostable certified",
"Recycled content", "Responsible forestry", "Quality managed",
"Environmental managed", "Food safety managed". Chips are pill-shaped,
thyme text, olive-mist borders, and fill softly on hover. Do not reproduce
real certification logos or claim real accreditations for the fictional
brand; keep the chips generic.

## §10 Frequently asked questions

A two-column section: left, the heading "Frequently asked questions" and a
"View all" outlined pill; right, an accordion of five invented questions
with concise answers — what range is supplied, whether nationwide delivery
is offered, whether export orders are possible, how bulk and multi-branch
ordering works, and which sustainable material options exist. One item open
at a time; the plus icon rotates to a cross; height animates smoothly (see
§8A). Answers are two or three sentences each, in a helpful, plain voice.

## §11 Footer

Deep forest green footer. Top area: the wordmark and a one-line statement
("Made for people who feed people."), then link columns — Shop, Solutions,
Company, Support — each with four or five fictional links, and a contact
column with `hello@sorrelstone.example`, a fictional phone number in
`+27 00 000 0000` style clearly presented as placeholder, and a fictional
street address. A newsletter row offers an email input and a rust pill
"Subscribe" that, on submit, shows an inline thank-you message without
sending anything. Bottom bar: copyright line with the fictional brand and
year, plus Privacy, Terms and Delivery links. All footer links are `#` or
`.example` destinations.

## Responsive

One main breakpoint governs the layout: at and below about 1099px the design
switches to its compact form — navigation collapses to the burger panel,
the hero panels stack and expand on tap, product cards go two-up then
one-up, mission/vision cards stack, the FAQ becomes single-column, and
headline sizes step down. Above that width the full desktop composition
applies, with the container capped near 1360px. A further small-phone
adjustment near 499px tightens gutters and type. The page is long — roughly
6800px tall at desktop size and 8000px at phone size in the reference
render — so vertical rhythm and reveal-on-scroll matter more than fitting
anything above the fold beyond the hero. Tablet widths between the two
regimes were not separately verified; interpolate sensibly using the same
breakpoint. Touch targets stay at least 44px. Nothing may overflow
horizontally at 390px width; the marquee and product row are the only
intentionally clipped horizontal elements.

## What does not exist

- No cookie or consent banner, preferences dialog or tracking notice of any
  kind.
- No real shop functionality: no working cart drawer with totals, checkout,
  payment, account login, order tracking or search results — icons and
  buttons are presentational with placeholder destinations.
- No testimonials, client logo wall, press mentions, awards, star ratings
  or review counts.
- No blog, news grid, careers section, store locator or map.
- No video, autoplay media, background music or sound of any kind.
- No chat widget, popups, exit-intent overlays or promotional modals. The
  slim announcement bar in §2 is the only dismissible notice.
- No dark-mode toggle; the palette in §1 is the only theme.

## Build

Build a single self-contained page. Structure it semantically: announcement
bar, header with nav, main containing hero, marquee, statement, solutions,
mission/vision, products, custom call to action, standards and FAQ, then
footer. Implement reveals with an intersection observer adding a class
once; implement panel expansion, accordion, menus and the announcement
dismissal with small, dependency-free scripts. Define the seven palette
colours and the shared easing curve as CSS custom properties and reference
them everywhere — no stray hex values outside the token definitions. Use
placeholder boxes with captions for every image. Keep all copy fictional,
all links `#` or `.example`, and the whole page usable with JavaScript
disabled except for the interactive toggles, which must degrade to visible
content rather than hidden content.

## Verify

Check the finished page against this list before calling it done:

1. Palette: only the seven specified hex values (plus black/white neutrals)
   appear, defined once as tokens.
2. Type: one humanist grotesque character throughout, sentence-case
   headlines, no proprietary font named or loaded.
3. Hero: three industry panels expand on hover (desktop) and tap (mobile)
   with the §8A timings; pulsing dot loops at 1200 ms.
4. Buttons roll their labels and fill on hover over about 500–600 ms with
   the shared easing curve.
5. Marquee loops seamlessly, pauses on hover, and stops under
   reduced-motion.
6. Reveals fire once, staggered in small delay steps, never hiding content
   if scripts fail.
7. Header compacts and blurs on scroll; announcement bar dismisses cleanly;
   mobile menu opens, drills into submenus and returns via its back button.
8. FAQ accordion opens one item at a time with rotating icon.
9. At 390px wide there is no horizontal scrolling, tap targets are at
   least 44px, and every section stacks in the order specified.
10. No cookie banner, popup, real brand name, real price, real photograph
    or non-`.example` contact detail appears anywhere on the page.
