---
title: Koda Pictures
sourceUrl: https://fela.tv
siteType: Music, Film & Entertainment
author: agot
tags: production company, full-screen video, oversized typography, menu panel, scroll snap
---

# Koda Pictures

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional film and music-video production company. You work from this specification alone: every colour, size, duration, and easing value you need is stated here in exact numbers. Where this document says a value was measured, reproduce it exactly; where it says a behaviour is not recorded, build the plain, sensible version and do not invent extra choreography.

## Goal

Build the homepage of "Koda Pictures", a production company that makes music videos, commercials, documentaries, and films from two studio cities. The page is a sequence of full-viewport scenes on a saturated yellow field: a giant script wordmark that shrinks into the header, a full-bleed looping showreel video, two opposing oversized marquee lines, a values section with a crossfading slideshow, a featured-work block, and a news section with a viewport-width title. A full-screen black menu panel slides up over everything. The design language is brutalist-editorial: only four colours, one condensed display face at enormous sizes, italic as the sole hover gesture, and a single easing curve used for almost every motion on the page.

## Rules

- Fictional content only. The brand is "Koda Pictures"; directors, clients, project titles, and cities are invented. Never use a real company, artist, or client name.
- No prices, budgets, or currency anywhere on the page. Amounts, if ever needed, are written out in words.
- Any email or link placeholder uses the reserved example domain mid-sentence, for example write to hello@kodapictures.example for bookings, never as a bare final token.
- No photographs of real people. Every image and video area is a labelled placeholder block (a solid colour field or gradient with a small caption naming what belongs there, such as "Showreel loop, muted, sixteen by nine"). The showreel area may use a CSS-animated gradient instead of a real video file, but it must keep the same layout, aspect behaviour, and fade-in timing as specified.
- Self-contained build: one HTML file with embedded CSS and JavaScript, or a small component project with no external requests except web fonts. No analytics, no third-party embeds, no real social links; social entries are text links to placeholder anchors.
- Respect prefers-reduced-motion: under that setting, skip the intro sequence entirely, show all content in its final state, disable scroll snapping, and replace every transition duration with an instant change.
- Keyboard and focus states are required even where the reference design is pointer-led: visible focus outlines as specified, the menu operable by keyboard, and Escape closing the menu panel.

# Replica Specification

## §1 Palette and type

The palette is exactly four colours, defined as CSS custom properties on the root element:

- `--color-white: #ffffff` — wordmark fill on yellow, hover colour for inline content links, loading-bar fill.
- `--color-black: #000000` — menu panel background, body text on yellow, slideshow overlay base.
- `--color-black-faded: #111111` — reserved near-black for secondary dark surfaces.
- `--color-yellow: #ffc200` — the signature field colour: page background on the home theme, text colour on black, focus outline colour.

Three theme scopes remap semantic variables; components only ever read the semantic names:

- Default theme: background `#000000`, body text `#ffc200`, logo hover `#ffffff`, opened-menu label `#ffc200`, floating-header background `#000000`.
- Inverse theme: background `#ffc200`, body text `#000000`, logo hover `#ffffff`, opened-menu label `#ffc200`, floating-header background `#ffc200`.
- Home theme (this page): background `#ffc200`, body text `#ffc200` (chrome text sits over video and darkens contextually, see header rules), logo hover `#ffffff`, opened-menu label `#ffc200`, floating-header background `#ffc200`.

Layout tokens: `--unit-gap: 25px` (20px at or below 850px viewport width), `--unit-max-width: 1500px`, `--unit-header-height: 100px` (70px at or below 850px), `--unit-100vh: 100vh` switching to `100dvh` where supported. Content column tokens: large margin 40px, small margin 20px, gutter equal to `--unit-gap`, content max widths 1400px / 1080px / 800px for large, medium, and small measures.

One easing token governs nearly all motion: `--easing-authentic-motion: cubic-bezier(0.4, 0, 0.2, 1)`. The only other easings on the page are `ease-in-out` for media fade-ins and `cubic-bezier(0.16, 1, 0.3, 1)` for a scroll-linked container drift described in the motion table.

Typography uses three families:

- Primary display face: an ultra-condensed, tall grotesque with upright and semi-slanted cuts, always uppercase for headings, line-height 0.8 to 0.9. Fallback stack Arial, then sans-serif. A free alternative with the same proportions is a condensed grotesque such as Oswald or Archivo Narrow set tight; the semi-slanted cut maps to the italic style of the same family. Italic is load-bearing in this design: hover states switch upright to italic rather than changing colour or weight, so the chosen family must have a true or synthesised oblique that reads clearly at 175px.
- Secondary serif: a refined text serif with a true italic, used for social links, captions, news titles, and the values copy. Fallback Georgia, serif. Free alternative: EB Garamond or Source Serif.
- Tertiary sans: a neutral humanist sans for dates and small metadata. Fallback Helvetica, Arial, sans-serif. Free alternative: Inter.

Base body text is 16px in the primary face, antialiased, kerning enabled, margin zero. Display sizes are extreme and fixed in pixels rather than fluid units, stepping down at breakpoints: home section title 420px (210px at or below 1024px, 110px at or below 850px), marquee lines 15vw with a 250px nominal size, menu items 175px (100px at or below 1024px, 75px at or below 850px), editorial heading 250px (125px, then 100px), news title 24vw (55vw centred on phones). Header chrome text (menu label, breadcrumb) is 35px (22px and 18px respectively at or below 850px), uppercase, line-height 0.9.

## §2 Page shell and intro sequence

The page is a vertical stack of full-viewport scenes with scroll snapping: the root element enables smooth scroll behaviour and mandatory vertical snap when the snap flag is on, and each major scene aligns to the start of the viewport with snap-stop always, so one scroll gesture lands exactly on the next scene. The body scrolls; there is no inner scroll container. During the intro the layout is scroll-locked: height 100vh, overflow hidden.

The intro is a timed four-step state machine driven by timers, measured in the reference build as waits of 3000ms, 1000ms, 1500ms, and 2000ms between steps:

- Step 0 (from load, held 3000ms): the giant wordmark is centred in the viewport at 70vw wide (95vw at or below 850px), maximum width 1200px (1600px at or above 1800px). The wordmark is a retro script logotype: white letterforms on the yellow field for the home theme, drawn as an inline SVG path so its fill can transition. A masked photographic version of the same mark sits stacked over it at opacity 1 during this step while the flat SVG sits at opacity 0; both are scaled to 1. Header chrome is present in the DOM but pointer-events are disabled through steps 0 to 3.
- Step 1 (after 3000ms, held 1000ms): the wordmark begins its move to the header. Width transitions from 70vw to 155px over 1300ms and top position transitions to the header centre over 1500ms, both on the signature easing. Simultaneously the masked image crossfades to opacity 0 over 1300ms, the flat SVG fades to opacity 1 over 1300ms, and both layers scale from 1 to 0.6 over 1500ms. A translate component settles over 700ms for the image layer and 500ms for the SVG layer. These values were confirmed in rendered capture: width 1300ms, top 1500ms, scale 1500ms, opacity 1300ms, all cubic-bezier(0.4, 0, 0.2, 1), delay 0.
- Step 2 (after a further 1000ms, held 1500ms): the marquee scene becomes eligible to show; the menu label remains hidden while the intro is at step 2 or earlier on the home route.
- Step 3 (after a further 1500ms, held 2000ms): the slideshow scene becomes eligible, scroll lock is released, and header chrome accepts pointer events.
- Step 4 (after a further 2000ms): the page programmatically scrolls down by exactly one viewport height, landing on the first content scene with the wordmark now parked in the header at 155px wide (105px at or below 850px).

A skip path exists: if the visitor has skipped the intro (stored state), the step classes are replaced by a skipped state, the wordmark renders directly at header size, marquee and slideshow show immediately, and no scroll lock or auto-scroll occurs. Any scroll or key interaction during steps 0 to 3 should offer the same skip. Under prefers-reduced-motion, always take the skipped path.

Behind the wordmark during step 0 sits the showreel scene: a full-viewport media block, object-fit cover, with a poster still beneath a muted, looping, autoplaying, inline video layer. The image layer fades in over 400ms ease-in-out when loaded; when the video is playing, the image fades to opacity 0 and the video to opacity 1, each 400ms ease-in-out. A translucent colour wash at opacity 0.2 sits under the media as a loading tint. Captions on this media component are display none. In this build the video is a labelled placeholder: an animated gradient field with the caption "Showreel loop" placed as a small tag in a corner, keeping the same fade timings.

## §3 Header chrome

The header is a floating fixed bar, full width, height 90px (60px at or below 850px), z-index 100, transitioning transform over 300ms on the signature easing. It has four states driven by scroll position and direction:

- Top state: bar translated to 0, its background colour layer translated up by 100 percent so the bar is transparent over the hero.
- Float state: bar at 0, background layer at 0, so the theme header background colour shows behind the chrome.
- Fixed-float state: bar at 0, background layer hidden again.
- Off state: bar translated up by 100 percent, fully hidden.

The background layer is an absolutely positioned full-size div transitioning transform over 300ms on the signature easing. A hotspot strip occupies the lower half below the bar (positioned at top 100 percent, height 50 percent) in the off state so hovering near the top edge can summon the bar; it is display none in the other three states.

Inside the bar, a flex row with space-between alignment holds three elements, each padded 25px (20px at or below 850px) at z-index 90: a breadcrumb label at the left, the centred wordmark, and the menu label at the right. The wordmark link is absolutely centred at 50 percent left and top with a translate of minus 50 percent on both axes. The breadcrumb is 35px uppercase primary face, pointer-events none unless it is a link, in which case hover switches it to italic; a black variant forces colour `#000000`. The menu control is a text button reading "menu" in 35px uppercase primary face (22px on phones), with negative horizontal margins of minus 5px and padding 0 5px so the italic hover does not shift layout; hover switches it to italic, gated behind a hover-capable media query. Its colour transitions over 300ms on the signature easing; when the menu is open the label colour becomes `#ffc200` with the same 300ms duration but a 300ms delay, so the colour change lands after the panel has mostly arrived. A black variant of the label is used when the chrome sits over yellow scenes. The wordmark SVG path fill transitions over 300ms on the signature easing between the theme body colour and black or white variants. A close button, when present on sub-pages, sits with a right margin of 90px (50px on phones); on the homepage it is absent.

A thin loading progress bar exists at the very top of the viewport during route changes: fixed, height 5px, background `#ffffff`, z-index above everything, transitioning width over 100ms and opacity over 400ms. Include it wired to the intro and to menu navigation clicks as a brief indeterminate sweep.

## §4 Full-screen menu panel

Activating the menu label opens a fixed full-viewport panel: background `#000000`, height 100vh (100dvh where supported), width 100 percent, padding equal to `--unit-gap` (at or above 1800px the bottom padding grows to 130px; at or below 1024px bottom padding is 45px; at or below 850px padding becomes 80px top with gap sides and bottom). The panel rests translated down by 150 percent of its own height using the CSS translate property, and opening transitions translate to 0 over 600ms on the signature easing; closing reverses the same 600ms. It is a flex column with space-between: navigation list at top, social row at bottom right.

The navigation list is a wrapping flex row, list-style none, maximum width 1150px (750px at or below 1024px, 400px at or below 850px), right padding 60px on desktop and 0 below. Items are 175px uppercase primary face, line-height 0.9, colour `#ffc200`, each with margin 0 minus 50px and padding 0 60px (0 55px on phones), so words pack tightly and wrap like a paragraph of giant type. Each item's link carries a trailing comma generated by CSS content; the last item has no comma. Hovering an item switches it to italic while the comma stays upright; hovering the last item keeps its empty suffix. All hover rules sit inside a hover-capable media query. The five entries are Directors, Work, Studio, Journal, and Contact, pointing at placeholder anchors on this page.

The social row aligns to the flex end: text links in the secondary serif at 16px (15px on phones), colour `#ffc200`, padding 15px, right margin 10px, first link flush left and last flush right; hover switches to italic. Entries are two invented network names. The menu label inside the open panel is fixed at top right, offset by `--unit-gap` on both axes, and reads as the close control. While the panel is open, body scroll is locked; Escape and the close control both dismiss it, returning focus to the menu label.

## §5 Marquee scene

The first content scene after the hero is a full-viewport flex column, centred vertically, overflow hidden, scroll-snap aligned to start with snap-stop always, resting at opacity 0. Two lines of uppercase primary type at 15vw, line-height 0.8, colour `#000000`, centred, white-space nowrap. Line one rests translated minus 100 percent on the x axis; line two rests at plus 100 percent. When the scene becomes active (intro step 2 reached, or the scene scrolls into view after a skipped intro), the section opacity goes to 1 and both lines transition translate to 0 over 1500ms on the signature easing, arriving from opposite sides simultaneously with no stagger and no delay; rendered capture confirms two 1500ms translate transitions. When the scene leaves, it becomes inactive: opacity stays 1 and the lines exit past centre to plus 105 percent and minus 105 percent respectively (plus and minus 155 percent at or below 850px), again over 1500ms. The copy is two short invented lines naming the craft, for example "Music videos" over "and films", set so each line slightly overflows the viewport width at desktop sizes. Scroll progress through the scene is tracked; once the visitor has scrolled past 58 percent of the scene, a has-scrolled flag is set that downstream scenes may read. That threshold is a measured value from the reference build; keep it.

## §6 Values and slideshow scene

The next scene pairs a statement of values with a crossfading slideshow. The slideshow is a positioned, overflow-hidden frame of height 70vh and width clamp between 140px and 700px at 50vw, resting translated down 50 percent and transitioning translate to 0 over 600ms on the signature easing when it enters. Slides are absolutely stacked full-frame layers; the active slide crossfades with opacity over 1000ms on the signature easing (the slideshow-fade pattern), confirmed in rendered capture as repeated 1000ms opacity transitions. Navigation zones are unstyled buttons with appearance none and no border, layered at z-index 10; the frame shows a focus outline of 2px solid `#ffc200` offset minus 4px when keyboard focused. Touch swipe is supported with an 80px threshold before a slide change commits. An overlay of rgba(0, 0, 0, 0.5) can cover the frame at z-index 80 for text legibility states. Each slide is a labelled placeholder still with a one-line caption naming the invented project and format.

Beside or over the slideshow, the values copy uses a word-by-word reveal: the text is split into words, each word wrapped in an overflow-hidden inline block with line-height 1.3, resting at opacity 0 and translated down by calc(100 percent plus 0.2em), with a negative bottom margin of minus 0.2em and matching bottom padding so descenders are not clipped. When the block becomes active, every word transitions opacity and transform to their final values over 600ms on the signature easing; rendered capture shows this as the dominant motion on the page, well over a hundred 600ms transform and opacity transitions as successive blocks trigger. Activation is intersection-driven with a root margin of minus 30 percent top and bottom, so a block fires when it crosses the middle band of the viewport. A direction-up variant starts words at calc(100 percent plus 0.5em). The values link under the copy has an underline that grows: a background gradient sized 0 by 2px at the bottom left, transitioning background-size over 600ms on the signature easing to 100 percent by 2px on hover and focus-visible, with the same yellow focus outline treatment. The copy itself is two or three invented sentences about how the studio works, followed by a link labelled with an invented call to action and a small label span beside it.

## §7 Featured work and news scenes

The featured block presents one large project: a full-bleed media frame with an overlay gradient, a meta row (client name and director name in small type), and a spot title in the primary face. Its container drifts with scroll: rendered capture recorded a family of transform transitions between roughly 980ms and 1100ms on cubic-bezier(0.16, 1, 0.3, 1), which is the signature of a scroll-linked smoothing loop rather than a fixed CSS transition. Reproduce it as a lerp-based parallax: on scroll, ease the container's translateY toward a target offset proportional to scroll progress, with a smoothing factor chosen so the settle time lands near one second, and state that approximation in a code comment. Exact source parameters for this drift were not recorded; do not present the approximation as measured.

The news scene is a centred flex column, minimum height 100vh, padding 30px gap 60px (50px top at or above 1800px, 20px top at or below 1024px). Its title is uppercase primary face at 24vw, line-height 1, white-space nowrap, colour black on the yellow field; on phones it becomes 55vw, centred, with a phone-specific line shown and the desktop line hidden. Beneath it, a link in the secondary serif at 40px, colour `#000000`, margin 30px auto 0, switching to italic on hover. News cards, where listed, use an image whose clip-path insets from minus 1px to 10px on all sides over 300ms on the signature easing on hover while the inner media scales to 1.1 over the same 300ms; the date under a card is tertiary sans 16px (14px at or below 1024px) with 15px top margin, and the card title is secondary serif 20px (16px below 1024px). Two invented news entries are enough; each card image is a labelled placeholder.

## §8 Page transition patterns

Route and scene changes draw from a small library of named transition patterns, all on the signature easing unless noted. Implement them as reusable classes even if this single page only exercises some of them, because the menu links should demonstrate at least the fade and one slide:

- Fade: opacity 0 to 1, 400ms.
- Slideshow fade: opacity 0 to 1, 1000ms.
- Slide left and right: entering layer from translateX 100 percent or minus 100 percent to 0, leaving layer to the opposite side, 400ms transform.
- Slide up: enter from translateY 100 percent, leave to translateY minus 100 percent, 400ms.
- Slide down: enter from translateY minus 100 percent, leave to translateY 100 percent, 400ms.
- Reveal up: clip-path polygon opens from a collapsed bottom edge (0 100 percent, 100 percent 100 percent, 100 percent 100 percent, 0 100 percent) to the full frame over 600ms, while the child translates from 100px down to 0 over 600ms and fades over 400ms ease-in-out; leaving collapses to the top edge with the child exiting to minus 100px. The entering layer sits at z-index 10.
- Reveal down: the mirror image, opening from the top edge, child from minus 100px, leaving to the bottom edge with the child exiting to plus 100px, same durations.

Inline content links in editorial areas are italic and underlined, colour inherited, transitioning colour over 400ms, turning `#ffffff` on hover. Generic anchors transition colour over 400ms with no easing specified, and SVG paths transition fill over 400ms by default and 300ms inside the wordmark.

## §8A Motion Table

Source labels: CSS means measured in the stylesheet, JS means a literal in the script bundle, CDP means observed in rendered capture. The signature easing below is cubic-bezier(0.4, 0, 0.2, 1).

| # | Trigger | Element / property | From to | Duration / delay | Easing | Source |
|---|---------|--------------------|---------|------------------|--------|--------|
| 1 | Intro step 1 timer, 3000ms after load | Wordmark width | 70vw to 155px | 1300ms, delay 0 | signature | CSS + CDP |
| 2 | Intro step 1 timer | Wordmark top | 50vh centre to header centre | 1500ms, delay 0 | signature | CSS + CDP |
| 3 | Intro step 1 timer | Wordmark image and SVG scale | 1 to 0.6 | 1500ms, delay 0 | signature | CSS + CDP |
| 4 | Intro step 1 timer | Wordmark image opacity / SVG opacity | 1 to 0 / 0 to 1 | 1300ms, delay 0 | signature | CSS + CDP |
| 5 | Intro step 1 timer | Wordmark translate settle | offset to 0 | 700ms image, 500ms SVG | signature | CSS |
| 6 | Intro timers | Step advance waits | step 0 to 1 to 2 to 3 to 4 | 3000, 1000, 1500, 2000ms waits | n/a | JS |
| 7 | Intro step 4 | Programmatic scroll | plus one viewport height | instant scrollBy, snap settles | n/a | JS |
| 8 | Media loaded | Hero image opacity | 0 to 1 | 400ms, delay 0 | ease-in-out | CSS + CDP |
| 9 | Video playing | Hero image to video crossfade | image 1 to 0, video 0 to 1 | 400ms, delay 0 | ease-in-out | CSS + CDP |
| 10 | Scroll direction and position | Floating header transform | translateY minus 100 percent to 0 and back | 300ms, delay 0 | signature | CSS |
| 11 | Header state change | Header background layer transform | translateY minus 100 percent to 0 | 300ms, delay 0 | signature | CSS |
| 12 | Menu open and close | Menu panel translate | 0 150 percent to 0 | 600ms, delay 0 | signature | CSS |
| 13 | Menu open | Menu label colour | theme colour to `#ffc200` | 300ms, delay 300ms | signature | CSS |
| 14 | Hover, hover-capable only | Menu item, breadcrumb, menu label, social link font-style | upright to italic | instant, no transition | n/a | CSS |
| 15 | Marquee scene active | Line one and line two translate x | minus 100 and plus 100 percent to 0 | 1500ms, delay 0, no stagger | signature | CSS + CDP |
| 16 | Marquee scene inactive | Line one and line two translate x | 0 to plus 105 and minus 105 percent (155 percent on phones) | 1500ms, delay 0 | signature | CSS |
| 17 | Slideshow enters | Slideshow frame translate y | 50 percent to 0 | 600ms, delay 0 | signature | CSS + CDP |
| 18 | Slide change | Slide opacity crossfade | 0 to 1 incoming | 1000ms, delay 0 | signature | CSS + CDP |
| 19 | Values block crosses middle viewport band, root margin minus 30 percent | Each word opacity and transform | opacity 0, translateY calc(100 percent plus 0.2em), to final | 600ms, delay 0 | signature | CSS + JS + CDP |
| 20 | Hover or focus on values link | Underline background-size | 0 by 2px to 100 percent by 2px | 600ms, delay 0 | signature | CSS |
| 21 | Scroll through featured block | Container transform drift | scroll-linked offset | settles in roughly 980 to 1100ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP |
| 22 | News card hover | Image clip-path inset and media scale | inset minus 1px to 10px, scale 1 to 1.1 | 300ms, delay 0 | signature | CSS |
| 23 | Route change | Fade pattern opacity | 0 to 1 | 400ms, delay 0 | signature | CSS + CDP |
| 24 | Route change | Slide patterns transform | plus or minus 100 percent to 0 | 400ms, delay 0 | signature | CSS |
| 25 | Route change | Reveal patterns clip-path and child transform | collapsed edge to full frame, child 100px to 0 | 600ms clip and transform, 400ms child opacity | signature, ease-in-out for opacity | CSS |
| 26 | Route loading | Progress bar width and opacity | 0 to full, then fade | 100ms width, 400ms opacity | default | CSS |
| 27 | Hover on inline content link | Link colour | inherited to `#ffffff` | 400ms, delay 0 | default | CSS |
| 28 | Theme or context change | Wordmark path fill | theme colour to black or white | 300ms, delay 0 | signature | CSS + CDP |

Not recorded: the exact scroll thresholds that switch the floating header between its four states, the slideshow autoplay interval if any, and the precise parameters of the featured-block drift. Use sensible defaults (header hides on scroll down past one viewport, returns on scroll up; slideshow advances on user input only) and mark them as approximations in code comments.

## Responsive

Breakpoints are 850px (phone), 1024px (tablet), and 1800px (cinema), with named breakpoint tokens for each range. At or below 850px: gap token 20px, header height token 70px, floating bar 60px, header chrome padding 20px, menu label 22px, breadcrumb 18px, parked wordmark 105px wide and intro wordmark 95vw, menu items 75px in a 400px list with panel padding 80px top, section title 110px, editorial heading 100px, news title 55vw centred with the phone line shown, social links 15px, marquee exit distance 155 percent. At or below 1024px: menu items 100px in a 750px list, panel bottom padding 45px, section title 210px, editorial heading 125px, news card date 14px and title 16px. At or above 1800px: intro wordmark maximum width 1600px, menu panel bottom padding 130px, news scene top padding 50px. Hover styles are gated behind a hover-capable media query throughout, so touch devices never see stuck italic states. Viewport height uses 100dvh where supported so mobile browser chrome does not crop scenes. A 390 by 844 emulation of the reference showed no horizontal overflow, scroll width equal to viewport width; hold the same standard. The giant nowrap lines (marquee, news title) are clipped by overflow hidden on their scenes, never by shrinking the type below the specified sizes.

## What does not exist

There is no footer navigation block on this homepage beyond the menu panel social row, no newsletter form, no search, no language switcher, no cookie banner in the captured markup, no pricing or services table, no testimonial carousel, no client logo wall beyond the featured block meta row, and no scroll progress indicator other than the route loading bar. There are no CSS keyframe animations anywhere in the reference stylesheet; every motion is a transition or a script-driven transform, so do not add looping keyframe decoration. There is no dark-mode toggle; theme changes are per-scene. Do not invent a contact form: the contact entry is a menu link to a placeholder anchor with the example-domain email written mid-sentence.

## Build

Build one self-contained page. Structure: a fixed floating header containing breadcrumb, centred wordmark link with stacked masked-image and SVG layers, and menu label button; a fixed menu panel with navigation list and social row; a main element holding, in order, the hero media scene, the marquee scene, the values and slideshow scene, the featured block, and the news scene; and the 5px progress bar. Drive the intro with a small state machine using the four measured waits, a scroll lock until step 3, and the one-viewport auto-scroll at step 4, with skip on first interaction and under reduced motion. Use IntersectionObserver with a minus 30 percent root margin for word reveals and scene activation, a scroll listener with requestAnimationFrame for header states, marquee progress past the 58 percent threshold, and the featured drift lerp. Implement the transition pattern classes from §8 as utilities. All media areas are labelled placeholder blocks with the fade and crossfade timings specified; the wordmark is an inline SVG script logotype reading "Koda" drawn as filled paths or, if path drawing is impractical, set in a bold retro script web font at the same sizes with the same fill transitions, noting the substitution in a comment. Fonts load from a public font CDN with the fallback stacks in §1. No build step, no framework requirement; vanilla HTML, CSS, and JavaScript is sufficient and preferred for fidelity to the transition timings.

## Verify

Check the finished page against these points before calling it done. On first load the yellow field shows the giant white wordmark at 70vw, scroll is locked, and after about three seconds the mark shrinks to 155px into the header over the measured 1300 and 1500ms durations while crossfading from masked image to flat SVG; the page then auto-scrolls one viewport. The menu label opens the black panel rising over 600ms, items at 175px with trailing commas except the last, italic on hover with upright commas, social row bottom right, Escape closes and returns focus. Marquee lines enter from opposite sides over 1500ms and exit past centre. Slideshow frame rises over 600ms and slides crossfade over 1000ms; swipe past 80px changes slide. Values words rise and fade over 600ms when the block crosses the middle band. News title spans the viewport at 24vw; card hover insets the image clip by 10px and scales media to 1.1 over 300ms. At 390px wide there is no horizontal scrollbar, the intro mark is 95vw, menu items are 75px, and the news title is 55vw centred. With prefers-reduced-motion emulated, the page loads directly in its final state with no intro, no snap, and no animated transitions. Tab through the page: focus outlines are 2px solid `#ffc200` offset minus 4px on the slideshow frame and visible on every link and button. Finally, confirm the palette contains only `#ffffff`, `#000000`, `#111111`, and `#ffc200` plus the one rgba overlay, and that no real brand, person, price, or currency appears anywhere.
