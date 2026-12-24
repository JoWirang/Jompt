---
title: Parchment Signal — Intelligence Layer
sourceUrl: https://inkwell.tech/
siteType: SaaS
author: tole
tags: ai, scroll-story, webgl, intelligence, landing
---

# Parchment Signal — Intelligence Layer

## Role

You are a front-end builder recreating a long, scroll-driven product story for a fictional applied-intelligence company. Build a single-page experience, not a conventional marketing page with stacked cards. The page should feel like travelling through a luminous diagram: a full-viewport canvas scene sits behind the copy, chapters advance as the visitor scrolls, a numbered process rail counts down, and the journey resolves into a short introduction request and a roster of specialists.

## Goal

Communicate one proposition — an intelligence layer that makes complex professional work faster, cheaper, and more creative — through sequence rather than density. A visitor who only scrolls should still understand the arc: a bold opening claim, a transformation of a many-step workflow into a parallel real-time system, a playful tone-of-voice interaction, a plain statement of the offer, the people behind it, and the fields where it applies. End with a clear invitation to request an introduction.

## Rules

- Fictional brand, fictional people, fictional product names, and fictional copy throughout. Contact links use a `.example` address such as hello@parchment-signal.example.
- No cookie banner, consent bar, newsletter modal, chat widget, pricing table, logo wall, testimonial carousel, or blog feed.
- Media is represented by labelled placeholder boxes, for example `[Placeholder: WebGL particle field]`, `[Placeholder: portrait]`, and `[Placeholder: application visual]`. Do not hotlink stock imagery.
- Motion durations are specified only where measured; anything else is marked not recorded and must not be invented as a precise value.
- Keep text legible over the animated background at every scroll position; the background is atmosphere, never a substitute for content.
- The custom cursor is decorative and must never hide the native pointer for keyboard or touch users.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum: deep slate ink `#1e272d` for primary text on light chapters; near-black blue `#0a202d` for the darkest scene ground; pale mist `#f6f8fa` and soft grey `#e8e9ea` for light surfaces and hairlines; sky blue `#8ab7d1` as the dominant gradient start; periwinkle `#8798c7` as a secondary gradient stop; warm apricot `#ecaf77` as the single warm accent. A long vertical gradient drifts from sky blue through progressively paler blue-grey steps toward warm off-white, so chapters feel like changing weather rather than flat colour blocks. White is used at low opacity for glass panels, cursor glass, and gradient fades over the canvas.

Typography is a light grotesque sans for display lines, set large with tight leading and generous negative space, paired with a mono grotesque for labels, chapter names, step numbers, counters, and form prompts. Display copy is sentence case, never all-caps shouting; the mono labels are small, tracked out, and often uppercase. Body copy is short — two or three lines per idea — in a muted slate at roughly thirty percent opacity for secondary text, rising to full slate for the active line. Split display lines into words and characters wrapped in overflow-hidden masks so they can rise into view.

## §2 Opening chapter

The first viewport is almost empty: a huge two-line claim, "The future is built on applied intelligence," positioned low-left, and a small mono prompt, "Scroll to explore," near the bottom edge. Behind it, a full-screen canvas placeholder holds a slow, luminous field — soft gradients, fine arcs, and small glowing dots that react subtly to pointer movement. There is no conventional header bar, no hero button, and no product screenshot. A slim chapter index is present but quiet: Intro, Vision, Intelligence, Applications, Talents, Work, Contact, set in mono type along one edge, with the current chapter at full opacity and the rest faded.

## §3 Vision — the workflow, compressed

Scrolling advances into a chapter headed by a rotating discipline word. The fixed frame reads "Applied intelligence is changing the way we approach" followed by a word that cycles through fields such as security, spatial planning, and design. Below, three short paragraphs explain that a years-long, twenty-six-step building process becomes a parallel, real-time system, compressing timelines, removing waste, and saving cost, with proactive flags on cost and constraints to support better decisions.

Beside the copy runs the signature process rail: numbers counting down from 26 to 1 in a vertical mono column, paired with step names — pre-design, consultation, site analysis, budgeting, concept development, schematic design, plan review, refinement, materials and modelling, design development, cost and drawings, specifications, documentation, compliance, approvals, procurement, bidding, construction oversight, site meetings, quality control, handover, inspections, occupancy, post-occupancy, warranty, and opening. As scroll progresses, the active step name darkens, passed steps stay mid-tone, and upcoming steps remain faded; a small dot and arc indicator travel with the active step. This rail is the visual spine of the page and should feel mechanically precise.

## §4 Tone-of-voice interaction

A short interlude invites the visitor to "Click and hold to change the tone of voice — or keep scrolling." Holding the pointer (or pressing and holding on touch) morphs the large statement that follows through different registers — formal, playful, terse — while a glassy circular cursor element expands over the text. Releasing returns to the default register. Scrolling past without interacting must never block the journey; the interlude is an invitation, not a gate.

## §5 Intelligence statement and contact

The central statement is set as a single large sentence with highlighted phrases: the fictional company "is the intelligence layer that optimises processes, reduces costs and fuels creativity," with the three benefit phrases carrying highlight treatments in sky, periwinkle, and apricot. Highlight spans fade and slide in as the sentence enters.

Immediately after, a minimal three-step introduction form appears, labelled "Request an introduction" with a mono counter "01 / 03". Step one asks "What's your name?" with a single underlined input and the hints "Press enter" and "Next step". Subsequent steps follow the same one-question pattern. Small mono links for terms and privacy sit beneath. There is no submit button wall, no captcha block, and no side illustration — the form is typography and one line.

## §6 Talents

A chapter line states that bespoke applied intelligence and human ingenuity come together to transform a business, with a "Keep scrolling" prompt. Then a roster of roughly two dozen fictional specialists is listed as name-and-role pairs in two or three quiet columns: finance, founders, operations, partnerships, software, platforms, product, research, and technology. Names are set in the grotesque, roles in faded mono. No photographs, no social icons, no biography popovers — the list itself, its length and rhythm, is the credibility signal. Rows brighten as they pass the centre of the viewport.

## §7 Applications and close

The final content chapter lists five application areas, each as a title, a one-sentence description, and where relevant a "Visit" link to a fictional product: spatial planning that surfaces power, zoning, regulation, and community sentiment in minutes; entrepreneurship guidance from first hunch to first customers with a persistent thinking partner; fashion design with real-time cost and material constraints; ethics with real-time compliance and rights checks; and art with stylistic insight and usage-rights clarity inside generative workflows. Each entry is separated by a hairline, with a labelled placeholder box for its visual. The chapter index returns at the close, the contact invitation is repeated quietly, and the page ends without a heavy footer — at most the fictional name, the `.example` contact address, and terms/privacy links in mono type.

## §8A Motion Table

Measured motion only. Durations below come from rendered capture on desktop and from the homepage stylesheet; unmeasured behaviour is marked not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll step change | Process step name | Colour darkens for active, mid-tone for passed | 200 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Scroll chapter enter | Highlight phrase spans | Opacity fade in | 1000 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Scroll chapter enter | Highlight phrase spans | Transform slide | 1000 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll | Glass panel | Opacity fade | 600 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Hover / active state | Dot and arc indicator | Fill and stroke change | 200–500 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Pointer move | Custom cursor wrapper | Opacity reveal | 200 ms | cubic-bezier(0.85, 0, 0.15, 1) |
| Hover | Icon wrapper | Transform shift | 500 ms | cubic-bezier(0.075, 0.82, 0.165, 1) |
| Chapter / route change | Whole page | Opacity crossfade | 500 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Small state change | Fade elements | Opacity | 200 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Statement enter | Large text block | Opacity plus transform | 600 ms / 1200 ms | cubic-bezier(0.39, 0.575, 0.565, 1) / cubic-bezier(0.19, 1, 0.22, 1) |
| Background shift | Chapter gradient layers | Opacity crossfade between gradient stops | 1000 ms | cubic-bezier(0.39, 0.575, 0.565, 1) |
| Click and hold | Tone-of-voice statement | Register morph timing | not recorded | not recorded |
| Continuous | Canvas particle / arc field | Ambient drift and pointer response | not recorded | not recorded |
| Scroll | Rotating discipline word | Word swap interval | not recorded | not recorded |

Script-level animation values observed in the bundle include tween durations of 500 ms, 800 ms, 1000 ms, 1500 ms, 2000 ms, 3500 ms, and 4000 ms with power, expo, and elastic-style easings; assign them only to the long chapter transitions and canvas choreography, and do not attach invented precision to individual elements beyond the table above.

## Responsive

Desktop capture at 1440×900 was completed and is the evidence base for this specification; the page is very tall — roughly thirty-two viewport heights of scroll — so chapter pacing, the process rail, and the roster must be tuned for sustained scrolling rather than a short landing page. Mobile capture did not complete, so small-screen behaviour is not verified from rendered evidence. The stylesheet does define breakpoints at 480 px, 768 px, 1024 px, and 1025 px, with hover-only treatments gated behind hover-capable pointers above 1025 px. Build accordingly: below 1025 px, collapse the roster to one column, move the chapter index to a compact top or bottom strip, keep the process rail numbers visible but shorten step labels, disable the custom cursor, and make the click-and-hold interaction work as press-and-hold. State this honestly in code comments: mobile layout follows the breakpoint structure, not a verified render.

## What does not exist

No pricing, no plans, no comparison table. No customer logos, testimonials, case-study metrics, or press mentions. No product screenshots, dashboard mockups, or feature grid. No blog, news, careers list, or FAQ. No conventional footer sitemap. No cookie or consent banner. No autoplay video with sound. If a section is not described above, do not add it.

## Build

Build a single-page site with a fixed full-viewport canvas layer (placeholder-labelled in the delivered code, with a lightweight gradient-and-arc animation standing in for the full scene), a scroll-driven chapter system that tracks progress through Intro, Vision, Intelligence, Applications, Talents, Work, and Contact, and split-text reveal utilities using overflow-hidden word and line masks. The process rail is data-driven from the twenty-six steps, with active/passed/upcoming states driven by scroll progress. The tone interaction uses pointer down/up with a hold threshold and swaps statement registers. The contact form is a three-step, one-question flow advancing on Enter or the next-step control, with client-side validation only and a fictional `.example` destination. Respect reduced-motion preferences by disabling canvas drift, cursor effects, and split-text movement while keeping all content reachable by ordinary scrolling.

## Verify

Check that the opening viewport contains only the claim, the scroll prompt, and the quiet chapter index; that scrolling darkens each process step in turn from 26 down to 1; that highlight phrases fade and slide at the measured durations; that click-and-hold changes the statement register and releasing restores it; that the form advances through three steps with the counter updating; that the roster lists name-and-role pairs with no photographs; that all five application entries are present with hairline separators; that no real brand names, real people, or non-`.example` addresses appear; and that at 390 px wide nothing overlaps, the cursor is absent, and every chapter remains reachable by scrolling alone.
