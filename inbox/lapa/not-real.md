---
title: Fableframe — Independent Design-Driven Creative House
sourceUrl: https://notreal.tv/
siteType: Agency & Studio
author: agot
tags: creative studio, motion design, video portfolio, editorial serif, work grid
---

# Fableframe — Independent Design-Driven Creative House

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page portfolio site for Fableframe, a fictional independent, design-driven creative house that combines craft, storytelling and technology for global brands. Work from this specification alone. Every brand, project, client name, person and line of copy below is invented; use it verbatim where given and invent nothing that contradicts it. All imagery and video are labelled placeholders — never fetch, hotlink or imitate real media.

## Goal

Ship one self-contained page that feels like a moving-image gallery: a quiet black-and-white editorial frame, a large serif statement, and a dense grid of autoplaying muted video tiles whose titles repeat in a slow horizontal marquee. The page must read as confident and sparse at rest, and come alive only through the measured motion in the motion table. A visitor should understand in five seconds that this is a studio selling motion craft, see nine pieces of work without clicking, and reach the footer social links without hunting.

## Rules

1. One page, no routing, no backend, no forms that submit anywhere. Navigation links are in-page anchors or dead links styled as real.
2. Fictional everything: the studio is Fableframe, clients are invented (for example Harborlight Bank, Petal and Post, Northwind Devices), and no real company, product or person is named anywhere.
3. Video tiles are placeholders: a labelled poster panel with a play glyph and a caption such as "Placeholder loop — harbour campaign film". If you wire real placeholder video files, they must be muted, looping, inline and decorative, with a poster fallback and a pause under reduced motion.
4. Motion values are exact. Durations, delays and easings in the motion table are measured values, not suggestions; do not round them into a house style.
5. No currency symbols and no prices anywhere; this is a portfolio, not a shop.
6. Contact email, if shown, uses a reserved example domain and never ends a sentence, for example "write to studio@fableframe.example for new business".
7. Accessibility: visible focus rings, alt text on every placeholder, keyboard-operable navigation, and a reduced-motion mode that stills every loop and marquee while keeping all content readable.
8. Performance: lazy-load below-fold tiles, reserve aspect-ratio boxes so nothing shifts, and keep the first screen usable before any video arrives.

# Replica Specification

## §1 Palette and type

Measured palette, use these hex values exactly:

- Ink black `#000000` — primary text, header marks, footer ground accents. This is the dominant colour of the frame.
- Paper white `#FFFFFF` — page ground and tile caption ground.
- Soft grey `#999999` — secondary captions, discipline tags, hairlines at low emphasis.
- Hairline grey `#E6E6E6` — dividers between work rows and footer rules.
- Mid grey `#BBBBBB` — disabled and resting icon states.
- Charcoal `#212121` — near-black panel ground behind selected tiles.
- Mist `#F5F5F5` and `#F2F2F2` — alternating section wash behind the news strip.
- Signal yellow `#FFD300` with its lighter partner `#FFE152` — the single accent, reserved for the "New" and "Fresh" badges and hover underlines. Use it sparingly; one accent moment per screen.
- Deep blue `#0654C4` appears only inside placeholder artwork direction, never in chrome.

Typography is a two-family editorial pairing. Display serif: a high-contrast old-style serif in the spirit of the measured stack, set tight with slight negative tracking, used for the opening statement, project titles and the giant footer wordmark. Grotesque sans: a neutral neo-grotesque for navigation, captions, discipline tags and badges, uppercase with wide tracking at small sizes. Fallback stacks: serif `Georgia, "Times New Roman", serif`; sans `-apple-system, "Helvetica Neue", Arial, sans-serif`. Opening statement: clamp between 34px and 64px, line-height 1.08. Project titles: 28px to 44px serif. Captions and tags: 12px to 13px sans, letter-spacing 0.08em, uppercase for tags. Navigation: 14px sans. Footer wordmark: clamp between 72px and 180px serif, cropped by the viewport edge if needed.

Layout constants: page gutter 24px on mobile, 48px from 768px, 72px from 1200px. Content max width none — the grid bleeds to the gutters. Work grid gap 16px mobile, 24px desktop. Tile aspect ratio 16 by 10. Hairlines are 1px in `#E6E6E6`.

## §2 Header

Fixed top bar, transparent over the opening statement, gaining a white ground and hairline once scrolled past 40px. Left: the wordmark "Fableframe" in serif, 22px, with a small registered-style superscript circle drawn as text. Right: four links — Work, About, Jobs, Contact — 14px sans, 32px apart, each with a 2px yellow underline that scales in from the left on hover. On mobile the links collapse behind a plain "Menu" text button that opens a full-screen white overlay with the four links stacked in 40px serif, staggered in. The header never hides on scroll; it is the only chrome.

## §3 Opening statement

Full-viewport-height opening, white ground, statement anchored lower-left with generous empty space above. Copy, exactly: "Fableframe is an independent design-driven creative house that combines craft, storytelling and technology to create work for global brands." Set in the display serif, with the words "design-driven" and "storytelling" italicised. A small sans kicker above reads "Independent creative house — est. 2016". A scroll cue at bottom-right: the word "Scroll" with a thin vertical line that grows and shrinks. No hero image; the typography is the hero. Words reveal line by line on load with a masked rise.

## §4 Work grid

The core of the page: nine project tiles in a two-column desktop grid (one column under 768px), alternating wide and offset placement so the rhythm feels editorial rather than mechanical — every third tile spans both columns. Each tile contains, top to bottom: a 16-by-10 placeholder video panel with a centred play glyph and a small duration label; the project title in serif, for example "Harborlight Bank. Payments — Commerce Campaign"; a discipline line in grey sans lowercase with slashes, for example "cgi / live action / campaign"; and, on two tiles only, a yellow pill badge reading "New" or "Fresh" rotated minus four degrees at the panel corner.

Invented project list, in order: (1) The Lantern Club. Emotion Meets Design — Visual and Motion Toolkit, cgi / art direction / system, badge New. (2) Northwind Devices. Teams — Connecting Communities, branding / motion graphics / system. (3) Petal and Post. — Summer Campaign, cgi / motion graphics / campaign. (4) Harborlight Bank. Payments — Commerce Campaign, cgi / live action / campaign, badge Fresh. (5) Northwind Suite — Brand Refresh, branding / motion graphics / system. (6) Brightpath Health. Care Powered, Human Driven — Brand and Product Film, cgi / motion graphics / art direction. (7) Vista Screens. More of Everything — Demo Film, cgi / art direction / branding. (8) Maison Aurel. Whisper Me a Secret — Teaser Film, cgi / art direction / animation, badge Fresh. (9) Orbit Groups. Developer Communities — Branding and Motion Toolkit, illustration / art direction / animation.

Hovering a tile scales its placeholder artwork slowly, lifts the title colour from black to charcoal, and slides an arrow glyph in from the left of the discipline line. Tiles reveal on scroll with a fade and short rise, staggered within each row. Clicking a tile does nothing but a brief press scale; there are no case-study pages.

## §5 Marquee strip

Between the work grid and the footer, a full-bleed black strip, 72px tall, carrying one repeated sentence in white serif italic: "Check out our latest news on the studio journal" followed by an arrow and the invented handle "@fableframe.studio". The strip is the page's signature motion: the inner track translates horizontally in a seamless linear loop, measured at 21000ms per cycle in the rendered capture, easing linear, infinite. Duplicate the content at least three times so the loop never shows a seam, and pause it on hover and under reduced motion. This strip is a link-shaped decoration; clicking it may scroll to the footer.

## §6 News and social row

Below the marquee, a mist-grey wash section with three columns: a short paragraph about the studio journal, a list of four social links (Instagram, Vimeo, Behance, LinkedIn as plain text links with arrow glyphs — names of platforms are fine, handles are invented), and a "Back to top" control with an upward arrow that smooth-scrolls to the opening. Keep it quiet; no cards, no thumbnails.

## §7 Footer

Black ground, white text. Top row: small sans columns — Sitemap (Work, About, Jobs, Contact), Social (the four platform names), and a contact line using the example-domain email mid-sentence. Bottom: the giant serif wordmark "Fableframe" cropped at the baseline, a copyright line reading "2026 Fableframe" with a superscript circle, and two city labels, "BA — MAD" style invented pair "LIS — BER", in letterspaced sans. Hairline dividers in a dark grey. The footer wordmark slides up into place once when it first enters the viewport.

## §8A Motion Table

Source labels: CDP means rendered capture of the reference page (highest trust), CSS means measured in served stylesheets, JS means measured in served scripts. Untriggered states are labelled CSS-measured or JS-measured and must be built as specified even though capture did not fire them.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, always running | Marquee track, transform translateX | -12.5% → -41.6% of track width, seamless loop | 21000ms, delay 0ms, infinite | linear | Independent of scroll; pauses on hover | CSS keyframes; free alternative: none needed, pure CSS | Track static, first copy fully readable | CDP |
| 2 | Page load | Opening statement lines, opacity + translateY | opacity 0, y 24px → opacity 1, y 0 | 800ms, stagger 90ms per line | ease-in-out | Plays once at top | GSAP; free alternative: IntersectionObserver plus CSS transitions | Lines appear instantly | CSS-measured |
| 3 | Scroll into view | Work tiles, opacity + translateY | opacity 0, y 32px → opacity 1, y 0 | 600ms, stagger 80ms within row | ease-in-out | Trigger at 15% visibility, once | GSAP ScrollTrigger; free alternative: IntersectionObserver | Tiles visible immediately | CSS-measured |
| 4 | Hover | Tile artwork, transform scale | scale 1 → scale 1.04 | 1100ms in, 1100ms out | ease | None | CSS transition; free alternative: none needed | No scale | CSS-measured |
| 5 | Hover | Tile title colour and arrow | black → charcoal, arrow x -8px opacity 0 → x 0 opacity 1 | 300ms | ease | None | CSS transition | Instant colour change only | CSS-measured |
| 6 | Hover | Nav link underline, scaleX | 0 → 1, origin left | 200ms | linear | None | CSS transition | Underline appears instantly | CSS-measured |
| 7 | Scroll past 40px | Header ground and hairline | transparent → white with 1px hairline | 300ms | ease | Tied to scroll position threshold | CSS class toggle; free alternative: scroll listener | Instant swap | CSS-measured |
| 8 | Click Menu (mobile) | Overlay links, opacity + translateY | opacity 0, y 16px → opacity 1, y 0 | 400ms, stagger 60ms | ease-in-out | Locks body scroll while open | CSS transitions; free alternative: none needed | Overlay appears instantly | CSS-measured |
| 9 | Always running | Scroll cue line, scaleY | 0.2 → 1 → 0.2 loop | 1800ms, infinite | ease-in-out | Fades out after first scroll | CSS keyframes | Static line | CSS-measured |
| 10 | Hover | Badge pill, rotate | -4deg → 2deg | 350ms | ease-out | None | CSS transition | No rotation | CSS-measured |
| 11 | Scroll into view | Footer wordmark, translateY | y 40% → y 0, cropped at baseline | 1000ms, delay 200ms | ease-in-out | Once, at 30% visibility | GSAP ScrollTrigger; free alternative: IntersectionObserver | Wordmark in place | CSS-measured |
| 12 | Click Back to top | Window scroll position | current → 0 | 900ms | ease-in-out | Smooth scroll | Native smooth scrolling; free alternative: none needed | Instant jump | JS-measured |
| 13 | Tile in view | Placeholder loop playback | paused poster → playing muted loop | Crossfade 500ms | ease-in-out | Plays only while at least half visible | Native video element; free alternative: animated CSS gradient placeholder | Poster only, never plays | JS-measured |
| 14 | Always running | Cover artwork slow zoom on wide tiles | scale 1 → scale 1.24 → scale 1 | 50000ms, infinite alternate | linear | Independent | CSS keyframes | Static artwork | CSS-measured |

Timing census behind the table, for calibration: served CSS carries 168 transition declarations dominated by 200ms linear, 300ms ease and 400ms ease-in-out, plus 12 animation declarations including the 18000ms and 21000ms marquee loops and the 50000ms cover zoom. Served JS references a scroll-triggered animation library heavily, which is why reveals are specified as scroll-triggered even where capture only confirmed the marquee. The single rendered-capture event was the 21000ms linear marquee; treat every other row as measured-but-untriggered and build it anyway.

## Responsive

Breakpoints measured in served CSS cluster at 544px, 768px, 992px and 1200px; build to those. Under 544px: single-column grid, statement 34px, gutters 24px, marquee text 18px. 544px to 767px: still one column but tiles gain side margins and titles step to 32px. 768px to 991px: two-column grid, header links visible, statement 48px. 992px and up: offset editorial rhythm, wide tiles span both columns, statement 64px. 1200px and up: gutters 72px, footer wordmark at full 180px. The marquee strip stays 72px tall at every width; its loop duration does not change. Touch devices get no hover scale; tiles reveal on scroll only. Nothing may overflow horizontally at 390px wide — the cropped footer wordmark is the single deliberate exception and must be clipped by its container, not the page.

## What does not exist

No case-study pages, no client logos wall, no testimonials, no pricing, no services accordion, no team grid, no blog index, no search, no cookie banner of your own design (if a consent tool is required by the host, it is out of scope), no chat widget, no newsletter form, no language switcher, no dark-mode toggle. Do not invent an About page; the About link is decorative. There is no hero video and no preloader beyond a plain white first paint.

## Build

Semantic HTML with header, main, section and footer landmarks; one stylesheet; one small script for header state, menu overlay, reveal observer, marquee duplication and back-to-top. Use CSS custom properties for the palette. Placeholder artwork: layered CSS gradients in charcoal, mist and yellow with a centred play glyph and a caption label, so the page is complete with zero external assets. If a framework is preferred, a single static page in any framework is acceptable provided the output is one page with identical structure and motion values. Fonts: system stacks as specified, or a licensed serif and grotesque of similar character self-hosted; never hotlink a font from the reference site.

## Verify

Check, in order: the marquee loops seamlessly at 21000ms linear with no seam and pauses on hover; statement lines rise once on load; tiles reveal staggered on scroll and never re-hide; hover scale is 1100ms and does not shift layout; header gains its white ground after 40px; mobile menu opens, staggers and locks scroll; footer wordmark crops cleanly; at 390px wide there is no horizontal scrollbar; with reduced motion emulated, marquee, zoom, scroll cue and loops are all still and every word remains readable; keyboard tab order reaches nav, tiles and footer links with visible focus; no real brand, person, price or currency symbol appears anywhere; the only email uses the example domain mid-sentence.

## Implementation notes

Spacing rhythm: sections separate by hairlines, never by coloured bands, except the black marquee strip and the mist news wash. The work grid is the only dense area; everywhere else, whitespace does the talking. Keep tile captions left-aligned to the panel edge, discipline lines in lowercase grey with spaces around the slashes, and badges overlapping the panel corner by 12px. The opening statement must not be centred; its lower-left anchor and the empty upper field are the composition. If the statement wraps to more than four lines at desktop width, reduce the size within the clamp rather than widening the measure beyond 18 words per line.

Placeholder artwork direction per tile, so the grid feels varied without real media: alternate charcoal panels with a single yellow disc, mist panels with oversized serif initials of the fictional client, and black panels with thin concentric rings. Each panel carries its caption label in small sans at the lower-left and the play glyph centred in a 56px white circle at 90% opacity. Duration labels sit lower-right, for example "01:12". Never use stock photography, never use a real logo, never render a recognisable face.

State details: the Menu button label swaps to Close while the overlay is open and returns focus to the button on close. The header wordmark is a link to the top. Tile press feedback is a 150ms scale to 0.99. The back-to-top control is a real button. Social links open nothing; they are decorative anchors with invented handles shown only in the marquee. Selection colour is signal yellow with black text. Scrollbar styling is left native.

Content guardrails for whoever extends the page later: new projects follow the same invented-client pattern, badges stay limited to two per page, and the marquee sentence changes only with the journal handle. If a real video file is ever supplied for a tile, it inherits the muted, looping, inline, poster-first and reduced-motion rules from the Rules section without exception.
