---
title: Noirvel Maison Midnight Edit Campaign
sourceUrl: https://blackfriday2026.kare24.gr/
siteType: Shopping & Retail
author: agot
tags: furniture campaign, dark gallery landing, scroll storytelling, countdown offer, menu overlay
---

# Noirvel Maison Midnight Edit Campaign

## Role

You are a senior front-end engineer and motion designer building a single-page campaign microsite for a fictional furniture house. You work from measured values only: every colour, size, duration, delay and easing in this specification was captured from a real reference page by terminal CSS dissection, JS chunk inspection and live CDP Animation-domain capture at 1920 by 1000 with a 390 by 844 mobile pass. Where a value is declared in CSS but the browser reported it differently, both are stated and the rendered value wins for timing, the declared value wins for easing intent.

## Goal

Build one self-contained page, fictional brand Noirvel Maison, that sells a limited furniture edit through atmosphere rather than a catalogue grid. The page is a dark gallery: a full-screen intro overlay that fades away, a fixed header, a very tall scroll-driven hero in which one lounge chair and then a whole room reveal themselves while statements fade in and out, a centred countdown section with an oversized offer headline, and a quiet footer with navigation columns. The visitor should feel they are walking through a dim showroom toward one lit object. There is no cart, no checkout, no product grid and no search results page; the only conversion actions are outbound collection links and a slide-in menu.

## Rules

- Fictional brand and fictional copy throughout. The only real-world reference allowed is the sourceUrl in the header; never name the reference brand, its products, its prices as real offers, or its studio credit.
- Placeholder media only: use labelled placeholder blocks or locally generated gradient panels where chair, room and logo imagery belongs. Never hotlink reference imagery and never reproduce a photograph of a person.
- No currency symbols or currency codes anywhere. Price figures, if shown, are bare numerals such as 415 beside a struck-through 519.
- No phone numbers, no real email addresses, no real postal addresses. Any contact-style link uses a reserved example domain inside a sentence, never as the final token of a sentence.
- English copy only, even where the reference mixes languages; translate the intent, not the words.
- Exact values over vibes: use the hex colours, pixel sizes, millisecond timings and easing curves given. Do not substitute a generic fade-up library default where a measured value exists.
- Reduced motion is a first-class state, not an afterthought; implement every fallback listed in the motion table.
- Honesty caveat: this specification is a measured approximation of a living page captured on one day. Scroll-linked transforms are driven by a spring in the reference and were sampled, not frame-recorded; treat their ranges as exact and their feel as approximate. One decorative light-frame treatment exists in the shipped CSS but was not present in the rendered DOM during capture, so it is specified as optional and flagged as such.

# Replica Specification

## §1 Palette and type

Palette, measured from the root custom properties and rendered computed styles:

- Background dark: #000000, the page ground, header ground when scrolled at 55 percent opacity, menu panel ground and intro overlay ground.
- Background light: #f3efe7, declared for light surfaces; barely used on this dark page but keep the token.
- Text light: #f7f4ee, primary text on dark, rendered as rgb(247, 244, 238).
- Text dark: #171714, text on light surfaces.
- Accent offer: #5a1719, a deep oxblood used for the offer button hover fill and one ambient glow blob at 40 percent opacity.
- Line: rgba(247, 244, 238, 0.22), hairline borders, header bottom border when scrolled, footer top border.
- LED cyan: #74e0dc, reserved for the optional light-frame treatment and its focus outline.
- Glow amber: rgba(120, 80, 46, 0.55) fading to transparent, the warm ambient blob.
- Menu backdrop: rgba(0, 0, 0, 0.55). Menu panel border: rgba(255, 255, 255, 0.08); menu head divider rgba(255, 255, 255, 0.12).
- Pure white #ffffff appears in the menu panel text and the intro bar uses text-light at 0.55 opacity.

Type: one family does everything. Display and body both resolve to Montserrat, then ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif. Load Montserrat in weights 400, 500, 600, 700 and 800; if the webfont fails, the system stack must hold the layout without reflowing the hero. Colour scheme is declared dark so scrollbars and form controls render dark.

Type scale, measured:

- Display hero: clamp(3rem, 12vw, 11rem), weight 800, line-height 0.94, letter-spacing -0.025em. At 1920 by 1000 it rendered at 176px with 165.44px line-height and -4.4px letter-spacing, centred, text-light.
- Display statement: same family and weight 800, used for the second oversized statement in the countdown section.
- Countdown numerals: 15vw on small screens, 7.5rem from the medium breakpoint, weight 600, line-height 1, tabular numerals so digits never jitter width.
- Eyebrow label: small uppercase, letter-spacing wide; the menu trigger label is 0.75rem, weight 600, letter-spacing 0.22em, uppercase.
- Menu links: clamp(1.3rem, 4.5vw, 1.9rem), weight 500, line-height 1.25, letter-spacing 0.005em, padding 13px 0.
- Body copy: 1rem rising to 1.125rem at the medium breakpoint for the intro subline; footer links 0.875rem at 75 percent text-light, full opacity on hover.
- Focus visible: 2px solid text-light outline, 3px offset, 1px radius globally; menu close uses 2px solid #ffffff with 2px offset; the optional light switch uses 2px solid #74e0dc with 3px offset.

## §2 Page structure at a glance

The document is short and tall. In order: a fixed intro overlay at z-index 200; a fixed header at z-index 50, 65px tall rendered; a scroll hero section 260vh tall (2600px at a 1000px viewport) with a sticky inner stage; a countdown section at least one viewport tall, rendered 1258px, centred column; a footer, rendered 462px, with a top hairline. A fixed film-grain layer sits above everything at z-index 60, pointer-events none, opacity 0.05, overlay blend, built from an inline SVG turbulence tile 120 by 120 with baseFrequency 0.85 and two octaves. Two ambient glow blobs drift behind the hero content. Total rendered body height was about 10185px at desktop because of the tall scroll stage and spacing; at 390 by 844 it was about 8644px with no horizontal overflow, scrollWidth exactly 390.

There is no video element and no canvas element anywhere on the page. All imagery is still frames and room plates. The only iframe in the reference is a tag-manager noscript frame; do not replicate tracking frames.

## §3 Intro overlay

On load a fixed inset-0 overlay in background-dark covers the viewport, flex column, centred, gap 6 (24px), padding-inline 24px, text centred, cursor pointer, transition opacity 650ms ease-out. Inside it: the brand wordmark as a placeholder logo block wrapped in a span with the intro-word animation; an eyebrow line reading, in fictional copy, THE MIDNIGHT EDIT, at 70 percent text-light with the intro-reveal animation delayed 250ms; a subline reading One object becomes atmosphere at 45 percent text-light, 1rem to 1.125rem, intro-reveal delayed 450ms; and a 1px tall intro bar, background text-light at 0.55 opacity, animating width 0 to 120px over 1600ms ease-out, fill both.

The overlay dismisses on click anywhere on it, and also auto-dismisses after the intro sequence; dismissal flips opacity to 0 and pointer-events to none over the same 650ms ease-out, then removes it from the tab order. CDP captured exactly one 650ms opacity transition on this overlay with easing cubic-bezier(0, 0, 0.2, 1), which is the rendered form of ease-out. Do not trap the visitor: any scroll, keypress or click ends the intro, and the page behind must already be laid out so dismissal causes no jump.

## §4 Header

Fixed, inset-x 0, top 0, z-index 50. Inner nav is centred with a max width, height 56px (h-14) inside the 65px header, flex row, items centred, space between. Left: placeholder wordmark logo, height about 28px, opacity transition 150ms, hover opacity 0.7. Centre or right: a campaign label in eyebrow style, fictional copy MIDNIGHT EDIT. Right: a search icon button 44 by 44px, text-light, transition opacity 150ms, hover opacity 0.7, with an accessible label meaning open search; and the menu trigger described in §6.

Header state change: when scrollY passes 40px the header gains a bottom hairline in the line colour, background background-dark at 55 percent opacity and a medium backdrop blur; below 40px it is transparent with a transparent border. The transition covers background-color, backdrop-filter and border-color over 500ms with cubic-bezier(0.4, 0, 0.2, 1). CDP captured the four border-colour transitions plus backdrop-filter, each 500ms, on scroll. Implement with a scroll listener or an intersection sentinel; the threshold is exactly greater than 40.

## §5 Scroll hero

The hero section is position relative, height 260vh, background-dark. Inside, a sticky stage of one viewport height holds, back to front: the two glow blobs; a room plate image, desktop and mobile variants, placeholder panels in this build; a chair shadow plate; a sequence of 36 chair frames, chair-000 through chair-035 in the reference naming, cross-faded or swapped by scroll progress so the chair appears to rotate slowly; and three text statements that fade and drift in sequence.

Glow blobs: absolute, inset -25 percent, will-change transform and opacity. Blob A is a radial gradient, 42 percent by 42 percent at 42 percent 46 percent, rgba(120, 80, 46, 0.55) to transparent at 70 percent, animation glowA 22000ms ease-in-out infinite alternate, keyframes from translate3d(-4 percent, -3 percent, 0) scale(1) to translate3d(5 percent, 4 percent, 0) scale(1.25). Blob B is 38 percent by 38 percent at 62 percent 60 percent, rgba(90, 23, 25, 0.4) to transparent, glowB 28000ms ease-in-out infinite alternate, from translate3d(4 percent, 3 percent, 0) scale(1.15) to translate3d(-5 percent, -4 percent, 0) scale(1). CDP reported both animations with linear easing in the Animation domain while the stylesheet declares ease-in-out; build the declared ease-in-out and note the discrepancy. Both blobs were captured twice because the mobile pass re-ran them.

Scroll choreography is spring-smoothed. The reference uses a motion library scroll progress over the hero with offset start-start to end-end, smoothed by a spring of stiffness 160, damping 22, mass 0.5. Mapped ranges measured from the JS chunk, progress 0 to 1 across the 260vh section:

- First statement opacity: 1 at 0, 1 at 0.16, 0 at 0.32.
- Hero eyebrow opacity: 1 at 0 to 0 at 0.09.
- Second statement opacity: 0 at 0.46, 1 at 0.56, 1 at 0.72, 0 at 0.84; its vertical drift goes 4vh at 0.46 to 0vh at 0.60.
- Room plate vertical drift: 0vh at 0.60 to 6vh at 0.72; room scale 1 at 0.60 to 1.03 at 0.72.
- Chair shadow opacity: 1 at 0.58 to 0 at 0.82.
- Third statement opacity: 0 at 0.74, 1 at 0.82, 1 at 0.90, 0 at 0.96.
- Final scroll cue opacity: 0 at 0.95 to 1 at 1.

Hero copy, fictional: eyebrow MIDNIGHT EDIT 2026; display headline minus 20 percent ENTIRE STORE set in the display-hero style; statement one, One chair becomes an entire room; a compact countdown line labelled Ends in, with tabular numerals separated by colons, placeholder digits acceptable; a price block showing 415 large beside struck 519; a product name line, Lounge Chair Leopard, fictional; a buy link labelled Shop now with an arrow that translates 4px on hover. Statement two, DESIGN, REDUCED. with a supporting line, One piece of furniture can change the whole room. A scroll cue reading SCROLL TO ENTER appears at the end of the sequence. Keep every statement pointer-events none except the buy link so scrolling never snags.

Chair frame sequence: preload all 36 placeholder frames, choose the frame index from smoothed progress across the first portion of the scroll, and render with object-fit contain, centred, max height about 70vh. If frames fail to load, fall back to the single poster placeholder; never show a broken-image icon. The room plate sits behind at low opacity early and resolves as the chair shadow fades, per the ranges above.

## §6 Menu overlay

The trigger is a button with a hamburger icon built from a 24 by 2px bar plus before and after bars offset -7px and 7px, gap 12px to its label, padding 10px 2px, label MENU in the eyebrow style; below 640px the label hides and only the icon remains. Icon bars transition transform and opacity over 300ms ease. The overlay root is fixed inset-0, z-index 1000. Backdrop: absolute inset-0, rgba(0, 0, 0, 0.55), opacity 0 to 1 over 400ms ease. Panel: absolute right, full height, width min(460px, 100 percent), background #000000, text #ffffff, flex column, padding 28px clamp(24px, 5vw, 56px) 48px, border-left 1px rgba(255, 255, 255, 0.08), transform translateX(100 percent) closed to translateX(0) open, transition transform 450ms cubic-bezier(0.22, 0.61, 0.36, 1), overflow-y auto, overscroll-behavior contain.

Panel head: flex row space-between, padding-bottom 28px, margin-bottom 12px, border-bottom 1px rgba(255, 255, 255, 0.12); brand wordmark weight 700, letter-spacing 0.18em, 1.05rem; close button 44 by 44px, circular, font-size 1.35rem, transition background-color and transform 250ms ease, hover background rgba(255, 255, 255, 0.08), active scale 0.92. Link list: column, padding-top 8px; each item overflow hidden; each link inline-block, opacity 0.82, transform translateY(14px) closed, transitioning opacity 300ms ease and transform 500ms cubic-bezier(0.22, 0.61, 0.36, 1) to opacity 1 and translateY(0) when open, with a per-item stagger delay increasing down the list; underline pseudo-element height 1px, width 0 to 100 percent on hover over 350ms ease, bottom offset 8px, background #ffffff.

Fictional menu links: Furniture, Garden Furniture, Office, Wall Art, Decoration, Lighting, Rugs, Mirrors, Rooms, then a separated group Contracts and Trade, Stores, Collections. Behaviour: opening locks body scroll by fixing the body at the current scroll offset and restores it on close; Escape closes; backdrop click closes; focus moves to the close button on open and returns to the trigger on close; aria-expanded and aria-hidden stay in sync. Live capture confirmed the open panel renders at identity transform and lists the links; the panel transition itself is CSS-measured from the styled-jsx block in the page chunk.

## §7 Countdown section

A centred column, min-height 100dvh, padding 96px vertical and 24px horizontal, overflow hidden, background-dark, text centred. Contents in order: eyebrow THE MIDNIGHT EDIT; display statement minus 20 percent ENTIRE STORE; two supporting lines, Selected design pieces. For a limited time. and Design pieces at campaign prices for a little longer; a three-cell countdown, hours minutes seconds, each cell a column with the numeral in the countdown style and a small uppercase label under it, Hours, Minutes, Seconds, cells separated by generous gaps, each cell width 22vw capped at 168px; a collection link styled as a bordered pill, label DISCOVER THE WHOLE COLLECTION with an arrow, border line colour, padding 10px 16px, transition colours 150ms, hover background accent-offer #5a1719, arrow translate-x 4px over 300ms; a small print line, While selected stock lasts, at reduced opacity; and a closing italic-feeling line, A limited opportunity to acquire exceptional design.

The countdown counts to a fixed campaign end stored in one constant; before hydration and if the date has passed, show placeholder double-dot digits rather than zeros, matching the reference behaviour where server-rendered cells show placeholder marks until the client clock starts. Update once per second, tabular numerals, no flip animation; the only motion here is the link hover. If the deadline passes while the page is open, swap the small print to a completed message, The edit has ended. The collection remains available, and stop the timer.

## §8 Footer

Border-top 1px line colour, background-dark, padding generous. Top row: placeholder wordmark and the campaign label. Link columns under two headings, Navigation and Trade, fictional: Furniture, Garden Furniture, Office, Wall Art, Decoration, Lighting, Rugs, Mirrors, Rooms in the first; Contracts and Trade, Stores, Collections in the second. Links 0.875rem, text-light at 75 percent, transition colour 150ms cubic-bezier(0.4, 0, 0.2, 1), hover full text-light; CDP captured these colour transitions on hover. Bottom row: copyright line with the fictional brand and year, and a credit line naming a fictional studio. No social icons were rendered in the footer during capture; do not add a row of them.

## §8A Motion Table

Capture summary: CDP Animation-domain capture at 1920 by 1000, domcontentloaded variant with hover sweep, menu click, Escape and stepwise scroll, plus a 390 by 844 mobile pass, produced 22 genuine animation and transition events. Excluded categories, none of which appeared: consent, loader, spinner, player, skeleton, challenge, shimmer and autofill artefacts. Rows below are labelled CDP-rendered, CSS-measured or JS-literal. Library column names the reference approach and a free alternative with equivalent behaviour.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Intro wordmark span, opacity and translateY | opacity 0, translateY 20px to opacity 1, translateY 0 | 850ms, delay 0, fill both | cubic-bezier(0.22, 0.61, 0.36, 1) declared; CDP reported linear | None, runs once above the fold | CSS keyframes; free alternative is the same keyframes, no library needed | Duration 0.001ms, delay 0 | CDP-rendered, introUp 850ms |
| 2 | Page load | Intro eyebrow, opacity and translateY | opacity 0, translateY 8px to opacity 1, translateY 0 | 700ms, delay 250ms inline, fill both | ease declared; CDP reported linear | None | CSS keyframes | Duration 0.001ms, delay 0 | CDP-rendered, introFade 700ms delay 250 |
| 3 | Page load | Intro subline, opacity and translateY | opacity 0, translateY 8px to opacity 1, translateY 0 | 700ms, delay 450ms inline, fill both | ease declared; CDP reported linear | None | CSS keyframes | Duration 0.001ms, delay 0 | CDP-rendered, introFade 700ms delay 450 |
| 4 | Page load | Intro bar width | 0 to 120px, height 1px, opacity 0.55 | 1600ms, delay 0, fill both | ease-out declared; CDP reported linear | None | CSS keyframes | Duration 0.001ms, delay 0 | CDP-rendered, introBar 1600ms |
| 5 | Click, scroll, key or timeout | Intro overlay opacity and pointer-events | opacity 1 to 0, then pointer-events none | 650ms | ease-out, rendered cubic-bezier(0, 0, 0.2, 1) | Dismissal must not shift layout | CSS transition; free alternative identical | Instant removal | CDP-rendered, opacity 650ms |
| 6 | Page load, ambient | Glow blob A transform | translate3d(-4 percent, -3 percent, 0) scale 1 to translate3d(5 percent, 4 percent, 0) scale 1.25 | 22000ms infinite alternate | ease-in-out declared; CDP reported linear | Fixed behind hero, ignores scroll | CSS keyframes | Global rule collapses duration to 0.001ms, one iteration | CDP-rendered, glowA 22000ms, twice with mobile pass |
| 7 | Page load, ambient | Glow blob B transform | translate3d(4 percent, 3 percent, 0) scale 1.15 to translate3d(-5 percent, -4 percent, 0) scale 1 | 28000ms infinite alternate | ease-in-out declared; CDP reported linear | Fixed behind hero | CSS keyframes | As row 6 | CDP-rendered, glowB 28000ms, twice with mobile pass |
| 8 | Scroll past 40px | Header background, backdrop blur, border colours | transparent to background-dark 55 percent, blur medium, line border | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Threshold scrollY greater than 40, reversible | CSS transition plus scroll listener; free alternative IntersectionObserver sentinel | Transition duration 0.001ms via global rule | CDP-rendered, five 500ms transitions |
| 9 | Scroll through 260vh hero | Statement and plate opacities, drifts, scale, chair frame index | Ranges listed in §5, progress 0 to 1 | Continuous, spring stiffness 160, damping 22, mass 0.5 | Spring, no fixed easing | Sticky stage, offset start-start to end-end | Motion library useScroll, useSpring, useTransform; free alternative: scroll listener with requestAnimationFrame lerp and the same range maps, or CSS scroll-driven animations where supported | No spring, no drift: statements stacked statically, single chair poster, room plate visible | JS-literal ranges; sampled live during stepwise scroll, not CDP events because JS-driven |
| 10 | Hover | Header logo and search button opacity | opacity 1 to 0.7 | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | None | Tailwind-style utility transition; free alternative plain CSS | Duration 0.001ms via global rule | CDP-rendered, opacity 150ms twice |
| 11 | Hover | Buy and collection link arrow translateX | 0 to 4px | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition on group hover | Duration 0.001ms via global rule | CDP-rendered, transform 300ms twice |
| 12 | Hover | Collection pill background colour | transparent to accent-offer #5a1719 | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Duration 0.001ms via global rule | CDP-rendered, background-color 150ms twice |
| 13 | Menu open and close | Menu backdrop opacity | 0 to 1 and back | 400ms | ease | Body scroll locked while open | CSS transition; free alternative identical | Duration and delay 0.001ms and 0 in the menu reduced-motion block | CSS-measured from page chunk; open state verified live |
| 14 | Menu open and close | Menu panel translateX | 100 percent to 0 and back | 450ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Panel scrolls internally, overscroll contained | CSS transition | As row 13 | CSS-measured; identity transform verified live when open |
| 15 | Menu open | Menu links opacity and translateY, staggered | opacity 0.82, translateY 14px to opacity 1, translateY 0 | opacity 300ms, transform 500ms, stagger per item | ease for opacity, cubic-bezier(0.22, 0.61, 0.36, 1) for transform | None | CSS transition with inline delay per index; free alternative identical | As row 13 | CSS-measured |
| 16 | Hover | Menu link underline width | 0 to 100 percent, height 1px | 350ms | ease | None | CSS pseudo-element transition | As row 13 | CSS-measured |
| 17 | Hover and active | Menu close button background and scale | transparent to rgba(255, 255, 255, 0.08); active scale 0.92 | 250ms | ease | None | CSS transition | As row 13 | CSS-measured |
| 18 | Menu toggle | Hamburger bars transform and opacity | Three bars morph toward close state | 300ms | ease | None | CSS transition on bars and pseudo-elements | As row 13 | CSS-measured |
| 19 | Hover | Footer and nav link colour | text-light 75 percent to text-light 100 percent | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | None | CSS transition | Duration 0.001ms via global rule | CDP-rendered colour transitions on hover sweep |
| 20 | Optional, not in rendered DOM | Light-frame halo and frame shadow breathing | Halo opacity 0.55 scale 0.98 to opacity 0.8 scale 1.03; frame shadow spread 48px to 78px cyan | 4200ms infinite ease-in-out, both layers in sync | ease-in-out | None | CSS keyframes ledBreath and ledFrameBreath; free alternative identical | Animation none under reduced motion, explicitly | CSS-measured only; flagged optional because capture found no such element rendered |

Global reduced-motion rule, CSS-measured: under prefers-reduced-motion reduce, every element and pseudo-element gets animation-duration 0.001ms important, animation-iteration-count 1 important, transition-duration 0.001ms important, scroll-behavior auto important, and the grain layer is display none. The intro classes additionally get animation-delay 0. The menu block sets transition-duration 0.001ms and transition-delay 0. Implement all three blocks, not just the global one.

Rendered versus declared notes: CDP reported linear easing for the four CSS keyframe animations introUp, introFade, introBar and the two glow loops, while the stylesheet declares cubic-bezier(0.22, 0.61, 0.36, 1), ease, ease-out and ease-in-out respectively; durations and delays matched exactly. Build the declared easings. One captured opacity transition measured 138.118ms, a mid-flight interruption of the 150ms hover transition when the pointer left early; it is the same row 10 behaviour, not a separate timing.

## §9 Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px and 1536px min-width, plus a max-width 640px rule hiding the menu trigger label. Behaviour per range:

- Below 640px: menu label hidden, icon only; countdown numerals 15vw; display hero at the 3rem floor of its clamp rising with 12vw; room plate uses the mobile variant; hero statements padded 24px; menu panel full width.
- 640px to 767px: menu label returns; countdown cells still fluid.
- From 768px: countdown numerals fixed at 7.5rem; intro subline 1.125rem; header spacing widens.
- From 1024px and 1280px: container max widths step up; display hero approaches the 11rem cap, rendered 176px at 1920 wide.
- Mobile capture at 390 by 844: body height about 8644px, scrollWidth 390, no horizontal scroll, intro, header, hero, countdown and footer all present in the same order. The chair sequence and room plate must use contain sizing so nothing crops the statement text.

Touch: the intro dismisses on tap, the menu trigger and close are 44px targets, hover-only arrow nudges simply do not fire, and the scroll hero must not hijack touch scrolling; progress follows native scroll position only.

## §10 What does not exist

Do not invent any of the following; capture found none of them: no video element, no canvas, no WebGL, no product grid, no prices beyond the single hero price block, no cart or checkout, no search overlay results (the search button exists but its destination was not captured, so wire it to a simple labelled placeholder dialog or leave it as a button that opens the menu), no newsletter form, no cookie banner in the rendered page, no social icon row, no testimonials, no FAQ, no breadcrumbs, no light-mode toggle. The optional cyan light-frame treatment in row 20 exists only as shipped CSS; including it is a bonus, omitting it is faithful to the rendered page.

## §11 Build

Build as a single page with semantic landmarks: header, main with two sections, footer, and the menu as a dialog. Suggested stack: any component framework or plain HTML, CSS and TypeScript; if using a motion library, use its scroll progress, spring and transform mapping to reproduce §5 exactly, otherwise implement the free alternative from row 9. Keep the 36 chair placeholders as generated panels with frame numbers so the rotation reads clearly without real photography. Put the campaign end date, price figures and menu links in one configuration object at the top of the script. Preload the first chair frame and the room plate; lazy-load the rest. Fonts: Montserrat with display swap and the system fallback stack from §1. No external requests beyond fonts; no analytics, no tag manager, no tracking pixels.

Accessibility: skip link to main, aria labels on icon buttons, menu dialog semantics with focus trap and Escape, countdown announced politely at most once per minute or aria-hidden with a visually hidden summary, colour contrast of text-light on background-dark maintained at every opacity used for real copy, focus outlines exactly as §1.

## §12 Verify

Check each item in a browser before calling the build done:

1. Load at 1920 by 1000: intro overlay visible, wordmark rises 20px over 850ms, eyebrow fades at 250ms delay, subline at 450ms, bar grows to 120px over 1600ms.
2. Click the intro: it fades over 650ms and the hero is already in place with no layout shift.
3. Glow blobs drift on 22000ms and 28000ms alternate loops behind the chair.
4. Scroll slowly through the 260vh hero: eyebrow gone by progress 0.09, first statement gone by 0.32, second statement in by 0.56 and out by 0.84, room drifts 6vh and scales to 1.03 between 0.60 and 0.72, shadow fades 0.58 to 0.82, third statement holds 0.82 to 0.90, scroll cue appears after 0.95. Motion feels spring-smoothed, never stepped.
5. Header gains blur, 55 percent dark background and hairline after 40px of scroll, over 500ms, and loses them back at the top.
6. Open the menu: backdrop fades 400ms, panel slides 450ms with cubic-bezier(0.22, 0.61, 0.36, 1), links stagger up from 14px, body scroll locked, Escape and backdrop click close, focus returns to the trigger.
7. Hover states: logo and search to 0.7 opacity in 150ms, arrows move 4px in 300ms, collection pill fills #5a1719 in 150ms, menu underlines grow in 350ms, footer links brighten in 150ms.
8. Countdown ticks once per second with tabular numerals, placeholder marks before start, completed message after the deadline.
9. At 390 by 844: no horizontal scroll, menu label hidden, countdown numerals 15vw, mobile room plate used, all sections reachable.
10. With reduced motion emulated: intro appears settled, glow and grain gone, menu opens instantly, hero statements readable without scrolling choreography, every transition effectively instant.
11. Search the built files for currency symbols, currency codes, phone patterns and the reference brand name; all must return zero results.
