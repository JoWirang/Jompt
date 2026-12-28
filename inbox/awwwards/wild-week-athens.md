---
title: Offsite Atlas — Seven Gatherings, One Team
sourceUrl: https://week.wild.plus/
siteType: Agency & Studio
author: agot
tags: offsite, studio culture, edition archive, sky blue, mono type
---
# Offsite Atlas — Seven Gatherings, One Team

## Role
You are a senior front-end engineer building a single-page microsite that archives a remote-first design studio's recurring in-person gathering week. You work from measured values only: every colour, size, duration, delay and easing in this specification was captured from a rendered page or its served CSS. Where a value is an honest reconstruction rather than a measurement, the text says so explicitly. Do not invent extra pages, sections, prices, forms or features.

## Goal
Build one self-contained page, fictional brand "Offsite Atlas", that does exactly three things: (1) states what the gathering is in one short paragraph, (2) lists seven past and upcoming editions as large numbered rows with a city, a month/year stamp and either a "Visit Site" link or a muted "No Site" label, and (3) closes with a two-line footer credit. The page must feel like a printed index card blown up to viewport scale: flat sky-blue field, near-black type, hairline rules, monospace metadata, and almost no decoration. Motion is deliberately scarce — a short appear settle on load, one slow linear drift on the intro block, and an underline colour transition on links. Nothing else moves.

## Rules
- One page only. No routing, no menu, no hero image, no cards, no shadows, no gradients, no rounded-corner panels.
- All copy is the fictional copy given in this specification. Do not add testimonials, client logos, statistics, newsletter forms, cookie banners or social links; none exist in the reference.
- Media is labelled placeholders only: three small square image placeholders in the footer credit area, each rendered as a flat block with an accessible label such as "Studio mark placeholder". Never hotlink or reproduce real photography or logos.
- Links that have no destination in the fiction use href="#" with an aria-label describing the edition; never invent external domains, email addresses or phone numbers.
- Every animation must honour prefers-reduced-motion: reduce by removing the drift and the appear settle and rendering final states immediately.
- Accuracy labels: values marked CDP were recorded from the browser Animation domain on the rendered page; values marked CSS were read from served stylesheets; values marked JS were read from served script bundles. CDP outranks CSS, which outranks JS literals, which outrank visual impression.

# Replica Specification

## §1 Palette and type
Palette (CSS custom-property tokens, exact hex):
- Sky field (dominant background, the single most repeated colour in the served markup): #54b9f4
- Pale sky wash: #d0eeff
- Deep link blue: #0755bb
- Darker link blue: #054496
- Indigo accent: #0817a3
- Signal yellow: #f5ff2e
- Pale yellow wash: #faffa3
- Cream: #fffccb
- Violet accent: #5700c2
- Lilac wash: #f8e8ff
- Forest accent: #0e5727
- Mint wash: #dcffe8
- Orange accent: #ff7f00
- Magenta-brown accent: #82004a
- Warm grey: #dcdbd5
- Mid grey: #cbcbcb
- Light grey: #e8e8e8
- Ink: #000000
- Paper: #ffffff
Use the sky field #54b9f4 as the page background and ink #000000 for primary text. The accent hues are edition-row tints: each numbered row may carry one wash colour (pale sky #d0eeff, pale yellow #faffa3, cream #fffccb, lilac #f8e8ff, mint #dcffe8, warm grey #dcdbd5) behind its index numeral or as a hover wash, paired with its saturated partner (#0755bb, #f5ff2e, #ff7f00, #5700c2, #0e5727, #82004a) for the numeral itself. Keep contrast: never set body text in signal yellow #f5ff2e on sky.

Type (CSS font-family census of the served page):
- Primary sans: "Inter", sans-serif — the workhorse for the intro paragraph and edition city names.
- Monospace: "IBM Plex Mono", monospace — all metadata: index numerals, month/year stamps, "Visit Site" / "No Site" labels, footer lines.
- Secondary sans: "Albert Sans", sans-serif — display moments only, such as the oversized page title if you set one.
Measured text sizes in the served CSS cluster at 10px, 12px, 14px, 16px and 18px; letter-spacing is 0 throughout. Build the scale as: metadata 12px/1.4 IBM Plex Mono uppercase; intro paragraph 18px/1.45 Inter, max-width 560px; edition city name clamp(40px, 7vw, 96px)/1.0 Inter weight 500 (reconstruction: the reference scales display type fluidly and no fixed pixel value is served for it, so this clamp is the honest approximation, labelled as such); index numeral clamp(40px, 7vw, 96px) IBM Plex Mono. Footer lines 12px IBM Plex Mono.

## §2 Page frame
The page is a single column on the sky field with generous side padding: 24px on small screens, 48px from 810px up, 72px from 1400px up (breakpoints measured in served CSS: max-width 809px / 809.98px, 1399px and 1799px tiers). Content is capped at 1600px and centred. There is no fixed header, no navigation bar and no sticky element of any kind; the first thing on the page is the title block. Vertical rhythm: 96px top padding on desktop, 56px on mobile; 64px between the intro block and the first edition row; edition rows separated by 1px hairlines in ink at 25% opacity; 80px between the last row and the footer.

## §3 Title and intro block
At the top, set the words "Offsite Atlas" as the page title in Albert Sans or Inter, weight 600, clamp(48px, 9vw, 128px), line-height 0.95, ink on sky. Directly beneath, the intro paragraph (Inter 18px, max-width 560px) reads, in full: "As a remote-first company with a small home studio, Offsite Weeks are our way of getting everyone in the same place at the same time. To catch up properly, work side by side, and remember we are more than just co-workers." No button, no link and no image belongs in this block. The intro block is the element that carries the slow linear drift described in §8A row 1 and the appear settle in row 2; the title and the three metadata cells beside the paragraph carry the same settle.

## §4 Edition index
Below the intro, render exactly seven edition rows, newest first, in this order with these fictional cities and stamps:
1. Index 7 — Aster Port — 03/26 — Visit Site (link)
2. Index 6 — North Vale — 07/25 — Visit Site (link)
3. Index 5 — Kingsmere — 03/25 — No Site (muted label, not a link)
4. Index 4 — North Vale — 06/24 — No Site
5. Index 3 — Solmar — 03/24 — No Site
6. Index 2 — North Vale — 07/23 — No Site
7. Index 1 — North Vale — 01/23 — No Site
Row layout on desktop is a four-column grid: index numeral (auto), city name (1fr), month/year stamp (auto, IBM Plex Mono 14px), status label (auto, IBM Plex Mono 12px uppercase). Row vertical padding 28px top and bottom; city name and numeral share the fluid display size from §1 so the row reads as one typographic line. "Visit Site" is a real anchor with an underline whose colour, thickness and offset animate on hover and focus (see §8A row 4); "No Site" is plain text at 45% ink opacity with no underline and no pointer cursor. The whole row is not a link; only the "Visit Site" label is interactive. Do not add thumbnails, dates beyond month/year, venue names, attendee counts or descriptions to any row — the reference rows carry exactly these four data points and nothing more.

## §5 Footer
After the last row, a footer with two left-aligned mono lines at 12px: line one "©2026 Offsite Atlas. All Rights Reserved." and line two "Made by the studio, proudly in residence." The words "the studio" and "in residence" may be placeholder links (href="#") with the same underline transition as §8A row 4. Place the three labelled square placeholders (32px by 32px, flat ink at 12% opacity, 8px gaps) in a row above the footer lines. No address, no email, no social icons, no back-to-top control.

## §6 Interaction model
Interaction is intentionally minimal. Pointer hover and keyboard focus on any anchor animate only the underline system (colour, decoration colour, thickness, offset) over 400ms; the text itself does not move, scale or change colour family. Edition rows do not expand, preview or reveal imagery on hover. Scrolling is native document scroll with no smoothing library, no parallax, no pinning and no scroll-triggered reveals beyond the initial appear settle; a slow full-page scroll in capture produced no additional animation events, and the build must match that stillness. There is no menu to open, no dialog, no form, no search and no theme toggle.

## §7 Media and assets
Served markup contains zero video elements and zero content photographs; the only raster references are three small brand-mark images, replaced here by the labelled placeholders in §5. Do not add a hero video, background loop, animated canvas, WebGL scene or marquee. If a future editor wants imagery, it belongs inside an edition sub-page, which is out of scope for this build.

## §8A Motion Table
Capture summary: two rendered passes (standard load-plus-scroll, and a domcontentloaded variant with slow stepped scrolling, pointer sweeps across rows and wheel scrolling) recorded 8 genuine animation events in the stronger pass, excluding any consent, loader, spinner, skeleton or player artefacts (none were present). The served CSS contains exactly one transition declaration and zero keyframe animations; all other motion is Web Animations API driven by the page builder runtime. Trust order CDP, then CSS, then JS.

| # | Element / trigger | Property, from → to | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Intro block, on load | Slow linear drift of the intro container (transform/opacity settle over a long window; exact keyframe values are runtime-generated and not served, so implement as a gentle translateY 8px → 0 with opacity 0.92 → 1 across the full window) | 10000ms | 0ms | linear | CDP WebAnimation, 1 event |
| 2 | Intro block, on load (appear settle) | Opacity/transform appear settle to final state | 100ms | 200ms | cubic-bezier(0, 0, 1, 1) | CDP WebAnimation |
| 3 | Page shell container, on load | Same appear settle | 100ms | 200ms | cubic-bezier(0, 0, 1, 1) | CDP WebAnimation |
| 4 | Three metadata cells beside the intro, on load | Same appear settle, simultaneous, no stagger | 100ms | 200ms each | cubic-bezier(0, 0, 1, 1) | CDP WebAnimation, 3 events |
| 5 | Anchor underline, hover/focus in and out | color, text-decoration-color, text-decoration-thickness, text-underline-offset, resting → hover values | 400ms | 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) | CDP CSSTransition (text-decoration-color observed twice) + CSS, the sole transition declaration in served CSS |
Filled rows: 5 of 5 rows carry a measured duration; easing is measured on every row. Implementation notes: rows 2–4 are a single appear system — implement with one CSS animation or WAAPI call per element, all starting at 200ms, finishing by 300ms, no stagger. Row 1 runs concurrently underneath; do not chain row 2 after row 1. Row 5 must transition all four properties together at 400ms with the exact cubic-bezier(0.12, 0.23, 0.5, 1); a colour-only approximation is a defect. Library: none required — vanilla CSS transitions plus element.animate() cover every row. Free alternative if a framework is already present: the framework's built-in appear/transition primitives with the same numbers; do not pull in a motion library for five rows. Reduced motion: rows 1–4 removed, final states immediate; row 5 becomes instant (duration 0ms) while keeping the underline visible in both states so links remain identifiable.

## §7B Typography and spacing detail
Set the document base at 16px with line-height 1.5 so the measured 10px, 12px, 14px, 16px and 18px steps map to metadata-small, metadata, stamp, body-small and intro respectively; do not introduce intermediate sizes. Uppercase mono labels use letter-spacing 0.08em as a reconstruction for legibility at 12px — the served CSS records letter-spacing 0 on body presets, so if strict fidelity is preferred over legibility, set 0 and accept the tighter label; either choice must be consistent across stamps, status labels and footer. Numerals in stamps and indices use tabular figures (font-variant-numeric: tabular-nums) so the month/year column aligns down the index; the index numeral itself is lining and full height. Hairlines are exactly 1px, never 2px, and sit flush with the content column edges. Row grid gaps: 24px between numeral and city, 32px between city and stamp, 24px between stamp and status; the stamp and status columns right-align so the right edge of the index forms a clean vertical. The intro paragraph measure stays at or under 560px even on very wide screens; the title may run the full content width. Edition tint washes, when used, apply only behind the numeral cell with 12px internal padding and square corners — no radius anywhere on the page, including placeholders and focus outlines offset by 2px. Focus visible style: 2px solid ink outline with 2px offset on the sky field; on tint washes use deep link blue #0755bb so the ring survives every row colour. Selection colour: signal yellow #f5ff2e background with ink text. Scrollbar styling: leave native; the reference does not customise it. Print stylesheet: sky field drops to white, rows keep hairlines, status labels print as text, and "Visit Site" anchors print without URLs appended.

## §7C Accessibility and semantics
The edition index is an ordered list in source order 7 down to 1 with explicit value attributes so assistive technology announces the true edition numbers rather than list position. Each row's city is a heading at level 2, the page title is the single level 1, and the intro paragraph is plain text, never a heading. "Visit Site" anchors carry aria-labels naming the edition, for example "Visit the Aster Port 03/26 edition site", because seven identical link texts are meaningless out of context; "No Site" is a span with aria-label "No site for this edition" only if testing shows the bare label is ambiguous, otherwise plain text. Colour is never the only signal: linked editions differ from unlinked ones by underline and label text, not hue alone. The appear settle and drift must not delay content availability: text is in the DOM and readable before, during and after the 300ms settle window, and the 10000ms drift is transform-only so it cannot cause layout shift or obscure text. Landmarks: header, main and footer exactly once each; no navigation landmark because there is no navigation. Language attribute is English; month/year stamps are marked up with time elements carrying year-month values so the dates are machine-readable. Contrast checks: ink on sky #54b9f4, ink on each wash, and deep link blue #0755bb on sky must all pass WCAG AA for their text sizes; muted "No Site" text at 45% ink opacity is decorative-status text and must still reach 3:1 against sky, so raise opacity if a checker fails it rather than shrinking the label.

## Responsive
Breakpoints follow the served tiers: up to 809px (mobile), 810px–1399px, 1400px–1799px, and 1800px up. Mobile (390px reference viewport): no horizontal overflow was measured; side padding 24px; title clamp floor 48px; edition rows reflow to two lines — first line numeral plus city, second line stamp plus status, both mono at 12px — with 20px row padding; intro paragraph 16px. Tablet: four-column row grid returns, side padding 48px, display clamp mid-range. Desktop 1400px up: side padding 72px, content cap 1600px, row padding 28px. The appear settle and drift timings are identical at every width; no separate mobile animation set exists. Touch targets: "Visit Site" anchors need at least 44px effective height on mobile via padding, without changing the visual underline position.

## What does not exist
No navigation menu, no header bar, no logo lockup beyond the title text, no hero image or video, no edition thumbnails, no gallery, no map, no schedule or agenda, no speaker or attendee list, no ticket or registration flow, no pricing, no form of any kind, no search, no filter, no sort control, no pagination, no newsletter signup, no cookie banner, no social links, no dark mode, no language switcher, no scroll progress indicator, no back-to-top button, no footer sitemap. If a component is not named in §2–§7, it does not exist in the reference and must not be added.

## Build
Build as a single static page: semantic HTML (header for the title block, main containing an ordered list for the seven editions reversed visually by content order, footer for the credit lines), one stylesheet, and a few lines of script only if you choose WAAPI for rows 1–4 (pure CSS animation with animation-delay is equally faithful). Use CSS custom properties for the §1 palette tokens so edition tints are one-line changes. Fonts: load Inter, IBM Plex Mono and Albert Sans from a public font CDN with font-display swap; fallbacks are system sans and monospace. No build step, no framework and no animation library are required; if the host project already uses a component framework, keep the same DOM semantics and numbers. Keep total script under 2KB. Validate HTML, ensure anchors have discernible text, ensure "No Site" labels are not focusable, and ensure colour contrast of ink on sky and ink on each wash passes WCAG AA for large text and metadata alike.

## Verify
1. Load the page and confirm the intro block settles within 300ms (200ms delay plus 100ms duration) while the slow 10000ms linear drift continues underneath without jank or layout shift.
2. Hover and keyboard-focus a "Visit Site" anchor: underline colour, thickness and offset transition together over 400ms with cubic-bezier(0.12, 0.23, 0.5, 1), and reverse on leave/blur; "No Site" labels show no hover response and are not tab stops.
3. Scroll the full page slowly: no new animations trigger, nothing pins, parallaxes or reveals; the page is still after load.
4. Count the edition rows: exactly seven, indices 7 down to 1, two "Visit Site" links, five "No Site" labels, stamps 03/26, 07/25, 03/25, 06/24, 03/24, 07/23, 01/23.
5. Resize to 390px wide: no horizontal scrollbar, rows reflow to two lines, title remains legible, tap targets at least 44px.
6. Enable prefers-reduced-motion: drift and settle disappear, final states render immediately, underline change is instant but still visible.
7. Search the built files for any real brand names, real city names from the reference, external domains, email addresses, phone numbers and currency symbols: zero hits outside the sourceUrl header line of this specification.
8. Confirm palette hex values in the stylesheet match §1 exactly, including sky #54b9f4 and the four-property 400ms transition declaration.
