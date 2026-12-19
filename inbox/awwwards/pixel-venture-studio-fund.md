---
title: Pixel Venture Studio Fund
sourceUrl: https://vc.prty.jp/
siteType: Finance
author: tole
tags: fund, pixel, typography, blue, minimal
---

# Pixel Venture Studio Fund

## Role

You are a front-end developer building a promotional site for Pixel Venture Studio Fund, a fictional venture fund that backs small creative technology teams: a pale page dominated by giant stacked black letters, some of them drawn in a blocky pixel style, a large bright-blue stepped pixel shape, and a black pill navigation fixed along the bottom, plus a fund view with pixel blocks, a magenta strip, and long text sections. Add nothing that is not specified.

## Goal

One self-contained site with two views. The home view is a typographic poster: four stacked lines of enormous black capitals on the left, the bright-blue stepped pixel shape growing on the right as the visitor scrolls, a "SEE MORE" badge, a black pill navigation at the bottom right, and a separate black round button inviting a meeting. The fund view opens with a giant heading, pale-blue and black pixel blocks, and a magenta strip, then continues through overview, policy, and fund information sections in plain English. All media is labelled placeholder boxes; load nothing external.

## Rules

- Use only the fictional fund, portfolio names, figures, and copy written in this prompt, in English throughout.
- Keep the pale ground, black lettering, bright-blue pixel shape, and magenta accent exactly in their assigned places; colour is the design's main event.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element settled or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the pixel shape at a settled mid-growth size, stop its growth, and open menus without scale or fade movement.
- All links point to in-page anchors, to the fund view, or to addresses ending in .example. The one contact address is hello@pixel-venture.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: portfolio company mark" or "Placeholder: studio photograph".
- The bottom navigation must never cover content: reserve space for it at the end of every view.

# Replica Specification

## §1 Palette and type

Use exactly these six measured hex values and describe every other colour in words. Do not invent further hex values.

- Pale grey `#F1F1F1`: the page ground on both views.
- Near-black `#0A0A0A`: the giant stacked letters, the pill navigation, and the round button.
- Bright blue `#1A00FF`: the stepped pixel shape, link hover colour, and the page-transition overlay.
- Acid lime `#E5FF00`: the small round "SEE MORE" badge above navigation items.
- Magenta `#FF00F6`: the strip along the bottom of the fund view's opening screen.
- Dark charcoal `#202020`: the mobile menu panel.
- Pale sky blue, described in words only: pixel blocks on the fund view.
- White, described in words only: text inside the black pill, the round button, and on the blue shape.
- Mid grey, described in words only: secondary text, hairlines, and quiet labels.

Typography by character only: the stacked fund name and the fund heading are a huge, bold, plain sans in tight capitals, with some letters replaced by a blocky pixel construction built from square steps. Display sizes scale fluidly with viewport width, stepping through roughly one hundred, one hundred and twenty, one hundred and eighty, and two hundred units at the largest. Navigation and body text are a small to medium plain sans, stepping from roughly ten to twenty-four scaled units, with section labels in spaced capitals. Corners are square on the pixel blocks, gently rounded on panels at roughly thirty-two scaled units, and fully round on the pill navigation, badges, and round button.

## Hero

The home view opens as a typographic poster on the pale grey ground. Four lines of giant black capitals stack down the left side: "PIXEL", "VENTURE", "STUDIO", and "FUND", each line cropped close to the viewport edges, with selected letters drawn in the blocky pixel style so the wordmark itself feels built from blocks. On the right, a large bright-blue stepped pixel shape, like a staircase of square blocks, sits at a mid-growth size. A small "SEE MORE" label accompanies the composition. On first load the page may sit blank and pale for a few seconds before the letters appear; that wait is not recorded, so keep any opening state brief, never present a fixed wait as measured, and show the settled poster immediately under reduced motion. Scrolling grows and spreads the blue pixel shape across the hero in chunky square steps while the letters stay in place, and continued scrolling keeps growing it rather than revealing a conventional next section; whether the growth is driven by scrolling, by time, or by both is not recorded, so tie the steps to scroll position, mark the timing honestly as not recorded, and always leave the shape readable at a settled size when scrolling stops. No further home sections follow the poster beyond the growth sequence and the fixed navigation.

## Bottom pill navigation and round button

A black pill navigation is fixed along the bottom, at the bottom right on desktop, holding five items in white text: Fund, Portfolio, Company, Careers, and Contact. Hovering or focusing an item pops a small acid-lime round badge reading "SEE MORE" above it, scaling and fading in with a springy overshoot, and the item's text colour shifts toward the bright blue at the measured timing; leaving reverses the badge with its own measured easing. Beside the pill sits a separate black round button labelled "Book a meeting" in white text, pointing to a .example address. On mobile the pill becomes a full-width bottom bar that slides in and out as the visitor scrolls, and its menu opens as a dark charcoal rounded panel rising from the bottom over a dimmed scrim, using the measured timings. The navigation is fully keyboard operable, the badge appears on focus as well as hover, and the round button keeps a clear focus outline.

## Fund view

Choosing Fund moves to the second view. It opens with a giant black "FUND" heading on the left, large pale-blue and black pixel blocks stacked on the right like an abstract skyline, and a magenta strip running along the bottom of the opening screen. Below, long text sections in plain English follow in order, each with a spaced capital label and generous line length:

- "OVERVIEW": two or three paragraphs explaining that the fictional fund backs small teams building playful tools, games, and creative software, writing first cheques and staying close through the first product.
- "FEATURES": a short list of what the fund offers beyond money, such as studio space, design reviews, prototype budgets, and introductions to fictional partner companies.
- "POLICY": paragraphs on how the fund chooses teams, how decisions are made quickly by a small committee, and how follow-on support works.
- "FUND INFO": a facts table with fictional figures, for example a fund size of about 850 million in fictional currency units, established in June 2025, a typical first investment, and the contact address hello@pixel-venture.example.

A small portfolio row of labelled placeholders, "Placeholder: portfolio company mark", may sit between the features and policy sections. The bottom pill navigation and round button remain fixed on this view exactly as on the home view, with Fund marked active. No animation beyond the navigation behaviour was observed on this view, so its sections are presented settled, with any reveal marked not recorded rather than invented.

## Page transition

Moving between views passes through a full-screen bright-blue overlay that fades over the page. The overlay's fade duration is not recorded, so implement it as a plain, brief state change with no invented timing, and skip it entirely under reduced motion. The overlay never blocks clicks once the new view has arrived.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Whole home view | Blank pale screen, then the giant stacked letters appear | not recorded | not recorded |
| Scroll | Bright-blue stepped pixel shape | Shape grows and spreads across the hero in chunky square steps while the letters stay in place | not recorded | not recorded |
| Hover or focus | "SEE MORE" badge above a navigation item | Badge scales and fades in above the item with a springy overshoot | 100 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover ends or focus leaves | "SEE MORE" badge | Badge scales and fades back out | 100 ms | cubic-bezier(0.6, -0.28, 0.74, 0.05) |
| Hover or focus | Navigation and text links | Text colour shifts toward the bright blue | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll, mobile | Bottom navigation bar | Bar translates in and out along the bottom edge as scroll direction changes | 200 ms | cubic-bezier(0, 0, 0.2, 1) |
| Click, mobile | Mobile menu panel | Dark rounded panel scales and fades in from the bottom | 200 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Click, mobile | Menu scrim | Dimmed backdrop fades in behind the panel | 100 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Route change | Full-screen blue overlay | Overlay fades over the page between views | not recorded | not recorded |
| Load | Fund view sections | Overview, features, policy, and fund information presented settled | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844, with a long scroll at both sizes. On desktop the pill navigation sat at the bottom right and the badge and link-colour timings above were observed in rendered form. On mobile the navigation became a full-width bottom bar translating in and out at 200 ms, and its menu panel and scrim opened at the measured timings, so those behaviours must exist on small screens, with hover treated as a tap or focus state. Measured stylesheet breakpoints sit at 768 px, with a hover-capable variant, and type scales from a 1440-unit desktop reference or a 393-unit mobile reference. Below that width, stack the blue pixel shape beneath or behind the stacked letters without hiding them, keep the four wordmark lines cropped rather than small, and let the fund view's pixel blocks sit under its heading. Exact mobile spacing, shape growth steps, and section stacking beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity. Note that both rendered passes took a long time to finish loading, so the build must remain usable and readable while assets settle, with the poster text visible first.

## What does not exist

- No conventional home sections below the poster beyond the pixel-shape growth sequence.
- No light or dark theme switch; the pale ground and black lettering are fixed.
- No shop, pricing table, application form, or account area; the round button is a simple meeting link.
- No real photography, video, logos, or external media; labelled placeholders only.
- No invented timings for the opening wait, the pixel-shape growth, the blue overlay fade, or fund-view reveals.
- No additional navigation items, sections, or fund figures beyond the fictional sets above.

## Build

One self-contained site with semantic landmarks, two views, and the sections in the stated order. Custom properties for the six measured hex values and the described colours, fluid display type scaled from the stated references, and transform and opacity for all animation. Pixel letters and the blue shape built from square stepped blocks, growing in discrete steps tied to scroll position with a settled fallback. Bottom navigation fixed with reserved space, badge on hover and focus, mobile bar and menu panel at the measured timings, visible focus states, and real labels on every control.

## Verify

Check the finished site against this prompt: pale ground with the four stacked black lines and pixel-style letters; bright-blue stepped shape growing in chunky steps on scroll and settling readably; acid-lime "SEE MORE" badge popping in 100 ms with the overshoot easing and leaving with its own easing; link colour shifting in 150 ms; black pill navigation and round "Book a meeting" button fixed along the bottom; fund view with the giant heading, pale-blue and black pixel blocks, magenta strip, and the four English sections in order with fictional figures; blue overlay between views with no invented duration; reduced motion showing everything settled; no external media, no real names, and no addresses other than .example; and a 390 px wide layout with the full-width bottom bar translating at 200 ms, the menu panel opening at 200 ms over its 100 ms scrim, no horizontal scrolling, and every section still reachable in order.
