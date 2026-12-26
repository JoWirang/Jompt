---
title: Lantern Metrics
sourceUrl: https://peekinsights.co/
siteType: Business & Services
author: agot
tags: conversion audit, ecommerce ux, pastel agency, sliders, marquee
---

# Lantern Metrics — Conversion Audit One-Pager

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page marketing site for a fictional conversion-rate optimisation
studio. You reproduce layout, colour, type scale, and measured motion
faithfully, but every brand name, person, testimonial, price, and line of
copy in this specification is invented. Media are labelled placeholder
boxes, never real photography, logos, or screenshots.

## Goal

Build one long scrolling page (roughly 12,200px tall at a 1920px viewport)
that sells a fixed-scope website conversion audit to online store owners:
a dark hero with a free-audit offer, a trusted-by logo marquee, three
benefit cards, a testimonial slider, a "what is included" trio, a
before-and-after redesign slider with numbered sample findings, a
three-step process, three pricing tiers with a currency toggle, an FAQ
accordion, and a closing call to action above a compact footer. The page
must feel bright, rounded, and friendly: pastel colour blocks on white,
black text, pill-shaped labels, and constant gentle motion from two
marquees and two sliders.

## Rules

- One self-contained page; no external requests except a font stylesheet
  and the slider library named in the motion table, each with the free
  fallback stated there.
- Fictional content only. Invented people, invented store names, invented
  quotes. Contact links use a reserved example domain, for instance
  hello@lanternmetrics.example, and never end a sentence.
- No currency symbols or currency codes anywhere. The pricing toggle is
  labelled with two invented region names, "North" and "South", and paid
  tiers show the word "Custom" instead of an amount; the free tier shows
  the word "Free".
- Every animation in the motion table is implemented with the exact
  duration, delay, and easing given. Rows are labelled by evidence source:
  rendered capture, stylesheet measurement, or script literal. Do not
  invent timings for states that were not measured; use the labelled
  values only.
- Honest caveat: this specification was assembled from the served markup,
  stylesheets, scripts, and a headless rendered-motion capture. No live
  visual browser session was available, so pixel-level spacing inside
  cards is specified from the stylesheet scale rather than eyeballed, and
  hover states that never fired during capture are labelled as
  stylesheet-measured, not observed.
- Respect reduced-motion preferences as described per row, even where the
  reference page ships no reduced-motion rules of its own.
- All imagery is a labelled placeholder box with its aspect ratio and a
  short caption such as "Placeholder: storefront screenshot, 4 by 3".

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the stylesheet root variables:

- Ink black #000000 for text, borders, and the hero background variant.
- Paper white #ffffff for the page background and cards.
- Soft green #dcfebc (colour 1) for the pricing band and mobile menu.
- Sky blue #bbecff (colour 2) for pre-header pills and accents.
- Marigold #ffba00 (colour 3) for highlights and star ratings.
- Lilac #e2c6ff (colour 4) for benefit and testimonial accents.
- Pale yellow #f1ee83 (colour 5) for call-to-action pills.
- Warm bone #f7f3ef (colour 6) for tinted section backgrounds.
- Dark grey #151515, mid grey #797979, light grey #f7f7f7 for secondary
  text, hairlines, and card fills. A pale blue-grey #f5f9fa appears in
  form and table fills; a pink-to-orange gradient pair #ee0979 and
  #ff6a00 appears only inside one decorative badge.

Type: a humanist sans (Inter, weights 100 to 900 variable) for body and
UI, a high-contrast serif display face for headlines (substitute a free
editorial serif with tight leading), and a mono face (IBM Plex Mono) for
eyebrow labels, numbers, and the marquee strip. Measured scale: display
68px, 54px, 34px; large 28px; medium 22px; base 18px; small 14px. The
hero headline renders at about 60.5px on a 1920px viewport and about
37.1px at 390px wide. Leading: tight 1.1, normal 1.4, relaxed 1.6.
Spacing scale: 4, 12, 26, 40, 60, 80, 100, 120, and 140px. Header height
steps 65px, then 75px, then 85px as the viewport widens. Sections carry
1px solid black top or bottom borders where noted, giving the page a
ruled, poster-like rhythm. Buttons are fully rounded pills with a 1px
black border; cards use roughly 16 to 24px corner radius.

## §2 Header and navigation

A fixed header, full width, z-index above content, initially transparent
over the hero with white logo and white menu text on the home page. Left:
the wordmark "Lantern Metrics" with a small lantern glyph. Centre/right:
anchor links Benefits, Testimonials, What is included, How it works,
Pricing. Right: a pale yellow pill button "Get a free audit". A thin
announcement strip can sit above the header reading "Unlock website
growth with a conversion audit" with the same five anchors repeated and a
note "No obligations, delivered in 2 days". On scroll past 120px the
header gains a white background, black text, and a hairline bottom
border (the scrolled state). Scrolling down beyond the header height
slides the header up out of view; scrolling up brings it back. Under
769px the links collapse behind a hamburger toggle whose three bars
animate; tapping it slides a full-height mobile nav panel in from the
right over a soft green #dcfebc background, listing the anchors plus
"CRO web design" and "Get in touch" secondary links. Tapping outside the
nav or a link closes it and resets the expanded state.

## §3 Hero

Dark section, near-black background with a faint grid pattern, white
text, generous vertical padding (60px mobile, more on desktop). A sky
blue pill eyebrow with a sparkles glyph reads "Conversion audit studio".
Headline in the serif display face, two lines: "Actionable findings to
help your store convert more". Subcopy: "Get a clear action plan to boost
your website conversions through smarter experience design and
messaging." Two buttons: a pale yellow pill "Get your free audit" and an
outlined white pill "View audit pricing". Below, a row of three small
proof points with check glyphs: "Delivered in 2 days", "No obligations",
"Money-back promise". Right or below on mobile: a layered placeholder
composition labelled "Placeholder: audit report mockup with annotated
storefront sections, 4 by 3", slightly rotated, with two floating stat
chips reading "40 plus fixes" and "10 sections redesigned". A small
bouncing scroll cue sits at the hero bottom edge. The hero is followed
immediately by the logo marquee band.

## §4 Trusted-by marquee

A white band bordered top and bottom in black. Left label: "Trusted by
top brands". The rest is an infinitely scrolling row of eight invented
wordmark placeholders (simple text logos in varied weights: "Fernwood",
"Atlas Supply", "Mellow Skin", "Northwind Goods", "Petal and Post",
"Harbor Lane", "Studio Ochre", "Wildroot"). The track is duplicated so
the loop is seamless; logos are greyscale at rest. This is the slow
marquee: one full loop takes 26 seconds at desktop settings, linear,
with a 16 second variant used by a second instance lower on the page.

## §5 Intro statement

A centred statement block on white: a lilac pill eyebrow "Why it
matters", then a large serif line, "Get valuable findings to increase
conversions, average order value, and brand trust." Body copy explains
turning visitors into customers by analysing the store, finding friction
points, and crafting a tailored plan. A single pill button repeats the
free-audit offer. A muted aside line jokes about replacing unreliable
freelancers and expensive agencies with a subscription, kept small and
grey.

## §6 Benefits

Bone-tinted #f7f3ef section. Eyebrow pill "Benefits"; serif headline
"Transform your online store with a conversion audit." Three cards in a
row on desktop, stacked on mobile, each with a pastel header area, an
icon placeholder, a title, and two to three sentences:

1. "Uncover hidden conversion killers" — a deep look at friction points
   and prioritised areas of improvement.
2. "Increase order value and brand trust" — product recommendations,
   streamlined checkout, loyalty and repeat business.
3. "Reduce acquisition costs" — making existing traffic and ad spend
   work harder through a smoother customer journey.

Card hover lifts the icon and shifts its colour; see the motion table.

## §7 Testimonials slider

White section, eyebrow "Trusted by top brands", headline "Helping brands
like yours exceed conversion goals". A looping slider shows 1.2 slides
on mobile (centred, 16px gaps) and 2 slides from 1200px (25px gaps).
Each slide is a pastel card with a five-star row in marigold, a quote of
three to four sentences, and an invented attribution such as "Mara
Ellison, co-founder, Fernwood". Three testimonials rotate; pagination
dots below are clickable. The active slide sits slightly higher and at
full opacity; neighbours are dimmed and offset. Directly under the
slider runs the fast text marquee: the phrases "Optimise and convert",
"Maximise return", and "Actionable findings" separated by sparkle
glyphs, repeating seamlessly on an 18 second linear loop.

## §8 What is included

White section with a black top border and faint grid pattern. Eyebrow
"What is included"; headline "A personalised action plan for growth";
intro sentence about prioritising experience for sustainable growth.
Three numbered rows, each with a title, a paragraph, and a checklist:

1. "In-depth website analysis" — navigation and menu audit, home page
   audit, collection page audit, product page audit, cart and checkout
   audit.
2. "Conversion-focused redesigns" — redesign of ten key sections,
   before-and-after mockups, developer-friendly design files.
3. "Actionable checklist" — up to 40 plus actionable fixes, a top-five
   priority list, findings for conversion, order value, and experience.


## §9 Before-and-after redesign slider

A bordered section with grid pattern. Eyebrow "Visualised conversion";
headline "See the full picture with conversion-focused designs"; copy
notes redesigns for ten key areas. A second looping slider (1.2 slides,
16px gaps; 1.5 slides with 32px gaps from 640px; 1.2 with 38px from
1024px; 1.5 with 48px from 1400px) carries five case cards. Each card
pairs two placeholder panels labelled "Before" and "After" with numbered
pin markers (1 to 4) and a "Sample findings" list explaining each pin in
one sentence. Invent five cases in this pattern: a product page gaining
an announcement bar, benefit headline, lifestyle image, and star rating;
a collection grid gaining colour swatches and a two-column mobile grid;
a landing page gaining a benefits marquee and a guided quiz; a bundle
builder gaining a value pre-header and clearer add-to-cart feedback; a
cart drawer gaining a free-shipping progress bar and a relocated remove
control. Pagination dots are clickable.

## §10 How it works

White section. Sky blue pill eyebrow with sparkles glyph, "How it
works"; headline "3 steps to better conversions". A horizontal line
connects three numbered modules on desktop (vertical on mobile): 1
"Kickstart your optimisation" — order the audit and complete a brief
onboarding form about brand, goals, and audience. 2 "Uncover hidden
opportunities" — the team analyses the customer journey to pinpoint pain
points. 3 "Receive your actionable audit" — within two weeks, a
personalised report with findings and recommendations. Numbers are set
in the mono face inside pastel circles.

## §11 Pricing

Soft green #dcfebc band. Eyebrow "Pricing"; headline "Conversion audits
to unlock growth"; a reassurance line "30-day money-back promise" and
"Exposes common pain points and unlocks hidden conversion killers." A
two-option toggle labelled "North" and "South" switches the region note
under paid tiers; "No credit card required" sits beside it. Three tier
cards:

1. "Free bite-sized audit" — "Get a quick win: one section redesigned
   and three findings." Price word "Free", "Delivered in 2 days",
   buttons "Get your free audit" and "Book a call". Includes one
   conversion-focused redesign, three quick experience improvements,
   completely free with no obligations.
2. "Basic conversion audit" — choose two pages. Price word "Custom",
   region note plus tax wording in words, "Delivered in 3 to 4 days",
   "Book a call". Includes a two-page audit, four section redesigns with
   before-and-after visuals, a 15 plus item checklist, a report
   document, developer-friendly design files, and the money-back promise
   paragraph. A small "New" badge sits on the card corner.
3. "Essential conversion audit" — the comprehensive option, badged
   "Best value". Price word "Custom", "Limited time pricing, delivered
   in 2 weeks", "Book a call". Includes an in-depth review of home,
   collection, product, and cart pages; ten section redesigns; a 40 plus
   item checklist; a 25 plus page report; design files; and the
   money-back promise paragraph.

Under the cards, a centred line: "Need a custom quote, or like to
discuss before making up your mind? Please contact us", with the contact
link pointing at the example domain.

## §12 FAQ accordion

Bone-tinted section. Headline "Have more questions?" Seven accordion
items, each a row with the question in medium weight and a plus/minus
icon at the right; only one body open at a time. Invent answers in the
same spirit for: what a conversion audit is (a thorough analysis using
heuristic evaluation), why audits matter, how long delivery takes (about
two weeks after onboarding, with a next-available week line), what is
included (analysis report, ten redesigned sections, 40 plus checklist),
whether recommendations can be implemented for an additional fee, what
kinds of businesses are served (online stores first, other sites too),
whether a store can be built from scratch (yes, write to the example
address), and the refund policy (30-day money-back promise). That is
eight topics; ship at least seven.

## §13 Closing call to action and footer

A final centred block: headline "Get started with a free audit", subline
"Delivered in 2 days, no obligations", supporting line "Helping brands
like yours exceed conversion goals", and a large pale yellow pill
button. Footer in black with white text: wordmark, anchor columns
(Benefits, Testimonials, What is included, How it works, Pricing), the
secondary links "Conversion web design" and "Get in touch", a contact
link on the example domain, and a bottom row with a copyright line for
the fictional studio and the year, plus "A double makers company" style
credit replaced by an invented parent-studio credit. A sticky bottom bar
on mobile repeats the free-audit button after the hero scrolls away.

## §8A Motion Table

Evidence labels: [rendered] means the animation fired during the
headless rendered-motion capture (52 genuine events on the
domcontentloaded plus interact variant); [stylesheet] means measured in
the served CSS but not triggered during capture; [script] means a
literal in the served JavaScript. Library column names the reference
implementation and a free alternative with identical timings.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Page load, continuous | Logo marquee track, transform translateX | 0 to -100 percent of one track copy, seamless duplicate | 26000ms loop, 0 delay; second instance 16000ms | linear | Runs regardless of scroll | CSS keyframes; free alternative: same keyframes, no library | Pause the loop, show static row | rendered |
| 2 | Page load, continuous | Phrase marquee text, transform translateX | 0 to -100 percent | 18000ms loop, 0 delay | linear | Runs regardless of scroll | CSS keyframes; no library needed | Pause, show phrases statically | rendered |
| 3 | Slider change, drag, pagination | Testimonial slides, margin/width/opacity/background | Neighbour offset and dimmed to centred, raised, opaque | 400ms, 0 delay | ease | Independent of page scroll | Swiper 8; free alternative: scroll-snap track with 400ms ease transitions | Instant slide change, no autoplay | rendered |
| 4 | Slider change, drag, pagination | Before-and-after slides, transform | Previous card to next card, looped | 500ms script speed setting on testimonial slider; audit slider uses library default; slide transition measured 400ms ease | ease | Independent of page scroll | Swiper 8; free alternative: scroll-snap as above | Instant change | rendered + script |
| 5 | Scroll down past header, then up | Fixed header, top offset | Visible to slid up out of view and back | 500ms, 0 delay (top transition measured 400ms ease-in-out in CSS; rendered event 500ms ease-in-out) | ease-in-out | Direction-aware: hides on scroll down beyond header height and 50px delta, returns on scroll up, polled every 50ms | jQuery scroll handler; free alternative: vanilla scroll listener with requestAnimationFrame | Header stays fixed and visible | rendered + script |
| 6 | Scroll past 120px | Header background, logo fill, menu colour | Transparent/white text to white background/black text | 500ms; logo fill in scrolled state 1500ms | ease | Threshold at 120px scroll | jQuery class toggle; free alternative: IntersectionObserver sentinel | Instant state swap | stylesheet + script |
| 7 | Hamburger tap (mobile) | Mobile nav panel, right offset | Off-canvas right to covering viewport | 700ms, 0 delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Locks background scroll while open | CSS transition plus class toggle; free alternative: same, no library | Panel appears instantly | rendered |
| 8 | Hamburger tap | Toggle bars, transform/opacity | Three bars to close cross | 500ms | ease | None | CSS transition; no library | Instant swap | stylesheet |
| 9 | FAQ row click | Accordion body, height; icon state | Closed to open; siblings close first | 300ms slide up and 300ms slide down | jQuery default swing | None; page reflows | jQuery slideUp/slideDown; free alternative: CSS grid-template-rows 300ms transition | Instant open/close | script |
| 10 | Hover on menu and text links | Underline pseudo-element, scaleX/width | 0 to full width, origin left | 250ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | None | CSS transition; no library | Underline appears instantly | stylesheet |
| 11 | Hover on service and icon links | Icon, transform/colour | Rest to nudged and recoloured | 400ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | None | CSS transition; no library | No nudge | stylesheet |
| 12 | Hover on portfolio-style cards | Card image and video placeholder, transform scale | Scale 1 to about 1.05 with image counter-move | 900ms | cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transition; no library | No zoom | stylesheet |
| 13 | Hover on colour-swap items | Section background colour | Previous pastel to hovered item colour | 1000ms background-color | ease (default) | None | jQuery hover handler setting colour; free alternative: CSS :has() or vanilla listeners | Instant colour swap | stylesheet + script |
| 14 | Continuous in hero | Scroll cue, transform translateY | 0 to -30px at 40 percent, back by 50 percent, rest points at 0/20/50/80/100 percent | 7000ms loop | ease (default) | Fades once user scrolls | CSS keyframes bounce; no library | Remove cue animation | stylesheet |
| 15 | Form submit in flight | Spinner, transform rotate | 0deg to 360deg | 1100ms loop | linear | None | CSS keyframes; no library | Static "Sending" text instead | stylesheet |
| 16 | Page load | Body opacity | 0 to 1 fade-in | 500ms | ease-in-out | None | CSS transition; no library | No fade | stylesheet |
| 17 | Button hover | Submit and pill buttons, background/colour | Rest to hover state; submit uses 600ms in, 400ms out | 600ms / 400ms; generic links 500ms | ease | None | CSS transition; no library | Instant swap | stylesheet |
| 18 | Slider preloader (if media pending) | Preloader ring, rotate | 0deg to 360deg | 1000ms loop | linear | None | Swiper bundled CSS; free alternative: CSS ring keyframes | Static placeholder | stylesheet |

Notes: no scroll-triggered reveal library is present; sections do not
fade in on scroll, so do not add reveal animations. The two marquees and
the sliders are the page's constant motion. A line-slide keyframe
(background-position from -5 percent to 100 percent) exists in the
stylesheet for a decorative rule but no duration was captured for it;
if used, label it unmeasured and keep it subtle, or omit it.

## Responsive

Breakpoints measured in the stylesheet: 375, 416, 500, 567, 641, 768,
769, 776, 896, 1111, 1200, 1300, 1400, and 1401px, with 769px the
dominant switch (39 rules), then 896px and 1300px. Behaviour: below
769px the header collapses to the hamburger and off-canvas panel,
benefit cards stack, pricing cards stack with the best-value card first
visually if desired, the process line turns vertical, and section
padding is 60px vertical with 20px sides. The testimonial slider shows
1.2 centred slides on small screens and 2 from 1200px; the audit slider
steps 1.2, 1.5, 1.2, 1.5 across 640, 1024, and 1400px as specified.
Rendered mobile check at 390 by 844: no horizontal overflow (scroll
width equals viewport width), hero headline about 37.1px, page height
about 12,800px. Desktop at 1920 by 1000: headline about 60.5px, page
height about 12,208px. Tap targets stay at least 44px; the sticky
mobile call-to-action bar must not cover footer links.

## What does not exist

No video anywhere on the page (zero video elements in markup and in the
rendered capture). No canvas or WebGL. No scroll-reveal animations, no
parallax, no cursor follower, no preloader screen, no cookie banner in
the captured render, no dark-mode toggle, no search, no cart, and no
account system. The currency toggle changes labels only in this replica;
there is no checkout. No reduced-motion rules ship in the reference
stylesheet; the fallbacks in the motion table are requirements for the
replica, not descriptions of the original. No source maps are exposed
by the served assets.

## Build

Semantic landmarks: header, nav, main with one section per numbered
block above, footer. Anchor ids: benefits, testimonials, whats-included,
how-it-works, pricing, faqs. Sliders: one track each with duplicated
slides for looping, clickable pagination, keyboard arrows, and
aria-live off. Marquees: duplicated track content aria-hidden on the
copy. Accordion: buttons with aria-expanded, one panel open at a time,
300ms height animation. Header: scroll listener with 50px delta and
120px scrolled threshold, direction-aware hide/show. Placeholder boxes:
dashed 1px border, pastel fill, centred caption naming the intended
media and aspect ratio. Keep total script weight small; everything above
is achievable in vanilla code, with the slider library optional.

## Verify

Check at 1920 and 390 widths: no horizontal overflow; hero headline near
60.5px and 37.1px respectively. Time both marquees (26s and 18s loops,
linear, seamless). Change testimonial slides and confirm 400ms ease
settling with the active card raised. Scroll down fast: header hides;
scroll up: it returns within 500ms ease-in-out; past 120px it is white
with black text. On mobile, open the nav and confirm the 700ms
cubic-bezier(0.25, 0.46, 0.45, 0.94) slide from the right. Open each FAQ
item: 300ms slide, siblings close. Hover a menu link: 250ms underline
with cubic-bezier(0.785, 0.135, 0.15, 0.86). Enable reduced motion and
confirm marquees pause, sliders jump instantly, and the header never
hides. Search the built page for any currency symbol or code, any real
brand or person name, and any non-example email domain; all must be
absent.
