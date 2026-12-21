---
title: Embernote
sourceUrl: https://www.magmamusicagency.com/
siteType: Music, Film & Entertainment
author: tole
tags: music-agency, selected-work, dark, pill-navigation, project-list
---

# Embernote

## Role

You are a front-end developer building Embernote, a fictional international music agency presented as one self-contained page. The page opens on a black intro carrying a large soft-edged white wordmark, then a top pill navigation with a short agency tagline at the upper right, then a vertical list of ten selected projects, then a condensed about summary, then a footer. Each project row holds a wide preview panel with a play control and a mute control, a title, service tags, a partner agency name, and a year. Add nothing beyond this specification: no pricing, no blog, no newsletter block, no contact form, no testimonial carousel, and no award badge.

## Goal

One dark, quiet, image-led page where the work carries the colour. The ground is near-black, text is white and muted grey, navigation pills are mid-grey and invert to white on hover, and each project preview is a colourful placeholder panel. Motion is exact only where it was measured in the served styles: project media fades in as rows enter view, and navigation pills brighten and invert on hover. The wordmark's melting entrance and the response of the play and mute controls were observed in shape only, with no measured timing, so the wordmark rests settled and those controls rest static and inert. Load nothing external, embed no real media, and make no claim that anything plays automatically.

## Rules

- Use only the fictional agency name, project titles, partner names, client names, director names, team names, and copy written in this prompt. No real agency, brand, client, director, or person appears anywhere; the only real address is the sourceUrl in the header above.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@embernote.example and team addresses follow the same pattern.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project preview".
- The play and mute controls are described only as they were observed: drawn controls sitting on each project preview. They were not operated during observation, so in this build they are labelled, focusable, and inert. Do not invent playback, sound, progress, or volume behaviour for them, and do not claim any audio or video starts on its own.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: show every project panel settled and fully opaque at once and switch navigation pills instantly.
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Street addresses and tax identifiers are described, never reproduced. Footer columns name fictional districts and cities only.

# Replica Specification

## §1 Palette and type

Colours are named only; no measured hex value is carried into this prompt, so named-colour stand-ins are used throughout and must not be presented as measured values:

- Black: the intro ground, the page ground, and the text colour inside a hovered navigation pill. Read it as near-black in spirit.
- White: the wordmark, project titles, headings, and the hovered navigation pill ground.
- Silver: muted secondary text — service tags, years, footer legal lines, and quiet labels.
- Dim grey: the resting ground of the navigation pills and hairline dividers between footer columns.
- The project preview panels supply the only saturation, each a muted named colour: steel blue, indian red, dark olive green, goldenrod, slate blue, teal, sienna, medium violet red, dark slate grey, and peru, one per project in list order.

Typography by character only, never by name. The wordmark is a blobby, soft-edged display lettering, very large, white on black, with rounded swollen letterforms that feel poured rather than drawn; if no such face is available, set it in a heavy rounded sans-serif at a large size and let it rest settled. Navigation text is a condensed sans-serif in uppercase, small and tightly tracked inside fully rounded pills. Project titles, tags, and body copy use a clean rounded sans-serif at regular to medium weights, with titles noticeably larger than their metadata. Section headings in the about summary are quiet uppercase labels in the condensed style. Nothing is set in a serif. Corners: navigation pills are fully rounded, preview panels have a small radius, and the play and mute controls are perfect circles.

## Intro and navigation

The page opens on a black intro screen: the word "Embernote" set huge in the soft-edged display lettering, white, occupying most of the width, with generous black space around it. On the reference page the wordmark was seen to melt and shrink into place on load and again after a reload, but that motion is script-driven with no measured timing, so here it simply rests in its final position. Below the intro, the navigation row holds three fully rounded pills grouped at the left — "Selected Work", "Archive", and "About" — resting mid-grey with light text, the first reading as the current view. At the upper right of the same row sits the agency tagline in small light text: "Sound for pictures that stay with you". The pills point to in-page anchors; the archive view is not built and selecting it changes nothing beyond, at most, the active styling. On hover or focus a pill inverts to a white ground with black text at the measured timing in the motion table.

## Selected work

Below the navigation, ten project rows stack full width in a single column. Each row is a wide preview panel spanning the container in a broad cinematic ratio, filled with its muted named colour and labelled "Placeholder: project preview", with two small circular controls drawn on the panel: a play control and a mute control, each with a clear accessible label such as "Play preview" and "Mute preview". They rest static and inert; activating them starts nothing and shows no invented state. Beneath each panel, the project title sits in white, followed by its service tags in muted grey, the partner agency name, and the year, arranged as a quiet metadata line under the title. The ten fictional projects, in order:

1. "Harbour Lights" — Original Score, Sound Design — partner Northfield Films — 2026. Panel: steel blue.
2. "Paper Storm" — Music Supervision, Licensing — partner Alto Pictures — 2025. Panel: indian red.
3. "The Long Orchard" — Original Score — partner Meadowgate Studio — 2025. Panel: dark olive green.
4. "Signal and Smoke" — Sound Design, Mix — partner Ferro Works — 2024. Panel: goldenrod.
5. "Blue Hour Radio" — Music Supervision — partner Canal Street Media — 2024. Panel: slate blue.
6. "Salt Meridian" — Original Score, Licensing — partner Northfield Films — 2023. Panel: teal.
7. "A Field of Bells" — Sound Design — partner Meadowgate Studio — 2023. Panel: sienna.
8. "Neon Botanica" — Music Supervision, Original Score — partner Alto Pictures — 2022. Panel: medium violet red.
9. "Winter Relay" — Licensing, Mix — partner Ferro Works — 2022. Panel: dark slate grey.
10. "The Cartographer's Daughter" — Original Score — partner Canal Street Media — 2021. Panel: peru.

These titles, partners, and years are illustrative stand-ins: on the reference page the project titles and previews load at runtime and were not present in the served markup, so no real project is named here. As each row enters view, its preview panel fades in at the measured one-thousand-millisecond timing; panels already in view on load are simply present.

## About summary

Below the project list, a condensed about summary keeps the same dark ground and quiet type. It opens with a short introduction: Embernote is a fictional music agency pairing composers and sound designers with film, advertising, and games, working from two fictional studio cities. Then a "Services" list naming four offerings as plain rows: Original Score, Music Supervision, Sound Design, and Licensing and Mix. Then client and brand name lists as rows of fictional names — Northfield Films, Alto Pictures, Meadowgate Studio, Ferro Works, Canal Street Media, and Juniper Games — followed by a directors list of fictional names: Mara Veld, Tomas Ilves, Priya Anand, and Jonas Beck. Finally a team list of four fictional people with roles and .example email links: Lena Hart, Creative Director, lena@embernote.example; Bram Koster, Head of Supervision, bram@embernote.example; Sofia Lind, Composer, sofia@embernote.example; and Daan Verhoeven, Sound Designer, daan@embernote.example. Each team row may carry a small portrait placeholder panel labelled "Placeholder: team portrait". No biography paragraphs, no client logos, and no statistics are invented.

## Footer

The footer spreads three columns across the width above a legal line. The first column is headed "Office" and names a fictional district and city, for example "Canal District, Amsterdam" described in words with no street address. The second is headed "Studio" and names a second fictional city, for example "Harbour Quarter, Rotterdam", likewise without a street address. The third is headed "Contact" and holds the hello@embernote.example link and plain social labels pointing to .example addresses. Below the columns, a muted legal line carries a copyright notice for Embernote and a note that company registration details are available on request; no tax identifier is printed.

## §8A Motion Table

Rendered capture at desktop 1440x900 and mobile 390x844 confirms the two measured timings below on both viewports (project preview opacity 1000ms cubic-bezier(0, 0, 0.2, 1); navigation pill colour/background 500ms cubic-bezier(0.4, 0, 0.2, 1)), and adds three rendered rows: a desktop hover-icon transform at 100ms ease-out, a mobile navigation opacity transition at 300ms ease-out, and a mobile backdrop opacity transition at 500ms cubic-bezier(0, 0, 0.2, 1). The intro wordmark entrance produced no rendered timing and stays not recorded. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it. Consent controls were never clicked and no consent element is built.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll | Project preview panels | Panel media fades in as each row enters view; measured opacity transition in the served styles, consistent with rows revealing their previews while scrolling | 1000 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover / focus | Navigation pills | Pill colour and background shift, inverting to a white ground with black text; measured transition in the served styles, consistent with a pill brightening on hover | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Load | Intro wordmark | Wordmark was seen to melt and shrink into place on load and after reload, but the motion is script-driven with no measured timing; it rests settled in this build | not recorded | not recorded |
| Click | Play and mute controls | Controls were observed on project rows but never operated; no measured response exists, so they rest static and inert with no invented playback behaviour | not recorded | not recorded |
| Hover | Project row hover icon (desktop only) | Icon transform eases on row hover; rendered repeatedly on desktop, absent on mobile | 100 ms | ease-out |
| Click | Mobile navigation and backdrop | Mobile navigation fades in; backdrop fades behind it; rendered on mobile only | 300 ms navigation; 500 ms backdrop | ease-out; cubic-bezier(0, 0, 0.2, 1) |
| Hover | About portrait panels | A picture-hover fade exists in the served styles but was not separately observed as motion, so it is not built; portraits rest static | not recorded | not recorded |

## Responsive

Desktop observation plus rendered capture at desktop and phone widths (page heights about 9,175px and 5,148px; mobile navigation and backdrop transitions rendered on phone width), but full responsive layout behaviour is not verified and no breakpoint, column count, or mobile navigation pattern is presented as measured. Build conservatively: the wordmark scales down with the viewport while staying on one line, the navigation pills and tagline stack with the tagline below the pills on narrow screens, project rows remain a single full-width column with their metadata wrapping under each title, the about lists stay as single-column rows, and the three footer columns stack vertically. Nothing may scroll horizontally at phone width, the play and mute controls stay reachable by touch and keyboard, and every control keeps a visible focus outline.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, or chat widget anywhere.
- No real project titles, previews, clients, directors, team members, or agency copy; fictional stand-ins only, with the sourceUrl as the sole real address.
- No working playback: no audio, no video, no progress bar, no volume control, and no claim that anything starts on its own. The play and mute controls are drawn, labelled, and inert.
- No archive page, no separate about page, and no project detail pages behind the navigation or rows.
- No contact form, newsletter signup, pricing, blog, or testimonial section.
- No street addresses, tax identifiers, tracking identifiers, or real email addresses; .example addresses only.
- No external media, fonts, or scripts; placeholder panels and named colours only.
- No invented timing for the wordmark entrance, the play and mute response, or portrait hover.

## Build

One self-contained page with semantic landmarks: a header holding the intro wordmark and the navigation row with its tagline, a main region holding the selected-work list and the about summary, and a footer with office, studio, and contact columns above the legal line. Custom properties for the named colours, opacity for the panel fade, and colour transitions for the pills, applying the two measured durations and easings exactly: panels fade in over 1000 ms with cubic-bezier(0, 0, 0.2, 1) as they enter view, and pills invert over 500 ms with cubic-bezier(0.4, 0, 0.2, 1) on hover and focus. The wordmark rests settled, the play and mute controls rest inert, and the page remains fully readable with scripting disabled because the wordmark, navigation, all ten project rows, the about lists, and the footer are present in their final state. Every placeholder panel carries a text alternative, and every control is keyboard reachable.

## Verify

Check the finished page against this prompt: a black intro with the large soft-edged white "Embernote" wordmark resting settled; a navigation row of three fully rounded mid-grey pills — Selected Work, Archive, About — with the tagline "Sound for pictures that stay with you" at the upper right, pills inverting to white with black text over 500 ms on hover and focus; ten full-width project rows in the listed order, each a muted named-colour placeholder panel in a wide ratio with drawn, labelled, inert play and mute controls, a fictional title, service tags, partner name, and year beneath, panels fading in over 1000 ms as they enter view; a condensed about summary with introduction, four services, fictional client and director lists, and four team rows with .example email links; a footer with office, studio, and contact columns naming fictional districts only, above a muted legal line with no tax identifier; no real name or address anywhere except the sourceUrl, no consent banner, no audio or video element, no autoplay claim, no invented timing for unrecorded motion, no horizontal scrolling at phone width, and reduced-motion mode showing every panel settled with instant pill changes.
