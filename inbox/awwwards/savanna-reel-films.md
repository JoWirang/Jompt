---
title: Savanna Reel Films
sourceUrl: https://www.seriti.tv/
siteType: Agency & Studio
author: tole
tags: film-production, video-hero, dark, editorial, portfolio
---

# Savanna Reel Films

## Role

You are a front-end developer building a single-page marketing site for a fictional film, commercials and television production company. Recreate the layout, rhythm and motion described below with entirely invented copy, project titles and client names. Every video and image is a labelled placeholder box; do not hotlink real media.

## Goal

A dark, cinematic one-pager that opens on an oversized split wordmark over a rotating reel of featured productions, then moves through a latest-work index, a short about statement, a services list, featured clients, and a contact footer with a quietly wandering logo mark. The page should feel like a screening room: near-black ground, white type, restrained labels, and motion that is smooth and unhurried rather than flashy.

## Rules

- Invent all copy, project titles, client names, credits and contact details. Contact email uses a `.example` address only, for example `hello@savannareel.example`.
- Media are labelled placeholder boxes (for example `[Placeholder: hero reel frame — desert road at dusk]`) with a play affordance where a video is implied. No real footage, stills or logos.
- No cookie banner, consent dialog, newsletter popup or age gate of any kind.
- Motion timings come only from the measured table in §8A. Anything marked "not recorded" must be implemented without an invented duration claim; keep it subtle and instant-feeling.
- Keep the palette to the measured hex values in §1. Do not introduce extra brand colours.
- Type is described by character only; use locally available fonts that match the description, never a named proprietary face.

# Replica Specification

## §1 Palette and type

Measured palette (six values, homepage styles only):

- Ground / page background: `#000000` — the body background token is pure black, and the work sections sit on black.
- Primary text and label blocks: `#ffffff`.
- Dark warm grey for secondary surfaces and dark-on-light text: `#22221f`.
- Muted label grey for counts, credits and quiet metadata: `#757474`.
- Accent blue, used sparingly for highlighted words and labels: `#1aacc0`.
- Bright yellow, used sparingly for highlighted labels: `#ffe926`.

White is also used at reduced opacity for secondary text and hairlines; derive those from white with alpha rather than adding new hex values. The overall impression is black-and-white with rare, deliberate colour accents in labels and highlighted words — never large coloured panels.

Type character, three voices:

- Display / headings / labels: a condensed grotesque sans, tight letter-spacing, mostly uppercase for labels and section markers, very large at hero scale (the wordmark spans nearly the full viewport width).
- Body / navigation: a light-weight grotesque sans at a comfortable reading size, sentence case, line-height around 110%.
- Editorial accents: an elegant serif with italic forms, used for occasional emphasised words inside headings and statements, creating a film-title-card contrast against the condensed sans.

Labels follow a consistent system: a small white rectangular block (a solid "cube" chip) sits beside an uppercase label, and counts appear in brackets, for example `Work [ 66 ]`, `Directors [ 3 ]`, `Latest [ 7 ]`.

## §2 Header and menu

A fixed top bar over the black ground: wordmark at the left, navigation items at the right (About, Work with bracketed count, Directors with bracketed count, Contact), each item an uppercase label with an animated underline on hover (see §8A). A `Menu` / `Close` toggle opens a full-screen overlay menu on the same black ground listing Home, About, Work [ 66 ], Directors [ 3 ] and Contact in large type, plus social links (labelled placeholders) and a contact block with the `.example` email, a fictional studio address, and a `See on map` link. The overlay is part of the page chrome, not a popup; it opens and closes from the toggle only.

## §3 Hero — split wordmark and reel

The hero fills the first viewport. The company name is set as two enormous condensed-sans words pushed to opposite edges with wide letterspacing, reading as a single split wordmark across the frame. Beneath it, one short line states what the company is, for example: "Commercials, film & television production company." A `Watch Video` affordance sits with the hero.

Behind and below the wordmark runs a featured reel: a sequence of seven full-bleed placeholder video frames, each captioned with a fictional client name in small label type and a fictional project title in large type (for example a tourism board film, a bank spot, a telecoms spot, a streaming-service ident). Only one frame is active at a time; the active frame fades in while the previous fades out (measured crossfade in §8A), and slide inners shift with scroll/progress. Captions swap with the active frame. The reel auto-advances; the exact auto-advance interval is not recorded, so choose a calm dwell and do not claim a measured value.

## §4 Latest work index

A section headed `Latest [ 7 ]` with a `View All` link repeated at the section edges. Seven rows, each row a placeholder thumbnail, a fictional project title, a category label (Commercial, Music Video), a runtime in `MM:SS` form, and where relevant a `Directed by …` credit with an invented name. Rows are separated by hairlines on black. Hovering a row's image animates its filter (measured in §8A) — a subtle brighten/desaturate shift rather than a scale zoom. Titles, categories and runtimes are invented; keep the mix believable (mostly commercials around one minute, one longer music video).

## §5 About statement

An `About` label with the white cube chip, followed by a large statement in mixed condensed sans and serif-italic emphasis, for example: "Savanna Reel is a commercials, film and television production company that represents some of the industry's finest creative talents." A `Learn More` link with the same hover underline as the navigation follows. Generous vertical padding (the measured section padding roughly doubles from small to large screens) keeps the statement isolated on black.

## §6 Services

A `Services` label, then a stacked list of seven offerings in large type, one per line: Commercial Production, Film Production, Television Production, Content Strategy, Post Production, Creative Development, Production Management. Each line reveals on scroll (measured reveal timing in §8A) with a slight stagger between lines. No icons, no cards — type alone, left-aligned, hairline-free.

## §7 Featured clients and footer

A `Featured Clients` label followed by a plain list of invented client names in large type (a bank, a phone maker, a car brand, a broadcaster, a tourism board, a charity), then another `Learn More` link. Names are fictional; do not use real brands.

The footer repeats the contact block: `.example` email, fictional studio address, `See on map` link, the menu links, social placeholders, a copyright line with the fictional company name, and a privacy-policy link. Behind the footer content, a small dormant logo mark drifts slowly around the footer area on two independent linear loops — one horizontal, one vertical — so it wanders like a screensaver (measured durations in §8A). It is decorative, pointer-transparent, and never overlaps text legibly enough to harm reading; keep it dim.

## §8A Motion Table

All durations below are measured: rendered animation events first, then stylesheet values, then script literals. Easing curves measured in the stylesheet are an ease-out quart `cubic-bezier(0.165, 0.84, 0.44, 1)` and an ease-in-out quart `cubic-bezier(0.76, 0, 0.24, 1)`.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load | Page container | Padding-left settles into place after a delay | 1000 ms, delay 1000 ms | ease-in-out quart, rendered |
| Hero reel change | Active video frame | Opacity crossfade in | 600 ms | ease-out quart, rendered |
| Hero reel / scroll | Video element | Opacity fade | 500 ms | ease-out quart, rendered |
| Hero reel progress | Slide inner | Transform shift tied to progress | not recorded (rendered as 0 ms transitions; treat as scroll-linked, no fixed duration) | ease-out quart |
| Hover | Work-row image inner | Filter shift | 400 ms | ease-out quart, rendered |
| Hover | Navigation label | Underline background-size sweep | 400 ms | ease, rendered |
| Idle, footer | Dormant logo mark | Horizontal drift, alternate direction, infinite | 6800 ms | linear, rendered |
| Idle, footer | Dormant logo mark | Vertical drift, alternate direction, infinite | 17000 ms | linear, rendered |
| Hover / state change | Buttons, labels, backgrounds | Background / transform / opacity transitions | 400 ms typical; 600 ms for opacity and colour | ease-in-out quart for 400 ms, ease-out quart for 600 ms, stylesheet |
| Scroll reveal | Headings and list lines | Rise/fade reveal with stagger | 800 ms, stagger 100 ms | power3.out, script literal |
| Scroll reveal | Large statement blocks | Longer reveal | 1600 ms | power3.out, script literal |
| Section transition | Full-screen panels | Slide/wipe between states | 1200 ms | power3.inOut, script literal |
| Ambient | Marquee label strip | Vertical marquee loop, infinite | 30000 ms (a second strip 10000 ms with 1000 ms delay) | linear, stylesheet |
| Ambient | Blinking indicator | Opacity blink, infinite | 500 ms | stylesheet |
| Menu open/close | Overlay menu | Panel reveal | not recorded | keep consistent with the 400–600 ms family above |
| Hero auto-advance | Reel timer | Advance to next frame | not recorded | calm dwell, no claimed value |

Reduced-motion preference: disable the dormant-logo drift, marquee and blink, and make reveals instant.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were observed. The page is substantially taller on mobile, the navigation collapses to the Menu/Close toggle, and the split wordmark scales down while keeping its edge-to-edge tension. Stylesheet breakpoints cluster at 768 px and 1200 px, with section padding and hero top spacing roughly doubling above the smaller breakpoint. The hero crossfade and slide behaviour were observed on both viewports; the work-row hover filter and navigation underline were observed on desktop only, so on touch devices rows simply navigate on tap. Exact intermediate widths between the two observed viewports are not recorded; interpolate fluidly with the 768 px and 1200 px breakpoints.

## What does not exist

- No cookie banner, consent wall, newsletter modal or age gate.
- No pricing, booking form, shop, cart or account system.
- No blog, news feed or press section on the homepage.
- No testimonials carousel, awards strip or statistics counters.
- No search field and no language switcher.
- No light mode; the page is black throughout.
- No real client logos, real footage or real credits — placeholders and invented names only.

## Build

Build a single static page (semantic HTML, one stylesheet, small vanilla script) with sections in order: header/menu overlay, hero reel, latest index, about, services, featured clients, footer. Implement the hero reel as stacked placeholder frames with an active class driving the 600 ms opacity crossfade and caption swap; pause auto-advance on hover, focus and reduced-motion. Scroll reveals use an intersection observer applying the 800 ms power3.out-equivalent easing (approximate with the measured ease-out quart curve) and 100 ms stagger. The dormant footer mark uses two infinite alternate linear keyframe animations at 6800 ms horizontal and 17000 ms vertical. Keep all media as labelled placeholder boxes with fixed aspect ratios so layout never shifts.

## Verify

- Header, hero, latest, about, services, clients and footer all render on black with only the six measured hex values.
- Wordmark spans the viewport width; bracketed counts appear on Work, Directors and Latest.
- Hero crossfades at 600 ms, captions match the active frame, and no frame shows real media.
- Work-row hover filter and nav underline run at 400 ms on desktop; mobile shows the Menu/Close toggle and overlay.
- Footer mark drifts on both loops without blocking clicks or text.
- No cookie banner or popup appears; every email and link uses `.example`; no real brand, client or project names anywhere.
- With reduced motion enabled, drift, marquee, blink and reveals are disabled and content is fully visible.
