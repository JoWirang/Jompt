---
title: Isolde Marren — Paintings and Slip Works
sourceUrl: https://marielelievre.com/
siteType: Portfolio
author: agot
tags: artist portfolio, painting archive, split layout, filter index, quiet motion
---

# Isolde Marren — Paintings and Slip Works

## Role

You are a front-end developer rebuilding a single-artist portfolio homepage as a faithful structural and motion replica with entirely fictional content. The artist is Isolde Marren, a fictional contemporary painter. Every artwork title, biography line, exhibition name, collection name, review credit, place name, and contact detail in this specification is invented. Build one self-contained page (semantic HTML, one stylesheet, one script) that behaves like a two-wing gallery archive: a works wing on the left, an index wing on the right, a fixed oversized nameplate, and slow, restrained opacity-based motion throughout. Nothing on the page shouts; the design is white space, near-black ink, one deep blue, and paintings shown as labelled placeholder boxes.

## Goal

Recreate the measured layout and motion of the reference homepage: a fixed brand bar split into two 40 percent wings, a ground-floor article containing a featured work, a sticky filter control, and a two-column masonry-style works list in the west wing, plus a long textual index (introduction, biography, education, exhibitions, writing, awards, collaborations, collections, reviews) in the east wing. Bottom-corner assist labels switch attention between the wings. Entrance choreography fades floors in over 1000ms with a 1000ms brand delay, images fade in over 600ms on load, captions appear on hover, and the filter list cross-fades over 600ms. The page must read as a quiet archive, not a marketing site: no hero banner, no call-to-action buttons, no cards with shadows, no gradients.

## Rules

- Fictional content only. The artist name, artwork titles, venues, collections, reviewers, and biography in this prompt are invented; do not substitute any real person, gallery, city, or institution.
- No currency symbols or currency codes anywhere in the build, in copy or in code comments. If a price-like value is ever needed, write the amount in words.
- All email addresses and external links use the reserved example domain, for example studio@isoldemarren.example, and never end a sentence directly after that domain without following text.
- Every painting, drawing, and photograph is a labelled placeholder box with a flat neutral fill and a centred text label such as "Placeholder painting, oil on canvas, 750 by 750 millimetres". Never hotlink or reproduce real artwork imagery.
- Motion is opacity, filter, and small transforms only. No bouncing, no springs, no parallax scrolling, no scroll-jacking beyond the wing-assist behaviour described below.
- Respect prefers-reduced-motion: every fade becomes an instant state change, the loading spinner stops, and content is visible without waiting for any entrance delay.
- Keep the page usable with JavaScript disabled: all works and index text visible, filter links still present as plain anchors, captions visible on focus.
- Exact values matter. Use the pixel, rem, vw, hex, and millisecond values given in this specification rather than approximations.

## Replica Specification

The document is one homepage. Structure, in order: a fixed brand header containing three heading elements (a centred text nameplate for small screens and one nameplate inside each wing for wide screens); a main element containing one article with classes floor and ground-floor; inside the article, a contain wrapper holding a west-wing column and an east-wing column; after the columns, two assist labels (west-wing-assist reading "Works", east-wing-assist reading "Index") and one empty frosty overlay div. The west wing contains a restrict wrapper with a featured figure, a filters navigation, and a workslist container. The east wing contains nine stacked text blocks. The reference also defines middle-floor and top-floor layers and a full-screen carousel for work detail views; those layers are not present in the homepage markup and are specified in section 6 as CSS-measured behaviour only, to be built as a hidden detail overlay.

Measured facts that anchor the build: root font size 15px on small screens, 1.04167vw in the wide range, capped at 25px on very wide screens; breakpoints at 768px/769px and 1441px; works list items 50 percent wide on desktop and 100 percent on mobile; 20 works items on the first page with pagination reading "Page 1 of 14" and a "Next" control; 6 filter categories plus "All"; brand colour #25408f; body ink #1e1e1e. Rendered-motion capture confirmed six genuine animation events on load and interaction: brand opacity 1000ms ease with 1000ms delay, west-wing opacity 300ms ease, east-wing filter 800ms ease, east-wing opacity 600ms ease, filters opacity 200ms ease, and an image opacity 600ms ease. Mobile capture at 390 by 844 pixels showed a 32px top heading and no horizontal overflow.

## §1 Palette and type

Palette, measured from the site stylesheet with editor and player library styles excluded:

- Ink: #1e1e1e, the dominant text colour, used for body copy, headings, and captions.
- Brand blue: #25408f, used for the nameplate, filter text, assist labels, and links inside text blocks.
- Paper white: #ffffff, page background and picture placeholder backing at 20 percent white over imagery areas.
- Mid grey: #666666, secondary notes and muted metadata.
- Slate tint: #73859f, quiet borders and inactive filter text.
- Hairline grey: #dcddde, divider lines and the frosty overlay tint base.
- Pale sage wash: #eaefe8, the frosty overlay background wash.
- Dark neutral: #333333, spinner ring and fallback text on light panels.
- Overlay scrims: rgba(220,221,222,0.4) for the frosted layer and rgba(255,255,255,0.75) for caption backing where needed.

Type: one grotesque sans family throughout, with a true italic companion face used for artwork titles inside captions and headings. Substitute a free grotesque such as Inter or Archivo with its italic; never use a serif. Root size 15px below 769px, 1.04167vw from 769px upward, and 25px at 2400px and above, so 1rem equals 15px on mobile and about 20px on a 1920px desktop. Brand nameplate 1.9rem with line-height 1 on small screens, 3.8rem on wide screens, and an oversized 22vw variant with line-height 0.9 and left offset -0.06em in the stacked layout. Assist labels and pagination controls 1.6rem, line-height 1. Captions 12px on mobile and 0.8rem on desktop, line-height 1.3. Body copy 1rem, line-height about 1.45. Antialiased rendering, kerning enabled, optimised legibility. Links inherit colour with no underline; links inside text blocks are #25408f and turn #1e1e1e on hover and for the current page.

Spacing rhythm: the recurring gutter is 10px on mobile and 1.6vw on desktop; half-gutters are 5px and 0.8vw. Works items carry margin-top 10px / 1.6vw, side padding 5px / 0.8vw, and the list pulls outward with negative side margins of -5px / -0.8vw so image edges align with the column. Featured figure margin-bottom 10px / 1.6vw. Caption margin-top 1em.

## §2 Fixed brand header

The header is fixed to the top of the viewport, full width, z-index 100, pointer-events none so it never blocks the works beneath, colour #25408f, display flex with space-between alignment. Side padding 10px on mobile, 1.6vw on desktop; top offset 10px / 1.6vw. Inside are three h1 elements. On wide screens the centred text nameplate is display none and two wing nameplates show, each 40 percent wide, the east one with margin-right 2.5px / 0.4vw, both starting at opacity 0 and fading to opacity 1 over 300ms ease once the page initialises. On small screens the wing nameplates are display none and the centred text nameplate shows at 1.9rem, also fading over 300ms. The nameplate text is the fictional artist name, set in the grotesque at weight 400, letter-spacing normal, line-height 1. An SVG wordmark variant exists in the stylesheet with 148px text filled #25408f; the text version is sufficient for this replica. The whole brand block participates in the entrance: opacity 0 to 1 over 1000ms ease with a 1000ms delay, transform translateZ(0), will-change opacity and transform. Anchor elements inside the brand are display block and remain clickable even though the header container ignores pointer events; give the anchors pointer-events auto.

## §3 West wing: featured work, filter, works list

The west wing is the left column. Its restrict wrapper holds three stacked regions.

Featured figure: one large placeholder painting with a caption beneath. The figure has cursor pointer and margin-bottom 10px / 1.6vw. Its caption starts at opacity 0 and fades to opacity 1 over 300ms ease on hover or focus of the figure. The caption shows the fictional title in italic, then year, medium, and dimensions, for example "Harbour Ledger (House), 2026, oil and charcoal on canvas, 1800 by 1580 millimetres".

Filters navigation: sticky at top 0 within the wing, z-index 100, colour #25408f, starting opacity 0 with a blur filter, transitioning filter 600ms ease and opacity 200ms ease into place. It contains a current-filter label reading "Filter", position absolute, white-space nowrap, opacity 1, cursor pointer, transition opacity 600ms ease; and a list of seven links (All, Black Abstract Paintings, Colour Slipping Paintings, Figurative and Abstract Drawings, Paraphernalia and Baggage Paintings, Photography Paintings, Scribed Paintings) that starts at opacity 0 with pointer-events none and cross-fades to opacity 1 over 600ms ease when the control is hovered, focused, or tapped, while the current-filter label fades out over the same 600ms. Selecting a category triggers the filter transition: the outgoing works list fades to opacity 0 over 1000ms ease with pointer-events none, then the incoming list fades in over 1000ms ease.

Works list: display flex, flex-wrap wrap, negative side margins -5px / -0.8vw. Twenty items on page one. Each item is 50 percent wide on desktop (full-width featured items 100 percent) and 100 percent wide on mobile with margin-top 4em. Side padding 5px / 0.8vw, margin-top 10px / 1.6vw. Each item is an anchor wrapping a picture placeholder and a caption. Picture images are display block, object-fit contain, width and height 100 percent, starting opacity 0 and fading to opacity 1 over 600ms ease when loaded, will-change opacity. Captions are 0.8rem, line-height 1.3, margin-top 1em; the title span is italic; on the ground floor only the title shows, with comma separators and later metadata spans display none. Non-fullwidth captions start at opacity 0 and fade to opacity 1 on item hover; the fade uses the same 300ms ease as the featured caption. Invent twenty fictional works with titles in the pattern "Noun (Category)", years 2025 and 2026, media such as oil on canvas, oil and charcoal on canvas, oil and acrylic on paper, oil on board, and dimensions in millimetres between 300 by 300 and 1800 by 1580. Placeholder boxes should vary in aspect ratio to match those dimensions so the masonry rhythm reads correctly.

Pagination: below the list, a pagination navigation, full width, with controls display flex, justify-content space-between, font-size 1.6rem, line-height 1, margin-top 10px / 1.6vw, reading "Page 1 of 14" on the left and "Next" on the right. A loading state replaces the controls with the text "Loading More" at 1.6rem with margin-top 10 percent, accompanied by the spinner described in section 7. In the paginated state, picture placeholders get background rgba(255,255,255,0.2) and their images have transition none so paging does not re-fade every image.

## §4 East wing: the index

The east wing is the right column, a single scrolling stack of nine text blocks, each with class adhoc-text. First and last children have margin-top and margin-bottom 0. Headings inside are modest, same size family as body copy, weight 400; links inside paragraphs and headings are #25408f, turning #1e1e1e on hover. The blocks, in order:

1. Introduction: two fictional paragraphs presenting Isolde Marren as a contemporary painter whose abstraction sits between private interior states and public structures, working across painting, drawing, photography, and sculpture, with layered colour surfaces that move between control and instability.
2. Biography: two fictional paragraphs covering five overlapping bodies of work (sensitive drawings, painted photographic self-portraits, writing works, paraphernalia paintings, and slip paintings poured flat on the studio floor), followed by invented education and exhibition history in unnamed or fictional places, representation by two fictional galleries, and a contact line with the example-domain email.
3. Education: heading "Education" and a dated list, for example a fictional master of fine arts with distinction in 2008, honours degree in 2007, bachelor degree in 2006, and an earlier arts degree in 1996, all at fictional institutions.
4. Exhibitions: heading "Exhibitions" with a dropdown structure. A solo list starts open (state-open) and a group list starts closed; dropdown targets that are not state-open are display none, and an open trigger hides itself. Each entry is year plus fictional exhibition title, newest first, spanning 2026 back through the 2010s, roughly forty entries across both lists.
5. Writing: heading "Writing" and a list of about twenty-five fictional essays, catalogue texts, and reviews with years.
6. Awards: heading "Awards" and a short dated list of fictional residencies, grants, and prizes.
7. Projects and collaborations: heading "Projects" and about seven fictional collaboration entries.
8. Selected Collections: heading "Selected Collections" and a list of fictional public and private collections.
9. Reviews: heading "Reviews" and about nine fictional review citations with invented critic names and publication titles.

The east wing itself enters with transition opacity 1000ms ease from opacity 0, and its inner restrict children transition filter 800ms ease and opacity 600ms ease, starting blurred and transparent, resolving to sharp and opaque. Rendered capture confirmed the 800ms filter and 600ms opacity pair on the east wing.

## §5 Wing assist labels and frosty overlay

Two assist labels sit at the bottom corners of the article: west-wing-assist reading "Works" at bottom left, east-wing-assist reading "Index" at bottom right. Both are position absolute, bottom 0.7425rem, z-index 1000, font-size 1.6rem, line-height 1, colour #25408f, transition color 600ms ease. Clicking or tapping an assist label scrolls or shifts focus to the corresponding wing; on narrow screens where the wings stack, the labels act as jump links to the works list and the index. The label for the wing currently in view is full-strength blue; the other may dim toward #73859f, transitioning colour over 600ms ease. The frosty overlay is an empty div layered over the inactive wing in split view: background wash #eaefe8 at partial opacity with a backdrop blur, pointer-events none, fading with the same 600ms opacity and 800ms filter timing as the wing content so the inactive side reads as frosted glass. Keep the overlay subtle; text beneath must remain legible.

Floor behaviour measured in CSS: the page container is position fixed inset 0 in the reference, with floors stacked; the ground floor is the homepage layer. A middle floor west wing starts at opacity 0, transform translate3d(0, 30vh, 0), transition opacity 1000ms and transform 1000ms with a 500ms delay, and resolves to opacity 1 and translate3d(0, 0, 0) when the page state selects the middle floor. Outgoing pages delay their floor fade by 300ms. Implement the homepage with normal document flow for accessibility, but preserve these timings for any layer change you build: 1000ms fades, 500ms middle-layer delay, 300ms outgoing delay.

## §6 Work detail carousel (CSS-measured, not in homepage markup)

The stylesheet defines a top-floor carousel used on work detail views. It is absent from the homepage markup, so build it as a hidden overlay opened from any works item, and label its motion CSS-measured. The carousel is height 100vh; each item is height calc(100vh - 180px) on desktop and 100vh in the no-mediaqueries fallback. The image stage is absolutely positioned with top 20px / 3.2vw, bottom 30px / 4.8vw, left and right 20px / 3.2vw, flex-centred. Images are object-fit contain, centred, opacity 0, transition opacity 1000ms ease, fading to opacity 1 when lazy-loaded. A fixed footer strip sits at bottom 10px / 1.6vw, left and right 10px / 1.6vw, font-size 12px / 0.8rem, holding a caption whose spans are absolutely positioned at left 0, opacity 0, transition opacity 400ms ease; the incoming caption span is opacity 1, so captions cross-fade over 400ms as slides change. Caption headings use flex layout with margin-right 4em and the first emphasised title in the italic face. While more items load, the carousel has pointer-events none. Provide previous and next controls, keyboard arrow support, and an escape-to-close that returns focus to the originating works item. All slides are labelled placeholder boxes with fictional titles.

## §7 Loading states and spinner

A loading spinner component exists: a ring with border solid 1px transparent, border-radius 100 percent, animated by keyframes loading-spinner over 900ms linear infinite. Use it only during pagination loading and filter transitions, centred in the works column, colour #333333 on white. It is a loading artefact, not a design feature: keep it small (about 24px), and stop it entirely under prefers-reduced-motion, showing the "Loading More" text instead. Image placeholders before load sit on rgba(255,255,255,0.2) so the grid holds its shape; each image fades in over 600ms ease exactly once. There is no skeleton shimmer, no progress bar, and no intro loader screen; the entrance is the floor fade described earlier.

## §8A Motion Table

Every animation in the build, with trigger, element and property, from-to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library and free alternative, reduced-motion fallback, and source label. Durations are exact measured values. Easing "ease" is the CSS keyword ease, cubic-bezier(0.25, 0.1, 0.25, 1).

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|---------|----------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page initialised | Brand header, opacity | 0 to 1 | 1000ms / delay 1000ms / no stagger | ease | Fixed, unaffected by scroll | Plain CSS transition; no library needed | Instant, no delay | CDP rendered |
| 2 | Page initialised | Ground, middle, top floors, opacity | 0 to 1 | 1000ms / delay 0ms | ease | Layers fixed; content scrolls inside | Plain CSS transition | Instant | CSS measured |
| 3 | Page initialised | Brand wing nameplates, opacity | 0 to 1 | 300ms / delay 0ms | ease | Fixed header | Plain CSS transition | Instant | CDP rendered (west wing) |
| 4 | Page initialised | East wing, opacity | 0 to 1 | 1000ms / delay 0ms | ease | Column scrolls with page | Plain CSS transition | Instant | CSS measured |
| 5 | Page initialised | East wing restrict children, filter and opacity | blur to sharp, 0 to 1 | filter 800ms, opacity 600ms / delay 0ms | ease | Column scrolls with page | Plain CSS transition | Instant, no blur | CDP rendered |
| 6 | Page initialised | Filters bar, filter and opacity | blur to sharp, 0 to 1 | filter 600ms, opacity 200ms / delay 0ms | ease | Sticky at top 0 in west wing | Plain CSS transition | Instant, no blur | CDP rendered (opacity 200ms) |
| 7 | Image loaded | Works and featured picture img, opacity | 0 to 1 | 600ms / delay 0ms / per image as loaded | ease | Fires whenever an image enters and loads | Plain CSS transition plus load event; free alternative is native loading attribute | Instant | CDP rendered |
| 8 | Hover or focus on works item | Item caption, opacity | 0 to 1 | 300ms / delay 0ms | ease | None | Plain CSS :hover and :focus-within | Caption always visible | CSS measured |
| 9 | Hover or focus on featured figure | Featured caption, opacity | 0 to 1 | 300ms / delay 0ms | ease | None | Plain CSS :hover and :focus-within | Caption always visible | CSS measured |
| 10 | Hover, focus, or tap on filter control | Filter list opacity and current-filter label opacity | list 0 to 1, label 1 to 0 | 600ms / delay 0ms | ease | Sticky bar stays pinned | Plain CSS transition with a small script toggle; free alternative is details element | Instant toggle | CSS measured |
| 11 | Filter category selected | Works list, opacity | outgoing 1 to 0, incoming 0 to 1 | 1000ms each / delay 0ms | ease | Scroll position held at list top | Plain CSS transition; free alternative is instant swap | Instant swap | CSS measured |
| 12 | Page change (outgoing) | Floors and brand children, opacity | 1 to 0 | 1000ms / delay 300ms | ease | Fixed layers | Plain CSS transition | Instant, no delay | CSS measured |
| 13 | Middle floor selected | Middle floor west wing, opacity and transform | 0 to 1, translate3d(0, 30vh, 0) to translate3d(0, 0, 0) | 1000ms / delay 500ms | ease | Layer change, not scroll-linked | Plain CSS transition | Instant, no travel | CSS measured |
| 14 | Carousel slide change | Carousel image, opacity | 0 to 1 | 1000ms / delay 0ms | ease | Overlay fixed, page scroll locked | Plain CSS transition; free alternative is scroll-snap strip | Instant | CSS measured |
| 15 | Carousel slide change | Carousel caption span, opacity | outgoing 1 to 0, incoming 0 to 1 | 400ms / delay 0ms | ease | Overlay fixed | Plain CSS transition | Instant | CSS measured |
| 16 | Pagination loading | Spinner ring, rotation | 0deg to 360deg, infinite | 900ms per turn / delay 0ms | linear | Inline in works column | Plain CSS keyframes | No rotation; text only | CSS measured |
| 17 | Assist label state change | Assist label, color | #73859f to #25408f or reverse | 600ms / delay 0ms | ease | Labels fixed to article corners | Plain CSS transition | Instant | CSS measured |
| 18 | Link hover in text blocks | Link, color | #25408f to #1e1e1e | No transition declared; instant | n/a | None | Plain CSS | Instant | CSS measured |

Notes on honesty of sources: rows marked CDP rendered were captured as genuine rendered animation events (six events in the long-wait interact capture, plus an earlier single image fade). Rows marked CSS measured come from the dissected stylesheet and were not triggered during capture; the carousel, middle floor, and filter swap belong to states the homepage capture did not reach. No JavaScript motion literals (duration, ease arrays, stagger, springs) exist in the reference bundles; all motion is CSS transitions plus a masonry layout script and a navigator assist script. There is no smooth-scroll library, no scroll-triggered reveal system, and no WebGL or canvas on the homepage.

## Responsive

Breakpoints measured: max-width 768px for the stacked layout, min-width 769px for the split layout, min-width 1441px for enlarged root sizing, with root font size 15px, then 1.04167vw, then 25px at 2400px. A hover-capable fine-pointer media query gates hover-only affordances; on touch devices captions and the filter list must be reachable by tap and focus instead.

Desktop (769px and above): two wings side by side, works items 50 percent wide, featured and fullwidth items 100 percent, brand wing nameplates visible at 3.8rem, gutters 1.6vw, captions 0.8rem, assist labels at both bottom corners. The east index column scrolls as one long text stack; keep line length near 65 characters.

Mobile (768px and below): wings stack, works first, index second; works items 100 percent wide with margin-top 4em; centred text nameplate at 1.9rem (rendered capture at 390px wide measured a 32px heading, no horizontal overflow, page height about 15107px); gutters 10px; captions 12px and always visible under each work since hover is unavailable; filter list opens on tap; assist labels remain as jump links. The carousel item height becomes calc(100vh - 180px) with the footer caption strip below the image stage. Touch targets for filter links and assist labels at least 44px tall.

Very wide (1441px and above): root size scales with viewport width so the whole archive grows proportionally; cap at 25px root from 2400px so text never becomes absurd. Placeholder aspect ratios and the two-column rhythm stay constant.

## What does not exist

- No hero banner, headline slogan, or call-to-action button anywhere on the homepage.
- No top navigation menu with page links; navigation is the filter control, the assist labels, and links inside the index text.
- No search box, no cart, no prices, no shop, no newsletter form, no contact form; contact is one email line in the biography.
- No social media icon row in the measured homepage markup.
- No video element on the homepage; a video player stylesheet ships in the bundle for other pages, but no video plays here and none should be added.
- No canvas, WebGL scene, or 3D element; no parallax, no scroll-triggered reveals, no marquee, no custom cursor.
- No cards, drop shadows, rounded image corners, or gradient overlays on works items; images sit flat on white with hairline structure only.
- No dark mode and no theme toggle; the palette is fixed paper white, ink #1e1e1e, and blue #25408f.
- No cookie banner in the measured markup; do not invent one.
- No footer sitemap; the page ends with the reviews list and the assist labels.

## Build

Build one static page: index.html with embedded or single linked stylesheet and one small script. Semantic structure: header for the brand, main, article for the ground floor, nav for filters, figure and figcaption for works, section or div blocks for the index, h1 for nameplates, h2 for index headings and the filter heading. The script has four jobs only: add the initialised class after first paint so entrance transitions run; fade each picture image in on its load event; toggle the filter list and perform the 1000ms list cross-fade on category selection; wire assist labels to wing scrolling and the carousel overlay open, close, previous, and next. A masonry arrangement may be approximated with CSS columns or a small free masonry script; the reference uses a masonry component, but a two-column flex wrap with varied aspect ratios matches the measured layout closely enough. Fonts: load a free grotesque with true italics, weights 400 only, display swap. Placeholder boxes: flat #eaefe8 or #dcddde fills with centred labels naming medium and dimensions; vary aspect ratio per work. Keep total script under about 300 lines; no framework required, though a component framework is acceptable if output markup matches this specification.

## Verify

Check the finished page against these points before calling it done. Header: fictional title in the document title, brand blue #25408f nameplates, fixed header that never blocks clicks. Layout: two wings on desktop, stacked on mobile, works items 50 percent then 100 percent, twenty works, seven filter links, nine index blocks in order, assist labels reading Works and Index. Motion: brand fades over 1000ms after a 1000ms delay; images fade over 600ms once; captions fade over 300ms on hover and focus; filter list cross-fades over 600ms; filter swap cross-fades over 1000ms; spinner turns at 900ms linear only while loading. Reduced motion: everything visible instantly, no spinner rotation, no blur. Keyboard: filter reachable and operable, works items focusable with visible captions, carousel arrows and escape work, focus returns to the originating item. Content hygiene: every name, place, venue, and title fictional; email on the example domain; no currency symbols or codes; no real artwork imagery; placeholder labels present on every media box. Responsive: test at 390 by 844 (heading about 32px, no horizontal scroll), 1440 by 900, and 1920 by 1000 (root size about 20px, gutters 1.6vw). If any measured value in this specification conflicts with a visual impression, the measured value wins.
