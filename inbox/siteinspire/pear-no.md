---
title: Northvane
sourceUrl: https://pear.no/
siteType: Agency & Studio
author: agot
tags: revenue-share, search, software-studio, dark-editorial, scroll-story
---

# Northvane

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for Northvane, a fictional search-and-software partnership studio. You work from this specification alone. Every brand name, person, place, price, statistic and sentence of copy in this document is invented for the build; use the copy given here, or close paraphrases of it, and do not import names, logos, photographs or text from any real company. Where the specification calls for imagery or film, build a clearly labelled placeholder box with the exact dimensions and behaviour described, so a real asset can be dropped in later without changing layout or motion.

A note on evidence, stated honestly inside the deliverable: this specification was assembled from served markup, stylesheets and scripts plus rendered animation capture in a headless browser. No live, human-operated browser session was available while it was written, so states that only a person clicking through the page would reveal are labelled as measured in code rather than observed, and nothing in the motion table is invented to fill a gap. Timings carry a source label: CDP rendered means the animation was recorded actually running in the browser; CSS measured means the value was read from the stylesheet; JS literal means the value was read from script code.

## Goal

Build one long, dark, editorial scroll story that sells an unusual commercial model: the studio funds strategy, software, content and link building itself, charges nothing upfront and nothing by the hour, and is paid only as an agreed share of the new revenue its work creates. The page must feel like a printed broadsheet crossed with a precision instrument: near-black press background, warm paper text, hairline rules with small cross marks at the intersections, huge serif display type, small mono labels, and a fixed chapter rail that tracks the reader down the page. The reader should finish convinced of three things: the model removes their risk, the studio is selective, and the next step is a short application form. The whole page is one continuous scroll with anchored chapters: The Model, The Work, The Terms, Questions, and Apply.

## Rules

- Fictional everything: brand Northvane, contact hello@northvane.example, application endpoint https://northvane.example/apply — note the address is never the last token of a sentence; always follow it with other words or punctuation that is not a full stop directly after the domain.
- No currency symbols and no currency codes anywhere in the build, including comments and alt text. If an amount is ever needed, write it in words, for example "five hundred and forty-nine US dollars".
- No real company names, client logos, city names presented as a real headquarters, registration numbers, telephone numbers or postal addresses. The footer legal line is invented and generic.
- Media is placeholder boxes only: labelled rectangles with the aspect ratio, background tint and caption specified. No stock photography, no external image URLs, no embedded third-party players.
- Motion must match the motion table in section 8A: exact durations, delays, staggers and easings in milliseconds, with the named trigger for each row. Do not substitute a generic fade-up everywhere.
- Every animation needs a reduced-motion fallback: when the visitor prefers reduced motion, ambient loops stop, entrances resolve instantly to their final state, and no content is hidden behind an animation that never runs.
- The page must be fully readable with JavaScript disabled: all copy present in the initial markup, form fields usable, anchors working. Script enhances; it never gates content.
- Accessibility: visible focus rings on every interactive element, sufficient contrast for body text on the press background, semantic landmarks, one h1 only, and chapter navigation reachable by keyboard.
- Self-contained deliverable: no references to local file paths, build tools, capture tools or this specification inside the page itself.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet custom properties and used consistently throughout:

- Press black #0b0a09 — page background, the dominant field.
- Paper #f2f1ed — primary text and the giant wordmark.
- Ink #1d1c19 — text on paper-coloured panels and chips.
- Ink soft #33322d — secondary text on light panels.
- Rule #1d1c1924 on light, and white at roughly twenty-two percent opacity on dark — hairline grid rules, always 1px.
- Sky #015186 — the single restrained accent, used sparingly for links and small marks, never as a background wash.
- Warm highlight #fffaea — the hot core of the ambient glow and rim-light effects.
- Cool highlight #e2eeff — the pale blue edge of the arc and rim effects, usually at low alpha such as #e2eeff4d.
- Deep brown #2e2109 — text on warm chips in the finance-style panel.
- Pure white #ffffff and pure black #000000 show only inside glow gradients and shadow stops, not as flat fields.

Type system, three families with free alternatives named for each:

- Display serif: a high-contrast old-style serif in the spirit of a light editorial face, used at weight 300 to 400 for headlines and the wordmark. Free alternative: Source Serif 4 or Newsreader from a public font library. Headline size is fluid: clamp(1.875rem, 3.4vw, 3.25rem) with line-height 1.12 and letter-spacing -0.018em for the standard display size; the hero statement runs far larger, with the h1 measured at 96px in a 1920 by 1000 viewport, and the closing wordmark fills its column edge to edge.
- Text sans: a neutral grotesque for body copy and buttons, weight 400 and 500. Free alternative: Inter or Archivo. Body copy sits around 17 to 19px with line-height 1.625 for relaxed passages and 1.375 for compact labels.
- Mono: a plain monospace for chapter numbers, legal lines, form labels and data. Free alternative: IBM Plex Mono or Space Mono. Mono labels are typically 11 to 13px, uppercase, letter-spaced, at reduced opacity.

Layout geometry: the page is organised on a visible hairline grid. Vertical rules sit at 5.3 percent and 85.6 percent of the width on desktop, with inner columns at 7.98 percent and 23.7 percent; horizontal rules divide the chapters. Small four-point cross or star marks sit exactly on rule intersections and animate in with a scale pop. The main text column is narrow and centred-right, leaving generous black space on the left where the chapter rail lives. Corners are almost square: a 6px bevel on panels, and fully round 999px radius only on pill buttons and chips.

## §2 Fixed chrome: header, chapter rail and menu

A slim fixed header carries the wordmark at left, the four chapter links (The Model, The Work, The Terms, Questions) and an Apply pill button at right. On load the header fades and rises into place with a 700ms entrance delayed 420ms. A vertical chapter rail is fixed along the left rule: mono labels "Ch. 1 The Model", "Ch. 2 The Work", "Ch. 3 The Terms", "Ch. 4 Questions", plus Apply with a right arrow. The rail itself fades in over 800ms with a 400ms delay, and the active chapter label transitions opacity over 320ms linear as the reader scrolls, inactive labels dimmed. A circular menu button shows in the header on narrower layouts and enters with its own 700ms animation delayed 1100ms, translating from 10px below its resting position. The Apply link in the rail transitions opacity over 200ms linear on hover and focus. All chrome sits above the ambient glow layers but below any modal surface, and none of it shifts layout when it shows: space is reserved from first paint.

## §3 Hero: the statement

The first viewport is almost empty black. Hairline rules draw themselves in: vertical rules scale from 0 to full height over 1150ms, staggered with delays of 200ms and 300ms; horizontal rules scale across over 1150ms with delays of 250ms and 400ms. Cross marks at the intersections pop in over 720ms, the later ones delayed 1050ms and 1180ms, scaling from 2.6 down through 0.78 at forty percent, a small overshoot to 1.14 at sixty-two percent, and settling at 1. A fine line drawing of an arc or signature stroke draws itself via stroke-dashoffset over 1400ms with a 150ms delay.

The headline is set character by character so it can be choreographed: "Northvane makes you found." followed by the qualifying line "Not a studio on the clock, a partner in the upside." Each character is its own span. In script the reveal is driven by a scroll- or time-linked parameter set measured in code: a stagger of 0.18 between characters, each character taking 0.34 of the normalised timeline, with blur up to 9.5px resolving to sharp as opacity rises. Implement this as a per-character opacity and blur reveal, characters arriving left to right, words never breaking across lines awkwardly. Beneath, two call-to-action pills: "Request partnership" with a right arrow, repeated once as the reader begins to scroll, and a quieter secondary link. The pill buttons carry the ambient rim-light treatment described in section 5: a rotating conic highlight around the border, 7500ms linear infinite on the outer rim and 11000ms linear infinite in reverse on the inner rim, with a pulsing opacity layer at 4300ms and 6700ms respectively. A small sparkle mark near the call to action shines on a 7000ms loop with a 2400ms delay: mostly still at opacity 0.92, flaring to scale 1.55 and rotate 38 degrees at ninety percent of the cycle, dipping to 0.8 opacity at ninety-four percent, and settling by ninety-seven percent. Behind everything, a muted looping film placeholder (labelled "signal film placeholder, 16 by 9, muted loop") sits at low opacity; in the captured page the hero film was present, autoplaying muted, ten seconds long, and the footer film was preload-none and paused. Build the placeholder as a dark panel with a soft radial glow so the page reads identically without the film.

## §4 Chapter 1, The Model: no fees, a share of the upside

Headline: "No fees. A share of the upside." Body copy, invented for this build in the same spirit: "You pay nothing to start: no retainer, no project fee, no hours on a clock. We carry the cost of strategy, development, content and links." A "Full disclosure" expandable or footnote-style block follows: "Our pay is an agreed share of the revenue the work creates, measured against your baseline and visible to both sides. You keep everything we build: the software, the content, the rankings. And we take on a few partners at a time, because when we are paid on the outcome, yes has to be earned."

Visually this chapter introduces the finance panel: a paper-coloured card, 6px bevel, with rows for baseline, growth and share, warm chips in #fffaea with #2e2109 text, and a large percentage figure (an invented forty percent) set in display serif. Panel faces cross-fade: opacity transitions of 380ms with the house easing, and a slower 600ms and 700ms opacity fade for the larger face swap. Small ghost labels fade over 420ms. A thin progress-like rule under the panel animates width over 500ms with the house easing when the chapter becomes active. Three short proof lines stack with delays of 300ms, 400ms and 500ms on their transitions, each line a mono label plus a sentence: "We build it. We rank it. We share in what it earns." expanded into three beats. The chapter ends with the disclosure block set in smaller text with a hairline above it.

## §5 Chapter 2, The Work: everything it takes to be found

Headline: "Everything it takes to be found, under one roof." Intro: "Search and software are one discipline at Northvane. The product is built to rank from its first commit, and the search work is done by the people who wrote the code." Two large service blocks follow.

First block, Search: headline "Search and software are one discipline." with the same supporting sentence, plus detail copy about technical audits, content architecture and link earning, written fresh for this build. Second block, Custom software: headline "We design and build the thing being ranked: storefronts, marketplaces, booking systems, the machinery a modern company sells through." Body: "Most software is built first and optimised later, which is backwards. Architecture, speed and structure decide rankings before the first word of copy is written, so ours ships fast, renders clean, and gives search engines a site they can read without excuses."

Between the blocks sits the ambient instrument: an elliptical arc with a travelling glow. Measured behaviour: the arc stroke cycles colour over long durations (7500ms, 10100ms and 12700ms variants recorded, ease-in-out, infinite, with negative delays so the cycle is already mid-flight on arrival), the stroke moving from pale blue at low alpha through a warm #fffaec core at seventy percent of the cycle and back. Glow points pulse with scale and opacity over durations between 1900ms and 4420ms, ease-in-out, infinite, each with its own negative delay between -80ms and -2730ms, scaling between 0.78 and 1.26 and opacity between 0.34 and 1. Implement eight to twelve glow points around the ellipse with randomised-but-seeded durations in that range so the effect feels organic but stable. Service block headings reveal with transform 520ms house easing, one delayed 100ms, and body text opacity 450ms. Hovering a service row shifts an arrow: transform 500ms house easing on the emphasis element and opacity 350ms linear, with the row rule width transitioning 500ms.

## §6 Chapter 3, The Terms: we say no more often than yes

Headline: "We say no more often than yes." Body: "Our partners sell real products and services, have revenue to grow, and compete in markets where customers search: commerce, software subscriptions, marketplaces, service companies." Disclosure block: "If that is you, the terms above are the whole pitch. If you are pre-revenue, want to rent developers by the hour, or need results by Friday, we are the wrong partner, and we will tell you so in the first call."

This chapter is typographic: a two-column terms list with hairline row dividers, each row a mono term name and a plain-English sentence. Invented rows: Baseline — agreed from your existing numbers before work begins. Share — a percentage of growth above baseline only, never of revenue you already had. Ownership — software, content and rankings stay yours. Term — a minimum partnership window, then rolling, with a clean exit. Visibility — one shared dashboard both sides can see. Rows reveal on scroll with opacity 620ms house easing and visibility toggling after the fade, and a combined transition of opacity 640ms, transform 760ms and colour 380ms linear on the chapter container as it activates. A large pull-quote in display serif repeats the selectivity line at display size.

## §7 Chapter 4, Questions, and the application

Headline for the chapter is a mono label "Asked before" above five questions, each a heading with its answer beneath or in an accordion. Invented-but-parallel copy: What does it cost to work with Northvane? Nothing upfront and nothing hourly; the studio funds the work and is paid an agreed percentage of the new revenue it generates, and if revenue does not grow, nothing is owed. What share do you take? Agreed per partnership before starting, depending on how much building the opportunity needs, applied only to growth above the existing baseline. Why revenue share instead of fees? Because hourly billing pays for effort, not results. How is the revenue measured? A baseline and attribution method agreed in advance — analytics, order data or bookings — with both sides seeing the same dashboard. How long before it pays off? Search compounds slowly, then quickly; software and technical fixes land in weeks, rankings and revenue typically move within months, and the waiting costs the partner nothing.

Then the application: headline "The application", copy "Tell us what you sell and where you want to grow. Every application is read, and when the model fits we answer within a week." Form fields exactly three: Your name (text), Work email (email), What do you want to grow? (textarea, four rows), and a submit pill "Send the application". Field focus transitions border and background over 260ms house easing; the submit pill carries the rim-light treatment and a background-colour transition of 260ms. On submit, validate in place: empty name or malformed email shakes nothing, simply marks the field with the sky accent and a short mono error line; a valid submit swaps the form for a confirmation panel fading in over 380ms, reading "Received. If the model fits, expect a reply within a week." No data leaves the page in this build; the form action points at the fictional address given in the Rules and is intercepted by script.

## §8 Closing: the giant wordmark footer

The final viewport returns to pure press black. The hairline grid reasserts itself and the wordmark "northvane." is set enormous in paper white, filling the central column between the vertical rules, the final full stop included as part of the mark. Above it, centred, the line "Not a studio on the clock, a partner in the upside." in display serif at modest size. At the bottom of the column, a mono legal line at left, invented and generic, for example "ALDERLINE STUDIO · PARTNERSHIP PRACTICE" and the fictional contact at right, hello@northvane.example followed by other words so it is never sentence-final. A muted looping film placeholder may sit behind the wordmark at opacity 0, fading to visible over 800ms with a 400ms delay when the footer enters view; in the captured page that footer film was present but paused with preload none, so treat the fade as an enhancement and never gate the wordmark on it. Cross marks at the footer rule intersections repeat the 720ms pop. The page ends here; there is no further footer navigation beyond the chapter rail and a back-to-top anchor.

## §8A Motion Table

House easing throughout is cubic-bezier(0.22, 1, 0.36, 1), defined once as a custom property and reused; the press easing for small utility transitions is the same curve, while generic utility transitions use cubic-bezier(0.4, 0, 0.2, 1) at 150ms. Note on source labels: rendered capture reported several keyframe animations with linear timing at the animation level while the stylesheet specifies the house easing on the shorthand; both facts are recorded per row, and the builder should follow the stylesheet easing for feel while matching rendered durations and delays exactly. Library guidance for every row: plain CSS transitions and keyframes plus a small amount of vanilla script; the free alternative to any animation library is the Web Animations API, which needs no dependency. Reduced-motion fallback for every row: resolve to final state immediately, stop infinite loops, keep content visible.

1. Trigger: page load. Element: vertical hairline rules, transform scaleY 0 to 1, transform-origin top. Duration 1150ms, delays 200ms and 300ms staggered, easing house curve per stylesheet, linear per rendered capture. Scroll behaviour: runs once on load, not scroll-linked. Source: CDP rendered.
2. Trigger: page load. Element: horizontal hairline rules, transform scaleX 0 to 1. Duration 1150ms, delays 250ms and 400ms, easing as row 1. Source: CDP rendered.
3. Trigger: page load and footer entry. Element: cross marks at rule intersections, opacity 0 to 1 and scale 2.6 to 0.78 at forty percent, 1.14 at sixty-two percent, 1 at end. Duration 720ms, delays 0ms, 1050ms and 1180ms across marks. Source: CDP rendered, keyframes CSS measured.
4. Trigger: page load. Element: arc signature stroke, stroke-dashoffset from full length to 0. Duration 1400ms, delay 150ms, forwards. Source: CDP rendered.
5. Trigger: page load. Element: fixed header, opacity 0 to 1, translateY from calc(10px - 50 percent) to -50 percent. Duration 700ms, delay 420ms, forwards. Source: CDP rendered.
6. Trigger: page load. Element: menu button, opacity 0 to 1, translate from (-50 percent, calc(10px - 50 percent)) to (-50 percent, -50 percent). Duration 700ms, delay 1100ms, forwards. Source: CDP rendered.
7. Trigger: page load. Element: chapter rail, opacity 0 to 1. Duration 800ms, delay 400ms. Source: CDP rendered.
8. Trigger: scroll, chapter change. Element: rail chapter labels, opacity between dim and full. Duration 320ms, linear. Source: CDP rendered.
9. Trigger: load and scroll into hero. Element: headline characters, opacity 0 to 1 and blur 9.5px to 0, per-character stagger 0.18 of timeline, each character 0.34 of timeline. Script-driven; implement over roughly 1600ms total. Source: JS literal.
10. Trigger: ambient, always running. Element: call-to-action pill rim, rotating conic highlight angle 0deg to 360deg. Duration 7500ms linear infinite; inner rim 11000ms linear infinite reverse. Source: CDP rendered.
11. Trigger: ambient. Element: pill rim pulse layer, opacity 0.55 to 1 at forty-two percent, 0.72 at seventy percent, back to 0.55. Durations 4300ms and 6700ms, infinite. Source: CDP rendered, keyframes CSS measured.
12. Trigger: ambient. Element: sparkle marks, opacity and scale and rotate flare near the end of each cycle as described in section 3. Durations 6000ms and 7000ms, delays 0ms, 2400ms and 3500ms across marks, infinite. Source: CDP rendered.
13. Trigger: ambient, chapter 2 in view. Element: ellipse arc stroke colour, pale blue low alpha to warm core at seventy percent and back. Durations 7500ms, 10100ms and 12700ms, ease-in-out, infinite, negative delays. Source: CDP rendered.
14. Trigger: ambient. Element: glow points, opacity 0.34 to 1 and scale 0.78 to 1.26 through the five-stop keyframe path in section 5. Durations 1900ms to 4420ms, ease-in-out, infinite, negative delays -80ms to -2730ms. Source: CDP rendered.
15. Trigger: scroll into chapter. Element: service headings, transform translateY 10px to 0 with opacity to 1, and a variant settling to opacity 0.72 for ghost headings. Duration 520ms, one heading delayed 100ms, house easing. Source: CDP rendered for the transition, CSS measured for the settle keyframes.
16. Trigger: scroll and hover. Element: service row emphasis and arrow, transform 500ms house easing, opacity 350ms linear, row rule width 500ms house easing. Source: CDP rendered.
17. Trigger: chapter activation. Element: finance panel faces, opacity cross-fade 380ms house easing, larger face 600ms and 700ms. Source: CDP rendered and CSS measured.
18. Trigger: scroll. Element: proof lines and terms rows, opacity 620ms house easing with visibility delayed 620ms, container opacity 640ms, transform 760ms, colour 380ms linear; line delays 300ms, 400ms, 500ms. Source: CSS measured, partly CDP rendered.
19. Trigger: hover and focus. Element: buttons and links, background-colour 260ms house easing, colour 380ms and 420ms linear variants, opacity 200ms linear on the apply link. Source: CDP rendered and CSS measured.
20. Trigger: form focus and submit. Element: fields border and background 260ms; confirmation panel opacity 380ms. Source: CSS measured for focus, specified here for confirmation.
21. Trigger: footer entry. Element: footer film placeholder and wordmark block, opacity 0 to 1 over 800ms with 400ms delay. Source: CDP rendered for the rail and panel fades of the same timing; footer film itself was paused in capture, so this row is an enhancement, never a gate.
22. Trigger: utility interactions. Element: small controls, generic transition 150ms cubic-bezier(0.4, 0, 0.2, 1); duration utility steps at 200ms, 300ms, 500ms and 700ms exist in the stylesheet for ad-hoc use. Source: CSS measured.

Untriggered or partially observed states, labelled honestly: the menu open state, the finance panel face swap on click, and the form error and confirmation states were not exercised by a human operator; their timings above are CSS measured or specified, not observed. No loader, spinner, consent banner or skeleton animation was counted as genuine motion; the seventy-eight rendered animation events behind this table were all page chrome, rules, marks, pills, glows and chapter transitions.

## Responsive

Breakpoints measured in the stylesheet: 720px, 820px and 900px max-width queries for the custom layout, plus utility breakpoints at 40rem, 48rem, 64rem, 80rem and 96rem. At 900px and below, the left rail collapses into the header menu, the vertical rules move to 4.75 percent and 95.25 percent, and the text column widens. At 720px and below, display type steps down, the finance panel stacks its rows, the terms list becomes single column, and the giant wordmark still fills its column but with tighter letter-spacing. The hero headline characters must never overflow: allow the statement to wrap by word while keeping per-character spans. Touch targets stay at least 44px. In the captured mobile pass the page reported a tall scroll height with no horizontal overflow at 390px width in the desktop-context check; treat 390 by 844 as the reference small viewport and verify no horizontal scrollbar, no clipped wordmark and a usable application form there. Hover-only effects (rim brightening, arrow shifts) must have focus equivalents and must not hide content on touch devices.

## What does not exist

No pricing table with amounts, no client logo wall, no testimonial carousel, no team grid with photographs, no blog index, no newsletter signup separate from the application, no chat widget, no cookie-consent banner animation, no loading screen or percentage preloader, no dark/light theme toggle (the page is press-black throughout, with paper panels as accents), no search box, no language switcher, and no secondary pages: every chapter is an anchor on the one page. Do not add a portfolio grid of past work; the selectivity of the model is the proof, and inventing case studies would contradict it.

## Build

Build as a single page with semantic landmarks: header, nav for the chapter rail, main with one section per chapter, footer for the wordmark closing. Define the palette, easings and type scale as custom properties first, then the hairline grid as absolutely positioned 1px rules with cross marks, then chapter content, then motion. Headline characters are generated by script from the plain headline text so the no-script version reads normally. Ambient glows and rim lights are pure CSS keyframes; the character reveal and chapter tracking are small vanilla script using IntersectionObserver, with the Web Animations API as the free, dependency-free alternative to any animation library. Films are labelled placeholder panels with the specified aspect ratios and fade behaviour. The form validates in place and never transmits. Keep total script small; the effect comes from timing and typography, not from a framework.

## Verify

Check each item before calling the build done. One: palette values match section 1 exactly, including the alpha rule colour. Two: hero rules draw in at 1150ms with the specified delays and cross marks pop at 720ms. Three: header, rail and menu entrances land at 700ms/420ms, 800ms/400ms and 700ms/1100ms. Four: pill rims rotate at 7500ms and 11000ms reverse with pulses at 4300ms and 6700ms. Five: glow points pulse between 1900ms and 4420ms with negative delays so none start in unison. Six: chapter rail active label transitions at 320ms linear while scrolling. Seven: form has exactly three fields, validates in place, and the confirmation fades at 380ms. Eight: reduced-motion mode shows all content immediately with no loops running. Nine: at 390 by 844 there is no horizontal overflow and the wordmark fits its column. Ten: with script disabled, all copy, anchors and the form still work. Eleven: no currency symbols or codes, no real names or places, and the fictional contact address is never sentence-final. Twelve: keyboard-only traversal reaches every chapter link, the apply pill and every form field with a visible focus ring.
