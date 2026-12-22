---
title: Jasper Wren — Engineering Notes and Small Tools
sourceUrl: https://www.kyh.io
siteType: Portfolio
author: tole
tags: portfolio, personal site, engineer, minimal, dock navigation
---

# Jasper Wren — Engineering Notes and Small Tools

## Role

You are a front-end engineer building a faithful, self-contained replica of a quiet personal portfolio homepage for a fictional engineer and researcher named Jasper Wren. Everything on the page is invented: the person, the employers, the projects, the handles, and every line of copy. Build it as one long, calm, text-first page with a narrow centred column, a floating dock navigation pinned near the bottom of the viewport, and a layer of gentle seasonal decoration — a twinkling garland of small coloured lights across the top and soft pieces drifting down the screen — that never blocks reading or clicking.

## Goal

Recreate the feeling of a personal corner of the web belonging to someone who builds small things for the internet: a short friendly introduction, a list of highlights, a compact work history, a grid of side-project tiles (including two folder tiles that open collections of mini apps and starter templates), a paragraph about other interests, a short list of social channels, and an index of the rest of the site. The page should feel precise and understated, with motion that is mostly small fades, colour shifts, and slow ambient decoration rather than anything theatrical.

## Rules

- Use only the fictional names, projects, employers, and copy given in this specification. Do not add real brands, real people, real products, or real places.
- Every email address and link target must use a `.example` domain, for example `hello@jasperwren.example` or `https://northbeam.example`. Never use a real domain.
- Do not include any cookie banner, consent dialog, newsletter pop-up, chat widget, or tracking notice of any kind.
- Media are labelled placeholder boxes only: small rounded squares with a short text label or simple geometric mark inside. Do not hotlink images and do not draw detailed logos.
- Colours come only from the measured palette in §1. If a shade is not listed there, describe it in words and derive it by mixing listed colours with transparency.
- Type is described by character, not by typeface name. Use a clean humanist sans-serif stack for everything, with a monospace stack only for small inline code-style chips.
- The seasonal decoration (garland lights and drifting pieces) is pointer-events-none, sits above the background but below interactive content in practice, and must respect `prefers-reduced-motion` by stopping entirely.
- Motion timings in §8A are measured values. Use them as written; where a value says "not recorded", do not invent a number — either omit that motion or keep it instant.
- The page must work with JavaScript disabled for reading: all text, lists, and links are present in the initial HTML. JavaScript only adds decoration, the scramble heading effect, folder dialogs, tooltips, and the theme toggle.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values allowed anywhere in the build):

- Page background, light mode: a near-white cool grey, `#f1f5f9`, with panels and the highlighted surface in pure white, `#ffffff`.
- Hairlines and borders: a pale blue-grey, `#e2e8f0`.
- Faded body text (secondary copy, list rows at rest, captions): a mid slate grey, `#64748b`.
- Primary body text and the dock's translucent backing tint: a very dark slate, `#0f172a`.
- Garland light accents: a leaf green, `#3f8f55`, and a warm amber, `#e8b22e`. The remaining garland bulbs are described in words only — a soft red, a muted blue, and a dusty pink — mixed to sit at the same lightness as the green and amber.
- Dark mode is the same system inverted in words: near-black slate page, slightly lighter slate panels, pale grey primary text, mid-grey faded text, and the garland bulbs brightened so they glow against the dark page. Do not introduce new hex values for dark mode; reuse the listed colours at different roles and opacities.

Type character: a neutral, slightly humanist sans-serif with even stroke weight, used at small sizes with generous line height. The person's name and section headings are only slightly larger than body text — the name is about 18px, medium weight, tight leading; section headings are body-sized (about 16px), medium weight, tight leading, in the darkest text colour. Body copy is about 16px with a line height around 1.5–1.75. List rows run at about 0.9em of body size. Captions, tile labels, and dock tooltips are about 12px, medium weight. A few micro-labels are 11px. Inline code-style chips (for example a command name inside a sentence) use a monospace stack at about 0.85em on a faint grey rounded background with small horizontal padding. Headings never use a display face, never uppercase, and never letter-space out; the hierarchy comes from colour (darkest for headings, faded for secondary text) and spacing, not size jumps.

Layout constants measured from the page: content column is full width on small screens and a fixed 560px column, centred, from the small breakpoint (40rem) upward. The page wrapper has 24px horizontal padding, about 120px of top padding, and a very deep bottom padding of about 256px so the floating dock never covers the last lines. Sections stack in a flex column with a 40px gap between major blocks; inside a section the gap between heading and content is 16px. Corner radii are small and consistent: 6px on list rows, about 14px on project tiles, 20px on the dock shell, a quarter of the size (25%) on dock icon tiles, and fully round on presence avatars.

## §2 Top blur veil and header row

A fixed veil sits at the very top of the viewport: full width, 90px tall on desktop and 60px tall at or below 600px, with a 5px backdrop blur, about 95% opacity, and a mask that fades it from solid at the top quarter to transparent at the bottom, plus a gradient wash from the page background colour to transparent. It is pointer-events-none and purely softens content scrolling underneath the top edge. It has no text, no border, and no shadow.

Below it, inside the column, the header row is a simple flex row with space between, vertically centred, 16px of vertical padding. On the left is a small square logo placeholder, 32px, rounded corners, filled with the darkest text colour, containing a simple light geometric letterform-like mark drawn from two or three rectangles — abstract, not a real logo. On the right is a presence cluster: a row of overlapping circular avatar placeholders, each 28px, fully round, with a soft shadow and a negative right margin so they overlap like a stack of coins. The first circle is a plain filled disc; hovering the cluster reveals the others (see §8A). Each avatar button is 28px square with a fully round inner disc. The cluster's accessible label reads "You are the only one here" in spirit — use the fictional label "Just you visiting" for the replica. There is no visible navigation text in the header; all navigation lives in the bottom dock.

## §3 Introduction

The introduction block opens with the name as the page's single top-level heading: "Jasper Wren", about 18px, medium weight, tight leading, darkest colour, with a 12px bottom margin, width fitted to the text. The heading text plays a short scramble-in effect on load (letters cycle through random characters before settling); if that effect cannot run, the plain name is shown, and a fallback makes the heading visible after 1500ms regardless.

Under the name are two short paragraphs of body copy in the primary text colour, with a few inline links styled as dotted-underline links (1px dotted bottom border in the link colour, no underline offset tricks, line height 1). Fictional copy in this spirit: "Hello, traveller. You can call me Jasper, since we are practically friends now. I enjoy making small, useful things for the internet. By day I do that through research, advising, and building products you may not have heard of yet." The phrase "making small, useful things" is a dotted link to `https://jasperwren.example/showcase`. Second paragraph: "Welcome to my corner of the web." Keep the tone warm, plain, and brief — two short paragraphs maximum, no hero headline, no call-to-action button, no portrait photograph.

## §4 Highlights

Section heading: "Highlights", with the same scramble-in treatment as the name. The content is an arrow list of six items. Each item has 24px of left padding, a 4px bottom margin, and a small 14px arrow glyph positioned at the left, 5px from the top, drawn in the link colour (a simple rightward arrow mask or an inline SVG arrow). Items are single sentences in faded-to-primary text, with occasional dotted-underline inline links. Fictional items in this spirit:

- "Helped a reading app grow from a few dozen users to a few million."
- "Published research on habit formation and retention in small tools." (the words "habit formation and retention" link to `https://research.example/retention-notes`)
- "Led software teams at several large organisations." ("large" and "organisations" are separate dotted links to fictional employer pages)
- "Helped build the front-end framework behind a very large online shop."
- "Contributing member of the Open Civic Tech collective and the Web Standards Circle." (both names dotted links)
- "Took small startups through acquisitions, public listings, and several honest failures." (each of the three outcomes is its own dotted link)

The list is plain text rows — no cards, no icons beyond the arrow, no numbers.

## §5 Work history

Section heading: "Work Life". Six rows, each a full-width link row in the list-row style: a grid of four columns — a 20px icon column, a 120px role column, a flexible organisation column, and an auto-width year column aligned to the right — with 16px gaps, 4px vertical and 8px horizontal padding, 6px radius, and text at about 0.9em in the faded colour. The icon is a 20px rounded placeholder box with a two-letter fictional monogram, shown greyscale at rest and in colour on hover. On hover the row background fills with a half-transparent wash of the page grey and the text darkens to the highlighted colour. Fictional rows, newest first:

- "Technical Staff" — "Northbeam Ventures" — "Now" — link `https://northbeam.example`
- "Software Engineer" — "Loomstack" — "2022" — link `https://loomstack.example`
- "Design Engineer" — "Alder Labs" — "2022" — link `https://alderlabs.example`
- "Software Engineer" — "Cartwright Retail Group" — "2020" — link `https://cartwright.example`
- "Software Engineer" — "Fenwick Legal" — "2019" — link `https://fenwick.example`
- "Design Engineer" — "Pulseberry Health" — "2015" — link `https://pulseberry.example`

Years are right-aligned, tabular numbers, same faded colour. The whole row is one link; there are no separate buttons.

## §6 Side projects grid and folders

Section heading: "Side Quests". Below it, a grid of project tiles: four columns on desktop, three columns at or below 480px, 20px gaps (16px on the smallest screens), items centred in their cells, 20px of vertical padding around the grid. Each tile is a vertical stack: a 60px square icon placeholder with about 14px radius and a simple two-tone geometric mark or monogram, then a label underneath at 12px, medium weight, centred, truncated to at most 80px wide with a small rounded padding box that fills with the hover wash when the tile is hovered. Under some tiles a one-line description appears in faded text. Tiles press down slightly when activated (scale to 0.95). Seven fictional project tiles, in this spirit:

- "Tilebox" — "A curated shelf of interface pieces that spark joy."
- "Dicegarden" — "A tiny game studio your assistant can play in."
- "Dear Stranger" — "Anonymous kind letters written in disappearing ink."
- "Tablefetch" — "Search the web like a database and get tidy tables back."
- "Mindloom" — "An operating system that thinks alongside you."
- "Shoreline" — "Research into the data between people."
- "Firsthire" — "Set up your founding technical team."

Each tile links to a fictional `.example` address. After the seven project tiles come two folder tiles, "Mini Apps" and "Templates", drawn as folder-shaped placeholder stacks (a slightly larger rounded square with a tab, containing a miniature grid of tiny icons). Folder tiles are buttons, not links: activating one opens a dialog panel listing the folder's contents as list rows (20px icon, name, one-line description). The Mini Apps folder contains fictional entries such as a compensation calculator, a weather dashboard, a sticker pack, a mock-response tool for language models, a one-minute trading game, a two-by-two matrix toy, and an idle business simulation. The Templates folder contains fictional starter kits: an app starter, a design canvas, a data grid, a notes app, a calendar app, and a messages app, each described as a forkable starter with an assistant built in. While a folder is open in an "editing" state, its tiles wiggle gently (see §8A); dragging a tile stops its wiggle. The dialog closes with Escape, a backdrop click, or a close button, and focus returns to the folder tile.

## §7 Other activities, connect, and site index

Section heading: "Other Activities", followed by one paragraph of body copy in this spirit: "Beyond work, I like learning about economics, psychology, and how small businesses actually run. You will occasionally find me in open-source corners, sketching interfaces, building little apps, and designing games. Honestly, though, I spend most of my days procrastinating." No links are required in this paragraph; keep it plain.

Section heading: "Connect". Four list rows in the same list-row style as the work history, but the columns are platform name, then handle right-aligned. Fictional rows: "Chatter — @jasperwren", "Codehost — @jasperwren", "Shotfolio — @jasperwren", and "Worklink — @jasperwren". Use exactly those four fictional platform names, each linking to a `.example` profile address, with the handle shown in faded text. Near this section, two small icon buttons sit inline: one labelled "Open with command line" and one labelled "Open in assistant", each a 4px-padded rounded-sm button in faded colour that darkens and fills with the hover wash on hover. An email row may be added as `hello@jasperwren.example`.

Sub-heading (smaller, about 14px, medium weight): "Around this site". A list of about twelve index rows, each a link row with a name in the darkest colour and a one-line faded description, in this spirit: "About — Short bio: current role, past work, and side projects."; "Showcase — Ventures, projects, mini apps and templates."; "For agents — Machine-readable endpoints and a small command-line tool." (the command name appears as a monospace chip, for example `npx jasperwren`); "Contact — Email and social channels, and what to send."; "Privacy — What this site collects, what it does not, and who processes it."; "Speed read — The bio streamed one word at a time."; "llms.txt — The agent index for this site."; "Markdown view — The homepage as plain markdown text."; "Sitemap — Every canonical address on this site."; "robots.txt — Crawl rules and usage preferences."; "OpenAPI — A description of every machine-readable endpoint."; "API catalog — An index linking to the API description." File names like `llms.txt` and `robots.txt` appear as monospace chips at 0.85em on the faint grey chip background. There is no footer block, no copyright line, and no back-to-top button; the deep bottom padding and the dock close the page.

## §8 Seasonal decoration layer

Two decorative layers run over the whole page, both pointer-events-none and both disabled under `prefers-reduced-motion`:

1. Garland: a string of small coloured bulbs draped across the top of the page on a thin wire in the darkest slate (pale grey in dark mode), each bulb in a small green socket, colours cycling through soft red, leaf green, warm amber, muted blue, and dusty pink. The bulbs are drawn in several overlapping layers (phases) so groups twinkle out of step with each other; each layer's opacity pulses between full and about 12% over its own period (see §8A). A soft glow layer sits behind the bulbs at reduced opacity in light mode and full glow in dark mode. Below the small breakpoint the whole garland scales to 75%. When the garland scrolls offscreen its animation pauses.
2. Drifting pieces: about four dozen small soft pieces (snow-like dots or petals) fixed over the full viewport, each falling from above the top edge to below the bottom edge on its own long linear loop while swaying side to side and rotating gently. Each piece has its own size, horizontal position, fall duration, and negative delay so the field looks already in progress on load. Pieces are near-white with a faint slate edge in light mode, pale grey in dark mode, at about 90% opacity.

Neither layer ever intercepts clicks, neither contains text, and removing both layers must leave a complete, readable page.

## §8A Motion Table

All durations below are measured values from the rendered page and its stylesheets. "Not recorded" means the motion was not observed with a measurable timing; do not invent one.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Each direct child of an animated section block | Opacity fades from 0 to 1, staggered by per-child delay | 400ms for early children, 600ms for later children | ease-out, fill forwards; delays step through 100ms, 150ms, 200ms, 250ms, then 100ms to 1100ms in 200ms steps for the longer fades |
| Page load | Name and section headings | Scramble-in: characters cycle randomly, then settle into the real text; heading hidden until it starts, with a visibility fallback | Fallback at 1500ms; scramble duration itself not recorded | Fallback is a 0ms animation delayed 1500ms that forces visibility |
| Page load, looping | Garland light layers (four phases) | Opacity twinkle: full, holds, dips to about 12%, returns | 3400ms, 4100ms, 2900ms, and 4700ms per phase | ease-in-out, infinite; negative delays of 0ms, -1300ms, -2200ms, -600ms so phases start out of step |
| Page load, looping | Drifting pieces (about 48) | Fall from -10vh to 110vh with slight horizontal wind drift | Each piece unique, roughly 8000ms to 18000ms | linear, infinite, negative delay per piece |
| Page load, looping | Drifting piece inner sway | Side-to-side sway with rotation between -14deg and 14deg | One quarter of that piece's fall duration, roughly 2000ms to 4500ms | ease-in-out, infinite alternate |
| Page load | A thin rule / underline accent (two instances) | Scales horizontally from 0 to full while fading in, origin at one end | 600ms | cubic-bezier(0.23, 1, 0.32, 1), fill both |
| Hover | List rows (work, connect, index) | Background wash fades in, text darkens from faded to highlighted | 150ms | ease-out, background-color and color |
| Hover | Row icon placeholders | Greyscale filter lifts to full colour | Not recorded (no transition declared on the filter) | Instant on hover |
| Hover | Dotted inline links | Border colour shifts on hover | 400ms for the bottom border in the measured page; other borders 150ms | ease-in-out for the 400ms shift |
| Hover | Social / icon glyphs | Fill colour shifts | 150ms | ease-out |
| Hover | Tile labels | Background wash fades in | 150ms | Colour transition |
| Press (active) | Project and folder tiles | Whole tile scales down to 0.95 | 200ms | Transform transition, will-change transform |
| Press (active) | Dock theme toggle | Scales down to 0.90 | 300ms | Transform transition |
| Hover | Presence avatar cluster | Overlapping avatars fan out / fade in from a scaled, near-transparent stack | 230ms | ease-out opacity on the cluster; individual avatar web animations measured at 150ms with 80ms and 120ms delays, plus 160ms, 220ms, and 250ms variants |
| Hover / focus | Dock items and small icon buttons | Tooltip panel appears above the item | Web animations measured at 200ms, 230ms, 300ms, 450ms, and 550ms across tooltip and panel elements | Linear keyframe easing in the measured events; keep tooltips quick and quiet |
| Folder open | Folder dialog panel and backdrop | Panel fades/scales in over a dimmed backdrop | Not recorded as a single value; related panel web animations measured at 300ms | Do not add bounce beyond a gentle ease-out |
| Folder editing state | Tiles inside an open folder | Wiggle rotation between -1.5deg and 1.5deg, direction alternating per tile | 280ms | ease-in-out, infinite alternate, per-tile delay stepping by -70ms |
| Dragging a tile | The dragged tile | Wiggle stops while dragging | Instant | Animation removed during drag |
| Loading / waiting state | Hourglass glyph in the speed-read entry | Rotates 180deg, holding still for most of the cycle | 1600ms | ease-in-out, infinite; still from 0% to 70%, turns by 100% |
| Typing indicator (if a chat-style bubble is shown) | Caret after the text | Blinks by fading out at the midpoint | 1000ms | step-end, infinite |
| Theme toggle | Whole page colour scheme | Light/dark variables swap; colour transitions on rows and links smooth the change | 150ms on colour properties | No full-page crossfade recorded |
| Reduced motion | Everything | Garland, drift, wiggle, caret, and section fades stop; transitions collapse to near-instant | 0.01ms | Honour `prefers-reduced-motion` globally |

No consent, spinner, or preloader animation exists on this page, and none was counted above. Scroll-triggered reveals beyond the load stagger were not recorded: sections below the fold are already visible when reached, so do not add scroll-in animations with invented timings.

## §9 Bottom dock navigation

A floating dock is fixed near the bottom of the viewport: a full-width, pointer-events-none wrapper 70px tall, sitting 4vh above the bottom edge, centring a pointer-events-auto nav shell. The shell is a horizontal flex row, 70px tall, items centred, 8px gaps, 12px padding, 20px radius, backed by a translucent wash of the darkest slate (about 12% opacity over the page) with a deep soft shadow (0 30px 60px in the same tint). Inside are five items, each a 48px square tile with 25% radius, a subtle vertical gradient from near-white to pale grey (dark slate gradient in dark mode), an inset top highlight, and a 24px line icon centred inside: Home, Showcase, Speed read, View as Markdown, and a theme toggle button labelled "Switch to dark mode" (label flips in dark mode). The current page's item is visually marked. Hovering or focusing an item shows a small tooltip panel above it: white panel, hairline border, 6px radius, 12px medium text, small padding. The dock never expands into a menu, has no text labels at rest, and stays visible at every scroll position and viewport width. On narrow screens the five 48px tiles plus padding still fit; do not shrink them below 44px.

## Responsive

Breakpoints measured in the stylesheet: 40rem (640px), 48rem (768px), 64rem (1024px), 80rem, and 96rem for utility layout, plus two custom small-screen rules at 600px and 480px. Behaviour that matters for this page:

- At and above 40rem, the content column is a fixed 560px, centred; below that it is full width inside the 24px page padding. The column does not widen further on large screens — on a wide monitor the page is a narrow centred strip with generous empty margins, which is intentional.
- Section headings use a scroll margin of 120px, reducing to 100px at and above the small breakpoint, so anchored jumps clear the top veil.
- The top blur veil is 90px tall, reducing to 60px at or below 600px.
- The side-projects grid is four columns, reducing to three columns with 16px gaps at or below 480px. Tiles keep their 60px icons; labels truncate at 80px.
- The garland decoration scales to 75% below the 40rem breakpoint.
- List rows keep their four-column grid (20px, 120px, flexible, auto) at all widths; the role column may wrap to two lines on very narrow screens rather than collapsing the grid. This was verified in both a 1440×900 desktop viewport and a 390×844 mobile viewport; tablet widths between 640px and 1024px follow the same 560px column rule from the 40rem breakpoint, with no separate tablet layout recorded.
- The dock is identical on mobile and desktop: five 48px tiles, 70px shell, 4vh from the bottom. Touch targets stay at least 44px.
- Text sizes do not scale with viewport width; there is no fluid type on this page.

## What does not exist

- No hero image, portrait photograph, or video anywhere on the page.
- No top navigation bar with text links; navigation is the bottom dock only.
- No footer, copyright line, or back-to-top control.
- No cookie banner, consent dialog, newsletter form, pop-up, or chat widget.
- No search box, filter, tag cloud, or pagination.
- No cards with drop shadows in the content column; rows and tiles are flat, separated by spacing and hover washes only.
- No pricing, testimonials, client logos wall, or call-to-action section.
- No scroll-triggered reveal animations with recorded timings; do not add parallax.
- No sidebar, table of contents, or reading-progress bar.
- No real employer, project, platform, or person names — everything is fictional, and every link points to a `.example` address.

## Build

Build a single self-contained page (one HTML file with embedded CSS and a small amount of JavaScript, or the framework equivalent) containing, in order: the top blur veil, the garland and drifting-pieces decoration layers, the centred 560px column (header row, introduction, Highlights, Work Life, Side Quests with folder dialogs, Other Activities, Connect, Around this site), and the fixed bottom dock. Use semantic landmarks: one `h1` for the name, `h2` for each section, `h3` for "Around this site", lists for highlights and rows, and a `nav` with an accessible label for the dock. Folder tiles are `button` elements opening a dialog; project tiles and rows are links to `.example` addresses. Implement the load stagger with per-child animation delays, the heading scramble with a plain-text fallback visible after 1500ms, the garland as layered inline SVG or absolutely positioned bulbs with the four twinkle phases, and the drifting pieces as generated elements with per-piece custom properties for position, size, duration, and negative delay. The theme toggle swaps a `data-theme` attribute and persists the choice. Everything decorative is `aria-hidden` and pointer-events-none. No external fonts, images, or scripts are loaded; icons are inline SVG line icons and placeholder boxes with monograms.

## Verify

- Open the page at 1440×900 and 390×844. At both sizes the column, dock, garland, and drifting pieces render, text is readable, and nothing overlaps the dock.
- Check the column is 560px wide and centred at desktop width, full width with 24px padding on mobile, and the projects grid is four columns on desktop and three at or below 480px.
- Hover every list row, tile, dock item, and dotted link: washes and colour shifts run at the §8A timings, tooltips appear above dock items, and row icons lose their greyscale.
- Press a project tile and the theme toggle: they scale to 0.95 and 0.90 respectively; toggling switches the whole page between light and dark without new colours appearing.
- Open both folder dialogs by mouse and keyboard, confirm the wiggle in editing state, close with Escape, and confirm focus returns to the folder tile.
- Reload and watch the load sequence: section children fade in with the 400ms/600ms stagger, headings scramble then settle, garland phases twinkle out of step, and drifting pieces are already mid-fall.
- Enable reduced motion in the operating system or browser: garland, drift, wiggle, and fades stop, and all content is immediately visible.
- Disable JavaScript: all text, lists, and links are present and readable; only decoration, scramble, dialogs, tooltips, and the theme toggle are absent.
- Search the built file for any real brand or person name, any non-`.example` external link, and any hex colour outside the §1 palette; there must be none. Confirm there is no cookie or consent element anywhere in the markup.
