---
title: Loopform — Technical Running Apparel Made Close to Home
sourceUrl: https://circlesportswear.com/
siteType: Shopping & Retail
author: agot
tags: running apparel store, announcement marquee, video slideshow hero, mega menu, collection grid
---

# Loopform — Technical Running Apparel Made Close to Home

## Role

You are a senior front-end engineer building the homepage of a fictional technical running-apparel store. The reference is a dense commerce homepage, not a minimal landing page: a scrolling announcement marquee, a transparent header that sits over a full-bleed video slideshow, deep gendered mega menus, category tile grids, three named collection bands, a repair and outlet pair, a three-point service strip, and a four-column footer with a newsletter form. You care about exact measured timing, square corners, hairline borders, and honest labelling of what was measured and how.

## Goal

Build one self-contained homepage that recreates the reference structure and behaviour: an infinite announcement marquee, a sticky transparent-over-hero header with mega menus and a mobile drawer, a four-slide autoplaying hero slideshow whose slides are muted looping video or image placeholders, a centred statement headline, two five-tile category grids, three collection feature bands, two service tiles, a three-column reassurance strip, and a full footer. Every brand, product, collection, place, price threshold, and sentence is invented for the fictional store in the title above. All photography and video are labelled placeholder panels that keep the sizing and motion specified below; nothing is copied or hotlinked.

## Rules

- Invent every word of visible copy. Do not reuse any real brand, collection, collaborator, city, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder panels with short text labels for every image and video, for example a runner at dawn video placeholder, keeping the aspect handling and cropping specified below. Hero slides are links to invented collection paths.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example by following it with a short clause. Write thresholds, percentages, and counts in plain numerals with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, keyframe endpoints, and easing curves. Each row is labelled by evidence source: CDP-rendered rows were recorded from a real browser session that loaded the page and scrolled it; CSS-measured rows were read from served stylesheets; JS-measured rows were read from served scripts. Implement every row faithfully and do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, 55 linked stylesheets, 34 inline style blocks, and the theme scripts, plus two rendered capture sessions. The load pass recorded 6 animation events and the media-blocked pass recorded 7, because the heavy commerce page repeatedly hit the capture navigation timeout and most interaction states never got a chance to run. Hover and drawer states are therefore described from CSS and script code, labelled as such, not from rendered capture. The mobile viewport pass did not complete in capture, so mobile values come from the served media queries.
- Reduced motion is a first-class requirement. The reference ships only a narrow reduced-motion branch, described in section 8A, so your build adds the global fallback in the Responsive section on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1. There is no canvas and no audio anywhere in this design; the only moving imagery is the muted hero video placeholders.

# Replica Specification

## §1 Palette and type

The palette is a near-black blue-green ink on white, with one saturated green doing all accent work and a pale sky blue reserved for secondary surfaces. Measured values, most frequent first:

- Ink: #010F16, the dominant colour by far, used for all headline and body type, hairline borders, the announcement bar ground, and the footer ground.
- White: #FFFFFF, page background, type on ink surfaces, and the marquee separator dots.
- Signal green: #2E9F00, with a close sibling #319E01, used for badges, sale and sustainability accents, and active states. Keep both; the difference is deliberate in the source and invisible at small sizes.
- Pale grey: #E9E9EB, tile and panel fills behind product placeholders.
- Sky: #77C1E0 with a deeper sibling #6CB8D4, secondary collection surfaces only.
- Warm paper: #F9F7F2 and #FBF8F1, occasional section grounds behind the statement and service strip.
- Deep green: #0A6C3B and tint #E3F1DF, repair-programme surfaces.
- Pure black #000000 appears in overlays and shadows only; do not use it for type.

Typography pairs a bold grotesque for headlines with a humanist sans for body copy, both with Helvetica fallbacks in the source. Free alternatives with the same stance: Archivo Bold or Inter Tight Bold for headlines, Public Sans or Inter for body. Measured scale, desktop first:

- H1 and hero slide heading: 65px, line height 70px, weight 800 for the H1 and 700 for slide headings, letter spacing normal, word break break-word.
- H2: 33px, line height 40px, weight 700. H3: 23px, line height 30px, weight 700. H4: 14px over 19px. H5: 11.5px over 16.5px. H6: 8px over 11px. The tiny lower levels are labels, not headings in the visual sense.
- Body and navigation: 16px, line height 26px, weight 400 on desktop; 18px over 25px in the small-screen branch, which is larger, not smaller. Keep that inversion.
- Announcement marquee text: small uppercase label type, single line, never wrapping, separated by 4px white dots with 10px border radius.
- Buttons and tile labels: bold sans, uppercase for collection calls to action, sentence case for category tiles.

Spacing is tight and commercial. Category and collection grids use zero column gap and zero row gap, so tiles touch and hairlines do the separation. Multicolumn image wrappers pad 5px. Corners are square everywhere except the marquee dots and pill badges. Borders are 1px solid ink. There are no drop shadows on tiles; depth comes from photography placeholders and the transparent header over the hero.

## §2 Announcement marquee

At the very top sits a full-width ink bar carrying a horizontally scrolling marquee. Inside, a flex container of max-content width holds repeated groups; each group is a flex row of announcement items, each item a single-line uppercase message preceded by a 4px white dot. Invent two messages in the pattern of a free-delivery threshold and a free-returns promise, written with plain numerals and no currency symbol, and repeat the pair enough times to fill at least twice the viewport width. Each animated group translates from translateZ(0) to translate3d(-100%, 0, 0) over 12000ms, linear, infinite, so the loop is seamless when groups are duplicated. This is the signature motion of the page and the only animation the rendered capture recorded on the load pass, six identical events, one per group. The marquee never pauses on hover in the reference; keep it running, subject only to the reduced-motion fallback. Height is a single text line with modest vertical padding, roughly 36px to 40px total.

## §3 Header, mega menus, and drawer

Below the marquee, the header is sticky. On the homepage it starts transparent over the hero: the main content is pulled up by a negative top margin of 60px so the hero slides under the header, header text and icons render in a light treatment, and the header wrapper transitions background-color over 200ms ease when it gains a solid ground on scroll or when a menu opens. The header row holds, left to right, the invented wordmark as a heading link with a right hairline border that transitions border-right-color over 200ms ease, primary navigation, and icon links for search, account, and cart. The header bottom border transitions border-bottom-color over 200ms ease, and the light treatment transitions filter over 200ms ease.

Primary navigation has five top-level entries in the pattern of two gendered shop menus, a community menu, a stores menu, and an impact menu. Each opens a full-width mega menu panel. The gendered panels are three-column: a clothing column with eight invented category links, an accessories column with four, and a collections column with six, each column headed by its label repeated as a link, with a view-all link closing the clothing column. The community panel lists three invented links, the stores panel two, and the impact panel two groups of two. Menu panels animate in with a rise: opacity 0 and translateY(-1.5rem) to opacity 1 and translateY(0) over 200ms ease, the measured menu-open keyframes. Links inside transition all properties over 200ms ease, the single most common transition in the stylesheet, appearing 25 times.

A utility row carries invented language and region selectors and a help link. On small screens the navigation collapses into a drawer: a hamburger opens a left panel listing the same five entries as expandable groups with caret icons, each expanding to its columns as stacked lists, plus language and region selectors at the foot. The drawer and its submenus use the same 200ms ease transitions. A cart notification panel and a predictive search panel exist as overlays in the reference; include both as hidden panels with the same rise animation, a search input with invented placeholder text, and an empty-cart message with a continue-shopping button. Do not wire them to any real commerce backend.

## §4 Hero slideshow

The hero is a full-viewport-width slideshow of four slides, numbered 1 to 4 by a counter control. Each slide is a full-bleed media panel, video placeholder with object-fit cover, playsinline, autoplay, loop, muted, preload none in the reference markup, with a text wrapper overlaid carrying a 65px heading, a bold sub-line, and an uppercase discover link. Invent four slides in the pattern of a seasonal bundle promotion with a percentage, two collaboration collections, and a new-season collection with a trademark-style invented suffix. The slideshow auto-rotates on a timer from the theme script; the exact interval was not recovered from the minified bundle, so use 5000ms and label it in code as an approximation, pausing on hover and on focus within. Slide change is a horizontal scroll-snap movement on small screens, where the slideshow becomes a smooth-scrolling snap container, and a crossfade-free slide translation on desktop. Controls sit absolute at the bottom, full width, z-index 2, borderless, with the numbered counter links and previous and next arrows. There is no autoplay pause button visible in the reference; the autoplay control is display none. Add a visually hidden pause control for accessibility without changing the visual design.

Below the slideshow, a centred statement block carries the page H1 in the pattern of technical running clothing made in a named region, invented for your store, at 65px over 70px, centred, with generous vertical padding on white or warm paper. This headline is the only H1; slide headings are H2.

## §5 Category tile grids

Two mirrored category grids follow, one per gendered collection. Each grid is five tiles: a wide collection tile followed by four category tiles, in the pattern of long-sleeve tops, shorts, t-shirts or leggings, and accessories, all invented labels. Tiles are portrait media placeholders, aspect ratio roughly 3 to 4, touching with zero gap, each a link with the label set over or directly under the image in bold sans. Tile images scale or fade on hover through the global 200ms ease transition; keep the effect to a subtle image scale of 1.03 maximum so the grid never reflows. On small screens each grid becomes a horizontally scrollable snap row or a two-column stack following the 749px breakpoint rules in the Responsive section.

## §6 Collection bands and service tiles

Three full-width collection bands follow, each a wide media placeholder with an overlaid heading, a one-line invented claim, and a discover link. Invent three collection names in the pattern of a race line, an essentials line, and an everyday line, with claims about performance, lightness, and daily comfort. The bands alternate text alignment left and right. Below them, two half-width service tiles sit side by side: a repair programme tile on the deep green tint and an outlet tile on pale grey, each with a heading and a short invented sentence. A three-column reassurance strip closes the main content: home delivery over a plain-numeral threshold, free returns and exchanges with a footnote asterisk, and secure payment in instalments, each column an icon placeholder over centred text, separated by hairlines, on warm paper.

## §7 Footer

The footer is ink ground with white type, four columns: an about column with five invented links and a contact email on the example domain followed by a short clause, a help column with six invented links, a shop column with four collection links, and a newsletter column with a heading in the pattern of follow our adventures, one invented sentence about product news and closed-loop design, an email input, and a subscribe button. A bottom row carries an invented copyright line with a year, the store name, and social links as text labels for five invented channels. Footer links transition colour over 200ms ease. The newsletter form does not submit anywhere; on submit, show an invented confirmation message in place.

## §8A Motion Table

Evidence labels: CDP means rendered capture, CSS means served stylesheet, JS means served script. Durations are milliseconds. The reference duration tokens are 100ms short, 200ms default, and 500ms long, all with ease unless stated.

| # | Movement | Trigger | From to | Duration / delay | Easing | Source | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|
| 1 | Announcement marquee groups translate left | Page load, infinite | translateZ(0) to translate3d(-100%, 0, 0) | 12000ms, no delay, infinite | linear | CDP, 6 events on load pass and 6 on media-blocked pass; CSS keyframes agree | Stop the loop, show the first pair statically |
| 2 | Consent modal fades in | First visit, script injects modal | opacity 0 to 1, visibility toggles | 500ms, no delay | linear | CDP, 1 event on media-blocked pass; CSS visibility 0s with opacity 0.5s linear agrees | Appear instantly |
| 3 | Mega menu panel rises | Hover or focus on top-level nav entry | opacity 0, translateY(-1.5rem) to opacity 1, translateY(0) | 200ms | ease | CSS menu-open keyframes at the default token | Appear instantly |
| 4 | Header ground solidifies | Scroll past hero or menu opens | transparent to solid background colour | 200ms | ease | CSS header wrapper transition | Instant |
| 5 | Header light treatment and borders | Scroll state change | filter, border-bottom-color, border-right-color | 200ms each | ease | CSS header transitions | Instant |
| 6 | Nav and footer link states | Hover, focus | colour and underline thickness | 200ms colour, 100ms underline | ease | CSS, all 200ms ease is the dominant transition | Instant |
| 7 | Hero slide change | Auto-rotate timer, counter, arrows | slide translation or snap scroll | 500ms | ease-in-out | CSS transform 0.5s ease-in-out; JS auto-rotate timer exists, interval unrecovered, use 5000ms | No auto-rotate, manual only, instant change |
| 8 | Tile image hover | Hover on category or collection tile | scale 1 to 1.03, opacity settle | 200ms | ease | CSS global transition | No scale |
| 9 | Drawer and submenu expand | Hamburger, caret tap | panel translation and opacity | 200ms | ease | CSS drawer transitions at default token | Instant |
| 10 | Search and cart panels | Icon click | opacity 0, translateY(-1.5rem) to settled | 200ms | ease | CSS menu-open keyframes reused | Instant |
| 11 | Loading spinner | Search or cart fetch state | rotation | 1400ms, infinite | linear, with a 1400ms ease-in-out dash companion | CSS spinner keyframes | Static label instead |
| 12 | Skeleton shimmer | Checkout or search loading | background position sweep | 4000ms, infinite | linear | CSS skeleton keyframes at the long token fallback | Static fill |
| 13 | Reveal on scroll for rich-text blocks | IntersectionObserver entry | opacity and translateY settle | 400ms opacity | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS opacity transition; JS observer present in theme scripts | Visible immediately |
| 14 | Button and input focus shadow | Focus | box-shadow | 100ms | ease | CSS short token, 8 occurrences | Instant |

Rows 1 and 2 are the only rendered-capture rows; every other row is CSS or JS measured because the capture sessions timed out on navigation before interaction states could run. That limit is part of the specification: do not present rows 3 to 14 as observed live.

## Responsive

Breakpoints measured in the served CSS: 749px and below is the small-screen branch, 750px and above the standard branch, 990px and above the wide branch, with a 1520px cap on the widest containers. At 749px and below: H1 and hero headings drop to 28px over 35px, H2 to 28px over 35px weight 600, H3 to 20px over 27px, body type rises to 18px over 25px, the header collapses to wordmark plus icons with the drawer hamburger, the hero slideshow becomes a smooth scroll-snap row with absolute text wrappers, category grids stack or snap-scroll, collection bands stack full width, service tiles stack, the reassurance strip stacks into one column, and the footer columns stack with the newsletter first. Between 750px and 989px the mega menu columns narrow and category grids run three across. At 990px and above the full five-tile grids and four-column footer apply. The marquee runs at every width. No horizontal overflow at 390px: tiles and bands are full-bleed by design, and the marquee container is the only element wider than the viewport, clipped by its bar.

Global reduced-motion rule for your build: under prefers-reduced-motion reduce, stop the marquee, disable auto-rotation, set all transition and animation durations to 0.01ms with one iteration, and make every reveal state visible without scrolling. The reference itself ships only a narrow branch that stills a few components; your global rule is an accessibility addition, labelled as such in code.

## What does not exist

No canvas, no WebGL, no audio, no parallax, no scroll-jacking, no custom cursor, no page-transition overlay, no dark-mode toggle, no product quick-buy on the homepage tiles, no price display on homepage tiles, no countdown timer, no chat widget in the homepage markup, and no visible autoplay pause button. The consent modal, cart notification, and predictive search panels exist as overlays only; there is no full cart page, checkout, account page, or product page in this specification. Anything beyond the homepage structure above is out of scope.

## Build

Build one self-contained HTML document with inline styles and scripts. Use semantic landmarks: header, nav with aria-expanded on menu buttons, main, section per band with aria-labelledby, footer. Hero video placeholders are figure elements with role img and an aria-label describing the invented scene, or real muted looping video elements with poster placeholders if you generate local media; either way no external files. Implement the marquee with duplicated groups and aria-hidden on the duplicates. Implement menus with buttons, not hover-only divs, closing on Escape and on focus leaving. Implement the slideshow with a timer that pauses on hover, focus, and reduced motion. Use the exact palette hex values and type scale from section 1, square corners, zero-gap grids, and the duration tokens 100ms, 200ms, and 500ms. A free stack is plain HTML, CSS, and vanilla JavaScript; no library is required, and a framework build must still ship the same single page with no runtime network calls.

## Verify

Check the built page against this list before calling it done. Header fields match the specification header exactly, with five tags on one line. The marquee loops seamlessly at 12000ms linear with no jump and no currency symbol in its messages. The header is transparent over the hero at load, solid after scrolling, and the negative 60px pull-up leaves no gap. All five mega menus open with the 200ms rise, close on Escape, and the drawer works at 390px with no horizontal overflow. The hero shows four numbered slides, auto-rotates, pauses on hover and focus, and the H1 appears once at 65px desktop and 28px mobile. Both category grids show five tiles, three collection bands and two service tiles follow, then the three-column strip and four-column footer. Every section 8A row is implemented with its duration, easing, and reduced-motion fallback, and rows 3 to 14 are not claimed as live-observed. Search the page source for the reference brand, collection, collaborator, and city names and confirm zero hits outside this specification header. Confirm no currency symbol or code, no non-example email or link, and no external asset request in the network panel.
