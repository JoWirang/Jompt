---
title: Lumen Drift — Stage Light and Visual Worlds
sourceUrl: https://lo2s.com/
siteType: Agency & Studio
author: tole
tags: stage design, projection mapping, full-screen video, portfolio, dark
---

# Lumen Drift — Stage Light and Visual Worlds

## Role

You are a senior front-end engineer and motion designer rebuilding a single-viewport studio homepage as a faithful, self-contained web page. You care about the exact relationship between a full-bleed moving image, very small interface type, and a restrained grid that sits on top of the image without ever becoming a conventional card layout. You build with semantic HTML, modern CSS, and a small amount of vanilla JavaScript. You do not reach for a component library, a utility framework, or a scroll library to imitate what a few dozen lines of state handling can do cleanly.

## Goal

Recreate the homepage of **Lumen Drift**, a fictional creative practice working across creative direction, stage design, lighting, projection mapping, and interactive installation. The page is not a long scrolling marketing site. It is one locked screen: a dark, full-viewport moving backdrop, a fixed header, four project titles arranged across the lower part of the screen, a short studio statement near the bottom, and two overlays — a numbered navigation menu and a showreel player — that open above the scene. Hovering or tapping a project title changes the backdrop to that project's moving image. The whole experience should feel like standing in a dark venue while the stage picture changes behind a sheet of glass printed with tiny white labels.

All brand names, project titles, artist names, places, and copy in this specification are fictional placeholders. Keep them fictional. Do not substitute real studio names, real performers, real venues, or real campaign names.

## Rules

- Build one homepage only. Navigation items may be present as links to fictional `.example` destinations, but do not build the destination pages.
- Every media area is a labelled placeholder box. Use a dark gradient, a subtle animated sheen, or a canvas-generated light pattern inside the box, with a visible label such as `[Placeholder: full-screen stage video — project 1]`. Never hot-link stock photography, never embed a third-party video, and never leave an empty black rectangle unlabelled during development; the label may be visually quiet (small, low-contrast, in a corner) but it must exist in the markup and be readable when inspected.
- Links and email addresses use `.example` domains only, for example `https://lumen-drift.example/work` and `studio@lumen-drift.example`. Never use a real domain.
- Do not replicate any cookie banner, consent bar, tracking notice, or marketing popup. None belongs in this build.
- Do not use any proprietary or named commercial typeface. Describe and implement type by character only: a clean grotesque sans for interface text and a matching monospace for numeric and technical labels, both from system stacks.
- Colour values below are measured values; use only the seven listed. Do not invent additional hex colours. Tints needed for overlays are made with opacity over black or over the off-white.
- Motion timings in §8A are evidence-based. Implement exactly the durations and easings given there. Where §8A says "not recorded", do not invent a number; either omit that motion or make it instantaneous and note the omission in a code comment.
- The page must work with a keyboard: project titles are real buttons or links, the menu and showreel controls are real buttons, overlays close with Escape, and focus is visible against the dark backdrop.
- Respect `prefers-reduced-motion`: backdrop crossfades become instant cuts, the entrance rise is removed, and placeholder sheen animation stops.
- No horizontal scrollbar at any width. The root scene is exactly one viewport tall on desktop and uses small-viewport units so mobile browser chrome does not cause jumping.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, no others:

- Near-black stage ground: `#000`
- Off-white interface ink: `#f7fcfe`
- Dark grey, for secondary text on light surfaces inside overlays: `#474a4d`
- Mid grey, for hairlines and inactive labels on light surfaces: `#c0c6c9`
- Pale mint-grey, for quiet panel fills: `#d4dcd6`
- Pale concrete, for the lightest panel fill: `#e6eae3`
- Signal red, used sparingly for a recording-style dot or an active marker only: `#ff2936`

The dominant impression is black and off-white. The greys, mint, and concrete tones belong to secondary surfaces that appear inside menus and player chrome; they must never turn the homepage itself into a light page. The red is an accent measured in the source system, not a brand colour to spread around: at most one small dot or marker on screen at a time, and it is acceptable to omit it from the homepage entirely if no element needs it. A black overlay at 40% opacity sits between the backdrop media and the interface at all times, so white type stays legible over bright placeholder imagery. Header hairlines, when shown, are off-white at roughly 20% opacity.

Type character:

- Primary interface sans: a neutral grotesque with tight apertures, used for navigation, project titles, and the studio statement. System sans stack.
- Monospace companion: a clean mono with even advance width, used for the loading percentage, timecode-style labels, index numbers where they should feel technical, and player metadata. System mono stack.
- Display/menu size: the large menu and heading style scales fluidly with viewport width. At the 1440px design width it is 36px type on a 30px line-height, weight 600, letter-spacing −0.04em. Implement as a fluid `clamp()` or viewport-relative size that lands on those values at 1440px and does not grow unbounded on very wide screens.
- Heading variant: 36px on 36px line-height at design width, weight 600, letter-spacing −0.04em.
- Interface paragraph: 12px on 14px line-height at design width. Bold variant weight 700, letter-spacing −0.01em; regular variant letter-spacing −0.02em. This tiny size is intentional and central to the design — do not "fix" it to 16px.
- Mono paragraph: 12px on 14px, letter-spacing −0.04em.
- Form/player text: 14px on 18px, weight 400, letter-spacing −0.02em.
- Preloader caption: 10px, line-height 1.05, uppercase, letter-spacing −0.01em.
- Almost everything is left-aligned, ragged right, with no centred paragraphs. The only centred element is the wordmark in the header.

Layout system: the design is authored against a 1440px reference width and scales proportionally. An 8-column grid underlies the page with a 12px-equivalent gutter and an 8px-equivalent outer margin at design width; gaps follow a small scale (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22px equivalents). In practice the homepage uses a 4-column division for the project row and footer, each column one quarter of the width, with 8px-equivalent inline padding inside each project cell. Corners are essentially square: radius 0 or 2px for panels, 999px only for pill-shaped player controls, 50% only for circular dots and icon buttons. There are no drop shadows on the homepage chrome; separation comes from the dark overlay, hairlines, and opacity differences.

## §2 Preloader

On first load a full-screen black preloader covers everything. It contains the fictional wordmark "Lumen Drift" as a drawn logotype or tightly tracked uppercase text, a short uppercase caption such as "Sometimes getting lost is the point." — replace with fictional copy in the same spirit, for example "Getting lost is part of the lighting plot." — and a loading readout in mono type showing a three-digit counter and a percentage, starting at `000` / `00%`. The wordmark and caption sit around the vertical centre; the counter sits with the caption block. As loading progresses the counter counts up, a second copy of the wordmark is revealed by a left-to-right clip, and then the whole black plane clips away upward (its bottom edge rises) to reveal the scene beneath, while the scene content settles into place. The preloader is a one-time entrance, not a recurring spinner: it must not reappear on project hover, menu open, or showreel open. If assets are instant placeholders, still run a brief, honest version of the sequence rather than flashing it for a single frame, and make sure keyboard and screen-reader users are not trapped behind it — the underlying content should be present in the DOM and the preloader marked decorative once dismissed. Exact preloader counter and clip durations were not separately isolated in rendered capture; see §8A for what is and is not recorded, and do not invent millisecond values for the counter itself.

## §3 Fixed header

A fixed header spans the full width at the top, above the backdrop and below overlays. It is transparent over the scene, with off-white type, and its container ignores pointer events except on its interactive children, so the backdrop area between controls stays clean. Padding is 8px-equivalent on the top and sides at design width.

Left cluster: a vertical stack of numbered page links in the bold 12px style — `1 Work`, `2 Archive`, `3 About`, `4 Contact` — each number separated from its word by a space, line-height tight enough that the four rows form a compact block in the top-left corner. The current page's link is full opacity; the others sit at reduced opacity and come to full opacity on hover or focus. Links point to `https://lumen-drift.example/work`, `/archive`, `/about`, and `/contact` respectively (all on the `.example` domain).

Centre: the wordmark, positioned just right of true centre (about 50.6% from the left on desktop), small — roughly 138px-equivalent wide at design width in the preloader, smaller in the header — rendered in off-white. It is a link home to `https://lumen-drift.example/`.

Right cluster: two controls. First, a filter/menu button whose resting label reads `| All |` in the bold 12px style, signalling that all project categories are shown. Second, a `Showreel` button in the same style at the extreme top-right. Both are text buttons with no visible box, border, or fill in their resting state; hover feedback is an opacity change only. On mobile the right cluster collapses to a single `Menu` button (see Responsive).

Below the header's first row, two dropdown layers can open, both revealed by a top-to-bottom clip (see §8A): a large navigation dropdown and a filter dropdown. The navigation dropdown lists six numbered destinations in the large 36/30 style — `1 Home`, `2 Work`, `3 Archive`, `4 About`, `5 Showreel`, `6 Contact` — each row full width, the active row full opacity and the rest dimmed, opening over a blurred dark backdrop (a strong backdrop blur, around 40px, where supported; a plain dark translucent fill is the fallback). The filter dropdown, opened from `| All |`, lists category filters in the same large style; the active filter is marked and choosing one updates the button label. Keep the fictional category list short and plausible for this studio: All, Creative Direction, Stage Design, Lighting, Projection Mapping, Interactive. Filtering may dim non-matching project titles rather than removing them, so the four-column rhythm never breaks.

## §4 Full-screen backdrop

The backdrop is a fixed, full-viewport media stage behind everything, black ground, overflow hidden, pointer-events none. It holds four stacked media layers, one per project, each filling the viewport with `object-fit: cover` behaviour. Only the active layer is visible (opacity 1, visibility visible); inactive layers are opacity 0 and visibility hidden. A permanent black filter layer at 40% opacity sits above the media and below the interface. On entrance, the whole media wrapper settles from a slight overscale (scale 1.2) down to scale 1 — see §8A for the measured duration and easing. When the active project changes, the incoming layer becomes visible above the outgoing one; do not add a long crossfade that was not measured — the measured behaviour is a visibility/opacity state change governed by the standard 300ms interface transition where a transition applies, and any additional fade you add must not exceed that. Each layer is a labelled placeholder: a dark, stage-like gradient composition (deep black edges, a soft beam or glow in the project's accent mood — cool white, warm amber described in words only, pale mint, or concrete grey) with a corner label `[Placeholder: full-screen stage video — <project title>]`. Give each of the four placeholders a visibly different composition so a reviewer can tell the backdrop changed: for example a horizontal beam sweep, a vertical light column, a scattered particle field, and a single spotlight cone. A slow, subtle drift or sheen inside the placeholder is welcome but must stop under reduced motion and must not be mistaken for a measured site animation; keep it clearly ambient.

There is also a small floating thumbnail element in the design system: fixed at the right edge, about 170×95px-equivalent at design width, its top at 43% of viewport height, black ground, hidden by default. It may appear as a preview chip when a project title is hovered on wide screens. Implement it as an optional enhancement: if shown, it displays the hovered project's placeholder in miniature with its title label; if you cannot verify its trigger behaviour, leaving it hidden is acceptable and preferable to inventing a distracting behaviour. It must never cover the project row.

## §5 Project index row

The main content occupies the full viewport height as a column: empty stage picture above, project index in the lower portion. On desktop the project row is a 4-column grid spanning the full width, each cell a project link styled as a text button. Each cell is full height of its row area, content vertically centred, left-aligned, with 8px-equivalent inline padding. Inside each cell, a text block about 164px-equivalent wide at design width holds two lines in the bold 12/14 style: the project title on the first line and a short descriptor (fictional collaborators or a one-line summary) on the second. Inactive projects sit at 50% opacity; the active project and any hovered or keyboard-focused project are at 100% opacity. Moving the pointer across the row therefore reads as a wave of brightening titles while the backdrop changes behind them. Clicking a project would navigate to its case page; here it links to a fictional `https://lumen-drift.example/work/<slug>` address.

The four fictional projects, in order:

1. **"Harbour of Static — Album Tour"** — descriptor: "Stage design and lighting for a fictional touring duo." Backdrop mood: stark silhouettes and waves of cool white light.
2. **"Dune Signal Festival"** — descriptor: "Live visuals for fictional performers Mara Venn, Kite Parade and Solo North." Backdrop mood: a layered cube of light over a desert-night ground.
3. **"Projection for a Jewellery Campaign"** — descriptor: "Mapped light across a fictional campaign shoot." Backdrop mood: precise beams tracing a necklace-like curve.
4. **"North Field Sessions"** — descriptor: "Real-time visuals for fictional artists June Harbor and The Relay." Backdrop mood: a single moving spotlight over haze.

Titles may wrap to two lines inside their 164px-equivalent measure; descriptors wrap beneath them. Do not add thumbnails, cards, borders, or background fills to the cells — the typography floating over the stage picture is the design. The entrance for this row is a rise-and-settle: the content starts offset downward by about 53px-equivalent and translates to rest (see §8A), with the footer statement performing the same rise.

## §6 Footer statement

A fixed footer strip sits at the bottom of the viewport, above the backdrop. On desktop it is a 4-column grid; the statement text occupies the third column, in a block about 165px-equivalent wide with 8px-equivalent inline padding, set in the bold 12/14 style in off-white. Fictional copy in the same register as the original, for example: "We're artists and engineers. We work with light, space, movement and code. We imagine things, then figure out how to make them work." You may keep that sentence structure with fictional wording; do not add contact details, social icons, copyright lines, or a sitemap to this strip — its emptiness around one small paragraph is deliberate. The statement rises in with the project row on entrance. On mobile it moves to the bottom-right corner as a compact block (see Responsive).

## §7 Showreel overlay

Clicking `Showreel` in the header, or the Showreel row in the navigation dropdown, opens a full-screen modal player above everything. The modal fades in with the standard interface transition (see §8A). Inside, a large 16:9 placeholder player area is centred, labelled `[Placeholder: showreel video — 02:10]`, with player chrome in the small styles: a play/pause text button, a mono timecode readout, a progress hairline, and a close button labelled `Close` in the bold 12px style at a corner. A small list of reel choices may sit at the left — for example `_ International Events Reel [02:10]` as the active item, with two fictional alternates such as `_ Stage Design Reel [01:45]` and `_ Projection Reel [01:20]` — set in mono/paragraph styles, the active item full opacity and the others dimmed; on mobile this list becomes a dropdown labelled `Showreels` that expands with a max-height transition (see §8A). The player does not need real video: a labelled placeholder with a working play/pause toggle that animates the timecode and progress hairline is sufficient, and it must not autoplay with sound. Closing returns focus to the Showreel button that opened it. The modal traps focus while open and closes on Escape. No part of the underlying page should scroll while it is open — the homepage does not scroll anyway, but the modal itself must not introduce a scrollbar on desktop.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed by one of those routes is marked "not recorded" and must not be given an invented duration. Loader, spinner, and consent artefacts are excluded from the genuine counts; no consent control was present or clicked during capture.

Rendered capture summary: desktop viewport 1440×900 produced 39 raw animation events, of which 24 were genuine started animations/transitions (the remainder were cancellation notices, including hover transitions interrupted mid-flight, whose shortened reported durations — approximately 3ms, 7ms, 36ms, and 117ms — are interruption artefacts, not design durations). Mobile viewport 390×844 produced 25 raw events, of which 14 were genuine (15 started, minus 1 mobile loading-indicator opacity transition excluded as a loader artefact; the rest were cancellations). Page height equalled viewport height in both captures, confirming the single-screen layout.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Backdrop media wrapper, on entrance after preloader | Scale from 1.2 to 1, fill both | 1000ms | cubic-bezier(0.75, 0, 0.25, 1) per keyframe | Rendered capture, both viewports; stylesheet keyframes scale(1.2)→scale(1) |
| 2 | Project index row, on entrance | Translate from +53px-equivalent vertical offset to 0 (slide-fade-in; opacity handled by fill) | 1200ms | cubic-bezier(0.75, 0, 0.25, 1) per keyframe | Rendered capture, both viewports; script literal duration 1.2 with same easing |
| 3 | Footer statement, on entrance | Same rise as row 2 | 1200ms | cubic-bezier(0.75, 0, 0.25, 1) | Rendered capture, both viewports; script literal |
| 4 | Project title, hover/focus/active change | Opacity 0.5 ↔ 1 | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture (repeated); stylesheet transition |
| 5 | Header page links, hover | Opacity change | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture (repeated); stylesheet transition |
| 6 | Showreel header button, hover | Opacity change | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture; stylesheet transition |
| 7 | Showreel modal, open | Opacity fade-in of modal, close button, and trigger state | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture, both viewports |
| 8 | Navigation/filter dropdown, open/close (mobile capture) | Clip-path inset from bottom-hidden to revealed, with visibility and header hairline opacity | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture (mobile); stylesheet clip-path transition |
| 9 | Menu icon graphic, toggle (mobile capture) | Transform (icon morph/rotate) | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture (mobile); one interrupted 36ms artefact excluded from design values |
| 10 | Showreel reel-list dropdown, expand (mobile capture) | Max-height expansion | 1000ms | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Rendered capture (mobile); stylesheet max-height 1s transition (a 20ms interrupted artefact also appeared and is not a design value) |
| 11 | Generic interface transitions (colour, fill, background, border, transform, background-size) | State change on hover/active/theme switch | 300ms | cubic-bezier(0.55, 0.085, 0.68, 0.53), or linear for colour/fill/background variants | Measured stylesheet only |
| 12 | Header background when switching to a light-header state | Background-colour change, delayed | 300ms after 1000ms delay | linear | Measured stylesheet only; not triggered on this dark homepage capture |
| 13 | Default component transition token | Unspecified property | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | Measured stylesheet token only |
| 14 | Linear transition token | Unspecified property | 500ms | linear | Measured stylesheet token only |
| 15 | Page-to-page transition overlay (leaving/entering routes) | Clip/progress variable sweep | 1200ms | quart-in-out character (script easing name) | Script literal only; not rendered on the homepage capture — implement only if you add route transitions, otherwise omit |
| 16 | Preloader counter count-up and black-plane clip-away | Counter 000→100, wordmark clip reveal, plane clips upward | not recorded | not recorded | Observed as structure and script progress variables, but no isolated rendered duration; do not invent milliseconds |
| 17 | Backdrop layer change on project hover | Visibility/opacity state swap | not recorded as a separate fade | — | State classes measured; no distinct crossfade duration isolated beyond row 4/11 transitions |
| 18 | Floating thumbnail preview appearance | Show/hide | not recorded | — | Element measured hidden by default; trigger not verified |
| 19 | Scroll-driven motion | — | not recorded | — | Page does not scroll; no scroll animation observed |
| 20 | Ambient placeholder sheen/drift (your addition) | Slow gradient drift | not recorded — your choice, keep subtle | linear | Not part of the measured site; remove under reduced motion |

Implementation notes for motion: entrance animations run once, fill both, and start only when the preloader dismisses, so the rise and the backdrop settle are seen together. Hover transitions must reverse cleanly mid-flight (standard CSS transitions do this; the interrupted artefacts in capture are exactly that behaviour). Do not add bounce, spring overshoot, parallax, magnetic buttons, or cursor followers — none were observed.

## Responsive

Breakpoints measured in the stylesheet: the main mobile breakpoint is max-width 575px; a landscape-phone band (100–1024px, landscape orientation) adjusts header and menu sizing; hover-capable fine-pointer rules apply from 576px up; larger adjustments exist at 1024px. Type and spacing scale fluidly with viewport width between breakpoints rather than jumping at many steps.

Desktop (above 575px, verified at 1440×900): as specified in §3–§6 — vertical numbered links top-left, centred wordmark, filter and Showreel top-right, four project columns across the lower screen, statement in the third footer column, no scrolling.

Mobile (575px and below, verified at 390×844): the header simplifies — wordmark at the top-left, a single `Menu` button at the top-right, and the numbered links move into the large dropdown. The project index becomes a single column: content is pushed down with top padding of about 43% of viewport height, and each project becomes a full-width row about 135px-equivalent tall (scaled), title and descriptor left-aligned with 12px-equivalent inline padding, so the four projects stack through the lower half of the screen over the backdrop. Tapping a project row activates its backdrop; the active row is full opacity, the rest dimmed. The footer statement leaves the grid and sits at the bottom-right, width max-content, offset 12px-equivalent from the right and 16px-equivalent from the bottom. The showreel modal's reel list becomes the `Showreels` dropdown described in §7. Large menu type scales down (32px on 26px line-height at the mobile reference), heading type to 24/24, while the 12/14 interface size is preserved proportionally. The scene remains exactly one small-viewport tall; the project stack must fit without scrolling at 390×844 — if a descriptor wraps to three lines, allow the row to grow and reduce the top padding rather than introducing page scroll.

Landscape phones: keep the desktop header arrangement but with the reduced menu sizing; ensure the project row does not collide with the footer statement at short heights by allowing the row area to compress vertically. Tablet widths between 576px and 1024px were not separately captured; the fluid scaling and four-column row are expected to carry through, but treat exact tablet composition as not verified and make conservative choices that preserve the desktop structure.

## What does not exist

- No scrolling homepage sections: no hero-plus-features stack, no services grid, no testimonials, no client logo wall, no news list, no newsletter form, and no conventional footer with columns of links. If you find yourself adding a section below the fold, stop — the design is one screen.
- No cards, thumbnails grid, or image tiles for projects on the homepage; projects are text over a shared backdrop.
- No search box, no language switcher, no theme toggle, and no account or login control in the header.
- No cookie banner, consent bar, or marketing popup of any kind.
- No custom cursor, cursor follower, or magnetic-button effect was observed; do not add one.
- No prices, budgets, visitor counts, or statistics are displayed, even though such fields might exist in a CMS behind a real site.
- No social-media icon row on the homepage.
- No headline hero statement in large type over the backdrop; the largest type on the resting homepage is the 12px interface text and the wordmark. Large type appears only inside the opened menu/filter dropdowns.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JavaScript is ideal). Structure it as: preloader overlay; fixed backdrop stage with four labelled placeholder layers and the 40% black filter; fixed header with left links, centred wordmark, right controls, and the two dropdown layers; main scene containing the project index row and footer statement; showreel modal; and a small script that (a) runs and dismisses the preloader, then triggers the entrance animations, (b) switches the active project and backdrop layer on hover, focus, and tap, (c) toggles the navigation and filter dropdowns with correct `aria-expanded` states, (d) opens and closes the showreel modal with focus management and Escape handling, and (e) drives the placeholder player timecode when playing. Use CSS custom properties for the seven palette values, the two easing curves from §8A, and the fluid size scale so the measured values appear once and are reused. Use semantic elements — `header`, `nav`, `main`, `button`, `a`, `dialog` or an equivalent modal pattern — and visible focus styles in off-white. Every placeholder label must be present in the DOM. All links use the fictional `.example` domain; the contact address, if shown inside the menu, is `studio@lumen-drift.example`.

## Verify

Before calling the build done, check each of the following and fix any failure:

1. At 1440×900 the page fills exactly one viewport with no scrollbar, the backdrop placeholder is visible under a 40% black filter, and all interface type is off-white and small (12px-equivalent), with the wordmark near centre-top.
2. Hovering each of the four project titles brightens it from 50% to full opacity in 300ms and changes the backdrop placeholder; the previously active title dims. Keyboard focus does the same.
3. On load, the black preloader shows the wordmark, caption, and mono counter, then clips away; the backdrop settles from scale 1.2 to 1 over 1000ms and the project row plus footer statement rise into place over 1200ms, both with the cubic-bezier(0.75, 0, 0.25, 1) easing.
4. The `| All |` filter and the navigation menu open with a 300ms clip reveal; choosing a filter updates the button label and dims non-matching projects without breaking the four-column rhythm.
5. `Showreel` opens the modal with a 300ms fade; the placeholder player is labelled, play/pause toggles the timecode, Escape and the Close button dismiss it, and focus returns to the Showreel button.
6. At 390×844 the header shows wordmark left and `Menu` right, projects stack as four full-width rows in the lower half, the statement sits bottom-right, the reel list is a `Showreels` dropdown expanding over 1000ms, and nothing scrolls or overlaps.
7. Only the seven listed hex values appear in the stylesheet; no proprietary font names appear anywhere; every link and email uses `.example`; no real brand, artist, venue, or campaign names appear; every media area carries a placeholder label; and no cookie or consent UI exists.
8. With `prefers-reduced-motion` enabled, entrance rise and backdrop settle are removed, project changes are instant, and placeholder drift stops, while all controls remain usable.
