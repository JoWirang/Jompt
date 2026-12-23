---
title: Plum Orbit Indie Software Holding Page
sourceUrl: https://cosy.app/
siteType: Landing Page
author: tole
tags: minimal, parallax, indie software, holding page, single viewport
---
# Plum Orbit Indie Software Holding Page

## Role

You are a front-end developer recreating a deliberately minimal, single-viewport holding page for a fictional independent software studio. Build it as one self-contained page with semantic HTML, embedded CSS, and a small amount of vanilla JavaScript. The result should feel like a quiet studio nameplate rather than a marketing site: one centred wordmark, one short sentence, one outbound link, a deep plum field, and a barely perceptible parallax response to pointer movement. Nothing else competes for attention.

## Goal

Recreate the composition, proportions, colour relationships, typography character, and measured pointer motion of the reference homepage, using entirely fictional branding and copy. A visitor should understand within two seconds that this is an independent software practice, see who runs it, and be able to follow one personal link. The page must not grow into a portfolio, product catalogue, navigation system, or lead-capture funnel. Its restraint is the design.

## Rules

- Use the fictional studio name "Plum Orbit" and the fictional founder name "Maren Vale" everywhere. Do not use any real studio, person, product, or domain name from the reference.
- Keep the page to exactly one viewport with no scrolling content below the fold.
- Include no header, navigation bar, menu, footer, sidebar, hero buttons, cards, pricing, testimonials, newsletter form, social row, or cookie banner.
- The only interactive element is one inline text link inside the single sentence under the wordmark.
- Media must be a labelled placeholder box or an original abstract wordmark treatment built from simple shapes; do not copy, trace, hotlink, or embed the reference artwork.
- Use only `.example` addresses if an email or placeholder link is needed in code comments or fallback text. The visible founder link may point to `https://maren-vale.example/`.
- Do not add entrance animations, loaders, spinners, marquees, carousels, scroll reveals, or ambient looping motion. None were measured.
- Respect `prefers-reduced-motion` by disabling the parallax translation while keeping the static composition identical.
- Keep the implementation dependency-free: no framework, animation library, icon font, or external stylesheet is required.
- Evidence note for the builder: no live-browser visual inspection was available for this specification. The description is grounded in rendered capture data plus measured homepage CSS and JavaScript. Anything not observed is explicitly marked "not recorded" rather than estimated.

## Replica Specification

## §1 Palette and type

### Palette

Use only the following measured colours, in these roles:

- Deep plum field: `#5F2167` — the full-page background, including the area behind overscroll or backdrop where the browser exposes it.
- White text: `#fff` — the sentence under the wordmark, softened by opacity rather than by a separate grey.
- Signal pink: `#ff1559` — the inline founder link and the text caret colour if any editable element ever appears; do not use it for large fills.
- Magenta artwork accent: `#DD44B2` — one segment of the abstract wordmark placeholder artwork.
- Blue artwork accent: `#2086D6` — a second segment of the wordmark placeholder artwork.
- Pale blue artwork highlight: `#73B3E4` — a soft blurred highlight inside the blue artwork segment.
- Amber artwork accent: `#FCB500` — a third, smaller artwork segment that warms the otherwise cool plum-and-blue composition.

The first three values were measured in the homepage CSS. The artwork accents were measured in the homepage's own linked logo artwork. No other hex values should be introduced; if a shadow, border, or focus state is needed, derive it with opacity from white or signal pink instead of inventing a new colour. In particular, do not add a grey page background, a white card behind the logo, or a gradient wash over the plum field. The measured page background is a flat plum colour, and the oversized parallax background layer carries no measured background image or background colour of its own, so it must remain visually transparent.

### Typography

Use a friendly geometric-humanist sans-serif with rounded terminals and even stroke weight, loaded in three weights if available (regular, medium, semibold) but with only the regular weight visibly used on this page. A system sans fallback stack is acceptable and preferable to a proprietary webfont. The character to aim for is warm and slightly rounded, not condensed, not monospace, and not a high-contrast display serif.

Measured type settings:

- Base font size: `0.9375rem` (15px at a default root size).
- Sentence font size: `0.9375rem`, identical to the base size; there is no large headline text because the wordmark itself is artwork.
- Line height: `1.43`.
- Font weight for the sentence: regular (400).
- Sentence opacity: `0.8`, so the white text sits slightly back from the brighter artwork.
- Sentence alignment: centred.
- Sentence top margin: `30px`; no bottom margin is required beyond the natural block spacing.
- Link treatment: signal pink, no underline at rest, underline on hover. No measured transition duration applies to the link underline, so do not animate it with an invented timing; an instant underline change is the faithful behaviour.
- Kerning and ligatures: enable normal kerning, common and contextual ligatures, and antialiased rendering.

Do not set the studio name as live text at a huge size. The name is presented as artwork roughly 228px wide by 60px tall, and the sentence below it is small. That contrast — a wide, colourful, low wordmark over one quiet line of 15px text — is the whole hierarchy.

### Geometry and spacing

- The outer wrapper fills the viewport exactly: width `100vw`, height `100vh`, flex layout, centred on both axes.
- The parallax background layer is fixed, oversized to `110%` width and `110%` height, and offset by `-2.5%` from the top and left so its edges never reveal a gap when it translates.
- The wordmark block is centred horizontally with automatic side margins and displayed as a block.
- Wordmark artwork box: 228px wide by 60px tall at desktop size. On narrow screens it may scale down proportionally to fit within the viewport padding, but it must never stretch, crop, or exceed its natural width on large screens.
- The sentence sits 30px below the artwork. There is no measured container max-width for the sentence; on very wide screens it remains a single short centred line because the copy itself is short. Keep the fictional sentence similarly short so it does not wrap on desktop.
- No border radius was measured anywhere on the page. Do not round the artwork placeholder, add pill buttons, or place the content on a rounded card.
- No box shadows, borders, dividers, or outlines were measured in the static design. The only outline-like element a builder should add is a visible keyboard focus indicator for the single link, using white or signal pink, because accessibility requires it even though a custom focus style was not recorded.

## §2 Full-viewport plum stage

The page is one stage. Fill the entire viewport with the flat deep plum colour and centre the content group both horizontally and vertically. There is no top bar reserving space, no footer anchoring the bottom, and no content that begins below the fold; rendered capture confirmed the page height equals the viewport height at both tested sizes (900px tall at a 1440 by 900 viewport, and 844px tall at a 390 by 844 viewport). Scrolling should therefore have nowhere to go. Do not add `min-height` sections, spacer divs, or a second screen of content.

Behind the content sits the oversized fixed background layer. Because it has no measured fill, treat it as a transparent motion layer: it exists so the parallax system has a background plane that moves slightly more than the foreground, ready to carry texture in a fuller design, but on this page it contributes no visible shapes. A builder who paints a pattern, photograph, or gradient into this layer would be inventing content. Keep it transparent, keep it behind the wordmark group, and make sure it never intercepts pointer events in a way that blocks the link.

The visual impression is therefore extremely simple: a saturated plum void, a colourful horizontal wordmark floating at the centre, and one muted line of white text beneath it. The emptiness above and below is intentional and roughly symmetrical. Resist any urge to balance the page with corner logos, coordinates, dates, or decorative labels; none exist.

## §3 Wordmark artwork

Centre a single horizontal wordmark treatment, approximately 228 by 60 pixels, as the only visual object on the page. In the reference, the letterforms are filled with soft, blurred, multi-colour texture segments — magenta, blue with a pale blue highlight, amber, and warm red-pink passages — masked inside chunky rounded letter shapes. For this fictional recreation, do not reproduce those letterforms. Instead, build an original placeholder: a labelled box or an abstract arrangement of rounded shapes spelling or suggesting "Plum Orbit", using only the artwork accent colours listed in §1.

A good approach is inline SVG with a few large rounded blob or arch shapes in magenta, blue, and amber, softened with a slight blur filter on highlight copies, clipped inside a simple horizontal band. Alternatively, a clearly labelled placeholder rectangle reading "Plum Orbit wordmark artwork, 228 by 60" in white text on a transparent or plum ground is acceptable for a wireframe-fidelity build, provided its size and position match. Either way:

- Keep the artwork wide and low, roughly a 3.8-to-1 width-to-height ratio.
- Keep it horizontally centred; its centre should sit slightly above the vertical centre of the viewport because the sentence below it is part of the centred group.
- Give the image meaningful alternative text such as "Plum Orbit" if it is an image element, or an accessible name if it is inline SVG.
- The artwork is not a link and not a button. Hovering it produces no measured change of its own; the only motion during hover comes from the global pointer parallax.
- Do not add a tagline inside the artwork box. The sentence below performs that job.

## §4 Single sentence and founder link

Directly under the artwork, with a 30px gap, place one centred sentence in 15px white text at 0.8 opacity. Use fictional copy of equivalent length and structure, for example: "Plum Orbit is an independent software studio by Maren Vale." Make only the founder's name a link, pointing to `https://maren-vale.example/`. The rest of the sentence is plain text.

Details that matter:

- The link colour is signal pink `#ff1559`, noticeably brighter and warmer than the muted white sentence, so it reads as the single call to action without any button chrome.
- The link has no underline at rest and gains an underline on hover. No other hover change — no colour shift, background pill, arrow icon, or movement — was measured.
- The link opens in the same tab unless the builder has an accessibility reason to do otherwise; no target behaviour was recorded, so keep the default.
- Do not add a second link for the studio name, an email address, a social profile, or a "view work" destination. One link total.
- On a narrow phone viewport the sentence may wrap to two centred lines. That wrapping is acceptable and expected; keep the line height at 1.43 and the 30px gap above it so the group still feels like one unit. Do not shrink the font below 15px to force one line, and do not left-align it on mobile.

## §5 Pointer parallax system

The only motion on the page is a two-plane pointer parallax driven by mouse movement. Implement it exactly with the measured factors:

- Listen for pointer movement over the window.
- Compute the offset from the viewport centre: horizontal distance equals half the viewport width minus the pointer's x position; vertical distance equals half the viewport height minus the pointer's y position. The sign matters — when the pointer moves right of centre, the layers translate left, and vice versa, producing a gentle counter-movement as if looking through a window.
- Translate the fixed background layer by 0.01 times that offset on each axis (1% of the distance from centre).
- Translate the wordmark group by 0.005 times that offset on each axis (0.5% of the distance from centre), exactly half the background's travel, so the foreground feels closer and steadier.
- Apply both transforms as `translate3d(x, y, 0)` for GPU compositing.
- The background layer carries a CSS transition of `all 50ms ease-in-out`, which smooths each successive transform update. Rendered capture repeatedly confirmed 50ms ease-in-out transform transitions on the background layer as the pointer moved.
- The wordmark group has no measured CSS transition; its transform updates directly from the script. Do not add a matching transition to the foreground, because the slight difference in smoothing between the planes is part of the measured behaviour.
- Magnitudes are tiny by design. At the edge of a 1440px-wide viewport, the background moves only about 7px and the wordmark about 3.5px. Sampled rendered transforms during capture were in the low single pixels. If the movement is obvious at a glance, it is too strong.
- There is no device-orientation, scroll, touch-drag, or idle-drift variant recorded. On touch devices without a hovering pointer, the composition simply rests centred. Do not invent a gyroscope effect.
- Honour `prefers-reduced-motion: reduce` by skipping the transform updates entirely.

## §6 Metadata and document shell

Keep the document shell as spare as the visible page. A suitable fictional title is "Plum Orbit", with a short description such as "Plum Orbit, an independent software studio." Open Graph and social-card meta tags may mirror the title and description with a placeholder artwork image, but they must use fictional names and `.example` URLs only. A favicon may be a simple plum square with a pink dot or the placeholder artwork scaled down; no elaborate icon set is required, though providing a couple of PNG sizes plus an SVG mask icon is faithful in spirit. Preloading the regular weight of the chosen sans-serif is reasonable if a webfont is used; with a system stack, no preload is needed. Set the viewport meta to device width so the mobile layout uses the true 390px-class width rather than a scaled desktop canvas. Language is English.

## §7 Interaction inventory

For absolute clarity, the complete interaction inventory is:

1. Pointer movement anywhere in the window drives the two-plane parallax described in §5.
2. Hovering the founder link underlines it.
3. Activating the founder link navigates to the founder's page.
4. Keyboard focus can reach the founder link, and Enter activates it.

That is all. There are no buttons to click, no menus to open, no forms to submit, no accordions, tabs, modals, tooltips, or hover cards. Rendered capture found zero click targets and zero gate or intro controls in both viewports, and only two hover targets: the artwork image and the founder link. A faithful build should reproduce that emptiness rather than filling it.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured homepage CSS, then measured JavaScript literals. No live-browser visual impression was available, so no row rests on impression alone. Durations are reported only where measured; anything else is "not recorded".

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Pointer move | Fixed oversized background layer | Translates by 0.01 × offset from viewport centre, counter to pointer direction | 50ms | ease-in-out | Rendered capture: repeated transform transitions at 50ms ease-in-out in both viewports; measured CSS `transition: all 50ms ease-in-out` |
| 2 | Pointer move | Wordmark group (artwork plus sentence) | Translates by 0.005 × offset from viewport centre, half the background travel | not recorded (no CSS transition measured; transform set directly by script) | not recorded | Measured JavaScript factor 0.005; no corresponding transition events captured for the foreground |
| 3 | Hover | Founder link | Underline appears | not recorded | not recorded | Measured CSS hover rule with no transition |
| 4 | Page load | Whole page | No entrance fade, rise, or reveal | not recorded | not recorded | No keyframes measured; no load animations in rendered capture |
| 5 | Scroll | Whole page | No scroll-driven effect; page height equals viewport height | not recorded | not recorded | Rendered capture page height 900px at 900px viewport and 844px at 844px viewport |
| 6 | Idle | Whole page | No ambient loop, pulse, drift, or marquee | not recorded | not recorded | Zero keyframe rules measured; zero WAAPI animations at load, after scroll, and final snapshots |

Capture accounting, stated plainly: raw rendered events numbered 22 on desktop (1440 by 900) and 22 on mobile (390 by 844). Every one of those events was the same genuine effect — a 50ms ease-in-out transform transition on the background layer, repeatedly started and superseded as the pointer moved during the hover pass (12 starts per viewport, with earlier transitions cancelled by newer ones). Genuine motion therefore counts as 22 raw events on desktop and 22 on mobile, all belonging to row 1 of the table; there were no consent, loader, or spinner artefacts to exclude, no consent controls were present or clicked, and click targets numbered zero in both viewports. Hover targets numbered two per viewport (artwork image and founder link). WAAPI snapshots after load, after scroll, and at the end were empty in both viewports, confirming there is no keyframe or script-driven animation beyond the parallax transitions. Sampled background transforms stayed within a few pixels of centre, matching the 0.01 factor.

## Responsive

Only two rendered viewports ground this section: desktop at 1440 by 900 and mobile at 390 by 844. No intermediate widths, landscape phones, tablets, or very large monitors were captured, and the measured CSS contains no media queries or breakpoints at all, so behaviour between and beyond those sizes is inference from the fluid layout, not recorded fact. State that honestly in any handoff.

What the fluid rules guarantee at any size:

- The wrapper always fills the viewport and centres the group, so the composition holds from small phones to wide monitors without breakpoint changes.
- The artwork keeps its natural 228 by 60 size on desktop; on screens narrower than roughly 260px it should scale down proportionally with side padding so it never touches the edges. At the captured 390px mobile width, the artwork and sentence remained centred with comfortable margins, and the founder link sat on the second line of the wrapped sentence.
- The sentence wraps naturally and stays centred; font size remains 15px and line height 1.43 at both captured sizes.
- The parallax factors are proportional to distance from centre, so travel scales gently with viewport size; on mobile, where pointer hover is typically absent, the page rests static and centred.
- Page height equals viewport height at both sizes; no scrollbar content exists at either size.

Do not introduce breakpoint-specific redesigns — no mobile menu, stacked cards, or enlarged headline — because there is nothing to rearrange. The only responsive work is proportional artwork scaling, sentence wrapping, and preserving the centred group.

## What does not exist

The following were checked for and are absent. Do not build them:

- No navigation, header, footer, menu button, or breadcrumb.
- No headline text, subheading, paragraph body copy beyond the one sentence, or about section.
- No product list, portfolio grid, case studies, client logos, testimonials, pricing, or statistics.
- No buttons, calls to action beyond the inline founder link, forms, inputs, search, or newsletter signup.
- No social icons, contact block, email address, map, or address.
- No cookie banner, consent dialog, age gate, intro gate, loader, or splash screen.
- No background photograph, pattern, gradient, illustration scene, or video; the background layer is transparent over flat plum.
- No keyframe animations, scroll reveals, carousels, marquees, hover cards, modals, tabs, or accordions.
- No secondary pages, routing, or in-page anchors are implied by the homepage; the single link leaves the page.
- No dark-mode or light-mode toggle; the plum field is the only theme.

## Build

Build one static page:

1. Create a semantic document with a `main` wrapper filling the viewport, a fixed transparent background layer, and a centred group containing the artwork and the sentence.
2. Style the body with the plum background, white text, 15px base size, 1.43 line height, and the friendly rounded sans stack. Remove default body margin.
3. Size the artwork box to 228 by 60, centre it with automatic margins, and fill it with original abstract shapes in the measured accent colours or a clearly labelled placeholder.
4. Style the sentence centred, 0.8 opacity, 30px top margin. Style the founder link signal pink with underline only on hover, plus a visible focus indicator for keyboard users.
5. Add the pointer-move listener with the 0.01 background factor and 0.005 foreground factor, `translate3d` transforms, the background's 50ms ease-in-out transition, and a `prefers-reduced-motion` guard.
6. Add fictional title, description, social meta, and a simple favicon. Use `.example` URLs wherever a placeholder address is needed.
7. Verify no extra elements, sections, or scripts have crept in. The finished page should be small enough to read in one sitting.

## Verify

Check the finished build against these points:

- At 1440 by 900, the plum field fills the screen, the 228 by 60 artwork sits centred slightly above middle, and the one-line sentence sits 30px beneath it with the founder name in signal pink.
- At 390 by 844, the group remains centred, the sentence wraps to two centred lines, nothing overflows horizontally, and the page does not scroll.
- Moving the pointer to a corner shifts the background layer by only a few pixels counter to the pointer and the wordmark group by about half as much; returning to centre settles both back to rest.
- The background smoothing matches a 50ms ease-in-out transition; the foreground has no added transition.
- Hovering the founder link underlines it instantly; tabbing to it shows a visible focus indicator; activating it follows the `.example` founder URL.
- With reduced motion enabled, pointer movement produces no translation.
- No cookie banner, navigation, footer, buttons, forms, or additional copy appear at any size.
- All names, copy, and URLs are fictional; the only real reference is the sourceUrl in the header.
- Colour audit: only the seven measured hex values from §1 appear in the stylesheet and artwork.
