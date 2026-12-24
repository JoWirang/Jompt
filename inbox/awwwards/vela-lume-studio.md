---
title: Vela Lume Studio — Weddings That Never Fade
sourceUrl: https://adovasio.it/
siteType: Portfolio
author: tole
tags: wedding photography, editorial portfolio, parallax gallery, luxury, minimal
---

# Vela Lume Studio — Weddings That Never Fade

## Role

You are a front-end developer recreating a single-page luxury destination-wedding photography portfolio homepage. Build one long, quiet, image-led page: a percentage preloader, a minimal header with a full-screen menu, a large serif hero statement, a scrolling index of eleven wedding stories told mostly through tall portrait photographs, a fast-navigator overlay for jumping between stories, and a closing invitation above a tall footer. Everything is fictional: the studio, the couples, the places and all copy below are invented for this build. Use labelled placeholder boxes wherever a photograph would sit; do not hot-link or generate real photography.

## Goal

The page should feel like a printed editorial spread that happens to move. Warm ivory ground, near-black ink, generous empty space, one restrained serif for display lines and a neutral grotesque sans for everything functional. Photographs do the persuading; text is sparse, small and confident. The single conversion action, repeated three times, is a pill button reading "Check availability". A visitor should be able to scroll the whole index, hover any story to feel the image breathe, open the menu or the story navigator, and reach the closing invitation without ever meeting a form, a price, a testimonial carousel or a sales pitch.

## Rules

- Homepage only. Portfolio, About and Contact exist as navigation labels and footer links; do not build those pages, a booking form, a pricing page or a blog.
- No consent or cookie banner of any kind, and no marketing pop-up, newsletter modal or chat widget.
- All names, couples, venues and places are fictional and must stay as written below. Contact-style links use `.example` addresses only, for example `hello@velalume.example`.
- Media is placeholder only: labelled boxes that state the intended photograph, its orientation and its aspect ratio, for example `[PHOTO: bride laughing under olive branches — portrait 4:5]`. Never use stock URLs, real couple imagery or generated faces.
- Motion is measured, not decorative guesswork: use only the durations and easings in the §8A Motion Table. Anything not listed there is "not recorded" and must not be invented.
- Keep the palette to the measured colours in §1. Do not introduce accent colours, gradients (beyond the one footer wash described), drop shadows on cards, or rounded image corners beyond a barely-there radius.
- The page must remain fully readable with JavaScript disabled: every headline, couple name and link present in the static markup, images replaced by their placeholder labels.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, all taken from the homepage's own stylesheets:

- Warm ivory `#f5f2ed` — page ground, header ground, preloader ground, navigator overlay ground, light pill fill.
- Soft ink `#232323` — body text, headlines, dark pill fill, footer text.
- Pale stone `#dfdcd6` — menu and filter backdrop wash, footer wash, hairline borders, quiet pill fill.
- Mid warm grey `#8c8b88` — link hover colour only.
- Pure white `#ffffff` — text on dark pills is ivory rather than white; reserve white for tiny highlights inside placeholder labels if needed.
- Light grey `#e6e6e6` — hairlines and placeholder-box edges.
- Stone at 75% opacity over ivory for the footer field, produced by layering the pale stone wash above the ivory ground rather than by a new colour.

No other hues. In particular there is no gold, blush, sage or navy anywhere in the interface; all warmth comes from the ivory/stone/ink triad and from the (placeholder) photographs themselves.

Type character, described rather than named: display lines use a light, high-contrast serif with delicate hairlines and old-style proportions, set large with tight leading (about 1.1) and normal weight — never bold, never italic for headlines. Functional text uses a neutral humanist grotesque sans at regular weight: body copy around 1.6rem on a 10px root scale, small labels and navigation noticeably smaller, uppercase only for tiny eyebrow labels with modest letter-spacing. Headlines are sentence case. Couple names in the index are set in the serif, larger than body text but far smaller than the hero. Numbers in the preloader are large serif figures. Links are plain ink text that shifts to the mid warm grey on hover; there are no underlines except where a "See Project" affordance needs one at rest — keep it underline-free and rely on placement.

Layout constants: a wide container with comfortable side gutters, a twelve-column feel on desktop, project imagery occupying roughly half the container width at a time with the couple name offset into the remaining space, and very tall vertical rhythm — sections separated by large blank bands rather than rules or background changes.

## §2 Preloader

On first load a full-viewport ivory overlay covers everything. Centred on it, a large serif percentage counter counts upward — individual digits roll or swap in place, with a small "%" sign beside the figures — while the page assets settle behind it. There is no logo lockup, no progress bar and no "loading" word; the number is the whole show. When the count completes, the overlay lifts/fades away to reveal the hero already composed. The exact counting duration and digit-roll timing are not recorded; implement a calm count of roughly one to two seconds and a fade of the overlay using the 400ms page-fade easing from §8A, and do not add a spinner. The preloader must never trap the page: if assets stall, dismiss it anyway, and with JavaScript disabled it must not appear at all.

## §3 Header and full-screen menu

A slim fixed header sits over the ivory ground: studio wordmark "Vela Lume" at the left in the serif, and at the right a text button labelled "Menu" whose letters are individually wrapped so they can stagger on hover, plus the dark pill "Check availability". The header itself is transparent-to-ivory with no border and no shadow; it stays present while scrolling, and page content fades slightly under it during route changes (400ms, see §8A).

Activating "Menu" opens a full-screen navigation layer: a pale-stone backdrop wash fades in over about one second while a panel presents, in large serif lines, "Portfolio", "About" and "Contact", followed by smaller sans links "Instagram" and "Pinterest" and the "Check availability" pill again. A small "Main Navigation" eyebrow labels the layer for assistive technology. Menu links shift to the mid warm grey on hover over 300ms. Closing returns to the page with the same backdrop fade reversed. No search field, no language switcher, no phone number in the header.

## §4 Hero intro

The hero is a composed editorial statement, not a full-bleed banner. Across the upper area, the headline "Weddings that never fade" is set very large in the light serif, split word by word and letter by letter so each glyph can rise from a masked line (initial state translated down 100% inside an overflow-hidden wrapper). The word "Weddings" carries the letter-by-letter treatment most visibly; "that never fade" follows in the same line flow. Beneath or beside it, one sans sentence: "Capturing your love's legacy with an elegant, editorial, and sunlit flair." Then the dark pill "Check availability".

Around the headline sit four small portrait placeholder photographs arranged as a loose, offset constellation — different heights, none touching, each roughly 4:5 — suggesting a contact sheet rather than a grid: `[PHOTO: veil caught by sea wind — portrait 4:5]`, `[PHOTO: hands exchanging rings over linen — portrait 4:5]`, `[PHOTO: couple crossing a stone courtyard — portrait 4:5]`, `[PHOTO: candlelit table before guests arrive — portrait 4:5]`. These drift with a gentle parallax as the visitor begins to scroll. There is no scroll indicator arrow, no date and no location line in the hero. On desktop a small circular progress cursor accompanies the pointer and fills as the page is scrolled; it is decorative, must not replace the native cursor for keyboard users, and is absent on touch. The hero occupies roughly the first viewport and a half before the first story begins; resist filling the empty ivory.

## §5 Story index, fast navigator and filters

Below the hero the page becomes an index of eleven wedding stories. Two quiet utilities support it. First, a "Filters" control that opens a pale-stone backdrop layer (same one-second backdrop fade as the menu) — in this replica the filter panel may list fictional region labels ("Aurelia Coast", "Lake Serein", "Valdor Hills", "Old Town", "Island") as plain text rows; do not wire real filtering logic, and do not invent counts. Second, a fast navigator: a full-screen ivory overlay, hidden by default (opacity 0, visibility hidden, pointer-events none), listing all eleven couple names as large serif rows so a visitor can jump straight to a story; the row for the story currently in view is visually distinguished. In the static replica, render the navigator markup with the eleven names and wire it to scroll to the matching story block; its open/close timing beyond the measured fades is not recorded.

## §6 The eleven story blocks

Each story is a large block with the same anatomy and alternating composition. Anatomy: one dominant tall portrait photograph (aspect ratio about 0.79, roughly 4:5) with a slow inner parallax and a subtle zoom on hover; two or three smaller companion photographs offset around it at different scales, some overlapping the dominant frame's edge; the couple's names in the serif, letter-split for a masked rise when the block enters; and a small "See Project" text link. The whole image area is the link target. Blocks alternate left-weighted and right-weighted so the scroll path zig-zags; vertical gaps between blocks are large and uneven, never a uniform card grid. No dates, venues, categories or excerpts are printed under the names — names and photographs only.

The eleven fictional stories, in order, each with its placeholder set:

1. Mara & Theo — dominant `[PHOTO: Mara and Theo beneath cypress trees — portrait 4:5]`, companions: bouquet on stone steps, first dance under string lights.
2. Ines & Rafael — dominant `[PHOTO: Ines laughing on a harbour wall — portrait 4:5]`, companions: sailcloth ceremony arch, shoes on warm tiles.
3. June & Callum — dominant `[PHOTO: June and Callum in a vineyard row — portrait 4:5]`, companions: handwritten vows, long table at dusk.
4. Priya & Arjun — dominant `[PHOTO: Priya in embroidered silk, garden light — portrait 4:5]`, companions: marigold garlands, courtyard dancing.
5. Sofia & Matteo — dominant `[PHOTO: Sofia and Matteo on a lake jetty — portrait 4:5]`, companions: wooden boat departure, espresso cups on marble.
6. Amara & Yusuf — dominant `[PHOTO: Amara and Yusuf under arched colonnade — portrait 4:5]`, companions: brass lanterns, hennaed hands.
7. Elif & Deniz — dominant `[PHOTO: Elif and Deniz on a rooftop at blue hour — portrait 4:5]`, companions: city rooftops, cake with figs.
8. Nora & Felix — dominant `[PHOTO: Nora and Felix in a pine clearing — portrait 4:5]`, companions: wool blankets, enamel mugs.
9. Lucia & Enzo — dominant `[PHOTO: Lucia and Enzo in a lemon grove — portrait 4:5]`, companions: ceramic tiles, aperitivo glasses.
10. Hana & Tomas — dominant `[PHOTO: Hana and Tomas beside a stone chapel — portrait 4:5]`, companions: wildflower posy, bicycle with ribbons.
11. Clara & Hugo — dominant `[PHOTO: Clara and Hugo on cliff grass above the sea — portrait 4:5]`, companions: wind-blown veil, picnic hamper.

Hover behaviour on a story: the dominant image scales very slightly inside its mask over about a second with the long expo-style easing, companion images hold still, and the couple name does not change colour. On touch devices there is no hover state; tapping follows the link. "See Project" is a placeholder link to `#` with an aria-label naming the couple; do not build project pages.

## §6B Featured-in marquee

Between the story index and the closing invitation sits a quiet press strip: a single row of fictional publication wordmarks — "Aurelia Brides", "The Vow Review", "Serein Weddings", "Casa Lume", "Northlight Journal" — rendered as plain serif/sans text placeholders (`[LOGO: Aurelia Brides]`), never as real mastheads or image files. The row drifts sideways in a seamless linear loop, very slowly: a 100-second cycle on desktop and a 50-second cycle on mobile, both measured in rendered capture. It pauses for reduced-motion users and never carries links, quotes or star ratings. Keep it low-contrast ink on ivory, well below the visual weight of the photographs.

## §7 Closing invitation

After the eleventh story, a centred closing block on plain ivory: one serif sentence, "Your story deserves timeless images. Reach out to see if your date is available." — set at a moderate display size, two lines maximum — and beneath it the dark pill "Check Availability" (capital A here, as in the original rhythm of the page). Nothing else: no form fields, no email address printed, no availability calendar, no FAQ accordion. The emptiness is the point; give the block at least a full viewport of breathing room shared with the footer reveal below.

## §8 Footer

The footer is unusually tall — roughly double a normal footer height — with a pale-stone wash layered over the ivory ground, and the main content slides over it with a negative top offset so the footer is revealed as the page ends, rather than simply appended. Inside, in quiet sans text: navigation links "Portfolio", "About", "Contact"; social links "Instagram" and "Pinterest"; a line "2026 © Vela Lume"; and a small "Credits" link. Links hover to the mid warm grey over 300ms. No newsletter field, no address block, no map, no awards row, no back-to-top button. If a contact address is needed for realism use `hello@velalume.example` in the credits line only.

## §8A Motion Table

Only measured motion is listed. Durations and easings below come from the homepage's own stylesheets and script literals, reconciled with rendered capture evidence; anything absent is not recorded and must not be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load / route change | Page wrapper and footer | Opacity fade | 400ms | cubic-bezier(.25,.46,.45,.94) |
| Menu or filters open | Pale-stone backdrop | Opacity fade in/out | 1000ms | cubic-bezier(.19,1,.22,1) |
| Hover | Text links | Colour shift to mid warm grey | 300ms | ease-in-out |
| Hover | Pill button | Colour/background swap between ivory and ink | 450ms | cubic-bezier(.25,0,.25,1) |
| Hover | Story dominant image | Slow inner zoom inside mask | 1100ms | cubic-bezier(.445,.05,.55,.95) |
| Scroll into view | Headline and couple-name letters | Masked rise from translateY(100%) | 1200ms | power-style ease-out (script literal) |
| Scroll | Story and hero photographs | Inner parallax drift | not recorded | not recorded |
| Load | Preloader percentage | Digit count-up, then overlay fade | not recorded | not recorded |
| Hover | Menu word letters | Letter stagger | 500ms | power-style ease-out (script literal) |
| Reveal | Generic fade elements | Opacity fade | 300–500ms | cubic-bezier(.25,.46,.45,.94) |
| Reveal | Masked image/line elements | Mask position sweep | 800ms | cubic-bezier(.455,.03,.515,.955) |
| State change | Panels and overlays | Transform slide | 400ms | cubic-bezier(.455,.03,.515,.955) |
| State change | Overlay visibility | Opacity + visibility | 600ms with 200–300ms delay | cubic-bezier(.19,1,.22,1) |
| Always (ambient) | Featured-in wordmark row | Seamless sideways marquee loop | 100000ms desktop / 50000ms mobile, infinite | linear |
| Scroll | Desktop progress cursor | Circular progress fill follows scroll depth | not recorded | not recorded |

Script literals also show a family of tween durations (250ms, 300ms, 450ms, 500ms, 700ms, 800ms, 1000ms, 1200ms, 1300ms, 1400ms, 1550ms, 2000ms) with power/expo ease-out and ease-in-out variants and small staggers (including a −50ms reverse stagger and a 200ms stagger). Use these only to flavour the reveals above; do not attach a specific unmeasured duration to a specific element beyond the table. The featured-in marquee in §6B was confirmed in rendered capture at 100000ms per cycle on desktop and 50000ms on mobile, linear, infinite. Rendered capture also confirmed the dominant transition family: 300ms colour/opacity shifts, 400–600ms panel and fade moves, 750ms transforms, 1000ms backdrop/opacity moves and 1100ms image zooms, with the easings in the table. Respect `prefers-reduced-motion`: disable parallax, letter rises and zooms, keep instant state changes.

## Responsive

Breakpoints measured in the stylesheets cluster at 650px, 768px and 1024px, with refinements at 1280px and above. Below 768px each story block collapses to a single column: only the first (dominant) photograph of each story is shown, spanning the full container width at a 345/437 aspect ratio, companion photographs are hidden, and the couple name sits beneath it. The hero headline scales down but keeps its letter-split rise; the four hero photographs reduce to a simpler offset pair or stack — exact mobile hero composition is not recorded, so choose the quietest option that keeps the headline dominant. The header keeps wordmark, "Menu" and the pill, with the pill allowed to shrink to its label. The menu and navigator overlays remain full-screen. The footer keeps its tall reveal but with reduced height. Rendered page height was about 21942px at desktop width and about 8007px at mobile width, so expect a very long scroll on desktop and a substantially compressed one on mobile. Touch targets for "Menu", pills and story links must stay at least 44px. State honestly in code comments where mobile behaviour was inferred rather than observed.

## What does not exist

No pricing or packages, no testimonials, no award badges or press quotes (the §6B wordmark strip is text placeholders only), no blog or journal, no FAQ, no booking or contact form on this page, no date-picker (despite date-picker library styles shipping in the bundle — do not surface one), no video hero, no audio, no search, no language switcher, no cookie or consent banner, no pop-ups, no chat, no social feed embeds, no map, no newsletter signup, and no project detail pages. If an element is not described above, leave it out.

## Build

Single static page, semantic landmarks (`header`, `main`, `footer`, one `h1` for the hero headline, couple names as `h2`). Placeholder photographs are `figure` elements with the label as visible text and an `aria-label` describing the intended image; give each dominant frame its aspect ratio in CSS so layout never shifts. Implement the preloader, menu, filters layer and fast navigator as progressively enhanced overlays with focus trapping and Escape-to-close. Parallax and letter rises via IntersectionObserver plus CSS transforms, using only §8A timings. No external fonts, images or scripts are required to satisfy this specification; describe type by character and use local serif/sans stacks.

## Verify

Check: preloader counts and dismisses without trapping; hero headline letters rise once; all eleven stories present in order with dominant plus companion placeholders on desktop and dominant-only under 768px; hover zoom and link colour timings match §8A; menu, filters and navigator open, trap focus and close with Escape; closing pill and footer reveal render; no consent banner, form, price or testimonial anywhere; marquee cycle 100s desktop / 50s mobile; palette contains only the seven §1 colours; page is complete with JavaScript disabled; reduced-motion removes parallax and rises.
