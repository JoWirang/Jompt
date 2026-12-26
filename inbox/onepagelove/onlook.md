---
title: Gatewatch Menu Bar
sourceUrl: https://onlook.cam/
siteType: Tech & SaaS
author: agot
tags: desktop-app, camera, menu-bar, dark-ui, product-demo
---

# Gatewatch Menu Bar

## Role

You are a senior front-end engineer and motion designer building a single-page product site for a fictional desktop utility. You work from measured values, not vibes: every duration, delay, easing curve, colour, and size in this specification was captured from a rendered page, measured in its stylesheet, or read from its script literals, and each motion row in section 8A is labelled with its source in the trust order rendered capture first, stylesheet second, script third. Where a state was never triggered during capture, the row says so honestly instead of pretending it was observed. Reproduce the structure, proportions, and motion character faithfully, but write all copy for the fictional brand named here and use labelled media placeholders wherever the reference used photography or video.

## Goal

Build one self-contained page for Gatewatch, a fictional desktop app that puts household doorbell and garden camera feeds into the operating system menu bar. The page must feel like a live product demonstration rather than a brochure: a full-viewport dark hero stages a simulated desktop with a translucent menu bar at the top, a dock at the bottom, a scripted cursor that clicks the app icon, a camera popup that opens, a notification that slides in, and an expanded live view. Below the hero, a features section presents a large app window with a grid-versus-single toggle, three sub-features, an activity-log scrubber card, and a privacy card with a pulsing chrome sphere. A frequently-asked-questions accordion and a quiet footer close the page. The visitor should understand the product in the first five seconds, watch the demo loop without touching anything, and find exactly one clear download call to action.

## Rules

- Fictional brand only: the product is Gatewatch, the contact address is hello@gatewatch.example, and every camera name, room name, and quote on the page is invented for this build.
- No real company, product, operating system, camera brand, person, city, or price may appear anywhere in the page, its code, its class names, or its asset names.
- All media are labelled placeholders: gradient panels with a centred caption such as "Placeholder: garden camera feed" replace every photograph and video. Never hotlink or embed external media.
- Motion is specified in milliseconds with named easing curves. No vague words such as smooth, snappy, or gentle may substitute for a number anywhere in code comments or documentation.
- Respect prefers-reduced-motion: the reference collapses animation and transition durations to 0.01ms, runs each animation once, and restores automatic scroll behaviour; reproduce that contract exactly.
- The page is a single self-contained document with no build step, no framework requirement, and no network dependency beyond system fonts. A free alternative for every library suggestion is plain CSS transitions, CSS keyframes, and vanilla script with IntersectionObserver and requestAnimationFrame.
- Accessibility is not optional: the accordion uses real buttons with aria-expanded, the toggle uses aria-pressed, focus outlines stay visible on the dark background, and body text keeps at least a 4.5 to 1 contrast ratio against the page background.
- Honest caveat for the builder: this specification was produced without a live interactive browser session. States that capture did not trigger are labelled stylesheet-measured or script-measured in section 8A, and the mobile layout was confirmed by a rendered 390 by 844 pass plus stylesheet media queries.

# Replica Specification

## §1 Palette and type

The page is a near-black stage with warm cream text, one restrained grey scale for chrome, and a single warm yellow reserved for the activity playhead. Use these exact values:

- Page and hero background: #101112.
- Primary cream text: #f2e8d0.
- Headline gradient: #ffffff at 0 percent to #e1dedb at 100 percent, clipped to the text.
- Hero paragraph: #f4e8cd at 80 percent opacity.
- Feature title grey: #eaebec.
- Muted footer and caption grey: #7a7f86, with secondary greys #888c90, #878c92, and #777d8c for labels and timestamps.
- Hairline and card edge grey: #353636 and #282929.
- Menu bar fill: #101112 at 16 percent opacity with an 8px backdrop blur.
- Notification and popup surfaces: #1d2629 family tones over the dark stage, with white text at full strength for titles and grey for secondary lines.
- Playhead and motion label accent: #ffe875, deepening to #ffdf60 and #fdcb00 at the handle, with #ffd700 as the solid active state.
- Alert dot red: #ff4650, used once, small, and never as a background.
- Pale blue-grey poster tone behind camera placeholders: #d9dfea, with #bfc5d1 for its edge.

Typography is a single system sans stack throughout: system-ui, "Helvetica Neue", Arial, sans-serif, standing in for the reference system font without naming it. Weights are restrained: 590 for the hero headline and small badge text, 500 for feature titles and the hero paragraph, 400 for body and footer. The hero headline is 80px with 110 percent line height and -0.8px letter spacing, centred, two lines. The hero paragraph is 20px on a 26px line with -0.2px letter spacing and a 600px maximum width. Feature titles are 48px on a 48px line with -0.48px letter spacing. Card headings sit near 20px, sub-feature headings near 17px to 18px, body copy 15px to 16px, menu bar and dock labels 12px to 14px, and the smallest badge text 11px to 12px at weight 590. Letter spacing tightens slightly at every size, roughly -0.01em, which is what makes the page feel like native desktop chrome rather than a web page.

## §2 Simulated desktop hero

The hero occupies exactly 100vh, full width, overflow hidden, background #101112, and establishes its own stacking context so the sheen on the call-to-action button blends only inside the button. A full-bleed placeholder panel labelled "Placeholder: dusk garden backdrop" sits behind everything at low contrast so the cream text stays legible. Centred in the viewport is a column: the two-line headline "Your gate, in your menu bar", the paragraph "Live views, motion alerts, and instant replay, one click from wherever you are working", and a pill call-to-action labelled "Download for desktop" with a small leading icon slot and a trailing arrow that is hidden until hover. The headline enters with a 1000ms fade rising 6px, delayed 200ms. The call to action follows with the same 1000ms rise delayed 600ms. The paragraph waits until 2200ms, and an email capture row plus a follow link arrive at 2500ms and 2400ms respectively, so the first two seconds belong to the headline, the button, and the staged desktop demo described next. Nothing in the hero scrolls, parallaxes, or reacts to the pointer except the button hover and the scripted demo; the stillness is deliberate and makes the demo the only moving thing on screen.

## §3 Menu bar, popup, notification, and expanded view

Across the top sits a 34px translucent menu bar: app name at the left, then four short menu labels, then a right-aligned group containing a clock, a status icon button, and the Gatewatch icon button that the demo will click. The bar fades in over 800ms from 8px above its resting place, delayed 300ms. The Gatewatch icon button starts collapsed and, when the demo activates it at 3350ms, grows in width over 500ms with cubic-bezier(0.4, 0, 0.2, 1) while its opacity eases out over 450ms delayed 50ms; its hover background cross-fades in 150ms. A sheen sweeps upward through the icon on hover over 900ms, rising from 100 percent below to 200 percent above while fading in by 20 percent and out after 80 percent.

Below the bar, anchored to the right, is the camera popup: a rounded dark panel listing three invented cameras, "Front gate", "Garden", and "Side path", each a 120px tall tile with a placeholder feed, a name, and a live badge. The popup enters by scaling from 0.88 to 1 while fading in, 400ms with an overshoot curve cubic-bezier(0.34, 1.2, 0.64, 1), and leaves by scaling to 0.92 while fading out over 300ms. Tiles respond to hover by scaling with the same overshoot family over 300ms cubic-bezier(0.34, 1.2, 0.64, 1). Clicking a tile expands it into a 256px tall live view that fades in from scale 0.96 over 400ms cubic-bezier(0.34, 1.1, 0.64, 1), with microphone and speaker control glyphs in its corner, and closes with a plain 300ms fade.

A desktop-style notification card also lives in the hero: small app icon, the line "Someone is at your garden gate", and a timestamp. It slides in from 120 percent to the right while fading, 500ms cubic-bezier(0.34, 1.1, 0.64, 1), and slides back out over 350ms. The demo alternates two variants on a loop: in one, the scripted cursor travels to the menu bar icon, clicks at 1500ms after a 1400ms hover, and the popup opens at 1650ms; in the other, the notification arrives first, is hovered at 2500ms, and is clicked to open the same popup. The cursor itself is a small arrow glyph that glides between targets with left and top transitions of 700ms, 900ms, and 1200ms on cubic-bezier(0.25, 0.46, 0.45, 0.94) depending on distance, fades in over 250ms, swaps to a grab glyph over the scrubber, and performs a click press that scales to 0.8 at 40 percent of a 200ms cycle. A second demo variant runs through the dock, described next, and the whole sequence restarts after a 2000ms pause, gated by an IntersectionObserver so it only runs while the hero is on screen.

## §4 Dock

Centred at the bottom of the hero is a translucent dock: a row of small generic app-icon placeholders with the Gatewatch icon among them, a running indicator dot beneath it, and magnification on hover. The dock fades in over 900ms delayed 1400ms and its width animates over 450ms cubic-bezier(0.4, 0, 0.2, 1) as icons grow. Small icons transition transform over 200ms ease; during the scripted intro this transition fired hundreds of times in capture as the magnification field swept across the row, which is the signature motion of the page and must be preserved: neighbours scale down in a smooth falloff from the hovered icon, driven per frame, with the 200ms ease smoothing each step. The Gatewatch icon cross-fades from its monochrome state over 300ms ease-out to a lit state over 250ms ease-out while scaling with a spring overshoot, 380ms cubic-bezier(0.34, 1.56, 0.64, 1). When clicked in the demo it presses with a 420ms keyframe that scales to 1.27 and rotates -3 degrees at 55 percent before settling upright at full size, then bounces with a 400ms ease-out hop of -12px at 40 percent. The running indicator fades in over 300ms ease at 3250ms, the menu bar icon appears at 3350ms, and the dock intro hands off to the popup sequence, so the visitor sees the app launch and open its cameras in one continuous story.

## §5 Features window and toggle

Below the hero, on the same #101112 ground, the features section opens with a 48px title, "At home on your desktop", in which one word is replaced by a small inline glyph that rises into place when scrolled into view: transform 700ms cubic-bezier(0.22, 0.61, 0.36, 1) with opacity 500ms ease-out. The section container is capped at 1216px, uses content-visibility auto with a 2800px intrinsic size hint so below-fold rendering never competes with the hero demo, and the title block sits 120px below the hero. The centrepiece is a large app window placeholder showing the camera list beside a live feed, with a segmented toggle switching between grid and single views. The toggle thumb slides over 420ms cubic-bezier(0.5, 0.05, 0.2, 1), its labels cross-fade colour on the same 420ms curve, and the grid and single panels cross-fade opacity over 380ms cubic-bezier(0.4, 0, 0.2, 1). Two muted looping placeholder video panels, labelled "Placeholder: rear camera feed", fill the single view; they autoplay muted, loop, and pause off screen. Microphone and speaker glyphs overlay the feed corner as inert controls.

Beneath the window, three sub-features sit in a 872px row with 48px gaps, each an icon, a heading, and two lines of copy: "Every camera, one click" for opening any feed from the menu bar, "Never miss a thing" for native notifications, and "Two-way talk" for speaking to the door from the desk. They are static once revealed; no hover lift, no tilt, no shadow change. The restraint matters: motion budget is spent on the demo, the toggle, and the two cards that follow.

## §6 Activity log and privacy cards

Two large cards, each 480px tall, carry the remaining features. The activity card shows a timeline scrubber over a placeholder poster frame: hour ticks, a yellow playhead with a "Motion detected" pill centred above it, and a draggable handle. Dragging or auto-playing moves the playhead across the track; the handle scales on hover over 200ms ease, the playhead fill and opacity ease over 300ms, and the pill cross-fades its background, shadow, and colour over 300ms, turning solid #ffd700 while scrubbing. A scripted cursor demonstrates the scrub when the card enters view, swapping from arrow to grab glyph with a 400ms opacity fade on the cursor and 200ms on the grab state. Event rows under the track list invented entries with times and durations, and the poster frame swaps as the playhead passes each event, simulating clip replay without real video.

The privacy card states "Nothing leaves your desk" beside a chrome sphere: a circle with a vertical light-to-shadow-to-light gradient and a 3px gradient stroke, circled by two expanding pulses. When the card is in view, a pulse scales from 0.6 to 2.1 while fading, 2500ms cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite, and a halo scales from 0.9 to 2.2 while blurring from 0px to 6px on the same 2500ms curve. A field of small dots around the sphere ripples with a 1500ms ease-in-out opacity cycle, staggered per dot by script-computed delays between roughly 120ms and 2200ms; capture recorded 170 starts of this ripple, so implement it as one keyframe with per-dot delay custom properties, paused until the card is visible. Under reduced motion both pulses are removed entirely and set to opacity 0.

## §7 Questions and footer

The questions section begins 120px below the cards with a two-line 48px heading, "Frequently asked questions", and seven invented questions covering what the app is, whether it is official, system requirements, credential safety, recorded clips, upstream changes, and missing audio. Each item is a button row with a chevron; the open item expands with grid-template-rows over 350ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity over 300ms ease, and inner padding over the same 350ms curve, while the chevron rotates on a 300ms transform with the same curve and its colour eases in 150ms. Only one item opens at a time, and clicking the open item closes it. The hover state is a background pill that bleeds 16px outward via negative margins so text never shifts, cross-fading in 150ms ease. Answers are plain paragraphs, two to four sentences, honest about independence from camera makers and about credentials going directly to the camera service.

The footer is quiet: a centred brand icon with a slow shimmer that sweeps every 6000ms ease-in-out, holding off-screen for most of the cycle, then a row with a copyright line, Download, Privacy, and Follow links whose colours ease in 150ms, and a small-print paragraph explaining that Gatewatch is an independent fictional product. The email capture in the hero and the footer share the same 400ms opacity cross-fade between form and success message. No newsletter modal, no cookie banner, no chat widget, and no back-to-top button exist anywhere on the page.


## §8A Motion Table

Source labels: CDP means the event was recorded in the rendered capture at 1920 by 1000 with scripted scrolling; CSS means measured in the stylesheet but not triggered during capture; JS means a script literal or timer. Rendered easing note: the capture reports linear for CSS keyframe animations whose stylesheet declares ease-out or a cubic-bezier curve, because the animation domain exposes the composite timing differently; the declared curve is the one to implement, and rows affected say "rendered linear, declared" with the declared value. Transition rows report their true curve in capture.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Hero headline on load | opacity 0, translateY 6px to opacity 1, translateY 0 | 1000ms, delay 200ms | rendered linear, declared ease-out | CDP |
| 2 | Hero call to action on load | opacity 0, translateY 6px to opacity 1, translateY 0 | 1000ms, delay 600ms | rendered linear, declared ease-out | CDP |
| 3 | Menu bar on load | opacity 0, translateY -8px to opacity 1, translateY 0 | 800ms, delay 300ms | rendered linear, declared ease-out | CDP |
| 4 | Dock on load | opacity 0 to 1 | 900ms, delay 1400ms | rendered linear, declared ease-out | CDP |
| 5 | Dock icon magnification sweep during demo and hover | transform scale falloff across neighbours | 200ms per step, continuous stagger by distance | ease | CDP, 420 starts |
| 6 | Scripted cursor travel between targets | left and top between waypoints | 700ms, 900ms, and 1200ms by distance, no delay | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP |
| 7 | Scripted cursor click press | scale 1 to 0.8 at 40 percent to 1 | 200ms | rendered linear, declared ease | CDP |
| 8 | Menu bar icon button activation | width collapsed to open, opacity 0 to 1 | width 500ms; opacity 450ms, delay 50ms | cubic-bezier(0.4, 0, 0.2, 1); ease-out | CDP |
| 9 | Icon sheen on hover | translateY 100 percent to -200 percent, opacity 0 to 1 to 0 | 900ms | rendered linear, declared ease-in-out | CDP |
| 10 | Camera popup open | opacity 0, scale 0.88 to opacity 1, scale 1 | 400ms | rendered linear, declared cubic-bezier(0.34, 1.2, 0.64, 1) | CDP |
| 11 | Camera popup close | opacity 1, scale 1 to opacity 0, scale 0.92 | 300ms | rendered linear, declared ease | CDP |
| 12 | Camera tile hover | scale 1 to hover scale | 300ms, one interrupted run measured 214ms | cubic-bezier(0.34, 1.2, 0.64, 1) | CDP |
| 13 | Expanded live view open | opacity 0, scale 0.96 to opacity 1, scale 1 | 400ms | rendered linear, declared cubic-bezier(0.34, 1.1, 0.64, 1) | CDP |
| 14 | Notification slide in | translateX 120 percent, opacity 0 to 0, opacity 1 | 500ms | cubic-bezier(0.34, 1.1, 0.64, 1) | CSS, variant not captured |
| 15 | Notification slide out | translateX 0, opacity 1 to 120 percent, opacity 0 | 350ms | ease | CSS |
| 16 | Dock icon click press | scale 1 rotate 0 to scale 1.27 rotate -3deg at 55 percent to scale 1.27 rotate 0 | 420ms | cubic-bezier(0.2, 0, 0.2, 1) | CSS |
| 17 | Dock icon bounce | translateY 0 to -12px at 40 percent to 0 | 400ms | rendered linear, declared ease-out | CDP |
| 18 | Dock running indicator | opacity 0 to 1 | 300ms, shown at 3250ms | ease | CDP |
| 19 | Features title glyph on scroll into view | translateY offset and opacity 0 to rest and 1 | transform 700ms; opacity 500ms | cubic-bezier(0.22, 0.61, 0.36, 1); ease-out | CDP |
| 20 | Grid and single toggle thumb | translateX between segments | 420ms | cubic-bezier(0.5, 0.05, 0.2, 1) | CDP |
| 21 | Toggle label colour | muted to active | 420ms | cubic-bezier(0.5, 0.05, 0.2, 1) | CDP |
| 22 | Grid and single panel cross-fade | opacity 0 to 1 and reverse | 380ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP |
| 23 | Privacy pulse halo | scale 0.6 opacity 0 to scale 2.1 opacity 0, peak opacity 0.85 at 15 percent | 2500ms infinite | rendered linear, declared cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP |
| 24 | Privacy blur halo | scale 0.9 opacity 0.5 blur 0 to scale 2.2 opacity 0 blur 6px | 2500ms infinite | rendered linear, declared cubic-bezier(0.25, 0.46, 0.45, 0.94) | CDP |
| 25 | Privacy dot ripple | opacity 0.14 to 1 at 34 percent to 0.3 at 60 percent | 1500ms infinite, per-dot delays about 120ms to 2200ms | rendered linear, declared ease-in-out | CDP, 170 starts |
| 26 | Footer icon shimmer | background position above icon to below by 25 percent, then hold | 6000ms infinite | rendered linear, declared ease-in-out | CDP |
| 27 | Call to action hover, icon and label | icon opacity and transform; label transform; arrow opacity and transform delayed 50ms | 300ms and 350ms; arrow delay 50ms | ease; cubic-bezier(0.22, 0.61, 0.36, 1) | CSS |
| 28 | Call to action shine on hover | background position 150 percent to -70 percent by 37 percent, then hold | 3000ms infinite | ease-in-out | CSS |
| 29 | Hero paragraph, coming-soon label, email row, follow link on load | opacity 0, translateY 6px to rest | 1000ms each, delays 2200ms, 1400ms, 2500ms, 2400ms | ease-out | CSS |
| 30 | Coming-soon text shimmer | background position 100 percent to 0 by 30 percent, hold, return | 5000ms, delay 3000ms, infinite | ease-in-out | CSS |
| 31 | Questions accordion expand | grid rows 0fr to 1fr, opacity 0 to 1, padding grows | 350ms; opacity 300ms | cubic-bezier(0.22, 0.61, 0.36, 1); ease | CSS |
| 32 | Questions chevron and hover pill | chevron rotate; pill background fade | 300ms; 150ms | cubic-bezier(0.22, 0.61, 0.36, 1); ease | CSS |
| 33 | Activity playhead, label, and handle | fill, opacity, background, shadow, colour; handle scale | 300ms; handle 200ms | ease | CSS |
| 34 | Scrub cursor glyph swap | arrow opacity out, grab opacity in | 400ms; 200ms | ease | CSS |
| 35 | Email form to success swap | opacity cross-fade both directions | 400ms | ease | CSS |
| 36 | Demo sequence timers | hover at 1400ms, click at 1500ms, popup at 1650ms, notification hover 2500ms, dock dot 3250ms, menu icon 3350ms, restart after 2000ms | as listed, one scripted stagger chain | n/a, class toggles drive rows above | JS |
| 37 | Clock update | minute text refresh | every 1000ms, paused while document hidden | n/a | JS |
| 38 | Reduced motion contract | all durations collapse, iteration count 1, scroll auto, pulses removed | 0.01ms | n/a | CSS |

Filled rows: 26 of 38 rows were recorded in the rendered capture, including 633 total animation events dominated by the dock magnification sweep and the privacy dot ripple; the remaining rows are stylesheet or script measured and labelled as such. No loader, spinner, skeleton, consent, or challenge artefact is counted in that total. Scroll behaviour: the page scrolls normally with no scroll-jacking, no pinned sections, and no parallax; IntersectionObserver gates the hero demo, the title glyph, the privacy pulses, and video playback so off-screen motion stops. Library note: everything above is plain CSS keyframes, CSS transitions, and vanilla script; the free alternative to any animation library is exactly that, and no library is needed to hit these numbers.

## Responsive

Breakpoints measured in the stylesheet are 900px, 768px, 640px, and 480px, with two narrow bands between 641px and 768px and between 769px and 900px adjusting the features grid. At 768px and below, the menu bar drops its text labels and keeps only icons and clock. At 640px the hero stacks with 80px top padding, 32px side padding, and 120px bottom padding, and the download button gains 24px top margin. At 480px the menu bar becomes minimal, hiding all right-side icon buttons except the app icon and one companion, the hero headline drops from 80px to 48px, the features title drops to 32px with -0.32px letter spacing, the features container padding becomes 24px, the sub-features collapse from three columns to one with the same 48px gap, and the activity card window left-aligns its oversized poster with the playhead centred at 50 percent. The rendered mobile pass at 390 by 844 confirmed a 48px headline, no horizontal overflow with scroll width equal to the 390px viewport, and a taller document near 4149px as sections stack. The dock stays centred and shrinks its icons rather than wrapping; the popup becomes near full width with tiles stacking vertically; the questions keep their negative-margin hover pill inside the 24px page padding. Touch targets for the accordion and toggle stay at least 44px tall, hover-only states degrade to tap states, and the scripted demo still runs because it never depended on a real pointer.

## What does not exist

There is no pricing section, no plan comparison, no checkout, and no account creation anywhere on the page. There is no top navigation bar with page links, no hamburger menu, no search, no language switcher, and no theme toggle; the menu bar inside the hero is a product prop, not site navigation. There are no testimonials, logos row, ratings, download counts, or press quotes. There is no blog, changelog, support centre, or documentation section, only the questions accordion and footer links. There are no real camera feeds, no live video of people, and no audio; every feed is a labelled placeholder panel. There is no cookie banner, consent wall, newsletter modal, exit popup, chat widget, or back-to-top button. There is no scroll-jacking, horizontal scroll section, pinned storytelling, parallax background, custom scrollbar, or page-transition curtain. The privacy page that the footer links to is out of scope for this build; the link may point to a placeholder route. Nothing on the page asks for payment, and the only form is the optional email capture with its success swap.

## Build

Build one self-contained HTML document with embedded style and script, semantic landmarks for header, main, section, and footer, and class names invented for this fictional product. Structure the hero as a stage containing the backdrop placeholder, menu bar, notification, popup with expanded view, centred copy column, scripted cursor, and dock, in that stacking order. Implement the demo as a small state machine with two alternating variants and the timer chain from row 36, pausing when the hero leaves the viewport or the document hides, and restarting after a 2000ms idle gap. Drive dock magnification with requestAnimationFrame distance falloff plus the 200ms ease transform transition so the sweep matches capture. Use IntersectionObserver for the title glyph, privacy pulses, dot ripple, activity scrub demonstration, and placeholder video play and pause. Keep every duration and curve as a named custom property so the motion table can be audited against the code. Media placeholders are gradient panels with captions and descriptive alternative text; decorative glyphs are inline vector shapes with aria-hidden. The accordion and toggle are real buttons with aria-expanded and aria-pressed, keyboard operable, with visible focus outlines in cream on the dark ground. No external fonts, images, scripts, or stylesheets; the page must render identically offline.

## Verify

Check the build against this list before calling it done. One: headline, button, menu bar, and dock enter at 200ms, 600ms, 300ms, and 1400ms delays with the durations in rows 1 to 4. Two: the demo loop clicks the menu icon, opens the popup with its 400ms overshoot, expands a tile, closes, and alternates with the notification variant without user input. Three: dock magnification sweeps smoothly with neighbour falloff and the press, bounce, and running dot fire in sequence. Four: the toggle slides in 420ms and panels cross-fade in 380ms. Five: privacy pulses and dot ripple run only while their card is visible and vanish under reduced motion. Six: the accordion opens one item at a time with the 350ms row expansion and rotating chevron. Seven: at 390 by 844 there is no horizontal overflow, the headline is 48px, and the menu bar is minimal. Eight: with prefers-reduced-motion enabled, durations collapse to 0.01ms and all content is visible without animation. Nine: no real brand, person, place, price, or external asset appears anywhere, and the only contact address is hello@gatewatch.example in the footer copy. Ten: keyboard focus reaches the call to action, toggle, every question, and every footer link in a logical order with a visible outline.
