---
title: Anwen Cadwallader
sourceUrl: https://www.jkane.co
siteType: Portfolio
author: agot
tags: portfolio, brand-design, fixed-panel, image-grid, pink-accent
---

# Anwen Cadwallader

## Role

You are a senior front-end engineer building a one-page portfolio for Anwen Cadwallader, a fictional independent creative director and brand designer with fifteen years of principal and director-level experience. Build one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. A framework is allowed only if every measured value below stays unchanged. The person, studio name, clients, projects, statistics, and copy in this specification are invented for the build. Media are labelled placeholder boxes drawn with CSS and inline SVG, plus two muted looping placeholder video tiles; never use a photograph of a real person, a real client logo, or real campaign artwork. A portrait tile, if shown, is an abstract placeholder labelled "PORTRAIT PLACEHOLDER" with a simple geometric figure, never a face.

## Goal

Recreate a quiet, gallery-like portfolio that behaves like a physical card tray: a pale grey page frame, a fixed white information panel on the left holding the name, a short biography, and pill navigation, and a large rounded light-grey panel on the right filled with a dense two-column grid of project tiles that fade in as they load and scroll. A small dark newsletter card floats at the bottom right on desktop. The palette is almost entirely greyscale with one hot pink accent used sparingly for hover states and tiny markers. Motion is restrained: 200ms and 300ms opacity fades, one 500ms rotating disclosure control, a 300ms web-animation entrance, and slow tile reveals; nothing bounces, parallaxes, or scroll-jacks.

## Rules

- Use the exact palette, type sizes, radii, panel geometry, and motion values in this specification. Where a cubic-bezier is given, use it verbatim.
- Every animation honours prefers-reduced-motion: reduce by showing tiles at full opacity immediately, stopping the placeholder videos on their poster frames, and removing translation and rotation transitions.
- Interactive elements are real buttons or links with a visible focus ring: 2px solid #ff66eb with a 2px offset, visible on white, grey, and near-black surfaces alike.
- Placeholder tiles carry a small uppercase mono label inside the box, for example "LOGO PLACEHOLDER", "BILLBOARD PLACEHOLDER", or "VIDEO TILE PLACEHOLDER", set in 11px with 0.08em letter-spacing.
- Project and client names are invented generic descriptors; no real company, product, campaign, or person is named anywhere, and no price, fee, or budget figure appears.
- Contact details use an invented address such as studio@anwencadwallader.example placed mid-sentence, and no real telephone number or street address appears.
- The grid must remain fully usable with JavaScript disabled: tiles render visible, navigation links still jump to their panels, and the newsletter form still submits to a placeholder endpoint.
- Alt text describes each placeholder tile's fictional subject in plain words; decorative tiles use empty alt text and aria-hidden.

# Replica Specification

## §1 Palette and type

Measured palette, used exactly:

- Page frame grey #d9d9d9: the outer background visible as a 6px frame on mobile and a 16px frame on desktop.
- Panel grey #f2f2f2: the right-hand grid panel fill.
- White #ffffff: left information panel, pill navigation fill, tile caption chips, newsletter input fill.
- Near-black #0d0d0d: newsletter card fill, primary text, icon strokes, disclosure ring border.
- Dark grey text #404040: secondary biography and caption text.
- Mid grey #9ca3af: placeholder tile borders, disabled states, scrollbar thumb.
- Light rule #e5e7eb: hairlines inside the left panel and around the newsletter input.
- Hot pink accent #ff66eb: navigation hover fill, active marker dot, focus ring, small plus markers, and the send icon hover state. It is the only saturated colour on the page and covers well under one percent of the surface.
- Tile placeholder fills cycle through soft greys and tints derived from the palette above: #ffffff, #f2f2f2, #e5e7eb, #d9d9d9, with occasional near-black #0d0d0d tiles carrying white labels, so the grid reads as a tonal collage rather than a colour showcase.

Typography: one neo-grotesque sans family for text with a mono companion for labels and captions. If the named faces are unavailable, fall back to ui-sans-serif, system-ui, sans-serif for text and ui-monospace, monospace for labels, keeping every size below unchanged.

- Main content text 20px, line-height 20px in the navigation pills and 24px in headings and biography.
- Navigation and biography text 14px with 16.8px line-height on mobile, rising to 20px with 20px line-height from 1024px.
- Section heading inside panels 20px, line-height 24px, weight 400, colour #000000 on white.
- Caption and tile label text 12px to 14px, mono, uppercase for labels, sentence case for project titles.
- Newsletter heading 20px white; newsletter body 20px line-height 23px in white at 72 percent opacity; input text 16px near-black.
- Weights are 400 and 500 only; there is no bold display type anywhere on the page, and the designer's name is set at the same 20px size as the biography, distinguished by position rather than scale.

Geometry tokens: card radius 24px for the two main panels and the newsletter card; inner radius 18px for every grid tile and 12px for small inner cards; pill radius 999px for navigation, chips, and the newsletter input. Page padding 6px below 1024px and 16px from 1024px. Left panel width 480px on desktop; right panel width calc(100 percent minus 524px), fixed at top 16px and right 16px, height calc(100 percent minus 32px). Grid gap 8px. Tile height 32vw for both single and double-width tiles, so a double tile is a wide banner and a single tile is near-square at desktop widths. Minimum page height 600px.

## §2 Page frame and left information panel

The body is a full-viewport frame: background #d9d9d9, padding 6px mobile and 16px desktop, minimum height 600px, overflow hidden on desktop so only the right panel scrolls internally. On desktop the left column is a white 24px-radius panel 480px wide and full height, with 6px internal padding around an inner column; on mobile it becomes a full-width white panel above the grid and the page scrolls as one column.

At the top of the left panel sits a pill navigation bar: white fill, 999px radius, height fit-content, padding 6px vertical, 16px left, 6px right, flex row with space-between alignment, position relative, z-index 2. Left inside the pill: a 35px by 20px logo mark placeholder, a simple two-bar glyph whose fill transitions to pink #ff66eb on hover over 200ms. Right inside the pill: three text buttons "Info", "Playground", and "Contact", each 14px mobile and 20px desktop, separated by 4px gaps rising to 6px on desktop, each preceded by a tiny marker: a 6px wide, 1px tall near-black line on mobile and 12px wide on desktop, positioned above the label. The active item's marker is pink and full width; inactive markers are near-black at 40 percent opacity. Hovering a button fills its background pink over 200ms with the colour transition, text staying near-black.

Below the pill, the information block occupies the lower portion of the panel: a flex column justified to the end, height 60 percent, maximum height 500px on mobile and unconstrained on desktop, absolutely positioned at the bottom on mobile and static on desktop. It contains, top to bottom: the designer's name "Anwen Cadwallader" and role line "Independent creative director and designer" at 20px; a biography paragraph at 20px line-height 24px in #404040 reading, in invented words, that the studio is the creative practice of a designer with over fifteen years of experience including principal and director roles, building products and companies through exploratory design and art direction and embracing emerging technologies to push creative boundaries; a row of four social icon placeholders (24px glyphs) whose fill transitions to pink on hover over 200ms; and a language toggle with two options, "EN" and a second-language label, switching the biography and navigation labels between two invented language versions with a 300ms opacity cross-fade, the inactive option at 40 percent opacity. A portrait placeholder sits behind the text block on mobile: greyscale, maximum height 500px, object-contain, fading opacity 0 to 0.5 over 200ms cubic-bezier(0.4, 0, 0.2, 1) on load, then to full opacity when the Info view is active; on desktop it is uncapped in height. The portrait never shows a real face; it is a labelled abstract figure in greys.

The three navigation views behave as follows. Info shows the biography block described above. Playground scrolls the right grid panel to its top and highlights the grid heading chip. Contact swaps the biography block for a contact block: the invented email address mid-sentence, a short availability line "Currently booking brand identity sprints for next quarter", and the same social row. View swaps cross-fade opacity 0 to 1 over 300ms cubic-bezier(0.4, 0, 0.2, 1) with the incoming block translating from translateY(12px) to 0 on the same timing; the outgoing block is removed from the tab order immediately.

## §3 Right grid panel and project tiles

The right panel is fixed on desktop: top 16px, right 16px, width calc(100 percent minus 524px), height calc(100 percent minus 32px), background #f2f2f2, radius 24px, padding 6px, overflow auto with its own scrollbar, hidden below 1024px where the grid instead flows under the left panel in normal document order. Inside, a heading chip row sits at the top: a white pill, padding 6px vertical, 10px left, 12px right, containing a 14px pink dot marker and the word "Playground" at 20px line-height 24px, margin-bottom 4px. The chip is sticky at the top of the scrolling panel with a #f2f2f2 backdrop so tiles slide beneath it.

The grid is two columns with 8px gaps. Tiles alternate between double-width banners (spanning both columns) and single-width squares in an irregular rhythm, roughly half and half across about seventy tiles; every tile is 32vw tall, radius 18px, overflow hidden, with its placeholder media filling the tile, object-fit cover, absolutely positioned to all four edges. Tile subjects are invented brand-design artefacts, labelled in mono uppercase at the bottom left on a white chip: logo lockups, billboard mockups, business cards, cap and merchandise, app icon sets, pitch-deck covers, mascot illustrations, packaging, guidelines spreads, posters, logotypes, and environmental graphics. Each tile also carries a one-line fictional project title in sentence case, for example "Pencil-tip wordmark for a sketching platform", "Cat-mascot identity for a trading app", "Interlocking-rings logomark for a documents tool", "Daffodil mark for a community festival", and "Mascot system for a snack brand", rotating through about twenty invented titles so no real client is identifiable. Two tiles are video tiles: muted, looping, autoplaying, playsinline placeholder clips with poster frames, labelled "VIDEO TILE PLACEHOLDER", pausing when scrolled out of the panel viewport and never autoplaying under reduced motion.

Tile entrance: tiles start at opacity 0 in the served markup and fade opacity 0 to 1 over 300ms cubic-bezier(0.4, 0, 0.2, 1) as their media loads or as they enter the panel viewport, whichever is later; the first screenful fades in on load in reading order with no stagger beyond natural load order, and later tiles fade individually on scroll. Hovering a tile scales its media 1 to 1.03 over 500ms cubic-bezier(0.4, 0, 0.2, 1) and lifts the caption chip translateY(0) to translateY(-4px) over 300ms on the same curve; the tile itself does not move, so the grid never reflows. Clicking a tile opens a detail overlay inside the right panel: the tile media expands to a 16 by 10 hero, title and a two-sentence invented case summary appear below, and a close button sits top right; opening fades opacity 0 to 1 over 300ms and scales the hero 0.98 to 1 over 500ms cubic-bezier(0.4, 0, 0.2, 1), closing reverses in 200ms. Escape closes the overlay and returns focus to the tile. The overlay is the only modal surface on the page.

Scroll behaviour: the right panel scrolls independently with a thin 6px scrollbar, thumb #9ca3af on transparent track, appearing on hover of the panel. Scrolling is native with no smoothing library, no parallax, and no scroll-linked transforms on tiles; the heading chip stays pinned, and the newsletter card stays fixed above the panel corner. On mobile the whole page scrolls, the grid becomes one column of 32vw-minimum tiles below the information panel, and double-width tiles simply span the single column.

## §4 Newsletter card

A dark card floats at the bottom right on desktop only: position fixed, bottom 28px, right 28px, maximum width 480px, background #0d0d0d, radius 24px, padding 16px, z-index 100, hidden below 1024px. Top row: a small "Newsletter" label in white 14px and a close button at the right, a 20px circle with a 1px white border containing a plus glyph made of two 12px by 1px lines; the circle rotates 0deg to 180deg over 500ms when toggled, and its vertical line rotates 90deg to 0deg over 200ms ease-in-out, turning the plus into a minus as the card collapses to just its header row. Note for the builder: the intended custom easing for the circle is written in a form browsers reject, so the rendered easing is the default cubic-bezier(0.4, 0, 0.2, 1); implement that rendered value, not the rejected one. Body text in white at 72 percent opacity, 20px line-height 23px, margin-top 20px: "Join the newsletter for updates on new projects and happenings." Below, a pill form: white fill, radius 999px, padding 13px vertical, margin-top 20px, position relative, holding an email input with transparent background and a circular near-black submit button at the right containing a send glyph; the button background transitions to pink #ff66eb over 200ms on hover. Submitting a valid address replaces the form with a confirmation line "You are on the list. First update soon." fading in over 300ms; an invalid address shakes the pill translateX -6px, 6px, -3px, 0 over 300ms and shows a 12px pink error line beneath. Dismissing the card with the close control collapses it; a small pink dot button remains at the corner to reopen it, and the choice persists for the session only.

On mobile the newsletter appears instead as a static dark block under the grid with the same copy, pill form, and validation behaviour, full width with 16px padding and 24px radius.

## §5 Entrance choreography

On first load, before tiles fade, three entrance moves run once: a full-panel overlay element translates from translateY(130 percent) to 0, a side element translates from translateX(-110 percent) to 0, and a fade layer goes opacity 0 to 1, all with will-change transform or opacity set in the served markup. The measured web-animation for the entrance runs 300ms cubic-bezier(0.25, 0.1, 0.35, 1) with no delay. Implement the sequence as: grey frame visible immediately, left panel slides in from the left over 300ms on that curve, grid panel rises from below over 300ms on the same curve with a 60ms offset, then the first tiles begin their 300ms opacity fades. Total entrance under 900ms; content is readable and interactive throughout, and reduced motion skips straight to the resting layout. The portrait fade (200ms) and disclosure control rotation (500ms) measured during capture are part of the resting state settling, not a looping animation; nothing on the page loops except the two video tiles.

## §8A Motion Table

Library note: the reference build bundles a GSAP-class toolkit with ScrollTrigger-style utilities and a Three.js-class WebGL layer, but the homepage motion itself is delivered by CSS transitions and one web animation; the free alternative is plain CSS transitions plus IntersectionObserver, which reproduces every row below without any library. Rows marked CDP rendered were captured from the live page; CSS measured rows come from the stylesheet and utility classes in the markup; JS literal rows come from duration and easing constants in the script bundle; not recorded rows are specified from the design tokens only. Global reduced-motion fallback for every row: final state immediately, tiles fully opaque, videos paused on poster frames, no translation or rotation.

| Element / trigger | Property from to | Duration ms | Delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Entrance overlay rise | translateY(130 percent) to 0 | 300 | 0 | cubic-bezier(0.25, 0.1, 0.35, 1) | CDP rendered |
| Entrance side slide | translateX(-110 percent) to 0 | 300 | 60 | cubic-bezier(0.25, 0.1, 0.35, 1) | CSS measured |
| Entrance fade layer | opacity 0 to 1 | 300 | 0 | cubic-bezier(0.25, 0.1, 0.35, 1) | CSS measured |
| Grid tile media fade-in | opacity 0 to 1 | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Portrait placeholder fade | opacity 0 to 0.5, then to 1 in Info view | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Newsletter disclosure circle | rotate 0deg to 180deg | 500 | 0 | cubic-bezier(0.4, 0, 0.2, 1) rendered; custom curve in markup is rejected by browsers | CDP rendered |
| Disclosure vertical line | rotate 90deg to 0deg | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered |
| Navigation button hover | background to #ff66eb | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Logo mark hover | fill to #ff66eb | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Social icon hover | fill to #ff66eb | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| View swap Info / Playground / Contact | opacity 0 to 1; translateY(12px) to 0 | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Language toggle cross-fade | opacity swap between language blocks | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Tile media hover zoom | scale 1 to 1.03 | 500 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Tile caption chip hover | translateY(0) to translateY(-4px) | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Tile detail overlay open | opacity 0 to 1; hero scale 0.98 to 1 | 300; 500 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Tile detail overlay close | opacity 1 to 0 | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Newsletter submit hover | background #0d0d0d to #ff66eb | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Newsletter confirmation fade | opacity 0 to 1 | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured |
| Newsletter invalid shake | translateX 0, -6px, 6px, -3px, 0 | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | not recorded |
| Loading pulse placeholder | opacity 1 to 0.5 to 1, infinite | 2000 | 0 | cubic-bezier(0.4, 0, 0.6, 1) | CSS measured |
| Scripted reveal variant A | opacity and translateY settle | 300 | per-item delay variable | cubic-bezier(0.22, 0.61, 0.36, 1) | JS literal |
| Scripted reveal variant B | opacity and translateY settle | 300 | per-item delay variable | cubic-bezier(0.55, 0.06, 0.68, 0.19) | JS literal |
| Scripted stagger group | children fade in sequence | 300 each | 100 stagger | cubic-bezier(0.25, 0.1, 0.35, 1) | JS literal |
| Spring micro-interaction constants | transform spring settle | not recorded | 0 | stiffness 500, damping 25 class values | JS literal |
| Video tiles | muted loop playback, pause off-screen | continuous | 0 | none | CSS measured |

CDP rendered capture recorded six animation events on this page: the 300ms entrance web animation, two 300ms tile opacity transitions, the 200ms portrait fade, the 500ms disclosure rotation, and the 200ms disclosure line rotation, each with the easings listed above; mobile emulation at 390px showed no horizontal overflow and no h1 element, matching the served markup where the name is set at body size.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, 1536px, and 1600px, with 1024px as the working divide. Below 1024px: page padding 6px, single-column flow, left panel full width with 14px navigation text and 6px markers, information block anchored to the panel bottom with 500px maximum height, portrait capped at 500px, grid below in one column, newsletter as a static dark block, and the fixed right panel and floating card removed entirely. From 1024px: padding 16px, left panel 480px, right panel fixed at calc(100 percent minus 524px), navigation text 20px with 12px markers, two-column grid with 32vw tiles, floating newsletter card visible. At 1600px and wider the left panel stays 480px and the grid simply gains wider tiles; tile height stays 32vw so proportions hold. The layout never scrolls horizontally at 390px, and touch targets for navigation, disclosure, and submit controls are at least 44px in their hit area even where the visible glyph is smaller.

## What does not exist

No case-study pages beyond the in-panel overlay, no blog, no services or pricing section, no client logo wall, no testimonial block, no awards list, no team grid, no contact form beyond the newsletter pill and the email line, no search, no filter or category sorting for the grid, no lightbox with next and previous arrows, no cursor follower, no preloader percentage, no sound, and no dark-mode toggle. The language toggle switches only the biography and navigation labels; project titles stay in one language. Nothing on the page names a real client, employer, or collaborator.

## Build

Build one HTML file with embedded CSS and JavaScript. Structure: page frame, left panel with pill navigation and the three view blocks, right panel with sticky heading chip and the tile grid, newsletter card, and the tile detail overlay inside the right panel. Generate tiles from a small data array of invented titles and label types so the single and double-width rhythm is easy to adjust; render them visible by default and add the opacity-0 start state only when JavaScript runs, so no-JS visitors see the full grid. Use IntersectionObserver with a 200px root margin on the scrolling panel to fade tiles in just before they arrive, matching the measured preload behaviour. Video tiles are divs with poster gradients and labels; if placeholder video files are supplied later they must be muted, looped, playsinline, and paused when outside the panel viewport. Keep total JavaScript under 15 kilobytes uncompressed and animate transform and opacity only.

## Verify

Check at 1600px, 1280px, 1024px, 768px, and 390px widths: frame padding 16px desktop and 6px mobile, left panel exactly 480px on desktop, right panel width calc(100 percent minus 524px) with independent scrolling, tiles 32vw tall with 18px radius and 8px gaps, heading chip pinned while tiles scroll beneath, newsletter card fixed at bottom 28px right 28px on desktop and static on mobile, and no horizontal overflow anywhere. Confirm timings with the browser animation inspector: entrance 300ms cubic-bezier(0.25, 0.1, 0.35, 1), tile fades 300ms, portrait fade 200ms, disclosure rotation 500ms with the rendered default easing, disclosure line 200ms. Toggle Info, Playground, and Contact and the language switch, checking cross-fades and tab order. Open and close a tile overlay with mouse and with Escape. Submit the newsletter form with valid and invalid addresses. Enable prefers-reduced-motion and confirm tiles appear instantly, videos rest on posters, and the entrance sequence is skipped. Disable JavaScript and confirm the grid, biography, and newsletter block are all readable. Search the finished file for real client names, real person names, currency symbols, and sentence-final example addresses; all counts must be zero.
