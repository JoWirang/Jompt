---
title: Meridian Mates
sourceUrl: https://there.pm
siteType: Tech & SaaS
author: tole
tags: menubar-app, time-zones, desktop-tool, landing-page, minimal
---

# Meridian Mates

## Role

You are a front-end developer building Meridian Mates, a fictional desktop menubar app that shows the local time of friends, teammates, and family at a glance. Build one quiet, centred marketing page: a slim top bar with the app mark at the left and two small links at the right; a centred hero with one headline, one blue download pill, and a small monospace meta line with an install-via-package-manager button; a wide labelled placeholder for the app screenshot, flanked by small floating sun and moon decorations; a used-by line above a wrapped row of nine fictional company marks; a two-column grid of four feature cards; and a compact footer. Add nothing beyond this specification: no pricing, no testimonials, no frequently-asked-questions block, no blog, no newsletter form, no second page, and no footer columns.

## Goal

One self-contained page that feels like a small, friendly utility made by two people: a white ground, near-black ink, generous white space, one saturated blue call to action, very light grey feature cards, and dimmed company marks that colourise on hover. Motion is gentle and exact where measured in rendered capture: the sun and moon decorations drift and tilt on a slow seven-second loop, company marks brighten over 120 ms, and the download pill darkens over 150 ms. Everything else changes plainly or stays still. Load nothing external, play no audio, and use placeholder panels for every image.

## Rules

- Use only the fictional app name, company names, maker names, and copy written in this prompt. No real app, company, platform, package manager, social network, code host, or person is named anywhere.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@meridianmates.example.
- Every image is a labelled placeholder panel, for example "Placeholder: app screenshot", "Placeholder: sun illustration", or "Placeholder: company logo". Draw no real logo and embed no external media.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: the sun and moon rest still, and hover changes apply instantly.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Nothing is submittable: there is no form element on the page, and the download and install controls are inert links or buttons pointing at .example addresses or in-page anchors.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the interface only:

- `#fff` — the page ground and the text on the blue pill.
- `#1d1d1f` — near-black primary ink for the headline, headings, and body text.
- `#555` — mid-grey secondary text for feature descriptions and footer links.
- `#888` — paler grey for the small meta line and quiet labels.
- `#0070f3` — the saturated blue download pill at rest.
- `#0366d6` — the deeper blue the pill darkens to on hover, and the link accent.
- `#fafafa` — the very light grey ground of the feature cards.

Company marks rest dimmed to about sixty percent opacity and near-greyscale, then restore full opacity and colour on hover; their placeholder chips may use muted named colours so the colourising effect is visible, but no further hex values are introduced. The app mark placeholder is sky blue in character, and the screenshot placeholder may carry soft, colourful stand-in rows, but the chrome of the page stays white, ink, grey, and the one blue.

Typography by character only, never by name. Everything is a friendly system sans-serif: the hero headline is large, tight, and semibold at about 36 px, capped near 600 px wide so it wraps into two or three centred lines; feature headings are about 19 px; the used-by line is about 18 px; body text and links are about 16 px; and the small meta line under the hero is about 14 px in a monospace face, giving the page its one technical accent. Feature emoji sit at about 30 px. Nothing is set in a serif or display face. Corners are modest: the download pill is about 42 px tall with a 10 px radius and 24 px of side padding, feature cards have an 8 px radius with roughly 18 px by 22 px padding, and placeholder panels are gently rounded.

## Top bar

A single row spread to the edges of a content column about 900 px wide inside a page column capped near 1000 px. At the left, a small square placeholder labelled "Placeholder: Meridian Mates app icon" beside, or standing in for, the app mark. At the right, two quiet items: a text link reading "Follow the studio" and a small square placeholder labelled "Placeholder: source-code mark", both pointing at .example addresses. Their text darkens instantly on hover with no transition. The bar carries no navigation menu, no search, and no sign-in button.

## Hero

Centre-aligned, with generous space above and below. The single level-one headline reads, in spirit, "The local time of your friends, teammates, and family, right in your menubar", set large and tight. Below it, the blue download pill reads "Download for desktop" in white text; on hover its background darkens from the resting blue to the deeper blue over 150 ms with an ease-out curve. Under the pill, one small monospace meta line gives the minimum system version and the download size as plain fictional data, for example "Requires desktop OS 12 or later · 4.2 MB", followed inline by a quiet text button reading "Install via package manager". That button's text darkens instantly on hover, and activating it does nothing beyond, at most, showing the fictional install command `install meridian-mates` as plain text; no timing for that reveal was recorded, so it appears plainly or not at all.

## Screenshot and floating decorations

Below the hero, a wide placeholder panel spanning the content width, labelled "Placeholder: app screenshot". Inside it, sketch the app as static stand-in rows so the panel reads as a product shot rather than an empty box: a small menubar strip at the top, then five rows pairing fictional people with places and clock readouts, for example "Ana — Lisbon — 09:41", "Ben — Toronto — 04:41", "Citra — Jakarta — 16:41", "Diego — Mexico City — 02:41", and "Elin — Stockholm — 10:41", each with a small day-or-night dot. These readouts are static text in this build; a live-updating clock was observed on the reference page but its timing was not recorded, so do not animate or tick them.

Two small decorative placeholders, a sun and a moon, float near the hero and screenshot area, offset to opposite sides. Both drift gently upward by roughly nine pixels and tilt by a couple of degrees, then settle back, looping indefinitely on a 7000 ms cycle with an ease-in-out midpoint; the moon runs the same cycle phase-shifted by a negative 3000 ms delay so the two never move in step. They are purely decorative, hidden from assistive technology, and they must never overlap the headline or pill at any width.

## Used-by row

A centred line in the spirit of "Loved by more than 40,000 people, including folks at" — the count is fictional stand-in data — above a wrapped, centre-aligned row of nine fictional company marks with about 16 px gaps. Each mark is a small placeholder chip labelled with its fictional name: "Northwind Labs", "Copperfield", "Helios Health", "Fernway", "Atlas & Co", "Bluepine", "Kite Systems", "Marble Works", and "Solstice". At rest every mark sits at about sixty percent opacity and near-greyscale; on hover or keyboard focus it restores full opacity and colour over 120 ms with the default ease curve. The marks are not links to anywhere real; point them at .example addresses or leave them as plain figures with accessible labels.

## Feature cards

A two-column grid of four cards on very light grey grounds with 8 px corners, each card holding a 30 px emoji, a short heading, and one or two sentences of paraphrased, fictional copy:

1. 🪶 "Simple from the first click" — add a person, pick their city, and their local time appears in the menubar; there is nothing to configure and no account to create.
2. 🧑‍🤝‍🧑 "People before places" — the list is organised around the humans you care about, with their names and photos first and the clock reading beside them, not a wall of zone abbreviations.
3. 🔒 "Private by design" — everything is stored on your own machine; the app sends no usage data anywhere and works fully offline once installed.
4. ⚡ "Feather-light" — a tiny download that sips memory and battery, stays out of the way, and updates itself quietly in the background.

Cards do not lift, scale, or cast growing shadows on hover; no such mechanism was measured. They are plain, readable panels.

## Footer

A compact row spread to the edges: at the left, a copyright line with a fictional year and the two fictional maker names, in the spirit of "© 2026 Meridian Mates, made by June Park and Theo Alvarez", plus the contact address hello@meridianmates.example. At the right, five quiet links with about 18 px gaps: "Classic version", "Email us", "Follow the studio", "Source code", and "Support the app", all pointing at .example addresses or in-page anchors. Footer links gain an underline instantly on hover, with no transition.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 38 animation events on a page 1702 px tall, and the mobile capture at 390 by 844 recorded 32 events on a page 1987 px tall, with no errors in either capture and no consent control clicked. The headline findings: the sun and moon decorations genuinely loop a slow float in both captures, phase-shifted against each other; the company-mark hover transition fires repeatedly at 120 ms for both opacity and filter, resting near sixty percent opacity; and no scroll-triggered entrance, keyframed section reveal, or heavy scroll animation exists anywhere on the page. The download pill's 150 ms background transition is a measured stylesheet value that the hover pass did not separately fire. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Continuous | Sun decoration | Drifts up about 9 px and tilts a couple of degrees, then settles back, looping indefinitely | 7000 ms | ease-in-out at the 50% keyframe |
| Continuous | Moon decoration | Same float loop, phase-shifted by a −3000 ms delay so it never moves in step with the sun | 7000 ms | ease-in-out at the 50% keyframe |
| Hover / focus | Nine company marks | Opacity rises from about 0.6 to full and the near-greyscale filter clears to colour | 120 ms | ease |
| Hover | Download pill | Background darkens from the resting blue to the deeper blue; measured stylesheet value | 150 ms | ease-out |
| Hover | Top-bar follow link and install button | Text darkens instantly; no transition is declared | not recorded | not recorded |
| Hover | Footer links | Underline appears instantly; no transition is declared | not recorded | not recorded |
| Automatic | Clock readouts in the screenshot | Observed updating on the reference page, but no timer was measured; readouts stay static in this build | not recorded | not recorded |
| Click | Install-via-package-manager button | At most reveals the fictional install command as plain text; no timed rule recorded | not recorded | not recorded |
| Scroll | Whole page | No scroll-triggered entrance or reveal was recorded in either capture; sections rest in their final state | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the float loop and mark hover transition behave identically in both. Measured stylesheet breakpoints: below about 768 px the hero headline steps down from about 36 px to about 32 px and the top-bar follow link shrinks one step; below about 400 px the feature grid collapses from two columns to one, the company marks scale down, and the footer stacks vertically with the copyright line above the links. The used-by row wraps at every width and stays centre-aligned. The screenshot placeholder keeps its full content width and its five static rows remain legible at phone width, shrinking type rather than truncating names. The sun and moon decorations shrink or tuck to the edges on narrow screens so they never cover the headline, pill, or meta line. Nothing may scroll horizontally at 390 px wide, and every link and button stays keyboard reachable with a visible focus outline; company marks colourise on focus exactly as on hover.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No pricing, testimonials, maker-note essay, frequently-asked-questions block, blog, or second page of any kind.
- No real app, company, platform, package-manager, social, or code-host name or logo; fictional names and labelled placeholders only.
- No live or ticking clock; the screenshot readouts are static text.
- No form, account creation, sign-in, search, or navigation menu.
- No scroll-triggered entrances, parallax, card lift, or hover shadows.
- No audio, video, canvas artwork, or external media of any kind.

## Build

One self-contained page with semantic landmarks: a header for the top bar, a main region holding the hero, screenshot placeholder with its floating sun and moon, used-by row, and feature grid, and a footer. Custom properties for the seven measured palette values, transform and opacity for movement, and the measured durations from the motion table applied exactly: the sun and moon float at 7000 ms with the moon delayed by −3000 ms, company marks transition opacity and filter at 120 ms, and the download pill transitions background at 150 ms ease-out. Instant hover states carry no transition declaration. Every placeholder carries a text alternative naming what belongs there, decorative sun and moon are hidden from assistive technology, and the page remains fully readable with scripting disabled because every section is present in its final state and the only motion is decorative or hover-driven.

## Verify

Check the finished page against this prompt: a top bar with an app-icon placeholder at the left and a follow link plus source-code mark at the right; a centred hero with one large headline, a blue download pill darkening on hover at 150 ms ease-out, and a monospace meta line with an install button; a wide labelled screenshot placeholder with five static fictional people-and-time rows, flanked by sun and moon placeholders floating on a 7000 ms loop with the moon phase-shifted by −3000 ms; a used-by line above nine fictional company marks resting near sixty percent opacity and near-greyscale, colourising at 120 ms on hover and focus; four light grey feature cards in two columns with emoji, headings, and fictional copy, collapsing to one column below about 400 px; a footer with fictional makers, a .example contact address, and five links underlining instantly on hover; the headline stepping down below about 768 px and nothing scrolling horizontally at 390 px; no real brand or person named anywhere, no addresses other than .example, no consent banner, no ticking clock, no form, and reduced-motion mode resting the sun and moon still with instant hover changes.
