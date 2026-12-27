---
title: Fernworks Studio — Graphic Design and Art Direction
sourceUrl: https://www.yanndo.com
siteType: Agency & Studio
author: tole
tags: graphic-design, art-direction, playful, one-page, interactive
---

# Fernworks Studio — Graphic Design and Art Direction

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the one-page homepage of a fictional independent graphic design and art direction studio called Fernworks Studio. The studio is small on purpose: four people, no account managers, no marketing theatre. The page itself is the portfolio piece — a playful physical "machine" in which project images drop, tip, and pile up on a conveyor belt, plus a full-screen information layer covering the studio, its process, its team, its clients, and how to reach it. Every name, person, client, project, and sentence below is invented for this build; do not substitute any real studio, designer, client, or copy.

## Goal

Build one fixed-viewport, app-like page with two modes. In Work mode, a giant stacked wordmark sits behind a conveyor-belt machine: tapping or clicking drops the next project card, which falls with a slight rotation, lands on the belt, and is carried along while a caption row of small blocky chips names the project, its categories, and its year. A category filter narrows which projects drop. In Info mode, the machine fades back and a scrollable stack of five numbered chapters (Studio, Process, Team, Clients, Contact) takes over, with split-flap style chapter headings, word-by-word rising headlines, a team list with bouncing character avatars, an A-to-Z client index, and an oversized e-mail link. A short intro sequence drops the studio name onto the belt letter by letter before the machine starts. The visitor should understand within seconds that this is a design studio that builds joyful, tactile things, and should be able to browse projects, filter them, read about the studio, and reach the contact details without ever leaving the page.

## Rules

- Fictional content only. Use the invented names and copy in this specification. Contact addresses use the `.example` domain, for example `hello@fernworks.example`. Links that leave the page point to `https://fernworks.example/` placeholders or to in-page anchors; the phone number is a clearly fictional `+41 32 000 00 00` style placeholder.
- Media is never real photography, video, logos, or screenshots. Every project image, avatar, and illustration area is a labelled placeholder box or a simple geometric character built with CSS/SVG: a flat panel in one of the accent tints with a small caption such as `[ Project image — placeholder ]`, the correct aspect ratio, and no external URLs, stock libraries, or generated pictures.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, advertisement slot, or tracking notice of any kind, even as decoration.
- Seven measured hex values in §1 are the entire literal palette. The remaining hues (violet, leaf green, coral pink, signal red, the deepened pink used for small text, and every night-mode counterpart) are described in words only; realise them by mixing the measured anchors or by named CSS colours close in spirit, but do not introduce further hex literals anywhere in the build.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Anything listed as not recorded must not be given an invented timing; either leave it static, tie it directly to pointer or scroll position with no time-based easing, or reuse the nearest measured row and say so in a code comment.
- Sound is opt-in and tiny: short synthesized blips on drops and landings, only after the visitor enables the Sound toggle (or after a first explicit tap), never autoplay with audio, and always mutable from the same toggle.
- Respect `prefers-reduced-motion`: skip the falling intro, the card drops, the avatar bounce, and the rising headlines; show the machine in a calm resting state with one project already placed and all text fully visible.
- Keyboard and touch parity: the Work/Info switch, the filter chips, the toggles, and every link work by keyboard with a visible focus ring; dropping the next project is also available as a real button, not only as a tap anywhere.
- One page only. Work and Info are two modes of the same page; project, client, and social entries are placeholder links, not separate routes.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Warm paper ground, the daytime page background: `#F5F3EE`
- Near-black plum ink, text and filled buttons: `#2E2E36`
- Bubblegum pink, the daytime hot accent for active states and caption title chips: `#FF78BC`
- Emerald, the laser line and the night-mode hot accent: `#2FD08F`
- Near-black violet ground, the night-mode page background: `#121116`
- Warm bone, the night-mode ink: `#E0DCCF`
- Clean paper white, card and sheet surfaces: `#FBFAF6`

Around those anchors sits a small supporting family described in words: a mid violet, a leaf green, and a coral pink used as category and character tints; a deeper, denser pink reserved for small text on the paper ground so it stays legible; a deep emerald for the laser line in daytime; and a signal red used sparingly for status dots. Every surface tone is a mix, not a new colour: panels are the ground mixed toward white, key/button wells are the ink mixed a few percent into the ground (a little more when active), dimmed text is roughly half ink, and hairlines are ink at about fifteen percent. The whole scheme flips with the device's day/night setting and with a manual Night toggle: at night the ground goes near-black violet, the ink goes warm bone, and the hot accent swaps from bubblegum pink to emerald, while the tints lighten slightly. Buttons are ink-filled with ground-coloured text and almost-square 2px corners that round into full pills on hover or when pressed/active; the active navigation button fills with the hot accent and takes ink text on it.

Typography is described by character, not by named proprietary faces. Two voices, both grotesque sans:

1. **Display grotesque** — a light-weight, tight-tracked grotesque with even stroke and slightly quirky letterforms, used for the giant wordmark, chapter lead headlines, team names, process step titles, and the oversized e-mail link. Measured sizes: wordmark rows clamp from about 64px to 180px on small screens and larger on desktop; lead headlines `clamp(34px, 5.3vw, 100px)` at line-height 0.98 and letter-spacing −0.03em, balanced wrapping, max width about 15.5em; team names `clamp(30px, 3.6vw, 68px)`; e-mail `clamp(34px, 5.6vw, 108px)` at line-height 1.05 and −0.035em tracking.
2. **UI grotesque** — a neutral, highly legible grotesque for buttons, captions, body copy, and the split-flap tiles. Body copy is `clamp(15px, 1.15vw, 19px)` at line-height 1.42; buttons and chips are small (roughly 13–15px); index numerals and superscripts are about 12px with slight positive tracking, uppercase where they act as labels.

Geometry: the page is a fixed full-viewport stage with no document scroll in Work mode. Chrome sits 14px from the top-left; buttons are 34px tall with 13px side padding and 2px gaps between siblings; filter and caption chips are 28px tall. Conveyor belts are 14px tall outlined tracks with a dotted centre line (dots every 10px). Info chapters are at least one viewport tall with padding of 112px at the top, `clamp(20px, 3.4vw, 56px)` at the sides, and a hairline rule between chapters. Corner radii are tiny — 1–2px on cards and tiles, 7px on belt ends — except pills at 999px and circles at 50%.

## §2 Intro sequence

On load, a full-screen paper-coloured intro layer (the highest layer on the page) plays a short physical gag and then fades away; it is also skippable by clicking or tapping it. Three stacked rows of giant display type spell the studio name in three lines — a small "STUDIO" line, the big name line, and a surname line — and the letters drop onto a conveyor belt drawn beneath them, one after another with a slight rotation and a squash on landing, accompanied by soft synthesized blips if sound is enabled. A slab-like bar lands between the name rows and absorbs the impact with a small dip. Once the stack settles, the belt carries the whole wordmark sideways off the stage (downward on small screens), the intro layer fades out over 500ms and becomes hidden, and the machine underneath is revealed already running. The exact per-letter timings are in §8A; under reduced motion the intro is skipped entirely and the machine appears at rest.

## §3 The machine (Work mode)

The stage is fixed, full-viewport, and overflow-hidden. Two horizontal conveyor belts — one near the top third, one lower — span the width: each is a 14px outlined track, open at the right end, with a dotted centre line that scrolls to suggest motion and a small axle circle at the left. Between and around the belts sits a "chute" area where project cards appear. A faint giant wordmark or rail graphic may sit behind the machine at low contrast; keep it quiet so cards read first.

Project cards are absolutely positioned panels with a 1px radius, a tinted placeholder image area filling the card, and a transform origin at the bottom-left corner so they tip like physical boards. Cards cycle through states: waiting in the chute, falling, tipping onto the belt, riding the belt, and resting at the bottom. The visitor drops the next project by tapping/clicking the stage (a "Tap to drop" hint chip floats near the chute until the first drop, then fades and drifts up) or by pressing the dedicated drop button. Each drop takes the next project from the filtered queue: the card falls from above with a slight random-feeling rotation, lands with a squash, and a caption assembles beside it — a row of small 28px chips that pin in one after another: the project title chip filled with the hot accent, then category chips, then a year chip, all ink-filled with ground text. A thin emerald "laser" line with end ticks flashes across the chute when a card passes it. Thirty-one fictional projects loop through the machine; eight named examples set the tone: "Legend of Time" (exhibition identity), "Mushroom Atlas" (editorial), "Portrait of a Lady" (campaign), "Night Museum" (signage), "Paper Planes" (branding), "House of Cards" (packaging), "The Perrin Letters" (book design), and "Shuttle Club" (poster series) — each with two or three categories from the filter list and a year between 2019 and 2026. Card fall physics (gravity, bounce, belt speed) are tied to the animation loop rather than a fixed duration; see §8A for what is and is not recorded.

## §4 Chrome: navigation, status, and toggles

Top-left, fixed, a row of ink buttons with 2px gaps: a square "+" toggle (34px wide) that unfolds a "more" group, then "Work" and "Info" buttons. The active mode button fills with the hot accent. Pressing "+" expands the hidden group sideways — a live clock chip showing the local time as `--:--` until it ticks, an open/closed status chip with a small LED dot (green when the studio is open, red when closed, based on weekday office hours), "Call" and "Mail" links, a "Sound on/off" toggle, and a "Night" toggle that forces the dark scheme. The unfolded chips fade in; the exact unfold choreography beyond the measured fades is in §8A. A thin vertical "link" line hangs from the navigation toward the filter row when filters are open, sliding sideways to point at the active control.

Below the navigation, the filter row appears in Work mode: a wrap of 28px chips, one per category — All, Art Direction, Branding, Web Design, UI / UX, Development, Editorial, Poster, Packaging, Exhibition, Signage, Campaign, Digital, Motion — each with a superscript count of matching projects. Chips pin in staggered from above when the row opens. Selecting a category restarts the drop queue with only matching projects; "All" restores the full set. On small screens the top chrome condenses and a bottom tab bar takes over: a centred floating row of taller (46px, minimum 74px wide) Work/Info buttons plus a "more" button that opens a bottom sheet listing Mail, Call, Sound, Night, and Captions toggles in two rows of light "lite" buttons (pale ink-mix fill, ink text). The tab bar slides down out of view when the sheet or Info scrolling needs the room, and returns afterwards.

## §5 Info mode: five chapters

Switching to Info fades the machine back under a progressive blur veil (layered backdrop blur strongest at the top edge) and fades in a scrollable column of five full-height chapters, each headed by a split-flap tile heading: the chapter number and name set as individual dark tiles with ground-coloured uppercase letters, a horizontal midline across each tile, and a quick flip as tiles settle — "01 STUDIO", "02 PROCESS", "03 TEAM", "04 CLIENTS", "05 CONTACT". Lead headlines rise word by word, each word sliding up from behind a mask with a small stagger; supporting blocks rise 28px while fading in, staggered by their order. Scrolling is contained inside the Info layer with no visible scrollbar.

**01 Studio.** A huge lead line — for example "A small studio making loud, careful things." — followed by two columns of body copy about being independent, senior-only, and allergic to marketing filler, then a Capabilities list: the same category names as the filter, set as large inline words separated by slashes, each with a superscript project count, each word a button that jumps back to Work mode filtered to that category. Hovering a capability word turns it the deep pink.

**02 Process.** A lead line such as "Four steps, no theatre." and a four-column row of steps pinned toward the bottom of the chapter: numbered "01." to "04.", each with a display-type title ending in a full stop ("Listen.", "Sketch.", "Build.", "Ship.") and a short paragraph. On narrow screens the steps stack.

**03 Team.** Two groups, "Studio" and "Network", each introduced by a small uppercase label. Every person is a row separated by hairlines: name in large light display type, a small geometric character avatar (simple SVG blob figure in a tint colour, labelled as a placeholder), role in small uppercase, and a short bio. Rows indent slightly on hover; when a row first scrolls into view its avatar drops in with a cartoon bounce — falling, squashing, rebounding twice, settling — and hovering a row makes the avatar hop once. Four studio members and two network collaborators are enough; invent names and roles across art direction, graphic design, technical direction, and 3D/motion.

**04 Clients.** A lead line such as "Some of the people we have made things with, from A to Z." followed by an alphabetical index grouped by initial letter: each group has a split-flap letter tile and a list of client names in large display type; names that link out carry a small superscript arrow and, on hover, shift right slightly and turn deep pink. Invent roughly thirty client names spread across the alphabet. Groups rise in with the same staggered fade as other blocks.

**05 Contact.** The oversized e-mail address as a single underlined-on-hover link (`hello@fernworks.example`), a phone number, the studio's fictional street address in a small Swiss city, and two note blocks — "New project" and "Internships" — each with a bold lead-in and two or three sentences. A final row repeats Call / Mail / Sound / Night as lite buttons for visitors who scrolled to the end.

## §6 Captions, status, and small systems

A Captions toggle (in the mobile sheet, and available on desktop in the unfolded group) shows or hides the project caption chips in Work mode for visitors who want the machine clean. The status chip computes open/closed from the visitor's local clock against weekday office hours and swaps its LED colour and label ("Open now" / "Back tomorrow" style copy). The clock chip updates once a minute. The Night toggle overrides the device colour scheme and remembers the choice for the session; the Sound toggle similarly remembers its state. None of these systems may block the machine: if scripting for them fails, Work and Info must still render.

## §7 Portrait guard and edge states

On a phone held in landscape (short height, no hover), the machine pauses behind a full-screen paper overlay: a small animated phone glyph — a rounded rectangle that rotates upright on a 2.8s loop while a square drops and an arrow fades in and out — beside the heading "Wrong way up." and one sentence explaining that the machine only runs upright and asking the visitor to turn back to portrait. The tab bar and sheet hide while the guard shows. Returning to portrait dismisses the overlay and resumes dropping. If the filtered queue is empty (a category with no projects), the chute shows a quiet empty state chip instead of dropping nothing silently; categories with zero projects are shown dimmed and are not selectable.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Intro letters | Drop onto belt with rotation and squash, staggered per letter | 900–980ms per letter (rendered capture), 70ms stagger between letters in a row, later rows offset by roughly 110ms per letter | Falling ease `cubic-bezier(.55,0,.9,.45)`; landing squash keyframes at 38/54/70/82/92% |
| Page load | Intro slab bar | Falls onto the name stack | 760ms (script literal) | Shared ease; impact dip of the stack 420ms |
| Intro end | Wordmark + belt | Carried sideways off stage (desktop) | 1050ms (script literal) | Belt dots scroll in sync; mobile variant slides down 700ms with 90ms delay |
| Intro end | Intro layer | Fades out and hides | 500ms opacity, visibility flips after 500ms | Linear fade |
| Tap / drop button | Project card | Falls, tips, lands on belt | Variable, roughly 240–1000ms per falling piece in rendered capture (physics loop, no fixed duration) | Rotation and squash on landing; belt carry speed not recorded |
| Card enters / leaves | Project card | Fades in and out as it joins and leaves the pile | 450ms opacity (rendered capture) | Ease |
| Chute opens | Hatch doors | Slide apart and return as a card drops | 468–780ms (rendered capture) | Linear |
| Caption assembles (small screens) | Caption chips | Slide/fade in, then out when replaced | 240ms in, 160ms ease-in out (rendered capture) | `cubic-bezier(.2,.8,.2,1)` in |
| Card lands | Caption chips | Pin in one by one from 6px above, fading | 450ms each, 55ms stagger | Shared ease, fill both |
| Filter row opens | Filter chips | Pin in staggered | 500ms each, 35ms stagger | Shared ease, fill both |
| Card passes laser | Laser line | Thickens and glows | 250ms | Box-shadow and scaleY transition |
| First drop | "Tap to drop" hint | Fades and drifts up | 500ms opacity, 600ms transform | Shared ease |
| Hover / active | Ink buttons | Corners round from 2px to full pill; colours swap | 300ms | Pill ease `cubic-bezier(.15,.66,0,1)` |
| Mode switch to Info | Info layer | Fades in after a beat | 450ms with 150ms delay | Visibility flips immediately |
| Mode switch to Work | Info layer | Fades out and hides | 400ms opacity, visibility after 400ms | Blur veil fades 400ms |
| Chapter enters view | Lead headline words | Rise from behind mask, word stagger | 900ms, 14ms stagger per word | Shared ease |
| Block enters view | Rising blocks | Fade in while rising 28px | 700ms opacity, 900ms transform, delay 120ms + 80ms per index | Shared ease |
| Chapter heading settles | Split-flap tiles | Quick vertical flip | 90ms | Linear, scaleY from 0.35 |
| Team row enters view | Avatar character | Cartoon drop: fall, squash, two rebounds, settle | 1050ms | `cubic-bezier(.3,.7,.4,1)`, fill both |
| Hover team row | Avatar + row | Avatar hops once; row indents 14px | Hop 600ms; indent 400ms | Shared ease; name colour 200ms |
| Hover client name | Index link | Shifts right, turns deep pink | 400ms padding, 200ms colour | Shared ease |
| Hover capability word | Capability button | Turns deep pink | 200ms colour | — |
| Hover e-mail link | Underline | Offset animates in, colour fades | 500ms offset, 300ms underline colour, 200ms text colour | Shared ease |
| Nav link indicator | Vertical link line | Slides to active control | 450ms left, 300ms transform | Shared ease |
| Status change | LED dot | Colour and glow swap | 200ms | — |
| Mobile sheet / tab bar | Tab bar | Slides down out of view / returns | 450ms | Shared ease |
| Mobile sheet opens | Sheet | Fades and rises | 300ms opacity, 450ms transform | Shared ease |
| Landscape phone | Rotate glyph | Phone rotates upright, square drops, arrow pulses, looping | 2800ms loop | Shared ease on rotation; square/arrow keyframed |
| Theme toggle | Page ground and ink | Colours cross-fade | 300ms background and colour | — |
| Caption show/hide | Caption row | Fades | 200ms opacity | Pointer events off when hidden |
| Card video/poster swap | Card media layer | Cross-fade | 350ms opacity | — |
| Sound blips | Synthesized tones | Short pitch-drop blips on drop/land | not recorded | Only when sound enabled |
| Belt dots | Dotted track line | Continuous scroll suggesting motion | not recorded | Tie to card carry; static under reduced motion |

## Responsive

Two measured breakpoints structure the layout: at 760px and below the page becomes the phone layout, and between 761px and 1100px a mid layout tightens type and columns; above that the full desktop machine runs. In the phone layout the intro wordmark rows clamp to `clamp(64px, 25vw, 180px)` with the small row at 22px, belts thin to 7px, the top chrome condenses, the bottom tab bar and sheet replace the unfolded toggle group, Info chapters keep their five-chapter stack with narrower side padding, process steps and studio columns stack to one column, and team rows compress to name-plus-avatar with role and bio beneath. The landscape-phone guard (§7) applies only to short, hover-less landscape viewports. Honest limits: the machine's card sizes and belt positions are viewport-relative and were verified at desktop (1440×900) and phone (390×844) sizes; intermediate heights, foldables, and very wide screens were not separately verified, so keep the stage fluid, cap the wordmark width, and let belts span the full width rather than fixing pixel positions. Touch targets stay at least 34px tall (46px in the tab bar); hover-only effects (pill rounding, row indent, avatar hop) must have pressed/focus equivalents and must never hide content.

## What does not exist

- No separate pages: no project detail pages, no about page, no blog, no shop, no booking flow.
- No cookie banner, consent controls, newsletter form, chat widget, or social feed embeds.
- No real photography, video, client logos, or downloadable portfolio PDF; all media are labelled placeholders.
- No search, no account system, no comments, no analytics-driven personalisation visible to the visitor.
- No footer sitemap; contact details live in the Contact chapter and the chrome toggles only.
- No horizontal scrolling anywhere; the only scroll is inside the Info layer.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: intro layer; fixed stage containing belts, chute, card layer, caption layer, laser, hint; top-left navigation with unfolded group; filter row; Info layer with five chapters; blur veils; mobile tab bar and sheet; landscape guard overlay. Drive the machine with a `requestAnimationFrame` physics loop for falling/tipping/riding cards, the Web Animations API for the intro letter drops, and an `IntersectionObserver` for headline word rises, rising blocks, and avatar drops inside the Info layer. Category data, projects, team, and clients live in one data object at the top of the script so counts in filters and capabilities always agree. Theme follows `prefers-color-scheme` with a manual override attribute; sound uses a tiny WebAudio oscillator helper created only after user interaction. All placeholder media are tinted boxes with captions; avatars are inline SVG blob characters. Keep everything keyboard reachable with visible focus, aria-pressed on toggles and filters, and aria-current on the active mode button.

## Verify

- Load the page: the intro letters drop, settle, ride off, and the machine appears; clicking during the intro skips it cleanly. With reduced motion emulated, no intro or falling occurs and content is fully visible.
- Drop several projects by tap and by keyboard button: cards fall, tip, land, captions pin in staggered, the hint disappears after the first drop, and the queue loops through all thirty-one projects.
- Filter by two categories and back to All: chip counts match the data, only matching projects drop, and an empty category cannot be selected.
- Switch to Info: the veil blurs the machine, chapters scroll internally, flap headings flip, headlines rise word by word, avatars bounce once on entry and hop on hover, client names shift on hover, and capability words return to Work filtered correctly.
- Toggle Night, Sound, and Captions in both desktop chrome and the mobile sheet: scheme flips with the measured cross-fade, blips sound only when enabled, captions hide and return.
- Resize to 390×844: tab bar and sheet work, chapters stack, nothing overlaps the chrome; rotate to a short landscape viewport and confirm the portrait guard appears and dismisses on return.
- Check the palette: only the seven measured hex values appear as literals; every other colour is a mix or a named colour. Confirm no cookie/consent UI exists anywhere.
