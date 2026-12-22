---
title: Hollis & Wren
sourceUrl: https://christopherdoyle.co/
siteType: Agency & Studio
author: tole
tags: brand identity, minimal, slideshow, portfolio, monochrome
---

# Hollis & Wren

## Role

You are a front-end developer and interaction designer rebuilding a single-page studio homepage as a faithful, self-contained replica. The fictional studio is Hollis & Wren, an independent brand-identity practice. Every name, address, project, and line of copy in this specification is invented; build exactly what is described here and nothing that resembles a real company.

## Goal

Recreate the restraint of the reference: a near-empty white page, tiny grotesque text set on a strict multi-column grid, one short paragraph of positioning copy on the left, and a large, rapidly flipping stack of project images on the right. The page should feel quiet, confident, and almost editorial — the motion is slow and soft everywhere except the image stack, which flickers through work like a flip-book. A visitor should understand within seconds that this is a small senior team that makes identities, and should be able to reach the project index, the profile page, or the studio inbox without hunting.

## Rules

- One homepage only. The Projects and Profile destinations exist as navigation labels and placeholder routes; do not invent full sub-pages beyond simple placeholder panels that reuse the same header, footer, and route-transition behaviour.
- No cookie banner, consent bar, newsletter modal, chat widget, or pop-up of any kind.
- No gradients, shadows, rounded cards, pills, badges, or decorative shapes. Corners are square everywhere; the measured corner radius is zero.
- Only two measured colours are used as hex values (see §1). Everything else is a translucent tint of the near-black or of white, expressed in words or rgba derived from those two colours.
- Type is described by character only. Do not load or name any proprietary typeface; use a neutral grotesque system stack for text and a condensed grotesque stack for the oversized display moments.
- All media are labelled placeholder boxes with the aspect ratios and subject descriptions given below. Do not hotlink real photography, logos, or client work.
- Contact links use `.example` addresses only, for example `hello@holliswren.example`. Social links point to `https://social.example/holliswren` style placeholders.
- Motion timings in §8A are measured values. Use them as written; do not substitute generic 300 ms ease defaults where a measured value is given, and do not add extra animation that is not listed.
- Respect `prefers-reduced-motion`: stop the image flipping on a single still frame and replace entrance movement with plain fades.

# Replica Specification

## §1 Palette and type

Palette (measured, homepage only): the entire interface is built from two hex values — paper white `#fff` for the background and reversed text, and near-black `#191919` for text, the reversed background, and icon fills. Secondary text is the near-black at roughly one-third opacity; hairline and hover-tint surfaces are the near-black at roughly eight percent and fifteen percent opacity; text over dark or photographic areas may use white at roughly one-third opacity for de-emphasised lines. There is no accent colour anywhere in the chrome. All colour in the page comes from the project imagery itself, so the placeholder boxes should carry muted, varied photographic tones (stone, clay, slate, sage, ochre, ink blue) while the surrounding interface stays strictly monochrome.

Type character: two grotesque voices. The working voice is a neutral, even-coloured grotesque in regular and medium weights, sentence case, letter-spacing effectively zero, used for navigation, the introduction paragraph, contact blocks, and footer text. The display voice is a condensed grotesque semibold, always uppercase, tightly leaded, reserved for the giant email link in the footer and any oversized menu or placeholder-route headings. Nothing is italic, nothing is serif, and there are no display flourishes — hierarchy comes from size and position alone.

Type scale (measured, root-relative): four steps named small, body, medium, and large. In the default desktop range, small and body are both about 0.72rem, medium is 0.875rem, and large is fluid, clamping between about 5.06rem and 9rem. On very wide screens (1800 px and up) the scale steps up: small 0.875rem, body 1rem, medium about 1.44rem, large 9rem. In portrait tablet range small and body drop to about 0.69rem, medium stays 0.875rem, and large is about 5.06rem. On phones small and body are about 0.69rem, medium is fluid between 0.875rem and 1rem, and large is 4rem. Line heights: small and body 1.28, medium 1.21, large a very tight 0.72. The introduction paragraph uses the medium step; navigation and contact labels use body/small; the footer uses small throughout.

Grid and spacing: the page is a 16-column grid on desktop, 10 columns in portrait tablet range, and 8 columns on phones, with a 15 px gutter (10 px on phones) used for both column gaps and page padding. The header height token is 84 px by default, 121 px on very wide screens, 76 px in portrait tablet range, 82 px in an intermediate range, and 60 px on phones. Content begins far down the page: the top offset is the header height plus 40vh on desktop, header height plus 180 px in portrait tablet range, and header height plus 120 px on phones. This large empty headroom is a defining feature — do not fill it.

Breakpoints (measured): 1800 px minimum for the stepped-up type scale; 1470 px and 1380 px maximum for intermediate layout adjustments; 1380 px maximum in portrait orientation for the 10-column grid; 812 px maximum for the phone layout, the mobile menu, and the simplified route transition. Hover styles apply only on devices that report hover capability.

## §2 Preloader and entrance

On first load a plain white overlay covers the viewport. A thin near-black progress bar grows horizontally across it by translating from fully off-canvas left to its resting position over 750 ms with a strong ease-in curve; the bar assembly then slides out to the right over 1000 ms with the same ease-in character, and the whole overlay fades to transparent over 1000 ms after a 500 ms delay with an ease-in-out curve, then is removed from display. As the overlay clears, the header items fade in over 800 ms with the house easing `cubic-bezier(.45, 0, .15, 1)`, staggered across a total spread of 400 ms after a 250 ms delay. Simultaneously the main content blocks (introduction column, footer columns, giant email link) rise 30 px into place while fading in, each over 800 ms with the same house easing, staggered by 200 ms per block, overlapping the tail of the overlay fade. The resting state before the entrance runs is: content blocks offset 30 px down at zero opacity, header items at zero opacity. If scripting fails, the page must still be readable — never leave content permanently invisible. The preloader runs once per full page load, not on in-site route changes.

## §3 Header and navigation

The header is fixed to the top, transparent, with no border, blur, or background fill, padded by the page gutter. On the left sits the wordmark as plain text, "HW&CO." in the medium grotesque, linking home. On the right, two text links — "Projects" and "Profile" — set in the body step with generous spacing between them. Link colour transitions over 700 ms with the house easing; on hover-capable devices the resting near-black softens toward the one-third tint, and the current route's link is distinguished only by staying at full strength. There is no underline, button chrome, or active pill.

The header hides while scrolling down and returns while scrolling up: once the page is scrolled more than about 200 px from the top, scrolling down translates the header up by 140 percent of its own height over 750 ms with an exponential ease-in-out; scrolling up, or returning to within 50 px of the top, plays the same tween back to rest. The header must never cover content in a way that traps clicks when hidden — pointer events follow the visible state.

On phones (812 px and below) the two text links are replaced by a single "Menu" label at the right of the bar; the wordmark remains on the left. Tapping Menu opens the full-screen panel described in §4 and swaps the label to "Close".

## §4 Mobile menu panel

The mobile menu is a fixed, full-viewport white panel (100dvh tall) that fades in over 800 ms with the house easing while the page behind it is scroll-locked. Inside, content is a vertical flex column padded by the gutter, starting below the header height and ending with extra bottom padding, spaced so the navigation sits at the top and a footer block sits at the bottom. The navigation list — "Projects" then "Profile" — is set large in the condensed uppercase display voice; each item fades in while rising 20 px, over 800 ms with the house easing, staggered by 200 ms, beginning slightly before the panel fade completes. The panel's footer block (copyright line, email and social links, studio address, acknowledgement and inclusion statements, mirroring §7) fades in over 300 ms with a gentle ease-out. Closing reverses the panel fade over 800 ms and restores scrolling; the list items reset to their offset, transparent state so the next opening replays cleanly. The panel contains no search field, no imagery, and no additional links beyond the two destinations and the contact block.

## §5 Introduction and contact column

Below the large top offset, the homepage grid holds two regions. The left region spans 6 of 16 columns on desktop (7 of 10 in portrait tablet range, all 8 on phones, stacked above the imagery). It contains one paragraph of positioning copy in the medium type step, sentence case, with a right margin of one gutter on desktop widening to four gutters in the portrait range and two on phones, and a slight negative top margin so its cap height aligns with the top of the image stack. The fictional copy reads: "We are an independent, internationally recognised team of strategic, idea-led creatives specialising in brand identity, creative direction, and digital design. We collaborate with leading clients and creatives across many fields to help transform companies, products, and brands." Keep it to roughly that length — three to four lines on desktop — with no heading above it, no eyebrow label, and no call-to-action button beneath it.

Under the paragraph, separated by generous white space, sit three small contact items stacked vertically, each a tiny label over its value in the small/body steps: "Email" over `hello@holliswren.example` as a mail link; "Address" over three lines, "Suite 12 / 48 Lantern Street", "Northbridge Quarter", "Port Ellery 2040"; and "Social" over two stacked links, "Instagram" and "LinkedIn", pointing at `.example` placeholder URLs. Labels and values share the same size and weight; hierarchy is only line order. Hovering any of these links softens its colour over 700 ms with the house easing. There are no icons next to any of them.

## §6 Project image slideshow

The right region spans 10 of 16 columns on desktop (9 of 10 in portrait tablet range, all 8 on phones below the text column) and holds a single autoplaying image stack. Fourteen project images are layered in the same box: the first is in normal flow and defines the box height, the remaining thirteen are absolutely positioned over it at zero opacity, and exactly one image at a time carries the active state at full opacity with the highest stacking order. The box is full column width with square corners and no border, caption, counter, arrows, dots, or progress indicator. Each image is a labelled placeholder box in a landscape ratio (roughly 3:2) describing a fictional identity project — for example "Placeholder: packaging system for a fictional coffee roaster, warm clay tones", "Placeholder: wayfinding graphics for a fictional theatre, ink on cream", "Placeholder: editorial spreads for a fictional architecture practice", "Placeholder: wordmark suite for a fictional skincare label", and ten further invented projects across hospitality, culture, retail, technology, and publishing. Every image is wrapped in a link to that project's placeholder route, so the whole stack is one large click target whose destination changes with the visible frame.

The stack advances automatically on a fast interval — measured default 150 ms between frames — so the effect is a flickering flip-book of work rather than a calm carousel; there is no crossfade, each frame simply replaces the last. Hovering the stack with a mouse pauses the advance on the current frame; moving the pointer away resumes it. The advance only starts once the preloader entrance has finished and no route transition is running. On touch devices there is no hover pause, so the flipping continues; tapping follows the current frame's link. Provide a reduced-motion fallback that holds a single frame, and pause flipping while the tab is hidden. Because the interval is fast, placeholder labels must be short and the frames should differ strongly in tone so the flip reads clearly.

## §7 Footer

The footer begins after a long stretch of white space: top padding of 250 px on desktop (300 px on very wide screens, 100 px in portrait and phone ranges) and bottom padding of 75 px (150 px very wide, 50 px smaller ranges), with horizontal padding of one gutter. Its first row is a grid matching the page columns (16 / 10 / 8) holding five small-text columns in the one-third tint: column one, spanning 6 columns on desktop, is the line "Hollis & Wren. © All Rights Reserved"; column two holds "Email", "Instagram", and "LinkedIn" as stacked links; column three holds the three-line studio address; column four, spanning 3 columns, holds a land acknowledgement in the studio's own fictional words, along the lines of acknowledging the original custodians of the land the studio works on and paying respect to elders past, present, and emerging; column five, spanning 3 columns, holds a short inclusion statement saying the studio is proudly and intentionally inclusive and supports its local creative community. In portrait range the spans compress (3 / 2 / 2 / 2 / 2 across 10 columns); on phones the five blocks stack full-width in order, each spanning 7 of 8 columns, with the copyright first. Footer links are tint-coloured at rest and deepen to full near-black on hover over 300 ms with the house easing. Paragraphs have no extra margins and use balanced text wrapping.

Below the columns, padded by one gutter with no top padding, is the giant email link: the address `hello@holliswren.example` rendered as one enormous line of condensed uppercase display type (or an inline SVG wordmark of the same text) stretching the full content width, filled near-black, acting as a single mail link with square corners and no underline. On hover its fill lightens to the eight-percent tint over 300 ms with the house easing — a surprisingly pale hover state that is part of the design. It is the largest typographic element on the page and the final element; nothing follows it.

## §8 Route transitions

Moving between Home, Projects, and Profile (placeholder panels are acceptable for the latter two) uses a choreographed transition rather than a hard cut. On leave, on screens wider than 812 px, the content blocks marked for movement sink 30 px while fading out over 800 ms with the house easing, staggered by 200 ms; a full-screen white overlay then fades in over 800 ms with the same easing, overlapping the block exit by 600 ms. On phones the block exit is skipped and only the overlay fades. On enter, the overlay fades out over 800 ms with the house easing and is removed from display, while on wider screens the new page's blocks rise from 30 px below at zero opacity to rest over 800 ms, staggered by 200 ms, overlapping the overlay fade by 600 ms. Scroll position resets to the top for new pages. The header and footer chrome persist through the transition; only the page content and overlay animate.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| First load | Preloader bar | Translate X from -100% to 0 | 750 ms | strong ease-in (power4.in character) | measured script literal |
| First load, after bar | Preloader loader assembly | Translate X to +100%, then mark entrance finished | 1000 ms | strong ease-in | measured script literal |
| First load | Preloader overlay | Opacity to 0 after 500 ms delay, then display none | 1000 ms | ease-in-out (power2.inOut character) | measured script literal |
| Entrance | Header items | Opacity 0 to 1, 250 ms delay, 400 ms total stagger spread | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Entrance | Content blocks | Rise 30 px, opacity 0 to 1, stagger 200 ms | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Scroll down past ~200 px | Header | Translate Y to -140% of own height | 750 ms | exponential ease-in-out | measured script literal |
| Scroll up / near top | Header | Translate Y back to 0 | 750 ms | exponential ease-in-out | measured script literal |
| Tap Menu (phone) | Menu panel | Opacity 0 to 1, display block, scroll-lock page | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Tap Menu (phone) | Menu nav items | Rise 20 px, opacity 0 to 1, stagger 200 ms | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Tap Menu (phone) | Menu footer block | Opacity 0 to 1 | 300 ms | gentle ease-out (power2.out character) | measured script literal |
| Tap Close (phone) | Menu panel | Opacity 1 to 0, then display none | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Autoplay after entrance | Slideshow frame | Active frame swaps, no crossfade, 150 ms interval | not recorded (instant swap) | none | measured script literal |
| Hover slideshow | Slideshow | Advance pauses; resumes on pointer leave | not recorded | none | measured script behaviour |
| Hover text link | Nav / contact links | Colour softens toward tint | 700 ms | cubic-bezier(.45, 0, .15, 1) | measured stylesheet |
| Hover footer link | Footer links | Colour deepens from tint to full | 300 ms | cubic-bezier(.45, 0, .15, 1) | measured stylesheet |
| Hover giant email | Email display link | Fill lightens to faint tint | 300 ms | cubic-bezier(.45, 0, .15, 1) | measured stylesheet |
| Route leave (wide) | Content blocks | Sink 30 px, opacity to 0, stagger 200 ms | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Route leave | White overlay | Opacity to 1, overlaps exit by 600 ms | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Route enter | White overlay | Opacity to 0, then display none | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Route enter (wide) | Content blocks | Rise 30 px, opacity to 1, stagger 200 ms, overlaps overlay by 600 ms | 800 ms | cubic-bezier(.45, 0, .15, 1) | measured script literal |
| Scroll into view | Footer columns on non-home pages | Fade-in with 400 ms stagger | not recorded | not recorded | measured script behaviour |

Rendered capture reconciliation: in a real browser at desktop size, hover passes produced repeated 300 ms colour transitions on text links and 300 ms fill transitions on the giant email link's letterforms, both with the house easing above, confirming the stylesheet values; at phone size, tapping Menu produced 800 ms opacity transitions on the Menu and Close labels with the same easing. The script-driven entrance, header hide/show, menu panel, and route tweens did not appear as stylesheet transitions in the rendered capture, so their values above rest on the measured script literals; the slideshow frame swap likewise produces no transition event, consistent with an instant swap on its interval.

No CSS keyframe animations exist in the measured stylesheet; all movement is transitions and script-driven tweens. A background-colour transition of 5000 s ease-in-out also appears in the stylesheet as an autofill-suppression trick on form fields — it is not visible motion and must not be reproduced as an effect. Any animation not listed above was not observed and is not recorded; do not invent additional timings.

## Responsive

Desktop above 1380 px: 16-column grid, text column 6 wide, slideshow 10 wide, header text links visible, top offset header height plus 40vh, footer five columns across. Very wide at 1800 px and up: type scale steps up, header height 121 px, footer padding grows to 300 px top and 150 px bottom. Portrait tablet at 1380 px and below: 10-column grid, text 7 wide, slideshow 9 wide, top offset header height plus 180 px, footer spans compress, introduction right margin widens. Phone at 812 px and below: 8-column grid with 10 px gutter, single stacked column — introduction, then contact items, then slideshow full width — header collapses to wordmark plus Menu label opening the full-screen panel, top offset header height plus 120 px, footer blocks stack, route transition drops the block movement and keeps only the overlay fade. Slideshow imagery is served responsively (full viewport width on phones, half viewport width above), always landscape, always square-cornered. Honest limits: intermediate widths between the named breakpoints, landscape-phone behaviour, and the exact placeholder-route layouts were not separately verified; interpolate using the grid and tokens above rather than inventing new breakpoints.

## What does not exist

There is no hero headline, no sub-headline, and no call-to-action button anywhere on the homepage. There is no project grid, project titles, client list, services list, awards row, testimonial, team photo, or statistics band on this page — the work appears only as the flipping image stack. There are no cards, borders, dividers, shadows, gradients, icons, logos beyond the text wordmark, search, language switcher, theme toggle, cookie banner, newsletter form, or contact form on the homepage. The slideshow has no controls, captions, counter, or progress bar. The footer has no sitemap columns beyond the five described blocks and no back-to-top button. If an element is not described in this specification, it does not exist; leave the white space empty.

## Build

Build a single self-contained page (plus placeholder routes for Projects, Profile, and individual project links that reuse the chrome and transition) with semantic landmarks: header/nav, main, footer. Implement the grid with CSS grid using the column counts, spans, gutter, and header-height tokens from §1, switching at 1800, 1380 (including portrait), and 812 px. Implement the preloader, entrance, header hide/show, mobile menu, slideshow interval with hover pause, and route transitions with a small script using the exact durations, delays, staggers, offsets, and the house easing from §8A; a tween library or hand-rolled requestAnimationFrame code are both acceptable, but the measured values are not negotiable. Slideshow frames are stacked absolutely with only the active frame opaque and on top; advance on a 150 ms interval after the entrance completes, pause on pointer enter, resume on leave, pause when the tab is hidden, and hold one frame under reduced motion. Placeholder media are labelled boxes with the described subjects and tones, each wrapped in its project link. All links use `.example` destinations. Ensure content is visible if scripts fail, the menu is keyboard operable with visible focus, the giant email link has an accessible name, and the flipping stack does not trap keyboard focus — only the active frame's link is tabbable.

## Verify

Check at 1440×900: white page, transparent header with wordmark left and two links right, content starting roughly 40vh below the header, introduction paragraph left in medium grotesque, fourteen-frame stack flipping on the right at a fast interval, pausing on hover. Check the entrance once from a cold load: bar grows, slides out, overlay fades, header and blocks stagger in over 800 ms. Scroll down and confirm the header slides away over 750 ms and returns on scroll up. Hover nav, contact, and footer links and the giant email, confirming the 700 ms and 300 ms colour/fill transitions and the pale email hover. Follow Projects and back, confirming blocks sink and rise 30 px with the white overlay crossfading over 800 ms. Check at 390×844: single column, Menu label opens the full-screen panel with staggered large nav items and the contact footer block, Close reverses it, slideshow full width below the contact items, footer stacked with the giant email last. Confirm only the two measured hex values appear in the stylesheet, corners are square, no banner or extra section exists, and reduced-motion holds a still frame with fade-only entrances.
