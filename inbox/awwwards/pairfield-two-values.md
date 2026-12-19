---
title: Pairfield — Two Values
sourceUrl: https://booleansequence.niceunderground.xyz/
siteType: Art, Culture & Media
author: tole
tags: generative, black, symbols, playground, monitors
---

# Pairfield — Two Values

## Role

You are a front-end developer building a single-page generative-art project site for Pairfield, a fictional real-time artwork by the fictional studio Lowtide Logic. The page is a long black scroll built around one idea: a field of thousands of tiny repeated symbols that knows only two values, and everything on the page — the hero, the concept text, three monitor views, a hands-on playground, and a festival record — is a different distance from which to look at that same field. Build exactly the sections specified here, in this order, with the fictional copy supplied. Add nothing that is not specified: no shop, no newsletter, no social feed, no extra pages.

## Goal

One self-contained page that feels like standing in front of a living instrument. The first viewport is a full-screen field of tiny blue and white symbols on black, with a slim top bar, a huge title, and a thin vertical readout down the right edge. Scrolling moves through a large concept statement, a wide aerial view of the field, four verbs, three monitor cards that travel sideways as the page scrolls, a playground where visitors pick their own two values, a full-screen view of that playground field, a festival installation record with three photograph placeholders, and a footer dominated by an enormous studio wordmark. All photography is labelled placeholder boxes; load nothing external, embed no video, and play no audio.

## Rules

- Use only the fictional artwork, studio, people, festival, copy, and contact details written in this prompt.
- Keep hex colours to the three measured values in the palette section. Every other colour is described in words and must be mixed or named from those words only; do not add further hex values anywhere, including shadows, gradients, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing. In particular, never invent a period for the continuous cell-flipping of the field, a duration for the click wave, or a timed duration for the sideways monitor travel.
- Respect reduced-motion preferences: when reduced motion is requested, skip the loading numeral, present the hero settled, stop the field, the marquee, the blinking indicator, and the scroll cue, reveal every section at once, and let the monitor cards be read as a plain stacked row with ordinary scrolling.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@pairfield.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: aerial view of the symbol field from directly above".
- No banner, popup, newsletter prompt, or chat widget appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values:

- Electric blue #0000ff: the bright blue symbols of the default greater-and-less-than field, the third monitor, and small accents.
- Signal red #ff0000: the red symbols of the plus-and-minus alphabet and the first monitor, and the error/recording accent.
- White #ffffff: body text on black, the pale symbols in every alphabet, and pill outlines.

All remaining colours are described in words only, because no further values were measured: the page ground is pure black; the zero-and-one alphabet pairs that same black with white; the full-screen playground view is a vivid lime green carrying white symbols; the vertical readout is small blue-grey text; the aerial panel and the three installation placeholders are muted blue-grey, pale lavender-grey, and light steel blue panels with dark label text. Mix tints for placeholder shading from these named colours in words only.

Typography by character only, never by name. Headings, the huge hero title, and the footer wordmark are a plain, bold, grotesque sans-serif, tight and confident, scaling fluidly so the hero title spans most of the viewport width and the footer wordmark spans all of it. Labels, readouts, control captions, and the tiny field symbols themselves are a small monospace, even and mechanical, mostly uppercase with wide letter spacing for section labels. Body copy is the same grotesque sans at a comfortable reading size with generous line height. The loading numeral is a very large, bold, slightly rounded sans, centred. Corners are square everywhere except the alphabet pills and playground controls, which are fully rounded. There are no icons beyond the symbols themselves: plus, minus, zero, one, greater-than, less-than, and slash are the entire iconography.

## Loading state

On load, a single enormous three-digit numeral sits centred in a panel over the dark field for a few seconds — a counting, settling intro — before the panel collapses away and the hero settles. The collapse is measured in the motion table: the numeral core squashes vertically, then the panel flattens almost to nothing, then it narrows away sideways, each step with its own timing and easing. The exact numerals shown during the count were not recorded as a sequence to reproduce, so a faithful build may show any three-digit count settling to rest, or present the hero settled directly; under reduced motion there is no numeral at all. No percentage, progress bar, or loading text accompanies it.

## Header and hero field

A slim top bar floats over the field in three parts. On the left, the wordmark "pair Field" in bold sans, white. In the centre, three pill buttons naming the alphabets: "+/- plus and minus", "0/1 zero and one", and ">/< greater and less than", each a thin white outline pill with small sans text. On the right, a quiet text button reading "Pause animations". The pills and the pause control drift slightly toward the pointer when hovered, with the measured magnetic follow in the motion table; the pause control stops the field, the marquee, and the blinking indicator, and its label state change itself has no recorded timing, so swap it plainly.

Behind and beneath everything, the hero is the field itself: a full-screen grid of tiny repeated greater-than and less-than symbols in electric blue and white on black, continuously alive. Cells flip their symbol, territories of one value grow, shrink, and trade places with the other, and the borders between territories ripple; the two values contaminate each other at the edges but never merge into a third thing. This continuous motion has no recorded period — it is a simulation, not a loop — so build it as a gentle, always-moving cellular field and never claim or hard-code a cycle duration for it. Clicking or tapping the field sends a wave outward from that point: the pattern and colours shift as the ripple passes and then settle back into the ordinary drift. The wave timing was not recorded, so keep it a plain expanding disturbance with no invented duration. Hovering or choosing a different alphabet pill re-skins the whole field — symbols and colours cross-mix into plus-and-minus in red and black, zero-and-one in black and white, or back to greater-and-less-than in blue and white — at the measured mix timing in the motion table.

Over the field, the hero type is arranged as an instrument panel. The title "pairField" sits in enormous bold sans, its letters rising into place on load with the measured stagger. Beneath it, the tagline: "A modern emblem of opposites. Two values, nothing else." A small uppercase instruction reads "CLICK THE FIELD TO SEND A WAVE THROUGH IT". Near the bottom, a quiet "scroll" cue with a thin vertical line that grows and shrinks in a measured repeating loop. Scattered as small mono annotations are the lines "contrasts that swap places, / > / never merge / <", "LOWTIDE LOGIC / GENERATIVE VISUALS", and "two values, nothing else". These annotations, the title, the top bar, and the pause control are revealed on load by a measured clip-path wipe with a short stagger. Down the right edge runs a thin vertical readout in tiny blue-grey mono, values stacked along the edge like telemetry: "altitude 840 m", "latitude 51.5074° N", "long 0.1278° W", "speed 3.20 m/s", "velocity 0.45 m/s", "angle 90°". The readout is decorative instrumentation; its live update behaviour was not recorded, so it may sit still with these values. A slow marquee strip of repeating mono text crosses the page somewhere in the hero-to-concept transition, travelling at the measured long period in the motion table; its exact wording beyond the two-values refrain was not pinned down, so repeat "two values, nothing else" separated by the current alphabet symbols.

## Concept

Below the hero, the concept section is large two-column text on black. The left column is the statement, set very large with the key phrases given their own lines: "CONCEPT — The system knows two values and nothing else." The right column is the explanation at reading size: "Elements enter the scene, attract one another, exclude one another, and leave it again, all following the same single rule. It is a modern emblem of opposites: a system of contrasts that swap positions and contaminate each other at their borders, but never merge." Lines reveal on scroll with the measured rising-line timings in the motion table, and small section labels are wiped in by the measured clip reveal. Nothing else lives in this section: no image, no button, no statistic.

## Seen from above

A single wide section: the line "Seen from above, it looks like a society." set large over a wide aerial panel of the field — thousands of tiny symbols resolving, at distance, into neighbourhoods, borders, and migrations. In this build the aerial view is a labelled placeholder panel in muted blue-grey with white symbols and the label "Placeholder: aerial view of the symbol field from directly above", spanning the full content width at a wide cinematic ratio. The copy wipes in on scroll at the measured clip timing. There is no caption beyond the headline and the placeholder label.

## One rule, four verbs

The headline "One rule, four verbs." introduces four short columns, one per verb, each with a large step number, the verb as a heading, and one or two sentences. The fictional copy is: "01 Enter — A new element appears at the edge of the field and takes a value."; "02 Attract — Elements of the same value drift toward one another and gather."; "03 Exclude — Elements of the opposite value push apart and defend their border."; "04 Leave — An element that can no longer hold its place exits the scene." The step numbers change background and colour at the measured timings as each step becomes active during scrolling, and each step paragraph opens and closes with the measured height and opacity timings. A canvas-like panel behind or beside the columns — a labelled placeholder reading "Placeholder: rule diagram field" — is wiped in on scroll at the measured clip timing. Keep the four columns equal, quiet, and text-led.

## Monitors

The headline "The alphabet changes, the rule stays." introduces three large monitor cards. On desktop the section is pinned: as the visitor scrolls down, the three cards travel sideways across the viewport in sequence, so vertical scrolling moves through the monitors horizontally. That travel is scroll-linked with no recorded timed duration; never invent one, and under reduced motion or on narrow screens present the cards as a plain stacked sequence instead. Each card is a dark monitor frame filled with a live-looking symbol field in its alphabet, with a caption block and a fullscreen control:

- Card one: "Plus and minus — monitor 1", "SIGNS + -", "COLOURS red, black", a field of red and black plus and minus symbols, and the control "View monitor 1 fullscreen".
- Card two: "Zero and one — monitor 2", "SIGNS 0 1", "COLOURS black, white", a field of black and white zeros and ones, and the control "View monitor 2 fullscreen".
- Card three: "Greater and less than — monitor 3", "SIGNS > <", "COLOURS blue, white", a field of electric blue and white angle brackets, and the control "View monitor 3 fullscreen".

The individual monitor fullscreen views are not part of this build: the controls are labelled buttons that may open a plain full-screen version of that card's field, or remain in-page anchors, but no additional content may be invented behind them. Card frames are wiped in on scroll at the measured clip timing. Small indicator bits beside the cards change background at the measured short timing as the active monitor changes.

## Playground

The headline "Pick two values. The rule does the rest." introduces the playground: a live field panel on the left, roughly square, and a column of controls on the right. The controls, top to bottom, are: a "VALUES" pair showing "TRUE" and "FALSE" as the two chosen values; sliders or steppers labelled "NOISE GRAIN", "CELLS ACROSS", and "SPEED"; a "random" button that re-rolls the values; a "View your sequence fullscreen" button; a "save png" button; and a small live indicator reading "^ / v / live". The field responds to the controls — grain, density, and speed visibly change the simulation — but no control timing was recorded beyond the alphabet tag transitions in the motion table, so state changes are plain and immediate. The two value tags flip between their faces with the measured transform timing whenever the values change. Hovering "random" or "View your sequence fullscreen" showed no obvious visible change, so give them no invented hover effect beyond a focus outline. The "save png" download behaviour is not part of this build; the button is a labelled control only and must not trigger an invented export flow.

## Playground fullscreen

Activating "View your sequence fullscreen" opens a full-screen overlay: the visitor's field at viewport scale, rendered as white slash symbols on vivid lime green, edge to edge, with a small "esc ×" control at the top right. Escape and the close control both dismiss it and return focus to the button that opened it. The overlay's opening and closing timings were not recorded, so it appears and disappears plainly, with no invented transition. Nothing else is in the overlay: no caption, no toolbar, no watermark.

## Festival record

A record section documents a fictional festival installation. The title "Northlight Assembly 2028" rises letter by letter on scroll at the measured stagger, with a subtitle beneath it and a small blinking recording indicator that fades away shortly after the section arrives, at the measured timings. The introductory line reads: "pairField was part of Northlight Assembly 2028, a diffuse festival of contemporary art, design, and architecture." Below it, two detail blocks in small mono label-and-value rows. The festival block: "FESTIVAL Northlight Assembly, second edition / DATES 7 and 8 October 2028 / WHERE Harbour Quarter, Northmere / VENUE Secret location / THEME Threshold / ORGANISED BY Harbour Quarter Design Association / DIRECTION AND CURATION Elena Marr / PROGRAMME about 80 artists and designers, 20+ locations / SUPPORTED BY Northmere Arts Foundation". The work block: "WORK pairField / ARTIST Lowtide Logic (Mara Voss) / MEDIUM generative visuals, real time / SETUP 3 monitors / ALPHABETS +/- 0/1 >/< / RULE one". A caption line reads "the three alphabets, left to right: greater and less than, zero and one, plus and minus". Three installation photograph placeholders follow, labelled "Placeholder: three monitors showing the alphabets in a dark gallery", "Placeholder: visitors silhouetted against the blue field", and "Placeholder: close view of the red plus-and-minus monitor". Their masks clear in a scattered, random order at the measured stagger. The detail rows rise in with the measured stagger. There is no video in this section and none may be added.

## Footer

The footer is dominated by the studio wordmark "LOWTIDE LOGIC" in enormous bold sans spanning the full width, white on black. Above or below it, the closing lines: "Two values, nothing else. Everything else is how they combine." Then the credits in small mono: "Concept, design, code — Lowtide Logic (Mara Voss)", the contact address hello@pairfield.example, the handle "@lowtidelogic" as plain text, and a quiet "start over" control that returns the visitor to the top of the page. The wordmark, credits, and footer top rise and fade in together on scroll at the measured timing and stagger. There is no sitemap, no newsletter form, and no further navigation.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. Delays and staggers are part of the effect where listed. Anything marked not recorded must stay still or change state plainly; do not invent a value for it. Rendered observation at desktop and mobile sizes confirmed the stylesheet timings below — the tag flip, the step-number change, the indicator bits, and the blinking recording light all ran at exactly their measured values on both sizes — while the larger choreography (loader, hero entrance, alphabet mix, scroll reveals) is carried by script literals, and the field simulation itself produced no timed animation entries at all, which is why its motion is honestly not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Loading numeral core | Squashes vertically to nothing | 350 ms | power3.in |
| Page load | Loading panel | Flattens almost fully, starting slightly before the core finishes | 500 ms, offset -50 ms | power4.in |
| Page load | Loading panel | Narrows sideways to nothing | 320 ms | power3.in |
| Page load | Generative field | Field intro settles into the hero | 1800 ms | expo.out |
| Page load | Hero title letters | Letters rise from below their line, staggered | 1200 ms, stagger 40 ms | expo.out |
| Page load | Hero annotations, top bar, pause control, indicator bits | Clip-path wipe reveal, staggered | 900 ms, stagger 50 ms | expo.inOut |
| Auto | Scroll cue line | Grows and shrinks in a repeating yoyo loop | 1000 ms loop | not recorded |
| Auto | Generative field cells | Cells flip symbols; territories grow, shrink, trade places; borders ripple | not recorded | not recorded |
| Click / tap | Generative field | Wave ripples outward from the point touched; pattern and colours shift, then settle | not recorded | not recorded |
| Alphabet change | Generative field | Symbols and colours cross-mix between alphabets | 1150 ms | power2.inOut |
| Hover | Alphabet pills, tags, pause control | Magnetic drift toward the pointer | 400 ms | power3.out |
| Auto | Marquee strip | Travels half its width and repeats, constant speed; speed changes ease separately | 38 s loop, 300 ms speed change | none |
| Value change | Playground value tags | Tag faces flip over | 450 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| State change | Indicator bits | Background colour changes as the active monitor changes | 200 ms | ease |
| Scroll | Step numbers | Background and text colour change as each verb activates | 300 ms each | ease |
| Scroll | Step paragraphs | Height opens and closes; opacity follows | 500 ms height, 300 ms opacity | cubic-bezier(0.7, 0, 0.2, 1) height |
| Auto | Recording indicator | Blinks in hard steps, repeating | 1200 ms loop | steps(2, jump-none) |
| Scroll | Aerial section copy | Clip-path wipe reveal | 1100 ms | expo.inOut |
| Scroll | Rule diagram panel | Clip-path wipe reveal | 1400 ms | expo.inOut |
| Scroll | Monitor card frames | Clip-path wipe reveal | 1200 ms | expo.inOut |
| Scroll | Monitor cards | Pinned section travels sideways as the page scrolls down | not recorded | not recorded |
| Scroll | Festival title letters | Letters rise into place, staggered | 1300 ms, stagger 70 ms | expo.out |
| Scroll | Festival subtitle | Rises and fades in | 1000 ms | expo.out |
| Scroll | Recording indicator | Fades out shortly after the section arrives | 200 ms, delay 750 ms | not recorded |
| Scroll | Installation placeholders | Masks clear in scattered random order | 1 ms each, stagger amount 900 ms from random | not recorded |
| Scroll | Festival detail rows | Rise and fade in, staggered | 800 ms, stagger 50 ms | expo.out |
| Scroll | Lined text blocks | Lines rise from below their masks, staggered | 1200 ms, stagger 80 ms | expo.out |
| Scroll | Revealed text blocks | Lines rise from below their masks, staggered | 1000 ms, stagger 50 ms | expo.out |
| Scroll | Section labels | Clip-path wipe reveal | 900 ms | expo.inOut |
| Scroll | Footer wordmark, credits, footer top | Rise and fade in, staggered | 1000 ms, stagger 60 ms | expo.out |
| Open / close | Playground fullscreen overlay | Appears and disappears plainly; Escape closes | not recorded | not recorded |
| Hover | Playground random and fullscreen buttons | No obvious visible change | not recorded | not recorded |

## Responsive

The layout was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844; the page is very long on both, slightly shorter on mobile. At the mobile size the same stylesheet timings ran — the value-tag flip, the step-number colour change, and the blinking recording indicator — while the indicator-bits background change was not observed there, so treat the bits as a desktop enhancement that may simply be absent or still on small screens. Preserve the hierarchy at every width: top bar first, hero field and title dominant, then concept, aerial panel, four verbs, monitors, playground, festival record, and footer in that order. On narrow screens let the three alphabet pills wrap beneath the wordmark rather than squeezing, keep "Pause animations" reachable on the first screen, stack the concept columns, stack the four verbs, present the three monitor cards as a vertical sequence instead of sideways travel, and stack the playground controls beneath the field panel with every control full-width and tappable. The vertical readout may shrink to fewer values or move to a horizontal strip under the hero on small screens, but must never overlap the title. The footer wordmark scales down to fit the width without horizontal scrolling. Hover-only behaviour, including the magnetic drift, must degrade to plain tap and focus states on touch screens. Exact small-screen spacing, pill wrapping points, and card sizes beyond those rendered observations were not verified; make conservative choices that keep the order and hierarchy above, avoid horizontal scrolling at 390 px wide, and do not claim pixel-level small-screen fidelity.

## What does not exist

- No shop, ticketing, pricing, or merchandise anywhere.
- No newsletter signup, contact form, account, or login; the only contact route is the .example address in the footer.
- No separate pages for the concept, monitors, playground, or festival; everything is this one scrolling page plus the playground fullscreen overlay.
- No invented content behind the monitor fullscreen controls, and no working image-export flow behind "save png".
- No video, audio, or sound toggle; the festival record is text and labelled placeholders only.
- No real photography, logos, or external media; labelled placeholders and the symbol field only.
- No invented period for the field simulation, click wave, sideways monitor travel, or fullscreen overlay, and no invented hover effect for the playground buttons.
- No statistics, visitor counts, awards list, press quotes, or client names beyond the fictional festival record above.
- No banner, popup, or chat widget.

## Build

One self-contained page with semantic landmarks: a header top bar, a main column of labelled sections in the specified order, and a footer. Custom properties for the three measured colours, with black, lime green, and the blue-grey tones carried as named colours in words. The field is a canvas or a grid of symbol cells driven by a two-value simulation — enter, attract, exclude, leave — rendered in the current alphabet; it must pause when "Pause animations" is active, when the tab is hidden, and under reduced motion, where a still field is shown instead. The alphabet pills are real buttons with a pressed state; the playground controls are real form controls with visible labels; the fullscreen overlay is a labelled dialog that traps focus, closes on Escape and on its close control, and returns focus to its opener. Every placeholder carries a text alternative, every control is keyboard reachable with a visible focus outline, and the page works with scripting disabled as a black page with a still symbol grid, all copy readable in order, and the monitor cards stacked.

## Verify

Check the finished page against this prompt: black ground edge to edge with the blue and white symbol field alive behind the hero; top bar with wordmark, three alphabet pills, and pause control; enormous title rising letter by letter at 1200 ms with 40 ms stagger; loading numeral collapsing at 350, 500, and 320 ms or the hero presented settled; alphabet changes cross-mixing over 1150 ms; magnetic pill drift at 400 ms on fine pointers only; marquee travelling at a 38 s loop; vertical readout down the right edge with the fictional telemetry values; concept in two large columns; aerial placeholder under its headline; four verbs with step numbers changing at 300 ms and paragraphs opening at 500 ms; three monitor cards travelling sideways under scroll on desktop and stacking on mobile, each with its signs, colours, and fullscreen control; playground with values, grain, cells, speed, random, fullscreen, and save controls, value tags flipping at 450 ms; lime-green slash overlay with "esc ×", closing on Escape; festival record with blinking indicator at 1200 ms, detail rows, and three labelled placeholders clearing in random order; footer wordmark spanning the width with credits, the .example contact, and "start over"; only the three measured hex values anywhere; no external media, no real brand or people names, no addresses other than .example; reduced-motion mode showing everything settled with a still field; and a 390 px wide layout with no horizontal scrolling and every control tappable.
