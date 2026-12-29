---
title: Hartwell & Vale — Hospitality Branding Studio
sourceUrl: https://crowncreative.com
siteType: Agency & Studio
author: tole
tags: hospitality, branding, interiors, editorial, agency
---

# Hartwell & Vale — Hospitality Branding Studio

## Role

You are a front-end developer rebuilding a single-page marketing homepage for a fictional hospitality branding studio, Hartwell & Vale. The studio works across brand identity, strategy, interiors and digital for hotels, restaurants and lifestyle venues, with small teams in three cities. Build a faithful structural replica of the reference layout using entirely fictional names, copy, client names and imagery.

## Goal

Produce one polished, responsive homepage that reads as an editorial agency site: a large confident hero statement, a short studio introduction, a latest-work grid, a client-logo strip, four service rows, a journal section, a project enquiry call to action, a social strip and a multi-column footer with studio addresses and a newsletter signup.

## Rules

- Use only fictional branding: the studio is Hartwell & Vale; never use any real studio, client, hotel or publication name.
- All email addresses and external links must use the `.example` domain, for example hello@hartwellvale.example.
- Do not add a cookie banner, consent popup, age gate or newsletter modal.
- Do not invent measured animation timings: where the motion table says "not recorded", keep motion minimal and generic.
- Imagery should be warm hospitality photography placeholders (hotel lobbies, restaurant interiors, table settings) with descriptive alt text; no real brand logos.
- Keep the page a single homepage; nav items may be in-page anchors or dead links to `.example` addresses.

# Replica Specification

## §1 Palette and type

Measured inline values from the reference homepage are limited to white `#ffffff`, black `#000000` and a warm cream `#f5f1e9`. Build on that restrained base: cream or white page background, near-black text, and photography carrying the colour. The reference typeface name was not recorded, so use a clean grotesque sans-serif throughout, with very large, tight-tracked headlines, small uppercase eyebrow labels with wide letter-spacing, and comfortable 16–18px body text. Headings should feel editorial rather than corporate: short lines, generous line breaks, left aligned.

## §2 Header and navigation

A slim top header carries the studio wordmark on the left. Primary navigation groups the four disciplines — Design, Strategy, Interiors, Digital — followed by About, Careers, Journal and Contact. On desktop the links sit in a single row; a prominent Contact link anchors the right side. The header should sit over or directly above the hero without a heavy background bar, keeping the first screen dominated by the headline and imagery. On mobile, collapse the links behind a simple menu button that opens a full-width stacked list.

## §3 Hero and studio introduction

Open with an oversized three-line statement in the spirit of "A design partner to the finest hospitality brands in the world." Pair it with a full-bleed or near-full-bleed hospitality photograph or short muted looping video area (a still image placeholder is acceptable). Below, a "Who we are" eyebrow introduces a large paragraph describing a globally minded, hospitality-obsessed studio shaping memorable experiences through strategy-led design and bold storytelling. Keep this section airy, with the paragraph set at display size rather than body size.

## §4 Latest work

A "Latest Work" heading introduces four project cards in a two-column editorial grid with staggered vertical offsets. Each card is a large image with a project title and one-line subtitle beneath, for example a grand city restaurant identity, a luxury island resort launch, a reimagined landmark hotel, and a boutique wine hotel with a playful identity — all with invented names. End the section with a "View all work" text link with an arrow. Cards should be fully clickable in feel, with the image dominating each card.

## §5 Trusted by

A "Trusted By" eyebrow heads a quiet strip of fictional client wordmarks rendered as styled text (invented hotel and restaurant group names in varied type styles), arranged in a wrapping row or grid at low contrast. No real logos, no colour, no boxes: just names in muted grey-black on the page background.

## §6 Services

An "Our Services" heading introduces four stacked service rows: Design, Strategy, Interiors and Digital. Each row pairs the discipline name at large size with a one-sentence description — branding that gives places a character of their own; creatively led strategy for hospitality and lifestyle brands; functional, memorable interiors; websites blending design, functionality and accessibility — plus an "Explore" link per row. Separate rows with hairline rules and give each row generous vertical padding so the list reads like an index.

## §7 Journal, call to action, social and footer

A "From the journal" section shows two or three article cards with invented publication names, article titles and "Read article" links, plus a note about the studio newsletter with a follow link. Next, a "Work with us" call to action: "Have a project in mind?" with a short invitation sentence and a Contact button. Then a social strip headed "Follow us on Instagram" with the fictional handle @hartwellvale and four square image tiles with short captions. The footer contains Explore links (the four disciplines, Our Studio, Journal), three studio address blocks (invented street addresses in three cities), a newsletter signup with Name and Email fields and a Submit button, social links, a copyright line, and AI, Cookies and Privacy policy links.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero media slot | Fade-up: sampled from opacity 0 / translateY(24px) to opacity 1 / translateY(0) | 1200ms (1750ms delay) | ease-out (keyframe) | CDP CSS animation, desktop + mobile |
| Page load | Hero headline | Fade-up: sampled from opacity 0 / translateY(24px) to opacity 1 / translateY(0) | 1200ms (1950ms delay) | ease-out (keyframe) | CDP CSS animation, desktop + mobile |
| Scroll into view | Social image tiles | Opacity and visibility transition | 500ms | ease | CDP CSS transitions, desktop + mobile |
| Scroll/hover pass (exact trigger not isolated) | Pseudo-element overlay/underline | Transform and opacity transition | 700ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP CSS transitions, desktop + mobile |
| Scroll/hover pass (exact trigger not isolated) | Menu dropdown container | Border-colour transition on all four sides | 200ms | ease-in-out | CDP CSS transitions, desktop + mobile |
| Scroll/hover pass (exact trigger not isolated) | Menu bar element | Background-colour transition | 300ms | ease | CDP CSS transitions, desktop + mobile |
| Scroll into view (desktop only) | Text call-to-action link | Visibility transition | 300ms | ease | CDP CSS transition, desktop |
| Hover | Work cards | Image scale or overlay shift | not recorded | not recorded | not isolated in capture |
| Hover | Nav and text links | Underline or colour shift | not recorded | not recorded | not isolated in capture |
| Menu open (mobile) | Navigation panel | Slide or fade | not recorded | not recorded | not observed |

Measured by CDP re-capture on 2026-12-26: desktop (1440×900) returned 152 raw events and mobile (390×844) returned 114 raw events. Excluding canceled events, the splash/loader sequence, and third-party accessibility-widget popup artifacts, 38 genuine desktop events and 34 genuine mobile events remained. The hero fade-up re-fired during the scroll passes with the same measured timing. Durations and easings above come only from that capture; anything not isolated there stays "not recorded" rather than estimated. Do not replicate the splash/loader sequence or any accessibility/consent popup as part of the build.

## Responsive

Desktop layout is a wide editorial grid with large display type and two-column work cards. The rendered mobile pass completed for motion capture, but mobile layout was not visually verified, so treat the following as sensible defaults, not observations: stack work cards and journal cards in one column, collapse navigation behind a menu button, scale the hero statement down while keeping its three-line rhythm, wrap client wordmarks into two or three columns, and stack footer columns vertically with the newsletter form full width. Breakpoints, exact type sizes and spacing at small widths are unverified limits of this specification.

## What does not exist

There is no pricing table, no booking engine, no e-commerce, no login, no search, and no testimonial carousel on this homepage. There is no cookie banner to replicate. Client logos, project names and article titles in the reference are real-world names and must not be reproduced; use invented equivalents everywhere. No measured colour palette beyond the three inline values in §1,.

## Build

Build a single static page (semantic HTML, one stylesheet, minimal JavaScript only for the mobile menu toggle). Use CSS grid for the work and journal sections, flexbox for header, client strip and footer, and fluid type via clamp() for display headings. Keep images as placeholders with fixed aspect ratios so layout does not shift. Honour prefers-reduced-motion by disabling any entrance or hover transforms.

## Verify

Check that: the fictional studio name appears consistently and no real brand, client or publication name appears anywhere; every email and external link uses `.example`; the four services, four work cards, journal, call to action, social strip and three-address footer are all present; the page works at 1440×900 and 390×844 without horizontal scrolling; keyboard focus is visible on links, the menu button and form fields; and no cookie banner or popup appears.
