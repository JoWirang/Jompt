---
title: Nightshift Workflow Studio
sourceUrl: https://tbdstudio.framer.ai/
siteType: Agency & Studio
author: tole
tags: workflow-studio, dark-agency, case-studies, grain-texture, lead-form
---

# Nightshift Workflow Studio

## Role

You are a front-end developer building a two-view marketing site for Nightshift, a fictional workflow studio that designs automated systems for small operations teams. The first view is a long dark homepage: a top navigation bar, a very large left-aligned hero headline over a black grainy ground, a portrait card tucked into the hero's bottom-right corner, then stacked sections for what the studio does, selected work, services, why clients stay, client words, a pre-call FAQ, a call-to-action, a wide project form, and a footer. The second view is a case-studies index in the same black styling, reached from the navigation, with its own headline, a search box, filter pills, a large repeat-client statistic with a small bar chart, six case cards, the same FAQ, the same call-to-action, and the same form. Add nothing beyond this specification: no blog index, no pricing page, no team grid, no newsletter block, and no chat widget.

## Goal

One self-contained page that feels like a quiet control room at 2 a.m.: near-black textured ground, white type, one pale lime highlight word in the headline, rounded black-and-white imagery carried by labelled placeholder panels, and motion that is measured rather than decorative. Headline lines rise and fade in on load, sections reveal as they scroll into view with staggered delays, cards settle from a slight scale, a fine film grain shimmers continuously over the whole page, and links answer the pointer with a short springy nudge on desktop. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional studio name, person, project names, prices, and copy written in this prompt.
- Keep the palette to the two measured accent colours in the palette section plus black, near-black, and white described in words; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a counting animation for the statistic, a hover change for the hero call button beyond the measured link behaviour, or a timing for the search box and filter pills.
- Respect reduced-motion preferences: when reduced motion is requested, show every section settled and sharp at once, stop the grain, and switch views instantly.
- All links point to in-page anchors, switch between the two views, or use addresses ending in .example. The contact address is hello@nightshift-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: black-and-white portrait of the studio's workflow designer".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The project form is presentational: fields render, nothing is entered, validated, or submitted, and the send button is inert.

# Replica Specification

## §1 Palette and type

Measured accent colours, and only these two hex values:

- Pale lime #c7ff97: the highlighted word in the hero headline, the small square button beside the hero call button, and sparing accent marks such as the availability note.
- Orange-red #ff4500: a rare hot accent, used at most for one small marker; most of the page never shows it.

Everything else is described in words and mixed from black and white at partial opacity: a black to near-black page ground with a fine animated grain over it, white primary text, white at reduced opacity for secondary text and hairline dividers, white pill buttons with black text, and an outlined pill for the contact action. Photography is black-and-white, with a single red-flower image among the case cards; that red is photographic and is carried by the placeholder label, never by a new hex value.

Typography by character only, never by name. Headlines use a large condensed grotesque-style sans, tight and left-aligned, with the hero headline set very large across several lines. Body copy and navigation use a smaller plain sans. Labels, nav links, card metadata, and form field names are small uppercase with calm tracking. A monospace character appears only in small technical labels. Corners are generously rounded on cards and image panels, and fully rounded on pill buttons and filter pills.

## Header

A top navigation bar sits over the black ground. At the left, the wordmark "nightshift®" with "WORKFLOW STUDIO" set small beside or beneath it. Across the bar, uppercase links in order: "HOME", "ABOUT", "CASE STUDIES", "BLOGS", "404". At the right, an outlined pill button "CONTACT US" and a plain "MENU" label. "CASE STUDIES" switches to the case-studies view and "HOME" switches back; "ABOUT", "BLOGS", "404", "CONTACT US", and "MENU" are inert and lead nowhere. Nav link colour eases at the measured 250 ms timing on hover or focus. On desktop, hovering links also fires the short 400 ms spring described in the motion table; on touch screens that behaviour simply does not occur.

## Hero

The hero fills the first screen on the black grainy ground. A very large left-aligned headline reads "Building systems that run while you sleep." with the word "systems" highlighted in pale lime. Beneath it, a short paragraph: "nightshift® is a Workflow Studio. We design automated systems for busy operations teams, taking repetitive tasks off human hands and letting them run quietly overnight." Below the paragraph sit two controls: a white pill button "Book a call" and a small pale-lime square button with no label. Both are inert. In the bottom-right corner sits a portrait card: a labelled placeholder panel for a black-and-white portrait, captioned "Mara Ellison / Workflow Designer", with two small floating badges reading "Studio Template from $149" and "Made with care" as plain text. On load the headline lines rise from about 90 px below their resting line while fading in, the portrait card rises about 40 px while fading in after a long delay, and the grain is already shimmering; exact per-line mapping is given in the motion table. The page must still read correctly if the entrance is skipped entirely.

## What we do

A section headed "What we do" with a large labelled placeholder panel for a black-and-white photograph of a person reading printed reports at a desk. A small availability note reads "2 build slots open / Booking for Q3". The panel and note reveal on scroll with the staggered fade-and-rise pattern from the motion table; no further copy belongs in this section.

## Selected Work

A section headed "Selected Work" with a "View All Works" link at the side, inert. Below it, a two-column grid of six case-study cards with rounded-corner placeholder panels — five black-and-white, one carrying a single red flower described in its label. Each card shows a project name and the same metadata line "2026 · 3 WEEK BUILD · LIVE". The six fictional projects, in order: "Ledgerly.", "Routewise.", "Harborbank.", "Circadia.", "Fieldmark.", "Commonpool." Cards reveal on scroll, settling from a slight scale of about 0.9 while fading in; hovering a card on desktop fires the measured link spring, and no card opens a detail page in this build.

## Services

A section headed "Services" with service cards in a three-column arrangement on wide screens. Four cards, in order: "Automation Strategy", "Support Chatbots", "Workflow Automation", "Data & Reporting". Each card is a quiet dark panel with its title and room for a short line; no prices, no feature lists, and no icons beyond a simple mark are specified. Cards reveal with the same staggered scroll pattern as the work grid.

## Why clients choose the studio

A section headed "Why Clients Choose nightshift®" carrying one large statement: "We don't sell dashboards. We sell hours back." The statement lines reveal with the long 900 ms fade at staggered delays recorded in the motion table. Nothing else stands in this section: no logos, no numbers row, no comparison table.

## What our clients say

A section headed "What Our Clients Say" with testimonial cards rendered as plain dark panels. No testimonial copy is specified, so the cards carry only quiet placeholder labels such as "Placeholder: client testimonial card" and no invented quotes, names, or star ratings. The cards reveal on scroll like the other grids.

## Pre-call FAQ

A section headed "Pre-call FAQ." On the homepage the questions render as a quiet list of rows with no answers specified; do not invent questions or answers here. On the case-studies view one row is shown expanded with the question "Do we need an automation strategy before we talk to you?" and no answer text beneath it. Row opening and closing behaviour beyond that expanded state was not recorded, so rows change state plainly with no invented timing.

## Call to action

A wide section with the heading "Bring us the workflow you dread most." and a single pill button "BOOK A CALL", inert. The heading reveals on scroll; the button keeps its resting appearance apart from the measured desktop link spring.

## Start a project form

A wide form section headed "Start a project." Fields in order, labels uppercase: "NAME", "EMAIL", "WHAT ARE YOU LOOKING FOR?" with the resting choice "Too much manual work", "WHAT'S YOUR BUDGET?" with the resting choice "Under $5k", and "TELL US MORE" as a taller text area. A pill button "Send request" closes the form. The form is presentational only: nothing is entered, validated, or submitted, and every control is inert. A background-colour ease of 460 ms with a slight overshoot was recorded late in capture near the end of the page, consistent with a button hover state; apply it to the send button's hover and focus background, and to nothing else.

## Footer

The footer repeats the wordmark "nightshift®" with "WORKFLOW STUDIO", the contact line "hello@nightshift-studio.example" and "+1 (555) 010-2480", uppercase links "HOME", "ABOUT", "CASE STUDIES", "BLOGS", "CONTACT", the line "© 2017—2026 nightshift® Studio. All rights reserved.", and a small credit "BUILT BY HAND". "HOME" and "CASE STUDIES" switch views; the other links are inert.

## Case-studies view

The second view keeps the same header, black grainy ground, and footer. It opens with the heading "Case Studies." and the statement "Shipped work with honest numbers attached. Nothing here is a mock-up or a sales deck." Below sits a search box labelled "Search Projects…" and a row of filter pills: "ALL", "ARCHITECTURE", "INTEGRATION", "STRATEGY", "BUILD", "RESEARCH", "DATA", "LAUNCH". The search box and pills are inert; no filtering behaviour and no timing were recorded for them. Next, a statistic block: "86% REPEAT OR REFERRAL CLIENTS" beside a small vertical-bar chart whose bars rest at low opacity. The figure renders at its final value; no counting animation was recorded, and the bars' growth timing was not pinned down, so present both settled. Then the same six case cards as the homepage grid, in the same order with the same metadata, followed by the pre-call FAQ with its one expanded question, the call-to-action, and the same project form.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 412 started animations and the mobile capture at 390 by 844 recorded 135, on pages roughly 19,300 px and 18,400 px tall respectively, with no errors in either capture. The headline findings overturn the older static reading of this page: the hero genuinely animates in, sections reveal on scroll with staggered delays, a film grain loops continuously, and desktop link hovers fire a short spring. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Headline and statement text lines | Lines fade in while rising from about 90 px below rest on desktop; long fades recorded 16 times on desktop and 17 on mobile at delays of 150 ms, 250 ms, and 350 ms | 900 ms | cubic-bezier(0.12, 0.37, 0.18, 1) |
| Load | Hero portrait card | Card fades in while rising about 40 px, after a long delay; recorded identically at both sizes | 600 ms, delay 1800 ms | linear |
| Load | Hero supporting elements | Two further entrance moves recorded once each at load, phases not pinned to named elements, so build no separate effect for them | 1400 ms and 550 ms (delay 1800 ms) | spring-like ease-out, sampled |
| Load | Small hero element | One short entrance move recorded once at load, element not pinned down | 500 ms | cubic-bezier(1, 0.16, 0.38, 1.01) |
| Load | Two hero spans | Paired entrance moves recorded at both sizes | 700 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Section blocks and cards | Blocks fade in and settle from a scale of about 0.9 to rest; eight such moves recorded at each size | 1100 ms | cubic-bezier(0.85, -0.02, 0.31, 0.96) |
| Scroll | Reveal rows and grid items | Paired opacity and transform reveals, 21 pairs at each size, delays staggering from 0 ms up to roughly 600 ms | 300 ms | opacity linear; transform cubic-bezier(0.65, 0, 0.35, 1) |
| Scroll | One lower section group | Twelve paired opacity and transform reveals recorded together mid-page on desktop, element group not pinned down | 400 ms | cubic-bezier(0.68, 0, 0, 1) |
| Hover | Links and link-like cards, desktop only | Short springy nudge with a slight overshoot past rest, recorded 279 times across the desktop hover pass and never on mobile; exact property not pinned down, so keep it a small transform nudge | 400 ms | spring with slight overshoot, sampled |
| Hover / focus | Nav links | Link colour eases; six recorded at load size on each capture | 250 ms | ease |
| Hover / focus | Send button background | Background colour eases with a slight overshoot; recorded twice near the end of each capture | 460 ms | cubic-bezier(0.34, 1.4, 0.64, 1) |
| Auto | Film grain overlay | Fine grain shimmers continuously over the page, restarting throughout both captures and still running at the end | 1000 ms, looping | linear |
| Load | Statistic bars | Bars sampled growing from a near-flat scale at low opacity toward rest; no single duration pinned down, so present the chart settled | not recorded | not recorded |
| Load | Statistic figure | "86%" renders at its final value; no counting animation recorded | not recorded | not recorded |
| Click | Search box and filter pills | Inert; no filtering behaviour or timing recorded | not recorded | not recorded |
| Click | FAQ rows | One row shown expanded on the case-studies view; open and close timing not recorded | not recorded | not recorded |
| Click | View switch, HOME and CASE STUDIES | Views swap; transition timing not recorded, so switch plainly | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the homepage runs roughly 19,300 px tall on desktop and 18,400 px on mobile, so this is a long scrolling page at both sizes, not a fixed stage. The header keeps the wordmark at the left and its links and actions across the bar on wide screens; on narrow screens the links must remain reachable without horizontal scrolling, stacking or wrapping beneath the wordmark if needed. The hero headline stays left-aligned and very large, wrapping to more lines on narrow screens, and the portrait card moves below the hero copy rather than overlapping it. The case grid is two columns on wide screens and one column on narrow screens; service cards go from three columns to one. The form fields stack full-width on narrow screens, filter pills wrap onto multiple rows, and the statistic block stacks its figure above its bar chart. The desktop-only hover spring does not apply on touch screens, where the same content reveals on scroll alone. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy and keep every control reachable by keyboard.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No blog index, pricing page, team grid, or case-study detail pages behind the cards.
- No invented testimonial quotes, client names, or star ratings; testimonial cards stay plain labelled panels.
- No invented FAQ questions or answers beyond the one expanded question on the case-studies view.
- No counting animation for the statistic and no timed growth invented for its bars.
- No working search, filtering, form validation, or form submission; those controls are inert.
- No destination behind "ABOUT", "BLOGS", "404", "CONTACT US", "MENU", "View All Works", "Book a call", or "BOOK A CALL".
- No hex values beyond the two measured accents; black, white, and the photographic red are carried by words and opacity.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark, links, and actions; a main region holding the homepage sections in order; the case-studies view as its own region shown when selected; and a footer. Custom properties for the two measured accent colours, transform and opacity for all animation, and the measured durations from the motion table applied exactly. Text lines reveal with the 900 ms staggered fade-and-rise, section blocks settle from a slight scale at 1100 ms, grid items reveal in 300 ms pairs with staggered delays, the portrait card arrives at 600 ms after its 1800 ms delay, and the grain overlay loops at 1000 ms linear above the ground but below the text. Desktop link hovers use the 400 ms spring nudge; touch and keyboard users lose nothing when it is absent. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, view switching moves focus to the new view's heading, and the page remains fully readable with scripting disabled because both views' content is present in its final state.

## Verify

Check the finished page against this prompt: a long dark homepage and a case-studies view sharing header, grain, and footer; wordmark "nightshift®" with "WORKFLOW STUDIO", links "HOME", "ABOUT", "CASE STUDIES", "BLOGS", "404", outlined "CONTACT US", and "MENU"; hero headline "Building systems that run while you sleep." with "systems" in pale lime, the supporting paragraph, white "Book a call" pill, unlabelled lime square button, and the bottom-right portrait card for Mara Ellison with its two badges; sections in order — What we do with its availability note, Selected Work with six fictional cards and "2026 · 3 WEEK BUILD · LIVE" metadata, Services with four cards, the "We don't sell dashboards. We sell hours back." statement, plain testimonial panels, pre-call FAQ with no invented copy, the "Bring us the workflow you dread most." call-to-action, the inert project form with its five labelled fields, and the footer with the .example contact address; the case-studies view with its heading, statement, inert search box and eight filter pills, settled "86% REPEAT OR REFERRAL CLIENTS" statistic and bar chart, the same six cards, and the one expanded FAQ question; motion matching the table — 900 ms staggered line fades, 600 ms portrait rise after 1800 ms, 1100 ms scale settles, 300 ms staggered reveal pairs, 400 ms desktop hover spring, 250 ms nav colour ease, 460 ms send-button background ease, and the 1000 ms looping grain; only the two measured hex values anywhere; no external media, no real studio, person, or project names, no addresses other than .example; and reduced-motion mode showing everything settled with no grain and instant view switching.
