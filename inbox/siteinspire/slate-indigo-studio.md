---
title: Slate Indigo Studio — Independent Creative Practice
sourceUrl: https://www.qbrandagency.com/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, indigo, project-grid, fullscreen-menu
---

# Slate Indigo Studio — Independent Creative Practice

## Role

You are a front-end developer building a single-page marketing site for a fictional independent creative practice called Slate Indigo Studio. Recreate the layout, rhythm, colour blocking, typography scale, and measured motion described below using only fictional names, fictional project titles, and labelled placeholder media. Do not copy any real studio name, client name, project name, photograph, logo, or sentence from the reference; the structure and interaction behaviour are the subject, the content is invented.

## Goal

Produce one long scrolling homepage that opens on a full-bleed indigo hero, states the studio's position in two short editorial blocks, shows two dense grids of project cards whose indigo rollover panels reveal a headline and a service list on hover, explains a three-column services framework, and closes with a large invitation line and a plain contact footer. The page should feel spare, confident, and print-like: square corners everywhere, one accent colour doing almost all of the work, large grotesque type, and a recurring forward-slash motif in front of headings and menu items.

## Rules

- Every name, project, person, phone number, and email address is fictional. Use `hello@slateindigo.example` for email and `+64 3 555 0140` as the fictional phone number. Internal links may point at `#work`, `#studio`, `#team`, and `#contact` anchors on the same page; social links point at `https://social.example/slateindigo`.
- Media are labelled placeholder boxes only: a flat indigo or warm-grey rectangle with a short centred label such as "Placeholder — campaign still, 16:9". Never hot-link real photography or video.
- No cookie banner, consent bar, newsletter modal, chat widget, or pop-up of any kind.
- Square corners throughout: no border radius on cards, panels, buttons, or images. No drop shadows. Separation comes from colour blocks and whitespace, not elevation.
- One accent colour. Do not introduce gradients, secondary hues, or tinted shadows; the palette in §1 is complete.
- Motion is limited to the measured transitions in §8A. Do not add scroll-reveal fades, parallax, marquees, counters, or entrance choreography that is not listed there. Anything not measured is marked "not recorded" and must stay still.
- The fullscreen menu, sticky header colour change, and card rollover panels are the only interactive behaviours. Everything else is static text and links.
- Keep the page usable with a keyboard: the menu toggle is a real button with an accessible label, the open menu can be closed with Escape, and project cards are real links whose rollover text is also present for screen readers.

# Replica Specification

## §1 Palette and type

Measured colours (the complete set to use):

- Indigo — `#4a58a0` — hero background, fullscreen menu background, sticky header background, project-card media backing, and rollover panel background. This is the signature colour; roughly the top fifth of the page and every hover state are this flat indigo.
- White — `#fff` — text on indigo, and the page background for the editorial and grid sections.
- Black — `#000` — body text, headings on white, link colour, and the slash motif on white sections.
- Pale periwinkle — `#acb7f2` — a single measured secondary text colour used for small muted text on indigo; use it sparingly, for example for the small caption line inside the hero or footer-on-indigo moments. If in doubt, use white instead.

No other hex values. Greys in placeholder boxes should be described and rendered as a neutral warm grey chosen by the builder, clearly a placeholder treatment rather than part of the palette.

Typography character: a humanist grotesque sans in three weights — light for body copy and links, medium for headings and menu items, regular for occasional emphasis — with true italics used as a hover state (see §8A and the footer). Do not name or load a proprietary typeface; pick a freely available grotesque with light, regular, medium, and italic cuts and tight letter-spacing on large sizes (about −0.01em on 40px headings).

Measured type scale:

- Hero headline: 56px / 56px line-height, medium weight, white, indented behind a slash mark (see hero section).
- Menu items: 56px / 56px medium, white, capitalised, each preceded by a small slash glyph; 40px / 40px on narrow screens.
- Section headings (h2): 40px / 40px, medium, letter-spacing −0.01em; the hero-adjacent statement heading sits at 32px / 36px inside its indented block.
- Card headlines and framework column titles (h3): 28px / 32px medium; inside a rollover panel the descriptive line is 20px / 24px.
- Editorial body copy: 20px / 24px light in the offset text columns; 16px / 28px light for general paragraphs.
- Small text: 16px / 20px light for footer details and service lists.
- Hero supporting paragraph: 24px / 30px light, white.

Layout constants measured from the stylesheet: content wrapper max-width 1280px centred for text blocks, header and hero inner max-width 1440px; page side padding 20px on small screens, 32px from the 768px breakpoint, and 80px from 1200px; breakpoints at 576px, 768px, 992px, 1200px, and 1400px. Smooth scrolling is enabled at the document level.

The slash motif: a short forward-slash graphic, roughly 20px wide and 39px tall at hero scale, sits to the left of major headings, with the heading text indented about 40–70px to clear it. On indigo the slash is a lighter blue-white; on white it is black or indigo. Reproduce it with a styled character or a small inline SVG; it is decoration, hidden from assistive technology.

## §2 Fixed header

A fixed header spans the full width at the top, above all content. Inside, a 1440px-max wrapper uses flexbox: the studio wordmark sits at the left (a simple text wordmark, "Slate Indigo", medium weight, black on transparent at first), and a menu toggle sits at the right. The toggle is a small square icon button — two or three horizontal bars or a simple grid glyph — with pointer cursor and an accessible label such as "Open menu". Header wrapper padding is 20px on small screens, 20px vertical / 32px horizontal from 768px, and 32px vertical / 80px horizontal from 1200px.

At the top of the page the header background is transparent, so the indigo hero shows through and the wordmark and toggle should render in white while over the hero. Once the visitor scrolls, the header gains a solid indigo background (the "sticky" state) and stays indigo for the rest of the page; the background-colour change is animated (see §8A). There are no inline navigation links in the header itself — all navigation lives in the fullscreen menu.

## §3 Fullscreen menu overlay

Clicking the toggle opens a fixed, full-viewport indigo overlay that slides and fades in from above the viewport (see §8A for the measured 300ms transition). The overlay contains:

- A close control at the top right, aligned with where the toggle sits, white on indigo.
- A centred list of four large links — "Studio", "Work", "Team", "Contact" — set at 56px / 56px medium, capitalised, white, each preceded by the small slash motif and spaced with generous horizontal padding so the four items sit in a row on wide screens and stack as a block list at 40px on narrow screens. The current page's item is shown in light italic instead of medium.
- A footer strip pinned near the bottom of the overlay: a "Talk with us" heading, the fictional phone number and email as white links, and three social links (label them generically, for example "Facebook", "Instagram", "LinkedIn", all pointing at `https://social.example/slateindigo`).

The menu list is vertically positioned around the upper-middle of the viewport (roughly 20vh from the top on small screens, centred lower, around 45vh, on larger ones). Closing returns the overlay off-screen with the same transition. Focus moves into the menu on open and back to the toggle on close.

## §4 Indigo hero

The first section is a full-bleed indigo block, minimum height about 304px before its media, containing two parts:

1. A wide media area: a 16:9 placeholder box spanning the full viewport width (height follows the 56.25vw ratio), labelled "Placeholder — showreel still, 16:9". In the reference this area holds moving imagery; in the replica it is a still labelled placeholder with no autoplay, no controls, and no spinner.
2. An intro text block below or overlaid within the indigo, max-width 1440px, padding 40px vertical / 20px horizontal (wider side padding at larger breakpoints, following the page rhythm). Inside, an indented statement block: slash motif at the left, then a 56px white headline in three short stacked lines, for example:

   "We earn trust.
   We keep promises.
   We make identities."

   Beneath it, a 24px / 30px light white paragraph of two or three sentences describing the fictional studio: founded by a small senior team, working from first strategy through identity and campaign work, deliberately light on process theatre and heavy on support. Keep it under about 45 words. A small muted caption line in pale periwinkle may sit under the paragraph, for example "Independent since 2016 — Christchurch / Wellington" (fictional details are fine; keep them generic).

## §5 First editorial statement

On white, an offset text column: the block is indented so its text starts well right of the page edge on desktop (roughly the middle five columns of a twelve-column grid), with the slash motif at the left of the heading. Heading at 40px: "Independent, particular, and easy to work with." Two short paragraphs at 20px / 24px light follow, in a plainspoken tone: the first notes that clients often arrive after being over-promised elsewhere and that this studio would rather under-promise; the second describes honest, transparent working habits. Total copy under about 70 words. Generous white space above and below; no image, no button, no rule line.

## §6 First project grid

A project grid section with side padding following the page rhythm (20px, then 32px, then 80px at 1200px). Eight fictional project cards in a mixed-span masonry-like arrangement on desktop: cards alternate between half-width (six of twelve columns), wide (eight columns, 16:9 media), and portrait (four columns, 3:4 media), so rows feel editorial rather than uniform. Each card is a single link containing:

- A media area with indigo backing and a labelled placeholder box filling it (object-cover behaviour; label states the aspect, e.g. "Placeholder — packaging photograph, 3:4").
- A rollover panel absolutely positioned over the whole card (inset by the grid gutter, about 12px each side), indigo background, white text, 20px padding (30px on larger screens), opacity 0 at rest. On hover or keyboard focus it fades to full opacity (measured 200ms, §8A). Inside: the project headline at 28px, a one-line description at 20px / 24px, and a service list pinned to the bottom of the panel — service names separated by " / " on one or two lines at 16px.

Fictional cards for this grid (headline — services): "Moving the conversation from price to flavour" (Creative Strategy / Content / Art Direction); "A campaign with a heartbeat" (Strategy / Advertising / Digital); "From well-known to first choice" (Strategy / Photography / Identity); "Making the ordinary unmissable" (Art Direction / Digital / Social); "A better reason to gather" (Strategy / Identity / Environment); "Give the morning your best shot" (Identity / Photography / Packaging); "A quieter kind of luxury" (Copywriting / Digital / Art Direction); "Putting the grit in the race" (Environment / Content / Digital). Card bottom margin about 30px. On touch devices, where hover does not exist, the headline and services should be readable without the rollover — for example by showing the panel statically under the media at small widths, or on first tap; choose one approach and keep it consistent.

## §7 Services framework

A white editorial section. Heading with slash motif, 40px: "A customer-first framework, in three parts." Below, three columns (stacking on small screens), each with a 28px column title and a plain list of six items at 16px / 28px light, no bullets, no icons:

- Strategy — Insight & Planning; Advertising Strategy; Identity Strategy; Content & Social; Digital Strategy; Marketing & Communications.
- Creative — Campaigns; Visual Identity; Copywriting; Environment & Experience; Print & Packaging; Social Content.
- Digital — Content Creation; CRM & Automation; Digital Advertising; Ecommerce; Social Media Management; Websites.

The columns align to the same offset grid as the editorial blocks, so the section reads as one calm table of contents rather than three marketing cards. No borders between columns.

## §8 Purpose statement and second project grid

First, another offset editorial block on white: heading "Be the studio clients thought they could not find." and one paragraph (20px / 24px) explaining the fictional studio's purpose — no layers of account handling, no padded process, straight answers about cost and timing. Under about 60 words.

Then a second project grid, same construction as §6, with nine more fictional cards: "A month of money, made simple" (Strategy / Art Direction / Digital); "Every kid, first day ready" (Strategy / Illustration / Website); "Creating connections on the road" (Identity / Photography / Copywriting); "Do not sit on the symptoms" (Art Direction / Photography / Social); "From the wildest places" (Identity / Website / Photography); "Pondering the potting mix" (Identity / Strategy / Copywriting); "Uniting a scattered team" (Strategy / Identity / Art Direction); "People and place" (Environment / Copywriting / Art Direction); "Packaging that catches the eye" (Art Direction / Website / Copywriting). Mix the half / wide / portrait spans differently from the first grid so the two grids do not feel identical.

## §8A Motion Table

Evidence basis, stated honestly: no live browser observation was available for this specification. The evidence is (1) rendered animation capture at two viewports — 1440×900 desktop and 390×844 mobile — recording started transitions during load, stepwise scroll, and a hover pass over links and cards, and (2) terminal measurement of the homepage's own linked stylesheet and scripts. Loader and video-player spinner artifacts seen in the capture are excluded from the genuine counts below. Genuine started transitions: 46 on desktop (44 card rollover opacity transitions and 2 header background-colour transitions) out of 99 raw capture events; 96 on mobile (94 rollover and 2 header) out of 192 raw events. The higher mobile count reflects repeated hover/tap sampling of the same cards, not different behaviour. No click targets fired during capture; the menu was not opened by the capture, so its timing comes from the stylesheet.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Hover / focus on a project card | Indigo rollover panel over the card media | Opacity 0 → 1 (and back on leave) | 200ms | ease (default) | Rendered capture, both viewports; stylesheet `transition: opacity .2s` |
| 2 | Scrolling away from the top (and back) | Fixed header | Background colour transparent → indigo `#4a58a0` | 200ms | ease (default) | Rendered capture (2 events per viewport); stylesheet `transition: all .2s` on the header |
| 3 | Clicking the menu toggle / close control | Fullscreen indigo menu overlay | Slides from above the viewport (`top: -100vh` → `0`) while fading opacity 0 → 1 | 300ms | ease (default) | Stylesheet only (`transition: all .3s`); not opened during capture |
| 4 | Hover on footer and small text links | Footer links, social links | Typeface swaps from light/medium to its italic cut; colour stays black on white, white on indigo | not recorded (instant swap, no transition declared) | — | Stylesheet hover rules; no transition measured |
| 5 | Page load | Hero media area | Any entrance fade or reveal | not recorded | not recorded | No genuine load animation captured; loader/spinner artifacts excluded |
| 6 | Scrolling through sections | Headings, editorial blocks, cards | Scroll-reveal, parallax, or stagger | not recorded — none observed | — | Capture scroll pass produced only rows 1–2 |
| 7 | Hero media playback | Showreel area | Autoplay, looping, or crossfade between slides | not recorded | not recorded | Replica uses a still placeholder; do not invent playback behaviour |
| 8 | Menu item hover | Large menu links | Colour, italic, or slash movement | not recorded | not recorded | Only the current-page italic state is styled |

Partial-duration rollover events in the capture (for example 44ms, 82ms, 115ms, 141ms, 185ms) are the same 200ms transition interrupted by the pointer leaving early; implement one 200ms ease opacity transition and let interruption behave naturally. No keyframe animations belong to the page design itself — the only keyframes in the stylesheet are framework spinner/placeholder utilities, which must not be reproduced. Script files contained no additional measured animation durations or easing literals for page elements.

## §9 Closing invitation and footer

A final white editorial block with a large 40px heading that mixes text and inline links, for example: "See our work, or get to know our team." — with "work" and "team" as underlined or italic-on-hover inline links to `#work` and `#team`. The slash motif precedes the heading, consistent with earlier sections.

Below it, the footer on white: padding following the page rhythm, bottom margin about 28px. Left column: "Talk with us" at 20px medium, then the fictional phone `+64 3 555 0140` and email `hello@slateindigo.example` as 20px links. Right column: the three social links in a row (stacked or right-aligned depending on width), 16–20px, with the italic-swap hover from §8A row 4. A small-print line at 16px / 20px light may carry a fictional copyright line, for example "© 2026 Slate Indigo Studio. All projects shown are fictional." No newsletter form, no address block, no back-to-top button is required; if a back-to-top link is added it must be a plain text link with the slash motif, matching the measured style of such links (20px medium, slash at left).

## Responsive

Measured breakpoints: 576px, 768px, 992px, 1200px, and 1400px. Behaviour by range:

- Below 576px: side padding 20px; menu items stack as a block list at 40px / 40px, left-aligned, menu list near 20vh; project cards stack full-width (media keeps its 16:9 or 3:4 aspect); editorial columns lose their desktop offset and run full width with the slash indent retained; framework columns stack; footer columns stack with about 30px between them.
- 576px–767px: menu items centre and move lower (around 45vh); cards may sit two-up where spans allow; footer social links align to the right.
- 768px–991px: side padding 32px; editorial offset begins; framework in three columns.
- 992px–1199px: full mixed-span card grid (half / wide / portrait); hero headline at full 56px.
- 1200px and up: side padding 80px; header wrapper padding 32px / 80px; text wrapper capped at 1280px, header/hero inner capped at 1440px, both centred, so on very wide screens the indigo blocks remain full-bleed while text stops growing.

Honest limits: rendered capture covered exactly two viewports, 1440×900 and 390×844, and the stylesheet was measured directly; intermediate widths between those points are inferred from the breakpoint rules above, not separately rendered. Touch behaviour for the rollover panels was not directly observed — the static-or-first-tap fallback in §6 is a builder decision, flagged as such. The menu-open state was not captured in motion; its 300ms timing is stylesheet-measured only.

## What does not exist

- No cookie or consent banner, and no privacy-preference controls.
- No hero carousel controls, dots, arrows, or progress indicators; no visible video controls.
- No search, filters, category tabs, or sorting on the project grids.
- No testimonials, client-logo wall, awards strip, statistics counters, or pricing tables.
- No blog, news list, newsletter signup, or contact form — contact is phone, email, and social links only.
- No breadcrumbs, pagination, or sidebar anywhere on the page.
- No dark-mode toggle, language switcher, or accessibility toolbar.
- No rounded corners, shadows, gradients, or secondary accent colours.
- No scroll-triggered reveals, parallax, marquees, or cursor effects.

## Build

Build a single static page (one HTML file with embedded or linked CSS and a small script for the menu toggle and sticky-header state is enough; no framework is required). Structure it as: fixed header; fullscreen menu overlay; hero section; editorial statement; first project grid; framework; purpose statement; second project grid; closing invitation; footer. Use semantic landmarks (`header`, `nav` inside the overlay, `main`, `section` with accessible names, `footer`) and a single `h1` in the hero, with section headings as `h2` and card/framework titles as `h3`.

Implementation notes: the sticky header state toggles a class once the page scrolls past a small threshold (the exact threshold was not recorded; a few pixels is fine) and the 200ms background transition does the rest. The menu overlay is positioned fixed at `top: -100vh` with opacity 0 and transitions `all 300ms ease` to `top: 0`, opacity 1 when open; keep it out of the tab order while closed. Rollover panels are absolutely positioned inside relatively positioned cards, opacity 0, `transition: opacity 200ms ease`, shown on `:hover` and `:focus-within`. Placeholder media are divs with an indigo or neutral background, a centred label, and the correct aspect-ratio. The slash motif is a decorative inline SVG or styled span with `aria-hidden="true"`. Respect `prefers-reduced-motion` by removing the three transitions while keeping every state change functional.

## Verify

- Header check: transparent over the hero, solid indigo after scrolling, colour change taking about 200ms; wordmark and toggle legible in both states.
- Menu check: opens with a roughly 300ms slide-and-fade, four 56px links with slash marks (40px stacked on a 390px-wide screen), contact strip at the bottom, Escape and the close control both dismiss it, focus returns to the toggle.
- Grid check: eight cards in the first grid and nine in the second; mixed half/wide/portrait spans on desktop, stacked on mobile; hovering or tabbing to a card fades its indigo panel in over about 200ms showing headline, description, and bottom-pinned service list; leaving fades it out.
- Palette check: only the four measured hex values appear in the CSS; corners are square; no shadows or gradients anywhere.
- Type check: hero 56/56, section headings 40/40, card titles 28/32, editorial body 20/24, small text 16/20; footer link hover swaps to italic with no colour change.
- Content check: every name, project, and contact detail is fictional; email uses the `.example` domain; all media are labelled placeholders; no consent banner or pop-up exists.
- Motion check: nothing animates on load or on scroll beyond the header colour and card rollovers; with reduced-motion enabled, state changes are instant but complete.
- Width check at 390px and 1440px: no horizontal scrolling, slash indents intact, footer stacks then spreads as described, and the indigo hero and menu remain full-bleed while text respects its max-widths.
