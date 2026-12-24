---
title: Dorian Kade — Blockbuster Director
sourceUrl: https://www.michaelbay.studio/
siteType: Music Film & Entertainment
author: tole
tags: film-director, portfolio, filmography, scroll-video, editorial
---

# Dorian Kade — Blockbuster Director

## Role

You are a front-end developer building a one-page portfolio for Dorian Kade, a fictional award-winning action-film director and producer. The page is a loud, typographic, scroll-driven retrospective: a brief loading sequence, an oversized hero statement over a sticky scroll-scrubbed video stage, a fifteen-title filmography whose rows open full-screen detail panels, a long-form biography with an audio-interview player, a vision statement, a behind-the-scenes strip, three news items, and a footer with a newsletter prompt. Every person, film, company, date, figure and quotation in this prompt is fictional and invented for the build; do not substitute any real director, real film, real cast member or real studio anywhere.

## Goal

Recreate the feeling of a blockbuster retrospective microsite: enormous condensed uppercase type, a strict black / white / neon-green system, bracketed micro-labels in parentheses, numbered sections, and motion that is mostly scroll- and reveal-driven rather than decorative looping. A visitor should be able to scan fifteen fictional features by title and year, open any one of them into a detail panel with plot, cast, box-office figures and a side fact, close it and return to the exact list position, then continue into biography, vision, stills and news without ever leaving the page.

## Rules

- Single page only. Navigation links scroll to sections on the same page; film detail panels are overlays on the same page, not separate routes that need real content behind them.
- All copy is the fictional copy specified here. Do not invent additional films, awards, interviews or endorsements beyond what is listed.
- All photography and video are labelled placeholder boxes (for example `[Video placeholder: harbour chase, 16:9]`). Do not hotlink stock imagery and do not generate likenesses of real people.
- No cookie or consent banner of any kind. No popups, no chat widget, no social feed embeds, no analytics.
- Contact details use `.example` addresses only, for example `hello@doriankade.example`.
- Motion timings come only from the measured values in §8A. Where §8A says "not recorded", use a plain fade or no animation rather than inventing a duration.
- The loading sequence plays once per session and must never trap the visitor: if anything fails, the page content must be visible within a few seconds regardless.
- Keyboard: Escape closes an open film panel; focus returns to the film row that opened it. All interactive rows and buttons are reachable and visibly focused.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, used exactly as written):

- Paper white `#fff` — primary light background and reversed text on dark sections.
- Ink black `#000` — primary text, dark section backgrounds, footer ground.
- Signal green `#05ff00` — the single accent: hero statement colour, active markers, bracket highlights, progress ring, small labels on dark grounds. Use it sparingly and at full saturation; never as a large background fill except for tiny markers.
- Warm bone `#eeeed9` — secondary light background for alternating editorial blocks.
- Charcoal `#303030` — secondary dark background, one step up from black, for panels sitting on black.
- Divider grey-green `#cecec5` — hairline rules between film rows, meta rows and footer columns.
- Pale grey `#e2e2e2` — placeholder-box fill and muted meta text on light grounds.

No other hues. Photography placeholders are neutral grey boxes with a centred label; the green accent must remain the only saturated colour on the page.

Type character, described rather than named:

- Display: a condensed, grotesque sans in heavy weight, always uppercase, very tight line-height (around 0.9–1.0) and slightly tight letter-spacing. Film titles and section headlines are set at viewport-relative sizes so a single word can span most of the screen width; long titles break mid-word across lines by design (for example a three-line stacked title) rather than shrinking to fit.
- Body / UI: a neutral grotesque sans, bold-leaning (the base text weight is heavy, around 700), sentence case for paragraphs, uppercase with wide tracking for micro-labels such as `( 01 )`, `RELEASE`, `RUNTIME`, `PLOT`, `CAST`.
- Meta numerals (years, runtimes, section numbers, counters) use the same grotesque with tabular figures where available.
- Base size is 1rem with a compact 1.11 line-height; small text is about 0.87–1rem, medium UI text about 1.13rem, large lead text about 2rem on desktop stepping down on small screens.

Layout system: a 24-column grid on desktop with generous page padding; most sections align content to a few of those columns and leave deliberate empty columns. Hairlines, bracket pairs `( )` and asterisk-like star markers are the recurring graphic devices.

## §2 Loading sequence

On first load in a session, a full-screen loader covers the page: three small video placeholder tiles in a row, a large counter / timeline letter row, and a thin progress line. The sequence is choreographed as a short title-card montage and then lifts to reveal the hero. It plays once per tab session; returning to the page in the same session skips straight to content. A hard safety cap forces the loader away even if media stalls, and on touch devices the content is held hidden only until the reveal animation is ready, then released. Do not add a percentage counter that lies, a "click to enter" gate, or sound. The exact internal choreography of the loader tiles is not recorded beyond the overall expected duration noted in §8A; keep it simple: tiles fade/slide in, counter counts, whole overlay fades out.

## §3 Navigation

A transparent fixed navbar sits over the hero: wordmark at the left (the director's initials as a compact monogram, `D K`), then links `Intro`, `Filmography`, `About`, and a `Menu` toggle at the right on smaller screens. Links are medium grotesque text with small vertical padding; the current-section link turns from accent green to the theme text colour. The navbar background stays transparent so the hero video stage shows through; there is no drop shadow and no solid bar appearing on scroll (any such behaviour is not recorded). On mobile the links collapse behind the `Menu` toggle text button.

## §4 Hero stage

The hero is a tall stage, roughly 175vh, with a negative bottom margin so the following film list overlaps its tail. It contains:

- A sticky video placeholder wrapper pinned while the visitor scrolls through the stage; the video is scroll-scrubbed (see §8A) rather than autoplaying with sound. It is muted and inline at all times.
- The statement headline in signal green, stacked lines: `American` / `Award winning` / `film director &` / `producer`, with the last word set as a distinct subtitle line. The director's first name appears above the statement and the surname below it, so the name frames the claim.
- Meta corners: `Studio est. 2003` (fictional), `01` as the section index, `Based in New York / 07` as a location/index pairing, and a `Details ( )` bracketed label.
- Small copy-medium paragraph text that reveals line by line.

Text in the hero starts hidden and reveals with staggered line/word masks once the loader finishes; if scripting fails, the text must simply be visible. The hero must read correctly as a static poster frame with the video placeholder paused at its first frame.

## §5 Filmography list

Section index `02`-style numbering continues into a film list of exactly fifteen fictional features, newest considerations aside, ordered chronologically:

1. Harbour Heat — 1995 — 119 min
2. Granite Point — 1996 — 136 min
3. Asteroid Run — 1998 — 151 min
4. Harbour of Pearls — 2001 — 183 min
5. Harbour Heat II — 2003 — 147 min
6. The Replica — 2005 — 136 min
7. Steel Titans — 2007 — 143 min
8. Steel Titans II — 2009 — 149 min
9. Steel Titans III — 2011 — 154 min
10. Muscle & Money — 2013 — 129 min
11. Steel Titans IV — 2014 — 165 min
12. Valley of Thirteen Bells — 2016 — 144 min
13. Steel Titans V — 2017 — 154 min
14. Six Ghosts — 2019 — 128 min
15. Siren City — 2022 — 136 min

Each row shows the title in huge condensed uppercase (long titles deliberately broken across two or three lines), a bracket pair `( )` flanking the row as a graphic device, and the release year. Rows are separated by hairlines in the divider colour. The bracket elements animate on scroll/hover with the short transform/opacity transitions measured in §8A — this bracket flicker is the list's signature micro-motion and was the dominant rendered animation in capture. Hovering a row may emphasise its brackets and title; any further hover treatment (thumbnail preview, colour change) is not recorded, so keep hover to brackets plus a subtle title shift. The whole row is a button that opens the detail panel.

Behind/above the list, a sticky video placeholder wrapper provides a moving backdrop that the rows scroll over; row titles remain legible against it at all times (add a scrim if needed, but no blur panel).

## §6 Film detail panel

Opening a film row expands a full-screen detail panel for that film:

- A `Go Back` control with bracket styling at the top; also closable with Escape and the browser back action.
- The film title again in huge stacked condensed type, with `Release` year and `Infos` bracketed labels.
- A video placeholder (16:9) with a poster placeholder beneath it; both are revealed together with a clip-path inset animation (see §8A). The panel video only loads when the panel opens and is unloaded on close.
- Detail columns, each a labelled group that staggers in line by line: `Release` (year), `Runtime` (minutes), `Plot` (a two-to-four-sentence fictional synopsis you write in the same breathless register for each title — detectives, asteroids, titans, heists; keep each under about 90 words), `Cast` (four to six fictional actor names with fictional character names, for example "Mara Voss — Detective June Park"), `Box Office` (`Budget` and `Gross worldwide` as fictional dollar figures), and `Sidefact` (one sentence of fictional production trivia).
- The panel scrolls internally once its opening choreography completes; page scroll behind it is locked while open.

Opening choreography, in order: brackets animate out, background fades/scales in, video clip reveals from a centred inset window to full frame, title words stagger up through masks, then detail groups stagger in. Closing reverses the feel: copy exits first with a fast stagger, background fades, brackets return. Use the measured durations in §8A for each phase; do not shorten the sequence into a single fade, and do not add a spinner.

## §7 About, vision, behind the scenes, news, footer

About intro: a scroll-triggered section headed with the director's name and a `Born 17.02.1968` fictional date label, an `Intro` micro-label, and several paragraphs of fictional biography (childhood with a home-movie camera, film school, music videos and commercials, feature debut, franchise years, producing work). Two or three portrait/set photo placeholders sit beside the text in offset columns and parallax slightly on scroll (exact parallax distance not recorded). An `Audio Interview` block follows: a circular play/pause button with a progress ring around it, the caption `Dorian Kade on directing the Steel Titans trilogy`, and a duration label `06:55`. The button toggles play/pause state, updates its accessible label between Play and Pause, and the ring fills with playback progress; use a silent placeholder audio element or a generated tone-free stub — no real interview audio.

Major works / achievements: a text block summarising the fictional career highlights and a cumulative gross claim, set as editorial columns on the bone background.

On-set / vision: a section titled around the flagship franchise (`Set of Steel Titans` as stacked display type) followed by `Artistic Vision & Style` paragraphs covering camera movement, practical effects, colour grading and sound design, plus a large pull-quote: `"In Dorian's world, bigger isn't just better — it's essential."` A second endorsement quote near the end of the biography reads: `"Dorian Kade is a visionary whose work will inspire generations." — a fictional fellow director`. Attribute both quotes to fictional people only.

Behind the scenes: a banner of still placeholders that scrolls/parallaxes horizontally in feel (exact mechanism not recorded), headed `Some more Behind the Scene Shots` with a `2010 – 2023` date range, followed by `Beyond Filmmaking` and `Personal Touch` short columns (producing company, technology interests, cars, animal welfare — all fictional).

News: headed `Always stay updated` with a stacked `N- EWS` display treatment and a `Latest Highlights` label. Exactly three items, each with date, index and headline (all fictional):
- `02.11.2025` — `01` — "Dorian Kade in talks to direct 'Loose Cannon Run' for a streaming platform"
- `10.08.2025` — `02` — "Dorian Kade partners with a true-crime network on a documentary series"
- `08.06.2025` — `03` — "Dorian Kade's 2000s thriller remakes gain new appreciation"
Headlines reveal line by line on scroll. Items are links to `#` placeholders on the same page; do not build article pages.

Footer: black ground, huge stacked footer titles (director name split across lines, right-aligned on one line), link rows each with a star marker, a hairline and a label — for example online-course rows (`Online Course: Typography & Layout Masterclass`, `Online Course: Motion & Scroll Masterclass`), a contact row with `hello@doriankade.example`, and meta columns on the 24-column grid: `Created 2026`, `Dorian Kade Studio`, `Designed by a fictional designer`, `Developed by a fictional developer`, `Copyright © Dorian Kade — All Rights Reserved`, `Crafted with Love`, and a small print line attributing image rights to their respective fictional creators. Footer link lines animate width/opacity on hover with the short transitions in §8A; exact hover distance is not recorded.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not in one of those is marked not recorded. Loader/spinner artefacts are excluded from the genuine counts below.

Rendered capture summary: desktop viewport 1440×900 produced 124 raw animation events, of which 111 were genuine started transitions after excluding 12 cancellations and 1 page-load artefact; mobile viewport 390×844 produced 86 raw events, 79 genuine after excluding 6 cancellations and 1 page-load artefact. The overwhelming majority in both viewports were the film-row bracket transitions. No consent or cookie control was clicked in either viewport; the generic click pass recorded no click targets.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll / hover through film list | Film-row bracket pair | Transform shift | 200 ms | ease | Rendered capture, both viewports, dozens of instances |
| Scroll / hover through film list | Film-row bracket pair | Opacity change | 150 ms | ease | Rendered capture, both viewports |
| Hover / press | Circular audio button | Transform | 200 ms | ease-out | Rendered capture |
| State change | Play icon inside circular button | Transform | 200 ms | ease | Rendered capture (desktop) |
| Page load | Page-load overlay | Opacity | 500 ms desktop / 800 ms mobile | ease | Rendered capture; loader artefact, excluded from genuine count |
| Hover | Generic interactive elements | Background colour + colour | 100 ms | not recorded | Measured stylesheet |
| Hover | Generic interactive elements | All properties | 300 ms | not recorded | Measured stylesheet |
| Reveal | Masked line/word elements | Transform + opacity | 200 ms / 200 ms | cubic-bezier(.165,.84,.44,1) for transform | Measured stylesheet |
| Reveal | Bracket / small UI elements | Transform + opacity | 200 ms / 150 ms | not recorded | Measured stylesheet |
| Hover | Small UI elements | Transform | 200 ms | ease-out | Measured stylesheet |
| Loading | Spinner (if any) | Rotation loop | 800 ms, infinite | linear | Measured stylesheet; artefact, do not feature it |
| Open film panel | Panel background / video clip reveal | Clip-path inset from centred window (about 35% × 75%) to full frame | 1100 ms phase, background phase from 0 ms | expo-style ease-out / ease-in-out per script literals (1600 ms and 1200 ms variants also present) | Script literals |
| Open film panel | Panel title words | Masked word stagger up | 900–1100 ms, stagger 25 ms | expo / power3 ease-out | Script literals |
| Open film panel | Detail label + copy lines | Masked line stagger up | 900 ms, stagger 25 ms, group stagger 80 ms, copy delay 60 ms | power3 / expo ease-out | Script literals |
| Open film panel | Brackets out | Transform / opacity | 300 ms phase marker | not recorded | Script literal timing marker |
| Open film panel | Whole sequence until panel scroll unlocks | Choreography total | about 2500 ms | mixed, above | Script literal timing marker |
| Close film panel | Copy lines exit | Masked line stagger out | 450–550 ms, stagger 12.5 ms | power3 / expo ease-in | Script literals |
| Close film panel | Background fade | Opacity, starting at 700 ms into close | 500 ms | power2 ease-in | Script literals |
| Close film panel | Brackets return | Transform / opacity | 1500 ms phase marker | not recorded | Script literal timing marker |
| Scroll | Hero / film backdrop video | Scroll-scrubbed playback position, smoothed with a frame-rate-independent catch-up factor of 6 per second; pauses whenever it would play freely | continuous, tied to scroll | exponential smoothing | Script literals |
| Load (first in session) | Loading sequence | Tile/counter montage, then reveal | expected about 8000 ms, with safety caps forcing reveal | not recorded | Script literals; loader, excluded from genuine count |
| Scroll into view | Section headlines and copy | Line / word / letter masked stagger reveal | not recorded | not recorded | Markup hooks measured; timing not recorded |
| Scroll | About portrait placeholders, behind-scenes banner | Parallax drift | not recorded | not recorded | Markup hooks measured; distance not recorded |
| Hover | Footer link line / star | Line width / opacity | not recorded | not recorded | Structure measured; timing not recorded |

Reduced motion: respect `prefers-reduced-motion` by skipping the loader montage, showing all masked text immediately, pausing scroll-scrubbing on a poster frame, and opening film panels with a plain fade. This is an accessibility requirement for the build, not a claim about the original.

## Responsive

Capture was performed at both 1440×900 (desktop) and 390×844 (mobile); page height measured about 11100 px on desktop and about 9597 px on mobile, so the page is a long scroll in both. Stylesheet breakpoints measured at 991 px, 767 px and 479 px max-width, plus a min-width 768 px rule.

- Desktop (above 991 px): 24-column grid, navbar links inline, film titles at full viewport-relative scale with mid-word line breaks, detail panel columns side by side, footer titles spanning the width.
- Tablet / small laptop (767–991 px): grid columns compress, large lead text steps down (about 1.4rem), hero statement remains stacked, film rows keep brackets and year but with reduced title size.
- Mobile (below 767 px, and again below 479 px): navbar collapses to the `Menu` toggle; hero meta corners stack; film titles still break across lines rather than shrinking to one line; detail panel becomes a single scrolling column with the video placeholder first; about columns, news items and footer meta stack vertically. A portrait-crop video placeholder variant is used on narrow portrait screens (max-width 991 px with a tall aspect ratio) for the scroll-scrubbed stage.
- Touch: no hover-dependent content; film rows open on tap, brackets animate on scroll into view. Exact mobile menu overlay styling is not recorded — use a simple full-screen black overlay with the same three links in display type and a close control.

## What does not exist

- No cookie/consent banner, no newsletter popup, no exit-intent modal.
- No ticket booking, shop, cart, checkout, account, login or search.
- No separate film pages, article pages, cast pages or press kit downloads in this build — panels and same-page anchors only.
- No real film stills, trailers, posters, logos, or likenesses; placeholders only.
- No social media feeds, comment sections, ratings, reviews or share counters.
- No sound-on autoplay anywhere; the only audio is the user-started interview placeholder.
- No light/dark theme toggle; the black/white/green system is fixed.
- No map, no contact form (a `.example` email link in the footer only).

## Build

Build as a single static page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: loader overlay, fixed navbar, hero stage with sticky video placeholder, filmography section with fifteen row buttons and fifteen hidden detail panels (or one panel populated from a data array — either is fine if behaviour matches), about section with audio player, vision section, behind-the-scenes strip, news section, footer.

Implementation notes:
- Keep film data in one array: title, year, runtime, plot, cast pairs, budget, gross, side fact. Render rows and panel content from it so all fifteen stay consistent.
- Masked text reveals: wrap lines/words in overflow-hidden masks and translate them up on intersection; if scripting is unavailable, text is visible by default (never hide content in CSS without a script-added class).
- Scroll-scrubbed video: map scroll progress through the hero stage to the placeholder video's current time with exponential smoothing (factor 6 per second); keep it muted, inline and paused. With a placeholder instead of real video, scrub a progress bar / frame label inside the placeholder box to prove the mapping.
- Panel open/close must lock body scroll, trap focus loosely (keep focus inside while open), support Escape and browser-back close, unload panel video on close, and restore focus to the opening row.
- Audio button: toggle state, swap Play/Pause label and icon, drive the progress ring from playback time; if no audio file is supplied, simulate progress over 06:55 with a timer and say so in a code comment.
- Use CSS custom properties for the seven palette values and the type scale; no other colours may creep in via framework defaults (links, focus rings and selection colour included — selection is signal green on black).
- Placeholder boxes: pale grey fill, dashed divider-colour border, centred uppercase label naming the intended media and aspect ratio.

## Verify

- Loader appears once per session, never blocks content beyond its safety cap, and is skipped on same-session return.
- Hero statement, name framing and meta corners match §4 at 1440×900 and 390×844; sticky stage scrubs smoothly and stays muted.
- Exactly fifteen film rows in chronological order with correct years/runtimes; brackets animate at 200 ms transform / 150 ms opacity.
- Every film panel opens with the staged choreography, shows plot/cast/box office/side fact, scrolls internally after about 2500 ms, and closes via Go Back, Escape and browser back, restoring focus and list position.
- Audio button toggles Play/Pause, ring progresses, accessible label updates.
- News shows exactly three fictional items; footer shows star link rows, `.example` contact and small print.
- Palette audit: only the seven measured hex values appear in the stylesheet; no real names, film titles, studios or brands appear anywhere in copy.
- No cookie banner, popup, shop, form or external embed exists; page works with scripting disabled as a readable static document.
- Reduced-motion mode: no loader montage, no scrubbing, instant text, fade-only panels.
- Responsive checks at 991 px, 767 px and 479 px breakpoints: menu toggle works, titles still stack, panels become single-column, nothing overlaps or clips horizontally.
