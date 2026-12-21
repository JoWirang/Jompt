---
title: Swarmforge Cloud
sourceUrl: https://replicas.dev
siteType: Tech & SaaS
author: agot
tags: cloud coding agents, developer tools, dark landing, mono type, scroll reveal
---

# Swarmforge Cloud

## Role

You are a senior front-end engineer building a single self-contained marketing page for a fictional cloud coding-agent platform. You work from measured values only: every duration, easing curve, hex colour, and pixel size in this specification was captured from the reference page by terminal CSS dissection and by a rendered-animation capture (CDP) in a local headless browser. Where a behaviour could not be observed, this specification says so explicitly instead of inventing it.

## Goal

Recreate the structure, layout rhythm, typography, colour system, and motion of the reference landing page for the fictional brand **Swarmforge Cloud**, a platform that runs coding agents in isolated cloud machines and returns pull requests for review. All copy, brand names, customer names, people, and figures below are fictional replacements that keep the same length, tone, and information hierarchy as the reference. The finished page must feel like a precise engineering instrument: near-black surfaces, hairline borders, square corners everywhere, uppercase monospace labels, one bright green accent, and a living grid of agent cells behind the hero.

## Rules

- One self-contained page. No external images, no external fonts beyond a system stack that approximates the families named in §1, no third-party embeds.
- Square corners everywhere: `border-radius: 0` on buttons, panels, cards, inputs, and media frames. This is a defining trait of the reference; do not soften it.
- Every photograph, screenshot, logo, and video is a labelled placeholder panel (a bordered rectangle with a small uppercase monospace label describing the missing media). Never use a photo of a person.
- Amounts are written in words (for example "one hundred in free usage credits"), never as currency symbols or codes.
- Links that would leave the page point to `https://swarmforge.example/...` addresses written mid-sentence where a link is needed, or use inert `#` anchors for navigation items.
- Motion must match §8A exactly. Do not add entrance animations, parallax, or hover lifts that are not listed there.
- Respect `prefers-reduced-motion: reduce` exactly as described in §8A and the Responsive section: the reference ships explicit reduced-motion rules, and they are part of the design.
- Capture provenance, stated plainly: the CDP rendered-animation capture for this reference **succeeded** on the first attempt, recording one hundred twenty animation events while loading and scrolling, plus a mobile-viewport pass at three hundred ninety by eight hundred forty-four pixels with no horizontal overflow and a forty-two pixel hero heading. Values labelled "CDP rendered" below come from that capture; values labelled "CSS measured" come from dissecting the served stylesheets; values labelled "JS literal" come from grepping the served script chunks.

# Replica Specification

## §1 Palette and type

### Colours (CSS measured, from the landing custom properties)

- Page background, dark sections: `#121212`.
- Panel background, one step lighter: `#171717`.
- Hairline border on dark: `#2b2d2c`.
- Hairline border on light sections: `#cfd8ce`.
- Primary accent green: `#3eeba3`.
- Accent green, hover state of the primary button: `#7df2bd`.
- Deep green chip behind the small icon inside the primary button: `#082b24`.
- Dark green used in secondary accents: `#2d582a`.
- Light section background: `#fafbf9`.
- Light section foreground text: `#141615`.
- Light section muted surface: `#f2f4f1`.
- Light section muted text: `#5d625e`.
- White text on dark: `#ffffff`; muted white text on dark is white at fifty percent opacity (`#ffffff80` as served).
- The hero life-grid lines are white at fourteen percent opacity (`#ffffff24` as served), one pixel wide.

### Type

- Display and body sans: a neutral grotesque in the Geist / Inter family. Use `"Geist", "Inter", system-ui, sans-serif` as the stack; the reference loads several near-identical grotesques and the visual difference is negligible.
- Monospace for labels, buttons, eyebrows, agent readouts, and code: `"Geist Mono", "IBM Plex Mono", "JetBrains Mono", monospace`. The reference registers IBM Plex Mono, Geist Mono, JetBrains Mono, Fira Code, and Source Code Pro; pick one mono and use it consistently.
- Hero heading: `clamp(44px, min(5vw, 8vh), 56px)`, weight 400, line-height 0.96, letter-spacing -0.055em, balanced wrapping. In the two-column showcase variant of the hero the heading is `clamp(38px, min(3.6vw, 7vh), 48px)`. On small screens it is a flat 42px (confirmed by the CDP mobile pass).
- Hero supporting paragraph: 16px, muted white, maximum width 485px, balanced wrapping; 14px on small screens.
- Section headings are large grotesque statements split into per-word spans for the scroll reveal (see §8A row 1); keep them weight 400 to 500 with tight tracking.
- Eyebrow labels: monospace, 11px to 14px, uppercase, letter-spacing around -0.02em to 0.08em depending on context, muted foreground at seventy percent.
- Buttons: monospace, 11px, weight 700, uppercase, line-height 1, minimum height 32px, padding 8px 10px, gap 7px between label and icon.

### Geometry tokens (CSS measured)

- `--landing-brand-viewport-offset: 60px` — the fixed header height the hero subtracts from the viewport.
- `--landing-brand-cell-size: 55px` — the hero life-grid cell size.
- Hero copy panel: width `min(704px, 100% - 128px)`, height 320px by default, one pixel border in `#2b2d2c`, background `#121212`, centred text, flex column.
- Hero showcase panel (the two-column variant): width `min(1088px, 100% - 128px)`, height 448px, two equal columns, one pixel border; the copy half has 40px padding and left-aligned text.
- Logo strip: minimum height 90px, top and bottom hairline borders, centred content.
- Popover panel: width `min(520px, 100vw - 32px)`, background `#121212`, border `#2b2d2c`, 14px text at line-height 1.55, inner scroll padding 20px, heading 22px at line-height 1.15, sub-labels monospace 11px uppercase.

## §2 Announcement bar and header

At the very top sits a thin announcement bar: centred 12px medium text in white at seventy percent on `#121212`, bottom border `#2b2d2c`, padding 6px vertical and 24px horizontal. Its fictional copy reads "We raised a four-million seed round" followed by a "Read the announcement" link. Hovering the bar transitions its text colour to full white over 150ms with `cubic-bezier(0.23, 1, 0.32, 1)` (CDP rendered: one colour transition, 150ms, that exact curve; CSS measured: the same curve is the design system's `--ease-snap`, defined as `cubic-bezier(.23, 1, .32, 1)`).

Below it, the header carries the Swarmforge wordmark on the left, a primary navigation (Pricing, Integrations, Blog, Enterprise, Customers, Docs), and on the right a "Download" link and a green "Book a demo" button. Keep the header height at 60px to match the viewport-offset token. Navigation behaviour beyond hover colour was not separately measured; do not invent dropdowns.

## §3 Hero — the living agent grid

The hero occupies `calc(100svh - 60px)` of height, background `#121212`, a grid with rows `minmax(0, 1fr) auto`, overflow hidden. Behind everything is the signature element: a full-bleed grid of square cells, each 55px, drawn with two repeating one-pixel linear gradients in `#ffffff24`. Individual cells light up as fictional agents: each active cell shows a tiny monospace readout such as "AGENT-97" over a status word (DEPLOYING, REFACTORING, RUNNING TESTS, MERGING, LINTING, CODING) in the accent green `#3eeba3`. Dozens of these readouts populate the grid and cycle over time; in the served markup there are well over one hundred of them, so generate them from a small script or hard-code a representative field of at least forty. The grid is clickable (`cursor: pointer`).

Cell motion (CSS measured): a cell entering the field fades in over 250ms linear, both fill mode (`landingLifeFadeIn`, opacity 0 to 1); a cell leaving fades out over 250ms linear, both fill mode (`landingLifeFadeOut`, opacity 1 to 0). The cell's own filter transitions over 120ms ease-out, which is the hover brightening. Each lit cell draws green one-pixel edges on its top and left via a pseudo-element layered from two linear gradients in `#3eeba3`.

Two small square control chips sit over the grid: a "What is this?" info control and a "Pause" control. Both are 32px tall, monospace uppercase, white at seventy percent on `#121212`, one pixel border white at fifty percent, padding-inline 10px, gap 7px. On hover, and when the info control is expanded, border and text turn accent green `#3eeba3`. The info control opens the popover described in §1 (520px maximum width, scrollable, with a 64px bottom fade gradient from transparent to `#121212` at eighty-eight percent; that fade's opacity transitions over 120ms ease-out, CSS measured). The popover explains the grid in fictional copy: a short heading, two paragraphs, a numbered list of three points, and a monospace uppercase green link at 11px weight 700 with underline offset 4px. The Pause control freezes the cell cycling; its exact internal timer was not measured, so implement a straightforward pause of the enter/exit cycle and label nothing further.

Centred over the grid is the hero copy panel. Above the heading sits a small pill-shaped announcement chip reading "Announcing our four-million seed round" (keep it square-cornered like everything else; the reference keeps the chip rectangular). The heading reads "The Cloud Coding Agent". The supporting paragraph reads: "Run Agent Alpha, Agent Beta and other coding agents in the cloud, and get pull requests back." Two buttons follow: the primary green "Book a demo" (background `#3eeba3`, text `#121212`, hover background `#7df2bd`, with a 14px icon on a `#082b24` chip) and the secondary outlined "Get started for free" (text white at seventy percent, border white at fifty percent, hover text and border full white). Beneath the buttons, a muted line reads "One hundred in free usage credits." Button background, colour, and border transitions run 160ms (CSS measured: `transition: .16s` on both button classes; easing not stated in the declaration, so use the browser default ease and do not claim a curve).

In the showcase variant, the copy panel splits into two columns: copy on the left with 40px padding and left alignment, and a product placeholder panel on the right. The stage padding in that variant is 55px top, 12px sides, 68px bottom. Implement the centred single-panel variant as the default and the showcase as an optional class; both exist in the served CSS.

## §4 Logo strip

Directly under the hero, a logo strip with minimum height 90px, hairline borders top and bottom, background `#121212`, holds a horizontally scrolling marquee of fictional customer wordmarks (invent eight to twelve short company names, set in the grotesque at medium weight, muted white). The marquee track is `width: max-content` and animates over 70000ms linear, infinite (CDP rendered: one marquee animation, 70000ms, linear). Hovering pauses it (`animation-play-state: paused` on hover), and under reduced motion it does not animate at all. Duplicate the list once so the loop is seamless; the reference repeats its wordmarks several times in the markup.

## §5 How it works

A light section (`#fafbf9` background, `#141615` text) opens with a monospace eyebrow "How it works" and a large heading "Delegate to any coding agent. Get engineering work back." — set as per-word spans for the scroll reveal. Three columns follow, each with a heading, a paragraph, and a media placeholder panel labelled as a short looping product clip:

1. "Assign from anywhere" — "From Ticketflow, Chatline, Codehost, or the dashboard. No new workflow."
2. "Work with any harness" — "Agent Alpha, Agent Beta, Agent Gamma, Agent Delta, or Agent Epsilon — each in its own isolated machine."
3. "Review what comes back" — "A pull request, a reply, a recording. Merge it, comment on it, or send it again."

The reference serves three short webm clips for these panels (assign, harness, review); in this build they are labelled placeholder panels with a small "Pause" toggle chip in the corner, matching the reference's media playback toggle: monospace, square, opacity/border-colour/colour transitions of 120ms ease-out (CSS measured). Under reduced motion the reference hides these videos entirely and hides the toggle; the placeholder panels should likewise become static and the toggle should disappear.

## §6 Integrations

A dark section with eyebrow "Integrations" and heading "Start agents wherever work shows up." Five rows or cards, each with a name, a paragraph, and a small product placeholder:

- **Dashboard** — "Chat directly from the web for full control. Watch the diff, steer the plan, and pair with the agent when you want to."
- **Chatline** — "Ping Swarmforge from any channel to start work instantly. No context switching, just agents running where your team already talks."
- **Ticketflow** — "Turn issues into active agent runs. Swarmforge reads the ticket, gathers context, and starts implementation without another handoff."
- **Codehost** — "Tag Swarmforge inside a comment or pull request. The agent investigates the codebase, tests a fix, and comes back with changes ready to review."
- **Automations and API** — "Fire a run from a schedule, a webhook, or one API call. Swarmforge provisions the workspace and reports back with nobody in the room." This card includes a small code block in monospace showing a fictional request: a POST to a versioned endpoint with a JSON body naming a repository, a message ("Add dark mode"), and an agent identifier. Keep the code block on `#171717` with a `#2b2d2c` border.

Automation run rows animate in with a 280ms `cubic-bezier(.2, 0, 0, 1)` rise (opacity 0 and translateY(6px) to rest, both fill mode, CSS measured), and a progress bar scales from scaleX(0) (the progress keyframe's duration was not separately stated in the shorthand census; implement it at 280ms with the same curve and note it as an implementation choice, not a measurement). A pull-request loop element exits with a 200ms ease-out fade to opacity 0 (CSS measured).

## §7 Analytics, sandboxed environments, customers, FAQ

**Analytics** (light section): eyebrow "Analytics", heading "Visibility into how your team works", and a long per-word-reveal paragraph: "Every minute is attributable — to a source, a person, a harness, a model, the credential that paid for it, and the skills and tool servers the agent reached for." Below it, a wide media placeholder panel with aspect ratio 1200/560 and a Pause toggle; under reduced motion the reference swaps the clip for a poster image at that same aspect ratio, so the placeholder should carry a "poster" label in that mode.

**Sandboxed environments** (dark section): eyebrow "Sandboxed Environments", heading "Every agent gets its own machine.", paragraph "Each task runs in an isolated machine you configure once. Agents install dependencies, run services, drive a browser, and verify their own work." Three cards: "Isolated machines" ("Every task boots its own machine in the cloud, sharing nothing with the agents running beside it."), "Configured environments" ("Warm hooks preinstall your dependencies and images, along with tool servers, skills, files, and variables."), and "Full computer use" ("Agents drive a real desktop and browser, then hand back screenshots and screen recordings of the work.").

**Customers** (light section): eyebrow "Customers", heading "Powering engineering teams at the forefront.", paragraph "Teams hand code review, recurring maintenance, and feature work to agents running in the cloud — then measure exactly what shipped." Three testimonial cards, each with a fictional quote, a fictional person name and role, a large statistic, and a fictional company name: one card pairs "half of pull requests produced by cloud agents" with a learning-platform company; one pairs "twenty-three and a half thousand automated cloud-agent jobs in July" with a social app company; one pairs "the whole engineering team using Swarmforge over other editors" with a design-tool company. Write the statistics in words or as plain numerals without currency. End with a "Read every customer story" link. No person photos: use initial-letter placeholder squares.

**FAQ** (dark section): heading "Frequently Asked Questions" and five expandable rows: "Which coding agents can I run?", "What does an agent's environment look like?", "Is the output always a pull request?", "What repositories can I use?", "How does billing work?" The first row is expanded in the served markup with the answer: "Agent Alpha, Agent Beta, Agent Gamma, Agent Delta, and Agent Epsilon. Every agent runs on the same environment primitives, so you can mix agents across tasks or run several inside one workspace." The remaining answers, present in the page's machine-readable text, are: environment — "Each agent works in an isolated cloud environment with your repository, tools, dependencies, and services ready to use."; output — "No. Agents can return a pull request, commit, comment, or completed task for you to review, merge, or send back."; repositories — "Any repository you have access to on your code host. Connect your account and select which repos to enable."; billing — "Each plan includes usage equal to its monthly price, billed per minute by workspace size. Workspaces automatically go idle when inactive and resume on demand." (amounts in words if you add any). The expand animation was captured once by CDP as a 200ms linear height expansion on an overflow-hidden element; implement the accordion open/close at 200ms linear and rotate a plus icon if you include one (icon rotation itself was not measured).

**Agent swarm vignette:** somewhere in the middle sections the reference runs a small animated swarm diagram: nodes enter with a 240ms `cubic-bezier(.25, .46, .45, .94)` fade-rise from translateY(4px), a connector draws over 450ms with the same curve (stroke-dashoffset from 1px), step labels cycle on a 1000ms linear loop (opacity 0 and translateY(3px) at the ends, fully visible from twelve to eighty-eight percent), a done state fades in over 200ms ease-out, and a hold state reuses the done fade stretched to 3500ms linear (all CSS measured). Reproduce this as a small inline SVG diagram in the integrations or environments section. Under reduced motion all five swarm animations are removed.

## §8 Closing call to action and footer

The closing section centres a large heading "Bring coding agents to the cloud." with the same two buttons as the hero ("Book a demo", "Get started for free") and the same muted line "One hundred in free usage credits." A terminal-flavoured strip above or below shows a monospace prompt line: a dollar-sign-free shell line reading `cat swarmforge.md` followed by a short fictional markdown summary of the product, mirroring the reference's machine-readable summary block. Keep it as styled text, not a real terminal.

The footer is dark (`#121212`) with the wordmark, a one-line description ("Cloud coding agents for engineering teams. Start them from Chatline, Ticketflow, Codehost or the dashboard, and each one works in its own isolated machine."), two small compliance badges as labelled placeholders ("Type I", "Type II in progress"), and four link columns: Product (Pricing, Enterprise, Bring your own cloud, Bring your own key, Automations, Pull-request review and CI fixes, Desktop app, Mobile app, Docs, API), Company (About, Customers, Careers, Brand, Support, Contact), Resources (All resources, Blog, and several guide titles), and Compare (several comparison-page titles). The bottom row carries a fictional copyright line with the current year, Privacy / Terms / DPA links, and a status line "All systems operational" with a green dot in `#3eeba3`.

## §8A Motion Table

Trust order used for reconciliation: CDP rendered, then CSS measured, then JS literal, then visual impression. The CDP capture succeeded (one hundred twenty events); where CDP and CSS disagree in form, the row explains why.

| # | Element / trigger | Motion | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Section headings and reveal paragraphs, on scroll into view | Per-word spans rise from translateY(22px) and opacity 0 to rest, driven by a view timeline: animation-range cover 28% to cover 46% for blocks; word spans use a named view timeline with per-word range offset by index times 0.35% and an 8% span | Scroll-driven (no fixed ms); CDP reported nominal 8ms, 12ms, and 18ms durations, which are the timeline-mapped values, not wall-clock time | Per-word stagger via range offset, 0.35% of cover per word | Linear timeline mapping; the keyframe itself carries `cubic-bezier(.2, 0, 0, 1)` as its internal timing function | CDP rendered + CSS measured |
| 2 | Logo marquee, continuous | Track translates horizontally in a seamless loop; hover pauses; reduced motion stops it | 70000ms, infinite | None | Linear | CDP rendered |
| 3 | Announcement bar, hover | Text colour white-seventy to full white | 150ms | None | `cubic-bezier(0.23, 1, 0.32, 1)` | CDP rendered |
| 4 | Hero life-grid cell, entering | Opacity 0 to 1 | 250ms, both fill | Cycling, per-cell | Linear | CSS measured |
| 5 | Hero life-grid cell, exiting | Opacity 1 to 0 | 250ms, both fill | Cycling, per-cell | Linear | CSS measured |
| 6 | Hero life-grid cell, hover | Filter brightening | 120ms | None | Ease-out | CSS measured |
| 7 | Info popover bottom fade | Opacity transition | 120ms | None | Ease-out | CSS measured |
| 8 | Primary and secondary buttons, hover | Background / colour / border change | 160ms | None | Not stated in declaration; browser default | CSS measured |
| 9 | Media pause toggle, hover | Opacity, border-colour, colour | 120ms | None | Ease-out | CSS measured |
| 10 | Swarm node, entering | Opacity 0 and translateY(4px) to rest | 240ms, both fill | Sequenced in vignette | `cubic-bezier(.25, .46, .45, .94)` | CSS measured |
| 11 | Swarm connector draw | Stroke-dashoffset from 1px | 450ms, both fill | After node entry | `cubic-bezier(.25, .46, .45, .94)` | CSS measured |
| 12 | Swarm step label cycle | Opacity and translateY(3px) to visible (12%–88%) to opacity 0, translateY(-3px) | 1000ms loop | None | Linear | CSS measured |
| 13 | Swarm done state | Opacity 0 to 1 | 200ms, both fill | End of sequence | Ease-out | CSS measured |
| 14 | Swarm hold state | Same fade as done, stretched | 3500ms | None | Linear | CSS measured |
| 15 | Automation run row, entering | Opacity 0 and translateY(6px) to rest | 280ms, both fill | Per run | `cubic-bezier(.2, 0, 0, 1)` | CSS measured |
| 16 | Pull-request loop element, exiting | Fade to opacity 0 | 200ms, both fill | End of loop | Ease-out | CSS measured |
| 17 | FAQ row expansion | Height expand, overflow hidden | 200ms | None | Linear | CDP rendered |
| 18 | Design-system micro-transitions (menus, chips, icon buttons in product UI vignettes) | Opacity / transform / background-colour at the 100ms, 150ms, and 200ms duration tokens | 100ms / 150ms / 200ms | None | `--ease-snap` = `cubic-bezier(.23, 1, .32, 1)`; slide variant `cubic-bezier(.645, .045, .355, 1)` | CSS measured (tokens) |
| 19 | Loading spinner (route-change indicator) | Rotation 0 to 360 degrees | 400ms, infinite | None | Linear | CSS measured |

Reduced-motion rules shipped by the reference (CSS measured, five reduce blocks and one no-preference block): life-grid cell animations are removed and exiting cells are display-none; all five swarm animations are removed; automation-run and progress animations are removed and the pull-request loop element is opacity 0 with no animation; how-it-works, integration, and environment videos are display-none; the media pause toggle is display-none and the analytics frame becomes a static poster at aspect ratio 1200/560; the scroll-reveal system only exists inside a `prefers-reduced-motion: no-preference` block, so reduced-motion users see the text at rest with no reveal. Reproduce all of these.

JS-side findings (JS literal): the served chunks contain no GSAP, ScrollTrigger, or Lenis; motion is CSS-driven plus IntersectionObserver and requestAnimationFrame in a few chunks. A handful of duration literals (100, 150, 200, 1500) appear in one chunk and a 0.2s duration in another, consistent with the CSS tokens; no spring stiffness or damping literals were found. No source maps were referenced by the chunks. Four short webm clips are referenced in the markup for the how-it-works and analytics panels; there are no video elements in the served HTML itself, so the clips mount client-side — in this build they are labelled placeholder panels as specified.

## Responsive

- Breakpoints measured in the landing CSS: max-width 1023px and max-width 767px.
- At or below 767px: hero copy panel width `min(330px, 100% - 24px)`, height 330px, gap 16px, padding 24px 20px, top offset 55px, centred with translateX(-50%); hero heading 42px; hero paragraph 14px. The CDP mobile pass at 390 by 844 confirmed a 42px heading and no horizontal overflow.
- The showcase variant stacks: copy panel loses its right border, gains a bottom border, padding 32px 20px.
- Three-column and five-card sections stack to one column; the logo marquee keeps scrolling; the footer columns wrap to two, then one.
- Keep the 55px life-grid cell size on mobile; the grid simply shows fewer cells. The info popover width `min(520px, 100vw - 32px)` already fits small screens.

## What does not exist

- No rounded corners anywhere; no drop shadows as a design device; no gradients except the life-grid lines, the popover fade, and cell edge highlights.
- No pricing table on this page, no sign-up form, no email input, no cookie banner observed in the served markup, no chat widget, no modal other than the hero info popover.
- No parallax, no smooth-scroll library, no page-transition animation beyond the 400ms spinner, no cursor follower.
- No photographs of people, and no real customer logos — wordmarks only, fictional here.
- Anything behind sign-in (the dashboard, the demo booking flow, the download) was not observed and must not be invented; those buttons are inert links to `https://swarmforge.example/...` placeholders.
- The exact cycling timer of the hero life-grid and the internal sequencing of the swarm vignette were not measured; implement a calm cycle (a few cells changing every second or so) without claiming it matches a measured interval.

## Build

Build one static page: semantic header, main with the sections in order (hero, logo strip, how it works, integrations, analytics, sandboxed environments, customers, FAQ, closing call to action), and footer. Use CSS custom properties for the palette and tokens in §1. Implement the scroll reveal with CSS scroll-driven animations (`animation-timeline: view()`) guarded by `@supports` and by the no-preference media query, with a plain visible fallback where unsupported — text must never be invisible without the timeline. Implement the life-grid with a small script that toggles entering/exiting classes on cells, honouring the Pause control and reduced motion. Implement the FAQ accordion and info popover with button elements, `aria-expanded`, and the measured timings. A free alternative stack, if a framework is wanted, is plain HTML/CSS/JS as described; no animation library is needed because the reference itself uses none — if one is preferred, the Motion library's scroll-linked animations can reproduce the reveal, but the CSS view-timeline approach is closer to the measured original.

## Verify

- Header fence present, title fictional and unique, siteType from the official list, tags on one line, five or fewer.
- No occurrence of the reference brand root anywhere outside the sourceUrl line, including as a generic English word; search the file case-insensitively to confirm zero hits.
- No currency symbols or codes; every amount written in words.
- Palette hex values present in §1; every §8A row carries a source label; CDP outcome stated explicitly in the Rules section.
- Square corners throughout; placeholder panels labelled; no person photos; links use the fictional example domain.
- Reduced-motion behaviour matches the five measured reduce rules; mobile heading 42px with no horizontal overflow at 390px width.
- File length between eighteen thousand and thirty-five thousand characters; at least three headings; English only.
