---
title: Elias Vorn Films
sourceUrl: https://www.jasonbergh.com
siteType: Portfolio
author: tole
tags: portfolio, film, director, video, dark
---

# Elias Vorn Films

## Role
You are a senior front-end engineer and motion designer building a single-page, dark, cinematic portfolio for a fictional director, cinematographer and producer. Treat this specification as the complete brief: every person, project, client, place, credit and line of copy named here is invented for the build, and all imagery and film stills are labelled placeholder boxes rather than real media.

## Goal
Recreate the feeling of a full-screen film index that never quite sits still: a fixed hero stage, a numbered menu, a slider/list mode switch, category filters with counts, a long project index whose rows reveal moving-image previews, and a full-screen player overlay with an information panel. The page should feel intimate, raw and editorial — large serif italics against small mono labels, warm cream type on near-black, and slow, confident clip-path transitions between states.

## Rules
- Build one homepage only. Do not invent extra routes, a shop, a blog, pricing, or a booking flow.
- Use only the fictional names, projects and copy in this brief. Contact links use `.example` addresses only, for example `hello@eliasvorn.example`.
- Every photograph, poster frame and video is a labelled placeholder box (for example `[Placeholder: 16:9 film still — harbour at dawn]`) with a subtle grain/noise treatment. Never hotlink real media.
- Do not replicate any cookie or consent banner, marketing popup, or newsletter gate.
- Respect `prefers-reduced-motion`: disable the pulsing dot, grain shift, auto-advancing slides and large clip-path moves, and show final states immediately.
- Keep all interactive elements keyboard reachable, with visible focus rings in the warm cream accent, and give the player overlay proper dialog semantics, an Escape-to-close path, and focus return to the row that opened it.
- Motion timings below are measured values; use them as written and do not invent additional millisecond figures for effects marked not recorded.

# Replica Specification

## §1 Palette and type
The palette is a warm near-black stage with cream and pale-lemon type. Measured colours, and the only hex values to use, are:
- Stage background: `#1e1e1c`
- Primary text / lemon accent: `#ffeec8`
- Light text on imagery: `#fffbf2`
- Muted grey for secondary labels and rules: `#bdbab3`
- Raised panel / poster backing: `#232422`

Use translucent versions of the cream and light tones for hairlines, counters and dimmed labels rather than introducing new hues. There is no bright brand colour; contrast comes from imagery placeholders, scale, and the cream-on-black pairing. Selection and focus states stay inside this palette.

Typography has three voices. First, an editorial serif with a true italic, used very large for the hero statement, project titles and section words, often mixing roman and italic inside one line and splitting words into individually animated characters. Second, a neutral grotesque sans for body copy, descriptions and credits. Third, a mono face for the small furniture: indices such as `01.`, category labels, counters, timecodes, filter counts and footer credits. Mono labels are small, uppercase or lowercase as specified per element, generously letter-spaced where they act as eyebrows, and frequently paired with a tiny pulsing dot. Headline sizes are viewport-relative so the hero statement nearly fills the width on desktop and wraps into stacked lines on mobile. Line-height on display type is tight, around 1.0–1.22, while description paragraphs use a comfortable reading measure.

## §2 Preloader
On first load a preloader covers the stage in the background colour. A centred placeholder still sits in the middle of the screen with a small mono loading label beneath it, and the filmmaker's name is set large across the lower portion, split into characters. The preloader then clears to reveal the hero; the exact exit choreography beyond the measured transitions in §8A is not recorded, so keep it simple: fade and lift the still, then remove the overlay from the accessibility tree. Never trap the visitor behind the preloader — if assets stall, dismiss it anyway and show the hero.

## §3 Fixed hero stage
The hero is a fixed, full-viewport stage behind everything else. A full-bleed background block holds the current project's placeholder still or muted looping preview, darkened enough that cream type stays legible, with a fine animated grain overlay on top. Down the left and right edges run vertical columns of small mono decor numbers counting in tens; they are purely decorative, low-opacity, and hidden from assistive technology. The centre carries the statement “Intimate, Raw Human Storytelling” in huge editorial serif, with selected words in italic and the first letters slightly offset as if hand-set. Beneath it, the name “Elias Vorn” appears with its characters split for staggered entrance, preceded by a small `00` index. A tiny dot beside the name pulses continuously (see §8A). The hero content reacts to the active project: when the slide changes, the background block wipes via clip-path while the title characters roll and reset.

## §4 Header, menu and mode switch
A slim header sits above the stage. On the left, the wordmark “Elias Vorn” is built from two stacked character blocks so that on hover the first block rolls up and the second rolls into place. Near the centre-left is a mode switch with two options, “slider” and “list”, the active one marked and coloured in the lemon accent; switching modes changes how the project index is presented without leaving the page. On the right are compact navigation links. A “menu” button opens a full-screen overlay menu listing five numbered destinations — `01. Work`, `02. Reportage`, `03. About`, `04. Archive`, `05. Contact` — each word split into characters with mixed roman/italic styling, plus a credits line at the bottom naming fictional collaborators. A “close” control returns to the stage. On mobile the header collapses to wordmark and menu button, and the overlay menu becomes the primary navigation. Menu open/close timing beyond the measured character and colour transitions is not recorded.

## §5 Project slider
In slider mode the homepage is a full-screen sequence of projects, one per slide, each slide filling the viewport with its placeholder preview. Slides are armed in prev/active/next logical states; the incoming background wipes in with the long clip-path transition in §8A while the outgoing slide's opacity flips only after a matching delay, so the wipe reads as a curtain rather than a crossfade. Each slide shows a counter such as `1 / 20`, the project title in large serif, its format (for example “Feature Documentary”), its category, and the filmmaker's role (for example “Director & DP”). Arrow controls and drag/swipe move between slides; on mobile, chevron controls sit at the left and right edges mid-height. A “play video” affordance with a play block follows the pointer over the stage on desktop as a custom cursor label, scaling and fading with the measured hover transitions. Auto-advance, if implemented, must pause on hover, focus, and reduced-motion; its interval is not recorded.

## §6 Filters and project index
In list mode, and beneath the slider on smaller screens, the work is an index of roughly forty fictional projects. A filter bar offers four radio-style options with counts: “All ( 44 )”, “TV & Film ( 44 )”, “Commercial ( 44 )” and “Editorial ( 44 )” — in the build, compute the counts from the actual fictional catalogue rather than hard-coding them. The active filter label is highlighted and its count shifts position with the measured transform transition. Each project row shows an index (`01 .`), client or subject, title, format, category, a “play video” label, and the role credit. Rows are separated by hairlines in translucent cream. Hovering a row reveals a floating preview poster that follows the row area and fades in; the poster backing uses the raised panel colour. Filtering animates rows out and in with the clip-path and character transitions in §8A; rows that do not match are removed from layout and from the tab order.

Invent the catalogue from entries in this spirit, all fictional: “The Glass Harbour” (Feature Documentary, TV & Film, Director & DP), “Letters from the Night Train” (Eight-Part Docuseries, TV & Film, Director & Showrunner), “A Field Guide to Leaving” (Feature Film, TV & Film, Director of Photography), “The Cartographer's Daughter” (Short Documentary, Editorial, Director & DP), “Studio Sessions: Mara Quinn” (Music Series, Editorial, Director), “Harbourlight Apparel — First Fitting” (Commercial, Director & DP), “Northwind Bank — Small Hours” (Branded Content, Commercial, Director & DP), and “Velvet Static” (Fashion Film, Editorial, Director & DP). Each entry gets a one-paragraph fictional synopsis for the info panel, written in a warm documentary register, plus fictional partner credits such as “Harbourlight Pictures × Studio North”.

## §7 Full-screen player and info panel
Selecting a project opens a full-screen player overlay. The player mask expands from the clicked row's rectangle to fill the viewport — top, left, width and height animating from the row geometry to `100vw`/`100svh` while brightness rises from dimmed to full — using the measured player-open timing in §8A; closing reverses the same move back into the row. Inside, a 16:9 placeholder video area carries transport controls: play/pause, mute/unmute, a timecode readout (`0:00 / 0:00`), a progress timeline, fullscreen, and previous/next project controls labelled “prev” and “Next”, with a “Loading” state while the placeholder prepares. A “close” control exits the player, and an “info” toggle opens a side panel (a bottom sheet on mobile) containing the project title, format, category, role, partner credits, the synopsis paragraph, and a “learn more” text link pointing to a `.example` address. The panel heading characters roll in with the heading-hover timing. Escape closes the info panel first, then the player.

## §8 Footer and credits
A slim footer bar is fixed or rests at the end of the index depending on mode. It carries a copyright line with the current year, the slider/list mode labels repeated, a live clock readout in `00:00:00` mono format, and a credits block naming fictional collaborators, for example “credits: Studio North, Atelier Fern & Tomas Ilya”. The footer fades with the measured opacity transition when the stage state changes. On mobile the footer compresses to copyright, clock and credits stacked in mono type, and its opacity transition is the most frequently observed motion on small screens, so keep it smooth rather than snapping.

## §8A Motion Table
Only measured motion is listed. Anything not listed here is not recorded and must not be given invented timings.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Slide change / stage reveal | Background block | Clip-path wipe to full frame | 1350 ms | cubic-bezier(0.75, 0, 0, 1) |
| Slide change | Incoming/outgoing slides | Opacity flip after delay | 0 ms, 1350 ms delay | not recorded |
| Open project | Player mask | Expand from row rect to full viewport, brightness 60% to 100% | 1250 ms | cubic-bezier(0.75, 0, 0, 1) |
| Close project | Player mask | Shrink back to row rect, brightness 100% to 60% | 1250 ms | cubic-bezier(0.75, 0, 0, 1) |
| Open/close player | Player poster | Position/size settle | 1250 ms | cubic-bezier(0.75, 0, 0, 1) |
| Hover wordmark, filter, menu word | Stacked character blocks | Roll translateY −105% / +105% | 600 ms | cubic-bezier(0.75, 0, 0.25, 1) |
| Filter change | Filter count label | Transform and left shift | 600 ms | cubic-bezier(0.75, 0, 0.25, 1) |
| Hover link | Nav and mode links | Colour change | 300 ms | not recorded |
| Idle | Status dot beside name | Opacity pulse, infinite, 250 ms delay | 600 ms | ease-in-out |
| Idle | Grain overlay | Background-position jitter, infinite | 200 ms | not recorded |
| Loading | Spinner | Full rotation, infinite | 800 ms | linear |
| Hover project row | Preview poster | Opacity fade | 400 ms | ease-out |
| Hover stage | Play cursor inner | Transform settle | 300 ms | not recorded |
| Hover stage | Cursor dot | Opacity and scale | 300 ms | not recorded |
| Slide becomes active | Play block | Transform settle | 600 ms | not recorded |
| Player state change | Player mask | Clip-path adjustment | 800 ms | cubic-bezier(0.75, 0, 0, 1) |
| Stage state change | Footer | Opacity fade | 400 ms | ease-out |
| Character entrance | Split headline characters | Rise to baseline, staggered 30–100 ms | 600–800 ms | cubic-bezier(0.65, 0, 0, 1) |
| Panel heading entrance | Info panel heading lines | Rise into place | 600 ms | cubic-bezier(0.75, 0, 0.25, 1) |
| Page/mode transition | Transition block | Clip-path reveal | 1350 ms | cubic-bezier(0.75, 0, 0, 1) |
| General UI tweens | Labels and controls | Short fades and moves | 300–500 ms | ease-out family |
| Long editorial moves | Titles and panels | Slow settles | 1200 ms | ease-in-out family |

## Responsive
Evidence covers a desktop viewport around 1440×900 and a mobile viewport around 390×844, with stylesheet breakpoints near 991 px, 767 px and 479 px, plus large-screen adjustments from 1280 px, 1440 px and 1920 px. On desktop the hero statement spans the width, decor number columns frame the stage, the mode switch and nav sit in the header, and the play cursor follows the pointer. On mobile the header reduces to wordmark and menu button, the hero statement stacks, slider chevrons move to the screen edges, the filter bar wraps, project rows become single-column with the preview poster inline, the info panel becomes a bottom sheet, and the footer stacks. Touch targets stay at least 44 px. Behaviour between the observed viewports, and on very large displays beyond the breakpoint hints, is not verified — interpolate using the same viewport-relative type scale and keep the stage composition centred rather than inventing new layouts.

## What does not exist
There is no shop, checkout, pricing table, blog, news feed, testimonial carousel, client logo wall, awards grid as a standalone section, newsletter signup, account system, search, or cookie/consent banner. There are no separate About, Archive or Contact pages in this build — those words exist only as menu labels. No real film stills, trailers, client names, or social feeds are embedded; every visual is a labelled placeholder and every outbound link uses a `.example` address.

## Build
Build a single self-contained page with semantic landmarks: header, main stage, filter form with real radio inputs, project index as a list, player as a dialog, and footer. Split display words into character spans in markup or script, preserving the full word for assistive technology via aria-labels. Implement the slider with prev/active/next states, the list mode as the same catalogue rendered as rows, and filtering that recomputes counts. Implement the player expansion by measuring the clicked row's rectangle and animating the mask from that geometry to full viewport, reversing on close. Use CSS transitions and keyframes for the measured effects in §8A, and a small script for character staggers, the clock, mode switching, filtering and dialog focus management. Placeholder boxes get descriptive labels, the panel backing colour, and the grain overlay. Keep the whole page usable with JavaScript disabled as a readable index of projects.

## Verify
Check that: the hero statement, name, pulsing dot and decor columns render on the near-black stage; the wordmark rolls on hover in 600 ms; menu, mode switch and filters all work by keyboard; filter counts match the catalogue; slider wipes use the 1350 ms clip-path with the delayed opacity flip; the player expands from the row in 1250 ms and returns on close and on Escape; the info panel opens with the fictional synopsis; the footer clock ticks every second; no hex values outside the five in §1 appear; no real names, brands or media appear anywhere; all links use `.example`; reduced-motion disables pulse, grain and auto-advance; and the layout holds at 1440×900, 390×844, and the 991/767/479 px breakpoints without horizontal scrolling.
