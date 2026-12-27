---
title: Vespera Interiors
sourceUrl: https://bunsa.studio
siteType: Real Estate & Architecture
author: tole
tags: interior-design, portfolio, slideshow, architecture, minimal
---

# Vespera Interiors

## Role

You are a front-end developer and interaction designer rebuilding a single-page portfolio site for a fictional interior-architecture studio. You work from this specification only. Every colour, size, and timing below was measured from the reference homepage's own markup, inline styles, linked stylesheets, and scripts, or observed in a rendered capture of that homepage. Where a value could not be measured it is explicitly marked "not recorded" — never invent a duration, easing, colour, or typeface to fill a gap, and never present a guessed default as measured fact.

The reference is unusually spare: there is almost no body copy on the homepage at all. The page is a full-viewport image slideshow, then a vertical stack of eleven very large project images each carrying one huge white title, then a one-line footer. Navigation hides behind a single small blue dot. Reproduce that restraint exactly; do not add hero headlines, intro paragraphs, service lists, testimonials, pricing, forms, or calls to action that this specification does not describe.

## Goal

Produce one long, quiet, image-led page for "Vespera Interiors", an invented studio specialising in custom interior architecture, interior design, furniture design, and the curation of decorative objects for private houses. A visitor should understand the studio entirely through scale and sequence: a silent full-screen slideshow of rooms, a fixed blue dot that blooms into a menu button, a wordmark at the top right, eleven full-width project photographs with oversized titles laid over them, and a small blue footer line. The feeling is gallery-like and confident — warm off-white page ground, one saturated cobalt blue used for every piece of interface chrome, square-cornered imagery, and bold neutral grotesque type at only two sizes.

## Rules

- Fictionalise everything: the studio name above, every project name, place, person, and line of copy in this specification is invented. Never use any real studio, designer, project, city, domain, or social-account name anywhere in the build, in visible copy, alt text, metadata, or code comments.
- All imagery is a labelled placeholder box: a flat coloured block with a caption naming what belongs there, for example "Placeholder: sunlit garden-room interior, arched openings, pale stone floor". No external image URLs, no stock photography, no real logos, no embedded maps, and no third-party widgets.
- Contact details, if shown at all, use `.example` addresses only, for example `studio@vespera.example`. The homepage itself shows no email address, phone number, or street address — do not add any.
- Do not replicate any cookie or consent banner, award ribbon, chat widget, newsletter pop-up, or analytics prompt.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" may receive a sensible implementation default, but that default must not be described anywhere as measured.
- Respect `prefers-reduced-motion`: the hero slideshow holds on its first frame instead of auto-advancing, the preloader mark is static, and menu and image fades become instant or near-instant.
- The menu dot, the wordmark, and every project tile must be fully keyboard operable, with a visible focus state that does not rely on colour alone; the reference suppresses outlines, so add an accessible focus ring in the cobalt blue as an improvement, clearly your own addition.
- Keep the page to one route. Project tiles, Studio, Press, and Contact are links whose destinations are out of scope; point them at `#` fragments or `.example` placeholders rather than building extra pages.

# Replica Specification

## §1 Palette and type

Measured palette — only these values were measured on the homepage; do not add others, and do not introduce gradients:

- Warm paper — `#FCFAF7` (page background, main background, preloader ground, image-loading ground, and the "Menu" word inside the expanded dot)
- Cobalt — `#0B0BCA` (header text and dot, menu panel background, footer text, active pagination bullet, and the browser theme colour)
- Pale stone — `#F5F2ED` (the flat ground shown behind each image while it loads)
- White — `#FFFFFF` (project titles over photography, menu link text)
- Black — `#000000` (base text colour on the paper ground, and the translucent black wash laid over project images at 5%, 10%, or 15% opacity depending on the tile)
- Placeholder grey — `#A1A1AA` (form placeholder text colour in the global styles; no form is visible on the homepage, so this colour may legitimately never appear in the build)

That is the whole system: warm paper, one electric cobalt, white, black. There are no secondary accent colours, no tinted panels, no borders drawn in a neutral grey, and no drop shadows in the measured homepage styles. If a placeholder image box needs a fill before its caption, use the pale stone ground so the loading state and the placeholder state read as the same surface.

Type character, described rather than named: a single neutral neo-grotesque sans-serif in the Swiss tradition — even stroke weight, closed apertures, a plain double-storey "a", tabular-feeling numerals — used for absolutely everything, with a system sans-serif fallback stack. Only two weights are loaded: regular (400) for body and footer text, and bold (700) for the large titles and menu links. There is no serif, no display face, no italic, no monospace in visible use, no letter-spacing adjustment anywhere in the measured styles, and no uppercase transformation; titles are set in ordinary title case exactly as written.

Measured type scale, on a root font size of 10px so that 1rem equals 10px:

- Body and footer text: 2rem (20px), line-height 1.3, regular weight, antialiased.
- Large title (project titles and menu links): 4rem (40px) with line-height 1.2 below 768px; 6rem (60px) with line-height 1.1 at 768px and above; bold weight in both cases.
- Paragraph rhythm in the global styles is 3rem (30px) above and below, although the homepage renders no paragraph copy; keep the rule for any caption text you add inside placeholder boxes.
- No smaller caption, label, eyebrow, or button size is measured on the homepage. The word "Menu" inside the expanded dot is rendered by scaling the dot itself (see §3), not by setting a separate font size; its effective size is therefore not recorded as a type step.

Shape language: everything is square-cornered. The only border radius measured on the homepage is 50%, used for the menu dot and the pagination bullets. Images, the menu panel, and placeholder boxes have no rounding, no border, and no shadow. Layout is built on a twelve-column grid with a 1.8rem (18px) column gap at 768px and above, collapsing to a single column below that; the grid container is full width, and horizontal page padding does the work of margins (see §2 and §5).

## §2 Page frame and fixed header

The page is a vertical flex column: fixed header, main content that grows to fill, footer, then the menu panel and preloader as fixed overlays. Horizontal overflow is hidden on the root container. The main ground is warm paper `#FCFAF7` and base text is black, although almost no black text is ever visible because the interface chrome is cobalt and the titles are white on photography.

The header is fixed to the top of the viewport, full width, above everything except the preloader (z-index 9000), with 4rem (40px) of padding above and below its contents and cobalt text. The header bar itself is transparent and ignores pointer events; only its two controls accept clicks, so the slideshow and project images remain interactive underneath it. Its background colour is transitioned (see §8A) even though it rests transparent on the homepage — keep the transition so a scrolled state could tint the bar without a jump, but do not invent a scrolled background colour, since none is measured.

Inside the header, a full-width container aligns its contents to the right. Two elements live there:

- At the left, the menu dot button described in §3, positioned absolutely so it does not disturb the right-aligned flow.
- At the right, the studio wordmark as a single inline SVG-style logotype, wrapped in a link back to the top of the page. The wordmark is drawn, not typed: reproduce it as a simple vector wordmark reading "Vespera" in bold grotesque letterforms, coloured cobalt, with the accessible name "Vespera Interiors — home". Its exact drawn dimensions are not recorded; size it modestly, roughly the height of the 20px body text scaled up a little, and never let it wrap or shrink. Do not add a tagline, a location line, or secondary navigation beside it.

Horizontal padding for the header and footer is 2rem (20px) on small screens and 4rem (40px) at 768px and above. The work section uses wider padding — 2rem (20px), then 6rem (60px) at 768px, then 10rem (100px) at 1024px — so project images sit inside a generous paper margin while the hero slideshow bleeds to every edge. Keep that contrast: full-bleed hero, inset work.

## §3 The menu dot

The signature control of the site is a small solid cobalt circle, 1.8rem (18px) in diameter, fully rounded, sitting at the top left inside the header padding. It has no visible label at rest, no border, and no icon. Its button wrapper is offset slightly up and left (by 0.5rem, 5px) with 0.5rem of padding, giving a comfortable hit area around the small visual dot, and the dot's background colour transitions when the interface state changes (see §8A).

On devices with a fine pointer and hover, hovering the dot makes the whole button scale up to four times its size, so the 18px circle blooms to roughly 72px, while its padding collapses and a matching margin takes its place so the layout does not shift. Inside the bloomed circle, the word "Menu" appears in warm paper colour, centred, counter-scaled to a quarter size so the text itself stays at a readable, constant size while the circle grows around it. The word fades in slightly after the bloom begins, and fades out faster when the pointer leaves. All four timings — bloom, word fade-in with its delay, word fade-out, and the padding/margin swap — are measured and listed in §8A; reproduce them as a set, because the slight lag of the word behind the circle is the character of the interaction.

On touch devices there is no hover bloom: the dot simply rests at 18px and a tap opens the menu. Because the resting dot carries no text, give the button an accessible label such as "Open menu", and switch it to "Close menu" while the panel is open. When the menu is open the dot remains visible above the panel so it can close it again; the exact open-state colour of the dot is not recorded, so keep it cobalt on the cobalt panel only if you also add a paper-coloured ring or the word "Menu" state to keep it findable — and note that choice as your own, not measured.

## §4 Menu panel

Activating the dot opens a fixed navigation panel anchored to the top left. It is solid cobalt `#0B0BCA` with white bold text at the large title size (40px, rising to 60px at 768px and above). On small screens it spans the full width, with 4rem (40px) of horizontal padding, and its links begin well down the screen — 16.8rem (168px) of top padding and 8rem (80px) at the bottom. At 768px and above it becomes a tall panel 75% of the viewport wide and full height, with links vertically centred and no extra top padding; at 1024px and above it narrows to 50% of the viewport width. It sits below the header (z-index 8000 against the header's 9000), so the dot and wordmark stay on top of it. The rest of the page remains visible to the right of the panel on desktop; there is no darkened scrim over the uncovered area in the measured styles, so do not add one.

The panel contains exactly four links, stacked in a single column: "Work", "Studio", "Press", and "Contact". The row gap between them is 1.3rem (13px) on small screens and 4.8rem (48px) at 768px and above. "Work" scrolls to the project stack on this same page (see §8A for the measured scroll behaviour); the other three point at placeholder destinations. The link for the current page rests at 50% opacity to mark it as current, while the others rest fully opaque. On hover, a menu link eases to 70% opacity — a dimming hover, not a brightening one — with the measured timing in §8A. There are no sub-menus, no descriptions, no contact block, no social icons, and no footer inside the panel.

Opening and closing the panel is an opacity fade paired with a visibility toggle: as rendered it fades over 300ms with cubic-bezier(0.39, 0.575, 0.565, 1) (see §8A), becoming visible as it opens and being removed from visibility once closed, so it never blocks clicks while invisible. The panel does not slide, scale, or clip in the measured styles; resist adding a slide, however tempting, because the stillness of the fade against the blooming dot is the design. Pressing Escape should close the panel and return focus to the dot, and focus should be trapped among the dot and the four links while it is open; those behaviours are accessibility requirements of this build, not measured behaviours.

## §5 Hero slideshow

The hero occupies the full viewport: 100% wide, 100vh tall, overflow hidden, with a bottom margin of 10rem (100px) that grows to 20rem (200px) at 1024px and above. There is no headline, no subheading, no scroll cue, no caption, and no button over it. The only things on screen are the room photograph, the cobalt dot at top left, and the cobalt wordmark at top right. That emptiness is the statement; do not fill it.

Desktop presentation (768px and above): eight full-bleed interior photographs are stacked absolutely on top of one another, each filling the hero, in a fixed order with descending stacking levels so the first frame starts on top. The slideshow cross-fades between frames automatically: the incoming frame fades in over the measured 500ms ease-in-out while the outgoing frame is beneath it, advancing on a five-second interval measured from the page data, and looping back to the first frame after the eighth. There are no arrows, no thumbnails, no progress bar, and no pause control on desktop. Frames are landscape interiors — living rooms, a kitchen, a study, a dining room — each a labelled placeholder box in this build, captioned in the spirit of "Placeholder: pale living room with arched openings and a low linen sofa", "Placeholder: townhouse living room, plaster walls, sculptural stair", "Placeholder: garden room with full-height glazing", "Placeholder: marble kitchen with fluted island", "Placeholder: dining room with long oak table", "Placeholder: second kitchen view, breakfast nook", "Placeholder: quiet study with built-in shelving", and "Placeholder: coastal living room, white oak and boucle". Keep the captions inside the placeholder boxes only; nothing is captioned on the rendered page.

Mobile presentation (below 768px): the stacked cross-fade is replaced by a draggable, looping carousel of nine portrait-cropped frames. It auto-advances on the same five-second interval, continues autoplaying after a manual swipe rather than stopping, and shows a row of pagination bullets: inactive bullets at 30% opacity, the active bullet solid cobalt at full opacity. As rendered, changing frames cross-fades the active slide's opacity over 300ms with an ease curve rather than sliding it sideways (see §8A). Bullet size and exact position are not recorded beyond the carousel's defaults; place them low and centred, small and round, and keep them clear of the header. The portrait frames are taller than wide (roughly 5:7 and 2:3 crops are measured), so placeholder boxes must be portrait on mobile even though the same rooms are landscape on desktop. Swiping, dragging with a mouse, and tapping a bullet should all move the carousel; keyboard arrows should too when the carousel has focus.

While any hero frame is loading, its area shows the pale stone ground `#F5F2ED` with a small centred loading mark (see §7), and the photograph itself fades in from near-invisible to full opacity over the measured image fade in §8A once loaded. In this build the placeholder boxes are the final state, so they should simply appear with that same gentle fade on first paint and then participate in the cross-fade or carousel as frames.

## §6 Work — the project stack

Below the hero, after its large bottom margin, sits the work section. It is pulled up by a negative top margin exactly equal to the hero's bottom margin (10rem, or 20rem at 1024px and above) and given the same amount as top padding, so anchor-scrolling to it lands with breathing room rather than flush against the hero. Its horizontal padding is the wide measure from §2 — 20px, then 60px at 768px, then 100px at 1024px — and it has a bottom margin of 60px, rising to 90px at 768px and 160px at 1024px. There is no section heading, no introduction, and no filter row: the first project image is the heading.

Eleven projects are stacked in a single column, each spanning the full grid width, separated by a row gap of 160px on desktop, 90px below 1024px, and 60px below 768px, where each row also takes a fixed height of 30rem (300px). On desktop each tile keeps a 16:9 frame; the photograph inside fills it completely, cropped to cover, so tiles read as wide cinematic stills. Every tile is one large link to that project's page (a placeholder destination here), and the whole image — not just the title — is the click target.

Over each photograph, centred vertically and laid out on the same twelve-column grid, sits the project title in white bold type at the large title size (40px, or 60px at 768px and above). On desktop the title begins at the second grid column and spans eleven columns, so it is inset from the left edge of the image by roughly one column plus the gap; on mobile it spans the full width with 2rem (20px) side margins inside the tile. The title is plain text: no number, no location, no year, no category, no arrow, and no underline. A translucent black wash lies between photograph and title to keep the white type legible, at a per-tile opacity of 5%, 10%, or 15% chosen for the brightness of that image; the wash appears once the image has loaded. Assign the stronger 15% wash to the brightest placeholder scenes and 5% to the darkest, following the measured pattern rather than using one flat value everywhere.

The eleven invented projects, in order, with their placeholder scenes: "Casa Alba" (arched garden room, pale stone), "Linden Townhouse" (plaster living room, sculptural stair), "Marlow House" (calm sitting room, low boucle sofa), "Coral Bay House" (coastal living room, white oak), "Palmetto House" (study with built-in shelving and a reading chair), "High Meadow Retreat" (timber living room, stone fireplace), "The Garden Rooms" (glazed garden-room space, rattan and linen), "Soundview House" (bright living room facing water), "Halloway House" (panelled library-living room), "Casa Serena" (courtyard house interior, warm minimalism), and "Willow Farmhouse" (farmhouse kitchen and keeping room). These names are invented for this build; keep them, or substitute equally fictional names, but never use a real project or place name.

There is no hover zoom, no title slide, and no overlay deepening measured on the tiles: the image, wash, and title are still, and only the pointer cursor signals the link. Do not add a scale-on-hover effect. Images lazy-load as they approach the viewport, each fading in over the measured image fade once loaded, over the pale stone loading ground with its small centred mark until then. If a tile's image fails, the pale stone ground and the white title must still present a coherent, clickable tile; ensure the title remains legible in that state, for example by keeping the black wash over the stone ground as well.

## §7 Preloader and image loading states

On first load a preloader covers the whole viewport: fixed, full width and height, warm paper ground, above everything including the header (z-index 10000), with a small centred loading mark. The mark is a simple two-part geometric device — two short vertical elements that drift apart and together, one moving 5px right and the other 5px left, each holding still for the first portion of the cycle, travelling, then holding again, alternating direction endlessly on the measured 800ms ease-in-out cycle in §8A. Draw it as two slender cobalt bars or rings; the exact artwork is not recorded beyond that opposed 5px travel, so keep it abstract and small. The preloader fades out over 500ms ease-in-out as rendered once the page is ready, with its visibility removal delayed by the same 500ms, so it cannot intercept clicks once gone. It must never trap the page: if loading stalls, dismiss it anyway after a few seconds, and with reduced motion show it static and dismiss it immediately.

The same small loading mark, on the pale stone ground, centres itself inside each image area while that image loads, fading with the measured loader timing in §8A, and disappears once the photograph has faded in. In this placeholder build, show the mark only briefly on first paint if at all; the placeholder caption is the resting state.

Page transitions between routes also exist in the reference — the outgoing page fades while the incoming one is delayed slightly, on the measured timings in §8A — but since this build is a single page with placeholder destinations, implement only a gentle fade of the main content on first arrival and do not build a routing transition system. The measured values are recorded in §8A for completeness, marked as route-level behaviour.

## §8 Footer

The footer is a single quiet line in cobalt, at body size (20px), with 1rem (10px) of padding above and below and the header's horizontal padding (20px, then 40px at 768px and above). Inside, a flex row holds a copyright group on the left — the © symbol and the current year, set as separate elements with a wide gap after them (3.5rem, 35px, on mobile, opening to 30rem, 300px, at 768px and above, which pushes the links far across the line on desktop) — followed by two text links in a row with a 1rem (10px) gap: "Instagram" and "Site Credit". Both point at placeholder destinations in this build; use a `.example` address for the credit link and a `#` fragment for the social link, never a real account or agency address.

Footer links carry an underline that is present but transparent at rest: 0.1rem (1px) thick, offset 0.4rem (4px) below the text. On hover with a fine pointer, the underline colour fades in to the text colour over the measured hover timing, and fades back out over the slightly faster resting timing in §8A. There is no footer navigation column, no address, no email, no back-to-top button, and no large wordmark in the footer. The page simply ends after this line, on the paper ground.

## §8A Motion Table

Measured rows only. Durations are milliseconds; "trigger" names what starts the motion. Anything not listed here was not measured and is not recorded — in particular, no scroll-reveal animation on the project tiles, no parallax, no hero text animation, and no tile hover effect were measured, so none may be claimed.

| Element / effect | Trigger | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Hero desktop cross-fade between stacked frames | Auto-advance every 5000ms, looping through 8 frames | 500ms | ease-in-out | Opacity only; incoming frame fades in over the frame beneath; no arrows or indicators on desktop |
| Hero mobile carousel auto-advance and frame change | Autoplay every 5000ms, looping through 9 portrait frames; also swipe/drag/bullet | 300ms opacity cross-fade per change | ease | Continues autoplaying after manual swipe; rendered frame change is a fade, not a sideways slide |
| Menu dot bloom | Hover, fine pointer only | 250ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Button scales to 4×; padding collapses to 0 while a 0.5rem margin replaces it, the padding/margin swap delayed by 250ms |
| "Menu" word inside dot, fade in | Hover, fine pointer only | 300ms, after a 150ms delay | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Word is counter-scaled to 0.25 so its size stays constant while the dot grows |
| "Menu" word inside dot, fade out | Pointer leaves the dot | 150ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Faster out than in; no delay |
| Menu dot background colour | Interface state change | 250ms | default (not further specified) | Colour transition only; open-state colour not recorded |
| Menu panel open/close | Dot activated | 300ms as rendered | cubic-bezier(0.39, 0.575, 0.565, 1) | Opacity fade paired with a visibility toggle; no slide or scale |
| Menu link hover | Hover | 250ms | ease-in-out | Opacity to 0.7; current-page link rests at 0.5 opacity |
| Header background colour | Scroll/state change | 250ms | ease-in-out | Bar rests transparent on the homepage; no scrolled colour measured |
| Image fade-in on load | Image finishes loading | 250ms | default (not further specified) | From opacity 0.001 to 1; applies to hero frames and project tiles |
| Image loading ground / mark fade | Image loading state changes | 200ms | ease-out | Pale stone ground with centred mark, fading as the image arrives |
| Preloader fade-out | Page ready | 500ms as rendered | ease-in-out | Full-viewport paper overlay; visibility removal delayed 500ms |
| Preloader mark, two opposed elements | While preloader or image loader is visible | 800ms, infinite, alternating | ease-in-out | One element travels 5px right, the other 5px left; each holds at 0%–15%, travels by 80%, holds to 100% |
| Footer link underline in | Hover, fine pointer only | 350ms | default (not further specified) | Underline colour from transparent to text colour; 1px thick, 4px offset |
| Footer link underline out | Pointer leaves | 200ms | default (not further specified) | Same underline, faster return |
| "Work" menu link scroll | Link activated from the menu | 300ms | not recorded | Animated scroll to the work section; the same 300ms scroll applies when arriving with a section fragment in the address |
| Route-level page fade (out of scope, recorded for completeness) | Navigation between routes | 300ms in, 300ms out, with a 500ms delay before the incoming page and a 400ms delay on first arrival | ease-in-out | Single-page build: implement only a gentle first-arrival fade; do not build a router transition |

Not recorded: pagination bullet size and exact position, wordmark dimensions, dot open-state colour, any scroll-triggered reveal, and any behaviour of the Studio, Press, Contact, and project destination pages, which are outside this homepage specification.

## Responsive

Measured breakpoints are 768px, 1024px, and 1280px, with hover behaviour additionally gated behind a fine-pointer, hover-capable media query. The honest limits: only the homepage was measured, at desktop and mobile widths; intermediate widths follow the breakpoint rules below, and the destination pages were not measured at all.

- Below 768px: single-column grid; header and footer padding 20px; work padding 20px; hero is the draggable portrait carousel with cobalt active bullet; project rows are 300px tall with 60px gaps; project titles are 40px, full width with 20px inner margins; menu panel is full width with links starting 168px down and 13px row gaps; the dot does not bloom on touch.
- 768px to 1023px: twelve-column grid with 18px gaps; header and footer padding 40px; work padding 60px; hero becomes the stacked cross-fade slideshow; project tiles take the 16:9 frame with 90px row gaps; titles rise to 60px starting at the second grid column; menu panel is 75% wide, full height, links vertically centred with 48px gaps; footer copyright gap opens to 300px.
- 1024px and above: work padding widens to 100px; hero bottom margin and the work section's compensating pull-up grow from 100px to 200px; project row gap reaches 160px and the work section's bottom margin 160px; menu panel narrows to 50% of the viewport width.
- 1280px and above: the grid container remains full width (a narrower container measure exists in the styles but is overridden back to 100%), so the page keeps its wide, edge-aware feel on large monitors; titles stay at 60px and do not scale further with viewport width.
- At every width the hero is exactly one viewport tall, the header stays fixed and transparent, and no horizontal scrolling occurs. Test at 390×844 and 1440×900 at minimum, plus one width just below and just above 768px to check the slideshow swap.

## What does not exist

- No hero headline, subheading, caption, scroll indicator, or call to action.
- No visible navigation bar, menu text label at rest, search, language switcher, or account control.
- No about or studio introduction, services list, process section, team grid, testimonials, press logos, awards, statistics, pricing, or FAQ on the homepage.
- No contact form, email address, phone number, street address, or map on the homepage.
- No project metadata: no locations, years, categories, sizes, or descriptions accompany the eleven titles.
- No filtering, sorting, pagination, or "load more" for the project stack; all eleven tiles are simply present.
- No video, audio, canvas scene, WebGL, parallax, marquee, or scroll-jacking.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or award ribbon.
- No dark mode, theme toggle, or colour variation beyond paper, cobalt, white, and black.
- No footer sitemap, social icon row, back-to-top control, or legal links beyond the single credit link.

## Build

Build a single static page with semantic landmarks: a fixed header containing the dot button and wordmark link, a main element containing the hero section and the work section, a footer, a nav panel for the menu, and a preloader overlay that removes itself. Use one stylesheet driven by the measured values above: root font size 10px, the six palette values as custom properties, the 768px / 1024px / 1280px breakpoints, and the fine-pointer hover gate for the dot bloom and underline hovers. Implement the desktop hero as eight absolutely stacked frames with an interval-driven opacity cross-fade, and the mobile hero as a looping draggable carousel with bullets; render only the variant appropriate to the viewport, and rebuild or swap cleanly if the viewport crosses 768px. Implement the menu as a fade with a visibility toggle, keeping the dot and wordmark above the panel, closing on Escape, and returning focus to the dot. Lazy-load tile imagery (placeholder boxes here) with the measured fade-in, keep the per-tile black wash opacities, and give every placeholder box a caption naming its scene plus an accessible label. Honour `prefers-reduced-motion` as described in the Rules. No build step, framework, or external asset is required; if you use one, the rendered result must still match this specification exactly, with no real brand names, no external URLs other than `.example` placeholders, and no additional sections.

## Verify

- Header: dot and wordmark visible over the hero, cobalt on photography, header transparent, clicks pass through the bar except on the two controls.
- Dot: on a fine-pointer device, hover blooms the circle to about four times its size over 250ms and the word "Menu" fades in after its 150ms delay at constant text size; leaving reverses it with the faster 150ms word fade. On touch, the dot rests at 18px and taps open the menu.
- Menu: panel fades in over 300ms, cobalt, full width on mobile, 75% then 50% wide on larger screens; four links only; current link at half opacity; hover dims a link to 70%; Escape closes and refocuses the dot; the closed panel never blocks clicks.
- Hero desktop: eight frames cross-fade every five seconds with a 500ms ease-in-out fade, looping, with no controls or text. Hero mobile: nine portrait frames, draggable, auto-advancing every five seconds even after a swipe, frames cross-fading over 300ms, active bullet cobalt.
- Work: eleven tiles in the order given, 16:9 on desktop and 300px rows on mobile, gaps 160px / 90px / 60px by width, white bold titles at 60px / 40px inset to the second column on desktop, black wash at 5% / 10% / 15% per tile, no hover zoom.
- Footer: one cobalt line, © and year, wide gap on desktop, "Instagram" and "Site Credit" links whose underlines fade in over 350ms and out over 200ms.
- Palette and type audit: only the six measured hex values appear; one grotesque sans at regular and bold; no letter-spacing, no uppercase transforms, square corners everywhere except the dot and bullets.
- Motion audit: every timing in the build matches §8A, and nothing marked "not recorded" is presented as measured; reduced-motion mode holds the hero still and removes the preloader animation.
- Content audit: every name, project, and caption is fictional; the only addresses are `.example` or `#` placeholders; no cookie banner or extra section has crept in.
- Responsive audit: check 390×844, a width just below and above 768px, 1024px, and 1440×900 for the slideshow swap, panel widths, paddings, and title sizes described above.
