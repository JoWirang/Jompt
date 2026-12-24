---
title: Tomas Relling Fieldwork
sourceUrl: https://www.gsproductions.co.za/
siteType: Agency & Studio
author: tole
tags: photography, portfolio, agency, minimal, scroll
---

# Tomas Relling Fieldwork

## Role

You are a front-end developer rebuilding a single-page portfolio homepage for a fictional stills-photography agency. The page is a quiet, gallery-like index of commissioned photographic campaigns: almost no marketing copy, no hero headline, no call-to-action blocks — just a fixed navigation bar, a long vertical stream of large campaign images with small caption credits, a scroll-progress percentage, and a minimal footer. Restraint is the whole design language; every interaction is a slow, soft reveal.

## Goal

Recreate the homepage as one self-contained page that feels like walking down a white gallery corridor. A visitor should be able to:

- See a brief branded preloader with the agency name spelled out letter by letter and a loading percentage.
- Scroll smoothly through roughly thirty campaign entries, each with one large portrait-leaning image, an image count, a client name, and a photographer credit.
- Switch between a single-column List view and a denser Grid view from the navigation.
- Follow links to sibling sections (Moving Image, Culture, Information, Journal) — these are out of scope and may be inert placeholders.
- Watch a small percentage readout track scroll progress in the bottom-right corner.
- On desktop, see a custom cursor label appear over campaign images naming the client.

## Rules

- Fictional content only: the agency, every client, every photographer, and every campaign title in this specification are invented. Do not substitute real brands or real people.
- Media are labelled placeholder boxes (for example `[Placeholder image: coastal knitwear campaign, portrait 2:3]`) with a flat neutral fill and a small caption; never hotlink external imagery.
- No cookie or consent banner of any kind is part of this design; do not add one.
- No newsletter form, no pop-up, no chat widget, no social-proof logos, no pricing.
- Type is one neutral grotesque sans family in regular and medium weights only; no serif, no display face, no italics.
- Colour is near-monochrome: off-white ground, black text, two greys for secondary text. No accent colour anywhere in the interface.
- Motion is slow and eased, never bouncy. Respect `prefers-reduced-motion` by showing all content immediately with no transforms.
- All links that leave the homepage may point to `#` or to `hello@tomasrelling.example` style placeholder addresses using the `.example` suffix only.

## Replica Specification

### §1 Palette and type

Measured palette (seven values maximum, used exactly as listed):

- Ground / page background: `#fbfbfb` (warm off-white; also the preloader text colour and cursor label colour).
- Ink / primary text and preloader panels: `#000000`.
- Secondary text (credits, footer): `#979797`.
- Muted navigation state (inactive view toggle): `#686868`.
- Hairlines and image placeholder fill: `#cfcfcf`.
- Near-black for icon fills on hover: `#171717`.
- Cool grey for rare tertiary labels: `#859099`.

Type character: a clean Swiss-style grotesque sans, tight and unadorned, sentence case for credits and title case for navigation. The whole interface is set at one small size — navigation, credits, image counts, and footer all share roughly a 13–14px equivalent at desktop width, scaling fluidly with viewport width rather than stepping at breakpoints. Line-height equals font size (single-spaced, stacked lines touch). Letter-spacing is 0 except for large display moments, which tighten slightly (about −0.03em). The only larger type is the preloader wordmark (about 1.4× the base size) and its percentage readout (about 0.8×). There are no headings in the conventional sense; hierarchy comes from position, grey versus black, and whitespace alone.

Layout system: an 8-column grid with narrow gutters (about 4 units) inside generous side padding. Campaign images occupy the middle columns (roughly columns 3–6 of 8 on desktop), leaving wide empty margins left and right — the emptiness is deliberate and must be preserved. Vertical rhythm is very loose: each campaign entry is tall (roughly three-quarters of the viewport height on desktop) with a large gap before the next.

### §2 Preloader

On first load, a full-screen overlay covers the page: two black panels, each slightly wider than half the screen, meeting at the centre. Centred on it, the agency name "Tomas Relling Fieldwork" appears in off-white, built letter by letter — each letter starts translated down 100% inside a clipped mask and rises into place in sequence. Below or beside the name, a right-aligned percentage counter ticks from 0% to 100% as assets load. When loading completes, the name exits and the two black panels retract (clip-path) to reveal the page beneath, which is already laid out. The preloader must never block content for more than a few seconds; if assets are instant, it may flash briefly and leave. Duration of the panel exit was not reliably recorded — keep it under about a second and ease it smoothly; do not invent a precise figure in code comments.

### §3 Fixed navigation

A fixed bar spans the top of the viewport, transparent, with `mix-blend-mode: difference` and white text so it inverts automatically over dark images. It contains three zones on the 8-column grid:

1. **Wordmark (left).** "Tomas Relling Fieldwork" set as initials with expanding text: the resting state shows the full name, but the letters after each initial (T, R, F) live in collapsible spans. On hover of the logo, the expansion behaviour changes (the inner spans' margin releases), giving a subtle widening/settling effect. Implement as inline letter spans with clipped overflow; the exact expansion timing is not recorded, so use a gentle width/margin transition and keep it understated.
2. **View toggle (centre-left, around column 3).** Two text buttons, "List" and "Grid". The active one is full-strength; the inactive one is muted grey (`#686868`). List is active by default on the homepage.
3. **Section links (right).** Five links in a row: "Stills" (active), "Moving Image", "Culture", "Information", "Journal". Inactive links are dimmed relative to the active one.

Every navigation item uses the rolling-label hover: the label is duplicated in a clipped one-line mask, and on hover (fine pointers only) the pair translates up by 100% so the duplicate rolls into view, then settles. Navigation items also fade/slide in on load with staggered delays (measured inline delays step from about 150ms for the first item to 750ms for the last link, in roughly 150ms increments).

On narrow screens the desktop link row is replaced by two controls: a "Clients" button on the left-centre and a "Menu" button at the right edge. Tapping either opens a full-screen modal panel that reveals with a clip-path wipe (measured at 850ms with a strong ease-in-out curve on mobile). The modal content itself is out of scope beyond a simple stacked list of the same five section links plus the List/Grid toggle.

### §4 Campaign stream (List view)

The body of the page is a single vertical stream of about thirty campaign entries on the off-white ground, starting below a top padding roughly equal to the navigation height plus breathing room, and ending with modest bottom padding. Each entry is one large clickable card:

- **Image.** One portrait-leaning photograph (placeholder box) in the middle columns, tall — up to about 658 units high in the reference's fluid scale, roughly 70–80% of viewport height on desktop — with `object-fit: cover` behaviour and clipped overflow. The image has a subtle parallax: as the card scrolls through the viewport, the inner image translates vertically a small amount against the scroll direction (`will-change: transform`). Keep the parallax amplitude small (a few percent of image height); its exact range was not recorded.
- **Caption block.** Absolutely positioned over the card's full height, with the text block sticky at mid-viewport: as you scroll, the caption ("9 Images", client name, photographer credit) sticks around the vertical centre while its image passes, then releases. Lines are stacked single-spaced at the base text size: first line the image count in grey (for example "9 Images"), then the client name in black, then the photographer line in grey prefixed with the word "Photographer". The caption sits in the left margin area beside the image on desktop, not under it.
- **Entrance.** When a card enters the viewport, its image reveals with a clip-path wipe: it starts clipped to `inset(20% 0 20% 0)` (top and bottom bands hidden) and opens to full frame over 1250ms with `cubic-bezier(0.165, 0.84, 0.44, 1)`, after a 150ms delay. Simultaneously the caption lines rise 20 units and fade from transparent over 1000ms (`cubic-bezier(0.2, 0.6, 0.1, 1)` for the transform, linear for opacity). These two measured behaviours are the signature motion of the page — implement them faithfully.
- **Loading shimmer.** Before an image loads, its frame shows a soft glassy shimmer: a light gradient sweeping across while rotating by at most 1 degree, looping every 3000ms ease-in-out. Once loaded, the shimmer is removed entirely. With placeholder boxes, simulate this briefly or omit it; never leave it running over finished content.

Example fictional entries (invent the rest in the same pattern; vary counts between 1 and 10 images):

1. 9 Images — Client: Northwind Knitwear — Photographer: Lena Hart
2. 9 Images — Client: Alto Outdoor Supply — Photographer: Marcus Vale
3. 6 Images — Client: Meridian Bank — Photographer: Sofia Lindqvist
4. 7 Images — Client: Fern & Co. — Photographer: Theo Marchetti
5. 7 Images — Client: Harbourline Insurance — Photographer: Priya Nair
6. 9 Images — Client: Braunfeld Homeware — Photographer: Jonas Keller
7. 9 Images — Client: Peacock Retail Group — Photographer: Ana Ruiz
8. 7 Images — Client: CRXSS Athletics — Photographer: Ryan Okafor
9. 2 Images — Client: Shellbrook Energy — Photographer: George Lind
10. 6 Images — Client: Paybridge Financial — Photographer: Sam Whitaker
11. 5 Images — Client: Joule Clothing — Photographer: Adam Fenn
12. 4 Images — Client: Kalita Resortwear — Photographer: Theo Marchetti

### §5 Grid view

Clicking "Grid" in the navigation swaps the stream for a denser multi-column grid of the same campaigns: smaller thumbnails, several per row, captions reduced or hidden until hover. Clicking "List" returns to the tall single column. The view swap is animated with a blur-and-fade crossfade measured in the page script: the outgoing view fades to transparent while blurring to 10px (about 500–750ms), the incoming view starts blurred at 10px and transparent, then sharpens to full opacity, with the container fading in over 300ms. Scroll position resets to the top on swap. The exact grid column count was not recorded; use four columns on desktop, two on mobile, keeping the same off-white ground and caption style.

### §6 Scroll progress readout

Fixed at the bottom-right corner, a small percentage label (base text size) shows overall page scroll progress from 0% to 100%, updating continuously as the visitor scrolls. It sits in a tall, narrow, pointer-transparent zone (about half the viewport height) with the number anchored low. It uses difference blending like the navigation so it stays legible over images. No bar, no ring — the number alone.

### §7 Custom cursor

On desktop with a fine pointer, hovering a campaign card replaces the native cursor presentation with a small floating label naming the client (capitalised, off-white text, no-wrap, pointer-transparent), following the pointer with a very short, snappy transition (measured transform transitions of about 35ms with `cubic-bezier(0.76, 0, 0.24, 1)` as it tracks and changes state, plus a 600ms clip-path transition when the label expands/collapses between cards). Leaving the card collapses the label. On touch devices there is no custom cursor. Keep the native cursor visible as a fallback if the label fails to initialise.

### §8 Footer

At the very bottom, after the last campaign, a single-row footer on the same 8-column grid with difference blending: left, a grey copyright line "© 2026 Tomas Relling Fieldwork"; right, four small grey rolling-label links — "Privacy Policy", "Cookie Policy", "Data Disclaimer", and "Site by Studio Fern" (fictional credit). Footer items fade in on load over 1000ms linear with staggered delays measured from about 1250ms to 1470ms in roughly 40ms steps. There is no footer navigation beyond these links, no address block, and no social icons.

### §8A Motion Table

Only measured values are listed; anything not observed is omitted rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Card enters viewport | Campaign image | Clip-path reveal from `inset(20% 0 20% 0)` to full frame, 150ms delay | 1250ms | cubic-bezier(0.165, 0.84, 0.44, 1) |
| Card enters viewport | Caption lines (count, client, photographer) | Rise 20 units + fade in | 1000ms | cubic-bezier(0.2, 0.6, 0.1, 1) transform, linear opacity |
| Page load | Footer items | Fade in, staggered delays 1250–1470ms | 1000ms | linear |
| Page load | Navigation items | Fade/slide in, staggered delays 150–750ms | not recorded | not recorded |
| Hover (fine pointer) | Nav/footer rolling labels | Label pair translates up 100% inside clipped mask | not recorded | not recorded |
| Hover (fine pointer) | Solid underline links | Underline redraws: shrinks to 0 anchored right, regrows from left | 700ms | ease-out |
| Image loading | Image frame | Glassy shimmer sweep, rotate 0°→1°→0°, infinite loop | 3000ms | ease-in-out |
| Pointer moves over card | Custom cursor label | Tracks pointer / changes hover state | 35ms | cubic-bezier(0.76, 0, 0.24, 1) |
| Pointer enters/leaves card | Custom cursor label | Clip-path expand/collapse | 600ms | not recorded |
| View toggle click | Outgoing view | Fade out + blur to 10px | 500–750ms | script-defined curves |
| View toggle click | Incoming view container | Fade in | 300ms | script-defined curve |
| Menu/Clients tap (mobile) | Modal panel | Clip-path wipe reveal | 850ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Scroll | Campaign image inner | Vertical parallax against scroll | continuous | scroll-linked |
| Scroll | Progress percentage | Number updates 0%→100% | continuous | scroll-linked |

Smooth scrolling: the page uses an eased smooth-scroll layer (inertia-based, script-driven) so wheel scrolling glides rather than stepping; anchor jumps and the view-toggle reset are immediate. Reproduce with a lightweight smooth-scroll implementation or native scrolling with `scroll-behavior` left default — do not add scroll-jacking, pinning of whole sections, or horizontal scroll. The caption stickiness in §4 is ordinary sticky positioning, not a pinned timeline.

### Responsive

Evidence was gathered at a desktop viewport (1440×900) and a mobile viewport (390×844); both showed the same content and the same signature reveals, so the behaviours above are verified at both sizes. Known adaptations: at or below about 481px wide, campaign images widen to nearly the full screen width (about 94vw versus about 32vw on desktop), the desktop link row is replaced by "Clients" and "Menu" buttons opening the modal, the custom cursor disappears, and the page is proportionally taller. Intermediate widths (tablet, small laptop) were not directly observed; interpolate sensibly — keep images in the middle columns until roughly 768px, then widen them, and collapse the navigation links to the Menu pattern below roughly 769px. Type scales fluidly with viewport width at all sizes; do not introduce stepped font-size breakpoints. The List/Grid toggle remains available on mobile inside the modal.

## What does not exist

- No hero headline, subheading, or introductory paragraph anywhere on the homepage.
- No call-to-action buttons, enquiry form, or contact section (contact lives on a sibling page, out of scope).
- No about text, services list, client logo wall, testimonials, awards, or statistics.
- No search, filtering, sorting, or category tabs beyond the List/Grid toggle.
- No video on the homepage, despite a sibling section for moving image.
- No cookie/consent banner, newsletter pop-up, chat widget, or social icons.
- No dark mode; the off-white ground is constant, with difference blending handling contrast.
- No pagination or "load more" — all campaigns are in one continuous scroll.

## Build

Build a single static page (HTML, CSS, and vanilla JavaScript; a small framework is acceptable but not required). Structure: preloader overlay, fixed navigation, main stream of campaign cards, scroll-progress readout, custom cursor element, footer, and a hidden mobile modal. Use IntersectionObserver (or an equivalent scroll trigger) for the clip-path image reveals and caption rises, firing once per card. Implement the List/Grid swap with the blur crossfade and scroll reset. Use placeholder boxes with the `#cfcfcf` fill and a small centred label for every campaign image, preserving portrait aspect ratios. Keep the whole page dependency-light; if a smooth-scroll library is used, it must degrade to native scrolling on touch and with reduced motion. Contact placeholder: `hello@tomasrelling.example`.

## Verify

- Preloader shows the name letter by letter with a percentage, then clears to reveal the stream without a layout jump.
- Navigation is fixed, inverts over dark placeholder areas (difference blending), and every label rolls on hover with a fine pointer.
- List view: about thirty tall cards, images in the middle columns with wide empty margins, sticky captions at mid-viewport, clip-path reveal at 1250ms and caption rise at 1000ms on entry.
- Grid toggle crossfades with blur, resets scroll to top, and List restores the stream; active toggle state is black, inactive is `#686868`.
- Scroll percentage in the bottom-right tracks 0% to 100% across the full page.
- Custom cursor label names the hovered client on desktop and is absent on touch.
- Footer shows the copyright line and four grey links, fading in with stagger on load.
- At 390px wide: images near full width, "Clients"/"Menu" buttons present, modal wipes in at 850ms, no horizontal overflow.
- With `prefers-reduced-motion`, all content is visible immediately with no transforms, blur, or shimmer.
- No consent banner, pop-up, form, or external imagery appears anywhere.
