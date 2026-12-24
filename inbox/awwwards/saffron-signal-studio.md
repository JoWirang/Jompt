---
title: Saffron Signal — Communication Studio Homepage
sourceUrl: https://www.jamarea.com/en
siteType: Agency & Studio
author: tole
tags: agency, branding, portfolio, fullscreen-menu, custom-cursor
---

# Saffron Signal — Communication Studio Homepage

## Role

You are a front-end developer building a single-viewport agency homepage. The whole experience fits inside one screen height: there is no long scrolling page, no hero paragraph, no services grid and no conventional footer. Instead the screen is a stage. Seven small project thumbnails are scattered across a twelve-column grid, a centred label flips between project titles as the visitor explores, and the studio name sits at the bottom in enormous condensed letters split into two words with a motto column between them. A black intro sequence plays on first load, a dark fullscreen menu slides up from below, and a custom red cursor follows the pointer and rewards a long press.

## Goal

Recreate that stage faithfully with fictional content: the intro, the fixed top bar, the scattered thumbnail field, the flipping project label with its index counter, the giant split wordmark with motto and call-to-action labels, the fullscreen menu with contact columns and a stepping image rail, and the custom cursor. Every label, project, place and contact detail below is invented; use exactly the fictional copy given here.

## Rules

- One viewport only. The homepage container is exactly one screen tall with hidden overflow; do not add scrollable sections below it.
- Keep the palette to the measured colours in §1. The red accent is used sparingly: the cursor dot, menu underlines and the active-page bar. Nothing else is red.
- All imagery is a labelled placeholder box. Never hotlink a real photograph, logo or client asset.
- Links are inert placeholders pointing at `.example` addresses or `#` anchors. The email address must use a `.example` domain.
- Do not add a cookie banner, a newsletter form, a chat widget, pricing, testimonials or a blog strip. None of those exist on this homepage.
- Respect `prefers-reduced-motion`: collapse transitions and animations to near-instant and show the final state.
- Text labels roll upward on hover (a duplicate label sits below and slides into place); never use a simple colour change as the only hover feedback on a text link.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours to use:

- Warm off-white page background: `#fefff8`
- Near-black ink for text, thumbnails' surroundings and the dark menu surface: `#1e1e1e`
- Signal red accent: `#e11010`
- Pure black for the intro backdrop: `#000000`
- Pure white for text on dark surfaces and the active nav underline: `#ffffff`
- Half-transparent black for the dim layer behind the open menu: `#00000080`

Type character, in two families only:

- A very tall, narrow, condensed display sans for the giant wordmark, the menu page names and other oversized words. Letters are tight, uppercase, line-height around 85–100%, sized with viewport-relative clamps so the wordmark always spans the width. The largest setting reaches roughly a quarter of the viewport width in cap height terms; menu words are a step smaller but still architectural.
- A neutral grotesque sans in medium and bold weights for everything else: 12px-equivalent uppercase bold micro-labels for navigation, contact details and the index counter; a mid size around 30px-equivalent bold uppercase for the flipping project title and the motto; body copy, where it appears at all, is large and tight. No serifs, no italics, no letter-spaced eyebrows beyond the natural uppercase setting.

Layout grid: twelve columns on wide screens, eight on medium, four on small. The content width is the viewport minus a fixed side offset on each side; gutters are generous (about 3rem on desktop, 2rem below). Breakpoints sit near 960px and 1280px, with an extra wide-and-short adjustment for very wide aspect ratios.

## §2 Intro sequence

On first load a pure-black fixed layer covers the whole viewport above everything else. Three small bold uppercase phrases appear centred near the top, rising from below a mask and fading in one after another: "MAKE SOME", then "NOISE RIGHT NOW", then "OH YES". They then rise away and fade out in quicker succession.

As those phrases leave, the two giant wordmark words — "SAFFRON" on the left, "SIGNAL" on the right — rise from below the bottom edge in off-white condensed type, and the motto "©SAFFRONSIGNAL COMMUNICATION STUDIO BRANDING AND DIGITAL MARKETING" drops into place centred near the top in bold uppercase. Finally the whole intro composition animates into the homepage composition: the two words travel outward to their bottom corners, the motto travels to its slot between them, and all three change colour from off-white to near-black as the black backdrop clears, revealing the off-white homepage underneath with the thumbnails and flipping label already in place. The homepage wordmark and motto stay hidden until this hand-off so there is never a double image. The intro plays once per load; it is not a gate and needs no click.

## §3 Fixed top bar

A slim fixed bar sits at the top with two elements only, both 12px bold uppercase. On the left, a small geometric mark (a simple left-pointing chevron-and-bar glyph drawn as inline SVG) followed by the word "MENU", which opens the fullscreen menu. On the right, the single word "Write", linking to a contact page placeholder. Both labels use the rolling hover: the visible word slides up and an identical copy slides in from below. There is no logo lockup, no search icon and no secondary navigation in this bar.

## §4 Thumbnail field

The middle of the screen holds seven project thumbnails, each a single column wide with a portrait aspect ratio of roughly 128:174, placed deliberately unevenly on the twelve-column grid in two loose rows: three across the upper row at columns 2, 4 and 9, and four across the lower row at columns 3, 6, 8 and 11. The gaps are part of the design — the field should feel scattered, not tiled. Each thumbnail is a labelled placeholder box (for example "Project image — Harborlight Hotels") with the image filling the box edge to edge, no border, no caption underneath and no rounded corners. The whole thumbnail is a link to that project's placeholder page.

At rest every thumbnail is fully desaturated — a black-and-white image — with the picture inside scaled up slightly and cropped by its frame. Hovering or focusing one thumbnail makes it the active project: that thumbnail blooms into full colour, its frame scales up to about 1.2 times its resting size while the picture inside settles back to natural scale, so the image appears to open out rather than simply zoom. At the same time the other six thumbnails fade back to 20% opacity, slowly, while the active one stays at full strength. Moving away reverses all of it: colour drains, the frame shrinks back, and every thumbnail returns to full opacity. On touch devices, tapping a thumbnail both activates it and follows its link placeholder.

The seven fictional projects, in order:

1. Harborlight Hotels — Loyalty strategy that keeps guests returning. Category: Digital.
2. Bellwether Insurance — Strategic rebranding. Category: Branding.
3. North Atlas — Photo, video and storytelling. Category: Branding, Digital.
4. (Re)Form — Furniture fair campaign. Category: Branding, Digital.
5. Volt and Vine — Match-day brand activation. Category line intentionally empty.
6. Volt and Vine Retail — Store communication identity. Category: Branding.
7. Clearcurrent — Water brand positioning. Category line intentionally empty.

## §5 Flipping project label

Centred over the thumbnail field, ignoring pointer events so it never blocks the thumbnails, sits the project label block. At its top is a small bold uppercase index counter in the form "( 001 )", updating to "( 002 )" through "( 007 )" for the active project. Below it, two stacked lines in 30px bold uppercase, centre-aligned: the project title line and the category line. Each line lives inside an overflow-hidden mask. When the active project changes, the outgoing title rolls upward out of its mask while the incoming title rolls up into place from below; the category line follows a beat later with the same roll. The label background matches the page background so the rolling text cleanly covers whatever passes behind it. When no project is active, the first project's title, category and "( 001 )" are shown.

## §6 Giant wordmark and motto

Anchoring the bottom of the viewport, the wordmark is split into two condensed uppercase words pushed to opposite edges: "SAFFRON" bottom-left and "SIGNAL" bottom-right, sized with a viewport clamp so they dominate the lower screen without wrapping. Between them, a centred column holds three stacked elements: a row of two small bold uppercase call-to-action labels, "DISCOVER" and "PROJECT", spread apart across most of the column width; the motto "©SAFFRONSIGNAL COMMUNICATION STUDIO BRANDING AND DIGITAL MARKETING" in 30px bold uppercase, centre-aligned over three lines; and beneath it the small bold uppercase line "LET'S MAKE NOISE". The two call-to-action labels rise from below their masks with a slight stagger when a project becomes active, inviting the visitor to open it, and settle back when nothing is active. This whole block is the footer — there is no separate footer section, no sitemap and no legal row on the homepage itself.

## §7 Fullscreen menu

Clicking "MENU" slides a near-black fullscreen panel up from below the viewport over a half-transparent black dim layer; closing it reverses the slide. The panel is a three-row grid.

Top row: four small bold uppercase links in a row, separated by commas — "HOME , ABOUT , SERVICES , WORKS" — with rolling hover labels. The current page name carries a thin white underline.

Centre row: three columns. The left and right edges hold the giant condensed words "SAFFRON" and "SIGNAL" again, vertically centred, cropped by the panel edges if needed. Between them is a media block: a left-aligned contact column, a portrait image, and a right-aligned social column. The left column, in 12px bold uppercase, lists the studio place "SAFFRON SIGNAL / LAKE SERENO / ITALY" as a map link placeholder, a language switcher offering "Español" and "English" with "English" active and underlined in red, then "MAIL hello@saffronsignal.example" and "PHONE +1 (555) 010-2910". The centre image is a portrait placeholder box (aspect ratio about 0.8) containing a vertical rail of the seven project placeholder images; the rail steps upward one image at a time in a continuous loop, jumping rather than gliding, so the menu image cycles through all seven projects. The right column lists "INSTAGRAM", "BLOG" and "LINKEDIN" stacked, the active language again, then "LEGAL INFO", "COOKIES ." and "PRIVACY" as inert placeholder links, and a fictional registration line "VAT 01234567890".

Bottom row: the five page names — "HOME", "ABOUT", "SERVICES", "WORKS", "WRITE" — in giant condensed uppercase along the bottom edge, each with a red underline bar that grows under the hovered or active name. On narrower screens the bottom names stack vertically instead, and the active name shifts right with a red bar appearing at its left edge.

## §8 Custom cursor

On devices with a fine pointer, the native cursor is replaced by a small red circular bullet, about 16px across, that follows the pointer with a smooth lagging glide rather than sticking rigidly to it. Beneath the bullet, the word "hold" is spelled out in small bold uppercase letters, each letter inside its own mask; the letters roll up into view in quick stagger when the pointer is over an interactive element and roll away afterwards. Pressing and holding the pointer makes the bullet swell to four times its size; if the press is held long enough it flips into a heart glyph and stays in that "loved" state, and releasing after a short press lets the bullet spring back elastically to normal size. The cursor never appears on touch devices, and it must never block clicks.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| First load | Intro phrases | Rise from mask, fade in, staggered | 1000ms, 300ms stagger, 250ms delay | expo | JS literal |
| First load | Intro phrases | Rise away, fade out, staggered | 1000ms, 100ms stagger | expo | JS literal |
| First load | Intro wordmark words and motto | Rise into place | 1000ms, 100ms stagger | expo | JS literal |
| Intro hand-off | Wordmark words and motto | Travel to homepage slots, colour to near-black | 1250ms | custom curve, fast start, long settle | JS literal |
| Hover | Text link labels | Duplicate label rolls up into place | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Hover | Character-split labels | Characters roll up, staggered | 1250ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured CSS |
| Project change | Flipping title line | Rolls up through mask | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Project change | Flipping category line | Rolls up through mask, delayed | 1000ms, 100ms delay | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Thumbnail hover | Active thumbnail frame | Scales to 1.2× and saturates from greyscale to colour | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Thumbnail hover | Picture inside active thumbnail | Settles from 1.2× to natural scale | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Thumbnail hover | Non-active thumbnails | Fade to 20% opacity | 2000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Thumbnail hover ends | Thumbnails | Return to full opacity, greyscale and resting scale | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP rendered |
| Project active | "DISCOVER" / "PROJECT" labels | Rise from masks, staggered | 1000ms, 100ms per step | cubic-bezier(0.19, 1, 0.22, 1) | Measured CSS |
| Menu open | Menu image rail | Steps through seven images, looping | 3500ms total, 7 steps | steps(7) | CDP rendered |
| Menu hover (narrow) | Page name | Shifts right, red bar fades in | 1000ms | cubic-bezier(0.19, 1, 0.22, 1) | Measured CSS |
| Pointer move | Custom cursor | Lagging follow glide | 800ms | power4 | JS literal |
| Pointer over interactive | Cursor "hold" letters | Roll up, staggered | 1000ms, 20ms per letter | cubic-bezier(1, 0, 0, 1) | Measured CSS |
| Pointer press and hold | Cursor bullet | Swells to 4× scale | 1250ms | expo.inOut | JS literal |
| Pointer release after hold | Cursor bullet | Springs back to normal | 800ms | elastic.out(1, 0.8) | JS literal |
| Pointer release, short press | Cursor bullet | Returns to normal | 600ms | power4 | JS literal |
| Page change | Transition backdrop | Dark panel rises | 1350ms | custom curve, fast start, long settle | JS literal |
| Page change | Outgoing page | Dims and lifts | 2000ms | power4.out | JS literal |
| Page change | Project image | Flies to its destination frame | 1250ms | custom curve, fast start, long settle | JS literal |

Anything not listed here — including the exact menu panel slide timing — is not recorded; choose a value consistent with the table rather than inventing a measured figure.

## Responsive

Desktop is the reference composition: twelve columns, scattered thumbnails, split wordmark. Between roughly 960px and 1280px the grid drops to eight columns and the thumbnail field keeps its scattered feel with adjusted placements. Below roughly 960px the grid is four columns and the thumbnail field becomes a horizontal snap-scrolling row of portrait cards, each about three columns wide, with the scrollbar hidden and cards snapping to centre; the flipping label and index still track the centred or tapped project. The wordmark words shrink with the viewport clamp and the motto column narrows but stays between them. The menu's bottom page names stack vertically with the red left bar on the active name, and the menu contact columns compress around the centre image. The custom cursor is disabled on touch devices. The intro still plays, with the wordmark sized to the smaller width. Small-screen layout above follows the measured breakpoints; small-screen animation timing is not recorded, so reuse the desktop durations rather than inventing separate mobile values.

## What does not exist

- No scrolling page content below the fold; the homepage is one screen.
- No hero headline paragraph, subheading or primary button.
- No services list, capabilities grid, client logo wall, testimonials, statistics or awards row.
- No conventional footer, sitemap, newsletter signup or social icon row on the homepage itself.
- No search, no cart, no account or login, no pricing.
- No cookie banner in the build, and no chat widget.
- No video background and no canvas or WebGL scene; motion is type, masks, opacity and transforms only.

## Build

Build a single self-contained page with semantic landmarks: a header for the top bar, a main region for the thumbnail field and flipping label, and a navigation region for the fullscreen menu. Use CSS custom properties for the six measured colours, the grid columns, gutters and side offset, with the 960px and 1280px breakpoints adjusting them. Implement the rolling labels with duplicated text inside overflow-hidden masks, the flipping label with masked lines keyed to the active project index, and the thumbnail dimming with opacity transitions. Drive the intro, menu slide, cursor follow and press-and-hold with a small animation helper or the Web Animations API using the durations and easings in §8A; the intro hand-off should measure the intro and homepage wordmark positions and animate between them. All seven project images and the menu rail images are labelled placeholder boxes with descriptive text. Keep everything keyboard accessible: thumbnails and menu links are real links, the menu opens and closes with Escape, and focus states are visible.

## Verify

- Load the page: black intro, three phrases, giant words rise, then travel to the bottom corners turning near-black as the off-white stage appears.
- The stage fits one screen height with no page scroll; seven portrait thumbnails sit scattered, three upper and four lower.
- Hover each thumbnail: it saturates from greyscale to colour and scales up while its picture settles, the other six fade to 20%, the index counter and flipping title/category update with a rolling mask, and "DISCOVER / PROJECT" rise between the wordmark words.
- Hover "MENU", "Write" and menu links: labels roll upward rather than changing colour.
- Open the menu: dark panel slides up over a dim layer, contact columns flank a stepping image rail cycling seven placeholders, giant page names line the bottom with red underlines.
- Move the pointer: a red bullet follows with a lag, "hold" letters roll in over interactive elements, press-and-hold swells the bullet and flips it to a heart.
- Resize to a narrow width: thumbnails become a snap-scrolling row, menu names stack, no custom cursor on touch.
- Check the palette contains only the six measured colours and the red appears only on the cursor, menu underlines and active bars.
