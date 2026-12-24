---
title: Maroon Motion — Annual Craft Report
sourceUrl: https://vwlab.io/pages/report
siteType: Landing Page
author: tole
tags: report, embed, motion, marquee, editorial
---

# Maroon Motion — Annual Craft Report

## Role

You are a front-end developer building a single, self-contained web page. Work only from this specification. Do not look up, copy, or approximate any real studio, course, product, or person; every brand, name, label, and line of copy below is fictional and must be used as written or replaced with equally fictional equivalents.

## Goal

Build a full-viewport “report” page for a fictional motion-design school called **Maroon Motion**. The page is deliberately a thin shell: the entire visible surface is one embedded report document that fills the browser window edge to edge, while the school’s normal header and footer exist in the markup but are suppressed on this page type. Inside the embedded stage, a small set of ambient animated elements — a slow awards marquee, a pulsing status dot, and hand-drawn-feeling dashed stroke paths — give the report a living, printed-poster-meets-screen quality. The result should feel like opening a beautifully typeset annual report that happens to breathe: warm linen paper, deep maroon ink, dusty-rose hairlines, condensed uppercase labels, and motion that is slow, linear, and confident rather than bouncy or playful.

## Rules

- One page only. No routing, no extra pages, no checkout, no account system, no search.
- The embedded report stage must occupy exactly the full viewport width and height, with no page-level scrollbar of its own; any scrolling happens inside the stage.
- The normal site header and footer are present in the DOM but hidden on this page type. Do not render them visibly, and do not delete their markup — the suppression is a page-type rule, not an absence.
- All media are labelled placeholder boxes. Do not fetch stock photography, do not hotlink images, and do not invent image URLs. A placeholder box carries a short label such as `[ Placeholder: report cover plate ]`.
- Use only the measured palette in §1. Do not introduce additional accent colours, gradients, or shadows beyond the soft hairline treatments described.
- Motion timings must match §8A exactly where a duration is given. Where §8A says “not recorded”, do not invent a millisecond value; either omit that motion or use a plain, un-timed state change.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or marketing overlay of any kind.
- Links are inert placeholders pointing at `#` or at `.example` addresses only, for example `hello@maroon-motion.example`. Never use a real domain.
- Keep the page accessible: the embedded stage needs an accessible title, the hidden header/footer must be removed from the tab order while hidden, and ambient animation must respect `prefers-reduced-motion` by pausing the marquee, dot, and stroke loops.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Deep maroon ink: `#5d3136` — primary text colour, filled buttons, the dot, stroke paths.
- Warm linen paper: `#f9ecdf` — page and stage background, soft panel fill.
- Dusty rose hairline: `#d8bfc0` — borders, dividers, underline tracks.
- Muted mauve-grey: `#7c5658` — secondary labels, captions, muted navigation text.
- White: `#ffffff` — text on maroon fills, small highlights.
- Near-black: `#1f1f1f` — reserved for the darkest small text and icon strokes.
- Pale apricot wash: `#ffe1c3` — a faint warm tint for soft background bands behind placeholder plates.

Type character (describe by character, never by proprietary name):

- **Condensed sans, uppercase, medium weight** for navigation links and section labels. Letterforms are tall and narrow; tracking is slightly open. Navigation size sits around 2rem on desktop in the suppressed header, which tells you the whole system is set large and confident.
- **Monospace, light-to-medium weight** for index numbers (`001.`), metadata, timestamps, and small captions. This is the “lab notebook” voice of the page.
- **A soft serif** for body copy and underlined inline links, set at a modest size with generous line-height, giving the report its editorial, printed feel.
- **A heavy display sans** is available in the system for large report headlines inside the stage: tight, poster-like, used sparingly so the linen background stays calm.

Overall typographic mood: an award-annual printed on warm stock, annotated in mono by an engineer.

## §2 The shell and the embedded stage

The document body carries a page-type class equivalent to “page / embed / popup”. That single fact drives the whole layout:

1. A full-screen **fader** layer sits fixed over everything at a low stacking level: black at roughly 70% opacity, fully transparent and non-interactive by default (see §7).
2. The **header section** (§3) and **footer section** (§6) are rendered in markup but set to `display: none` by the embed page-type rule.
3. The **main region** contains one element that matters visually: an embedded frame, 100vw wide and 100vh tall, overflow hidden, no border, no margin, no padding. It starts at the very top-left of the window. There is no visible chrome around it — no toolbar, no frame border, no caption bar.
4. A **mobile menu panel** (§4) exists fixed off-canvas to the left, translated −101% on the X axis, ready to slide in; on this page type its trigger lives inside the hidden header, so in practice the panel stays parked. Build it anyway, correctly parked.
5. A **mini-cart drawer** and screen fader (§7) also exist in markup, parked off-screen; they are part of the shared shell, not part of the report experience.

Because the stage is a separate embedded document, its internal layout is specified here only as far as it was observed: a linen ground, editorial report content, and the three ambient animated elements in §5. Everything else inside the stage is composed from labelled placeholder plates following the palette and type rules in §1. Do not attempt to reconstruct any real report content; invent calm, fictional report furniture — a cover plate, chapter plates, an awards strip, and caption blocks — using placeholder boxes.

Page height evidence: at a 1440×900 desktop viewport the outer document measures essentially one screen tall (about 902px including borders), and at 390×844 mobile about 846px. In other words, the shell never scrolls; the stage is the page.

## §3 Suppressed header (markup present, not visible)

Build this header, then hide it under the embed page-type rule. Its design still matters because it defines the school’s visual system and may be unhidden in other page types:

- Fixed to the top, full viewport width, height about 7.5rem, linen background `#f9ecdf`, a 1px dusty-rose `#d8bfc0` bottom border, stacking above content.
- Inside, a horizontal hold row, full height, space-between alignment: logo left, navigation-plus-call-to-action right.
- **Logo:** a wordmark plate about 11.7rem wide. Use a labelled placeholder box `[ Placeholder: Maroon Motion wordmark ]` in maroon on linen. A small square logo variant exists in the system: fixed at 2rem from the top-left, 4rem wide, slightly rounded corners (0.4rem radius), 1px border, with an inner rectangle whose fill transitions on hover (see §8A). On the embed page this variant is not part of the visible surface; include the style, not a visible badge.
- **Navigation:** three condensed-sans uppercase links in maroon, spaced with large 4rem gaps, each with an animated underline (§8A). Fictional labels: “Memorable Interfaces”, “Motion Systems”, “Spatial Interfaces”. Each link is inert (`#`).
- **Call to action:** a pill button, about 28rem wide and 4.5rem tall, fully rounded (50px radius), maroon fill with a 1px maroon border, white condensed uppercase text reading “Log in”. On hover the fill inverts to white and the text to maroon (§8A).
- **Menu trigger:** a small fixed trigger element (about 2.5rem wide, growing to 5rem in the mobile treatment) that toggles the mobile panel in §4. It is hidden with the header on this page type.

## §4 Mobile menu panel (parked off-canvas)

- Fixed, top-left, full viewport height, 90vw wide on small screens, soft linen background, translated −101% on X when closed, sliding to 0 when open (§8A for timing).
- Content column: a nav list of three items matching the header labels, each item pairing a small muted index label (`001.`, `002.`, `003.` in mono, mauve-grey `#7c5658`) with a larger serif/condensed title link.
- Below the nav, a socials-and-rights block: a muted “Connect:” label, a row of three small social icon placeholders (labelled boxes, no real brand glyphs), and a rights line in small muted text: “© Maroon Motion — All rights reserved”.
- The panel is a shared-shell component. On the report page it never opens, because its trigger is inside the suppressed header; it must still be present, parked, and excluded from the tab order while closed.

## §5 Inside the embedded report stage

Compose the stage as a calm editorial report on the linen ground `#f9ecdf`, maroon ink `#5d3136`, dusty-rose hairlines `#d8bfc0`. The following elements were directly observed animating inside the stage; everything else is placeholder furniture in the same system:

### §5.1 Awards marquee strip

- A horizontal carousel strip that translates continuously in a slow linear loop — one full cycle takes 40000ms (§8A). It reads as an awards/ticker band: a repeating sequence of short fictional honour labels separated by small dots or hairline ticks, for example “Site of the Day — Fictional Honours”, “Craft Mention — Annual Index”, “Motion Shortlist — Studio Review”. Duplicate the sequence so the loop is seamless.
- Type: mono or condensed uppercase, small, maroon on linen, with mauve-grey separators. No background fill, or at most the pale apricot wash `#ffe1c3` as a faint band.
- The strip must not pause on hover unless reduced-motion is requested; its slowness is the point. Forty seconds per cycle is barely perceptible drift, like a printed ticker creeping past.

### §5.2 Status dot

- A small filled maroon dot, part of a header-like row inside the stage (an “additional info” cluster), animated with a 1500ms loop (§8A) using a soft custom easing curve. The visual effect is a gentle pulse/breathing of the dot — scale and/or opacity easing in and out. Keep it subtle: this is a heartbeat indicator, not a blinking alarm.
- Pair it with a short mono caption in mauve-grey, for example “Report compiled — Winter term”. The caption itself does not animate.

### §5.3 Dashed stroke paths

- Two SVG path treatments were observed:
  - A **dashed path** whose dash offset animates over 5000ms, linear, looping — the classic “marching ants” route line, drawn in maroon at hairline weight, wandering gently across a placeholder plate like a route on a map or a timeline thread.
  - A **stroke-draw path** animated over 3000ms with keyframed easing (ease, then ease-in, then ease-out across its keyframes, §8A) — a line that draws itself in, holds its character, and settles. Use it as an underline flourish beneath the report title plate or as a signature-like stroke.
- Both paths are decorative (`aria-hidden`), thin, and maroon; neither carries information the captions do not also carry in text.

### §5.4 Placeholder report furniture

Fill the remaining stage with labelled placeholder plates arranged like an annual report spread:

- `[ Placeholder: report cover plate ]` — the dominant first plate, linen ground, large display headline in maroon (“The Craft Report”), mono index line (“Vol. 04 — Winter”), and the stroke-draw flourish from §5.3 beneath the title.
- `[ Placeholder: chapter plate — principles of motion ]`, `[ Placeholder: chapter plate — timeline studies ]`, `[ Placeholder: chapter plate — tools and techniques ]` — three chapter plates echoing the three course themes, each with a mono index (`001.` etc.), a serif paragraph of fictional copy, and a hairline divider.
- `[ Placeholder: studio portrait plate ]` and `[ Placeholder: process still plate ]` — image placeholders in the apricot wash with maroon labels, never real imagery.
- Caption blocks in mono mauve-grey under each plate. Keep generous whitespace; the linen ground should dominate.

A short fictional standfirst may sit on the cover plate, in serif: “Whether you are a beginner or a seasoned builder, this report walks through the principles of motion, timeline craft, and the tools behind award-level interface work.” Treat that sentence as the only required copy inside the stage besides labels.

## §6 Suppressed footer (markup present, not visible)

Build, then hide under the same embed rule as the header:

- Generous top spacing (the system uses very large top margins, up to 20rem on desktop, 4rem in the compact treatment), 2rem padding, a 1px soft hairline top border in dusty rose.
- A logo block, then a content row of four columns:
  1. **Text column:** the serif standfirst from §5.4, small.
  2. **Website column:** underlined serif links — “Motion Systems”, “Spatial Interfaces”, “Creative Code” (inert `#` links, animated underline per §8A).
  3. **Support column:** “Email” (`mailto:hello@maroon-motion.example`), and two social placeholders labelled “Microblog” and “Photo Journal”.
  4. **Newsletter column:** a muted prompt (“Sign up for the newsletter and get the latest updates, news and product offers by email.”), an email input with an “Email” placeholder, and a submit button with a next-arrow icon placeholder. The form is inert; submitting does nothing.
- A socials row (three icon placeholders), a payments row of small labelled placeholder chips (generic words such as “Card”, “Wallet”, “Transfer” — no real payment brands), and a rights row: “© Maroon Motion | 2026 | All rights reserved” plus a “Powered by:” credit line naming a fictional maker, “Studio Fern”.
- None of this is visible on the report page. It exists so the shell is complete and the suppression rule is meaningful.

## §7 Overlays: fader and mini-cart drawer

- **Fader:** fixed, full viewport, black at about 70% opacity, opacity 0 and pointer-events none by default; when active it fades to opacity 1 and captures clicks (§8A, 400ms linear). It sits below the header/menu stacking level and above the stage.
- **Mini-cart drawer:** fixed, full-height, soft linen panel parked off-canvas, with an inner hold and wrapper. On this page it is empty of visible content and never opens. Include the parked structure only; do not build cart line items, prices, or checkout controls.
- No other overlay exists. In particular, there is no consent banner, no age gate, no intro splash, and no “enter” gate: the report stage is simply there on load.

## §8 Interaction summary

- **On load:** the stage appears immediately, full-bleed. The marquee is already drifting, the dot already pulsing, the dashed path already marching. There is no loader, spinner, progress bar, or reveal choreography in the shell.
- **Hover (shell components, where reachable):** navigation and footer links grow a 1px underline from the left (§8A); the pill call-to-action inverts fill and text colour (§8A); the small square logo’s inner rectangle darkens its fill (§8A).
- **Menu:** the mobile panel slides in from the left when its trigger is activated in page types where the header is visible; on the report page the trigger is suppressed, so the panel remains parked. Implement the toggle logic anyway, correctly.
- **Scroll:** the outer document does not scroll. Scrolling, if the report content exceeds the stage height, happens inside the embedded stage only.
- **Clicks inside the stage:** beyond the ambient animation, no click behaviour was recorded. Do not invent interactive widgets, accordions, tabs, or carousels with controls. The marquee has no arrows, dots, or pause button.
- **Keyboard:** tab order should reach only genuinely interactive elements. While header, footer, menu, and drawer are hidden/parked, they must not be focusable.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Only measured rows are listed; anything not listed was not recorded and must not be given an invented duration.

| Element | Trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Awards marquee strip (§5.1) | On load, loops | Continuous horizontal translation, seamless repeat | 40000ms | linear | Rendered capture, desktop and mobile |
| Dashed stroke path (§5.3) | On load, loops | Dash-offset march along the path | 5000ms | linear | Rendered capture, desktop and mobile |
| Status dot (§5.2) | On load, loops | Gentle pulse of the dot | 1500ms | cubic-bezier(0.25, 0.2, 0.2, 0.96) per keyframe | Rendered capture, desktop and mobile |
| Stroke-draw path (§5.3) | On load | Line draws itself in across three keyframes | 3000ms | ease at 0%, ease-in at 50%, ease-out at 100% | Rendered capture, desktop and mobile |
| Mobile menu panel (§4) | Trigger toggle | Slides from translateX(−101%) to translateX(0) | 500ms | cubic-bezier(0.82, 0.01, 0.1, 1.01) | Measured stylesheet |
| Link underline (§3, §6) | Hover | 1px underline scales X 0→1, origin flips right→left | 800ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet |
| Fader overlay (§7) | Overlay activation | Opacity 0→1 | 400ms | linear | Measured stylesheet |
| Pill call-to-action (§3) | Hover | Background maroon→white; text white→maroon | 250ms | ease-out | Measured stylesheet |
| Square logo inner rectangle (§3) | Hover | Fill darkens toward near-black | 200ms | ease-in-out | Measured stylesheet |
| Generic opacity fades (shell) | State changes | Opacity transitions in the shared system | 200ms | ease | Measured stylesheet |
| Mega-menu / child-link panels (shared shell) | Hover intent | Opacity fade with a short intent delay | 180ms, delay 200ms | ease-in | Measured stylesheet |
| Chevron icons (shared shell) | Open/close state | Rotation to −180deg with border-colour change | 250ms | ease-in-out | Measured stylesheet |
| Marquee keyframes in shared stylesheet | On load, loops | Horizontal marquee translation (shell variant; the stage strip above is the rendered one) | not recorded as a fixed value — driven by a CSS variable | linear | Measured stylesheet |
| Pulse keyframes in shared stylesheet | On load, loops | Opacity pulse (shell variant) | 2000ms | not recorded | Measured stylesheet |
| Page-load reveal, scroll-triggered entrances, parallax, cursor effects | — | None observed | not recorded | not recorded | Not observed in capture |

Notes: the four rendered rows fired identically at desktop (1440×900) and mobile (390×844) sizes, with no hover or click targets present in the shell — the page asks for no interaction. Two animation cancellations were also recorded in each capture as elements settled; they correspond to the dot/stroke family restarting and require no separate implementation.

## Responsive

- **Desktop (1440×900 observed):** stage fills the window; outer document is one screen tall. Suppressed header would show full navigation at this width (navigation hides below about 991px in the shared system, and the pill button narrows from 28rem to 24rem, then 19.7rem under about 479px).
- **Mobile (390×844 observed):** stage still fills the window exactly; the same four ambient animations run at the same durations. The mobile menu panel is 90vw wide when it exists in other page types; between roughly 580px and 1024px the shared navigation panel treatment is 60vw, and 40vw in a short-landscape band.
- **Breakpoints in the shared system** cluster around 479px, 579px, 767px, 991px, 1024px, and 1025px, with a wide-screen step at 1600px. Apply them to the shell components; the stage itself is fluid at every size because it is defined in viewport units.
- **Limits, stated honestly:** the internal responsive behaviour of the embedded report document beyond “fills the viewport and keeps animating” was not recorded. Do not claim specific internal breakpoints; make the placeholder plates stack gracefully in a single column on narrow screens and keep the marquee, dot, and stroke treatments intact at all widths. No viewport size produced a horizontal scrollbar in the shell, and none should be introduced.

## What does not exist

- No visible header, footer, navigation bar, or logo badge on the report page itself — they are suppressed, not merely scrolled away.
- No hero section, headline block, or call-to-action in the shell; the stage is the entire surface.
- No cookie or consent banner, no pop-up, no chat widget, no age or intro gate.
- No loader, spinner, skeleton screen, or progress indicator.
- No product grid, pricing, cart contents, or checkout — the parked drawer is empty structure only.
- No search, filters, tabs, accordions, or carousel controls.
- No real photography, real logos, real payment marks, or real social glyphs — labelled placeholders only.
- No page-level scrolling, parallax, scroll-jacking, or cursor-following effects.
- No dark mode toggle and no language switcher in the visible surface.

## Build

Build a single HTML file with embedded CSS and a small amount of vanilla JavaScript:

1. **Shell markup:** fader layer; header section (§3); mobile menu panel (§4); main region containing the stage; footer section (§6); mini-cart drawer (§7). Apply the embed page-type class to the body so the header and footer are `display: none`, the stage frame is 100vw × 100vh with hidden overflow, and parked panels sit off-canvas.
2. **Stage:** implement the embedded stage as a full-viewport section (an actual frame element pointing at a same-document placeholder is acceptable, but a styled section that behaves identically is preferred for a self-contained file). Inside it, compose the cover plate, chapter plates, placeholder plates, captions, awards marquee (§5.1), status dot (§5.2), and the two SVG stroke paths (§5.3).
3. **Styles:** define the seven palette values as CSS custom properties; set condensed uppercase labels, mono metadata, serif body copy, and display headlines per §1; hairline borders in dusty rose; pill button geometry per §3; panel widths and breakpoints per the Responsive section.
4. **Motion:** implement every §8A row with its exact duration and easing. The marquee loop is 40000ms linear with duplicated content for a seamless wrap; the dot pulse is 1500ms with cubic-bezier(0.25, 0.2, 0.2, 0.96); the dashed path marches at 5000ms linear; the stroke-draw runs 3000ms with the three keyframed easings. Menu slide 500ms cubic-bezier(0.82, 0.01, 0.1, 1.01); underline 800ms cubic-bezier(0.16, 1, 0.3, 1); fader 400ms linear; pill inversion 250ms ease-out; logo fill 200ms ease-in-out.
5. **Script:** only what is needed — menu toggle (for completeness, though its trigger is suppressed here), fader activation tied to the drawer/menu state, and a `prefers-reduced-motion` check that pauses ambient loops. No frameworks, no external requests, no analytics.
6. **Accessibility:** accessible title on the stage, `aria-hidden` on decorative paths and marquee duplicates, hidden/parked regions removed from tab order, visible focus styles in maroon, and sufficient contrast (maroon on linen; white on maroon).

## Verify

Before finishing, check each of the following against the built page:

- At 1440×900 and at 390×844, the stage fills the window edge to edge, the outer document does not scroll, and no header, footer, or logo badge is visible.
- The marquee drifts continuously and loops seamlessly at a 40000ms cycle; the dot pulses at 1500ms with the specified easing; the dashed path marches at 5000ms linear; the stroke-draw completes in 3000ms with its three-stage easing.
- Temporarily removing the embed page-type class reveals a correct header (linen, hairline border, three uppercase links, maroon pill) and footer (four columns, newsletter form, rights row), and the mobile panel slides in over 500ms with the specified easing — then restore the class.
- Link underlines grow from the left over 800ms; the pill inverts over 250ms; the fader fades over 400ms linear.
- Only the seven §1 palette values appear; every image-like element is a labelled placeholder box; every link is `#` or a `.example` address.
- No cookie banner, pop-up, loader, or gate appears at any point; keyboard tabbing never lands on hidden or parked elements; reduced-motion pauses the ambient loops.
- The fictional standfirst, chapter indexes (`001.`–`003.`), awards labels, and rights line match this specification, and no real brand, person, product, or place is named anywhere.
