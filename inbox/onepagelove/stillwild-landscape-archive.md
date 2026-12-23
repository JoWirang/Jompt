---
title: Stillwild — Quiet Landscapes, Freely Shared
sourceUrl: https://www.park.photos/
siteType: Portfolio
author: tole
tags: landscape, gallery, minimal, archive, onepage
---

# Stillwild — Quiet Landscapes, Freely Shared

## Role

You are a front-end builder recreating a calm, image-first one-page gallery for a fictional independent landscape image archive called Stillwild. The page is a single long scrolling document: a short centred introduction, an endless-feeling band of drifting landscape frames, a list of featured journeys, a very large downloadable gallery grid, and a newsletter invitation at the end. Everything on the page serves the images. Chrome is minimal, type is quiet, and the only saturated colour is a small lemon-yellow accent used sparingly.

Build the page as one self-contained document with semantic landmarks, a sticky-feeling minimal header, and labelled placeholder boxes wherever a landscape image would sit. Do not fetch real imagery; every frame is a clearly labelled placeholder that states its subject, aspect, and intended mood, so the layout, rhythm, and motion can be judged without any external asset.

## Goal

A visitor should understand within seconds that this is a curated collection of minimal landscape images from wide-open country — desert basins, coastal headlands, alpine ridges, salt flats, red-rock canyons, and quiet shorelines — offered freely for personal use such as desktop backgrounds and personal projects. The visitor can drift through the moving bands, jump straight to the full gallery, download any individual frame at full size, read which journeys the collection came from, and subscribe for new frames by email. The emotional register is stillness: generous cream-coloured space, small black type, huge rounded image tiles, and slow continuous motion that never demands attention.

## Rules

- Fictionalise everything: the brand, the maker, every place name, every journey title, and all copy are invented for this build. Do not reproduce real names, real locations, or real contact details from any existing site.
- Media is always a labelled placeholder box. Each placeholder carries a short label such as "Placeholder — salt flat at dawn, wide" and a subtle tonal wash so neighbouring tiles read as different scenes. No external image URLs.
- Colour is restricted to the measured palette in §1. Do not introduce additional hues; tonal variety inside placeholders comes from opacity washes of the palette colours only.
- Type is described by character, not by proprietary name: a clean neutral grotesque sans for interface and body text, and an elegant high-contrast serif with italic for the large display moments.
- Motion timings in §8A are measured values. Implement them as written; where a row says "not recorded", do not invent a duration — use an instant or obviously provisional behaviour and leave a comment.
- No consent banner, no cookie notice, no pop-up, no chat widget, no modal gate. The page opens directly on its content.
- Download affordances are plain links styled as small pill buttons with a downward arrow glyph; they point to placeholder targets using the `.example` suffix only, for example `https://stillwild.example/frames/salt-flat-dawn`.
- Email addresses likewise use `.example`, for example `prints@stillwild.example`.
- Keep the page fully usable with keyboard alone: visible focus rings, logical tab order, alt-equivalent labels on every placeholder, and a skip link to the gallery.
- Respect reduced-motion preferences: pause the drifting bands and replace entrance movement with a simple fade or no movement at all.

# Replica Specification

## §1 Palette and type

Measured palette, five distinct values, used exactly as listed:

- Warm cream ground: `#FBF9F0` — the page background everywhere; the defining colour of the design.
- Ink black: `#000000` — all primary text, the wordmark, pill outlines, and the footer.
- Pure white: `#FFFFFF` — text and pills sitting on top of image tiles, and the inside of small circular buttons.
- Lemon yellow: `#F2E84E` — the single accent; small badges, the volume marker, and tiny highlights. Never large areas.
- Pale stone grey: `#EBEBEB` — hairline separators, placeholder washes, and quiet panel fills.

Image tiles additionally use a bottom-up black gradient scrim, from roughly forty percent black at the base fading to transparent about seventy percent up the tile, so white captions stay legible. That scrim is an opacity treatment of the ink colour, not a sixth palette colour.

Type character:

- Interface and body: a neutral, even-coloured grotesque sans with open apertures, used at small sizes. The workhorse size is 14px for captions, labels, buttons, and meta text; body copy sits at 16px to 18px. Weight is mostly regular to medium; nothing is bold in a shouty way.
- Display: an elegant serif with noticeable stroke contrast, used large and often in italic for a word or two inside a headline. Measured display sizes step through roughly 48px, 54px, 60px, 80px, and 100px depending on viewport and section; the hero headline is the largest thing on the page.
- Letter-spacing is near zero; headlines are set tight with line-height close to 1.0–1.1, body copy around 1.4–1.5.
- Corner radii are generous: image tiles and cards use large rounding in the 40px–50px family, pills are fully rounded, and small controls use about 4px–15px. Nothing on the page has a sharp ninety-degree corner except the page edge itself.

Layout constants: a centred content column with wide side margins on desktop; sections separated by large vertical breathing room; the gallery grid uses two columns on desktop with a modest gutter, collapsing to one column on small screens. Breakpoints measured in the stylesheet sit at 810px and 1440px, giving three regimes: small (below 810px), medium (810px–1439px), and large (1440px and above).

## Header

A slim header sits at the top of the cream ground. Left: the wordmark "Stillwild" in the grotesque sans, medium weight, black, modest size — it behaves like a home link. Near it, a small lemon-yellow pill badge reading "Vol. 2" signals the current edition of the collection. Right side: a single small pill button labelled "Share" with a white fill and thin black outline. That is the entire header; there is no multi-item navigation menu, no search field, and no account control. The header is visually quiet enough that the hero headline immediately below it dominates. On small screens the wordmark, badge, and Share pill remain on one row, shrinking their gaps rather than stacking.

## Hero introduction

Centred on the cream ground, the hero opens with a very large serif headline across two or three lines, for example "Discover the quiet corners of a wide country", with one word set in italic serif for contrast. Beneath it, a short paragraph in 16px–18px grotesque, centred, limited to a comfortable measure, explains the collection in two sentences: minimal landscape frames from high desert, coastal reserves, and mountain country, each one an invitation to slow down and look. Below the paragraph sits one prominent pill button, black fill with white text, labelled "See all frames", which anchor-scrolls to the gallery section further down the page. There is no hero image behind the type; the type floats on cream, and the first imagery arrives in the drifting bands directly underneath, so the page reads as a title card followed by a slow river of pictures.

## Drifting frame bands

Immediately below the hero, four horizontal bands of landscape tiles drift continuously sideways, each band moving at its own slow speed so the rows fall in and out of alignment. Each tile is a rounded rectangle in the 40px–50px radius family, filled with a labelled placeholder, with a small caption chip overlaid near a bottom corner showing a year and a short place name, for example "2025 · Alkali Flats" or "2024 · Juniper Basin", in 14px white text over the gradient scrim. Tiles repeat within a band so the loop is seamless; the same handful of scenes cycles past again and again, which is intentional — the band is ambient, not a catalogue. The bands are full-bleed, running edge to edge beyond the centred column, and they begin moving on load without any user action. They do not pause on hover in any way that was recorded, and they carry no buttons; clicking a drifting tile is not part of the design. On mobile the same four bands exist with smaller tiles and proportionally faster loop periods, because the track length is shorter.

## Featured journeys

After the bands, a section heading in large serif reads "Featured journeys", followed by a short paragraph explaining that each frame belongs to a longer trip — dawn on a quiet shoreline, dusk over a basin, a week among red towers. Below the paragraph, the journey names are listed as a generous typographic index: each name set large in the grotesque or serif, one per line or in a loose two-column flow, for example "Alkali Flats", "Juniper Basin", "Cinder Cone", "Low Tide Reach", "Amber Canyon", "Sagebrush Sea", "Granite Crown", "Two Rivers", "Ember Dunes", "Fogline Coast", "Salt Cathedral", "Basalt Steps", "Willow Narrows", "High Lonesome", and "Mirror Playa". The list is the visual event of this section — big quiet words on cream with lots of air between them. These names are headings, not links with recorded destinations; treat them as an index that could anchor into the gallery, but do not invent destination pages. A small anchor target sits at the top of this section so the hero's secondary jump link can land here.

## Gallery — scenic frames, yours to use

The main gallery opens with a large serif heading, for example "Scenic frames, yours to use", and a paragraph stating the offer plainly: the frames are complimentary for personal use, suitable for projects and desktops, and each one can be taken at full size. Then the grid begins: a long two-column masonry-like arrangement of large rounded tiles, dozens of them, alternating wide and tall aspects so the column edges stay lively. Every tile is a labelled placeholder with the gradient scrim at its base, a caption in white 14px text naming a fictional place and region abbreviation, for example "Alkali Flats, NV", "Juniper Basin, OR", "Amber Canyon, UT", "Fogline Coast, CA", "Ember Dunes, CO", "Granite Crown, WA", "Mirror Playa, NM", "Basalt Steps, ID", "Sagebrush Sea, WY", "Cinder Cone, AZ", "Low Tide Reach, ME", "Willow Narrows, MT", and beside the caption a small circular white button containing a downward arrow glyph. The whole caption row acts as the download link for that frame, pointing at a `.example` placeholder address. Tiles appear as they enter the viewport with the entrance motion described in §8A. The grid is deliberately long — scrolling through it is the core experience — and it has no filters, no search, no sorting control, and no pagination; everything is simply there, in a curated order that mixes coast, desert, and mountain scenes so no two neighbours feel alike.

## Newsletter invitation

After the gallery, a centred invitation block on the cream ground. A large serif headline, broken across lines with an italic word for emphasis, reads along the lines of "Subscribe to get the latest frames straight to your inbox." Beneath it, a simple email capture: one rounded input field with a quiet placeholder such as "Your email address" and one black pill button labelled "Subscribe". Below the form, a smaller line of 14px text offers higher-resolution frames for print projects and gives the contact address `prints@stillwild.example`. The form has no recorded success or error state in the evidence; implement a plain, accessible submission with an inline confirmation message, and mark any animated transition for that state as not recorded rather than inventing one. Keep the block spacious, with the headline at display size and generous space above and below, so it feels like a closing title card mirroring the hero.

## Footer

The footer is minimal and centred. It repeats the wordmark, a one-line tagline in the grotesque sans — for example "A wide country's quiet corners, minimally captured." — and a small credit line naming the fictional maker, for example "By June Calloway". A short row of text links follows: "Share", "Instagram", and "Mail", each pointing at `.example` placeholder addresses. There are no columns of links, no legal block, no sitemap, and no back-to-top button. The footer sits on the same cream ground with a hairline of pale stone grey above it, and the page ends there.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are the rendered values where available. The dominant entrance behaviour is a spring-sampled ease: hundreds of elements animate over 600ms with a sampled linear() easing curve that rises quickly and settles gently, consistent with a soft spring. The four drifting bands are infinite linear loops whose periods differ per band and per viewport.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load / scroll into view | Hero type, section headings, gallery tiles, captions (the great majority of animated elements) | Fade and rise into place | 600ms | Spring-sampled linear() curve, fast rise, gentle settle | Rendered capture, desktop: 885 started animations at 600ms |
| Page load | Four drifting frame bands, desktop | Continuous sideways loop, seamless repeat | 107580ms, 121040ms, 124800ms, 133920ms per band | Linear, infinite iterations | Rendered capture, desktop |
| Page load | Four drifting frame bands, mobile | Continuous sideways loop, seamless repeat | 60520ms, 62400ms, 66960ms, 71720ms per band | Linear, infinite iterations | Rendered capture, mobile |
| Hover / press | Small pill and circular buttons | Background colour shift | 200ms | Ease (stylesheet: background 0.2s) | Rendered capture (2 animations at 200ms) and measured stylesheet |
| Toggle-like control movement | Small sliding indicator | Horizontal slide | 200ms | cubic-bezier(.4, 1.2, .6, 1), slight overshoot | Measured stylesheet; one rendered cubic-bezier animation |
| Initial mount | A minority of wrapper elements | Instant set to final state | 0ms | Ease-out | Rendered capture: 45 desktop and 114 mobile zero-duration starts; treat as mount bookkeeping, not visible motion |
| Anchor jump ("See all frames") | Page scroll to gallery | Scroll movement | not recorded | not recorded | No scroll animation captured; do not invent a duration |
| Form submission | Newsletter confirmation | Success or error transition | not recorded | not recorded | No state change observed |
| Share button | Share affordance | Any panel or feedback | not recorded | not recorded | Button exists; its feedback was not captured |

Script literals corroborate the spring character: stiffness values around 124 with damping around 40 and mass 1 recur for entrance springs, with stiffer variants (stiffness 400–500, damping 30–60) for small controls, and short tween literals of 150ms–300ms with small stagger delays of 100ms–600ms appear in the bundle. Where a script literal and a rendered duration disagree, the rendered duration wins: implement entrances at 600ms. Delays on rendered animations were uniformly 0ms, so stagger, if used, comes only from the script literals and should stay subtle. No keyframe animations were measured in the stylesheet; all motion is transform and opacity driven. Respect reduced-motion settings by pausing the bands and removing entrance travel.

## Responsive

Three regimes are measured: below 810px, 810px–1439px, and 1440px and above. Desktop evidence comes from a 1440×900 viewport, where the page is roughly 14133px tall; mobile evidence from a 390×844 viewport, where the same content stacks to roughly 29549px tall. On desktop the gallery is two columns, display type reaches its largest sizes (up to about 100px), and the drifting bands use their long loop periods. On mobile the gallery collapses to a single column, headlines step down through the 48px–60px range, captions stay at 14px, the header compresses to one row, and the bands keep drifting with shorter periods (60520ms–71720ms) because their tracks are narrower. Entrance motion on mobile was mostly recorded as zero-duration mount sets rather than the desktop 600ms springs, so do not assume identical entrance behaviour on small screens; a gentle fade is a safe, honest substitute, and any exact mobile entrance duration beyond that is not recorded. The medium regime between 810px and 1439px was not separately captured; interpolate sensibly — two gallery columns with narrower margins and mid-range display sizes — and treat that interpolation as provisional. Tiles keep their large corner radius at every size, and captions never drop below 14px.

## What does not exist

- No navigation menu beyond the wordmark, the volume badge, and the Share pill.
- No search, filter, sort, or pagination controls anywhere, including in the gallery.
- No individual detail pages, lightbox, or enlarged viewer for frames; the caption link is the download itself.
- No pricing, cart, checkout, or licensing tiers; the offer is simply free for personal use, with a contact line for print resolution.
- No comments, likes, accounts, or sign-in.
- No consent banner, cookie notice, chat widget, modal, or intro gate; content is visible immediately.
- No dark mode toggle; the cream ground is constant. A dark-scheme media query exists in the underlying stylesheet boilerplate but no alternate palette was measured, so do not invent one.
- No footer link columns, legal pages, or sitemap.
- No recorded hover zoom on gallery tiles and no recorded pause behaviour on the drifting bands; do not add either as if it were part of the design.

## Build

Build one page with semantic sections in this order: header, hero, drifting bands, featured journeys, gallery, newsletter, footer. Use the five-colour palette exactly, the two type characters described in §1, and labelled placeholder boxes for every image, each with a subject label, an aspect ratio, and a tonal wash derived from palette colours at low opacity. Implement the bands as duplicated tracks translating linearly and infinitely at the four measured desktop periods, switching to the four measured mobile periods below 810px. Implement entrances with an intersection observer: elements start transparent and slightly lowered, then animate to rest over 600ms with a soft spring-like ease; honour reduced-motion by skipping travel and pausing the bands. Buttons shift background over 200ms; the small sliding indicator uses the measured overshoot curve. All links and the email address use `.example` targets. The gallery needs enough tiles — at least forty — to reproduce the long scrolling rhythm, mixing wide and tall aspects across the two desktop columns and one mobile column. Keep total chrome minimal: if an element is not named in this specification, leave it out.

## Verify

Check the finished page against this list. Palette contains only the five measured hex values plus opacity washes of them. Headline type is a high-contrast serif with italic accents; interface type is a neutral grotesque at 14px for captions and buttons. The header holds only wordmark, volume badge, and Share pill. Four bands drift continuously at the measured periods and loop seamlessly. The journeys index lists fictional place names as large quiet type. The gallery grid shows dozens of rounded placeholder tiles, each with a white caption, a circular arrow button, and a `.example` download target. The newsletter block has one input, one black pill button, and the `prints@stillwild.example` line. Entrance motion runs 600ms with a spring-like settle on desktop; button background shifts run 200ms; nothing else claims a duration that §8A marks not recorded. At 390px wide the gallery is one column and the page still reads calmly; at 1440px it is two columns with full-size display type. Keyboard focus is visible everywhere, placeholders carry text labels, reduced-motion pauses the bands, and there is no consent banner, pop-up, or chat widget anywhere on the page.
