---
title: Corin Ferrand
sourceUrl: https://stediconsulting.fr/
siteType: Portfolio
author: agot
tags: playable portfolio, canvas game, interactive, projects dialog, bilingual
---

# Corin Ferrand

## Role

You are a senior front-end engineer and interaction designer building a playful single-screen portfolio that presents one fictional developer's work as a small video game. Reproduce the layout, states, and measured motion values in this specification, using only the fictional person, projects, places, and copy given here. Every illustration, portrait, screenshot, and scene element is a labelled placeholder box or a simple drawn shape with a caption in the accessibility tree; do not hotlink media, do not invent image addresses, and do not use a real person's likeness.

## Goal

Build "Corin Ferrand", the playable portfolio of a fictional technical lead. The entire visible homepage is one fixed full-screen game scene at dusk: a fantasy cityscape placeholder with a lit castle, a large elephant carrying a canopy seat, a distant iron lattice tower, a small child character, and drifting fireflies under a purple-orange sky. Over it sit an eyebrow, one serif headline, a subtitle, two short lines of copy, a sound toggle, a gold play pill, a cream projects pill, and a two-language switcher. A loading prelude runs first. Choosing the projects pill opens an in-page dialog listing nine fictional projects with a detail view; choosing play starts the game flow, inside which about, skills, experience, projects, and contact chapters exist as page content. The page itself never scrolls. There is no shop, price, account, checkout, or form anywhere in the build.

## Rules

1. Use the fictional names and copy in this specification exactly. Do not substitute a real person, real projects, real employers, or real cities.
2. Keep exactly one level-one heading on the homepage, reading "The Saga of Corin Ferrand" as one heading element with normal word spacing.
3. Every animation must carry the duration, delay, stagger, and easing stated in the motion table. Where a row says "not recorded", build the state change without inventing a timing value and leave a code comment naming the gap.
4. The homepage is fixed at one viewport height. Mouse wheel, PageDown, and End must not scroll the page or reveal a footer; chapters are reached through the game flow and the projects dialog only.
5. Media is always a labelled placeholder: a solid fill, a 1px dashed inner border, and a centred caption, for example "Placeholder: dusk cityscape scene, 1920 by 1080px". The canvas scene may be drawn with simple shapes and gradients, but it must read as a placeholder scene, not copied artwork.
6. Contact details use reserved example domains only, written mid-sentence inside parentheses, for example (hello@corinferrand.example) for project enquiries. Never print a telephone number or postal address.
7. No currency symbol and no currency code appears anywhere, because nothing is sold. Years, counts, percentages, and version-style numbers are the only numerals besides measurements.
8. Sound is optional and off until the visitor chooses otherwise in this build: the sound toggle shows its state, the play action must not force audio, and muting is always one activation away. Progress may be saved in local browser storage, matching the note in the contact chapter.
9. Keyboard access is mandatory: every pill, toggle, dialog control, and project row is reachable and operable by keyboard, focus is visible in pale gold, and Escape closes the projects dialog and any modal.
10. Honour the reduced-motion branch in the motion table, including its one unusual exception: the prelude dust fade still runs while everything else collapses to near-instant.
11. The build is self-contained. It must not reference any external design file, capture tool, or source document.

# Replica Specification

## §1 Palette and type

- Deep plum night `#160a26`: page background behind the scene and the darkest vignette stop.
- Aubergine `#2a1033`: sky gradient upper stop and dialog backdrop tint.
- Antique gold `#b98a3e`: play pill border, dialog frame, and heading rules.
- Bright gold `#ffd24a`: play pill fill and active language state.
- Pale gold `#ffe27a`: hover highlights, focus rings, and firefly dots.
- Cream `#fff3d6`: headline text, projects pill fill, and dialog text on dark panels.
- Warm brown `#7a3a12`: dialog panel shading and secondary borders.
- Mint accent `#5fe0c8`: small status accents, chapter markers, and link underlines in the game chapters.
- Headings use an elegant high-contrast serif with letterspaced small caps for eyebrows; a free alternative with the same posture is a classical roman serif at weight 600. Body copy uses a friendly humanist sans at 16px to 18px with 1.55 line height. The headline is cream serif, centred, and large: about 64px on desktop and 35.2px at a 390px mobile viewport, the mobile size being a rendered measurement.
- Pills use 999px radius. Dialog panels use 20px radius with a 2px antique-gold border and a soft holographic sheen layer. The scene vignette darkens toward the bottom so cream text stays readable.

## §2 Loading prelude

- On load and on reload, a brief loading screen appears before the hero: a studio wordmark placeholder reading "Ferrand Studio", the line "Crafting your adventure", and a percentage counter that climbs from low single digits upward, for example "Loading 2 percent" rising through "Loading 11 percent" and beyond. Write the word percent out in visible copy if a percent sign would clutter the design; the counter itself is the point.
- Prelude motion is measured twice over and the rendered values govern: the background image fades in over 1400ms after a 50ms delay with linear easing as rendered, and a dust layer fades over 2200ms with linear easing as rendered. The stylesheet declares ease for both, so record the discrepancy in a code comment and build the rendered linear values.
- A loader element then fades out through a script-driven web animation over 360ms with ease timing and forwards fill; this row was captured rendered and matches a script literal of the same value.
- The prelude is a loader, so it is documented here and in the motion table but never counted as homepage motion. Under reduced motion the prelude background is shown statically at full opacity, while the dust fade is explicitly preserved at 2200ms; keep that exception exactly.

## §3 Hero cover

- One fixed section fills the viewport. The background is the dusk cityscape placeholder scene: lit castle and tower at the left, a large elephant with a canopy seat at the right, a distant iron lattice tower centre-right, a small child character at lower left, and fireflies in a purple-orange dusk sky with a dark vignette at the bottom. Draw it as layered gradient shapes with a caption in the accessibility tree, or as one labelled placeholder box; either way it must not copy real artwork.
- Eyebrow, centred, letterspaced capitals: "Interactive Portfolio".
- The single level-one heading, centred cream serif: "The Saga of Corin Ferrand".
- Subtitle, centred: "Technical Lead, Web Platforms, 34 years old, based in the fictional harbour town of Bellhaven".
- Two centred copy lines: "I present my projects as a video game." and "There is sound: you can mute it just below, or hit Play."
- Controls row, centred: a sound toggle pill whose accessible name is "Sound on. There is music and sound effects. Activate to mute.", a gold pill reading "Play" with a triangular play glyph, and a cream pill reading "See my projects". Hovering the play pill produced no clearly visible change in observation, so keep its hover subtle: a 120ms filter and shadow shift only.
- A language switcher shows two options, "Locale A" and "English", as a pressed-state toggle with English active. Switching languages animates copy through the script-literal values in the motion table; the alternate-language copy itself is fictional placeholder text of the same length, and English remains the default on load and reload.
- Ambient scene motion is tiny: fireflies drift and the sky shimmers. A two-second pixel comparison changed only 0.14 percent of sampled pixels, consistent with small drifting particles and nothing else moving. No stylesheet timing measures the canvas drift, so its duration is not recorded; implement a slow particle drift on a canvas with requestAnimationFrame, keep it subtle, and stop it under reduced motion.
- Scrolling does nothing: wheel, PageDown, and End leave the hero fixed, and no footer becomes visible. A footer exists in page content with a copyright line "Copyright 2025 Corin Ferrand, Interactive Portfolio", a credit line "Designed and coded with love by Corin Ferrand", and legal and privacy links, but it is not reachable by scrolling the cover; place it inside the contact chapter instead.

## §4 Projects dialog

- Activating "See my projects" opens an in-page dialog headed "My projects" with the line "Nine adventures, nine worlds to explore." The panel pops in over 320ms with cubic-bezier(0.2, 1.2, 0.4, 1), an overshoot ease, both fill.
- Nine project rows, each with a fictional name, a type, and the year 2025: "Listhaven" (web app), "Valley Scope" (web app), "Ferrand Studio Site" (web app), "Meadow Farm Stay" (web app), "Thinktank Cards" (web app), "Tortoise Trail" (web app), "Postbox" (web app), "Evolis Garden" (web app), and "Steady Bowl" (game). Eight are web apps and one is a game; keep that ratio.
- Selecting a row opens a detail card that pops in over 420ms with cubic-bezier(0.2, 1.3, 0.4, 1). A holographic sheen sweeps the card continuously over 5500ms linear infinite, fading through a 250ms ease opacity transition on its overlay. Under reduced motion the sheen animation is removed and its background position is fixed.
- Only the first project's detail is fully specified, matching what was opened in observation. "Listhaven" carries the tagline "The shared list app for groups." and body copy: "Listhaven is a modern web app that makes shared lists simple: create a group, invite friends, and decide together what to do, watch, buy, or play. Everything syncs in real time, with a clean, playful interface. It is fully responsive, supports two languages, and was designed to be fast, accessible, and fun to use." Key features list: real-time collaboration over live sockets; create and manage groups; collaborative lists with members, comments, and reactions; mobile-first responsive design; dark mode and bilingual interface; secure authentication. A stack line lists generic layers only: "Front-end framework, server framework, database toolkit, relational database, live sockets, utility styling, containers". The reference description continued below a scrollable fold; keep the card scrollable and do not invent the truncated remainder as fact.
- The other eight detail cards carry a one-line fictional tagline, a short paragraph, and a stack line in the same pattern; their reference details were not opened, so mark them as fresh copy in a code comment.
- Dialog controls: "All projects", "Previous project", "Next project", "Close dialog", and "Back to the quest", each with the small chevron or arrow glyphs shown in the specification text. Close and navigation buttons transition background, colour, shadow, and transform over 120ms. A script-driven overlay fade of 200ms ease-out accompanies opening the detail, and a 340ms ease-out veil accompanies one modal variant; both are script literals.
- Project rows also fade in with a stagger when a chapter list appears: 240ms ease-out each, delay 160ms plus 70ms per index, opacity only. This is a script literal; apply it to the projects list entrance.

## §5 Game chapters

- Activating "Play" starts the game flow. The game itself was deliberately not started during observation, because the session was text-only and the game involves sound; the chapters below are therefore page-content findings, not visually verified screens. Build them as simple chapter panels reached in order, and mark their on-screen order as not recorded in a code comment.
- About chapter, headed "About Corin": "I turn ideas into reliable, elegant, and useful products."; "I love crafting clean, accessible, and delightful digital experiences."; "From the very first line of code to the final pixel, I care about quality, performance, and the people who will use what I build." Three stat blocks read "18 years of code", "16 years of web", and "200 plus projects delivered", written with the word plus.
- Skills chapter, headed "Skills": "A toolbox built over 18 years of building for the web." and "Clean, reliable, accessible." Eight category groups: Front-end, Back-end, Data and AI, DevOps and Cloud, 3D and Creative, Design and UX, Methods and Tools, and Soft skills. Fill each group with four to six generic fictional skill chips; specific tool names were not recorded.
- Experience chapter, headed "Experience": "Every project taught me something. Here are the most meaningful ones." and "A journey through code, teams, and products." Build a vertical timeline of fictional roles with years; employer names are invented.
- Projects chapter, headed "Projects": "Nine adventures, nine worlds to explore." and "From web apps to 3D games, each project is a playable chapter of my story." This chapter reuses the nine projects from the dialog.
- Contact chapter, headed "Contact": "Let us craft your next adventure together", an "Email me" action using (hello@corinferrand.example) written mid-sentence in the chapter copy, a "See the CV" action that opens an in-page summary panel rather than downloading anything, and the note "This site is a game. Your progress is saved locally in your browser." Social actions for a professional network and a code host point to reserved example domains written mid-sentence, for example profiles at (linkedin.example) and (github.example) for the fictional developer. No telephone number, postal address, or booking link exists.
- Chapter furniture measured in the stylesheet: a heads-up display with buttons transitioning filter and transform over 120ms, a chapter label fading over 500ms ease and sliding over 550ms with cubic-bezier(0.2, 0.8, 0.3, 1), a heads-up menu popping in over 180ms ease, a carousel track sliding over 420ms with cubic-bezier(0.4, 0.1, 0.2, 1), carousel navigation over 120ms, an overlay entrance over 500ms ease, an audio panel popping in over 180ms ease, and touch buttons responding over 100ms background and opacity and 60ms transform.
- Contact chapter panels pop in over 320ms with cubic-bezier(0.2, 1.2, 0.4, 1), the full contact panel over 300ms with the same easing, contact links shift shadow over 140ms ease, and a replay play button pulses over 1700ms ease-in-out infinite. That pulse belongs to the contact chapter; it was not isolated on the hero play pill, whose pixel comparison showed fireflies only, so do not add the pulse to the hero.
- A collection-slot pop of 500ms with cubic-bezier(0.2, 1.4, 0.4, 1) exists in the stylesheet but its carrier never appeared in the served markup and it was never observed; build it only if a collection mechanic is added, and label it not recorded in the motion table.
- Script-driven chapter transitions include a 660ms entrance with cubic-bezier(0.5, 0.02, 0.3, 1), a 400ms slide with cubic-bezier(0.2, 0.9, 0.25, 1), a 720ms settle with cubic-bezier(0.32, 0.5, 0.35, 1), and an infinite 2800ms rotation with cubic-bezier(0.5, 0, 0.25, 1). Their exact element mapping was not recorded; assign them to chapter entrance, panel slide, hero settle, and a rotating emblem respectively, and say so in code comments.

## §6 Lightbox

- A lightbox layer exists for project imagery: it enters over 180ms ease-out, its close and navigation controls transition over 120ms, and a spinner rotates over 700ms linear infinite while media loads. The lightbox was never opened during observation and the spinner was never seen, so build the layer, keep every image a labelled placeholder, and mark the spinner as measured but not observed in the motion table. Under reduced motion the lightbox entrance animation is removed.

## §7 Language switch animation

- Switching language animates text blocks through script-driven web animations with durations of 460ms, 520ms, 640ms, and 380ms, using easings cubic-bezier(0.34, 1.3, 0.5, 1), cubic-bezier(0.2, 0.8, 0.3, 1), ease-out, and cubic-bezier(0.2, 0.7, 0.3, 1) respectively, including a slight blur and horizontal travel. The switch was not operated during observation and English stayed active throughout, including after reload; implement the toggle with these values and keep English as the default.


## §8A Motion Table

Sourcing note: a rendered-animation capture succeeded on its second attempt for this remake, after a first attempt failed on a proxy connection error. It recorded three animation events across 620 sampled frames: the two prelude fades and one script-driven loader fade, plus a mobile emulation pass. Rendered values govern where they differ from the stylesheet, and the one disagreement is called out in the table. All other rows are CSS-measured from the single served stylesheet, script literals from the game and language scripts, or live observation, in that trust order: rendered capture, then CSS measured, then script literal, then live observation. The headline stayed at full opacity with no transform across every sampled frame, and the modal card was sampled moving from opacity 0 to opacity 1, confirming the dialog entrance without adding a new timing.

| Motion | Trigger | Timing | Source / status |
|---|---|---|---|
| Prelude background fade | Page load | 1400ms duration, 50ms delay, linear as rendered; stylesheet declares ease | Rendered capture governs; loader row, documented not counted |
| Prelude dust fade | Page load | 2200ms duration, no delay, linear as rendered; stylesheet declares ease | Rendered capture governs; loader row, documented not counted |
| Loader fade out | Prelude completes | 360ms, ease, forwards fill | Rendered capture and script literal agree |
| Firefly drift and sky shimmer | Automatic on cover | Not recorded; 0.14 percent of sampled pixels changed over about 2 seconds | Live pixel comparison; canvas motion, no stylesheet timing |
| Headline entrance | Page load | No transform and full opacity across 620 sampled frames | Rendered capture; headline is static after prelude |
| Sound toggle button | Hover and activation | 120ms background, border colour, shadow, and transform, ease | CSS measured; toggle not operated live |
| Play and projects pills | Hover and activation | 120ms transform, shadow, and filter, ease | CSS measured; play hover showed no clearly visible change live |
| Projects dialog panel pop | Projects pill activation | 320ms, cubic-bezier(0.2, 1.2, 0.4, 1), both fill | CSS measured; dialog opened live |
| Project detail card pop | Project row activation | 420ms, cubic-bezier(0.2, 1.3, 0.4, 1), both fill | CSS measured; first detail opened live; card opacity sampled 0 to 1 in capture |
| Detail overlay fade | Detail opens | 200ms opacity, ease-out | Script literal |
| Modal veil fade | Modal variant opens | 340ms opacity, ease-out | Script literal |
| Holographic sheen sweep | Automatic on detail card | 5500ms linear, infinite | CSS measured; card opened live, sheen not isolated |
| Sheen overlay fade | Card state change | 250ms opacity, ease | CSS measured |
| Modal close button | Hover | 120ms background and transform | CSS measured |
| Projects close button | Hover | 120ms shadow | CSS measured |
| Project list stagger fade | Chapter list appears | 240ms opacity, ease-out, delay 160ms plus 70ms per index | Script literal |
| Lightbox entrance | Image activation | 180ms, ease-out | CSS measured; lightbox never opened live |
| Lightbox spinner | Media loading | 700ms linear, infinite rotation | CSS measured; never observed live; do not count as verified motion |
| Lightbox controls | Hover | 120ms background, colour, and transform | CSS measured |
| Overlay entrance | Chapter overlay opens | 500ms, ease, both fill | CSS measured |
| Audio panel pop | Sound control activation | 180ms, ease, both fill | CSS measured; sound not operated live |
| Heads-up display buttons | Hover | 120ms filter and transform | CSS measured; in-game, not operated live |
| Chapter label | Chapter change | 500ms opacity ease; 550ms transform cubic-bezier(0.2, 0.8, 0.3, 1) | CSS measured; in-game |
| Heads-up menu pop | Menu activation in game | 180ms, ease, both fill | CSS measured; in-game |
| Carousel track slide | Carousel navigation | 420ms transform, cubic-bezier(0.4, 0.1, 0.2, 1) | CSS measured; no carousel observed on cover |
| Carousel navigation | Hover | 120ms background, colour, and transform | CSS measured |
| Contact card and deck pop | Contact chapter opens | 320ms, cubic-bezier(0.2, 1.2, 0.4, 1), both fill | CSS measured; in-game, not operated live |
| Contact full panel pop | Contact chapter opens | 300ms, cubic-bezier(0.2, 1.2, 0.4, 1), both fill | CSS measured; in-game |
| Replay play pulse | Automatic in contact chapter | 1700ms, ease-in-out, infinite | CSS measured; not present on hero pill per pixel comparison |
| Contact close button | Hover | 120ms shadow | CSS measured |
| Contact links | Hover | 140ms shadow, ease | CSS measured |
| Touch buttons | Touch activation | 100ms background ease and opacity; 60ms transform ease | CSS measured |
| Chapter entrance, script-driven | Chapter change | 660ms, cubic-bezier(0.5, 0.02, 0.3, 1) | Script literal; element mapping not recorded |
| Panel slide, script-driven | Panel change | 400ms, cubic-bezier(0.2, 0.9, 0.25, 1) | Script literal; element mapping not recorded |
| Settle, script-driven | Scene settle | 720ms, cubic-bezier(0.32, 0.5, 0.35, 1) | Script literal; element mapping not recorded |
| Emblem rotation, script-driven | Automatic | 2800ms, cubic-bezier(0.5, 0, 0.25, 1), infinite | Script literal; element mapping not recorded |
| Language switch text travel | Language toggle | 460ms cubic-bezier(0.34, 1.3, 0.5, 1); 520ms cubic-bezier(0.2, 0.8, 0.3, 1); 640ms ease-out; 380ms cubic-bezier(0.2, 0.7, 0.3, 1) | Script literals; switch not operated live |
| Collection slot pop | Collection event in game | 500ms, cubic-bezier(0.2, 1.4, 0.4, 1) | CSS measured; carrier absent from served markup, never observed; not recorded as verified |
| Game play itself | Play pill activation | Not recorded | Deliberately not started in observation; chapters are page-content findings |
| Reduced motion branch | Reduced-motion preference | All animation and transition durations collapse to 0.01ms; sheen and lightbox animations removed; prelude background static; prelude dust fade preserved at 2200ms | CSS measured, eight declarations; keep the dust exception |

Implementation guidance: plain CSS transitions and keyframes cover every stylesheet row, including the overshoot pop easings; no animation library is required. Script-driven rows use the native web animations interface with the stated durations and easings. The canvas firefly drift uses requestAnimationFrame with a particle count low enough to keep the pixel change near the observed 0.14 percent, and it stops entirely under reduced motion. A free alternative for the whole build is the same native stack; there is no paid dependency to replace.

## Responsive

- Desktop reference viewport is 1920 by 1000px with the cover fixed at one viewport height and no page scroll. The scene, headline, and controls stay centred as a single composition.
- A rendered mobile pass at 390 by 844px measured the headline at 35.2px, page width equal to viewport width at 390px with no horizontal overflow, and body height equal to the 844px viewport, confirming the fixed single-screen layout holds on mobile.
- Stylesheet breakpoints cluster at 900px, 820px, 700px, and 560px widths, with height-based rules at 660px and 500px for short viewports. Below 820px, stack the controls row, shrink the pills, and let the projects dialog take nearly the full width with its own internal scroll. Below 560px, reduce body copy to 15px and keep tap targets at least 44px tall. In short landscape viewports, scale the scene down rather than allowing page scroll.
- Touch controls appear on coarse pointers with the 100ms and 60ms response values in the motion table.

## What does not exist

- No scrolling homepage, visible footer on the cover, or sub-pages reached from the cover; legal and privacy views exist only as content links inside the contact chapter, with their headings not recorded.
- No shop, cart, checkout, prices, account, login, search, newsletter, or contact form.
- No telephone number, postal address, or booking link; only the fictional harbour town is named.
- No verified gameplay: the play action, in-game chapter order, collection mechanic, and sound behaviour were not operated, and their timings beyond the listed literals are not recorded.
- No verified lightbox opening, spinner sighting, project-row hover effect, or alternate-language rendering; English is the observed default.
- No detail copy for eight of the nine projects beyond name, type, and year; their cards are fresh fictional copy.
- No currency anywhere, and no downloadable document; the CV action opens an in-page summary.

## Build

Build one fixed full-screen cover with the prelude, scene placeholder, eyebrow, single headline, subtitle, copy lines, sound toggle, play pill, projects pill, and language switcher. Add the projects dialog with nine rows and detail cards, the lightbox layer, and the five game chapters as panels reached through play, keeping the page itself unscrollable at every viewport. Use semantic landmarks, real buttons for every control, a pressed state on the language toggle, and a dialog role with labelled controls for the projects panel. Draw the scene from gradients and simple shapes or use one labelled placeholder box; keep firefly drift subtle and canvas-based. Apply every motion-table value literally, including the rendered linear prelude easings, the overshoot pop curves, the 70ms stagger step, and the reduced-motion dust exception. Keep all names, projects, and places fictional, all contact domains on reserved example domains written mid-sentence, and sound off until chosen.

## Verify

1. Confirm exactly one level-one heading exists, reading "The Saga of Corin Ferrand", with English active on load and after reload.
2. Confirm the page does not scroll with wheel, PageDown, or End, and no footer appears on the cover.
3. Watch the prelude on load and reload: background fade 1400ms after 50ms, dust fade 2200ms, loader fade out 360ms, then the identical cover.
4. Open the projects dialog, count nine rows with eight web apps and one game, open the first detail, and travel with previous, next, all-projects, and back controls by keyboard alone; Escape closes the dialog and focus returns to the projects pill.
5. Measure the dialog pop (320ms), detail pop (420ms), sheen sweep (5500ms), and button responses (120ms) against the motion table.
6. Check the hero over two seconds: only fireflies move, with no headline transform and no pulse on the play pill.
7. Enable reduced motion and confirm everything is near-instant except the 2200ms prelude dust fade, the sheen is static, and fireflies stop.
8. Check a 390 by 844px viewport: headline near 35.2px, no horizontal overflow, body height equal to viewport height, and tap targets at least 44px.
9. Search the finished build for currency symbols, real person or project names, and sentence-final example domains; every search must return zero hits.
