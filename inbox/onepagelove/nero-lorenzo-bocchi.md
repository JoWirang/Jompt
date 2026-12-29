---
title: Umbra — Monochrome Photo Journal
sourceUrl: https://shotoniphone.lorenzobocchi.com
siteType: Portfolio
author: tole
tags: photography, monochrome, portfolio, canvas, minimal
---

# Umbra — Monochrome Photo Journal

## Role

You are a front-end developer and interaction designer rebuilding a quiet, full-viewport monochrome photography journal. Treat the page as an exhibition room rather than a conventional marketing page: the photographs occupy the whole screen, the interface is reduced to a few floating pill-shaped controls, and every label, caption, and paragraph is fictional placeholder copy written for this specification.

## Goal

Build one immersive homepage for a fictional photographer, Mara Vell, who publishes an ongoing black-and-white journal of streets, journeys, and ordinary moments. A visitor should be able to watch the photographs drift past, drag through them, switch between four arrangements of the same collection, jump to two sibling views (an index and an atlas), open a long-form statement panel, and toggle between light and dark themes — all without scrolling a conventional page, seeing a sales pitch, or meeting a form.

## Rules

- Fictionalise everything: the journal name, the photographer, the studio, the places, the captions, and all body copy in this document are invented and must stay invented in the build.
- Keep the experience monochrome. Photographs, interface, and type use only black, white, and greys; do not introduce a chromatic accent colour anywhere in the main experience.
- Media are labelled placeholder boxes only. Each photograph is a grey placeholder rectangle carrying a short label such as "Placeholder photograph — harbour steps, morning"; never hotlink or invent a real image URL.
- Any email address or external link uses a `.example` address, for example hello@umbra.example or https://studio.example. Never use a real domain.
- Do not build a cookie banner, consent dialog, newsletter popup, login gate, checkout, comment system, or search box. None of these belong to this homepage.
- Motion timings come only from the measured values in §8A. Where a duration is marked "not recorded", choose a restrained implementation and label it as your own choice rather than presenting it as observed.
- Respect reduced-motion preferences: the drifting arrangement stops, letter entrances are removed, and panel transitions collapse to short fades, as specified below.
- Keep every control reachable by keyboard, with visible focus states and honest pressed/selected states on the arrangement and theme switches.

# Replica Specification

## §1 Palette and type

The palette is a measured grey scale, used in both themes. The dark theme is the default presentation: a near-black ground, off-white titles, and layered charcoal surfaces for the floating controls and the statement panel. The light theme inverts the same scale onto a pale grey ground with near-black titles. Use at most these seven measured values:

- Near-black ground and darkest surface: #000
- Dark background grey: #1a1a1b
- Raised dark surface: #232425
- Dark border and support surface: #424344
- Muted support text grey: #b2b6b8
- Pale light-theme ground: #f7f7f7
- Off-white title colour on dark: #fdfefe

Floating pills and the statement panel are not flat fills: they are the background colour mixed with roughly six percent of the title colour, so they read as a slightly lifted tone of whatever ground they float over, in either theme. Borders are hairlines one step lighter than their surface. The selected segment of a switch is filled with the main surface colour (near-black on dark, near-white on light), and its label takes the contrasting title colour. Secondary text, badges, and captions sit at reduced opacity or in the muted support grey; nothing on the page is saturated.

Type is a clean, neutral grotesque sans with tight tracking on display sizes, paired with a monospace of the same neutral character for numerals, counters, and small technical labels. No serif is used anywhere. Display type is light in weight (around 300) and enormous: the journal wordmark behind the photographs is drawn as oversized custom letterforms rather than set as text, occupying roughly half the viewport height. The statement heading is a large title size (about 32px on desktop, scaling down through the breakpoints), body copy is 16–18px with ample line height, control labels are about 14px, and overline or badge text is about 12px. Numerals are tabular so the loading counter does not jitter as it counts. Letter-spacing is slightly negative on large headings and normal elsewhere; labels are sentence case, never shouted in all caps.

## §2 Loading cover

The page opens behind a full-screen cover in the main surface colour. Centred on it, the journal wordmark appears as very large letterforms at half opacity, each letter rising into place with a slight skew, staggered one after another. A small tabular counter in monospace shows loading progress as a percentage, fading in shortly after the letters begin. When loading completes, the letters leave upward with a stronger skew and fade, and the cover itself slides away to reveal the gallery already in motion beneath. A safety behaviour guarantees the cover never traps the visitor: if anything stalls, the cover hides itself after a fixed interval and stops intercepting pointer events. Under reduced-motion preferences the letter choreography is removed and the cover simply disappears. The cover contains no logo lockup, no tagline, no button, and no progress bar — only the wordmark and the counter.

## §3 Fixed chrome — top bar

A fixed bar floats over the gallery at the top of the viewport with 16px padding, laid out as two columns: identity on the left, navigation on the right. The bar itself ignores pointer events except on its controls, so dragging the photographs works right up to the edges of the screen.

On the left sits a small pill button carrying the journal name, "Umbra", preceded by a two-stroke icon that morphs into a close cross when the statement panel is open. This button is the only way into the long-form text; it announces its expanded state and can be triggered from the keyboard with a single-letter shortcut. Its label uses the rolling-letter hover described in §5.

On the right sits a pill-shaped segmented switch with three destinations: Stream (the current homepage), Index, and Atlas. Stream is shown as the selected segment. Each item is a link with an icon and a rolling label; the selected segment is a filled pill that slides between items rather than snapping. These two sibling views are separate pages and are out of scope for this build beyond rendering the switch with Stream selected; their links may point to https://umbra.example/index and https://umbra.example/atlas.

## §4 The photograph stream

The main area is exactly one viewport tall with no page scroll. Behind everything, centred, the oversized wordmark letterforms sit at low contrast against the ground, half the viewport height tall, non-interactive and unselectable, so the photographs pass in front of the name of the journal. The photographs themselves are rendered on a full-screen canvas layer with a grab cursor; pressing and dragging moves through the collection with a grabbing cursor while held, and touch dragging is captured by the canvas rather than scrolling the page. Placeholder photographs in the build are grey rectangles of varied aspect ratios, each labelled with a fictional caption such as "Placeholder photograph — tram window, rain" or "Placeholder photograph — stairwell, noon shadow". Captions, where shown, pair a title with a quieter location line at half opacity. The stream has no headline, no subheading, no call to action, and no visible scrollbar; the photographs and the wordmark are the entire composition. The exact drag physics — inertia, damping, and how photographs wrap or recycle — are not recorded in the measured evidence, so implement a smooth, damped drag and label those choices as your own.

## §5 Arrangement switch

At the bottom right, fixed 16px from each edge, a second pill switch chooses how the collection is arranged: Ribbon, Salon, Path, or Wander. Ribbon is selected by default. The switch is a 40px-tall pill with 4px internal padding; the selected segment is a filled pill behind the active label that slides and resizes to fit, and each label is a button with a pressed state. Hovering any label rolls its letters: each letter translates upward in sequence, revealing an identical copy of the word from below, staggered letter by letter, so the word appears to tumble in place. The same rolling treatment applies to the identity button and the top navigation items. Switching arrangement re-lays the same photographs: Ribbon is a single horizontal band of images drifting slowly and endlessly sideways; the other three arrangements redistribute the photographs across the canvas in looser compositions. The precise geometry of Salon, Path, and Wander is not recorded, so keep them as plausible redistributions of the same placeholder set and say so in code comments. In Ribbon, the band is built from a duplicated list so the loop is seamless, items are about 30 percent of viewport height wide with 16px gaps, and under reduced-motion preferences the drift stops and the band becomes manually scrollable instead.

## §6 Statement panel

Activating the identity button opens a statement panel anchored to the top-left, inset 16px from the corner, half the viewport wide on desktop and never taller than the viewport minus its insets. It has 24px rounded corners, the lifted mixed-tone surface, and its own internal scrolling with contained overscroll. It opens with a clip-path reveal expanding from the top-left corner, as if the panel unfolds from the button; closing reverses the clip more quickly. Inside, ample padding (about 80px top, 64px sides on desktop) frames a single column: a large heading, "The quiet dark of ordinary days.", followed by several short paragraphs of fictional first-person copy about why the photographer works without colour, how a small always-carried camera replaced heavier equipment, and how the journal has followed her between cities. Paragraphs rise and fade in one after another with a springy ease once the panel opens. A pull-quote line stands apart from the body: "Removing colour is not removing life. It is deciding what to keep." The footer pairs a circular avatar placeholder, labelled "Placeholder portrait", with the photographer's name, Mara Vell, her role, and a fictional studio link, https://studio.example, underlined only on hover; a signature-style wordmark sits opposite. The panel is a dialog-like region with a labelled heading, it can be closed from the same identity button whose icon has become a cross, and under reduced-motion preferences the clip reveal is replaced by a short fade and the paragraph stagger is removed.

## §7 Theme and social corner

At the bottom left, fixed 16px from each edge, a small cluster holds two circular controls. The first is a theme switch: a pill with light and dark options presented as radio choices, a sliding highlight behind the active option, and a small keyboard-shortcut hint rendered as a key cap. Toggling swaps the whole grey scale between the dark default and the light theme; the wordmark, pills, panel, and captions all invert together, and the photographs remain monochrome in both. The second control is a circular social link button, 40px across, carrying a simple camera glyph at half opacity that reaches full opacity on hover or focus; it points to https://social.example/umbra. Neither control has a text label visible on screen, so both need accessible names: "Colour theme", "Light", "Dark", and "Social profile".

## §8A Motion Table

Rendered CDP capture was completed at 1440×900 and 390×844 (genuine events, excluding loader, spinner, consent and popup artifacts and canceled events: 36 desktop, 32 mobile). Every duration below is a measured CDP value from that capture; motion the capture did not observe is marked "not recorded" and must not be invented. The loading-cover rows were measured in the capture but are excluded from the genuine-event count as loader motion.

| Element / trigger | Effect | Duration | Easing / delay | Evidence |
| --- | --- | --- | --- | --- |
| Loading cover letters, on load | Rise into place, fade in | 1100ms | cubic-bezier(0.16, 1, 0.3, 1); delay 350ms + 80ms per letter | CDP desktop + mobile |
| Loading cover letters, on leave | Exit upward, fade out | 750ms | cubic-bezier(0.7, 0, 0.84, 0); delay 50ms per letter | CDP desktop + mobile |
| Loading counter, on load | Fade in | 600ms | ease; delay 200ms | CDP desktop + mobile |
| Loading cover safety hide | Cover hides and stops intercepting input | 0ms after 8000ms | — | CDP desktop + mobile |
| Wordmark letters behind gallery, on enter | Rise into place, fade in | 900ms | cubic-bezier(0.16, 1, 0.3, 1); delay 60ms per letter | CDP desktop + mobile |
| Ribbon arrangement band | Endless sideways drift | not recorded | not recorded | — |
| Switch selected pill (both switches) | Slides and resizes to the active segment | not recorded | not recorded | — |
| Identity pill background, on state change | Background colour transition | 200ms | linear | CDP desktop |
| Rolling label letters, on hover | Each letter rolls up revealing its duplicate | 500ms | cubic-bezier(0.16, 1, 0.3, 1); stagger 18ms per letter | CDP desktop |
| Switch item label colour, on hover/selection | Colour crossfade | not recorded | not recorded | — |
| Statement panel, opening | Clip-path expands from top-left corner | 700ms | cubic-bezier(0.16, 1, 0.3, 1) | CDP desktop + mobile |
| Statement panel, closing | Clip-path contracts to top-left, then hides | 336ms measured on reversal; visibility flips after 350ms | cubic-bezier(0.55, 0, 1, 0.45) | CDP desktop |
| Statement items, on open | Fade in while rising | 500ms opacity, 700ms translate | ease for opacity; spring-like linear() curve for translate; delay 200ms + 60ms per item | CDP desktop + mobile |
| Identity button icon, opening | Two strokes translate and rotate into a cross | 550ms translate, 350ms rotate | spring-like linear() curve, 80ms delay; cubic-bezier(0.33, 0, 0, 1) | CDP desktop |
| Identity button icon, closing | Cross relaxes back to parallel strokes | 250ms translate, 600ms rotate | cubic-bezier(0.33, 0, 0, 1); spring-like linear() curve, 60ms delay | CDP desktop + mobile |
| Theme switch highlight | Slides between light and dark options | not recorded | not recorded | — |
| Theme switch container, on toggle | Background colour change | 0ms | ease | CDP desktop + mobile |
| Social button glyph, on hover/focus | Opacity change | 200ms | ease | CDP desktop + mobile |
| Studio link underline, on hover | Underline colour fades in | not recorded | not recorded | — |
| Top progress hairline, when active | Opacity in and out | not recorded | not recorded | — |
| Page transition, leaving | Content lifts, skews, fades | not recorded | not recorded | — |
| Page transition, arriving | Content settles, fades in | not recorded | not recorded | — |
| Pointer-trail photograph, appearing | Drops into place, fades in | not recorded | not recorded | — |
| Pointer-trail photograph, expiring | Lifts, skews, fades out | not recorded | not recorded | — |
| Pointer-trail photograph, quick fade | Opacity to zero | not recorded | not recorded | — |
| Canvas drag inertia and wrapping | Damped dragging through the collection | not recorded | not recorded | — |
| Arrangement change (Ribbon/Salon/Path/Wander) | Photographs redistribute | not recorded | not recorded | — |
| Theme colour crossfade of the whole page | Grey scale inverts | not recorded | not recorded | — |

## Responsive

Measured breakpoints are 1200px, 768px, and 480px. Type scales down in steps at each: the largest title size moves from about 72px on wide screens toward 64px, then 56px, then 40px, then 32px at the narrowest step, with body copy dropping from 16px to 14px at small sizes and control labels staying near 14px so the pills remain tappable. The statement panel is half the viewport wide on desktop; at the tablet step it becomes the full viewport width minus its insets, its padding tightens from 80/64px to 64/48px, and at the phone step the inset shrinks to 8px, padding becomes 64px top, 24px sides, 32px bottom, gaps narrow, and the footer stacks vertically with the signature below the author block. The wordmark behind the gallery is sized from the viewport — roughly half the viewport height, capped by width — so it never overflows horizontally on a narrow phone. The top bar keeps identity left and navigation right at all widths; the arrangement switch stays bottom-right and the theme/social cluster bottom-left, both clear of the canvas drag area. Hover-only behaviours (rolling letters, glyph opacity) are gated behind hover-capable pointers, and touch dragging on the canvas does not scroll the page. Rendered capture at 1440×900 and 390×844 verified the full-viewport layout, the statement panel, and the corner controls at both sizes; the breakpoint rules above remain stylesheet-derived between those two widths.

## What does not exist

There is no hero headline, subheading, or call to action; no pricing, plans, or checkout; no newsletter form, email capture, or popup of any kind; no cookie or consent banner; no login, account, or paywall; no search; no comments, likes, or sharing widgets beyond the single social link; no blog index, article list, or pagination on this homepage; no footer with sitemap columns — the bottom corners hold only the theme/social cluster and the arrangement switch; no map embed on this page (the atlas is a sibling view); no video; and no colour photography or chromatic accent anywhere in the interface. If a component is not described in this specification, do not add it.

## Build

Build a single self-contained page. Structure it as: a loading cover with wordmark letters and counter; a fixed top bar with identity button and three-item view switch; a full-viewport main region containing the centred wordmark, the canvas (or an equivalent absolutely-positioned layer of labelled placeholder rectangles), and the arrangement switch; a fixed bottom-left cluster with theme switch and social button; and the statement panel as a labelled region toggled by the identity button. Implement the switches as real buttons and links with pressed, selected, and expanded states kept in sync. Implement the rolling labels by duplicating each word into two stacked rows of per-letter spans. Implement Ribbon as a duplicated list translating −50% on a slow linear loop (duration not recorded in capture), pausing under reduced-motion preferences. Implement the statement panel with the measured clip-path open and close transitions and the staggered paragraph entrance. Keep the palette to the seven measured greys, derive pill and panel surfaces by mixing background and title colours, and make the light theme a pure inversion of the same tokens. Use placeholder boxes with fictional captions for every photograph and the portrait. Write all copy fresh in the voice described; do not reuse any real text. Contact details, if shown at all, use hello@umbra.example.

## Verify

Check the finished page against this list. The cover shows only wordmark and counter, then leaves and never blocks input. The gallery fills the viewport with no page scroll, the wordmark sits behind the photographs, and dragging moves through the collection with grab and grabbing cursors. Both switches show the correct selected segment, the segment pill slides rather than snaps, labels roll letter by letter on hover, and pressed states are announced. The statement panel unfolds from the top-left, its paragraphs stagger in, the identity icon becomes a cross, and closing reverses cleanly. The theme switch inverts the entire grey scale and nothing gains colour. At 1200px, 768px, and 480px the type steps down, the panel widens to full width and then tightens its padding, and the corner controls never overlap the top bar. With reduced motion enabled, the ribbon stops drifting, letters do not choreograph, and the panel fades instead of clipping. No cookie banner, popup, form, or real brand, person, place, or domain appears anywhere; every link and address uses a `.example` destination. Finally, every timing in §8A is either a measured CDP value from the desktop and mobile capture or marked "not recorded"; do not present any other duration as observed.
