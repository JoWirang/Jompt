---
title: Checkpoint Veldt — A Designer Road Trip in Scroll
sourceUrl: https://max.areebali.com/
siteType: Portfolio
author: tole
tags: portfolio, scroll-story, hud, game, dark
---

# Checkpoint Veldt — A Designer Road Trip in Scroll

## Role

You are a senior front-end engineer and motion designer building a single-page, scroll-driven portfolio microsite. You care about instrument-panel precision: hairline rules, mono-spaced telemetry, stepped rather than smooth micro-motion, and a fixed heads-up display that never stops reporting where the visitor is in the story. You build with semantic HTML, modern CSS, and a scroll-animation library of your choice, plus a small canvas game. Everything must work with the keyboard, degrade gracefully without sound, and respect reduced-motion preferences.

## Goal

Recreate the experience of a designer announcing a three-city trip to a design conference, told as six numbered scenes inside a fictional operating-system frame called VELDT_OS. The visitor scrolls through an assembly hero, an identity dossier, a playable desert ride, a mapped journey with three checkpoints, three selected-work cards, a wall of conversation topics, and a sign-off with a meet-up request sheet. The tone is confident, playful, and technical: part boarding pass, part arcade cabinet, part field notebook. All people, places, events, projects, and copy in this specification are fictional and must stay fictional in the build.

## Rules

- One page, six scenes, one fixed HUD overlay. No routing, no separate pages; project cards and the meet-up form open as in-page sheets.
- Dark theme only. The page background is near-black at all times, including before styles load, so there is never a white flash.
- Square corners everywhere. The only round shapes are small status dots, a spinning badge, and circular controls. No soft card shadows; depth comes from hairlines, glass panels, and colour.
- Type is described by character in §1. Do not embed or name proprietary typefaces; pick freely available equivalents with the same character.
- Media are labelled placeholder boxes with a mono caption such as `[ portrait placeholder — 4:5 ]`. Never hotlink stock imagery and never leave an empty grey void without a label.
- Sound is off by default and only starts from an explicit toggle. Nothing autoplays audio.
- No cookie banner, no consent wall, no newsletter pop-up, no chat widget. The only overlays are the loader, the project sheet, the meet-up sheet, and the game.
- Links that leave the page use `.example` addresses only, for example `https://meet.veldt.example/call` and `hello@veldt.example`.
- Every number in the HUD must be live: scroll percentage, scene counter, coordinates, countdown, and ride telemetry update as the visitor moves.
- Reduced-motion visitors get the same content with stepped and looping animation disabled and scroll-scrubbed scenes shown in their final state.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Ink `#050506` — page background, loader, game sky at rest.
- Acid `#ccff00` — primary signal colour: active states, countdown digits, route line, focus rings, scrollbar thumb, game pickups.
- Paper `#f2f2ec` — primary text and hairlines at low opacity.
- Magenta `#ff2e93` — second signal: warnings, the middle checkpoint, glitch accents, one work card.
- Mint `#27f5c2` — third signal: arrived states, success stamps, one work card.
- Violet `#7b3ff2` — dusk gradient stop in the desert scene and the third work card.
- Steel `#2a2c30` — panel fills, inactive chips, map landmass tint, disabled controls.

Muted text is paper at roughly sixty percent opacity; hairlines are paper at roughly fourteen percent; glass panels are a dark steel tint at roughly fifty-five percent opacity with a backdrop blur. Gradients appear only in the desert sky and the journey map, moving from ink through violet to magenta at the horizon. Acid on ink is the default call-to-action pairing; paper on ink is body text; ink on acid is used for pressed and stamped states.

Type character, four voices:

- Poster voice: a very condensed, heavy, all-caps sans for the giant repeated greeting and scene titles. Tight letter-spacing, line-height near 0.9, sizes from `clamp(72px, 15.5vw, 250px)` for the hero down to `clamp(40px, 6vw, 88px)` for scene titles.
- Headline voice: a wide, extra-bold grotesque for checkpoint city names and work-card titles, `clamp(54px, 9vw, 92px)` at the largest, uppercase, slight negative tracking.
- Interface voice: a squared, technical sans with squared-off curves for buttons, chips, and labels, mostly 11–15px, uppercase with wide tracking for labels.
- Mono voice: a monospace for all telemetry, coordinates, counters, captions, and form labels, 10–13px, tabular figures so digits never jitter.

Body copy is 15–18px in the interface voice at a relaxed line-height, never wider than about 42 characters per line in dossier panels. Small print is 11–12px mono. The layout gutter is fluid: `clamp(16px, 4vw, 56px)` on both sides. Border radius is zero except status dots and circular controls at fifty percent, with a single 3px radius allowed on the smallest chips.

## §2 Fixed HUD frame

A fixed instrument overlay sits above every scene and never scrolls away. It is built from hairline-edged corners rather than a solid bar, so the scene shows through the middle.

- Top-left: a home mark reading `VELDT_OS v2.0` with a small square logo placeholder, acting as a back-to-top link.
- Top-centre: the current scene readout, for example `SCN 01 // ASSEMBLY`, updating as scenes enter the viewport.
- Top-right: a sound toggle labelled `Sound off` / `Music` with a five-bar equaliser glyph that animates only while sound is on, and a scene counter `Nº 01 / 06`.
- Left edge, rotated: pointer coordinates `X:0000 Y:0000` following the mouse, and a fixed index number.
- Right edge: `SCROLL 000%` with a thin acid progress rail filling as the page scrolls.
- Bottom-left: the trip dates `14–20 MAR 2027` and the route in short codes, `POR → REY → MTL`.
- Bottom-right: four small award-badge placeholders in a row; each is a circular labelled box that slowly rotates (see §8A) and lifts on hover. They are decorative and must not imply any real award.
- Corner brackets frame the viewport at all four corners, fading in and out as scenes change.

The HUD text is 10–12px mono, paper at reduced opacity, with the active value in acid. On narrow screens the rotated edge readouts and the award row hide first; the scene readout, counter, and sound toggle remain.

## §3 Scene 01 — Assembly hero

The page opens behind a short boot loader: ink background, a pulsing square mark, the words `VELDT_OS v2.0` and `BOOT SEQUENCE · BUILD 2027.03`, a three-digit counter climbing to 100, and a row of thin progress lines filling in sequence. The loader exits with a clip-path wipe (see §8A) and must never block content for more than about a second and a half; if assets are slow, it still exits on time.

Underneath, the hero is a wall of the greeting `HELLO, MAKERS` repeated in the poster voice, stacked edge to edge, alternating solid paper, outlined-only, and acid rows, slightly oversized so the text bleeds off both sides. A portrait placeholder box (4:5, captioned `[ portrait placeholder — traveller, studio light ]`) sits right of centre, overlapping the type, with a small `ID_00 · REC` tag and a blinking record dot. A dune photograph placeholder stretches along the bottom as a horizon band.

Over the type, a glass dossier strip carries the announcement in plain language: the traveller is Mara Voss, a principal product designer travelling from Porto to Reykjavik to Montreal for the Northlight Assembly, 14–20 March 2027, and invites fellow designers to meet along the way. Beside it, a countdown panel labelled `T-minus · Northlight Assembly, Montreal` shows days, hours, minutes, and seconds in acid mono digits, with three city clocks underneath showing local time in each checkpoint city. A scroll cue — a small chevron stack with the words `Scroll to catch up` — pulses at the bottom centre. Three city-code buttons (`POR`, `REY`, `MTL`) jump-scroll to the matching checkpoint in Scene 03.

## §4 Scene 02 — Identity and conversations

Scene 02 opens with a dossier card styled like a personnel file: a header row `About` with a live status dot, then labelled rows — CodeName `Veldt 2.0`, Name `Mara Voss`, Role `Principal Product Designer`, Location `Porto` — each row separated by a hairline, label in muted mono, value in the interface voice. A second portrait placeholder sits beside the card with a caption strip.

Below, a conversations block headed `Conversations` with the index line `Nº 27 · 04 topics` introduces four starting topics as large tappable rows: `AI × Design`, `Design × Narrative`, `Systems × Meaning`, and `Craft × Speed`. Each row carries a plus glyph; opening a row reveals two or three sentences of fictional discussion copy and a `Bring this up over coffee` chip that pre-fills the meet-up sheet topic. A pull-quote panel interrupts the list: `Design is in the back seat. The tools are driving.` set in the headline voice with the second line in acid. The rows are real buttons with expanded state announced to assistive technology.

## §5 Scene 02B — The desert ride game

Between identity and journey, the page breaks into a playable side-scrolling desert ride rendered on canvas inside a full-width stage. An intro card explains the premise: cross the flats to the first checkpoint city, collect the skills a designer needs to ship, and follow the arrow home. Controls are listed as key caps: up arrow to drive, down arrow to brake and reverse, left and right to steer, shift for turbo and jump, escape to end the ride. On touch devices the same controls appear as on-screen pedals and steer buttons.

The HUD inside the game shows altitude, distance remaining to the city, speed, collected skill count, and a direction arrow. Skill pickups are acid diamonds labelled with short words such as `Systems`, `Motion`, `Type`, `Research`, `Prototyping`, and `Story`. The sky gradient shifts from ink through violet toward magenta as the rider progresses. Reaching the city triggers a checkpoint panel: `Checkpoint · POR — Arrived`, a summary of skills collected, and three choices: `Enter the city` (continues scrolling), `Keep riding` (free ride), and `View leaderboard`. A sign-in card asks for a rider name for a fictional public leaderboard, with `Start ride` and `Ride unranked` options; names are stored locally only and the leaderboard is a short fictional table. The game must be fully skippable: scrolling past it never traps the visitor, and escape always returns control to the page.

## §6 Scene 03 — Journey, three checkpoints

Scene 03 is the mapped journey, introduced by the headline `Journey` and a route summary. A large map panel shows a stylised great-circle arc across a dark landmass placeholder, with longitude and latitude graticule labels in mono, region names in muted caps, and three checkpoint nodes: `POR` Porto, `REY` Reykjavik, `MTL` Montreal, each with fictional coordinates and dates. A flight readout panel beside the map updates while scrolling: status (`In flight`), leg, date, elapsed time, altitude, local time zone, and distance covered of the total, with the arc drawing itself in acid as the visitor scrolls through the pinned scene.

Each checkpoint then gets its own full-height panel:

- Checkpoint 01 / 03, `Where it starts` — Porto. Date, time zone, and a `Wheels up` line giving the first leg duration and distance. Six stop cards follow in a horizontal-feeling grid: a tiled old-town lane, a riverside market, a lighthouse walk, a bookshop quarter, a night tram terminus, and a hilltop garden, each with a day tag, a one-line invitation, and a small image placeholder.
- Checkpoint 02 / 03, `First hellos` — Reykjavik. A live meet-up card with a pulsing `Live` dot, the date range, and a `Meet up in Reykjavik` button opening the meet-up sheet. A road-sign sequence styled as highway distance boards counts down the fictional overland leg to Montreal through named fictional towns, each board a green-steel panel with white mono type and a shrinking distance figure.
- Checkpoint 03 / 03, `The big room` — Montreal. Three day passes for the Northlight Assembly are shown as perforated ticket cards (Day 01, Day 02, Day 03) with the traveller name and role, a barcode placeholder strip, and a tear line. A second live meet-up card offers `Meet up at the Assembly`.

A slim itinerary rail stays visible through the scene showing the four legs with dates, the active leg highlighted in acid, the completed legs in mint, and the upcoming legs muted.

## §7 Scene 04 — Selected work

Scene 04, headed `Selected work` with the index line `03 projects · 2025—2026`, presents three project cards as camera-viewfinder frames: corner brackets, a top strip reading `IMG_01.RAW · REC` with a blinking dot, and a large image placeholder. Under each frame: an index `01 / 03`, a category line such as `SELECTED WORK · 01 / 03`, the project title in the headline voice, a type-and-year tag, and a dossier block with CodeName and About rows. A telemetry trio (`SIG`, `IDX`, `LOAD`) with fictional values sits at the card foot, and an `Open project` button opens the project sheet.

The three fictional projects are: `Stagecraft Studio`, a prototype tool for directing generated video with cinema-style camera controls, signal magenta; `Intent Canvas`, a prototype that clusters a visitor's ideas into themes on a live canvas, signal mint; and `Solenne`, a short animated film about a lone cartographer crossing a flooded desert, signal violet. On desktop the cards advance one at a time with scroll, the incoming card rising and slapping into place; on mobile they become a swipeable row with a `01 / 03 · Swipe` indicator. The project sheet that opens is a full-height panel with a larger placeholder, three paragraphs of fictional case copy, a credits row, and a close button; it traps focus while open and returns focus on close.

## §8 Scene 05 — On the table, and Scene 06 — Sign-off

Scene 05, `On the table`, is a kinetic type wall: six conversation topics (`Design for Humanity`, `Generative Art`, `Adaptable UI`, `Human + AI Craft`, `Ethics & Trust`, `The Next Designer`) repeat in three marquee rows moving at different speeds and directions, outlined and solid rows alternating, with the row speed tied to scroll velocity — the hint line reads `06 topics · bring your own · scroll faster to speed it up`. Below the wall, four format chips (`Coffee chats`, `Walk & talk`, `Show & tell`, `City tour`) let the visitor pick a meet-up format, which is carried into the meet-up sheet.

Scene 06 is the sign-off: the poster greeting returns at a smaller scale with `2.0` as an oversized numeral, the traveller handle `@veldt` and role line, and a short farewell paragraph about flying home with new friends and better questions. Two calls to action sit side by side: `Book a call` linking to `https://meet.veldt.example/call`, and a scan panel with a QR-style placeholder box, an animated scan line, and the caption `Scan // Profile` linking to `https://profile.veldt.example`. A status strip reads `LINK ACTIVE · 200` with a node identifier, and the footer line is a fictional copyright notice with the year. A back-to-top control appears once the visitor has scrolled past the hero.

The meet-up sheet, reachable from every checkpoint and topic, is a bottom sheet on mobile and a centred panel on desktop. It asks for a name, a profile link, a preferred day chosen from pill options, and a topic; the helper text explains that a first name and last initial appear on a public stamp once approved, and that the profile link is only sent to the traveller. Submitting shows a stamped confirmation, `You are on the list`, with a mint stamp graphic; if submission is unavailable, the sheet honestly says so and offers `hello@veldt.example` instead. The sheet slides up with a scrim behind it and closes on escape, scrim tap, or its close button.

## §8A Motion Table

Evidence note: motion was reconciled from rendered capture on desktop (1440×900) first, then measured stylesheet values, then script timing literals. The mobile capture pass did not complete, so mobile-specific motion is not recorded and the responsive notes below are breakpoint-inferred. Loader pulse, loader progress lines, blinking record dots, and the QR scan line are ambient or loading artifacts; they are listed for completeness but excluded from the genuine interaction counts. No consent or cookie control exists on the page and none was interacted with.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Film grain overlay | Stepped grain shuffle, infinite | 660 ms | steps(4) |
| Page load | Award badge placeholders | Slow continuous rotation, infinite | 24000 ms | linear |
| Page load | Scroll cue chevrons | Stepped nudge downward, infinite | 1200 ms | steps(3) |
| Page load | Record dots | Hard blink, infinite (artifact, excluded) | 1000 ms | steps(1) |
| Loader exit | Loader panel | Clip-path wipe away | 800 ms | cubic-bezier(0.7, 0, 0.2, 1) |
| Loader exit | Loader core | Scale and fade out | 600 ms / 400 ms | cubic-bezier(0.7, 0, 0.2, 1) / ease |
| Loader exit | Award row | Height opens, then translate settles | 500 ms, then 1100 ms | cubic-bezier(0.2, 0.9, 0.2, 1), then cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Award badge | Bottom offset and translate lift | 500 ms / 250 ms | cubic-bezier(0.2, 0.9, 0.2, 1) / ease-out |
| Hover | Award badge | Transform settle | 400 ms | cubic-bezier(0.2, 0.9, 0.2, 1) |
| Scroll into view | Scene panels | Translate rise with opacity fade | 300 ms / 200 ms | cubic-bezier(0.2, 0.9, 0.2, 1) / ease |
| Scroll into view | Map stop markers | Translate and opacity in | 450 ms / 350 ms | cubic-bezier(0.2, 0.9, 0.2, 1) / ease |
| Scroll (scrubbed) | Journey arc and flight readout | Arc draws, counters advance with scroll | scrubbed, smoothing 600–800 ms | linear (script literal) |
| Scroll (scrubbed) | Hero greeting wall | Rows drift at different rates | scrubbed | not recorded |
| Scene change | HUD scene label and leg rail | Colour and border-colour swap | 300 ms | ease |
| Scene change | HUD corner brackets | Opacity and visibility fade | 300 ms | ease |
| Hover | City-code buttons | Border and background colour swap | 200 ms | ease |
| Open sheet | Meet-up / project sheet | Slide up into place | 450 ms | cubic-bezier(0.2, 0.9, 0.2, 1) |
| Close sheet | Meet-up / project sheet | Slide down and fade | 340 ms | cubic-bezier(0.5, 0, 0.8, 0.4) |
| Open sheet | Scrim | Fade in | 300 ms | ease |
| Close sheet | Scrim | Fade out | 340 ms | ease |
| Open card | Work card detail | Rise, then slap settle | 800 ms | cubic-bezier(0.2, 0.9, 0.2, 1) |
| Submit | Confirmation stamp | Thunk scale-in | 600 ms | cubic-bezier(0.2, 0.9, 0.2, 1) |
| Topic select | Meet-up prompt card | Pop in with slight overshoot | 350–450 ms | cubic-bezier(0.2, 1.2, 0.3, 1) |
| Sound on | Equaliser bars | Stepped level bounce, alternate, infinite | 600 ms | steps(3) |
| Idle hint | Game hint chip | Stepped nudge, alternate, infinite | 800 ms | steps(3) |
| Glitch accent | Headline word | Stepped glitch burst, once | 180 ms | steps(3) |
| Scroll past hero | Back-to-top control | Opacity, transform, visibility in | 250 ms | ease |
| Journey dock | Itinerary dock | Part-in rise | 500 ms | ease-out |
| Video panel | Checkpoint video placeholder | Opacity fade in | 500 ms | ease |
| Long fade | Scene backdrop | Slow opacity settle | 1400 ms | ease-out |
| Script tweens | Assorted entrances | Translate / opacity / scale entrances | 200–900 ms, most commonly 300 ms | power2 / power3 / back.out family (script literal) |
| Script stagger | List and chip groups | Staggered entrances | 30–200 ms between items | not recorded |
| Mobile motion | All scenes | not recorded | not recorded | not recorded |

The house easing is `cubic-bezier(0.2, 0.9, 0.2, 1)`; it should be the default for every transition not listed above. Stepped easing is a deliberate aesthetic: grain, cue, equaliser, hint, and glitch all move in visible steps rather than gliding. Nothing eases with a bounce except the small overshoot on prompt cards and script entrances.

## Responsive

Breakpoints measured in the stylesheet: 1100px, 1020px, 820px, 680px, 620px, and 520px, plus hover-capability and reduced-motion queries. Desktop above 1100px gets the full HUD, side-by-side dossier panels, and the pinned journey map. Between 821px and 1100px the dossier panels narrow and the stop-card grid drops a column (breakpoint-inferred). At 820px and below the layout becomes a single column: the greeting wall scales down, the portrait placeholder moves above the announcement strip, checkpoint panels stack, work cards become a swipeable row, and the meet-up sheet becomes a bottom sheet. At 520px and below, HUD edge readouts and the award row hide, type sizes sit at their clamp minimums, and game controls switch to on-screen pedals. Hover-only effects are disabled where hover is unavailable, and touch targets stay at least 44px. Mobile rendered motion was not recorded, so mobile animation behaviour beyond these breakpoint rules is unverified; keep the same durations and easings as desktop unless a scene is explicitly simplified.

## What does not exist

- No cookie banner, consent dialog, or privacy wall of any kind.
- No real person, real conference, real project, real award, or real social profile; every name, date, coordinate, and metric is fictional.
- No shop, pricing, checkout, or payment flow.
- No blog, article list, or separate project pages; work opens in a sheet.
- No search, filter, or account system; the game leaderboard is local and fictional.
- No light theme and no theme toggle.
- No autoplaying audio or video; sound starts only from the toggle.
- No external images, fonts from a named foundry, or third-party embeds in the finished build; placeholders and system-available equivalents only.

## Build

Build a single HTML page with embedded or bundled CSS and JavaScript. Structure it as: loader, fixed HUD, then six scene sections with the game stage between scenes two and three, then the project sheet, meet-up sheet, and scrim. Use CSS custom properties for the seven palette colours, the fluid gutter, and the four type voices. Drive scene detection, HUD readouts, the countdown, and city clocks with small vanilla scripts; drive scroll-scrubbed scenes (hero drift, journey arc, work-card advance, marquee velocity) with a scroll-animation library or IntersectionObserver plus requestAnimationFrame, matching the durations and easings in §8A. Render the desert ride on a canvas with a simple physics loop, keyboard and touch input, pickup detection, and a finish state; keep it pausable and skippable. All sheets are dialog-style panels with focus trapping, escape to close, and labelled controls. Form validation is client-side with honest success and failure states. Honour `prefers-reduced-motion` by disabling loops, steps, and scrubbing while keeping all content reachable.

## Verify

- Header check: title, source address, type, author, and at most five tags are present and correct.
- Palette check: exactly the seven measured hex values appear, and no other hex colour is introduced.
- HUD check: scene readout, counter, scroll percentage, coordinates, countdown, and clocks all update live; award badges rotate and lift on hover.
- Scene check: all six scenes plus the game are reachable by scrolling, city-code buttons jump to the right checkpoints, and no scene traps scroll.
- Game check: keyboard and touch controls drive, brake, steer, turbo, and exit; pickups increment the counter; finishing shows the checkpoint panel; escape always exits.
- Sheet check: project and meet-up sheets open, trap focus, close on escape and scrim, and return focus; the form shows both success and honest failure states.
- Motion check: sampled durations and easings match §8A, stepped effects visibly step, and reduced-motion disables loops and scrubbing.
- Responsive check: layout holds at 1440px, 1024px, 820px, 620px, and 390px widths with no horizontal scroll and no overlapping HUD text.
- Content check: every name, place, date, project, and link is fictional, links use `.example` addresses, and every media area is a labelled placeholder.
