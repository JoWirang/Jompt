---
title: Northbeam Collective — Technology for Wider Access
sourceUrl: https://block.xyz
siteType: Finance
author: tole
tags: corporate, minimal, finance, video, typography
---

# Northbeam Collective — Technology for Wider Access

## Role

You are a front-end builder recreating a spare corporate homepage for a fictional financial-technology collective. Fidelity means restraint: one centred statement, a quiet top navigation, and a sequence of six product vignettes, with almost nothing else competing for attention.

## Goal

Build a single-page site for "Northbeam Collective" (fictional; use northbeam.example for any address shown) whose message is that a family of six products widens access to everyday economic tools. The page should feel like a calm gallery: off-white ground, black type, generous empty space, and short looping product films presented as labelled placeholder boxes.

## Rules

- Use only fictional brand, product, and people names; every link points to a northbeam.example address or a same-page anchor.
- Do not reproduce any real logo, wordmark, product film, or copy; media are labelled placeholder boxes with a play glyph and a caption.
- Do not add a cookie or consent banner, newsletter popup, pricing table, testimonial carousel, or marketing sections that are not specified here.
- Keep the page to one statement, six product vignettes, navigation, and a minimal legal footer.
- Motion timings may only use the measured values in §8A; anything unobserved stays "not recorded" rather than invented.

# Replica Specification

## §1 Palette and type

Measured homepage palette (maximum seven values, from the homepage and its own linked stylesheets):

- `#fbfbfb` — near-white page and navigation ground.
- `#fff` — pure white intro cover.
- `#000` — primary text and marks.
- `#191919` — softened near-black text.
- `#666` — muted secondary text.
- `#ececec` — hairline dividers and quiet fills.
- `#f5f5f5` — pale panel fill.

Colour otherwise arrives only inside the product films; the interface itself stays monochrome. Type is a neutral grotesque sans throughout: the hero statement is regular weight (400), line-height about 126%, slight positive letter-spacing, centred, capped near 60% of viewport width on desktop and 80vw on small screens. Navigation labels are small (roughly 12–16px fluid), sentence case, with one uppercase fellowship-style item. Fluid sizing steps at 480px, 960px, 1440px, and 1920px breakpoints.

## §2 Intro cover

On first load a full-viewport white cover sits above everything (highest layer), centring a single geometric logo mark in a three-by-three grid cell, with a progress cursor. It fades away to reveal the page in the measured two-phase sequence in §8A (cover phases of 800ms then 1000ms; centred logo container phases of 400ms then 600ms, sampled opacity falling from 1 to 0). The navigation logo likewise starts transparent and fades in once the landing state is shown (200ms ease-in, measured on mobile).

## §3 Top navigation

A sticky top bar on the near-white ground with a hairline bottom border (`#ececec` family). Left: the geometric logo mark. Centre/right: a row of text items — News, Impact, AI, Open Source, Digital Currency, Careers, FELLOWSHIP (uppercase), Investors — plus Legal and Privacy at the far edge on wide screens. Items are plain text links with no pills or underlines at rest; hover shifts colour/background gently (see §8A). Some items carry a small chevron that rotates 180 degrees when its dropdown opens; the dropdown is a full-width panel under the bar whose height animates open. On mobile the bar collapses to logo plus a menu button opening a full-height panel with stacked items separated by hairlines.

## §4 Hero statement

The first and dominant section is a single centred sentence in large grotesque type, for example: "northbeam builds technology for economic empowerment" — lowercase, no punctuation flourish, no subheading, no call-to-action button. It sits optically centred in the viewport with very large empty margins above and below. Nothing else shares the screen except the navigation.

## §5 Product vignette sequence

After the statement, six product sections follow, one per fictional product: Tillpoint (point of sale), Pocketloop (consumer payments), Laterly (pay-over-time), Waveform (music streaming), Keyhaven (self-custody wallet), and Forgechip (mining hardware). Each section centres a 1:1 looping muted film placeholder — a labelled box reading e.g. "[Placeholder film: Tillpoint product loop, 1:1]" — with the product name as a text link beneath or beside it. Only one section is visible at a time in the rendered design: sections are stacked in the same centred stage and crossfade by opacity as the visitor scrolls, inactive sections ignoring pointer input. Implement this as a scroll-driven stage where the active vignette fades in while the previous fades out; if that proves fragile, a simple vertical stack of the same six centred vignettes is the acceptable fallback. Films autoplay muted and loop, with a poster placeholder shown before playback.

## §6 Search and assistant overlay

A search affordance in the navigation opens a full-screen overlay modal with two tabs, "Search" and "AI Chat", a single text input, and a short disclosure paragraph explaining that an automated assistant is used, linking to fictional privacy and terms pages on northbeam.example. The overlay is hidden by default and must not appear unprompted. Keep it plain: white ground, hairline tab underline for the active tab, no decorative imagery.

## §7 Footer

A minimal footer repeats the legal essentials only: Legal and Privacy text links and a copyright line for the fictional collective. No multi-column sitemap, social icons row, or newsletter form.

## §8A Motion Table

Evidence priority: rendered capture > measured stylesheet values > script literals > live impression. Rendered capture completed at 1440×900 and 390×844: 4 genuine desktop and 6 genuine mobile animation starts (raw CDP events 20 desktop / 22 mobile; six 1000ms linear loading-spinner starts per viewport excluded as loader artefacts, cancellations not counted). Rows marked "Rendered capture" are those measured events only; remaining rows rest on measured stylesheet values from the homepage's own linked styles, and unobserved behaviour is marked not recorded.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, phase 1 | Intro centred logo container | WebAnimation phase; sampled opacity over the full intro falls 1 → 0 | 400ms | linear (effect level) | Rendered capture, desktop + mobile |
| Page load, phase 2 | Intro centred logo container | Follow-on WebAnimation phase, fill forwards | 600ms | linear (effect level) | Rendered capture, desktop + mobile |
| Page load, phase 1 | Intro white cover | WebAnimation phase; sampled opacity over the full intro falls 1 → near 0 | 800ms | linear (effect level) | Rendered capture, desktop + mobile |
| Page load, phase 2 | Intro white cover | Follow-on WebAnimation phase, fill forwards | 1000ms | linear (effect level) | Rendered capture, desktop + mobile |
| Landing reveal | Navigation logo mark | Opacity transition (two marks crossfading, sampled 0 → 0.87 and 1 → 0.13 mid-transition) | 200ms | ease-in | Rendered capture, mobile (2 starts) |
| Scroll / stage change | Product/statement section | Opacity crossfade in/out | 400ms, 90ms delay | ease-in-out | Measured stylesheet |
| Dropdown open/close | Full-width nav panel | Height expands/collapses | not recorded (variable-driven) | cubic-bezier(0, 0, 0.75, 1) | Measured stylesheet |
| Dropdown toggle | Chevron icon | Rotates 180deg | 150ms | cubic-bezier(0, 0, 0.75, 1) | Measured stylesheet |
| Hover | Nav item / button | Background and colour shift | 100–200ms | ease-in-out / ease | Measured stylesheet |
| Hover | Icon fill | Fill colour shift | 200ms | ease | Measured stylesheet |
| Overlay open | Modal content | Fade in | 300ms | ease | Measured stylesheet |
| Ambient | Product films | Muted looping playback | not recorded | n/a | Homepage markup |
| Scroll | Parallax, pinning, or staggered reveals beyond section crossfade | — | not recorded | not recorded | Unobserved |

Loading spinners exist in the styles (800ms and 1000ms linear rotations) but are loader artefacts, not page motion; do not showcase them, and a small placeholder shimmer is sufficient while a film loads. Respect prefers-reduced-motion by disabling the crossfade travel and showing sections statically.

## Responsive

Breakpoints measured in the styles: 480px, 960px, 1440px, and 1920px, with fluid type and gaps interpolated between them. Desktop (1440×900 reference): statement capped near 60% width, full nav row visible. Mobile (390×844 reference): statement widens to about 80vw, navigation collapses behind a menu button into a full-height panel, and the 1:1 film placeholder spans most of the width. Honest limits: rendered desktop (1440×900, page height 900px in capture) and mobile (390×844, page height 4205px in capture) captures completed and proved the intro and landing-logo motion above; no scroll-stage, dropdown, hover, or overlay animation fired during capture, so exact mobile spacing, stage behaviour on touch scroll, and dropdown geometry remain inferred from stylesheet rules only.

## What does not exist

No hero image or illustration, no call-to-action button, no pricing, no statistics band, no testimonials, no blog cards, no team grid, no cookie banner, no chat bubble floating over the page, and no footer sitemap. If a component is not named in this specification, leave it out.

## Build

One static page (HTML/CSS plus a small script for the stage crossfade, dropdown, mobile menu, and overlay) is enough. Use CSS custom properties for the seven palette values and the fluid type scale. Product films are labelled placeholder boxes with a poster area; do not hotlink real media. Links use northbeam.example paths such as northbeam.example/news and northbeam.example/careers. Keep total interface colour monochrome so the placeholder boxes read as the only colour source, mirroring the reference.

## Verify

Check: statement centred with no CTA; six fictional product vignettes in order, each a labelled 1:1 placeholder; nav items and uppercase fellowship item present; dropdown chevron rotates; mobile menu opens full-height; search overlay hidden until invoked; section crossfade uses 400ms ease-in-out with 90ms delay; no consent banner anywhere; no real brand names, logos, or domains outside the source reference in the header.
