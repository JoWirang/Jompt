---
title: Northfield Estates Group — Building for Tomorrow
sourceUrl: https://groupemontoni.com
siteType: Landing Page
author: tole
tags: real-estate, corporate, sustainable, editorial, cream-black
---

# Northfield Estates Group — Building for Tomorrow


## Role

You are a front-end developer building a single-page corporate homepage for a fictional sustainable real-estate developer, Northfield Estates Group. The company develops office, commercial, industrial, and residential projects and leads with its environmental record. Use placeholder media boxes or generic architectural imagery; every name, project, statistic, and address below is invented.

## Goal

Recreate a calm, editorial, cream-and-near-black corporate homepage: a slim top bar, a full-screen sticky hero image with a large statement line, a rotating set of featured project cards, a manifesto block, a people section, a sustainability statistics band, a news grid, a newsletter signup, and a dark footer with contact details and a language switcher.

## Rules

- Fictional content only. Contact details use the `.example` domain, for example `hello@northfield.example`.
- Do not build a cookie or consent banner.
- No e-commerce, no pricing, no login, no search.
- Keep the palette to the measured values in §1; do not invent extra brand colours.
- Motion timings come only from the CDP-measured values listed in §8A. Anything else is "not recorded" — do not invent millisecond values.

# Replica Specification

## §1 Palette and type

Measured from the homepage's own linked CSS (theme variables):

- Near-black ink / dark background: `#0d0d0d`
- Warm cream surface / light-on-dark text: `#efeee1`
- White page background: `#fff`
- Muted sage accent: `#81907a`
- Pale sage-grey panel: `#e3e6e2`

Muted text is the ink or cream colour at reduced opacity (roughly 50% for muted, 20–35% for faint dividers). Type is a clean grotesque sans for headings, navigation, and body, paired with an italic serif used sparingly for emphasised words inside large headlines. Headlines are large, tight, and sentence-case; small labels are plain 14–16px sans. Layout scales fluidly with viewport width, switching from a mobile factor to a desktop factor at the 800px breakpoint.

## §2 Header and navigation

A slim top bar (about 108 units tall in the fluid scale) sits over the hero: wordmark on the left, a "Menu" control, and quick links to available spaces by category — Office, Commercial, Industrial, Residential. A language toggle sits at the right. Opening the menu reveals a full-height dark panel (70vh on mobile, full screen on desktop) sliding from the side, containing the main sections (Expertise, Projects, Sustainable development, Company, News), social links, contact details, and two featured blocks: available spaces and careers.

## §3 Hero

A sticky, full-viewport hero: a wide architectural photograph fills the screen, clipped as the page scrolls over it. Over the image, a two-line statement in very large type — a fictional equivalent of "A real estate corporation dedicated to sustainable development" — with one word set in italic serif. On mobile the statement stacks centred above the image area. A play button suggests a hero video.

## §4 Featured projects slider

Below the hero, a slider of four featured items, each a full-bleed image card with a headline, one supporting sentence, and a text link ("Learn more" / "Explore the development"). Fictional examples: a landmark district redevelopment, a solar-powered industrial park, an annual ESG report, and industrial condos for purchase. The set loops (the same four cards repeat in the markup for the loop). Prev/next or drag behaviour: not recorded.

## §5 Manifesto and people

A large statement block — "Building today for the business of tomorrow" — followed by a paragraph citing scale (nearly 700 delivered projects, 30 corporate campuses) and a link to all projects. Then a "What defines us" section: headline "Our people at the heart of our success", a short paragraph about team talent and values, a "Learn more about us" link, and team imagery.

## §6 Sustainability statistics

A text-grid of proof points with oversized numerals: carbon neutrality across scopes 1, 2, and 3; over 35% lower energy costs versus a conventional building; a first-in-region gold-certified industrial building; up to 30% less water; 30 million kWh saved per year; 50+ certified projects since 2006; and a best-managed-companies award line. A marquee strip may run through this area (a marquee animation exists in the CSS; its speed is a CSS variable, value not recorded).

## §7 News, newsletter, footer

"News and insights" with a "View all" link and four article cards, each showing category, date, reading time, and headline. Then a newsletter block: "Join our mailing list", one sentence, an email field, and a Submit button. The dark footer lists section links, social networks (LinkedIn, Instagram, Facebook), a "Reach us" address block with phone numbers, a language switcher, copyright line, and a privacy-policy link. All details fictional; email on `.example`.

## §8A Motion Table

Measured by CDP Animation capture at 1440×900 and 390×844 (desktop: 249 started events, 245 genuine after excluding zero-duration events; mobile: 58 started, 55 genuine after excluding zero-duration events and one consent-dialog artifact). Consent/popup controls were never clicked or hovered. Where CDP reports a long sampled `linear()` easing curve, it is listed as "sampled linear() curve" rather than converted to a guessed cubic-bezier. Anything not observed is "not recorded".

| Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|
| Load | Sticky hero, intro block, hero statement lines | intro/clip-path sequence | 4500ms | 600ms | linear | CDP, both viewports |
| Load | Header items (menu and right-side controls) | fade in from transparent | 1200ms | 3000ms | sampled linear() curve | CDP, both viewports |
| Load/scroll | Section text blocks | reveal | 1000ms desktop; 1200ms mobile | 0ms desktop; 0–300ms staggered mobile | ease | CDP |
| Scroll | Divider lines and translated reveal blocks | slide/fade reveal, staggered | 1200ms | 0–800ms in 100ms steps | sampled linear() curve | CDP, mainly desktop |
| Scroll | Cream cards | reveal | 800ms | 0ms / 50ms | sampled linear() curve | CDP, both viewports |
| Auto/scroll | Full-bleed images | slow image motion | 3000ms | 0ms | sampled linear() curve | CDP, both viewports |
| Hover/state | Full-bleed images | transform transition | 1000ms | 0ms | cubic-bezier(.19,1,.22,1) | CDP |
| Auto/hover | Header category labels (stacked grid labels) | label rotation/swap, repeated | 300ms | 0ms | sampled linear() curve | CDP, desktop |
| Click | Menu / available-spaces side panel | panel slide open | 900ms | 0ms | sampled linear() curve | CDP, both viewports |
| Click | Side panel | panel slide close/reverse | 700ms | 0ms | sampled linear() curve | CDP, desktop |
| Click | Panel backdrop (blur layer) | backdrop fade/blur animation | 700ms | 0ms | linear | CDP, both viewports |
| Hover/state | Pill buttons | colour and border-colour transition | 150ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP, both viewports |
| State change | Dark theme band | background-colour and colour transition | 500ms | 0ms | cubic-bezier(.4,0,.2,1) | CDP, both viewports |
| Auto/drag | Featured slider | drag behaviour and auto-advance interval | not recorded | not recorded | not recorded | — |
| Load/loop | Marquee strip | horizontal loop speed | not recorded | not recorded | not recorded | — |

## Responsive

The main breakpoint is 800px: below it, single-column stacking, centred hero text, 70vh menu panel, and a doubled fluid type factor; at and above it, multi-column grids, full-screen menu, and desktop fluid scaling. Minor breakpoints exist at 360, 430, 620, 760, 890, 1120, 1360, 1560, 1600, and 1920px. Hover styles are gated behind `(hover:hover) and (pointer:fine)`. A `prefers-reduced-motion` rule is present. Mobile was captured at 390×844 for motion (§8A); layout details beyond the measured breakpoints above are not recorded.

## What does not exist

No cookie banner in the build, no pricing or checkout, no account/login, no property search with filters on the homepage, no map, no chat widget, no testimonials carousel, and no dark-mode toggle (dark sections are fixed theme bands, not a user switch).

## Build

One self-contained page. Semantic sections in order: header, hero, featured slider, manifesto, people, sustainability stats, news, newsletter, footer. Use CSS variables for the five palette values and the expo easing. Implement the sticky hero with `position: sticky` and the CDP-measured intro sequence (4500ms, 600ms delay, linear; §8A). Use the §8A timings for reveals, panels, and image transitions; marquee speed is not recorded, so do not invent one. Keep all copy fictional, links as `#` placeholders, and the newsletter form non-submitting.

## Verify

Check at 1440×900 and 390×844: hero fills the viewport and clips on scroll; menu panel opens full-height; four featured cards loop; statistics numerals are oversized; news shows four dated cards; footer is dark with cream text; no cookie banner appears; no original brand name or domain appears anywhere in the build; palette matches §1 exactly.
