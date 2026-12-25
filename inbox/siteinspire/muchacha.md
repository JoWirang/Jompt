---
title: Brisa Alta — Rooftop Kitchen, Bar and Late Music
sourceUrl: https://muchachamontpellier.fr/
siteType: Food & Drink
author: agot
tags: rooftop restaurant, editorial layout, paper textures, marquee, scroll reveal
---

# Brisa Alta — Rooftop Kitchen, Bar and Late Music

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional rooftop venue that combines a kitchen, a cocktail bar and late-evening music. You work from measured values only: every colour, size, duration and easing in this specification was taken from the served stylesheet, the served script bundle, or a rendered-motion capture of the reference page. Where a value could not be triggered during capture, it is labelled as stylesheet-measured or script-measured rather than presented as observed.

## Goal

Build one long, dark, editorial page that sells an evening rather than a menu. The page opens on a full-bleed moving hero with an oversized wordmark, states the idea in one large serif sentence, walks through three chapters (eat, drink, dance), shows a tilted paper gazette with a vinyl disc, presents the menus as a stack of printed posters, lists opening hours inside a scrolling band, runs a gallery of tilted photographic prints, and closes with a private-hire call and a large footer wordmark. A choice dialog, a full-screen menu panel, a loader mark and a floating chat button sit above the page. All copy is fictional English written for this build; all photography and video are labelled placeholders.

## Rules

- One page, no routing, no backend. Every control either scrolls, opens the menu panel, opens the choice dialog, or is a placeholder link.
- No real brand, person, place, product, price or sentence from any existing site appears anywhere in the build. The venue, its dishes, its drinks and its words are invented.
- Media are labelled placeholders: a framed block carrying a short caption such as "Placeholder: rooftop at dusk, wide shot". Never hotlink stock imagery and never reproduce a real photograph.
- Motion is measured, not decorative guesswork. Use the durations and easings in the motion table exactly; do not substitute a generic fade everywhere.
- Respect reduced-motion preferences: the reference stylesheet carries nine reduced-motion blocks, so the build must too, in spirit if not in count.
- The page must not scroll horizontally at 390px wide; this was verified in capture (scroll width equalled inner width).
- Contact details use a reserved example domain, for instance hello@brisa-alta.example, and never appear as the final token of a sentence.
- Amounts, if any are needed for placeholder menu items, are written in words, never with currency symbols or codes.

## Capture caveat

No live browser observation was available for this specification. Structure and values come from the raw served HTML, CSS and JavaScript plus a headless rendered-motion capture (load, scroll, mobile viewport). States that capture could not trigger, such as the open menu panel and hover treatments, are labelled stylesheet-measured or script-measured in the motion table and must be treated as measured-from-code, not seen working.

# Replica Specification

## §1 Palette and type

The page is built on a deep petrol green-black ground with warm paper and terracotta accents. Measured custom properties:

- Ground: #00232e (page background, header panel, footer background, button background on paper).
- Ink on ground: #ffffff, with muted text at a pale peach #f4d2c5 at eighty percent opacity.
- Paper: #fbefe8, with paper ink #241c16 and paper hairlines at rgba(36, 28, 22, 0.2).
- Paper stack layers: #f6e3d8 behind, #efd3c4 furthest back.
- Accent terracotta: #e29473, with accent ink #2a1410; soft peach line colour #e7beaf.
- Vinyl disc body #101a16 with edge #060c0a and label #e29473.
- Deep reds appear sparingly in printed matter: #771820 and #a8261b, plus a bright coral #ff5a45 for a single stamp-like detail.
- Floating chat button green: #25d366 with white glyph.
- Scrims are black gradients: the hero scrim runs from transparent at the top through rgba(0, 0, 0, 0.45) at forty-five percent to rgba(0, 0, 0, 0.86) at the foot; a media scrim runs rgba(0, 0, 0, 0.44) to rgba(0, 0, 0, 0.76).

Type uses two families: a high-contrast serif display face (Georgia as the named fallback) for headlines, the wordmark and quoted lines, and a clean grotesque sans (Helvetica Neue fallback) for body, labels and navigation. A monospace stack is reserved for tiny reference marks.

- Display headlines: weight 400, uppercase, letter-spacing 0.03em, line-height 0.86. The hero title size is clamp(3rem, 8.7vw, 125px).
- Quoted statement size: clamp(1.5rem, 2.4vw, 34px), line-height 1.3, maximum width 800px.
- Intro statement size: clamp(1.65rem, 2.7vw, 38px), in a block at least clamp(620px, 86vh, 960px) tall.
- Body: 14.5px, line-height 1.62, weight 400.
- Labels: 9px, letter-spacing 0.18em, uppercase.
- Navigation: 11px, letter-spacing 0.14em, weight 500, uppercase; header navigation links render at 14px.
- Buttons: 16px, letter-spacing 0.06em, pill radius 999px, one-pixel outline.
- Card radius 14px; box radius 6px; hero frame radius 16px.
- Shadows: card shadow 0 30px 80px -30px rgba(0, 0, 0, 0.6); image shadow 0 30px 70px -30px rgba(0, 0, 0, 0.5); stack shadow 0 18px 50px -20px rgba(0, 0, 0, 0.7).
- Layout frame: maximum width 1440px; header height 68px; chapter gap clamp(96px, 16vw, 240px).
- Signature easing for almost everything: cubic-bezier(0.22, 1, 0.36, 1). A second, slightly softer curve cubic-bezier(0.23, 1, 0.32, 1) is used for small playful elements such as the shake and nudge treatments.

## §2 Loader and header

On first load a loader covers the viewport: pale peach #e7beaf ground, deep green mark 80px tall, stacking order above everything else. The mark animates in with a 600ms web-animation using the signature easing (capture-verified), then the loader clears to reveal the hero. Keep the loader brief; it is a brand beat, not a progress report, and it must never block content if scripting fails.

The header is fixed, 68px tall, spanning ninety-eight percent of the frame width, with a soft halo layer behind it: a fixed, pointer-transparent strip whose filter transitions over 350ms with the signature easing as scroll state changes (capture-verified). Left: the wordmark as a text lockup. Centre or right: uppercase navigation links at 14px. Right: a pill reservation button and a menu button. Header text starts light over the hero and stays legible over paper sections via the halo, not via a solid bar.

## §3 Full-screen menu panel

The menu button opens a panel 700px wide on desktop, full width on small screens, ground #00232e, sliding over a translucent peach veil. Panel travel is 620ms (stylesheet-measured custom property). Inside, large links at 40px, weight 500, letter-spacing -0.03em, line-height 1.2, colour #f4d2c5, hover colour #e29473, separated by hairlines mixed from the link colour at twenty-two percent. Each item rises in over 500ms with delays starting at 260ms and stepping 55ms per item (stylesheet-measured). Small 11px labels group the links. A close control sits top-right. The panel traps focus while open and closes on Escape.

## §4 Hero

The hero fills the first viewport inside a 4px inset frame with 16px radius and a hairline border of #e7beaf at twenty-five percent opacity, frame maximum width 1600px, gutter 56px. Behind everything: a full-bleed moving image placeholder (labelled "Placeholder: rooftop terrace at dusk, slow pan"), brightness reduced to 0.62, covered by the hero scrim gradient and a grain tile of 120px at seven percent opacity. Video crossfades use a 700ms opacity transition (capture-verified on the reel layer).

Content stacks from the bottom with a gap of clamp(24px, 3.4vh, 48px) and bottom padding clamp(28px, 4vh, 56px): an eyebrow line at clamp(0.85rem, 0.65rem + 0.75vw, 24px), the wordmark at ninety-eight percent width up to 1400px, a lede at clamp(0.95rem, 0.8rem + 1vw, 28px), and a row of two calls to action. Along one edge sits a reel of thumbnail buttons, each 100px square with 8px radius and 10px gaps; the active thumb grows to 120px square, dims to 0.72 opacity with thirty percent grayscale when inactive, and carries a 3px progress bar in #e7beaf inset 10px from its edges. Thumb size, opacity, filter and outline all transition over 450ms with the signature easing (capture-verified, sixteen firings during scroll capture). A soft 110px fade masks the reel ends.

## §5 Intro statement and ruler

Below the hero, a tall intro block (minimum height clamp(620px, 86vh, 960px)) centres one large serif sentence at clamp(1.65rem, 2.7vw, 38px). A hand-drawn underline stroke animates under a chosen word: an 800ms linear dash draw (capture-verified). Behind the text, faint ruler ticks run down the section: tick width 3rem, tick height 1rem, mark length 4px, lines at fourteen percent opacity, small 11px numerals at fifty-five percent opacity, major marks at 12px with 0.08em tracking. The ruler is decoration only and is hidden from assistive technology. A tall wordmark glyph, clamp(72px, 12vh, 250px) high, anchors the composition, with a subtle glitch layer at eleven percent opacity in overlay blend mode.

## §6 Three chapters: eat, drink, dance

Three chapters follow, separated by the chapter gap clamp(96px, 16vw, 240px). Each chapter pairs a huge uppercase serif verb with a portrait media card 270px wide at aspect ratio 270 / 480, overlapping the headline by a negative margin of three and a half percent, shadowed with the image shadow. The verbs, in fictional English: "We eat", "We drink", "We dance". Under each verb, two or three short fictional lines describe sharing plates, poured drinks and late sets, plus a small label row. Media cards are labelled placeholders (for example "Placeholder: sharing plates on a long table, portrait crop").

Chapter media and text blocks reveal on scroll with web animations: 1000ms duration, signature easing, delays of 0ms, 100ms and 160ms across the group (capture-verified). Smaller lines inside chapters use the 550ms reveal described in the motion table.

## §7 Gazette paper stack and vinyl disc

A newspaper-style sheet, maximum width 980px, tilted -1.1 degrees, paper ground #fbefe8, padding clamp(28px, 5vw, 72px), sits over two offset paper layers (#f6e3d8 and #efd3c4) tilted 0.9 and -1.2 degrees with shifts of 12px 10px and -16px 20px. Ruled lines step every 13px at fifty-five percent strength; a 4px gutter rule runs down one side at forty percent opacity. The sheet carries a fictional masthead, a two-column story about the venue, and small printed details. A paperclip graphic, 62px wide, tilted -7 degrees, overlaps the top edge at thirteen percent from the left, offset -30px above the sheet, with a double drop shadow.

Beside the sheet, a vinyl disc slides partly out of a sleeve: disc body #101a16, groove rings every 4px at thirteen percent white, track bands every 46px, label #e29473 at twenty-two percent of the diameter, centre hole at 1.8 percent, disc tilted -6 degrees inside a three percent inset. The sleeve has a stitched inset line at 14px and an opening gradient along one edge. Captions under the sleeve use 11px type at 0.26em tracking. All printed words are fictional; the disc label carries the venue initials only.

## §8 Menus as printed posters

The menus section shows a poster 341px by 460px, tilted -3 degrees, padding 14px, with a 164px header band, an 88px brand mark, 10px line gaps, a giant 96px word across the middle and 10px address type at 0.08em tracking. Behind it, four paper sheets fan out at tilts of 0.8, -1.3, 1.9 and -2.6 degrees with small shifts, each with a one-pixel shadow. The poster image filter is saturate(1.06) contrast(1.02). A pill button under the stack, padding 16px 24px, 16px type weight 600, opens the choice dialog; its background, colour and glyph rotation transition over 300ms with the signature easing (stylesheet-measured). Two menu cards of 528px by 591px with a 48px gap form the wider layout on large screens. Menu content is fictional: dish names invented, amounts in words, no prices in figures.

## §9 Opening hours band and table

A scrolling band, 50px tall, carries the hours in serif uppercase at clamp(1.5rem, 2.6vw, 34px), weight 300, translating from 0 to -50 percent over 39000ms linear, infinite (capture-verified; the stylesheet default of 28000ms is overridden to 39000ms for this band). Below, an hours table at maximum width 1076px: rows 16px type, 18px line-height, day names weight 700, values weight 400, row gap 24px, hairline gaps of 2px. Fictional hours read as words: evenings from six until one, closed on the first day of the week. Two tilted photo placeholders decorate the table: one 190px wide at aspect 0.714, tilted 2 degrees, offset above the table; one 158px wide at aspect 0.802, tilted -5 degrees, hanging below. Both reveal with 800ms web animations, the second delayed 90ms (capture-verified). A pill call to action under the table transitions background and colour over 300ms.

## §10 Gallery of prints

A carousel of photographic prints, each 328px by 400px, five visible, gap 32px, overflowing its frame by one hundred and twenty percent so prints bleed off both edges. Each print has paper margins (top 6.71 percent, sides 4.88 percent, foot 9.76 percent), a photo area of at least 64.74 percent height, and shadow 0 14px 34px -20px rgba(0, 0, 0, 0.4). Prints tilt slightly and straighten on hover over 600ms with the softer easing (stylesheet-measured). One frame reveals with an 800ms web animation delayed 90ms (capture-verified). Captions are fictional one-liners in 11px type. The carousel is draggable and keyboard scrollable; it never auto-advances.

## §11 Private hire call and footer

The footer opens with a call block, height clamp(360px, 44vh, 540px), padding clamp(32px, 5vw, 72px), over a darkened placeholder image with a heavy scrim (rgba(0, 0, 0, 0.72) to rgba(0, 0, 0, 0.78)), title clamp(2rem, 3.6vw, 52px), maximum text width 620px, link row gap 20px. It reveals with a 1000ms web animation (capture-verified). Below: link columns at maximum width 1600px, top padding 200px, column gap 20px, list gap 10px, labels 13px weight 500 tracking 0.08em, body 15px line-height 1.75. Large footer links render around 22px weight 500 tracking -0.03em with dotted leaders. A giant wordmark at eighty percent width in #e29473 fades out through a vertical mask (solid to twenty-five percent, transparent at the foot), cropped by twenty percent. Legal text sits in a 720px column. Social links are text labels only.

## §12 Choice dialog, floating button and small states

A choice dialog appears above a veil of rgba(0, 35, 46, 0.62): card maximum width 720px, padding clamp(30px, 4.2vw, 60px), shadow 0 40px 90px -30px rgba(0, 0, 0, 0.55), rising 14px as it opens. Entrance is two keyframed animations: the veil fades in over 350ms and the card rises from opacity 0, translateY(16px) scale(0.98) over 450ms with cubic-bezier(0.22, 1, 0.36, 1), both capture-verified. Inside: a brand mark 26px to 34px tall, a title at clamp(0.95rem, 1.35vw, 19px), option rows separated by dotted rules with 6px dots, each option washing with a highlight over 350ms and lifting 2px, options staggering in from a 140ms base delay stepping 70ms. A close button, 40px, sits in the corner with a 13px cross. The whole dialog transition duration is 420ms; visibility flips with a zero-duration transition delayed by the same 420ms so exit animations complete.

A floating chat button, 56px circle, green #25d366, inset clamp(18px, 3vw, 34px) from the corner, stacking order 100, carries a white glyph and a subtle pulse: a blink keyframe dipping opacity to 0.35 at its midpoint over 1600ms ease-in-out infinite (stylesheet-measured). An invalid form state shakes its field with a 360ms keyframe moving -4px then 3px on the x axis under the softer easing (stylesheet-measured). Link hovers transition colour over 200ms to 300ms with the signature easing; underlines and outlines follow the same curve.

## §8A Motion Table

Source labels: CDP means the rendered-motion capture recorded the animation starting; CSS means measured in the served stylesheet but not triggered during capture; JS means measured in the served script bundle. Library column names the observed approach and a free alternative that reproduces it.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Loader mark, opacity and transform | hidden → settled | 600 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | none | Web Animations API; free alternative: CSS keyframes | Mark appears instantly, loader clears at once | CDP |
| 2 | Scroll into view | Small text lines, opacity and translateY | offset and transparent → settled | 550 / staggered in 30ms steps from 200 to beyond 1200 / 30 | cubic-bezier(0.22, 1, 0.36, 1) | IntersectionObserver threshold, once | Web Animations API; free alternative: CSS transitions with transition-delay | Lines render settled, no stagger | CDP |
| 3 | Scroll into view | Chapter media cards and statement blocks | offset and transparent → settled | 1000 / 0, 100, 160 / group | cubic-bezier(0.22, 1, 0.36, 1) | IntersectionObserver, once | Web Animations API; free alternative: CSS keyframes | Instant placement | CDP |
| 4 | Scroll into view | Hours photos, menu poster, gallery frame | tilted offset → resting tilt | 800 / 0 and 90 / pair | cubic-bezier(0.22, 1, 0.36, 1) | IntersectionObserver, once | Web Animations API; free alternative: CSS transitions | Resting tilt applied immediately | CDP |
| 5 | Continuous | Hours band, translateX | 0 → -50 percent, loop | 39000 / 0 / none | linear | none, always running | CSS keyframes; free alternative: requestAnimationFrame marquee | Band static, text shown once | CDP |
| 6 | Dialog open | Choice dialog veil, opacity | 0 → 1 | 350 / 0 / none | ease-out | none | CSS keyframes; free alternative: CSS transition | Veil appears instantly | CDP |
| 7 | Dialog open | Choice dialog card, opacity and transform | opacity 0, translateY(16px) scale(0.98) → settled | 450 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS keyframes; free alternative: Web Animations API | Card appears settled | CDP |
| 8 | Scroll | Header halo, filter | clear → softened | 350 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | toggled by scroll position | CSS transition; free alternative: none needed | Halo state swaps instantly | CDP |
| 9 | Reel change | Hero reel thumbs, width, height, opacity, filter, outline | 100px dimmed → 120px active | 450 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS transitions; free alternative: none needed | Active thumb swaps instantly | CDP |
| 10 | Reel change | Hero video layer, opacity | 0 → 1 crossfade | 700 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS transition; free alternative: none needed | Hard cut between stills | CDP |
| 11 | Intro in view | Hand-drawn underline, stroke dash | undrawn → drawn | 800 / 0 / none | linear | IntersectionObserver, once | SVG stroke animation; free alternative: CSS dashoffset keyframes | Underline shown drawn | CDP |
| 12 | Menu open | Menu panel, transform | off-canvas → covering | 620 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | locks page scroll while open | CSS transition; free alternative: Web Animations API | Panel appears without travel | CSS |
| 13 | Menu open | Menu items, opacity and translateY | offset → settled | 500 / 260 base / 55 per item | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS transitions with delay; free alternative: Web Animations API | Items shown settled | CSS |
| 14 | Dialog open | Dialog options, highlight wash and lift | flat → washed, lifted 2px | 350 / 140 base / 70 per option | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS transitions; free alternative: none needed | Wash applied instantly | CSS |
| 15 | Hover | Links and buttons, colour and background | resting → accent | 200 to 300 / 0 / none | cubic-bezier(0.22, 1, 0.36, 1) | none | CSS transitions; free alternative: none needed | Colour swaps instantly | CSS |
| 16 | Hover | Gallery prints, transform | resting tilt → straightened | 600 / 0 / none | cubic-bezier(0.23, 1, 0.32, 1) | none | CSS transition; free alternative: none needed | Tilt unchanged on hover | CSS |
| 17 | Invalid input | Form field, translateX shake | 0 → -4px → 3px → 0 | 360 / 0 / none | cubic-bezier(0.23, 1, 0.32, 1) | none | CSS keyframes; free alternative: Web Animations API | Border colour change only | CSS |
| 18 | Continuous | Floating button pulse, opacity | 1 → 0.35 → 1 loop | 1600 / 0 / none | ease-in-out | none | CSS keyframes; free alternative: none needed | Pulse removed | CSS |
| 19 | Scroll into view | Reveal helper defaults in script bundle | offset → settled | 350, 450, 800, 950 variants / 0 / 30 | cubic-bezier(0.22, 1, 0.36, 1) | IntersectionObserver, once | Web Animations API; free alternative: CSS transitions | Settled immediately | JS |

Filled rows: 19 of 19 carry a measured duration; rows 1 to 11 were recorded starting in rendered capture, rows 12 to 18 are stylesheet-measured, row 19 is script-measured. The loader row is counted because its mark animation is a brand reveal, not a spinner.

## Responsive

Breakpoints measured in the stylesheet cluster at 640px, 768px, 810px, 880px, 1000px, 1024px and 1200px, with hover-only treatments gated behind a hover-capable media query. At 390px by 844px the capture recorded no horizontal overflow and a body height of about 10655px, so the page is a long single column: hero frame inset stays 4px, chapter media cards cap at sixty-two percent width, the menu panel goes full width, the poster stack scales down keeping its tilts, the hours photos shrink (158px and 134px wide) and reposition to the edges, and the footer wordmark keeps its fade mask. Type clamps do most of the work; the display size floor of 3rem keeps headlines bold on phones. Touch targets stay at least 40px: the dialog close button is exactly 40px and the floating button is 56px.

## What does not exist

- No online ordering, no cart, no checkout, no payment step.
- No booking engine; reservation calls open the choice dialog or a placeholder link only.
- No account, login, newsletter backend or form endpoint; any form is a visual placeholder with client-side states only.
- No map embed, no third-party video player, no social feed embed.
- No second page: menus, private hire and legal text are sections or dialogs on this page, not routes.
- No prices in figures and no currency anywhere; placeholder amounts are words.
- No real photography, logo files or icon fonts; every visual is a labelled placeholder or drawn with CSS and inline SVG.

## Build

Build as a single static page with semantic landmarks: header, main with labelled sections, footer, one dialog element for the choice card and one navigation panel. Use CSS custom properties for the palette, type scale and the two easings so the measured values live in one place. Implement reveals with an IntersectionObserver that adds a class once, then run the 550ms, 800ms and 1000ms web animations with the signature easing and the 30ms stagger step; guard every animation behind a reduced-motion check. The marquee duplicates its content exactly once and translates -50 percent over 39000ms linear. Paper stacks, tilts, the vinyl disc and the ruler are pure CSS transforms and gradients. The hero reel swaps placeholder layers with a 700ms opacity crossfade and moves the 450ms thumb transitions. Keep scripting progressive: with scripting disabled, all content is visible, the loader is absent, and the dialog content is reachable as a section.

## Verify

- Header fields present, title fictional, five tags on one line, site type from the allowed list.
- Palette hex values match section one; no colour outside the measured set except black scrims and white.
- Motion table rows match the built durations: 550, 800, 1000 reveals; 39000 marquee; 350 and 450 dialog; 620 panel; 450 thumbs; 700 crossfade.
- At 390px wide there is no horizontal scrollbar and the footer wordmark mask still fades.
- Reduced-motion emulation: no marquee travel, no stagger, no shake, no pulse, content fully visible.
- Keyboard pass: menu panel and dialog trap focus, Escape closes both, reel thumbs are real buttons.
- Text sweep: no real brand, person, place or product names; no currency symbols or codes; example-domain address never ends a sentence; every media block carries a placeholder label.
