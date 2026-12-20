---
title: Theo Marlin Studio
sourceUrl: https://willphan.com/
siteType: Portfolio
author: tole
tags: dark-portfolio, project-grid, explore-mode, equaliser-bars, motion-tiles
---

# Theo Marlin Studio

## Role

You are a front-end developer building the homepage of Theo Marlin Studio, a fictional one-person design and video studio. It is a single page only: a small row of vertical equaliser-style bars near the top centre, a small centred intro paragraph, a "Scroll for more" cue, an "Explore the work" control, a large three-column grid of twenty project tiles each carrying a small caption underneath, play and pause icon controls, and a plain footer. Clicking "Explore the work" switches the grid to a full-bleed layout with the captions hidden, a "Leave explore mode" button at the top right, and a back arrow at the top left; either of those returns the page to the captioned grid. No project detail page is built, and clicking a tile or its caption navigates nowhere. No real photography or moving media is loaded anywhere: every tile is a labelled placeholder panel in a flat tone, and no video or audio element exists.

## Goal

The page should feel like a dark screening room with the lights almost off. A near-black ground carries everything, white and light-grey type stays small and quiet, and the only loud things are the twenty tiles themselves, in pink, green, blue-grey, and dark tones. There is no large display headline anywhere; the introduction is a few small centred sentences, as if the owner were speaking softly before showing the work. Above those sentences a small row of vertical bars ticks away like an equaliser, one blue bar standing among grey ones, giving the still page a pulse. The grid does the persuading: tile after tile, each with a bold name and a grey one-line description, so the visitor reads the studio's range the way they would read a contact sheet. Motion is measured and specific rather than decorative. Tiles fade in with a short stagger when the page loads, their panels sharpen from a blurred, transparent state, hovering a caption slides its title and summary sideways while a small accent tick slides in beside them, and a tiny playback loop cycles continuously near the play and pause controls. The explore mode is the one dramatic gesture: captions vanish and the tiles take the whole width, turning a list of work into a wall of images.

## Rules

- Use only the fictional studio name, person, place, project names, descriptions, and copy in this prompt. Invent no further clients, prices, dates, or contact details.
- Keep the palette to the measured hex values below. Add no further hex anywhere, including shadows, borders, and placeholder fills; every other colour is a named colour word, or black or white at partial opacity.
- Motion must follow the motion table: rendered timings first, then measured stylesheet values. Where a duration is not recorded, change the element instantly or keep it settled, with no invented timing.
- The tile entrance stagger, the media sharpening, the caption hover slide, the vertical-bar transitions, and the playback loop are built with their recorded timings. The explore-mode switch and the play/pause icon toggle change instantly, because their timings were not recorded.
- Tiles and captions are inert as navigation: clicking either does nothing and opens no detail view. Hovering a caption produces only the recorded sideways slide of its title, summary, and accent tick.
- Every tile is a still labelled placeholder panel. No video element, no audio element, and no sound behaviour exists; the play and pause controls toggle their icon only.
- No broken-media state, error message, or missing-image icon is reproduced; every tile renders as a clean plain panel.
- No banner, consent prompt, popup, chat widget, search field, or newsletter form appears anywhere.

# Replica Specification

## §1 Palette and type

A small family of measured colours was recorded for this site, four greens and two blues:

- `#00352f` — a very deep green, almost black, used for the darkest green tile panels.
- `#005a43` — a deep bottle green, used for mid-dark green tile panels.
- `#02c389` — a bright mint green, used sparingly as a vivid tile tone.
- `#3e8f7c` — a muted sea green, used for softer green tile panels.
- `#3e9fff` — a bright sky blue, the principal accent: the single blue bar in the equaliser row and the small tick that slides in beside a hovered caption.
- `#60a5fa` — a softer blue from the same family, used for blue-grey tile panels and quiet highlights.

Everything else is a colour word, never a further hex value. The page ground is near-black. Primary text is white, secondary text and captions' descriptions are light grey, and the equaliser bars other than the blue one are mid grey. Tile panels that are not green or blue are flat photographic tones described in words: dusty pink, warm rose, slate, charcoal, and soft stone. Placeholder labels sit centred on their panels in white or black at partial opacity, whichever reads against the tone. There are no gradients in the interface itself; each panel is one flat tone.

Type speaks in one quiet voice. Everything is a small, light, plain sans-serif: the intro paragraph, the scroll cue, the explore control, the captions, the footer, and the button labels. Project names in the captions are the same small sans-serif set slightly bolder and in white, while their descriptions sit beside or beneath them in light grey at regular weight. There is no large display headline, no eyebrow label, and no oversized numeral anywhere on the page; the restraint is the identity. Corners on tiles and controls are square or only barely softened, with no shadows lifting panels off the ground. The page reads as a flat dark field with small white type and a grid of coloured rectangles.

## Intro and equaliser bars

The page opens on the near-black ground with a small row of vertical bars near the top centre, arranged like the bars of an audio equaliser. Most bars are mid grey; exactly one bar is bright sky blue. The bars are not static decoration: vertical line elements on the page repeatedly transition their horizontal position and their opacity over 800 ms with an ease-in-out curve, so the row keeps shifting and breathing, fast and continuous, like a level meter reacting to music nobody can hear. The row is small, centred, and unlabelled; it carries no text, no button behaviour, and clicking it does nothing.

Beneath the bars sits the intro paragraph, small, light, white, and centred, in a narrow measure so it reads as a short spoken introduction: "I'm Theo, a design lead and video maker in Port Sable. I build teams and ship work people love. This is my studio." Nothing accompanies it: no portrait, no logo lockup, no navigation row, no social links. Below the paragraph is the scroll cue, the words "Scroll for more" in small light grey type with a down arrow beside them. The cue is plain text; it does not bounce, pulse, or fade on any recorded timing, and clicking it does nothing. The whole intro block is quiet and centred, leaving most of the first screen dark and empty before the grid begins.

## Explore control

Above the project grid sits a single control labelled "Explore the work", set in the same small plain sans-serif, white on the near-black ground. It is the page's one invitation to change how the work is viewed. Clicking it switches the grid into explore mode, described below. The switch itself is instant in this build: no transition timing for the expansion was recorded in the rendered captures, so the grid changes state in one step rather than with an invented animation. Hovering the control produces no recorded change beyond the ordinary pointer cursor; its label does not slide, underline itself, or swap colour on any measured timing. There is no second control beside it, no filter row, no sort menu, and no search field. In the captioned state this single quiet button is the only chrome between the intro and the twenty tiles.

## Project grid

The body of the page is a large three-column grid of twenty project tiles with generous dark gutters between them. Each tile is a rectangular placeholder panel in a flat tone — dusty pink, deep green, mint, sea green, sky blue, blue-grey, slate, charcoal, or soft stone — with its label centred at partial opacity, for example "Project panel: hands typing on a keyboard in low light", "Project panel: a man in a suit against a dark wall", "Project panel: pink dotted halftone pattern", "Project panel: a small robot with loading bars", or "Project panel: a wavy dotted line on black". Under each panel sits a small caption: the project name in slightly bolder white, a dash, and a short description in light grey. The twenty captions read, in order:

- "Swapline — A trading protocol trusted by millions"
- "Fieldpane — Your browser, ready for agents."
- "Deepwood — A quiet escape into the tall pines"
- "ORBIT-02 — A digital twin for your phone"
- "Underline — Marking a new era for reading"
- "Pattern Kit — The kit for building better products"
- "Mnemo — A memory layer for assistants"
- "Chatter — A social app built around AI"
- "Lantern — A light in the dark"
- "Sketchfield — The canvas for AI"
- "Draftboard — Design tool"
- "Keyjump — The fast launcher"
- "Cloudhaven — The cloud for the web"
- "Taskline — The issue tracker"
- "Commonplace — The connected workspace"
- "Paybridge — The payments platform"
- "Northlab — The AI research lab"
- "Kindred Labs — The AI safety lab"
- "Searchlight — The search engine"
- "Orchard — The tech giant"

The tiles arrive with a measured entrance. When the page loads, the first tiles fade from fully transparent to fully opaque over 770 ms with a plain linear progression, each tile starting 40 ms after the one before it, the delays running from 0 ms to 360 ms across the first ten tiles; a companion animation of 750 ms runs alongside each fade on the same delay. The panels themselves sharpen as they appear: their filter and opacity transition over 600 ms, also linear, so a panel begins blurred and transparent and settles into a crisp, solid rectangle. Still image panels that appear inside tiles fade in over 500 ms with an ease-out curve. After the entrance everything rests settled and fully readable; scrolling does not re-trigger fades or rises on any recorded timing.

Hovering a tile's caption produces the page's signature small gesture. A tiny accent tick, a short vertical bar in bright sky blue, sits hidden to the left of the caption at zero opacity. On hover the tick slides 12 pixels to the right and fades to full opacity, while the caption's title and its summary both slide 14 pixels to the right, all three movements running together over 200 ms with the easing cubic-bezier(0, 0, 0.2, 1). Moving the pointer away reverses the slide on the same timing, the tick fading back out as the text settles home. The panel above the caption does not zoom, tilt, blur, or brighten on hover. Clicking a tile or its caption does nothing at all: no detail page opens, no overlay appears, and the grid stays exactly as it was. No dates, tags, award badges, or client logos accompany any tile; the name and its one grey line are the whole caption.

## Explore mode

Clicking "Explore the work" transforms the grid. The captions disappear entirely and the tiles expand to fill the full width of the page edge to edge, a wall of coloured panels with no text beneath them. In this state a button labelled "Leave explore mode" appears at the top right and a back arrow appears at the top left, both in small white type on the dark ground. Clicking either one returns the page to the captioned three-column grid, captions restored under every tile, and the "Explore the work" control available again. Both directions of the switch are instant in this build: the rendered captures started no expansion or caption-exit animation, so no duration is claimed and none is invented. The tiles keep their order, their tones, and their labels in both states; explore mode changes only the layout and the presence of captions. Hovering tiles in explore mode produces no caption slide, because there are no captions to slide, and clicking a tile still navigates nowhere. The intro block and footer are not part of the full-bleed wall; the wall is the grid alone, framed by the two exit controls.

## Play and pause controls

The page carries play and pause controls, labelled "Play" and "Pause", rendered as small icon buttons in white on the near-black ground. Clicking one toggles the icon to the other state, instantly, with no recorded timing. Beside the controls a tiny playback loop indicator cycles continuously: a small rectangular stroke whose cycle runs 6000 ms, linear, repeating indefinitely, like a progress ring quietly counting around. The controls' own opacity eases over 150 ms with an ease-out curve when their state changes. That is the whole behaviour. Because every tile is a still placeholder panel, there is no media to start or stop, no sound to mute, and no timeline to scrub; the toggle changes the icon and nothing else, and the loop indicator keeps cycling regardless. No volume slider, fullscreen button, or time readout accompanies them.

## Footer

The page closes with a plain footer on the near-black ground, set in the same small light sans-serif. It carries three short pieces of text: "TM Studio", "© 2025 Theo Marlin", and "All rights reserved". The studio name appears only as this plain footer text, never as a large heading anywhere on the page. There are no footer columns, no link lists, no email address, no address block, no map, no newsletter field, and no back-to-top control. Hovering the footer text changes nothing, and none of it is clickable. The page ends the way it began: dark, quiet, and small-typed, with the grid of twenty tiles as the only loud thing it ever showed.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 175 started animations and the mobile capture at 390 by 844 recorded 236, with no errors in either. The headline findings overturn the older reading, in which every timing was unrecorded and the equaliser and explore switch were given stand-in durations. The tile entrance is now measured: paired linear animations of 770 ms and 750 ms per tile, staggered by 40 ms from 0 ms to 360 ms across the first ten tiles, fading them from transparent to opaque. The media sharpening is measured at 600 ms linear for filter and opacity. Caption hover, previously read as no visible change, is in fact a precise 200 ms slide of title, summary, and accent tick. Vertical line elements transition position and opacity over 800 ms ease-in-out, started dozens of times in both captures. A playback loop cycles at 6000 ms linear without end. What remains unrecorded is the explore-mode switch: no expansion or caption-exit animation started in either capture, so the switch is built instant rather than with the older stand-in. Automated clicks during the captures also opened states beyond this homepage specification, and transitions belonging to those states are not built here.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Tile entrance fade | Load | First ten project tiles | Each tile fades from fully transparent to fully opaque, staggered tile by tile; a companion animation runs alongside each fade on the same delay | 770 ms, with a 750 ms companion | 0 ms to 360 ms, in 40 ms steps | linear | not recorded |
| Media sharpening | Load | Tile panels | Panels begin blurred and transparent and settle crisp and solid; filter and opacity together | 600 ms | 0 ms | linear | not recorded |
| Still panel fade | Load | Still image panels inside tiles | Panel fades from transparent to opaque | 500 ms | 0 ms | ease-out | not recorded |
| Vertical bars shifting | Continuous | Equaliser bar row and vertical line elements | Bars repeatedly transition horizontal position and opacity, one blue bar among grey bars, keeping the row in constant quiet motion | 800 ms | 0 ms | ease-in-out | not recorded |
| Caption hover slide | Hover | Caption title, summary, and accent tick | Title and summary slide 14 pixels right while the blue tick slides 12 pixels right and fades from zero to full opacity; leaving reverses all three | 200 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) | not recorded |
| Playback loop | Load, continuous | Playback loop indicator beside the play and pause controls | Small rectangular stroke cycles continuously without end | 6000 ms | 0 ms | linear | not recorded |
| Play/pause control fade | Click | Play and pause controls | Control opacity eases as its icon state changes; the icon swap itself is instant | 150 ms | 0 ms | ease-out | not recorded |
| Explore mode expansion | Click | Project grid and captions | Grid expands to full-bleed and captions hide; no timing started in either capture, so the switch is instant | not recorded | not recorded | not recorded | not recorded |
| Leave explore mode | Click | Full-bleed grid | Grid returns to the captioned three-column layout; no timing was recorded, so the switch is instant | not recorded | not recorded | not recorded | not recorded |
| Scroll cue motion | Load, continuous | "Scroll for more" cue | No bounce, pulse, or fade was recorded; the cue rests as plain text | not recorded | not recorded | not recorded | not recorded |
| Scroll reveal of tiles | Scroll | Project tiles below the first screen | No scroll-triggered fade or rise was recorded; tiles rest settled once the entrance completes | not recorded | not recorded | not recorded | not recorded |

Under reduced motion, tiles appear at full opacity with no stagger or sharpening, the equaliser bars rest still with the blue bar in place, the caption hover slide swaps instantly, and the playback loop stops; the explore switch and icon toggle are already instant.

## Responsive

Responsive behaviour was captured at two sizes, 1440 by 900 and 390 by 844, so no breakpoint values are claimed. The mobile capture, on a page roughly 2,208 pixels tall, recorded the same entrance stagger, the same media sharpening, the same caption hover slide values, and even more vertical-bar transitions than desktop, so the motion grammar is shared across sizes. The mobile capture did not record an explore-mode switch or a play/pause toggle being exercised, so those behaviours are described from the desktop reading and built identically at narrow widths. The build keeps a single-column flow that holds up when narrow: the equaliser row and intro paragraph stay centred, the three-column grid collapses to a single column of tiles with captions beneath each, the explore control stays above the grid, explore mode still fills the width with its two exit controls at the top corners, and the footer text stacks in reading order. Nothing is hidden on narrow screens, and no content exists at one size that is absent at the other. The caption hover slide remains available to pointer users; on touch screens captions simply rest in place.

## What does not exist

- No cookie banner, consent prompt, popup, or chat widget anywhere.
- No video or audio element; all twenty tiles are still labelled placeholder panels, and no sound behaviour exists.
- No project detail page, overlay, or navigation behind any tile or caption; clicking them does nothing.
- No large display headline, logo lockup, navigation row, or social links; the studio name appears only as plain footer text.
- No broken-media state, error caption, or missing-image icon; every tile renders as a clean panel.
- No invented timing for the explore-mode switch, the play/pause icon swap, the scroll cue, or scroll reveals; those change instantly or rest settled.
- No tile panel zoom, tilt, or brightening on hover; only the caption text and accent tick slide.
- No filters, sort menu, search field, prices, dates, tags, award badges, or client logos in the grid.
- No footer columns, email address, map, newsletter field, or back-to-top control.
- No further hex colours beyond the six measured values, and no proprietary typeface names.

## Build

Build one page on a near-black ground: the equaliser bar row with one blue bar among grey bars, the centred intro paragraph, the "Scroll for more" cue, the "Explore the work" control above the grid, twenty tiles in three columns with bold white names and grey descriptions, the play and pause icon controls with their loop indicator, and the three-line footer. Use the six measured hex values exactly as given and colour words for everything else. Set all type in a small, light, plain sans-serif, with project names slightly bolder. Render every tile as a labelled placeholder panel in a flat tone with its label centred at partial opacity. Implement only the recorded motion: the tile entrance fade of 770 ms linear with its 750 ms companion, staggered in 40 ms steps from 0 ms to 360 ms across the first ten tiles; media sharpening over 600 ms linear; still panel fades over 500 ms ease-out; vertical bars transitioning position and opacity over 800 ms ease-in-out, continuously; the caption hover slide of 14 pixels for title and summary and 12 pixels plus a fade for the blue tick, over 200 ms with cubic-bezier(0, 0, 0.2, 1); the playback loop cycling at 6000 ms linear indefinitely; and the play/pause control opacity easing over 150 ms ease-out. Make the explore-mode switch and the icon toggle instant, keep tiles inert as navigation, and honour reduced motion by settling every element immediately.

## Verify

Check that the page opens near-black with the equaliser row centred at the top, one blue bar among grey bars, the bars continually shifting over 800 ms ease-in-out; that the intro paragraph and "Scroll for more" cue sit small and centred beneath it; and that the "Explore the work" control sits above a three-column grid of twenty labelled panels with the twenty captions in order, bold name and grey description. Reload and confirm the first tiles fade in over 770 ms with 40 ms stagger steps while panels sharpen over 600 ms. Hover a caption and confirm the title and summary slide 14 pixels right and the blue tick slides in over 200 ms, reversing on leave, while the panel itself does not move. Click a tile and confirm nothing opens. Click "Explore the work" and confirm the captions vanish instantly, the tiles fill the full width, and "Leave explore mode" and the back arrow appear at the top corners; click either and confirm the captioned grid returns instantly. Toggle play and pause and confirm only the icon changes while the loop indicator keeps its 6000 ms cycle. Confirm the footer carries only the studio name, the copyright line, and "All rights reserved", and that no banner, video, audio, detail page, extra hex colour, or invented copy appears anywhere. At a narrow width, confirm the grid collapses to one column with the same content and motion.
