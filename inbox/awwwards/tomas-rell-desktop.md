---
title: Tomas Rell — Desktop Portfolio
sourceUrl: https://www.pradyumna-design.com/
siteType: Portfolio
author: tole
tags: portfolio, desktop metaphor, dial menu, draggable windows, dark mode
---

# Tomas Rell — Desktop Portfolio

## Role

You are a front-end developer building a single-page portfolio that behaves like a small, playful operating-system desktop. The fictional owner is Tomas Rell, a designer and front-end developer based in the invented harbour city of Port Sable. Everything the visitor needs — selected work, an archive, an about note, contact details, and a handful of personal text files — lives on one fixed, full-viewport stage. There is no conventional scrolling page, no top navigation bar in the usual sense, and no separate routes for the main sections: the visitor turns a large circular dial, opens folders and files, and moves overlapping windows around the desk.

Build the experience as a self-contained front end with fictional content only. Every project, person, place, price, and address named in this specification is invented for the replica. Use labelled placeholder boxes wherever imagery would appear; do not fetch or hotlink any real artwork, photography, logos, or screenshots.

## Goal

Recreate the feeling of arriving at someone's tidy-but-lived-in computer desktop and being invited to poke around. The first seconds are a choreographed intro: dozens of tiny folders and text files scattered across a near-black field converge toward the centre while a thin orbital ring rotates and a large percentage counter climbs. When the intro clears, the desk is revealed — a big circular dial menu in the middle, project folders and loose files arranged around it, a small status cluster in one corner, and utility controls (sound, light/dark theme, full screen) in the opposite corner. Choosing a dial segment opens a draggable, resizable window; double-clicking a folder opens its case-study window; opening a text file shows a plain note window. The whole thing should feel precise, monochrome, and quietly witty rather than flashy.

## Rules

- One viewport, no page scroll. The stage is exactly the height of the window; content that does not fit lives inside windows with their own internal scroll areas.
- Fictional content only: the owner, projects, clients, city, email addresses, and file names in this document are invented. Contact links use the `.example` suffix (for example `hello@tomasrell.example`) and must never point at a real domain.
- Media is always a labelled placeholder box stating what would sit there, such as "Placeholder: project cover, top-aligned screenshot crop". Never embed real images.
- Colour comes only from the measured palette in §1. Do not introduce accent hues beyond the three small window-control dots, which are described in words.
- Type character only, never named commercial typefaces: a tall condensed sans for huge numerals and dial labels, a characterful grotesque for window titles, a clean humanist sans for body copy, and a mono for file names and metadata.
- Motion timings are specified in §8A with measured millisecond values. Where a value is marked "not recorded", choose a tasteful equivalent and do not present it as measured.
- Respect `prefers-reduced-motion`: the intro collapses to a short fade, scattered pieces do not travel, and windows appear without scaling or blur.
- The intro plays once per session. A returning visitor in the same session goes straight to the desk; a stored theme preference is honoured on load, defaulting to dark.
- Never replicate any cookie or consent banner or marketing popup. None belongs in this build.
- Keyboard access matters: every folder, file, dial segment, and window control is focusable, focus is visibly outlined, and Escape closes the frontmost window.

# Replica Specification

## §1 Palette and type

The palette is almost entirely monochrome, measured from the source styles. Seven values are enough:

- Dark background (the default theme): `#0e0e0d`, a warm near-black.
- Dark-theme ink: `#f1f1ee`, a soft off-white used for text, the dial ring, and the cursor ball.
- Dark folder back: `#3b3b38`; dark folder front: `#4d4d49`. The folder glyph is built from these two greys — a darker rear panel with a tab, a lighter front panel overlapping it.
- Light background: `#f6f6f4`, a pale warm grey-white.
- Light-theme ink: `#0b0b0b`, effectively black.
- Light folder back: `#c4c4be`, with the front panel a step lighter again (describe it in words as pale stone grey rather than adding an eighth hex).

Secondary text is the ink colour at reduced opacity; hairlines are the ink at roughly fifteen percent. Window chrome is the background colour lifted slightly toward the ink, with a one-pixel hairline ring and a deep soft drop shadow. The only saturated colour anywhere is the trio of small circular window controls — muted red, amber, and green dots in the window title bar, in that order — plus the cover imagery inside folders, which in this replica is placeholder boxes.

Typography has four voices. First, a tall condensed sans, uppercase, tight leading (around 0.78), used at enormous sizes for the intro percentage counter (clamped between roughly 110px and 380px, scaling with viewport width) and for the curved labels around the dial. Second, a slightly quirky grotesque for window titles and project names, semibold, tight tracking. Third, a neutral humanist sans for body text at 15–16px with relaxed leading. Fourth, a monospace for file names (12px, medium, centred under each icon, truncated with an ellipsis), tiny uppercase file-type tags (9px, wide tracking), metadata rows, and the corner clock. Numerals are tabular wherever they count or tick.

Layout rhythm: a four-pixel spacing unit underpins padding; window title bars use about 16px horizontal and 10px vertical padding; corner clusters sit about 20px from the edges. Corner radii are small and consistent — 6px on folder panels and window corners, fully round on dots, the dial, and the cursor ball.

## §2 Intro sequence

On first load in a session, a fixed full-screen layer (the highest layer on the page) covers the desk in the dark background colour, regardless of the stored theme. Scattered across it are around thirty miniature icons — project folders with tiny cover thumbnails peeking from the front panel, and plain text-file glyphs — each about 68–84px wide, positioned by viewport-relative offsets so they spread to the edges and corners. Each icon is labelled underneath in 12px mono, truncated. In the centre sits a large thin ring (the dial, sized to the smaller of 94vw, 72svh, or about 600px scaled to the viewport) with four small filled dots on its circumference at the cardinal points, and behind or within it a huge condensed percentage counter, three digits, zero-padded, tabular, starting at 000.

The choreography: the counter fades in, the ring's dots orbit a full turn, the scattered icons converge toward the centre shrinking and fading as they arrive (each with its own start delay so they stream in rather than moving as one), a small ball pops in with a slight overshoot, and finally the whole intro layer fades out and is removed, revealing the desk. The counter climbs in step with the orbit, driven by the animation's own progress, and slides up and fades as it completes. Total intro duration is roughly three seconds. If the visitor has already seen the intro this session, the layer is not rendered at all. Under reduced motion, pieces and counter are hidden and the layer simply fades.

## §3 The desk (landing state)

Beneath the intro, the desk fills the viewport in the theme background. Its furniture:

- **Centre dial.** A large circle, roughly 600px at desktop scale (scaled down proportionally on smaller viewports, with a floor so it never becomes unusable), drawn as a thin ring with four labelled segments: Work, About, Contact, Archive. Labels follow the curve of the ring in condensed uppercase. A small filled ball rides the ring indicating the current or hovered segment, and a dwell arc can sweep while a segment is being chosen. The dial is the primary navigation: activating a segment opens the corresponding window (or, for Work and Archive, scatters that collection of folders onto the desk).
- **Scattered files.** Around the dial, loose desktop icons: a few text files (`freelance.txt`, `education.txt`, `skills.txt`, `hobbies.txt`, `secret-recipe.txt`, and an `ID.png` portrait file in the fictional set) and, depending on the chosen collection, project folders. Icons are the same folder/file glyphs as the intro, larger here, each with its mono label beneath. They sit at fixed, slightly irregular positions — arranged by hand, not on a grid — so the desk feels personal.
- **Corner status cluster.** One corner shows the owner's name or mark, a live local clock for Port Sable (hours, minutes, seconds, tabular mono), and a short typed line that types itself out after the intro (for example "Designer & front-end developer — Port Sable") with a block cursor.
- **Utility cluster.** The opposite corner holds three small icon buttons with tooltips: sound on/off (quiet by default; interface sounds only after the visitor opts in), light/dark theme toggle, and full-screen toggle where supported. Buttons are quiet — ink-coloured glyphs on transparent ground, brightening on hover, tooltip appearing beside them.
- **Ball cursor.** On devices with a fine pointer and hover, the native cursor is replaced by a small filled ball in the ink colour that follows the pointer, swelling slightly over interactive elements and shrinking on press. Touch devices keep their native behaviour; no fake cursor is shown.
- **Availability pill.** Near the bottom edge, a small pill with a pulsing dot reads "Available to work" (fictionalised here as "Available for new projects"); the dot's ping ring loops continuously.
- **Category words.** The dial area also carries the owner's disciplines as quiet labels — Graphic, UX, Dev — which act as filters for the work collection.
- **A playful extra.** Somewhere on the desk is a small "catch me" element — a dot or critter that darts away when the pointer approaches, keeping score of caught versus lost. It is decorative, disabled under reduced motion, and never blocks the real content.

## §4 Work collection

Choosing Work scatters the selected project folders onto the desk (and choosing it again, or choosing another segment, gathers them). The fictional selected set has about a dozen folders; invent names in the same spirit, for example: "Harbour Radio Rebrand", "Candidate Notes", "Fly North", "Pantry Pickup", "Design System Audit", "Port Sable Chess Club", "First Ninety Days", "Paste-Up Studio", "Rota Board", "Logbook", and "Console View". Each folder shows a cover placeholder peeking from behind its front panel, top-aligned and cropped. Folders arrive with the file-in motion (§8A): flying from an offset, scaling up from small, fading in, staggered so the desk populates in a ripple. Hovering a folder lifts it slightly with a deeper shadow; its label stays put. A single click selects (highlight ring); a double click, Enter key, or a second tap opens the case-study window. On touch devices a single tap opens directly.

## §5 Case-study window

Opening a folder creates a window centred slightly off-axis, sized generously (roughly 720×560px at desktop scale, clamped to the viewport with margins). Anatomy:

- **Title bar:** the three coloured dots (close, minimise, maximise) at the left, the project name in the grotesque title face, and a drag handle across the whole bar. The bar is grabbable; while dragging the cursor switches to grabbing and the window follows the pointer exactly, staying within the desk bounds.
- **Body:** internally scrolling. A cover placeholder box at the top (labelled, 16:9-ish), then a one-line summary in larger text, then a metadata table — Year, Role, Tools, Client — as mono label/value rows separated by hairlines, then a few paragraphs of fictional case-study copy, then one or two further placeholder boxes for detail imagery with captions. Links inside body copy are underlined with a small offset.
- **Resize:** a handle at the bottom-right corner resizes the window within sensible minimums. Maximise expands it to fill the desk with a small margin; minimise collapses it to a small chip or dock entry at the desk edge from which it can be restored.
- **Stacking:** opening or clicking a window brings it to the front. Several windows may be open at once; each new one offsets slightly from the last so title bars remain visible. Closing plays the reverse of the open motion and returns focus to the folder that opened it.

## §6 About, Contact, and text-file windows

About opens a window with a portrait placeholder (`ID.png` energy: a labelled box, slightly tilted if you like), a short first-person biography in the body face, and a skills list as hairline-separated rows. Contact opens a compact window with a large email link (`hello@tomasrell.example`), two or three social placeholders as text links (`tomasrell.example` paths), an availability line ("Booking new projects for next quarter"), and a small form-free note — there is no contact form; the email link is the call to action.

The loose text files open plain note windows: mono body text on the window ground, a title bar showing the file name, content like a real note — `skills.txt` lists tools one per line, `education.txt` gives a fictional degree and years, `hobbies.txt` is a short personal list, `secret-recipe.txt` is a joke recipe, `freelance.txt` explains how engagements work with invented day-rate ranges. These windows are smaller than case studies and open near their icon.

## §7 Archive collection

Archive scatters the older, graphic-design-leaning work: about nine more folders with invented names such as "Album Art (Winter Dance)", "Death of a Language", "The Letter V", "Cinema Infographic", "Quarterly Magazine", "Logo Motion Studies", and "Alt Cover Designs". The mechanics are identical to Work — same glyphs, same arrival ripple, same windows — but the case-study bodies are shorter: cover placeholder, one paragraph, metadata rows. Switching between Work and Archive swaps the scattered set; the loose text files and dial remain throughout. One archive piece may include a tiny board-game motif: captured pieces fade and shrink away when taken (see the chess-taken motion in §8A), purely as a decorative detail inside that window.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" rather than invented.

| Element / trigger | Effect | Duration | Easing | Delay / notes |
| --- | --- | --- | --- | --- |
| Intro icons, on load | Converge from scattered viewport offsets toward centre, shrinking to scale 0.2 and fading out in the last stretch | 550ms | linear | Per-icon delay, roughly 1070–1850ms, so icons stream in |
| Intro orbit ring, on load | Rotates 0deg → 324deg (78%) → 360deg | 2100ms | cubic-bezier(0.4, 0, 0.85, 0.55), then cubic-bezier(0.1, 0.7, 0.4, 1) | 350ms delay; counter climbs with its progress |
| Intro counter, on load | Fades in; on completion slides up 22px and fades out | 250ms in, 200ms out | ease-out in, ease-in out | In at 150ms; out at 2450ms |
| Intro centre ball, on load | Pops from scale 0 with overshoot | 500ms | cubic-bezier(0.2, 1.5, 0.4, 1) | Backwards fill |
| Intro ring dots ("shots") | Travel from ring positions toward centre | 500ms | cubic-bezier(0.15, 0.9, 0.3, 1.25) | Staggered delays from 500ms |
| Intro layer, completion | Fades to invisible and is removed | 350ms | ease-in-out | 2700ms delay; total intro ≈ 3.05s |
| Intro, reduced motion | Simple fade of the whole layer; pieces and counter hidden | 400ms | default | 300ms delay |
| Folder/file icons, collection opens | Fly in from an offset, scale 0.2 → 1, fade in | 900ms | cubic-bezier(0.2, 1, 0.3, 1) | Staggered per icon; reduced motion: fade only |
| Icon details (label/tag), after arrival | Fade in rising 6px | 500ms | ease-out | Backwards fill |
| Window, open/close | Scale 0.9 → 1, fade, blur 2px → 0 (reverse on close) | 500ms | cubic-bezier(0.2, 1, 0.3, 1) | Per-window stagger delay when several open together |
| Window backdrop dim, open/close | Ink-coloured dim at about 55% fades in/out behind front window | 300ms | default | — |
| Ball cursor dot, pointer move/press | Follows pointer; scale changes over interactive targets | 200ms | ease-out | Container opacity transition 150ms |
| Dial dwell arc, segment chosen | Stroke dash sweeps around the ring | 500ms | linear | — |
| Dial indicator ball, segment change | Swings around the ring with overshoot | 600ms | cubic-bezier(0.3, 1.7, 0.5, 1) | Rendered capture, both viewports |
| Corner utility/status clusters, after intro | Fade in | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | 500ms delay |
| Scattered icon buttons, collection change | Move and fade between desk positions | 500ms | cubic-bezier(0.2, 1, 0.3, 1) | Rendered capture (mobile) |
| Dial segment dot, hover/selected | Scales up (to about 1.35) | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Dial label fades at 150ms |
| Board piece captured (archive motif) | Fades out shrinking to scale 0.85 | 350ms | ease-in | 300ms delay |
| Presence/ping dot | Expands to scale 2 fading out, looping | 1000ms | cubic-bezier(0, 0, 0.2, 1) | Infinite |
| Buttons, links, tooltips, hover states | Colour/opacity transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Framework default |
| Typing line, after intro | Characters appear sequentially with block cursor | not recorded | not recorded | Starts when intro completes |
| "Catch me" element, pointer approaches | Darts to a new position; score updates | not recorded | not recorded | Disabled under reduced motion |
| Theme toggle | Palette swaps between dark and light values | not recorded | not recorded | Preference stored; dark is the default |
| Window drag / resize | Follows pointer directly | not recorded | not recorded | No inertia observed; treat as 1:1 tracking |

## Responsive

The desk is designed desktop-first but must remain fully usable at phone size (around 390×844). The whole stage scales: a global scale factor shrinks the dial, icons, and windows proportionally on narrower or shorter viewports (floor around 0.75 on desktop-like aspect ratios, full size on portrait phones where the dial instead takes a larger share of the width — roughly 72vw). At phone size the dial sits lower-centre, scattered icons reduce to the essentials and arrange in loose columns either side, windows open near-full-screen with small margins, and title bars remain draggable within the visible desk. Hover-only affordances (folder lift, tooltips, ball cursor) are absent on touch; tap targets are at least 44px. The intro still plays on mobile with the same timings, icons converging from the smaller field. Exact intermediate breakpoints beyond the phone and desktop sizes are not recorded; interpolate sensibly and never allow horizontal scrolling or clipped window title bars.

## What does not exist

- No scrolling marketing page, hero headline block, or footer. The desk is the whole site.
- No conventional top navigation, hamburger menu, or breadcrumb trail; the dial replaces them.
- No contact form, newsletter signup, pricing table, testimonial carousel, or client-logo wall.
- No blog, news section, or article templates.
- No cookie or consent banner and no marketing popup; do not add either.
- No real photography, artwork, logos, or screenshots — placeholder boxes only.
- No sound before opt-in, no autoplay anything, no manufactured engagement counters.
- No account system, login, cart, or checkout.

## Build

Build a single-page app (any modern component framework, or vanilla if preferred) with these pieces: an intro overlay component (scattered icons, orbit ring, counter, session-gated, reduced-motion aware); a desk stage that scales to the viewport; a dial menu with four curved-label segments, a riding ball, and a dwell arc; folder and file icon components built from layered panels with placeholder covers; a window manager supporting open/close/minimise/maximise, drag, resize, stacking order, focus return, and Escape-to-close; window content templates for case study, about, contact, and plain note; corner clusters for status/clock/typing line and sound/theme/full-screen utilities; a ball cursor for fine pointers; and the small "catch me" diversion. Theme is a data attribute on the root swapping the §1 custom properties, persisted in local storage with dark as default; intro-seen is a session flag. Keep all copy fictional and all imagery as labelled placeholders. Interface sounds, if included, are tiny synthesized clicks behind the sound toggle, off by default.

## Verify

- First load in a fresh session shows the full intro (≈3s) ending on the desk; reloading in the same session skips it.
- The dial's four segments each open the right window or scatter the right collection; Work and Archive swap cleanly.
- Every folder and text file opens a window; windows drag, resize, stack, minimise, maximise, and close; Escape closes the frontmost; focus returns to the opener.
- Theme toggle swaps the full palette and persists across reloads; dark is the first-visit default.
- Sound is silent until explicitly enabled; full-screen toggle works where supported and hides where not.
- At 390×844 nothing scrolls horizontally, windows fit with margins, and tap targets are comfortable; at 1440×900 the dial is centred and icons do not collide with corner clusters.
- With reduced motion enabled, the intro is a short fade and windows appear without scale or blur.
- Keyboard-only pass: dial, icons, and window controls are reachable with a visible focus outline.
- No real brand names, project names, email domains, or imagery appear anywhere; placeholders are labelled; no consent banner or popup exists.
