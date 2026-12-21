---
title: Velora Table
sourceUrl: https://nowa.restaurant/
siteType: Food & Drink
author: tole
tags: restaurant-coming-soon, sepia-hero, single-viewport, wordmark, information-panel
---

# Velora Table

## Role

You are a front-end developer building a one-page coming-soon site for Velora, a fictional restaurant in the invented harbour town of Port Sable. The page is a single fixed viewport with no page scroll: a slim header holding a spaced wordmark, a sepia photographic ground, a short introduction block with a pronunciation heading and a vision statement, an information panel listing location, careers, phone and enquiry rows, a details row, a slowly rotating faint background graphic, and a slim footer bar. A plain privacy summary closes the page as a static stacked section rather than a separate rendered page. Add nothing beyond this specification: no menu, no booking widget, no gallery, no team section, no map, and no news block.

## Goal

One self-contained page that feels like a held breath before a dining room opens: warm sepia browns, pale cream type over photography, a refined light sans-serif, and very little text. The photographic ground is a labelled placeholder panel describing a sepia dining-room photograph in words, because no real photography is embedded. Motion is exact where it was measured in rendered capture and in the stylesheet: a faint graphic rotates a full turn over two minutes, footer links shift colour on hover, and the remaining mapped transitions are disclosed in the motion table where their triggers were not separately observed. Where a duration or interval was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional restaurant name, place, address, phone number, and copy written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Sepia tones inside the placeholder panel are mixed from the measured colours at partial opacity, or carried by the label text alone.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a timing is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a greeting-cycle interval, a popup appearance delay, or an information-panel opening sequence.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero, introduction, information list, and footer settled and sharp at once, with no rotating graphic and no colour-shift transition.
- All links point to in-page anchors or to addresses ending in .example. The enquiry address is hello@velora-table.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: sepia photograph of a quiet dining room, linen and low light".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner and no newsletter popup of any kind, even though a newsletter panel exists on the reference page; it is mapped in the motion table only and never replicated.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm tan #cd9574: the accent — small uppercase labels, the footer underline bar, and hover colour for footer links.
- Near-black brown #292420: primary text on light grounds and the deepest ground tone.
- Pale cream #f3e9e1: type over the photographic ground and the privacy section ground.
- Darker brown-black #1e1a17: secondary dark ground behind the hero edges.
- Muted taupe #90857e: secondary text and quiet labels.
- Pale sand #daccc0: soft graphic fills and the rotating background graphic at low opacity.
- Soft off-white #e8eaef: sparing light fills where a cooler note is needed.

The sepia of the hero photograph itself is photographic and is described in words on the placeholder label; do not introduce extra brown, amber, or orange hex values to paint it. If the placeholder needs a tonal field behind its label, mix the tan, cream, sand, and brown-black above at partial opacity so it reads as a warm sepia gradient.

Typography by character only, never by name. Everything is set in a refined light sans-serif; there is no serif and no display face anywhere. The wordmark is light, uppercase, and widely letter-spaced. Labels — the information-list terms, the details row, the footer row — are small, bold or medium, uppercase, and calmly tracked. The pronunciation heading and vision statement sit at a modest reading size; nothing on the page is set large. Corners are square throughout; there are no pills, cards with rounded corners, or drop shadows.

## Header

A slim header sits at the top of the viewport over the photographic ground. At the top left sits the wordmark "VELORA", light and widely letter-spaced, as a link back to the top of the page. Nothing else stands in the header: no navigation menu, no reservation button, no social icons, no search. A skip link precedes the header for keyboard users and leads to the main content.

## Hero and introduction

The main section fills the viewport over the sepia photographic ground, which exists in two breakpoint variants with different crops; build it as one labelled placeholder panel — "Placeholder: sepia photograph of a quiet dining room, linen, low light, and a harbour window" — sized to the viewport, with the introduction and information layered above it. The introduction block carries the pronunciation heading "[veh•lor•uh]" in light type, then a short vision statement in pale cream: a dining room built around fine ingredients, attentive service, and layered flavour, aiming to lift what guests expect from a meal out, with a serving line stating that doors open in 2026. Keep the statement to roughly three short lines at a narrow measure; invent no further claims, no chef biography, and no opening date beyond the year.

## Information panel

Below the introduction, layered over the photographic ground, stands the information section: a definition list of four rows, each with a small tan uppercase term on the left and its value right-aligned, followed by a details row. The rows, all fictional, are:

- Location — 418 Lantern Quay, Port Sable
- Careers — Opportunities
- Call — 555.014.VELORA
- Inquire — Let's Talk, linking to hello@velora-table.example

The details row beneath the list reads "Located at The Lantern Quay" on the left, with "Located at" in muted taupe, and "Site Design" in muted taupe on the right. The list rests fully visible and settled; a toggle exists on the reference page, but opening the panel was not separately observed, so build no staggered entrance and invent no opening sequence — if a toggle is included at all, it shows and hides the settled list plainly.

## Background graphic

Behind the content, a large faint inline graphic in pale sand rotates a full turn over 120000 ms, linear, infinitely, at five percent opacity. Rendered capture confirmed exactly this: one started animation on desktop and one on mobile, a rotating graphic element at 120000 ms linear infinite, sampled at constant 0.05 opacity while its transform turned. It is decoration only, carries no text alternative beyond being hidden from assistive technology, and never intercepts pointer events. A second rotating graphic belongs to a landscape-orientation warning on the reference page; the warning itself is described under Responsive and is not built as an overlay.

## Footer bar

A footer bar about 100 px tall closes the viewport, holding one horizontal row of small labels: the copyright line "© 2026" in tan, then "Information" and "Privacy" links in pale cream, with "Instagram" and "Facebook" pushed to the right end of the row. Each link carries a permanent thin tan underline bar beneath it, and on hover the link colour shifts to the tan accent at the measured 350 ms ease-in-out timing — the one transition the build applies exactly as mapped. The social links point to addresses ending in .example; invent no profile handles.

## Privacy summary

A closing section on the pale cream ground with near-black brown text summarises the plain privacy page as static stacked text: the heading "Privacy Policy", a short opening paragraph about respecting visitor privacy, and five short subheadings — aggregate visit information, newsletter use, children, disclosure, and questions — each with one or two paraphrased sentences, closing with the fictional phone number 555.014.VELORA. This is a summary section on the same page, not a separate route, and it contains no form and nothing submittable.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 1 started animation and the mobile capture at 390 by 844 recorded 1, both the same infinitely rotating background graphic, on a page exactly one viewport tall at each size (900 px and 844 px respectively). Both captures reported a navigation load timeout while still rendering the page title and content, so load-sequence behaviour beyond the rotating graphic rests on stylesheet measurement, and anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load, continuous | Faint background graphic | Rotates a full turn at constant 0.05 opacity, infinitely; the single started animation in both rendered captures | 120000 ms | linear |
| Load, then automatically | Full-screen greeting intro overlay and its greeting lines | Greeting lines swap inside the overlay, then the overlay fades away to reveal the hero; stylesheet transition measured, but the greeting-cycle interval lives in a script that was not recorded, so the overlay is not built and the settled hero renders directly | 250 ms | ease-in-out |
| Automatically after load | Newsletter popup panel | Panel fades and slides in over the hero from zero opacity; mapped from the stylesheet only and never replicated in this build, and its appearance delay is not recorded | 300 ms | cubic-bezier(.45, .19, .58, 1) |
| Hover | Footer navigation links | Link colour shifts from pale cream to the tan accent above the permanent tan underline bar; built at exact timing | 350 ms | ease-in-out |
| Toggle | Information panel, its staggered list rows, and details block | All-property transitions with delays from 150 ms to 500 ms measured in the stylesheet, but opening the panel was not separately observed, so the list renders settled with no entrance sequence | 250 ms / 500 ms | ease-in-out |
| Breakpoint / state change | Photographic ground variants | The two crop variants crossfade under a runtime state class; unobserved as a change, so build one settled placeholder panel | 350 ms | ease-in-out |
| Continuous | Landscape-warning graphic | A second full-turn rotation measured in the stylesheet; not separately observed and not built | 120000 ms | linear |
| Hover | Signup and close controls inside the newsletter popup | Hover transitions measured inside the popup, which is never replicated | 250 ms / 350 ms | ease-in-out |
| Auto | Greeting cycle interval and popup appearance delay | Both live in an external script that was not recorded; invent no interval or delay | not recorded | not recorded |
| Scroll | Page itself | The document is one viewport tall at both captured sizes; there is no page scroll on the homepage | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and the page is exactly one viewport tall at each. The header keeps the wordmark at the top left at both sizes. The photographic ground swaps crop and height between breakpoint variants; the placeholder panel should follow suit with a taller, narrower crop on small screens. The newsletter panel becomes a full-height sheet on narrow screens on the reference page, but it is never replicated here at any size. The footer bar shortens on narrow screens while keeping its single label row with the social labels at the right; labels must not wrap into a second row or push the page sideways. The information list keeps its term-left, value-right rows at both sizes, narrowing its measure on mobile. A landscape-orientation warning asking for portrait exists on the reference page for small screens; it is not built as an overlay — instead, the layout must simply remain readable in landscape. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy and keep every link reachable by keyboard.

## What does not exist

- No consent or cookie banner, floating consent icon, newsletter popup, award badge, or chat widget anywhere — the reference newsletter panel is mapped in the motion table only and never built.
- No greeting intro overlay in the build; the settled hero renders directly because the greeting-cycle interval was not recorded.
- No real photography, video, audio, logos, or external media; a labelled placeholder panel and text only.
- No menu, prices, booking or reservation widget, gallery, team page, map, or news block.
- No form or input element anywhere; nothing on the page is submittable.
- No page scroll on the homepage; the stage is one fixed viewport, with the privacy summary as a closing static section.
- No staggered information-panel entrance and no invented toggle sequence.
- No landscape-orientation warning overlay.
- No real restaurant, place, address, phone number, or social handle; fictional names and .example addresses only.

## Build

One self-contained page with semantic landmarks: a skip link, a header holding the wordmark, a main region holding the placeholder photographic ground, the introduction block, the information section as a definition list with its details row, and the rotating background graphic hidden from assistive technology, a footer bar with its label row, and the privacy summary as a closing section. Custom properties for the seven measured colours, transform and opacity for all animation, the rotating graphic at exactly 120000 ms linear infinite at 0.05 opacity, and the footer-link colour shift at exactly 350 ms ease-in-out. The placeholder panel carries a text alternative, every link is keyboard reachable with a visible focus outline, and the page remains fully readable with scripting disabled because the hero, introduction, information list, details row, footer, and privacy summary are present in their final settled state.

## Verify

Check the finished page against this prompt: a fixed stage exactly one viewport tall with no homepage scroll at 1440 by 900 and at 390 by 844; the spaced "VELORA" wordmark alone in the header; the sepia placeholder panel with its label, the "[veh•lor•uh]" heading, the vision statement, and the 2026 serving line; the four information rows with their fictional values and the details row beneath; the faint background graphic rotating a full turn at 120000 ms linear infinite at 0.05 opacity; a footer bar about 100 px tall with the copyright line, Information and Privacy links, social labels pushed right, permanent tan underlines, and the hover colour shift at 350 ms ease-in-out; the cream privacy summary with its five subheadings and fictional phone number; only the seven measured hex values anywhere, with sepia carried by words on the placeholder label; no newsletter popup, no cookie banner, no greeting overlay, no form, no external media, no real names or addresses other than .example; and reduced-motion mode showing everything settled with no rotation and no colour-shift transition.
