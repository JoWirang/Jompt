---
title: Elias Rowan Photography
sourceUrl: https://danielblue.com/
siteType: Portfolio
author: tole
tags: architectural-photography, portfolio, full-bleed-hero, photo-sequence, giant-wordmark
---

# Elias Rowan Photography

## Role

You are a front-end developer building a portfolio homepage, plus one About view, for Elias Rowan, a fictional architectural photographer based in Portland, Oregon. The homepage is a full-bleed hero photograph with a small white header overlaid on it, followed by a long single-column sequence of eleven very large project photographs alternating left and right with wide white gaps between them, each carrying a small caption at its lower edge, and ending in a footer built around a giant serif wordmark, coordinates, a clock, an email address, and a social link label. The About view carries a large serif introduction, a selected-clients list, a features list, and a reach-out block. Build only these two views. Add no project detail pages, no gallery index, no services section, no pricing, no testimonial block, no booking form, and no newsletter prompt.

## Goal

One quiet, gallery-like site where the photographs do all the talking: a white page, near-black text, warm beige and muted green and grey tones inside the imagery, small plain sans-serif capitals for the header and captions, and one elegant large serif reserved for the giant footer wordmark, the large project titles, and the About introduction. Motion is restrained and exact: underline sweeps on links, photographs fading in as they load, a staggered character reveal on the large titles at desktop sizes, and a blinking colon in the clock. Load nothing external, embed no real photography or video, and play no audio. Every photograph and the one motion clip are labelled placeholder boxes describing the intended picture.

## Rules

- Use only the fictional name, clients, projects, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the large titles travelling sideways, for a photograph zooming on hover, or for the clock's numbers changing.
- The character reveal was measured only at the desktop size; do not add it at small sizes, where no character animation was recorded. The exact assignment of delays to individual characters was not isolated, so apply the measured delay steps in reading order as a build arrangement and invent no other delay values.
- Respect reduced-motion preferences: when reduced motion is requested, show every photograph, title, and the clock fully settled at once, with no fades, no character stagger, and no blinking colon.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@elias-rowan.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: boutique store interior with pale timber shelving".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #FFFFFF: the page ground, the wide gaps between photographs, and the small header text overlaid on the hero.
- Black #000000: the darkest text and the deepest placeholder panels.
- Soft black #2C2C2C: the body text colour across the page.
- Olive green #526F2C: a muted green used inside placeholder artwork for planting, painted joinery, and exterior foliage tones.
- Rust #98442C: a warm terracotta-rust used inside placeholder artwork for brick, clay, and timber accents.
- Pale sage #DDDFC5: a pale green-cream used for the lightest interior placeholder panels.
- Warm peach #FFDFC4: a soft peach-cream used for warmly lit interior placeholder panels.

Colour beyond these values — the warm beige and tan of stone and timber, the muted greys of concrete and overcast exteriors, the mid-tones of a shadowed room — is described in words and mixed from the colours above at partial opacity. The page itself stays white with near-black text; colour arrives through the imagery.

Typography by character only, never by name. Two voices: a large, elegant serif with calm, even weight for the giant footer wordmark, the large project titles, and the About introduction; and a small, plain, neutral sans-serif, mostly in capitals, for the header, the photograph captions, the footer details, and the lists. Body text is a modest size with comfortable line height. The contrast is the design: tiny functional capitals against one enormous serif name. Corners are square throughout, with no rounding and no shadow on panels, captions, or rules.

## Header

A single small header row sits overlaid at the top of the full-bleed hero photograph, in small white sans-serif capitals. At the left it reads "ELIAS ROWAN". The navigation items read, in order: "RESIDENTIAL", "COMMERCIAL", "INFO", "MOTION", and "EXTERIORS". Only "INFO" acts: it opens the About view, as a build device, since its destination was not verified by clicking. "RESIDENTIAL", "COMMERCIAL", "MOTION", and "EXTERIORS" render as static, inert text — their destinations were not verified, so they navigate nowhere and open nothing. Hovering a navigation item sweeps an underline in beneath it with the measured timing in the motion table; the sweep is the header's only motion. There is no logo mark, no search control, and no button in the desktop header. At small sizes a menu toggle appears and opens the navigation as an overlay list; that toggle and its measured visibility timing are described in the responsive and motion sections.

## Hero

The hero is one full-bleed photograph filling the first screen, built as a labelled placeholder box reading "Placeholder: boutique store interior with pale timber shelving and soft daylight" on a warm peach and pale sage field. No headline text stands over the photograph; the small white header is the only type on it. At the photograph's lower edge sits a small sans-serif caption in capitals: "MARLOWE GOODS / BOUTIQUE STORE / PORTLAND, OR + 11". The trailing count is part of the caption exactly as written. The hero figures fade in on load with the measured timing in the motion table, and a small clock element in the hero appears after its measured delay; build both so the hero ends fully visible and readable, and so that with reduced motion, or if scripting fails, the hero is simply present in its final state. Do not reproduce any mostly-white first-load state: the page must never sit blank waiting to be scrolled.

## Project sequence

Below the hero, eleven very large project photographs run down the page in a single column, alternating left and right, separated by wide white gaps so each photograph stands alone with air around it. Each photograph is a labelled placeholder box in the measured palette, with a small sans-serif caption in capitals at its lower edge. The captions, in order, are:

1. "HARTLEY STUDIO / ARCHITECTURE / PORTLAND, OR + 11"
2. "JUNE ALDER / INTERIOR DESIGN / PORTLAND, OR + 9"
3. "FERNLINE / DESIGN STUDIO / PORTLAND, OR + 8"
4. "CLARA WREN / INTERIOR DESIGN / NEW YORK, NY + 10"
5. "STUDIO LOOM / INTERIOR DESIGN / BEND, OR + 3"
6. "WILLAMETTE ST / ARCHITECTURE / PORTLAND, OR + 12"
7. "HARBOR CHAPEL / PORTLAND, OR + 7"
8. "CASCADE RIDGE / INTERIOR DESIGN / PORTLAND, OR + 9"
9. "ARCHITECTURE / HOSPITALITY / PORTLAND, OR + 11"
10. "NORA FIELD / INTERIOR DESIGN / PORTLAND, OR + 11"
11. "EXTERIORS / COMMERCIAL + 8"

Each placeholder label describes its intended picture in the same spirit, for example "Placeholder: white gabled house exterior among tall firs", "Placeholder: calm living room with linen sofa and oak floor", "Placeholder: design studio with long shared table and pendant lights", "Placeholder: brownstone apartment interior with marble fireplace", "Placeholder: woven-textile workshop interior", "Placeholder: brick commercial building facade at dusk", "Placeholder: small chapel interior with tall narrow windows", "Placeholder: ridge-top house interior facing the valley", "Placeholder: hotel lobby with stone hearth", "Placeholder: kitchen interior with pale cabinetry", and "Placeholder: commercial building exteriors in overcast light". Vary the panel tones across olive, rust, pale sage, warm peach, white, and soft black so the sequence reads warm, muted, and photographic rather than flat.

Each project also carries a large serif title naming the client, set very large so it feels architectural against the photograph. At desktop sizes the title's characters reveal one by one with the measured character timing in the motion table as the project comes into view. The titles do not travel sideways, are not clipped by the viewport edge in the build, and come to rest fully readable; no sideways movement was ever measured, so invent none. The captions and photographs are static and inert: no project destination was verified, clicking a photograph or caption navigates nowhere, and hovering a photograph changes nothing — no zoom, no caption rearrangement, no overlay. Photographs fade in as they load with the measured timing in the motion table and then rest in their final state. One motion clip appears in the sequence as a labelled placeholder box reading "Placeholder: slow pan across a sunlit interior, silent"; it fades in with its measured timing, plays no audio, and needs no controls, progress bar, or play button in the build.

## Footer

The footer closes the homepage on the white ground. Its centrepiece is the giant wordmark "ELIAS ROWAN" in the large elegant serif, spanning most of the page width. Around it, in small sans-serif capitals, stand: "PORTLAND, OREGON", "ABOUT", "PHOTOGRAPHY", the coordinates "45.5152° N, 122.6784° W", a clock reading "21:29:25 PST", "WORK WITH ELIAS", the email address "HELLO@ELIAS-ROWAN.EXAMPLE", "INSTAGRAM", and the credit line "SITE BY MR + JK". The clock is a static snapshot: its numbers do not tick or update in the build, because no timing for the numbers changing was measured; only its colon blinks, with the measured timing in the motion table, and under reduced motion even the colon rests still. "ABOUT" opens the About view as a build device. "WORK WITH ELIAS" and "INSTAGRAM" render as static, inert text, since their destinations were not verified. Hovering the email address, and hovering the credit line, sweeps an underline in beneath the text with the measured timing in the motion table. Nothing else stands in the footer: no link columns, no social icons, no back-to-top control, and no secondary navigation.

## About view

The About view is a second view reached from "INFO" in the header or "ABOUT" in the footer, with a plain "Back" link returning to the homepage; both directions are build devices, since the navigation mapping was not verified by clicking. Its layout is a build arrangement of the recorded copy, not an observed layout, so keep it simple, white, and in the same two type voices. There is no separate About heading: the introduction itself leads, set large in the elegant serif: "Elias Rowan is an architectural photographer based in Portland, Oregon, with over a decade of experience capturing the spirit of beautiful commercial and residential spaces."

Beneath the introduction, a "Selected Clients" list in small sans-serif capitals names twenty-one fictional clients, in this order: Cascade Ballet, Hartley Retail Group, Alder Design + Build, Northline Athletics, Fern & Field Gardens, Beacon Construction, Stonefield Materials, Summit Sporting Goods, Loom & Thread, June Alder Interior Design, Birchwood Apothecary, Rowan West, Department of Agriculture, Fieldstone Media, Prime Films / New York, Northwind Labs, American Farmhouse Style, Vineyard Row, Meridian Timepieces, Portland Design Magazine, and Nora Field Interior Design.

A "Features" list follows, in the same small capitals: "Represented by - Fieldstone Artists", "SMALL HOUSE, BIG LIVING", "GOOD HANDS", "American farmhouse", "Design Quarterly", "Modern Cabin Journal", and "Food Spaces Magazine".

The reach-out block closes the view: "Reach Out", "Email", the telephone number "503.555.0148", "Instagram", "Interiors + Architecture", "Portland, Oregon", the credit line "Site by MR + JK", and the coordinates "PDX / 45.5231° N 122.6765° W". These coordinates deliberately differ from the homepage footer coordinates; keep both exactly as written and do not reconcile them. Hovering a link in the About lists sweeps an underline in beneath it with the measured timing in the motion table. The email and social labels in this view are static text unless given .example destinations; invent no real addresses.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering and scrolling. On desktop, 919 animations were recorded as started; on mobile, 21. The desktop count is dominated by the character reveal: 445 character elements each started an opacity transition and a visibility transition. No intro gate was found on either viewport. Figure fade transitions that exist in the stylesheet were never recorded as started in either capture, so they are listed for honesty and not built as separate motion.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Character reveal | Scroll into view, desktop only | Individual characters of the large titles (445 recorded) | Each character flips from hidden to visible in a staggered sequence | 0 ms | 40 ms to 440 ms in 40 ms steps | ease | not recorded | Measured in rendered capture on desktop; absent on mobile — build at desktop sizes only, delays applied in reading order as a build arrangement |
| Character visibility | Scroll into view, desktop only | Same 445 characters | Visibility flips together with the opacity change | 0 ms | 40 ms to 440 ms in 40 ms steps | ease | not recorded | Measured in rendered capture on desktop; build paired with the row above |
| Photograph fade-in | Load | Project and hero photographs (14 recorded on desktop, 15 on mobile) | Opacity fades in as each photograph loads | 500 ms | 0 ms | linear | not recorded | Measured in rendered capture on both viewports |
| Hero figures fade-in | Load | Hero figure group | Opacity fades in on load | 400 ms | 0 ms | linear | not recorded | Measured in rendered capture on both viewports |
| Hero clock appearance | Load | Hero clock element | Appears after a delay, with no fade duration | 0 ms | 900 ms | ease | not recorded | Measured in rendered capture on both viewports |
| Motion clip fade-in | Load | The one video element | Opacity fades in when loaded | 400 ms | 0 ms | ease | not recorded | Measured in rendered capture on both viewports; build on the labelled placeholder |
| Navigation underline sweep | Hover | Navigation item underline (5 recorded) | Underline sweeps in beneath the hovered item, scaling horizontally to full width | 800 ms | 0 ms | cubic-bezier(0.77, 0, 0.18, 1) | not recorded | Measured in rendered capture on desktop; not recorded on mobile |
| Footer and credit underline sweep | Hover | Email and credit underlines (4 recorded at full duration) | Underline sweeps in beneath the hovered text, scaling horizontally to full width | 1000 ms | 0 ms | cubic-bezier(0.77, 0, 0.18, 1) | not recorded | Measured in rendered capture on desktop; one further sweep was interrupted mid-hover at a partial duration, which is not a separate timing |
| About link underline sweep | Hover | About list links | Underline sweeps in beneath the hovered link | 1000 ms | not recorded | cubic-bezier(0.77, 0, 0.18, 1) | not recorded | Measured in the stylesheet; the About view was not part of the rendered capture |
| Clock colon blink | Automatic | Clock colon (2 recorded, hero and footer) | Colon blinks, hidden at the midpoint of each cycle, repeating indefinitely | 1000 ms | 0 ms | steps(1, start) on the keyframe segment | Single keyframe at 50% | Measured in rendered capture on both viewports; build the blink, keep the clock numbers static |
| Mobile navigation visibility | Tap | Mobile navigation overlay | Visibility flips as the menu opens | 10 ms | 0 ms | ease | not recorded | Measured in rendered capture on mobile |
| Figure fades | Scroll | Figure groups | Opacity fade in and out variants exist in the stylesheet | 300 ms in, 90 ms out, 300 ms in with 200 ms delay, 200 ms out with 300 ms delay | As listed | linear | not recorded | Measured in the stylesheet only; never recorded as started in rendered capture — do not build as separate motion |
| Page leave fade | Page transition | Whole page | Opacity fades on leaving the page | 200 ms | not recorded | linear | not recorded | Measured in the stylesheet only; not built |
| Large titles travelling sideways | Scroll | Large project titles | Titles were once seen partly clipped at the viewport edges, appearing to move across while scrolling | not recorded | not recorded | not recorded | not recorded | Not recorded — no sideways movement rule was ever measured; titles rest static apart from the character reveal |
| Photograph hover zoom | Hover | Project photographs | Whether a photograph zooms or its caption rearranges on hover could not be verified | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover change on photographs or captions |
| Clock numbers changing | Automatic | Clock time text | The time text updates on the reference page | not recorded | not recorded | not recorded | not recorded | Not recorded — build the clock as the static snapshot "21:29:25 PST" |
| Page scroll | Scroll | Whole page | Scrolling moves the page upward through the photograph sequence toward the footer | not recorded | not recorded | not recorded | not recorded | Normal scrolling only, apart from the measured reveals above |

No other motion exists in the build. There is no marquee, no carousel, no parallax layer, no cursor follower, and no looping animation beyond the clock colon blink.

## Responsive

The page was captured rendered at 1440 by 900 on desktop, where it measured 6969 px tall, and at 390 by 844 on mobile, where it measured 5403 px tall. The photograph fade-in at 500 ms, the hero figures fade-in at 400 ms, the hero clock appearance after 900 ms, the motion clip fade-in at 400 ms, and the clock colon blink at 1000 ms were recorded at both sizes, so those apply everywhere. The character reveal and the underline sweeps were recorded only on desktop; at mobile size no character animation and no underline sweep started, so small screens show titles whole and settled, and links carry no hover sweep. A menu toggle was recorded at mobile size, opening the navigation with the 10 ms visibility flip in the motion table; build that toggle, showing the same five navigation items in an overlay list, with "INFO" still opening the About view and the other four items still inert. No breakpoint values were recorded, and the exact small-screen arrangement beyond the toggle was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens keep the single column: the hero fills the first screen with the header overlaid, the eleven photographs stack at full width with the same wide white gaps and captions, the large serif titles shrink to fit without clipping, and the footer wordmark scales to the page width with its small details wrapping beneath it. The About view stacks its introduction, lists, and reach-out block in one column. Nothing may scroll horizontally at 390 px wide.

## What does not exist

- No project detail pages, and no third view of any kind; photographs and captions do not navigate.
- No sideways-travelling or viewport-clipped titles; large titles rest static apart from the desktop character reveal.
- No photograph hover zoom, caption rearrangement, or overlay on hover.
- No ticking clock; the time is the static snapshot "21:29:25 PST", with only the colon blinking.
- No mostly-white first-load state; the page is readable from the start and never waits for scrolling to appear.
- No figure fade motion beyond the measured photograph and hero fades; the stylesheet-only figure fades are not built.
- No page-transition fade between the homepage and the About view.
- No character reveal and no underline sweeps at mobile size.
- No real photography, video, or audio; every image and the motion clip are labelled placeholder boxes.
- No services section, pricing, testimonials, form, or newsletter prompt.
- No marquee, carousel, cursor effect, or looping animation beyond the clock colon blink.
- No banner, popup, badge, chat widget, or consent prompt.
- No rounded corners, shadows, or gradients on panels, captions, or rules.

## Build

Build two self-contained views with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic elegant serif stack for the wordmark, large titles, and About introduction, a generic sans-serif stack for everything else, and the seven measured colours only. Lay the homepage out as one column — full-bleed hero placeholder with the small white header overlaid, then the eleven large placeholder photographs alternating left and right with wide white gaps, small capital captions at their lower edges, large serif client titles, one silent motion-clip placeholder in the sequence, and the footer with the giant wordmark, coordinates, static clock, email, social label, and credit line. Build the About view as a simple white arrangement of the introduction, the twenty-one-client list, the features list, and the reach-out block, reached from "INFO" and "ABOUT" with a "Back" link home. Implement the measured motion exactly: photograph fade-in 500 ms linear, hero figures fade-in 400 ms linear, hero clock appearance 0 ms after a 900 ms delay, motion clip fade-in 400 ms ease, navigation underline sweep 800 ms cubic-bezier(0.77, 0, 0.18, 1), footer, credit, and About underline sweeps 1000 ms with the same easing, desktop character reveal at 0 ms duration with delays from 40 ms to 440 ms in 40 ms steps and ease timing on both opacity and visibility, clock colon blink 1000 ms with steps(1, start) at the 50% keyframe repeating indefinitely, and the mobile navigation visibility flip at 10 ms. Keep every other element static and inert, keep the clock numbers frozen, and under reduced-motion preferences settle everything instantly with no blink. All links point to in-page anchors or .example addresses.

## Verify

- The header overlays the hero in small white capitals: "ELIAS ROWAN" at the left, then "RESIDENTIAL", "COMMERCIAL", "INFO", "MOTION", "EXTERIORS", with only "INFO" acting and an 800 ms underline sweep on hover.
- The hero is a full-bleed labelled placeholder with no headline and the caption "MARLOWE GOODS / BOUTIQUE STORE / PORTLAND, OR + 11" at its lower edge.
- Exactly eleven project placeholders follow in the recorded caption order, alternating left and right with wide white gaps, each with its descriptive label, large serif title, and small capital caption.
- One silent motion-clip placeholder stands in the sequence, fading in at 400 ms, with no audio and no controls.
- Photographs fade in at 500 ms linear and the hero figures at 400 ms linear, on desktop and mobile alike, and the page is never blank or mostly white on load.
- At desktop size the large titles reveal character by character at 0 ms duration with 40 ms to 440 ms staggered delays; at mobile size titles are whole and settled with no character animation.
- The footer shows the giant serif "ELIAS ROWAN", "PORTLAND, OREGON", "ABOUT", "PHOTOGRAPHY", "45.5152° N, 122.6784° W", the static clock "21:29:25 PST" with a blinking colon, "WORK WITH ELIAS", "HELLO@ELIAS-ROWAN.EXAMPLE", "INSTAGRAM", and "SITE BY MR + JK", with 1000 ms underline sweeps on the email and credit line.
- The About view leads with the large serif introduction, lists exactly twenty-one clients and seven features, and closes with the reach-out block and the differing coordinates "PDX / 45.5231° N 122.6765° W".
- Only the seven measured hex values appear in the build, type is the elegant serif and plain sans-serif pairing throughout, and corners are square with no shadows.
- No banner, popup, form, audio, external request, or real photograph appears anywhere, and at 390 px wide the page is one readable column with a working menu toggle, no horizontal scrolling, and everything settled instantly under reduced motion.
