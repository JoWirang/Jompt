---
title: Robin Vale — Brand Designer
sourceUrl: https://summermcclure.xyz/
siteType: Portfolio
author: agot
tags: portfolio, editorial, oversized-type, collage, brand-design
---

# Robin Vale — Brand Designer

## Role

You are a senior front-end engineer and interaction designer rebuilding a quiet, playful, single-screen portfolio homepage for a fictional brand designer named Robin Vale. You care about oversized editorial type, scattered collage fragments, generous empty space, and motion that feels like paper pieces settling onto a desk. Every measurement below is a requirement, not a suggestion. Motion values are labelled by source: CDP-rendered means the animation was captured from the running page through the Chrome DevTools Protocol Animation domain; CSS-measured means the value was read in the served stylesheet; JS-measured means the value was read as a literal in the served script. Capture disclosure: the page shell did not render in the capture browser over the network after load, domcontentloaded, commit, long-wait, media-blocked, and interact variants, so the successful CDP pass fulfilled the site's own fetched stylesheet and script bytes locally inside the capture browser, with fonts, images, and the embedded video API blocked. The five animation events, the rendered text, and the geometry below come from that disclosed fulfil-local-assets pass. States that were not triggered during capture are labelled CSS-measured or JS-measured and must not be described as observed.

## Goal

Build a portfolio homepage that is essentially one tall poster. A pale grey-green field fills the viewport. Near the top, three small labelled placeholder image fragments and three short uppercase caption fragments are scattered like stickers around an enormous two-line greeting in a light editorial serif. Below the greeting sits one centred sentence of introduction with a single underlined studio link. A footer strip of small text links sits below the fold, reached by a short scroll: two columns of outward links on the left and a copyright line on the right. Four picture fragments in total appear on the page, all of them labelled placeholder boxes with the exact sizes given; never use real photographs, real logos, or real artwork. The greeting, the captions, and the introduction are fictional copy supplied in this specification. Secondary pages exist in the navigation model (an about page and a play page) but this specification covers the homepage only, plus the shared footer and link behaviour; do not invent project case-study pages.

## Rules

- Fictionalise everything: the designer, the studio, the place, the social handles, and every caption in this specification are invented and must stay invented. Do not reintroduce any real person, studio, client, domain, or handle.
- Use only the palette and type scale in section 1. No gradients, no drop shadows, no rounded cards. The only saturated colour on the page is the link hover colour.
- The page is a poster, not a document: elements are absolutely positioned on a scaled canvas, the background field is fixed to the viewport, and the content scrolls a short distance over it.
- Motion timings are exact milliseconds with exact easings. Do not substitute a generic ease-out for a named linear or ease-out value, and do not add entrance fades that are not listed in section 8A.
- Respect prefers-reduced-motion: every rotation and fade in section 8A must collapse to an instant final state under that media query, as specified per row.
- Media are labelled placeholder boxes with the exact pixel sizes and aspect ratios given. No external image, video, font file, or icon font may be loaded from a real service; use the named free font alternatives or system fallbacks.
- Links point to fictional destinations on the reserved example domain, written so the domain never ends a sentence.

## Replica Specification

## §1 Palette and type

Palette, measured from the rendered page and the served stylesheet:

- Page field: #E8EDED, a pale grey-green that fills the whole viewport behind everything. Rendered background of the fixed background layer.
- Ink: #282828, the greeting colour and the base body text colour.
- Secondary ink: #222222, captions, introduction, footer links at rest in their paragraph colour, and the copyright line.
- Link ink: #000000, the anchor colour inside footer and introduction links.
- Link hover: #FF003C, a hot pink-red applied to link text on hover; this is the single accent.
- Selection: #A2A2A2 background for selected text.
- Placeholder fill: #F4F4F4 with a one-pixel #A2A2A2 dashed border and a centred 12-pixel label in #222222. The original picture fragments carry a #F4F4F4 border colour; the dashed outline is the placeholder treatment, not a design feature to keep once real fictional artwork is supplied.

Type, with free alternatives because the original faces are licensed:

- Display serif: a light editorial serif in the spirit of a high-contrast Didone at weight 200. Free alternative: Playfair Display at weight 400 with letter-spacing tightened by 0.01em, or EB Garamond at weight 400. The greeting renders at 156 pixels with a 162-pixel line height at a 1920 by 1000 viewport, centred, colour #282828. The design canvas is 1024 pixels wide and scales up to the viewport, so express the greeting as a fluid size that equals 156 pixels at 1920 pixels wide and about 83 pixels at 1024 pixels wide, with line height 1.04.
- Text sans: a neutral grotesque. Free alternative: Inter or Helvetica Now style system sans, falling back to the system stack. Captions are 14 pixels on a 15-pixel line height, uppercase, colour #222222. The introduction is 16 pixels on a 20-pixel line height, colour #222222, centred. Footer links and the copyright line are 12 pixels on a 16-pixel line height.
- Heading scale held in reserve for secondary pages: H1 is the display serif at 35 pixels on a 40-pixel line height, weight 200, colour #222222; H2 is a serif at 24 pixels on a 30-pixel line height; body text style is 18 pixels on a 23-pixel line height; caption style is italic at 14 pixels on an 18-pixel line height. These styles exist in the design system even though the homepage greeting overrides them with its fluid size.
- Base body: 16 pixels, colour #282828, antialiased, tap highlight transparent. Heading margins are zero.

## §2 Canvas, scaling, and scroll model

The layout is a scaled design canvas, not a fluid grid. The desktop design width is 1024 pixels; the viewer scales the canvas so it fills wider viewports, which is why at 1920 pixels wide the greeting measures 156 pixels and the content column spans almost the full width with 56-pixel side margins. Implement this as a centred stage whose inner coordinates are designed at 1024 pixels and transformed by a scale factor of viewport width divided by 1024, capped so text never exceeds the sizes in section 1 by more than the measured ratio. The background field layer is fixed, full viewport, colour #E8EDED, and does not scroll. The content layer scrolls vertically over it: total content height is about 1241 pixels at a 1000-pixel-tall viewport, so the scroll travel is roughly a quarter of a viewport. There is no horizontal scrolling, no scrollbar styling requirement, and no scroll snapping. The footer sits at about 1110 pixels from the top at desktop size, below the fold, and is revealed by that short scroll. On a 390 by 844 phone viewport the same poster recomposes without horizontal overflow: the greeting wraps to the same two lines at a proportionally smaller size, captions stay attached to their fragments, and the footer stacks with the copyright line centred below the link columns. Phone design width is 320 pixels in the original system; scale from that basis below 768 pixels wide.

## §3 Scattered fragments and captions

Four picture fragments and three caption fragments are scattered in the upper half of the poster, each absolutely positioned. Coordinates below are rendered positions at 1920 by 1000; divide by 1.875 to get design-canvas coordinates at 1024 wide, or position them proportionally with percentages so the composition holds at other widths.

- Fragment A: a square placeholder, 149 by 149 pixels, top-left near x 550, y 91. Label it "Portrait fragment, square". It carries no caption.
- Fragment B: a landscape placeholder, 134 by 109 pixels, near x 787, y 262, wrapped in an external link with no visible text. Label it "Badge fragment, landscape". Its caption sits to the upper right: the words "LIKE THE BIRD" in two lines, 14-pixel uppercase sans, in a 146 by 79 pixel box near x 1101, y 277.
- Fragment C: a landscape placeholder, 190 by 147 pixels, near x 82, y 324, at the left edge. Label it "Studio fragment, landscape".
- Caption pair at the right: the words "OR THE" and, offset slightly left and down, "PASTRY", each in a 137 by 87 pixel box near x 1541, y 537 and x 1528, y 562. Together with the earlier caption they form a small joke about the designer's first name; keep the joke structure with the fictional name and do not explain it.
- Fragment D: a small portrait placeholder, 23 by 30 pixels, near x 501, y 592, just left of the introduction sentence. Label it "Mark fragment, small". It reads as a tiny signature mark rather than a picture.

Fragments have no borders, no shadows, and no hover lift. Their only motion is the slow rotation and fade behaviour in section 8A. On phone widths the fragments keep their relative corners: square fragment top centre-left, badge fragment centre, studio fragment left edge, mark fragment beside the introduction. Captions must never overlap the greeting text; if space is tight, shrink fragments before moving captions.

## §4 Greeting

The greeting is the page. Two lines, centred, display serif, 156 pixels at desktop width on a 162-pixel line height, colour #282828: line one reads "Hi, I'm" and line two reads "Robin." including the full stop. The text block spans x 56 to x 1864 at 1920 wide, with the first line's box starting near y 309. There is no subheading, no eyebrow, no button, and no scroll indicator. The greeting does not animate in: it is present at first paint, and the only motion near it is the fragment rotation behind and around it. Keep the apostrophe typographic. On phone widths the greeting remains two lines, centred, at a fluid size near 64 pixels, and must not hyphenate or shrink to one line. Screen readers should receive the greeting as the page heading even though it is styled as poster text; mark it up as the single H1.

## §5 Introduction sentence

Directly below the greeting, centred, one sentence in 16-pixel sans on a 20-pixel line height, colour #222222, in a 917 by 75 pixel box near x 504, y 668 at desktop size. Fictional copy: "I'm a brand designer based in the foothills of the Blue Ridge, currently working with the fine folks at Fieldnote and Co." The studio name is a link, colour #000000, underlined with a dotted rule, hover colour #FF003C. The sentence wraps to two lines at desktop width and three lines on a phone. Keep the tone plain and first person. Do not add a second paragraph, a client list, a services list, or a call to action; the restraint is the design. The small mark fragment from section 3 sits just left of this sentence's first line.

## §6 Footer link columns and copyright

Below the fold, at about y 1110 at desktop size, a footer strip in 12-pixel sans on a 16-pixel line height. Left column, x 56, three links stacked with 30-pixel row height: "About ↗", "Fun ↗", and "Photo Journal ↗". Second column, x 206, three links: "Short Posts ↗", "Work History ↗", and "Email ↗". The arrow is part of the link text. About and Fun are internal routes to the about and play pages; the rest are external fictional destinations on the reserved example domain. Link colour is #000000 inside paragraphs coloured #222222; hover colour is #FF003C with the dotted underline retained. Right side: the copyright line "© 2026 Robin Vale", right-aligned in a 291-pixel box ending at the right margin, same 12-pixel size. On a phone the two link columns stay side by side, the copyright line moves below them and centres, and every link keeps a minimum 28-pixel touch height. There is no footer navigation bar, no logo, no newsletter form, and no social icon row; text links only.

## §7 Secondary page model

The navigation model holds an about page and a play page, plus project pages that are not part of this specification. Build only the routing shell: activating About or Fun replaces the poster with a plain page on the same #E8EDED field, using the H1, H2, body, and caption styles from section 1, the same footer, and a way back to the homepage. Page change behaviour is CSS-measured from the viewer stylesheet: the outgoing page is covered by a black overlay that fades to full opacity over 500 milliseconds ease-in, and the incoming page overlay fades out over 500 milliseconds ease-out. Do not invent biography text, project titles, or imagery for these pages beyond a single placeholder heading and one placeholder paragraph each, clearly labelled as placeholder copy. If the builder prefers a single-page build, the About and Fun links may open those placeholder panels in place with the same overlay fade; the homepage poster must remain the default view.

## §8A Motion Table

Source labels: CDP-rendered rows were captured in the disclosed fulfil-local-assets pass described in the Role section. CSS-measured rows come from the served viewer stylesheet or the page's own link styles and were not triggered during capture. JS-measured rows come from literals in the served script chunks. Every row gives trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library plus a free alternative, and the reduced-motion fallback.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load, once | Largest scattered fragment wrapper, transform rotate | rotate 0deg scale 1, opacity 1 → rotate 180deg scale 1, opacity 1 | 10000ms / 0ms / none | linear | Runs on load regardless of scroll position; does not repeat | Plain CSS keyframes; no library needed, free alternative is the same CSS | Final rotation applied instantly, no movement | CDP-rendered |
| 2 | Page load, once | Second fragment wrapper, transform rotate | rotate 0deg → rotate 12deg, opacity 1 throughout | 2500ms / 0ms / none | linear | Load only; finished long before the footer scroll | Plain CSS keyframes | Final 12deg tilt applied instantly | CDP-rendered |
| 3 | Page load, once | Third fragment wrapper, transform rotate | rotate 0deg → rotate 12deg, opacity 1 throughout | 2500ms / 0ms / none | linear | Load only, simultaneous with row 2, no stagger | Plain CSS keyframes | Final 12deg tilt applied instantly | CDP-rendered |
| 4 | Page load, once | Fourth fragment wrapper, opacity | opacity 0 held through 50 percent of the timeline → opacity 1 | 1000ms total, visible fade in the last 500ms / 0ms / none | ease-out on the fade segment | Load only | Plain CSS keyframes | Opacity 1 immediately | CDP-rendered |
| 5 | Page load, once | Fifth fragment wrapper, opacity | opacity 0 held through 37.5 percent of the timeline → opacity 1 | 800ms total, visible fade in the last 500ms / 0ms / none | ease-out on the fade segment | Load only | Plain CSS keyframes | Opacity 1 immediately | CDP-rendered |
| 6 | Hover on any text link | Link text colour | #000000 → #FF003C, dotted underline retained | 0ms declared, colour change is instant in the link style / 0ms / none | none declared | Unaffected by scroll | Plain CSS hover; free alternative is the same CSS | Instant colour change is already the reduced state | CSS-measured |
| 7 | Route change to About or Fun | Outgoing page black overlay, opacity | opacity 0 → opacity 1, overlay covers the page | 500ms / 0ms / none | ease-in | Scroll position resets to top on the new page | Plain CSS transition; free alternative is a Web Animations API fade with the same values | Overlay appears instantly, page swaps without fade | CSS-measured, not triggered in capture |
| 8 | Route change arrival | Incoming page black overlay, opacity | opacity 1 → opacity 0, revealing the new page | 500ms / 0ms / none | ease-out | New page starts at top | Plain CSS transition; free alternative as row 7 | No overlay, content visible immediately | CSS-measured, not triggered in capture |
| 9 | Picture fragment becomes visible | Picture widget wrapper, opacity | opacity transitions over the widget layer | 200ms / 0ms / none | ease | Applies when a fragment enters during the short scroll | Plain CSS transition on desktop widths | Opacity set instantly | CSS-measured |
| 10 | Background layer quality swap | Background widget, opacity | Low-quality layer fades as the full layer arrives | 300ms / 0ms / none | ease-out | Fixed layer, scroll independent | Plain CSS transition | Instant swap | CSS-measured |
| 11 | Embedded video poster swap, secondary pages only | Video poster, opacity | Poster fades out when playback starts | 200ms / 0ms / none | ease-out | Only where a video widget exists; none on the homepage | Plain CSS transition; placeholder box replaces any real embed | Poster removed instantly | CSS-measured, absent from homepage |
| 12 | Viewer chrome interactions, not part of the design | Menu, share, and counter chrome transitions in the served stylesheet, various properties | Opacity, transform, and width transitions between 200ms and 500ms | 200ms to 500ms / delays up to 400ms / none | ease, ease-out, ease-in-out, and cubic-bezier(0.56, 0.86, 0.59, 1) for the counter | Chrome is disabled in this design: no arrows, no menu button, no share button, no page counter | Do not build this chrome; listed only so its timings are not mistaken for page motion | Not applicable | CSS-measured, absent by design |
| 13 | Script-driven viewer tweens | Internal viewer animation literals found in script chunks | Duration literals of 200ms, 300ms, 400ms, 450ms, 500ms, and 800ms with easings cubic-bezier(0.4, 0, 0.1, 1) and cubic-bezier(0.25, 0.1, 0.35, 1) | As listed / not stated / no stagger literal found | As listed | Viewer-internal; no homepage element was observed using them | Do not add script tweens to the homepage; CSS rows 1 to 5 are the whole load choreography | Not applicable | JS-measured, untriggered |

Notes on the census behind this table. The served viewer stylesheet contains 197 transition declarations and 14 animation declarations, but the great majority belong to viewer chrome that this design disables: toolbar, menu, share popup, cart sidebar, audio player, and form loading states, with durations clustered at 100ms, 200ms, 300ms, 400ms, and 500ms and easings ease-out, ease-in-out, ease, and linear. Loader and preloader keyframes (rotation spinners, a shake, a dot sequence) exist in that stylesheet and are artefacts, not design motion; do not reproduce them. No prefers-reduced-motion block exists in the served stylesheet, so the reduced-motion column above is a requirement this specification adds, not a measured behaviour. No source maps were served. The homepage itself contains no video element; an embedded-video API script is loaded by the viewer and video widgets exist on secondary pages, which is why row 11 is labelled absent from the homepage. The five CDP-rendered events are the complete genuine set from the successful capture pass: two slow rotations, one very slow half-turn, and two held fades. There is no scroll-triggered reveal on the homepage; scrolling only reveals the footer.

## Responsive

- At 1920 by 1000 the poster matches the measured geometry: greeting 156 pixels, fragments at the section 3 coordinates, introduction centred near y 668, footer near y 1110 after a short scroll, no horizontal overflow.
- At 1024 wide the canvas is at design size: greeting about 83 pixels, side margins about 30 pixels, fragment sizes scale by the same 0.546 factor. Nothing reflows; the composition simply scales.
- At 768 wide and below, switch to the phone basis of 320 design pixels and scale up: at 390 wide the greeting is about 64 pixels on two centred lines, captions remain 14-pixel uppercase, the introduction wraps to three lines, link columns stay side by side, and the copyright line centres below them. Rendered phone capture confirmed no horizontal overflow at 390 by 844 and the same text order: captions, introduction, greeting, links, copyright.
- Fragment positions are proportional, never fixed to viewport corners, so the collage keeps its relationships at every width. If a fragment would collide with the greeting at an intermediate width, shrink the fragment; never move the greeting.
- Touch targets: footer links keep at least 28-pixel height; the badge fragment link keeps its full fragment area as the target.
- The background field stays fixed and full-bleed at every size; the scroll travel stays near a quarter viewport on desktop and grows only as much as the stacked footer needs on phones.

## What does not exist

- No navigation bar, logo, menu button, share button, page counter, or arrows. The viewer chrome that could provide them is disabled by design.
- No project grid, case-study list, client list, services section, testimonial, pricing, or contact form on the homepage.
- No hero image, background photograph, gradient, shadow, rounded card, badge, or call-to-action button.
- No video on the homepage, no autoplay anything, no cursor follower, no marquee, no parallax, and no scroll-triggered reveal.
- No dark mode. The field is always #E8EDED and the ink always #282828.
- No real names, studios, places, handles, or artwork. Every word and fragment in this specification is fictional or a labelled placeholder.
- No loader or preloader animation in the finished build, even though the served stylesheet contains spinner keyframes.

## Build

Build a single-page application or a static page with a tiny router for the About and Fun placeholder panels. Structure: a fixed background layer in #E8EDED; a scrolling content layer containing a scaled stage; inside the stage, the four fragment placeholders, three caption fragments, the H1 greeting, the introduction paragraph with its studio link, and the footer. Implement the stage scaling with a CSS transform scale computed from viewport width, or with fluid clamp sizes that reproduce the measured sizes at 390, 1024, and 1920 pixels wide; either is acceptable if the geometry checks in Verify pass. Load the display serif and text sans from a free font source with system fallbacks, weight 200 or the lightest available for the greeting. Implement rows 1 to 5 of section 8A as CSS keyframe animations that run once on load and hold their final state; rows 7 and 8 as overlay transitions on route change; row 6 as a plain hover rule. No animation library is required; if one is used, it must reproduce the exact durations and easings and must not add stagger. Placeholder fragments are divs with the #F4F4F4 fill, dashed #A2A2A2 border, and a centred label naming the fragment and its aspect ratio. External links use fictional addresses on the reserved example domain. Add the prefers-reduced-motion block that collapses every row to its final state. Semantic markup: one H1 for the greeting, a footer element for the link columns, real anchors for every link, and alt-equivalent labels on placeholders via role img and aria-label.

## Verify

- Header and identity: the build shows the fictional designer name only; no real person, studio, place, handle, or domain appears anywhere in the rendered page.
- Geometry at 1920 by 1000: greeting font size 156 pixels, line height 162 pixels, centred, two lines; introduction box near x 504, y 668, width 917 pixels; footer first row near y 1110; content scroll height near 1241 pixels; no horizontal scrollbar.
- Geometry at 390 by 844: no horizontal overflow, greeting two centred lines near 64 pixels, footer columns side by side with the copyright centred below.
- Palette: field #E8EDED, greeting #282828, captions and introduction #222222, link hover #FF003C, selection #A2A2A2. Sample each with a colour picker.
- Motion: on load, two fragments rotate to 12 degrees over 2500ms linear, one fragment rotates to 180 degrees over 10000ms linear, and two fragments fade in with held starts over 1000ms and 800ms ease-out. Nothing else moves. Scrolling triggers no reveal.
- Hover: every text link turns #FF003C instantly and keeps its dotted underline.
- Route change: black overlay fades in over 500ms ease-in and out over 500ms ease-out, or swaps instantly under reduced motion.
- Reduced motion: with prefers-reduced-motion set, the poster appears in its final state with no rotation or fade.
- Placeholders: four labelled boxes at the section 3 sizes and positions; no external image or video request is made.
