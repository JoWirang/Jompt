---
title: Pippa Vale Motion Studio
sourceUrl: https://pleasecallmechamp.com/
siteType: Agency & Studio
author: tole
tags: motion design, animation studio, portfolio, dark theme, bold typography
---

# Pippa Vale Motion Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page studio homepage as a faithful, self-contained replica. The fictional studio in this build is Pippa Vale, an independent motion-design practice led by two fictional partners, Pippa Vale and Juno Hart, working from a fictional coastal city. Every name, client, project title, and line of copy in your build is invented for this exercise; nothing on the page may borrow a real brand, a real person, or a real project. Your job is to reproduce the layout system, the typographic scale, the theme behaviour, and the measured motion of the reference experience, then fill that system with the fictional content specified below.

## Goal

Build one long, scroll-driven homepage for a motion-design studio. The page opens behind a full-screen loader carrying one enormous lowercase word, reveals a statement hero guarded by a small blinking mascot mark, then walks through a selected-work index whose rows are giant type, a values section, a client list, a two-tile "play" strip, and a footer with a live local clock and the same mascot flipped upside down. The whole page can flip between a dark theme and a light theme from a control in the top bar, and the navigation stays readable over either theme through a difference blend. Motion is the product here: line-masked text reveals, underline wipes, a rotating badge, a blinking colon in the clock, and a mascot whose eyebrows twitch. Everything else is deliberately quiet — flat black or white fields, one neutral sans, hairline rules, and labelled placeholder boxes wherever moving imagery would sit.

## Rules

- One page only. Navigation items, project rows, and footer links are in-page anchors or inert links; do not build sub-pages, a router, or a CMS.
- All copy is the fictional copy given in this specification. Do not invent additional claims, awards, statistics, or client names beyond what is listed, and do not reuse any real-world studio, brand, or project name.
- Media is placeholder only: every image or video area is a labelled box (for example "Project still — placeholder") with a flat neutral fill. No external image URLs, no stock photos, no embedded video files.
- Contact details use reserved example domains only, such as hello@pippa-vale.example. Social links point to in-page anchors.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget, and no password gate anywhere in the build.
- The theme toggle must work: dark is the default, light is one click away, and the choice persists for the session. The loader, mascot, and footer must all follow the active theme.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, skip the loader choreography and show content in its final state.
- Keep the build dependency-light: semantic HTML, one stylesheet, and vanilla JavaScript for the loader, reveals, theme, clock, and hover states. No animation library is required; the measured easings below are plain cubic-bezier curves.

# Replica Specification

## §1 Palette and type

The palette is a strict monochrome with two themes. Dark theme (default): page background #000, text #fff, and a soft panel fill described in words as a translucent mid-grey. Light theme: page background #fff, text #000000, and a panel fill of #f6f6f6. Text selection inverts to pale text #ecebeb on a warm near-black #161310. That is the complete measured colour set used in this build — six values — and no accent colour exists anywhere: links, rules, the mascot, and the loader are all pure foreground on pure background. Placeholder media boxes use the panel fill of the active theme with a hairline foreground border at low opacity, so they read as neutral slots rather than artwork.

Type is a single neutral grotesque sans in the Helvetica/Arial character family: tight letter-spacing on display sizes (roughly −0.03em), sentence case for statements, lowercase for the loader word and the footer wordmark, and tabular-feeling numerals for counts and the clock. Weights run from a regular 450 for labels through a semibold 570 for navigation and calls to action to a bold 700 for statements and project titles. The scale is viewport-driven on desktop: micro-labels around 0.76vw, navigation at the same size with 570 weight, section labels near 0.83vw, calls to action at 1.39vw, the hero statement at 3.33vw with a 3.47vw line-height, social/footer display lines at 3.19vw, and the work-index titles plus the play count at 5.21vw with line-height 1. The loader word is far larger again, sized to nearly fill the viewport width. On mobile the same hierarchy is re-expressed in larger viewport units: body copy near 3.05vw, labels near 2.8vw, project titles near 5.09vw, and display lines up to roughly 9–15vw for the biggest words. Never let type shrink below a legible floor on narrow screens; the viewport units already prevent that.

Layout rhythm: a consistent side gutter of about 1.05vw on desktop, hairline rules at 20% foreground opacity separating sections, and generous vertical padding — the hero statement block begins after roughly 27vw of top space so the mascot and loader word own the first screen. Corners are square everywhere except circular badges and the mascot's round forms; there are no drop shadows and no gradients in the interface chrome.

## §2 Loader

On first load a fixed, full-viewport loader covers the page in the active theme's background. Centred in it, one lowercase word — the studio's short name, "pippa" — is set at a size that nearly spans the viewport width, its letters rising into place behind line masks. A hairline progress bar, 2.5px tall, sits across the middle band of the screen: its fill starts translated −110% on the x-axis and sweeps to full width as assets settle, white on black in the dark theme and black on white in the light theme. A three-digit counter in the corner counts toward 100. When loading completes, the loader background and word fade and lift away, the progress bar is removed, and the hero statement lines reveal in sequence. The loader must never trap the page: if anything stalls, it dismisses itself and the content is reachable. Under reduced motion, the loader is skipped entirely.

## §3 Top bar and theme toggle

A fixed top bar spans the width with three zones: the studio wordmark at the left ("Pippa Vale Studio"), a comma-separated menu in the centre-left — Home, About, Projects, Play, Team, Contact, Talents (note the commas are part of the typography; the last item has none) — and at the right the city label "Marina Bay, CA" beside the theme toggle. The bar uses mix-blend-mode: difference with white text, so it inverts automatically over dark and light sections and over placeholder media. Menu items dim to reduced opacity on hover over 300ms while siblings stay full strength; the active item is marked only by weight, never by colour. Clicking the city/toggle zone flips the theme between dark and light with an underline wipe on the toggle label (see §8A), and the whole page — background, text, panels, mascot, loader colours — swaps instantly as a variable change, not a cross-fade. On mobile the bar collapses to wordmark, a Menu control, and the theme toggle; opening the menu fades a full-screen list in over 400ms and closing fades it out over 200ms.

## §4 Hero statement and mascot

The first screen is mostly empty field. A small mascot mark — a round head with two raised eyebrows and a simple logo glyph, drawn as inline SVG in pure foreground colour — sits left of centre, partly cropped by a mask so it appears to peek up from behind the statement block. Its inner group rests translated up by 70% inside the mask and settles to rest on reveal; the eyebrows are separate pieces that twitch with a 200ms transition on hover and on a slow idle cycle, and the eyes blink by scaling to 0.1 on the y-axis at the 98% point of a 4000ms infinite keyframe loop. Below, the statement block: a small call to action at the top-left, "The Studio" with an arrow glyph and a full-width underline, then the statement itself in bold 3.33vw type with a deep first-line indent of about 32vw so the text starts mid-page and wraps left: "We bring quiet ideas to loud life through precise, playful animation, building moments that outlast the scroll." A rotating circular badge — text on a circle path turning 360 degrees over 5000ms, linear, infinite — may sit near the statement as the one decorative loop besides the blink. Keep the hero otherwise bare: no hero image, no gradient, no scroll indicator beyond the composition itself.

## §5 Selected work index

The work section is a typographic index, not a card grid. A hairline rule opens it, then eight project rows, each row a single enormous title at 5.21vw bold with tight tracking, left-aligned at the gutter. Fictional rows, in order: "How do machines dream?" (2021), "Summit of Small Hours" (2025), "Northwind Zero" (2025), "Director's Cut '24" (2024), "Harbour League 2025" (2025), "Ledger + Sizzle Reel" (2024), "Issue 31, Fieldnotes" (2022), and "The Cartographer, Masterclass" (2021). Each row carries its year at the right edge in small type and, on desktop hover, a 16:9 placeholder still (about 17.3vw wide) fades in beside the title while the row's underline wipes away to the right; rows not hovered stay at full strength, and the still is labelled "Project still — placeholder". On mobile the stills are omitted and each row is title plus year only, stacked with hairline separators. The section closes with a "View All Projects" row at the same display size, its count "99" set as a superscript-feeling numeral at the right, and a large empty bottom padding (roughly 24vw on desktop) so the index breathes before the next section. Rows are links but inert in this build; hovering must not shift layout.

## §6 Values, showreel, and clients

The next section pairs a statement with a values list. A small label at the top-left reads "Core Values". The lead statement, bold display type, says "We turn motion into meaning", followed by a paragraph: "Specialising in 2D animation, bold typography, vivid colour, and seamless transitions, we shape animations that carry a brand's identity with style and nerve." Beneath it, five numbered values in a column: (1) Energy in Every Frame, (2) Building Bold Brands, (3) Flawless Flow, (4) Vision Beyond the Surface, (5) Limit-Pushing Craft. A wide 16:9 placeholder box labelled "Showreel — placeholder" sits in this section with a caption link "View showreel page (Coming Soon)" whose underline wipes on hover; the box's bottom rule grows to full width over 1200ms when the section enters, and its caption text slides with a 600ms ease. A short pull-quote follows: "Driven by a love of abstract art and striking visuals, every piece is never — just animation." Then the clients block: a "Clients" label and a bold list of fictional names — Northwind, Fieldnotes, Ledger, Harbour League, Cartographer, plus a trailing "+12" — each name a link with the same underline-wipe hover. No logos anywhere; names are type only.

## §7 Play strip and footer

The play section opens with a hairline rule, then a row pairing a "Play" call to action (arrow glyph, underline wipe) with the count "23" at 5.21vw bold. Below, two square placeholder tiles of deliberately unequal size — a large tile about 41vw square and a smaller one about 24vw square, aligned to opposite edges with space between — labelled "Play experiment — placeholder". The tiles use the panel fill and hold a centred play glyph; they do not autoplay anything. The footer follows: a "(Social)" label above a bold 3.19vw list — Email, LinkedIn, Behance, Instagram, Vimeo — where hovering one item drops its siblings to 30% opacity over 300ms. The email item links to hello@pippa-vale.example. A meta row carries the city "Marina Bay, CA", a live local clock for that city with a blinking colon (the colon fades on a 1200ms linear infinite keyframe, visible between roughly 29% and 71% of each cycle), the zone label "Pacific Standard Time", and the line "© 2026, All Rights Reserved". The very bottom is a giant lowercase wordmark, "pippa", cropped by the viewport edge, with the mascot reappearing flipped 180 degrees and peeking from behind it, eyebrows still twitching. The footer background matches the theme; there is no separate footer colour.

## §8A Motion Table

Only measured values appear below. Anything not listed here was not recorded and must be implemented as an instant state change or a plain fade without an invented duration.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Loader progress fill | translateX from −110% to 0 | not recorded | JS-driven; bar is 2.5px tall |
| Page load | Loader word letters | Rise behind line masks | not recorded | Stagger not recorded |
| Idle loop | Mascot eyes | scaleY 1 → 0.1 at 98% → 1 | 4000ms | Infinite blink keyframes |
| Idle loop | Rotating circular badge | rotate 0deg → 360deg | 5000ms | Linear, infinite |
| Idle loop | Footer clock colon | opacity 0 → 1 → 0 | 1200ms | Linear, infinite; lit ~29%–71% |
| Hover | Call-to-action underline | width 100% → 0, anchored right | 600ms | cubic-bezier(.16,1,.3,1) |
| Hover | Project-row underline | width 100% → 0, anchored right | 600ms | cubic-bezier(.16,1,.3,1) |
| Hover | Client-name underline | width 100% → 0, anchored right | 600ms | cubic-bezier(.16,1,.3,1) |
| Hover | Menu item | opacity dim | 300ms | Default ease |
| Hover | Social list siblings | opacity to 0.3 | 300ms | Default ease |
| Hover | Mascot eyebrows | Small translate twitch | 200ms | Default ease |
| Reveal | Mascot inner group | translateY −70% → 0 inside mask | 1300ms | cubic-bezier(.16,1,.3,1) |
| Reveal | Mascot wordmark strip | translateY settle | 1000ms | cubic-bezier(.16,1,.3,1) |
| Scroll into view | Showreel bottom rule | width grows to full | 1200ms | cubic-bezier(.16,1,.3,1) |
| Scroll into view | Showreel caption text | Slide/settle | 600ms | cubic-bezier(.19,1,.22,1) |
| Hover | Showreel still | opacity/scale settle | 300ms | Default ease |
| Theme toggle | Toggle label underline | width wipe | 800ms | cubic-bezier(.16,1,.3,1), mobile-measured |
| Menu open (mobile) | Full-screen menu | opacity in | 400ms | Default ease |
| Menu close (mobile) | Full-screen menu | opacity out | 200ms | Default ease |
| Overlay open | Contact-style panel (if built) | translateY settle | 1600ms | cubic-bezier(.16,1,.3,1) |
| Overlay open | Panel backdrop | opacity in | 1600ms | cubic-bezier(.16,1,.3,1) |
| Load / scroll reveal (desktop) | Masked text/media blocks | transform reveal | 3500ms | Rendered-measured; easing not recorded |
| Scroll into view (mobile) | Project stills and tiles | opacity fade in | 600ms | cubic-bezier(.45,0,.55,1), rendered-measured |

Text line reveals, project-still fades, and scroll-triggered entrances beyond the rows above are JS-driven in the reference; their exact durations were not recorded, so implement them as masked line rises with the same cubic-bezier(.16,1,.3,1) character and no claimed millisecond value in comments or documentation.

## Responsive

Desktop and mobile are genuinely different builds in the reference, and this replica mirrors that split. Desktop (wide viewport): fixed three-zone top bar, hero statement at 3.33vw with the deep first-line indent, work index at 5.21vw with hover stills, unequal play tiles, and the footer social list beside the meta row. Aspect-ratio breakpoints around 1.6 adjust the hero spacing on very wide or squarer screens, with a further step at 2000px and above. Mobile (narrow viewport, touch): the top bar collapses to wordmark, Menu, and theme toggle with a full-screen menu; the statement loses its deep indent and stacks full-width; work rows drop their hover stills and show title plus year; type re-scales to the larger mobile viewport units listed in §1; play tiles stack; and the footer meta row wraps under the social list. Both viewports were observed for this specification; intermediate tablet widths were not separately recorded, so interpolate the two layouts fluidly rather than inventing a third design. The page must never scroll horizontally at any width, and the giant loader and footer words crop at the viewport edge by design.

## What does not exist

No cookie or consent banner. No password gate or protected-page form. No newsletter signup, chat widget, or pop-up of any kind. No real client logos, no real project stills, and no embedded video — placeholders only. No accent colour, gradient, drop shadow, or rounded card chrome. No blog, pricing table, testimonial carousel, or team grid on this page. No search, no filters, and no pagination; the work index is a fixed list of eight rows plus the view-all row. No footer sitemap beyond the social list and meta row described above.

## Build

Semantic landmarks: header for the top bar, main with one section per §4–§7 block, footer for §7's closing block. The loader is a fixed overlay removed from the accessibility tree once dismissed. Theme is a data attribute on the root element switching the three colour variables; the toggle is a real button with an aria-pressed state, and the menu button controls the mobile overlay with aria-expanded. The mascot and badge are inline SVG with aria-hidden, since they are decoration. The clock updates once per second from the visitor's clock converted to the named city's zone, and its colon blink is pure CSS. Reveal animations use IntersectionObserver adding a class; underline wipes are pseudo-elements; the blink, rotate, and colon loops are CSS keyframes with the exact durations in §8A. Placeholder boxes carry visible labels and role="img" with an aria-label naming the missing media. All interactive elements are keyboard reachable with a visible focus outline in foreground colour, and hover-only stills in the work index also appear on focus-within.

## Verify

Check, in order: the loader appears, counts, and dismisses without trapping scroll; the theme toggle flips every surface including loader colours and mascot, and persists across a reload in the same session; the top bar stays legible over both themes and over placeholder tiles; menu commas render as specified; the mascot blinks on its 4000ms loop and its eyebrows twitch on hover; every underline wipe runs 600ms with the specified curve and exits anchored right; work rows show year, hover still, and no layout shift; the showreel rule grows over 1200ms on entry; social siblings dim to 30% on hover; the clock ticks each second with a 1200ms blinking colon; the footer wordmark crops at the edge with the flipped mascot peeking; mobile shows the collapsed bar, full-screen menu (400ms in, 200ms out), title-plus-year rows, and stacked tiles with no horizontal scroll; reduced-motion visitors get content immediately with no loader; and no real brand, person, project, email domain, or external media URL appears anywhere in the build.
