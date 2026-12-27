---
title: Joren Vale — Brand Designer, Featured Six
sourceUrl: https://www.simonholm.studio/
siteType: Portfolio
author: agot
tags: brand portfolio, full-screen slider, gsap motion, custom cursor, loader counter
---
# Joren Vale — Brand Designer, Featured Six

## Role
You are a senior front-end engineer recreating a single-screen brand-design portfolio homepage. You write semantic HTML, modern CSS with custom properties, and JavaScript using GSAP with ScrollTrigger, Observer, and CustomEase, plus a smooth-scroll helper in the spirit of Lenis and a page-transition helper in the spirit of Barba. You must also describe a free fallback with IntersectionObserver, the Web Animations API, and native scrolling so the page still works if every library fails to load. This is one homepage only: a loader, a fixed navigation bar, a full-viewport featured-work slider with six cases, a numbers rail, an index strip, a menu overlay, and a footer strip. Case, about, and contact destinations are inert example links, never real pages.

## Goal
Recreate the reference homepage's structure, rhythm, colour, typography, and motion as closely as possible while every person, client, place, and sentence is fictional. The fictional designer is Joren Vale, a digital-first brand designer who builds strategic visual identities with a story at the centre. The page should feel dark, quiet, and exact: near-black ground, off-white type, one huge grotesque headline per case, small descriptor text in the corners, hairline borders, a custom circular cursor, and slow masked reveals rather than bouncy marketing motion. Six fictional cases rotate through the hero: Kestrel Air, Bramble Hotels, Fjord Audio, Plaincloth, Chroma Lab, and Gripworks. Each case is a full-bleed labelled placeholder panel, never a real photograph or video file.

## Rules
- One homepage only. Links labelled Featured, Index, About, and each case name point at example addresses such as https://jorenvale.example/work and never navigate to a real service. The email address hello@jorenvale.example is shown as text and as a mail link with that same example address.
- Every photograph and video is a labelled placeholder box: a flat dark rectangle with a centred small caption such as "Placeholder — looping case film, airline identity in motion". No external image URLs, no stock photography, no embedded real video, no poster files.
- Copy is fictional and written for Joren Vale. Do not reuse sentences, client names, or contact details from any real portfolio. There are no prices on this page; if a fee is ever mentioned in an extension, write it in words, never with currency symbols.
- Motion values in the motion table are measured values. Implement them exactly; do not round 1100ms to 1000ms or swap a named easing for a similar one. Rows labelled CDP-rendered were observed in a real browser animation event; rows labelled CSS-measured come from a stylesheet declaration; rows labelled JS-measured come from script literals in the reference bundle.
- Respect prefers-reduced-motion: the loader is skipped, every masked reveal lands instantly in its final state, the slider changes case with an instant cut, the custom cursor is removed, smooth scrolling is disabled, and all text is visible on first paint.
- No analytics, no trackers, no font files from the reference site, no third-party embeds. Use a free grotesque with the same role as the reference faces.
- Keep the page usable with JavaScript disabled: the loader never covers the page, the first case and all six case names are readable, and the footer contact line is visible.

# Replica Specification

## §1 Palette and type
Colour, as CSS custom properties on :root:
- --black: #1A1A1A (page ground, slider image ground)
- --lightblack: #212121 (loader ground)
- --darkgrey: #272727 (raised dark surfaces)
- --white: #FFFFFF (primary type on dark)
- --offwhite: #F8F3ED (warm light surface, rare)
- --naturalgrey: #A8A59C (warm mid grey)
- --mid-grey: #7A7771 (secondary descriptor text)
- --grey: #A3A3A3 (muted labels, loader headers)
- --border-white: rgba(255, 255, 255, 0.3) (hairlines on dark, from the measured eight-digit hex with alpha)
- --e3dcd6: #E3DCD6 (pale warm tint seen in case artwork placeholders)
- --e9d8ff: #E9D8FF (pale violet tint seen in case artwork placeholders)
The page is dark throughout. There is no light theme and no theme toggle. Placeholder panels may use the two pale tints above at low opacity over --black so the six cases read as different artwork while staying inside the measured colour set. Focus outlines are 1px solid currentColor with 4px offset, and only for keyboard focus.

Typography: one grotesque family in two cuts. Small text and interface labels use a neo-grotesque in the spirit of the reference small-text face, fallback Helvetica Neue, Arial, sans-serif. The huge case titles use a tighter grotesque display cut, fallback Arial Narrow, sans-serif. Do not load the real commercial fonts; a free grotesque such as Inter Tight or Archivo with tight tracking fills both roles.
- Root size is fluid: clamp(0.5rem, calc(0.8vw + 0.2083vh), 1.75rem) on desktop, so every rem below scales with the viewport. Tablet root: clamp(0.75rem, calc(1.5vw + 0.2083vh), 1.5rem) between 768px and 1024px. Mobile root: clamp(0.75rem, calc(3.4vw + 0.2083vh), 1.5rem) at 767px and below.
- Big case title: 10.8rem, line-height 80%, letter-spacing -0.35rem, weight 400. Mobile big title: 2.6rem, letter-spacing -0.02rem.
- Big number: 6.4rem, line-height 82% to 86%, letter-spacing -0.15rem.
- Mid headline: 3.2rem with 3.2rem line-height. Small headline: 1.8rem with 2.6rem line-height. Menu big text: 2.5rem, line-height 1, letter-spacing -0.01em.
- Small descriptor text: 0.9rem, line-height 120%, letter-spacing 0.025rem, weight 500. Small navigation text: 1.05rem. Small number: 0.8rem, letter-spacing 0.07rem. Body copy: 1rem, line-height 1.4rem, letter-spacing 0.04rem.
Layout constants: page margin 0.7rem on each side, page top margin 0.7rem, header left space 4.5rem, case section top margin 0.8rem, content page top margin 12rem, top header margin 6rem above and 2.6rem below, big number bottom margin 0.8rem, row margin 1rem, section break 160px, mid section break 100px. The scrollbar is hidden (scrollbar-width none, zero-width webkit scrollbar) and horizontal overflow is clipped on the html element.

## §2 Loader
A fixed loader covers the viewport: 100vw by 100dvh, ground --lightblack #212121, padding 0.7rem, content aligned to the bottom, z-index 999. It carries four small grey headers in the corners (two lines each side, right side right-aligned), the word Portfolio, a copyright line reading "©2026", the designer name, and a large counter that counts from zero to one hundred. A thin border line sweeps across during the count. The loader exists only when JavaScript runs; without JavaScript it is display none. Choreography is JS-measured: loader headers rise from translateY 100% to rest over 1200ms with the reveal easing cubic-bezier(0.22, 1, 0.36, 1), starting at 400ms and 500ms; the counter block rises over 1200ms at 400ms; the count itself runs 1600ms with power1.inOut starting at 1200ms; headers and counter exit upward over 1100ms to 1200ms with the text easing cubic-bezier(0.35, 0.15, 0.35, 1) from 2900ms; the whole loader panel leaves upward over 950ms with the page easing cubic-bezier(0.645, 0.045, 0.355, 1) from 3200ms, revealing the slider already in motion beneath. Reduced motion: no loader at all.

## §3 Fixed navigation bar
A fixed bar across the top, padding 0.7rem, small descriptor text in --white. Left: the wordmark "Joren Vale" as a home link. Centre-left: two stacked link pairs, Featured (06) and Index (06), each label duplicated in a masked rollover so the word rolls upward on hover. Right: About, the email hello@jorenvale.example, and a telephone line written as "Telephone on request". Below the bar, a descriptor row: left "Designer: Brand Designer", centre "Brand Designer" repeated as a masked headline, right a live clock labelled with a fictional time-zone tag "(CET)" that updates every second. Navigation text starts translated down 100% inside overflow-hidden masks and rises after the loader, 1000ms, reveal easing, stagger 30ms. The clock is decorative; without JavaScript render a static time. Hover on menu text transitions colour over 400ms ease-in (CSS-measured). The bar never gains a background; it floats over the dark slider.

## §4 Hero slider — six featured cases
The hero is one full-viewport section. Six case panels stack absolutely; only the active panel receives pointer events, the others are visibility hidden to assistive technology. Each panel is a full-bleed placeholder labelled, for example, "Placeholder — looping case film, hotel identity in motion", with background --black, opacity 0.9, object-fit cover behaviour, and a CSS opacity transition of 600ms cubic-bezier(0.215, 0.61, 0.355, 1) when panels crossfade (CSS-measured). Over the panel, bottom-left, the case title in the 10.8rem display cut, each word inside an overflow-hidden mask. The six fictional cases in order:
- 01 Kestrel Air — identity for a regional airline.
- 02 Bramble Hotels — identity for a small hotel group.
- 03 Fjord Audio — identity for a headphone maker.
- 04 Plaincloth — identity for a workwear label.
- 05 Chroma Lab — identity for a colour consultancy.
- 06 Gripworks — identity for a climbing equipment maker.
Entrance after the loader is JS-measured: image wraps rise from translateY 25vh to rest over 950ms with the page easing; titles rise from bottom -100% to rest over 1500ms with the reveal easing; the navigation border and footer border grow from width 0 to 100% over 1400ms with the line easing cubic-bezier(0.65, 0.05, 0.36, 1); the numbers rail and minimise button unclip over 1000ms with the reveal easing. Changing case (arrow keys, wheel gesture, drag, or Prev and Next controls) is JS-measured: outgoing panel slides out on the x axis over 1100ms with the page easing, incoming panel slides in from the opposite side over 1100ms, outgoing title words drop over 500ms with the hover-in easing cubic-bezier(0.65, 0.05, 0.36, 1) and 30ms stagger, incoming title words rise over 1100ms with the reveal easing, 60ms word stagger, after a 340ms lag. A rush factor of three shortens the change when the visitor gestures again mid-transition. Prev and Next controls sit in the footer strip, labelled "[←] Prev" and "Next [→]", each duplicated for the masked rollover. The slider does not auto-advance; it waits for the visitor. Reduced motion: case change is an instant cut with the title already at rest.

## §5 Numbers rail and index strip
Right side, vertically centred, a numbers rail shows the active case number as a rolling column: six rows reading (01) to (06) inside a clipped column; changing case translates the column so the active number aligns. The column transition is transform 400ms with the default ease, and this exact transition was observed in the browser capture (CDP-rendered, one event, easing rendered as ease because the stylesheet states no easing). A circular minimise button sits near the rail; activating it morphs the hero into an index strip: JS-measured, the active panel flies to its strip position over 800ms with the page easing after a 420ms lead, the other five panels unclip from inset(100% 0 0 0) to inset(0% 0 0 0) over 1000ms with 30ms stagger, small text containers unclip over 1200ms with the reveal easing and 30ms stagger, and the numbers rail clips away over 600ms. In strip mode each case shows a small thumbnail placeholder, its number, and its name in small descriptor text; selecting a case reverses the morph over 800ms, panels clip away over 700ms with 20ms stagger, and the chosen title rises over 1250ms with the reveal easing and 60ms word stagger. A close control labelled "[Close]" returns to the single-case hero. Reduced motion: strip and hero swap instantly.

## §6 Menu overlay and footer strip
Activating the menu links opens a full-screen dark overlay. Big menu text at 2.5rem lists Featured, Index, About, then social links labelled Linkedin and Instagram pointing at https://social.example/jorenvale, then contact text with the email address hello@jorenvale.example shown in full. Menu links rise from translateY 100% over 1000ms, reveal easing, stagger 30ms; closing drops them over 600ms with the hover-in easing and 30ms stagger. A plus-shaped close icon rotates from -180deg to rest over 800ms reveal easing on open, and the close icon rotates -135deg over 600ms hover-in easing. The footer strip is fixed at the bottom: left "©2026", centre the Prev and Next controls, right Linkedin and Instagram text links, all small descriptor text over a hairline top border whose colour transitions over 200ms ease-in-out (CSS-measured). Footer text rises from masks over 1000ms with 30ms stagger after the loader. The overlay traps focus while open and returns focus to the menu link on close.

## §7 Custom cursor
On fine-pointer devices the native cursor is hidden and a 30px circular cursor follows the pointer: fixed, border-radius 50%, translate(-50%, -50%), z-index 1000, pointer-events none, a white disc with a 1px white border ring variant for case panels. Movement is JS-measured with a quick-to tween: 50ms duration, ease none, on both axes, so the disc trails the pointer by a few frames. Hovering an interactive element scales the disc to 1.1 and fades its fill to transparent over 350ms with the hover-in easing; leaving restores scale 1 and white fill over 800ms with the hover-out easing cubic-bezier(0.23, 1, 0.32, 1) after a 100ms delay. Clicking pulses the disc to scale 1.5 over 350ms hover-in, then back over 800ms hover-out. Over a case panel a second ring variant scales to 1.1 over 500ms hover-in after a 150ms delay, and restores over 500ms hover-out with a 500ms delay. Touch devices never see the custom cursor and keep native behaviour. Reduced motion: native cursor, no disc.

## §8 Page transition and scroll behaviour
The homepage itself does not scroll; it is one viewport tall with the slider as the only moving surface. Smooth scrolling exists for the overlay and any long panel: a Lenis-style helper with lerp 0.1 default, and programmatic scroll-to-top over 1200ms with easing 1 - (1 - t) to the fourth power (JS-measured). Leaving to a case or about destination plays a page transition: current container moves up 110px and an overlay panel sweeps up over the leave duration with the page easing; the next container enters from y 120px over the enter duration with the same easing, while a border line sweeps from left -100vw to 0 over 700ms line easing, then fades over 900ms. In this replica those destinations are example links, so implement the transition as a visual overlay that plays and then returns, or omit navigation entirely and keep the overlay sweep as a button feedback. Scroll-triggered parallax values measured in the bundle for longer pages (background position scrub, image y 0 to -200px scrub, hero image opacity scrub between 20% and 120% of viewport height) are recorded in the motion table for completeness but are not needed on the single-screen homepage.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. Capture disclosure: the standard load capture timed out on the heavy video page, so the successful capture used the domcontentloaded variant with media and font requests blocked, plus hover and scroll interaction. It recorded exactly one genuine Animation-domain event: the numbers column transform transition at 400ms, easing rendered as ease. That is thin CDP evidence, and it is reported honestly: the rest of the choreography runs through GSAP requestAnimationFrame tweens, which do not emit browser animation events, so those rows are JS-measured from bundle literals and labelled as such. The one rendered-versus-declared difference is row 9: the stylesheet declares transform 400ms with no easing, and the browser rendered the default ease. Named easings, all JS-measured CustomEase curves: page and pagetrans cubic-bezier(0.645, 0.045, 0.355, 1); reveal cubic-bezier(0.22, 1, 0.36, 1); text cubic-bezier(0.35, 0.15, 0.35, 1); line and hover-in cubic-bezier(0.65, 0.05, 0.36, 1); hover-out cubic-bezier(0.23, 1, 0.32, 1); slow-out-fade cubic-bezier(1, 0, 1, 0.93); fast-in-fade cubic-bezier(0, 0.89, 0.63, 1). Text reveal presets, JS-measured: display 1300ms with 110ms line and 30ms word stagger; lead 1150ms with 90ms line and 12ms word stagger; body 1000ms with 75ms line and 6ms word stagger; small 800ms with 50ms line and no word stagger. Library for JS rows: GSAP 3 with ScrollTrigger, Observer, and CustomEase, plus Lenis-style smooth scroll and Barba-style page transitions; free alternative: IntersectionObserver to trigger plus element.animate with the same durations and the cubic-bezier curves above, native scroll with scroll-behavior smooth, and a hand-rolled overlay sweep for page transitions. Reduced-motion fallback for every row: final state applied instantly, no stagger, no loader, no custom cursor, slider cuts instantly. The reference stylesheet itself only disables smooth scrolling and one 1200ms transition under reduced motion; this replica goes further and collapses all motion, which is the safer reading of the same intent.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Loader headers, on load | translateY 100% → 0 inside masks | 1200ms, delays 400ms and 500ms | reveal cubic-bezier(0.22, 1, 0.36, 1) | JS-measured |
| 2 | Loader counter count, on load | number 0 → 100 | 1600ms, delay 1200ms | power1.inOut | JS-measured |
| 3 | Loader headers and counter exit | translateY 0 → -100% | 1100ms to 1200ms, from 2900ms | text cubic-bezier(0.35, 0.15, 0.35, 1) | JS-measured |
| 4 | Loader panel exit | translateY 0 → -100%, then display none | 950ms, from 3200ms | page cubic-bezier(0.645, 0.045, 0.355, 1) | JS-measured |
| 5 | Hero image wrap entrance | translateY 25vh → 0 | 950ms | page cubic-bezier(0.645, 0.045, 0.355, 1) | JS-measured |
| 6 | Case title entrance | bottom -100% → 0, words masked | 1500ms | reveal cubic-bezier(0.22, 1, 0.36, 1) | JS-measured |
| 7 | Navigation and footer border draw | width 0 → 100% and 100vw | 1400ms | line cubic-bezier(0.65, 0.05, 0.36, 1) | JS-measured |
| 8 | Case change panels, gesture or Prev and Next | xPercent 0 → -100 or 100, incoming reverse | 1100ms, rush factor 3 on repeat gesture | page cubic-bezier(0.645, 0.045, 0.355, 1) | JS-measured |
| 9 | Numbers column, case change | transform translateY step per case | 400ms, delay 0ms | ease rendered, none declared | CDP-rendered |
| 10 | Case title words out and in | yPercent 0 → -100 out, 100 → 0 in | 500ms out stagger 30ms; 1100ms in stagger 60ms after 340ms lag | hover-in out, reveal in | JS-measured |
| 11 | Panel crossfade opacity | opacity 0.9 held, fade between panels | 600ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS-measured |
| 12 | Menu links open and close | translateY 100% → 0, reverse on close | 1000ms open stagger 30ms; 600ms close stagger 30ms | reveal open, hover-in close | JS-measured |
| 13 | Menu text hover colour | colour white → grey | 400ms | ease-in | CSS-measured |
| 14 | Index strip morph in | panel fly 800ms after 420ms lead; panels unclip inset(100% 0 0 0) → inset(0% 0 0 0) | 1000ms, stagger 30ms; text unclip 1200ms stagger 30ms | page fly, reveal unclip | JS-measured |
| 15 | Index strip morph out | panels clip away, chosen title rises | clip 700ms stagger 20ms; title 1250ms stagger 60ms | page clip, reveal title | JS-measured |
| 16 | Custom cursor follow | x and y quick-to pointer | 50ms | none | JS-measured |
| 17 | Cursor hover and click pulse | scale 1 → 1.1 hover, 1 → 1.5 click, fill white → transparent | 350ms in, 800ms out after 100ms delay | hover-in, hover-out cubic-bezier(0.23, 1, 0.32, 1) | JS-measured |
| 18 | Footer border colour | border-top-color transparent → hairline | 200ms | ease-in-out | CSS-measured |
| 19 | Headline words, generic reveal | translateY 135% → 0 inside masks | 1300ms, stagger 80ms | reveal cubic-bezier(0.22, 1, 0.36, 1) | JS-measured |
| 20 | Breaker border draw | width 0 → 100vw | 1200ms | line cubic-bezier(0.65, 0.05, 0.36, 1) | JS-measured |
| 21 | Underline draw on index text | scaleX 0 → 1, transform-origin left | 1200ms | reveal cubic-bezier(0.22, 1, 0.36, 1) | JS-measured |
| 22 | Page transition leave and enter | container y 0 → -110px leave; y 120px → 0 enter; overlay yPercent sweep | leave and enter durations from bundle presets | page cubic-bezier(0.645, 0.045, 0.355, 1) | JS-measured |
| 23 | Smooth scroll to top | scroll position → 0 | 1200ms | 1 - (1 - t) to the fourth power | JS-measured |
| 24 | Scroll parallax, longer pages only | image y 0 → -200px scrub; background position centre 0% → centre 100% scrub | scroll-linked, no fixed duration | none, scrub true | JS-measured |
| 25 | Loading spinner, lightbox only | rotation 0deg → 360deg, infinite, 40px ring | 800ms | linear | CSS-measured, artefact class |
| 26 | Slider dot colour, legacy control | background-color and colour | 100ms | default ease | CSS-measured |

Scroll behaviour summary: the homepage does not scroll; wheel and drag gestures change the case instead, with a settle wait of 105ms and load wait of 1500ms in the gesture handler. The menu overlay and index strip contain their own scrolling. No scroll-jacking beyond the case gesture, native scrollbar hidden by design, keyboard arrows and Prev and Next controls always available.

## Responsive
Breakpoints measured in the stylesheet: 1920px, 1024px, 991px, 768px, 767px, and 479px. Mobile capture at 390 by 844 was taken in the same CDP run: inner width 390px, scroll width 390px with no horizontal overflow, h1 font size about 30.5px, body scroll height 844px, confirming the single-screen layout holds on a phone.
- At 1024px and below: root size switches to the tablet clamp, big title steps down proportionally because every size is in rem.
- At 767px and below: root size switches to the mobile clamp clamp(0.75rem, calc(3.4vw + 0.2083vh), 1.5rem); big title uses the 2.6rem mobile size with -0.02rem tracking; full height uses 100dvh; descriptor rows wrap to two lines; the numbers rail moves above the footer strip.
- At 479px and below: menu big text and case titles take the smallest step, contact text stacks, Prev and Next keep 44px tap targets.
- Touch devices: custom cursor removed, case change by swipe, tap on Prev and Next, and tap on a strip case; hover rollovers never stick.
- The clock, case numbers, and descriptor labels never wrap mid-word; long case names break at word masks.

## What does not exist
- No real case pages, about page, or contact form. Every destination is an example link.
- No real photographs, videos, posters, or logo files: labelled placeholders only, including the six case films.
- No light theme, no theme toggle, no cookie banner, no chat widget, no newsletter form.
- No auto-advance on the slider, no progress bar, no pagination dots in the hero (the legacy dot style in row 26 belongs to a lightbox control that this replica omits).
- No analytics, no trackers, no embedded maps or social feeds.
- No prices, no shop, no checkout.

## Build
Single HTML file with embedded CSS and JS, or a small static project with one stylesheet and one script; either is acceptable. Use semantic landmarks: header for the navigation bar, main with one section for the slider, nav for the menu overlay, footer for the strip. Define colour and type as custom properties. Add js and motion classes to the html element from an inline script in the head so masked initial states only apply when animation will run, and remove the motion class under reduced motion. Implement the slider as a small state machine: active index, direction, locked flag during the 1100ms change, rush shortening on repeat gesture, keyboard arrows, wheel with 105ms settle, pointer drag, Prev and Next buttons, numbers column transform step, aria-live announcement of the active case name. Implement the loader as a timeline that always finishes by 4200ms even if assets stall, and skip it entirely on repeat visits within the session if you prefer. Implement the index strip morph with measured panel rectangles and the clip-path values in rows 14 and 15. Implement the custom cursor only when matchMedia hover hover and pointer fine both match. For GSAP rows, load GSAP, ScrollTrigger, Observer, and CustomEase from a CDN and register the named easings with the exact cubic-bezier values; guard every animation behind a reduced-motion check. If GSAP fails to load, the fallback must still show the first case, allow case change by instant cut, and reveal all text within 500ms. Placeholder boxes: absolute inset 0, background --black with a pale tint overlay per case, centred caption in small descriptor text, role img with an aria-label repeating the caption.

## Verify
- Load at 1920 by 1000: loader counts to one hundred, exits upward by about 4200ms, first case title rises masked, borders draw, no horizontal scrollbar.
- Press Next and Prev and use arrow keys: panels slide over 1100ms, title words drop and rise with the stated staggers, numbers column rolls over 400ms.
- Open the index strip with the minimise button: panels unclip with 30ms stagger, select another case, morph back over 800ms.
- Open and close the menu: links rise 1000ms with 30ms stagger, close drops over 600ms, focus returns to the menu link.
- Move the pointer: 30px cursor disc trails at 50ms, scales on hover, pulses on click; on touch it never appears.
- Resize to 390 by 844: single screen, no overflow, title about 30px, tap targets at least 44px.
- Enable reduced motion: no loader, no cursor, instant case cuts, all text visible.
- Disable JavaScript: first case, all six case names, and contact line readable; no loader covering the page.
- Check colour with a picker: ground #1A1A1A, loader #212121, grey #A3A3A3, offwhite #F8F3ED.
- Confirm no currency symbols anywhere and every external-looking link ends at an example address.
