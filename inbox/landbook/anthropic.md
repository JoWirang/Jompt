---
title: Northlight Labs — Careful Intelligence
sourceUrl: https://www.anthropic.com
siteType: Tech & SaaS
author: tole
tags: ai, research, editorial, serif, minimal
---

# Northlight Labs — Careful Intelligence

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a calm, editorial AI-research company homepage. Use only fictional branding and copy supplied below. The fictional company is Northlight Labs; its assistant product is called Lumen. Do not use any real company, product, model, or person names anywhere in the build.

## Goal

Recreate a warm off-white, serif-led homepage that reads like a printed research journal crossed with a product site: a slim top navigation, a large statement hero with a muted video-style panel, a featured model-release card, three dated announcement rows with portrait image placeholders, four numbered principle cards, and a dense multi-column footer. The page should feel quiet, spacious, and trustworthy rather than flashy.

## Rules

- Single self-contained page; no external images, fonts, or scripts. Media are labelled placeholder boxes only, e.g. `[Placeholder: muted abstract landscape video panel, 16:9]`.
- All links point to `https://northlight.example/...` paths and any email shown uses an `.example` address such as `hello@northlight.example`.
- Never add a cookie or consent banner, popup, chat widget, pricing table, testimonial carousel, or sign-up form — none of those belong on this page.
- Respect `prefers-reduced-motion`: disable entrance fades and dropdown scaling for those users.
- Keep copy fictional and generic; do not copy real headlines, dates tied to real releases, or real product names.

# Replica Specification

## §1 Palette and type

Measured colours (use exactly these, no others for core surfaces): near-black ink `#141413`, warm paper background `#faf9f5`, terracotta accent `#d97757`, muted grey text `#5e5d59`, soft cream panel `#f0eee6`, pale stone border `#e8e6dc`, and dark slate `#30302e` for the hero panel and footer text blocks.

Typography is a three-family system described in words only: an elegant transitional serif for headlines and large statements, a neutral humanist sans for navigation, buttons, and body copy, and a monospace for small labels, dates, and eyebrow tags. Headlines are large, tight-leaded, and left-aligned; body text is modest (around 16–18px) with generous line-height. Eyebrow labels are small, uppercase or small-caps in feel, letter-spaced, and grey.

## §2 Header navigation

A slim fixed/sticky header on the paper background with a hairline bottom border. Left: a simple geometric wordmark placeholder `[Placeholder: Northlight wordmark]` plus a "News" link. Centre-left: four pill-shaped tertiary buttons with trailing chevron icons — Research, Policy, Commitments, Company — each opening a dropdown panel (see §8A). Right: a filled dark pill call-to-action, "Try Lumen". Buttons are fully rounded, small, and quiet until hovered, when background, border, shadow, and text colour shift together. On mobile the four section buttons collapse behind an icon-only menu button, leaving the wordmark and the "Try Lumen" pill visible.

## §3 Hero statement

Below the header, a very large serif headline spanning most of the content width: "Intelligence research that puts safety at the frontier." Under it, a two-to-three-line sans paragraph explaining that Northlight Labs is a public-benefit research company working to secure the benefits of advanced AI while reducing its risks. The hero sits over / beside a wide, muted, dark-slate media panel labelled `[Placeholder: slow abstract landscape video panel with soft scrim]`, with a subtle scrim that fades in over the panel. Hero text pieces arrive in a staggered fade (see §8A). A small scroll cue may sit at the panel's lower edge; keep it understated.

## §4 Featured release card

Directly under the hero, a wide cream card (`#f0eee6`) announcing the newest models. Eyebrow in mono: "LUMEN". Serif title: "Harbour 2.1 and Meadow 2.1". One sans sentence: "More capable models for coding, analysis, and visual work." Two actions: a text link "Read more" with an arrow, and a dark pill "Try Lumen". The card has generous padding, softly rounded corners, and a hairline stone border. No product screenshot — if imagery is needed, use `[Placeholder: abstract gradient release artwork]`.

## §5 Announcement rows

Three stacked announcement entries, each a row with a portrait (4:5) image placeholder on one side and text on the other, separated by hairline borders. Each entry has: a mono eyebrow category (Announcements / Science / Announcements), a mono date, a serif headline, a two-line sans summary, and small labelled link groups such as "Model details — Harbour · Meadow", "System card — View", and a final "Read announcement" arrow link. Fictional entries: (1) "Introducing Harbour 2.1 and Meadow 2.1" — deeper coding and knowledge-work ability; (2) "Introducing Lumen Fieldnotes" — an open catalog of promising biology ideas with research grants; (3) "Introducing Summit 1.4 and Vale 1.4" — the most capable models for demanding technical work. Image placeholders are labelled, e.g. `[Placeholder: portrait editorial photograph, warm tones]`. Rows stack vertically on mobile with the image first.

## §6 Principle cards

A section introduced by two quiet "Learn more" text links, then four numbered cards in a row (2×2 on tablet, stacked on mobile), each with a mono number (01–04), a category eyebrow, a serif title, and two lines of sans copy: 01 Institute — "The Northlight Institute", confronting the challenges powerful AI poses to society; 02 Alignment — "The Lumen Charter", a description of the values guiding the assistant's behaviour; 03 Responsible scaling — "Responsible scaling policy", a voluntary framework for managing severe risks; 04 Policy — "Core views on AI safety", why safety research matters. Cards are flat on the paper background with hairline borders; hover only deepens border/text colour slightly.

## §7 Footer

A large footer on the cream panel colour. Top: eight link columns with small sans headings — Research, Policy, Commitments, Company, Products, Models, Solutions, Help and security, Terms and policies — each with a short stack of quiet grey links to `https://northlight.example/...`. Below, a mission block: heading "Our mission" and a serif sentence stating Northlight is a public benefit corporation whose mission is the responsible development of advanced AI for the long-term benefit of humanity. Bottom row: "Log in" link, product links "Lumen" and "Lumen console", contact `hello@northlight.example`, and a small copyright line "© 2026 Northlight Labs PBC". Keep footer text small and grey; no social icon row, no newsletter form.

## §8A Motion Table

Evidence priority used: rendered animation events first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no durations are invented.

| Trigger | Element | Effect | Duration / easing (measured) |
|---|---|---|---|
| Page load | Hero headline lines, paragraph, call-to-action row | Staggered opacity fade-in, delays stepping 100ms → 200ms → 300ms → 400ms | 1000ms, cubic-bezier(0.33, 1, 0.68, 1) |
| Page load | Hero media scrim | Opacity fade over the video panel | 700ms, cubic-bezier(0.33, 1, 0.68, 1) |
| Page load / scroll | Header wordmark wrapper | Small horizontal translate settle | 633ms, ease |
| Hover / focus | Nav pill buttons and links | Colour, background, border, shadow, and transform transition together | 150ms, ease-in-out (dominant); some links 200ms, ease-out |
| Click nav section button | Dropdown panel | Opacity fade plus scale from 0.9 to 1.0; chevron icon rotates | 150ms, ease-in-out |
| Hover | Announcement and principle cards | Border and text colour shift only | 150–200ms, ease-out |
| Scroll | Section reveals below the fold | Not recorded as distinct rendered events in capture; do not invent — use a plain 300ms ease-out opacity fade if needed, or none | Not recorded |
| Reload | Hero sequence | Not separately recorded; build may replay the load fade | Not recorded |
| Ambient / looping background motion | — | Not recorded in rendered capture | Not recorded |

Stylesheet dissection also showed common transition values of 150ms, 200ms, 250ms, and 300ms with ease-out predominating, which supports the table above; longer decorative keyframe loops existed in CSS but were not confirmed as rendered on the homepage, so they are not specified for the build.

## Responsive

Verified at desktop 1440×900 and mobile 390×844 viewports: desktop shows the full nav, wide hero, side-by-side announcement rows, and four principle cards across; mobile collapses nav to wordmark + call-to-action + menu icon, stacks announcement rows image-first, and stacks principle cards, roughly doubling page height. Intermediate breakpoints (tablet widths, very wide screens) were not directly observed in rendered capture, so behaviour there is inferred from stylesheet breakpoints only — implement sensible stacking between 640px and 1280px and do not claim pixel fidelity at unobserved widths. Touch targets for nav pills should stay at least 40px tall on mobile.

## What does not exist

No cookie/consent banner, no marketing popup, no pricing section, no testimonial or logo wall, no chat widget, no search overlay on the homepage surface, no newsletter or contact form, no social-media icon row, no dark-mode toggle, and no autoplaying sound. Do not add any of these.

## Build

Build one static page (semantic header, main, section, article, footer elements) with inline CSS only. Use the seven measured colours from §1, serif/sans/mono system stacks described in words, labelled placeholder boxes for every image and the hero video panel, fictional copy as specified, and `https://northlight.example/...` links throughout. Implement the dropdowns with button + panel markup, keyboard-focusable, closing on Escape and outside click. Add the §8A motion exactly as tabled, gated behind `prefers-reduced-motion: no-preference`.

## Verify

Check: (1) no real brand, product, or model names appear anywhere; (2) every link is an `.example`/`northlight.example` destination and every image is a labelled placeholder; (3) hero fade staggers at 100ms steps over 1000ms and nav/dropdown transitions run at 150ms ease-in-out; (4) at 390px wide the nav collapses, rows stack, and nothing overflows horizontally; (5) at 1440px wide the four principle cards sit in one row and the footer columns align; (6) reduced-motion users see content immediately with no fades or scaling; (7) no banner, popup, form, or pricing block exists on the page.
