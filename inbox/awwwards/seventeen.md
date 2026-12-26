---
title: Halflight — A Creative Agency in Black, White and Warm Grey
sourceUrl: https://www.seventeenagency.com/
siteType: Agency & Studio
author: agot
tags: creative agency, work index, preloader, gsap motion, condensed type
---
# Halflight — A Creative Agency in Black, White and Warm Grey

## Role
You are a senior front-end engineer and motion designer building a single-page creative agency home page. The page is a fixed-viewport composition: a preloader with a counting numeral, a slim top navigation, a giant condensed headline, a discipline filter row, and a horizontal-feeling index of work items whose widths expand and contract as the visitor hovers and filters. You will use GSAP with ScrollTrigger, Observer, Draggable, and CustomEase from a public CDN for the scripted choreography, plus plain CSS transitions for the hover states that the browser itself animates. A free fallback path using the Web Animations API and IntersectionObserver must be described and must keep the page usable if the CDN fails. Smooth scrolling, where needed, uses a Lenis-style lerp; the free alternative is native scrolling with scroll-behavior smooth for anchor jumps only.

## Goal
Recreate the reference home page's structure, palette, typography, and motion as closely as possible while every brand, client, project, and sentence is fictional. The fictional agency is Halflight, a creative agency working across campaign, branding, strategy, design, motion, live action, and experience. The page should feel like a gallery wall that breathes: near-black ink on white, one warm grey, enormous condensed uppercase type, hairline dividers, work thumbnails that widen under the cursor while their neighbours yield, and a preloader that counts before revealing the room. Nothing is for sale; the only conversions are "Watch showreel", About, and Contact.

## Rules
- One page only. About, Contact, and Watch showreel are inert anchors to example addresses such as https://halflight.example/about; work items link to https://halflight.example/work/project-name style addresses and never to a real client.
- Every thumbnail, showreel frame, and background video is a labelled placeholder box: flat tinted rectangle, centred mono caption such as "Placeholder — campaign key visual, perfume launch". No external images, no real video files, no embedded players. A muted looping background video exists on the reference; here it is a placeholder panel with a subtle slow scale drift, and it must respect reduced motion by standing still.
- All client names and project titles are fictional. Prices do not appear; if a figure is needed, write it in words and never use a currency symbol.
- Motion values are measured. CSS transition rows labelled CDP-rendered were observed as real browser animation events during capture (sixty-five genuine events in the interact variant: work-item width transitions, filter-item padding and colour transitions, work-item info transforms, menu button outline transitions, and button text scale transitions). Rows labelled JS-measured come from script literals in the reference bundle (GSAP tweens do not emit browser animation events). Rows labelled CSS-measured come from stylesheet declarations not triggered during capture. Implement the numbers exactly.
- The preloader must never trap the visitor: it completes on a timer even if assets stall, it is skippable by click, and with JavaScript disabled it does not render at all.
- Respect prefers-reduced-motion: preloader resolves instantly to the revealed page, work items change width instantly or not at all, headline lines are simply present, and no background drift plays.
- No analytics, no trackers, no cookie banner, no chat widget.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties:
- --white: #FFFFFF (page background, reversed text)
- --black: #000000 (primary ink, panels, preloader background variant)
- --slate: #AFAEA7 (warm grey: secondary text, link colour at rest, hairlines on white)
- --ink-soft: #222222 (body copy where pure black is too hard)
- --line: #DDDDDD (hairline dividers)
- --line-soft: #EEEEEE (faint dividers, placeholder fills)
- --placeholder: #FAFAFA (thumbnail placeholder background)
- --grey-mid: #999999 (captions, disabled filter items)
- --grey-deep: #5D6C7B (rare cool grey in form and player chrome; use sparingly or omit)
Theme variables flip for dark sections: theme-white and theme-black swap, slate stays #AFAEA7. The design is essentially monochrome; colour comes only from the placeholder tints, which should stay within the greys above plus at most one muted tint per project card, clearly labelled as a placeholder. Do not introduce a brand accent colour; the reference has none on the home page.

Typography: one condensed sans family for everything, in the spirit of "Bagoss Condensed", fallback Arial Narrow, Arial, sans-serif. Use a free condensed face (for example Oswald, Archivo Narrow, or Barlow Condensed) at weight 400 only; the reference uses a single regular weight and lets size do the work.
- Giant headline: condensed, uppercase, clamp from about 64px mobile to about 180px desktop, line-height 0.95, letter-spacing 0.
- Work item titles: condensed, about 28px to 40px, uppercase.
- Filter items and nav: condensed or mono-feeling uppercase, 14px to 16px, letter-spacing 0.04em.
- Body and captions: 16px, line-height 1.2 (the reference text style uses line-height 1.2 throughout).
- Preloader numeral: condensed, very large, tabular feel, counting upward.
Spacing uses a fluid scale: site margin clamps from about 10px to 20px (0.65rem to 1.25rem), gutter 5px (0.3125rem), section spacing steps from 6px to 64px via clamp formulas between a 320px and 1440px viewport. Container max-width is calc(100% - 2.5rem); small container 50rem. Radius: small 8px (0.5rem), main 16px (1rem), round 100vw for pills. Border width main about 1.5px (0.094rem). Breakpoints measured: 991px, 767px, and 479px, plus hover-capable queries at min-width 992px.

Easing tokens, measured from the custom stylesheet:
- --smooth-ease: cubic-bezier(0.32, 0.72, 0, 1) — the house ease for width, scale, and transform transitions.
- --animation-ease: cubic-bezier(0.65, 0.06, 0.33, 0.89) — used for padding expansion on filter and menu elements.
- --color-ease: cubic-bezier(0.215, 0.61, 0.355, 1) — colour transitions.
- --elastic-ease-out: a linear() spring curve overshooting to about 1.142 at 24.48% and settling at 1 — used for playful transform returns; reproduce with the same linear() stops or a spring in GSAP.
- --transition-smooth: all 200ms cubic-bezier(0.32, 0.72, 0, 1), overridden to 300ms on filter items and text links.
Custom GSAP eases measured in script: ease-1 is M0,0 C0.15,0 0.15,1 1,1; ease-2 is a long soft curve through C0.071,0.505 0.192,0.726 0.318,0.852 then C0.45,0.984 0.504,1 1,1; page-transition is M0,0 C0.9,0 1,1 1,1. Page transition duration is 600ms with a named work-item ease; preloader master duration is 3000ms.

## §2 Preloader
Full-viewport fixed overlay, white background, z-index above everything. Centre: the Halflight wordmark or monogram. Corners or lower third: a large counting numeral (desktop and mobile variants exist; render one, sized responsively) that counts from zero to one hundred. Sequence, JS-measured: the logo starts hidden, the numeral counts over the 3000ms master duration, the logo fades out over 100ms with power2.out at the 1000ms mark, numeral blocks fade at labelled offsets, then the overlay lifts and the body class that locks scroll is removed. Implement as a GSAP timeline with labels (show, numsFade) mirroring those beats; total visible time about 3000ms to 3600ms. Hard rules: a safety timeout removes the overlay by 4500ms regardless of asset state; clicking skips to the end; reduced motion shows the page immediately with no count; no-JS means no overlay in the DOM. While the preloader is up, body scroll is locked and the page behind is already laid out at final size so reveal causes no shift.

## §3 Top navigation
Fixed top bar, transparent, mix-blend or theme-aware so it reads over white and over dark placeholder panels. Layout: left cluster with About and Contact links; centre or left-of-centre the Halflight wordmark link; right cluster with a Watch showreel button and a menu button. The menu button is a pill outline whose outline-width animates on hover: CDP-rendered outline-width transition 500ms cubic-bezier(0.76, 0, 0.24, 1) on the menu button inner element (three events observed). Buttons in this system (the sev-btn pattern, renamed here to pill-btn) scale their text and a pseudo-element disc on hover: CDP-rendered scale transition 450ms cubic-bezier(0.32, 0.72, 0, 1) with a 70ms delay on both the text span and the ::before disc (observed repeatedly). Nav links at rest are slate #AFAEA7, hover to black, colour transition 300ms ease on filter-style links and 200ms on general links (CSS-measured: border-color .2s, color .2s, background-color .2s is the common link transition). A light/dark toggle may sit in the nav; its icon transitions with --transition-smooth at 200ms. Mobile: wordmark left, menu button right, About and Contact move into the menu overlay.

## §4 Hero — giant headline and showreel
The first viewport is mostly type. A giant condensed uppercase headline, two or three lines, for example "A CREATIVE" / "AGENCY" with the second line indented, set at the clamp size in §1, black on white. Under or beside it, a Watch showreel pill button with a small eye or play glyph. Behind or below the type, a wide placeholder panel labelled "Placeholder — showreel background film, muted loop" with a slow scale drift (transform scale 1 to 1.06 over 12000ms, ease sine.inOut, alternate; JS-measured family of sine.inOut loops appears three times in the bundle). Headline entrance after preloader: lines rise from behind overflow-hidden masks, JS-measured pattern duration 1000ms, ease power3.out, stagger about 80ms to 120ms per line (the bundle's dominant eases are power3.out eleven times and power2.out ten times; durations cluster at 1000ms, 800ms, 700ms, 600ms, 250ms, and 100ms). A mute toggle glyph sits on the showreel panel; clicking toggles its icon state only, since there is no real audio. Reduced motion: headline present, panel static.

## §5 Discipline filter row
A horizontal row of seven filter items: Campaign, Branding, Strategy, Design, Motion, Live Action, Experience. Each item is a list element with a text label and a small count or dot. Behaviour: hovering an item expands its left padding and shifts its colour from slate to black; CDP-rendered padding-left transition 300ms ease and colour transition 300ms ease on filter items (twelve events of each observed across related and plain states). Clicking a filter marks it active (black, expanded padding held) and re-weights the work index below: matching items widen, non-matching items narrow and dim. Clicking the active filter again clears back to all work. Filter items use the 300ms override of --transition-smooth. On mobile the row scrolls horizontally with snap, no wrapping, and the active item scrolls into view. Keyboard: filters are buttons, arrow keys move between them, Enter selects.

## §6 Work index — the expanding wall
The core of the page: a list of about twenty-two work items arranged as a tight wall of vertical strips or a grid of columns with 5px gutters, filling the viewport below the filter row. Each item contains a thumbnail placeholder, a "New" tag on recent work, a hidden filter list (its disciplines), and an info block with fictional client name and project title, for example:
- Client "Maison Verre", project "Surreal tones dipped in coastal glamour", disciplines Campaign and Motion, tagged New.
- Client "Facialab", project "Form follows function and feeling", disciplines Branding and Design, tagged New.
- Client "Harbour Festival", project "Blurring the boundary between education and industry", disciplines Experience and Strategy, tagged New.
- Plus nineteen more fictional pairings in the same voice; keep titles evocative, never real brands.
Interaction, CDP-rendered: hovering an item expands its width while neighbours contract; the width transition is 1000ms cubic-bezier(0.32, 0.72, 0, 1) (twenty-three events observed across plain, adjacent, and target states). The info block inside the hovered item slides and fades in with transform transition 500ms cubic-bezier(0.16, 1, 0.3, 1) (six events observed). Adjacent items get a partial expansion class so the wall feels elastic rather than binary. When a filter is active, matching items hold a wider base width and non-matching items narrow to slivers with dimmed thumbnails; the same 1000ms width transition carries the change. Clicking an item triggers the page transition (row 10 in the motion table) toward its example address; in this replica, intercept the click, play the transition panels, then show a small toast reading "Placeholder — project page" and reverse, so the demo never leaves the page. Touch devices: first tap expands, second tap activates. Reduced motion: width changes are instant and info blocks are always visible on the active item.

## §7 Menu overlay and page transition panels
The menu button opens a full-screen overlay (black background, white condensed links: About, Contact, Watch showreel, plus the seven disciplines as secondary links). Overlay entrance: clip-path or translateY panel sweep, CSS-measured transform 500ms cubic-bezier(0.32, 0.72, 0, 1) and a combined transform plus clip-path variant at 300ms with the same ease. Links stagger up with power3.out, 700ms, 60ms stagger (JS-measured family). Close button top right; Escape closes; focus is trapped while open. Page transition: ten stacked panels sweep across in sequence on navigation clicks, JS-measured duration 600ms per panel movement with the page-transition custom ease (M0,0 C0.9,0 1,1 1,1), stagger by position using a distribute-by-position helper (five uses in the bundle) with total stagger amount up to 750ms. In this replica the panels play and reverse for the toast behaviour in §6.

## §8 Showreel overlay
Watch showreel opens a full-screen dark overlay with a 16/9 placeholder panel labelled "Placeholder — agency showreel film", a custom cursor label that reads Pause over the panel and Play when paused (the reference uses a player with a data-cursor label), a progress hairline, and a close button. Clicking the panel toggles a paused state: the caption changes to "Placeholder — showreel paused" and the progress hairline stops. Progress animates width 1000ms cubic-bezier(0.32, 0.72, 0, 1) steps or a linear width tween over the fictional runtime; keep it simple: a 60 second linear width animation, pausable. Overlay fade: opacity 250ms ease-out (CSS-measured). Player chrome transitions: padding 125ms ease-out and opacity 125ms ease-out on control bars (CSS-measured from the player stylesheet family). Escape closes and returns focus to the Watch showreel button.

## §9 Footer strip
Because the home page is a fixed composition, the footer is a slim bottom bar rather than a tall block: left, a small line "Halflight — a creative agency" and a fictional city line "Studio 9, Lantern Street"; centre, discipline links repeating the filter row; right, email hello@halflight.example and social labels pointing at https://social.example/halflight. Hairline top border #DDDDDD, 14px uppercase condensed, slate at rest, black on hover over 200ms. If the work wall scrolls on shorter viewports, the footer appears after the wall; on tall viewports it sits at the bottom edge. A large repeated wordmark may appear behind the footer at very low opacity as a watermark; keep it decorative and aria-hidden.

## §8A Motion Table
Trust order: CDP-rendered first (sixty-five genuine events captured in the commit plus media-block plus long-wait plus interact variant; no consent, loader, spinner, skeleton, or challenge artefacts were present in that count — the preloader itself is scripted GSAP and emits no browser animation events, so it is specified from JS literals), then CSS-measured declarations, then JS literals. Library: GSAP 3 with ScrollTrigger, Observer, Draggable, CustomEase; smooth scroll via a Lenis-style lerp. Free alternative: Web Animations API for every tween (element.animate with the same duration and a cubic-bezier approximation: power2.out ≈ cubic-bezier(0.25, 0.46, 0.45, 0.94), power3.out ≈ cubic-bezier(0.215, 0.61, 0.355, 1), expo.out ≈ cubic-bezier(0.16, 1, 0.3, 1), sine.inOut ≈ cubic-bezier(0.37, 0, 0.63, 1)), IntersectionObserver for scroll triggers, native scroll instead of lerp. Reduced-motion fallback for every row: end state instantly, no count-up, no drift, no width animation.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Work item, hover or filter change | width narrow → wide, neighbours yield | 1000ms | cubic-bezier(0.32, 0.72, 0, 1) | CDP-rendered |
| 2 | Work item info block, hover | transform translateY 16px → 0 with fade | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP-rendered |
| 3 | Filter item, hover and active | padding-left grows, colour #AFAEA7 → #000000 | 300ms | ease | CDP-rendered |
| 4 | Menu button inner, hover | outline-width thin → thick | 500ms | cubic-bezier(0.76, 0, 0.24, 1) | CDP-rendered |
| 5 | Pill button text and disc, hover | scale 1 → 1.08 (disc) and text lift | 450ms, delay 70ms | cubic-bezier(0.32, 0.72, 0, 1) | CDP-rendered |
| 6 | Preloader numeral count | 0 → 100 | 3000ms master | power2.out family | JS-measured |
| 7 | Preloader logo fade | opacity 1 → 0 at 1000ms mark | 100ms | power2.out | JS-measured |
| 8 | Headline lines, after preloader | translateY 110% → 0 behind masks | 1000ms, stagger 80ms to 120ms | power3.out | JS-measured |
| 9 | Menu overlay panel, open | translateY or clip-path sweep | 500ms (300ms combined variant) | cubic-bezier(0.32, 0.72, 0, 1) | CSS-measured |
| 10 | Page transition panels, navigation click | ten panels sweep across | 600ms each, stagger amount up to 750ms by position | CustomEase page-transition M0,0 C0.9,0 1,1 1,1 | JS-measured |
| 11 | Showreel overlay, open | opacity 0 → 1 | 250ms | ease-out | CSS-measured |
| 12 | Player control bars, hover | padding and opacity | 125ms | ease-out | CSS-measured |
| 13 | Filter row padding expansion (large variant) | padding grows | 800ms | cubic-bezier(0.65, 0.06, 0.33, 0.89) | CSS-measured |
| 14 | Elastic return (icons, tags) | transform overshoot settle | 650ms | linear() spring, peak 1.142 at 24.48% | CSS-measured |
| 15 | General link hover | border-color, colour, background-color | 200ms (300ms on filter links) | ease family, --transition-smooth | CSS-measured |
| 16 | Background showreel panel drift | scale 1 → 1.06 alternate | 12000ms | sine.inOut | JS-measured family |
| 17 | Scroll-triggered reveals (footer, secondary blocks) | y 40px → 0, opacity 0 → 1 | 800ms to 1000ms, stagger by grid position | power3.out, expo.out variants | JS-measured |
| 18 | Instant state sets inside timelines | opacity and visibility flips | 10ms | none | JS-measured |
| 19 | Carousel or slider thumb (if used in menu) | transform slide | 500ms | cubic-bezier(0.32, 0.72, 0, 1) | CSS-measured |
| 20 | Loading spinner (player buffering) | rotation infinite | 800ms | linear | CSS-measured, artefact class |

Scroll behaviour: the home composition is viewport-locked on desktop (document height equals viewport height in capture); wheel or drag input, where enabled, shifts emphasis across the work wall rather than scrolling the page, via Observer-style input handling. On shorter or mobile viewports the wall becomes a normally scrolling list. No scroll-jacking beyond that emphasis shift, and it must release at the ends.

## Responsive
Breakpoints: 991px, 767px, 479px; hover effects gated behind min-width 992px with hover-capable pointer.
- At 991px and below: headline steps down, nav clusters tighten, work wall columns reduce, filter row becomes horizontally scrollable.
- At 767px and below: the wall becomes a two-column grid of cards with always-visible info blocks (no hover expansion); preloader numeral uses its mobile size; menu overlay links step down.
- At 479px and below: single-column work list, headline about 56px to 64px, footer stacks, Watch showreel button full width under the headline. Mobile target 390 by 844: no horizontal overflow (verified pattern: scroll width equals inner width), tap targets at least 44px, first tap expands a work item, second tap activates.
- The giant headline must never overflow: use clamp with viewport units and allow the second line indent to collapse on narrow screens.
- Placeholder captions remain legible at mobile sizes; mono caption minimum 11px.

## What does not exist
- No project detail pages, no About or Contact page content, no case-study text: those are example links and a toast.
- No real showreel, no real client work, no awards list, no team grid, no news section on the home page.
- No contact form, no newsletter, no cookie banner, no chat.
- No accent brand colour, no gradients except placeholder tints, no drop shadows.
- No pagination: the wall is the whole index.
- The reference loads a WebGL unicorn-style background component and a Lottie component in places; this replica replaces both with labelled placeholder panels and CSS drift only.

## Build
Single HTML file with embedded CSS and JS, or a small static project; either is acceptable. Semantic landmarks: header nav, main, section for hero, nav or list for filters with button semantics, ul for the work wall, footer. Custom properties for palette, spacing clamps, and easing tokens exactly as §1. Preloader markup rendered only when JS is enabled (inject from script or guard with a js class), with the 4500ms safety removal. Work wall: flex row of items with flex-grow weights animated by the CSS width transition in row 1 — animate flex-grow via a class change and let the 1000ms cubic-bezier(0.32, 0.72, 0, 1) transition carry it, or animate width percentages directly; either must produce the observed 1000ms timing. Filter logic: a data-disciplines attribute per item, active filter sets matching and dimmed classes. GSAP timeline for preloader and headline; CustomEase registrations for ease-1, ease-2, and page-transition with the exact path strings in §1. Guard all animation behind reduced-motion checks. Placeholder boxes: aspect-ratio set, background #FAFAFA or #EEEEEE, 1px border #DDDDDD, centred caption, role img with aria-label.

## Verify
- Load at 1920 by 1000: preloader counts to one hundred in about three seconds, logo fades at about one second, headline lines rise, page is viewport-locked with no scrollbar.
- Hover across the work wall: the hovered item widens over a full 1000ms with the smooth ease, neighbours yield, info block slides in over 500ms; moving away reverses symmetrically.
- Hover filters: padding-left and colour shift over 300ms; click Campaign: matching items widen, others narrow and dim, all over 1000ms; click again to clear.
- Hover the menu button: outline thickens over 500ms with the sharp ease; hover Watch showreel: text and disc scale over 450ms after a 70ms delay.
- Open the menu: panel sweeps in 500ms, links stagger; Escape closes and focus returns.
- Open the showreel: overlay fades in 250ms, cursor label reads Pause, click toggles paused caption.
- Click a work item: ten transition panels sweep (600ms each, staggered), toast appears, panels reverse, page does not navigate.
- Resize to 390 by 844: no horizontal overflow, work list single column with visible info, filter row scrolls sideways, headline fits.
- Reduced motion: no count-up, no drift, instant width changes, all content present.
- No JavaScript: no preloader, headline and work list readable, filters inert but visible.
- Colour check: slate is exactly #AFAEA7, black #000000, white #FFFFFF, hairline #DDDDDD; no accent colour anywhere.
