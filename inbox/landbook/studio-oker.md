---
title: Lastingform Studio — Brand Design from the North
sourceUrl: https://oker.com
siteType: Agency & Studio
author: agot
tags: brand-studio, dark-editorial, video-hero, project-archive, feed
---

# Lastingform Studio — Brand Design from the North

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional northern brand-design studio. You care about restraint: large type, black and white fields, muted grey metadata, full-bleed moving imagery, and a small number of precisely timed transitions. You do not invent decorative effects that the specification does not name.

## Goal

Build one self-contained page that presents the studio in this order: a fixed header over a dark video hero, a facts-and-introduction block, a services list, a dated studio feed presented as a draggable horizontal strip, a selected-work preview grid, and a contact footer. The page must feel like a printed annual report that happens to move: typography carries the hierarchy, imagery carries the colour, and motion is limited to masked headline rises, colour inversions between dark and light sections, caption fades, and a reel lightbox.

## Rules

- Use only fictional names, fictional clients, fictional dates, and labelled placeholder media. Never use a real studio name, a real client name, a real email address, or a real telephone number.
- Every image and video is a placeholder element with a visible label such as "Placeholder — hero reel still" so the page is complete without external assets. If you wire real media later, keep the same boxes, crops, and timings.
- Do not add a cookie banner, a newsletter form, a chat widget, a pricing table, a testimonial carousel, or social-proof logos. None of those exist in this design.
- Do not add currency symbols, prices, funding amounts, or financial figures anywhere, including in feed headlines. Feed items describe work, not money.
- Motion values in section 8A are measured values, not suggestions. Implement them exactly, including delays. Where a row is labelled CSS-measured and untriggered, implement the declaration faithfully but do not claim it was seen running.
- Respect `prefers-reduced-motion: reduce` even though the reference stylesheet ships no reduced-motion block: under that setting, remove transforms and set every transition duration to 1ms. This is an accessibility addition, labelled as such, not a measured behaviour.
- Keep the page usable with JavaScript disabled: headlines must end visible, feed items must be reachable by horizontal scroll, and project titles must be readable without hover.

# Replica Specification

## §1 Palette and type

### Palette

The palette is almost monochrome. Measured colours, in order of frequency in the stylesheet:

- Ink black `#101010` — the dark section background and primary text on light sections. The captured page background computed to rgb(16, 16, 16), which is exactly `#101010`.
- Paper white `#ffffff` (also written `#fff`) — light section background and text on dark sections.
- Mid grey `#a0a0a0` — metadata, dates, captions, and secondary labels on both themes.
- Hairline grey `#dcdcdc` — rules, dividers, and borders on light sections.
- Deep grey `#484848` — secondary text on light sections where `#a0a0a0` would be too weak.
- Pure black `#000000` — the small circular loading dot and video letterboxing only.
- Signal red `#d74435` — a rare accent, used at most twice; reserve it for a single small marker such as the "play reel" arrow or a live-status dot. Do not spread it across buttons.

No gradients are used for section backgrounds. The only translucency is the reel lightbox backdrop at `rgba(255,255,255,0.95)` and project overlays that fade from opacity 0. Theme inversion is binary: a section is either ink-on-paper or paper-on-ink, and the body background cross-fades between the two as the reader scrolls (see 8A row 3).

### Type

Two weights of one grotesque sans carry everything: a light weight for display and body, a regular weight for interface text. In the reference these are self-hosted webfonts; in your build use a free grotesque with a true light weight (for example Inter with weight 300 and 400, or "Helvetica Now" equivalents) and set the stack as `"Grotesque Light", "Helvetica Neue", Arial, sans-serif` for display and `"Grotesque Regular", "Helvetica Neue", Arial, sans-serif` for interface text. Do not use a serif anywhere except the browser default fallback, which should never be visible.

Measured type scale, from the stylesheet (root size 16px):

- Display headline: 5rem (80px) on desktop, confirmed by capture at 80px for the two hero headline lines; 2rem at small widths. Line-height tight, around 1.0 to 1.05, letter-spacing slightly negative.
- Section title: 2rem (32px), confirmed by capture for the header wordmark line at 32px on desktop and 28px in the 390px mobile pass.
- Introduction paragraph: 1.5rem (24px), light weight, generous line-height near 1.35.
- Body and project titles: 1rem (16px).
- Metadata, dates, and captions: 0.875rem (14px), mid grey `#a0a0a0`.
- Occasional oversized numerals or words at 10rem (160px) appear in project or feed artwork placeholders only, never as interface text.

Headlines are sentence case, not uppercase. Navigation and metadata are also sentence case. The only uppercase allowed is inside placeholder labels if you choose that style; keep it consistent.

## §2 Page structure and header

The document is one long page, roughly 7,232px tall at a 1920 by 1000 viewport in capture, and 6,367px tall at 390 by 844. Structure it as:

1. Fixed header.
2. Hero video block with masked headline.
3. Introduction facts and text.
4. Services list.
5. Feed preview strip.
6. Selected-work preview.
7. Footer with contact block.

The header is fixed to the top, full width, transparent over the hero, and contains three zones: the studio wordmark on the left ("Lastingform" as fictional wordmark text, not an image), a centre or right navigation with four items — Work, Feed, Studio, Contact — and a small established-date note such as "Est. 2018" in 14px mid grey. Navigation items are plain text links, 16px, paper white over the dark hero. There is no hamburger button in the desktop design; at mobile widths the four items shrink and stay on one line or wrap to two lines under the wordmark. Do not invent a slide-in menu.

A sticky variant of the header exists in the stylesheet: when the reader scrolls past the hero, the header gains a solid background and may translate. Its transition is measured in CSS (background-color and transform, 300ms each) but was not triggered during capture, so implement it as labelled in 8A row 10 and keep the movement subtle: background from transparent to `#101010` on dark sections or `#ffffff` on light sections, no drop shadow, no height change.

The header wordmark and the hero headline are separate elements. The wordmark stays small and constant; the hero headline is the large masked text described next.

## §3 Hero video block and masked headline

The hero is a full-viewport dark block (`#101010`) containing a muted, looping, autoplaying background video placeholder that fills the frame with `object-fit: cover`. In the reference, fifteen video elements exist across the page, most of them lazy-loaded project and feed clips; the hero clip is the first. In your build, use one labelled placeholder box for the hero reel with a poster frame, `autoplay muted loop playsinline` attributes if you attach a real file, and a visible caption label "Placeholder — studio reel, muted loop". A "Play full reel" text link with a right-arrow glyph sits over the lower part of the hero; activating it opens the lightbox in section 7.

The hero headline is two lines, for example "Forms that" and "outlast trends." Each line sits inside an overflow-hidden mask. Before animation, each line is translated down by 100 percent of its own height and set to opacity 0; capture confirmed an initial transform equivalent to translateY(90px) on 80px type with opacity 0. On load, each line rises to translateY(0) and opacity 1 using the timing in 8A row 1: transform 600ms with a 100ms delay, opacity 600ms with a 200ms delay, both on cubic-bezier(0.77, 0, 0.18, 1). The two lines run together, not staggered against each other beyond those shared delays. After the rise, the headline is static; it does not parallax, shrink, or follow the cursor.

Below or beside the headline, a short line states the practice in one sentence, for example: "A brand and design studio in a northern coastal city, working with emerging and established companies." Keep it under twenty words, 24px light weight, paper white at full opacity once revealed.

The hero video itself fades in: the video element starts at opacity 0 and transitions to opacity 1 over 350ms ease-in when its source is ready (8A row 2, captured once). Do not fade the whole hero section; only the video layer fades, so the black background and headline are present from the first frame.

## §4 Introduction facts, text, and services

Directly after the hero, an introduction block pairs a facts column with a text column. The facts column is a definition-style list with small grey labels and larger values, using fictional data:

- Established — 2018
- Location — a northern coastal city (write a fictional city name, never a real one)
- Team — 11 people
- Clients — 66 engagements

Values are 32px light weight; labels are 14px mid grey `#a0a0a0`. Hairline rules `#dcdcdc` separate rows on light background, or `#484848` on dark background, depending on which theme this section uses. In the reference the page begins dark and inverts as the reader scrolls; place this block on paper white so the first inversion happens here, and let the body background cross-fade per 8A row 3.

The text column holds one paragraph at 24px, three to four lines, for example: "Lastingform is a design studio working with emerging and established companies to deliver brand experiences that hold up over time. The approach is as strategic as it is visual: research first, form second, decoration never." Follow it with two short manifesto lines at 32px, each on its own line, for example "Creating forms that last." and "Echoing the heart of the business." These lines are static text; no reveal animation was measured for them, so do not add one beyond the section theme fade.

The services list follows, headed "Services" at 32px. Five rows, each a single line at 24px with a hairline rule above: Brand strategy; Brand design; Digital experiences; Motion design; Spatial design. Rows are not links and do not expand. A collapsible points block exists in the stylesheet for project pages (max-height and padding transition, 300ms) but not on this homepage; it is listed in 8A row 11 as CSS-measured and untriggered, and you should not build an accordion here.

## §5 Feed preview strip

The feed section is headed "Feed" at 32px with a subline "Updates from the studio" in 14px mid grey, and a "Full feed" text link aligned to the right of the heading row. Below, a horizontal strip of feed cards scrolls or drags sideways. In the reference this strip is a slider component with duplicated slides for looping; in your build, implement a native horizontal scroll container with scroll-snap, or a drag-to-scroll strip, and do not duplicate cards in the accessibility tree. If you duplicate visually for a loop effect, mark duplicates `aria-hidden="true"`.

Each card contains: a 16:9 image or muted video placeholder with a label, a title at 16px, a date at 14px mid grey in day.month — year format with fictional dates, and a one- or two-sentence description at 16px. Write eight fictional items, for example:

1. "Identity film for a harbour logistics group" — a short brand film about coordinated fleets and calm interfaces.
2. "Strategy and visual identity for a fleet-software team" — naming, identity, and a design system for autonomous operations.
3. "Website launched for a preventive-health platform" — editorial layout, calm colour, and accessible booking flows.
4. "Studio partner to lead a national design jury" — a note on judging criteria and craft standards.
5. "Naming and identity for a materials maker" — durable polymers, plain language, and a resilient wordmark.
6. "Home-energy startup profiled in the press" — a simpler, smarter system for household energy.
7. "Interview on ways into practice" — a conversation about research-led brand work.
8. "Brand evolution film, second chapter" — how a vehicle marque grew from launch to maturity.

Card media behaviour: the figure children transition opacity over 200ms, and the caption starts at opacity 0 and fades in over 200ms (8A rows 6 and 7; the caption fade was captured, the figure fade is CSS-measured). On hover or keyboard focus within a card, the caption becomes fully opaque and the media may dim slightly; on touch devices, captions are always visible because hover does not exist. Keep the 200ms duration and the default ease; capture reported the caption transition easing as `ease`, matching the stylesheet, which declares no timing function for it.

Dates and titles must not mention money, funding rounds with amounts, or real publications by name. "Profiled in the press" is enough; do not name a magazine.

## §6 Selected-work preview

The work section is headed "Work" at 32px with a subline such as "Browse selected projects" and a "View all" link. Below is a grid of six project previews. Each preview is a large image or muted looping video placeholder (labelled), with an info block beneath or overlaid: project name at 16px, a one-line descriptor, and a comma-separated list of disciplines at 14px mid grey. Use fictional projects, for example:

1. "Amberline" — A brand powered by simplicity. Digital design, packaging design, visual identity.
2. "Stridewell" — A smarter, safer way to move. Brand strategy, digital design, exhibition design, naming, visual identity.
3. "Punchline Burgers" — Burgers with a side of slapstick. Art direction, brand design, brand platform, brand strategy, web design.
4. "Atlas Book" — Reflections on innovation and technology. Art direction, concept development, visual language.
5. "Northstore Robotics" — High-performance robots and storage systems. Brand design, digital design, motion design.
6. "Tailor Type" — A bespoke typeface for tailored creations. Art direction, brand design, brand platform, digital design, type design.

Hover behaviour is colour and opacity only. The info text and its links transition colour over 300ms on cubic-bezier(0.645, 0.045, 0.355, 1); the info block transitions opacity over the same 300ms curve; an overlay layer above the media starts at opacity 0 and fades in over 300ms on the same curve; a lazy video layer inside the media also fades opacity over 300ms on the same curve (8A rows 4, 5, 8, and 9). In capture, the colour transitions fired in groups of six as sections inverted theme — six project titles, six descriptors, six links — confirming the 300ms curve in the rendered page. Implement hover as: overlay to opacity 1 (a translucent ink or paper wash depending on theme), descriptor from mid grey to full ink or paper, title colour unchanged in hue but full strength. Do not scale the image, do not lift the card, and do not add shadows; none of that was measured.

A full-screen project background overlay also exists in the stylesheet (fixed, full viewport height, opacity 0, 300ms fade on the same curve) for hover previews on archive pages. It is CSS-measured and untriggered on this homepage (8A row 12). You may implement it as an optional enhancement behind the grid, but the page must be complete without it.

End the section with a centred "See all work" text link. It is a plain link, not a filled button.

## §7 Reel lightbox and footer

Activating "Play full reel" opens a lightbox: a fixed full-screen layer with background `rgba(255,255,255,0.95)`, centred content at 16:9 aspect ratio, maximum width `calc(100vw - 2rem)` and maximum height `calc(100vh - 2rem)`, nominal width 1280px. The backdrop fades opacity over 300ms ease-out; the content starts at opacity 0 and translateY(-20px) and transitions transform and opacity over 300ms ease-out; the video inside fades opacity over 300ms ease-out (8A rows 13, 14, and 15). All three are CSS-measured and untriggered during capture because the capture did not click the reel link; implement them exactly and label them as such in your code comments. The cursor is hidden over the lightbox in the reference (`cursor: none`) with a custom text cursor elsewhere on video blocks; for accessibility, keep a visible close button labelled "Close reel", support the Escape key, trap focus while open, and return focus to the play link on close. A small circular loading dot (12px, `#000000`) pulses in the lightbox while the video loads; this is a loader artefact, excluded from genuine motion counts, and you may replace it with a simple "Loading reel" text.

Video blocks elsewhere on the page have a custom cursor label that follows the pointer: fixed position, centred with translate(-50%, -50%), paper-white 16px text, opacity 0, fading in over 200ms ease-out on hover (8A row 16, CSS-measured, untriggered). Implement it only on devices with a fine pointer, never hide the native cursor outside the lightbox, and ensure the label never blocks clicks (`pointer-events: none`).

The footer is a contact block on ink black or paper white, inverting with the final section theme. It contains: a "Reach out" heading at 32px; a fictional email address written as hello at lastingform dot example in prose, or as a mailto link to hello@lastingform.example placed mid-sentence so the address is never sentence-final; social links labelled Facebook, Instagram, and LinkedIn as plain text; and a copyright line with fictional years, for example "© Lastingform Studio 2018–2026". Do not include a telephone number. Do not include a street address. The footer has no form.

## §8A Motion Table

Capture honesty: the standard load-wait capture timed out at 60 seconds because lazy video kept the load event open. A domcontentloaded variant and a hover-interact variant then ran to completion. The domcontentloaded run recorded 47 animation events; 15 were the circular loader dot (`animloader`, 1000ms, infinite) and are excluded as a loader artefact, leaving 32 genuine events. The interact run recorded 45 events with the same 15 loader events excluded, leaving 30 genuine events, and added no new transition types. Rows below therefore mix CDP-captured rows with CSS-measured rows that capture never triggered; each row says which. Trust order is CDP rendered values first, then CSS declarations, then JavaScript literals. One rendered-versus-declared difference was found: the loader keyframes declare ease-in in CSS but CDP reported linear; since the loader is excluded, this affects no row. No JavaScript motion library drives these transitions: the bundle contains a slider, a video player integration, and IntersectionObserver usage (6 references) plus requestAnimationFrame (4 references), but no tween library, no stagger literals, and no spring values. Reveal triggers are class changes observed by IntersectionObserver; timings live in CSS.

| # | Element and trigger | Property, from → to | Duration, delay, easing | Source |
|---|---|---|---|---|
| 1 | Hero headline lines, on load, class added | transform translateY(100%) → translateY(0); opacity 0 → 1 | transform 600ms, delay 100ms; opacity 600ms, delay 200ms; cubic-bezier(0.77, 0, 0.18, 1) | CDP captured, 2 lines each property |
| 2 | Hero video layer, when source ready, show class | opacity 0 → 1 | 350ms, delay 0ms, ease-in | CDP captured once; CSS agrees |
| 3 | Body background, on section theme inversion during scroll | background-color #101010 ↔ #ffffff | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CDP captured once |
| 4 | Project info title, descriptor, and link colour, on theme inversion and hover | color mid grey → full ink or paper | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CDP captured, groups of 6 |
| 5 | Project info block, hover | opacity, resting → hover value | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered |
| 6 | Feed card figure children, hover or focus | opacity, resting → hover value | 200ms, delay 0ms, ease (no timing function declared) | CSS-measured, untriggered |
| 7 | Feed card caption, hover, focus, or scroll into view | opacity 0 → 1 | 200ms, delay 0ms, ease | CDP captured twice; CSS agrees |
| 8 | Project media overlay, hover | opacity 0 → 1 | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered |
| 9 | Project lazy video layer, when clip ready | opacity 0 → 1 | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered |
| 10 | Sticky header, on scroll past hero | background-color transparent → solid; transform resting → shifted | 300ms each, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered |
| 11 | Project points block, expand on project pages (not built here) | max-height 0 → open; padding resting → open | 300ms each, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered, absent from homepage flow |
| 12 | Full-screen project background overlay, archive hover (optional) | opacity 0 → 1 | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered |
| 13 | Reel lightbox backdrop, on open and close | opacity 0 ↔ 1 | 300ms, delay 0ms, ease-out | CSS-measured, untriggered (no click in capture) |
| 14 | Reel lightbox content, on open | transform translateY(-20px) → translateY(0); opacity 0 → 1 | 300ms each, delay 0ms, ease-out | CSS-measured, untriggered |
| 15 | Reel lightbox video, when ready | opacity 0 → 1 | 300ms, delay 0ms, ease-out | CSS-measured, untriggered |
| 16 | Video custom cursor label, pointer over video block | opacity 0 → 1, position follows pointer | 200ms, delay 0ms, ease-out | CSS-measured, untriggered |
| 17 | Project filter link colour, archive pages, theme inversion | color resting → inverted | 300ms, delay 0ms, cubic-bezier(0.645, 0.045, 0.355, 1) | CSS-measured, untriggered, selector absent from homepage |

Excluded from the table and from genuine counts: the 12px circular loader dot animation (1000ms, infinite, declared ease-in, rendered linear in CDP), which is a loading artefact. Also excluded: any video playback itself, which is media, not interface motion. There are no keyframe animations in the design besides that loader, no infinite ambient motion, no marquee, and no scroll-linked transform. If your implementation needs a free alternative to any library, use none: plain CSS transitions plus IntersectionObserver cover every row, and a native scroll-snap strip replaces the slider component.

Scroll behaviour summary: native scrolling, no smooth-scroll hijacking, no pinned sections. IntersectionObserver adds reveal classes; theme inversion is driven by which section occupies the viewport. Nothing is scrubbed to scroll position.

## Responsive

Measured breakpoints in the stylesheet cluster at 1680px, 1424px, 1040px, and 752px, with the 1040px and 752px queries doing most of the work. Implement:

- Above 1424px: content max width with generous side padding (at least 2rem), hero headline 80px, work grid two or three columns depending on media aspect, feed cards about one third of the viewport width.
- 1040px and below: hero headline steps down toward 56px, introduction facts and text stack or narrow, work grid two columns, navigation stays inline but smaller.
- 752px and below: single column throughout, hero headline 32px to 40px, section titles 28px (capture confirmed a 28px heading size at 390px width), feed cards about 85 percent of viewport width so the next card peeks, captions always visible, custom cursor disabled, lightbox content full width minus 2rem.
- At 390 by 844, capture showed no horizontal overflow (scroll width equalled inner width) and a page height of 6,367px. Your build must also have zero horizontal overflow at 390px; the feed strip scrolls internally and must not widen the page.

Touch targets for navigation and feed links must be at least 44px tall on mobile even though the text is 16px; use padding, not larger type.

## What does not exist

- No cookie or consent banner, and no consent controls of any kind.
- No newsletter signup, contact form, booking flow, or chat widget.
- No pricing, packages, rates, or currency figures.
- No testimonials, client logo wall, awards badges, or star ratings.
- No blog index, search box, filter bar, or pagination on this page; the feed strip and work grid are previews with plain links onward.
- No hamburger menu, slide-in drawer, or mega menu.
- No dark-mode toggle; theme inversion is scroll-driven and automatic.
- No parallax, marquee, ticker, countdown, or ambient looping interface animation.
- No telephone number, street address, or map.

## Build

Build a single self-contained HTML file with embedded CSS and a small embedded script, or a small component project that compiles to one page. Requirements:

- Semantic landmarks: header, nav, main, section elements with headings, footer. One h1 only (the hero headline or the wordmark, not both; make the hero headline the h1 and the wordmark a plain link).
- Placeholder media as labelled boxes with fixed aspect ratios (16:9 for feed and reel, project media 4:3 or 16:10 consistently), background `#dcdcdc` on light sections and `#484848` on dark sections, label text 14px mid grey centred. Alt text for any real image you later add must describe the fictional project, never a real client.
- IntersectionObserver with a threshold near 0.2 adds reveal and theme classes; without JavaScript, content is visible by default, so apply initial hidden states from script or a `js` class on the root element only.
- Feed strip: overflow-x auto, scroll-snap-type x mandatory, cards scroll-snap-align start, scrollbar hidden visually but keyboard scrollable, drag-to-scroll optional and never required.
- Lightbox: dialog element or equivalent with focus trap, Escape to close, labelled close button, backdrop click to close.
- Fonts: system grotesque stack or one self-hosted free grotesque in light and regular weights; no more than two weights, `font-display: swap`.
- No external requests are required for the page to look complete. If you add analytics or a video host, they must not block first paint or the headline rise.

## Verify

Check each item and fix failures before calling the page done:

1. At 1920 by 1000, the hero headline lines start masked below their masks and rise with transform 600ms delay 100ms and opacity 600ms delay 200ms on cubic-bezier(0.77, 0, 0.18, 1); measure with browser animation inspection, not by eye.
2. The hero video placeholder fades in over 350ms ease-in, and the black hero background is present before the fade.
3. Scrolling from hero to introduction cross-fades the body background over 300ms on cubic-bezier(0.645, 0.045, 0.355, 1), and project text colours transition on the same curve.
4. Feed captions fade over 200ms; project overlays and info fade over 300ms on the measured curve; no element scales, lifts, or gains a shadow on hover.
5. The reel lightbox backdrop, content, and video each transition over 300ms ease-out, content rising from translateY(-20px); Escape closes it and focus returns to the play link.
6. At 390 by 844 there is no horizontal page overflow, headings are near 28px, captions are visible without hover, and navigation targets are at least 44px tall.
7. With JavaScript disabled, all text is visible, the feed strip scrolls, and project titles are readable.
8. With reduced motion enabled, transforms are removed and transitions complete within 1ms.
9. Search the finished file for real names, currency symbols, telephone patterns, and unlabelled placeholder media; all searches must return nothing.
10. Confirm the palette hex values `#101010`, `#ffffff`, `#a0a0a0`, `#dcdcdc`, `#484848`, and `#d74435` are the only colours used, apart from the lightbox backdrop translucency.
