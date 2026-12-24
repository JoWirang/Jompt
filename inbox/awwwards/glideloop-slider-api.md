---
title: Glideloop Slider API
sourceUrl: https://smooothy.federic.ooo/
siteType: Tech & SaaS
author: tole
tags: slider, carousel, webgl, developer-tool, api
---
# Glideloop Slider API

## Role

You are a senior front-end engineer and interaction designer building a single-page product site for a fictional developer tool. The tool is a configurable, extensible slider and carousel library built for animation. The page itself must prove the claim: the hero is a working draggable slider, a later section is a live playground that exposes the library state in real time, and every heading, label, and link participates in small, precise text and cursor motion. Build the experience as one long, dark, editorial page with oversized type, monospace micro-labels, and playful three-dimensional food objects floating inside the slides.

## Goal

Recreate the structure, rhythm, and interaction character of the reference homepage with entirely fictional branding and copy. A visitor should understand within one screen that this is a bring-your-own-markup slider API, be able to drag the hero slides immediately, scroll through feature explanations written in a dry, confident voice, experiment with toggles in a live configure/read/events playground, and finish with framework notes, an open-source invitation, and a table of fictional sites already using the library. The result should feel hand-made and slightly irreverent rather than like a polished enterprise SaaS template: numbered slides with joke product names, tiny uppercase labels, visible version numbers, and readouts that update as you drag.

## Rules

- All brand names, people, places, prices, project titles, and copy are fictional. Use the invented product name Glideloop throughout and never reuse wording, names, or identifiers from any real site.
- Media must be labelled placeholder boxes or simple inline SVG/CSS shapes. Do not hotlink external images, fonts, models, or scripts. Three-dimensional food objects may be represented by labelled placeholder panels with a simple drawn silhouette, a soft shadow ellipse, and a caption such as "3D placeholder: toast slice".
- No cookie banner, consent dialog, marketing popup, newsletter modal, or chat widget of any kind.
- Links that leave the page use fictional `.example` destinations only, for example `https://docs.glideloop.example` and `hello@glideloop.example`. Never use a real domain for fictional links.
- Motion must be implemented with the measured timings in §8A. Where a duration is listed as not recorded, choose a restrained implementation and label it as an implementation choice in code comments, not as a measured fact.
- Respect `prefers-reduced-motion`: disable character rolls, cursor scaling, parallax, and auto-advance, and let the slider settle instantly.
- The slider must be keyboard accessible: focusable track, arrow keys move one slide, and the current slide is announced politely to assistive technology.
- Keep the page usable without WebGL. If a canvas layer is used for decoration, the slides, text, and controls must remain fully functional when it fails.

# Replica Specification

## §1 Palette and type

The palette is a near-black stage with white type and a neutral grey scale, measured from the homepage stylesheet. Only two hex values were measured directly and they are the only hex values permitted in the build:

- Paper white `#fff` — primary text, active control fill, cursor dot, and slide card highlights.
- Ink black `#000` — the darkest foreground value and outline colour; the page background itself is a very dark neutral grey described in words, sitting just above pure black so white cards and outlines read as luminous against it.

Supporting colours are described in words only, because the source expresses them in a non-hex colour notation: a ladder of neutral greys from pale silver for hairlines and muted labels, through mid grey for secondary text and inactive controls, to charcoal for raised panels and the dark slide cards. One deep pink-red accent token exists in the design tokens; use it sparingly, if at all, for a single small marker such as the live-event dot, and describe it in words rather than inventing a hex value. Slide artwork may introduce muted food colours inside placeholder boxes only — warm tan, soft coral, pale cream, sage — kept desaturated so the page chrome stays monochrome.

Typography pairs a clean geometric-humanist sans for headlines and body copy with a matching monospace for labels, numbers, readouts, and table data. Headlines are large, tight-tracked, and sentence-case with full stops, set at roughly 1.6rem to 2.6rem on desktop and scaling down fluidly. Micro-labels are monospace, uppercase, widely letter-spaced, and small (around 0.7rem to 0.8em relative size). Body copy is compact, balanced, and set in short paragraphs. Numbers in readouts use tabular figures so values do not jitter while dragging. A third display face with a hand-cut, solid character is reserved for the wordmark and the largest slide titles; approximate it with a heavy, slightly condensed sans and generous letterforms rather than loading any proprietary font. No proprietary font names may appear in the build; describe faces by character only.

Layout uses generous horizontal gutters, a maximum content width that still lets the hero slider bleed to the viewport edges, and vertical section padding that creates a slow, spacious scroll. Hairline rules separate feature rows. Corners are mostly square, with fully rounded pills reserved for toggles, the cursor ring, and small badges.

## Header and wordmark

A slim header sits at the top of the first viewport. On the left, a chunky hand-drawn style wordmark reads "Glideloop" in white, roughly 7rem wide on desktop and larger relative to the screen on mobile. Beside or beneath it, a monospace version label reads "VERSION 1.4.2". On the right, three navigation items appear as widely spaced uppercase monospace labels: "EXAMPLES", "DOCS", and a code-host link labelled "SOURCE". Each label is built from individual character spans inside a clipped line box so that hovering rolls the text upward and reveals a duplicate copy underneath, using the measured 200 ms ease-out transform in §8A. The header does not stick; it scrolls away and the page relies on section rhythm rather than persistent navigation. On narrow screens the version label drops below the wordmark and the navigation compresses to two items plus the source link, keeping tap targets at least 44 px tall.

A custom cursor accompanies the header and the whole page on fine-pointer devices. It consists of a small white square dot and a thin outlined ring, both centred on the pointer and following with damped motion. Over navigation the whole cursor shrinks; over links and buttons the dot and ring collapse to zero scale so the native affordance reads clearly; while the pointer is pressed the dot scales down and rounds into a circle while the ring expands slightly. Over the hero slider a larger ring grows in to signal draggability. The native cursor is hidden only where the custom cursor is active, and the custom cursor is removed entirely on touch devices and when reduced motion is preferred.

## Hero slider

The first screen is dominated by the headline "Configurable, customisable, extensible, smooth, bring-your-own-whatever slider API." set in large white sans, balanced across lines, with the full stop included. Directly associated with the headline is the working slider: a horizontal track of tall portrait cards, each roughly a 4:4.5 aspect ratio on mobile and 4:5.5 on desktop, separated by narrow gaps, with the active card fully opaque and neighbouring cards progressively faded — the second card at about sixty percent opacity and the third at about forty percent in the resting state.

Each card is a dark charcoal panel with a header row showing a zero-padded index such as "0000", a separator, and a quoted joke product name, and a footer row showing a fictional price such as "12.40 credits". Six slides are present: "Toast", "Fish, Hold the Head", "Hotdog", "Ramen Bowl", "Just a Fungus", and "Cake Slice". The centre of each card holds a labelled placeholder box for a floating three-dimensional food object, drawn as a simple silhouette with a soft contact shadow, gently bobbing and tilting with parallax as the track moves. The objects are decorative; the card text carries the meaning.

The track supports pointer drag, touch drag, and horizontal trackpad gestures, with momentum and a damped settle toward the nearest slide when snapping is enabled. Slides loop infinitely in the hero configuration, so dragging past the last card wraps seamlessly to the first. While dragging, card titles and prices counter-translate slightly for parallax, and the faded neighbours brighten as they approach the centre. A row of small square control buttons beneath the track indicates position; the active button fills white and ignores pointer events, and inactive buttons transition their background colour over the measured 300 ms ease-in-out. The exact settle physics are not recorded as a single duration: implement a damped interpolation toward the target position, frame-rate independent, and expose the damping factor as a configuration value rather than hard-coding a millisecond duration.

## Feature manifesto

Below the hero, the headline repeats in a slightly varied form — "Configurable, customisable, extensible, smooth, bring-your-own-whatever slider (or carousel?) API." — followed by three feature groups, each introduced by a verb heading and containing three short entries with a bold lead-in and one or two sentences of dry explanatory copy.

The first group, "Configure.", covers: callback functions that run alongside the slider plus an event interface; CSS-based styling where slides are sized and offset entirely in CSS; and infinite looping that can be switched to a fixed start and stop. The second group, "Options.", covers: drag speed controlling how strongly pointer and trackpad gestures move the slides; conditional activation so the slider can turn on or off per screen size or any custom condition; and lerp/damp speed controlling how fast the slider settles, consistent across refresh rates. The third group, "Customize.", covers: an extensible API for adding behaviour; pre-made configuration setups for common patterns; and reading parameters for state and animation through callbacks and events.

Entries are laid out in a responsive grid: three columns on wide screens, stacking to one column on mobile, separated by hairlines, with the verb heading large on the left or above the group. Text reveals on scroll with character-level or line-level rises using the measured 200 ms ease-out transform; do not invent longer reveal durations. Keep the tone plain and slightly wry, and keep every sentence fictional.

## Live playground: configure, read, events

The centrepiece section is headed "Read parameters for state and animation." with a short line explaining callbacks and the event interface. Beneath it sits a second, fully working slider instance — a row of fourteen numbered slides labelled "NO 000" through "NO 0013", each showing a live "PARALLAX 0.000" readout that updates as the slide moves relative to the centre. This slider is the instrument panel for the library and must be genuinely functional, not a static mock.

Three panels surround or follow the playground slider. The "CONFIGURE" panel holds three toggle rows — ENABLE, SNAP, and INFINITE — each rendered as a monospace label with a bracketed state such as "[ ON / OFF ]", where the active state is bright and the inactive state is dimmed. Toggling ENABLE freezes and dims the slider; toggling SNAP switches between self-centring slides and free dragging; toggling INFINITE switches between looping and hard stops at both ends. The "READ" panel shows four live numeric readouts in monospace tabular figures: SPEED, CURRENT, TARGET, and PROGRESS, each formatted to three decimal places, with a small signed delta beside SPEED. Values update on every animation frame while the slider moves and settle to zero speed at rest. The "EVENTS" panel is a scrolling log, newest first, recording entries such as "[SLIDE] SETTLED #0", "[SLIDER] IN VIEW", and "[SLIDER] INITIALISED" as they occur, capped at a reasonable length so the page does not grow.

On desktop the three panels sit in a row beneath the slider; on mobile they stack in the order configure, read, events. All toggles are real buttons with pressed states exposed to assistive technology. The readout numbers must never cause layout shift.

## WebGL utilities

A section headed "WebGL utilities." explains, in one short paragraph, that companion helpers exist for pairing the slider with a WebGL scene, tested across major frameworks and platforms, with hooks provided. A single canvas placeholder panel illustrates the idea: a dark panel labelled "WebGL placeholder: slide-synced scene" with a simple wireframe shape that rotates in response to the playground slider position if implemented, and a static labelled box if not. A link labelled "Source" with an arrow points to a fictional `.example` destination. Do not claim specific performance numbers or framework support beyond the general statement.

## Works everywhere

The next section is headed "Works everywhere." with a self-deprecating subline to the effect of "I think." Three columns follow. "Vanilla implementation." notes that it is plain JavaScript and TypeScript, so it simply works. "Framework agnostic." repeats the point and lists two fictional framework names as text links. "Visual-builder ready." notes an integration for a drag-and-drop site builder, with "Example", "Cloneable", and "Docs" links to `.example` destinations. The repetition of the same reassuring sentence across columns is intentional and should be preserved in spirit with fictional wording. Columns stack on mobile with hairline separators.

## Open source invitation

Two adjacent panels carry the heading "AKA fix it yourself." The first, labelled "open", explains that if something does not work, visitors are welcome to open a pull request, or simply report it and the maintainer will do their best, with "Contribute" and "Issues" links. The second, labelled "source", repeats the invitation with the same links, reinforcing that the project is community-maintained. Keep the copy short, honest, and fictional, and point every link at `.example` destinations.

## In use table

A section headed "In Use." invites visitors using the library to add their site, with a wry "thanks" and a heart symbol in text form. Below is a table with columns for title, year, and author, listing fictional projects such as "A Smoothie" by "Mara Linden" (2026), "Northwind AI" by "Theo Park" (2026), "Cleo Studio" by "Ana Ruiz" (2026), "Harbour Property" by "Jonas Feld" (2026), "Risk Film" by "Studio Carre" (2026), "More Nutrition" by "Eduard Vale" (2025), "Siena Film" by "Rin Kato" (2025), and "Visual Business" by "Petra Lind" (2025). Rows are separated by hairlines, set in monospace for year and author, and each title is a link to a `.example` destination with the character-roll hover treatment. On mobile the author column may drop below the title rather than squeezing the table.

## Footer

The footer repeats the wordmark at large scale, followed by a line such as "Look, it works" and a fictional homepage link in uppercase monospace. Social links for two fictional profiles use the character-roll hover. A copyright line reads "© 2026" twice in the roll-over style, and a credits block lists "3D Models" and "Fonts" as roll-over links. A contact address `hello@glideloop.example` may appear here. The footer is separated from the table by generous space and a hairline, and ends the page without any newsletter form or popup.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Rows are included only where a duration was measured. The slider settle itself is a damped interpolation with no single measured duration, so it is described in prose above and not given an invented millisecond value.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Loading ring circle | Stroke dash offset draws the ring | 1200 ms, after 500 ms delay | ease-in-out | Rendered capture, both viewports |
| Hover on a roll-over link | Character spans in clipped line box | Text rolls upward by one line height to reveal duplicate | 200 ms | ease-out | Rendered capture and stylesheet |
| Scroll and hover passes | Inline-block character spans | Transform transitions during text reveals | 200 ms | ease-out | Rendered capture, both viewports |
| Hover over navigation | Custom cursor wrapper | Whole cursor scales down to a fifth | 400 ms | ease | Stylesheet, confirmed by rendered transform transitions |
| Hover over link or button | Cursor dot and ring | Both scale to zero | 400 ms | ease | Stylesheet |
| Pointer press | Cursor dot | Scales down and rounds to a full circle | 400 ms | ease | Stylesheet |
| Pointer press | Cursor ring | Scales up slightly | 400 ms | ease | Stylesheet |
| Hover over hero slider | Large cursor ring wrapper | Ring scales in from zero | 200 ms | ease (default) | Stylesheet |
| Leaving hero slider | Large cursor ring wrapper | Ring scales back to zero | 200 ms | ease (default) | Stylesheet |
| Cursor wrapper, delayed state | Large cursor ring wrapper | Scale transition with a hold before starting | 800 ms, after 300 ms delay | ease (default) | Stylesheet |
| Pointer leaves window | Custom cursor | Opacity fades out | 200 ms | ease (default) | Stylesheet |
| Slide becomes active | Slider control button | Background colour fills to white | 300 ms | ease-in-out | Stylesheet and rendered final snapshot |
| General opacity changes | Fading elements | Opacity transition | 200 ms | ease-out | Rendered capture |

Not recorded: the exact damped settle time of the slider track, the bobbing period of the food objects, parallax magnitudes in pixels, and any WebGL scene timing. Implement these restrainedly and do not present chosen values as measurements.

## Responsive

The layout is fluid with breakpoints at roughly 40rem, 48rem, 64rem, 80rem, and 96rem, plus a small-screen adjustment at or below 768 px and hover-only styles guarded behind a hover-capable media query. Desktop rendering was captured at 1440×900 with a page height of about 10,188 px; mobile rendering was captured at 390×844 with a page height of about 11,678 px, confirming a single-column stack with taller overall scroll. On mobile the hero cards keep their portrait aspect, the feature groups and framework columns stack, the playground panels stack, and the custom cursor is absent. The capture run reached its overall time limit after both viewport files were written, and the mobile final animation snapshot reported a closed-page error, so mobile end-state animation values beyond the recorded events are not verified; the mobile event stream itself was recorded in full. Touch dragging, toggle behaviour, and readout updates must be verified manually on a real device, as they were not exercised by the capture beyond scrolling and hovering.

## What does not exist

There is no pricing page, no sign-up or login, no documentation content beyond outbound links, no blog, no search, no cart or checkout, no newsletter form, no cookie or consent banner, no marketing popup, and no chat widget. There are no photographic images; all imagery is three-dimensional objects, inline SVG, or placeholder panels. There is no sticky header, no footer sitemap beyond credits and social links, and no second page in scope — examples and documentation live behind fictional outbound links only.

## Build

Build a single static page with semantic landmarks: header, main with one section per block above, and footer. Implement the slider as a reusable component instantiated twice (hero and playground) with options for infinite looping, snapping, drag speed, damping factor, and conditional activation by breakpoint. Use pointer events with capture for dragging, a requestAnimationFrame loop for damped settling, and transform-only updates for track and parallax so layout never thrashes. Character-roll links are built by duplicating the label into two stacked lines inside an overflow-hidden box and translating on hover and focus. The custom cursor is a fixed-position element updated in the same animation frame loop, enabled only for fine pointers. Readouts and the event log update from the slider state each frame, throttled to when values actually change. Keep all colours to the two measured hex values plus word-described greys, and all type to generic sans and monospace stacks described by character.

## Verify

Drag the hero slider with mouse, touch, and trackpad and confirm infinite wrap, neighbour fading, parallax, and control-button sync. Toggle ENABLE, SNAP, and INFINITE in the playground and confirm each behaviour changes immediately, the readouts track motion to three decimal places, and the event log records initialisation, in-view, and settled entries. Hover every roll-over link and confirm the 200 ms character roll; move the pointer over navigation, links, buttons, and the hero slider and confirm the cursor states and timings in §8A. Check keyboard operation and screen-reader announcements for both sliders, test at 1440×900 and 390×844, confirm no horizontal overflow, enable reduced motion and confirm animation is suppressed, and confirm the page contains no banner, popup, external asset, or non-`.example` fictional link.
