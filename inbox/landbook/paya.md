---
title: Fairway Film Room
sourceUrl: https://paya.ar
siteType: Music, Film & Entertainment
author: agot
tags: film production, scroll snap, video carousel, color sections, minimal portfolio
---

# Fairway Film Room

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional film production house. You reproduce layout, motion, and interaction behaviour faithfully from this specification, with entirely fictional branding and copy. Every measurement below is given in pixels, milliseconds, or hex values; where a value is marked "not recorded", choose a tasteful equivalent and do not invent a claim about the original.

## Goal

Build one self-contained page for "Fairway Film Room", a fictional film house specialising in sports-event coverage, audiovisual production, editing and animation, and digital content. The page is a vertical scroll-snap journey through five full-height colour fields. Each service section carries an auto-advancing, looping video carousel whose slides reveal a muted looping preview video and a centred title graphic on hover. A fixed corner navigation swaps between icon and text label states, the whole page background cross-fades as sections change, and a contact card rotates in over a dimmed backdrop when summoned.

## Rules

- Fictional everything: brand, project titles, client names, and contact details are invented. The only real reference is the sourceUrl in the header.
- All copy is written in English. The reference site is Spanish-language; describe its content in English and do not quote foreign-language copy.
- Media are labelled placeholder boxes: a still poster frame per slide, a hover video layer, and a title graphic layer. No photographs of people, no real logos, no external image URLs.
- Contact details use a placeholder domain written mid-sentence, for example hello at fairwayfilmroom.example written as hello@fairwayfilmroom.example inside a sentence, never as a bare final token. No phone numbers, no street addresses.
- No currency symbols and no amounts anywhere on the page.
- Motion values come from the capture record summarised in section 8A: rendered CDP events first, then measured CSS, then JavaScript literals. Respect prefers-reduced-motion as described there.
- The page must work as one static file with no build step. A carousel library and a small utility library may be loaded from a CDN; free alternatives are named in the Build section.

# Replica Specification

## §1 Palette and type

The palette is four flat colour fields plus black and white. There are no gradients, no shadows except the contact backdrop dim, and no rounded corners on the main surfaces.

- Deep green, the home field and primary ink on light fields: #377648.
- Acid yellow, the primary ink on green and lilac fields and the background of the editing section: #EAFF62.
- Lilac, the background of the digital-content section: #A983BF.
- Warm off-white, the background of the audiovisual section: #F9F5F1.
- Pure white #FFFFFF and near-black #111111 appear only inside placeholder media frames and form-like details; body text is always one of the four field colours.
- Text selection is black text on a transparent background.

Section colour mapping, in scroll order: landing is deep green #377648 with acid-yellow ink; sports coverage stays deep green with acid-yellow ink; audiovisual production flips to warm off-white #F9F5F1 with deep-green ink; editing and animation flips to acid yellow #EAFF62 with deep-green ink; digital content closes on lilac #A983BF with acid-yellow ink. The body background itself transitions between these fields over 500ms with ease whenever the active section changes, so the colour change is a cross-fade, not a cut.

Typography uses two fictional stand-ins for the original pairing: a wide variable grotesque for headings, navigation, and labels, set with font-variation-settings width 200 and weight 400, and a soft serif for the small navigation labels and longer text at weight 200 to 500. Section titles are 18px, line-height 1, letter-spacing 1.8px, uppercase, centred, with vertical padding of 3dvh above and 2dvh below. Home navigation links are 18px with 1.8px letter-spacing. Corner navigation labels are 14px serif, weight 500, letter-spacing 0.25px. The big landing logo is a 315px-wide wordmark graphic centred on the page. No body copy appears on the homepage beyond titles and navigation; the page is deliberately almost wordless.

## §2 Loading veil

On first load a fixed full-viewport veil in deep green #377648 covers the page at z-index 99999, with the 315px wordmark centred horizontally and positioned at 34dvh from the top, max-width 70 percent on narrow screens. The veil is removed once loading completes; its fade duration was not recorded, so use a 400ms opacity fade and then remove it from the layout. Under prefers-reduced-motion, remove it instantly with no fade.

## §3 Fixed corner navigation

Four fixed corner links frame every viewport, each 44px tall, z-index 100, coloured to match the active section ink:

- Services: top 16px, left 16px.
- Archive: top 16px, right 16px.
- About: bottom 9px, left 16px.
- Contact: bottom 16px, right 16px; this one opens the contact card instead of navigating.

Each link contains a small SVG glyph and a text label. In the resting state only the glyph shows; the label sits absolutely positioned at opacity 0. On hover the glyph fades to opacity 0 and the label fades to opacity 1, with an underline on the landing section. The swap has no measured transition duration in the CSS census, so it reads as an instant swap; implement it as an instant swap to match, or at most a 150ms fade, and note the choice. Right-side labels anchor to the right edge; the contact label sits 16px from the top of its link box, the about label 11px.

On the landing section the state inverts: labels are visible and glyphs hidden, because the landing already shows the big wordmark. A small centred logo mark sits at top 16px, left calc(50 percent minus 28px), on inner pages; it is hidden on the homepage. Ink colour for all four links follows the active section: acid yellow on green and lilac fields, deep green on off-white and acid-yellow fields, cross-fading with the body background over 500ms ease.

## §4 Landing section

The landing is 75dvh tall, scroll-snap aligned to start, acid-yellow ink on the green field. The big wordmark block has padding 25dvh above and 14dvh below, the 315px logo centred. Beneath it, a horizontal home navigation row spans 70 percent of the width up to a 1000px maximum, links spread with space-between: four uppercase anchor links naming the four services, separated by small separator glyphs nudged 2px down. Hovering a link underlines it. Clicking a link smooth-scrolls the snap container to that section. There is no headline, no paragraph, and no call-to-action button; the wordmark and the four service names are the entire landing content.

## §5 Service sections and carousels

Four service sections follow, each with a centred 18px uppercase title preceded by a small inline icon with 8px right margin, then a full-width carousel. Heights: sports coverage 80dvh snap-centre, audiovisual 80dvh snap-centre, editing and animation 80dvh snap-centre, digital content 89dvh snap-end and position relative, carrying a go-to-top chevron centred 16px from its bottom edge, acid yellow at rest and deep green on hover.

Each carousel is a looping, centre-focused slider: one slide per view, auto-width slides 650px wide, 16px gaps, no pagination dots, arrows enabled but invisible as buttons. The arrow hit-zones are full-height strips on each side, width calc(50 percent minus 340px), with no background at rest; on hover the left strip shows a left-arrow graphic 16px from the left edge, vertically centred, and the right strip mirrors it. Slides advance automatically and pause on hover. Autoplay intervals differ per section, in scroll order: 2000ms, 3000ms, 2500ms, 3500ms. Every slide change animates the track transform over 400ms with ease; this is the single most repeated rendered event in the capture record, eighty-seven identical transitions, so treat 400ms ease as the signature motion of the page.

Slide composition, twenty-one slides in total across the four carousels, roughly five per section: a still poster placeholder filling the slide width at natural aspect, a muted looping preview video layered absolutely over it at display none, and a title graphic centred at 50 percent / 50 percent with translate minus 50 percent, max-height 230px, also hidden. On slide hover, the video layer displays above the poster and begins playing from the start, muted, looping, inline; the title graphic displays above the video. On mouse leave, the video pauses and resets to time zero, and both layers hide. The swap is a display toggle with no fade; the only transition on the slide element itself is all properties 500ms ease, which governs colour inheritance rather than the media swap. Videos preload nothing until first hover, so the page does not download preview media up front. Each slide is a link to a fictional project page; the link text is empty and the title graphic carries the project name as artwork.

Invent five fictional project titles per carousel in the same spirit: a golf cup film, a continental championship recap, a corporate tournament piece, an electric-vehicle launch spot, a bank-sponsored food route series, a sportswear runner campaign, a delivery-app future film, a short documentary, and similar. Keep them as title-graphic labels on placeholder boxes, never as real brand names.

## §6 Scroll behaviour and section detection

The page scrolls inside a container with scroll-snap-type y mandatory; sections snap as listed above. An IntersectionObserver with threshold 0.4 watches every section; when a section becomes at least forty percent visible, the body background colour is set to that section's field colour and a section class is swapped on the body, which recolours the corner navigation, titles, and icons. The body background transition is 500ms ease, so scrolling produces a slow colour cross-fade behind the snapping sections. Anchor links smooth-scroll the container to the target section's offset top. Returning to the landing clears any hovered state on slides. There is no parallax, no scroll-linked transform, and no reveal-on-scroll animation on the homepage; sections are simply present.

## §7 Contact card overlay

Clicking the contact corner link opens a fixed full-viewport overlay. A backdrop layer in deep green fades from opacity 0 to 0.5 over 300ms ease. A contact card 470px wide, positioned with its bottom at 40dvh and left at calc(50 percent minus 200px), starts translated 100dvh below its resting place and rotated minus 10 degrees; it animates to translateY 0, still rotated minus 10 degrees, over 500ms with cubic-bezier(.56,.56,.4,1.13), a slight overshoot ease that makes the card swing up and settle tilted. The card is a placeholder graphic: wordmark, a hello address at the fictional domain written inside a sentence, a social handle, and two contact rows rendered as labelled placeholders with no real numbers. Clicking the backdrop reverses the sequence: backdrop and card classes are removed, the card swings back down over the same 500ms, and the overlay container is hidden after a 500ms delay. The overlay sits at z-index 999 when open and minus 999 when closed, opacity 0. Escape-key handling was not recorded; adding it is acceptable but must not change the visual sequence.

## §8A Motion Table

Capture outcome, stated plainly: CDP capture succeeded on the first attempt and recorded 87 animation events, every one of them the carousel track transform transition at 400ms ease with zero delay. Mobile emulation at 390 by 844 reported no horizontal overflow and no h1, because the homepage has no h1 element. Rows below are labelled by source: CDP rendered, CSS measured, or JS literal. Anything not observed is written as not recorded.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Carousel track, autoplay or arrow click | transform, slide to slide | 400ms, delay 0, autoplay intervals 2000 / 3000 / 2500 / 3500ms per section | ease | CDP rendered, 87 events; JS literal for intervals |
| 2 | Body background, section change at 40 percent visibility | background-color, field to field | 500ms | ease | CSS measured |
| 3 | Contact backdrop, open and close | opacity 0 to 0.5 | 300ms | ease | CSS measured |
| 4 | Contact card, open | transform translateY(100dvh) rotate(-10deg) to translateY(0) rotate(-10deg) | 500ms; close hides container after 500ms delay | cubic-bezier(.56,.56,.4,1.13) | CSS measured; JS literal for close delay |
| 5 | Corner nav glyph and label, hover | opacity swap | not recorded, instant in census | not recorded | CSS measured states only |
| 6 | Slide hover media | video and title display toggle, video play / pause and reset | instant | none | CSS measured; JS literal |
| 7 | Arrow hit-zone hover | arrow graphic appears at 16px inset | instant | none | CSS measured |
| 8 | Mobile section slider, arrow tap | slide change, body class swap recolours field | 300ms | library default, not recorded | JS literal |
| 9 | Accordion on inner services page, header click | max-height 0 to 660px, padding, title translateY 78px, icon rotate 45deg | max-height 500ms, padding 300ms, title and icon 300ms | ease | CSS measured; component absent from homepage shell |
| 10 | Marquee track on inner pages | transform translateX(0) to translateX(calc(-1 * scroll width)), pauses on hover | 30000ms default, linear infinite | linear | CSS measured; absent from homepage shell |
| 11 | Carousel loading spinner | rotate keyframes | 1000ms linear infinite | linear | CSS measured, library default |
| 12 | Pagination dot, if enabled | transform | 200ms | linear | CSS measured, library default, dots disabled here |
| 13 | Loading veil removal | opacity | not recorded | not recorded | not recorded |

Reduced-motion fallback: the original stylesheet contains no prefers-reduced-motion block, which is itself a finding. In the replica, under prefers-reduced-motion, disable carousel autoplay, remove scroll-snap, make the body background change instant, and have the contact card appear without the swing. State this divergence in a code comment.

Library notes: the original uses a looping carousel library with autoplay, centre focus, and auto-width slides, plus a utility library for class toggling and smooth scrolling. Free alternatives with the same behaviour: Splide or Swiper for the carousel, and vanilla JavaScript with IntersectionObserver for everything else; no animation framework is needed because every motion is a CSS transition or a library slide.

## Responsive

Breakpoints measured in the stylesheet: 1600px, 1024px, 720px, and 600px max-width. Below the mobile breakpoint the four service sections become a single swipeable slider instead: one section per view, adaptive height, 300ms slide speed, touch disabled in favour of left and right arrow controls, no pager. Changing the mobile slide swaps a body class that recolours the whole field and the control bar: first slide green field with acid-yellow controls, second slide off-white, and so on through the same four field colours. A title strip above the controls highlights the active service name in the field ink colour, transitioning colour over 500ms ease; arrows are bordered boxes whose border and glyph fill transition over 500ms ease. The small logo in the mobile slider header also transitions over 500ms ease. On mobile, preview videos play when their slide is vertically centred in the viewport within a 120px margin, and pause and reset when it leaves that band; this replaces hover, which does not exist on touch. The contact card narrows to fit small screens; exact mobile card width was not recorded, so use calc(100 percent minus 32px) with the same minus 10 degree tilt. CDP mobile emulation confirmed no horizontal overflow at 390px width.

## What does not exist

- No hero headline, sub-headline, or call-to-action button; the landing is wordmark plus four links.
- No footer navigation columns, newsletter form, or social icon row on the homepage; contact lives in the overlay card.
- No pricing, testimonials, client logo wall, statistics, or FAQ on the homepage.
- No pagination dots, progress bar, or slide counter on the carousels.
- No parallax, cursor follower, preloader percentage, or page-transition curtain beyond the loading veil.
- No dark-mode toggle; colour is dictated by section, not by user preference.
- No search, language switcher, or cookie banner in the captured homepage shell.

## Build

One static HTML file with embedded CSS and JavaScript. Structure: loading veil, fixed corner navigation, scroll-snap container holding five sections, contact overlay. Carousels: use Splide from CDN with type loop, perPage 1, focus centre, autoWidth true, trimSpace false, gap 16px, speed 400, easing ease, autoplay with the four intervals above, pauseOnHover true, arrows true, pagination false; Swiper with equivalent options is an acceptable free alternative. Section detection: IntersectionObserver threshold 0.4 setting body background and section class. Hover video: mouseenter plays, mouseleave pauses and resets currentTime to 0; preload none. Mobile: below 720px, swap to the single-slider layout with arrow controls and centre-band video playback. Placeholder media: CSS boxes with diagonal hatch or flat field tints, labelled with the fictional project title and the words poster frame, hover preview, and title graphic. Fonts: any wide variable grotesque and soft serif from a free font CDN, named as stand-ins in a comment.

## Verify

- Scroll slowly through all five sections: background cross-fades over about half a second, corner navigation recolours, sections snap.
- Wait on each carousel: slides advance at 2000, 3000, 2500, and 3500ms respectively, each move taking 400ms; hovering pauses autoplay.
- Hover a slide: preview layer and centred title appear, video plays muted; leave and it pauses and resets.
- Hover the left and right edges of a carousel: arrow graphics appear 16px from the edges; clicking moves one slide.
- Hover each corner link: glyph swaps to label; on the landing, labels show by default.
- Open contact: backdrop dims to half opacity over 300ms, card swings up tilted minus 10 degrees over 500ms with slight overshoot; click backdrop and it swings away.
- Resize to 390px wide: single mobile slider, arrow controls, no horizontal overflow, centred slide video plays.
- Enable prefers-reduced-motion: no autoplay, no snap, instant colour change, card appears without swing.
- Search the file for the real brand name outside the header sourceUrl: zero hits; no currency symbols; no phone numbers.
