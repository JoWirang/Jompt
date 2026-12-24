---
title: Resilient Value Capital
sourceUrl: https://ova-investment.com
siteType: Landing Page
author: tole
tags: investment, dark, scroll-driven, portfolio, minimal
---

# Resilient Value Capital

## Role

You are a senior front-end developer and interaction designer rebuilding a single-page, scroll-driven investment-fund landing page. The fictional firm is called Resilient Value Capital. Every name, person, number, address, and sentence in the build is invented for this replica; do not use any real company, founder, city address, or portfolio claim. Media are labelled placeholder boxes, never hotlinked photographs.

## Goal

Recreate the feeling of a near-black, full-viewport, chapter-based fund site: a fixed top bar with a live clock and a full-screen image menu, a giant centred wordmark over a dark hero, a rotating final word in the hero headline, a sticky portfolio chapter that crossfades through eight investment sectors as the visitor scrolls, a manifesto chapter with three rotating verbs, an about chapter over layered full-bleed imagery, and a centred contact chapter. The page is tall and scroll is the primary interaction; smooth scrolling, pinned/sticky chapters, split-word reveals, and slow opacity crossfades carry the whole experience. There is almost no visible chrome, no cards with shadows, no rounded marketing panels, and no bright accent colour in normal use: white type on black imagery, with small monospace labels.

## Rules

- Build one self-contained page. No external fonts, images, scripts, or stylesheets; use system font stacks that match the character described in §1.
- All copy is fictional and written for Resilient Value Capital. Contact details use a `.example` address only, for example `hello@resilient-value.example`, and placeholder links point to `#` or a `.example` domain.
- Every photograph is a labelled placeholder box: a dark, subtly graded rectangle with a small monospace caption such as `[Placeholder: hero landscape, dark]` centred or in a corner. Keep the aspect ratios and full-bleed behaviour specified per section.
- Do not build any cookie banner, consent dialog, newsletter popup, chat widget, or tracking notice of any kind.
- Do not invent animation timings. Use only the measured durations and easings in §8A; anything marked "not recorded" must be implemented without a claimed measured value, using a restrained default and a code comment that the timing was not recorded.
- Respect `prefers-reduced-motion`: disable smooth scrolling, word rotation, and crossfade autoplay, and show final states immediately.
- Keep the layout usable with JavaScript disabled: all chapters readable in order, menu links reachable, no content trapped at opacity 0.
- Keyboard access: the menu toggle is a real button with `aria-expanded`, menu items are real links, focus is visible, and Escape closes the menu.

# Replica Specification

## §1 Palette and type

Measured palette, kept deliberately tiny. The page is essentially monochrome:

- Page background and deepest overlay: `#000`
- Primary text, links, selection background, and the loading veil: `#fff`
- A single measured red, `#e73434`, exists only as a layout-grid/debug accent variable; do not use it for buttons, headings, or decoration in the finished page. If a grid overlay is built for development, it may use this red at low opacity and must be off by default.

Everything else is derived from black and white with opacity: image scrims are black at roughly 0.2 opacity over portfolio imagery (0.3 on small screens), the open menu backdrop is black at roughly 0.4 opacity with a 20px backdrop blur, menu item labels sit on black at roughly 0.15 opacity with a 4px backdrop blur, and hairlines are white at low opacity. Selection is inverted: white background, black text. Do not introduce blue links, grey panels, or coloured sector coding; sector identity comes from imagery and words only.

Type has two voices:

1. A neutral neo-grotesque sans for display and body: tight, quiet, Swiss-influenced, used in light, regular, and medium/bold weights. Headlines are very large with compressed line-height. The largest heading scale is fluid, roughly `clamp(60px, 3vw + 3vh, 110px)` with line-height 0.8; the manifesto scale is larger still, roughly `clamp(80px, 3.7vw + 3.7vh, 130px)` with line-height about 0.73 and a smaller inline word at roughly `clamp(30px, 1.5vw + 1.5vh, 56px)`. Body copy is small and calm by contrast, around 14px on small screens and 20px from 700px up, with generous line spacing.
2. A clean monospace for labels, the clock, the menu, numbers, and buttons: uppercase, letter-spaced by its own metrics, small (around 0.6rem at desktop root size), line-height about 1.3. This mono voice is the site's instrumentation: time, language, section numbers, and navigation all speak in it.

Layout grid: a margin of 15px on small screens and 2vw from 700px up, 4 columns on small screens and 8 columns from 700px up, 2vw gutters. Content blocks are sized in whole grid columns; several text columns span 2 of 8 columns with offsets, which is why copy feels narrow and editorial against full-bleed imagery.

## §2 Loading veil and fixed top bar

On first load a plain white full-screen veil covers everything, centred content, large type, cursor in a wait state while loading. It then hides completely (opacity 0, visibility hidden, pointer-events none) and never returns. Its exit timing was not recorded; keep it brief and do not add a spinner, progress bar, percentage counter, or logo animation that was not observed.

The fixed top bar sits above all chapters, padded by the grid margin on all sides, three zones:

- Left: two small pill/outline buttons in mono uppercase, "Contact" and "About Us". The second button disappears below 1000px and both disappear below 700px. Buttons invert on hover (colour and background swap between black and white).
- Centre: a live local clock in mono, format `HH:MM` followed by a short fictional city code, for example `09:41 NVT`. It is absolutely centred, hidden below 1000px, and updates once a minute. Do not show seconds.
- Right: the menu toggle, described in §3.

The bar starts hidden (opacity 0, visibility hidden) and is revealed after the loading veil lifts; the reveal timing was not recorded. The bar itself has no background, border, or blur in its resting state; white mono text floats directly over the imagery.

## §3 Full-screen menu

The menu toggle is a compact control at the top right containing, in order, a "Menu" label, a separator, the same live clock, another separator, and a small wordmark placeholder. When open, the label swaps to "Close" — the two labels are stacked and cross-slide vertically rather than simply replaced. The toggle inverts colours on hover like the other buttons.

Opening the menu reveals a full-width panel that slides down from above the viewport (`translateY(-101%)` to `translateY(0)`), with a translucent black background (about 0.4 opacity) and a strong 20px backdrop blur, so the current chapter glows dimly through it. Inside, top to bottom:

1. A short centred intro paragraph in mono uppercase, two or three lines, stating the firm's promise in fictional words, for example: "We back only the assets built to last — the most durable, the most promising, and the most resilient."
2. A language row, mono, "FR / EN" style, with the inactive language dimmed and brightening on hover. In this replica both are placeholder links; do not implement translation.
3. Five large menu items stacked vertically with about 2rem gaps (1rem below 1200px): Home, Portfolio, Manifesto, About Us, Contact Us. Each item is a wide image tile, aspect ratio roughly 1.78:1, overflow hidden, with a centred mono label on a translucent blurred black chip (padding about 0.6rem 1rem). The tile image is a labelled placeholder box. On hover the tile image scales up slowly and a soft overlay fades in; the exact hover scale was not recorded, so keep it subtle (around 1.05) and use the measured image transition in §8A.

Menu items anchor-scroll to their chapters and close the menu. The panel scrolls internally if it exceeds the viewport height. The slide timing of the panel itself was not recorded; the measured transitions around it are listed in §8A and should be reused.

## §4 Hero chapter

The hero is a fixed, full-viewport chapter (100lvh) behind the opening scroll. Composition:

- A giant centred wordmark placeholder, maximum width about 600px on large screens, 400px below 1600px, 300px below 700px, vertically centred slightly below middle on smaller screens. It starts at opacity 0 and fades in as part of the intro; timing not recorded. Render it as large white letterforms spelling the fictional short mark "RVC" or the full name in the display sans, not as an image.
- Behind/around it, two dark full-bleed placeholder layers (labelled hero imagery) that give the black background depth. A WebGL-style experiment layer may be suggested with a very subtle slow-moving gradient or grain, pointer-events none, that translates up and scales slightly as scroll begins; if implemented, keep it abstract and dark, and mark its scroll-linked transform as not recorded. A static dark placeholder is an acceptable substitute.
- The headline, lower area, in the largest display scale: "Enduring, that is" on the first line, then "our" followed by a rotating word on the second line. The rotating word cycles through three fictional completions: "future.", "portfolio.", "partnership." Words are split for staggered reveal: each word rises/fades in sequence on load, and the rotator swaps its word on an interval with a vertical roll inside a clipped line box. The rotation interval and per-word stagger were not recorded; choose a calm interval (several seconds), pause it off-screen and under reduced motion, and comment that the timing was not recorded.
- A short supporting paragraph in small body type, narrow column: a fictional two-sentence statement that the fund invests disruptively in durable, promising, resilient assets and focuses on companies reshaping their industries.

As the visitor scrolls, the hero stays fixed while the next chapter slides over it; the wordmark and headline recede (the experiment layer's measured behaviour is a translate/scale tied to a scroll progress variable). Do not add scroll arrows, mouse icons, or "scroll" labels; none were observed.

## §5 Portfolio chapter — eight sectors

This is the longest chapter: a sticky full-viewport stage (100dvh) held while the visitor scrolls through eight sector beats. Each beat has:

- A full-bleed background placeholder image (labelled per sector), object-fit cover, initially scaled to about 1.1, crossfading in over the previous sector with a black scrim at 0.2 opacity (0.3 below 700px).
- A sector title in large display type, for example "Technology", "Real Estate", "Health and Biotechnology", "Tourism and Hospitality", "Finance and Fintech", "Advertising and Digital Media", "Energy", "Entertainment". These sector names are generic industry words and may be kept; all descriptive copy must be fictional.
- Two short paragraphs per sector in a narrow column: one describing how the fictional fund acts in that sector, one describing why the sector is resilient. Write fresh copy; keep each paragraph to two or three sentences, calm and confident, no real figures, no named companies.
- A numbered navigation rail, mono, `01` through `08`, one entry per sector. The active entry is fully white; inactive entries are dimmed. Entries also translate horizontally and fade as beats change (sampled movement of roughly 45–46px with opacity going to 0 for departing entries). Clicking a number jumps to that sector's scroll position. The rail's colour change is measured at 200ms linear; its transform timing was not separately recorded.

Scroll drives everything: as each beat's scroll segment passes, the background crossfades, the title and paragraphs split-reveal by words, and the number rail updates. Section background opacity changes were repeatedly measured at 200ms linear in rendered capture, so crossfades should feel like quick, even fades rather than slow dissolves. Do not add progress bars, dots, arrows, or autoplay; if the visitor stops scrolling, the stage rests on the current sector.

On mobile the same sticky stage works at 390px width: title wraps, paragraphs stack under it, the number rail remains reachable, and the scrim darkens slightly for legibility. Nothing is hidden on mobile except the top-bar buttons and clock already noted.

## §6 Manifesto chapter

A full-viewport chapter, flex row on desktop, stacked below 700px. Left/centre is a right-aligned title block (left-aligned on mobile) spanning about half the grid with a one-column offset:

- A small word, the fictional short mark, set inline at the smaller heading size.
- Three large verbs stacked, one visible at a time in a clipped rotator about 1.3em tall: "Invests", "Evaluates", "Performs" — or fictional equivalents such as "Commits", "Measures", "Compounds". The verb rolls vertically on a scroll- or time-driven cycle; timing not recorded.
- Beside/below, two paragraphs of fictional manifesto copy: value is multidimensional; assets are judged on inventiveness, adaptability, and long-term growth through volatile environments; the portfolio is built to withstand fluctuation and capture opportunity at global scale.
- An attribution line: a fictional name and role, for example "Alexandra Moreau — Chief Executive and Founder", set small. Invent the person; do not use any real name.
- A portrait placeholder box, labelled, dark and editorial, beside the text.

The mood is a printed manifesto page floating over darkness: huge verbs, narrow text, lots of empty black.

## §7 About chapter

A full-viewport chapter with layered full-bleed background placeholders that crossfade as scroll progresses (background stack opacity is scroll-driven, with a measured 200ms linear opacity transition smoothing it). Centred text:

- Heading: "Since its creation," in the large display scale, split by words for reveal.
- A paragraph of fictional history: the fund identifies and develops exceptional opportunities in strategic sectors, began in property, and has built a diversified portfolio. Any figures must be obviously fictional and generic, for example "a diversified portfolio across several hundred residential units and a range of industrial properties" — prefer words over invented precise money amounts.
- A second short paragraph on steady growth with disciplined initial capital.
- Two portrait/office placeholder boxes layered in the background stack, labelled.

Text is centre-aligned and narrow; imagery does the visual work. No team grid, no logos, no timeline, no statistics counters were observed — do not add them.

## §8 Contact chapter and footer

The final chapter is centred, initially hidden until scrolled into place, then revealed with split-word heading animation:

- Heading: "Contact Us" in the large display scale, line-height about 1.25, words starting at opacity 0 and revealing in sequence inside clipped lines.
- Subheading lines: "Share your vision with us." and "Together, let us explore how to turn your ideas into tangible opportunities." — write equivalent fictional lines in the same spirit.
- A fictional postal address in two lines, invented street and city, for example "120 Harbour Lane, Northvale" with an invented postcode. Never use a real address.
- Two mono links: "LinkedIn" (placeholder `#`) and "Contact" (a `mailto:` to a `.example` address).
- A background portrait/office placeholder box, dark, full-bleed.

There is no contact form, no map, no newsletter field, and no multi-column footer. The page simply ends on this chapter. Do not add a copyright bar, legal links row, or social icon set beyond the two mono links above.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet transitions, then script literals. "Not recorded" means the motion exists but no trustworthy duration was measured; do not present an invented number as measured.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Hover / state change | Top-bar and menu buttons | Colour and background-colour invert | 150ms | linear | Rendered capture, repeated |
| 2 | Hover / state change | Menu toggle | Colour invert | 150ms | linear | Rendered capture, repeated |
| 3 | Scroll through chapters | Section background layers | Opacity crossfade | 200ms | linear | Rendered capture, repeated on desktop and mobile |
| 4 | Scroll through about chapter | About background stack | Opacity crossfade, scroll-driven with smoothing | 200ms | linear | Rendered capture, repeated |
| 5 | Portfolio beat change | Number-rail entries | Colour change for active entry | 200ms | linear | Rendered capture |
| 6 | Portfolio beat change | Number-rail entries | Horizontal translate of roughly 45–46px with fade-out | not recorded | not recorded | Rendered sampling of transform/opacity |
| 7 | Menu label swap | Menu/Close stacked labels | Vertical slide crossfade | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet transition; rendered transform transitions at 600ms with the same easing were also captured |
| 8 | Hover | Menu tile image | Slow scale-up | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet transition |
| 9 | Hover | Menu tile overlay | Opacity fade-in | 200ms | linear | Measured stylesheet transition |
| 10 | Menu toggle layout change | Toggle separators / wordmark width | Width change | 400ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured stylesheet transition |
| 11 | State change | Small interactive elements | Transform | 400ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured stylesheet transition |
| 12 | Hover | Language links, portfolio nav text | Colour change | 150–200ms | linear | Measured stylesheet transitions |
| 13 | Load | Loading veil exit, top-bar reveal, hero wordmark fade-in | Opacity/visibility | not recorded | not recorded | Observed states only |
| 14 | Load / scroll | Split-word headline reveals | Words rise and fade inside clipped lines, staggered | not recorded | not recorded | Observed structure; script bundle contains dominant 400ms/600ms/1000ms tweens with a strong ease-out, but no element-level timing was verified |
| 15 | Interval | Hero rotating word; manifesto verb rotator | Vertical roll in clipped line box | not recorded | not recorded | Observed structure |
| 16 | Scroll | Hero experiment layer | Translate up and scale up slightly with scroll progress | not recorded | scroll-linked | Measured transform formula, no duration |
| 17 | Scroll | Whole page | Smooth scrolling with sticky/pinned chapters | not recorded | not recorded | Observed behaviour |
| 18 | Ambient | Rotating decorative elements, if any | Full rotation keyframes exist in both directions | not recorded | not recorded | Keyframes measured, usage duration not verified |

Script-literal note for the builder: the original bundle's most common tween durations were 400ms, 600ms, 1000ms, 200ms, 500ms, and 800ms, most often with a strong ease-out, plus small staggers around 30–75ms. These are bundle-level literals, not verified per-element timings; use them only as a palette for the "not recorded" rows and keep the measured rows above exact.

## Responsive

Verified viewports: desktop 1440×900 and mobile 390×844, both rendering the full scroll experience with the same chapter order. Measured breakpoints in the stylesheet cluster at 700px, 1000px, 1200px, 1600px, and 1800px.

- Below 700px: grid drops to 4 columns with 15px margins; top-bar buttons hidden, menu toggle spans the bar width; hero wordmark caps at 300px and sits lower; display headings step down (largest about 2.57rem, manifesto about 3.57rem); portfolio scrim darkens to 0.3; manifesto stacks and left-aligns; menu type grows slightly relative to root.
- Below 1000px: the second top-bar button and the centred clock are hidden; manifesto title offset is removed.
- Below 1200px: menu item gaps tighten from 2rem to 1rem.
- Below 1600px: hero wordmark caps at 400px; some paddings tighten.
- The page is very tall on both viewports (roughly twenty viewport heights of scroll) because chapters are pinned/sticky while scroll segments play out; preserve that pacing rather than compressing into a short page.
- Not verified: tablet widths between the two captured viewports beyond the breakpoint rules above, landscape phones, and very wide screens above 1800px. Implement the breakpoint rules faithfully and do not claim pixel parity at unverified sizes.

## What does not exist

- No cookie or consent banner, popup, chat widget, or newsletter capture.
- No contact form, map, pricing, blog, news list, careers section, or FAQ.
- No team grid, client logo wall, testimonials, statistics counters, or charts.
- No light mode, theme toggle, search, or account/login.
- No footer columns, legal link rows, or social icon set beyond two mono links in the contact chapter.
- No scroll arrows, progress bar, chapter dots, or back-to-top button.
- No coloured buttons or accent-coloured headings; the single measured red is a debug-grid variable only.
- No real photography, real names, real addresses, or real portfolio figures anywhere in the build.

## Build

Build a single page with semantic landmarks: header with the fixed bar and menu, main with five chapters (hero, portfolio, manifesto, about, contact) in order. Use CSS custom properties for the grid (columns, gutter, margin) and the two measured colours plus opacity-derived scrims. Implement smooth scrolling and sticky stages with CSS `position: sticky` plus a small scroll-progress script; split-word reveals with spans inside overflow-clipped line wrappers; rotators with a clipped track translated by line height. Keep all placeholder media as labelled boxes with the specified aspect ratios and full-bleed cover behaviour. Ensure content is visible without JavaScript by gating initial hidden states behind a `js` class added by script. Honour reduced motion by disabling smooth scroll, rotators, and reveal offsets. The clock updates once a minute from the visitor's local time with a fictional city code.

## Verify

- Header, menu, and all five chapters render in order at 1440×900 and 390×844 with no horizontal scroll.
- Menu opens with the blurred translucent panel, five image tiles, intro text, and language row; Escape and item click close it; `aria-expanded` toggles.
- Clock shows `HH:MM` plus the fictional code and updates each minute; hidden below 1000px.
- Hero headline rotating word cycles through its three completions and pauses under reduced motion.
- Portfolio stage stays sticky through all eight sectors; backgrounds crossfade at 200ms linear, number rail 01–08 tracks the active sector, and clicking a number jumps correctly.
- Buttons and menu toggle invert at 150ms linear on hover; menu tile images scale over 800ms with the specified easing.
- Manifesto verbs rotate; about backgrounds crossfade; contact heading words reveal in sequence.
- No consent banner, form, footer columns, real names, real addresses, or non-`.example` contact details anywhere; every image is a labelled placeholder box.
- With JavaScript disabled, all copy is readable in chapter order; with reduced motion, no rotation or smooth scrolling occurs.
- Only the measured hex values from §1 appear in the stylesheet, and no animation timing is claimed beyond §8A.
