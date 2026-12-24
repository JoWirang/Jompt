---
title: Sable Movement Films
sourceUrl: https://mikkisindhunata.com
siteType: Portfolio
author: tole
tags: film-director, video-portfolio, movement, fullscreen, scramble-text
---

# Sable Movement Films

## Role

You are a front-end developer and interaction designer rebuilding a single-screen film-director portfolio homepage as a faithful, self-contained web page. Treat the specification below as the complete brief: layout, fictional copy, media placeholders, states, and motion timings are all defined here, and anything not defined here should stay absent rather than be invented as extra content.

## Goal

Build a full-viewport homepage for a fictional director, Liora Sable, whose work sits between choreography and cinema. The page is not a scrolling marketing page. It is a stage: a muted moving-image background fills the screen, a split name sits across the top, a short positioning statement anchors the left-centre, a slide navigator anchors the right-centre, and a concentric outlined Play control floats in the exact centre. Four fictional film projects rotate in the background, each with its own poster placeholder, counter, and title. Pressing Play opens a full-screen video overlay for the active project, with its own progress bar, pause control, close control, and a project-information sheet that rises from the bottom. Every label is fictional, every media area is a labelled placeholder box, and the whole experience must work at desktop and mobile sizes without any external asset being required to understand the layout.

## Rules

- Use only the fictional names, project titles, and copy given in this specification. Do not add real people, real brands, real client names, or real film titles.
- Every photograph or film area is a labelled placeholder box with a visible caption such as `[Placeholder: full-screen muted film still, dancer in profile]`. Never hotlink, embed, or imply a real video file.
- Contact details, if shown, use the `.example` form only, for example `hello@sablemovement.example` and `https://sablemovement.example/contact`.
- Build no cookie banner, no consent dialog, no newsletter popup, and no marketing overlay of any kind.
- Keep the homepage to one viewport height. The only scrolling surface allowed is the project-information sheet inside the video overlay.
- Motion timings in §8A are evidence-based. Where a row says "not recorded", do not invent a millisecond value; use a plain instant state change or the nearest stated system timing and label it as an implementation choice in code comments only, never as observed fact in visible copy.
- Text scramble effects use only the characters `x`, `o`, and `+` while resolving, matching the observed character set.
- All interactive controls must be reachable by keyboard, have visible focus states, and expose text labels even when their visual form is only an outline, a chevron, or two bars.
- Respect reduced-motion preferences: disable scramble, blur, magnetic drift, and auto-advance, and show the first project statically.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome, which lets the moving image carry all colour. Use exactly these measured values and no others as flat colours:

- Pale stage light `#e8e8e8` — primary text, pill outlines, play outlines, navigator discs, and the project-information sheet background.
- Near-black stage `#1e1e1e` — page background behind the film, text on the pale sheet, and the full-screen mobile menu background.
- Pure black `#000` — video-overlay backdrop and the hover fill of the circular navigator buttons.
- Pure white `#fff` — the filled portion of progress bars, fading out at its leading edge.
- Mid grey `#424242` — sparing secondary detail only; most secondary information is pale text at reduced opacity over the film instead.

Translucent layers are described in words, not new hex values: progress tracks are white at about one-fifth opacity, the dimmed backdrop behind the project sheet is black at about four-fifths opacity, and the video overlay darkens its film with a black layer at about two-fifths opacity so titles stay legible.

Typography has three distinct voices. Display type is a tall, condensed, uppercase sans with tight line-height (about 0.92) used for the director's split name, the mobile menu items, and the video-overlay title; at desktop size the name is about 5vw. Label type is a small uppercase monospace at about 0.75vw on desktop with line-height 1.25, used for navigation pills, the positioning statement, the Play label, counters, and footer text; it is the workhorse of the page and should feel like a technical caption. Subtitle type is a heavy uppercase geometric sans, used for the role word "Director", the slide counter, and the overlay subtitle. Letter-spacing is effectively zero throughout; hierarchy comes from scale, weight, and placement, not tracking. Almost everything is uppercase except project titles in the navigator, which keep their natural case.

## §2 Overall frame and background stage

The page root is exactly one dynamic viewport height, overflow hidden, with the near-black background showing only before the first film placeholder fades in. Behind everything sits a fixed background layer at low opacity (about one-fifth) with a multiply blend, giving a faint photographic texture under the film; represent it as a labelled placeholder box, `[Placeholder: faint textured backdrop photograph]`, that fades in very slowly on load. Above it, the active project's film placeholder covers the full frame with cover-fit behaviour: `[Placeholder: full-screen muted looping film, choreographed movement]`. Inactive projects are stacked in the same frame, fully transparent and blurred, ready to cross-blur into view. A soft darkening is not baked into the hero; legibility comes from the film choice itself, so placeholder stills should be mid-to-dark in tone. The header, title, about block, navigator, Play control, and footer all float above this stage as absolutely positioned layers; nothing pushes anything else, and resizing the window rescales the composition proportionally because nearly every measurement is viewport-relative.

## §3 Header and letter-mark

A fixed header bar spans the top, about 5.625vw tall on desktop, pointer-transparent except for its controls. On the left, three pill buttons read Home, Works, and Archive; on the right, two pill buttons read About and Contact. Each pill is an outlined capsule: a hairline pale border, fully rounded ends, horizontal padding about 1.25vw, line-height about 2.6875vw, uppercase monospace label. The current page pill (Home) is filled pale with near-black text. Hovering any pill fills it pale and inverts its text, and its label scrambles through `x`, `o`, and `+` characters before resolving back to the same word. In the exact centre sits the letter-mark: five separate geometric letter pieces arranged in a compact stacked monogram for the fictional initials, drawn as simple pale shapes inside a small box roughly 5vw wide. The pieces are individually animated: on load and periodically thereafter they slide apart horizontally and vertically in small steps and reassemble, like a tiny choreography. The mark is a link home with an accessible label. On mobile the left and right pill groups disappear; the mark moves to the left and a single Menu pill with two short horizontal bars appears at the right.

## §4 Split name title

Below the header, the director's name spans the full width as two display-type words on one line: "LIORA" flush left and "SABLE" flush right, with a wide empty gap between them through which the film shows. The title block sits about 5.625vw from the top on desktop and ignores pointer events. Each word is masked by an overflow-hidden row: on load the words rise from below their masks into place, left word first, then the right word slightly later. The effect is a curtain reveal, not a fade. On smaller screens the same split arrangement holds but the type grows relative to the viewport (about 7.4vw at tablet width, about 12vw at phone width) and the block drops lower to clear the taller header. Never stack the two words vertically; the tension of the split across the frame is the signature of the page.

## §5 Positioning statement

At the left-centre of the stage, vertically centred, sits a two-column about block about 20.625vw wide. The narrow first column holds the heavy uppercase subtitle "Director". The wider second column holds a short uppercase monospace statement, fictional copy: "Rooted in the dance world, she has built a sensitive directing style and a performative film language, moving beyond movement as pure form to use it as a narrative tool." Beneath the statement, an underlined uppercase text link reads "Read more" and points to `https://sablemovement.example/about`. Each line of the statement is masked and rises into place in sequence during the entrance. Hovering the link scrambles its letters through the `x`/`o`/`+` set and reduces its opacity slightly. This block is hidden entirely at phone width; the mobile stage keeps only the name, Play control, and navigator.

## §6 Project navigator

At the right-centre, vertically centred, sits the navigator, about 22.5vw wide on desktop. Its top row pairs a counter with the active project title. The counter is heavy uppercase type reading "01 - 04", updating to the active index; the number scrambles briefly when it changes. Beside it, the active project title appears in natural case, for example "Velvet Cartography – Brand Film", and scrambles through the character set over a longer beat when the project changes. Below the row is a thin progress bar: a rounded translucent track, a white fill whose width tracks the active film's playback position with a soft fading leading edge, and a small pale dot at the fill's head. The bar is clickable and draggable to seek within the active film placeholder's timeline; while dragging, the film blurs and dims and the Play control retreats, then both restore on release. Under the bar's right end sit two small circular pale buttons with left and right chevrons for previous and next project; hovering fills a circle black and inverts the chevron. When a film ends, the next project begins automatically, wrapping from the fourth back to the first. The four fictional projects, in order, are: 01 "Velvet Cartography – Brand Film", 02 "The Glass Orchard – Short Film (Trailer)", 03 "Nia – Neon Bloom", and 04 "Harborlight". Each has its own labelled placeholder still: a dancer tracing a map of light, a figure among glass trees, a performer in saturated stage colour, and a shoreline at dusk, respectively.

## §7 Central Play control

In the exact centre of the stage floats the Play control, about 14.8125vw wide and 4.0625vw tall on desktop. It is built from three nested outlined capsules of decreasing size, each a hairline pale border with fully rounded ends, centred on the same point, with the uppercase label "Play" in the middle. At rest after the entrance, all three outlines and the label are visible. Moving the pointer across the stage makes the outlines drift magnetically toward the pointer at slightly different strengths, so the nest of capsules shears gently; when the pointer leaves or rests, the outlines spring back to centre with a bounce. Hovering the control itself scrambles the "Play" label. The control is a real button: activating it pauses the background film and opens the video overlay for the active project. During a project change the outlines shrink slightly and fade out in sequence, then return in sequence for the new project. At phone width the control grows to about 40.862vw wide so it remains an easy touch target, and the magnetic drift is disabled for touch.

## §8 Video overlay and project information

The video overlay is a fixed full-screen layer, initially transparent and pointer-transparent. Opening it scales it from slightly small and blurred to full size and sharp while fading in, over a pure black backdrop. Inside, the project's film placeholder is centred at its natural aspect, capped by the viewport, darkened by a translucent black layer. The project title appears in display type with its category as a heavy uppercase subtitle beneath, both revealed by masked row rises; after a short period without pointer movement (about 600ms on desktop, about 1600ms on touch) the title block retreats below its masks so the film is unobstructed, and any pointer movement brings it back. A close control at the top right is two short bars forming an X inside an invisible circular hit area. The same nested-capsule control from the hero reappears in the centre, now labelled "Pause"; activating it pauses the film, scrambles the label to "Play", and vice versa. Along the bottom sits a row: a small pause/play status icon, a full-width progress bar matching the navigator's style for seeking within the overlay film, then an extra-info row with two overlapping pale circles and the line "©2026 Liora Sable" on the left, and an outlined pill button reading "Project Info" on the right. Pressing Project Info dims the film behind a translucent black backdrop and slides a pale sheet up from the bottom edge; the sheet contains a close X and a scrollable column of fictional project credits — title, year, role, and a short paragraph — in near-black text. Closing the sheet slides it back down; closing the overlay blurs and fades it out and resumes the background film.

## §9 Footer

A minimal footer sits at the very bottom of the stage: a hairline top border that draws itself across, two overlapping pale circles as a small motif, and a single uppercase monospace line reading "©2026 Liora Sable" followed by a dash and an underlined link labelled "Studio" pointing to `https://sablemovement.example/studio`. The footer text rises through a masked row during the entrance. It is deliberately quieter than every other element and must never compete with the navigator above it. At phone width the minimal footer is hidden entirely.

## §10 Mobile menu

At phone width the Menu pill opens a full-screen near-black menu layer that fades in above the stage. Inside, the five destinations — Home, Works, Archive, About, Contact — are listed vertically in very large display type (about 15.5vw), each masked and rising into place in sequence with small stagger delays. The header stays visible above the menu, the letter-mark and Menu pill invert to pale on near-black, and pressing Menu again fades the layer out while the items retreat. The menu is the only navigation on mobile; there is no bottom tab bar and no secondary list.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are milliseconds. "Not recorded" means the behaviour exists but no trustworthy timing was observed; do not invent one.

| Trigger | Element | Effect | Duration | Easing / delay | Evidence |
|---|---|---|---|---|---|
| Page load | Intro letter-mark container | Fades in while scaling from 1.1 to 1 | 600ms | ease, 150ms delay | Rendered capture, both viewports |
| Page load | Intro letter pieces | Five pieces slide apart and reassemble in stepped x/y moves | 150ms per step | power1.out, steps delayed in 300ms increments | Script literal |
| Intro end | Intro centre content | Fades out, scales to 0.95 | 300ms | delay until final step | Script literal |
| Page load | Faint backdrop layer | Opacity 0 to 1 | 4000ms | ease; transform component 600ms | Rendered capture, both viewports |
| Page load | Header left/right groups | Rise and fade in | 450ms | ease, no delay | Rendered capture, desktop |
| Page load | Header centre mark | Rise and fade in | 450ms | ease, 450ms delay | Rendered capture, both viewports |
| Page load | Main content block | Opacity 0 to 1 | 300ms | ease, 300ms delay | Rendered capture, both viewports |
| Page load | Split name, left then right | Masked row rise to place | 300ms each | delays 300ms then 450ms | Script literal |
| Page load | About subtitle and statement rows | Masked row rises in sequence | 300ms each | subtitle at 600ms, rows staggered | Script literal |
| Page load | Navigator info, progress, chevrons, dot | Rise, fade, and scale from 0.6 in sequence | 300ms each | staggered delays up to about 900ms | Script literal |
| Page load | Play outlines and label | Scale and fade in, outer to inner | 300ms each | delays about 900ms, 950ms, 1000ms | Script literal |
| Header load / idle | Header letter pieces | Stepped slide apart and reassemble; repeats after 4000ms pause | 150ms per step | power1.out, 300ms step delays | Script literal |
| Hover | Navigation pill | Fill and text colour invert | 300ms | ease | Rendered capture, desktop |
| Hover | Navigation pill label | Scramble through x/o/+ and resolve | 600ms | right-to-left on mouse-leave | Script literal |
| Load | Navigation pill labels | Scramble-resolve in sequence | 900ms | 150ms stagger per pill | Script literal |
| Hover | Text links | Opacity dip plus label scramble | 300ms opacity, 600ms scramble | ease-out | Measured stylesheet and script literal |
| Pointer move on stage | Play outlines | Magnetic drift toward pointer, differing strengths | 300ms | power1.out, overwrite | Script literal |
| Pointer idle / leave | Play outlines | Spring back to centre | 900ms | bounce.out, 50ms stagger per outline | Script literal |
| Hover zone enter | Play outlines and label | Scale to 1 and fade in, outer to inner | 300ms each | delays 0ms, 50ms, 100ms, 100ms | Script literal |
| Hover zone leave | Play outlines and label | Shrink to 0.7/0.8/0.9 and fade out | 300ms each | no delay, overwrite | Script literal |
| Project change | Outgoing / incoming film | Cross-blur: blur 20px to 0, opacity held | 300ms | overwrite | Script literal |
| Project change | Counter number | Scramble to new index | 600ms | x/o/+ characters | Script literal |
| Project change | Project title | Scramble to new title | 900ms | x/o/+ characters | Script literal |
| Film playing | Navigator progress fill | Width tracks playback position | 250ms per update | linear (none) | Script literal |
| Progress drag | Film and Play control | Film blurs 20px, dims to 0.6; Play retreats; restore on release | 300ms each way | — | Script literal |
| Play pressed | Video overlay | Blur 20px and scale 0.9 to sharp full size, fade in | 300ms | — | Script literal |
| Overlay open | Overlay film | Blur 60px to sharp, fade in, volume up | 300ms | — | Script literal |
| Overlay idle | Overlay title block | Rows retreat below masks after inactivity | 450ms | inactivity 600ms desktop, 1600ms touch | Measured stylesheet and script literal |
| Overlay progress | Progress fill | Width tracks playback | 400ms per update | linear (none) | Script literal |
| Project Info pressed | Information sheet | Slides up from below viewport edge | 300ms | — | Script literal |
| Project Info closed | Information sheet | Slides back down | 300ms | — | Script literal |
| Overlay close | Video overlay | Blur 20px, fade out | 300ms | — | Script literal |
| Menu open (mobile) | Menu layer and items | Layer fades in; items masked-rise in sequence | 300ms layer, 300ms items | 50ms stagger increments | Measured stylesheet and script literal |
| Page navigation | Whole page wrapper | Blur 20px, fade out, scale to 1.2 from home | 300ms | — | Script literal |
| Any button | Pill colour, background, border | Colour transitions | 300ms | ease-out in stylesheet | Measured stylesheet |
| Scroll behaviour | Page | Smooth-scroll duration setting exists, but homepage itself does not scroll | 1500ms setting | exponential ease-out curve | Script literal |
| Film end | Auto-advance to next project | Advance on media end event | not recorded | depends on film length | Script literal |
| Resize | Letter-mark recalculation | Sizes recomputed, animation reset | not recorded | — | Script literal |

No CSS keyframe animations exist in the main theme stylesheet; all motion is transitions plus scripted tweens. The dominant system timing is 300ms, with 450ms for header and overlay-title rows, 600ms for scramble hovers and the intro container, and 900ms for label resolves and the play-outline spring.

## Responsive

Three regimes are defined by measured breakpoints at 1080px and 580px. Above 1080px is the full desktop composition described above, with base label type about 0.75vw. At and below 1080px, measurements rescale: base type grows to about 1.111vw, the header bar grows to about 8.333vw, the name grows to about 7.407vw, the about block widens to about 39.815vw, the navigator widens to about 29.63vw, and the Play control grows to about 21.944vw wide; the arrangement itself does not change. At and below 580px, base type grows to about 3.448vw, the header bar grows to about 20.69vw, the left/right pill groups and the about block and the minimal footer are hidden, the Menu pill and full-screen menu take over navigation, the name grows to about 12.069vw and drops to about 20.69vw from the top, the Play control grows to about 40.862vw wide, and the navigator leaves the right-centre to sit full-width near the bottom, about 15.517vw above the bottom edge with side padding. Rendered capture verified the desktop regime at 1440×900 and the phone regime at 390×844, including the intro, backdrop, header-centre, and content-block entrance timings at both sizes. The tablet regime between the breakpoints is described from measured stylesheet values only and was not separately rendered; treat its exact intermediate appearance as stylesheet-derived, not capture-verified. Heights use dynamic viewport units so mobile browser chrome does not crop the stage.

## What does not exist

- No scrolling homepage sections: no hero copy block below the fold, no selected-works grid, no biography section, no testimonials, no client logos, and no contact form on this page.
- No cookie or consent banner, no newsletter signup, no chat widget, and no promotional popup.
- No search field, no filter, no language switcher, and no social-media icon row.
- No visible scrollbar, no pagination dots, and no thumbnail strip for the four projects; the counter, title, progress bar, and chevrons are the entire project navigation.
- No sound toggle separate from the overlay's play/pause control, and no fullscreen button in the overlay.
- No real video, photograph, or client work; every media area is a labelled placeholder.

## Build

Build a single page with semantic landmarks: a header containing the pill navigation, letter-mark, and Menu control; a main stage containing the background layers, split name heading, about block, navigator, and Play button; a footer; a mobile menu layer; and a video-overlay dialog containing the film placeholder, title block, close control, pause control, bottom bar, and project-information sheet. Drive the four projects from one small data array with fictional titles, categories, credit text, and placeholder captions, and keep a single active-index state shared by the background stack, counter, title, progress bar, and overlay. Implement masked row reveals with overflow-hidden wrappers and translated inner rows. Implement scramble text as a small utility resolving through the `x`, `o`, and `+` characters over the stated durations. Implement the magnetic Play outlines with pointer tracking on the stage, disabled for touch and reduced motion. Use viewport-relative sizing with the two stated breakpoints so the composition scales as specified. Placeholder boxes must be visible, labelled, and sized exactly where media would sit, with mid-to-dark tones so pale text stays legible. No external fonts, images, or scripts are required; use system font stacks chosen to match the three type voices described in §1: a condensed uppercase sans for display, a monospace for labels, and a heavy geometric sans for subtitles.

## Verify

Check the finished page against this list. At 1440×900 the stage fills the viewport with no scrollbar, the name splits left/right across the top, the about block sits left-centre, the navigator right-centre, and the Play control dead centre. The entrance plays in order: intro mark, slow backdrop fade, header groups, name rows, about rows, navigator, then Play outlines. Hovering a pill inverts it and scrambles its label; hovering the stage drifts the Play outlines and they spring back with a bounce. Previous/next chevrons and film-end auto-advance cycle all four fictional projects with cross-blur, counter scramble, and title scramble, and the progress fill tracks and seeks by click and drag. Play opens the overlay sharp from blurred; the title retreats after inactivity and returns on pointer movement; pause/play scrambles its label; Project Info raises and lowers the pale sheet; close returns to the hero and resumes the background. At 390×844 the pill groups, about block, and footer are gone, the Menu pill opens the full-screen display-type menu, the navigator sits full-width near the bottom, and the Play control is a large touch target. Confirm no consent banner appears, no real names or brands appear anywhere, all media are labelled placeholders, contact details use `.example`, keyboard focus is visible on every control, and reduced-motion mode shows a static first project with no scramble, blur, drift, or auto-advance.
