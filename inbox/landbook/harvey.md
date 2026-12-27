---
title: Lexora — Build a Frontier Legal Organization
sourceUrl: https://harvey.ai
siteType: Landing Page
author: tole
tags: legal-ai, saas, editorial, serif, enterprise
---

# Lexora — Build a Frontier Legal Organization

## Role

You are a front-end developer building a single-page marketing homepage for Lexora, a fictional AI platform for law firms and in-house legal teams. Every name, headline, statistic, testimonial and customer label below is invented placeholder content for this build; use `https://lexora.example` style placeholder links and neutral placeholder media panels instead of real logos, photography or product screenshots.

## Goal

Recreate the feel of a calm, premium, editorial enterprise homepage: a slim fixed header with mega-menu navigation, a restrained hero with one large serif statement and an autoplaying product-story progress bar, a wall of client wordmarks that fades in with staggered delays, audience-split platform sections, a product-capability grid, testimonial and video-story cards, a metrics band, a security/compliance section with certification badges, and a large quiet footer. The page should feel like warm paper and ink — mostly off-white and near-black, hairline rules, generous whitespace, small uppercase eyebrow labels, and almost no saturated color.

## Rules

- One self-contained page; no external fonts, images or scripts are required — draw product UI as abstract placeholder panels with hairline borders and muted blocks.
- Never reproduce any cookie/consent banner, popup or tracking notice.
- All copy is fictional; do not use real company, client or person names anywhere.
- Keep interactions honest: menus open on hover/click, cards are links to placeholder `.example` URLs, nothing submits anywhere.
- Respect `prefers-reduced-motion`: disable autoplay progress, marquee and reveal transitions.
- Motion timings must come only from the §8A table; anything not listed there is `not recorded` and should be implemented with a plain, unobtrusive default or left static.

# Replica Specification

## §1 Palette and type

Measured homepage palette (use only these values for brand surfaces; neutral greys may be derived by opacity):

- Ink / near-black background and text: `#0f0e0d`
- Warm paper background: `#f7f6f4`
- Dark header/theme tone: `#1f1d1a`
- Muted warm grey text: `#848079`
- Hairline / card border tone: `#e8e4dd`
- Deep slate-green accent (used sparingly, e.g. dark feature panels): `#333f40`
- Soft panel fill: `#f0ede8`

Typography: a custom serif display face for headlines (large, tight leading, regular weight, sentence case) paired with a clean humanist sans for navigation, body copy, labels and buttons. Eyebrow labels are small sans, uppercase, letter-spaced, muted grey. Body copy is 16–18px sans with relaxed leading. Buttons are pill or softly rounded rectangles: solid ink with paper text for the primary action, hairline outline for secondary. Corners are modestly rounded on cards; borders are 1px hairlines, shadows are nearly absent.

## §2 Header and mega menu

Fixed slim header (about 72px tall) on paper background with a hairline bottom rule once scrolled. Left: a simple wordmark "Lexora" in serif with a small colon-like glyph mark. Center-left navigation items: Products, Solutions, Customers, Security, Resources, Company — each with a small chevron that rotates when its panel opens. Right: "Login" text link and a solid ink pill button "Request a Demo".

Hovering or clicking Products/Solutions/Resources/Company opens a full-width mega-menu panel under the header: columns of links grouped under small uppercase headings (for Products: Platform, Apps, Connect; each link has a bold-ish title and a one-line muted description), plus a featured story card on the right with a placeholder image panel, headline and short paragraph. Panel links change color softly on hover. On mobile the nav collapses to wordmark plus a menu button that opens a full-screen list.

## §3 Hero

Full-width hero on paper, left-aligned, large top padding under the header. Small eyebrow or pill row first, then the serif headline "Build a Frontier Legal Organization" across two lines at roughly 64–80px on desktop. Below: one paragraph of muted sans copy explaining that the platform is trusted for high-stakes legal work. Two actions: solid pill "Request a Demo" and outline pill "See Lexora in Action".

Under the copy, a wide product-story panel: a large rounded placeholder frame suggesting a product interface (sidebar blocks, document lines, a chat column) with a thin progress bar along its top or bottom edge that fills linearly over 8000ms, then advances to the next story; small story tabs/pills sit beneath, the active one showing its own 4500ms progress fill. Pause the progress on hover.

## §4 Logo wall

A centered line "3,500+ legal organizations build on Lexora" in small muted sans, then a grid/marquee of fictional client wordmarks in muted grey serif/sans mixes, each cell about 64–96px tall. Wordmarks fade in with staggered delays in 90ms steps (0, 90, 180, 270, 360, 450, 540ms) over a 500ms opacity transition. Keep them monochrome and low-contrast; no real logos.

## §5 Platform and audience split

Section heading in serif: "One Legal AI Platform for Law Firms and In-House Teams", with a short supporting paragraph. Two large side-by-side cards (stacked on mobile): "For Law Firms" and "For In-House Teams", each with a placeholder product panel, two lines of copy, and a text link with an arrow ("Explore Lexora for Law Firms →"). Follow with a launch banner card: eyebrow "Introducing Lexora II", serif headline, one line of copy, and a "Learn More" link.

## §6 Capability grid

Serif heading "Product Innovation for the Best Legal Minds". A grid of feature blocks (orchestration, shared workspaces with ethical walls, document vault with single-query extraction, contract review, usage analytics, published research), each with a small eyebrow, a short serif or semibold title, two lines of muted copy and a placeholder visual panel. Alternate wide/narrow spans editorially rather than a uniform card grid; hairline dividers between rows.

## §7 Testimonials, stories, metrics, security, footer

- Testimonial band: large serif pull-quotes with name, role and fictional organization, plus a "Customer Story →" link; two or three quotes in a row or simple carousel.
- Story cards: heading "Real Impact for Real Clients", a row of cards with placeholder image panels and one-line outcomes, and a "See More Videos" link.
- Metrics band: five figures in a hairline-divided row — "25+ average hours saved per month", "200,000+ professionals using Lexora", "3,500+ law firms and in-house teams", "85+ countries", and an Am-Law-style adoption figure — big serif numerals, small muted labels.
- Security section: serif heading "Enterprise-Grade Security and Controls", paragraph listing SSO, audit logs, IP allow-listing and data lifecycle controls, a "More About Security" link, and a row of plain certification badge chips (SOC 2, CCPA, GDPR, ISO 27001 and similar generic labels).
- Closing CTA: centered serif line "Unlock Professional-Class AI for Your Organization" with a solid pill demo button.
- Footer: dark ink background, wordmark, columns of links (Partnerships, Help, Legal, Follow), social text links, and a small copyright line. Quiet, small type, generous padding.

## §8A Motion Table

Evidence priority: CDP capture first, then measured CSS, then JS literals, then live observation. Desktop capture (1440×900) recorded 550 genuine started animations from 798 raw CDP events; mobile (390×844) recorded 779 genuine from 908 raw. No consent or popup controls were clicked or hovered in either pass. The desktop navigation pass timed out on initial load but the page rendered and produced the events below; full-page desktop scroll depth was not verified, so scroll-triggered desktop reveals beyond the header/hero are `not recorded`.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Autoplay | Hero story progress bar | Linear fill, then advance story | 8000ms | linear | CDP |
| Autoplay | Active story tab progress | Linear fill (paused state also observed) | 4500ms | linear | CDP |
| Load / scroll into view | Client wordmark cells | Opacity fade-in, staggered delays 0–540ms in 90ms steps | 500ms | cubic-bezier(0.7, 0, 0.3, 1) | CDP |
| Hover / open | Mega-menu panel and columns | Opacity fade | 500ms | cubic-bezier(0.7, 0, 0.3, 1) | CDP |
| Hover | Nav and menu links | Color change | 300ms | cubic-bezier(0.3, 0.3, 0.3, 1) | CDP |
| Open / close | Nav chevron icon | Rotate 180deg | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| Hover | Buttons / interactive fills | Background-color and opacity change | 250ms | ease | CDP |
| Menu toggle (mobile) | Menu panel | Visibility + transform slide/fade | 150ms | ease / ease-in | CDP |
| Reveal | Generic fade-in utility | Opacity 0 → 1 | 300ms | ease-in-out (CSS variable) | CSS |
| Accordion | Accordion panels | Height expand/collapse | 300ms | ease-in-out (CSS variable) | CSS |
| Marquee | Logo/content marquee track | TranslateX 0 → -50%, infinite | 20000ms / 60000ms variants | linear | CSS |
| Shimmer | Loading placeholder | Background-position sweep | not recorded | not recorded | CSS keyframes only |
| Hero entrance | Hero content block | Opacity + translateY(12px) → 0 | not recorded | not recorded | CSS keyframes only |

Any other animation (parallax, cursor effects, page transitions, counters) is `not recorded` — do not invent timings for it.

## Responsive

Breakpoints measured in the homepage CSS include 431px, 640px, 768px, 1025px, 1106px, 1445px and 1730px (min-width steps). At 390×844 the header collapses to wordmark + menu button, the hero headline wraps to three or more lines, audience cards and feature blocks stack full-width, the metrics row becomes a two-column or single-column list, and the page is long (captured height about 15022px). At 1440×900 the content column is wide with large side margins, mega menus span the full header width, and grids use two to three columns. Hover-only menu behavior must have a click/tap equivalent; touch targets stay at least 44px.

## What does not exist

- No cookie/consent banner, popup, chat widget or newsletter modal is replicated.
- No pricing table, checkout, login form or real product UI — product visuals are abstract placeholder panels.
- No real client logos, photographs, videos, names or statistics; all are fictional placeholders.
- No dark-mode toggle, search overlay or language switcher was verified on the homepage; do not add them.
- No parallax, custom cursor or page-transition effect was recorded.

## Build

Build one static page with semantic sections in the order above: header/mega menu, hero with story progress, logo wall, audience split, launch banner, capability grid, testimonials, story cards, metrics, security, closing CTA, footer. Implement the mega menu with hover on desktop and click on touch, the hero story progress with the 8000ms/4500ms linear fills and pause-on-hover, staggered 500ms wordmark fades, and the §8A transitions exactly as tabled. Use placeholder panels (muted fills, hairline borders, simple line blocks) wherever media would go, and `.example` placeholder URLs for every link.

## Verify

- Header, hero, logo wall, platform split, capability grid, testimonials, metrics, security, CTA and footer all render in order at 1440×900 and 390×844 without horizontal scrolling.
- Mega menu opens on hover and click, chevron rotates 150ms, links recolor over 300ms, panel fades over 500ms.
- Hero progress fills linearly over 8000ms and advances stories; tab progress uses 4500ms; both pause on hover and stop under `prefers-reduced-motion`.
- Wordmarks fade in over 500ms with 90ms-step stagger delays.
- Palette uses only the seven measured hex values for brand surfaces; no real brand or client names appear anywhere; no consent banner exists.
- Mobile menu opens/closes with the 150ms visibility/transform transition and all content stacks readably.
