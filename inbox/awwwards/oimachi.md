---
title: Kestrel & Field — Brand Identities, Websites and Independent Products
sourceUrl: https://www.oimachi.co/
siteType: Agency & Studio
author: agot
tags: design-studio, brand-identity, case-viewer, showreel, editorial-portfolio
---

# Kestrel & Field — Brand Identities, Websites and Independent Products

## Role

You are a senior front-end engineer and motion designer building a single-page studio site for a fictional two-person design practice. The page must feel like a quiet gallery that occasionally behaves like a film: a black opening stage, a centred showreel frame, a pale paper-grey field of case tiles, a full-screen case viewer, a row of client voices with small portraits, three independent product cards, and a compact studio footer. Every name, client, quotation, address, and product on the page is invented for this build. Media are labelled placeholders only; do not hotlink, trace, or imitate any real photograph, film, logo, or portrait.

## Goal

Deliver one self-contained page that a visitor can read top to bottom without navigation chrome getting in the way. The opening must establish the studio mark and a wide film frame, then hand over to work. Seven fictional case studies open in an overlay viewer with a thumbnail strip, a sidebar summary, and a scrollable sequence of slides. Ten short client voices sit beside small portrait frames that pop in with staggered delays. A handwritten-style signature stroke draws itself near the introduction. Three product cards rise with a measured stagger. The whole page respects reduced motion, keyboard focus, forced colours, and narrow portrait screens without losing the editorial calm.

## Rules

- Use only fictional copy written for this specification. Invent the studio name, founder names, client names, quotations, product names, and contact details.
- Contact address, if shown, is hello@kestrelfield.example and it must never end a sentence; place it mid-sentence or inside a link label followed by further text.
- No prices, no currency symbols, and no currency codes anywhere. Products are described, never sold on the page.
- All imagery is a labelled placeholder panel with a short caption such as "Placeholder film still, 16:9" or "Placeholder portrait, square". Video areas are placeholder frames with a play affordance drawn in CSS; no external media files are required.
- Motion values below are measured values, not decoration. Implement the durations, delays, and easings as written, and gate every non-essential animation behind a no-preference media query.
- Keep the palette near-monochrome. Colour appears only inside placeholder artwork panels, never in chrome, text, or controls.
- The page must work with JavaScript disabled as a readable document: cases listed, voices readable, products visible. JavaScript enhances opening, viewer, and reveals.

# Replica Specification

## §1 Palette and type

Palette, measured from the reference stylesheet and used exactly:

- Paper field: #eaeaea. This is the page background behind the work sections and the browser theme colour.
- Card surface: #f7f7f7, used for case tiles, product cards, and the viewer sidebar.
- Ink: #0b0b0b for primary text on paper; pure #000000 for the opening stage and film frame surround; #ffffff for text and mark on black.
- Secondary text: #595959 for captions, roles, and metadata. Tertiary grey #767676 only for the smallest labels, never for body copy.
- Hairlines and dividers: #dfdfdf on paper, #c8c8c8 for the viewer close control fill and thumbnail borders, #d3d3d3 for inactive thumbnail outlines.
- Overlay scrims: black at 75 percent opacity behind the case viewer, black at 15 percent for tile hover veils.
- One restrained accent, #4166b0, may appear inside a single placeholder artwork panel to suggest a client identity colour. It must not be used for links, buttons, focus rings, or text.
- Focus ring: 2px solid #0b0b0b offset by 3px on paper; 2px solid #ffffff offset by 3px on black. In forced-colours mode, rings and borders switch to system colours and placeholder panels keep a visible border.

Type: a neutral grotesque sans for everything, with one contrasting serif or display face reserved for the large introduction line and quotation marks. In this build use a system stack headed by a humanist sans, and a serif stack for display. Sizes measured and to be reproduced:

- Micro label: 11px to 12px, uppercase, letter-spacing 0.08em, line-height 1.3.
- Caption and metadata: 13px, line-height 1.45, colour #595959.
- Body: 14.5px to 15px, line-height 1.55.
- Card title: 15px semibold. Section heading: 24px, line-height 1.15.
- Introduction display line: clamp(20px, 2.4vw, 42px), line-height 1.12, tight tracking.
- Opening percentage and small hero labels: 12px tabular numerals so digits do not jitter.
- Case viewer heading: clamp(15px, 1.25vw, 19px) semibold; sidebar body 13px.

Layout constants: card radius 12px; card gap 13px; page gutter clamp(14px, 1.25vw, 24px); studio footer padding 21px; badge size 15px. The opening film width is min(65vw, 100svh times 16/9) with height at a 16:9 ratio. The case stage height is min(46.55vw, 100dvh minus 110px) and stage width about 71.55 percent of the viewer on wide screens, widening to 76.75 percent at intermediate widths.

## §2 Opening stage and showreel

The page opens on black. Before first paint, set the document background to #000000 and add an opening-motion class only when the visitor has not requested reduced motion; this prevents a pale flash and keeps the entrance honest. The stage is a full-viewport black field with three elements: a centred studio mark, a small percentage readout, and a 16:9 film frame that scales into place. The mark enters with the mark-entrance animation, 820ms, easing cubic-bezier(0.22, 1, 0.36, 1), fill both, from opacity 0 and scale 0.96 to opacity 1 and scale 1. The percentage label follows with label-entrance, 520ms, same easing, delay 520ms, from opacity 0 and translateY(6px). The film frame placeholder sits inside a slot; its picture layer transitions scale over 1380ms and object-position over 1200ms, both cubic-bezier(0.42, 0.04, 0.2, 1), so a slow push-in is felt rather than seen. A skip link is the first focusable element. If the visitor scrolls, presses a key, or clicks, the opening resolves immediately to the hero state; never trap the visitor in the film. Under reduced motion there is no mark entrance, no percentage count, and the film frame is simply present at final scale.

Below the stage, the hero is a single sentence in the display face naming what the studio makes, followed by two short lines of supporting text and a row of three quiet text links with underline grow on hover: the underline background-size transitions over 340ms cubic-bezier(0.3, 0.05, 0.2, 1) while colour shifts over 200ms. No hero image, no badge row, no statistics strip.

## §3 Introduction and signature

The introduction is a two-column editorial block on paper: left column a short paragraph about the practice, right column a list of services in 13px rows separated by #dfdfdf hairlines. Beneath it, a signature is drawn as an inline SVG path with stroke animation. Each stroke segment uses the write-stroke keyframes: stroke-dashoffset from full length to zero, easing cubic-bezier(0.32, 0.12, 0.42, 1), fill forwards. Measured segment durations and delays from rendered capture: 800ms at 110ms delay, 420ms at 975ms, 240ms at 1555ms, 65ms at 1430ms, 510ms at 1860ms, and 765ms at 2365ms. The order is the order of handwriting, not left-to-right sorting; implement the segments in that sequence so the pen lifts and returns plausibly. Trigger the drawing when the block first enters the viewport, once only. Under reduced motion, show the completed signature with no dash animation. The signature is decorative; give it aria-hidden and provide the studio name in adjacent text.

## §4 Case index

Seven fictional cases appear as tiles on the paper field in an asymmetric grid: wide tiles span two columns, narrow tiles one, with 13px gaps and 12px radius. Each tile contains a placeholder media panel, a client name in 15px semibold, a one-line descriptor in 13px #595959, and a small arrow that translates on hover. Tile media veils fade with opacity 140ms ease-out. The arrow moves transform 220ms cubic-bezier(0.4, 0, 0.65, 1) with opacity 160ms ease-in delayed 60ms on exit, reversing cleanly on leave. Tiles are buttons in semantics, not bare divs: each opens the case viewer, is reachable by keyboard, and announces the case name. Thirty-five media panels across the page is the reference density; a faithful build lands near that count including viewer slides, and every panel carries a visible placeholder caption in 11px uppercase. Hover effects exist only under a hover-capable, fine-pointer media query; touch visitors get no stuck hover state.

## §5 Case viewer

Activating a tile opens a full-screen overlay: scrim black at 75 percent, stage centred, sidebar on one side with client mark placeholder, heading, summary paragraph, services list, and a next-case link with arrow. The introduction block inside the viewer enters with case-introduction-enter, 860ms, cubic-bezier(0.24, 0.12, 0.22, 1), delay 160ms, fill backwards, from opacity 0 and translateY(14px). Detail rows enter with case-detail-enter, 440ms, cubic-bezier(0.2, 0.75, 0.2, 1), per-row delay starting at 100ms and increasing by 55ms, from opacity 0 and translateY(8px). Slides stack vertically inside a scrollable stage; each slide is a placeholder picture with caption. A thumbnail strip of small frames sits below or beside the stage; the focused thumbnail carries a #0b0b0b outline, inactive ones #d3d3d3, and selecting one scrolls the stage to that slide. The close control is a 44px circle filled #c8c8c8 with a dark glyph; it rotates 90 degrees over 360ms with the shared easing cubic-bezier(0.22, 1, 0.36, 1), background shifts over 200ms ease, and scale presses to 0.94 over 140ms. Escape closes, focus returns to the originating tile, and focus is trapped inside while open. Body scroll locks while the viewer is open. On narrow portrait screens the sidebar stacks above the stage and the thumbnail strip becomes a horizontal scroller. Under reduced motion the viewer appears without entrance travel; opacity may crossfade over 120ms or not at all.

## §6 Voices

Ten client voices form a section on paper. Each voice is a short quotation, a person name, a role, and a company, all fictional, beside a small square portrait placeholder in a frame. Frames enter with portrait-pop, 560ms, cubic-bezier(0.22, 0.72, 0.22, 1), fill backwards, from opacity 0, scale 0.86, and translateY(10px) to rest. Rendered capture measured individual delays scattered between 28ms and 262ms rather than a strict staircase; reproduce that organic scatter by assigning each frame a delay from that range in a fixed hand-tuned order, for example 129, 111, 215, 125, 166, 152, 262, 157, 28, and 239 milliseconds. Trigger when the section enters the viewport, once. Two voices include a play control for a spoken testimonial placeholder: pressing it swaps the quote window to a caption panel with two lines of placeholder subtitles and a close control; the panel fades opacity 210ms ease-out with 55ms delay, and closing fades 120ms ease-in with a 170ms ease-in transform settle. No real audio is needed; the control toggles the caption state and updates aria-expanded. A large quotation mark in the display face anchors the section heading. Under reduced motion portraits are simply present and the caption panel swaps instantly.

## §7 Independent products

Three product cards sit in a row on paper, each a #f7f7f7 card with radius 12px, a placeholder media area, a name, two lines of description, and an arrow link. Cards rise on scroll entry with a Web Animations API effect measured in rendered capture: 780ms, cubic-bezier(0.32, 0.04, 0.18, 1), delays 0ms, 55ms, and 110ms across the three cards, from opacity 0 and translateY(26px) to rest. Implement with element.animate and an IntersectionObserver, or the equivalent CSS animation with the same values; the measured values govern either way. Card background and colour shift on hover over 180ms. The whole card is one link with a clear accessible name. No prices, no buy buttons, no stock language; these are studio side projects described editorially. On narrow screens cards stack full width and the stagger still applies.

## §8 Studio footer

The footer returns to a compact studio block: two founder portrait placeholders with names and roles, a short byline, a postal address invented for this build, the contact address hello@kestrelfield.example placed mid-sentence with words after it, a small badge mark 15px square, and a feedback label inviting project enquiries. Footer links use the same underline-grow treatment as the hero, 340ms cubic-bezier(0.3, 0.05, 0.2, 1). The footer sits on paper with a #dfdfdf top hairline, padding 21px, and no newsletter form, no social icon row, and no legal wall of text beyond one copyright line with the fictional studio name and year. Smooth scrolling for in-page anchors may use a lightweight smooth-scroll library or native behaviour; if a library is used, it must disable itself under reduced motion and must never hijack keyboard scrolling.

## §8A Motion Table

| # | Trigger | Element | From to | Duration and delay | Easing | Source | Reduced-motion fallback |
|---|---------|---------|---------|--------------------|--------|--------|-------------------------|
| 1 | Page load, no-preference only | Studio mark on black stage | opacity 0, scale 0.96 to opacity 1, scale 1 | 820ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered, CSS keyframes | Mark present at rest, no entrance |
| 2 | Page load | Percentage label | opacity 0, translateY(6px) to rest | 520ms, delay 520ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered, CSS keyframes | Label static or omitted |
| 3 | Page load | Film frame picture | scale 1.06 to 1, object-position drift | scale 1380ms, position 1200ms | cubic-bezier(0.42, 0.04, 0.2, 1) | CSS measured | Final framing immediately |
| 4 | Scroll into view, once | Signature strokes, six segments | dashoffset full to 0 | 800/420/240/65/510/765ms, delays 110/975/1555/1430/1860/2365ms | cubic-bezier(0.32, 0.12, 0.42, 1) | CDP rendered | Completed signature shown |
| 5 | Hover, fine pointer | Text link underline | background-size 0 to 100 percent, colour shift | 340ms underline, 200ms colour | cubic-bezier(0.3, 0.05, 0.2, 1) | CSS measured | Colour change only, instant |
| 6 | Hover, fine pointer | Case tile veil and arrow | veil opacity 0 to 1; arrow translateX(0 to 4px) | veil 140ms; arrow 220ms, opacity 160ms delay 60ms | ease-out; cubic-bezier(0.4, 0, 0.65, 1) | CSS measured | No veil travel; arrow static |
| 7 | Tile activation | Viewer introduction block | opacity 0, translateY(14px) to rest | 860ms, delay 160ms | cubic-bezier(0.24, 0.12, 0.22, 1) | CSS keyframes | Appears without travel |
| 8 | Tile activation | Viewer detail rows | opacity 0, translateY(8px) to rest | 440ms, delay from 100ms step 55ms | cubic-bezier(0.2, 0.75, 0.2, 1) | CSS keyframes | Rows present immediately |
| 9 | Hover and press | Viewer close control | rotate 0 to 90deg; scale 1 to 0.94 on press | rotate 360ms; background 200ms; scale 140ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured | Background change only |
| 10 | Scroll into view, once | Ten portrait frames | opacity 0, scale 0.86, translateY(10px) to rest | 560ms, delays 28ms to 262ms scattered | cubic-bezier(0.22, 0.72, 0.22, 1) | CDP rendered | Portraits present at rest |
| 11 | Play control toggle | Voice caption panel | opacity 0 to 1 in; reverse out | in 210ms delay 55ms; out 120ms and 170ms | ease-out in, ease-in out | CSS measured | Instant swap |
| 12 | Scroll into view, once | Three product cards | opacity 0, translateY(26px) to rest | 780ms, delays 0, 55, 110ms | cubic-bezier(0.32, 0.04, 0.18, 1) | CDP rendered, WAAPI | Cards present at rest |
| 13 | Hover | Product card surface | background and colour shift | 180ms | ease | CSS measured | Instant change |
| 14 | Anchor navigation | Page scroll | current position to target | library default, about 900ms | ease-out curve | JS library behaviour | Native instant jump |

Trust order applied: CDP rendered values win over CSS-measured values, which win over JS literals. One honest discrepancy: rendered capture reported the CSS keyframe animations with a linear easing label while the stylesheet declares the cubic-bezier curves above through a shared custom property; the stylesheet curves are specified here because they are what the author declared, and the durations and delays agree across both sources. Loader and percentage artefacts from the opening were excluded from the genuine motion count; rows 1, 2, 4, 10, and 12 are the rendered-confirmed core.

## Responsive

At widths up to 585px the case grid collapses to one column, the introduction stacks, voices become a single column with portrait frames at 64px, and product cards stack. Between 600px and 1100px in portrait, the viewer stage widens and the sidebar narrows. Landscape phones up to 900px wide and 500px tall shrink the opening film so the mark and label never collide with the frame. Aspect-ratio queries adjust the stage: at or below 4:5 the viewer becomes a column, between 4:5 and 5:4 the sidebar overlays the stage edge, above 5:4 the side-by-side layout holds. Mobile rendered capture at 390px wide showed no horizontal overflow and a 32px hero heading; reproduce that: no element may exceed the viewport width, thumbnail strips scroll internally, and tap targets stay at least 44px. Body scroll height on desktop measured about 4203px and about 3454px on mobile; a faithful build is in that neighbourhood, not a multiple of it.

## What does not exist

No navigation bar with menu items, no hamburger, no search, no cart, no checkout, no pricing table, no blog index, no newsletter signup, no cookie banner designed into the page, no chat widget, no social feed embed, no awards logos, no client logo wall, no statistics counters, no team grid beyond the two founders in the footer, no contact form, and no map. Do not invent these to fill space. There is no dark-mode toggle; black is the opening stage only, paper is the rest. There are no real client names, real quotations, real portraits, or real film frames anywhere in the build.

## Build

Build as one HTML document with embedded CSS and a small script, or a static-site equivalent that outputs the same single page. Structure: skip link, opening stage section, hero, introduction with signature SVG, case index grid, voices section, products section, studio footer, and one reusable viewer overlay whose content is populated from a data array of the seven fictional cases. Define the palette, radius, gap, gutter, and shared easing as custom properties on the root. Gate entrances behind a no-preference media query and add a reduce block that removes transforms and dash animation. Use IntersectionObserver for signature, portraits, and product cards, firing once. The viewer manages focus trap, Escape, scroll lock, thumbnail selection, and next-case cycling. Placeholder panels are divs with a muted gradient or hatch, a caption, and role img with an aria-label describing the intended artwork. Everything must render acceptably with scripts disabled and with images absent, because there are no images to load.

## Verify

Check the opening on a cold load: black first paint, mark and label entrances at the measured timings, film frame push-in, and immediate resolution on scroll or key press. Open each of the seven cases by mouse and keyboard; confirm entrance timings, thumbnail selection, Escape close, and focus return. Scroll the voices and products into view and confirm the portrait scatter delays and the 0, 55, 110 millisecond card stagger. Toggle reduced motion and confirm no travel, no dash drawing, and no smooth-scroll hijack. Resize through 390px, 585px, 900px, and 1440px widths and confirm no horizontal overflow and the viewer layout switches. Search the finished file for currency symbols, currency codes, and any real-world names; all searches must return nothing. Confirm the contact address appears only mid-sentence. Confirm every media area is a labelled placeholder and the page is fully readable with JavaScript disabled.

Caveats, stated honestly: timings and palette were measured from the served stylesheet, scripts, and a rendered browser capture; the capture navigation timed out waiting for full load while still recording genuine animation events, so late-loading states such as deep viewer interactions were specified from CSS and script evidence rather than rendered confirmation. Easing labels in the capture disagreed with the stylesheet for keyframe animations, as noted in the motion table. Copy, names, and artwork in this specification are fictional replacements, and layout proportions are close measurements, not pixel-identical tracing.
