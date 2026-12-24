---
title: Jonas Pellan Studio — Stacked Case Portfolio
sourceUrl: https://www.graz.io/
siteType: Portfolio
author: tole
tags: portfolio, branding, stacked-cases, scroll, minimal
---

# Jonas Pellan Studio — Stacked Case Portfolio

## Role

You are a senior front-end engineer rebuilding a one-page independent design-studio portfolio as a faithful structural and motion replica. All brand names, people, clients, and copy in this specification are fictional placeholders; keep them fictional. The layout, grid behaviour, colour system, typography character, and motion timings below are the measured substance of the piece and must be reproduced as specified.

## Goal

Build a single long scrolling page for a fictional independent branding consultant, "Jonas Pellan", whose portfolio is presented not as a grid of thumbnails but as a vertical stack of full case chapters. Each case chapter carries its own background colour, its own foreground colour, a giant case title, a short meta block (challenge, scope, duration, year), and a column of large imagery. As the visitor scrolls, chapters stack over one another: on wider screens each case wrapper is fixed at the top of the viewport offset while its content scrolls, titles stay pinned at measured heights, and the active chapter's colours take over the page. A minimal fixed navigation (single-letter logo, an Articles link, a hover Contact menu), a custom cursor label that follows the pointer over interactive elements, a pair of looping scroll chevrons, and a closing chapter complete the page. A secondary articles index and article reading view exist in the same shell; specify them as simple routes sharing the navigation and prose system, but the homepage stack is the centrepiece.

## Rules

- Fictional content only: the studio name, the four client names, all challenge sentences, and all body copy in this document are invented. Do not substitute real brands, real people, or real project names.
- Every email address and outbound link must use a `.example` domain (for example `hello@jonaspellan.example` and `https://social.example/jonaspellan`). Never use a real domain for fictional contact details.
- All imagery is a labelled placeholder box: a flat rectangle in the chapter's tonal range with a small centred caption naming what belongs there, such as "[Placeholder: brand identity board, 16:10]". No stock photos, no external image URLs, no generated imagery.
- No cookie banner, consent bar, marketing popup, newsletter modal, or chat widget exists in this design. Do not add one.
- Colour values given as hex in §1 are the complete permitted set. Do not introduce additional hex colours anywhere; derive dimmed text and hairlines with `color-mix` transparency from the chapter foreground, exactly as specified.
- Type is specified by character, not by named proprietary families: use a neutral grotesque sans with tight tracking for text, and a single custom display glyph for the logo letter. Do not name or load a commercial font.
- Motion timings are measured values. Use them exactly; where this specification says "not recorded", do not invent a duration — use a plain instant state change or the nearest measured sibling timing and note the substitution in a code comment.
- The page must work with JavaScript-driven scroll state but degrade to a readable stacked document if scripting fails: chapters in order, meta visible, images as placeholders with captions.

# Replica Specification

## §1 Palette and type

### Palette (measured, complete set)

The page is a sequence of colour chapters. The home chapter and the shell use a warm cream ground with near-black plum ink; each case chapter then swaps the whole page to its own pair. Seven hex values cover the system:

- Home background, warm cream: `#F7F1E8`
- Home text, near-black plum: `#05010C` (dimmed text is the same ink at 60% via an alpha/`color-mix` derivation, never a second grey hex)
- Case one background, pale sage: `#E7EFE8` (its foreground is a very dark blue-slate, described in words only)
- Case two background, pale lilac: `#E6CFE5` (its foreground is a deep aubergine, described in words only)
- Case three background, warm off-white: `#FCFBF8` (its foreground is a near-black blue-grey, described in words only)
- Case four background, deep plum-brown: `#221223` — the one dark chapter — with a soft pink-lilac foreground, described in words only
- Case five / closing background, pale grey-green: `#D8DFDF` (its foreground is a dark slate, described in words only)

Dimmed foregrounds are always the chapter foreground mixed toward transparent (roughly 48–64% strength depending on chapter). Hairlines are the foreground mixed to about 8% strength. Inline code chips in prose sit on black at about 6% strength. The custom cursor label is white text with `mix-blend-mode: difference`, so it inverts over every chapter without a colour change. Shadows under framed screenshots are extremely soft, warm-tinted, multi-layer, and barely visible — a large 38px/56px blur at about 2% opacity stepping down through six smaller layers; reproduce the softness, not a hard drop shadow.

### Typography

One grotesque sans carries everything. Character: neutral, slightly condensed-feeling grotesque, regular weight for body, bold only sparingly, antialiased, ligatures on, tight negative tracking that increases with size.

- Body text: fluid `clamp(1.0625rem, 1.0446rem + 0.0714vw, 1.125rem)`, line-height 1.8, letter-spacing −0.012em.
- Labels (navigation, meta): 14px below the first breakpoint, 16px above it, same line-height family.
- Caps style: uppercase with small-cap OpenType features (`c2sc`), letter-spacing about 0.0025em, 16px, used for eyebrows, meta headings, and the availability line.
- Lead paragraphs: 16px, rising to 20px then 24px at wider breakpoints, letter-spacing tightening to −0.033em, line-height easing from 1.8 toward 1.45, with 1.5em bottom margin.
- Headings: caps treatment at 20px, rising to 24px, line-height 1.45. There are no giant display headlines in the text system itself — scale drama comes from the case titles (below) and from whitespace.
- Article titles (prose meta): uppercase, weight 400, line-height 0.9, balanced wrapping, fraction OpenType feature on, 3rem rising to 4rem at the first breakpoint, centred.
- Logo: a single letter "P" set in a custom display face at weight variation about 50, line-height 0.5, minimum width 100px in the nav lockup, user-select none. In the article footer the same letter appears at 14px uppercase with 0.05em tracking, and its weight variation animates from 65 to 90 on hover (see §8A).
- Monospace is reserved for code in articles: a plain system mono stack, inheriting size.
- The spacing/size scale is a fixed ladder: 0, 4, 6, 12, 14, 16, 20, 24, 32, 56, 72, 112, 156 (px). Font sizes, spacing, and radii all draw from this ladder; the pill radius is 99em.

### Grid

The shell is a 12-column grid capped at 1800px: flexible outer margins (`minmax(0, 1fr)`) flank twelve columns of `1800px / 12` maximum each, with named lines for bleed (full-width), start, and end. Content normally sits inside the twelve columns; full-bleed elements span bleed-start to bleed-end. Breakpoints are 38em, 68em, and 90em. Below 38em case wrappers use a 10-column grid; at 68em they switch to 12 columns. Overscroll bounce on the vertical axis is disabled. The scrollbar is a slim 5px custom bar, transparent track, thumb in foreground mixed to 50% (40% on hover, pointer cursor).

## Fixed navigation and contact menu

A fixed top bar spans the grid as a subgrid. Left: the single-letter logo. Centre-left: an "Articles" text link (hidden below 38em, flex above it, baseline-aligned, 0.6em gap), accompanied — only when the newest article is recent — by a tiny "New" tag: uppercase, 0.5rlh size, 0.025em tracking, foreground mixed to 60% strength, trimmed cap-height text box. Right (or left-aligned on wider screens): a "Contact" label that opens a dropdown on hover/focus, not on click.

The dropdown is a small panel, 148px wide on small screens and 120px above the first breakpoint, absolutely positioned below the label, with a background-coloured backing card offset by −16px, 1em radius on small screens (square above), and a 1px hairline ring only on small screens. Inside, a bulletless list: "Email" (click-to-copy behaviour, see below), "Social" (external link to a `.example` address), "Résumé" (external link), a 1px hairline rule, and a dimmed caps line "Available" followed by a computed availability date. The panel and its rows animate as one staggered group (§8A). The trigger region suppresses text selection and shows a pointer cursor; the panel itself restores the default cursor.

The Email row copies `hello@jonaspellan.example` to the clipboard on click and reveals the word "copied" inline after it: the suffix expands from max-width 0 to 8ch while fading in, the two properties cross-delayed by 300ms so width and opacity hand over smoothly, then collapses in reverse order (§8A).

## Custom cursor label

Above 38em only, a fixed 12px label follows the pointer: white text, 2px by 8px padding, 3px radius, tabular numerals, `mix-blend-mode: difference`, pointer-events none, will-change transform, isolated stacking, z-index at the very top. It rests at opacity 0 and rises to 0.75 opacity when hovering an interactive target that supplies a label (for example a case title or a framed image). Below 38em it is display:none. The native cursor is not hidden by this layer; the label is an annotation, not a replacement pointer.

## Home chapter (opening)

The first chapter is the introduction and hides its case meta. On the cream ground, the visitor meets the consultant's positioning in lead type: a short statement that this is an independent design consultancy focused on branding, digital design, and careful implementation (write equivalent fictional copy), followed by supporting lines naming services in caps eyebrows. The chapter occupies the first viewport-height segment of the stack; its title block follows the same pinned-title mechanics as the cases so the transition into case one is seamless. At the bottom of the opening viewport, centred in the grid, sit two stacked chevron glyphs (10×10px, 1.2px stroke, chevron path) inside a pill hit-area, looping a falling fade (§8A); the second chevron is delayed 2s behind the first. The chevron control is hidden entirely on viewports shorter than 840px, fades to 50% opacity on hover, and clicking it smooth-scrolls to the next chapter position. Once clicked, it fades itself out.

## Case chapters (the stack)

Four fictional cases follow in order, then a closing chapter. Invent client names in this spirit: a hiring-platform rebrand, a conference identity, a finance brand, a tax-software brand — each with a one-sentence challenge, a scope list of two or three items, a duration ("3 months + retainer" style), and a year. Do not reuse any real company name.

Mechanics, measured from the stylesheet:

- Each case section is full width. Below 38em it is position:relative in normal flow. At 38em and above the section becomes position:fixed with its top at 100% (parked below the viewport) and the inner wrapper is fixed at top:100vh, so chapters are revealed by the scroll-driven transform the script applies; the wrapper is capped at 1800px, pointer-events none at wrapper level with pointer-events auto restored on the title block.
- The title block spans all 12 columns on small screens, 10 columns from 38em, and a per-case grid column from 68em (each case starts at a different column — first case column 1 spanning 11, second column 2 spanning 11, third column 3 spanning 10, fourth column 4 spanning 9 — creating a descending diagonal rhythm down the stack), narrowing by one span at 90em for the first two cases.
- The case title itself is a large wordmark-like heading in a 180px-high block on small screens, 300px from 38em, its top offset computed per case by script. Title text is the fictional client name set very large; exact rendered size is script-fitted to the column width (fit-to-width behaviour: the title scales so the longest case name fills its measure). Rendered pixel size is not recorded; implement fit-to-width scaling and keep the 180px/300px block heights.
- Behind the content, a background panel in the chapter colour fills the wrapper: absolutely positioned at the bottom, height `calc(100% - 178px)` on small screens and a script-computed height from 68em, z-index −1.
- Case content (meta + imagery) fades via opacity: a 200ms opacity transition, with the resting opacity script-driven from 68em up (content dims as the next chapter covers it), and a 5vh bottom margin.
- Meta block per case: challenge sentence in lead type, then scope items, duration, and year in label/caps styles. Home and closing chapters hide this meta entirely.
- Imagery column: large placeholder boxes at natural aspect ratios (script supplies width/height ratio per image), full column width, images fade from opacity 0 to 1 when loaded (duration not recorded — the loaded/loading classes swap opacity with no measured transition in the stylesheet; use an instant swap or a short fade and mark it as substituted). Some images sit inside a browser-chrome frame: a 48px top margin, a decorative border-image frame with 330px border widths and 256px outset, inner image radius `max(4px, 0.15em)`. Others sit inside a device frame: white backing, 29px radius, 15px padding, border-image frame with 373px by about 237px border widths. Image rows place two placeholders side by side with a configurable gap; below 38em an odd last item spans the full row, and from 38em the row uses a per-row column count.
- Each chapter's foreground/background pair recolours everything inside it, including navigation-adjacent elements and the scrollbar thumb, via CSS variables for text, dimmed text, and background.

## Closing chapter and back-to-top

The final chapter hides its meta, sits at the fourth case's grid position (column 4, span 9), and carries a short sign-off in lead type with the contact email repeated as a copy-to-clipboard row. A fixed bottom bar (200px tall, max-width 1800px, centred, pointer-events none except its control, mix-blend difference below 68em) holds a back-to-top control that appears after scrolling past one viewport height: the logo letter with an "Up" caps label that starts translated −34px and transparent, both transitioning over 600ms ease; on hover the letter's weight variation rises to about 86 and the "Up" label settles into place at full opacity. Clicking smooth-scrolls to the top and resets the URL path to `/`. Exact show/hide fade duration for the bar itself is not recorded.

## Articles index and article view (secondary routes)

Two further routes share the shell. The articles index lists essays (fictional titles, dates) under the same navigation, with an RSS link (label "RSS", 200ms ease transition on all properties, dimmed text) and the "New" tag logic. The article view is a prose column: a centred meta block (logo letter, uppercase balanced title at 3rem/4rem, dimmed uppercase links with hairline underlines that strengthen on hover over 100ms), then prose on the subgrid — text in columns 3/13, narrowing to 5/11 from 68em; pictures likewise, with a full-bleed variant spanning start/end with 5rlh vertical margins. Prose rhythm is set in root line-height units: paragraphs at 2rlh line-height in dimmed text, headings with 2.5rlh space before and 0.5rlh after, lists with "·" markers in dimmed tabular small caps, asides in the right margin from 68em (column 12 to end) at 0.75rlh, hairline rules spanning bleed to bleed, highlighted text in small caps with transparent background, and inline code chips as described in §1. A "‹ All articles" back link returns to the index. An email subscribe form may appear at an article's end (labelled input, validation messages, success message); keep it plain and fictional, posting nowhere.

## §8A Motion Table

Evidence note (re-capture 24 Dec 2026, allowlist CDP, scroll + hover only): desktop (1440×900) raw 566, genuine 566; mobile (390×844) raw 475, genuine 475 — zero consent/loader/spinner/banner artifacts to exclude in either viewport, errors empty in both. Click targets 0 and gate targets 0 in both viewports, so no consent or cookie control was clicked or hovered as a target; hover targets were links and images only (106 desktop, 45 mobile). Capture therefore verifies the scroll-, load-, and hover-driven timings below; click-triggered rows (Email copy, chevron click, back-to-top click) were not exercised by the capture and remain measured from the page's own stylesheet and script literals, as do the secondary-route rows. Anything not measured in capture or stylesheet/script is marked "not recorded" rather than estimated. Capture-measured duration families: 100ms ease, 200ms ease, 200ms cubic-bezier(0.4, 0.1, 0.01, 0.99), 300ms cubic-bezier(0.25, 0.1, 0.35, 1), 500ms cubic-bezier(0.83, 0, 0.17, 1), 500ms ease-out, 900ms ease, 1000ms cubic-bezier(0.83, 0, 0.17, 1), and (desktop only) the 4000ms chevron loop with 2000ms second-chevron delay; the chevron loop was not observed on mobile.

| # | Trigger | Element | Effect | Duration / easing (measured) |
|---|---------|---------|--------|------------------------------|
| 1 | Page load / scroll into view | List rows (meta, contact menu, prose lists) | Fade in while rising 4px (opacity 0→1, y 4→0) | 500ms, cubic-bezier(0.83, 0, 0.17, 1); parent staggers children by 19ms with optional delay-children |
| 2 | Hover/focus on Contact | Dropdown panel + rows | Panel fades in, pointer-events switch on; rows stagger | 300ms panel fade; 35ms stagger between rows; children animate after parent (`when: afterChildren`); hide is a plain 300ms fade |
| 3 | Click Email row | "copied" suffix | Expands max-width 0→8ch and fades in, cross-delayed | 500ms ease each property, 300ms delay on the trailing property; reverse order on collapse |
| 4 | Idle, opening viewport | Two scroll chevrons | Loop: fade in while dropping from −8px to 0 at 50%, out to +8px at 100% | 4000ms infinite, cubic-bezier(0.1, 0.82, 0.165, 1), fill backwards; second chevron delayed 2000ms |
| 5 | Hover chevron control | Chevron pill | Opacity to 0.5 | Not recorded (no transition literal measured); instant or substituted short fade |
| 6 | Click chevron | Page + control | Smooth scroll to next chapter; control fades itself out | Scroll behaviour smooth (duration not recorded); control opacity swap not recorded |
| 7 | Scroll | Case chapters | Chapters stack/cover; content opacity script-driven as next chapter arrives | Content opacity transition 200ms (easing not recorded, default ease); scroll-linked transform itself is direct manipulation, no duration |
| 8 | Hover link in article meta / prose | Underline | Underline colour from transparent to foreground at 8% strength, offset 0.25em, thickness 0.01em | 100ms ease |
| 9 | Hover footer logo letter | Letter glyph | Colour shift + weight variation 65→90 | Colour 100ms ease; font-variation-settings 200ms ease |
| 10 | Pointer over labelled target | Custom cursor label | Fades to 0.75 opacity; follows pointer by transform | Opacity 100ms ease; follow is direct, no lag literal recorded |
| 11 | Scroll past 100vh | Back-to-top bar | Control becomes available; "Up" label and logo letter transition | Label/logo 600ms ease (all properties); bar show/hide duration not recorded |
| 12 | Hover back-to-top | "Up" label + letter | Label settles from −34px/transparent; letter weight variation to ~86 | 600ms ease |
| 13 | Click back-to-top | Page | Smooth scroll to top, URL reset to `/` | Smooth behaviour; duration not recorded |
| 14 | Image finishes loading | Placeholder/photo | Opacity 0→1 class swap | Not recorded |
| 15 | Accordion row (article FAQ, if present) | Panel | Height 0→auto with fade; chevron/state swap | 300ms, cubic-bezier(0.83, 0, 0.17, 1) for one measured variant; a second measured variant is 200ms cubic-bezier(0.16, 1, 0.3, 1) with 150ms exit — apply per component as noted in code |
| 16 | Tooltip/popover (article view) | Floating label | Fade + rise 4px, centred −50% x | Durations measured in script as 300ms-class transitions; exact per-element mapping not recorded |
| 17 | RSS link hover | Link | All-property transition | 200ms ease |
| 18 | Route change | Page | Chapter/meta state resets; no page-transition literal measured | Not recorded |
| 19 | Scroll (capture-measured, both viewports) | Chapter wrappers / content blocks | Chapter stack transitions as chapters cover one another | 300ms, cubic-bezier(0.25, 0.1, 0.35, 1), fill both; some chapters delayed 200ms |
| 20 | Scroll (capture-measured, both viewports) | Chapter content blocks | Long rise/fade as a chapter settles | 1000ms, cubic-bezier(0.83, 0, 0.17, 1) |
| 21 | Scroll (capture-measured, both viewports) | Content blocks | Short settle transition | 200ms, cubic-bezier(0.4, 0.1, 0.01, 0.99) |
| 22 | Scroll (capture-measured, both viewports) | Content block (twice per viewport) | Slow fade/settle | 900ms ease; a related 500ms ease-out variant was also captured |
| 23 | Hover link/image (capture-measured, desktop; mobile hover produced no 100ms family) | Link underline / label pseudo-element | Underline/label state change | 100ms ease and 200ms ease on pseudo-elements |

Library-default spring values present in the script bundle are framework defaults, not site-authored motion, and are deliberately not specified here. No keyframe animations exist in the stylesheet; the chevron loop (row 4) is the only infinite animation. There is no marquee, no parallax literal, no autoplaying media, and no loader animation in the measured evidence.

## Responsive

- Below 38em (about 608px): case sections are in normal flow (relative, not fixed), title blocks span all 12 columns with 180px title height, background panel height is `calc(100% - 178px)`, the Articles nav link and custom cursor are hidden, the contact dropdown is 148px with rounded backing card and hairline ring, image rows are two-up with an odd last item full-width, article titles are 3rem, labels 14px.
- 38em and above: the fixed stacking mechanics engage (section fixed at top 100%, wrapper fixed at 100vh), title height 300px, title span 10 columns, Articles link and cursor label appear, dropdown narrows to 120px square-cornered, image rows use their configured column count, article titles 4rem, labels 16px.
- 68em and above (about 1088px): case wrappers switch from 10 to 12 columns, per-case title grid columns apply (the diagonal rhythm), case content opacity becomes script-driven, background panel height becomes script-computed, prose narrows to columns 5/11 with asides in the right margin, back-to-top bar drops its difference blend.
- 90em and above (about 1440px): first two cases' title spans narrow by one column; lead type reaches 24px.
- Short viewports (max-height 840px): scroll chevrons are hidden regardless of width.
- Mobile is therefore a straightforward stacked document — chapters in order, meta under each title, imagery full-width — while desktop is the pinned stacking composition. Both must present identical fictional content and chapter colours.

## What does not exist

- No cookie/consent banner, no marketing popup, no newsletter modal on the homepage, no chat widget, no toast system beyond the inline "copied" suffix.
- No thumbnail grid, no filter/sort controls, no search, no pagination on the homepage.
- No hero video, no WebGL/canvas scene, no marquee, no autoplaying carousel in the measured evidence.
- No dark-mode toggle: chapter colours are the colour system; the one dark chapter is a case, not a theme.
- No pricing, no services price list, no testimonial carousel, no logo wall in the measured structure.
- No footer sitemap: the closing chapter plus the fixed navigation carry all contact paths.
- No real client names, real person names, real email addresses, or real outbound domains anywhere in the build.

## Build

Build as a single-page app or a static page with a small script; either is acceptable if the mechanics match. Structure: shell grid wrapper (1800px cap, named bleed/start/end lines) → fixed navigation (logo, Articles, Contact dropdown) → custom cursor label element → main stack of chapters (home, four cases, closing), each chapter a section containing a wrapper, title block, background panel, meta block (hidden for home/closing), and imagery column of labelled placeholder boxes (some browser-framed, some device-framed, some in two-up rows) → fixed back-to-top bar. Secondary routes for articles index and article prose share the shell and navigation.

Implement scroll state with a scroll listener plus requestAnimationFrame: compute each chapter's progress, translate fixed wrappers into place from 38em up, set the active chapter's CSS variables (text, dimmed text, background) on the root, drive case-content opacity from 68em up, and toggle the back-to-top bar past one viewport height. Below 38em, skip the fixed mechanics and let chapters flow. Fit case titles to their column measure by scaling font size to width. Wire the contact dropdown on hover/focus with the staggered fade, the email copy interaction with the cross-delayed suffix, the chevron loop and click-to-next-chapter, the cursor label following the pointer over labelled targets, and smooth scrolling for chevron and back-to-top. Respect `prefers-reduced-motion` by disabling the chevron loop, stagger rises, and smooth scrolling (an accessibility addition; the measured page's own reduced-motion handling is not recorded).

## Verify

- Header and content audit: fictional names only; every email/link on a `.example` domain; no real brand, person, or client name anywhere; placeholders labelled, no external images.
- Colour audit: exactly the seven §1 hex values appear in the codebase; all dimming/hairlines derive via `color-mix` or alpha; chapter order and pairs match §1, including the single dark chapter.
- Grid audit at 390×844, 768px, 1200px, and 1440×900: shell cap 1800px, breakpoints at 38em/68em/90em, title spans and the diagonal per-case columns, 180px/300px title heights, prose columns 3/13 → 5/11.
- Motion audit against §8A rows 1–4 and 7–13 with a stopwatch or animation inspector: 500ms rise with 19ms stagger, 300ms dropdown with 35ms stagger, 500ms/300ms cross-delayed "copied", 4000ms chevron loop with 2000ms offset and 840px height cutoff, 200ms case-content opacity, 100ms underlines and cursor fade, 200ms logo weight shift, 600ms back-to-top label.
- Interaction audit: contact dropdown opens on hover/focus and closes on leave; email copy writes the `.example` address and shows "copied"; chevron click advances one chapter and hides the control; back-to-top appears only after 100vh and returns to top resetting the path; cursor label appears only above 38em at 0.75 opacity with difference blend.
- Absence audit: no banner, popup, modal, marquee, canvas, or extra hex colour has crept in; page remains readable with scripting disabled.
