---
title: Mara Veld — Spatial Creative Director
sourceUrl: https://gunespeksen.com
siteType: Portfolio
author: tole
tags: portfolio, dark, draggable-gallery, tiny-type, fullscreen
---

# Mara Veld — Spatial Creative Director

## Role

You are a front-end developer building a single, fixed, fullscreen portfolio page for a fictional spatial creative director. The whole experience lives in one viewport: there is no page scroll, no conventional hero section, and no footer block. Instead, a draggable canvas of project thumbnails fills the screen, framed by tiny fixed labels in the corners and a small two-part menu floating at the right edge. Opening a project expands it into a large stacked-card gallery; opening the info view blurs the canvas away and reveals a biography and portrait.

## Goal

Recreate that quiet, gallery-like one-pager: near-black background, warm off-white 11px uppercase labels with wide letter-spacing, a dense field of mixed-aspect-ratio image tiles the visitor drags around, hover text-swap menu items whose duplicate line rolls up in oblique, and a cinematic expand-to-large-view transition. All copy, names, projects, and contact details are fictional placeholders (use a `.example` address such as hello@maraveld.example). Do not reproduce any real person's name, biography, client list, or imagery.

## Rules

- One screen only: `overflow: hidden` on the page, `touch-action: none`, text selection and image dragging disabled.
- Every label is tiny (11px), uppercase, and letter-spaced; nothing on the page is large except the project imagery itself and one 18px italic serif title in the large view.
- No cookie or consent banner, no popup, no newsletter modal, no social feed, no pricing, no testimonials.
- Motion timings come only from the measured table in §8A; anything not listed there is "not recorded" — do not invent millisecond values.
- Imagery is placeholder project stills and muted looping clips in mixed aspect ratios (9:16, 3:4, 1:1, 4:3, 16:9); video tiles carry a small circular play badge.

# Replica Specification

## §1 Palette and type

Measured palette (five values, homepage CSS only): background `#0a0a0a`, tile surface `#141414`, primary text `#e8e5df`, dimmed text `#808080`, and pure white `#fff` reserved for the large-view title and context line. A soft radial vignette darkens the corners over the tile field. Type is a geometric humanist sans (measured family name: "Futura PT", book weight, with a true oblique for hover states) for everything except the large-view project title, which is a thin italic serif (measured family name: "Canela", weight 100 italic, 18px on a 28px line). Base label size is 11px with a 19px line height; the biography is 14px/1.5, justified. Page margin token is 30px on desktop.

## §2 Fixed frame: header, footer, loading

The header is fixed to the top margin, pointer-events off: the fictional name sits top-left in 11px uppercase with 0.35em letter-spacing, and the role sits top-right right-aligned across three short lines ("Spatial / Creative / Director"). The role word periodically swaps with a character-stagger roll (see §8A). Bottom-left, a dimmed spaced-out year ("2 0 2 6", 0.25em letter-spacing) acts as the footer. During load, a hairline 0.5px progress bar grows along the bottom above the margin while a percentage counter sits bottom-right; a small cycling thumbnail preview plays near the centre, then shrinks away as loading completes at 100%.

## §3 Draggable thumbnail field (small gallery)

The main surface is a fullscreen viewport containing an oversized canvas of absolutely positioned tiles in the five aspect ratios above, laid out in a loose grid taller than the screen. Tiles start slightly dimmed (brightness 0.82) and brighten to full on hover, rising above neighbours. The cursor is `grab`, becoming `grabbing` while dragging; pressing scales the whole viewport to 0.975. Dragging pans the canvas with inertia; the exact inertia curve is not recorded. On load completion the tiles stagger in from a slight offset, scale 0.93, and opacity 0. A skip link ("Skip to gallery") exists for keyboard users, hidden off-screen until focused.

## §4 Right-edge menu with hover text-swap

Vertically centred at the right margin, two menu anchors sit side by side with a wide gap: "Selected Works" and "Info & Contact". Each head and each dropdown item is built from two stacked copies of the same word; on hover the top copy rolls up out of its line-height mask and the oblique duplicate rolls in beneath it. The works dropdown lists four categories (Immersive, AR, Logos, Architecture); hovering one swaps its label for a "Coming Soon" marquee that only runs while hovered. The contact dropdown lists "Mail" (clicking copies/reveals the fictional `.example` address with a brief label swap) and "Professional Network" as an external link. Dropdown items slide up into place with a stagger when opened and collapse upward when closed; while a child item is hovered, the parent head dims to the grey tone. A small oblique "Works" caption appears beside the menu in the large view.

## §5 Info overlay: biography and portrait

Choosing Info & Contact fades in a full-screen dark overlay over the blurred tile field (the canvas blurs to 16px at 0.38 brightness behind it). The biography paragraph appears upper-left, justified, at most 720px or 52vw wide, revealed word by word rising from behind individual masks. Below it, a portrait image (7:5 aspect, same max width) is revealed by a clip-path wipe from top to bottom after a short delay. Closing reverses both: words exit upward, the portrait clips away, and the canvas unblurs. The contact head locks into its oblique "Contact" state while the overlay is open.

## §6 Large gallery: expand, stack, navigate

Clicking a tile expands it: the clicked image flies from its tile rectangle to a large centred card while every other tile shrinks to scale 0.18 and fades out. The large view is a stack — current card centred, previous card translated up and faded, next card entering from below at scale 0.9 — with a deep soft shadow. Left of centre, fixed at mid-height, the project title (italic serif) and a 10px uppercase context line at 50% opacity slide in from below their clip masks, context delayed after the title. A counter ("current / total") sits bottom-left and a "Close" text-swap button bottom-right. Wheel, arrow keys, drag, and swipe step through projects; title and context swap direction-aware (outgoing line exits toward the navigation direction, incoming enters from the opposite side), and a transient "Scroll" hint can replace the counter. Closing flies the hero image back into its tile while the other tiles scale and fade back in with a random-order stagger.

## §7 Capture note (honest status)

This specification was written from a terminal inspection of the homepage HTML, its single linked stylesheet, and its main script, and its motion table was then verified with a live CDP animation capture at 1440×900 and 390×844 (re-capture batch R20, 26 Dec 2026). Desktop recorded 146 started events, of which 49 were canceled and 1 was the loading-percentage fade, leaving 96 genuine events; mobile recorded 61 started, 9 canceled and 1 loading-percentage fade, leaving 51 genuine. No consent, popup, loader, or spinner control was clicked or hovered: gate targets were empty in both viewports, and the hover/click targets were only the two menu heads, dropdown items, tile images, and the large-view Close button. §8A lists only durations, delays, and easings measured in that capture; interrupted transitions that the browser reported with shortened reversal durations are noted as reversals, and motions the capture did not reach (tile stagger-in, hero flight, large-view navigation, biography/portrait reveals, drag inertia) are marked not recorded rather than carried over from static inspection.

## §8A Motion Table

CDP-measured rows only (1440×900 and 390×844, re-capture R20). Anything not listed with a measured value is not recorded — do not invent millisecond values for it.

| Trigger | Element | Effect | Duration | Easing / delay (measured) |
|---|---|---|---|---|
| Hover / menu state | Menu head and Close duplicate labels | Oblique duplicate rolls up through its mask (transform) | 450ms | cubic-bezier(.76,0,.24,1), delay 0ms, both viewports |
| Menu open/close | Dropdown items | Slide (transform) into / out of place | 450ms | cubic-bezier(.23,1,.32,1), per-item delays in 40ms steps (0–240ms observed) |
| Menu open/close | Dropdown items | Fade (opacity) with the slide | 400ms | ease, same 40ms-step delays (0–240ms observed) |
| Menu open/close | Dropdown container | Max-height opens/closes | 500ms | cubic-bezier(.23,1,.32,1), delay 0ms |
| Menu open/close | Dropdown container | Fade (opacity) | 400ms | ease, delay 0ms |
| Hover | Tile image | Brightness filter change | 350ms | ease, delay 0ms, both viewports |
| Menu state | "Works" caption / Close button | Fade (opacity) in | 400ms | ease, delay 0ms |
| Info close (reversal) | Info overlay | Opacity / visibility reversal after an interrupted open | 3476ms / 2632ms | cubic-bezier(.25,.8,.25,1) / ease; full open was canceled in capture, so its completed duration is not recorded |
| Info close | Canvas behind overlay | Blur/brightness filter returns (fast variant, mobile) | 800ms | ease, delay 0ms; desktop reversal measured 556ms and 728ms |
| Hover (WAAPI snapshot) | "Coming Soon" marquee | Horizontal marquee loop, paused in capture | 3500ms loop | linear, infinite iterations |
| Load complete | Tiles | Stagger in from offset/scale/opacity | not recorded | not reached as a completed CDP event |
| Tile click | Hero image and sibling tiles | Fly to centred card / shrink and fade | not recorded | tile click not exercised in capture |
| Large view | Card stack, title/context, counter | Settle, mask rises, direction-aware swaps | not recorded | not exercised in capture |
| Info open | Biography words, portrait | Word-mask rise, clip-path wipe | not recorded | not reached as completed CDP events |
| Idle | Header role word | Character-stagger roll | not recorded | not observed in capture window |
| Drag pan | Canvas | Momentum/inertia after release | not recorded | not exercised in capture |
| Wheel / swipe | Large gallery | Step threshold per gesture | not recorded | not exercised in capture |

## Responsive

At or below 1024px the page margin token drops from 30px to 28px. At or below 768px the margin is 20px, label line height grows to 21px, the biography spans the full width at 14px/1.3 with its top position computed so header, biography, portrait, and menu distribute evenly, and the portrait becomes full-width at a 7.8:5 aspect with a grayscale filter. The menu moves from mid-right to a bottom band (25% from the bottom), the "Works" caption aligns with that band, and the large-view title/context sit inside a blurred backdrop strip (25px blur, 65% brightness) whose height animates to 36px. Hover text-swaps are gated to true pointer devices so taps do not stick on touch screens; the Close button gets a tap-triggered version of the same roll. The tile field remains drag-panned on touch.

## What does not exist

No scrolling page, no hero headline, no about section below a fold, no project detail pages, no case-study text blocks, no client logo row, no services list, no pricing, no blog, no form (contact is a mail link and one external profile link), no cookie/consent banner, no popup, and no footer beyond the spaced year and the loading percentage.

## Build

Build a single-page app with a fixed frame (header, year, percentage, menu, close button), a pannable tile canvas, an info overlay, and a large-gallery overlay. Load project data from a local JSON-style array (title, context, aspect ratio, media type) so tiles, stack, counter, and meta all render from one source. Use an animation library with split-text-by-words/chars and a custom cubic-bezier ease equivalent to cubic-bezier(.86,0,.07,1) for hero flights. Keep all state in one mode variable (loading / gallery / info / large) and disable canvas dragging whenever a menu, overlay, or large view is active. Placeholder media only; fictional copy throughout.

## Verify

Check at 1440×900 and 390×844: the page never scrolls; the loading bar and percentage complete and tiles stagger in; dragging pans the field with grab/grabbing cursors and the press scale; every menu label performs the oblique roll on hover (and not on touch); the "Coming Soon" marquee runs only while its item is hovered; Info blurs the canvas, reveals biography words and the portrait wipe, and reverses cleanly; clicking a tile flies it to the centred card while siblings shrink away; wheel/arrows/swipe navigate with direction-aware title swaps and a correct counter; Close returns the hero to its tile; mobile shows the 20px margin, bottom menu band, blurred meta strip, and grayscale portrait. Confirm no real names, domains (other than the sourceUrl in the header), or consent UI appear anywhere.
