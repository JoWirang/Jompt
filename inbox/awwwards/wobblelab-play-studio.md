---
title: Wobblelab Play Studio
sourceUrl: https://www.formandfun.co
siteType: Agency & Studio
author: tole
tags: creative-technology, portfolio, motion, ar-vr, marquee
---

# Wobblelab Play Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page creative-technology studio homepage as a faithful, self-contained replica. You care about oversized fluid typography, quiet off-white surfaces, rounded media cards, playful hover states, and motion that is measured rather than decorative guesswork. Every photograph, moving image, logo, and wordmark in this specification is a labelled placeholder box; you never fetch, hotlink, or imitate real client artwork.

## Goal

Build one long scrolling homepage for the fictional Wobblelab Play Studio, an interactive-experiences studio that blends design, technology, and storytelling. The page must read, top to bottom, as: a slim fixed navigation bar; a full-viewport animated wordmark stage; a wide rounded showreel panel; a large studio statement whose words darken as the reader scrolls; a selected-work area introduced by a discipline ticker and a draggable row of four project cards; a repeating three-word studio descriptor band; an expertise area in three capability columns; an awards ledger of eleven numbered rows; a trusted-by logo wall with vertically cycling tiles; and a spare footer. Two full-screen overlays — a work index and a contact panel with name, email, and message fields — sit above the page and open from the navigation. A small circular custom cursor with contextual labels (View, Soon, Drag, Play, and left/right arrows) follows the pointer on desktop.

Success is a page that feels calm and gallery-like at rest — warm off-white ground, near-black type, hairline rules, 8px card corners — and becomes playful only under the pointer or while scrolling: words ink in, project titles rise word by word, capability panels tint and swell their padding, logo tiles flood with colour, and tickers drift without ever demanding attention.

## Rules

- Use only the fictional names, projects, awards, addresses, and copy given here. Do not introduce real brands, real client names, real award bodies, or real people.
- Every media area is a labelled placeholder box stating what belongs there, for example `[Placeholder: showreel moving image, 2:1]`. Never use external image, video, or logo URLs.
- Links and email addresses use the `.example` domain only, for example `hello@wobblelab.example`. Navigation links that would leave the page are inert anchors.
- Do not replicate any cookie banner, consent dialog, newsletter popup, or marketing overlay. None belongs in the build.
- Do not name any proprietary typeface. Describe and choose type by character only: a clean geometric-humanist sans-serif with tight tracking for display lines and a neutral sans for labels.
- Use at most the seven measured hex colours listed in §1. Every other colour is described in words (soft sky tint, pale lilac tint, muted sage tint, saturated tile colours) and mixed from those anchors or stated qualitatively.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", implement the state change without inventing a millisecond value — use an instant swap or a plainly labelled approximation in code comments, never a fabricated measured figure in visible copy.
- Respect `prefers-reduced-motion`: stop tickers, vertical tile cycling, smooth-scroll easing, and word-by-word reveals; show all content in its final state.
- Keep the custom cursor decorative: it must never block clicks (`pointer-events: none`), and keyboard focus must remain visible with a clear outline even though the native pointer is hidden on desktop.
- The contact panel is a visual replica only. Submitting shows the success or error message state locally; nothing is sent anywhere.
- Fluid sizing is viewport-relative on desktop (vw units) with the breakpoints in the Responsive section. Do not lock the layout to a fixed pixel canvas.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values permitted in the build):

- Warm paper — `#f5f4f2` — page ground, card wells, showreel backing.
- Near-black ink — `#1d1d1d` — primary text, dark pills, submit button, footer type.
- Pure white — `#fff` — navigation bar ground, text on dark media, field surfaces at rest.
- Pale stone — `#e5e5e5` — un-inked statement words, hover fill of the dark pill, quiet dividers.
- Mid grey — `#9a9a9a` — secondary footer links and de-emphasised labels.
- Soft sky tint — `#d5f2f6` — one capability-panel hover wash.
- Pale lilac tint — `#fbefff` — a second capability-panel hover wash.

A third capability wash is a muted sage tint described in words only. Logo-wall tiles flood on hover and while cycling with saturated colours described in words only: a bright cyan, a vivid green, a hot orange-red, a royal blue, and a crimson. Hairlines are near-black at roughly one-fifth opacity; overlay scrims are black at roughly one-third opacity. Text on media cards is white; text on paper is near-black; capability list items rest in a cool mid-grey and darken to near-black when their column is emphasised.

Typography is one family throughout: a geometric-humanist sans-serif, regular weight for almost everything, medium weight only for the tiny ticker labels. Display lines are uppercase, tightly tracked (about −0.2vw letter-spacing at the largest size), with line-height near 0.9. Sizes scale with viewport width: the largest section titles sit near 7vw; the studio statement near 4.4vw at 100% line-height with −0.1vw tracking; project and capability headings near 2–2.4vw; navigation and footer links near 1vw at 120% line-height; small labels and tags near 0.8–0.9vw; the descriptor ticker near 0.6vw, uppercase, medium weight. Body copy, where it appears, is near 0.9vw at 130% line-height, centred only in the small centred notes. Corners are 8px on cards, fields, and buttons; pills are fully rounded (about 2vw radius). Page side padding is 1vw on desktop; the recurring gutter is 1vw.

## §2 Fixed navigation bar

A white bar, 46px tall, fixed to the top of the viewport above everything except the overlays and cursor, with 1vw horizontal padding and a four-cell grid. The left cell holds a small square logo placeholder, about 24px wide: `[Placeholder: studio monogram]`. The two middle cells each carry the two-line descriptor "Interactive / Technology Studio" in 1vw type, left cell aligned left, right cell aligned right, so the descriptor frames the centre of the bar. The right cell holds three text links in a row — Studio, Contact, Work — at 1vw, near-black, no underline at rest. Contact and Work are overlay triggers, not page links; Studio is an inert anchor. While either overlay is open, page scrolling is locked and smooth-scroll easing is suspended; closing the overlay restores both. The bar itself has no shadow and no bottom border; it separates from the paper ground only by being pure white.

## §3 Animated wordmark stage

Immediately below the bar, a stage exactly one viewport tall centres a single animated wordmark placeholder about 48vw wide: `[Placeholder: animated studio wordmark, letters drawing and settling]`. The ground is warm paper. Nothing else competes in this viewport — no headline, no scroll cue, no button. The wordmark animation itself is a placeholder concern: render the fictional name "Wobblelab" in the display sans at a large size, optionally with a gentle letter-by-letter settle, and label the box so a reviewer knows an animated wordmark belongs there. Its duration is not recorded (see §8A), so do not claim a measured timing for it.

## §4 Showreel panel

Below the stage, inside 1vw side padding, a single rounded panel with 8px corners and a strict 2:1 aspect ratio holds the showreel placeholder: `[Placeholder: showreel moving image, muted, looping, 2:1]`. The panel backing is warm paper so any letterboxing disappears into the page. A transparent hover overlay covers the whole panel; hovering it switches the custom cursor to its Play state and, in the original behaviour, starts playback, while leaving stops it. On touch widths the reel is simply shown playing. No visible controls, captions, or progress bar are drawn.

## §5 Studio statement

A generous section with about 8vw vertical padding and 1vw side padding. A small label, "The studio", sits above a large statement set near 4.4vw, line-height 100%, tracking −0.1vw, in near-black. Fictional copy: "We are a roaming creative technology studio shaping joyful interactive moments by blending design, technology, and storytelling. Driven to create value for people and brands through interaction." The first word is indented by roughly one word-width, giving the paragraph a stepped left edge. As the section scrolls through the viewport, the words ink in one by one from pale stone `#e5e5e5` to near-black `#1d1d1d`, scrubbed to scroll position rather than played on a clock (measured values in §8A). Inline at the end of the statement, vertically centred against the last line, sits a dark pill button labelled "Learn more": near-black ground, white 1vw text, about 0.8vw by 1.4vw padding, fully rounded, with a 1.4vw left margin. On hover the pill inverts to pale stone ground with near-black text. The pill is an inert anchor.

## §6 Selected work

Section heading block: a small "work" label and the huge uppercase title "Selected Work" near 7vw, with the years "(22–25)" set as a smaller companion. Directly associated is a discipline ticker: a single row of uppercase words — Digital, Experiential, Motion, Spatial, VR, Gen-AI, AR, Gaming, Virtual Fashion, Immersive, Brand — drifting sideways in a seamless loop with about 4vw gaps, draggable with free momentum, pausing for neither hover nor focus. Its measured drift speed is in §8A.

The work row is a draggable slider showing three cards at once on desktop with a 1vw gap; a fourth card peeks or is reached by dragging. Each card is a rounded 8px media well on warm paper with a placeholder moving image, tag chips pinned to the top inside 1vw padding (small white or near-black labels depending on the card, with a tiny plus glyph at the right), and the project title plus category pinned to the bottom. The four fictional projects are:

1. "Moonmallow × Pixel Parade" — AR Experience. Tags: AR, Gaming.
2. "Harbor Eats — Summer Pass" — Campaign. Tags: Campaign, Motion.
3. "Nestledger" — Brand Identity, App. Marked "Coming soon"; its cursor state is Soon rather than View.
4. "Voltberry Mind Garden" — VR Experience. Tags: VR, Spatial.

Hovering a card starts its placeholder reel, switches the cursor to View (or Soon for the third card), and runs the signature title trick: the title words, pre-split into word spans, rise from 100% below with a fade, staggered word by word; leaving reverses them downward with a fade. Measured duration, easing, and stagger delays are in §8A. Slider transition speed and flick behaviour are likewise measured there. No arrows or pagination dots appear on desktop; both appear only at tablet width and below. Dragging the row switches the cursor to Drag.

## §7 Descriptor band, expertise, awards, logo wall, footer

Descriptor band: the three words "Interactive / Technology / Studio" repeat across the width in small uppercase medium type near 0.6vw, inside a band with about 8vw vertical padding, drifting as a slow marquee on the same mechanism as the discipline ticker. It is a rhythmic divider, not a heading; screen readers should hear it once, with repeats hidden.

Expertise: heading "Expertise & Capabilities" in the 7vw uppercase style, then three columns. Each column is a rounded panel whose padding and background wash animate on hover over the measured 400ms curve in §8A: resting padding is flush, hover padding grows to about 1.4vw, and the wash fades in — soft sky tint for the first column, pale lilac tint for the second, muted sage tint (words only) for the third. Column contents, fictionalised but structurally faithful:

- Technology: Spatial Computing (AR, VR, XR); AI Tools & Experiences; Web Development; WebGL Experiences; Web3 / Blockchain; Game Development; Rapid Prototyping.
- Design: Creative Direction; Art Direction; User Experience Design; User Interface Design; Brand Identity; Design Systems; Concept Design.
- Motion & CGI: 2D & 3D Animation; 2D & 3D Illustration; Concept Art; FOOH; Character Design; Motion Identity.

Column titles are near-black; list items rest in cool mid-grey near 1vw at 130% line-height. A media placeholder may head each column: `[Placeholder: capability reel still]`, aspect ratio 1:1, 8px corners, playing on hover on desktop.

Awards: heading "An award winning studio" across three stacked lines in the 7vw uppercase style, the middle line optionally in pale stone. Below, eleven ledger rows. Each row is a five-column flex line with a hairline top border (near-black at one-fifth opacity), about 1.5vw top padding and 2.5vw bottom padding: order number (01–11), award name, project, category, year, each cell labelled with a tiny grey caption ("Project", "Category", "Year") above its value. Fictional rows, keeping the rhythm of the original ledger: 01 Pixel Laurel — Wobblelab Portfolio — 1× Site of the Day, 1× Portfolio Honors, 1× Developer Award, 1× Honorable Mention — 2025. 02 Webcraft Prize — Voltberry Mind Garden — AI, Immersive & Games — 2025. 03 Prism Awards, Gold — Moonmallow Supermarcade — Interactive / Experiential — 2025. 04 3× Prism Awards, Shortlist — Moonmallow Supermarcade — Entertainment; Use of New Realities — 2025. 05 Halo Award — Moonmallow Supermarcade — Best Campaign — 2025. 06 3× Craft Festival, Silver — Moonmallow Supermarcade — Craft AR/VR; Digital Out of Home; Point-of-Sale Media — 2025. 07 2× Craft Festival, Bronze — Moonmallow Supermarcade — Gaming Experiences; Craft for Spatial Experiences AR/VR — 2025. 08 Prism Awards, Silver — Voltberry Mind Garden — Digital / Mobile — 2024. 09 Riviera Lions, Bronze — Moonmallow Supermarcade — Outdoor — 2024. 10 4× Riviera Lions, Shortlist — Moonmallow Supermarcade — Outdoor — 2024. 11 Harbor City Festivals, Bronze — Moonmallow Supermarcade — Digital / Mobile: Best Use — 2024.

Logo wall: heading "Trusted by the world's leading brands" in modest type, then a grid of square tiles (16:9 on small screens) on a very light grey ground with 8px corners, each holding a centred logo placeholder at most 65% of the tile width: `[Placeholder: client logo]`. Tiles are arranged in five vertical columns that cycle upward independently, each column offset by a small stagger, looping with the measured speed and dwell in §8A; touch dragging is disabled for these columns. Hovering a tile grows a saturated colour blob from the tile centre — described in words only (bright cyan, vivid green, hot orange-red, royal blue, crimson) — behind the logo. Sixteen logo placeholders is a faithful count.

Footer: about 6vw top padding, 1vw side padding, a twelve-column grid with 2vw row gaps and a large 10vw bottom margin. Link groups: Menu (Studio, Contact, Work), Social (Instagram, LinkedIn, Behance — inert anchors), Business enquiries (`hello@wobblelab.example`), Join our team (`careers@wobblelab.example`). Footer links are 1vw near-black, underline on hover, with a 200ms opacity transition; group captions and inactive items are mid grey `#9a9a9a` and do not underline. A large wordmark placeholder may close the page: `[Placeholder: oversized studio wordmark]`.

## §8 Overlays and custom cursor

Work overlay: a fixed full-viewport layer, hidden by default, with a black scrim at roughly one-third opacity. A panel about 34vw wide anchors to the right edge (1vw inset), top corners rounded 16px, paper ground, containing a header row (title "Work" plus a close toggle with a plus/close glyph placeholder) and a vertically scrolling list of the four projects. Each list row is a 3:2 rounded media placeholder with tag chips at the top and title plus category at the bottom, exactly echoing the work cards; the third row carries a "Coming soon" note. The list scrolls with its own smooth-wheel easing independent of the page. Opening locks page scroll; the close toggle restores it.

Contact overlay: the same shell and scrim, panel anchored right, header title "Contact" with a close toggle. Inside, three stacked fields with small uppercase labels — Name, Email Address, Message — each field 3.4vw tall (message taller), light grey ground described in words, 8px corners, 0.8vw uppercase text, about 1vw by 1.4vw padding. The submit button spans the panel width, 3.4vw tall, near-black ground, white uppercase 0.8vw text, 8px corners, darkening to pure black on hover. Submitting swaps the panel content to a success message, "Thank you! Your submission has been received!", or, on a simulated failure, an error message, "Oops! Something went wrong while submitting your message." Nothing leaves the browser.

Custom cursor: the native pointer is hidden on desktop. A fixed, pointer-transparent layer centres a circle about 2.5vw across with a hairline transparent border, a near-black wash at roughly 5% opacity, and a tiny centred label or glyph. States: default empty circle; View, Soon, Drag, Play labels in 0.8vw type inside a small overflow-hidden window; left and right arrow glyphs at slider edges. The circle fades in shortly after the first pointer movement (measured delay and fade in §8A). It never appears on touch devices, where the native behaviour returns.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything unobserved is "not recorded" and must not be given an invented millisecond value.

| # | Trigger | Element | Effect | Duration | Easing / notes | Evidence |
|---|---------|---------|--------|----------|----------------|----------|
| 1 | Page scroll | Smooth-scroll wrapper | Eased scrolling of the whole page | 800ms duration parameter | Starts about 100ms after load; suspended while an overlay is open | Script literal |
| 2 | Scroll through statement | Statement words | Colour inks from pale stone to near-black, word by word | 6000ms timeline, 400ms stagger, scrubbed over scroll (scrub factor 2) | Power3 in-out; trigger from top 100% to top 50% of viewport on desktop, top 130% to top 70% on small screens | Script literal |
| 3 | Hover project card | Card title words | Rise from 100% below, fade in, word by word | 600ms, delay 100ms + 30ms per word | Ease-in-out quad | Script literal |
| 4 | Leave project card | Card title words | Sink to −100%, fade out, word by word | 600ms, delay 50ms per word | Ease-in-out quad | Script literal |
| 5 | Drag / flick work slider | Work slider track | Slide transition, three per view, 1vw gap | 600ms speed | Flick power and page limits configured; no autoplay | Script literal |
| 6 | Idle | Discipline ticker and descriptor band | Seamless sideways drift, free-draggable | Auto-scroll speed 1 (unitless) | Loop type, 4vw gaps (6vw at tablet and below), no pause on hover or focus | Script literal |
| 7 | Idle | Logo-wall columns | Vertical cycling, five columns | 1000ms slide speed, 4000ms dwell, columns start 0/100/200/300/300ms apart | Loop, touch move disabled | Script literal |
| 8 | Hover capability panel | Expertise panel | Padding grows to about 1.4vw and tint wash fades in | 400ms | Cubic-bezier(0.23, 1, 0.32, 1) for both padding and background colour | Measured stylesheet |
| 9 | Hover links and card titles | Footer links, work titles | Opacity shift | 200ms | Default easing | Measured stylesheet |
| 10 | Hover pill / submit | Learn-more pill, submit button | Ground and text colour invert / darken | not recorded | No transition declared for these states | Measured stylesheet (absence) |
| 11 | First pointer move | Custom cursor | Circle fades in | 100ms delay before opacity is set, then a 500ms opacity transition | Ease | Script literal and rendered capture |
| 12 | Hover showreel / card / capability media | Placeholder reel | Playback starts; stops on leave | not recorded | On touch widths the home reel plays without hover | Script literal (behaviour only) |
| 13 | Open / close overlay | Work and contact panels | Panel appears / disappears; page scroll locks | not recorded | Display toggle with an active state; no measured slide timing | Measured stylesheet (absence) |
| 14 | Load | Animated wordmark | Letters draw and settle | not recorded | Placeholder in this replica | Not observed |
| 15 | Hover logo tile | Colour blob | Saturated blob grows from tile centre | not recorded | Resting size is zero; growth timing unmeasured | Measured stylesheet (partial) |
| 16 | Rendered capture, desktop 1440×900 | Logo columns, capability panels, cursor | 76 genuine started animations: 60 logo-column transform transitions at 1000ms ease, 15 capability padding/background transitions at 400ms cubic-bezier(0.23, 1, 0.32, 1), 1 cursor opacity transition at 500ms ease | As stated per element | 806 raw events including 325 video-player spinner starts, excluded as artefacts; page height about 7398px | Rendered capture |
| 17 | Rendered capture, mobile 390×844 | Logo column, capability panels, cursor | 18 genuine started animations: 11 logo-column transform transitions at 1000ms ease, 6 capability padding transitions at 400ms (one interrupted near 193ms), 1 cursor opacity transition at 500ms ease | As stated per element | 735 raw events including 290 video-player spinner starts, excluded as artefacts; page height about 5075px | Rendered capture |

No keyframe animations are declared in the site's own stylesheet; all continuous motion comes from the sliders, tickers, and scroll scrub above. Loader, spinner, and consent artefacts, if any appear during capture, are excluded from genuine motion counts.

## Responsive

Breakpoints follow the measured stylesheet: 991px, 767px, and 479px, with an additional large-screen adjustment at 1920px. At 991px and below: side padding grows to 2vw; the work slider shows one card per view with pagination dots and a 2vw gap; overlay panels widen to about 96vw anchored 2vw from each edge; navigation links shrink to 0.8vw before growing again on phones; the descriptor ticker type rises to about 1.4vw; capability type rises to about 1.8vw. At 767px and below: slider gaps grow to 3–4vw; the statement grows to about 7vw with a 4vw bottom margin and displays as a block; the learn-more pill becomes a half-width block under the statement with 3vw radius and 2vw type; awards rows stack into a column with 3.5vw gaps and 2.5vw top padding; footer type grows. At 479px and below: side padding is 4vw; overlay panels are about 92vw; fields are 14vw tall with 3.6vw type; the submit button is 14vw tall with 4vw type; capability type reaches about 3.4vw; the descriptor ticker reaches about 1.6vw; marquee bands take 30vw vertical padding. The capability slider variant that is static on desktop becomes a one-per-view draggable slider with pagination only at 478px and below. The custom cursor and hover-only reel playback do not apply on touch widths; the home reel plays on its own there. Rendered capture verified both viewports (desktop 1440×900 and mobile 390×844); in each pass the initial page-load wait timed out at 60 seconds because embedded reels kept loading, but the page itself rendered fully and motion was recorded, so responsive statements above rest on the measured stylesheet plus that rendered evidence. Hover-only behaviours remain desktop-only by design and were not treated as verified on touch.

## What does not exist

- No cookie banner, consent dialog, newsletter popup, or marketing overlay.
- No pricing, plans, checkout, cart, or account system.
- No blog, article list, or news section on this page.
- No search field, filter bar, or category navigation beyond the discipline ticker words.
- No visible video controls, captions, or progress bars on any reel.
- No arrows or pagination on the desktop work slider.
- No real client logos, real project artwork, or real award names — placeholders and fictional names only.
- No map, address block, or phone number; contact is the overlay panel and the two `.example` addresses.
- No dark-mode toggle; the paper ground is constant.
- No heading hierarchy beyond the section titles described; do not invent extra sections.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a small slider/ticker helper is acceptable, or hand-roll the transforms). Structure: fixed nav; wordmark stage; showreel panel; statement; selected work with ticker and slider; descriptor band; expertise; awards; logo wall; footer; two overlay layers; cursor layer. Use CSS custom properties for the seven palette colours and the 1vw gutter. Split the statement and card titles into word spans in script. Implement smooth scrolling with an eased wrapper honouring the 800ms parameter, the statement ink-in as a scroll-scrubbed colour interpolation with the measured stagger proportions, tickers as duplicated-content loops with free drag, the work slider as a three-per-view draggable track with the measured 600ms transition, and logo columns as five independently offset vertical loops with 1000ms transitions and 4000ms dwell. Capability panels, footer links, and card titles use the measured CSS transitions from §8A. Overlays toggle an active class, lock body scroll, and suspend smooth scrolling while open; the contact panel validates locally and swaps to its success or error message. The cursor follows the pointer with transform only, switches label by hover target data attributes, and is removed entirely on coarse pointers. All media are labelled placeholder boxes with the aspect ratios stated; give each an accessible name. Honour `prefers-reduced-motion` throughout.

## Verify

- At 1440×900: nav is 46px and white; wordmark stage fills the first viewport; showreel is 2:1 with 8px corners inside 1vw padding; statement words ink from pale stone to near-black while scrolling; work slider shows three cards, drags with a 600ms settle, and titles rise word by word on hover over 600ms; tickers drift continuously; capability panels tint and swell over 400ms; eleven award rows render with hairline tops; five logo columns cycle with 1000ms slides and 4000ms dwell; footer groups and `.example` addresses are present.
- Overlays: Work and Contact open from the nav, lock page scroll, close via their toggles, and restore scrolling; the contact panel shows success and error states locally and sends nothing.
- Cursor: hidden native pointer on desktop, circle fades in after first movement, labels switch between View, Soon, Drag, Play, and arrows; absent on touch widths.
- At 390×844: one work card per view with pagination, statement near 7vw, pill becomes a block, awards stack, fields and submit are 14vw tall, overlay panels are about 92vw, and nothing overlaps or clips horizontally.
- Palette audit: only the seven hex values from §1 appear in the stylesheet; all other colours are words or opacity mixes. No real brand, project, award, or typeface names anywhere; every link and address ends in `.example`; no cookie or consent UI exists; every media area is a labelled placeholder.
- Motion audit: every millisecond figure in code matches §8A; rows marked "not recorded" carry no invented timing in visible copy.
