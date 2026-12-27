---
title: Northloop Systems
sourceUrl: https://bynd.com
siteType: Business & Services
author: tole
tags: cloud-consultancy, data-platforms, editorial-serif, stacking-cards, logo-marquee
---

# Northloop Systems


## Role

You are a front-end developer building a one-page homepage for Northloop Systems, a fictional cloud, data and applied-intelligence consultancy. The page is a long, confident editorial sales page: a sticky header with two large dropdown menus, a pale sage hero with an oversized condensed-serif headline and a showreel placeholder, a trusted-by logo marquee, a problem statement with three proof statistics, a two-column contrast between a stalled old way and a faster new way, five expandable service rows, three stacking reason cards with a client quote, a case-study carousel, a discovery-call call to action, an insights carousel, a large closing invitation, and a dense footer. Every company, person, statistic and result on the page is fictional. Add nothing outside this specification: no pricing table, no team grid, no contact form, no newsletter field, no chat widget and no second page.

## Goal

One self-contained page that feels engineered and calm rather than glossy: pale sage and off-white grounds, near-black green-tinted ink, one hot red-orange accent used sparingly, hairline dividers, small square-ish corners, generous white space, and very large light condensed serif headlines set against a quiet grotesque body face and a mono accent for eyebrows and labels. Photography and film are represented by labelled placeholder boxes, never embedded media. Links are inert and point to in-page anchors or addresses ending in .example. Motion is restrained: a 45000 ms linear logo marquee, scroll-scrubbed card movement, a 400 ms accordion, 250 ms hover transitions on buttons and cards, a 150 ms article-image transform, and 200-300 ms header and navigation transitions, all as recorded in §8A. Where a duration is not recorded in §8A, do not invent one.

## Rules

- Use only the fictional brand, people, clients and copy given here; do not substitute real names, logos or results.
- Every image, logo and film area is a labelled placeholder box with its aspect ratio preserved; load no external media, fonts or scripts.
- Do not build a cookie banner, consent dialog, marketing popup or loading spinner.
- Keep corners nearly square, borders hairline, and shadows minimal; the red-orange accent is for eyebrows, small markers and one call-to-action ground, not large decoration.
- Respect reduced-motion preferences: stop the marquee and scroll-scrubbed transforms, and show accordion content without animation.
- Interactive controls need visible focus states and correct expanded/collapsed semantics.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum: pale sage ground #e6eae6; lighter sage panel #edf0ed; carbon ink #171d1d; hot red-orange accent #eb461f; white #fff; near-black #0c0402; muted grey-green #c9cac9. Translucent versions of the ink are used for hairlines and secondary text; describe any other tint in words rather than adding values.

Type is a three-face system. Headlines use a light condensed serif (measured family name: Serrif Condensed, with Georgia as fallback), weight about 300, tight letter-spacing around -0.0525rem on the largest heading, line-height about 1.1; the hero heading is about 5.25rem on desktop and scales down fluidly. Body copy uses a neutral grotesque (measured family name: ABC Oracle, with Arial as fallback), weight about 300, 1rem, line-height about 1.3. Eyebrows, numbers and small labels use a mono accent face (measured family name: Apercu Mono Pro, with a generic monospace fallback), usually uppercase and letter-spaced. If the named faces are unavailable, use the stated generic fallbacks without loading anything external.

## §2 Header and dropdown navigation

A sticky top bar on the pale sage ground: fictional wordmark at the left, then Services and Industries dropdown triggers, Work, Insights, About and Careers links, and a solid dark Contact button at the right. Each dropdown opens a wide panel listing five entries; every entry has a title and a one-line fictional description, for example intelligent automation, cloud and data modernisation, customer platforms and commerce, security, and digital workplace under Services, and five fictional sectors under Industries. A small chevron beside each trigger changes colour on hover. On narrow screens the links collapse behind a menu button that opens a stacked list with the same two groups expanded as plain sub-lists.

## §3 Hero and showreel

Below the header, a pale sage hero: a mono eyebrow, then the headline "We build the platforms that let ambitious teams move faster" in the condensed serif across most of the width, a short paragraph explaining that Northloop removes legacy constraints across cloud foundations, data, customer platforms and security, and two actions, a solid "See the results" button and a quieter "How we help" link. Beneath the copy sits a wide 16:9 placeholder box labelled "Showreel placeholder — muted preview film, play with sound button", with a small pill control reading "Play with sound". The placeholder never autoplays audio; pressing the pill may swap its label to "Pause preview" but no real media loads.

## §4 Trusted-by marquee and proof statistics

A "Trusted by" label introduces a single-row infinite marquee of fictional client wordmarks rendered as text placeholders, separated by wide gaps, with soft faded edges. Below it, a problem section on off-white: a large serif heading about the gap between technology spending and measurable return, one paragraph on legacy cost, security risk and underperforming customer platforms, and three statistics in a row with hairline dividers, such as "420+ engineers and strategists", "12+ years of platform partnerships" and "380+ fictional customers".

## §5 Old way versus new way

A contrast section with two labelled columns. The left column, headed "THE USUAL STORY", lists three stalled stages: getting started without data foundations, pilots stuck between proof of concept and production, and value trapped in isolated pockets. The right column, headed "THE NORTHLOOP WAY", lists three outcomes in mono-labelled rows: modern cloud foundations built for speed, proactive resilient security, and human-centred customer platforms engineered for revenue. Keep the left column muted and the right column ink-dark with red-orange markers so the contrast reads instantly.

## §6 Services accordion

A section headed "Helping organisations move with confidence, and speed" containing five full-width expandable rows, one per service. Each row shows a number, the service title in serif, a one- or two-sentence fictional description, and an Explore link; expanding a row reveals its description and rotates its icon. Only one row stays open at a time. Under the rows, a quiet strip asks "Not sure where to start?" with a "Book a discovery call" button.

## §7 Stacking reason cards, quote and work carousel

A "Why Northloop" section with three large stacking cards that pile over one another while scrolling on desktop: client-centred and engineer-led; deep platform experience; outcome-focused delivery. Each card carries a big number, a serif title and a short paragraph. After the cards, a single fictional client quote in large serif with an invented name and job title. Then a "Work that drives growth" carousel of case-study cards, each with a category label, a 4:3 placeholder box labelled "Case study image placeholder", a result headline, one fictional metric, and a "Read case study" link; provide previous/next arrows and dot pagination, draggable on touch. A short blocker section follows, headed "What is blocking your growth?", with three short fictional pain points and a discovery-call button. Note: the heading in this paragraph is paraphrased fictional copy, not a quotation.

## §8 Insights, closing invitation and footer

An insights carousel of article cards with category labels, reading-time labels, serif titles and "Read more" links, using the same arrows-and-dots pattern. Then a closing panel on the red-orange or carbon ground with a small "Ready when you are" eyebrow, the huge serif line "Let us build what comes next", one sentence of invitation and a contrasting "Talk to us" button. The footer is dense and dark: wordmark, columns for services, company and policies, a short fictional address, and a copyright line for Northloop Systems. Policy links are inert .example addresses.

## §8A Motion Table

Evidence priority: rendered observation first, then measured styles, then script literals. A fresh rendered re-capture (desktop 1440x900 and mobile 390x844) recorded genuine started animation events on both viewports, excluding loader/spinner and canceled artifacts; the rows marked CDP below are those measured values, and anything not measured is not recorded.

| Trigger | Element | Effect | Duration / easing | Evidence |
| --- | --- | --- | --- | --- |
| Page load, continuous | Trusted-by logo row | Infinite horizontal marquee, duplicated content, soft edges | 45000 ms per loop, linear | CDP desktop and mobile |
| Hover | Compact buttons and their icons | Text and icon colour shift; icon transform shifts | 250 ms, cubic-bezier(0.165, 0.84, 0.44, 1) | CDP desktop and mobile |
| Hover | Reason/service cards | Card background, title, icon and body-text colour shift | 250 ms, cubic-bezier(0.165, 0.84, 0.44, 1) | CDP desktop and mobile |
| Hover / tap | Primary buttons and call-to-action tab buttons | Background colour (and tab text colour) shift | 250 ms, cubic-bezier(0.165, 0.84, 0.44, 1) | CDP mobile |
| Hover | Article card image | Image transform shifts | 150 ms, cubic-bezier(0.455, 0.03, 0.515, 0.955) | CDP desktop and mobile |
| Header interaction | Header navigation links | Opacity dims (sampled down to 0.4) and returns | 300 ms, ease | CDP desktop |
| Click | Header dropdown trigger | Dropdown panel and page overlay fade in/out | 300 ms, ease | CDP desktop |
| Scroll | Header bar | Bar translates up to hide and back down to show | 200 ms, ease | CDP desktop and mobile |
| Header interaction | Floating header panel | Left and right padding shift | 300 ms, ease | CDP desktop |
| Header interaction | Header container | Box-shadow shift | 300 ms, ease | CDP desktop |
| Hover / click | Showreel play button and label pill | Background colour shift | 200 ms, ease | CDP desktop |
| Click, mobile | Mobile navigation menu | Menu panel transform slides in/out | 400 ms, ease | CDP mobile |
| Scroll, desktop at least 768 px wide | Earlier stacking reason cards | Scale to 0.88 and move up 24 px as the next card arrives, scrubbed to scroll position | Scroll-scrubbed, easing none; no fixed ms | Script literal |
| Scroll, desktop at least 768 px wide | Outer success/statistic cards | Vertical offset eases to zero as the middle card crosses the viewport, scrubbed | Scroll-scrubbed, easing none; no fixed ms | Script literal |
| Click | Service accordion row | Content height expands or collapses; icon rotates 180 degrees | 400 ms, power2.inOut | Script literal |
| Hover | Dropdown chevron | Chevron fill follows current text colour | Not recorded | Measured styles, no duration found |
| Drag, arrows or dots | Work and insights carousels | Slide track moves by one card; 2rem gap on desktop | Not recorded | Script literal for gap only |
| Click | Showreel pill | Preview state toggles; no audio without the click | Not recorded | Script literal for autoplay preview only |
| Scroll into view | Headings and paragraphs | Any reveal fade or rise | Not recorded | No rendered evidence |

Loader and spinner animations are excluded and must not be replicated.

## Responsive

Measured breakpoints are 991 px, 767 px and 479 px. Below 991 px the header collapses to a menu button and dropdown panels become stacked lists; carousels keep arrows and dots with tighter gaps (a 16 px mobile gap is recorded in script literals against a 36 px default, while the homepage carousel sets a 2rem gap). Below 767 px the scroll-scrubbed stacking-card and outer-card transforms are disabled by their minimum-width condition, statistics and contrast columns stack vertically, and the hero heading scales down fluidly. Below 479 px padding tightens and buttons go full width. The mobile rendered pass completed at 390x844 in the re-capture, confirming the marquee, header hide/show, button and card transitions and the 400 ms mobile menu transform there; do not claim pixel-level mobile fidelity past these measured breakpoints and observations.

## What does not exist

No cookie banner or consent dialog, no marketing popup, no loading spinner, no pricing, no contact or newsletter form, no team directory, no search, no chat widget, no real logos, photography, film or client results, and no pages outside this homepage. There is no dark-mode toggle and no language switcher in this specification.

## Build

Build one self-contained page with semantic landmarks: header, main sections in the order specified, and footer. Implement the marquee with duplicated content and a 45000 ms linear loop, the accordion with one open row and 400 ms height animation, 250 ms cubic-bezier(0.165, 0.84, 0.44, 1) hover transitions on buttons and cards, the 150 ms article-image transform, 200-300 ms ease header transitions, the 400 ms ease mobile menu transform, carousels with arrows, dots and drag, and scroll-scrubbed card transforms only at 768 px and wider. Use labelled placeholder boxes for every visual. Keep all copy fictional, all links inert or .example, and load nothing external.

## Verify

Check that the header dropdowns open and close with keyboard and pointer, the accordion keeps one row open and reports its state, both carousels move by arrows, dots and drag, the marquee loops without a visible jump and stops under reduced motion, stacking cards only transform on desktop widths, no consent banner or spinner appears, no real brand or client name appears anywhere, and the layout holds at 1440x900, 991 px, 767 px, 479 px and 390x844 without horizontal scrolling.
