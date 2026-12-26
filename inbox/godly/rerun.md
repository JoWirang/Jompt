---
title: Replayfield — Robotics Data Foundations
sourceUrl: https://rerun.io/
siteType: Tech & SaaS
author: agot
tags: robotics data, developer tools, dark interface, data visualisation, marquee
---

# Replayfield — Robotics Data Foundations

## Role

You are a senior front-end engineer and product designer building a single-page marketing site for a fictional robotics-data company. You work from measured values only: every colour, size, duration, delay, stagger, and easing in this specification is given in exact units, and you reproduce those values rather than approximating them with generic defaults. Where a behaviour is labelled as measured in a rendered browser capture, treat it as observed fact. Where a behaviour is labelled as measured in stylesheet code or script code but not triggered during capture, implement it exactly as written and keep the honest label in your own notes; do not claim you saw it run.

## Goal

Build one long, dark, engineering-led homepage for Replayfield, a fictional foundation for robotics data. The page must explain, in order, that one shared data model carries a team from the first recording to a deployed policy: an open-source toolkit for logging, querying, visualising, and training, plus a database that indexes recordings in the customer's own cloud storage. The visitor should leave understanding three things: the toolkit is open and inspectable, the database scales with the fleet, and many independent robotics projects already build on the same foundation. The primary actions are starting with the toolkit and booking a demo; a secondary action opens the toolkit in the browser. The tone is precise, quiet, and technical, with monospace labels, thin rules, small status chips, and animated data-visual panels doing the persuading instead of stock photography.

## Rules

- Fictionalise everything. Replayfield, its toolkit, its database, every project name, every person, every company, and every quotation in this specification are invented. Do not introduce any real brand, person, place, product, price, or copied sentence anywhere, including asset file names, alt text, code comments, and metadata.
- Use labelled placeholders for all moving imagery. The reference composition contains many short robot clips; in this build each clip is a labelled placeholder panel with a caption describing the intended footage, never a hot-linked file and never a photograph of a person.
- Keep the page dark. The surface is near-black, text is white and grey, and colour appears only as small functional accents for logging, querying, training, and visualisation states.
- Motion is measured, not decorative guesswork. Use the exact durations, delays, staggers, and easings in the motion table. Source labels follow the trust order rendered capture first, then stylesheet measurement, then script literals.
- Respect reduced motion everywhere. Every animation and transition in the table has a reduced-motion fallback that lands the element in its final state with no travel, no drift, and no blinking.
- No currency symbols and no prices. If a quantity must be mentioned, write it in words.
- The contact address shown in the footer is hello@replayfield.example, placed mid-sentence so it never ends a sentence.
- Build semantic, keyboard-reachable markup: a skip link first, one h1, landmarks for header, main, and footer, visible focus rings, and buttons that are real buttons.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet custom properties, hex with hash:

- Page surface: #000000. Card surface: #0a0a0a. Raised surface: #111111. Inverse surface: #ffffff. Overlay scrim: #00000080.
- Primary text on dark: #ffffff. Subtle text: #d9d9d9. Muted text: #999999. Disabled text: #555555. Hairline grey: #252525, with a second hairline step at #161616.
- Ink for light panels: #171616. Paper for light panels: #f1efeb. Light card: #fafafa. Light raised: #f4f4f4. Light muted text: #666666. Light disabled text: #a3a3a3.
- Functional accents, one per capability: logging green #86d9a6, query blue #186add, training yellow #f6da75, visualisation red #d72f21, neutral sky #9bbfd3. A soft coral #ff6b5e and a soft violet #c4a4fe appear sparingly in small marks.
- Hover wash on dark: #ffffff14. Hover wash on light: #0000000f. Focus and selection states reuse the accent of the nearest capability rather than inventing a new hue.

Type, measured from stylesheet custom properties:

- Sans stack: a geometric-humanist sans, falling back to system sans. Mono stack: a matching mono, then system mono. In a free build, substitute any open-licensed grotesque sans and matching mono and keep every size and weight below unchanged.
- Display heading: clamp from 44px to 71px, weight 450, line-height 1.1, letter-spacing -0.0125em. The h1 uses the same scale family; at a 390px-wide phone viewport the rendered h1 measured 34.205px, so the clamp must reach roughly 34px at that width with no horizontal overflow.
- Section heading h3: clamp from 34px to 48px, weight 450, line-height 1.1. Card heading h4: clamp from 24px to 29px. Small heading h5: clamp from 20px to 22px.
- Lede paragraph: clamp from 17px to 20px, weight 375, line-height 1.45, letter-spacing -0.01em, muted colour.
- Body: 15px, weight 400, line-height 1.5. Small text: 14px. Caption: 13px. Code and mono labels: 13px. Eyebrow labels: 11px, weight 500, uppercase, letter-spacing 0.08em, mono.
- Tight leading token 1.25 and snug token 1.375 are reserved for dense panel labels. Display leading token is 1.0 for stacked numerals only.

Spacing and shape: an 4px base unit drives padding and gaps. Panels use 1px hairline borders in #252525 on dark, small radii in the 6px to 10px range, and flat fills; shadows are almost absent except a soft accent glow behind highlighted data marks. Content column is centred with generous side gutters on desktop and 20px gutters on phones. Sections are separated by full-width hairline dividers, not by colour bands, except one light paper section near the end if needed for contrast; keep the overall impression black.

## §2 Header and navigation

A slim fixed-feeling header sits at the top on the black surface with a bottom hairline. Left: a small square logo mark built from four accent ticks and the wordmark Replayfield in 15px medium sans. Centre-left navigation, 14px muted text turning white on hover: Product, Developers, Community, Company, Blog. Product and Developers open dropdown panels; the Product panel lists two entries with one-line descriptions, the toolkit for working with robotics data and the database for robotics data at scale, plus four sub-entries named Logging and Chunk Processing, Query, Training Dataloader, and Visualisation. The Developers panel lists Documentation, Guides, Reference, Changelog, and Roadmap with short descriptions. Right side: a search affordance labelled Search with a slash key hint and an escape hint inside its overlay, a quiet text link Try in browser, and a solid white pill button Get started with black text. The search overlay opens as a centred panel with the prompt Start typing to search the docs, a Navigate hint, and an Open hint; it is a labelled placeholder interaction, fully keyboard dismissible. On phones the centre navigation collapses behind a menu button; the wordmark, search icon, and Get started pill remain. A skip-to-content link is the first focusable element and appears on focus.

## §3 Hero

The hero is a two-part composition. Top: an eyebrow chip in mono uppercase reading Robotics-native data foundation, then the h1 Build on robotics-native foundations across two lines, then a lede paragraph: the database and toolkit are built from the ground up for robotics data, so a team can build tools, manage and analyse data, and train models on one common foundation that scales from research to production. Two actions follow: a white pill Get started and an outlined pill Book a demo. Below the copy sits a wide animated data-visual panel, roughly 808px wide and 640px tall on desktop, framed by a hairline, showing a fictional viewer: a left tree of entities, lanes of timestamped marks, a playhead, small labelled chips that ask and answer queries, and rows that land one after another. This panel is built from divs, SVG ticks, and mono labels; it is not a screenshot and not a video. Character-by-character appearance is used on one short mono status line inside the panel. Under the panel, two teaser cards sit side by side: Scaling with the database, and Building with the toolkit, each with a one-line description and an arrow link. The hero background stays flat black; no gradient wash, no glow blob.

## §4 Clip strip

Directly under the hero, a full-width strip of labelled clip placeholders drifts sideways continuously. Each placeholder is a 16:9 panel with a caption such as Placeholder clip: gripper lifting a tote, Placeholder clip: quadruped crossing a yard, Placeholder clip: warehouse arm sorting parcels, and Placeholder clip: delivery robot at a kerb. Nine clips are visible in the loop, each offset by a negative delay in 10000ms steps so the strip is already mid-motion on load, and the whole track repeats over 90000ms linear. Edge fade masks soften both ends of the strip. Pausing on hover or focus is required, and reduced motion stops the drift entirely, showing a static row that can be scrolled horizontally.

## §5 Toolkit and database sections

Two large sections follow, each with an eyebrow, an h2, a lede, two actions, and an animated visual panel on the opposite side. First, Build with the toolkit: open-source toolkits for logging, querying, visualising, and training on robotics data, with one data model taking the team from the first recording to a deployed policy; actions Get started and Explore the toolkit. Its visual shows episode rows arriving with a 45ms stagger, a highlighted code chip, and lane marks changing colour as the playhead passes. Second, Scale with the database: a database built for robotics data that indexes recordings in the customer's own cloud storage and serves every step of the robot learning loop through the toolkit; actions Book a demo and Explore the database. Its visual shows a query window sliding across labelled lanes, a fetch path drawing downward, and answer chips appearing. Accent colours follow capability: green for logging, blue for query, yellow for training, red for visualisation, sky for neutral marks. Each panel keeps mono labels at 13px, chips padded 5px by 8px, and hairline lane separators.

## §6 Project marquee and project grid

A section headed The toolkit in action explains that the toolkit is open source and that teams across physical AI build it into their own projects. Above the grid, a marquee track of project wordmarks drifts over 105000ms linear, translating to negative one third of its width before looping, with fade masks of 20px at the start edge and 72px at the end edge; focusing inside the marquee stops the animation. The grid itself lists fifteen fictional projects, each as a card with a mono repository-style name, a one-sentence description of how it uses the foundation, and an external-link arrow. Invented examples in the same spirit: northloop/fieldarm for a teleoperated arm that shows dataset episodes live, glasshouse/seedbot for a greenhouse rover keeping every run as a recording, harbourline/dockscan for a port scanner with a viewer for its captures, and twelve more in the same pattern covering humanoids, drones, reconstruction, simulation, headsets, inspection, and deterministic replay. No real organisation, repository, or product name may appear. Cards use the card surface #0a0a0a, hairline borders, and hover wash #ffffff14.

## §7 Testimonials, call to action, newsletter, footer

A scaling section repeats the database heading with actions Book a demo and Documentation, followed by a testimonial carousel of five invented quotations from invented robotics leads. Each quote is two to four sentences about choosing purpose-built infrastructure, keeping data in their own cloud, reviewing robot data and training on it directly, and turning deployments into training data across many sites. Names and roles are fictional, for example a co-founder and chief technology officer at a warehouse-robotics company, a senior robotics software engineer at a logistics company, and a founder at a fleet-operations company. Carousel controls are previous and next arrow buttons plus position dots; slides cross-fade with the measured opacity timing in the table. Next, a Start building call to action: install the open-source toolkit, log a first recording, explore it in the viewer, and add the database when data outgrows one machine, with Get started and Book a demo actions and one wide labelled placeholder clip of a delivery robot. Then a newsletter block headed Sign up for updates, explaining release notes by email when a new version ships, with an email field, a Subscribe button, and a hidden honeypot field labelled Fax that must stay visually hidden and out of the tab order. The footer has four link columns headed Product, Developers, Community, and Company, a one-line summary Open-source toolkits and a database for robotics data, the contact sentence Write to hello@replayfield.example for press and partnership notes, and a copyright line with the fictional company name and the current year written in words if a year is needed.

## §8A Motion Table

Trust order: CDP means measured in a rendered browser capture during load and scrolling; CSS means measured in stylesheet code but not triggered during capture; JS means a script literal found by searching the bundles. The capture recorded fifty-three animation events, of which forty-four had a duration above zero and are genuine page motion; nine zero-duration colour and shadow transitions are excluded as artefacts. Library column: the reference behaviour is plain CSS keyframes and transitions with IntersectionObserver-style reveal triggers; the free alternative is the same plain CSS plus a small IntersectionObserver helper, with no animation library required. Reduced motion for every row: remove the animation or transition, place the element in its final state immediately, stop all infinite drift, and keep content fully readable.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alt | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Load and scroll into view | Mono status characters in hero panel | Opacity 0 to 1, per character | 320ms, delay 0ms, six characters observed | CSS ease-out; capture reported linear | Plays once when panel enters | CSS keyframes; free alt same | Show all characters at once | CDP |
| 2 | Scroll into view | Episode and query rows | Opacity 0 and translateY 5px to opacity 1 and translateY 0 | 420ms, stagger 45ms per row, delays 0ms, 45ms, 90ms, 135ms, 180ms, 225ms, 270ms observed | cubic-bezier(0.16, 1, 0.3, 1); capture reported linear | Once per section entry | CSS keyframes; free alt same | Rows visible, no rise | CDP |
| 3 | Scroll into view | Highlighted code chip | Opacity 0 and translateY 4px to opacity 1 and translateY 0 | 420ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Once | CSS keyframes; free alt same | Chip visible immediately | CDP |
| 4 | Scroll into view | Ask chips in query visual | Opacity 0 and translateY 4px to final | 420ms, delay 0ms, three observed | cubic-bezier(0.16, 1, 0.3, 1) | Once | CSS keyframes; free alt same | Chips visible immediately | CDP |
| 5 | Scroll into view | Hit marks in query visual | Opacity 0 to 1 | 420ms, delay 0ms, three observed | ease | Once | CSS keyframes; free alt same | Marks visible immediately | CDP |
| 6 | Scroll into view | Fetch path marker | Top at bottom of lane and opacity 0, to opacity 1 by fifteen percent, held to eighty-five percent, then top 0 and opacity 0 | 1500ms, delay 500ms | cubic-bezier(0.16, 1, 0.3, 1) | Once | CSS keyframes; free alt same | Static marker at top, opacity 1 | CDP |
| 7 | Continuous | Clip strip placeholders | TranslateX from ring offset to negative one step, looping | 90000ms, negative delays in 10000ms steps from 0ms to -80000ms, nine clips | linear | Independent of scroll; pause on hover and focus | CSS keyframes; free alt same | No drift; static scrollable row | CDP |
| 8 | Continuous | Project marquee track | TranslateX 0 to -33.3333 percent, looping | 105000ms, delay 0ms | linear | Independent of scroll; stops when focus is inside | CSS keyframes; free alt same | No drift; static wrapped list | CDP |
| 9 | State change in visual | Lane marks | Background colour and box-shadow change | 150ms, delay 0ms | ease | Follows playhead state | CSS transition; free alt same | Instant colour change | CDP |
| 10 | State change in visual | Visual bar | Background colour and box-shadow change | 200ms, delay 0ms | ease | Follows selection state | CSS transition; free alt same | Instant change | CDP |
| 11 | Slide change | Testimonial or scene panel | Opacity cross-fade | 200ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Manual controls only | CSS transition; free alt same | Instant swap | CDP |
| 12 | Hover and focus | Guide line in query visual | Left and top move to hovered lane | 700ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition; free alt same | Guide jumps instantly | CSS, not triggered in capture |
| 13 | State change | Query window frame | Left and width resize across lanes | 700ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition; free alt same | Instant resize | CSS, not triggered in capture |
| 14 | State change | Cursor glide marker | Left moves along timeline | 700ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | None | CSS transition; free alt same | Instant move | CSS, not triggered in capture |
| 15 | Scroll into view | Section reveal wrapper | Opacity 0 and translate 0 20px to final | 420ms class timing, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Once at entry | CSS plus IntersectionObserver; free alt same | Visible with no travel | CSS, not triggered in capture |
| 16 | Loading state inside panel | Small spinner | Rotate 0 to 360 degrees, looping | 800ms, delay 0ms | linear | None | CSS keyframes; free alt same | Static ring with text label | CSS, not triggered in capture |
| 17 | Idle inside panel | Text caret | Opacity blink to 0 | 1000ms, delay 0ms, steps(2, jump-none) | steps | None | CSS keyframes; free alt same | Steady caret | CSS, not triggered in capture |
| 18 | Dialog open | Search and form dialogs | Opacity 0 to 1, scale 0.95 to 1 on the growing variant | 420ms class timing, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Locks page scroll while open | CSS keyframes; free alt same | Appear instantly | CSS, not triggered in capture |
| 19 | Hover | Buttons, links, cards | Background, colour, and shadow washes | 150ms fast token, 200ms base token, 420ms slow token | ease, with ease-out on the slow token | None | CSS transition; free alt same | Instant state change | CSS |
| 20 | Scripted timeline | Viewer playhead model | Time advances across a thirty-second recording model | Duration literal thirty in script units, delay 0 | Not stated in script | Driven by panel state, not page scroll | Script state; free alt requestAnimationFrame | Show final frame | JS literal only |

Timing tokens measured in the stylesheet and used above: fast 150ms, base 200ms, slow 420ms, shared ease-out cubic-bezier(0.16, 1, 0.3, 1). Additional measured stylesheet times that belong to inner panel details include 45ms stagger steps, 70ms, 110ms, 120ms, 160ms, 320ms, 360ms, 500ms, 600ms, 700ms, 800ms, 1000ms, 1100ms, and 1500ms; reuse these steps for any extra micro-interaction instead of inventing new durations. Twenty reduced-motion blocks were measured in the stylesheet, so the fallback is systematic, not per-component improvisation.

## Responsive

Desktop first at a 1920px by 1000px capture viewport, then fluid down. The hero panel caps near 808px wide and 640px tall, growing to a 760px canvas height on taller layouts; teaser cards and the two capability sections use two columns that stack below roughly 900px. The project grid goes from three columns to two to one. At a 390px by 844px phone viewport the rendered page measured an h1 of 34.205px, a scroll width equal to the inner width with no horizontal overflow, and a total body height near 7264px; match that behaviour: no sideways scrolling, marquee and clip strip clipped by their containers, header reduced to wordmark, search, menu, and one pill, footer columns stacked two by two then one by one. Mono labels may truncate with ellipsis inside panels but body copy never truncates. Touch targets are at least 44px tall.

## What does not exist

No pricing table, no price of any kind, no checkout, no login form, no account dashboard, no blog article body, no documentation pages, no real video files, no photographs of people, no customer logo images beyond invented text wordmarks, no map, no chat widget, no cookie banner in this build, and no light-mode toggle. Dropdowns, the search overlay, the testimonial carousel, and the newsletter form are front-end placeholders with no network submission. The viewer panels are illustrative div-and-SVG constructions, not a working data viewer.

## Build

Build a single static page with semantic HTML, one stylesheet using the custom properties in section one, and a small script for dropdowns, search overlay, carousel, reveal-on-entry, and marquee pause on focus. Use plain CSS keyframes and transitions for all motion; no animation library is required, and the free alternative for every effect is the same plain CSS. Clip and project placeholders are labelled panels with captions and aspect-ratio boxes. Keep asset names fictional and generic, for example placeholder-clip-gripper.svg and panel-lanes.svg. Fonts: load open-licensed grotesque sans and mono substitutes, or self-host equivalents, keeping the measured sizes. The page must work with scripts disabled except for dropdowns, overlay, and carousel controls, which degrade to visible stacked content.

## Verify

Check the following before delivery. One: the header, hero, clip strip, two capability sections, project marquee and grid, testimonials, call to action, newsletter, and footer all appear in order with one h1. Two: palette values match the hex list exactly and accents are used only functionally. Three: at 390px wide there is no horizontal overflow and the h1 renders near 34px. Four: character appearance runs 320ms, rows land at 420ms with 45ms stagger, chips ask at 420ms, the fetch marker runs 1500ms after a 500ms delay, the clip strip loops at 90000ms with negative 10000ms-step delays, and the marquee loops at 105000ms, all with the easings in the table. Five: hover and focus pause both drifting tracks. Six: with reduced motion enabled, nothing drifts, blinks, rises, or fades, and every element rests in its final state. Seven: keyboard order is skip link, header, hero actions, sections in order, carousel controls, newsletter field and button, footer links, with a visible focus ring throughout and the honeypot field unreachable. Eight: search the finished files for any real brand, person, place, product, price, currency symbol, or copied sentence and confirm zero hits outside the source reference in the file header. Nine: confirm every moving-image area is a labelled placeholder with a caption and no external media file is loaded.
