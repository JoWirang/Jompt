---
title: Milo Arden — Cinematographer and Photographer
sourceUrl: https://kaiblamey.com/
siteType: Portfolio
author: agot
tags: cinematographer portfolio, fullscreen video index, filmography list, photography, minimal black interface
---

# Milo Arden — Cinematographer and Photographer

## Role

You are a front-end engineer building a single-screen portfolio for a fictional cinematographer and stills photographer. You write semantic HTML, a small hand-rolled CSS file with utility classes, and vanilla JavaScript with GSAP as the only animation library. The whole experience is one fixed viewport: no page scroll, a fullscreen moving-image preview behind a centred index of project titles, an information overlay, and a category filter. Every measurement in this specification is exact.

## Goal

Build the homepage for Milo Arden, a fictional cinematographer and photographer. The screen is black. Behind everything, a fullscreen preview shows the currently selected project as a muted looping video placeholder or a still placeholder. In front, a vertical list of twelve project titles sits in the lower-middle of the screen; the active title is fully opaque, its neighbours fade with distance, and stepping through the list with the mouse wheel, touch swipe, hover, or keyboard crossfades the preview and updates a small director and production credit block. A fixed masthead carries the name on the left and an "Information" button on the right; that button opens a frosted-glass information panel with biography, awards, representation, and contact details. A frosted category pill at the bottom centre filters the list between Selected, Branded, Music, Special, and Beauty. All names, brands, productions, awards, agencies, and contact details are fictional and taken from this specification. Every video and still is a labelled placeholder box; never hotlink or invent real media.

## Rules

- One self-contained page, exactly 100vh tall, overflow hidden on the body. The page itself never scrolls; only the information panel scrolls internally.
- Fictional content only. The person is Milo Arden. Do not use any real person, brand, production company, agency, award body, or city name anywhere in visible copy, alt text, or metadata.
- Media are labelled placeholder boxes: a flat near-black rectangle with a centred caption such as "Placeholder — looping preview film, 1920 by 1080, muted". Twelve preview slots exist, one per project; eight are video placeholders and four are still placeholders, matching the mix specified in section 3.
- No currency symbols or codes anywhere. Amounts, if ever needed, are written in words.
- Contact links use the reserved example domain, for example studio@miloarden.example, and such an address never ends a sentence, so no full stop ever follows it directly. Telephone numbers are fictional and written in the pattern given in section 5.
- Motion must match the Motion Table in section 8A exactly: trigger, element, property, from-value, to-value, duration, delay, and easing are all specified. Do not add extra decorative animation.
- Honour prefers-reduced-motion: every animation lists its fallback, and the fallback is mandatory.
- Keyboard support is required even though the reference is pointer-led: arrow keys step the list, Enter opens the active project placeholder page, Escape closes the information panel, and focus is visible with a 1px white outline offset by 2px.
- With JavaScript disabled, show the first project preview, the full title list at uniform opacity, and the information content stacked below in a scrollable page; nothing may remain at opacity 0.
- Capture caveat: this specification was assembled from fetched HTML, CSS, and JavaScript plus rendered-motion capture in a headless browser at 1920 by 1000 and 390 by 844. No live human browsing session was available. In capture, hover and wheel stepping triggered the title opacity transitions but the active project did not advance and the information panel did not open, so preview crossfade, list translation, and panel motion are labelled CSS-measured or JS-literal rather than rendered, and only the page fade-in and title opacity transitions are labelled CDP-rendered.

# Replica Specification

## §1 Palette and type

Palette, exact hex values:

- Background black: #000000.
- Foreground white: #ffffff.
- Frosted panel tint: rgba(0, 0, 0, 0.2) over a backdrop blur of 100px.
- Button tint: rgba(0, 0, 0, 0.2), no border, no radius.
- Scrub track tint, used only on project pages and therefore only referenced here: rgba(0, 0, 0, 0.25).
- Selection colours are inverted: white background #ffffff, black text #000000.

There are no other colours in the interface. All colour comes from the preview media placeholders, which use flat tints between #111111 and #2a2a2a with white captions, so the interface chrome stays purely black, white, and translucent black.

Type: one grotesque sans family, weight 400 only, used at three sizes. Base size 14px for body and interface text. Project titles 16px with line-height 20px and a fixed row height of 20px. Small text 12px for the category pill on mobile, the active credit block on mobile, and the loading indicator on mobile. The masthead name is uppercase, 14px, letter-spacing 2 percent. There are no heading elements in the visual design; hierarchy is carried by opacity, not size. Font smoothing is antialiased, text rendering is optimised for legibility, and the family must be self-hosted or substituted with a system grotesque stack; do not load a lookalike from a public font CDN under a different name.

Spacing utilities follow a strict scale: gaps of 2px, 5px, 10px, 20px, and 40px; padding of 10px, 20px, and 40px; the main content padding is 20px on desktop and 10px at or below 768px. Corner radius is 0 everywhere. Borders are none everywhere; separation is achieved with opacity and blur only.

## §2 Masthead

The masthead is fixed to the top of the viewport, full width, z-index 12, padding 20px on desktop and 10px on mobile. It is a flex row with space-between alignment. Left: the name "MILO ARDEN" as a link to the homepage, uppercase, 14px, white. Right: an "Information" button with background rgba(0, 0, 0, 0.2), padding 2px 5px, 14px white text, user-select none. The button toggles the information panel described in section 5; while the panel is open the category pill fades out. There is no other navigation: no menu, no social icons in the masthead, no logo mark.

## §3 Fullscreen preview layer

Behind everything sits a preview layer filling the viewport: position absolute, inset 0. It contains twelve stacked preview slots, one per project, each position absolute, inset 0, opacity 0, pointer-events none, with a transition of opacity over 400ms ease. The active slot has opacity 1. Each slot holds one media placeholder covering the full frame with object-fit cover: eight slots are muted, looping, inline video placeholders and four are still image placeholders, in this order: video, video, video, video, video, still, video, still, still, video, video, still. Video placeholders carry the caption "Placeholder — looping preview film, muted, plays inline" and still placeholders carry "Placeholder — full-frame still photograph". In a production build the video slots would be muted, looping, playsinline video elements with no controls and no audio track; in this build they are labelled boxes with a subtle 1px inner border of rgba(255, 255, 255, 0.15) so the frame edge is visible against the black background.

Still placeholders fade in when their image loads: the image starts at opacity 0 and transitions to opacity 1 over 250ms linear, while its low-resolution placeholder layer fades out over 500ms linear. Only the active preview is visible; inactive previews keep their media paused or unloaded so exactly one moving image plays at a time.

The twelve fictional projects, in list order, with the credit shown for each in section 4:

1. "Velour: Multiple Views" — Director Emmanuel Cossu-Bell, Production Iconoclast Films.
2. "Maren Vale: Feelings" — Director Amara Lindqvist, Production Northlight Studio.
3. "Tomas Reed: Do Not Let Me Go" — Director Priya Nair, Production Fieldnote Pictures.
4. "Strider: Harbour City" — Director Jonas Feld, Production Atlas Works.
5. "Freddie Bell: Dear Milltown" — Director Sofia Marchetti, Production Canal House.
6. "Waveform: Pinky Up" — Director Theo Bramley, Production Signal and Noise.
7. "Practice Magazine: Distorted Reality" — Director Lena Vogt, Production Studio Meridian.
8. "Magellana: Magellanic" — Director Rafael Ortiz, Production Casa Lumen.
9. "Iyana: Within the Echo" — Director Chidi Okafor, Production Echo Chamber Films.
10. "Velour: Cass" — Director Emmanuel Cossu-Bell, Production Iconoclast Films.
11. "EE-Bell: Yes Boys" — Director Marta Kowalczyk, Production Brightline.
12. "Harbourlight: Slow Parade" — Director Ingrid Halvorsen, Production Fjord and Frame.

## §4 Project title list and credit block

The foreground layout is a full-height flex column, padding 20px, with the title list block pushed to the vertical centre-lower area by auto margins above and below. The block is a flex row, space-between, full width, z-index 2: the title list on the left, the active credit block on the right.

The list viewport is overflow hidden with a height of 20px multiplied by the number of visible rows, capped at 19 rows and therefore at most 380px; with twelve projects the viewport shows 13 rows and is 260px tall, so one extra row peeks in as the list steps. Inside, a track holds the twelve titles repeated three times, thirty-six rows in total, so stepping past either end wraps seamlessly: when the position crosses into the first or third copy, the track is silently reset to the equivalent position in the middle copy with opacity transitions disabled for two animation frames. Each row is a link, display block, height 20px, line-height 20px, 16px white text, cursor pointer, with a transition of opacity over 350ms ease. Row opacity is set by distance from the active row: the active row is opacity 1; neighbours step through 0.5, 0.45, 0.35, 0.3, 0.2, 0.1, and 0.05 at distances one to seven and beyond, for lists of ten or more projects. For shorter filtered lists the ladder is 0.4, 0.3, 0.2, 0.1, 0.05. Hovering the viewport forces every non-active title to opacity 0.5 with an important flag, while the active title stays at opacity 1.

Stepping behaviour: a mouse wheel gesture accumulates deltaY until its absolute value reaches 120, then steps one project in the sign direction and resets the accumulator; a touch swipe with vertical travel of at least 40px steps one project, swipe up for next and swipe down for previous; hovering or focusing a title makes that project active immediately; arrow keys step one project. After any step, further steps are locked out for 650ms. The track translates by minus 20px per step from the middle-copy offset, animated over 450ms with easing power3.out. The preview crossfades over 400ms ease, the title opacities transition over 350ms ease, and the credit block updates to the new project.

The credit block, right aligned in the same row, hidden at or below 768px, is a flex column with 2px gap, 12px text on mobile sizing rules and 14px on desktop. It shows two rows when data exists: a row with the label "Director" at 50 percent opacity, a 10px gap, then the director name; and a row with the label "Production" at 50 percent opacity, a 10px gap, then the production company. The block fades with the category-change transition in section 6.

Clicking a title opens that project page. In this build the project page is an inert placeholder route; clicking first adds a loading state: a centred "Loading" label, 14px, background rgba(0, 0, 0, 0.2), padding 2px 5px, fading in over 400ms ease, with the cursor set to progress and the main region pointer-events none. A full-screen page-transition layer, z-index 9999, fades the old page out over 450ms ease forwards and the new page in over 400ms ease forwards. On the project page itself, which is out of scope for this build beyond these states, black letterbox bars of height calc(50% - 1px) at top and bottom retract to height 0 over 1000ms ease when the film becomes active, and a scrub bar sits bottom centre, max-width 350px, with a 16px tall track of rgba(0, 0, 0, 0.25) and a white fill.

## §5 Information panel

The information panel is fixed, left 50 percent, transform translateX minus 50 percent, top 60px on desktop and 40px at or below 768px, width 100 percent, max-width 690px on desktop and calc(100% - 20px) on mobile, max-height calc(100% - 50px), z-index 3. It has background rgba(0, 0, 0, 0.2), backdrop blur 100px, overflow hidden with internal vertical scrolling, and no visible scrollbar. Closed, its height is 0; open, its height is set to its content height, animated over 650ms ease. The inner content starts at opacity 0 and fades to opacity 1 over 400ms ease with a 500ms delay when opening; when closing it fades out over 400ms ease with no delay. Inner padding is 20px, 10px on mobile.

Content, in order, all fictional. Heading row: "Information" at 14px. Then a two-column grid, gap 20px, collapsing to one column on mobile. Left column, "About": "Born into a family of painters and projectionists, Milo initially studied fine-art filmmaking before learning the craft from the ground up. Working closely with camera and lighting crews, he built a strong technical foundation, progressing through roles as an assistant and gaffer before establishing himself as a cinematographer, where his true vocation lies." Second paragraph: "Alongside filmmaking, Milo is an accomplished stills photographer and a dedicated student of film history. His influences span cultures and eras, drawing from street photography, slow cinema, and music-film pioneers. His work combines social awareness, commercial sensibility, and a distinctive visual language into a cohesive whole, where diverse cultures, palettes, and perspectives actively enrich one another."

Right column, "Awards", a list with year in parentheses: "Silver Arrows, Cinematography, Silver, Young Talent (2021)"; "One Point Four Awards, Gold, Best Dance Film (2022)"; "Young Arrow Awards, Best Cinematography Nomination (2022)"; "Creative Circle Awards, Gold, Most Promising Director of Photography (2023)"; "Young Arrow Awards, Best Cinematography Nomination (2023)"; "Harbour Commercial Awards, Best Cinematography Nomination (2024)".

Then "Representation": "United Talent Bureau" with the contact line "Write to polly.hartley@unitedtalent.example for bookings" and fictional telephone numbers "+44 (0) 207 278 3331" and "+44 (0) 7545 139 545"; then "API Bureau (FR)" with "Write to vinh@apibureau.example for French bookings" and "+33 1 42 50 21 65". Then "Contact": "Email" linking to studio@miloarden.example mid-sentence as "Email studio@miloarden.example for commissions", and "Instagram" as a text link to the example domain. Then "Right to work": "United Kingdom, European Union, and United States (O-1 visa)". Then "Credit": "Design Open System Studio" and "Development CB Works" as fictional credits, rendered as "Design — Open System Studio" and "Development — CB Works". Footer line: "© 2026 Milo Arden. All rights reserved." Labels such as About, Awards, Representation, Contact, Right to work, and Credit render at 50 percent opacity; values render at full opacity.

A narrower sibling panel pattern exists for project credits on project pages: fixed, left 20px, top 60px, max-width 450px, same frosted treatment, height animated over 450ms ease, inner fade 400ms ease with a 300ms delay when opening. It is specified here for completeness and is not built on the homepage.

## §6 Category filter pill

The category pill is fixed, bottom 20px on desktop and 10px on mobile, left 50 percent, transform translateX minus 50 percent, z-index 2. It uses the button treatment: background rgba(0, 0, 0, 0.2), padding 2px 5px, flex row with 10px gap, 14px text on desktop and 12px on mobile. Five categories in order: "Selected", "Branded", "Music", "Special", "Beauty". The active category is opacity 1; inactive categories are opacity 0.5 with cursor pointer. Selected contains all twelve projects; Branded contains projects 1, 4, 5, 10, 11; Music contains projects 2, 3, 6, 12; Special contains projects 7, 8, 9; Beauty contains projects 1, 8, 10. These memberships are fictional assignments for this build.

Changing category runs a two-beat fade: the list viewport, preview wrapper, and credit block fade to opacity 0 over 450ms ease; at 450ms the new category data swaps in; 50ms later the fade class is removed and the three regions fade back to opacity 1 over 450ms ease. While the information panel is open, the category pill is opacity 0. Clicking the already-active category, or clicking during a change, does nothing.

## §7 Loading and page-transition states

On first load a full-screen transition layer fades in from opacity 0 to 1 over 400ms ease forwards; rendered capture recorded this fade-in starting with a 400ms duration. Navigating away fades out over 450ms ease forwards. The loading label described in section 4 is a centred pseudo-element with the text "Loading", opacity 0 by default, pointer-events none, z-index 10, transitioning opacity over 400ms ease, shown while a project page loads. During loading the body cursor is progress and the main region ignores pointer events. There is no spinner, no progress percentage, and no skeleton screen anywhere in the design.

## §8A Motion Table

Source labels: CDP-rendered means the animation was recorded starting in the headless rendered capture at 1920 by 1000 with hover, wheel, and click interaction; CSS-measured means the value was read from the stylesheet and the selector was confirmed present in the homepage markup; JS-literal means the value was read from the JavaScript bundle. Rendered capture recorded 67 genuine events in the interaction pass, of which 66 were title opacity transitions and 1 was the page fade-in; a separate load pass recorded 13 events including still-image fades. Analytics motion is excluded. As noted in the Rules, the active project did not advance under synthetic hover or wheel in capture, so rows depending on a successful step are labelled by their stylesheet or bundle source, not as rendered.

1. Page fade-in. Source: CDP-rendered. Trigger: initial load and arrival from another page. Element: full-screen transition layer. Property: opacity 0 to 1, keyframed, 400ms, easing ease in the stylesheet and reported as linear by the capture protocol, forwards fill. Library: CSS keyframes. Reduced motion: layer shown at opacity 1 immediately.
2. Page fade-out. Source: CSS-measured, untriggered in capture. Trigger: navigation to a project page. Element: transition layer. Property: opacity 1 to 0, keyframed, 450ms ease, forwards. Library: CSS keyframes. Reduced motion: instant.
3. Title opacity by distance. Source: CDP-rendered, 66 events at 350ms ease. Trigger: active project changes, hover, focus, wheel step, swipe step, or category change. Element: each of the thirty-six title rows. Property: opacity between ladder values 1, 0.5, 0.45, 0.35, 0.3, 0.2, 0.1, 0.05, transition 350ms ease, delay 0ms. During the silent wrap reset, transitions are disabled for two animation frames. Library: CSS transition with inline opacity values. Reduced motion: opacity changes instant, ladder values unchanged.
4. List track translation. Source: JS-literal, untriggered in capture because the active project did not advance. Trigger: step by wheel (accumulated deltaY reaching 120), swipe (40px minimum), hover, focus, or arrow key; lockout 650ms after each step. Element: title track. Property: translateY by minus 20px per step from the middle-copy offset, 450ms, easing power3.out, delay 0ms. Library: GSAP; free alternative is the Web Animations API with a cubic-bezier approximation of power3.out. Reduced motion: track jumps instantly, lockout retained at 650ms.
5. Preview crossfade. Source: CSS-measured, selector present twelve times; untriggered in capture for the reason above. Trigger: active project changes. Element: outgoing and incoming preview slots. Property: opacity 1 to 0 and 0 to 1 respectively, 400ms ease, delay 0ms, pointer-events none throughout. Library: CSS transition. Reduced motion: instant swap.
6. Still image load fade. Source: CDP-rendered in the load pass. Trigger: still image finishes loading. Element: image and its placeholder layer. Property: image opacity 0 to 1 over 250ms linear; placeholder opacity 1 to 0 over 500ms linear. Library: CSS transition. Reduced motion: instant.
7. Information panel open and close. Source: CSS-measured, selector present once; the panel did not open under synthetic click in capture, so this row is untriggered in capture. Trigger: Information button click, or Escape to close. Element: panel and its inner content. Property: height 0 to content height, or content height to 0, 650ms ease; inner opacity 0 to 1 over 400ms ease with 500ms delay on open, 1 to 0 over 400ms ease with no delay on close. The category pill fades to opacity 0 while open. Library: CSS transition with JavaScript-set height. Reduced motion: height and opacity instant.
8. Category change fade. Source: CSS-measured and JS-literal. Trigger: category click. Element: list viewport, preview wrapper, credit block. Property: opacity 1 to 0 over 450ms ease; data swap at 450ms; opacity 0 to 1 over 450ms ease starting 50ms after the swap. Library: CSS transition plus timers. Reduced motion: instant swap with no fade.
9. Loading label. Source: CSS-measured. Trigger: project title click. Element: centred loading pseudo-element. Property: opacity 0 to 1, 400ms ease; body cursor progress; main pointer-events none. Library: CSS transition. Reduced motion: label shown instantly.
10. Project credit panel. Source: CSS-measured, selector absent from the homepage; specified for the project page pattern only and labelled untriggered here. Trigger: credit button on a project page. Element: panel and inner content. Property: height 0 to content height, 450ms ease; inner opacity 0 to 1, 400ms ease, 300ms delay on open. Library: CSS transition. Reduced motion: instant.
11. Letterbox retract. Source: CSS-measured, selector absent from the homepage; project page only, untriggered here. Trigger: film becomes active. Element: top and bottom black bars, each height calc(50% - 1px). Property: height to 0, 1000ms ease. Library: CSS transition. Reduced motion: bars removed instantly.

No prefers-reduced-motion rules exist in the reference stylesheet; the fallbacks above are specified by this prompt rather than copied, and they are mandatory. There is no autoplay carousel, no marquee, no parallax, and no scroll-driven animation on this page; the only continuous motion is the muted looping preview film itself.

## Responsive

At 390 by 844 the rendered page is exactly 844px tall with no horizontal overflow, and all thirty-six title rows exist. At or below 768px: main padding 10px, masthead padding 10px, category pill bottom 10px at 12px, information panel top 40px and max-width calc(100% - 20px), credit block hidden, information grid single column, loading label 12px, and the viewport height uses dynamic viewport units so mobile browser chrome does not crop the pill. The title list remains 16px with 20px rows on mobile; stepping is by swipe of at least 40px or by tapping a title, and tapping the active title opens its project. Preview placeholders remain full-bleed cover at every size. No element may cause horizontal scrolling at any width.

## What does not exist

There is no page scroll, no footer, no hero headline, no about section in the page flow, no contact form, no newsletter, no social icon row, no search, no filter beyond the five categories, and no grid or thumbnail view of projects. There is no canvas element and no WebGL. Project pages, the letterbox film view, the scrub bar, and the narrow credit panel exist in the reference stylesheet but are not part of this homepage build beyond the loading and transition states specified. There are no prices, no booking calendar, and no client logo wall. No real photography or film is used; every media slot is a labelled placeholder box.

## Build

Build order: first the static black viewport with masthead, preview layer, title list, credit block, category pill, and information panel content, verified readable with JavaScript disabled; second the opacity ladder and three-copy wrap logic; third stepping inputs — wheel accumulator at 120, swipe at 40px, hover and focus activation, arrow keys, and the 650ms lockout; fourth the track translation at 450ms power3.out and preview crossfade at 400ms ease; fifth the information panel height and inner fade; sixth the category two-beat fade with its 450ms and 50ms timers; seventh loading label, page fade-in and fade-out, and reduced-motion fallbacks. Use GSAP only for the track translation; everything else is CSS transitions and timers. Keep the stylesheet small and utility-based, mirroring the spacing and opacity system in section 1.

## Verify

Check each item and report pass or fail with evidence: body height equals viewport height with no page scrollbar at 1920 by 1000 and at 390 by 844; twelve projects, thirty-six title rows, twelve preview slots with eight video and four still placeholders; active title opacity 1 with neighbours at 0.5, 0.45, 0.35, 0.3, 0.2, 0.1, 0.05; wheel accumulation of 120 steps exactly one project and the 650ms lockout blocks a second step; swipe of 40px steps one project and 39px does not; track translation is 20px per step over 450ms power3.out; preview crossfade is 400ms ease; title opacity transition is 350ms ease; information panel opens over 650ms ease with the inner fade delayed 500ms, and Escape closes it; category change fades out over 450ms, swaps, and fades back starting 50ms later; page fade-in is 400ms and fade-out is 450ms; with prefers-reduced-motion emulated, no fade, translation, or letterbox animation plays and all content is immediately visible; with JavaScript disabled, the list and information content are readable and nothing sits at opacity 0; no real person, brand, production, agency, or award name appears anywhere in the page.
