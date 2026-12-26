---
title: Veloraine Studio
sourceUrl: https://www.osply.co/
siteType: Agency & Studio
author: agot
tags: dark portfolio, webgl carousel, split text, fullscreen hero, minimal studio
---

# Veloraine Studio

## Role

You are a senior front-end engineer and motion designer building a single-page, fullscreen studio homepage for a fictional brand and digital design practice called Veloraine Studio. Every brand, project, person, place, address, and sentence in the finished page is invented for this build. Use labelled placeholder boxes for all project imagery and never hotlink, trace, or reproduce real artwork, logos, photographs, or client names.

## Goal

Build one immersive viewport-height homepage that behaves like a living portfolio index rather than a scrolling brochure. The page opens on a near-black stage with a giant studio wordmark, a slim top navigation row, a short positioning statement, and four fictional case studies presented through a WebGL-style image carousel. A thin horizontal rule crosses the middle of the screen, project metadata sits on that rule in a twelve-column grid, and wheel, drag, keyboard, and click input move between cases. Opening a case reveals a fullscreen project overlay with its own flying cover image, split-line text, and a clear close control. A compact footer row carries a fictional contact address and three legal links. The whole experience must feel precise, quiet, and expensive: huge type, tiny metadata, generous black space, one pale chartreuse accent, and motion that is fast at the edges and soft at the landing.

## Rules

- Build a single self-contained page with semantic landmarks: header, main, section, footer, nav, button, and dialog semantics for the project overlay.
- Keep the homepage exactly one viewport tall on desktop, with overflow hidden on the hero stage, while still allowing the overlay content to scroll internally when a case is open.
- Invent all copy. The four fictional projects are: a coastal property platform, a boutique hotel group, a payments software company, and a vineyard hospitality brand. Give each a short invented name that does not resemble a real company, plus a sector label and two or three service tags.
- Use placeholder boxes with visible text labels such as "Project cover placeholder, coastal property platform" wherever imagery would sit. Placeholder boxes must have aspect ratios, borders, and subtle gradient fills so the layout reads correctly without any external asset.
- Contact details must use the reserved example domain, for example hello@veloraine.example, and must never end a sentence in a way that appends a full stop directly after the domain.
- Do not show prices, currency symbols, currency codes, phone numbers, street addresses, maps, or social proof counts.
- Every interactive element needs a visible focus state, an accessible name, and full keyboard operation. The carousel must respond to left and right arrow keys, the overlay must trap focus while open, and Escape must close it.
- Motion values in the motion table are requirements, not decoration. Implement the stated durations, delays, staggers, and easings, and label any approximation honestly in code comments.
- Honour prefers-reduced-motion by removing the boot sequence, the flying cover, split-line travel, and smooth scrolling, while keeping every state change understandable through instant opacity or position swaps.
- No consent banner, analytics prompt, chat widget, newsletter popup, or cookie notice may appear in the finished build. Those artefacts are excluded from the design on purpose.
- The page must work with JavaScript-driven animation disabled gracefully: headings, navigation, project names, and contact links remain readable and clickable in the static fallback.

## Replica Specification

The reference experience is a dark, single-screen studio homepage. Its structure is deliberately spare: a top bar, an enormous wordmark, a central image stage crossed by a hairline, a metadata grid aligned to that hairline, a short statement block, and a footer row. There is no conventional long scrolling homepage, no services grid with icons, no testimonial wall, no pricing table, and no blog teaser. The drama comes from scale contrast and from the carousel physics. Treat the viewport as a poster that happens to be interactive.

Capture honesty note: this specification was assembled from served markup, measured stylesheets, script literals, and rendered animation capture in a headless browser at desktop and mobile sizes. No live visual browsing session was used, so fine visual details such as exact image crops, canvas shader appearance, and hover cursor artwork are described as functional requirements rather than verified pixels. Rendered capture confirmed genuine opacity transitions on work metadata spans; the large script-driven tweens do not surface as browser animation events, so their values are labelled as script literals where that is the source. Consent artefacts seen during capture are excluded from the genuine motion count and from this design.

## §1 Palette and type

Palette, measured from stylesheet custom properties:

- Stage background: #0e0e0e, a soft near-black used for the page and hero.
- Primary text: #ffffff on the dark stage.
- Accent: #d2da9d, a pale chartreuse used sparingly for selection, small highlights, and active states. Never flood large areas with it.
- Hairlines and borders: #ffffff40 at quarter strength for the central rule and card borders, #ffffff1a at tenth strength for quiet panel fills, #ffffff59 and #ffffff73 for secondary and tertiary text on dark.
- Dark overlays: #00000040, #00000059, and #00000073 for scrims behind the project overlay and dimmed outgoing page during transitions.
- Light surface: #ffffff with #000000 text for inverted chips, the selection style, and the close affordance.
- Muted greys for disabled or empty states: #333333, #999999, #c8c8c8, #dddddd, #e2e2e2, and #fafafa. These belong to form and empty-state components, not to the hero.
- Focus blue fallback: #3898ec may be used only where a native focus ring needs a visible colour against black; prefer the chartreuse accent with a two-pixel offset outline.

Typography:

- One grotesque sans family carries the entire page, weights four hundred, five hundred, and seven hundred, with Arial and generic sans-serif as fallbacks. Do not introduce a serif or a display face.
- Display wordmark: fluid clamp from about seventy-two pixels on small screens to about one hundred and ninety-eight pixels on wide screens, line-height zero point nine, letter-spacing minus zero point zero four em, weight five hundred, uppercase where the wordmark letters are individual spans.
- Heading one scale: clamp from fifty-six pixels to one hundred and twenty pixels. Heading two: forty-four to seventy-two pixels. Heading three: thirty-six to forty-eight pixels. Heading four: twenty-eight to thirty-two pixels. Heading five: twenty-two to twenty-four pixels. Heading six: sixteen to eighteen pixels.
- Body text: sixteen pixels, line-height one point one to one point two five depending on context. Small text: eighteen to twenty pixels for statements. Extra-small metadata: fourteen pixels. Extra-extra-small labels: twelve pixels, uppercase, letter-spacing zero where the design is tight and slightly positive only on footer legal links.
- Large statement text: clamp from about thirty pixels to about seventy-nine pixels, line-height one point one, letter-spacing minus zero point zero two em.
- Medium statement text: clamp from about thirty pixels to about fifty-five pixels.
- Line masks for split text use overflow hidden wrappers with small vertical padding compensation, roughly zero point zero six em top and bottom, so descenders are never clipped at rest.
- Selection style inverts to a white background with black text.

Layout tokens:

- Site margin: fluid clamp from twelve pixels to twenty-four pixels.
- Section space: fluid clamp from one hundred and twenty pixels to one hundred and sixty pixels, used inside the overlay rather than on the single-screen hero.
- Gaps: four, eight, sixteen, twenty-four, and thirty-two pixels.
- Radii: six pixels small, eight pixels middle, sixteen pixels main, and a full pill radius for chips and round buttons.
- Border widths: half pixel, one pixel, and two pixels.
- Maximum content width follows a fluid viewport scale capped near nineteen hundred and twenty pixels; the hero itself is full-bleed.

## §2 Boot sequence and page shell

On first load the page performs a short choreographed boot. The top bar begins translated down near the bottom of the viewport, the wordmark letters begin pushed down by their full height and rotated on the horizontal axis by sixty degrees inside a one-thousand-pixel perspective stage, the navigation is clipped away from the right, and the bottom row is transparent. A loading percentage and a spinning or rotating mark may appear briefly, but they must never block content for more than the scripted sequence, and they must be removed from the accessibility tree once finished.

The boot timeline runs in phases. A progress value advances through three stops with custom easing derived from an exponential in-out curve. Wordmark letters rise to place over one thousand four hundred milliseconds with an exponential out ease and a thirty-five millisecond stagger. Navigation and statement lines follow over one thousand two hundred milliseconds with a power-four out ease and an eighty millisecond stagger, starting about one hundred milliseconds after the final progress phase begins. The central hairline scales from zero to full width over one thousand two hundred milliseconds with an exponential in-out ease. Metadata fields rise over nine hundred milliseconds with a power-four out ease and a custom stagger function: the first two fields offset by two hundred milliseconds each, middle fields from four hundred milliseconds in forty millisecond steps, and the final field at six hundred milliseconds. The bottom row fades in over eight hundred milliseconds with a power-two out ease, delayed about one thousand one hundred milliseconds into that phase.

If fonts or images are slow, the boot must still finish. Cap any waiting behaviour, reveal content in its final position, and never leave headings invisible because a script failed. A no-script and reduced-motion path shows the final layout immediately.

## §3 Header and navigation

The header is a slim row pinned to the top of the hero, above the image stage, with three zones: a small studio descriptor on the left, primary navigation in the middle or right, and a contact action at the far right. Navigation labels are short fictional-safe words such as Work, Studio, and Contact, each followed by a comma-like separator treatment in the reference rhythm; in this build use plain labels with generous spacing so screen readers announce clean names.

Each navigation link carries a rolling-letter or rolling-label hover effect. On pointer entry, a duplicate label rolls upward while the original exits, an arrow glyph slides diagonally, and the text colour eases toward black on a light chip or toward the accent on dark over three hundred and fifty milliseconds with a power-two out ease. On pointer leave the roll reverses with the same duration and easing, and inline colour is cleared at the end so the resting state is pure stylesheet. The arrow loop variant, used on the primary contact action, repeats a vertical roll of two hundred percent over one thousand milliseconds with an exponential out ease, a one thousand millisecond repeat delay, and a one thousand millisecond initial delay; pause that loop on hover, focus, and reduced motion.

The header must remain legible over every project cover. Use difference blend mode or a subtle dark scrim behind the row, and verify contrast against the lightest placeholder gradient.

## §4 Hero stage and work carousel

The hero fills the viewport height using both vh and svh units so mobile browser chrome does not cause jumps. Inside it, an absolutely positioned stage holds a full-bleed canvas or, in the fallback, a stack of placeholder cover boxes. A hairline one half pixel tall sits at the vertical centre, inset sixteen pixels from each side, white at quarter opacity, scaling from zero on the horizontal axis with its origin at the left edge during boot.

Four fictional projects cycle through the stage. Each project has a cover placeholder, a name, a sector, and service tags. Wheel input, vertical drag, arrow keys, and clicking a metadata row advance or retreat the carousel with a sense of physical travel: the outgoing cover scales, dims, and slides while the incoming cover rises into place, and a large percentage readout tracks progress in black type over the image. The scripted model uses a rotation-like progress value with a turn duration, a cut point near the end of the turn, and smoothstep easing on the final segment so the landing feels soft rather than mechanical. Implement equivalent behaviour with a requestAnimationFrame loop or an animation library timeline; the visible requirement is continuous progress tied to input, not a discrete slide swap.

Metadata sits on the hairline in a twelve-column grid with sixteen pixel column gaps, horizontal padding of sixteen pixels, and top padding of about ten pixels. The index number occupies column one. Services occupy columns two through four. The project name list occupies columns ten and eleven, right-aligned, with each name row one point two five em tall, clipped, and clickable. The indicator occupies column twelve, right-aligned. Each metadata field is a one point two five em tall overflow-hidden window containing stacked spans that translate vertically when the active project changes. Name rows fade to seventy percent opacity on hover over three hundred milliseconds with the default ease; this opacity transition was confirmed in rendered capture on five metadata spans and is the anchor genuine motion event for this build.

On mobile the metadata grid and hairline are hidden, the stage remains fullscreen, and project name plus sector appear in a compact bottom block with large tap targets for previous and next.

## §5 Statement and footer row

Below the stage centre, a short positioning statement in medium statement type explains the fictional studio in one or two lines, for example a sentence about turning creative energy into a strategic asset for ambitious brands, written fresh for this build and not copied from any real site. The statement lines are split into masked lines that rise during boot and then remain static. Pointer events pass through the statement container except on actual links, so carousel dragging works across it.

The footer row sits at the bottom of the hero, above the stage, with the fictional contact address on the left at twenty-five percent opacity rising to full opacity on hover, and three legal links on the right in twelve-pixel uppercase type. The contact address uses the example domain and acts as a copy-to-clipboard control as well as a mail link: clicking copies the address, swaps the label to a confirmation word for about two seconds, and announces the change politely. Legal links are inert placeholder destinations within the page, labelled Privacy, Cookies, and Terms, and must not open real external pages.

## §6 Project overlay

Clicking the active cover or a project name opens a fullscreen overlay dialog. The overlay root is fixed, inset zero, layered above everything, hidden by visibility and pointer-events when closed, and overscroll-contained when open. A backdrop starts fully transparent black and deepens as the cover flies. The cover image animates from its carousel rectangle to a large overlay rectangle using a WebGL texture flight where available, otherwise a transform-based FLIP animation between the two rectangles over the same duration. While flying, the backdrop blur and darkness follow progress.

Inside the overlay, content is organised as a vertical list of blocks: a large title split into masked lines, a meta row with sector and services, two or three paragraphs of invented case narrative, two placeholder image blocks with captions, and a next-project row. Blocks begin offset downward by a slide distance and transparent, then rise and fade with an exponential out ease and a stagger. Title lines rise with a power-four out ease and a sixty millisecond stagger. Fading elements use eight hundred milliseconds with a power-two out ease, delayed two hundred milliseconds after their group starts. A website link inside the overlay fades its children to full opacity on hover over three hundred and fifty milliseconds, only on devices with a fine pointer.

Closing reverses the choreography: title lines exit upward to one hundred and ten percent over five hundred milliseconds with a power-three in ease and a twelve millisecond reverse stagger, fades drop over three hundred and fifty milliseconds, non-cover blocks fade with a power-two out ease, the cover flies back to its carousel rectangle, and the backdrop lightens. If the flight cannot run, the cover simply fades out over five hundred milliseconds. A large close control sits top right, uses difference blend mode, shows a multiplication-sign glyph, and is reachable first by keyboard. Browser history integration is optional; if implemented, opening pushes a state and the back button closes the overlay without leaving the page.

## §7 Secondary components and states

Although the homepage is spare, the stylesheet family includes brief-form components that the build should include as a hidden or secondary panel so the design system is complete: a brief button with a one-pixel quarter-white border, four-pixel radius, and left-aligned label; a brief card ten rem square with tenth-white fill and four-pixel radius; a brief icon chip with white fill, black glyph, and four-pixel radius; a brief text input twenty-one rem wide with only a bottom border in quarter-white; and a round back button two rem across with tenth-white fill. Hover states shift background colour, text colour, and border colour over two hundred and twenty milliseconds. A primary button variant transitions background and colour over two hundred and twenty milliseconds, and a compact variant over one hundred milliseconds.

Link underlines transition colour over three hundred milliseconds. Inline link spans transition colour over two hundred milliseconds. Small hoverable text transitions opacity over three hundred milliseconds. Slider dots, if used in the overlay gallery, transition background and colour over one hundred milliseconds. Lightbox controls transition all properties over three hundred milliseconds.

Page-to-page navigation, where the build includes stub pages for Studio and Contact, uses a view transition of one thousand two hundred milliseconds with cubic-bezier(0.65, 0.05, 0, 1): the outgoing page translates up by twenty-five percent and dims to thirty-five percent brightness, while the incoming page rises from one hundred percent below. This only runs when the user has no reduced-motion preference.

## §8A Motion Table

Source labels use this trust order: CDP rendered first, then CSS measured, then JS literal. Rows marked untriggered were measured in code but not confirmed in rendered capture during this pass, and must be implemented as specified while being described honestly as untriggered in any audit.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and project change | Work metadata name spans, opacity | Full opacity to seventy percent on hover, and stacked span swap on change | 300ms, no delay, no stagger | ease | None, hero is fixed | Plain CSS transition; no library needed | Instant opacity swap | CDP rendered, five genuine events |
| 2 | First load boot | Wordmark letters, transform | translateY 100 percent and rotateX 60 degrees to translateY 0 and rotateX 0 | 1400ms, phase delay, 35ms stagger | expo.out | None | GSAP with SplitText; free alternative is manual letter spans plus WAAPI | Letters shown in place | JS literal |
| 3 | First load boot | Navigation and statement lines, transform and opacity | translateY 110 percent and opacity 0 to place and opacity 1 | 1200ms, about 100ms after final phase, 80ms stagger | power4.out | None | GSAP; free alternative is IntersectionObserver plus CSS transitions | Lines shown in place | JS literal |
| 4 | First load boot | Central hairline, transform scaleX | 0 to 1, origin left centre | 1200ms, late phase | expo.inOut | None | GSAP; free alternative is CSS transition on a class | Hairline fully drawn | JS literal |
| 5 | First load boot | Metadata fields, transform | translateY 100 percent to 0 | 900ms, custom stagger 0ms, 200ms, then 400ms plus 40ms steps, final 600ms | power4.out | None | GSAP; free alternative is WAAPI with computed delays | Fields shown in place | JS literal |
| 6 | First load boot | Bottom footer row, opacity | 0 to 1 | 800ms, delay about 1100ms in phase | power2.out | None | GSAP; free alternative is CSS transition | Row visible | JS literal |
| 7 | First load boot | Top bar, transform | Translated near viewport bottom to natural top position | 1400ms | power3.out | None | GSAP; free alternative is WAAPI | Bar at top | JS literal |
| 8 | Heading reveal | Split heading lines outside hero, transform and opacity | translateY 110 percent and opacity 0 to place and opacity 1 | 1200ms, optional data delay, 80ms stagger | power4.out | ScrollTrigger start top 90 percent, once | GSAP ScrollTrigger; free alternative is IntersectionObserver | Lines visible | JS literal, untriggered on single-screen home |
| 9 | Pointer enter and leave | Navigation rolling label and arrow, transform and colour | Label roll up, arrow to xPercent 100 and yPercent minus 100, colour to black; reverse on leave | 350ms colour, roll duration from component token | power2.out | None | GSAP; free alternative is CSS transform transitions | Colour change only | JS literal |
| 10 | Idle loop | Contact arrow pair, transform | yPercent 0 to 200 | 1000ms, delay 1000ms, repeat delay 1000ms, infinite | expo.out | None | GSAP timeline; free alternative is CSS keyframes | No loop | JS literal, untriggered in capture |
| 11 | Wheel, drag, arrow keys | Carousel progress, cover transform, dim, percentage readout | Continuous progress between projects with smoothstep landing | Input driven, turn model with cut near end | Custom smoothstep, power3.inOut family | Wheel captured by hero, page does not scroll | GSAP plus WebGL; free alternative is canvas two-dimensional crossfade with transform | Discrete project swap with fade | JS literal |
| 12 | Project open | Cover flight and backdrop | Carousel rectangle to overlay rectangle, backdrop transparent to dark and blurred | Flight duration token, backdrop follows progress | none on flight progress, shaped by interpolation | Overlay locks page scroll | WebGL renderer; free alternative is FLIP transform animation | Cover fades in place | JS literal, untriggered in capture |
| 13 | Project open | Overlay blocks, transform and opacity | Offset down and opacity 0 to place and opacity 1 | Slide duration token, stagger token | expo.out | Internal overlay scroll | GSAP; free alternative is WAAPI | Blocks visible | JS literal, untriggered in capture |
| 14 | Project open | Overlay title lines and fades | Lines rise to place, fades to opacity 1 | Lines text duration token with 60ms stagger, fades 800ms delayed 200ms per group | power4.out and power2.out | Internal overlay scroll | GSAP; free alternative is CSS transitions | Text visible | JS literal, untriggered in capture |
| 15 | Project close | Overlay title lines, fades, cover return | Lines to yPercent 110, fades to 0, cover flies back | Lines 500ms with 12ms reverse stagger, fades 350ms, cover fade fallback 500ms | power3.in, power2.out | Restores hero state | GSAP; free alternative is WAAPI | Instant close | JS literal, untriggered in capture |
| 16 | Hover on fine pointer | Overlay website link children, opacity | Dim to full opacity | 350ms | ease | None | Plain CSS; no library needed | Instant | CSS measured |
| 17 | Hover and focus | Buttons, cards, inputs, border and background | Resting quarter-white border to brighter state | 220ms, compact variant 100ms | ease | None | Plain CSS | Instant | CSS measured |
| 18 | Hover | Link underline and inline link span, colour | Inherited colour to accent or white | 300ms underline, 200ms span | ease | None | Plain CSS | Instant | CSS measured |
| 19 | Cross-page navigation | View transition root, transform and filter | Old page to translateY minus 25 percent and brightness 0.35, new page from translateY 100 percent | 1200ms both | cubic-bezier(0.65, 0.05, 0, 1) | Navigation only | Native view transitions; free alternative is a fade | Disabled under reduced motion | CSS measured, untriggered in capture |
| 20 | Smooth scrolling in overlay | Scroll position interpolation | Native scroll smoothed with lerp 0.1, variant 0.085 | Continuous | Linear interpolation | Overlay and stub pages only | Lenis; free alternative is native scrolling | Native scrolling | JS literal |
| 21 | Loading indicator | Spinner rotation | rotate 0 to 360 degrees | 800ms linear infinite | linear | None | CSS keyframes | Static mark, removed quickly | CSS measured, excluded from genuine count as a loader artefact |

Default component timing token: seven hundred and thirty-five milliseconds with cubic-bezier(0.65, 0.05, 0, 1) where a component does not state its own duration. A height-expansion variant for masked blocks animates height from zero to measured height over one thousand milliseconds with cubic-bezier(0.16, 1, 0.3, 1) and fill both, then cleans up inline styles on finish.

## Responsive

Breakpoints measured in the stylesheet family: four hundred and seventy-nine pixels, six hundred and sixty-seven pixels, seven hundred and sixty-seven pixels, nine hundred and ninety-one pixels, twelve hundred and eighty pixels, fourteen hundred and forty pixels, and nineteen hundred and twenty pixels. The hero metadata grid hides on mobile through a dedicated mobile class rather than a pure width query, so test both narrow width and touch capability. At three hundred and ninety by eight hundred and forty-four, rendered capture showed the heading at fifty-eight point eight pixels, no horizontal overflow, and a body height equal to the viewport height, confirming the single-screen model on phones.

Below seven hundred and sixty-seven pixels, stack the statement above the footer row, enlarge tap targets to at least forty-four pixels, move previous and next controls to the bottom corners, and keep the wordmark within the viewport with fluid type. Below four hundred and seventy-nine pixels, reduce metadata to name and sector only, hide service tags, and allow the footer legal links to wrap to a second line. On wide screens above fourteen hundred and forty pixels, increase stage padding rather than stretching type beyond its clamp maximums. Landscape phones with short height must shrink the statement and hide the hairline metadata so controls never overlap.

## What does not exist

There is no long scrolling homepage, no hero video, no autoplay media, no pricing, no team grid with photographs, no client logo wall, no testimonial carousel, no newsletter form, no blog index, no search, no account system, no checkout, and no map. There is no light theme toggle. There are no social icons in the footer. The brief-form components exist only as a secondary panel pattern, not as a visible homepage section. Any build that adds these elements has drifted from the specification.

## Build

Structure the build as one page with a small component system: boot controller, header with rolling links, hero stage with carousel state, metadata grid, statement, footer row, and project overlay dialog. Keep project data in a single array of four fictional cases with name, sector, services, narrative paragraphs, and placeholder labels. Render metadata windows from the same data so names, services, and index can never disagree.

Implement the carousel as a progress value between project indices. Wheel events add delta scaled to progress, drag adds pointer movement, arrow keys step to the nearest index, and a settle animation eases progress to the nearest whole index with a smoothstep landing. The percentage readout shows rounded progress within the current turn. Cover rendering may use WebGL textures generated from placeholder gradients, or stacked placeholder boxes with transform, scale, brightness, and clip-path driven by the same progress value. Either implementation must expose the same states to assistive technology: a listbox or tablist pattern for project selection with aria-selected, and a polite live region announcing the active project name after settling.

Implement split text by wrapping lines or letters in masked spans generated at runtime, preserving the original text for screen readers with aria-label on the container and aria-hidden on the decorative spans. Recompute line splits on resize with a debounce, and never leave text invisible if splitting fails.

The overlay is a dialog element or a div with role dialog and aria-modal true. Opening stores the triggering element, moves focus to the close button, traps tab within the overlay, and closing returns focus to the trigger. Escape closes. Clicking the backdrop outside the content column closes. Body scroll locks while open, with an iOS-safe fixed-body technique where needed.

Use one grotesque font stack with system fallbacks and font-display swap. Do not load external images. Placeholder gradients may use the measured palette plus one muted hue per project, clearly labelled as placeholders. All animation code must check reduced-motion preference at runtime and respond to changes without reload.

## Verify

Verify at nineteen hundred and twenty by one thousand and at three hundred and ninety by eight hundred and forty-four. Confirm no horizontal overflow, heading size near fifty-eight point eight pixels on the mobile viewport, hero height equal to viewport height, and metadata grid hidden on mobile while present on desktop.

Verify motion with browser animation inspection: metadata name spans must show opacity transitions of three hundred milliseconds with the default ease when hovered or when the project changes. Confirm boot letters, hairline, and metadata fields reach final states even with slow fonts, and confirm content is visible with scripts disabled and with reduced motion enabled.

Verify interaction: wheel, drag, arrow keys, name-row click, cover click, overlay open and close, Escape, backdrop click, focus trap, focus return, copy-email confirmation, and legal links staying in page. Verify contrast of white and secondary text over every placeholder gradient, and verify the accent is never the only indicator of state.

Verify content hygiene: search the finished page for real company names, real domains other than the reserved example domain, currency symbols or codes, phone-number patterns, and any non-English copy. Confirm every image region is a labelled placeholder, every project and person is fictional, and the contact address uses the example domain without a trailing full stop glued to it.

Final honesty check: if any motion row could not be triggered during verification, record it as untriggered with the reason, rather than claiming it was observed. Loader and consent artefacts never count as genuine design motion.
