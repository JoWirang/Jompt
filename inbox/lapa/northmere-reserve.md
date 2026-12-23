---
title: Northmere Reserve
sourceUrl: https://www.isleofskyewhisky.com/
siteType: Landing Page
author: tole
tags: aged spirit, cinematic scroll, dark editorial, product range, age gate
---

# Northmere Reserve

## Role
You are a front-end builder recreating a cinematic, scroll-led brand landing page for a fictional aged-spirit house. Build one self-contained page with semantic HTML, CSS, and small vanilla JavaScript. Use only labelled placeholder boxes for photography, film, bottles, and logos; do not hotlink or recreate real artwork.

## Goal
A visitor first meets a restrained age-verification gate, then a full-screen film-like hero, a long elemental story told in numbered chapters, a tabbed range of aged expressions and mixed drinks, three news cards, and a dark sign-up footer. The mood is weather-beaten, premium, and quiet: cream paper, near-black ink, muted gold, oversized uppercase type, and generous negative space.

## Rules
- Invent all brand names, people, places, dates, tasting notes, prices, and copy; use the fictional names in this specification only.
- Use `.example` addresses for every email and outbound link, for example `hello@northmere.example` and `https://northmere.example/story`.
- Every image, video, bottle, map, and logo is a labelled placeholder box with its intended subject written inside it.
- Do not add a cookie banner, consent bar, chat widget, shop cart, checkout, search, or account system.
- Keep the age gate functional in the demo: a four-digit year field, an error state for an under-age year, and dismissal for an adult year. Store nothing beyond the current page session.
- Respect reduced-motion preferences by showing final states without scroll choreography.

# Replica Specification

## §1 Palette and type
Use only these measured colours: cream `#fffbf1` for page ground and light text, warm black `#302e2b` for ink and dark panels, light gold `#b49b5f` for rules, numbers, and the submit button, dark gold `#796a4b` for secondary accents, panel black `#2a2926` for the gate card and menu, gate ground `#1a1917`, and pure black `#000` for the hero and footer. No other hex colours. Type character only: a tall condensed uppercase grotesque for labels, buttons, and eyebrows with roughly 3px letter-spacing at 1rem; a weathered sign-painted display sans for large headings, mostly uppercase with tight 0.9 line-height; a plain book-weight humanist sans for paragraphs at 1rem with 1.3 line-height; and a stencilled display face reserved for large chapter numerals around 2.4rem. Headings step through about 2rem, 3.4rem, 4rem, and 5.6rem, with one viewport-scaled display line near 15vw. Corners are essentially square; reserve fully round shapes for small circular controls and a pill only where a slider control needs it.

## §2 Age gate
The page opens behind a fixed full-viewport gate on the gate ground colour. Centred is a narrow panel about 23rem wide with 3rem vertical and 1rem horizontal padding. At its top sits a small labelled logo placeholder, then a short welcome line, the heading asking the visitor to confirm they are over 18, one centred four-digit year input with a thin light border and transparent ground, and a full-width gold submit button about 3.4rem tall with letterspaced uppercase text. Beneath, in small muted copy, place fictional terms and privacy links on `.example` addresses and a responsible-drinking line. An under-age year keeps the gate and shows a plain error message; an adult year fades the gate out and reveals the hero. The gate card fades in on arrival.

## §3 Navigation and menu
Above the hero, a centred logo placeholder sits in a top bar with 2rem padding. A second fixed bar, about 5rem tall, carries the logo on the left and menu, story, range, journal, join, buy, and contact links. Each text link is duplicated in a clipped roll-over stack so the label appears to roll upward on hover. Opening the menu reveals a full-width dark panel from the top with very large viewport-scaled links, grouped columns for the aged range and for mixed drinks, and small numbered entries. The panel is a navigation overlay, not a separate page. On narrow screens the centred bar hides and the fixed bar and full-height menu take over.

## §4 Hero
The hero is a black, full-viewport stage inside a taller scroll region of roughly 170vh, so the opening image can scale and settle as the visitor begins to scroll. A muted looping film placeholder fills the frame edge to edge, labelled as a stormy coastline at dusk, with a dark overlay. Centred over it: a wide logo placeholder about 28rem across, an award-style eyebrow line in letterspaced uppercase, a large display headline about a celebrated blend, and a rectangular outline button about 10rem by 4rem inviting the visitor to discover more. A small sound toggle sits in a corner; in the replica it only toggles its own label state, since no real audio ships. Nothing else competes with the film.

## §5 Elemental story chapters
After the hero, a long sticky scroll sequence tells the brand story in three numbered chapters, each pairing oversized display lines with short paragraphs and full-bleed landscape placeholder panels. Chapter one, on fire and ice, uses a headline split across lines, a gold chapter numeral, and copy about a fictional northern shore shaped by volcanic rock and glaciers. A middle passage sets three short weather lines in large type over a dark film placeholder, each line arriving separately. Chapter two, on wild nature, stacks three huge words vertically beside copy about cloud, sea wind, and a founding family in an invented year. Chapter three, on tradition, pairs a landscape-of-legends eyebrow with copy about casks resting at least eight years and a large pull-quote with a gold left rule. Interleave dashed-line and contour-line placeholder graphics that draw themselves as they enter. Keep paragraphs narrow, left-aligned, and sparse; the scale contrast between 15vw display words and 1rem body copy is the design.

## §6 Range and mixed drinks
A cream section headed as a stirring range offers two tabs: the aged range and mixed drinks. Each tab is a horizontal slider of tall cards. The aged tab lists fictional expressions — 8, 12, 18, 21, 25, and 30 years, plus a double-smoke and a rum-cask edition — each card showing a bottle placeholder, an eyebrow with its age, a large name, and a gold index numeral. The drinks tab lists seven numbered serves with invented names such as Northmere Highball, Harbour Sour, and Ember Old Fashioned, each with a glass placeholder. Square arrow buttons about 4rem across sit at the slider edge with a thin divider border and a pale hover fill. On desktop four cards show at once; the slider moves one card at a time without looping.

## §7 News, social, and footer
A journal section with a legendary-news style heading shows three article cards with image placeholders, a category eyebrow, a headline, and two lines of fictional summary, followed by a view-all outline button. Below, a stay-in-touch strip numbers three social links with roll-over labels. The footer is a black panel about 20rem tall with a centred column roughly 54rem wide: a small story eyebrow, a huge join-our-journey headline, an email sign-up row with a fictional `.example` placeholder address and a sign-up button, then a legal row with terms, privacy, responsible-drinking, and contact links, closing with a fictional registration line and copyright. The sign-up validates the address format only and shows an inline thank-you state.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Evidence |
|---|---|---|---|---|
| Page load | Age-gate card | Fades from transparent to opaque | 500ms | Script literal |
| Adult year submitted | Age-gate overlay | Fades out, then is removed; hero film starts | 500ms | Script literal |
| Hover | Primary outline button and text links | Background colour shifts to warm black | 400ms | Measured CSS |
| Hover | Slider arrow buttons | Background colour shifts to pale cream | 200ms | Measured CSS |
| Hover and scroll | Slider arrow buttons | Opacity and visibility transition with ease | 200ms | Rendered capture |
| Click | Slider arrows | Track slides one card, no loop, no rewind jump | 800ms | Script literal |
| Scroll | Hero film and logo inside the tall hero region | Scale and settle choreography | not recorded | Initial transforms only |
| Scroll into view | Chapter headlines, numerals, dashed-line graphics | Rise, fade, rotate, and draw-in reveals | not recorded | Initial transforms only |
| Click | Internal navigation links | Brief page-transition pause before navigating | 1400ms delay | Script literal |

Easing is recorded as ease for the slider-arrow transitions; it is not recorded for the scripted fades or the slider track beyond their durations, so do not invent curves there. A generic loading spinner exists in the underlying stylesheet at 800ms linear infinite, but it is a platform artifact, not a designed element: do not build it. Scroll reveals start from measured initial states — opacity 0, offsets up to 50px or a full viewport height, slight 1.02 scale, and rotated dashed strokes — but their timings were not observed, so keep them gentle and label nothing with invented milliseconds.

## Responsive
Breakpoints at 1440px, 991px, 767px, and 479px, with an extra small-screen rule near 480px. The slider shows four cards on wide screens, about three and a half below 1680px, two at tablet widths, and one and a half on small phones so the next card peeks in. The hero region shortens from about 170vh to 160vh and then 140vh as width falls; the hero logo drops from 28rem to 75% width. The gate card narrows from 23rem to 20rem. Menu links scale with viewport width and the menu becomes full-height on mobile. Display headlines wrap to fewer, larger lines; body copy stays at 1rem. Nothing may overflow horizontally at 390px wide.

## What does not exist
No prices, cart, checkout, or stock indicators. No search, filters, account, wishlist, or reviews. No cookie or consent banner. No real photography, film, audio, logos, maps, or social embeds. No blog article pages, product detail pages, or contact form beyond the footer sign-up and the age gate. No chat, pop-ups, countdowns, or sticky buy bar.

## Build
Build a single page in this order: age gate, navigation with menu overlay, hero, three story chapters with the weather interlude, tabbed range slider, journal cards, social strip, footer. Use CSS custom properties for the seven palette colours, fluid type with clamp where the specification gives viewport-scaled sizes, and intersection observers for reveals. The slider may be hand-rolled with transform translation; keep the 800ms slide and the per-breakpoint card counts. All links point to `.example` addresses or in-page anchors.

## Verify
Check that the gate blocks the page, rejects an under-age year, and dismisses for an adult year; that the menu opens and closes; that both slider tabs move one card per arrow click without looping; that hover states land in 400ms on buttons and 200ms on arrows; that only the seven listed hex colours appear; that every placeholder is labelled; that no real brand words, real domains, or non-`.example` addresses appear; and that the layout holds at 1440px, 991px, 767px, and 390px widths with no horizontal scroll.
