---
title: Velvet Rigging — Studios, Productions and Touring Under One Roof
sourceUrl: https://silent-house.com/
siteType: Music, Film & Entertainment
author: agot
tags: entertainment, live-events, video-hero, editorial, dark
---
# Velvet Rigging — Studios, Productions and Touring Under One Roof

## Role
You are a senior front-end engineer and motion designer rebuilding a single-page entertainment group homepage as a faithful, self-contained replica. The fictional brand is Velvet Rigging, a group of three companies — Studios, Productions and Touring — that design and deliver large live spectacles, filmed specials and touring stage shows. Every name, show title, press outlet and person in your build is invented; nothing may point back to any real company, artist or venue.

## Goal
Produce one long, cinematic scrolling page: a full-viewport video hero with an oversized wordmark, an intro statement, three numbered division chapters each paired with a large image tile, a four-item work carousel with a fraction counter, a press list, a seven-row index of work types, a contact call to action and a dense footer. Motion is the product here: slow one-second reveals, a breathing ambient glow, a three-dimensional panel turn, staggered line draws and precise 400ms hover states must all be implemented with the exact timings in section 8A.

## Rules
- One self-contained page; no external requests, no web fonts, no image or video files. All photography and footage is represented by labelled placeholder panels (see below).
- Fictional copy only. Invent show titles, outlet names and people; never use a real artist, brand, publication or place name.
- Exact hex colours, exact pixel sizes and exact millisecond timings from this specification; do not round, soften or substitute easings.
- Video and canvas moments are labelled placeholders: a dark panel with a centred caption such as "Video placeholder — hero showreel, muted loop" and, where relevant, a play glyph. Never embed real media.
- Respect prefers-reduced-motion: every animation named in section 8A collapses to an instant state change or a 1ms opacity crossfade, and ambient loops stop entirely.
- Keyboard focus must be visible on every link and button; skip links to content and footer come first in the tab order.
- No currency symbols anywhere; if a price-like figure is ever needed, spell the amount out in words.

# Replica Specification

## §1 Palette and type
- Ink black: #000000. Primary text on light sections and the page background of the hero.
- Paper white: #ffffff. Text over imagery, light section background.
- Soft off-white: #f5f5f5. Panel and tile placeholder fill on light sections; used heavily as the neutral surface tone.
- Overlay charcoal: #191919. The dark overlay tone behind menus and the contact panel.
- Mid grey: #999999. Secondary text, captions, inactive carousel counter, division descriptions.
- Light grey line: #eaeaea. Hairline rules between press rows and work-type rows.
- Pale grey: #c5c5c5. Disabled carousel arrow and muted chevrons.
- Deep grey text: #1a1a1a and #212121. Near-black body copy on off-white panels.
- Scrim: rgba(0,0,0,0.5) over hero imagery; caption scrim rgba(0,0,0,0.1) on tiles.
- Typeface: a grotesque sans in the Aktiv Grotesk family is the reference; in the replica use a system grotesque stack ("Helvetica Neue", Arial, sans-serif) with weights 400 and 500 only. Headings are weight 400, tight letter-spacing of -0.02em, line-height 1.0 to 1.05.
- Type scale, desktop (above 1024px): display h0 160px, h1 100px (the hero wordmark itself scales to 16vw), h2 54px, h3 38px, h4 26px, h5 20px, body 18px. Mobile scale: h0 65px, h1 40px, h2 32px, h3 22px, h4 20px, h5 20px, body 16px. At a 390px viewport the measured h1 renders at 32px with no horizontal overflow.
- Layout grid: a 12-column grid on desktop with 24px gutters and page margins of 24px (16px on mobile). Content max width is the full viewport; tiles bleed to the margin edge.
- Corners: image tiles use a 4px radius (rounded-sm); buttons are pill shaped; the menu panel uses a 12px radius.
- Speed tokens (declared in CSS, resolved from custom properties): --speed-fast 200ms, --speed-faster 300ms, --speed-normal 400ms, --speed-slow 600ms, --speed-slower 800ms, --speed-slowest 1000ms.
- Easing tokens (declared): --ease-in cubic-bezier(0.32,0,0.67,0); --ease-out cubic-bezier(0.25,1,0.5,1); --ease-in-out cubic-bezier(0.65,0,0.35,1); --ease-slow-out cubic-bezier(0.38,0,0.215,1); --ease-slow-in-out cubic-bezier(0.5,0,0,1). The default transition easing rendered by the browser for utility transitions is cubic-bezier(0.4,0,0.2,1) at 400ms.

## §2 Header
A fixed header, full width, height 64px on mobile and auto (about 72px) on desktop, transparent over the hero, pointer-events none except on its interactive children. Left: the Velvet Rigging wordmark in 20px medium. Centre-left navigation links, 18px: Work, Studios, Productions, Touring, About. Right: a "Play Reel" text button with a small triangle glyph, and a pill "Let's talk" button with a 1px current-colour border. Header text starts white over the hero and transitions to black (colour, translate and background-color, 400ms, cubic-bezier(0.4,0,0.2,1)) once the page scrolls past the hero; it also translates up by 100 percent of its height when scrolling down fast and returns on scroll up, same 400ms timing. Each nav link carries an underline that grows via background-size from 0 percent to 100 percent width, 400ms, cubic-bezier(0.25,1,0.5,1), positioned 2px below the baseline. A mobile menu button opens a full overlay panel (background #191919) whose entrance is an opacity fade, menu-in, 400ms, cubic-bezier(0.25,1,0.5,1), forwards fill; menu links are h3 size, stacked with 8px gaps, each with a chevron that translates 0.35em right on hover over 400ms.

## §3 Hero
Full viewport height (100svh) and width. Background: a labelled video placeholder panel in near-black #1a1a1a with a slow ambient glow layer — a blurred radial highlight at 200px blur, scaled 1.2 to 1.7, running the breathe-spin loop (see 8A) — plus a centred caption "Video placeholder — muted showreel loop". A scrim of rgba(0,0,0,0.5) sits above it. Bottom-left, the wordmark "Velvet Rigging" in white at 16vw on desktop, line-height 0.95, entering with a translate reveal: from translateY(150 percent) clipped by an overflow-hidden wrapper to translateY(0), 1000ms, delay 300ms, cubic-bezier(0.25,1,0.5,1). Above the wordmark, three small division labels (Studios, Productions, Touring) in 18px white at 60 percent opacity, each a link. Bottom-right: a "Play Reel" button and a "Browse all work" underlined link, both white, entering with the enter animation (slide from below plus fade, 1000ms, delay 300ms, linear declared easing with an ease opacity companion — record both). A thin scroll hint line at the bottom edge draws in with the staggered line animation described in 8A.

## §4 Intro statement
A light section, background #ffffff, padding 120px top and bottom on desktop, 64px on mobile. The h1 statement, black, max width 10 columns: "Three distinct companies under one roof, creating nights you will never forget." It reveals on scroll into view: opacity 0 to 1 and translateY(24px) to 0, 600ms, delay 500ms, cubic-bezier(0.25,1,0.5,1). To its right, offset to columns 7 to 12, a short paragraph in #999999, 18px, with the same fade-rise. Three horizontal hairlines (#eaeaea) under the statement draw in sequence, each transform scaleX 0 to 1 with opacity, 800ms, cubic-bezier(0.38,0,0.215,1), delays 120ms, 240ms and 360ms — a 120ms stagger.

## §5 Division chapters
Three chapters, numbered 1, 2 and 3 in large grey numerals. Each chapter is a grid row: left column the division name at h2 (Studios, Productions, Touring), a one-sentence description in #999999 at 18px, and a "Learn More" link with the growing underline and a chevron translating 0.375em on hover (400ms). Right, a large image tile, aspect ratio 16 by 10, radius 4px, placeholder fill #f5f5f5 with a caption naming the fictional show, for example "Image placeholder — stadium halftime spectacle, Studios". On scroll into view the tile image scales from 1.10 to 1.00 over 1000ms, cubic-bezier(0.25,1,0.5,1); the tile wrapper opacity goes 0 to 1 over 400ms with the same easing. On hover the tile clips inward: clip-path from inset(0 round 4px) to inset(8px round 4px), 400ms, cubic-bezier(0.4,0,0.2,1), and the inner image scales to 1.05 over 400ms. A caption bar under each tile repeats the show title and division tags in 16px, title black, tags #999999, colour transitioning to black on hover over 400ms. Chapter copy, fictional: Studios — "We collaborate with artists and brands to redefine the visual experience." Productions — "We develop and produce programming across film, streaming, broadcast and digital media." Touring — "We deliver extraordinary live experiences to audiences across the globe."

## §6 Work carousel
A full-width carousel of four large tiles, one visible at a time on desktop with the next tile peeking 8 percent, swipeable on mobile. Each slide: image placeholder, show title at h3, division tag in #999999. Controls: previous and next arrow buttons, 24px glyphs (32px on desktop), colour transitioning 400ms; the disabled arrow is #c5c5c5 at 20 percent opacity. A fraction counter reads "1/4" through "4/4" in 18px. Slide change animates transform translateX over 1000ms, cubic-bezier(0.25,1,0.5,1), with the incoming image settling from scale 1.10 to 1.00 on the same timing. Invent four shows, for example a desert residency, a harbour light festival, an arena pop tour and a broadcast awards night, each tagged with one or two divisions. The carousel must be keyboard operable and announce slide changes politely.

## §7 Press
Section heading "Press" at h2. Three press rows separated by 1px #eaeaea rules, each row: a headline at h3, the fictional outlet name in #999999, and a "Read" link with chevron. Headlines are invented, for example "Velvet Rigging named among the twenty most inventive live companies" attributed to an invented magazine. Rows fade-rise on scroll into view, 600ms, cubic-bezier(0.25,1,0.5,1), staggered 120ms. Hovering a row moves its chevron 0.35em right and darkens the outlet name to black, both 400ms. A "View all Press" underlined link closes the section.

## §8 Types of work
A seven-row index, each row a link with the label at h3 left and a short description in #999999 right, hairline rules between. Labels: Concert Tours, Streaming, Residencies, Feature Films, Sports Entertainment, Festivals, Broadcast. Each description is one invented sentence. Hover: label colour to black and an arrow glyph scaling from 0.8 to 1.0 in scaleX with a -45 degree rotation settling, 400ms, cubic-bezier(0.4,0,0.2,1); the row background fills #f5f5f5 over 400ms. Rows reveal with the 600ms fade-rise, 80ms stagger.

## §8A Motion Table
Source labels: CDP means rendered events measured in a real browser session (load plus scroll, 1920 by 1000 and 390 by 844); CSS means declared stylesheet values; JS means script literals. Where rendered and declared easing differ, both are given. Consent-banner enter and exit events (150ms) were excluded as artefacts and are not part of this specification. Library column names the reference approach and a free alternative; the replica may use either as long as timings match. Reduced motion for every row: no transform, no loop, opacity crossfade at most 1ms, final state applied immediately.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing (rendered vs declared) | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero wordmark translate | translateY(150%) to translateY(0), clipped | 1000ms, delay 300ms | cubic-bezier(0.25,1,0.5,1) rendered; declared --ease-out, same curve | None, load only | CSS transition; free: Web Animations API | Instant | CDP |
| 2 | Page load | Hero actions enter (slide plus fade) | translateY(100%) opacity 0 to rest opacity 1 | 1000ms, delay 300ms | linear rendered for the keyframe; opacity companion ease; declared enter keyframe with --speed-slowest | None | CSS keyframes; free: WAAPI | Instant | CDP |
| 3 | Scroll into view | Division tile image scale | scale 1.10 to 1.00 | 1000ms, delay 0 | cubic-bezier(0.25,1,0.5,1) both | IntersectionObserver threshold 0.2, once | CSS transition; free: GSAP ScrollTrigger | No scale | CDP |
| 4 | Scroll into view | Tile and caption opacity | opacity 0 to 1 | 400ms | cubic-bezier(0.25,1,0.5,1) both | Once per element | CSS; free: WAAPI | Instant | CDP |
| 5 | Ambient loop | Hero glow breathe | scale 1 to 1.15 to 1 | 7000ms, infinite | linear both | Runs regardless of scroll while hero visible | CSS keyframes; free: WAAPI | Stopped | CDP |
| 6 | Ambient loop | Blurred glow breathe-spin | rotate 0 to 360deg, scale 1 to 1.2 to 1 | 3000ms, infinite | linear both | Hero only | CSS keyframes; free: WAAPI | Stopped | CDP |
| 7 | Script driven | Glow highlight sweep (WAAPI) | opacity and transform sweep across hero | 1200ms | linear rendered; no CSS declaration | Load and on reel hover | WAAPI; free: CSS keyframes | Removed | CDP |
| 8 | Scroll direction | Header colour, translate, background | white transparent to black; translateY(-100%) hide and return | 400ms | cubic-bezier(0.4,0,0.2,1) rendered; declared utility default | Direction aware, threshold 80px | CSS transition plus scroll listener; free: GSAP ScrollTrigger | Colour swap only | CDP |
| 9 | Page transition panel | Full-screen 3D panel turn | rotateX(-65deg) translateY(100%) to flat; second panel rotateX(-90deg) | 1500ms and 1250ms | cubic-bezier(0.5,0,0,1) rendered; declared --ease-slow-in-out, same | Triggered on division link click | CSS 3D transform; free: GSAP | Crossfade | CDP |
| 10 | Scroll into view | Statement hairlines draw | scaleX 0 to 1, opacity 0 to 1 | 800ms, delays 120ms, 240ms, 360ms, stagger 120ms | cubic-bezier(0.38,0,0.215,1) both | Once | CSS; free: WAAPI | Instant | CDP |
| 11 | Scroll into view | Intro paragraph fade-rise | opacity 0 translateY(24px) to rest | 600ms, delay 500ms | cubic-bezier(0.25,1,0.5,1) both | Once | CSS; free: GSAP | Instant | CDP |
| 12 | Hover | Nav and text link colour | #999999 or white 60 percent to #000000 | 400ms | cubic-bezier(0.4,0,0.2,1) rendered; declared transition-colors | None | CSS; free: none needed | Instant | CDP |
| 13 | Hover | Link underline background-size | 0 percent to 100 percent width | 400ms | cubic-bezier(0.25,1,0.5,1) both | None | CSS; free: transform scaleX | Instant | CDP |
| 14 | Hover | Tile clip-path inset | inset(0 round 4px) to inset(8px round 4px) | 400ms | cubic-bezier(0.4,0,0.2,1) rendered | None | CSS; free: WAAPI | Instant | CDP |
| 15 | Hover | Tile image and arrow scale | image 1.00 to 1.05; arrow scaleX 0.8 to 1.0 | 400ms | cubic-bezier(0.4,0,0.2,1) rendered | None | CSS; free: WAAPI | Instant | CDP |
| 16 | Menu open | Overlay menu-in | opacity 0 to 1 | 400ms, forwards | cubic-bezier(0.25,1,0.5,1) declared --speed-normal and --ease-out | Locks body scroll | CSS keyframes; free: WAAPI | Instant | CSS |
| 17 | Accordion | Disclosure panels | height 0 to auto via keyframes | 200ms | ease-out declared | None | CSS; free: WAAPI | Instant | CSS |
| 18 | Carousel | Slide translate and image settle | translateX one slide; scale 1.10 to 1.00 | 1000ms | cubic-bezier(0.25,1,0.5,1) | Drag and buttons, no autoplay | Swiper in reference; free: Embla or scroll-snap | Instant slide | CDP + CSS |

Declared but not rendered in the capture: video-player chrome transitions (200ms ease-out controls, 350ms bezel fade, 1000ms buffering spin) belong to the reel player and are excluded as player chrome; the replica's placeholder needs only a play button with a 200ms ease-out scale on hover. The CSS also declares --speed-fast 200ms and --speed-faster 300ms tokens used by small controls, and an all-properties 1200ms ease transition on one decorative element; keep those values if you add equivalent controls.

## §9 Contact and footer
A dark section, background #191919, padding 120px vertical. Heading at h2 in white: "Have a project in mind? We are ready to collaborate." Below, an email link in white at h3 with the growing underline, a "Copy Email" button that swaps its label to "Email Copied!" for 2000ms, and the address repeated in #999999. Use an invented address on a fictional domain written so it never ends a sentence. Footer, background #000000, white text: four columns — Discover (Work, About, Press), Divisions (Studios, Productions, Touring), Legal (Privacy Policy, Cookie Preferences), and a credits line. Bottom row: "2026 © Velvet Rigging Group" left, "Credits" link right, 14px, #999999. Footer links use the 400ms colour transition to white. The whole footer fades in on scroll into view, 600ms.

## Responsive
- At 390 by 844: single column, margins 16px, h1 statement 32px rendered, hero wordmark about 15vw, division tiles full width stacked under their text, carousel one slide with 12 percent peek, press and work-type rows stack label above description, header shows wordmark, Play Reel and menu button only. No horizontal overflow; measured scroll width equals viewport width.
- Between 768px and 1024px: two-column division rows collapse to text above tile; type scale uses the mobile values until 1024px, then the desktop scale.
- Touch devices: hover states become tap states with the same 400ms timing; carousel supports swipe; the 3D panel turn is replaced by the 600ms fade-rise to protect frame rate.
- The page is long: about 7100px tall at mobile width in the reference capture; keep section rhythm so the replica lands in the same range.

## What does not exist
- No real video, photography, logos or artist likenesses; placeholders only.
- No pricing, ticketing, shop, cart or checkout.
- No blog, news archive or article pages; press rows are inert links.
- No forms other than the copy-email button; no newsletter signup.
- No cookie consent banner in the replica, and no analytics or tracking scripts.
- No dark-mode toggle; the light and dark sections are fixed as specified.
- No autoplay carousel and no scroll-jacking; native scroll throughout.

## Build
Build a single HTML file with embedded CSS and a small script. Structure: skip links, header, main with hero, intro, three division chapters, carousel, press, work types, contact, then footer. Use CSS custom properties for the palette, speed and easing tokens exactly as named in section 1. Implement reveals with IntersectionObserver adding a class that triggers the transitions in 8A; implement the header state with a passive scroll listener; implement the carousel with transform translateX and button plus keyboard controls; implement the copy-email button with the clipboard API and a text fallback. Placeholder panels are divs with role img and an aria-label describing the fictional scene, a centred caption, and for the hero a play glyph button. Keep total script under 15 kilobytes and avoid any framework; a framework build is acceptable only if the rendered timings still match 8A exactly.

## Verify
- Load at 1920 by 1000: hero wordmark rises over 1000ms after a 300ms delay; glow loops at 7000ms and 3000ms; no console errors; no network requests.
- Scroll slowly through the page: each division image settles from scale 1.10 over 1000ms once; hairlines draw at 120ms, 240ms, 360ms delays over 800ms; header turns black and hides and returns over 400ms.
- Hover every link, tile and row: colour, underline, clip-path and scale states all complete in 400ms with the specified curves.
- Carousel: advance through all four slides, counter reads 1/4 to 4/4, disabled arrow is pale, keyboard arrows work when focused.
- At 390 by 844: no horizontal scroll, h1 about 32px, menu overlay fades in over 400ms and locks scroll.
- Enable reduced motion: loops stop, reveals are instant, carousel changes without sliding.
- Search the file: no real brand, artist, outlet or place names; no currency symbols; every colour used appears in section 1.
