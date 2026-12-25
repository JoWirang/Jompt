---
title: Quarrylight Studio
sourceUrl: https://kaleidografik.com/
siteType: Agency & Studio
author: agot
tags: design studio, portfolio grid, custom cursor, video placeholders, bone background
---
# Quarrylight Studio

## Role
You are a senior front-end engineer rebuilding the one-page portfolio of Quarrylight Studio, a fictional digital design, brand and technology studio. This is a measurement-led replica: colours, grid fractions, aspect ratios, durations, delays and easing curves below were taken from the served stylesheet and script bundles, and the headline motion values were recorded from the rendered page in a real browser engine. Labels matter: CDP means recorded live from the rendered page, CSS means measured in the served stylesheet, JS means read as a literal or call in the served scripts. Keep the labels in code comments. The design is deliberately quiet — a warm bone background, black grotesque type, an enormous fixed wordmark behind everything — so that fifty project blocks of photography and moving image carry all of the colour.

## Goal
Build a single long scrolling work index: a fixed minimal header, then fifty project blocks in an asymmetric editorial grid where each block is an image, a muted looping video placeholder or a fade carousel, followed by a title, a one-line subtitle, a short paragraph and a services line. A giant studio wordmark sits fixed at the bottom of the viewport behind the content and inverts as dark imagery passes. On desktop a custom cursor dot follows the pointer and expands into a labelled pill over projects and carousels. There is no hero headline, no about section on this page and no footer marketing block; the work is the page. All client names, project titles and copy below are fictional replacements that preserve the measured structure, counts and rhythm.

## Rules
- Fifty project blocks exactly, in the order and grid widths given in §4; thirty-three of them are video placeholders and seventeen are fade carousels, matching the served page counts.
- Every photograph and video is a labelled placeholder box with aspect ratio, caption and alt text; never hotlink real imagery and never reproduce a real client name, logo or screenshot.
- Contact details are fictional: studio@quarrylight.example followed by continuing words, and a telephone number written in words if shown at all. No currency symbols; amounts, if any, are written in words.
- Motion must match the Motion Table: the house easing is cubic-bezier(0.25, 0.1, 0.25, 1) and most durations sit between 150ms and 500ms. Do not add parallax, scroll-jacking, marquees or reveal-on-scroll fades beyond the specified content-wrapper fade; none were observed.
- The custom cursor is desktop-only, pointer-events none, and must never hide the native cursor on touch devices or when the pointer is coarse.
- Respect prefers-reduced-motion: reduce by disabling the cursor expansion, carousel auto-advance and background-logo inversion transition, and by cutting every fade to 1ms.
- At portrait phone sizes a rotate notice exists in the served page; reproduce it as specified in §6 rather than inventing a separate mobile design.

# Replica Specification

## §1 Palette and type
Palette, measured from the served stylesheet (CSS):
- Bone page background: #eceae5. This is the single most important colour; the whole page sits on it and the body background itself transitions over 300ms when it changes.
- Ink black text and dark blocks: #000000. Pure white for text on imagery and loading overlays: #ffffff.
- Secondary text is black at 50 percent opacity (rendered as a half-strength black), used for subtitles and services lines.
- Hairline and placeholder greys: #dddddd and #eeeeee; mid grey for captions: #9ca3af; dark grey for small print: #313131.
- No brand accent colour exists in the chrome. Colour comes only from project imagery placeholders, which should use muted fictional duotones per project (for example deep green #14532d, signal red #b91c1c, ultramarine #1d4ed8, ochre #b45309) so the bone and black frame stays calm.
Loading overlays inside media blocks are black #000000 fading to transparent; they are loading artefacts, not a design surface.

Type (CSS): a neutral grotesque sans in the Helvetica tradition for everything, with a mono companion for tiny labels. Free alternatives: "Inter" or "Archivo" at 400 and 500 weights for the grotesque, "IBM Plex Mono" for mono labels, with Helvetica Neue and Arial fallbacks. The served sizes are fluid: body text is approximately calc(0.72vw + 17.6px), so about 31px at 1920px wide and about 20px at 390px wide, line-height 1.25. Project titles use the same fluid scale at 500 weight; subtitles and services lines are the same size in half-strength black. Header links are 20px. Tiny mono labels are 11px uppercase with 0.08em tracking. The fixed background wordmark is set in the grotesque at a size that spans the viewport width minus 40px, roughly 13vw, weight 500, letter-spacing -0.03em, black on bone, positioned fixed with left 20px and bottom 12px, z-index below content. There is no display serif anywhere.

Layout constants: page side padding 20px; grid is twelve columns with 20px gutters; project blocks occupy six, five or four columns on large screens (measured classes col-6-12, col-5-12, col-4-12) and half width (col-6-6) in the small-screen two-column arrangement; vertical rhythm between blocks is one gutter to three gutters depending on the pairing; media radius is 0px except the expanded cursor pill at 7px; project information padding-top is 12px.

## §2 Fixed header
Fixed to the top, full width, z-index 999, transparent over the bone background, padding 20px. Left: the wordmark "Quarrylight" in 20px grotesque 500 with a small superscript "Studio" in 11px mono. Centre or right on desktop: three text links in 20px — Work, Studio, Play — spaced 32px apart, each with a 1px transparent bottom border that transitions border-color to black over 150ms ease on hover (CSS). Far right: the fictional contact line "studio@quarrylight.example for new projects" in 20px, and a "Menu" button that is present in the served markup for smaller screens. Links point to placeholder anchors; Work is the current page and carries the visible underline. The header never gains a background fill on scroll in this replica; text stays black and relies on the bone background and imagery contrast. On mobile the header becomes the slide-down bar described in §6.

## §3 Fixed background wordmark
A fixed element behind the content (z-index 0, pointer-events none) containing the single word "Quarrylight" stretched to calc(100 percent minus 40px) width, left 20px, bottom 12px. It begins inverted over the first dark media block and settles to plain black on bone; both its filter and its opacity transition over 500ms with cubic-bezier(0.25, 0.1, 0.25, 1) (CDP: one filter event and one opacity event recorded at exactly 500ms). Implement inversion by toggling a class when a dark block crosses the bottom 200px of the viewport, applying filter invert(1) and opacity 0.9 in the inverted state, opacity 1 otherwise. The content wrapper above it fades in once on load: opacity 0 to 1 over 500ms cubic-bezier(0.25, 0.1, 0.25, 1) (CDP). Project blocks must have transparent backgrounds so the wordmark shows through the gutters and the gaps between rows; media blocks themselves are opaque.

## §4 Project grid and block anatomy
The index is a sequence of fifty blocks in an asymmetric rhythm. Use this repeating pattern of large-screen column spans and aspect ratios, which preserves the measured mix (twenty blocks at six columns, fifteen at four, ten at five, five full-bleed pairs) and the measured ratio mix (sixteen-nine most common, then four-three, then one-one): rows alternate a wide block with a narrow block, occasionally a single centred five-column block, occasionally two equal six-column blocks. Concretely, assign spans in this order and repeat with variation: 6, 4, 5, 6, 4, 6, 5, 4, 6, 6, then offset the next ten by starting at 4. Aspect ratios cycle sixteen-nine, four-three, sixteen-nine, one-one. Every block contains, in order: a media area (image placeholder, video placeholder or carousel), then an information block with 12px top padding containing the project title in 500 weight, the subtitle in half-strength black on the same line or the next, a paragraph of two to four sentences in black, an optional "Visit" line naming a fictional project address ending in .example followed by continuing words, and a services line in half-strength black beginning "Services:".
Media placeholders: fill with the project's duotone, centre a 14px mono caption such as "Video placeholder: laboratory glassware, slow push-in, muted loop" or "Photograph placeholder: kitchen fronts in morning light", and set role img with an aria-label. Video placeholders (thirty-three of the fifty) show a small 11px mono tag "Moving image" in the top-left corner and a thin progress hairline at the bottom that fills over twelve seconds linear and loops; the hairline is a placeholder convention, not observed chrome, so keep it at 2px and 40 percent opacity. Carousel blocks (seventeen) contain three to five slides that crossfade; slides are absolutely stacked, only the active slide is opaque, and the fade behaviour follows Motion Table row 6.
The fifty fictional projects, in order, with subtitle and services; write the paragraph for each from the subtitle in two to four plain sentences, in the calm studio voice, never naming a real organisation:
1 Cellcraft — Making a complex breakthrough simple, compelling and accessible. Services: Website Development.
2 Field Director — Human-led storytelling for a documentary filmmaker. Services: Website Design, Website Development.
3 Hearthfront — A maker's mark for bespoke kitchen fronts. Services: Branding, Environmental, Signage.
4 Northpaw Boxing — A complete training ecosystem. Services: Website Design, Website Development, Technical Consulting.
5 Tennis Archive — A WebGL portfolio tool for a century of sport. Services: WebGL, Creative Development.
6 Highline Health — A training ground for life itself. Services: Website Development, Technical Consulting.
7 Seven Singles — Seven hundred one-of-a-kind seven-inch records. Services: Graphic Design.
8 Loudmouth — Say what you mean, do what you love. Services: Website Development, Technical Consulting.
9 Design Jobs Board — The best design jobs today. Services: Brand Identity, Website Design.
10 Imagined Realities — A brand consultancy's expressive digital space. Services: Website Design, Website Development, Creative Development.
11 Genuine People — Creative development for a boutique recruitment agency. Services: Creative Development, Technical Consulting.
12 Beam Beauty — Friendly, fun and inclusive makeup services. Services: Brand Identity, E-commerce.
13 Paper Plane Post — A subscription of illustrated letters. Services: Brand Identity, Packaging.
14 Saltline Ferries — Timetables that read like weather. Services: Website Design, Wayfinding.
15 Orchard OS — Software for small farms, designed outdoors. Services: Product Design, Website Development.
16 Velvet Hour — A listening bar with a printed programme. Services: Branding, Print.
17 Northlight Biennale — Identity for a winter light festival. Services: Brand Identity, Environmental.
18 Copper Kettle — A tea house that roasts its own leaves. Services: Branding, Packaging, Signage.
19 Atlas of Small Hours — An interactive map of night trains. Services: Creative Development, Data Visualisation.
20 Fernway Hotels — Booking without the beige. Services: Website Design, Website Development.
21 Studio Cinder — Portfolio for a set-design workshop. Services: Website Design, Creative Development.
22 Wildseed Trust — Rewilding, explained in one scroll. Services: Website Development, Illustration Direction.
23 Mono No Aware Records — A label site pressed like vinyl. Services: E-commerce, Art Direction.
24 Bright Bureau — Recruitment for people who make things. Services: Brand Identity, Website Design.
25 Long Table Suppers — A travelling dinner series. Services: Branding, Print, Social Templates.
26 Kepler Toys — Wooden toys based on science and technology. Services: Brand Identity, Graphic Design.
27 Fig Room — A space dedicated to championing creatives. Services: Brand Identity, Wayfinding, Graphic Design.
28 Zora Cocoa — A radically ethical chocolate brand. Services: Website Development, Creative Development, E-commerce.
29 Retouch Atelier — Retouching and composing, editorial design. Services: Graphic Design, Editorial Design.
30 Animal Aid — A mission to rescue owner-less street animals. Services: Art Direction, Advertising.
31 Green Journal — The beautiful green game, documented. Services: Photography, Graphic Design.
32 Reform Bureau — Taking a fresh look at household staples. Services: Graphic Design, Advertising.
33 Harbour Books — A bookshop with a reading room. Services: Brand Identity, Website Design.
34 Slow Post Office — Letters delivered by bicycle. Services: Branding, Wayfinding.
35 Glasshouse Radio — Community radio from a botanical garden. Services: Website Development, Streaming Design.
36 Tidal Energy Co-op — Community-owned sea power. Services: Brand Identity, Website Design.
37 Paper Architecture — Models, drawings and one big table. Services: Website Design, Creative Development.
38 Night Market Films — A festival of after-dark cinema. Services: Brand Identity, Motion.
39 Wildflower Bakery — Bread, flowers and a queue worth joining. Services: Branding, Packaging.
40 Signal and Noise — A podcast network with printed transcripts. Services: Product Design, Editorial Design.
41 Alpine Postal Museum — Stamps, routes and mountain weather. Services: Exhibition Design, Website Development.
42 Common Grounds Coffee — Coffee for shared workspaces. Services: Brand Identity, Packaging.
43 The Repair Library — Borrow tools, learn to fix. Services: Website Design, Service Design.
44 Solar Ferry Project — A quiet crossing, powered by light. Services: Creative Development, Technical Consulting.
45 Ink and Interval — A typography conference identity. Services: Brand Identity, Print.
46 Meadowbank School — A school site children can navigate. Services: Website Design, Accessibility.
47 Old Mill Studios — Workspaces in a converted mill. Services: Branding, Environmental, Signage.
48 Cartographer's Daughter — An illustrated atlas for young readers. Services: Editorial Design, Illustration Direction.
49 Wintering — A retreat for the darkest weeks. Services: Brand Identity, Website Development.
50 Quarrylight Play — Experiments, tools and unfinished toys. Services: Research, Creative Development.
Hovering any block on desktop triggers the cursor expansion in §5; the block itself does not scale, lift or shadow. Titles never underline on hover; the only hover feedback is the cursor pill and the link border transitions.

## §5 Custom cursor
Desktop only, fine pointer only. A fixed dot, 12px diameter, black fill, border-radius 999px, follows the pointer with requestAnimationFrame lerp smoothing (JS: requestAnimationFrame is used in the served bundle; use a 0.18 lerp factor per frame), centred on the pointer, pointer-events none, z-index above the header. Over a project block it expands into the measured preview panel: 324px wide by 280px tall with a 7px radius (CSS), following the pointer and showing the project title inside it. Implement exactly that: on project hover the dot grows to the 324 by 280 panel, fill bone #eceae5 at 92 percent opacity with a 1px black border, containing the project title in 20px grotesque and the subtitle in half-strength black; the title inside fades in with opacity 0 to 1 over 320ms cubic-bezier(0.25, 0.1, 0.25, 1) after a 250ms delay (CSS). Width and height transition over 350ms cubic-bezier(0.25, 0.1, 0.25, 1). Over a carousel the panel stays a dot and instead reveals left and right arrow glyphs at its sides, fading in over 200ms cubic-bezier(0.25, 0.1, 0.25, 1) after a 150ms delay (CSS); clicking the left or right half of the carousel moves the slide. Leaving the block collapses the panel back to the 12px dot over the same 350ms. The native cursor remains visible as a small crosshair alternative only if the design team insists; the measured page keeps the native cursor default, so do not set cursor none globally. Reduced motion or coarse pointer: no custom cursor at all.

## §6 Mobile and rotate notice
At and below 768px (CSS media query, nineteen rules in the served stylesheet) the grid becomes two columns with each block at half width, side padding stays 20px, and the fixed wordmark still spans the width minus 40px. The mobile header bar has padding 5.33vw vertical, sits translated up by 100 percent of its height, and slides in when visible: transform translateY(-100 percent) to translateY(0) over 350ms cubic-bezier(0.25, 0.1, 0.25, 1) with a 100ms delay (CSS). The menu button inside it uses the same 150ms border-color ease transition as desktop links. Fluid type at 390px gives roughly 20px body text and header text at 4.27vw (about 17px), with tiny labels at 2.93vw. In landscape phones a full-screen bone overlay with centred 20px text reads "Please rotate your device." and nothing else; it appears only under the measured device-width and orientation queries, so implement it for max-height 480px landscape. The captured mobile pass showed no horizontal overflow and no h1 element, which matches the design: there is no headline to scale. Mobile values here are CSS-measured from the media queries plus the no-overflow capture; do not claim further rendered mobile values.

## §7 Contact strip and end of page
After the fiftieth block there is no footer marketing section. The page ends with a contact strip on bone: left, "New projects" in 20px with the line "Write to studio@quarrylight.example and tell us what you are making" (the address is never sentence-final); centre, the three links Work, Studio, Play; right, "Quarrylight Studio, a fictional practice" in half-strength black. Padding 40px 20px 120px so the fixed wordmark remains visible beneath. No newsletter form, no social icon row, no address block and no map.

## §8A Motion Table
House easing: cubic-bezier(0.25, 0.1, 0.25, 1). Library: jQuery with a Flickity-family carousel and its fade plugin, plus an ajax page-transition helper (JS); free alternatives are vanilla JavaScript with CSS transitions, or Swiper with its fade effect. Scrolling is native; no smooth-scroll library was observed.
Row 1 — Content wrapper entrance (CDP). Trigger: page load. Property: opacity 0 to 1 on the whole content wrapper. Duration 500ms, delay 0ms, easing cubic-bezier(0.25, 0.1, 0.25, 1), once, no scroll coupling. Reduced motion: 1ms.
Row 2 — Background wordmark inversion (CDP). Trigger: a dark media block crossing the lower viewport, toggling the inverted class. Properties: filter and opacity together. Duration 500ms each, delay 0ms, easing cubic-bezier(0.25, 0.1, 0.25, 1). Both events recorded live at 500ms. Reduced motion: instant swap, no transition.
Row 3 — Body background change (CSS). Trigger: page-state change such as opening the menu. Property: background-color from #eceae5 to the state colour. Duration 300ms, delay 0ms, easing cubic-bezier(0.77, 0, 0.175, 1) — note this is the one different curve on the page. Reduced motion: 1ms.
Row 4 — Link underline (CSS). Trigger: hover or focus on header and text links. Property: border-bottom-color transparent to #000000, 1px solid. Duration 150ms, delay 0ms, easing ease. Reduced motion: 1ms, underline still appears.
Row 5 — Cursor panel expansion (CSS). Trigger: pointer entering a project block. Properties: width 12px to 324px, height 12px to 280px, border-radius 999px to 7px. Duration 350ms, delay 0ms, easing cubic-bezier(0.25, 0.1, 0.25, 1); the project title inside fades opacity 0 to 1 over 320ms with a 250ms delay, same easing. Pointer follow itself is requestAnimationFrame lerp (JS), not a transition. Reduced motion and coarse pointers: cursor disabled entirely.
Row 6 — Carousel arrows and slide fade (CSS and JS). Trigger: pointer over a carousel; arrows fade opacity 0 to 1 over 200ms with a 150ms delay, easing cubic-bezier(0.25, 0.1, 0.25, 1). Slide change is a crossfade handled by the carousel fade plugin; inactive slides sit at opacity 0 with a 0ms transition declaration in the stylesheet, so the visible fade comes from the plugin animating opacity — implement a 400ms crossfade with the house easing and label it JS-derived. Auto-advance, if enabled, is every 4000ms and pauses on hover; reduced motion disables auto-advance and makes slide changes instant.
Row 7 — Mobile header slide (CSS). Trigger: scroll direction or menu state adding the visible class. Property: transform translateY(-100 percent) to translateY(0). Duration 350ms, delay 100ms, easing cubic-bezier(0.25, 0.1, 0.25, 1). Reduced motion: no transform, header simply present.
Row 8 — jQuery fades in interface states (JS). The served bundle calls fadeOut at 200ms, 300ms, 400ms and 700ms and fadeIn at 200ms for overlays, menu states and media placeholders. Implement menu overlay fade-in at 200ms and fade-out at 300ms, media placeholder reveal fade-out at 400ms, and reserve 700ms for the slowest page-transition veil. Easing is the library default swing unless replaced by the house curve; label these JS-measured. Reduced motion: all 1ms.
Row 9 — Testimonial slide fade (CSS, studio page pattern). Slides sit at opacity 0 and the active slide transitions opacity over 200ms cubic-bezier(0.25, 0.1, 0.25, 1). Not present on this index page; include only if a testimonial block is added later, and label it as measured from the shared stylesheet.
Excluded artefacts: forty-three recorded 400ms opacity transitions on black loading overlays inside media blocks are loading artefacts, not design motion; reproduce them only as the placeholder reveal in row 8 and never count them as entrance animation. No keyframe animations exist in the served theme stylesheet; do not invent any.

## Responsive
Breakpoints measured in the stylesheet (CSS): max-width 768px for the main mobile layout, min-width 1440px and 1441px for large-screen type and gutter adjustments, plus device-specific portrait and landscape queries that drive the rotate notice. At 1920 by 1000 the twelve-column grid with 20px gutters and fluid type near 31px is the reference. Between 769px and 1439px keep the same column spans and let the fluid type scale down. At and below 768px blocks go half width in two columns, the header becomes the slide-down bar, the cursor is disabled, and carousels respond to swipe with the same crossfade. The fixed wordmark always spans the width minus 40px with left 20px and bottom 12px. Captured mobile evidence is limited to no horizontal overflow and the absence of an h1; everything else in this section is CSS-measured and should be labelled that way in code comments.

## What does not exist
No hero headline, no h1, no about or services section on this page, no team grid, no client logo wall, no testimonial carousel on the index, no blog list, no newsletter form, no contact form, no map, no social icon row, no dark-mode toggle, no search, no filtering by discipline, no pagination or load-more button, no parallax, no marquee, no keyframe animation, and no footer beyond the contact strip. The Studio and Play pages exist as links only in this replica; do not build them.

## Build
Single page, semantic landmarks: header, main containing fifty article elements, and the contact strip as footer. CSS custom properties for bone, ink, white and the greys. Grid with twelve columns and 20px gutters; block spans via classes matching the measured fractions. Media placeholders are div elements with role img, aria-label, aspect-ratio in CSS and a centred mono caption; video placeholders add the "Moving image" tag and the twelve-second progress hairline. Carousels are small vanilla-JavaScript crossfades with stacked slides, arrow zones and optional 4000ms auto-advance, standing in for the Flickity-family plugin. The cursor is a fixed div driven by requestAnimationFrame with a 0.18 lerp, expanding per §5, disabled on coarse pointers and reduced motion. The background wordmark inversion uses an IntersectionObserver on dark blocks. All links are placeholder anchors or the fictional studio@quarrylight.example address followed by continuing words. No external images, fonts beyond the two free families, analytics or embeds.

## Verify
Check at 1920 by 1000 and 390 by 844: background is #eceae5 everywhere in the gutters; fifty blocks render with thirty-three video placeholders and seventeen carousels; content wrapper fades in over 500ms; wordmark filter and opacity transition at 500ms; link underlines at 150ms ease; cursor panel reaches 324 by 280px with 7px radius and its title fades at 320ms after 250ms; carousel arrows fade at 200ms after 150ms; mobile header slides at 350ms after 100ms; landscape phone shows the rotate notice; no horizontal overflow; reduced-motion emulation disables the cursor and auto-advance; no real client, person, place or brand name appears anywhere in the rendered page.
