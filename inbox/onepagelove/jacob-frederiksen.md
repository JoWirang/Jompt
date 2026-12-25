---
title: Signe Aker — Creative Frontend Developer
sourceUrl: https://jacobfrederiksen.com/
siteType: Portfolio
author: agot
tags: portfolio, webgl, virtual-scroll, typography, minimal
---

# Signe Aker — Creative Frontend Developer

## Role

You are a senior creative frontend developer building a one-page portfolio for Signe Aker, a fictional freelance creative frontend developer. The page is a single self-contained HTML file: semantic markup, modern CSS, and vanilla JavaScript, with one optional library loaded from a public CDN — a 2D WebGL renderer (PixiJS) for the image layer — plus a clearly described free alternative for every effect that uses it. There is no framework, no build step and no backend. Every value is exact: colours as hex, type sizes in rem against a fluid root, timings in ms with cubic-bezier easings, scroll physics as lerp factors and clamp ranges. Motion values are labelled by source: CDP rendered for values confirmed in a rendered browser capture, CSS measured for values read from the stylesheet, JS literal for constants read from script code. All names, projects, places and links are fictional; all imagery is a labelled placeholder box; no real person, client, logo or photograph may appear.

## Goal

Recreate a stark, typographic portfolio that behaves like a physical object. A black loading screen speaks two words, "Hello" then "World", each rising through a mask, then the whole loader fades away to reveal an enormous centred headline, "Creative Frontend / Development", in light uppercase grotesque type on a near-black ground. The page does not scroll natively: the wheel drives a virtual scroll position that eases toward its target with a lerp factor of 0.11 per frame, the whole content wrapper translates, sections skew slightly with scroll velocity, project titles rise line by line as they arrive, and the photographs live on a WebGL canvas where they split their red channel vertically with velocity, bulge gently toward the cursor, and carry a whisper of animated noise. It should feel like pushing a heavy sheet of glass: smooth, slightly elastic, never snapping.

## Rules

- One self-contained HTML file. No external images, no external fonts beyond the grotesque stack named in section 1, no analytics, no embeds.
- Every image is a labelled placeholder box with the stated aspect ratio, a flat palette fill, and a small centred caption, for example "Placeholder — studio portrait, square". On desktop the placeholder's visual is mirrored onto the WebGL canvas; the DOM box itself becomes transparent once the canvas takes over.
- All copy is the fictional copy in this specification, verbatim. Project names and years are fictional. Do not add prices, rates, client logos, testimonials or a contact form.
- Contact links point to hello@signeaker.example and https://social.signeaker.example/profile, always with surrounding text or a path after the domain, never as the final characters of a sentence.
- The virtual scroll must never trap the user: keyboard scrolling, touch scrolling and reduced-motion preferences all fall back to native scrolling with the wrapper transform removed.
- Focus must be visible: 1px solid outline in pale blue #c4d7dd, offset 4px, on every link.
- With JavaScript disabled, all content is visible in final position, the loader is absent, and the page scrolls natively.

## Replica Specification

## §1 Palette and type

Palette, exactly five colours:

- Near-black violet, page ground and loader ground: #030007
- Sand, image placeholder fill and warm accent: #f5d8ba
- Brick red, rare accent for the availability dot and selection: #b83333
- Pale blue, secondary accent, focus outline and link hover: #c4d7dd
- White, primary text: #ffffff

Text is white on near-black throughout. Sand appears only as the fill behind images before they load and as the ground of the placeholder boxes. Brick red and pale blue are seasoning: one small dot, one hover state, never large fields. There are no gradients in the DOM layer; all richness comes from the canvas effects in section 7.

Type is one grotesque sans family in two weights, with a serif and a mono as quiet fallbacks:

- Primary: "Grotesk Sans", "Helvetica Neue", Arial, sans-serif. Weight 300 for headlines and project titles, weight 400 for body and labels. Line-height 1.0 for display, 1.5 for body.
- Serif fallback, used nowhere by default but declared: Garamond, Georgia, serif.
- Mono fallback for the footer year and availability line if desired: Menlo, Consolas, monospace.

The root font size is fluid: html font-size 4vw on small screens, stepping down proportionally at larger breakpoints so the rem scale below stays sane; the practical result, confirmed in capture, is a hero headline of about 37.7px at 390px wide and roughly 93px at desktop widths. The type scale, CSS measured:

- text-xs: 0.75rem
- text-sm: 0.875rem
- text-base: 1rem
- text-lg: 1.618rem
- text-xl: 2.418rem
- text-2xl: 3.236rem
- text-3xl: 5.854rem

Almost everything is uppercase with tight tracking (letter-spacing -0.02em on display sizes) and line-height 1.0. Layout is a 16-column grid inside a wrapper with 5vw side padding on mobile and 2.5vw on desktop (min-width 1024px). Breakpoints are 640px, 768px, 1024px and 1280px; the one that matters most is 1024px, where type jumps a full step (text-xl becomes text-3xl, text-sm becomes text-base) and two-column blocks form. Vertical rhythm is generous: sections separated by 8rem of margin on mobile, up to 16rem on desktop.

## §2 Loader

A fixed, full-viewport layer, z-index 50, ground near-black #030007, containing two masked words stacked at centre: "Hello" and "World", each in text-xl uppercase light grotesque, each inside an overflow-hidden mask. Choreography, CSS measured and confirmed CDP rendered: each word starts at translateY 100 percent and animates to translateY 0 over 850ms with cubic-bezier(0.455, 0.03, 0.515, 0.955) after a 450ms delay, fill forwards (keyframe name moveUp); then each word exits upward to translateY -100 percent over 450ms with the same easing (keyframe name moveUpOver). The loader layer itself then transitions opacity 1 to 0 over 750ms with cubic-bezier(0.455, 0.03, 0.515, 0.955) after a 450ms delay, and is removed from display once transparent. Only when the loader finishes does the virtual scroll accept wheel input; before that, wheel events are ignored. Total loader presence is about two seconds. Reduced motion: no words, no fade; the page is simply present. No JavaScript: no loader at all.

## §3 Header

A slim fixed header, transparent, padding 24px at the wrapper edges. Left: the wordmark "Signe Aker" in text-sm uppercase, linking to the top of the page. Right: a "Get in touch" link in text-sm uppercase pointing to hello@signeaker.example with the words "Get in touch" as its label. Both links hover to pale blue #c4d7dd over 350ms ease-in-out (CSS measured: transition all 0.35s ease-in-out). The header does not hide on scroll and has no background blur; it floats over the moving content, which is part of the charm. On mobile the two items remain on one line; nothing collapses into a burger menu, because there is nothing else to navigate to.

## §4 Hero

Centred, full width, margin 8rem vertical on mobile and 8rem on desktop, inside a wrapper block that skews with scroll velocity (section 8). The headline is an h1, text-xl on mobile and text-3xl on desktop, weight 300, uppercase, tracking tight, line-height 1.0, two centred lines: "Creative Frontend" and "Development". Each line sits in an overflow-hidden reveal mask (section 9) and rises on arrival — in practice immediately after the loader — over 800ms with cubic-bezier(0.215, 0.61, 0.355, 1), the second line delayed 100ms (CDP rendered: transform and opacity transitions at 800ms, delays 0ms and 100ms). Beneath the headline, after a 3rem gap on mobile and 8rem on desktop, the name "Signe Aker" in text-sm to text-base uppercase, centred. Nothing else: no subheading, no button, no scroll cue. The emptiness is the design.

## §5 Portrait and introduction

A grid block, margin 8rem vertical. First a square placeholder image (aspect ratio 1:1) spanning the full 16 columns on mobile and columns 1 to 16 on desktop as a wide square crop, caption "Placeholder — studio portrait, square", fill sand #f5d8ba. On desktop this image is handed to the WebGL canvas (section 7) and the DOM box fades to opacity 0 while keeping its layout space. Below it, spanning columns 1 to 16 on mobile and columns 9 to 16 on desktop, an uppercase paragraph at text-sm to text-base, line-height 1.0: "I have spent the last seven years building websites and honing my craft to a point where all that matters is imagination, creativity and solving the problem that your business or users face. My focus is always on modularity, beautiful design and smooth collaboration." The paragraph is not masked or revealed; it simply arrives with the scroll, skewing slightly as it passes.

## §6 Project index

A wrapper block, margin 4rem vertical, containing an unordered list, centred, uppercase, weight 300, text-xl on mobile and text-3xl on desktop, line-height 1.0. Ten fictional projects, each a list item with 2rem vertical padding on mobile and 4rem on desktop, 3rem horizontal padding, the whole item one link opening in a new tab to a fictional address such as https://project-one.signeaker.example/work with a path after the domain. Each item shows the project name as an h3, tracking tight, inside a reveal mask, and beneath it the year in text-base uppercase, weight 400, also inside a reveal mask. The list, verbatim:

- Northlight Studio — 2021
- Green Meadow — 2020
- Lantern Films — 2020
- Paper Planes — 2020
- Harbour Radio — 2020
- Away Kit — 2020
- Quiet Systems — 2020
- Fjord Biennale — 2019
- Solar Cooperative — 2019
- Pocket Bank — 2017

Every title and year rises over 800ms with cubic-bezier(0.215, 0.61, 0.355, 1) when its mask enters the viewport (CDP rendered: twenty such transitions captured across the list, ten titles and ten years, each transform plus opacity). Hovering a project name shifts it to pale blue #c4d7dd over 350ms ease-in-out; there are no thumbnails in the list and no hover image reveal — the typography is the interface. The whole list block skews with scroll velocity as one sheet (section 8).

## §7 WebGL image layer

A fixed canvas behind the content (z-index below the wrapper, above the page ground), transparent, antialiased, resolution 1, manually rendered on each scroll update rather than on its own ticker. On desktop, each placeholder image registers itself with the canvas: the canvas draws the same rectangle at the same position, offset by the current virtual scroll, and the DOM image is set to opacity 0. Three effects run continuously, all JS literal:

- Channel split: each image has an RGB-split filter whose red channel is offset vertically by clamp(150 times velocity, -50, 50) pixels, green and blue unoffset. At rest the image is clean; flick the wheel and the red channel shears away, then settles as velocity decays.
- Bulge: a bulge-pinch filter over the whole stage, centre at the lerped cursor position normalised to 0 to 1 on both axes, strength clamp(0.2 plus 0.5 times negative velocity, -0.5, 0.5). The image field swells gently around the cursor and breathes with scroll speed.
- Noise: a film-noise filter, noise amount 0.1, noise size 1, sepia 0, scratch 0, vignetting 0, seed re-randomised every frame, giving a faint living grain over the images only.

Free alternative if the library is unavailable: keep DOM images visible, apply a CSS filter of contrast 1.02 and a repeating noise overlay at 0.05 opacity, and fake the channel split during fast scroll with two absolutely positioned copies offset by the same clamp formula. On mobile and on touch devices the canvas layer is disabled entirely and DOM images simply show. Reduced motion: canvas disabled, images static.

## §8 Virtual scroll and velocity skew

The signature system, JS literal throughout. On desktop with a fine pointer: the content wrapper is absolutely positioned at top 0, left 0, width 100 percent, transform-origin centre. Wheel events add their deltaY to a target scroll value, clamped between 0 and the maximum scroll (wrapper height minus viewport height). Each animation frame, current scroll lerps toward target scroll with factor 0.11; acceleration is (current minus target) divided by 1280; velocity equals that acceleration. The wrapper transform is translateY of negative current scroll in px. The cursor is tracked the same way: current mouse position lerps toward the real cursor with factor 0.11 per frame, mouse acceleration is the difference divided by 1280. Every frame dispatches an update carrying current scroll, velocity, lerped cursor and viewport size; the canvas layer and the reveal system listen to it. Sections wrapped in the skew container set their transform to skewY of negative 14 times velocity, in degrees — a fast flick tilts the whole sheet by a few degrees, easing back to flat as velocity decays. Reveal masks trigger when current scroll plus 0.9 times viewport height passes the mask offset top. Touch devices, coarse pointers, keyboard users and reduced-motion users get native scrolling: no wrapper transform, no skew, reveals triggered by IntersectionObserver instead. The page must remain fully usable in that mode.

## §9 Reveal masks

The reusable reveal primitive, CSS measured and CDP rendered. A mask is overflow hidden; its direct children start at translateY 100 percent and opacity 0, with will-change transform, transitioning transform and opacity over 800ms with cubic-bezier(0.215, 0.61, 0.355, 1). The second child delays 100ms, the third 200ms, the fourth 300ms — captured delays were exactly 0ms, 100ms, 200ms and 300ms across the hero and availability lines. When the mask enters view (section 8 trigger), a class flips children to translateY 0 and opacity 1, once only; scrolling back up never reverses it. Used by: hero headline lines, every project title and year, the availability statement lines. Reduced motion: children start in final position with no transition.

## §10 Availability statement

A centred block, margin 8rem vertical on mobile and 16rem on desktop, columns 2 to 15. An h2 at text-lg to text-2xl, weight 300, uppercase, line-height 1.0, inside a reveal mask, reading across four masked spans: "Currently based in a northern harbour city. I work with agencies, companies and people all over the world, creating rich experiences using the basic building blocks of the web." Beneath it, after 3rem on mobile and 8rem on desktop, a line at text-xs to text-base uppercase inside its own reveal mask: "Available for work:" followed by the current month name and year, computed at runtime, preceded by a 8px brick-red dot #b83333, border-radius 50 percent. The month names are January, February, March, April, May, June, July, August, September, October, November, December — full names, not abbreviations.

## §11 Studio photographs

A grid block, margin 8rem vertical, two square placeholder images side by side on desktop (columns 1 to 8 and 9 to 16), stacked on mobile. Left caption beneath, text-sm to text-base uppercase, margin-top 1.5rem: "The office". Right caption: "The harbour". Placeholder captions inside the boxes: "Placeholder — studio interior, square" and "Placeholder — harbour at dusk, square", fills sand #f5d8ba and pale blue #c4d7dd respectively. Both images join the WebGL layer on desktop exactly as in section 7. No reveal mask here; they arrive with the scroll and take the velocity effects.

## §12 Footer

A wrapper block, margin 8rem vertical, centred text. The name "Signe Aker" in text-base uppercase; beneath it a link row, text-sm uppercase, items separated by a middle dot with 12px gaps: "Mail" to hello@signeaker.example, "Social" to https://social.signeaker.example/profile, "Network" to https://network.signeaker.example/in/profile, each with text or path after the domain. Beneath that, in text-xs uppercase at sixty percent white: the current year, computed at runtime, followed by "All rights reserved". No address, no phone, no legal links, no back-to-top button. The footer skews with velocity like every other sheet section, then settles flat at rest.

## §8A Motion Table

Trust order: CDP rendered outranks CSS measured, which outranks JS literal. A rendered capture session (load, wheel scrolling through the full page, mouse movement) recorded 57 animation events; excluding the five loader artefacts in rows 1 and 2, 52 genuine site-motion events were captured, dominated by the 800ms reveal transitions of row 3. Frame-driven systems (rows 5 to 9) write transforms and shader uniforms directly and emit no browser animation events, so they are labelled JS literal with their exact constants.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Loader words, translateY in mask | 100 percent → 0, then 0 → -100 percent | 850ms / 450ms, exit 450ms / — | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Wheel locked until loader ends | Pure CSS keyframes; no library needed | No loader | CDP rendered |
| 2 | Loader words done | Loader layer, opacity | 1 → 0, then display none | 750ms / 450ms / — | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Unlocks virtual scroll | Pure CSS transition | Instant | CDP rendered |
| 3 | Mask enters viewport | Reveal children, translateY + opacity | 100 percent + 0 → 0 + 1 | 800ms / 0ms, second child 100ms, third 200ms, fourth 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Trigger at scroll + 0.9 viewport height past offset; once only | Pure CSS transition plus scroll listener; free alternative: IntersectionObserver | Children in place | CDP rendered |
| 4 | Hover / focus on link | Link colour | White #ffffff → pale blue #c4d7dd | 350ms / 0ms / — | ease-in-out | Unaffected by scroll | Pure CSS transition | Instant colour | CSS measured |
| 5 | Wheel | Virtual scroll position | Current → target, lerp 0.11 per frame | Frame-based, no fixed duration | Exponential ease-out | Whole page; native on touch and keyboard | Custom script; free alternative: a smooth-scroll helper library with lerp 0.11 | Native scroll | JS literal |
| 6 | Scroll velocity | Sheet sections, skewY | 0 → -14 times velocity degrees, decaying to 0 | Frame-based | Follows velocity decay | Proportional to flick speed | Custom script; free alternative: none needed, ten lines of script | No skew | JS literal |
| 7 | Scroll velocity | Image red channel offset | clamp(150 times velocity, -50, 50) px vertical | Frame-based | Follows velocity decay | Settles clean at rest | PixiJS RGB-split filter; free alternative: layered copies offset by same formula | Clean image | JS literal |
| 8 | Cursor move + velocity | Bulge filter centre and strength | Centre at lerped cursor normalised 0 to 1; strength clamp(0.2 - 0.5 times velocity, -0.5, 0.5) | Frame-based, cursor lerp 0.11 | Exponential ease-out | Breathes with scroll speed | PixiJS bulge filter; free alternative: radial scale transform on hover | No bulge | JS literal |
| 9 | Continuous | Film noise seed | Re-randomised every frame, amount 0.1, size 1 | Frame-based | Random | Images only, not text | PixiJS noise filter; free alternative: static noise overlay at 0.05 opacity | No grain | JS literal |
| 10 | Image registers on desktop | DOM image opacity | 1 → 0 as canvas takes over | Instant swap, layout space kept | — | Canvas follows virtual scroll | PixiJS; free alternative: keep DOM image | DOM image shown | JS literal |

Two implementation notes. First, the reveal easing cubic-bezier(0.215, 0.61, 0.355, 1) is a strong ease-out: most travel happens early, then a long settle; do not substitute a generic ease-out or the page will feel wrong. Second, velocity is small by construction — acceleration divides the scroll gap by 1280 — so skew and channel split stay subtle; if your implementation looks dramatic, your constants are wrong.

## Responsive

Breakpoints at 640px, 768px, 1024px and 1280px, with 1024px carrying the real change. Below 1024px: wrapper padding 5vw, hero text-xl (about 37.7px at 390px wide, CDP rendered, with no horizontal overflow), project list text-xl, introduction and photographs stacked full width, availability text-lg, section margins 8rem. At and above 1024px: wrapper padding 2.5vw, hero and project list text-3xl, introduction paragraph in columns 9 to 16, photographs side by side in columns 1 to 8 and 9 to 16, availability text-2xl with 16rem margins. The WebGL layer, virtual scroll and skew exist only on fine-pointer desktop; touch devices at any width get native scroll, visible DOM images and IntersectionObserver reveals. Tap targets for project rows are the full padded rows, far above 44px. The loader words scale with the same type steps.

## What does not exist

There is no navigation menu beyond the header wordmark and contact link, no about page, no case-study pages, no blog, no services list, no skills grid, no client logo wall, no testimonials, no awards list, no rates or pricing, no contact form, no newsletter, no social feed, no video, no audio, no map, no cookie banner, no chat widget, no dark-mode toggle (the page is simply dark), no search and no footer sitemap. Project rows have no thumbnails and no hover previews. If a component is not described here, do not build it.

## Build

Build in this order. First, the static page: header, hero, portrait and introduction, project index, availability, photographs, footer, all copy verbatim, placeholder boxes with captions and ratios, loader markup present but inert. Second, the palette, type scale, grid and breakpoints from section 1. Third, CSS motion: loader keyframes, reveal masks, link hovers. Fourth, the scroll engine: wheel capture, lerp loop, velocity computation, wrapper transform, skew sheets, reveal triggering, with native-scroll fallbacks for touch, keyboard and reduced motion. Fifth, the WebGL layer: register images, channel split, bulge, noise, manual render on update; or the free alternative from section 7. Sixth, accessibility: focus outlines, semantic landmarks, alt text on placeholders via role img and aria-label, reduced-motion and no-JavaScript passes. Comment each motion block with its table row number.

## Verify

Check in a real browser at 1920 by 1000 and 390 by 844. One: loader speaks both words and is gone within about two seconds, and wheel input before that does nothing. Two: hero lines rise over 800ms with the second delayed 100ms, easing cubic-bezier(0.215, 0.61, 0.355, 1). Three: wheel scrolling eases with lerp 0.11, sections skew by -14 times velocity degrees and settle flat, and the page never scrolls natively on desktop. Four: every project title and year reveals once at 800ms as it arrives; scrolling back up does not reverse it. Five: images split their red channel up to 50px on a hard flick and are clean at rest; the bulge follows the cursor smoothly; grain is visible on images only. Six: availability line shows the current month and year with the brick-red dot. Seven: on a touch device or with reduced motion emulated, scrolling is native, images are plain DOM, nothing skews or splits, and all content is reachable. Eight: with JavaScript disabled, the full page reads top to bottom with no loader. Nine: at 390px wide there is no horizontal overflow and the hero is about 37.7px. Ten: search the file for any real person, client, place, currency symbol or non-example external link; there must be none.
