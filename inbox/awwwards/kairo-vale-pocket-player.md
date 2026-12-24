---
title: Kairo Vale — Pocket Player Universe
sourceUrl: https://damso.com/
siteType: Music, Film & Entertainment
author: tole
tags: music, click-wheel, monochrome, merch, playful
---

# Kairo Vale — Pocket Player Universe

## Role

You are a senior front-end engineer and interaction designer building a single-screen artist homepage for a fictional recording artist, "Kairo Vale". Every name, product, price, date, and sentence in this specification is invented for the build; do not substitute any real artist, album, brand, or slogan. The whole site is one fixed viewport — no scrolling page, no footer — organised around a nostalgic pocket music player: a circular click wheel pinned to the bottom centre of the screen is the primary navigation, and a small deck of square product and album cards sits in the middle of an otherwise empty white stage.

## Goal

Recreate the feeling of a toy-like, monochrome artist universe. A slim fixed header carries a wordmark on the left and the name of the currently selected item on the right. The centre of the screen holds a stack of eight square cards (seven merchandise pieces and one album) on pure white cards, one visible at a time, switched by spinning or tapping the click wheel below. Above the wheel, a small dark pill menu offers Store, World, and Live links plus a cart button with a count badge. A muted looping video layer can fade in behind the active card. Everything is grey-on-white, set in a neutral grotesque, with tiny uppercase labels; the playfulness comes entirely from the wheel, the arrows, a blinking battery glyph, and measured motion.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise; no external images, fonts, or libraries are required.
- All media are labelled placeholder boxes: a bordered rectangle with a centred caption such as "Placeholder — album cover, square crop". Never hotlink photography or video.
- Links use fictional destinations on the `.example` domain (for example `https://kairovale.example/store`) and email uses `hello@kairovale.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Use a neutral grotesque sans stack; do not embed proprietary font files and do not name a commercial typeface.
- The page must not scroll: the stage is exactly one viewport tall on desktop and mobile, in portrait. Small landscape phones get the battery screen described in §7 instead of the stage.
- Accessibility: the wheel is operable by keyboard (left/right arrows change card, Enter opens the active item, Escape closes the menu), focus rings are visible in near-black, `prefers-reduced-motion` removes blinking, marquee, and card travel (cards simply swap), and every control is a real button or link with an accessible label.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Paper white: `#FFFFFF` — page background, card background, light text on dark pills.
- Ink: `#212121` — dark pill menu background, primary text, cart badge ground at its darkest step.
- Warm charcoal: `#3E3D3C` — secondary dark surfaces and pressed states.
- Mid grey: `#828282` — header text, muted labels, cart badge background.
- Silver: `#C6C6C6` — close glyphs and quiet icon fills.
- Pale grey: `#D0D0D0` — wheel arrows at rest, hairlines, disabled fills.
- Mist: `#EDEDED` — cart icon fill, soft panel washes, placeholder grounds.

Derived usage: hairlines are ink at 10–15% opacity on white; muted text is mid grey; hover fills jump straight to paper white or ink rather than introducing new hues. No other hex values may appear.

Type character:

- One neutral grotesque sans for everything, regular/medium/bold weights only, tight and unadorned — closer to a device UI than to editorial display type.
- Header and menu labels: 10–12px, bold, uppercase, letter-spacing slightly open, line-height 1. The whole interface speaks in these small caps labels; there is no large headline anywhere on the homepage.
- Item names in the header: same 12px bold uppercase treatment, right-aligned, truncating gracefully on narrow screens.
- Prices and counts: 10–11px medium, tabular numerals, never larger than the labels around them.
- No serif, no script, no display face. If a word needs emphasis, it gets weight or position, not size.

Layout system: a fixed full-viewport stage. Header pinned to the top with 10px page padding; wheel assembly pinned to the bottom centre with roughly 24px bottom margin; the card deck centred in the remaining space. Nothing flows, nothing scrolls; every element is positioned against the viewport, and the composition must hold together from a wide desktop down to a 390px phone.

## §2 Fixed header

A fixed header spans the top of the viewport with 10px outer padding. Inside, a 44px-tall bar with softly rounded corners (about 8px radius), horizontal padding 10px on mobile and 20px from medium screens up, bold 12px uppercase text in mid grey. Left: the artist wordmark as a compact logo placeholder (a wide, short labelled box, roughly 69×30px, image height filling the bar) linking home. Right: the name of the currently selected deck item — for example "VELVET STATIC TOUR TEE — WHITE" — in the same label style, updating whenever the wheel changes the active card. The header starts hidden during the intro and fades/slides in once the stage is ready (timing in §8A); it never gains a background or shadow on scroll, because there is no scroll.

## §3 The card deck (centre stage)

The centre of the stage holds a deck of eight square cards, stacked in the same position, each a white, overflow-clipped square with a small corner radius (about 4px, scaling with the card). On desktop each card is roughly 16vw wide (about 224px at a 1440px viewport); on mobile roughly 75vw (about 322px at 390px, capped by height so the wheel still fits). Only the active card is fully visible and interactive; the rest wait behind it.

The eight fictional items, in deck order:

1. "Velvet Static Tour Tee — White" — placeholder photo, garment on white.
2. "Velvet Static Sleeveless Tee — White" — placeholder photo, garment on white.
3. "Velvet Static Tour Tee — Black" — placeholder photo, garment on white.
4. "Velvet Static Hoodie" — placeholder photo, garment on white.
5. "Velvet Static Jacket" — placeholder photo, garment on white.
6. "Velvet Static Cap" — placeholder photo, cap on white.
7. "Washed Black Cap" — placeholder photo, cap on white.
8. "Velvet Static" (the album) — placeholder square cover art.

Each card is one large button ("Open details for …") with a pointer cursor; the image fills the card edge to edge (`object-cover`). Prices are not shown on the homepage deck — the card is pure image, and the item name lives only in the header. Clicking the active card opens a detail state (see §6); clicking is never required to browse, because the wheel does the browsing. Card changes travel with a long, soft expo easing (JS-measured durations in §8A): the outgoing card slides/scales away while the incoming card settles into centre, like flicking through a pocket player's cover flow, but flatter and quieter.

## §4 Click wheel navigation

Pinned bottom-centre is the signature control: a circular click wheel, about 180px across on desktop and proportionally smaller on mobile, with generous bottom margin (about 24px) and `user-select: none`. Anatomy, outside in:

- A full-circle grab surface (`cursor: grab`, touch-action none) that reads circular drag/spin gestures: rotating clockwise advances the deck, counter-clockwise goes back, with one card step per detent of rotation.
- Left and right double-chevron "previous / next track" arrows at the wheel's horizontal extremes, about 30px, filled pale grey at rest and paper white on hover; each arrow has a ghost copy offset off-canvas so the chevrons can roll through on press. The arrow row fades as a group (800ms expo-out, §8A).
- A "menu" label centred at the top of the wheel, small lowercase grotesque with 12px side padding, which swaps to a close (×) glyph when the menu pill is open; the × is silver at rest, white on hover, rotated into place.
- A centre button (the wheel's hub), initially invisible, holding a close glyph that slides in from above when a detail state is open; pressing it returns to the deck.
- A playful finger-cursor hint image (about 50px, 50% opacity) that appears near the top of the wheel on first load, suggesting the spin gesture, then dismisses after the first interaction.

The wheel sits above the stage (high z-index) but below the header. Its ground is a very light grey disc so it reads as a physical object on the white stage; keep it flat — no gradients, no drop shadow beyond a whisper of ink at low opacity.

## §5 Menu pill, links, and cart

Directly above the wheel floats a small dark pill: ink background, rounded corners (about 8px), 44px tall, horizontal padding 16px, items separated by about 20px. It contains three uppercase text links — Store, World, Live — and a cart button. The pill starts tucked down behind the wheel (translated down so only its top edge peeks) and rises into place when the wheel's menu label is pressed; pressing again, or the ×, tucks it away. Link labels are 10px bold uppercase with 10px/7px padding, rounded 2px, transitioning colour and background over 300ms after a 100ms delay (CDP-measured, §8A); hover inverts them to white text on ink or ink text on white. The cart button is a simple cart glyph in mist grey with a small circular count badge (about 18px, mid-grey ground, white 10px medium numeral) overlapping its top-right corner, starting at "0". Store leads to the shop, World to an exploratory artist-world page, Live to tour dates — all fictional `.example` destinations in this build.

## §6 Detail state and video layer

Opening a card (click, tap, or Enter on the hub) switches the stage into a detail state: the card scales up toward the centre, the header item name stays, the hub close glyph slides in, and a muted, looping, inline video layer fades in behind/inside the active card area. The video layer starts at opacity 0 and its overlay veil transitions opacity over 100ms with a quart-in curve (CDP-measured, §8A) — a fast, decisive fade rather than a slow dissolve. The video itself is a labelled placeholder box in this build ("Placeholder — looping tour film, muted"), `object-cover`, filling its frame. Closing via the hub returns to the deck and fades the video out. No sound ever autoplays; there is no visible play/pause chrome on the homepage.

## §7 Landscape battery screen

On small screens in landscape orientation, the entire stage is replaced by a plain white screen with a single centred battery outline glyph (about 30px wide): a stroked battery rectangle with a terminal nub and one charge line inside. The charge line blinks — opacity toggling on a 1000ms step-start infinite loop (measured keyframes, §8A). Nothing else is shown: no text, no button. It is a joke about a dead pocket player, and it must appear only under the small-landscape condition, never on desktop or portrait phones.

## §8A Motion Table

Evidence priority: rendered capture first, then measured CSS, then script literals. Unobserved motion is marked "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Detail open/close | Video overlay veil | Opacity fade | 100ms | cubic-bezier(0.52, 0, 0.74, 0) | Rendered capture, desktop + mobile |
| Hover/focus | Menu pill links | Colour + background swap, 100ms delay | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop + mobile |
| Menu open/close | Arrow row on wheel | Group opacity fade | 800ms | cubic-bezier(0.16, 1.08, 0.38, 0.98) | Measured CSS |
| Hover | Wheel arrows, close glyphs | Fill pale grey/silver → white | 300ms | cubic-bezier(0.26, 1.04, 0.54, 1) | Measured CSS |
| State change | Generic colour/opacity/transform utilities | Colour, opacity, transform transitions at 100/200/300/500/700/800/1000ms steps, 75ms stagger delay available | 100–1000ms | expo/quart/quint/circ family below | Measured CSS |
| Load | Stage elements | Fade-in (opacity 0 → 1) | 500ms | ease-in | Measured CSS keyframes |
| Load | Cards/panels | Fade-in-scale (opacity 0, scale 0.95 → 1) | not recorded | not recorded | Measured CSS keyframes |
| Idle | Battery charge line (landscape screen) | Blink, opacity 1 → 0 at 50% | 1000ms, infinite | step-start | Measured CSS keyframes |
| Idle | Any marquee strip if added | Translate 0 → -100% loop | 10000ms, infinite | linear | Measured CSS keyframes |
| Wheel spin / card change | Deck cards | Long slide/settle between cards | 950–1700ms range in script literals (1s, 1.5s, 1.7s common) | expo.inOut / expo.out | Script literals |
| Intro sequence | Header, wheel, deck entrance | Staged reveal (header and wheel start hidden) | not recorded | expo family | Observed initial states; timing not recorded |
| First load | Finger-cursor hint | Appears, dismisses on first interaction | not recorded | not recorded | Observed element; timing not recorded |
| Scroll | — | No page scroll exists; smooth-scroll library present but stage is fixed | — | — | Observed |

Easing family measured in CSS, reuse these curves rather than inventing new ones: expo-out cubic-bezier(0.16, 1.08, 0.38, 0.98); quart-out cubic-bezier(0.26, 1.04, 0.54, 1); quint-out cubic-bezier(0.22, 1.1, 0.48, 1); circ-out cubic-bezier(0, 0.56, 0.46, 1); quart-in cubic-bezier(0.52, 0, 0.74, 0); quart-in-out cubic-bezier(0.77, 0, 0.175, 1); expo-in-out cubic-bezier(0.9, 0, 0.1, 1); cubic-in-out cubic-bezier(0.66, 0, 0.34, 1). The slight overshoot above 1.0 in the "out" curves is intentional — controls settle with a tiny spring, like a physical wheel detent.

## Responsive

- Desktop (1440×900 reference): header bar full width with 20px inner padding; deck card about 16vw square centred; wheel about 180px, bottom-centre; menu pill above the wheel; item name right-aligned in the header. Verified in rendered capture at this size.
- Mobile portrait (390×844 reference): same fixed composition, compressed. Card about 75vw square; header inner padding 10px; wheel smaller but still bottom-centre with arrows at its extremes; menu pill and cart remain reachable by thumb. Verified in rendered capture at this size.
- Breakpoints measured in CSS: 900px (card sizing switches between 75vw and 16vw), 48rem and 64rem (header padding and label steps), hover-capable and fine-pointer media queries gate hover-only fills so touch devices never get stuck hover states.
- Small landscape: stage replaced by the blinking battery screen (§7).
- Honest limits: intermediate widths (tablet portrait, short desktop windows) were not separately captured; interpolate card size between the two measured regimes and keep the wheel clear of the card. Very short viewports must shrink the card before shrinking the wheel.

## What does not exist

- No scrolling page, no sections below the fold, no footer.
- No hero headline, biography, discography list, tour-date table, or newsletter form on the homepage.
- No prices, sizes, or add-to-cart controls on the deck cards themselves.
- No cookie banner, consent dialog, popup, chat widget, or age gate.
- No colour photography treatment or accent hue — the interface is strictly monochrome; colour lives only inside placeholder imagery.
- No social icons row, no language switcher, no search.

## Build

Build a single page: fixed header (§2), centred deck of eight square card buttons (§3), video veil layer (§6), wheel assembly with menu pill (§4–§5), and the landscape battery screen (§7). State is small and explicit: active card index, menu open/closed, detail open/closed, cart count. Wheel spin uses pointer events on the circular grab surface, converting angular delta into card steps with detents; arrows and keyboard do the same discretely. Card travel and intro use the long expo timings from §8A; small control transitions use the measured CSS steps. All imagery is labelled placeholder boxes; all links point to `.example` destinations; the cart count starts at 0 and the badge is decorative until a detail state adds an item, if you choose to wire it. Keep the DOM semantic: header, nav for the pill, buttons for cards/arrows/hub, and an aria-live polite announcement of the active item name matching the header text.

## Verify

- At 1440×900 and 390×844 the stage fills exactly one viewport with no scrollbar, header on top, card centred, wheel bottom-centre.
- Spinning, arrow-pressing, and keyboard arrows all cycle the eight cards and update the header item name each time.
- Menu pill rises from behind the wheel and tucks away; Store/World/Live links and the cart badge (starting at 0) are present and labelled.
- Opening a card shows the detail state with the video placeholder fading in over 100ms; the hub close glyph returns to the deck.
- Menu link hover swaps colour/background over 300ms after a 100ms delay; wheel arrows fade as a group over 800ms expo-out.
- Small landscape shows only the white screen and blinking battery glyph (1000ms step-start loop).
- Palette audit: only the seven §1 hex values appear; type is a neutral grotesque with 10–12px bold uppercase labels and no display headline.
- No cookie/consent UI, no real names or domains, no external assets; `prefers-reduced-motion` stills blink, marquee, and card travel.
