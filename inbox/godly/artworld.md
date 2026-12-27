---
title: Halcyon North — Artist Management Agency
sourceUrl: https://artworld.agency/
siteType: Agency & Studio
author: tole
tags: agency, roster, typographic, hover-cover, minimal
---

# Halcyon North — Artist Management Agency

## Role

You are a front-end developer building a single-screen homepage for a fictional artist management agency called Halcyon North. The agency represents sixteen invented photographers, directors, virtual-image makers, CGI artists, and one stylist, and the entire homepage is their roster: a wall of very large serif names on white, a small discipline filter row underneath, a wordmark and an "Info" link pinned to the bottom corners, and a full-screen black information panel that slides up over the page. Hovering a name floods the screen with that artist's cover image or looping clip and a tinted colour field while every other name fades almost away. There is no hero photograph, no card grid, no news section, and no scrolling article content on the desktop homepage; typography is the interface. Every cover, portrait, clip, logo, and social mark is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind, and every person, place, address, and contact detail is invented.

## Goal

Recreate the feeling of a gallery wall label expanded to fill the viewport: quiet, confident, and slightly theatrical. At rest the page is black serif type on white, names flowing and wrapping as one continuous centred paragraph of display type, each name followed by tiny superscript discipline letters in parentheses. The only colour at rest is inside the hidden covers. Moving the pointer across the roster turns the page into a sequence of full-bleed image fields — a warm stone tint, a deep oxblood field, a pale ice-blue field, a near-black field — while the hovered name stays at full strength, its neighbours drop to a whisper, the filter row vanishes, and the bottom wordmark inverts to white over dark covers. Clicking "Info" lifts a black panel from below until it covers the lower four-fifths of the screen, pushing the roster page up behind it, and inside that panel a giant centred statement, three office columns, and a team directory are set in white. Success means the page feels like one composed typographic poster that happens to be interactive: motion is slow, soft, and continuous — 500ms colour and opacity crossfades, an 800ms panel slide with a slight overshoot, a brief first-visit logo intro — never bouncy, never decorated with shadows, borders, or rounded cards.

## Rules

- Fictional content only. The agency is "Halcyon North"; all sixteen roster artists, all team members, all three offices, and every address are invented. Do not use any real agency, real artist, real photographer, real director, real stylist, real client, or real person anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[COVER PLACEHOLDER — fashion editorial still, model in sculptural coat against a stone wall]`, `[CLIP PLACEHOLDER — silent looping beauty film, slow push-in]`, `[LOGO PLACEHOLDER — Halcyon North wordmark]`. Placeholder boxes may carry a flat tint or a very subtle gradient so the hover colour fields can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `studio@halcyonnorth.example` and `https://halcyonnorth.example/artists/mara-voss`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, newsletter pop-up, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed high-contrast display serif with a true italic, a quieter text serif italic for small links, and a light grotesque sans, or system equivalents.
- Colour is restricted to the measured palette in §1. The per-artist cover tints are placeholder-internal tones described in words (warm stone, oxblood, ice blue, near-black, sage, slate); do not invent a brand accent colour for buttons, links, or highlights, because the interface itself is strictly black, white, and grey.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The roster, filter row, and information panel must remain usable with a keyboard and with touch, and on a 390px-wide phone. Hover-only cover reveals need focus and tap equivalents, the filter must expose its pressed state, and the information panel must trap focus while open and return focus to "Info" on close.
- Artist links lead to fictional artist pages under the `.example` domain; building those destination pages is out of scope, but the links, their discipline superscripts, and their hover states are in scope.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours; everything else is opacity, a blend mode, or a placeholder-internal cover tint:

| Role | Hex | Usage |
|---|---|---|
| Paper | `#ffffff` | Page background, roster ground, text on the black panel |
| Ink | `#000000` | Roster names, filter text, information panel ground |
| Splash grey | `#bababa` | Full-screen cover/transition splash field |
| Selection grey | `#c4c4c4` | Text-selection colour |
| Pale panel | `#f5f5f5` | Quiet secondary surfaces in supporting states |
| Hairline grey | `#d3d3d3` | Rare fine dividers in supporting states |
| Warm cover tint | `#d1cac2` | One measured example of a per-artist hover colour field |

The resting page uses only Paper and Ink. Grey appears in selection, in the transition splash, and as reduced opacity of black or white text; there are no borders around the roster, no card fills, and no coloured buttons. Colour enters only through the hover state: each artist owns a full-viewport colour field behind their cover (warm stone, dark umber, pale ice blue, near-black, deep oxblood, sage green, slate blue, warm cream, and similar photographic tones, described in words and kept inside the placeholder), shown at 90% opacity over white, or over a black body ground for dark covers. Corner radius is effectively zero across the homepage: covers, panel, and fields are square-cornered rectangles; do not round anything.

Type character, three voices:

- A high-contrast display serif with fine hairlines, bracketed serifs, and a true italic companion, weight 400 only, for the roster names and the information-panel statement. Alternate roster names are set in the italic, so roman and italic interleave down the wall. It is never bold and never uppercase.
- A quieter text serif, italic only in practice, for the small "Info" and "Close" links (18px, letter-spacing -0.2px) and for the click-to-copy email labels in the team directory.
- A light grotesque sans-serif, weight 300 with an extralight 200 companion, for office addresses, team names and roles, the discipline filter row, the superscript discipline letters, and the centred discipline caption over a hovered cover. Antialiased rendering throughout; scrollbars are hidden everywhere.
- Roster names: `8.3vh` font-size and line-height on desktop (about 75px on a 900px-tall viewport), letter-spacing -0.78px; at 1280px wide and below, 64px/64px; on phones, 40px with 44px line-height and -0.44px tracking. Names are separated by `2vw` right padding, not by commas or bullets.
- Superscript discipline letters: 12px sans on desktop, raised with a -6px top offset and tucked -8px (roman names) or -4px (italic names) toward the name; 16px on phones. Letters are parenthesised and comma-separated inside the parentheses, for example `(P, D)`.
- Filter row: 12px sans, centred, 30px below the roster, items separated by 10px.
- Information-panel statement: display serif at `8.61vh` with `9.35vh` line-height and -2px tracking on desktop (64.5px/70px when the viewport is 900px tall or less; 50px/51px with -1px tracking on phones), centred, with one italic run inside it and the wordmark placeholder inline at its start.
- Panel body: 18px sans (16px at 1440px wide and below; 14px on phones), address lines at 25.2px line-height on desktop and 19.6px on phones, team lines at 150% line-height.
- Page padding token: 30px on desktop, 22px at 768px and below. Almost every fixed element is inset by this token.

## §2 First-visit intro and preloader

On a first desktop visit in a session (viewport at least 768px wide), a white preloader covers the viewport: fixed, full-screen, 30px padding, progress cursor. Centred low in the frame, around 40% from the bottom, sits the wordmark placeholder `[LOGO PLACEHOLDER — Halcyon North wordmark, large]`, which plays a two-part scale sequence — from scale 2 down to scale 0.6 over 800ms, then from scale 0.6 up to scale 1 while settling to the bottom edge over 500ms after a 2000ms delay, both with `cubic-bezier(0.9, 0, 0.1, 1)`. The roster block slides in from `translateY(-100%)` to rest over 500ms after the same 2000ms delay with the same easing, and the preloader itself fades to invisible over 800ms after a 2800ms delay, then stops intercepting the pointer. On repeat visits in the same session, and always on phones, there is no preloader at all: the roster, filter row, wordmark, and "Info" link are simply present. Under reduced motion, skip the intro entirely and show the settled page. The intro must never block keyboard focus for longer than its visual run, and it must not replay on resize or on return from an artist page within the session.

## §3 The roster wall

The roster is the page. A fixed block pinned to the top of the viewport, padded 30px on the top and sides, holds an inline-flex wrapping row of sixteen artist entries, centred as a group, so the names read as one continuous centred paragraph of display type flowing across and down the screen. Each entry is a link containing the artist's name in the display serif — roman for odd entries, italic for even entries — followed by superscript discipline letters. The sixteen fictional artists, in order, with their disciplines (P = Photographer, D = Director, V = Virtual, C = CGI, S = Stylist), are: Mara Voss (P, D); The Larkspur Studio (P, D); Ines Halden (P, D); Jonas Reber (P, D); Alba Ferran (P, D); Tomas Lindqvist (P, D); Petra Anselm (P, D); Noah Verhoeven (P, D, V); Sofia Marchetti (P, D); Studio Ondine (C, V, D); Clara Beaumont (D, P); Elias Thorn (P, D); Ruth Calloway (S); Henry Ashcombe (P, D); June Park (P); and Lucia Ferrero (P, D). Fourteen of the sixteen carry the photographer discipline, fourteen the director discipline, two the virtual discipline, one CGI, and one is the lone stylist; keep that imbalance, because it makes the filter row behave the way §5 describes. Each name link carries generous invisible hit padding (20px padding cancelled by -20px margin) so the hover target is forgiving even though the visible type is tightly packed. At rest every name is full-strength black on white, the filter row sits 30px beneath the last line, and nothing else competes: no heading, no strapline, no navigation bar above the names. The wall is allowed to fill most of the viewport height; on shorter desktop viewports the names simply wrap into more lines rather than shrinking below the §1 sizes, except for the 1280px step down to 64px.

## §4 Hover cover reveal

Hovering or keyboard-focusing a name performs the page's signature transformation, all of it crossfading over 500ms with `cubic-bezier(0.77, 0, 0.18, 1)` for the colour field and cover, and plain `ease` for the name opacities. The hovered artist's colour field fades in as a full-viewport layer at 90% opacity behind everything, tinted with that artist's own tone; their cover placeholder fades in above the field after a 200ms delay (no delay on the very first hover after the pointer enters the roster, a small measured quirk worth keeping), starting at scale 0.99 and 90% opacity and settling to scale 1 over 300ms with the same easing. Every other name drops to 10% opacity, the hovered name stays at 100%, and the filter row fades to invisible. Over dark covers the names switch to white with a darken blend and the bottom wordmark inverts to white over 300ms; over light covers the names use a difference blend so they stay legible against the tint. A centred caption naming the hovered artist's disciplines in words — for example "PHOTOGRAPHER / DIRECTOR" in 20px uppercase sans with 1.6 line-height, slash-separated — sits at the bottom centre of the viewport, white with an exclusion blend over full-bleed covers.

Covers come in three framings, mixed across the roster. Most are "standard": the placeholder is contained inside the viewport with 90px padding on all sides (three times the page padding token), so the colour field shows as a wide matte around the image. Two are "full-height": contained with no padding, touching the top and bottom edges. One, the CGI/virtual studio entry, is "fullscreen": the placeholder covers the entire viewport edge to edge. Three covers are silent looping clips rather than stills; the rest are still photographs. Each cover placeholder is labelled with its subject, for example `[COVER PLACEHOLDER — beauty close-up, wet-look skin, oxblood backdrop]`, `[CLIP PLACEHOLDER — slow dolly across a miniature set]`, `[COVER PLACEHOLDER — CGI chrome figure in a virtual landscape]`. Moving the pointer from name to name swaps field, cover, caption, and name opacities without returning to white in between; moving off the roster entirely restores the resting wall over the same 500ms, resets the field to white, and brings the filter row back. On touch devices there is no hover cover (see Responsive); a tap follows the artist link directly.

## §5 Discipline filter row

Directly under the roster, centred, sits a single row of five filter items in 12px sans: "(P) Photographer", "(D) Director", "(V) Virtual", "(C) CGI", "(S) Stylist", separated by 10px gaps, each with a pointer cursor. Clicking an item filters the wall to only the artists carrying that discipline — filtering to Virtual leaves two names, CGI leaves one, Stylist leaves one, while Photographer and Director each leave fourteen — and the remaining names reflow as a centred paragraph in the same display size. The chosen item stays at full opacity while its four siblings drop to 30% opacity, all crossfading over 500ms `ease`; clicking the chosen item again clears the filter, restores all sixteen names, and returns every item to full opacity. Only one filter can be active at a time. The exact reflow animation of names entering and leaving the wall is not recorded; use a gentle opacity fade and mark it as an estimate in code comments. The filter row hides while a cover is hovered (§4) and reappears when the pointer leaves, without losing the active filter state. Expose each item as a toggle button with a pressed state for assistive technology, even though visually it is plain text.

## §6 Bottom bar — wordmark and Info

Pinned to the bottom of the viewport, inset by the 30px padding token and sitting 22px from the bottom edge, is a baseline-aligned flex row spanning the padded width. On the left, growing to fill the space, is the wordmark placeholder `[LOGO PLACEHOLDER — Halcyon North wordmark]` at a modest height with 20px right padding; it inverts to white over dark hover covers (§4) with a 300ms filter transition. On the right, fixed to the bottom-right corner, is the word "Info" in 18px text-serif italic with -0.2px tracking; hovering it fades it to 40% opacity over 500ms `ease`. There is no other navigation: no menu button, no search, no social icons, and no footer columns on the homepage itself. The whole bottom bar can fade out as one piece over 500ms with `cubic-bezier(0.77, 0, 0.18, 1)` in supporting states, but at rest on the homepage it is always visible, including while a cover is hovered, so the wordmark inversion is part of the hover theatre. On phones the wordmark swaps to a compact symbol placeholder, 30px square, and the bar gains a white gradient backdrop so names scrolling beneath it fade out under the bar instead of colliding with it (see Responsive).

## §7 Information panel

Clicking "Info" opens the agency's only other surface: a black panel, full viewport width and height, white text, padded 0 30px, that starts translated 100% below the viewport and slides up over 800ms after a 50ms delay with `cubic-bezier(1, 0, 0.47, 1.01)` — a long, confident slide with a whisper of overshoot — coming to rest translated 20% down, so it covers the lower four-fifths of the screen. Simultaneously the page behind it translates up by 20% over 800ms with the same easing and stops accepting pointer input, giving a stacked-cards parallax. The panel's content scrolls internally with hidden scrollbars. A "Close" link in 18px text-serif italic sits at the panel's bottom-right, inset by the padding token; clicking it reverses both transforms with the same timing. While the panel is open, the roster behind it is inert.

Inside, from the top: a centred statement block with 8.4vh top margin, 12vh bottom margin, and 3.28vw side padding. The white wordmark placeholder sits inline at the start of the first line, sized about 41.76vh wide by 5.65vh tall and baseline-shifted, immediately followed by display-serif text reading, in fictional form: "is an Artist Management Agency," then an italic run, "founded in 2019 we develop, promote and counsel creators of exceptional ability to partner with the", then roman again, "world's leading creative clients." A small "Social" link in 18px display serif is raised beside the last line, pointing to a fictional `.example` profile. Below the statement, an information row in 18px light sans: on the left, a vertical stack of three office blocks with 40px gaps, each headed by a short city code ("NORTH", "EAST", "WEST" style fictional codes, or invented city names) with 20px space under the heading, followed by a two-line invented street address, a `+00 000 000 0000` phone line, and `studio@halcyonnorth.example`. To the right, a team directory grouped by office in columns with 95px gaps, right-aligned as a group: eleven invented team members, each block separated by 35px, giving name, role (Founder, Casting Director, Senior Agent, Senior Producer, Director, Director of Production, Art Director, Junior Agent, Head of Strategy and Operations, Agent), and a click-to-copy "Email" label in display-serif italic. Clicking an "Email" label copies that member's fictional `.example` address to the clipboard, swaps the label text to "Copied" at a locked width for 1000ms, then restores it; the swap itself is instant, with no fade recorded. A "SOCIAL" block with the same fictional profile link appears in the office stack on phones only. The panel has no form, no newsletter field, and no map; it is a printed colophon that happens to slide.

## §8 Page transitions and supporting states

Leaving the homepage for an artist page, and returning, uses full-screen slide transitions rather than ordinary page loads. In the slide-up variant the incoming page starts at `translateY(100vh)` and the outgoing page leaves to `translateY(-20%)` fading to invisible, both over 800ms with `cubic-bezier(1, 0, 0.47, 1.01)`; slide-down mirrors it, the incoming page arriving from `translateY(-20%)` and transparent while the outgoing page drops to `translateY(100vh)`. A cover variant fades a flat splash-grey (`#bababa`) full-screen field in over 500ms `ease`, swaps the page beneath it, and fades it out over 500ms with visibility held until the fade completes. A plain fade variant crossfades pages over 300ms `ease`. Building the destination pages is out of scope, but implement at least the slide-up leave/enter pair on artist-link clicks so the homepage exits the way it is specified to, and keep the splash field available as the transition cover. Resizing the window temporarily suppresses all transitions and animations so fixed layers do not smear, then restores them; the suppression window length is not recorded. Text selection anywhere on the page renders in the selection grey.

## §8A Motion Table

Timings are measured values only. "Source" records where each value was observed: CDP capture of the live page, the site's own stylesheet values, or its script literals, in that order of authority. Live capture at 1440×900 recorded the first-visit intro animations and the hover crossfades exactly as tabled (128 genuine animation starts after excluding three zero-duration filter flips and two interrupted partial transitions from 133 raw starts; no consent, spinner, font, or marketing artifacts were present). Capture at 390×844 recorded 46 genuine starts, mostly 300ms lazy-media opacity fades plus 500ms name and filter fades; the phone has no intro and no hover covers, matching the stylesheet. The information-panel slide was not triggered during capture, so its timing rests on the stylesheet values.

| # | Element / trigger | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Preloader (first desktop visit) | Fades to invisible, then hidden | 800ms | 2800ms | cubic-bezier(0.9, 0, 0.1, 1) | CDP |
| 2 | Intro wordmark, part one | Scale 2 → 0.6 | 800ms | 0ms | cubic-bezier(0.9, 0, 0.1, 1) | CDP |
| 3 | Intro wordmark, part two | Scale 0.6 → 1, settles to bottom edge | 500ms | 2000ms | cubic-bezier(0.9, 0, 0.1, 1) | CDP |
| 4 | Roster block, first visit | translateY(-100%) → 0 | 500ms | 2000ms | cubic-bezier(0.9, 0, 0.1, 1) | CDP |
| 5 | Hover colour field | Background colour and opacity to 90% | 500ms | 0ms | cubic-bezier(0.77, 0, 0.18, 1) | CDP |
| 6 | Hover cover reveal | Opacity 0 → 1 | 500ms | 200ms (0ms on first hover into roster) | cubic-bezier(0.77, 0, 0.18, 1) | CDP + JS |
| 7 | Hover cover media | Scale 0.99 → 1, opacity held at 90% | 300ms | 0ms | cubic-bezier(0.77, 0, 0.18, 1) | CDP |
| 8 | Roster names on hover | Non-hovered names to 10% opacity; hovered stays 100% | 500ms | 0ms | ease | CDP |
| 9 | Filter row on hover | Opacity to 0, restored on leave | 500ms | 0ms | ease | CDP |
| 10 | Wordmark inversion over dark cover | Filter invert to white | 300ms | 0ms | ease | CDP |
| 11 | "Info" link hover | Opacity to 40% | 500ms | 0ms | ease | CDP |
| 12 | Bottom bar show/hide | Opacity | 500ms | 0ms | cubic-bezier(0.77, 0, 0.18, 1) | CSS |
| 13 | Information panel open/close | translateY(100%) → translateY(20%) and reverse | 800ms | 50ms | cubic-bezier(1, 0, 0.47, 1.01) | CSS |
| 14 | Page behind open panel | translateY(0) → translateY(-20%) and reverse | 800ms | 0ms | cubic-bezier(1, 0, 0.47, 1.01) | CSS |
| 15 | Filter item states | Sibling items to 30% opacity; active stays 100% | 500ms | 0ms | ease | CSS |
| 16 | Filter reflow of names | Names enter/leave the wall | not recorded | not recorded | not recorded | — |
| 17 | Click-to-copy "Email" label | Text swaps to "Copied", then restores | instant swap; restore after 1000ms | 0ms | none | JS |
| 18 | Page transition, slide variants | Incoming/outgoing translateY and opacity | 800ms | 0ms | cubic-bezier(1, 0, 0.47, 1.01) | CSS |
| 19 | Page transition, cover variant | Splash-grey field fades in/out | 500ms | 0ms | ease | CSS |
| 20 | Page transition, fade variant | Page crossfade | 300ms | 0ms | ease | CSS |
| 21 | Cover preloading stagger | Covers load one by one in background | 100ms gap between covers | after first paint | none | JS |
| 22 | Menu thumbnail fade (supporting state) | Thumbnail fade in/out | 300ms | 0ms | not recorded | JS |
| 23 | Lazy cover media (phone capture) | Opacity fade as media loads | 300ms | 0ms | ease | CDP |

## Responsive

Breakpoints are measured from the stylesheet: 1440px (panel body text steps from 18px to 16px), 1280px (roster names step from `8.3vh` to a fixed 64px), 900px viewport height (panel statement steps to 64.5px/70px and its inline wordmark to about 314px by 42px), 768px (the phone layout), and 2100px (an extra-large adjustment whose exact effect on the homepage is not recorded). Only the desktop 1440×900 and phone 390×844 sizes were capture-verified; intermediate widths follow the stylesheet rules above but were not separately observed, so treat tablet behaviour as derived, not verified.

At 768px and below the page becomes a scrolling list. The padding token drops to 22px. The roster block fills the viewport height and scrolls vertically with hidden scrollbars; the names stack in a single left-aligned column at 40px with 44px line-height, roman/italic alternation preserved, superscript letters at 16px sitting inline without the desktop tuck, and 6px space under each name. There are no hover covers, no colour fields, and no discipline caption on phones — covers and captions are removed entirely, and tapping a name follows its link. The filter row becomes a left-aligned stacked list under the names, 46px below the roster and 104px above the bottom bar, items at 17px line-height, still tappable with the same toggle behaviour. The bottom bar is fixed full-width with 56px top padding, 10px bottom padding, and a white gradient backdrop that fades from transparent to solid white at 58% of its height, so names dissolve under it as they scroll; the wordmark becomes the 30px symbol placeholder and "Info" stays at the bottom-right. The preloader never appears on phones. The information panel keeps its slide-up behaviour (starting from 120% below on phones) with 20px side padding; its statement centres at 50px/51px with the inline wordmark about 254px by 34px, the raised social link disappears in favour of a "SOCIAL" block inside the office stack, office blocks become a two-column grid with 30px row and 20px column gaps, team groups stack in one column at 14px, and the panel content gains 80px bottom margin so "Close" never covers the last team member.

## What does not exist

- No header or navigation bar above the roster; the wordmark and "Info" live at the bottom corners only.
- No hero image, hero headline, strapline, or call-to-action button on the homepage.
- No artist cards, thumbnails, grid, or list rows at rest; covers exist only as the hover state.
- No search field, sort control, or multi-select filtering; one discipline filter at a time.
- No news, journal, exhibitions, or case-study sections, and no client logo row.
- No footer columns, newsletter signup, or contact form on the homepage; contact details live only inside the information panel.
- No cookie banner, consent dialog, chat widget, or pop-up of any kind.
- No borders, drop shadows, rounded corners, or coloured buttons anywhere in the interface.
- No pagination and no infinite scroll; sixteen names, one screen on desktop.
- No dark-mode toggle; black appears only as the information panel and as hover colour fields.
- No visible scrollbars, even where the phone roster and the panel scroll internally.

## Build

Build a single-page homepage (plus the information panel as an in-page overlay) with semantic landmarks: the roster as a navigation list of sixteen artist links, the filter row as a group of toggle buttons, the bottom bar as a footer, and the panel as a dialog. Use CSS custom properties for the padding token (30px, 22px on phones), the palette in §1, and the two display sizes, so the 1280px, 1440px, 900px-height, and 768px steps are token changes rather than rewrites. Implement the hover theatre with a single state class per artist driving the colour field, cover, caption, name opacities, filter-row fade, and wordmark inversion together, so pointer, keyboard focus, and programmatic states cannot drift apart; preload cover placeholders lazily in the background with the measured 100ms stagger so the first hover is not blank. The panel and the page behind it must transform together with their measured timings, the panel content scrolling internally while the page behind is inert and pointer-disabled. Keep every media element a labelled placeholder box with its tint and framing (standard 90px matte, full-height, or fullscreen) recorded in markup data attributes. Honour reduced motion by skipping the intro, replacing slides and crossfades with instant state changes, and never autoplaying clip placeholders. All links and emails use the fictional `.example` domain, and no real names, places, or media appear anywhere, including comments and alt text.

## Verify

- At 1440×900 the resting page shows sixteen centred serif names, roman and italic alternating, superscript discipline letters tucked against each name, the five-item filter row beneath, the wordmark bottom-left, and "Info" bottom-right, on plain white with no other chrome.
- Hovering any name floods the viewport with that artist's tint at 90% opacity, reveals the cover in its correct framing after the measured delay, drops the other names to 10%, hides the filter row, shows the centred discipline caption, and inverts the wordmark over dark covers; leaving restores the wall.
- Moving directly from one name to another swaps covers without flashing back to white.
- Each filter leaves the correct count of names (Photographer 14, Director 14, Virtual 2, CGI 1, Stylist 1), dims its siblings to 30%, and clears when clicked again.
- "Info" slides the black panel up over 800ms to cover the lower four-fifths while the page shifts up 20% behind it; the statement, three offices, and eleven team members are present, "Email" labels copy and show "Copied" for 1000ms, and "Close" reverses the motion and returns focus.
- A first desktop visit plays the wordmark intro and roster slide with the measured delays; a repeat visit and any phone visit show the settled page immediately.
- At 390×844 the names form one scrolling 40px column, no covers or colour fields appear, the filter stacks under the names, the symbol and "Info" sit over the white gradient bar, and the panel statement is 50px with offices in two columns.
- Keyboard-only use can reach every artist link, toggle every filter, open and close the panel, and trigger the same cover reveal as hover; reduced-motion settings remove the intro and long slides.
- No real brand, person, place, or media appears anywhere; every email and link uses `.example`; there is no cookie banner or consent UI; measured timings match §8A and anything marked "not recorded" is implemented as a labelled estimate.
