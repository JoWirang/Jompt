---
title: Velour Static — One Album, Replayed in Keys
sourceUrl: https://www.consumedinkey.com/
siteType: Music, Film & Entertainment
author: agot
tags: album microsite, full-screen video, piano reimagining, story timeline, vinyl release
---

# Velour Static — One Album, Replayed in Keys

## Role

You are a senior front-end engineer and motion designer building a single-page album microsite for a fictional collaboration: a pianist has composed new piano pieces inside and over a decades-old minimal electronic album, track by track, and the page announces the result as a digital release and a deluxe triple vinyl. You care about exact measured motion values, honest labelling of evidence, enormous quiet typography over black, and full-screen film and photography doing the persuading while the interface stays almost invisible. The page should feel like a gallery wall that happens to sell a record.

## Goal

Build one self-contained page recreating the reference structure and behaviour: fixed corner navigation that never leaves the screen; a full-viewport hero film; an intro statement in display type; a full-viewport promo film section with a custom cursor label; a three-slide full-viewport image slider with invisible half-screen arrows and a slide counter; a product section listing ten tracks in two columns beside the release date and format; a long story section told as six dated chapters; a closing listen call to action; and a links and credits overlay. All copy, names, dates, track titles, and links are invented for the fictional brand in the title. Films and photographs appear as labelled placeholder panels with slow animated washes, never as copied or hotlinked assets.

## Rules

- Invent every word of visible copy. Do not reuse any real artist name, label name, album title, track title, slogan, date pairing, credit name, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder panels with short text labels for every film, photograph, sleeve image, and logo mark. A placeholder states what belongs there, for example a hero film placeholder, and keeps the aspect ratio and full-bleed treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example a label address at the example domain followed by more words. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere; the record is announced, never priced.
- Motion values in section 8A are measured, not decorative guesses. Implement durations in milliseconds, delays, and easing curves as written. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus rendered capture sessions that loaded the page at desktop and phone sizes, scrolled it with a real wheel, hovered its corners, clicked the slider halves, and recorded the animations the browser actually started. There was no freehand live browsing session. The slider slide transition was recorded rendered; the scroll reveals, mouse-follow labels, and credits overlay run on a script animation engine that sets inline styles frame by frame, so they produced no browser animation events and are specified from the served interaction data, labelled JS-measured. The hero and promo films are described from the served markup and their observed paused and playing states.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Commerce honesty is part of the design. Listen and buy actions are invented links to the example domain; they never open a real store, never collect payment details, and never imply a real release exists behind the page.

# Replica Specification

## §1 Palette and type

The page is black and white with almost nothing between. Use these exact values:

- Stage black: #000000, the ground of the intro, film, slider, product, and story sections and of the credits overlay.
- Paper white: #FFFFFF, all display type, body copy, corner navigation, and the hero section ground before the film covers it.
- Soft white: #FAFAFA, secondary panels and placeholder washes on black.
- Hairline grey: #DDDDDD and #CCCCCC, dividers inside the credits overlay and disabled states.
- Mid grey: #C8C8C8, muted labels and the open-menu ground in utility states.
- Charcoal: #222222 and #333333, raised surfaces and the active slider dot in utility states.
- Link blue: #3898EC with deepened partners #0082F3 and #2895F7, reserved for focus outlines and form utility states only, never for display type.
- Signal red: #EA384C, reserved for form error utility states only; it should never be visible in the resting design.
- Film placeholder washes: slow gradients between #111111, #1E1E1E, and #2A2A2A so placeholder panels read as dark footage rather than empty boxes.

Typography is one neutral grotesque in a single weight. Free alternatives with the same feel are Inter, Helvetica Now substitutes such as Arimo, or Public Sans. Display type is enormous and calm: about 85px at a 1920px viewport, weight 400, line height 1.0, letter spacing near zero, used for the intro statement, the release date, the format line, the story heading, each chapter year, and the closing call to action. On a 390px phone the same display size computes to about 30px, so size it fluidly with a clamp or viewport-relative unit that lands on both values. Body copy is about 21px at desktop, weight 400, line height 1.25, letter spacing 0.04em. Track rows, corner navigation, and credits use 15px to 17px at line height 1.3. Small labels such as the audio eyebrow and slide counter are 13px to 14px, uppercase where noted, with widened tracking. Antialiased font smoothing is applied globally, and text selection inverts to white on black.

Spacing is architectural. Every major section is exactly one viewport tall except the story, which runs about two viewports. The side gutter is about 21px at desktop, expressed in the reference as a small em-based padding, and 16px on mobile. Sections pad about 68px at top and bottom so content clears the fixed corner navigation. Corners are square everywhere except the round slider dots in utility states. There are no shadows and no cards; depth comes from film, photography, and the black ground. Dividers, where they exist at all, are one-pixel hairlines in white at low opacity.

## §2 Fixed corner navigation

Four corners stay fixed above every section, white text with mix-blend difference so they invert over bright film frames. Top left: the two fictional artist names joined by an ampersand. Top right: the fictional album title. Bottom left: a listen and buy action separated by a vertical bar. Bottom right: the fictional label name above a links and credits action. Each corner link is a rollover pair: the label is duplicated inside an overflow-hidden wrapper and rolls upward on hover, specified in section 8A. Plain links without the rollover fade to seventy-five percent opacity on hover instantly, with no transition, exactly as measured. The links and credits action opens the overlay in section 9; the listen and buy action is an invented example-domain link. On mobile the corners shrink to 13px and the label name hides, leaving artists, title, listen, and credits.

## §3 Hero film and intro statement

The first viewport is a full-bleed looping film placeholder, muted, autoplaying, covering the screen with a poster frame behind it; a portrait crop of the same film serves narrow screens. No headline sits on the hero: the corner navigation and the film are the whole composition. Scrolling brings the intro section, black ground, one display-size statement paragraph announcing the fictional collaboration in three or four lines, followed by a smaller release line naming the invented date and formats. The statement reveals with the long opacity fade in section 8A as it enters the viewport, and fades back as it leaves, so scrolling feels like a slow crossfade between gallery walls. A scroll-snap rhythm is suggested by the section heights but the page scrolls freely; do not trap the wheel.

## §4 Promo film section

The next viewport is the promo film: a wide film placeholder centred on black with an audio eyebrow label above it and a custom cursor label that follows the pointer inside the section, reading as an invitation to play with sound. Clicking the film toggles a simulated playing state: the placeholder wash brightens, a thin progress line grows along its bottom edge, and the cursor label switches to a pause invitation. The film itself is represented by the animated wash and a centred label naming the fictional promo; a poster frame shows before first play. The cursor label movement is smoothed by the script engine and specified in section 8A; on touch devices the label becomes a static centred pill. Nothing autoplays with sound, ever.

## §5 Image slider

A full-viewport slider holds three invented sleeve and studio photograph placeholders. The left and right halves of the screen are invisible arrow zones with the native cursor hidden and a custom cursor label showing a previous or next arrow glyph that follows the pointer. Clicking a half slides the next or previous image over the current one with the 500ms transform transition recorded in capture, easing cubic-bezier(0.77, 0, 0.175, 1). The slider autoplays on a 4000ms delay and loops infinitely, pausing while the pointer rests on it. A counter in one corner reads the current slide against the total, for example one dash three, updating on every change. The dot navigation exists in the markup but is rendered at zero size, so do not show dots; the counter and cursor labels are the only controls. Keyboard arrows move the slider when it is focused, and the whole section is labelled for assistive technology as a carousel with three slides.

## §6 Product and track listing

The product section is one viewport on black. The top row pairs the release date in display type with the format line, for example a deluxe triple vinyl, also in display type. Below, the availability sentence repeats in body size with a note that the fictional packaging uses recycled materials. The track listing occupies two columns of five rows; each row pairs a side-and-number code in mono, such as A1, B1, B2, with an invented track title carrying a shared suffix that signals the piano treatment. Rows reveal with the staggered opacity fades in section 8A. Hovering a row brightens it instantly; rows are not links and do not play audio. On mobile the two columns stack into one list of ten and the date and format lines stack above them.

## §7 Story chapters and closing call

The story section runs about two viewports. It opens with a display-size heading announcing the long story of the fictional album and one body paragraph crediting an invented executive producer. Six dated chapters follow in a two-column grid: each chapter pairs a display-size year with two to five body paragraphs, the years spanning roughly three decades in invented steps. The longest chapter, the pandemic-era turning point in spirit, carries the most paragraphs and may repeat its opening in a second column exactly as a printed programme would. Chapters reveal on scroll with the fades and small rises in section 8A. The page closes with one display-size call to action in three short sentences urging the visitor to forget the story and listen, acting as an invented example-domain link, followed by the availability line once more. There is no footer beyond the fixed corners and the credits overlay.

## §8A Motion specification

Trust order for this table: rendered capture first, then served CSS, then served JavaScript interaction data. Durations are milliseconds. Every row names its trigger and its reduced-motion fallback; the global rule in the Responsive section applies on top. The reference interaction engine animates inline styles frame by frame, so most rows produced no browser animation events in capture; those rows are labelled JS-measured and their durations and easings come from the served interaction definitions, where ease means the engine standard curve and outQuart means a fast-out quartic curve, implemented here as cubic-bezier(0.165, 0.84, 0.44, 1).

| # | Element and movement | Timing | Easing | Trigger | Evidence | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | Slider image slide-over: transform across the full viewport width | 500ms | cubic-bezier(0.77, 0, 0.175, 1) | Click left or right half, keyboard arrow, autoplay | CDP-rendered | Images crossfade instantly |
| 2 | Slider autoplay advance | 4000ms delay, infinite loop | Same slide curve as row 1 | Timer, paused on hover | JS-measured from slider settings | No autoplay; manual only |
| 3 | Intro statement opacity reveal and retreat | 2000ms | ease | Scroll into and out of view | JS-measured | Statement always fully visible |
| 4 | Section heading and year opacity reveals | 2000ms | ease | Scroll into view | JS-measured | Headings always visible |
| 5 | Body paragraph opacity reveals | 1000ms | ease | Scroll into view | JS-measured | Paragraphs always visible |
| 6 | Track row opacity reveals, staggered by row | 500ms each | ease | Product section scrolls into view | JS-measured | Rows always visible |
| 7 | Small rise on story chapters: transform translateY settle with opacity | 500ms | outQuart, cubic-bezier(0.165, 0.84, 0.44, 1) | Scroll into view | JS-measured | Chapters in place, no rise |
| 8 | Scale settle on slider and film frames entering view | 500ms to 1500ms | outQuart | Scroll into view | JS-measured | Frames at final scale |
| 9 | Corner link rollover: duplicated label rolls up inside its mask | 500ms | outQuart | Hover or keyboard focus | JS-measured | Label swaps instantly |
| 10 | Plain link hover fade to 0.75 opacity | 0ms, no transition | None | Hover | CSS-measured | Same instant fade |
| 11 | Custom cursor label follow in film and slider sections | Continuous, smoothed | Engine smoothing; implement with lerp factor 0.18 per frame | Pointer move inside section | JS-measured | Label fixed at section corner |
| 12 | Credits overlay open: panel and backdrop opacity with display toggle | 500ms | ease | Links and credits action | JS-measured | Overlay appears instantly |
| 13 | Credits overlay close on second click or close action | 500ms | ease | Second click, close action, Escape | JS-measured | Overlay disappears instantly |
| 14 | Hero film loop, muted autoplay, portrait crop on narrow screens | Continuous loop | None | Page load | Markup-measured and observed playing | Poster frame only, no motion |
| 15 | Promo film simulated play state and progress line | Matches invented runtime | linear | Click film | Markup-measured and observed toggling | Static poster with play label |
| 16 | Slider dot ground and colour change in utility states | 100ms | ease | Slide change, if dots are ever shown | CSS-measured | Instant change |
| 17 | Lightbox control opacity in utility states | 300ms | ease | Hover, if a lightbox is added | CSS-measured | Instant change |
| 18 | Loading spinner rotation in utility states | 800ms, infinite | linear | Asset loading | CSS-measured | Static label instead of spinner |

Only row 1 produced browser animation events in rendered capture, twice, once per slider half clicked; that scarcity is a property of the reference engine, not missing motion, and the table says so plainly rather than dressing JS-measured rows as rendered. Rows 16 to 18 describe utility states that exist in the served stylesheet but are not visible in the resting design; implement them only if the corresponding component is built.

## §9 Links and credits overlay

The links and credits action opens a full-screen black overlay above the corner navigation. The left column lists the two fictional artists, each with three invented social links to the example domain. The centre carries the credit roll in two columns: role labels on one side, invented names on the other, covering film direction, camera, production, photography, styling, web design, and development. The right column carries the fictional label name, a copyright line with an invented year, and the label social links. A close action sits in a corner and Escape closes the overlay, returning focus to the credits action. The overlay scrolls internally on short screens while the page behind it stays still. Every name and link is invented; no real person is credited anywhere in the build.

## Responsive behaviour

At 1920px by 1000px the page scrolls about 7000px across six full-viewport sections and the two-viewport story, display type computes to about 85px, and the corner navigation frames every section. At 390px by 844px there is no horizontal overflow, display type computes to about 30px, the hero film switches to its portrait crop, sections remain one viewport tall, the track columns stack, the story grid becomes one column, and the credits overlay stacks its three columns. Breakpoints follow the reference rhythm: below 991px the story and credits grids narrow, below 767px the corner navigation shrinks and the label name hides, below 479px body copy drops to about 16px and section padding tightens. Custom cursor labels never appear on touch; the slider halves remain tappable with the counter as the affordance. Global reduced-motion rule: when the visitor prefers reduced motion, films show poster frames, autoplay stops, reveals and rollovers become instant, cursor labels park in corners, and every section is fully readable without scrolling animation. Focus states are always visible: a two-pixel white outline offset by two pixels on black, inverted on white.

## What does not exist

There is no price, checkout, cart, account, password field, or newsletter form. There is no audio player, waveform, or streaming embed; listening happens off-page through invented links. There is no visible slider dot navigation, thumbnail strip, or progress bar on the slider. There is no conventional header, menu, breadcrumb, search box, or footer. There is no light theme and no theme toggle. There are no photographs of identifiable real people in the fictional build; every image is a labelled placeholder. There is no comment section, share counter, or social feed.

## Build order

First the black ground, type scale, and fixed corner navigation with rollovers, because every section is framed by them. Then the hero film placeholder and intro statement with its long fade. Then the promo film section with cursor label and simulated play. Then the slider with half-screen arrows, counter, autoplay, and the recorded 500ms slide curve. Then the product listing and story chapters with their reveal timings. Then the closing call and credits overlay. Motion last but measured: implement section 8A row by row, rendered row first, and wire the reduced-motion rule before calling any row done.

## Verify

Load the page and confirm the hero film placeholder fills the viewport with only corner navigation above it. Scroll slowly and confirm the intro statement fades over a full two seconds in and out. Hover each corner link and confirm the rollover; hover a plain link and confirm the instant fade with no transition. Click the promo film and confirm the simulated playing state and progress line. Click both slider halves and confirm the 500ms slide-over, the counter update, and autoplay advancing after four seconds until hovered. Scroll the product and story sections and confirm staggered row fades and chapter rises. Open the credits overlay, close it with Escape, and confirm focus returns. Resize to 390px wide and confirm the portrait hero crop, stacked tracks, and no horizontal overflow. Enable reduced motion and confirm poster frames, no autoplay, and instant reveals. Search the built page for the reference address, any real artist, label, album, or track name, any currency symbol or code, and any non-example email domain; all searches must come back empty.
