---
title: Wetpaper Studio
sourceUrl: https://www.liquidink.design/
siteType: Agency & Studio
author: tole
tags: design-studio, hero-carousel, project-index, studio-news, newsletter
---

# Wetpaper Studio

## Role

You are a front-end developer building a one-page site for Wetpaper Studio, a fictional product-design studio. The page is a long scrolling studio homepage: a slim top navigation bar with a logo at the left and three text links at the right, a wide hero carousel of project banner panels with previous and next buttons, a large statement headline with a mission line under it, a recent-projects section with four project cards, a featured studio-project story with a video panel, a latest-news row of studio diary cards, a playful side-projects section with experiment panels and video panels, a keep-in-touch newsletter block, and a closing work-with-us footer. Add nothing beyond this specification: no services grid, no pricing table, no team roster, no testimonial slider, and no contact form.

## Goal

One self-contained page that reads like a busy design studio showing its work first and talking second. The hero is imagery-led: big banner panels you step through with previous and next controls. Below it, oversized statement type carries the studio's point of view, then the work itself in cards, then the studio's own diary — talks, visits, workshops — and its experiments, ending with a newsletter invitation and a plain invitation to work together. Every photograph and video is a labelled placeholder panel described in words; nothing external is loaded and no audio plays. Motion is exact only where rendered capture measured it: the navigation link rollover, the link colour changes, the content blocks settling upward as they arrive, and the navigation bar's shadow change. Where a duration was not recorded, the element rests in its final readable state or changes state plainly with no invented timing.

## Rules

- Use only the fictional studio name, project names, event names, and copy written in this prompt.
- No measured hex palette is available for this page in the evidence, so colours are described in words only and no hex value may be invented anywhere, including shadows, gradients, borders, and placeholder fills. Keep a light neutral ground, near-black ink text, muted grey secondary text, and let each placeholder panel carry its colour story in its label words, using tonal greys at partial opacity if a panel needs a field behind its label.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the carousel slide travel, for any automatic carousel advance, or for a fade on the project and news cards.
- Respect reduced-motion preferences: when reduced motion is requested, show the first hero panel, statement, cards, and footer settled at once, with no rollover travel, no settling offset, and carousel changes applied instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@wetpaper-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: travel-app banner, bright booking screens over a mountain photograph".
- No banner, popup, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The newsletter block is an ordinary in-page section, never an overlay.

# Replica Specification

## §1 Palette and type

Colours in words only, because no hex value was measured for this page: a light, warm-neutral page ground; near-black ink for headlines and body text; a mid grey for secondary lines, captions, and resting navigation text; hairline dividers in pale grey; and dark charcoal panels behind the video placeholders. The colour inside each banner, project card, and experiment panel is photographic or illustrative and is described in words on the placeholder label — bright app screens, a fintech dashboard, a food-delivery illustration, a music-product photograph — never painted in with invented colour values. If a panel needs a tonal field behind its label, mix the neutral ground, ink, and greys at partial opacity so neighbouring panels read as distinct darknesses, and let the label carry the colour story.

Typography by character only, never by name. The statement headline and section headings are set in a large, confident grotesque sans-serif with tight line spacing, stacked over several short lines so single words and plus-signs can carry a line of their own. Body copy and card text use a plain, friendly sans-serif at a comfortable reading size. Small labels — the section eyebrow lines, card categories, and the newsletter caption — are small, uppercase in manner, with calm letter spacing. Navigation links are modest text, not buttons. Corners on cards and panels are gently rounded; the previous and next carousel buttons are plain circular controls. Nothing is set in a serif or a script face.

## Header

A slim navigation bar sits across the top of the page. At the left is the studio logo, a simple image mark rendered here as a small placeholder box labelled "Placeholder: Wetpaper Studio logo". At the right stand three text links in a row — "Work", "Studio", and "Contact" — each pointing to an in-page anchor. The bar carries a soft shadow that changes state once as the page settles and scrolls, at the measured 200 ms ease-out timing; build that as a plain shadow transition on the bar, with no other header animation. Each navigation link is built from two stacked copies of its label inside a clipped frame, the classic rollover construction: on hover or focus the pair travels upward together while its colour and underline colour change, all three properties — translate, colour, and text-decoration colour — at the measured 900 ms timing with the measured cubic-bezier(0.15, 1, 0.35, 1) easing. The link element itself also changes colour at two shorter measured timings, 150 ms and 300 ms, both ease-out, for its resting-to-hover and hover-to-resting legs; apply the shorter leg on entry and the longer on exit. Nothing else stands in the header: no tagline, no social icons, no search field, and no call-to-action button.

## Hero carousel

Directly under the header, a wide carousel fills the measure of the page with large project banner panels, one visible at a time, stepped through with "Previous" and "Next" circular buttons at the left and right edges, vertically centred on the panel. Build ten banner panels, each a labelled placeholder describing a different client banner in words: a travel-booking app over a mountain photograph; a regional tourism campaign with layered hills; a money-tracking app dashboard; a neighbourhood grocery service illustration; a wealth-app banner with rising chart shapes; a student-finance product screen; a banking app card photograph; a payments product illustration; an audio-wearables product photograph; and a sports-fitness app banner. Clicking Previous or Next moves one panel in that direction and wraps at the ends. The slide travel itself was not timed in capture, so change panels plainly — an instant swap or a plain cut — with no invented duration, and record no automatic advance: a panel stays until the visitor chooses another. The buttons are real buttons with visible focus outlines and text alternatives naming their direction.

## Statement and mission

Below the carousel, the studio's point of view is set as oversized stacked type over four short lines: "We believe engaging experiences", "are built by combining", "Logic + Design", "+ Art" — with the plus-signs given their own visual weight so the formula reads as the headline's punchline. Under it, one mission sentence in ordinary body size: "Our mission is to help brands build a future where design and storytelling are integral to their success." This block, like the other content blocks on the page, arrives with the measured settling motion: the block starts offset roughly 54 px below its resting line and travels up into place with a transform transition of 700 ms at cubic-bezier(0.19, 1, 0.22, 1), while its opacity stays at full throughout — sampled opacity never left 1, so build no fade. Apply the same settling arrival to the section blocks below as they enter the viewport, once each.

## Recent projects

A section headed "Recent Projects" with a short intro line about the studio's most recent collaborations and being ready to help ship a lovable first product built for today and tomorrow. Four project cards follow in a grid, each a large labelled placeholder panel with the project name beneath it, linking to an in-page anchor: "Pedalpost", a delivery-rider app; "Ledgerly", an enterprise machine assistant; "Nightwave Audio", a headphone companion app; and "Plotwise", a land-records platform. Card hover behaviour was not timed in capture, so cards keep their resting appearance under the pointer apart from the shared link colour change; invent no lift, zoom, or fade for them.

## Featured studio project

An eyebrow label reads "Studio Projects", followed by a featured story headed "Ten Years of the Design Gathering", about the studio building a web experience to hold a decade of a design conference's journey rather than simply sending anniversary wishes, and noting that the piece was picked up by a design-publications roundup. Beside or below the text stands one wide video panel: a dark charcoal placeholder labelled "Placeholder: looping film of the anniversary web experience, scrolling through ten years of event artwork", with a plain play triangle. Nothing plays, no player chrome, spinner, or progress bar is built, and no external video is embedded.

## Latest news

A section of studio diary cards under a repeated "Latest News" label. Build four cards, each a labelled placeholder image panel with a title and a short line: "Talk at the Retail Design Summit", about joining a panel with industry peers; "Studio Visit from the Island Design School", about hosting visiting students during the conference week; "Watercolour Session", about a relaxed afternoon of wet-on-wet painting, brushes, and conversation; and "The Team at Work", a candid studio photograph panel. Two further small cards may repeat the enterprise-assistant and developer-tools project names as diary entries. Card text is plain and readable at rest; no reveal timing was recorded for these cards beyond the shared block settling motion.

## Play and experiments

A section headed "Play at Wetpaper", introduced by a line about the experimental, exploratory, playful side projects the studio has been curious about. The section is a loose collage of experiment panels: three still-image placeholders labelled as generative poster studies, and two dark video placeholders labelled as looping motion experiments — one a kinetic-type loop, one a particle-and-ink simulation — each with a plain play triangle and nothing playing. A year marker, "2026", sits among the panels as a small label. The collage may stagger panel sizes for a scrapbook feel, but every panel keeps its label readable and nothing autoplays, loops, or moves on its own; no looping animation of any kind was recorded on this page.

## Keep in touch and footer

A closing block headed "Review" carries the keep-in-touch invitation: the line "Keep in Touch" set large, and under it "Subscribe to our Newsletter" with a single email field and a plain subscribe button. The form is inert in this build — submitting it does nothing and sends nothing — and the field is labelled for assistive technology. Below it, the footer is a single large line, "Work with us", with the contact address hello@wetpaper-studio.example and the three navigation anchors repeated as plain text links. No address block, no social icon row, and no legal column beyond a one-line copyright note for the fictional studio.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 669 started animations on a page 8,356 px tall, and the mobile capture at 390 by 844 recorded 631 started animations on a page 7,905 px tall, with no infinitely looping animation in either capture. The headline finding is the navigation rollover: hundreds of the recorded starts are the same three link labels travelling and recolouring at 900 ms under repeated hovering, joined by the content blocks settling upward at 700 ms. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Navigation link label pair (two stacked copies in a clipped frame) | Pair travels upward while colour and underline colour change; translate, colour, and text-decoration colour all transition together | 900 ms | cubic-bezier(0.15, 1, 0.35, 1) |
| Hover / focus | Navigation link element | Link colour changes on entry | 150 ms | ease-out |
| Hover end | Navigation link element | Link colour returns on exit | 300 ms | ease-out |
| Scroll into view | Content blocks (statement, section blocks) | Block settles upward from roughly 54 px below its resting line; opacity stays at full, no fade | 700 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Load / scroll | Navigation bar | Bar shadow changes state once as the page settles | 200 ms | ease-out |
| Click | Hero carousel Previous / Next | Panel changes by one step and wraps at the ends; slide travel was not timed, so swap plainly | not recorded | not recorded |
| Auto | Hero carousel advance | No automatic advance and no looping animation recorded in either capture; panels change only when chosen | not recorded | not recorded |
| Hover | Project and news cards | No card lift, zoom, or fade timed in capture; keep the resting appearance | not recorded | not recorded |
| Load | Video placeholder panels | Panels rest as static labelled placeholders; embedded-player chrome, spinners, and progress bars are not built | not recorded | not recorded |
| Scroll | Page itself | Ordinary document scroll through the full page height at both captured sizes; no scroll-jacking or pinned sequence recorded | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the page is a long document at each, about 8,356 px tall on desktop and about 7,905 px tall on mobile. The header keeps the logo at the left and the three links at the right at both sizes, with the links comfortably tappable, and the rollover construction must not widen the bar. The hero carousel keeps its Previous and Next buttons at the panel edges on desktop; on narrow screens keep them reachable at the edges or directly beneath the panel, never overlapping the panel label. The statement type stacks in the same short lines at both sizes, scaling down so no line overflows. The four project cards and the news cards form a multi-column grid on wide screens and a single column on narrow screens. The experiments collage keeps its staggered sizes on wide screens and settles into a single readable column on narrow screens. The newsletter field and button stack vertically on narrow screens. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal the navigation rollover state.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, award badge, or chat widget anywhere; the newsletter block is an in-page section only.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only, with no player chrome, spinner, or progress bar.
- No automatic carousel advance and no looping animation of any kind.
- No invented hex colour values anywhere; the palette is described in words only.
- No services grid, pricing table, team roster, testimonial slider, or contact form.
- No scroll-jacking, pinned sequence, or horizontal page scroll.
- No card hover lift, zoom, or fade beyond the shared link colour change.
- No real studio, client, conference, school, or product names, and no addresses other than .example.

## Build

One self-contained page with semantic landmarks: a header holding the logo placeholder and the three rollover links, a main region holding the hero carousel, statement, recent projects, featured studio project, latest news, and experiments sections in that order, the keep-in-touch block with its inert newsletter form, and a footer with the work-with-us line. Word-described colours only, held in custom properties named by role — ground, ink, muted, hairline, charcoal — with no hex literal anywhere. Transform and colour transitions carry all animation, using the measured durations and easings from the motion table exactly: the 900 ms rollover, the 150 ms and 300 ms link colour legs, the 700 ms block settling from its roughly 54 px offset with opacity held at full, and the 200 ms navigation shadow change. The carousel swaps panels plainly on Previous and Next, wraps at the ends, and never advances on its own. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, the rollover responds to focus as well as hover, and the page remains fully readable with scripting disabled because the first hero panel, statement, cards, diary, experiments, and footer are present in their final state.

## Verify

Check the finished page against this prompt: a slim header with the logo placeholder at the left and "Work", "Studio", and "Contact" rollover links at the right, each label pair travelling and recolouring at 900 ms cubic-bezier(0.15, 1, 0.35, 1) with link colour legs of 150 ms in and 300 ms out, both ease-out; the navigation shadow changing at 200 ms ease-out; a ten-panel hero carousel with Previous and Next buttons, plain panel swaps, wrapping at the ends, and no automatic advance; the four-line statement with its plus-sign formula and the mission sentence beneath; content blocks settling upward from roughly 54 px at 700 ms cubic-bezier(0.19, 1, 0.22, 1) with no fade; four recent-project cards, the featured studio-project story with its static video placeholder, four latest-news diary cards, and the play-and-experiments collage with its 2026 marker, all as labelled placeholders; the keep-in-touch newsletter block with an inert form and the work-with-us footer with the .example contact address; no hex colour literal anywhere, with colour carried by words on the placeholder labels; no external media, no real studio, client, or event names, no addresses other than .example; a long scrolling document at both 1440 by 900 and 390 by 844 with no horizontal overflow; and reduced-motion mode showing everything settled with no rollover travel or settling offset.
