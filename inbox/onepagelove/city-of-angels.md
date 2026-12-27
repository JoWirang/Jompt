---
title: Harbour of Small Hours — A Book About Coastal Style
sourceUrl: https://cityxofxangels.com
siteType: Editorial & Magazine
author: tole
tags: book, portrait-photography, scroll-story, oversized-type, menu-overlay
---

# Harbour of Small Hours — A Book About Coastal Style

## Role

You are a front-end developer building a single-page promotional site for a photography book. Reproduce the layout, colour, typography character, scroll choreography and menu behaviour specified below as closely as possible, using only fictional names, copy and labelled placeholder boxes for all photography.

## Goal

Present one bold portrait book through a sticky, scroll-driven stage: a tall central portrait stack stays pinned while the visitor scrolls through seven screen-heights, the portrait cross-fades between chapters, and a description followed by six press quotes appears in alternating side positions. A full-screen menu offers buying, press and tour information.

## Rules

- Fictional brand, author, press names, venues and copy only; every photograph is a labelled placeholder box, never a real image.
- All links point to `.example` addresses and the only email is `hello@harbour-small-hours.example`.
- No cookie banner, consent dialog, newsletter popup, cart, checkout, search, account or comment system.
- Keep the page to one route; menu sub-panels replace the menu content in place rather than navigating.
- Motion must follow the timings in §8A; do not add parallax, marquees or hover effects that are not specified.

# Replica Specification

## §1 Palette and type

Measured palette, four colours only: near-black text `#000`, vivid sky blue `#06aeef` for the huge title, menu background, quote marks, strong words and selection, pale ice blue `#e4f8fd` for the page background and inverted text on blue, and white `#fff` reserved for plain dialog surfaces if any. Text selection inverts to pale ice on sky blue. Focus outlines are a 1px dashed sky-blue line.

Type is a heavy grotesque sans in the character of a bold neo-grotesque: weights 700 to 900, tight line-height around 0.95, uppercase for links, labels and display type. A semibold grotesque monospace is used only for small uppercase subtitles. Base size is 20px. The huge title scales with viewport width, roughly 20vw on small screens and 10vw on desktop, capped near 10rem, weight 800, line-height 1 (0.825 on mobile). Medium body text is bold, about 0.8–1.2rem depending on viewport, line-height 1.05. Small caps labels are bold uppercase at 0.65rem mobile and 0.8rem desktop.

Layout uses a centred container up to 1800px, side margins 16px on mobile and clamp(16px, 4vw, 40px) on desktop, an 8-column grid on mobile and 16 columns from 768px, gaps 8px and 16px respectively.

## §2 Fixed header

A fixed header spans the top in three columns (1fr 2fr 1fr), above everything, with pointer events only on its controls. Left: a small uppercase “Back” text button, initially invisible and non-interactive, padding about 12px by 24px (32px sides on desktop); it appears only while a menu sub-panel is open and its hover colour is pale ice. Centre: the fictional author name “Mara Ellison” in bold, centred; it slides up 32px and hides while the menu is open. Right: a two-bar menu button, bars 24px wide and 3px tall with a 4px gap; on hover the bars separate by 1px each, and in the active state they cross into an X (first bar down 3px rotating 45deg, second up 4px rotating -45deg).

## §3 Full-screen menu

The menu is a fixed full-viewport sky-blue overlay, initially transparent and inert, content centred as a column. At its centre sits a small four-point star mark in a 100px-perspective wrapper, then three enormous uppercase links stacked with tight 0.95 line-height: “Buy now”, “Press” and “Tour”, each clipped in an overflow-hidden row. Below, with automatic vertical margins, a sub-link block: the author name at 1.1rem, then a centred row of small bold links “Website”, “Instagram” and “Contact” separated by 16px, hovering to pale ice. A small uppercase credit line sits bottom-left (bottom 16px mobile, 32px desktop): “Website by” plus a fictional studio name, both `.example` links.

“Press” and “Tour” swap the menu centre for a sub-panel in place: a star mark, the huge heading “Press” or “Tour”, and a centred list. Tour lists five fictional dates and venues, for example “May 17 – Harbour Book Fair”, “May 22 – North Pier Launch”, “May 29 – East Gallery Launch”, “June 12 – West Arcade Launch” and “November – South Market Signing”. Press lists one award line, “2026 Lantern Award for Best Lifestyle Book”. The header “Back” button returns to the main menu list; Escape closes the menu; opening the menu marks the rest of the page inert and locks the toggle's expanded state.

## §4 Sticky scroll stage

The main stage is seven viewport-heights tall. Inside, one full-height panel is sticky at the top, so scrolling advances chapters without the stage itself moving. On desktop the panel is three columns (1fr auto 1fr); on mobile it is two rows, portrait above and text below, with top padding around clamp(64px, 16vw, 80px) and 48px at the bottom. A small four-point star is fixed at the bottom-right corner, 16px from each edge, width clamp(32px, 10vw, 56px) on mobile and up to 72px on desktop, rotating around its vertical axis in proportion to overall scroll progress (two full turns across the page).

## §5 Huge title and portrait stack

Centred over the stage, the three-word title “Harbour / Of / Small Hours” — set as three stacked lines, the third aligned to the end — in sky blue, uppercase, non-selectable, each word clipped in an overflow-hidden row with 300px perspective (500px on desktop), maximum width 680px on mobile and unconstrained on desktop with top padding clamp(88px, 8vw, 160px).

Behind and beneath the title sits the portrait stack: aspect ratio 520/784, 80% width on mobile and full column width on desktop, overflow hidden, holding six stacked placeholder boxes labelled “Cover portrait placeholder”, “Portrait placeholder 1” through “Portrait placeholder 5”. Only one is visible at a time; the visible one is fully opaque, the rest transparent, and they cross-fade as the scroll chapter changes. Placeholders are non-interactive and non-selectable, filling the frame edge to edge.

## §6 Description and press quotes

Seven text blocks share the stage, one per chapter, only one visible at a time. Chapter one is the description, bold, positioned bottom-left on desktop: “Harbour of Small Hours is a bold 160-page portrait of coastal street style, captured through the lens of photographer and stylist Mara Ellison. Featuring over 120 subjects, the book spotlights the people shaping the harbour towns' cultural identity, far from postcard stereotypes.” Key phrases are emphasised in sky blue.

Chapters two to seven are press quotes in medium bold text, each opening with an oversized sky-blue quotation mark and closing with an underlined source link that hovers to sky blue. Invent six short fictional quotes attributed to fictional outlets such as “The Morning Review”, “Pier Magazine”, “Northlight Journal”, “The Style Ledger”, “Harbour Gazette” and “Weekend Culture”. Their desktop positions alternate: middle-right, middle-left, bottom-right, bottom-left, middle-right, middle-left. Side blocks are 85% wide, between 200px and 600px, left-aligned on desktop and centred on mobile. Hidden blocks are transparent and shifted down 10%; the visible block is opaque at rest.

## §7 Footer behaviour

There is no conventional footer. The page ends after the seventh chapter; the fixed star, header and menu remain the only persistent chrome. Near the very end of scrolling the huge title performs one final flip out and back in (see §8A).

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, 800ms delay | Title word spans | Rise from 100% below their clipped rows to rest, staggered 200ms per word; opacity snaps in over 1ms | 2000ms | out-quart |
| Page load, with title | Title words | Rotate on X axis from -45deg to 0, staggered 200ms | 2000ms | out-quart |
| Page load | Portrait stack | Clip-path wipe from inset(100% 0 0 0) to inset(0% 0 0 0) | 2000ms | in-out-quart |
| Page load, with stack | Portrait placeholders | Scale from 1.5 to 1 | 2000ms | in-out-quart |
| Page load, 1000ms delay | Description inner | Rise from 25% below with opacity 0 to 1 | 2000ms | out-quart |
| Scroll chapter change | Portrait placeholders | Opacity cross-fade, incoming to 1, outgoing to 0 | 500ms | cubic-bezier(.165,.84,.44,1) |
| Scroll chapter change | Description / quote block | Opacity 0 to 1 and translateY(10%) to 0 | 750ms | cubic-bezier(.76,0,.24,1) |
| Scroll progress | Fixed star | rotateY from 0 to 720deg proportional to progress | not recorded (scroll-linked) | linear with scroll |
| Scroll reaches 90% | Title words | Flip out (spans to -100%, rotateX to 45deg) then back in from 100% / -45deg, stagger 120ms, starting at 200ms | 800ms | out-quart |
| Menu open click | Menu overlay | Slide from translateY(100%) to 0; opacity 0 to 1 over the first 400ms | 1300ms | in-out-cubic |
| Menu open, 700ms delay | Menu links | Rise from 100% below clipped rows, staggered 75ms | 1200ms | out-quart |
| Menu close click / Escape | Menu overlay | Slide from 0 to translateY(100%) | 1300ms | in-out-quart |
| Menu open | Star in menu | rotateY 0 to 360deg, holding at the end of each cycle, infinite | 3000ms | linear |
| Menu state change | Header author name | translateY(0) to -32px and back | 750ms | cubic-bezier(.76,0,.24,1) |
| Sub-panel change | Back button | Opacity and colour fade in/out | 300ms | cubic-bezier(.165,.84,.44,1) |
| Hover / active | Menu bars | Separate 1px on hover; cross into X when active | 300ms | ease |
| Hover | Menu huge links | Label rolls up -100% while a pale-ice duplicate rolls in from 100% | 600ms | cubic-bezier(.76,0,.24,1), hover-in cubic-bezier(.165,.84,.44,1) |
| Hover | Underlined text links | Underline background-size grows 0% to 100% width, 1px thick | 500ms | cubic-bezier(.165,.84,.44,1) |
| Hover | Quote source link | Colour to sky blue | 200ms | ease-out |

CDP-measured confirmation (desktop 1440x900 and mobile 390x844, identical timings on both):

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll chapter change | Portrait placeholders | Opacity cross-fade (13 recorded starts per viewport) | 500ms | cubic-bezier(0.165,0.84,0.44,1) |
| Scroll chapter change | Description / quote blocks | Transform and opacity together (750ms each property) | 750ms | cubic-bezier(0.76,0,0.24,1) |
| Hover / active | Menu bars (span pair) | Transform, both bars together | 300ms | ease |
| Menu open | Header author name | Transform hide | 750ms | cubic-bezier(0.76,0,0.24,1) |
| Menu open | Star in menu | rotate-y, infinite iterations | 3000ms | linear |

Eight near-instant re-triggers of about 2.09ms on the description/quote transform and opacity were also recorded per viewport during rapid scroll reversal; treat them as snaps, not a separate designed duration. Animations not observed in the CDP capture keep the durations above from terminal inspection; anything else is not recorded.

Smooth scrolling is eased rather than native-stepped; its exact smoothing value is not recorded. Any animation not listed above is not recorded and must not be invented.

## Responsive

One breakpoint at 768px. Below it: 8-column grid, 16px margins, title at 20vw with 0.825 line-height, portrait stack at 80% width, text centred in the lower row, star up to 56px, credit line stretched across the bottom. At or above it: 16-column grid, margins clamp(16px, 4vw, 40px), three-column stage with alternating left/right text positions, title at 10vw, star up to 72px, credit anchored bottom-left. On short screens (height 600px or less) the huge title scales by height instead, around 12vh. The stage height uses dynamic viewport height where supported.

## What does not exist

No shop grid, product page, price, cart or checkout on this page; buying is a single outbound `.example` link. No gallery index, search, filters, blog, newsletter form, cookie banner, social feed, video, audio, map, or multi-page navigation. No footer columns. Nothing beyond the header, menu, sticky stage, quotes and star.

## Build

Build one static page with semantic header, nav overlay and main stage. Implement the seven-chapter scroll logic by dividing scroll progress into seven equal chapters: chapter index selects the visible portrait (cycling through six) and the visible text block (description first, then quotes). Drive the star rotation and the 90% title flip from the same progress value. Use CSS transitions for cross-fades and a small animation helper or WAAPI for the load, menu and flip sequences at the exact durations above. Respect reduced-motion preferences by showing final states immediately. All imagery is labelled placeholder boxes with the pale ice background and a dashed sky-blue outline.

## Verify

Check at 1440x900 and 390x844: title, portrait stack and first text block match the stage composition; scrolling advances all seven chapters with portrait cross-fades and alternating quote positions; the star rotates with progress and the title flips once near the end; the menu opens, swaps to Press and Tour sub-panels, returns via Back, and closes with the toggle and Escape; hover rolls on menu links and underline growth work; no real names, brands, images or non-`.example` links appear anywhere.
