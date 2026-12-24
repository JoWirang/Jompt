---
title: Kilnlight — Two Nights Under One Red Lamp
sourceUrl: https://falsesaint.space
siteType: Music, Film & Entertainment
author: agot
tags: underground festival, dark editorial, red accent, sound gate, lineup timetable
---

# Kilnlight — Two Nights Under One Red Lamp

## Role

You are a senior front-end engineer and motion designer building a single-page festival site for a fictional two-night underground electronic music event held in a converted brickworks. The concept is theatrical and austere: a tall plaster figure stands in the main room, its red lamp brightening and dimming with the low end of the music, and the website itself behaves like an instrument — it asks permission to make sound, it reacts to bass, and it treats light as the main character. You care about exact measured motion values, honest labelling of evidence, stark black-and-white typography interrupted by one signal red, and a page that feels printed, posted on a wall, and then lit from inside.

## Goal

Build one self-contained page that recreates the reference structure and behaviour with entirely invented copy: a sound-permission gate offering entry with sound or entry in silence, a hold-to-raise-the-light interaction with a numeric counter, a fixed header with date, venue, sound toggle, ticket link and menu, a full-viewport opening statement with an oversized event wordmark, a manifesto section, a two-night lineup with selectable artist rows and audio-preview affordance, a timetable for both nights, a section about the plaster figure and its lamp, a photo-led section about the mark, the floor and the booth, a venue-history timeline, three ticket-release cards with a notify form, a questions accordion, and a dense footer with where, when, house rules and navigation columns. All names, dates, prices, artists and sentences are invented for the fictional event in the title. Media appears as labelled placeholder boxes, never as copied or hotlinked assets.

## Rules

- Invent every word of visible copy. Do not reuse any real event name, venue name, artist name, slogan, date pairing or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every photograph, poster, logo mark, icon and illustration. A placeholder states what belongs there, for example a crowd photograph placeholder, and keeps the aspect ratio, border treatment and grayscale-plus-red treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence. Write amounts as plain numerals with no currency symbol and no currency code anywhere; a ticket price is a plain number beside the ticket name.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, staggers and easing curves. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully but do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML with its large inline stylesheet, its JavaScript bundles, and a rendered capture session that loaded and scrolled the page and recorded the animations the browser actually started. There was no freehand live browsing session, and the sound gate was not operated by a human, so gate-internal states are described from code and labelled accordingly. Rendered capture confirmed the opening transitions, the equaliser bars, the slow haze drift and the ticket-card entrances listed as CDP-rendered in section 8A.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row. The reference stylesheet carries an unusually thorough reduced-motion layer — roughly thirty reduce blocks — and the replica must match that seriousness: under reduced motion the page becomes a calm printed poster with instant state changes.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Sound honesty: the gate must never autoplay audio. Sound starts only after an explicit visitor choice, a visible sound toggle remains available at all times, and entering in silence is a first-class path with identical content. Any bass-reactive visual must also work, in a muted form, when sound is off.

# Replica Specification

## §1 Palette and type

The palette is near-monochrome: black rooms, white type, a ladder of neutral greys, and one signal red that behaves like a lamp. Saturated colour appears nowhere else. Use these exact values:

- Room black: #000000, the page ground, gate background and darkest panels.
- Near-black panel: #0A0A0A and #161616, raised cards and alternating section grounds.
- Panel grey: #1B1B1B and #2A2A2A, ticket cards, timetable rows and hairline-separated blocks.
- Mid grey text: #5C5C5C and #6A6A6A, secondary labels, captions and disabled states.
- Silver: #8F8F8F, #A8A8A8 and #B4B4B4, metadata, timetable times and muted navigation.
- Pale grey: #CFCFCF, body copy on black at reading size.
- Paper white: #FFFFFF, headlines, the wordmark, primary buttons and the plaster figure placeholder.
- Signal red: #DE122C, the lamp, the mark, active states, sold-out stamps and the single accent rule under section headings.
- Hot red highlight: #FF3D52, used sparingly for the brightest lamp state and focus emphasis.

Type uses three voices. The display voice is a tight grotesque in medium, semibold and bold weights for the wordmark and headlines; substitute a free grotesque such as Inter Tight or Archivo with letter-spacing around -0.02em and line-height near 0.95 for the largest sizes. The text voice is a neutral grotesque in regular and medium for body copy at 15px to 17px with line-height 1.5; substitute Inter. The mono voice is a technical monospace for times, counters, ticket codes and labels, uppercase with letter-spacing near 0.08em at 11px to 13px; substitute Azeret Mono or IBM Plex Mono. A blackletter display face appears only inside the poster placeholder artwork; substitute Pirata One or UnifrakturMaguntia and never use it for interface text. The opening wordmark is viewport-scaled, roughly 12vw on desktop, collapsing to a measured 34px for the top heading at a 390px-wide mobile viewport. Section headings sit near 40px to 64px on desktop. Body copy never drops below 14px.

Spacing uses a fluid page padding token: clamp(16px, 1.7vw, 26px) on both sides. Hairlines are 1px in #2A2A2A or white at low opacity. Corners are square or nearly square everywhere; this is a printed-poster system, not a rounded-card system. Buttons are rectangular with 1px borders, uppercase mono labels and generous horizontal padding near 20px.

## §2 Sound gate and hold interaction

The first screen is a gate, not the homepage. A black full-viewport layer centres the event wordmark, one short line explaining that the site makes sound and that the bass switches the lamp on, and two choices: enter with sound, recommended, and enter in silence, with a note that sound can be switched on at any time. Date and venue sit in mono type at the edge of the gate. Behind the text, the plaster-figure placeholder glows faintly red, mostly silhouette.

A second gate state invites the visitor to hold a press target to raise the light, with a three-digit mono counter starting at 000 and climbing while held, plus a quieter enter-in-silence escape link. Holding drives the red glow from dim to full; releasing early lets it fall back. The counter, the glow and the eventual reveal are one continuous gesture. After entry, the gate layer leaves with a clip-path wipe rather than a fade, and the homepage is already composed underneath.

Implement the gate as a real dialog-like layer: focus moves to the first choice on load, Escape chooses silence, and the page behind is inert until entry. Never trap a visitor who declines sound.

## §3 Header and menu

After entry, a fixed header spans the top: wordmark at left, venue and date in mono at centre on wide screens, and sound toggle, ticket link and menu button at right. The header is transparent over the opening section and gains a black ground with a hairline once scrolled. The menu opens a full-screen black overlay with oversized navigation entries — lineup, timetable, the hall, tickets, questions — each row separated by hairlines, with date and venue repeated at the foot of the overlay. Menu entries stagger in; the overlay itself wipes with clip-path. A skip-to-content link is the first focusable element.

## §4 Opening section and manifesto

The opening section is a full viewport of black with the wordmark at poster scale, the line about two nights in one hall under one red light, doors and last-entry times in mono, and two actions: tickets, with a plain-number starting price, and get notified. The plaster-figure placeholder stands to one side or behind the type, lit red from within, with a slow haze drift across it. Small equaliser bars animate near the sound toggle to show that the page is listening or playing.

The manifesto follows: a large statement headline across most of the width, then two columns of body copy explaining the figure, the two rooms — an upper main room and a lower vaulted room — the genres, door times and the no-phones rule. The statement reveals line by line on scroll. Keep the tone dry and confident; invent the sentences, keep the structure.

## §5 Lineup and timetable

The lineup section pairs a heading about ten artists across two nights with an instruction to select an artist to hear a preview. Artists are grouped by night, five per night, each row showing a mono start time, the invented artist name in display type, and the room name. Selecting a row marks it active in red, shows a small equaliser, and would play a short preview in a real build; in the replica, show a labelled preview placeholder state and a progress hairline, with no actual audio file. Rows are real buttons with pressed state.

The timetable repeats both nights as two columns of time-ordered rows from doors to close, noting that residents fill gaps and close each night, and repeats the last-entry time as a stamped warning. On mobile the two columns stack, Friday-equivalent night one first. Times are mono, artist names grotesque, room names silver.

## §6 Figure, mark, floor, booth and hall history

A sequence of editorial blocks alternates large placeholder photography with short statements: the four-metre plaster figure in the middle of the main room whose lamp moves with the bass and which comes down after the final set; the tall steel mark above the entrance, repeated on posters, signs and wristbands; the front rows and the no-phones rule, with camera covers at the door and an official photographer; and the booth, where one slow film plays behind the performers on both nights with no strobes. Each block carries a small mono kicker such as the wall, the mark, the floor, the booth. Placeholder boxes are grayscale with a red duotone edge and a caption line beneath.

The hall section tells the building story as a four-step timeline: the brickworks opens in the nineteenth century, the last firing closes it ninety years later, unofficial parties begin a generation after that, and the reopened venue hosts the event now. Years are oversized display numerals; each step has a short heading and two sentences. A simple plan placeholder shows the two rooms, courtyard and entrance as labelled rectangles.

## §7 Tickets, questions and footer

Tickets are three release cards in a row: first release sold out, second release with an opening date and a notify form, third release not yet on sale. Each card shows a mono release code, status stamp, one-night and both-nights plain-number prices, and one action. The sold-out card is dimmed with a red stamp; the active card is brightest. The notify form takes an email address, validates it inline, and on submit shows a thank-you state with an honest note that this is a concept and no addresses are stored. Never imply a real transaction.

Questions are an accordion of six short answers: re-entry, volume and free earplugs, cloakroom, step-free access and the lift between rooms, welfare help, and door tickets. One answer open at a time, animated with the grid-template-rows technique measured in section 8A.

The footer is a black block with four columns — where, when, house rules, go to — followed by the wordmark at large scale, date and venue, and a design-credit line with an invented studio name. House rules state the age limit, the no-phones rule and looking after each other, in that order.

## §8A Motion Table

Evidence labels: CDP-rendered means the animation was recorded starting in a rendered capture session that loaded and scrolled the page. CSS-measured means the value was read from transition and animation declarations in the served inline stylesheet, with custom properties resolved. JS-measured means the behaviour was read from the served script bundles. The stylesheet defines three duration tokens and one easing token used throughout: 160ms, 320ms and 600ms, all with cubic-bezier(0.2, 0.7, 0.2, 1) unless a row says otherwise. Under prefers-reduced-motion, every row below collapses to an instant state change or a 1ms linear transition, looping animations stop, and content is fully visible without scrolling; this global fallback applies even where a row repeats it.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Opening statement lines, on entry after gate | transform translateY(24px) to 0, opacity 0 to 1 | 700ms, delays 400ms and 520ms for successive lines | transform cubic-bezier(0.2, 0.6, 0.2, 1), opacity ease | CDP-rendered, four transitions recorded | Lines visible instantly |
| 2 | Hamburger bars, menu toggle state change | transform rotate and translate between bar and cross forms | 800ms, no delay | cubic-bezier(0.3, 1.35, 0.5, 1), slight overshoot | CDP-rendered, three transitions recorded | Instant icon swap |
| 3 | Ticket release cards, scrolled into view | transform translateY(32px) to 0, opacity 0 to 1 | transform 800ms, opacity 600ms, no delay, cards observed together | transform cubic-bezier(0.2, 0.7, 0.2, 1), opacity ease | CDP-rendered, six transitions across three cards | Cards visible instantly |
| 4 | Ticket card call-to-action, state change | background-color between transparent and red-tinted | 200ms, no delay | ease | CDP-rendered, one transition recorded | Instant colour change |
| 5 | Equaliser bars near sound toggle, continuous while sound is on | transform scaleY between 0.3 and 1, alternate direction | 700ms per cycle, negative delays of -200ms and -450ms offsetting bars | ease-in-out in CSS; rendered capture reported linear, implement ease-in-out | CDP-rendered and CSS-measured | Bars static at mid height |
| 6 | Haze layer over figure placeholder, continuous | transform translateX slow drift, opacity breathing | 11000ms, alternate, infinite | ease-in-out in CSS; rendered capture reported linear | CDP-rendered and CSS-measured | Haze static |
| 7 | Gate layer exit, after entry choice | clip-path inset from full cover to wiped away | 1250ms, delay from a per-element token defaulting to 0ms | cubic-bezier(0.7, 0, 0.15, 1) | CSS-measured | Gate removed instantly |
| 8 | Menu overlay, open and close | clip-path wipe, visibility toggled at end | 600ms token duration | cubic-bezier(0.7, 0, 0.15, 1) | CSS-measured | Overlay appears instantly |
| 9 | Menu entries, overlay opening | transform translateY(16px) to 0, colour to white | 700ms, delay calc(120ms plus index times 55ms) | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS-measured | Entries visible instantly |
| 10 | Generic reveal blocks, scrolled into view | opacity 0 to 1, transform translateY(20px) to 0 | 500ms both properties | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS-measured, repeated pattern | Visible instantly |
| 11 | Slow reveal variant, manifesto and figure blocks | opacity 0 to 1, transform translateY(28px) to 0 | 600ms both properties | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS-measured | Visible instantly |
| 12 | Link and label colour, hover and focus | color between silver and white, background between transparent and panel grey | 200ms to 350ms depending on component | ease | CSS-measured, many declarations | Instant colour change |
| 13 | Header ground, after scrolling past opening | opacity and background-color to black with hairline | 300ms | ease | CSS-measured | Instant ground change |
| 14 | Accordion answer, question toggle | grid-template-rows 0fr to 1fr | 400ms | cubic-bezier(0.6, 0, 0.2, 1) | CSS-measured, two declarations | Answer opens instantly |
| 15 | Underline sweep, navigation and footer links | background-size 0 percent to 100 percent width | 350ms | cubic-bezier(0.6, 0, 0.2, 1) | CSS-measured | Underline present on hover instantly |
| 16 | Long image settle, editorial placeholders on scroll | transform scale(1.06) to scale(1) | 1800ms, delay token defaulting to 0ms | cubic-bezier(0.2, 0.6, 0.2, 1) | CSS-measured | Image static |
| 17 | Slow fade, captions and secondary lines | opacity 0 to 1 | 1200ms, delay 600ms | ease | CSS-measured | Visible instantly |
| 18 | Very slow fade, gate footnote and credits | opacity 0 to 1 | 2400ms, delay 1400ms | ease | CSS-measured | Visible instantly |
| 19 | Blink indicator, live and recording dots | opacity stepped on and off | 1000ms, steps(2, jump-none), infinite | steps | CSS-measured | Dot steady |
| 20 | Marquee-like drift, oversized background word | transform translateX slow alternate | 7000ms, alternate, infinite | ease-in-out | CSS-measured | Word static |
| 21 | Rotating mark, poster placeholder ornament | transform rotate full turn with pause feel | 5200ms, infinite | cubic-bezier(0.5, 0, 0.3, 1) | CSS-measured | Mark static |
| 22 | Glitch flicker, wordmark hover state | transform and clip-path jitter in steps | 340ms and 220ms variants, both-fill | steps(1) | CSS-measured | No flicker |
| 23 | Shake, invalid email in notify form | transform translateX oscillation | 1100ms, single run | ease-in-out | CSS-measured | Error text only, no shake |
| 24 | Lamp pulse, figure glow breathing | opacity and filter brightness oscillation | 6500ms and 5200ms variants, infinite | ease-in-out | CSS-measured | Glow steady |
| 25 | Glow swell, hold-to-raise interaction | opacity and scale of red glow following hold progress | 9000ms ambient cycle; hold itself is pointer-driven | cubic-bezier(0.3, 1.2, 0.5, 1) | CSS-measured | Glow set by counter value only |
| 26 | Cursor ring, fine-pointer devices | transform following pointer with lag, scale on interactive hover | 2400ms ambient pulse; follow is script-driven | ease-in-out | CSS-measured and JS-measured | Native cursor only |
| 27 | Panel slide, preview and detail sheets | transform translateY(100 percent) to 0 with overshoot, reverse on close | 650ms token, forwards fill; linear variant for the sheet body | cubic-bezier(0.3, 1.28, 0.5, 1); linear variant | CSS-measured | Sheet appears instantly |
| 28 | Headline drift, oversized section words | transform translateX slow alternate | 12000ms, alternate, infinite | ease-in-out | CSS-measured | Word static |
| 29 | Needle nudge, counter and meter details | transform rotate small arc, single run | 1300ms | cubic-bezier(0.45, 0, 0.25, 1) | CSS-measured | Meter static |
| 30 | Stagger system, list rows entering | transition-delay calc(index times 70ms), with a total-count variant calc(count times 70ms plus 120ms) | delay only, paired with rows 10 and 11 | inherits row easing | CSS-measured | No stagger |
| 31 | Bass-reactive lamp, audio playing | glow intensity mapped from low-frequency energy each animation frame | frame-driven, no fixed duration | n/a, analyser-driven | JS-measured, audio context and canvas present in bundles | Lamp steady; no flashing ever |
| 32 | WebGL figure scene, opening and figure sections | rendered plaster figure placeholder scene with red light, pointer parallax | frame-driven | n/a | JS-measured, three-dimensional library and five canvases in served code | Static placeholder box |

Scroll behaviour: reveals trigger once when blocks enter the viewport and do not reverse on scroll up. The header ground change is the only scroll-position-driven transition besides reveals. There is no scroll-jacking, no pinned horizontal section and no smooth-scroll library; native scrolling is preserved. Looping animations — equaliser, haze, lamp pulse, drift words — run continuously but are all disabled under reduced motion and paused when the tab is hidden.

## Responsive

The main breakpoint is 760px, with a secondary band from 761px to 1023px and wide rules from 1024px. At or below 760px: the wordmark scales down to roughly 34px for the top heading at 390px width, the header centre metadata hides, lineup and timetable columns stack, ticket cards stack full width, the footer columns become two then one, and the gate choices stack with the sound option first. The rendered capture at 390 by 844 confirmed no horizontal overflow and a body scroll height near 15460px, so expect a long single column. Hover-only effects are gated behind hover-capable fine-pointer media queries; coarse pointers get larger tap targets, minimum 44px, and no cursor ring. Short landscape viewports, max-height 520px above 760px wide, compress the gate and opening section so both choices remain visible. Very narrow screens at 350px, 380px and 345px receive small type and padding reductions rather than layout changes. Images keep aspect ratio with object-fit cover inside placeholder boxes; nothing may cause horizontal scrolling at any width.

Global reduced-motion rule: under prefers-reduced-motion reduce, set all transition and animation durations to 1ms or none, remove delays and staggers, stop every loop, show all reveal content immediately, keep the gate fully functional with instant entry, and keep the lamp steady. The reference does this in roughly thirty dedicated blocks; match that coverage component by component rather than with one blanket rule alone, although a blanket rule plus component fixes is acceptable if the result is identical.

## What does not exist

There is no video element anywhere in the served homepage; motion comes from CSS, canvas and WebGL only, so do not add a background video. There is no real ticketing checkout, no seat map, no account system, no search, no blog, no artist detail pages, no merchandise shop, no newsletter beyond the ticket notify form, no cookie banner in the captured structure, no light theme, and no language switcher. The audio preview, the bass-reactive lamp and the three-dimensional figure are described from code; a replica may implement them with placeholder audio and a static figure, but must not claim real recordings or a real venue. Prices, dates and artist names in the replica are invented and must not match the reference.

## Build

Build one self-contained HTML document with inline styles and scripts. Structure: skip link, gate layer, header, menu overlay, main with opening, manifesto, lineup, timetable, figure and editorial blocks, hall history, tickets, questions, footer. Use semantic landmarks, real buttons for artist rows, menu, accordion and gate choices, and a real form for notify with inline validation. Implement the motion system with the three duration tokens, 160ms, 320ms and 600ms, and the shared easing cubic-bezier(0.2, 0.7, 0.2, 1), then add the exceptional rows from section 8A individually. Reveal on scroll with IntersectionObserver, threshold near 0.15, once only. The equaliser, haze and lamp loops are CSS keyframes. The hold interaction uses pointer events with a requestAnimationFrame counter and must work with keyboard hold on a focused button as well. If you implement sound, generate it locally with the Web Audio API — a soft low pulse is enough — start it only after the sound choice, and map analyser energy to the lamp glow; if you do not implement sound, the toggle still switches the equaliser and lamp behaviour and the gate copy remains honest. Free font alternatives: Inter Tight or Archivo for display, Inter for text, Azeret Mono or IBM Plex Mono for mono, Pirata One for the poster ornament only.

## Verify

Check the following before calling the build done. The gate offers both entries, Escape chooses silence, and no audio starts before a choice. Holding raises the counter and glow, releasing early lets both fall, and keyboard hold works. The menu overlay wipes open, entries stagger by 55ms steps after a 120ms base, and the hamburger morphs in 800ms with its overshoot curve. Opening lines rise in 700ms with 400ms and 520ms delays. Ticket cards rise with 800ms transform and 600ms opacity. The accordion animates grid rows in 400ms. At 390px wide there is no horizontal overflow, the top heading is near 34px, and columns stack in the order specified. Under reduced motion every loop stops, reveals are instant, and the gate still works. Search the built page for any real event, venue or artist name, any currency symbol or code, and any non-example email domain; all must return nothing. Confirm every photograph is a labelled placeholder and the page makes no network calls.
