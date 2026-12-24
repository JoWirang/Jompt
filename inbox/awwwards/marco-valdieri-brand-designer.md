---
title: Marco Valdieri — Brand Designer
sourceUrl: https://www.paolovendramini.com/
siteType: Portfolio
author: tole
tags: portfolio, brand-design, scroll-driven, custom-cursor, minimal
---

# Marco Valdieri — Brand Designer

## Role

You are a front-end developer and interaction designer rebuilding a single-page, scroll-driven portfolio for a fictional independent brand designer and art director. Treat this specification as the complete brief: every name, project, client, and line of copy below is invented, and all imagery is a labelled placeholder box. Build the page as one self-contained experience whose centrepiece is a pinned project stage that changes as the visitor scrolls, with a press-and-hold index view layered on top.

## Goal

Recreate the feeling of a gallery that advances one project at a time: a huge split name flanking a central image panel, a small counter and category readout that update per project, filterable index of nineteen fictional case studies, a full-screen menu, and a custom cursor that narrates what to do next ("Keep Scrolling", "Click & Hold", "Discover"). The page must feel quiet, white, and typographic, with motion doing all of the talking.

## Rules

- All copy, names, projects, and places are fictional, exactly as written in this specification. Do not add real brands, real people, or real client names anywhere.
- Every image and video is a labelled placeholder box (for example "Placeholder — project cover 03, 16:10") with a flat measured background colour; never hotlink or invent external media URLs.
- Use only the measured hex colours listed in §1, and no others. Describe type by character only; do not name or load any proprietary typeface.
- Never build a cookie banner, consent dialog, privacy popup, or marketing popup of any kind. A plain "Privacy Policy" text link in the menu footer is the only privacy reference allowed.
- Contact details use `.example` addresses only, for example `hello@marco-valdieri.example`. Never use a real domain for links or email.
- Motion timings must follow §8A exactly where a millisecond value is given. Where §8A says "not recorded", choose a tasteful value in the same family but do not claim it was measured.
- Respect `prefers-reduced-motion`: collapse transitions to near-instant and disable scroll-jacking.
- The custom cursor must never trap keyboard users: every action reachable by pointer (menu, filters, project links) is also reachable and visibly focusable by keyboard, and the native cursor remains available on touch devices.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Paper white `#fff` — page background, menu panel, loader text.
- Ink black `#000` — primary text, loader background, hairlines.
- Electric blue `#00f` — the single accent: cursor bullet, cursor label background, scrollbar thumb, active filter emphasis.
- Violet `#70f` — secondary accent for highlighted words and hover states in text links.
- Warm off-white `#f6f2f2` — alternate background wash behind the index list.
- Placeholder grey `#f8f8f8` — placeholder media boxes before imagery would load.
- Deep navy `#000053` — rare dark tint for overlay scrims at low opacity.

No other hex values may appear. Translucent scrims are achieved with opacity on these colours, not new colours.

Type character: a clean, neutral grotesque sans in two weights (regular for body, bold for emphasis and the active filter), tight line-height around 85–100% for display sizes, 120% for body, 140% for small text. A second, softer rounded geometric sans is reserved for the giant menu links, giving the overlay a friendlier voice than the rest of the page. Display sizes are fluid: the hero name and menu links scale with viewport width (roughly `clamp(5rem, 8vw, 16rem)`), section titles around `clamp(2.5rem, 2.5vw, 5rem)`, body text around `clamp(1.8rem, 1.8vw, 2.8rem)` on a 10px root scale, and micro-labels at 1.0–1.6rem. Uppercase micro-labels with slight letterspacing are used for counters, categories, and cursor text. Headings have no default margins; spacing comes from layout gaps and offsets, not typography defaults.

## §2 Loader

On first load a full-viewport black overlay (`#000` background, `#fff` text, slight backdrop blur) centres a narrow column: two oversized initials, "M" and "V", a thin progress track with a white fill bar, and the word "Looooading" with stretched vowels beside a percentage readout. The overlay is pointer-transparent once fading begins and is removed from the tab order. Keep it brief and honest: it reflects asset loading, it never blocks scrolling for more than a moment, and with reduced motion it is skipped entirely. Exact progress-bar timing was not recorded; do not invent a measured duration for it.

## §3 Header and menu

A fixed header sits above everything: the wordmark "Marco Valdieri" at top-left, rendered as individually masked letters so each character can slide up from behind a clip mask, and a "Menu" / "Close" toggle at top-right. On desktop a slim vertical navigation (Works, About, Contact) hugs the left edge lower down; the current page link is bold. When the visitor presses and holds on the stage, the header slides up out of view (see §8A) so the index owns the screen.

Activating Menu opens a full-screen overlay: a translucent dark scrim with heavy backdrop blur, and a white inner panel that wipes in from the left via clip-path. Inside, three enormous rounded-sans links — Works, About, Contact — stack with generous leading, each rising from a masked baseline in stagger. The overlay footer spreads three small items across the width: "Privacy Policy", "Credits", and the fictional email `hello@marco-valdieri.example`. Closing reverses the wipe. The overlay traps focus while open and returns focus to the toggle on close.

## §4 Hero stage

The hero is a pinned, full-viewport stage. Two giant letters anchor the composition: "M" at the left, "V" at the right, set at display size, with the role lines "Brand Designer" and "Art Director" in smaller type near them. Between the letters floats the central project panel: a 16:10 media frame, clipped with a 10% inset on all sides so it reads as a floating card with white margins, centred both axes. A fixed call-to-action line at bottom-centre, in difference blend mode so it inverts over imagery, cycles between "Keep Scrolling" and "Click & Hold" depending on state. Scrolling does not move the page normally at first; it advances the project sequence (see §5) while the stage stays pinned. The page height behind the pin is long — many viewport heights — giving each of the nineteen projects its own scroll segment.

## §5 Project panels

Nineteen fictional projects cycle through the stage. Each project state shows: a counter in the form "01 / 19" (zero-padded index, total), the project title in large type, and its categories as a comma list. The central thumbnail crossfades and un-blurs as the active project changes, while the title letters and counter roll vertically. A vertical thumbnail rail mirrors progress: a column of small 16:10 covers translated upward in proportion to scroll progress, so the rail and the stage always agree. The nineteen fictional projects, in order, are:

1. Aurelia 1974 — Strategy, Branding
2. Nubea — Balance Your Mornings — Strategy, Branding, Pack
3. Casa Lume — Redefine Olive Oil — Strategy, Branding, Pack
4. Velluto Collection — Branding, Pack
5. Zafiro — Branding, Pack
6. Sirocco — Branding, Pack
7. Ember Foundation — Call Us Restless — Strategy, Branding, Pack
8. Solano — The Soda With a Southern Pulse — Branding, Advertising
9. Northline — Social Off Socials — Advertising
10. Clockwork Body — Strategy, Branding
11. Streamline — Midnight Chapter — Advertising
12. Ember Foundation — Video Manifesto — Branding, Advertising
13. Grano Alto — Limited Packaging — Pack, Advertising
14. Oliva Serena — Branding, Pack
15. Amaro Nine — Branding, Pack
16. Lupina — Branding, Advertising
17. Meridian Motors — Human — Advertising
18. Solano — Rebrand — Branding, Pack
19. Voltia Home — Pack

Each project title is a link to a fictional case page (for example `/works/aurelia-1974`); in this single-page build those links may point to `#` anchors labelled with the project slug, but they must remain real, focusable links. Media for every project is a labelled placeholder box in `#f8f8f8` with the project number and title printed inside it; two of the nineteen slots may be labelled as video placeholders ("Placeholder — muted looping video, 16:10") with a play glyph, but no real video file is loaded.

## §6 Press-and-hold index

Pressing and holding anywhere on the stage (or pressing the "Click & Hold" call-to-action) expands the index view: the header hides, the central panel shrinks toward a thumbnail column, and a list of all nineteen projects fades in over the warm off-white wash. Above the list sit the filters as inline text buttons separated by commas: "All ( 19 )", "Strategy", "Branding", "Pack", "Adv". The active filter is bold; choosing one dims non-matching rows to a muted state and disables their pointer events, while matching rows stay full-strength. Each row shows the project title large, its categories, and a hairline divider beneath; on hover the row's horizontal padding grows and the divider darkens from faint to full black. The list scrolls internally with a thin electric-blue scrollbar thumb. Releasing the hold (or pressing Escape) collapses back to the stage. On touch devices the same view is toggled by tap, since hover and hold are unreliable there. Keyboard users open the index with a dedicated "View index" button that is visually the call-to-action line.

## §7 Custom cursor

On fine-pointer devices the native cursor is replaced by a small electric-blue bullet that follows the pointer with a slight lag, plus a text label chip that appears in context: "Keep Scrolling" over the pinned stage, "Click & Hold" over the expandable panel, "Scroll" over the index list, and "Discover" over project links. The chip has an electric-blue background, white uppercase micro-type, difference blend mode, and scales up from its top-left corner; it also tilts a few degrees with horizontal pointer velocity. While the index is expanded the "keep scrolling" chip is suppressed. The bullet shrinks on pointer-down. On touch devices and when reduced motion is preferred, no custom cursor is rendered at all.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. The dominant easing family is a strong ease-out, `cubic-bezier(0.19, 1, 0.22, 1)`; a softer ease-out, `cubic-bezier(0.165, 0.84, 0.44, 1)`, is used for project-panel fades and cursor chips. Script-level tweens use equivalent named ease-outs (quartic and exponential) with durations clustered at 500ms, 750ms, 1000ms, 1250ms, and 1500ms.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Scroll advance | Active project panel | Opacity and blur filter crossfade to next cover | 1000ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Scroll advance | Title letters, counter digits | Vertical roll through masked baselines, staggered per character | 500ms | cubic-bezier(0.19, 1, 0.22, 1), delay grows in 15ms steps per index |
| Scroll advance | Wordmark letters | Slide up from clip masks, staggered | 500–1000ms | cubic-bezier(0.19, 1, 0.22, 1), delays from 250ms upward in 15ms steps |
| Scroll (continuous) | Thumbnail rail column | Translates upward proportionally to scroll progress | not recorded (scrubbed) | linear with scroll |
| Press and hold | Header | Slides up out of view | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Press and hold | Index list | Fades in; rows settle with padding change | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Press and hold | Central panel | Clip-path inset opens/closes, width resizes | 1000ms | cubic-bezier(0.19, 1, 0.22, 1), clip delayed 250ms |
| Filter select | Index rows | Non-matching rows dim; divider colour shifts | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Row hover | Index row | Horizontal padding grows; divider darkens | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Menu open | Overlay panel | Clip-path wipe from left; scrim blur and background fade | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Menu open | Footer items | Rise from below, staggered | 1000ms | cubic-bezier(0.19, 1, 0.22, 1), delay 500ms + 100ms per index |
| Menu open | Giant links | Rise from masked baselines, staggered | 1000ms | cubic-bezier(0.19, 1, 0.22, 1), delay 100ms per index |
| Pointer enter context | Cursor label chip | Scales from 0 to full from top-left | 200ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Pointer move | Cursor bullet | Follows pointer; inner scale eases | 500ms | cubic-bezier(0.19, 1, 0.22, 1) |
| State change | Bottom call-to-action | Rolls vertically between "Keep Scrolling" and "Click & Hold" | 500ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Link hover | Nav and footer links | Text rolls up to a duplicate line | 500ms | cubic-bezier(0.19, 1, 0.22, 1), 15ms stagger |
| Page load | Loader progress bar | Fill scales from left; overlay fades | not recorded | not recorded |
| Scroll (continuous) | Smooth-scroll wrapper | Eased scrolling with inertia | not recorded | not recorded |

No looping or infinite animations were observed; every recorded motion is a one-shot transition or a scroll-scrubbed transform. Loader and consent-overlay artifacts are excluded from this table.

## Responsive

Both a desktop viewport (1440×900) and a mobile viewport (390×844) were captured, and the stylesheet breakpoints at 960px, 1280px, and 1920px were measured. Below 960px: the giant initials shrink, the central panel keeps its 16:10 ratio but spans more of the width, the vertical side navigation is replaced by the Menu overlay (whose giant links use the rounded display face), category labels switch to a compact mobile variant, and the index list becomes full-width with centred titles. Between 960px and 1280px the panel and list use a ten-column measure; above 1280px the list titles grow to the larger display size and the thumbnail rail widens. The custom cursor and hover states apply only where hover is available. Layouts between the captured viewports, and above 1920px, were not directly verified — interpolate using the fluid clamp sizes rather than fixed jumps.

## What does not exist

There is no footer beyond the menu overlay footer, no about or contact section on this page (those are separate fictional routes), no blog, no shop, no pricing, no testimonials, no client logo wall, no search, no language switcher, no dark-mode toggle, and no cookie or consent banner of any kind. There are no real photographs, videos, or client assets — only labelled placeholders. Do not invent any of these.

## Build

Build a single page with semantic landmarks: header with wordmark and menu toggle, a main stage region, an index region, and the menu overlay as a dialog. Implement the scroll sequence with a pinned stage and nineteen scroll segments; derive the active project from scroll progress and update counter, title, categories, panel cover, and rail offset from that single source of truth. Implement press-and-hold with pointer events plus a keyboard-operable toggle, filters with real buttons and `aria-pressed`, and the menu as a focus-trapped dialog. Use CSS transitions with the exact durations and easings in §8A; a small tween helper may be used for the letter staggers, but no animation library is required. Placeholder media are divs with the measured placeholder background and a printed label. Keep all state in memory; no network calls, no analytics, no external fonts or images.

## Verify

Check that: the page loads to the loader then the pinned stage with project 01 of 19 active; scrolling advances through all nineteen projects and the counter, title, categories, cover, and rail stay in sync; press-and-hold (and its keyboard equivalent) opens the index, each filter dims the correct rows, and Escape closes it; the menu wipes in with staggered links and traps focus; the cursor chip reads "Keep Scrolling", "Click & Hold", "Scroll", and "Discover" in the right contexts and is absent on touch; only the seven measured hex colours appear in the stylesheet; no proprietary font is named or loaded; no cookie banner exists; at 390px wide nothing overlaps and titles remain readable; and with reduced motion enabled, transitions collapse and the page is fully usable without scroll-jacking.
