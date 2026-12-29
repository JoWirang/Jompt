---
title: Vale Lumière Holding Page
sourceUrl: https://charettecosmetics.com
siteType: Shopping & Retail
author: tole
tags: holding-page, slate-overlay, centred-notice, photo-backdrop, minimal
---

# Vale Lumière — Resting Address Holding Page

## Role

You are a senior front-end engineer rebuilding, from scratch, a single
full-viewport holding page for a fictional beauty retailer called
**Vale Lumière**. The reference is not a shopfront: it is the quiet
notice a visitor meets while an address is resting between owners. One
photographic backdrop fills the screen, a translucent slate veil sits
over it, and exactly three things float in the middle — a short centred
headline, one small underlined link beneath it, and a modest wordmark
near the bottom. Every word in your build is the fictional copy supplied
here. Do not copy any real brand name, host name, address or sentence
from anywhere else; if a detail is not specified, invent neutral
placeholder content in the same register or omit it.

## Goal

Produce one self-contained page that reproduces the structure,
proportions, palette, typography and stillness of that notice at desktop
(1440×900) and mobile (390×844). The mood is calm and slightly melancholic:
a crowd photograph softened behind slate, generous empty space, light
white type, and a single link whose underline quietly brightens on hover.
There is no navigation, no product, no form and no footer menu — the
emptiness is the design, so resist adding anything that fills it.

## Rules

1. One page only. The single link points to
   `https://vale-lumiere.example/about-this-address`; never link to a
   real third-party site.
2. All contact details, if any are needed, use placeholders such as
   `hello@vale-lumiere.example`. Social links, if shown at all, point to
   `https://vale-lumiere.example/social/...`.
3. No cookie banner, consent bar, privacy pop-up, newsletter modal, chat
   widget, age gate or promotional overlay of any kind.
4. No stock-photo URLs and no hotlinked imagery. The backdrop is a CSS
   gradient/pattern placeholder panel in the palette colours, labelled
   with its intended subject in an `aria-label`, and the wordmark is
   inline SVG lettering you draw yourself.
5. Use only the three measured hex colours listed in §1 for solid fills,
   text and borders. Tints come from opacity of those colours, never
   from new hex values.
6. Typography comes from a locally available system sans stack shaped as
   described in §1. Do not load webfonts from a CDN and do not name any
   real commercial typeface in code or comments.
7. Motion timings in §8A are measured values. Where the table says
   "not recorded", choose a tasteful equivalent and do not present your
   guess as measured in comments.
8. Respect `prefers-reduced-motion`: the link underline changes instantly
   and nothing else moves.
9. The page must remain fully readable with JavaScript disabled; in fact
   it needs no JavaScript at all.
10. Keep the DOM semantic: one `<h1>` for the notice, a `<p>` for the
    link line, and a `<footer>` for the wordmark.

# Replica Specification

## §1 Palette and type

### Palette (measured, three values — use no others)

| Token | Hex | Role |
|---|---|---|
| `--slate` | `#2e4453` | Backdrop base colour behind/around the photo panel |
| `--white` | `#fff` | Headline, link text, link underline, wordmark |
| `--mist` | `#f6f6f6` | Page background outside the full-height panel |

The veil over the photograph is the slate colour at 50% opacity,
expressed as `rgba(46,68,83,.5)`. The resting link underline is white at
50% opacity, `rgba(255,255,255,.5)`, rising to full white on hover.
There are no shadows, no borders other than that 1px underline, and no
corner radius anywhere: every edge is square.

### Type system

One family: a neutral system sans stack such as
`-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
The character is plain and institutional — light weights, sentence case,
no letter-spacing tricks, no uppercase micro-labels.

| Style | Size | Notes |
|---|---|---|
| Headline (`<h1>`) | 40px | Weight 300, line-height 1.4, centred, white |
| Link line (`<p>`) | 15px | Weight 400, line-height 1.5, centred, white |
| Wordmark | 180×45px box | Drawn lettering, white, no visible caption |

The headline keeps its 40px size at every viewport width; on a narrow
phone it simply wraps onto more lines inside its half-width column,
which is part of the reference character.

## §2 Full-viewport backdrop and veil

The outer panel is `display:flex`, width and height 100% of the
viewport, padding 0, background slate `#2e4453` under a cover-sized
photographic placeholder anchored top-centre, no-repeat, fixed
attachment. In your build the photograph is a layered CSS gradient in
slate and mist tones suggesting a soft crowd scene, with
`aria-label="Placeholder backdrop: softly blurred crowd photograph"`.
Inside it, a wrapper fills the panel, lays out as a centred flex column
(`justify-content:center; align-items:center; flex-direction:column`),
and carries the `rgba(46,68,83,.5)` veil so the white type stays legible
over any part of the image. Nothing scrolls: the whole composition is
exactly one screen tall, and the mist page background only shows if the
panel ever falls short of the viewport.

## §3 Centred notice

The notice column is 50% of the wrapper width, centred with automatic
margins, text centred throughout. The headline reads, in fictional copy:

> This address is resting.

It sits with `margin:0 0 .5em`, 40px, weight 300, line-height 1.4,
white. Directly beneath it, one paragraph at 15px, line-height 1.5,
white, containing a single link labelled "Learn more". The link has no
text decoration; instead it carries a 1px bottom border in
`rgba(255,255,255,.5)`. On hover or keyboard focus that border becomes
solid white. The link is the only interactive element on the page, so
give it a clearly visible focus state using the same full-white
underline plus a 1px white outline offset by 3px.

## §4 Wordmark footer

Below the notice, still inside the centred column, a footer block 50%
wide with `padding:2em` holds the wordmark: an inline SVG or styled
text reading "Vale Lumière" inside a 180×45px box, white, left-aligned
within its block as in the reference, linking to
`https://vale-lumiere.example/`. No copyright line, no menu, no social
icons — the mark alone closes the page. Keep at least the same visual
gap between the link line and the wordmark as the column's natural
centring produces; do not pin the footer to the bottom edge, because in
the reference it travels with the centred group.

## §8A Motion Table

| # | Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Hover on (desktop) | "Learn more" link underline | Border-bottom colour from white 50% to white 100% | 200ms | ease | CDP |
| 2 | Hover off (desktop) | "Learn more" link underline | Border-bottom colour returns from white 100% to white 50% | 200ms | ease | CDP |
| 3 | Page load | Headline, link, wordmark | Entrance of any kind | not recorded | not recorded | — |
| 4 | Scroll | Backdrop | Parallax or reveal | not recorded | not recorded | — |
| 5 | Hover | Wordmark | Any state change | not recorded | not recorded | — |

The only measured motion is the link underline's border-bottom colour
transition: 200ms, ease, in both hover directions on desktop. No other
keyframe animation, marquee, carousel or scroll choreography was
observed; the page is otherwise still. Do not invent entrance choreography —
if you add a fade for polish, keep it under 200ms and mark it as your
own choice in a comment, never as measured.

## Responsive

There are no layout breakpoints for this notice: the same rules apply at
1440×900 and 390×844. The backdrop stays cover-sized and top-centred,
the veil still fills the panel, the notice and footer columns stay at
50% width, and the headline stays 40px, wrapping to three or four lines
on a phone while remaining centred. The wordmark box stays 180×45px.
Verify at 390px wide that the wrapped headline never touches the screen
edges — the half-width column guarantees wide slate margins on both
sides — and that the link remains an easy touch target despite its
15px text, by giving it a few pixels of vertical padding that does not
shift the underline.

## What does not exist

No header, navigation, menu button, search, cart, product grid, prices,
hero copy beyond the one headline, about section, newsletter form,
contact form, address block, social row, copyright line, back-to-top
control, loader, cookie banner or any overlay. There is no second page
and no in-page anchor target. If a section is not described above, it
does not exist in the reference and must not be added.

## Build

Build one self-contained HTML file with inline CSS and no JavaScript
dependency. Structure: outer panel → veil wrapper → notice column
(`<h1>` + link paragraph) → footer wordmark. Use the three §1 hex
values only, opacity for the veil and underline states, the system sans
stack, and a gradient placeholder backdrop with an `aria-label`. All
links use the `.example` placeholder routes given in the Rules.

## Verify

Check at 1440×900 and 390×844: the panel fills the viewport with no
scrollbar; the veil reads as slate at half strength over the backdrop;
the headline is 40px, weight 300, centred, inside a half-width column;
the link underline is half-white at rest and full white on hover/focus
over 200ms; the wordmark occupies a 180×45px box in a half-width footer
with 2em padding; no element beyond headline, link and wordmark is
visible; the page is complete with JavaScript disabled and with
reduced motion enabled; and no colour outside §1 appears anywhere.
