---
title: Vela Studio — Quiet Communication Portfolio
sourceUrl: https://www.davidecattaneo.com
siteType: portfolio
author: tole
tags: [portfolio, minimal, personal-brand, communication, studio]
---

# Vela Studio — Quiet Communication Portfolio

## Role

You are a front-end developer rebuilding a deliberately near-empty personal
portfolio homepage for a fictional communication consultant and his one-person
studio. The page says almost nothing on purpose: a logo, two navigation links,
one centred quotation, and one wide portrait photograph. Your job is to
reproduce that restraint faithfully rather than to decorate it.

## Goal

Build a single static homepage that feels like a held breath: white space,
black text, one sentence about communication set large in the middle of the
viewport, and a single photographic portrait below it. A visitor should
understand in two seconds that this is a person who works with words and
messages, and that the real content lives behind the Contact and Services
links. Nothing else competes for attention.

## Rules

- Fictional identity only: the consultant is "Marco Vela" of "Vela Studio";
  contact links use hello@velastudio.example and https://velastudio.example.
- No cookie or consent banner of any kind is built, shown, or simulated.
- No invented sections: no services grid, no testimonials, no blog list, no
  newsletter form, no social wall, no footer link farm on this homepage.
- Copy is short and exact in spirit: the quotation, two nav labels, and
  nothing else above the fold.
- Every animation duration below comes from measured CDP capture or
  stylesheet evidence; anything not measured is written as not recorded and
  must not be invented.

# Replica Specification

## §1 Palette and type

Measured homepage stylesheet values (homepage HTML plus its own linked CSS
only): page background and dominant surface are white (#ffffff); body and
heading text are black (#000000); the theme link blue is #0274be; secondary
grey text sits around #69727d with a lighter neutral grey #808285 for muted
meta text; hairline and subtle surfaces use #f5f5f5. That is the whole
palette — no accent colour is used decoratively anywhere on the page.

Typography is a clean humanist sans throughout: Roboto is the loaded webfont,
falling back to the system sans stack. Body text is 16px at a generous 1.65
line-height. Headings are semibold (weight 600). The site title text is
effectively suppressed (rendered at a near-zero size) because the square logo
image carries the identity instead. The hero quotation is centre-aligned,
set in the text font family at heading scale, black on white, with quotation
marks included as part of the line.

## §2 Header

A plain white header bar spans the top. On the left sits a square logo image
(displayed about 176px wide on desktop) linking home; there is no visible
wordmark text next to it and no tagline. On the right, a minimal navigation
with exactly two text links: "Contact" and "Services", in that order, in
regular-weight sans, black, turning to the link blue on hover/focus. There is
no search icon, no language switcher, no call-to-action button, and no
hamburger menu visible at desktop width. The header is not decorated with
borders, shadows, or background tint; it dissolves into the white page.

## §3 Hero quotation

Directly under the header, the entire hero is one centred line, an H2
quotation: "We cannot not communicate". It is the only heading on the page.
There is no eyebrow label, no supporting paragraph, no button, and no scroll
indicator. Give it generous vertical breathing room above and below so it
reads as a manifesto rather than a headline. The quotation marks are part of
the displayed text.

## §4 Portrait photograph

Below the quotation sits one wide photographic portrait of the consultant
(roughly a 16:9 crop), presented as a plain image with no caption, no frame,
no overlay text, and no hover effect recorded. It is the only content image
on the homepage besides the logo. Use a neutral placeholder portrait of a
person in a studio setting; do not add filters, duotones, or rounded-corner
treatments beyond a plain rectangle.

## §5 Footer

The page ends quietly. There is a back-to-top affordance in the markup, but
no visible multi-column footer, no address block, no social icon row, and no
copyright paragraph was observed in the rendered homepage text. Keep the
footer area empty white space with at most a small back-to-top control. Do
not invent footer content to fill it.

## §8A Motion Table

Rendered animation evidence was captured with CDP at desktop 1440×900 and
mobile 390×844. Desktop recorded 10 genuine started transitions (2 further
canceled events excluded) and mobile recorded 6 genuine started transitions;
every genuine event was a 200ms linear colour or outline-width transition on
the logo link, logo image, or a nav menu link during hover. No load, scroll,
entrance, or preloader animation was observed in either viewport, so those
rows stay not recorded rather than invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Logo link and logo image | Colour and outline-width transition | 200ms | linear | CDP desktop + mobile, started CSSTransition events |
| Hover | Nav menu links | Colour and outline-width transition toward link blue | 200ms | linear | CDP desktop, started CSSTransition events |
| Hover | Buttons / interactive elements | Background, border, shadow shift | 300ms | not recorded | measured CSS (`all .3s`); not observed in CDP capture |
| State change | Overlay / container surfaces | Opacity fade | 1000ms | not recorded | measured CSS (`opacity 1s`); not observed in CDP capture |
| Load | Hero quotation entrance | not recorded | not recorded | not recorded | CDP capture: none observed |
| Scroll | Portrait reveal | not recorded | not recorded | not recorded | CDP capture: none observed |
| Load | Page intro / preloader | not recorded | not recorded | not recorded | CDP capture: none observed |

No keyframe animation is defined for page content in the measured CSS (the
only keyframes present belong to an icon-font spinner, which is not part of
the visible design and must not be replicated as decoration).

## Responsive

Breakpoints measured in the linked CSS include 1024px and 767px for the
page-builder layout, plus theme breakpoints at 1200px, 992px, 921px, 768px,
544px, and 479px. At tablet width (≤1024px) and mobile width (≤767px) the
quotation stays centred and simply scales down; the portrait image goes
full-width. The two nav links remain reachable; on narrow screens the theme
collapses navigation behind its standard menu toggle. No horizontal
scrolling, no sticky bottom bar, and no separate mobile hero variant were
observed. CDP capture at 390×844 confirmed the collapsed menu toggle in the
header and the same 200ms linear logo hover transition as desktop, with no
entrance or scroll animation; keep the mobile layout a straightforward
single-column stack: logo, nav, quotation, portrait.

## What does not exist

- No cookie/consent banner, preferences dialog, or privacy pop-up in the build.
- No services list, pricing, portfolio grid, case studies, or client logos.
- No testimonials, statistics counters, team section, or FAQ.
- No blog/news cards, newsletter signup, or contact form on the homepage.
- No social media icons, video background, carousel, or slider.
- No dark mode toggle, language switcher, or search box.
- No visible footer columns, address, or copyright line.

## Build

One static page: semantic header with logo image and a two-item nav, a main
region containing a centred H2 quotation and a figure with the portrait
image, and an empty footer with an optional back-to-top control. Plain CSS,
white background, black Roboto/system-sans text, link blue #0274be on
hover/focus with a 200ms linear colour transition. Container width follows
the theme's 1200px normal container with comfortable side padding. Images
are local placeholders; all links point to .example destinations
(https://velastudio.example/contact and https://velastudio.example/services).

## Verify

- Header shows only the square logo plus "Contact" and "Services" links.
- The single H2 reads exactly: "We cannot not communicate".
- Exactly one content photograph appears below the quotation, uncaptioned.
- Palette limited to white, black, the measured link blue, and neutral greys.
- No banner, form, grid, carousel, or footer content anywhere on the page.
- Hover colour change on links completes in about 200ms, linear.
- At 390px wide the page is a single centred column with no horizontal scroll.
- Motion rows marked not recorded stay unimplemented; CDP capture observed
  no entrance or scroll animation, so do not invent one.
