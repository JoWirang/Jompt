---
title: Verdelume Studio — Web Design, Search and Small Useful Machines
sourceUrl: https://sublymedigital.com/
siteType: Agency & Studio
author: agot
tags: agency, dark green, audit tool, interactive sections, film quiz
---

# Verdelume Studio — Web Design, Search and Small Useful Machines

## Role

You are a senior front-end engineer building a dark, green, interaction-heavy agency homepage for Verdelume Studio, a fictional remote web design, search, and advertising studio. You reproduce the section order, copy structure, palette, type scale, interactive widgets, and measured motion in this specification. All clients, people, places, statistics, and tools named here are fictional; artwork and film clips become labelled placeholder boxes.

## Goal

Build one long homepage, about 12197px tall at 1920 by 1000px, that sells three services through demonstration rather than claims: a free website audit offered in the hero, an eight-stop anatomy of a website, three compounding service engagements, a featured film-picker machine with a playable quiz, six inline problem answers, a draggable portfolio viewer, testimonials, an eight-question FAQ, a daily briefing machine, and a bright green closing audit band. A full-screen menu, a behind-the-scenes toggle, and several modal flows sit above the page. The visitor should always have something to press, and every press should answer with measured motion.

## Rules

- One homepage only. Menu links may point to example addresses such as work@verdelume.example or same-page anchors; do not build the linked pages.
- Every photograph, mockup, and film clip is a labelled placeholder box with the label given here. The reference contains seven short film files for its machines; in the replica each is a placeholder panel labelled with its machine name and a play affordance, never an embedded real clip.
- No real brand, client, person, place, review platform, or analytics name appears anywhere. Ratings are described generically, for example "5.0 verified client rating".
- Motion values are measured. Keep the durations, delays, staggers, and easings in section 8A, labelled by source. The shared easing custom property resolves to three section variants, cubic-bezier(0.22, 0.8, 0.28, 1), cubic-bezier(0.22, 0.9, 0.28, 1), and cubic-bezier(0.22, 0.61, 0.36, 1); use the variant named in each row rather than one global value.
- Honesty caveat to preserve in implementation notes: this specification was assembled from fetched DOM, CSS, and JavaScript plus a headless rendered-motion capture with scroll, hover, and click interaction, not from a live manual browser session. Film placeholders replace real clips, and mobile behaviour is partly derived from media queries plus a 390 by 844px rendered check.
- Reduced motion is mandatory and extensive in the reference: dozens of reduced-motion rules remove transitions and transforms. Honour prefers-reduced-motion by disabling drift, marquee, pulse, and entrance translation while keeping every widget fully usable.
- Forms are demonstrative: submitting the audit, briefing, or quiz forms shows the in-page progress and promise states specified, and sends nothing anywhere.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet declarations and rendered computed styles:

- Deep ground: #060806, the dominant near-black green page background.
- Raised section ground: #121a11, alternating with the deep ground; a darker variant #040604 under testimonials; footer and overlay ground #0c110b.
- Primary text: #f8f7f1 for headings and #efede4 for body copy on dark grounds.
- Secondary text: #d2cfc2, and muted grey-green #9a9d95 for captions.
- Signal green: #9be067, the brand accent for subheadings, pulses, the closing band background, and interactive highlights. Supporting greens: #2f6410 for deep green text on light, #5c9a22 for mid green, #eef6d9, #f3f9e3, and #e3f58c for pale green tints.
- Warm accents: #f0bc55 and #f0a13a for amber highlights, and #422f4c, a muted plum used in one machine scene.
- Light panel: #f1f7fc for pale cards inside dark sections.
- Pure white #ffffff appears only inside placeholder artwork and small marks.

Type:

- Display face: Bricolage Grotesque, weights 500 and 700, for all headings. Section headings render at about 56px on desktop, weight 700, colour #f8f7f1, line height near 1.12, inside a 513px measure. Subheadings render at about 27px, weight 500, colour #9be067. Card headings render at about 33px, weight 700; service card headings at about 23px.
- Body face: Raleway, weights 400, 500, and 700, with system-ui fallback. Section body text renders at about 20px on desktop; the fluid scale uses clamp values such as clamp(20px, 4.4vh, 56px) for display sizes, so headings shrink smoothly with viewport height as well as width.
- Mono face: IBM Plex Mono, weights 400 and 500, for eyebrows, counters, stop numbers, form labels, and machine readouts, usually 12px to 14px uppercase with 0.08em letter spacing.
- Free alternatives: Bricolage Grotesque, Raleway, and IBM Plex Mono are all available from public font libraries; fallbacks are system-ui, sans-serif, and monospace respectively.

Layout constants:

- Desktop reference 1920 by 1000px, page height about 12197px. Mobile reference 390 by 844px, page height about 13914px, hero heading about 22px at that width.
- Content column starts near 266px to 333px from the left on desktop; three-column card rows use 365px cards with about 86px gutters, starting near 326px, 777px, and 1229px.
- Section heights on desktop: hero about 922px starting near 133px, anatomy about 688px, services about 914px, featured machine about 2314px, six answers about 1265px, portfolio about 1280px, testimonials about 1634px, FAQ about 1629px, closing band about 690px, footer about 316px.
- Breakpoints measured across the stylesheet include max-width 1100px, 1020px, 1000px, 940px, 900px, 899px, 860px, 760px, 700px, 640px, 620px, 600px, 560px, 520px, 420px, 400px, 380px, and 360px, plus hover-capable pointer queries. The important structural ones are 1020px, 900px, 700px, and 560px; keep those exact and use the smaller ones for type and padding trims.

## §2 Header, menu overlay, and behind-the-scenes toggle

A slim header sits above the hero with the studio wordmark, three service links (Web design and development, Search and AI visibility, Advertising and Beacons), then Portfolio, Explorables, Beacons, Journal, About, and Contact links, a "Behind the scenes" toggle switch showing On, an "Audit my site" button, and a Menu button. Header link colour transitions run 220ms and the dropdown panel for services opens with a 440ms transform and 200ms opacity, both cubic-bezier(0.22, 0.8, 0.28, 1), as measured in the rendered capture.

The Menu button opens a full-screen overlay on #0c110b containing the same service links, then seven numbered destinations, 01 Home through 07 Contact, each with a one-line description such as "The audit, the work, and how we think" and "A person replies the same day". Menu links enter with a 260ms transform and opacity transition staggered by 100ms steps, delays 200ms and 300ms observed in the capture. The overlay footer shows the fictional contact hello@verdelume.example and the line "Remote across two time zones, since 2016". A close control marked with a multiplication sign sits top-right.

The behind-the-scenes toggle is a small switch with a sliding puck; toggling it reveals annotation layers on sections, such as mono labels and measurement ticks. The puck transition is 500ms for the dock container and 600ms for the round green button, cubic-bezier(0.22, 0.8, 0.28, 1), rendered. Keep the toggle functional in the replica: annotations fade with the 340ms opacity and visibility transition measured on the floating button.

A floating dock appears after scrolling: a pill with a green circular button and a small note beginning "Psst", entering with the 500ms transform in the motion table. It must not cover form fields on mobile.

## §3 Hero and audit offer

The hero opens with a mono eyebrow, "Verdelume Studio, remote across two time zones, since 2016", a "5.0 verified client rating" chip, and the heading "Of all the studios in the world, you walked into ours." at about 56px inside a 474px measure starting near 296px from the left and 320px from the top. Body copy invites the visitor to look around at web design, search, advertising, AI visibility, and the studio machines, then offers the audit on the house: start with your own page, the studio reads it and emails what it finds, in minutes.

Below the copy sits the audit form: a field prefixed with "https://" and a placeholder like yoursite.example, a primary button, a secondary "Watch a sample run" link, and the reassurance line "Real data from the page you give us. No call, no pitch, no credit card." Submitting opens the audit modal flow in section 10. Beside or below the form, four service shortcut rows list Web design, Search and AI visibility, Beacons, and Explorables, each with an arrow and a one-line promise, separated by hairlines in rgba(248, 247, 241, 0.16). Shortcut rows shift their gap by a few pixels on hover with a 250ms transition.

A stats row closes the hero: "3 times organic traffic" for a fictional equipment client after a storefront rebuild, "35 percent bounce rate reduction" for a fictional telecom client, "15 regional expansion operations" for a fictional care provider, and "5.0 verified client rating" averaged across reviews. Numbers count or rise on entry using the rise animation in the motion table, 950ms with delays of 60ms, 150ms, and 240ms observed. A drifting background layer behind the hero translates upward over 54000ms linear infinite, and a small pip pulses with a 2600ms box-shadow ring in #9be067.

## §4 Anatomy of a website

Section heading "A website, taken apart." with the eyebrow "Anatomy of a website" and copy explaining eight areas of a working page, from the top-left brand asset to the post-submission delivery workflow. Eight numbered stops, 01 to 08, are presented as a row or grid of selectable markers; opening a stop shows its title and explanation, starting with "Stop 01, The logo: a logo is the first thing a site has to get right." Two buttons sit under the copy: "Inspect all stops" and "Launch with audio". The audio launch opens a full-screen scene with the same eight stops, a sound toggle, a fit control, and a consultation link; in the replica it is a modal panel with the eight stops listed and a labelled placeholder for the scene, since no real audio or film is included.

Stop markers and connecting lines animate on entry: stroke-dashoffset transitions of 1300ms with 150ms delay and 1500ms with no delay, cubic-bezier(0.22, 0.9, 0.28, 1), were rendered on the circular markers. A sweeping hand rotates over 14000ms linear infinite in the leader graphic. Keep the stops keyboard selectable with visible focus and aria-pressed states.

## §5 Three engagements that compound

Eyebrow line "All for one, and one for all." in display type, subheading "Three engagements that compound" in #9be067 at about 27px, and copy explaining that high-converting pages unlock search value while targeted traffic multiplies conversion revenue, and that each service stands on its own. Three cards follow, each 365px wide on desktop: 01 Web design and development, 02 Search and AI visibility, and 03 Advertising and Beacons. Each card has a short paragraph, a proof line naming a fictional client result, and a text link such as "Explore the logic", "Read full breakdown", or "View strategic path". Cards sit on the raised #121a11 ground with hairline borders; on hover the border colour and a small translate run 300ms to 350ms with cubic-bezier(0.22, 0.9, 0.28, 1), and card images settle their filter over 450ms, the single most frequent rendered transition in the capture with 56 events.

## §6 Featured machine: the film picker

The tallest section, about 2314px, presents one featured machine. Eyebrow "Play it again, friend." in display type, subheading "Featured Beacon", and the heading "Ask how someone wants to feel, not what they watched." at about 33px inside a 680px measure. Copy contrasts an ordinary form that asks what you watched last with this one that asks how you want to feel tonight. Two links follow: "Watch a sample run" and "Try the film picker". A film placeholder panel labelled "The film, about a minute, best with the sound on" sits in the section, with a poster strip that runs sideways over 46000ms linear infinite translating to -50 percent, and a science block citing fictional catalogue statistics: millions of titles to choose from, about ten minutes spent choosing, and a fifth of viewers giving up, attributed to a fictional 2023 viewing study.

Pressing "Try the film picker" opens the quiz modal: step one asks "What are you in the mood for?" with six mood cards (Make me feel something, Make me laugh, Keep me on the edge, Actually scare me, Take me somewhere else, Give me a love story), choose up to three, then a Next button. Later steps narrow the list, a loading state says "Picking your films. Popcorn on." with a 3400ms spinning ring at 5200ms and 900ms companion rotations measured in the stylesheet, and the final step, "That is your list sorted", asks for an email to send the list, with a promise popover explaining the address is never stored, shared, sold, or subscribed. The closing state, "Enjoy the night", offers "Build another list" and "Back to the page". Modal panels enter with the pop animation, 340ms, from opacity 0 and translateY 18px scale 0.985, easing cubic-bezier(0.22, 0.9, 0.28, 1) family.

## §7 Six core answers, delivered inline

Eyebrow "Follow the amber road.", subheading "Six core answers, delivered inline", and copy inviting the visitor to choose a question and read the answer in place. Six cards in two rows of three, each with a mono kicker (01 Web design through 06 Beacons), a 33px question such as "Do we fix the site we have, or start over?" and "How do we get named when people ask AI?", a short paragraph, and a link. Selecting a card opens an inline answer panel with a start-over control and a "Something else on your mind?" prompt. Answer body enters with a 340ms transform and opacity transition, cubic-bezier(0.22, 0.9, 0.28, 1), rendered once in the capture, and the active card marker widens over 300ms.

## §8 Portfolio viewer, testimonials, and FAQ

Portfolio: eyebrow "Not the usual suspects.", subheading "Six builds, every one of them live", copy naming fictional industries, and the instruction "Drag a site into the viewer, or tap it". Six numbered build names (fictional equipment, telecom, estate, data centre, law, and author clients) sit beside a viewer panel with a counter such as "01 of 05", a "Behind the build" note, and an "Open the live site" link to an example address. Dragging or tapping swaps the viewer image placeholder; figure borders and transforms transition 350ms and images 600ms, cubic-bezier(0.22, 0.9, 0.28, 1), rendered. A "See all twelve builds" link closes the section.

Testimonials: eyebrow "The beginning of a beautiful friendship.", subheading "What each of them said, unasked", on the darkest #040604 ground. Six quote cards with fictional names and roles, each highlighting one phrase in #9be067 such as "on time", "instantly", and "available around the clock". Cards reveal on scroll with the shared reveal transition, opacity 850ms cubic-bezier(0.22, 0.9, 0.28, 1) on the section heading wrapper, rendered six times.

FAQ: eyebrow "You can handle the truth.", subheading "Eight of them, in plain words", a free-text field inviting the visitor to ask in their own words or paste an address, and eight numbered questions with full answers, covering whether the audit is free, how it differs from a raw speed report, typical cost without naming figures, who does the work, what a Beacon is, and what a low score means. Answers are written for two readers, the visitor and search and AI systems, with a toggle between the two views. Previous and next controls page through answers with a counter such as "01 of six". Accordion height transitions run 260ms and marker opacity 220ms linear, rendered on the FAQ port element.

## §9 Daily briefing machine and closing band

A briefing panel offers "Today's briefing, built because you asked for it": one web address and one email address, a "Run both" button, a hidden honeypot field labelled "Leave this field empty", and the note "About half a minute. No email, nothing sent, nothing stored." The panel background carries a slow drift and a ping ring, 2600ms ease-out infinite with delays of 0ms, 650ms, 1300ms, and 1950ms across four rings, rendered.

The closing band flips to signal green #9be067 with dark #060806 text: eyebrow "Go ahead, make your day.", heading "One page, read in minutes", copy promising a clear technical review with zero sales pitch and full ownership of findings, an "Audit my site" button, and an "Email instead" link to hello@verdelume.example for direct mail. The footer on #0c110b lists the three services, seven page links, the years 2016 to 2026 with the studio name, the remote line, the behind-the-scenes toggle again, and four generic directory links labelled as review and professional profiles without real platform names.

## §10 Audit modal flow

Submitting any audit form opens a stepped modal. Step one asks "What's the website?" explaining that the audit runs against the live page, with a website address field and a Continue button. Step two asks "Where should we send it?" with first name, last name, and email fields and the promise popover. Step three shows "Audit in progress" with an instrument list: fetching page, largest contentful paint, total blocking time, cumulative layout shift, heading structure, meta description, and first-visitor clarity, each with a plain-English gloss, plus a preview of what lands in the inbox. Progress states use the measured machine animations: a 900ms fade-up with 500ms delay for the readout wrapper, underline draw and fire sequences at 1400ms, 2660ms, 2820ms, 3050ms, 3450ms, and 3710ms delays, and a blinking caret at 520ms. In the replica the sequence plays as a timed demonstration and ends with a note that no real audit was run and nothing was sent.

## §8A Motion Table

Sources are labelled per row. CDP rendered means observed in the headless capture at 1920 by 1000px with scroll, hover, and click interaction, 275 genuine events in total, excluding two autofill background-colour hacks of 9999s and 100000s which are not motion and are not counted. CSS measured means taken from stylesheet declarations after resolving custom properties; the shared easing property has the three variants named in the Rules. JS literal means a numeric constant in the inline scripts, which are hand-written with requestAnimationFrame and IntersectionObserver; no animation library was found.

| Row | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Card and image hover or reveal | Images, filter | Desaturated and dim to full colour | 450ms, delay 0ms | cubic-bezier(0.22, 0.9, 0.28, 1) | Reveal on entry, hover thereafter | Plain CSS transition; free alternative is the same CSS | Instant filter change | CDP rendered, 56 events |
| 2 | Hover on arrow links | Arrow pseudo-element, transform | translateX 0px to translateX 6px | 280ms, delay 0ms | cubic-bezier(0.22, 0.8, 0.28, 1) | Independent of scroll | Plain CSS; free alternative is the same CSS | No translation | CDP rendered, 14 events |
| 3 | Header link hover | Link colour | #efede4 to #9be067 | 220ms, delay 0ms | cubic-bezier(0.22, 0.8, 0.28, 1) | Independent of scroll | Plain CSS | Colour change only | CDP rendered, 12 events |
| 4 | Section entry | Layout blocks, transform | translateY 24px to translateY 0px | 900ms, delay 0ms | cubic-bezier(0.2, 0.7, 0.3, 1) | Once on entry via IntersectionObserver | Hand-written JS plus CSS; free alternative is IntersectionObserver with a class toggle | Blocks in place | CDP rendered, 10 events |
| 5 | Section heading entry | Heading wrapper, opacity | 0 to 1 | 850ms, delay 0ms | cubic-bezier(0.22, 0.9, 0.28, 1) | Once on entry | CSS transition; free alternative is the same | Visible immediately | CDP rendered, 6 events |
| 6 | Anatomy entry | Circular markers, stroke-dashoffset | Full offset to 0 | 1300ms delay 150ms, and 1500ms delay 0ms | cubic-bezier(0.22, 0.9, 0.28, 1) | Once on entry | CSS transition on SVG; free alternative is the same | Markers fully drawn | CDP rendered, 8 events |
| 7 | Services dropdown hover | Dropdown panel, transform and opacity | translateY 8px opacity 0 to translateY 0px opacity 1 | Transform 440ms, opacity 200ms, delay 0ms | cubic-bezier(0.22, 0.8, 0.28, 1) | Independent of scroll | Plain CSS | Panel appears without movement | CDP rendered |
| 8 | Menu open | Menu links, transform and opacity | translateY 16px opacity 0 to rest | 260ms, stagger 100ms, delays 200ms and 300ms observed | cubic-bezier(0.22, 0.8, 0.28, 1) | Overlay, scroll locked | CSS transitions with per-link delay; free alternative is the same | Links visible immediately | CDP rendered |
| 9 | Scroll past hero | Floating dock, transform; green button, transform | translateY 24px to 0px; button scale pulse | Dock 500ms, button 600ms, delay 0ms | cubic-bezier(0.22, 0.8, 0.28, 1) | Appears after scroll threshold | CSS class toggle; free alternative is the same | Dock appears without travel | CDP rendered |
| 10 | Page load | Hero background drift, transform | translateY 0 to translateY -50 percent, looping | 54000ms linear infinite; a 68000ms reverse variant is declared | linear | Continuous | CSS keyframes; free alternative is the same | Static background | CDP rendered and CSS measured |
| 11 | Page load | Status pip, box-shadow ring | Ring 0px to 14px fading | 2600ms, delay 0ms, infinite; 1800ms variant declared | ease-out family as declared | Continuous | CSS keyframes | Static pip | CDP rendered |
| 12 | Hero entry | Stat figures, transform rise | translateY 16px to 0px | 950ms, delays 60ms, 150ms, 240ms | Shared easing variant cubic-bezier(0.22, 0.9, 0.28, 1) | Once on entry | CSS keyframes with delays; free alternative is WAAPI | Figures in place | CDP rendered |
| 13 | Machine section idle | Poster strip, transform | translateX 0 to translateX -50 percent, looping | 46000ms linear infinite | linear | Continuous while section exists | CSS keyframes | Static strip | CDP rendered |
| 14 | Anatomy idle | Leader sweep, transform rotate | 0deg to 360deg, looping | 14000ms linear infinite | linear | Continuous | CSS keyframes on SVG group | Static sweep | CDP rendered |
| 15 | Briefing panel idle | Ping rings, transform scale and opacity | scale 0.4 opacity 0.8 to scale 1.25 opacity 0 | 2600ms ease-out infinite, delays 0ms, 650ms, 1300ms, 1950ms | ease-out | Continuous | CSS keyframes | No rings | CDP rendered |
| 16 | Modal open | Modal panel, opacity and transform | opacity 0, translateY 18px, scale 0.985 to rest | 340ms, delay 0ms | cubic-bezier(0.22, 0.9, 0.28, 1) family | Overlay | CSS keyframes; free alternative is WAAPI | Panel appears in place | CSS measured |
| 17 | Audit progress | Readout wrapper and underline sequence | Fade-up, then draw, fire, rest states | Wrapper 900ms delay 500ms; sequence delays 1400ms, 2660ms, 2820ms, 3050ms, 3450ms, 3710ms; caret blink 520ms | linear as rendered for the sequence | Modal only | CSS keyframes; free alternative is a timed class sequence | Show final state immediately | CDP rendered |
| 18 | Quiz loading | Spinner rings, transform rotate | 0deg to 360deg | 3400ms and 5200ms reverse, 900ms companion, linear infinite | linear | Modal only | CSS keyframes | Static ring with text status | CSS measured |
| 19 | Card hover | Card border colour and transform | Hairline to #9be067, translateY -4px | 300ms to 350ms, delay 0ms | cubic-bezier(0.22, 0.9, 0.28, 1) | Independent of scroll | Plain CSS | Border change only | CDP rendered |
| 20 | Declared general system | Buttons and links, colour, background, border | State to state | 200ms, 220ms, 250ms, and 300ms are the most common declared durations, with 450ms, 500ms, 600ms, and 900ms for larger moves | Shared easing variants plus cubic-bezier(0.2, 0.7, 0.2, 1) and cubic-bezier(0.33, 0.08, 0.2, 1) | Mixed | Plain CSS; no library | Instant state changes per the reduced-motion rules | CSS measured |
| 21 | Script-driven counters and reveals | Numeric counters and canvas scenes | Start value to end value | JS duration literals 200ms, 260ms, 300ms, 420ms, 520ms, and 1100ms, one 60ms delay literal | Hand-written easing in requestAnimationFrame | Entry triggered | Hand-written JS; free alternative is the same approach | Final values immediately | JS literal |

Rendered versus declared: rendered easings match the declared shared-easing variants, with the header family resolving to cubic-bezier(0.22, 0.8, 0.28, 1) and section families to cubic-bezier(0.22, 0.9, 0.28, 1). Selector presence was checked on markup with style and script stripped: most motion selectors are present, while a minority belong to modal and machine states that only exist after interaction; those rows are labelled CSS measured or JS literal unless the movement was rendered in the capture.

## Responsive

- At 1020px and below, three-column card rows become one column, the content offset collapses to 24px side padding, and the portfolio viewer stacks above its list.
- At 900px and below, header service links hide behind the Menu button, the audit form stacks, and section headings use the fluid clamp scale.
- At 700px and below, anatomy stops become a two-column grid, stats become two columns, and the floating dock shrinks to the green button alone.
- At 560px and below, type trims apply, the hero heading approaches 22px at 390px width, page height grows to about 13914px, and modal panels become full-screen sheets with 20px padding.
- Hover-only effects are gated behind hover-capable pointer queries; on touch, cards and links respond on tap with the same colour states and no translation.
- No horizontal scrolling at 390px; the poster strip and drift layers are clipped by their sections.

## What does not exist

No real audit backend, no email sending, no account or login, no pricing table, no checkout, no blog index or article pages, no portfolio detail pages, no real film playback, no audio playback, no map, no chat widget, no cookie banner in the replica, and no third-party embeds. The behind-the-scenes annotations are decorative labels, not an editor. If a component is not named here, do not build it.

## Build

Build one static page with semantic sections in the order specified, CSS custom properties for the palette and the three easing variants, and hand-written JavaScript using IntersectionObserver for entry reveals and requestAnimationFrame for counters, matching the reference approach; no animation library is needed and none should be added. Modals are dialog elements or equivalent focus-trapped panels with Escape to close and focus returned to the opener. The menu overlay locks body scroll while open. Forms prevent default submission and drive the specified demonstration states. Placeholder boxes carry visible labels and preserve aspect ratios with CSS aspect-ratio. Keep the two autofill background-colour hacks out of the replica; they are not motion.

## Verify

- Page height about 12197px at 1920 by 1000px and about 13914px at 390 by 844px, hero heading about 56px desktop and about 22px mobile.
- Section order and grounds alternate #060806 and #121a11, testimonials on #040604, closing band #9be067 with dark text, footer #0c110b.
- Image filter transitions run 450ms, header links 220ms, dropdown 440ms and 200ms, menu links 260ms staggered, dock 500ms, drift 54000ms linear, poster strip 46000ms linear, ping rings 2600ms with the four stated delays.
- Menu, audit modal, film quiz, inline answers, portfolio viewer, FAQ paging, and briefing form all operate by keyboard and pointer, and none of them sends data anywhere.
- With prefers-reduced-motion enabled, drift, marquee, pulse, and entrance translation stop, and every widget still completes its flow.
- All names, clients, and links are fictional, with example addresses only, and every film or photo is a labelled placeholder.
