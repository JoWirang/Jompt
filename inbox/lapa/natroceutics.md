---
title: Verdalis Botanical Therapeutics
sourceUrl: https://natroceutics.com
siteType: E-commerce
author: tole
tags: supplements, botanical, editorial, wellness, product-catalog
---

# Verdalis Botanical Therapeutics

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing homepage for a fictional nature-based therapeutics
brand. Work from this specification alone. Every brand name, product name,
person, address, and line of copy below is fictional and must be used as
written or paraphrased in the same spirit; do not substitute any real
company, product, or place name.

## Goal

Build one long, calm, editorial homepage that sells practitioner-grade
botanical supplements without looking like a discount pharmacy. The page
must feel like a printed field journal crossed with a quiet gallery:
generous off-white space, deep forest green, very large light-weight
headlines, hairline rules, small uppercase labels, full-bleed nature
imagery, three featured products, a founder-story section, a regeneration
pledge section, and an unusually rich footer that doubles as a complete
product index. The visitor should understand within one screen that this
is a premium, science-led, nature-first range, and should be able to reach
the full catalogue, the story page, the regeneration page, a contact page,
and a region picker from the header at all times.

## Rules

- One page only. Header links, product cards, and footer links may point to
  in-page anchors or to placeholder routes such as `/products`,
  `/journey`, `/regeneration`, and `/contact`; do not build those pages.
- Use only the measured palette in §1. Do not add accent colours, gradients
  for decoration, drop shadows for cards, or rounded pill buttons.
- All imagery is a labelled placeholder box: a flat tinted rectangle with a
  small centred caption naming what the photograph would show (for example
  "Placeholder: mist over fern gully, dawn"). Never hotlink stock photos
  and never leave an empty grey box without its caption.
- The hero background is a muted, looping, autoplaying nature film; render
  it as an animated placeholder panel (slow drifting layered shapes in the
  palette greens) with a poster caption, because no real footage ships
  with this build.
- Contact details use `.example` addresses only, for example
  `hello@verdalis.example`. Never use a real-looking domain.
- No cookie banner, consent wall, newsletter pop-up, chat widget, age
  gate, or location pop-up of any kind.
- Motion must follow the §8A Motion Table exactly. Where the table says
  "not recorded", either omit the animation or use a plain instant state
  change; never invent a duration.
- Respect `prefers-reduced-motion`: disable the marquee, parallax, smooth
  scrolling, and reveal animations, and show all text in its final state.
- Everything must be keyboard reachable, with a visible focus outline in
  deep green, and the region dropdown and mobile menu must close on
  Escape and return focus to their trigger.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no others:

- Deep forest green `#1d4130` — primary brand colour: header text, footer
  background, buttons, hairlines on light ground, link underlines.
- Darker transition green `#132e22` — the full-screen page-transition
  panels and the deepest footer strip.
- Warm off-white `#eeebe1` — the page ground and the text colour on green.
- Muted stone `#cfcab8` — secondary panels, image placeholder tint,
  dividers on off-white, disabled-looking labels.
- Deep product blue `#133459` — used sparingly, only as the tint behind
  one featured product placeholder and its small label, to suggest a
  single contrasting product family.
- White `#fff` — card faces and text on the darkest green.
- Black, described in words only — body copy on off-white is near-black
  rather than pure black in feel; keep it soft and warm.

No other hex values may appear. Tints must come from opacity of the above
over off-white or green.

Type character: a neutral grotesque sans in the Helvetica tradition —
flat terminals, even stroke, tight apertures — set light for display and
regular for body. Do not name or load a proprietary typeface; use a system
grotesque stack. Display headlines are very large (roughly 3.75rem on
desktop, scaling down fluidly), light weight, tight line-height around
1.05, slight negative letter-spacing, sentence case, never bold. Section
headlines repeat that voice. Body copy is 1rem to 1.25rem, line-height
about 1.5, maximum measure near 34rem. Eyebrow labels, nav items, footer
index entries, and button text are small (0.875rem), uppercase, with wide
letter-spacing around 0.08em. Numerals in the footer index are tabular and
set in the same small uppercase style, zero-padded to two digits.

Layout rhythm: a wide container with side padding near 2.5rem on desktop
and 1.25rem on mobile; sections separated by hairline rules in green at
low opacity; vertical padding generous, roughly 7rem to 10rem per major
section on desktop. Corners are square everywhere except the featured
product image holders, which round only on hover (see §8A).

## Header and region picker

A fixed header, transparent over the hero and settling onto off-white as
the page scrolls. Left: the wordmark "Verdalis" in green, set as a simple
logotype with a small leaf-like notch described in the placeholder caption
rather than drawn as a detailed logo. Centre-right: uppercase nav links
"Products", "Journey and Purpose", "Regeneration", "Contact", each with a
1px underline that rises into place on hover (see §8A). Far right: a
"Locate" trigger with a small rotating chevron. Opening it reveals a
full-width dropdown panel on off-white, grouped by region with small
uppercase region headings — Africa, Europe, Iceland and Ireland, United
Kingdom, Asia, Australasia, Middle East — and under each, fictional
stockist country names in a multi-column list. Each entry is a plain text
link; none of them navigates anywhere real. The dropdown opens on click,
closes on Escape, on outside click, and when scrolling begins.

Header behaviour on scroll: scrolling down past roughly the first 100px
slides the whole header up out of view; scrolling up brings it back. The
slide is a 600ms ease-in-out transform (measured; see §8A). On mobile the
header collapses to the wordmark on the left and a text button reading
"Menu" on the right; tapping it toggles the label to "Close" and opens a
full-screen green overlay containing the same four nav links in large
type, the region list grouped as above, and the contact email
`hello@verdalis.example` at the foot. Body scroll locks while the overlay
is open.

## Hero — parallax intro

The first viewport is a full-height scene. Behind everything, the looping
nature film placeholder: layered soft shapes suggesting canopy light and
slow water, drifting very slowly, with a small caption in a corner,
"Placeholder: looping canopy film, muted". Over it, left-aligned, the
headline in three to four lines: "Enhancing your experience of health
through nature-based therapeutics and nutrition." The headline words start
masked below their line boxes and rise into place on load (initial state
measured; duration not recorded — see §8A). Beneath it, a short paragraph
at 1.25rem: "We are here to deliver the best available nature-based
therapeutics the world's leading experts have to offer." In the lower
corner, small uppercase meta text: the brand name and a copyright year.
A thin down-arrow sits at the right edge, inviting scroll; it is
decorative and not a button. The hero image layer parallaxes against the
scroll at a slower rate than the text (a lag factor near 0.15 was
measured in the source markup; the exact visual rate is a judgement call,
keep it subtle). A custom cursor dot may follow the pointer on
fine-pointer devices only, as a small green circle that grows slightly
over links; it must never replace the native cursor for keyboard users
and must disappear on touch devices.

## Featured products

On off-white. A two-column intro row: left, the headline "For those who
expect the best of what is possible, without compromise."; right, a
paragraph: "Developed by leading independent experts, our products are
designed for integrative healthcare practitioners who need therapeutics
they can rely on to enhance their patients' health." Below, three product
cards in a row, separated by hairlines rather than gaps and shadows. Each
card: a tall portrait placeholder image (caption naming the fictional
pack shot, for example "Placeholder: amber jar among broad green leaves"
— keep captions generic botanical scenes), then the product name in
1.25rem, then a one-line claim in small uppercase, then a small plus sign
at the card's corner. The three fictional products are:

1. "Somnia Root Bioactive" — claim "High bioavailability and leading
   potency".
2. "Glyco-Balance Complex" — claim "Increased bioavailability".
3. "Golden Root Complete" — claim "Delivers over seven times more
   bioactive golden root" (write the multiplier in words; do not present it
   as a verified medical figure, and add a small footnote line under the
   grid: "Claims shown are illustrative placeholder copy.").

Hover behaviour is the signature interaction of this section: the image
holder's corners round from square to a generous radius while an extra
info strip under the name expands from zero height to reveal a short
second line, and the product name gains an underline. All three changes
run at 300ms ease, with the info strip's height change at 700ms on a
strong ease-out curve (measured; see §8A). On touch devices the extra
line is simply always visible. Under the grid, centred, a text button
"View complete product range" preceded by a small dot marker, linking to
`/products`.

## Journey and purpose

A two-column section, text left, image right. Headline: "Our journey
began when those closest to us fell ill." Body copy, two short paragraphs
in a warm first-person plural voice: being told nothing more could be
done, refusing that ending, finding an unexplored path, and inviting the
reader to join. Keep it under ninety words and entirely fictional. A text
button "More about our journey" with the same dot marker links to
`/journey`. The right column is a tall portrait placeholder ("Placeholder:
hands holding seedlings in morning light") that parallaxes gently against
scroll, starting offset downward and settling as it enters. A hairline
rule closes the section.

## Regeneration

A full-width deep-green band. One very large headline across most of the
width: "We strive to reduce our impact on the environment wherever
possible, actively pursuing and committing to the process of renewal and
restoration." Under it, a text button "View our initiatives" in off-white
with an underline that rises on hover, linking to `/regeneration`. The
band is otherwise empty — the scale of the type against the green is the
entire design. Keep at least 7rem of vertical padding so it reads as a
pause in the page.

## Footer — marquee, index, and initiatives

The footer is deep green with off-white text and is deliberately the
largest structure on the page.

First, a marquee strip: the phrase "Nature-based therapeutics" repeated
with a small circular separator, scrolling horizontally in a seamless
linear loop at 14 seconds per cycle (measured; see §8A). It pauses under
reduced-motion settings and is aria-hidden, since it repeats decorative
text.

Below, a grid of columns divided by hairlines. Column one: the four nav
links stacked (Contact, Journey and Purpose, Products, Regeneration),
then a fictional address block — "Unit 4, Fernwood House, 8 Meadowgate
Road, Riverton", with no postcode — then "Tel: +00 000 000 0000" as an obviously fictional
number and the email `hello@verdalis.example`. Social links listed as
text: Instagram, Facebook, LinkedIn, each pointing to `#` with an
aria-label naming the fictional profile. Column two, headed "Products",
is a scrollable index of thirty fictional product names, each row showing
the name left and a zero-padded number right, separated by hairlines.
Invent thirty plausible botanical supplement names in the same naming
pattern as the featured three (for example "Magnesium Trace Complex",
"Lion's Mane Bioactive" is a generic ingredient phrase but prefer invented
combinations such as "Focus Mane Bioactive", "Omega Pure and Wild",
"Zinc Bioactive", "Saffron Calm Bioactive", "Rhodiola Trail Bioactive",
"Quercetin Bioactive", "Green Tea Leaf", "Milk Thistle Guard",
"Vitamin C Complete", "Creatine Bioactive", "Theanine Still Bioactive",
"Glutathione Advanced", "Bergamot Heart Complex", "Co-Enzyme Q10
Advanced", "NAD+ Renewal Complex", "NMN Advanced", "NRF2 Shield Complex",
"B-Complex Activated", "Alpha Lipoic Bioactive", "Propolis Mile",
"Golden Root Fortified", "Omega 3 Fortified", "Opti-Vita Complex",
"Salvestra", "Ashwa Calm Bioactive" — avoid reusing the featured names
verbatim more than once). Hovering a row highlights it and swaps a
preview placeholder image in the adjacent column to that product's
caption; the swap is instant or 300ms opacity (see §8A). The list scrolls
within its column with a thin styled scrollbar and a "Scroll to view
more" hint at its foot. Column three holds that preview placeholder,
captioned per hovered product, defaulting to "Placeholder: full range on
stone shelf". Column four, headed "Regeneration", lists six numbered
initiatives, each a row with a zero-padded number: "Environmental
regeneration through tree planting", "Packaging that is fully
recyclable", "Removal of single-use forever items", "Working with
environmentally responsible partners", "Education and awareness
programs", "Constant state of self-improvement and assessment". Hovering
an initiative likewise swaps the preview caption. The bottom bar carries
"© 2026 Verdalis. All rights reserved.", links "Privacy Policy" and
"Terms and Conditions" pointing to `#`, and a small credit line
"Website by Studio Fern" as fictional attribution.

## Page transition

Internal link clicks are intercepted by a three-panel wipe: three vertical
panels in the transition green sweep across the screen, the page changes
behind them, and they sweep away. The intro phase is budgeted at 1000ms
and the exit phase at 1150ms (measured script literals; see §8A). In this
single-page build, implement the wipe on nav and button clicks and then
scroll to the target anchor instead of navigating, so the effect is
demonstrable without leaving the page. Scroll locks during the wipe.
Reduced-motion users get an instant jump with no panels.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured
stylesheet values, then script literals. Anything else is "not recorded"
and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Footer marquee strip | Horizontal loop, seamless repeat | 14000ms | linear, infinite | Rendered capture, both viewports |
| Hover | Nav, footer, and social link underlines | 1px rule rises 5px and fades in | 300ms | ease | Rendered capture (opacity and transform transitions) plus stylesheet |
| Hover | Featured product image holder | Corners round from square to about 30px radius via clip-path | 300ms | ease | Rendered capture (clip-path transitions) plus stylesheet |
| Hover | Featured product extra info strip | Height expands from 0 to about 60px | 700ms | cubic-bezier(0.2, 0, 0.1, 1) | Rendered capture (max-height transitions) plus stylesheet |
| Hover | Button dot marker and arrow glyphs | Small translate and opacity shift | 300ms | ease | Rendered capture (transform and opacity on pseudo-elements) |
| Hover | Custom cursor dot | Follows pointer, scales over links | 300ms | ease | Rendered capture (cursor element transitions, desktop only) |
| Scroll down past 100px, then up | Fixed header | Slides up out of view, returns on scroll up | 600ms | ease-in-out (power2.inOut) | Script literal |
| Internal link click | Three transition panels | Full-screen wipe in, then out | 1000ms intro, 1150ms exit | not recorded | Script literals |
| Scroll | Whole page (non-touch only) | Smoothed scrolling with parallax lag near 0.15 on marked layers | not recorded | not recorded | Script literal (smooth factor 1.5); no ms value exists |
| Page load | Hero headline words | Rise from masked below-line position into place | not recorded | not recorded | Initial transform measured in stylesheet only |
| Page load | Hero image holder | Settles from 50% downward offset | not recorded | not recorded | Initial transform measured in stylesheet only |
| Hover | Footer product and initiative rows | Preview placeholder caption/image swap | 300ms | ease | Rendered capture (opacity transitions) |
| Always | Secondary horizontal text tracks | Marquee loop | 20000ms | linear, infinite | Stylesheet only; use only if a second track is added |
| Open/close | Region dropdown and mobile menu | Panel reveal | 700ms | cubic-bezier(0.2, 0, 0.1, 1) | Rendered capture (transform transitions at 700ms) plus stylesheet |
| Load | Loading spinner, if any | Rotation | 800ms | linear, infinite | Stylesheet only; prefer no spinner at all |

Do not add scroll-triggered fade-ups to body sections beyond the hero and
journey image treatments above; their timings were not recorded, so
sections should simply be present when scrolled to. The hero film
placeholder drift has no recorded duration; keep it extremely slow or
static.

## Responsive

Two viewports were verified: desktop at 1440×900 and mobile at 390×844.
Stylesheet breakpoints cluster near 991px, 767px, and 479px; design to
those. At and below 991px the centre nav and Locate trigger disappear and
the mobile Menu button takes over; the featured product row becomes a
single column with full-width cards and the extra info line always shown;
the journey section stacks text above image; the regeneration headline
scales down but stays full-width; the footer grid collapses to one column
with the product index keeping its internal scroll and the preview column
hidden (row hover has no touch equivalent, so captions are not needed).
The hero headline wraps to more lines and the meta text moves above the
down-arrow. At 479px and below, side padding tightens to 1rem, eyebrow
labels may wrap, and footer rows keep name and number on one line by
truncating the name with an ellipsis rather than wrapping the number.
Intermediate widths between the two verified viewports were not captured;
interpolate fluidly with clamp-based type and the breakpoints above, and
do not claim pixel fidelity at untested sizes. The page is long — roughly
five to six viewport heights — and that length is intentional; do not
compress sections to fit.

## What does not exist

- No shopping cart, checkout, prices, or buy buttons anywhere; this is a
  catalogue and brand page, not a storefront transaction.
- No search box, filter bar, or sort control on the homepage.
- No testimonials, star ratings, review counts, press logos, or awards.
- No newsletter signup form, discount banner, or pop-up of any kind.
- No cookie or consent banner, and no location or language gate.
- No blog cards, news section, or social feed embeds.
- No team portraits, practitioner directory, or clinic finder map; the
  region picker is a text list only.
- No dark-mode toggle; the green bands are fixed design, not a theme.
- No video controls on the hero film; it is muted, looping, and silent,
  with no play or pause button in the hero itself.

## Build

Build as a single static page with semantic landmarks: header, nav, main
with one section per part above, and footer. Use CSS custom properties
for the seven palette values and reference them everywhere; a text search
of the finished stylesheet for hex values should return only those seven.
Implement the marquee with a duplicated track and a linear keyframe
translation of exactly one track width. Implement hover underlines and
the product-card rounding with the measured transitions from §8A, not
with JavaScript. Implement the header hide/show, region dropdown, mobile
menu, footer preview swap, custom cursor, and page-transition wipe in
vanilla JavaScript with no framework requirement; smooth scrolling and
parallax may use a small library or native scroll-driven transforms, but
must be disabled on touch and under reduced motion. Placeholder boxes are
divs with the stone tint, a hairline green border, and a centred small
uppercase caption. All links that leave the page conceptually point to
`#` or the placeholder routes named earlier; the email link is
`mailto:hello@verdalis.example`.

## Verify

Before calling the build done, check each of the following and fix any
failure: the page renders at 1440×900 and 390×844 with no horizontal
scrollbar; only the seven palette hex values appear in the stylesheet;
the hero headline, featured three products, journey, regeneration band,
and footer index of thirty products plus six initiatives are all present
with fictional names throughout and no real brand, product, person, or
address anywhere; every image area is a captioned placeholder; the
marquee loops at 14 seconds and stops under reduced motion; product-card
hover rounds the image corners at 300ms and expands the info strip at
700ms; the header hides on scroll down and returns on scroll up at
600ms; the region dropdown and mobile menu open, close on Escape, and
trap no focus; internal links trigger the three-panel wipe budgeted at
1000ms in and 1150ms out, or jump instantly under reduced motion; no
cookie banner, pop-up, cart, price, or search box exists; and keyboard
tabbing reaches every link and button with a visible focus outline.
