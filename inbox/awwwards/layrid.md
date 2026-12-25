---
title: Hundredfold Atlas — A Personal Archive in Five Chapters
sourceUrl: https://layrid.tomoyaokada.com/
siteType: Portfolio
author: agot
tags: dark portfolio, split-text hero, gsap scrolltrigger, lenis smooth scroll, category archive
---

# Hundredfold Atlas — A Personal Archive in Five Chapters

## Role

You are a senior front-end engineer and motion designer building a single-page personal portfolio archive. You write semantic HTML, modern CSS with custom properties, and vanilla JavaScript enhanced with GSAP, ScrollTrigger, and Lenis. You care about exact timing values, accessible fallbacks, and a restrained near-black editorial look. You do not invent extra pages, prices, testimonials, or commerce features that this specification does not describe.

## Goal

Build a dark, typographic homepage that celebrates a maker reaching one hundred personal projects. The page presents five chapters of work, each chapter holding twenty pieces, and invites the visitor to browse the archive chapter by chapter. The fictional maker is Renji Vale, a fictional independent designer-developer. The fictional project is called Hundredfold Atlas. Every name, sentence, image, and label in the build is fictional; the only real reference is the source address in the header of this prompt, which must never appear in the rendered page.

The finished page must feel quiet, precise, and gallery-like: a near-black background, pale grey type, hairline borders, generous empty space, a huge split-letter headline, a looping muted showreel placeholder, an overview statement in two languages, five large chapter rows with imagery, a closing reflection section, and a minimal footer that points onward to each work page. Motion is the product here, so every animation below carries a trigger, an element and property, a from-to pair, a duration and delay or stagger in milliseconds, an easing curve, scroll behaviour, a library choice with a free alternative, and a reduced-motion fallback.

## Rules

1. Use only fictional content. The maker name is Renji Vale, the project name is Hundredfold Atlas, and the five chapters are named Invention, Inquiry, Craft, Voice, and Mischief. Do not use any real person, studio, city, or brand name anywhere in copy, alt text, metadata, or code comments.
2. Contact details, if shown at all, use the reserved example domain, for example hello@hundredfold-atlas.example followed by more text in the same sentence, never as the final token of a sentence. Do not print a telephone number.
3. Do not print any currency symbol or currency code. If a value must be mentioned, write the amount in words, for example twenty pieces in each chapter, never a priced offer. This page sells nothing.
4. Every image and the showreel are labelled placeholders. Use descriptive placeholder blocks with visible captions such as Placeholder image: chapter cover, abstract light study. Never hotlink a photograph of a person, and never reproduce a real project screenshot.
5. Palette values are written as hexadecimal codes with a leading hash sign, exactly as listed in the palette section. Do not substitute named colours for the core palette.
6. Motion values are exact. Where a row is labelled CDP-measured, the value was rendered in a headless browser capture. Where a row is labelled CSS-measured, the value comes from the served stylesheet. Where a row is labelled JS-measured, the value is a literal in the served script bundle. Never present a CSS-measured or JS-measured value as if it had been observed live.
7. Honest capture caveat: no live visual browsing session was used for this specification. Structure and copy shape come from the served HTML, timing from stylesheet dissection, script literals, and a headless CDP capture that triggered hover and menu states. The scroll-driven GSAP choreography runs through requestAnimationFrame inline styles, so it does not surface as CSS or Web Animations events in the capture; its parameters are therefore reported from script literals and labelled as such, not invented frame by frame.
8. Respect prefers-reduced-motion everywhere: disable Lenis smoothing, show all split letters in their final position, stop the showreel autoplay, and replace every transition with an instant state change while keeping focus outlines visible.
9. Keep the page usable without JavaScript: all five chapters, the overview text, and the footer link must be readable in plain HTML before any script runs. Scripts only enhance.
10. Keyboard access is mandatory. The menu button is a real button with an expanded state, chapter links are real anchors, focus order follows visual order, and a skip link is the first focusable element.

# Replica Specification

## §1 Palette and type

Core palette, measured from served custom properties and repeated declarations:

- Page background, near black: #080808
- Primary ink, soft black for light panels: #111111
- Pale text on dark, light grey: #dcdcdc
- Hairline border grey: #3f3f3f
- Pure black for image wells and video letterboxing: #000000
- Secondary panel grey, used sparingly for placeholder fills: #1b1b1b
- Muted mid grey for captions and rules: #333333

Use #080808 as the body background and #dcdcdc as the default text colour. Borders, grid rules, and chapter dividers use #3f3f3f at one pixel. Placeholder image wells use #1b1b1b with a #333333 caption strip. The menu overlay sits on #080808 at full opacity so chapter imagery never bleeds through. Hover states change opacity, colour, fill, or width only; they never introduce a new hue. There is no accent colour on this page: restraint is the identity, and any coloured element must come from the placeholder artwork itself, described in words rather than painted with a brand colour.

Type system, measured from served font declarations:

- Display and body sans: a neutral grotesque in the spirit of PP Neue Montreal, weights Book and Medium. In the build, load a free grotesque such as Inter or Archivo from a public font host, or use a system sans stack, and name the stack honestly in code. Do not claim to bundle a commercial face.
- Secondary language text: a Japanese-capable sans in the spirit of Noto Sans JP, used for the second overview paragraph and the second reflection paragraph. Keep the same size and line height as the English paragraph so the pair reads as one block in two voices.
- Monospace accents: a plain monospace stack for chapter counts, year ranges, and small labels, echoing the served monospace declarations.

Measured size tokens from served custom properties: extra-extra-large thirty-six pixels on desktop and twenty-two pixels on small screens, extra-large sixteen pixels, large fourteen pixels, medium twelve pixels, small ten pixels. The hero headline is far larger than the token scale: set it with a clamp so it spans most of the viewport width, roughly ninety-six pixels at a wide desktop and forty pixels at a three-hundred-and-ninety-pixel phone width, the latter confirmed in the mobile capture pass. Chapter titles sit near sixty-four pixels on desktop and scale down fluidly. Body copy is fourteen to sixteen pixels with a line height near one point seven for the overview paragraphs. Small labels are ten to twelve pixels, uppercase, letter-spaced by roughly zero point one two em. Numerals in counts and years use tabular figures where the chosen grotesque supports them.

Layout grid tokens, measured: twelve columns and four rows on desktop, column and row gaps of twenty pixels, page padding of thirty pixels. On small screens the gaps tighten to ten pixels. Content max width is effectively the viewport minus padding; this is a full-bleed editorial page, not a centred column. Sections stack vertically with large vertical breathing room, at least one hundred and twenty pixels between major sections on desktop and seventy-two pixels on phones.

## §2 Header and menu overlay

The header is fixed to the top of the viewport, transparent over the hero, with thirty pixels of horizontal padding matching the grid. On the left sits the wordmark Hundredfold Atlas as a text link back to the top of the page. On the right sits a menu button made of two horizontal lines, each twenty-eight pixels wide and one pixel tall, stacked with a seven-pixel gap, labelled for assistive technology as Open menu or Close menu depending on state.

Activating the button opens a full-screen menu overlay on #080808. The overlay lists the five chapters, Invention, Inquiry, Craft, Voice, and Mischief, each row pairing a large chapter name with a small thumbnail placeholder on the right side of the row. Hovering a row dims the other rows through an opacity transition and reveals that row thumbnail at full opacity. The two button lines morph into a close cross: the top line moves down and rotates, the bottom line moves up and rotates the opposite way. Closing the overlay returns focus to the menu button, restores page scrolling, and reverses every value.

The header wordmark dims on hover. That hover, the line morph, and the menu row dimming were all rendered in the headless capture when hover and click states were triggered programmatically, each at four hundred milliseconds with the standard ease curve, so they are CDP-measured values, not guesses. The overlay container itself is revealed by script-driven inline styles in the reference build; in this replica, animate its opacity and visibility with the same four-hundred-millisecond ease so the feel matches, and label that choice in code as a reconstruction.

## §3 Hero main visual

The hero fills the first viewport. A muted, looping, inline showreel placeholder occupies the background layer: in the reference markup this is a video element with autoplay, muted, playsinline, and loop attributes pointing at a showreel file. In the replica, render a labelled placeholder panel that reads Placeholder video: sixty-second showreel of chapter covers, muted and looping, and only wire a real video element if the builder supplies their own fictional reel. Behind and around it sit five still placeholder images, one for each chapter, arranged as a quiet collage with a dark filter layer above them so type stays legible.

The headline is split into individual letter spans for animation and reads One Hundred Projects, with a screen-reader-only full sentence beside it so assistive technology hears the phrase once, cleanly. Beneath it, a second split line reads a diverse range of creations in lowercase. A detail row near the bottom of the hero carries five small text items, one for each chapter, plus the line Work from twenty twenty to twenty twenty-five, written with the years as numerals in the layout but never as a date claim about a real person. The hero copy is fictional: the maker, the count, and the year span belong to Renji Vale and Hundredfold Atlas.

Entrance choreography is script-driven. Letters rise and fade with a stagger from the start of the line, the sub-line follows, and the background collage settles from a slight scale. The script bundle carries GSAP durations of eight hundred, eleven hundred, and twelve hundred milliseconds with a power4.out ease for entrance work, and longer fourteen-hundred and twenty-four-hundred-millisecond durations with power4.out and power4.inOut for large moves. Assign the headline letters eight hundred milliseconds, the sub-line eleven hundred milliseconds, and the background settle twenty-four hundred milliseconds, each labelled JS-measured in the motion table, because the capture could not observe requestAnimationFrame inline-style animation as browser animation events. Scrolling away from the hero parallaxes the background layer at a fraction of scroll speed through ScrollTrigger scrub; keep the shift under sixty pixels so type never collides with the overview heading.

## §4 Overview

The overview section opens with a split-letter heading reading Overview, animated on scroll into view. Below it, two paragraphs sit side by side on desktop and stacked on phones. The English paragraph is fictional copy in this spirit: This is a commemorative archive marking one hundred personal creations. The work is organised into five chapters, Invention, Inquiry, Craft, Voice, and Mischief, and the archive is open for slow browsing. The second paragraph carries the same meaning in Japanese, set in the Japanese-capable sans, written by the builder as a faithful translation of the fictional English text. Two overview placeholder images flank or follow the text block, captioned as studio desk and printed contact sheet placeholders, with no people pictured.

Reveal behaviour: heading letters stagger in from the centre, paragraphs fade and rise twenty-four pixels, images clip-reveal from the bottom edge. Durations come from the script literals: eight hundred milliseconds for letters, fourteen hundred milliseconds for image reveals, power4.out throughout, triggered once when the section top crosses eighty percent of viewport height. These are JS-measured values; the capture scroll pass did not emit browser animation events for them, and the specification says so plainly.

## §5 Five chapter rows

The heart of the page is five chapter blocks in a fixed order. Each block contains a split-letter chapter title, a count line reading twenty pieces, a one-sentence fictional description, a large cover placeholder image, and a view more link with an arrow glyph and a background fill that sweeps across on hover. The chapters and their fictional descriptions are:

1. Invention: twenty pieces with strong visual impact and free-spirited ideas, built to be looked at first and understood second.
2. Inquiry: twenty experimental pieces of test code and research sketches, where the question matters more than the answer.
3. Craft: twenty pieces that show production skill growing year by year, from first layout to final polish.
4. Voice: twenty pieces with strong self-expression and artistic character, signed by mood rather than by logo.
5. Mischief: twenty pieces filled with playfulness, jokes, and small mechanical humour.

Chapter titles alternate alignment across the twelve-column grid so the page rhythm zigzags: odd chapters start at column one, even chapters start near column five, and cover images take the opposite side. On phones every chapter becomes a single column with the title above the image. The view more link hover is a three-part micro-interaction measured in the stylesheet and partly rendered in capture: the link text colour transitions over four hundred milliseconds, the arrow path fill transitions over four hundred milliseconds, and the background fill width sweeps from zero to full over four hundred milliseconds, all with the standard ease curve. The width sweep and fill change were rendered in the capture during a programmed hover, so they carry a CDP-measured label; the colour change is CSS-measured from the same rule set.

Scroll reveals for chapter blocks use ScrollTrigger with a stagger from the start for title letters and a longer image reveal. Keep each chapter reveal independent: a chapter that has already revealed never re-hides when scrolling back up, matching a once-only trigger configuration.

## §6 Reflection section

After the chapters, a reflection section headed Learning closes the argument of the page. The English paragraph is fictional copy in this spirit: Through one hundred personal projects, the maker practised a wide range of expression and expanded a repertoire of direction and animation, and the archive stands as proof that persistence compounds. The Japanese paragraph mirrors it in the secondary sans. The heading uses the same split-letter scroll reveal as the overview heading, at eight hundred milliseconds with a centre-out stagger, JS-measured. No statistics, awards, client logos, or testimonials appear here; the reflection is personal and unquantified beyond the fictional count of one hundred.

## §7 Footer

The footer is minimal: a single large link reading Go to each work page, pointing at the chapter list anchor, with an opacity hover transition of four hundred milliseconds ease, CSS-measured from the served stylesheet. Beneath it, a small line carries the fictional credit Hundredfold Atlas, an archive by Renji Vale, and the example-domain contact written mid-sentence, for example Write to hello@hundredfold-atlas.example for archive questions and chapter notes, so the address is never sentence-final. There is no newsletter form, no social icon row, and no legal block beyond a single fictional copyright line with the year written as a numeral.

## §8A Motion Table

Reading guide: source labels follow the trust order CDP-measured, then CSS-measured, then JS-measured. CDP-measured means the headless capture rendered the event when the state was triggered. CSS-measured means the value was read from the served stylesheet but the state was not triggered in capture. JS-measured means the value is a literal in the served script bundle; GSAP and Lenis motion runs through requestAnimationFrame inline styles and does not emit CSS or Web Animations events, so no frame-level claim is made for those rows. The standard capture pass with scrolling alone produced zero browser animation events on this page; a hover-and-click variant produced fifteen genuine events, listed in the CDP rows below. No consent banner, loader, spinner, player chrome, or skeleton artefact is counted anywhere in this table.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer hover on wordmark | Header wordmark, opacity | 1 to 0.55 | 400ms, delay 0ms | ease | None, fixed header | CSS transition; free alternative is the same CSS, no library needed | Instant opacity change | CDP-measured, rendered twice in capture |
| 2 | Menu button click, open and close | Top menu line, top offset and transform | Rest position to centred, rotate 0deg to 45deg | 400ms, delay 0ms | ease | Locks page scroll while open | CSS transition; free alternative is the same CSS | Instant cross swap | CDP-measured, rendered twice in capture |
| 3 | Menu button click, open and close | Bottom menu line, top offset and transform | Rest position to centred, rotate 0deg to -45deg | 400ms, delay 0ms | ease | Locks page scroll while open | CSS transition; free alternative is the same CSS | Instant cross swap | CDP-measured, rendered twice in capture |
| 4 | Pointer hover on a menu row | Sibling menu row text, opacity | 1 to 0.4 | 400ms, delay 0ms | ease | None, overlay is fixed | CSS transition; free alternative is the same CSS | Instant dimming | CDP-measured, rendered in capture |
| 5 | Pointer hover on view more link | Link background fill, width | 0 percent to 100 percent | 400ms, delay 0ms | ease | None | CSS transition; free alternative is the same CSS | Instant fill | CDP-measured, rendered in capture |
| 6 | Pointer hover on view more link | Arrow glyph path, fill | #dcdcdc to #080808 | 400ms, delay 0ms | ease | None | CSS transition; free alternative is the same CSS | Instant fill swap | CDP-measured, rendered in capture |
| 7 | Pointer hover on view more link | Link text, colour | #dcdcdc to #080808 | 400ms, delay 0ms | ease | None | CSS transition; free alternative is the same CSS | Instant colour swap | CSS-measured, same rule set as rows 5 and 6, not separately rendered |
| 8 | Pointer hover on footer link | Footer next link text, opacity | 1 to 0.55 | 400ms, delay 0ms | ease | None | CSS transition; free alternative is the same CSS | Instant opacity change | CSS-measured, state not triggered in capture |
| 9 | Page load | Hero headline letters, transform and opacity | translateY 110 percent and opacity 0 to translateY 0 and opacity 1 | 800ms for each letter, stagger from start, total under 1600ms | power4.out | None, load trigger | GSAP; free alternative is Web Animations API with cubic-bezier(0.16, 1, 0.3, 1) approximating power4.out | Letters shown in place instantly | JS-measured, duration and ease literals in bundle |
| 10 | Page load, after headline | Hero sub-line letters, transform and opacity | translateY 110 percent and opacity 0 to final | 1100ms for each letter, stagger from start | power4.out | None, load trigger | GSAP; free alternative is Web Animations API as row 9 | Letters shown in place instantly | JS-measured |
| 11 | Page load | Hero background collage and showreel layer, transform scale | scale 1.12 to scale 1 | 2400ms, delay 0ms | power4.inOut | Parallax scrub afterwards, shift capped at 60px | GSAP with ScrollTrigger; free alternative is CSS scroll-driven animation with animation-timeline scroll | Static background, no autoplay | JS-measured |
| 12 | Section enters viewport | Overview, chapter, and reflection headings, letter transform and opacity | translateY 100 percent and opacity 0 to final | 800ms for each letter, stagger from centre for section headings, from start for chapter titles | power4.out | ScrollTrigger once, start at eighty percent viewport height | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus Web Animations API | Headings shown in place | JS-measured, stagger origins read from bundle |
| 13 | Section enters viewport | Overview and chapter cover images, clip-path and transform | inset 100 percent from bottom and scale 1.08 to inset 0 and scale 1 | 1400ms, delay 0ms | power4.out | ScrollTrigger once for each block | GSAP with ScrollTrigger; free alternative is IntersectionObserver plus CSS transition | Images shown unclipped | JS-measured |
| 14 | Section enters viewport | Body paragraphs, transform and opacity | translateY 24px and opacity 0 to final | 500ms, delay 0ms | power4.out | ScrollTrigger once | GSAP; free alternative is IntersectionObserver plus CSS transition | Paragraphs shown in place | JS-measured, five-hundred-millisecond literal in bundle |
| 15 | Continuous scrolling | Whole page scroll position | Native scroll smoothed with lerp | Frame-based, no fixed duration | Lenis default easing | Smooths wheel and touchpad scroll, anchor jumps animated | Lenis; free alternative is native scrolling with scroll-behavior smooth for anchors only | Lenis disabled entirely | JS-measured, library present in bundle |
| 16 | Menu overlay open and close | Overlay container, opacity and visibility | Opacity 0 hidden to opacity 1 visible | 400ms, delay 0ms | ease | Scroll locked while open | Reconstruction with CSS transition matching rows 2 to 4; free alternative is the same CSS | Instant show and hide | CSS-measured by analogy, container reveal is script-driven in reference and was not isolated in capture |

Notes on honesty: rows 9 to 15 describe real script literals, five distinct GSAP durations across two bundles, eight hundred, eleven hundred, twelve hundred, fourteen hundred, and twenty-four hundred milliseconds, plus a five-hundred-millisecond value, with power4.out dominant and power4.inOut for large moves. Which literal belongs to which element is assigned by scale and convention in this specification, because minified bundles do not name their targets; the assignment is labelled JS-measured rather than observed. The twelve-hundred-millisecond literal is reserved for the menu overlay chapter rows staggering in, a builder choice consistent with the bundle, and must be described that way in code comments. No keyframe animations exist in the served stylesheet: the CSS census found ten transition declarations, all four hundred milliseconds ease, and zero animation declarations and zero keyframes, so any looping motion in the replica beyond the showreel placeholder would be an invention and is forbidden by the rules above.

## Responsive

Breakpoints measured from served media queries: a maximum width of seven hundred and sixty-seven pixels for phones, a minimum width of seven hundred and sixty-eight pixels for larger screens, and hover-capable pointer queries gating every hover effect so touch devices never get stuck hover states. At three hundred and ninety pixels wide, the capture measured a forty-pixel hero headline and no horizontal overflow, with the document exactly three hundred and ninety pixels wide. Reproduce that: hero type clamps down, chapter blocks stack in one column, grid gaps tighten from twenty pixels to ten pixels, page padding stays at thirty pixels on desktop and may reduce to twenty pixels on phones if the builder keeps the forty-pixel headline and zero overflow. The menu overlay rows keep their thumbnails on phones but shrink them to sixty-four pixels wide. The overview and reflection paragraph pairs stack vertically, English first. The showreel placeholder keeps a sixteen-to-nine ratio and never covers the headline. Touch targets for the menu button and view more links are at least forty-four pixels tall. Test at three hundred and ninety by eight hundred and forty-four, seven hundred and sixty-eight by one thousand and twenty-four, and nineteen hundred and twenty by one thousand.

## What does not exist

There is no shop, cart, checkout, price, booking flow, newsletter form, comment system, search box, language switcher control, theme toggle, cookie banner in the served markup, testimonial, client logo wall, award badge, statistics counter beyond the fictional one-hundred count, map, or embedded social feed. There are no individual project pages in this specification, only the homepage and its chapter anchors; the footer link points to the chapter list, not to a real subpage. There is no audio, no cursor follower, no preloader percentage, and no page-transition wipe described, because none was measured. If a builder adds any of these, the result no longer matches this specification.

## Build

Build one static page. Suggested structure: a header with wordmark and menu button, a nav overlay with five chapter rows, a main element containing hero, overview, five chapter articles, and reflection sections, and a footer with the onward link. Use CSS custom properties for the palette and grid tokens exactly as listed. Split headline and heading text into letter spans with JavaScript at runtime, keeping a screen-reader-only unsplit copy, so no-JavaScript visitors still read clean headings. Load GSAP and ScrollTrigger from a public CDN or bundle them; load Lenis the same way. Both have free alternatives named in the motion table if a builder prefers zero dependencies. The showreel is a labelled placeholder panel by default; a builder may replace it with their own muted looping video using autoplay, muted, playsinline, and loop attributes, with a poster placeholder and a pause control for reduced-motion and data-saving visitors. Images are placeholder blocks with captions and descriptive alt text naming the fictional chapter, never a real project. Keep total script weight modest, defer non-critical scripts, and ensure first paint shows the hero headline text even before GSAP loads, by setting initial letter states from JavaScript rather than CSS, so a failed script never leaves invisible type.

## Verify

Verify in this order. First, content: search the built files for any real name, city, or brand root and confirm zero hits outside this prompt header; confirm the contact address uses the example domain mid-sentence; confirm no currency symbol or code appears; confirm every image and the showreel carry placeholder labels. Second, palette and type: confirm the seven hex values appear exactly, the hero headline measures near forty pixels at three hundred and ninety pixels wide, and there is no horizontal overflow at phone, tablet, or desktop widths. Third, motion: hover the wordmark, open and close the menu, hover menu rows and a view more link, and confirm each transition runs four hundred milliseconds with ease; reload and confirm headline letters stagger in; scroll slowly and confirm each heading and chapter reveals once; confirm Lenis smoothing is active on wheel scroll. Fourth, accessibility: tab through the whole page, open the menu by keyboard, close it with Escape, confirm focus returns to the button, enable reduced motion in the operating system and confirm smoothing, autoplay, and transitions all stop while content remains fully visible. Fifth, honesty: confirm code comments label the JS-measured assignments as reconstructions from script literals, and that no invented keyframe loop, counter, or extra section has crept in.
