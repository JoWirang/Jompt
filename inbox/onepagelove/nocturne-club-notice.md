---
title: Nocturne Club Notice
sourceUrl: https://enjoymxxn.com
siteType: Landing Page
author: tole
tags: notice, waitlist, minimal, dark, one-page
---

# Nocturne Club Notice

## Role

You are a front-end developer building a single, quiet holding page for a fictional drinks label. The page has one job: explain, calmly and briefly, that sales are paused, and invite visitors to leave an email address so they can be told when the club reopens. Build exactly that page — nothing more. There is no shop, no navigation, no product grid, and no marketing funnel beyond the one email capture.

## Goal

Produce a self-contained one-page site for the fictional brand "Nocturne Club" that reads as a composed, confident pause notice: a near-empty black page, one centred column of text, an oversized brand mark, a short explanation, an email signup form, and a small grey footer pinned to the bottom of the viewport. The visitor should understand the situation within five seconds and be able to join the list without scrolling on a typical desktop screen.

## Rules

- Fictional content only: the brand, copy, people, and addresses on the page are invented for this build. Do not use any real brand name, logo, domain, or product name anywhere in the output.
- Use `.example` addresses for any email or link placeholder (for example `hello@nocturne-club.example`). Never use a real-looking domain.
- Media is represented by labelled placeholder boxes (for example a box labelled "Brand mark placeholder"), never by hotlinked or copied imagery.
- No cookie or consent banner of any kind, and no pop-up, modal, toast, or chat widget.
- No navigation bar, no menu, no product cards, no prices, no checkout, and no social feed.
- Keep the page to a single column; do not add sidebars, hero splits, or multi-column feature sections.
- Motion is minimal: one short fade-in of the whole content block on load, and nothing else. Do not add further entrance animations, parallax, marquees, or hover theatrics beyond the motion table.
- The form must be usable with a keyboard, with a visible focus state and a real label for the email field.

# Replica Specification

## §1 Palette and type

The palette is measured and extremely restrained — three colours only:

- Page background: `#000` (pure black).
- Primary text: `#fff` (pure white).
- Muted footer text: `#7f7f7f` (mid grey).

No accent colour, gradient, border colour, or shadow colour is recorded; do not invent one. If the submit button needs a fill, use white with black text, and if the input needs an outline, use the muted grey — both derived from the three measured colours above rather than new hues.

Type is a single neutral humanist sans-serif stack throughout, with system sans fallbacks. There is no display serif, no script, and no second family. Measured text sizes in the reference stylesheet are 150px (the oversized mark/headline scale, line-height 1, with a wide font-stretch of 150%), 28px (large supporting line, regular weight), 20px (body-size line, regular weight), and 12px (small footer text). Weights stay at regular (400); hierarchy comes from size and colour, not boldness. An uppercase treatment with normal letter-spacing is available for short labels. Text is centre-aligned throughout the column and the footer.

## §2 Page shell and layout

The page fills the viewport height exactly. The body is a vertical flex column: a main region that grows to fill available space, and a footer that does not shrink and sits at the bottom. Inside the main region, a single centred content column carries generous vertical padding (30px top and bottom) and 20px side padding. At viewport widths of 1024px and above, the column is capped at a maximum width of 880px and centred with automatic side margins; below that width it spans the available width minus its side padding. Everything inside the column is centre-aligned. The overall impression is a lot of black space around a small amount of white text — resist any urge to fill the emptiness.

## §3 Brand mark

At the top of the column sits the brand mark at the oversized 150px scale: a labelled placeholder box reading "Nocturne Club mark placeholder", constrained to at most 70% of the column width on small screens and at most 400px wide at 1024px and above. It is a flat, single-colour mark in white on black — no gradient, no outline treatment, no drop shadow, and no animation. Keep clear space above and below it so it reads as the page's single visual event.

## §4 Headline and explanation

Above the headline, a short uppercase date line at the small scale may anchor the notice in time, for example "12 December 2026 — a pause, explained". Below the mark, a short bold-feeling headline at the 28px large-line scale states the situation plainly, for example "Grounded. Not gone." — followed by the invitation to join the club in the form button below. Under it, one or two sentences at the 20px body scale explain the pause in plain, fictional terms, for example: "We have had to pause sales of our botanical aperitifs for now. This is not the end of Nocturne Club — our mission to rethink the evening drink is far from over." Keep the tone composed and forward-looking rather than apologetic or legalistic. Do not name any real regulation, company, product, or place. A short uppercase label may sit above the headline if needed, but the page works without one; do not stack multiple labels, badges, or eyebrow lines.

## §5 Email capture form

The single interactive element is an email signup form centred in the column, presented as one tidy block: a labelled email input ("Email address") with a placeholder such as `you@post.example`, and a submit button labelled "Join the list". On desktop the input and button may sit on one row; on narrow screens they stack full-width. The input is dark or transparent with white text and a muted-grey outline; the button is white with black text. Corner radius is not recorded in the reference stylesheet, so keep corners square or only minimally rounded and state that choice in a code comment. On submit, replace or supplement the form with a short confirmation line such as "You're on the list. We'll write when the doors reopen." — this confirmation behaviour is a sensible completion of the form, not a recorded animation, so keep it instant with no confetti, checkmark draw-on, or sliding panel. Include a one-line privacy note under the form in the 12px small size and muted grey, for example "One email when we reopen. No noise, and you can leave at any time." Do not add name fields, phone fields, checkboxes, preference centres, or a second form anywhere on the page.

## §6 Footer

The footer is a single centred line of 12px muted-grey (`#7f7f7f`) text with 8px of padding below it, for example "© Nocturne Club 2026. All rights reserved." It sits at the bottom of the viewport because of the flex shell, not because it is fixed or sticky. There are no footer columns, link lists, social icons, address blocks, or legal link rows. If the content column ever grows taller than the viewport on a short screen, the footer simply follows the content in normal flow.

## §7 Spacing and proportion

Vertical rhythm is loose: 30px of padding at the top and bottom of the content column, clear gaps between mark, headline, explanation, and form, and the footer held apart at the page bottom. The column cap of 880px at desktop widths keeps line lengths short and the composition centred in a wide field of black. Nothing touches the viewport edges except the black background itself; the 20px side padding is the minimum gutter at every width. Do not add cards, panels, dividers, or background bands — the sections are separated by space alone.

## §8A Motion Table

The page's own stylesheet records no transitions or keyframe animations; the single recorded motion is the content block fading in once on load, measured in rendered capture at both desktop and mobile widths. Every other row reports honestly rather than inventing timings.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Whole content block (mark, headline, copy, form) | Opacity fade-in from 0 to fully opaque, once | 400ms | ease |
| Scroll | Whole page | No scroll-linked motion recorded; page is one viewport tall | not recorded | not recorded |
| Hover | Submit button and email input | No hover transition recorded; any state change is instant | not recorded | not recorded |
| Focus | Email input | Focus indication only; no animated focus ring recorded | not recorded | not recorded |
| Submit | Form / confirmation line | Confirmation shown; no animated transition recorded | not recorded | not recorded |
| Idle / loop | Any element | No looping or ambient animation recorded | not recorded | not recorded |

Build exactly that one 400ms ease fade-in for the content block on load, and no other animations or transition timings. All other state changes are instant.

## Responsive

One breakpoint is measured: 1024px. At and above it, the content column caps at 880px and centres, and the brand mark caps at 400px wide. Below it, the column is fluid with 20px side padding and the mark is capped at 70% of the column width. The 150px mark scale, 28px headline, 20px body line, and 12px footer are the measured sizes; on a narrow phone the mark placeholder and headline should scale down proportionally so nothing overflows, but that small-screen scaling is an inference from the fluid column rather than a separately measured rule — no intermediate tablet breakpoint is recorded, so tablet widths simply follow the below-1024px fluid behaviour until the cap engages. The form stacks vertically on narrow screens and may sit on one row when space allows. The footer remains a single centred line at every width. Rendered capture was completed at both 1440×900 desktop and 390×844 mobile widths, and the single 400ms fade-in was recorded identically at both.

## What does not exist

- No navigation, header bar, menu, or breadcrumb.
- No shop, product grid, pricing, cart, or checkout.
- No hero image, photography, video, carousel, or gallery.
- No feature list, testimonial, press logos, FAQ, or blog section.
- No social icons, share buttons, or embedded feeds.
- No cookie or consent banner, pop-up, modal, or chat widget.
- No second form, account creation, or password field.
- No animation system beyond the one load fade-in: no parallax, marquee, staggered entrances, or looping motion.
- No accent colour, gradient, card, panel, or divider styling.
- No multi-column layout at any viewport width.

## Build

Build a single static page (one HTML file with embedded or linked CSS is enough; a framework is unnecessary). Structure: a full-height flex column body containing a growing main region and a footer. Inside main, one centred content column with 30px vertical and 20px horizontal padding, capped at 880px from 1024px up. Place, in order: the labelled brand-mark placeholder, the headline, the two-sentence explanation, the email form with its privacy note, and nothing else. The footer holds the single muted copyright line. Use the three measured colours only, the single humanist sans stack, and the measured size scale (150px mark, 28px headline, 20px body, 12px small). Wire the form to show the confirmation line on submit with basic email validation, keep everything keyboard-accessible with a visible focus state, and add no motion beyond the single 400ms ease fade-in of the content block on load. All copy, names, and addresses are the fictional ones given in this specification or equally fictional substitutes.

## Verify

- The page is black (`#000`) with white (`#fff`) primary text and a `#7f7f7f` footer line, and no other colour appears.
- The layout is one centred column; at 1024px and above it caps at 880px, and the footer sits at the bottom of a full-height flex shell.
- The brand mark is a labelled placeholder, at most 70% of the column below 1024px and at most 400px above it.
- Headline, explanation, and form appear in that order, centre-aligned, at the 28px / 20px scales with regular weight.
- The email form has a real label, validates input, is fully keyboard usable, and shows an instant confirmation on submit.
- No navigation, shop, imagery, banner, pop-up, or extra section exists anywhere on the page.
- The only motion is the content block's single 400ms ease opacity fade-in on load; no animation or transition runs on scroll, hover, focus, or submit.
- At a 390px-wide viewport nothing overflows horizontally, the form stacks, and the footer remains one centred line.
- Every name, address, and link on the page is fictional, using `.example` where an address is shown.
