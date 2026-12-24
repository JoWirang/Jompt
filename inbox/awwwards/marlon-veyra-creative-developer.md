---
title: Marlon Veyra — Creative Developer Portfolio
sourceUrl: https://clementgrellier.fr/
siteType: Portfolio
author: tole
tags: portfolio, creative-developer, intro-animation, minimal, black-and-white
---

# Marlon Veyra — Creative Developer Portfolio

## Role

You are a senior creative developer rebuilding a one-screen personal portfolio homepage. The whole experience is a short choreographed intro that lands on a calm, typographic hero: a black opening panel, a sideways slide into a white panel, one enormous name, a looping showreel placeholder, a short statement, and a floating pill navigation. Precision of timing matters more than quantity of content — there is almost nothing on the page, so every movement is visible.

## Goal

Recreate the homepage as a single viewport-height screen (no scrolling content below the fold) for a fictional creative developer, Marlon Veyra, based in Paris. A visitor should watch the name-and-role titles appear on black, feel the whole stage slide sideways into white, read the statement beside the showreel, and finish with the pill navigation rising into place at the bottom centre. Two calls to action lead onward: a filled-on-hover pill button to the work page and a quiet underlined text link to a quick overview.

## Rules

- Fictional identity only: the person is Marlon Veyra; use `hello@marlonveyra.example` if an address is ever needed, and placeholder `#` hrefs for Work, About and Overview.
- Strictly black and white with light greys; no accent colour anywhere.
- One screen only: the hero fills `100svh`, overflow hidden, no footer, no project grid, no form on this page.
- Media is a labelled placeholder box (`[Showreel video — muted, looping, autoplay]`), never a hotlinked asset.
- No cookie or consent banner, no popup, no loader percentage, no preloader gate the visitor must dismiss; the intro plays automatically on load.
- Respect `prefers-reduced-motion`: collapse transitions and animations to near-instant and show the final white panel state.
- Keep an accessible skip link ("Skip to main content") and a screen-reader-only heading with the full name and role, while the giant visual name is decorative.
- Motion durations below are measured values; do not retime the sequence into a generic fade-in.

# Replica Specification

## §1 Palette and type

Measured palette, six values only: black `#000000` (opening panel, text, active nav pill, button fill on hover), white `#ffffff` (main panel, opening titles, active nav label), pale grey `#ededed` (nav pill track), light grey `#dedede` (hairlines and quiet surfaces), soft grey `#e4e4e4` (custom cursor disc), and near-black `#1a1a1a` (rare deep surface). Nothing else: no blue links, no coloured hover states.

Type is a single humanist sans family in two weights — a light weight for the giant opening titles and the paragraph, a regular weight for the huge name and UI labels. Character: clean, slightly narrow, tight tracking on display sizes (`-0.05em` to `-0.1em`), line-height `1` on headings, `1.5` on body text. Base size `1.6rem` on a `10px` root. The giant name is set around `11.1vw` so the single unspaced word spans the padded width edge to edge; adjust the size to the fictional name length so it still fills the width. The statement heading is `2.4rem`; the paragraph is light weight, justified, about `34rem` wide. Small link text sits near `1.4rem`.

Two easing curves drive everything: a soft ease-out `cubic-bezier(0.15, 0.9, 0.34, 0.95)` for fades, tracking and the cursor, and a strong in-out `cubic-bezier(0.76, 0, 0.24, 1)` for panel slides, the nav and label swaps. A third curve, `cubic-bezier(0.42, 0, 0.24, 1)`, is reserved for page-to-page transitions.

## §2 Opening black panel

The stage is a horizontal track twice the viewport width (`200%`, flex) inside a `100svh` overflow-hidden intro whose background is black. The left half is the black opening panel; the right half is the white main panel, initially off-screen. On the black panel, three light-weight white titles at `10vw`, line-height `1`, are absolutely placed: the name in lowercase at the top-left, the word "creative" near `top: 40%; left: 40%`, and "developer" anchored to the bottom-right. They start invisible with very tight tracking (`-0.1em`) and settle to full opacity at `-0.06em` tracking (about `-0.02em` on small screens). The choreography starts almost immediately after load — the animate state is applied at roughly 150 ms — and the three titles stagger in with delays of 0 ms, 400 ms and 600 ms. The visitor reads name, then role, diagonally across the black field.

## §3 Sideways slide into the white panel

After a held beat, the whole 200%-wide track translates left by half its width (`translateX(-50%)`), carrying the black panel out and the white panel in. This is the signature move: one continuous sideways wipe of the entire stage, not a fade or a curtain. It begins about 1.2 s after the animate state is applied (so roughly 1.35 s after load) and takes a full second with the strong in-out curve. The black panel must remain fully rendered during the slide so the wipe edge is a hard vertical line sweeping across the screen.

## §4 White panel: giant name, showreel and statement

The white panel opens with the name as one unspaced uppercase word — `MARLONVEYRA` — at display size with `-0.05em` tracking and modest horizontal padding (`1.2vw`). Each character animates in individually: from opacity 0, shifted `10px` right and blurred `10px`, to sharp and in place, 1000 ms per character with an 80 ms stagger and an ease-in-out curve, starting at about 1.6 s into the timeline, overlapping the tail of the panel slide. Below, a two-column row inside `2vw` side padding: the left column holds the showreel placeholder (wide, up to about `1080px`, pulled slightly up with a small negative top margin) with the statement heading under it — "Bringing ideas to life, from pixel-perfect interfaces to the code that powers them." The right column holds the intro copy, pushed down (`padding-top` around `25vh`) and indented (`padding-left` around `30%` of the column): one justified light paragraph — "I'm a French creative developer who cares about design. I build complete products, from precise, animated interfaces to the backend and AI behind them." — followed by the two calls to action in a row.

## §5 Calls to action

The primary action is a pill outline button, `4.8rem` tall, `2.4rem` horizontal padding, `1px` black border, fully rounded (`2.4rem` radius), labelled "See my projects". It contains two stacked copies of the label: the resting copy and a white hover copy parked below, blurred `5px` and scaled up. On hover the pill fills black over 400 ms while the resting label blurs, shrinks and exits upward and the hover copy rises into place sharp — a rolling label swap, not a simple colour change. Beside it, the secondary "Quick overview" text link (`1.4rem`, `2.4rem` left margin) carries a `1px` underline that scales in from the left on hover and out to the right on leave, 400 ms with the soft ease-out.

## §6 Floating pill navigation

Fixed at the bottom centre (`bottom: 2.4rem`), the navigation is a `4.8rem`-tall pill with three items — Home, Work, About — each `2.4rem` horizontal padding. It starts translated `10rem` below its resting place, fully off the bottom edge. At about 2.2 s into the timeline it rises into place over 800 ms with the strong in-out curve. Its pale grey track (`#ededed`) grows from width 0 to full width over the same 800 ms, a black active indicator pill slides and resizes behind the current item (about `9.2rem` wide for Home, 600 ms), and the three labels fade in with a 600 ms fade delayed 800 ms, so the pill assembles before its words appear. The active label is white on the black indicator; inactive labels are black. Each label uses the same rolling swap as the button on hover: resting copy blurs and exits up, hover copy rises from below, 400 ms. The nav stays fixed above everything else (`z-index` 10).

## §7 Custom cursor and page transition

On wide screens a custom cursor disc follows the pointer: a `2rem` circle in soft grey at 40% opacity, offset so its centre tracks the pointer, trailing with a long 900 ms soft ease-out transform transition so it lags and glides rather than sticking. Over interactive elements it darkens to black, rises to 80% opacity and shrinks to 80% scale over 400 ms. It is pointer-events-none and sits above all content. It does not appear on touch devices. For navigation away from the homepage, a full-screen black transition layer (initially invisible) fades in over 1000 ms while the outgoing page slides left and blurs, and the incoming page slides in from the right over 1000 ms with the third easing curve; only the homepage side of this needs to feel right, the destination pages are placeholders.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay / stagger | Easing |
|---|---|---|---|---|---|
| Load (~150 ms) | Opening title 1 (name) | Opacity 0→1, letter-spacing -0.1em→-0.06em | 800 ms | 0 ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Load | Opening title 2 ("creative") | Opacity 0→1, letter-spacing settles | 800 ms | 400 ms delay | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Load | Opening title 3 ("developer") | Opacity 0→1, letter-spacing settles | 800 ms | 600 ms delay | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Load | Stage track (200% wide) | translateX 0→-50%, black panel wipes out, white panel in | 1000 ms | 1200 ms delay after animate state | cubic-bezier(0.76, 0, 0.24, 1) |
| Load (~1.6 s) | Giant name characters | Opacity 0→1, x +10px→0, blur 10px→0, per character | 1000 ms | 80 ms stagger | ease-in-out (power3 style) |
| Load (~2.2 s) | Pill navigation | Rises from translateY(10rem) to rest | 800 ms | — | cubic-bezier(0.76, 0, 0.24, 1) |
| Load (~2.2 s) | Nav grey track | Width 0→100% | 800 ms | — | cubic-bezier(0.76, 0, 0.24, 1) |
| Load (~2.2 s) | Nav active indicator | Width grows to ~9.2rem behind Home | 600 ms | — | cubic-bezier(0.76, 0, 0.24, 1) |
| Load (~2.2 s) | Nav item labels | Opacity/visibility fade in | 600 ms | 800 ms delay | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Hover | Pill button "See my projects" | Fill to black; label rolls up with blur/scale swap | 400 ms | — | cubic-bezier(0.76, 0, 0.24, 1) |
| Hover | Nav item label | Rolling blur/scale label swap | 400 ms | — | cubic-bezier(0.76, 0, 0.24, 1) |
| Hover | "Quick overview" underline | scaleX 0→1, origin flips left/right | 400 ms | — | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Pointer move | Custom cursor disc | Trailing follow toward pointer | 900 ms | — | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Hover interactive | Custom cursor disc | Darkens, opacity 0.4→0.8, scale 1→0.8 | 400 ms | — | cubic-bezier(0.15, 0.9, 0.34, 0.95) |
| Navigate away | Page transition layer + panels | Black layer fades in; page slides left with blur; next page slides from right | 1000 ms | — | cubic-bezier(0.42, 0, 0.24, 1) |
| Ambient | Showreel placeholder | Muted looping autoplay video | not recorded | — | not recorded |

Anything not listed — scroll-triggered reveals, parallax, marquee loops — does not occur on this homepage; its timing is not recorded because it does not exist here.

## Responsive

The layout breakpoint is `991px`: at or below it, the two columns stack to full width and wrap, container padding widens to `4vw`, the giant name sits near `10.7vw` with `3vw` padding, the showreel placeholder takes the full column width with no negative margin, and the intro copy block moves up (`padding-top` about `5rem`, `padding-left` about `14%`) with the paragraph at 90% width and `1.5rem`. The opening titles keep their diagonal placement with looser final tracking (about `-0.02em`). The intro sequence itself is unchanged on small screens — same titles, same sideways slide, same nav assembly — verified at a 390×844 viewport as well as 1440×900 desktop. The custom cursor is desktop-pointer only. The pill nav remains bottom-centred and fixed at both sizes; the page never scrolls at either size because the hero is exactly one screen tall.

## What does not exist

No scrolling sections below the hero, no footer, no project grid or case-study cards on the homepage, no services list, no testimonials, no pricing, no contact form, no newsletter field, no social icon row, no language switcher, no theme toggle, no cookie or consent banner, no popup or modal, no percentage preloader, no hamburger menu (the pill nav is the whole navigation), no accent colour, and no imagery other than the single showreel placeholder. Work, About and Overview are separate pages reached from the nav and calls to action; do not invent their content on this page.

## Build

Build a single static page: skip link, main landmark containing the intro stage (200%-wide flex track, black left panel with three absolutely placed titles, white right panel with the giant split-character name, two-column showreel/statement and copy/actions row), fixed pill nav, custom cursor element, and a hidden black transition layer. Split the giant name into per-character spans in script (keeping the screen-reader heading intact). Drive the load timeline from one animate class applied shortly after load for the CSS transitions, plus a small scripted tween for the character stagger and the timed nav reveal at the measured marks (animate ~150 ms, characters ~1.6 s, nav ~2.2 s). Use CSS custom properties for the two main easing curves so every transition shares them. Smooth-scroll behaviour is unnecessary on a non-scrolling page; do not add scroll-jacking. Placeholder media only, labelled boxes with the role written inside.

## Verify

Check at 1440×900 and 390×844: the black panel shows the three titles staggering in diagonally; the stage then wipes sideways in one second with a hard edge; the giant name characters resolve from blur with the 80 ms stagger; the pill nav rises, its track grows, the black indicator lands behind Home and labels fade in last; total intro settles in roughly three seconds and the page does not scroll. Hover the pill button and each nav label for the rolling blur swap, the overview link for the directional underline, and move the pointer to confirm the cursor disc trails and darkens over interactive elements. Confirm only black, white and the listed greys appear, the fictional name is used throughout, no banner or popup appears, and reduced-motion shows the final state immediately.
