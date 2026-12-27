---
title: Paperplane Works — Identity, Packaging and Store Design
sourceUrl: https://studionewwork.com/
siteType: Agency & Studio
author: agot
tags: creative-studio, fullscreen-slider, minimal, identity-design, fade
---

# Paperplane Works — Identity, Packaging and Store Design

## Role

You are a senior front-end engineer rebuilding a single-screen studio site for a fictional creative studio, from this specification alone. Every name, client, place, and line of copy is invented; never substitute real ones. Placeholder box means a labelled neutral box with the stated aspect ratio and caption, never fetched photography. Placeholder video means a labelled neutral panel with a play glyph and caption, never a hotlinked clip.

## Goal

Build one quiet, full-viewport homepage that behaves like a gallery wall with a single framed piece at a time. A small centred wordmark sits at the top, one large project image or video fills the middle of the screen on a white ground, a one-line caption naming the fictional client and discipline sits at the lower left, a slide counter sits centred at the bottom, and an Info button sits at the lower right. The piece cross-fades to the next project every few seconds, clicking the left or right half of the screen steps backward or forward with custom cursor glyphs, and Info opens a full-screen white overlay with one large centred sentence about the studio and two contact links at the bottom. There is no scrolling, no menu, no grid, and no other page. Motion is almost entirely one fade: a 300ms slide cross-fade and a 500ms info overlay fade, both on the same gentle ease-out curve family, with 400ms opacity hovers, each with a reduced-motion fallback.

## Rules

- One screen only, exactly one viewport tall, no page scroll in either direction. The project slider, the info overlay, and the counter are the whole interface.
- No prices, no checkout, no account system, no search, no blog, no newsletter form, and no contact form anywhere on the page.
- All project imagery and video are labelled placeholder boxes or placeholder video panels with captions naming what the final artwork would show. Do not hotlink media and do not draw photorealistic people.
- Contact address, where shown, is hello@paperplane-works.example, followed by a comma in running text so it never ends a sentence; the overlay shows it as a Contact link rather than printed text.
- Never add a currency symbol or a currency code, and never show a telephone number.
- The slider must work by click, by keyboard arrow keys, and by touch swipe, and must pause autoplay while the info overlay is open, while the tab is hidden, and while the pointer is down.
- Content must be visible if JavaScript fails: the first project, its caption, the counter reading 1 of 27 in words or numerals, and the info sentence must all render without scripting, with the overlay reachable by a plain anchor fallback.
- Keep the palette exact. White, black, and one deep blue carry the identity; the blue appears only in small form and accent details inherited from the source stylesheet, never as a background wash.

# Replica Specification

## §1 Palette and type

Palette, measured from the source stylesheet and used verbatim:

- Gallery white #ffffff: page ground, info overlay ground, loader ground in the source.
- Ink black #000000: wordmark, caption, counter, info text, links, buttons.
- Deep studio blue #1a4192: form underlines, custom input rings, and small accent details in the source stylesheet; in this replica it appears only as the focus outline colour and the active counter separator tint if needed, never as a fill.
- Warm grey #9b9b9a: hairline borders in the source utility classes.
- Pale grey #d4d4d4: placeholder text tone in the source form styles.
- Cream #f7f6f3 and light grey #f4f4f4: utility background tones in the source stylesheet, unused on this screen except as placeholder box fills.
- Error red #fb0000 exists in the source stylesheet for form errors; there is no form here, so it must not appear.

Type, two families with system fallbacks, never fetched from a font service in the replica:

- Body and caption: a neutral grotesque in the spirit of a Swiss sans, fallback Yu Gothic Medium, Hiragino Kaku Gothic ProN, YuGothic, sans-serif in the source stack, reflecting the studio's Japanese design roots. Base size 14px on desktop, 12px in the smaller tier, line-height 1 for the shell and 1.8 for paragraphs, letter-spacing 0.02em to 0.04em, font smoothing antialiased, proportional alternate glyphs enabled.
- Display accent: a condensed display sans in the spirit of a poster grotesque, fallback sans-serif, used in the source for labels and page titles at 12px to 13px with 0.03em letter-spacing; in this replica it may set the wordmark if the wordmark is typeset rather than drawn, otherwise it stays unused.
- Info sentence: the body grotesque at 30px with 42px line-height and 0.3px letter-spacing on desktop, 16px with 20px line-height and 0.48px letter-spacing on mobile, centred, padded 8vw on each side.
- Caption, counter, and Info button: 14px, line-height 26px, letter-spacing 0.42px on desktop; caption drops to 10px on mobile.

## §2 Shell layout

The document is one viewport tall using a custom viewport-height unit set from script, height calc(var(--vh, 1vh) * 100), so mobile browser chrome does not crop the frame. Overscroll behaviour is none. The header is absolutely positioned at the top, full width, z-index 1000; the wordmark is centred horizontally, 22px from the top, drawn as a small horizontal logo about 22px tall on desktop and 16px on mobile, rendered in the replica as a typeset fictional wordmark or a simple drawn mark with the studio name as its accessible label. The main region fills the viewport. Each project slide is a full-viewport flex row, vertically centred, position relative, width 100 percent. Inside, the media frame is 90vw wide and 67vh tall on desktop, 92vw wide on mobile, centred with automatic margins; the image or video inside fills the frame with object-fit contain, centred, so artwork is never cropped and white space absorbs every aspect ratio. The caption is absolutely positioned 35px from the bottom and 36px from the left on desktop, z-index 1000; on mobile it moves to 80px from the bottom, spans the full width, centres, and pads 5.3vw on each side. The counter is centred horizontally, 35px from the bottom on desktop and 22px on mobile, reading current over total, for example 1/27. The navigation sits at the bottom right, z-index 1000; the Info button pads 15px top, 20px sides, 35px bottom on desktop and 22px bottom on mobile, so its text baseline aligns with the counter.

## §3 Project slider

Twenty-seven fictional projects cycle in a loop. Each slide holds one placeholder box or placeholder video panel and one caption of the form Client name, discipline, with an optional Visit link on website projects. Invent all twenty-seven in the same mix as a real identity practice: store design, collaboration logo and label design, website design, branding with exterior signage and packaging, brand identity and packaging for a footwear collaboration, apparel graphics, cafe naming and identity, signage, a wall calendar, a general store identity, book design, jewellery identity and packaging, a pool hall identity and website, editorial design for a journal, content creation and photography, and a tea brand identity. Three of the twenty-seven are video pieces; the rest are stills. Placeholder captions name the artwork, for example Placeholder: store interior photograph, warm wood shelving, and Placeholder video: website walkthrough, muted loop. Only the active slide's video plays; on slide change every video pauses, and when a transition ends all videos rewind to zero and the newly active one plays, muted, looping, inline. Autoplay advances every 5000ms. The cross-fade runs 300ms with cross-fade enabled so the outgoing and incoming pieces overlap rather than dipping through white. Click zones are invisible full-height halves over each slide, z-index 500: the left half steps back with a previous-arrow cursor glyph, the right half steps forward with a next-arrow cursor glyph, each glyph a small custom cursor image with automatic fallback; on mobile each zone narrows to 25 percent width at its edge so the centre stays free for swipe. The counter updates on every change. Clicking the wordmark returns to the first slide, or closes the info overlay if it is open.

## §4 Info overlay

The Info button toggles a fixed full-viewport white overlay, z-index 800, below the header and navigation so the wordmark and Info button stay visible above it. Closed state is opacity 0 and visibility hidden; open state is opacity 1 and visibility visible; both properties transition over 500ms on cubic-bezier(0.215, 0.61, 0.355, 1). Inside, a flex container centres one sentence, fictional copy in the same spirit: We are a forward-thinking creative studio in a large coastal city, rooted in Japanese design practices and enduring aesthetics. Line breaks are deliberate on desktop, with extra breaks appearing only on small screens. At the bottom centre, 35px from the bottom on desktop and 22px on mobile, a contact row holds two links with 10px horizontal margins: Contact, pointing to hello@paperplane-works.example, as a mail link, and Social, an inert external-style link. While the overlay is open the body carries an opened state class, the wordmark becomes a pointer cursor, autoplay pauses, and Escape or a second Info press closes the overlay. Focus moves into the overlay on open and returns to the Info button on close.

## §5 Loading behaviour

The source shell renders empty and fills the slider from a project feed after load; the replica must not copy that fragility. Render the first slide, caption, and counter in the initial document, then enhance. A brief white loader with the centred wordmark exists in the source markup but is commented out and its fade is a 1000ms opacity and visibility transition on the same ease-out curve; do not build a loader. Instead, fade the first piece in once its placeholder is laid out, and add a loaded state to the body after the first image loads or after a 5000ms safety timeout, whichever comes first, mirroring the source timing where a fast first image waits 500ms and a slow one waits 1000ms before the loaded state. Nothing may block interaction while waiting.

## §8A Motion Table

Capture honesty: live capture of the reference ran in a headless browser through a chain proxy. Standard, interact, media-block, commit, and long-wait variants were attempted against the live site; the document load event never fired and the project feed request did not complete through the proxy within the capture windows, so the slider never populated and those runs recorded zero genuine events. The successful variant fulfilled the index, stylesheet, script, and project feed from locally fetched copies of the same files, blocked media, image, and font requests, and disclosed here; it recorded 12 genuine animation events across two runs of the same variant, with no consent, loader, spinner, player, skeleton, challenge, or shimmer artefacts among them. Autoplay did not advance during capture, most likely because blocked media prevented the active piece from signalling readiness, so the autoplay row is labelled JS-measured and untriggered rather than CDP-rendered. Rendered easing is reported where capture observed it; declared easing is reported where only code was read. Note the rendered slide fade easing is the browser default ease, because the slider library sets duration without a timing function, while the declared stylesheet curve cubic-bezier(0.215, 0.61, 0.355, 1) governs links, buttons, and the info overlay.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Slide cross-fade on next, previous, or autoplay | opacity of outgoing and incoming slides, cross-fade overlap | 300ms | ease, rendered; library speed setting 300, declared | CDP-rendered, 6 events across 3 steps |
| 2 | Info overlay open and close | opacity 0 to 1 and visibility hidden to visible, reversed on close | 500ms | cubic-bezier(0.215, 0.61, 0.355, 1), rendered | CDP-rendered, 4 events |
| 3 | Info button hover and press | opacity 1 to 0.6 on hover and active | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1), rendered | CDP-rendered, 2 events |
| 4 | Link hover, caption Visit and overlay contact links | opacity 1 to 0.6 | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1), declared | CSS-measured, untriggered |
| 5 | Autoplay advance | slide index increments, loop wraps from last to first | every 5000ms | not applicable | JS-measured, untriggered in capture |
| 6 | Video handling on slide change | all videos pause before change; on transition end all rewind to 0 and active video plays | tied to 300ms fade | not applicable | JS-measured |
| 7 | Counter update | text current over total, for example 2/27 | instant on change | not applicable | JS-measured, observed in capture state |
| 8 | Wordmark click | return to first slide, or close overlay if open | 300ms fade or 500ms overlay fade | as rows 1 and 2 | JS-measured |
| 9 | Loader fade in source stylesheet | opacity and visibility to hidden when body loaded | 1000ms | cubic-bezier(0.215, 0.61, 0.355, 1), declared | CSS-measured, element commented out in markup, do not build |
| 10 | Hamburger bars in source stylesheet | transform rotate to cross and background-color, opened state | 200ms | cubic-bezier(0.215, 0.61, 0.355, 1), declared | CSS-measured, element absent from homepage, do not build |
| 11 | Slider pagination and bullet transitions in library stylesheet | opacity 300ms; bullet transform and position 200ms | 200ms to 300ms | default ease, declared | CSS-measured, no pagination in this design, do not build |
| 12 | Keyframe library in source stylesheet | fade-in and fade-out display and opacity steps, indicator height 0 to 40px, ticker translateX 0 to -50 percent | unassigned on this screen | declared | CSS-measured, unused on homepage, do not build |

Duration census from the custom stylesheet: 200ms, 400ms, 500ms, and 1000ms, all on the single curve cubic-bezier(0.215, 0.61, 0.355, 1), an ease-out cubic. The slider adds 300ms at default ease and a 5000ms autoplay delay from script. No stagger, no spring, and no scroll-driven motion exists on this screen. An autofill background transition of 5000 seconds in the source form styles is a browser-quirk suppression hack, excluded from the motion census and not replicated. The library preloader spin keyframe is a spinner artefact, excluded.

Reduced motion: the source ships no reduced-motion stylesheet block, so the replica must add one. Under prefers-reduced-motion, disable autoplay entirely, swap slides instantly with no cross-fade, open and close the info overlay instantly, remove hover opacity transitions, and keep videos paused on their captions until the visitor presses play.

## Responsive

Breakpoints measured from the stylesheet: maximum width 900px and maximum width 600px, plus hover-capable pointer refinements. The shell adapts by shrinking rather than reflowing: media frame 90vw to 92vw, caption from lower-left 14px to centred 10px at 80px from the bottom with 5.3vw side padding, counter and contact row bottom offset 35px to 22px, Info button bottom padding 35px to 22px, info sentence 30px over 42px to 16px over 20px with extra small-screen line breaks, wordmark height 22px to 16px, click zones from 50 percent halves to 25 percent edge strips. Mobile capture at 390 by 844, under the disclosed fulfil-local variant, recorded 27 slides populated, counter 1/27, caption font 10px, info sentence font 16px, and document scroll width equal to the 390px viewport with no horizontal overflow. The custom viewport-height unit must update on resize and orientation change so the frame, caption, and counter never collide with mobile browser chrome.

## What does not exist

No scrolling page, no menu, no hamburger in the replica, no project grid or index page, no case-study pages, no about page beyond the info overlay, no contact form, no prices, no currency, no checkout, no account or login, no search, no blog, no newsletter, no pagination bullets, no loader in the replica, no cookie banner, and no real client names, logos, photography, or video. Form, modal, grid, and utility styles exist in the source stylesheet as a shared studio template and must not be built. The Visit links on website projects are inert in the replica.

## Build

Single self-contained screen, semantic landmarks, one h1 carrying the wordmark. Use a slider library with fade effect, loop, autoplay, and keyboard and touch support, for example Swiper with effect fade, crossFade true, speed 300, autoplay delay 5000; the free alternative is a hand-rolled cross-fade with two stacked frames, a timer, and pointer and keyboard handlers, which is entirely sufficient at this scale. Project data as a local array of twenty-seven fictional entries with media type, placeholder caption, client line, and optional visit flag; render the first entry server-side or in static markup, then enhance. Videos as placeholder panels with a play glyph; if real muted clips are ever supplied, only the active one plays and all pause and rewind on change exactly as specified. Custom cursor glyphs for the click zones as inline SVG data with automatic fallback. Viewport-height custom property updated on load and resize. No external requests of any kind.

## Verify

Check at 1920 by 1000 and 390 by 844: exactly one viewport tall with no scroll and no horizontal overflow, wordmark centred at the top, media frame 90vw by 67vh desktop and 92vw mobile with artwork contained never cropped, caption lower-left desktop and centred mobile, counter centred reading 1/27, Info button lower right. Step forward and back by click zones, arrow keys, and swipe; confirm the 300ms cross-fade, counter updates, loop wrap from 27 to 1, and autoplay advancing every five seconds while pausing with the overlay open. Open and close Info; confirm the 500ms fade, centred sentence, contact row, Escape handling, and focus return. Click the wordmark to return to the first slide. With JavaScript disabled, the first project, caption, counter, and info sentence are present. With reduced motion emulated, autoplay is off and every change is instant. Confirm no currency symbol, no printed telephone number, no real names, and the contact address never ends a sentence.
