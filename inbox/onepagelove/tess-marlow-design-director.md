---
title: Tess Marlow Design Director Portfolio
sourceUrl: https://www.ngan-nguyen.com/
siteType: Portfolio
author: tole
tags: portfolio, design-director, branding, one-page, case-studies
---

# Tess Marlow Design Director Portfolio

## Role

You are a senior front-end designer-developer building a faithful one-page portfolio replica for a fictional design director. Work from this specification only. The person, clients, projects, biography, and copy below are invented placeholders that preserve the structure, rhythm, density, and interaction character of the reference without copying its identity or wording.

## Goal

Build a single, very long scrolling page that feels like a confident personal portfolio and a working archive at the same time. A visitor should understand within the first viewport who Tess Marlow is, what she makes, and that everything lives on this one page. Scrolling then becomes the main interaction: a dense index of brand, marketing, and website projects, full case-study panels that open over the page, a background and career section, six working philosophies, and a direct closing invitation to write or restart the scroll. The tone is warm, plain-spoken, slightly playful, and typographically led rather than decorative. Whitespace, oversized type, tilted portrait imagery, and alternating black and off-white bands do most of the visual work.

## Rules

- One page only. Do not add routes, a blog, a shop, a contact form, or a separate about page. In-page anchors and overlay panels are the only navigation.
- Use only the fictional names and copy in this specification. Contact links use a `.example` address, for example `hello@tessmarlow.example`, and placeholder profile links such as `https://profile.example/tess-marlow`.
- Every photograph, video, logo, and project visual is a clearly labelled placeholder box that states what belongs there, its aspect ratio, and its crop. Do not hotlink stock imagery and do not invent client logos.
- Do not reproduce any cookie or consent banner, tracking notice, or marketing popup.
- Keep the palette to the measured values in §1. Project placeholder boxes may use flat tints derived from those values plus one muted project colour each, described in words, so the index still reads as varied work.
- Motion must use the measured timings in §8A where given. Anything marked “not recorded” must be implemented tastefully without claiming a measured duration in comments or copy.
- The page must remain fully readable with JavaScript disabled: overlays become stacked sections, sliders become scrollable rows, and no content is hidden behind an interaction.
- Respect reduced-motion preferences: disable smooth scrolling, eye tracking, marquee drift, and large transforms, and show all revealed content immediately.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum:

- Ink black `#000` — primary text, black section backgrounds, borders, and button fills.
- Paper white `#fff` — text on black, card surfaces, and the lightest panels.
- Warm off-white `#f5f5f5` — the dominant page background and quiet section fills.
- Periwinkle `#8290f5` — the single accent: hover states, small markers, selection colour, and occasional highlighted words. Use it sparingly so it stays surprising.
- Mid grey `#646464` — secondary body copy, metadata labels, and captions on light backgrounds.
- Light grey `#9d9d9d` — hairlines, disabled arrows, timestamps, and quiet footer text.
- Dark grey `#333` — body copy on off-white where pure black would feel too harsh, and panel borders on black.

Type character: one expressive grotesque sans throughout, variable in weight and width if available, with slightly condensed, characterful letterforms and tight spacing at display sizes. Do not use a serif anywhere. Display headings are very large, bold, tightly leaded (around 0.95–1.05), and often span most of the viewport width; measured display sizes reach roughly 8vw, with section headings around 3–4rem, card titles around 1.5–2rem, body copy around 1–1.2rem, and metadata labels around 0.8rem. Labels and tags are small, medium weight, and sometimes uppercase with modest tracking, but most copy stays in sentence case so the page feels spoken rather than corporate. Italic is used rarely, for an aside or a single emphasised word inside a headline. Numbers in the statistics row are large and bold, set like headlines, not like data.

Layout constants: generous side padding (about 5vw on desktop, 20px on mobile), a maximum content width that still lets headlines run near edge to edge, hairline dividers between list rows, pill-shaped tags with thin borders, and rounded corners only on imagery, cards, and buttons — never on full-width section bands. Buttons are pills or softly rounded rectangles with a thin ink border on light backgrounds and a white border on black.

## §2 Header

A slim fixed header sits over the page. On the left, a compact wordmark placeholder reading “Tess M.” in bold grotesque, roughly 28px tall. On the right, a single text link, “Professional profile”, with a small outward arrow. There is no hamburger menu and no centre navigation; the page itself is the navigation. The header background is transparent at the top and gains a translucent off-white blur with a hairline bottom border once the visitor scrolls, so text passing underneath stays legible. On black sections the header text inverts to white. Keep the header height near 72px on desktop and 60px on mobile, and ensure anchor targets are offset so headings never hide beneath it.

## §3 Hero greeting

The first viewport is off-white and mostly type. A small line near the top reads “Keep scrolling — everything is on this page.” Below it, an oversized greeting in three stacked lines: “Hello, I’m Tess Marlow”, then “— Design Director and designer”, then “who makes brands visible.” The dash and the final line may pick up the periwinkle accent on one word only. To the right of, or overlapping, the headline sits a tilted portrait placeholder box, rotated about −5 degrees, labelled “Portrait placeholder — designer at her desk, 4:5 crop, slight tilt”. A second smaller tilted placeholder, rotated the opposite way, shows a hobby or studio detail and is labelled accordingly. The tilt is a signature: images feel pinned to the page rather than gridded.

Under the headline, a short spoken paragraph: “A hands-on one.” followed by “I do brand design, marketing, experience, websites — and everything in between.” Set the four disciplines as large inline words separated by commas, each word underlined on hover with a periwinkle rule. A pair of cartoon eyes, drawn as simple SVG circles with pupils, sits near the greeting and follows the visitor’s cursor around the hero; on touch devices the pupils rest looking slightly down-left. This is the one openly playful element and it should stay small. A scroll hint at the bottom of the viewport — a thin vertical line with the word “Scroll” — invites the first move.

## §4 Project index

The bulk of the page is a project index that alternates rhythm so it never feels like a template grid. Roughly fourteen fictional projects appear. Each project row or card contains: a large thumbnail placeholder box (16:10 or 4:3) labelled with the visual that belongs there; the project name in bold at 1.5–2rem; a one-line positioning statement in sentence case; and a small pill button reading either “Case study” or “View”. Some entries are wide, spanning most of the content width with text overlaid or beside the image; others pair two narrower entries side by side; a few repeat later in the page at a different scale, like a greatest-hits reprise, which is intentional and should be kept.

Fictional entries to use, each with its own placeholder description: “Lumen Pantry — everyday food, made calm” (case study); “Harbour & Field — bringing the market stall to your door” (case study); “Northloop — speed as an identity, not a feature” (case study); “Careline — making patient records feel human” (case study); “Altitude Club — adjust your altitude” (view); “The Underground Supper Club — play hard, eat well” (view); “Summit Ventures — capital for what comes next” (view); “Classroom Live — live learning for lasting impact” (case study); “Little Rounds — small in size, bold in flavour” (view); “Supplyline — the next-generation supply platform” (case study); “Garden Studio — art where strength blooms” (view); “The Cocktail Index — classic drinks, deconstructed” (view); “Keepsakes — the things we carry” (view); and “What Could Have Been — an archive of unused directions” (view). Hovering a thumbnail scales the placeholder image area very slightly and reveals a short description line plus the pill button if it was hidden; on touch, the description and button are always visible. Rows are separated by hairlines, and the whole index sits on off-white with one black band interrupting it midway, where text and borders invert.

## §5 Case-study overlays and sliders

“Case study” entries open a full-screen overlay panel rather than navigating away. The overlay has a fixed sidebar (about one third of the width on desktop) containing the project name as a large heading, then three labelled metadata groups — Industry, My role, Deliverables — each with a small grey label and one to three lines of values, plus pill tags for services. The remaining two thirds scroll independently and hold a narrative: two to four paragraphs of fictional case copy describing the problem, the idea, the system, and one honest result, interleaved with labelled placeholder boxes for packaging, web screens, and campaign imagery. A “Close” pill stays fixed at the top of the overlay; closing returns the visitor to the exact scroll position they left. Escape closes the overlay, focus is trapped inside while it is open, and background scrolling is locked.

Several projects instead present a horizontal slider of placeholder slides with previous/next arrows and small dot or counter indicators. Sliders do not autoplay, support swipe and keyboard arrows, and show a peek of the next slide on mobile. Slide changes are instant cuts in the measured reference (duration recorded as 0ms), so do not add a long crossfade; a short transform is acceptable only if it feels like a cut. One special entry, the archive, opens a split overlay: “Serious work to the left, fun work to the right”, with two columns of smaller placeholder tiles and the instruction “Click anywhere to close”. Keep that playful split exactly as a two-column choice, stacking vertically on mobile.

## §6 Background and statistics

After the index, a heading asks, in effect, “Still scrolling? Here is my background.” Below it, four statistics in a row on desktop and a two-by-two grid on mobile: “02 — Countries”, “10+ — Years in the industry”, “200+ — Collaborations”, “10K+ — Hours invested”. Each statistic pairs the huge number with a short paragraph of fictional biography: born in one country, now based in another; a decade across studios and in-house teams; collaborations with companies large and small; hours spent aligning presence with identity through strategy, design, and storytelling. Beside the statistics, a career timeline lists fictional roles with year ranges, for example “2012–2015 Studio North — Graphic Designer”, “2015–2017 Fieldnotes Agency — Graphic Designer”, “2017–2019 Various clients — Brand Designer / Art Director”, “2019–2021 Master’s in Graphic Design”, “2021–2025 Tally Studio — Senior Designer, then Design Director”, “2025–Present — Design Director”. Under the timeline, a row of capability pills: Creative Direction, Brand Design, Visual Strategy, Marketing Campaigns, Web Design, Experience Design, User Research, Accessibility. This section sits on white or off-white with black text and generous vertical padding; it should feel like a pause and a proof point, not a résumé dump.

## §7 Six philosophies and closing footer

A section headed “Here are six philosophies you can always expect from me” presents six numbered statements, each with a short supporting sentence: design belongs at the strategy table; first impressions matter because visuals speak first; deliver on time without lowering the bar; keep things easy for everyone through clear communication; typography can make or break the work; stay curious, especially where creativity meets technology. On desktop these are hoverable rows or cards that expand to reveal the supporting sentence, with a hint reading “Hover to see more”; on mobile they become tap-to-expand rows with the hint “Tap to see more”, and the first item starts open so the pattern is obvious. Numbers are set large in periwinkle or light grey.

The closing section inverts to black. A candid line admits limited availability — “I’m not taking freelance projects right now.” — followed by a large heading, “So, what’s next?” and three pill buttons stacked or in a row: “Email me” linking to `hello@tessmarlow.example`, “Find me on my professional profile” linking to `https://profile.example/tess-marlow`, and “Reset for round two”, which smoothly scrolls back to the top. A final footer row on black carries the wordmark placeholder, “Designed and built by Tess Marlow”, and “© All rights reserved” in light grey. No newsletter form, no social icon row beyond the profile link, and no extra footer columns.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. “Not recorded” means the behaviour exists or is implied but no trustworthy timing was measured; do not invent a number for it.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Header wordmark | Slight scale/rotation settle of the logo mark | 800ms | cubic-bezier(0.86, 0, 0.07, 1) | Rendered capture, both viewports |
| Hover | Tilted portrait placeholder | Rotation eases from its resting tilt toward upright and back | 500ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Rendered capture, both viewports |
| Hover | Tilted hobby placeholder | Counter-rotation settle, same springy overshoot | 500ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Rendered capture, both viewports |
| Hover | Header and footer profile links | Transform and outline-width transition | 500ms | ease | Rendered capture, both viewports |
| Hover | Project thumbnails and pill buttons | Scale/colour transition with overshoot | 400ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Measured stylesheet |
| Hover | Small interactive elements (tags, arrows) | All-property transition | 350ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Measured stylesheet |
| Scroll into view | Section blocks and project rows | Slow fade/translate reveal | 1000ms | not recorded | Measured stylesheet (all-property, 1s) |
| Cursor move in hero | Cartoon pupils | Pupils rotate to track the cursor | 300ms | not recorded | Script literal |
| Page scroll | Whole page | Smoothed vertical scrolling with exponential decay | 1200ms | custom exponential ease-out | Script literal |
| Header state change | Fixed header | Background/blur transition on scroll | 500ms | ease | Declared in markup |
| Slider arrows / swipe | Project sliders | Slide change as an instant cut | 0ms | ease | Declared in markup |
| Letter hover | Split-letter headline words | Letters roll to a duplicated line | not recorded | not recorded | Script behaviour, timing unmeasured |
| Overlay open/close | Case-study and archive panels | Panel enters and leaves | not recorded | not recorded | Not captured; keep under 500ms in build |
| Philosophy rows | Expand/collapse of supporting sentence | Height and opacity change | not recorded | not recorded | Not captured |
| Marquee / image drift rows | Repeating project imagery | Continuous horizontal drift | not recorded | not recorded | Implied by layout; pause on hover and reduced motion |

General motion character: springy overshoot on anything playful (portraits, buttons), a long confident ease on the wordmark, plain ease on links, and slow one-second reveals for content. Nothing bounces more than once, nothing loops except optional image drift, and no animation blocks reading. Loader or spinner behaviour, if any, is an artifact and must not be replicated.

## Responsive

The reference was captured at desktop 1440×900 and mobile 390×844, and its stylesheet declares breakpoints at 991px, 767px, and 479px, with an extra wide-screen adjustment from 1920px. Build to those breakpoints. Above 991px: multi-column project pairings, sidebar case-study overlays, four statistics in a row, and hover-driven philosophy rows. Between 768px and 991px: project pairings collapse to one column with wider thumbnails, the overlay sidebar moves above the narrative, and statistics become two-by-two. At 767px and below: display type scales down with viewport width so the greeting still fills the screen, tilted placeholders shrink and tuck beside the headline rather than overlapping body copy, philosophy rows switch to tap-to-expand, and slider slides show a peek of the next item. At 479px and below: side padding tightens to about 16–20px, pill buttons become full-width in the footer, metadata groups stack, and the archive split becomes a single column. Some desktop-only decorative elements are hidden on mobile and some mobile-only hints appear; preserve that swap rather than shrinking everything. Page height grows substantially on mobile because rows stack, which is expected. Intermediate widths between the two captured viewports were not separately verified, so treat tablet behaviour as derived from the declared breakpoints, not as observed.

## What does not exist

There is no separate about, services, or contact page; no contact form; no blog or news section; no pricing table; no testimonial carousel; no client logo wall; no newsletter signup; no search; no language switcher; no dark-mode toggle (black bands are section design, not a theme); no cookie or consent banner; no chat widget; and no autoplay video with sound. Do not add any of these. If a stakeholder asks for one, it belongs in a different template.

## Build

Build as a single HTML page with embedded or single-file CSS and vanilla JavaScript; a framework is unnecessary. Structure: fixed header, hero, project index, background, philosophies, black closing footer, then overlay panels and sliders as reusable components driven by a small data array of the fictional projects so rows, overlays, and sliders stay consistent. Use semantic landmarks, real buttons for overlays and sliders, aria-expanded on philosophy rows, aria-modal on overlays, visible focus rings in periwinkle, and alt-style labels on every placeholder box. Implement smooth scrolling with a light script or CSS scroll behaviour, pupil tracking with a throttled pointermove handler, split-letter rollovers only on the discipline words, and IntersectionObserver reveals using the one-second timing. Keep total JavaScript small; the page must work, read, and navigate with scripts disabled. Placeholder boxes use flat tints, a dashed or hairline border, and a centred label naming the missing visual, its crop, and its subject.

## Verify

Check at 1440×900 and 390×844 first, then at 991px, 767px, and 479px boundaries. Confirm: the greeting fits the first viewport without overlap; the header inverts correctly over black sections; every project row has a labelled placeholder, name, one-line statement, and working case-study or view action; overlays open, trap focus, close with Escape and the Close pill, and restore scroll position; sliders advance by arrow, swipe, and keyboard with an instant cut; statistics and timeline read in order on mobile; philosophy rows expand by hover on desktop and tap on mobile; footer buttons reach the `.example` addresses and “Reset for round two” returns to the top; motion timings match §8A where measured; reduced-motion mode disables smoothing, tracking, and drift; and the page remains complete with JavaScript disabled. Finally, search the build for any non-fictional name, any non-`.example` contact address, and any consent banner — there must be none.
