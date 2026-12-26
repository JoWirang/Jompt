---
title: Marginalia — Talk With What You Read
sourceUrl: https://muesli.ing/
siteType: Tech & SaaS
author: agot
tags: reading, voice-notes, books, articles, productivity
---

# Marginalia — Talk With What You Read

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of a calm reading-product landing page. The product is fictional: Marginalia, a reader that listens while a person reads articles and physical books, turns spoken reactions into tidy notes, and keeps a personal library organised by state and topic. Build one long marketing page with a working simulated product stage, a feature-card grid, an accordion of questions, a closing call to action, and a quiet footer. Every word, name, title, and label in your build must be invented for Marginalia. Use labelled placeholder blocks wherever the specification calls for imagery, covers, avatars, or article artwork; never hotlink or reproduce real artwork, photography, logos, or copy.

## Goal

Recreate the measured layout, palette, typography, spacing rhythm, and motion system of the reference page as closely as a single static page allows, while keeping all content fictional. The page must feel like a printed margin note brought to a screen: mostly white, near-black ink, one restrained burnt-orange accent, generous vertical breathing room, rounded cards, pill buttons, serif display type for headlines and reading matter, and a clean sans for interface text. The centrepiece is an auto-playing simulated stage with three scenes (at a desk, on a train, before sleep) that cross-fade on a timer, pause when a visitor picks a scene, show a mock article reader with a voice pill and animated waveform, and respect reduced-motion preferences. Below the stage, six feature cards explain the product with small live-looking mock panels, followed by five expanding questions and a final invitation.

Capture caveat, stated honestly: this specification was assembled from raw HTML, CSS, and JavaScript dissection plus a headless Chromium CDP Animation-domain capture (load, scroll, hover, and click interaction, plus a 390 by 844 mobile pass). No live browser observation was available to the author of this prompt, so hover-only and account-only states that never rendered in capture are labelled CSS-measured or JS-measured in section 8A rather than claimed as observed.

## Rules

1. One page, no routing, no backend, no account system. Buttons that imply sign-up or log-in are inert links to a placeholder anchor.
2. All copy is fictional English written for Marginalia. Invent article titles, book titles, author names, and note text. Never reuse real headlines, real book titles, real people, real companies, or real product names.
3. Imagery is labelled placeholders only: flat tinted rectangles with a small caption such as "Cover placeholder" or "Article image placeholder". No external image URLs, no generated photography, no logos.
4. Motion values are exact: use the durations, delays, staggers, and easings in section 8A. Do not substitute generic fade-ins.
5. Dark mode follows the operating-system colour scheme automatically, swapping the token set in section 1. There is no manual theme toggle on the page.
6. Accessibility: real buttons for scene tabs and accordion headers, visible focus rings, aria-expanded on accordion headers, aria-selected or aria-pressed on scene tabs, sufficient contrast in both schemes, and a complete reduced-motion path that stops auto-advance, waveform looping, and pulsing.
7. No currency symbols and no prices anywhere. The free-period offer is written in words, for example "free through the launch year".
8. Contact details, if shown, use a reserved example domain inside a sentence, for example writing to hello@marginalia.example, with punctuation after the address, never as the final token of a sentence.
9. The layout is a centred column with a maximum width of 1152px (the 6xl container step) and 24px side padding on small screens, 32px from the small breakpoint upward where specified.
10. Keep the visual noise floor low: hairline borders, soft shadows only on floating pills and cards that lift, no gradients except the measured fade masks at the bottom of mock reading panels.

## Replica Specification

## §1 Palette and type

Colour tokens, light scheme first, each with its hex value. The reference stylesheet expresses these in a perceptual colour space; the hex values below are the standard equivalents and are what you must ship.

- Background: #ffffff. Foreground ink: #171717.
- Card surface: #ffffff. Card foreground: #171717. Popover surface: #ffffff.
- Muted surface (stage panel, accordion tray): #f5f5f5. Muted foreground (secondary text): #737373.
- Border and input hairlines: #e5e5e5. Ring (focus outline colour): #737373.
- Primary button surface: #171717. Primary foreground: #fafafa.
- Secondary surface: #f5f5f5. Accent surface: #f5f5f5, accent foreground #171717.
- Brand accent (waveform bars, recording dot, highlights, tag chips): #ea580c. Brand subtle wash (chip and highlight backgrounds): #ffedd5.
- Destructive red, present in tokens but barely used on this page: #dc2626.
- Tag colours available for library chips: blue #2563eb, green #16a34a, orange #f97316, pink #db2777, purple #9333ea, red #dc2626, teal #0d9488, yellow #ca8a04. Use them sparingly, one chip per card at most.

Dark scheme tokens, applied when the system prefers dark:

- Background: #0a0a0a. Foreground: #fafafa. Card and popover: #171717.
- Muted surface and secondary surface: #262626. Muted foreground: #a3a3a3.
- Border and input: #262626. Ring: #737373.
- Primary surface: #fafafa, primary foreground #171717.
- Brand accent brightens to #f97316. Brand subtle deepens to a dark umber wash, use #431407.

Typography. Two families do all the work. A rounded humanist sans is the interface voice; a literary serif is the reading voice. Ship free substitutes with the same roles: "Inter" or system sans for interface text, and "Literata", "Source Serif", or Georgia for serif. Font feature settings ss01, ss02, ss03 are enabled on both families in the reference; enable stylistic alternates where your substitute supports them, and never let missing alternates break layout. Mono, used only for tiny labels and timers, is the system mono stack.

Type scale, exact steps measured from the stylesheet:

- 11px, line-height 1.0: micro labels, tab counts, waveform timer neighbours.
- 13px, line-height 1.3846: small labels and captions.
- 14px, line-height 1.4286, weight 500: navigation links, buttons, card meta.
- 16px, line-height 1.5: body copy and accordion answers.
- 18px, line-height 1.6111, weight 450: lead paragraphs and accordion questions.
- 20px, line-height 1.4, weight 560: card titles in serif, quoted note text.
- 24px, line-height 1.3333, weight 560: feature-card headings in serif.
- 28px, line-height 1.2143, weight 560: reserved sub-display step.
- 40px, line-height 1.1, weight 500: hero headline on phones; section headlines on desktop.
- 60px, line-height 1.0667, weight 500: hero headline from the small breakpoint; closing headline on large screens.
- 88px, line-height 1.0455, weight 500: hero headline on large screens only.

Weights: normal 400, medium 500, semibold is a soft 560, never a heavy 700. Headlines are serif, weight 500, tight leading, balanced wrapping. Body text is sans. Reading-matter mock text inside panels is serif at 18px to 20px.

Radii: extra-small 6px (chips, tiny covers), small 10px (inner cards), medium 16px (accordion rows), large 24px (feature cards, stage panel corners use the extra-large step), extra-large 32px (large panels), full 9999px (pills, buttons, dots, waveform bars). Spacing unit is 4px; the page rhythm uses 24px section gaps on mobile growing to 96px between major sections, and 128px on large screens.

## §2 Header

A single header row, maximum width 1152px, centred, 24px side padding, 24px vertical padding, flex with space-between and centred alignment. Left: the Marginalia wordmark in serif at 20px, weight 560, preceded by a small square placeholder mark 20px by 20px with 6px radius in brand orange. Right: a nav cluster with two quiet text links at 14px weight 500 in muted foreground ("Updates" and "Plans"), a "Log in" text link, and a primary pill button "Start reading" with near-black surface, near-white text, 16px horizontal padding, 36px height, full radius. Text links transition colour to full ink on hover over 150ms with cubic-bezier(0.4, 0, 0.2, 1); this colour transition was captured live by CDP on the tab and nav controls. On narrow phones the two quiet links may hide, keeping wordmark, log-in, and the pill. The header is not sticky; it scrolls away.

## §3 Hero

Centred column, maximum width 1152px, 24px side padding, top padding 48px growing to 64px on large screens, text centred. The headline is serif, balanced, two short sentences on two lines at desktop size: an invitation to talk with what you read, then a promise about keeping what you learn. Sizes step 40px on phones, 60px from 640px, 88px from 1024px. Under it, a lead paragraph at 18px, muted foreground, maximum width about 672px, two or three lines, explaining that Marginalia listens while you read articles and physical books and turns reactions into next steps. Then a primary pill button, 44px tall, 24px horizontal padding, labelled "Start reading", and beneath it a quiet 14px muted line noting the launch-year free period and that a phone companion is coming soon. The whole hero block enters with a single 400ms fade-and-rise (opacity 0 to 1, translateY 8px to 0) using cubic-bezier(0.2, 0, 0, 1); CDP captured exactly one such 400ms event on the hero container. No parallax, no scroll-linked hero motion, no background imagery. A small award-style badge row may sit under the free-period line: a bordered pill with a star glyph placeholder and invented text such as "Reader favourite, spring showcase". Keep it optional and quiet.

## §4 Simulated stage

This is the interactive centrepiece and the main source of captured motion. Structure: a centred column, maximum width 1152px. First a tab row of three pill buttons, each 36px tall, full radius, 16px horizontal padding, 14px weight 500 text: "At a desk", "On a train", "Before sleep". The active tab has near-black surface and near-white text; inactive tabs are transparent with muted text that darkens on hover. Colour and outline transitions run 150ms cubic-bezier(0.4, 0, 0.2, 1), captured repeatedly by CDP during tab clicks. Below the tabs, a stage panel 608px tall, full width of the column, 32px radius, muted surface #f5f5f5, overflow hidden, text left aligned, not selectable. Under the panel, a scene caption paragraph at 16px, maximum width 448px, that cross-fades whenever the scene changes: opacity 0 to 1 over 150ms cubic-bezier(0.2, 0, 0, 1), captured four times in CDP.

Auto-advance: while the stage is at least 30 percent visible, scenes advance on per-scene timers measured in JS: desk scene 14000ms, train scene 17000ms, night scene 13000ms, looping. Clicking any tab stops auto-advance permanently for the visit. Reduced-motion visitors get no auto-advance at all. Scene change cross-fade: outgoing scene fades to opacity 0, incoming fades from 0 to 1, both 250ms cubic-bezier(0.2, 0, 0, 1), wait-mode so scenes never overlap; CDP captured this 250ms pair four times.

Each scene is a mock of the product in use, built from cards and placeholder blocks, aria-hidden because it is decorative simulation, with the caption carrying the meaning for assistive technology:

- Desk scene: a mock article reader card, white surface, hairline border, 16px radius, containing an invented article title in serif 20px, a byline row with a 20px square avatar placeholder and muted meta text, three summary bullet rows with small brand dots, then serif body paragraphs. A floating voice pill sits at the bottom centre of the stage: white card surface, border, large soft shadow, 56px tall, full radius, maximum width 576px, inset 24px from the stage sides on desktop and 12px on phones. Inside the pill, a recording cluster: a 24px pale-orange circle holding an 8px brand dot that pulses opacity 1 to 0.4 to 1 over 2000ms ease-in-out, repeating forever; a tabular timer in brand orange at 13px counting up once per second; and a waveform of roughly twenty-eight vertical bars, each 2px wide, full radius, brand orange, inside a 24px tall row. While listening, each bar animates scaleY through keyframes 0.25, its own peak height between 0.25 and 1, then 0.25, over 600ms ease-in-out, repeating forever, delayed by its index times 70ms. CDP captured 28 bars at 600ms plus the staggered restart offsets, and 28 bars settling at 150ms when listening stops. When idle, bars rest at scaleY 0.25 and settle with the 150ms fast token.
- The spoken-thought sequence inside scenes: a live transcript line in serif 24px at 60 percent opacity fades in over 150ms, words appear one at a time every 260ms after an initial 900ms beat, a 500ms pause follows, then a tidied note card replaces it, rising from translateY 8px and opacity 0 to rest over 400ms cubic-bezier(0.2, 0, 0, 1), with a left rule bar 3px wide in ink. CDP captured the 400ms note rise nine times and the 150ms transcript fades seven times. Individual summary or note lines inside the reader use the same pattern at smaller scale: opacity 0, translateY 4px to rest, 400ms, with a 3px left bar; exit is opacity only.
- Train scene: a queue list mock with state tabs (Queue, Reading, Done, Archived) as small pills with icons, rows of invented article titles with 20px favicon placeholders, and a progress or time-remaining label. The voice pill content swaps with a vertical roll: outgoing content exits to translateY minus 24px and opacity 0, incoming enters from translateY 24px, both 400ms cubic-bezier(0.2, 0, 0, 1) in pop-layout mode, while the pill shell itself rises from translateY 16px and opacity 0 over 250ms when it first appears. CDP captured the 250ms pill-shell rise four times.
- Night scene: a dimmer composition, a book-cover placeholder 36px by 55px with 6px radius, chapter outline rows with numbers, and a listening row showing elapsed and total time as tabular numerals with a thin progress track. Narration word highlighting may advance one word every 240ms in the mock paragraph, with a 1500ms pause and a three-second hold before the loop restarts, following the JS-measured narration timing.

Scene loop timings measured in JS for the internal simulations: desk loop waits 2600ms, speaks, waits 2000ms, types the thought, holds; train loop waits 800ms, highlights words at 240ms intervals, pauses 1500ms, then holds three one-second beats; night loop waits 1800ms, types, holds 5000ms. These are JS-measured values, not CDP events, and are labelled as such in section 8A.

## §5 Feature grid

A section headline in serif, centred, 40px growing to 60px on large screens, an invented promise about turning reading into doing, followed by a grid of six feature cards. The grid is one column on phones, two columns from 768px, with 24px gaps, inside the 1152px column. Each card: white surface, hairline border, 24px radius, 24px padding growing to 32px from 640px, a serif heading at 24px weight 560, a 16px muted paragraph of two lines, then a mock panel area about 288px tall with muted or tinted background, 16px radius, overflow hidden, and a bottom fade mask from transparent to the card surface over the last 64px so mock content appears to continue. The six invented features, in order:

1. Summary first: every article and book opens with a short summary whose key points jump to the paragraph that makes them. Mock: summary card with three bullet rows and a small "jump" arrow chip.
2. Always know what is next: the end of an article shows the next item and its outbound links, one tap away. Mock: next-up row plus two linked-article rows with favicon placeholders.
3. Paper books count: find a physical book by title or catalogue number and hang notes on a chapter outline. Mock: cover placeholder, numbered chapter rows, one chapter expanded with a note.
4. Listen to anything: natural narration follows word by word and pauses when you start talking. Mock: play button circle 36px, elapsed and total time, progress track, highlighted word in the paragraph.
5. Stay on top of it: Queue, Reading, Done, and Archived states grouped by your own tags. Mock: four state pills and grouped rows with tag chips in the tag colours from section 1.
6. Notes to next steps: connect your assistant tools so they can read your library and add to it. Mock: three generic tool rows with square logo placeholders and a permission line; name no real products, label them "Assistant A", "Assistant B", "Editor tool" or similar inventions.

Cards have no hover lift in the reference; keep them still. The only card motion is the shared 150ms colour transition on interactive rows inside mocks, and opacity transitions at 150ms on small reveal labels. CDP captured background-colour transitions at 150ms cubic-bezier(0.4, 0, 0.2, 1) on highlighted rows inside the mocks.

## §6 Questions accordion

A narrower column, maximum width about 768px, centred. The accordion tray is a muted surface panel, 32px radius, 8px padding, holding five rows with 8px gaps. Each row is a white card, hairline border, 16px radius. The header is a full-width button, 20px horizontal and 16px vertical padding, 18px weight 450 text left aligned, with a plus icon 18px at the right that rotates 45 degrees to become a close cross when open. The answer region animates height from 0 to auto and opacity from 0 to 1 over 250ms cubic-bezier(0.2, 0, 0, 1); the icon rotation uses the same 250ms token. CDP captured nine such 250ms events across accordion and stage interactions. Only one row opens at a time; opening a second closes the first. Closed regions are inert and removed from tab order. Answers are 16px, 20px side padding, 20px bottom padding, two to four sentences each, all invented: whether it is really free, when the phone companion arrives, which physical books work, what happens to voice recordings (transcribed, then deleted within seconds, text kept as the note), and whether assistant tools can connect. One answer may end with a quiet underlined link such as "Read the privacy note" pointing to a placeholder anchor. Under reduced motion the height animation duration becomes 0ms and rows snap open, following the JS-measured reduced-motion branch.

## §7 Closing call to action and footer

A centred closing section: serif headline 40px growing to 60px restating the free launch-year offer, one muted paragraph of two lines explaining that pricing later will be announced before anything changes, and the primary pill button again. Then the footer inside the 1152px column, top hairline border, 24px bottom padding: left, a copyright line with the fictional brand and the current year; right or below, a row of quiet 14px links (Updates, Plans, Guides, Privacy, Terms, Support) with 150ms colour transitions on hover, and a small maker line with a 20px round avatar placeholder and invented text such as "Built by a reader". A support line may invite writing to hello@marginalia.example, with a comma after the address so the sentence continues. Nothing in the footer is sticky, animated on scroll, or decorated beyond hairlines.

## §8A Motion Table

Sources are labelled per row. CDP means the event was captured in the headless Chromium Animation domain during load, scroll, hover, and click interaction (158 animation events total, 157 genuine after removing one 0ms artefact). CSS means measured in the stylesheet but not triggered in capture. JS means measured as literals in the script bundles. Library for all scripted motion is a Motion-style React animation library; the free alternative for every row is the Web Animations API (element.animate) or plain CSS transitions, which reproduce every value here without a dependency. Reduced-motion behaviour is stated per row; the global rule is that auto-advance, looping, and pulsing stop, and entrances become instant.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero container | opacity 0, translateY 8px to opacity 1, translateY 0 | 400ms, delay 0 | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: CSS animation | instant, fully visible | CDP 1 event |
| 2 | Stage at least 30 percent visible, timer | Scene panel swap | outgoing opacity 1 to 0, incoming opacity 0 to 1, wait mode | 250ms each; scene holds 14000ms desk, 17000ms train, 13000ms night | cubic-bezier(0.2, 0, 0, 1) | starts only while stage is in view | Motion library; free: WAAPI cross-fade | no auto-advance; tab clicks swap instantly | CDP 4 events; holds JS-measured |
| 3 | Scene change or tab click | Scene caption paragraph | opacity 0 to 1 | 150ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: CSS transition | instant | CDP 4 events |
| 4 | Tab click, tab hover | Scene tab pills | text and surface colour swap; outline colour on focus | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | none | CSS transition-colors utility | colour still swaps, no duration change needed | CDP 16 events |
| 5 | Listening state active in scene | Waveform bars, about 28 bars 2px wide | scaleY 0.25 to per-bar peak 0.25 to 1 to 0.25, infinite repeat | 600ms per cycle, delay index times 70ms stagger | ease-in-out (JS literal; CDP reported the rendered timing as linear segments) | runs only inside visible scene | Motion library; free: CSS keyframes with per-bar delay | bars rest at scaleY 0.25, no loop | CDP 28 events plus staggered restarts; JS-measured keyframes |
| 6 | Listening stops | Waveform bars | scaleY current to 0.25 | 150ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: CSS transition | instant | CDP 28 events |
| 7 | Listening state active | Recording dot 8px in 24px pale circle | opacity 1 to 0.4 to 1, infinite repeat | 2000ms per cycle | ease-in-out | none | Motion library; free: CSS keyframes | dot steady at opacity 1 | JS-measured; not isolated in CDP groups |
| 8 | Thought sequence in scene | Live transcript line, serif 24px | opacity 0 to 0.6 in, words appended every 260ms after 900ms, 500ms pause, opacity to 0 out | fade 150ms; word cadence 260ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library plus timers; free: WAAPI plus setTimeout | full sentence shown at once, no cadence | CDP 7 fade events; cadence JS-measured |
| 9 | Thought sequence completes | Tidied note card with 3px left bar | opacity 0, translateY 8px to opacity 1, translateY 0; exit opacity only | 400ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: WAAPI | instant | CDP 9 events |
| 10 | Note lines reveal in reader mock | Summary and note lines with 3px left bar | opacity 0, translateY 4px to rest; exit opacity only | 400ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: WAAPI | instant | JS-measured pattern, same token as row 9 |
| 11 | Voice pill appears | Floating pill shell, 56px tall | opacity 0, translateY 16px to rest; exit same reversed | 250ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: WAAPI | instant | CDP 4 events |
| 12 | Pill content swaps between scenes | Pill inner content | enter translateY 24px opacity 0 to rest; exit to translateY minus 24px opacity 0, pop-layout | 400ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: WAAPI | instant swap | JS-measured |
| 13 | Accordion header click | Answer region and plus icon | height 0 to auto, opacity 0 to 1; icon rotate 0 to 45 degrees | 250ms | cubic-bezier(0.2, 0, 0, 1) | none | Motion library; free: WAAPI height animation | duration 0ms, snap open | CDP 9 events shared with stage; JS-measured reduced branch |
| 14 | Hover on nav links, footer links, mock rows | Text links and highlighted rows | colour or background-colour to hover value | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | none | CSS transition-colors utility | unchanged | CDP 9 events |
| 15 | Hover reveal inside mocks | Small side label, opacity 0 to 1 | opacity only | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | none | CSS transition-opacity utility | label always visible or instant | CDP 2 events |
| 16 | System colour scheme changes | Whole page token set | light tokens to dark tokens | no transition specified; instant swap | none | none | CSS custom properties; free alternative is itself | unchanged | CSS-measured |
| 17 | Narration mock plays | Highlighted word in paragraph | highlight advances word by word | 240ms per word, 1500ms pause, three 1000ms holds | linear cadence | none | Timers; free alternative is itself | static highlight on first sentence | JS-measured, untriggered in capture |
| 18 | Reserved loader token | Any future loader | spring settle, visual duration 800ms, bounce 0 | 800ms visual duration | spring, bounce 0 | none | Motion library spring; free: WAAPI with a spring easing approximation | no loader animation | JS-measured token, unused on this page |

Motion tokens summary, exact: fast 150ms, base 250ms, slow 400ms, all with cubic-bezier(0.2, 0, 0, 1) for scripted motion; CSS utility transitions use 150ms cubic-bezier(0.4, 0, 0.2, 1). There are no CSS keyframe animations in the stylesheet at all; every loop is script-driven. There is no scroll-triggered reveal system beyond the stage visibility gate at 30 percent, no parallax, and no smooth-scroll library.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, and 1024px minimum-width steps, plus hover-capable media for underline hovers. Mobile capture at 390 by 844 confirmed the hero headline renders at 40px with no horizontal overflow.

- Below 640px: hero 40px, section headlines 40px, single-column feature grid, stage panel still 608px tall with the voice pill inset 12px from each side, tab row wraps or scrolls horizontally without shrinking text below 14px, accordion question text 18px, side padding 24px everywhere, major section gaps 96px.
- From 640px: hero 60px, card padding grows to 32px, pill inset 24px, caption and lead text unchanged.
- From 768px: feature grid becomes two columns; the stage mock may show its side transcript column, which is hidden below this width; queue and reader mocks gain their two-pane arrangements.
- From 1024px: hero 88px, closing headline 60px, major section gaps 128px, page bottom padding 128px, side labels inside mocks may appear offset to the left of note lines.
- Touch targets stay at least 36px tall for tabs and 44px for primary buttons at every width. The stage never causes horizontal scrolling; mock content is clipped by the panel radius.

## What does not exist

- No video element, no embedded player, no audio file; the waveform and narration are pure simulation. A code check of the served HTML found no video tags or media files.
- No pricing table, no plan comparison, no checkout, no currency amounts.
- No testimonials carousel, no logo wall, no statistics band, no newsletter form, no cookie banner in the captured page.
- No sticky header, no progress bar, no back-to-top control, no scroll-triggered fade-up system for sections or cards.
- No manual dark-mode toggle; scheme follows the system only.
- No real account functionality: log-in and start buttons lead nowhere functional in this recreation.
- No CSS keyframes in the stylesheet; do not invent spinner, skeleton, or shimmer animations.
- No search field, no library browser, no settings screen; the product itself is only mocked inside the stage and cards.

## Build

Build as one static page with semantic landmarks: header, main with hero section, stage section, feature section, questions section, closing section, and footer. Use a utility-first CSS approach or hand-written CSS with the tokens from section 1 as custom properties, swapping the dark token set inside a prefers-color-scheme media query and toggling a dark class from a tiny script that listens for scheme changes, matching the measured behaviour. Implement the stage as a small state machine: current scene index, auto-advance flag, visibility observer at 30 percent threshold, per-scene hold timers of 14000, 17000, and 13000ms, and per-scene internal simulation loops with the waits listed in section 4. Use a Motion-style animation library if available, otherwise the Web Animations API with the exact tokens: fast 150ms, base 250ms, slow 400ms, easing cubic-bezier(0.2, 0, 0, 1). Waveform bars are generated elements with per-bar peak heights and 70ms index delays. The accordion animates height between 0 and the measured content height, then releases to auto. All imagery is placeholder blocks with captions; covers keep a 36 by 55 proportion, favicons 20 by 20, avatars 20 by 20 round or 6px radius as specified. Invent every title, name, and sentence. Keep total script small and dependency-light; no smooth-scroll or carousel libraries.

## Verify

1. Header, hero, stage, six cards, five questions, closing section, and footer all render inside the 1152px column with 24px side padding and no horizontal overflow at 390px width; hero headline measures 40px there, 60px at 640px, 88px at 1024px.
2. Scene tabs switch scenes with a 250ms cross-fade and a 150ms caption fade; auto-advance cycles desk 14000ms, train 17000ms, night 13000ms only while the stage is at least 30 percent visible, and stops permanently after any tab click.
3. Waveform bars loop at 600ms ease-in-out with 70ms index stagger while listening, settle to scaleY 0.25 over 150ms when idle, and the recording dot pulses over 2000ms.
4. Transcript words appear every 260ms after a 900ms beat, pause 500ms, then the tidied note rises over 400ms from translateY 8px.
5. Accordion rows open one at a time with 250ms height and opacity animation and a 45-degree icon rotation; keyboard focus is visible and closed regions are inert.
6. Hover colour transitions on links, tabs, and mock rows measure 150ms cubic-bezier(0.4, 0, 0.2, 1).
7. Dark scheme swaps every token to the section 1 dark set with no leftover light surfaces; brand accent reads #f97316 in dark and #ea580c in light.
8. With reduced motion enabled: no auto-advance, no waveform loop, no dot pulse, accordion snaps, entrances are instant, and all content remains readable.
9. No real brand, person, book, article, company, price, or copied sentence appears anywhere; every image is a labelled placeholder; the only email-style address uses the reserved example domain mid-sentence.
10. No video element, pricing table, testimonial carousel, sticky header, or scroll-reveal system exists in the build.
