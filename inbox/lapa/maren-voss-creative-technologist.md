---
title: Maren Voss
sourceUrl: https://raphaelameaume.com/
siteType: Portfolio
author: tole
tags: portfolio, creative-coding, generative, minimal, interactive
---

# Maren Voss — Creative Technologist Portfolio

## Role

You are a front-end developer and interaction designer rebuilding a quiet, grid-led personal portfolio for a fictional freelance creative technologist. The page should feel like a well-kept notebook crossed with a small laboratory: mostly pale grey paper, black text, hairline rules, tiny labels, and one playful connect-the-dots drawing game occupying the opening screen. Nothing shouts. The personality comes from dotted lines being drawn between points, underlined words, staggered fades, and lists that behave like an index rather than a marketing brochure.

Build a single-page portfolio homepage. It is not a landing page with a sales funnel, not a card gallery, and not a dark-mode showcase. There are no photographic hero images, no client logos, no testimonials, no pricing, and no contact form. The work is presented as typographic rows with a title, a one-line description, and a year.

## Goal

Recreate the structure, rhythm, and motion character of the reference homepage using entirely fictional content: a fixed-feeling left navigation rail, an introductory statement, an interactive dot-drawing canvas area with Shuffle / Download / Reset controls, a Work index of six projects, a Journal index of four articles, a Bio section, and a small footer with social links. A visitor should understand within seconds that this person builds interactive and generative web experiences, then be invited to play before they read.

## Rules

- Use only the fictional names, projects, places, and copy supplied in this specification. Do not use any real person's name, real studio, real client, or real product name anywhere in the build.
- Keep the palette almost monochrome. The single loud accent is a bright yellow used sparingly for text selection, highlight strokes, and the active drawing line.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, and no modal of any kind.
- No stock photography and no generated imagery. Every visual is type, hairlines, dots, and drawn SVG paths. Where a visual placeholder is needed, use a labelled placeholder box as described below.
- Links that leave the page are placeholders on a `.example` domain, for example `https://studio.example/work` and `hello@marenvoss.example`. Never use a real address.
- Motion must be measured and restrained: long soft fades on load, drawn strokes on hover, and small dot choreography. Respect `prefers-reduced-motion` by removing the entrance choreography.
- The connect-the-dots area must be genuinely interactive with pointer input, not a static illustration.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours to use:

- Page background, pale warm-grey paper: `#f5f5f5`
- Primary text and drawing ink, pure black: `#000000`
- Secondary text, mid grey: `#878787`
- Light fill for hovered or inactive cells: `#e6e6e6`
- Hairline drawings and grid strokes, light grey: `#dedede`
- Selection and highlight accent, bright yellow, measured as `rgb(255, 240, 0)`, with a translucent version at roughly thirty percent opacity for selection background.

That is the whole system. Do not introduce blue links, coloured buttons, gradients, or shadows. Depth comes from hairlines and spacing only. Corner radius is nearly square: small controls use a 2px radius, an occasional larger surface uses 6px, and dots are fully round.

Typography is a neutral humanist sans-serif for everything, with a monospace companion reserved for tiny labels, years, and control hints. Describe the pairing by character only: a clean grotesque with open apertures for display and body, and a plain mono for metadata. Weights run regular, medium, semibold, and bold. The type scale is deliberately small and index-like:

- 12px for micro-labels, footer text, and metadata.
- 14px for navigation, list descriptions, and most interface text. This is the workhorse size.
- 16px for body paragraphs and the bio.
- 18px for section introductions.
- 22px for the largest statement text and section headings. Nothing on the page is display-huge; the intro statement is set at this modest size with generous line-height around 1.45, which is central to the calm character.

Line-height is 1.45 for prose and about 1.25 for compact list rows. Letter-spacing stays normal except for small uppercase labels, which may open slightly. Underlines are a signature device: key words in the intro carry a hand-drawn-feeling underline stroke, and links underline with a thin offset rule whose colour animates rather than appearing abruptly.

Layout is a strict column grid with an 8px gutter and 20px horizontal page padding. Content sits in a subset of the columns, offset from the left rail, so the page feels like a sheet with a wide left margin. Vertical rhythm follows a 4px base unit scaled up: 8, 12, 16, 20, 24, 32, 40, 48, 64, 72, and 96px steps. Sections are separated by large white space and a hairline, never by coloured bands.

## §2 Left navigation rail

On desktop the left edge holds a narrow, quiet rail. At the top, the name "Maren Voss" appears as a small wordmark linking home. Below it, a vertical navigation list reads: Index, Work, Journal, then a "More" button that reveals a second group: Now, Places, Tools, Bookmarks. The active item, Index, is marked with a small filled dot or a short stroke beside it rather than a coloured background. Nav text is 14px, black for the active item and mid grey `#878787` for the rest, turning black on hover.

Each nav item has a tiny drawn underline or connecting stroke that draws itself on hover (see the motion table). The rail also carries a short identity block lower down or beneath the nav on wider screens: "Senior Creative Developer at Northlight Studio. Based in the fictional harbour city of Velden. hello@marenvoss.example". Keep this block small, grey, and factual. On mobile the rail collapses: the wordmark and a "Menu" button sit at the top, and the list is hidden until the menu is opened, at which point it slides and fades in over the pale background.

## §3 Intro statement

The main column opens with a short statement in 22px type, broken across several lines with deliberate pauses, approximately:

"I'm Maren Voss, a freelance creative technologist crafting interactive experiences and generative visuals on the web. I create unexpected moments through user interactions."

The name and the phrase "creative technologist" carry animated underline strokes in black and yellow. Individual words or phrases fade and rise in with a long stagger on load, so the sentence assembles itself rather than appearing at once. There is no portrait photograph and no button under the statement. The statement sits high on the page with roughly a quarter of the viewport height of breathing room above the interactive area that follows, giving the opening screen an airy, poster-like emptiness.

## §4 Connect-the-dots playground

Directly under the intro is the signature interactive piece, introduced by short hint lines in small grey text, rotating or stacked in this spirit:

- "Enter the world of my notes."
- "Connect the dots to discover my process."
- "Well done. Now do it again."
- "Remember that the most direct route isn't always the best choice."
- "From randomness can arise beauty."

The playground itself is a field of small black dots arranged on an invisible grid over the pale background, with faint hairline grid strokes in `#dedede`. Four larger dots near one corner perform a small entrance choreography, scaling up from zero and settling into place. As the visitor moves the pointer across the field, a path is drawn from dot to dot: a thin black stroke with a wider translucent yellow stroke beneath it, like a highlighter following a pen. Completed segments stay on the page at low opacity, so the visitor gradually sketches an abstract constellation. On touch devices, dragging a finger draws the same way.

Beneath or beside the field are three small text controls separated by slashes: "Shuffle / Download / Reset". Shuffle rearranges the dot field with a fresh random layout. Download saves the current drawing as an image file generated in the browser. Reset clears the drawn path back to the untouched field. The controls are 14px grey text buttons with no box or fill; they turn black on hover. This area must be built with real SVG or canvas drawing, labelled in code as a placeholder-free interactive surface, and it must never block scrolling on mobile: vertical page scroll still works when the gesture starts outside the dot field, and drawing captures only deliberate movement inside it.

If a static fallback is required for reduced-motion or no-script contexts, show a labelled placeholder box reading "Placeholder: interactive connect-the-dots drawing field" in 12px mono inside a hairline `#dedede` border on `#e6e6e6`.

## §5 Work index

A section heading "Work" in 22px, with the sub-line "A selection of client and personal projects" in 14px grey. Below, six project rows in a strict list. Each row is a full-width link containing three columns: project title in black 14–16px medium weight, a one-line description in grey, and the year in mono grey aligned right. Rows are separated by hairlines, and a short horizontal bar at the left of each row scales in from zero during the entrance sequence.

Use these fictional entries:

- "Aurora Retail Wall" — "Intelligent in-store visual system" — 2024
- "Thirty-Six Letters" — "Raymarching the alphabet" — 2023
- "Institute of Play" — "Six modules. Three experiments." — 2022
- "Loom" — "An open-source environment for creative coding" — 2022
- "Fieldnotes Identity" — "Generative visual identity" — 2024
- "Tomas Lindqvist" — "A playful portfolio website" — 2020

Hovering a row draws a thin stroke under the title and shifts the description from grey to black; there are no thumbnail images and no cards. Under the list, a small "View more" link with an arrow or underline leads to `https://marenvoss.example/work`. The restraint is the point: the index reads like a table of contents for a practice, not a sales grid.

## §6 Journal index

The same list treatment repeats for writing. Heading "Journal", sub-line "A collection of writing on miscellaneous subjects." Four rows, title, description, year:

- "A digital garden" — "Moving away from social network reliance" — 2023
- "Notes 019" — "Programming fonts, tips and portfolios" — 2023
- "Behind Loom" — "How it started" — 2022
- "The elevator pitch" — "An attempt at explaining programming" — 2022

A "View more" link follows, pointing to `https://marenvoss.example/journal`. Keep the two indexes visually identical so the page feels like one continuous document.

## §7 Bio and footer

Heading "Bio", then two or three paragraphs of 16px prose at 1.45 line-height, in a measure no wider than about sixty characters. Fictional copy in this spirit: nine years of experience crafting interactive projects on the web, specialising in generative visual systems; trained at a fictional design school, four years at a studio in a fictional northern city, then freelance work with a handful of invented studios named only as plain text links to `.example` addresses; an open-source creative-coding tool released in 2022; outside work, exploring new places by train or bicycle and making generative art as a hobby. Inline links inside the bio are underlined with the same thin animated rule as elsewhere; they are never blue.

The footer is a hairline, then a row of small 12px links: GitHub, Instagram, LinkedIn, Gists, Bluesky, RSS — each pointing to a `.example` placeholder. A final line reads "© 2026 Maren Voss. Designed with Tomas Lindqvist." in grey. The footer socials participate in the same staggered fade-in as the rest of the page furniture.

## §8A Motion Table

All durations below are measured from rendered animation events and the page's own styles; anything not observed is marked "not recorded" rather than estimated. Easing curves measured on the page: ease-out `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, ease-in `cubic-bezier(0.895, 0.03, 0.685, 0.22)`, and ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`.

| Trigger | Element | Effect | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| Page load | Intro statement text | Fade in while rising a few pixels (slide-in) | 1250ms | 250ms | linear at effect level |
| Page load | Nav items, identity block, list rows, footer socials | Same fade-and-rise slide-in, staggered in reading order | 1250ms | delays from 1500ms to 3450ms, stepping about 75ms per item after an initial pause | linear at effect level |
| Page load | Hairline bars beside list rows | Horizontal bar scales from 0 to full width | 750ms | 2500ms to 2800ms across rows | ease-in-out character, linear at effect level |
| Page load | Four corner dots of the playground | Dots scale from 0, overshoot into place, settle | 1400ms | 1000ms | ease per keyframe segment |
| Page load | Faint grid and underline strokes | Stroke draws itself via dash offset, fading to low opacity | 500ms | 0ms to 600ms depending on the stroke | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Page load | Hint text and small labels | Opacity fade | 500ms | 100ms, with later hints up to 2250ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) or linear |
| Hover | Nav item / link underline | Underline stroke draws in; colour shifts grey to black | 500ms stroke, 400ms underline colour | 0ms to 100ms | cubic-bezier(0.25, 0.46, 0.45, 0.94); colour linear |
| Hover | Small controls and buttons | Opacity and slight transform settle | 200ms | 0ms to 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Click | Mobile menu open/close | Panel transform and opacity, contents following | 500ms panel, 400ms inner elements | inner delay up to 300ms | cubic-bezier(0.77, 0, 0.175, 1) |
| Click | "More" nav group reveal | Secondary nav items fade and shift in | 200ms | staggered by item, exact per-item delay not recorded | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Pointer move | Connect-the-dots path | Yellow highlight stroke and black pen stroke follow dot to dot | follows pointer; segment draw 500ms | 100ms stagger between segments | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Click | Shuffle | Dot field rearranges to a new random layout | not recorded | not recorded | not recorded |
| Click | Reset | Drawn path clears | not recorded | not recorded | not recorded |
| Scroll | Sections below the fold | No scroll-triggered reveal was recorded; entrance choreography runs on load | not recorded | not recorded | not recorded |

Entrance animations use fill mode both, so elements start invisible and hold their final state. The whole choreography is gated behind a no-preference reduced-motion query: with reduced motion requested, content is simply present. Menu motion pairs a 500ms transform with a slightly shorter linear opacity fade delayed to three quarters of the transform, so the panel arrives before it fully solidifies.

## Responsive

Breakpoints measured in the page styles: 480px, 600px, 768px, 1004px, 1260px, and 1805px, with the main structural change at 1004px. Both a desktop viewport of 1440×900 and a mobile viewport of 390×844 were rendered and measured, and the entrance choreography, dot choreography, and list structure were present in both.

- At and above 1004px: left navigation rail visible, content offset into the right-hand columns of a ten-column grid, identity block in the rail, project rows in three columns.
- Between 768px and 1003px: the grid narrows to fewer content columns, the rail compresses, and row descriptions wrap under titles if needed.
- Below 768px, and at 390px in particular: a top bar with wordmark and "Menu" button replaces the rail; the intro statement spans the full width at the same 22px size; the dot field remains interactive by touch with Shuffle / Download / Reset beneath it; list rows stack title and description with the year still right-aligned; the bio measure becomes the full padded width. Horizontal padding stays 20px at every size.
- Above 1260px and again near 1805px the content column stops growing and the extra space goes to the margins, preserving the notebook feel rather than stretching lines.

Exact pixel positions at intermediate widths between the two measured viewports were not recorded; interpolate using the breakpoint behaviour above rather than inventing fixed offsets.

## What does not exist

- No hero photograph, portrait, or project thumbnails anywhere.
- No cards, shadows, gradients, or coloured section backgrounds.
- No contact form, newsletter signup, pricing, testimonials, client logo strip, or call-to-action buttons.
- No cookie or consent banner, popup, modal, toast, or chat widget.
- No dark mode toggle and no language switcher.
- No search box and no filtering on the Work or Journal lists.
- No real names, real studios, real clients, real places, or real email addresses; every identity and link is fictional or on a `.example` domain.
- No autoplay video or audio.

## Build

Build a single static page with semantic landmarks: a header containing the wordmark and navigation, a main element with intro, playground, Work, Journal, and Bio sections in that order, and a footer. Use CSS custom properties for the six measured colours, the type scale, the 4px spacing unit, and the three easing curves so the system stays coherent. Implement the dot field as inline SVG: generate the dot grid in script, draw paths as polylines with a wide translucent yellow under-stroke and a thin black over-stroke, and wire Shuffle, Download, and Reset to real behaviour. Entrance motion is CSS keyframes for the fade-and-rise, the bar scale, and the dot settle, with per-item delay custom properties producing the stagger; stroke drawing uses dash offset transitions. Gate all entrance animation behind a reduced-motion media query. Keep total page weight light, fonts limited to one sans family in four weights plus one mono, and ensure every interactive element is keyboard reachable with a visible focus underline.

## Verify

- Load the page at 1440×900 and 390×844. Confirm the intro assembles over roughly the first second and a half, the four corner dots settle, and list rows and footer fade in with a visible stagger finishing by about three and a half seconds.
- Hover every nav item, list row, and control: underlines draw in about half a second, greys turn black, and nothing jumps or changes layout.
- Draw a path across the dot field with mouse and with touch; confirm the yellow highlight and black stroke follow dot to dot, Shuffle rearranges the field, Reset clears the path, and Download produces an image file.
- Open and close the mobile menu and the "More" nav group; confirm the panel motion is smooth and content remains reachable by keyboard.
- Select a paragraph of text and confirm the selection background is translucent yellow.
- Enable reduced motion in the operating system or browser and reload: all content is present immediately with no choreography, and the dot field still works.
- Check that no real name, brand, place, or non-`.example` address appears anywhere, that only the six measured colours are used, and that no banner, popup, or modal appears at any viewport.
